# A2 — Local Sitemap Candidate Review

**Date:** 2026-12-21  
**Source commit:** `450eb85c691f6490627cc87a8979e5a7225d7813`  
**Candidate:** [A2-SITEMAP-CANDIDATE-LOCAL-2026-12-21.xml](A2-SITEMAP-CANDIDATE-LOCAL-2026-12-21.xml)  
**Status:** `LOCAL_CANDIDATE_ONLY / OWNER_SCOPE_CONFIRMATION_REQUIRED / NOT_DEPLOYED`

## Source and transformation

The candidate was generated from the current package `sitemap.xml` by replacing the legacy origin `https://rajindustrial.ir` with `https://rajtm.ir/demos/raj-industrial`. Paths, XML structure, `lastmod` values and hreflang pairings were otherwise preserved.

## Validation

- Source sitemap locs: 74; unique locs: 74.
- Source hreflang declarations: 222; language counts: {"fa":74,"en":74,"x-default":74}.
- Every source loc maps to an HTML file in the current package: PASS (0 missing).
- Every hreflang href maps to an HTML file in the current package: PASS (0 missing).
- Candidate locs: 74; unique: 74.
- Candidate hreflang counts: {"fa":74,"en":74,"x-default":74}.
- Candidate origin: `https://rajtm.ir/demos/raj-industrial`.
- One English insight URL `/en/insights/structuring-technical-product-catalogues-b2b/` is present in the source sitemap and source tree but is outside the 73-row A2 matrix. It was preserved in this candidate rather than silently removed or added to the matrix.

## Decision and limits

This is a **local review artifact only**. It does not modify the source `sitemap.xml`, the live site, host-root `robots.txt`, or Search Console. Before adoption, the owner must confirm the extra English URL's scope and the authoritative host-root sitemap/robots placement. The `lastmod` date remains the source value `2026-11-12`; it was not fabricated or refreshed.

No sitemap submission, URL Inspection, indexing request, deploy, Production change, Issue comment or Team Board transition was made.
