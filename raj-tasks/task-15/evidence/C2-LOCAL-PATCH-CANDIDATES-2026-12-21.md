# C2 Local Patch Candidates — 2026-12-21

**Status:** Proposed only — not applied to production or the archived source snapshot.  
**Scope:** Blog Hub LCP and shared RAJ demo toolbar / Tala CLS.  
**Constraint:** Do not deploy from this document. First stage and validate in a local copy/Preview with a same-condition before/after trace.

## 1. Blog Hub — dynamic LCP featured image

Owner confirms that the LCP image is the featured image of the newest article, and changes when a newer article is published. Current example: digital-investment-roi.webp. Do not hardcode that URL.

The current blog.php loops through $posts and emits every card image with loading="lazy". The owner-confirmed first/newest post should receive eager loading and high fetch priority; all later cards remain lazy.

### Minimal PHP change

~~~diff
-    <?php foreach ($posts as $post): ?>
+    <?php $firstPostKey = array_key_first($posts); ?>
+    <?php foreach ($posts as $postKey => $post): ?>
+        <?php $isLcpCandidate = ($postKey === $firstPostKey); ?>
         <article class="blog-card">
             <?php if (!empty($post['image']) && filter_var($post['image'], FILTER_VALIDATE_URL)): ?>
-                <img src="<?= htmlspecialchars($post['image'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($post['title'] ?? '', ENT_QUOTES, 'UTF-8') ?>" loading="lazy">
+                <img src="<?= htmlspecialchars($post['image'], ENT_QUOTES, 'UTF-8') ?>"
+                     alt="<?= htmlspecialchars($post['title'] ?? '', ENT_QUOTES, 'UTF-8') ?>"
+                     loading="<?= $isLcpCandidate ? 'eager' : 'lazy' ?>"
+                     <?= $isLcpCandidate ? 'fetchpriority="high"' : '' ?>>
             <?php endif; ?>
~~~

Assumption is limited to the owner-confirmed current posts ordering: newest published article is first. Before applying, verify the posts.json order in the actual deployment/source. If the ordering is not newest-first, sort by the authoritative published date before rendering; do not assume JSON order silently.

Keep current image URL dynamic. Do not make all cards eager. Preserve current dimensions/CSS so this change does not introduce CLS.

### Acceptance check
- With current newest article, only its featured image is eager/high priority.
- All subsequent card images remain lazy.
- After adding a newer published article, that new article becomes the only eager/high-priority card image without code edits.
- Confirm final LCP element points to the newest article's featured image.
- Compare same mobile viewport/network/device conditions before and after.

## 2. Shared RAJ demo toolbar — CLS mechanism

The live Trace embeds the exact executed source for /assets/rajh-demo.js and the stylesheet /assets/rajh-demo.css; the source is no longer considered missing.

Confirmed sequence in the captured JS:
1. Script waits for DOMContentLoaded when document state is loading.
2. At DOMContentLoaded, initRajhDemo() adds rajh-demo-enabled, creates the fixed toolbar and spacer, and inserts both at the start of body.
3. The toolbar is position: fixed; the spacer is normal-flow content.
4. CSS initializes --rajh-demo-banner-height: 0px; .rajh-demo-spacer consumes that variable.
5. syncBannerHeight() measures the toolbar and writes the measured height to the document variable and spacer.
6. positionDemoHeaderBelowBanner() then updates inline top on matching fixed/sticky headers.

The late DOMContentLoaded insertion of a normal-flow spacer at the start of the already parsed page is a credible direct source of a post-render content displacement. The trace's Layout/InvalidateLayout stack also names syncBannerHeight and positionDemoHeaderBelowBanner. This establishes a source-level mechanism that must be addressed; it does not by itself prove that every pixel of the measured .worlds geometry change is explained by the toolbar. The observed 707px→379px and 409×182px→0×0px geometry remains a retest target.

### Recommended minimal implementation direction

Do not merely change the CSS variable default from 0px to an arbitrary constant: the spacer is still inserted after the page is parsed, and a late insertion can still shift content.

Preferred fix for the shared asset:
- Load the already-head-loaded shared CSS before the JS.
- Move the script execution point to immediately after the opening body on pages using the toolbar, before page content is parsed.
- In this early-body execution path, initialize immediately when document.body exists instead of waiting for DOMContentLoaded. The fixed toolbar and measured spacer are then inserted before the page's main content enters normal flow.
- Ensure the toolbar's CSS is available before measuring it; keep synchronous measurement and spacer assignment in the same task.
- Preserve responsive toolbar sizing. Keep ResizeObserver/resize handling for later toolbar size changes, but avoid shrinking the reserved spacer after initial layout.
- Replace the late inline header-top mutation with an equivalent CSS custom-property rule where practical, or ensure the header offset is applied before the header's first paint. Do not change normal-flow headers.
- If changing script placement across all demo pages is not practical, server-render the toolbar placeholder/spacer before the page's main content instead. Do not use a late DOMContentLoaded spacer insertion.

### Acceptance check
- On Tala at the same mobile viewport/network settings, the toolbar and spacer exist before first content paint.
- No late normal-flow insertion or height expansion moves .worlds / .world.
- The banner remains fixed, header behavior remains correct, and content is not obscured.
- Record before/after computed styles and bounding boxes for .worlds, both .world anchors, and the header.
- Re-run one comparable Performance trace. Accept only if the target shift disappears or materially reduces without a visual regression.

## 3. Safety / deployment boundary

- Neither candidate has been applied to the repository's archived source snapshot or to Production.
- No server, cache, GTM, WAF, hosting, redirect, sitemap, robots, or indexing settings are changed.
- Patch implementation must be local/Preview only, with source diff, syntax validation, same-condition retest, and rollback copy.
- Production publication remains a separate management-controlled action.
