# Compass entity–relationship diagrams

These diagrams map what Compass stores, how records link to each other, and which rules the database should enforce. The **current schema** is based on Prisma and the checked-in migrations. The **proposed model** is a design for review based on the Project Strategy discussion and feature requirements. It does not change the schema. See the [engineering design](../engineering-design.md) for the security, worker, and reliability decisions that these models support.

For the first release, focus on accounts, the Job Tracker with AI Company Research, and the AI Resume Analyzer. Voice Community is included below as future scope.

## Read the diagrams

| View | What to look for |
| --- | --- |
| [Current schema and account design](current-schema.md) | The five existing Prisma models, how they relate, and what account lifecycle work remains. |
| [Job Tracker and AI Company Research](job-tracker-and-company-research.md) | Application ownership, how applications share a company, and how research runs, reports, and citations link. |
| [AI Resume Analyzer](resume-analyzer.md) | Who owns each scan, what goes into history, and how a scan gets its result. |
| [Voice Community](voice-community.md) | Who hosts a room and how membership relates to users and rooms. |
| [Background job data and deletion](background-jobs.md) | The proposed PostgreSQL records for getting work to BullMQ and cleaning up user data. |

## Proposed project overview

```mermaid
erDiagram
    User ||..o{ Session : has
    User ||..o| GoogleAccount : links
    User ||..o| PasswordResetToken : requests
    User ||..o{ JobApplication : owns
    Company |o..o{ JobApplication : "identifies employer"
    User ||..o{ CompanyResearchAllowance : has
    Company ||..o{ CompanyResearchAllowance : scopes
    CompanyResearchAllowance ||..o{ CompanyResearchRun : tracks
    JobApplication |o..o{ CompanyResearchRun : "provides context"
    CompanyResearchRun ||..o| CompanyResearchReport : produces
    CompanyResearchReport ||..|{ ResearchSource : cites
    User ||..o{ ResumeScan : owns
    ResumeScan ||..o| ResumeAnalysis : produces
    ResumeScan |o..o{ JobOutboxMessage : "requests dispatch"
    CompanyResearchRun |o..o{ JobOutboxMessage : "requests dispatch"
    User ||..o{ VoiceRoom : hosts
    VoiceRoom ||..o{ RoomMembership : contains
    User ||..o{ RoomMembership : joins
```

### Symbol legend

| Symbol | Name | Meaning at that end of the line |
| --- | --- | --- |
| `\|\|` | Exactly one | Every application has one owner. |
| `o\|` or `\|o` | Zero or one | A user may have one linked Google account. |
| `o{` or `}o` | Zero or many | A user can have no applications or many. The fork is called a **crow’s foot**. |
| `\|{` or `}\|` | One or many | A completed research report is expected to have at least one source. |
| `..` | Non-identifying relationship | The child can have its own primary key. This line style does not indicate whether a model exists today. |

In the detailed diagrams, **PK** is a primary key that identifies a row, **FK** is a foreign key that points to a row in another table, and **UK** is a unique key. A box with no field list shows a relationship only. Read each line in both directions. For example, a user can own zero or many job applications, and each job application has exactly one owner.

## What this design carries forward

- The current `User`, `GoogleAccount`, `Session`, `PasswordResetToken`, and `JobApplication` models provide the starting point. The overview shows their place in the future model.
- The strategy calls for separate BullMQ workers backed by Redis. PostgreSQL would hold durable business state such as scans, research reservations, and results. API routing, caching, and provider fallback belong in architecture or workflow diagrams.
- Research is limited to three successful runs per user per company, shared across applications. Resume scans have their own history. Voice scope retains host controls without adding a reporting or manual review workflow.
- Proposed fields use logical types such as `datetime` and `json`. Exact types, indexes, migrations, and retention periods are implementation decisions. Suggested behavior checks are listed with each design. The detailed views also call out proposed idempotency-key storage and the `AccountCleanupTask` record that survives user deletion.

Start with the [current schema diagram](current-schema.md) to compare the proposal with the code. For additional context, see the [project requirements](../../README.md) and [AI provider notes](../ai-providers.md).
