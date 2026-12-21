# RI7-154 — C2 Trace and Source Review (2026-12-21)

**Scope:** Blog Hub mobile LCP and Tala Javaher mobile CLS only.  
**Trace files supplied by owner:**
- `C2-BlogHub-LCP-2026-12-21.json`
- `C2-Tala-CLS-2026-12-21.json`

**Review status:** `TRACE_RECEIVED_SOURCE_REVIEWED_PARTIAL_ROOT_CAUSE_OPEN`  
**Change boundary:** Repository evidence and documentation only. No production/source deployment, no hosting changes, no GTM/cache changes.

## 1. Trace conditions

Both traces identify DevTools as source, custom mobile test device, Fast 4G throttling and DPR 1.25. They are lab traces, not CrUX/field data.

## 2. Blog Hub — LCP

### Trace evidence
- Final LCP candidate is an `IMG` node (nodeId 1410), `loadingAttr="lazy"`.
- Image discovery: 632.7 ms.
- Image request start: 647.9 ms.
- Image load end: 1400.5 ms.
- Candidate size: 51,748 px².
- The trace does not expose a stable CSS selector or resource URL for nodeId 1410 in the supplied export. Therefore the exact image file is not yet identified.

### Current source review
- The live route is configured in root `.htaccess` as `RewriteRule ^blog\.html$ blog.php [L]`; the dynamic PHP file is therefore the relevant implementation to inspect, not just the static `blog.html` capture.
- In `21-DEC-in-progress/evidence/blog.php`, line 112 emits every article-card image with `loading="lazy"`. No first-visible-image exception, `fetchpriority`, or explicit eager loading is present.
- The static `blog.html` contains a lazy-loaded footer logo, but it is not the dynamic article listing implementation.
- The PHP output is data-driven from `blogmaker/posts.json`; the supplied evidence folder does not include that runtime data file.

### Finding and next action
A source-level loading-priority issue is confirmed: all dynamic article-card images are marked lazy, including any card image that becomes the LCP candidate. This is a credible cause of delayed discovery, but nodeId 1410 has not been mapped to a specific card/image URL, so do not claim exact root-cause attribution yet.

**Smallest safe local patch candidate (not applied):** identify the actual LCP card from a DOM/trace screenshot, then emit that image as eager and high priority (for example `loading="eager" fetchpriority="high"`); retain lazy loading for below-the-fold cards. Do not mark every card high priority. Keep dimensions/aspect ratio stable. After a local patch, compare the same mobile viewport/network conditions and verify the LCP element and timing. No production change is authorized by this report.

## 3. Tala Javaher — CLS

### Trace evidence
The largest recorded shift has:
- CLS contribution: `0.2944652980`.
- Impacted `SECTION.worlds`: old rect `[78,347,409,707]`; new rect `[78,675,409,379]`.
- Impacted `A.world`: old rect `[78,872,409,182]`; new rect `[0,0,0,0]`.
- Two `SMALL` nodes move vertically from y=539 to y=573.
- A separate earlier shift (score 0.03277) affects `DIV.hero-copy`; it had recent input and is not the large 0.29447 contribution.
- LCP candidate is an IMG node (nodeId 3215); discovery 259.5 ms, request start 537.7 ms, load end 1096.9 ms. This is recorded as context, not the CLS cause.

### Current source review
- `evidence/tala/index.html` contains two `.world` anchors inside `.worlds` (heritage and Italian collections); neither is intentionally hidden in the supplied HTML.
- `evidence/tala/styles.css` declares `.worlds { display:grid; grid-template-columns:1fr 1fr; min-height:520px; }` and `.world { min-height:420px; }`; at max-width 980px, `.worlds` switches to one column.
- `evidence/tala/app.js` has reveal logic for elements explicitly marked `[data-reveal]`, but the two `.world` anchors in the supplied HTML do not carry that attribute. The reviewed app.js does not select or mutate `.worlds` / `.world`.
- The supplied Trace contains the live page HTML and the 28,220-character `css/styles.css` resource. It also shows an external `/assets/rajh-demo.js` script and `/assets/rajh-demo.css` stylesheet in the live HTML. The shared `rajh-demo.js` implementation is not present in the supplied evidence folder/repository snapshot.
- Important inconsistency: the Trace's final `.worlds` height (379px) is smaller than the source CSS `min-height:520px`, and the final `.world` anchor is 0×0 despite the source's `min-height:420px`. The available HTML/CSS/ app.js do not explain this state. A late style override, injected shared demo script, or difference in the effective live CSS/viewport remains to be isolated; these are investigation leads, not confirmed causes.

### Finding and next action
The impacted nodes and geometry are identified, but root cause is not proven. Do not add arbitrary min-height or reserve-space CSS as a blind fix: the supplied CSS already specifies minimum heights that conflict with the final measured geometry.

**Exact missing evidence:** current deployed contents of `/assets/rajh-demo.js` (or its source file), plus a DevTools capture of computed styles for `.worlds` and both `.world` anchors immediately before and after the shift. The capture should include viewport width/height, computed `display`, `grid-template-columns`, `min-height`, `height`, `visibility`, `position`, and any inline/class changes. Once this is available, make a minimal local patch and rerun the same trace.

## 4. Deliverables and limitations

| Item | Result |
|---|---|
| Blog Hub Trace | Received and parsed |
| Blog Hub LCP candidate | IMG, lazy; node-to-URL mapping unavailable |
| Blog Hub source | Dynamic PHP confirms all card images lazy |
| Tala Trace | Received and parsed |
| Tala impacted nodes | Identified with before/after geometry |
| Tala source | HTML/CSS/app.js reviewed; no matching mutation found |
| Tala shared script | `/assets/rajh-demo.js` missing from evidence package |
| Local patch | Not applied; cause/target not sufficiently isolated |
| Before/after retest | Not run |
| Production/hosting | Not changed |

## 5. C2 disposition

C2 is no longer `BLOCKED_TRACE_REQUIRED`: both requested traces have been received and reviewed against the supplied source snapshot.

C2 remains `PARTIAL / ROOT_CAUSE_OPEN`:
1. Blog Hub: source-level lazy-loading defect candidate confirmed; exact LCP image still needs mapping before a narrowly targeted patch.
2. Tala: shift geometry confirmed; causal mechanism unresolved because the measured final geometry conflicts with the supplied CSS and the shared live script is absent.

**Owner input needed next:** provide the current `/assets/rajh-demo.js` source (or exact repository path) and computed-style before/after capture for the Tala `.worlds` region. For Blog Hub, provide the LCP element screenshot/selector or DOM node details that map trace nodeId 1410 to its image URL.

No issue comment, Project Board transition, deployment, Production edit, rollback, GTM change, cache change, URL Inspection or indexing request was performed.


## Owner clarification — dynamic Blog Hub LCP image (2026-12-21)

The owner clarified that the Blog Hub LCP image is not a fixed asset: it is the featured image of the newest published article. Current example:
`https://rajtm.ir/assets/img/blog-pic/digital-investment-roi.webp`
When a newer article is published, its featured image becomes the LCP candidate.

This resolves the need to identify a permanent image URL. The appropriate implementation target is the dynamic first article/card output in `blog.php`: render the first card's featured image with eager loading and high fetch priority (e.g. `loading="eager" fetchpriority="high"`), while preserving lazy loading for subsequent cards. The first card must be determined by the same ordering logic that selects the newest published article; do not hardcode the current image URL. Preserve intrinsic width/height or aspect ratio to avoid introducing CLS.

**Status:** exact dynamic asset-selection behavior clarified; code patch and same-condition retest are still pending. No source or Production code has been changed by this clarification.


## Addendum — shared toolbar source extracted from live Trace (2026-12-21)

The previously missing shared script source was found embedded in the owner-supplied Tala Performance Trace under the V8 source-rundown entry for `https://rajtm.ir/assets/rajh-demo.js` (source length 7,865 characters). The same Trace also embeds the stylesheet content for `https://rajtm.ir/assets/rajh-demo.css`. The source is therefore available for analysis; the earlier statement that the script was absent from the evidence package is superseded.

### Confirmed source mechanism
- `rajh-demo.js` waits for `DOMContentLoaded` when the document is still loading.
- At that point, `initRajhDemo()` adds the body class, creates the fixed toolbar and a normal-flow spacer, and inserts both at the beginning of the already-parsed body.
- `rajh-demo.css` initializes `--rajh-demo-banner-height: 0px`; `.rajh-demo-spacer` uses this variable for its height.
- `syncBannerHeight()` measures the fixed toolbar and writes the measured height to the CSS variable and spacer.
- `positionDemoHeaderBelowBanner()` changes inline `top` on matching fixed/sticky headers. The Trace's Layout/InvalidateLayout stacks include these functions.

This is a confirmed late-DOM-injection/layout mechanism and a credible source of post-render displacement. It is stronger than the prior generic hypothesis. However, the full 707px→379px `.worlds` geometry change and 409×182px→0×0px `.world` geometry are not automatically attributed entirely to the toolbar; they must be checked in a comparable retest after the local correction.

### Local correction prepared
A narrow implementation direction is documented in [C2 Local Patch Candidates](C2-LOCAL-PATCH-CANDIDATES-2026-12-21.md): initialize the toolbar at the start of body parsing (after its CSS is available), before page content enters normal flow, or server-render the toolbar/spacer before the main content. Do not simply set an arbitrary default spacer height or insert it late at DOMContentLoaded. Preserve fixed toolbar behavior and header positioning without changing normal-flow headers.

### Blog Hub owner clarification
Owner confirms the LCP image is always the featured image of the newest article and changes as new articles are published. Current example: `digital-investment-roi.webp`. The PHP template's first/newest card should be eager and have `fetchpriority="high"`; later cards remain lazy. A proposed dynamic first-card PHP diff is included in the patch-candidate document; no fixed URL is hardcoded.

**Current C2 status:** `ROOT_CAUSE_MECHANISM_IDENTIFIED_PATCH_CANDIDATES_READY_RETEST_PENDING`. The source mechanisms and narrowly scoped changes are documented. Neither patch has been applied; no same-condition before/after retest or Production change has occurred. Lab traces only; CrUX/Field Data is not available in this evidence set.
