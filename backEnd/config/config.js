const mongoose = require("mongoose")
require("dotenv").config()

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.mongoURL)
        console.log(`database connection is successfuly`);
        
    } catch (error) {
        console.log(`database connection error: ${error}`);
        process.exit(1)
    }
}

module.exports = connectDB