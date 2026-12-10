import axiosInstance from '@/lib/axios';

export const getAllJobsApi = async (keyword = '') => {
    const response = await axiosInstance.get(`/job/get?keyword=${encodeURIComponent(keyword)}`);
    return response.data;
};

export const getJobByIdApi = async (jobId) => {
    const response = await axiosInstance.get(`/job/get/${jobId}`);
    return response.data;
};

export const getAdminJobsApi = async () => {
    const response = await axiosInstance.get('/job/getadminjobs');
    return response.data;
};

export const createJobApi = async (jobData) => {
    const response = await axiosInstance.post('/job/post', jobData, {
        headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
};

