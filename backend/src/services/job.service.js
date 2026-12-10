import { Job } from '../models/job.model.js';
import { ApiError } from '../utils/ApiError.js';

export const createJob = async ({
    title,
    description,
    requirements,
    salary,
    location,
    jobType,
    experience,
    position,
    companyId,
    userId,
}) => {
    const experienceMap = {
        'entry level': 0,
        'mid level': 1,
        'senior level': 2,
        executive: 3,
    };

    const parsedExperience = Number.isNaN(Number(experience))
        ? experienceMap[String(experience).trim().toLowerCase()]
        : Number(experience);

    if (
        !title ||
        !description ||
        !requirements ||
        salary === undefined ||
        salary === '' ||
        Number.isNaN(Number(salary)) ||
        !location ||
        !jobType ||
        parsedExperience === undefined ||
        Number.isNaN(parsedExperience) ||
        !position ||
        !companyId
    ) {
        throw new ApiError(400, 'Somethin is missing.');
    }

    const parsedRequirements = Array.isArray(requirements)
        ? requirements
        : String(requirements)
              .split(',')
              .map((req) => req.trim())
              .filter(Boolean);

    return Job.create({
        title,
        description,
        requirements: parsedRequirements,
        salary: Number(salary),
        location,
        jobType,
        experienceLevel: parsedExperience,
        position: Number(position),
        company: companyId,
        created_by: userId,
    });
};

export const getAllJobs = async (keyword = '') => {
    const query = {
        $or: [
            { title: { $regex: keyword, $options: 'i' } },
            { description: { $regex: keyword, $options: 'i' } },
        ],
    };

    const jobs = await Job.find(query)
        .populate({ path: 'company' })
        .sort({ createdAt: -1 });

    if (!jobs) {
        throw new ApiError(404, 'Jobs not found.');
    }

    return jobs;
};

export const getJobById = async (jobId) => {
    const job = await Job.findById(jobId)
        .populate({ path: 'applications' })
        .populate({ path: 'company' });

    if (!job) {
        throw new ApiError(404, 'Jobs not found.');
    }

    return job;
};

export const getAdminJobs = async (adminId) => {
    const jobs = await Job.find({ created_by: adminId }).populate({
        path: 'company',
    });

    if (!jobs) {
        throw new ApiError(404, 'Jobs not found.');
    }

    return jobs;
};

