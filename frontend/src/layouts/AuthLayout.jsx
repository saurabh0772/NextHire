import React from 'react';
import Navbar from '@/components/common/Navbar';

const AuthLayout = ({ children, showcase }) => {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
            <Navbar />
            <div className="flex-1 flex pt-16">
                <div className="flex-1 flex items-center justify-center p-8 lg:p-16 w-full lg:w-1/2">
                    <div className="w-full max-w-md">{children}</div>
                </div>
                {showcase}
            </div>
        </div>
    );
};

export default AuthLayout;

