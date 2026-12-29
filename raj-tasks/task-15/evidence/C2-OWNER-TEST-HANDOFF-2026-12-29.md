# Task 15 — بسته تحویل تست‌های مالک
**تاریخ تهیه:** ۲۹ دسامبر ۲۰۲۶  
**هدف:** اجرای یک نوبت منسجم و کم‌تکرار برای شواهد باز C2 و تکمیل Captureهای A2/C1 در صورت نیاز.  
**محدوده:** Local Preview و read-only Production capture؛ هیچ دستور این سند مجوز Deploy یا تغییر Production نیست.

## 1. قواعد پیش از شروع

1. تست‌های C2 فقط روی Preview اجرا شوند: http://rajtm-local.test/
2. برای Blog از http://rajtm-local.test/blog.php استفاده شود؛ URL زنده rajtm.ir جایگزین Preview نیست.
3. اگر Preview باز نشد، ابتدا status و زمان دقیق را ثبت کن؛ در صورت عدم تکرار 503، پیکربندی Apache را تغییر نده.
4. هیچ فایل Source/Preview را در طول این نوبت تست تغییر نده.
5. قبل از هر capture، زمان، timezone، نسخه Chrome، viewport و تنظیمات Device/Network/CPU را ثبت کن.
6. فایل‌های خام Console/Network و Performance Trace را نگه دار؛ فقط خلاصه PASS/FAIL کافی نیست.
7. در صورت مشاهده Secret، token، ایمیل خصوصی یا داده شخصی، آن را پیش از Commit از شواهد عمومی حذف/ماسک کن.

## 2. اجرای Blog browser regression — Gate C2-1

فایل فرم: [BLOG-BROWSER-REGRESSION.md](C2-FINAL-OWNER-RUN-20261228-153720/BLOG-BROWSER-REGRESSION.md)

در یک نشست Preview:
- صفحات ۱ تا ۵ را به ترتیب باز کن؛ انتظار توزیع ۶/۶/۶/۶/۵ کارت است.
- URL یا slug تمام مقاله‌های هر صفحه را ثبت و تکراری نبودن مجموعه‌ها را بررسی کن.
- Previous در صفحه اول و Next در صفحه آخر باید غیرفعال/غایب باشند.
- Previous/Next را در صفحات میانی تست کن.
- بارگذاری تصاویر و نبود Broken Image را بررسی کن.
- Console و Network را برای خطاهای مرتبط و درخواست‌های first-party ناموفق ثبت کن.
- در پایان Screenshotهای لازم را با همان viewport ذخیره کن.

**PASS فقط وقتی ثبت شود که** شمارش، یکتایی مقاله‌ها، boundaryها، ناوبری، تصاویر، Console و Network همگی شواهد داشته باشند.

## 3. دسترس‌پذیری Contact Toolbar — Gate C2-2

فایل فرم: [CONTACT-TOOLBAR-ACCESSIBILITY.md](C2-FINAL-OWNER-RUN-20261228-153720/CONTACT-TOOLBAR-ACCESSIBILITY.md)

در Preview:
- Tab و Shift+Tab و ترتیب Focus را بررسی کن.
- Focus indicator باید واضح باشد.
- Enter و Space را برای کنترل‌های مربوط تست کن.
- UI باز را با Escape ببند، اگر کنترل از این الگو استفاده می‌کند.
- پس از بستن، Focus باید به عنصر منطقی برگردد.
- Keyboard Trap یا Focus Loss نباید رخ دهد.

برای هر مورد نتیجه و رفتار مشاهده‌شده را بنویس؛ «کار می‌کند» بدون ثبت رفتار کافی نیست.

## 4. Blog LCP — Gate C2-3

فایل فرم: [BLOG-LCP-AND-TALA-CLS.md](C2-FINAL-OWNER-RUN-20261228-153720/BLOG-LCP-AND-TALA-CLS.md)

- Chrome DevTools > Performance را روی Preview Blog اجرا کن.
- Device، viewport، Network throttling و CPU throttling را انتخاب و دقیق ثبت کن.
- سه Run مستقل با شرایط یکسان انجام بده.
- مقدار LCP، عنصر LCP، URL منبع تصویر، Resource/Load Delay و Trace filename را برای هر Run ثبت کن.
- اگر عنصر LCP بین Runها تغییر کرد، دلیل و شرایط را ثبت کن؛ مقدار نماینده را بدون توضیح انتخاب نکن.

## 5. Tala CLS — Gate C2-4

در همان فایل Trace:
- URL دقیق Preview Tala را ثبت کن.
- همان Device/viewport/throttling را در سه Run ثابت نگه دار.
- CLS هر Run و Trace filename را ثبت کن.
- Layout Shift Regions را فعال و culpritها را مشخص کن.
- جابه‌جایی Header، .worlds و .world را در طول بارگذاری بررسی کن.
- نبود Regression بصری را با Screenshot/مشاهده ثبت کن.

## 6. اگر HTTP 503 دوباره رخ داد

گزارش ۲۸ دسامبر می‌گوید 503 بازتولید نشد و علت تاریخی نامشخص است. فقط اگر رخداد تازه دیدی:
- URL دقیق، زمان و timezone، status و response headers را ذخیره کن.
- همان درخواست را با curl و همان hostname ثبت کن.
- لاگ Apache متناظر همان بازه را نگه دار.
- تا قبل از تطبیق درخواست و لاگ، Apache/VirtualHost/Proxy را تغییر نده.

## 7. A2 — Captureهای read-only در صورت اجرای نوبت بعد

- ۷۳ URL cohort صنعتی را از ماتریس A2 دریافت کن؛ هیچ URL جدیدی حدس نزن.
- status، redirect chain، final URL و canonical را برای هر URL ثبت کن.
- برای https://rajtm.ir/sitemap.xml و https://rajtm.ir/robots.txt raw body، status و headers را ذخیره کن.
- URL انگلیسی اضافه در Scope پذیرفته شده است؛ آن را حذف نکن.
- CSSهای host-level توسط مالک تأیید شده‌اند و PWA_NOT_REQUIRED است؛ این تصمیم‌ها را دوباره باز نکن.
- هیچ Candidateای را Deploy یا به Search Console ارسال نکن.

## 8. C1 — فقط در صورت درخواست مدیریت

- ممیزی Source ۱۸ مقاله و hash غیر-H1 تکرار نشود.
- اگر مدیریت DOM capture خواست، فقط همان ۱۸ URL را با مرورگر/automation capture کن و خروجی واقعی DOM را نگه دار.
- اگر مدیریت Rollback evidence خواست، مالک باید Backup دقیق بلافاصله قبل از تغییر و مسیر Restore را ارائه کند.
- هیچ Rollback یا Restore روی Production انجام نده.

## 9. محل ثبت و وضعیت

- فرم‌های Blog، Toolbar و Trace در پوشه [C2-FINAL-OWNER-RUN-20261228-153720](C2-FINAL-OWNER-RUN-20261228-153720) قرار دارند.
- Traceهای خام، Screenshotها و خروجی‌های تازه را با نام تاریخ‌دار و بدون overwrite شواهد ۲۸ دسامبر نگه دار.
- نتایج مالک باید با برچسب OWNER_RUN ثبت شوند، نه independent assistant verification.

**تا زمان دریافت این شواهد، چهار Gate C2 باز می‌مانند.**
