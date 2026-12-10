export const validateUpdateProfile = (req) => {
    const { email } = req.body || {};

    if (email !== undefined && typeof email === 'string' && !email.includes('@')) {
        return 'Please provide a valid email address';
    }

    return null;
};

