import { describe, it, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';

process.env.NODE_ENV = 'test';

const { cloudinary } = await import('../../src/config/cloudinary.config.js');
const { uploadFileToCloudinary } = await import('../../src/services/storage.service.js');

describe('storage.service', () => {
    const originalUpload = cloudinary.uploader.upload;

    afterEach(() => {
        cloudinary.uploader.upload = originalUpload;
    });

    it('maps Cloudinary Invalid Signature error to a clear 502 ApiError and cleans up temp file', async () => {
        const tmpFile = path.join(os.tmpdir(), `nexthire-test-${Date.now()}.png`);
        fs.writeFileSync(tmpFile, 'fake-image-bytes');

        cloudinary.uploader.upload = async () => {
            throw {
                message: 'Invalid Signature abc123. String to sign - folder=profile_photos',
                http_code: 401,
            };
        };

        await assert.rejects(
            () => uploadFileToCloudinary(tmpFile),
            (err) =>
                err.statusCode === 502 &&
                err.message.includes('CLOUDINARY_API_SECRET') &&
                !err.message.includes('String to sign')
        );

        assert.equal(fs.existsSync(tmpFile), false);
    });
});

