import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as jobService from '../services/job.service.js';

export const postJob = asyncHandler(async (req, res) => {
    const job = await jobService.createJob({
        ...req.body,
        userId: req.id,
    });

    return res.status(201).json(new ApiResponse(201, { job }, 'New job created successfully.'));
});

export const getAllJobs = asyncHandler(async (req, res) => {
    const keyword = req.query.keyword || '';
    const jobs = await jobService.getAllJobs(keyword);

    return res.status(200).json(new ApiResponse(200, { jobs }));
});

export const getJobById = asyncHandler(async (req, res) => {
    const job = await jobService.getJobById(req.params.id);

    return res.status(200).json(new ApiResponse(200, { job }));
});

export const getAdminJobs = asyncHandler(async (req, res) => {
    const jobs = await jobService.getAdminJobs(req.id);

    return res.status(200).json(new ApiResponse(200, { jobs }));
});

