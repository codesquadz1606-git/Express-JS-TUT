const mongoose=require("mongoose")

function connectToDb(){
    mongoose.connect("mongodb://localhost:27017/auth-codesquadz")
    .then(()=>{
        console.log("Connected Database")
    })
    .catch((err)=>{
        console.log(err)
    })
}

module.exports=connectToDb;