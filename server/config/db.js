const mongoose = require("mongoose");
const url = process.env.MONGODB_URI;
const connectDb = async () => {
  try {
    await mongoose.connect(url);
    console.log("Database connected");
  } catch (error) {
    console.log("Failed to connect Database");
  }
};

module.exports = connectDb;
