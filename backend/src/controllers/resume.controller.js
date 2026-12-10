import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as resumeService from '../services/resume.service.js';

export const parseAndUpdateResume = asyncHandler(async (req, res) => {
    const { parsedData, user } = await resumeService.parseAndUpdateUserResume(req.id, req.file);

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                { parsedData, user },
                'Resume parsed and profile updated successfully'
            )
        );
});

