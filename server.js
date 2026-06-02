const express  = require("express");
const mongoose = require("mongoose");
const User = require("./model/User");

const app = express()

app.listen(5000,() => {
console.log("backend work");
});

app.get("/",(req,res)=>{
    res.send("work aguthu da ")
});

mongoose
  .connect("mongodb://127.0.0.1:27017/DeepakDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

  app.get ("/create", async (req,res)=>{
    const user  = await User.create({
        name:"deepak",
        age:21
    });
    res.send (user);
  })