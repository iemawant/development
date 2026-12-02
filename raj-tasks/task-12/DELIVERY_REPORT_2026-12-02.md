# گزارش تجمیعی تحویل Task 12 — ۲ دسامبر ۲۰۲۶

**مسیر:** `raj-tasks/task-12/`  
**Issue:** [#12 — زیرساخت فنی راژ](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12)  
**معیار پذیرش و تصمیم Production:** [#13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13)  
**مأموریت مادر و اولویت بعدی:** [#15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**شاخه:** `task-12-infrastructure-baseline`  
**محیط آزمون:** XAMPP / localhost در مسیر محلی `C:\\xampp\\htdocs\\rajtm`  
**وضعیت کلی:** تحویل مرحله‌ای مستندات و Front-end baseline؛ آزمون Restore و امنیت پنل هنوز تکمیل نشده است.

---

## 1. خلاصه مدیریتی

در Task 12 خط پایه HTTP سه صفحه Production ثبت شده، بسته اختصاصی Blog Hub و تطبیق ۱۱ مقاله بررسی شده و نسخه محلی Blog Hub در XAMPP توسط کاربر smoke-test شده است. نتایج گزارش‌شده شامل نمایش فهرست، بازشدن محتوای کامل مقاله، Pagination در حالت JavaScript روشن، نمایش تصاویر و CSS، PHP lint، canonical صحیح و دسترسی محتوای مقاله در حالت JavaScript خاموش است.

در ۲ دسامبر، بررسی DOM صفحه `http://localhost/blog.html` نیز انجام شد: ۱۱ کارت مقاله در DOM وجود دارد؛ ۶ کارت در صفحه اول قابل مشاهده و ۵ کارت مخفی‌اند؛ صفحه‌بندی «صفحه ۱ از ۲» است و canonical برابر `https://rajtm.ir/blog.html` گزارش شده است. همچنین ۱۱ URL یکتای مقاله از `blogmaker/posts.json` استخراج و شمارش شده‌اند.

**محدودیت مهم:** خروجی کامل DOM در گفت‌وگو ارائه شد، اما فایل capture مستقل آن و پاسخ خام HTTP هنوز به‌صورت فایل شاهد ذخیره و به مخزن اضافه نشده‌اند. تصویر موبایل نیز هنوز تحویل نشده است. بنابراین این موارد به‌عنوان شواهد متنی/گزارش‌شده ثبت می‌شوند، نه فایل artifact مستقل.

تا زمان تهیه این گزارش:
- کاربر inventory کل پروژه (3,910 فایل / 188.05 MB) و SHA-256 manifest برای 317 فایل با 0 خطا تولید کرده است؛ این manifest subset است و هنوز پوشش کامل runtime را ثابت نمی‌کند.
- Restore واقعی بک‌آپ روی هاست اصلی Production توسط مالک انجام شده و سایت بدون مشکل بالا آمده است؛ پشتیبانی نت‌افراز نیز موفقیت Restore، بررسی سلامت سایت و تست‌های عملکردی خود را کتبی تأیید کرده است. Restore آزمایشی روی کپی مستقل هنوز اجرا نشده است.
- تست‌های عدم دسترسی، CSRF نامعتبر، POST و شکست حذف HTML هنوز اجرا نشده‌اند.
- هیچ تغییر کد یا Deploy در Production انجام نشده است. Restore واقعی Production انجام شده و تأییدیه کتبی پشتیبانی در مخزن ثبت شده است.
- هیچ Patch کدی برای سایت پیشنهاد یا اعمال نشده؛ canonicalها صحیح‌اند و موردی برای اصلاح آن‌ها اثبات نشده است.

## 2. نتایج و وضعیت معیارها

| حوزه | نتیجه | مبنای نتیجه / محدودیت |
|---|---|---|
| HTTP baseline: Work، Blog Hub، Q-001 | PASS در snapshot محدود | سه URL در ۲۹ نوامبر HTTP 200، بدون redirect، final URL برابر درخواست و یک canonical self-referential داشتند؛ جزئیات در `evidence/live-http-capture.md`. |
| بررسی ZIP اختصاصی Blog Hub | PASS برای inventory ایستا | ۲۱ ورودی؛ ۱۱ رکورد `posts.json` و ۱۱ فایل HTML متناظر؛ ZIP شامل shared assets کامل نیست. |
| فهرست محلی Blog Hub | PASS طبق گزارش کاربر | `/blog.html` و `/blog.php` نمایش داده شدند. |
| مقاله و صفحه دوم Pagination | PASS طبق گزارش کاربر | مقاله کامل باز شد؛ صفحه دوم در حالت JS روشن کار کرد. |
| تصاویر و CSS مقاله | PASS طبق گزارش کاربر | نمایش صحیح تأیید شد؛ screenshot مستقل هنوز در بسته شواهد نیست. |
| PHP lint | PASS طبق گزارش کاربر | PHP CLI 8.2.12؛ چهار فایل PHP بدون خطای syntax. |
| Canonical محلی | PASS طبق گزارش کاربر | در صفحه فهرست و مقاله، یک canonical با syntax و مقصد صحیح. |
| رفتار JS-off | PASS با محدودیت شناخته‌شده | فهرست و محتوای کامل مقاله در دسترس است؛ Pagination غیرفعال و همه مقاله‌ها یکجا نمایش داده می‌شوند. |
| DOM baseline مورخ ۲ دسامبر | PASS طبق خروجی Console کاربر | total=11، visible=6، hidden=5، صفحه ۱ از ۲، canonical صحیح. |
| استخراج URLهای مقاله | PASS طبق خروجی PowerShell کاربر | ۱۱ رکورد و ۱۱ URL یکتا از `blogmaker/posts.json`. |
| ذخیره فایل HTML اولیه و raw HTTP response | باز | HTML کامل در چت paste شده؛ ذخیره فایل و raw response هنوز تأیید نشده است. |
| تصویر موبایل | باز | فایل screenshot در مخزن موجود نیست. |
| Inventory کل پروژه | انجام شد | 3,910 فایل / 188.05 MB؛ خروجی کاربر. |
| SHA-256 manifest | انجام شد، محدود | 317 فایل / 0 خطا؛ subset، نه پوشش کامل runtime. |
| Known-good کامل فایل‌های runtime | باز | scope runtime و hash همه وابستگی‌ها هنوز تکمیل نشده. |
| Restore واقعی Production | انجام شد | مالک انجام داده؛ پشتیبانی نت‌افراز موفقیت و تست‌های عملکردی را کتبی تأیید کرده است. |
| Restore آزمایشی روی کپی مستقل و مقایسه hash | باز | هنوز اجرا نشده؛ باید فقط روی کپی مستقل انجام شود. |
| تست امنیت پنل و سناریوی شکست حذف | باز | هنوز اجرا نشده؛ فقط static review قبلی انجام شده است. |
| اصلاح کد / Patch | فعلاً لازم نیست | canonical صحیح است و نقص قابل اصلاح با شواهد فعلی اثبات نشده است. |
| Production change / deploy | انجام نشده | هیچ مجوزی صادر نشده است. |

## 3. فهرست ۱۱ URL یکتای مقاله

این فهرست از `blogmaker/posts.json` در نسخه محلی استخراج و تعداد آن با PowerShell برابر ۱۱ تأیید شده است:

1. `https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html`
2. `https://rajtm.ir/blog/business-development-transformation-signs.html`
3. `https://rajtm.ir/blog/business-growth-barriers.html`
4. `https://rajtm.ir/blog/website-customer-acquisition-conversion-guide.html`
5. `https://rajtm.ir/blog/business-process-automation-guide.html`
6. `https://rajtm.ir/blog/crm-what-is-when-business-needs-it.html`
7. `https://rajtm.ir/blog/logo-visual-identity-branding-difference.html`
8. `https://rajtm.ir/blog/business-website-type-guide.html`
9. `https://rajtm.ir/blog/hazine-tarahi-site.html`
10. `https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html`
11. `https://rajtm.ir/blog/menu-online-ya-site-cafe.html`

## 4. تفسیر DOM و Pagination

خروجی Console گزارش‌شده در ۲ دسامبر:

- `total: 11`
- `visible: 6`
- `hidden: 5`
- `pagination: صفحه 1 از 2`
- `canonical: https://rajtm.ir/blog.html`

تفسیر: ۱۱ کارت در DOM حاضرند؛ منطق صفحه‌بندی JavaScript در صفحه اول ۶ کارت را نمایش و ۵ کارت را مخفی می‌کند. این نتیجه با `POSTS_PER_PAGE = 6` و دو صفحه برای ۱۱ مقاله سازگار است. canonical صفحه فهرست نیز به URL Production مورد انتظار اشاره می‌کند.

## 5. Known-good و Restore

### Restore واقعی Production — تکمیل‌شده
مالک اعلام کرده بک‌آپ موجود را روی هاست اصلی بازیابی کرده؛ سایت بدون مشکل بالا آمده و پشتیبانی نت‌افراز نیز در پیام مکتوب، موفقیت بازیابی، بررسی سلامت سایت و موفقیت تست‌های عملکردی خود را تأیید کرده است. متن کامل در [سند تأییدیه پشتیبانی](evidence/netafraz-support-restore-confirmation-2026-12-02.md) ثبت شده است. این مدرک مربوط به Restore واقعی Production است و نباید با Restore آزمایشی روی کپی مستقل اشتباه شود.

### Inventory و SHA-256 ارائه‌شده
Inventory کل پروژه شامل 3,910 فایل و 188.05 MB است. Manifest هش شامل 317 فایل پردازش‌شده با صفر خطاست؛ چون subset انتخاب‌شده است، هنوز Known-good کامل مجموعه runtime Blog Hub محسوب نمی‌شود.

### آزمون کپی مستقل — باز

نسخه محلی فعلی در مسیر `C:\\xampp\\htdocs\\rajtm` به‌عنوان منبع candidate برای تهیه Known-good انتخاب شده است؛ کاربر تأیید کرده این همان نسخه‌ای است که تست‌های محلی روی آن انجام شده‌اند.

اما تا زمانی که inventory کامل فایل‌های runtime، manifest دارای SHA-256، کپی مستقل و آزمون restore ثبت نشوند، این نسخه را نباید «Known-good تأییدشده با قابلیت Restore اثبات‌شده» نامید.

فایل‌های لازم باید با بررسی واقعی ساختار پروژه شناسایی شوند و حداقل شامل `blog.php`، `blogmaker/posts.json`، ۱۱ HTML مقاله و asset/configهای runtime لازم باشند. فایل‌های حاوی secret، credential یا داده شخصی نباید وارد Git شوند.

راهنمای اجرا: [Known-good / Restore status](evidence/known-good-restore-status-2026-12-02.md)  
قالب manifest: [known-good-manifest-template.csv](evidence/known-good-manifest-template.csv)

## 6. تست پنل مدیریت و یکپارچگی داده

بررسی ایستای قبلی نشان داده است که مسیر پنل به `AUTH_TYPE=Basic` و `REMOTE_USER=rajblog`، session و CSRF وابستگی دارد. تنظیم Basic Auth در ZIP اختصاصی موجود نیست و ممکن است در والد یا تنظیمات وب‌سرور تعریف شده باشد؛ این موضوع هنوز با اجرای محلی تأیید نشده است.

همچنین در مسیر حذف مقاله، ابتدا JSON ذخیره و سپس HTML حذف می‌شود. در صورت شکست unlink ممکن است رکورد JSON حذف شده باشد ولی فایل HTML باقی بماند. این یک failure mode محتمل در static review است و هنوز با تست کنترل‌شده بازتولید نشده است.

راهنمای آزمون ایمن: [Admin security test plan](evidence/admin-security-test-plan-2026-12-02.md)

## 7. اصلاح پیشنهادی و تصمیم فعلی

در شواهد موجود، canonical صفحه Blog Hub و مقاله نمونه صحیح هستند؛ بنابراین تغییر canonical یا Patch حدسی توجیه ندارد. همچنین هنوز before/after قابل اجرا روی Preview/Staging آنلاین وجود ندارد؛ راژ طبق اعلام کاربر فقط Production اصلی دارد و XAMPP محیط توسعه/آزمون محلی است.

هرگونه اصلاح احتمالی باید پس از بازتولید نقص روی کپی محلی/آزمایشی، با Diff محدود، آزمون before/after و برنامه بازگشت ارائه شود. این گزارش هیچ مجوزی برای تغییر Production ایجاد نمی‌کند.

## 8. کارهای باقیمانده و قدم بعدی

1. تکمیل و ذخیره HTML اولیه، raw HTTP response و screenshot موبایل در پوشه evidence.
2. شناسایی فایل‌های runtime و تکمیل SHA-256 manifest.
3. ساخت کپی مستقل و اجرای restore روی همان کپی؛ مقایسه hash و smoke test.
4. اجرای تست‌های پنل و failure mode فقط با حساب/داده آزمایشی و روی کپی ایزوله.
5. ثبت هر نتیجه با سه فیلد «انجام شد / ایراد / مانع»، فایل شاهد و قدم بعد.
6. ارسال همین بسته برای Review آرشیا؛ پس از آن تمرکز اصلی به Issue #15 منتقل شود.

## 9. مرزهای ایمنی و وضعیت تأیید

- Production دست‌نخورده باقی مانده است.
- از حساب واقعی یا داده اصلی برای تست پنل استفاده نشود.
- Restore فقط روی کپی مستقل انجام شود.
- فایل‌های دارای رمز، token، secret یا اطلاعات شخصی در مخزن commit نشوند.
- گزارش‌های تست دستی به‌صراحت با عنوان «تأیید/گزارش کاربر» شناخته می‌شوند و ادعای اجرای مستقل توسط دستیار ندارند.
- Issue #12 باز می‌ماند و این بسته به‌معنی Done یا تأیید نهایی نیست؛ تصمیم نهایی با Review آرشیا است.


## به‌روزرسانی 2026-12-02 — بک‌آپ نت‌افراز و manifest محلی

مالک اعلام کرد نت‌افراز از کل حساب هاست حداقل هفته‌ای دو بار بک‌آپ خودکار می‌گیرد و مالک نیز هفته‌ای یک بار Full Account Backup دستی تهیه می‌کند. پوشش اعلام‌شده شامل `imap`، `domains` و `backup` و زیرشاخه‌هاست. بازیابی هم از پنل توسط مالک و هم با تحویل فایل به پشتیبانی نت‌افراز امکان‌پذیر است. این موارد به‌عنوان اعلام مالک ثبت شده‌اند؛ Restore آزمایشی انجام نشده است.

- Inventory پروژه: 3,910 فایل / 188.05 MB.
- SHA-256 manifest: 317 فایل پردازش‌شده / 0 خطا؛ این manifest یک subset است و به‌تنهایی Known-good کامل runtime را ثابت نمی‌کند.
- [سند شواهد بک‌آپ نت‌افراز](evidence/netafraz-backup-and-restore-2026-12-02.md)
- [Inventory CSV](evidence/rajtm-file-inventory.csv)
- [SHA-256 CSV](evidence/rajtm-sha256-manifest.csv)

**موارد باز:** Restore آزمایشی روی کپی مستقل، تکمیل scope Known-good runtime، تست پنل/CSRF و failure mode. Restore واقعی Production انجام شده و تأییدیه کتبی پشتیبانی در سند شواهد ثبت شده است؛ هیچ تغییر کد یا Deploy در Production انجام نشده است.


## اصلاح وضعیت Restore — ۲ دسامبر ۲۰۲۶

مالک گزارش کرد فایل بک‌آپ موجود را شخصاً روی هاست اصلی Production بازیابی کرده است. پس از Restore، سایت بدون مشکل بالا آمده و طبق بررسی مالک عملکرد آن صحیح بوده است. مالک همچنین با پشتیبانی نت‌افراز تماس گرفته و طبق اعلام او پشتیبانی سلامت بازیابی را تأیید کرده است.

این نتیجه باید به‌درستی به‌عنوان **Restore واقعی روی Production، موفق طبق گزارش مالک و تأیید اعلام‌شده پشتیبانی** ثبت شود؛ نه به‌عنوان Restore آزمایشی روی کپی مستقل. پاسخ/شماره تیکت پشتیبانی، تاریخ و شناسه دقیق نسخه بک‌آپ، لاگ عملیات و چک‌لیست تست پس از بازیابی هنوز به‌صورت مدرک قابل ارجاع به ریپو پیوست نشده‌اند. RTO/RPO نیز اندازه‌گیری نشده است.


## تأییدیه مکتوب پشتیبانی نت‌افراز — 2026-12-02
متن کامل پیام پشتیبانی که موفقیت بازیابی بک‌آپ، بررسی سلامت سایت و موفقیت تست‌های عملکردی را اعلام می‌کند، در [این سند شواهد](../evidence/netafraz-support-restore-confirmation-2026-12-02.md) ثبت شده است. این تأییدیه به‌عنوان مدرک مکتوب ارائه‌شده توسط مالک ثبت می‌شود؛ جزئیات تست‌ها و RTO/RPO در پیام مشخص نشده‌اند.
