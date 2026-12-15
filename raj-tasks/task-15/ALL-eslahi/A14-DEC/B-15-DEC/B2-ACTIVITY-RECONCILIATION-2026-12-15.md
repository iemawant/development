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
| B2-a — Sitemap 53 URLs | 53 unique sitemap entries joined to 53 page-audit rows; all 53 HTTP 200, zero redirects, one canonical; no explicit noindex signal observed | `ACCEPTED_WITH_LIMITATION` |
| B2-b — Blog Hub | Raw HTML saved; 29 distinct article URLs / 58 anchors; source-level pagination reviewed; browser DOM not captured | `ACCEPTED_WITH_LIMITATION` |
| B2-c — Six Case Studies | Six-page HTTP/robots/canonical/sitemap/title/meta/schema matrix prepared; all six linked from Work; per-URL GSC Inspection evidence not located | `ACCEPTED_WITH_LIMITATION` |

## 2. B2-a — Sitemap / 53 URL matrix

### Sitemap inventory
Source: [owner-downloaded sitemap.xml](../../ALL-left-evidence/sitemap.xml), blob SHA `118f6e358a12fd7c13b2302b358147a1d5dbbd51`, captured/downloaded and committed 2026-12-12.
- XML root: `urlset`.
- `loc` count: **53**.
- Unique normalized URLs: **53**.
- Duplicate URLs: **0**.
- Host: all 53 use `https://rajtm.ir/`.
- Compared with the archived 50-URL pre-addition list: 50/50 retained, with exactly three approved Blog Hub additions (RI7-151 to RI7-153).
- The owner-provided Search Console sitemap record reported Status=Success, Last read=2026-12-10, Discovered pages=53. This is sitemap-level discovery, not proof that each URL is indexed.
- The 2026-12-15 B1 request log records a fresh `GET https://rajtm.ir/sitemap.xml` with HTTP 200 and 9,849 response bytes. The raw XML body was not retained in the B1 capture folder, so the 12/15 body was not independently parsed and its exact loc count is not claimed.

### Per-URL evidence join
The 53 sitemap URLs were joined to all 53 rows in the owner-run 2026-12-10 `page-audit.csv`; there were zero missing and zero extra rows.
- HTTP: 53/53 returned 200.
- Redirects: 53/53 returned zero redirects; final URL matched the requested URL.
- Canonical: 53/53 had exactly one canonical; all 53 values matched the requested URL.
- Meta robots: 44/53 explicitly declared `index, follow` (including one whitespace variant); nine had no meta robots tag.
- X-Robots-Tag: no value was recorded for any of the 53 rows.
- No explicit `noindex` signal was observed in the reviewed meta/header fields.
- The captured `robots.txt` permits `/` and disallows only `/api/`, `/404.html`, `/blogmaker/posts.json`, and three `/demos/24frame/` resources. None of the 53 sitemap URLs falls under those disallowed paths.
- Nine absent meta robots tags are not classified as noindex. Sitemap membership and crawlability are not equivalent to confirmed Google indexation.

The full per-URL join is [B2-A-53-URL-MATRIX-2026-12-15.csv](B2-A-53-URL-MATRIX-2026-12-15.csv).

### Historical 52-vs-53 parser discrepancy
The Dec 12 RAJ Intelligence audit reports 52 discovered/checked URLs but does not preserve the exact 52 URL identities or raw parser response. The 53-entry downloaded XML and owner-provided Search Console count agree. The one-URL difference remains an unresolved historical parser/reporting discrepancy, not a confirmed sitemap defect. No parser root cause is invented.

## 3. B2-b — Blog Hub
See [B2-b detailed reconciliation](B2-B-BLOG-HUB-RECONCILIATION-2026-12-15.md) and [29-article link manifest](B2-B-BLOG-HUB-LINK-MANIFEST-2026-12-15.csv).

The 2026-12-15 B1 capture provides a non-empty raw HTML file for `https://rajtm.ir/blog.html` (HTTP 200; response body 41,633 bytes). It contains 29 article cards, 29 distinct article URLs and 58 article anchors. The 18-article expectation in the plan is stale relative to this capture. All 29 article destinations are present in the 53-URL sitemap and have at least one inbound link from Blog Hub.

The source implements six cards per page and calculates five pages. However, the browser-rendered DOM and actual page-turn interactions were not captured. The markup also contains stale inline `onclick` references to an undefined `goToPage` and an IIFE-scoped `currentPage`; separate event listeners are present. This is a confirmed source-level reference defect, while its runtime effect remains untested. A local-only cleanup is recommended; no production edit was made.

## 4. B2-c — Six Case Studies
Source: 2026-12-10 owner-run `page-audit.csv`, `same-host-links.csv`, 2026-12-12 sitemap XML, and management's schema QA review in [Issue #15 comment 7589548402](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7589548402).

| Case Study | HTTP / Redirect | Canonical | Robots | Sitemap | Work inbound link | Schema observation |
|---|---|---|---|---|---|---|
| مطالعه موردی رفتینگ پارسی؛ بازطراحی و توسعه وب‌سایت گردشگری | 200 / 0 | 1 self | index, follow | YES | 1 | NO_JSONLD_DETECTED |
| طراحی منوی دیجیتال کافه رایکا؛ تجربه اجرایی راژ | 200 / 0 | 1 self | index, follow | YES | 1 | NO_JSONLD_DETECTED |
| مطالعه موردی رستوران باغ همیسا؛ طراحی هویت بصری و توسعه وب‌سایت چندبخشی | 200 / 0 | 1 self | index, follow | YES | 1 | NO_JSONLD_DETECTED |
| نمونه طراحی سایت پت‌شاپ و خدمات حیوانات خانگی | نوا پت – راژ | 200 / 0 | 1 self | index, follow | YES | 1 | NO_JSONLD_DETECTED |
| Takapo؛ طراحی مفهومی یک تجربه فروشگاهی تعاملی برای پوشاک ورزشی | 200 / 0 | 1 self | index, follow | YES | 1 | NO_JSONLD_DETECTED |
| پروژه مفهومی Pari Gold؛ طراحی فروشگاه دیجیتال طلا و جواهر | 200 / 0 | 1 self | index, follow | YES | 1 | NO_JSONLD_DETECTED |

Across the six pages:
- HTTP 200 and zero redirects: 6/6.
- Exactly one self-canonical: 6/6.
- Explicit `index, follow`: 6/6.
- Sitemap membership: 6/6.
- Each has an inbound anchor from `work.html`: 6/6; the Work source distinguishes three delivered projects (Rafting Parsi, Raika, Hamisa) from three concept showcases (Nova Pet, Takapo, Pari Gold).
- Title and meta description are present on all six.
- JSON-LD was not detected in the six captured Case Study HTML files; management's Dec 10 schema QA review also records no JSON-LD on all six. This is an observation, not an automatic defect.
- No per-URL Search Console URL Inspection record, date, or inspection type was located in the reviewed evidence. The sitemap-level GSC Success/53-discovered record is not a substitute. No new URL Inspection or indexing request was made.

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
1. Browser-rendered Blog Hub DOM and real pagination click behavior remain `NOT_TESTED`.
2. Latest 2026-12-15 sitemap response body was not archived; 53-entry parsing is grounded in the 2026-12-12 downloaded XML, not a parse of the 12/15 response.
3. Per-URL GSC Inspection evidence for the six Case Studies was not located. Existing 154 URL Inspection records were not re-run.
4. Page-level HTTP/canonical/robots evidence is from 2026-12-10; it is joined to the 2026-12-12 sitemap inventory. No claim is made that these are new 2026-12-15 per-page checks.
5. The 52-vs-53 RAJ Intelligence parser discrepancy remains historical and unidentified.

## 6. Final disposition
B2's three deliverables are prepared and reconciled with explicit provenance and limitations. The work is **`ACCEPTED_WITH_LIMITATION` / ready for management review**, not a claim that every optional browser or Search Console test was completed. No production changes, new URL Inspection, sitemap submission, Issue comment, Board transition, or Issue closure occurred.
