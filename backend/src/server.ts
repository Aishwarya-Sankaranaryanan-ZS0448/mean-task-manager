import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app";

dotenv.config();
console.log("MONGO_URI:", process.env.MONGO_URI);
const PORT = 5000;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("MongoDB Connected Successfully ✅");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} 🚀`);
    });

  } catch (error) {
    console.error("Database connection failed ❌");
    console.error(error);
  }
};

startServer();