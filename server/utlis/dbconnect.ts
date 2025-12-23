import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async (): Promise<void> => {
  try {
    const URI: string | undefined = process.env.DBURI;

    if (!URI) {
      throw new Error("DBURI is not defined in environment variables");
    }

    await mongoose.connect(URI);

    console.log(" The database is connected");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
};

connectDB();

export default connectDB;