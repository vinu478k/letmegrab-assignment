const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Order = sequelize.define('orders', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    orderId: { type: DataTypes.STRING, allowNull: false, unique: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    totalAmount: { type: DataTypes.FLOAT, allowNull: false },
    discountApplied: { type: DataTypes.FLOAT, defaultValue: 0 },
    walletUsed: { type: DataTypes.FLOAT, defaultValue: 0 },
    paymentStatus: { type: DataTypes.ENUM('pending', 'success', 'failed'), defaultValue: 'pending' }
}, { sequelize, modelName: 'order', tableName: 'orders', timestamps: true })

module.exports = Order;