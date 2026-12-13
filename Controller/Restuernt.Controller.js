const resturentModel=require('../models/restaurent.model')
 
const CreateResturentControllter=async (req,res)=>{
    try{
        const {title,imageUrl,food,time,pickup,delivery,isopen,logo,rateing,waitingcount,code,coordinate}=req.body
        if(!title || !coordinate){
            return res.status(500).send({
                suces:false,
                message:"please provide title and address"
            })
        }
        const newresturent=new resturentModel({title,imageUrl,food,time,pickup,delivery,isopen,logo,rateing,waitingcount,code,coordinate})
        await newresturent.save()
        res.status(201).send({
            success:true,
            message:"new resturent created"
        })
    }catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in resturent  api",    
        })
    }

}
const getAllresturent=async (req,res)=>{
    try{
        const resturents= await resturentModel.find({});
        if(!resturents){
            return res.status(500).send({
                 success:false,
                message:"no resturent found",  
            })
        }
        res.status(200).send({
             success:true,
            totalCount:resturents.length,
            resturents
        })

    }catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in getall resturent  api",    
        })
    }

}
const getResturentById=async (req,res)=>{
    try{
      

        const Resturentid=req.params.id
        if(!Resturentid){
            return  res.status(404).send({
             success:false,
            message:"id not provded"
        })
        }
        //find returent
        const resturent=await resturentModel.findById(Resturentid)
        if(!resturent){
             return res.status(404).send({
                 success:false,
                message:"no resturent found",  
            })
        }
         res.status(200).send({
             success:true,
             message:"Restaurant found successfully",
            resturent
        })
    }catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Error in getall resturent  by id api",    
        })
    }
}
const DeleteResturent=async (req,res)=>{

    try{
        const Resturentid=req.params.id
        if(!Resturentid){
            return  res.status(404).send({
             success:false,
            message:"id not provded"
        })
    }
    const findresturent=await resturentModel.findById(Resturentid)
        if(!findresturent){
             return res.status(404).send({
                 success:false,
                message:"no resturent found",  
            })
        }
         const resturent = await resturentModel.findByIdAndDelete(req.params.id  )
            res.status(200).send({
                success:true,
                message:"your  Account been  delete successfully "
            })
        
    }catch(err){
            console.log(err);
            res.status(500).send({
                success:false,
                message:"Error in delete user api"
            })
        }
    }



module.exports={CreateResturentControllter,getAllresturent,getResturentById,DeleteResturent}