const express = require('express');
const userAuth = require('../Middleware/UserAuth');
const userController = require('../Controller/create.user.controller');
const userLoginController = require('../Controller/login.user.controller');
const router = express.Router();

router.post('/createAccount', userController.checkUserAccountInfo);

router.post('/verifyCode', userController.verifyCreateUser); 

router.post('/login', userLoginController.login); 

module.exports = router;