# Task 15 — Fresh Sitemap, Robots and Blog Hub Capture (2026-12-10)

## Scope and provenance

- Owner-run PowerShell audit artifact: `Task15-Priority-Audit-20261210-115124`.
- Capture timestamp in `README.txt`: `2026-12-10T11:53:37.7856038+03:30`.
- The complete artifact bundle is stored under [Task15-Priority-Audit-20261210-115124](../Task15-Priority-Audit-20261210-115124/).
- This is an owner-executed live capture. The assistant reviewed the committed raw outputs; it did not execute PowerShell or independently issue the HTTP requests.
- No Production file, Sitemap, Robots, page HTML, or server setting was changed.

## Sitemap and robots

- `sitemap.xml`: HTTP 200; captured Content-Type `application/xml`; Last-Modified `2026-12-09 17:25:43 GMT`.
- Sitemap root is `urlset`, not `sitemapindex`.
- Raw XML contains 50 `<loc>` and 50 `<lastmod>` elements. The capture README reports 50 unique URLs, zero duplicate locs and zero warnings.
- The referenced `sitemap-warnings.txt` is not present in the committed capture directory, so the warning count is recorded as a README/script report, not independently inspectable warning-file evidence.
- `robots.txt`: HTTP 200; captured Content-Type `text/plain`; Last-Modified `2026-10-29 09:24:51 GMT`.
- Directives captured:
  - `User-agent: *`
  - `Allow: /`
  - `Disallow: /api/`
  - `Disallow: /404.html`
  - `Disallow: /blogmaker/posts.json`
  - `Disallow: /demos/24frame/robots.txt`
  - `Disallow: /demos/24frame/sitemap.xml`
  - `Disallow: /demos/24frame/README.md`
  - Sitemap declaration: `https://rajtm.ir/sitemap.xml`
- No blanket sitewide disallow is present in the captured file.

## Priority-page audit

- `page-audit.csv` contains 53 target rows.
- All 53 returned HTTP 200; all had zero redirects.
- All 53 had exactly one canonical declaration; no row had a missing or multiple canonical count.
- All 53 had at least one H1. Eighteen other Blog Hub article rows were reported with two H1 matches by the raw-HTML regex counter; this is a separate review candidate and requires rendered/source-context inspection before classifying as a defect. The three target articles in this workstream each have exactly one H1.
- Nine pages had no explicit meta robots value in the captured HTML. Absence of a meta robots tag is not equivalent to `noindex`. The three target articles explicitly declare `index, follow`.
- The aggregate capture reports 21 image elements without an alt attribute across seven pages; this remains a separate image-alt workstream.
- The CSV contains no populated `XRobotsTag` values for the 53 audited pages. This is limited to the captured response-header extraction and does not replace Search Console/Bing indexation inspection.

## Three Blog Hub article candidates

All three candidates were live-captured with HTTP 200, zero redirects, one self-referencing canonical, `index, follow`, exactly one H1, and one detected `BlogPosting` JSON-LD type:

| URL | HTTP | Canonical | Robots | H1 | Sitemap |
|---|---:|---|---|---:|---|
| `/blog/hazine-tarahi-site.html` | 200 | Self | index, follow | 1 | Absent |
| `/blog/menu-online-ya-site-cafe.html` | 200 | Self | index, follow | 1 | Absent |
| `/blog/sabt-kasbokar-google-map-neshan-balad.html` | 200 | Self | index, follow | 1 | Absent |

- Each raw HTML file contains a single visible `BlogPosting` JSON-LD script with headline, description, `datePublished=2026-10-24`, Organization author/publisher, publisher logo, `mainEntityOfPage` matching the canonical URL, and an article image URL. The JSON structure was inspected in source; no Schema.org/Rich Results external validation is claimed.
- The same-host link inventory records inbound links to the Hazine article from three source pages, to the Menu article from three source pages, and to the Sabt Kasbokar article from one source page. All three are linked from `/blog.html`; Hazine and Menu also have contextual cross-links from other captured articles.
- The sitemap omission is therefore confirmed at this capture time, while the pages are crawlable in the captured HTTP/HTML state and explicitly marked index/follow.
- Neither sitemap omission nor `index, follow` proves Google/Bing indexation.
- Inclusion intent has not been established by an authoritative owner/management decision in the reviewed evidence. Do not edit the live Sitemap or treat omission as a confirmed defect until that decision is recorded.

## Finding register reconciliation

- RI7-151: current sitemap omission reconfirmed for Hazine.
- RI7-152: current sitemap omission reconfirmed for Menu.
- RI7-153: current sitemap omission reconfirmed for Sabt Kasbokar.
- Their technical observations are refreshed; the intended sitemap/indexability disposition remains `UNCONFIRMED` pending owner/management decision.
- No automatic patch or Production change is authorized by this capture.

## Evidence limitations and follow-up

1. The capture is based on curl/raw HTML and regex extraction. It is not a rendered-DOM, mobile visual, Core Web Vitals, or Search Console/Bing URL Inspection test.
2. The README references `sitemap-warnings.txt`, but that file is absent from the committed folder; retain the README's zero-warning count as reported, not as a separately reviewed file.
3. The sitemap's 50 URLs and the three article omissions are verified from the captured XML/coverage CSV. Whether the three URLs should be included requires explicit owner/management direction.
4. No Issue #15 comment or status change was made. No Production change was made.

## Current disposition

**Technical refresh: COMPLETE. Final acceptance for plan item 2: BLOCKED pending explicit sitemap inclusion/exclusion decision for the three articles.**

Next action after that decision: record the intended disposition in RI7-151–RI7-153 and the execution plan. If inclusion is approved, prepare a local-only Sitemap proposal and request separate Production authorization before deployment. If exclusion is intentional, record the rationale and close the findings only after the responsible approver accepts the evidence.
