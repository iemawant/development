# B2 — Final evidence reconciliation addendum
**Date:** 2026-12-15  
**Plan:** `raj-tasks/task-15/planing/eslahi.md`, B2 / T-SEO-002 / T-SEO-003 / T-SEO-004  
**Disposition:** `ACCEPTED_WITH_LIMITATION`  
**Scope:** Documentation and evidence reconciliation only. No Production, Search Console, issue-comment, or board changes.

## 1. Sitemap evidence join completed
The 53-row matrix now includes:
- the corresponding row in `Task15-B2-Full-Validation-20261215-143805/B2-A-live-url-audit.csv`;
- the matching saved HTML response under `Task15-B2-Full-Validation-20261215-143805/html/url-NNN.html`;
- a URL-keyed join, not an assumed row-order join against the older 2026-12-10 matrix.

All 53 sitemap URLs map to one live-audit row and one HTML capture. The live audit records HTTP 200, no redirect, exactly one matching canonical, and no explicit noindex for all 53 URLs. The 2026-12-15 XML file is archived as `sitemap-depth-0-e9952d70.xml`; the summary reports 53 loc entries, 53 unique, zero duplicates. The separate 2026-12-10 page audit remains the provenance for the historical title/meta/robots fields in the original matrix.

The live-audit `XRobotsTag` field is blank for all 53 rows because that initial audit did not collect the response header. This field is superseded by the dedicated raw-header capture in Section 6, which confirms `ABSENT_IN_FINAL_RESPONSE` for all 53 sitemap responses.

## 2. Blog Hub raw/DOM reconciliation
Evidence:
- Raw response: `Task15-B2-Full-Validation-20261215-143805/html/BLOG_HUB_LIVE_RAW.html` (HTTP 200; 41,633 bytes).
- Rendered DOM: `Task15-B2-Full-Validation-20261215-143805/browser/B2-B-real-browser-results.json`.
- Earlier B1 extraction: `Task15-B1-Capture-20261215-125413/extraction/BLOG_HUB-extraction.json`.

Reconciled results:
- Raw HTML contains 29 article cards, 29 distinct article destinations, and 58 title/CTA article anchors.
- Rendered DOM capture completed with `document.readyState=complete`; it identified 29 candidate article cards and six visible cards on the initial page.
- DOM contains navigation/footer and other non-article links as well; those are excluded from the article manifest. The article-specific count remains 29, not the broader page-wide anchor count.
- The 29 article destinations are present in the 53-URL sitemap.
- Pagination source computes `ceil(29 / 6) = 5` pages.

### Owner-performed manual pagination test
After the browser automation attempt, the site owner manually tested the live Blog Hub and confirmed:
- page numbers change when using Next/Previous;
- the displayed articles change with the selected page.

This is recorded as **OWNER_MANUAL_TEST = PASS**. The report does not claim that the failed automation harness performed the click sequence, nor does it claim separate boundary-state assertions that were not reported. The five-page total is the source-calculated expectation.

The 18-article count in the plan is stale against the captured live page; the observed 29 articles are retained without changing site content.

## 3. Six Case Study matrix — X-Robots-Tag provenance
The original six-page audit did not contain X-Robots-Tag response-header evidence. This gap was closed by two owner-run HTTP captures on 2026-12-15, covering all six Case Studies and all 53 sitemap URLs. All 59 final responses returned HTTP 200, no redirects and no request errors; all 59 reported `ABSENT_IN_FINAL_RESPONSE` for X-Robots-Tag. The CSVs and raw-header files are preserved in the two capture directories linked below.

The following remain evidenced for all six pages: HTTP 200, zero redirects, one self-canonical, Sitemap membership, explicit `index, follow`, Title, Meta Description, and an inbound link from Work. JSON-LD was not detected in the captured HTML. Historical per-URL GSC records were found for Hamisa (Submitted and indexed; last crawl 2026-12-07 16:11:41 UTC) and Nova Pet (Submitted and indexed; last crawl 2026-11-23 09:46:12 UTC). No matching record was located for Rafting Parsi, Raika, Takapo or Pari Gold in the reviewed repository evidence. The last-crawl time is not the Inspection execution date. No new URL Inspection or indexing request was made.

## 4. Plan-method deviations and limitations
- B2-a performed a fresh 53-URL live audit even though the plan preferred targeted rechecks only for stale or missing evidence. This was an additional verification, not a production change; it is disclosed as a method deviation.
- At the time of the initial reconciliation, X-Robots-Tag had not been captured. This gap was closed by the dedicated captures documented in Section 6; the final response-header result is confirmed absent for 59/59 URLs.
- Per-URL Search Console Inspection evidence for the six Case Studies remains unavailable in the reviewed evidence.
- The historical 52/53 parser discrepancy remains unresolved; no root cause is inferred.
- Automated pagination click and boundary-state assertions have not yet been executed; owner manual verification remains recorded separately as PASS.
- No complete internal-link graph or 138-destination ledger was regenerated.

## 5. Final disposition
B2-a's 53-URL live audit and XML evidence are complete. B2-b has raw HTML, rendered DOM evidence, a 29-article manifest, and an owner-confirmed manual pagination result. B2-c has a six-page technical matrix with explicit provenance limitations.

**Final status: `ACCEPTED_WITH_LIMITATION`.** Remaining limits are the four historical per-URL GSC records not located in the reviewed repository and the automated pagination click/boundary test still awaiting owner execution. The 52/53 parser discrepancy is retained as a historical reporting limitation under the execution plan. No Issue comment, Board transition, Issue closure, Production edit, Search Console mutation, or new URL Inspection was performed.


## 6. X-Robots-Tag response-header capture — completed

Owner-run capture folders:
- `Task15-B2-XRobots-Capture-20261215-171455/`: six Case Study URLs.
- `Task15-B2-XRobots-Capture-20261215-171532/`: all 53 sitemap URLs.

Both folders were reviewed across Summary, CSV and individual raw-header files. Results:
- Case Studies: 6/6 HTTP 200; 6/6 no redirect; 6/6 `ABSENT_IN_FINAL_RESPONSE`; 0 errors.
- Sitemap URLs: 53/53 HTTP 200; 53/53 no redirect; 53/53 `ABSENT_IN_FINAL_RESPONSE`; 0 errors.
- Combined: 59/59 final HTTP responses have no X-Robots-Tag header.

This is a confirmed header absence at the capture time, not an indexability failure. Existing HTML evidence records explicit `index, follow` on the six Case Studies; absence of X-Robots-Tag alone does not imply noindex.

## 7. Historical GSC evidence coverage — 2/6

Exact URL lookup in `ITEM13-SEARCH-INDEXATION-VERIFICATION-2026-12-12.md` found:
- Hamisa: `Submitted and indexed`; last crawl 2026-12-07 16:11:41 UTC.
- Nova Pet: `Submitted and indexed`; last crawl 2026-11-23 09:46:12 UTC.

No matching per-URL record was located for Rafting Parsi, Raika, Takapo or Pari Gold in the reviewed repository evidence. This means not located in this evidence set, not proof that Google never inspected them. No new URL Inspection, Live Test, indexing request or Search Console mutation was performed.


## 8. Reconciliation of historical limitations and remaining test

- **X-Robots-Tag:** The earlier statements in this addendum describing the header as unknown are superseded by Section 6. The dedicated captures establish `ABSENT_IN_FINAL_RESPONSE` for all 59 URLs (six Case Studies plus 53 sitemap URLs).
- **GSC:** Historical per-URL evidence is located for 2/6 Case Studies only. The other four (Rafting Parsi, Raika, Takapo and Pari Gold) are explicitly classified as `NOT_LOCATED_IN_REVIEWED_REPOSITORY_EVIDENCE`. This remains a limitation; no new inspection or live test will be run to fill it.
- **Pagination:** Owner manual verification remains PASS. Automated click and boundary-state assertions are still pending execution of the separate owner-run script; no automated PASS is claimed in this addendum.
- **52/53 parser discrepancy:** Retained as an unresolved historical reporting/parser discrepancy, as directed by the execution plan. The current XML and Search Console sitemap record both support 53 discovered URLs; no current sitemap defect is established.
