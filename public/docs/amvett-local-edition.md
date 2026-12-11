# AMVett — Local Edition

**Private recruitment software for agencies.** AMVett runs on your own Windows
computer, or on one host PC that the rest of your office connects to. Candidate
records, resumes, scores and screening results stay on your premises.

> Status: this document describes the Local Edition as it ships. The Windows
> installer, the bundled runtime, backup/restore and uninstall behaviour are all
> implemented and tested; anything still outstanding is listed in
> **Known limitations** at the end. See `INSTALLER.md` for the technical detail
> and `LOCAL_EDITION_ROADMAP.md` for what is next.

---

## 1. What AMVett needs

| | |
|---|---|
| Computer | Windows 10 / 11, 64-bit (8 GB RAM recommended) |
| Disk | 2 GB for the application plus space for resumes and backups |
| Internet | **Not required** for normal work |
| Other software | None. AMVett brings its own database, resume reader (OCR) and processing service |

AMVett does not need a cloud server, a VPS, an external database, an AI account,
an OCR account, an SMTP/email account, or any payment gateway.

---

## 2. Installing

1. Double-click **`AMVett-Setup-x64.exe`**.
2. Windows may show a SmartScreen warning because the installer is not yet
   code-signed — choose **More info → Run anyway** (see Known limitations).
3. Accept the licence, optionally tick *Start AMVett when I sign in* and
   *Create a desktop shortcut*.
4. Leave *Office network mode* unticked for a single-PC install; tick it if this
   PC will be the office host (it adds a firewall rule for the AMVett port on
   private networks).
5. Finish — AMVett starts automatically and opens in your browser.

The installer is per-user: it installs to `%LOCALAPPDATA%\Programs\AMVett` and
needs no administrator rights. It bundles its own Node runtime, PostgreSQL,
OCR engine and processing worker, so **no Node.js, PostgreSQL, Prisma,
Tesseract or environment-variable setup is required** — no command prompt is
needed at any point.

---

## 3. First run

1. Open the AMVett shortcut (or `http://localhost:53821` in this build).
2. Create the first account — this becomes the **owner/admin**.
3. Add your recruiters under **Team**.
4. Create a job, paste the job description, and upload resumes.

---

## 4. Two ways to run AMVett

### Mode 1 — one computer

The whole product runs on a single PC: application, database, resume storage,
OCR, worker and logins. Nothing else is involved. Use this if one or two people
work on the same machine.

### Mode 2 — private office network

One PC is the **host**. The other office PCs open AMVett in their browser:

```
Recruiter PC  ─┐
Recruiter PC  ─┼── office LAN / Wi-Fi ──►  AMVett host PC
Manager PC    ─┘                            (database + resumes + worker)
```

Everyone signs in with their own account and sees the same jobs, candidates and
screening history — there is **one database**, on the host.

**Set-up steps**

1. On the host PC, run AMVett and sign in as the owner.
2. Open **System** in the sidebar. It shows *Address for other office PCs*, for
   example `http://192.168.1.10:53821`. That is the address recruiters use.
3. Under **Application mode**, choose **Office LAN**, press **Save mode**, and
   approve the Windows firewall prompt. AMVett sets the address automatically and
   adds a firewall rule for its own port on private networks only.
4. Press **Restart AMVett** so the address is picked up everywhere.
5. On a recruiter PC, open the address from step 2 and sign in.

(If you ticked *Office network mode* during installation, step 3 is already done.)

**Not required:** a public IP address, port forwarding, a VPN, or any cloud
service. AMVett is designed to be reachable only inside your office network.

**Never** open the database port to the network. Only the AMVett application
talks to the database, and it does so locally.

---

## 4b. What each licence allows

Resume processing is unlimited on every tier — you are never cut off part-way through a recruitment drive. Tiers differ only in how many people can sign in and how many jobs can be open at the same time.

| Licence | User accounts | Active jobs | Resumes |
|---|---|---|---|
| Starter | 3 | 10 | Unlimited |
| Professional | 20 | 50 | Unlimited |
| Agency | 50 | Unlimited | Unlimited |

The **Licence & usage** page always shows what this installation is actually licensed for, how many seats are in use and how many jobs are open. If a limit is reached, AMVett says so plainly — it never silently drops work.

Your licence file is signed by your supplier with their private signing key. AMVett carries only the matching public key, so the file cannot be edited to add seats or jobs, and it is checked entirely on your own computer — no internet connection and no call to any server.

Separately from the licence, AMVett protects the disk: a company-level storage limit (default 1 GB and 5,000 stored resumes, adjustable by your supplier) stops a runaway upload from filling the machine. That ceiling is about disk space, not about what you paid for, and the **System** page shows exactly how much is used.

## 5. Where your data lives

| Data | Location |
|---|---|
| Resumes | `<data folder>\storage` |
| Backups | `<data folder>\backups` |
| Logs | `<data folder>\logs` |
| Database | the local PostgreSQL data folder managed by AMVett |

For a packaged install the data folder is **`C:\ProgramData\AMVett`** (falling
back to `%LOCALAPPDATA%\AMVett` on machines where ProgramData is not writable).
It is deliberately **outside** the program folder, so updating, reinstalling or
uninstalling AMVett cannot delete your records. The System page always shows the
real paths in use — check there rather than guessing.

---

## 6. Backing up

Open **System → Backup & restore** and press **Create backup** (you can add a
note, e.g. "before month-end"). A single archive is written to
`<data folder>\backups` containing:

- every database table (the full company data),
- uploaded resumes from `storage`,
- the imported licence file,
- your settings (company name, mode, backup retention).

The archive never contains secrets such as the database password or the sign-in
secret, so a backup file is safe to copy to an external drive.

**Restore** picks a backup from the list, asks you to confirm, and first takes a
safety copy of the current state. It can overwrite data, so it never runs
silently. The most recent **10** backups are kept automatically (adjustable).

A backup can be made while AMVett is running; a restore restarts the local
services so nothing is left half-applied.

---

## 7. Screening, without an email server

AMVett does not connect to your email account and never sends anything to a
candidate. On a candidate page, **Generate screening message** writes the
questions and a ready-to-send covering message. You then:

- **Copy message** — paste it into your own email or WhatsApp, or
- **Download .txt** — keep it with the candidate's file.

Answer links in the message point at the host PC, so they only open for people
on your office network. Candidates outside it simply reply, and you record what
they told you. Nothing in AMVett ever claims a message was delivered — because
AMVett did not deliver it.

---

## 8. Updating AMVett

Database updates are applied automatically at start-up and are written to
preserve existing data. Updating means running the newer
**`AMVett-Setup-x64.exe`** over the top: the program folder is replaced and the
data folder is left untouched. Automatic background updates are deliberately
**not** planned for the first release — a deliberate install step is easier to
support and impossible to trigger unattended.

---

## 9. Uninstalling

Use **Settings → Apps → AMVett → Uninstall** (or the Start-menu uninstall
shortcut). AMVett stops its local services and removes the program files only:

- **Your data is kept by default** — resumes, database, licence and backups all
  stay in `C:\ProgramData\AMVett`.
- The uninstaller never deletes the data folder; removing data is a separate,
  manual step, so it cannot happen by accident.
- Reinstalling later reconnects to the same data folder and your company,
  logins and records are still there.

---

## 10. Troubleshooting

| Symptom | What to check |
|---|---|
| AMVett will not open | Is the machine on and AMVett started? Try `http://localhost:53821` on the host. |
| Other PCs cannot connect | Open **System** and copy the address shown; choose **Office LAN** mode and press **Save mode**; make sure both PCs are on the same office network. |
| Uploads stay "processing" | Open **System**: the processing worker will show as *Stopped*. Restart AMVett to bring it back. |
| Resumes fail to read | Scanned or photographed resumes need OCR; very low-quality images may be unreadable — try a clearer scan. |
| "Storage limit reached" | Free space by removing old resumes, or ask your supplier to raise the licence limit. |
| Sign-in redirects to the wrong address | Set the mode/public address again under **System → Application mode**, or restart AMVett from the same page. |
| AMVett stopped after a crash or reboot | Sign in again, or re-launch from the desktop shortcut / Start menu. A *Start AMVett when I sign in* shortcut can be enabled during install. |
| A backup or restore fails | Open **System → Backup & restore** and retry; details are written to `<data folder>\logs\runtime.log`. |

If something fails, the **System** page is the first place to look: it reports
the edition, the data folder, the office address, the database, the worker and
the storage in use — and provides the Backup, mode-switch and Restart controls.

---

## 11. What AMVett never does

- Send candidate data, resumes or logs anywhere outside your computer
- Use cloud AI, hosted OCR or cloud file storage
- Contact a payment provider or require a subscription to keep working
- Collect telemetry, analytics or error reports
- Read or send email through your account (there is no email configuration at all)

If any of that ever changes, it will be a visible, opt-in decision — never a
silent default.

---

## 12. Known limitations

- **The installer is not code-signed yet.** Windows SmartScreen will show a
  "Windows protected your PC" warning on first run; choose *More info → Run
  anyway*. Signing with a purchased certificate removes this.
- **AMVett is not a Windows service.** It runs when you sign in (optionally via
  the start-up shortcut) and its supervisor restarts the database, application
  and worker if any of them stops. It does not run before anyone signs in.
- **LAN access from a second physical PC has not been tested** by the developer
  (one machine was available); the host side, address detection and firewall rule
  are tested.
- **Reboot survival** relies on the logon shortcut; a true power-loss reboot has
  not been tested end-to-end.
- **Backups are local.** Copy the `backups` folder to a network drive or USB disk
  for off-machine protection; AMVett does not upload anything.
- **Keep your licence file.** It is stored in the data folder and is included in
  backups, but if you wipe the machine you need the original file to re-import.
