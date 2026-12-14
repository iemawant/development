# Task 15 — A2 Final Evidence Reconciliation (2026-12-14)

**Issue:** [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**Execution plan:** [planing/eslahi.md](../../planing/eslahi.md)  
**Decision matrix:** [A2-CANONICAL-DECISION-MATRIX.csv](./A2-CANONICAL-DECISION-MATRIX.csv)  
**Controlling owner instruction:** [Issue comment 7671296899](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7671296899)

## 1. Executive result

A2 has a verified live result for the 73-page Raj Industrial cluster, but **A2 is not fully closed**. The remaining source-dependent work cannot be truthfully marked complete because the current editable project source and current editable Work page are not present in the repository snapshot.

- Raj Industrial 73-page live canonical verification: **PASS (73/73)**.
- Ten Same-host local patch preparation and tests: **BLOCKED — current editable source package missing**.
- RI7-025 current Work-source link check: **BLOCKED — only archived Work captures are available**.
- Final evidence reconciliation: documented in this report and matrix.
- Production changes, deployments, redirects, robots/sitemap changes, indexing requests: **0**.
- Issue comments posted by this run: **0**.

## 2. Controlling canonical policy

Management comment 7671296899 is controlling. Each of the 73 Raj Industrial pages is independent and must canonicalize to its own exact final URL, preserving language and nested path. The expected canonical is not a shared homepage canonical.

The 14 December capture confirms this exact per-page policy. This addendum supersedes the older shared-homepage/policy-conflict wording retained in earlier historical notes. The older wording is preserved only as history, not as the current decision.

## 3. Raj Industrial live verification — PASS

Evidence package: [Task15-A2-RajIndustrial-PostChange-20261214-110852](./A14-DEC/Task15-A2-RajIndustrial-PostChange-20261214-110852/)

- Capture timestamp: 2026-12-14T11:08:58.4888779+03:30
- Approved scope: https://rajtm.ir/demos/raj-industrial/ only
- Requested URLs: 73
- HTTP 200: 73
- 3xx (not followed): 0
- 4xx/5xx: 0
- Transport errors: 0
- Exactly one self-canonical equal to each source/final URL: 73/73
- Responses with zero rajindustrial.ir occurrences: 73/73
- Overall verifier result: **PASS**

Primary artifacts:
- [SUMMARY.txt](./A14-DEC/Task15-A2-RajIndustrial-PostChange-20261214-110852/SUMMARY.txt)
- [A2-RAJ-INDUSTRIAL-POSTCHANGE-RESULTS.csv](./A14-DEC/Task15-A2-RajIndustrial-PostChange-20261214-110852/A2-RAJ-INDUSTRIAL-POSTCHANGE-RESULTS.csv)
- [Raw HTML captures (73 files)](./A14-DEC/Task15-A2-RajIndustrial-PostChange-20261214-110852/html/)

The results CSV contains a row for each of the 73 approved URLs, including status, final URL, redirect location, canonical count/value, exact self-canonical match, old-host occurrence count, HTML SHA-256, and error field. All 73 rows pass the reported checks.

An additional manual spot-check of html/001.html found exactly one canonical tag with the exact homepage URL and no rajindustrial.ir occurrence. That sample also contained fa, en, and x-default hreflang entries. This is a one-file spot-check; it is not represented as manual source inspection of all 73 pages.

**Evidence boundary:** the live capture verifies HTTP/redirect behavior, canonical count/value, and absence of the old host string in raw responses. It does not replace source-level inspection of the canonical generator, OG metadata, hreflang, JSON-LD, sitemap references, internal links, or broader non-regression behavior. Those checks require the current editable source package.

## 4. Ten Same-host canonical-only candidates — blocked

The ten owner-approved local-only candidates and exact intended canonicals are:

| Finding | Required canonical |
|---|---|
| RI7-014 | https://rajtm.ir/demos/ambra/shop.html |
| RI7-015 | https://rajtm.ir/demos/arka-phone/ |
| RI7-017 | https://rajtm.ir/demos/banafsheh/ |
| RI7-024 | https://rajtm.ir/demos/elora-beauty/ |
| RI7-031 | https://rajtm.ir/demos/kid-learning/ |
| RI7-043 | https://rajtm.ir/demos/rahgozar/ |
| RI7-119 | https://rajtm.ir/demos/saharkhiz/ |
| RI7-120 | https://rajtm.ir/demos/shekofeh/ |
| RI7-121 | https://rajtm.ir/demos/shoko/ |
| RI7-133 | https://rajtm.ir/demos/voltage/ |

The repository contains captured HTML responses for some of these pages, but not the current editable project source. Captured responses are evidence snapshots and must not be used as substitute source files for creating patches or rollback copies.

Therefore, for all ten:
- current source inspection: not performed;
- local diff/patch: not created;
- syntax/HTML validation of proposed patch: not run;
- canonical count and exact-value test against patched source: not run;
- non-regression checks: not run;
- rollback artifacts: not created.

No candidate is marked LOCAL_PATCH_VALIDATED or FIXED_LIVE. The matrix records the source dependency and intended canonical action.

## 5. RI7-025 — Work link evidence

The archived Work HTML capture from 10 December 2026 contains both:
- href=/demos/industrial-demo/
- href=/demos/raj-industrial/

Evidence files:
- [Work capture — 10 December](../../Task15-Priority-Audit-20261210-115124/html/003-work_html.html)
- [Earlier Work capture — 7 December](../../Task15-Priority-Audit-20261207-160026/html/work_html.html)

Both archived captures show the same old link. This establishes that the link existed in those snapshots only. It does **not** establish that the current Work source still contains it.

The repository tree has no current editable work.html or current Work source tree. The live page could not be independently retrieved through the available read-only web source in this run. Accordingly:
- current-source link status: **NOT VERIFIED**;
- no link edit prepared;
- no redirect or merge proposed for /demos/industrial-demo/;
- Fooladin remains independent and self-canonical.

Once the current editable work.html is available, check whether the exact old href remains. Only if it is still present should a local-only href diff to /demos/raj-industrial/ be prepared and tested.

## 6. Other A2 dispositions retained

- RI7-016: Ashpazkhaneh and Khanehno remain separate projects; keep current self-canonical.
- RI7-038 and RI7-039: keep current self-canonicals; do not alter legacy redirects to /work.html.
- RI7-132: Volta remains self-canonical at https://rajtm.ir/demos/volta/; no move to demos.rajtm.ir.
- No out-of-scope requests to rajindustrial.ir or demos.rajtm.ir.
- No redirect, alias, robots, sitemap, content, language, or production setting changes.

## 7. Closure checklist

| Workstream | Result |
|---|---|
| Owner decision for 93 mappings | Complete; controlling owner decision recorded |
| 73-page Raj Industrial live canonical verification | PASS, 73/73 |
| 10 Same-host local patches and tests | Blocked on current editable source |
| RI7-025 current Work source inspection | Blocked on current editable source |
| Evidence reconciliation and matrix update | Updated 2026-12-14 |
| Production deployment / redirects | Not authorized; none performed |
| Issue completion comment | Not posted, per instruction |

**A2 status: NOT CLOSED — source-dependent local validation remains outstanding.**

To finish the remaining work, provide one ZIP from the current local working copy containing the complete current demos/ tree (or at minimum the ten target demo folders/files) and the current work.html. Include any shared canonical-generation/configuration source needed to trace the 73-page output. Exclude credentials and secrets. The package must be the current editable source, not another live HTML capture.

No issue comment was posted and no Issue/Project Board status was changed.
