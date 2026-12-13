const userModel=require('../models/user.model');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const registerController=async (req,res)=>{
    try{
        const {username,email,password,Answer,address,phone}=req.body;
        if(!username || !email || !password || !Answer || !address || !phone){
            return res.status(500).send({
                success:false,
                message:"Please fill all the fields"
            })
        }
        const existUser=await userModel.findOne({email:email});
        if(existUser){
            return res.status(409).send({
                success:false,
                message:"Email already exists please login"
            })
        }
        const hashpassword=await bcrypt.hash(password,10);
        const newUser=await userModel.create({
            username,
            email,
            password:hashpassword,
            address,
            phone,
            Answer,
            
        })
        res.status(201).send({
            success:true,
            message:"User registered successfully",
        })
    }catch(error){
        console.log("error in register api",error);
        res.status(500).send({
            success:false,
            message:"Error in register api",    
        })
    }
}

const LoginController=async (req,res)=>{
    try{
        const {email,password}=req.body;
        //validation
        if(!email || !password){
            return res.status(500).send({
                success:false,
                message:"Please provide email and password"
            })
        }
        const user=await userModel.findOne({email:email});
        if(!user){
            return res.status(404).send({
                success:false,
                message:"User not found please register"
            })
        }
        const ismatch=await bcrypt.compare(password, user.password);
        if(!ismatch){
            return res.status(404).send({
                success:false,
                message:"Invalid credentials"
            })
        }
        
        const token=await jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})
        res.status(200).send({
            success:true,
            message:"User logged in successfully",
            token,
            
        })

    }
    catch(error){
        console.log("error in login api",error);
        res.status(500).send({
            success:false,
            message:"Error in login api please try again",    
        })
    }
}


module.exports={registerController,LoginController};