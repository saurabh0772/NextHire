import { Application } from '../models/application.model.js';
import { Job } from '../models/job.model.js';
import { ApiError } from '../utils/ApiError.js';

export const applyForJob = async (userId, jobId) => {
    if (!jobId) {
        throw new ApiError(400, 'Job id is required.');
    }

    const existingApplication = await Application.findOne({ job: jobId, applicant: userId });
    if (existingApplication) {
        throw new ApiError(400, 'You have already applied for this jobs');
    }

    const job = await Job.findById(jobId);
    if (!job) {
        throw new ApiError(404, 'Job not found');
    }

    const newApplication = await Application.create({
        job: jobId,
        applicant: userId,
    });

    job.applications.push(newApplication._id);
    await job.save();

    return newApplication;
};

export const getAppliedJobs = async (userId) => {
    const applications = await Application.find({ applicant: userId })
        .sort({ createdAt: -1 })
        .populate({
            path: 'job',
            options: { sort: { createdAt: -1 } },
            populate: {
                path: 'company',
                options: { sort: { createdAt: -1 } },
            },
        });

    if (!applications) {
        throw new ApiError(404, 'No Applications');
    }

    return applications;
};

export const getJobApplicants = async (jobId) => {
    const job = await Job.findById(jobId).populate({
        path: 'applications',
        options: { sort: { createdAt: -1 } },
        populate: {
            path: 'applicant',
        },
    });

    if (!job) {
        throw new ApiError(404, 'Job not found.');
    }

    return job;
};

export const updateApplicationStatus = async (applicationId, status) => {
    if (!status) {
        throw new ApiError(400, 'status is required');
    }

    const application = await Application.findOne({ _id: applicationId });
    if (!application) {
        throw new ApiError(404, 'Application not found.');
    }

    application.status = status.toLowerCase();
    await application.save();

    return application;
};

export const getRecruiterApplications = async (recruiterId) => {
    const applications = await Application.find()
        .populate({
            path: 'job',
            match: { created_by: recruiterId },
            populate: {
                path: 'company',
                select: 'name',
            },
        })
        .populate('applicant', 'fullname email phoneNumber')
        .sort({ createdAt: -1 });

    return applications.filter((app) => app.job !== null);
};

