const usermodel=require('../models/user.model')
const bcrypt=require('bcryptjs');
const getuserController=async (req,res)=>{
    try {
        const user= await usermodel.findById({_id:req.user.id})
        if(!user){
            return res.status(404).send({
                success:false,
                message: "user not found"
            })
        }
        user.password=undefined
        res.status(201).send({
            success:true,
            message:"user data get sucessfully",
            user
        })
    } catch (error) {
        console.log(error);
        
        res.status(500).send({
            success:false,
            message:"error in gae user api",
            error
        })
        
    }
}
const updateuserController=async (req,res)=>{
    try {
        const user=await usermodel.findById(req.user.id)
        if(!user){
            return res.status(404).send({
                success:false,
                message: "user not found"
            })
        }
        //updat
        const {username,address,phone}=req.body
        if(username) user.username=username
        if(address) user.address=address
        if(phone) user.phone=phone
        await user.save()
        res.status(201).send(
            {
                sucess:true,
                message:" user update sucessfully"
            }
        )

        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in update profile",
            error
        })        
    }
}
const updatepassword=async (req,res)=>{
    try {
        const user=await usermodel.findById(req.user.id)
        if(!user){
            return res.status(404).send({
                success:false,
                message: "user not found"
            })
        }
        //updat
        const {oldpassword,newpassword}=req.body
        if(!oldpassword || !newpassword){
            return res.status(404).send({
                success:false,
                message:" please provide old and new password"
            })
        }
        const ismatch = await bcrypt.compare(oldpassword, user.password);
        if(!ismatch){
            return res.status(404).send({
                success:false,
                message:"Invalid old password"
            })
        }
       
         const hashpassword=await bcrypt.hash(newpassword,10);
         user.password=hashpassword
         await user.save()
         res.status(201).send({
            success:true,
            message:"password updated"
         })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in update password",
            error
        })        
    }


}
const resetpasswordController=async (req,res)=>{
    try{
       const {email,newpassword,Answer}=req.body
       if(!email || !newpassword || !Answer){
            return res.status(500).send({
                success:false,
                message:"Please fill all the fields"
            })
        }
        const user=await usermodel.findOne({email,Answer});
                if(!user){
                    return res.status(500).send({
                        success:false,
                        message:"user not found or invalid answer"
                    })
                }
                const hashpassword=await bcrypt.hash(newpassword,10);
                user.password=hashpassword
                await user.save()
                 res.status(201).send({
            success:true,
            message:"password  reset sucessfully"
         })


    }catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in reset password",
            error
        })        
    }

}
const deleteusercontroller = async (req, res) => {
    try {
        const user = await usermodel.findByIdAndDelete(req.user.id);

        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).send({
            success: true,
            message: "Your account has been deleted successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).send({
            success: false,
            message: "Error deleting user"
        });
    }
};
module.exports={getuserController,
                updateuserController,
                updatepassword,
                resetpasswordController,
                 deleteusercontroller }



