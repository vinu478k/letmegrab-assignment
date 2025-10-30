const User = require('../models/user.Model');
const Seller = require('../models/seller.Model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
require('dotenv').config();

exports.register = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        if (role == 'user') {
            const existingUser = await User.findOne({ where: { email } });
            if(existingUser) return res.status(400).json({ message: `User already exists with mail ${email}` });

            const user = await User.create({ name, email, password });
            const token = jwt.sign({ id: user.id, email: user.email, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '1h' });
            return res.json({token,user})
        }else{
            const existingSeller = await Seller.findOne({ where: { email } });
            if(existingSeller) return res.status(400).json({ message: `Seller already exists with mail ${email}` });

            const seller = await Seller.create({ name, email, password });
            const token = jwt.sign({ id: seller.id, email: seller.email, role: 'seller' }, process.env.JWT_SECRET, { expiresIn: '1h' });
            return res.json({token,seller})
        }
       
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}

exports.login = async(req,res)=>{
    const { email, password, role } = req.body;
    try{
        if (role === 'seller') {
      const seller = await Seller.findOne({ where: { email }});
      if (!seller) return res.status(400).json({ message: 'Invalid credentials' });
      const valid = await validatePassword(password,seller.password);
      if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
      const token = jwt.sign({ id: seller.id, role: 'seller' }, process.env.JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token, seller });
    }
     else {
      const user = await User.findOne({ where: { email }});
      if (!user) return res.status(400).json({ message: 'Invalid credentials' });
      const valid = await validatePassword(password,user.password);
            console.log(user,valid);

      if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
      const token = jwt.sign({ id: user.id, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '7d' });
      return res.json({ token, user });
    }
    }
    catch(err){
        console.log(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}

const validatePassword = async (password,usrPassword)=>{
    return await bcrypt.compare(password, usrPassword);
}