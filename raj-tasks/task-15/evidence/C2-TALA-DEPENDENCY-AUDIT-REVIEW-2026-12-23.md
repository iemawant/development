# C2 Tala Dependency Audit Review — 2026-12-23 16:35 (+03:30)

## Inputs reviewed
- Owner transcript: [Task15-C2-Tala-Complete-Dependency-Audit.txt](../A-23-DEC/Task15-C2-Tala-Complete-Dependency-Audit.txt), captured 16:31:43–16:31:43.
- Latest exact-tree inventory: [Task15-C2-Preview-Exact-Tree-Inventory.txt](../A-23-DEC/Task15-C2-Preview-Exact-Tree-Inventory.txt), captured 16:35:25.
- Prior dependency and Preview findings: C2 source, UTF-8, ordering, direct-vhost and 403 diagnosis records.

## Audit result
The latest Tala report is not a complete dependency closure. It inventories only three unique source files:
- `demos/tala-javaher/index.html` (12,453 bytes)
- `assets/rajh-demo.js` (7,971 bytes)
- `assets/rajh-demo.css` (6,355 bytes)

All three are absent from Preview. The report separately lists 31 unresolved references, including favicon, page CSS, hero/product images, local routes and five JavaScript files. The six external references include font providers and the public canonical URL; fragment-only references are not filesystem dependencies.

The prior ordering/dependency reconciliation also identified that the earlier scanner mis-resolved the shared toolbar path and did not close CSS `url()`, CSS imports, JS imports/dynamic references or route dependencies. The latest exact-tree inventory independently reports 23 required paths missing from Preview, zero exact matches, and 102 Tala source files in its broad inventory. This confirms that Preview staging has not occurred.

## Blog Hub gate
- `blog.php` and `blogmaker/posts.json` remain SHA-256-identical between Source and Preview; 29 records parse.
- PHP preserves JSON array order and does not sort by date.
- 18 records share date `2026-12-09`; no authoritative timestamp/sequence proves their within-day publication order.
- Trace LCP nodeId 1410 is not yet mapped to the first card/resource URL.
- Therefore neither eager/high-priority first-card patch nor LCP acceptance is authorized by current evidence.

## Preview safety gate
- Direct local Apache test: Preview `/blog.php` = HTTP 200; Preview root = HTTP 403; Tala route = HTTP 404.
- Root 403 is explained by missing index candidate with directory indexes disabled. Do not enable directory listing.
- Tala 404 is explained by the missing Preview fixture.
- Source `.htaccess` must not be copied/enabled unchanged: its HTTP-to-HTTPS rule targets Production. Preview currently has `AllowOverride None`.
- Exact-tree inventory: 23 required paths missing, 0 exact matches. No file has been staged.

## Disposition
`C2_PARTIAL_BLOCKED_PREVIEW_FIXTURE_INCOMPLETE_TALA_DEPENDENCY_CLOSURE_OPEN_BLOG_LCP_ORDER_AND_NODE_MAPPING_OPEN_NO_PATCH_NO_RETEST`

## Remaining work to close C2
1. Run a corrected read-only dependency resolver from Tala entry HTML. Resolve root-relative URLs against the site root and relative URLs against each referring file; strip query/fragment for filesystem lookup; ignore external URLs and fragment-only links; recursively parse HTML attributes, CSS `url()`/`@import`, JS static imports and known local asset/route references. Record unresolved/ambiguous references separately.
2. Compare every resolved local dependency with Source and Preview: exact path, byte length, SHA-256 and classification. Do not treat query variants as separate files.
3. Review the manifest, then stage only the approved dependency closure into Preview with a pre-copy backup and post-copy hash verification. Exclude source `.htaccess`; keep Preview routing local-only. This is Preview-only and must not touch Source or Production.
4. Re-run direct Host-header HTTP tests and browser checks for Preview root, Blog Hub and Tala. Confirm all requests remain on local Apache.
5. Resolve Blog publication ordering and map Trace nodeId 1410 to the actual first-card image before applying the minimal LCP patch. Keep other card images lazy.
6. Apply the Tala toolbar/spacer patch only in Preview, capture exact diff and rollback copy, then repeat comparable Blog LCP and Tala CLS traces. Report actual measured before/after values; do not claim improvement without retest.
7. Update Findings Register and acceptance matrix. C2 can be marked complete only after both fixes pass comparable retests and the Preview fixture is demonstrably isolated.

No files were copied or modified on the user's machine. No Source, Production, Apache, Hosts, Issue or Project Board changes were performed. No Issue comment or closure was made.


## Exact-tree clarification
The 16:35 inventory's complete Tala tree table lists 102 source files and marks every one `PreviewExists=False` (`102/102 PREVIEW_MISSING`). The separate required-path matrix contains 23 key fixture paths, also all missing. Thus the 23-path matrix is not the full Tala file count; the full tree is 102 files. No files were copied.
