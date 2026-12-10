import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as userService from '../services/user.service.js';

export const updateProfile = asyncHandler(async (req, res) => {
    if (req.fileValidationError) {
        throw new ApiError(400, req.fileValidationError);
    }

    const user = await userService.updateUserProfile(req.id, req.body, req.files || {});

    return res
        .status(200)
        .json(new ApiResponse(200, { user }, 'Profile updated successfully'));
});

export const getUser = asyncHandler(async (req, res) => {
    const user = await userService.getUserById(req.id);

    return res.status(200).json(new ApiResponse(200, { user }));
});

