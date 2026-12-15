# Task 15 — B1 / Activity 8 Reconciliation
**Date:** 2026-12-15  
**Scope:** Read-only cache behavior, main-content extraction, and passive security observations for six approved page types.  
**Status:** `ACCEPTED_WITH_LIMITATION`  
**Production changes:** None  
**Issue comments / Board changes:** None

## 1. Executive result

B1's three required controls were executed against six pages. The original capture produced six successful HTTP 200 page captures, cache request observations, extraction JSON, and per-page passive security observations. A separate encoding-validation run supplied raw response bytes for six pages and was independently re-decoded as strict UTF-8.

The encoding-validation script's `1/6 Basic technical passes` summary is **not a valid site-failure result**. Its code treated the .NET `HttpWebResponse.CharacterSet` fallback value `ISO-8859-1` as if it were an explicit HTTP charset even when the response's Content-Type had no charset parameter. It consequently decoded UTF-8 bytes as ISO-8859-1 for five pages. The raw bytes themselves passed strict UTF-8 decoding in all six pages, and each page had exactly one `<meta charset="utf-8">` declaration. Independent decoding of the raw bytes confirmed Persian text and no mojibake in all six pages of that encoding run.

The original B1 capture's extracted JSON/HTML text was also affected by the same decoding mistake. For the original six captured pages, the saved HTML text was reversibly restored for review where it had been decoded as a single-byte encoding; Blog Hub was already readable. This establishes that the mojibake was in the capture/decode artifact, not evidence that the site displayed broken Persian. The owner separately confirmed correct browser rendering for Home, Services and Work. The two pages checked by the owner for the earlier manual browser confirmation did not match the two URLs in the original B1 capture; see Section 4.

## 2. B1-a — Cache behavior

All six pages returned HTTP 200 on first and repeated GET requests with non-empty response bodies. Five pages exposed ETag and Last-Modified and returned HTTP 304 to conditional requests. Blog Hub exposed neither validator, so no conditional request was attempted for it.

| Page | First / repeat | First / repeat body bytes | ETag | Last-Modified | Vary | Conditional |
|---|---:|---:|---|---|---|---|
| Home | 200 / 200 | 36,631 / 36,631 | Present | Present | Accept-Encoding | 304 |
| Services | 200 / 200 | 20,347 / 20,347 | Present | Present | Accept-Encoding | 304 |
| Work | 200 / 200 | 91,044 / 91,044 | Present | Present | Accept-Encoding | 304 |
| Blog Hub | 200 / 200 | 41,633 / 41,633 | Absent | Absent | Accept-Encoding, User-Agent | Not attempted |
| Blog Article | 200 / 200 | 83,738 / 83,738 | Present | Present | Accept-Encoding | 304 |
| Case Study | 200 / 200 | 42,116 / 42,116 | Present | Present | Accept-Encoding | 304 |

**Common observations:** `Cache-Control`, `Expires`, and `Age` were not observed on any of the six pages. The absence of these headers is recorded as an observation, not automatically classified as a defect or a change request. First/repeat timings are HTTP request timings from this run, not browser performance or end-user cache measurements.

Evidence:
- [PAGES-REPORT.csv](Task15-B1-Capture-20261215-125413/PAGES-REPORT.csv)
- [CACHE-REPORT.csv](Task15-B1-Capture-20261215-125413/CACHE-REPORT.csv)
- [REQUEST-LOG.csv](Task15-B1-Capture-20261215-125413/REQUEST-LOG.csv)

## 3. B1-b — Main-content extraction

The original six-page capture used the following page URLs:

| Page | URL |
|---|---|
| Home | https://rajtm.ir/ |
| Services | https://rajtm.ir/services.html |
| Work | https://rajtm.ir/work.html |
| Blog Hub | https://rajtm.ir/blog.html |
| Blog Article | https://rajtm.ir/blog/ai-brand-visibility.html |
| Case Study | https://rajtm.ir/case-studies/hamisa.html |

Review of the saved HTML, after reversing the capture's single-byte mis-decoding where applicable, found a `main` element on every page. The following counts are based on the recovered captured HTML, not on a browser-rendered DOM.

| Page | H1 count | Main text characters | Paragraphs in main | Links in main | Nav text chars | Footer text chars |
|---|---:|---:|---:|---:|---:|---:|
| Home | 1 | 4,448 | 62 | 19 | 91 | 240 |
| Services | 1 | 2,025 | 15 | 5 | 91 | 312 |
| Work | 1 | 7,324 | 80 | 81 | 91 | 240 |
| Blog Hub | 1 | 6,082 | 31 | 58 | 91 | 240 |
| Blog Article | 1 | 19,463 | 103 | 11 | 91 | 240 |
| Case Study | 1 | 9,528 | 60 | 8 | 91 | 151 |

**Extraction observations and examples:**
- Home: main text begins with the studio/brand positioning and the H1 “از هویت برند تا سیستم دیجیتال کسب‌وکارتان”; main links include “شروع یک گفت‌وگو”, “دیدن بسته‌های همکاری”, and project/service links.
- Services: main text describes the three service pillars (هویت، حضور دیجیتال، سیستم); links include package details, cafe/restaurant service, and contact.
- Work: main text introduces executed projects and portfolio demos; links include Case Study links for رفتینگ پارسی، رایکا، همیسا and demo destinations. Its 81 links are expected to include multiple project/demo links, not 81 distinct destinations.
- Blog Hub: main text introduces the article collection; links include article-title links and “ادامه مطلب” links. The capture contains repeated pairs of links to the same article, so link count is not a unique-URL count.
- Blog Article: the captured URL is the AI brand visibility article; main text includes author/date, article body, cross-links, and external reference links.
- Case Study: the captured URL is the باغ همیسا case study; main text includes project context, project link, project details, return-to-work link, service links, and contact link.

The extraction targets `main` where present. Navigation and footer are outside the extracted main-content container and were measured separately; they are not intentionally merged into the main-text sample. The counts are lightweight HTML-source extraction metrics. They do not prove JavaScript-rendered DOM completeness, visual layout, accessibility, or that every interactive CTA works.

Evidence:
- [Original captured HTML directory](Task15-B1-Capture-20261215-125413/html/)
- [Original extraction JSON directory](Task15-B1-Capture-20261215-125413/extraction/)
- [Original B1 report](Task15-B1-Capture-20261215-125413/B1-REPORT.html)

## 4. Encoding validation and browser comparison

### 4.1 Independent raw-byte validation

The encoding-validation output contains six raw response files and six decoded HTML files. All six raw response bodies passed strict UTF-8 decoding when independently decoded from the stored bytes. Each raw HTML contained exactly one UTF-8 meta charset declaration, Persian Unicode characters, and no mojibake markers in the correctly decoded text.

| Encoding-run page | URL | Raw bytes | Strict UTF-8 | UTF-8 meta count | Persian characters |
|---|---|---:|---|---:|---:|
| Home | https://rajtm.ir/ | 27,213 | PASS | 1 | 4,468 |
| Services | https://rajtm.ir/services.html | 15,594 | PASS | 1 | 2,282 |
| Work | https://rajtm.ir/work.html | 72,383 | PASS | 1 | 9,030 |
| Blog Hub | https://rajtm.ir/blog.html | 41,633 | PASS | 1 | 6,439 |
| Blog Article | https://rajtm.ir/blog/digital-investment-roi.html | 53,442 | PASS | 1 | 17,014 |
| Case Study | https://rajtm.ir/case-studies/rafting-parsi.html | 24,642 | PASS | 1 | 7,874 |

The first four URLs match the corresponding original B1 page URLs. The article and case-study URLs in this encoding run are **not** the same URLs as the original B1 capture. Therefore, their raw-byte results are not substituted for the original B1 Blog Article and Case Study.

### 4.2 Why the validation script reported 1/6

The encoding test's CSV shows:
- `StrictUtf8Valid=True` for all six responses;
- `MetaUtf8Count=1` for all six;
- `HeaderCharset=ISO-8859-1` for five responses whose Content-Type did not explicitly specify a charset;
- `EffectiveEncoding=ISO-8859-1` for those five responses;
- zero Persian characters in the wrongly decoded text samples.

This is a test-implementation false negative. In .NET, `HttpWebResponse.CharacterSet` may expose a default value even when the raw Content-Type header has no explicit `charset=` parameter. The script treated that default as an explicit declaration and overrode the page's UTF-8 meta declaration. The correct interpretation for these responses is: no explicit HTTP charset parameter was present; the HTML declares UTF-8; and the captured raw bytes are valid UTF-8.

### 4.3 Owner browser confirmation and URL discrepancy

The owner reported correct Persian rendering for:
- Home
- Services
- Work
- https://rajtm.ir/blog/digital-investment-roi.html
- https://rajtm.ir/case-studies/rafting-parsi.html

The last two URLs differ from the original B1 capture URLs:
- Original captured article: https://rajtm.ir/blog/ai-brand-visibility.html
- Original captured case study: https://rajtm.ir/case-studies/hamisa.html

The owner confirmation is therefore reusable for the first three pages only. The original article and Case Study text were validated against their saved HTML source after reversible decoding, but direct owner browser confirmation for those exact two original URLs is not present in the evidence set.

Evidence:
- [Encoding validation CSV](Task15-B1-Encoding-Validation-20261215-131707/ENCODING-VALIDATION.csv)
- [Encoding validation summary](Task15-B1-Encoding-Validation-20261215-131707/SUMMARY.txt)
- [Text samples](Task15-B1-Encoding-Validation-20261215-131707/TEXT-SAMPLES.txt)
- [Raw response bytes](Task15-B1-Encoding-Validation-20261215-131707/raw/)
- [Decoded HTML outputs](Task15-B1-Encoding-Validation-20261215-131707/decoded/)

## 5. B1-c — Passive security observations

Per page, the original capture recorded:
- HTTPS URL / successful HTTP response: PASS (6/6);
- Mixed-content references visible in captured HTML: PASS, zero findings (6/6);
- sensitive-pattern heuristic scan: PASS, zero findings (6/6);
- TLS certificate metadata: NOT OBSERVED (6/6);
- Strict-Transport-Security: NOT OBSERVED (6/6);
- Content-Security-Policy: NOT OBSERVED (6/6);
- X-Content-Type-Options: NOT OBSERVED (6/6);
- Referrer-Policy: NOT OBSERVED (6/6).

The script uses .NET `HttpWebRequest` without a custom certificate-validation callback or validation bypass. The successful HTTPS responses therefore indicate that the default operating-system/.NET TLS certificate and hostname validation accepted the connections. The certificate subject, issuer, thumbprint, and validity dates were not captured; those metadata remain NOT OBSERVED.

The mixed-content check is limited to references present in captured HTML; it is not a browser-rendered network scan. The sensitive-pattern scan is heuristic and limited to the patterns implemented in the script. No active security testing, authentication testing, vulnerability scanning, or hosting configuration test was performed. Missing security headers are observations only; no production header changes are recommended or performed by this activity.

Evidence:
- [SECURITY-OBSERVATIONS.csv](Task15-B1-Capture-20261215-125413/SECURITY-OBSERVATIONS.csv)
- [Per-page security JSON directory](Task15-B1-Capture-20261215-125413/security/)

## 6. Evidence inventory and provenance

### Original B1 capture — owner-run
- [SUMMARY.txt](Task15-B1-Capture-20261215-125413/SUMMARY.txt)
- [B1-COMPLETE-RESULTS.json](Task15-B1-Capture-20261215-125413/B1-COMPLETE-RESULTS.json)
- [B1-REPORT.html](Task15-B1-Capture-20261215-125413/B1-REPORT.html)
- [PAGES-REPORT.csv](Task15-B1-Capture-20261215-125413/PAGES-REPORT.csv)
- [CACHE-REPORT.csv](Task15-B1-Capture-20261215-125413/CACHE-REPORT.csv)
- [SECURITY-OBSERVATIONS.csv](Task15-B1-Capture-20261215-125413/SECURITY-OBSERVATIONS.csv)
- [REQUEST-LOG.csv](Task15-B1-Capture-20261215-125413/REQUEST-LOG.csv)
- [HTML, headers, extraction, security and logs directories](Task15-B1-Capture-20261215-125413/)

### Independent encoding validation — owner-run, independently re-analyzed
- [ENCODING-VALIDATION.csv](Task15-B1-Encoding-Validation-20261215-131707/ENCODING-VALIDATION.csv)
- [SUMMARY.txt](Task15-B1-Encoding-Validation-20261215-131707/SUMMARY.txt)
- [TEXT-SAMPLES.txt](Task15-B1-Encoding-Validation-20261215-131707/TEXT-SAMPLES.txt)
- [raw/](Task15-B1-Encoding-Validation-20261215-131707/raw/)
- [decoded/](Task15-B1-Encoding-Validation-20261215-131707/decoded/)

The owner-run capture and validation are labeled as such. The re-analysis of raw byte files and saved HTML is a separate review of those supplied artifacts; it is not represented as a new independent live crawl.

## 7. Final B1 status and limitations

**Status: `ACCEPTED_WITH_LIMITATION`**

B1-a Cache behavior: completed for all six pages.  
B1-b Main-content extraction: completed from captured HTML for all six pages; original capture's text-decoding artifact was identified and reversibly corrected for review.  
B1-c Passive security observations: completed for all six pages within the passive scope; no heuristic findings were recorded.

Accepted limitations:
1. The original B1 article and case-study URLs were not the same as the two URLs used in the owner's browser confirmation and the later encoding run. Their extracted content was checked against saved HTML, but owner browser confirmation for the exact original URLs is absent.
2. TLS certificate metadata (subject, issuer, thumbprint, validity dates) was not captured, although successful HTTPS requests used default certificate validation without a bypass.
3. No browser-rendered DOM extraction or full browser network scan was performed.
4. Missing security headers and cache directives are observations, not confirmed defects; no production change is authorized or recommended solely from their absence.

No production files, cache settings, security headers, hosting settings, or site content were changed. No Issue comment, Board transition, or Issue closure was performed.
