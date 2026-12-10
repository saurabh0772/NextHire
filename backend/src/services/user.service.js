import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import {
    uploadImageBufferToCloudinary,
    uploadResumeBufferToCloudinary,
} from './storage.service.js';

export const getUserById = async (userId) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new ApiError(400, 'User not found');
    }

    return user.toSafeObject
        ? user.toSafeObject()
        : {
              _id: user._id,
              fullname: user.fullname,
              email: user.email,
              phoneNumber: user.phoneNumber,
              role: user.role,
              profile: user.profile,
          };
};

export const updateUserProfile = async (userId, body, files = {}, deps = {}) => {
    const { fullname, email, phoneNumber, bio, skills } = body;
    const { profilePhoto, resume } = files;

    const user = await User.findById(userId);
    if (!user) {
        throw new ApiError(400, 'User not found');
    }

    const uploadImageFn = deps.uploadImage || uploadImageBufferToCloudinary;
    const uploadResumeFn = deps.uploadResume || uploadResumeBufferToCloudinary;

    if (profilePhoto?.[0]?.buffer) {
        const cloudinaryResponse = await uploadImageFn(profilePhoto[0].buffer, {
            folder: 'profile_photos',
            originalname: profilePhoto[0].originalname,
        });
        if (!cloudinaryResponse?.secure_url) {
            throw new ApiError(502, 'Failed to upload profile photo to cloud storage');
        }
        user.profile.profilePhoto = cloudinaryResponse.secure_url;
    }

    if (resume?.[0]?.buffer) {
        const cloudinaryResponse = await uploadResumeFn(resume[0].buffer, {
            folder: 'resumes',
            originalname: resume[0].originalname,
        });
        if (!cloudinaryResponse?.secure_url) {
            throw new ApiError(502, 'Failed to upload resume - No URL received');
        }
        user.profile.resume = cloudinaryResponse.secure_url;
        user.profile.resumeOriginalName = resume[0].originalname;
    }

    if (fullname) user.fullname = fullname;
    if (email) user.email = email;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (skills) {
        user.profile.skills = skills.split(',').map((skill) => skill.trim());
    }
    if (bio) user.profile.bio = bio;

    await user.save();

    return user.toSafeObject
        ? user.toSafeObject()
        : {
              _id: user._id,
              fullname: user.fullname,
              email: user.email,
              phoneNumber: user.phoneNumber,
              role: user.role,
              profile: user.profile,
          };
};
