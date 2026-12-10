import axiosInstance from '@/lib/axios';

export const startInterviewApi = async (jobId) => {
    const response = await axiosInstance.post('/interview/start', { jobId });
    return response.data;
};

export const sendInterviewMessageApi = async (payload) => {
    const response = await axiosInstance.post('/interview/message', payload);
    return response.data;
};

