import { ApiError } from '../utils/ApiError.js';

/**
 * Executes a validator function against the incoming request and forwards any
 * validation errors to the centralized error handler.
 */
export const validate = (validatorFn) => {
    return (req, _res, next) => {
        const errorMessage = validatorFn(req);
        if (errorMessage) {
            return next(new ApiError(400, errorMessage));
        }
        return next();
    };
};

