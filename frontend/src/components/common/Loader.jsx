import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ label = 'Loading...', className = 'h-64' }) => {
    return (
        <div className={`flex flex-col items-center justify-center text-brand-600 ${className}`}>
            <Loader2 className="w-8 h-8 animate-spin mb-4" />
            <p className="text-slate-600 dark:text-slate-400 font-medium">{label}</p>
        </div>
    );
};

export default Loader;

