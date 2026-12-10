import { describe, it, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';

process.env.NODE_ENV = 'test';
process.env.SECRET_KEY = 'integration-test-secret';

const { default: app } = await import('../../src/app.js');
const { Job } = await import('../../src/models/job.model.js');
const { User } = await import('../../src/models/user.model.js');
const { generateToken } = await import('../../src/utils/jwt.js');

describe('Job Integration Routes', () => {
    let server;
    let baseUrl;
    const originals = {};

    before(async () => {
        server = app.listen(0);
        await new Promise((resolve) => server.once('listening', resolve));
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}/api/v1`;
    });

    after(async () => {
        await new Promise((resolve) => server.close(resolve));
    });

    beforeEach(() => {
        originals.jobFind = Job.find;
        originals.jobFindById = Job.findById;
        originals.userFindById = User.findById;
    });

    afterEach(() => {
        Job.find = originals.jobFind;
        Job.findById = originals.jobFindById;
        User.findById = originals.userFindById;
    });

    it('GET /job/get returns jobs list', async () => {
        const fakeJobs = [{ _id: 'job1', title: 'Frontend Developer' }];
        Job.find = () => ({
            populate: () => ({
                sort: async () => fakeJobs,
            }),
        });

        const res = await fetch(`${baseUrl}/job/get`);
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.success, true);
        assert.equal(data.jobs.length, 1);
        assert.equal(data.jobs[0].title, 'Frontend Developer');
    });

    it('GET /job/get/:id validates ObjectId format', async () => {
        const res = await fetch(`${baseUrl}/job/get/invalid-id`);
        const data = await res.json();

        assert.equal(res.status, 400);
        assert.equal(data.success, false);
        assert.equal(data.message, 'Invalid job ID');
    });

    it('POST /job/post rejects unauthenticated users with 401', async () => {
        const res = await fetch(`${baseUrl}/job/post`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'Backend Engineer' }),
        });

        assert.equal(res.status, 401);
    });

    it('POST /job/post rejects non-recruiter role with 403', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439011' });
        User.findById = () => ({
            select: async () => ({ _id: '507f1f77bcf86cd799439011', role: 'student' }),
        });

        const res = await fetch(`${baseUrl}/job/post`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ title: 'Backend Engineer' }),
        });

        const data = await res.json();
        assert.equal(res.status, 403);
        assert.equal(data.success, false);
    });
});

