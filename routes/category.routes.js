const express=require('express')
const Authmiddleware=require('../middleware/Auth.middleware')
const {createCategoryController,
    GetAllCategoryController,UpdateCaegoryController,
    DeleteCategoryCrontoller}=require('../Controller/category.Controller')
const router=express.Router();
//create category
router.post('/create',Authmiddleware ,createCategoryController)
//get all category
router.get('/getAll',GetAllCategoryController)
//update category
router.put('/update/:id',Authmiddleware,UpdateCaegoryController)
//delete category
router.delete('/delete/:id',Authmiddleware ,DeleteCategoryCrontoller)
module.exports=router