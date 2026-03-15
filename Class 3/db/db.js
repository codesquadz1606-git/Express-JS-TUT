const mongoose=require("mongoose");

function connectToDb(){
    mongoose.connect("mongodb://localhost:27017/db_connect")
    .then(()=>{
        console.log("Connected to the database successfully");
    })
    .catch((err)=>{
        console.error("Error connecting to the database:", err);
    });
}

module.exports=connectToDb;