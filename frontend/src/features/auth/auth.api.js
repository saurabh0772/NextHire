import axiosInstance from '@/lib/axios';

export const registerUserApi = async (formData) => {
    const response = await axiosInstance.post('/user/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

export const loginUserApi = async (credentials) => {
    const response = await axiosInstance.post('/user/login', credentials, {
        headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
};

export const logoutUserApi = async () => {
    const response = await axiosInstance.get('/user/logout');
    return response.data;
};

export const getCurrentUserApi = async () => {
    const response = await axiosInstance.get('/user/me');
    return response.data;
};

