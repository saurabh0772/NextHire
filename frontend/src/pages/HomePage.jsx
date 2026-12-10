import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import HeroSection from '@/features/home/components/HeroSection';
import CategoryCarousel from '@/features/home/components/CategoryCarousel';
import PastRecruiters from '@/features/companies/components/PastRecruiters';
import LatestJobs from '@/features/jobs/components/LatestJobs';
import useGetAllJobs from '@/features/jobs/hooks/useGetAllJobs';
import { ROLES } from '@/constants/roles';

const HomePage = () => {
    useGetAllJobs();
    const { user } = useSelector((store) => store.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role === ROLES.RECRUITER) {
            navigate('/recruiter');
        }
    }, [user, navigate]);

    return (
        <MainLayout showFooter>
            <HeroSection />
            <CategoryCarousel />
            <PastRecruiters />
            <LatestJobs />
        </MainLayout>
    );
};

export default HomePage;

