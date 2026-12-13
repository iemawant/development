# Activity A2 — Capture Reconciliation Report
**Date:** 2026-12-13  
**Owner-run capture timestamp:** 2026-12-13 12:12:39 +03:30  
**Reference plan:** `planing/eslahi.md` → A2 (93 Canonical Mappings)  
**Evidence folder:** `ALL-eslahi/Task15-A2-Capture-20261213-120512/`

## 1. Capture integrity and coverage
The owner-run PowerShell capture reports 93 mappings, 186 unique requested URLs, 186 capture rows, and 78 errors. The uploaded folder contains `SUMMARY.txt`, `A2-PAIR-COMPARISON.csv`, `A2-PAIR-COMPARISON.json`, `A2-URL-CAPTURES.csv`, and 108 actual HTML response files (plus `.gitkeep`). The 108 HTML files correspond to 92 successful source captures and 16 successful target captures.

| Metric | Observed |
|---|---:|
| Mapping pairs | 93 |
| Source responses HTTP 200 | 92 |
| Source responses HTTP 404 | 1 |
| Target responses HTTP 200 | 16 |
| Target responses HTTP 404 | 3 |
| Target captures blocked by transport error | 74 |
| Source captures with error | 1 |
| Total reported errors | 78 |

The error arithmetic is 74 target transport failures + 3 target HTTP 404 + 1 source HTTP 404 = 78. The 74 transport failures include all 73 `CROSS_DOMAIN_RAJINDUSTRIAL` targets and the `RI7-132` cross-subdomain target. Their error text is `The underlying connection was closed: An unexpected error occurred on a send.` This is a capture/transport failure, not evidence that the remote pages are down or return an HTTP error.

## 2. Group-level reconciliation
- **73 CROSS_DOMAIN_RAJINDUSTRIAL:** all 73 source pages returned HTTP 200 and their captured canonical values point to the corresponding `https://rajindustrial.ir/` target paths. All 73 target requests failed at the transport layer, so target status, target canonical, target robots, and target indexability remain unverified. Path parity is observed in the supplied mapping, but it does not establish content equivalence or owner intent.
- **19 SAME_HOST_DEMO:** all 19 source URLs were captured; 16 target URLs returned HTTP 200 and 3 returned HTTP 404. One source URL returned HTTP 404. Several target pages redirect or canonicalize to a third URL (including the site Work page), and some source canonicals point to a different target than the mapping row. These are review signals, not authorization to rewrite canonicals.
- **RI7-132 CROSS_SUBDOMAIN:** source `https://rajtm.ir/demos/volta/` returned HTTP 200 and its canonical points to `https://demos.rajtm.ir/volta/`; the target request failed at transport level. Whether the two URLs represent the same asset/entity remains unestablished.

## 3. Specific same-host exceptions requiring attention
| Finding | Source result | Target result | Evidence-based observation |
|---|---|---|---|
| RI7-012 | 200; canonical self | 200; final URL/canonical resolve to `/demos/ambra/` | Source and target HTML SHA-256 match. The target alias resolves to the source page; this supports byte identity of the captured responses, not independent ownership intent. |
| RI7-014 | 200; source canonical points to `/demos/ambra-eyewear/shop.html` | 200; target final URL and canonical point to `/demos/ambra/` | Shop URL pair does not resolve as a matching shop-to-shop page in this capture. Inspect redirect chain/configuration and owner intent. |
| RI7-015 | 200; canonical points to `/demos/mobile/` | 200; canonical points to `/demos/mobile/` | Source and target hashes match; likely same served response, but owner intent still required. |
| RI7-016 | 200; self-canonical | 200; canonical points to `/demos/khanehno/` | Target mapping URL is `/demos/khaneh/`; canonical differs from requested target. Content/entity equivalence not proven. |
| RI7-017 | 200; canonical points to `/demos/banfseh-cafe/` | 404 | Target unavailable in this capture; do not infer intended replacement. |
| RI7-020 | 200; canonical self | 200; final URL/canonical resolve to `/demos/darokhaneh/` | Source and target hashes match; target alias resolves back to source. |
| RI7-024 | 200; canonical points to `/demos/elora/` | 200; canonical points to `/demos/elora/` | Source and target hashes match. |
| RI7-025 | 404 | 200; canonical self | Source mapping URL is unavailable; verify source path/mapping provenance. |
| RI7-031 | 200; canonical points to `/demos/jastokhiz/` | 200; canonical points to `/demos/jastokhiz/` | Source and target hashes match. |
| RI7-038 | 200; canonical self | 200; final URL/canonical point to `/work.html` | Target does not resolve as an independent demo page in the captured response. |
| RI7-039 | 200; canonical self | 200; final URL/canonical point to `/work.html` | Target does not resolve as an independent demo page in the captured response. |
| RI7-041 | 200; canonical self | 200; canonical points to `/demos/pottery/` | Source and target hashes match; target canonical points back to source. |
| RI7-043 | 200; canonical is no-slash URL | 200; canonical is no-slash URL | Both requested variants final-resolve to slash URL, but canonical values omit trailing slash; review URL normalization. |
| RI7-119, RI7-121 | Source 200; target 404 | Target request returned HTTP 404. | Verify intended target path and mapping provenance. |
| RI7-044–RI7-116 (cross-domain group IDs) | Source results recorded in pair CSV | Target capture failed for all 73 cross-domain mappings | See group-level limitation above. |
| RI7-132 | Source 200; canonical points to cross-subdomain target | Target capture transport failure | Target and entity equivalence remain unverified. |

The 11 mappings with matching source/target SHA-256 values are RI7-012, RI7-015, RI7-020, RI7-024, RI7-031, RI7-041, RI7-043, RI7-117, RI7-118, RI7-120, and RI7-133. Hash equality is byte-level evidence only.

## 4. Interpretation limits
1. The capture is an owner-run snapshot at the stated timestamp, not an independent continuous monitor.
2. An HTTP 404 is an observed response for that exact request at that time; it does not prove that the mapping itself is conceptually invalid.
3. A transport exception is not an HTTP status. No target HTTP status or canonical may be inferred for the 74 failed requests.
4. Matching SHA-256 values show identical captured bytes only. Different hashes do not prove non-equivalence. Rendered content, page purpose, business/entity identity, and owner intent still require review.
5. The capture includes raw HTML and H1 counts, but does not establish the rendered DOM for client-rendered pages.
6. Empty robots/X-Robots fields mean the capture did not report a value; they are not by themselves a complete indexability determination.

## 5. Required next actions
1. Re-run only the 74 target URLs that failed at transport level, preferably in smaller batches with retry/backoff and a per-host connection strategy; do not recrawl the 92 successful sources.
2. For the 19 same-host mappings, resolve the 4xx cases and the observed redirect/canonical-to-third-URL cases before any recommendation to change canonical or redirect.
3. Review rendered page content/entity for representative pairs and every exceptional pair; do not use SHA-256 as the equivalence decision.
4. Obtain explicit owner/manager decision on the intended canonical policy for each same-host alias and the cross-domain Raj Industrial migration/path-parity group.
5. Re-capture RI7-132 target separately.
6. Keep all Production changes, deployments, redirects, canonical edits, robots edits, indexing requests, Issue comments, and Board changes at zero unless separately authorized.

## 6. Status
**A2: IN PROGRESS — CAPTURE PARTIALLY COMPLETE / TARGET RECAPTURE AND OWNER DECISIONS REQUIRED.**

The 93-row matrix has been updated with the observed capture values and explicit transport-blocked states. No canonical or redirect was changed. No Task #15 comment or Project Board update was made.
