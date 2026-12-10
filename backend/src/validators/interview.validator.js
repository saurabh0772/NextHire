export const validateStartInterview = (req) => {
    const { jobId } = req.body || {};
    if (!jobId) {
        return 'Job ID is required';
    }
    return null;
};

export const validateSendMessage = (req) => {
    const { jobId, userAnswer, conversationHistory, questionNumber } = req.body || {};
    if (!jobId || !userAnswer || !conversationHistory || questionNumber === undefined) {
        return 'Missing required fields';
    }
    if (!Array.isArray(conversationHistory)) {
        return 'conversationHistory must be an array';
    }
    return null;
};

