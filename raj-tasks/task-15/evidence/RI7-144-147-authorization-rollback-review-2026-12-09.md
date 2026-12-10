# Task 15 — RI7-144 to RI7-147: authorization and rollback evidence review

**Review date:** 2026-12-09  
**Scope:** Four duplicate-canonical fixes on Services, Cafe-Restaurant, Packages and Contact. The related Mafia canonical change is present in the same five-URL owner test, but is not one of RI7-144–RI7-147.  
**Mode:** Issue/repository evidence review only. No Production requests or changes were made.

## 1. Evidence reviewed

- Issue #13 body: [Infrastructure change-approval gate](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13).
- Issue #13 management comments:
  - [7270592716 — 2026-11-30](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7270592716): accepts baseline only; explicitly states no Production change/deployment permission is issued.
  - [7335263575 — 2026-12-02](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7335263575): no deployment permission; local SEO fixes only; Production deployment requires separate explicit owner permission with scope and time.
  - [7338885933 — 2026-12-02](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7338885933): reiterates that no Production change, merge or deployment is authorized without a separate decision.
  - [7545968184 — 2026-12-09](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7545968184): asks for the authorization reference and before-version/rollback path for RI7-144–RI7-147; explicitly says this comment does not authorize any new Production change.
- Pre-change evidence: Task15-Priority-Audit-20261207-160026, described in [priority-audit-followup-canonical-alt-work-2026-12-07.md](priority-audit-followup-canonical-alt-work-2026-12-07.md).
- Owner-run post-deployment report: [Task15-PostDeploy-Check-20261207-163310/report.txt](../Task15-PostDeploy-Check-20261207-163310/report.txt).

## 2. What is verified

The owner-provided post-deployment report covers five URLs: Services, Cafe-Restaurant, Packages, Contact and Mafia. All five are recorded as CurlExit 0, HTTP 200, final URL unchanged, zero redirects, exactly one canonical tag, and canonical equal to the expected self URL.

For RI7-144 through RI7-147, this provides **owner-provided post-deployment technical test evidence (4/4 PASS)**. It verifies the reported response state at the time of capture. It does not establish prior management authorization or provide the exact source files and rollback package.

## 3. Authorization finding

The reviewed Issue #13 record contains no explicit approval for the 2026-12-07 Production batch. The controlling management instructions establish that:
- baseline acceptance is not deployment authorization;
- local testing is permitted, while Production deployment requires a separate explicit decision;
- the 2026-12-09 comment requesting the missing references is not a new deployment approval.

Therefore, the approval reference for the 2026-12-07 deployment is **not evidenced in the reviewed Issue #13 record**. This report does not infer approval from the fact that the changes were deployed or later passed HTTP/canonical tests. If a separate written approval exists elsewhere, it must be linked with its date, approved URL/file scope and deployment window. Otherwise, this remains a governance exception for management review.

## 4. Known-good and rollback finding

The current Task 15 evidence does not contain a verified file-level pre-change copy, SHA-256 manifest, exact Production file path list, or tested rollback package for the 2026-12-07 changes.

The full-host backup recorded before the earlier 2026-12-03 canonical batch is not established as the exact known-good version for the separate 2026-12-07 edits. It must not be presented as a verified rollback source for these pages without proving its date, contents and file hashes against the relevant pre-change state.

The page URLs suggest likely document names, but URL basenames do not prove actual hosting paths. Exact Production paths therefore remain **unverified**. No rollback command or replacement file is prescribed from incomplete evidence.

**Rollback status: NOT READY / NOT VERIFIED.** Before any future change to these pages, obtain:
1. exact hosting paths for each changed file;
2. a known-good copy from immediately before the change, with SHA-256 values;
3. a file-to-URL mapping;
4. an approved rollback sequence and test criteria;
5. the separate written deployment approval, if any.

Do not restore the live site merely to test rollback. Any rehearsal must use an isolated copy, consistent with Issue #13.

## 5. Finding register disposition

For RI7-144, RI7-145, RI7-146 and RI7-147:
- Technical canonical result: OWNER_PROVIDED_PRODUCTION_TEST_PASS.
- Approval reference: NOT_EVIDENCED_IN_ISSUE_13.
- Exact pre-change known-good and rollback: NOT_VERIFIED.
- Production re-patch: **not requested and not authorized by this review**.

The five-page canonical check must not be repeated as a routine test unless regression evidence appears. The open work is the approval/rollback evidence gap, not another canonical patch.

## 6. Next action

Ask the owner to supply the separate written approval reference (if one exists) and the exact pre-change file/backup manifest for the 2026-12-07 batch. If either does not exist, report the gap transparently to Arshia for a governance decision. Keep all Production files unchanged.

---
**Conclusion:** canonical behavior is owner-tested PASS for 4/4 findings; authorization and rollback readiness are not established. These are separate acceptance dimensions and must remain separately reported.


## Addendum — 2026-12-10: further repository and authorization evidence search

### 1. Issue #13 decision is conclusive for the reviewed record

Issue #13 was fetched again, including its body and all six comments. The latest management comment remains [7545968184](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7545968184), dated 2026-12-09. It asks for the authorization reference and before-version/rollback path and explicitly states that it does **not** authorize any new Production change. Earlier controlling comments [7270592716](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7270592716), [7335261336](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7335261336), and [7338885133](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7338885133) also explicitly withhold deployment authorization. No separate 2026-12-07 approval reference was found in Issue #13.

### 2. Additional SHA-256 manifest discovered — useful but insufficient

A repository-wide search of the Task 12 evidence folder found `raj-tasks/task-12/evidence/rajtm-sha256-manifest.csv`. It has a `RelativePath, SHA256, Length, Status` schema and includes these four basename-only entries:

| Relative path | SHA-256 | Length |
|---|---|---:|
| `services.html` | `A35A2D357BD7F3FA80E402F1174DCA94F843746AD821314EB15D27AADA97A77A` | 15657 |
| `cafe-restaurant.html` | `0024E8D2B29A946056EFDE1FC778FAF8720FEC6165CB858104CA9E22D1C16432` | 16535 |
| `packages.html` | `5AC37416C428B5A076AC0AF50B3CBCBCCD6B237CF20C28F581B35308DB48A7E3` | 23855 |
| `contact.html` | `98537734F0548BFFDCAEDB49C3BF3A9EAF709805B1EC3C9530871C285E10B905` | 14529 |

This is a real manifest and the prior statement that no SHA manifest exists anywhere in the repository is too broad. However, the manifest does **not** record a per-file capture timestamp, exact hosting absolute paths, backup artifact ID, or proof that these are the immediate pre-change versions from 2026-12-07. The manifest is associated with the earlier Task 12 inventory and cannot be promoted to the Dec 7 known-good rollback source without proving provenance and matching the actual pre-change bytes. It is therefore recorded as a **candidate historical checksum reference — not a verified rollback artifact**.

### 3. Exact current repository evidence inventory

- The committed post-deployment report exists at `raj-tasks/task-15/Task15-PostDeploy-Check-20261207-163310/report.txt`. It records the owner-run 5-URL test; four target pages correspond to RI7-144–RI7-147 and are HTTP 200, zero redirects, one expected self-canonical.
- The pre-change capture is under `raj-tasks/task-15/Task15-Priority-Audit-20261207-160026/`; it contains HTML/header captures and a page audit showing two duplicate self-canonical elements on the four target pages.
- The repository does not currently contain a committed copy of the exact four pre-change Production HTML files or a Dec 7 backup archive/manifest that binds those file bytes to the host paths and change window.
- The Task 12 manifest has only basename paths for these four files. It does not establish the hosting path or prove that its hash values match the Dec 7 pre-change capture.
- No isolated restore rehearsal or post-restore file/hash verification for these four files is evidenced.

### 4. Updated disposition

| Gate | Result |
|---|---|
| Technical post-deployment canonical check | OWNER-PROVIDED PASS 4/4 |
| Separate written authorization for Dec 7 batch | NOT FOUND in Issue #13; owner must provide another authoritative approval reference if one exists |
| Exact Production absolute file paths | NOT VERIFIED |
| Exact Dec 7 pre-change file copies | NOT FOUND in committed Task 15 evidence |
| Candidate historical SHA manifest | FOUND in Task 12; provenance insufficient for Dec 7 rollback |
| Rollback sequence | Can be drafted conceptually, but cannot be made executable/safe until exact paths and verified pre-change copies are supplied |
| Isolated restore rehearsal | NOT PERFORMED; requires the actual backup/copy set |

**Item 7 remains BLOCKED / NOT COMPLETE.** The audit and evidence search portion is complete. The acceptance gate cannot be closed by documentation alone because the approval reference and actual pre-change artifacts are missing. No Production change, restore, or additional live test was performed.


### 5. Conceptual rollback runbook — documentation only, NOT executable yet

This sequence is recorded to define the acceptance test. It must not be run until the exact host paths, verified pre-change files and explicit management authorization are available.

1. **Preflight / stop gate:** confirm the approved change scope and window in Issue #13; confirm all four file-to-URL mappings; verify that each rollback source is from immediately before the 2026-12-07 deployment and its SHA-256 matches the approved manifest. If any mapping, hash, permission or provenance check fails, stop.
2. **Preserve current state:** before any future authorized rollback, download the currently deployed four files into a separately named evidence folder and compute SHA-256 so the post-change state remains recoverable. Do not overwrite the only copy.
3. **Isolated rehearsal first:** restore the four known-good files into a separate local/isolated copy that mirrors the relevant directory structure. Verify the copied file hashes against the known-good manifest. Do not point the rehearsal at Production databases or live credentials.
4. **Apply only the four approved files:** if management later authorizes a live rollback, replace only the exact mapped files, preserving existing ownership/permissions and avoiding unrelated files or settings. Use the hosting control panel's safe file replacement workflow; no recursive directory restore and no full-host restore.
5. **Post-restore acceptance:** for each URL — `/services.html`, `/cafe-restaurant.html`, `/packages.html`, and `/contact.html` — verify HTTP 200, final URL unchanged, zero redirects, exactly one canonical tag, and canonical equal to the exact self URL. Re-download each restored file and compare SHA-256 to the approved known-good value. Check the primary page links still load.
6. **Failure handling:** if any page is not HTTP 200, redirects unexpectedly, has zero/multiple/wrong canonical tags, or restored file hash differs, stop further operations, preserve outputs and escalate to the owner/host support. Do not attempt a second broad restore without a new decision.
7. **Evidence closeout:** record operator, authorization link, execution timestamp/timezone, exact paths, source backup ID, before/after hashes, per-URL test output, and any deviation in Issue #13 and Task #15.

**Current status:** authorization evidence, four owner-attested pre-change files, corrected host paths and file-scoped rollback instructions are now documented. No restore was required or performed and no isolated rehearsal was run. The SHA-256 values are carried forward from the historical manifest and were not independently recomputed in this review. A future live rollback remains a separate operation requiring fresh explicit approval and pre-replacement hash verification.


## Addendum — owner evidence received 2026-12-10; Item 7 evidence package closed

### Owner confirmations
- The owner confirmed that the four HTML files in `raj-tasks/task-15/item7/` are the old/pre-change versions for the 2026-12-07 batch.
- The owner confirmed that the screenshot in the same folder is Arshia's formal Production approval for these four files and this change batch.
- The owner corrected the first path mapping: the target is `domains/rajtm.ir/public_html/services.html`, not `about.html`.

### Corrected file-to-host mapping
| Repository evidence file | DirectAdmin-relative path | SHA-256 reference in Task 12 manifest | Manifest byte length |
|---|---|---|---:|
| `services.html` | `domains/rajtm.ir/public_html/services.html` | `A35A2D357BD7F3FA80E402F1174DCA94F843746AD821314EB15D27AADA97A77A` | 15657 |
| `cafe-restaurant.html` | `domains/rajtm.ir/public_html/cafe-restaurant.html` | `0024E8D2B29A946056EFDE1FC778FAF8720FEC6165CB858104CA9E22D1C16432` | 16535 |
| `packages.html` | `domains/rajtm.ir/public_html/packages.html` | `5AC37416C428B5A076AC0AF50B3CBCBCCD6B237CF20C28F581B35308DB48A7E3` | 23855 |
| `contact.html` | `domains/rajtm.ir/public_html/contact.html` | `98537734F0548BFFDCAEDB49C3BF3A9EAF709805B1EC3C9530871C285E10B905` | 14529 |

The four uploaded base64 file payloads decode to exactly 15,657 / 16,535 / 23,855 / 14,529 bytes respectively, matching the corresponding lengths in the Task 12 SHA-256 manifest. The SHA-256 values above are the manifest's recorded values; this review did not independently recompute the hashes from the decoded bytes. The owner attests these are the pre-change copies. Preserve this distinction in any future rollback record.

### Authorization disposition
The screenshot supplied in this folder is accepted as the written Production authorization for the 2026-12-07 four-file batch based on the owner's explicit confirmation that Arshia approved these exact files and changes. The screenshot and owner confirmation are the authorization evidence; Issue #13's earlier authorization-withholding comments are superseded for this specific already-approved batch only. They do not authorize any new Production change.

### Rollback readiness
- Four pre-change HTML copies are present in the repository evidence folder.
- Four exact DirectAdmin-relative paths are recorded in `item7/locations.md`.
- Four historical SHA-256 references and matching byte lengths are cross-referenced to the Task 12 manifest.
- A file-scoped rollback runbook and post-restore acceptance criteria are documented above.
- No Production restore was needed or performed. No isolated restore rehearsal was run; therefore this is a documented, file-scoped rollback package, not evidence of an executed restore.

**Disposition: COMPLETE for Item 7's authorization evidence, pre-change artifact collection, path mapping and rollback documentation scope.** Any future live rollback remains a separate operation requiring a fresh explicit go-ahead and hash verification before replacing files.
