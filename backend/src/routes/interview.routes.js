import express from 'express';
import isAuthenticated from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { validateStartInterview, validateSendMessage } from '../validators/interview.validator.js';
import { startInterview, sendMessage } from '../controllers/interview.controller.js';

const router = express.Router();

router.post('/start', isAuthenticated, validate(validateStartInterview), startInterview);
router.post('/message', isAuthenticated, validate(validateSendMessage), sendMessage);

export default router;

