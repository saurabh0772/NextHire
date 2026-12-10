import { Company } from '../models/company.model.js';
import { Job } from '../models/job.model.js';
import { ApiError } from '../utils/ApiError.js';
import { uploadFileToCloudinary } from './storage.service.js';

export const registerCompany = async ({ companyName, userId }) => {
    if (!companyName) {
        throw new ApiError(400, 'Company name is required');
    }

    const existingCompany = await Company.findOne({ name: companyName });
    if (existingCompany) {
        throw new ApiError(400, "You can't add same company");
    }

    return Company.create({
        name: companyName,
        userId,
    });
};

export const getCompaniesByUser = async (userId) => {
    const companies = await Company.find({ userId });
    if (!companies) {
        throw new ApiError(404, 'companies not found');
    }
    return companies;
};

export const getCompanyById = async (companyId) => {
    const company = await Company.findById(companyId);
    if (!company) {
        throw new ApiError(404, 'company not found');
    }
    return company;
};

export const updateCompany = async (companyId, { name, description, website, location }, file) => {
    const updateData = { name, description, website, location };

    if (file?.path) {
        const cloudinaryResponse = await uploadFileToCloudinary(file.path);
        if (!cloudinaryResponse?.url) {
            throw new ApiError(400, 'Failed to upload logo to cloud storage');
        }
        updateData.logo = cloudinaryResponse.url;
    }

    const company = await Company.findByIdAndUpdate(companyId, updateData, { new: true });
    if (!company) {
        throw new ApiError(404, 'Company not found');
    }

    return company;
};

export const getPastRecruiters = async () => {
    const companyIds = await Job.distinct('company');
    return Company.find({ _id: { $in: companyIds } });
};

