<div align="center">

# Compass

**An AI-powered career workspace for job seekers — scan resumes with AI, track job applications, and research companies with cited sources.**

![Status: In Development](https://img.shields.io/badge/Status-In%20Development-D97706?style=flat-square)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB?style=flat-square)](LICENSE)
[![Docs: Documentation](https://img.shields.io/badge/Docs-Documentation-0F766E?style=flat-square)](#documentation)

[Tech Stack](#tech-stack) · [Features](#features) · [Architecture](#architecture) · [Getting Started](#getting-started) · [Documentation](#documentation) · [License](#license--attribution)

</div>

---

Compass helps job seekers stay organized from their first saved job to the final offer. I’m building it as my main full-stack portfolio project while targeting software developer roles.

It combines **AI PDF Resume Scanning**, a **Job Tracker & AI Company Research**, and planned **Real-Time Voice Rooms** where job seekers can connect and prepare for interviews.

Right now, the repository includes the starter frontend and backend, database setup and migrations, email sign-up and sign-in, and a development-only route for saving applications. The remaining features and background AI workers are designed and being built next.

---

## Tech Stack

<div align="center">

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

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-222222?style=for-the-badge&logo=express&logoColor=white)
![Prisma 7](https://img.shields.io/badge/Prisma%207-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Neon](https://img.shields.io/badge/Neon-0F172A?style=for-the-badge&logo=neon&logoColor=00E599)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![BullMQ](https://img.shields.io/badge/BullMQ-991B1B?style=for-the-badge)

![Vitest](https://img.shields.io/badge/Vitest-344530?style=for-the-badge&logo=vitest&logoColor=FCC72B)
![React Testing Library](https://img.shields.io/badge/React%20Testing%20Library-B91C1C?style=for-the-badge&logo=testinglibrary&logoColor=white)
![SuperTest](https://img.shields.io/badge/SuperTest-334155?style=for-the-badge)
![Playwright](https://img.shields.io/badge/Playwright-166534?style=for-the-badge)
![Grafana k6](https://img.shields.io/badge/Grafana%20k6-5944B3?style=for-the-badge&logo=k6&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-3730A3?style=for-the-badge&logo=render&logoColor=white)
![LiveKit](https://img.shields.io/badge/LiveKit-4C1D95?style=for-the-badge)
![Pino](https://img.shields.io/badge/Pino-566C26?style=for-the-badge&logo=pino&logoColor=white)
![Sentry](https://img.shields.io/badge/Sentry-362D59?style=for-the-badge&logo=sentry&logoColor=white)
![UptimeRobot](https://img.shields.io/badge/UptimeRobot-047857?style=for-the-badge&logo=uptimerobot&logoColor=white)

</div>

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, React Router, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query, Zustand |
| **Backend** | Node.js, Express 5, TypeScript, Argon2id, Zod, Google OIDC |
| **Data & jobs** | PostgreSQL (Neon), Prisma 7, Neon adapter, Redis, BullMQ |
| **AI models** | Resume: GPT-OSS 120B (Groq), Qwen 3.8 27B (Preview), Gemma 4 26B (Cloudflare). Research: GPT-OSS 120B (Groq), Gemini 3.8 Flash (Google), Gemma 4 26B (Cloudflare). |
| **Web search** | Tavily → Exa → Serper |
| **Testing** | Vitest, React Testing Library, SuperTest, Playwright, Grafana k6 |
| **DevOps** | pnpm, ESLint, Prettier, Docker, Docker Compose, GitHub Actions |
| **Hosting** | Vercel (UI), Render (API), Neon (DB) |
| **Observability** | Pino, Sentry, UptimeRobot |
| **Voice *(later)*** | LiveKit Cloud & WebRTC |

The AI and search setup is planned around free tiers where the limits and privacy terms fit. Google’s Gemini free tier is used only for public company research — never for user resumes. Groq lists Qwen as a preview model, and final hosting choices and account limits still need confirmation before launch. See [`docs/ai-providers.md`](docs/ai-providers.md).

---

## Features

These features describe the planned Compass experience from start to finish.

### 01 / AI Resume Analyzer

Upload a PDF resume and get clear, AI-powered feedback — with or without a target job description.

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"13px","lineColor":"#64748B","edgeLabelBackground":"#F1F5F9","primaryTextColor":"#0F172A","secondaryTextColor":"#0F172A","tertiaryTextColor":"#0F172A","textColor":"#0F172A","clusterBkg":"#F8FAFC","clusterBorder":"#94A3B8","titleColor":"#0F172A"},"flowchart":{"htmlLabels":true,"useMaxWidth":true,"nodeSpacing":22,"rankSpacing":34,"padding":14,"diagramPadding":16,"curve":"basis"}}}%%
flowchart LR
    subgraph Admission["1 · Admission & API gate (Express)"]
        R_Up("📄 POST /api/resume-scans<br/>PDF ≤4 MiB · ≤20 pages<br/>Optional JD · Idempotency-Key"):::input
        R_Gate("🔒 Auth · Origin · Zod<br/>Verify PDF bytes<br/>& key scope"):::api
        R_Rej("⛔ Reject pre-queue<br/>400 · 401 · 403 · 409<br/>413 · 415 · 422 · 429"):::fail
        R_Tx[("💾 DB tx → 202<br/>ResumeScan<br/>QUEUED + Outbox")]:::store
    end

    subgraph Async["2 · Async dispatch & AI pipeline"]
        R_Q("🔄 Outbox → BullMQ<br/>Lease · claimToken<br/>Job ID only (no PDF)"):::proc
        R_Work("🤖 Resume worker<br/>Parse · strip PII<br/>GPT-OSS → Qwen*<br/>→ Gemma 4"):::proc
    end

    subgraph Outcome["3 · Durable result & cleanup"]
        R_Ok("✅ SUCCEEDED (once)<br/>1 ResumeAnalysis saved<br/>8/4/3 queries · delete temp"):::ok
        R_Fail("❌ FAILED (terminal)<br/>Unreadable / invalid / err<br/>No result · delete temp"):::fail
        R_Poll("👁 GET /api/resume-scans/:id<br/>Owner-scoped · no-store<br/>Private scan history"):::input
    end

    R_Up -->|"multipart"| R_Gate
    R_Gate -->|"Invalid"| R_Rej
    R_Gate -->|"Valid<br/>(replay → 200)"| R_Tx
    R_Tx -->|"Claim due"| R_Q
    R_Q -->|"Retry · backoff"| R_Work
    R_Work -->|"Valid JSON<br/>match iff JD"| R_Ok
    R_Work -->|"Parse / schema<br/>or AI error"| R_Fail
    R_Tx -.->|"202 Location"| R_Poll

    classDef input fill:#DBEAFE,stroke:#2563EB,color:#0F172A,stroke-width:1.5px;
    classDef api fill:#EDE9FE,stroke:#7C3AED,color:#1E1B4B,stroke-width:1.5px;
    classDef store fill:#CCFBF1,stroke:#0D9488,color:#042F2E,stroke-width:1.5px;
    classDef proc fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.5px;
    classDef ok fill:#DCFCE7,stroke:#16A34A,color:#14532D,stroke-width:1.5px;
    classDef fail fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D,stroke-width:1.5px;
    style Admission fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
    style Async fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
    style Outcome fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
```

| Output | Details |
| :--- | :--- |
| **Extracted profile** | Pulls out your education, skills, work experience, internships, projects, certifications, and achievements. Personal contact details (like email and phone number) are left out of the saved profile for privacy. |
| **Job match check** *(optional JD)* | Adding a job description is completely optional — AI analyzes your resume either way. When you include one, you get a `Strong`, `Partial`, or `Weak` match rating, matching strengths, missing keywords, and role-specific gaps. |
| **Strengths, weak points & improvements** | Instead of giving an unreliable ATS score, Compass highlights your **strengths**, points out **gaps and weak areas**, and gives **clear steps to improve**. |
| **15 smart search queries (Google Dorks)** | Generates 8 job search, 4 interview prep, and 3 interview experience queries using Google search shortcuts like `site:`, `"exact phrase"`, and `after:` — ready to copy and run yourself. |
| **Saved scan history** | Every scan is saved as its own entry with a date and time, so running a new scan never overwrites older results. |

Design: [Resume Analyzer](docs/feature-designs/resume-analyzer.md) · Contract: [Resume Scans API](docs/api/resume-scans.openapi.json) · Models: [AI Provider Notes](docs/ai-providers.md)

---

### 02 / Job Tracker & AI Company Research

Keep every job application in one private workspace and run AI company research straight from a saved job — without re-entering the company or role.

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"13px","lineColor":"#64748B","edgeLabelBackground":"#F1F5F9","primaryTextColor":"#0F172A","secondaryTextColor":"#0F172A","tertiaryTextColor":"#0F172A","textColor":"#0F172A","clusterBkg":"#F8FAFC","clusterBorder":"#94A3B8","titleColor":"#0F172A"},"flowchart":{"htmlLabels":true,"useMaxWidth":true,"nodeSpacing":22,"rankSpacing":34,"padding":14,"diagramPadding":16,"curve":"basis"}}}%%
flowchart LR
    subgraph Tracker["1 · Job Tracker (owner-scoped)"]
        J_Save("📝 POST /api/applications<br/>Company + role required<br/>Optional fields · SAVED"):::input
        J_DB[("💾 job_applications<br/>Owner from session<br/>Idx: user, createdAt, id")]:::store
        J_List("📋 GET /api/applications<br/>Keyset cursor · max 100<br/>Cache-Control: no-store"):::ok
        J_Save -->|"Session · Origin<br/>Zod .strict()"| J_DB
        J_DB -->|"Owner filter"| J_List
    end

    subgraph Research["2 · AI Company Research (3 runs / company)"]
        C_Tx("🔒 Reserve slot (1 DB tx)<br/>UNIQUE (user, company)<br/>reserved + succeeded < 3<br/>+ Run + Outbox<br/>(replay → 200)"):::api
        C_409("⛔ 409 Conflict<br/>RESEARCH_ALLOWANCE_EXHAUSTED<br/>COMPANY_IDENTITY_UNRESOLVED<br/>IDEMPOTENCY_CONFLICT"):::fail
        C_Work("🔄 Outbox → BullMQ → Worker<br/>Public terms only (no notes)<br/>Tavily → Exa → Serper<br/>GPT-OSS → Gemini → Gemma"):::proc
        C_Ok("✅ SUCCEEDED (1 DB tx)<br/>≥1 cited section · valid IDs<br/>Save report · count run<br/>Kept if app deleted"):::ok
        C_Fail("↩ FAILED (1 DB tx)<br/>NO_SOURCES · INVALID_REPORT<br/>PROVIDERS_UNAVAILABLE<br/>PROCESSING_FAILED<br/>Release reserved slot"):::fail
    end

    J_List -.->|"Any status · Idemp-Key<br/>POST .../research-runs"| C_Tx
    C_Tx -->|"Full / unlinked<br/>or conflict"| C_409
    C_Tx -->|"202 + Location<br/>(new run only)"| C_Work
    C_Work -->|"Citations<br/>verified"| C_Ok
    C_Work -->|"Terminal<br/>failure"| C_Fail

    classDef input fill:#DBEAFE,stroke:#2563EB,color:#0F172A,stroke-width:1.5px;
    classDef api fill:#EDE9FE,stroke:#7C3AED,color:#1E1B4B,stroke-width:1.5px;
    classDef store fill:#CCFBF1,stroke:#0D9488,color:#042F2E,stroke-width:1.5px;
    classDef proc fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.5px;
    classDef ok fill:#DCFCE7,stroke:#16A34A,color:#14532D,stroke-width:1.5px;
    classDef fail fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D,stroke-width:1.5px;
    style Tracker fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
    style Research fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
```

| Feature | What you get |
| :--- | :--- |
| **Application management** | Save, view, edit, and delete your job applications. *(First milestone: sign in, save applications, and browse your own list.)* |
| **Search, filters & sorting** | Quickly find jobs by company or role, filter by status or date, and sort the list how you like. |
| **Interviews & overview** | Track your current interview round and upcoming interview date, plus status totals, trends, and recent applications. |
| **AI company research** *(3 runs/company)* | Start cited research straight from any saved application (at any status) without re-entering details. Applications at the same company share the 3-run limit. |
| **Company overview** | What the company does, its industry, and its main products or services. |
| **Culture & employee reviews** | What employees report about work-life balance, environment, and mixed viewpoints. |
| **Salary insights** | Estimated pay by role, experience, and location when reliable sources support it. |
| **Interview insights** | Common interview rounds and what past candidates experienced. |
| **Recent updates** | Relevant news, hiring trends, and layoffs backed by recent sources. |
| **Research summary** | Short takeaways with source links and publication dates when available. |

When reliable sources aren’t available for a research section, Compass says there isn’t enough evidence instead of making things up.

#### Application Statuses

![Saved](https://img.shields.io/badge/Saved-57534E?style=flat)
![Applied](https://img.shields.io/badge/Applied-1D4ED8?style=flat)
![Assessment](https://img.shields.io/badge/Assessment-B45309?style=flat)
![Interview](https://img.shields.io/badge/Interview-C2410C?style=flat)
![Offer Received](https://img.shields.io/badge/Offer%20Received-15803D?style=flat)
![Rejected](https://img.shields.io/badge/Rejected-B91C1C?style=flat)
![On Hold](https://img.shields.io/badge/On%20Hold-6D28D9?style=flat)
![No Response](https://img.shields.io/badge/No%20Response-475569?style=flat)
![Withdrawn](https://img.shields.io/badge/Withdrawn-334155?style=flat)

#### Application Record Fields

- **Required:** Company name, Job title (role)
- **Optional:** Job description, Job posting URL, Expected salary, Job type, Application date, Status *(defaults to Saved)*, Current interview round, Next interview date, Personal notes

Only the company name and job title are required to save an application. You can fill in the rest anytime.

Designs: [Job Tracker Save & List](docs/feature-designs/job-tracker-save-list.md) · [AI Company Research](docs/feature-designs/company-research.md)  
Contracts: [Applications API](docs/api/job-applications.openapi.json) · [Company Research API](docs/api/company-research.openapi.json)

---

### 03 / Career Community & Voice Rooms *(later release)*

Signed-in users will be able to create and join live audio rooms to share experiences, talk through interviews, and learn from peers. Host controls are checked on the server and enforced by LiveKit — not just hidden on screen.

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"13px","lineColor":"#64748B","edgeLabelBackground":"#F1F5F9","primaryTextColor":"#0F172A","secondaryTextColor":"#0F172A","tertiaryTextColor":"#0F172A","textColor":"#0F172A","clusterBkg":"#F8FAFC","clusterBorder":"#94A3B8","titleColor":"#0F172A"},"flowchart":{"htmlLabels":true,"useMaxWidth":true,"nodeSpacing":26,"rankSpacing":44,"padding":14,"diagramPadding":16,"curve":"basis"}}}%%
flowchart LR
    subgraph Voice["Later release · Voice rooms (no audio recording)"]
        subgraph Audio["Audio path — any authenticated member (teal)"]
            V_Mem("👤 Member browser<br/>Discover open rooms<br/>GET /api/voice/rooms"):::input
            V_Join("🔑 POST .../join<br/>Check session + OPEN<br/>Room-scoped opaque ID"):::api
            V_Room("🎧 LiveKit Cloud room<br/>WebRTC audio · presence<br/>Host stays room owner"):::later
        end

        subgraph Mod["Moderation path — host only (amber)"]
            V_Host("👑 Host browser<br/>Mute · remove · close<br/>Idempotent room create"):::input
            V_Auth("🔒 Backend authz<br/>Session + hostUserId<br/>+ member in room"):::api
            V_Deny("⛔ 403 / 404 / 409<br/>Not host · absent<br/>or room not open"):::fail
            V_Admin("🤖 LiveKit server API<br/>Mute active mic tracks<br/>Disconnect · close room"):::ext
        end
    end

    V_Mem <-->|"1. Short-lived grant<br/>(audio only)"| V_Join
    V_Mem ==>|"2. WebRTC audio<br/>wss:// grant"| V_Room
    V_Host -->|"POST /mute · /close<br/>DELETE /participants"| V_Auth
    V_Auth -->|"Denied"| V_Deny
    V_Auth -->|"Authorized"| V_Admin
    V_Admin -.->|"Enforce + revoke<br/>disconnected token"| V_Room

    classDef input fill:#DBEAFE,stroke:#2563EB,color:#0F172A,stroke-width:1.5px;
    classDef api fill:#EDE9FE,stroke:#7C3AED,color:#1E1B4B,stroke-width:1.5px;
    classDef fail fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D,stroke-width:1.5px;
    classDef ext fill:#FEF3C7,stroke:#D97706,color:#451A03,stroke-width:1.5px;
    classDef later fill:#F1F5F9,stroke:#64748B,color:#1E293B,stroke-width:1.5px,stroke-dasharray:5 4;
    style Voice fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
    style Audio fill:#F0FDFA,stroke:#0D9488,stroke-width:1.4px,color:#042F2E
    style Mod fill:#FFFBEB,stroke:#D97706,stroke-width:1.4px,color:#451A03
    linkStyle 1 stroke:#0D9488,stroke-width:2.5px
    linkStyle 3 stroke:#DC2626,stroke-width:1.8px
    linkStyle 4 stroke:#D97706,stroke-width:2px
    linkStyle 5 stroke:#D97706,stroke-width:2px,stroke-dasharray:5 4
```

*Teal solid line:* live audio connects straight to LiveKit using a short-lived pass issued after you join (no host controls included). *Amber lines:* host actions are checked by the backend first, then sent to LiveKit to mute, disconnect, or close the room. Closing stops new users from joining while cleanup finishes; removing someone disconnects them right away, though they can request to join again later if the room is still open.

| Capability | Participant | Host |
| :--- | :---: | :---: |
| Discover and join open rooms, see who is inside | ✓ | ✓ |
| Speak, mute your own mic, and leave the room | ✓ | ✓ |
| Mute another person, remove someone, or close the room | — | ✓ |

Design: [Voice Rooms](docs/feature-designs/voice-rooms.md) · Contract: [Voice Rooms API](docs/api/voice-rooms.openapi.json)

---

### Shared / Accounts & Profile

- Email and password sign-up and sign-in (already built in the backend), plus planned Google sign-in with explicit account linking.
- Password reset via a single-use email link that sets the new password and signs out older sessions.
- Profile page showing your name and email, where you can update your first and last name.
- Permanent account deletion after confirmation and a recent sign-in, removing your saved applications, resumes, and queued tasks.

Design: [Accounts & Profile](docs/feature-designs/accounts-and-profile.md) · Contract: [Accounts API](docs/api/accounts.openapi.json)

---

## Architecture

Compass is designed as a **modular monolith** in a single monorepo: one React app, one Express API, and separate background workers for slower AI tasks. That keeps everyday browsing and job tracking fast even if an AI provider slows down or goes offline. The diagram below shows the target architecture *(dashed lines mark the later voice release)*.

### System overview

```mermaid
%%{init: {"theme":"base","themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"13px","lineColor":"#64748B","edgeLabelBackground":"#F1F5F9","primaryTextColor":"#0F172A","secondaryTextColor":"#0F172A","tertiaryTextColor":"#0F172A","textColor":"#0F172A","clusterBkg":"#F8FAFC","clusterBorder":"#94A3B8","titleColor":"#0F172A"},"flowchart":{"htmlLabels":true,"useMaxWidth":true,"nodeSpacing":22,"rankSpacing":34,"padding":14,"diagramPadding":16,"curve":"basis"}}}%%
flowchart LR
    S_UI("🌐 React 19 SPA (Vercel)<br/>TanStack Query · Zustand<br/>Same-origin /api rewrite"):::input
    S_API("⚡ Express 5 API (Render)<br/>Cookies · Origin/CSRF · Zod<br/>Owner-scoped · /health"):::api

    subgraph Data["PostgreSQL (Neon)"]
        S_DB[("💾 Core tables (Prisma 7)<br/>Users · sessions · apps<br/>Quotas · reports · scans")]:::store
        S_Out[("📨 JobOutboxMessage<br/>Same DB tx as job<br/>Lease · claim · retries")]:::store
    end

    S_Redis[("💾 Redis (rate limits)<br/>Auth & AI limits<br/>Separate from queue")]:::store
    S_Id("🔒 Google OIDC & Email<br/>State · nonce · PKCE<br/>Async password reset"):::ext
    S_LK("🎧 LiveKit Cloud<br/>Later release · WebRTC<br/>Audio + room admin API"):::later

    subgraph Async["AI job pipeline (separate worker host)"]
        S_Disp("🔄 Outbox dispatcher<br/>Claim due row + lease<br/>Outbox ID as jobId"):::proc
        S_Q[("💾 BullMQ (Redis)<br/>noeviction · AOF<br/>Job IDs only (no PII)")]:::store
        S_Work("🔄 AI workers<br/>Bounded concurrency<br/>Idempotent · reconcile"):::proc
        S_Disp -->|"Enqueue ID"| S_Q
        S_Q -->|"Retry · backoff"| S_Work
    end

    subgraph Ext["External AI & search APIs"]
        S_Search("🔍 Public web search<br/>Tavily → Exa → Serper<br/>Company & role only"):::ext
        S_LLM("🤖 LLM inference<br/>GPT-OSS · Qwen* · Gemini†<br/>Gemma 4 26B fallback"):::ext
    end

    S_UI <-->|"HTTPS /api<br/>202 + poll"| S_API
    S_API <-->|"Prisma · CRUD<br/>& status poll"| S_DB
    S_API -->|"Same tx:<br/>job + outbox"| S_Out
    S_API -->|"Limits"| S_Redis
    S_API -->|"OIDC · reset"| S_Id
    S_Out <-->|"Claim · mark"| S_Disp
    S_Work -->|"Write once or<br/>release slot (tx)"| S_DB
    S_Work <-->|"Research<br/>sources"| S_Search
    S_Work -->|"Resume &<br/>report LLM"| S_LLM
    S_API -.->|"Room admin"| S_LK
    S_UI -.->|"WebRTC audio"| S_LK

    classDef input fill:#DBEAFE,stroke:#2563EB,color:#0F172A,stroke-width:1.5px;
    classDef api fill:#EDE9FE,stroke:#7C3AED,color:#1E1B4B,stroke-width:1.5px;
    classDef store fill:#CCFBF1,stroke:#0D9488,color:#042F2E,stroke-width:1.5px;
    classDef proc fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.5px;
    classDef ext fill:#FEF3C7,stroke:#D97706,color:#451A03,stroke-width:1.5px;
    classDef later fill:#F1F5F9,stroke:#64748B,color:#1E293B,stroke-width:1.5px,stroke-dasharray:5 4;
    style Data fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
    style Async fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
    style Ext fill:#F8FAFC,stroke:#94A3B8,stroke-width:1.5px,color:#0F172A
```

- **Separate Redis setups:** The background job queue needs persistent Redis that never drops jobs when memory fills up. Any temporary cache that clears old items should live on a separate Redis instance.
- **AI fallback order:** `*Qwen 3.8 27B` is a preview fallback for AI Resume Analyzer (`GPT-OSS 120B → Qwen 3.8 27B → Gemma 4 26B`). `†Gemini 3.8 Flash` free tier is used **only** for public Company Research (`GPT-OSS 120B → Gemini 3.8 Flash → Gemma 4 26B`) — never for resumes.
- **LiveKit voice *(later release)*:** The API creates short-lived room passes for the browser and calls LiveKit directly for host actions. Live audio streams directly between users and LiveKit.

### Engineering highlights

- **Security & privacy.** Passwords hashed with Argon2id (with planned secret peppering), revocable cookie sessions, origin/CSRF protection, strict per-user access checks, rate limits, PDF validation, minimal personal data saved, and checked AI outputs.
- **Reliability & scale.** A transactional outbox keeps background jobs reliable, duplicate retries never save twice, company research uses safe 3-run limits, lists use indexed pagination, and Job Tracker keeps working even during AI outages.
- **Monitoring & logs.** Planned structured logs with Pino, error and performance tracing with Sentry (with sensitive data stripped out), and uptime checks with UptimeRobot.
- **Testing & delivery.** Planned tests with Vitest, React Testing Library, SuperTest, Playwright, and k6, plus Docker Compose, GitHub Actions checks, and OpenAPI security reviews with 42Crunch.

---

## Getting Started

**Prerequisites:** **Node.js 24 LTS**, Git, the pnpm version pinned in [`package.json`](package.json), and a development PostgreSQL database. Redis and Docker Compose are planned for later milestones. [Node.js release schedule](https://nodejs.org/en/about/previous-releases)

Run these commands from the repository root using Git Bash (or another POSIX-compatible shell):

```bash
# 1. Install workspace dependencies from the lockfile
pnpm install --frozen-lockfile

# 2. Create server/.env from the template
cp server/.env.example server/.env

# 3. Apply checked-in migrations and generate the Prisma client
pnpm --filter @compass/server exec prisma migrate deploy
pnpm --filter @compass/server exec prisma generate
```

In `server/.env` (from [`server/.env.example`](server/.env.example)), set `DATABASE_URL` for runtime access and `DIRECT_URL` for migrations. Set `APP_ORIGIN` if the frontend origin differs from `http://localhost:5173` (no trailing slash).

```bash
# 4. Start Express and Vite in two terminals from the repository root
pnpm --filter @compass/server dev
pnpm --filter client dev
```

Open the client at Vite’s reported URL. With the default port, the API liveness check is `http://localhost:3000/health`.

The current frontend shows a starter screen. Connecting it to the API through a local proxy and building the full sign-in-to-job-tracker flow comes next in the [save-and-list milestone](docs/feature-designs/job-tracker-save-list.md). Never commit passwords, API keys, database URLs, or real resumes — use sample test data only.

---

## Documentation

| Document | Contents |
| :--- | :--- |
| [Engineering Design](docs/engineering-design.md) | Overall system design, security, reliability, testing, and deployment checks |
| **Feature Designs** | [Accounts & Profile](docs/feature-designs/accounts-and-profile.md) · [Job Tracker Save & List](docs/feature-designs/job-tracker-save-list.md) · [Company Research](docs/feature-designs/company-research.md) · [Resume Analyzer](docs/feature-designs/resume-analyzer.md) · [Voice Rooms](docs/feature-designs/voice-rooms.md) |
| **ER Diagrams** | [Current Schema](docs/erd/current-schema.md) · [Job Tracker & Research](docs/erd/job-tracker-and-company-research.md) · [Resume Analyzer](docs/erd/resume-analyzer.md) · [Voice Community](docs/erd/voice-community.md) · [Background Jobs](docs/erd/background-jobs.md) |
| [AI Provider Notes](docs/ai-providers.md) | Planned AI and search providers, free-tier limits, and privacy notes |
| **OpenAPI 3.1.1 Contracts** | [Accounts](docs/api/accounts.openapi.json) · [Applications](docs/api/job-applications.openapi.json) · [Company Research](docs/api/company-research.openapi.json) · [Resume Scans](docs/api/resume-scans.openapi.json) · [Voice Rooms](docs/api/voice-rooms.openapi.json) |

---

## License & Attribution

Compass is open-source under the [MIT License](LICENSE). You are free to use, modify, and distribute it in accordance with the license terms. If you build on Compass, please consider crediting the author and linking back to the repository.

- **Author:** Yash RK Mishra
- **Repository:** [YashMishra0101/compass-ai-powered-career-platform](https://github.com/YashMishra0101/compass-ai-powered-career-platform)

---

<div align="center">

**Compass** — Prepare with clarity. Track with confidence. Connect with purpose.

[Back to top](#compass)

</div>
