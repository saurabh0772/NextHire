import express from 'express';
import isAuthenticated from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/role.middleware.js';
import { companyLogoSingleUpload } from '../middlewares/upload.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { ROLES } from '../constants/roles.js';
import {
    validateRegisterCompany,
    validateCompanyIdParam,
    validateUpdateCompany,
} from '../validators/company.validator.js';
import {
    registerCompany,
    getCompany,
    getCompanyById,
    updateCompany,
    getPastRecruiters,
} from '../controllers/company.controller.js';

const router = express.Router();

router.post(
    '/register',
    isAuthenticated,
    authorizeRoles(ROLES.RECRUITER),
    validate(validateRegisterCompany),
    registerCompany
);
router.get('/get', isAuthenticated, authorizeRoles(ROLES.RECRUITER), getCompany);
router.get('/get/:id', isAuthenticated, validate(validateCompanyIdParam), getCompanyById);
router.put(
    '/update/:id',
    isAuthenticated,
    authorizeRoles(ROLES.RECRUITER),
    companyLogoSingleUpload,
    validate(validateUpdateCompany),
    updateCompany
);
router.get('/past-recruiters', getPastRecruiters);

export default router;

