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

The recommendation map contains **18 directed source→destination relationships across 12 unique destination URLs**. The six Q-001/Q-002/Q-003 cross-links are six separate directed links, not three grouped relationships.

The approved source groups are:
- `cafe-restaurant.html` → Raika and Hamisa Case Studies (2).
- `services.html` → Rafting Parsi Case Study (1).
- Q-001, Q-002 and Q-003 cross-link to the other two pages in that group (6).
- Hazine Tarahi Site article → Services, Packages and Business Website Type Guide (3).
- Menu Online/Cafe article → Cafe-Restaurant, Raika Case Study and Hazine article (3).
- Maps/Neshan/Balad article → Services, Customer Acquisition & Conversion Guide and Q-001 (3).

Use the recommendation map as the source of truth for the exact URLs, anchor intent and contextual rationale. Do not add links to Nova Pet, Takapo or Pari Gold; those remain concept showcases and must not be presented as executed client projects.

## 3. Live audit evidence supplied by the owner

Owner-run read-only live audit ZIP received 2026-12-10 (audit timestamp `2026-12-10T19:04:20.5126571+03:30`). The capture covered 8 source pages and **12 unique destinations** (the earlier report's 14-destination count was incorrect; the map itself resolves to 12 unique target URLs).

- Source pages: 8/8 HTTP 200, zero redirects; all 8 reported `index, follow`.
- Destinations: 12/12 HTTP 200, zero redirects; all 12 canonical URLs matched the final URL.
- Meta robots: 11/12 destinations explicitly reported `index, follow`; `/packages.html` had no `meta name=robots` value in the capture. Absence of a robots meta tag is not by itself a noindex directive; X-Robots-Tag and response headers must be confirmed from a header-complete capture.
- Expected relationships: 15/18 were not found by the script; 3/18 had multiple matching anchors (R10: 2, R11: 4, R16: 2). No relationship was classified as exactly one matching anchor.
- The current CSV/JSON capture does not retain parent element, nearest heading, surrounding paragraph, DOM location, response Content-Type or a reliable UTF-8 decode of Persian anchors. Therefore, the three multi-match results cannot yet be distinguished as contextual body links versus navigation/footer/template links. The 15 missing results should be treated as “not found by this URL-normalization audit”, not yet as confirmed editorial omissions, until the source HTML and extraction logic are inspected.

The audit's destination CSV filename says `14-destinations.csv`, but the actual CSV/JSON contains 12 records. The filename was not treated as evidence of 14 destinations. A fresh enriched source capture is required before deciding whether any of the 18 relationships are complete or require edits.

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
