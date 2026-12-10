import path from 'path';
import { Readable } from 'stream';
import { cloudinary, ensureCloudinaryConfigured } from '../config/cloudinary.config.js';
import { ApiError } from '../utils/ApiError.js';
import { normalizeCloudinaryUrl } from '../utils/cloudinaryUrl.js';

const MAX_CONCURRENT_UPLOADS = 5;
let activeUploads = 0;
const waitQueue = [];

const acquireUploadSlot = () => {
    if (activeUploads < MAX_CONCURRENT_UPLOADS) {
        activeUploads += 1;
        return Promise.resolve();
    }
    return new Promise((resolve) => {
        waitQueue.push(resolve);
    });
};

const releaseUploadSlot = () => {
    const next = waitQueue.shift();
    if (next) {
        next();
    } else {
        activeUploads = Math.max(0, activeUploads - 1);
    }
};

export { normalizeCloudinaryUrl };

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

const sanitizeFilenameBase = (originalname = 'file') => {
    const ext = path.extname(originalname);
    const base = path.basename(originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    return base || 'file';
};

/**
 * Uploads an in-memory Buffer directly to Cloudinary using upload_stream().
 * Always resolves with HTTPS secure_url and bounds concurrent streams.
 */
export const uploadBufferToCloudinary = async (
    buffer,
    options = { folder: 'resumes', resource_type: 'raw' }
) => {
    if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
        throw new ApiError(400, 'Invalid or empty file buffer');
    }

    ensureCloudinaryConfigured();
    await acquireUploadSlot();

    try {
        const result = await new Promise((resolve, reject) => {
            const uploadOptions = {
                secure: true,
                ...options,
            };

            const stream = cloudinary.uploader.upload_stream(uploadOptions, (error, res) => {
                if (res) {
                    const secureUrl = normalizeCloudinaryUrl(res.secure_url || res.url);
                    resolve({
                        ...res,
                        secure_url: secureUrl,
                        url: secureUrl,
                    });
                } else {
                    reject(toStorageApiError(error));
                }
            });

            Readable.from(buffer).pipe(stream);
        });

        return result;
    } catch (error) {
        throw toStorageApiError(error);
    } finally {
        releaseUploadSlot();
    }
};

export const uploadImageBufferToCloudinary = async (
    buffer,
    { folder = 'profile_photos', originalname = 'image' } = {}
) => {
    const safeBase = sanitizeFilenameBase(originalname);
    return uploadBufferToCloudinary(buffer, {
        folder,
        resource_type: 'image',
        public_id: `${Date.now()}-${safeBase}`,
    });
};

export const uploadResumeBufferToCloudinary = async (
    buffer,
    { folder = 'resumes', originalname = 'resume.pdf' } = {}
) => {
    const safeBase = sanitizeFilenameBase(originalname);
    return uploadBufferToCloudinary(buffer, {
        folder,
        resource_type: 'raw',
        public_id: `${Date.now()}-${safeBase}.pdf`,
    });
};
