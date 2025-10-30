const Product = require('../models/product.Model');
const Brand = require('../models/brand.Model');
const Coupon = require('../models/coupon.Model');
const { Op } = require('sequelize');

exports.createBrand = async (req, res) => {
    const { name, description } = req.body;

    try {
        const brand = await Brand.create({ name, description, sellerId: req.seller.id });
        return res.json({ brand });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}

exports.getBrands = async (req, res) => {
    try {
        const { q } = req.query;
        const where = { sellerId: req.query.sellerId || undefined };
        if (q) where.name = { [Op.like]: `%${q}%` };
        const brands = await Brand.findAll({ where });
        res.json({ brands });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}


exports.createProduct = async (req, res) => {
    const { title, description, price, stock, brandId } = req.body;
    try {
        console.log(req.seller);
        const product = await Product.create({ sellerId: req.seller.id, title, description, price, stock, brandId });
        return res.json({ product });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: err.message });
    }
}

exports.getProducts = async (req, res) => {
    const { q, brandId, minPrice, maxPrice, page = 1, limit = 20 } = req.query;
    try {
        const where = { sellerId: req.query.sellerId || undefined };
        if (q) where.title = { [Op.like]: `%${q}%` };
        if (brandId) where.brandId = brandId;
        if (minPrice) where.price = { ...where.price, [Op.gte]: Number(minPrice) };
        if (maxPrice) where.price = { ...where.price, [Op.lte]: Number(maxPrice) };
        const products = await Product.findAll({ where, offset: (page - 1) * limit, limit: Number(limit) });
        res.json({ products });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}


exports.createCoupon = async (req, res) => {
    try{
  const coupon = await Coupon.create({ sellerId: req.seller.id, ...req.body });
  res.json({ coupon });}
  catch(err){
    console.log(err);
    return res.status(500).json({ message: err.parent.sqlMessage });
  }
};

exports.getCoupons = async (req, res) => {
  const where = { sellerId: req.query.sellerId || undefined };
  const coupons = await Coupon.findAll({ where });
  res.json({ coupons });
};

exports.lowQtyProducts = async (req, res) => {
  const threshold = Number(req.query.threshold) || 5;
  const products = await Product.findAll({ where: { sellerId: req.seller.id, stock: { [Op.lte]: threshold } } });
  res.json({ products });
};