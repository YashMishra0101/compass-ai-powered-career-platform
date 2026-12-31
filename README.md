<div align="center">

# Compass

**An AI-powered career workspace for job seekers — scan resumes with AI, track job applications, and research companies with cited sources.**

![Status: In Development](https://img.shields.io/badge/Status-In%20Development-D97706?style=flat-square)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563EB?style=flat-square)](LICENSE)
[![Docs: Feature Designs](https://img.shields.io/badge/Docs-Feature%20Designs-0F766E?style=flat-square)](docs/feature-designs/README.md)

[Tech Stack](#tech-stack) · [Features](#features) · [Architecture](#architecture) · [Getting Started](#getting-started) · [Documentation](#documentation) · [License](#license--attribution)

</div>

---

Compass helps job seekers stay organized from their first saved job to the final offer. I’m building it as my main full-stack portfolio project while targeting software developer roles.

It combines **AI PDF resume scanning**, a job application tracker with **cited AI company research**, and planned **real-time voice rooms** where job seekers can connect and prepare for interviews.

Right now, the repository includes the starter frontend and backend, database setup and migrations, email sign-up and sign-in, and a development-only route for saving applications. The authenticated Job Tracker save-and-list flow is the next implementation milestone. The remaining features and AI workers are planned.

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
| **AI & search** | Resume: GPT-OSS 120B (Groq), Qwen 3.8 27B (Preview), Gemma 4 26B (Cloudflare). Research: Tavily → Exa → Serper; GPT-OSS 120B, Gemini 3.8 Flash, Gemma 4 26B. |
| **Testing** | Vitest, React Testing Library, SuperTest, Playwright, Grafana k6 |
| **DevOps & hosting** | pnpm, ESLint, Prettier, Docker, Docker Compose, GitHub Actions, Vercel (UI), Render (API), Neon (DB), Pino, Sentry, UptimeRobot |
| **Voice *(later)*** | LiveKit Cloud & WebRTC |

The AI and search setup is planned around free tiers where the limits and privacy terms fit. The planned Gemini free-tier fallback is limited to selected public company-research material. Groq lists Qwen as a preview model, and final hosting choices and account limits still need confirmation before launch. See [`docs/ai-providers.md`](docs/ai-providers.md).

---

## Features

These features describe the planned Compass experience from start to finish.

### 01 / AI Resume Analyzer

Upload a PDF resume and get clear, AI-powered feedback — with or without a target job description.

```mermaid
%%{init: {"theme":"base","htmlLabels":false,"themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"17px","lineColor":"#7185A3","textColor":"#142640","primaryTextColor":"#142640"},"flowchart":{"htmlLabels":false,"useMaxWidth":true,"nodeSpacing":18,"rankSpacing":24,"padding":8,"diagramPadding":7,"curve":"linear","subGraphTitleMargin":{"top":5,"bottom":9}}}}%%
flowchart TB
    upload("📄 Upload PDF"):::input --> check("🔒 Validate upload"):::api
    check --> queued("📬 Queue scan"):::proc
    check --> reject("⛔ Reject upload"):::fail
    queued --> analyze("⚙️ Analyze resume"):::proc
    analyze --> result("✅ Private feedback"):::ok
    analyze --> failed("⚠️ Scan failed"):::fail

    classDef input fill:#DBEAFE,stroke:#4070B4,color:#112B52,stroke-width:1.5px;
    classDef api fill:#EDE9FE,stroke:#7752B1,color:#30205A,stroke-width:1.5px;
    classDef proc fill:#DDF4FE,stroke:#27799A,color:#0C3D56,stroke-width:1.5px;
    classDef ok fill:#DCFCE7,stroke:#3A8658,color:#173E29,stroke-width:1.5px;
    classDef fail fill:#FFE4E6,stroke:#B15462,color:#57232B,stroke-width:1.5px;
```

| Output | Details |
| :--- | :--- |
| **Extracted profile** | Pulls out your education, skills, work experience, internships, projects, certifications, and achievements. Personal contact details (like email and phone number) are left out of the saved profile for privacy. |
| **Job match check** *(optional)* | When you paste a job description, you get a `Strong`, `Partial`, or `Weak` match rating, matching strengths, missing keywords, and key gaps for that role. If you skip it, this section stays empty. |
| **Strengths & improvements** | Highlights what already stands out on your resume, along with practical suggestions to make it stronger. |
| **15 smart search queries (Google Dorks)** | Generates 8 job search, 4 interview prep, and 3 interview experience queries using Google search shortcuts like `site:`, `"exact phrase"`, and `after:` — ready to copy and run yourself. |
| **Saved scan history** | Every scan is saved as its own entry with a date and time, so running a new scan never overwrites older results. |

Design: [Resume Analyzer](docs/feature-designs/resume-analyzer.md) · Contract: [Resume Scans API](docs/api/resume-scans.openapi.json) · Models: [AI Provider Notes](docs/ai-providers.md)

---

### 02 / Job Tracker & AI Company Research

Keep every job application in one private workspace and run AI company research straight from a saved job — without re-entering the company or role.

```mermaid
%%{init: {"theme":"base","htmlLabels":false,"themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"17px","lineColor":"#7185A3","textColor":"#142640","primaryTextColor":"#142640"},"flowchart":{"htmlLabels":false,"useMaxWidth":true,"nodeSpacing":18,"rankSpacing":24,"padding":8,"diagramPadding":7,"curve":"linear","subGraphTitleMargin":{"top":5,"bottom":9}}}}%%
flowchart TB
    save("📝 Save application"):::input --> list("🔒 My applications"):::store
    list -.-> research("🔎 Start research"):::api
    research --> quota("🎟️ Reserve a slot"):::proc
    quota --> worker("⚙️ Search & cite"):::proc
    worker --> report("✅ Save report"):::ok
    worker --> release("↩️ Release slot"):::fail

    classDef input fill:#DBEAFE,stroke:#4070B4,color:#112B52,stroke-width:1.5px;
    classDef api fill:#EDE9FE,stroke:#7752B1,color:#30205A,stroke-width:1.5px;
    classDef store fill:#CCFBF1,stroke:#16847A,color:#133D36,stroke-width:1.5px;
    classDef proc fill:#DDF4FE,stroke:#27799A,color:#0C3D56,stroke-width:1.5px;
    classDef ok fill:#DCFCE7,stroke:#3A8658,color:#173E29,stroke-width:1.5px;
    classDef fail fill:#FFE4E6,stroke:#B15462,color:#57232B,stroke-width:1.5px;
```

| Job Tracker capability | Scope |
| :--- | :--- |
| **Application management** | Save, view, edit, and delete your job applications. *(First milestone: sign in, save applications, and browse your own list.)* |
| **Search, filters & sorting** | Quickly find jobs by company or role, filter by status or date, and sort the list how you like. |
| **Interviews & overview** | Track your current interview round and upcoming interview date, plus status totals, trends, and recent applications. |

<details>
<summary><strong>Application record fields</strong></summary>

| Required | Optional |
| :--- | :--- |
| Company name | Job description, job posting URL |
| Job title / role | Expected salary, job type |
| | Application date, current application status (defaults to `Saved`) |
| | Current interview round, next interview date, personal notes |

Only the company name and job title are required to save an application. You can fill in the rest anytime.

</details>

#### Application Statuses

Saved · Applied · Assessment · Interview · Offer Received · Rejected · On Hold · No Response · Withdrawn

#### AI Company Research report areas

| Section | Intended output |
| :--- | :--- |
| **Company overview** | What the company does, its industry, and its main products or services |
| **Culture & employee reviews** | What employees report about work-life balance, environment, and mixed viewpoints |
| **Salary insights** | Estimated pay by role, experience, and location when reliable sources support it |
| **Interview insights** | Common interview rounds and what past candidates experienced |
| **Recent updates** | Relevant news, hiring trends, and layoffs backed by recent sources |
| **Research summary** | Short takeaways with source links and publication dates when available |

When reliable sources aren’t available for a section, Compass says there isn’t enough evidence instead of making things up.

Designs: [Job Tracker Save & List](docs/feature-designs/job-tracker-save-list.md) · [AI Company Research](docs/feature-designs/company-research.md)  
Contracts: [Applications API](docs/api/job-applications.openapi.json) · [Company Research API](docs/api/company-research.openapi.json)

---

### 03 / Career Community & Voice Rooms *(later release)*

Signed-in users will be able to create and join live audio rooms to share experiences, talk through interviews, and learn from peers. Host controls are checked on the server and enforced by LiveKit — not just hidden on screen.

```mermaid
%%{init: {"theme":"base","htmlLabels":false,"themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"17px","lineColor":"#7185A3","textColor":"#142640","primaryTextColor":"#142640"},"flowchart":{"htmlLabels":false,"useMaxWidth":true,"nodeSpacing":18,"rankSpacing":24,"padding":8,"diagramPadding":7,"curve":"linear","subGraphTitleMargin":{"top":5,"bottom":9}}}}%%
flowchart LR
    join("🎧 Join room"):::input --> grant("🔑 Room grant"):::api
    host("🛡️ Host action"):::input --> auth("🔒 Check host"):::api
    grant --> room("🎙️ LiveKit"):::later
    auth --> room
    linkStyle 0,2 stroke:#168C81,stroke-width:2px
    linkStyle 1,3 stroke:#A87726,stroke-width:2px

    classDef input fill:#DBEAFE,stroke:#4070B4,color:#112B52,stroke-width:1.5px;
    classDef api fill:#EDE9FE,stroke:#7752B1,color:#30205A,stroke-width:1.5px;
    classDef later fill:#F1ECFE,stroke:#8269AC,color:#392758,stroke-width:1.5px;
```

The teal path shows a member obtaining a short-lived room grant and connecting to LiveKit for WebRTC audio. The amber path shows Express authorizing host actions before calling LiveKit. Closing stops new grants. A disconnected participant can request a fresh grant while the room remains open and normal access checks pass.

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
%%{init: {"theme":"base","htmlLabels":false,"themeVariables":{"fontFamily":"Arial, sans-serif","fontSize":"17px","lineColor":"#7185A3","textColor":"#142640","primaryTextColor":"#142640"},"flowchart":{"htmlLabels":false,"useMaxWidth":true,"nodeSpacing":18,"rankSpacing":24,"padding":8,"diagramPadding":7,"curve":"linear","subGraphTitleMargin":{"top":5,"bottom":9}}}}%%
flowchart TB
    subgraph Web["Web application"]
        direction LR
        ui("🌐 React"):::input --> api("⚡ Express"):::api
        api -.-> voice("🎧 LiveKit"):::later
    end
    subgraph Data["PostgreSQL"]
        direction LR
        db[("💾 App & job data")]:::store
        out[("📨 Outbox")]:::store
    end
    subgraph Jobs["Background processing"]
        direction LR
        queue("📬 BullMQ"):::proc --> worker("⚙️ AI workers"):::proc
    end
    Web --> Data --> Jobs
    Jobs --> vendors("🔌 Search & models"):::ext
    style Web fill:#F1F5FD,stroke:#7089AC,color:#182B48
    style Data fill:#ECF5FA,stroke:#7089AC,color:#182B48
    style Jobs fill:#F1F5FD,stroke:#7089AC,color:#182B48

    classDef input fill:#DBEAFE,stroke:#4070B4,color:#112B52,stroke-width:1.5px;
    classDef api fill:#EDE9FE,stroke:#7752B1,color:#30205A,stroke-width:1.5px;
    classDef store fill:#CCFBF1,stroke:#16847A,color:#133D36,stroke-width:1.5px;
    classDef proc fill:#DDF4FE,stroke:#27799A,color:#0C3D56,stroke-width:1.5px;
    classDef ext fill:#FEF3C7,stroke:#AD7A24,color:#4D340A,stroke-width:1.5px;
    classDef later fill:#F1ECFE,stroke:#8269AC,color:#392758,stroke-width:1.5px;
```

- **AI jobs.** Express commits the job and its outbox entry in one PostgreSQL transaction and returns a status URL. The dispatcher enqueues the job ID in BullMQ. Workers retry transient failures and save results to PostgreSQL. The owner checks progress through Express. See the [outbox design](docs/erd/background-jobs.md).
- **Separate Redis setups.** BullMQ uses persistent Redis with `noeviction`. If Redis reaches its memory limit, enqueue attempts can fail and the outbox can retry. Keep caches that need eviction on a separate instance.
- **AI fallback order:** `Qwen 3.8 27B` is a proposed preview fallback for AI Resume Analyzer (`GPT-OSS 120B → Qwen 3.8 27B → Gemma 4 26B`). The planned `Gemini 3.8 Flash` free-tier fallback receives **only** selected public Company Research material (`GPT-OSS 120B → Gemini 3.8 Flash → Gemma 4 26B`).
- **LiveKit voice *(later release)*:** The API creates short-lived room passes for the browser and calls LiveKit directly for host actions. Live audio streams directly between users and LiveKit.

### Engineering highlights

- **Security & privacy.** Passwords hashed with Argon2id (with planned secret peppering), revocable cookie sessions, origin/CSRF protection, strict per-user access checks, rate limits, PDF validation, minimal personal data saved, and checked AI outputs.
- **Reliability & scale.** A transactional outbox keeps background jobs reliable, duplicate retries never save twice, company research uses safe 3-run limits, lists use indexed pagination, and Job Tracker keeps working even during AI outages.
- **Monitoring & logs.** Planned structured logs with Pino, error and performance tracing with Sentry (with sensitive data stripped out), and uptime checks with UptimeRobot.
- **Testing & delivery.** Planned tests with Vitest, React Testing Library, SuperTest, Playwright, and k6, plus Docker Compose, GitHub Actions checks, and OpenAPI security reviews with 42Crunch.

---

## Getting Started

**Prerequisites:** **Node.js 24 LTS**, Git, the pnpm version pinned in [`package.json`](package.json), and a development PostgreSQL database. Redis and Docker Compose are planned for later milestones. [Node.js release schedule](https://nodejs.org/en/about/previous-releases)

From the repository root, use Git Bash or another POSIX-compatible shell. Install dependencies from the lockfile and create the environment file if it is missing.

```bash
# 1. Install workspace dependencies from the lockfile
pnpm install --frozen-lockfile

if [ ! -f server/.env ]; then
  cp server/.env.example server/.env
fi
```

In `server/.env` (from [`server/.env.example`](server/.env.example)), set `DATABASE_URL` for runtime access and `DIRECT_URL` for migrations. Set `APP_ORIGIN` to the exact frontend origin if it differs from `http://localhost:5173`. Omit a trailing slash.

Once the database URLs are set, apply the checked-in migrations to your development database and generate the Prisma client.

```bash
pnpm --filter @compass/server exec prisma migrate deploy
pnpm --filter @compass/server exec prisma generate
```

Start Express and Vite in separate terminals from the repository root.

```bash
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
| [Feature Designs](docs/feature-designs/README.md) | How each feature is planned to work and in what order to review them |
| [ER Diagrams](docs/erd/README.md) | Current database tables and the proposed tables for upcoming features |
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
