# Task 15 — Remaining Work Register

**File:** `raj-tasks/task-15/planing/leftover10-12.md`  
**Repository:** `iemawant/development`  
**Issue:** [RAJ Web Ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**Evidence cutoff:** updated through 2026-12-10, including owner-run controlled Bingbot User-Agent results. Revalidate live state before acting.  
**Purpose:** single execution-oriented checklist of the work still required before Task #15 can be submitted for final review.

> **Status rule:** “Open” means the acceptance evidence is incomplete. It does not automatically mean a confirmed defect exists. Do not patch Production, change indexability, submit indexing requests, or perform destructive/irreversible operations without the explicit approval required by the relevant team gate (including Issue #13 where applicable).

---

## 1. Immediate execution sequence

### [ ] 1. Resolve the PowerShell audit-script execution blocker

- Obtain the exact Desktop copy of the script that produced the PowerShell parser error; compare it byte-for-byte or by SHA-256 with the current repository version.
- Inspect the actual source and correct only the demonstrated syntax/compatibility issue.
- Run a parser-only validation under **Windows PowerShell 5.1**. Record the exact executable/version, script path, parser result and timestamp.
- Only after parser validation passes, run the script in read-only/low-load mode and retain its raw output.
- Reconcile any URL results with existing captures before requesting duplicate tests.
- **Guardrail:** the 2026-12-09 evidence explicitly corrects the earlier “parser fix” claim: ASCII cleanup did not prove PowerShell 5.1 syntax, and no parser PASS was established. Do not ask the owner to run the current file until this gate passes.
- Evidence: [PowerShell 5.1 parser status correction](../evidence/PRIORITY-AUDIT-POWERSHELL51-PARSER-FIX-2026-12-09.md).

### [x] 2. Refresh Sitemap, Robots and the three Blog Hub candidates

- Perform a fresh read-only capture of `https://rajtm.ir/sitemap.xml` and `https://rajtm.ir/robots.txt`.
- Revalidate current live HTML/HTTP/canonical/robots state for:
  - `/blog/hazine-tarahi-site.html`
  - `/blog/menu-online-ya-site-cafe.html`
  - `/blog/sabt-kasbokar-google-map-neshan-balad.html`
- Reconcile results with RI7-151, RI7-152 and RI7-153 and the 2026-12-07 32-URL snapshot. Distinguish current Production evidence from repository-source checks and owner-reported deployment.
- Confirm whether each page is intended to be indexable and whether it should be included in the sitemap. Do not add URLs solely because they return 200.
- Record XML validity, unique URL count, URL membership, response status, redirects, canonical target and robots directives.
- **Acceptance:** current evidence supports an explicit disposition for all three candidates and the sitemap is internally consistent.

### [x] 3. Complete the Tala Javaher read-only recheck; final indexability decision remains pending

- Recheck the four relevant Tala Javaher subpages and record current HTTP, canonical and robots directives.
- The existing instruction is to preserve `noindex` until the owner decides the intended indexability.
- Ask the owner for a page-by-page indexability decision if it is not already recorded in a newer authoritative comment.
- Do not remove `noindex`, add sitemap entries, or deploy changes without that decision and the required Production authorization.
- **Acceptance:** all four pages have an explicit management-approved indexability state, matching technical directives and owner-confirmed post-change live checks. Sitemap inclusion is excluded from this demo-page item's scope by explicit agreement.

### [x] 4. Finish important internal-link destination checks

- **Completed 2026-12-10:** reconciled the full 1,386-row same-host link inventory from 50 source pages, covering 138 distinct targets.
- Reused and crosswalked prior capture evidence for 68/68 targets previously marked `EXISTING-CAPTURE`; no duplicate HTTP requests were made for those targets.
- Performed/reconciled the 70-target low-load live capture: all 70 returned HTTP 200; no request was blocked and no 4xx/5xx destination was recorded.
- Corrected the interpretation of 52 apparent redirects caused by the audit normalizer stripping trailing slashes. Raw source hrefs confirm the actual links retain the slash and already match the captured final URL. The original CSVs remain unchanged.
- Dispositioned the two genuine redirect behaviors as functional aliases:
  - `/demos/pari-gold/index.html` → `/demos/pari-gold/` (demo homepage alias).
  - `/demos` → `/work.html` (portfolio/demo-listing alias).
- Dispositioned 14 Lumea/Tala query-filter URLs as intentional canonical consolidation to their clean base listing URLs.
- Rajico: owner confirms the demo should be indexable and reports changing robots to `index, follow`. Its actual internal href already includes the trailing slash. The pre-change capture is preserved; independent post-change HTTP/HTML/header verification is explicitly recorded as blocked/unverified, not falsely marked PASS.
- No confirmed broken destination was found; no Production files or settings were changed.
- **Acceptance:** all 138 targets have a traceable disposition; 68 prior-evidence targets have exact crosswalks, and all 70 new checks have recorded HTTP results and contextual dispositions. The Rajico post-change indexability recheck remains a documented owner-reported limitation.
- Final report: [Item 4 final reconciliation](../Task15-Internal-Links-Audit/ITEM4-FINAL-RECONCILIATION-2026-12-10.md).
- Per-target ledger: [138-target disposition CSV](../Task15-Internal-Links-Audit/target-disposition-138.csv).
- Run summary: [Item 4 run summary](../Task15-Internal-Links-Audit/ITEM4-RUN-SUMMARY-2026-12-10.txt).
- Raw evidence folder: [Task15-Internal-Links-Audit](../Task15-Internal-Links-Audit/).

### [x] 5. Investigate the Bingbot 403 — controlled test completed; original incident unresolved

- Reviewed the 2026-12-07 and 2026-12-10 robots.txt captures: `User-agent: *` + `Allow: /`; no Bingbot-specific disallow rule exists for ordinary public pages.
- Owner-run controlled User-Agent matrix completed on 2026-12-10: 9/9 GET requests returned HTTP 200 across Browser, simulated Bingbot and Googlebot for homepage, robots.txt and sitemap.xml.
- All three User-Agent variants returned identical body byte counts and SHA-256 values for each target; zero redirects and zero transport errors. No User-Agent-dependent 403 was reproduced from the owner's client IP in this test.
- Raw owner outputs: [CSV](../Task15-Bingbot-403/bingbot-ua-results-20261210-135934.csv) and [run summary](../Task15-Bingbot-403/bingbot-ua-run-20261210-135934.txt).
- **Limitation:** User-Agent simulation is not a request from a verified Microsoft Bingbot IP. It does not prove that genuine Bingbot requests are allowed and does not identify the source of the historical 403.
- **Disposition:** controlled test complete; original incident root cause unresolved pending exact affected URL/time, verified source IP, matching DirectAdmin access/error logs and host WAF/ModSecurity/CDN event.
- No Production, WAF, firewall, CDN or security settings were changed. Do not claim the historical 403 fixed; any security-rule change requires explicit authorization and a scoped rollback plan.
- Full analysis and decision guide: [Bingbot 403 investigation report](../evidence/BINGBOT-403-INVESTIGATION-2026-12-10.md).

---

## 2. Technical quality workstreams

### [x] 6. Review and disposition the remaining Findings Register items

- Reviewed all 102 rows that were `UNVERIFIED` at the start of this workstream.
- Corrected the structural baseline: the current register contains 154 data rows × 16 columns (not 153); the later T-SEO-008 row explains the one-row difference from the 2026-12-09 reconciliation.
- 2 redirect rows (RI7-011 `/demos`, RI7-040 Pari Gold `index.html`) are dispositioned as intentional functional aliases using Item 4's source-link and live-destination evidence.
- The other 4 redirects remain `REVIEWED_UNVERIFIED` because current response/source-link/owner-purpose evidence is incomplete.
- 93 canonicalised rows were reviewed by target family: 73 cross-domain rajindustrial.ir path-parity mappings, 19 same-host demo mappings with Item 4 source HTTP 200/canonical evidence but no proven content equivalence or owner intent, and 1 cross-subdomain mapping. No bulk canonical changes.
- 3 canonical-missing rows (Cherie, Classic, Mahrokh) remain unverified because no current exact raw-HTML/header canonical check was found for those URLs.
- Updated all 102 rows in `FINDINGS_REGISTER.csv` with row-specific status, classification, verified-severity disposition, root-cause explanation, evidence reference and next action. Two are `REVIEWED_DISPOSITIONED`; 100 are `REVIEWED_UNVERIFIED`.
- Full row-family analysis, exact finding IDs, evidence boundaries and owner actions: [Item 6 Findings Register review](../evidence/FINDINGS-REGISTER-ITEM6-REVIEW-2026-12-10.md).
- No Production files, canonicals, redirects, robots rules, sitemap or indexing controls were changed. No indexing request was submitted.
- **Acceptance:** every formerly unverified review row now has a defensible disposition or a clearly documented reason it remains unverified. This closes the review-and-disposition scope, not the underlying owner-intent/live-validation gaps.

### [ ] 7. Close the RI7-144–RI7-147 authorization and rollback evidence gap

- Technical canonical behavior for the four findings is recorded as owner-provided Production test PASS (4/4). Do not repeat the canonical patch/test absent regression evidence.
- **COMPLETE — owner evidence received 2026-12-10.** The owner confirmed the screenshot is Arshia's formal Production authorization for this exact four-file batch and confirmed all four uploaded HTML files are pre-change copies for 2026-12-07.
- Corrected file-to-host mapping is recorded in `item7/locations.md`: services.html, cafe-restaurant.html, packages.html and contact.html under `domains/rajtm.ir/public_html/`.
- All four supplied files decode to byte lengths exactly matching the four corresponding entries in the Task 12 SHA-256 manifest. The manifest hashes are recorded as references; they were not independently recomputed in this review. The owner's pre-change attestation is retained as provenance.
- Existing owner post-deploy test evidence remains PASS 4/4 (HTTP 200, zero redirects, exactly one expected self-canonical).
- A file-scoped rollback runbook and post-restore acceptance criteria are documented. No Production restore was needed or performed; no isolated restore rehearsal was run. Any future rollback is a separate action requiring fresh explicit authorization and hash verification before replacement.
- Detailed evidence: [RI7-144–RI7-147 authorization and rollback review](../evidence/RI7-144-147-authorization-rollback-review-2026-12-09.md).
- **Status:** Item 7 evidence collection, authorization, file mapping and rollback documentation scope COMPLETE. This does not claim that a restore was executed or rehearsed.

### [x] 8. Complete the image Alt review

**COMPLETE — 21/21 candidates individually reviewed and dispositioned (2026-12-10).**

- Reconciled the 21 empty-alt instances against the owner-run 2026-12-10 HTML capture across seven pages.
- Classified every instance: 3 RAJ brand marks and 9 Lumea note illustrations are decorative/redundant; 6 Tala category images are inside links with visible text labels supplying the link names; Aadin's hero is within an `aria-hidden="true"` wrapper; Poulad lightbox and Pari Gold Quick View are dynamic informative placeholders whose runtime alt values are assigned when opened.
- Preserved valid `alt=""` values; no invented or keyword-stuffed descriptions were added.
- Poulad and Pari Gold runtime evidence was reused as instructed: owner-browser validation exists for both; no duplicate test was needed.
- No local patch was warranted, so no artificial before/after diff was created. No Production change or deployment occurred.
- Full 21-row classification and evidence: [Item 8 individual image Alt review](../evidence/IMAGE-ALT-REVIEW-2026-12-10.md).
- **Acceptance:** all 21/21 candidates have an explicit classification and disposition. Item 8 is COMPLETE for this defined audit scope; this does not assert that every site image has been audited.

### [x] 9. Measure Core Web Vitals

**COMPLETE — representative lab baseline and prioritized findings documented (2026-12-10).**

- Completed mobile and desktop Lighthouse lab measurements for 10 distinct URLs covering Home, About, Services, Work, Blog listing, Blog article, Cafe/Restaurant, Case Study and Tala Javaher demo templates.
- Repeated Blog listing and Tala Javaher demo on both form factors. Repeated runs reproduced Blog mobile LCP 5.72–5.82 s and Tala mobile CLS 0.289–0.349.
- Reported LCP and CLS only where returned; lab INP was not provided (`null`). No lab result is presented as field data.
- CrUX/field LCP, INP and CLS were not retrieved in this run. Search Console is not connected to the OpenSEO project and no CrUX API key was configured; this is a retrieval limitation, not proof that CrUX has no data.
- Exact audit IDs and UTC execution windows are recorded. Provider did not expose exact Lighthouse version/build, device model/viewport, or CPU/network throttling profile; these remain explicitly unknown rather than inferred.
- Prioritized findings: Blog listing mobile image delivery and unused GTM JS; Tala Javaher mobile layout shift; mobile LCP on Home/About/Contact/Work; shared CSS/chatbot/font payload; Blog article hero image dimensions.
- Lighthouse redirect diagnostics conflict with URL-crawl captures showing HTTP 200 and zero redirects on several pages; redirect changes are not recommended until independently traced.
- Full metrics, methodology, limitations and audit references: [Core Web Vitals baseline](../evidence/CORE-WEB-VITALS-2026-12-10.md).
- Findings Register: RI7-154.
- No local source or Production changes were made. Any optimization remains subject to separate explicit Production approval.
- **Acceptance:** reproducible lab measurements and prioritized findings are documented for the defined representative sample. Field-data and provider-configuration limitations are explicitly disclosed. This is not a full-site census or remediation completion.

### [x] 10. Complete prioritized Schema.org QA

**COMPLETE — prioritized design review and source-level validation recorded (2026-12-10).**

- Reviewed all six Case Study pages, Work/portfolio, Blog Hub listing, six priority articles, and optional Services, Packages, Contact, About and Process pages in the 2026-12-10 owner-provided HTML/header capture.
- All six Case Study pages have self-canonicals and no JSON-LD. This is not automatically a defect. The three executed projects (Rafting Parsi, Raika, Hamisa) are explicitly separated from the three concept showcases (Nova Pet, Takapo, Pari Gold) on Work.
- Work and Blog Hub listing have no JSON-LD; documented a safe CollectionPage/ItemList design that preserves the two portfolio categories and matches visible article links.
- Parsed 9 JSON-LD scripts (three older priority articles, three new Blog Hub articles, three concept demo pages): **9/9 valid JSON, zero parse errors**. Reviewed headline, author, publication date, canonical/mainEntityOfPage and image/OG parity where present.
- The three new Blog Hub article schemas match visible headline, canonical, publication date (2026-10-24) and OG image URL. dateModified is absent; no unsupported modification date was invented. The new image URLs' HTTP reachability remains unverified.
- Found two confirmed semantic mismatches on concept demos: RI7-155 Nova Pet is marked LocalBusiness with operational contact/location/hours/price fields; RI7-156 Pari Gold is marked JewelryStore with operational contact/location/hours/Instagram identity despite its associated Case Study being a concept. RI7-157 Takapo's Organization/OnlineStore entity model requires owner decision; its schema itself discloses a demo/simulated payment.
- Optional type decisions: Service candidates on Services; no fixed-price Offer until price/availability semantics are unambiguous on Packages; ContactPage + only the displayed email; AboutPage + verified RAJ identity; Process should not be HowTo.
- Google Rich Results Test and Schema.org Validator were not executed: the available reader could not submit the interactive tests or return a result. No external validator PASS, image HTTP PASS or Search Console result is claimed.
- Findings Register added RI7-155–RI7-157. Full page-by-page findings, recommendations, validation output and limitations: [Prioritized Schema.org QA](../evidence/SCHEMA-PRIORITIZED-QA-2026-12-10.md).
- No HTML/JS/schema source change, Production deployment or indexing request was made. Remediation remains subject to explicit approval through Issue #13.
- **Acceptance:** prioritized design review and source-level JSON validation are complete; the three demo-entity findings remain open for owner-approved remediation. This does not claim that all schema is fixed or Google rich-result eligibility is established.

### [x] 11. Implement and validate the contextual internal-link recommendation map

**Status (2026-12-12): COMPLETE for the approved local implementation and acceptance scope.** Arshia's written approval covers experimental implementation of all 18 relationships in the local environment only. Production publication remains excluded and requires separate final authorization.

- Scope: **18 directed relationships**, **8 source pages**, and **12 unique destinations**, as defined in [the recommendation map](../evidence/CONTEXTUAL-INTERNAL-LINK-MAP-2026-12-09.md).
- Source evidence: the owner-provided enriched capture is preserved under [Task15-Item11-Enriched](../task15-item11/Task15-Item11-Enriched/), including all 8 source HTML snapshots, relationship context, destination headers and audit data. The original [Task15-Item11-Live-Audit](../task15-item11/Task15-Item11-Live-Audit/) outputs are retained.
- Candidate implementation: 8 HTML files under [candidate-patch](../task15-item11/candidate-patch/); 17 contextual links added and R11's existing descriptive body link retained while an adjacent generic duplicate was de-linked. R10 and R16 are contextual paragraph links; navigation-only links are excluded.
- Static acceptance: **18/18 contextual relationship paragraph-anchor checks PASS; 8/8 title-tag counts preserved; 8/8 H1 counts preserved.** See [static verification](../task15-item11/candidate-patch/STATIC-VERIFICATION-2026-12-12.md).
- Fresh owner-run live destination preflight (2026-12-12 11:01:34 +03:30): **12/12 PASS** — HTTP 200, zero redirects, requested/final URL equality, canonical/final URL equality, zero script errors. Raw CSV/TXT are in [Task15-Item11-Live-HTTP-Check](../task15-item11/Task15-Item11-Live-HTTP-Check/); interpretation is in [live HTTP recheck report](../evidence/ITEM11-LIVE-HTTP-RECHECK-2026-12-12.md).
- **Owner-confirmed local acceptance:** all 8 pages and all 18 contextual link destinations were manually tested and passed. Owner also confirms all 8 pages render correctly in desktop and mobile layouts and keyboard testing activates the correct destinations.
- Evidence classification and limitations: local browser, responsive and keyboard results are owner-confirmed manual tests. Screenshots/recordings were unavailable. Separate visual focus-indicator assessment was not supplied. No automated local HTTP report was supplied in the final acceptance message; none is claimed.
- No Production files, hosting settings, sitemap, robots, canonical, redirect or indexability controls changed. No indexing request was submitted. Production deployment remains unauthorized.
- Full final report: [Item 11 final implementation and acceptance report](../evidence/ITEM11-FINAL-IMPLEMENTATION-AND-ACCEPTANCE-2026-12-12.md).
- Historical review and implementation details: [Item 11 contextual internal-link review](../evidence/ITEM11-CONTEXTUAL-INTERNAL-LINK-REVIEW-2026-12-10.md).

**Acceptance:** Item 11 is COMPLETE for the approved local implementation and validation scope. The missing screenshots and focus-style evidence are disclosed, not misrepresented. **Next active item: 12 — comparable full RAJ Intelligence re-audit.** Task #15 remains OPEN / IN PROGRESS; do not close the parent Issue.

### [x] 12. Perform a comparable full RAJ Intelligence re-audit

**Status (2026-12-12): COMPLETE — fresh full run validated, compared and archived.**

- Validated uploaded `audit (3).json`: 944,641 bytes; SHA-256 `72c0e5c344f0f9dc76a6a60a5c4965035a21026e00b643208804ae2533abc493`.
- Execution metadata is internally consistent: runAt 2026-12-12 08:14:26.661 UTC (11:44:26.661 Iran time), start URL `https://rajtm.ir/`, scope `technical-findings`, mode `deep`, completed marker, 207 discovered URLs and 207 unique page records, pageLimit 500, interval 1,000 ms, both parallel modes false.
- Sitemap `/sitemap.xml` returned HTTP 200; one sitemap parsed; 52 URLs discovered and checked; no pending, blocked or interrupted crawl state.
- Current results: 207 pages, 215 requests, 201 HTTP 200, 6 HTTP 301, zero failed statuses; 126 findings: 97 canonicalised, 19 h1_multiple, 6 redirected, 4 h1_missing. No health score was provided.
- URL-set comparison against both historical full runs: all 189/189 historical URLs remain present, plus 18 additional URLs; zero historical URLs missing. All 8 status=0 URLs in the 2026-12-02 run and all 3 in the 2026-11-29 run now return HTTP 200.
- H1 review: 18 Blog Hub articles show duplicate identical H1 text; Ivan demo has two distinct H1 headings and must be treated separately. Four demo pages have no H1 detected in received HTML (Cherie, Classic, Khaneh-gard, Mahrokh).
- Redirect review: six redirects all terminate HTTP 200; five are index.html-to-directory normalization and one maps `/demos` to `/work.html`.
- Canonical review: 97 canonicalised signals are not 97 confirmed defects; 73 point to rajindustrial.ir, 23 to rajtm.ir and one to demos.rajtm.ir. Intentional demo-to-live mappings must not be bulk changed.
- Historical total findings (134 / 140) are not directly comparable to 126 because the current crawl covers 18 more URLs, has no fetch failures, and the engine's emitted finding categories differ. No health score or indexation state is inferred.
- Full final analysis: [Item 12 final comparative re-audit](../evidence/ITEM12-COMPARABLE-RAJ-INTELLIGENCE-REAUDIT-FINAL-2026-12-12.md).
- Raw export archived: `../RAJ-Intelligence/reports/RAJ-Intelligence7.0-report-2026-12-12.json`.
- No Production changes, indexation requests, sitemap/robots edits or remediation patches were made. Follow-up fixes are separate work and require local validation/approval.
- The Item 12 completion summary was posted to the Task #15 Team Board / Issue thread after documentation was finalized.


### [x] 13. Verify search indexation evidence where access permits

**Status (2026-12-12): COMPLETE — Search Console connected; all 154 URLs returned by the 3-month GSC page-performance report inspected and documented.** This is completion of the evidence-gathering scope, not remediation of every discovered issue.

- Verified OpenSEO project `RAJ Website Performance — Task 15`, project ID `6b0c1a3c-ae03-4255-92d1-c07c5b71ceeb`; Search Console connected to `sc-domain:rajtm.ir`.
- Retrieved final Web page-performance rows for 2026-09-09 through 2026-12-09; 154 unique URLs returned. Inspected **154/154** using URL Inspection in batches of no more than 10.
- Coverage states: **104 Submitted and indexed; 11 Page with redirect; 15 Alternate page with proper canonical tag; 19 Excluded by noindex; 3 Duplicate without user-selected canonical; 2 Not found (404)**.
- Recorded **35 user-declared vs Google-selected canonical differences**. These are review signals, not automatically 35 defects; validate intent and content identity before changing them.
- Three URLs returned Rich Results FAIL: Roastkhaneh, Aniline and Volta. Rich-result eligibility is separate from indexability.
- Owner-provided Shirt Print Live Test (2026-12-12 12:52 local) confirmed fetch/indexing eligibility and the owner submitted Request Indexing. A subsequent stored URL Inspection now reports **Submitted and indexed**, last crawl 2026-12-12T09:24:37Z, with user and Google canonical both `https://rajtm.ir/demos/shirt-print/`.
- Darokhaneh's stored inspection remains dated 2026-12-09 and still reflects the former user canonical to `/mehrgan-pharmacy/`; after the owner's live correction it needs a fresh Live Test / recrawl before the new declaration is reflected in stored index data. Nabz stored inspection is dated 2026-11-03; user reports both slash variants resolve to the same page. These are follow-up recrawl checks, not blockers to completion of evidence capture.
- Detailed URL-level results, canonical mismatches, noindex/duplicate/404 exceptions, Rich Results failures, limitations and change-control statement: [Item 13 Search indexation verification](../evidence/ITEM13-SEARCH-INDEXATION-VERIFICATION-2026-12-12.md).
- No Production changes, indexing requests by this audit, Bing IndexNow submission or Team Board comment were made. Shirt Print's indexing request was submitted by the owner through Search Console.
- **Acceptance:** all 154 URLs surfaced by the selected GSC performance window have authoritative inspection records; results and limitations are archived. This is not a full sitemap-wide inspection of every possible domain URL. Follow-up remediation of canonical, noindex, 404 and Rich Results findings is separate work.


### [x] 14. Backup integrity and isolated restore rehearsal

**Status (2026-12-12): COMPLETE for the agreed Item 14 scope.** The 3-Dec archive passed complete integrity audit and isolated extraction; all 4,319 regular files were verified, the in-root symlink resolved, and the four approved 7-Dec pre-change rollback files matched 4/4. The technical owner has accepted provider-assisted service recovery as the operational control for database/mail/DNS/cron/configuration components; those services were not independently restored or runtime-tested in this rehearsal.

- Four preserved pre-change files under item7/ independently match the Task 12 manifest (4/4); isolated repository copies under item14/isolated-restore/restore-set/ also match 4/4.
- **Preferred rollback artifact:** backup-Dec-03-2026-1.tar.gz; local size 184,823,316 bytes; SHA-256 e8893e9ef9c6435a48fb4d67af852a9ede4d199923f85a72bea67bc9818162b6.
- Complete archive audit: 4,844 members; 4,319 regular files, 524 directories, one symlink, zero hardlinks/special entries; 211,169,256 uncompressed regular-file bytes. No duplicate paths, unsafe paths, read errors or size mismatches.
- Owner-run isolated restore: 4,319/4,319 regular files extracted and re-hashed; domains/rajtm.ir/private_html -> ./public_html resolved inside the isolated restore tree; four approved pre-change HTML references matched exact size and SHA-256 (4/4). Detailed report: item14/ITEM14-DEC03-ARCHIVE-AUDIT-2026-12-12.md.
- The 9-Dec archive is internally valid and its 4,336 regular files were extracted and verified, but its four corresponding rollback files matched the approved references **0/4**. It is not accepted as the rollback source for the 7-Dec four-file batch; see item14/ARCHIVE-2026-12-09-EXTRACTED-FOUR-FILE-CHECK.csv.
- **Owner-confirmed provider controls:** DirectAdmin's manual-backup workflow states that a requested backup is available within at most one hour; the responsible technical owner confirms the displayed backup date corresponds to the generation date and that management is aware. These are owner-confirmed operational statements, not independently captured provider job metadata.
- **Service-level boundary:** database/mail/DNS/cron/hosting-configuration restoration was not independently rehearsed. The responsible technical owner accepts the hosting provider's supported rollback/support process for these components. Do not describe these services as independently restore-tested.
- **Production impact:** none. No Production restore, overwrite, deploy, hosting setting, database, mailbox, DNS or cron operation was performed. The archive, extracted tree, raw manifest and secrets were not uploaded.
- Full technical report: item14/ITEM14-BACKUP-INTEGRITY-AND-RESTORE-REHEARSAL-2026-12-12.md; Dec-03 audit: item14/ITEM14-DEC03-ARCHIVE-AUDIT-2026-12-12.md; isolated restore script: item14/scripts/task15-item14-dec03-isolated-restore.py.

**Acceptance:** Item 14 is COMPLETE for the agreed scope based on the verified Dec-03 isolated restore and the technical owner's explicit acceptance of provider-assisted service recovery. Provider job ID/export and independent database/mail/DNS/cron runtime tests are retained as limitations/owner-accepted boundaries, not claimed as PASS. No Issue #15 comment or board update has been made.

### [ ] 15. Final acceptance review and Issue #15 handoff

- Reconcile all workstreams against the actual Issue #15 acceptance criteria and latest management comments.
- Update `EXECUTION_LOG.md`, `FINDINGS_REGISTER.csv`, relevant evidence documents and this plan with outcomes, exact paths, commit links and test references.
- Ensure every claim is labelled accurately: independently tested, owner-tested, owner-reported, recommendation-only, blocked or not yet tested.
- Check that no files outside `raj-tasks/` were changed and that no unauthorized Production operation occurred.
- Prepare one structured final Issue #15 comment with completed work, acceptance evidence, unresolved risks, blockers and exact next actions.
- Request Review only when the evidence package is ready. Do not mark the Issue Done until the responsible approver explicitly accepts it.

---

## 4. Already completed or recommendation-ready — do not redo by default

The following work has existing evidence and should be treated as completed for its documented scope, subject to regression checks:

- 2026-12-07 sitemap XML integrity and 32-URL snapshot validation; **current** sitemap state and three article candidates still need refresh.
- Six Case Studies: HTTP 200, zero redirects, self-canonical, index/follow, one H1, sitemap membership and bounded graph depth in the 2026-12-07 capture; Search Console indexation is not thereby proven.
- Bounded internal-link graph: 764 same-host anchor rows, 29 source pages; all 32 pages in the captured sitemap set reachable from Home, no orphan within that bounded set, depth distribution 1/9/22 at levels 0/1/2. This is not a whole-site rendered-DOM crawl.
- Contextual internal-link recommendation map: implemented and locally accepted for the approved scope; Production deployment remains unauthorized.
- Schema coverage triage: prepared, not a complete schema implementation or Rich Results validation.
- Q-001/Q-002/Q-003 validation and Q-003 image asset checks: existing evidence should be reused.
- Owner-reported canonical post-deployment check for RI7-144–RI7-147: 4/4 PASS; authorization and rollback evidence remain open.
- Previously verified HTTP/H1/canonical/demo results: regression-only unless new evidence contradicts them.

---

## 5. Global execution guardrails

1. **No unapproved Production changes.** Issue #13 is the relevant approval gate; a technical PASS or past deployment is not proof of authorization.
2. **No blind fixes.** Validate URL intent, target equivalence, page content and owner decision before canonical, redirect, robots, sitemap, schema or link changes.
3. **No false closure.** A crawler label, absent schema, URL outside sitemap, or missing field is not automatically a defect.
4. **No duplicate testing.** Reuse prior captures and test only uncovered scope or regressions.
5. **Evidence-first.** Keep raw output, timestamps, exact commands/tool versions, file paths, hashes and before/after diffs where applicable.
6. **Protect secrets.** Never commit credentials, tokens, private keys, session cookies or sensitive hosting data.
7. **Scope discipline.** All Task 15 repository changes remain under `raj-tasks/`; preserve existing files and history.
8. **Status discipline.** Keep the Issue in its current workflow state until the work is genuinely ready for Review; only the responsible approver can authorize Done.

---

## 6. Final completion gate

Task #15 is **not complete** until, at minimum:

- [ ] The current sitemap/article/Tala indexability decisions are evidenced.
- [ ] Important internal-link destinations and Bingbot 403 have evidence-backed dispositions.
- [ ] The PowerShell audit path is validated and the comparative re-audit is reproducible.
- [ ] Remaining Findings Register review items are classified without treating raw crawler findings as confirmed defects.
- [ ] RI7-144–RI7-147 authorization and rollback gaps are resolved or formally accepted as governance exceptions.
- [ ] Alt, CWV and prioritized Schema work have documented results and approvals where changes are proposed.
- [ ] Backup integrity/isolated restore evidence is complete where required.
- [ ] Final evidence and Issue #15 handoff are reviewed and explicitly accepted by the responsible approver.

**Current overall status:** IN PROGRESS — substantial implementation and audit evidence exists, but the comparative re-audit and several acceptance workstreams remain open. No Production change, indexing request or Issue closure is authorized by this file.


## Status reconciliation — 2026-12-10

**Item 1 (PowerShell audit-script execution blocker): operationally resolved for the successful v2 artifact; historical failed-file provenance remains open.** The 2026-12-09 owner-run capture and Issue #15 comment report a Windows PowerShell 5.1 parser result of `FINAL SCRIPT SYNTAX: PASS` and a completed 35-page read-only capture. The exact successful script was preserved unchanged at [`scripts/task15-priority-pages-sitemap-audit-final-candidates-v2.ps1`](../scripts/task15-priority-pages-sitemap-audit-final-candidates-v2.ps1). The earlier exact Desktop file that produced parser diagnostics is not present in the available Library artifacts, so no byte-for-byte comparison with that failed copy is claimed. Do not repeat the successful 35-page audit solely to redo this step. See [Step 1 artifact reconciliation](../evidence/STEP1-POWERSHELL-AUDIT-ARTIFACT-RECONCILIATION-2026-12-10.md).

**Next active item: 3 — Obtain and apply the Tala Javaher indexability decision.** Item 2 has been completed for its defined scope; the historical PowerShell provenance limitation under item 1 remains documented separately.

### Item 2 closure — 2026-12-10

**COMPLETE — technical capture, management disposition, owner-reported production update and Search Console resubmission recorded.**

- The owner-run capture `Task15-Priority-Audit-20261210-115124` was reviewed and archived. It established the pre-change sitemap state (50 unique URLs per capture README; raw XML had 50 `loc` and 50 `lastmod` elements) and HTTP 200 for sitemap.xml and robots.txt.
- All three Blog Hub candidates were verified in that capture as HTTP 200, zero redirects, one self-canonical, `index, follow`, one H1 and one detected BlogPosting JSON-LD type. They were linked from `/blog.html`; Hazine and Menu also had contextual article cross-links.
- Management explicitly approved inclusion of all three articles. The owner then reports adding the three entries to production `sitemap.xml`, resubmitting `sitemap.xml` in Google Search Console and resolving the displayed URL-count discrepancy.
- The complete sitemap text supplied by the owner after the change contains 53 `loc` entries: 10 main-site pages, 8 demo landing pages, 26 earlier blog articles, 3 newly included Blog Hub articles and 6 Case Studies.
- RI7-151–RI7-153 are updated to **OWNER_REPORTED_RESOLVED** for sitemap coverage. The production deployment and Search Console processing are owner-reported, not independently fetched or inspected by the assistant.
- Sitemap submission and membership do not prove Google indexation. URL Inspection remains a separate workstream.
- The README refers to `sitemap-warnings.txt`, but that file was absent from the committed capture directory; its reported zero-warning count is treated as README-reported only. The prior capture was raw-HTML/regex-based, not a rendered-DOM or search-engine indexation test.
- No robots.txt, article HTML, canonical, robots directive, schema or other production setting was changed in this step.
- Full closure evidence: [Step 2 sitemap inclusion and Search Console resubmission](../evidence/STEP2-SITEMAP-BLOGHUB-INCLUSION-AND-GSC-RESUBMISSION-2026-12-10.md), alongside [Step 2 fresh capture](../evidence/STEP2-SITEMAP-ROBOTS-BLOGHUB-CAPTURE-2026-12-10.md).

**Next action:** proceed sequentially to item 4. The owner has reported that management approved indexing all four Tala Javaher subpages and that the demo disclosure comment plus `index, follow` were applied to all four. See the updated Step 3 evidence. Post-change live verification, sitemap membership and URL Inspection remain pending.


### Item 3 technical recheck — 2026-12-10

**OWNER-REPORTED IMPLEMENTATION COMPLETE (4/4); POST-CHANGE TECHNICAL ACCEPTANCE PENDING.** The owner-run capture `Task15-Tala-Recheck-20261210-122129` was reviewed. All four requested pages returned HTTP 200, zero redirects, one exact self-canonical, and exactly one `noindex, follow` meta directive; no `X-Robots-Tag` header was present. The former duplicate robots declarations on `gems.html` and `shop.html` are absent in this capture. The owner subsequently reported a direct management decision to index all four pages and confirmed that each page now contains the RAJ PORTFOLIO DEMO source comment and uses `index, follow`. This new management decision supersedes the earlier temporary noindex instruction. The edits are owner-reported and have not yet been independently verified in a post-change live capture. Sitemap membership and URL Inspection remain unconfirmed. `RI7-123`–`RI7-131` were reconciled where covered; `RI7-129` (`index.html` redirect) was outside this capture and remains untouched. See [Step 3 Tala recheck evidence](../evidence/STEP3-TALA-INDEXABILITY-RECHECK-2026-12-10.md).

**Next active item:** 4 — important internal-link destination checks, reusing prior captures and avoiding duplicate requests. In parallel, obtain a fresh owner-run or authorized live capture of the four Tala pages to verify the new index directives, canonical and response headers; check sitemap membership and perform URL Inspection where available.


### Item 3 — management decision and owner-reported implementation update (2026-12-10)

Management explicitly approved indexation of all four Tala Javaher subpages. The owner reports adding the `RAJ PORTFOLIO DEMO` source comment and changing each page from `noindex` to `index, follow`. This supersedes the earlier temporary instruction to preserve `noindex`. The source-edit stage is complete by owner report; post-change live HTTP/header/canonical verification, sitemap membership and Google URL Inspection are still pending. See [Step 3 indexability and demo-disclosure record](../evidence/STEP3-TALA-INDEXABILITY-AND-DEMO-DISCLOSURE-2026-12-10.md).

### Item 3 source mirror synchronization — 2026-12-10

The four repository HTML mirrors under `raj-tasks/task-15/tala-javaher/` were found to be stale: each still contained `noindex, follow` and lacked the reported demo comment. To keep the Task 15 source package aligned with the owner's reported implementation and the explicit management decision, the four files were updated in the repository only:

- `about.html`
- `contact.html`
- `gems.html`
- `shop.html`

Each now has the exact `RAJ PORTFOLIO DEMO` source comment and exactly one `index, follow` robots meta declaration. This repository synchronization does **not** prove the live host has the same bytes or directives. The assistant's direct live URL fetch attempts were unavailable in this session; post-change Production HTTP/redirect/header/canonical checks and sitemap membership remain pending. Do not advance to item 4 or comment on Issue #15 until item 3's remaining acceptance checks are resolved or explicitly documented as blocked by the owner/manager.


### Item 3 closure — 2026-12-10

**COMPLETE (4/4) for the agreed scope.** Management explicitly approved indexability for all four Tala Javaher subpages. The owner reports applying the exact `RAJ PORTFOLIO DEMO` source disclosure and `index, follow` directive to About, Contact, Gems and Shop. The four repository mirrors were fetched and checked after synchronization: each contains the disclosure comment and exactly one `index, follow` robots meta declaration.

The owner also confirmed manually verifying all four live pages after the changes: HTTP 200, no unexpected redirects, expected canonical, `index, follow`, no `X-Robots-Tag: noindex`, and the demo comment in live HTML. The owner confirmed URL Inspection was performed in Google Search Console; the precise indexed/not-indexed state was not provided, so no Google-indexation claim is made. These live and Search Console checks are owner-confirmed, not independently executed by the assistant.

**Sitemap decision:** sitemap inclusion is deliberately excluded from this item. These are subpages of a fictional portfolio demo; by agreement, they will not be added to the main RAJ sitemap and no separate demo sitemap will be created. This is an explicit scope decision, not a failed test.

Detailed evidence: [Step 3 indexability and demo-disclosure closure](../evidence/STEP3-TALA-INDEXABILITY-AND-DEMO-DISCLOSURE-2026-12-10.md).

**Next active item: 7 — close the RI7-144–RI7-147 authorization and rollback evidence gap.** Item 6's row-by-row review is complete; 100 findings remain explicitly unverified pending target/owner evidence. Item 5's controlled test passed, while the original real-Bingbot incident remains unresolved pending host/WAF/CDN logs. Task #15 remains IN PROGRESS and must not be marked Done until the responsible approver explicitly accepts the full task.


## Item 11 closure and next active item — 2026-12-12

Item 11 is complete for the approved local-only implementation and validation scope. The owner confirmed 8/8 source pages, 18/18 contextual link destinations, desktop/mobile rendering and keyboard destination activation. Static checks were 18/18 relationships and 8/8 title/H1 preservation; fresh live destination preflight was 12/12. Local browser/responsive/keyboard results are owner-reported manual acceptance; screenshots were unavailable and separate focus-indicator styling was not independently evidenced. No Production deployment occurred. See [final Item 11 report](../evidence/ITEM11-FINAL-IMPLEMENTATION-AND-ACCEPTANCE-2026-12-12.md). **Next active item: 12.** Parent Issue #15 remains open/in progress.


## Item 14 — 2026-12-12 evidence update: 3-Dec archive audit

The owner supplied a complete WSL2 audit of `backup-Dec-03-2026-1.tar.gz`. The local SHA-256 is `e8893e9ef9c6435a48fb4d67af852a9ede4d199923f85a72bea67bc9818162b6`. TAR inventory: 4,844 members (4,319 regular files, 524 directories, one symlink, no hardlinks or special entries). The audit read and hashed all 4,319 regular-file streams (211,169,256 uncompressed bytes) and reported no duplicate paths, unsafe paths, read errors or size mismatches. The four approved pre-change HTML files were read directly from the archive and matched their expected byte lengths and SHA-256 values **4/4 PASS**.

This establishes the 3-Dec archive as the preferred candidate for the four-file 7-Dec rollback set. It does **not** yet establish successful filesystem extraction or full hosting-account restorability. The separate 9-Dec archive remains internally valid and fully extracted, but its four corresponding files matched the approved pre-change references **0/4** and it is not accepted for this rollback set.

Detailed sanitized evidence: [Item 14 — 3-Dec archive audit](../item14/ITEM14-DEC03-ARCHIVE-AUDIT-2026-12-12.md).

**Remaining Item 14 gates:**
- [ ] Extract the full 3-Dec archive into a new isolated WSL2 directory; do not overwrite the existing 9-Dec restore.
- [ ] Recompute SHA-256 and sizes for all extracted regular files against the archive stream; verify the single symlink target and resolution.
- [ ] Recheck the four required extracted HTML files against the approved pre-change manifest (4/4 expected).
- [ ] Obtain provider-generated creation timestamp, backup job ID and authoritative account scope; local filesystem timestamps are not provider provenance.
- [ ] Determine whether database/mail/DNS/cron/config service-level restore rehearsal is required; if undertaken, use disposable isolated services only.
- [ ] No Production restore, overwrite or hosting configuration change.

**Current disposition: Item 14 OPEN / PARTIAL.** Archive stream integrity and four-file archive membership/content are now PASS for 3-Dec; isolated filesystem extraction, symlink resolution and provider provenance remain pending. Do not mark Item 14 complete or post an Issue #15 comment yet.


### Item 14 tooling update — 2026-12-12

A dedicated isolated extractor/verifier is now committed at [`item14/scripts/task15-item14-dec03-isolated-restore.py`](../item14/scripts/task15-item14-dec03-isolated-restore.py). It pins the 3-Dec archive digest, rejects unsafe paths/duplicates/special entries, validates relative symlinks, hashes all extracted files and checks the four rollback references. It is designed to run in the owner's WSL2 environment; it has not yet been executed there. **Do not close Item 14** until its owner-run result, symlink check and required provenance/service-level decisions are recorded.


### Item 14 isolated restore execution update — 2026-12-12

The owner has now run the committed Dec-03 WSL2 restore script. The supplied terminal output confirms the expected archive SHA-256, successful extraction and post-extraction hashing of **4,319/4,319** regular files, successful resolution of the one `private_html -> ./public_html` symlink inside the isolated restore tree, and exact match of the four approved pre-change HTML references (**4/4**). Terminal result: `STATUS = PASS`.

The isolated restore directory is `~/task15-item14-dec03-isolated-restore-20261212`; JSON report and CSV manifest remain local. They have not been uploaded because the full manifest may expose sensitive hosting/account paths.

**Updated gates:**
- [x] Extract the full 3-Dec archive into a new isolated WSL2 directory.
- [x] Recompute and verify all extracted regular-file hashes against archive contents (4,319/4,319).
- [x] Verify the single symlink target and resolution.
- [x] Recheck the four required extracted HTML files against the approved pre-change manifest (4/4).
- [ ] Obtain provider-generated creation timestamp, backup job ID and authoritative account scope.
- [ ] Obtain responsible-approver decision on whether isolated database/mail/DNS/cron/configuration service-level restore tests are required; do not infer service restorability from archive membership.
- [x] No Production restore, overwrite or hosting configuration change was performed.

**Current disposition: Item 14 OPEN / PARTIAL.** The bounded archive and four-file restore rehearsal has passed. Provider provenance and service-level restore scope remain unresolved. No Issue #15 comment or board update until those gates are resolved or explicitly accepted.
