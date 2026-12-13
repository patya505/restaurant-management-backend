const FoodModel=require('../models/food.model')
const odermodel=require('../models/Order.model')
const mongoose=require('mongoose')
const createFoodController=async (req,res)=>{
    try{
            const {title,description,price,imageUrl,foodtag,category,code,isAvailable,restaurant,rating,ratingCount}=req.body
            if(!title || !description || !price || !restaurant){
                return res.status(404).send({
                    sucess:false,
                    message:"please provide all fildes"
                })
            }
            const newFood= await FoodModel.create({
                title,
                description,
                price,
                imageUrl,
                foodtag,
                category,
                code,
                isAvailable,
                restaurant,
                rating,
                ratingCount

            })
            res.status(200).send({
                success:true,
                message:"food    create sucessfully"
            })
    
        }catch(error){
            console.log(error)
            res.status(500).send({
                sucess:false,
                message:"error in category api"
                
            })
        }

}
const GetAllfoodController=async (req,res)=>{
    try{
        const food=await FoodModel.find({})
        if(!food){
            return res.status(500).send({
                sucess:false,
                message:"no food found"
                })

        }
        res.status(200).send({
                success:true,
                totalCount:food.length,
                food
            })

    }catch(error){
            console.log(error)
            res.status(500).send({
                sucess:false,
                message:"error in GetAll food api"
                
            })
        }


}
const GetFoodByIdController=async (req,res)=>{
    try{
            console.log(req.body)
            const foodid=req.params.id
            if(!foodid){
                return  res.status(404).send({
                 success:false,
                message:"id not provded"
            })
            }
            //find returent
            const food=await FoodModel.findById(foodid)
            if(!food){
                 return res.status(404).send({
                     success:false,
                    message:"no food found",  
                })
            }
             res.status(200).send({
                 success:true,
                 message:"food  found successfully",
                 food
                
            })
        }catch(error){
            console.log(error);
            res.status(500).send({
                success:false,
                message:"Error in get by id  food api",    
            })
        }

}
const GetResturentFoodByIdController=async (req,res)=>{
    try{
            
            const resturentid=req.params.id
            if(!resturentid){
                return  res.status(404).send({
                 success:false,
                message:"id not provded"
            })
            }
            //find returent
            const food=await FoodModel.find({restaurant:resturentid})
            if(!food){
                 return res.status(404).send({
                     success:false,
                    message:"no food found"
                })
            }
             res.status(200).send({
                 success:true,
                 message:"food based on resturent successfully",
                 food
                
            })
        }catch(error){
            console.log(error);
            res.status(500).send({
                success:false,
                message:"Error in get by id  food api",    
            })
        }

}
const UpdateFoodContoller = async (req, res) => {
    try {

        const foodid = req.params.id;

        const updatedFood = await FoodModel.findByIdAndUpdate(
            foodid,
            {
                $set: req.body
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedFood) {
            return res.status(404).send({
                success: false,
                message: "Food not found"
            });
        }

        res.status(200).send({
            success: true,
            message: "Food item updated successfully",
            food: updatedFood
        });

    } catch (error) {

        console.log(error);

        res.status(500).send({
            success: false,
            message: "Error in update food API",
            error
        });
    }
};
const DeleteFoodController=async (req,res)=>{
    try{
            const foodid=req.params.id
                if(!foodid){
                    return  res.status(404).send({
                     success:false,
                    message:"id not provded"
                })
            }
            const findfood=await FoodModel.findById(foodid)
                if(!findfood){
                     return res.status(404).send({
                         success:false,
                        message:"no food found",  
                    })
                }
                 const category = await FoodModel.findByIdAndDelete(req.params.id  )
                    res.status(200).send({
                        success:true,
                        message:"your  food been  delete successfully "
                    })
                }
                catch(error){
                res.status(500).send({
                success:false,
                message:"error in delete api"
            })
        }

}
const PlaceOrderController = async (req, res) => {
    try {
        const { cart, payment } = req.body;

        if (!Array.isArray(cart) || cart.length === 0) {
            return res.status(400).send({
                success: false,
                message: "Cart cannot be empty"
            });
        }

        // Get food IDs
        const foodIds = cart.map(item => item._id);

        // Fetch actual food details from database
        const foods = await FoodModel.find({
            _id: { $in: foodIds },
            isAvailable: true
        });

        if (foods.length !== foodIds.length) {
            return res.status(400).send({
                success: false,
                message: "Some food items are invalid or unavailable"
            });
        }

        // Calculate total using database prices
        const total = foods.reduce((sum, item) => {
            return sum + item.price;
        }, 0);

        const neworder = await odermodel.create({
            food: foodIds,
            payment,
            buyer: req.user.id,
            total
        });

        return res.status(201).send({
            success: true,
            message: "Order placed successfully",
            order: neworder
        });

    } catch (error) {
        console.log(error);

        return res.status(500).send({
            success: false,
            message: "Error in order API"
        });
    }
};
const orderstatusController = async (req, res) => {
    try {
        const orderId = req.params.id;
        const { status } = req.body;

        const allowedStatus = [
            "preparing",
            "prepared",
            "on the way",
            "delivered"
        ];

        if (!mongoose.Types.ObjectId.isValid(orderId)) {
            return res.status(400).send({
                success: false,
                message: "Invalid order ID"
            });
        }

        if (!allowedStatus.includes(status)) {
            return res.status(400).send({
                success: false,
                message: "Invalid order status"
            });
        }

        const order = await odermodel.findByIdAndUpdate(
            orderId,
            { status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).send({
                success: false,
                message: "Order not found"
            });
        }

        return res.status(200).send({
            success: true,
            message: "Order status updated",
            order
        });

    } catch (error) {
        console.log(error);

        return res.status(500).send({
            success: false,
            message: "Error updating order status"
        });
    }
};
module.exports={createFoodController,GetAllfoodController,GetFoodByIdController,GetResturentFoodByIdController,UpdateFoodContoller,DeleteFoodController,PlaceOrderController,orderstatusController}