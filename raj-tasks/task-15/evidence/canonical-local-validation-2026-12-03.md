# Task 15 — پنج Canonical نمونه‌ای: شواهد اصلاح و تست محلی

**تاریخ:** 2026-12-03  
**محیط:** نسخه محلی XAMPP، Document Root در دسترس از `http://localhost/`  
**مسیر فایل‌ها:** `C:\\xampp\\htdocs\\rajtm\\`  
**وضعیت:** `FIXED_LOCAL`؛ تست HTTP محلی PASS برای هر پنج URL  
**Production:** NOT DEPLOYED؛ در این فعالیت هیچ تغییری روی هاست واقعی انجام نشده است.

## فایل‌ها، Canonical و SHA256 نهایی

| فایل محلی | Canonical مورد انتظار و مشاهده‌شده | SHA256 |
|---|---|---|
| `demos/dig-e-aval/index.html` | `https://rajtm.ir/demos/dig-e-aval/` | `9EFFDD82E2FF298156372111D76705D3C5A28C6531A91C08EB67C9C53DA0A27F` |
| `demos/dig-e-aval/menu.html` | `https://rajtm.ir/demos/dig-e-aval/menu.html` | `365745DDF0DD6FC6421960D5DCCAA28BF031A48B12BCADB30731672BE65CE30B` |
| `demos/khanehno/index.html` | `https://rajtm.ir/demos/khanehno/` | `5601E8989FC4E4278C2A21888B9D9953E3979A802CA7D7868AF50C2C8DDCB188` |
| `demos/khaneh-gard/index.html` | `https://rajtm.ir/demos/khaneh-gard/` | `9540A165795D8F8C869F90E3B6C3B48B3D80EC49C161930C9C6AA8E17AD29DF7` |
| `demos/watch-gallary/index.html` | `https://rajtm.ir/demos/watch-gallary/` | `C4D84147DCBB31AD8A5C9AD0CABDCBEAD45CEB2E0D7ED22C8247270549CA19E0` |

هر فایل در اجرای نهایی دارای دقیقاً یک تگ canonical بوده است. Khanehno و Khaneh-Gard دو سایت مستقل‌اند و هرکدام به URL خود canonical می‌شوند.

## تست HTTP محلی

اسکریپت `task15-canonical-local-test.ps1` با base URL صحیح `http://localhost` اجرا شد. کاربر خروجی کامل اجرای زیر را ارائه کرد:

| URL محلی | HTTP | Redirects | Canonical count | Canonical observed | Result |
|---|---:|---:|---:|---|---|
| `http://localhost/demos/dig-e-aval/` | 200 | 0 | 1 | `https://rajtm.ir/demos/dig-e-aval/` | PASS |
| `http://localhost/demos/dig-e-aval/menu.html` | 200 | 0 | 1 | `https://rajtm.ir/demos/dig-e-aval/menu.html` | PASS |
| `http://localhost/demos/khanehno/` | 200 | 0 | 1 | `https://rajtm.ir/demos/khanehno/` | PASS |
| `http://localhost/demos/khaneh-gard/` | 200 | 0 | 1 | `https://rajtm.ir/demos/khaneh-gard/` | PASS |
| `http://localhost/demos/watch-gallary/` | 200 | 0 | 1 | `https://rajtm.ir/demos/watch-gallary/` | PASS |

**نتیجه تست:** 5/5 PASS. این تست، پاسخ HTTP و canonical ارائه‌شده توسط XAMPP را تأیید می‌کند؛ تست Production یا مقصد canonical از راه شبکه در این فعالیت انجام نشده است.

## Snapshot و Backup

اسکریپت `task15-canonical-evidence.ps1` اجرا و Manifest و کپی پشتیبان فایل‌ها را در مسیر زیر ایجاد کرد:

`C:\\Users\\Rayaneh Pardaz\\Desktop\\Task15-Canonical-Evidence-20261203-113112\\`

Manifest:
`manifest.csv`

زیرپوشه `backup\\` شامل کپی فایل‌های هدف است. ایجاد کپی‌ها توسط اسکریپت گزارش شده است؛ صحت restore و smoke test پس از restore هنوز اجرا نشده است. بنابراین rollback artifact آماده شده، اما rollback عملیاتی هنوز تست نشده است.

## محدودیت‌ها و موارد باز

1. Diff نسبت به نسخه پیش از اصلاح در دسترس نیست؛ پوشه XAMPP یک Git repository نیست و baseline قبل از تغییر ثبت نشده بود.
2. صحت backup با مقایسه hash فایل‌های backup با source هنوز مستقلاً تأیید نشده است.
3. restore آزمایشی و smoke test پس از rollback انجام نشده است.
4. بررسی بصری، لینک‌های داخلی و رفتار کامل هر پنج صفحه در این مرحله گزارش نشده است.
5. این بسته صرفاً شواهد نسخه محلی است. پیش از Production باید مجوز و محدوده انتشار طبق Issue #13 بررسی شود، از فایل‌های فعلی هاست backup گرفته شود و بعد از انتشار تست زنده انجام شود.

## نتیجه

پنج اصلاح در نسخه محلی قابل مشاهده‌اند و تست HTTP محلی برای هر پنج صفحه موفق بوده است. وضعیت فعلی `FIXED_LOCAL` است، نه `READY_FOR_REVIEW` و نه `DEPLOYED`. این ثبت صرفاً گزارش فعالیت فعلی است؛ Task 15 باز می‌ماند. هیچ Issue comment یا PR comment در این مرحله ایجاد نشده است.
