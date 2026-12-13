const mongoose=require("mongoose");
const { profile } = require("node:console");
const { type } = require("node:os");


const resturentModel=new mongoose.Schema({
    title:{
        type:String,
        require:[true,"tite is required"]
    },imageUrl:{
        type:String,

    },food:{type:Array},
    time:{
        type:String,
        default:true
    },pickup:{
         type:Boolean,
        default:true
    },delivery:{
         type:Boolean,
        default:true
    },isopen:{
         type:Boolean,
        default:true
    },logo:{
        type:String
    },rateing:{
        type:Number,
        default:1,
        min:1,
        max:5
    },waitingcount:{type:String},
    code:{type:String},
    coordinate:{
        id:{type:String},
        latitude:{type:Number},
        latitudedelta:{type:Number},
        latitude:{type:Number},
        latitudedelta:{type:Number},
        address:{type:String},
        title:{type:String}
    }
    

},{timestamps:true});


module.exports=mongoose.model("Resturent",resturentModel);