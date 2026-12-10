import mongoose from 'mongoose';

export const validateRegisterCompany = (req) => {
    const { companyName } = req.body || {};
    if (!companyName || !String(companyName).trim()) {
        return 'Company name is required';
    }
    return null;
};

export const validateCompanyIdParam = (req) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return 'Invalid company ID';
    }
    return null;
};

export const validateUpdateCompany = (req) => {
    const idError = validateCompanyIdParam(req);
    if (idError) return idError;
    return null;
};

