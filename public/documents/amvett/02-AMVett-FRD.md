# Functional Requirements Document (FRD)

## AMVett — Recruitment Management and Resume Screening

| Document control | |
|---|---|
| Document ID | AMV-FRD-001 |
| Version | 1.0 |
| Status | Completed documentation |
| Prepared by | Ayush Mahale |
| Date | 11 December 2026 |
| Product | AMVett Local Edition |
| Basis | Implemented routes, components, data model and Local Edition configuration |
| Related documents | BRD, Stakeholder Analysis, User Stories, Process Analysis, UAT Plan |

> **Scope note.** This FRD describes behaviour that exists in the AMVett codebase. It does not describe a future release, a client-specific configuration or a cloud service. Items that are not implemented are listed as out of scope.

## 1. System overview

AMVett is a single-company, multi-user recruitment workspace. It runs on a Windows computer and stores its data in a local PostgreSQL database. A background worker processes resume batches. Resume files are stored in a local folder. OCR runs locally through Tesseract. The Local Edition does not call a cloud AI service, hosted OCR service, email service or payment provider.

### 1.1 Architecture summary

| Layer | Implementation | Responsibility |
|---|---|---|
| Web application | Next.js 15 App Router, React 19, TypeScript | Screens, route handlers and server-rendered pages. |
| Authentication | NextAuth credentials provider with signed JWT sessions | Sign-in, session tenant and role claims. |
| Data | PostgreSQL with Prisma 6 | Jobs, candidates, applications, resumes, scores, screening, users, audit and system records. |
| Background processing | Postgres-backed job queue and separate worker | Resume batches, extraction and scoring. |
| Text extraction | PDF text extraction, DOCX conversion, plain text and Markdown readers | Readable document text. |
| OCR | Local Tesseract | Scanned and photographed resumes. |
| Local AI layer | Deterministic local parser and heuristic provider | Job analysis, profile extraction and question generation without a cloud call. |
| Storage | Local filesystem, optionally S3-compatible in non-local editions | Original resume files. |
| Licensing | Ed25519-signed licence file verified offline | Seats, workstations, active jobs and feature entitlements. |
| Runtime | Local supervisor and system page | Worker health, backup, restore, LAN mode and restart. |

### 1.2 Deployment modes

| Mode | Description | Data location |
|---|---|---|
| Single PC | Application, database, worker, OCR and resume storage run on one computer. | Local data folder on that computer. |
| Office LAN | One computer hosts AMVett; other office computers open it through a private network address. | One database and one resume store on the host computer. |
| Cloud edition | Legacy deployment option. Not the default and not described as the Local Edition. | External infrastructure. |

> The Local Edition is the product described in this FRD. Cloud-edition settings are ignored or hard-disabled in local mode.

## 2. User roles

| Role | Access | Typical tasks | Restrictions |
|---|---|---|---|
| Owner | Full workspace access; team, licence and system pages. | Create company, add users, manage jobs, review candidates, import licence, back up and restore. | Bound by licence seat and active-job limits. |
| Recruiter | Workspace access for jobs, candidates, screening and notes. | Create jobs, upload resumes, review scores, shortlist and add notes. | Cannot open owner-only licence or system pages. |
| System administrator | Owner-like access to system and licence functions. | Diagnose worker, storage, licence and runtime state. | Intended for the installation administrator; not a separate customer-facing persona. |
| Candidate | Access only to a token-based screening answer page. | Read one screening question and submit one answer. | No account, no job browsing and no candidate data access. |

### 2.1 Role rules

- The first account created on an installation becomes the owner.
- Registration and setup are available only while no administrator exists.
- Owner and system-administrator roles can add team members.
- Recruiter accounts cannot open system or licence administration pages.
- Tenant identity is read from the signed session, never from a client-supplied tenant ID.
- A signed-in user can read only records that belong to the same company.

## 3. Functional requirements

### 3.1 Setup, authentication and access

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FR-001 | On a fresh installation, the product shall show a setup flow that creates one company and one owner account. | Must | UAT-TC-001 |
| FR-002 | The product shall block setup and registration after the first administrator exists and redirect to sign-in. | Must | UAT-TC-001 |
| FR-003 | The product shall authenticate a user with email and password and create a signed session. | Must | UAT-TC-002 |
| FR-004 | The product shall reject invalid credentials, inactive accounts and missing credentials with a generic sign-in error. | Must | UAT-TC-003 |
| FR-005 | The product shall include the user's company and role in the session. | Must | UAT-TC-002, UAT-TC-005 |
| FR-006 | The product shall deny workspace pages to unauthenticated visitors and redirect them to sign-in. | Must | UAT-TC-029 |
| FR-007 | The product shall restrict licence and system pages to owner and system-administrator roles. | Must | UAT-TC-005 |
| FR-008 | The product shall scope every job, candidate, resume, note, score and screening query to the signed-in user's company. | Must | UAT-TC-029 |
| FR-009 | An owner shall be able to add a recruiter or owner account with a name, email and role. | Must | UAT-TC-004 |
| FR-010 | The product shall enforce the licence seat limit and explain the block when all seats are used. | Must | UAT-TC-004 |

### 3.2 Job management and analysis

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FR-011 | A recruiter shall be able to create a job with a title and a job description of at least 50 characters. | Must | UAT-TC-006 |
| FR-012 | The product shall reject a job description shorter than 50 characters or a title shorter than 2 characters. | Must | UAT-TC-007 |
| FR-013 | The product shall store optional department, location, employment type and description fields. | Should | UAT-TC-006 |
| FR-014 | The product shall support draft, open and closed job states and allow an open job to be closed or reopened. | Must | UAT-TC-006 |
| FR-015 | The product shall analyse the job description into a summary, required skills, preferred skills, minimum years of experience, education requirement, certifications and custom criteria. | Must | UAT-TC-006 |
| FR-016 | The product shall enforce the licence active-job limit before creating a job. | Must | UAT-TC-006 |

### 3.3 Resume upload and processing

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FR-017 | A recruiter shall be able to upload one or more resumes against a specific job. | Must | UAT-TC-008 |
| FR-018 | The product shall accept PDF, DOCX, TXT, MD, PNG, JPG, JPEG and WEBP files. | Must | UAT-TC-008 to UAT-TC-010 |
| FR-019 | The product shall reject unsupported file types with a per-file error and continue with valid files. | Must | UAT-TC-011 |
| FR-020 | The product shall reject a file larger than 10 MB with a per-file error. | Must | UAT-TC-012 |
| FR-021 | The product shall reject a batch larger than 100 files. | Must | UAT-TC-013 |
| FR-022 | The product shall reject empty files and files that cannot be stored. | Must | UAT-TC-011 |
| FR-023 | The product shall create a candidate, resume record and application for each accepted file. | Must | UAT-TC-008 |
| FR-024 | The product shall set the new application to `NEW` with processing status `QUEUED`. | Must | UAT-TC-014 |
| FR-025 | The product shall enqueue a background resume batch rather than processing the upload inside the request. | Must | UAT-TC-014 |
| FR-026 | The worker shall extract text from readable PDFs and DOCX files. | Must | UAT-TC-015 |
| FR-027 | The worker shall use OCR when a document has no usable text layer or is an image. | Should | UAT-TC-010 |
| FR-028 | The worker shall extract candidate name, email, phone, education, experience, skills, certifications, companies, projects and summary. | Must | UAT-TC-015 |
| FR-029 | The product shall store the extraction method, OCR use, OCR attempt count, extraction confidence, name confidence and extraction status. | Must | UAT-TC-016 |
| FR-030 | The worker shall retry a failed processing job with exponential backoff up to three attempts, then mark the application `FAILED` and store an error. | Must | UAT-TC-017 |
| FR-031 | The product shall show a visible failed state and the processing error to the recruiter. | Must | UAT-TC-017 |
| FR-032 | The product shall enforce the company storage ceiling before storing a batch and shall never delete existing resumes to make room. | Must | UAT-TC-012 |

### 3.4 Match scoring

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FR-033 | The product shall calculate a 0–100 match score for each processed candidate against the job criteria. | Must | UAT-TC-018 |
| FR-034 | The score shall use six weighted categories: required skills 40%, preferred skills 15%, experience 20%, education 10%, certifications 10% and job-specific criteria 5%. | Must | UAT-TC-018 |
| FR-035 | The score shall be deterministic and shall not use a language model in the score path. | Must | UAT-TC-018 |
| FR-036 | The score shall not receive name, email, phone, photo, age, location or other protected characteristics. | Must | UAT-TC-019 |
| FR-037 | The product shall store and display the total score, category scores, weights, reasons, matched items, gaps, strengths, summary and bias note. | Must | UAT-TC-018 |
| FR-038 | The product shall show a neutral category score when a job does not specify criteria for that category. | Should | UAT-TC-018 |
| FR-039 | The product shall show a clear summary band: strong, good, partial or weak match. | Should | UAT-TC-018 |

### 3.5 Candidate management

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FR-040 | The product shall show candidates for a job with rank, name, contact details, score, status, experience, top skills, screening state and processing state. | Must | UAT-TC-020 |
| FR-041 | A recruiter shall be able to search by candidate name, email, skill or company. | Must | UAT-TC-020 |
| FR-042 | A recruiter shall be able to filter by status and minimum score, and sort by score, experience or newest. | Must | UAT-TC-020 |
| FR-043 | The product shall paginate the candidate list at 25 rows per page by default. | Should | UAT-TC-020 |
| FR-044 | A recruiter shall be able to open a candidate record with extracted profile, resume preview, score breakdown, extraction details, screening panel and notes. | Must | UAT-TC-015 |
| FR-045 | A recruiter shall be able to select up to five candidates and compare their scores and categories side by side. | Should | UAT-TC-020 |
| FR-046 | A recruiter shall be able to add a private note to an application. | Should | UAT-TC-020 |
| FR-047 | A recruiter shall be able to delete a candidate's resume after explicit confirmation. | Should | UAT-TC-017 |
| FR-048 | On resume deletion, the product shall delete the file and resume record; if the candidate has only one application, it shall delete the candidate and related records; otherwise it shall reset the extracted profile and keep the other applications. | Should | UAT-TC-017 |

### 3.6 Screening

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FR-049 | A recruiter shall be able to generate screening questions for an application. | Must | UAT-TC-023 |
| FR-050 | The number of questions shall follow the plan or licence setting: 3 for Starter, 5 for Professional and 10 for Agency, with 5 as the fallback. | Should | UAT-TC-023 |
| FR-051 | The product shall store each question with a unique random token and status `READY`. | Must | UAT-TC-023 |
| FR-052 | The product shall compose a ready-to-send message with the questions, answer links and a clear local-network caveat when the links are loopback addresses. | Must | UAT-TC-023 |
| FR-053 | The product shall allow the recruiter to copy the message or download it as a `.txt` file. | Must | UAT-TC-023 |
| FR-054 | The product shall not send email, contact the candidate or mark the message as sent or delivered. | Must | UAT-TC-023 |
| FR-055 | A candidate shall be able to open a token link and read one question without signing in. | Should | UAT-TC-024 |
| FR-056 | A candidate shall be able to submit one answer of 1–4,000 characters per question. | Should | UAT-TC-024 |
| FR-057 | The product shall reject a second answer to the same question. | Should | UAT-TC-025 |
| FR-058 | The product shall mark the application screening status `ANSWERED` only when every question for that application is answered. | Must | UAT-TC-024 |
| FR-059 | Regenerating questions shall remove only unanswered `READY` or `NOT_SENT` questions and shall keep answered questions. | Should | UAT-TC-023 |

### 3.7 Reporting, licensing and system operation

| ID | Requirement | Priority | Verification |
|---|---|---|---|
| FR-060 | The product shall export candidate and score data to CSV when the licence includes advanced reporting. | Should | UAT-TC-026 |
| FR-061 | The CSV shall include rank, name, email, phone, score, status, screening, processing, experience, education, skills, certifications, companies, category scores and match summary. | Should | UAT-TC-026 |
| FR-062 | The product shall verify a signed licence file offline and reject malformed, tampered, unknown-key, unknown-plan, unsupported-version, expired or inconsistent licences. | Must | UAT-TC-030 |
| FR-063 | The product shall enforce licence limits for users and active jobs and gate licensed features. | Must | UAT-TC-004, UAT-TC-026 |
| FR-064 | The product shall keep existing data readable when no valid licence is installed. | Must | UAT-TC-030 |
| FR-065 | An administrator shall be able to create a local backup containing the database, resumes, licence and settings. | Must | UAT-TC-027 |
| FR-066 | An administrator shall be able to restore a backup after explicit confirmation, with a safety copy of the current state taken first. | Must | UAT-TC-028 |
| FR-067 | The product shall show worker health, queue depth, storage use, database status, data locations and licence state. | Should | UAT-TC-027 |
| FR-068 | The product shall support single-PC and private office-LAN modes and show the address for other office computers. | Should | UAT-TC-027 |
| FR-069 | The product shall record audit events for job creation, uploads, candidate processing, shortlisting, screening, licence changes and system actions. | Should | UAT-TC-021 |
| FR-070 | The product shall not send telemetry, candidate data, resumes or logs to an external service in the Local Edition. | Must | UAT-TC-029 |

## 4. Non-functional requirements

| ID | Quality attribute | Requirement | Verification |
|---|---|---|---|
| NFR-001 | Local-first operation | Daily recruitment work shall not require an internet connection. | UAT-TC-001, UAT-TC-030 |
| NFR-002 | Data isolation | Every tenant-scoped query shall use the session company and shall not trust client input. | UAT-TC-029 |
| NFR-003 | Authentication | Passwords shall be bcrypt-hashed; sessions shall be signed httpOnly JWTs with a seven-day maximum age. | Code review, UAT-TC-002 |
| NFR-004 | Authorisation | Owner-only pages and actions shall reject recruiter accounts. | UAT-TC-005 |
| NFR-005 | Upload validation | File type, extension, size, empty-file and batch-count checks shall run before storage. | UAT-TC-011 to UAT-TC-013 |
| NFR-006 | Storage protection | The company storage ceiling shall be checked before a batch is stored; existing files shall not be deleted automatically. | UAT-TC-012 |
| NFR-007 | Rate limiting | Authentication, uploads, screening, notes, team and job endpoints shall use database-backed rate limits. | Code review, abuse test |
| NFR-008 | Error handling | Route handlers shall return consistent JSON errors without stack traces. | UAT-TC-003, UAT-TC-007 |
| NFR-009 | Logging | The application shall write structured logs with request identifiers. | Code review |
| NFR-010 | Background processing | Resume batches shall run outside the request, with atomic claims and retry with backoff. | UAT-TC-014, UAT-TC-017 |
| NFR-011 | Worker visibility | The system page shall show whether the processing worker is online, stale or never started. | UAT-TC-027 |
| NFR-012 | Auditability | Key state changes shall create audit events with actor, tenant and data. | UAT-TC-021 |
| NFR-013 | Performance | Candidate list and detail screens shall remain interactive on the documented office hardware. No production benchmark is claimed. | UAT-TC-020 |
| NFR-014 | Usability | A recruiter shall complete the core upload-to-shortlist flow without formal training. This is a UAT target, not a measured result. | UAT-TC-008 to UAT-TC-022 |
| NFR-015 | Compatibility | The Local Edition shall support Windows 10 and 11, 64-bit, with a current browser. | UAT environment check |
| NFR-016 | Backup and recovery | The administrator shall be able to back up and restore without a terminal. | UAT-TC-027, UAT-TC-028 |
| NFR-017 | Offline licensing | Licence verification shall not require a licence server or network call. | UAT-TC-030 |
| NFR-018 | Privacy | The Local Edition shall not use cloud AI, hosted OCR, cloud storage, telemetry or candidate email. | UAT-TC-029 |
| NFR-019 | Maintainability | Modules shall separate authentication, tenancy, storage, queue, AI, scoring, licensing and runtime concerns. | Code review |
| NFR-020 | Data deletion | Resume deletion shall require explicit confirmation and shall follow the documented candidate/application rules. | UAT-TC-017 |
| NFR-021 | Accessibility | Core forms shall use labels, keyboard-reachable controls and visible focus. A formal WCAG audit is not claimed. | Manual review |
| NFR-022 | Data retention | The customer shall define retention; the product shall provide deletion and backup controls. | Policy review, UAT-TC-017 |

## 5. System workflows

### 5.1 First-run setup

1. The installer starts the local application and opens the browser.
2. The setup page checks whether an administrator exists.
3. The owner enters company name, name, email and a password of at least eight characters.
4. The product creates the company and owner account.
5. The owner signs in.
6. The owner may import a signed `.lic` file or skip and import later.
7. The dashboard opens.

### 5.2 Job creation and analysis

1. The recruiter opens **New job**.
2. The recruiter enters a title, pastes the job description and optionally adds department, location and employment type.
3. The product validates the title and the 50-character minimum description.
4. The product checks the licence active-job limit.
5. The local AI layer analyses the description into structured criteria.
6. The product stores the job and criteria.
7. The job detail page shows the summary, required and preferred skills, experience, education, certifications and custom criteria.

### 5.3 Resume upload and processing

1. The recruiter opens a job and chooses files.
2. The product validates count, type, size and empty files.
3. The product checks company storage capacity.
4. For each valid file, the product creates a candidate, stores the file, creates a resume record and creates an application with status `NEW` and processing `QUEUED`.
5. The product enqueues a resume batch.
6. The worker claims the job, consumes quota, extracts text, runs OCR when needed, extracts the profile, scores the candidate and stores the breakdown.
7. The candidate list polls processing counts until completed or failed.
8. A failed item shows `FAILED` and the stored error.

### 5.4 Candidate review and shortlisting

1. The recruiter opens the job candidate list.
2. The recruiter searches, filters or sorts.
3. The recruiter opens a candidate record.
4. The recruiter reviews the extracted profile, resume, match breakdown and extraction details.
5. The recruiter adds a note if needed.
6. The recruiter changes the status to under review, shortlisted, interview or rejected.
7. The product stores the status and records an audit event.
8. The dashboard and job list reflect the new counts.

### 5.5 Screening generation and answer

1. The recruiter opens a candidate and selects **Generate screening message**.
2. The product generates questions from the job and candidate profile.
3. The product stores each question with a unique token and status `READY`.
4. The product composes a message with questions and answer links.
5. The recruiter copies the message or downloads it as `.txt` and sends it from their own email or WhatsApp.
6. The candidate opens an answer link, reads the question and submits an answer.
7. The product stores the answer, marks the question `ANSWERED`, and marks the application `ANSWERED` when all questions are answered.
8. The recruiter sees the answer on the candidate record.

### 5.6 Backup and restore

1. The administrator opens **System**.
2. The administrator creates a backup with an optional note.
3. The product writes one archive with the database, resumes, licence and settings.
4. The administrator selects a backup to restore.
5. The product requires explicit confirmation and takes a safety copy of the current state.
6. The product restores the archive and restarts local services.

## 6. Input and output requirements

### 6.1 Inputs

| Input | Fields and rules | Validation |
|---|---|---|
| Company setup | Company name, owner name, email, password | Required; password at least 8 characters; setup only before the first admin. |
| Sign-in | Email, password | Required; invalid or inactive account rejected. |
| Team member | Name, email, role | Name 2–120 characters; valid email; role owner or recruiter; unique email; seat limit. |
| Job | Title, job description, optional department, location, employment type | Title 2–200 characters; description 50–60,000 characters; active-job limit. |
| Resume file | PDF, DOCX, TXT, MD, PNG, JPG, JPEG, WEBP | Maximum 10 MB per file; maximum 100 files per upload; non-empty; allowed type or extension. |
| Candidate status | One of `NEW`, `UNDER_REVIEW`, `SHORTLISTED`, `REJECTED`, `INTERVIEW` | Enum validation. |
| Screening answer | Text | 1–4,000 characters; one answer per token. |
| Note | Text | Required; stored against the application and author. |
| Licence | `.lic` file text | Signature, key, plan, version, expiry and consistency checks. |
| Backup | Selected archive and confirmation | Archive must exist; restore requires explicit confirmation. |

### 6.2 Outputs

| Output | Contents | Format |
|---|---|---|
| Candidate list | Rank, candidate, score, status, experience, top skills, screening state, processing state | Web table |
| Candidate record | Extracted profile, resume preview, score breakdown, extraction details, screening panel, notes | Web page |
| Score breakdown | Total, six categories, weights, reasons, matched, missing, strengths, gaps, summary, bias note | Web panels |
| Screening message | Greeting, job title, numbered questions, answer links, reply instruction, local-network caveat | Copyable text or `.txt` |
| CSV export | 20 columns including rank, contact, score, status, screening, processing, profile fields and category scores | `text/csv` download |
| System status | Worker, queue, database, storage, licence, data paths, LAN address, last backup | Web page |
| Backup archive | Database, resumes, licence, settings | Local archive file |
| Audit event | Tenant, actor, event type, data, timestamp | Database record |

## 7. Error handling

| Condition | Product behaviour | User-visible result |
|---|---|---|
| No session on a workspace page | Redirect to sign-in. | Sign-in page. |
| Record belongs to another company | Not found. | No candidate data is returned. |
| Wrong email or password | Generic sign-in failure. | "Invalid email or password." |
| Inactive account | Sign-in refused. | Generic sign-in failure. |
| Job description too short | Validation error. | Field-level or form error. |
| Unsupported file type | File rejected; other valid files continue. | Per-file error in the upload result. |
| File over 10 MB | File rejected. | Per-file size error. |
| More than 100 files | Whole batch rejected before storage. | Maximum-files message. |
| Empty file | File rejected. | Empty-file error. |
| Storage ceiling reached | Whole batch rejected before any file is stored. | Storage-limit message; existing resumes remain. |
| File storage failure | Candidate record rolled back for that file. | "Failed to store file" for that file. |
| Processing failure | Retry with backoff up to three attempts, then `FAILED`. | Failed state and error on the candidate record. |
| Worker offline | Jobs stay queued. | System page shows worker stopped; recruiter sees queued state. |
| Screening question already answered | Answer rejected. | "This question has already been answered." |
| Expired or unknown screening token | Not found. | Link unavailable page. |
| Licence missing or invalid | Licensed features blocked; data remains readable. | Licence status and clear message. |
| Seat limit reached | New user blocked. | Licence seat message. |
| Active-job limit reached | New job blocked. | Active-job limit message. |
| Restore requested | Confirmation required; safety copy taken first. | Confirmation panel and restore result. |
| Runtime controls unavailable | Controls explain the supervisor is not running. | Informational message, no false success. |

## 8. Business rules

| ID | Rule |
|---|---|
| BR-001 | One installation serves one company. Setup is available only before the first administrator exists. |
| BR-002 | The company identity comes from the signed session, never from a request body or query string. |
| BR-003 | Owner and system-administrator roles can access licence and system pages; recruiters cannot. |
| BR-004 | A candidate application belongs to exactly one job and one candidate. |
| BR-005 | A candidate can have more than one application, one per job. |
| BR-006 | The score weights are fixed at 40% required skills, 15% preferred skills, 20% experience, 10% education, 10% certifications and 5% job-specific criteria. |
| BR-007 | The score is deterministic and does not use a language model. |
| BR-008 | Identity fields and protected characteristics are not scoring inputs. |
| BR-009 | The product does not auto-reject or auto-hire. A recruiter selects the status. |
| BR-010 | A screening message is `READY`, not `SENT`. The Local Edition never sends email. |
| BR-011 | A candidate can answer each screening question once. |
| BR-012 | The application screening status becomes `ANSWERED` only when every question is answered. |
| BR-013 | Regenerating screening questions removes only unanswered `READY` or `NOT_SENT` questions. Answered questions are kept. |
| BR-014 | CSV export requires the `advanced_reports` licence feature. |
| BR-015 | A missing or expired licence keeps existing data readable; licensed actions are blocked. |
| BR-016 | A seat or active-job limit is a hard block with a clear message. |
| BR-017 | The company storage ceiling is checked before storage; existing resumes are never deleted automatically. |
| BR-018 | Deleting a resume deletes the file and resume record. If it is the candidate's only application, the candidate is deleted; otherwise the extracted profile is reset. |
| BR-019 | A backup restore requires explicit confirmation and a safety copy of the current state. |
| BR-020 | The Local Edition does not use cloud AI, hosted OCR, cloud storage, telemetry or online payments. |
| BR-021 | The Local Edition does not send candidate email, even when an SMTP setting exists in the environment. |
| BR-022 | Screening links are bearer tokens. In local mode they work only for devices that can reach the host address. |
| BR-023 | Audit events are written for key actions, including job creation, uploads, status changes, screening generation, licence import and system actions. |
| BR-024 | A job can be draft, open or closed. Only open jobs count toward the active-job limit. |
| BR-025 | A candidate list page shows 25 rows by default and allows up to 100 rows per API request. |
| BR-026 | Candidate comparison supports two to five selected applications. |
| BR-027 | Interview question generation is a separate licensed capability and is not part of the six required screening stories. |

## 9. Data model summary

| Entity | Purpose | Key relationships |
|---|---|---|
| Tenant | The recruitment company. | Has users, jobs, candidates, applications, resumes, notes, jobs, audit events. |
| User | A sign-in account with a role. | Belongs to one tenant; can create jobs and notes. |
| Job | A role with description and analysed criteria. | Belongs to a tenant; has applications and screening questions. |
| Candidate | A person represented by extracted profile data. | Belongs to a tenant; can have multiple applications and resumes. |
| Application | The link between a candidate and a job. | Unique per job and candidate; holds status, score and screening state. |
| Resume | An uploaded file and extraction metadata. | Belongs to a candidate, tenant and optional job. |
| ScreeningQuestion | A generated question with a token. | Belongs to an application, candidate, job and tenant. |
| Note | A private recruiter note. | Belongs to an application, candidate or job and an author. |
| Event | An audit record. | Belongs to a tenant and optional actor. |
| BackgroundJob | A queued resume batch or candidate process. | Belongs to a tenant; holds attempts, lock and result. |
| WorkerHeartbeat | Worker health snapshot. | One row per installation. |
| Plan / Billing / Usage | Commercial plan and usage records. | Tenant-scoped; billing is disabled in the Local Edition. |

## 10. Out-of-scope behaviour

The following are not implemented and must not be described as product behaviour:

- automatic candidate rejection;
- automatic offer generation;
- email delivery from the Local Edition;
- cloud AI or hosted OCR in the Local Edition;
- job-board integration;
- candidate login accounts;
- multi-company hosting on one installation;
- native mobile applications;
- payroll or onboarding;
- measured accuracy, time-saving or revenue claims.

## 11. Verification approach

Functional requirements are verified through a combination of:

1. **Code and schema review** for implemented routes, validation, tenancy and data model.
2. **Unit and integration tests** already present in the product for scoring, extraction, rate limiting, CSV and licence signatures.
3. **Batch ingestion evidence** from the recorded technical test report, used as engineering evidence rather than UAT.
4. **UAT execution** using the separate UAT plan. Until UAT is executed, no requirement is marked as user-accepted.

## 12. Document limitations

- This FRD is reconstructed from the implemented product, not from an original client specification.
- Performance and usability thresholds are UAT targets, not measured results.
- The UAT document contains blank actual-result fields until tests are run.
- The product is an independent project. No customer, revenue or adoption claim is made.
