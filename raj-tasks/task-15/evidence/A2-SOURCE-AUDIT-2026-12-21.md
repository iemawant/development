> **SUPERSEDED — HISTORICAL ONLY (2026-12-21).** The source snapshot audited in this file was later identified by the owner as outdated. The current package is at `21-DEC-in-progress/` root and is audited in [A2-SOURCE-AUDIT-2026-12-21-UPDATED.md](A2-SOURCE-AUDIT-2026-12-21-UPDATED.md). Do not use this report or its patch artifacts as current source truth.

# Task 15 — A2 Editable Source Audit
Date: 2026-12-21
Source package: [raj-inustrial-source](../21-DEC-in-progress/raj-inustrial-source)
Controlling decision matrix: [A2-CANONICAL-DECISION-MATRIX.csv](../ALL-eslahi/A2-CANONICAL-DECISION-MATRIX.csv)
Prior reconciliation: [A2 93-row final reconciliation](../ALL-eslahi/A2-93-ROW-FINAL-EVIDENCE-RECONCILIATION-2026-12-14.md)

## 1. Executive result

The editable source package has now been located and inspected. The previous A2 blocker ("editable source/template unavailable") is no longer accurate for the 73 mapped HTML pages.

- Repository tree: 212 entries = 130 files + 82 directories; source package size approximately 5,205,973 bytes.
- File inventory: 76 HTML, 13 JSON, 2 PHP, 2 JavaScript, 1 CSS, 1 XML sitemap, 2 TXT, 11 WOFF2 fonts, 9 JPG, 8 WEBP, 2 PDF, 1 SVG, 1 webmanifest, 1 .gitkeep.
- A2 owner-approved cohort: RI7-044 through RI7-116, 73 rows.
- Exact source-path reconciliation: all 73/73 matrix URLs have a corresponding HTML source file.
- Three additional HTML files are outside the 73-row matrix: `404.html`, `en/404.html`, and `en/insights/structuring-technical-product-catalogues-b2b/index.html`.
- No production file, live site, redirect, canonical, robots, sitemap, or hosting setting was changed.

**Updated A2 determination:** source is now available; source-level audit is complete; a safe local-copy patch tool and 73-row manifest are prepared. A2 is not yet closed because the patch output has not been executed/validated and the sitemap contains one English URL absent from the controlling 73-row matrix.

## 2. Scope and source inventory reconciliation

The 73 matrix entries map to the following source structure:

- Persian and English home/about/approach/assessment/catalogue-blueprint/contact pages.
- Persian and English industry hubs and seven industry detail pages.
- Persian and English insight hubs and article pages.
- Persian and English service pages.
- Persian and English solution hubs and detail pages.

All 73 mapped routes are present. The additional route `/en/insights/structuring-technical-product-catalogues-b2b/` exists in both the source tree and sitemap, but has no RI7-044–RI7-116 row. It must not be silently added to the approved 73-page cohort.

The 73-row owner decision is consistent across the matrix: each page remains an independent page and must use its own exact final URL as self-canonical, preserve its language/path, and receive no redirect change.

## 3. Source-level canonical and metadata findings

Review of the 76 HTML files found one canonical tag and one H1 per file. For the 73 mapped pages:

- 72 pages still have a canonical on `https://rajindustrial.ir`, contrary to the approved `https://rajtm.ir/demos/raj-industrial/<same-path>/` destination.
- The Persian root page already points to `https://rajtm.ir/demos/raj-industrial`, but omits the final slash required by the exact matrix URL `https://rajtm.ir/demos/raj-industrial/`.
- Hreflang, Open Graph `og:url`, Open Graph `og:image`, and URL-bearing JSON-LD references still use the legacy `rajindustrial.ir` host in the inspected source patterns, including the root page.
- The root homepage includes a root-relative stylesheet reference `/assets/rajh-demo.css`. That file is not included in this source package. It resolves outside the demo subdirectory and should be verified as an intentional host-level dependency before deployment.
- The central config `config/site-config.js` still declares `siteUrl: https://rajindustrial.ir`, an empty `basePath`, and root-level PHP endpoint paths. These values are inconsistent with the approved subdirectory deployment.

The HTML pages use relative navigation and asset paths in the inspected examples, which preserve the nested directory structure under the demo path. No mass rewrite of relative links is proposed.

## 4. Sitemap and robots findings

The supplied `sitemap.xml` contains:

- 74 unique `loc` entries, all on `rajindustrial.ir`.
- 222 alternate declarations: 74 each for `fa`, `en`, and `x-default`.
- All 73 matrix routes are represented after removing the old host and applying the approved demo base path.
- One additional route, `/en/insights/structuring-technical-product-catalogues-b2b/`, appears in the sitemap but not in the 73-row matrix.

Therefore the sitemap is not yet safe to regenerate or rewrite until the extra English URL receives an explicit scope decision. The package `robots.txt` also points its Sitemap directive to `https://rajindustrial.ir/sitemap.xml`. A robots.txt file placed only inside the demo subdirectory does not control crawl rules for the host; the authoritative host-level robots.txt location must be considered separately.

## 5. Supporting source checks

- All 13 JSON content/configuration files parse as valid JSON.
- None of those JSON files contains an absolute reference to either `rajindustrial.ir` or `rajtm.ir`; their page content is data-driven and uses slugs/relative references.
- The contact forms use relative `data-endpoint` paths from the Persian and English contact pages, which resolve within the demo directory structure.
- `api/contact-config.php` has `enabled = false` and empty recipient/sender addresses. The form therefore cannot be assumed to send email; this is a separate operational configuration item, not an A2 canonical defect.
- Both 404 pages currently declare `index, follow`, a canonical to their own 404 URL, and language alternates. They are outside the A2 73-row matrix and were not changed; record this as a separate SEO follow-up rather than silently modifying them in A2.

## 6. Local patch artifacts prepared

1. [73-row source patch manifest](A2-SOURCE-PATCH-MANIFEST-2026-12-21.csv) — exact approved RI7 IDs, source URLs, and expected canonicals.
2. [PowerShell 5.1 local patch script](../A2-APPLY-LOCAL-SOURCE-PATCH.ps1) — copies the complete source tree to a new output directory, then updates only the 73 mapped HTML files and the central deployment config. It verifies one canonical and one H1 per page, checks the exact expected canonical, and fails if a legacy domain reference remains in a mapped page.
3. The script also creates `A2-LOCAL-LINK-AUDIT.csv` for href/src references across the copied HTML package, classifying local targets, missing local targets, root-relative host dependencies, legacy-host references, and external/non-HTTP references. The script deliberately leaves `sitemap.xml`, `robots.txt`, the unregistered English insight page, and both 404 pages unchanged until scope/policy is decided.
4. Rollback is non-destructive: delete the generated output directory. The supplied source directory is never overwritten.

**Execution status:** script and manifest are committed, but the script has not yet been run against a local copy. No result is represented as a completed before/after patch validation.

## 7. A2 next steps

1. Confirm whether the extra English article `/en/insights/structuring-technical-product-catalogues-b2b/` is also part of the Raj Industrial demo migration and should receive the same self-canonical mapping. If yes, add it as a separately tracked row before patching the sitemap.
2. Execute the local-copy patch script for the approved 73 pages and provide the output/results manifest for independent review, or provide an accessible generated output folder/ZIP.
3. After the extra URL is resolved, reconcile the 74-entry sitemap and its 222 hreflang references against the final page inventory, and decide the correct host-level sitemap directive. Do not deploy these changes without separate approval.

## 8. Scope controls

No source baseline file was edited in place. No live/Production action, deploy, rollback, redirect, URL Inspection, indexing request, or Team Board comment was made. This audit does not change the prior accepted A1/A3/B1/B2 test results and does not repeat those tests.

**Current A2 status:** `SOURCE_PACKAGE_RECEIVED / 73_OF_73_MAPPED / SOURCE_DEFECTS_IDENTIFIED / LOCAL_PATCH_TOOL_READY / SITEMAP_SCOPE_DECISION_REQUIRED`.
