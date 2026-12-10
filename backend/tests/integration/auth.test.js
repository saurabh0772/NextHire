import { describe, it, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';

process.env.NODE_ENV = 'test';
process.env.SECRET_KEY = 'integration-test-secret';

const { default: app } = await import('../../src/app.js');
const { User } = await import('../../src/models/user.model.js');
const { generateToken } = await import('../../src/utils/jwt.js');

describe('Auth & User Integration Routes', () => {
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
        originals.findOne = User.findOne;
        originals.findById = User.findById;
        originals.compare = bcrypt.compare;
    });

    afterEach(() => {
        User.findOne = originals.findOne;
        User.findById = originals.findById;
        bcrypt.compare = originals.compare;
    });

    it('POST /user/login validates missing credentials with 400', async () => {
        const res = await fetch(`${baseUrl}/user/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'test@example.com' }),
        });

        const data = await res.json();
        assert.equal(res.status, 400);
        assert.equal(data.success, false);
    });

    it('POST /user/login returns 200 and token for valid user', async () => {
        User.findOne = async () => ({
            _id: '507f1f77bcf86cd799439011',
            fullname: 'Saurabh Kumar',
            email: 'saurabh@example.com',
            phoneNumber: 9876543210,
            password: 'hashed_password',
            role: 'student',
            profile: { profilePhoto: '' },
        });
        bcrypt.compare = async () => true;

        const res = await fetch(`${baseUrl}/user/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'saurabh@example.com',
                password: 'secret',
                role: 'student',
            }),
        });

        const data = await res.json();
        assert.equal(res.status, 200);
        assert.equal(data.success, true);
        assert.ok(data.token);
        assert.equal(data.user.email, 'saurabh@example.com');
    });

    it('GET /user/me returns 401 when unauthenticated', async () => {
        const res = await fetch(`${baseUrl}/user/me`);
        const data = await res.json();
        assert.equal(res.status, 401);
        assert.equal(data.success, false);
    });

    it('GET /user/me returns current user when Bearer token is provided', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439011' });
        User.findById = async () => ({
            _id: '507f1f77bcf86cd799439011',
            fullname: 'Saurabh Kumar',
            email: 'saurabh@example.com',
            phoneNumber: 9876543210,
            role: 'student',
            profile: { profilePhoto: '' },
        });

        const res = await fetch(`${baseUrl}/user/me`, {
            headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        assert.equal(res.status, 200);
        assert.equal(data.success, true);
        assert.equal(data.user.fullname, 'Saurabh Kumar');
    });

    it('GET /user/logout clears cookie and returns 200', async () => {
        const res = await fetch(`${baseUrl}/user/logout`);
        const data = await res.json();
        assert.equal(res.status, 200);
        assert.equal(data.success, true);
        assert.equal(data.message, 'Logged out successfully');
    });
});

