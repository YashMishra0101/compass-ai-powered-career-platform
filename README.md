<div align="center">

# Compass

_Compass helps you navigate your career journey with clarity and confidence._

**AI Resume Analyzer · Job Application Tracker & AI Company Research · Real-Time Voice Community**

![Status: In Development](https://img.shields.io/badge/Status-In%20Development-E2A03F?style=flat-square)

[Overview](#overview) · [Tech Stack](#tech-stack-hosting--observability) · [Features](#features) · [Architecture](#architecture) · [Getting Started](#getting-started) · [Roadmap](#roadmap)

</div>

## Overview

**Compass** is a full-stack, AI-powered career management platform that combines resume analysis, job application tracking, company research, career analytics, and real-time voice communities into a single workspace.

It is not a job discovery, job listing, or recruitment platform. Instead, Compass focuses on helping users manage their job search, make informed career decisions, and connect with peers.

### Core Modules

- AI Resume Analyzer
- Job Application Tracker & AI Company Research
- Career Community & Real-Time Voice Rooms

## Tech Stack, Hosting & Observability

<div align="center">

<!-- Frontend & Validation -->

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-222222?style=for-the-badge&logo=pnpm&logoColor=F69220)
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

| Layer                              | Technologies                 | Purpose                                               |
| :--------------------------------- | :--------------------------- | :---------------------------------------------------- |
| **Frontend**                       | React, TypeScript, Vite      | Responsive, component-based web application           |
| **UI & Styling**                   | Tailwind CSS, shadcn/ui      | Consistent styling and reusable UI components         |
| **State Management**               | Zustand                      | Client-side state management                          |
| **Server State**                   | TanStack Query               | Data fetching, caching and mutations                  |
| **Validation**                     | Zod                          | Runtime schema validation                             |
| **Backend**                        | Node.js, Express, TypeScript | REST APIs, authentication and business logic          |
| **ORM**                            | Prisma 7                     | Type-safe database access and migrations              |
| **Database**                       | PostgreSQL, Neon             | Relational data storage and managed database hosting  |
| **Caching**                        | Redis                        | Planned rate limiting and short-lived caching         |
| **Package Management**             | pnpm                         | Dependency and package management                     |
| **Testing**                        | Vitest, Supertest            | Unit, frontend and API integration testing            |
| **Containerization**               | Docker                       | Reproducible and consistent application environments  |
| **CI/CD**                          | GitHub Actions               | Automated testing and deployment workflows            |
| **Frontend Hosting**               | Vercel                       | Web application deployment                            |
| **Backend Hosting**                | Render                       | Backend API hosting                                   |
| **Error & Performance Monitoring** | Sentry                       | Error tracking and performance monitoring             |
| **Uptime Monitoring**              | UptimeRobot                  | Service availability monitoring through health checks |

## Features

### 01 / AI Resume Analyzer

Upload a PDF resume and receive structured, actionable feedback, with or without a target job description.

- **Resume extraction:** Extract available personal and professional information, including education, skills, experience, internships, projects, certifications, and achievements.
- **Resume analysis:** Identify strong points, weak points, and relevant improvement suggestions grounded in credible guidance.
- **Optional job description comparison:** Compare the resume with a supplied job description and provide role-specific strengths, gaps, and recommendations.
- **Google job-search queries:** Generate relevant search queries from the user's skills and experience; users can view and copy them to perform their own searches.
- **Scan history:** Store every scan separately with its timestamp, extracted information, and complete feedback. New scans never overwrite previous results.

#### Resume Analysis Workflow

```mermaid
%%{init: {
    "theme": "base",
    "flowchart": {
        "htmlLabels": true,
        "nodeSpacing": 18,
        "rankSpacing": 22,
        "padding": 8,
        "curve": "basis"
    },
    "themeVariables": {
        "fontSize": "12px",
        "fontFamily": "Arial, sans-serif",
        "lineColor": "#94A3B8",
        "primaryTextColor": "#1E293B"
    }
}}%%
flowchart TD
    A([Authenticated User])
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
    N["Generate Google<br/>Job Search Queries"]
    O["Save New Scan Result"]
    P["Display Complete Analysis"]
    Q["View and Copy<br/>Search Queries"]
    R[("Resume Scan History")]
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

> Each scan is saved independently. AI must not fabricate

> qualifications or generate numerical resume scores.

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

The dashboard aggregates eight application statuses. AI Company Research is available after saving an application, regardless of its status. Arrows show typical, not mandatory, transitions.

```mermaid
%%{init: {"theme":"base","flowchart":{"htmlLabels":true,"nodeSpacing":18,"rankSpacing":30,"padding":10,"curve":"basis"},"themeVariables":{"fontSize":"12px","fontFamily":"Arial, sans-serif","lineColor":"#94A3B8","primaryTextColor":"#1E293B"}}}%%
flowchart LR
    J[Job Application] --> S[Saved]
    S --> AI["AI Company<br/>Research"]
    AI --> INFO["Company Info<br/>& Insights"]
    S --> A[Applied]
    A --> T[Assessment]
    A --> I[Interview]
    T --> I
    I --> O[Offer Received]
    A -.-> N[No Response]
    I -.-> R[Rejected]
    T -.-> R
    A -.-> W[Withdrawn]
    I -.-> W
    classDef research fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E,stroke-width:1.5px
    class AI,INFO research
    classDef status fill:#F1F5F9,stroke:#94A3B8,color:#1E293B;
    classDef success fill:#DCFCE7,stroke:#16A34A,color:#14532D;
    classDef exit fill:#FEE2E2,stroke:#DC2626,color:#991B1B;
    class J,S,A,T,I status;
    class O success;
    class N,R,W exit;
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

Each application allows up to **three research runs** (one initial run and two rescans). Results are saved separately, never overwritten, and available in research history.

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
%%{init: {
    "theme": "base",
    "flowchart": {
        "htmlLabels": true,
        "nodeSpacing": 18,
        "rankSpacing": 22,
        "padding": 8,
        "curve": "basis"
    },
    "themeVariables": {
        "fontSize": "12px",
        "fontFamily": "Arial, sans-serif",
        "lineColor": "#94A3B8",
        "primaryTextColor": "#1E293B"
    }
}}%%
flowchart TD
    A([Authenticated User])
    B["Career Community"]
    C{"Create or Join?"}
    D["Enter Room Title"]
    E["Create Voice Room"]
    F["Assign Creator<br/>as Admin / Host"]
    G["View Available Rooms"]
    H["Select and Join Room"]
    I["Real-Time Voice Room"]
    J["View Participant List"]
    K["View Participant Count"]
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

> All participants, including the host, can use standard

> participant controls. Moderation controls are restricted

> to the room host.

### Shared / Authentication & User Profile

- Email and password registration and login, plus Google sign-in.
- Password recovery using an emailed reset link and new password confirmation.
- Profile display with first name, last name, and registered email; first and last names are editable.
- Permanent account deletion after explicit confirmation, including uploaded resumes and associated personal data.

## Architecture

The diagram shows the proposed architecture, including the React client, Express API, database, and external services.

```mermaid
%%{init: {"theme":"base","flowchart":{"htmlLabels":true,"nodeSpacing":18,"rankSpacing":30,"padding":10,"curve":"basis"},"themeVariables":{"fontSize":"12px","fontFamily":"Arial, sans-serif","lineColor":"#94A3B8","primaryTextColor":"#1E293B"}}}%%
flowchart TD
    User([Job Seeker])
    subgraph Frontend["Frontend - Vercel"]
        direction TB
        React["React<br/>TypeScript + Vite"]
        State["Zustand<br/>TanStack Query"]
        UI["Tailwind CSS<br/>shadcn/ui"]
        React --> State
        React --> UI
    end
    subgraph Backend["Backend - Render"]
        direction TB
        API["Node.js<br/>Express + TypeScript"]
        Validation["Zod<br/>Validation"]
        Auth["Authentication<br/>& User Profile"]
        Resume["AI Resume<br/>Analysis"]
        Jobs["Job Tracking<br/>AI Company Research<br/>& Analytics"]
        Voice["Voice Rooms<br/>& Access Control"]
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
    Search["Web Research<br/>& Retrieval"]
    OAuth["Google OAuth<br/>& Email Service"]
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
    Uptime -.->|Health Checks| API
    classDef client fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A;
    classDef service fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95;
    classDef storage fill:#E0F2FE,stroke:#0284C7,color:#0C4A6E;
    classDef monitor fill:#CCFBF1,stroke:#0D9488,color:#134E4A;
    class User,React,State,UI client;
    class API,Validation,Auth,Resume,Jobs,Voice,AI,Search,OAuth,RTC service;
    class Prisma,DB,Redis storage;
    class Sentry,Uptime monitor;
```

**Design intent:** PostgreSQL is the durable source of application data. TanStack Query manages remote data on the frontend, while Zustand is reserved for appropriate client-side state. Redis is planned for rate limiting and selected short-lived caching where justified. AI, email, and voice service credentials stay on the server.

## Security & Data Privacy

Planned security and privacy controls:

- **Authentication & authorization:** Secure password storage, expiring reset tokens, validated Google sign-in, session management, ownership checks, and host-role enforcement.
- **Input & file safety:** Validate request bodies and PDF uploads, enforce upload limits, and treat resume text and retrieved web content as untrusted input.
- **AI reliability:** Validate structured responses, avoid fabricated qualifications or unsupported research claims, and implement safeguards against prompt injection and quota abuse.
- **Data lifecycle:** Keep resume data private, minimize information sent to external services, and remove account-associated personal data on account deletion, with provider retention constraints documented separately.
- **Operational safety:** Keep secrets out of source control and redact personal information from telemetry. Monitor service failures and handle provider quota exhaustion gracefully.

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

## Testing & Delivery

Planned automated tests and manual workflow checks:

| Area             | Priority checks                                                                             |
| :--------------- | :------------------------------------------------------------------------------------------ |
| Authentication   | Registration, sign-in, password reset, protected routes, account deletion                   |
| Applications     | Required-field validation, CRUD, user ownership, search and status filtering                |
| Resume analysis  | Invalid uploads, optional job description, AI failures, independent scan history            |
| Company research | Source handling, three-run limit including concurrent requests, history preservation        |
| Voice rooms      | Join and leave, microphone permissions, host authorization, moderation, disconnect handling |
| Delivery         | Type checking, test execution, build verification, container configuration, CI/CD           |

Vitest and Supertest will support testing, with GitHub Actions planned for automated verification before deployment.

## Roadmap

- [ ] **Foundation** — Repository setup, project configuration, database schema, and shared validation.
- [ ] **Authentication** — Registration, Google sign-in, password reset, profile, and account deletion.
- [ ] **Application tracking** — CRUD, status tracking, search, filters, sorting, and dashboard analytics.
- [ ] **AI resume analyzer** — PDF extraction, structured feedback, job description comparison, and scan history.
- [ ] **AI company research** — Grounded research, citations, per-application limits, and research history.
- [ ] **Voice community** — Room discovery, live audio, participant controls, and host moderation.
- [ ] **Quality & deployment** — Testing, Docker, CI/CD, monitoring, security review, and portfolio deployment.

---

<div align="center">

**Compass**

**Prepare with clarity. Track with confidence. Connect with purpose.**

[Back to top](#compass)

</div>
