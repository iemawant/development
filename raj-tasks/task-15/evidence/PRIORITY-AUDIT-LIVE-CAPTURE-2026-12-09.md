# Task 15 — Priority pages and sitemap live audit

**Capture time:** 2026-12-09 14:38:10 +03:30  
**Environment:** Owner-run Windows PowerShell 5.1 execution using `task15-priority-pages-sitemap-audit-final-candidates-v2.ps1`  
**Scope:** 16 explicit priority URLs plus sitemap-discovered URLs; 35 total page targets.  
**Mode:** Read-only. No website files or settings were modified.

## 1. Execution and collection result

- The final script passed the owner's Windows PowerShell 5.1 parser check (`FINAL SCRIPT SYNTAX: PASS`).
- The first execution attempt failed at URL filename generation because `Get-UniqueUrls` returned a nested array. The function's return statement was corrected by removing the unary comma from `return ,$out.ToArray()`.
- The corrected v2 script completed all 35 page captures.
- All 35 curl operations exited 0 and returned HTTP 200; all 35 final URLs matched the requested URLs with zero redirects.
- All 35 captured pages had exactly one H1.
- All 35 pages had exactly one canonical tag, and the canonical URL matched the requested URL.
- Sitemap root response: HTTP 200; XML root type: `urlset`; 32 unique loc entries; zero duplicate loc entries; zero sitemap warnings.
- robots.txt response: HTTP 200; captured directives are indexed in the ZIP evidence package.
- The 500-target safety cap was not reached; zero targets were omitted.
- 842 same-host anchor elements were extracted into `same-host-links.csv`. This is an extraction inventory, not a destination-status crawl; it does not prove all links resolve.

## 2. Confirmed current sitemap omissions

The following three priority Blog Hub articles were explicitly audited and returned HTTP 200, zero redirects, one self-canonical, and one H1, but are absent from the current sitemap capture:

1. `https://rajtm.ir/blog/hazine-tarahi-site.html`
2. `https://rajtm.ir/blog/menu-online-ya-site-cafe.html`
3. `https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html`

The three URLs are listed as `InSitemap=False` in `priority-sitemap-coverage.csv`. This is a confirmed sitemap omission at capture time. It does **not** establish that the pages are not indexed by search engines. Any sitemap change is a Production change and was not performed.

The other 13 explicit priority URLs are present in the 32-entry sitemap capture.

## 3. Image alt observations

The raw HTML parser counted 21 image elements without an `alt` attribute across seven pages:

| Page | Images missing alt | Total images |
|---|---:|---:|
| `/process.html` | 1 | 2 |
| `/playground.html` | 2 | 4 |
| `/demos/tala-javaher/` | 6 | 11 |
| `/demos/poulad/` | 1 | 10 |
| `/demos/pari-gold/` | 1 | 5 |
| `/demos/aadin/` | 1 | 5 |
| `/demos/lumea/` | 9 | 14 |

These are candidates for manual classification. An empty/missing alt attribute is not automatically a defect for decorative images; meaningful content images should receive appropriate alternatives. No image markup was changed.

## 4. Robots observations

- 25 pages explicitly contain `index, follow` (including one spelling without a space).
- Nine pages have no meta robots tag: `packages.html`, `process.html`, `about.html`, `contact.html`, and the root pages for Tala Javaher, Poulad, Mafia, Pari Gold, and Lumea.
- No `noindex` meta robots value was detected among the 35 captures.
- No `X-Robots-Tag` response header was detected among the captured page responses.
- Absence of a meta robots tag is not equivalent to `noindex`; it does not, by itself, indicate a blocking directive.
- The audit captured the Tala Javaher root only. It did not individually fetch the four subpages that management directed to remain noindex. Their current noindex state remains unverified and must not be inferred from the root page.

## 5. Canonical and H1 observations

- 35/35 pages: exactly one canonical tag.
- 35/35 pages: canonical equals requested page URL.
- 35/35 pages: exactly one H1.
- This is raw HTML inspection. It does not replace rendered DOM checks for JavaScript-driven pages.

## 6. Sitemap and robots directives

The captured `robots.txt` returned HTTP 200 and contained:

- `User-agent: *`
- `Allow: /`
- `Disallow: /api/`
- `Disallow: /404.html`
- `Disallow: /blogmaker/posts.json`
- `Disallow: /demos/24frame/robots.txt`
- `Disallow: /demos/24frame/sitemap.xml`
- `Disallow: /demos/24frame/README.md`
- `Sitemap: https://rajtm.ir/sitemap.xml`

The sitemap had 32 unique URLs, zero duplicates and zero parser/fetch warnings in this run.

## 7. Scope limits and open work

This capture does not establish:
- Google/Bing indexation or Search Console coverage;
- rendered DOM correctness for JavaScript-dependent content;
- mobile visual quality or Core Web Vitals;
- HTTP status of all 842 extracted same-host anchors or all 74 previously identified out-of-sitemap destinations;
- the current noindex state of the four Tala Javaher subpages;
- the cause or remediation of the previously observed Bingbot 403;
- authorization or rollback readiness for prior Production changes;
- a comparable full 189-URL recrawl against the 2026-11-29 baseline.

## 8. Recommended next steps

1. Obtain approval before adding the three confirmed article URLs to the production sitemap; no sitemap edit is authorized by this audit.
2. Run a separate read-only capture for the four management-designated Tala Javaher subpages and verify each page's meta robots, canonical, HTTP status, and response headers. Do not remove noindex.
3. Classify the 21 image-alt candidates as decorative versus meaningful before proposing any markup changes.
4. Prioritize a destination-status check for the 74 known out-of-sitemap internal targets, reconciling prior captures first to avoid duplicate requests.
5. Continue the remaining Task 15 workstreams (Bingbot 403, RI7-144–RI7-147 authorization/rollback, Core Web Vitals, Schema QA, and comparable baseline re-audit).

## 9. Evidence package

Owner-provided ZIP package: `Task15-Audit-Evidence-20261209.zip`

Contents include:
- `README.txt`
- `page-audit.csv`
- `priority-sitemap-coverage.csv`
- `same-host-links.csv`
- `robots.txt`, `robots-directives.txt`, `sitemap.xml`, `sitemap-urls.txt`
- 35 captured HTML files under `html/`
- response headers under `headers/`

The ZIP was inspected in this conversation. The evidence package is owner-provided; the live HTTP requests were executed by the owner on Windows PowerShell 5.1. No direct network request was executed by the assistant.
