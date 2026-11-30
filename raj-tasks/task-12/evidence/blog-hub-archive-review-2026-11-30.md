# بررسی ZIP اختصاصی Blog Hub — 2026-11-30

**فایل:** [blog-hub.zip](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip)  
**اندازه:** 111,782 bytes  
**Git blob SHA:** `876fd843c13a4668f9dc3169dc88ba360e8e5a3d`  
**نتیجه:** فایل ZIP دریافت، فهرست و در محیط تحلیلی استخراج شد؛ فایل‌های استخراج‌شده روی Production اجرا یا مستقر نشدند.

## 1. محتویات آرشیو

ZIP شامل 21 ورودی است: 18 فایل و 3 پوشه.

| مسیر | اندازه اصلی |
|---|---:|
| `blog-hub/blog.php` | 14,714 bytes |
| `blog-hub/blog.html` | 12,018 bytes |
| `blog-hub/blogmaker/posts.json` | 8,765 bytes |
| `blog-hub/blogmaker/index.php` | 14,046 bytes |
| `blog-hub/blogmaker/save-post.php` | 19,212 bytes |
| `blog-hub/blogmaker/delete-post.php` | 7,190 bytes |
| `blog-hub/blogmaker/.htaccess` | 53 bytes |
| 11 فایل HTML مقاله | در مجموع 319,313 bytes |

فایل‌های مقاله:
- `business-development-transformation-signs.html`
- `business-growth-barriers.html`
- `business-process-automation-guide.html`
- `business-website-type-guide.html`
- `crm-what-is-when-business-needs-it.html`
- `hazine-tarahi-site.html`
- `logo-visual-identity-branding-difference.html`
- `menu-online-ya-site-cafe.html`
- `sabt-kasbokar-google-map-neshan-balad.html`
- `website-customer-acquisition-conversion-guide.html`
- `why-smaller-competitors-get-more-customers.html`

## 2. تطبیق داده و فایل‌ها

- `posts.json` با موفقیت parse شد و 11 رکورد مقاله دارد.
- هر 11 رکورد دارای title، slug و URL است و نام فایل HTML متناظر در پوشه `blog/` وجود دارد.
- `blog.php` فایل `blogmaker/posts.json` را می‌خواند و رکوردهای دارای title و url را که status آن‌ها خالی یا published است و published آن‌ها false نیست، برای نمایش انتخاب می‌کند.
- مقاله `why-smaller-competitors-get-more-customers.html` در آرشیو موجود است؛ این URL در گزارش RAJ Intelligence 7.0 یک `fetch_failed` داشته است. وجود فایل محلی به‌تنهایی دسترسی زنده را ثابت نمی‌کند؛ این مورد نیازمند بررسی HTTP مستقل است.

## 3. وابستگی‌های خارج از ZIP

`blog.php` به دارایی‌های مشترک سایت با مسیرهای absolute ارجاع می‌دهد:
- `/assets/img/raj-mark.png`
- `/assets/fonts/vazirmatn-arabic.woff2`
- `/assets/css/style.css`
- `/assets/css/raj-contact-dock.css`
- `/assets/js/raj-contact-dock.js`
- `/assets/js/main.js`

این فایل‌ها در ZIP اختصاصی Blog Hub وجود ندارند. برای بازسازی بصری کامل باید از assetهای مشترک سایت/بک‌آپ Known-good استفاده شوند؛ فایل‌های موجود در Production در این مرحله تغییر نکرده‌اند.

## 4. بررسی ایستای امنیتی

- `index.php`، `save-post.php` و `delete-post.php` همگی متغیرهای `AUTH_TYPE` و `REMOTE_USER` را بررسی می‌کنند و فقط کاربر `rajblog` را می‌پذیرند.
- مسیرهای مدیریتی از session و CSRF token استفاده می‌کنند؛ save و delete فقط POST می‌پذیرند و slug با الگوی محدود `^[a-z0-9-]+$` اعتبارسنجی می‌شود.
- `blogmaker/.htaccess` فقط دسترسی HTTP به `posts.json` را Deny می‌کند؛ تنظیم Basic Auth در این فایل وجود ندارد. بنابراین تنظیم احراز هویت باید در .htaccess والد یا تنظیمات Apache/DirectAdmin خارج از ZIP باشد. آن تنظیم هنوز بررسی نشده است.
- در اسکن الگوهای متداول credential، مقدار آشکار password/API key/private key در فایل‌های استخراج‌شده پیدا نشد. این بررسی ایستای محدود، جایگزین secret scanner تخصصی یا تأیید مدیر هاست نیست.
- نوشتن فایل‌ها با `LOCK_EX` انجام می‌شود. در مسیر حذف، ابتدا JSON ذخیره و سپس HTML حذف می‌شود؛ اگر حذف HTML شکست بخورد، ممکن است رکورد از فهرست حذف شده ولی فایل HTML باقی بماند. این یک ریسک سازگاری است که باید در تست محلی پوشش داده شود.

## 5. وضعیت و گام بعد

**انجام‌شده:** دریافت ZIP، فهرست‌برداری، استخراج در محیط تحلیلی، parse کردن JSON و بررسی ایستای وابستگی‌ها/کنترل‌های امنیتی.

**انجام‌نشده:** اجرای PHP، بررسی syntax/runtime روی نسخه PHP هدف، اجرای پنل مدیریتی، بازسازی تصویری کامل، تست pagination و مقایسه خروجی تولیدشده با HTML زنده.

برای تکمیل بازسازی محلی لازم است:
1. فایل تنظیمات احراز هویت Apache/DirectAdmin والد که مسیر `/blogmaker/` را محافظت می‌کند، با حذف هرگونه password/hash/path حساس، بررسی شود؛ یا مدیر هاست تأیید کند Basic Auth در لایه دیگری تنظیم شده است.
2. دارایی‌های مشترک CSS/JS/font/image از منبع Known-good در محیط محلی فراهم شوند.
3. نسخه PHP سازگار تعیین و اجرای read-only محلی انجام شود.

هیچ‌یک از فایل‌ها به هاست Production برگردانده یا اجرا نشده‌اند؛ هیچ تغییری در سایت اصلی انجام نشده است.
