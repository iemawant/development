# Task 15 — Remaining Work Execution Plan (12 December 2026)

**Repository:** `iemawant/development`  
**Target file:** `raj-tasks/task-15/planing/leftover-12-12.md`  
**Parent issue:** [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**Evidence cutoff:** 2026-12-12, including the latest 32nd Issue comment and the Item 12, 13 and 14 reports.  
**Purpose:** one execution-ready register of the remaining acceptance gaps for Task #15. This is not a copy of the original Task #15 scope and does not reopen work already accepted.

> **Status semantics**
> - **OPEN:** a specific acceptance test, decision or evidence item remains outstanding.
> - **BLOCKED:** the next step requires evidence/access/approval that is not currently available.
> - **OWNER-REPORTED:** the owner reports completion, but the result has not been independently inspected.
> - **DECISION REQUIRED:** the technical evidence exists, but an authorized owner/manager must choose the intended behavior.
> - An open review item is not automatically a confirmed defect. Do not patch Production, change indexing controls, submit indexing requests, alter security rules, or deploy local candidate work without the applicable explicit approval.

---

## 1. Current position — what is already complete and must not be repeated

The following work is considered complete for its documented scope. Reuse its evidence; perform regression checks only when new evidence justifies them.

| Workstream | Accepted state / boundary |
|---|---|
| Initial RAJ Intelligence baseline | Historical 189-URL snapshots and raw findings are archived. The old 134/140 finding totals are not counts of confirmed defects. |
| Priority URL checks and three historical status=0 URLs | Current independent/owner-run checks returned HTTP 200. The historical crawler failure cause is not established; do not label them current 404s. |
| Item 2 — Blog Hub sitemap additions | Management-approved addition of the three articles was reported by the owner; updated sitemap was submitted in Search Console. Item 12 later parsed 52 sitemap URLs; the owner-supplied post-change XML contained 53 `loc` tags. The exact current sitemap inventory/count still needs one reconciliation capture (see Workstream 3), not another implementation of the three additions. |
| Item 3 — Tala Javaher indexability | Management approved `index, follow` and demo disclosure on About, Contact, Gems and Shop. Owner reports live checks and URL Inspection for all four. Sitemap inclusion was explicitly excluded from this demo-subpage scope. Do not revert to the former noindex instruction. |
| Item 4 — Internal link destination checks | 138 targets dispositioned; 68 crosswalked to prior captures and 70 live-checked (70/70 HTTP 200). No confirmed broken destination. Rajico post-change verification remains an owner-reported limitation in the underlying report. |
| Item 5 — Bingbot controlled test | 9/9 simulated Browser/Bingbot-UA/Googlebot requests returned HTTP 200. This does **not** resolve the original real-Bingbot 403 incident; see Workstream 5. |
| Item 6 — Findings Register review | 102 formerly unverified review rows were dispositioned; two redirects were classified as intentional. 100 remain explicitly unverified; see Workstream 4. |
| Item 7 — RI7-144–RI7-147 authorization/rollback evidence | The exact four-file batch authorization, file mapping, pre-change references and owner-reported post-deploy canonical test are documented. Do not re-patch or repeat the canonical test absent regression. |
| Item 8 — Image alt review | 21/21 candidates individually classified. No blanket alt patch is warranted. |
| Item 9 — Core Web Vitals lab baseline | Representative mobile/desktop Lighthouse lab measurements for 10 URL templates are complete. Field data is not present; see Workstream 7. |
| Item 10 — Prioritized Schema QA | Source-level QA is complete. Three semantic findings RI7-155–RI7-157 remain for owner decision/remediation; see Workstream 6. |
| Item 11 — Contextual internal links | 18 relationships across 8 local candidate pages implemented and accepted locally; 12/12 destination preflight passed. Production deployment was not authorized and is not part of the accepted local-only scope. |
| Item 12 — Comparable RAJ Intelligence re-audit | Complete 2026-12-12 run: 207 unique URLs, 215 requests, 201 HTTP 200, six HTTP 301, zero failed statuses; all 189 historical URLs retained and 18 additional URLs discovered. Do not repeat the full crawl without a material reason. |
| Item 13 — Search Console indexation evidence | 154/154 URL Inspections returned. Results and limitations are documented. The remaining URL-level dispositions are follow-up decisions, not a reason to repeat all 154 inspections. |
| Item 14 — Backup integrity and isolated restore | **COMPLETE for the agreed scope.** The 3-Dec archive passed full member audit, isolated extraction and post-extraction hashing (4,319/4,319), symlink resolution and four pre-change rollback file matches (4/4). Owner accepts provider-assisted recovery for database/mail/DNS/cron/hosting configuration; those service restores were not independently runtime-tested. Do not reopen Item 14 absent new evidence. |

### Item 12 version/coverage interpretation — no duplicate audit

The 2026-12-12 report is internally complete within its configured discovery scope: 207/207 discovered URL records, 52/52 sitemap URLs parsed/checked, no blocked or pending URLs, and explicit completed state. The product UI label “RAJ Intelligence 7.0” and embedded engine identifier `raj-local/0.9` are different version fields; the report records this distinction. The crawl does not prove discovery of every conceivable URL on the domain.

---

## 2. P1 — Verify the 18 Blog Hub H1 corrections and resolve the Change-Control exception

**Status:** OPEN — owner-reported Production change; independent technical verification and management disposition required.  
**Source:** Issue comments [#7650727668](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7650727668) and [#7651177259](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7651177259).

Arshia instructed that the 18 duplicate H1 corrections be made in Local/Preview only, with Production publication requiring separate approval. The owner subsequently reported that the second H1 was removed directly on the live host. The owner reports 36 H1 before and 18 after, but no independent post-change DOM capture, file diff or per-URL count is attached. The location of the change therefore conflicts with the stated Change-Control instruction; this must be resolved explicitly, not silently treated as accepted.

### Exact affected articles

1. `ai-brand-visibility.html`
2. `better-performance-with-fewer-resources.html`
3. `branding-marketing-systemization-priority.html`
4. `business-consulting-vs-execution.html`
5. `business-growth-plan.html`
6. `business-investment-roi-guide.html`
7. `business-process-automation-selection.html`
8. `business-progress-kpis.html`
9. `business-systemization.html`
10. `customer-management-sales-follow-up.html`
11. `differentiate-brand-from-competitors.html`
12. `digital-investment-roi.html`
13. `digital-transformation-planning.html`
14. `does-my-business-need-a-website.html`
15. `google-customer-acquisition.html`
16. `one-company-or-multiple-service-providers.html`
17. `seo-vs-geo.html`
18. `where-to-start-business-growth.html`

### Execution steps

- [ ] Obtain or create a read-only live capture for all 18 exact URLs, recording timestamp/timezone, HTTP status, final URL, canonical, robots and the full rendered DOM H1 count.
- [ ] Independently verify **18/18 pages have exactly one H1** and that the retained H1 is the intended page-level title.
- [ ] Compare the current source/live HTML against the preserved pre-change source where available. Confirm that only the intended duplicate H1 was removed; explicitly check article text, URL, canonical, internal links, metadata and JSON-LD were not unintentionally changed.
- [ ] Record per-URL before/after counts and exact source evidence. Keep owner-reported 36→18 separate from independently measured counts.
- [ ] Ask the responsible manager to formally disposition the fact that the owner reports a direct Production edit despite the Local/Preview-only instruction. Record whether the current live state is accepted, needs a separately approved correction, or requires another action. **Do not revert or make another Production edit autonomously.**
- [ ] Update the 18 related Findings Register rows only after the verification and governance disposition; preserve the original report and audit trail.

**Acceptance:** 18/18 independent DOM results equal one H1; no unintended content/URL/canonical/link changes; Change-Control exception explicitly dispositioned by the responsible approver.

**Evidence to retain:** per-URL capture CSV/JSON, sanitized HTML/DOM evidence, before/after diff or hash comparison, timestamp and manager decision. Do not upload secrets or unrelated hosting data.

---

## 3. P1 — Reconcile the current Sitemap inventory after the approved Blog Hub additions

**Status:** OPEN — final post-change inventory/count reconciliation.  
**Existing evidence:** Item 2 completion report; Item 12 completed audit; owner-provided sitemap text.

The owner reports that the three approved articles were added and the sitemap resubmitted. The supplied post-change XML text contained 53 `loc` tags, while the 2026-12-12 RAJ Intelligence export reports 52 sitemap URLs discovered and checked. These figures may reflect different capture times or counting/parser scope; the available evidence does not yet explain the one-URL difference.

### Execution steps

- [ ] Capture the current live `https://rajtm.ir/sitemap.xml` and `https://rajtm.ir/robots.txt` read-only, with timestamp, HTTP status and final URL.
- [ ] Parse the XML independently; report raw `loc` count, unique URL count, duplicate count, malformed entries and any sitemap index/child sitemap structure.
- [ ] Compare the exact current URL set with the 52 URLs in the 2026-12-12 RAJ Intelligence report and the owner-supplied 53-`loc` post-change text. Identify the exact missing/extra URL rather than assuming either count is correct.
- [ ] Verify the three articles `hazine-tarahi-site.html`, `menu-online-ya-site-cafe.html` and `sabt-kasbokar-google-map-neshan-balad.html` remain present and have their intended canonical/indexability state.
- [ ] Cross-check all important indexable pages and the six Case Studies against sitemap membership; record intentional exclusions separately (including Tala Javaher subpages, which were explicitly excluded from the main sitemap scope).
- [ ] Reconcile sitemap membership with current HTTP, redirects, canonical and robots evidence. Sitemap inclusion is not proof of Google indexation.

**Acceptance:** a dated, parsed current URL inventory with exact counts; the 52-vs-53 difference explained; every important page given a documented included/excluded disposition. Do not change the live sitemap without explicit authorization.

---

## 4. P1 — Finish row-level disposition of the 100 remaining Findings Register review items

**Status:** OPEN — review evidence incomplete; not 100 confirmed defects.  
**Source:** Item 6 review and current `FINDINGS_REGISTER.csv`.

The latest reconciled register has 154 data rows × 16 columns. Item 6 reviewed all 102 rows that were previously unverified, but 100 remain `REVIEWED_UNVERIFIED`; only two redirect rows were dispositioned as intentional.

### Remaining row families

| Family | Count | Current interpretation / missing evidence |
|---|---:|---|
| Redirects | 4 | Exact current response chain, source-link context and/or owner purpose is incomplete. Two other redirects were already accepted as intentional aliases and are not in this remaining set. |
| Canonicalised | 93 | 73 cross-domain `rajindustrial.ir` path-parity mappings; 19 same-host demo mappings without proven content equivalence/owner intent; 1 cross-subdomain mapping. |
| Canonical missing | 3 | Cherie, Classic and Mahrokh; exact current raw-HTML/header canonical evidence is missing. |
| **Total** | **100** | Review queue, not a defect count. |

### Execution steps

- [ ] Export the exact 100 remaining row IDs and preserve the CSV's existing values/history.
- [ ] For each of the four redirects, record requested URL, raw `Location` chain, final status/URL, source hrefs and intended alias purpose; classify intentional vs. unintended vs. unresolved.
- [ ] For the 73 `rajindustrial.ir` mappings, group by source/target path parity, verify actual target availability and content equivalence, and obtain owner confirmation of cross-domain intent. Do not replace canonical tags in bulk.
- [ ] For the 19 same-host demo mappings, compare page content, demo purpose, source links and intended indexable landing page. Require owner intent where equivalence is not demonstrable.
- [ ] For the one cross-subdomain mapping, verify the live target, page relationship and intended canonical ownership.
- [ ] For Cherie, Classic and Mahrokh, obtain current raw HTML and response headers; verify whether a canonical is present, unique and appropriate. Do not infer the correct target from the missing tag alone.
- [ ] Update each row with a traceable classification: confirmed defect, intentional, false positive, resolved, owner decision required, or still unverified; include exact evidence and next action.
- [ ] Only propose local patches for confirmed defects with an approved intended target. Production changes remain separately gated.

**Acceptance:** all 100 rows have a defensible, evidence-backed disposition or a clearly identified owner decision/blocker. No bulk patch and no claim that all 100 are defects.

---

## 5. P1 — Resolve the original genuine Bingbot 403 incident

**Status:** BLOCKED — controlled User-Agent test passed; original incident root cause unresolved.  
**Evidence:** `evidence/BINGBOT-403-INVESTIGATION-2026-12-10.md`.

The 9/9 owner-run test returned HTTP 200 for Browser, simulated Bingbot and Googlebot User-Agents on the homepage, robots.txt and sitemap.xml. This only tests the owner's client IP and those three endpoints. It does not reproduce a request from a verified Microsoft Bingbot IP and does not explain the historical 403.

### Required inputs and execution

- [ ] Obtain the exact affected URL, event timestamp/timezone and reported status from the original incident.
- [ ] Obtain matching DirectAdmin access/error log entries with source IP, User-Agent, status and response size.
- [ ] Request the matching host WAF/ModSecurity event (rule ID, message and action); if a CDN/proxy is involved, obtain the corresponding edge event.
- [ ] Verify the source IP as genuine Bingbot using Microsoft's verification method or reverse/forward DNS checks; do not trust User-Agent text alone.
- [ ] Correlate the event across edge/WAF and origin logs; identify which layer returned 403 or mark root cause undetermined if logs are unavailable.
- [ ] If a security-rule change is proposed, prepare a narrow rule-specific local/preview proposal and rollback plan, then obtain explicit authorization before any Production change.

**Acceptance:** a timestamp- and IP-correlated root-cause disposition, or a formally recorded evidence-unavailable blocker. Do not claim the historical 403 is fixed based on the simulated User-Agent test.

---

## 6. P1 — Resolve Schema semantic findings RI7-155, RI7-156 and RI7-157

**Status:** DECISION REQUIRED / OPEN.  
**Evidence:** `evidence/SCHEMA-PRIORITIZED-QA-2026-12-10.md`.

These are semantic entity/content mismatches or identity decisions, not JSON syntax errors.

| Finding | Page | Issue | Required decision |
|---|---|---|---|
| RI7-155 | Nova Pet demo | JSON-LD declares `LocalBusiness` with operational phone/address/price/hours although the page is a concept demo. | Confirm concept-showcase identity; remove misleading real-business claims from any proposed schema. |
| RI7-156 | Pari Gold demo | JSON-LD declares `JewelryStore` and operational contact/location/hours/social identity although the case study calls it a conceptual showcase. | Confirm concept-showcase identity and decide how the demo should be represented. |
| RI7-157 | Takapo demo | `Organization`/`OnlineStore` identity for a fictional demo needs an owner decision; current schema includes simulation disclosure. | Decide whether to retain a clearly disclosed concept representation or replace it with a non-operational `CreativeWork`/`WebPage` model. |

### Execution steps

- [ ] Obtain an explicit owner/manager decision for each finding; preserve the distinction between executed customer projects and conceptual demos.
- [ ] Prepare a local-only schema patch for the approved decisions; do not invent business address, phone, opening hours, reviews, offers, availability or operational identity.
- [ ] Validate JSON syntax, Schema.org type/property semantics, canonical/mainEntityOfPage and consistency with visible page content.
- [ ] Run Google Rich Results Test only where the chosen type is eligible; do not promise rich-result display. Record validator availability/result accurately.
- [ ] Provide exact diffs and regression checks before requesting any Production authorization.

**Acceptance:** all three findings have explicit decisions and either validated local corrections or a documented intentional disposition. No Production deployment without approval.

---

## 7. P2 — Obtain Core Web Vitals field data and decide whether to remediate lab findings

**Status:** PARTIAL — lab baseline complete; field metrics unavailable in the current evidence.  
**Evidence:** `evidence/CORE-WEB-VITALS-2026-12-10.md`.

Representative Lighthouse lab measurements exist for 10 URL templates, including repeated runs. Field LCP/INP/CLS from CrUX/real-user data were not retrieved; lab INP was not provided. The lab findings include repeated Blog listing mobile LCP of approximately 5.72–5.82 seconds and Tala demo mobile CLS of approximately 0.289–0.349. These are lab diagnostics, not field percentiles.

### Execution steps

- [ ] Check whether CrUX field data is available for the origin and relevant URL groups through an authorized source (Search Console Core Web Vitals report, PageSpeed Insights/CrUX or approved API access).
- [ ] Record field LCP, INP and CLS separately from Lighthouse lab results, including date range, p75/sample limitations and URL grouping.
- [ ] If field data is unavailable or insufficient, document the exact access/data limitation; do not invent values or treat missing data as zero.
- [ ] Review the existing lab opportunities in priority order: Blog listing image delivery/unused GTM; Tala demo layout shifts; mobile LCP on Home/About/Contact/Work; shared CSS/chatbot/font payload; Blog article hero dimensions.
- [ ] For any proposed optimization, identify the actual LCP/shift element with browser traces and exact assets before changing code. Prepare local-only diffs, visual/responsive checks and rollback references.
- [ ] Obtain separate approval before Production optimization, analytics/tag changes or deployment.

**Acceptance:** field data retrieved and interpreted, or an evidence-backed unavailable disposition; lab findings prioritized with concrete, testable local proposals. No claim that lab data is field CWV.

---

## 8. P2 — Complete Search Console follow-up dispositions from Item 13

**Status:** PARTIAL — 154 URL inspections are complete; several results require page-intent review or refreshed inspection.  
**Evidence:** `evidence/ITEM13-SEARCH-INDEXATION-VERIFICATION-2026-12-12.md`.

Item 13 returned 154/154 URL Inspection responses:
- 104 Submitted and indexed
- 11 Page with redirect
- 15 Alternate page with proper canonical
- 19 Excluded by noindex
- 3 Duplicate without user-selected canonical
- 2 Not found (404)
- 35 user-declared vs. Google-selected canonical differences
- 3 Rich Results failures (Roastkhaneh, Aniline and Volta)

These states are not automatically defects. The 19 noindex and 15 alternate-canonical cases require intent-aware classification; do not attempt blanket indexing.

### Execution steps

- [ ] Review the two 404 URLs against current live status, inbound links, sitemap membership and intended page lifecycle; decide restore, redirect, or intentional removal.
- [ ] Review the three duplicate-without-user-selected-canonical URLs and choose the intended canonical based on content equivalence and page purpose.
- [ ] Triage all 35 canonical differences by URL family. Reuse the known demo-alias and query-parameter context; separate intentional Google canonical selection from actual site canonical mistakes.
- [ ] Review the three Rich Results failures and retrieve the exact issue details. Decide whether the page/type is eligible and whether the failure is a real structured-data defect.
- [ ] Refresh Darokhaneh after its reported host canonical correction and refresh Nabz after its slash-variant behavior is crawled again. The stored inspections are stale; do not treat them as current results.
- [ ] Reconcile the 19 noindex URLs against owner intent; retain intentional noindex on variants/private/demo routes where appropriate.
- [ ] Record any required Search Console Live Test/URL Inspection. Do not send Request Indexing or change Production unless separately authorized.

**Acceptance:** each listed exception class and each material URL has a documented intended disposition, with refreshed evidence where prior inspection is stale. No blanket canonical or indexability changes.

---

## 9. P2 — Close the original Task #15 technical-scope evidence crosswalk

**Status:** OPEN — evidence coverage needs a final explicit mapping to the original Issue body.  
**Source:** original Issue #15 acceptance text and all 32 comments.

The original scope names HTTP/404/redirect, canonical, sitemap, robots/indexability, inlinks/orphan, title/meta, headings, Schema, images, initial HTML vs rendered DOM, mobile performance, cache, headers/HTTPS, crawler access and content extraction, plus non-destructive security review. Many controls have evidence, but the current evidence package does not yet present one complete control-by-control coverage matrix proving which were tested, partially tested or not tested.

### Execution steps

- [ ] Build a crosswalk with one row per original control: exact Issue requirement, test method, date/scope, evidence path, evidence class, result, limitation and disposition.
- [ ] Specifically verify whether current evidence adequately covers cache behavior, HTTPS/security headers, initial HTML versus rendered DOM, content extraction/readability and non-destructive security checks.
- [ ] Where evidence already exists, cite it and do not rerun the test. Where evidence is absent, mark Not Tested or Blocked; do not fabricate a PASS.
- [ ] Keep security testing strictly non-destructive and within the authorized rajtm.ir scope. Any active probing or rule/configuration change requires explicit approval.
- [ ] Reconcile the coverage crosswalk with the 207-URL RAJ Intelligence audit, 35-page priority capture, Search Console inspections and prior targeted tests; state the limits of each dataset.

**Acceptance:** every original technical control is explicitly marked Complete, Partial, Not Tested, Blocked or Not Applicable, with evidence and rationale. No silent omissions.

---

## 10. P1 — Final evidence reconciliation and management acceptance

**Status:** OPEN — final handoff not yet accepted.  
**Dependency:** complete or explicitly disposition Workstreams 2–9.

### Execution steps

- [ ] Update `EXECUTION_LOG.md`, `FINDINGS_REGISTER.csv`, relevant evidence documents and this plan with final outcomes and exact evidence references.
- [ ] Verify the current 18-article H1 evidence and management disposition are represented accurately.
- [ ] Ensure Item 14 remains marked COMPLETE for its agreed scope; do not re-open its provider-assisted recovery boundary.
- [ ] Reconcile every finding status and avoid counting intentional/false-positive/review-only items as confirmed defects.
- [ ] Check all Task #15 repository changes are confined to `raj-tasks/`; preserve secrets and sensitive hosting artifacts outside GitHub.
- [ ] Prepare a single structured final Issue #15 handoff covering completed scope, owner-reported vs independently verified results, open decisions, blockers, known limitations and acceptance evidence.
- [ ] **Do not post the final Issue comment until the user explicitly authorizes it.** Do not update the Team Board or close/mark Issue #15 Done without explicit instruction and responsible approver acceptance.

**Acceptance:** evidence package is internally consistent, every open item has a disposition, and the responsible approver explicitly accepts the overall Task #15 result.

---

## 11. Execution order and dependencies

| Order | Workstream | Priority | Dependency / gate |
|---:|---|---|---|
| 1 | Verify 18 article H1 state and resolve Change-Control exception | P1 | Read-only live DOM capture; management disposition |
| 2 | Reconcile current Sitemap 52-vs-53 inventory | P1 | Read-only live XML/robots capture |
| 3 | Disposition the 100 remaining Findings Register rows | P1 | Current URL/source evidence and owner intent |
| 4 | Resolve genuine Bingbot 403 | P1 | Exact incident URL/time/IP and host/WAF/CDN logs |
| 5 | Decide and locally validate RI7-155–RI7-157 | P1 | Owner/manager schema identity decisions |
| 6 | Search Console follow-up dispositions | P2 | URL-level review; refresh stale inspections |
| 7 | Field CWV retrieval and lab remediation proposals | P2 | Authorized data access; local-only patches |
| 8 | Original technical-scope coverage crosswalk | P1 | Reuse all existing evidence; identify true gaps |
| 9 | Final evidence reconciliation and management acceptance | P1 | Workstreams 1–8 dispositioned |

The order is a practical sequence, not permission to bypass dependencies. Work that is blocked by external logs or management decisions may be documented and moved forward only as a clearly stated blocker; do not substitute unrelated work or duplicate completed tests.

---

## 12. Explicitly excluded from this remaining-work queue

These are not to be repeated or treated as open defects without new evidence:

- Re-running the full 207-URL RAJ Intelligence audit merely to reproduce Item 12.
- Repeating the successful 35-page HTTP/canonical/H1 capture without regression evidence.
- Re-patching the five earlier canonical fixes or RI7-144–RI7-147.
- Re-running the 138 internal-link target checks or the 18 local contextual-link checks absent regression.
- Repeating the 21 image-alt classifications.
- Reopening Item 14 or independently testing database/mail/DNS/cron services after the responsible technical owner accepted provider-assisted recovery as the operational boundary.
- Deploying the 18 contextual-link local candidate changes to Production; that is outside Item 11's accepted local-only scope and requires separate explicit authorization.
- Changing any Tala Javaher indexing directive or adding those four demo subpages to the main sitemap; the agreed indexability decision is already recorded and sitemap inclusion was excluded from scope.
- Treating all 154 Search Console results, 35 canonical differences, 19 noindex exclusions, 15 alternates or 97 canonicalised crawler signals as confirmed defects.

---

## 13. Global execution guardrails

1. All repository changes for this work remain under `raj-tasks/`.
2. Read current Issue #15 and evidence before each new workstream; preserve prior evidence and history.
3. No Production change, restore, overwrite, deploy, indexing request, security-rule change or irreversible action without the relevant explicit approval.
4. No Issue #15 comment or Team Board update until the user explicitly asks for it.
5. Reuse existing captures and crosswalks; do not repeat tests without a material reason.
6. Label evidence precisely: Independent, Owner-run test, Owner-confirmed manual test, Owner-reported, Recommendation-only, Not Tested or Blocked.
7. Protect credentials, private keys, mailbox data, account paths and raw hosting manifests; commit sanitized evidence only.
8. Do not mark Task #15 Done until the responsible approver explicitly accepts the final evidence package.

**Overall status at this cutoff: IN PROGRESS.** Items 1–14 in the evolving execution register have substantial completed evidence, and Items 12–14 have now been reported complete for their defined scopes. The remaining work is the explicit queue above; none of it authorizes Production changes or final Issue closure by itself.
