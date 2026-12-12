# Task 15 Activity 7 — Core Web Vitals field-data availability and lab remediation review

**Review date:** 2026-12-12  
**Finding:** RI7-154 / original Item 9 performance baseline  
**Status:** COMPLETE for the defined evidence-based availability assessment and lab-opportunity prioritization. No field metric is claimed; no source or Production change was made.

## Executive disposition

The existing 2026-12-10 Lighthouse baseline was re-opened through the connected OpenSEO project and the individual mobile results for the highest-priority templates were re-read. The earlier representative sample remains the only measured performance dataset in the available project evidence.

CrUX/Search Console field LCP, INP and CLS could not be retrieved in this run. The existing baseline states that Search Console was not connected to the OpenSEO project and no CrUX API key was configured. Project context retrieved for this review did not expose a connected Search Console property or field-data feed. The public CrUX API requires a Google Cloud API key; none was supplied/configured. Therefore the exact disposition is **FIELD DATA NOT RETRIEVED / ACCESS NOT CONFIGURED**, not “no CrUX data exists” and not zero performance.

Google's Search Console Core Web Vitals report is based on real-user field data grouped by similar URLs and reports LCP, INP and CLS at the 75th percentile over the preceding 28 days; groups without sufficient reporting data may be omitted. The CrUX API likewise requires an API key and provides 28-day aggregated field data. See method references below.

## 1. Access and field-data determination

| Source | Availability in this review | Evidence / limitation |
|---|---|---|
| Google Search Console Core Web Vitals report | Not available through the connected OpenSEO project | Project context and prior baseline report Search Console as not connected. No authorized GSC report export/screenshot was supplied in this activity. |
| CrUX API | Not queried successfully | The API requires a provisioned Google Cloud API key for Chrome UX Report API. No key was configured or supplied. |
| PageSpeed Insights web/API | Not retrieved | The PSI page could not be opened through the available web retrieval route. No authorized PSI API key was configured for this run. |
| OpenSEO Lighthouse | Available | Existing completed audit jobs and URL-scoped Lighthouse results were re-read. These are lab diagnostics, not field percentiles. |

**Field metrics result:** field p75 LCP = not retrieved; field p75 INP = not retrieved; field p75 CLS = not retrieved. No value has been inferred from Lighthouse.

## 2. Existing lab sample and repeatability

The existing report measures 10 representative URL templates on mobile and desktop. Blog listing and Tala Javaher were repeated once on both form factors. The repeated mobile observations reproduce the two most material concerns:

| Page / template | Mobile Lighthouse LCP | Mobile Lighthouse CLS | Mobile performance score | Interpretation |
|---|---:|---:|---:|---|
| Blog listing `/blog.html`, run 1 | 5,817 ms | 0.010 | 70 | LCP well above the 2.5 s “good” threshold |
| Blog listing `/blog.html`, repeat | 5,725 ms | 0.010 | 71 | Same LCP concern reproduced |
| Tala Javaher demo, run 1 | 3,591 ms | 0.349 | 67 | CLS in poor range; LCP also above 2.5 s |
| Tala Javaher demo, repeat | 3,716 ms | 0.289 | 67 | CLS concern reproduced |
| Home `/` | 3,738 ms | 0.144 | 76 | LCP and CLS need improvement in lab |
| About `/about.html` | 3,786 ms | 0.116 | 78 | LCP and CLS need improvement in lab |
| Contact `/contact.html` | 3,822 ms | 0.002 | 79 | LCP needs improvement in lab |
| Work `/work.html` | 3,004 ms | 0.000 | 86 | LCP just above good threshold |
| Blog article `/blog/hazine-tarahi-site.html` | 2,481 ms | 0.105 | 95 | LCP near good threshold; CLS slightly above 0.1 |
| Services `/services.html` | 1,678 ms | 0.081 | 73 | LCP and CLS good in this lab run despite lower aggregate score |
| Case study `/case-studies/rafting-parsi.html` | 1,130 ms | 0.045 | 100 | Positive control; no performance change justified by this sample |

Lighthouse INP was null for these runs. This must not be interpreted as a measured INP of zero. TTFB values in the original baseline are lab diagnostics and are not Core Web Vitals.

Reference thresholds used for interpretation: LCP good ≤ 2.5 s; CLS good ≤ 0.1; INP good ≤ 200 ms. Thresholds apply to field p75 classification, not to one synthetic lab run.

## 3. Prioritized lab opportunities and concrete test proposals

These are proposals for local/preview testing only. No optimization was implemented because the actual LCP element and layout-shift sources must first be confirmed with browser Performance traces and Layout Shift Regions, and no Production changes are authorized by this activity.

### P1 — Blog listing: mobile LCP and image delivery

**Evidence:** repeated mobile LCP 5.725–5.817 s; Lighthouse estimates approximately 511 KiB potential image-delivery savings and approximately 75–76 KiB unused Google Tag Manager JavaScript.

**Local test proposal:**
1. Capture a mobile Performance trace and record the actual LCP DOM node and resource URL before editing.
2. Inspect the blog-card image candidates, intrinsic dimensions, rendered dimensions, and current `srcset`/`sizes`. The existing audit names `seo-vs-geo.webp`, `google-customer-acquisition.webp` and `digital-investment-roi.webp` among image-delivery opportunities; verify these exact resources in the trace before changing them.
3. Prepare right-sized WebP/AVIF variants only where the trace and rendered dimensions justify them; use responsive candidates and reserve aspect ratio; lazy-load below-the-fold thumbnails while keeping the actual LCP image eager/high-priority.
4. Review the GTM container and tag firing requirements separately. Do not remove analytics or alter consent/measurement behavior without owner approval.
5. Compare before/after mobile traces, LCP element, transferred bytes, image quality and visual layout.

### P1 — Tala Javaher demo: mobile and desktop layout shifts

**Evidence:** mobile CLS 0.289–0.349 across two runs; desktop CLS 0.226 across both runs; mobile LCP 3.591–3.716 s.

**Local test proposal:**
1. Record a browser Performance trace with Layout Shift Regions enabled and list each shift's affected node, timestamp and score contribution.
2. Inspect font swaps, product/category images, banners, drawers and dynamically inserted widgets only where they appear in the trace.
3. Prepare a local-only patch reserving intrinsic width/height or `aspect-ratio` for confirmed image/media slots and stable space for confirmed injected UI.
4. Verify font loading behavior and fallback metrics if the trace implicates font swap.
5. Compare mobile and desktop traces and confirm no clipping, overflow or interaction regressions.

### P2 — Home, About, Contact and Work: mobile LCP

**Evidence:** mobile LCP Home 3.738 s, About 3.786 s, Contact 3.822 s, Work 3.004 s. Home/About repeat the GTM unused-JavaScript estimate (~76 KiB); Work reports a larger unused-JavaScript estimate (~202 KiB).

**Local test proposal:**
1. Identify each page's actual LCP element and resource from its own trace; do not assume all four pages share the same hero or bottleneck.
2. For image LCP elements, test compression, responsive dimensions and correct fetch priority/preload only where justified by the trace.
3. Review third-party GTM tags, their firing conditions and consent requirements; propose defer/delay only for non-critical tags and only after analytics-owner approval.
4. Compare the four templates independently; do not apply a shared blanket change without confirming shared code and impact.

### P2 — Shared CSS, chatbot JavaScript and font caching

**Evidence:** existing baseline repeatedly estimates ~2 KiB savings from minifying `assets/css/style.css`, ~4 KiB from `raj-chatbot/chatbot.js`, and ~11 KiB cache-lifetime opportunity across font/chatbot assets.

**Local test proposal:**
1. Generate minified local build artifacts while preserving source maps or original editable sources.
2. Verify JavaScript behavior, CSS rendering, cache-busting/versioning and old-browser compatibility.
3. Compare response headers and repeat-visit cache behavior in a local/preview environment.
4. Do not alter production cache headers or chatbot code without separate approval.

### P3 — Blog article hero image layout stability

**Evidence:** `/blog/hazine-tarahi-site.html` mobile CLS 0.105; Lighthouse flagged `assets/img/blog-pic/hazine-tarahi-site.png` as missing explicit width/height.

**Local test proposal:** confirm the hero is a contributing shift source in a trace; if confirmed, set intrinsic dimensions or a stable aspect-ratio container, then compare mobile and desktop visual/layout results.

### Leave alone / positive control

`/case-studies/rafting-parsi.html` measured 100 on mobile and desktop with mobile LCP 1.13 s and CLS 0.045. No performance modification is justified by this sample. Services measured mobile LCP 1.678 s and CLS 0.081; its lower Lighthouse performance score alone is not sufficient reason for a broad change.

## 4. Important diagnostic caveats

- Lighthouse reported redirect-delay diagnostics for some URLs, including Blog listing and Tala. The original audit report records conflicts with URL-level HTTP captures that returned 200 without redirects. This is **unconfirmed** and is not an instruction to change redirect rules. A complete request-chain trace is required.
- The provider did not expose exact Lighthouse version/build, device model, viewport, CPU/network throttling or connection profile. These are unknown, not inferred.
- The representative sample is not a full-site performance census.
- Lab LCP/CLS are synthetic diagnostics. They are not CrUX p75 values or a substitute for real-user experience data.

## 5. Change control

- No HTML, CSS, JavaScript, image, analytics, font, cache, CDN, hosting or server configuration was changed.
- No Production deployment or optimization was performed.
- No analytics/GTM tags were removed or altered.
- No browser-trace capture was supplied; therefore no element-specific patch was prepared or claimed.
- Any local patch preparation that changes source files, and any Production optimization/deployment, remains subject to separate explicit approval.

## 6. Acceptance and final status

The activity's acceptance criteria allow either retrieval and interpretation of field data or an evidence-backed unavailable disposition. The exact data-access limitation is now documented, and the existing lab findings have been prioritized with concrete, testable local proposals. Lab and field metrics are kept separate.

**Activity 7: COMPLETE for the evidence-based field-data availability assessment and lab-opportunity prioritization.** Field CWV values remain **NOT RETRIEVED**; no claim of good/poor real-user CWV is made. Local element-level trace verification and any code/Production optimization are follow-up execution steps requiring their own evidence and approval.


## 7. Owner-supplied additional speed test — homepage (2026-12-12)

The site owner supplied a separate speed-test result for the homepage URL `https://rajtm.ir/`. The testing tool/provider, Lighthouse version, device model, viewport, network/CPU profile, run count and test timestamp beyond the report date were not specified; the values are therefore recorded as **owner-supplied lab/test output**, not independently reproduced measurements and not CrUX field data.

| Metric | Mobile | Desktop |
|---|---:|---:|
| First Contentful Paint (FCP) | 2.5 s | 0.3 s |
| Largest Contentful Paint (LCP) | 2.5 s | 0.3 s |
| Total Blocking Time (TBT) | 40 ms | 0 ms |
| Cumulative Layout Shift (CLS) | 0.004 | 0.003 |
| Speed Index | 2.5 s | 0.6 s |

**Interpretation:** the supplied homepage run reports LCP at the 2.5 s good-threshold boundary on mobile and very fast rendering on desktop. TBT and CLS are low on both form factors. Mobile FCP/Speed Index remain slower than desktop and may be revisited if a repeatable test identifies a material user-facing delay. This single homepage result does not invalidate the earlier 2026-12-10 Lighthouse sample for other templates; in particular, the previously recorded mobile LCP concerns for Blog listing, Tala Javaher, About, Contact and Work remain separate page-level observations.

**Evidence boundary:** no score, INP, test configuration or URL-specific trace was supplied. The result applies only to the homepage and must not be generalized to the whole site. It does not provide field p75 LCP/INP/CLS. No code, configuration or Production change was made.

## Method references

- [Google Search Console Core Web Vitals report](https://support.google.com/webmasters/answer/9205520): field data, URL grouping and p75 reporting.
- [CrUX API](https://developer.chrome.com/docs/crux/api): API key requirement and field-data access.
- [PageSpeed Insights and CrUX measurement codelab](https://developers.google.com/codelabs/chrome-web-vitals-psi-crux): obtaining a CrUX API key and querying field data.
- [CrUX tools and data coverage](https://developer.chrome.com/docs/crux/methodology/tools): differences among CrUX API, PageSpeed Insights and Search Console.
- Existing detailed lab baseline: [CORE-WEB-VITALS-2026-12-10.md](CORE-WEB-VITALS-2026-12-10.md).
