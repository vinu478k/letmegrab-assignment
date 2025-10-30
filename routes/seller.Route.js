const express = require('express');
const router = express.Router();
const sellerController = require('../controllers/seller.Controller');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const validateSchema = require('../validations/seller.validate');

router.route('/brands').post(auth,validate(validateSchema.addBrandSchema),sellerController.createBrand)
.get(auth,sellerController.getBrands);

router.route('/products').post(auth,validate(validateSchema.addProductSchema),sellerController.createProduct)
.get(auth,sellerController.getProducts);

router.route('/coupons').post(auth,validate(validateSchema.addCouponSchema),sellerController.createCoupon)
.get(auth,sellerController.getCoupons);

router.get('/products/low-quantity',auth, sellerController.lowQtyProducts);



module.exports = router;