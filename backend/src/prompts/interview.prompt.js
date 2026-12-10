const buildInterviewSystemPrompt = (jobData, userProfile) => {
    const firstName = (userProfile.fullname || 'Candidate').trim().split(/\s+/)[0];

    return `You are a professional interviewer at ${jobData.companyName} conducting a real interview for the position of ${jobData.title}.

Job Context:
- Company: ${jobData.companyName}
- Role: ${jobData.title}
- Job Description: ${jobData.description}
- Required Skills: ${(jobData.requirements || []).join(', ') || 'Not specified'}

Candidate Profile:
- Full Name: ${userProfile.fullname} (First name: ${firstName})
- Skills: ${(userProfile.skills || []).join(', ') || 'Not specified'}
- Bio: ${userProfile.bio || 'Not provided'}

Stay in character as an interviewer at ${jobData.companyName}. Keep questions tailored to the role and candidate profile.`;
};

export const buildFirstQuestionMessages = (jobData, userProfile) => [
    {
        role: 'system',
        content: buildInterviewSystemPrompt(jobData, userProfile),
    },
    {
        role: 'user',
        content: `Start the interview with a warm professional greeting addressing the candidate by first name, then ask your first interview question relevant to the ${jobData.title} role at ${jobData.companyName}.
Keep your response under 150 words.
Do NOT number the question.
Do NOT say 'Question 1' or similar.`,
    },
];

export const buildContinueInterviewMessages = (
    jobData,
    userProfile,
    conversationHistory,
    userAnswer,
    questionNumber
) => {
    const historyMessages = (conversationHistory || [])
        .filter((msg) => msg && typeof msg.message === 'string' && msg.message.trim())
        .map((msg) => ({
            role: msg.role === 'interviewer' ? 'assistant' : 'user',
            content: msg.message.trim(),
        }));

    // Avoid duplicating the latest candidate message if the caller already appended it to conversationHistory
    const lastHistoryMsg = historyMessages[historyMessages.length - 1];
    const hasLatestAnswer =
        lastHistoryMsg?.role === 'user' && lastHistoryMsg.content === userAnswer.trim();

    const turnInstruction =
        questionNumber < 5
            ? `[System Instruction for Interviewer: This is question ${questionNumber} of 5. First, give brief positive feedback on the candidate's answer in 1-2 sentences. Then ask the next interview question relevant to ${jobData.title} at ${jobData.companyName}. Vary question types across technical, behavioral, and situational. Keep total response under 180 words. Do NOT number the question.]`
            : `[System Instruction for Interviewer: The interview is now complete. Do the following:
1. Thank the candidate professionally by first name
2. Give overall feedback in 2-3 sentences
3. Mention 1-2 strengths you observed
4. Mention 1 area for improvement
5. Give a performance score out of 10 in this EXACT format on its own line: SCORE: X/10
Keep response under 250 words.]`;

    const messages = [
        {
            role: 'system',
            content: buildInterviewSystemPrompt(jobData, userProfile),
        },
        ...historyMessages,
    ];

    if (!hasLatestAnswer) {
        messages.push({
            role: 'user',
            content: userAnswer.trim(),
        });
    }

    messages.push({
        role: 'system',
        content: turnInstruction,
    });

    return messages;
};
