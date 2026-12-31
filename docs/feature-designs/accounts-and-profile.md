# Accounts and profile

[OpenAPI contract](../api/accounts.openapi.json) · [Current account ER diagram](../erd/current-schema.md)

**Status.** Email registration and login already have backend routes. Protected session validation, logout, Google sign-in, password recovery, profile management, and account deletion are design proposals.

## Data model

| Record | Role and constraints |
| --- | --- |
| **User** | Owns the account, normalized email, editable names, and optional password hash. Keep the email unique. The current profile requirement allows editing names only. |
| **Session** | Stores a unique token hash, owner, and expiration. Send the opaque token in the HttpOnly cookie. A missing, expired, or revoked session cannot authorize a request. |
| **GoogleAccount** | Stores Google's stable subject identifier and links it to one Compass user. Preserve unique constraints on provider subject and local user. |
| **PasswordResetToken** | Stores a unique token hash and expiration. The current unique owner relation supports one outstanding reset per user. A new reset invalidates the previous one. |
| **Account deletion state** | Proposed durable state to disable access and track cleanup. Review whether this belongs on the account or in a separate deletion record (`AccountCleanupTask` in the [background job ERD](../erd/background-jobs.md#deletion-across-systems)) before schema changes. A cleanup record that survives user removal would retain only the minimum recovery metadata. |

## Request flows

### Registration, login, and logout

- **Register.** Normalize the email consistently, validate names and password, and return a generic confirmation. Existing signup uses Argon2id. The future pepper lives in secret storage outside PostgreSQL. Decide how to upgrade existing hashes and rotate the pepper before introducing it.
- **Login.** Verify the credential, create a fresh server-side session, and issue a cookie according to the deployment's HTTPS and SameSite settings. Protected handlers derive the owner from the validated session.
- **Logout.** Revoke the session in PostgreSQL and clear the cookie. A repeated request can succeed after the first has already revoked the session.
- **Browser writes.** Validate the trusted origin on browser writes, including registration. Use `Cache-Control: no-store` on auth responses, reject unsupported media types and oversized JSON bodies, and share the same error shape with the Job Tracker API. Rate-limit sensitive auth actions and keep cookies, password fields, and tokens out of logs. [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

### Google sign-in and linking

Start authorization with short-lived, browser-bound state and use a maintained OIDC library. At callback, validate the state and the provider identity, including issuer, audience, expiry, and nonce as configured. Use the Google subject to identify a linked account. A matching email does not by itself authorize account linking. If a password account already exists, the user signs in to that account and starts an explicit link. Bind the link callback to that session and handle unique-key conflicts safely. Provider redirects go only to a configured Compass destination. Clear the flow cookie once a valid authorization flow is consumed, including when the provider denies that request. Return a generic response when state validation fails. [Google OpenID Connect](https://developers.google.com/identity/openid-connect/openid-connect)

### Password recovery

Apply the same rate-limit policy for reset requests regardless of account eligibility. Return a generic public acknowledgement for eligible and ineligible addresses. Email a short-lived link only for an eligible account. Store a token hash, consume it once, and update the password and revoke existing sessions in one database transaction. Handle delivery asynchronously after acceptance. An ineligible email address or an individual delivery failure must not change the public `202` response. A `503` is reserved for endpoint-wide unavailability before acceptance, independent of account eligibility. Decide how the account-specific delivery job is recorded and retried. [OWASP password recovery guidance](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html)

### Profile and permanent deletion

Read and update the profile through the session owner. For deletion, require explicit confirmation and recent verified sign-in. Measure recency from the time the credentials were last verified. The current `Session.createdAt` can serve as that timestamp for fresh sessions issued at login. If the design later renews or rotates sessions, preserve the verified time separately from renewals. Accept deletion only when cleanup is recorded durably and new account access is blocked. The proposed cleanup record must survive user-row deletion. See the [account cleanup model](../erd/background-jobs.md#deletion-across-systems). Revoke sessions, stop jobs from writing new results, and remove applications, private research, resume data, and temporary artifacts. The current application foreign key restricts deleting a user with applications, so cleanup must resolve those rows explicitly or use an approved schema change. When voice ships, include owned room cleanup. [Deletion and worker data](../erd/background-jobs.md#deletion-across-systems)

## Verification and open decisions

| Check | Expected behavior |
| --- | --- |
| **Session lifecycle** | Expired and revoked sessions fail protected requests. Logout invalidates the stored session, even if the prior cookie is presented again. |
| **Google account linking** | Invalid or replayed state is rejected. An email collision cannot link a Google identity by itself. |
| **Password recovery** | The public request response does not disclose account existence. A reset token can be used once, and the old sessions stop working. |
| **Profile and deletion** | Users can read and update their own names. A deletion request revokes access, and cleanup can resume after interruption without leaving owned data behind. |

Before schema or route implementation, confirm the Google account-linking and reauthentication policy, session and reset expiry, pepper rotation plan, email provider and retries, deletion-state storage, and retention or backup handling. Confirm the proposed account cleanup record and decide where the access block is stored before changing Prisma.
