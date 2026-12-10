import mongoose from 'mongoose';
import { APPLICATION_STATUS_VALUES } from '../constants/applicationStatus.js';

export const validateApplicationIdParam = (req) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return 'Invalid ID';
    }
    return null;
};

export const validateUpdateApplicationStatus = (req) => {
    const idError = validateApplicationIdParam(req);
    if (idError) return idError;

    const { status } = req.body || {};
    if (!status) {
        return 'status is required';
    }

    if (!APPLICATION_STATUS_VALUES.includes(String(status).toLowerCase())) {
        return `Status must be one of: ${APPLICATION_STATUS_VALUES.join(', ')}`;
    }

    return null;
};

