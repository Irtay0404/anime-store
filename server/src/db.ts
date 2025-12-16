import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect("mongodb://mongo:27017/anime-store");
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
}
