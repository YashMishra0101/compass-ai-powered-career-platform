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
        datetime dispatchedAt "optional"
    }
```

Each outbox record must point to **exactly one** scan or research run. Each individual link is optional because the other can be present. A database constraint would need to enforce the combined rule. The diagram allows multiple dispatch records per work item if the lifecycle later needs them. Redelivery of the same record should reuse the same dispatch identity.

A **transactional outbox** is a database table that records work to be sent to the queue. Create the scan or research reservation and its outbox record in a single PostgreSQL transaction. A dispatcher can then send pending records to BullMQ. If it stops after sending a job but before marking it dispatched, it can try again. A stable dispatch identity and idempotent worker writes prevent repeat delivery from creating another report, another analysis, or another quota debit.

PostgreSQL holds ownership, quota, and successful results. Redis holds queue execution state. Use the durable record ID in the queue payload and keep private inputs in a controlled storage location when they need to survive the API-to-worker handoff. Status transitions, retry limits, timeout recovery, and stale reservation cleanup still need a lifecycle design.

## Deletion across systems

Account deletion spans authenticated sessions, owned applications and results, queue work, temporary files, and eventually voice rooms. PostgreSQL foreign keys can enforce database relationships. Queue jobs and externally stored objects require explicit cleanup.

- Define how deletion prevents new work and how in-flight workers detect revoked ownership or removed records before publishing results. A queued reference to removed data should terminate safely.
- Define which data is removed synchronously, what cleanup can be retried in the background, and how backups and provider retention affect the deletion promise. A cleanup task that must survive account deletion needs a durable reference with the minimum necessary information.
- Keep logs and monitoring useful through IDs, failure categories, queue age and provider usage. Keep raw resumes, private notes, credentials, and report contents out of routine job payloads and logs.

**Verify during implementation.** Exercise a restart between the database commit and queue dispatch, repeat delivery, a stuck reservation, and account deletion while a job is queued or processing.
