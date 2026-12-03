# Task 15 — برنامه اجرایی اعتبارسنجی و اصلاح محلی (۲ دسامبر ۲۰۲۶)

**Issue مادر:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**وابستگی‌ها:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)، [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)، موارد مقاله [#10](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/10)
**منبع خام:** [RAJ-Intelligence7.0-report.json](https://github.com/iemawant/development/blob/main/raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json)
**محدوده:** فقط مستندات و شواهد در raj-tasks/task-15 روی شاخه کاری PR #2. هیچ فایل سایت یا Production تغییر نمی‌کند.

## دستور اجرایی آرشیا در ۲ دسامبر
Task 15 اولویت اول امروز است؛ هدف اعتبارسنجی واقعی یافته‌ها و تهیه بسته اصلاح محلیِ قابل Review است، نه صرفاً مستندسازی. برنامه چهار ساعته:
1. دسترسی و indexability (۶۰–۹۰ دقیقه): سه fetch_failed، sitemap.xml و robots.txt.
2. canonical و heading (۹۰ دقیقه): پنج canonical نمونه‌ای و سه مقاله دارای H1 تکراری.
3. صفحات اصلی (۶۰ دقیقه): Home، Services، Work، Blog Hub، Q-001/Q-002/Q-003 و شش نمونه‌کار ممتاز.
4. گزارش کوتاه (۳۰ دقیقه): وضعیت، شاهد، تصمیم، اقدام، تست و blocker.
اگر نقص معتبر پیدا نشد Patch ساختگی نساز؛ دلیل رد یا عدم احراز را با شاهد ثبت کن.

## کارهای قبلی انجام‌شده و جلوگیری از دوباره‌کاری
- گزارش JSON نسخه‌نام‌گذاری‌شده 7.0 دریافت و شمارش آن توسط آرشیا مستقلاً تطبیق داده شده: ۱۸۹ URL، ۲۰۲ request، ۱۸۰ پاسخ 200، شش 301، سه status=0 و ۱۳۴ finding (۳ high، ۴ medium، ۱۲۷ review).
- snapshot زمان 2026-11-29T10:26:32Z و mode برابر resume است؛ این گزارش اسکن تازه ۲ دسامبر نیست. coverage.maps خالی است؛ پوشش sitemap تأیید نشده.
- نام فایل و اعلام مالک نسخه 7.0 را می‌گویند، اما tool_version برابر raj-local/0.9 است. نسخه اجرایی واقعی باید از About/metadata برنامه تأیید شود.
- #12 شواهد جداگانه‌ای برای Work، Blog Hub و Q-001 دارد. تست‌های اخیر Blog Hub روی localhost طبق گزارش مالک شامل نمایش فهرست/مقاله، pagination، CSS/تصویر، PHP 8.2.12 و lint چهار فایل، canonical خام و JS-off است. این‌ها به‌تنهایی HTTP زنده Q-003 را ثابت نمی‌کنند.
- طبق گزارش ۲ دسامبر #12، مالک بازیابی بک‌آپ را روی هاست Production انجام داده و پشتیبانی نت‌افراز سلامت بازیابی را تأیید کرده است. این شاهد توان بازیابی است، نه مجوز انتشار تغییرات Task 15.
- Issue #13 دروازه تصمیم استقرار است؛ هیچ Production change، درخواست index، تغییر robots/sitemap یا اصلاح حساس بدون مجوز صریح مجاز نیست.

## بسته ۱ — سه fetch_failed
هر URL را جداگانه، با یک درخواست در هر نوبت و بدون retry خودکار، از Windows مالک بررسی کن. PowerShell:

```powershell
$urls = @("https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html","https://rajtm.ir/demos/chaapkhoneh/","https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/")
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\Desktop\task15-http" | Out-Null
foreach ($u in $urls) { $name = ([uri]$u).AbsolutePath.Trim("/") -replace "[^a-zA-Z0-9_-]","_"; ("requested=" + $u) | Out-File "$env:USERPROFILE\Desktop\task15-http\$name-summary.txt" -Encoding utf8; curl.exe -sS -L --max-redirs 10 --connect-timeout 10 --max-time 30 -D "$env:USERPROFILE\Desktop\task15-http\$name-headers.txt" -o "$env:USERPROFILE\Desktop\task15-http\$name-body.html" -w "http_code=%{http_code}\neffective_url=%{url_effective}\nredirects=%{num_redirects}\nremote_ip=%{remote_ip}\ntime_total=%{time_total}\nsize_download=%{size_download}\nssl_verify_result=%{ssl_verify_result}\n" "$u" | Out-File "$env:USERPROFILE\Desktop\task15-http\$name-summary.txt" -Append -Encoding utf8; Start-Sleep -Seconds 2 }
```
برای هر مورد summary، زنجیره header، خطای curl و در صورت دریافت HTML را نگه دار. status=0 یا خطای curl را 404 ننام. اگر نتیجه از سیستم مالک با نتیجه ابزار متفاوت بود، زمان، شبکه و تفاوت User-Agent/مسیر را ثبت کن. Q-003 اولویت اول است؛ وجود فایل مقاله در ZIP Blog Hub فقط وجود فایل محلی را ثابت می‌کند، نه پاسخ HTTP سایت.

## Sitemap و robots
```powershell
curl.exe -sS -L --max-time 30 -D sitemap-headers.txt -o sitemap.xml https://rajtm.ir/sitemap.xml
curl.exe -sS -L --max-time 30 -D robots-headers.txt -o robots.txt https://rajtm.ir/robots.txt
```
ثبت کن: status، final URL، Content-Type، sitemap index یا URL set، تعداد URL، robots Sitemap directives، Disallow/Allow و نمونه URLهای مهم غایب یا غیرقابل index. فقط read-only؛ هیچ تغییری در Production نده.

## بسته ۲ — canonical و H1
### پنج canonical نمونه‌ای
- /demos/dig-e-aval/ و /demos/dig-e-aval/menu.html
- /demos/khaneh-gard/
- /demos/khanehno/
- /demos/watch-gallary/
برای هر صفحه URL درخواست، status/final URL، مقدار دقیق canonical از raw HTML، مقصد و status مقصد، مالکیت/هم‌ارزی محتوا، indexation intent و تصمیم intentional / false-positive / valid-defect / unresolved را ثبت کن. مقصدهای example.com یا .example را به‌عنوان placeholder مشکوک اولویت بده؛ بدون تأیید هدف/مالکیت canonical را تغییر نده. ۷۳ مقصد rajindustrial.ir را خوشه‌ای بررسی کن، نه با bulk edit.

### سه مقاله دارای H1 چندگانه
- /blog/hazine-tarahi-site.html
- /blog/menu-online-ya-site-cafe.html
- /blog/sabt-kasbokar-google-map-neshan-balad.html
raw HTML و DOM رندرشده را مقایسه کن؛ تعداد H1، متن هر H1، منبع احتمالی تکرار (قالب/محتوا/اسکریپت) و ظاهر صفحه را ثبت کن. H1 چندگانه به‌تنهایی اثبات جریمه رتبه نیست.

## بسته ۳ — صفحات مهم راژ
Home، Services، Work، Blog Hub، Q-001/Q-002/Q-003 و شش نمونه‌کار ممتاز: title/description یکتا، canonical/robots، H1 و heading hierarchy، لینک داخلی قابل خزش، Schema متناسب، image alt، HTML اولیه، موبایل و performance. نام/URL شش نمونه‌کار باید از backlog یا مالک تأیید شود؛ این سند URL آن‌ها را حدس نمی‌زند.

## دروازه هر اصلاح محلی
هیچ Patchی تا وقتی defect با شاهد تأیید نشده نساز. برای هر اصلاح: (۱) فایل دقیق و نسخه Known-good؛ (۲) کپی محلی/ایزوله جدا از Production؛ (۳) Diff کوچک؛ (۴) تست قبل و بعد با ورودی یکسان، لینک‌ها، status، canonical، HTML و ظاهر؛ (۵) rollback دقیق فایل‌به‌فایل و smoke test بعد از rollback؛ (۶) بسته Review برای آرشیا. استقرار فقط با مجوز صریح #13.
شرط توقف: لینک شکسته، پاسخ غیرمنتظره، canonical نامعتبر، فایل/نسخه سالم نامعلوم، یا ریسک امنیتی/دسترسی نامشخص. تغییر را متوقف و مورد را unresolved ثبت کن.

## وضعیت‌های رجیستر
- UNVERIFIED: فقط گزارش ابزار موجود است.
- VALIDATED: مشاهده مستقل و شاهد ذخیره شده است.
- INTENTIONAL: رفتار مطابق تصمیم/هدف مالک است.
- FALSE_POSITIVE: ابزار اشتباه تشخیص داده و دلیل مستند است.
- VALID_DEFECT: نقص واقعی با شاهد تأیید شده است.
- FIXED_LOCAL: اصلاح فقط روی نسخه محلی انجام و تست شده است.
- READY_FOR_REVIEW: Diff و تست و rollback کامل است.
- BLOCKED: مانع مشخص همراه با اقدام بعد ثبت شده است.

## وضعیت به‌روزشده پس از اعتبارسنجی دستی — ۲ دسامبر ۲۰۲۶
- هر ۸ مورد fetch_failed توسط کاربر در مرورگر باز و Hard Refresh شده‌اند؛ همگی قابل مشاهده بوده‌اند. علت خطای crawler هنوز نامشخص است و HTTP مستقل بررسی نشده است.
- robots.txt و sitemap.xml در مرورگر باز و خوانا بوده‌اند؛ محتوای آن‌ها هنوز از نظر directiveها و پوشش URL تحلیل نشده است.
- canonical خام هر پنج صفحه با Ctrl+U استخراج و در VALIDATION_LOG و FINDINGS_REGISTER ثبت شده است. هر پنج مقصد از دامنه/فضای رزروشده نمونه‌ای (.example یا example.com) هستند.
- محتوای هر پنج صفحه نیز توسط کاربر با صفحه مورد انتظار تطبیق داده شده است.
- وضعیت canonicalها: شواهد placeholder معتبر است؛ اما تصمیم نهایی اصلاح به تأیید مالک درباره indexation intent و مقصد canonical صحیح وابسته است. هنوز هیچ Patch محلی یا Production ساخته/اعمال نشده است.
- قدم بعدی: پس از تعیین سیاست ایندکس این پنج demo، در صورت تأیید indexable بودن، Patch کوچک self-canonical را فقط روی نسخه محلی/ایزوله آماده کن؛ Diff، تست قبل/بعد، rollback و smoke test را ثبت و برای Review ارائه بده. استقرار روی Production فقط پس از مجوز صریح مدیریت/#13.
- HTTP مستقل سه مورد status=0، تحلیل کامل sitemap/robots، بررسی H1 و صفحات کلیدی و Diff/rollback همچنان باز هستند.

## وضعیت جدید — گزارش اصلاح محلی canonicalها (۲ دسامبر ۲۰۲۶)
- کاربر گزارش کرده هر پنج canonical نمونه‌ای در نسخه لوکال به self-canonical همان URL در دامنه rajtm.ir تغییر داده شده و هر پنج صفحه در لوکال با موفقیت تست شده‌اند.
- این وضعیت در رجیستر با FIXED_LOCAL ثبت شده است؛ گزارش فعلی از نوع user-reported است. مسیر دقیق پنج فایل، Diff، روش/خروجی قابل تکرار تست و rollback هنوز در بسته شواهد ضمیمه نشده‌اند؛ بنابراین READY_FOR_REVIEW هنوز احراز نشده است.
- هیچ فایل یا تنظیمی روی Production تغییر نکرده است. طبق تصمیم جاری #13، آماده‌بودن کاربر برای انتشار به‌تنهایی جایگزین مجوز صریح و محدوده‌دار استقرار نیست؛ در کامنت‌های بررسی‌شده #13 مجوز استقرار این اصلاحات صادر نشده است.

## کارهای باقی‌مانده Task 15 پس از اصلاح محلی canonicalها
1. **تکمیل بسته Review همین پنج canonical:** ثبت مسیر دقیق فایل‌ها، Diff پنج‌تایی، خروجی تست قبل/بعد با URL و canonical نهایی هر صفحه، کنترل status/redirect و ظاهر/لینک‌ها، و دستور rollback فایل‌به‌فایل به‌همراه تست rollback. تا تکمیل این موارد، بسته READY_FOR_REVIEW نیست.
2. **سه URL status=0 مورد تأکید آخرین دستور آرشیا (مجزا از هشت URLی که کاربر در مرورگر باز کرده):**
   - https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html (Q-003؛ اولویت اول)
   - https://rajtm.ir/demos/chaapkhoneh/
   - https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/
   باید با curl/browser به‌صورت read-only، هر URL جداگانه، status واقعی، redirect chain، final URL، خطای دریافت و HTML در صورت دریافت ثبت شود. بازشدن هشت URL دیگر در مرورگر، این سه مورد را پوشش نمی‌دهد.
3. **Sitemap و robots:** صرف بازشدن فایل‌ها تأیید شده؛ هنوز status/final URL/Content-Type، تعداد و پوشش URLهای sitemap، Sitemap directiveها، Allow/Disallow و حضور/غیبت URLهای مهم تحلیل نشده است.
4. **سه مقاله با H1 تکراری:** raw HTML و DOM رندرشده، متن/تعداد H1، منبع تکرار و ظاهر قبل/بعد بررسی شود:
   - /blog/hazine-tarahi-site.html
   - /blog/menu-online-ya-site-cafe.html
   - /blog/sabt-kasbokar-google-map-neshan-balad.html
5. **صفحات اصلی و اولویت‌دار:** Home، Services، Work، Blog Hub، Q-001/Q-002/Q-003 و شش نمونه‌کار ممتاز؛ title/description، canonical/robots، heading، لینک داخلی، Schema، alt، HTML اولیه، موبایل و performance. شش نمونه‌کار باید از backlog/مالک مشخص شوند و URL حدس زده نشود.
6. **باقی یافته‌های رجیستر:** خوشه‌بندی و تعیین intent برای ۲۶ canonical داخلی، ۷۳ مقصد rajindustrial.ir، یک zarnegar.gallery و یک demos.rajtm.ir؛ بررسی جداگانه ۶ redirect، ۶ canonical_missing، ۵ noindex، ۴ H1 missing و H1های multiple باقی‌مانده (از جمله Ivan). هیچ bulk edit انجام نشود.
7. **جمع‌بندی و مقایسه:** تطبیق موارد معتبر با backlog و موارد مشترک #10/#16؛ ثبت false-positive/intentional/unresolved با شاهد. ممیزی مقایسه‌ای پس از مجوز استقرار و با تنظیمات همسان انجام شود؛ رتبه یا ایندکس تضمین نشود.

**دروازه Production:** هیچ تغییری روی هاست واقعی، sitemap/robots یا درخواست index تا دریافت مجوز صریح، محدوده فایل/URL و پنجره تغییر طبق #13 مجاز نیست. در این نوبت هیچ کامنتی در Issue یا PR ایجاد نشده است.
