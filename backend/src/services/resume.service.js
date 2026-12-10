import { User } from '../models/user.model.js';
import { createGroqChatCompletion } from '../config/groq.config.js';
import { buildResumeParseMessages } from '../prompts/resume.prompt.js';
import { extractTextFromPdfBuffer } from '../utils/pdfParser.js';
import { ApiError } from '../utils/ApiError.js';
import { uploadResumeBufferToCloudinary } from './storage.service.js';

const MAX_RESUME_SIZE = 5 * 1024 * 1024;

export const validateParsedResumeData = (data) => {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new ApiError(502, 'AI returned an invalid resume JSON structure.');
    }

    const toStringSafe = (value) => (typeof value === 'string' ? value.trim() : '');

    const skills = Array.isArray(data.skills)
        ? data.skills
              .filter((item) => typeof item === 'string' && item.trim())
              .map((item) => item.trim())
        : [];

    const education = Array.isArray(data.education)
        ? data.education
              .filter((item) => item && typeof item === 'object')
              .map((item) => ({
                  degree: toStringSafe(item.degree),
                  institution: toStringSafe(item.institution),
                  year: toStringSafe(item.year),
              }))
        : [];

    const experience = Array.isArray(data.experience)
        ? data.experience
              .filter((item) => item && typeof item === 'object')
              .map((item) => ({
                  title: toStringSafe(item.title),
                  company: toStringSafe(item.company),
                  duration: toStringSafe(item.duration),
                  description: toStringSafe(item.description),
              }))
        : [];

    return {
        fullname: toStringSafe(data.fullname),
        email: toStringSafe(data.email),
        phoneNumber: toStringSafe(data.phoneNumber),
        bio: toStringSafe(data.bio),
        skills,
        education,
        experience,
    };
};

export const parseResumeBuffer = async (
    pdfBuffer,
    chatCompletion = createGroqChatCompletion,
    extractPdfText = extractTextFromPdfBuffer
) => {
    const extractedText = await extractPdfText(pdfBuffer);
    const messages = buildResumeParseMessages(extractedText);

    const responseText = await chatCompletion({
        messages,
        temperature: 0.2,
        max_tokens: 2048,
        response_format: { type: 'json_object' },
    });

    const clean = responseText.replace(/```json|```/gi, '').trim();

    let parsed;
    try {
        parsed = JSON.parse(clean);
    } catch {
        throw new ApiError(502, 'Failed to parse structured resume data from AI response.');
    }

    return validateParsedResumeData(parsed);
};

export const parseAndUpdateUserResume = async (userId, file, deps = {}) => {
    if (!file) {
        throw new ApiError(400, 'No resume file uploaded');
    }

    if (file.mimetype !== 'application/pdf') {
        throw new ApiError(400, 'Only PDF files are supported');
    }

    if (file.size > MAX_RESUME_SIZE) {
        throw new ApiError(400, 'File size must be less than 5MB');
    }

    const parseFn = deps.parseResumeBuffer || parseResumeBuffer;
    const uploadFn = deps.uploadResume || deps.uploadBufferToCloudinary || uploadResumeBufferToCloudinary;

    const parsedData = await parseFn(file.buffer);
    const cloudinaryResponse = await uploadFn(file.buffer, {
        folder: 'resumes',
        originalname: file.originalname,
        resource_type: 'raw',
    });

    const user = await User.findById(userId);
    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    if (parsedData.fullname) user.fullname = parsedData.fullname;
    if (parsedData.phoneNumber) {
        const numericPhone = String(parsedData.phoneNumber).replace(/\D/g, '');
        if (numericPhone) {
            user.phoneNumber = Number(numericPhone);
        }
    }
    if (parsedData.bio) user.profile.bio = parsedData.bio;
    if (parsedData.skills && Array.isArray(parsedData.skills) && parsedData.skills.length > 0) {
        user.profile.skills = parsedData.skills;
    }

    if (cloudinaryResponse?.secure_url) {
        user.profile.resume = cloudinaryResponse.secure_url;
        user.profile.resumeOriginalName = file.originalname;
    }

    await user.save();

    return {
        parsedData,
        user: user.toSafeObject
            ? user.toSafeObject()
            : {
                  _id: user._id,
                  fullname: user.fullname,
                  email: user.email,
                  phoneNumber: user.phoneNumber,
                  role: user.role,
                  profile: user.profile,
              },
    };
};
