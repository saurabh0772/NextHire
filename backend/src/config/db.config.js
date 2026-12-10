import mongoose from 'mongoose';
import { env } from './env.config.js';

/**
 * Connect to MongoDB before starting the HTTP server.
 */
const connectDB = async () => {
    if (!env.MONGO_URI) {
        throw new Error('MONGO_URI is missing from environment variables.');
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(env.MONGO_URI);
    console.log('MongoDB connected successfully');
};

export default connectDB;

