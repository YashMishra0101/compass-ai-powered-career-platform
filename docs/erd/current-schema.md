# Current schema and account design

[Back to ER diagrams](README.md)

This diagram reflects the checked-in [Prisma schema](../../server/prisma/schema.prisma). A box here means a model exists in the schema. The registration and sign-in routes exist, while the Google sign-in and password recovery flows are still pending.

```mermaid
erDiagram
    direction LR
    User ||..o{ JobApplication : owns
    User ||..o{ Session : has
    User ||..o| GoogleAccount : links
    User ||..o| PasswordResetToken : requests

    User {
        uuid id PK
        string email UK
        string firstName "optional"
        string lastName "optional"
        string passwordHash "optional"
        datetime createdAt
    }
    JobApplication {
        uuid id PK
        uuid userId FK
        string companyName
        string jobTitle
        enum status "defaults to SAVED"
        datetime createdAt
        datetime updatedAt
    }
    Session {
        uuid id PK
        uuid userId FK
        string tokenHash UK
        datetime expiresAt
        datetime createdAt
    }
    GoogleAccount {
        uuid id PK
        uuid userId FK, UK
        string googleSubject UK
        datetime createdAt
    }
    PasswordResetToken {
        uuid id PK
        uuid userId FK, UK
        string tokenHash UK
        datetime expiresAt
        datetime createdAt
    }
```

The unique `userId` on `GoogleAccount` and `PasswordResetToken` allows at most one row of each kind per user. Sessions allow multiple rows per user. The three authentication relations cascade user deletion. All four owner foreign keys cascade updates to the referenced user ID. The [JobApplication migration](../../server/prisma/migrations/20261214185954_add_job_applications/migration.sql) uses `ON DELETE RESTRICT`, so deleting a user currently fails if their application rows still exist.

## Proposed account lifecycle

- Keep credential records and sessions linked to the user as shown. Apply Argon2id password hashing with the agreed peppering approach, keeping the pepper outside PostgreSQL. The transition for existing password hashes still needs a decision.
- Use the stored session expiry and revocation to enforce authenticated ownership server-side, including on record reads, updates and deletes. Review idle-session expiry. Deleting a stored session is sufficient to revoke access under the current model. Keep the last verified sign-in time separate from expiry if session renewal is introduced.
- Make password reset single-use. Reset consumption and password change should succeed together. Define session invalidation and Google account linking rules before adding those flows.
- Design account deletion across owned database records and external resources. Decide whether each owned relation is removed by explicit service logic or an intentional cascade. Keep shared company identity independent of private account data. See [background jobs and account deletion](background-jobs.md).

**Verify during implementation.** Cover expired and revoked sessions, reset reuse, and two users attempting to access the same private record. Verify that account deletion removes the intended data and that old sessions can no longer use the API.
