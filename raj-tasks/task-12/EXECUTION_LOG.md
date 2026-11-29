# Execution Log — Task 12

## 2026-11-29 — شروع کار و بررسی مراجع
- Issue #12 و کامنت آرشیا خوانده شد.
- Issue #13 برای معیارهای پذیرش/rollback و Issue #15 برای محدوده مأموریت مادر و جلوگیری از دوباره‌کاری بررسی شد.
- تأیید شد #15 اسکن گسترده تا ۵۰۰ URL را پوشش می‌دهد و #12 باید بسته محدود شواهد زیرساخت باشد.
- مخزن `iemawant/development` و شاخه `main` بررسی شد؛ سورس اصلی سایت در این مخزن موجود نیست.
- الگوی Task 8، Task 9 و Task 10 برای ساختار مستندات بررسی شد.
- Task 10 و Task 11 تغییر داده نشدند.

## 2026-11-29 — استخراج شواهد موجود
- Issue #6 به‌عنوان گزارش تاریخی QA مورخ 2026-11-26 بررسی شد.
- در آن گزارش برای `https://rajtm.ir/blog.html` و `https://rajtm.ir/blog/business-growth-barriers.html` پاسخ HTTP 200، final URL یکسان با URL گزارش‌شده و self-canonical گزارش شده است.
- داده خام هدرها، مقدار دقیق canonical و redirect hopها در متن قابل بازیابی Issue ثبت نشده است؛ از ثبت مقادیر ساختگی خودداری شد.
- Issue #5 و پرونده Q-001 بررسی شد؛ URL در پرونده گذشته‌نگر «پیشنهادی اولیه» توصیف شده، در حالی که #6 آن را در گزارش QA زنده استفاده کرده است.
- URL دقیق Work در منابع قابل دسترسی یافت نشد.

## 2026-11-29 — تلاش برای تست زنده
- واکشی `https://rajtm.ir/`، `/blog.html` و URL Q-001 از ابزار مرور وب با پیام inaccessible/internal error مواجه شد.
- درخواست مستقیم از محیط اجرای پشتیبان برای صفحات مذکور و دو مسیر کاندید Work با خطای `Temporary failure in name resolution` متوقف شد.
- چون DNS resolve نشد، هیچ پاسخ HTTP، redirect، canonical یا header جاری از این تلاش به دست نیامد.
- مسیرهای `/work.html` و `/work/` صرفاً برای تشخیص احتمالی در درخواست آزمایشی بررسی شدند؛ هیچ‌کدام به‌عنوان URL معتبر Work ثبت یا تأیید نشده‌اند.

## 2026-11-29 — ایجاد بسته مستندات
- شاخه مستقل `task-12-infrastructure-baseline` از `main` ایجاد شد.
- فایل‌های گزارش خط پایه، نیازمندی‌ها، رویه backup/rollback، پیشنهاد اصلاح و برنامه تست، ماتریس شواهد و وضعیت Preview در `raj-tasks/task-12/` آماده شدند.
- هیچ فایل Production یا تنظیمات سایت تغییر نکرد.
- هیچ بک‌آپ واقعی دریافت، بازبینی یا restore نشده؛ رویه فقط مستند شده است.
- هیچ تست before/after در Preview انجام نشده؛ Preview و سورس واقعی ارائه نشده‌اند.
- Issue #12، #13، #15 و وضعیت برد تغییر داده نشده‌اند.

## موارد باز
1. دریافت URL قطعی Work.
2. دریافت سورس واقعی یا دسترسی به فایل‌های مربوطه و مرجع نسخه سالم.
3. دریافت Preview قابل دسترسی یا HTML خام و داده Network برای سه صفحه.
4. اجرای تست واقعی قبل/بعد و ثبت خروجی خام headers/redirect/canonical.
5. تأیید دامنه اصلاح توسط آرشیا در #13.
6. تصمیم مدیریت درباره زمان و مجوز استقرار؛ بدون آن Production تغییر نمی‌کند.

## محدودیت ادعا
این گزارش «خط پایه مستند از شواهد موجود» است، نه گزارش اندازه‌گیری جاری. هر موردی که تست نشده صریحاً تست‌نشده/نامشخص باقی مانده است.


## 2026-11-29 — تکمیل ورودی‌های کاربر و بررسی مخزن raj-asset
- کاربر URL دقیق Work را تأیید کرد: `https://rajtm.ir/work.html`.
- سه URL ارائه‌شده به‌عنوان Preview ثبت شدند:
  - `https://rajtm.ir/work.html`
  - `https://rajtm.ir/blog.html`
  - `https://rajtm.ir/blog/business-growth-barriers.html`
- مخزن `iemawant/raj-asset` و درخت `main` بررسی شد؛ مسیر `mother-website/backup-Nov-28-2026-1.tar.gz` وجود دارد.
- `mother-website/.gitattributes` تأیید می‌کند فایل‌های بک‌آپ ۴ و ۲۸ نوامبر Git LFS هستند.
- GitHub connector فایل را به‌صورت LFS pointer بازگرداند، نه آرشیو واقعی. Pointer:
  - OID: `sha256:69949e3ab76758784999dd92fb7ac89d263b63625a481123adc29887389ade27`
  - Size: `175,581,551 bytes`
  - Git blob SHA (pointer): `748928ec5ccaa0c8361390113e9e7e765dd4641f`
- تلاش واکشی مستقیم `media.githubusercontent.com` از کانکتور با محدودیت دامنه مجاز GitHub رد شد. بنابراین محتویات tar.gz هنوز استخراج یا بررسی نشده‌اند.
- بازکردن هر سه URL از ابزار وب با `DisabledError` شکست خورد؛ این وضعیت به معنی down بودن سایت نیست و هیچ HTTP status/header جاری به دست نیامد.
- نتیجه: URL Work و مرجع نسخه ۲۸ نوامبر ثبت شدند؛ اما بررسی سورس و بک‌آپ واقعی، تست HTTP جاری و Preview همچنان مسدودند.


## 2026-11-29 — بررسی خروجی HTTP و زیرمجموعه بک‌آپ کاربر
- ZIP خروجی PowerShell (task12-evidence.zip) باز شد؛ هر سه URL با HTTP 200، صفر redirect و final URL برابر URL درخواست‌شده گزارش شده‌اند.
- HTML زنده هر سه صفحه بررسی شد؛ هرکدام دقیقاً یک canonical self-referential دارند.
- headers مشاهده‌شده و SHA-256 HTMLها در evidence/live-http-capture.md ثبت شدند.
- ZIP زیرمجموعه بک‌آپ (task12-backup-subset.zip) باز شد؛ 113 ورودی و 33,204,322 بایت.
- SHA-256 آرشیو: eecb3aa742f78627cef271a6593eaa9a0b993798af528c596fc8597dab573a3e.
- work.html و blog/business-growth-barriers.html بک‌آپ با HTML زنده متناظر بایت‌به‌بایت یکسان‌اند.
- Blog Hub بک‌آپ با خروجی زنده متفاوت است. .htaccess داخل ZIP قانون rewrite از blog.html به blog.php دارد؛ فعال‌بودن این قانون در لایه وب‌سرور Production مستقلاً تأیید نشده است. blog.php وابسته به blogmaker/posts.json است که در ZIP نیست.
- blog.html استاتیک بک‌آپ دو canonical دارد و به assets/js/blog-pagination.js ارجاع می‌دهد که در ZIP نیست؛ HTML زنده یک canonical دارد و این فایل JS را ارجاع نمی‌دهد.
- کاندید قبلی اصلاح canonical متوقف شد؛ چون HTML زنده هر سه صفحه canonical یکتا و self-referential دارد.
- هیچ Patch یا Restore در Preview/Production اجرا نشده است. اقدام بعدی محدود به دریافت وابستگی‌های مفقود Blog Hub و تأیید مسیر runtime در Preview است.
