import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { NotFoundError, RateLimitError } from 'groq-sdk';

process.env.NODE_ENV = 'test';
process.env.SECRET_KEY = 'ai-unit-test-secret';
process.env.GROQ_API_KEY = 'test-groq-key';
process.env.GROQ_MODEL = 'openai/gpt-oss-120b';

const { createGroqChatCompletion, getGroqModel } = await import(
    '../../src/config/groq.config.js'
);
const { startInterviewSession, processInterviewMessage } = await import(
    '../../src/services/interview.service.js'
);
const { parseResumeBuffer, validateParsedResumeData } = await import(
    '../../src/services/resume.service.js'
);
const { Job } = await import('../../src/models/job.model.js');
const { User } = await import('../../src/models/user.model.js');

describe('Groq AI config & services', () => {
    const originals = {};

    beforeEach(() => {
        originals.jobFindById = Job.findById;
        originals.userFindById = User.findById;
    });

    afterEach(() => {
        Job.findById = originals.jobFindById;
        User.findById = originals.userFindById;
    });

    it('uses GROQ_MODEL from environment configuration', () => {
        assert.equal(getGroqModel(), 'openai/gpt-oss-120b');
    });

    it('falls back to a supported model when configured model returns 404 model_not_found', async () => {
        const attemptedModels = [];
        const mockClient = {
            chat: {
                completions: {
                    create: async ({ model }) => {
                        attemptedModels.push(model);
                        if (model === 'llama-3.3-70b-versatile') {
                            throw new NotFoundError(
                                404,
                                { error: { message: 'model_not_found', code: 'model_not_found' } },
                                'model_not_found',
                                {}
                            );
                        }
                        return { choices: [{ message: { content: 'fallback ok' } }] };
                    },
                },
            },
        };

        const result = await createGroqChatCompletion(
            {
                model: 'llama-3.3-70b-versatile',
                messages: [{ role: 'user', content: 'hi' }],
            },
            mockClient
        );

        assert.equal(result, 'fallback ok');
        assert.deepEqual(attemptedModels, ['llama-3.3-70b-versatile', 'openai/gpt-oss-120b']);
    });

    it('maps Groq RateLimitError (429) to ApiError 429', async () => {
        const mockClient = {
            chat: {
                completions: {
                    create: async () => {
                        throw new RateLimitError(429, { message: 'rate limit' }, 'rate limit', {});
                    },
                },
            },
        };

        await assert.rejects(
            () => createGroqChatCompletion({ messages: [{ role: 'user', content: 'hi' }] }, mockClient),
            (err) => err.statusCode === 429 && err.message.includes('rate limit')
        );
    });

    it('rejects empty AI completion content with 502', async () => {
        const mockClient = {
            chat: {
                completions: {
                    create: async () => ({ choices: [{ message: { content: '   ' } }] }),
                },
            },
        };

        await assert.rejects(
            () => createGroqChatCompletion({ messages: [{ role: 'user', content: 'hi' }] }, mockClient),
            (err) => err.statusCode === 502
        );
    });

    it('starts company-specific interview session via Groq messages', async () => {
        Job.findById = () => ({
            populate: async () => ({
                title: 'Backend Engineer',
                description: 'Build scalable Node.js APIs',
                requirements: ['Node.js', 'MongoDB'],
                company: { name: 'Acme Tech' },
            }),
        });
        User.findById = async () => ({
            fullname: 'Aarav Sharma',
            profile: { bio: 'Node developer', skills: ['Node.js', 'Express'] },
        });

        let capturedMessages = null;
        const mockCompletion = async ({ messages }) => {
            capturedMessages = messages;
            return 'Hello Aarav! Welcome to Acme Tech. How do you optimize MongoDB queries?';
        };

        const result = await startInterviewSession('job1', 'user1', mockCompletion);

        assert.equal(result.questionNumber, 1);
        assert.equal(result.jobData.companyName, 'Acme Tech');
        assert.equal(result.jobData.title, 'Backend Engineer');
        assert.ok(result.message.includes('Acme Tech'));
        assert.ok(capturedMessages[0].content.includes('Acme Tech'));
        assert.ok(capturedMessages[0].content.includes('Backend Engineer'));
    });

    it('continues interview with conversation history and extracts SCORE on completion', async () => {
        Job.findById = () => ({
            populate: async () => ({
                title: 'Backend Engineer',
                description: 'Build scalable Node.js APIs',
                requirements: ['Node.js'],
                company: { name: 'Acme Tech' },
            }),
        });
        User.findById = async () => ({
            fullname: 'Aarav Sharma',
            profile: { bio: 'Node developer', skills: ['Node.js'] },
        });

        let capturedMessages = null;
        const mockCompletion = async ({ messages }) => {
            capturedMessages = messages;
            return 'Thank you Aarav! Great technical depth.\nSCORE: 9/10';
        };

        const result = await processInterviewMessage(
            {
                jobId: 'job1',
                userId: 'user1',
                userAnswer: 'I use compound indexes and lean queries.',
                conversationHistory: [
                    { role: 'interviewer', message: 'Tell me about indexing.' },
                ],
                questionNumber: 5,
            },
            mockCompletion
        );

        assert.equal(result.isCompleted, true);
        assert.equal(result.score, 9);
        assert.equal(result.questionNumber, 6);
        assert.ok(capturedMessages.some((m) => m.role === 'assistant' && m.content.includes('indexing')));
        assert.ok(capturedMessages.some((m) => m.role === 'user' && m.content.includes('compound indexes')));
    });

    it('parses and validates structured resume JSON from Groq response', async () => {
        const parsed = await parseResumeBuffer(
            Buffer.from('fake-pdf'),
            async ({ response_format }) => {
                assert.deepEqual(response_format, { type: 'json_object' });
                return JSON.stringify({
                    fullname: 'Aarav Sharma',
                    email: 'aarav@example.com',
                    phoneNumber: '9876543210',
                    bio: 'Full-stack engineer',
                    skills: ['React', 'Node.js', '  '],
                    education: [{ degree: 'B.Tech', institution: 'IIT', year: '2022' }],
                    experience: [
                        {
                            title: 'SDE',
                            company: 'Acme',
                            duration: '2022-2025',
                            description: 'Built APIs',
                        },
                    ],
                });
            },
            async () => 'Aarav Sharma\nReact, Node.js'
        );

        assert.equal(parsed.fullname, 'Aarav Sharma');
        assert.deepEqual(parsed.skills, ['React', 'Node.js']);
        assert.equal(parsed.education.length, 1);
        assert.equal(parsed.experience.length, 1);
    });

    it('throws 502 when AI returns malformed JSON for resume parsing', async () => {
        await assert.rejects(
            () =>
                parseResumeBuffer(
                    Buffer.from('fake-pdf'),
                    async () => 'not valid json',
                    async () => 'Some resume text'
                ),
            (err) => err.statusCode === 502
        );
    });

    it('validates and normalizes unexpected non-object resume data', () => {
        assert.throws(() => validateParsedResumeData(['invalid']), (err) => err.statusCode === 502);
    });
});

