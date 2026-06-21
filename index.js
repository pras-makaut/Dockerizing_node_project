const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.get("/home",(req,res) => {
    res.send("welcome to home page");
})

app.listen(process.env.PORT,() => {
    console.log(`Server is running on port ${process.env.PORT}`);
})