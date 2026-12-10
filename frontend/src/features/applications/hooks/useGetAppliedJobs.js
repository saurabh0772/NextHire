import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { getAppliedJobsApi } from '@/features/applications/application.api';
import { setAllAppliedJobs } from '@/features/jobs/jobSlice';

const useGetAppliedJobs = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchAppliedJobs = async () => {
            try {
                const data = await getAppliedJobsApi();
                if (data.success) {
                    dispatch(setAllAppliedJobs(data.application));
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchAppliedJobs();
    }, [dispatch]);
};

export default useGetAppliedJobs;

