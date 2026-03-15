import mongoose from "mongoose";

const dataSchema=new mongoose.Schema({
    id:Number,
    first_name:String,
    last_name:String,
    gender:String,
    department:String,
    salary:Number
})

const dataModel=mongoose.model("big-data",dataSchema);
export default dataModel