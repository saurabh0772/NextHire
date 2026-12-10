import multer from 'multer';
import path from 'path';
import { ApiError } from '../utils/ApiError.js';

export const MAX_IMAGE_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const MAX_RESUME_FILE_SIZE = 5 * 1024 * 1024; // 5MB (existing strict limit)

const ALLOWED_IMAGE_MIME_TYPES = new Set([
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
]);

const ALLOWED_IMAGE_EXTENSIONS = /\.(jpg|jpeg|png|gif|webp)$/i;
const ALLOWED_PDF_EXTENSION = /\.pdf$/i;

const memoryStorage = multer.memoryStorage();

const isImageFile = (file) =>
    ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype?.toLowerCase()) ||
    ALLOWED_IMAGE_EXTENSIONS.test(file.originalname || '');

const isPdfFile = (file) =>
    file.mimetype?.toLowerCase() === 'application/pdf' ||
    ALLOWED_PDF_EXTENSION.test(file.originalname || '');

/**
 * Validates magic-byte file signatures to prevent MIME/extension spoofing.
 */
export const hasValidSignature = (buffer, kind) => {
    if (!Buffer.isBuffer(buffer) || buffer.length < 4) {
        return false;
    }

    if (kind === 'pdf') {
        return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
    }

    if (kind === 'image') {
        const isPng =
            buffer.length >= 8 &&
            buffer[0] === 0x89 &&
            buffer[1] === 0x50 &&
            buffer[2] === 0x4e &&
            buffer[3] === 0x47 &&
            buffer[4] === 0x0d &&
            buffer[5] === 0x0a &&
            buffer[6] === 0x1a &&
            buffer[7] === 0x0a;
        const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
        const isGif =
            buffer.subarray(0, 4).toString('ascii') === 'GIF8';
        const isWebp =
            buffer.length >= 12 &&
            buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
            buffer.subarray(8, 12).toString('ascii') === 'WEBP';

        return isPng || isJpeg || isGif || isWebp;
    }

    return false;
};

const validateBufferedFiles = (expectedFieldKinds) => (req, _res, next) => {
    const filesToCheck = [];

    if (req.file) {
        filesToCheck.push(req.file);
    }

    if (req.files && typeof req.files === 'object') {
        Object.values(req.files).forEach((arr) => {
            if (Array.isArray(arr)) {
                filesToCheck.push(...arr);
            }
        });
    }

    for (const file of filesToCheck) {
        const kind = expectedFieldKinds[file.fieldname];
        if (!kind) {
            return next(new ApiError(400, `Unexpected upload field: ${file.fieldname}`));
        }

        if (!hasValidSignature(file.buffer, kind)) {
            const msg =
                kind === 'pdf'
                    ? 'Invalid PDF file signature. Please upload a valid PDF.'
                    : 'Invalid image file signature. Please upload a valid PNG, JPEG, GIF, or WebP image.';
            return next(new ApiError(400, msg));
        }
    }

    return next();
};

const profileFileFilter = (req, file, cb) => {
    if (file.fieldname === 'profilePhoto' || file.fieldname === 'file') {
        if (!isImageFile(file)) {
            req.fileValidationError = 'Only image files are allowed!';
            return cb(new Error('Only image files are allowed!'), false);
        }
        return cb(null, true);
    }

    if (file.fieldname === 'resume') {
        if (!isPdfFile(file)) {
            req.fileValidationError = 'Only PDF files are allowed!';
            return cb(new Error('Only PDF files are allowed!'), false);
        }
        return cb(null, true);
    }

    return cb(new ApiError(400, `Unexpected upload field: ${file.fieldname}`), false);
};

const imageOnlyFilter = (_req, file, cb) => {
    if (isImageFile(file)) {
        return cb(null, true);
    }
    return cb(new Error('Only image files are allowed!'), false);
};

const resumeOnlyFilter = (_req, file, cb) => {
    if (isPdfFile(file)) {
        return cb(null, true);
    }
    return cb(new Error('Only PDF files are supported'), false);
};

const profileMemoryUpload = multer({
    storage: memoryStorage,
    fileFilter: profileFileFilter,
    limits: {
        fileSize: MAX_IMAGE_FILE_SIZE,
        files: 2,
        parts: 25,
    },
});

const companyLogoMemoryUpload = multer({
    storage: memoryStorage,
    fileFilter: imageOnlyFilter,
    limits: {
        fileSize: MAX_IMAGE_FILE_SIZE,
        files: 1,
        parts: 15,
    },
});

const resumeOnlyMemoryUpload = multer({
    storage: memoryStorage,
    fileFilter: resumeOnlyFilter,
    limits: {
        fileSize: MAX_RESUME_FILE_SIZE,
        files: 1,
        parts: 10,
    },
});

const wrapUploadMiddleware = (multerMiddleware, expectedFieldKinds) => [
    multerMiddleware,
    validateBufferedFiles(expectedFieldKinds),
];

export const singleProfilePhotoUpload = wrapUploadMiddleware(
    profileMemoryUpload.single('profilePhoto'),
    { profilePhoto: 'image' }
);

export const multipleUserUpload = wrapUploadMiddleware(
    profileMemoryUpload.fields([
        { name: 'profilePhoto', maxCount: 1 },
        { name: 'resume', maxCount: 1 },
        { name: 'file', maxCount: 1 },
    ]),
    {
        profilePhoto: 'image',
        resume: 'pdf',
        file: 'image',
    }
);

export const companyLogoSingleUpload = wrapUploadMiddleware(
    companyLogoMemoryUpload.single('file'),
    { file: 'image' }
);

export const resumeMemoryUpload = wrapUploadMiddleware(
    resumeOnlyMemoryUpload.single('resume'),
    { resume: 'pdf' }
);

export const getSafeFilenameBase = (originalname = 'file') => {
    const ext = path.extname(originalname);
    const base = path.basename(originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    return base || 'file';
};
