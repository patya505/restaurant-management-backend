const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
    food: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Food"
        }
    ],

    payment: {},

    total: {
        type: Number,
        required: true
    },

    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    status: {
        type: String,
        enum: ['preparing', 'prepared', 'on the way', 'delivered'],
        default: 'preparing'
    }

}, { timestamps: true });

module.exports = mongoose.model("Orders", OrderSchema);