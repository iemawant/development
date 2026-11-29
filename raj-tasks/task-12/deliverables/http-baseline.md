# خط پایه HTTP — Work، Blog Hub و Q-001

**تاریخ capture:** 2026-11-29  
**منبع:** خروجی PowerShell و HTML خام ارائه‌شده توسط کاربر؛ جزئیات در [live-http-capture.md](../evidence/live-http-capture.md).  
**محدوده:** سه URL مشخص‌شده در Issue #12؛ این سند جایگزین ممیزی مادر #15 نیست.

## نتایج baseline

| صفحه | URL | HTTP | Redirect count | Final URL | Canonical |
|---|---|---:|---:|---|---|
| Work | https://rajtm.ir/work.html | 200 | 0 | همان URL | دقیقاً ۱؛ self-canonical |
| Blog Hub | https://rajtm.ir/blog.html | 200 | 0 | همان URL | دقیقاً ۱؛ self-canonical |
| Q-001 | https://rajtm.ir/blog/business-growth-barriers.html | 200 | 0 | همان URL | دقیقاً ۱؛ self-canonical |

## Headers پاسخ نهایی

- **Work:** Server nginx؛ Content-Type text/html؛ Content-Length 72390؛ Last-Modified Thu, 26 Nov 2026 15:40:40 GMT؛ ETag `"6b0852f8-11ac6"`؛ Vary Accept-Encoding؛ Accept-Ranges bytes.
- **Blog Hub:** Server nginx؛ Content-Type text/html; charset=UTF-8؛ Transfer-Encoding chunked؛ دو مقدار Vary مشاهده‌شده: Accept-Encoding و Accept-Encoding,User-Agent.
- **Q-001:** Server nginx؛ Content-Type text/html؛ Content-Length 53546؛ Last-Modified Thu, 26 Nov 2026 06:35:47 GMT؛ ETag `"6b07d343-d12a"`؛ Vary Accept-Encoding؛ Accept-Ranges bytes.

## Canonicalهای دقیق

- Work: `https://rajtm.ir/work.html`
- Blog Hub: `https://rajtm.ir/blog.html`
- Q-001: `https://rajtm.ir/blog/business-growth-barriers.html`

هر سه HTML خام دقیقاً یک تگ canonical داشتند.

## تفسیر و محدودیت

- این نتایج snapshot پاسخ‌ها در زمان اجرای PowerShell کاربر هستند؛ وضعیت در زمان‌های دیگر را تضمین نمی‌کنند.
- سه URL هدف Production هستند؛ کاربر تأیید کرده Preview/Staging جداگانه وجود ندارد.
- نبود redirect در این سه URL به معنی نبود redirect در سایر مسیرهای سایت نیست.
- این تست تمام لینک‌های داخلی، رفتار موبایل، indexability در موتور جست‌وجو یا قابلیت restore بک‌آپ را آزمایش نکرده است.
- ابزار مرور وب در این نوبت نتوانست دامنه را واکشی کند (Cache miss)؛ این محدودیت ابزار، نتیجه capture ارائه‌شده توسط کاربر را جایگزین یا رد نمی‌کند.

## شواهد تکمیلی

| صفحه | HTML bytes | SHA-256 |
|---|---:|---|
| Work | 72,390 | `5c41fbf4fc8af5a322133adeed4ac71bba263cf9a118f96ba66b16cd290ec477` |
| Blog Hub | 24,184 | `cf5fb97b6a51a7ba0f4e4ff9faf601a7645e6edf12ed26755ca11cbc4f81a2d4` |
| Q-001 | 53,546 | `0f8403c2eb613022cfff1f7eecf0e62a3311250ac237641388641f2d8f896b2f` |

خروجی خام capture در این Repository به‌صورت ZIP binary commit نشده؛ این سند مقادیر و checksumهای استخراج‌شده از ZIP کاربر را ثبت می‌کند.