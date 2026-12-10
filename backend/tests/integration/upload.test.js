import { describe, it, before, after, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { PassThrough } from 'stream';
import bcrypt from 'bcryptjs';

process.env.NODE_ENV = 'test';
process.env.SECRET_KEY = 'upload-integration-secret';
process.env.CLOUDINARY_CLOUD_NAME = 'test-cloud';
process.env.CLOUDINARY_API_KEY = '123456789012345';
process.env.CLOUDINARY_API_SECRET = 'test-secret-value-123456';

const { default: app } = await import('../../src/app.js');
const { cloudinary } = await import('../../src/config/cloudinary.config.js');
const { User } = await import('../../src/models/user.model.js');
const { Company } = await import('../../src/models/company.model.js');
const { generateToken } = await import('../../src/utils/jwt.js');

const PNG_BUFFER = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
]);
const PDF_BUFFER = Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF\n');

describe('Memory-based Upload Endpoints Integration', () => {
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
        originals.uploadStream = cloudinary.uploader.upload_stream;
        originals.userFindOne = User.findOne;
        originals.userCreate = User.create;
        originals.userFindById = User.findById;
        originals.companyFindByIdAndUpdate = Company.findByIdAndUpdate;
        originals.hash = bcrypt.hash;

        cloudinary.uploader.upload_stream = (options, cb) => {
            const stream = new PassThrough();
            stream.on('finish', () => {
                const ext = options.resource_type === 'raw' ? 'pdf' : 'png';
                const secureUrl = `https://res.cloudinary.com/test-cloud/${options.resource_type}/upload/v1/${options.folder}/uploaded.${ext}`;
                cb(null, {
                    url: secureUrl.replace('https://', 'http://'),
                    secure_url: secureUrl,
                    public_id: `${options.folder}/uploaded.${ext}`,
                });
            });
            return stream;
        };
    });

    afterEach(() => {
        cloudinary.uploader.upload_stream = originals.uploadStream;
        User.findOne = originals.userFindOne;
        User.create = originals.userCreate;
        User.findById = originals.userFindById;
        Company.findByIdAndUpdate = originals.companyFindByIdAndUpdate;
        bcrypt.hash = originals.hash;
    });

    it('POST /user/register uploads profile photo from memory buffer and saves HTTPS URL', async () => {
        User.findOne = async () => null;
        bcrypt.hash = async () => 'hashed_pw';
        User.create = async (doc) => ({
            _id: '507f1f77bcf86cd799439011',
            ...doc,
        });

        const form = new FormData();
        form.append('fullname', 'Test User');
        form.append('email', 'testuser@example.com');
        form.append('phoneNumber', '9876543210');
        form.append('password', 'secret123');
        form.append('role', 'student');
        form.append('file', new Blob([PNG_BUFFER], { type: 'image/png' }), 'avatar.png');

        const res = await fetch(`${baseUrl}/user/register`, { method: 'POST', body: form });
        const data = await res.json();

        assert.equal(res.status, 201);
        assert.equal(data.success, true);
        assert.ok(data.user.profile.profilePhoto.startsWith('https://res.cloudinary.com/'));
    });

    it('PUT /user/update-profile uploads both profilePhoto and resume PDF from memory buffers with HTTPS URLs', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439011' });
        const fakeUser = {
            _id: '507f1f77bcf86cd799439011',
            fullname: 'Test User',
            email: 'testuser@example.com',
            phoneNumber: 9876543210,
            role: 'student',
            profile: { profilePhoto: '', resume: '', resumeOriginalName: '' },
            async save() {},
        };
        User.findById = async () => fakeUser;

        const form = new FormData();
        form.append('fullname', 'Updated User');
        form.append('profilePhoto', new Blob([PNG_BUFFER], { type: 'image/png' }), 'photo.png');
        form.append('resume', new Blob([PDF_BUFFER], { type: 'application/pdf' }), 'cv.pdf');

        const res = await fetch(`${baseUrl}/user/update-profile`, {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}` },
            body: form,
        });
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.success, true);
        assert.ok(data.user.profile.profilePhoto.startsWith('https://res.cloudinary.com/'));
        assert.ok(data.user.profile.resume.startsWith('https://res.cloudinary.com/'));
        assert.equal(data.user.profile.resumeOriginalName, 'cv.pdf');
    });

    it('PUT /company/update/:id uploads company logo from memory buffer with HTTPS URL', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439012' });
        User.findById = () => ({
            select: async () => ({ _id: '507f1f77bcf86cd799439012', role: 'recruiter' }),
        });
        Company.findByIdAndUpdate = async (_id, updateData) => ({
            _id: '507f1f77bcf86cd799439020',
            ...updateData,
        });

        const form = new FormData();
        form.append('name', 'Acme Corp');
        form.append('location', 'Bangalore');
        form.append('file', new Blob([PNG_BUFFER], { type: 'image/png' }), 'logo.png');

        const res = await fetch(`${baseUrl}/company/update/507f1f77bcf86cd799439020`, {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}` },
            body: form,
        });
        const data = await res.json();

        assert.equal(res.status, 200);
        assert.equal(data.success, true);
        assert.ok(data.company.logo.startsWith('https://res.cloudinary.com/'));
    });

    it('rejects spoofed image file signature with 400', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439011' });

        const form = new FormData();
        form.append(
            'profilePhoto',
            new Blob([Buffer.from('not-actually-an-image')], { type: 'image/png' }),
            'fake.png'
        );

        const res = await fetch(`${baseUrl}/user/update-profile`, {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}` },
            body: form,
        });
        const data = await res.json();

        assert.equal(res.status, 400);
        assert.equal(data.success, false);
        assert.ok(data.message.includes('Invalid image file signature'));
    });

    it('rejects unsupported file type on resume parse endpoint with 400', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439011' });

        const form = new FormData();
        form.append('resume', new Blob([PNG_BUFFER], { type: 'image/png' }), 'not-pdf.png');

        const res = await fetch(`${baseUrl}/resume/parse`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: form,
        });
        const data = await res.json();

        assert.equal(res.status, 400);
        assert.equal(data.success, false);
    });

    it('rejects oversized files (>5MB) with 400', async () => {
        const token = generateToken({ userId: '507f1f77bcf86cd799439011' });
        const oversizedPng = Buffer.concat([PNG_BUFFER, Buffer.alloc(5 * 1024 * 1024 + 100)]);

        const form = new FormData();
        form.append('profilePhoto', new Blob([oversizedPng], { type: 'image/png' }), 'huge.png');

        const res = await fetch(`${baseUrl}/user/update-profile`, {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}` },
            body: form,
        });
        const data = await res.json();

        assert.equal(res.status, 400);
        assert.equal(data.success, false);
        assert.equal(data.message, 'File size must be less than 5MB');
    });
});

