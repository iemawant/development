# Task 15 — سند اجرایی اصلاحات نهایی طبق Review مدیریت

> **A2 update — 2026-12-21:** سورس قدیمی nested superseded شد. مبنای جاری commit `450eb85c691f6490627cc87a8979e5a7225d7813` در `21-DEC-in-progress/` root است؛ ۷۳/۷۳ Canonical در سورس منطبق‌اند. گزارش تازه: [A2 updated audit](../evidence/A2-SOURCE-AUDIT-2026-12-21-UPDATED.md). اسکریپت Patch قبلی DO NOT RUN است. Sitemap/robots/manifest/CSS و 404 همچنان بررسی جداگانه می‌خواهند؛ Production recapture انجام نشده.

**تاریخ مبنا:** ۱۲ دسامبر ۲۰۲۶  
**Issue:** [raj-web-ops #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15)  
**Review مرجع:** [کامنت نهایی مدیریت در ۱۲ دسامبر](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15#issuecomment-7654529777)  
**برنامه پیشین:** [leftover-12-12.md](./leftover-12-12.md)  
**هدف این سند:** تبدیل دستور نهایی ارشیا به مراحل اجرایی، خروجی قابل تحویل و معیار پذیرش؛ این سند مبنای پیشروی مرحله‌به‌مرحله است و جایگزین شواهد قبلی نمی‌شود.

> **وضعیت کلی:** Task #15 هنوز OPEN / Review است. فعالیت‌های ۱ تا ۹ از نظر محدوده مستندسازی پذیرفته شده‌اند؛ اما بسته تکمیلی محدود A/B/C زیر باید با خروجی واقعی تکمیل شود. «ثبت وضعیت» به‌تنهایی کافی نیست؛ هر مرحله باید capture، نتیجه آزمون، تصمیم یا محدودیت مستند داشته باشد.

---

## ۰. قواعد اجرا و مواردی که نباید تکرار شوند

### قواعد غیرقابل‌چشم‌پوشی
1. تمام تغییرات این کار فقط در مسیر `raj-tasks/task-15/` مخزن `iemawant/development` انجام شوند.
2. قبل از هر مرحله، شواهد فعلی و مستند مرتبط خوانده و تا جای ممکن reuse شود؛ فقط خلأ واقعی دوباره تست شود.
3. هیچ تغییر Production، Deploy، Rollback، تغییر robots/canonical/redirect/cache/WAF، درخواست Indexing یا تغییر تنظیم حساس بدون تأیید صریح جداگانه انجام نشود.
4. هیچ تصمیم درباره مالکیت دامنه، هم‌ارزی دو پروژه، intent یک alias یا معماری سایت با حدس گرفته نشود.
5. شواهد با نوع واقعی خود برچسب بخورند: `INDEPENDENT_CAPTURE`، `OWNER_RUN_TEST`، `OWNER_REPORTED`، `LOCAL_PATCH_VALIDATED`، `NOT_TESTED`، `BLOCKED` یا `DECISION_REQUIRED`.
6. نبود مدرک، PASS نیست؛ اما به‌تنهایی هم اثبات نقص فنی نیست.
7. Issue comment، تغییر Board و بستن Issue تا درخواست صریح کاربر انجام نشود.
8. تاریخچه و شواهد قبلی حذف یا بازنویسی نشوند؛ اصلاح تناقض‌ها با توضیح و ارجاع انجام شود.

### کارهای پذیرفته‌شده؛ دوباره اجرا نکن
- Item 12: re-audit موجود ۲۰۷ URL، با ۲۰۱ پاسخ 200، شش پاسخ 301 و بدون fetch failure؛ crawl کامل دوباره اجرا نشود.
- تعیین تکلیف ۲۱ alt؛ تکرار طبقه‌بندی لازم نیست.
- بررسی H1 در ۱۸ فایل HTML آرشیوی: ۱۸/۱۸ دقیقاً یک H1؛ فقط Change Control و شواهد انتشار را تکمیل کن.
- موجودی Sitemap: XML دانلودشده ۵۳ `loc` یکتا و بدون duplicate؛ اختلاف parser قدیمی ۵۲/۵۳ با توضیح حفظ شود، نه اینکه دوباره sitemap ساخته شود.
- بررسی ۱۳۸ مقصد لینک داخلی؛ تکرار نشود.
- Item 11: ۱۸ رابطه لینک داخلی روی ۸ صفحه، فقط Local؛ Deploy بخشی از این کار نیست.
- Item 14: بازیابی ایزوله Backup در محدوده مصوب پذیرفته شده؛ بازگشایی نکن.
- Activity 5: سه Patch Schema فقط در محدوده Local پذیرفته شده‌اند؛ Production مجاز نیست.
- ۱۹ مورد noindex عمدی بدون تغییر بمانند. چهار زیرصفحه Tala مطابق Item 3 و RI7-124/126/128/131 با `index,follow` گزارش‌شده حفظ شوند.
- Bingbot 403 حل نشده، اما طبق تصمیم مدیریت مانع بستن Task 15 نیست و باید خارج از این تسک پیگیری شود.
- CrUX/Field CWV در نبود دسترسی، با برچسب عدم دسترسی ثبت شود؛ داده ساختگی یا صفر جایگزین نشود.
- ۱۵۴ URL Inspection دوباره اجرا نشود، مگر شاهد تازه و دلیل مشخص برای Regression وجود داشته باشد.

---

# بسته A — P1: اعتبارسنجی یافته‌های قابل حل

## A1. Activity 3 — اعتبارسنجی ۷ یافته Redirect و Missing Canonical

**شناسه‌ها**
- Redirect: `RI7-013`، `RI7-022`، `RI7-042`، `RI7-129`
- Missing canonical: `RI7-018`، `RI7-019`، `RI7-037`
- بررسی اختلافی محدود: `RI7-027` (Ivan) و چهار مورد H1 missing که در re-audit جدید دوباره گزارش شده‌اند.

**روش اجرا**
1. ابتدا شواهد قبلی هر ID را از Findings Register، گزارش Activity 3 و captureهای آرشیوی پیدا کن؛ آن‌ها را دوباره‌کاری نکن.
2. برای هر URL فقط خلأهای موجود را تکمیل کن:
   - URL مبدأ و لینک `href` واقعی که به آن اشاره می‌کند؛
   - HTTP status مبدأ؛
   - هدر `Location` در صورت Redirect؛
   - زنجیره و URL نهایی؛
   - هدرهای پاسخ مرتبط؛
   - raw HTML پاسخ و وجود/مقدار canonical؛
   - مقصد نهایی: HTTP status، canonical و indexability.
3. Redirect را فقط وقتی defect بدان که مقصد اشتباه، زنجیره ناموجه، loop، مقصد ناموجود یا ناسازگاری با intent صفحه ثابت شود.
4. برای missing canonical مشخص کن آیا صفحه باید self-canonical داشته باشد یا طبق معماری مصوب استثناست. صرف نبود تگ، بدون policy و intent، به‌تنهایی مجوز patch نیست.
5. درباره Ivan و چهار H1 اختلافی، raw HTML را با DOM/رفتار route مقایسه کن. نتیجه قبلی را بدون شاهد نقض نکن.
6. فقط اگر نقص واقعی و قابل اصلاح ثابت شد، Patch محلی تهیه و تست before/after انجام بده. هیچ Patch زنده‌ای انجام نشود.

**خروجی لازم**
- جدول ۷ یافته با ستون‌های ID، Source URL، Source href، Status، Location/Final URL، Destination status/indexability، Raw canonical، تصمیم (VALID / INTENTIONAL / DEFECT / DECISION_REQUIRED / UNVERIFIED)، شواهد و اقدام بعدی.
- ردیف جدا برای RI7-027 و چهار اختلاف H1 با توضیح اختلاف raw/DOM و نتیجه.
- اگر Patch محلی لازم شد: Diff محدود، تست قبل/بعد و روش Rollback پیشنهادی.

**معیار پذیرش:** هر مورد یا با شواهد کافی تعیین تکلیف شده، یا با سؤال مشخص و مسئول تصمیم به `DECISION_REQUIRED` منتقل شده باشد. نقص معتبر مهم بدون اقدام باقی نماند.

## A2. بسته تصمیم مالک برای ۹۳ Canonical Mapping

**دامنه**
- ۷۳ رابطه صنعتی / cross-domain؛
- ۱۹ رابطه same-host؛
- مورد `RI7-132`.

**روش اجرا**
1. جدول موجود را مبنا قرار بده؛ ۹۳ اصلاح جدید نساز و canonicalها را انبوه تغییر نده.
2. هر ردیف را در خوشه‌های migration / path-parity / demo equivalence / same-host alias / cross-subdomain دسته‌بندی کن.
3. برای هر خوشه یک یا چند نمونه نماینده انتخاب کن و موارد استثنا را جدا نشان بده.
4. برای هر رابطه این موارد را ثبت کن:
   - Source URL و Target URL؛
   - الگوی مسیر و رابطه احتمالی migration/هم‌ارزی؛
   - پاسخ HTTP و URL نهایی مقصد؛
   - canonical مقصد و وضعیت indexability؛
   - شواهد محتوایی/کارکردی هم‌ارزی، اگر موجود است؛
   - intent فعلی قابل اثبات و تصمیم لازم.
5. برای ۱۹ رابطه مستقل same-host، هم‌ارزی محتوایی/موجودیتی را جداگانه بسنج؛ same-host بودن به‌تنهایی دلیل canonical نیست.
6. برای RI7-132 مشخص کن آیا دو پروژه واقعاً یک دارایی/محتوا هستند یا خیر؛ اگر مدرک کافی نیست، سؤال روشن به مالک بده.
7. فقط ردیف‌های فاقد شاهد یا تصمیم را برای مدیریت ارسال کن. تصمیم معماری/مالکیت را حدس نزن.

**خروجی لازم**
- یک Decision Matrix قابل مرور، خلاصه تعداد هر خوشه، نمونه‌های نماینده، استثناها و فهرست سؤال‌های بی‌پاسخ.
- هر مورد وابسته به تصمیم مالک با مسئول پیگیری و سؤال دقیق ثبت شود.

**معیار پذیرش:** همه ۹۳ رابطه دارای مسیر تصمیم و شاهد/محدودیت مشخص باشند. موارد نیازمند تصمیم مالک پس از ثبت شواهد و تعیین مسئول، blocker مصنوعی خاتمه نیستند؛ اما نقص فنی معتبر نباید نادیده گرفته شود.

### A2 owner-decision update — 13 December 2026

دو پاسخ متوالی مدیریت در Issue #15 (کامنت‌های 7671201404 و 7671296899) خوانده و در ماتریس ۹۳ ردیفی اعمال شدند. پاسخ دوم بند قبلی مربوط به انتظار تصمیم خوشه صنعتی را صریحاً جایگزین می‌کند.

- ۷۳ ردیف RI7-044 تا RI7-116: هر صفحه مستقل و دارای self-canonical دقیقاً برابر Source Final URL در `rajtm.ir/demos/raj-industrial/`؛ مسیر زبان/زیرصفحه حفظ؛ بدون redirect و بدون درخواست به `rajindustrial.ir`.
- ۱۹ ردیف Same-host: ده canonical-only candidate در RI7-014/015/017/024/031/043/119/120/121/133؛ ۹ ردیف KEEP در RI7-012/016/020/025/038/039/041/117/118.
- RI7-016: Ashpazkhaneh و Khanehno مستقل‌اند. RI7-025: Fooladin مستقل است؛ برای `/industrial-demo/` هیچ 301/ادغامی مجاز نیست. در Work HTML آرشیوی 2026-12-10 هر دو href قدیمی و رسمی دیده می‌شود؛ بررسی و اصلاح href فقط پس از دسترسی به Work source فعلی.
- RI7-132: Volta self-canonical در rajtm.ir باقی می‌ماند؛ هیچ انتقال به demos.rajtm.ir انجام نمی‌شود.
- مالک فقط آماده‌سازی و تست Local را مجاز کرده است؛ Production/Deploy/Redirect/robots/Sitemap/Indexing مجاز نیست.
- ماتریس و گزارش تصمیم مالک در `ALL-eslahi/A2-CANONICAL-DECISION-MATRIX.csv` و `ALL-eslahi/A2-OWNER-DECISION-AND-LOCAL-PATCH-PLAN-2026-12-13.md` ثبت شدند.
- **محدودیت اجرا:** در snapshot مخزن، سورس editable فعلی برای ۷۳ صفحه صنعتی و ۱۰ هدف same-host وجود ندارد؛ فقط capture/evidence وجود دارد. بنابراین generator/template inspection و local diff/test هنوز شروع نشده‌اند و تا دریافت کپی فعلی سورس در وضعیت BLOCKED می‌مانند. هیچ patch از HTML capture قدیمی ساخته نشد.

**A2 status: OWNER DECISIONS COMPLETE (93/93); LOCAL PATCH PREPARATION BLOCKED ON CURRENT SOURCE COPY; NOT PRODUCTION-DEPLOYED.**

## A3. Activity 6 — Capture محدود پس از تغییرات گزارش‌شده

**موارد**
- Redirect: `/demos/raj-marmar/` → `/demos/marmar/`
- Redirect: `/demos/mobile-store/` → `/demos/arka-phone/`
- Canonicalهای اصلاح‌شده‌ای که هنوز فهرست دقیق فایل/URL و شاهد پس از تغییر ندارند.
- JSON-LD سه Demo: Roastkhaneh، Aniline، Volta.

**روش اجرا**
1. برای هر دو Redirect، پاسخ مبدأ، status، Location، URL نهایی و status مقصد را capture کن.
2. لینک `href` واقعی در صفحه Work را بررسی و ثبت کن؛ صرف تست مستقیم URL کافی نیست.
3. مقصدها از نظر canonical و indexability بررسی شوند.
4. فهرست canonicalهای واقعاً اصلاح‌شده را از مستندات استخراج کن؛ فقط مواردی که شاهد دقیق ندارند capture شوند.
5. JSON-LD هر سه Demo را از منبع/نسخه موجود استخراج و parse کن. نوع Schema و URL آن باید با canonical صفحه سازگار باشد؛ ادعای Product/Offer یا اطلاعات تجاری غیرواقعی نباید وجود داشته باشد.
6. RI7-155/156/157 را مطابق تصمیم مدیریت `LOCAL_PATCH_VALIDATED` ثبت کن؛ اگر مدرک محلی در ریپو موجود است، همان را ارجاع بده و فقط خلأ را تکمیل کن.
7. برای انتشار احتمالی هر Patch فقط Diff محدود و Rollback آماده کن؛ Deploy نکن.

**خروجی لازم**
- جدول Redirectها همراه Work href و وضعیت مقصد؛
- فهرست URL/file مربوط به canonicalهای اصلاح‌شده و capture هرکدام؛
- نتیجه parse و بررسی معنایی JSON-LD برای سه Demo؛
- Diff و Rollback پیشنهادی برای Patchهای محلی.

**معیار پذیرش:** شواهد post-change موجود و قابل ردیابی باشند؛ هیچ ادعای Google recrawl یا اعتبارسنجی خارجی بدون مدرک مطرح نشود.

---

# بسته B — P1: سه کنترل NOT TESTED و پوشش صفحات اصلی

## B1. Activity 8 — تست Read-only روی شش صفحه

**صفحات هدف**
1. Home
2. Services
3. Work
4. Blog Hub
5. یک مقاله وبلاگ
6. یک Case Study

**محدودیت اجرا:** فقط درخواست‌های کم‌فشار و بررسی passive روی دامنه مجاز. بدون اسکن تهاجمی، تست ورود، تغییر WAF، تغییر Cache/Hosting یا انتشار هرگونه اطلاعات محرمانه.

### B1-a. Cache behavior
برای هر صفحه:
- یک درخواست اولیه و یک درخواست تکراری انجام بده؛
- status، زمان پاسخ در صورت قابل اندازه‌گیری و هدرهای `Cache-Control`، `ETag`، `Last-Modified`، `Vary` و `Expires` را ثبت کن؛
- اگر مناسب بود یک درخواست شرطی با ETag یا Last-Modified انجام بده و نتیجه را ثبت کن؛
- نبودن یک هدر را خودکار defect یا الزام به تغییر تلقی نکن.

### B1-b. استخراج متن اصلی
برای هر صفحه یک نمونه واقعی از خروجی استخراج ثبت کن:
- عنوان؛
- متن اصلی/بدنه؛
- لینک‌های اصلی؛
- موارد ناوبری، footer، CTA یا متن‌های تکراری که اشتباهاً با متن اصلی مخلوط شده‌اند.
خروجی را با HTML یا صفحه مرجع مقایسه کن و کیفیت استخراج را با مثال مشخص توضیح بده.

### B1-c. بررسی امنیتی غیرمخرب
برای هر صفحه/میزبان مرتبط:
- HTTPS و اعتبار hostname؛
- اعتبار و انطباق گواهی TLS؛
- هدرهای عمومی `Strict-Transport-Security`، `Content-Security-Policy`، `X-Content-Type-Options` و `Referrer-Policy`؛
- Mixed Content قابل مشاهده؛
- افشای غیرعمدی اطلاعات حساس در پاسخ عمومی.
هر کنترل را جداگانه PASS / FINDING / NOT OBSERVED / NOT TESTED ثبت کن. نبود یک هدر را بدون ارزیابی ریسک و نیاز سایت، دستور تغییر تلقی نکن.

**خروجی لازم**
- جدول شش صفحه × سه کنترل؛
- نمونه پاسخ/هدرهای لازم با حذف هر داده حساس؛
- نمونه واقعی متن استخراج‌شده و مقایسه؛
- محدودیت هر تست و یافته‌های مشخص.

**معیار پذیرش:** نتیجه per-URL و per-control ثبت شود. از عبارت کلی «Security PASS» یا «همه صفحات امن‌اند» استفاده نشود.

## B2. T-SEO-002 / T-SEO-003 / T-SEO-004 — Sitemap، Blog Hub و Case Studies

### B2-a. Sitemap — ۵۳ URL
1. از XML موجود و crawl قبلی استفاده کن.
2. برای هر ۵۳ URL شواهد موجود HTTP 200، canonical و indexability را به هم متصل کن.
3. فقط URLهایی را که یکی از این شواهد را ندارند یا شاهدشان مبهم/قدیمی است، دوباره بررسی کن.
4. موارد استثنا را با دلیل مشخص ثبت کن؛ کل crawl یا sitemap audit را از ابتدا تکرار نکن.
5. اختلاف ۵۲/۵۳ parser را به‌عنوان اختلاف گزارش تاریخی حفظ کن؛ ۵۳ URL یکتای XML و Search Console را بدون شاهد تازه زیر سؤال نبر.

### B2-b. Blog Hub
یک capture واقعی و قابل بررسی از این موارد تهیه کن:
- HTML اولیه (View Source/raw response)؛
- DOM مرورگر پس از رندر؛
- لینک‌های `href` مربوط به هر ۱۸ مقاله؛
- نمونه رفتار صفحه‌بندی و لینک صفحات بعدی؛
- تفاوت‌های مهم raw HTML و DOM، اگر وجود دارد.
خروجی خالی/صفر بایت، capture معتبر محسوب نمی‌شود. اگر ابزار DOM در دسترس نبود، آن را صریحاً NOT TESTED ثبت کن و raw HTML را جداگانه تحویل بده.

### B2-c. شش Case Study
برای هر ۶ صفحه یک ماتریس واحد بساز و آخرین شواهد موجود را کنار هم قرار بده:
- HTTP status و redirect؛
- robots meta / X-Robots-Tag در صورت وجود؛
- canonical؛
- حضور/عدم حضور در Sitemap؛
- Search Console Inspection موجود و تاریخ/نوع آن؛
- Title، meta description و Schema از capture موجود.
هیچ URL Inspection جدید یا درخواست Indexing انجام نده. فقط خلأ واقعی یا regression را بررسی کن.

**خروجی لازم**
- ماتریس ۵۳ URL با لینک شواهد و علامت‌گذاری فقط خلأها؛
- Blog Hub raw HTML و DOM capture یا محدودیت مستند، فهرست ۱۸ href و نمونه pagination؛
- ماتریس شش Case Study و خلاصه Title/meta/schema صفحات اولویت‌دار.

**معیار پذیرش:** وضعیت صفحات مهم و صفحات یتیم/بدون شاهد روشن شود؛ ادعای graph کامل یا تستی که اجرا نشده مطرح نشود. گراف ۳۲ صفحه و ledger ۱۳۸ مقصد تکرار نشود.

### B2 — Final execution record (2026-12-15; closed with limitations)
- وضعیت فعالیت: `CLOSED_WITH_LIMITATIONS`؛ پذیرش فنی: `ACCEPTED_WITH_LIMITATION`. این وضعیت فقط برای B2 است و به معنی بستن Issue #15 یا سایر فعالیت‌های Task 15 نیست.
- B2-a Sitemap: ۵۳ URL یکتا؛ ۵۳/۵۳ HTTP 200، بدون Redirect، Duplicate یا Canonical mismatch. دو Capture اختصاصی هدر، ۶ Case Study و ۵۳ URL Sitemap را پوشش دادند؛ X-Robots-Tag در ۵۹/۵۹ پاسخ نهایی غایب بود (`ABSENT_IN_FINAL_RESPONSE`). نبود هدر به‌تنهایی noindex یا نقص indexability نیست.
- B2-b Blog Hub: Raw HTML و DOM واقعی ثبت شد؛ ۲۹ کارت مقاله، ۲۹ مقصد یکتا، ۵۸ anchor عنوان/CTA و ۲۹/۲۹ مقصد حاضر در Sitemap. شش کارت در هر صفحه یعنی ۵ صفحه با توزیع ۶/۶/۶/۶/۵. مالک تغییر شماره صفحه و مجموعه مقالات با Next/Previous را دستی تأیید کرد (`OWNER_MANUAL_TEST = PASS`). تست خودکار مرزها و عدم تکرار/حذف هنوز PASS نشده و به دستیار AI ارشیا واگذار شد؛ هیچ PASS خودکاری ادعا نمی‌شود.
- شمارش ۳۹ URL خام در اسکریپت اولیه شامل URLهای article-like غیرمقاله‌ای نیز بود؛ معیار نهایی تعداد مقاله بر اساس ۲۹ کارت DOM و manifest اختصاصی ۲۹ مقصد است. مقدار ۷ صفحه در Summary اولیه بر مبنای شمارش ۳۹ لینک خام معتبر نیست؛ محاسبه نهایی ۵ صفحه است.
- B2-c شش Case Study: هر ۶ صفحه HTTP 200، بدون Redirect، self-canonical، دارای Title و Meta Description، حاضر در Sitemap و دارای لینک ورودی از Work بودند. Schema observation به‌صورت per-page در ماتریس ثبت شده است؛ JSON-LD در Capture شش صفحه شناسایی نشد.
- GSC: سابقه ذخیره‌شده برای Hamisa و Nova Pet پیدا شد (۲/۶). سابقه چهار مورد Rafting Parsi، Raika، Takapo و Pari Gold در مخزن بررسی‌شده پیدا نشد و `NOT_LOCATED_IN_REVIEWED_REPOSITORY_EVIDENCE` ثبت شد؛ این برچسب اثبات عدم بازرسی Google نیست. هیچ URL Inspection، Live Test یا درخواست Indexing جدید انجام نشد.
- اختلاف تاریخی parser برابر ۵۲/۵۳ طبق دستور سند حفظ شد؛ XML و Search Console ۵۳ URL را نشان می‌دهند و علت اختلاف تاریخی در شواهد موجود معلوم نیست.
- انحراف روش: اجرای زنده مجدد ۵۳ URL انجام شد، با وجود اینکه روش سند بررسی هدفمند خلأها را ترجیح می‌داد؛ این اجرا به‌عنوان تأیید تکمیلی و انحراف روش افشا شده است.
- تغییر Production، Search Console mutation، Issue #15 closure یا Board transition انجام نشد. تست خودکار Pagination به‌عنوان پیگیری مستقل به دستیار AI ارشیا واگذار شده است.
- گزارش نهایی: `ALL-eslahi/A14-DEC/B-15-DEC/B2-FINAL-COMPLETION-REPORT-2026-12-15.md`.
---

# بسته C — P1/P2: Change Control، اصلاح گزارش‌ها و تحویل نهایی

## C1. Change Control اصلاح H1 در ۱۸ مقاله
- دستور `7650727668` فقط اصلاح Local و بدون Deploy را مجاز می‌کرد؛ بعداً مالک انتشار روی هاست را گزارش کرده است.
- نتیجه فنی ۱۸/۱۸ و یک H1 پذیرفته شده و نباید دوباره اجرا شود.
- فقط این موارد را ثبت کن:
  1. مرجع واقعی مجوز انتشار روی هاست، اگر موجود است؛
  2. فهرست دقیق ۱۸ فایل/URL تغییرکرده؛
  3. Diff یا نسخه قبل/بعد قابل مقایسه؛
  4. روش Rollback؛
  5. اگر baseline یا مجوز مستند در دسترس نیست، همان محدودیت را صریح ثبت کن.
- مجوز عطف‌به‌ماسبق نساز و برای رفع ابهام، تغییر/rollback زنده انجام نده.
- Item 11 همچنان Local-only است و نباید با این انتشار اشتباه شود.

**خروجی:** Change-Control Record با وضعیت مدرک مجوز، فهرست فایل‌ها، Diff، Rollback و محدودیت‌ها.

## C2. CWV — فقط دو Finding باز
**موارد**
- `RI7-154`: LCP موبایل Blog Hub؛
- `RI7-154`: CLS صفحه Tala.

**روش اجرا**
1. فقط trace یا داده‌ای را بررسی کن که عنصر واقعی LCP و منبع Layout Shift را نشان دهد.
2. عامل واقعی را مشخص کن؛ صرف مشاهده عدد LCP/CLS برای نسبت دادن علت کافی نیست.
3. اگر trace در دسترس نیست، دقیقاً نوع داده/دسترسی لازم را ثبت کن.
4. در صورت امکان، طرح اصلاح کم‌ریسک Local و آزمون مقایسه‌ای قبل/بعد پیشنهاد بده؛ هیچ Patch یا Deploy بدون تأیید جداگانه انجام نشود.
5. بهینه‌سازی‌های دیگر را P2 آینده نگه دار. GTM حذف نشود و Cache/Production تغییر نکند.

**خروجی:** برای هر دو صفحه trace/عنصر عامل یا درخواست دقیق داده لازم، فرضیه قابل آزمون و پیشنهاد Local-only.

**معیار پذیرش:** دو Finding تعیین تکلیف شفاف شوند؛ اگر وابسته به ابزار یا ورودی مالک‌اند، با مسئول و اقدام بعدی ثبت شوند.

## C3. اصلاح ناسازگاری‌های مستندات و Findings Register
این موارد را با حفظ تاریخچه اصلاح کن:

1. **Tala:** هرجا Activity 8 چهار زیرصفحه Tala را با وضعیت تاریخی noindex نشان می‌دهد، آن را با Item 3 و RI7-124/126/128/131 و وضعیت گزارش‌شده `index,follow` هماهنگ کن. روشن کن که ۱۹ مورد noindex عمدی دیگر تغییر نمی‌کنند.
2. **ردیف ۷ ماتریس:** با شواهد Item 4 (۱۳۸ مقصد / ۵۰ مبدأ) تکمیل شود؛ ادعای graph کامل نکن.
3. **CSV، شناسه‌های RI7-144 تا RI7-147:** متن طولانی شاهد که اشتباهاً داخل `validation_status` قرار گرفته به ستون شرح/شواهد مناسب منتقل شود؛ `validation_status` باید مقدار استاندارد و کوتاه داشته باشد. متن شاهد حذف نشود.
4. **RI7-155 تا RI7-157:** وضعیت با تصمیم و Patch محلی Activity 5 همگام شود: `LOCAL_PATCH_VALIDATED`، نه ادعای Production deployed.
5. **T-SEO-008:** وضعیت `DEFERRED` مطابق تصمیم‌های اخیر حفظ و در جدول‌ها/README همسان شود.
6. تاریخچه و گزارش‌های پیشین حذف نشوند؛ برای اصلاح، تاریخ و توضیح تغییر ثبت شود.

**خروجی:** فایل‌های اصلاح‌شده، Diff، و فهرست محل‌هایی که اصلاح شده‌اند.

## C4. Crosswalk بک‌لاگ خصوصی مدیریت
نیازی به دسترسی کامل مخزن خصوصی نیست؛ Crosswalk خلاصه کافی است.

| شناسه | دستور مدیریت / اقدام لازم |
|---|---|
| T-SEO-014/015/016/017/018/020 | طبق الحاقیه ۲۴ نوامبر سابقه تکمیل، آماده تصمیم یا جایگزین دارند؛ شواهد مرتبط را لینک کن و دوباره اجرا نکن. |
| T-SEO-021/022 | طبق دستور ۹ دسامبر فقط Regression بررسی شود؛ تست جدید فقط با شاهد Regression. |
| T-SEO-001/002/003/004/005/006/007/009/010/011/012/019/023 | به فعالیت/شاهد مرتبط در بسته A/B/C ارجاع بده؛ تست موازی و تکراری نساز. |
| T-SEO-008 | `DEFERRED`؛ در این بسته بازگشایی نشود. |

**خروجی:** جدول ID، تصمیم/وضعیت، ارجاع به سند یا شاهد، و اقدام بعدی/مالک. برای مواردی که شواهد دقیق ندارند، سؤال مشخص ثبت شود.

## C5. بسته نهایی مستندات و Commit
پس از تکمیل A/B/C، یک مجموعه commit محدود و قابل ردیابی بساز. حداقل تحویل‌ها:

1. همین سند اجرایی به‌روز با وضعیت هر مرحله و لینک شواهد؛
2. README خلاصه نهایی با تاریخ واقعی اجرا؛
3. Evidence Index شامل لینک مستقیم به captureها، گزارش‌ها، CSVها و Diffها؛
4. Findings Register به‌روز با status استاندارد و بدون ادعای رفع‌نشده؛
5. Decision Matrix برای ۹۳ canonical mapping؛
6. ماتریس شش صفحه Activity 8، ماتریس ۵۳ URL Sitemap، Blog Hub و شش Case Study؛
7. Change-Control Record مربوط به H1؛
8. CWV follow-up برای Blog Hub و Tala؛
9. Crosswalk بک‌لاگ مدیریت؛
10. جدول نهایی A/B/C شامل نتیجه، شاهد، محدودیت، نقص واقعی، Patch محلی، وابستگی مالک و پیشنهاد پیگیری جداگانه.

**قواعد گزارش نهایی**
- زمان‌هایی که مدرک ندارند «نامشخص» بمانند.
- روزنگار قبلی حفظ شود.
- گزارش حجیم تکراری یا گزارش صرفاً «هنوز انجام نشده» نساز؛ هر سند باید خروجی/تصمیم/محدودیت واقعی داشته باشد.
- لینک مستقیم به commit و فایل‌های شواهد در README درج شود.

---

## ۱. ترتیب پیشنهادی اجرا

| گام | کار | اولویت | خروجی برای رفتن به گام بعد |
|---:|---|---|---|
| 1 | A1 — هفت Redirect/Canonical و موارد اختلافی | P1 | جدول تعیین تکلیف و Patch محلی احتمالی |
| 2 | A2 — بسته تصمیم ۹۳ Canonical | P1 | Decision Matrix و سؤال‌های مالک |
| 3 | A3 — Captureهای Activity 6 و Schema سه Demo | P1 | شواهد post-change و Diff/Rollback |
| 4 | B1 — Cache، استخراج متن و امنیت passive | P1 | ماتریس شش صفحه با شواهد |
| 5 | B2 — Sitemap، Blog Hub و شش Case Study | P1 | سه خروجی B2-a/b/c |
| 6 | C1 — Change Control مربوط به H1 | P1 | Change-Control Record |
| 7 | C2 — دو Finding مربوط به CWV | P1/P2 | Trace یا ورودی لازم و پیشنهاد Local |
| 8 | C3 — اصلاح ناسازگاری مستندات/CSV | P1 | Diff و فهرست اصلاحات |
| 9 | C4 — Crosswalk بک‌لاگ مدیریت | P1 | جدول ارجاع و وضعیت |
| 10 | C5 — README، Evidence Index و گزارش نهایی | P1 | Commit نهایی و بسته قابل Review |

این ترتیب قابل جابه‌جایی است اگر یک مرحله به ورودی مالک/دسترسی وابسته باشد؛ در آن حالت blocker دقیق ثبت و به کار مستقل بعدی برو. مورد مسدودشده را PASS اعلام نکن.

---

## ۲. تعریف وضعیت و معیار خروج هر مرحله

از این وضعیت‌ها استفاده کن:
- `NOT_STARTED`: هنوز شروع نشده.
- `IN_PROGRESS`: اجرا در حال انجام است.
- `PASS`: آزمون مشخص با شاهد کافی موفق بوده.
- `FINDING_CONFIRMED`: نقص فنی واقعی با شاهد اثبات شده؛ اقدام لازم تعیین شود.
- `LOCAL_PATCH_VALIDATED`: اصلاح فقط در نسخه محلی انجام و تست شده؛ Deploy نشده.
- `OWNER_REPORTED`: مالک انجام کار را گزارش کرده ولی capture مستقل موجود نیست.
- `DECISION_REQUIRED`: شواهد فنی آماده است، تصمیم مالک/مدیریت لازم است.
- `NOT_TESTED`: تست انجام نشده؛ علت ثبت شود.
- `BLOCKED`: به علت دسترسی/ورودی/مجوز ناموجود امکان ادامه نیست.
- `DEFERRED`: مدیریت/مالک صریحاً به زمان یا تسک دیگری موکول کرده.
- `ACCEPTED_WITH_LIMITATION`: خروجی در محدوده تعریف‌شده پذیرفته شده و محدودیت مشخص مانع مصنوعی اتمام نیست.

هر مرحله فقط وقتی قابل بستن است که:
1. خروجی تعریف‌شده در همین سند ایجاد شده باشد؛
2. لینک/مسیر شاهد دقیق ثبت شده باشد؛
3. محدودیت و نوع مدرک صریح باشد؛
4. نقص معتبر یا اصلاح شده باشد یا اقدام/مالک/تصمیم بعدی مشخص داشته باشد؛
5. هیچ اقدام Production بدون مجوز انجام نشده باشد.

## ۳. موارد خارج از اختیار این سند

- Deploy یا Rollback هر Patch؛
- تغییر Canonical، Redirect، robots، Sitemap، Cache، GTM، WAF، TLS یا تنظیمات Hosting در Production؛
- درخواست Indexing یا Live Test جدید در Search Console؛
- حذف noindexهای عمدی؛
- تصمیم‌گیری به‌جای مالک درباره هم‌ارزی دامنه‌ها/پروژه‌ها؛
- پیگیری Bingbot 403 به‌عنوان blocker این تسک؛
- بستن Issue یا تغییر وضعیت Board.

هرکدام از موارد بالا به تأیید صریح و جداگانه نیاز دارد یا طبق تصمیم مدیریت خارج از محدوده Task #15 است.

---

## ۴. معیار نهایی آماده‌بودن Task #15 برای Review

Task #15 زمانی برای Review نهایی آماده است که:
- بسته A تکمیل شده و هر یافته قابل‌حل تعیین تکلیف فنی شده باشد؛
- بسته B برای سه کنترل NOT TESTED خروجی واقعی داشته باشد یا وابستگی/محدودیت مستند و قابل تصمیم داشته باشد؛
- بسته C تمام تناقض‌ها و وضعیت‌های ثبت‌شده را اصلاح کرده و اسناد نهایی لینک‌دار آماده باشند؛
- موارد وابسته به مالک با سؤال دقیق و مسئول پیگیری مشخص شده باشند؛
- هیچ نقص معتبر مهمی بدون اقدام رها نشده باشد؛
- شواهد قبلی پذیرفته‌شده دوباره‌کاری نشده باشند.

**آماده Review بودن به معنی بسته‌شدن خودکار Issue نیست.** پس از تحویل بسته، باید Review و تصمیم صریح مسئول تأیید دریافت شود. تا آن زمان Issue #15 در وضعیت OPEN / Review می‌ماند.

---

## ۵. ثبت پیشرفت اجرا

این جدول را در طول اجرا به‌روزرسانی کن؛ برای هر مرحله تاریخ واقعی، وضعیت، لینک خروجی و مانع احتمالی درج شود.

| کد | مرحله | وضعیت اولیه | تاریخ اجرا | خروجی/شاهد | مانع یا تصمیم لازم |
|---|---|---|---|---|---|
| A1 | Activity 3 — هفت Redirect/Canonical و اختلاف‌ها | COMPLETE | 2026-12-14 | ALL-eslahi/A1-VALIDATION-REPORT-2026-12-13.md; A1-FINDINGS-MATRIX.csv; A1-POSTFIX-CAPTURE-2026-12-13.md; A1-AMBRA-DIG-E-AVAL-POSTFIX-CAPTURE-2026-12-13.md | معیارهای A1 تکمیل؛ provenance و محدودیت‌های owner-run capture / source-href scan / DOM و asset صریح ثبت شد؛ بدون کامنت یا Board change |
| A2 | Decision Matrix — ۹۳ Canonical mapping | EVIDENCE_RECONCILED_93_93; OVERALL_SOURCE_DEPENDENCY_OPEN | 2026-12-14 | ALL-eslahi/A2-93-ROW-FINAL-EVIDENCE-RECONCILIATION-2026-12-14.md; A2-CANONICAL-DECISION-MATRIX.csv | Current editable source/template for 73 industrial pages, local diff/rollback, sitemap and internal-link validation not available; do not mark A2 fully closed |
| A3 | Activity 6 — Redirect/Canonical/Schema captures | COMPLETE_WITH_EVIDENCE_LIMITATIONS | 2026-12-14 | ALL-eslahi/A3-ACTIVITY6-POSTCHANGE-RECONCILIATION-2026-12-14.md; ALL-eslahi/A14-DEC/A3/Task15-A3-Live-Capture-20261214-142322/; ALL-eslahi/scripts/Task15-A3-PostChange-Live-Capture.ps1; activity5/patches/ (RI7-155/156/157) | گزارش مدیریتی تکمیل شد. Capture مستقل: Marmar، Work hrefها، سه JSON-LD و Nabz PASS؛ تست دستی مالک: دو Redirect یک‌مرحله‌ای و دو مقصد HTTP 200. محدودیت‌ها: تست دستی raw trace ندارد؛ robots/indexability داروخانه نامشخص؛ RI7 patches فقط Local و بدون Deploy. برای پذیرش مدیریتی؛ بدون تغییر Board/Issue status |
| B1 | Activity 8 — Cache/Extraction/Security | ACCEPTED_WITH_LIMITATION | 2026-12-15 | ALL-eslahi/A14-DEC/B-15-DEC/B1-ACTIVITY8-RECONCILIATION-2026-12-15.md; Task15-B1-Capture-20261215-125413/; Task15-B1-Encoding-Validation-20261215-131707/ | Cache 6/6 completed; main extraction reviewed for 6/6; passive security observations recorded for 6/6. Encoding test's 1/6 summary was a decoder false negative: raw bytes valid UTF-8 6/6 and one UTF-8 meta per page. Original article/case-study browser confirmation URLs differ from the original capture URLs; TLS certificate metadata and browser DOM remain unobserved. No production changes, Issue comment, Board transition, or closure. |
| B2 | Sitemap/Blog Hub/۶ Case Studies | ACCEPTED_WITH_LIMITATION | 2026-12-15 | ALL-eslahi/A14-DEC/B-15-DEC/B2-ACTIVITY-RECONCILIATION-2026-12-15.md; B2-FINAL-EVIDENCE-RECONCILIATION-ADDENDUM-2026-12-15.md; B2-A-53-URL-MATRIX-2026-12-15.csv; B2-B-BLOG-HUB-RECONCILIATION-2026-12-15.md; B2-C-SIX-CASE-STUDY-MATRIX-2026-12-15.csv; Task15-B2-XRobots-Capture-20261215-171455/; Task15-B2-XRobots-Capture-20261215-171532/ | X-Robots-Tag independently captured: absent in 6/6 Case Study and 53/53 sitemap final HTTP responses (59/59 HTTP 200, 0 redirects/errors). Historical GSC per-URL records found for Hamisa and Nova Pet (2/6); four not located in reviewed repo. Blog pagination owner manual test PASS; browser automation click sequence not completed. 12/15 sitemap raw body not archived; historical 52/53 parser identity unresolved. No new GSC Inspection or indexing request. |
| C1 | H1 Change Control | CHANGE_CONTROL_RECORDED / DECISION_REQUIRED | 2026-12-21 | evidence/H1-CHANGE-CONTROL-RECORD-2026-12-21.md | Source H1 18/18 و non-H1 hash 18/18؛ DOM capture ناموفق؛ Production authorization NOT LOCATED؛ تصمیم مدیریت لازم |
| C2 | CWV Blog Hub و Tala | BLOCKED_TRACE_REQUIRED | 2026-12-21 | evidence/CWV-TRACE-FOLLOWUP-2026-12-21.md | Baseline Lighthouse reuse شد؛ LCP element و Layout Shift Regions موجود نیست؛ Trace مالک لازم است |
| C3 | اصلاح اسناد و Findings Register | COMPLETE | 2026-12-21 | evidence/ACTIVITY8-ORIGINAL-SCOPE-EVIDENCE-CROSSWALK-2026-12-12.md; FINDINGS_REGISTER.csv; evidence/TASK15-EXECUTION-RECONCILIATION-2026-12-21.md | Tala و ردیف ۷ Activity 8 اصلاح؛ RI7-144 تا147 status استاندارد و متن قبلی در raw_evidence حفظ شد؛ RI7-155 تا157 و T-SEO-008 همسان‌سازی شد |
| C4 | Crosswalk بک‌لاگ مدیریت | COMPLETE_WITH_SOURCE_ACCESS_LIMITATION | 2026-12-21 | evidence/T-SEO-BACKLOG-CROSSWALK-2026-12-21.md | بر اساس خلاصه رسمی مدیریت در Issue؛ مخزن خصوصی raj-ops-hub مستقیماً خوانده نشده؛ T-SEO-008 DEFERRED و 021/022 regression-only |
| C5 | بسته نهایی و Commit | PARTIAL / DEPENDENCIES_OPEN | 2026-12-21 | README.md; evidence/README.md; evidence/TASK15-EXECUTION-RECONCILIATION-2026-12-21.md | فهرست و گزارش نهایی اولیه ثبت شد؛ بسته Review نهایی تا تصمیم C1، Trace C2 و تعیین تکلیف سورس A2 کامل نیست |

**اصل نهایی:** فقط کار خواسته‌شده در Review مورخ ۱۲ دسامبر اجرا شود؛ موارد پذیرفته‌شده را دوباره باز نکن، شواهد را به نتیجه تبدیل کن، و تصمیم‌های مالک را از یافته‌های فنی جدا نگه دار.

### A2 update — Raj Industrial user-reported post-change (13 December 2026)

Management comment 7671296899 is controlling: each of the 73 Raj Industrial pages must canonicalize to its own exact Final URL, preserving its language and nested path; a shared homepage canonical is explicitly not the target. The user reports that the remaining 31 pages (industries 8, insights 9, services 1, solutions 13) have now been updated on hosting to follow this per-page self-canonical policy. This is OWNER_REPORTED pending a fresh 73-page live capture.

This later direction differs from the earlier path-preserving self-canonical interpretation of management comment 7671296899. The discrepancy is explicitly recorded; management confirmation is required before treating the revised policy as jointly approved. No Issue comment is posted.

The 73 matrix rows now record the shared-homepage expectation and the host change as OWNER_REPORTED. The 14:31 capture predates the reported change. A new read-only capture of all 73 source URLs must verify status/redirects, exactly one canonical per page equal to that page's own source/final URL, and zero remaining old-host references across raw HTML. Do not edit production during verification.

The 19 same-host decisions and RI7-132 are unchanged. Ten same-host canonical-only candidates still require current source inspection and local-only patch validation. See `ALL-eslahi/A2-RAJ-INDUSTRIAL-POSTCHANGE-OWNER-REPORT-2026-12-13.md`.

**Current A2 status:** decision/matrix documentation updated; reported Raj Industrial host change pending independent verification; ten same-host local source/patch checks remain open.

A PowerShell 5.1 read-only verifier is now stored at `ALL-eslahi/scripts/Task15-A2-RajIndustrial-PostChange-ReadOnly.ps1`. It contains the 73 approved source URLs, blocks automatic redirects, and checks HTTP status, one exact per-page self-canonical, and zero old-host references. Run on the owner's Desktop and review the resulting CSV/HTML capture before changing the status from OWNER_REPORTED to verified.


## A2 final evidence update — 2026-12-14

The 73-page Raj Industrial read-only live verification now **PASSES 73/73**. The controlling owner instruction is issue comment 7671296899: each page self-canonicalizes to its exact own final URL, preserving language and nested path. Capture timestamp: 2026-12-14T11:08:58.4888779+03:30. Results: 73 HTTP 200, no redirects/errors, 73/73 exact single self-canonical, and zero rajindustrial.ir occurrences in all 73 raw HTML responses. Evidence: ALL-eslahi/A14-DEC/Task15-A2-RajIndustrial-PostChange-20261214-110852/.

This completes the 73-page live verification only. A2 is **not closed**: the ten Same-host canonical-only candidates still need current editable source inspection, local diffs, tests, non-regression checks, and rollback preparation. RI7-025 still needs inspection of the current editable work.html; archived 7/10 December captures contain /demos/industrial-demo/, but current-source presence is unverified. The repository currently has no current editable source package for these tasks. No production changes or issue comments were made. See ALL-eslahi/A2-FINAL-RECONCILIATION-2026-12-14.md.

### A2 execution update — 14 December 2026 (superseding status)

After the earlier 73-page Raj Industrial verification, the current editable source inventory for the ten Same-host targets and current `work.html` was supplied and inspected. The current Work source report lists `/demos/raj-industrial/` and does not list `/demos/industrial-demo/`; the current-source href check for RI7-025 is therefore complete. The separate 404 lifecycle of `/demos/industrial-demo/` remains outside canonical patching and does not authorize a redirect or merge.

The user reports manually applying the ten Same-host changes on hosting and supplied current snippets for Ambra Shop, Arka Phone, Banafsheh and Voltage. These are recorded as `OWNER_REPORTED`; the controlling management instruction authorized local-only preparation/testing and did not authorize production deployment. No production operation was performed by this assistant.

The 2026-12-14 12:12:28 capture is not the final post-change capture. It confirms 10/10 HTTP 200 and 10/10 no-redirect/final-URL match, but its canonical result was 9/10. The aggregate OG score is not an acceptance criterion for pages where `og:url` is absent; the user explicitly excluded those cases from A2.

Two corrections are required before final recapture: (1) the supplied Ambra Shop canonical currently contains a double slash and must be exactly `https://rajtm.ir/demos/ambra/shop.html`; (2) Arka Phone's supplied JSON-LD uses unrecognized type `arka-phonePhoneStore` and should use Schema.org `MobilePhoneStore` if the entity is the mobile phone retailer described. Banafsheh's replacement JSON-LD removes the old alias in the supplied snippet; Voltage's supplied canonical and OG URL are correctly slash-terminated.

Full record: `ALL-eslahi/A2-SAME-HOST-OWNER-REPORTED-CHANGES-2026-12-14.md`. Current A2 status: 73-page industrial live verification PASS; RI7-025 current Work href check complete; ten Same-host final live recapture pending; A2 NOT CLOSED. No Issue comment or Board change.


### A2 final ten-page live recapture — 14 December 2026, 12:53

The final read-only capture is stored at `ALL-eslahi/A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/`. Independent inspection of all ten raw HTML files confirms 10/10 HTTP 200, 10/10 exact final URL, 10/10 exactly one exact self-canonical, 5/5 matching existing `og:url` values, 5 absent `og:url` tags (out of scope), 10/10 valid JSON-LD blocks, Arka Phone `@type=MobilePhoneStore`, and 10/10 targeted legacy-alias checks passing. The generated script summary's REVIEW REQUIRED is caused by PowerShell array/parameter handling: JSON parser binding errors, absent OG tags miscounted as empty entries, and Arka's corrected schema type falsely marked failed. Do not treat its 0/10 overall score as a site failure. See `ALL-eslahi/A2-FINAL-LIVE-RECAPTURE-2026-12-14.md`. Ten-page live verification is PASS by independent raw-HTML review. Full A2 closure still requires reconciliation of all 93 decision-matrix rows. No Issue comment or Board status change.


### A2 live HTML source-response audit — 14 December 2026, 13:11

The owner supplied a new read-only live capture for all 73 approved Raj Industrial URLs (RI7-044–RI7-116): `ALL-eslahi/A14-DEC/Task15-A2-73Pages-Final-Live-Audit-20261214-131057/`.

Results: 73/73 HTTP 200; 73/73 final URL equals requested URL; 73/73 exactly one exact per-page self-canonical; 219 hreflang entries (fa/en/x-default, three per page) with 0 mapping deviations; 73/73 matching og:url; 73/73 og:image; 203/203 JSON-LD blocks valid as JSON syntax; and zero occurrences of rajindustrial.ir or demos.rajtm.ir in captured HTML.

This verifies the live HTML response metadata listed above. It does not test internal links, sitemap membership/consistency, robots/indexability, Schema.org semantic validity, OG title/description, linked assets, or browser-rendered DOM/runtime behavior. Those remain NOT TESTED by this capture. Do not describe this as a full editable-source/template audit.

Detailed report: `ALL-eslahi/A2-73-PAGE-LIVE-HTML-AUDIT-2026-12-14.md`.

**Status update:** 73-page live HTML metadata audit PASS for the explicitly tested checks. This does not independently close all A2 work; retain separate Same-host, RI7-025, and any remaining local/source validation requirements. No Issue comment or Board change.


### A2 final 93-row evidence reconciliation — 14 December 2026

The 93-row matrix has been reconciled against the controlling owner decisions, current source inventory, ten-page final live recapture, 73-page live HTML audit, and RI7-025 Work source evidence. Detailed report: ALL-eslahi/A2-93-ROW-FINAL-EVIDENCE-RECONCILIATION-2026-12-14.md.

- 73 Raj Industrial rows: live HTML metadata PASS (73/73 HTTP 200 and exact self-canonical; 219 hreflang entries with 0 mapping deviations; 73/73 matching og:url and og:image; 203/203 JSON-LD syntax-valid; zero scanned legacy-domain strings). Editable source/template diff, local before/after/rollback, sitemap membership/consistency, and internal-link validation remain NOT TESTED/BLOCKED because the current editable 73-page source/generator is not available in the repository or supplied source inventory.
- 10 Same-host candidates: final live recapture PASS by independent raw HTML review (10/10 HTTP 200, exact final URL and canonical; existing og:url 5/5 exact; JSON-LD syntax 10/10 valid). The 11:43 source inventory predates reported host edits; complete post-change local diff/rollback is not claimed.
- 8 Same-host rows: NO_PATCH_REQUIRED.
- RI7-025: current Work source inventory confirms /demos/raj-industrial/ and no /demos/industrial-demo/ href; old path 404 lifecycle remains separate; no redirect/merge.
- RI7-132: keep Volta self-canonical on rajtm.ir.

**A2 status:** evidence/decision reconciliation COMPLETE (93/93); overall technical closure remains PARTIAL / SOURCE-DEPENDENT until the 73-page editable source/template and source-level sitemap/internal-link checks are available, or the task owner explicitly waives that portion. No Issue comment, Board transition, or production change.


## B1 execution update — 2026-12-15

B1 / Activity 8 is recorded as `ACCEPTED_WITH_LIMITATION`. The reconciliation report is `ALL-eslahi/A14-DEC/B-15-DEC/B1-ACTIVITY8-RECONCILIATION-2026-12-15.md`.

- Cache behavior: six pages received first and repeated HTTP 200 responses; five conditional requests returned 304; Blog Hub had no ETag/Last-Modified validator. Missing Cache-Control/Expires/Age are observations, not automatic defects.
- Main extraction: all six captured HTML files contain a main element and exactly one H1. Main text, paragraphs, links, navigation and footer were reviewed. The original text corruption was caused by the capture decoder treating the .NET ISO-8859-1 default as an explicit response charset. The independent raw-byte run validated UTF-8 for all six pages. Four URLs in that run match the original capture; its article and Case Study URLs differ.
- Passive security: HTTPS responses, mixed-content scan and sensitive-pattern heuristic scan passed within their stated scope. Four security headers were not observed on any page. Default .NET TLS validation was not bypassed; certificate metadata itself was not captured.
- Owner browser confirmation covers Home, Services and Work for the original B1 set. The owner also checked a different Blog Article and Case Study URL pair; those checks are not attributed to the original capture URLs.
- Limitations: no browser-rendered DOM extraction/full network scan; certificate metadata absent; direct owner browser confirmation for the original captured Blog Article and Case Study URLs absent.
- No production change, Issue comment, Board transition or Issue closure.



## B2 execution update — 2026-12-15

B2 / T-SEO-002 / T-SEO-003 / T-SEO-004 is recorded as `ACCEPTED_WITH_LIMITATION`. Full reconciliation: `ALL-eslahi/A14-DEC/B-15-DEC/B2-ACTIVITY-RECONCILIATION-2026-12-15.md`.

- **B2-a Sitemap:** the owner-downloaded 2026-12-12 XML has 53 loc / 53 unique / 0 duplicates. All 53 URLs join to the 2026-12-10 owner-run page audit: 53/53 HTTP 200, zero redirects, exact final URL, exactly one self-canonical. Forty-four pages explicitly declare index/follow; nine have no meta robots tag and no X-Robots-Tag was recorded. No explicit noindex was observed. The 2026-12-15 B1 request log adds a sitemap GET HTTP 200 / 9,849 bytes, but the raw body was not archived and is not represented as a new 53-entry parse. Matrix: `B2-A-53-URL-MATRIX-2026-12-15.csv`.
- **B2-b Blog Hub:** non-empty raw HTML from the 2026-12-15 B1 capture was reviewed. Current source has 29 article cards, 29 distinct article hrefs and 58 title/CTA anchors, not 18 as the older plan text states. The source pagination logic uses six cards/page and calculates five pages. Browser DOM and actual page-turn clicks remain NOT_TESTED. Two stale inline onclick references to undefined `goToPage` / IIFE-scoped `currentPage` were identified; runtime impact remains unverified. Report and link manifest: `B2-B-BLOG-HUB-RECONCILIATION-2026-12-15.md`, `B2-B-BLOG-HUB-LINK-MANIFEST-2026-12-15.csv`.
- **B2-c Case Studies:** all six pages have HTTP 200, zero redirects, one exact self-canonical, index/follow, Sitemap membership, Title/meta description, and at least one inbound link from Work. Existing schema QA records no JSON-LD on the six pages; this is an observation, not an automatic defect. Per-URL Search Console Inspection evidence/date/type was not located. No new URL Inspection was run. Matrix: `B2-C-SIX-CASE-STUDY-MATRIX-2026-12-15.csv`.
- The historical 52-vs-53 RAJ Intelligence parser discrepancy remains unresolved by URL identity; no parser defect or sitemap failure is inferred.
- No production edit, Sitemap/robots change, Search Console submission/inspection, Issue comment, Board transition, or Issue closure occurred.

**B2 disposition:** three deliverables prepared and reconciled; accepted with explicit limitations and ready for management review. This does not claim browser-rendered DOM verification or per-URL GSC Inspection.


## اجرای اولویت‌های برنامه ۲۱ دسامبر — 2026-12-21

- اولویت ۱: ماتریس ID/شاهد/تصمیم از شواهد A2، A3، B1 و B2 در [گزارش تطبیق اجرای ۲۱ دسامبر](../evidence/TASK15-EXECUTION-RECONCILIATION-2026-12-21.md) ثبت شد. OWNER_RUN_TEST، OWNER_REPORTED، LOCAL_PATCH_VALIDATED، UNKNOWN و NOT_TESTED از هم تفکیک شدند.
- اولویت ۲: بسته‌های تصمیم RI7-155/156/157 تکمیل شدند. مقایسه منبع با Capture ۱۰ دسامبر نشان داد محتوای خارج از JSON-LD در هر سه فایل برابر است؛ فقط بلوک Schema تغییر کرده. هیچ Deploy انجام نشد.
- اولویت ۳: ارجاع‌های مشترک RAJ-A08/A09 به #18 و خط پایه HTTP/Headers/Backup به #12 در گزارش اجرا ثبت شدند؛ هیچ Issue comment ایجاد نشد.
- C1: Change-Control Record برای ۱۸ مقاله ایجاد شد؛ مجوز Production و DOM capture همچنان محدودیت/تصمیم باز است.
- C2: CWV baseline ذخیره‌شده reuse شد؛ Trace Blog Hub و Tala از مالک لازم است.
- C3: Activity 8 crosswalk و RI7-144 تا147 اصلاح شدند؛ متن شاهد قبلی حذف نشد.
- C4: Crosswalk بک‌لاگ مدیریت ثبت شد؛ T-SEO-008 برابر DEFERRED و 021/022 فقط Regression هستند.
- C5: README و Evidence Index به‌روز شدند؛ تکمیل نهایی به وابستگی‌های A2/C1/C2 بستگی دارد.

**عدم اقدام:** هیچ Production change، Deploy، Rollback، درخواست URL Inspection/Indexing، Issue comment، Board transition یا Issue closure انجام نشد.


## A2 Source package received — addendum 2026-12-21

The editable source package is now available at `21-DEC-in-progress/raj-inustrial-source`. See [A2-SOURCE-AUDIT-2026-12-21.md](../evidence/A2-SOURCE-AUDIT-2026-12-21.md). All 73 matrix routes RI7-044–RI7-116 map to source HTML files. Source audit confirms 72 legacy-host canonicals and one root canonical missing the approved trailing slash. Hreflang/OG/JSON-LD URL references and central deployment config also retain legacy-host values. A 73-row manifest and safe PowerShell 5.1 local-copy patch script are prepared; they have not been executed. Sitemap contains 74 URLs and 222 hreflang entries, with one English insight URL outside the 73-row matrix. The 10 same-host source diffs remain a separate dependency. No sitemap/robots/404/Production change is made pending scope and deployment decisions.


---

## C5 documentation package execution — 28 December 2026

**Execution disposition:** `C5_DOCUMENTATION_PACKAGE_PREPARED_WITH_C2_ACCEPTANCE_GATES_OPEN`.

The C5 package was reconciled against the latest available evidence, including the owner-run 25-Dec local Blog patch result. This addendum supersedes only the interim C5/C2 status wording above; historical execution entries remain intact.

- The 93-row A2 Decision Matrix was re-counted and reconciled as 73 `CROSS_DOMAIN_RAJINDUSTRIAL`, 19 `SAME_HOST_DEMO`, and one `CROSS_SUBDOMAIN` row. The ten same-host candidates RI7-014/015/017/024/031/043/119/120/121/133 were updated to the 21-Dec owner disposition `OWNER_CONFIRMED_SELF_CANONICAL / KEEP_AS_IS`; no canonical or redirect patch is requested. Exact per-URL canonical hrefs were not archived independently, so the provenance remains owner-run confirmation.
- The 162-row Findings Register was rechecked. RI7-154 now records the 25-Dec local Blog patch, 2/2 PHP lint, and matching Source/Preview SHA-256, while retaining browser/CWV acceptance as pending.
- C1, B1, B2, C3 and C4 evidence was reused, not re-executed. Their provenance and limitations remain unchanged.
- C2: the 24-Dec automated retest remains historically 32 PASS / 1 FAIL / 3 INFO / 4 MANUAL_REQUIRED. The 25-Dec owner-run local patch resolves the Blog PHP syntax and byte-parity gates only. It does not constitute a post-patch Chrome regression, keyboard accessibility check, Blog LCP trace, or Tala CLS trace.
- The consolidated status, evidence map, open gates and safety boundaries are recorded in [C5 Final Documentation and Acceptance Readiness](../evidence/C5-FINAL-DOCUMENTATION-AND-ACCEPTANCE-READINESS-2026-12-28.md).

**C5 package work completed:** README addendum, Evidence Index addendum, this execution-plan addendum, A2 matrix reconciliation, RI7-154 Findings Register update, final A/B/C status matrix, and traceable Git commits.

**Not claimed:** C2 complete, Task 15 review-ready without qualification, production deployment, production rollback readiness, independent re-capture of owner-run evidence, or Issue closure. The four C2 browser/performance gates and explicit management review remain open. No Production, hosting, Search Console, Project Board or Issue state was changed by this C5 documentation pass.
