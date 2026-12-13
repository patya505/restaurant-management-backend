const express=require('express');
const userModel=require('../models/user.model');
const { registerController }=require('../Controller/authController');
const { LoginController }=require('../Controller/authController');
const router=express.Router();

router.post('/register',registerController);
router.post('/login',LoginController);

module.exports=router;