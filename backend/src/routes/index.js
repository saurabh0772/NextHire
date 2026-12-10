import express from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import companyRoutes from './company.routes.js';
import jobRoutes from './job.routes.js';
import applicationRoutes from './application.routes.js';
import resumeRoutes from './resume.routes.js';
import interviewRoutes from './interview.routes.js';
import analyticsRoutes from './analytics.routes.js';

const router = express.Router();

router.use('/user', authRoutes);
router.use('/user', userRoutes);
router.use('/company', companyRoutes);
router.use('/job', jobRoutes);
router.use('/application', applicationRoutes);
router.use('/resume', resumeRoutes);
router.use('/interview', interviewRoutes);
router.use('/analytics', analyticsRoutes);

export default router;

