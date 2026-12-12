# Task 15 — Item 14: Backup integrity and isolated restore rehearsal

**Execution date:** 2026-12-12  
**Disposition:** **PARTIAL / BLOCKED** — four-file pre-change restore-set independently hash-verified (4/4); full-account archive verification and full restore rehearsal remain blocked because the actual backup archive is not available in the accessible evidence/repository context.  
**Production impact:** None. No Production files, hosting settings, databases, mailboxes, DNS, or account state were changed.

## 1. Scope and acceptance boundary

Item 14 requires: identify the actual backup artifact and its scope/time/location; verify its integrity; prove that it contains the exact required pre-change files; rehearse restore on an isolated copy; and verify restored content and relevant behavior. A file-level copy from an already-preserved pre-change snapshot can validate a bounded recovery set, but it does **not** prove that a hosting-account archive contains those files or that a full account restore works.

## 2. Evidence reviewed

- Task 15 execution plan: `planing/leftover10-12.md`, Item 14 requirements.
- Task 7 pre-change HTML snapshots: `item7/services.html`, `item7/cafe-restaurant.html`, `item7/packages.html`, `item7/contact.html`.
- Task 7 file mapping: `item7/locations.md` identifies the four target files under `domains/rajtm.ir/public_html/`.
- Task 7 authorization / rollback review: `evidence/RI7-144-147-authorization-rollback-review-2026-12-09.md`. It records owner confirmation that these are pre-change copies for the 2026-12-07 batch and states that no isolated restore rehearsal had previously been run.
- Task 12 manifest: `../task-12/evidence/rajtm-sha256-manifest.csv`, Git blob `4948dd3add65a4357786f806d5bad81f2b824abd`. It contains 317 data rows, all marked `OK`. The manifest itself is a prior evidence record, not proof of the archive's current availability or extraction.
- Task 15 issue/board discussion was reviewed for context. No comment or board update was made during this item.

## 3. Bounded isolated restore rehearsal

Created an isolated restore-set inside this repository:

`item14/isolated-restore/restore-set/`

The four HTML files were copied from the preserved Task 7 pre-change snapshots into that separate directory. They were then fetched back from GitHub and SHA-256 was independently recomputed over the UTF-8 bytes. The implementation was sanity-checked against the standard SHA-256 test vector `abc` → `BA7816BF8F01CFEA414140DE5DAE2223B00361A396177A9CB410FF61F20015AD`.

| File | Bytes | SHA-256 | Match to Task 12 manifest |
|---|---:|---|---|
| `services.html` | 15,657 | `A35A2D357BD7F3FA80E402F1174DCA94F843746AD821314EB15D27AADA97A77A` | PASS |
| `cafe-restaurant.html` | 16,535 | `0024E8D2B29A946056EFDE1FC778FAF8720FEC6165CB858104CA9E22D1C16432` | PASS |
| `packages.html` | 23,855 | `5AC37416C428B5A076AC0AF50B3CBCBCCD6B237CF20C28F581B35308DB48A7E3` | PASS |
| `contact.html` | 14,529 | `98537734F0548BFFDCAEDB49C3BF3A9EAF709805B1EC3C9530871C285E10B905` | PASS |

**Result: 4/4 exact SHA-256 matches.** The copies in the isolated restore-set are byte-identical to the corresponding Task 12 manifest entries. This establishes that these four preserved pre-change files are internally consistent with the earlier manifest. It does not establish that the 2026-12-03 hosting backup archive contains them.

The file-level rehearsal is limited to staging preserved source snapshots into a separate repository path and re-reading/hash-checking them. It is not a tar/zip extraction, hosting-account restore, database restore, mail restore, or runtime/browser test. No production or staging host was touched.

## 4. Backup artifact verification — blocked

The previously referenced hosting backup (described in prior task context as a 2026-12-03 full-account backup) could not be located as an actual archive file in the accessible Task 15 repository/evidence or available file context during this execution. Consequently, the following are **not verified**:

- exact archive filename, byte size and cryptographic digest;
- authoritative creation timestamp and hosting-account scope;
- storage location and whether the artifact is still retrievable;
- archive integrity/listing and whether the four target paths exist inside it;
- whether the archive contains the exact pre-change bytes for all four target files;
- database, mailbox, DNS, cron, configuration and permission restoration;
- end-to-end isolated extraction and runtime behavior after restore.

The Task 12 CSV is a 317-file manifest with all rows marked `OK`; it is not itself the backup archive and cannot substitute for archive inspection. Matching four repository snapshots to that manifest does not prove a relationship between the manifest and the 2026-12-03 archive unless the archive's contents are independently enumerated and hashed.

## 5. Acceptance matrix

| Requirement | Result | Evidence / limitation |
|---|---|---|
| Identify actual archive, timestamp, scope and location | BLOCKED | Archive bytes and authoritative metadata unavailable |
| Verify manifest structure | PASS (historical manifest) | 317 rows; 317 `OK` |
| Verify four required pre-change file hashes | PASS 4/4 | Independently recomputed SHA-256; see CSV |
| Stage isolated file-level restore set | PASS 4/4 | Four separate files under `isolated-restore/restore-set/` |
| Prove archive contains exact files | NOT TESTED | Requires actual archive |
| Full isolated archive extraction / account restore | BLOCKED | Requires actual archive and isolated restore environment |
| Database/mail/runtime behavior validation | NOT TESTED | Outside the bounded file-level rehearsal |
| Production restore | NOT PERFORMED | Explicitly out of scope |

## 6. Required input to finish Item 14

Provide the actual 2026-12-03 backup archive (or a verifiable read-only download/access path) and its provider metadata. If the archive is too large to upload, provide an archive file listing plus a secure way to retrieve the bytes for local isolated verification. Do not send passwords, API keys, private keys, mailbox credentials or other secrets in GitHub or this repository.

After the archive is available, the remaining work is:
1. Record provider-generated creation time, account scope, archive size and storage location.
2. Run archive integrity/listing checks without extracting into Production.
3. Extract into a disposable isolated directory/environment.
4. Hash the four target paths and compare against the pre-change manifest; enumerate all other required components.
5. Validate relevant file/config/database behavior in isolation, record logs and cleanup the isolated copy.
6. Only then decide whether the archive is a valid rollback source for the 2026-12-07 change batch.

## 7. Change control

- No Production action was performed.
- No live restore, overwrite, deploy, DNS/hosting configuration change or indexing action was performed.
- No GitHub Issue #15 comment or Team Board comment was posted.
- The item is intentionally **not marked complete**. Marking it complete without archive-level evidence would overstate the test result.

## 8. Artifacts

- `item14/isolated-restore/restore-set/` — four isolated pre-change HTML copies.
- `item14/ISOLATED-RESTORE-MANIFEST.csv` — independently recomputed file sizes and SHA-256 results.
- `item14/ITEM14-BACKUP-INTEGRITY-AND-RESTORE-REHEARSAL-2026-12-12.md` — this report.

