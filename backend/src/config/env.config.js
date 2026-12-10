import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from backend/.env if present
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const frontendUrl = process.env.FRONTEND_URL || '';

export const env = Object.freeze({
    PORT: Number(process.env.PORT) || 8000,
    NODE_ENV: nodeEnv,
    FRONTEND_URL: frontendUrl,
    MONGO_URI: process.env.MONGO_URI || '',
    SECRET_KEY: process.env.SECRET_KEY || '',
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
    GROQ_API_KEY: process.env.GROQ_API_KEY || '',
    GROQ_MODEL: process.env.GROQ_MODEL || 'openai/gpt-oss-120b',
    isProduction: nodeEnv === 'production' || frontendUrl.includes('vercel.app'),
    isDevelopment: nodeEnv === 'development',
    isTest: nodeEnv === 'test',
});

