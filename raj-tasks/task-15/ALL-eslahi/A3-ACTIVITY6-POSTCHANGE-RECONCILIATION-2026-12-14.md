# Task 15 — A3 / Activity 6: Post-change evidence reconciliation

**تاریخ بررسی:** ۱۴ دسامبر ۲۰۲۶  
**دامنه:** دو Redirect قدیمی، hrefهای Work، Canonicalهای اصلاح‌شده فاقد Capture دقیق، JSON-LD سه Demo و Patchهای محلی RI7-155/156/157.  
**وضعیت:** `IN_PROGRESS — LOCAL PATCHES VALIDATED; OWNER-REPORTED LIVE CHANGES; FRESH LIVE CAPTURE BLOCKED`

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

**برای بستن کامل A3 هنوز لازم است**
- اجرای اسکریپت روی ویندوز مالک و ارائه ZIP خروجی؛ تا Trace زنده Redirect/Work، HTML سه Schema و Canonicalهای Darokhaneh/Nabz ثبت شود.
- بدون این ZIP، دو Redirect و سه Schema همچنان `OWNER_REPORTED` هستند و Capture مستقل پس از تغییر `NOT_TESTED/BLOCKED` باقی می‌ماند.

هیچ Production change، Deploy، Rollback، درخواست Indexing، Issue comment یا Board change توسط این اجرا انجام نشد.