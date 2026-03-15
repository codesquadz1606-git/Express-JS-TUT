const express=require("express");
const router=express.Router();
const noteModel=require("../model/notes.model")
const cors=require("cors") // helps us to access api on frontend

router.use(cors())

router.get("/notes",async(req,res)=>{

    const task=await noteModel.find();

    res.status(200).json({
        message:"Task Fetched",
        task
    })
})

router.post("/notes",(req,res)=>{
    const {name,task}=req.body
    const taskCreation=noteModel.create({
        name,task
    })
    res.status(200).json({
        message:"Task Created",
        taskCreation
    })
})

router.patch("/notes",async(req,res)=>{
    const {name,task}=req.body;
    const taskUpdate=await noteModel.findOneAndUpdate(
        {"name":name},
        {"task":task}
    )

    res.status(200).json({
        message:"Data Updated"
    })
})

router.delete("/notes",async (req,res)=>{
    const {name}=req.query;
    const taskDelete=await noteModel.findOneAndDelete({"name":name});

    // console.log(req.query)

    res.status(200).json({
        message:"Task Deleted"
    })
})

module.exports=router;