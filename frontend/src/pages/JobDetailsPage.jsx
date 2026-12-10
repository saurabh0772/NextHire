import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import {
    Briefcase,
    Building2,
    IndianRupee,
    MapPin,
    Users,
    Calendar,
    Bot,
    ChevronLeft,
    DollarSign,
    CheckCircle2,
} from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import InterviewChatbot from '@/features/interview/components/InterviewChatbot';
import { getJobByIdApi } from '@/features/jobs/job.api';
import { applyJobApi } from '@/features/applications/application.api';
import { setSingleJob } from '@/features/jobs/jobSlice';
import { ROLES } from '@/constants/roles';
import { ensureHttpsCloudinaryUrl } from '@/lib/utils';

const JobDetailsPage = () => {
    const { singleJob } = useSelector((store) => store.job);
    const { user } = useSelector((store) => store.auth);
    const isInitiallyApplied =
        singleJob?.applications?.some((application) => application.applicant === user?._id) ||
        false;
    const [isApplied, setIsApplied] = useState(isInitiallyApplied);
    const [openChatbot, setOpenChatbot] = useState(false);

    const { id: jobId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const getExperienceLabel = (level) => {
        switch (Number(level)) {
            case 0:
                return 'Entry Level (0-2 years)';
            case 1:
                return 'Mid Level (3-5 years)';
            case 2:
                return 'Senior Level (5-8 years)';
            case 3:
                return 'Executive (8+ years)';
            default:
                return level ? `${level} years` : 'Not specified';
        }
    };

    const applyJobHandler = async () => {
        try {
            const data = await applyJobApi(jobId);
            if (data.success) {
                setIsApplied(true);
                const updatedSingleJob = {
                    ...singleJob,
                    applications: [...singleJob.applications, { applicant: user?._id }],
                };
                dispatch(setSingleJob(updatedSingleJob));
                toast.success(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Failed to apply');
        }
    };

    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                const data = await getJobByIdApi(jobId);
                if (data.success) {
                    dispatch(setSingleJob(data.job));
                    setIsApplied(
                        data.job.applications.some(
                            (application) => application.applicant === user?._id
                        )
                    );
                }
            } catch (error) {
                console.log(error);
            }
        };
        fetchSingleJob();
    }, [jobId, dispatch, user?._id]);

    return (
        <MainLayout className="pb-20">
            <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 pt-24 pb-8">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-500 hover:text-brand-600 mb-6 font-medium text-sm transition-colors"
                    >
                        <ChevronLeft size={16} />
                        Back to jobs
                    </button>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center p-3 shadow-sm">
                                {singleJob?.company?.logo ? (
                                    <img
                                        src={`${ensureHttpsCloudinaryUrl(singleJob?.company?.logo)}?t=${new Date().getTime()}`}
                                        alt={singleJob?.company?.name}
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <Building2 className="w-10 h-10 text-brand-500" />
                                )}
                            </div>
                            <div>
                                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                                    {singleJob?.title}
                                </h1>
                                <p className="text-lg text-slate-600 dark:text-slate-300 font-medium mt-1">
                                    {singleJob?.company?.name}
                                </p>
                                <div className="flex flex-wrap items-center gap-3 mt-3">
                                    <Badge
                                        variant="secondary"
                                        className="bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400 border-none rounded-md px-3 py-1 font-semibold"
                                    >
                                        {singleJob?.position} Positions
                                    </Badge>
                                    <Badge
                                        variant="secondary"
                                        className="bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border-none rounded-md px-3 py-1 font-semibold"
                                    >
                                        {singleJob?.jobType}
                                    </Badge>
                                    <Badge
                                        variant="secondary"
                                        className="bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-none rounded-md px-3 py-1 font-semibold flex items-center gap-1"
                                    >
                                        <DollarSign size={14} className="mr-0.5" />
                                        {singleJob?.salary} LPA
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-4 md:mt-0">
                            {user?.role === ROLES.STUDENT && (
                                <Button
                                    onClick={() => setOpenChatbot(true)}
                                    variant="outline"
                                    className="border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 hover:text-violet-800 dark:border-violet-800/30 dark:bg-violet-900/20 dark:text-violet-400 dark:hover:bg-violet-900/40 rounded-xl h-12 font-bold transition-all"
                                >
                                    <Bot className="mr-2 h-5 w-5" />
                                    AI Interview Prep
                                </Button>
                            )}
                            <Button
                                onClick={isApplied ? null : applyJobHandler}
                                disabled={isApplied}
                                className={`rounded-xl h-12 px-8 font-bold text-base transition-all ${
                                    isApplied
                                        ? 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400 cursor-not-allowed'
                                        : 'bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20 hover:-translate-y-0.5'
                                }`}
                            >
                                {isApplied ? 'Already Applied' : 'Apply Now'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                <Briefcase className="text-brand-500" />
                                Job Description
                            </h2>
                            <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                                {singleJob?.description}
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                                <Users className="text-brand-500" />
                                Requirements
                            </h2>
                            {(() => {
                                const rawRequirements = singleJob?.requirements;
                                const requirementsList = Array.isArray(rawRequirements)
                                    ? rawRequirements
                                    : typeof rawRequirements === 'string'
                                      ? rawRequirements.split(',')
                                      : [];
                                const cleaned = requirementsList
                                    .map((item) => String(item).trim())
                                    .filter(Boolean);

                                if (cleaned.length === 0) {
                                    return (
                                        <p className="text-slate-500 dark:text-slate-400 italic">
                                            No specific requirements listed.
                                        </p>
                                    );
                                }

                                return (
                                    <div className="flex flex-wrap gap-3">
                                        {cleaned.map((req, index) => (
                                            <span
                                                key={`${req}-${index}`}
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium"
                                            >
                                                <CheckCircle2 className="h-4 w-4 text-brand-500 shrink-0" />
                                                {req}
                                            </span>
                                        ))}
                                    </div>
                                );
                            })()}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-6">
                                Job Overview
                            </h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-brand-600 dark:text-brand-400 shrink-0">
                                        <Calendar className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                                            Date Posted
                                        </p>
                                        <p className="font-medium text-slate-900 dark:text-white">
                                            {singleJob?.createdAt?.split('T')[0]}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-brand-600 dark:text-brand-400 shrink-0">
                                        <MapPin className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                                            Location
                                        </p>
                                        <p className="font-medium text-slate-900 dark:text-white">
                                            {singleJob?.location}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-brand-600 dark:text-brand-400 shrink-0">
                                        <Building2 className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                                            Experience Required
                                        </p>
                                        <p className="font-medium text-slate-900 dark:text-white">
                                            {getExperienceLabel(singleJob?.experienceLevel)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-brand-600 dark:text-brand-400 shrink-0">
                                        <IndianRupee className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                                            Salary Offered
                                        </p>
                                        <p className="font-medium text-slate-900 dark:text-white">
                                            {singleJob?.salary} LPA
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-brand-600 dark:text-brand-400 shrink-0">
                                        <Users className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                                            Total Applicants
                                        </p>
                                        <p className="font-medium text-slate-900 dark:text-white">
                                            {singleJob?.applications?.length || 0}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <InterviewChatbot open={openChatbot} setOpen={setOpenChatbot} job={singleJob} />
        </MainLayout>
    );
};

export default JobDetailsPage;

