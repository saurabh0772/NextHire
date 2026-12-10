import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ProtectedRoute from '@/routes/ProtectedRoute';
import { ROLES } from '@/constants/roles';
import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import JobsPage from '@/pages/JobsPage';
import BrowsePage from '@/pages/BrowsePage';
import JobDetailsPage from '@/pages/JobDetailsPage';
import ProfilePage from '@/pages/ProfilePage';
import NotFoundPage from '@/pages/NotFoundPage';
import DashboardPage from '@/pages/recruiter/DashboardPage';
import AnalyticsPage from '@/pages/recruiter/AnalyticsPage';
import RecruiterJobsPage from '@/pages/recruiter/JobsPage';
import CreateJobPage from '@/pages/recruiter/CreateJobPage';
import ApplicantsPage from '@/pages/recruiter/ApplicantsPage';
import ApplicationsPage from '@/pages/recruiter/ApplicationsPage';
import CompaniesPage from '@/pages/recruiter/CompaniesPage';
import CreateCompanyPage from '@/pages/recruiter/CreateCompanyPage';
import EditCompanyPage from '@/pages/recruiter/EditCompanyPage';

const withRecruiterGuard = (element) => (
    <ProtectedRoute allowedRoles={[ROLES.RECRUITER]}>{element}</ProtectedRoute>
);

const appRouter = createBrowserRouter([
    { path: '/', element: <HomePage /> },
    { path: '/login', element: <LoginPage /> },
    { path: '/signup', element: <SignupPage /> },
    { path: '/jobs', element: <JobsPage /> },
    { path: '/description/:id', element: <JobDetailsPage /> },
    { path: '/browse', element: <BrowsePage /> },
    { path: '/profile', element: <ProfilePage /> },

    // Recruiter routes
    { path: '/recruiter', element: withRecruiterGuard(<DashboardPage />) },
    { path: '/recruiter/analytics', element: withRecruiterGuard(<AnalyticsPage />) },
    { path: '/recruiter/jobs', element: withRecruiterGuard(<RecruiterJobsPage />) },
    { path: '/recruiter/jobs/create', element: withRecruiterGuard(<CreateJobPage />) },
    { path: '/recruiter/jobs/:id/applicants', element: withRecruiterGuard(<ApplicantsPage />) },
    { path: '/recruiter/applications', element: withRecruiterGuard(<ApplicationsPage />) },
    { path: '/recruiter/companies', element: withRecruiterGuard(<CompaniesPage />) },
    { path: '/recruiter/companies/create', element: withRecruiterGuard(<CreateCompanyPage />) },
    { path: '/recruiter/companies/:id', element: withRecruiterGuard(<EditCompanyPage />) },

    // Legacy Admin route aliases preserved for backwards compatibility
    { path: '/admin/companies', element: withRecruiterGuard(<CompaniesPage />) },
    { path: '/admin/companies/create', element: withRecruiterGuard(<CreateCompanyPage />) },
    { path: '/admin/companies/:id', element: withRecruiterGuard(<EditCompanyPage />) },
    { path: '/admin/jobs', element: withRecruiterGuard(<RecruiterJobsPage />) },
    { path: '/admin/jobs/create', element: withRecruiterGuard(<CreateJobPage />) },
    { path: '/admin/jobs/:id/applicants', element: withRecruiterGuard(<ApplicantsPage />) },

    { path: '*', element: <NotFoundPage /> },
]);

const AppRoutes = () => {
    return <RouterProvider router={appRouter} />;
};

export default AppRoutes;

