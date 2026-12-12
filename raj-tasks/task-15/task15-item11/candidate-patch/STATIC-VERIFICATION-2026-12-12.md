# Item 11 — Candidate Patch Static Verification

Date: 2026-12-12

## Scope
- 8 source HTML snapshots from `Task15-Item11-Enriched`.
- 18 directed contextual relationships across the 8 source pages.
- Candidate output is isolated under `raj-tasks/task-15/task15-item11/candidate-patch/`; no site-tree file or Production asset was changed.

## Static results
- Relationship paragraph-anchor checks: **18/18 PASS**.
- Source-page title tag count preserved: **8/8 PASS**.
- Source-page H1 count preserved: **8/8 PASS**.
- R11 Packages relation: one descriptive body link retained; adjacent generic duplicate body link removed.
- R10 and R16: contextual paragraph links added; navigation-only matches are not counted.
- All new anchors use same-site relative paths and descriptive Persian anchor text.

## Candidate files
- [blog_business-development-transformation-signs-candidate.html](blog_business-development-transformation-signs-candidate.html)
- [blog_business-growth-barriers-candidate.html](blog_business-growth-barriers-candidate.html)
- [blog_hazine-tarahi-site-candidate.html](blog_hazine-tarahi-site-candidate.html)
- [blog_menu-online-ya-site-cafe-candidate.html](blog_menu-online-ya-site-cafe-candidate.html)
- [blog_sabt-kasbokar-google-map-neshan-balad-candidate.html](blog_sabt-kasbokar-google-map-neshan-balad-candidate.html)
- [blog_why-smaller-competitors-get-more-customers-candidate.html](blog_why-smaller-competitors-get-more-customers-candidate.html)
- [cafe-restaurant-candidate.html](cafe-restaurant-candidate.html)
- [services-candidate.html](services-candidate.html)

## Not yet verified
- Local HTTP response and canonical/robots checks against the owner's isolated local copy.
- Desktop and mobile visual review.
- Keyboard navigation and focus visibility.
- Screenshots and owner-side local execution evidence.

## Change-control boundary
This is a local-only candidate patch based on the owner-provided 2026-12-10 enriched HTML capture. It is not deployed to Production. No Production publication is authorized by this artifact. Do not mark Item 11 complete until the remaining local HTTP, responsive visual and keyboard acceptance evidence is reviewed.
