const express=require("express");
const app=express();

app.use(express.json()); // To parse JSON data from the request body

app.post("/post",(req,res)=>{
    const {name,city}=req.body;
    // res.send(data);
    // console.log(req.body);
    console.log(name,city);
});

app.get("/post/:id",(req,res)=>{
    const data=req.params;
    res.send(data);
})

app.get("/details",(req,res)=>{
    const data=req.query;
    res.send(data);
});

// Req are of three types:
    // 1. Query params - /post?name=John&age=30
    // 2. Route params - /post/123
    // 3. Body params - {name: "John", age: 30}

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})