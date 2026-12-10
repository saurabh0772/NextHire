import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getAdminJobsApi } from '@/features/jobs/job.api';
import { setAllAdminJobs } from '@/features/jobs/jobSlice';

const useGetRecruiterJobs = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchRecruiterJobs = async () => {
            try {
                const data = await getAdminJobsApi();
                if (data.success) {
                    dispatch(setAllAdminJobs(data.jobs));
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchRecruiterJobs();
    }, [dispatch]);
};

export default useGetRecruiterJobs;

