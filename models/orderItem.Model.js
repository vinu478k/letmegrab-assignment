const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const OrderItems = sequelize.define('orderItems',{
     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      orderId: { type: DataTypes.INTEGER, allowNull: false },
      productId: { type: DataTypes.INTEGER, allowNull: false },
      quantity: { type: DataTypes.INTEGER, allowNull: false },
      price: { type: DataTypes.FLOAT, allowNull: false }
},{sequelize, modelName: 'orderItem', tableName: 'orderItems', timestamps: true })

module.exports = OrderItems;