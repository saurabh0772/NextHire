import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import RecruiterLayout from '@/layouts/RecruiterLayout';
import { Button } from '@/components/ui/button';
import CompanyForm from '@/features/companies/components/CompanyForm';
import useGetCompanyById from '@/features/companies/hooks/useGetCompanyById';

const EditCompanyPage = () => {
    const { id } = useParams();
    useGetCompanyById(id);
    const navigate = useNavigate();

    return (
        <RecruiterLayout>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-10 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10 pb-6 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center gap-4">
                            <Button
                                onClick={() => navigate('/recruiter/companies')}
                                variant="outline"
                                className="h-10 w-10 p-0 rounded-xl border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                            >
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                            <div>
                                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                                    Company Setup
                                </h1>
                                <p className="text-slate-500 dark:text-slate-400 font-medium">
                                    Manage your company details and branding
                                </p>
                            </div>
                        </div>
                    </div>

                    <CompanyForm mode="edit" companyId={id} />
                </div>
            </div>
        </RecruiterLayout>
    );
};

export default EditCompanyPage;

