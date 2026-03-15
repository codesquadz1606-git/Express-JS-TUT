const express=require("express");
const router=express.Router();
const userModel=require("../model/user.model")
const jwt=require("jsonwebtoken")

router.post("/signup",async(req,res)=>{
    const {username,password}=req.body

    const user=await userModel.create({
        username,
        password
    });

    const token=jwt.sign({id:user._id},process.env.JWT_SECRET_KEY)
    console.log(user._id)
    console.log(token)
    
    res.json({
        message:"User Created",
        user
    })
})

module.exports=router