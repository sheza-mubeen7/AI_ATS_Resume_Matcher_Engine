import { createGroq } from '@ai-sdk/groq';
import { generateText } from 'ai';
import { ATSAnalysisInput, ATSMatchResult } from '../interfaces/ats.interface.js';
import * as dotenv from 'dotenv';

dotenv.config();

const groq = createGroq({
    apiKey: process.env.GROQ_API_KEY,
});

export class ATSEngineService {
    public static async analyzeProfile(payload: ATSAnalysisInput): Promise<ATSMatchResult> {
        try {
            const systemPrompt = `You are an elite Technical Recruiting Architect and ATS optimization parser.
            Analyze the candidate's resume against the job description criteria and return a highly accurate, structured audit report.
            You must return your response STRICTLY as a valid JSON object matching this exact interface structure:
            {
                "matchPercentage": 75,
                "matchedKeywords": ["TypeScript", "Node.js"],
                "missingKeywords": ["Docker", "Kubernetes"],
                "structuralResumeFeedback": "Provide detailed actionable feedback here regarding formatting or bullet impact.",
                "tailoredScreeningQuestions": ["Question 1", "Question 2", "Question 3"]
            }
            CRITICAL RULES:
            1. Ensure matchPercentage is a raw number, not a string value.
            2. Do not insert literal raw newlines inside feedback text or string arrays.
            3. Return only raw parsable JSON object. No markdown code blocks or backticks (\`\`\`).`;

            const userPrompt = `
                Perform comprehensive technical audit optimization matching:
                [TARGET JOB DESCRIPTION]
                "${payload.targetJobDescription}"

                [CANDIDATE RESUME PROFILE TEXT]
                "${payload.candidateResumeText}"
            `;

            const { text } = await generateText({
                model: groq('llama-3.3-70b-versatile'),
                system: systemPrompt,
                prompt: userPrompt,
                temperature: 0.2,
            });

            // Bulletproof Text Sanitation Workflow
            let cleanedText = text.trim();
            if (cleanedText.startsWith('```json')) {
                cleanedText = cleanedText.slice(7);
                if (cleanedText.endsWith('```')) cleanedText = cleanedText.slice(0, -3);
            } else if (cleanedText.startsWith('```')) {
                cleanedText = cleanedText.slice(3);
                if (cleanedText.endsWith('```')) cleanedText = cleanedText.slice(0, -3);
            }
            
            cleanedText = cleanedText.trim();
            cleanedText = cleanedText.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");

            return JSON.parse(cleanedText) as ATSMatchResult;

        } catch (error: any) {
            console.error("ATS engine extraction boundary fault:", error?.message || error);
            throw new Error("Failed to execute analytical profile extraction workflow.");
        }
    }
}