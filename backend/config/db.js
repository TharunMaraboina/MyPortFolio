import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

export const connectDB = async () => {
    // Determine the URI, fallback to local test DB if missing
    const dbURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio';
    try {
        const conn = await mongoose.connect(dbURI, {
            // Optional: you can include these if required by older Mongoose versions, but 6+ defaults them.
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
};
