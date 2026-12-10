import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
} from 'recharts';
import { BarChart2, Users, Briefcase, TrendingUp } from 'lucide-react';

const DONUT_COLORS = {
    pending: '#f59e0b',
    accepted: '#10b981',
    rejected: '#ef4444',
};

const AnalyticsCharts = ({ analytics }) => {
    const statusData = [
        { name: 'Pending', value: analytics.statusBreakdown.pending, color: DONUT_COLORS.pending },
        { name: 'Accepted', value: analytics.statusBreakdown.accepted, color: DONUT_COLORS.accepted },
        { name: 'Rejected', value: analytics.statusBreakdown.rejected, color: DONUT_COLORS.rejected },
    ].filter((item) => item.value > 0);

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-2 mb-6 text-slate-800 font-semibold text-lg">
                        <BarChart2 className="w-5 h-5 text-purple-500" />
                        Applications by Job
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            data={analytics.applicationsByJob}
                            margin={{ top: 5, right: 20, left: 0, bottom: 60 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis
                                dataKey="jobTitle"
                                angle={-35}
                                textAnchor="end"
                                tick={{ fontSize: 11 }}
                                height={80}
                                interval={0}
                            />
                            <YAxis allowDecimals={false} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0/0.1)',
                                }}
                                cursor={{ fill: 'transparent' }}
                            />
                            <Legend verticalAlign="top" wrapperStyle={{ paddingBottom: '20px' }} />
                            <Bar
                                dataKey="total"
                                name="Total"
                                fill="#8b5cf6"
                                radius={[4, 4, 0, 0]}
                                barSize={20}
                            />
                            <Bar
                                dataKey="accepted"
                                name="Accepted"
                                fill="#10b981"
                                radius={[4, 4, 0, 0]}
                                barSize={20}
                            />
                            <Bar
                                dataKey="pending"
                                name="Pending"
                                fill="#f59e0b"
                                radius={[4, 4, 0, 0]}
                                barSize={20}
                            />
                            <Bar
                                dataKey="rejected"
                                name="Rejected"
                                fill="#ef4444"
                                radius={[4, 4, 0, 0]}
                                barSize={20}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col">
                    <div className="flex items-center gap-2 mb-2 text-slate-800 font-semibold text-lg">
                        <Users className="w-5 h-5 text-purple-500" />
                        Application Status Breakdown
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                        <ResponsiveContainer width="100%" height={260}>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={110}
                                    paddingAngle={3}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0/0.1)',
                                    }}
                                    formatter={(value, name) => [`${value} applications`, name]}
                                />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="flex items-center justify-center gap-4 mt-4">
                            <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: DONUT_COLORS.pending }}
                                ></div>
                                <span className="text-sm text-slate-600">Pending</span>
                                <span className="font-bold text-slate-800">
                                    {analytics.statusBreakdown.pending}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: DONUT_COLORS.accepted }}
                                ></div>
                                <span className="text-sm text-slate-600">Accepted</span>
                                <span className="font-bold text-slate-800">
                                    {analytics.statusBreakdown.accepted}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: DONUT_COLORS.rejected }}
                                ></div>
                                <span className="text-sm text-slate-600">Rejected</span>
                                <span className="font-bold text-slate-800">
                                    {analytics.statusBreakdown.rejected}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="mb-6">
                        <div className="flex items-center gap-2 text-slate-800 font-semibold text-lg">
                            <TrendingUp className="w-5 h-5 text-purple-500" />
                            Top Skills Among Applicants
                        </div>
                        <p className="text-sm text-slate-500 ml-7">Based on applicant profiles</p>
                    </div>

                    {analytics.skillsFrequency.length === 0 ? (
                        <div className="h-64 flex flex-col items-center justify-center text-slate-400">
                            <Users className="w-10 h-10 mb-2 opacity-50" />
                            <p>Not enough skill data yet</p>
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height={320}>
                            <BarChart
                                data={analytics.skillsFrequency}
                                layout="vertical"
                                margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#f1f5f9"
                                    horizontal={true}
                                    vertical={false}
                                />
                                <XAxis
                                    type="number"
                                    allowDecimals={false}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    type="category"
                                    dataKey="skill"
                                    tick={{ fontSize: 12, fill: '#475569' }}
                                    width={80}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0/0.1)',
                                    }}
                                    formatter={(value) => [`${value} applicants`, 'Count']}
                                    cursor={{ fill: '#f8fafc' }}
                                />
                                <Bar dataKey="count" name="Applicants" radius={[0, 4, 4, 0]} barSize={16}>
                                    {analytics.skillsFrequency.map((_, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={`hsl(${262 - index * 8}, 70%, ${55 + index * 3}%)`}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    )}
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-2 mb-6 text-slate-800 font-semibold text-lg">
                        <TrendingUp className="w-5 h-5 text-purple-500" />
                        Application Trend Over Time
                    </div>

                    {analytics.applicationTrend.length === 0 ? (
                        <div className="h-[320px] flex flex-col items-center justify-center text-slate-400">
                            <TrendingUp className="w-10 h-10 mb-2 opacity-50" />
                            <p className="font-medium text-slate-500">Not enough data yet</p>
                            <p className="text-sm">Trend will appear as applications come in</p>
                        </div>
                    ) : (
                        <ResponsiveContainer width="100%" height={320}>
                            <LineChart
                                data={analytics.applicationTrend}
                                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#f1f5f9"
                                    vertical={false}
                                />
                                <XAxis
                                    dataKey="month"
                                    tick={{ fontSize: 11, fill: '#64748b' }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    allowDecimals={false}
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b' }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0/0.1)',
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="count"
                                    name="Applications"
                                    stroke="#8b5cf6"
                                    strokeWidth={3}
                                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4, stroke: '#fff' }}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
                    <Briefcase className="w-5 h-5 text-purple-600" />
                    <h3 className="font-semibold text-slate-800 text-lg">All Jobs Performance</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-xs text-slate-500 uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4 font-medium">Job Title</th>
                                <th className="px-6 py-4 font-medium">Company</th>
                                <th className="px-6 py-4 font-medium">Total</th>
                                <th className="px-6 py-4 font-medium">Accepted</th>
                                <th className="px-6 py-4 font-medium">Pending</th>
                                <th className="px-6 py-4 font-medium">Rejected</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {analytics.applicationsByJob.map((job, index) => {
                                let badge = null;
                                if (job.total === 0) {
                                    badge = (
                                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-500">
                                            No Applications
                                        </span>
                                    );
                                } else if (job.accepted / job.total >= 0.5) {
                                    badge = (
                                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                                            High Converting
                                        </span>
                                    );
                                } else if (job.total >= 5) {
                                    badge = (
                                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                                            Popular
                                        </span>
                                    );
                                } else {
                                    badge = (
                                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                            Active
                                        </span>
                                    );
                                }

                                return (
                                    <tr
                                        key={index}
                                        className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors last:border-none"
                                    >
                                        <td className="px-6 py-4 font-medium text-slate-800">
                                            {job.jobTitle}
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">{job.company}</td>
                                        <td className="px-6 py-4 font-bold text-purple-600">
                                            {job.total}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-green-600">
                                            {job.accepted}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-yellow-600">
                                            {job.pending}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-red-500">
                                            {job.rejected}
                                        </td>
                                        <td className="px-6 py-4">{badge}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default AnalyticsCharts;

