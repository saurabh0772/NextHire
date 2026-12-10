import express from 'express';
import isAuthenticated from '../middlewares/auth.middleware.js';
import { resumeMemoryUpload } from '../middlewares/upload.middleware.js';
import { parseAndUpdateResume } from '../controllers/resume.controller.js';

const router = express.Router();

router.post('/parse', isAuthenticated, resumeMemoryUpload, parseAndUpdateResume);

export default router;

