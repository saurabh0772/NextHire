import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';

process.env.NODE_ENV = 'test';
process.env.SECRET_KEY = 'unit-test-secret-key';

const { User } = await import('../../src/models/user.model.js');
const { registerUser, loginUser } = await import('../../src/services/auth.service.js');

describe('auth.service', () => {
    const originals = {};

    beforeEach(() => {
        originals.findOne = User.findOne;
        originals.create = User.create;
        originals.hash = bcrypt.hash;
        originals.compare = bcrypt.compare;
    });

    afterEach(() => {
        User.findOne = originals.findOne;
        User.create = originals.create;
        bcrypt.hash = originals.hash;
        bcrypt.compare = originals.compare;
    });

    it('registers a new user and returns safe user + JWT token', async () => {
        User.findOne = async () => null;
        bcrypt.hash = async () => 'hashed_pw';
        User.create = async (data) => ({
            _id: '507f1f77bcf86cd799439011',
            ...data,
            toSafeObject() {
                return {
                    _id: this._id,
                    fullname: this.fullname,
                    email: this.email,
                    phoneNumber: this.phoneNumber,
                    role: this.role,
                    profile: this.profile,
                };
            },
        });

        const result = await registerUser({
            fullname: 'Jane Doe',
            email: 'jane@example.com',
            phoneNumber: 9876543210,
            password: 'password123',
            role: 'student',
        });

        assert.equal(result.user.email, 'jane@example.com');
        assert.equal(result.user.password, undefined);
        assert.ok(result.token);
    });

    it('throws 400 when registering with an existing email', async () => {
        User.findOne = async () => ({ _id: 'existing' });

        await assert.rejects(
            () =>
                registerUser({
                    fullname: 'Jane Doe',
                    email: 'jane@example.com',
                    phoneNumber: 9876543210,
                    password: 'password123',
                    role: 'student',
                }),
            (err) => err.statusCode === 400 && err.message === 'User already exists with this email'
        );
    });

    it('logs in user with valid credentials and matching role', async () => {
        User.findOne = async () => ({
            _id: '507f1f77bcf86cd799439011',
            fullname: 'Jane Doe',
            email: 'jane@example.com',
            phoneNumber: 9876543210,
            password: 'hashed_password',
            role: 'student',
            profile: { profilePhoto: '' },
        });
        bcrypt.compare = async () => true;

        const result = await loginUser({
            email: 'jane@example.com',
            password: 'password123',
            role: 'student',
        });

        assert.equal(result.user.fullname, 'Jane Doe');
        assert.ok(result.token);
    });

    it('rejects login when role does not match user role', async () => {
        User.findOne = async () => ({
            _id: '507f1f77bcf86cd799439011',
            fullname: 'Jane Doe',
            email: 'jane@example.com',
            password: 'hashed_password',
            role: 'student',
        });
        bcrypt.compare = async () => true;

        await assert.rejects(
            () =>
                loginUser({
                    email: 'jane@example.com',
                    password: 'password123',
                    role: 'recruiter',
                }),
            (err) => err.statusCode === 400 && err.message === 'Account does not exist with current role'
        );
    });
});

