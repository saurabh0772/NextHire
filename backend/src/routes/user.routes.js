import express from 'express';
import { updateProfile, getUser } from '../controllers/user.controller.js';
import isAuthenticated from '../middlewares/auth.middleware.js';
import { multipleUserUpload } from '../middlewares/upload.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { validateUpdateProfile } from '../validators/user.validator.js';

const router = express.Router();

router.put(
    '/update-profile',
    isAuthenticated,
    multipleUserUpload,
    validate(validateUpdateProfile),
    updateProfile
);
router.get('/me', isAuthenticated, getUser);

export default router;

