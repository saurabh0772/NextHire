import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Compass } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';

const NotFoundPage = () => {
    return (
        <MainLayout>
            <div className="min-h-screen flex items-center justify-center px-4 pt-16">
                <div className="text-center max-w-md space-y-6">
                    <div className="w-20 h-20 rounded-2xl bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto">
                        <Compass className="w-10 h-10" />
                    </div>
                    <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white">404</h1>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                        Page Not Found
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400">
                        The page you are looking for does not exist or has been moved.
                    </p>
                    <Link to="/">
                        <Button className="bg-brand-600 hover:bg-brand-700 text-white rounded-xl h-11 px-6 font-bold mt-2">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Home
                        </Button>
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
};

export default NotFoundPage;

