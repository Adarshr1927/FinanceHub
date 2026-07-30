// This file is responsible for connecting our backend to MongoDB using Mongoose

const mongoose = require("mongoose");

// This function connects to the database
// We call it once when the server starts (see server.js)
const connectDB = async () => {
  try {
    // mongoose.connect() returns a promise, so we use async/await
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    // If connection fails, we log the error and stop the server
    console.log("Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
