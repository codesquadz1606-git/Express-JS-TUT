const express=require("express");
const app=express();

// Install Postman to test the API's

// Crud operations in API's

// Create - POST
// Read - GET
// Update - PUT
// Delete - DELETE

app.get("/home",(req,res)=>{
    res.send("This is the home page");
})

app.post("/post",(req,res)=>{
    res.send("This is the post page");
})

app.put("/put",(req,res)=>{
    res.send("This is the update page");
})

app.delete("/delete",(req,res)=>{
    res.send("This is the delete page");
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})