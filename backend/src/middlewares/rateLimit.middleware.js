import { env } from '../config/env.config.js';

const stores = new Map();

/**
 * Lightweight in-memory rate limiter middleware (zero external dependencies).
 */
export const createRateLimiter = ({
    windowMs = 15 * 60 * 1000,
    max = 300,
    message = 'Too many requests, please try again later.',
} = {}) => {
    const hits = new Map();
    stores.set(Symbol(), hits);

    return (req, res, next) => {
        if (env.isTest) {
            return next();
        }

        const key = req.ip || req.socket?.remoteAddress || 'unknown';
        const now = Date.now();
        const record = hits.get(key);

        if (!record || now > record.resetTime) {
            hits.set(key, { count: 1, resetTime: now + windowMs });
            return next();
        }

        record.count += 1;
        if (record.count > max) {
            const retryAfterSeconds = Math.ceil((record.resetTime - now) / 1000);
            res.setHeader('Retry-After', String(retryAfterSeconds));
            return res.status(429).json({
                success: false,
                message,
            });
        }

        return next();
    };
};

export const apiRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 500,
});

export const authRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many authentication attempts, please try again later.',
});

