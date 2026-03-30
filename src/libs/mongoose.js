import mongoose from "mongoose";

export async function dbConnect() {
  if (mongoose.connection.readyState >= 1) return;

  try {
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s
    });
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("CRITICAL: MongoDB connection failed. Please check your IP whitelist in Atlas.");
    console.error("Error details:", error.message);
    throw new Error("Database connection failed. Check server logs.");
  }
}
