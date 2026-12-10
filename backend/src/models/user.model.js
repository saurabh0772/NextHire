import mongoose from 'mongoose';
import { ROLE_VALUES } from '../constants/roles.js';
import { normalizeCloudinaryUrl } from '../utils/cloudinaryUrl.js';

const userSchema = new mongoose.Schema(
    {
        fullname: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        phoneNumber: {
            type: Number,
            required: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ROLE_VALUES,
            required: true,
        },
        profile: {
            bio: { type: String },
            skills: [{ type: String }],
            resume: { type: String, get: normalizeCloudinaryUrl },
            resumeOriginalName: { type: String },
            company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
            profilePhoto: {
                type: String,
                default: '',
                get: normalizeCloudinaryUrl,
            },
        },
    },
    {
        timestamps: true,
        toJSON: { getters: true },
        toObject: { getters: true },
    }
);

userSchema.methods.toSafeObject = function toSafeObject() {
    const profileObj = this.profile?.toObject ? this.profile.toObject() : this.profile || {};
    return {
        _id: this._id,
        fullname: this.fullname,
        email: this.email,
        phoneNumber: this.phoneNumber,
        role: this.role,
        profile: {
            ...profileObj,
            profilePhoto: normalizeCloudinaryUrl(profileObj.profilePhoto),
            resume: normalizeCloudinaryUrl(profileObj.resume),
        },
    };
};

export const User = mongoose.model('User', userSchema);
