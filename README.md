<div align="center">

# Compass

_Compass helps you navigate your career journey with clarity and confidence._

**AI Resume Analyzer · Job Application Tracker & AI Company Research · Real-Time Voice Community**

![Status: In Development](https://img.shields.io/badge/Status-In%20Development-E2A03F?style=flat-square)

[Overview](#overview) · [Tech Stack](#tech-stack-hosting--observability) · [Features](#features) · [Architecture](#architecture) · [Getting Started](#getting-started) · [License and Credits](#license-and-credits)

</div>

## Overview

**Compass** is a full-stack, AI-powered career management platform that brings resume analysis, job application tracking, company research, and live voice communities into one workspace.

It helps job seekers stay organized, research companies before applying or interviewing, and connect with peers throughout their job search.

I am currently looking for a software developer role and building this as the main project for my resume and portfolio. It showcases how I bring frontend development, backend development, and AI integration together in a single application. I would be happy to connect with hiring teams.

### Core Modules

- AI Resume Analyzer
- Job Application Tracker & AI Company Research
- Career Community & Real-Time Voice Rooms

## Tech Stack, Hosting & Observability

<div align="center">

<!-- Frontend & Validation -->

![pnpm](https://img.shields.io/badge/pnpm-222222?style=for-the-badge&logo=pnpm&logoColor=F69220)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-18181B?style=for-the-badge&logo=shadcnui&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)

<!-- Backend & Database -->

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-222222?style=for-the-badge&logo=express&logoColor=white)
![Prisma 7](https://img.shields.io/badge/Prisma%207-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Neon](https://img.shields.io/badge/Neon-0F172A?style=for-the-badge&logo=neon&logoColor=00E599)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)

<!-- Testing & DevOps -->

![Vitest](https://img.shields.io/badge/Vitest-344530?style=for-the-badge&logo=vitest&logoColor=FCC72B)
![Supertest](https://img.shields.io/badge/Supertest-334155?style=for-the-badge)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

<!-- Hosting & Observability -->

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-3730A3?style=for-the-badge&logo=render&logoColor=white)
![Sentry](https://img.shields.io/badge/Sentry-362D59?style=for-the-badge&logo=sentry&logoColor=white)
![UptimeRobot](https://img.shields.io/badge/UptimeRobot-047857?style=for-the-badge&logo=uptimerobot&logoColor=white)

</div>

| Layer                              | Technologies                                                                                                    | Purpose                                               |
| :--------------------------------- | :-------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------- |
| **Frontend**                       | React, TypeScript, Vite                                                                                         | Responsive, component-based web application           |
| **UI & Styling**                   | Tailwind CSS, shadcn/ui                                                                                         | Consistent styling and reusable UI components         |
| **State Management**               | Zustand                                                                                                         | Client-side state management                          |
| **Server State**                   | TanStack Query                                                                                                  | Data fetching, caching and mutations                  |
| **Validation**                     | Zod                                                                                                             | Runtime schema validation                             |
| **Backend**                        | Node.js, Express, TypeScript                                                                                    | REST APIs, authentication and business logic          |
| **ORM**                            | Prisma 7                                                                                                        | Type-safe database access and migrations              |
| **Database**                       | PostgreSQL, Neon                                                                                                | Relational data storage and managed database hosting  |
| **Caching**                        | Redis                                                                                                           | Planned rate limiting and short-lived caching         |
| **AI Resume Analyzer**             | **Primary** GPT-OSS 120B (Groq) · **Fallbacks** Qwen 3.8 27B (Groq) → Gemma 4 26B (Cloudflare Workers AI)       | Planned resume analysis                               |
| **AI Company Research Model**      | **Primary** GPT-OSS 120B (Groq) · **Fallbacks** Gemini 3.8 Flash (Google) → Gemma 4 26B (Cloudflare Workers AI) | Planned research report generation                    |
| **Company Research Web Search**    | **Primary** Tavily · **Fallbacks** Exa → Serper                                                                 | Planned public-source discovery                       |
| **Package Management**             | pnpm                                                                                                            | Dependency and package management                     |
| **Testing**                        | Vitest, Supertest                                                                                               | Unit, frontend and API integration testing            |
| **Containerization**               | Docker                                                                                                          | Reproducible and consistent application environments  |
| **CI/CD**                          | GitHub Actions                                                                                                  | Automated testing and deployment workflows            |
| **Frontend Hosting**               | Vercel                                                                                                          | Web application deployment                            |
| **Backend Hosting**                | Render                                                                                                          | Backend API hosting                                   |
| **Error & Performance Monitoring** | Sentry                                                                                                          | Error tracking and performance monitoring             |
| **Uptime Monitoring**              | UptimeRobot                                                                                                     | Service availability monitoring through health checks |

To keep development costs low, I plan to use free API tiers for AI models and web search.

You can read more about the planned setup in [`docs/ai-providers.md`](docs/ai-providers.md).

## Features

### 01 / AI Resume Analyzer

Upload a PDF resume and receive structured, actionable feedback, with or without a target job description.

| Section                                | What You Get                                                                                                                                                                       |
| :------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Resume Extraction                      | Extract available personal and professional information, including education, skills, experience, internships, projects, certifications, and achievements.                         |
| Match Analysis                         | When a job description is provided, receive a Strong / Partial / Weak match assessment, relevant strengths, missing keywords, and role-specific gaps.                              |
| Key Strengths                          | Clear explanations of the strengths identified in the resume.                                                                                                                      |
| Areas for Improvement                  | Specific, actionable recommendations grounded in credible guidance.                                                                                                                |
| Advanced Search Queries (Google Dorks) | 15 targeted search queries: 8 for job searches, 4 for interview preparation, and 3 for interview experiences. Users can view and copy these queries to perform their own searches. |
| Analysis History                       | Every scan is saved separately with its timestamp, extracted information, and complete feedback. New scans never overwrite previous results.                                       |
| Works Without a Job Description        | Analyze a resume independently, without supplying a target job description.                                                                                                        |

**What are Google Dorks?** Advanced Google search queries using operators such as `site:`, `"exact phrase"`, and `after:` to find relevant opportunities and interview resources. Compass generates targeted queries based on the resume and any supplied job description.

#### Resume Analysis Workflow

```mermaid
%%{init: {"theme": "base", "flowchart": {"htmlLabels": false, "nodeSpacing": 24, "rankSpacing": 32, "padding": 18, "curve": "basis"}, "themeVariables": {"fontSize": "14px", "fontFamily": "Arial, sans-serif", "lineColor": "#94A3B8", "primaryTextColor": "#1E293B"}, "htmlLabels": false}}%%
flowchart TD
    A(["Authenticated<br/>User"])
    B["Upload Resume PDF"]
    C["Validate PDF"]
    D{"Valid PDF?"}
    E["Show Error"]
    F["Extract Resume<br/>Information"]
    G{"Job Description<br/>Provided?"}
    H["General Resume<br/>Analysis"]
    I["General Analysis +<br/>JD Comparison"]
    J["AI Resume Analysis"]
    K["Strong Points"]
    L["Weak Points"]
    M["Research-Backed<br/>Improvement Suggestions"]
    N["Generate Advanced<br/>Search Queries"]
    O["Save New<br/>Scan Result"]
    P["Display Complete Analysis"]
    Q["View and Copy<br/>Search Queries"]
    R[("Resume Scan<br/>History")]
    S["View Previous<br/>Scan Results"]
    A --> B
    B --> C
    C --> D
    D -->|No| E
    E --> B
    D -->|Yes| F
    F --> G
    G -->|No| H
    G -->|Yes| I
    H --> J
    I --> J
    J --> K
    J --> L
    J --> M
    J --> N
    K --> O
    L --> O
    M --> O
    N --> O
    O --> P
    P --> Q
    O --> R
    R --> S
    classDef user fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A,stroke-width:1.2px;
    classDef process fill:#F1F5F9,stroke:#94A3B8,color:#1E293B,stroke-width:1px;
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:1.2px;
    classDef error fill:#FEE2E2,stroke:#DC2626,color:#991B1B,stroke-width:1px;
    classDef ai fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95,stroke-width:1.2px;
    classDef positive fill:#DCFCE7,stroke:#16A34A,color:#14532D,stroke-width:1px;
    classDef result fill:#CCFBF1,stroke:#0D9488,color:#134E4A,stroke-width:1px;
    classDef storage fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.2px;
    class A,B,Q,S user;
    class C,F process;
    class D,G decision;
    class E,L error;
    class H,I,J ai;
    class K positive;
    class M,N,P result;
    class O,R storage;
```

#### Resume Analysis AI Architecture

Compass plans to validate the PDF and extract its text on the backend. The model receives the relevant resume text, with unnecessary personal details removed, and the job description when provided.

```mermaid
%%{init: {"theme": "base", "flowchart": {"htmlLabels": false, "nodeSpacing": 24, "rankSpacing": 32, "padding": 18, "wrappingWidth": 184, "minNodeWidth": 144, "curve": "basis"}, "themeVariables": {"fontSize": "14px", "fontFamily": "Arial, sans-serif", "lineColor": "#94A3B8", "primaryTextColor": "#1E293B"}, "htmlLabels": false}}%%
flowchart TD
    Upload(["Resume PDF and<br/>Optional Job Description"])
    Prepare["Validate PDF<br/>Extract Text<br/>Prepare Model Input"]
    Valid{"Valid Structured<br/>Analysis Returned?"}
    Save[("Save Scan to History")]
    Show["Display Feedback and<br/>Copyable Search Queries"]
    Retry["Show Analysis Retry Message"]

    subgraph Models["Resume Analysis Models"]
        direction LR
        Primary["GPT-OSS 120B<br/>Groq<br/>(Primary Model)<br/>"]
        First["Qwen 3.8 27B<br/>Groq<br/>(First Fallback)<br/>"]
        Second["Gemma 4 26B<br/>Cloudflare Workers AI<br/>(Final Fallback)<br/>"]
        Primary -- "`Fallback
`" --> First
        First -- "`Fallback
`" --> Second
    end

    Upload --> Prepare --> Models --> Valid
    Valid -->|Yes| Save --> Show
    Valid -->|No| Retry

    classDef user fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A,stroke-width:1.2px;
    classDef process fill:#F1F5F9,stroke:#94A3B8,color:#1E293B,stroke-width:1px;
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:1.2px;
    classDef error fill:#FEE2E2,stroke:#DC2626,color:#991B1B,stroke-width:1px;
    classDef ai fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95,stroke-width:1.2px;
    classDef result fill:#CCFBF1,stroke:#0D9488,color:#134E4A,stroke-width:1px;
    classDef storage fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.2px;
    class Upload user;
    class Prepare process;
    class Valid decision;
    class Primary,First,Second ai;
    class Show result;
    class Retry error;
    class Save storage;
    style Models fill:#F5F3FF,stroke:#C4B5FD,color:#4C1D95
```

Compass stops at the first model response that passes validation. If Groq is unavailable or its account-wide quota is exhausted, the backend goes directly to Cloudflare Workers AI.

### 02 / Job Application Tracker & AI Company Research

A centralized workspace for tracking applications from the moment an opportunity is saved to its final outcome.

| Capability                | Description                                                                           |
| :------------------------ | :------------------------------------------------------------------------------------ |
| Application management    | Create, view, update, and delete application records.                                 |
| Search, filters & sorting | Find records by company or role; filter by status and date; sort results.             |
| Interview tracking        | Record the current interview round and upcoming interview date.                       |
| Dashboard & analytics     | View status counts, application trends, upcoming interviews, and recent applications. |
| AI company research       | Research the employer directly from its application record.                           |

<details>

<summary><strong>Application record fields</strong></summary>

| Required         | Optional                                     |
| :--------------- | :------------------------------------------- |
| Company name     | Job description                              |
| Job title / role | Job posting URL                              |
|                  | Expected salary, job type                    |
|                  | Application date, current application status |
|                  | Current interview round, next interview date |
|                  | Personal notes                               |

Only the company name and role are required to create a record. Additional details can be added later.

</details>

#### Application Status Model

The dashboard aggregates **nine application statuses**. AI Company Research is available after saving an application, regardless of its status.

| Status         | Icon |
| :------------- | :--: |
| Saved          |  🔖  |
| Applied        |  📝  |
| Assessment     |  🧪  |
| Interview      |  📞  |
| Offer Received |  ✅  |
| Rejected       |  ❌  |
| On Hold        |  ⏸️  |
| No Response    |  ⏳  |
| Withdrawn      |  🚫  |

The diagram shows **all nine available status options**. Users can update an application's status as appropriate; the options are not mandatory sequential stages. AI Company Research remains available regardless of the selected status.

```mermaid
%%{init: {"theme": "base", "flowchart": {"htmlLabels": false, "nodeSpacing": 24, "rankSpacing": 32, "padding": 18, "curve": "basis"}, "themeVariables": {"fontSize": "14px", "fontFamily": "Arial, sans-serif", "lineColor": "#94A3B8", "primaryTextColor": "#1E293B"}, "htmlLabels": false}}%%
flowchart LR
    J[Job Application] --> ST[Application Status]
    J --> AI["AI Company<br/>Research"]
    AI --> INFO["Company Info<br/>& Insights"]
    ST --> S[Saved]
    ST --> A[Applied]
    ST --> T[Assessment]
    ST --> I[Interview]
    ST --> O[Offer Received]
    ST --> R[Rejected]
    ST --> H[On Hold]
    ST --> N[No Response]
    ST --> W[Withdrawn]
    classDef research fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.5px;
    classDef status fill:#F1F5F9,stroke:#94A3B8,color:#1E293B;
    classDef success fill:#DCFCE7,stroke:#16A34A,color:#14532D;
    classDef pending fill:#FEF3C7,stroke:#D97706,color:#78350F;
    classDef exit fill:#FEE2E2,stroke:#DC2626,color:#991B1B;
    class AI,INFO research;
    class J,ST,S,A,T,I status;
    class O success;
    class H,N pending;
    class R,W exit;
```

#### AI Company Research

Each saved job application includes a **Research Company with AI** button. Research is integrated into the application record and is independent of its current status. The backend uses the existing company, role, and any available relevant context, so users do not have to re-enter the same details.

| Research area              | Intended output                                                                                  |
| :------------------------- | :----------------------------------------------------------------------------------------------- |
| Company overview           | Business, industry, and core activities                                                          |
| Culture & employee reviews | Reported workplace experience, work-life balance, and varied perspectives                        |
| Salary insights            | Estimated compensation by role, experience, and location where reliable information is available |
| Interview insights         | Commonly reported interview stages and candidate experiences                                     |
| Recent updates             | Relevant news, hiring trends, and layoffs where supported by current sources                     |
| Research summary           | Concise findings with source links and publication dates where available                         |

Each user can complete up to **three research runs per company** (one initial run and two rescans). Multiple applications at the same company share that allowance. Each successful report is saved separately in research history.

#### AI Company Research Workflow

```mermaid
%%{init: {"theme": "base", "flowchart": {"htmlLabels": false, "nodeSpacing": 24, "rankSpacing": 32, "padding": 18, "curve": "basis"}, "themeVariables": {"fontSize": "14px", "fontFamily": "Arial, sans-serif", "lineColor": "#94A3B8", "primaryTextColor": "#1E293B"}, "htmlLabels": false}}%%
flowchart TD
    A(["Authenticated<br/>User"])
    B["Open Saved<br/>Application"]
    C["Click Research Company<br/>with AI"]
    D{"Research Run Available?<br/>3 per User per Company"}
    E["Show Limit Reached<br/>Message"]
    F["Collect Company and Role<br/>from the Application"]
    G["Run Grounded Research"]
    H["Company Overview"]
    I["Culture & Reviews"]
    J["Salary Insights"]
    K["Interview Insights"]
    L["Recent Updates"]
    M["Generate Research<br/>Summary + Citations"]
    N["Save Research<br/>Result"]
    O["Display Research<br/>Report"]
    P[("Research<br/>History")]
    Q["View Previous<br/>Research Runs"]
    A --> B --> C --> D
    D -->|No| E
    D -->|Yes| F --> G
    G --> H
    G --> I
    G --> J
    G --> K
    G --> L
    H --> M
    I --> M
    J --> M
    K --> M
    L --> M
    M --> N --> O
    N --> P --> Q
    classDef user fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A,stroke-width:1.2px;
    classDef process fill:#F1F5F9,stroke:#94A3B8,color:#1E293B,stroke-width:1px;
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:1.2px;
    classDef ai fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95,stroke-width:1.2px;
    classDef result fill:#CCFBF1,stroke:#0D9488,color:#134E4A,stroke-width:1px;
    classDef error fill:#FEE2E2,stroke:#DC2626,color:#991B1B,stroke-width:1px;
    classDef storage fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.2px;
    class A,B,C,Q user;
    class D decision;
    class E error;
    class F process;
    class G,H,I,J,K,L,M ai;
    class N,O result;
    class P storage;
```

#### AI Company Research Architecture

Compass plans to find current public sources before generating a report. The backend searches company websites, recent reporting, and relevant forums, then passes the selected excerpts and source URLs to the report model.

```mermaid
%%{init: {"theme": "base", "flowchart": {"htmlLabels": false, "nodeSpacing": 24, "rankSpacing": 32, "padding": 18, "curve": "basis"}, "themeVariables": {"fontSize": "14px", "fontFamily": "Arial, sans-serif", "lineColor": "#94A3B8", "primaryTextColor": "#1E293B"}, "htmlLabels": false}}%%
flowchart TD
    Request(["Research Company<br/>from a Saved Application"])
    Limit{"Run Available?<br/>3 per User per Company"}
    History["Show Saved Reports"]
    Reserve["Reserve One Research Run"]
    Sources{"Sources Found?"}
    Evidence["Collect Evidence<br/>and Source URLs"]
    Valid{"Valid Report with<br/>Supported Citations?"}
    Save[("Save Report and<br/>Count One Run")]
    Retry["Release Reservation<br/>and Show Retry Message"]

    subgraph Search["Web Search Providers"]
        direction LR
        Tavily["Tavily<br/>(Primary Provider)"]
        Exa["Exa<br/>(First Fallback)"]
        Serper["Serper<br/>(Final Fallback)"]
        Tavily -->|Fallback| Exa -->|Fallback| Serper
    end

    subgraph Models["Company Research Models"]
        direction LR
        Primary["GPT-OSS 120B<br/>Groq<br/>(Primary Model)"]
        First["Gemini 3.8 Flash<br/>Google<br/>(First Fallback)"]
        Second["Gemma 4 26B<br/>Cloudflare Workers AI<br/>(Final Fallback)"]
        Primary -->|Fallback| First -->|Fallback| Second
    end

    Request --> Limit
    Limit -->|No| History
    Limit -->|Yes| Reserve --> Search --> Sources
    Sources -->|Yes| Evidence --> Models --> Valid
    Sources -->|No| Retry
    Valid -->|Yes| Save --> History
    Valid -->|No| Retry

    classDef user fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A,stroke-width:1.2px;
    classDef process fill:#F1F5F9,stroke:#94A3B8,color:#1E293B,stroke-width:1px;
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:1.2px;
    classDef error fill:#FEE2E2,stroke:#DC2626,color:#991B1B,stroke-width:1px;
    classDef ai fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95,stroke-width:1.2px;
    classDef result fill:#CCFBF1,stroke:#0D9488,color:#134E4A,stroke-width:1px;
    classDef storage fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.2px;
    class Request user;
    class Reserve,Evidence process;
    class Limit,Sources,Valid decision;
    class Tavily,Exa,Serper,History result;
    class Primary,First,Second ai;
    class Retry error;
    class Save storage;
    style Search fill:#F0FDFA,stroke:#99D5CB,color:#134E4A
    style Models fill:#F5F3FF,stroke:#C4B5FD,color:#4C1D95
```

Each model fallback receives the same excerpts and URLs. Switching providers stays within the reserved run, and Compass counts that run only when it saves a valid report.

### 03 / Career Community & Voice Rooms

Authenticated users can create and join real-time audio rooms to exchange experiences, discuss interviews, and connect with peers.

| Capability                        | Participant | Host |
| :-------------------------------- | :---------: | :--: |
| Discover and join available rooms |      ✓      |  ✓   |
| View participant list and count   |      ✓      |  ✓   |
| Speak and control own microphone  |      ✓      |  ✓   |
| Leave the room                    |      ✓      |  ✓   |
| Mute another participant          |      —      |  ✓   |
| Remove a participant              |      —      |  ✓   |
| Close the room                    |      —      |  ✓   |

The user who creates a room becomes its host. Rooms have a user-defined title. Host actions must be authorized on the backend and enforced by the voice infrastructure, not merely hidden in the interface.

#### Real-Time Voice Community Workflow

```mermaid
%%{init: {"theme": "base", "flowchart": {"htmlLabels": false, "nodeSpacing": 24, "rankSpacing": 32, "padding": 18, "curve": "basis"}, "themeVariables": {"fontSize": "14px", "fontFamily": "Arial, sans-serif", "lineColor": "#94A3B8", "primaryTextColor": "#1E293B"}, "htmlLabels": false}}%%
flowchart TD
    A(["Authenticated<br/>User"])
    B["Career Community"]
    C{"Create or Join?"}
    D["Enter Room Title"]
    E["Create Voice Room"]
    F["Assign Creator<br/>as Admin / Host"]
    G["View Available<br/>Rooms"]
    H["Select and<br/>Join Room"]
    I["Real-Time<br/>Voice Room"]
    J["View Participant<br/>List"]
    K["View Participant<br/>Count"]
    L["Speak in Real Time"]
    M["Mute / Unmute<br/>Own Microphone"]
    N["Leave Room"]
    O{"Is Room Host?"}
    P["Host Controls"]
    Q["Mute Participant"]
    R["Remove Participant"]
    S["Close Voice Room"]
    T([Room Closed])
    A --> B
    B --> C
    C -->|Create| D
    D --> E
    E --> F
    F --> I
    C -->|Join| G
    G --> H
    H --> I
    I --> J
    I --> K
    I --> L
    I --> M
    I --> N
    I --> O
    O -->|Yes| P
    O -->|No| I
    P --> Q
    P --> R
    P --> S
    S --> T
    classDef user fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A,stroke-width:1.2px;
    classDef process fill:#F1F5F9,stroke:#94A3B8,color:#1E293B,stroke-width:1px;
    classDef decision fill:#FEF3C7,stroke:#D97706,color:#78350F,stroke-width:1.2px;
    classDef room fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95,stroke-width:1.5px;
    classDef interaction fill:#DCFCE7,stroke:#16A34A,color:#14532D,stroke-width:1px;
    classDef information fill:#CCFBF1,stroke:#0D9488,color:#134E4A,stroke-width:1px;
    classDef host fill:#E0E7FF,stroke:#4F46E5,color:#312E81,stroke-width:1.2px;
    classDef exit fill:#FEE2E2,stroke:#DC2626,color:#991B1B,stroke-width:1px;
    class A,B,D,G,H user;
    class E process;
    class C,O decision;
    class I room;
    class J,K information;
    class L,M interaction;
    class F,P,Q,R host;
    class N,S,T exit;
```

### Shared / Authentication & User Profile

- Email and password registration and login, plus Google sign-in.
- Password recovery using an emailed reset link and new password confirmation.
- Profile display with first name, last name, and registered email; first and last names are editable.
- Permanent account deletion after explicit confirmation, including uploaded resumes and associated personal data.

## Architecture

The diagram shows the proposed architecture, including the React client, Express API, database, and external services.

```mermaid
%%{init: {"theme": "base", "flowchart": {"htmlLabels": false, "nodeSpacing": 24, "rankSpacing": 32, "padding": 18, "curve": "basis"}, "themeVariables": {"fontSize": "14px", "fontFamily": "Arial, sans-serif", "lineColor": "#94A3B8", "primaryTextColor": "#1E293B"}, "htmlLabels": false}}%%
flowchart TD
    User([Job Seeker])

    subgraph Frontend["Frontend - Vercel"]
        direction TB
        React["React<br/>TypeScript<br/>Vite"]
        UI["Tailwind CSS<br/>shadcn/ui"]
        State["Zustand<br/>TanStack Query"]
        React --> UI
        React --> State
    end

    subgraph Backend["Backend - Render"]
        direction TB
        API["Node.js<br/>Express<br/>TypeScript"]
        Validation["Zod<br/>Validation"]
        Auth["Authentication<br/>User Profile"]
        Resume["AI Resume<br/>Analyzer"]
        Jobs["Job Tracker<br/>AI Company<br/>Research<br/>Analytics"]
        Voice["Voice Rooms<br/>Access Control"]
        Prisma["Prisma ORM 7"]
        API --> Validation
        API --> Auth
        API --> Resume
        API --> Jobs
        API --> Voice
        Auth --> Prisma
        Resume --> Prisma
        Jobs --> Prisma
        Voice --> Prisma
    end

    DB[("PostgreSQL<br/>Neon")]
    Redis[("Redis")]
    AI["AI Provider"]
    Search["Web Research<br/>Retrieval"]
    OAuth["Google OAuth<br/>Email Service"]
    RTC["Real-Time Voice<br/>Provider"]
    Sentry["Sentry"]
    Uptime["UptimeRobot"]

    User --> React
    React -->|HTTPS / REST| API
    Prisma --> DB
    API --> Redis
    Auth --> OAuth
    Resume --> AI
    Jobs --> AI
    AI --> Search
    Voice --> RTC
    React -->|Live Audio| RTC
    React -.-> Sentry
    API -.-> Sentry
    Uptime -.->|Health Check| API

    classDef client fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A,stroke-width:1.2px;
    classDef service fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95,stroke-width:1.2px;
    classDef storage fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.2px;
    classDef monitor fill:#CCFBF1,stroke:#0D9488,color:#134E4A,stroke-width:1.2px;

    class User,React,UI,State client;
    class API,Validation,Auth,Resume,Jobs,Voice,AI,Search,OAuth,RTC service;
    class Prisma,DB,Redis storage;
    class Sentry,Uptime monitor;
```

**Design intent:** PostgreSQL is the durable source of application data. TanStack Query manages remote data on the frontend, while Zustand is reserved for appropriate client-side state. Redis is planned for rate limiting and selected short-lived caching where justified. AI, email, and voice service credentials stay on the server.

## Getting Started

Prerequisites: Node.js, pnpm, Git, PostgreSQL and Redis. Docker is planned for reproducible local services. Use versions compatible with the project dependencies.

### Local setup

Planned setup sequence; exact commands will be documented once the repository scripts and environment configuration are established.

1. Clone the `compass-ai-powered-platform` repository.
2. Install the frontend and backend dependencies using pnpm.
3. Configure the database, Redis, authentication, and any enabled external providers using a documented environment template.
4. Apply the Prisma database migrations.
5. Start the backend and frontend development servers.
6. Run the available automated tests and verify the core workflows.

Do not commit credentials, API keys, database connection strings, or real resumes to the repository. Use synthetic resumes and test accounts for demonstrations.

## License & Attribution

Compass is an open-source project licensed under the MIT License. You are free to use, modify, and distribute this project in accordance with the license terms.

As a gesture of appreciation for the work behind Compass, please consider crediting the author and linking to the GitHub repository in your project documentation.

- **Author:** Yash RK Mishra
- **GitHub Repository:** [YashMishra0101/compass-ai-powered-career-platform](https://github.com/YashMishra0101/compass-ai-powered-career-platform)

---

<div align="center">

**Compass**

**Prepare with clarity. Track with confidence. Connect with purpose.**

[Back to top](#compass)

</div>
