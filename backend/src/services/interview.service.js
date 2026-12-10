import { Job } from '../models/job.model.js';
import { User } from '../models/user.model.js';
import { createGroqChatCompletion } from '../config/groq.config.js';
import {
    buildFirstQuestionMessages,
    buildContinueInterviewMessages,
} from '../prompts/interview.prompt.js';
import { ApiError } from '../utils/ApiError.js';

const getInterviewContext = async (jobId, userId) => {
    const job = await Job.findById(jobId).populate('company');
    if (!job) {
        throw new ApiError(404, 'Job not found');
    }

    const user = await User.findById(userId);
    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return {
        jobData: {
            title: job.title,
            description: job.description,
            requirements: job.requirements,
            companyName: job.company?.name || 'our company',
        },
        userProfile: {
            fullname: user.fullname,
            bio: user.profile?.bio || '',
            skills: user.profile?.skills || [],
        },
    };
};

const validateInterviewResponse = (responseText) => {
    if (typeof responseText !== 'string' || !responseText.trim()) {
        throw new ApiError(502, 'AI interviewer returned an empty response.');
    }
    return responseText.trim();
};

export const startInterviewSession = async (
    jobId,
    userId,
    chatCompletion = createGroqChatCompletion
) => {
    if (!jobId) {
        throw new ApiError(400, 'Job ID is required');
    }

    const { jobData, userProfile } = await getInterviewContext(jobId, userId);
    const messages = buildFirstQuestionMessages(jobData, userProfile);
    const rawResponse = await chatCompletion({
        messages,
        temperature: 0.7,
        max_tokens: 1024,
    });

    const firstQuestionText = validateInterviewResponse(rawResponse);

    return {
        message: firstQuestionText,
        jobData: {
            title: jobData.title,
            companyName: jobData.companyName,
        },
        questionNumber: 1,
    };
};

export const processInterviewMessage = async (
    { jobId, userId, userAnswer, conversationHistory, questionNumber },
    chatCompletion = createGroqChatCompletion
) => {
    if (!jobId || !userAnswer || !conversationHistory || questionNumber === undefined) {
        throw new ApiError(400, 'Missing required fields');
    }

    if (!Array.isArray(conversationHistory)) {
        throw new ApiError(400, 'conversationHistory must be an array');
    }

    const { jobData, userProfile } = await getInterviewContext(jobId, userId);
    const messages = buildContinueInterviewMessages(
        jobData,
        userProfile,
        conversationHistory,
        userAnswer,
        questionNumber
    );

    const rawResponse = await chatCompletion({
        messages,
        temperature: 0.7,
        max_tokens: 1024,
    });

    const responseText = validateInterviewResponse(rawResponse);

    let isCompleted = false;
    let score = null;

    if (responseText.includes('SCORE:')) {
        isCompleted = true;
        const scoreMatch = responseText.match(/SCORE:\s*(\d+)\/10/i);
        if (scoreMatch) {
            const parsedScore = parseInt(scoreMatch[1], 10);
            score = Math.min(10, Math.max(0, parsedScore));
        }
    }

    return {
        message: responseText,
        questionNumber: questionNumber + 1,
        isCompleted,
        score,
    };
};
