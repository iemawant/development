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


## 2026-12-03 — تکمیل بسته شواهد پنج Canonical در محیط محلی

> این بخش فقط گزارش تست و snapshot محلی است. هیچ فایل یا تنظیمی روی Production تغییر نکرده و هیچ کامنتی در Issue/PR ایجاد نشده است. Task 15 باز است.

### فایل‌ها و مقادیر نهایی
نسخه محلی کاربر در `C:\\xampp\\htdocs\\rajtm` بررسی شد. مسیرهای واقعی و مقادیر canonical نهایی:

| فایل | Canonical |
|---|---|
| `demos/dig-e-aval/index.html` | `https://rajtm.ir/demos/dig-e-aval/` |
| `demos/dig-e-aval/menu.html` | `https://rajtm.ir/demos/dig-e-aval/menu.html` |
| `demos/khanehno/index.html` | `https://rajtm.ir/demos/khanehno/` |
| `demos/khaneh-gard/index.html` | `https://rajtm.ir/demos/khaneh-gard/` |
| `demos/watch-gallary/index.html` | `https://rajtm.ir/demos/watch-gallary/` |

برای هر پنج فایل `CANONICAL_COUNT=1` ثبت شد. Khanehno و Khaneh-Gard مستقل‌اند و هرکدام self-canonical دارند.

### SHA256 اجرای نهایی
- dig-e-aval/index.html: `9EFFDD82E2FF298156372111D76705D3C5A28C6531A91C08EB67C9C53DA0A27F`
- dig-e-aval/menu.html: `365745DDF0DD6FC6421960D5DCCAA28BF031A48B12BCADB30731672BE65CE30B`
- khanehno/index.html: `5601E8989FC4E4278C2A21888B9D9953E3979A802CA7D7868AF50C2C8DDCB188`
- khaneh-gard/index.html: `9540A165795D8F8C869F90E3B6C3B48B3D80EC49C161930C9C6AA8E17AD29DF7`
- watch-gallary/index.html: `C4D84147DCBB31AD8A5C9AD0CABDCBEAD45CEB2E0D7ED22C8247270549CA19E0`

### تست HTTP محلی XAMPP
اسکریپت `task15-canonical-local-test.ps1` با base URL برابر `http://localhost` اجرا شد. هر پنج URL محلی پاسخ HTTP 200، تعداد Redirect برابر صفر، دقیقاً یک canonical و مقدار برابر با Expected داشتند. نتیجه هر پنج مورد PASS (5/5) بود. transcript کامل و جدول تست در [شاهد تفصیلی پنج Canonical](canonical-local-validation-2026-12-03.md) ثبت شده است.

### Snapshot و محدودیت rollback
اسکریپت evidence، manifest و کپی backup پنج فایل را در مسیر محلی زیر ایجاد کرد:
`C:\\Users\\Rayaneh Pardaz\\Desktop\\Task15-Canonical-Evidence-20261203-113112\\`
فایل manifest: `manifest.csv`؛ کپی‌ها در زیرپوشه `backup\\` قرار دارند.
ایجاد کپی گزارش شده است، اما hash backupها با source مقایسه نشده و restore آزمایشی/smoke test پس از restore اجرا نشده است. Diff قبل/بعد نیز موجود نیست؛ دایرکتوری XAMPP یک Git repository نیست و baseline پیش از اصلاح ذخیره نشده بود.

### وضعیت
- پنج canonical: `FIXED_LOCAL`.
- تست HTTP محلی: PASS 5/5.
- بسته هنوز `READY_FOR_REVIEW` نیست؛ Diff، تأیید hash نسخه‌های پشتیبان، تست restore/rollback و بررسی بصری/لینک‌ها باقی است.
- Production: NOT DEPLOYED. هیچ فایل هاست واقعی تغییر نکرده است. پیش از هر استقرار باید دروازه مجوز Issue #13 و محدوده دقیق انتشار رعایت شود.
- هیچ Issue comment یا PR comment ایجاد نشده است.


## 2026-12-03 — انتشار پنج اصلاح و تست زنده Production

کاربر تأیید کرد از کل هاست backup گرفته و سپس هر پنج اصلاح Canonical را روی هاست واقعی اعمال کرده است. پس از آن اسکریپت `task15-live-canonical-test.ps1` روی URLهای HTTPS واقعی اجرا شد و خروجی کامل PowerShell توسط کاربر ارائه شد.

| صفحه | HTTP | Final URL | Redirects | Canonical count | Canonical match | Result |
|---|---:|---|---:|---:|---|---|
| Dig-e-Aval | 200 | URL درخواستی | 0 | 1 | Yes | PASS |
| Dig-e-Aval Menu | 200 | URL درخواستی | 0 | 1 | Yes | PASS |
| Khanehno | 200 | URL درخواستی | 0 | 1 | Yes | PASS |
| Khaneh-Gard | 200 | URL درخواستی | 0 | 1 | Yes | PASS |
| Watch Gallery | 200 | URL درخواستی | 0 | 1 | Yes | PASS |

خلاصه: 5/5 پاسخ HTTP 200؛ 5/5 بدون redirect؛ 5/5 دقیقاً یک canonical؛ 5/5 canonical برابر URL self-canonical مورد انتظار. جزئیات URLها و مقادیر دقیق در [گزارش شواهد Production](evidence/canonical-production-validation-2026-12-03.md) آمده است.

**محدوده اثبات:** این خروجی HTML زنده و پاسخ HTTP پنج URL را تأیید می‌کند. بررسی بصری، لینک‌های داخلی، سازگاری sitemap و وضعیت ایندکس/بازپردازش موتور جست‌وجو در این تست پوشش داده نشده‌اند. backup کل هاست توسط کاربر تأیید شده، اما restore آزمایشی انجام نشده است.

وضعیت این بخش: `PRODUCTION_LIVE_TEST_PASS`. این نتیجه به‌معنای تکمیل کل Task 15 نیست. Task باز می‌ماند؛ هیچ Issue/PR comment ارسال نشده و تسک Done اعلام نمی‌شود.


## 2026-12-03 — انتشار پنج اصلاح Canonical و اعتبارسنجی زنده

کاربر تأیید کرد پیش از تغییرات از کل هاست backup گرفته و سپس پنج اصلاح Canonical را روی هاست واقعی اعمال کرده است. خروجی کامل اجرای PowerShell از URLهای Production ارائه شد.

| URL | HTTP | Final URL | Redirect | Canonical count | Canonical |
|---|---:|---|---:|---:|---|
| /demos/dig-e-aval/ | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/dig-e-aval/ |
| /demos/dig-e-aval/menu.html | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/dig-e-aval/menu.html |
| /demos/khanehno/ | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/khanehno/ |
| /demos/khaneh-gard/ | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/khaneh-gard/ |
| /demos/watch-gallary/ | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/watch-gallary/ |

نتیجه 5/5 PASS در HTTP، مقصد نهایی، تعداد تگ و مقدار self-canonical است. این شاهد، صحت پاسخ HTTP و HTML خام پنج URL را در لحظه آزمون تأیید می‌کند؛ ظاهر رندرشده، لینک‌های داخلی، indexability و وضعیت بازپردازش موتور جست‌وجو را پوشش نمی‌دهد. Backup کل هاست طبق اعلام کاربر ایجاد شده؛ hash verification و restore آزمایشی هنوز گزارش نشده است.

پنج ردیف canonical مربوط به Dig-e-Aval، منوی آن، Khanehno، Khaneh-Gard و Watch Gallery در رجیستر به وضعیت PRODUCTION_LIVE_TEST_PASS ارتقا یافتند. ردیف H1-missing و noindex مربوط به Khaneh-Gard عمداً باز مانده‌اند؛ self-canonical به‌تنهایی indexability را ثابت نمی‌کند.

## 2026-12-03 — آماده‌سازی دور بعدی اعتبارسنجی read-only

اسکریپت `scripts/task15-followup-validation.ps1` به شاخه کاری اضافه شد. این اسکریپت 27 URL شامل یافته‌های H1، canonical_missing، noindex، پنج canonical اصلاح‌شده و صفحات اصلی/وبلاگ اولویت‌دار را با فاصله دوثانیه‌ای بررسی می‌کند و برای هر URL خروجی HTTP، مقصد نهایی، redirect، canonical، تعداد/متن H1، title، meta description، robots meta، X-Robots-Tag و تعداد لینک‌های داخلی را ذخیره می‌کند. HTML و header خام نیز به‌صورت فایل جداگانه ذخیره می‌شوند.

این اسکریپت هنوز روی Windows کاربر اجرا نشده است؛ هیچ خروجی آن به‌عنوان PASS ثبت نمی‌شود. پس از اجرا باید summary.csv و خروجی‌های HTML/headers بازبینی شوند. تست بصری و کلیک واقعی لینک‌ها همچنان بررسی دستی مرورگر می‌خواهد.

### وضعیت دقیق پس از این نوبت
- سه URL status=0: در تست مستقل 2026-12-03 هر سه HTTP 200 و بدون redirect؛ علت خطای تاریخی crawler نامشخص.
- robots.txt: HTTP 200، بدون redirect، متن قابل خواندن؛ دستورها ثبت شده‌اند.
- sitemap.xml: HTTP 200، XML معتبر، 32 URL و بدون تکرار؛ کامل‌بودن پوشش هنوز ثابت نشده.
- پنج Canonical اصلاح‌شده: Production live test برابر 5/5 PASS.
- H1های چندگانه/مفقود، canonical_missingهای دیگر، noindexها، صفحات اصلی، لینک‌های داخلی و ظاهر رندرشده: نیازمند اجرای اسکریپت/بررسی دستی.
- backup: ایجاد کل هاست توسط کاربر تأیید شده؛ restore آزمایشی و hash compare ثبت نشده.
- RAJ Intelligence: آخرین snapshot همچنان گزارش 2026-11-29 با mode=resume است؛ crawl مقایسه‌ای جدید انجام نشده.
- هیچ Issue comment/PR comment در این مرحله ایجاد نشده و وضعیت Task #15 تغییر نکرده است.


## 2026-12-03 — پیگیری پس از آخرین گزارش Issue #15

> این بخش فعالیت‌های انجام‌شده پس از کامنت Issue #15 با شناسه 7369497139 را ثبت می‌کند. خروجی‌هایی که از سیستم کاربر ارائه شده‌اند صریحاً به‌عنوان شواهد ارائه‌شده توسط کاربر مشخص شده‌اند. هیچ تست اجرا‌نشده‌ای PASS تلقی نشده است.

### 1) اصلاح پنج canonical نمونه‌ای و تست Production

کاربر اعلام کرد پیش از تغییرات از کل هاست backup گرفته و سپس پنج canonical placeholder را مستقیماً روی هاست اصلاح کرده است. تست زنده با اسکریپت `task15-live-canonical-test.ps1` روی HTTPS انجام و خروجی کامل آن ارائه شد.

| URL | HTTP | Final URL | Redirect | Canonical count | Canonical |
|---|---:|---|---:|---:|---|
| /demos/dig-e-aval/ | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/dig-e-aval/ |
| /demos/dig-e-aval/menu.html | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/dig-e-aval/menu.html |
| /demos/khanehno/ | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/khanehno/ |
| /demos/khaneh-gard/ | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/khaneh-gard/ |
| /demos/watch-gallary/ | 200 | همان URL | 0 | 1 | https://rajtm.ir/demos/watch-gallary/ |

نتیجه: 5/5 PASS در HTTP، مقصد نهایی، عدم redirect، تعداد دقیقاً یک canonical و تطبیق مقدار self-canonical. این تست، وضعیت پاسخ و HTML خام در زمان آزمون را اثبات می‌کند؛ index شدن در موتور جست‌وجو یا اثر رتبه را اثبات نمی‌کند.

### 2) بررسی 27 URL با اسکریپت follow-up

اسکریپت `task15-followup-validation.ps1` توسط کاربر روی Windows اجرا شد. فهرست 27 URL شامل چهار دمو با یافته H1، صفحات Dig-e-Aval/Khanehno/Watch Gallery، سه مقاله، صفحات Lumea و Tala Javaher، صفحات اصلی سایت و چند URL اولویت‌دار بود.

خروجی کنسول برای هر 27 URL، HTTP 200 و صفر redirect را نشان داد. جدول خروجی PowerShell ستون Canonical را کوتاه‌شده نمایش می‌داد؛ بنابراین از transcript موجود فقط HTTP/redirect برای 27 مورد قابل تأیید است و تطبیق کامل canonical، H1، meta robots، X-Robots-Tag، title و لینک‌های داخلی برای همه 27 URL از این خروجی قابل نتیجه‌گیری نیست. فایل‌های evidence تولیدشده در سیستم کاربر در مسیر Desktop با نام `Task15-Followup-20261203-130340` قرار گرفتند؛ محتوای کامل پوشه در این گزارش به‌عنوان فایل قابل بازبینی مستقل پیوست نشده است.

### 3) Canonical صفحات Lumea و Tala Javaher

- سه صفحه `demos/lumea/about.html`، `contact.html` و `products.html` ابتدا فاقد canonical گزارش شدند.
- کاربر اعلام کرد برای هر سه canonical اضافه کرده است.
- اسکریپت `task15-lumea-canonical-check.ps1` سپس روی سه URL زنده HTTPS اجرا شد؛ هر سه دقیقاً یک canonical خودارجاع داشتند و نتیجه هر سه PASS بود.
- برای چهار صفحه `demos/tala-javaher/about.html`، `contact.html`، `gems.html` و `shop.html` کاربر تأیید کرد هر صفحه canonical اختصاصی خود را دارد. در مکالمه حاضر transcript مستقل تست این چهار URL ارائه نشده؛ بنابراین این چهار مورد در وضعیت «تأیید کاربر، نیازمند evidence مستقل» نگه داشته می‌شوند.
- کاربر همچنین اعلام کرد canonical صفحه اصلی `demos/ivan/` به خودش اشاره می‌کند و قبلاً اصلاح شده؛ `demos/chaapkhoneh/` نیز قبلاً اصلاح شده و به خودش اشاره دارد.
- مسیر `/demos/cherie` به URL نهایی دارای اسلش انتهایی `/demos/cherie/` نرمال شده است؛ این مورد به‌تنهایی خطای canonical محسوب نمی‌شود.

### 4) ممیزی H1 پس از اجرای JavaScript

به علت SPA بودن چهار دمو، ممیزی اولیه HTML خام برای تشخیص H1 کافی نبود. پس از رفع مشکل ابزار capture، اسکریپت `task15-rendered-h1-audit.ps1` با Chrome headless و پس از اجرای JavaScript، DOM رندرشده را بررسی کرد.

| صفحه | Title مشاهده‌شده | H1 رندرشده | ارزیابی |
|---|---|---:|---|
| /demos/cherie/ | چری | زیبایی، به انتخاب تو | 1 | از نظر تعداد H1 قابل قبول |
| /demos/classic/ | فروشگاه کلاسیک | خرید آنلاین موبایل، لپ‌تاپ و لوازم خانگی | 3 | نیازمند اصلاح؛ سه H1 برای اسلایدهای Hero در DOM |
| /demos/khaneh-gard/ | خانه‌گرد — خانه‌ای که به زندگی‌ات می‌خورد | 1 | از نظر تعداد H1 قابل قبول |
| /demos/mahrokh/ | ماه‌رخ | زیبایی، به سبک شما | 1 | از نظر تعداد H1 قابل قبول |

متن H1 صفحات:
- Cherie: «زیبایی، به انتخاب تو.»
- Classic: «حرفه‌ای‌ترین کنسول بازی در ایران»، «رقیب برات نمی‌مانه»، «تصویر سینمایی 4K در خانه»
- Khaneh-Gard: «قرار نیست فقط خانه پیدا کنی؛ جای درستِ زندگی‌ات را پیدا کن.»
- Mahrokh: «زیبایی، به سبک خودت.»

نکته: نتیجه صفر H1 در اجرای قبلی Khaneh-Gard/Mahrokh ناشی از capture ناموفق/DOM ناآماده بود و با اجرای موفق بعدی جایگزین شد. نتیجه نهایی ثبت‌شده برای این دو صفحه یک H1 است.

### 5) بررسی فایل JavaScript دمو Classic

کاربر تنها فایل در دسترس از سورس دانلودشده هاست را با نام `index-Bx9p0EUn.js` در مسیر `raj-tasks/task15/` مخزن `iemawant/development` قرار داد. فایل در شاخه main خوانده شد:
[مشاهده index-Bx9p0EUn.js](https://github.com/iemawant/development/blob/main/raj-tasks/task15/index-Bx9p0EUn.js)

مشاهدات مستقیم از فایل:
- اندازه فایل 232,084 کاراکتر و SHA blob برابر `5e0861e13304629be8925375ef41d6cdf9f620a6` است.
- bundle شامل React 18.3.1 و React Router 6.30.6 است.
- نقطه اتصال برنامه به DOM صراحتاً `document.getElementById("root")` است و React با `createRoot(...).render(...)` برنامه را در آن mount می‌کند.
- بنابراین `root` محتوای متنی سایت یا نام یک صفحه نیست؛ عنصر ظرف (mount container) در HTML پایه است. محتوای قابل مشاهده صفحه Classic از کامپوننت‌های React داخل bundle ساخته و در این عنصر رندر می‌شود.
- bundle حاوی markup/کامپوننت اسلاید Hero است که عنوان هر اسلاید را با عنصر `h1` با کلاس `hero-title` رندر می‌کند؛ این با خروجی سه H1 در DOM رندرشده Classic سازگار است.

محدودیت: فقط bundle نهایی در دسترس بود و سورس اصلی ماژولار/فایل‌های build ورودی در اختیار نیست. اصلاح مستقیم bundle minified بدون source map یا پروژه build، پرریسک است و هنوز انجام نشده است. راه اصلاح پیشنهادی برای Review: یک H1 معنایی اصلی برای صفحه نگه داشته شود و عنوان اسلایدهای دیگر به سطح heading مناسب‌تر (مثلاً h2) یا عنصر غیر heading تبدیل شوند؛ سپس build/DOM و ظاهر اسلایدر دوباره تست شود. هیچ تغییری در این فایل یا Production اعمال نشده است.

### 6) وضعیت فعلی یافته‌ها و کارهای باز

**تأییدشده با تست زنده ارائه‌شده:**
- پنج canonical نمونه‌ای: Production live test برابر 5/5 PASS.
- سه canonical صفحه Lumea: تست زنده 3/3 PASS.
- چهار دمو Cherie، Classic، Khaneh-Gard و Mahrokh: H1 رندرشده با موفقیت استخراج شد؛ Classic دارای 3 H1 و نیازمند اصلاح است.
- 27 URL follow-up: HTTP 200 و بدون redirect در خروجی کنسول؛ سایر ستون‌های کوتاه‌شده نیازمند بررسی فایل evidence کامل هستند.

**تأییدشده بر اساس اعلام کاربر، اما فاقد transcript مستقل در این گزارش:**
- canonical اختصاصی چهار صفحه Tala Javaher.
- self-canonical صفحه Ivan و Chaapkhoneh.
- تهیه backup کامل هاست پیش از اعمال پنج canonical.

**باز / نیازمند اقدام:**
1. اصلاح سه H1 صفحه Classic در سورس قابل build؛ در حال حاضر فقط bundle minified موجود است.
2. تهیه سورس/فایل HTML پایه و source map یا پروژه build مربوط به Classic برای اصلاح امن؛ اگر واقعاً در دسترس نیست، تصمیم درباره patch محدود bundle پس از backup و بررسی دقیق.
3. دریافت و بررسی evidence کامل اجرای 27 URL، به‌ویژه canonical، robots meta، X-Robots-Tag، title/description، H1 و لینک‌های داخلی.
4. تست مستقل چهار canonical صفحه Tala Javaher و ثبت مقدار دقیق هرکدام.
5. تکمیل بررسی سه مقاله دارای H1 چندگانه: `hazine-tarahi-site.html`، `menu-online-ya-site-cafe.html` و `sabt-kasbokar-google-map-neshan-balad.html`. هنوز نتیجه DOM نهایی و تصمیم اصلاح مستند نشده است.
6. بررسی indexability صفحه Khaneh-Gard؛ داشتن self-canonical، به‌تنهایی وضعیت noindex یا قابلیت ایندکس را تعیین نمی‌کند.
7. تطبیق کامل Sitemap با URLهای مهم و تعیین تکلیف URLهای Chaapkhoneh و Raj Industrial که در Sitemap مشاهده نشده بودند.
8. تکمیل ممیزی Home، Services، Work، Blog Hub، Q-001 تا Q-003 و شش نمونه‌کار ممتاز از نظر metadata، schema، تصاویر، لینک‌های داخلی، موبایل و indexability.
9. برای پنج canonical منتشرشده، backup/rollback آزمایشی و بررسی بصری/لینک داخلی هنوز evidence مستقل ندارد؛ backup کل هاست صرفاً طبق اعلام کاربر ثبت شده است.
10. علت تاریخی fetch_failed/status=0 در RAJ Intelligence و اختلاف `tool_version=raj-local/0.9` با نام/اعلام نسخه 7.0 همچنان باز است. crawl مقایسه‌ای جدید انجام نشده است.

### مرز تغییرات و وضعیت تسک

- پنج canonical نمونه‌ای و سه canonical صفحه Lumea طبق تست‌های زنده ارائه‌شده در Production درست پاسخ داده‌اند.
- کاربر اعلام کرده backup کامل هاست را پیش از اصلاح پنج canonical تهیه کرده است؛ restore آزمایشی گزارش نشده است.
- برای H1های Classic هیچ اصلاحی اعمال نشده است.
- هیچ تغییری در robots.txt، sitemap.xml، سه مقاله وبلاگ یا bundle Classic در این مرحله گزارش نشده است.
- این گزارش، جمع‌بندی پیشرفت است و به معنی تکمیل یا پذیرش نهایی Task #15 نیست. Task #15 باید باز بماند و پس از رفع موارد باز، تست رگرسیون و Review مدیریت، درباره پذیرش نهایی تصمیم‌گیری شود.


---

## الحاقیه فعالیت‌های بعد از کامنت 7376061401 — ۳ دسامبر ۲۰۲۶

- **Classic H1:** پس از اصلاح در نسخه محلی و Deploy توسط کاربر، تست مستقیم Console روی نسخه Live دقیقاً یک H1 برگرداند: `حرفه‌ای‌ترین کنسول بازی در ایران` با کلاس `hero-title`. نتیجه نهایی **PASS** و جایگزین مشاهده قبلی سه H1 است.
- **H1 چهار دمو:** Cherie=1، Classic=1، Khaneh-Gard=1، Mahrokh=1؛ نتیجه **4/4 PASS**. مبنای Classic تست Live کاربر است.
- **Tala Javaher canonical:** کاربر هر چهار صفحه about/contact/gems/shop را دستی بررسی و self-canonical صحیح را تأیید کرد؛ وضعیت شواهد: تأیید کاربر، نه transcript مستقل.
- **۲۷ URL:** اجرای `task15-followup-validation.ps1` نشان داد همه ۲۷ URL پاسخ HTTP 200 و صفر redirect دارند. فایل‌های کامل روی Desktop کاربر در `Task15-Followup-20261203-121803` ذخیره شده‌اند. چون ستون canonical در خروجی کنسول کوتاه شده، این نتیجه تأیید canonical/robots/metadata نیست.
- **Backup:** کاربر تهیه backup کامل هاست را پیش از اصلاحات تأیید کرد؛ پیام پنل `Your backups are now ready` در 2026-12-03 ساعت 11:41. restore آزمایشی گزارش نشده است.
- **محدوده:** تست ۲۷ URL read-only بود. تست H1 بعد از Deploy روی Live انجام شد. هیچ crawl مقایسه‌ای جدید یا تأیید تکمیل کل Issue ادعا نمی‌شود.

