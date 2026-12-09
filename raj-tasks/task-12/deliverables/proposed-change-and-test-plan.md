# پیشنهاد اصلاح محدود و برنامه تست — Task 12

**مرجع تصمیم:** [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**وضعیت:** هیچ Patch سایت برای اجرا پیشنهاد نمی‌شود؛ ایراد قابل اثباتی که اصلاح آن موجه باشد فعلاً شناسایی نشده است.

## 1. نتیجه بررسی صفحات زنده

خروجی PowerShell کاربر در 2026-11-29 برای Work، Blog Hub و Q-001 نشان می‌دهد:
- هر سه HTTP 200 و بدون redirect بوده‌اند.
- هر سه دقیقاً یک canonical self-referential دارند.
- هدرها و checksumها در [live-http-capture.md](../evidence/live-http-capture.md) ثبت شده‌اند.

بنابراین پیشنهاد قبلی اصلاح canonical صریحاً پس گرفته می‌شود. اعمال آن بدون وجود ایراد، تغییر غیرضروری و پرریسک است.

## 2. یافته بک‌آپ Blog Hub — هنوز Patch نیست

در ZIP زیرمجموعه بک‌آپ:
- `.htaccess` حاوی قانون rewrite از `blog.html` به `blog.php` است؛ فعال‌بودن آن در Production مستقلاً اثبات نشده.
- `blog.php` به `blogmaker/posts.json` وابسته است.
- `blogmaker/posts.json` در ZIP زیرمجموعه وجود ندارد.
- `blog.html` استاتیک بک‌آپ با HTML زنده متفاوت است؛ HTML زنده یک canonical دارد، درحالی‌که نسخه استاتیک بک‌آپ دو canonical دارد.

این تفاوت‌ها نقص قطعی Production نیستند. تا زمان بررسی فایل‌های runtime کامل، انتخاب هر فایل برای اصلاح یا تولید Diff واقعی توجیه ندارد.

## 3. Diff و مسیر فایل

**Diff اجرایی ارائه نمی‌شود.** نمونه Diff canonical قبلی حذف شده، چون با وضعیت واقعی HTML زنده سازگار نیست. مسیرهای فایل‌های بک‌آپ که مشاهده شده‌اند:
- `task12-backup-subset/.htaccess`
- `task12-backup-subset/blog.php`
- `task12-backup-subset/blog.html`
- وابستگی غایب: `task12-backup-subset/blogmaker/posts.json`

این مسیرها مسیرهای داخل ZIP زیرمجموعه‌اند، نه مسیر تأییدشده روی هاست Production.

## 4. Known-good و rollback

- برای `work.html` و `blog/business-growth-barriers.html` نسخه ZIP با HTML زنده byte-identical است؛ این فقط تطابق محتوای همان دو فایل را ثابت می‌کند.
- برای Blog Hub نسخه Known-good کامل/قابل‌بازتولید تعیین نشده است.
- رویه rollback در [backup-and-rollback.md](backup-and-rollback.md) ثبت شده؛ rollback واقعی اجرا یا آزموده نشده است.
- هیچ فایل Production تغییر نکرده است.

## 5. تست‌ها و محدودیت محیط

راژ Preview/Staging جداگانه ندارد؛ سه URL هدف همگی Production هستند.

| تست | نتیجه |
|---|---|
| Baseline HTTP/redirect/canonical سه صفحه | انجام شد؛ خروجی PowerShell کاربر |
| مقایسه byte-level Work و Q-001 با ZIP | انجام شد؛ identical |
| مقایسه Blog Hub با ZIP | انجام شد؛ متفاوت |
| اجرای Patch در Preview | غیرقابل اجرا؛ Preview وجود ندارد |
| تست بعد از Patch | انجام نشده؛ Patch معتبری انتخاب نشده |
| restore/rollback آزمایشی | انجام نشده |
| تست Production پس از تغییر | انجام نشده؛ تغییری مجاز/اعمال نشده |

## 6. دروازه تصمیم #13

آرشیا باید یکی از این تصمیم‌ها را در #13 ثبت کند:
1. پذیرش بسته baseline و backup review بدون Patch، با توجه به نبود Preview و نبود ایراد اثبات‌شده؛ یا
2. تعیین اصلاح مشخص و تأیید صریح تغییر Production، همراه با فایل‌های مجاز، زمان نگهداری، Known-good و معیار rollback.

تا ثبت تصمیم، هیچ تغییر Production انجام نمی‌شود. معیارهای توقف #13 (لینک شکسته، پاسخ غیرمنتظره، canonical نادرست) برای هر تست مجاز لازم‌الاجرا هستند.