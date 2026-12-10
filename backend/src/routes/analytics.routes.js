import express from 'express';
import isAuthenticated from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/role.middleware.js';
import { ROLES } from '../constants/roles.js';
import { getRecruiterAnalytics } from '../controllers/analytics.controller.js';

const router = express.Router();

router.get('/recruiter', isAuthenticated, authorizeRoles(ROLES.RECRUITER), getRecruiterAnalytics);

export default router;

