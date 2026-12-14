# Task 15 — A2 73-page Raj Industrial Live HTML Audit (2026-12-14)

**Capture time:** 2026-12-14 13:11:05 (+03:30)  
**Scope:** 73 approved URLs, RI7-044 through RI7-116, under `https://rajtm.ir/demos/raj-industrial/`  
**Evidence classification:** `OWNER_RUN_TEST` (PowerShell live capture supplied by the owner; artifacts independently inspected in the repository).  
**Execution mode:** Read-only HTTP GET. No production files or settings were modified by this audit.

## 1. Result

**The tested live HTML-response controls PASS for all 73 pages.**

| Check | Result |
|---|---:|
| Approved URLs processed | 73/73 |
| Raw HTML files captured | 73/73 |
| HTTP 200 | 73/73 |
| Final URL equals requested URL | 73/73 |
| Exactly one canonical tag | 73/73 |
| Canonical equals that page's exact URL | 73/73 |
| Hreflang entries | 219 total; 3 per page |
| `fa` hreflang entries | 73 |
| `en` hreflang entries | 73 |
| `x-default` entries | 73 |
| Hreflang target mapping deviations from the expected Persian/English pair | 0 |
| `og:url` tags | 73/73, each matching its page URL |
| `og:image` tags | 73/73 |
| JSON-LD blocks | 203 |
| JSON-LD syntax-valid blocks | 203/203 |
| JSON-LD syntax-invalid blocks | 0 |
| Matches for `rajindustrial.ir` or `demos.rajtm.ir` in captured HTML | 0 |

The 73 canonical values preserve each page's language and nested path. This agrees with the controlling owner instruction in Issue #15 comment 7671296899: each page must self-canonicalize to its own exact final URL, not to the shared homepage.

## 2. Hreflang reconciliation

Every page has exactly three entries: `fa`, `en`, and `x-default`. The report contains 219 entries total. A separate mapping reconciliation found no deviations from the expected pair mapping:
- Persian page: `fa` and `x-default` point to the Persian page; `en` points to its English counterpart.
- English page: `en` points to the English page; `fa` and `x-default` point to its Persian counterpart.

All 219 targets are within the approved Raj Industrial URL scope represented by this 73-page set. This checks the captured link values and their pairing; it does not establish search-engine processing or indexing.

## 3. JSON-LD boundary

All 203 captured JSON-LD script bodies parse as JSON. This is a syntax check only. It does **not** validate Schema.org vocabulary, required/recommended properties, entity truthfulness, rich-result eligibility, or Google's interpretation.

## 4. OG boundary

The supplied `OG-REPORT.csv` confirms one matching `og:url` and one `og:image` for each of the 73 pages. This script did not audit `og:title`, `og:description`, image fetchability, image dimensions, or social-preview rendering.

## 5. Legacy-domain scan

The captured HTML contains zero occurrences of the two strings scanned:
- `rajindustrial.ir`
- `demos.rajtm.ir`

This is a string scan of the captured HTML response bodies, not a crawl of every linked asset, script response, CSS file, HTTP header, or browser-generated runtime request.

## 6. What this run did not test

The supplied script and its artifacts do **not** provide evidence for the following checks:
- internal-link inventory, destination status, broken links, or anchor correctness;
- sitemap membership, sitemap URL consistency, or sitemap reachability;
- robots meta / X-Robots-Tag / robots.txt / indexability;
- semantic Schema.org validation;
- OG title/description quality or image availability;
- browser DOM after JavaScript execution, rendered content, or runtime network requests;
- page content parity, language quality, or visual/functionality regression.

These are not failures; they are outside the actual test coverage of this script. Do not mark them PASS based on this package.

## 7. Evidence package

Folder: [`A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/`](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/)  
Raw HTML: [`A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/html/`](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/html/)  
Summary: [SUMMARY.txt](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/SUMMARY.txt)  
Per-page report: [PAGES-REPORT.csv](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/PAGES-REPORT.csv)  
Open Graph report: [OG-REPORT.csv](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/OG-REPORT.csv)  
Hreflang report: [HREFLANG-REPORT.csv](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/HREFLANG-REPORT.csv)  
JSON-LD report: [JSONLD-REPORT.csv](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/JSONLD-REPORT.csv)  
Legacy-domain report: [LEGACY-DOMAIN-REPORT.csv](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/LEGACY-DOMAIN-REPORT.csv)  
HTML SHA-256 manifest: [HTML-SHA256.csv](./A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/HTML-SHA256.csv)

The HTML directory contains 73 captured page files plus `.gitkeep`.

## 8. A2 status impact

This audit closes the **73-page live HTML metadata verification** portion: HTTP/final URL, exact self-canonical, captured hreflang mapping, `og:url`, `og:image`, JSON-LD syntax, and the two legacy-domain string checks.

It does **not** by itself close all A2 work. In particular, internal-link and sitemap checks were not included in this run, and live HTML captures are not a substitute for inspecting the editable source/templates or producing local diffs and tests where those remain required. The ten Same-host final live recapture and RI7-025 current Work-source evidence remain governed by their separate records.

No Issue comment was posted and no Project Board status was changed.
