import React from 'react';
import { Users, Briefcase, Award, CheckCircle, Clock } from 'lucide-react';

const AnalyticsCards = ({ analytics }) => {
    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-100 rounded-full text-blue-600">
                            <Briefcase className="w-5 h-5" />
                        </div>
                        <span className="text-slate-500 font-medium">Total Jobs Posted</span>
                    </div>
                    <h3 className="text-3xl font-bold text-slate-800">{analytics.totalJobs}</h3>
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-purple-100 rounded-full text-purple-600">
                            <Users className="w-5 h-5" />
                        </div>
                        <span className="text-slate-500 font-medium">Total Applications</span>
                    </div>
                    <h3 className="text-3xl font-bold text-slate-800">
                        {analytics.totalApplications}
                    </h3>
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-green-100 rounded-full text-green-600">
                            <CheckCircle className="w-5 h-5" />
                        </div>
                        <span className="text-slate-500 font-medium">Accepted</span>
                    </div>
                    <h3 className="text-3xl font-bold text-green-600">{analytics.totalAccepted}</h3>
                </div>
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-yellow-100 rounded-full text-yellow-600">
                            <Clock className="w-5 h-5" />
                        </div>
                        <span className="text-slate-500 font-medium">Pending Review</span>
                    </div>
                    <h3 className="text-3xl font-bold text-yellow-600">{analytics.totalPending}</h3>
                </div>
            </div>

            {analytics.topPerformingJob && (
                <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-6 mb-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                            <Award className="w-8 h-8" />
                        </div>
                        <div>
                            <div className="text-purple-100 font-medium mb-1 text-sm uppercase tracking-wider">
                                Top Performing Job
                            </div>
                            <h2 className="text-xl font-bold">{analytics.topPerformingJob.title}</h2>
                            <p className="text-purple-100">
                                {analytics.topPerformingJob.company} •{' '}
                                {analytics.topPerformingJob.totalApplications} applications
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-3xl font-bold">
                            {analytics.topPerformingJob.acceptanceRate}
                        </div>
                        <div className="text-purple-100 text-sm">acceptance rate</div>
                    </div>
                </div>
            )}
        </>
    );
};

export default AnalyticsCards;

