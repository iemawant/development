# Task 15 — Item 12: Comparable RAJ Intelligence Re-audit — Final Analysis

**Review date:** 2026-12-12  
**Current run:** 2026-12-12 08:14:26.661 UTC (11:44:26.661 Iran time, UTC+03:30)  
**Audit ID:** `98794879-95e5-4d94-8639-58bded0f02bc`  
**Status:** ANALYSIS COMPLETE — findings classified and evidence archived; remediation decisions remain separate from this audit.  
**Production changes:** None.  
**Team Board / Issue comment:** A concise Item 12 completion summary was posted after this report was finalized; see the Task #15 issue thread.

## 1. Executive conclusion

The uploaded file `audit (3).json` is a valid, completed RAJ Intelligence export for the requested production start URL. Its embedded run timestamp, root URL, crawl completion marker, discovered URL count, page records, sitemap result and execution settings are internally consistent.

The run completed in deep mode against `https://rajtm.ir/`, with a 500-page cap, 1,000 ms interval, both parallel modes disabled, and 207 unique discovered URLs. It recorded 215 requests and 207 page snapshots: 201 HTTP 200 and 6 HTTP 301. There were no fetch_failed findings, no blocked URLs, no pending URLs and no interruption marker.

The 207 URL scope is 18 URLs larger than both historical 189-URL runs. All 189 historical URL identities are present in the new run; 18 additional URLs were discovered. All eight URLs that were status=0 in the 2026-12-02 historical run now return HTTP 200 in the new run. The three status=0 URLs in the 2026-11-29 run also now return HTTP 200.

The current report contains 126 tool findings: 97 canonicalised, 19 h1_multiple, 6 redirected and 4 h1_missing. The historical finding count is lower than the two old exports (134 and 140), but raw finding totals are not directly comparable as defect counts: the new run has 18 additional URLs, all prior fetch failures are now resolved at HTTP level, and the engine's emitted finding categories differ (the old exports included canonical_missing and noindex categories that the current export does not emit).

## 2. File authenticity and execution-date validation

### 2.1 Embedded metadata

| Field | Uploaded export | Validation |
|---|---|---|
| Filename | `audit (3).json` | User-uploaded JSON |
| File size | 944,641 bytes | Read from uploaded file metadata |
| File created_at | 2026-12-12 08:14:26 UTC | Matches runAt to the second |
| runAt | 2026-12-12 08:14:26.661 UTC | Consistent with created_at |
| Iran local time | 2026-12-12 11:44:26.661 (+03:30) | UTC conversion |
| start_url | `https://rajtm.ir/` | Exact requested production origin |
| scope | `technical-findings` | Expected |
| mode | `deep` | Full deep run |
| auditId / rootAuditId | `98794879-95e5-4d94-8639-58bded0f02bc` | Identical |
| snapshot.stop.kind | `completed` | Explicit completed state |
| coverage.discovered | 207 | Matches page record count |
| pageLimit | 500 | Requested cap |
| batchPages | 207 | Matches discovered count |
| requests | 215 | Eight more requests than page records; consistent with sitemap + redirects/retries being counted separately |
| intervalMs | 1000 | Matches requested setting |
| parallelQuick / parallelDeep | false / false | Matches requested setting |
| sitemap | `/sitemap.xml` HTTP 200 | Parsed 1 sitemap, 52 discovered and checked |

The JSON reports `tool_version=raj-local/0.9`, not a literal application UI build number. The export is consistent with the previously observed internal version string. The application UI label is RAJ Intelligence 7.0; the internal engine version and UI product label should not be conflated.

### 2.2 Crawl completeness checks

- 207 page records and 207 distinct URL identities.
- No duplicate page URL records.
- 207 discovered = 207 page records.
- No blocked URLs.
- No pending URLs.
- No interruption marker.
- Completion marker explicitly equals `completed`.
- Sitemap request returned HTTP 200 and parsed as a URL set.
- Sitemap coverage object reports 52 discovered and 52 checked.

The run is therefore complete within the crawl's own discovered scope and 500-page cap. This does not mean every conceivable URL on the domain was discovered; it means the crawler completed its configured discovery process.

## 3. Current crawl results

| Metric | Current run — 2026-12-12 |
|---|---:|
| Unique discovered URLs | 207 |
| Requests | 215 |
| HTTP 200 | 201 |
| HTTP 301 | 6 |
| Other / failed status | 0 |
| Fetch-failed findings | 0 |
| Total tool findings | 126 |
| High | 0 |
| Medium | 4 |
| Review | 122 |

### Finding types

| Type | Count |
|---|---:|
| canonicalised | 97 |
| h1_multiple | 19 |
| redirected | 6 |
| h1_missing | 4 |
| **Total** | **126** |

No health score is supplied in this export (`health_score=null`). Do not infer or fabricate one.

## 4. Historical URL coverage comparison

| Metric | 2026-11-29 baseline | 2026-12-02 run | 2026-12-12 current |
|---|---:|---:|---:|
| Discovered / page records | 189 | 189 | 207 |
| Requests | 202 | 209 | 215 |
| HTTP 200 | 180 | 175 | 201 |
| HTTP 301 | 6 | 6 | 6 |
| Status 0 / fetch failures | 3 | 8 | 0 |
| Tool findings | 134 | 140 | 126 |

### URL identity reconciliation

- Baseline 2026-11-29 → current: 189/189 historical URLs retained; 18 additional URLs; zero historical URLs missing.
- Run 2026-12-02 → current: 189/189 historical URLs retained; 18 additional URLs; zero historical URLs missing.
- All 8 status=0 URLs from 2026-12-02 now return HTTP 200:
  - `/demos/mafia/`
  - `/demos/takapo/`
  - `/blog/logo-visual-identity-branding-difference.html`
  - `/demos/niniland/`
  - `/demos/tanorio/`
  - `/demos/chipu/`
  - `/demos/peperonpaz/`
  - `/demos/rajico/`
- All 3 status=0 URLs from 2026-11-29 also return HTTP 200:
  - `/demos/chaapkhoneh/`
  - `/blog/why-smaller-competitors-get-more-customers.html`
  - `/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/`

**Conclusion:** The prior fetch-failure state is not reproduced in the 2026-12-12 run. The eight HTTP failures in the 2026-12-02 export should be treated as historical/transient crawler observations, not current site failures.

## 5. Eighteen additional URLs discovered in the current run

All 18 additional URL identities are Blog Hub articles absent from the 189-URL historical crawl set. They are present in the current completed run and are represented in the current H1 finding list. This expands the audited scope; it is not evidence that the earlier crawl was incomplete relative to its own recorded discovery result.

The new URL set is represented by the following current finding URLs:
- `https://rajtm.ir/blog/ai-brand-visibility.html`
- `https://rajtm.ir/blog/better-performance-with-fewer-resources.html`
- `https://rajtm.ir/blog/branding-marketing-systemization-priority.html`
- `https://rajtm.ir/blog/business-consulting-vs-execution.html`
- `https://rajtm.ir/blog/business-growth-plan.html`
- `https://rajtm.ir/blog/business-investment-roi-guide.html`
- `https://rajtm.ir/blog/business-process-automation-selection.html`
- `https://rajtm.ir/blog/business-progress-kpis.html`
- `https://rajtm.ir/blog/business-systemization.html`
- `https://rajtm.ir/blog/customer-management-sales-follow-up.html`
- `https://rajtm.ir/blog/differentiate-brand-from-competitors.html`
- `https://rajtm.ir/blog/digital-investment-roi.html`
- `https://rajtm.ir/blog/digital-transformation-planning.html`
- `https://rajtm.ir/blog/does-my-business-need-a-website.html`
- `https://rajtm.ir/blog/google-customer-acquisition.html`
- `https://rajtm.ir/blog/one-company-or-multiple-service-providers.html`
- `https://rajtm.ir/blog/seo-vs-geo.html`
- `https://rajtm.ir/blog/where-to-start-business-growth.html`

Note: the 19th h1_multiple finding is the Ivan demo page, not an additional Blog Hub article.

## 6. H1 findings

### 6.1 Nineteen multiple-H1 findings

The current export reports 19 h1_multiple findings:
- 18 Blog Hub articles. For each, the evidence string contains the same visible H1 text twice.
- 1 Ivan demo page: two distinct H1 texts are recorded — `گذشته، در دستان شما` and `مجموعه‌ی اشیاء`.

The 18 Blog Hub URLs are:
- `https://rajtm.ir/blog/ai-brand-visibility.html` — چطور کاری کنیم هوش مصنوعی برندمان را معرفی کند؟ | چطور کاری کنیم هوش مصنوعی برندمان را معرفی کند؟
- `https://rajtm.ir/blog/better-performance-with-fewer-resources.html` — چرا بعضی شرکت‌ها با منابع کمتر عملکرد بهتری دارند؟ | چرا بعضی شرکت‌ها با منابع کمتر عملکرد بهتری دارند؟
- `https://rajtm.ir/blog/branding-marketing-systemization-priority.html` — برای توسعه کسب‌وکار، اول برندینگ، بازاریابی یا سیستم‌سازی؟ | برای توسعه کسب‌وکار، اول برندینگ، بازاریابی یا سیستم‌سازی؟
- `https://rajtm.ir/blog/business-consulting-vs-execution.html` — تفاوت مشاوره کسب‌وکار با خدمات اجرایی چیست؟ | تفاوت مشاوره کسب‌وکار با خدمات اجرایی چیست؟
- `https://rajtm.ir/blog/business-growth-plan.html` — چطور یک برنامه توسعه واقعی برای کسب‌وکار طراحی کنم؟ | چطور یک برنامه توسعه واقعی برای کسب‌وکار طراحی کنم؟
- `https://rajtm.ir/blog/business-investment-roi-guide.html` — چطور بفهمم کدام سرمایه‌گذاری برای کسب‌وکارم بازده بیشتری دارد؟ | چطور بفهمم کدام سرمایه‌گذاری برای کسب‌وکارم بازده بیشتری دارد؟
- `https://rajtm.ir/blog/business-process-automation-selection.html` — کدام فرایندهای کسب‌وکار را می‌توان خودکار کرد؟ | کدام فرایندهای کسب‌وکار را می‌توان خودکار کرد؟
- `https://rajtm.ir/blog/business-progress-kpis.html` — چه شاخص‌هایی برای اندازه‌گیری پیشرفت کسب‌وکار مهم‌اند؟ | چه شاخص‌هایی برای اندازه‌گیری پیشرفت کسب‌وکار مهم‌اند؟
- `https://rajtm.ir/blog/business-systemization.html` — سیستم‌سازی کسب‌وکار چیست و از کجا شروع می‌شود؟ | سیستم‌سازی کسب‌وکار چیست و از کجا شروع می‌شود؟
- `https://rajtm.ir/blog/customer-management-sales-follow-up.html` — چطور مشتریان و پیگیری فروش را مدیریت کنیم؟ | چطور مشتریان و پیگیری فروش را مدیریت کنیم؟
- `https://rajtm.ir/blog/differentiate-brand-from-competitors.html` — چطور برندم را از رقبا متمایز کنم؟ راهنمای عملی ساخت تمایز واقعی | چطور برندم را از رقبا متمایز کنم؟ راهنمای عملی ساخت تمایز واقعی
- `https://rajtm.ir/blog/digital-investment-roi.html` — چطور بفهمم هزینه توسعه دیجیتال برای کسب‌وکارم ارزش دارد؟ | چطور بفهمم هزینه توسعه دیجیتال برای کسب‌وکارم ارزش دارد؟
- `https://rajtm.ir/blog/digital-transformation-planning.html` — چطور برای تحول دیجیتال کسب‌وکار برنامه‌ریزی کنم؟ | چطور برای تحول دیجیتال کسب‌وکار برنامه‌ریزی کنم؟
- `https://rajtm.ir/blog/does-my-business-need-a-website.html` — آیا کسب‌وکار من واقعاً به وب‌سایت نیاز دارد؟ | آیا کسب‌وکار من واقعاً به وب‌سایت نیاز دارد؟
- `https://rajtm.ir/blog/google-customer-acquisition.html` — چطور از گوگل مشتری واقعی جذب کنم؟ راهنمای عملی برای کسب‌وکارها | چطور از گوگل مشتری واقعی جذب کنم؟ راهنمای عملی برای کسب‌وکارها
- `https://rajtm.ir/blog/one-company-or-multiple-service-providers.html` — آیا باید همه خدمات موردنیاز کسب‌وکار را از یک مجموعه دریافت کنم؟ | آیا باید همه خدمات موردنیاز کسب‌وکار را از یک مجموعه دریافت کنم؟
- `https://rajtm.ir/blog/seo-vs-geo.html` — تفاوت SEO و GEO چیست؟ بررسی تفاوت‌ها و کاربرد هرکدام برای کسب‌وکارها | تفاوت SEO و GEO چیست؟ بررسی تفاوت‌ها و کاربرد هرکدام برای کسب‌وکارها
- `https://rajtm.ir/blog/where-to-start-business-growth.html` — برای رشد کسب‌وکارم از کجا باید شروع کنم؟ برنامه عملی هفت‌روزه | برای رشد کسب‌وکارم از کجا باید شروع کنم؟ برنامه عملی هفت‌روزه

**Interpretation:** The 18 repeated article H1s are a consistent pattern and likely originate from shared article markup/template duplication. They are candidates for a controlled local source/template review. The crawler evidence alone does not establish whether one H1 is hidden from users or whether both are visible in the rendered DOM. The Ivan page is different: its two H1 texts are not duplicates, so it requires a separate semantic heading-structure decision rather than being grouped with the Blog Hub issue.

### 6.2 Four missing-H1 findings

- `https://rajtm.ir/demos/cherie/`
- `https://rajtm.ir/demos/classic/`
- `https://rajtm.ir/demos/khaneh-gard/`
- `https://rajtm.ir/demos/mahrokh/`

The crawler reports no H1 in received HTML for these pages. Because these are demo pages and prior task work touched some of these pages, verify whether the content uses non-semantic hero markup or whether the crawler did not receive the expected HTML. Do not infer that the page is blank or broken; all four pages were successfully fetched.

## 7. Redirect findings

All six redirect findings terminate at HTTP 200:

| Source URL | Final destination |
|---|---|
| `/demos` | `/work.html` |
| `/demos/ambra/index.html` | `/demos/ambra/` |
| `/demos/dig-e-aval/index.html` | `/demos/dig-e-aval/` |
| `/demos/pari-gold/index.html` | `/demos/pari-gold/` |
| `/demos/producer-academy/index.html` | `/demos/producer-academy/` |
| `/demos/tala-javaher/index.html` | `/demos/tala-javaher/` |

These are not automatically errors. The `/demos` → `/work.html` mapping should be checked against intended navigation and inbound links. The remaining five are index.html-to-directory normalization redirects; verify that internal links and sitemap entries use the final directory URLs to avoid unnecessary redirect hops.

## 8. Canonical findings — review, not 97 confirmed defects

The crawler reports 97 canonicalised findings. This category includes multiple distinct situations:
- Demo aliases pointing to another demo's canonical URL.
- Intentional demo-to-production canonicalization for RAJ INDUSTRIAL pages pointing to `rajindustrial.ir`.
- Slash/no-slash normalization.
- Potentially stale or unintended mappings that require owner intent confirmation.

Host distribution of canonical targets:
- 73 target URLs on `rajindustrial.ir`
- 23 target URLs on `rajtm.ir`
- 1 target URL on `demos.rajtm.ir`

The 73 RAJ INDUSTRIAL demo-to-live mappings are consistent with the demo/live separation already used by the project, and should not be bulk changed without confirming the intended canonical strategy. The remaining 24 mappings also require page-by-page comparison against current business/demo ownership and previous accepted task decisions.

The current export has no `canonical_missing` finding category. That means the current engine did not emit such findings in this run; it should not be treated as independent proof that every page has a correct canonical. The 97 canonicalised records are review signals, not an instruction to rewrite canonicals.

## 9. Historical finding-count caveat

The total tool finding count fell from 140 (2026-12-02) to 126 (2026-12-12), while the crawl expanded from 189 to 207 pages. This net change must not be interpreted as a simple 14-issue improvement.

- All eight prior fetch failures are absent because all corresponding URLs now return HTTP 200.
- The older exports included 5 noindex and 6 canonical_missing findings; the current export does not emit either category.
- Current canonicalised count is 97 vs 107 in the second run.
- Current h1_multiple count is 19 vs 4 previously, primarily because the 18 additional Blog Hub articles are now discovered and the Ivan page is also reported.
- Finding identity deltas are affected by URL scope, fetch availability and emitted categories.

The most defensible improvement is the disappearance of all historical fetch failures in the current run. H1 duplication is the main newly surfaced structural pattern. Canonical findings require intentionality reconciliation.

## 10. Recommended disposition and next actions

| Finding group | Disposition | Next action |
|---|---|---|
| Historical 8 fetch failures | Resolved at current HTTP level | Close as historical/transient; retain old evidence |
| 18 Blog Hub duplicate H1 | Confirmed raw crawler duplicate text pattern | Inspect shared article template and rendered DOM locally; correct source only after validation |
| Ivan two distinct H1s | Needs semantic review | Decide whether title and collection label should be H1/H2 or one H1 plus supporting heading |
| 4 missing H1 demo pages | Needs source/DOM validation | Inspect page source and visible hero structure; add semantic H1 only if truly absent |
| 6 redirects | Functional; review link hygiene | Update internal links/sitemap where appropriate; retain intended redirects |
| 97 canonicalised | Not 97 confirmed defects | Reconcile against known demo aliases and intentional RAJ INDUSTRIAL live canonicals; isolate only unintended mappings |
| Sitemap | HTTP 200, 52 entries discovered and checked | Compare with current intended sitemap scope; no mutation made |

**No changes were made to Production, sitemap, robots, canonical tags, redirects, content or indexing settings during this Item 12 audit.** Any remediation requires a separate, controlled local test and approval workflow.

## 11. Evidence and reproducibility

- Original uploaded file: `audit (3).json`
- File size: 944,641 bytes
- SHA-256 (uploaded source file): `72c0e5c344f0f9dc76a6a60a5c4965035a21026e00b643208804ae2533abc493`.
- Historical baseline: `raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json`
- Historical second run: `raj-tasks/RAJ-Intelligence/reports/audit (2).json`
- Interim analysis: `evidence/ITEM12-COMPARABLE-RAJ-INTELLIGENCE-REAUDIT-INTERIM-2026-12-12.md`
- Current run metadata: Audit ID `98794879-95e5-4d94-8639-58bded0f02bc`, runAt `1797063266661`, start URL `https://rajtm.ir/`.

**Item 12 audit and comparative analysis are complete.** The next activity is a separate remediation/review pass for the 18 duplicate article H1s, Ivan heading semantics, four missing-H1 demo pages and canonical intent exceptions. Do not mark those remediation activities complete based solely on this audit.
