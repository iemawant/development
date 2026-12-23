# C2 Ordering and Dependency Reconciliation — 2026-12-23

## Evidence reviewed
Owner-run PowerShell 5.1 transcript: [Task15-C2-Ordering-Recursive-Dependencies.txt](../A-23-DEC/Task15-C2-Ordering-Recursive-Dependencies.txt), captured 2026-12-23 16:27:39 (+03:30), published at commit `5c335e4`.

This was a read-only audit. No source/Preview files, Apache/Hosts configuration, Production, Issue or Project Board were modified.

## 1. Blog Hub ordering — verified behavior, bounded conclusion

- `blog.php` decodes `blogmaker/posts.json` and applies `array_filter` to remove records without URL/title and records failing the published/status conditions.
- There is no `usort`, `uasort`, `array_multisort`, date comparison or explicit sorting in the inspected PHP source.
- PHP therefore retains the surviving records' existing array iteration order; the first rendered card is the first eligible record in the JSON array, not a record selected by a PHP newest-date sort.
- The JSON root is an array containing 29 records. The first 18 records have date `2026-12-09`, followed by three records dated `2026-11-26`, six dated `2026-11-12`, and three dated `2026-10-24`. The current array is descending by date group.
- The first record is “چطور بفهمم هزینه توسعه دیجیتال برای کسب‌وکارم ارزش دارد؟” with URL `https://rajtm.ir/blog/digital-investment-roi.html`.
- The records do not expose a populated `published_at` field in this capture; the same-day 18 records cannot be chronologically ordered from the date field alone.
- The primary JSON parser in the transcript correctly reports 29 records. A later “BLOG DATA / Total records: 1” summary collapses the array into one aggregate object and is a parser/reporting artifact; it must not override the successful root-array parse.

### LCP implication
The owner-confirmed requirement remains that the featured image of the newest published article is the LCP candidate and changes dynamically. The source audit proves that the first eligible JSON record becomes the first rendered card, but it does not prove that the array is always maintained newest-first when multiple posts share a date. The earlier Trace identifies an IMG LCP node but does not map nodeId 1410 to a resource URL. Therefore:
- Do not hardcode the current image URL.
- Do not yet apply a first-card eager/high-priority patch based only on the date field.
- Before patching, reconcile the actual runtime ordering with the owner's publication-order rule or an authoritative timestamp/sequence field, and map the Trace LCP node to the first card.
- Once verified, only the actual LCP card should receive `loading="eager"` and `fetchpriority="high"`; all other card images remain lazy.

## 2. Blog pagination observation — out of C2 patch scope
The inspected `blog.php` contains inline `onclick="goToPage(...)"` handlers, while the inspected pagination script registers Prev/Next listeners and does not define a global `goToPage` function. This is a source-level inconsistency worth retaining as a separate regression observation; it is not changed here and is not included as a C2 LCP/CLS acceptance result. Do not silently expand the C2 patch to fix it.

## 3. Tala dependency inventory — incomplete; no staging authorization inferred
The recursive scan identified a partial set of Tala paths, including:
- `demos/tala-javaher/index.html`
- `favicon.svg`, `css/styles.css`
- `js/config.js`, `js/data.js`, `js/gold.js`, `js/home.js`, `js/app.js`
- local routes `shop.html`, `about.html`, `gems.html`

The report shows these source files present and Preview copies absent. However, the scan is not a complete transitive manifest:
- Previously reviewed Tala HTML also references hero/product image assets that do not appear in this scan's result.
- The scan reports nested `demos/tala-javaher/assets/rajh-demo.js` and `.css` as missing in Source, whereas earlier source inventories identify the shared files at the site-root paths `assets/rajh-demo.js` and `assets/rajh-demo.css`. The exact URL-to-filesystem mapping must be resolved rather than copying the nested paths.
- CSS `url()`, CSS imports, JavaScript imports/dynamic references, and route dependencies need a complete recursive pass with source/Preview existence and SHA-256 for each resolved exact path.
- The current Preview still lacks the Tala route and the shared toolbar seed files; no fixture is ready to copy.

The audit's Preview inventory shows the Blog Hub files and supporting assets are present, but that alone does not make the Preview a complete or browser-validated fixture.

## 4. C2 gate after this audit

| Workstream | Verified | Still open |
|---|---|---|
| Blog PHP ordering | No explicit PHP sort; first eligible JSON record renders first | Authoritative newest-first order within same-day records; LCP node-to-card mapping |
| Blog LCP | All card images remain lazy in source; LCP candidate is an IMG per prior Trace | Exact target mapping, local patch, same-condition retest |
| Tala CLS | Prior Trace/source review identifies late toolbar/spacer insertion mechanism | Complete dependency closure, isolated Preview fixture, local patch, comparable CLS retest |
| Preview | Blog PHP and posts JSON were previously hash-matched; local Apache direct-host test works for Blog PHP | Root 403, Tala 404, exact complete fixture and browser isolation validation |

**Disposition:** `BLOG_ARRAY_ORDER_PRESERVED_NO_EXPLICIT_SORT; SAME_DAY_ORDER_NOT_PROVEN; BLOG_LCP_TARGET_MAPPING_PENDING; TALA_DEPENDENCY_SCAN_INCOMPLETE; PREVIEW_FIXTURE_NOT_READY; NO_PATCH_APPLIED`.

## 5. Next required owner-run action
Run a corrected read-only dependency inventory that resolves root-relative URLs against the site root and relative URLs against the referring file, recursively scans HTML/CSS/JS imports and CSS assets, and reports exact source/Preview paths, existence, byte length and SHA-256. Do not copy files, alter Apache/Hosts, or include source `.htaccess`. After the complete manifest is reviewed, a separately controlled Preview-only staging step can be prepared with a backup and post-copy hash verification.

No Production changes, deployment, rollback, Issue comments, Team Board transitions or Issue closure were performed.
