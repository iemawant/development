# Task 15 C2 — Post-staging verification and retest report
**Date:** 2026-12-23  
**Scope:** C2 Preview fixture staging, local HTTP/VHost validation, Tala assets and canonical review.  
**Issue:** [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**Execution boundary:** Read-only verification after staging. No Production deployment or patch was performed.

## 1. Evidence reviewed

1. [Fixture staging transcript](../A-23-DEC/Task15-C2-Fixture-Staging-Report.txt), 17:01:19 (+03:30).
2. [Post-staging verification transcript](../A-23-DEC/Task15-C2-Post-Staging-Verification.txt), 17:06:35 (+03:30).
3. Owner-provided follow-up PowerShell outputs in the Issue #15 work session: Hosts/DNS repair, HTTP/VHost test, asset/canonical retest, and Product source/Preview comparison (17:29–17:55 approximately).
4. Prior C2 controls: [Preview 403 diagnosis](../evidence/C2-PREVIEW-403-DIAGNOSIS-2026-12-23.md), [Source dependency audit](../evidence/C2-SOURCE-DEPENDENCY-AUDIT-2026-12-23.md), and [21 Dec plan](../planing/plan-21-DEC.md).

## 2. Staging result

The fixture staging transcript records:
- 102 Tala source files.
- 77 missing files copied into Preview.
- 102/102 Tala files hash-verified; zero verification errors.
- Root `index.html` copied and hash-verified.
- Existing Preview Tala tree backed up before staging.
- No existing Preview files overwritten; no files deleted.
- Source and Production unchanged.

**Staging result: PASS**, limited to the reported file-copy and hash-verification scope.

## 3. First post-staging verification — limitations found

The 17:06:35 transcript records:
- Root `index.html` exists in both Source and Preview.
- Inventory count is 103, while the expected manifest count is 102. The extra item is consistent with the separately staged root index, but the transcript does not explicitly reconcile the manifest scope; retain this as a scope/count discrepancy rather than silently treating 103 as the expected Tala count.
- SHA-256 comparison reports 103 matches and zero hash issues.
- The first HTTP attempt failed for all seven tested HTML routes because `rajtm-local.test` did not resolve at that time. This is a DNS/VHost test-environment failure, not evidence that the pages returned HTTP errors.
- No asset HTTP tests were actually completed in this first transcript (zero assets tested).
- No canonical tags were extracted because no HTTP page responses were available.
- PHP error-log paths checked were not found. The Apache log excerpt contains historical errors for unrelated WordPress/Internship paths and does not establish a current Tala PHP failure.

## 4. Local hostname repair and successful HTTP retest

The owner subsequently:
- Removed the ReadOnly attribute from the Windows Hosts file after confirming an elevated PowerShell session and creating a backup.
- Added `127.0.0.1 rajtm-local.test` and flushed DNS.
- Verified name resolution to `127.0.0.1`.
- Verified TCP port 80 connectivity.

The subsequent direct HTTP/VHost test returned **HTTP 200** for all seven routes:
- `/`
- Tala directory URL
- `index.html`
- `about.html`
- `contact.html`
- `gems.html`
- `product.html`
- `shop.html`

The output includes page titles and non-empty response lengths. No redirect was reported for these routes. This supersedes the earlier DNS-related request failures for the same local Preview host.

## 5. Tala assets and canonical review

The 17:55:15 asset/canonical retest reports:
- Recursive local asset inventory: **94 files**.
- HTTP asset results: **94/94 returned 200**, zero reported asset failures. The inventory includes CSS, JavaScript, SVG and image files.
- Six Tala page canonical tags were read successfully:
  - Directory, about, contact, gems and shop: self-canonical to their corresponding `https://rajtm.ir/demos/tala-javaher/...` URLs.
  - Product: canonical points to `https://rajtm.ir/demos/tala-javaher/` (the Tala root), not `product.html`. This may be intentional for a parameterized/product-shell route, but the intended SEO policy has not been confirmed in the evidence reviewed. Keep it as a **review item**, not an automatic defect.
- The Product HTML source contains two identical `noindex, follow` meta tags. This duplication was visible in the committed Product source and should be considered during the planned patch review; no change was made in this retest.
- Root, Tala directory and Tala `index.html` each returned 200 in the redirect check.

## 6. Product Source vs Preview discrepancy

A later read-only source discovery and comparison reported:
- Repository source `raj-tasks/task-15/tala-javaher/product.html` SHA-256: `85EC277D6751C39162C433EFEE37DE6AAAC7A484A48D57E77598FBF0CEFBD0F6`.
- Preview `C:\\xampp\\htdocs\\rajtm-local\\demos\\tala-javaher\\product.html` SHA-256: `F1A6CCEEADA8DF9772C0761DAF87C97EBD2A7855DA86F20E846807A3761E09FC`.
- Both files have 36 lines, and PowerShell `Compare-Object` found no line-level differences.
- Both displayed the same canonical tag, but the byte-level SHA-256 values differ.

**Disposition:** unresolved byte-level mismatch. A line-based comparison is not sufficient to explain it; encoding, BOM, newline convention or other byte-level differences must be isolated before claiming exact source/Preview parity for this file. No patch or copy was performed.

## 7. PHP and Apache observations

- The PHP error-log paths checked in the transcripts were absent; this means PHP-specific log validation is **not confirmed**, not that PHP is error-free.
- The Apache error-log tail showed startup notices, certificate-name warnings for `www.example.com`, and unclean-shutdown notices. Earlier captured PHP errors referenced unrelated WordPress and Internship paths. No current Tala-specific PHP/Apache runtime error was identified in the supplied excerpts.
- Tala is static HTML/CSS/JS in the tested routes; the HTTP 200 and asset checks do not replace browser-console, interaction or visual regression testing.

## 8. C2 status against the plan

The 21 Dec plan defines C2 as root-cause/patch-candidate work whose completion gate includes local/Preview patching, retest and management acceptance. The present evidence advances the Preview fixture and baseline retest, but does **not** establish completion of the full C2 Core Web Vitals work:
- Preview fixture staging and 102-file Tala hash verification: PASS (owner-run transcript).
- Root index presence and local HTTP pages: PASS after Hosts/DNS repair.
- Tala asset HTTP checks: 94/94 PASS.
- Canonical review: five self-canonicals; Product canonical requires intent review.
- Product source/Preview SHA parity: OPEN (different hashes despite identical line comparison).
- Duplicate Product noindex tags: observed; no patch made.
- Browser visual/interaction regression and C2 Core Web Vitals patch/retest: not evidenced in this report.
- Production changes: none.

**Recommended disposition:** `C2_PREVIEW_FIXTURE_STAGED; LOCAL_HTTP_AND_ASSETS_PASS; PRODUCT_BYTE_HASH_MISMATCH_OPEN; PRODUCT_CANONICAL_POLICY_REVIEW; CVW_PATCH_AND_BROWSER_REGRESSION_PENDING`.

## 9. Safety and change record

All reported follow-up commands were diagnostic/read-only apart from the local Hosts-file configuration required to resolve the Preview hostname and the already documented Preview fixture staging. The Hosts file was backed up before the ReadOnly attribute was removed; the mapping was then added. No repository Source files were patched in this retest, no Production files/settings were changed, and no deployment was performed.

## 10. Next controlled actions

1. Reconcile the 102-file Tala manifest with the 103-item combined inventory (Tala tree plus root index) and record exact scope.
2. Perform a byte-level comparison of Product Source and Preview (encoding/BOM/newlines and raw bytes); do not overwrite either file until the cause and intended authoritative source are clear.
3. Confirm whether Product's root canonical and duplicate noindex tags are intentional; then prepare a narrowly scoped patch only if approved by the existing C2 plan.
4. Execute the planned C2 patch candidates and browser-based visual/interaction/CWV regression in isolated Preview, with before/after hashes and rollback evidence.
5. Keep Production untouched unless explicit management approval is recorded.

