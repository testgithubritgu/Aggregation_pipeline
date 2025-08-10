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
    email:{
        type:String
    },
    age:Number
})

module.exports = mongoose.model("users",newUser)