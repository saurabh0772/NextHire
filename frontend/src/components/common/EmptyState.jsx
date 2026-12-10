import React from 'react';
import { Briefcase } from 'lucide-react';

const EmptyState = ({
    icon: Icon = Briefcase,
    title = 'No data found',
    description = '',
    action = null,
    className = '',
}) => {
    return (
        <div
            className={`flex flex-col items-center justify-center py-20 px-4 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 ${className}`}
        >
            <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-full mb-4">
                <Icon className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
            {description && (
                <p className="text-slate-500 dark:text-slate-400 max-w-md">{description}</p>
            )}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
};

export default EmptyState;

