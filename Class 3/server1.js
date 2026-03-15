const express = require('express');
const app = express();
const connectToDb=require("./db/db");

// TO connect with the database we need to install mongoose package
connectToDb();
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});