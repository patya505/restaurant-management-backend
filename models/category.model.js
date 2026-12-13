const mongoose=require("mongoose");

const categorySchema=new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    imageUrl: {
        type: String,
        default: "https://static.thenounproject.com/png/2426188-200.png"
    }

   

},{timestamps:true});


module.exports=mongoose.model("category",categorySchema);