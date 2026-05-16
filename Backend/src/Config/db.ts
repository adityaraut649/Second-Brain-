import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

console.log("MONGO_URI:", process.env.MONGO_URI); // ← add this

const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("MongoDB connected ✅");
  } catch (error) {
    console.error("DB connection failed ❌", error);
    process.exit(1);
  }
};

export default connectDB;
