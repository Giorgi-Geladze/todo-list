const express = require('express');
const app = express();
const todoRoutes = require("./routes/routes")
const mongoDB = require("./config/config")
const cors = require("cors")
require("dotenv").config()

const ORIGIN = process.env.origin || "http://127.0.0.1:5500";
const RENDER_ORIGIN = "https://todo-list-1-bih6.onrender.com";
const PORT = process.env.PORT || 3000;
const mongoURL = process.env.MONGOURL || "mongodb://localhost:27017/todoApp";

// app.use(cors()) // ეს ყველა პორტს დაუშვებს, ქვედა მხოლოდ ამ ერთს
app.use(cors({
    origin: process.env.NODE_ENV === "production" ? RENDER_ORIGIN : ORIGIN
}));

mongoDB()

app.use(express.json())

app.use("/todoApp", todoRoutes)


app.listen(PORT, ()=>{
    console.log(`server is running on ${PORT}`);
    console.log(`everything is great!`)
})
