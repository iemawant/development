# C2 Direct VirtualHost Test Result — 2026-12-23

## مشخصات اجرا
- گزارش خام مالک: [Task15-C2-Preview-Direct-VHost-Test.txt](../A-23-DEC/Task15-C2-Preview-Direct-VHost-Test.txt)
- زمان شروع: 2026-12-23 15:12:14 (+03:30)
- زمان پایان: 2026-12-23 15:12:15 (+03:30)
- محیط: Windows PowerShell 5.1.26100.10248، XAMPP Apache 2.4.58، PHP 8.2.12
- روش: `curl.exe` به `127.0.0.1`، با Host header صریح، `--noproxy "*"` و بدون دنبال‌کردن Redirect.
- ماهیت اجرا: فقط خواندنی؛ هیچ فایل، تنظیم Apache/Hosts، Production، Issue یا Board تغییر نکرد.

## نتایج HTTP

| آزمون | Host header | مسیر | HTTP | مقصد/تفسیر |
|---|---|---|---:|---|
| Preview root | `rajtm-local.test` | `/` | 403 | Apache محلی پاسخ داده؛ ریشه Preview قابل ارائه نیست. علت دقیق 403 هنوز از این خروجی مشخص نیست و باید DirectoryIndex، مجوز Directory و محتوای DocumentRoot بررسی شود. |
| Preview Blog PHP | `rajtm-local.test` | `/blog.php` | 200 | پاسخ موفق از Apache/PHP محلی؛ اجرای این endpoint در Preview تأیید شد. |
| Preview Tala | `rajtm-local.test` | `/demos/tala-javaher/` | 404 | مسیر/فایل دمو در DocumentRoot انتخاب‌شده قابل یافتن نیست؛ با یافته قبلی مبنی بر نبود فایل Tala در Preview سازگار است. |
| Project root | `rajtm.local` | `/` | 301 | Apache محلی به `https://rajtm.ir/` ریدایرکت داده؛ این مسیر Production است و Local Preview PASS محسوب نمی‌شود. |

تمام چهار درخواست به `127.0.0.1` متصل شدند و curl exit code برابر صفر بود. کدهای 403 و 404 پاسخ‌های HTTP واقعی هستند، نه خطای اتصال curl. پاسخ‌ها از `Apache/2.4.58 (Win64)` آمده‌اند؛ تست‌ها Redirect را دنبال نکرده‌اند.

## لاگ Apache
- لاگ شامل هشدار `AH00098` درباره overwrite شدن PID file پس از shutdown نامرتب قبلی است.
- هشدار `AH01909` درباره عدم تطابق نام گواهی `www.example.com` دیده می‌شود؛ این هشدار در این آزمون‌های HTTP روی پورت 80 علت اثبات‌شده 403/404 نیست.
- Apache پس از Startup به حالت normal operations رسیده و workerها شروع شده‌اند.

## جمع‌بندی فنی
- دسترسی مستقیم به Apache محلی و اجرای PHP برای `blog.php` اثبات شد.
- این نتیجه یافته قبلی «همه درخواست‌های Local به Production می‌روند» را دقیق‌تر می‌کند: درخواست به vhost با Host `rajtm-local.test` به Production redirect نشد؛ اما vhost پروژه اصلی `rajtm.local` همچنان به Production redirect می‌کند.
- Preview هنوز آماده Patch/Browser Retest نیست: ریشه 403، مسیر Tala برابر 404، و فایل‌های ضروری Preview که در ممیزی قبلی غایب بودند هنوز باید از نظر وجود/Hash بررسی شوند.
- تست curl با Host header صریح، نیاز DNS/Hosts را برای همین آزمون دور می‌زند؛ اما برای دسترسی عادی مرورگر به `rajtm-local.test` همچنان Hosts mapping یا DNS محلی لازم است.
- از این خروجی به‌تنهایی نمی‌توان علت دقیق 403 را تعیین کرد و نباید فرض کرد صرفاً نبود index file علت قطعی است.

## گام بعدی مجاز
1. ممیزی read-only تنظیمات vhost انتخاب‌شده، DocumentRoot، `DirectoryIndex`، `Require` و فایل‌های ریشه Preview برای تعیین علت 403.
2. ممیزی read-only مسیر Tala و فهرست فایل‌های لازم؛ تطبیق Hash فایل‌های کاندید بین Project و Preview.
3. پس از گزارش دقیق تفاوت‌ها، آماده‌سازی Fixture صرفاً در Preview با تأیید کاربر؛ سپس تکرار تست HTTP و مرورگر.
4. Patchهای C2 برای Blog LCP و Tala CLS فقط بعد از آماده‌شدن Preview و ثبت Hash قبل از تغییر.

**وضعیت:** `DIRECT_APACHE_REACHABILITY_CONFIRMED_BLOG_PHP_PASS_PREVIEW_ROOT_403_TALA_404_FIXTURE_REVIEW_REQUIRED`.

هیچ Patch، Deploy، Production request، تغییر Apache/Hosts، تغییر Issue یا Board transition انجام نشده است.
