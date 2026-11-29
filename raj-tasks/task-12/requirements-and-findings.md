# نیازمندی‌ها و یافته‌ها — Task 12

**تاریخ:** 2026-11-29  
**Issue اجرا:** [#12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**مراجع:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) · [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)

## 1. دامنه و مراجع

- ثبت خط پایه HTTP، redirect، canonical و headers برای Work، Blog Hub و Q-001.
- مستندسازی بک‌آپ و rollback.
- ارائه اصلاح محدود فقط در صورت اثبات ایراد، با مسیر دقیق فایل، Diff، Known-good و تست.
- #15 مرجع ممیزی مادر است؛ این Task اسکن گسترده را تکرار نمی‌کند.
- #13 مرجع تصمیم، معیار پذیرش و مجوز هر تغییر Production است.

## 2. یافته‌های HTTP زنده

خروجی PowerShell کاربر در 2026-11-29 ثبت کرده است:
- Work، Blog Hub و Q-001 هر سه HTTP 200 بوده‌اند.
- هر سه redirect count صفر و final URL برابر URL درخواست‌شده داشته‌اند.
- هر HTML دقیقاً یک canonical self-referential داشته است.
- هدرها و SHA-256 در [شاهد اجرای زنده](evidence/live-http-capture.md) آمده‌اند.

این داده snapshot همان زمان است و به معنی ممیزی کامل سایت نیست.

## 3. بررسی بک‌آپ

- بک‌آپ کامل 28 نوامبر در `iemawant/raj-asset` از طریق Git LFS نگهداری می‌شود؛ اندازه metadata برابر 175,581,551 بایت است. کانکتور فقط pointer را برگرداند؛ محتوای آرشیو کامل استخراج نشده است.
- ZIP زیرمجموعه کاربر: 33,204,322 بایت، 113 ورودی، SHA-256 برابر `eecb3aa742f78627cef271a6593eaa9a0b993798af528c596fc8597dab573a3e`.
- `work.html` و `blog/business-growth-barriers.html` با HTML زنده byte-identical هستند.
- Blog Hub بک‌آپ متفاوت است. `.htaccess` داخل ZIP قانون rewrite به `blog.php` دارد؛ فعال‌بودن آن در Production مستقلاً تأیید نشده.
- `blog.php` به `blogmaker/posts.json` وابسته است، اما این فایل در ZIP زیرمجموعه نیست.
- `blog.html` استاتیک بک‌آپ دو canonical دارد و به JS pagination غایب ارجاع می‌دهد؛ HTML زنده یک canonical دارد و آن JS را ارجاع نمی‌دهد.
- این تفاوت‌ها به‌تنهایی خرابی Production را ثابت نمی‌کنند؛ زیرمجموعه بک‌آپ برای بازتولید کامل Blog Hub کافی نیست.

## 4. وضعیت محیط تست

کاربر تأیید کرده راژ فقط سایت اصلی را دارد و Preview/Staging جداگانه ندارد. بنابراین:
- سه URL مورد بررسی، صفحات Production هستند، نه Preview.
- تست قبل/بعدِ Patch در Preview قابل انجام نیست.
- هیچ تغییری روی Production یا restore آزمایشی انجام نشده است.
- هر تست تغییر روی Production نیازمند تصمیم و مجوز صریح در #13 است.

## 5. ارزیابی اصلاح محدود

کاندید قبلی اصلاح canonical پس گرفته شد؛ زیرا هر سه HTML زنده دقیقاً یک canonical صحیح دارند. با شواهد فعلی ایراد دیگری که Patch آن قابل دفاع باشد اثبات نشده است.

مسیرهای `.htaccess`، `blog.php` و `blog.html` فقط در ZIP زیرمجموعه شناسایی شده‌اند و مسیر فایل روی هاست Production نیستند. وابستگی مفقود `blogmaker/posts.json` باید از بک‌آپ کامل بازیابی و همراه سایر فایل‌های runtime بررسی شود؛ تا آن زمان Diff واقعی یا تغییر در Blog Hub پیشنهاد نمی‌شود.

## 6. شروط توقف

- لینک اصلی شکسته یا مقصد نادرست
- status غیرمنتظره یا redirect غیرمنتظره
- canonical مفقود، تکراری یا اشتباه
- نبود Known-good قابل اتکا
- نامشخص بودن دامنه اثر یا مجوز

## 7. وضعیت تحویل و تصمیم لازم

خط پایه سه صفحه و بررسی زیرمجموعه بک‌آپ مستند شده‌اند. اما Patch و تست before/after در محیط Preview به دلیل نبود Preview و نبود ایراد اثبات‌شده قابل تکمیل نیست.

آرشیا باید در #13 مشخص کند:
1. آیا بسته baseline/backup review بدون Patch را به‌عنوان تحویل این مرحله می‌پذیرد؛ یا
2. اصلاح مشخصی را تعیین و مجوز صریح تغییر Production، فایل‌های مجاز، پنجره زمانی و Known-good را صادر می‌کند.