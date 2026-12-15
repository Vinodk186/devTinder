const express = require("express");
const userRouter = express.Router();

const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");

//get all the pending connection request for the logged in user
userRouter.get("/user/requests/received", userAuth, async(req, res) => {
    try{
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequest.find({
            toUserId: loggedInUser._id,
            status: "interested"
        }).populate(
            "fromUserId", 
            ["firstName", "lastName", "photoUrl", "age", "gender", "about", "skills"]
        );
        // }).populate("fromUserId", "firstName lastName"); //we can use this way

        res.json({message: "Data fetched successfully", data: connectionRequests})
    }catch(err){
        res.status(400).send("ERROR: " + err.message);
    }
})



module.exports = userRouter;