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
- در وضعیت ثبت‌شده در 2026-11-29، تست before/after در Preview و restore آزمایشی انجام نشده بود؛ این گزاره تاریخی است. Restore واقعی Production در 2026-12-02 بعداً انجام شد و در بخش انتهایی همین لاگ ثبت شده است.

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
- کاربر اعلام کرد نسخه محلی از طریق XAMPP روی localhost اجرا می‌شود.
- مسیرهای `/blog.html` و `/blog.php` صفحه فهرست وبلاگ را نمایش می‌دهند.
- کاربر بازشدن کامل یک مقاله، عملکرد صفحه دوم Pagination و نمایش صحیح تصاویر/استایل صفحه مقاله را تأیید کرد.
- این موارد به‌عنوان **تأیید دستی کاربر** ثبت شدند؛ screenshot، HAR، headers یا تست خودکار ارائه نشده است.
- هیچ فایل یا تنظیمی در Production تغییر نکرده است.

## 2026-12-01 — PHP lint و بررسی canonical محلی (تأیید کاربر)
- PHP CLI نسخه 8.2.12 گزارش شد.
- `php -l` روی `blog.php` و سه فایل PHP داخل `blogmaker` اجرا شد؛ هر چهار فایل بدون خطای syntax بودند.
- کاربر تأیید کرد در هر یک از دو صفحه محلی دقیقاً یک canonical با syntax خام و مقصد صحیح وجود دارد:
  - مقاله: `https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html`
  - فهرست: `https://rajtm.ir/blog.html`
- نگرانی قبلی ناشی از اشتباه کپی‌کردن متن در چت بود؛ HTML صحیح بود و اصلاحی لازم نشد.
- جزئیات در [شاهد PHP و Canonical](evidence/local-php-and-canonical-check-2026-12-01.md) ثبت شده است.

## 2026-12-01 — تست بدون JavaScript (تأیید کاربر)
- کاربر در Chrome گزینه Disable JavaScript را فعال و صفحه محلی Blog Hub را reload کرد.
- فهرست وبلاگ و مقاله‌ها بدون JavaScript بارگذاری شدند.
- مقاله با محتوای کامل باز شد.
- Pagination نمایش داده نشد و همه مقاله‌ها در یک صفحه قرار گرفتند؛ چون Pagination فعلی با JavaScript ساخته شده است.
- این رفتار به‌عنوان fallback مورد انتظار ثبت شد: دسترسی به محتوا حفظ می‌شود اما صفحه‌بندی در حالت JS-off وجود ندارد.
- نتیجه به‌عنوان **تأیید دستی کاربر** ثبت شده است؛ screenshot یا تست خودکار ارائه نشده.
- شاهد: [تست JS-off](evidence/local-js-disabled-test-2026-12-01.md).

## 2026-12-02 — DOM baseline و شمارش مقاله‌ها (گزارش مستقیم کاربر)
- کاربر تأیید کرد منبع محلی مورد آزمون همان `C:\\xampp\\htdocs\\rajtm` است.
- از `blogmaker/posts.json` تعداد 11 رکورد و 11 URL یکتا استخراج شد؛ خروجی URLها به فایل Desktop با نام `article-urls.txt` ذخیره شد.
- در `http://localhost/blog.html` خروجی Console کاربر: 11 article element و 11 لینک یکتای مقاله.
- شمارش نهایی Console: total=11، visible=6، hidden=5، pagination=`صفحه 1 از 2` و canonical=`https://rajtm.ir/blog.html`.
- کاربر HTML کامل `document.documentElement.outerHTML` را در مکالمه paste کرد؛ HTML نشان می‌داد 11 کارت در DOM وجود دارد و 5 کارت در صفحه اول hidden هستند.
- این اطلاعات در [local-blog-hub-initial-baseline-2026-12-02.md](evidence/local-blog-hub-initial-baseline-2026-12-02.md) ثبت شد.
- **محدودیت artifact:** ذخیره مستقل `blog-hub-initial.html` هنوز از سوی کاربر تأیید نشده؛ raw HTTP response و screenshot موبایل نیز هنوز تحویل نشده‌اند. بنابراین آن‌ها completed محسوب نمی‌شوند.

## 2026-12-02 — بسته مستندات و مسیرهای باز
- گزارش تجمیعی تحویل در [DELIVERY_REPORT_2026-12-02.md](DELIVERY_REPORT_2026-12-02.md) ساخته شد.
- روش تهیه Known-good، SHA-256 و restore مستقل در [known-good-restore-status-2026-12-02.md](evidence/known-good-restore-status-2026-12-02.md) ثبت شد؛ اجرای واقعی هنوز باز است.
- برنامه تست پنل و یکپارچگی داده در [admin-security-test-plan-2026-12-02.md](evidence/admin-security-test-plan-2026-12-02.md) ثبت شد؛ هیچ runtime test هنوز اجرا نشده است.
- قالب خالی manifest در [known-good-manifest-template.csv](evidence/known-good-manifest-template.csv) اضافه شد؛ این فایل هنوز داده hash ندارد.
- در آن مقطع هیچ فایل Production تغییر نکرده بود و Restore واقعی/آزمایشی هنوز گزارش نشده بود؛ وضعیت Restore واقعی در بخش 2026-12-02 به‌روزرسانی شده است.

## موارد باز
1. ذخیره فایل HTML اولیه، raw HTTP response و screenshot موبایل.
2. inventory کامل runtime و ثبت SHA-256 فایل‌های انتخاب‌شده.
3. Restore آزمایشی روی کپی مستقل، مقایسه hash و smoke test.
4. تست پنل و CSRF فقط با حساب آزمایشی.
5. آزمون کنترل‌شده سناریوی شکست حذف HTML و بررسی یکپارچگی JSON.
6. جمع‌بندی نتایج و Review نهایی آرشیا.

## محدودیت و خط قرمز
- پنل مدیریتی، CSRF و سناریوی شکست حذف هنوز اجرا نشده‌اند؛ Restore واقعی Production بعداً انجام شده، اما Restore مستقل همچنان باز است.
- تست JS-off، PHP lint، canonical، smoke test و DOM baseline از گزارش مستقیم کاربر ثبت شده‌اند؛ دستیار آن‌ها را مستقلاً اجرا نکرده است.
- HTML source در مکالمه paste شده، اما فایل capture مستقل و raw HTTP capture هنوز ثبت نشده‌اند.
- در آن مقطع هیچ Restore/rollback/deploy انجام نشده بود؛ Restore واقعی Production در 2026-12-02 بعداً اجرا و تأییدیه پشتیبانی ثبت شد.
- Issue #12 تا تکمیل موارد باز و پذیرش نهایی آرشیا باز می‌ماند.


## 2026-12-02 — ثبت سازوکار بک‌آپ نت‌افراز و خروجی‌های محلی
- مالک اعلام کرد نت‌افراز حداقل هفته‌ای دو بار از کل حساب هاست به‌صورت خودکار بک‌آپ می‌گیرد و مالک نیز هفته‌ای یک بار Full Account Backup دستی تهیه می‌کند.
- پوشش اعلام‌شده شامل شاخه‌های `imap`، `domains` و `backup` و زیرشاخه‌هاست؛ دامنه اصلی و زیردامنه‌ها در `domains` قرار دارند.
- مالک اعلام کرد Restore هم از پنل توسط خودش و هم با تحویل فایل به پشتیبانی نت‌افراز ممکن است.
- این اطلاعات به‌عنوان رویه عملیاتی اعلام‌شده توسط مالک ثبت شدند؛ Restore آزمایشی اجرا نشده و صحت بازیابی مستقلاً آزموده نشده است.
- [سند شواهد بک‌آپ و بازیابی نت‌افراز](evidence/netafraz-backup-and-restore-2026-12-02.md) و [رویه backup/rollback](deliverables/backup-and-rollback.md) به‌روزرسانی شدند.
- Inventory محلی: 3,910 فایل، 188.05 MB. SHA-256 manifest: 317 فایل پردازش‌شده، 0 خطا. هر دو در evidence قرار گرفتند؛ manifest یک subset است و هنوز Known-good کامل runtime محسوب نمی‌شود.
- Restore مستقل، تست پنل/CSRF و failure mode همچنان باز هستند. Restore واقعی Production بعداً انجام شد؛ هیچ تغییر کد یا Deploy در Production انجام نشده است.


## 2026-12-02 — ثبت Restore واقعی روی Production
- مالک تأیید کرد فایل بک‌آپ موجود را روی هاست اصلی بازیابی کرده است.
- پس از بازیابی، سایت بدون مشکل بالا آمده و طبق بررسی مالک همه‌چیز درست کار کرده است.
- مالک برای بررسی سلامت بازیابی با پشتیبانی نت‌افراز تماس گرفته و طبق اعلام او پشتیبانی نیز سلامت Restore را تأیید کرده است.
- طبقه‌بندی صحیح نتیجه: **Restore واقعی روی Production — موفق طبق گزارش مالک و تأیید اعلام‌شده پشتیبانی**؛ این کار Restore آزمایشی روی کپی جداگانه نبوده است.
- هنوز فایل/شماره تیکت پشتیبانی، تاریخ دقیق بک‌آپ و Restore، لاگ عملیات و چک‌لیست آزمون پس از Restore در مخزن ثبت نشده‌اند.
- RTO/RPO و صحت تک‌تک اجزای هاست به‌صورت کمی اندازه‌گیری نشده‌اند.
- هیچ Restore جدید یا تغییر Production در این مرحله انجام نشد.


## تأییدیه مکتوب پشتیبانی نت‌افراز — 2026-12-02
متن کامل پیام پشتیبانی که موفقیت بازیابی بک‌آپ، بررسی سلامت سایت و موفقیت تست‌های عملکردی را اعلام می‌کند، در [این سند شواهد](../evidence/netafraz-support-restore-confirmation-2026-12-02.md) ثبت شده است. این تأییدیه به‌عنوان مدرک مکتوب ارائه‌شده توسط مالک ثبت می‌شود؛ جزئیات تست‌ها و RTO/RPO در پیام مشخص نشده‌اند.


## 2026-12-02 — Inventory، SHA-256 و تأیید Restore نت‌افراز
- کاربر گزارش PowerShell را ارائه کرد: inventory کل پروژه شامل 3,910 فایل با حجم 188.05 MB.
- SHA-256 manifest برای 317 فایل با 0 خطا تولید شد؛ این مجموعه subset انتخاب‌شده است و نباید به‌عنوان پوشش کامل runtime معرفی شود.
- کاربر تأیید کرد بک‌آپ موجود را روی هاست اصلی Production بازیابی کرده، سایت بدون مشکل بالا آمده و پشتیبانی نت‌افراز سلامت بازیابی را بررسی و تأیید کرده است.
- متن کامل پاسخ پشتیبانی در [netafraz-support-restore-confirmation-2026-12-02.md](evidence/netafraz-support-restore-confirmation-2026-12-02.md) ثبت شد.
- این Restore واقعی Production است؛ اما Restore آزمایشی روی کپی مستقل، مقایسه hash منبع/کپی و Smoke Test روی کپی هنوز انجام نشده‌اند.
- تست‌های runtime پنل (عدم دسترسی، CSRF نامعتبر، POST) و failure mode حذف HTML نیز هنوز اجرا نشده‌اند؛ برنامه آزمون در [admin-security-test-plan-2026-12-02.md](evidence/admin-security-test-plan-2026-12-02.md) موجود است.
- بسته مستندات و شواهد برای Review آرشیا آماده شد. هیچ کد یا Deploy در Production تغییر نکرده است.