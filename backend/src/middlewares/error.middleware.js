import multer from 'multer';
import { ApiError } from '../utils/ApiError.js';
import { env } from '../config/env.config.js';

export const errorMiddleware = (err, _req, res, _next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    if (err instanceof multer.MulterError) {
        statusCode = 400;
        if (err.code === 'LIMIT_FILE_SIZE') {
            message = 'File size must be less than 5MB';
        } else if (err.code === 'LIMIT_FILE_COUNT') {
            message = 'Too many files uploaded in a single request';
        } else {
            message = err.message;
        }
    } else if (
        err.message === 'Only image files are allowed!' ||
        err.message === 'Only PDF files are allowed!' ||
        err.message === 'Only PDF files are supported'
    ) {
        statusCode = 400;
    } else if (err.name === 'CastError') {
        statusCode = 400;
        message = `Invalid ${err.path}: ${err.value}`;
    } else if (err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyPattern || {})[0] || 'resource';
        message = `Duplicate value for ${field}`;
    } else if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors || {})
            .map((e) => e.message)
            .join(', ');
    } else if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
        statusCode = 401;
        message = 'Authentication failed';
    }

    if (statusCode >= 500 && !env.isTest) {
        console.error(err);
    }

    const responseBody = {
        success: false,
        message,
    };

    if (err instanceof ApiError && err.errors?.length) {
        responseBody.errors = err.errors;
    }

    return res.status(statusCode).json(responseBody);
};

