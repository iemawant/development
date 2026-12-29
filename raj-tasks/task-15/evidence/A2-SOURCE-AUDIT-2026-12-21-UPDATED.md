# Task 15 — A2 Raj Industrial Current Source Audit (Revision 2)

**Review date:** 2026-12-21  
**Repository:** `iemawant/development`  
**Reviewed branch commit:** [`450eb85c691f6490627cc87a8979e5a7225d7813`](https://github.com/iemawant/development/commit/450eb85c691f6490627cc87a8979e5a7225d7813)  
**Source folder:** [`raj-tasks/task-15/21-DEC-in-progress/`](https://github.com/iemawant/development/tree/450eb85c691f6490627cc87a8979e5a7225d7813/raj-tasks/task-15/21-DEC-in-progress)  
**Controlling A2 matrix:** [A2-CANONICAL-DECISION-MATRIX.csv](../ALL-eslahi/A2-CANONICAL-DECISION-MATRIX.csv)  
**Inventory:** [A2-SOURCE-PACKAGE-INVENTORY-2026-12-21.csv](A2-SOURCE-PACKAGE-INVENTORY-2026-12-21.csv)

> This revision supersedes the earlier A2 audit of the nested `raj-inustrial-source` snapshot. The user identified that earlier snapshot as outdated. The current package is at the folder root and is the only source used for this revision. The prior report and patch artifacts are retained as history, not current instructions.

## 1. Executive result

**A2 current source result:** `73/73` approved mapping pages are present and their source canonical tags now match the owner-approved self-canonical URL pattern. The prior claim that 72 pages still canonicalized to `rajindustrial.ir` is superseded.

- Current tree: **212 entries = 130 files + 82 directories**.
- Files: **76 HTML, 13 JSON, 2 PHP, 2 JavaScript, 1 CSS, 1 XML sitemap, 2 TXT, 11 WOFF2, 9 JPG, 8 WEBP, 2 PDF, 1 SVG, 1 webmanifest, 1 .gitkeep**.
- The A2 cohort RI7-044–RI7-116 contains **73 routes**; all 73 have corresponding HTML files.
- Three HTML files are outside that 73-row cohort: Persian 404, English 404, and the English insight article `/en/insights/structuring-technical-product-catalogues-b2b/`.
- All **76/76 HTML files** inspected contain exactly one canonical tag and exactly one H1.
- The canonical in each inspected HTML file points to its corresponding `https://rajtm.ir/demos/raj-industrial/...` route. The root canonical includes its trailing slash.
- No `rajindustrial.ir` reference was found in the 76 HTML files inspected.
- All **13/13 JSON files** parse as valid JSON.
- No live/Production request or test is represented by these repository-source results.

## 2. Version and change reconciliation

The current branch head is `450eb85c691f6490627cc87a8979e5a7225d7813`. Compared with the prior recorded head `dca1936d340c1ae0fc83e1e9901a7ff59923d3aa`, GitHub reports six commits ahead, zero behind.

The source package was moved from the old nested path `21-DEC-in-progress/raj-inustrial-source/` to the root of `21-DEC-in-progress/`. The comparison reports 76 HTML files with tag-level changes (1,320 changed lines in aggregate), a one-line change in `config/site-config.js`, and the other source assets/content mostly as unchanged renames. The supplied `sitemap.xml` and `robots.txt` were renamed without content changes; they still contain the old host. This confirms why the prior nested-source audit must not be used as current evidence.

## 3. Canonical and HTML structure

The controlling owner policy remains: each mapped page is independent, preserves its language and nested path, and uses its own exact final URL as self-canonical; no redirect change is authorized by that decision.

Source inspection confirms:
- RI7-044 root: `https://rajtm.ir/demos/raj-industrial/`.
- RI7-045–RI7-116: the corresponding path under `https://rajtm.ir/demos/raj-industrial/`.
- All 73 matrix routes exist in the source tree.
- The extra English insight article exists and self-canonicalizes to its own demo URL, but it has no RI7-044–RI7-116 row. Keep it separately tracked; do not silently change the approved cohort count.
- Both 404 HTML files also have one self-canonical and one H1. Their indexability is a separate policy question, not part of the 73-page A2 canonical cohort.

Representative Persian and English home, contact, assessment, and catalogue pages were inspected for canonical, hreflang, Open Graph and JSON-LD URL patterns. Those representative tags point to the demo host/base path; no legacy host string was found in any of the 76 HTML files. This is source inspection, not schema-validator or browser-render validation.

## 4. Sitemap and robots — unresolved source mismatch

The current package sitemap contains:
- **74 unique `loc` URLs**;
- **222 alternate declarations**: 74 each for `fa`, `en`, and `x-default`;
- all 74 `loc` values use `https://rajindustrial.ir`;
- all `lastmod` values are `2026-11-12`.

The 74 sitemap routes correspond to the 73 A2 matrix routes plus the additional English insight article. The HTML canonical host is now `rajtm.ir/demos/raj-industrial`, so the sitemap is not aligned with the current HTML source.

The package `robots.txt` still declares `Sitemap: https://rajindustrial.ir/sitemap.xml`. If this package is deployed only below `/demos/raj-industrial/`, that file is not the host-root `/robots.txt`; the authoritative host-level robots file and sitemap URL must be handled at the hosting root. Do not treat this subdirectory file as proof of the host's live robots policy.

**Required decision:** confirm whether the additional English insight URL remains in the migration/sitemap scope. It currently exists in both source and sitemap and self-canonicalizes, but it is not one of the 73 approved A2 rows.

## 5. Deployment-path and asset findings

### 5.1 Homepage stylesheets

The root `index.html` references:
- `styles.css` — no such file exists in the supplied package tree;
- `/assets/rajh-demo.css` — no such file exists in the supplied package tree and the leading slash resolves from the host root, not the demo subdirectory;
- `assets/css/styles.css` — present in the package.

This is a **source-package dependency finding**, not proof that the two missing files return 404 on Production; the live host was not tested. Confirm whether these are intentional host-level stylesheets or stale references before release.

### 5.2 Web manifest

`site.webmanifest` uses `start_url: "/"` and icon `/favicon.svg`. Those are host-root paths. If the manifest is served from the demo subdirectory, the PWA launch target and icon can resolve outside the demo. Align them with the actual deployment base path or explicitly confirm that the host-root targets are intentional.

### 5.3 Central deployment config

`config/site-config.js` declares:
- `siteUrl: https://rajtm.ir/demos/raj-industrial` (without trailing slash, as its comment specifies);
- `basePath: ""`;
- `phpContactEndpoint: "/api/contact.php"`;
- `phpStatusEndpoint: "/api/contact.php?action=status"`.

The reviewed `assets/js/main.js` does **not** read `basePath`, `phpContactEndpoint`, or `phpStatusEndpoint`. The contact forms instead provide relative `data-endpoint` values (`../api/contact.php` and `../../api/contact.php`), which resolve to the package's `api/contact.php` from the Persian and English contact routes. Therefore the config values are latent deployment inconsistencies, not proof that the current form code calls the wrong endpoint.

### 5.4 Contact endpoint

The PHP endpoint is present. Its config currently sets `enabled = false`, with blank recipient and sender addresses; the central JS config also leaves contact channels unverified/null. The form code has an explicit offline fallback and does not claim successful delivery when mail is not configured. Treat this as an intentionally disabled operational feature until official mail settings are supplied, not as a verified email-delivery capability. PHP runtime, mail transport and browser form submission were not tested.

## 6. Content, assets and implementation shape

- All 13 JSON content/config files parsed successfully.
- The package includes the CSS file, fonts, image assets, two sample PDF downloads, SVG favicon, JS and PHP endpoints listed in the inventory.
- The tree contains no obvious Node package/build manifest; the package appears to be a static HTML/CSS/JS site with optional PHP contact handling. This is a repository observation, not a deployment architecture confirmation.
- Internal navigation is predominantly relative in the inspected representative pages. A full HTTP/link crawl was not performed; do not infer every asset or destination is reachable from source presence alone.

## 7. Superseded artifacts and safe handling

Do **not** run `A2-APPLY-LOCAL-SOURCE-PATCH.ps1` or use `A2-SOURCE-PATCH-MANIFEST-2026-12-21.csv` as a current patch plan. They were generated from the stale nested snapshot and would apply obsolete canonical edits. They are retained for audit history only. No canonical patch is required in the current 73-page source cohort based on this source review.

## 8. Task 15 status and next actions

| Work item | Current status | Next action |
|---|---|---|
| A2 — RI7-044–RI7-116 canonical source | `SOURCE_MATCH_73_OF_73` | No canonical patch to these 73 source files. Production recapture remains separate. |
| Sitemap / robots | `SOURCE_MISMATCH_OPEN` | Decide the extra English URL; review the prepared local-only 74-URL sitemap candidate, confirm the extra English URL's scope, and resolve host-root robots placement. |
| Homepage CSS | `DEPENDENCY_REVIEW_REQUIRED` | Confirm whether missing root CSS references are intentional host dependencies; do not assume live 404. |
| Web manifest | `SUBDIRECTORY_PATH_REVIEW_REQUIRED` | Confirm desired PWA start URL and icon path for demo deployment. |
| Contact configuration | `DISABLED_BY_CONFIG` | Official mail recipient/sender and verified contact channels are needed only if live form delivery is required. |
| 10 same-host candidate rows | `SEPARATE_SOURCE_REQUIRED` | Current Raj Industrial package does not replace source/diff/rollback evidence for RI7-014/015/017/024/031/043/119/120/121/133. |
| C1 | `MANAGEMENT_DISPOSITION_REQUIRED` | Await explicit decision; no H1 retest. |
| C2 | `BLOCKED_TRACE_REQUIRED` | Await Blog Hub LCP and Tala CLS Chrome Performance traces. |

**Overall A2:** `CURRENT_SOURCE_CANONICALS_MATCHED / DEPLOYMENT_ARTIFACTS_RECONCILIATION_OPEN / PRODUCTION_NOT_RECAPTURED`.

No source package files, live Production files, redirects, canonical settings, sitemap/robots on the host, Search Console, issue status or Team Board state were changed by this audit. No Team Board comment was posted.


## Owner disposition reconciliation and independent static verification — 2026-12-29

This addendum supersedes only the open-decision wording in Sections 4–5 and 8 above; the original source-audit findings and their historical context are retained.

### Owner decisions now recorded
- The additional English insight URL is explicitly accepted in the Raj Industrial sitemap scope and remains in the 74-URL candidate. It is not a new row in the approved 73-page A2 canonical cohort.
- The owner confirms that both stylesheet dependencies absent from the archived source package are present on hosting and that the deployed site renders correctly. This remains owner-reported evidence; no CSS patch is indicated.
- PWA scope is explicitly `PWA_NOT_REQUIRED`; no manifest modification or installability work is required.
- The owner confirms that host-root `sitemap.xml` and `robots.txt` are located at the hosting document root and open successfully. Their raw live response bodies and headers were not independently captured in the available evidence.
- The ten Same-host pairs have owner dispositions `KEEP_AS_IS / SELF_CANONICAL_CONFIRMED`; the exact hrefs were visually checked by the owner but are not separately archived. No additional owner decision or canonical patch is required.

### Independent static QA of the prepared candidate
The local-only candidate `A2-SITEMAP-CANDIDATE-LOCAL-2026-12-21.xml` was re-read and checked against the current source tree on 2026-12-29:
- 74 `loc` entries; 74 unique.
- 222 alternate links: 74 `fa`, 74 `en`, and 74 `x-default`.
- 74 unique alternate targets; no duplicate `loc` or alternate target.
- All 74 `loc` URLs and all 222 alternate `href` targets map to HTML files in the current source tree (0 missing).
- All `loc` URLs use `rajtm.ir`; all `lastmod` values remain `2026-11-12` and were not refreshed or fabricated.
- This is a repository/source mapping check only. The candidate is not deployed; no live sitemap/robots body, HTTP header, Search Console state, or indexation outcome is inferred.

### Current A2 disposition
`73/73` approved source canonical mappings remain matched. The English URL scope, stylesheet hosting presence, PWA requirement, and host-root file placement have owner dispositions and must not be re-asked as open decisions. Remaining evidence limitations are independent Production recapture of the 73-page cohort and independent raw-body/header capture of the live root sitemap and robots responses, if required for final acceptance. No source, hosting, Production, Search Console, Issue, or Board change was made by this addendum.
