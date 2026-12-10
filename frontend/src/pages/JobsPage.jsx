import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import JobFilters from '@/features/jobs/components/JobFilters';
import JobList from '@/features/jobs/components/JobList';

const JobsPage = () => {
    const { allJobs, searchedQuery, filterQuery } = useSelector((store) => store.job);
    const [filterJobs, setFilterJobs] = useState(allJobs);
    const [searchInput, setSearchInput] = useState('');

    useEffect(() => {
        let filtered = [...allJobs];

        const textQuery = searchedQuery || searchInput;
        if (textQuery) {
            const queryStr = textQuery.toLowerCase();
            filtered = filtered.filter((job) => {
                return (
                    job.title.toLowerCase().includes(queryStr) ||
                    job.description.toLowerCase().includes(queryStr) ||
                    job.location.toLowerCase().includes(queryStr) ||
                    job.company?.name?.toLowerCase().includes(queryStr)
                );
            });
        }

        if (filterQuery?.location) {
            filtered = filtered.filter((job) =>
                job.location.toLowerCase().includes(filterQuery.location.toLowerCase())
            );
        }

        if (filterQuery?.industry) {
            filtered = filtered.filter(
                (job) =>
                    job.title.toLowerCase().includes(filterQuery.industry.toLowerCase()) ||
                    job.description.toLowerCase().includes(filterQuery.industry.toLowerCase())
            );
        }

        if (filterQuery?.salary) {
            const salaryStr = filterQuery.salary;
            filtered = filtered.filter((job) => {
                if (salaryStr.includes('LPA')) {
                    const parsed = salaryStr.split(' ')[0];
                    if (parsed.includes('-')) {
                        const [min, max] = parsed.split('-').map(Number);
                        return job.salary >= min && job.salary <= max;
                    }
                    if (parsed.includes('+')) {
                        const min = Number(parsed.replace('+', ''));
                        return job.salary >= min;
                    }
                } else {
                    const num = Number(salaryStr.replace(/[^0-9]/g, ''));
                    if (!Number.isNaN(num) && num > 0) {
                        return job.salary >= num;
                    }
                    return true;
                }
                return true;
            });
        }

        setFilterJobs(filtered);
    }, [allJobs, searchedQuery, searchInput, filterQuery]);

    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                        Search{' '}
                        <span className="text-brand-600 dark:text-brand-400">Jobs</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">
                        Find your perfect role from {allJobs.length} open positions
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="w-full lg:w-1/4">
                        <div className="mb-6">
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm focus-within:border-brand-500 dark:focus-within:border-brand-500 transition-all">
                                <Search className="h-5 w-5 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search jobs..."
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                    className="w-full bg-transparent outline-none text-slate-900 dark:text-white placeholder:text-slate-500 text-sm font-medium"
                                />
                            </div>
                        </div>
                        <JobFilters />
                    </div>

                    <div className="flex-1">
                        <JobList jobs={filterJobs} columnsClass="grid-cols-1 md:grid-cols-2" />
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default JobsPage;

