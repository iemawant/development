# Task 15 — Item 11: Contextual Internal-Link Implementation

**Updated:** 2026-12-10  
**Status:** IN PROGRESS — Arshia's written approval for local implementation received; fresh live destination preflight and local working-copy files are still required before patching.  
**Approval provenance:** The owner pasted Arshia's response in this conversation on 2026-12-10. It expressly approves experimental implementation of all 18 relationships in the local environment only, subject to semantic relevance, natural anchors, UX/content integrity, GEO/AEO alignment, destination checks, responsive/layout preservation, and a complete implementation report.  
**Scope source:** `evidence/CONTEXTUAL-INTERNAL-LINK-MAP-2026-12-09.md` and Item 11 in `planing/leftover10-12.md`.

## 1. Management decision and boundaries

Arshia approved:
- Experimental implementation of **all 18 proposed source→destination relationships** in the local environment.
- Editorial adjustments to anchor text or placement where a better option is found, provided the reason is documented.
- Validation of destination validity, HTTP status, canonical path, unnecessary redirects and crawlability.
- Preservation of page content, visual structure and responsive behavior.
- A final record of all 18 relationships, source/destination URLs, final anchors, placements and test results.

**Not approved:** any Production/hosting deployment. Publication requires a separate final approval. No Production HTML, JS, CSS, sitemap, robots, redirect or hosting configuration may be changed under this approval.

## 2. Scope and relationship count

The recommendation map contains **18 directed source→destination relationships across 14 unique destination URLs**. The six Q-001/Q-002/Q-003 cross-links are six separate directed links, not three grouped relationships.

The approved source groups are:
- `cafe-restaurant.html` → Raika and Hamisa Case Studies (2).
- `services.html` → Rafting Parsi Case Study (1).
- Q-001, Q-002 and Q-003 cross-link to the other two pages in that group (6).
- Hazine Tarahi Site article → Services, Packages and Business Website Type Guide (3).
- Menu Online/Cafe article → Cafe-Restaurant, Raika Case Study and Hazine article (3).
- Maps/Neshan/Balad article → Services, Customer Acquisition & Conversion Guide and Q-001 (3).

Use the recommendation map as the source of truth for the exact URLs, anchor intent and contextual rationale. Do not add links to Nova Pet, Takapo or Pari Gold; those remain concept showcases and must not be presented as executed client projects.

## 3. Destination evidence already available

The Item 4 ledger `Task15-Internal-Links-Audit/target-disposition-138.csv` contains historical records for **14/14 unique destinations**, each marked `PASS_HISTORICAL_CAPTURE` with HTTP 200 and zero redirects at its recorded capture.

This is historical evidence only. It does **not** satisfy the fresh pre-implementation check required for Item 11. Current HTTP status, final URL/redirect chain, canonical, meta robots and X-Robots-Tag must still be captured immediately before the local patch. A prior browser-reader access failure is a tool limitation, not an HTTP error from rajtm.ir.

## 4. Current source evidence and local-copy gate

The repository contains an owner-provided 2026-12-10 HTML snapshot in `Task15-Priority-Audit-20261210-115124/html/`, including the seven article/service source captures required for content-context review. The captured snapshot is useful for editorial review but is not proof that the owner's current XAMPP working files are byte-identical.

Before writing any local file:
1. Obtain the current local copies of the eight source pages: `cafe-restaurant.html`, `services.html`, and the six articles listed in the recommendation map.
2. Record SHA-256 hashes and confirm the local files correspond to the current intended working tree.
3. Match every insertion to the actual paragraph in the local copy. Do not blindly patch against a historical capture.
4. Create file-level backups and a narrow before/after diff before applying the 18 links.

## 5. Acceptance tests still required

For each of the 18 relationships:
- Exact source URL/file, destination URL, final anchor text and placement.
- One contextual link per approved relationship; no duplicate or sitewide link inflation.
- Destination GET result, final URL and redirect chain; canonical target; meta robots and X-Robots-Tag; crawlable ordinary anchor `href`.
- Semantic fit and truthful description of the destination; preserve executed-project vs concept-showcase distinction.
- No broken markup, malformed nesting, duplicate insertion or accidental link replacement.
- Desktop and mobile rendered checks; keyboard focus and activation; no clipping, overflow, layout shift or content disruption.
- Before/after SHA-256, diff, backup/rollback source and test transcript.

The owner must run or provide the local browser/rendered checks because the assistant cannot directly operate the owner's Windows/XAMPP browser session.

## 6. Change log and current disposition

- Arshia's written local-only approval received and recorded 2026-12-10.
- All 18 relationships / 14 unique destinations retained in scope.
- Historical Item 4 destination evidence cross-referenced: 14/14 HTTP 200 and zero redirects at historical capture.
- Current live preflight has not yet been freshly captured.
- Current local XAMPP source files have not yet been supplied or hash-matched.
- No local source file has been patched in the owner's environment.
- No Production change has been made; Production publication remains explicitly unapproved.
- No Issue #15 comment has been posted.

**Item 11 remains IN PROGRESS, not complete.** Resume with the fresh destination preflight and current local source package. Only after the local patch and all acceptance tests pass may the item be marked complete and a manager-facing completion comment be posted.
