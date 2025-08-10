const mongoose = require("mongoose")

const newUser = new mongoose.Schema({
    _id:{
        type:Number,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number
    }
})

module.exports = mongoose.model("products",newUser)