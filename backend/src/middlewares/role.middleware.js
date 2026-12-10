import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Restricts route access to users with one of the specified roles.
 */
export const authorizeRoles = (...allowedRoles) => {
    return asyncHandler(async (req, _res, next) => {
        if (!req.id) {
            throw new ApiError(401, 'User not authenticated');
        }

        const user = req.user || (await User.findById(req.id).select('role'));
        if (!user) {
            throw new ApiError(401, 'User not found');
        }

        req.user = user;

        if (!allowedRoles.includes(user.role)) {
            throw new ApiError(403, 'You do not have permission to perform this action');
        }

        next();
    });
};

