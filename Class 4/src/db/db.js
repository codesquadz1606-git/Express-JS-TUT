const mongoose=require("mongoose");

function connectToDb(){
    mongoose.connect("mongodb://localhost:27017/codeSquadz")
    .then(()=>{
        console.log("Database connected");
    })
    .catch(()=>{
        console.log("Error in connecting");
    })
}

module.exports=connectToDb;