const express = require("express");
const userRouter = express.Router();

const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");

const USER_SAFE_DATA = "firstName lastName photoUrl age gender about skills"

//get all the pending connection request for the logged in user
userRouter.get("/user/requests/received", userAuth, async(req, res) => {
    try{
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequest.find({
            toUserId: loggedInUser._id,
            status: "interested"
        }).populate(
            "fromUserId",
            USER_SAFE_DATA
        )
        // .populate(                    //we can use this way
        //     "fromUserId", 
        //     ["firstName", "lastName", "photoUrl", "age", "gender", "about", "skills"]
        // );

        res.json({message: "Data fetched successfully", data: connectionRequests})
    }catch(err){
        res.status(400).send("ERROR: " + err.message);
    }
});

userRouter.get("/user/connections", userAuth, async (req, res) => {
    try{
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequest.find({
            $or:[
                { fromUserId: loggedInUser._id, status: "accepted" },
                { toUserId: loggedInUser._id, status: "accepted" }
            ]
        }).populate(
            "fromUserId",
            USER_SAFE_DATA
        ).populate(
            "toUserId",
            USER_SAFE_DATA
        )

        const data = connectionRequests.map(row => {
            if(row.fromUserId._id.toString() === loggedInUser._id.toString()){
                return row.toUserId;
            }else{
                return row.fromUserId;
            }
        });

        res.json({data})
    }catch(err){
        res.status(400).send("ERROR: " + err.message);
    }
});

userRouter.get("/user/feed", userAuth, async (req, res) => {
    try{
        //User should see all the user cards except
        //0. his own card
        //1. his connection
        //2. ignored people
        //3. already send the connection request

        const loggedInUser = req.user;
        const page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 10;
        limit = limit > 50 ? 50 : limit;

        const skip = (page-1)*limit;
        
        //Find all the connection request(sent + received)
        const connectionRequest = await ConnectionRequest.find({
            $or:[
                { fromUserId: loggedInUser._id },
                { toUserId: loggedInUser._id }
            ]
        }).select("fromUserId toUserId");

        const hideUsersFromFeed = new Set();
        connectionRequest.forEach((req) => {
            hideUsersFromFeed.add(req.fromUserId.toString());
            hideUsersFromFeed.add(req.toUserId.toString());
        });

        const users = await User.find({
            $and: [
                { _id: {$nin: Array.from(hideUsersFromFeed)} },
                { _id: { $ne: loggedInUser._id } }
            ]
        })
        .select(USER_SAFE_DATA)
        .skip(skip).limit(limit);   //add pagination

        res.send(users)
    }catch(err){
        res.status(400).json({message: err.message})
    }
})



module.exports = userRouter;