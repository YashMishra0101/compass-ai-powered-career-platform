# AI Resume Analyzer

[Back to ER diagrams](README.md)

`ResumeScan` and `ResumeAnalysis` are proposed. Each scan belongs to a single user and represents one submission. A new scan creates a new history entry.

```mermaid
erDiagram
    User ||..o{ ResumeScan : owns
    ResumeScan ||..o| ResumeAnalysis : produces

    ResumeScan {
        uuid id PK
        uuid userId FK
        enum status
        datetime createdAt
        datetime completedAt "set on success or failure"
        string failureCode "optional"
    }
    ResumeAnalysis {
        uuid id PK
        uuid scanId FK, UK
        json extractedProfile
        json feedback
        json matchAssessment "optional"
        json searchQueries
        datetime createdAt
    }
```

- A queued, processing, or failed scan has no analysis. A completed scan has one validated result. The unique scan reference prevents a retry from creating a second analysis for the same scan.
- The structured result holds extracted information, strengths, areas for improvement, and 15 copyable search queries grouped into job search, interview preparation, and interview experiences. The job description is optional, so a scan can complete without a match assessment. Structured fields are proposed as a starting point for results read together. Their validation schema and versioning still need design.
- The original PDF and job description are inputs. Keep the PDF temporarily and minimize what goes to model providers. Before implementing the worker, decide whether the API extracts text first or hands a short-lived file reference to the worker. Define which input data, if any, must survive a retry, and when it is deleted. See [background job data](background-jobs.md).
- Scan history and analysis output may contain personal information. Scope access to the owner. Define what extracted information should be retained, how it is removed on account deletion, and what provider data terms allow before sending real resumes.

The proposed JSON feedback field holds strengths and improvements together. The API returns those fields separately. A nullable failure code supports the public failure summary. Deduplication metadata for client retries and its retention still need a persistence decision.

**Verify during implementation.** Cover scans with and without a job description, invalid structured output, a retry after a successful write, and another user trying to read the scan history. Verify cleanup when a scan succeeds, fails, or is deleted.
