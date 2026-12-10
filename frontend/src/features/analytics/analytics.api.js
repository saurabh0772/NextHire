import axiosInstance from '@/lib/axios';

export const getRecruiterAnalyticsApi = async () => {
    const response = await axiosInstance.get('/analytics/recruiter');
    return response.data;
};

