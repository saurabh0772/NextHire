import mongoose from 'mongoose';

export const validateCreateJob = (req) => {
    const {
        title,
        description,
        requirements,
        salary,
        location,
        jobType,
        experience,
        position,
        companyId,
    } = req.body || {};

    if (
        !title ||
        !description ||
        !requirements ||
        salary === undefined ||
        salary === '' ||
        !location ||
        !jobType ||
        experience === undefined ||
        experience === '' ||
        experience === null ||
        !position ||
        !companyId
    ) {
        return 'Somethin is missing.';
    }

    if (Number.isNaN(Number(salary))) {
        return 'Salary must be a valid number.';
    }

    const experienceLabels = ['entry level', 'mid level', 'senior level', 'executive'];
    const normalizedExp = String(experience).trim().toLowerCase();
    if (Number.isNaN(Number(experience)) && !experienceLabels.includes(normalizedExp)) {
        return 'Experience level must be a valid number or level.';
    }

    return null;
};

export const validateJobIdParam = (req) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return 'Invalid job ID';
    }
    return null;
};

