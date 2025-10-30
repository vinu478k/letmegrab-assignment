const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Brand = sequelize.define('brands',{
     id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      sellerId: { type: DataTypes.INTEGER, allowNull: false },
      name: { type: DataTypes.STRING, allowNull: false }
},{sequelize,modelName:'brand',tableName:'brands',timestamps:true})

module.exports = Brand;
