const mongoose = require("mongoose");

const dbConnect = async () => {
  const mongoUri = process.env.MONGODB_URI;
  const dbName = process.env.DB_NAME;

  if (!mongoUri || !dbName) {
    throw new Error("MONGODB_URI and DB_NAME must be set in the .env file");
  }

  try {
    await mongoose.connect(mongoUri, { dbName });
    console.log(`MongoDB connected successfully to ${dbName}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw error;
  }
};

module.exports = dbConnect;
