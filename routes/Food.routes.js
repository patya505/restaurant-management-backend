const express=require('express')
const Authmiddleware=require('../middleware/Auth.middleware')
const Adminmiddleware=require('../middleware/Admin.middleware')
const {createFoodController,GetAllfoodController,GetFoodByIdController,GetResturentFoodByIdController,UpdateFoodContoller,DeleteFoodController,PlaceOrderController,orderstatusController}=require('../Controller/Food.Controller')
const router=express.Router();
//routes
//create food
router.post('/create',Authmiddleware,createFoodController)
//GET all food
router.get('/getAll',GetAllfoodController)
// Get by id
router.get('/get/:id',GetFoodByIdController)
// get from resturent
router.get('/getresturent/:id',GetResturentFoodByIdController)
// update food controller
router.put('/update/:id',Authmiddleware,UpdateFoodContoller)
// delete food
router.delete('/delete/:id',Authmiddleware,DeleteFoodController)


//order place
router.post('/placeOrder',Authmiddleware,PlaceOrderController)
//order status
router.post(
    '/order-status/:id',
    Authmiddleware,
    Adminmiddleware,
    orderstatusController
);
module.exports=router