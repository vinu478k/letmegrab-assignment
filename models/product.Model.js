const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Product = sequelize.define('products',{
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      sellerId: { type: DataTypes.INTEGER, allowNull: false },
      brandId: { type: DataTypes.INTEGER },
      title: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT },
      price: { type: DataTypes.FLOAT, allowNull: false },
      stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      isActive: { type: DataTypes.BOOLEAN, defaultValue: true }
}, { sequelize, modelName: 'product', tableName: 'products', timestamps: true })

module.exports = Product;