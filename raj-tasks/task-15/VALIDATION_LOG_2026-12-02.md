# Task 15 — Validation log — 2026-12-02

> این لاگ شواهد گزارش‌شده توسط کاربر را از نتایج مستقلاً اندازه‌گیری‌شده تفکیک می‌کند. هیچ تغییری روی Production انجام نشده است.

## Run metadata
- Tool: RAJ Technical Intelligence v7 (نسخه‌ای که کاربر اعلام کرد از Arshia دریافت کرده است)
- Scope: https://rajtm.ir
- Page limit: 500
- Crawled pages reported in UI: 189
- Manual validation date: 2026-12-02
- Evidence source: user-reported browser checks; no independent HTTP client transcript captured.

## Manual validation — fetch_failed findings
- All 8 URLs classified as fetch_failed in the v7 report were opened manually by the user.
- User reports that every page loaded correctly and a hard refresh was performed for each URL.
- URLs:
  - https://rajtm.ir/blog/logo-visual-identity-branding-difference.html
  - https://rajtm.ir/demos/chipu/
  - https://rajtm.ir/demos/mafia/
  - https://rajtm.ir/demos/niniland/
  - https://rajtm.ir/demos/peperonpaz/
  - https://rajtm.ir/demos/rajico/
  - https://rajtm.ir/demos/takapo/
  - https://rajtm.ir/demos/tanorio/
- Classification: crawler fetch failures not reproduced in the user's browser.
- Root cause: unknown; browser success does not establish HTTP status, response headers, or crawler request behavior.
- Action: inspect crawler request/error details or repeat independent low-rate HTTP requests if available. Do not modify these pages based solely on fetch_failed findings.

## Sitemap and robots.txt — manual validation
- https://rajtm.ir/robots.txt — user reports it opened without error; content was readable and relevant.
- https://rajtm.ir/sitemap.xml — user reports it opened without error; content was readable and relevant.
- Classification: browser accessibility/content presence confirmed by user report.
- Limitation: sitemap URL inventory/coverage and robots directives have not yet been parsed or independently verified. Do not claim sitemap coverage complete based only on browser readability.

## Current decision
- No confirmed production defect or approved patch from these checks.
- No production changes performed.
- Next: validate suspicious canonical targets and H1 findings using page source/raw HTML and rendered DOM; preserve intentional cross-domain canonicals unless ownership and equivalence evidence says otherwise.

## Canonical raw HTML — five demo pages
- The user inspected page source (Ctrl+U) and supplied the exact canonical elements:
  - `https://rajtm.ir/demos/dig-e-aval/` → `<link rel="canonical" href="https://digeaval.example/">`
  - `https://rajtm.ir/demos/dig-e-aval/menu.html` → `<link rel="canonical" href="https://digeaval.example/menu.html">`
  - `https://rajtm.ir/demos/khaneh-gard/` → `<link rel="canonical" href="https://example.com/demos/khaneh-gard/">`
  - `https://rajtm.ir/demos/khanehno/` → `<link rel="canonical" href="https://example.com/khanehno/" />`
  - `https://rajtm.ir/demos/watch-gallary/` → `<link rel="canonical" href="https://example.com/" />`
- The user separately confirmed that all five pages display the intended matching content; the second URL correctly represents the Dig-e-Aval menu.
- Assessment: all five canonical hrefs point to reserved example namespaces/domains (.example or example.com). These are not normal production canonical destinations. This is strong evidence of placeholder canonical values in the live page source.
- Remaining decision: confirm owner intent and whether demo pages should be independently indexable. If yes, prepare self-canonical changes locally only. If intentionally excluded, document the intended indexation policy.
- No canonical values were changed on Production.


## Local canonical patch — user report, 2026-12-02
- User reports that all five placeholder canonical values identified above have now been changed in the local copy to self-canonical URLs matching their respective rajtm.ir page URLs.
- User reports that the five local pages were tested successfully. This is recorded as a user-reported result; the exact local file paths, diff, test method/output, screenshots or HTTP transcript, and rollback procedure have not yet been attached to this log.
- Expected local canonical targets:
  - https://rajtm.ir/demos/dig-e-aval/
  - https://rajtm.ir/demos/dig-e-aval/menu.html
  - https://rajtm.ir/demos/khaneh-gard/
  - https://rajtm.ir/demos/khanehno/
  - https://rajtm.ir/demos/watch-gallary/
- Register status for these five findings: FIXED_LOCAL (user-reported). They are not yet READY_FOR_REVIEW because the diff, reproducible test evidence and rollback record are not attached.
- Production status: NOT DEPLOYED. User states readiness to apply the changes, but this log does not record a deployment authorization or execution. Issue #13 explicitly requires a separate, scoped authorization before any Production change; none is recorded in the reviewed decision/comments.
- No GitHub issue comment was created.


## 2026-12-03 — اعتبارسنجی مستقل سه URL و بررسی robots.txt / sitemap.xml

> این بخش فقط نتایج فعالیت‌های انجام‌شده در این نوبت را ثبت می‌کند. هیچ تغییری در Production، robots.txt، sitemap.xml یا فایل‌های سایت اعمال نشده است. Task 15 همچنان باز است و این ثبت به معنی تکمیل تسک نیست.

### 1) اعتبارسنجی مستقل سه URL با Windows PowerShell / curl.exe

درخواست‌های GET مستقل از سیستم کاربر اجرا شدند. هر سه URL در زمان آزمون پاسخ HTTP 200 دادند، مقصد نهایی با URL اولیه یکسان بود و Redirect ثبت نشد.

| URL | HTTP | Final URL | Redirects | Content-Type | Content-Length |
|---|---:|---|---:|---|---:|
| https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html | 200 | همان URL اولیه | 0 | text/html | 51,133 bytes |
| https://rajtm.ir/demos/chaapkhoneh/ | 200 | همان URL اولیه | 0 | text/html | 35,750 bytes |
| https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/ | 200 | همان URL اولیه | 0 | text/html; charset=UTF-8 | 20,052 bytes |

- در این سه اجرای curl خطای انتقال گزارش نشد.
- نتیجه: سه مورد status=0 از snapshot قبلی در بررسی مستقل 2026-12-03 بازتولید نشدند؛ هر سه URL در زمان آزمون در دسترس بودند.
- علت status=0 در اجرای RAJ Intelligence همچنان نامشخص است. آزمون فعلی علت تاریخی یا رفتار درخواست خزنده را اثبات نمی‌کند و این یافته‌ها نباید صرفاً بر اساس این نتیجه به‌عنوان defect بسته شوند.

### 2) بررسی robots.txt

- URL: https://rajtm.ir/robots.txt
- HTTP Status: 200 OK
- Final URL: همان URL اولیه
- Redirects: 0
- Content-Type: text/plain
- Content-Length: 237 bytes
- محتوای فایل در PowerShell دریافت و خوانده شد.
- دستورهای مشاهده‌شده:
  - User-agent: *
  - Allow: /
  - Disallow: /api/
  - Disallow: /404.html
  - Disallow: /blogmaker/posts.json
  - Disallow: /demos/24frame/robots.txt
  - Disallow: /demos/24frame/sitemap.xml
  - Disallow: /demos/24frame/README.md
  - Sitemap: https://rajtm.ir/sitemap.xml
- ارزیابی: دسترسی و خوانایی فایل تأیید شد. در این بررسی read-only ایراد قطعی در Syntax یا دسترسی فایل مشاهده نشد. سه مسیر محدودشده مربوط به 24frame برای تعیین عمدی‌بودن/مالکیت نیازمند بررسی زمینه‌ای هستند.
- یادآوری: Disallow یک دستور crawl control است و به‌تنهایی تضمین حذف URL از ایندکس نیست.

### 3) بررسی sitemap.xml

- URL: https://rajtm.ir/sitemap.xml
- HTTP Status: 200 OK
- Final URL: همان URL اولیه
- Redirects: 0
- Content-Type: application/xml
- Content-Length: 5,835 bytes
- XML با PowerShell به‌صورت [xml] parse شد: XML_VALID=YES.
- URL_COUNT=32
- DUPLICATE_COUNT=0
- تعداد URLها بر اساس خروجی parser:
  - صفحات اصلی سایت: 10
  - صفحات دمو: 8
  - مقالات وبلاگ: 8
  - مطالعات موردی: 6
- نتیجه: XML از نظر parse و نبود URL تکراری معتبر است. این نتیجه به‌تنهایی کامل‌بودن پوشش Sitemap، indexability همه URLها یا ضرورت حضور هر URL را اثبات نمی‌کند.
- دو URL بررسی‌شده در مرحله اول در Sitemap مشاهده نشدند:
  - https://rajtm.ir/demos/chaapkhoneh/
  - https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/
  نبودن آن‌ها فعلاً defect تلقی نشده؛ باید canonical، robots/noindex و هدف ایندکس/مالکیت آن‌ها مشخص شود.
- کامنت‌های فارسی XML در خروجی متنی PowerShell به‌شکل mojibake نمایش داده شدند؛ در این نوبت فقط صحت parse XML و URLها بررسی شد و علت encoding نمایش کامنت‌ها تعیین نشده است.

### 4) وضعیت و محدودیت‌ها

- این فعالیت‌ها صرفاً read-only بوده‌اند.
- هیچ تغییری در Production، فایل‌های سایت، robots.txt، sitemap.xml، canonical یا تنظیمات indexability انجام نشده است.
- هیچ درخواست ایندکس به موتور جست‌وجو ارسال نشده است.
- یافته status=0 برای سه URL در تست مستقل جاری بازتولید نشد؛ علت اصلی ابزار همچنان باز است.
- پوشش Sitemap با تمام صفحات مهم، Blog Hub، فهرست کامل URLهای دمو و سیاست canonical/indexability هنوز تطبیق کامل داده نشده است.
- بررسی canonical و noindex دو URL خارج از Sitemap، بررسی H1های چندگانه، بسته شواهد پنج canonical محلی، ممیزی صفحات اصلی و سایر یافته‌های رجیستر همچنان در برنامه باقی است.

### نتیجه این نوبت

فعالیت مستقل سه URL، دریافت و بررسی robots.txt و اعتبارسنجی ساختار sitemap.xml انجام شد و نتایج بالا ثبت شدند. این صرفاً گزارش پیشرفت فعلی است؛ **Task 15 هنوز تکمیل نشده و باید سایر فعالیت‌های برنامه‌ریزی‌شده اجرا، مستند و برای Review ارائه شوند.**
