const mongoose=require("mongoose");
const { profile } = require("node:console");


const userModel=new mongoose.Schema({
    username:{
        type:String,
        required:[true,"Username is required"],
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
    },
    password:{
        type:String,
        required:[true,"Password is required"],
    },
    address:{
        type:Array,
    },
    phone:{
        type:String,
        required:[true,"Phone number is required"],
    },
    usertype:{
        type:String,
        required:[true,"Usertype is required"],
        default:"client",
        enum:["client","admin","vendor","driver"]
    },
    profile:{
        type:String,
        default:"https://imgs.search.brave.com/S1VpYaTAHHUGGyz6yk9Qj4xilOTsewA2DftiA7VTkz0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzEyLzQ5LzEyLzYz/LzM2MF9GXzEyNDkx/MjYzMzhfbGVTNXlU/RDJOZEd1VHJhODZt/R3lxOWhlRUF4TGJY/NU8uanBn"
    },
    Answer:{
        type:String,
        required:[true,"Answer is required"],
    }


},{timestamps:true});


module.exports=mongoose.model("User",userModel);