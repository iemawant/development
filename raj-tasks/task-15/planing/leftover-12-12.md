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

## 2. P1 — اصلاح و اعتبارسنجی H1 در ۱۸ مقاله وبلاگ

**Status:** COMPLETE — 18/18 فایل HTML هدف، هرکدام دقیقاً یک H1.  
**گزارش پذیرش:** [ACTIVITY1-BLOG-H1-VERIFICATION-2026-12-12.md](../evidence/ACTIVITY1-BLOG-H1-VERIFICATION-2026-12-12.md)  
**شواهد خام HTML:** [Task15-H1-18-LiveCapture/all-blogs](../ALL-left-evidence/Task15-H1-18-LiveCapture/all-blogs)

### نتیجه اجرا
- مجموعهٔ پوشهٔ شواهد شامل ۲۹ فایل HTML بود؛ ۱۸ مقالهٔ دقیقاً مشخص‌شده در محدودهٔ این فعالیت بررسی شدند.
- شمارش تگ‌های H1 در فایل‌های HTML: **18/18 برابر یک H1**.
- متن H1 باقی‌مانده برای هر ۱۸ مقاله استخراج و در گزارش پذیرش ثبت شد.
- نتیجه به ۱۸ فایل هدف محدود است؛ ۱۱ فایل دیگر پوشه در شمارش این فعالیت وارد نشده‌اند.

### روش و محدودیت
- مبنای پذیرش فنی، HTML دریافت‌شده از هاست و آرشیوشده در ریپو است.
- تلاش Chrome `--dump-dom` به علت خروجی صفر بایت ناموفق بود؛ بنابراین ادعای تست مستقل DOM رندرشده مطرح نمی‌شود. این محدودیت در گزارش ثبت شده و مانع شمارش مستقیم HTML نیست.
- گزارش، تأیید مدیریتی جداگانه برای Change Control تغییر Production را مفروض نمی‌گیرد؛ هیچ تغییر Production در جریان مستندسازی انجام نشده است.

**Acceptance (H1):** هر ۱۸ فایل هدف دقیقاً یک H1 دارند — PASS.  
**Activity status:** COMPLETE برای اصلاح و اعتبارسنجی H1 در دامنهٔ ۱۸ مقاله.

---

## 3. P1 — Reconcile the current Sitemap inventory after the approved Blog Hub additions

**Status:** COMPLETE — sitemap inventory reconciliation accepted on 2026-12-12.  
**Detailed evidence report:** [ACTIVITY2-SITEMAP-RECONCILIATION-2026-12-12.md](../evidence/ACTIVITY2-SITEMAP-RECONCILIATION-2026-12-12.md)  
**Primary sitemap evidence:** [ALL-left-evidence/sitemap.xml](../ALL-left-evidence/sitemap.xml)

### Accepted evidence and results

- Owner-downloaded production sitemap XML parses as `urlset`: **53 raw `loc` entries, 53 unique URLs, zero duplicates**, all on the expected HTTPS host.
- Compared with the archived pre-addition baseline: **50/50 existing URLs retained**, no baseline URL missing, and exactly three approved Blog Hub additions present (RI7-151, RI7-152, RI7-153).
- Owner-provided Google Search Console record: Sitemap status **Success**, submitted Dec 10, 2026, last read Dec 10, 2026, **53 discovered pages**. This agrees with the downloaded sitemap's 53 unique entries.
- Dec 12 RAJ Intelligence audit: sitemap HTTP 200, 52 discovered/checked. The report does not preserve the exact 52 URL identities or raw parser response. This is retained as an **unresolved historical parser/reporting-count discrepancy**, not a confirmed sitemap defect. The available direct sitemap and Search Console evidence establish the intended/current inventory as 53.

### Scope boundary

Activity 2 is accepted and closed for its stated sitemap-inventory reconciliation objective. It does **not** claim that the one-URL RAJ Intelligence parser delta has been diagnosed, that all 53 pages are indexed by Google, or that page-level canonical/robots checks have been independently repeated. The prepared 53-page HTTP/canonical/robots script was not executed; those checks remain a separate page-level QA follow-up and are not grounds for changing the corroborated sitemap inventory.

No Production sitemap, page, robots, hosting or Search Console settings were changed. No Issue #15 / Team Board comment has been posted.

**Acceptance:** PASS — current sitemap inventory and approved Blog Hub additions reconciled against the downloaded XML, 50-URL historical baseline and Search Console's 53 discovered pages.


---

## 4. P1 — Finish row-level disposition of the 100 remaining Findings Register review items

**Status:** COMPLETE for row-level disposition and blocker assignment (2026-12-12). The underlying 100 findings are not represented as technically resolved.  
**Detailed report:** [ACTIVITY3-100-FINDINGS-DISPOSITION-2026-12-12.md](../evidence/ACTIVITY3-100-FINDINGS-DISPOSITION-2026-12-12.md)  
**Row-level CSV:** [ACTIVITY3-100-FINDINGS-DISPOSITION-2026-12-12.csv](../evidence/ACTIVITY3-100-FINDINGS-DISPOSITION-2026-12-12.csv)

### Executed and verified

- Parsed the current main-branch `FINDINGS_REGISTER.csv`: **158 data rows × 16 columns**; exactly **100** rows have `REVIEWED_UNVERIFIED`.
- Exported all 100 exact finding IDs and their source URLs, targets, existing classification, activity disposition, evidence gap and required next action to the companion CSV.
- Assigned all 100 to specific evidence/decision paths:

| Family | Count | Disposition |
|---|---:|---|
| Cross-domain `rajindustrial.ir` path-parity canonicals | 73 | Owner/management intent and target/content equivalence required |
| Same-host demo-to-demo canonicals | 19 | Source/target equivalence and owner intent required |
| Cross-subdomain canonical RI7-132 | 1 | Target validation and preferred-host decision required |
| Redirect observations | 4 | Fresh exact response chain, source href and alias-purpose confirmation required |
| Canonical-missing observations | 3 | Fresh raw HTML/headers and canonical-policy decision required |
| **Total** | **100** | **100/100 dispositioned** |

### Evidence boundaries and safety

- The 73 cross-domain path-parity mappings are not automatically accepted as intentional or classified as defects; path parity does not prove equivalence or management intent.
- The 19 same-host mappings still require page/entity equivalence and owner intent.
- The four remaining redirects are RI7-013, RI7-022, RI7-042 and RI7-129. The two other redirects already confirmed as intentional by Item 4 (RI7-011 and RI7-040) are outside this 100-row queue.
- The three canonical-missing findings are RI7-018 (Cherie), RI7-019 (Classic) and RI7-037 (Mahrokh); current exact raw HTML/header proof is still required.
- The 14 query-filter canonical consolidations already dispositioned in Item 4 are outside these 100 rows.
- The master Findings Register was not rewritten: all 100 remain `REVIEWED_UNVERIFIED`, accurately reflecting unresolved technical/owner gates. The companion CSV is a separate, traceable disposition layer and does not falsely mark findings FIXED or INTENTIONAL.
- No canonical/redirect/robots changes, Production patches or indexing requests were made.

**Acceptance:** PASS — every one of the 100 rows has a defensible disposition path and an explicit evidence/owner blocker or next action. This closes the row-level disposition phase only; it does not claim the 100 underlying findings are resolved.

No Issue #15 / Team Board comment has been posted. Overall Task #15 remains In Progress.


---

## 5. Deferred — Bing/Bingbot 403 investigation (OUT OF SCOPE for Task #15)

**Status:** DEFERRED / OUT OF SCOPE — removed from the acceptance work remaining for Task #15 by owner decision recorded in Issue #15 comment 7652697381.  
**Disposition evidence:** [BINGBOT-403-INVESTIGATION-2026-12-10.md](../evidence/BINGBOT-403-INVESTIGATION-2026-12-10.md).

The historical Bingbot 403 could not be root-caused within the current Task #15 execution window because incident-level evidence is unavailable. The 9/9 controlled User-Agent requests returned HTTP 200, but the simulated Bingbot User-Agent does not prove access by a verified Microsoft crawler IP. The original affected URL, incident timestamp/source IP, matching origin access/error log and WAF/CDN event are not available.

**Scope decision:** Do not count this investigation as a remaining Task #15 activity, do not make Task #15 completion dependent on it, and do not reopen it in this task. If investigation is still required, create a separate future issue/task with hosting-provider cooperation and the original incident identifiers/logs.

No WAF, ModSecurity, firewall, CDN, server or Production setting was changed; no allowlist was added. The historical 403 is **unresolved/undetermined**, not fixed.

**Task #15 disposition:** EXCLUDED FROM CURRENT ACCEPTANCE SCOPE — FUTURE STANDALONE TASK ONLY.

---

## 6. P1 — Resolve Schema semantic findings RI7-155, RI7-156 and RI7-157

**Status:** COMPLETE — owner-approved local schema remediation prepared and JSON syntax/semantic guard checks passed. Production deployment is not authorized.  
**Evidence:** [SCHEMA-PRIORITIZED-QA-2026-12-10.md](../evidence/SCHEMA-PRIORITIZED-QA-2026-12-10.md), Activity 5 section 7; patched HTML copies under [activity5/patches](../activity5/patches/).

### Owner decisions received (2026-12-12)

The owner confirmed all three pages are concept-only demonstrations and must not be represented as real operating customer businesses. The confirmation authorizes repository-local patch preparation only.

### Applied local-only dispositions

| Finding | Patch | Disposition |
|---|---|---|
| RI7-155 Nova Pet | `activity5/patches/nova-pet.html` | Replaced `LocalBusiness` with `WebPage`; removed telephone, priceRange, address and openingHours. |
| RI7-156 Pari Gold | `activity5/patches/pari-gold.html` | Replaced `JewelryStore` with `WebPage`; removed telephone, priceRange, address, openingHours and Instagram `sameAs`. |
| RI7-157 Takapo | `activity5/patches/takapo.html` | Replaced Organization/WebSite/OnlineStore graph with `WebPage`; removed placeholder email, generic `sameAs` and unverified `SearchAction`. The archived evidence did not include the JavaScript source/runtime proof needed to establish that the hash search route works. |

Each patched page retains only page-level name, description, canonical URL, language and image in JSON-LD. Original audit captures remain unchanged. Other HTML, canonical, robots, title, styles and scripts are retained in the proposed copies.

### Validation and limitations

- One JSON-LD script per page: 3/3 replaced.
- JSON syntax via `JSON.parse`: 3/3 PASS.
- Page type, canonical URL and required page fields: 3/3 PASS.
- Prohibited merchant identity/contact/social/search claims absent from the patched JSON-LD: 3/3 PASS.
- Google Rich Results Test and Schema.org Validator were not run; no external validator or rich-result eligibility PASS is claimed.
- Source basis is the owner-provided 2026-12-10 capture, not a fresh live crawl. Takapo search behavior remains unverified. Visible storefront copy in Pari Gold/Takapo remains outside this schema-only patch.

**Acceptance:** COMPLETE for approved local schema remediation and the stated static checks. **Production deployment: NOT AUTHORIZED**; requires separate explicit approval, live capture/regression and external validation.

---

## 7. P2 — Obtain Core Web Vitals field data and decide whether to remediate lab findings

**Status:** COMPLETE for the evidence-based field-data availability assessment and lab-opportunity prioritization. Field CWV metrics remain NOT RETRIEVED; this is not a claim that CrUX has no data.  
**Evidence:** `evidence/ACTIVITY7-CORE-WEB-VITALS-FIELD-AND-LAB-REVIEW-2026-12-12.md`; existing baseline `evidence/CORE-WEB-VITALS-2026-12-10.md`.

### Executed and verified

- Re-opened the existing OpenSEO project context and confirmed the project does not expose a connected Search Console field-data source. The original baseline also records that Search Console was not connected and no CrUX API key was configured.
- Checked the official data-access requirements: CrUX API requires a Google Cloud API key; PSI page retrieval was unavailable through the current retrieval path; no authorized API key or GSC CWV export/screenshot was supplied.
- Therefore field p75 LCP, INP and CLS are explicitly **NOT RETRIEVED / ACCESS NOT CONFIGURED**. Missing values are not treated as zero and no lab value is presented as field data.
- Re-read the available URL-scoped Lighthouse mobile results for Home, About, Blog listing, Tala Javaher, Work and the Blog article from the existing completed audit jobs.
- Preserved the representative 10-template mobile/desktop lab baseline and repeat runs. Repeated Blog listing mobile LCP remains 5.725–5.817 s; repeated Tala mobile CLS remains 0.289–0.349. Lab INP remains null/not measured.
- Prioritized concrete, testable local proposals for Blog listing image delivery/GTM, Tala layout shifts, Home/About/Contact/Work mobile LCP, shared CSS/chatbot/font payload and Blog article hero dimensions.
- Added the owner-supplied homepage speed-test output (mobile: FCP/LCP 2.5 s, TBT 40 ms, CLS 0.004, Speed Index 2.5 s; desktop: FCP/LCP 0.3 s, TBT 0 ms, CLS 0.003, Speed Index 0.6 s). Recorded as a separate homepage-only test with configuration/reproducibility details unspecified; it is not CrUX field data and does not replace the other template measurements.
- Recorded the exact trace-first requirement: identify actual LCP and layout-shift elements before any code changes. Unconfirmed Lighthouse redirect diagnostics are not treated as proof of redirect defects.

### Change-control boundary

No source files, images, analytics tags, cache headers, CDN, hosting or Production configuration were changed. No GTM tag was removed. No local patch was prepared because element-level browser traces were not supplied; any source change or deployment requires separate explicit approval.

**Acceptance:** field data retrieval was attempted through the available authorized project context and its exact access limitation is documented; lab findings are prioritized with concrete, testable local proposals; lab and field data remain separate. Activity 7 is COMPLETE for this defined assessment scope. Field metrics and actual remediation remain NOT RETRIEVED / NOT PERFORMED, respectively.

---
## 8. P2 — Complete Search Console follow-up dispositions from Item 13

**Status:** COMPLETE for owner decisions, remediation and evidence-based disposition as of 2026-12-12. Independent post-deployment recapture and Google's subsequent recrawl remain explicit external-evidence limitations, not unrecorded PASS claims.  
**Evidence:** [ITEM13-SEARCH-INDEXATION-VERIFICATION-2026-12-12.md](../evidence/ITEM13-SEARCH-INDEXATION-VERIFICATION-2026-12-12.md); [ACTIVITY6-SEARCH-CONSOLE-FOLLOWUP-2026-12-12.md](../evidence/ACTIVITY6-SEARCH-CONSOLE-FOLLOWUP-2026-12-12.md).

### Work completed

- Reconciled all 154 Item 13 URL Inspection records: 104 indexed, 11 redirects, 15 alternate canonicals, 19 noindex, 3 duplicate, 2 404; 35 user-vs-Google canonical differences; 3 Rich Results failures.
- Re-requested stored URL Inspection for 10 priority URLs. None returned a newer `lastCrawlTime`; these remain stored-state re-reads, not fresh crawls or Live Tests.
- Owner identified the intended replacement destinations for the two historical 404 aliases:
  - `/demos/raj-marmar/` → `/demos/marmar/`
  - `/demos/mobile-store/` → `/demos/arka-phone/`
- Owner reports adding the corresponding `.htaccess` redirects and successfully testing all redirect rules. This is owner-reported/owner-tested evidence; raw response traces and an independent post-change capture are not present.
- Owner reviewed and corrected the suspicious canonical declarations identified in the activity's review. Google's previously stored canonical selections are not assumed refreshed until a later Google crawl.
- Owner confirmed that the recorded 19 noindex exclusions are intentional under the current indexing strategy. They are retained; no blanket noindex removal or indexing request was made.
- Owner reports applying the page-level `WebSite` + `WebPage` schema to Roastkhaneh, Aniline and Volta. The intended result is truthful demo/page representation, not unsupported Product, Offer, Review, AggregateRating or merchant claims.
- The owner-reported live schema deployment could not be independently fetched in this run because the available network retrieval path failed DNS resolution. Rich Results Test and Schema.org Validator outputs were not supplied; no external-validator PASS is claimed.
- The three demo pages remain indexed in the historical GSC snapshot. Lack of Product rich-result eligibility is not itself a defect when those pages are not intended to represent real merchant/product offers.

### Final disposition and residual evidence limitations

1. **Two legacy 404s:** owner-selected replacement routes and owner-tested redirects recorded; historical GSC 404 states remain unchanged until recrawl.
2. **Canonical conflicts:** owner reports the suspicious declarations were corrected; independent 35-row post-change capture and Google's refreshed canonical selection are not available in this run.
3. **Noindex:** 19 exclusions retained by owner decision; no broad indexing change is authorized or required.
4. **Duplicate/query variants:** retained according to the reviewed page-intent/canonical/noindex strategy; no blanket canonical or indexability change.
5. **Roastkhaneh, Aniline and Volta:** owner reports live schema replacement. Exact live JSON-LD and external validator results remain unverified; a page-level WebSite/WebPage graph may correctly produce no eligible rich result.
6. **Freshness:** stored GSC records and crawl timestamps remain historical. Google recrawl is an external dependency and must not be represented as already completed.

**Acceptance:** COMPLETE for the activity's owner-decision, remediation and follow-up-disposition scope. Evidence classes and remaining external verification limits are explicitly recorded. No blanket indexing/canonical changes are inferred.

## 9. P2 — Close the original Task #15 technical-scope evidence crosswalk

**Status:** COMPLETE — 22/22 original controls mapped and dispositioned on 2026-12-12. This is completion of the evidence-crosswalk activity, not a claim that every underlying technical control passed.  
**Detailed report:** [ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md](../evidence/ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md)

### Executed

- Built a 22-row control-by-control matrix from the original Issue #15 body and existing repository evidence.
- Every row records method/scope, evidence path and class, result/limitation, and one explicit disposition: COMPLETE, PARTIAL, NOT TESTED or BLOCKED.
- Reused the 207-URL comparable audit, 35-page priority capture, 154 stored Search Console inspections, sitemap/robots captures, H1 and image-alt reports, Schema QA, contextual-link and CWV reports, plus the original change-control/security directives. No duplicate crawl or successful test was run.
- Identified remaining evidence gaps without upgrading them to PASS: cache behavior; content extraction/readability; non-destructive security review; complete rendered-DOM comparison; complete security-header/TLS profile; complete title/meta and canonical verification; full-site inlink graph; current post-change independent captures; CrUX field metrics.
- Preserved the owner decision that Bingbot 403 is deferred to a future standalone task and is not an acceptance blocker for Task #15.
- Preserved intentional noindex policy; noindex was not removed and no indexing request was made.
- Confirmed the private raj-ops-hub backlog itself was not accessible; the matrix relies on the management direction visible in Issue #15 and local Task 15 evidence, so direct private-backlog reconciliation remains BLOCKED.

### Crosswalk disposition totals

- COMPLETE: 3 controls
- PARTIAL: 15 controls
- NOT TESTED: 3 controls
- BLOCKED: 1 control
- Total: 22 controls

**Acceptance:** PASS — all original controls have an explicit evidence-based disposition and rationale. The crosswalk does not claim all controls are technically complete; residual gaps are handed forward to Activity 9 for management acceptance, separate follow-up or explicit exclusion. No Production or security configuration changes were made.

---

## 10. P1 — Final evidence reconciliation and management acceptance

**Status:** COMPLETE for repository/evidence reconciliation and preparation of the management decision package. **OVERALL TASK ACCEPTANCE: PENDING responsible approver decision.**  
**Detailed report:** [ACTIVITY9-FINAL-EVIDENCE-RECONCILIATION-2026-12-12.md](../evidence/ACTIVITY9-FINAL-EVIDENCE-RECONCILIATION-2026-12-12.md)

### Executed

- Re-read the original Issue #15 body, all issue comments, the current plan, Findings Register, Execution Log, Activities 1–8 evidence and Items 11–14 reports.
- Reconciled all nine activities, including their acceptance boundaries and Issue comment references. Activity 4 remains explicitly DEFERRED / OUT OF SCOPE.
- Confirmed the current Findings Register has 158 data rows and 100 `REVIEWED_UNVERIFIED` rows. Activity 3 completed row-level disposition only; it did not resolve those 100 technical/owner decisions.
- Preserved the 53-URL sitemap acceptance and corrected contradictory interim wording in the Activity 2 report. The RAJ Intelligence 52-vs-53 parser identity remains unavailable.
- Preserved Activity 1's archived-HTML scope and failed rendered-DOM capture; Activity 5 local-only patches; Activity 6 owner-reported live actions and historical GSC boundaries; Activity 7 field-data unavailability; Activity 8's 22-control matrix; Item 11 local-only deployment boundary; Item 14's accepted backup/provider-assisted recovery boundary.
- Listed every remaining owner decision, evidence gap, untested control and future standalone task. No unverified finding was marked fixed and no intentional noindex policy was reversed.
- Confirmed Task 15 documentation changes remain under `raj-tasks/task-15/`; no secrets or sensitive hosting artifacts were added.
- Created the final evidence reconciliation and management decision package. The approver must choose whether to accept the documented limitations or require specified follow-ups before acceptance.

### Remaining management gate

- Overall Task #15 is **not** marked accepted or Done until the responsible approver explicitly decides how to handle the 100 `REVIEWED_UNVERIFIED` rows and the PARTIAL / NOT TESTED / BLOCKED controls.
- Final Issue #15 handoff comment is withheld until explicit user authorization.
- No Team Board update, issue-state change or closure was made.

**Activity 9: COMPLETE for final evidence reconciliation and decision-package preparation. Overall Task #15 acceptance remains PENDING.**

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
