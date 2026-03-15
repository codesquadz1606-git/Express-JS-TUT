import app from "./src/app.js"
import connectToDb from "./src/db/db.js"


connectToDb()
app.listen(3000,()=>{
    console.log("Listening at 3000")
})