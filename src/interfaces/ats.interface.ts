export interface ATSAnalysisInput {
    candidateResumeText: string;
    targetJobDescription: string;
}

export interface ATSMatchResult {
    matchPercentage: number;
    matchedKeywords: string[];
    missingKeywords: string[];
    structuralResumeFeedback: string;
    tailoredScreeningQuestions: string[];
}