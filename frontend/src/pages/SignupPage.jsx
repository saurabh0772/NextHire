import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import AuthLayout from '@/layouts/AuthLayout';
import SignupForm from '@/features/auth/components/SignupForm';

const SignupPage = () => {
    const { user } = useSelector((store) => store.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const showcase = (
        <div className="hidden lg:flex flex-1 relative bg-slate-900 overflow-hidden items-center justify-center">
            <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-gradient-to-tr from-brand-600/40 to-cyan-600/40 rounded-full blur-3xl translate-y-1/2 translate-x-1/3 opacity-70"></div>
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-violet-600/30 to-brand-600/30 rounded-full blur-3xl -translate-y-1/3 -translate-x-1/4 opacity-70"></div>

            <div className="relative z-10 w-full max-w-lg p-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl mx-12">
                <div className="bg-brand-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-500/30">
                    <Briefcase className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-4xl font-extrabold text-white leading-tight mb-6">
                    Unlock your career potential with NextHire.
                </h2>
                <p className="text-lg text-brand-100 font-medium leading-relaxed">
                    Join thousands of professionals who have found their dream jobs and top companies that have discovered exceptional talent.
                </p>
            </div>
        </div>
    );

    return (
        <AuthLayout showcase={showcase}>
            <SignupForm />
        </AuthLayout>
    );
};

export default SignupPage;

