import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';

process.env.NODE_ENV = 'test';

const { Job } = await import('../../src/models/job.model.js');
const { createJob } = await import('../../src/services/job.service.js');
const { validateCreateJob } = await import('../../src/validators/job.validator.js');

describe('job.service & job.validator experience handling', () => {
    const originalCreate = Job.create;

    beforeEach(() => {
        Job.create = async (doc) => ({ _id: 'job1', ...doc });
    });

    afterEach(() => {
        Job.create = originalCreate;
    });

    it('accepts numeric experience level 0 (Entry Level) in validator and service', async () => {
        const body = {
            title: 'Frontend Developer',
            description: 'Build UI',
            requirements: 'React, CSS',
            salary: 12,
            location: 'Bangalore',
            jobType: 'Full-time',
            experience: '0',
            position: 2,
            companyId: '507f1f77bcf86cd799439011',
        };

        assert.equal(validateCreateJob({ body }), null);
        const created = await createJob({ ...body, userId: '507f1f77bcf86cd799439012' });
        assert.equal(created.experienceLevel, 0);
        assert.equal(created.salary, 12);
        assert.equal(created.position, 2);
    });

    it('maps named experience levels like "Senior Level" to numeric schema values', async () => {
        const body = {
            title: 'Backend Developer',
            description: 'Build APIs',
            requirements: 'Node.js, MongoDB',
            salary: 25,
            location: 'Remote',
            jobType: 'Full-time',
            experience: 'Senior Level',
            position: 1,
            companyId: '507f1f77bcf86cd799439011',
        };

        assert.equal(validateCreateJob({ body }), null);
        const created = await createJob({ ...body, userId: '507f1f77bcf86cd799439012' });
        assert.equal(created.experienceLevel, 2);
    });
});

