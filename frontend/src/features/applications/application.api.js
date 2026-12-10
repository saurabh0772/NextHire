import axiosInstance from '@/lib/axios';

export const applyJobApi = async (jobId) => {
    const response = await axiosInstance.get(`/application/apply/${jobId}`);
    return response.data;
};

export const getAppliedJobsApi = async () => {
    const response = await axiosInstance.get('/application/get');
    return response.data;
};

export const getJobApplicantsApi = async (jobId) => {
    const response = await axiosInstance.get(`/application/${jobId}/applicants`);
    return response.data;
};

export const updateApplicationStatusApi = async (applicationId, status) => {
    const response = await axiosInstance.post(`/application/status/${applicationId}/update`, {
        status,
    });
    return response.data;
};

export const getRecruiterApplicationsApi = async () => {
    const response = await axiosInstance.get('/application/recruiter/all');
    return response.data;
};

