const sequelize = require('../config/db');
const User = require('./user.Model');
const Seller = require('./seller.Model');
const Brand = require('./brand.Model');
const Product = require('./product.Model');
const Coupon = require('./coupon.Model');
const CartItem = require('./cartItem.Model');
const Order = require('./order.Model');
const OrderItem = require('./orderItem.Model');

Seller.hasMany(Brand, { foreignKey: 'sellerId' });
Brand.belongsTo(Seller, { foreignKey: 'sellerId' });

Brand.hasMany(Product, { foreignKey: 'brandId' });
Product.belongsTo(Brand, { foreignKey: 'brandId' });

Seller.hasMany(Product, { foreignKey: 'sellerId' });
Product.belongsTo(Seller, { foreignKey: 'sellerId' });

Seller.hasMany(Coupon, { foreignKey: 'sellerId' });
Coupon.belongsTo(Seller, { foreignKey: 'sellerId' });

User.hasMany(CartItem, { foreignKey: 'userId' });
CartItem.belongsTo(User, { foreignKey: 'userId' });

Product.hasMany(CartItem, { foreignKey: 'productId' });
CartItem.belongsTo(Product, { foreignKey: 'productId' });

User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

Order.hasMany(OrderItem, { foreignKey: 'orderId' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

Product.hasMany(OrderItem, { foreignKey: 'productId' });
OrderItem.belongsTo(Product, { foreignKey: 'productId' });

module.exports = {
  sequelize,
  User, Seller, Brand, Product, Coupon, CartItem, Order, OrderItem
};
