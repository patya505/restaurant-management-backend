const express=require('express')
const {getuserController}=require('../Controller/userController')
const {updateuserController}=require('../Controller/userController')
const {updatepassword}=require('../Controller/userController')
const {resetpasswordController}=require('../Controller/userController')
const {deleteusercontroller}=require('../Controller/userController')
const Authmiddleware=require('../middleware/Auth.middleware')

const router=express.Router();
//get api
router.get('/getuser',Authmiddleware,getuserController)
//update profile
router.put('/update', Authmiddleware ,updateuserController)
//update password
router.post('/updatepassword',updatepassword)
//reset password
router.post('/resetpassword',Authmiddleware,resetpasswordController)
//Delete user or logout
router.delete('/deleteuser',Authmiddleware,deleteusercontroller)
module.exports=router