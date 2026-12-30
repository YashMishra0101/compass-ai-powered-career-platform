<div align="center">

# Compass

A career workspace for tracking job applications, researching companies, and reviewing resumes.

[![Status: In Development](https://img.shields.io/badge/Status-In%20Development-D97706?style=flat-square)](#project-status)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB?style=flat-square)](LICENSE)
[![Docs: Feature Designs](https://img.shields.io/badge/Docs-Feature%20Designs-0F766E?style=flat-square)](docs/feature-designs/README.md)

[Overview](#overview) · [Tech Stack](#tech-stack-hosting--observability) · [Features](#features) · [Architecture](#architecture) · [Feature Designs](docs/feature-designs/README.md) · [Getting Started](#getting-started) · [License & Attribution](#license--attribution)

</div>

## Overview

Compass is a full-stack project for job seekers. I’m building it as my main portfolio project while looking for a software developer role.

### Project status

| Stage | Scope |
| --- | --- |
| **In the repository today** | A starter React client, Express API, Prisma models and migrations, email registration and sign-in, a basic health endpoint, and development-only application creation. |
| **First release in design** | Shared account features, Job Tracker with AI Company Research, and AI Resume Analyzer. |
| **Later release** | Career Community and real-time voice rooms. |

## Tech Stack, Hosting & Observability

The badges cover the existing workspace foundation and the planned release stack. The table shows which parts are planned.

<div align="center">

<!-- Frontend & Validation -->

![pnpm](https://img.shields.io/badge/pnpm-222222?style=for-the-badge&logo=pnpm&logoColor=F69220)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/React%20Router-9F1239?style=for-the-badge&logo=reactrouter&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-18181B?style=for-the-badge&logo=shadcnui&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white)

<!-- Backend, Database & Background Jobs -->

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-222222?style=for-the-badge&logo=express&logoColor=white)
![Prisma 7](https://img.shields.io/badge/Prisma%207-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Neon](https://img.shields.io/badge/Neon-0F172A?style=for-the-badge&logo=neon&logoColor=00E599)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![BullMQ](https://img.shields.io/badge/BullMQ-991B1B?style=for-the-badge)

<!-- Testing -->

![Vitest](https://img.shields.io/badge/Vitest-344530?style=for-the-badge&logo=vitest&logoColor=FCC72B)
![React Testing Library](https://img.shields.io/badge/React%20Testing%20Library-B91C1C?style=for-the-badge&logo=testinglibrary&logoColor=white)
![SuperTest](https://img.shields.io/badge/SuperTest-334155?style=for-the-badge)
![Playwright](https://img.shields.io/badge/Playwright-166534?style=for-the-badge)
![Grafana k6](https://img.shields.io/badge/Grafana%20k6-5944B3?style=for-the-badge&logo=k6&logoColor=white)

<!-- DevOps -->
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

<!-- Hosting & Voice -->

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-3730A3?style=for-the-badge&logo=render&logoColor=white)
![LiveKit](https://img.shields.io/badge/LiveKit-4C1D95?style=for-the-badge)

<!-- Observability -->

![Pino](https://img.shields.io/badge/Pino-566C26?style=for-the-badge&logo=pino&logoColor=white)
![Sentry](https://img.shields.io/badge/Sentry-362D59?style=for-the-badge&logo=sentry&logoColor=white)
![UptimeRobot](https://img.shields.io/badge/UptimeRobot-047857?style=for-the-badge&logo=uptimerobot&logoColor=white)

</div>

| Area | In the workspace today | Planned for release |
| --- | --- | --- |
| **Frontend** | React 19, React Router, TypeScript, Vite, Tailwind CSS | shadcn/ui, TanStack Query for server state, Zustand for shared client state |
| **Backend** | Node.js, Express, TypeScript, Argon2id for email accounts | Zod validation, Google OIDC, and protected application APIs |
| **Data and jobs** | Prisma 7, PostgreSQL schema and migrations, Neon adapter | BullMQ workers and Redis for queues, rate limiting, and selected caching |
| **AI Resume Analyzer** | — | GPT-OSS 120B on Groq, with proposed Qwen 3.8 27B and Gemma 4 26B fallbacks |
| **AI Company Research** | — | Tavily → Exa → Serper for search. GPT-OSS 120B with proposed Gemini 3.8 Flash and Gemma 4 26B fallbacks for report generation |
| **Tooling and delivery** | pnpm, ESLint, Prettier | Docker, Docker Compose, and GitHub Actions |
| **Hosting and operations** | — | Vercel frontend, Render API, Neon database, Pino and Pino HTTP logs, Sentry errors and tracing, UptimeRobot checks |
| **Voice community** | — | LiveKit Cloud and WebRTC in a later release |

### Testing tools

| Planned tool | What it tests |
| --- | --- |
| **Vitest** | Unit and integration behavior in the frontend and backend. |
| **React Testing Library** | What users can see and do in React components, such as submitting an application form. |
| **SuperTest** | Express endpoints, response codes, and owner-scoped API behavior. |
| **Playwright** | End-to-end browser flows, such as signing in and finding a saved application. |
| **Grafana k6** | Request latency and errors under concurrent load. |

The AI and search plan targets free API tiers where quotas and privacy terms fit. Groq lists Qwen as Preview, and Cloudflare lists the selected Gemma fallback on Workers Free within its daily allowance. Production fallback availability, worker hosting, Redis cost, and account-level provider limits still need validation.

You can read more about the planned setup in [`docs/ai-providers.md`](docs/ai-providers.md).

## Features

The workflows below describe the planned user experience. See [Project status](#project-status) for the current implementation.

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

See the [Resume Analyzer design](docs/feature-designs/resume-analyzer.md) for upload validation, private scan history, and temporary file cleanup. The model fallback plan is in the [AI provider notes](docs/ai-providers.md).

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

Users can update the status as their application changes. AI Company Research is available for any saved application, regardless of status.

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

See the [Company Research design](docs/feature-designs/company-research.md) for quota reservation, public-source retrieval, and citation checks.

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

See the [Voice Rooms design](docs/feature-designs/voice-rooms.md) for LiveKit room grants, host permissions, and room closure.

### Shared / Authentication & User Profile

- Email and password registration and login, plus Google sign-in.
- Password recovery using an emailed reset link and new password confirmation.
- Profile display with first name, last name, and registered email; first and last names are editable.
- Permanent account deletion after explicit confirmation, including uploaded resumes and associated personal data.

## Architecture

Compass is designed as a **modular monolith** with a React client, one Express API, and separately scalable background workers for AI jobs. Express handles authentication, authorization, and short database operations. The workers handle resume analysis and company research. Voice rooms are planned for a later release.

### System overview

The diagram shows the planned deployment and the services that handle each part of a request.

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"15px","lineColor":"#7C8FA9","edgeLabelBackground":"#F1F5F9","primaryTextColor":"#0F172A","clusterBkg":"#F8FAFC","clusterBorder":"#CBD5E1","titleColor":"#334155"},"flowchart":{"htmlLabels":false,"useMaxWidth":true,"nodeSpacing":28,"rankSpacing":36,"padding":16,"curve":"monotoneY"}}}%%
flowchart TB
    Browser["React app<br/>Vercel"]:::client
    API["Express API<br/>Render"]:::service
    DB[("PostgreSQL<br/>Neon")]:::store
    Auth["Google OIDC<br/>Email provider"]:::external
    Voice["LiveKit Cloud<br/>Later release"]:::external

    subgraph Jobs["AI jobs"]
        direction TB
        Dispatch["Outbox dispatcher"]:::worker
        Queue[("BullMQ on Redis")]:::store
        Worker["AI workers"]:::worker
        Dispatch --> Queue --> Worker
    end

    Search["Search APIs"]:::external
    Models["AI models"]:::external

    Browser --> API
    API <-->|Prisma| DB
    API --> Auth
    Dispatch -->|Read outbox| DB
    Worker -->|Save results| DB
    Worker --> Search
    Worker --> Models
    API -.->|Room grants| Voice
    Browser -.-> Voice

    classDef client fill:#DCEAFE,stroke:#4F83CA,color:#102A53,stroke-width:1.5px;
    classDef service fill:#EDE9FE,stroke:#8068C9,color:#32235E,stroke-width:1.5px;
    classDef store fill:#DDF4F0,stroke:#388A7E,color:#123F39,stroke-width:1.5px;
    classDef worker fill:#E7EEF9,stroke:#627DAA,color:#1E365D,stroke-width:1.5px;
    classDef external fill:#FFF0D9,stroke:#B37B37,color:#513311,stroke-width:1.5px;
    style Jobs fill:#F8FAFC,stroke:#CBD5E1,stroke-width:1px
```

The browser uses HTTPS for the Express API. Dashed arrows show the later voice integration, with room grants from Express and WebRTC audio between the browser and LiveKit. Redis also supports planned rate limiting and selected caching.

### AI job lifecycle

Resume scans and company research share the same dispatch and status flow. Company research also reserves a quota slot and retrieves public evidence.

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"14px","actorBkg":"#DBEAFE","actorBorder":"#7295C7","actorTextColor":"#102A53","actorLineColor":"#94A3B8","signalColor":"#475569","signalTextColor":"#1E293B","labelBoxBkgColor":"#E0E7FF","labelBoxBorderColor":"#9CA9DA","labelTextColor":"#25325E","loopTextColor":"#25325E","noteBkgColor":"#FFF1D8","noteBorderColor":"#D6A654","noteTextColor":"#513311"},"sequence":{"useMaxWidth":true,"width":86,"height":42,"actorMargin":25,"diagramMarginX":12,"messageMargin":17,"noteMargin":7,"boxMargin":7,"boxTextMargin":4,"mirrorActors":false,"wrap":true}}}%%
sequenceDiagram
    actor U as Browser
    participant A as Express
    participant P as PostgreSQL
    participant D as Dispatcher
    participant Q as BullMQ
    participant W as Worker
    participant X as Providers

    rect rgb(239, 246, 255)
        U->>A: Submit scan or research
        A->>P: Check access and accept job
        Note over A,P: Save job and outbox atomically<br/>Research also reserves a slot
        break No research quota available
            A-->>U: 409 Quota exhausted
        end
        A-->>U: 202 with status URL
    end

    rect rgb(236, 253, 245)
        D->>P: Read pending outbox
        D->>Q: Enqueue job
        Q-->>W: Deliver job
        alt Resume scan
            W->>X: Analyze prepared resume text
        else Company research
            W->>X: Find public sources<br/>Generate a cited report
        end
        Note over W,X: Retries and fallbacks reuse the job
        alt Valid output and citations
            W->>P: Save once and count research run
        else Terminal failure
            W->>P: Save failure and release research slot
        end
    end

    rect rgb(248, 250, 252)
        U->>A: Check job status
        A->>P: Read owner-scoped status
        P-->>A: Status and any saved result
        A-->>U: Display progress or result
    end
```

A research run counts only when a valid report is saved. Resume input handoff and cleanup are covered in the [Resume Analyzer design](docs/feature-designs/resume-analyzer.md). See the [Company Research design](docs/feature-designs/company-research.md) for quota, citations, and provider fallback behavior.

PostgreSQL stores durable job state and results. The **transactional outbox** records work in the same transaction that accepts the scan or reserves the research run. A dispatcher then sends the work to BullMQ. The worker design uses bounded retries and provider fallbacks. Repeated delivery must leave one result per job and preserve the user's research allowance.

### Security, reliability & observability

- **Security and privacy.** Planned controls include revocable server-side sessions, CSRF protection, resource ownership checks, rate limits, Google OIDC, and password peppering alongside Argon2id. Resume handling adds PDF validation, data minimization, and checked AI output. Account deletion covers owned data, temporary files, and in-flight work.
- **Scalability and reliability.** Start with indexed user-scoped queries, pagination, bounded worker concurrency, and atomic quota reservations. Bound retries, recover stalled jobs, and verify that Job Tracker remains usable during AI provider outages.
- **Logs, traces and monitoring.** Use Pino and Pino HTTP for structured logs and correlation IDs, Sentry for errors and performance tracing, and UptimeRobot for external health checks. Track queue age, provider failures, and database health. Redact sensitive data in logs and telemetry.
- **Testing and delivery.** Plan unit, integration, browser, load, and security checks. Use GitHub Actions for quality gates, reviewed database migrations, and deployment smoke checks.

See the [engineering design](docs/engineering-design.md) for cross-cutting decisions, the [feature designs and API contracts](docs/feature-designs/README.md) for each feature, the [ER diagrams](docs/erd/README.md) for the data model, and the [AI provider notes](docs/ai-providers.md) for planned providers and published limits.

## Getting Started

The current workspace requires Node.js, pnpm, Git and a PostgreSQL connection. Redis and Docker Compose are part of the planned service setup.

### Local setup

1. Install the workspace dependencies with the pnpm version pinned in the root package manifest.
2. Use the [server environment template](server/.env.example) to configure a local server environment. The server reads `DATABASE_URL` for runtime access and Prisma uses `DIRECT_URL` for migrations.
3. Apply the existing Prisma migrations to a development database and generate the Prisma client from the server workspace.
4. Start the client and server through the development scripts in their package manifests. The API has a basic `/health` endpoint and the client is a starter screen.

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
