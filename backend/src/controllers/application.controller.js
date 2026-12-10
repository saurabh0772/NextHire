import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as applicationService from '../services/application.service.js';

export const applyJob = asyncHandler(async (req, res) => {
    await applicationService.applyForJob(req.id, req.params.id);

    return res.status(201).json(new ApiResponse(201, {}, 'Job applied successfully.'));
});

export const getAppliedJobs = asyncHandler(async (req, res) => {
    const application = await applicationService.getAppliedJobs(req.id);

    return res.status(200).json(new ApiResponse(200, { application }));
});

export const getApplicants = asyncHandler(async (req, res) => {
    const job = await applicationService.getJobApplicants(req.params.id);

    return res.status(200).json(new ApiResponse(200, { job }));
});

export const updateStatus = asyncHandler(async (req, res) => {
    await applicationService.updateApplicationStatus(req.params.id, req.body.status);

    return res.status(200).json(new ApiResponse(200, {}, 'Status updated successfully.'));
});

export const getRecruiterApplications = asyncHandler(async (req, res) => {
    const validApplications = await applicationService.getRecruiterApplications(req.id);

    const message = validApplications.length
        ? `Found ${validApplications.length} applications`
        : 'No applications found';

    return res
        .status(200)
        .json(new ApiResponse(200, { applications: validApplications }, message));
});

