# AI Company Research

[Feature designs](README.md) · [OpenAPI contract](../api/company-research.openapi.json) · [Job Tracker and research ER diagram](../erd/job-tracker-and-company-research.md)

**Status.** First-release proposal. A user starts research from a saved application and can revisit the reports for that company. The user has **three successful runs per company**, shared across applications.

## Data model

| Record | Role and constraints |
| --- | --- |
| **Company** | Identifies the employer across application records. Keep user-entered display text available. Decide identity resolution and merge behavior before backfilling old application rows. |
| **CompanyResearchAllowance** | One row per user and company. The unique pair is the quota boundary. Track active reservations alongside successful runs so concurrent requests cannot oversubscribe the limit. |
| **CompanyResearchRun** | Tracks the owning allowance, role context, source application reference, lifecycle state, and completion time. Preserve history when the source application is deleted. A new run requires a persisted application and is available at any application status. |
| **CompanyResearchReport** | Stores the validated report. A unique run reference limits the database to one report per run. |
| **ResearchSource** | Stores source URLs, titles, and available publication dates. A report's citation IDs must reference its own sources. |
| **JobOutboxMessage** | Records dispatch intent in the same database transaction as quota reservation and run creation. |

## Request and worker flow

1. **Accept.** The API verifies application ownership, resolves the company, and uses a transaction to reserve a run, persist its status, and record dispatch intent. If the quota is exhausted, the API returns a conflict without starting provider work.
2. **Dispatch and retrieve.** The outbox dispatcher sends the run to BullMQ. The worker uses the planned search chain to find public evidence. Keep private notes and other unnecessary application data out of search queries.
3. **Generate and validate.** Pass the selected evidence and URLs to the report model. Validate structured output and citations. Show insufficient evidence for unsupported sections, such as salary, instead of supplying an estimate without sources. The report covers company overview, culture, salary, interviews, recent updates, and a summary. [Planned AI and search providers](../ai-providers.md)
4. **Finalize.** Save the report and sources and convert the reservation into one successful run in a single transaction. If no sources are found or the run reaches terminal failure, release the reservation once. Retries and fallback attempts reuse the same run. [Outbox model](../erd/background-jobs.md)

## API behavior and boundaries

- **Submission.** Return the run ID and status URI when work is durably accepted. A client retry with the same idempotency key and input returns the original run. Reusing the key with different input returns a conflict. The deduplication record and run admission must be consistent under simultaneous submissions.
- **History.** From an application, show the company allowance and shared history. Also provide owned run history independent of the original application, so deleting that application does not erase history or reset the allowance.
- **State.** Expose queued, processing, succeeded, or failed. Only a succeeded run has a report. Keep private application context and report data accessible to their owner.

## Verification and open decisions

| Check | Expected behavior |
| --- | --- |
| **Shared quota** | Two applications at one employer draw from the same allowance. Two simultaneous requests for the last slot admit only one run. |
| **Retries and fallback** | A repeated submission or queue delivery does not create an extra report or consume an extra run. |
| **Sources and failure** | Invalid citations are rejected. Terminal failures release the reservation. |
| **Isolation and deletion** | Another user cannot read a run or its report. Deleting one application preserves company history, and deleting the account removes the user's research data. |

Before implementation, confirm company identities and mergers, the idempotency key retention window, admission budgets above the per-company quota, stale reservation recovery, and actual provider quotas and terms. The per-company limit and owner boundary are existing requirements. The production model fallback must meet the permitted paid/free policy and account entitlements. See the [provider audit notes](../ai-providers.md).
