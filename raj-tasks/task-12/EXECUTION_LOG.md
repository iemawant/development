# Execution Log — Task 12

## 2026-11-29 — بررسی مراجع و محدوده
- Issue #12، معیار پذیرش #13 و مأموریت مادر #15 بررسی شدند.
- طبق دستور آرشیا، #15 مرجع ممیزی گسترده است و در این Task اسکن تکراری اجرا نشد.
- مخزن `iemawant/development` و الگوی Taskهای قبلی بررسی شد؛ سورس اصلی سایت در این مخزن نیست.

## 2026-11-29 — ثبت خط پایه زنده
- کاربر URLهای قطعی را ارائه کرد:
  - Work: `https://rajtm.ir/work.html`
  - Blog Hub: `https://rajtm.ir/blog.html`
  - Q-001: `https://rajtm.ir/blog/business-growth-barriers.html`
- خروجی PowerShell کاربر: هر سه URL پاسخ HTTP 200، صفر redirect و final URL برابر URL درخواست‌شده داشتند.
- هر سه HTML دقیقاً یک canonical self-referential داشتند.
- headers و SHA-256 هر سه HTML در [live-http-capture.md](evidence/live-http-capture.md) ثبت شد.
- این یک snapshot محدود از سه صفحه است، نه crawl گسترده.

## 2026-11-29 — بررسی ZIP زیرمجموعه
- ZIP زیرمجموعه بک‌آپ کاربر: 33,204,322 بایت، 113 ورودی، SHA-256 برابر `eecb3aa742f78627cef271a6593eaa9a0b993798af528c596fc8597dab573a3e`.
- `work.html` و `blog/business-growth-barriers.html` با HTML زنده بایت‌به‌بایت یکسان‌اند.
- در ZIP زیرمجموعه، `blog.php` به `blogmaker/posts.json` وابسته بود، اما این فایل در همان ZIP وجود نداشت.
- این نتیجه فقط درباره ZIP زیرمجموعه است و نباید به آرشیو اختصاصی جدید تعمیم داده شود.

## 2026-11-29 — وضعیت محیط و تصمیم تغییر
- کاربر تأیید کرد راژ فقط سایت اصلی Production را دارد و Preview/Staging جداگانه ندارد.
- کاندید اصلاح canonical کنار گذاشته شد؛ چون هر سه HTML زنده دقیقاً یک canonical صحیح دارند.
- با شواهد آن زمان، ایراد دیگری که Patch محدود آن قابل دفاع باشد اثبات نشده بود.
- تست before/after در Preview و restore آزمایشی انجام نشد؛ هیچ تغییر یا restore در Production انجام نشده است.

## 2026-11-30 — Review آرشیا
- کامنت Review آرشیا در [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7270592716) خوانده شد.
- تصمیم مدیریت: baseline و بررسی محدود بک‌آپ بدون Patch فعلی پذیرفتنی است؛ این پذیرش مرحله‌ای است، نه تأیید کامل بک‌آپ/restore و نه مجوز Production.
- آرشیا خواست runtime واقعی Blog Hub و وابستگی‌های PHP/CSS/JS در محیط کاری ایزوله آماده شود.

## 2026-11-30 — بررسی ZIP اختصاصی جدید Blog Hub
- فایل [blog-hub.zip](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) از شاخه main دریافت شد؛ اندازه 111,782 بایت و Git blob SHA برابر `876fd843c13a4668f9dc3169dc88ba360e8e5a3d`.
- آرشیو 21 ورودی دارد: 18 فایل و 3 پوشه. فایل‌ها در محیط تحلیلی استخراج شدند؛ هیچ فایلی روی هاست اجرا یا مستقر نشد.
- آرشیو شامل `blog.php`، `blog.html`، `blogmaker/posts.json`، `index.php`، `save-post.php`، `delete-post.php`، فایل .htaccess مخصوص blogmaker و 11 مقاله HTML است.
- `posts.json` با موفقیت parse شد و 11 رکورد مقاله دارد؛ هر رکورد title، slug و URL متناظر با یک فایل HTML موجود در ZIP دارد.
- مقاله `why-smaller-competitors-get-more-customers.html` در ZIP موجود است؛ این URL در گزارش RAJ Intelligence 7.0 یک fetch_failed داشته است. وجود فایل محلی به‌تنهایی دسترسی زنده را ثابت نمی‌کند.
- وابستگی‌های shared assets در ZIP اختصاصی موجود نیستند؛ مسیرهای ارجاع‌شده در گزارش آرشیو ثبت شده‌اند.
- بررسی ایستای PHP، وابستگی پنل به `AUTH_TYPE=Basic` و `REMOTE_USER=rajblog`، session و CSRF را نشان داد. تنظیم Basic Auth والد در ZIP نیست و باید جداگانه تأیید شود.
- در مسیر delete، ابتدا JSON ذخیره و سپس HTML حذف می‌شود؛ شکست unlink می‌تواند فایل یتیم باقی بگذارد.

## 2026-12-01 — Smoke test محلی Blog Hub (تأیید کاربر)
- کاربر اعلام کرد نسخه محلی از طریق XAMPP/localhost اجرا می‌شود.
- مسیرهای `/blog.html` و `/blog.php` صفحه فهرست وبلاگ را نمایش می‌دهند.
- کاربر بازشدن کامل یک مقاله، عملکرد صفحه دوم Pagination و نمایش صحیح تصاویر/استایل صفحه مقاله را تأیید کرد.
- این موارد به‌عنوان **تأیید دستی کاربر** ثبت شدند؛ screenshot، HAR، headers یا تست خودکار ارائه نشده است.
- این نتیجه اجرای محلی فرانت‌اند و مسیر عمومی Blog Hub را در سطح smoke test تأیید می‌کند؛ php lint، canonical محلی، JS-off، پنل مدیریت، امنیت، Known-good و restore هنوز انجام نشده‌اند.
- هیچ فایل یا تنظیمی در Production تغییر نکرده است.

## موارد باز
1. ثبت نسخه دقیق PHP و اجرای `php -l` روی فایل‌های PHP.
2. بررسی URL نهایی مقاله، canonical یکتا، HTML اولیه و رفتار بدون JS.
3. فراهم‌کردن و ثبت assetهای Known-good و checksum فایل‌های runtime.
4. بررسی پنل فقط در محیط آزمایشی با Basic Auth/کاربر آزمایشی، session و CSRF؛ بدون استفاده از credential واقعی Production.
5. آزمون کنترل‌شده سناریوی شکست حذف HTML و ثبت نتیجه.
6. restore آزمایشی فقط روی کپی محلی جدا؛ نه سایت اصلی.
7. هر اصلاح احتمالی با Diff، تست و rollback برای Review آرشیا؛ استقرار فقط با مجوز صریح و جداگانه.

## محدودیت ادعا
خط پایه زنده، ZIP زیرمجموعه قدیمی، ZIP اختصاصی جدید و smoke test محلی چهار شاهد مجزا هستند. تست دستی کاربر جایگزین تست خودکار یا بررسی امنیتی نیست. هیچ restore، rollback یا تغییر Production انجام نشده است.

## 2026-12-01 — PHP lint و شمارش canonical محلی (تأیید کاربر)
- کاربر از مسیر `C:\\xampp\\htdocs\\rajtm` نسخه PHP CLI را با `C:\\xampp\\php\\php.exe -v` بررسی کرد: PHP 8.2.12.
- کاربر `php -l` را روی `blog.php` و سه فایل `blogmaker/*.php` اجرا کرد؛ هر چهار فایل پیام `No syntax errors detected` دادند.
- کاربر در دو صفحه محلی بررسی‌شده گزارش کرد در هر صفحه فقط یک canonical وجود دارد.
- مقدار href canonical هنوز ارائه نشده؛ صحت مقصد و self-referential بودن canonical محلی تأییدشده محسوب نمی‌شود.
- این نتایج به‌عنوان **تأییدشده توسط کاربر** ثبت می‌شوند، نه اجرای مستقل دستیار.
- شاهد: [local-php-and-canonical-check-2026-12-01.md](evidence/local-php-and-canonical-check-2026-12-01.md).

## موارد باز (به‌روزرسانی)
1. دریافت href دقیق canonical صفحه فهرست و مقاله و مقایسه با URL نهایی هر صفحه.
2. بررسی HTML اولیه و رفتار بدون JavaScript.
3. ثبت Known-good و SHA-256 فایل‌های PHP، داده و assetهای runtime.
4. بررسی پنل فقط در محیط آزمایشی با Basic Auth/کاربر آزمایشی، session و CSRF؛ بدون استفاده از credential واقعی Production.
5. آزمون کنترل‌شده سناریوی شکست حذف HTML و ثبت نتیجه.
6. restore آزمایشی فقط روی کپی محلی جدا؛ نه سایت اصلی.
7. هر اصلاح احتمالی با Diff، تست و rollback برای Review آرشیا؛ استقرار فقط با مجوز صریح و جداگانه.
