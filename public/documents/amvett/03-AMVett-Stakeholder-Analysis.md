# Stakeholder Analysis

## AMVett — Recruitment Management and Resume Screening

| Document control | |
|---|---|
| Document ID | AMV-STA-001 |
| Version | 1.0 |
| Status | Draft |
| Prepared by | Ayush Mahale |
| Date | 11 December 2026 |
| Product | AMVett Local Edition |
| Basis | Product roles, screens, Local Edition operating model and business context |
| Related documents | BRD, FRD, User Stories, Process Analysis, UAT Plan |

> **Method note.** This analysis is a desk-based stakeholder assessment. It uses the roles and workflows that exist in AMVett. No stakeholder interviews, workshops or surveys were conducted. Influence and interest are planning judgements, not measured scores. The analysis should be updated after real user sessions.

## 1. Purpose

This document identifies the people and groups affected by AMVett, explains what they need from the product, and sets out how they should be engaged during requirements, build, UAT, rollout and support.

The analysis has four practical uses:

1. Decide which requirements need explicit agreement.
2. Decide who should review or sign off each artefact.
3. Decide who should take part in UAT.
4. Decide how to communicate changes, limits and incidents.

## 2. Stakeholder identification

| ID | Stakeholder | Category | Relationship to AMVett |
|---|---|---|---|
| SH-01 | Recruiter | Primary user | Uses the product daily to screen resumes, review candidates and shortlist. |
| SH-02 | Agency owner / buyer | Primary decision maker | Approves adoption, owns the installation and controls user access. |
| SH-03 | Hiring stakeholder / manager | Secondary user | Reviews shortlisted candidates and interview information. |
| SH-04 | Candidate | External data subject | Provides resume and screening answers; does not operate the product. |
| SH-05 | Office administrator / IT support | Supporting user | Installs, updates, backs up, restores and diagnoses the local installation. |
| SH-06 | AMVett supplier / licensor | Commercial partner | Issues the signed licence, sets entitlements and supports the product. |
| SH-07 | Finance / procurement | Commercial reviewer | Approves the purchase and checks plan limits. |
| SH-08 | Data protection / compliance reviewer | Governance reviewer | Checks lawful basis, access, retention and deletion. |

## 3. Stakeholder interests

| ID | Stakeholder | Main interests | What success looks like to them |
|---|---|---|---|
| SH-01 | Recruiter | Fast review, clear candidate information, a defensible shortlist, less manual filing. | I can move from resume intake to a shortlist without losing the reason for my decision. |
| SH-02 | Agency owner | Control of data, users, licence and cost; a product the team will use. | Candidate data stays on our computer and I can see who has access. |
| SH-03 | Hiring stakeholder | A reliable shortlist and interview-ready information. | I receive the right candidates with enough context to interview them. |
| SH-04 | Candidate | Fair consideration, accurate recording and controlled use of personal data. | My data is used for this recruitment process and my answers are recorded correctly. |
| SH-05 | IT support | A supportable installation with visible health and recovery paths. | I can diagnose, back up and restore without guessing. |
| SH-06 | Supplier / licensor | Correct licence enforcement and a supportable customer installation. | The customer runs the edition and plan they paid for, and support has the information it needs. |
| SH-07 | Finance / procurement | Clear plan limits and no surprise cloud costs. | The purchase matches the team size and expected job volume. |
| SH-08 | Compliance reviewer | Lawful, proportionate and auditable processing. | Access is role-based, data is local, retention is defined and deletion is possible. |

## 4. Roles and responsibilities

| Activity | Recruiter | Owner | Hiring stakeholder | IT support | Supplier | Compliance |
|---|---|---|---|---|---|---|
| Define recruitment workflow | Consulted | Accountable | Consulted | Informed | Informed | Consulted |
| Approve product scope | Consulted | Accountable | Consulted | Informed | Informed | Consulted |
| Approve licence plan | Informed | Accountable | Informed | Consulted | Responsible | Informed |
| Install and configure | Informed | Accountable | — | Responsible | Consulted | Informed |
| Manage users and roles | Informed | Accountable | — | Consulted | — | Consulted |
| Create jobs and upload resumes | Responsible | Informed | Consulted | — | — | — |
| Review and shortlist candidates | Responsible | Accountable | Consulted | — | — | — |
| Generate and send screening messages | Responsible | Informed | Informed | — | — | Consulted |
| Execute UAT | Responsible | Accountable | Consulted | Consulted | Consulted | Informed |
| Backup and restore | Informed | Accountable | — | Responsible | Consulted | Informed |
| Handle data subject requests | Consulted | Accountable | — | Consulted | — | Responsible |
| Support and incident response | Informed | Accountable | Informed | Responsible | Consulted | Informed |

**RACI key:** Responsible does the work; Accountable owns the outcome; Consulted gives input; Informed receives updates.

## 5. Influence and impact

| ID | Stakeholder | Influence | Impact of AMVett on them | Assessment |
|---|---|---|---|---|
| SH-01 | Recruiter | High | High — daily workflow changes. | High influence, high impact. Co-design and UAT priority. |
| SH-02 | Agency owner | High | High — owns data, users and licence. | High influence, high impact. Approval and data-control priority. |
| SH-03 | Hiring stakeholder | Medium | Medium — receives shortlists, does not operate the system. | Medium influence, medium impact. Keep the shortlist view simple. |
| SH-04 | Candidate | Low | High — personal data and screening experience. | Low influence, high impact. Protect data and avoid automated rejection. |
| SH-05 | IT support | Low to medium | Medium — installs and recovers the product. | Low influence, medium impact. Provide diagnostics and clear runbooks. |
| SH-06 | Supplier / licensor | Medium | Medium — sets entitlements and supports the install. | Medium influence, medium impact. Keep licence and limits explicit. |
| SH-07 | Finance / procurement | Low to medium | Low to medium — approves spend. | Low influence, low impact. Provide a clear plan comparison. |
| SH-08 | Compliance reviewer | Medium | Medium — reviews data handling. | Medium influence, medium impact. Provide evidence of local storage and deletion. |

## 6. Communication approach

| ID | Stakeholder | What they need to know | Preferred communication | Frequency | Owner |
|---|---|---|---|---|---|
| SH-01 | Recruiter | Workflow changes, UAT sessions, known limits, how to report a problem. | Short demo, written guide, in-product help. | At each release and before UAT. | Product owner |
| SH-02 | Agency owner | Scope, licence limits, data location, backup status, access changes. | Decision memo, dashboard summary, review meeting. | At approval and each release. | Product owner |
| SH-03 | Hiring stakeholder | How to read a shortlist and what the score means. | One-page guide and shortlist walkthrough. | At rollout and when the shortlist format changes. | Recruiter lead |
| SH-04 | Candidate | What data is used, how screening works and how to answer. | Clear screening message and answer page. | Per recruitment process. | Recruiter |
| SH-05 | IT support | Install steps, system health, backup/restore, known limitations. | Runbook, system page, support log. | At install, update and incident. | Support lead |
| SH-06 | Supplier / licensor | Installed edition, plan, seat and job usage, licence errors. | Licence page export and support ticket. | At purchase, renewal and incident. | Owner |
| SH-07 | Finance / procurement | Plan, seats, active jobs, renewal date and no cloud cost. | Plan comparison and invoice summary. | At purchase and renewal. | Owner |
| SH-08 | Compliance reviewer | Data location, access roles, retention, deletion and audit. | Written control note and walkthrough. | At approval and annual review. | Owner / compliance |

## 7. Power-interest matrix

The matrix below is a planning tool. It does not replace direct conversation with the people affected.

| Quadrant | Stakeholders | Engagement strategy |
|---|---|---|
| **High power, high interest — manage closely** | SH-01 Recruiter, SH-02 Agency owner | Involve in requirements and UAT; review scope and acceptance criteria; agree data-control rules; keep decisions visible. |
| **High power, lower interest — keep satisfied** | SH-06 Supplier / licensor, SH-08 Compliance reviewer | Provide concise evidence and clear licence/data controls; escalate only decisions that affect entitlement or compliance. |
| **Low power, high interest — keep informed** | SH-04 Candidate, SH-05 IT support | Give clear instructions and honest status; provide a simple answer page and a practical support runbook. |
| **Low power, lower interest — monitor** | SH-03 Hiring stakeholder, SH-07 Finance / procurement | Share shortlists and plan summaries; involve only when the shortlist format or commercial terms change. |

### 7.1 Matrix view

|  | Low interest | High interest |
|---|---|---|
| **High power** | SH-06 Supplier / licensor; SH-08 Compliance reviewer | SH-01 Recruiter; SH-02 Agency owner |
| **Low power** | SH-03 Hiring stakeholder; SH-07 Finance / procurement | SH-04 Candidate; SH-05 IT support |

## 8. Engagement plan by phase

| Phase | Objective | Activities | Participants | Output |
|---|---|---|---|---|
| Discovery | Confirm the problem and scope. | Workflow walkthrough, document review, assumption log. | Recruiter, owner, compliance | Agreed problem statement and scope boundary. |
| Requirements | Agree requirements and acceptance criteria. | Review BRD/FRD, resolve open questions, prioritise. | Recruiter, owner, IT support | Approved requirements baseline. |
| Design and build | Keep decisions visible. | Short demos, decision log, change review. | Recruiter, owner, support | Updated backlog and decisions. |
| UAT | Prove the workflow with representative users. | Scripted test cases, defect triage, sign-off. | Recruiter, owner, support | UAT result and defect log. |
| Rollout | Prepare the team and the installation. | Install check, user training, backup check. | Owner, support, recruiters | Ready installation and trained users. |
| Support | Keep the product healthy. | System review, backup check, licence review, incident log. | Support, owner, supplier | Support record and improvement list. |

## 9. Stakeholder risks

| ID | Risk | Affected stakeholder | Mitigation |
|---|---|---|---|
| SR-01 | Recruiters do not trust the match score. | SH-01 | Show the breakdown and bias note; keep the human decision; run UAT with real examples. |
| SR-02 | The owner expects email sending from the Local Edition. | SH-02 | State clearly that AMVett generates a message and the recruiter sends it; show the copy/download actions. |
| SR-03 | Candidates cannot open an answer link outside the office network. | SH-04 | Explain the local-network caveat in the message; allow a plain reply route. |
| SR-04 | IT support cannot diagnose a stopped worker. | SH-05 | Show worker heartbeat and queue depth on the System page; include restart guidance. |
| SR-05 | A licence limit blocks urgent hiring. | SH-01, SH-02 | Show limits before the block; keep data readable; provide a clear upgrade path. |
| SR-06 | Compliance cannot confirm retention. | SH-08 | Document local storage, access roles, deletion and backup; ask the customer to set a retention policy. |
| SR-07 | Hiring managers misread a score as a hiring decision. | SH-03 | Use "match score" and "decision support" language; provide a short guide. |
| SR-08 | Finance expects a cloud subscription cost. | SH-07 | Explain the offline licence and local infrastructure; list plan limits. |

## 10. Open questions

These questions require real stakeholder input. They are not answered by this desk analysis.

| ID | Question | Who can answer | Why it matters |
|---|---|---|---|
| OQ-01 | Which resume formats dominate the agency's intake? | Recruiter | Affects OCR quality and upload guidance. |
| OQ-02 | What retention period applies to unsuccessful candidates? | Owner / compliance | Affects deletion and backup policy. |
| OQ-03 | Who approves a shortlist before an interview is scheduled? | Owner / hiring stakeholder | Affects status rules and handover. |
| OQ-04 | How many users and active jobs are needed at peak? | Owner / finance | Affects licence tier. |
| OQ-05 | Is office-LAN access required on day one? | Owner / IT support | Affects installation and firewall setup. |
| OQ-06 | Which reports does the team need beyond CSV? | Recruiter / manager | Affects reporting scope. |
| OQ-07 | What is the agreed response time for a failed resume? | Recruiter / support | Affects support expectations. |
| OQ-08 | Who owns candidate communication when a link fails? | Recruiter / owner | Affects the fallback process. |

## 11. Sign-off

This is a template. No sign-off is claimed.

| Stakeholder | Role | Decision | Date | Notes |
|---|---|---|---|---|
|  | Recruiter representative | Agreed / Agreed with conditions / Not agreed |  |  |
|  | Agency owner | Agreed / Agreed with conditions / Not agreed |  |  |
|  | IT support | Agreed / Agreed with conditions / Not agreed |  |  |
|  | Compliance reviewer | Agreed / Agreed with conditions / Not agreed |  |  |

## 12. Document limitations

- No interviews or workshops were held.
- Influence and interest are qualitative planning judgements.
- The stakeholder list is based on the product's roles and target users, not on a specific client organisation.
- The document should be revised after UAT and after the first real deployment.
