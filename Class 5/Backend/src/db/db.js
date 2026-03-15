const mongoose=require("mongoose");

function connectToDB(){
    mongoose.connect("mongodb://localhost:27017/code-songs")
    .then(()=>{
        console.log("Connected to DB")
    })
    .catch((err)=>{
        console.log(err)
    })
}

module.exports=connectToDB;