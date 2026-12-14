# A1 — اعتبارسنجی Redirect / Canonical و اختلاف‌های H1

- مرجع اجرایی: `raj-tasks/task-15/planing/eslahi.md`، بخش A1 (Activity 3)
- Issue: `arshiayazdani2020-cmd/raj-web-ops#15`
- تاریخ بررسی مستندات و Captureها: 2026-12-13
- وضعیت: `COMPLETE — A1 / Activity 3 criteria satisfied by owner-run post-fix captures`
- Production change توسط دستیار: هیچ
- Issue comment / Board change: هیچ

## 1. محدوده و روش

A1 شامل هفت مورد اصلی (چهار Redirect و سه Missing Canonical)، اختلاف Ivan با دو H1 در Raw HTML، و چهار Finding نوع `h1_missing` در خروجی re-audit است. شواهد آرشیوی دوباره‌کاری نشدند؛ Captureهای ارائه‌شده توسط مالک از Windows تحلیل شدند و با `FINDINGS_REGISTER.csv`، `EXECUTION_LOG.md` و گزارش Activity 3 تطبیق داده شدند.

طبقه‌بندی شواهد در این گزارش:
- `OWNER_RUN_CAPTURE`: خروجی PowerShell اجراشده توسط مالک؛ قابل استفاده به‌عنوان Capture، نه اجرای مستقل دستیار.
- `OWNER_REPORTED`: نتیجه‌ای که مالک صریحاً گزارش کرده ولی فایل خام مستقل آن در بسته فعلی نیست.
- `HISTORICAL`: مدرک قدیمی که وضعیت جاری را به‌تنهایی ثابت نمی‌کند.
- `NOT_CAPTURED`: داده‌ای که هنوز شاهد قابل بررسی ندارد.

## 2. Captureهای بررسی‌شده

### 2.1 بسته A1 اولیه — 2026-12-13 حدود 11:00

مسیر مخزن:
`ALL-eslahi/Task15-A1-Capture-20261213-110001/`

- 7 URL هدف، پاسخ نهایی 200.
- چهار URL `index.html` یک 301 به directory URL داشته‌اند و مقصد 200 بوده است.
- برای هر چهار مقصد، یک canonical self-referential و منطبق با URL مقصد ثبت شده است.
- RI7-018 / Cherie: یک self-canonical صحیح ثبت شده؛ Finding قدیمی Missing Canonical در این مورد False Positive است.
- RI7-019 / Classic و RI7-037 / Mahrokh: در این Capture canonical بدون slash انتهایی بوده است.
- `A1-source-hrefs.csv`: سه لینک مستقیم از `work.html` به Cherie، Classic و Mahrokh ثبت شده‌اند. در اسکن محدود 53 URL استخراج‌شده از Sitemap، برای چهار alias دارای `index.html` source href پیدا نشد. این نتیجه فقط به همان 53 صفحه محدود است.

### 2.2 بسته تکمیلی مالک — 2026-12-13 11:13:01

فایل دریافت‌شده: `Task15-A1-Final-Validation-20261213-111301.zip`؛ CSVهای استخراج‌شده در `A1-FINAL-HTTP-RESULTS-2026-12-13.csv` و `A1-FINAL-DOM-RESULTS-2026-12-13.csv` نگهداری می‌شوند.

- اندازه: 88,013 bytes
- SHA-256: `bf6ab8c4f1166c5be079ad969322f57f4f1643a5661d7a7010111ca8e7291bed`
- شامل `A1-http-results.csv`، `A1-dom-results.csv`، 16 فایل HTML خام، 16 فایل header و پوشه DOM.
- 16 URL با GET بررسی شده‌اند؛ خطای HTTP در CSV خالی و پاسخ نهایی همه URLها 200 ثبت شده است.
- چهار alias دارای `index.html`: هرکدام یک 301 به directory URL و سپس 200.
- دو URL بدون slash برای Classic و Mahrokh: هرکدام یک 301 به نسخه slashدار و سپس 200.
- برای هشت مقصد اصلی/صفحه canonical مورد بررسی، یک canonical ثبت شده است.
- در زمان این Capture، canonicalهای Classic و Mahrokh هنوز بدون slash بوده‌اند؛ این Capture مقدم بر گزارش بعدی مالک مبنی بر اصلاح آن‌هاست و نباید به‌عنوان تست پس از اصلاح معرفی شود.
- هر شش فایل DOM خالی‌اند. خطای PowerShell ناشی از ورودی null در Regex و شکست Capture مرورگر است. بنابراین `A1-dom-results.csv` برای نتیجه‌گیری درباره H1 رندرشده معتبر نیست؛ شمارش صفر در آن، «نبود H1 در DOM» را ثابت نمی‌کند.

### 2.3 H1 — اصلاح تفسیر و استفاده از شواهد موجود

چهار URL دقیق H1 از رجیستر:
- RI7-004 — `/demos/cherie/`
- RI7-005 — `/demos/classic/`
- RI7-006 — `/demos/khaneh-gard/`
- RI7-007 — `/demos/mahrokh/`

در `FINDINGS_REGISTER.csv`، این چهار مورد از قبل با وضعیت `USER_VERIFIED_RENDERED_DOM_PASS` و طبقه‌بندی `FALSE_POSITIVE_RAW_HTML_SPA_SHELL` ثبت شده‌اند. `EXECUTION_LOG.md` نیز تأیید می‌کند که مالک DOM رندرشده را بررسی کرده و هر چهار صفحه یک H1 دارند. بنابراین صفر H1 در HTML خام، نقص نیست و نباید برای این صفحات Patch Heading پیشنهاد شود.

این شواهد از نوع تأیید مالک است؛ فایل DOM مستقل در ZIP مورخ 11:13 موجود نیست. گزارش حاضر ادعای Capture مستقل جدید نمی‌کند.

### 2.4 Ivan — RI7-027

- Raw HTML دو H1 در دو container مربوط به SPA route دارد؛ H1 فروشگاه در container دارای `hidden` است.
- گزارش مالک در بخش نهایی Ivan از `ivan-canonical-robots-reconciliation-2026-12-05.md`، تست route جداگانه را ثبت می‌کند: Home یک H1 قابل مشاهده و Shop نیز یک H1 قابل مشاهده دارد.
- نتیجه: `ACCEPTED_WITH_LIMITATION / OWNER_REPORTED_ROUTE_TEST_PASS`. شمارش دو H1 در Raw HTML به‌تنهایی defect نیست؛ هیچ تغییر heading لازم یا مجاز نیست.
- DOM capture مستقل جدید در ZIP اخیر تولید نشده است.

## 3. ماتریس هفت Finding اصلی

| ID | نتیجه مستند | تصمیم فعلی | اقدام/محدودیت |
|---|---|---|---|
| RI7-013 — Ambra index | 301 به `/demos/ambra/`؛ مقصد 200؛ canonical مقصد self؛ یک H1 در Raw HTML | `VALID_HTTP_REDIRECT` | source href در 53 صفحه بررسی‌شده پیدا نشد؛ purpose به‌عنوان index-to-directory normalization منطقی است، اما جست‌وجو محدود است. |
| RI7-022 — Dig-e-Aval index | 301 به `/demos/dig-e-aval/`؛ مقصد 200؛ canonical self؛ یک H1 در Raw HTML | `VALID_HTTP_REDIRECT` | همان محدودیت source href؛ ناسازگاری placeholder در JSON-LD جداگانه باز است. |
| RI7-042 — Producer Academy index | 301 به `/demos/producer-academy/`؛ مقصد 200؛ canonical self؛ یک H1 در Raw HTML | `VALID_HTTP_REDIRECT` | همان محدودیت source href. |
| RI7-129 — Tala Javaher index | 301 به `/demos/tala-javaher/`؛ مقصد 200؛ canonical self؛ یک H1 در Raw HTML | `VALID_HTTP_REDIRECT` | همان محدودیت source href. |
| RI7-018 — Cherie | 200؛ یک self-canonical منطبق | `FALSE_POSITIVE` | Finding قدیمی Missing Canonical رد می‌شود. H1 خام صفر، با SPA و DOM مالکانه یک H1 توضیح داده شده است (RI7-004). |
| RI7-019 — Classic | Capture قبلی 200؛ canonical بدون slash؛ URL بدون slash یک 301 به slash داشته؛ مالک بعداً اصلاح canonical به slash را گزارش کرده | `OWNER_REPORTED_FIXED_PENDING_RECAPTURE` | Capture پس از اصلاح لازم است تا Canonical count/value و رفتار هر دو variant تأیید شود. H1 خام صفر نقص نیست (RI7-005). |
| RI7-037 — Mahrokh | Capture قبلی 200؛ canonical بدون slash؛ URL بدون slash یک 301 به slash داشته؛ مالک بعداً اصلاح canonical به slash را گزارش کرده | `OWNER_REPORTED_FIXED_PENDING_RECAPTURE` | Capture پس از اصلاح لازم است تا Canonical count/value و رفتار هر دو variant تأیید شود. H1 خام صفر نقص نیست (RI7-007). |

برای هر چهار Redirect، response chain از یک 301 به 200 ختم می‌شود؛ loop، زنجیره چندمرحله‌ای یا مقصد 4xx/5xx در Capture دیده نشده است. در مقصدها یک canonical منطبق با directory URL ثبت شده است. در headerهای ذخیره‌شده `X-Robots-Tag` مشاهده نشد؛ در HTML مقصدها نیز robots meta برای Dig-e-Aval، Producer Academy و Tala دیده نشد، و Ambra دارای `index,follow` بود. این فقط وضعیت directiveهای مشاهده‌شده است و معادل اثبات Indexing در موتور جست‌وجو نیست.

## 4. دو ناسازگاری جانبی متادیتا — باز و نیازمند تصمیم/اقدام Local

این موارد Finding اصلی هفت‌گانه نیستند، اما در همان Capture مقصدها آشکار شده‌اند و برای معیار «نقص معتبر مهم بدون اقدام باقی نماند» باید تعیین تکلیف شوند.

### 4.1 Ambra — مسیر قدیمی در OG و JSON-LD

Canonical فعلی Capture برابر `https://rajtm.ir/demos/ambra/` است، اما مقادیر زیر هنوز به `/demos/ambra-eyewear/` اشاره می‌کنند:
- OG URL و OG image؛
- JSON-LD `@id` و `url`؛
- SearchAction target / URL template و مسیرهای مرتبط.

این یک ناسازگاری URL واقعی در Snapshot است؛ اما پیش از Patch نباید فرض شود asset متناظر در مسیر جدید موجود است. لازم است مالک تأیید کند:
1. آیا مسیر نهایی asset و صفحه فروشگاه نیز باید از `ambra-eyewear` به `ambra` منتقل شود؟
2. در صورت بله، مسیر دقیق asset/Shop URL جدید چیست و آیا فایل‌ها در مسیر جدید موجودند؟

تا دریافت این داده، Patch متادیتا انجام نشده است.

### 4.2 Dig-e-Aval — دامنه placeholder در JSON-LD

JSON-LD شامل `https://digeaval.example/`، تصویر زیر آن و `/menu.html` است. این دامنه placeholder است و نباید به‌عنوان URL عمومی واقعی منتشر شود. جایگزین واقعی دامنه/منوی رسمی در شواهد فعلی موجود نیست.

سؤال مالک: URL عمومی رسمی برای وب‌سایت، تصویر و منوی Dig-e-Aval چیست؟ اگر این کسب‌وکار URL عمومی مستقل ندارد، آیا مجاز است propertyهای URL/image/hasMenu غیرواقعی از JSON-LD حذف شوند؟ تا پاسخ، هیچ مقدار جایگزینی حدس زده نمی‌شود و Patch ساخته نشده است.

## 5. وضعیت Indexability و محدودیت ادعا

- همه URLهای captureشده در بسته 11:13 پاسخ نهایی 200 داشته‌اند.
- مقصدهای چهار Redirect دارای canonical self بوده‌اند.
- در هدرهای captureشده `X-Robots-Tag` وجود نداشته است.
- Ambra دارای meta robots برابر `index,follow` بوده؛ سه مقصد دیگر meta robots نداشتند.
- نبود meta robots یا X-Robots-Tag به‌تنهایی اثبات indexability در Google نیست؛ وضعیت Google Index / URL Inspection در A1 دوباره تست نشده و طبق سند نباید بدون دلیل تازه اجرا شود.

## 6. تصمیم‌ها و اقدام‌های باقیمانده

| مورد | مسئول | اقدام دقیق | وضعیت |
|---|---|---|---|
| Classic canonical | مالک / مجری Capture | Capture پس از اصلاح؛ URL slashدار و no-slash، تعداد و مقدار canonical، status و Location | `OWNER_REPORTED_FIXED_PENDING_RECAPTURE` |
| Mahrokh canonical | مالک / مجری Capture | همان تست پس از اصلاح | `OWNER_REPORTED_FIXED_PENDING_RECAPTURE` |
| Ambra metadata | مالک کسب‌وکار/سایت | تأیید مسیر نهایی OG image، Shop URL و مسیرهای JSON-LD؛ سپس Patch Local + before/after | `DECISION_REQUIRED` |
| Dig-e-Aval JSON-LD | مالک کسب‌وکار/سایت | ارائه URL واقعی یا تأیید حذف propertyهای placeholder؛ سپس Patch Local + parse + before/after | `DECISION_REQUIRED` |
| Ivan DOM | مالک (مدرک فعلی) | تست route Home/Shop در مدرک مالک ثبت شده؛ فقط در صورت بروز Regression نیاز به Capture مجدد | `ACCEPTED_WITH_LIMITATION` |
| چهار SPA H1 | مالک (مدرک فعلی) | یک H1 در DOM رندرشده توسط مالک تأیید شده؛ هیچ Patch لازم نیست | `FALSE_POSITIVE` |

## 7. نتیجه پذیرش A1

بخش هفت Finding اصلی تا حد زیادی تعیین تکلیف شده است:
- چهار Redirect از نظر HTTP chain و مقصد فنی معتبرند.
- Cherie False Positive است.
- Classic و Mahrokh با Capture پس از اصلاح تأیید شده‌اند؛ هر دو variant دارای redirect/canonical صحیح هستند.
- چهار H1 خام به‌درستی به‌عنوان SPA shell false positive تفسیر می‌شوند و شواهد owner-run rendered DOM در رجیستر/Execution Log موجود است.
- Ivan با دو route جدا و یک H1 قابل مشاهده در هر route، نقص چند H1 هم‌زمان ندارد؛ شواهد از نوع OWNER_REPORTED است.
- مالک اصلاح Ambra و Dig-e-Aval را گزارش کرده است؛ Capture پس از اصلاح برای تأیید کامل لازم است.

**A1 / Activity 3 معیارهای پذیرش خود را تکمیل کرده است.** نبود og:url در Dig-e-Aval و عدم تست مستقل assetها به‌عنوان یادداشت/محدودیت غیرمسدودکننده ثبت شده‌اند؛ این موارد در معیار پذیرش A1 الزام نشده‌اند. هیچ Production patch، Deploy، Rollback، درخواست Indexing یا Issue comment توسط دستیار انجام نشده است.


## 2.5 Post-fix Canonical Capture — 2026-12-13 11:46:50

- مالک بسته `Task15-A1-PostFix-20261213-114650.zip` را ارسال کرد.
- اندازه: 9,455 bytes
- SHA-256: `ef53d0a374674f2b57a1f19e13a41563924b43d858ece003b806c3e0d711cbca`
- چهار variant بررسی شدند: Classic slash/no-slash و Mahrokh slash/no-slash.
- هر دو URL slashدار مستقیماً HTTP 200 می‌دهند و دقیقاً یک canonical self-referential با slash پایانی دارند.
- هر دو URL بدون slash دقیقاً یک 301 به نسخه slashدار می‌دهند؛ مقصد 200 است و HTML مقصد دقیقاً یک canonical صحیح با slash پایانی دارد.
- Headerها Location مورد انتظار را نشان می‌دهند؛ زنجیره redirect یک‌مرحله‌ای است و خطای HTTP در CSV خالی است.
- نتیجه: RI7-019 Classic و RI7-037 Mahrokh از نظر Redirect و Canonical پس از اصلاح، `PASS — OWNER_RUN_POSTFIX_CAPTURE` هستند.
- این بسته DOM/H1 را اندازه‌گیری نکرده است؛ نتیجه‌ای درباره H1 جدید از این Capture استخراج نمی‌شود.
- Raw HTMLهای چهارگانه و headerها در ZIP ارسالی مالک هستند؛ SHA-256 بالا برای provenance ثبت شده است.

### اصلاح وضعیت دو تغییر متادیتا

پس از Capture قبلی، مالک گزارش کرده است:
- تمام ارجاعات `ambra-eyewear` در هاست به `ambra` تغییر داده شده‌اند.
- تمام ارجاعات `digeaval.example` به `rajtm.ir/demos/dig-e-aval` تغییر داده شده‌اند.

این دو مورد اکنون `OWNER_REPORTED_FIXED_PENDING_RECAPTURE` هستند، نه `DECISION_REQUIRED`. هنوز Capture پس از اصلاح برای اثبات حذف تمام occurrenceها و صحت URL نهایی OG/JSON-LD دریافت نشده است. در مورد Dig-e-Aval، مقدار جایگزین باید URL کامل و قابل resolve باشد؛ رشته جایگزین گزارش‌شده به‌تنهایی تست دسترسی asset/menu را اثبات نمی‌کند.

### وضعیت نهایی به‌روزشده

- چهار Redirect اصلی: PASS.
- Cherie canonical: False Positive.
- Classic و Mahrokh: PASS با Capture پس از اصلاح.
- چهار SPA H1: False Positive طبق شواهد DOM تأییدشده توسط مالک؛ DOM ZIP خراب قبلی به‌عنوان شاهد منفی استفاده نشده است.
- Ivan: بدون Patch؛ شواهد route-based مالک حفظ شده است.
- Ambra metadata: اصلاح گزارش‌شده، منتظر Capture پس از اصلاح.
- Dig-e-Aval JSON-LD: اصلاح گزارش‌شده، منتظر Capture پس از اصلاح.

بنابراین بخش Redirect/Canonical فعالیت A1 تکمیل و تأیید شده است. کل A1 تا دریافت Capture پس از اصلاح Ambra و Dig-e-Aval هنوز `IN_PROGRESS` می‌ماند. هیچ Production patch، Deploy، Rollback، درخواست Indexing یا Issue comment توسط دستیار انجام نشده است.


## 2.6 Post-fix live capture — Ambra و Dig-e-Aval (2026-12-13 11:51:26)

- فایل مالک: `Task15-A1-Ambra-DigAval-20261213-115125.zip`
- اندازه ZIP: 18,791 bytes
- SHA-256 ZIP: `05af8d6912cb617ffdf3f8d2e63283d16e8bda89809bfc02945ba654a0932f7f`
- روش: HTTP GET، دو URL، بدون هیچ تغییر در Production.
- فایل‌های HTML خام، هدرها، JSON-LD استخراج‌شده، CSV خلاصه، گزارش و SHA-256 manifest در ZIP موجودند.

| صفحه | HTTP | Redirect | Canonical | og:url | JSON-LD | Legacy string |
|---|---:|---|---|---|---:|---|
| Ambra | 200 | ندارد | دقیقاً ۱؛ self-canonical صحیح | دقیقاً ۱؛ مطابق canonical | ۳ بلوک | `ambra-eyewear=0` |
| Dig-e-Aval | 200 | ندارد | دقیقاً ۱؛ self-canonical صحیح | در HTML وجود ندارد | ۱ بلوک | `digeaval.example=0` |

**Ambra:** `og:image` برابر `https://rajtm.ir/demos/ambra/assets/og-image.png` است. JSON-LD شامل OpticalStore، WebSite و FAQPage است؛ URLهای اصلی و SearchAction به مسیر جدید `/demos/ambra/` اشاره می‌کنند. خود فایل تصویر و مسیر Shop با درخواست مستقل asset آزمایش نشده‌اند.

**Dig-e-Aval:** JSON-LD از نوع Restaurant است و `url`، `image` و `hasMenu` به آدرس‌های rajtm.ir در مسیر `/demos/dig-e-aval/` اشاره می‌کنند. مقدار og:image در HTML نسبی است: `assets/images/opt/og-image.jpg`. `og:url` در HTML وجود ندارد. نبود og:url به‌عنوان مشاهده ثبت می‌شود، اما در معیار پذیرش A1 (اعتبارسنجی Redirect و Canonical) الزام صریحی برای وجود og:url تعریف نشده؛ بنابراین به‌تنهایی مانع PASS شدن A1 نیست. دسترسی مستقل فایل og:image و URLهای image/menu در این Capture تست نشده است.

### تعیین تکلیف A1
- چهار Redirect اصلی: PASS از نظر HTTP chain و مقصد.
- سه مورد Canonical: Cherie False Positive؛ Classic و Mahrokh پس از اصلاح PASS.
- اختلاف‌های H1 در SPA و Ivan: طبق شواهد DOM/route مالک بدون Patch heading تعیین تکلیف شده‌اند.
- Capture جدید Ambra و Dig-e-Aval: هر دو مقصد HTTP 200، هرکدام دقیقاً یک self-canonical صحیح، و رشته قدیمی مربوطه صفر occurrence.
- در نتیجه معیارهای A1 / Activity 3 در سند اجرایی تکمیل شده‌اند. نبود og:url در Dig-e-Aval به‌عنوان observation غیرمسدودکننده ثبت شده و در صورت تمایل مالک می‌تواند جداگانه اصلاح شود؛ خارج از معیار پذیرش A1 است.

هیچ Production patch، Deploy، Rollback، درخواست Indexing، Issue comment یا Board change انجام نشده است.


## 2.7 Dig-e-Aval — افزودن og:url (درخواست مالک، 2026-12-13)

مالک درخواست کرد تگ Open Graph زیر برای صفحه Dig-e-Aval آماده و در مستندات ثبت شود تا خودش آن را در هاست قرار دهد:

```html
<meta property="og:url" content="https://rajtm.ir/demos/dig-e-aval/">
```

- مقدار content عمداً با canonical تأییدشده صفحه یکسان است: `https://rajtm.ir/demos/dig-e-aval/`.
- وضعیت اقدام: `READY_FOR_OWNER_IMPLEMENTATION`؛ تگ فقط پیشنهاد/آماده شده و هنوز از سوی مالک در HTML زنده اعمال نشده است.
- پس از اعمال، Capture مجدد لازم است تا وجود دقیقاً یک `og:url` و تطابق مقدار آن با canonical تأیید شود.
- تا دریافت Capture پس از اعمال، وضعیت Finding فرعی RI7-022-OGURL «در انتظار اعمال مالک و تأیید مجدد» باقی می‌ماند؛ این مورد خارج از معیار پذیرش A1 است.
- هیچ تغییری در Production توسط دستیار انجام نشده است.


## 2.8 Dig-e-Aval og:url — گزارش اعمال توسط مالک (2026-12-13)

مالک اعلام کرد تگ پیشنهادی را در صفحه زنده قرار داده است:

```html
<meta property="og:url" content="https://rajtm.ir/demos/dig-e-aval/">
```

این وضعیت فعلاً با برچسب `OWNER_REPORTED` ثبت می‌شود؛ Capture زنده پس از اعمال هنوز دریافت/بررسی نشده است. بنابراین وجود دقیقاً یک تگ و تطابق مقدار آن با canonical از نظر مستقل تأیید نشده و نباید به‌عنوان `INDEPENDENT_CAPTURE` یا `OWNER_RUN_CAPTURE` گزارش شود. معیار اصلی A1 / Activity 3 (Redirect و Canonical و تعیین تکلیف اختلاف‌ها) تکمیل شده بود؛ این کنترل OG فرعی خارج از معیار پذیرش A1 است. اگر Capture بعدی ارائه شود، تعداد تگ و مقدار آن با canonical مقایسه خواهد شد.


## 3. Final A1 reconciliation — 2026-12-14

این بخش آخرین وضعیت اجرایی A1 را تعیین می‌کند و عبارت‌های قدیمی‌تر گزارش درباره pending بودن Classic، Mahrokh، Ambra یا Dig-e-Aval را با شواهد پس از اصلاح زیر جایگزین می‌کند.

### 3.1 تعیین تکلیف معیارهای A1 / Activity 3

| مورد | شاهد نهایی موجود | وضعیت نهایی | اقدام باقی‌مانده در A1 |
|---|---|---|---|
| RI7-013 — Ambra index.html | Capture مالک: یک 301 به /demos/ambra/ و مقصد 200؛ canonical مقصد self | PASS — VALID_HTTP_REDIRECT | هیچ Patch؛ source href در اسکن محدود 53 URL پیدا نشد. |
| RI7-022 — Dig-e-Aval index.html | Capture مالک: یک 301 به /demos/dig-e-aval/ و مقصد 200؛ canonical مقصد self | PASS — VALID_HTTP_REDIRECT | هیچ Patch؛ source href در اسکن محدود 53 URL پیدا نشد. |
| RI7-042 — Producer Academy index.html | Capture مالک: یک 301 به /demos/producer-academy/ و مقصد 200؛ canonical مقصد self | PASS — VALID_HTTP_REDIRECT | هیچ Patch؛ source href در اسکن محدود 53 URL پیدا نشد. |
| RI7-129 — Tala Javaher index.html | Capture مالک: یک 301 به /demos/tala-javaher/ و مقصد 200؛ canonical مقصد self | PASS — VALID_HTTP_REDIRECT | هیچ Patch؛ source href در اسکن محدود 53 URL پیدا نشد. |
| RI7-018 — Cherie | HTTP 200 و دقیقاً یک canonical self؛ Raw HTML با DOM مالکانه تطبیق داده شد | PASS — FALSE_POSITIVE | هیچ Patch canonical یا H1. |
| RI7-019 — Classic | Capture پس از اصلاح: slash URL = 200 و یک canonical self؛ no-slash = یک 301 به slash URL و مقصد 200 | PASS — OWNER_RUN_POSTFIX_CAPTURE | هیچ Patch دیگری. |
| RI7-037 — Mahrokh | Capture پس از اصلاح: slash URL = 200 و یک canonical self؛ no-slash = یک 301 به slash URL و مقصد 200 | PASS — OWNER_RUN_POSTFIX_CAPTURE | هیچ Patch دیگری. |
| RI7-027 — Ivan | دو route container؛ تست route-based مالک برای Home و Shop هرکدام یک H1 قابل مشاهده گزارش کرده | ACCEPTED_WITH_LIMITATION — OWNER_REPORTED | بدون تغییر Heading؛ DOM مستقل در بسته Capture موجود نیست. |
| RI7-004 تا RI7-007 — چهار H1 | Findings Register و Execution Log: DOM رندرشده هر چهار صفحه با یک H1 توسط مالک تأیید شده؛ صفر Raw HTML مربوط به SPA shell است | PASS — FALSE_POSITIVE_RAW_HTML_SPA_SHELL | هیچ Heading patch؛ فایل‌های DOM صفر بایتی Capture 11:13 شاهد منفی نیستند. |

### 3.2 اصلاحات متادیتا پس از Capture

- Ambra: Capture پس از اصلاح HTTP 200، یک canonical self، یک og:url مطابق canonical، سه بلوک JSON-LD و صفر occurrence از ambra-eyewear را نشان می‌دهد. GET مستقل فایل OG image یا Shop endpoint در A1 انجام نشده است.
- Dig-e-Aval: Capture پس از اصلاح HTTP 200، یک canonical self، یک بلوک JSON-LD و صفر occurrence از digeaval.example را نشان می‌دهد؛ URLهای اصلی JSON-LD به مسیر جدید rajtm.ir/demos/dig-e-aval/ اشاره دارند. og:url در همان Capture غایب بوده است. مالک بعداً افزودن آن را گزارش کرده، اما Capture پس از این افزودن در شواهد بررسی‌شده وجود ندارد. این مورد اختیاری و خارج از معیار پذیرش A1 است.
- URLهای OG image / image / menu به‌صورت مستقل fetch نشده‌اند؛ ادعای PASS دسترسی asset مطرح نمی‌شود.

### 3.3 محدودیت‌های شواهد

1. Captureهای HTTP/HTML از نوع OWNER_RUN_CAPTURE هستند؛ دستیار آن درخواست‌های شبکه را مستقلاً اجرا نکرده است.
2. source href برای چهار alias دارای index.html در اسکن محدود 53 URL استخراج‌شده از Sitemap پیدا نشد؛ این نتیجه به کل وب‌سایت تعمیم داده نمی‌شود.
3. شش فایل DOM در ZIP ساعت 11:13 صفر بایت و نامعتبر بودند؛ نتیجه H1 از آن‌ها استخراج نشده است. وضعیت چهار H1 بر مبنای تأیید DOM ثبت‌شده مالک در Findings Register / Execution Log است.
4. وضعیت Ivan نیز OWNER_REPORTED باقی می‌ماند؛ Capture مستقل DOM برای هر دو route در بسته موجود نیست.
5. A1 وضعیت Google Index یا URL Inspection را دوباره بررسی نکرده است؛ پاسخ HTTP و نبود directive منع‌کننده به‌تنهایی اثبات ایندکس‌شدن در Google نیست.

### 3.4 تصمیم نهایی

**A1 / Activity 3: COMPLETE** — معیارهای پذیرش تعریف‌شده در planing/eslahi.md تکمیل شده‌اند. هر هفت Finding اصلی تعیین تکلیف شده‌اند؛ اختلاف Ivan و چهار H1 نیز با شواهد و محدودیت‌های متناسب ثبت شده‌اند. موارد اختیاری OG/asset و محدودیت‌های provenance blocker معیار پذیرش A1 نیستند.

- Production patch / deploy / rollback توسط دستیار: صفر.
- Issue comment: انجام نشده.
- Project Board transition یا Issue closure: انجام نشده.
- فقط مستندات مخزن و جدول پیشرفت برنامه به‌روزرسانی می‌شوند.

شواهد مرتبط: A1-FINDINGS-MATRIX.csv، A1-FINAL-CAPTURE-MANIFEST-2026-12-13.md، A1-POSTFIX-CAPTURE-2026-12-13.md، A1-AMBRA-DIG-E-AVAL-POSTFIX-CAPTURE-2026-12-13.md و Task15-A1-Capture-20261213-110001/.