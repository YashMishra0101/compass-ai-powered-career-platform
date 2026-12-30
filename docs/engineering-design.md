# Compass engineering design

[Project README](../README.md) · [ER diagrams](erd/README.md) · [AI provider notes](ai-providers.md) · [Feature designs and API contracts](feature-designs/README.md)

[Architecture](#architecture-and-responsibilities) · [Security](#security-and-privacy) · [Reliability](#reliability-and-scalability) · [Observability](#logging-tracing-and-monitoring) · [Testing and delivery](#testing-and-delivery) · [Schema and API decisions](#decisions-before-schema-and-api-design)

## Scope and status

| Status | Scope |
| --- | --- |
| **Current** | React and Express foundations, Prisma models and migrations, email registration and sign-in, a basic health endpoint, and a development-only application creation route. |
| **First release** | Shared account features, Job Tracker with AI Company Research, and AI Resume Analyzer. |
| **Later release** | Career Community and real-time voice rooms. |

## Architecture and responsibilities

Compass is designed as a **modular monolith** with feature-based modules in a pnpm workspace. The API and AI workers run in separate processes so HTTP traffic and background work can scale independently.

| Component | Responsibility |
| --- | --- |
| **React** | Submit authenticated requests, show job status, and display results. |
| **TanStack Query** | Manage fetched data and mutations in the client. |
| **Zustand** | Handle shared client-side state where needed. |
| **Express** | Validate requests, authenticate sessions, authorize access, and return a result or accept background work. |
| **Prisma** | Manage database access, relations, and migrations. |
| **PostgreSQL** | Store accounts, applications, work records, reservations, and results. |
| **BullMQ** | Dispatch AI jobs to separate workers. |
| **Redis** | Hold BullMQ queue state and support distributed rate limits and selected short-lived caching. |
| **LiveKit Cloud** | Handle WebRTC audio in the later voice release. Compass authorizes room access and host actions on the server. |

The [README architecture diagram](../README.md#architecture) shows how these components connect.

## Security and privacy

The current email flow uses Argon2id, stores hashed session tokens, checks the request origin at login, and issues a session cookie. Use applicable **OWASP ASVS Level 2** requirements and **STRIDE threat modeling** to review the planned controls across the browser, API, worker, and provider boundaries. [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)

### Identity and sessions

| Control | Compass design |
| --- | --- |
| **Argon2id and peppering** | Keep Argon2id with unique salts. Store the planned pepper outside PostgreSQL. Plan how existing password hashes transition and how rotation affects them. |
| **Google OIDC** | Use a maintained library and apply state, nonce, and PKCE as appropriate to the flow. Define account linking before implementation. |
| **Password recovery** | Use expiring, single-use reset links. Consume the token and update the password together. Define which sessions are revoked on reset. |
| **Server-side sessions** | Validate the session and expiry before protected actions. Invalidate the session on logout. |
| **Cookie and CSRF controls** | Use HttpOnly cookies, Secure in production, and a SameSite setting appropriate to the deployment. Verify CSRF protection, allowed origins, CORS, and proxy behavior together. |

The [account ER diagram](erd/current-schema.md) shows existing credential and session records. [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

### API and data protection

| Control | Compass design |
| --- | --- |
| **Ownership checks** | Derive the owner from the session and scope private reads and writes to that owner. |
| **Zod and request limits** | Validate request fields and bound payload sizes at the API boundary. |
| **Redis rate limits** | Limit sensitive authentication requests and expensive AI submissions across API instances. |
| **Security headers** | Apply security headers and a Content Security Policy where applicable. |
| **Least-privilege credentials** | Scope API, worker, and migration access to their responsibilities. |
| **Account deletion** | Invalidate access and remove owned records, temporary files, and applicable provider data. Design recovery for interrupted cleanup and define how to handle backups and queued work. |

The [deletion design](erd/background-jobs.md#deletion-across-systems) covers the database, queue, and external resources.

### AI inputs and voice

| Control | Compass design |
| --- | --- |
| **Resume privacy** | Validate PDFs and cap file size and processing. Minimize uploaded, stored, and provider-bound data. Verify provider retention and training terms before sending real resumes. |
| **AI output and evidence** | Treat resume text and web evidence as untrusted. Validate structured output and citations. Restrict outbound destinations if Compass fetches source URLs directly. |
| **Voice room permissions** | Issue short-lived, scoped voice grants and enforce host actions in the API and LiveKit. |

## Reliability and scalability

### AI job lifecycle

1. **Accept and record work.** For company research, confirm application ownership and reserve a slot under the three-successful-runs-per-user-per-company limit. Persist the run, reservation, and outbox record in one transaction. A resume scan similarly gets a durable record and dispatch intent.
2. **Dispatch to BullMQ.** The transactional outbox records work in PostgreSQL before dispatch. Use a stable dispatch identity and keep queue payloads limited to identifiers and necessary metadata.
3. **Process with bounded retries.** Provider adapters normalize timeouts, failures, and output validation. Retry transient failures with backoff and jitter. Keep fallbacks within the same run. Review circuit breakers if repeated provider failures consume worker capacity.
4. **Finalize or recover.** Produce at most one result per run or scan even if delivery repeats. Save a valid research result and finalize its quota together. Release a reservation once on terminal failure and define recovery for stalled jobs and stale reservations.

The [research model](erd/job-tracker-and-company-research.md), [resume model](erd/resume-analyzer.md), and [outbox model](erd/background-jobs.md) show the records involved.

### Scaling and failure isolation

| Area | Compass design |
| --- | --- |
| **Database queries** | Start with indexed, paginated owner-scoped queries. Aggregate dashboard data in PostgreSQL and measure query performance before expanding indexes. |
| **Worker capacity** | Bound concurrency and queue admission. Keep Job Tracker available when AI providers are unavailable. |
| **Redis caching** | Add caching where read patterns justify it. Define who can read cached data, when it expires, and what invalidates it. |
| **Queue operations** | Verify persistence, no-eviction configuration, private connectivity, worker alerts, and graceful shutdown before deploying workers. |

For operational configuration, see the [BullMQ production guide](https://docs.bullmq.io/guide/going-to-production).

## Logging, tracing, and monitoring

| Tool | What it checks or records |
| --- | --- |
| **Pino** | Writes structured API and worker logs. A correlation ID ties events from the same operation together across dispatch, retries, and completion. |
| **Pino HTTP** | Records HTTP request logs with a request ID and response time. |
| **Sentry SDKs** | Capture frontend, API, and worker errors. Use traces to measure queue wait, provider calls, validation, and database writes. Verify trace context through the queue handoff. |
| **UptimeRobot** | Checks public API availability from outside Render and alerts on downtime. |
| **Render Health Checks** | Checks whether an API instance is ready to receive traffic once a readiness check is configured. The current `/health` endpoint reports liveness. |
| **Provider dashboards** | Track queue age, worker failures, provider latency and quota, Redis memory, and database connections. Monitor worker failures independently of API uptime. |
| **OpenTelemetry** | Optional vendor-neutral instrumentation if Compass later needs more control or a second telemetry backend. Review overlap with Sentry before adding it. |

Keep cookies, credentials, full headers and request bodies, raw resumes, job notes, prompts, and model results out of logs and traces. Use approved metadata such as durations, attempt numbers, and failure categories. Review redaction, sampling, and propagation across trusted boundaries. Correlation IDs can travel with job metadata. [Sentry tracing](https://docs.sentry.io/platforms/javascript/guides/node/tracing/) · [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)

## Testing and delivery

### Test tools

| Tool | What to verify in Compass |
| --- | --- |
| **Vitest** | Test validation, ownership logic, quota transitions, provider fallbacks, and duplicate job delivery. Exercise concurrency against isolated PostgreSQL and Redis once those paths exist. |
| **React Testing Library** | Test user-visible component behavior, such as filling out an application form and seeing validation feedback. |
| **SuperTest** | Exercise Express endpoints for invalid requests, expired or revoked sessions, owner-scoped access, and database writes. |
| **Playwright** | Verify end-to-end browser flows such as signing in, saving an application, and finding it in the list. |
| **Grafana k6** | Measure latency and errors under concurrent load. |
| **V8 Coverage** | Show which code paths the Vitest suite exercised. |
| **Postman** | Inspect API requests and responses during manual testing. |
| **OWASP ZAP** | Run defensive web security checks in a controlled test environment. |

Use synthetic test data and stub external AI calls in CI. Exercise worker failures, provider timeouts, and duplicate delivery.

### Build and security checks

| Tool or check | Role in delivery |
| --- | --- |
| **Docker** | Package services with a consistent runtime. |
| **Docker Compose** | Run dependencies together in isolated local and test environments. |
| **GitHub Actions** | Run quality gates, security checks, and deployment verification. |
| **CodeQL** | Analyze source code for security issues where applicable. |
| **Dependabot** | Flag vulnerable dependencies and support updates. |
| **GitHub secret scanning** | Detect supported leaked credentials in the repository. |
| **pnpm audit** | Check workspace dependencies against published vulnerability advisories. |
| **Gitleaks** | Evaluate for additional secret scanning when needed. |
| **Trivy** | Evaluate container scanning when container builds are ready. |
| **Prisma migrations** | Review and apply database changes before release. |

### Deployment targets and checks

| Service | Role |
| --- | --- |
| **Vercel** | Planned React frontend host. |
| **Render** | Planned Express API host. |
| **Neon** | Managed PostgreSQL. |
| **Worker host and Redis** | Hosting and configuration are open. Verify cost, connectivity, persistence, readiness, and shutdown behavior before deploying workers. |

Verify deployments with smoke checks, monitored rollout, and a rollback plan compatible with the database changes. [Render service tiers](https://render.com/docs/free)

Confirm the free-only production fallback chain and actual provider entitlements before deploying AI workers. The [provider notes](ai-providers.md) record the current plan and eligibility gaps.

## Decisions before schema and API design

### First milestone — authenticated application save and list

- Define how the API validates the session and derives the application owner. Verify cookie and origin behavior in the intended browser/API topology.
- Confirm required fields, status defaults, stable sorting, pagination, and the index that supports the owner-scoped list.
- Decide how account deletion handles applications. The [current schema](erd/current-schema.md) restricts user deletion while application rows exist.
- Define create and list requests, responses, and error cases with **OpenAPI**. Use the planned **42Crunch** tooling to review the contract.
- Verify that a signed-in user can save and list their applications, unauthenticated requests are rejected, and another user's applications stay private.

### Later milestone decisions

| Milestone | Decisions to resolve before its schema or contract |
| --- | --- |
| **AI Company Research** | Resolve company identities, map existing company names, and define what happens when identities merge. Set quota, report finalization, and outbox recovery rules. Verify per-user and global budgets against provider limits. |
| **AI Resume Analyzer** | Decide how temporary input reaches a worker, which analysis data is retained, when each copy is deleted, and what provider terms permit. |
| **Voice Community** | Decide if membership needs durable rows, define removal and rejoin behavior, and determine who closes rooms when a host deletes their account. |

Update the [proposed ER diagrams](erd/README.md) as these decisions change relationships, constraints, or record lifecycles.
