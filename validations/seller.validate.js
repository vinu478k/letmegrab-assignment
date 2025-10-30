const joi = require('joi');

exports.addBrandSchema = joi.object({
  name: joi.string().min(2).max(50).required()
});

exports.addCouponSchema = joi.object({
  code: joi.string().alphanum().min(3).max(20).required(),
  discountType: joi.string().valid('percent', 'fixed').required(),
  discountValue: joi.number().positive().required(),
  validFrom: joi.date().required(),
  validTo: joi.date().greater(joi.ref('validFrom')).required()
});

exports.addProductSchema = joi.object({
title: joi.string().required(),
  description: joi.string().max(500).optional(),
  price: joi.number().positive().required(),
  stock: joi.number().integer().min(0).required(),
  brandId: joi.number().integer().required()
});