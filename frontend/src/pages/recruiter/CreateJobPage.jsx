import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import RecruiterLayout from '@/layouts/RecruiterLayout';
import { Button } from '@/components/ui/button';
import JobForm from '@/features/jobs/components/JobForm';
import useGetAllCompanies from '@/features/companies/hooks/useGetAllCompanies';

const CreateJobPage = () => {
    useGetAllCompanies();
    const navigate = useNavigate();

    return (
        <RecruiterLayout>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-10 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 pb-6 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-4">
                            <Button
                                onClick={() => navigate('/recruiter/jobs')}
                                variant="outline"
                                className="h-10 w-10 p-0 rounded-xl border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                            <div>
                                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                    Post a New Job
                                </h1>
                                <p className="text-slate-500 dark:text-slate-400 font-medium">
                                    Create a new job listing for your company
                                </p>
                            </div>
                        </div>
                    </div>

                    <JobForm />
                </div>
            </div>
        </RecruiterLayout>
    );
};

export default CreateJobPage;

