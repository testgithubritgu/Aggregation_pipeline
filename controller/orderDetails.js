const orderModel = require("../model/ordersModel")
// Find total revenue from delivered orders  -----Q2
exports.totalRevenueFromDeliveredOrder = async (req, res) => {
    try {
        const totalRevenue = await orderModel.aggregate([{
            $match: { status: "delivered" }
        },
        { $group: { _id: null, totalrevenue: { $sum: "$total" } } }])
        res.status(200).json({message:"ok",totalrevenue:totalRevenue})
    } catch (err) {
        return res.status(500).json({ err: err })
    }
} 
//find all product bought by specific user  -----Q3
exports.allProductByUsers = async(req,res)=>{
    const productsBoughtBuyUsers = await orderModel.aggregate([

       {$unwind:"$productId"},
       
        {$group:{_id:"$userId",product:{$push:"$productId"}}},
        {$unwind:"$product"},
        {$lookup:{
            from:"products",
            localField:"product",
            foreignField:"_id",
            as:"productName"
        }},
         {$match:{product:{$gt:0}}},
         
        {$group:{_id:"$_id",myProducts:{$push:"$productName.name"}}},      
])
    res.status(200).json({message:"List of All products bought buy specific user",list:productsBoughtBuyUsers})
}