const joi = require('joi');


exports.registerSchema = joi.object({
  name: joi.string().min(3).max(30).required(),
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
  role: joi.string().valid('user', 'seller').required()
});

exports.loginSchema = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
  role: joi.string().valid('user', 'seller').required()
});