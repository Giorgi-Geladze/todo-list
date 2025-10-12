const mongoose = require("mongoose")
require("dotenv").config()
const mongoURL = process.env.MONGOURL || "mongodb://localhost:27017/todoApp"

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