require('dotenv').config();
const express = require('express');
const app=express();


app.get("/",(req,res)=>{
    res.send("Prakas is back-end server is running");
    console.log("Server is running");
})
app.get("/xyz",(req,res)=>{
    res.send("xyz endpoint hit");
    console.log("xyz endpoint hit");
})
app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
});