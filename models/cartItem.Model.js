const {DataTypes}= require('sequelize');
const sequelize = require('../config/db');

const CartItems = sequelize.define('cartItems',{
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 }
}, { sequelize, modelName: 'cartItem', tableName: 'cartItems', timestamps: true })

module.exports = CartItems;