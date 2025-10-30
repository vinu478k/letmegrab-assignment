const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.Controller');
const validate = require('../middlewares/validate');
const validateSchema = require('../validations/auth.validation');


router.post('/register',validate(validateSchema.registerSchema), authController.register);
router.post('/', validate(validateSchema.loginSchema),authController.login);

module.exports = router;
