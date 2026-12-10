import mongoose from 'mongoose';
import { APPLICATION_STATUS, APPLICATION_STATUS_VALUES } from '../constants/applicationStatus.js';

const applicationSchema = new mongoose.Schema(
    {
        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Job',
            required: true,
        },
        applicant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        status: {
            type: String,
            enum: APPLICATION_STATUS_VALUES,
            default: APPLICATION_STATUS.PENDING,
        },
    },
    { timestamps: true }
);

applicationSchema.index({ job: 1, applicant: 1 });
applicationSchema.index({ applicant: 1, createdAt: -1 });

export const Application = mongoose.model('Application', applicationSchema);

