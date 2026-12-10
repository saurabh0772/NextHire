import bcrypt from 'bcryptjs';
import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { generateToken } from '../utils/jwt.js';
import { uploadFileToCloudinary } from './storage.service.js';

export const registerUser = async ({ fullname, email, phoneNumber, password, role, file }) => {
    if (!fullname || !email || !phoneNumber || !password || !role) {
        throw new ApiError(400, 'Something is missing');
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new ApiError(400, 'User already exists with this email');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let profilePhoto = '';
    if (file?.path) {
        const cloudinaryResponse = await uploadFileToCloudinary(file.path);
        if (cloudinaryResponse?.url) {
            profilePhoto = cloudinaryResponse.url;
        }
    }

    const user = await User.create({
        fullname,
        email,
        phoneNumber,
        password: hashedPassword,
        role,
        profile: {
            profilePhoto,
        },
    });

    const token = generateToken({ userId: user._id });

    return {
        user: user.toSafeObject ? user.toSafeObject() : {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
        },
        token,
    };
};

export const loginUser = async ({ email, password, role }) => {
    if (!email || !password || !role) {
        throw new ApiError(400, 'Something is missing');
    }

    const identifier = String(email).trim();
    const escapedIdentifier = identifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const query = identifier.includes('@')
        ? { email: identifier }
        : {
              $or: [
                  { email: identifier },
                  { fullname: { $regex: new RegExp(`^${escapedIdentifier}$`, 'i') }, role },
              ],
          };

    const user = await User.findOne(query);
    if (!user) {
        throw new ApiError(400, 'Incorrect email or password');
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        throw new ApiError(400, 'Incorrect email or password');
    }

    if (role !== user.role) {
        throw new ApiError(400, 'Account does not exist with current role');
    }

    const token = generateToken({ userId: user._id });

    return {
        user: user.toSafeObject ? user.toSafeObject() : {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
        },
        token,
    };
};

