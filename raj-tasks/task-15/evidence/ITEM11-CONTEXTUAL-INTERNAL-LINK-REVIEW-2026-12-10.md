# Task 15 — Item 11: Contextual Internal-Link Map Review

**Date:** 2026-12-10  
**Status:** BLOCKED — recommendation review documented; management approval and fresh destination preflight are still required.  
**Scope source:** `evidence/CONTEXTUAL-INTERNAL-LINK-MAP-2026-12-09.md` and Item 11 in `planing/leftover10-12.md`.  
**Issue review:** Issue #15 and its full comment history; approval gate Issue #13 and its full comment history.

## 1. Decision

The recommendation map is coherent enough to present for management review, and all 13 unique proposed destination URLs have a prior historical PASS record in the Item 4 destination ledger (HTTP 200 and zero redirects at the recorded capture). However:

1. No explicit management approval for these proposed source→destination relationships and page placements was found in the reviewed Issue #15 or Issue #13 discussions.
2. The plan explicitly requires management/owner approval before implementation.
3. A fresh pre-implementation check of destination status and canonical could not be completed through the available read-only web retrieval path; direct page opens for the 13 URLs returned inaccessible-tool responses. This is not evidence that the site URLs themselves are down.
4. The Item 4 ledger's historical capture is not a substitute for the fresh preflight required immediately before implementation.

Therefore **no local HTML patch, no link addition, no Production change, and no completion comment have been made**. Item 11 remains open and blocked pending the approval and preflight gates below.

## 2. Reviewed recommendation set

The existing map contains 13 unique destination URLs and 16 source→destination relationships:

| Source | Destination | Proposed placement / purpose | Map priority |
|---|---|---|---|
| `cafe-restaurant.html` | `case-studies/raika.html` | Cafe/restaurant work examples; digital-menu case study | High |
| `cafe-restaurant.html` | `case-studies/hamisa.html` | Project examples; multi-section venue website and visual identity | High |
| `services.html` | `case-studies/rafting-parsi.html` | Digital-presence examples; executed tourism website | Medium |
| Q-001 `business-growth-barriers.html` | Q-002 and Q-003 | Growth diagnosis → business transformation and customer acquisition | Medium |
| Q-002 `business-development-transformation-signs.html` | Q-001 and Q-003 | Self-assessment/decision section → growth barriers and acquisition | Medium |
| Q-003 `why-smaller-competitors-get-more-customers.html` | Q-001 and Q-002 | Customer-acquisition bottleneck → wider growth/change diagnosis | Medium |
| `hazine-tarahi-site.html` | `services.html`, `packages.html` | Scope, deliverables and continuing-cost discussion → services/packages | High |
| `hazine-tarahi-site.html` | `business-website-type-guide.html` | Website type as a driver of price and project scope | Medium |
| `menu-online-ya-site-cafe.html` | `cafe-restaurant.html` | Menu-vs-full-site decision → matching service page | High |
| `menu-online-ya-site-cafe.html` | `case-studies/raika.html` | Real cafe digital-menu implementation example | High |
| `menu-online-ya-site-cafe.html` | `hazine-tarahi-site.html` | Cost implications of choosing a full website | Medium |
| `sabt-kasbokar-google-map-neshan-balad.html` | `services.html` | Broader digital presence beyond map listings | Medium |
| `sabt-kasbokar-google-map-neshan-balad.html` | `website-customer-acquisition-conversion-guide.html` | Local discovery and the customer journey | Medium |
| `sabt-kasbokar-google-map-neshan-balad.html` | `business-growth-barriers.html` | Visibility/customer-acquisition diagnostic context | Low |

Note: the table above groups the six Q-001/Q-002/Q-003 cross-links as three source groups; the original recommendation map remains the detailed source of truth for exact anchor wording and paragraph placement. The map contains 16 source→destination edges across these 13 destinations.

## 3. Editorial and implementation review

- The Raika and Hamisa destinations are executed client work; the Rafting Parsi destination is also an executed project. These may be described as case studies, not as concept demos.
- No new link to Nova Pet, Takapo or Pari Gold is recommended by this map. Preserve their existing concept-showcase labeling and do not conflate them with executed client work.
- The recommended anchors are descriptive and context-specific. On implementation, use one link for each approved relationship, in the paragraph/section identified by the map. Do not add sitewide links or repeat exact-match anchors unnaturally.
- The six reciprocal article cross-links should only be inserted where the specified concepts are actually discussed in the source article; do not force links into unrelated paragraphs.
- The three newer articles (Hazine, Menu/Cafe, Maps/Neshan/Balad) are absent from the previously captured sitemap, but sitemap inclusion is outside Item 11 and must not be changed as part of this link patch.
- The source pages and exact paragraphs must be matched against the current local copies before any patch. The map is based on captured content, not a guarantee that the current working tree is byte-identical.

## 4. Destination preflight evidence

The Item 4 ledger `Task15-Internal-Links-Audit/target-disposition-138.csv` contains historical records for all 13 proposed destinations:

- 13/13 have `PASS_HISTORICAL_CAPTURE`.
- Recorded HTTP status: 200 at the historical capture.
- Recorded redirect count: 0 at the historical capture.
- The ledger refers canonical and robots details back to the capture (`see capture`); the detailed page-audit capture must be consulted during the fresh preflight.

The current read-only web retrieval path could not open any of the 13 exact destination URLs. These tool-access failures are not HTTP responses from rajtm.ir and must not be classified as 4xx/5xx or site outages. Accordingly, the fresh Item 11 preflight (HTTP status, final URL, redirect chain, canonical, robots/X-Robots-Tag) remains **NOT VERIFIED**.

## 5. Approval gate

Issue #13 explicitly requires a separate management decision before any Production deployment; its latest comments do not authorize deployment. More importantly, Item 11 itself says to obtain management/owner approval for the proposed relationships and page placements before implementation. No approval covering this specific 13-destination recommendation set was found in Issue #15 or Issue #13.

Required approval should identify:
- approval of the 16 source→destination relationships in the 2026-12-09 contextual link map;
- approval to prepare and test those additions in the local working copy;
- any exclusions or changes to suggested anchor/placement.

Local patch approval does not grant Production deployment permission. Production deployment remains a separate explicit authorization under the Issue #13 gate, with exact file scope, backup/known-good, test and rollback plan.

## 6. Next steps to unblock

1. Obtain written Arshia/management approval for the proposed source→destination relationships and local implementation scope.
2. Run a fresh low-load read-only preflight for all 13 destination URLs; record HTTP status, final URL, redirects, canonical, meta robots and X-Robots-Tag.
3. Inspect current local source HTML and exact paragraph placements; record before-state hashes and prepare a narrow diff only for approved links.
4. Test all new hrefs, anchor text, rendered desktop/mobile placement, keyboard focus and link behavior; verify no content/editorial misrepresentation and no visual regression.
5. Record exact before/after diffs, local test output and rollback source. Only then mark Item 11 complete and post the manager-facing comment. Production deployment is excluded unless separately authorized.

## 7. Change log and limitations

- Reviewed recommendation map, Item 11 plan, Issue #15 discussion and Issue #13 approval gate.
- Cross-referenced 13 unique destinations against the Item 4 ledger; all 13 had historical HTTP 200/zero-redirect records.
- Fresh preflight could not be performed through the current read-only web retrieval path.
- No source HTML, JavaScript, CSS, sitemap, robots, or Production content was changed.
- No GitHub issue comment was posted because Item 11 is not complete.
