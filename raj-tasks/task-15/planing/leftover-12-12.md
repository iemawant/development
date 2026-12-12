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

**Status:** BLOCKED — technical review and recommendation complete; explicit owner/manager decisions required before local patching.  
**Evidence:** [SCHEMA-PRIORITIZED-QA-2026-12-10.md](../evidence/SCHEMA-PRIORITIZED-QA-2026-12-10.md), including the 2026-12-12 execution follow-up.

### Recheck completed

Re-read the three captured demo HTML files and their matching Case Study HTML files in `Task15-Priority-Audit-20261210-115124/html/`. The demo JSON-LD is parseable (the prior 9/9 syntax check remains the recorded result); the matching Case Study pages have no JSON-LD. The archived captures identify these as concept showcases, not verified operating customer businesses. These are owner-provided 2026-12-10 captures, not a new live crawl.

### Recommended disposition / decisions required

| Finding | Recommended local-only change | Owner confirmation required |
|---|---|---|
| RI7-155 Nova Pet | Replace `LocalBusiness` and remove telephone, priceRange, address and openingHours. Use concept `WebPage`/`CreativeWork` with RAJ as creator and only verified page facts. | Confirm this is a concept demo, not a real operating business. |
| RI7-156 Pari Gold | Replace `JewelryStore` and remove unverified phone, priceRange, address, openingHours and Instagram `sameAs`. Use concept `WebPage`/`CreativeWork`. | Confirm concept-only identity and that listed business/contact/social details are not real verified entity facts. |
| RI7-157 Takapo | Remove merchant `Organization`/`OnlineStore` identity, placeholder `.example` email and generic demos-directory `sameAs`; use concept `WebPage`/`CreativeWork`. Retain `WebSite`/`SearchAction` only if its search route is verified functional. | Confirm concept-only identity and whether the hash search route works as represented. |

### Next gated steps

- [ ] Receive explicit owner confirmation for Nova Pet.
- [ ] Receive explicit owner confirmation for Pari Gold.
- [ ] Receive explicit owner confirmation for Takapo and search-route behavior.
- [ ] Prepare exact local-only schema diffs after approval.
- [ ] Validate JSON syntax, Schema.org type/property semantics, canonical/mainEntityOfPage and visible-content consistency.
- [ ] Run applicable validators and record actual results; do not claim Rich Results eligibility or display without evidence.
- [ ] Present diffs and regression evidence for separate Production authorization.

No local patch or Production change was made because the plan explicitly requires owner decisions first. No address, phone, hours, prices, reviews, offers, availability or real merchant identity was invented.

**Acceptance:** BLOCKED pending all three explicit identity decisions. Activity 5 is not complete; no Production deployment is authorized.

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
