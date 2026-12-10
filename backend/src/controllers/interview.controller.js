import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as interviewService from '../services/interview.service.js';

export const startInterview = asyncHandler(async (req, res) => {
    const data = await interviewService.startInterviewSession(req.body.jobId, req.id);

    return res.status(200).json(new ApiResponse(200, data));
});

export const sendMessage = asyncHandler(async (req, res) => {
    const data = await interviewService.processInterviewMessage({
        ...req.body,
        userId: req.id,
    });

    return res.status(200).json(new ApiResponse(200, data));
});

