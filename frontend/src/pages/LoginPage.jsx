import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Quote } from 'lucide-react';
import AuthLayout from '@/layouts/AuthLayout';
import LoginForm from '@/features/auth/components/LoginForm';

const LoginPage = () => {
    const { user } = useSelector((store) => store.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const showcase = (
        <div className="hidden lg:flex flex-1 relative bg-slate-900 overflow-hidden items-center justify-center">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-brand-600/40 to-violet-600/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-70"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-600/30 to-brand-600/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 opacity-70"></div>

            <div className="relative z-10 w-full max-w-lg p-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl mx-12">
                <Quote className="h-12 w-12 text-brand-300 mb-6 opacity-80" />
                <h2 className="text-3xl font-bold text-white leading-tight mb-6">
                    &quot;NextHire completely transformed how we discover top tier talent. The platform is intuitive, fast, and incredibly effective.&quot;
                </h2>
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-brand-500 flex items-center justify-center text-white font-bold text-lg">
                        SJ
                    </div>
                    <div>
                        <p className="text-white font-bold">Sarah Jenkins</p>
                        <p className="text-brand-200 text-sm">HR Director at TechFlow</p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <AuthLayout showcase={showcase}>
            <LoginForm />
        </AuthLayout>
    );
};

export default LoginPage;

