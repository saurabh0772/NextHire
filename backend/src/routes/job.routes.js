import express from 'express';
import isAuthenticated from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/role.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { ROLES } from '../constants/roles.js';
import { validateCreateJob, validateJobIdParam } from '../validators/job.validator.js';
import { postJob, getAllJobs, getJobById, getAdminJobs } from '../controllers/job.controller.js';

const router = express.Router();

router.post(
    '/post',
    isAuthenticated,
    authorizeRoles(ROLES.RECRUITER),
    validate(validateCreateJob),
    postJob
);
router.get('/get', getAllJobs);
router.get('/getadminjobs', isAuthenticated, authorizeRoles(ROLES.RECRUITER), getAdminJobs);
router.get('/get/:id', validate(validateJobIdParam), getJobById);

export default router;

