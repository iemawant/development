# Task 15 — A3 / Activity 6: Post-change evidence reconciliation

**تاریخ بررسی:** ۱۴ دسامبر ۲۰۲۶  
**دامنه:** دو Redirect قدیمی، hrefهای Work، Canonicalهای اصلاح‌شده فاقد Capture دقیق، JSON-LD سه Demo و Patchهای محلی RI7-155/156/157.  
**وضعیت نهایی پس از Capture و تست دستی مالک در ۱۴ دسامبر:** `COMPLETE_WITH_EVIDENCE_LIMITATIONS`

## 1) دو Redirect قدیمی

| مبدأ | مقصد مورد انتظار | وضعیت شواهد |
|---|---|---|
| `/demos/raj-marmar/` | `/demos/marmar/` | مالک در پیگیری Activity 6 گزارش کرده Rule در `.htaccess` اضافه و همه Redirectها تست شده‌اند؛ OWNER_REPORTED / OWNER_TESTED |
| `/demos/mobile-store/` روی www | `/demos/arka-phone/` روی non-www | همان گزارش مالک؛ OWNER_REPORTED / OWNER_TESTED |

منبع تصمیم و گزارش تست: `evidence/ACTIVITY6-SEARCH-CONSOLE-FOLLOWUP-2026-12-12.md`، بخش‌های 12.1 و 12.5. گزارش موجود تصریح می‌کند Trace خام درخواست/پاسخ به ریپو پیوست نشده است؛ بنابراین این دو مورد را به‌عنوان مستقل HTTP PASS ثبت نمی‌کنیم.

## 2) hrefهای صفحه Work

در Capture آرشیوی صفحه `work.html` مورخ ۱۰ دسامبر ۲۰۲۶، پاسخ HTTP 200 ثبت شده و کارت‌های زیر به مقصدهای مورد انتظار لینک شده‌اند:

- کارت مرمر: `href="/demos/marmar/"`
- کارت آرکا فون: `href="/demos/arka-phone/"`

این مدرک href موجود در نسخه آرشیوی را ثابت می‌کند، نه لزوماً نسخه فعلی Production پس از تغییرات. Source Inventory مورخ ۱۴ دسامبر نیز صرفاً گزارش انتخابی canonical/link را دارد و به‌تنهایی جایگزین Capture کامل فعلی Work نیست.

## 3) Canonicalهای اصلاح‌شده و پوشش شواهد

شواهد دقیق موجود که دوباره‌کاری نشدند:

- پنج اصلاح Canonical مورخ ۳ دسامبر: Dig-e-Aval، Dig-e-Aval Menu، Khanehno، Khaneh-Gard و Watch Gallery؛ گزارش تست زنده ارائه‌شده توسط مالک 5/5 PASS.
- A1: Classic و Mahrokh پس از اصلاح؛ Ambra و Dig-e-Aval پس از اصلاح در Captureهای ثبت‌شده. محدودیت‌های هر Capture در گزارش A1 باقی است.
- A2: ۷۳ صفحه Raj Industrial در Capture زنده ۱۳:۱۱ و ۱۰ صفحه Same-host در Capture نهایی ۱۲:۵۳؛ نتایج و محدودیت‌ها در گزارش‌های A2 ثبت شده‌اند.
- Activity 6: Darokhaneh و Nabz به‌عنوان اصلاحات گزارش‌شده توسط مالک مشخص شده‌اند، اما Capture پس از اصلاح برای آن‌ها در اسناد موجود دیده نشد. اسکریپت A3 این موارد را پوشش می‌دهد: Darokhaneh، Nabz با slash و Nabz بدون slash.

از فهرست ۳۵ اختلاف Search Console، صرف وجود اختلاف ذخیره‌شده را اصلاح جدید تلقی نکردم. مواردی که intent یا هم‌ارزی آن‌ها هنوز تصمیم قطعی ندارد، نباید با تست canonical به‌تنهایی به‌صورت خودکار تغییر یا PASS شوند.

## 4) JSON-LD سه Demo: Roastkhaneh، Aniline، Volta

در سند Activity 6، مالک گزارش کرده است که Schema سطح صفحه با رویکرد `WebSite` + `WebPage` روی هر سه URL زنده جایگزین شده و هدف، حذف ادعاهای اثبات‌نشده Product/Merchant/Review/Rating/Shipping/Return است.

- Roastkhaneh — OWNER_REPORTED live deployment
- Aniline — OWNER_REPORTED live deployment
- Volta — OWNER_REPORTED live deployment

**محدودیت:** HTML زنده پس از تغییر، بلوک‌های JSON-LD، تعداد Scriptها، Canonical و نتیجه Parse در شواهد موجود ثبت نشده‌اند. مسیر دریافت وب در این اجرا برای هر سه URL و دو مبدأ Redirect در دسترس نبود؛ بنابراین نه JSON زنده را مستقلاً Parse کردم و نه PASS خارجی/Schema Validator ادعا می‌کنم. اسکریپت فقط‌خواندنی A3 برای Capture این موارد آماده شده است.

## 5) RI7-155 / RI7-156 / RI7-157 — Patch محلی

سه فایل موجود در `activity5/patches/` دوباره خوانده و JSON-LD آن‌ها مستقیماً Parse شد:

| Finding | فایل Patch | JSON-LD | Canonical | نتیجه محلی |
|---|---|---:|---|---|
| RI7-155 Nova Pet | `activity5/patches/nova-pet.html` | 1/1 معتبر | self-canonical | `LOCAL_PATCH_VALIDATED` |
| RI7-156 Pari Gold | `activity5/patches/pari-gold.html` | 1/1 معتبر | self-canonical | `LOCAL_PATCH_VALIDATED` |
| RI7-157 Takapo | `activity5/patches/takapo.html` | 1/1 معتبر | self-canonical | `LOCAL_PATCH_VALIDATED_WITH_LIMITATION` |

هر سه Patch از `WebPage` استفاده می‌کنند و URL، نام، توضیح فارسی، زبان و تصویر صفحه را نگه می‌دارند.

SHA-1 blobهای فایل‌های بررسی‌شده در Git:
- Nova Pet: `088cbc925b326b72bc342c7ecb137ec8f0b4f28e`
- Pari Gold: `754dd3a1b2bde9ee70029ba26cfd376121e541da`
- Takapo: `489776f0eeb7612aabc6455f39a697fce13fd403`

بازبینی مجدد مستقل در ۱۴ دسامبر: هر فایل دقیقاً یک canonical و یک JSON-LD دارد؛ هر JSON با `JSON.parse` معتبر است؛ `@type` و `url` برابر WebPage و URL همان صفحه‌اند؛ فیلدهای LocalBusiness/JewelryStore/OnlineStore/Organization، تلفن، قیمت عملیاتی، ساعات کار و sameAs در payload جدید وجود ندارند. در JSON-LD جدید، نوع‌های LocalBusiness/JewelryStore/Organization/OnlineStore و داده‌های عملیاتی یا هویتی تأییدنشده حذف شده‌اند. بررسی قبلی 3/3 JSON parse، نوع WebPage و حذف فیلدهای نامعتبر را PASS کرده است.

**محدودیت Takapo:** چون فایل JavaScript اجرایی در بسته آرشیوی مبنا موجود نبود، عملکرد جست‌وجوی hash و در نتیجه ادعای SearchAction تأیید نشده؛ SearchAction نیز در Patch جدید درج نشده است. این محدودیت در گزارش Activity 5 ثبت شده است.

مرجع مجوز و تست محلی: `evidence/SCHEMA-PRIORITIZED-QA-2026-12-10.md`، بخش 7. این Patchها فقط در مخزن هستند؛ هیچ‌کدام Deploy نشده‌اند. Issue #13 نیازمند تصمیم جداگانه استقرار است و این گزارش هیچ مجوز Production ایجاد نمی‌کند.

## 6) اسکریپت Capture باقی‌مانده

فایل `ALL-eslahi/scripts/Task15-A3-PostChange-Live-Capture.ps1` برای PowerShell 5.1 آماده شده است. این اسکریپت GET-only است و موارد زیر را ثبت می‌کند:

1. Status و Location هر دو Redirect و Status/Canonical مقصد؛
2. وجود hrefهای دو مقصد در Work فعلی؛
3. HTML خام، Canonical، robots و JSON-LD سه Demo و Parse هر Script؛
4. Canonical صفحه Darokhaneh و دو variant صفحه Nabz.

خروجی شامل `A3-RESULTS.csv`، فایل‌های خام HTML و Header، Summary و ZIP است. اسکریپت Redirectها را خودکار دنبال نمی‌کند و هیچ تغییری روی سایت انجام نمی‌دهد.

## 7) نتیجه و مانع دقیق

**انجام‌شده در این مرحله**
- تصمیم و شواهد تاریخی Activity 6 بازخوانی و به دامنه A3 متصل شد.
- hrefهای Work در Capture آرشیوی بررسی شدند.
- سه Patch محلی RI7-155/156/157 دوباره Parse و اعتبارسنجی شدند؛ وضعیت رجیستر به `LOCAL_PATCH_VALIDATED` به‌روزرسانی می‌شود.
- اسکریپت Capture زنده پس از تغییرات آماده شد.

**وضعیت این بخش در زمان نگارش اولیه:** در آن مقطع ZIP پس از تغییرات هنوز دریافت نشده بود و Capture مستقل مسدود بود. این مانع بعداً با Capture بخش ۸ و تأیید دستی مالک در بخش ۹ به‌روزرسانی شد؛ بنابراین فهرست نیازمندی‌های بالا تاریخی است و معیار وضعیت فعلی A3 نیست.

هیچ Production change، Deploy، Rollback یا درخواست Indexing توسط این اجرا انجام نشد.

## 8) نتیجه Capture زنده مالک — ۱۴ دسامبر ۲۰۲۶، ۱۴:۲۳:۲۷ (+03:30)

**منبع:** `ALL-eslahi/A14-DEC/A3/Task15-A3-Live-Capture-20261214-142322/`
- `A3-RESULTS.csv`
- `SUMMARY.txt`
- `headers/*`
- `html/*`

Capture فقط GET بوده، Redirectها را خودکار دنبال نکرده، هیچ Production write یا Indexing request نداشته است. ۱۰ check ثبت شده؛ ۷ ردیف HTTP 200 و صفر خطای انتقال گزارش شده‌اند. عدد ۷/۱۰ به معنی شکست ۳ مورد نیست؛ سه مورد پاسخ 301 هستند که باید بر اساس Location/زنجیره تفسیر شوند.

### 8.1 Redirectها و Work

| مورد | شاهد خام | نتیجه |
|---|---|---|
| `/demos/raj-marmar/` | مبدأ 301 با Location برابر `https://rajtm.ir/demos/marmar/`; مقصد HTTP 200؛ Canonical مقصد دقیقاً ۱ و self؛ robots برابر `index, follow, max-image-preview:large` | `PASS` |
| `/demos/mobile-store/` روی www | مبدأ `https://www.rajtm.ir/demos/mobile-store/` پاسخ 301 به `https://rajtm.ir/demos/mobile-store/`; URL میانی نیز 301 با Location برابر `https://rajtm.ir/demos/arka-phone/` | `CHAIN_CONFIRMED_TO_TARGET; FINAL_TARGET_NOT_CAPTURED` |
| Work | `https://rajtm.ir/work.html` پاسخ 200؛ هر دو href دقیق `/demos/marmar/` و `/demos/arka-phone/` در HTML فعلی پیدا شدند | `PASS` |

**محدودیت مهم زنجیره Mobile Store:** اسکریپت پاسخ مبدأ و URL میانی را ذخیره کرده است، اما پاسخ نهایی `/demos/arka-phone/` را دریافت نکرده است. در CSV برای check مقصد Mobile Store، `DestinationStatus=301` و `DestinationFinalUrl=https://rajtm.ir/demos/mobile-store/` ثبت شده؛ بنابراین نباید آن را HTTP 200 یا مقصد نهایی تأییدشده اعلام کرد. هنوز باید پاسخ مستقیم مقصد نهایی، Canonical و robots آن ثبت شود.

### 8.2 JSON-LD سه Demo

هر سه صفحه HTTP 200، دقیقاً یک canonical self، robots index/follow و دقیقاً یک JSON-LD script دارند. هر سه JSON با Parse واقعی معتبرند و از `@graph` شامل دو موجودیت `WebSite` و `WebPage` استفاده می‌کنند:

| صفحه | HTTP | Canonical | Robots | JSON-LD | نتیجه |
|---|---:|---|---|---|---|
| Roastkhaneh | 200 | 1، self | index,follow | 1 script؛ معتبر؛ WebSite + WebPage | `PASS` |
| Aniline | 200 | 1، self | index, follow, max-image-preview:large | 1 script؛ معتبر؛ WebSite + WebPage | `PASS` |
| Volta | 200 | 1، self | index, follow, max-image-preview:large | 1 script؛ معتبر؛ WebSite + WebPage | `PASS` |

در گراف‌های Parseشده، URL هر دو node با URL همان Demo منطبق است و ساختار Product/Offer/Review/Rating یا ادعای Merchant در گراف جدید مشاهده نشد. هر سه node دارای creator از نوع Organization با نام RAJ هستند؛ این با معرفی صفحه به‌عنوان نمونه طراحی RAJ سازگار است. این بررسی Parse و تطبیق محتوایی است، نه ادعای نتیجه Google Rich Results Test یا Schema Validator خارجی.

### 8.3 Canonicalهای تکمیلی

| صفحه | نتیجه Capture |
|---|---|
| Darokhaneh `/demos/darokhaneh/` | HTTP 200؛ دقیقاً یک self-canonical. در HTML، meta robots پیدا نشد و در فایل Header نیز X-Robots-Tag ثبت نشده است؛ بنابراین indexability را از این Capture به‌صورت قطعی PASS اعلام نمی‌کنیم. |
| Nabz با slash | HTTP 200؛ دقیقاً یک self-canonical؛ robots برابر `index, follow`. |
| Nabz بدون slash | HTTP 301 با Location برابر نسخه slashدار؛ HTML پاسخ 301 است و انتظار نداشتیم در آن canonical مستقل وجود داشته باشد. مقصد slashدار جداگانه HTTP 200 و self-canonical است. |

### 8.4 وضعیت نهایی A3

**بخش‌های تکمیل‌شده با شاهد زنده:**
- Redirect مرمر، مقصد، Canonical و robots: PASS.
- Work page و هر دو href فعلی: PASS.
- JSON-LD هر سه Demo، parse و سازگاری URL/Canonical: PASS.
- Canonical داروخانه مهرگان: یک self-canonical ثبت شد؛ robots/indexability به‌علت نبود سیگنال صریح در Capture، نامشخص باقی است.
- Canonical Nabz در هر دو variant: PASS.
- Patchهای محلی RI7-155/156/157 طبق بخش ۵ همین گزارش و Findings Register معتبرند؛ هیچ‌کدام Production deploy نشده‌اند.

**خلأ مقصد نهایی Arka Phone با تست دستی مالک تکمیل شد:** مالک تأیید کرد هر چهار URL به‌صورت جداگانه تست شده‌اند؛ هر دو URL مبدأ قدیمی Redirect یک‌مرحله‌ای به مقصد مصوب دارند و هر دو مقصد نهایی HTTP 200 برمی‌گردانند. این شاهد از نوع `OWNER_RUN_TEST` است و به‌عنوان Capture مستقل یا raw HTTP trace معرفی نمی‌شود.

**وضعیت نهایی A3: `COMPLETE_WITH_EVIDENCE_LIMITATIONS`.** محدودیت Darokhaneh درباره نبود سیگنال صریح robots/indexability حفظ می‌شود؛ نبود سیگنال به‌تنهایی اثبات noindex یا خطای فنی نیست. Schemaها با Parse و تطبیق محتوایی بررسی شده‌اند، نه Google Rich Results Test یا Validator خارجی. Patchهای RI7-155/156/157 صرفاً local validated هستند و Deploy نشده‌اند. هیچ تغییر Production، Deploy، Rollback، درخواست Indexing، Issue comment یا Board change توسط دستیار انجام نشده است.


## 9) تکمیل مقصد Arka Phone با تست دستی مالک — ۱۴ دسامبر ۲۰۲۶

پس از بررسی ZIP، مالک اعلام کرد چهار URL زیر را جداگانه و به‌صورت دستی تست کرده است:

| URL / نقش | نتیجه تأییدشده توسط مالک | نوع شاهد |
|---|---|---|
| `https://rajtm.ir/demos/raj-marmar/` — مبدأ قدیمی | Redirect یک‌مرحله‌ای به `/demos/marmar/` | `OWNER_RUN_TEST` |
| `https://rajtm.ir/demos/marmar/` — مقصد نهایی | HTTP 200 | `OWNER_RUN_TEST` |
| `https://www.rajtm.ir/demos/mobile-store/` — مبدأ قدیمی | Redirect یک‌مرحله‌ای مستقیم به `https://rajtm.ir/demos/arka-phone/`؛ زنجیره میانی `/demos/mobile-store/` وجود ندارد | `OWNER_RUN_TEST` |
| `https://rajtm.ir/demos/arka-phone/` — مقصد نهایی | HTTP 200 | `OWNER_RUN_TEST` |

این تأیید، خلأ مشخص Capture اولیه را از نظر نتیجه عملیاتی مقصد نهایی برطرف می‌کند. با این حال، چون برای تست دستی Header dump، HAR یا خروجی اسکریپت ضمیمه نشده، status و canonical/robots مقصد Arka Phone در این گزارش `OWNER_RUN_TEST` باقی می‌ماند و نباید به‌عنوان `INDEPENDENT_CAPTURE` بازنمایی شود.

### جمع‌بندی پذیرش A3
- Redirect مرمر: Capture مستقل مبدأ/مقصد PASS؛ تست دستی مالک نیز تأییدکننده است.
- Redirect Mobile Store به Arka Phone: Capture مستقل وجود دو پاسخ 301 را نشان می‌داد؛ تست دستی مالک تأیید می‌کند redirect نهایی مستقیم و یک‌مرحله‌ای است و مقصد 200 است.
- Work hrefها: هر دو href در HTML زنده Captureشده وجود دارند.
- JSON-LD Roastkhaneh، Aniline و Volta: هر سه JSON معتبر، یک canonical self و graph سازگار WebSite + WebPage دارند.
- Darokhaneh و Nabz: نتایج canonical طبق بخش 8.3؛ indexability داروخانه همچنان از این Capture قطعی نیست.
- RI7-155/156/157: Patchهای محلی معتبر؛ بدون Deploy.

**نتیجه:** A3 / Activity 6 از نظر خروجی و شواهد موجود تکمیل است؛ محدودیت‌های provenance و robots صریحاً حفظ شده‌اند. هیچ Issue comment یا Board update انجام نشده است.


## 10) گزارش مدیریتی و نتیجه پذیرش A3

**تصمیم اجرایی:** فعالیت A3 / Activity 6 با وضعیت `COMPLETE_WITH_EVIDENCE_LIMITATIONS` تکمیل شد. معیارهای Redirectهای مورد بررسی، Work hrefها، سه JSON-LD، و Canonicalهای Nabz با Capture یا تست مالک پوشش داده شده‌اند. وضعیت Darokhaneh از نظر robots/indexability عمداً نامشخص باقی مانده و در این فعالیت به‌عنوان نقص قطعی یا PASS گزارش نشده است. RI7-155/156/157 فقط Local Patch Validated هستند و Deploy آن‌ها جزو این تأیید نیست.

**مرز شواهد:** Capture خام مستقل برای مجموعه آزمون ۱۰ check در بخش ۸ موجود است. تست نهایی چهار URL در بخش ۹ صرفاً تأیید دستی مالک است؛ فایل HAR/Header dump برای آن ارائه نشده. گزارش مدیریتی نباید این دو نوع شاهد را با هم یکسان فرض کند.

**درخواست از مدیر:** بررسی و پذیرش نتیجه A3 با محدودیت‌های صریح فوق؛ به‌ویژه تصمیم درباره اینکه آیا بررسی جداگانه robots/indexability صفحه Darokhaneh لازم است یا به فعالیت دیگری ارجاع شود. این درخواست به معنی بستن Task #15 یا مجوز Deploy نیست.
