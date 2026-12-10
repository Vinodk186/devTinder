const express = require("express");

const app = express();

// app.use("/route", rH1, [rH2, rH3], rH4, rH5)

app.use(
    "/user",
    (req, res, next) => {
        //Route Handler 1
        console.log("Handling the route user 1!!");
        // res.send("1st Response!!");
        next();
    },
    (req, res, next) => {
        //Route Handler 2
        console.log("Handling the route user 2!!");
        res.send("2nd Response!!");
    },
    (req, res, next) => {
        //Route Handler 3
        console.log("Handling the route user 3!!");
        res.send("3rd Response!!");
    },
    (req, res, next) => {
        //Route Handler 4
        console.log("Handling the route user 4!!");
        res.send("4th Response!!");
    },
    (req, res, next) => {
        //Route Handler 5
        console.log("Handling the route user 5!!");
        res.send("5th Response!!");
    }
);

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