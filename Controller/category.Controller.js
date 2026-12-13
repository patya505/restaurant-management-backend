const categoryModel=require('../models/category.model')

const createCategoryController=async (req,res)=>{
    try{
        const {title,imageUrl}=req.body
        if(!title){
            return res.status(404).send({
                sucess:false,
                message:"please provide all fildes"
            })
        }
        const newcategory= await categoryModel.create({title,imageUrl})
        res.status(200).send({
            success:true,
            message:"category create sucessfully"
        })

    }catch(error){
        console.log(error)
        res.status(500).send({
            sucess:false,
            message:"error in category api"
        })
    }

}
const GetAllCategoryController=async (Req,res)=>{
    try{
            const category= await categoryModel.find({});
            if(!category){
                return res.status(500).send({
                     success:false,
                    message:"no category found",  
                })
            }

            res.status(200).send({
                success:true,
                totalCount:category.length,
                category
            })
            
    
        }catch(error){
            console.log(error);
            res.status(500).send({
                success:false,
                message:"Error in getall category  api",    
            })
        }
}
const UpdateCaegoryController=async(req,res)=>{
     try{
        const {id}=req.params
        const {title,imageUrl}=req.body
        const updatedcategory=await categoryModel.findByIdAndUpdate(id,{title,imageUrl},{new:true})
        if(!updatedcategory){
            res.status(500).send({
                success:false,
                message:"no category found",  
                error  
            })

        }
        res.status(201).send({
            success:true,
            message:"category update sucessfully",  
        })
     }catch(error){
            console.log(error);
            res.status(500).send({
                success:false,
                message:"Error in update category  api",  
                error  
            })
        }

}
const DeleteCategoryCrontoller=async (req,res)=>{
     try{
            const categotyid=req.params.id
            if(!categotyid){
                return  res.status(404).send({
                 success:false,
                message:"id not provded"
            })
        }
        const findcategory=await categoryModel.findById(categotyid)
            if(!findcategory){
                 return res.status(404).send({
                     success:false,
                    message:"no category found",  
                })
            }
             const category = await categoryModel.findByIdAndDelete(req.params.id  )
                res.status(200).send({
                    success:true,
                    message:"your  category been  delete successfully "
                })
            }
            catch(error){
            res.status(500).send({
            success:false,
            message:"error in delete api"
        })
    }
}



module.exports={createCategoryController,GetAllCategoryController,UpdateCaegoryController,DeleteCategoryCrontoller}