# AMVett Local Edition — audit and roadmap

Audit of the existing application against the Local Edition requirements, what
was changed in this pass, and what remains. Nothing here is a rewrite: the
existing Next.js + Prisma + PostgreSQL application is kept and hardened.

---

## 1. Audit — what was already right

The codebase was further along than the requirements assumed. These were
already local-first and needed no change:

| Area | Already in place |
|---|---|
| Resume parsing / matching | Deterministic local parser (`src/lib/ai/local.ts`) is the default; no LLM needed |
| OCR | Tesseract.js locally is the default; OCR.space only when explicitly selected |
| Storage | Local filesystem default; S3 only when explicitly selected |
| Payments | `BILLING_MODE=local` is the default and hard-disables Razorpay even if keys are present |
| Email | A `log` provider was the default, so nothing was sent unless SMTP was configured |
| Database | PostgreSQL, local, via Prisma, with five applied migrations |
| Worker | PostgreSQL-backed queue with `SKIP LOCKED` claims, lease-based crash recovery, retry/backoff |
| Deployment docs | `PRODUCTION_SETUP.md` (cloud) exists but is not part of the product flow |

## 2. Audit — what conflicted with the Local Edition

| Finding | Resolution in this pass |
|---|---|
| Screening **emailed the candidate** and marked the questionnaire `SENT` — a lie without a mail server, and it required SMTP | Screening now generates a message and stores it as `READY`; recruiter copies or exports it. `nodemailer`, the SMTP config and the SMTP test script were deleted |
| A candidate with no email address could not be screened at all | No longer blocks generation — email is only a contact detail |
| Cloud providers could be enabled by environment variables (`AI_PROVIDER=openai`, `STORAGE_PROVIDER=s3`, `OCR_PROVIDER=ocrspace`, `BILLING_MODE=razorpay`) | `AMVETT_EDITION=local` is the default and forces local AI, Tesseract, local storage, no payments and no paid services, even when credentials are present |
| Resumes were stored inside the application folder (`./storage`) | Defaults are unchanged (no orphaned files) but now resolve through `AMVETT_DATA_DIR`, so a packaged install keeps customer data outside the program folder |
| No way to tell whether processing was running | Worker writes a heartbeat; the System page reports running/stopped, pid, host and jobs completed |
| Cloud-hosted pricing, "start free trial" and Razorpay checkout in the UI | Landing page presents workstation-licensed deployment options with no prices; the plans page shows limits and states that no online payment is needed |
| Old tagline ("AI resume screening") and AI-first framing | Branding is now **AMVett — private recruitment software for agencies**, with local/private positioning |
| No admin view of the install | New **System** page (owner-only): edition, data folders, office-network address, database, worker, storage, counts, privacy state, preflight warnings |

## 3. Verification in this pass

- `npx tsc --noEmit` — clean
- `npx vitest run` — **167 tests passing** (was 152; 15 added)
- New tests: Local Edition provider enforcement, unrecognised-edition fallback,
  customer-data path resolution, preflight checks, screening message composer
- Existing two tests that asserted cloud providers *could* be switched on were
  rewritten to the new invariant, with cloud behaviour still covered behind
  `AMVETT_EDITION=cloud`
- ESLint clean on every changed file

---

## 4. Still to do

### Phase 2 — Backup and restore (highest priority; required for sale)

Design: `Backup AMVett` writes a single portable archive into
`<data folder>\backups` containing the database dump plus every resume file, and
`Restore AMVett` restores it behind an explicit overwrite confirmation.

**Blocker found during the audit:** the bundled PostgreSQL distribution
(`node_modules/@embedded-postgres/windows-x64/native/bin`) ships `postgres.exe`,
`pg_ctl.exe` and `initdb.exe` but **not `pg_dump` or `psql`**. Two options:

1. Bundle `pg_dump.exe` (+ its DLLs) in the installer and shell out to it — the
   standard, well-understood route.
2. Implement a logical export/import in TypeScript over Prisma (JSON per model,
   inserts in foreign-key order) plus a copy of the resume files.

Recommendation: (1). It is faster, handles every schema detail and keeps a
standard restore path. It does mean the installer must ship the client tools.

Restore must be tested against a throwaway database, never a live one.

### Phase 3 — Windows installer (blocking the "non-technical customer" goal)

Target: `AMVett-Setup-x64.exe`, bundling a Node runtime, PostgreSQL, Tesseract
data, the application build, the worker, and shortcuts. **Decision needed:**
Inno Setup vs NSIS vs WiX. Inno Setup is the pragmatic choice for bundling
runtimes and registering two Windows services; WiX is more enterprise-standard
but heavier to maintain.

Must also cover: first-run admin creation, Windows Service (or managed process)
for the server and the worker, data-folder selection, firewall rule for LAN
mode, uninstall that keeps data, and upgrade-in-place.

### Phase 4 — Roles and permissions

Current roles are `SUPER_ADMIN`, `OWNER`, `RECRUITER`. The requirement asks for
ADMIN / RECRUITER / MANAGER. `OWNER` already behaves as admin; the missing piece
is a **MANAGER** (view candidates and reports, review recruiter activity, no
destructive settings). This is a database enum change plus enforcement on the
destructive routes, and it needs a migration — scheduled separately so it can be
tested properly.

### Phase 5 — Hardening and polish

- **Close public registration after the first administrator exists.** Today
  `/register` still creates a brand-new workspace (new tenant + owner) for any
  caller; in an office install the first-run flow should create the
  administrator and everything afterwards should go through Team. Needs its own
  test pass because it touches authentication.
- **Decide whether the candidate-facing answer page should be reachable on the
  LAN at all.** Links are generated honestly today, but a candidate who receives
  one should not be able to browse to anything else.
- Wire `npm run preflight` into start-up (it currently must be run by hand)
- Security headers in `src/middleware.ts` (currently none)
- Assess requests to the candidate-facing screening page on the LAN
- Storage limit messaging when the disk itself is nearly full
- Sweep remaining legacy "HireFlow" strings in scripts, seed data and deploy files
- Friendly error surfaces: confirm no raw Prisma errors reach recruiters

### Deliberately out of scope

- Electron/Tauri: unnecessary. A browser-based application plus an installer
  meets the requirement, and the requirement explicitly forbids a rewrite.
- Cloud deployment, auto-updaters and online licence activation.

---

## 5. Decisions needed from the product owner

1. **Installer technology** — Inno Setup (recommended) vs NSIS vs WiX.
2. **Backup mechanism** — bundle `pg_dump` (recommended) vs a TypeScript
   logical export.
3. **Role model** — add `MANAGER` to the existing roles (recommended) vs
   renaming `OWNER` to `ADMIN` (a wider, riskier rename).
4. **Legacy cleanup** — delete the cloud deployment files
   (`deploy/`, `docker-compose.yml`, `PRODUCTION_SETUP.md`) from the product, or
   keep them isolated as a separate edition?
