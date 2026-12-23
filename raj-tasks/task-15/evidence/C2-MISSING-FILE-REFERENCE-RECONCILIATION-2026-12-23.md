# C2 Missing File Reference Reconciliation — 2026-12-23

## Evidence reviewed

- Owner-run read-only transcript: [Task15-C2-Missing-File-Reference-Audit.txt](../A-23-DEC/Task15-C2-Missing-File-Reference-Audit.txt)
- Previous fixture preparation: [Task15-C2-Fixture-Preparation.txt](../A-23-DEC/Task15-C2-Fixture-Preparation.txt)
- Previous recursive manifest and exact-tree inventories, plus the 16:35 C2 status addendum.
- Source: `C:\\xampp\\htdocs\\rajtm\\demos\\tala-javaher`
- Preview: `C:\\xampp\\htdocs\\rajtm-local\\demos\\tala-javaher`

## Verified audit result

The 16:50:44 PowerShell 5.1 run is read-only. It reports 77 Tala files present in Source but missing in Preview. It scanned 23 text files across HTML/HTM/CSS/JS/JSON/XML/PHP/TXT/SVG; all 23 were read successfully and there were no read errors.

| Classification | Count | Interpretation |
|---|---:|---|
| DIRECT_PATH_REFERENCE | 25 | Explicit static path reference found in the scanned text sources; treat as required candidates for a faithful fixture until individually dispositioned. |
| NO_STATIC_TEXT_MATCH | 52 | No literal path/basename match in the scan scope; this does **not** prove runtime-unused or safe-to-omit. |

Extension totals: 72 JPG, one HTML, one TXT, one XML, one SVG and one JS. Of the 72 JPG files, 21 have direct static references and 51 have no static text match. The direct-reference group includes the 16 product images, four gem images and one hero image, plus `assets/logo.svg`, `js/product.js`, `product.html` and `sitemap.xml`.

The report traces direct references to:
- `product.html` from `js/app.js`;
- `sitemap.xml` from the demo `robots.txt`;
- `assets/logo.svg` from `js/app.js`;
- gem images from `js/gems.js`;
- hero/product images from `js/data.js`;
- `js/product.js` from `product.html`.

The demo `robots.txt` itself appears in the no-static-match group. This is not a contradiction: it is an operational crawler-policy file and should be handled separately from page-render dependencies. Likewise, `sitemap.xml` is an SEO-support file rather than a visual rendering dependency, but should be retained in the isolated fixture if the test scope includes the demo's robots/sitemap behavior.

The Source root `index.html` exists while the Preview root `index.html` does not. This is a separate entry-point gap and must not be hidden by classifying only the 77 nested missing files.

## Reconciliation and disposition

1. **25 direct references — REQUIRED CANDIDATES.** Do not omit these from the full Tala preview fixture. Before staging, resolve every path against the Tala document root and record Source/Preview existence plus SHA-256. Keep `product.html` and its `js/product.js` dependency together. Keep the referenced image and logo assets.
2. **51 image files without static matches — UNCLASSIFIED / RUNTIME REVIEW.** They may be legacy/orphan assets, but static text scanning cannot establish that. Do not copy all of them blindly and do not delete or exclude them as proven-unused. Resolve dynamic JS data, CSS url() references, generated paths, and browser network requests first.
3. **demo robots.txt — SEPARATE SEO FIXTURE ITEM.** Its absence of static references does not establish irrelevance. Include only if validating crawler behavior; do not merge it with the root site's robots policy.
4. **sitemap.xml — SEO FIXTURE ITEM.** It is directly referenced from the demo robots.txt. Include when testing sitemap behavior; otherwise document it as out-of-render scope.
5. **root index.html — REQUIRED ENTRY-POINT GAP.** Source exists and Preview is missing it. The next fixture manifest must include it and all of its transitive dependencies, not just the nested Tala route.
6. **No deletion or source modification is authorized by this audit.** The 52 no-match files remain unresolved, not confirmed orphans.

## Next controlled step

Build a corrected, path-normalized manifest with separate groups for:
- Tala root entry page and its transitive HTML/CSS/JS/image/font dependencies;
- nested demo routes such as `product.html`;
- shared RAJ demo toolbar assets, resolved from the actual root-relative URL (not incorrectly nested beneath the Tala folder);
- SEO-only `robots.txt` and `sitemap.xml`;
- no-static-match assets awaiting runtime/network validation.

For every manifest row capture: normalized relative path, referring file(s), reference type (HTML/CSS/JS/JSON/manifest/runtime/SEO), Source existence, Preview existence, byte length, SHA-256, disposition and reason. Do not copy files until this manifest is reviewed. Do not copy or enable the source `.htaccess`, enable directory listing, modify Apache/Hosts/Production, deploy, or run the Blog/Tala patches as part of this reconciliation.

## C2 status

`C2_PARTIAL_BLOCKED_TALA_MISSING_FILES_CLASSIFIED_STATICALLY_25_DIRECT_REFERENCES_52_UNCLASSIFIED_NO_RUNTIME_PROOF_ROOT_INDEX_MISSING_NO_PATCH_NO_RETEST`

The audit advances classification but does not make the Preview fixture ready. Blog LCP ordering and Trace node-to-image mapping remain separate open gates. No Source, Preview, Apache, Hosts, Production, Issue or Project Board state was changed.
