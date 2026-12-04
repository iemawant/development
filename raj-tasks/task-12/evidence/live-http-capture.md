# شواهد HTTP زنده — 2026-11-29

**منبع:** ZIP ارسالی کاربر با نام task12-evidence.zip  
**SHA-256 ZIP:** 22dee7af8d13a4486ca8bd007ff2a19095275af9a458f45c7ef17e4b2ffa7b20  
**اندازه:** 33,257 bytes  
**روش اجرا:** curl.exe -sS -L --max-redirs 10 -D headers.txt -o page.html -w ...  
**زمان ثبت‌شده در Headerها:** 2026-11-29، حدود 09:09:34 تا 09:09:39 UTC

## خلاصه نتایج

| صفحه | URL | HTTP | Redirects | Final URL | تعداد canonical |
|---|---|---:|---:|---|---:|
| Work | https://rajtm.ir/work.html | 200 | 0 | همان URL | 1 |
| Blog Hub | https://rajtm.ir/blog.html | 200 | 0 | همان URL | 1 |
| Q-001 | https://rajtm.ir/blog/business-growth-barriers.html | 200 | 0 | همان URL | 1 |

هر سه canonical با URL صفحه برابرند (self-canonical).

## Headers ذخیره‌شده

### Work
- HTTP/1.1 200 OK
- Server: nginx
- Date: Sun, 29 Nov 2026 09:09:34 GMT
- Content-Type: text/html
- Content-Length: 72390
- Last-Modified: Thu, 26 Nov 2026 15:40:40 GMT
- ETag: "6b0852f8-11ac6"
- Vary: Accept-Encoding
- Accept-Ranges: bytes

### Blog Hub
- HTTP/1.1 200 OK
- Server: nginx
- Date: Sun, 29 Nov 2026 09:09:39 GMT
- Content-Type: text/html; charset=UTF-8
- Transfer-Encoding: chunked
- Vary: Accept-Encoding
- Vary: Accept-Encoding,User-Agent

### Q-001
- HTTP/1.1 200 OK
- Server: nginx
- Date: Sun, 29 Nov 2026 09:09:36 GMT
- Content-Type: text/html
- Content-Length: 53546
- Last-Modified: Thu, 26 Nov 2026 06:35:47 GMT
- ETag: "6b07d343-d12a"
- Vary: Accept-Encoding
- Accept-Ranges: bytes

## HTML evidence hashes

| صفحه | بایت | SHA-256 |
|---|---:|---|
| Work live | 72,390 | 5c41fbf4fc8af5a322133adeed4ac71bba263cf9a118f96ba66b16cd290ec477 |
| Blog Hub live | 24,184 | cf5fb97b6a51a7ba0f4e4ff9faf601a7645e6edf12ed26755ca11cbc4f81a2d4 |
| Q-001 live | 53,546 | 0f8403c2eb613022cfff1f7eecf0e62a3311250ac237641388641f2d8f896b2f |

## Canonicalهای دقیق استخراج‌شده

- Work: <link rel="canonical" href="https://rajtm.ir/work.html" />
- Blog Hub: <link rel="canonical" href="https://rajtm.ir/blog.html">
- Q-001: <link rel="canonical" href="https://rajtm.ir/blog/business-growth-barriers.html">

در هر HTML دقیقاً یک تگ canonical مشاهده شد.

## محدودیت‌ها
- این خروجی‌ها snapshot زمان اجرای PowerShell کاربر هستند؛ تضمین‌کننده وضعیت در زمان‌های دیگر نیستند.
- نبود redirect در این سه URL به معنی نبود redirect در سایر مسیرهای سایت نیست.
- این تست، لینک‌های داخلی، رفتار موبایل، indexability در موتور جست‌وجو یا restore بک‌آپ را آزمایش نکرده است.
- ZIP خام شواهد در این Repository commit نشده؛ این سند مقادیر و checksumهای استخراج‌شده را ثبت می‌کند.
