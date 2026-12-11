# Business Requirements Document (BRD)

## AMVett — Recruitment Management and Resume Screening

| Document control | |
|---|---|
| Document ID | AMV-BRD-001 |
| Version | 1.0 |
| Status | Completed documentation |
| Prepared by | Ayush Mahale |
| Date | 11 December 2026 |
| Product | AMVett Local Edition |
| Basis | AMVett source code, database schema, Local Edition guides and batch test report |
| Related documents | FRD, Stakeholder Analysis, User Stories, Process Analysis, UAT Plan |

> **Evidence note.** This BRD describes requirements for a product that has been built. It does not claim customer interviews, adoption, revenue, cost savings or measured business outcomes. Where a statement is an assumption, it is labelled as an assumption. Where a target has not been measured, it is labelled as a target.

## 1. Executive summary

AMVett is a locally deployed recruitment workspace for recruitment agencies and internal HR teams. It brings job creation, resume intake, candidate extraction, match scoring, screening, shortlisting, notes and reporting into one customer-controlled system.

The product is designed for teams that handle a high volume of candidate documents but do not want day-to-day recruitment work to depend on a vendor cloud service. AMVett runs on a Windows computer or a private office network. Candidate records, resume files, scores and screening answers remain on the customer's premises.

The implemented product supports:

- a first-run setup that creates one company and an owner account;
- owner, recruiter and system-administrator access boundaries;
- job creation with job-description analysis;
- batch resume upload in PDF, DOCX, TXT, MD and image formats;
- text extraction and OCR for scanned or photographed resumes;
- a deterministic 0–100 match score with a transparent category breakdown;
- candidate search, filtering, comparison, notes and pipeline status;
- screening-question generation and a ready-to-send message;
- candidate answer links with one answer per question;
- CSV export, offline licensing, backup and restore, and single-PC or office-LAN operation.

The business requirements below define why these capabilities exist and what the product must achieve. The FRD defines how the product implements them.

## 2. Business problem

### 2.1 Problem context

Recruitment agencies and in-house HR teams receive candidate documents from many sources: email attachments, job boards, messaging apps, downloads and forwarded files. Before a recruiter can judge a candidate, someone must open each document, find the relevant details and decide whether it deserves further review.

The repetitive first pass is only part of the problem. The decision trail is often fragmented:

- the role a candidate was considered for may live in an inbox;
- the reason for shortlisting may live in a personal note;
- the screening conversation may live in a separate email thread;
- the final pipeline state may live in a spreadsheet that is not linked to the resume.

When a colleague takes over, or when a manager asks for status, the team must reconstruct the history from several places.

Smaller agencies also have a data-control concern. Sending every resume to a third-party service, or depending on an internet connection for daily work, is not always acceptable. Some teams want the product, the database and the candidate files on their own computer.

### 2.2 Problem statement

> Recruitment teams need one locally controlled place to receive, screen, shortlist and track candidates, without losing the recruiter's judgement or the reason behind each decision.

### 2.3 Problem boundaries

This problem statement is a design rationale for an independently built product. It is not based on a measured client baseline. The project does not claim that every agency works in the same way, or that the assumed manual workflow is universal.

## 3. Business objectives

| ID | Objective | Why it matters | Evidence of achievement |
|---|---|---|---|
| BO-01 | Bring resume intake and candidate records into one role-oriented workflow. | Reduces the need to reconstruct a candidate's history from inboxes and folders. | A candidate record is created against a job and remains linked to the job, resume, score and status. |
| BO-02 | Reduce repetitive first-pass reading. | Gives the recruiter more time for judgement and candidate contact. | Extracted profile, match score and ranked list are available before manual review. |
| BO-03 | Keep the recruiter in control of shortlisting. | A score must support a decision, not replace it. | The product records a recruiter-selected status; it does not auto-reject. |
| BO-04 | Make pipeline state visible for each open role. | Improves handover and status reporting. | Dashboard and job view show counts by status and candidate-level state. |
| BO-05 | Keep candidate data on the customer's infrastructure. | Addresses data-control and offline-operation needs. | Local database, local resume storage, local OCR and no telemetry in the Local Edition. |
| BO-06 | Make the product installable and licensable without a cloud account. | Allows a small team to operate the product on its own computer. | Windows installer, offline signed licence, local backup and restore. |
| BO-07 | Make scoring explainable and reproducible. | A recruiter must be able to see why a candidate received a score. | Every score has category weights, category scores, reasons, matched items and gaps. |
| BO-08 | Protect candidate dignity and reduce obvious bias risk. | Identity fields should not change a match score. | The scoring input excludes name, email, phone and protected characteristics. |

### 3.1 Objective guardrails

The objectives are qualitative. No percentage reduction, time saving, revenue increase or adoption target is claimed. Those numbers require a real customer baseline and a measured pilot, which this independent project does not have.

## 4. Project scope

### 4.1 In scope

| Area | Included capability |
|---|---|
| Installation and setup | First-run company and owner creation; optional licence import; local operation. |
| Authentication | Email and password sign-in; signed session; disabled-account rejection. |
| Access control | Owner, recruiter and system-administrator roles; tenant-scoped data access. |
| Team management | Owner adds recruiters or owners; seat limit from the installed licence. |
| Job management | Create, view, close and reopen jobs; store the original job description. |
| Job analysis | Extract a summary, required and preferred skills, minimum experience, education, certifications and job-specific criteria. |
| Resume intake | Batch upload against a job; supported document and image formats; per-file validation. |
| Resume processing | Background queue; text extraction; OCR for scans and photos; retry and failure states. |
| Candidate extraction | Name, contact details, education, experience, skills, certifications, companies, projects and summary. |
| Match scoring | Deterministic 0–100 score; six weighted categories; transparent breakdown. |
| Candidate management | Search, filter, sort, paginate, open a candidate, add notes, change status, compare up to five candidates. |
| Screening | Generate questions and a ready-to-send message; copy or download it; record candidate answers through unique links. |
| Shortlisting | New, under review, shortlisted, interview and rejected states. |
| Reporting | CSV export of candidate and score data when the licence allows it. |
| Licensing | Offline signed licence; user, workstation, active-job and feature entitlements. |
| System operation | Worker health, storage use, single-PC or office-LAN mode, backup, restore and restart. |
| Audit | Recorded events for key actions such as job creation, uploads, shortlisting and licence changes. |

### 4.2 Out of scope

The following items are outside the current product scope. They are not promised by this BRD.

- Payroll, offer letters, contracts, onboarding and exit management.
- Background checks, reference checks and identity verification.
- Job-board sourcing, advertising, candidate sourcing or talent-pool marketing.
- A full candidate self-service portal. Candidates only receive token-based screening answer pages.
- Automatic email delivery. The Local Edition never sends email to candidates.
- Automatic rejection or automatic hiring decisions.
- Cloud sync, multi-site replication or a hosted SaaS edition.
- Native mobile applications.
- Paid AI, paid OCR, paid storage or online payment processing in the Local Edition.
- Financial ROI, production performance benchmarks or customer-satisfaction claims.

### 4.3 Scope boundary statement

AMVett is a recruitment workflow and decision-support product. It is not a complete HR information system and it does not replace the recruiter's judgement.

## 5. Stakeholders

The stakeholder view below is derived from the product's roles, screens and documented operating model. No stakeholder interviews were conducted for this document. See the separate Stakeholder Analysis for the full power-interest assessment.

| Stakeholder | Interest in the project | Influence | Primary requirement |
|---|---|---|---|
| Recruiter | Daily screening, candidate review and shortlisting | High | A fast, clear workflow that preserves the reason for each decision. |
| Agency owner / administrator | Data control, user access, licence and installation | High | Local operation, clear limits and recoverable data. |
| Hiring stakeholder / manager | A reliable shortlist and interview-ready information | Medium | Concise candidate and score information without raw file handling. |
| Candidate | Fair consideration and controlled use of personal data | Low (does not operate the system) | Data stays with the agency; no automated rejection; screening answers are recorded accurately. |
| Implementation / support | Install, update, diagnose and recover the product | Low to medium | System health, logs, backup and restore without a terminal. |
| AMVett supplier / licensor | Issue and validate licences; support the installed product | Medium | Offline licence verification and clear entitlement limits. |
| Finance / procurement | Approve the purchase and understand the plan limits | Low to medium | Clear user, workstation and active-job limits. |
| Data protection / compliance reviewer | Confirm lawful and proportionate data handling | Medium | Local storage, access control, retention and deletion behaviour. |

## 6. Business requirements

Priorities use MoSCoW: **Must** is required for a useful release; **Should** is important but not a blocker; **Could** is desirable; **Won't** is explicitly excluded from this release.

| ID | Business requirement | Priority | Rationale | FRD reference |
|---|---|---|---|---|
| BR-01 | The product must support one company per installation, with the first account created as the owner. | Must | A local install belongs to one agency; anonymous users must not create a second workspace. | FR-001, FR-002 |
| BR-02 | The product must authenticate users with email and password and must reject disabled accounts. | Must | Candidate data must not be available to anonymous or deactivated users. | FR-003, FR-004 |
| BR-03 | The product must enforce owner, recruiter and system-administrator access boundaries. | Must | Team members need different levels of access to settings and candidate data. | FR-005 to FR-008 |
| BR-04 | An owner must be able to add team members, subject to the licence seat limit. | Must | A recruitment team needs more than one login without sharing credentials. | FR-009, FR-010 |
| BR-05 | A recruiter must be able to create and manage jobs with a stored job description. | Must | Every candidate decision must be tied to a role. | FR-011 to FR-014 |
| BR-06 | The product must analyse a job description into structured screening criteria. | Must | Consistent criteria are needed before candidates can be scored. | FR-015 |
| BR-07 | A recruiter must be able to upload resumes in batches against a job. | Must | Batch intake is the core replacement for manual filing. | FR-016 to FR-019 |
| BR-08 | The product must validate file type, file size and batch size before accepting files. | Must | Invalid or oversized files must not enter the processing queue. | FR-020, FR-021 |
| BR-09 | The product must extract a structured candidate profile from readable resumes. | Must | A recruiter needs usable candidate information, not only a stored file. | FR-022, FR-023 |
| BR-10 | The product must support OCR for scanned or photographed resumes. | Should | Many real resumes arrive as images or scans. | FR-024 |
| BR-11 | The product must show extraction method, confidence and failure state. | Must | The recruiter must know how much to trust the extracted data. | FR-025, FR-026 |
| BR-12 | The product must score candidates deterministically against job criteria. | Must | Recruiters need a consistent first-pass ranking. | FR-027, FR-028 |
| BR-13 | The match score must not use identity fields or protected characteristics. | Must | A candidate's name, contact details or photo must not change the score. | FR-029 |
| BR-14 | The product must show why a score was given, including weights, category scores and gaps. | Must | A score without an explanation cannot be reviewed or challenged. | FR-030, FR-031 |
| BR-15 | A recruiter must be able to review, search, filter, sort and compare candidates. | Must | Ranking is useful only when the recruiter can examine the pool. | FR-032 to FR-035 |
| BR-16 | A recruiter must be able to record a candidate status and see the pipeline state. | Must | The decision trail must stay with the candidate and the role. | FR-036 to FR-038 |
| BR-17 | A recruiter must be able to add private notes to a candidate application. | Should | Context and handover notes need a stable home. | FR-039 |
| BR-18 | The product must generate screening questions and a ready-to-send message. | Must | Screening should be consistent without requiring an email server. | FR-040, FR-041 |
| BR-19 | The product must never claim that a screening message was sent or delivered. | Must | The Local Edition does not send email; a false sent state would mislead the recruiter. | FR-042 |
| BR-20 | A candidate must be able to answer a screening question through a unique link, once per question. | Should | Written screening answers need a simple collection path. | FR-043, FR-044 |
| BR-21 | The product must record screening answers against the application and show when all answers are complete. | Must | The recruiter needs a complete, reviewable screening record. | FR-045 |
| BR-22 | A recruiter must be able to export candidate and score data to CSV when licensed. | Should | Teams need a portable record for reporting or review. | FR-046 |
| BR-23 | The product must verify a signed licence offline and enforce its entitlements. | Must | The product must be usable without a licence server or internet connection. | FR-047, FR-048 |
| BR-24 | The product must support local backup and restore with a safety copy before restore. | Must | Candidate data must be recoverable by the customer. | FR-049, FR-050 |
| BR-25 | The product must support single-PC and private office-LAN operation. | Should | Small teams may need more than one computer without a cloud service. | FR-051 |
| BR-26 | The product must record key audit events for traceability. | Should | A team needs to see who changed a job, candidate, licence or system state. | FR-052 |
| BR-27 | The product must keep existing candidate data readable when a licence is missing or expired. | Must | A licence problem must not destroy or hide the customer's records. | FR-053 |
| BR-28 | The product must not send candidate data, resumes, logs or telemetry outside the customer's computer in the Local Edition. | Must | Data control is a core reason for choosing the product. | FR-054 |
| BR-29 | The product must allow a resume to be deleted with an explicit confirmation. | Should | The customer needs a controlled way to remove personal data. | FR-055 |
| BR-30 | The product must show system health, worker status, storage use and data locations. | Should | Support must be possible without command-line access. | FR-056, FR-057 |

## 7. Assumptions

| ID | Assumption | Effect if false |
|---|---|---|
| A-01 | One AMVett installation serves one recruitment company. | Multi-company hosting would need a different tenancy and administration model. |
| A-02 | The customer provides a Windows 10 or 11 64-bit computer with a supported browser. | The Local Edition installer and runtime would need a different platform build. |
| A-03 | The customer has a lawful basis to process candidate data and will set its own retention policy. | The product's local storage and deletion tools would not by themselves make processing lawful. |
| A-04 | Resumes are supplied by candidates or collected by the agency through its normal channels. | The product does not source candidates or verify their identity. |
| A-05 | The local AI parser and Tesseract OCR are acceptable for the customer's document mix. | Poor scans may need better source documents or a different OCR provider. |
| A-06 | The recruiter reviews extracted data and makes the final decision. | The product is not designed for unattended auto-rejection. |
| A-07 | A private office LAN is available when more than one computer is used. | Office-LAN mode cannot work without a shared private network. |
| A-08 | The customer can store a backup on a USB drive, network drive or another computer. | A local-only backup will not protect against theft, fire or disk failure. |
| A-09 | UAT will be performed with representative recruiter and administrator users. | Usability and acceptance remain unverified. |
| A-10 | The customer accepts that the installer is not yet code-signed. | Windows SmartScreen will show a warning on first install. |

## 8. Constraints

| ID | Constraint | Source or reason |
|---|---|---|
| C-01 | The Local Edition targets Windows 10 and 11, 64-bit. | Documented Local Edition requirement. |
| C-02 | 8 GB RAM is recommended; 2 GB disk is needed for the application plus resume and backup space. | Documented Local Edition requirement. |
| C-03 | Normal work does not require an internet connection. | Local-first product decision. |
| C-04 | A resume file must be 10 MB or smaller. | Implemented configuration default. |
| C-05 | A single upload can contain at most 100 resumes. | Implemented configuration default. |
| C-06 | The default company storage ceiling is 1 GB and 5,000 stored resumes, adjustable by the supplier. | Implemented configuration default. |
| C-07 | User seats and active jobs are limited by the installed licence. | Implemented licence entitlement model. |
| C-08 | The product does not send email in the Local Edition. | Implemented product decision. |
| C-09 | The product does not use cloud AI, hosted OCR, cloud storage, telemetry or online payments in the Local Edition. | Implemented hard feature gates. |
| C-10 | The installer is not code-signed yet. | Documented known limitation. |
| C-11 | AMVett is not a Windows service; it starts when the user signs in. | Documented known limitation. |
| C-12 | LAN access from a second physical PC has not been tested by the developer. | Documented known limitation. |
| C-13 | A true power-loss reboot has not been tested end to end. | Documented known limitation. |
| C-14 | Backups are local by default. | Documented Local Edition behaviour. |
| C-15 | The product uses a signed offline licence file, not a licence server. | Implemented licensing design. |

## 9. Risks

Likelihood and impact are qualitative assessments for planning, not measured probabilities.

| ID | Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|---|
| R-01 | OCR or extraction produces incomplete data for poor-quality scans. | Medium | Medium | Show extraction method, confidence and partial/failed state; keep the original file; let the recruiter review and correct the decision. | Product owner |
| R-02 | A recruiter over-trusts the match score. | Medium | High | Show category weights, reasons, matched items and gaps; state that the score is decision support; keep the human decision. | Product owner |
| R-03 | Identity or protected characteristics influence a score. | Low | High | Scoring input excludes identity fields; bias-invariance unit test; visible bias note. | Engineering |
| R-04 | A worker stops and uploads remain queued. | Medium | Medium | Worker heartbeat, system status, retry with backoff and a clear restart path. | Engineering / support |
| R-05 | Local disk failure or accidental deletion loses data. | Medium | High | Backup and restore, safety copy before restore, retention of the latest 10 backups, guidance to copy backups off-machine. | Customer / support |
| R-06 | The licence seat or active-job limit blocks urgent work. | Medium | Medium | Show limits before the block; clear message; existing data remains readable; supplier can issue a larger licence. | Supplier / owner |
| R-07 | Office-LAN access is blocked by firewall or network configuration. | Medium | Medium | System page shows the address and firewall state; documented private-network-only rule. | Support |
| R-08 | Candidate data is processed without a lawful basis or kept too long. | Low to medium | High | Local control, access roles, deletion action, customer-owned retention policy. | Customer |
| R-09 | Windows SmartScreen warns during installation. | High | Low | Document the warning and the "More info → Run anyway" step; code signing is a future improvement. | Product owner |
| R-10 | UAT is not executed, so usability and acceptance remain unproven. | High | Medium | Treat UAT as a release gate; use the UAT plan and record actual results. | Product owner |
| R-11 | A restored backup overwrites newer data. | Low | High | Require explicit confirmation and take a safety copy before restore. | Engineering / admin |
| R-12 | A candidate answer link is shared outside the intended network. | Low | Medium | Links are random bearer tokens; local links only work on the office network; answers can only be submitted once. | Customer / engineering |

## 10. Success criteria

Success criteria are acceptance targets. They are not claims that the product has already passed. The UAT plan defines how each criterion will be checked.

| ID | Success criterion | Verification method | Current result |
|---|---|---|---|
| SC-01 | An owner can create the company, sign in and reach the dashboard without an internet connection. | UAT-TC-001, UAT-TC-002 | Not yet executed |
| SC-02 | A recruiter can create a job and see the analysed criteria. | UAT-TC-006 | Not yet executed |
| SC-03 | A recruiter can upload a valid batch and see queued, processing, completed or failed states. | UAT-TC-008 to UAT-TC-014 | Not yet executed |
| SC-04 | A readable resume produces a candidate profile with extraction method and confidence. | UAT-TC-015, UAT-TC-016 | Not yet executed |
| SC-05 | An unreadable resume fails honestly and does not appear as a successful extraction. | UAT-TC-017 | Not yet executed |
| SC-06 | A candidate receives a score with a visible category breakdown and no identity input. | UAT-TC-018, UAT-TC-019 | Not yet executed |
| SC-07 | A recruiter can search, filter and sort the candidate list. | UAT-TC-020 | Not yet executed |
| SC-08 | A shortlist decision persists and appears in the dashboard counts. | UAT-TC-021, UAT-TC-022 | Not yet executed |
| SC-09 | A screening message is generated without any "sent" claim. | UAT-TC-023 | Not yet executed |
| SC-10 | A candidate can answer once, and a second answer is rejected. | UAT-TC-024, UAT-TC-025 | Not yet executed |
| SC-11 | CSV export works when the licence includes reporting. | UAT-TC-026 | Not yet executed |
| SC-12 | Backup and restore work with a confirmation and safety copy. | UAT-TC-027, UAT-TC-028 | Not yet executed |
| SC-13 | An unauthenticated or unauthorised user cannot read candidate data. | UAT-TC-029 | Not yet executed |
| SC-14 | A missing licence blocks licensed features but keeps existing data readable. | UAT-TC-030 | Not yet executed |
| SC-15 | All UAT exit criteria are met before release sign-off. | UAT exit report | Not yet executed |

## 11. Dependencies

| ID | Dependency | Needed for |
|---|---|---|
| D-01 | Windows 10/11 64-bit computer with the AMVett installer. | Local installation and operation. |
| D-02 | Local PostgreSQL database service bundled with AMVett. | Candidate, job, score and audit records. |
| D-03 | Local resume storage folder. | Original resume files and processing. |
| D-04 | Tesseract OCR runtime. | Scanned and photographed resume extraction. |
| D-05 | Background processing worker. | Resume batches, extraction and scoring. |
| D-06 | Valid signed licence file. | Licensed features, seat and job limits. |
| D-07 | Browser access to the host or office-LAN address. | Recruiter use. |
| D-08 | Representative users and test data. | UAT execution and sign-off. |
| D-09 | Customer retention and backup policy. | Lawful and recoverable operation. |

## 12. Approval and sign-off

This is a template. No approval is claimed.

| Role | Name | Decision | Date | Notes |
|---|---|---|---|---|
| Product owner |  | Approved / Approved with conditions / Rejected |  |  |
| Recruitment representative |  | Approved / Approved with conditions / Rejected |  |  |
| Administrator / data owner |  | Approved / Approved with conditions / Rejected |  |  |
| UAT lead |  | Approved / Approved with conditions / Rejected |  |  |

## 13. Traceability summary

| Business requirement group | FRD section | User stories | UAT coverage |
|---|---|---|---|
| Setup, authentication and access | FR-001 to FR-010 | US-01 to US-04 | UAT-TC-001 to UAT-TC-005, UAT-TC-029 |
| Jobs and job analysis | FR-011 to FR-015 | US-05, US-06 | UAT-TC-006, UAT-TC-007 |
| Resume upload and processing | FR-016 to FR-026 | US-07 to US-12 | UAT-TC-008 to UAT-TC-017 |
| Scoring and candidate review | FR-027 to FR-035 | US-13 to US-18 | UAT-TC-018 to UAT-TC-020 |
| Candidate status and shortlisting | FR-036 to FR-039 | US-19 to US-22 | UAT-TC-021, UAT-TC-022 |
| Screening | FR-040 to FR-045 | US-23 to US-26 | UAT-TC-023 to UAT-TC-025 |
| Reporting and export | FR-046 | US-27 | UAT-TC-026 |
| Licensing and system operation | FR-047 to FR-057 | US-28 to US-30 | UAT-TC-027, UAT-TC-028, UAT-TC-030 |
| Privacy and data control | FR-054, FR-055 | US-31 | UAT-TC-029 |

## 14. Document limitations

- No customer interviews, surveys or observation sessions were used.
- No financial baseline, ROI model or adoption forecast is included.
- No production performance benchmark is claimed.
- No UAT result is claimed. All result fields in the UAT document are blank until tests are executed.
- The product is an independent project, not a client engagement.
