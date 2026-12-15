# B2-b — Blog Hub source, links and pagination reconciliation
**Execution date:** 2026-12-15  
**Primary source:** B1 owner-run capture generated 2026-12-15 12:54:31 +03:30  
**Status:** `ACCEPTED_WITH_LIMITATION` (raw HTML + DOM captured; pagination manually verified by owner)  
**Production changes:** None

## Evidence and capture provenance
- Raw HTML: [BLOG_HUB.html](Task15-B1-Capture-20261215-125413/html/BLOG_HUB.html), Git blob SHA `1291b6e2779c03f1aa2adf12eaff705dfe5df0a2`.
- B1 page report: [PAGES-REPORT.csv](Task15-B1-Capture-20261215-125413/PAGES-REPORT.csv), Blog Hub HTTP 200, 41,633 response bytes, final URL unchanged.
- The HTML file is a real saved response, not an empty or zero-byte capture.
- Rendered DOM: [B2-B-real-browser-results.json](Task15-B2-Full-Validation-20261215-143805/browser/B2-B-real-browser-results.json). The capture records `document.readyState=complete`, 29 candidate article cards, six visible cards on the initial page, and the rendered pagination indicator `صفحه 1 از 5`.

## Article link inventory
The current raw HTML contains **29 article cards**, not 18:
- 29 `article` elements and 29 `.blog-card` elements.
- 58 article anchors: one title anchor and one “ادامه مطلب” anchor per article.
- 29 distinct article hrefs.
- All 29 unique destinations are present in the 2026-12-12 53-URL sitemap.
- Each of the 29 article destinations has at least one inbound anchor from `https://rajtm.ir/blog.html`; no orphan article was observed within this Blog Hub link inventory.
- The 18-article count in the B2 instruction is therefore stale relative to the 2026-12-15 captured HTML. The current capture's 29-card count is used; no page content was changed.

Full link/title manifest: [B2-B-BLOG-HUB-LINK-MANIFEST-2026-12-15.csv](B2-B-BLOG-HUB-LINK-MANIFEST-2026-12-15.csv).

## Pagination source review
The raw HTML contains a `#blog-pagination` container and previous/next buttons. The inline script:
- sets `POSTS_PER_PAGE = 6`;
- counts the 29 `.blog-card` elements;
- calculates `totalPages = Math.ceil(cards.length / POSTS_PER_PAGE)`, which yields 5 pages;
- hides cards outside the current six-card slice;
- reveals pagination only when `totalPages > 1`;
- updates the page indicator and disables Previous/Next at the boundaries;
- attaches click listeners to both buttons and calls `renderPage()` initially.

The pagination container is initially `display:none` in the HTML and the initial static label says “صفحه ۱ از ۱”; the script is intended to reveal it and update the label after JavaScript runs. No pagination hrefs exist because the controls are buttons.

### Source-level issue identified
The captured button markup also retains inline handlers `goToPage(currentPage - 1)` and `goToPage(currentPage + 1)`. No `goToPage` function/global is defined in the captured document; `currentPage` is scoped inside the pagination IIFE. The same buttons are separately wired with `addEventListener` handlers. This is a confirmed stale/unresolved inline-handler reference in the captured source. Its exact browser-console/runtime effect and whether the click listeners still complete the page transition were not tested.

**Local-only recommendation:** remove the obsolete inline `onclick` attributes and keep the existing `addEventListener` implementation, then verify all five page states in a real browser. No patch was applied to Production or to a source file in this activity.

## B2-b disposition
- Raw HTML: `PASS` (non-empty, saved, hash-addressable).
- 29 unique article hrefs and 58 title/CTA anchors: `PASS`.
- Pagination implementation: source inspected; 5-page calculation and controls present.
- Browser DOM after render: `PASS` (saved capture; 29 candidates, six initially visible).
- Owner manual Next/Previous test: `PASS` (page number and article set change).
- Automated click assertions / individual boundary-state checks: not claimed.
- Raw-vs-DOM reconciliation: both identify the same 29 article cards/destinations; DOM additionally includes navigation/footer and other non-article anchors, which are excluded from the article manifest.
- Overall: `ACCEPTED_WITH_LIMITATION`, with GSC and header-evidence limits tracked separately.
