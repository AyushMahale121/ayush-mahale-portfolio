# AMVett offline licensing

## 1. What this is, and what it is not

AMVett is licensed with a **signed file that the customer imports once**. There
is no licence server, no activation call, no internet dependency and no
per-launch check-in. A customer can use the product for years without ever
contacting the vendor again.

What it achieves: a customer cannot edit their own licence to raise their seat
count, unlock features they did not buy or extend an expiry date — any change
breaks the signature.

What it does **not** achieve: it is not protection against someone who rewrites
the application's own code. No offline scheme is. The objective is to prevent
casual copying and unauthorised feature activation while keeping legitimate
customers' data always recoverable.

## 2. Architecture

```
vendor machine                          customer machine
─────────────                           ────────────────
private key (offline)                   public key (embedded in the app)
      │                                        │
      │  signs the payload                     │  verifies the signature
      ▼                                        ▼
AMVett-License.lic  ──── email / USB ────►  <data folder>/license/AMVett-License.lic
                                                   │
                                                   ▼
                                     src/lib/licensing/index.ts
                                     (the ONLY place entitlements are decided)
                                                   │
                        ┌──────────────────────────┼──────────────────────────┐
                        ▼                          ▼                          ▼
                 API route gates            worker gates              UI (hides/disables)
```

One application and one installer serve every plan. Plans are entitlements, not
separate builds.

## 3. Cryptographic algorithm

**Ed25519** (EdDSA over Curve25519), via Node's built-in `node:crypto` — no extra
dependency, available in every runtime AMVett supports.

- Sign: `crypto.sign(null, payloadBytes, privateKey)`.
- Verify: `crypto.verify(null, payloadBytes, publicKey, signature)`.
- Keys are SPKI/PKCS#8 PEM.

The signature covers the payload bytes **exactly as the generator produced
them**, so verification never depends on canonical JSON re-serialisation.

## 4. Licence file format

```
AMVETT-LICENSE-V1
keyId: prod
-----BEGIN AMVETT PAYLOAD-----
<base64 of the payload JSON, wrapped at 64 characters>
-----END AMVETT PAYLOAD-----
-----BEGIN AMVETT SIGNATURE-----
<base64 Ed25519 signature over the decoded payload bytes>
-----END AMVETT SIGNATURE-----
```

Payload:

```json
{
  "licenseId": "AMV-2026-0001",
  "customer": "Example Recruitment Agency",
  "plan": "PROFESSIONAL",
  "maxUsers": 20,
  "maxWorkstations": 10,
  "maxActiveJobs": 50,
  "features": ["resume_parsing", "ocr", "advanced_reports", "multi_workstation"],
  "issuedAt": "2026-09-29",
  "expiresAt": null,
  "version": 1,
  "keyId": "prod"
}
```

`maxWorkstations`, `maxActiveJobs` and `expiresAt` may be `null` meaning unlimited
or never. Values in the payload always win over the tier defaults, which is how a
negotiated `CUSTOM` licence works.

### Rejection reasons

| Problem | Meaning |
|---|---|
| `malformed` | Not a licence file, or required fields missing/invalid |
| `bad_signature` | Payload or signature was edited — the tamper case |
| `unknown_key` | Signed by a key this build does not trust (including a development key in production) |
| `unknown_plan` | Plan name this version does not know — rejected rather than guessed at |
| `unsupported_version` | Payload version newer than the build understands |
| `expired` | `expiresAt` has passed (the date itself is inclusive) |
| `inconsistent` | File header key id and signed key id disagree |

Unknown **feature** keys are *not* a rejection: they are ignored and listed on the
Licence page, so a newer generator does not break an older installation.

## 5. Keys

| | |
|---|---|
| Private signing key | Vendor only. **Never** in the application, never in a customer install, never committed (production). Kept offline; used only by `tools/license-generator`. |
| Public verification key | Embedded in `src/lib/licensing/public-keys.ts`. Safe to ship: it verifies signatures, it cannot create them. |
| Development key | Committed on purpose (`tools/license-generator/keys/dev-2026-private.pem`) so tests are reproducible. Labeled NOT FOR PRODUCTION. |

### The key id rule

A licence is stamped with the **private key file's name minus `-private.pem`**:
`keys/prod-private.pem` issues licences with `keyId: prod`, and
`keys/prod-2027-private.pem` issues licences with `keyId: prod-2027`. The same id
must appear in `TRUSTED_KEYS`, or every licence that key signs is rejected as
`unknown_key`. `npm run license:keygen -- --id <id>` names the files from the id
and prints the exact entry to paste into `public-keys.ts`, so the three places
(key file name, signed payload, embedded keyring) cannot drift apart.

Generation and rotation: `npm run license:keygen -- --id prod`, then paste the
public key into `TRUSTED_KEYS`. Rotation adds the new key *alongside* the old
(`npm run license:keygen -- --id prod-2027`, then issue with `--key prod-2027`),
and removes the old entry only after customers have been reissued — the `keyId`
inside each payload selects its verifier, so old licences keep working
throughout.

`.gitignore` lets only the committed development keypair through, so a
production key dropped in the keys directory cannot be committed by accident.

## 6. Vendor workflow (issuing a licence)

```bash
npm run license:keygen -- --id prod              # once — DONE, key is embedded
npm run license:generate -- --customer "Acme Recruiting" --plan PROFESSIONAL --key prod
# → AMVett-License.lic, email it to the customer
```

### Status: production key ceremony completed

The real production keypair exists and is embedded, so licences signed with
`--key prod` work in shipped builds:

| | |
|---|---|
| Private key | `tools/license-generator/keys/prod-private.pem` — vendor machine only, gitignored, **back this up offline now** |
| Public key | embedded in `src/lib/licensing/public-keys.ts` as `PRODUCTION_KEY` (id `prod`) |
| Sample licence | `tools/key-generator/issued/Sharma-Recruitment-STARTER-AMV-PROD-0001.lic` |
| Proof in CI/tests | `scripts/test-payload.mjs` step 13 imports that file into the packaged build and requires `licensed: true`, `keyId: prod` |

To issue for a real customer: `npm run license:generate -- --key prod --customer "<name>" --plan STARTER|PROFESSIONAL|AGENCY`, or use the one-click page (`npm run license:tool`), which shows a green
"trusted" status only while the signing key matches the embedded one.

**If the private key is ever lost**, no existing licence is invalidated — but no
new ones can be issued for that id. Recover by generating a new id
(`npm run license:keygen -- --id prod-2027`), adding its public key to
`TRUSTED_KEYS` alongside `prod`, rebuilding, and issuing with `--key prod-2027`.

Tier defaults come from `src/lib/licensing/tiers.ts`; anything can be overridden
per customer with flags. There is no pricing in the application and no payment
integration — the commercial agreement happens outside the software.

## 7. Customer workflow (importing a licence)

1. **Settings → License → Import licence**, choose the `.lic` file.
2. The server verifies the signature and structure **before** writing anything.
3. On success the licence is stored at `<data folder>/license/AMVett-License.lic`
   and features are available immediately — no restart, no reinstall.
4. On failure the customer sees a plain explanation and the previous licence (if
   any) is untouched.

Only an owner/admin can import. A recruiter cannot change what the company is
licensed for.

## 8. Where entitlements are enforced

`src/lib/licensing/index.ts` is the single decision point. Everything else asks
it, so a plan check is never reimplemented and cannot drift from the installed
licence.

| Check | Location |
|---|---|
| Seat limit | `POST /api/team` |
| Active-job allowance + `job_management` | `POST /api/jobs` |
| `resume_parsing` | `POST /api/jobs/[id]/candidates/upload` |
| `ocr` | `src/worker/handlers.ts` — refused before recognition, and re-checked when OCR ran as a PDF fallback |
| `screening` | `POST /api/applications/[id]/screening` |
| `advanced_screening` | `POST /api/jobs/[id]/interview-questions` |
| `advanced_reports` | `GET /api/jobs/[id]/export` (CSV) |
| `advanced_matching` | compare page (`/jobs/[id]/compare`) |
| `multi_workstation` | API + System page; workstation entitlement in `src/lib/licensing/workstations.ts` |

Enforcement is server-side. The UI also hides or explains features, but hiding a
button is cosmetic — the API refuses regardless of what the browser sends.
Licensing never replaces role checks: `requireRoles` and entitlement checks are
independent and both apply.

## 9. Development vs production

| | Development | Production |
|---|---|---|
| Default mode | `development` (`NODE_ENV !== "production"`) | `enforced` |
| No licence installed | Grants a Professional development entitlement; the UI says so on the Licence page | No licensed features; data is untouched and readable; importing a licence restores everything |
| Development-signed licences | Accepted | Refused (`unknown_key`) |
| `AMVETT_LICENSE_MODE=development` | Honoured | **Ignored** unless `AMVETT_INTERNAL_BUILD=1` |

That last row is the guard the specification asks for: a stray environment
variable cannot quietly switch licensing off on a customer machine, and there is
no hard-coded universal licence anywhere in the code.

Related environment variables:

```
AMVETT_LICENSE_MODE=development|enforced   # default: enforced in production
AMVETT_LICENSE_FILE=<path>                 # default: <data dir>/license/AMVett-License.lic
AMVETT_INTERNAL_BUILD=1                    # marks an internal/demo build (enables development mode + dev keys)
```

## 10. Upgrade and downgrade

A licence is a file, so changing plans is a file replace:

```
STARTER licence → import PROFESSIONAL licence → Professional features available
```

Nothing else changes. Resumes, candidates, jobs, users, notes, screening history
and the database are never touched — no migration, no reinstall, no data
conversion. Downgrades work the same way and simply remove access to features the
lower tier does not include; the data those features produced stays.

## 11. Backup, restore and moving machines

- The licence lives in the **data folder**, beside the database and backups, never
  in resume storage.
- A backup therefore contains customer data, and the licence travels with it.
- Restoring onto a new machine works: import (or restore) the licence and carry
  on. Data is never cryptographically bound to a licence, and a lost licence
  never makes data unreadable.
- If the licence file is missing, the customer can still sign in, read everything
  and import a licence — that is the recovery path.

## 12. Workstation counting

A workstation is a computer that uses AMVett, not a user account: one PC with
four recruiter logins is one workstation.

Enforced today: the licence's `maxWorkstations` is reported, and
`multi_workstation` gates office-network use.

Deliberately **not** enforced: hardware fingerprinting and activation counters.
Reliable offline machine identification either fails open (MAC addresses change,
VMs clone) or locks out a legitimate customer whose machine was replaced. The
`src/lib/licensing/workstations.ts` interface is the seam to extend if a stronger
check is ever genuinely required.

## 13. Limitations

- Not protection against someone modifying the application source or the compiled
  bundle. Only against editing the licence file.
- `maxWorkstations` is a commercial term, not a hardware lock (see §12).
- Clock tampering can extend an expiry date locally; the product does not phone
  home to check, by design.
- Renaming a plan's stored string would invalidate issued licences — that is why
  feature and plan identifiers are treated as stable, versioned API.
