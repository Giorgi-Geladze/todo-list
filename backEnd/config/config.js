const mongoose = require("mongoose")
require("dotenv").config()
const mongoURL = "mongodb://localhost:27017/todoApp";
// const mongoURL = process.env.MONGOURL

const connectDB = async() => {
    try {
        await mongoose.connect(mongoURL)
        console.log(`database connection is successfuly`);
        
    } catch (error) {
        console.log(`database connection error: ${error}`);
        process.exit(1)
    }
}

module.exports = connectDB