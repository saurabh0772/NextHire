import express from 'express';
import { register, login, logout } from '../controllers/auth.controller.js';
import { multipleUserUpload } from '../middlewares/upload.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { authRateLimiter } from '../middlewares/rateLimit.middleware.js';
import { validateRegister, validateLogin } from '../validators/auth.validator.js';

const router = express.Router();

router.post('/register', authRateLimiter, multipleUserUpload, validate(validateRegister), register);
router.post('/login', authRateLimiter, validate(validateLogin), login);
router.get('/logout', logout);

export default router;

