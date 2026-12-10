import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');

export const extractTextFromPdfBuffer = async (pdfBuffer) => {
    const pdfData = await pdfParse(pdfBuffer);
    const extractedText = pdfData?.text || '';

    if (!extractedText.trim()) {
        throw new Error(
            'Could not extract any text from the PDF. The file might be corrupted or image-based.'
        );
    }

    return extractedText;
};

