# AMVett Windows installer & runtime — final report

**Deliverable:** `dist\installer\AMVett-Setup-x64.exe` (shipped to the customer as
`AMVett\AMVett-Setup-x64.exe`) — 95.7 MB (100,328,253 bytes)
**SHA-256:** `7efed50fdf8db5bea0b3114a2f4503e92f9c5496a092178f3409656749c72187`
**Built:** 2026-10-08, from `dist\payload` with the production licence key embedded, the Tesseract-core defect of the 7 Oct build fixed (§27) and the resume-reader self-test added (§28)
**Verified:** 2026-10-08 on this exact `.exe` — `scripts/test-customer.mjs` **23/23** (a real installation used end to end: an owner and two recruiters, 21 resumes with 13 read by OCR, the resume reader proved at install time, restart, uninstall), `scripts/test-installer.mjs` **12/12** (install, upgrade keeping data, sign-in entry, uninstall), `scripts/test-payload.mjs` **21/21** (including the two new resume-reader steps), `scripts/test-reboot.mjs` **install/arm 5/5 and cold start 9/9** (the stack comes back through `database → schema → server → worker → ocr`) and `runtime/test/runtime-e2e.mjs` **14/14**. On the earlier builds (`d29f5e…` 7 Oct, `498b7ba1…` earlier on 8 Oct): `scripts/test-lan.mjs` 5/7 — the two LAN checks that cannot pass on this machine are explained in §26.
**Rebuild with:** `node scripts/build-installer.mjs` (or `--skip-payload` to reuse the payload)

> **The customer-facing copy has not been replaced yet.** `AMVett\AMVett-Setup-x64.exe`
is still the 7 Oct build, whose OCR is broken (§27); the fixed, self-checking build
is the one in `dist\installer` (`7efed50f…`). Replacing a delivery copy is a
release decision — see §23 item 1.

This report answers the original request point by point. Anything not yet true is
listed under **Not verified / not possible here** rather than presented as done.

---

## 1. Installer technology and why

**Inno Setup 6.7.3**, compiled by `scripts/build-installer.mjs`, which downloads
the compiler into the project's own `.tools\InnoSetup` folder — nothing is
installed system-wide and the build machine needs no administrator rights.

Chosen because it produces a single self-contained `.exe` with no runtime
dependency (NSIS would also work; MSI/WiX needs the Windows SDK and is
heavy for a per-user app). Inno gives the pieces this product needs out of the
box: silent install for testing, `[UninstallRun]` to stop services before file
removal, `[UninstallDelete]` scoped to the app folder only, per-user
installation with `PrivilegesRequired=lowest`, and custom Pascal `[Code]` for the
mode selection and uninstall data warning.

## 2. Files created / modified for this work

| Path | Role |
|---|---|
| `installer/AMVett.iss` | Inno Setup script — per-user install, tasks, shortcuts, stop-before-upgrade, data-safe uninstall |
| `scripts/build-installer.mjs` | Downloads/uses Inno Setup, builds the payload, compiles, writes SHA-256 |
| `scripts/build-payload.mjs` | Assembles `dist/payload`: server build, worker bundle, dependency closure, Node runtime, PostgreSQL, OCR data |
| `scripts/test-payload.mjs` | 19-step end-to-end test of the payload as a customer runs it (a licence signed with the production key is imported and read back from the audit trail; the last step starts the runtime exactly as the desktop shortcut does and fails if the stack does not survive the launcher exiting) |
| `scripts/test-installer.mjs` | 10-step real install → first run → upgrade → sign-in → uninstall lifecycle |
| `runtime/amvett.mjs` | Supervisor CLI: start/stop/restart/status/doctor/backup/restore/mode/`--app-request`; **startup in explicit stages with a timeout on every readiness check**; the shortcut path starts a **detached** supervisor and waits for the supervisor's own `ready` record before it claims success; `--stop` verifies that the stop really happened |
| `runtime/lib/paths.mjs` | App vs data folder resolution, packaged detection; **grants the customer's own account full control of the data folder**, so an install that ran elevated still leaves the data manageable without an administrator; sweeps a stale `initdb-*.pw` file left by a killed first run |
| `runtime/lib/config.mjs` | First-run `config/amvett.env` + `settings.json`, LAN address detection, child environment |
| `runtime/lib/postgres.mjs` | Own PostgreSQL cluster: initdb, start, database creation, stats. `pg_ctl` runs with **file-backed stdio** — with pipes the postmaster inherits them and `spawnSync` blocked for its whole timeout (measured 180 s for a step that takes 0.3 s) |
| `runtime/lib/migrate.mjs` | Applies Prisma migrations without Prisma, checksum-guarded |
| `runtime/lib/backup.mjs`, `runtime/lib/zip.mjs` | Portable backup archives and restore |
| `runtime/lib/firewall.mjs` | Private-profile firewall rule for LAN mode, elevated only when needed |
| `runtime/lib/log.mjs`, `runtime/lib/procs.mjs` | Rotating logs, process start/stop, `runCommandLogged` for tools that start a daemon, `spawnDetached` for the supervisor |
| `runtime/test/runtime-e2e.mjs` | 14-step runtime test on a scratch data folder, including a `prisma migrate diff` check that `schema.prisma` matches the database the migrations create |
| `src/lib/runtime-bridge.ts` | App → supervisor bridge (spawns `amvett.mjs --app-request`) |
| `src/app/api/runtime/route.ts`, `.../backups/route.ts` | Owner-only API for backup/restore/mode/restart |
| `src/components/runtime-controls.tsx` | Backup & restore, mode switch, restart UI |
| `src/app/(app)/settings/system/page.tsx` | System page: runtime, database, worker, address, storage status |
| `prisma/schema.prisma` + migration `20261003140000_system_audit_events` | Audit event types for backup/restore/mode/restart |
| `prisma/schema.prisma` + migration `20261006120000_resume_deleted_event` | Declares `LICENSE_IMPORTED`, `LICENSE_REJECTED` and adds the missing `RESUME_DELETED` label — the generated client had drifted from the database, so those audit rows were lost |
| `src/lib/audit-events.test.ts` | Fails the build when an event type is recorded in code but missing from `schema.prisma`, or declared in the schema but never created by a migration |
| `src/app/setup/setup-wizard.tsx` | First-run wizard: account creation and sign-in are separate phases, an `account-ready` panel replaces the dead end, a reachability check stops next-auth's bare error page, and a failure is reported to the local log |
| `src/app/api/setup/route.ts`, `src/app/api/setup/diagnostics/route.ts` | Refusals and successes are logged with technical detail; a failure that happens in the customer's browser is written to `logs\server.log` |
| `docs/INSTALLER.md` | Technical + customer guide for the installer |
| `docs/LOCAL_EDITION.md` | Updated: installer, backup, uninstall, LAN are now real features |
| `src/lib/licensing/public-keys.ts` | Trusted verification keys; holds the production key (id `prod`, `development: false`) |
| `tools/license-generator/keys/prod-private.pem`, `prod-public.pem` | Production signing keypair (private half stays off the build machine; gitignored) |
| `tools/key-generator/issued/Sharma-Recruitment-STARTER-AMV-PROD-0001.lic` | Issued sample production licence, imported by payload test step 13 |
| `AMVett\` | Customer folder: `AMVett-Setup-x64.exe`, its `.sha256.txt`, `INSTALL.txt` |

## 3. Bundled runtime — nothing for the customer to install

Inside the installer: Node.js 22 runtime (`node\node.exe`), the Next.js
production server (`server\server.js` + `.next`), the processing worker
(`worker\worker.cjs`, bundled with esbuild), PostgreSQL binaries and libraries
(`runtime\postgres\`), the OCR language model (`runtime\ocr\eng.traineddata.gz`),
Prisma migration SQL, and the supervisor (`runtime\amvett.mjs`). The customer
never installs Node, PostgreSQL, Prisma, Tesseract, or edits environment
variables, and never opens a command prompt.

## 4. Data lives outside the install folder

Install folder: `%LOCALAPPDATA%\Programs\AMVett`.
Data folder: `C:\ProgramData\AMVett` (`%LOCALAPPDATA%\AMVett` only when
ProgramData is not writable), containing `database`, `storage`, `backups`,
`logs`, `config`, `license`. The location is recorded in
`<app>\install.json`, which the installer deliberately does **not** overwrite on
upgrade. Verified by test step 4 and by the upgrade step.

## 5. Database initialisation and migrations

On first start the supervisor runs `initdb` (UTF8, scram-sha-256, data
checksums, loopback-only `listen_addresses=127.0.0.1`, port 55432) and creates
the `amvett` database. Migrations are applied by `runtime/lib/migrate.mjs`,
which replicates Prisma's `_prisma_migrations` bookkeeping; a migration whose
checksum changed is refused rather than re-run, and no migration is ever
destructive. Verified: 10 migrations applied, Prisma agrees, re-running is a
no-op, and `prisma migrate diff` proves `prisma\schema.prisma` describes exactly
the database the migrations create (runtime e2e). That last check exists because
the two had drifted once: the database had `LICENSE_IMPORTED` and
`LICENSE_REJECTED` labels the schema did not declare, so the generated Prisma
client refused them and every licence import lost its audit row.

## 6. Production startup — never `npm run dev`

The supervisor starts `server\server.js` with `NODE_ENV=production` and
`next start`-equivalent behaviour; the payload test asserts the installed app
reports `mode: "production"`. Development-only variables
(`AMVETT_INTERNAL_BUILD`, `AMVETT_LICENSE_MODE`, `AMVETT_EDITION`, `PORT`,
`HOSTNAME`) are stripped from the child environment, so a customer build cannot
fall back to development licensing.

## 7. Worker starts automatically and restarts safely

The worker is started by the supervisor alongside the database and server, and
is restarted up to 5 times in 5 minutes if it exits; it also has a stop-file so
shutdown is clean. Its heartbeat is visible on the System page. Verified in the
payload test (worker heartbeat) and runtime e2e.

## 8. Single-PC mode

Default mode. The app binds to `127.0.0.1` only; nothing is exposed to the
network and no firewall rule is created. Verified: in single mode the LAN
address is not reachable (payload test step).

## 9. Office-LAN mode and firewall

Switching to **Office LAN** on the System page makes the supervisor bind the
server to the first real network adapter address, compute the public URL
(`http://<lan-ip>:53821`), and add a Windows Firewall rule (`AMVett`) for the app
port on the **private** profile only, via a UAC prompt. The database port is
never opened. The mode can also be chosen during installation (task
"Office network mode"). Verified: LAN URL is reported and reachable in office
mode and not in single mode (payload test step "LAN … office mode only").

## 10. Backup

**System → Backup & restore → Create backup** (optional note) writes one archive
into `<data folder>\backups` containing every table as JSONL, all uploaded
resumes, the licence file and settings — but **not** `amvett.env`, so a backup
contains no database password or session secret and is safe to copy off the
machine. Retention keeps the newest 10 by default. Verified: backup taken while
running, archive entries readable, retention pruned (runtime e2e + payload test
via the app API).

## 11. Restore

Pick a backup, confirm, and the supervisor takes a safety copy, stops the
server, drops and recreates the schema, re-applies migrations, restores rows in
batches, resets sequences, restores files, and restarts services. Verified:
damage-then-restore round trip on the runtime e2e.

## 12. Update behaviour

Running a newer `AMVett-Setup-x64.exe` over an existing installation stops the
running app (`PrepareToInstall`), replaces program files, and leaves
`install.json`, the data folder, the database and resumes untouched. Verified:
the upgrade step ran while the app was running, then signed in with the account
created before the upgrade.

## 13. Uninstall behaviour — data kept by default

The uninstaller stops the services, removes program files, shortcuts and
`install.json`, and shows a message telling the customer where their data lives.
It never deletes the data folder; removing data is a manual step. Verified:
app gone, shortcuts gone, database and resumes intact.

## 14. Reinstall

Because the data folder and its configuration are untouched by uninstall, a
later install reconnects to the same data folder; the wizard does not reappear
once an admin exists. (Same mechanism as the upgrade step, which is verified.)

## 15. Secrets policy

First start generates `config\amvett.env` with a random database password and a
48-byte `NEXTAUTH_SECRET`; no development secrets are shipped. The installer
test asserts the generated file contains real secrets and no
`AMVETT_LICENSE_MODE=development`.

## 16. Licensing

A bundled local licensing system (signed licence files, edition/seat/job limits)
is enforced in the packaged build; a fake licence file is refused and
`developmentMode` is false. The licence is stored in `<data folder>\license` and
is included in backups.

Importing a licence records a `LICENSE_IMPORTED` audit event (a refused one records
`LICENSE_REJECTED`); the payload test reads the row back out of the database, so
the audit trail cannot silently stop working again. **The production key ceremony is complete.** The keypair was generated with
`npm run license:keygen -- --id prod`; the public half is compiled into the build
(`PRODUCTION_KEY`, id `prod`, `development: false`) and the private half stays on
the vendor machine (gitignored, back it up offline). A sample licence was issued
for a real-shaped customer (`Sharma Recruitment`, STARTER, 3 users, perpetual),
and payload test step 13 imports that file into the packaged build and requires
`licensed: true`, `keyId: prod`. Licences signed with the development key, or
with an unknown id, are still refused (`unknown_key`).

## 17. First run

First launch opens the browser on the setup wizard: company/agency name plus
administrator name, email and password, then the licence file. The wizard can
only run once (afterwards it returns 403/redirect), and public registration is
blocked until setup is complete. Verified end-to-end in both the payload and
installer tests, and by hand on a real installation (wizard → licence →
sign-in → restart → sign-in, see §24).

Creating the account and signing in are two separate phases. If signing in
does not work — the local service stopped answering, a request was blocked, the
reply was not JSON — the customer sees **"Your company and administrator account
were created"** with a *Go to sign in* button instead of a dead end, because the
account already exists by then. Every such failure is written to
`<data folder>\logs\server.log` with the stage, the message, the page and the
browser, so a support call can be answered from the log; the wizard also checks
that the sign-in service answers before it lets itself fail silently.

## 18. Health and status

`/api/health` reports status, mode and version; the supervisor writes
`config\status.json` every 5 s (database, server, worker, LAN URL) and the
System page renders it, including application mode, address for other office
PCs, runtime supervisor state, database state, server state and worker restarts.
A friendly `logs\startup-error.html` is written if startup fails.

## 19. Errors shown to the customer are friendly

The supervisor logs details to `<data folder>\logs\runtime.log` (5 MB rotation)
and shows a plain-language page instead of a stack trace. The runtime bridge
returns a one-line customer-safe message for every failure (e.g. "That backup
file does not exist.").

## 20. Repeatable build

Two commands: `node scripts/build-payload.mjs` then
`node scripts/build-installer.mjs` (which runs the payload build itself unless
`--skip-payload`). The compiler is pinned to Inno Setup 6.7.3 and cached in
`.tools`, so the same inputs produce the same installer; the SHA-256 is written
next to the output.

## 21. Testing performed

| Test | Result |
|---|---|
| `runtime/test/runtime-e2e.mjs` — fresh cluster, migrations, Prisma agreement (**and `schema.prisma` matches the migrations**), backup/restore, retention, clean stop | **14/14 pass** (re-run 8 Oct after the runtime change; the resume-reader stage skips itself in a development checkout, §28) |
| `scripts/test-payload.mjs` — copy payload, init, production start, wizard, register blocked, sign-in, licensing enforced, **licence signed with the production key imported (`keyId: prod`, STARTER, 3 users) and read back from the audit trail**, a browser failure recorded in the local log, **OCR through the packaged dependencies** (the step now proves tesseract.js was loaded from the installed application, and that all three CPU-level cores are in the payload — it failed on the previous build, §27), **the resume-reader self-test at startup and the guard that catches a removed engine build (§28)**, worker, status, LAN vs single binding **plus the firewall state, the port it really covers and the network's own category**, System-page bridge (real backup + restore-inspect), stop releases ports, **the shortcut launch survives its own window closing (the reported hang)** | **21/21 pass** (8 Oct on this build: the two new resume-reader steps of §28, and the runtime-bridge step now also asserts that the snapshot the System page renders reports the reader as working) |
| `scripts/test-installer.mjs` — real silent install (no admin rights), file inventory, no dev material, data folder, **the customer's account fully controls its own data folder**, shortcuts, **a correct "start when I sign in to Windows" entry**, first run, upgrade keeps data **and the sign-in entry**, sign-in after upgrade, **the sign-in entry bringing the whole stack up from cold with no browser**, uninstall keeps data **and removes the entry** | **12/12 pass** (re-run 8 Oct on the rebuilt `.exe`) |
| `scripts/test-customer.mjs` — the shipped build installed the customer's way (no admin rights), the desktop shortcut serving the wizard, first run, the production licence, an owner adding **two recruiters whose passwords AMVett generates**, the three-seat limit refusing a fourth account, a recruiter signing in and being refused the team and licence endpoints, a job and a one-block job description, **21 real resumes uploaded in one batch and processed by the background worker (13 read by OCR, 18 OCR passes)**, an unsupported file refused without disturbing the batch, every readable resume producing the right candidate, the unreadable control failing honestly, scoring, shortlist + pinned note + screening questions, the Starter licence allowing and refusing what it says, resumes downloaded byte-for-byte (SHA-256), the database/data folder/screen agreeing, a stop and start from the sign-in entry, and an uninstall that keeps the customer's data | **23/23 pass** (8 Oct) — `docs\evidence\customer-copy.json` |
| `scripts/test-reboot.mjs` — installs with the sign-in task, **arms a restart check** (boot record, sign-in shortcut, hashes and row counts), **cold start after killing all 14 processes with no shutdown**, then re-checks health, one-of-each process, the data fingerprint, sign-in and the licence | **install/arm 5/5, cold start 9/9 pass** (re-run 8 Oct on this build, with the new `ocr` stage in the path) — see §26 |
| `scripts/test-lan.mjs` — office-network mode, binding, the published address, **Windows Firewall rule for exactly this port on private networks only**, the network's own category, and the second computer's folded-in probe result | **5/7 on this machine** — see §26 for the two that cannot pass here |
| `npx vitest run` — whole unit suite, including the audit-event drift guard | **243/243 pass (26 files)** (7 Oct; no TypeScript changed since) |
| harness corrections made during this work (the product was not changed by them): four in `test-customer.mjs`, one in `test-payload.mjs` | listed in full under §22 |
| `npx vitest run src/lib/licensing` — key conventions, verification, entitlements | **47/47 pass** |
| `npx tsc --noEmit` | clean (no `.ts`/`.tsx` file changed in this round) |
| `npm run build` (production, includes `/api/runtime`, `/api/runtime/backups`) | pass |

## 22. Known limitations

- **The installer is unsigned.** SmartScreen will warn on first run; a code-signing
  certificate is required to remove this.
- **LAN access from a second computer is still not proven on real hardware.**
  Everything the host must do is now checked automatically and passed here
  (listening on the office address, an enabled private-only firewall rule for
  exactly the port, the published address serving `/api/health` and `/login`),
  but the last hop — another computer actually opening it — needs another
  computer. This machine cannot supply one: its only active network is a
  **Public** hotspot, and a private-only rule lets nothing through on a public
  network (§26 item 6). The probe that closes this is one command on the second
  PC (`scripts/lan-probe.ps1`, no installation needed there).
- **A real restart has not been performed on this machine.** The promise was
  checked to the edge of what one boot allows: every process killed with no
  shutdown, then the *actual* sign-in shortcut bringing the stack back with the
  data byte-identical (§26). The arm/verify pair that proves the boot itself
  changed is implemented and its guard was exercised (a `--verify` without a
  restart refuses with "this machine has not restarted"); running it needs a
  deliberate restart of the machine.
- **The customer-copy harness needed four corrections before it could pass, and
  the payload harness one; none of them changed the product.** Written down
  because this is the class of mistake that either hides a real failure or fakes
  a pass: (1) the extraction-method check counted the deliberately unreadable
  control as a "text PDF" and demanded `PDF_TEXT` for a file that correctly has
  no extraction; (2) the licence check expected the refusal to name the next
  plan ("Professional") although the product names the *capability* it cannot
  provide, and expected a recruiter to read `GET /api/license`, which is
  deliberately owner-only; (3) it resolved a resume's `storageKey` as though it
  carried a `storage/` prefix, so a file that was on disk looked missing; (4) its
  database client had no `error` handler, so stopping the stack underneath it
  (which the run does on purpose) killed the harness with an uncaught
  `ECONNRESET` mid-step. The payload suite's one: it required any `AMVett`
  firewall rule on the machine to be for its scratch port, which cannot hold
  where the real port's rule already exists — it now checks what the product
  *reports* about that rule (including `matchesPort: false`) instead.
- **The System page does not warn about a public network, or about a rule that
  covers a different port.** `status.json` carries everything a customer would
  need (`exists`, `enabled`, `port`, `matchesPort`, `privateOnly`, `profiles` —
  the packaged suite now checks that Windows and the product agree on all six),
  but the page only warns when no rule exists at all
  (`src/components/runtime-controls.tsx:354`, and the bridge's own type in
  `src/lib/runtime-bridge.ts:47` drops the other five fields). So a customer
  whose network is Public, or whose rule belongs to an older AMVett on another
  port, is told nothing. (Finding, not a regression: §26.)
- **The firewall rule outlives an uninstall, but not a mode change.** The
  uninstaller stops the application and does not remove the `AMVett` rule, so an
  uninstalled copy leaves its port allowed on private networks — removing it
  needs an administrator. Switching back to Single PC mode *does* remove it
  (`runtime/amvett.mjs` calls `removeFirewallRule` on that path), which is what
  happened to the rule this machine carried: after the 8 Oct packaged run ended
  in Single PC mode, `netsh advfirewall firewall show rule name=AMVett` reports
  no rule at all. See §26.
- **Not a Windows service**, by design: AMVett runs after sign-in and the
  supervisor keeps its three processes alive.
- **Backups are local.** Copying them off the machine is the customer's step.
- **The resume-reader self-test proves the engine, not every resume.** It reads
  one generated page through the packaged engine with the bundled English model
  (§28). Rotation, low quality and unusual fonts are covered by the customer
  harness's corpus (13 scanned or photographed files, 18 OCR passes, all read
  correctly) rather than by every start. Only English is bundled; another
  language is fetched by Tesseract as before, and that path is not part of the
  check.

## 23. Remaining manual steps before sale

1. **Replace the customer-facing copy.** `AMVett\AMVett-Setup-x64.exe` (and its
   `.sha256.txt`) is still the 7 Oct build, whose OCR is broken (§27). Copy the
   verified `dist\installer\AMVett-Setup-x64.exe`
   (`7efed50f…`, 95.7 MB) over it and update the hash file next to it. Left
   untouched here because replacing what a customer may already have is a
   release decision.
2. **Code-sign** `AMVett-Setup-x64.exe` (and optionally the bundled
   `node.exe`) with a purchased certificate, then rebuild and re-run
   `scripts/test-installer.mjs`.
3. On a **second computer in the same office** run
   `powershell -ExecutionPolicy Bypass -File scripts\lan-probe.ps1 -Url <the address AMVett shows>`,
   then fold its evidence in here with
   `node scripts/test-lan.mjs --data-dir <data folder> --probe-result <the file it wrote>`.
   If that computer cannot connect, check the network's own category first: the
   Wi-Fi/Ethernet must be Private, not Public.
4. On a machine that may be restarted, run
   `node scripts/test-reboot.mjs --install`, then `--arm --runonce`, restart
   Windows (`shutdown /r /t 60`, a full restart), and read
   `docs\evidence\reboot-verify.json` — the check runs by itself at the next
   sign-in. `--uninstall` afterwards removes everything it installed and keeps
   the evidence.
5. Optionally add a **Windows service** wrapper later if "runs before anyone
   signs in" becomes a requirement.
6. **Put the network's category and the rule's port on the System page** (see
   §22): `firewallStatus()` already returns them and `status.json` already
   carries them, so this is a small change in `runtime-bridge.ts` and
   `runtime-controls.tsx` plus a rebuild — the one finding from this round that
   is still only a finding.

## 24. Manual end-to-end on the shipped build

Driven by hand in a browser against the shipped installer — not a test harness —
on the previous build `d29f5ec9…` (7 Oct, 101,024,159 bytes; the OCR defect of
§27 was found later by the automated customer-copy run, and this manual pass did
not include a scanned resume), installed silently as a standard user with no
admin rights:

**The shortcut (the reported failure).** Launched exactly as a double-click does
(a fresh console window): the window showed `Starting AMVett…`, then each stage,
then `AMVett is ready: http://localhost:53821 (5s)` and closed by itself; the
application answered `/api/health` with 200 and the browser opened on it. On a
*fresh* data folder the first start took 15.8 s and recorded
`database 7115 ms · schema 345 ms · server 4082 ms · worker 2875 ms`; the second
start (same folder) took 3.8 s with `628 / 171 / 1244 / 835 ms`. Repeated
checks on the installed product:

- **Already running** — a second double-click reports "already running", opens
  the app and starts nothing: exactly 1 supervisor, 1 postmaster, 1 server,
  1 worker afterwards.
- **Two quick double-clicks on a stopped app** — still exactly one of each, no
  duplicate database or server.
- **Port conflict** — with another program holding 53821 the launcher exited 1
  immediately with `Port 53821 is already used by another program (pid …)`, wrote
  `logs\startup-error.html` with the same text and started nothing.
- **A failing step is reported, not hidden** — a data folder whose `database`
  entry was not a PostgreSQL cluster gave exit 1 after 5.8 s, a stage record of
  `state: failed, failedStage: database` with the real error text, and the error
  page.
- **Temporary database failure** — killing the postmaster by hand: the watchdog
  restarted it and `/api/health` was 200 again 3 s later.
- **Stop** — `--stop` returned 0 and left no process behind (and, in a separate
  test where the database pid file had been removed, it correctly reported
  `AMVett did not stop completely … database still running` and exited 1).

**Fresh first run → licence → sign-in** (on a separate clean data folder, so no
other data folder on the machine was touched):

- **Wizard step 1** (company, administrator, email, password) → `POST /api/setup`
  **201**, then providers/csrf/callback **200**, and the wizard advanced to step 2
  instead of showing the old dead end.
- **Licence step** with the production key
  `Sharma-Recruitment-STARTER-AMV-PROD-0001.lic` → `POST /api/license` **201**,
  "AMVett is ready", *Open AMVett* → `/dashboard`, signed in as the new
  administrator. (A corrupted copy of the same file was rejected with **400**
  "The licence signature does not match its contents" and recorded as
  `LICENSE_REJECTED {problem: "bad_signature"}` — validation is not weakened.)
- **First run cannot repeat:** `/setup` redirected to `/login`, and
  `GET /api/setup` returned `{complete: true, hasAdmin: true, hasLicence: true}`.
- **Restart:** the app was stopped (exit 0, no processes, port closed) and
  started again; the same administrator signed in with a deliberately mixed-case
  email (`Owner@Sharma.Test`), and the tenant, account and licence were intact.
- **Database read-back:** tenant `Sharma Recruitment` (slug `sharma-recruitment`,
  plan STARTER), one `OWNER` account with a 60-character bcrypt hash and no
  plaintext, audit rows `USER_REGISTERED` and `LICENSE_IMPORTED`
  (`AMV-2026-2657`), 25 `EventType` labels and 10 applied migrations.
- **Logs:** `logs\runtime.log` holds the staged startup with timings;
  `logs\server.log` holds `workspace created` and `first-run setup created the
  administrator account`; no `ERROR` line in either.

The two audit event types earlier builds dropped silently
(`LICENSE_IMPORTED`, `LICENSE_REJECTED`) now write correctly on a real
installation.

## 25. The hanging "Starting AMVett" window — cause and fix

Reported symptom: double-clicking the desktop shortcut opened a console window
saying `Starting AMVett`, the window stayed, and the application never opened.
Reproduced by running the installed shortcut exactly as Explorer does (a fresh
console window) and recording the process tree, `/api/health` and the logs every
two seconds. There were **two** independent defects, both invisible in the
development checkout and to every test that existed before this work — every
harness started the runtime with `--foreground`, which is not what the shortcut
does.

**(a) The background supervisor was not detached.** The shortcut runs the
runtime without `--foreground`: it hands the stack to a supervisor process and
the window closes. That child was spawned as an ordinary child process, so it
inherited the launcher's console. Measured: launcher alive and supervisor alive
at 5 s, both gone by 8 s, PostgreSQL still running, `/api/health` never
answered, and no error anywhere — the supervisor was killed mid-startup when its
window went away. Control experiment: the same launcher with no console (called
directly from a long-lived parent) started the application in seconds and the
supervisor survived. Fix: the supervisor is started detached with
`windowsHide`, so it has its own process group and no console to lose.

**(b) `pg_ctl start` blocked for its whole timeout.** The database stage waited
45–80 s on this machine although PostgreSQL itself is ready in ~130 ms. Cause:
the runtime ran `pg_ctl` with `spawnSync` and pipes; the postmaster inherits the
caller's handles, so `spawnSync` never sees end-of-file and blocks until its
timeout. Measured directly: with pipes the call returned after exactly the
timeout (25.02 s with a 25 s timeout, 180.01 s with a 180 s timeout) reporting
`ETIMEDOUT` while the server was already up; with stdio pointed at a log file the
same command returned in **0.31 s**. Fix: `runCommandLogged` runs `pg_ctl` with
file-backed stdio, and the exit code, timeout state and duration are logged.

What changed as a result:

- **Explicit stages, each with a timeout and a record.** `database`, `schema`,
  `server`, `worker`, `browser`; results and durations are written to
  `logs/runtime.log` and to `config/startup-stage.json` (per step: `ok`,
  `elapsedMs`, `detail` — or `failedStage` plus the real error).
- **The launcher reports the truth.** It waits (bounded, 300 s) for the
  supervisor's own `ready` record, printing each stage and a progress line every
  15 s. On failure it names the failed step, points at `logs\runtime.log`, writes
  `logs\startup-error.html` and exits 1. It never prints success before the
  supervisor says the stack is up.
- **One stack, never two.** The lock is now taken before the database starts, a
  second launch refuses to build a second database/server/worker, an
  already-running application is detected and simply opened, and a port conflict
  is reported with the owning pid before anything is started. A stale lock
  (reused pid) can no longer block a start.
- **An honest stop.** `--stop` verifies the result (application answering?
  processes alive? database port open?) and fails loudly instead of printing
  "AMVett stopped." over a surviving copy. The lock is refreshed every ~30 s and
  `status.json` is used as a fallback, so a deleted lock file cannot orphan a
  running stack. The worker is confirmed healthy (its own log line for that pid)
  rather than assumed.
- **Sign-in start fixed.** The Windows-startup entry passes `--no-browser`, but
  the flag was dropped when the supervisor was spawned, so it opened a browser
  at every logon. It is now passed on.
- **Tidiness.** A `initdb-*.pw` file left behind only when a first run is killed
  is swept away on the next start (older than ten minutes only).

Measured on the installed build afterwards: launcher exit 0 after 5.0 s, stages
`database` 761 ms / `schema` 158 ms / `server` 1468 ms / `worker` 843 ms, health
200, and the browser really opened (the Chrome window title became "AMVett —
Private Recruitment Software for Agencies"). Regression test: `test-payload.mjs`
step "the shortcut launch outlives its own window" starts the runtime exactly as
the shortcut does and fails if the stack does not survive the launcher exiting.

## 26. Surviving a restart, and being reachable from another computer

Two promises could not be checked from a single machine, so they were turned
into checks that measure everything measurable on either side of what cannot be
measured here: the restart itself, and the second computer. Everything below was
run on 8 October 2026 against the shipped build
(`d29f5ec92c78502f33aedbaeacdbb26779cc1d23867e5976b16e39c7af6fb3c7`); the raw
records are the JSON files in `docs\evidence`.

### The commands

| Command | What it does |
|---|---|
| `node scripts/test-reboot.mjs --install` | installs with the **start when I sign in to Windows** task, completes a first run (company, administrator, a stored resume, the production licence), leaves it running |
| `node scripts/test-reboot.mjs --arm [--runonce]` | records the boot, the sign-in shortcut and a fingerprint of the customer's data; `--runonce` lets the check run by itself at the next sign-in |
| *restart Windows* (`shutdown /r /t 60`) | the one step a check cannot do for itself |
| `node scripts/test-reboot.mjs --verify` | proves the sign-in entry brought AMVett back with the same data — without this check starting anything |
| `node scripts/test-reboot.mjs --coldstart` | the same proof without a restart: kill every process with no shutdown, then run the real sign-in shortcut |
| `node scripts/test-reboot.mjs --uninstall` | removes the installation and the data folder it created, keeps the evidence |
| `node scripts/test-lan.mjs [--data-dir …] [--probe-result …]` | checks every host-side part of the office-network promise and folds in the second computer's result |
| `powershell -ExecutionPolicy Bypass -File scripts\lan-probe.ps1 -Url <address>` | **runs on the second computer**; nothing to install there; writes its own evidence file |

### What was measured

**A restart cannot restart the checker, so the check has two phases.** `--arm`
records the boot time from Windows, the sign-in shortcut (target, arguments,
folder), and a fingerprint of the customer's data — every file in `storage\` and
`license\` by SHA-256, `amvett.env` **by hash only** (its contents are the
installation's secrets), and the row counts, migration count and audit horizon
read from the database while the product is running normally. `--verify` then
requires a *later* boot time and a system uptime shorter than the time since
arming — which is what distinguishes a restart from resuming a Fast-Startup or
hibernated session — and only then looks at AMVett again.

**Cold start after a power cut (the part one boot allows).** The stack was killed
the way a power cut kills it — `taskkill /F /T` on the supervisor, the
application server, the worker and the database, 14 processes in all, with no
stop file and no `pg_ctl stop` — then nothing was started by hand: the shortcut
Windows runs at sign-in (`Startup\AMVett.lnk` → bundled `node.exe` +
`runtime\amvett.mjs --no-browser --quiet`) was launched exactly as Explorer
launches it. Measured:

- **14 processes killed, none survived, nothing restarted itself**, and the port
  stopped answering (the watchdog had died with the supervisor, as it must);
- the sign-in shortcut had the stack **serving `/api/health` again in 6 s**,
  startup stages `database → schema → server → worker`, and **no `browser`
  stage** — the entry does not open a browser window every morning;
- exactly **one** supervisor, application server, worker and database engine
  (10 database processes) — no duplicate stack, the bug class from §25;
- the customer's data **byte-identical**: the stored resume and the imported
  licence by SHA-256, 1 tenant and 1 account at the same rows, 10 migrations
  applied, the audit trail not going backwards, `amvett.env` untouched (a
  restart must never regenerate an installation's secrets);
- the administrator could **sign in** and the licence was **still accepted**
  (`keyId prod`, `AMV-2026-2657`) — the database, the generated credentials and
  the licence all survived;
- the worker wrote a **heartbeat 5 s** before the check passed.

**Both guards for the real restart were exercised.** Running `--verify` on the
same boot refuses to pass: *"this machine has not restarted since the check was
armed (boot time is still 2026-10-04T00:36:12). Restart Windows with `shutdown
/r /t 60` and run --verify again"*, with a system uptime of 404 664 s (4.7 days)
written into the record; `docs\evidence\reboot-verify.json` holds that failure on
purpose, and after a real restart the same command overwrites it with the
success record. The second guard — the one that catches a machine resumed from
Fast Startup or hibernation, where Windows reports the *original* boot time —
was exercised by arming with a deliberately earlier boot record, which produced
*"this system has been up for 404 618s although the check was armed 1s ago, so
Windows resumed a saved session instead of restarting. Restart with `shutdown /r
/t 60` (a full restart, not a Fast-Startup shutdown) and run --verify again"*.
This machine was not restarted (it is a working machine, and the decision is the
operator's), so the reboot leg is *armed and guarded but not executed* — the
cold-start record is `docs\evidence\reboot-coldstart.json`.

**The unattended mode was exercised too.** `--arm --runonce` writes exactly one
`HKCU\…\RunOnce` value (`powershell.exe -NoProfile -WindowStyle Hidden -Command
"& '<installed node.exe>' '<test-reboot.mjs>' --verify --auto"`), so the check
runs by itself at the next sign-in with nothing on screen; `--uninstall` removes
that value again (verified: the key is gone afterwards). A failure in that
unattended run is still recorded — `--verify` always writes its evidence file,
pass or fail — because nobody is watching its console.

**The installer lifecycle covers the same promise.** `scripts/test-installer.mjs`
now installs with the *start when I sign in to Windows* task and checks the entry
at every point of a customer's life: it is created correctly (target, working
directory, `--no-browser --quiet`), it **survives an update** (an upgrade that
quietly disabled it would only be noticed at the next restart), it **starts the
whole stack from cold with no browser stage**, and the uninstaller **removes
it** — a stale start-with-Windows entry would fail at every sign-in for ever.

**Office-network reachability, everything except the last hop.** In Office LAN
mode on this machine (port 53821, address `http://172.20.10.2:53821`):

- the application answered `/api/health` **200** and `/login` **200** on the
  office address, and the socket was listening on **0.0.0.0**, not only on
  loopback (single-PC mode is separately checked to be unreachable from the
  office address, in `test-payload.mjs`);
- the Windows Firewall rule was verified as an **enabled inbound rule for exactly
  port 53821 on the Private profile only** — nothing is exposed to public
  networks. (That rule predates this work: it was created during the earlier
  manual LAN testing. The check itself never raises a UAC prompt; when the rule
  is missing it prints the exact `New-NetFirewallRule` command instead.)
- **the network this machine is on is Public** (a Wi-Fi hotspot), and a
  private-only rule lets nothing through there: `test-lan.mjs` fails that check
  and prints the one-line fix (`Set-NetConnectionProfile … -NetworkCategory
  Private`). This is the failure a customer hits when Windows classifies the
  office Wi-Fi as Public, and it is exactly why the second computer's result
  matters;
- the second computer's probe has **not been run** (no second computer was
  available): the check reports `NOT TRIED` with the exact command for the other
  PC rather than implying success. That probe checks `/api/health`, that the
  front page really is AMVett, and `/login`, from that computer's own network
  stack, and writes an evidence file the host check folds in with
  `--probe-result`.

Truthful scope: fetching the office address from the host itself does **not**
cross the network and is not filtered by Windows Firewall (Windows exempts
traffic whose source and destination are both local), so it proves the binding
and the address, not the firewall path. The probe on the second computer is what
proves the path, and it is recorded as not tried.

### Two findings from doing this

1. **The System page cannot yet tell "the rule is right" from "the network is
   public".** `status.json` carries the rule's state, and here it says
   `exists: true` while colleagues still cannot connect because Windows calls the
   network Public. The information needed is one call away
   (`Get-NetConnectionProfile`); putting the network's category into
   `firewallStatus()` and showing a warning on the System page would turn a
   support call into a sentence. Not changed in this round: it is product code,
   so it needs a rebuild and a re-run of the packaged suites.
2. **The firewall rule outlives an uninstall.** The uninstaller stops AMVett but
   does not remove the `AMVett` rule, so the port stays allowed on private
   networks after the application is gone. On this machine the rule was left in
   place deliberately (removing it needs an administrator prompt, and it predates
   this work). A fix would be an elevated `[UninstallRun]` entry in
   `installer\AMVett.iss`, or a line in the uninstall instructions.

### Where the evidence lives

| File | Holds |
|---|---|
| `docs\evidence\reboot-arm.json` | the boot, the sign-in shortcut, file hashes, row counts, the licence state at arming |
| `docs\evidence\reboot-coldstart.json` | the cold start: the process inventory, health after 5 s, the fingerprint comparison, sign-in, worker heartbeat, and every check's own result |
| `docs\evidence\reboot-verify.json` | the guard refusing to pass without a restart (overwritten by the success record after a real one) |
| `docs\evidence\lan-check.json` | listening addresses, the published and detected addresses, the firewall rule, the network profiles, the second-computer status |

They contain hashes, counts and addresses — never a secret, a password hash or a
session token.

---

## 27. OCR was broken in the shipped build — found by using a real customer copy, and fixed

### What a customer would have hit

Every scanned or photographed resume — the reason the bundled OCR exists at all —
killed the background worker the moment it was read:

```
node:internal/event_target:1101
Error: Error: Cannot find module 'tesseract.js-core/tesseract-core-relaxedsimd'
    at Worker.<anonymous> (…\worker\node_modules\tesseract.js\src\createWorker.js:217:15)
```

The worker exited, the supervisor restarted it, the resume being read failed and
the rest of the batch waited. On screen the recruiter gets "OCR engine could not
start. Please try again later or upload a text-based PDF" and that candidate is
marked failed. Nothing looks wrong before that point: the wizard, the licence,
creating jobs, uploading and reading text-layer PDFs all work.

### Why it happened

Two facts, neither visible to the build on its own:

1. **tesseract.js 7.0.0's Node adapter asks for the wrong core.** Its worker
   passes its own boolean `lstmOnly` to `worker-script/node/getCore.js`
   (`src/worker-script/index.js:42`), while that file compares its argument
   against OEM *numbers* — `[OEM.DEFAULT, OEM.LSTM_ONLY].includes(true)` is
   `false`. So the core Node actually requires is the **legacy-capable** one
   (`tesseract-core-relaxedsimd`, `-simd` or plain, chosen by the CPU), never a
   `-lstm` build. 7.0.0 is the newest release; there is no fixed patch to move to.
2. **The payload pruned exactly the files Node requires.** `pruneWorkerTree()` in
   `scripts/build-payload.mjs` kept `*-lstm.wasm.js` and dropped everything else,
   because its own comment assumed "it creates the worker with `1` = LSTM only, so
   only the LSTM cores are reachable". That is the opposite of what the shipped
   code does. The `.wasm.js` flavour it kept is not even what a bare
   `require('tesseract.js-core/…')` resolves to: that is the loader `.js` plus the
   `.wasm` it reads from disk.

Before (the shipped build) and after (this build), same command, same folder:

| | |
|---|---|
| `require.resolve('tesseract.js-core/tesseract-core-relaxedsimd')` inside the installed worker tree | **before:** `MODULE_NOT_FOUND` · **after:** `…\tesseract.js-core\tesseract-core-relaxedsimd.js` |
| files shipped in `worker\node_modules\tesseract.js-core` | **before:** `tesseract-core-lstm.wasm.js`, `tesseract-core-relaxedsimd-lstm.wasm.js`, `tesseract-core-simd-lstm.wasm.js` · **after:** `tesseract-core.js` + `.wasm`, `tesseract-core-simd.js` + `.wasm`, `tesseract-core-relaxedsimd.js` + `.wasm` |

### The fix

`pruneWorkerTree()` now keeps the plain `.js` + `.wasm` pair for **every** CPU
level (relaxed SIMD, plain SIMD, neither), drops the unreachable LSTM-only and
self-contained `.wasm.js` builds, and then **fails the build** if any of the three
loaders or its `.wasm` is missing — the same mistake cannot be made quietly
again. The installer got 0.7 MB *smaller* (96.4 → 95.7 MB), because a loader plus
its binary is smaller than the embedded `.wasm.js` it replaced.

### Why the test suite had not caught it

`scripts/test-payload.mjs` did run a real OCR pass — but it wrote its script next
to the harness, so `import { createWorker } from "tesseract.js"` resolved from the
**repository's** `node_modules`, which has every core file, instead of from the
packaged copy. The packaged dependency was never actually exercised. That step
now:

- writes the script **inside** the packaged worker folder on purpose,
- asserts the path tesseract.js was really loaded from is inside the installed
  application (`import.meta.resolve("tesseract.js")`),
- checks that all three CPU-level cores (loader + `.wasm`) are in the payload.

It fails against the old build and passes against this one.

### Proof on the fixed build

| Check | Result |
|---|---|
| `require` of the exact module named in the crash, taken from the rebuilt payload | resolves to the packaged file |
| Real OCR through the packaged tree — packaged Node, packaged canvas, bundled `eng.traineddata.gz`, no network | read `"Aarav Sharma React TypeScript"` at 92% (`test-payload.mjs` 19/19) |
| The installed product, end to end: 21 resumes uploaded by a recruiter, 13 of them scanned or photographed (18 OCR passes) | **20/20 readable resumes produced the right candidate**, all 20 scored, the unreadable control failed honestly, in 39 s — `docs\evidence\customer-copy.json` |
| The same run, uninstalled afterwards | application and shortcuts gone, the customer's 21 stored files intact |

### What this means for the delivered copy

The installer in `AMVett\` (the customer-facing copy) is still the **old build**
with this defect (`d29f5e…`, 7 Oct). The fixed build is
`dist\installer\AMVett-Setup-x64.exe`; the fix is in every build from `498b7ba1…`
onwards, and the newest one (`7efed50f…`) also carries the resume-reader self-test
of §28, so this fault can no longer reach a customer silently. Replacing a
delivery copy is a release decision, so it was left untouched — it is item 1 of
§23.

---

## 28. The resume reader now proves itself — at install time and at every start

§27 is why this exists: a packaging fault in the OCR engine could only be found by
a customer uploading a scanned resume. That can no longer happen silently.

### What runs, and when

| When | What runs | Where the result goes |
|---|---|---|
| **Install** (`runtime/amvett.mjs --init`, which the installer runs) | the full check, once | printed by the installer, recorded in `install.json` under `ocr` |
| **Every start** (stage `ocr`, after the worker) | the file check always; the real OCR pass only when the engine, the model or the build changed (a fingerprint of every file it depends on) | the startup record `config/startup-stage.json`, a warning in `logs/runtime.log` when it fails, `config/ocr-check.json` |
| **Every status write** (every few seconds) | the file check, milliseconds, merged with the remembered result | `status.json` → System page → Runtime controls |
| **On demand** | `node runtime/amvett.mjs --ocr-check [--data-dir <folder>] [--json] [--quiet]` — exit 0 when it read a test page back, 1 when it did not, 2 when there is no installation | printed; `doctor` shows the same line |

Two halves, because one is nearly free and the other is the actual proof:

- **File check** — every engine build any CPU can ask for (`tesseract-core`,
  `-simd`, `-relaxedsimd`, each as `.js` **and** `.wasm`), the bundled English
  model, the worker bundle and the check script. Deleting one of those files after
  the last check becomes a warning in `status.json` within seconds, without
  restarting anything.
- **Real pass** — `worker/ocr-selftest.mjs`, shipped *inside* the packaged worker
  folder so `tesseract.js`, its core and the canvas library resolve from the
  packaged copies and never from a checkout, draws a page with the packaged
  canvas, reads it with exactly the product's options
  (`createWorker("eng", 1, { langPath: <bundled>, gzip: true, cachePath: <data>/cache/ocr })`)
  and compares the text it gets back. No network: if Tesseract tried to download
  the model the check fails, and it reports which engine build the Node adapter
  asked for — the exact fact that was missing when §27 happened.

### What it costs

Measured here: **2.2 s** for the first pass on a fresh build, **1.5 s** from the
cache, and a few milliseconds on a start where nothing changed. The customer-copy
install went from 15 s to 41 s of installer time, because the install now proves
the reader once (the check itself reported 2.65 s of that; the rest is the first
run of freshly written files on this machine).

### What the tests prove — including that the check can fail

| Check | Result |
|---|---|
| `test-payload.mjs` — the startup record carries an `ocr` stage, and `config/ocr-check.json` plus `status.json` report the engine build that read the page | ok — stages `database → schema → server → worker → ocr` |
| `test-payload.mjs` — **the guard is exercised**: with the engine build the adapter asks for removed from the *packaged* payload, `--ocr-check` exits **1** naming the file, and exits **0** again once it is restored | ok |
| `test-customer.mjs` — a real installation: `install.json` carries the install-time result, and the restart from the sign-in entry runs the `ocr` stage again | ok (`23/23`) |
| **`test-reboot.mjs` cold start on this build** — the sign-in shortcut brings the whole stack back as `database → schema → server → worker → ocr`, no browser, data byte-identical, one of each process | ok (`install/arm 5/5`, `cold start 9/9`) |
| **A real browser, on a real installation** (payload stack on scratch ports, signed in as its owner): the System page shows “Resume reading (OCR) works: tesseract-core-relaxedsimd read a test page back (93% confidence, 1658 ms)”; with that engine file removed it shows “Resume reading (OCR) cannot work: the OCR engine build tesseract-core-relaxedsimd.js is missing.” within seconds, without a restart; with the file restored it shows the working line again | ok |
| `npx tsc --noEmit`, eslint | clean |

### Limits, stated

- It proves the **engine**, not every resume: one generated page. The customer
  harness's corpus (13 scanned or photographed files, 18 OCR passes, incl.
  rotated, low-quality and unusual fonts) is what covers real-world files.
- Only English is bundled. Another language is fetched by Tesseract the way it
  always was, and that path is not part of this check.
- A failure is reported, never fatal: AMVett starts anyway and text-based resumes
  keep working. For a background service that is the right trade — the customer
  sees the warning on the System page instead of a dead application.

---

## 29. One file that explains an installation to support

Everything needed to explain a failure already exists on the customer's PC — it
is spread across six log files, the status snapshot, the startup stages, the
installation record and the health check. Asking somebody to find and email
those is how a support call becomes an afternoon. But they also hold the
database password and the sign-in secret, because a failed connection strings its
password into the error it logs. Two requirements pulling against each other:
give support everything, and give it nothing secret.

### What it is

```bash
node runtime\amvett.mjs --support-bundle [--out <file>] [--json]
```

It writes `support\AMVett-support-<date>-<time>.zip` inside the customer's data
folder (`C:\ProgramData\AMVett\support` on a default install) and prints the
path; `--out` puts it somewhere else. **It reads and writes files and does
nothing else** — it stops no service, starts none, and touches neither the
database nor the application. That is deliberate: the machine it is run on may be
the one that is broken, and running it must never change the state being
diagnosed.

| Inside | Holds |
|---|---|
| `summary.txt` / `summary.json` | the short version a person reads first, and the same thing for machines: services, failures, counts, what was redacted, and a one-line verdict |
| `installation.json` | version, mode, ports, data folder, computer/OS/Node, **the names of the settings in `amvett.env` — never the values** |
| `status.json` | the supervisor's snapshot as the System page sees it |
| `startup-stage.json` | the stage-by-stage startup record, including the `ocr` stage |
| `doctor.json` | the same checks `amvett doctor` prints, each with `ok` and its detail |
| `logs/…` | the newest part of each log file |
| `README.txt` | what was left out, and what to do with the file |

### Redaction, and how it is proved rather than asserted

A secret reaches a file by more than one route, so the redactor has more than one
pass: the installation's own secret values (from `amvett.env`, by name:
`SECRET`, `PASSWORD`, `TOKEN`, `_KEY`, `PRIVATE`), the password inside a
connection string (`postgresql://user:…@host`),
`password=`/`secret=`/`token=` pairs in any spelling, and
`Authorization: Bearer …`. A fourth pass covers the case where nothing
surrounds the secret at all — a bare JSON value under a field whose name says it
is one (`"dbPassword": "…"`) — where the field name is the only signal there is.
`amvett.env` itself is never collected, and the **number** of replacements is
written into the bundle, so a technician can see that redaction ran without
being told what it removed. The count itself has to survive: `secretsStripped`
ends in “Stripped”, not in a secret word.

Proving it is not a matter of reading the code. Both suites plant the real
secrets — read from the installation's own `amvett.env` — into a log in four
forms (bare, in a connection string, as a bearer token, as `password=`), build
the bundle, then read the **finished ZIP** back entry by entry and search every
byte for the secret, its URL-encoded form, and the probe lines themselves. A
leak fails the suite. The payload suite additionally exercises the bare-JSON
field case against the packaged copy of the module, and checks that the counts
which prove redaction ran are *not* redacted.

### A real bug this found — the status file was forgetting the application's answer

Writing the bundle read the status file the way the System page does and found
`server.http` missing. The cause was not in the bundle: `writeStatus` merges a
partial update (`extra`) over a fresh snapshot, and the watchdog's periodic write
passes `server: { pid, running }` — so from the second write onwards the file
said nothing about whether the application was answering. `http` was present only
in the file written at startup. Fixed by merging nested objects instead of
replacing them, with the stopped-stack write now saying `http: null` explicitly;
`test-payload.mjs` asserts `status.server.http === 200` on a running install so
the field cannot vanish again.

### What the tests prove

| Check | Result |
|---|---|
| `test-payload.mjs` (packaged tree, running on scratch ports): builds a bundle, reads it back — 12 entries, 7 KB, including `logs/runtime.log`, with the doctor's checks inside and the resume reader reported as working | ok |
| the same step: the four planted leak lines are all present in the bundled log and **all four are redacted**; no entry contains the secret, the password, or their URL-encoded forms | ok (8 substitutions) |
| the same step: redacting a bare secret behind a secret-named field removes it, while ordinary fields and the run's own counts survive | ok |
| `test-customer.mjs` (the real installed copy, end to end): the bundle names the same services, the same counts the database and the screen show, and the same resume-reader result | ok |
| the same suite: no secret in any entry, and every planted leak line redacted, on a real installation with real logs | ok |
| `runtime/test/runtime-e2e.mjs`, `tsc`, eslint | clean |

### Limits, stated

- **It is built on the machine that may be broken.** When the supervisor is not
  answering, the bundle says so and carries a live snapshot instead of a stale
  one; when even that fails, `summary.txt` says the snapshot is missing rather
  than presenting an empty file as a healthy one.
- **Logs are capped**: the newest 256 KB of each file, 4 MB in total, with the
  omitted amount written into the bundle. A support call therefore sees the end
  of a long-running failure, not its beginning.
- **Redaction is pattern-based.** It is proved against the ways a secret can
  reach a log today, not against every way one could tomorrow. A secret written
  in a form nobody anticipated could survive; `amvett.env` itself is never
  included, so the database password and sign-in secret are only ever reachable
  through a log line.
- **The customer needs a command line, or support does.** There is no button on
  the System page yet (see §23); today this is a technician's tool.
- It names the computer and the data folder. That is usually the answer to the
  question being asked, and `README.txt` says so plainly.

---

## 30. A port can be taken on one address only — and the office-network step was measuring the PC, not AMVett

The payload suite's office-network step failed on 9 Oct 2026 at 16:23 with
`next: Failed to start server / listen EADDRINUSE: address already in use
0.0.0.0:57811` — while `netstat` showed **nothing listening on 57811**. Every
other step passed, including single-PC mode on the very same port two steps
earlier. That combination is the whole story: the port was not taken *as a
port*, it was taken **on one address only**.

### What was actually happening

Measured on the machine, at the time of the failure and again while writing
this:

| Observation | Result |
|---|---|
| `netstat -ano` for 57811/57812 | no listener; `explorer.exe` (pid 14184) held `172.20.10.2:57811` **and** `:57812` as *outbound* sockets to a remote `:443` |
| Windows' dynamic port range (`netsh int ipv4 show dynamicport tcp`) | starts at **49152**, 16384 ports — so 57811 and 57812 lie inside the range Windows hands out to outgoing connections |
| `bind(0.0.0.0:57811)` | **EADDRINUSE** |
| `bind(127.0.0.1:57811)` | free — which is why single-PC mode worked |
| `bind(0.0.0.0:53821)`, `bind(0.0.0.0:41234)` | free |

The suite had picked its scratch port *inside* the range the OS gives away,
and the OS gave it to Explorer. A synthetic self-connection did **not** reproduce
the block, so the exact Windows rule (which socket shapes block a later wildcard
bind) is not fully pinned down — therefore nothing here depends on it. What the
fix relies on is only the measured fact: **a port can be free on `127.0.0.1` and
unusable on `0.0.0.0` at the same moment**, and office-network mode binds
`0.0.0.0`.

### The three real defects this exposed

1. **The installer probed the wrong address.** `pickFreePort` listened on
   `127.0.0.1`, so at install time it could bless a port that Office LAN mode is
   unable to bind. It now probes **the address the recorded mode will actually
   bind** (`0.0.0.0` in office mode, `127.0.0.1` in single-PC mode) — the mode is
   read before the ports are chosen, because the mode decides which address
   matters. Verified on the packaged tree: with 57811 held on the office address,
   `--init --port 57811 --mode lan` printed `Port 57811 is in use; AMVett will use
   57813 (application)` and recorded 57813.
2. **A taken port was reported as “AMVett did not answer”.** The start waited
   the full `SERVER_START_TIMEOUT_MS` — **180 seconds** — before saying only that
   the application had not answered and to see `logs/server.log`. It now checks
   the port itself before spawning the server and fails in **4 seconds** with the
   port, the reason and what to do:

   > Port 57811 is in use by another program on this computer, so AMVett cannot
   > start (office-network mode needs it on every network address). Close that
   > program, or restart the computer, and start AMVett again.

   Recorded where the customer's launcher window and the support bundle already
   look: `startup-stage.json` (`state: failed`, `failedStage: server`) and
   `logs/runtime.log`. Verified against the packaged runtime by putting the
   blocked port back: `exit 1 after 4 s`, stage `server` failed after 6 ms.
3. **`--init --mode lan` was silently ignored.** Writing the check for (1)
   meant passing the installer's own flag, and it turned out the runtime never
   parsed `--mode`. `installer/AMVett.iss` runs
   `--init --mode {code:GetMode}`, where `GetMode` returns `lan` when the customer
   ticks “other computers will use AMVett” — so that choice was recorded as
   **single-PC mode on every install**, and the office PCs could not reach the
   machine. The branch now exists; `--init --mode lan` records
   `office network mode` (proved on the packaged tree), and the suite keeps
   passing `--mode single` for a reason instead of by accident.

### What changed in the test itself

- Scratch ports are now chosen at run time **below 49152** and proved bindable
  on `0.0.0.0` *and* `127.0.0.1` before use, so the suite measures AMVett instead
  of the machine's other programs. The chosen pair is printed in the header, and
  the run that produced this section used 41129/41130.
- The copy step now refuses a payload that carries a developer's install record
  (`dataDir`/`port` in `dist/payload/app/install.json`). That record is what
  broke a re-run after a manual `--init` against the payload tree, and since the
  Inno installer deliberately never overwrites a customer's record
  (`onlyifdoesntexist`), such a file would ship as the customer's settings. The
  payload build always rewrites that file, so a build is the fix; the check makes
  sure nobody has to discover it through a confusing failure in the next step.

### What the tests prove

| Check | Result |
|---|---|
| a port held on the office address only: `bind(0.0.0.0:<port>)` fails, `bind(127.0.0.1:<port>)` succeeds, ports outside the dynamic range bind on both | measured, recorded above |
| packaged tree, `--init --port 57811 --mode lan` with 57811 held on `0.0.0.0` | ok — port moved to 57813, mode recorded as office network |
| packaged tree, start in office mode on a recorded port that is held | ok — `exit 1 after 4 s`, stage `server` failed in 6 ms naming the port; record and log agree |
| `node scripts/test-payload.mjs` (rebuilt payload) | 22/22 — including the office-network step that failed before: office mode reachable on the office address, single-PC mode not, and the firewall state reported as it really is |
| `node scripts/test-customer.mjs` (the rebuilt `AMVett-Setup-x64.exe`, 95.7 MB, SHA-256 `54412b0f…`) | 23/23 — the same install end to end, including the support bundle on a real installation |
| `node runtime/test/runtime-e2e.mjs` (the changed `--init` path, real PostgreSQL) | 14/14 |
| `npx tsc --noEmit`, eslint on the changed runtime and test files | clean |

### Builds and runs

Only `runtime/` and `scripts/` changed, so the payload was rebuilt with
`node scripts/build-payload.mjs --skip-build` (the Next.js build is untouched;
the runtime files are copied verbatim). The installer — which embeds that
payload — was rebuilt with `node scripts/build-installer.mjs --skip-payload`.
Both suites above then ran against those artifacts, not against the sources.

### Limits, stated

- **The default port still sits inside the default dynamic range** (53821, like
  the database's 55432). A customer can therefore still meet this condition —
  the difference is that the installer now avoids a port that is taken *at
  install time* on the address that matters, and a start that meets one names it
  in seconds instead of after three minutes. Choosing a port below 49152 for an
  office install removes the class entirely; that is a product decision, not a
  test one, and it is deliberately not taken here.
- The dynamic range is the *default*; a machine that changed it, or that carries
  an exclusion range, can still block a port that looks free. The probe binds the
  real address, which is one step better than reading a list of ranges, and it
  can never be perfect: the port can also be taken between the check and the
  server's own bind. The 180-second wait remains as the backstop for that.
- The exact Windows rule for wildcard-versus-specific binds was not pinned down
  (a synthetic self-connection did not reproduce it). The fixes avoid depending
  on it, and the observation that matters — free on `127.0.0.1`, unusable on
  `0.0.0.0` — is reproduced and recorded above.
