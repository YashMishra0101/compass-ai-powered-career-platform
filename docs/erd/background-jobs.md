# Background job data and account deletion

[Back to ER diagrams](README.md)

This page shows the proposed durable records behind the BullMQ and Redis worker design. Jobs process two kinds of work in the first release, resume scans and company research runs.

```mermaid
erDiagram
    ResumeScan |o..o{ JobOutboxMessage : "requests dispatch"
    CompanyResearchRun |o..o{ JobOutboxMessage : "requests dispatch"

    JobOutboxMessage {
        uuid id PK
        uuid resumeScanId FK "required for resume work"
        uuid companyResearchRunId FK "required for research work"
        datetime createdAt
        datetime nextAttemptAt
        uuid claimToken "optional dispatcher claim"
        datetime leaseUntil "optional dispatch claim"
        int attemptCount
        datetime dispatchedAt "optional"
        datetime failedAt "optional terminal dispatch failure"
        string failureCode "optional and sanitized"
    }
    AccountCleanupTask {
        uuid id PK
        uuid targetUserId "minimal reference; no FK so row survives deletion"
        enum status "proposed workflow state"
        int attemptCount
        datetime nextAttemptAt
        datetime completedAt "optional"
        string failureCode "optional and sanitized"
    }
```

Each outbox record must point to **exactly one** scan or research run. Each individual link is optional because the other can be present. Add a database check to enforce the combined rule. The diagram allows multiple dispatch records per work item if the lifecycle later needs them. Redelivery of the same record should reuse the same dispatch identity.

A **transactional outbox** is a database table that records work to be sent to the queue. Create the scan or research reservation and its outbox record in a single PostgreSQL transaction. A dispatcher can then send pending records to BullMQ. If it stops after sending a job but before marking it dispatched, it can try again. A stable dispatch identity and idempotent worker writes prevent repeat delivery from creating another report, another analysis, or another quota debit.

PostgreSQL holds ownership, quota, and results. Redis holds queue execution state. Use the durable record ID in the queue payload and keep private inputs in controlled temporary storage.

- **Dispatch.** Claim a due message atomically with a time-limited lease. Use the outbox ID as the stable queue job ID. Mark the message dispatched only after BullMQ confirms acceptance and the claim token still matches. If a dispatcher stops, the expired lease lets a later attempt resume. Use the same claim guard on retry metadata so a stale dispatcher cannot overwrite a newer claim. Back off failed enqueues and record a sanitized failure code. Surface terminal dispatch failures for recovery.
- **Reconcile.** Scan for overdue runs and scans, even if their outbox row was marked dispatched. Check their durable state and whether work remains recoverable. Re-dispatch safely within the retry budget, or finalize the work as failed and release any research reservation exactly once. Guard result writes against terminal or deleted records.
- **Verify.** Choose concrete lease and retry settings against queue and provider timeouts. Test failure both before and after queue acceptance, including an accepted job that disappears from Redis.

## Deletion across systems

Account deletion spans authenticated sessions, owned applications and results, queue work, temporary files, and eventually voice rooms. PostgreSQL foreign keys can enforce database relationships. Queue jobs and externally stored objects require explicit cleanup.

- Define how deletion prevents new work and how in-flight workers detect revoked ownership or removed records before publishing results. A queued reference to removed data should terminate safely. Check ownership and active account state again before publishing results.
- Define which data is removed synchronously, what cleanup can be retried in the background, and how backups and provider retention affect the deletion promise. The proposed `AccountCleanupTask` shown above illustrates the minimum durable record that survives user-row removal (exact table/column names remain open until the Accounts schema milestone). Retire it under the approved retention policy after cleanup completes. Keep the cleanup workflow separate from the two AI job types.
- Keep logs and monitoring useful through IDs, failure categories, queue age and provider usage. Keep raw resumes, private notes, credentials, and report contents out of routine job payloads and logs.

**Verify during implementation.** Exercise a restart between the database commit and queue dispatch, repeat delivery, a stuck reservation, and account deletion while a job is queued or processing.
