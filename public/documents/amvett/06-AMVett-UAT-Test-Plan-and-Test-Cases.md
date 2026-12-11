# UAT Test Plan and Test Cases

## AMVett — Recruitment Management and Resume Screening

| Document control | |
|---|---|
| Document ID | AMV-UAT-001 |
| Version | 1.0 |
| Status | Template |
| Prepared by | Ayush Mahale |
| Date | 11 December 2026 |
| Product | AMVett Local Edition |
| Basis | BRD, FRD, user stories and implemented product behaviour |
| Related documents | BRD, FRD, Stakeholder Analysis, User Stories, Process Analysis |

> **Execution status: NOT RUN.** No UAT test in this document has been executed. Every actual-result field is blank. Every status is `Not Run`. Do not mark a test as passed until a named tester has executed it, recorded the actual result and attached evidence.

## 1. UAT objectives

1. Confirm that a recruiter can complete the core workflow from job creation to shortlist.
2. Confirm that an owner can set up the installation, manage access and recover data.
3. Confirm that resume upload, extraction and scoring produce usable, explainable results.
4. Confirm that the product does not auto-reject, auto-hire or claim a message was sent.
5. Confirm that access boundaries, licence limits and local data controls work as described.
6. Record defects and acceptance decisions before release.

## 2. Scope

### 2.1 In scope

| Area | UAT coverage |
|---|---|
| Setup and sign-in | Company creation, owner sign-in, invalid sign-in, disabled account. |
| Access control | Recruiter restriction, unauthenticated access, tenant boundary. |
| Team management | Add recruiter, seat limit. |
| Job management | Create job, JD analysis, validation, open/close. |
| Resume intake | PDF, DOCX, image/OCR, unsupported file, oversized file, batch limit. |
| Processing | Queued, processing, completed, failed, extraction metadata. |
| Scoring | Score, category breakdown, identity invariance. |
| Candidate management | Search, filter, sort, candidate record, notes, compare, delete. |
| Screening | Generate message, copy/download, no sent claim, candidate answer, second-answer block. |
| Shortlisting | Status persistence, dashboard counts, CSV export. |
| Licensing | Missing licence, feature gate. |
| Backup and recovery | Create backup, restore with confirmation and safety copy. |

### 2.2 Out of scope

- Load, stress and endurance testing.
- Penetration testing and formal security certification.
- Accessibility conformance audit.
- Multi-tenant cloud isolation beyond the local single-company model.
- Email delivery, because the Local Edition does not send email.
- Payroll, onboarding, job-board sourcing and offer letters.
- Financial ROI or productivity measurement.
- A second physical office PC, because the developer has not tested LAN access from a second computer. This can be a separate environment check.

## 3. UAT roles and responsibilities

| Role | Responsibility |
|---|---|
| UAT lead | Owns the plan, schedule, defect triage and sign-off pack. |
| Recruiter tester | Executes recruiter workflows and judges usability. |
| Owner tester | Executes setup, team, licence, backup and restore workflows. |
| Administrator / IT support | Prepares the environment, test data and evidence. |
| Product owner | Resolves scope questions and accepts or rejects defects. |
| Observer | Records notes without changing the test result. |

## 4. Entry criteria

UAT may start only when all of the following are true:

- [ ] A release candidate is installed on the UAT computer.
- [ ] The UAT computer meets the documented Windows 10/11 64-bit requirement.
- [ ] The local database, worker, OCR and storage are running.
- [ ] A valid test licence is available, with a known seat and active-job limit.
- [ ] A clean backup of the UAT environment has been taken.
- [ ] Test users and roles are created.
- [ ] Synthetic test resumes are ready: readable PDF, DOCX, scanned image, unsupported file and oversized file.
- [ ] The test cases below are assigned to named testers.
- [ ] The defect log and evidence folder are ready.
- [ ] No critical blocker is open from a previous cycle.

## 5. Exit criteria

UAT may be signed off only when:

- [ ] Every Must-priority test case has been executed.
- [ ] Every executed case has an actual result and evidence reference.
- [ ] No open Critical or High defect remains.
- [ ] Every fixed Critical or High defect has been retested.
- [ ] Medium defects have an accepted workaround or a scheduled fix.
- [ ] The UAT summary shows executed, passed, failed, blocked and not-run counts.
- [ ] The business owner and recruiter representative have signed the decision.
- [ ] The release note lists known limitations.

## 6. Environment and test data

| Item | Requirement |
|---|---|
| Operating system | Windows 10 or 11, 64-bit. |
| Hardware | Documented office specification; 8 GB RAM recommended. |
| Browser | Current Chrome or Edge. |
| Application | AMVett Local Edition release candidate. |
| Database | Local PostgreSQL instance started by AMVett. |
| Worker | Running; System page shows online. |
| OCR | Local Tesseract available. |
| Licence | Test licence with known seats, active jobs and features. |
| Storage | Enough free space for test resumes and one backup. |
| Network | Single-PC mode for core tests; office-LAN mode as a separate environment check. |
| Test data | Synthetic or anonymised resumes only. No real candidate personal data. |

### 6.1 Test data set

| ID | File | Purpose |
|---|---|---|
| TD-01 | `uat-resume-text.pdf` | Readable PDF with clear skills and experience. |
| TD-02 | `uat-resume.docx` | Readable DOCX. |
| TD-03 | `uat-resume-scan.png` | Scanned or photographed resume for OCR. |
| TD-04 | `uat-resume-unreadable.pdf` | Blank or unreadable control that must fail honestly. |
| TD-05 | `uat-unsupported.gif` | Unsupported file type. |
| TD-06 | `uat-oversize.pdf` | File larger than 10 MB. |
| TD-07 | `uat-same-profile-name-a.pdf` | Same skills and experience as TD-08, different name. |
| TD-08 | `uat-same-profile-name-b.pdf` | Same skills and experience as TD-07, different name. |

> Use synthetic names and contact details. Do not upload a real candidate's resume into a UAT environment without a lawful basis and consent.

## 7. Test approach

1. The UAT lead assigns cases and confirms entry criteria.
2. The tester follows the steps exactly and records the actual result.
3. The tester marks the case `Pass`, `Fail`, `Blocked` or `Not Run`.
4. A failure creates a defect with steps to reproduce and evidence.
5. The product owner triages severity and decides fix, workaround or accept.
6. A fixed defect is retested against the original case.
7. The UAT lead updates the summary and prepares the sign-off pack.

### 7.1 Status definitions

| Status | Meaning |
|---|---|
| Not Run | The case has not been executed. |
| Pass | The actual result matches the expected result and evidence is attached. |
| Fail | The actual result differs from the expected result; a defect ID is recorded. |
| Blocked | The case cannot run because a prerequisite is missing. |
| Retest | A defect was fixed and the case is awaiting retest. |

### 7.2 Defect severity

| Severity | Definition | Example |
|---|---|---|
| Critical | Data loss, security breach or the core workflow cannot proceed. | A recruiter can read another company's candidate; restore destroys data without a safety copy. |
| High | A Must requirement fails with no acceptable workaround. | A valid PDF never processes; a shortlist decision is not saved. |
| Medium | A Should requirement fails, or a workaround exists. | A filter returns an unexpected order; a note timestamp is unclear. |
| Low | Cosmetic or minor usability issue. | A label is misleading; a status colour is inconsistent. |

## 8. Test scenarios

| Scenario ID | Scenario | Related cases |
|---|---|---|
| UAT-SCN-01 | First-run setup and sign-in | UAT-TC-001 to UAT-TC-003 |
| UAT-SCN-02 | Team access and role boundary | UAT-TC-004, UAT-TC-005, UAT-TC-029 |
| UAT-SCN-03 | Job creation and analysis | UAT-TC-006, UAT-TC-007 |
| UAT-SCN-04 | Resume intake and validation | UAT-TC-008 to UAT-TC-013 |
| UAT-SCN-05 | Processing and extraction | UAT-TC-014 to UAT-TC-017 |
| UAT-SCN-06 | Scoring and candidate review | UAT-TC-018 to UAT-TC-020 |
| UAT-SCN-07 | Shortlisting and dashboard | UAT-TC-021, UAT-TC-022 |
| UAT-SCN-08 | Screening and candidate answer | UAT-TC-023 to UAT-TC-025 |
| UAT-SCN-09 | Export, backup and restore | UAT-TC-026 to UAT-TC-028 |
| UAT-SCN-10 | Licence and access boundary | UAT-TC-029, UAT-TC-030 |

## 9. Detailed test cases

> **All actual results are intentionally blank. All statuses are `Not Run`.** Fill them only during execution.

| ID | Scenario | Preconditions | Steps | Expected result | Actual result | Status | Defect |
|---|---|---|---|---|---|---|---|
| UAT-TC-001 | First-run company setup | Fresh installation; no administrator. | Open AMVett; complete company name, owner name, email and password of at least 8 characters; submit; sign in. | Company and owner are created; owner reaches dashboard; setup cannot run again. |  | Not Run |  |
| UAT-TC-002 | Valid sign-in | Owner account exists and is active. | Open sign-in; enter correct email and password; submit. | Signed session is created; dashboard opens. |  | Not Run |  |
| UAT-TC-003 | Invalid and inactive sign-in | Active account and one disabled account exist. | Try a wrong password; try the disabled account; try an unknown email. | Generic sign-in error each time; no session; no candidate data shown. |  | Not Run |  |
| UAT-TC-004 | Add a recruiter within seat limit | Owner signed in; at least one free seat. | Open Team; add name, unique email and recruiter role; sign in as the new user. | Account is created; new user can sign in; role is recruiter. |  | Not Run |  |
| UAT-TC-005 | Recruiter blocked from system pages | Recruiter signed in. | Request `/settings/system` and `/settings/license`. | Recruiter is redirected away; no system or licence controls are shown. |  | Not Run |  |
| UAT-TC-006 | Create job and analyse JD | Recruiter signed in; active-job allowance available. | Create job with title and a full JD; open job detail; review criteria; close and reopen job. | Job is created; summary, skills, experience, education, certifications and custom criteria are shown; status changes persist. |  | Not Run |  |
| UAT-TC-007 | Job validation | Recruiter signed in. | Try a title shorter than 2 characters; try a JD shorter than 50 characters; try a missing JD. | Job is not created; validation messages are clear; no partial job is stored. |  | Not Run |  |
| UAT-TC-008 | Upload readable PDF | Job exists; TD-01 ready. | Upload TD-01 against the job; wait for processing. | Candidate, resume and application are created; status becomes completed; profile is visible. |  | Not Run |  |
| UAT-TC-009 | Upload readable DOCX | Job exists; TD-02 ready. | Upload TD-02; wait for processing. | Candidate is created; profile is extracted; no OCR is required. |  | Not Run |  |
| UAT-TC-010 | Upload scanned image with OCR | Job exists; TD-03 ready; OCR available. | Upload TD-03; wait for processing; open extraction details. | Candidate is created; extraction method shows OCR; OCR attempt count is visible; profile is usable or clearly partial. |  | Not Run |  |
| UAT-TC-011 | Unsupported file | Job exists; TD-05 ready. | Upload TD-05 together with TD-01. | TD-05 is rejected with a clear type error; TD-01 is accepted; no candidate is created for TD-05. |  | Not Run |  |
| UAT-TC-012 | Oversized file | Job exists; TD-06 ready. | Upload TD-06. | File is rejected with a size message; no resume record is created. |  | Not Run |  |
| UAT-TC-013 | Batch over 100 files | Job exists; a batch of 101 valid files. | Select 101 files and upload. | Batch is rejected before storage; maximum-files message is shown; no files are stored. |  | Not Run |  |
| UAT-TC-014 | Processing state and progress | Job has a queued batch. | Open job candidate list; observe progress until completion. | Queued, processing and completed states are visible; progress reaches the final count; failed items are shown separately. |  | Not Run |  |
| UAT-TC-015 | Extracted candidate profile | TD-01 processed successfully. | Open candidate record. | Name, contact, experience, education, skills, certifications, companies, projects and summary are shown where present; missing fields are not invented. |  | Not Run |  |
| UAT-TC-016 | Extraction metadata | TD-01 and TD-03 processed. | Open extraction details for both. | Method, confidence, name confidence, OCR use, attempts and full/partial status are shown. |  | Not Run |  |
| UAT-TC-017 | Unreadable resume fails honestly | TD-04 ready. | Upload TD-04; wait for retries to finish; open candidate record. | Application is marked FAILED; error is visible; no successful profile or score is presented. |  | Not Run |  |
| UAT-TC-018 | Score breakdown | Candidate processed against a job with criteria. | Open candidate record; review score. | Total and six category scores are shown with weights, reasons, matched, missing, strengths, gaps, summary and bias note. |  | Not Run |  |
| UAT-TC-019 | Identity does not change score | TD-07 and TD-08 have the same profile but different names/contact details; same job. | Upload both; compare scores. | Both candidates receive the same total and category scores. |  | Not Run |  |
| UAT-TC-020 | Search, filter, sort and compare | Job has several candidates with different scores/statuses. | Search by name/skill; filter by status and minimum score; sort by score and experience; select two to five and compare. | Results match the filters and sort order; comparison shows scores side by side; invalid comparison is blocked. |  | Not Run |  |
| UAT-TC-021 | Shortlist persists | Candidate reviewed. | Set status to SHORTLISTED; reload page; reopen candidate. | Status remains SHORTLISTED; audit event exists; no other candidate status changes. |  | Not Run |  |
| UAT-TC-022 | Dashboard counts update | Shortlisted, interview and rejected candidates exist. | Open dashboard. | Active jobs, candidates, shortlisted plus interview, rejected and stage counts match the data. |  | Not Run |  |
| UAT-TC-023 | Screening message generated | Candidate processed; screening feature licensed. | Generate screening message; review questions; copy and download `.txt`. | Questions are created with READY status; message contains questions and links; copy and download work; no sent/delivered claim appears. |  | Not Run |  |
| UAT-TC-024 | Candidate answer link | Generated screening message with a valid token. | Open answer link in a browser that can reach the host; submit a non-empty answer. | Question is shown without sign-in; answer is stored; confirmation is shown; application becomes ANSWERED when all questions are answered. |  | Not Run |  |
| UAT-TC-025 | Second answer blocked | One question already answered. | Open the same link; try to submit a second answer. | Second submission is rejected; original answer remains; clear message is shown. |  | Not Run |  |
| UAT-TC-026 | CSV export | Licence includes advanced reporting; job has candidates. | Export CSV; open the file. | Download succeeds; 20 columns are present; values match the candidate list; no personal data is added beyond the expected fields. |  | Not Run |  |
| UAT-TC-027 | Create backup | Owner signed in; local runtime available. | Open System; create backup with a note; check backup list. | Backup archive is created; note and timestamp are visible; archive contains database, resumes, licence and settings. |  | Not Run |  |
| UAT-TC-028 | Restore backup | At least two backups exist; current data differs. | Choose an older backup; confirm restore; check data and safety copy. | Restore requires confirmation; safety copy is created; selected data is restored; services restart; no silent overwrite. |  | Not Run |  |
| UAT-TC-029 | Unauthenticated and cross-company access | Two test companies or a second tenant; signed-out browser. | Request a candidate, resume, job and application without sign-in; try a record from the other company. | Access is denied or redirected; no candidate personal data is returned; cross-company record is not found. |  | Not Run |  |
| UAT-TC-030 | Missing licence behaviour | No valid licence installed; existing data present. | Sign in; open workspace; try a licensed action such as CSV export. | Existing jobs, candidates and resumes remain readable; licensed action is blocked with a clear message; importing a valid licence restores the feature. |  | Not Run |  |

## 10. Test execution summary

| Metric | Count |
|---|---|
| Total test cases | 30 |
| Executed | 0 |
| Passed | 0 |
| Failed | 0 |
| Blocked | 0 |
| Not Run | 30 |
| Open Critical defects | 0 |
| Open High defects | 0 |
| Open Medium defects | 0 |
| Open Low defects | 0 |

> This summary is a template. It must be recalculated after execution. A count of zero open defects before execution does not mean the product has no defects.

## 11. Defect log template

| Defect ID | Date | Test case | Summary | Steps to reproduce | Expected | Actual | Severity | Status | Owner | Fix build | Retest result |
|---|---|---|---|---|---|---|---|---|---|---|---|
| DEF-001 |  |  |  |  |  |  |  |  |  |  |  |
| DEF-002 |  |  |  |  |  |  |  |  |  |  |  |
| DEF-003 |  |  |  |  |  |  |  |  |  |  |  |
| DEF-004 |  |  |  |  |  |  |  |  |  |  |  |
| DEF-005 |  |  |  |  |  |  |  |  |  |  |  |

### 11.1 Defect status values

| Status | Meaning |
|---|---|
| New | Logged, not yet triaged. |
| Triaged | Severity and owner agreed. |
| In Progress | Fix is being developed. |
| Fixed | Fix is ready for retest. |
| Retest | Tester is checking the fix. |
| Closed | Fix verified or defect accepted. |
| Deferred | Accepted for a later release with a workaround. |
| Rejected | Not a defect or cannot reproduce. |

## 12. UAT sign-off template

### 12.1 Decision

| Item | Entry |
|---|---|
| Release / build |  |
| UAT cycle |  |
| Test period |  |
| Total executed |  |
| Passed |  |
| Failed |  |
| Blocked |  |
| Open Critical / High defects |  |
| Decision | Accepted / Accepted with conditions / Not accepted |
| Conditions or open items |  |

### 12.2 Sign-off

| Name | Role | Decision | Signature | Date |
|---|---|---|---|---|
|  | Recruiter representative |  |  |  |
|  | Agency owner |  |  |  |
|  | UAT lead |  |  |  |
|  | Product owner |  |  |  |

## 13. Requirements traceability

| Requirement | Test cases |
|---|---|
| FR-001 to FR-010 | UAT-TC-001 to UAT-TC-005, UAT-TC-029 |
| FR-011 to FR-016 | UAT-TC-006, UAT-TC-007 |
| FR-017 to FR-032 | UAT-TC-008 to UAT-TC-017 |
| FR-033 to FR-039 | UAT-TC-018, UAT-TC-019 |
| FR-040 to FR-048 | UAT-TC-020, UAT-TC-021 |
| FR-049 to FR-059 | UAT-TC-023 to UAT-TC-025 |
| FR-060, FR-061 | UAT-TC-026 |
| FR-062 to FR-070 | UAT-TC-027 to UAT-TC-030 |
| NFR-001 to NFR-022 | Covered by the relevant functional cases; formal performance and accessibility audits remain separate. |

## 14. Known limitations to record in the release note

- The installer is not code-signed; Windows SmartScreen may warn.
- AMVett is not a Windows service; it starts when the user signs in.
- LAN access from a second physical PC has not been tested by the developer.
- A true power-loss reboot has not been tested end to end.
- Backups are local by default; copy them off-machine for protection.
- The Local Edition does not send email; the recruiter sends the screening message.
- Duplicate candidate detection is not implemented.
- UAT has not been executed; this document is a plan and template.

## 15. Document limitations

- No test has been executed. No pass, fail or acceptance result is claimed.
- The test cases are based on the implemented product and the requirements in this library.
- Actual results, evidence links, defect IDs and sign-off names must be completed by the UAT team.
- The plan does not replace a security assessment, accessibility audit or performance test.
