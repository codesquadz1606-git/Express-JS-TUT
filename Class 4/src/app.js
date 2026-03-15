const express=require("express");
const app=express();
const expressRouter=require("./router/notes.routes")

app.use(express.json())
app.use("/app",expressRouter);

module.exports=app;