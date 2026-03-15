const mongoose=require("mongoose");

const noteSchmea = new mongoose.Schema({
    name:String,
    task:String
})
const noteModel=mongoose.model("notesApp",noteSchmea);

module.exports=noteModel;