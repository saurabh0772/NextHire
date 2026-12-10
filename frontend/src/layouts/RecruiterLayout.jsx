import React from 'react';
import Navbar from '@/components/common/Navbar';

const RecruiterLayout = ({ children, className = 'pb-12' }) => {
    return (
        <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 ${className}`}>
            <Navbar />
            <main>{children}</main>
        </div>
    );
};

export default RecruiterLayout;

