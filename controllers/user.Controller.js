const User = require('../models/user.Model');
const Product = require('../models/product.Model');
const Coupon = require('../models/coupon.Model');
const Order = require('../models/order.Model');
const OrderItem = require('../models/orderItem.Model');
const CartItem = require('../models/cartItem.Model');
const sequelize = require('../config/db');
const { Op } = require('sequelize');
const { v4: uuid } = require('uuid');

exports.getProducts = async (req, res) => {
    const { q, brandId, sellerId, minPrice, maxPrice, page = 1, limit = 20 } = req.query;
    try {
        const where = { isActive: true };
        if (brandId) where.brandId = brandId;
        if (sellerId) where.sellerId = sellerId;
        if (minPrice) where.price = { ...where.price, [Op.gte]: Number(minPrice) };
        if (maxPrice) where.price = { ...where.price, [Op.lte]: Number(maxPrice) };
        if (q) where.title = { [Op.like]: `%${q}%` };

        const products = await Product.findAll({ where, offset: (page - 1) * limit, limit: Number(limit) });
        res.json({ products });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}

exports.getProductById = async (req, res) => {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json({ product });
};

exports.addToCart = async (req, res) => {
    const { productId, quantity = 1 } = req.body;
    try {
        const product = await Product.findByPk(productId);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        if (product.stock < quantity) return res.status(400).json({ message: 'Not enough stock' });
        console.log(req.user);

        const [item, created] = await CartItem.findOrCreate({
            where: { userId: req.user.id, productId },
            defaults: { quantity }
        });
        if (!created) {
            item.quantity += quantity;
            await item.save();
        }
        res.json({ message: 'Added to cart' });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Server Error' });
    }
};

exports.getCart = async (req, res) => {
    const items = await CartItem.findAll({ where: { userId: req.user.id }, include: [Product] });
    res.json({ items });
};

exports.placeOrder = async (req, res) => {
    const { couponCode, useWallet = false } = req.body;
    const items = await CartItem.findAll({ where: { userId: req.user.id }, include: [Product] });
    if (!items.length) return res.status(400).json({ message: 'Cart is empty' });

    // Build items for calc util
    const calcItems = items.map(ci => ({ price: ci.product.price, quantity: ci.quantity }));
    let coupon = null;
    if (couponCode) {
        coupon = await Coupon.findOne({ where: { code: couponCode } });
        if (!coupon) return res.status(400).json({ message: 'Invalid coupon' });
        const now = new Date();
        if (new Date(coupon.validFrom) > now || new Date(coupon.validTo) < now) return res.status(400).json({ message: 'Coupon not valid' });
    }

    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' }); 
    
    const couponObj = coupon ? {
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        minOrderValue: coupon.minOrderValue
    } : null;

    const totals = calculateTotal({ items: calcItems, coupon: couponObj, walletPoints: useWallet ? user.walletPoints : 0 });

    // Transaction: deduct stock + create order + order items + reduce wallet + clear cart
    const t = await sequelize.transaction();
    try {
        // Check stock again and deduct
        for (const ci of items) {
            const p = await Product.findByPk(ci.productId, { transaction: t, lock: t.LOCK.UPDATE });
            if (p.stock < ci.quantity) throw new Error(`Insufficient stock for ${p.title}`);
            p.stock -= ci.quantity;
            await p.save({ transaction: t });
        }

        const order = await Order.create({
            orderId: uuid(),
            userId: user.id,
            totalAmount: totals.total,
            discountApplied: totals.discount,
            walletUsed: totals.walletUse,
            paymentStatus: 'pending'
        }, { transaction: t });

        for (const ci of items) {
            await OrderItem.create({
                orderId: order.id,
                productId: ci.productId,
                quantity: ci.quantity,
                price: ci.product.price
            }, { transaction: t });
        }

        if (useWallet && totals.walletUse > 0) {
            user.walletPoints -= totals.walletUse;
            await user.save({ transaction: t });
        }

        // reduce coupon usage if usageLimit>0
        if (coupon && coupon.usageLimit > 0) {
            coupon.usageLimit -= 1;
            await coupon.save({ transaction: t });
        }

        // empty cart
        await CartItem.destroy({ where: { userId: user.id }, transaction: t });

        await t.commit();

        // At this point, you would send payment link or process payment.
        // We'll return order with payment status pending
        res.json({ orderId: order.orderId, statusUrl: `/orders/${order.orderId}`, paymentStatus: order.paymentStatus });
    } catch (err) {
        await t.rollback();
        return res.status(400).json({ message: err.message });
    }
};

const calculateTotal = ({ items, coupon, walletPoints }) => {
    const subTotal = items.reduce((s, it) => s + (it.price * it.quantity), 0);
    let discount = 0;

    if (coupon) {
        if (subTotal >= (coupon.minOrderValue || 0)) {
            if (coupon.discountType === 'percent') discount = (subTotal * coupon.discountValue) / 100;
            else discount = coupon.discountValue;
            discount = Math.min(discount, subTotal);
        }
    }

    const afterDiscount = subTotal - discount;
    const walletUse = Math.min(walletPoints || 0, afterDiscount);
    const total = afterDiscount - walletUse;

    return { subTotal, discount, walletUse, total };
};


exports.payment = async (req, res) => {
    // Simulated payment gateway callback with body { orderId, status }
    const { orderId, status } = req.body;
    const order = await Order.findOne({ where: { orderId } });
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.paymentStatus = status === 'success' ? 'success' : 'failed';
    await order.save();

    // on success: maybe add wallet points or send notification
    if (order.paymentStatus === 'success') {
        // optional: add wallet points as reward
        const user = await User.findByPk(order.userId);
        user.walletPoints += Math.floor(order.totalAmount * 0.01); // 1% reward
        await user.save();
    }

    res.json({ message: 'Payment status updated' });
};