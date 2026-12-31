# Job Tracker save-and-list design

**Status:** Proposal for review.

[Engineering design](../engineering-design.md#implementation-readiness) · [Job Tracker ER diagram](../erd/job-tracker-and-company-research.md) · [OpenAPI contract](../api/job-applications.openapi.json)

## Scope and current baseline

A signed-in user can save a job application and list their own applications. Today, login creates a session and issues the `compass_session` cookie. The application route currently creates records for a configured development user, and a list route is pending.

This milestone covers session validation and the application create/list API. The contract covers create and list. Editing, deletion, search, dashboard analytics, research, and the full UI are follow-up work. Company Research has its own draft contract.

## Request flow and access rules

1. The browser signs in through the existing login route. It sends its session cookie with application requests.
2. The API looks up the stored session using the cookie token's hash and rejects missing, expired, or revoked sessions. Browser writes must also come from the configured trusted origin.
3. The API derives the application owner from the session. The create body has no owner identifier. The list query always scopes results to the authenticated user's ID.
4. The API returns only application fields and page metadata. Mark authenticated responses `Cache-Control: no-store` so browsers and shared caches do not retain private responses.

Use relative `/api` requests from the browser. During implementation, proxy `/api` through Vite to `http://localhost:3000`, preserve the browser `Origin`, and configure `APP_ORIGIN` to match the exact frontend origin. Replace the development-only `JOB_TRACKER_DEV_USER_ID` mount with session-based ownership for both routes. Keep the existing token format and cookie lifetime. Validate the session and trusted write origin at the API boundary. Verify the deployed cookie and proxy behavior using the [deployment checks](../engineering-design.md#deployment-targets-and-checks). [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [OWASP CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

## Proposed Prisma changes

Keep the existing application UUID, owner foreign key, nine statuses, and timestamps. Only company name and job title are required to create a record, as specified in the project README.

| Field | Proposed storage | Rule |
| --- | --- | --- |
| **Company name / job title** | Existing required strings | Trim and accept 1–200 characters each. |
| **Status** | Existing `ApplicationStatus` enum | Use `SAVED` when omitted. |
| **Job description** | Nullable string | Up to 20,000 characters. |
| **Job posting URL** | Nullable string | Absolute HTTP or HTTPS URL, up to 2,048 characters. |
| **Expected salary / job type / interview round** | Nullable strings | Up to 120, 80, and 80 characters respectively. These are display fields for this milestone. The UI can suggest preset values for job type and interview round while submitting strings. Expected salary stores the user-entered text. |
| **Application day / next interview day** | Nullable PostgreSQL `date` columns via Prisma (`appliedOn` and `nextInterviewOn`) | Use calendar dates in `YYYY-MM-DD` format. Time and time zone are outside this contract. |
| **Notes** | Nullable string | Up to 5,000 characters. |

The proposed API accepts optional text only when it contains a value after trimming. An omitted optional field is stored as null. The length limits above are proposed API validation rules for review.

Add an index on **owner ID, creation time descending, and application ID descending**. The owner key narrows the query to one user. Creation time and application ID give the list a stable order even when two records have identical timestamps. Add the nullable fields and index through a new migration so existing applications retain their IDs, owners, and values. The current database blocks deleting a user who still owns applications. The project-wide account-deletion policy must address this before that feature ships. [Prisma indexes](https://www.prisma.io/docs/orm/prisma-schema/data-model/indexes)

## Proposed API

| Operation | Request | Success |
| --- | --- | --- |
| **Save** | `POST /api/applications` with a JSON body and valid session | `201` with the saved application. Owner and timestamps are set by the server. |
| **List** | `GET /api/applications` with a valid session and optional `limit` and `cursor` | `200` with `items` and `nextCursor`. The cursor is null on the last page. |

Use a default page size of 20 and allow at most 100 items per page. The proposed cursor is opaque to clients and represents the final item's creation time and ID. The server validates its format, scopes every page to the current owner, and never gets authorization from cursor contents. Using a cursor keeps the next-page boundary stable when newer records are inserted. Use **Previous / Next** navigation for this milestone. Keep the earlier numbered controls as a design reference and omit total counts from the list contract. The client can retain previously visited cursors to support going back. [Prisma pagination](https://www.prisma.io/docs/orm/prisma-client/queries/pagination)

Reject unexpected body fields and validate query values, including duplicate pagination parameters. Return `400` for invalid input or pagination, `401` for a missing or invalid session, `403` for an untrusted write origin, `413` for an oversized body, `415` for an unsupported request media type, and `429` (with `Retry-After` when available) if request rate limits are exceeded. The [OpenAPI contract](../api/job-applications.openapi.json) defines exact status codes and response shapes.

## Acceptance checks

| Scenario | Expected behavior |
| --- | --- |
| **Authenticated save and list** | Submit only company and title. The saved row defaults to `SAVED`, belongs to the signed-in user, and appears in their list. |
| **Optional fields and existing rows** | Valid optional data round-trips, and previously created rows can be listed with null values for the added fields. |
| **Session handling** | Missing, expired, and revoked sessions are rejected. |
| **Ownership** | Two users see their own rows only. Passing an owner in the create body is rejected. Reusing another user's cursor still returns only the signed-in user's rows, if any. |
| **Request validation** | Reject an untrusted write origin, invalid dates, unsupported URLs, oversized bodies, and invalid pagination. |
| **Pagination** | Ordering is stable for equal creation timestamps. Pages do not repeat items when a new application is inserted. Empty results return an empty list and a null cursor. |

Implement the local proxy and session validation, add the nullable fields and list index in a reviewed migration, then implement and verify both routes. Test with existing application rows and two separate test accounts.
