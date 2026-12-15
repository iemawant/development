# Task 15 — A1 Evidence Package

مرجع اجرایی: `planing/eslahi.md`، بخش A1 / Activity 3.

## اسناد
- [A1 Validation Report](./A1-VALIDATION-REPORT-2026-12-13.md): روش، نتایج، طبقه‌بندی شواهد، محدودیت‌ها و تصمیم‌های باقی‌مانده.
- [A1 Findings Matrix](./A1-FINDINGS-MATRIX.csv): هفت Finding اصلی، RI7-027 Ivan و چهار H1 finding با IDهای واقعی RI7-004 تا RI7-007.
- [Capture اولیه 11:00](./Task15-A1-Capture-20261213-110001/): 7 URL، 53 صفحه Sitemap برای source href.
- [Capture تکمیلی 11:13](./A1-FINAL-CAPTURE-MANIFEST-2026-12-13.md): SHA-256، 16 URL، تحلیل DOM failure و محدودیت‌ها.
- [HTTP results](./A1-FINAL-HTTP-RESULTS-2026-12-13.csv): داده‌های استخراج‌شده از CSV بسته 11:13.
- [DOM results](./A1-FINAL-DOM-RESULTS-2026-12-13.csv): شش DOM capture ناموفق؛ صفرها نتیجه معتبر H1 نیستند.

## وضعیت
- چهار Redirect: یک 301 به مقصد 200 و canonical مقصد self؛ از نظر HTTP معتبر.
- RI7-018 Cherie: canonical صحیح؛ False Positive.
- RI7-019 Classic و RI7-037 Mahrokh: Capture پس از اصلاح تأیید کرد هر دو slash URL با 200 و یک canonical self کار می‌کنند و variant بدون slash با یک 301 به مقصد می‌رود.
- RI7-004 تا RI7-007: در HTML خام SPA shell فاقد H1 هستند، اما مالک DOM رندرشده را با یک H1 برای هر صفحه تأیید کرده؛ False Positive و بدون Patch.
- RI7-027 Ivan: دو H1 در دو route container؛ Home و Shop هرکدام یک H1 قابل مشاهده طبق تست گزارش‌شده مالک؛ بدون Patch heading.
- Ambra: Capture پس از اصلاح HTTP 200، یک canonical، یک og:url مطابق canonical، سه JSON-LD و صفر occurrence از ambra-eyewear را تأیید کرد؛ asset fetch مستقل انجام نشده است.
- Dig-e-Aval: Capture پس از اصلاح HTTP 200، یک canonical، یک JSON-LD و صفر occurrence از digeaval.example را تأیید کرد؛ URLهای JSON-LD به مسیر جدید اشاره می‌کنند. مالک اعلام کرده تگ og:url در هاست قرار داده شده است؛ Capture پس از اعمال هنوز بررسی نشده و وضعیت آن OWNER_REPORTED است (خارج از معیار A1).

## جمع‌بندی نهایی A1 — 2026-12-14

A1 / Activity 3: **COMPLETE**. هفت Finding اصلی و اختلاف‌های Ivan/H1 تعیین تکلیف شده‌اند. Captureهای پس از اصلاح Classic، Mahrokh، Ambra و Dig-e-Aval در گزارش نهایی ادغام شده‌اند. محدودیت‌های owner-run evidence، اسکن محدود 53 URL، DOM capture نامعتبر اولیه، عدم fetch مستقل assetها و og:url گزارش‌شده بدون recapture صریحاً حفظ شده‌اند. این موارد اختیاری blocker معیار A1 نیستند.

- [گزارش نهایی و تاریخچه تصمیم‌ها](./A1-VALIDATION-REPORT-2026-12-13.md)
- [ماتریس Findingهای A1](./A1-FINDINGS-MATRIX.csv)
- [Capture پس از اصلاح Classic و Mahrokh](./A1-POSTFIX-CAPTURE-2026-12-13.md)
- [Capture پس از اصلاح Ambra و Dig-e-Aval](./A1-AMBRA-DIG-E-AVAL-POSTFIX-CAPTURE-2026-12-13.md)

## Change control
هیچ Production patch، Deploy، Rollback، درخواست Indexing یا Issue comment توسط دستیار انجام نشده است. Redirect/Canonical شامل Classic و Mahrokh با Capture پس از اصلاح PASS شده است. A1 / Activity 3 با Captureهای پس از اصلاح Ambra و Dig-e-Aval معیارهای پذیرش را تکمیل کرده است.


## Activity A2 — 93 Canonical Mapping Decision Matrix
- [گزارش تصمیم‌ماتریس A2](./A2-DECISION-MATRIX-REPORT-2026-12-13.md): تفکیک ۷۳ cross-domain، ۱۹ same-host و RI7-132؛ شواهد تاریخی، خلأها و پرسش‌های مالک.
- [ماتریس ۹۳ رابطه](./A2-CANONICAL-DECISION-MATRIX.csv): تمام Source/Targetها با وضعیت فعلی صریح `NOT_RECAPTURED` و `DECISION_REQUIRED`؛ هیچ قصد یا هم‌ارزی حدس زده نشده است.
- [اسکریپت Capture فقط‌خواندنی PowerShell 5.1](./scripts/Task15-A2-Canonical-Mapping-Capture.ps1): دریافت URLهای یکتا و تهیه مقایسه ۹۳ زوج؛ برای اجرا، فایل CSV را کنار اسکریپت روی Desktop قرار دهید.

**A2 status:** IN PROGRESS. تکمیل نهایی به Capture فعلی Source/Target و تصمیم صریح مالک/مدیریت درباره policy و exceptionها وابسته است. هیچ Production change یا Issue comment انجام نشده است.


## Activity A2 — Owner capture received and reconciled
- [گزارش تطبیق Capture مورخ 2026-12-13](./A2-CAPTURE-RECONCILIATION-REPORT-2026-12-13.md): شمارش ۹۳ زوج، تفکیک ۷۸ خطا، نتایج ۱۹ رابطه same-host، محدودیت ۷۳ مقصد cross-domain و RI7-132.
- [بسته Capture خام مالک](./Task15-A2-Capture-20261213-120512/): فایل‌های SUMMARY/CSV/JSON و HTMLهای دریافت‌شده.
- [ماتریس به‌روزشده ۹۳ رابطه](./A2-CANONICAL-DECISION-MATRIX.csv): status/final URL/canonical/robots واقعی Capture؛ transport failure به‌عنوان خطای دریافت ثبت شده، نه HTTP failure.

**A2 status:** IN PROGRESS — ۷۴ مقصد نیازمند retry محدود؛ موارد 404 و canonicalهای غیرمنتظره نیازمند بررسی؛ هم‌ارزی و intent مالک هنوز تعیین نشده‌اند. هیچ تغییر Production یا کامنت Issue انجام نشده است.


## Activity A2 — owner decisions received (2026-12-13)
- [A2 owner decision and local patch plan](./A2-OWNER-DECISION-AND-LOCAL-PATCH-PLAN-2026-12-13.md): both management replies are reconciled; all 93 mapping decisions now have a disposition.
- [Updated 93-row canonical decision matrix](./A2-CANONICAL-DECISION-MATRIX.csv): added owner decision, exact canonical action, implementation status, and owner-comment references.
- [Corrected 112-URL capture reconciliation](./A2-CAPTURE-RECONCILIATION-REPORT-2026-12-13-143103.md): remains the technical capture baseline.

**A2 decision status:** OWNER DECISIONS COMPLETE. The 73 industrial pages each require a path-preserving self-canonical on their own final URL; `rajindustrial.ir` is not an approved project host. Ten same-host canonical-only patches are identified; nine same-host relationships are keep/no-patch. Volta remains independent. No redirect, robots, sitemap, or production change is authorized.

**Implementation status:** local source inspection and patch validation are blocked because the current editable source copy for the 73 industrial pages and 10 same-host targets is not present in the checked repository. The archived Work snapshot contains `/demos/industrial-demo/` and `/demos/raj-industrial/` links, but the current Work source must be inspected before any link correction. No patch was fabricated from capture HTML.

## Activity A2 — later Raj Industrial post-change report (2026-12-13)

- [Raj Industrial post-change owner report](./A2-RAJ-INDUSTRIAL-POSTCHANGE-OWNER-REPORT-2026-12-13.md): records per-page self-canonical policy, reported updates, and the latest homepage canonical syntax blocker.
- The 73 matrix rows follow management comment 7671296899: each page's canonical must equal its own exact Final URL, preserving language and nested paths.
- The user reports that the remaining 31 pages in industries (8), insights (9), services (1), and solutions (13) have now been updated on hosting. This is OWNER_REPORTED pending a fresh 73-page live capture.
- The prior capture is pre-latest-change evidence: 41 exact self-canonicals, one homepage trailing-slash mismatch, and 31 old-host pages. Do not use it as current verification.
- The read-only verifier now compares each response canonical against that exact source URL, not a shared homepage.
- The previous 14:31 capture is pre-change evidence, not post-change validation. All 73 live responses still need a read-only recapture.
- The ten same-host canonical-only candidates still need current editable source inspection and local-only patch validation. No production changes were made by the assistant.

**A2 status:** mapping and owner-direction documentation updated; Raj Industrial change is OWNER_REPORTED; post-change verification and the ten same-host local source/patch checks remain open.

- [Read-only 73-page post-change verifier](./scripts/Task15-A2-RajIndustrial-PostChange-ReadOnly.ps1): PowerShell 5.1, exact approved URLs embedded, no redirects followed, no production writes. Run it on Desktop and provide the output ZIP/summary for independent reconciliation.


**Latest A2 blocker (2026-12-13):** The owner-reported homepage tag uses `href="/https://rajtm.ir/demos/raj-industrial"`, which is malformed and does not equal its approved Final URL. Required value: `href="https://rajtm.ir/demos/raj-industrial/"`. A fresh live recapture of all 73 pages is required after correction. Do not post an A2 completion comment until the corrected homepage and all 73 pages pass.


## A3 — Activity 6 post-change reconciliation (2026-12-14)
- [A3 report](./A3-ACTIVITY6-POSTCHANGE-RECONCILIATION-2026-12-14.md): final reconciliation and management summary for Activity 6, including independent capture, owner manual redirect verification, evidence boundaries, and Darokhaneh robots limitation.
- [A3 read-only live capture script](./scripts/Task15-A3-PostChange-Live-Capture.ps1): PowerShell 5.1 GET-only script used to capture redirects, Work hrefs, three Demo JSON-LD blocks, and Darokhaneh/Nabz canonical checks.

**A3 status (final, 2026-12-14): `COMPLETE_WITH_EVIDENCE_LIMITATIONS`.** Independent owner capture confirms Marmar redirect/destination, current Work hrefs, three Demo JSON-LD graphs, and Nabz canonical variants. Subsequent separate manual tests by the owner confirm both legacy redirects are one-hop and both final targets return HTTP 200 (`OWNER_RUN_TEST`; no raw trace attached). Darokhaneh has one self-canonical; indexability remains unconfirmed because no robots signal was captured. RI7-155/156/157 remain local-only validated patches, not deployed. No Issue comment or Board change.
- [A3 owner live-capture evidence](./A14-DEC/A3/Task15-A3-Live-Capture-20261214-142322/): CSV summary, raw headers and HTML for all 10 checks.


## B2 — Sitemap / Blog Hub / Six Case Studies (2026-12-15)

**Status: `ACCEPTED_WITH_LIMITATION`.** The three B2 workstreams were reconciled using the 53-URL XML, existing page-audit and link inventory, and the 2026-12-15 Blog Hub raw HTML capture.

- [B2 activity reconciliation](./A14-DEC/B-15-DEC/B2-ACTIVITY-RECONCILIATION-2026-12-15.md): executive result, evidence provenance, limitations and disposition.
- [B2-a 53-URL Sitemap matrix](./A14-DEC/B-15-DEC/B2-A-53-URL-MATRIX-2026-12-15.csv): all 53 URLs joined to HTTP/canonical/robots evidence.
- [B2-b Blog Hub reconciliation](./A14-DEC/B-15-DEC/B2-B-BLOG-HUB-RECONCILIATION-2026-12-15.md): raw HTML, 29 article links, pagination source review and browser-DOM limitation.
- [B2-b 29-article link manifest](./A14-DEC/B-15-DEC/B2-B-BLOG-HUB-LINK-MANIFEST-2026-12-15.csv): unique article hrefs and title/CTA anchor counts.
- [B2-c six Case Study matrix](./A14-DEC/B-15-DEC/B2-C-SIX-CASE-STUDY-MATRIX-2026-12-15.csv): HTTP, canonical, robots, sitemap, inbound links, schema and GSC evidence status.

No Production changes, new URL Inspection, Sitemap submission, Issue comment, or Board change were made. Browser-rendered Blog Hub DOM and real pagination clicks remain NOT_TESTED; per-URL GSC Inspection evidence was not located; the latest 2026-12-15 sitemap response body was not archived.
