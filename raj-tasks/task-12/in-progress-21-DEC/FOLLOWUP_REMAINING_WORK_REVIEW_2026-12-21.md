# Task 12 — بررسی تکمیلی موارد قابل انجام از راه دور
تاریخ: 2026-12-21
دامنه: فقط بررسی اسناد و Inventory ثبت‌شده در GitHub؛ بدون دسترسی به XAMPP محلی، بدون اجرای تست روی Production و بدون تغییر کد سایت.

## 1. خلاصه نتیجه

در این نوبت، اسناد قبلی Task 12، Issueهای #12 و #13، بسته شواهد 2026-12-21، Inventory کامل Source، فهرست Excluded و بررسی ایستای ZIP اختصاصی Blog Hub بازبینی شدند.

نتایج جدید:
- هفت فایل Excluded را می‌توان از نظر مسیر و دامنه، خارج از Runtime شناخته‌شده Blog Hub دسته‌بندی کرد؛ هیچ‌کدام در مسیرهای Blog Hub، مقاله‌ها، دارایی‌های وبلاگ یا پنل مدیریت قرار ندارند. این نتیجه فقط طبقه‌بندی مسیر است، نه اثبات عدم وابستگی از طریق اجرای برنامه.
- از روی Inventory می‌توان یک Runtime Manifest کاندید و قابل بازبینی تهیه کرد. اما فهرست دقیق dependencyها هنوز تأیید نهایی نیست؛ چون محتوای فایل‌های جاری XAMPP در دسترس این نشست نیست و Inventory صرفاً نام/اندازه فایل‌ها را ارائه می‌کند.
- Canonical تکراری در پاسخ خام Restore Copy قبلاً ثبت شده، اما فایل فعلی Source یعنی `blog.html` در دسترس این نشست برای بررسی بایت‌به‌بایت نیست. بنابراین نه می‌توان وجود مشکل در Source را تأیید کرد و نه Diff اصلاحی معتبر ساخت.
- هیچ‌یک از موارد Source Capture، آزمون امنیتی runtime، بررسی واقعی Apache/.htaccess، Screenshot صفحه دوم و اندازه‌گیری overflow از راه دور قابل تکمیل نیستند.

## 2. بررسی هفت فایل Excluded

| مسیر | طبقه‌بندی بر اساس مسیر | ارتباط شناخته‌شده با Blog Hub | نتیجه |
|---|---|---|---|
| `arshia/database/schema.sql` | Schema دیتابیس بخش Arshia | در هیچ‌یک از مسیرهای شناخته‌شده Blog Hub قرار ندارد | خارج از Runtime شناخته‌شده؛ محتوا بررسی نشده |
| `raj-chatbot/.htaccess.bak` | نسخه پشتیبان تنظیمات chatbot | مسیر مربوط به chatbot است | خارج از Runtime شناخته‌شده |
| `raj-chatbot/logs/.htaccess` | کنترل دسترسی پوشه لاگ chatbot | مسیر مربوط به logs/chatbot است | خارج از Runtime شناخته‌شده |
| `raj-chatbot/logs/chatbot-2026-10-06.log` | لاگ اجرایی chatbot | لاگ عملیاتی chatbot است | خارج از Runtime شناخته‌شده؛ به‌دلیل احتمال داده خصوصی نباید در بسته عمومی قرار گیرد |
| `raj-chatbot/logs/rl-02e499dc8e942946a035d797c3594017e8354b9f.json` | داده JSON مربوط به rate-limit در chatbot | مسیر مربوط به chatbot است | خارج از Runtime شناخته‌شده؛ محتوای آن نباید بدون ضرورت منتشر شود |
| `raj-chatbot/logs/rl-5db342bae7a8b5ef1ebd7ebfece7d281c22ae98b.json` | داده JSON مربوط به rate-limit در chatbot | مسیر مربوط به chatbot است | خارج از Runtime شناخته‌شده؛ محتوای آن نباید بدون ضرورت منتشر شود |
| `raj-lead-tracker/api.zip` | آرشیو API ابزار Lead Tracker | مسیر مربوط به Lead Tracker است | خارج از Runtime شناخته‌شده |

**نتیجه محدود:** برای محدوده Task 12 که Blog Hub، مقاله‌ها و پنل مدیریت آن است، هیچ‌یک از هفت مسیر بالا در Runtime Manifest کاندید قرار نمی‌گیرد. بنابراین Excluded بودن آن‌ها به‌تنهایی مانع Restore کپی Blog Hub نیست. بااین‌حال، این نتیجه مجوز حذف فایل‌ها از Source یا ادعای Restore کامل کل سایت نیست؛ اگر دامنه Restore از Blog Hub به کل پروژه گسترش یابد، باید هر مسیر جداگانه بررسی شود.

## 3. Runtime Manifest کاندید

Inventory مورخ 2026-12-21 مسیرهای زیر را ثبت کرده است. فهرست تفصیلی کاندید در فایل همراه `BLOG_HUB_RUNTIME_MANIFEST_CANDIDATE_2026-12-21.csv` آمده است.

گروه‌های شناسایی‌شده:
1. Entry points: `blog.html` و `blog.php`.
2. داده و مدیریت: `blogmaker/posts.json`، `blogmaker/index.php`، `blogmaker/save-post.php`، `blogmaker/delete-post.php` و `blogmaker/.htaccess`.
3. محتوا: 11 فایل HTML در `blog/`.
4. Front-end: `assets/css/style.css`، `assets/css/raj-contact-dock.css`، `assets/js/blog-pagination.js`، `assets/js/main.js`، `assets/js/raj-contact-dock.js` و فونت ثبت‌شده در Inventory.
5. تصاویر: فایل‌های ثبت‌شده در `assets/img/blog-pic/` و نشان سایت `assets/img/raj-mark.png` که در بررسی ZIP قبلی به‌عنوان وابستگی معرفی شده است.
6. Web-server configuration: فایل `.htaccess` در ریشه و `blogmaker/.htaccess`. فایل والد باید محلی و بدون انتشار credential بررسی شود؛ Inventory به‌تنهایی محتوای آن را نشان نمی‌دهد.

### محدودیت مهم Manifest

این Manifest **کاندید** است، نه فهرست نهایی اثبات‌شده. برای PASS شدن T12-08 باید:
- ارجاع‌های واقعی HTML/PHP/CSS/JS به فایل‌ها از روی Source جاری بررسی شوند؛
- مسیرهای تصویر و فونت با درخواست‌های Network یا تحلیل dependency تأیید شوند؛
- وضعیت فایل‌های گمشده/قدیمی/backup از Runtime جدا شود؛
- تنظیمات Apache والد و Basic Auth به‌صورت امن بررسی شود؛
- hash مجموعه نهایی و نسخه PHP/Apache ثبت شوند.

از آنجا که مخزن فعلی شامل Inventory و آرشیو ZIP است، نه درخت کامل جاری XAMPP، این مرحله را نمی‌توان صرفاً از روی نام فایل‌ها PASS اعلام کرد.

## 4. Canonical تکراری — بازبینی وضعیت

شواهد موجود:
- Raw response مربوط به Restore Copy برای `blog.html` دو تگ canonical هم‌مقصد ثبت کرده است.
- Raw response مربوط به `blog.php` یک canonical ثبت کرده است.
- گزارش baseline مورخ 2026-11-29 و بررسی محلی مورخ 2026-12-02 قبلاً یک canonical برای Blog Hub گزارش کرده‌اند.
- Inventory فعلی، اندازه فایل `blog.html` را 12,018 بایت ثبت می‌کند؛ پاسخ Restore Copy برابر 12,023 بایت گزارش شده است. این اختلاف اندازه، به‌تنهایی علت یا تغییر محتوایی را اثبات نمی‌کند.

نتیجه: یک discrepancy واقعی بین شواهد تاریخی و Restore Copy وجود دارد، اما وجود دو canonical در فایل Source فعلی تأیید نشده است. فایل Source فعلی باید در XAMPP باز شود و تعداد canonical با جست‌وجوی مستقیم در فایل و Raw Response مرورگر مقایسه شود. تا آن زمان:
- Patch ساخته یا اعمال نمی‌شود؛
- هیچ تغییر Production انجام نمی‌شود؛
- T12-04/T12-16 در بخش canonical باز می‌ماند.

## 5. ماتریس مواردی که در این نوبت بررسی شدند

| مورد | نتیجه این نوبت | وضعیت قابل ثبت |
|---|---|---|
| طبقه‌بندی 7 Excluded | هر 7 مسیر از نظر نام و ساختار خارج از Blog Hub هستند | DONE — محدود به طبقه‌بندی مسیر؛ بدون تحلیل محتوای فایل |
| Runtime Manifest | گروه‌های اصلی و فهرست کاندید استخراج شد | PARTIAL — dependency واقعی و Source جاری تأیید نشده |
| Canonical در Source | فقط discrepancy شواهد قبلی بازبینی شد | BLOCKED — Source جاری در دسترس نیست |
| Source HTTP capture | نیازمند XAMPP/localhost مالک | NOT RUN |
| Apache/Auth و ADM-01/02 | نیازمند محیط محلی disposable و تنظیمات Apache | BLOCKED / NOT RUN |
| CSRF و POST و failure mode حذف | نیازمند حساب تست، داده synthetic و اجرای پنل | NOT RUN |
| Screenshot صفحه دوم و overflow | نیازمند مرورگر محلی مالک | NOT RUN |
| Review آرشیا و پذیرش #13 | خارج از اختیار این بررسی | PENDING |

## 6. مواردی که عمداً انجام نشدند

- هیچ درخواست یا تستی به endpointهای Production ارسال نشد.
- هیچ فایل سایت، پنل، JSON، تنظیم Apache یا .htaccess ویرایش نشد.
- هیچ فایل Excluded حذف یا بازیابی نشد.
- هیچ تست Auth/CSRF/POST یا failure-mode روی داده واقعی اجرا نشد.
- هیچ Patch یا Diff کد تولید نشد؛ زیرا نقص Source فعلی بازتولید نشده است.
- هیچ کامنتی در Issue #12 یا #13 ثبت نشد و هیچ وضعیت بردی تغییر نکرد.

## 7. اقدام‌های باقی‌مانده برای مالک/محیط محلی

1. اجرای Source Capture از سه URL در XAMPP با Runbook موجود و تحویل فایل‌های Header/Raw Response.
2. بازبینی Manifest کاندید در برابر ارجاع‌های واقعی Source و ثبت manifest نهایی همراه SHA-256.
3. بررسی فایل `blog.html` جاری و تعیین تکلیف canonical تکراری؛ فقط در صورت تأیید، آماده‌سازی Diff.
4. تکمیل ADM-01 تا ADM-06 روی کپی disposable، با حساب تست و داده ساختگی.
5. ثبت Screenshot صفحه دوم Pagination و اندازه‌گیری `scrollWidth` در برابر `clientWidth`.
6. ارسال بسته نهایی برای Review آرشیا در #13؛ بدون این Review، Task #12 بسته‌شده محسوب نمی‌شود.

## 8. مراجع

- [Evidence Review 2026-12-21](EVIDENCE_REVIEW_2026-12-21.md)
- [Status and Gap Analysis 2026-12-21](STATUS_AND_GAP_ANALYSIS_2026-12-21.md)
- [Local Capture Runbook 2026-12-21](LOCAL_CAPTURE_RUNBOOK_2026-12-21.md)
- [Blog Hub Archive Review 2026-11-30](https://github.com/iemawant/development/blob/task-12-infrastructure-baseline/raj-tasks/task-12/evidence/blog-hub-archive-review-2026-11-30.md)
- [Admin Security Test Plan 2026-12-02](https://github.com/iemawant/development/blob/task-12-infrastructure-baseline/raj-tasks/task-12/evidence/admin-security-test-plan-2026-12-02.md)
- [Evidence Package 2026-12-21](https://github.com/iemawant/development/tree/main/raj-tasks/task-12/in-progress-21-DEC/Task12-Evidence-Package-20261221-105810)
