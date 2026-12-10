import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllJobsApi } from '@/features/jobs/job.api';
import { setAllJobs } from '@/features/jobs/jobSlice';

const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const { searchedQuery } = useSelector((store) => store.job);

    useEffect(() => {
        const fetchAllJobs = async () => {
            try {
                const data = await getAllJobsApi(searchedQuery);
                if (data.success) {
                    dispatch(setAllJobs(data.jobs));
                }
            } catch (error) {
                console.log(error);
            }
        };

        fetchAllJobs();
    }, [searchedQuery, dispatch]);
};

export default useGetAllJobs;

