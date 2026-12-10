import React from 'react';
import { Building2 } from 'lucide-react';
import RecruiterLayout from '@/layouts/RecruiterLayout';
import CompanyForm from '@/features/companies/components/CompanyForm';

const CreateCompanyPage = () => {
    return (
        <RecruiterLayout>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 md:p-12 shadow-sm">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 rounded-2xl bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400">
                            <Building2 className="w-8 h-8" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                                Register New Company
                            </h1>
                            <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
                                Start your hiring journey by setting up your company profile
                            </p>
                        </div>
                    </div>

                    <CompanyForm mode="create" />
                </div>
            </div>
        </RecruiterLayout>
    );
};

export default CreateCompanyPage;

