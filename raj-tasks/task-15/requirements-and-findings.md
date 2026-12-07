# نیازمندی‌ها و یافته‌ها — Task 15

**تاریخ:** 2026-11-30  
**Issue:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**زیرساخت:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**تصمیم مدیریت:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**گزارش اصلی:** [RAJ-Intelligence7.0-report.json](https://github.com/iemawant/development/blob/main/raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json)

## خلاصه گزارش واقعی

| شاخص | مقدار |
|---|---:|
| زمان ثبت گزارش | 2026-11-29 10:26:32 UTC |
| mode | resume |
| scope | technical-findings |
| URLهای کشف‌شده | 189 |
| سقف هر اجرا | 500 |
| تعداد request | 202 |
| snapshot records | 189 |
| HTTP 200 | 180 |
| HTTP 301 | 6 |
| status=0 | 3 |
| metadata و internal-link evidence کامل | 176 |
| findings | 134 |
| اولویت high / medium / review | 3 / 4 / 127 |

**تطبیق نسخه:** نام فایل و اعلام کاربر نسخه 7.0 را مشخص می‌کند، ولی `tool_version` داخل JSON برابر `raj-local/0.9` است. نسخهٔ برنامه و نسخهٔ داخلی موتور گزارش دو مقدار جدا هستند تا وقتی مدرک بیشتری ارائه شود.

## دسته‌بندی یافته‌های ابزار

| نوع | تعداد | تفسیر اولیه |
|---|---:|---|
| fetch_failed | 3 | دریافت ناموفق؛ نیازمند تکرار کنترل‌شده |
| h1_missing | 4 | نبود H1 در HTML دریافتی |
| h1_multiple | 4 | بیش از یک H1 یا تشخیص چند عنوان |
| redirected | 6 | پاسخ 301؛ مقصد باید از نظر intent بررسی شود |
| canonicalised | 106 | canonical به URL دیگر؛ به‌خودی‌خود خطا نیست |
| canonical_missing | 6 | canonical یافت نشده؛ نیازمند بررسی نوع صفحه |
| noindex | 5 | دستور noindex مشاهده شده؛ باید intentional بودن مشخص شود |
| **مجموع** | **134** | یافته‌های ابزار، نه ایرادهای قطعی |

## موارد با اولویت بررسی

### 1. دریافت ناموفق — 3 مورد (priority=high)
- `https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html`
- `https://rajtm.ir/demos/chaapkhoneh/`
- `https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/`

در JSON برای هر سه «پاسخی دریافت نشد» ثبت شده است. این evidence به‌تنهایی status=404 یا Down بودن صفحه را اثبات نمی‌کند.

### 2. noindex — 5 مورد
- `/demos/khaneh-gard/`
- `/demos/tala-javaher/about.html`
- `/demos/tala-javaher/contact.html`
- `/demos/tala-javaher/gems.html`
- `/demos/tala-javaher/shop.html`

باید روشن شود این Demoها باید در موتور جست‌وجو index شوند یا عمداً noindex هستند.

### 3. H1
چهار URL بدون H1:
- `/demos/cherie/`
- `/demos/classic/`
- `/demos/khaneh-gard/`
- `/demos/mahrokh/`

چهار URL با H1 چندگانه:
- `/blog/hazine-tarahi-site.html`
- `/blog/menu-online-ya-site-cafe.html`
- `/blog/sabt-kasbokar-google-map-neshan-balad.html`
- `/demos/ivan/`

این موارد باید با HTML و ساختار بصری واقعی تطبیق داده شوند.

### 4. Canonical
106 مورد canonicalised گزارش شده‌اند؛ 80 مورد مقصدی خارج از `rajtm.ir` دارند. بخش قابل توجهی از این 80 مورد به `rajindustrial.ir` اشاره می‌کند و ممکن است انتقال عمدی محتوای سایت Demo به سایت مستقل باشد. مواردی با مقصدهای نمونه‌ای مثل `example.com` و `digeaval.example` باید جداگانه بررسی شوند؛ بدون بررسی مالکیت/هدف صفحه، اصلاح خودکار ممنوع است.

شش canonical_missing در:
- `/demos/cherie/`
- `/demos/classic/`
- `/demos/lumea/about.html`
- `/demos/lumea/contact.html`
- `/demos/lumea/products.html`
- `/demos/mahrokh/`

### 5. Redirect
شش مورد 301 گزارش شده‌اند. یک مورد مهم `/demos` به `/work.html` است؛ پنج مورد دیگر از `index.html` به مسیر اسلش‌دار منتقل می‌شوند. باید با ساختار URL مورد انتظار و لینک‌های داخلی مقایسه شوند.

## وابستگی‌ها و شواهد
| مورد | وضعیت | شاهد/توضیح |
|---|---|---|
| گزارش RAJ Intelligence 7.0 | موجود و خوانده‌شده | JSON اصلی در مسیر بالا؛ SHA: `10bd7f07387a00f58ca396a760272608390b9c1d` |
| baseline سه URL در Task 12 | موجود، قابل reuse | [Task 12 live HTTP capture](https://github.com/iemawant/development/blob/task-12-infrastructure-baseline/raj-tasks/task-12/evidence/live-http-capture.md) |
| تصمیم #13 | ثبت‌شده | پذیرش مرحله‌ای baseline و backup review؛ بدون مجوز Production |
| ZIP اختصاصی Blog Hub | موجود و استخراج تحلیلی‌شده | [blog-hub.zip](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip)، 21 ورودی؛ شامل posts.json و 11 مقاله |
| crawl مستقل مجدد | NOT RUN | گزارش JSON کاربر مبنای تحلیل این نوبت است؛ crawl جدیدی اجرا نشده |
| checksum فایل اجرایی | نامشخص | در JSON موجود نیست |
| Preview/Staging | ندارد | فقط Production در دسترس تیم است |
| Production change approval | صادر نشده | طبق #13 هر تغییر نیازمند مجوز صریح است |

## قواعد اعتبارسنجی و ایمنی
- هر finding باید با URL، شاهد خام، زمان و رفتار مورد انتظار صفحه تطبیق داده شود.
- false positiveها با دلیل حذف یا به حالت نیازمند بررسی منتقل شوند.
- canonical خارجی لزوماً ایراد نیست؛ ممکن است URL مقصد، مرجع صحیح صفحه باشد.
- noindex باید با هدف ایندکس‌پذیری صفحه مقایسه شود.
- status=0 یا fetch_failed را بدون HTTP response مستقل، 404 تلقی نکن.
- هیچ تست اجرا‌نشده PASS نمی‌شود.
- هر اصلاح فقط در محیط ایزوله با Diff، Known-good، backup، تست قبل/بعد و rollback انجام شود؛ Production بدون مجوز صریح ممنوع است.

## معیارهای پذیرش
- [x] دریافت و parse گزارش JSON موجود و ثبت شمارش‌ها.
- [x] ثبت مراجع و شناسه فایل گزارش.
- [ ] اعتبارسنجی دستی/مستقل یافته‌های high.
- [ ] تصمیم‌گیری درباره canonical/noindexهای مشکوک با مالک محتوا.
- [ ] تطبیق یافته‌های معتبر با backlog و حذف موارد تکراری.
- [x] استخراج تحلیلی ZIP Blog Hub و parse کردن 11 رکورد posts.json در Task 12.
- [ ] اجرای PHP و بررسی runtime محلی Blog Hub در Task 12.
- [ ] در صورت نیاز، ممیزی مجدد با تنظیمات قابل مقایسه و گزارش قبل/بعد.



## وضعیت و نیازمندی اجرایی جدید — 2026-12-02

آخرین کامنت آرشیا برنامه چهار ساعته را مشخص کرده است: (۱) سه fetch_failed + sitemap/robots، (۲) پنج canonical نمونه‌ای + سه مقاله H1 تکراری، (۳) صفحات Home/Services/Work/Blog Hub و Q-001/002/003 و شش نمونه‌کار ممتاز، (۴) گزارش شواهد و بسته اصلاح محلی. جزئیات و فرمان‌های read-only در [AUDIT_WORKPLAN_2026-12-02.md](AUDIT_WORKPLAN_2026-12-02.md) است.

### ارتباط با شواهد تازه Task 12
- تست‌های XAMPP و Blog Hub، PHP 8.2.12/lint، canonical خام دو صفحه و رفتار JS-off طبق گزارش مالک در #12 ثبت شده‌اند.
- بازیابی بک‌آپ روی هاست اصلی طبق گزارش مالک انجام و سلامت آن توسط پشتیبانی Netafraz تأیید شده است.
- این شواهد برای Blog Hub و recovery context مفیدند؛ اما پاسخ HTTP جاری سه URL status=0، sitemap/robots coverage، canonicalهای دمو یا H1 صفحات را اثبات نمی‌کنند. هیچ مجوز استقرار از #12 حاصل نمی‌شود.

### رجیستر اجرایی
[FINDINGS_REGISTER.csv](FINDINGS_REGISTER.csv) شامل ۱۳۴ ردیف استخراج‌شده از JSON خام است. وضعیت اولیه همه ردیف‌ها UNVERIFIED است. این رجیستر طبقه‌بندی نهایی یا تأیید ایراد نیست.


## وضعیت اجرایی و پذیرش — به‌روزرسانی 2026-12-07

- RI7-001 تا RI7-003 در Capture مورخ 2026-12-03 با HTTP 200 و صفر Redirect مشاهده شدند؛ علت خطای تاریخی RAJ Intelligence نامشخص است. وضعیت فعلی ثبت‌شده، عدم بازتولید در Capture بعدی است، نه رفع قطعی علت crawler.
- H1 صفحه Classic طبق آخرین گزارش Issue با تست Live مالک به یک H1 قابل مشاهده اصلاح شده است؛ تکرار آن در برنامه اصلاح لازم نیست.
- ممیزی Ivan و اصلاح H1 سه مقاله Blog Hub در گزارش‌های 2026-12-05 ثبت شده‌اند.
- ساختار FINDINGS_REGISTER.csv اصلاح و اعتبارسنجی شد: 143 ردیف با 16 ستون ثابت.
- اسکریپت read-only برای Home، Services، Work، Blog Hub، Q-001، Q-003، URLهای Sitemap، Robots و لینک‌های داخلی آماده است؛ اجرای آن روی Windows مالک هنوز انجام نشده است.
- Q-002 و شش نمونه‌کار ممتاز از شواهد فعلی قابل شناسایی قطعی نبودند؛ تا دریافت inventory واقعی Sitemap/Work یا مرجع backlog، URL حدس زده نمی‌شود.
- چهار صفحه Tala Javaher همچنان نیازمند تصمیم مالک درباره indexability هستند؛ حذف یا تغییر noindex بدون این تصمیم انجام نمی‌شود.
- دسترسی مستقیم ابزار وب به rajtm.ir در بررسی 2026-12-07 ممکن نبود؛ هیچ HTTP result جدیدی برای امروز ادعا نمی‌شود.
