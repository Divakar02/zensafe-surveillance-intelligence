const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI is not configured. Database-backed routes will be unavailable until it is set.");
    return false;
  }
  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected.");
    return true;
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    throw err;
  }
};

module.exports = connectDB;
