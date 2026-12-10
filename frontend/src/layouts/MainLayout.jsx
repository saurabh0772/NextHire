import React from 'react';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';

const MainLayout = ({ children, showFooter = false, className = '' }) => {
    return (
        <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 ${className}`}>
            <Navbar />
            <main>{children}</main>
            {showFooter && <Footer />}
        </div>
    );
};

export default MainLayout;

