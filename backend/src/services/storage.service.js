import fs from 'fs';
import { Readable } from 'stream';
import { cloudinary, ensureCloudinaryConfigured } from '../config/cloudinary.config.js';
import { env } from '../config/env.config.js';
import { ApiError } from '../utils/ApiError.js';

const removeLocalFile = (localFilePath) => {
    if (localFilePath && fs.existsSync(localFilePath)) {
        try {
            fs.unlinkSync(localFilePath);
        } catch (cleanupError) {
            console.error('Failed to clean up local file:', cleanupError);
        }
    }
};

const toStorageApiError = (error) => {
    if (error instanceof ApiError) {
        return error;
    }

    const rawMessage = error?.error?.message || error?.message || 'Cloud storage upload failed';
    if (
        rawMessage.includes('Invalid Signature') ||
        rawMessage.includes('api_secret') ||
        rawMessage.includes('Cloudinary configuration')
    ) {
        return new ApiError(
            502,
            'Image/file upload failed due to invalid Cloudinary credentials. Please check CLOUDINARY_API_SECRET in backend/.env.'
        );
    }

    const statusCode = error?.http_code && error.http_code >= 400 ? error.http_code : 502;
    return new ApiError(statusCode, rawMessage);
};

export const uploadFileToCloudinary = async (localFilePath) => {
    if (!localFilePath) {
        throw new ApiError(400, 'No file path provided');
    }

    if (!fs.existsSync(localFilePath)) {
        throw new ApiError(400, `File not found at path: ${localFilePath}`);
    }

    try {
        ensureCloudinaryConfigured();

        const isPdf = localFilePath.toLowerCase().endsWith('.pdf');
        const options = {
            resource_type: isPdf ? 'raw' : 'image',
            folder: isPdf ? 'resumes' : 'profile_photos',
            use_filename: true,
            unique_filename: true,
        };

        const response = await cloudinary.uploader.upload(localFilePath, options);

        if (isPdf && response?.public_id) {
            const publicId = response.public_id.endsWith('.pdf')
                ? response.public_id
                : `${response.public_id}.pdf`;
            response.url = `https://res.cloudinary.com/${env.CLOUDINARY_CLOUD_NAME.trim()}/raw/upload/${publicId}`;
        }

        removeLocalFile(localFilePath);
        return response;
    } catch (error) {
        removeLocalFile(localFilePath);
        throw toStorageApiError(error);
    }
};

export const uploadBufferToCloudinary = (buffer, options = { folder: 'resumes', resource_type: 'raw' }) => {
    try {
        ensureCloudinaryConfigured();
    } catch (error) {
        return Promise.reject(toStorageApiError(error));
    }

    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
            if (result) {
                resolve(result);
            } else {
                reject(toStorageApiError(error));
            }
        });

        const readableStream = new Readable();
        readableStream.push(buffer);
        readableStream.push(null);
        readableStream.pipe(stream);
    });
};

