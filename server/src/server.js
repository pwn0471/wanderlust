 import express from "express";
 import dotenv from "dotenv";

 
import { connectDB } from "./lib/db.js";

 dotenv.config();
 const app = express();


 app.get("/", (req,res)=>{
    res.send("hi i am root");
 })

 const PORT = process.env.PORT;
 app.listen(PORT, ()=>{
    console.log(`Server is running at port ${PORT}`);
    connectDB();
 })