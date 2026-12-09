# Task 15 — Sitemap, indexability, internal-link and depth reconciliation

**Review date:** 2026-12-09  
**Evidence snapshot:** owner-run capture dated 2026-12-07 (folder: Task15-Priority-Audit-20261207-160026); raw HTML, response headers, page-audit.csv, sitemap.xml, robots.txt and same-host-links.csv are committed in the evidence folder.  
**Method:** read-only analysis of the committed capture and existing 2026-12-09 Q-page evidence. This is not a new live crawl.

## 1. Sitemap XML integrity and coverage

The captured sitemap response:
- HTTP 200; Content-Type application/xml.
- Last-Modified: Thu, 26 Nov 2026 15:28:26 GMT.
- 32 loc entries; 32 unique URLs; no duplicate loc entries.
- The 32 URLs in page-audit.csv match the 32 sitemap loc URLs exactly (no audit-only URL and no sitemap-only URL in this capture).
- All 32 audited URLs returned HTTP 200 and zero redirects.

This establishes internal consistency for the 2026-12-07 sitemap snapshot. It does not prove that the sitemap is current or complete for all pages linked by the site.

## 2. Robots and indexability signals in the captured 32 URLs

The captured robots.txt response returned HTTP 200, Content-Type text/plain, with:
- Allow: /
- Disallow: /api/
- Disallow: /404.html
- Disallow: /blogmaker/posts.json
- Disallow: /demos/24frame/robots.txt
- Disallow: /demos/24frame/sitemap.xml
- Disallow: /demos/24frame/README.md
- Sitemap: https://rajtm.ir/sitemap.xml

Across the 32 audited HTML responses:
- 23 explicitly declare meta robots index, follow (or equivalent comma spacing).
- 9 have no meta robots tag.
- No noindex directive was observed in the 32 captured pages.
- No X-Robots-Tag response header was observed in the 32 captured page headers.

An absent meta robots tag is not itself a noindex directive. These observations describe only the captured HTML/headers; they do not prove Google or Bing indexation, crawler access from every user agent, or Search Console coverage.

## 3. Six featured Case Studies — T-SEO-001 / T-SEO-015

All six case-study pages are present in the captured sitemap and have the following owner-run capture results:

| Case Study | HTTP | Redirects | Canonical | Meta robots | H1 | In sitemap | Inlinks in captured graph | Source page(s) | Depth from Home |
|---|---:|---:|---|---|---:|---|---:|---|---:|
| Rafting Parsi | 200 | 0 | One self-canonical | index, follow | 1 | Yes | 1 | Work | 2 |
| Raika | 200 | 0 | One self-canonical | index, follow | 1 | Yes | 1 | Work | 2 |
| Hamisa | 200 | 0 | One self-canonical | index, follow | 1 | Yes | 1 | Work | 2 |
| Nova Pet | 200 | 0 | One self-canonical | index, follow | 1 | Yes | 2 | Work; Nova Pet demo | 2 |
| Takapo | 200 | 0 | One self-canonical | index, follow | 1 | Yes | 1 | Work | 2 |
| Pari Gold | 200 | 0 | One self-canonical | index, follow | 1 | Yes | 1 | Work | 2 |

The six URLs were reconciled against actual Work-page links, not guessed from demo names. The current evidence supports HTTP/canonical/robots/sitemap and raw-HTML inlink/depth checks. Search Console URL Inspection was not available in the evidence and no search-engine indexation claim is made.

## 4. Internal-link graph and orphan/depth analysis — T-SEO-003 / T-SEO-004

The committed same-host link inventory contains:
- 764 same-host anchor rows;
- 29 distinct source pages;
- 106 distinct normalized internal target URLs;
- 32 targets within the 32-URL sitemap/audit set;
- 74 distinct targets outside that set.

A breadth-first traversal of raw-HTML same-host anchors, restricted to the 32 audited sitemap pages, found:
- 32/32 pages reachable from the Home page;
- zero pages with zero inbound links in that captured graph;
- depth distribution: Home depth 0 (1 page), depth 1 (9 pages), depth 2 (22 pages).

This is a bounded graph result, not a whole-site orphan audit. It excludes URLs outside the 32-page capture, does not model every JavaScript-generated link or search-engine rendering behavior, and does not test the HTTP status of every one of the 106 distinct internal link targets. A cross-reference against the 2026-12-03 27-URL follow-up capture finds 18 of these 74 targets in that earlier bundle; all 27 URLs in that bundle returned HTTP 200/zero redirects at capture time. The remaining 56 out-of-sitemap targets do not overlap that particular bundle; other prior evidence must still be cross-referenced before calling any target untested. The 74 out-of-sitemap targets must not be labelled broken solely because they are absent from sitemap.

## 5. Newly identified sitemap-coverage candidates

The same-host link inventory from Blog Hub includes links to three published article URLs that are absent from the 32-entry sitemap snapshot:

| URL | Blog Hub links | Repository source canonical | Robots in repository source | Status |
|---|---:|---|---|---|
| /blog/hazine-tarahi-site.html | 2 | Self-canonical | index, follow | Sitemap omission candidate |
| /blog/menu-online-ya-site-cafe.html | 2 | Self-canonical | index, follow | Sitemap omission candidate |
| /blog/sabt-kasbokar-google-map-neshan-balad.html | 2 | Self-canonical | index, follow | Sitemap omission candidate |

The corresponding article files in the repository's Blog Hub/new directory each contain one self-canonical, index/follow, one H1 and one syntactically valid BlogPosting JSON-LD script. The earlier owner-run 27-URL capture from 2026-12-03 recorded HTTP 200/zero redirects for all three articles, but it also recorded two H1 elements per article before the later structural update. The current repository files now contain one H1, and the owner previously reported local QA and Production deployment of the updated files. A fresh live HTML capture after that update is not present. The 2026-12-07 Blog Hub capture links to each article twice. The sitemap response's Last-Modified date is 26 November 2026, earlier than the reported article updates.

These are **candidate sitemap omissions**, not yet a final claim about the current live sitemap: the 2026-12-07 capture is the latest committed sitemap snapshot found in this review, and a fresh current sitemap capture has not succeeded. Findings RI7-151 through RI7-153 were added as pending current revalidation. No sitemap or Production file was changed.

Other out-of-sitemap destinations include privacy.html, Lumea products.html, Tala Javaher shop.html, Pari Gold stones.html, additional Blog Hub articles and demo routes linked from Work. Their exclusion may be intentional (for example, demo or noindex policy); each requires URL/robots/intent validation before classification.

## 6. Canonical and heading observations in the 32-page snapshot

- All 32 captured pages have exactly one H1.
- Four pages have two identical self-canonical tags in this pre-change snapshot: Services, Cafe-Restaurant, Packages and Contact. The owner-provided 2026-12-07 post-deployment report subsequently records one exact self-canonical for each (and also verifies Mafia); do not patch them again absent regression.
- The pre-change Mafia capture points to the old /demos/noir-mafia/ canonical. The same owner-provided post-deployment report records the corrected /demos/mafia/ self-canonical.
- These before/after states must remain separated; the 2026-12-07 page-audit.csv is pre-change evidence.

## 7. Findings and next execution

Completed from existing evidence:
- T-SEO-001 / T-SEO-015: six Case Studies reconciled for HTTP, redirect, canonical, robots, sitemap, inlinks and bounded depth.
- T-SEO-002: XML integrity and exact 32-URL snapshot-to-audit reconciliation completed; three Blog Hub article sitemap omissions identified as pending current revalidation.
- T-SEO-003 / T-SEO-004: bounded raw-HTML graph for 32 sitemap pages completed; no orphan within that bounded graph; 74 out-of-sitemap internal targets remain outside the checked set.

Still open:
1. Re-capture the current live sitemap and robots files, then revalidate the three article omissions. If still absent, prepare a local sitemap proposal and obtain explicit Production approval before deployment.
2. Run targeted read-only HTTP checks for the 74 distinct out-of-sitemap internal targets, prioritizing privacy.html, Lumea products, Tala shop, Pari Gold stones and the remaining linked Blog Hub articles; classify intentional exclusions separately from real broken destinations.
3. Investigate Bingbot 403 from reproducible user-agent response and hosting/security logs. The current capture contains no evidence identifying the cause.
4. Build the contextual internal-link recommendation map from actual page relationships; recommendations must remain separate from implemented changes.
5. Keep CWV lab/field measurement, Schema QA, remaining alt adjudication, isolated backup/restore rehearsal and comparable re-audit as separate workstreams.

No Production files, sitemap, robots rules or indexation controls were changed. No URL Inspection or search-engine indexation claim is made.
