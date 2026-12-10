import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { uploadFileToCloudinary } from './storage.service.js';

export const getUserById = async (userId) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new ApiError(400, 'User not found');
    }

    return user.toSafeObject ? user.toSafeObject() : {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        profile: user.profile,
    };
};

export const updateUserProfile = async (userId, body, files = {}) => {
    const { fullname, email, phoneNumber, bio, skills } = body;
    const { profilePhoto, resume } = files;

    const user = await User.findById(userId);
    if (!user) {
        throw new ApiError(400, 'User not found');
    }

    if (profilePhoto?.[0]) {
        try {
            const cloudinaryResponse = await uploadFileToCloudinary(profilePhoto[0].path);
            if (!cloudinaryResponse?.url) {
                throw new ApiError(400, 'Failed to upload profile photo to cloud storage');
            }
            user.profile.profilePhoto = cloudinaryResponse.url;
        } catch (uploadError) {
            if (uploadError instanceof ApiError) throw uploadError;
            throw new ApiError(400, 'Failed to upload profile photo');
        }
    }

    if (resume?.[0]) {
        try {
            const cloudinaryResponse = await uploadFileToCloudinary(resume[0].path);
            if (!cloudinaryResponse?.url) {
                throw new ApiError(400, 'Failed to upload resume - No URL received');
            }
            user.profile.resume = cloudinaryResponse.url;
            user.profile.resumeOriginalName = resume[0].originalname;
        } catch (uploadError) {
            if (uploadError instanceof ApiError) throw uploadError;
            throw new ApiError(400, `Failed to upload resume: ${uploadError.message}`);
        }
    }

    if (fullname) user.fullname = fullname;
    if (email) user.email = email;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (skills) {
        user.profile.skills = skills.split(',').map((skill) => skill.trim());
    }
    if (bio) user.profile.bio = bio;

    await user.save();

    return user.toSafeObject ? user.toSafeObject() : {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        profile: user.profile,
    };
};

