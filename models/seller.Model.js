const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const bcrypt = require('bcrypt');

const Seller = sequelize.define('sellers', {
 
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: 'unique_seller_email' },
      password: { type: DataTypes.STRING, allowNull: false }
    },
     { tableName: 'sellers',
         timestamps: true,
        hooks:{
            beforeCreate: async (seller) => {
                if(seller.password){
                    const salt = await bcrypt.genSalt(10);
                    seller.password = await bcrypt.hash(seller.password, salt);
                }
            },
            beforeUpdate: async(seller)=>{
                if(seller.password){
                    const salt = await bcrypt.genSalt(10);
                    seller.password = await bcrypt.hash(seller.password, salt);
                }
            }
        } 
    });
    

module.exports = Seller;
