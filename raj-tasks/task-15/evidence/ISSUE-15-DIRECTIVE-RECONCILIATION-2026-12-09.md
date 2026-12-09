# Task 15 — Issue directive reconciliation and remaining-work register

**Review date:** 2026-12-09  
**Sources reviewed:** Issue #15 body and all 14 top-level comments through 2026-12-09; current Task 15 README, Execution Log, Requirements & Findings, Findings Register, Evidence Index, and the 2026-12-09 Q-page evidence.  
**Important access limitation:** Arshia's latest comment states that the private `raj-ops-hub` backlog is not accessible to the assignee. This reconciliation therefore uses the exact T-SEO status summary supplied by Arshia in Issue #15 on 2026-12-09; it is not an independent read of the private backlog file.

## 1. Governing scope and acceptance criteria

Issue #15 is a continuous, seven-day SEO audit and remediation assignment, priority P1, with an average allocation of about three hours/day. Its acceptance criteria are broader than fixing individual metadata findings:

1. Run the authorized RAJ Intelligence tool read-only and record the actual version, domain, timestamp, settings, URL coverage, and limitations (maximum 500 URLs/run; conservative host load).
2. Preserve raw output and a findings table with ID, URL, evidence, verified severity, root cause, status, proposed file/remedy, and dependencies. Reconcile findings with the SEO backlog and avoid duplicate work.
3. Validate HTTP/404/redirects, canonical, sitemap, robots/indexability, inlinks/orphan/depth, title/meta, headings, Schema, images, initial HTML vs rendered DOM, mobile performance, caching/headers/HTTPS, crawler access, and content extraction. Use complementary manual checks where the tool does not measure a dimension.
4. Prioritize valid P0, then P1, then P2. Prepare local/isolated changes with before evidence, diff, known-good backup, after-tests, regression checks, and rollback. Risky or unclear items go to management review.
5. Keep a daily log of valid/resolved/ready-for-acceptance/open/rejected items, evidence, time, blockers, and next step. Record reproducible tool limitations separately.
6. Re-audit with comparable settings and report valid findings before/after, confirmed fixes, remaining issues and causes, and observed effects (no ranking guarantees).

**Safety boundary:** no Production change, indexing request, or other sensitive action without explicit management approval. Issue #15 remains Open; no completion or closure is implied by this report.

## 2. Instruction history — what management asked for

- **30 Nov:** use the Windows local RAJ Intelligence application, not an API/webhook; read-only on the authorized rajtm.ir domain; report actual version, time, coverage, raw output, prioritized findings and tool errors. The 189-URL report was accepted as an existing baseline, not a fresh 30-Nov crawl. Arshia flagged the internal `tool_version=raj-local/0.9` vs filename/user label 7.0 discrepancy and empty `coverage.maps`; actual executable version and coverage still need explicit reconciliation.
- **30 Nov review:** independently recheck the three `fetch_failed` URLs; validate five placeholder canonical destinations individually; classify H1/noindex/canonical/redirect findings by page intent; do not treat status=0, multiple H1s, redirects, or canonicalised records as confirmed defects without evidence.
- **2 Dec:** prioritize real validation and local remediation over documentation-only work. First three fetch-failed URLs, sitemap/robots, five canonical examples; then H1 duplicates and important pages (Home, Services, Work, Blog Hub, Q-001/002/003 and six case studies). Provide exact file, before evidence, diff, after-test and rollback for each proposed fix.
- **2 Dec follow-up:** after the infrastructure work in #12, continue #15 without waiting for #12 closure; no Production or indexing permission was granted.
- **9 Dec latest management direction:** use latest evidence for the six case studies; reconcile sitemap XML/indexability; inspect raw HTML/DOM, orphan/depth without repeating completed work; focus on real link defects; investigate Bingbot 403; continue canonical checks on important pages; prepare contextual internal-link map; measure CWV with lab/field separated; continue Schema QA. T-SEO-014/015/016/017/018 are already complete or decision-ready (T-SEO-016 has a depth limitation); T-SEO-020 is superseded by newer evidence; T-SEO-021/022 were previously executed and need regression-only checks, not another patch. Q-002 is explicitly identified as `https://rajtm.ir/blog/business-development-transformation-signs.html`. RI7-148's two dynamic modal checks are already owner-tested; do not repeat unless regression. Keep Tala Javaher noindex as-is until the owner decides its indexing goal. Add rollback/authorization references to RI7-144 through RI7-147. Do not request indexing or change Production.

## 3. Work completed or evidenced to date

The statuses below distinguish source/repository review, owner-run tests, and management-reported decisions. A passing HTTP or source check is not equivalent to full SEO acceptance.

### A. RAJ Intelligence baseline and triage
- Existing report parsed: 189 discovered URL records, 202 requests, 180 HTTP 200, six 301, three status=0; 134 tool findings (3 high, 4 medium, 127 review). Categories include 3 fetch_failed, 4 h1_missing, 4 h1_multiple, 6 redirected, 106 canonicalised, 6 canonical_missing and 5 noindex.
- The report is a resumable 29-Nov snapshot, not a new complete crawl. Filename/user label says 7.0 while embedded `tool_version` is `raj-local/0.9`; `coverage.maps` was empty. These limitations remain relevant to final acceptance.
- The three initial fetch_failed URLs were later checked by owner-run curl: Q-003, Chaapkhoneh and the Raj Industrial insight URL each returned HTTP 200 with zero redirects in the 3-Dec capture. Q-003 was re-captured on 9-Dec and again returned HTTP 200. The historical cause of the original crawler failures remains unknown.

### B. Confirmed remediation / validation packages
- **Five placeholder canonicals:** Dig-e-Aval, Dig-e-Aval menu, Khanehno, Khaneh-Gard and Watch Gallery were corrected and live-tested 5/5 (HTTP 200, no redirects, one expected self-canonical). Local hashes and tests are documented; rollback/hash verification of the full-host backup remains incomplete.
- **Lumea:** three previously missing canonicals were added and live-tested 3/3 self-canonical.
- **H1 demos:** Cherie, Classic, Khaneh-Gard and Mahrokh each have one rendered H1 (4/4, owner-run browser evidence for Classic).
- **Blog Hub articles:** three duplicated/multiple H1 structures were corrected in the permitted repository copy; static checks 3/3 PASS. Owner reported local visual checks and Production replacement, and confirmed article cards display correctly. The JSON-LD image for the cost article was aligned with the actual article image and owner-reported live test passed.
- **Ivan:** dedicated source/technical audit completed. Canonical and OG/Twitter metadata point to `/demos/ivan/`; WebSite JSON-LD retained; Product/Offer schema removed because displayed products/prices/stock are demo data; owner-provided HTTP, sitemap, DOM route and resource checks passed for the tested routes. Finding RI7-143 is the unique Ivan metadata ID. Full product-route coverage, CWV, accessibility and visual regression are outside the completed package.
- **Five post-deployment canonical checks on important pages:** four duplicate canonical tags removed from Services, Cafe-Restaurant, Packages and Contact; Mafia canonical changed to its self URL. Owner-run post-deploy check recorded 5/5 PASS (HTTP 200, zero redirects, one exact self-canonical). Rollback/authorization references still need to be attached to RI7-144–RI7-147 as requested by Arshia.
- **Tala Javaher / Khaneh-Gard:** Gems canonical corrected to the exact `.html` URL and duplicate robots directives removed from Gems/Shop; Khaneh-Gard robots changed to `index, follow`. Do not infer that Tala's noindex policy is resolved: the remaining noindex directives on the four Tala subpages must be preserved pending the owner's explicit indexing decision.
- **Six Work case studies:** rafting-parsi, raika, hamisa, nova-pet, takapo and pari-gold were identified from actual Work links. Existing capture reports each HTTP 200, one self-canonical, one H1 and presence in sitemap. Latest robots/inspection status still needs reconciliation as directed on 9-Dec.
- **Dynamic image alt checks (RI7-148):** Poulad Gallery images 10/10 returned HTTP 200 image/webp and owner confirmed image/alt/buttons/lightbox in browser. Pari Gold Quick View owner-run runtime check confirmed image loaded and `#qvImg.alt` equals product name. Both dynamic modal placeholders have evidence; do not rerun unless regression. Other empty-alt cases remain individual decisions, not a blanket patch.
- **Sitemap/robots baseline:** owner-run capture reports robots.txt HTTP 200 and sitemap.xml HTTP 200; XML valid, 32 unique URLs, zero duplicate loc entries. This does not yet prove full sitemap coverage or indexability reconciliation against all important pages.
- **27-URL follow-up:** 27/27 HTTP 200 and zero redirects. The console canonical column was truncated; this capture is not proof of all metadata/canonical/robots/link checks for all 27.
- **Q-002 (9-Dec):** URL supplied by Arshia and captured by owner at 12:45:57 +03:30; HTTP 200, no redirects, self-canonical, index/follow, one H1, matching OG URL, valid JSON-LD, descriptive image alt. RI7-149 added. Rendered/mobile UX, CWV, internal-link depth and Search Console status remain untested.
- **Q-001 and Q-003 (9-Dec):** owner-run capture at 13:02:54 +03:30; both HTTP 200, no redirects, one self-canonical, index/follow, one H1, valid JSON-LD, matching OG URL, and no empty/missing alt among captured images. Q-001 has six images and 28 internal links; Q-003 has five images and 29 internal links. RI7-150 added for Q-001; RI7-001 retains historical fetch_failed origin for Q-003.
- **Q-003 image asset follow-up (9-Dec):** both the JSON-LD image URL and OG/lead image URL were checked by owner curl and returned HTTP 200, unchanged final URL, image/webp; 79,960 and 71,760 bytes. The URL difference alone is not a broken asset or confirmed Schema defect; no patch is indicated. Historical crawler failure remains unexplained.

## 4. Remaining work — reconciled against Arshia's latest direction

| Priority / backlog reference | Current state | Remaining action |
|---|---|---|
| RAJ Intelligence version/coverage | Partial | Confirm actual executable version from About/file metadata; reconcile filename 7.0 vs embedded `raj-local/0.9`; explain empty coverage map and actual sitemap coverage. Do not present the old snapshot as a fresh or complete crawl. |
| T-SEO-001 / 015 — six case studies | Partial | Reconcile latest HTTP, robots, canonical and sitemap evidence for all six; perform URL Inspection only if authorized access is available. Existing HTTP/canonical/H1/sitemap checks should not be repeated without a reason. |
| T-SEO-002 — sitemap XML and indexability | Partial | Compare all sitemap URLs with important live URLs, canonical targets, robots/noindex, redirects and actual indexability; record missing/extraneous URLs and intentional exclusions. Existing 32-URL XML validity is already evidenced. |
| T-SEO-003 / 004 — initial HTML, rendered DOM, orphan/depth | Partial | Complete important-page HTML vs DOM review, orphan/inlink/depth analysis without repeating completed H1 and URL checks. Respect the known depth limitation on T-SEO-016. |
| T-SEO-005 / 006 / 007 — links and real errors | Open / partial | Audit only material broken links, unresolved destinations and real user-impacting errors; verify actual destinations and contextual relevance. Do not trust the known-inaccurate zero/internal-link counter in older CSV captures. |
| T-SEO-008 — Bingbot 403 | Open | Establish the source of Bingbot 403 with reproducible headers/log evidence; do not infer cause from a single status or change access rules without approval. |
| T-SEO-009 / 023 — canonical on important pages | Partial | Continue important-page canonical audit; add explicit authorization source and rollback path to RI7-144–RI7-147. Five earlier canonical fixes are already live-tested and must not be re-patched. |
| T-SEO-010 / 019 — contextual internal-link map | Open | Produce a proposed contextual internal-link map based on real page relationships and business intent; distinguish recommendations from implemented links. |
| T-SEO-011 — Core Web Vitals | Open | Measure lab and field data separately, state sample/device/date and limitations, and prioritize observed issues. Do not claim CWV from HTTP captures. |
| T-SEO-012 — Schema QA | Partial | Extend structured-data review across important pages; validate entity/content consistency and relevant rich-result eligibility. Q-001 dateModified absence is an observation, not a confirmed defect; Q-003 image asset mismatch is reachable and does not currently justify a patch. |
| Remaining image alt cases | Partial | Adjudicate remaining non-decorative images individually. RI7-148's Poulad and Pari Gold modal checks are already evidenced; repeat only if regression. |
| Tala Javaher indexability | Waiting for owner decision | Preserve current noindex directives. Ask owner to decide intended indexability of About, Contact, Gems and Shop before any robots/indexability change. |
| Backup/rollback | Partial | Verify backup hashes and perform restore rehearsal only on an isolated copy; attach known-good/rollback references to RI7-144–RI7-147. No restore rehearsal is currently evidenced. |
| Comparative re-audit / acceptance | Open | After approved fixes and checks, run a comparable low-load audit and report valid findings before/after, resolved/open/rejected states, causes and limitations. No ranking or indexing guarantees. |
| T-SEO-014/015/016/017/018; T-SEO-020; T-SEO-021/022 | Do not repeat | Per Arshia: complete or decision-ready (016 has depth limitation); 020 superseded by newer evidence; 021/022 previously executed—regression-only, no duplicate patch. |

## 5. Next execution order

1. Close the documentation gap for RI7-144–RI7-147 by adding the exact authorization reference and isolated rollback/known-good path; do not change the live pages.
2. Build the sitemap-to-important-URL/indexability matrix, reusing the 32-URL XML validation and six case-study captures.
3. Complete the important-page raw HTML/DOM + inlink/orphan/depth review and the real-link/error checks; avoid re-running already-passed H1, HTTP and canonical tests unless regression evidence exists.
4. Investigate Bingbot 403 from reproducible evidence.
5. Prepare contextual internal-link recommendations and CWV lab/field measurement.
6. Extend Schema QA across priority pages, then perform a comparable read-only audit and reconcile valid findings.
7. Obtain the owner's explicit Tala indexability decision before any noindex change. Conduct backup hash/restore rehearsal only on an isolated copy.

## 6. Evidence index

- [Issue #15 and all comments](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)
- [Task 15 README](../README.md)
- [Execution Log](../EXECUTION_LOG.md)
- [Findings Register](../FINDINGS_REGISTER.csv)
- [Evidence Index](README.md)
- [Q-002 capture/report](../Task15-Q002/Q002-VALIDATION-2026-12-09.md)
- [Q-001/Q-003 validation](Q001-Q003-VALIDATION-2026-12-09.md)
- [Q-003 image asset check](Q003-SCHEMA-IMAGE-ASSET-CHECK-2026-12-09.md)
- [Priority audit follow-up](priority-audit-followup-canonical-alt-work-2026-12-07.md)
- [Ivan final technical audit](../ivan/IVAN_FINAL_TECHNICAL_AUDIT_2026-12-05.md)
- [Poulad lightbox validation](poulad-lightbox-browser-validation-2026-12-07.md)
- [Pari Gold Quick View validation](pari-gold-quick-view-browser-validation-2026-12-08.md)

**Final status:** substantial parts of the initial remediation and priority-page validation are evidenced, but Task #15 is not complete. The comparative re-audit and several current backlog workstreams remain open. No Production change or indexing request is authorized by this report.


## 7. Execution update — sitemap and link-graph reconciliation, 2026-12-09

A second-pass analysis of the committed owner-run 2026-12-07 capture was completed after this directive reconciliation was first written.

- **T-SEO-001 / T-SEO-015 — six Case Studies:** the six actual Work-linked case studies are each HTTP 200, zero redirects, one self-canonical, meta robots index/follow, one H1 and present in the 32-URL sitemap. Each is depth 2 from Home in the bounded raw-HTML graph; five have one inbound link from Work and Nova Pet has one additional link from its demo. This completes the technical checks supported by the capture; Search Console URL Inspection/indexation is not evidenced.
- **T-SEO-002 — sitemap:** the XML has 32 unique loc entries, no duplicates, and exactly matches the 32 page-audit records. All 32 returned HTTP 200/zero redirects in that snapshot. However, three indexable articles linked from Blog Hub are absent: hazine-tarahi-site.html, menu-online-ya-site-cafe.html and sabt-kasbokar-google-map-neshan-balad.html. They are registered as RI7-151–RI7-153, pending a fresh current sitemap capture; they are not yet labelled confirmed current Production defects.
- **T-SEO-003 / T-SEO-004 — HTML links/orphan/depth:** 764 same-host anchor rows from 29 source pages produce 106 distinct internal targets. Within the 32 sitemap pages, all 32 are reachable from Home, there are no zero-inlink pages, and depth distribution is 1/9/22 at levels 0/1/2. This is a bounded graph only, not a whole-site or rendered-DOM crawl.
- **T-SEO-005 / T-SEO-006 / T-SEO-007 — actual link errors:** 74 distinct internal targets lie outside the 32-URL sitemap set. Their HTTP destinations have not been checked; out-of-sitemap does not mean broken. This workstream remains open.
- **T-SEO-008 — Bingbot 403:** still open; the captured general-user-agent headers do not establish the cause. Hosting/security logs or reproducible user-agent-specific requests are required.
- **T-SEO-010 / T-SEO-019 — contextual link map:** remains open; use the actual page content and relationships from the case-study/blog source review. Keep recommendations distinct from deployed links.
- **T-SEO-011:** CWV lab/field measurement remains open. **T-SEO-012:** Schema coverage triage is complete for the captured 32 pages and three new article sources; schema design, Rich Results validation and any approved implementation remain open.
- **PowerShell audit script:** the previous “parser fix” wording was corrected. The ASCII cleanup did not prove PowerShell 5.1 syntax. Current source blob is bebae3e4e4cd75211276b0cb77a1654da97dd606; no PowerShell 5.1 parser was available in this review environment and no parse PASS is claimed. Do not ask the owner to run the current file until the exact Desktop file that produced the error is compared with the repository revision and a parser-only test passes.
- **RI7-144–RI7-147:** the technical post-deployment canonical check remains owner-reported 4/4 PASS; the Issue #13 authorization reference and exact pre-change rollback source remain not evidenced/not verified, as documented separately.

Updated evidence:
- [Sitemap/indexability/inlink/depth reconciliation](SITEMAP-INDEXABILITY-INLINK-DEPTH-RECONCILIATION-2026-12-09.md)
- [RI7-144–RI7-147 authorization/rollback review](RI7-144-147-authorization-rollback-review-2026-12-09.md)
- [PowerShell parser status correction](PRIORITY-AUDIT-POWERSHELL51-PARSER-FIX-2026-12-09.md)

## 8. Revised next execution order

1. Obtain the exact Desktop PowerShell file that generated the parser errors; compare it to the current repository source. Do not run the audit until Windows PowerShell 5.1 parser validation passes.
2. Re-capture current sitemap.xml and robots.txt read-only; revalidate RI7-151–RI7-153 against current live article URLs.
3. Reconcile the 74 out-of-sitemap internal link targets against the earlier 27-URL capture (18 overlap; 56 do not overlap that bundle) and all other prior live evidence; only then run low-load HTTP checks for uncovered targets. Classify intentional exclusions separately from real broken destinations.
4. Investigate Bingbot 403 using reproducible user-agent-specific evidence and hosting/security logs.
5. Produce the contextual internal-link recommendation map; do not deploy links without approval.
6. Measure CWV with lab/field separation and continue Schema QA on priority pages.
7. Keep Tala noindex unchanged until the owner decides the intended indexability; perform backup hash/restore rehearsal only on an isolated copy.
8. After the above, run a comparable low-load re-audit and reconcile valid findings before/after. Do not claim Task #15 complete until the acceptance gaps are reviewed by management.


## 9. Execution update — contextual links and Schema coverage, 2026-12-09

- T-SEO-010 / T-SEO-019: actual links and page content were reviewed for Services, Cafe-Restaurant, Blog Hub, Q-001/Q-002/Q-003, three new articles and six Case Studies. A prioritized contextual link map is documented in CONTEXTUAL-INTERNAL-LINK-MAP-2026-12-09.md. Recommendation-ready; no link changes were implemented.
- The link map identifies relevant Cafe-Restaurant links to the executed Raika and Hamisa case studies, a Services link to Rafting Parsi, related cross-links between Q-001/Q-002/Q-003, and relevant service/article links for the three new Blog Hub articles.
- Conceptual status is preserved: Nova Pet, Takapo and Pari Gold explicitly identify as concept showcases, not executed customer projects.
- T-SEO-012: schema coverage triage records 12/32 pages with detected JSON-LD types and 20/32 without; the latter are not automatically defects. Q-001/Q-002/Q-003 and three new Blog Hub articles have syntactically valid BlogPosting-related JSON-LD in the available evidence. Six Case Studies, Work and Blog Hub are prioritized for optional structured-data review.
- Schema recommendations and guardrails are documented in SCHEMA-COVERAGE-TRIAGE-2026-12-09.md. No schema patch, Rich Results validation or Production deployment was performed.
- T-SEO-011 Core Web Vitals lab/field measurements remain open; no score or CrUX result is claimed.


## 10. Cross-reference update — prior 27-URL HTTP capture, 2026-12-09

- The 74 distinct out-of-sitemap targets from the 2026-12-07 same-host link inventory were compared with the 2026-12-03 27-URL capture.
- 18/74 appear in that prior capture; the 27-URL bundle records HTTP 200 and zero redirects for all included URLs at its capture time.
- 56/74 do not overlap that specific bundle. This is not a claim that all 56 are untested across every other evidence source; cross-reference canonical follow-ups and demo-specific tests before requesting new HTTP checks.
- The three Blog Hub sitemap candidates had HTTP 200/zero redirects on 2026-12-03, but two H1 elements each in the pre-update capture. Current repository sources have one H1 and valid BlogPosting JSON-LD; owner reports the updated files were deployed. A fresh live HTML capture after that update remains pending.
- Findings RI7-151–RI7-153 now retain both the older HTTP/H1 evidence and the current source/owner-reported state without conflating them.


## 11. Latest owner report in Issue #15 — comment 7547035960

The latest owner comment (2026-12-09 09:49:05Z) records the Q-001/Q-002/Q-003 captures, Q-003 image asset checks, the prior 14-comment directive review, and the same remaining T-SEO workstreams. The issue now has 15 top-level comments including that owner report. This reconciliation incorporates its scope and the follow-up evidence recorded below it.

### Progress against that latest owner report

| Workstream | Current result after this reconciliation |
|---|---|
| T-SEO-001 / T-SEO-015 | Six Case Studies reconciled from 2026-12-07 capture: HTTP 200, zero redirects, self-canonical, index/follow, one H1, sitemap membership, inbound links and bounded depth. Search Console URL Inspection/indexation not evidenced. |
| T-SEO-002 | XML integrity complete for 2026-12-07 snapshot (32 unique locs; exact match to 32 page-audit rows). Three linked, indexable Blog Hub articles absent from that snapshot; RI7-151–RI7-153 pending current live revalidation. |
| T-SEO-003 / T-SEO-004 | Bounded raw-HTML graph for 32 sitemap pages complete: 764 anchors, 29 source pages, all 32 reachable from Home, no orphan within set, depth 0/1/2 distribution 1/9/22. Not a full rendered-DOM crawl. |
| T-SEO-005 / T-SEO-006 / T-SEO-007 | 74 distinct internal targets outside sitemap identified; 18 overlap the 2026-12-03 27-URL capture (HTTP 200/zero redirects there), 56 do not overlap that bundle. Cross-reference all other evidence before checking only the remaining important targets. |
| T-SEO-008 | Bingbot 403 cause remains open; general-user-agent capture does not establish cause. |
| T-SEO-009 / T-SEO-023 | RI7-144–RI7-147 technical canonical outcome owner-reported 4/4 PASS; authorization reference and exact pre-change rollback source remain not evidenced/not verified. No re-patch. |
| T-SEO-010 / T-SEO-019 | Contextual internal-link recommendation map completed and documented; implementation not performed. |
| T-SEO-011 | Core Web Vitals lab/field measurement remains open; no score or CrUX result is claimed. |
| T-SEO-012 | Schema coverage triage complete for 32-page snapshot plus three new article sources; schema design, Rich Results validation and any approved implementation remain open. |
| Findings Register | 153 rows × 16 columns validated. 102 review-priority findings remain UNVERIFIED (93 canonicalised, 6 redirected, 3 canonical_missing); all high/medium priority rows have later evidence/status. |
| Full comparative audit | Not complete. The 32-page sitemap capture and 27-URL follow-up capture do not replace a comparable full re-crawl against the 189-page baseline. |

### Latest acceptance boundary

The current work materially advances sitemap/indexability, six Case Studies, bounded orphan/depth, contextual link planning, Schema coverage and findings quantification. It does **not** close Task #15: the important link-target checks, Bingbot 403 evidence, CWV lab/field data, current sitemap revalidation, canonical intent review, isolated backup/restore rehearsal and comparable full re-audit remain open. No Production change, index request or Issue closure was made.
