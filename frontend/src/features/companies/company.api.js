import axiosInstance from '@/lib/axios';

export const registerCompanyApi = async (companyName) => {
    const response = await axiosInstance.post(
        '/company/register',
        { companyName },
        { headers: { 'Content-Type': 'application/json' } }
    );
    return response.data;
};

export const getAllCompaniesApi = async () => {
    const response = await axiosInstance.get('/company/get');
    return response.data;
};

export const getCompanyByIdApi = async (companyId) => {
    const response = await axiosInstance.get(`/company/get/${companyId}`);
    return response.data;
};

export const updateCompanyApi = async (companyId, formData) => {
    const response = await axiosInstance.put(`/company/update/${companyId}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

export const getPastRecruitersApi = async () => {
    const response = await axiosInstance.get('/company/past-recruiters');
    return response.data;
};

