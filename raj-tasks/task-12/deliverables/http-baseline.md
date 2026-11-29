# خط پایه HTTP — Work، Blog Hub و Q-001

**تاریخ تهیه سند:** 2026-11-29  
**منبع داده تاریخی:** [Issue #6](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/6) — 2026-11-26  
**محدوده:** سه صفحه مورد اشاره در Issue #12؛ این سند جایگزین ممیزی مادر #15 نیست.

## ماتریس خط پایه

| صفحه | URL | HTTP جاری | redirect chain جاری | canonical جاری | headers جاری |
|---|---|---|---|---|---|
| Work | نامشخص؛ URL قطعی در Issue/مستندات موجود نیست | نامشخص؛ تست زنده ناموفق | نامشخص؛ URL مبنا نداریم | نامشخص؛ HTML در دسترس نیست | نامشخص؛ پاسخ HTTP در دسترس نیست |
| Blog Hub | https://rajtm.ir/blog.html | گزارش تاریخی #6: 200؛ جاری: تأیید نشده | #6 final URL را همان URL گزارش کرده؛ hopهای میانی/تعداد redirect ثبت نشده؛ جاری نامشخص | #6: self-canonical گزارش شده؛ مقدار دقیق href و تعداد tag ثبت نشده | نامشخص؛ خروجی خام header در Issue موجود نیست |
| Q-001 | https://rajtm.ir/blog/business-growth-barriers.html | گزارش تاریخی #6: 200؛ جاری: تأیید نشده | #6 final URL را همان URL گزارش کرده؛ hopهای میانی/تعداد redirect ثبت نشده؛ جاری نامشخص | #6: self-canonical گزارش شده؛ مقدار دقیق href و تعداد tag ثبت نشده | نامشخص؛ خروجی خام header در Issue موجود نیست |

## آنچه در گزارش تاریخی #6 ثبت شده است

- هر دو URL مقاله و Blog Hub پاسخ HTTP 200 داشته‌اند.
- final URL برای هر صفحه همان URL گزارش‌شده بوده است.
- ابزار self-canonical را گزارش کرده است.
- برای Q-001، noindex=false و indexable=true گزارش شده است.
- URL Inspection مقاله در آن زمان «unknown to Google» و lastCrawl=null نشان داده؛ خود Issue تصریح می‌کند که این وضعیت برای مقاله تازه‌منتشرشده به‌تنهایی نقص محسوب نمی‌شود.

**تفسیر دقیق:** final URL یکسان، به‌تنهایی تعداد redirect hopها را مشخص نمی‌کند. self-canonical گزارش‌شده نیز مقدار دقیق تگ، یکتایی تگ در HTML خام یا تطابق با URL نهایی را مستقل اثبات نمی‌کند. این موارد در گزارش #6 داده خام قابل بازبینی ندارند.

## هدرهایی که باید در تست واقعی ذخیره شوند

برای هر URL، حداقل موارد زیر از پاسخ نهایی و در صورت وجود از پاسخ‌های redirect ثبت شوند:

- `HTTP status` و `Location`
- `content-type`
- `cache-control` و `age` در صورت وجود
- `server` (صرفاً مقدار مشاهده‌شده؛ بدون استنتاج نسخه/آسیب‌پذیری)
- `x-robots-tag`
- `link` (به‌ویژه اگر canonical از HTTP Link header ارائه شود)
- `strict-transport-security`
- `content-encoding`
- `vary`
- `date`

این فهرست چک‌لیست مشاهده است، نه ادعای وجود این هدرها.

## روش ثبت نتیجه زنده

در محیط دارای DNS و دسترسی مجاز، هر URL را با GET و User-Agent مشخص بررسی کن؛ ابتدا redirectها را بدون دنبال‌کردن ثبت کن و سپس زنجیره را تا مقصد نهایی دنبال کن. برای هر hop، URL درخواست، status و Location را ذخیره کن. HTML پاسخ نهایی را برای تمام تگ‌های canonical و meta robots بررسی کن و canonical را با URL نهایی مقایسه کن. در صورت وجود CDN/cache، زمان، منطقه شبکه و هدرهای پاسخ را ثبت کن.

نمونه فرمان قابل اجرا در سیستم دارای دسترسی شبکه:

```bash
curl -sS -D headers.txt -o page.html \
  -H 'User-Agent: RAJ-Task12-Baseline/1.0' \
  'https://example.invalid/path'
```

برای زنجیره redirect، اجرای جداگانه با `-L` و `-w` انجام شود و خروجی هر hop نیز ذخیره شود؛ فقط خروجی نهایی کافی نیست.

## URLهای Preview معرفی‌شده توسط کاربر

این URLها برای سه صفحه ارائه شده‌اند، اما واکشی آن‌ها از محیط ابزار با `DisabledError` ناموفق بوده است؛ بنابراین status/headers/redirect/canonical جاری قابل تأیید نیست:

- Work: `https://rajtm.ir/work.html`
- Blog Hub: `https://rajtm.ir/blog.html`
- Q-001: `https://rajtm.ir/blog/business-growth-barriers.html`

## وضعیت

- [x] URL Work از کاربر دریافت شد
- [x] استخراج داده تاریخی Q-001 و Blog Hub
- [x] ثبت URLهای تاریخی موجود
- [x] تفکیک داده تاریخی از مقدار جاری
- [ ] پاسخ HTTP و زنجیره redirect جاری هر سه صفحه
- [ ] canonical دقیق و شمارش تگ‌های canonical در HTML خام
- [ ] ذخیره headers خام هر hop
- [ ] ثبت لینک/فایل شواهد اجرای جاری در #15

هیچ ادعای اندازه‌گیری جاری از این سند برداشت نشود.


## الحاقیه 2026-11-29 — اندازه‌گیری زنده با خروجی PowerShell کاربر

این الحاقیه بر داده خام ZIP ارسالی کاربر (task12-evidence.zip) مبتنی است و بخش‌های «نامشخص/تست نشده» در جدول قبلی را برای سه URL زیر به‌روزرسانی می‌کند. گزارش کامل و SHA-256 فایل‌ها در [شاهد اجرای زنده](../evidence/live-http-capture.md) ثبت شده است.

| صفحه | URL درخواست‌شده | HTTP نهایی | Redirect count | Final URL | Canonical در HTML |
|---|---|---:|---:|---|---|
| Work | https://rajtm.ir/work.html | 200 | 0 | همان URL | دقیقاً ۱؛ self-canonical |
| Blog Hub | https://rajtm.ir/blog.html | 200 | 0 | همان URL | دقیقاً ۱؛ self-canonical |
| Q-001 | https://rajtm.ir/blog/business-growth-barriers.html | 200 | 0 | همان URL | دقیقاً ۱؛ self-canonical |

**Headers مشاهده‌شده در پاسخ‌های نهایی:**
- Work: Server: nginx; Content-Type: text/html; Content-Length: 72390; Last-Modified: Thu, 26 Nov 2026 15:40:40 GMT; ETag: "6b0852f8-11ac6"; Vary: Accept-Encoding; Accept-Ranges: bytes.
- Blog Hub: Server: nginx; Content-Type: text/html; charset=UTF-8; Transfer-Encoding: chunked; دو مقدار Vary مشاهده شد: Accept-Encoding و Accept-Encoding,User-Agent.
- Q-001: Server: nginx; Content-Type: text/html; Content-Length: 53546; Last-Modified: Thu, 26 Nov 2026 06:35:47 GMT; ETag: "6b07d343-d12a"; Vary: Accept-Encoding; Accept-Ranges: bytes.

تاریخ پاسخ در headerها 2026-11-29 حدود 09:09:34 تا 09:09:39 UTC است. اجرای curl با -L و -D انجام شده؛ هر سه پاسخ نهایی 200 و تعداد redirect صفر گزارش شده است. به دلیل نبود redirect، headerهای ذخیره‌شده مربوط به پاسخ نهایی‌اند.

**Canonical دقیق استخراج‌شده از HTML زنده:**
- Work: https://rajtm.ir/work.html
- Blog Hub: https://rajtm.ir/blog.html
- Q-001: https://rajtm.ir/blog/business-growth-barriers.html

هر سه HTML زنده دقیقاً یک تگ canonical دارند. این مشاهده مستقل از گزارش تاریخی #6 است.

**محدودیت:** خروجی اسکریپت کاربر وضعیت پاسخ در زمان اجرا و محتوای HTML دریافتی را ثابت می‌کند؛ نه تمام لینک‌های داخلی، mobile rendering، indexability در موتور جست‌وجو یا صحت/قابلیت restore بک‌آپ را.
