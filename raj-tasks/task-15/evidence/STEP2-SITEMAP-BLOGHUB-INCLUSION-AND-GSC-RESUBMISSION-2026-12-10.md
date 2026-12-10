# Task 15 — Step 2 closure: Blog Hub sitemap inclusion and Search Console resubmission

**Date:** 2026-12-10  
**Plan item:** 2 — Refresh Sitemap, Robots and the three Blog Hub candidates  
**Repository scope:** `iemawant/development/raj-tasks/task-15/`  
**Production / Search Console provenance:** owner-reported; no assistant-side hosting or Search Console session was used.

## Decision and owner-reported action

The owner confirmed that management approved inclusion of all three Blog Hub articles in the production sitemap. Following that approval, the owner:

1. Added all three URLs to the existing `https://rajtm.ir/sitemap.xml` `urlset`, using the established `<url>` entry structure (`loc`, `lastmod`, `changefreq`, `priority`).
2. Published/updated the production sitemap.
3. Resubmitted `sitemap.xml` in Google Search Console.
4. Confirmed that the previously observed sitemap URL-count discrepancy was resolved.

These production and Search Console actions, including resolution of the displayed count issue, are recorded as **owner-confirmed**, not independently verified by the assistant. The full sitemap text supplied in the conversation contains 53 `<loc>` entries: 10 main-site pages, 8 demo landing pages, 26 earlier blog articles, 3 newly included Blog Hub articles, and 6 Case Studies.

## URLs approved and added

- [https://rajtm.ir/blog/hazine-tarahi-site.html](https://rajtm.ir/blog/hazine-tarahi-site.html) — RI7-151
- [https://rajtm.ir/blog/menu-online-ya-site-cafe.html](https://rajtm.ir/blog/menu-online-ya-site-cafe.html) — RI7-152
- [https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html](https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html) — RI7-153

The entries follow the existing sitemap pattern. The supplied sitemap uses `2026-10-24` as `lastmod` for these three entries; this value is preserved as owner-supplied content and has not been independently checked against each page's actual last modification date. `lastmod` should represent the true modification date, not merely the date the URL was added to the sitemap.

## Evidence chain

### Prior technical capture (owner-run, reviewed)

The 2026-12-10 capture folder `Task15-Priority-Audit-20261210-115124` and report [STEP2-SITEMAP-ROBOTS-BLOGHUB-CAPTURE-2026-12-10.md](STEP2-SITEMAP-ROBOTS-BLOGHUB-CAPTURE-2026-12-10.md) documented the pre-change state:

- Sitemap and robots.txt each returned HTTP 200.
- Sitemap contained 50 `loc` entries; the capture README reported 50 unique URLs and zero duplicates.
- Each of the three target articles returned HTTP 200, zero redirects, one self-canonical, `index, follow`, one H1 and one detected BlogPosting JSON-LD type.
- All three were linked from `/blog.html`; Hazine and Menu also had contextual article cross-links.
- All three were absent from the captured 50-URL sitemap, producing RI7-151 through RI7-153 as sitemap-coverage findings pending management intent.

### Approval and deployment disposition

- Management's explicit inclusion decision was relayed by the owner on 2026-12-10.
- The owner reports all three entries were added to the production sitemap and the sitemap was resubmitted in Google Search Console.
- The owner reports that the Search Console URL-count discrepancy was resolved after the update.
- The user-provided complete sitemap text contains 53 `<loc>` entries after the addition (50 prior entries + 3 approved articles).

## Scope and limitations

- No direct production HTTP fetch, XML parser run, duplicate check against the live response, or Search Console account inspection was performed by the assistant after deployment.
- No Search Console success-state screenshot/export was provided in this step; the resubmission and count resolution are owner-confirmed.
- Sitemap submission/URL discovery does **not** prove that Google has indexed the pages. URL Inspection/indexation evidence remains a separate workstream and must not be inferred from sitemap membership.
- The earlier robots.txt capture remains the current documented evidence; this step did not change robots.txt.
- No article HTML, canonical, robots directive, schema, or other production setting was changed as part of this step.

## Outcome

**Plan item 2: COMPLETE for the defined scope, based on reviewed 2026-12-10 capture plus explicit management decision and owner-reported production/Search Console update.** RI7-151–RI7-153 are recorded as owner-reported resolved for sitemap coverage. They do not establish Google indexation.

**Next active plan item:** 3 — read-only recheck of the four Tala Javaher subpages, preserving their existing `noindex` directives until a separate explicit owner/management indexability decision is recorded.

Task #15 remains **IN PROGRESS**. No Issue closure or Done transition is requested.
