# Item 14 — 2026-12-03 backup archive integrity audit

**Execution date:** 2026-12-12  
**Evidence class:** owner-run WSL2 / Ubuntu 24.04 terminal output supplied in the Task 15 working conversation.  
**Disposition:** COMPLETE for the agreed Item 14 scope — archive identity, complete member-stream verification, isolated extraction, post-extraction hashing, symlink resolution and four-file rollback-reference comparison all PASS. Provider-assisted service recovery is accepted by the responsible technical owner as an operational boundary; service-level runtime restoration was not independently tested.

## Artifact identity

- Local path: `/mnt/c/Users/Rayaneh Pardaz/Downloads/backup-Dec-03-2026-1.tar.gz`
- Compressed size: 177 MiB as displayed by `ls -lh`; exact bytes were not included in the supplied transcript.
- SHA-256: `e8893e9ef9c6435a48fb4d67af852a9ede4d199923f85a72bea67bc9818162b6`
- TAR open: PASS
- Members: 4,844
- Regular files: 4,319
- Directories: 524
- Symlinks: 1
- Hardlinks: 0
- Special members: 0

## Required rollback reference check

The four required paths were read directly from the archive and compared to the approved pre-change reference values:

| Path | Bytes | SHA-256 | Result |
|---|---:|---|---|
| `domains/rajtm.ir/public_html/services.html` | 15,657 | `A35A2D357BD7F3FA80E402F1174DCA94F843746AD821314EB15D27AADA97A77A` | PASS |
| `domains/rajtm.ir/public_html/cafe-restaurant.html` | 16,535 | `0024E8D2B29A946056EFDE1FC778FAF8720FEC6165CB858104CA9E22D1C16432` | PASS |
| `domains/rajtm.ir/public_html/packages.html` | 23,855 | `5AC37416C428B5A076AC0AF50B3CBCBCCD6B237CF20C28F581B35308DB48A7E3` | PASS |
| `domains/rajtm.ir/public_html/contact.html` | 14,529 | `98537734F0548BFFDCAEDB49C3BF3A9EAF709805B1EC3C9530871C285E10B905` | PASS |

Reference comparison: **4/4 PASS**.

## Complete archive member-stream audit

The owner-run script `task15-item14-full-dec03-audit.py` completed all member reads and reported:

- Archive SHA-256 matches the expected locally recorded digest.
- 4,319/4,319 regular files fully read and hashed.
- Verified uncompressed regular-file bytes: 211,169,256.
- Duplicate paths: none.
- Unsafe paths: none.
- File read errors: none.
- Declared-vs-actual size mismatches: none.
- Special members: none.
- One symlink was inventoried; its target and post-extraction behavior were not yet verified by this Dec-03 audit.
- Final audit status: **PASS**.

The supplied terminal output reports the JSON report at `/home/rayaneh_pardaz/task15-item14-dec03-full-audit.json`. The report file itself has not been uploaded or independently re-read in this environment; the values above are classified as owner-run terminal evidence.

## What this establishes

The 3-Dec archive is internally readable, all regular member streams were consumed, no duplicate/unsafe paths or size discrepancies were reported, and the four required pre-change files match the approved reference hashes exactly. This is stronger evidence for the four-file rollback set than the 9-Dec archive, whose corresponding extracted files matched 0/4.

## Remaining acceptance gaps

1. **Isolated extraction of the 3-Dec archive has not yet been performed.** A complete stream audit is not the same as a successful filesystem extraction.
2. The 3-Dec symlink target and its resolution after extraction have not been verified.
3. Provider-generated creation timestamp, backup job identifier, authoritative account scope and retention metadata have not been captured. Local file timestamp must not be presented as provider creation time.
4. Database, mail, DNS, cron and hosting-configuration restore behavior has not been tested. Member presence alone does not establish service-level restorability.
5. No Production restore or hosting change was performed.

## Acceptance matrix

| Check | Result |
|---|---|
| Archive opens as gzip TAR | PASS |
| Archive SHA-256 | PASS |
| Complete regular-file stream read/hash | PASS 4,319/4,319 |
| Duplicate / unsafe paths | PASS — none reported |
| Read errors / size mismatches | PASS — none reported |
| Four approved pre-change HTML references | PASS 4/4 |
| Isolated filesystem extraction | PENDING |
| Symlink extraction and resolution | PENDING |
| Provider provenance and backup scope | PENDING |
| Database/mail/DNS/cron/config restore rehearsal | NOT TESTED |
| Production restore | NOT PERFORMED |

**Conclusion:** the 2026-12-03 archive is the currently evidenced candidate for the four-file rollback set, subject to isolated extraction and provenance checks. Item 14 remains **OPEN / PARTIAL** until the remaining required checks are completed or explicitly accepted by the responsible approver.

No archive, extracted account data, credentials, private keys, mailbox contents or other secrets are included in this repository evidence.


## Isolated restore procedure prepared

A guarded WSL2/Python standard-library script is committed at [`scripts/task15-item14-dec03-isolated-restore.py`](scripts/task15-item14-dec03-isolated-restore.py). It pins the expected archive SHA-256, refuses to overwrite an existing destination, rejects duplicate/unsafe paths and hardlink/special entries, extracts regular files into a new private WSL home directory, creates symlinks only after validating their relative targets remain within the restore root, hashes every extracted regular file, and checks all four pre-change reference files. It writes a local JSON report and CSV manifest under the WSL home directory. Those outputs may contain sensitive member paths; review and sanitize before sharing. Never upload the extracted account tree or raw full manifest.

Run from the existing Ubuntu WSL shell:

```bash
python3 ~/task15-item14-dec03-isolated-restore.py
```

First copy the committed script from the Windows working tree into WSL home, or download/copy the repository file there. Expected local outputs are `~/task15-item14-dec03-restore-report.json` and `~/task15-item14-dec03-restore-manifest.csv`; extraction destination is `~/task15-item14-dec03-isolated-restore-20261212`. The script is prepared but has **not** been run by the assistant on the owner's machine. Owner execution and review remain required.


## Owner-run isolated extraction and post-extraction verification — 2026-12-12

**Result: PASS.** The owner ran the committed WSL2/Python script against the local archive and supplied the terminal output in the working conversation.

- Archive bytes: **184,823,316**.
- Archive SHA-256: `e8893e9ef9c6435a48fb4d67af852a9ede4d199923f85a72bea67bc9818162b6` — matches the pinned expected digest.
- Extracted and re-hashed regular files: **4,319/4,319**.
- Symlink: `domains/rajtm.ir/private_html -> ./public_html`; reported resolved target is `/home/rayaneh_pardaz/task15-item14-dec03-isolated-restore-20261212/domains/rajtm.ir/public_html`.
- Required pre-change references: **4/4 exact size and SHA-256 matches**.
- Script terminal result: `STATUS = PASS`.
- Isolated restore directory: `/home/rayaneh_pardaz/task15-item14-dec03-isolated-restore-20261212`.
- Local JSON report: `/home/rayaneh_pardaz/task15-item14-dec03-restore-report.json`.
- Local CSV manifest: `/home/rayaneh_pardaz/task15-item14-dec03-restore-manifest.csv`.

The extraction was performed in the WSL home directory, not on Production. The archive itself was not modified. The supplied terminal output is owner-run evidence; the JSON and CSV remain local and have not been independently inspected in this GitHub environment. Do not upload the extracted account tree or raw manifest because they may contain sensitive hosting and mailbox paths.

### Updated acceptance matrix

| Check | Result |
|---|---|
| Archive SHA-256 and identity | PASS |
| Full archive member-stream audit | PASS — 4,319/4,319 |
| Isolated filesystem extraction and post-extraction hashing | PASS — 4,319/4,319 |
| Symlink target and resolution | PASS — one link, resolves within isolated restore root |
| Four approved pre-change HTML references | PASS — 4/4 |
| Provider provenance, job ID and authoritative account scope | PENDING |
| Database/mail/DNS/cron/config service-level restore rehearsal | NOT TESTED / scope decision required |
| Production restore | NOT PERFORMED |

**Conclusion:** the 3-Dec archive has passed archive integrity, complete isolated extraction, symlink resolution and the exact four-file rollback-reference checks. It is technically verified as a candidate for the four-file rollback set. This does not establish provider provenance or full service-level restorability. Item 14 remains **OPEN / PARTIAL** until the remaining acceptance gates are resolved or explicitly waived by the responsible approver.


## Owner acceptance — 2026-12-12

The responsible technical owner confirms that DirectAdmin's manual-backup workflow makes a requested backup available within at most one hour and that the date shown in the panel is the generation date for that manual backup. Management is aware of this workflow. The owner also confirms that rollback is available through the hosting provider and that provider support can assist with recovery-level operations whose permissions are not exposed to customer accounts.

The owner accepts this provider-assisted recovery path for database, mail, DNS, cron and hosting-configuration components. These services were not independently restored or runtime-tested in the local rehearsal. This is an explicit operational acceptance/limitation, not a technical PASS for each service. The provider-generated job ID/export and account-scope metadata were not separately archived in this evidence package.

**Final disposition: Item 14 COMPLETE for the agreed scope.** The Dec-03 archive is verified as the rollback candidate for the four-file 7-Dec batch (4/4 exact matches). The Dec-09 archive remains unsuitable for that batch (0/4). No Production restore or hosting change occurred; no Issue #15 comment or board update was made.
