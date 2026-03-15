// import express from "express"
import { Router } from "express";

const router=Router()

router.get("/",(req,res)=>{
    res.send("All Data")
});

router.post("/",(req,res)=>{
    // const data=req.body
    res.send("Post Command")
})

export default router;