# C2 UTF-8 Dependency Audit Result — 2026-12-23

## Evidence
Owner-run PowerShell 5.1 transcript: [Task15-C2-UTF8-Dependency-Audit.txt](../A-23-DEC/Task15-C2-UTF8-Dependency-Audit.txt), captured 2026-12-23 16:09:03 (+03:30).

## Results

### Blog Hub
- `blog.php` and `blogmaker/posts.json` exist in both Source and Preview and their SHA-256 values match exactly:
  - blog.php: `D27998B31DBD698E8196D48FDFC6126C6384EAF1905121995C404824245F95A0`
  - posts.json: `73A3750CC2266A2148B4F17E76D4D7C8285D3232290BC50E562FE077307F4E1E`
- JSON parsing succeeded; 29 records were read.
- Current `blog.php` still renders every article-card image with `loading="lazy"` (line 112 in the inspected source). The LCP candidate was previously traced to the newest article's featured image. A first-card eager/high-priority patch remains a candidate only; it is not safe to apply until the PHP ordering logic and current post ordering are verified.
- JSON preview shows the first three records share date `2026-12-09`; date equality alone does not prove which is newest or guarantee ordering. Do not infer newest from array position without reading the full sorting/filter logic.

### Tala
- `demos/tala-javaher/index.html`, `assets/rajh-demo.js`, and `assets/rajh-demo.css` exist in Source but are absent in Preview.
- Source SHA-256:
  - Tala index: `3444CF73BF90ADDAA4D42A7FEC41BCA87185059E83CA92C9DF53B77747F84DFF`
  - rajh-demo.js: `14BF3AFCF43E0E95D984EDCB29D0F81606600489EA632CB17B508E06D459ECF6`
  - rajh-demo.css: `5C244C52394AB34C190CC04A3716EBC5687990A88C23FD76FC0EDD76DA1745BE39E`
- Tala HTML references additional local files that must be included in a functional fixture:
  - `favicon.svg`
  - `css/styles.css`
  - `assets/hero/hero-portrait.jpg`
  - `assets/hero/heritage.jpg`
  - `assets/products/n-herringbone.jpg`
  - `assets/products/n-turquoise.jpg`
  - `assets/products/e-chandelier.jpg`
  - `assets/products/r-diamond.jpg`
  - `assets/products/b-bangle.jpg`
  - `assets/products/s-anahita.jpg`
  - `assets/hero/atelier.jpg`
  - `assets/hero/hero-still.jpg`
  - `js/config.js`, `js/data.js`, `js/gold.js`, `js/home.js`, `js/app.js`
  - additional local routes: `shop.html`, `about.html`, `gems.html`
- Fonts are loaded from Google Fonts (external). The transcript's grep is not a full recursive asset audit; CSS/JS may introduce further local dependencies. The fixture manifest is not yet complete.

### UTF-8 validation
Explicit .NET UTF-8 reads succeeded for blog.php, rajh-demo.js, rajh-demo.css, and Tala index. No common mojibake pattern was detected. This supersedes the earlier transcript-display concern for these four files only; it does not validate every site file or all console output encodings.

### Current Preview state
Preview root inventory remains `assets/`, `blog/`, `blogmaker/`, `blog.html`, `blog.php`. The two Blog Hub files are hash-identical to Source. The three Tala/shared toolbar seed files are absent. Root remains without an index candidate; source `.htaccess` remains excluded due to its Production-host redirect behavior.

## Decision / gate
`BLOG_CORE_FILES_HASH_MATCH; BLOG_IMAGES_ALL_LAZY; POST_ORDERING_NOT_YET_VERIFIED; TALA_SEED_FILES_MISSING; TALA_TRANSITIVE_ASSET_MANIFEST_INCOMPLETE; UTF8_READS_PASS_FOR_FOUR_FILES; PREVIEW_FIXTURE_NOT_READY`.

## Next read-only action
1. Inspect `blog.php` lines 1–45 and full post sort/filter logic; report the exact ordering rule and whether first array element is newest.
2. Build a recursive, exact-path dependency inventory for Tala HTML, CSS and JS, including existence, byte length, and SHA-256 in Source and Preview. Do not copy any files yet.
3. Once the fixture manifest is complete, prepare a Preview-only copy operation with a pre-copy backup and post-copy hash verification. Exclude source `.htaccess`; no Production changes.
