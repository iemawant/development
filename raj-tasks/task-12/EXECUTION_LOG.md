# Execution Log — Task 12

## 2026-11-29 — بررسی مراجع و محدوده
- Issue #12، معیار پذیرش #13 و مأموریت مادر #15 بررسی شدند.
- طبق دستور آرشیا، #15 مرجع ممیزی گسترده است و در این Task اسکن تکراری اجرا نشد.
- مخزن `iemawant/development` و الگوی Taskهای قبلی بررسی شد؛ سورس اصلی سایت در این مخزن نیست.
- Task 10 و Task 11 تغییر داده نشدند.

## 2026-11-29 — ثبت خط پایه زنده
- کاربر URLهای قطعی را ارائه کرد:
  - Work: `https://rajtm.ir/work.html`
  - Blog Hub: `https://rajtm.ir/blog.html`
  - Q-001: `https://rajtm.ir/blog/business-growth-barriers.html`
- ZIP خروجی PowerShell کاربر بررسی شد: هر سه URL پاسخ HTTP 200، صفر redirect و final URL برابر URL درخواست‌شده داشتند.
- هر سه HTML دقیقاً یک canonical self-referential داشتند.
- headers و SHA-256 هر سه HTML در [live-http-capture.md](evidence/live-http-capture.md) ثبت شد.
- تلاش مستقل ابزار وب برای واکشی مستقیم دامنه به Cache miss رسید؛ این محدودیت ابزار است و نتیجه PowerShell کاربر را نقض نمی‌کند.

## 2026-11-29 — بررسی بک‌آپ
- مسیر بک‌آپ کامل 28 نوامبر در مخزن `iemawant/raj-asset` شناسایی شد؛ فایل 175,581,551 بایتی Git LFS است و کانکتور فقط pointer را تحویل داد.
- کاربر یک ZIP زیرمجموعه از بک‌آپ را ارائه کرد: 33,204,322 بایت، 113 ورودی، SHA-256 برابر `eecb3aa742f78627cef271a6593eaa9a0b993798af528c596fc8597dab573a3e`.
- `work.html` و `blog/business-growth-barriers.html` با HTML زنده بایت‌به‌بایت یکسان‌اند.
- `blog.html` بک‌آپ با خروجی زنده متفاوت است. `.htaccess` داخل ZIP قانون rewrite به `blog.php` دارد؛ فعال‌بودن آن در وب‌سرور Production مستقلاً اثبات نشده است.
- `blog.php` به `blogmaker/posts.json` وابسته است؛ این فایل و پوشه runtime در ZIP زیرمجموعه موجود نیستند.
- `blog.html` استاتیک بک‌آپ دو canonical دارد و به JS pagination غایب ارجاع می‌دهد؛ HTML زنده یک canonical دارد و به آن JS ارجاع نمی‌دهد.
- این اختلاف، خرابی Production را اثبات نمی‌کند؛ برای تحلیل کامل runtime باید فایل‌های مفقود بررسی شوند.

## 2026-11-29 — وضعیت محیط و تصمیم تغییر
- کاربر تأیید کرد راژ فقط سایت اصلی را دارد و Preview/Staging جداگانه ندارد.
- بنابراین سه URL ثبت‌شده Production هستند، نه Preview. متن‌های قبلی که آن‌ها را Preview معرفی کرده بودند اصلاح شدند.
- کاندید اصلاح canonical کنار گذاشته شد؛ چون هر سه HTML زنده دقیقاً یک canonical صحیح دارند.
- با شواهد فعلی، ایراد دیگری که Patch محدود آن قابل دفاع باشد اثبات نشده است.
- تست before/after در Preview و restore آزمایشی قابل انجام نیستند؛ هیچ تغییر یا restore در Production انجام نشده است.
- PR #1 همچنان Draft برای بازبینی مستندات و شواهد باقی می‌ماند.

## موارد باز و وابستگی‌ها
1. اگر آرشیا اصلاح واقعی می‌خواهد، باید یافته مشخص و دامنه مجاز تغییر را در #13 تعیین کند.
2. برای تکمیل بررسی Blog Hub، فایل `blogmaker/posts.json` و سایر فایل‌های runtime وابسته از بک‌آپ کامل لازم‌اند.
3. هرگونه تست تغییر و rollback در نبود Preview فقط با مجوز صریح مدیریت، پنجره نگهداری، بک‌آپ Known-good قابل اثبات و برنامه rollback روی Production قابل بررسی است.
4. پذیرش مستندات موجود یا درخواست اقدام Production باید در #13 ثبت شود.

## محدودیت ادعا
این بسته خط پایه را بر اساس خروجی PowerShell کاربر ثبت می‌کند. هیچ ادعایی درباره سلامت کل سایت، کامل‌بودن آرشیو کامل، قابلیت restore، یا صحت تمام لینک‌ها و صفحات مطرح نمی‌شود.

## 2026-11-30 — Review آرشیا و ادامه وابستگی Blog Hub
- کامنت Review آرشیا در [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13#issuecomment-7270592716) و کامنت متناظر در #12 خوانده شد.
- تصمیم مدیریت: بسته baseline و بررسی محدود بک‌آپ بدون Patch فعلی پذیرفتنی است؛ این پذیرش مرحله‌ای است، نه تأیید کامل بک‌آپ/restore و نه مجوز Production.
- کاندید canonical همچنان منتفی است؛ snapshot سه URL در 2026-11-29 برای هر سه HTTP 200، بدون redirect و یک self-canonical ثبت کرده است.
- گام بعدی، دریافت و بررسی وابستگی‌های واقعی Blog Hub، به‌ویژه blogmaker/posts.json، ثبت Known-good و بازسازی read-only محلی است.
- ZIP زیرمجموعه Task 12 فاقد blogmaker/posts.json و پوشه runtime است؛ آرشیو کامل Git LFS در این اجرا قابل استخراج نیست. بنابراین بازسازی runtime و تعیین Known-good کامل فعلاً مسدود است.
- Issue #15 مرجع ممیزی گسترده است؛ baseline سه URL reuse می‌شود و اسکن تکراری انجام نمی‌شود.
- هیچ restore آزمایشی، تغییر Production یا انتشار انجام نشده است. برای ادامه به فایل‌های runtime واقعی از بک‌آپ کامل، با حذف هرگونه secret/داده مشتری، نیاز است.
