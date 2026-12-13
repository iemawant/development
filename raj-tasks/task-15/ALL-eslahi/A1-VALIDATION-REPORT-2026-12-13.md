# A1 — اعتبارسنجی Redirect / Missing Canonical و اختلاف‌های H1

- تاریخ ثبت بررسی: 2026-12-13
- مرجع: `raj-tasks/task-15/planing/eslahi.md`، بخش A1
- وضعیت: `BLOCKED` برای capture مستقل جاری؛ `IN_PROGRESS` برای تطبیق شواهد آرشیوی
- محیط: بررسی مخزن + تلاش برای دسترسی read-only به URLهای Production
- تغییر Production: هیچ
- Issue #15 comment: ثبت نشده (طبق درخواست کاربر)

## 1. نتیجه اجرایی

شواهد آرشیوی و رجیستر فعلی بررسی شدند. برای چهار Redirect، شواهد تاریخی 301 به مقصد 200 در `FINDINGS_REGISTER.csv` وجود دارد، اما خود سند Activity 3 مورخ 2026-12-12 تصریح می‌کند که capture جاری status/Location/final URL و href مبدأ کافی نیست. برای سه Missing Canonical نیز مشاهده تاریخی ثبت شده، ولی capture دقیق و اختصاصی raw HTML + response headers در شواهد موجود پیدا نشد.

در این اجرا دسترسی مستقیم به `rajtm.ir` از محیط اجرا برقرار نشد:
- درخواست HTTPS از محیط شبکه‌ای اجرا با خطای DNS resolution شکست خورد.
- ابزار مرور وب نیز هر هفت URL را با پیام عدم دسترسی برگرداند.
- بنابراین هیچ status، Location، response header، raw HTML یا canonical جاری از طرف دستیار capture نشده است.
- این خطا به معنی Down بودن سایت یا نقص DNS عمومی نیست؛ فقط محدودیت دسترسی ابزار در این اجراست.

در نتیجه A1 هنوز PASS نیست و هیچ‌یک از ۷ مورد به‌صورت مستقل بسته نشده‌اند. یافته‌ها بدون حدس، در سطح وضعیت قابل اثبات طبقه‌بندی شده‌اند.

## 2. شواهد مرجع بازاستفاده‌شده

1. `evidence/ACTIVITY3-100-FINDINGS-DISPOSITION-2026-12-12.md`
   - بخش Redirects: چهار شناسه RI7-013/022/042/129 فاقد response chain جاری و source-link context کافی‌اند.
   - بخش Canonical-missing: RI7-018/019/037 فاقد raw HTML و response-header capture اختصاصی جاری‌اند.
2. `evidence/ACTIVITY3-100-FINDINGS-DISPOSITION-2026-12-12.csv`
   - هر هفت مورد دارای disposition و اقدام بعدی هستند؛ برای همه Redirect/Canonical موارد `NO_CHANGE_AUTHORIZED` ثبت شده است.
3. `FINDINGS_REGISTER.csv`
   - مقادیر تاریخی redirect برای چهار مورد، 301 به URL دایرکتوری و پاسخ مقصد 200 را گزارش می‌کنند؛ این‌ها capture تاریخی‌اند، نه وضعیت امروز.
   - سه missing-canonical بر اساس گزارش تاریخی crawler/raw HTML ثبت شده‌اند.
   - RI7-027 Ivan با دو H1 در دو SPA route container جدا و مخفی بودن view فروشگاه در HTML اولیه توضیح داده شده است.
4. `evidence/PRIORITY-AUDIT-LIVE-CAPTURE-2026-12-09.md`
   - 35 صفحه capture شده‌اند؛ هیچ‌یک از سه صفحه Cherie، Classic و Mahrokh در فهرست 35 URL این capture نیستند.
   - این گزارش، اثبات canonical جاری برای آن سه URL نیست.
5. `evidence/ITEM12-COMPARABLE-RAJ-INTELLIGENCE-REAUDIT-FINAL-2026-12-12.md`
   - re-audit جدید ۴ مورد h1_missing و ۱۹ مورد h1_multiple ثبت کرده است.
   - ۱۹ مورد multiple شامل ۱۸ مقاله و Ivan است؛ گزارش می‌گوید ۱۸ مقاله با H1 تکراری و Ivan با دو متن H1 متمایز گزارش شده.
   - شناسه/URL چهار h1_missing در بخش قابل بازیابی سند اجرایی A1 فهرست نشده‌اند؛ تا استخراج دقیق از export اصلی، از نسبت دادن شناسه یا URL خودداری می‌شود.

## 3. ماتریس تعیین وضعیت هفت یافته

| ID | URL | شواهد تاریخی قابل استفاده | وضعیت در این اجرا | تصمیم فعلی |
|---|---|---|---|---|
| RI7-013 | https://rajtm.ir/demos/ambra/index.html | رجیستر: 301 به /demos/ambra/ و مقصد 200؛ وضعیت تاریخی | BLOCKED — capture جاری و href مبدأ در دسترس نیست | مقصد/intent نامشخص؛ بدون تغییر |
| RI7-022 | https://rajtm.ir/demos/dig-e-aval/index.html | رجیستر: 301 به /demos/dig-e-aval/ و مقصد 200؛ وضعیت تاریخی | BLOCKED — capture جاری و href مبدأ در دسترس نیست | مقصد/intent نامشخص؛ بدون تغییر |
| RI7-042 | https://rajtm.ir/demos/producer-academy/index.html | رجیستر: 301 به /demos/producer-academy/ و مقصد 200؛ وضعیت تاریخی | BLOCKED — capture جاری و href مبدأ در دسترس نیست | مقصد/intent نامشخص؛ بدون تغییر |
| RI7-129 | https://rajtm.ir/demos/tala-javaher/index.html | رجیستر: 301 به /demos/tala-javaher/ و مقصد 200؛ root صفحه در captureهای قدیمی 200/self-canonical بوده | BLOCKED — alias جاری و href مبدأ در دسترس نیست | مقصد/intent نامشخص؛ بدون تغییر |
| RI7-018 | https://rajtm.ir/demos/cherie/ | مشاهده تاریخی نبود canonical؛ capture اختصاصی جاری یافت نشد | BLOCKED — raw HTML و headers جاری در دسترس نیست | self-canonical یا استثنا نیازمند policy مالک |
| RI7-019 | https://rajtm.ir/demos/classic/ | مشاهده تاریخی نبود canonical؛ capture اختصاصی جاری یافت نشد | BLOCKED — raw HTML و headers جاری در دسترس نیست | self-canonical یا استثنا نیازمند policy مالک |
| RI7-037 | https://rajtm.ir/demos/mahrokh/ | مشاهده تاریخی نبود canonical؛ capture اختصاصی جاری یافت نشد | BLOCKED — raw HTML و headers جاری در دسترس نیست | self-canonical یا استثنا نیازمند policy مالک |

جزئیات ردیف‌به‌ردیف و محدودیت هر مدرک در فایل `A1-FINDINGS-MATRIX.csv` قرار دارد.

## 4. RI7-027 — Ivan H1 اختلاف raw HTML / DOM

شواهد موجود در `evidence/ivan-canonical-robots-reconciliation-2026-12-05.md`:
- HTML اولیه دو H1 در دو container مجزای SPA دارد.
- H1 صفحه خانه در `#view-home` و H1 فروشگاه در `#view-shop` است.
- container فروشگاه در HTML اولیه دارای `hidden` است.
- شمارش دو H1 در raw HTML به‌تنهایی اثبات نمی‌کند که هر دو هم‌زمان در DOM قابل مشاهده‌اند.
- گزارش بعدی مالک، تست route جداگانه را گزارش می‌کند: Home و Shop هرکدام دقیقاً یک H1 قابل مشاهده داشته‌اند. این مدرک در طبقه `OWNER_REPORTED` است، نه capture مستقلی که در این اجرا انجام شده باشد.

**تصمیم:** `ACCEPTED_WITH_LIMITATION` بر مبنای شواهد مالک/آرشیوی موجود؛ هیچ تغییر heading مجاز یا لازم تشخیص داده نشد. نتیجه قبلی بدون شاهد تازه نقض نمی‌شود.

## 5. چهار H1 missing در re-audit جدید

گزارش Item 12 مورخ 2026-12-12 چهار `h1_missing` را اعلام می‌کند. در شواهد متنی بررسی‌شده، جدول URL/ID متناظر این چهار مورد استخراج نشده است. بنابراین:
- چهار مورد در این مرحله `NOT_TESTED` باقی می‌مانند.
- شناسه یا URL حدس زده نمی‌شود.
- گام بعدی، استخراج مستقیم چهار رکورد از export اصلی `audit (3).json` و مقایسه raw HTML/DOM هر URL با baseline آرشیوی است.
- تا قبل از این تطبیق، هیچ H1 جدید یا اصلاح heading پیشنهاد نمی‌شود.

## 6. اقدام لازم برای رفع Blocker

یک اجرای Read-only از محیطی که به دامنه دسترسی دارد لازم است. برای هر هفت URL:
1. GET با follow redirects و ثبت status هر hop، Location، final URL و timestamp.
2. ذخیره response headers و raw HTML نهایی؛ برای Redirectها، headers مبدأ نیز جدا ذخیره شود.
3. استخراج href واقعی مبدأ از صفحه‌ای که به alias اشاره می‌کند؛ اگر هیچ inlink پیدا نشد، صریحاً `NOT FOUND IN REVIEWED SOURCES` ثبت شود، نه اینکه نبود لینک در کل سایت ادعا شود.
4. بررسی canonical مقصد و وضعیت indexability مقصد.
5. برای سه missing-canonical، intent صفحه و policy لازم برای self-canonical در برابر استثنای عمدی مشخص شود.
6. برای چهار h1_missing، ابتدا URL/ID دقیق از export اصلی استخراج و سپس raw source با rendered DOM مقایسه شود.
7. پس از دریافت captureها، جدول این گزارش به‌روزرسانی شود؛ فقط در صورت اثبات نقص، patch محلی و تست before/after تهیه شود.

**هیچ‌یک از این مراحل مجوز تغییر Production، اصلاح Redirect یا Canonical، Deploy یا rollback ایجاد نمی‌کند.**

## 7. نتیجه پذیرش A1

- هفت finding اصلی: `BLOCKED` برای اعتبارسنجی مستقل جاری.
- RI7-027 Ivan: `ACCEPTED_WITH_LIMITATION` بر پایه raw HTML و تست route گزارش‌شده توسط مالک؛ تغییر heading انجام نشود.
- چهار H1 missing: `NOT_TESTED` تا استخراج URL/ID دقیق و بررسی raw/DOM.
- Patch محلی: انجام نشد؛ نقص قابل اثبات با شواهد جاری موجود نیست.
- Production changes: صفر.
- Issue #15 comments: صفر.

A1 در وضعیت فعلی **قابل بستن نیست**؛ مانع مشخص، نبود capture قابل دسترس از Production و نیاز به export اصلی برای شناسایی چهار H1 missing است.


---

## 8. الحاقیه شواهد Capture مورخ 2026-12-13 — به‌روزرسانی وضعیت هفت یافته

این بخش بر مبنای فایل‌های Capture ثبت‌شده در مسیر زیر افزوده شده و بخش‌های قدیمی گزارش که نبود Capture اختصاصی را بیان می‌کردند، برای هفت URL اصلی با این الحاقیه به‌روزخوانی می‌شوند:

`Task15-A1-Capture-20261213-110001/`

### 8.1 نتایج HTTP و Canonical ثبت‌شده

| ID | نتیجه Capture | تصمیم موقت |
|---|---|---|
| RI7-013 | یک 301 از `/demos/ambra/index.html` به `/demos/ambra/`؛ مقصد 200؛ یک canonical منطبق با مقصد | Redirect در سطح HTTP سالم؛ ناسازگاری‌های OG/JSON-LD جداگانه پیگیری شود |
| RI7-022 | یک 301 از `/demos/dig-e-aval/index.html` به `/demos/dig-e-aval/`؛ مقصد 200؛ یک canonical منطبق | Redirect در سطح HTTP سالم؛ placeholderهای JSON-LD نیازمند اصلاح Local/اعتبارسنجی |
| RI7-042 | یک 301 از `/demos/producer-academy/index.html` به directory URL؛ مقصد 200؛ canonical منطبق | Redirect در سطح HTTP سالم |
| RI7-129 | یک 301 از `/demos/tala-javaher/index.html` به directory URL؛ مقصد 200؛ canonical منطبق | Redirect در سطح HTTP سالم |
| RI7-018 | پاسخ 200؛ canonical برابر `https://rajtm.ir/demos/cherie/` | False Positive؛ canonical موجود و منطبق است |
| RI7-019 | پاسخ 200؛ canonical برابر `https://rajtm.ir/demos/classic`، بدون slash انتهایی | ناسازگاری ظاهری؛ تست URL بدون slash و سیاست نرمال‌سازی لازم است |
| RI7-037 | پاسخ 200؛ canonical برابر `https://rajtm.ir/demos/mahrokh`، بدون slash انتهایی | ناسازگاری ظاهری؛ تست URL بدون slash و سیاست نرمال‌سازی لازم است |

Capture شامل پاسخ نهایی و raw HTML/headers هر هفت URL است. فایل‌های `A1-target-results.csv` و `A1-source-hrefs.csv` مرجع خلاصه داده‌اند. در سه مورد Canonical، لینک داخلی از `https://rajtm.ir/work.html` با href مستقیم و status 200 ثبت شده است. در اسکن محدود ۵۳ URL استخراج‌شده از Sitemap، برای چهار alias قدیمی source href پیدا نشد؛ این فقط نتیجه همان مجموعه بررسی‌شده است و اثبات نبود لینک در کل سایت نیست.

### 8.2 یافته‌های جانبی در HTML

- **Ambra (RI7-013):** canonical فعلی با مقصد منطبق است؛ اما چند مقدار OG/JSON-LD همچنان به مسیر قدیمی `/demos/ambra-eyewear/` اشاره دارند، از جمله `og:url`، `og:image`، `@id`، `url` و `SearchAction.target.urlTemplate`. این مورد یک ناسازگاری مستقل URL است.
- **Dig-e-Aval (RI7-022):** canonical فعلی صحیح است؛ اما JSON-LD حاوی دامنه placeholder `digeaval.example` در propertyهایی از جمله `url`، `image` و `hasMenu` است. این مقادیر نباید بدون تأیید مقصد واقعی جایگزین شوند؛ در نبود URL واقعی، حذف property نادرست از Patch محلی قابل بررسی است.
- **Classic و Mahrokh:** canonical با URL درخواست‌شده دارای slash پایانی یکسان نیست. تا زمان تست نسخه no-slash، این مورد را Defect قطعی اعلام نمی‌کنیم.

این یافته‌های جانبی در Capture فعلی ثبت شده‌اند، اما هنوز Patch محلی، before/after test یا Production change انجام نشده است.

### 8.3 چهار H1 Missing — شناسایی دقیق از Export اصلی

گزارش Item 12 مورخ 2026-12-12 چهار URL دقیق را مشخص می‌کند:

| شناسه کاری | URL | وضعیت A1 |
|---|---|---|
| H1-MISSING-1 | `https://rajtm.ir/demos/cherie/` | URL مشخص؛ Capture خام/DOM تازه در بسته 11:00 به‌صورت مستقل ثبت نشده |
| H1-MISSING-2 | `https://rajtm.ir/demos/classic/` | URL مشخص؛ Capture خام/DOM تازه در بسته 11:00 به‌صورت مستقل ثبت نشده |
| H1-MISSING-3 | `https://rajtm.ir/demos/khaneh-gard/` | URL مشخص؛ Capture تازه در بسته 11:00 ثبت نشده |
| H1-MISSING-4 | `https://rajtm.ir/demos/mahrokh/` | URL مشخص؛ Capture خام/DOM تازه در بسته 11:00 به‌صورت مستقل ثبت نشده |

این شناسه‌ها شناسه‌های کاری برای ماتریس A1 هستند، نه ادعای وجود Finding ID مستقل در خروجی ابزار. سه URL اول/دوم/چهارم با سه مورد Canonical هم‌پوشانی دارند. برای تعیین اینکه H1 واقعاً در source یا DOM وجود ندارد، باید raw HTML تازه و DOM رندرشده مقایسه شود؛ تا آن زمان وضعیت `NOT_TESTED` حفظ می‌شود.

### 8.4 RI7-027 — Ivan

طبقه‌بندی قبلی `ACCEPTED_WITH_LIMITATION` حفظ می‌شود. برای تکمیل شواهد مستقل، capture DOM مسیر Home و Shop لازم است. شمارش دو H1 در raw HTML به‌تنهایی اثبات نمی‌کند هر دو در یک زمان قابل مشاهده‌اند. تا دریافت DOM، هیچ تغییر Heading پیشنهاد نمی‌شود.

### 8.5 وضعیت A1 پس از الحاقیه

- چهار Redirect: HTTP chain و مقصد 200 در Capture ثبت شده؛ بررسی intent و منبع لینک برای aliasها هنوز محدود به اسکن ۵۳ صفحه است.
- Cherie: Missing Canonical رد می‌شود؛ canonical صحیح وجود دارد.
- Classic و Mahrokh: اختلاف slash نیازمند تست تکمیلی است.
- Ambra و Dig-e-Aval: دو ناسازگاری جانبی OG/Schema برای Local patch review ثبت شده‌اند.
- چهار H1 Missing: URLها اکنون دقیقاً شناسایی شده‌اند؛ raw/DOM جدید هنوز لازم است.
- Ivan: نتیجه قبلی حفظ؛ DOM مستقل لازم است.
- Production changes: صفر؛ Issue comments: صفر.

**نتیجه:** A1 از حالت «نبود شواهد برای هفت URL» خارج شده، اما هنوز کامل و قابل پذیرش نهایی نیست. موارد باز مشخص و قابل آزمون‌اند. هیچ Production edit یا انتشار مجاز نشده است.
