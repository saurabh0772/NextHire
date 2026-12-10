import axios from 'axios';
import { env } from '@/config/env';

const axiosInstance = axios.create({
    baseURL: `${env.API_URL}/api/v1`,
    withCredentials: true,
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default axiosInstance;

