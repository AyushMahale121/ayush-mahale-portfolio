# AMVett — Windows installer & local runtime

How AMVett is packaged for a normal customer with no technical knowledge, and
how to build, test and support that package.

---

## 1. What the customer does

1. Double-click **`AMVett-Setup-x64.exe`**.
2. Accept the defaults (a per-user install — **no administrator rights needed**).
   Two optional checkboxes: *Office network mode* and *Start AMVett when I sign
   in to Windows*.
3. Open **AMVett** from the desktop shortcut.
4. Fill in the first-run wizard: company/agency name, admin name, email and
   password.
5. Import the `.lic` licence file.
6. Work.

The customer never runs `npm`, `node`, `npx`, Prisma, PostgreSQL, Tesseract or
any environment setup. There is no terminal window and no service to configure.
AMVett needs **no internet connection** for any of this.

---

## 2. Installer technology: Inno Setup

Chosen over NSIS / WiX / MSI because:

| Requirement | Why Inno Setup fits |
|---|---|
| Per-user install without admin | First-class `PrivilegesRequired=lowest`; NSIS needs more scripting, WiX/MSI is awkward for non-admin per-user installs. |
| One self-contained `.exe` | Single-file output by default; MSI would need a bootstrapper for the bundled runtime. |
| Upgrade over the top | `CloseApplications`, versioned `AppId`, and file-level control make in-place upgrades predictable. |
| Data safety | Uninstall and upgrade behaviour is explicit script, not a default. The customer's data folder is never part of the install tree, so no installer action can touch it. |
| No extra toolchain | The compiler is a small portable download; the build script fetches it into `.tools/`. No Visual Studio, no WiX SDK, no admin install. |
| Readable script | `installer/AMVett.iss` is plain text a support engineer can audit. |

Electron/Tauri were **not** used: AMVett is a Next.js application and rewriting
it as a desktop app would change the architecture for no customer benefit.

---

## 3. What is installed where

```
%LOCALAPPDATA%\Programs\AMVett\        ← application (safe to replace/delete)
  node\node.exe                        ← bundled Node runtime (v22)
  server\                              ← Next.js production build (standalone)
  worker\worker.cjs                    ← bundled background worker
  prisma\migrations\                   ← database migrations the runtime applies
  runtime\
    amvett.mjs                         ← the supervisor (start/stop/status/backup/…)
    lib\                               ← runtime modules
    postgres\{bin,lib,share}           ← bundled PostgreSQL 18
    ocr\eng.traineddata.gz             ← bundled Tesseract language data
  install.json                         ← the installer's record (data folder, port, mode)
  AMVett.ico
```

```
%ProgramData%\AMVett\                  ← customer data (survives everything)
  database\                            ← PostgreSQL cluster
  storage\                             ← uploaded resume files
  backups\                             ← backup archives (zip)
  logs\                                ← runtime.log, server.log, worker.log,
                                         startup.log, pgctl.log, postgres.log
  cache\ocr\                           ← OCR working files
  config\
    amvett.env                         ← generated secrets (DB password, NEXTAUTH_SECRET)
    settings.json                      ← application mode, public address, backup retention
    status.json                        ← live health snapshot (rewritten every 5 s)
    startup-stage.json                 ← what the last startup did, step by step
  license\                             ← imported .lic file
```

`ProgramData` is used because it is machine-wide, writable without elevation for
a normal install, and outside the program folder. If it is not writable, the
runtime falls back to `%LOCALAPPDATA%\AMVett`. The System page always shows the
folder actually in use.

**Nothing in the installer or the runtime ever deletes the data folder.**

---

## 4. The runtime supervisor

`runtime/amvett.mjs` is the only thing that starts processes. It:

1. creates/reads the data folder layout,
2. generates `config/amvett.env` on first start (random DB password, random
   `NEXTAUTH_SECRET`) — never shipped in the installer,
3. initialises PostgreSQL **once** (scram-sha-256, UTF-8, checksums) and starts
   it on **127.0.0.1 only**, never as a Windows service and never on the LAN,
4. applies Prisma migrations safely (checksums verified, never destructive),
5. starts the Next.js production server (`node server/server.js`, `NODE_ENV=production`),
6. starts the bundled worker,
7. waits for `/api/health`, then opens the browser,
8. keeps a watchdog alive: a crashed server, worker or database is restarted
   (max 5 times in 5 minutes, then it stops and logs why),
9. writes `config/status.json` every 5 seconds — the System page reads it.

Commands a technician may use (customers never need them):

```
node runtime\amvett.mjs                 # start (this is what the shortcut runs)
node runtime\amvett.mjs --stop
node runtime\amvett.mjs --restart
node runtime\amvett.mjs --status --json
node runtime\amvett.mjs doctor
node runtime\amvett.mjs backup --note "before upgrade"
node runtime\amvett.mjs restore <file> --yes
node runtime\amvett.mjs mode --lan|--single [--public-url http://192.168.1.10:53821]
```

If start-up fails, the customer gets `logs\startup-error.html` — a plain-language
page naming the failing component and pointing at the log folder. Stack traces
stay in the logs.

---

## 5. Single PC vs Office LAN

| | Single PC (default) | Office LAN |
|---|---|---|
| Server listens on | `127.0.0.1` | `0.0.0.0` |
| Firewall rule | none | one inbound TCP rule for the AMVett port, **Private profile only** |
| Address for others | — | `http://<host LAN IP>:<port>` |
| PostgreSQL | 127.0.0.1 only | 127.0.0.1 only — **never** exposed |

The installer's tasks page records the customer's choice at install time
(`--init --mode lan|single`); switching afterwards is done in **System → Backup,
restore & office network**, or with the `mode` command. The firewall rule is created with a UAC prompt
(`New-NetFirewallRule … -Profile Private`); if the customer declines, the System
page says the rule is missing and shows the exact command, and the application
keeps working locally.

The LAN address is detected automatically (first real network adapter's IPv4).
An administrator can pin one instead (`--public-url`, or `publicUrl` in
`settings.json`). That address is what `NEXTAUTH_URL` becomes, so sign-in from
other office PCs works without editing any file.

**Checking it, and the one thing that silently defeats it.** On the AMVett PC:

```
node scripts/test-lan.mjs --data-dir "C:\ProgramData\AMVett"
```

It checks the mode, the binding, the published address, the firewall rule (this
port only, private profile only) and the network's own category, and it prints
the exact command to run on the second computer:

```
powershell -ExecutionPolicy Bypass -File scripts\lan-probe.ps1 -Url http://<address>:<port>
```

That probe needs nothing installed on the second computer and writes an evidence
file; fold it back in with `--probe-result <file>` so both halves are recorded
together. Until it says so, LAN access is **not proven**.

A private-profile rule lets nothing through while Windows calls the network
**Public** — the failure customers hit when the office Wi-Fi is classified as
Public. The check fails with
`Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Private`
(administrator PowerShell) as the fix, and `installer\AMVett.iss` deliberately
never creates a rule for public networks. The uninstaller does **not** remove the
rule: after an uninstall an administrator should run
`netsh advfirewall firewall delete rule name="AMVett"`.

---

## 6. Backup & restore

**Back up now** (System page, or `amvett.mjs backup`) writes one zip into
`<data folder>\backups` containing:

- `manifest.json` — version, timestamp, row counts, note
- `database/<table>.jsonl` — every table, one JSON object per line
- `files/storage/...` — resume files
- `files/license/...` — the imported licence
- `files/config/settings.json` — application mode (but **not** `amvett.env`, so
  secrets are not spread around in backup files)

Restore terminates database sessions, drops and recreates the `public` schema,
re-applies migrations and inserts the archive's rows, then restores files and
settings. **A safety copy of the current data is taken first** and kept in
`backups\`, so a restore can itself be undone. Retention (`AMVETT_BACKUP_KEEP`,
default 10) prunes the oldest archives.

Restore is Owner/Admin only, requires an explicit confirmation in the UI, and is
audited (`SYSTEM_RESTORE` event).

---

## 7. Update, uninstall, reinstall

- **Update**: run the newer `AMVett-Setup-x64.exe`. A running AMVett is stopped
  first, program files are replaced, `install.json` and the whole data folder are
  left alone, and the next start applies any new migrations automatically.
- **Uninstall**: removes program files only. Data is **kept by default**; the
  uninstaller asks before deleting anything and explains what would be removed.
- **Reinstall**: picks up the same data folder and works immediately.

---

## 8. Production configuration & secrets

- No `.env` file is shipped. Ports, database credentials and `NEXTAUTH_SECRET`
  are generated on the customer's machine at first start and written to
  `config\amvett.env` with owner-only permissions.
- The private licence **signing key** is never packaged. Only the public
  verification key is compiled into the build — for shipped builds that is the
  production key (id `prod`), so a licence issued with `--key prod` verifies;
  see `docs/LICENSING.md`.
- `NODE_ENV=production` is forced; `AMVETT_INTERNAL_BUILD`,
  `AMVETT_LICENSE_MODE`, `AMVETT_EDITION`, `PORT` and `HOSTNAME` are stripped
  from the child environment so no development bypass can leak in.
- Development licensing mode is refused in a packaged production build
  (asserted by the payload test).
- `POST /api/setup/diagnostics` is the one additional public endpoint. It
  writes a single log line (first-run failures reported by the browser), never
  touches the database, never echoes anything back, caps every field and is
  rate limited; it exists so a wizard that fails on a customer's machine can be
  diagnosed from the local log.

---

## 9. Build

```bash
node scripts/build-payload.mjs          # deps, typecheck, Next build, worker bundle, runtime, Node, PG, OCR
node scripts/build-installer.mjs        # downloads/uses Inno Setup, compiles the installer
```

Output:

```
dist\installer\AMVett-Setup-x64.exe
```

Both scripts are idempotent and download nothing at customer install time: the
Node runtime zip and the Tesseract language data are fetched **at build time**
into `.tools/` and cached.

---

## 10. Tests

| Command | What it proves |
|---|---|
| `node runtime/test/runtime-e2e.mjs` | 14/14 — real PostgreSQL: init, loopback-only, migrations agreeing with Prisma, **`prisma/schema.prisma` matching exactly the database the migrations create** (`prisma migrate diff`), backup → damage → restore round trip, retention |
| `node scripts/test-payload.mjs` | 22/22 — the packaged tree with the bundled Node + PostgreSQL: installer `--init`, production start, first-run wizard, admin creation, register closure, sign-in, licence enforcement, **a licence signed with the production key is accepted** (the real issued sample) **and the import is read back from the audit trail**, **a browser-side first-run failure is written to the local log**, System-page runtime bridge (real backup through the app API), **OCR really through the packaged dependencies** (the step runs its script inside the packaged worker folder, proves tesseract.js was loaded from the installed application, and that all three CPU-level Tesseract cores are in the payload — it failed on the 7 Oct build, see `INSTALLER_REPORT.md` §27), **the resume reader proving itself at startup (a new `ocr` stage) and the guard that catches an engine build removed from the payload — `--ocr-check` exits 1 naming the file and 0 once it is restored** (`INSTALLER_REPORT.md` §28), worker heartbeat, status file, **a support bundle built on the running install and read back entry by entry to prove it leaks no secret** (`INSTALLER_REPORT.md` §29), office-LAN vs single-PC binding **plus the firewall rule’s state, the port it really covers and the network’s own category**, clean stop, **the launcher surviving its own window closing** |
| `node scripts/test-installer.mjs` | 12/12 — the real `AMVett-Setup-x64.exe`: silent install, launch, first-run setup, sign-in, upgrade preserving data, uninstall keeping data, **the customer’s own account fully controls its data folder**, and **the “start when I sign in to Windows” entry — for the restart promise — being created correctly, surviving an update, starting the whole stack from cold without a browser window, and being removed by the uninstaller** |
| `node scripts/test-reboot.mjs --install / --arm / --coldstart / --verify / --uninstall` | the restart promise: installs with the sign-in task and a real first run, records the boot + the sign-in shortcut + a fingerprint of the customer’s data, kills the whole stack with no shutdown, then proves the sign-in shortcut brought it back with the data byte-identical. `--verify` is the half that runs *after* a restart and refuses to pass without one. See `INSTALLER_REPORT.md` §26 |
| `node scripts/test-customer.mjs` | 23/23 — the shipped `.exe` installed the customer’s way (including the resume reader the installer proves at install time, `install.json`) and then used end to end: the desktop shortcut serving the wizard (stages `database → schema → server → worker → ocr`), first run, the production licence, an owner adding **two recruiters whose passwords AMVett generates**, the three-seat limit refusing a fourth account, a recruiter signing in and being refused the team and licence endpoints, jobs (including a one-block description), **21 real resumes in one batch processed by the background worker — 13 read by OCR, 18 OCR passes**, an unsupported file refused without disturbing the batch, every readable resume producing the right candidate with the unreadable control failing honestly, scoring, shortlist + pinned note + screening questions, the Starter licence allowing and refusing what it says, resumes downloaded byte-for-byte (SHA-256), the database/data folder/screen agreeing, a stop and start from the sign-in entry, **a support bundle built on the real installation and read back entry by entry to prove it carries none of its secrets** (`INSTALLER_REPORT.md` §29), an uninstall that keeps the customer’s data, and `docs\evidence\customer-copy.json` written from the run. It owns what it installs (a sentinel in its data folder) and refuses to touch a data folder it did not create |
| `node scripts/test-lan.mjs` + `scripts/lan-probe.ps1` | the office-network promise: mode, binding, the published address, the firewall rule for exactly that port on private networks only, the network’s own category, and the second computer’s folded-in probe result |

The payload test uses scratch ports — chosen free at run time **below Windows’
dynamic port range (49152–65535) and proved bindable on `0.0.0.0` as well as on
`127.0.0.1`, because office mode binds every address and a port held on one
address is not free on all of them** (`INSTALLER_REPORT.md` §30) — and a scratch
data folder, and never touches a real installation. `test-installer.mjs` installs and uninstalls the real product.
`test-customer.mjs` installs it too and then uses it as a customer would, and —
like `test-reboot.mjs` — it owns what it installs: a sentinel written into the
data folder it created, a refusal to touch any folder without that sentinel
(`--keep` leaves the installation for inspection instead of removing it), and the
real uninstaller at the end. `test-lan.mjs` only reads, and never raises a UAC
prompt.

---

## 10b. Diagnosing a failed first run

Everything the application and its supervisor do is written to
`<data folder>\logs` (on a default install, `C:\ProgramData\AMVett\logs`):

| File | Holds |
|---|---|
| `server.log` | the application server: one JSON line per event, including every failed setup attempt, rejected licence and HTTP 5xx (`logger.error` writes the method, path and request id) |
| `runtime.log` | the supervisor: every startup **stage** with its result and elapsed time, database, firewall, mode changes, restarts |
| `worker.log` | the resume-processing service, including restarts |
| `postgres.log` | the bundled database |
| `pgctl.log` | what PostgreSQL's own `pg_ctl` printed while starting (and its exit code) |
| `startup.log` | the background supervisor's console output, including `--init` |

`config\startup-stage.json` records the same startup as a machine-readable
list — one entry per stage (`database`, `schema`, `server`, `worker`, `ocr`,
`browser`) with `ok`, `elapsedMs` and, after a failure, the `failedStage` and
the real error. **A port that is already taken is one of those failures and is
reported in seconds, naming the port** — in office-network mode the port has to
be free on every network address, and a free `127.0.0.1` does not mean a free
`0.0.0.0` (`INSTALLER_REPORT.md` §30). A support call can be answered from that file alone, and the
shortcut window shows the same stages while it waits.

**The `ocr` stage is the resume reader proving itself** (`INSTALLER_REPORT.md`
§28): every engine build any CPU can ask for, the bundled English model, and —
when any of them or the build has changed — a real pass that reads a generated
page back through the packaged engine. Its result is in
`config\ocr-check.json`, in `status.json` under `ocr`, on the System page
(Runtime controls), and on the installer's own output at install time
(`install.json`). When a scanned resume refuses to process, ask the engine
directly:

```bash
node runtime\amvett.mjs --ocr-check --data-dir "C:\ProgramData\AMVett"
```

Exit 0 means it read a test page back (it prints how, in milliseconds); exit 1
names what is missing or broken, and AMVett still works for text-based resumes;
exit 2 means the data folder was not given and none is recorded. The same line
appears in `node runtime\amvett.mjs doctor`.

### The whole installation in one file

When the logs above are not enough — or when asking the customer to find six
files is not a conversation anybody wants to have — support asks for one file:

```bash
node runtime\amvett.mjs --support-bundle
```

It writes `support\AMVett-support-<date>-<time>.zip` inside the data folder
(`C:\ProgramData\AMVett\support` on a default install) and prints the full path.
`--out <file>` puts it somewhere else (a shared drive, for instance) and `--json`
reports the same thing for machines. It **stops and starts nothing** and works on
a broken installation as well as a healthy one, so it can be run on a support
call without disturbing the customer.

| Inside | Holds |
|---|---|
| `summary.txt` | the short version a person reads first: services, failures, counts, what was redacted |
| `summary.json` | the same for machines |
| `installation.json` | version, mode, ports, data folder, computer, **the names of the settings in `amvett.env` — never their values** |
| `status.json`, `startup-stage.json` | the supervisor's snapshot and the stage-by-stage startup record |
| `doctor.json` | the same checks `amvett doctor` prints, including the resume-reader line |
| `logs/…` | the newest part of each log file (256 KB per file, 4 MB in total) |
| `README.txt` | what was left out, and what to do with the file |

`config\amvett.env` is **never** in the bundle. Every collected file is passed
through a redactor first, which removes the installation's own secret values,
passwords inside connection strings, bearer tokens and the value of any field
whose name says it is a secret; the count of what it removed is written into the
bundle, so a technician can see that it ran. When nothing is wrong a support call
can be answered from `summary.txt` alone; when something is, the logs that matter
are already attached. `INSTALLER_REPORT.md` §29 says what the bundle is proved to
contain, and what it is not.

The setup wizard is deliberately forgiving about *how* it failed:

- If the request that creates the company never reached the server, the wizard
  says so (the account was not created) and the browser failure is posted to
  `/api/setup/diagnostics`, which writes a
  `the setup wizard reported a failure in the customer's browser` line to
  `server.log` with the stage, HTTP status, message and page address.
- If the company and administrator **were** created but the automatic sign-in
  did not complete, the wizard does not show a retry that could never work —
  the wizard cannot run twice on a finished installation. It says the account
  is ready and takes the customer to the sign-in page, and the reason is again
  recorded in `server.log`. A first run therefore never ends in a dead end.
- Repeated or invalid setup attempts are logged too (rate limit, "an
  administrator already exists", schema rejections with the offending field
  names — never the password).

---

## 11. Known limitations (honest list)

- **Code signing**: the installer is not yet signed. Windows SmartScreen will
  warn on first run until a certificate is bought and applied. (The licence key
  ceremony is done: the production keypair exists, the public key is embedded,
  and the shipped build accepts a licence signed with `--key prod`.)
- **LAN from a second computer** and **Windows-reboot survival** are the two
  promises one machine cannot fully close by itself. Both are now automated as
  far as that goes and recorded with evidence: `scripts/test-lan.mjs` checks the
  whole host side and requires a real second computer’s probe
  (`scripts/lan-probe.ps1`, one command there, nothing to install) before it
  reports success; `scripts/test-reboot.mjs` proves everything a single boot
  allows — a power-cut kill followed by the real sign-in shortcut bringing the
  stack back with the data byte-identical — and `--verify` is the half that runs
  after a restart and refuses to pass without one. What is still unproven on the
  build machine: another computer actually opening the address, and the boot
  time actually changing. See `INSTALLER_REPORT.md` §26.
- **A private-only firewall rule does nothing on a Public network.** If Windows
  classifies the office network as Public (it often does for a new Wi-Fi), the
  rule is correct and colleagues still cannot connect. `scripts/test-lan.mjs`
  says so and prints the fix (`Set-NetConnectionProfile -NetworkCategory
  Private`); the System page does not yet warn about it.
- **The firewall rule is not removed by the uninstaller.** After uninstalling,
  the `AMVett` rule keeps the port allowed on private networks until an
  administrator removes it. See §5.
- The bundled PostgreSQL is managed by AMVett, not installed as a Windows
  service. It therefore only runs while AMVett's supervisor runs; that is the
  intended design (no service, no admin rights) but means the database is not
  available to other tools while AMVett is stopped.
