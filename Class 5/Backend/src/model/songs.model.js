const mongoose=require("mongoose");

const songSchmea=new mongoose.Schema({
    title:String,
    artist:String,
    audioFile:String,
    mood:String
})

const songModel=mongoose.model("c-Songs",songSchmea);

module.exports=songModel;