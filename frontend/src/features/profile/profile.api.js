import axiosInstance from '@/lib/axios';

export const updateProfileApi = async (formData) => {
    const response = await axiosInstance.put('/user/update-profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
};

