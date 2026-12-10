import mongoose from 'mongoose';
import { normalizeCloudinaryUrl } from '../utils/cloudinaryUrl.js';

const companySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
        },
        desciption: {
            type: String,
        },
        website: {
            type: String,
        },
        location: {
            type: String,
        },
        logo: {
            type: String,
            get: normalizeCloudinaryUrl,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
        toJSON: { getters: true },
        toObject: { getters: true },
    }
);

companySchema.index({ userId: 1 });

export const Company = mongoose.model('Company', companySchema);
