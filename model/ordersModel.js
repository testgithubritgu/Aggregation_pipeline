const mongoose = require("mongoose")

const newUser = new mongoose.Schema({
    _id:{
        type:Number,
        required:true
    },
    userId:{
        type:String,
        required:true
    },
    productId:[
       {type:Number} 
    ],
    total:Number,
    status:String
})

module.exports = mongoose.model("orders",newUser)