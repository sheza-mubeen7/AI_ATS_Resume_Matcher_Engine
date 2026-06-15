# 📊 Enterprise-Grade AI ATS Engine Processing Pipeline

An advanced, type-safe **Technical Recruitment ATS Parser** built using 
**TypeScript**, **Vercel AI SDK Core**, and orchestrated via **Groq Llama 3.3 matrix layers**.

This agent parses raw target Job Descriptions alongside candidate resume crumbs to evaluate semantic alignment indices, target missing keywords, and formulate programmatic screening queries.

---

## ⚡ Architecture Framework Features
* **Deterministic Object Synthesis:** Enforces hard JSON structural parameters bypassing open-ended LLM formatting errors.
* **Semantic Analysis Engine:** Calculates exact gaps between candidate competencies and enterprise stack criteria (e.g., Cloud deployments, Docker, TypeScript).
* **Dynamic Recruiter Telemetry:** Generates context-aware, tailored technical interview questions targeting the candidate's exact engineering skill gaps.

---

## 📂 Structural Overview
```text
src/
├── interfaces/
│   └── ats.interface.ts         # High-fidelity data structures contracts
├── services/
│   └── ats.service.ts           # Groq orchestration workflow and sanitation node
└── index.ts                     # Runtime loop engine executor
```

<img width="1038" height="535" alt="ai ats" src="https://github.com/user-attachments/assets/0cc088d2-e457-4908-8284-14bd3bd808c3" />

## 🛠️ Local Engine Deployment
Install Dependencies:
```
npm install
```

2. **Setup Secrets Environment Variable (`.env`):**
   env
```
GROQ_API_KEY=gsk_your_validated_groq_key_string
```

Run Production Pipeline Runtime:

```
npm run dev
```
