import { ATSEngineService } from './services/ats.service.js';
import { ATSAnalysisInput } from './interfaces/ats.interface.js';

async function bootstrap() {
    console.log("🚀 Initializing Enterprise-Grade AI ATS Engine Processing Pipeline...\n");

    const mockAtsInput: ATSAnalysisInput = {
        candidateResumeText: `Sheza Mubeen - AI Developer & Workflow Architect. Stack: Node.js, Express, MySQL, Python, and Agentic AI architectures. Built custom telemetry filters, Vercel AI SDK setups, and structured system output pipelines.`,
        targetJobDescription: `Senior AI Agent Architect. Requirements: Proficient in Node.js, TypeScript, and Python. Must have hands-on experience developing enterprise multi-agent architectures, cloud deployments via AWS (EC2, RDS), Vector DB scaling, Docker container optimization, and advanced pipeline engineering workflows.`
    };

    console.log("⚡ Compiling comparative semantic matrix layers via Groq Engine...");
    
    try {
        const evaluationReport = await ATSEngineService.analyzeProfile(mockAtsInput);

        console.log("\n📊 ==================================================");
        console.log(`📈 CORE ATS MATCH INDEX: ${evaluationReport.matchPercentage}%`);
        console.log("==================================================");
        
        console.log(`\n✅ MATCHED COMPETENCIES:\n   ${evaluationReport.matchedKeywords.join(', ')}`);
        console.log(`\n❌ MISSING AGENTIC KEYWORDS:\n   ${evaluationReport.missingKeywords.join(', ')}`);
        
        console.log(`\n💡 RESUME OPTIMIZATION FEEDBACK:\n   ${evaluationReport.structuralResumeFeedback}`);
        
        console.log("\n📋 TAILORED SCREENING INTERVIEW QUESTIONS:");
        evaluationReport.tailoredScreeningQuestions.forEach((question, idx) => {
            console.log(`   ${idx + 1}. ${question}`);
        });
        console.log("\n==================================================\n");

    } catch (error: any) {
        console.error("Workflow Execution Failed:", error.message);
    }
}

bootstrap();