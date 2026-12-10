import { describe, it, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';

process.env.NODE_ENV = 'test';
process.env.SECRET_KEY = 'integration-test-secret';

const { default: app } = await import('../../src/app.js');
const { Application } = await import('../../src/models/application.model.js');
const { User } = await import('../../src/models/user.model.js');
const { generateToken } = await import('../../src/utils/jwt.js');

describe('Application Integration Routes', () => {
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
        originals.appFind = Application.find;
        originals.userFindById = User.findById;
    });

    afterEach(() => {
        Application.find = originals.appFind;
        User.findById = originals.userFindById;
    });

    it('GET /application/get requires authentication', async () => {
        const res = await fetch(`${baseUrl}/application/get`);
        assert.equal(res.status, 401);
    });

    it('GET /application/get returns applied jobs for authenticated user', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439011' });
        Application.find = () => ({
            sort: () => ({
                populate: async () => [{ _id: 'app1', status: 'pending' }],
            }),
        });

        const res = await fetch(`${baseUrl}/application/get`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.success, true);
        assert.equal(data.application.length, 1);
    });

    it('POST /application/status/:id/update validates invalid status value', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439012' });
        User.findById = () => ({
            select: async () => ({ _id: '507f1f77bcf86cd799439012', role: 'recruiter' }),
        });

        const res = await fetch(`${baseUrl}/application/status/507f1f77bcf86cd799439013/update`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ status: 'unknown_status' }),
        });

        const data = await res.json();
        assert.equal(res.status, 400);
        assert.equal(data.success, false);
    });
});

