import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import JobList from '@/features/jobs/components/JobList';
import { setSearchedQuery } from '@/features/jobs/jobSlice';
import useGetAllJobs from '@/features/jobs/hooks/useGetAllJobs';

const BrowsePage = () => {
    useGetAllJobs();
    const { allJobs } = useSelector((store) => store.job);
    const dispatch = useDispatch();
    const [searchInput, setSearchInput] = useState('');
    const [filteredJobs, setFilteredJobs] = useState(allJobs);

    useEffect(() => {
        return () => {
            dispatch(setSearchedQuery(''));
        };
    }, [dispatch]);

    useEffect(() => {
        if (searchInput) {
            const filtered = allJobs.filter(
                (job) =>
                    job.title.toLowerCase().includes(searchInput.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchInput.toLowerCase()) ||
                    job.company?.name?.toLowerCase().includes(searchInput.toLowerCase()) ||
                    job.location.toLowerCase().includes(searchInput.toLowerCase())
            );
            setFilteredJobs(filtered);
        } else {
            setFilteredJobs(allJobs);
        }
    }, [searchInput, allJobs]);

    return (
        <MainLayout className="pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                        Browse All{' '}
                        <span className="text-brand-600 dark:text-brand-400">Jobs</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                        {filteredJobs.length} opportunities waiting for you
                    </p>
                </div>

                <div className="max-w-2xl mx-auto mb-16">
                    <div className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md shadow-slate-200/50 dark:shadow-none focus-within:border-brand-500 dark:focus-within:border-brand-500 transition-all">
                        <Search className="h-6 w-6 text-brand-500 ml-2" />
                        <input
                            type="text"
                            placeholder="Search by job title, company, or location..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            className="w-full bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-500 text-base font-medium h-10"
                        />
                    </div>
                </div>

                <JobList
                    jobs={filteredJobs}
                    columnsClass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:gap-8"
                    emptyDescription="We couldn't find any jobs matching your search criteria. Try a different keyword."
                    emptyClassName="rounded-3xl"
                />
            </div>
        </MainLayout>
    );
};

export default BrowsePage;

