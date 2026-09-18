const mongoose = require("mongoose");

const connectDatabase = async () => {
  const uri = process.env.MONGO_URI || process.env.MONGO_URL;

  if (!uri) {
    throw new Error("MONGO_URI is required");
  }

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log("MongoDB connection established");
};

module.exports = { connectDatabase };
