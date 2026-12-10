import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getAdminJobsApi } from '@/features/jobs/job.api';
import { setAllAdminJobs } from '@/features/jobs/jobSlice';

const useGetAllAdminJobs = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchAllAdminJobs = async () => {
            try {
                const data = await getAdminJobsApi();
                if (data.success) {
                    dispatch(setAllAdminJobs(data.jobs));
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchAllAdminJobs();
    }, [dispatch]);
};

export default useGetAllAdminJobs;

