import express from "express";
import mongoose from "mongoose";
const app = express();

app.get("/", (req,res)=>{
    res.send("working");
})
app.listen(8080, ()=>{
    console.log("server is listening to port 8080")

})