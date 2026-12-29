# Task 15 — H1 Change-Control Record (18 Blog Hub articles)

**تاریخ تطبیق:** ۲۱ دسامبر ۲۰۲۶  
**Finding / Workstream:** اصلاح H1 در ۱۸ مقاله Blog Hub  
**وضعیت به‌روز:** `TECHNICAL_SOURCE_CHECK_PASS / OWNER_REPORTED_MANAGEMENT_ACCEPTANCE / DOM_CAPTURE_FAILED / PRODUCTION_ROLLBACK_NOT_READY`  
**دامنه:** ثبت شواهد موجود؛ بدون اجرای مجدد H1، تغییر فایل یا اقدام Production.

## 1. تصمیم و دستور کنترل‌کننده

- کامنت مدیریت [7650727668](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7650727668) صریحاً اصلاح را در Local/Preview درخواست کرده و انتشار روی سایت اصلی را منوط به تأیید جداگانه کرده است.
- کامنت مالک [7651177259](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7651177259) گزارش می‌کند که هر ۱۸ تغییر مستقیماً روی هاست انجام شده‌اند؛ همان کامنت صریحاً می‌گوید مجوز جداگانه مدیریت برای انتشار در شواهد آن گزارش ثبت نشده است.
- بنابراین این سند **مجوز عطف‌به‌ماسبق ایجاد نمی‌کند** و وضعیت Production authorization را `NOT LOCATED / DECISION REQUIRED` نگه می‌دارد.

## 2. فهرست دقیق فایل‌ها

| # | فایل مقاله | URL |
|---:|---|---|
| 1 | `ai-brand-visibility.html` | https://rajtm.ir/blog/ai-brand-visibility.html |
| 2 | `better-performance-with-fewer-resources.html` | https://rajtm.ir/blog/better-performance-with-fewer-resources.html |
| 3 | `branding-marketing-systemization-priority.html` | https://rajtm.ir/blog/branding-marketing-systemization-priority.html |
| 4 | `business-consulting-vs-execution.html` | https://rajtm.ir/blog/business-consulting-vs-execution.html |
| 5 | `business-growth-plan.html` | https://rajtm.ir/blog/business-growth-plan.html |
| 6 | `business-investment-roi-guide.html` | https://rajtm.ir/blog/business-investment-roi-guide.html |
| 7 | `business-process-automation-selection.html` | https://rajtm.ir/blog/business-process-automation-selection.html |
| 8 | `business-progress-kpis.html` | https://rajtm.ir/blog/business-progress-kpis.html |
| 9 | `business-systemization.html` | https://rajtm.ir/blog/business-systemization.html |
| 10 | `customer-management-sales-follow-up.html` | https://rajtm.ir/blog/customer-management-sales-follow-up.html |
| 11 | `differentiate-brand-from-competitors.html` | https://rajtm.ir/blog/differentiate-brand-from-competitors.html |
| 12 | `digital-investment-roi.html` | https://rajtm.ir/blog/digital-investment-roi.html |
| 13 | `digital-transformation-planning.html` | https://rajtm.ir/blog/digital-transformation-planning.html |
| 14 | `does-my-business-need-a-website.html` | https://rajtm.ir/blog/does-my-business-need-a-website.html |
| 15 | `google-customer-acquisition.html` | https://rajtm.ir/blog/google-customer-acquisition.html |
| 16 | `one-company-or-multiple-service-providers.html` | https://rajtm.ir/blog/one-company-or-multiple-service-providers.html |
| 17 | `seo-vs-geo.html` | https://rajtm.ir/blog/seo-vs-geo.html |
| 18 | `where-to-start-business-growth.html` | https://rajtm.ir/blog/where-to-start-business-growth.html |

## 3. شواهد قبل و بعد — فقط بازخوانی بسته موجود

منابع:
- [Activity 1 H1 Verification](ACTIVITY1-BLOG-H1-VERIFICATION-2026-12-12.md)
- [H1 18 Live Capture CSV](../ALL-left-evidence/Task15-H1-18-LiveCapture/task15-h1-18-live-results.csv)
- [H1 18 Live Capture JSON](../ALL-left-evidence/Task15-H1-18-LiveCapture/task15-h1-18-live-results.json)
- [آرشیو HTML پیش از تغییر](../Task15-Priority-Audit-20261210-115124/html/)
- [آرشیو HTML پس از تغییر/Live source capture](../ALL-left-evidence/Task15-H1-18-LiveCapture/all-blogs/)

| کنترل | نتیجه مستند |
|---|---|
| Baseline source H1 | 18/18 فایل دارای 2 H1 در Capture مورخ 10 دسامبر |
| Live source H1 | 18/18 دارای 1 H1 در Capture مالک مورخ 12 دسامبر، 16:09:19 +03:30 |
| HTTP / Final URL | 18/18 HTTP 200؛ Final URL بدون تغییر |
| Canonical / Robots | 18/18 self-canonical و `index, follow` در همان Capture |
| Non-H1 comparable SHA-256 | 18/18 برابر؛ هیچ اختلافی در محتوای غیر-H1 طبق روش مقایسه اسکریپت ثبت نشده |
| Rendered DOM | 18/18 مقدار صفر به‌علت شکست Capture مرورگر؛ `DOMError=Browser did not return parseable HTML DOM`؛ این صفرها نتیجه واقعی DOM نیستند |
| H1 semantic text | متن H1 در Source Capture ثبت شده؛ تأیید DOM مرورگر مستقل موجود نیست |

**تفسیر:** منبع HTML زنده در Capture مالک، 18/18 یک H1 نشان می‌دهد و fingerprint مقایسه‌ای محتوای غیر-H1 در 18/18 با baseline برابر است. این شاهد را `OWNER_RUN_CAPTURE` نگه می‌داریم، نه independent browser verification.

## 4. Diff، مجوز و Rollback

| مؤلفه | وضعیت |
|---|---|
| فهرست ۱۸ فایل | موجود؛ در بخش ۲ |
| شمارش قبل/بعد source H1 | موجود؛ 2 → 1 در 18/18 |
| Diff فایل‌به‌فایل | فایل Diff مستقل در بسته موجود نیست؛ فقط non-H1 comparable hash برابر در 18/18 ثبت شده |
| مرجع مجوز Local/Preview | کامنت 7650727668 |
| مرجع مجوز Production | **NOT LOCATED**؛ دستور قبلی انتشار را جداگانه منوط کرده بود |
| Known-good قبل از تغییر | آرشیو HTML مورخ 10 دسامبر موجود است؛ اثبات نشده که backup فایل‌به‌فایل دقیقاً همان نسخه بلافاصله قبل از تغییر هاست باشد |
| Rollback Production | **NOT READY / NOT AUTHORIZED**؛ هیچ بازگردانی انجام نشود |
| Rollback محلی پیشنهادی | برای تحلیل Diff، از baseline آرشیوی استفاده شود؛ جایگزین backup قطعی Production نیست |

## 5. تصمیم لازم برای مدیریت

1. آیا تغییر مستقیم Production گزارش‌شده در کامنت 7651177259 را با توجه به دستور Local/Preview مورخ 7650727668 می‌پذیرد؟
2. آیا برای تأیید نهایی، DOM مرورگر ۱۸ صفحه لازم است یا پذیرش محدود به Source HTML و fingerprint غیر-H1 کفایت می‌کند؟
3. اگر rollback احتمالی مطرح شود، مالک باید backup/file version دقیق قبل از تغییر و مسیر بازیابی را ارائه کند؛ این سند مجوز rollback نیست.

**نتیجه Change Control:** آزمون Source HTML برابر 18/18 PASS با نوع شاهد OWNER_RUN_CAPTURE؛ DOM browser verification ناموفق/NOT VERIFIED؛ مجوز انتشار Production و rollback نیازمند تصمیم/شاهد مستقل. هیچ تغییری در سایت یا تنظیمات انجام نشد.


## Addendum — owner-reported management disposition, 2026-12-29

The later owner record in [Owner Disposition and Open Items](OWNER-DISPOSITION-AND-OPEN-ITEMS-2026-12-21.md), Section 1 and Addendum Section 5, states that the owner confirms management accepts the reported direct Production change and considers the 18-page Source Capture plus matching non-H1 hashes sufficient. The owner also states that a live DOM capture should be requested only if management specifically requires it.

This updates the evidence classification from a simple “decision not located” to:

- **Management acceptance:** `OWNER_REPORTED_MANAGEMENT_ACCEPTANCE` — owner-reported; no separate manager-authored confirmation/comment was independently located in this documentation review.
- **Source evidence:** `SOURCE_EVIDENCE_ACCEPTED_BY_OWNER` — the 18/18 source H1 and 18/18 non-H1 hash evidence remains the controlling recorded technical evidence; do not repeat the 18-page source audit.
- **Rendered DOM:** `NOT_VERIFIED` — the prior DOM capture failed to return parseable HTML. No browser DOM PASS is claimed. Request a live DOM capture only if management asks for it.
- **Production rollback:** `NOT_READY` — the exact file-level backup immediately preceding the reported Production change and a proven restore path are not established by this record. No rollback is authorized or performed.

The owner-reported management acceptance is not generalized into permission for any new Production deployment, unrelated change, or rollback. The original comments and dated decision history above remain preserved. No file on the live site or hosting configuration was changed.
