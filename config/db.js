import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://admin:admin@cluster0.uvrkzoq.mongodb.net/');
    console.log("MongoDB connected successfully");
    } catch (error) {   
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  } 
};

export default connectDB;