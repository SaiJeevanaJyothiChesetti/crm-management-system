const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    if (
      !process.env.MONGO_URI ||
      process.env.MONGO_URI === "your_mongodb_connection"
    ) {
      console.warn("MongoDB skipped: add a real MONGO_URI in server/.env");
      return;
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
