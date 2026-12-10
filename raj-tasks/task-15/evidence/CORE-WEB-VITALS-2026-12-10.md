# Task 15 Item 9 — Core Web Vitals and Lighthouse performance baseline

**Measurement date:** 2026-12-10  
**Finding:** RI7-150  
**Scope:** representative RAJ page templates, mobile and desktop lab measurements, plus explicit field-data availability assessment.  
**No source, hosting, CDN, analytics or Production configuration was changed.**

## Executive summary

A representative lab baseline was collected for 10 distinct page URLs across the homepage, About, Services, Work, Blog listing, Blog article, Cafe/Restaurant service, Case Study and Tala Javaher demo templates. Each URL was measured in mobile and desktop Lighthouse modes. Two priority pages (Blog listing and Tala Javaher demo) were repeated once on both form factors to check whether the main findings reproduced.

The consistent pattern is weaker mobile lab performance. The most significant measured issues are:
1. Blog listing mobile LCP of 5.72–5.82 s, with Lighthouse estimating approximately 511 KiB of image-delivery savings and 76 KiB of unused Google Tag Manager JavaScript.
2. Tala Javaher demo mobile CLS of 0.289–0.349, in the poor range, with mobile performance score 67 and LCP 3.59–3.72 s.
3. Home, About, Contact and Work mobile LCP between 3.00 and 3.82 s, all needing improvement under the LCP lab thresholds.
4. Several pages show common third-party/script and CSS payload opportunities. The redirect audit flag appears on several pages, but conflicts with raw crawl captures reporting HTTP 200 and zero redirects; it is therefore marked unconfirmed and must not trigger a redirect change without a separate trace.

No field-data (CrUX) LCP/INP/CLS values were returned by the measurement provider. Search Console is not connected to the OpenSEO project, and no CrUX API key was configured for this run. This means field data is **not retrieved**, not that CrUX definitively has no data. Lighthouse's lab output returned `inpMs: null`; no lab INP value is claimed.

## Measurement method and limitations

- Tool: OpenSEO hosted site audit with its Lighthouse integration.
- Public Production URLs were measured read-only.
- Form factors: provider-reported `mobile` and `desktop` Lighthouse emulation.
- Collection window: 2026-12-10, approximately 14:22:11Z–14:25:49Z.
- The provider did not expose the exact Lighthouse version/build, device model, viewport dimensions, CPU/network throttling profile, or connection profile in the returned result. These are recorded as **not exposed by provider**, not guessed.
- Each result is one lab run per URL/form factor except Blog listing and Tala Javaher, which were repeated once on both form factors.
- Lab scores and LCP/CLS are synthetic diagnostics, not real-user field percentiles.
- TTFB is included as a lab diagnostic only; it is not a Core Web Vital.
- CrUX field data is not present in the returned Lighthouse result. Project context reports Google Search Console as not connected; no CrUX API key was available. Field LCP/INP/CLS are therefore marked **not retrieved / unavailable in this run**.
- The 10-page root crawl was bounded at 10 pages and stopped at the page limit. It discovered 5 pages in that crawl; other page templates were tested through individual URL-scoped audits. This is a representative sample, not a full-site performance census.

## Lab results

Lighthouse scores are out of 100. LCP is milliseconds; CLS is unitless. INP was not provided by this lab source.

| URL / template | Mobile score | Mobile LCP | Mobile CLS | Desktop score | Desktop LCP | Desktop CLS |
|---|---:|---:|---:|---:|---:|---:|
| `/` Home | 76 | 3,738 ms | 0.144 | 96 | 1,176 ms | 0.013 |
| `/about.html` About | 78 | 3,786 ms | 0.116 | 95 | 1,042 ms | 0.075 |
| `/blog.html` Blog listing, run 1 | 70 | 5,817 ms | 0.010 | 94 | 1,280 ms | 0.0002 |
| `/blog.html` Blog listing, repeat | 71 | 5,725 ms | 0.010 | 85 | 1,712 ms | 0.154 |
| `/cafe-restaurant.html` Cafe/Restaurant | 85 | 3,105 ms | 0.053 | 96 | 1,175 ms | 0.055 |
| `/contact.html` Contact | 79 | 3,822 ms | 0.002 | 95 | 1,237 ms | 0.008 |
| `/work.html` Work/portfolio | 86 | 3,004 ms | 0.000 | 99 | 937 ms | 0.033 |
| `/services.html` Services | 73 | 1,678 ms | 0.081 | 98 | 899 ms | 0.063 |
| `/case-studies/rafting-parsi.html` Case Study | 100 | 1,130 ms | 0.045 | 100 | 321 ms | 0.002 |
| `/blog/hazine-tarahi-site.html` Blog article | 95 | 2,481 ms | 0.105 | 88 | 605 ms | 0.225 |
| `/demos/tala-javaher/` Demo, run 1 | 67 | 3,591 ms | 0.349 | 82 | 1,296 ms | 0.226 |
| `/demos/tala-javaher/` Demo, repeat | 67 | 3,716 ms | 0.289 | 83 | 1,200 ms | 0.226 |

**Field metrics:** LCP, INP and CLS from CrUX/real-user data were not returned. Do not compare the lab LCP/CLS above with field p75 values or describe them as user experience percentiles.

## Reproducibility references

All audit jobs completed with zero Lighthouse failures.

| Audit scope | Audit ID | Started (UTC) | Completed (UTC) | Result |
|---|---|---|---|---|
| Root crawl, 10-page cap, Lighthouse sample | `87300d78-14bd-49e5-99da-132cd3c68a0c` | 14:22:11 | 14:22:55 | Completed; 10 pages crawled; Lighthouse completed 20/20 per job status |
| Work page | `3581c7f0-1967-4ca8-8e22-3df86e5f3292` | 14:23:05 | 14:23:23 | Completed; mobile + desktop |
| Tala Javaher demo, run 1 | `40a651fe-ea9b-45a3-90bd-96357b7c5552` | 14:23:37 | 14:23:57 | Completed; mobile + desktop |
| Services page | `894012b2-6c95-43cc-8fd1-ce2d004b445c` | 14:24:18 | 14:24:41 | Completed; mobile + desktop |
| Rafting Parsi case study | `ba727a84-2a9d-4c61-9f6b-1ded98ae8732` | 14:24:21 | 14:24:39 | Completed; mobile + desktop |
| Blog article | `d45b070e-6d4e-4b14-9d6c-8d27aae95b91` | 14:24:23 | 14:24:47 | Completed; mobile + desktop |
| Blog listing repeat | `e1e859ce-7604-4e49-b746-42eca7b0f3ef` | 14:25:29 | 14:25:46 | Completed; mobile + desktop |
| Tala Javaher demo, repeat | `c1ffc3af-63c8-4802-afa9-c860e062ab34` | 14:25:31 | 14:25:49 | Completed; mobile + desktop |

## Prioritized findings and next actions

### P1 — Blog listing: mobile LCP and image payload
- Repeated mobile LCP: 5.725–5.817 s; performance scores 70–71.
- Lighthouse image-delivery audit estimated 511 KiB savings across blog thumbnails, including `seo-vs-geo.webp`, `google-customer-acquisition.webp` and `digital-investment-roi.webp`.
- Lighthouse estimated 76 KiB unused JavaScript from Google Tag Manager.
- Next: inspect actual rendered image dimensions and responsive candidates; generate right-sized WebP/AVIF variants where appropriate, use responsive `srcset/sizes`, preserve aspect ratios, and defer below-the-fold thumbnails. Review whether GTM tags are required on this page and whether nonessential tags can be delayed. Do not remove analytics without the owner's approval and measurement requirements.

### P1 — Tala Javaher demo: mobile CLS
- Repeated mobile CLS: 0.289–0.349 (poor); performance score 67 on both runs.
- Mobile LCP: 3.591–3.716 s. Desktop CLS is also elevated at 0.226 on both runs.
- Next: record a browser Performance trace and Layout Shift Regions for the page; identify the elements moving during initial load (font swap, product/category images, banners, drawers or injected widgets). Reserve explicit dimensions/aspect ratios for image and media slots and stable space for any dynamically inserted UI. Do not infer the responsible element from the aggregate CLS alone.

### P2 — Home, About, Contact and Work: mobile LCP
- Mobile LCP: Home 3.74 s, About 3.79 s, Contact 3.82 s, Work 3.00 s.
- Work Lighthouse detail estimates 202 KiB unused JavaScript, mostly Google Tag Manager, and flags redirects. The crawl's URL-level capture showed the page returned HTTP 200 with no redirect. Treat the redirect diagnostic as unconfirmed until a full request chain/trace explains it.
- Home also shows unused GTM JavaScript (about 76 KiB estimated), small minification opportunities for the chatbot JS and shared CSS, and a render-blocking CSS request.
- Next: inspect LCP element and its resource priority on each page; verify whether the hero asset is appropriately compressed, sized and preloaded; review third-party tag necessity/consent timing; minify the small shared CSS/JS only after checking deployment and cache-busting impact.

### P2 — Shared CSS, chatbot and font caching
- Lighthouse repeatedly flags approximately 2 KiB potential savings in `assets/css/style.css`, approximately 4 KiB in `raj-chatbot/chatbot.js`, and approximately 11 KiB estimated cache-lifetime savings across fonts/chatbot assets.
- Next: prepare a local-only minified build and cache-header proposal; validate that CSS/JS behavior and versioning remain unchanged. Production cache policy and chatbot changes require separate authorization.

### P3 — Blog article layout stability
- `/blog/hazine-tarahi-site.html` mobile CLS 0.105; desktop CLS 0.225.
- Lighthouse identified the article hero image `assets/img/blog-pic/hazine-tarahi-site.png` as missing explicit width/height.
- Next: set intrinsic width and height (or an equivalent stable aspect-ratio box) for the hero image, then retest. Check whether the desktop layout shift is caused by the same element or a separate font/content shift.

### Leave alone / positive control
- `/case-studies/rafting-parsi.html` scored 100 mobile and desktop in this lab run, with LCP 1.13 s mobile and CLS 0.045. No performance change is justified by this sample.
- Services mobile LCP 1.68 s and CLS 0.081 are within the good thresholds even though the overall Lighthouse performance score is 73. Investigate its main-thread-work diagnostic before making broad changes.

## Unconfirmed diagnostic

Lighthouse's `redirects` audit reported estimated delays on Work, Services, Blog article, Case Study and Tala Javaher. The available URL-level crawl evidence for several of these pages reports HTTP 200, final URL unchanged and zero redirects. The Lighthouse output does not provide a complete redirect chain in its returned issue detail. Therefore this is recorded as **needs independent request-chain verification**, not a confirmed site-wide redirect defect. No redirect rules should be changed based on this finding alone.

## Acceptance and change control

- Representative page templates measured in mobile and desktop lab modes.
- Two priority pages repeated; poor Blog LCP and Tala CLS findings reproduced.
- LCP and CLS reported only where the lab source returned values; INP is explicitly not measured by this lab result.
- Field/CrUX data absence is explicitly recorded as not retrieved, not as a claim of no user data.
- Exact audit IDs and UTC execution windows retained for reproduction.
- Tool version and detailed emulation/network settings were not exposed by the provider and are explicitly marked unknown.
- Prioritized remediation proposals are documented. No source or Production changes were made.
- Any proposed Production performance change remains behind a separate explicit approval gate.

**Disposition: Item 9 measurement and findings documentation COMPLETE for the defined representative sample.** This does not claim a full-site performance census, a CrUX field-data assessment, or completion of any remediation. Task #15 remains open.

## Method references

- [PageSpeed Insights: lab versus field data and CrUX availability](https://developers.google.com/speed/docs/insights/v5/about)
- [CrUX API: 28-day aggregation, dimensions and API-key requirement](https://developer.chrome.com/docs/crux/api)
- [Core Web Vitals thresholds and metrics](https://web.dev/articles/vitals)
