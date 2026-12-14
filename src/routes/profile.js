const express = require("express");
const profileRouter = express.Router();
const bcrypt = require("bcrypt");

const { validateEditProfileData, validateUpdatedPassword } = require("../utils/validation");

const {userAuth} = require("../middlewares/auth");

profileRouter.get("/profile/view", userAuth, async (req, res) => {
    try {
        const user = req.user;
        res.send(user);
    } catch (err) {
        res.status(400).send("ERROR : " + err.message)
    }
})

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
    try{
        if(!validateEditProfileData(req)){
            throw new Error("Invalid Edit request!!!!");
        }

        const loggedInUser = req.user;

        Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));

       await loggedInUser.save(); //Saving the user data in database

        // res.send(`${loggedInUser.firstName} your profile updated Successfully`);

        res.json({
            message: `${loggedInUser.firstName} your profile updated Successfully`, 
            data: loggedInUser
        });
        
    } catch(err){
        res.status(400).send("ERROR: " + err.message);
    }
})

//Forgot password
profileRouter.patch("/profile/password", userAuth, async (req, res) => {
    try {
        validateUpdatedPassword(req);
        const { password } = req.body;
        const loggedInUser = req.user;
        //Encrypt the password
        const passwordHash = await bcrypt.hash(password, 10);
        loggedInUser.password = passwordHash;
        await loggedInUser.save();
        // res.cookie("token", null, {
        //     expires: new Date(Date.now())
        // })
        res.json({
            message: `${loggedInUser.firstName} your password updated Successfully`,
            data: loggedInUser
        });
    } catch (err) {
        res.status(400).send("Error: " + err.message);
    }
})


module.exports = profileRouter;