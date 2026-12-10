import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import JobCard from '@/features/jobs/components/JobCard';
import EmptyState from '@/components/common/EmptyState';

const JobList = ({
    jobs = [],
    columnsClass = 'grid-cols-1 md:grid-cols-2',
    emptyDescription = "We couldn't find any jobs matching your current search criteria. Try adjusting your filters.",
    emptyClassName = '',
}) => {
    if (jobs.length <= 0) {
        return (
            <EmptyState
                icon={Briefcase}
                title="No jobs found"
                description={emptyDescription}
                className={emptyClassName}
            />
        );
    }

    return (
        <div className={`grid ${columnsClass} gap-6`}>
            {jobs.map((job, index) => (
                <motion.div
                    key={job._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.5) }}
                    className="h-full"
                >
                    <JobCard job={job} />
                </motion.div>
            ))}
        </div>
    );
};

export default JobList;

