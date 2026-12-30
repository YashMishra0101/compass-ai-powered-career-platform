# Compass feature designs

[Engineering design](../engineering-design.md) · [ER diagrams](../erd/README.md) · [AI provider notes](../ai-providers.md)

These are proposals for review before changing Prisma or implementing the APIs. The design pages explain the data model, how a request moves through Compass, and what to verify. Each OpenAPI file describes the proposed HTTP contract. All feature proposals live in this directory. Their OpenAPI contracts are in `docs/api/`.

| Feature | Design | OpenAPI contract |
| --- | --- | --- |
| **Job Tracker save and list** | [Application design](job-tracker-save-list.md) | [Applications API](../api/job-applications.openapi.json) |
| **Accounts and profile** | [Account design](accounts-and-profile.md) | [Accounts API](../api/accounts.openapi.json) |
| **AI Company Research** | [Research design](company-research.md) | [Research API](../api/company-research.openapi.json) |
| **AI Resume Analyzer** | [Resume analysis design](resume-analyzer.md) | [Resume scans API](../api/resume-scans.openapi.json) |
| **Career Community and Voice Rooms** | [Voice room design](voice-rooms.md) | [Voice rooms API](../api/voice-rooms.openapi.json) |

## Review order

1. Review the session and ownership rules with the Job Tracker save-and-list design. The existing application contract covers those two operations. Editing, deletion, search, filtering, and dashboards remain Job Tracker follow-up work.
2. Review the research and resume contracts alongside the [shared AI job and deletion model](../erd/background-jobs.md). Both use durable job status and proposed worker dispatch. Research adds an application-scoped entry point and a per-company quota. Resume analysis adds private upload and retention rules.
3. Review the voice design when the later community release starts. It uses the same Compass account boundaries, with a separate LiveKit media session and provider lifecycle.

A field or endpoint in these documents is a proposed design unless identified as current. Open retention periods, operational limits, and provider decisions appear on the relevant feature page.
