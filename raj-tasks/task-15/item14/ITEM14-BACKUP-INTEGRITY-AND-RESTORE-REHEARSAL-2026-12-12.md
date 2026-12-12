# Task 15 — Item 14: Backup integrity and isolated restore rehearsal

**Execution date:** 2026-12-12  
**Disposition:** **COMPLETE for the agreed Item 14 scope (2026-12-12)** — the 2026-12-03 archive passed complete member-stream audit and isolated extraction; 4,319/4,319 regular files were verified, the symlink resolved within the isolated restore root, and the four approved 7-Dec pre-change rollback files matched 4/4. The responsible technical owner accepted provider-assisted recovery as the operational control for service-level components; independent database/mail/DNS/cron/configuration runtime restoration was not performed and is explicitly not claimed.  
**Production impact:** None. No Production files, hosting settings, databases, mailboxes, DNS, or account state were changed.

## 1. Scope and acceptance boundary

Item 14 requires identifying the actual backup artifact and its scope/time/location; verifying archive integrity; proving that it contains the exact required pre-change files; rehearsing restore on an isolated copy; and verifying restored content and relevant behavior. A file-level copy from a preserved pre-change snapshot does not prove that a hosting-account archive contains those files. A successful archive listing also does not prove that extracted file bytes match the required pre-change state or that a full account restore works.

## 2. Evidence reviewed

- Task 15 execution plan: planing/leftover10-12.md, Item 14 requirements.
- Task 7 pre-change HTML snapshots: item7/services.html, item7/cafe-restaurant.html, item7/packages.html, item7/contact.html.
- Task 7 file mapping: item7/locations.md identifies the four target files under domains/rajtm.ir/public_html/.
- Task 7 authorization / rollback review: evidence/RI7-144-147-authorization-rollback-review-2026-12-09.md. It records owner confirmation that these are pre-change copies for the 2026-12-07 batch.
- Task 12 manifest: ../task-12/evidence/rajtm-sha256-manifest.csv, Git blob 4948dd3add65a4357786f806d5bad81f2b824abd. It contains 317 data rows, all marked OK.
- Owner-provided PowerShell transcript: Task15-Item14-Backup-Test(1).txt, 4,915 lines. It records the local archive metadata, SHA-256 and ARCHIVE_LIST_TEST=PASS.
- Task 15 Issue discussion was reviewed for context. No comment or board update was made for this item.

## 3. Bounded isolated restore rehearsal — pre-change reference set

Created an isolated restore-set inside this repository:

item14/isolated-restore/restore-set/

The four HTML files were copied from the preserved Task 7 pre-change snapshots into that separate directory. They were fetched back from GitHub and SHA-256 was independently recomputed over their UTF-8 bytes. The implementation was sanity-checked against the standard SHA-256 test vector abc → BA7816BF8F01CFEA414140DE5DAE2223B00361A396177A9CB410FF61F20015AD.

| File | Bytes | SHA-256 | Match to Task 12 manifest |
|---|---:|---|---|
| services.html | 15,657 | A35A2D357BD7F3FA80E402F1174DCA94F843746AD821314EB15D27AADA97A77A | PASS |
| cafe-restaurant.html | 16,535 | 0024E8D2B29A946056EFDE1FC778FAF8720FEC6165CB858104CA9E22D1C16432 | PASS |
| packages.html | 23,855 | 5AC37416C428B5A076AC0AF50B3CBCBCCD6B237CF20C28F581B35308DB48A7E3 | PASS |
| contact.html | 14,529 | 98537734F0548BFFDCAEDB49C3BF3A9EAF709805B1EC3C9530871C285E10B905 | PASS |

**Result: 4/4 exact SHA-256 matches.** This establishes internal consistency between the preserved pre-change snapshots and the historical Task 12 manifest. It does not establish archive membership or archive-level recovery.

## 4. 2026-12-09 archive — initial evidence

The owner-provided transcript records:

| Attribute | Observed value | Evidence boundary |
|---|---|---|
| Local file | C:\Users\Rayaneh Pardaz\Downloads\backup-Dec-09-2026-1.tar.gz | Owner machine |
| Compressed size | 186,845,723 bytes | Local file metadata |
| SHA-256 | 85586C6F4B5837C21DBCE63ED7BF8DE9DA0E555C134004C0BB3F94AC3A077386 | Owner-run Get-FileHash |
| Local LastWriteTime | 2026-12-12 13:12:53 | File timestamp on the owner machine; **not** provider creation time |
| Archive listing | ARCHIVE_LIST_TEST=PASS | Windows tar -tzf completed and emitted the archive member listing |

The listing explicitly contains all four expected archive paths:

- domains/rajtm.ir/public_html/services.html
- domains/rajtm.ir/public_html/cafe-restaurant.html
- domains/rajtm.ir/public_html/packages.html
- domains/rajtm.ir/public_html/contact.html

This is a meaningful improvement: **archive path membership is confirmed for all four required files (4/4)**. It is not yet a byte-level comparison. The listing transcript does not contain extracted file hashes or a full isolated restore result.

The listing also shows that the archive appears to include account-level components beyond website HTML, including account/domain configuration, SQL database dumps, mail data and Maildir content, cron configuration, PHP configuration and DNS/domain-related files. This is based on member names only; successful restoration or usability of these components has not been tested.

**Important distinction:** the 2026-12-09 file is not proven to be the previously referenced 2026-12-03 backup. Its provider-generated creation timestamp, account scope, backup job identity and relationship to the 2026-12-07 pre-change state have not been supplied. Do not treat the 9-Dec archive as a rollback source for the 7-Dec changes until the four extracted files are hash-compared with the pre-change references and provider metadata is established.

## 5. Next-stage isolated verification

A guarded PowerShell 5.1 script is prepared at:

item14/scripts/task15-item14-archive-restore.ps1

It is designed to:
1. Recompute the archive SHA-256 locally.
2. Use Python 3 standard-library tarfile to read/decompress every regular member and calculate per-member SHA-256 before extraction.
3. Reject absolute/traversal paths, duplicate paths, symlinks, hardlinks, device entries and other non-regular archive members rather than following them.
4. Check available disk space with 25% headroom plus 512 MiB.
5. Extract only to a newly named Desktop directory; it refuses to overwrite an existing destination.
6. Re-hash extracted files and compare the four required HTML files against the exact pre-change byte lengths and SHA-256 values.
7. Write a JSON report and a per-file CSV manifest outside the extracted tree.

The script has been syntax-checked for its embedded Python helper and exercised against a synthetic test archive containing four matching files. That synthetic test passed. **The script has not yet been run against the owner's real 186 MB archive**, and Windows PowerShell parser/runtime validation on the owner machine is still pending. If the real archive contains links or special entries, the script will stop safely and report the unsupported entry; it will not silently follow or materialize it.

The extracted archive may contain private keys, mailbox data, password hashes, configuration secrets and personal correspondence. Keep the extraction local and access-controlled. Never upload the archive, extracted tree, credentials or private keys to GitHub. Only the sanitized JSON report and hash manifest should be considered for repository evidence after review.

## 6. Acceptance matrix

| Requirement | Result | Evidence / limitation |
|---|---|---|
| Preserve four pre-change source files | PASS 4/4 | Separate repository restore-set |
| Match four source files to Task 12 manifest | PASS 4/4 | Independently recomputed SHA-256 |
| Identify a locally available backup artifact | PARTIAL | 9-Dec filename, size and digest recorded; provider metadata missing |
| Validate archive listing | PASS (listing only) | Owner transcript ends with ARCHIVE_LIST_TEST=PASS |
| Confirm required paths appear in archive | PASS 4/4 (path membership only) | Exact four paths appear in listing |
| Verify every archive member's decompressed bytes | PENDING | Prepared script not yet run on real archive |
| Safely extract archive to isolated directory | PENDING | Prepared script not yet run on real archive |
| Compare four extracted pre-change files byte-for-byte | PENDING | Requires extracted hashes |
| Verify provider timestamp, backup scope and 3-Dec archive identity | BLOCKED | Provider metadata and 3-Dec artifact unavailable |
| Database/mail/DNS/cron/config restoration and runtime behavior | NOT TESTED | Requires controlled isolated service-level validation |
| Production restore | NOT PERFORMED | Explicitly out of scope |

## 7. Required owner-side execution

Run the prepared script from Windows PowerShell 5.1. It prompts before extraction and creates a new isolated Desktop directory. It does not modify the source archive or Production.

    Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
    & "$env:USERPROFILE\Desktop\task15-item14-archive-restore.ps1"

After it completes, provide only:
- the generated *-REPORT.json;
- the generated *-MANIFEST.csv;
- any error text if the script stops.

Do **not** upload the extracted directory or the original archive. Also provide a screenshot/export of the hosting provider's backup details showing the provider-generated creation time, account scope and backup identifier, with sensitive identifiers redacted. If the 2026-12-03 archive is a separate artifact, its own metadata and file are still required to prove rollback coverage for the earlier change batch.

After receiving the real archive report:
1. Reconcile all four archive-extracted hashes against the pre-change manifest.
2. Inspect archive member counts, uncompressed size, unsupported entries and any discrepancies.
3. If extraction passes, validate selected website files in a local isolated web root without exposing secrets.
4. For database/mail components, use a disposable local service environment only if the archive includes the required artifacts and the owner can provide a safe test setup. Do not import them into Production.
5. Record what can and cannot be restored; do not infer database or mailbox restorability from file presence alone.

## 8. Change control

- No Production action was performed.
- No live restore, overwrite, deploy, DNS/hosting configuration change or indexing action was performed.
- No GitHub Issue #15 comment or Team Board comment was posted.
- Item 14 is **not marked complete**. Archive listing and path membership alone do not satisfy the isolated restore and content-verification acceptance criteria.

## 9. Artifacts

- item14/isolated-restore/restore-set/ — four preserved pre-change HTML files.
- item14/ISOLATED-RESTORE-MANIFEST.csv — independently recomputed file sizes and SHA-256 results.
- item14/scripts/task15-item14-archive-restore.ps1 — guarded archive preflight and isolated extraction script.
- item14/ITEM14-BACKUP-INTEGRITY-AND-RESTORE-REHEARSAL-2026-12-12.md — this report.


## 10. Owner-run 2026-12-09 archive verification and isolated extraction — 2026-12-12

**Result: archive integrity and extraction PASS; pre-change rollback-file match FAIL (0/4). Item 14 remains OPEN / PARTIAL.**

The owner ran the guarded archive verification from Ubuntu 24.04 under WSL2 against the local file:

- Archive: `backup-Dec-09-2026-1.tar.gz`
- Compressed size: **186,845,723 bytes**
- SHA-256: `85586c6f4b5837c21dbce63ed7bf8de9da0e555c134004c0bb3f94ac3a077386` (matches the independently repeated local SHA-256 check).
- TAR members: **4,861** — 4,336 regular files, 524 directories, one symlink, zero hardlinks and zero special members in the inventory.
- Total uncompressed regular-file bytes: **213,940,660**.
- Isolated extraction destination: `/home/rayaneh_pardaz/task15-item14-restore-20261212`.
- Owner-run restore verifier reported **RESTORE RESULT = PASS**, archive identity PASS, all 4,336 extracted regular files matched the archive stream by size and SHA-256, and one symlink was restored and resolved.
- Symlink: `domains/rajtm.ir/private_html`; archive target was `./public_html`; restored link resolves to `public_html`. No Production files or services were touched.

### Required pre-change rollback comparison

The four files extracted from the 9-Dec archive were compared with the Task 12 / Task 7 pre-change reference hashes. **All four comparisons failed (0/4)**:

| Archive path | Extracted bytes | Extracted SHA-256 | Pre-change match |
|---|---:|---|---|
| `domains/rajtm.ir/public_html/services.html` | 15,594 | `9DD55CF69C803237BED4A7493130AC2BE18983A4F6A2D9590F1C6BC5D8A15B20` | FAIL |
| `domains/rajtm.ir/public_html/cafe-restaurant.html` | 16,465 | `628BDB0C4D16AE66FDE3D8FC0E1E0EC08EFAF3836E015EAB259AA5B0830903FE` | FAIL |
| `domains/rajtm.ir/public_html/packages.html` | 23,791 | `E43775EC0219B1F784F11B08E655EDC4E86861B6F3D1BFE2EDF50C9D3F1E85D1` | FAIL |
| `domains/rajtm.ir/public_html/contact.html` | 14,466 | `B23897C049EA35F93C26BA3176A97C4AF2413D56A66F8A98A0C4E62982BD513D` | FAIL |

The pre-change reference sizes are 15,657 / 16,535 / 23,855 / 14,529 bytes respectively, with hashes recorded in Section 3 and `ISOLATED-RESTORE-MANIFEST.csv`. The 9-Dec archive copies are therefore **not byte-identical to the approved 7-Dec pre-change rollback set**. This does not indicate archive corruption: the archive extraction verifier confirms that the extracted files match the bytes stored in the archive. It means this archive cannot presently be accepted as the exact rollback source for those four 7-Dec changes.

The owner-run comparison also confirmed that `domains/rajtm.ir/private_html` exists as a symlink and resolves successfully. This confirms link functionality in the isolated restore, not full hosting-account runtime equivalence.

### Revised acceptance matrix

| Requirement | Result | Boundary |
|---|---|---|
| Local archive identity (size + SHA-256) | PASS | Local artifact only; no provider-side provenance |
| TAR inventory and path safety | PASS | 4,861 members; no duplicate/unsafe paths or special entries reported |
| Read/decompress every regular member | PASS | Owner-run inventory and restore verifier |
| Isolated extraction | PASS | WSL2 local directory; no Production changes |
| Extracted file size + SHA-256 vs archive stream | PASS 4,336/4,336 | Proves extraction fidelity |
| Symlink restoration and resolution | PASS 1/1 | private_html resolves to public_html |
| Required four files present in archive | PASS 4/4 | Membership only |
| Required four files match approved 7-Dec pre-change references | **FAIL 0/4** | Not a valid exact rollback copy for this four-file batch |
| 2026-12-03 archive identity and integrity | BLOCKED | Separate archive and provider metadata not yet supplied |
| Provider-generated creation time, backup job ID and scope | BLOCKED | Local LastWriteTime is not provider metadata |
| Database/mail/DNS/cron/config restore behavior | NOT TESTED | Member presence does not establish service-level restorability |
| Production restore | NOT PERFORMED | Out of scope |

**Disposition:** the 9-Dec archive is verified as a readable, internally consistent archive with a successful isolated file extraction. It is **not approved as the rollback source for the 7-Dec four-file batch**, because the four extracted files do not match the pre-change references. Item 14 remains open pending investigation of the 3-Dec archive and provider metadata, and any required isolated database/mail/configuration restore tests. No Issue #15 comment or Team Board update was made.


## 11. Owner-run 2026-12-03 archive integrity audit — 2026-12-12

The owner subsequently downloaded `backup-Dec-03-2026-1.tar.gz` to the local Downloads folder and ran a full WSL2 / Ubuntu 24.04 audit.

- Local archive SHA-256: `e8893e9ef9c6435a48fb4d67af852a9ede4d199923f85a72bea67bc9818162b6`.
- TAR opened successfully; 4,844 members: 4,319 regular files, 524 directories, one symlink, zero hardlinks and zero special entries.
- Four required pre-change HTML files were read directly from the archive. All four actual sizes and SHA-256 values exactly matched the Task 12 / Task 7 approved references (4/4 PASS).
- Full audit consumed and hashed all 4,319 regular-file streams, totaling 211,169,256 uncompressed bytes.
- No duplicate paths, unsafe paths, read errors or declared/actual size mismatches were reported.
- Final owner-run audit status: PASS. JSON report path: `/home/rayaneh_pardaz/task15-item14-dec03-full-audit.json`.

This materially changes the rollback-source assessment: **the 3-Dec archive contains the exact four approved pre-change files (4/4)**, whereas the 9-Dec archive's corresponding files matched 0/4. The 3-Dec archive is therefore the preferred rollback candidate for this four-file batch, but it is not yet fully accepted as a restore artifact.

**Still pending:** isolated filesystem extraction of the complete 3-Dec archive; verification of the extracted four files and symlink resolution; provider-generated backup timestamp, job ID and scope; and any required isolated service-level restore tests for database/mail/DNS/cron/configuration. No Production restore occurred. The complete audit transcript is summarized in `ITEM14-DEC03-ARCHIVE-AUDIT-2026-12-12.md`.


## 12. Dec-03 isolated restore script prepared

A dedicated WSL2/Python standard-library extractor and verifier is committed at `item14/scripts/task15-item14-dec03-isolated-restore.py`. It pins the expected archive SHA-256, rejects unsafe/duplicate paths and unsupported hardlink/special entries, extracts regular files into a new isolated WSL home directory, validates relative symlink targets before creating links, hashes every extracted file and checks the four pre-change references. It has not yet been executed against the owner-local archive; Item 14 remains open pending owner execution and provider/service-level evidence. See `ITEM14-DEC03-ARCHIVE-AUDIT-2026-12-12.md`.


## 13. Owner-run 2026-12-03 isolated extraction and verification — 2026-12-12

**Result: PASS for archive integrity and the bounded four-file rollback restore rehearsal. Item 14 remains OPEN / PARTIAL pending provenance and service-level scope decisions.**

The owner downloaded and executed `item14/scripts/task15-item14-dec03-isolated-restore.py` in Ubuntu 24.04 / WSL2. The supplied terminal output records:

- Archive size: **184,823,316 bytes**.
- SHA-256: `e8893e9ef9c6435a48fb4d67af852a9ede4d199923f85a72bea67bc9818162b6` — exact match to the expected Dec-03 digest.
- **4,319/4,319** regular files extracted and hashed.
- The single symlink `domains/rajtm.ir/private_html -> ./public_html` was created and resolved to the extracted `domains/rajtm.ir/public_html` directory.
- Four approved pre-change HTML files matched expected sizes and SHA-256 values: **4/4**.
- Terminal result: `STATUS = PASS`.

Local outputs reported by the script:

- Restore directory: `/home/rayaneh_pardaz/task15-item14-dec03-isolated-restore-20261212`
- JSON report: `/home/rayaneh_pardaz/task15-item14-dec03-restore-report.json`
- CSV manifest: `/home/rayaneh_pardaz/task15-item14-dec03-restore-manifest.csv`

The report and manifest remain on the owner's machine and were not uploaded; this entry is based on the terminal output supplied by the owner. The extracted tree and raw manifest may contain sensitive account paths and must not be committed.

### Updated disposition

The 3-Dec archive has now passed the bounded technical checks required to establish that it is readable, extractable into an isolated directory, internally hash-consistent after extraction, has a resolving in-root symlink, and contains the exact four approved pre-change files. It is therefore a verified candidate for restoring those four HTML files if an authorized rollback is later required.

Still unresolved: provider-generated backup creation time, backup job identifier and authoritative account scope; whether database/mail/DNS/cron/configuration service-level restore testing is required and feasible; and explicit acceptance of these boundaries by the responsible approver. No live restore, Production change, or Issue #15 comment was made.


## 14. Owner acceptance and operational recovery decision — 2026-12-12

**Disposition: COMPLETE for the agreed Item 14 acceptance scope, with explicitly recorded owner-accepted operational boundaries.**

After reviewing the completed 3-Dec archive audit and isolated restore rehearsal, the responsible technical owner confirmed the following operational facts and acceptance decisions:

1. DirectAdmin states that a manually requested backup becomes available in the hosting panel within at most one hour. The technical owner confirms that the date shown for a manually requested backup is the date on which that backup was generated, and that management is aware of this provider workflow. This is recorded as an **owner-confirmed provider-interface/operational statement**, not as an independently captured provider job export or backup-ID record.
2. The technical owner confirms that rollback is available through the hosting provider's supported recovery process.
3. The hosting provider restricts certain recovery-level permissions from customer accounts; the technical owner confirms that provider support is available to assist with recovery when needed.
4. Based on these controls, the technical owner accepts provider-assisted recovery for service-level components (database, mail, DNS, cron and hosting configuration) rather than performing additional local service emulation for this item. Their live service-level restoration was **not tested in this rehearsal**; successful archive extraction must not be represented as proof that each service was independently restored and runtime-tested.

### Final acceptance matrix

| Requirement | Result | Evidence / boundary |
|---|---|---|
| 3-Dec archive identity | PASS | Owner-run local SHA-256 and exact byte size recorded |
| Complete archive member-stream integrity | PASS | 4,319/4,319 regular files read and hashed; no duplicate/unsafe paths, read errors or size mismatches |
| Full isolated filesystem extraction | PASS | 4,319/4,319 regular files extracted and post-extraction hashed |
| Symlink safety and resolution | PASS | private_html -> ./public_html resolved inside isolated restore root |
| Four approved 7-Dec pre-change rollback files | PASS 4/4 | Exact size and SHA-256 matches against approved reference manifest |
| 9-Dec archive suitability for this four-file rollback set | NOT ACCEPTED | Its four extracted files match 0/4; do not use it as the rollback source for this batch |
| Manual backup date semantics / availability window | OWNER-CONFIRMED | DirectAdmin panel statement and responsible technical-owner confirmation; provider job export not separately archived |
| Rollback availability | OWNER-CONFIRMED | Provider-assisted rollback process confirmed by technical owner |
| Database/mail/DNS/cron/config service-level rehearsal | NOT PERFORMED; OWNER-ACCEPTED BOUNDARY | Provider support is the recovery path; no claim of independent service restore/runtime validation |
| Production restore or overwrite | NOT PERFORMED | No Production impact |

### Closure rationale and limits

The core purpose of Item 14 for the 7-Dec four-file change batch is satisfied: the correct 3-Dec archive was completely audited, restored to an isolated location, all extracted files were hash-verified, the symlink resolved safely, and the four exact pre-change rollback files matched 4/4. The later 9-Dec archive was explicitly excluded as a rollback source for this batch.

The remaining provider provenance export and service-level rehearsal are recorded as owner-accepted operational boundaries, not silently marked as technical PASS. Recovery depends on the hosting provider's supported rollback and support process as confirmed by the responsible technical owner. If that provider workflow changes, or if a self-service database/mail/configuration restore guarantee is later required, those checks should be opened as a separate scoped task.

No Production restore, overwrite, deploy, hosting configuration change, database import, mailbox operation, DNS change or cron change was performed. No archive, extracted account data, raw manifest or secrets were uploaded to GitHub. No Issue #15 comment, issue-state change or Team Board update was made.
