const express=require("express");
const router=express.Router();
const songModel=require("../model/songs.model")
const multer=require("multer");
const uploadFile = require("../services/songs.services");

const storage=multer({storage:multer.memoryStorage()})

router.use(express.json());

router.post("/songs",storage.single("audioFile"),async(req,res)=>{
    const {title,artist,mood}=req.body
    // console.log(title,artist,audioFile,mood)

    console.log(req.body)
    console.log(req.file)

    let fileData=await uploadFile(req.file);
    // res.send(fileData);
    let songs=songModel.create({
        title:title,
        artist:artist,
        audioFile:fileData.url,
        mood:mood
    })

    res.json({
        message:"Song Created",
        songs
    })
})

router.get("/songs",(req,res)=>{
    res.json({
        message:"All songs fetched"
    })
})

module.exports=router