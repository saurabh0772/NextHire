import Groq, {
    APIConnectionError,
    APIConnectionTimeoutError,
    APIError,
    AuthenticationError,
    NotFoundError,
    RateLimitError,
} from 'groq-sdk';
import { env } from './env.config.js';
import { ApiError } from '../utils/ApiError.js';

export const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-120b';
export const FALLBACK_GROQ_MODELS = [
    'openai/gpt-oss-120b',
    'openai/gpt-oss-20b',
    'qwen/qwen3.8-27b',
];

let groqClientInstance = null;

export const getGroqClient = () => {
    const apiKey = (process.env.GROQ_API_KEY || env.GROQ_API_KEY || '').trim();
    if (!apiKey) {
        throw new ApiError(500, 'GROQ_API_KEY is missing from environment variables.');
    }

    if (!groqClientInstance) {
        groqClientInstance = new Groq({ apiKey });
    }

    return groqClientInstance;
};

export const getGroqModel = () => {
    return (process.env.GROQ_MODEL || env.GROQ_MODEL || DEFAULT_GROQ_MODEL).trim();
};

const isModelNotFoundError = (error) => {
    return (
        error instanceof NotFoundError ||
        error?.status === 404 ||
        error?.error?.code === 'model_not_found' ||
        String(error?.message || '').includes('model_not_found')
    );
};

const formatGroqErrorMessage = (error) => {
    return (
        error?.error?.error?.message ||
        error?.error?.message ||
        error?.message ||
        'Groq AI service request failed.'
    );
};

const mapGroqError = (error) => {
    if (error instanceof ApiError) {
        return error;
    }

    if (error instanceof RateLimitError || error?.status === 429) {
        return new ApiError(
            429,
            'AI service rate limit exceeded. Please wait a moment and try again.'
        );
    }

    if (error instanceof AuthenticationError || error?.status === 401) {
        return new ApiError(502, 'AI service authentication failed. Please verify GROQ_API_KEY.');
    }

    if (error instanceof APIConnectionError || error instanceof APIConnectionTimeoutError) {
        return new ApiError(503, 'Unable to reach Groq AI service. Please try again.');
    }

    if (error instanceof APIError || error?.status) {
        return new ApiError(error.status || 502, formatGroqErrorMessage(error));
    }

    return new ApiError(502, formatGroqErrorMessage(error));
};

/**
 * Sends a chat completion request to Groq with automatic fallback if a
 * configured model is unavailable/deprecated, plus centralized error handling.
 */
export const createGroqChatCompletion = async (
    {
        messages,
        model = getGroqModel(),
        temperature = 0.7,
        max_tokens = 1024,
        response_format,
    },
    client = getGroqClient()
) => {
    const candidateModels = [
        model,
        ...FALLBACK_GROQ_MODELS.filter((candidate) => candidate !== model),
    ];

    let lastError = null;

    for (const activeModel of candidateModels) {
        try {
            const requestPayload = {
                model: activeModel,
                messages,
                temperature,
                max_tokens,
            };

            if (response_format) {
                requestPayload.response_format = response_format;
            }

            const completion = await client.chat.completions.create(requestPayload);
            const content = completion?.choices?.[0]?.message?.content;

            if (typeof content !== 'string' || !content.trim()) {
                throw new ApiError(502, 'AI service returned an empty response.');
            }

            return content.trim();
        } catch (error) {
            lastError = error;
            if (isModelNotFoundError(error)) {
                continue;
            }
            throw mapGroqError(error);
        }
    }

    throw mapGroqError(lastError);
};
