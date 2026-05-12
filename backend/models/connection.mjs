import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ silent: process.env.NODE_ENV === 'production' });

// This pulls the local address from your .env file
const URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/zeno';

const connectDB = async () => {
    try {
        await mongoose.connect(URI);
        console.log('Successfully connected to LOCAL MongoDB (Zeno)...');
    } catch (err) {
        console.error('MongoDB connection error:', err.message);
        // This helps us see why it failed without crashing everything immediately
    }
};

export default connectDB;