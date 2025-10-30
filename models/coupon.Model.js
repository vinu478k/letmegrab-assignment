const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Coupon = sequelize.define('coupons',{
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      sellerId: { type: DataTypes.INTEGER, allowNull: false },
      code: { type: DataTypes.STRING, allowNull: false, unique: 'unique_coupon_code' },
      discountType: { type: DataTypes.ENUM('percent', 'fixed'), defaultValue: 'fixed' },
      discountValue: { type: DataTypes.FLOAT, allowNull: false },
      minOrderValue: { type: DataTypes.FLOAT, defaultValue: 0 },
      validFrom: { type: DataTypes.DATE, allowNull: false },
      validTo: { type: DataTypes.DATE, allowNull: false },
      usageLimit: { type: DataTypes.INTEGER, defaultValue: 0 } 
}, { sequelize, modelName: 'coupon', tableName: 'coupons', timestamps: true })

module.exports = Coupon;