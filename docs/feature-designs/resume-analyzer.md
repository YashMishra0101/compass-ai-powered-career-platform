# AI Resume Analyzer

[OpenAPI contract](../api/resume-scans.openapi.json) · [Resume Analyzer ER diagram](../erd/resume-analyzer.md)

**Status.** First-release proposal. A user uploads a PDF and optionally includes a job description. Every accepted scan has its own record and can be revisited in private history.

## Data model

| Record | Role and constraints |
| --- | --- |
| **ResumeScan** | Stores owner, scan ID, lifecycle state, and timestamps. A new scan creates a new history entry. |
| **ResumeAnalysis** | Stores the validated extracted profile, strengths, weak areas, improvement suggestions, optional match assessment, and search queries. A unique scan reference allows at most one result per scan. |
| **JobOutboxMessage** | Records which accepted scan must be dispatched to BullMQ. Keep file contents and personal information out of queue payloads. |
| **Temporary input** | Holds only the data required for processing and retry. The upload location, worker handoff, and retention period must be reviewed before choosing any storage fields. |

## Request and worker flow

1. **Upload.** Accept the PDF as multipart form data with an optional job description. The draft limits are one PDF up to 4 MiB and 20 pages, a multipart request up to 4.25 MiB, and a job description up to 20,000 characters. Verify that the PDF contents match the declared media type, bound parsing time, and check the end-to-end upload limit with the actual deployed route before confirming these values. Reject invalid files before recording accepted work when validation can happen at submission. A PDF that fails later parsing becomes a failed scan.
2. **Accept and dispatch.** Store an owner-scoped scan and record dispatch intent. Use a client-supplied idempotency key for retries. Propose short-lived deduplication scope tied to the account and input, with explicit rules for removing any input fingerprint.
3. **Analyze.** Extract the relevant text, minimize personal information passed to providers, and validate the structured output before saving it. Omit contact email, phone numbers, and personal links from the stored extracted profile. Return strengths, weak areas/gaps, and actionable improvement suggestions based on the resume content. With a job description, include a Strong, Partial, or Weak match assessment. Otherwise return a null match assessment. Every successful analysis includes eight job search queries, four interview preparation queries, and three interview experience queries, which the user can copy.
4. **Read and clean up.** Return status and the result only to the owner. Save one validated analysis per scan, including after worker redelivery. A succeeded or failed scan has a completion timestamp. For queued or processing work, the completion timestamp is null. Clean up temporary inputs after success, terminal failure, or account deletion according to the approved retention rules. [OWASP file upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) · [Planned model providers](../ai-providers.md)

The API returns a scan URI when work is accepted and gives the browser paginated access to history. This proposal keeps the original PDF temporary. A client cannot use a scan ID to fetch the original file.

## Verification and open decisions

| Check | Expected behavior |
| --- | --- |
| **File validation** | Reject unsupported content and oversized requests. A failed parse produces a clear failure state and cleans up temporary input. |
| **Optional match assessment** | A scan can complete without a job description. The match assessment is null in the response. |
| **Retries and results** | Duplicate deliveries create at most one result for a scan. A deliberate new scan keeps the previous result in history. |
| **Privacy** | Another account cannot access scan history or results. Worker data, logs, and provider requests follow the chosen minimization and retention rules. |

Before implementation, decide whether the API extracts text first or hands off a temporary file reference. Confirm the draft upload limits, provider eligibility and data handling, temporary input lifetime, and idempotency expiry. Define deletion after terminal outcomes and account removal. Keep resume inputs within the eligible provider chain documented in the [AI provider notes](../ai-providers.md#how-compass-plans-to-use-them).
