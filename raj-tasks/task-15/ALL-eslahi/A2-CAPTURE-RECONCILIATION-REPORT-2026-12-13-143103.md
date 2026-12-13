# Task 15 / Activity A2 — Corrected Capture Reconciliation

**Capture folder timestamp:** 2026-12-13 14:31:03 (+03:30)  
**Archive summary timestamp:** 2026-12-13 14:33:33 (+03:30)  
**Reference plan:** `planing/eslahi.md` → A2 (93 Canonical Mappings)  
**Owner evidence archive:** `Task15-A2-Corrected-Capture-20261213-143103.zip`  
**Archive size:** 923,833 bytes  
**Archive SHA-256:** `49f58f5788561ead293fbde6a69dce1466a03412593be495202e229c5e5f9350`

> This report supersedes the earlier partial-capture conclusions for the 2026-12-13 12:12 capture. The earlier report remains historical evidence and is not deleted.

## 1. Capture integrity and approved scope

The owner-run PowerShell 5.1 capture validated the original 93-row mapping matrix before sending requests. It requested 112 unique URLs: 93 source URLs plus 19 target URLs that fell within the approved scope.

Approved request scope was strictly `https://rajtm.ir/demos/`. The 74 remaining target URLs (73 `rajindustrial.ir` targets and one `demos.rajtm.ir` target) were retained as mapping data and were **not requested**. Redirects outside the approved host/path were recorded and blocked.

The ZIP contains:
- `SUMMARY.txt`;
- `A2-CANONICAL-DECISION-MATRIX-INPUT.csv`;
- `A2-PAIR-COMPARISON.csv` (93 rows);
- `A2-PAIR-COMPARISON.json`;
- `A2-URL-CAPTURES.csv` (112 rows);
- `A2-URL-CAPTURES.json`;
- 112 raw HTML response files.

## 2. Capture results

| Measure | Observed |
|---|---:|
| Canonical mapping rows | 93 |
| Source URLs requested | 93 |
| In-scope target URLs requested | 19 |
| Unique URLs requested | 112 |
| Out-of-scope targets not requested | 74 |
| HTTP 200 | 106 |
| HTTP 3xx | 2 |
| HTTP 4xx | 4 |
| HTTP 5xx | 0 |
| Transport errors after retries | 0 |
| Redirects blocked for leaving approved scope | 2 |
| Raw HTML files | 112 |
| Pair-comparison rows | 93 |

Source responses: 92 returned HTTP 200 and RI7-025 returned HTTP 404. No source redirect was recorded.

For the 19 in-scope targets: 14 ended in HTTP 200, three returned HTTP 404 (RI7-017, RI7-119, RI7-121), and two returned HTTP 301 whose Location was `https://rajtm.ir/work.html` (RI7-038, RI7-039). Those two redirects were blocked because `/work.html` is outside the approved `/demos/` path. The capture did not follow them.

The 14 target HTTP-200 results include redirected aliases. The response and final URL in the pair table must be interpreted together; a 200 final response does not mean the requested alias itself returned 200 without redirect.

## 3. Group-level reconciliation

### 3.1 73 CROSS_DOMAIN_RAJINDUSTRIAL mappings

- All 73 source URLs returned HTTP 200.
- For 72/73 rows, the current source canonical captured in the ZIP matches the recorded `https://rajindustrial.ir/` target for that row.
- Exception: **RI7-044**. The source `https://rajtm.ir/demos/raj-industrial/` currently declares `https://rajtm.ir/demos/raj-industrial` (same-host, no trailing slash), while the mapping records `https://rajindustrial.ir/`.
- None of the 73 external targets was requested. Their HTTP status, final URL, canonical, robots, indexability, content, and entity equivalence remain **NOT TESTED under the approved scope**.

The 72 source-canonical matches confirm what the source pages currently declare; they do not prove that the external destinations are live, indexable, equivalent, or owned/controlled as assumed.

### 3.2 19 SAME_HOST_DEMO mappings

- All 19 source URLs were captured: 18 returned HTTP 200 and RI7-025 returned HTTP 404.
- All 19 target URLs were requested.
- Target outcomes: 14 HTTP 200, three HTTP 404, and two scope-blocked HTTP 301 responses.
- **11 pairs have identical source/target response SHA-256 hashes.** This is byte-level identity of the captured responses only; it is not, by itself, proof of business/entity equivalence or owner intent.
- Eight rows require specific review because the requested target is unavailable, redirects to a different page, or otherwise conflicts with the source/mapping.

#### Same-host row-by-row evidence

| ID | Source → recorded target | Current source canonical | Target result | Capture interpretation |
|---|---|---|---|---|
| RI7-012 | `/ambra/` → `/ambra-eyewear/` | `/ambra/` | 301 → `/ambra/`, final 200; identical hash | Alias resolves to source. Source is now self-canonical, unlike the recorded mapping. |
| RI7-014 | `/ambra/shop.html` → `/ambra-eyewear/shop.html` | `/ambra-eyewear/shop.html` | 301 → `/ambra/`, final 200; different hash | The shop source HTML (title/H1/body) differs from the Ambra homepage response. The mapped shop target does not resolve to a shop page in this capture. |
| RI7-015 | `/arka-phone/` → `/mobile/` | `/mobile/` | 301 → `/arka-phone/`, final 200; identical hash | Canonical points to an alias that redirects back to the source. |
| RI7-016 | `/ashpazkhaneh/` → `/khaneh/` | `/ashpazkhaneh/` | 301 → `/khanehno/`, final 200; different hash | Source is the Naghsh-o-Mazeh food demo; target resolves to the Khanehno real-estate demo. Different page/entity signals. |
| RI7-017 | `/banafsheh/` → `/banfseh-cafe/` | `/banfseh-cafe/` | 404 | Source is live; mapped target is 404. |
| RI7-020 | `/darokhaneh/` → `/mehrgan-pharmacy/` | `/darokhaneh/` | 301 → `/darokhaneh/`, final 200; identical hash | Alias resolves to source; source is self-canonical. |
| RI7-024 | `/elora-beauty/` → `/elora/` | `/elora/` | 301 → `/elora-beauty/`, final 200; identical hash | Alias resolves to source; source canonical points to the redirecting alias. |
| RI7-025 | `/industrial-demo/` → `/fooladin/` | Not available (source 404) | 200 at `/fooladin/` | Source mapping URL is 404 while target is a live Fooladin demo; source-side canonical cannot be assessed. |
| RI7-031 | `/kid-learning/` → `/jastokhiz/` | `/jastokhiz/` | 301 → `/kid-learning/`, final 200; identical hash | Alias resolves to source; source canonical points to the redirecting alias. |
| RI7-038 | `/men-barber/` → `/boresh-grooming/` | `/men-barber/` | 301 blocked; Location `/work.html` | Target leaves approved `/demos/` scope and was not followed. |
| RI7-039 | `/ood/` → `/nocturne/` | `/ood/` | 301 blocked; Location `/work.html` | Target leaves approved `/demos/` scope and was not followed. |
| RI7-041 | `/pottery/` → `/charkh-gel/` | `/pottery/` | 301 → `/pottery/`, final 200; identical hash | Alias resolves to source; source is self-canonical. |
| RI7-043 | `/rahgozar/` → `/rahgozar` | `/rahgozar` (no slash) | 301 → slash URL, final 200; identical hash | URL normalization mismatch: requested no-slash variant redirects to slash final URL, while canonical omits slash. |
| RI7-117 | `/risheh/` → `/risheh` | `/risheh/` | 301 → slash URL, final 200; identical hash | No-slash alias resolves to source slash URL. |
| RI7-118 | `/roastkhaneh/` → `/coffee/` | `/roastkhaneh/` | 301 → `/roastkhaneh/`, final 200; identical hash | Alias resolves to source; source is self-canonical. |
| RI7-119 | `/saharkhiz/` → `/pache-khoone/` | `/pache-khoone/` | 404 | Source is live; mapped target is 404. |
| RI7-120 | `/shekofeh/` → `/shokoufe-khane/` | `/shokoufe-khane/` | 301 → `/shekofeh/`, final 200; identical hash | Alias resolves to source; source canonical points to the redirecting alias. |
| RI7-121 | `/shoko/` → `/shoko-cafe/` | `/shoko-cafe/` | 404 | Source is live; mapped target is 404. |
| RI7-133 | `/voltage/` → `/gaming-shop` | `/gaming-shop` | 301 → `/voltage/`, final 200; identical hash | Canonical points to an alias that redirects back to source. |

The 11 byte-identical pairs are: **RI7-012, RI7-015, RI7-020, RI7-024, RI7-031, RI7-041, RI7-043, RI7-117, RI7-118, RI7-120, RI7-133**.

### 3.3 RI7-132 — CROSS_SUBDOMAIN

Source `https://rajtm.ir/demos/volta/` returned HTTP 200 and currently declares a self-canonical at `https://rajtm.ir/demos/volta/`. The recorded target is `https://demos.rajtm.ir/volta/`, which was not requested because it is outside the approved host scope. The cross-subdomain relationship and entity equivalence remain unverified.

## 4. Canonical alignment summary

Across all 93 rows, the current source canonical matches the recorded target in **83/93** cases:
- CROSS_DOMAIN_RAJINDUSTRIAL: 72/73;
- SAME_HOST_DEMO: 11/19;
- CROSS_SUBDOMAIN: 0/1.

The ten mismatches are RI7-012, RI7-016, RI7-020, RI7-025 (source 404/no canonical), RI7-038, RI7-039, RI7-041, RI7-044, RI7-118, and RI7-132. The 83/93 comparison is URL-string alignment against the recorded mapping, not a pass/fail judgment about whether the mapping is correct.

## 5. Interpretation limits

1. This is an owner-run, read-only snapshot at the timestamps above.
2. HTTP status and redirect evidence apply only to the exact requested URL at capture time.
3. The 74 external targets were deliberately not requested; no destination status or indexability is inferred.
4. SHA-256 equality establishes identical captured bytes only. Different hashes do not, by themselves, prove different underlying business ownership; the pair-level text/title/H1 observations are review signals.
5. The capture is raw HTML, not a browser-rendered DOM or functional test. Client-side behavior and rendered equivalence remain unverified.
6. Empty meta robots or X-Robots-Tag fields mean no value was captured in that field; they do not independently establish a complete indexability result.
7. No owner decision about project identity, alias intent, migration policy, or domain ownership is inferred.

## 6. Required next actions

1. Obtain owner/management decisions on the 73 cross-domain migration/path-parity relationships. Keep all external target URLs unrequested unless the owner explicitly revises the approved scope.
2. Resolve RI7-044 (source canonical differs from recorded external target) and RI7-132 (source now self-canonical; mapped cross-subdomain target untested).
3. Review the eight same-host exceptions: RI7-014, RI7-016, RI7-017, RI7-025, RI7-038, RI7-039, RI7-119, RI7-121.
4. Obtain owner intent for the 11 byte-identical alias/redirect pairs; decide whether the existing canonical/redirect relationship is intentional. Do not change production settings as part of this evidence pass.
5. Confirm whether the no-slash canonical in RI7-043 is intentional under the site's URL normalization policy.
6. If additional destination testing is required, request a separately approved scope before any out-of-scope host is queried.

## 7. Status

**A2: IN PROGRESS — 112/112 APPROVED URL REQUESTS CAPTURED; 93/93 MAPPINGS RECONCILED; OWNER INTENT AND 74 OUT-OF-SCOPE TARGETS REMAIN UNRESOLVED.**

No Production change, Deploy, canonical/redirect/robots edit, Search Console indexing request, Issue comment, or Project Board change was made.
