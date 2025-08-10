const mongoose = require("mongoose")

exports.connectDB = async()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/Skill")
        console.log("db connectd😊")
    } catch (error) {
        console.log("db not connected😒",error)
    }
}