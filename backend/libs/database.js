import mongoose from "mongoose";
import "dotenv/config";

export async function startServer() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected!");
    console.log("Database: collab-workspace");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw err;
  }
}
