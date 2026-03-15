import mongoose, { connect } from "mongoose";

export default function connectToDb(){
    mongoose.connect("mongodb://localhost:27017/codeSquadz")
    .then(()=>{
        console.log("Connected to Db")
    })
    .catch((err)=>{
        console.log(err)
    })
}