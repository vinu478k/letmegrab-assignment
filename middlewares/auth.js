const jwt = require('jsonwebtoken');
require('dotenv').config();
const User = require('../models/user.Model');
const Seller = require('../models/seller.Model');

const auth = async (req,res,next)=>{
    const token = req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.status(401).json({message:'Unauthorized'});
    }

    try{
        const payload = jwt.verify(token,process.env.JWT_SECRET);
        if(payload.role === 'user'){
            const user = await User.findByPk(payload.id);
            if(!user){
                return res.status(401).json({message:'Unauthorized'});
            }
            req.user = user.dataValues;
        }else if(payload.role === 'seller'){
            const seller = await Seller.findByPk(payload.id);
            if(!seller){
                return res.status(401).json({message:'Unauthorized'});
            }
            req.seller = seller.dataValues;
        }else{
            return res.status(401).json({message:'Unauthorized'});
        }
        next()

    }catch(err){
        console.log(err);
        return res.status(401).json({message:'Invalid Token'});
    }
}

module.exports = auth;