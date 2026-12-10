import axiosInstance from '@/lib/axios';

export const parseResumeApi = async (formData) => {
    const response = await axiosInstance.post('/resume/parse', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

