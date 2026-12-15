# Task 15 — B2 Reconciliation
**Date:** 2026-12-15  
**Plan reference:** `planing/eslahi.md`, B2 / T-SEO-002 / T-SEO-003 / T-SEO-004  
**Overall status:** `ACCEPTED_WITH_LIMITATION`  
**Production / Search Console changes:** None  
**Issue comments / Board changes:** None

## 1. Executive result
B2's three outputs were reconciled using the existing sitemap, the 2026-12-10 53-target live page audit, the 2026-12-12 owner-downloaded sitemap, the 2026-12-15 B1 Blog Hub raw HTML capture, and the existing Work/Blog Hub internal-link inventory. No full crawl, new URL Inspection, sitemap submission, or production mutation was performed.

| Workstream | Result | Status |
|---|---|---|
| B2-a — Sitemap 53 URLs | 53 unique sitemap entries joined to 53 live-audit rows and 53 saved HTML captures; all 53 HTTP 200, zero redirects, one matching canonical; no explicit noindex signal observed | `ACCEPTED_WITH_LIMITATION` |
| B2-b — Blog Hub | Raw HTML and rendered DOM saved; 29 distinct article URLs / 58 article anchors; six visible cards initially; owner manually confirmed Next/Previous change page numbers and article sets | `ACCEPTED_WITH_LIMITATION` |
| B2-c — Six Case Studies | Six-page HTTP/robots/canonical/sitemap/title/meta/schema matrix prepared; all six linked from Work; historical per-URL GSC evidence located for 2/6 (Hamisa, Nova Pet), with four records not located in the reviewed repository | `ACCEPTED_WITH_LIMITATION` |

## 2. B2-a — Sitemap / 53 URL matrix

### Sitemap inventory
Source: [owner-downloaded sitemap.xml](../../../ALL-left-evidence/sitemap.xml), blob SHA `118f6e358a12fd7c13b2302b358147a1d5dbbd51`, captured/downloaded and committed 2026-12-12.
- XML root: `urlset`.
- `loc` count: **53**.
- Unique normalized URLs: **53**.
- Duplicate URLs: **0**.
- Host: all 53 use `https://rajtm.ir/`.
- Compared with the archived 50-URL pre-addition list: 50/50 retained, with exactly three approved Blog Hub additions (RI7-151 to RI7-153).
- The owner-provided Search Console sitemap record reported Status=Success, Last read=2026-12-10, Discovered pages=53. This is sitemap-level discovery, not proof that each URL is indexed.
- The 2026-12-15 B1 request log records a fresh `GET https://rajtm.ir/sitemap.xml` with HTTP 200 and 9,849 response bytes. The subsequent B2 validation also archived `Task15-B2-Full-Validation-20261215-143805/sitemap-depth-0-e9952d70.xml`; its parsed summary reports 53 loc entries, 53 unique and zero duplicates.

### Per-URL evidence join
The historical 2026-12-10 page audit is retained for its original page-level fields. Separately, the B2 live audit contains 53 rows and 53 matching saved HTML captures; the updated matrix joins by exact URL, not by assuming the 2026-12-10 row order.
- HTTP: 53/53 returned 200.
- Redirects: 53/53 returned zero redirects; final URL matched the requested URL.
- Canonical: 53/53 had exactly one canonical; all 53 values matched the requested URL.
- Meta robots: 44/53 explicitly declared `index, follow` (including one whitespace variant); nine had no meta robots tag.
- X-Robots-Tag: separately verified by owner-run HTTP header captures on 2026-12-15. All 53 final responses returned HTTP 200 with no X-Robots-Tag header (`ABSENT_IN_FINAL_RESPONSE`); zero request errors and zero redirects. See both XRobots capture folders linked below.
- No explicit `noindex` signal was observed in the reviewed meta/header fields.
- The captured `robots.txt` permits `/` and disallows only `/api/`, `/404.html`, `/blogmaker/posts.json`, and three `/demos/24frame/` resources. None of the 53 sitemap URLs falls under those disallowed paths.
- Nine absent meta robots tags are not classified as noindex. Sitemap membership and crawlability are not equivalent to confirmed Google indexation.

The full per-URL join is [B2-A-53-URL-MATRIX-2026-12-15.csv](B2-A-53-URL-MATRIX-2026-12-15.csv). Each row now points to its URL-keyed live-audit row and matching `html/url-NNN.html` capture. The live-audit CSV's blank X-Robots-Tag column is superseded for header status by the two later owner-run raw-header captures described in Section 7; those captures confirm absence in all 59 final responses.

### Historical 52-vs-53 parser discrepancy
The Dec 12 RAJ Intelligence audit reports 52 discovered/checked URLs but does not preserve the exact 52 URL identities or raw parser response. The 53-entry downloaded XML and owner-provided Search Console count agree. The one-URL difference remains an unresolved historical parser/reporting discrepancy, not a confirmed sitemap defect. No parser root cause is invented.

## 3. B2-b — Blog Hub
See [B2-b detailed reconciliation](B2-B-BLOG-HUB-RECONCILIATION-2026-12-15.md) and [29-article link manifest](B2-B-BLOG-HUB-LINK-MANIFEST-2026-12-15.csv).

The 2026-12-15 B1 capture provides a non-empty raw HTML file for `https://rajtm.ir/blog.html` (HTTP 200; response body 41,633 bytes). It contains 29 article cards, 29 distinct article URLs and 58 article anchors. The B2 browser DOM capture completed with `document.readyState=complete`, identified 29 candidate cards and six visible cards on the initial page. The owner subsequently manually confirmed that Next/Previous changes both the page number and displayed article set. The 18-article expectation in the plan is stale relative to the live capture. All 29 article destinations are present in the 53-URL sitemap.

The source implements six cards per page and calculates five pages (29 cards total: 6/6/6/6/5). The rendered DOM capture identifies 29 candidate article cards and six initially visible cards. The owner manually confirmed that Next/Previous changes both the page number and displayed article set. Automated click and boundary-state assertions remain pending; a separate read-only browser test script is being provided to the owner. No Production change was made.

## 4. B2-c — Six Case Studies
Source: 2026-12-10 owner-run `page-audit.csv`, `same-host-links.csv`, 2026-12-12 sitemap XML, and management's schema QA review in [Issue #15 comment 7589548402](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7589548402).

| Case Study | HTTP / Redirect | Canonical | Robots | Sitemap | Work inbound link | Schema observation |
|---|---|---|---|---|---|---|
| Rafting Parsi | 200 / 0 | 1 self | index, follow | YES | 1 | No JSON-LD detected |
| Raika | 200 / 0 | 1 self | index, follow | YES | 1 | No JSON-LD detected |
| Hamisa | 200 / 0 | 1 self | index, follow | YES | 1 | No JSON-LD detected |
| Nova Pet | 200 / 0 | 1 self | index, follow | YES | 1 | No JSON-LD detected |
| Takapo | 200 / 0 | 1 self | index, follow | YES | 1 | No JSON-LD detected |
| Pari Gold | 200 / 0 | 1 self | index, follow | YES | 1 | No JSON-LD detected |

Across the six pages:
- HTTP 200 and zero redirects: 6/6.
- Exactly one self-canonical: 6/6.
- Explicit `index, follow`: 6/6.
- Sitemap membership: 6/6.
- Each has an inbound anchor from `work.html`: 6/6; the Work source distinguishes three delivered projects (Rafting Parsi, Raika, Hamisa) from three concept showcases (Nova Pet, Takapo, Pari Gold).
- Title and meta description are present on all six.
- JSON-LD was not detected in the six captured Case Study HTML files; management's Dec 10 schema QA review also records no JSON-LD on all six. This is an observation, not an automatic defect.
- Historical per-URL Search Console records were located for Hamisa and Nova Pet in the Item 13 appendix (both `Submitted and indexed`; last crawl 2026-12-07 16:11:41 UTC and 2026-11-23 09:46:12 UTC respectively). No per-URL record was located in the reviewed repository evidence for Rafting Parsi, Raika, Takapo, or Pari Gold. The sitemap-level GSC Success/53-discovered record is not a substitute. No new URL Inspection or indexing request was made.

Full matrix: [B2-C-SIX-CASE-STUDY-MATRIX-2026-12-15.csv](B2-C-SIX-CASE-STUDY-MATRIX-2026-12-15.csv).

## 5. Evidence and limits
| Evidence | Provenance / date | Use |
|---|---|---|
| `ALL-left-evidence/sitemap.xml` | Owner-downloaded copy, 2026-12-12 | 53 loc, 53 unique, zero duplicates |
| `Task15-Priority-Audit.../page-audit.csv` | Owner-run capture, 2026-12-10 11:53 +03:30 | 53 HTTP/canonical/robots/title/meta rows |
| `Task15-Priority-Audit.../same-host-links.csv` | Same owner-run capture | Blog Hub article and six Work-to-Case-Study inbound links |
| `Task15-B1-Capture.../html/BLOG_HUB.html` | Owner-run capture, 2026-12-15 12:54 +03:30 | Raw HTML, 29 cards, article hrefs and pagination source |
| B1 `REQUEST-LOG.csv` | Owner-run capture, 2026-12-15 | Sitemap GET 200 / 9,849 bytes; body not archived |
| Management Issue comment 7589548402 | 2026-12-10 | Schema QA: no JSON-LD in six Case Study pages |

Limitations:
1. Browser automation captured the rendered DOM but did not complete automated click assertions; the owner manually confirmed that Next/Previous changes page numbers and article sets. No additional boundary-state assertions are claimed.
2. X-Robots-Tag was captured for both the six Case Studies and all 53 sitemap URLs. All 59 responses returned HTTP 200 without that response header; this is a confirmed absence in the captured final responses, not an unknown value. See `Task15-B2-XRobots-Capture-20261215-171455/` and `Task15-B2-XRobots-Capture-20261215-171532/`.
3. Historical per-URL GSC Inspection evidence is located for 2/6 Case Studies (Hamisa and Nova Pet); for Rafting Parsi, Raika, Takapo and Pari Gold it is `NOT_LOCATED_IN_REVIEWED_REPOSITORY_EVIDENCE`. This is a declared evidence limitation, not proof that Google never inspected those URLs. Existing records were reused; no new URL Inspection was run.
4. The 2026-12-10 page audit remains the provenance for historical Title/meta/robots fields; the B2 2026-12-15 live audit independently rechecked HTTP/canonical and saved HTML for all 53 sitemap URLs.
5. The 52-vs-53 RAJ Intelligence parser discrepancy remains historical and unidentified.

## 6. Final disposition
B2's three deliverables are prepared and reconciled with explicit provenance and limitations. The evidence addendum [B2-FINAL-EVIDENCE-RECONCILIATION-ADDENDUM-2026-12-15.md](B2-FINAL-EVIDENCE-RECONCILIATION-ADDENDUM-2026-12-15.md) records the final DOM/manual-pagination reconciliation, 59-response X-Robots-Tag captures, and per-URL historical GSC findings. The work is **`ACCEPTED_WITH_LIMITATION` / ready for management review**. The only remaining B2 evidence limitation is the four historical per-URL GSC records not located in the reviewed repository and the pending automated pagination click/boundary test; neither is represented as a successful test. No production changes, new URL Inspection, sitemap submission, Issue comment, Board transition, or Issue closure occurred.


## 7. Final owner-run X-Robots-Tag HTTP captures — 2026-12-15

Two owner-run, read-only PowerShell captures were reviewed in full (Summary, CSV and per-URL raw-header files):

| Capture | URLs | HTTP 200 | X-Robots-Tag present | Absent in final response | Unknown/errors | Redirects |
|---|---:|---:|---:|---:|---:|---:|
| Six Case Studies — 17:14:56 +03:30 | 6 | 6 | 0 | 6 | 0 | 0 |
| Full sitemap set — 17:15:37 +03:30 | 53 | 53 | 0 | 53 | 0 | 0 |
| **Combined observations** | **59** | **59** | **0** | **59** | **0** | **0** |

All requested URLs equal their final URLs. No request errors occurred. The CSVs report `ABSENT_IN_FINAL_RESPONSE` for every URL and leave the header value empty. This confirms that the X-Robots-Tag response header was absent from the final HTTP responses at capture time. It does **not** mean the pages are noindex: the existing HTML evidence independently records `index, follow` on all six Case Studies and no explicit noindex among the 53 sitemap pages. The absence of this optional HTTP header is not, by itself, an SEO defect.

Evidence:
- [Six Case Studies capture](Task15-B2-XRobots-Capture-20261215-171455/)
- [All 53 sitemap URLs capture](Task15-B2-XRobots-Capture-20261215-171532/)

## 8. Historical Google Search Console evidence — six Case Studies

The Item 13 Search Indexation Verification appendix was searched by exact URL. It contains two matching per-URL historical records:

| Case Study | Stored GSC state | Last crawl (UTC) | Evidence |
|---|---|---|---|
| Hamisa | Submitted and indexed | 2026-12-07 16:11:41 | Item 13 appendix |
| Nova Pet | Submitted and indexed | 2026-11-23 09:46:12 | Item 13 appendix |
| Rafting Parsi | Not located | — | No matching per-URL record in reviewed repository evidence |
| Raika | Not located | — | No matching per-URL record in reviewed repository evidence |
| Takapo | Not located | — | No matching per-URL record in reviewed repository evidence |
| Pari Gold | Not located | — | No matching per-URL record in reviewed repository evidence |

The Item 13 appendix is historical stored URL Inspection evidence. The last-crawl timestamp is not the inspection execution timestamp. Activity 6's ten follow-up calls on 2026-12-12 returned stored results but did not produce newer lastCrawlTime values; they are not described as new crawls. No new URL Inspection, Live Test, indexing request or Search Console mutation was performed for B2.

**GSC evidence coverage: 2/6 found in repository; 4/6 not located.** The four missing records remain an evidence limitation, not proof that Google has never inspected those URLs.
