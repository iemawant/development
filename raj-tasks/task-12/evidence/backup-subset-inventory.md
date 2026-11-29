# فهرست و مقایسه زیرمجموعه بک‌آپ — 2026-11-29

**فایل دریافت‌شده:** task12-backup-subset.zip  
**اندازه:** 33,204,322 bytes  
**SHA-256:** eecb3aa742f78627cef271a6593eaa9a0b993798af528c596fc8597dab573a3e  
**تعداد ورودی‌های ZIP:** 113 (شامل directory entries)  
**منشأ اعلام‌شده:** زیرمجموعه انتخاب‌شده از بک‌آپ سایت 2026-11-28 در مخزن raj-asset.

این فایل، آرشیو کامل Git LFS با اندازه 175,581,551 بایت نیست. بنابراین این سند فقط زیرمجموعه دریافت‌شده را توصیف می‌کند و اعتبار/کامل‌بودن کل بک‌آپ را تأیید نمی‌کند.

## فایل‌های کلیدی موجود

- .htaccess — 2,377 bytes; SHA-256: a3e6b03e138355aae58140d32d5bbad7c28e8042403cfe40154ced30f63c232f
- work.html — 72,390 bytes; SHA-256: 5c41fbf4fc8af5a322133adeed4ac71bba263cf9a118f96ba66b16cd290ec477
- blog.html — 12,018 bytes; SHA-256: 10d76603c8e3c5ba1e1122130f77a854686f49a1a934144aab0437f9be334333
- blog.php — 14,714 bytes; SHA-256: d27998b31dbd698e8196d48fdfc6126c6384eaf1905121995c404824245f95a0
- blog/business-growth-barriers.html — 53,546 bytes; SHA-256: 0f8403c2eb613022cfff1f7eecf0e62a3311250ac237641388641f2d8f896b2f
- assets/css/style.css — 35,759 bytes
- assets/css/raj-contact-dock.css — 6,036 bytes
- assets/js/main.js — 5,507 bytes
- assets/js/raj-contact-dock.js — 1,858 bytes
- assets/fonts/vazirmatn-arabic.woff2 — 46,308 bytes
- robots.txt, sitemap.xml, llms.txt و تصاویر مرتبط در ZIP وجود دارند.

## تطبیق HTML بک‌آپ و HTML زنده

| صفحه | اندازه بک‌آپ | اندازه زنده | نتیجه |
|---|---:|---:|---|
| work.html | 72,390 | 72,390 | بایت‌به‌بایت یکسان |
| blog.html | 12,018 | 24,184 | متفاوت |
| blog/business-growth-barriers.html | 53,546 | 53,546 | بایت‌به‌بایت یکسان |

برای Work و Q-001، SHA-256 نسخه بک‌آپ و نسخه زنده برابر است.

## نکته اجرایی Blog Hub

1. در .htaccess قانون RewriteRule ^blog\.html$ blog.php [L] وجود دارد؛ این فقط تنظیم ثبت‌شده در بک‌آپ را ثابت می‌کند و فعال‌بودن آن در لایه وب‌سرور Production مستقلاً تأیید نشده است.
2. ابتدای blog.php مقدار postsFile را برابر مسیر __DIR__ . '/blogmaker/posts.json' قرار می‌دهد.
3. blogmaker/posts.json و پوشه blogmaker/ در ZIP دریافت‌شده وجود ندارند.
4. فایل blog.html استاتیک داخل ZIP دو canonical دارد و به /assets/js/blog-pagination.js ارجاع می‌دهد؛ فایل JS مذکور در ZIP وجود ندارد.
5. HTML زنده Blog Hub یک canonical دارد و به /assets/js/blog-pagination.js ارجاع نمی‌دهد. HTML زنده با هیچ‌یک از blog.html و blog.php خام داخل ZIP یکسان نیست؛ خروجی PHP با داده runtime مفقود می‌تواند علت تفاوت باشد، اما برای تأیید بازتولید کامل کافی نیست.

## وابستگی‌های لازم برای ادامه
لطفاً فقط موارد زیر را از بک‌آپ کامل، با حفظ مسیر اصلی، در یک ZIP کوچک ارسال کن:
- blogmaker/posts.json
- اگر در پوشه blogmaker فایل PHP، JS، CSS یا فایل تنظیمات دیگری وجود دارد که blog.php به آن وابسته است، همان فایل‌ها نیز.
- اگر فایل blog-pagination.js در نسخه فعال/بک‌آپ کامل وجود دارد، آن را هم بفرست؛ اگر وجود ندارد، نیازی به ساخت آن نیست.

**مهم:** هیچ‌کدام از فایل‌های Production تغییر نکرده‌اند و restore آزمایشی انجام نشده است. این گزارش، تأیید صحت کل آرشیو LFS نیست.
