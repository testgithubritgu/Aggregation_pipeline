const userModel = require("../model/userModel")

//Find the total orders per users  -----Q1
exports.findTotalOrders = async (req, res) => {
    const { id } = req.params
    const userId = Number(id)
    const findUser = await userModel.findOne({ _id: userId })
    if (!findUser) {
        return res.status(404).json({ meassage: "no user exist ", success: false })
    }
    const findTotalOrdersPerUsers = await userModel.aggregate([
        { $match: { _id: userId } },
        {
            $lookup:
            {
                from: "orders",
                localField: "_id",
                foreignField: "userId",
                as: "userOrders"
            }
        },
        {
            $project:
                { name: 1, totalOrders: { $size: "$userOrders" } }
        }])
    res.status(200).json({ TotalOrders: findTotalOrdersPerUsers })
}

