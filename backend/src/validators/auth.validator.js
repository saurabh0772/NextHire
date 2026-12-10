import { ROLE_VALUES } from '../constants/roles.js';

export const validateRegister = (req) => {
    const { fullname, email, phoneNumber, password, role } = req.body || {};

    if (!fullname || !email || !phoneNumber || !password || !role) {
        return 'Something is missing';
    }

    if (!ROLE_VALUES.includes(role)) {
        return `Role must be one of: ${ROLE_VALUES.join(', ')}`;
    }

    return null;
};

export const validateLogin = (req) => {
    const { email, password, role } = req.body || {};

    if (!email || !password || !role) {
        return 'Something is missing';
    }

    if (!ROLE_VALUES.includes(role)) {
        return `Role must be one of: ${ROLE_VALUES.join(', ')}`;
    }

    return null;
};

