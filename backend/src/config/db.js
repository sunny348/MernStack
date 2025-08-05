const mongoose = require('mongoose'); // ✅ CommonJS

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://sanpreetsingh836:hU60kVdyazcyJwXc@cluster0.cknr5xg.mongodb.net/notes_db?retryWrites=true&w=majority&appName=Cluster0"
    );

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB", error);
  }
};

module.exports = connectDB; // ✅ CommonJS export
