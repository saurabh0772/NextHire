import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../../uploads');

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const diskStorage = multer.diskStorage({
    destination(_req, _file, cb) {
        cb(null, uploadsDir);
    },
    filename(_req, file, cb) {
        const ext = path.extname(file.originalname);
        const baseName = path.basename(file.originalname, ext).replace(/\s+/g, '_');
        cb(null, `${Date.now()}-${baseName}${ext}`);
    },
});

const profileFileFilter = (req, file, cb) => {
    if (file.fieldname === 'profilePhoto' || file.fieldname === 'file') {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp)$/i) && !file.mimetype.startsWith('image/')) {
            req.fileValidationError = 'Only image files are allowed!';
            return cb(new Error('Only image files are allowed!'), false);
        }
    } else if (file.fieldname === 'resume') {
        if (!file.originalname.match(/\.pdf$/i) && file.mimetype !== 'application/pdf') {
            req.fileValidationError = 'Only PDF files are allowed!';
            return cb(new Error('Only PDF files are allowed!'), false);
        }
    }
    return cb(null, true);
};

const imageOnlyFilter = (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        return cb(null, true);
    }
    return cb(new Error('Only image files are allowed!'), false);
};

const diskUpload = multer({
    storage: diskStorage,
    fileFilter: profileFileFilter,
    limits: { fileSize: MAX_FILE_SIZE },
});

const companyLogoUpload = multer({
    storage: diskStorage,
    fileFilter: imageOnlyFilter,
    limits: { fileSize: MAX_FILE_SIZE },
});

const memoryUpload = multer({
    storage: multer.memoryStorage(),
});

export const singleProfilePhotoUpload = diskUpload.single('profilePhoto');

export const multipleUserUpload = diskUpload.fields([
    { name: 'profilePhoto', maxCount: 1 },
    { name: 'resume', maxCount: 1 },
    { name: 'file', maxCount: 1 },
]);

export const companyLogoSingleUpload = companyLogoUpload.single('file');

export const resumeMemoryUpload = memoryUpload.single('resume');

