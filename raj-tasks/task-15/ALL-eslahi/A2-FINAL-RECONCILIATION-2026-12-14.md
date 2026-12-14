# Task 15 — A2 Final Evidence Reconciliation (2026-12-14)

**Issue:** [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**Execution plan:** [planing/eslahi.md](../../planing/eslahi.md)  
**Decision matrix:** [A2-CANONICAL-DECISION-MATRIX.csv](./A2-CANONICAL-DECISION-MATRIX.csv)  
**Controlling owner instruction:** [Issue comment 7671296899](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7671296899)

## 1. Executive result

A2 has a verified live result for the 73-page Raj Industrial cluster, but **A2 is not fully closed**. The remaining source-dependent work cannot be truthfully marked complete because the current editable project source and current editable Work page are not present in the repository snapshot.

- Raj Industrial 73-page live canonical verification: **PASS (73/73)**.
- Ten Same-host candidates: owner-reported hosting edits are documented; the 12:12:28 capture predates the latest supplied snippets, so a final live recapture remains required.
- RI7-025 current Work-source link check: **COMPLETE for current editable source** — the 11:43 source inventory reports the current Work link to `/demos/raj-industrial/` and does not list `/demos/industrial-demo/`.
- Final evidence reconciliation: documented in this report and matrix.
- Production changes by this assistant: **0**. The user reports manually editing hosting files; these are classified as `OWNER_REPORTED` and were not performed or independently authorized by this run.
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

## 4. Ten Same-host canonical-only candidates — owner-reported hosting changes; final recapture pending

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

The 2026-12-14 source inventory now includes all ten target demo folders and the current `work.html`. The user supplied current snippets for Ambra Shop, Arka Phone, Banafsheh and Voltage, and reports manually applying the ten changes on hosting. These changes are recorded as `OWNER_REPORTED`, not as assistant-executed or independently validated production changes. The controlling owner instruction authorized local-only preparation/testing; no production action was performed by this assistant.

For the ten candidates:
- current source inventory: completed for the ten folders and `work.html`; detailed source snippets reviewed for four pages;
- assistant-created local diff/patch: not created;
- final post-latest-change live capture: pending;
- canonical count/exact-value test after latest changes: pending;
- semantic Schema.org type validation: pending, with known Arka type correction required;
- non-regression and rollback artifacts: not created by this assistant.

No candidate is marked `LOCAL_PATCH_VALIDATED`. The matrix now records the owner-reported hosting changes and the need for a final recapture.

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
| 10 Same-host changes and final tests | Owner-reported hosting changes; final live recapture pending |
| RI7-025 current Work source inspection | Complete; old href absent from supplied current source inventory |
| Evidence reconciliation and matrix update | Updated 2026-12-14 |
| Production deployment / redirects | Not authorized; none performed |
| Issue completion comment | Not posted, per instruction |

**A2 status: NOT CLOSED — source-dependent local validation remains outstanding.**

To finish the remaining work, provide one ZIP from the current local working copy containing the complete current demos/ tree (or at minimum the ten target demo folders/files) and the current work.html. Include any shared canonical-generation/configuration source needed to trace the 73-page output. Exclude credentials and secrets. The package must be the current editable source, not another live HTML capture.

No issue comment was posted and no Issue/Project Board status was changed.

## 8. Superseding same-host and Work-source update — 2026-12-14

This section supersedes the earlier "source missing" status for the ten Same-host targets and the current Work-source check. Full details: [A2 Same-host change record and remaining verification](./A2-SAME-HOST-OWNER-REPORTED-CHANGES-2026-12-14.md).

### Ten Same-host targets

The user supplied the current source excerpt for Ambra Shop, Arka Phone, Banafsheh and Voltage, and reported updating all ten target pages on hosting. The changes are classified as `OWNER_REPORTED`; the 12:12:28 live capture is earlier than the latest supplied edits and is not final post-change proof.

- The 12:12:28 capture verified 10/10 HTTP 200 and 10/10 no-redirect/final-URL match.
- Its canonical score was 9/10; the CSV's `System.Object[]` values are not reliable literal evidence.
- The previous aggregate OG score of 2/10 is not an A2 failure count: missing `og:url` is explicitly out of scope per the user's instruction. Validate only tags that already exist; do not add missing tags.
- The supplied Ambra source currently has a malformed canonical (`https://rajtm.ir/demos//shop.html`). Correct it to `https://rajtm.ir/demos/ambra/shop.html` before recapture.
- The supplied Arka Phone JSON-LD uses unrecognized Schema.org type `arka-phonePhoneStore`; replace it with the valid, semantically appropriate `MobilePhoneStore` type before recapture.
- Banafsheh's replacement JSON-LD no longer contains the old `banfseh-cafe` alias in the supplied excerpt.
- Voltage's supplied canonical and OG URL are both the correct slash-terminated self URL.
- Final read-only live recapture of all ten URLs remains outstanding.

### RI7-025 current Work-source check

The current editable source inventory at `A14-DEC/Task15-A2-Source-Inventory-20261214-114340/` contains `work.html` (72,383 bytes). `WORK-PAGE-REPORT.txt` shows the current Raj Industrial href at line 1151 as `/demos/raj-industrial/`; the report contains no current `/demos/industrial-demo/` href. Thus the current editable-source link-presence check is complete: the old href is absent in the supplied current Work source. The separate 404 lifecycle of `/demos/industrial-demo/` remains unresolved and does not authorize a redirect or merge.

### Updated A2 status

- 73 Raj Industrial pages: live verification PASS, 73/73.
- 10 Same-host changes: owner-reported; final live recapture and the two corrections above remain.
- RI7-025 current Work source: checked; old href absent.
- RI7-132: keep Volta self-canonical at rajtm.ir.
- Missing `og:url`: out of scope; no action.
- No issue comment or Project Board status change.
## 9. Final live recapture independently reviewed — 2026-12-14 12:53

The capture at `A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/` has been reviewed using both its CSV/summary and all ten raw HTML files. The generated PowerShell summary reports REVIEW REQUIRED, but its detailed errors are script-side array/parameter-binding defects and conflict with the captured HTML.

Independent raw-HTML review confirms:
- HTTP 200: 10/10.
- Requested URL equals final URL: 10/10.
- Exactly one exact expected self-canonical: 10/10.
- Existing `og:url`: 5/5 present tags exactly match the expected self URL.
- `og:url` absent: 5 pages (Banafsheh, Elora Beauty, Rahgozar, Shekofeh, Shoko); explicitly out of scope and not failures.
- One JSON-LD block per page; independent JSON parsing succeeds: 10/10.
- Arka Phone JSON-LD contains `@type: MobilePhoneStore`; the previous invalid type is absent.
- Targeted legacy alias scan: 10/10 PASS, within the script's limited alias list.

The PowerShell report incorrectly counts absent OG tags as one empty tag, and its JSON parsing throws `System.Object[]` parameter conversion errors on every page. It also marks Arka's schema check failed despite the raw HTML showing `MobilePhoneStore`. Therefore do not quote the script's 0/10 overall result as a site failure. Full independent findings: [A2 Final Live Recapture Review](./A2-FINAL-LIVE-RECAPTURE-2026-12-14.md).

**Updated ten-page status: PASS by independent review of raw captured HTML.** The script requires repair before reuse. This does not itself close all A2 matrix rows; the full 93-row matrix still needs final reconciliation. No Issue comment or Board change.


## 10. Full 93-row matrix review after final recapture — 2026-12-14

The 93-row matrix was re-read after updating the ten Same-host findings. It now records all ten recaptured candidates as `FINAL_LIVE_RECAPTURE_PASS_INDEPENDENT_RAW_HTML_2026-12-14`. RI7-025's stale next-action text was corrected: the current Work source inventory contains `/demos/raj-industrial/` and no `/demos/industrial-demo/` href; the separate 404 lifecycle remains separate.

**Do not mark all of A2 closed yet.** The matrix still has 73 Raj Industrial rows whose implementation status explicitly includes `SOURCE_REVIEW_PENDING`. Their 73-page live canonical verification is PASS, but the matrix's next-action field still calls for current editable-source review of OG, hreflang, JSON-LD, sitemap and internal links. That remaining source-level review must either be completed or explicitly excluded/waived by the task owner before A2 can be declared fully closed. The matrix also retains eight `NO_PATCH_REQUIRED` rows and one Volta `KEEP_SELF_CANONICAL` row, which are decisions rather than outstanding production patches.

Current split:
- 73-page live canonical verification: PASS; source-level metadata/internal-link review still pending in matrix.
- 10 Same-host final live checks: PASS by independent raw HTML review.
- RI7-025 current Work href check: complete; old href absent.
- RI7-132 Volta: keep self-canonical on rajtm.ir.
- No production changes, Issue comment, or Board transition performed.


## 9. Superseding 73-page live HTML audit — 2026-12-14, 13:11 (+03:30)

A further owner-run read-only live capture was supplied and independently reviewed: `A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/`. This supplements, but does not replace, the 11:08 canonical-only capture.

**Verified in the 13:11 package:**
- 73/73 approved URLs returned HTTP 200; all 73 final URLs equal the requested URLs.
- 73/73 have exactly one canonical equal to that page's exact URL.
- 219 hreflang entries: exactly one each for `fa`, `en`, and `x-default` on every page. A separate mapping reconciliation found 0 deviations from the expected Persian/English counterpart mapping.
- 73/73 matching `og:url`; 73/73 have one `og:image`.
- 203/203 JSON-LD blocks parse as valid JSON (syntax only).
- 0 occurrences of `rajindustrial.ir` and `demos.rajtm.ir` in the captured HTML bodies.
- 73 raw HTML files and a SHA-256 manifest are present.

Detailed report: [A2-73-PAGE-LIVE-HTML-AUDIT-2026-12-14.md](./A2-73-PAGE-LIVE-HTML-AUDIT-2026-12-14.md).

**Coverage boundary:** this script did not test internal links, sitemap membership/consistency, robots/indexability, Schema.org semantic validity, OG title/description, linked assets, or browser-rendered DOM/runtime behavior. Those checks remain NOT TESTED by this package and must not be inferred as PASS. The package is a live raw-HTML-response audit, not a complete inspection of the editable source/templates.

**A2 status:** 73-page live HTML metadata verification is PASS for the checks listed above. This does not close all A2 work. Separate Same-host/RI7-025 records and any remaining source/local validation requirements continue to govern closure. No Issue comment was posted and no Board status was changed.


## A2 final 93-row reconciliation — 2026-12-14

The full 93-row matrix has been reconciled. Detailed roll-up: [A2-93-ROW-FINAL-EVIDENCE-RECONCILIATION-2026-12-14.md](./A2-93-ROW-FINAL-EVIDENCE-RECONCILIATION-2026-12-14.md).

Disposition: 73 Raj Industrial rows have PASS for the 13:11 live raw-HTML metadata checks, but current editable-source/template, local before/after/rollback, sitemap and internal-link validation remains NOT TESTED/BLOCKED because the repository/source inventory does not contain the 73-page editable source/generator. Ten Same-host candidates have final live recapture PASS by independent raw HTML review; the 11:43 source inventory predates reported host edits, so a complete post-change editable diff/rollback is not claimed. Eight rows remain NO_PATCH_REQUIRED; RI7-025 current Work href check is complete (new href present, old href absent; old 404 lifecycle separate); RI7-132 remains self-canonical on rajtm.ir.

**A2 status: evidence/decision reconciliation COMPLETE (93/93); overall technical closure PARTIAL / SOURCE-DEPENDENT.** No Issue comment, Board transition, or production action.
