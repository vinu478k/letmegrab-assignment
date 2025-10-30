const joi = require('joi');

 exports.addCartSchema = joi.object({
    productId: joi.number().integer().required(),
    quantity: joi.number().integer().min(1).required()
});

exports.placeOrderSchema = joi.object({
    couponCode: joi.string().alphanum().min(3).max(20).optional(),
    useWallet: joi.boolean().optional()
})