import jwt from 'jsonwebtoken';
import { env } from '../config/env.config.js';

export const generateToken = (payload, expiresIn = '1d') => {
    return jwt.sign(payload, env.SECRET_KEY, { expiresIn });
};

export const verifyToken = (token) => {
    return jwt.verify(token, env.SECRET_KEY);
};

export const getAuthCookieOptions = (isCleared = false) => ({
    maxAge: isCleared ? 0 : 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: env.isProduction ? 'None' : 'Lax',
    secure: env.isProduction,
});

