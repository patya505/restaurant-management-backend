const mongoose=require("mongoose");
const FoodSchema=new mongoose.Schema({
     title: {
        type: String,
        required: [true, "Food title is required"],
        trim: true
    },

    description: {
        type: String,
        required: [true, "Food description is required"]
    },
    price:{
        type:String,
        require:[true,"price is required"]

    },imageUrl:{
        type:String,
        default:"https://th.bing.com/th/id/OIP.XK-OAacKZZX-pjIJaelEYwHaFY?w=322&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    foodtag: {
        type: String,
        
    },

    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        
    },

    code: {
        type: String,

        unique: true
    },

    isAvailable: {
        type: Boolean,
        default: true
    },

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Restaurant',
       
    },

    rating: {
        type: Number,
        default: 5,
        min: 1,
        max: 5
    },

    ratingCount: {
        type: String,
        default: "0"
    }

    

   

},{timestamps:true});


module.exports=mongoose.model("Food",FoodSchema);