# Job Tracker and AI Company Research

[Back to ER diagrams](README.md)

This is the proposed model for the first release. `User` and `JobApplication` exist in Prisma today. The company link, additional application fields, and the research entities shown below are proposed.

```mermaid
erDiagram
    User ||..o{ JobApplication : owns
    Company |o..o{ JobApplication : "identifies employer"
    User ||..o{ CompanyResearchAllowance : has
    Company ||..o{ CompanyResearchAllowance : scopes
    CompanyResearchAllowance ||..o{ CompanyResearchRun : tracks
    JobApplication |o..o{ CompanyResearchRun : "provides context"
    CompanyResearchRun ||..o| CompanyResearchReport : produces
    CompanyResearchReport ||..|{ ResearchSource : cites

    JobApplication {
        uuid id PK
        uuid userId FK
        uuid companyId FK "optional through the research rollout"
        string companyName "entered display name"
        string jobTitle
        enum status
        date appliedOn "optional"
        date nextInterviewOn "optional"
        string currentInterviewRound "optional"
        string jobType "optional"
        string jobPostingUrl "optional"
        text jobDescription "optional"
        string expectedSalary "optional display text"
        text notes "optional"
        datetime createdAt
        datetime updatedAt
    }
    Company {
        uuid id PK
        string displayName
    }
    CompanyResearchAllowance {
        uuid id PK
        uuid userId FK
        uuid companyId FK
        int reservedRuns
        int successfulRuns
    }
    CompanyResearchRun {
        uuid id PK
        uuid allowanceId FK
        uuid sourceApplicationId FK "nullable after application deletion"
        string roleAtRequest
        enum status
        datetime requestedAt
        datetime finishedAt "set on success or failure"
        string failureCode "optional"
    }
    CompanyResearchReport {
        uuid id PK
        uuid runId FK, UK
        json report
        datetime createdAt
    }
    ResearchSource {
        uuid id PK
        uuid reportId FK
        string url
        string title
        date publishedOn "optional"
    }
```

## Ownership, company identity, and history

- Application reads and writes are scoped to the signed-in owner. The application's nine statuses remain choices the user can select. Dashboard counts and upcoming interviews can be queried from application rows for the described scope.
- The input can remain company name plus job title. A proposed company identity gives multiple applications the same research allowance. How to resolve spelling variants and distinguish businesses with the same name is open. The first save-and-list milestone can keep the entered company name alone. Before accepting research, resolve the application to a company identity. Plan how to backfill existing names and reconcile allowances when identities merge.
- An application initiates a run, but its allowance owns the run history. At creation, verify that the source application belongs to the authenticated user and matches the company on the allowance. Keep only the context needed to interpret the report, such as the role at request time. The proposed nullable link lets a user delete one application without resetting their company allowance or erasing the company's report history. Account deletion removes the user's research history.
- Source links belong to the report that used them. A successful report includes validated citations. Private notes and reports stay scoped to their owner, and saved sources can be represented by citation metadata without keeping full fetched pages.

## Quota and retries

Use a unique constraint on the **pair** `(userId, companyId)` for the allowance. Add a database check that both counters are nonnegative and their sum is at most three. Reserving a slot and persisting its run must be atomic. Check that reserved plus successful runs is below three before admitting work. On success, save one report with its sources and convert the reservation to a successful run in the same transaction. On terminal failure, release the slot once. Transient retries and provider fallbacks stay inside the same run. The unique report-to-run link gives the database a way to reject duplicate reports.

The ER diagram shows cardinality. It cannot by itself enforce same-owner context, require citations at completion, or enforce the reservation lifecycle. The proposed write transactions and database constraints must preserve those rules. Per-user and global limits were also discussed. Their values and how provider credit is tracked are open.

The API maps stored role, request time, and finish time to `role`, `createdAt`, and `completedAt`. The proposed nullable failure code supports the public failure summary. Admission also needs persistent deduplication state for the idempotency key. Scope it to the user and research submission, record a fingerprint of the application and request, and link it to the accepted run. Persist it within the admission transaction. Resolve replay and expiry before accepting new work. Retention and the recovery timeout remain design decisions.

**Verify during implementation.** Try two applications at the same employer and two concurrent requests for the final slot. Check that a retry creates at most one report, a failed run releases its reservation, and another user cannot read any of the results. Check list and dashboard query patterns before selecting indexes.
