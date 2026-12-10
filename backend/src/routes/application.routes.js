import express from 'express';
import isAuthenticated from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/role.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { ROLES } from '../constants/roles.js';
import {
    validateApplicationIdParam,
    validateUpdateApplicationStatus,
} from '../validators/application.validator.js';
import {
    applyJob,
    getAppliedJobs,
    getApplicants,
    updateStatus,
    getRecruiterApplications,
} from '../controllers/application.controller.js';

const router = express.Router();

router.get('/apply/:id', isAuthenticated, validate(validateApplicationIdParam), applyJob);
router.get('/get', isAuthenticated, getAppliedJobs);
router.get(
    '/:id/applicants',
    isAuthenticated,
    authorizeRoles(ROLES.RECRUITER),
    validate(validateApplicationIdParam),
    getApplicants
);
router.post(
    '/status/:id/update',
    isAuthenticated,
    authorizeRoles(ROLES.RECRUITER),
    validate(validateUpdateApplicationStatus),
    updateStatus
);
router.get(
    '/recruiter/all',
    isAuthenticated,
    authorizeRoles(ROLES.RECRUITER),
    getRecruiterApplications
);

export default router;

