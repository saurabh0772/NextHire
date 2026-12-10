import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as companyService from '../services/company.service.js';

export const registerCompany = asyncHandler(async (req, res) => {
    const company = await companyService.registerCompany({
        companyName: req.body.companyName,
        userId: req.id,
    });

    return res.status(201).json(new ApiResponse(201, { company }, 'company registered'));
});

export const getCompany = asyncHandler(async (req, res) => {
    const companies = await companyService.getCompaniesByUser(req.id);

    return res.status(200).json(new ApiResponse(200, { companies }));
});

export const getCompanyById = asyncHandler(async (req, res) => {
    const company = await companyService.getCompanyById(req.params.id);

    return res.status(200).json(new ApiResponse(200, { company }));
});

export const updateCompany = asyncHandler(async (req, res) => {
    const company = await companyService.updateCompany(req.params.id, req.body, req.file);

    return res.status(200).json(new ApiResponse(200, { company }, 'company info updated'));
});

export const getPastRecruiters = asyncHandler(async (_req, res) => {
    const companies = await companyService.getPastRecruiters();

    return res.status(200).json(new ApiResponse(200, { companies }));
});

