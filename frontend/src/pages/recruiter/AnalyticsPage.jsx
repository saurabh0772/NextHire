import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import RecruiterLayout from '@/layouts/RecruiterLayout';
import Loader from '@/components/common/Loader';
import AnalyticsCards from '@/features/analytics/components/AnalyticsCards';
import AnalyticsCharts from '@/features/analytics/components/AnalyticsCharts';
import { getRecruiterAnalyticsApi } from '@/features/analytics/analytics.api';
import { ROLES } from '@/constants/roles';

const AnalyticsPage = () => {
    const { user } = useSelector((store) => store.auth);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [analytics, setAnalytics] = useState(null);

    useEffect(() => {
        if (user?.role !== ROLES.RECRUITER) {
            navigate('/');
            return;
        }

        const fetchAnalytics = async () => {
            try {
                setLoading(true);
                const data = await getRecruiterAnalyticsApi();
                if (data.success) {
                    setAnalytics(data.analytics);
                }
            } catch (error) {
                console.error(error);
                toast.error('Failed to load analytics');
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, [user, navigate]);

    if (!user || user.role !== ROLES.RECRUITER) return null;

    return (
        <RecruiterLayout className="bg-slate-50 pb-12">
            <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
                {loading ? (
                    <Loader label="Loading Analytics..." className="h-64 text-purple-600" />
                ) : !analytics || analytics.totalJobs === 0 ? (
                    <div className="flex flex-col items-center justify-center bg-white rounded-2xl p-12 shadow-sm border border-slate-100 mt-8 text-center max-w-2xl mx-auto">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                            <BarChart2 className="w-8 h-8 text-purple-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">
                            No Analytics Yet
                        </h2>
                        <p className="text-slate-500 mb-6">
                            Post your first job to start seeing analytics on your applicants and job performance.
                        </p>
                        <Link
                            to="/recruiter/jobs/create"
                            className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-xl transition-colors"
                        >
                            Post a Job
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => navigate(-1)}
                                    className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-600"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                                <div>
                                    <h1 className="text-2xl font-bold text-slate-800">
                                        Recruiter Analytics
                                    </h1>
                                    <p className="text-slate-500">Insights for your job postings</p>
                                </div>
                            </div>
                            <div className="bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-medium">
                                {new Date().toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                })}
                            </div>
                        </div>

                        <AnalyticsCards analytics={analytics} />
                        <AnalyticsCharts analytics={analytics} />
                    </>
                )}
            </div>
        </RecruiterLayout>
    );
};

export default AnalyticsPage;

