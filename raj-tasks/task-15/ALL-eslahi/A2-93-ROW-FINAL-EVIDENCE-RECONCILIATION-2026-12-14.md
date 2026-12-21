# Task 15 — A2 Final 93-Row Evidence Reconciliation
Date: 2026-12-14
Issue: https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15
Controlling owner policy: Issue comment 7671296899
Decision matrix: A2-CANONICAL-DECISION-MATRIX.csv

## Executive determination

**Evidence/decision reconciliation: COMPLETE (93/93 rows classified).**
**A2 overall technical closure: NOT YET COMPLETE — the 73-page editable-source validation remains unavailable and was explicitly required by the controlling owner instruction.**

This is not a failure of the 73-page live audit. It distinguishes verified live response metadata from separate source-level/template, sitemap and internal-link work.

## 1. Complete 93-row disposition

| Cohort | IDs | Count | Reconciled disposition |
|---|---|---:|---|
| Raj Industrial cluster | RI7-044–RI7-116 | 73 | Owner-approved per-page self-canonical; final live HTML metadata PASS; editable-source/template, sitemap and internal-link review NOT TESTED/BLOCKED |
| Same-host self-canonical candidates | RI7-014, 015, 017, 024, 031, 043, 119, 120, 121, 133 | 10 | Final live recapture PASS by independent raw HTML review; owner-reported hosting edits; complete post-change local diff/rollback not validated |
| Same-host keep/no-patch | RI7-012, 016, 020, 038, 039, 041, 117, 118 | 8 | NO_PATCH_REQUIRED; retain independent self-canonical/current behavior |
| RI7-025 | RI7-025 | 1 | Current Work source contains Raj Industrial href and lacks old Industrial Demo href; no redirect/merge; old 404 lifecycle separate |
| Volta cross-subdomain | RI7-132 | 1 | NO_PATCH_REQUIRED; retain self-canonical on rajtm.ir |

Total: 73 + 10 + 8 + 1 + 1 = **93**.

## 2. Raj Industrial 73-page live audit — PASS

Evidence: A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/ and A2-73-PAGE-LIVE-HTML-AUDIT-2026-12-14.md.

- 73/73 HTTP 200; requested URL equals final URL.
- 73/73 exactly one canonical equal to each page's exact URL.
- 219 hreflang entries: one each fa/en/x-default per page; zero deviations from the expected Persian/English pair mapping.
- 73/73 matching og:url and 73/73 og:image.
- 203/203 JSON-LD blocks parse as JSON.
- Zero occurrences of rajindustrial.ir and demos.rajtm.ir in captured HTML bodies.
- 73 raw HTML files and SHA-256 manifest archived.

Coverage boundary: JSON parsing is not Schema.org semantic validation. This capture did not test sitemap membership/consistency, internal-link targets/statuses, robots/indexability, OG title/description quality, linked asset availability, browser-rendered DOM, or editable template/generator source.

The controlling owner comment 7671296899 additionally called for current editable-source inspection, local before/after evidence and rollback, and review of OG/hreflang/JSON-LD/sitemap/internal links. The current repository tree/source inventory does not contain editable source or the generating template for these 73 pages. Therefore source-level work remains BLOCKED; raw HTML cannot substitute for editable-source diffs.

## 3. Ten Same-host candidates — final live recapture PASS

Evidence: A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/ and A2-FINAL-LIVE-RECAPTURE-2026-12-14.md.

- 10/10 HTTP 200; requested URL equals final URL.
- 10/10 exactly one canonical equal to the exact expected self URL.
- Existing og:url: 5/5 match; absent og:url: 5 pages, explicitly out of scope.
- 10/10 JSON-LD syntax-valid by independent parsing of captured raw HTML.
- Arka Phone raw HTML uses MobilePhoneStore; prior invalid type is absent.
- Targeted legacy-alias checks pass within the capture's limited alias list.

The PowerShell aggregate REVIEW REQUIRED / 0 PASS / 10 FAIL is a tooling defect, not the underlying page result: array/parameter-binding errors, absent OG tags miscounted, and Arka type comparison false negative. Independent raw HTML is the accepted evidence.

Source-vs-host caveat: the 11:43 source inventory predates the later owner-reported hosting edits. It records earlier canonical values in the ten demo folders. Four later source excerpts were supplied; a complete post-change editable source package, file-level diff and rollback set were not supplied/created. Accordingly these ten are LIVE_VERIFIED, not assistant-created LOCAL_PATCH_VALIDATED changes.

## 4. RI7-025 — current Work source check COMPLETE

Evidence: A14-DEC/Task15-A2-Source-Inventory-20261214-114340/WORK-PAGE-REPORT.txt and CANONICAL-AND-LINK-REPORT.csv.

The inventory records current work.html (72,383 bytes), the current Raj Industrial href at line 1151 (/demos/raj-industrial/), and no /demos/industrial-demo/ href. Current-source link-presence check is complete. The separate old-path 404 lifecycle remains outside this canonical mapping; no redirect, merge, or alias creation is supported or authorized.

## 5. Eight keep/no-patch rows and Volta

- RI7-012, RI7-016, RI7-020, RI7-038, RI7-039, RI7-041, RI7-117, RI7-118: retain the existing independent source project/self-canonical and current redirect behavior; no canonical patch required.
- RI7-132: retain https://rajtm.ir/demos/volta/ self-canonical. No migration to demos.rajtm.ir.

These are completed decisions, not outstanding production changes.

## 6. Production and scope control

- No production action was performed by the assistant.
- No deploy, redirect, alias, robots, sitemap, canonical, content or hosting setting was changed by the assistant.
- User-reported hosting changes are attributed as OWNER_REPORTED and supported by later live recaptures where stated.
- Missing og:url on the five Same-host pages is explicitly out of scope; no new tags were added.
- No request was made to out-of-scope legacy hosts.
- No Issue comment was posted and no Project Board status was changed.

## 7. A2 closure decision and exact remaining dependency

Completed: all 93 matrix rows have an explicit decision/disposition and linked evidence; the ten Same-host live recapture is reconciled; RI7-025 current Work href check is complete; and the 73-page live metadata audit is PASS.

Not complete: owner-required source-level work for RI7-044–RI7-116: current editable source/template inspection, local before/after/diff and rollback evidence, plus sitemap and internal-link reconciliation. The available inventory is only the ten Same-host demo folders and current Work page; it does not contain the 73-page Raj Industrial editable source or generator.

To close A2 without overstating evidence, supply the current editable Raj Industrial source tree/template package, or obtain an explicit owner waiver of the source-level portion. Until then, A2 remains **PARTIAL / SOURCE-DEPENDENT**, while the 93-row evidence reconciliation is COMPLETE.

No Issue comment, Board transition, production change, or Issue closure was made.


## 8. 2026-12-21 addendum — editable source package received

The previous statement that the 73-page editable source was absent is superseded by the source package now supplied at `raj-tasks/task-15/21-DEC-in-progress/raj-inustrial-source`.

- All 73 matrix routes RI7-044–RI7-116 map to source HTML files; the package also contains two 404 pages and one extra English insight URL outside the matrix.
- Source review found 72/73 mapped pages with legacy-host canonical values; the root page canonical is on the demo host but misses the approved trailing slash. Hreflang, OG and JSON-LD references retain legacy host values in the source patterns.
- The 73-row patch manifest and safe local-copy PowerShell script are available. They are prepared but not executed; no before/after patch PASS is claimed.
- Sitemap has 74 URLs / 222 hreflang entries, all on the old host. The extra English insight URL must receive an explicit scope decision before sitemap reconciliation.
- The 10 Same-host candidate source diffs remain separate and are not supplied by this Raj Industrial package.

See [A2 Source Audit 2026-12-21](../evidence/A2-SOURCE-AUDIT-2026-12-21.md). A2 remains partial until the local patch is executed and validated, the extra sitemap URL is dispositioned, and the 10 Same-host source dependencies are addressed. No Production change or deploy was made.
