import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.config.js';

const requiredEnvVars = [
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
];

export const ensureCloudinaryConfigured = () => {
    const missingEnvVars = requiredEnvVars.filter((key) => !env[key]?.trim());
    if (missingEnvVars.length > 0) {
        throw new Error(`Cloudinary configuration is incomplete: missing ${missingEnvVars.join(', ')}`);
    }

    const cloudName = env.CLOUDINARY_CLOUD_NAME.trim();
    const apiKey = env.CLOUDINARY_API_KEY.trim();
    const apiSecret = env.CLOUDINARY_API_SECRET.trim();

    if (apiKey === apiSecret) {
        throw new Error(
            'Cloudinary configuration error: CLOUDINARY_API_SECRET matches CLOUDINARY_API_KEY. Please set your actual Cloudinary API Secret.'
        );
    }

    cloudinary.config({
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
    });
};

if (requiredEnvVars.every((key) => Boolean(env[key]?.trim()))) {
    cloudinary.config({
        cloud_name: env.CLOUDINARY_CLOUD_NAME.trim(),
        api_key: env.CLOUDINARY_API_KEY.trim(),
        api_secret: env.CLOUDINARY_API_SECRET.trim(),
    });
}

export { cloudinary };

