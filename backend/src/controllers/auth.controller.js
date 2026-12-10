import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { getAuthCookieOptions } from '../utils/jwt.js';
import * as authService from '../services/auth.service.js';

export const register = asyncHandler(async (req, res) => {
    const file = req.file || req.files?.profilePhoto?.[0] || req.files?.file?.[0];
    const { user, token } = await authService.registerUser({
        ...req.body,
        file,
    });

    return res
        .status(201)
        .cookie('token', token, getAuthCookieOptions(false))
        .json(new ApiResponse(201, { user, token }, 'Account created successfully'));
});

export const login = asyncHandler(async (req, res) => {
    const { user, token } = await authService.loginUser(req.body);

    return res
        .status(200)
        .cookie('token', token, getAuthCookieOptions(false))
        .json(new ApiResponse(200, { user, token }, `Welcome back, ${user.fullname}`));
});

export const logout = asyncHandler(async (_req, res) => {
    return res
        .status(200)
        .cookie('token', '', getAuthCookieOptions(true))
        .json(new ApiResponse(200, {}, 'Logged out successfully'));
});

