const express = require("express")
const { connectDB } = require("./Config/DB")
const userRoute = require("./route/userRoutes")
const orderRoute = require("./route/orderRoutes")
const app = express()

app.use(express.json())


//middel ware for users rout
app.use("/userDetails",userRoute)
app.use("/orderDetails",orderRoute)

connectDB().then(()=>{
    app.listen(3001,()=>{
    console.log("db connected and server started on port 3001")
})
})
