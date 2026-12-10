import { describe, it, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { PassThrough } from 'stream';

process.env.NODE_ENV = 'test';
process.env.CLOUDINARY_CLOUD_NAME = 'test-cloud';
process.env.CLOUDINARY_API_KEY = '123456789012345';
process.env.CLOUDINARY_API_SECRET = 'test-secret-value-123456';

const { cloudinary } = await import('../../src/config/cloudinary.config.js');
const {
    uploadBufferToCloudinary,
    uploadImageBufferToCloudinary,
    uploadResumeBufferToCloudinary,
    normalizeCloudinaryUrl,
} = await import('../../src/services/storage.service.js');

describe('storage.service (memory buffer + upload_stream)', () => {
    const originalUploadStream = cloudinary.uploader.upload_stream;

    afterEach(() => {
        cloudinary.uploader.upload_stream = originalUploadStream;
    });

    it('normalizes legacy http://res.cloudinary.com URLs to https:// without altering unrelated URLs', () => {
        assert.equal(
            normalizeCloudinaryUrl('http://res.cloudinary.com/demo/image/upload/sample.png'),
            'https://res.cloudinary.com/demo/image/upload/sample.png'
        );
        assert.equal(
            normalizeCloudinaryUrl('https://res.cloudinary.com/demo/image/upload/sample.png'),
            'https://res.cloudinary.com/demo/image/upload/sample.png'
        );
        assert.equal(
            normalizeCloudinaryUrl('http://example.com/logo.png'),
            'http://example.com/logo.png'
        );
    });

    it('uploads an image buffer via upload_stream and returns HTTPS secure_url', async () => {
        let capturedOptions = null;
        cloudinary.uploader.upload_stream = (options, cb) => {
            capturedOptions = options;
            const stream = new PassThrough();
            stream.on('finish', () => {
                cb(null, {
                    url: 'http://res.cloudinary.com/test-cloud/image/upload/v1/profile_photos/avatar.png',
                    secure_url:
                        'https://res.cloudinary.com/test-cloud/image/upload/v1/profile_photos/avatar.png',
                    public_id: 'profile_photos/avatar',
                });
            });
            return stream;
        };

        const res = await uploadImageBufferToCloudinary(Buffer.from('fake-png-bytes'), {
            folder: 'profile_photos',
            originalname: 'my avatar.png',
        });

        assert.equal(capturedOptions.folder, 'profile_photos');
        assert.equal(capturedOptions.resource_type, 'image');
        assert.equal(capturedOptions.secure, true);
        assert.ok(res.secure_url.startsWith('https://'));
        assert.equal(res.url, res.secure_url);
    });

    it('uploads a resume PDF buffer via upload_stream preserving .pdf extension and HTTPS URL', async () => {
        let capturedOptions = null;
        cloudinary.uploader.upload_stream = (options, cb) => {
            capturedOptions = options;
            const stream = new PassThrough();
            stream.on('finish', () => {
                cb(null, {
                    secure_url:
                        'https://res.cloudinary.com/test-cloud/raw/upload/v1/resumes/123-resume.pdf',
                    public_id: 'resumes/123-resume.pdf',
                });
            });
            return stream;
        };

        const res = await uploadResumeBufferToCloudinary(Buffer.from('%PDF-1.4\n'), {
            folder: 'resumes',
            originalname: 'Saurabh Resume.pdf',
        });

        assert.equal(capturedOptions.folder, 'resumes');
        assert.equal(capturedOptions.resource_type, 'raw');
        assert.ok(capturedOptions.public_id.endsWith('.pdf'));
        assert.ok(res.secure_url.startsWith('https://'));
    });

    it('rejects empty buffers with 400 ApiError', async () => {
        await assert.rejects(
            () => uploadBufferToCloudinary(Buffer.alloc(0)),
            (err) => err.statusCode === 400
        );
    });

    it('maps Cloudinary Invalid Signature error to a clear 502 ApiError without leaking String to sign', async () => {
        cloudinary.uploader.upload_stream = (_options, cb) => {
            const stream = new PassThrough();
            stream.on('finish', () => {
                cb(
                    {
                        message: 'Invalid Signature abc123. String to sign - folder=profile_photos',
                        http_code: 401,
                    },
                    null
                );
            });
            return stream;
        };

        await assert.rejects(
            () => uploadImageBufferToCloudinary(Buffer.from('png-bytes'), { originalname: 'a.png' }),
            (err) =>
                err.statusCode === 502 &&
                err.message.includes('CLOUDINARY_API_SECRET') &&
                !err.message.includes('String to sign')
        );
    });
});
