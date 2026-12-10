import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as analyticsService from '../services/analytics.service.js';

export const getRecruiterAnalytics = asyncHandler(async (req, res) => {
    const analytics = await analyticsService.getRecruiterAnalyticsData(req.id);

    return res.status(200).json(new ApiResponse(200, { analytics }));
});

