const express = require('express');
const router =express.Router();
const userController = require('../controllers/user.Controller');
const validate = require('../middlewares/validate');
const validateSchema = require('../validations/user.validation');
const auth = require('../middlewares/auth');

router.get('/products',auth, userController.getProducts);
router.get('/product/:id',auth, userController.getProductById);

router.route('/cart').post(auth,validate(validateSchema.addCartSchema),userController.addToCart)
.get(auth,userController.getCart);

router.post('/place-order',auth,userController.placeOrder);

router.post('/payment',auth,userController.payment);



module.exports = router;