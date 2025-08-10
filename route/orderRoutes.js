const express =require("express")
const { totalRevenueFromDeliveredOrder, allProductByUsers } = require("../controller/orderDetails")
const router  = express.Router()

router.get("/getTotalRevenue",totalRevenueFromDeliveredOrder)
router.get("/productList",allProductByUsers)

module.exports = router