import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';

process.env.NODE_ENV = 'test';

const { Application } = await import('../../src/models/application.model.js');
const { Job } = await import('../../src/models/job.model.js');
const {
    applyForJob,
    updateApplicationStatus,
} = await import('../../src/services/application.service.js');

describe('application.service', () => {
    const originals = {};

    beforeEach(() => {
        originals.appFindOne = Application.findOne;
        originals.appCreate = Application.create;
        originals.jobFindById = Job.findById;
    });

    afterEach(() => {
        Application.findOne = originals.appFindOne;
        Application.create = originals.appCreate;
        Job.findById = originals.jobFindById;
    });

    it('creates an application and attaches it to the job', async () => {
        let saved = false;
        const fakeJob = {
            _id: 'job123',
            applications: [],
            async save() {
                saved = true;
            },
        };

        Application.findOne = async () => null;
        Job.findById = async () => fakeJob;
        Application.create = async (doc) => ({ _id: 'app123', ...doc });

        const result = await applyForJob('user123', 'job123');

        assert.equal(result._id, 'app123');
        assert.equal(saved, true);
        assert.deepEqual(fakeJob.applications, ['app123']);
    });

    it('prevents duplicate applications for the same job', async () => {
        Application.findOne = async () => ({ _id: 'existingApp' });

        await assert.rejects(
            () => applyForJob('user123', 'job123'),
            (err) => err.statusCode === 400 && err.message === 'You have already applied for this jobs'
        );
    });

    it('updates application status in lowercase', async () => {
        let saved = false;
        const fakeApplication = {
            _id: 'app123',
            status: 'pending',
            async save() {
                saved = true;
            },
        };
        Application.findOne = async () => fakeApplication;

        const updated = await updateApplicationStatus('app123', 'Accepted');

        assert.equal(updated.status, 'accepted');
        assert.equal(saved, true);
    });
});

