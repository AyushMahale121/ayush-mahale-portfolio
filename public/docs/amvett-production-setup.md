# AMVett AI — Production Setup (Oracle Cloud Always Free, ₹0/month)

This guide deploys AMVett on **Oracle Cloud Always Free resources only**. No paid
compute, database, storage, AI, OCR, email plan, domain, SSL certificate, or
monitoring is used. **Nothing in this guide can generate a bill.**

> ⚠️ **Cost-safety rule (read first):** Before creating ANY Oracle resource,
> open the OCI console and verify the exact resource + configuration is marked
> **Always Free**. Never use the $300 trial credit, never enable Pay-As-You-Go,
> never upgrade the tenancy. If an Always Free resource is unavailable in your
> region: **STOP** — do not pick a paid alternative.

---

## 0. Cost-safety preflight checklist

| Resource | Configuration | Free/Paid | Expected cost |
|---|---|---|---|
| Compute VM | `VM.Standard.A1.Flex`, 2 OCPU / 12 GB RAM | **FREE — ALWAYS FREE** | ₹0 |
| OS | Ubuntu 24.04 LTS | **FREE** | ₹0 |
| Boot volume | ≤ 50 GB (within 200 GB Always Free block storage) | **FREE — ALWAYS FREE** | ₹0 |
| PostgreSQL | On the same VM (apt package) | **FREE** | ₹0 |
| Resume storage | Local disk `/opt/amvett/storage` (no Object Storage yet) | **FREE** | ₹0 |
| Tesseract OCR | On the VM | **FREE** | ₹0 |
| AI (extraction/scoring) | Deterministic local parser (`AI_PROVIDER=local`) | **FREE** | ₹0 |
| Email | Brevo SMTP Free (300 emails/day) | **FREE** | ₹0 |
| Payments | `BILLING_MODE=local` (Razorpay disabled) | **FREE** | ₹0 |
| Domain / SSL | None purchased; HTTP on the VM's public IP (or Let's Encrypt later) | **FREE** | ₹0 |
| Networking | VCN + security list, no load balancer | **FREE** | ₹0 |
| Monitoring | App logs + systemd journal on the VM | **FREE** | ₹0 |
| Backups | `pg_dump` to the VM's boot volume | **FREE** | ₹0 |
| **Total** | | **All FREE** | **₹0 / month** |

**If any of the above shows "Trial", "Promotional", "$300 credit",
"Pay-As-You-Go", "Usage-based" or "Paid" in the OCI console — DO NOT create it.
Stop and report the exact resource.**

---

## 1. Architecture

```
Internet ──► Oracle Always Free VM (VM.Standard.A1.Flex, 2 OCPU / 12 GB)
                 ├── AMVett web app (Next.js, port 3000 behind nginx)
                 ├── PostgreSQL 16 (same VM, localhost:5432)
                 ├── Background worker (resume batches + OCR)
                 ├── Tesseract OCR (local)
                 └── Deterministic local AI parser (no external API)
    AMVett ──► Brevo SMTP Free (300 emails/day, free tier only)
```

- **No** Object Storage (resumes stay on VM local disk — switchable later via
  `STORAGE_PROVIDER=s3` against Oracle Object Storage, also Always Free).
- **No** domain purchased — access via the VM's public IP.
- **No** paid AI/OCR/email/payment/load balancer of any kind.

---

## 2. Environment variables (complete reference)

Copy `.env.example` → `.env` on the server and fill in:

| Variable | Required | Default | Meaning |
|---|---|---|---|
| `DATABASE_URL` | ✅ | — | `postgresql://amvett:CHANGE_ME@127.0.0.1:5432/amvett?schema=public` |
| `NEXTAUTH_SECRET` | ✅ | `dev-secret-change-me` | `openssl rand -base64 32` — MUST be changed |
| `NEXTAUTH_URL` | ✅ | `http://localhost:3000` | Public URL of the app |
| `APP_URL` | ✅ | `http://localhost:3000` | Base URL used in screening email links |
| `NODE_ENV` | ✅ | `development` | **`production`** on the VM |
| `AI_PROVIDER` | ✅ | `local` | **Keep `local`** — deterministic parser, zero cost |
| `ALLOW_PAID_SERVICES` | ✅ | `false` | **Keep `false`** — hard-disables OpenAI/OCR.space |
| `OPENAI_API_KEY` | — | empty | Leave empty |
| `OPENAI_BASE_URL` | — | `https://api.openai.com/v1` | Unused while `ALLOW_PAID_SERVICES=false` |
| `OPENAI_MODEL` | — | `gpt-4o-mini` | Unused |
| `STORAGE_PROVIDER` | ✅ | `local` | **Keep `local`** (VM disk) |
| `S3_*` | — | empty | Only if switching to Oracle Object Storage later |
| `OCR_PROVIDER` | ✅ | `tesseract` | **Keep `tesseract`** — local, offline, free |
| `OCRSPACE_API_KEY` | — | empty | Leave empty (paid OCR disabled) |
| `EMAIL_PROVIDER` | ✅ | `log` | **`smtp`** for real delivery |
| `SMTP_HOST` | ✅ | — | `smtp-relay.brevo.com` (Brevo free) |
| `SMTP_PORT` | — | `587` | Brevo: 587 (STARTTLS) |
| `SMTP_USER` | ✅ | — | Brevo SMTP login (account email) |
| `SMTP_PASS` | ✅ | — | Brevo SMTP master key |
| `SMTP_FROM` | — | `AMVett AI <no-reply@amvett.ai>` | Sender shown to candidates |
| `BILLING_MODE` | ✅ | `local` | **Keep `local`** — payments disabled, no Razorpay calls |
| `RAZORPAY_KEY_ID` / `_SECRET` / `_WEBHOOK_SECRET` | — | empty | Leave empty; Razorpay integration stays behind the flag |
| `MAX_UPLOAD_BYTES` | — | `10485760` | 10 MB max per resume file |
| `TENANT_MAX_STORAGE_BYTES` | — | `1073741824` | 1 GB default max storage per company |
| `TENANT_MAX_STORED_RESUMES` | — | `5000` | Default max stored resumes per company |
| `RATE_LIMIT_ENABLED` | — | `true` | Keep on |
| `WORKER_LEASE_SECONDS` | — | `1800` | Crash-recovery lease for worker jobs |

Per-company storage limits can also be overridden per tenant in the DB
(`Tenant.maxStorageBytes`, `Tenant.maxStoredResumes`); NULL rows use the env
defaults above. Existing resumes are **never** deleted automatically — uploads
past the limit are rejected with a clear message.

### Hard feature gates (safety)
- **`BILLING_MODE=local`** → Razorpay is hard-disabled even if keys leak into
  the environment. `isRazorpayConfigured()` returns false; checkout returns a
  clean error; no payment API is called.
- **`ALLOW_PAID_SERVICES=false`** → OpenAI and OCR.space are hard-disabled even
  if keys are present. The deterministic local parser and local Tesseract are
  the only providers active.

---

## 3. Email: Brevo SMTP Free — quota handling

- Free tier: **300 emails/day**. Do not purchase credits or a paid plan.
- The app attempts delivery **once** per screening send (no infinite retry).
- Screening status is **truthful**:
  - Email transmitted successfully → `SENT`
  - SMTP rejection / quota exceeded → `FAILED` (recruiter sees
    *"Free email quota reached. Please try again later."*)
- An email is **never** marked `SENT` before transmission succeeds.
- When the quota is hit, the candidate's application shows `FAILED` in the
  screening column and the recruiter can retry later (the retry is a fresh
  send, subject to the same quota).

---

## 4. Manual Oracle Cloud steps (do these in the OCI console)

1. Sign in to OCI, go to your **home region**.
2. **Compute → Instances → Create instance.**
   - Image: **Ubuntu 24.04 LTS** (or Oracle Linux 8).
   - Shape: **`VM.Standard.A1.Flex`** — verify it shows **Always Free**.
   - **2 OCPUs, 12 GB RAM** — verify within the Always Free allowance
     (4 OCPU / 24 GB total across A1 shapes).
   - Boot volume: default size (≤ 50 GB).
   - Add your SSH public key.
3. **VCN** (created with the instance or separately): security list must allow
   inbound **22 (SSH, from your IP only)** and **80 (HTTP)**.
   - Do **not** create a load balancer, NAT gateway, or paid networking.
4. Confirm the instance shows **"Always Free"** badge. If capacity is
   unavailable in your region → **STOP and report** (no paid alternative).
5. Wait for instance state **Running**, then SSH in.

**Do not** enable Pay-As-You-Go, do not touch the $300 trial, do not upgrade
the tenancy, do not create Object Storage (not used yet).

---

## 5. Server provisioning (on the VM, after SSH)

```bash
# Copy the repo to the VM, then:
sudo bash deploy/provision.sh
# (installs Node 20, PostgreSQL, Tesseract, nginx, cron — software only)

cd /opt/amvett
sudo cp .env.example .env   # then edit .env (see section 2)
sudo chown -R amvett:amvett /opt/amvett
sudo -u amvett npm ci
sudo -u amvett npx prisma migrate deploy
sudo -u amvett npm run build

sudo cp deploy/systemd/*.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now amvett-web amvett-worker

# nginx reverse proxy (HTTP on port 80)
sudo tee /etc/nginx/sites-available/amvett <<'EOF'
server {
  listen 80;
  server_name _;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_read_timeout 300s;
  }
  client_max_body_size 12m;
}
EOF
sudo ln -s /etc/nginx/sites-available/amvett /etc/nginx/sites-enabled/amvett
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl restart nginx
```

Verify: `curl http://<public-ip>/` returns the landing page; check the worker
log `journalctl -u amvett-worker -f`.

---

## 6. Backups (local, Always-Free)

`deploy/backup.sh` — `pg_dump` of PostgreSQL + `.env` + resume storage tar,
kept 14 days on the VM's boot volume. Install with:

```bash
sudo tee /etc/cron.d/amvett-backup <<'EOF'
0 2 * * * root /opt/amvett/deploy/backup.sh >> /var/log/amvett-backup.log 2>&1
EOF
```

Do **not** create paid backup services (OCI Object Storage backup tiers, etc.).

---

## 7. Monitoring (local only)

- Web: `journalctl -u amvett-web -f`
- Worker: `journalctl -u amvett-worker -f`
- App logs: `.hireflow/` (pino JSON), systemd journal
- Disk usage: `df -h /` (boot volume)
- No paid monitoring/logging services are used.

---

## 8. What is NOT configured (intentionally)

- **No live payments** — Razorpay integration exists in code, gated by
  `BILLING_MODE=razorpay` for when the product has paying customers.
- **No paid AI/OCR** — `ALLOW_PAID_SERVICES=false`; the local parser and
  Tesseract handle everything.
- **No domain / SSL purchase** — HTTP on the public IP for now. (Later, a free
  Let's Encrypt certificate can be added once a domain is purchased.)
- **No Oracle Object Storage** — resumes live on the VM's local disk (within
  the Always Free boot volume allowance).
- **No paid email** — Brevo free tier only; quota errors surface truthfully.

---

## 9. Enabling paid features later (only after paying customers)

To enable payments: set `BILLING_MODE=razorpay` + Razorpay keys + webhook
secret, then restart. To enable OpenAI: `ALLOW_PAID_SERVICES=true` +
`OPENAI_API_KEY`. Both are behind explicit flags — nothing is enabled by
default, so the Always-Free deployment cannot drift into paid usage.
