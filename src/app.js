const express = require("express");

const app = express();

app.get("/getUserData", (req, res) => {
    // Logic of DB call and get user data

    throw new Error("dvdzhjf")
    res.send("User data sent");
})

//wild card error handling using app.use
app.use("/", (err, req, res, next) => {
    if(err){
        // Log your error
        res.status(500).send("something went wrong");
    }
});

// const {adminAuth, userAuth} = require("./middlewares/auth")

// //Handle Auth Middleware for all GET, POST, ..... requests
// app.use("/admin", adminAuth);
// // app.use("/user", userAuth);

// app.get("/user", userAuth, (req, res) => {
//     res.send("user data sent");
// })

// app.get("/admin/getAllData", (req, res) => {
//     res.send("All Data Sent");
// })

// app.get("/admin/deleteUser", (req, res) => {
//     res.send("Deleted a user");
// })

/*
app.get("/user/:userId/:name/:password", (req, res)=>{
    console.log(req.params);
    // console.log(req.query);
    res.send({firstName:"Vinod", lastName:"Kumar"})
})

app.post("/user", (req,res)=>{
    //saving data to the DB
    res.send("Data successfully saved to the data base")
})

app.delete("/user", (req,res)=>{
    res.send("Deleted successfully")
})

app.use("/test", (req, res)=>{
    res.send("Hello from the server")
})
*/

app.listen(3000, ()=>{
    console.log("Server is successfully listening on PORT 3000....")
})