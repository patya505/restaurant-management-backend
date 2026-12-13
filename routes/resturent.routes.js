const express=require('express')
const Authmiddleware=require('../middleware/Auth.middleware')
const {CreateResturentControllter}=require('../Controller/Restuernt.Controller')
const {getAllresturent}=require('../Controller/Restuernt.Controller')
const {getResturentById}=require('../Controller/Restuernt.Controller')
const {DeleteResturent}=require('../Controller/Restuernt.Controller')
const router=express.Router();
// Create post
router.post('/create',Authmiddleware,CreateResturentControllter)
// get data
router.get('/getAll',getAllresturent)
//get restuent by id
router.get('/get/:id',getResturentById)
//delete resturent
router.delete('/delete/:id',Authmiddleware,DeleteResturent)
module.exports=router