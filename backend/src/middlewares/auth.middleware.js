import { verifyToken } from '../utils/jwt.js';

const isAuthenticated = async (req, res, next) => {
    try {
        let token = req.cookies?.token;

        if (!token && req.headers.authorization?.startsWith('Bearer ')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({
                message: 'User not authenticated',
                success: false,
            });
        }

        const decoded = verifyToken(token);
        if (!decoded?.userId) {
            return res.status(401).json({
                message: 'Invalid token',
                success: false,
            });
        }

        req.id = decoded.userId;
        return next();
    } catch (error) {
        return res.status(401).json({
            message: 'Authentication failed',
            success: false,
        });
    }
};

export default isAuthenticated;

