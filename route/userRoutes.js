const express = require("express")
const { findTotalOrders } = require("../controller/userController")
const router = express.Router()

//Find the total orders per users
router.get("/getOrders/:id",findTotalOrders)

module.exports = router