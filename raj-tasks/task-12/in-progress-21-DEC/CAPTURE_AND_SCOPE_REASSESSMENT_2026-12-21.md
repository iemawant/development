# Task 12 — بازبینی مجدد شواهد Capture و تعیین دامنه ادامه کار
تاریخ: 2026-12-21
وضعیت: تحلیل شواهد GitHub؛ بدون تغییر Source، تنظیمات Apache، Production یا Issue.

## 1) نتیجه قطعی Capture ارائه‌شده

فایل `Task12-Capture-2026-12-21/capture-summary.csv` و سه فایل `*-curl-meta.txt` بررسی شدند.

| درخواست اولیه | HTTP نهایی | URL نهایی | Redirect | اندازه پاسخ |
|---|---:|---|---:|---:|
| `http://localhost/blog.html` | 200 | `https://rajtm.ir/blog.html` | 1 | 41,633 bytes |
| `http://localhost/blog.php` | 200 | `https://rajtm.ir/blog.php` | 1 | 41,633 bytes |
| `http://localhost/blog/why-smaller-competitors-get-more-customers.html` | 200 | `https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html` | 1 | 51,133 bytes |

هر سه CurlExitCode برابر صفر است؛ این فقط موفقیت curl در دریافت پاسخ نهایی را نشان می‌دهد، نه محلی بودن پاسخ.

SHA-256 ثبت‌شده:
- Blog HTML: `53455D94E900CF4DF3A330C406E7E20B63513BCCD1E4DFF58C40E52A9E255AEA`
- Blog PHP: همان مقدار؛ بنابراین دو Body ذخیره‌شده یکسان‌اند.
- مقاله: `6614A637E6DF34D38F200753AFA3B6E9DC5100B70FB22840DFCAA95C6BDB8BDE`

**نتیجه T12-06:** این بسته Raw response و headerهای درخواست را دارد، اما چون هر سه درخواست از localhost به Production ریدایرکت شده‌اند، شرط «Capture از XAMPP محلی» را برآورده نمی‌کند. این پاسخ‌ها نباید به‌عنوان شاهد Local ثبت شوند.

## 2) علت Redirect و تصمیم کم‌ریسک

خروجی بررسی مالک از `C:\xampp\htdocs\rajtm\.htaccess` نشان داد این قانون وجود دارد:

```apache
RewriteCond %{HTTP_HOST} ^www\.rajtm\.ir$ [NC,OR]
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://rajtm.ir%{REQUEST_URI} [R=301,L,NE]
```

با توجه به اینکه شرط دوم برای هر درخواست HTTP برقرار است، انتقال درخواست HTTP به HTTPS محتمل و با زنجیره ثبت‌شده سازگار است. قانون `RewriteRule ^blog\.html$ blog.php [L]` یک rewrite داخلی است و خودش مقصد Production نمی‌سازد.

**تصمیم:** ساختار Blog Hub و Blogmaker نباید بازطراحی یا Refactor شود. فایل `.htaccess` اصلی، Source اصلی، VirtualHost و Production در این مرحله تغییر نمی‌کنند.

برای Capture محلی معتبر، راه کم‌ریسک بعدی تهیه یک کپی disposable از فقط فایل‌های لازم Blog Hub در پوشه‌ای مستقل زیر DocumentRoot است؛ فایل `.htaccess` ریشه Production و قوانین Redirect آن نباید وارد کپی شود. این کار یک محیط تست موقت است، نه تغییر معماری وبلاگ. پیش از تهیه کپی باید فهرست dependencyهای لازم با مالک تطبیق داده شود؛ از کپی کورکورانه کل سایت یا انتقال credential، session، backup و داده مشتری خودداری شود.

## 3) بررسی شواهد موبایل و Overflow

سه فایل تصویری با نام‌های درخواستی در مخزن موجودند:
- `blog-hub-mobile.png`
- `blog-hub-page-2-mobile.png`
- `article-mobile.png`

ابعاد باینری ثبت‌شده:
- `blog-hub-mobile.png`: 1081 × 11847
- `blog-hub-page-2-mobile.png`: 1081 × 11980
- `article-mobile.png`: 1081 × 16384

ابعاد 1081 پیکسل عرض با viewport درخواستی 390 پیکسل یکسان نیست؛ بنابراین نام فایل به‌تنهایی اثبات نمی‌کند که این تصاویر با Device Toolbar و viewport 390×844 گرفته شده‌اند. تصاویر موجود هستند، اما تا تأیید بصری/متادیتای ثبت صفحه، T12-07 را نباید کامل اعلام کرد.

فایل `خروجی کنسول.txt` این نتیجه را ثبت کرده:
- viewportWidth = 412
- documentWidth = 412
- bodyWidth = 412
- hasHorizontalOverflow = false

این یک PASS برای همان اجرای گزارش‌شده در عرض 412 پیکسل است؛ اما شرط قبلی 390×844 را پوشش نمی‌دهد و به‌تنهایی جای Screenshot/تست صفحه دوم را نمی‌گیرد.

## 4) کارهای قابل تکمیل از راه دور در این نوبت

- فایل‌های متنی Capture، Summary و Console از نظر مقادیر و دامنه اعتبار تحلیل شدند.
- علت محتمل Redirect با قانون مشخص در .htaccess تطبیق داده شد.
- شواهد Local از شواهد Production تفکیک شدند تا پاسخ Production به‌اشتباه به‌عنوان تست XAMPP پذیرفته نشود.
- دامنه ادامه کار اصلاح شد: حفظ ساختار فعلی Blog Hub و Blogmaker؛ فقط استفاده از کپی disposable و بدون .htaccess ریشه برای تست.
- وضعیت موبایل و Overflow با محدودیت viewport صریح شد.

## 5) وضعیت به‌روز موارد باز

| مورد | وضعیت پس از این بازبینی | اقدام لازم |
|---|---|---|
| T12-06 Raw HTTP/HTML از XAMPP | OPEN — بسته فعلی Production است | Capture از کپی disposable روی localhost، بدون redirect |
| T12-07 موبایل | PARTIAL | تصویرهای واقعی viewport 390×844 و Screenshot صفحه دوم؛ بررسی بصری |
| Overflow | PASS محدود در 412px | اجرای مجدد در 390px و ثبت خروجی |
| T12-08 Runtime Manifest | PARTIAL / CANDIDATE | تطبیق مسیرها با Source و asset references واقعی |
| T12-09 Restore مستقل | OPEN | Restore به پوشه disposable مستقل؛ Restore Production جایگزین نیست |
| T12-10 SHA-256 | OPEN | Manifest مبدأ/مقصد برای مجموعه Runtime تأییدشده |
| T12-11 Smoke Test | OPEN | اجرای سه مسیر روی کپی مستقل و ثبت URL/نتیجه |
| T12-12 Auth | OPEN | آزمون بدون ورود/با حساب تست؛ Basic Auth نباید دور زده شود |
| T12-13 CSRF | OPEN | Token مفقود و نامعتبر روی کپی و داده ساختگی |
| T12-14 GET/POST | OPEN | اثبات عدم تغییر state با GET و پذیرش POST معتبر |
| T12-15 Failure mode حذف HTML | OPEN | فقط روی کپی disposable و slug ساختگی |
| T12-16 Patch | NOT JUSTIFIED | فقط اگر نقص واقعی بازتولید شد؛ در غیر این صورت بدون Patch |
| T12-17 Review #13 | PENDING | ارسال بسته نهایی و دریافت Review/تصمیم آرشیا |

## 6) محدودیت و عدم اقدام

در این نوبت:
- هیچ فایل سایت یا `.htaccess` تغییر نکرد.
- هیچ VirtualHost، hosts file، Apache service یا Production تغییر نکرد.
- هیچ درخواست تست پنل/CSRF به Production ارسال نشد.
- هیچ Restore یا hash comparison جدیدی ادعا نشده است.
- هیچ Issue comment، تغییر وضعیت یا تغییر برد انجام نشد.

## 7) قدم بعدی عملی

مالک باید ابتدا یک کپی disposable از فایل‌های Blog Hub را در پوشه مستقل ایجاد کند، بدون انتقال `.htaccess` ریشه و credentialها. سپس درخواست‌ها باید به مسیر همان کپی در localhost ارسال شوند و `url_effective` دقیقاً localhost بماند و `num_redirects=0` باشد. تنها پس از این شرط، Capture می‌تواند برای T12-06 پذیرفته شود. بعد از تأیید Source/Manifest، تست‌های Restore، hash و پنل روی همان کپی ادامه می‌یابند.
