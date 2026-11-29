# نقشه خودکارسازی کنترل فنی وبلاگ با RAJ Intelligence

نسخه 1.0 — 2026-11-29  
وضعیت: طراحی اولیه؛ اتصال عملیاتی به RAJ Intelligence هنوز تأیید نشده است.

## نتیجه بررسی دسترسی
- جست‌وجوی مخازن GitHub متصل با عبارت RAJ Intelligence مخزن یا کد قابل انتساب به محصول را نشان نداد.
- مخزن raj-content-ops و Issueهای مرجع‌شده در کامنت Task 10 از اتصال فعلی با پاسخ 404 قابل دریافت نبودند.
- هیچ endpoint، credential، webhook، workflow یا قرارداد داده‌ای برای اتصال RAJ Intelligence در منابع قابل دسترسی پیدا نشد.
- بنابراین این سند طرح اتصال است، نه ادعای Integration انجام‌شده.

## ماتریس اتوماسیون
| کنترل | قابلیت خودکارسازی | ورودی | خروجی پیشنهادی | نیاز به انسان |
|---|---|---|---|---|
| HTTP status و redirect | بالا | URLهای Preview/Production | status، chain، final URL، زمان پاسخ | بررسی redirect غیرمنتظره |
| لینک‌های داخلی/خارجی | بالا برای دسترسی؛ متوسط برای کیفیت | HTML و allowlist | href، broken links، مقصد نهایی | ارتباط معنایی، اعتبار منبع و CTA |
| canonical | بالا | raw HTML و URL درخواست | شمارش، مقدار و تطبیق host/path | تصمیم درباره قرارداد URL |
| metadata | بالا | raw HTML | title/description/OG و تکرارها | کیفیت متن و تناسب با مقاله |
| تصویر و alt | متوسط | HTML و دسترسی فایل | URL، status، type، dimensions، bytes، alt خالی | صحت توصیف alt و کیفیت بصری |
| HTML اولیه و H1 | بالا | raw HTML | شمارش H1، anchorها، عناصر مهم | معنای ساختار و کیفیت محتوا |
| JSON-LD | بالا برای syntax/schema | JSON-LD استخراج‌شده | parse، type و فیلدهای الزامی | صحت معنایی author/date/publisher |
| Blog Hub card | متوسط تا بالا | HTML Hub و فهرست URLهای منتشرشده | کارت تکراری، href، image، missing/orphan | صحت ترتیب و انتخاب مقالات |
| JS on/off | متوسط | URL Preview + browser runner | screenshot/DOM diff و link availability | ارزیابی UX و fallback |
| Mobile layout | متوسط | URL Preview + viewport matrix | overflow، screenshot، console errors | قضاوت بصری RTL و خوانایی |
| Pagination | متوسط | Hub و routeهای صفحات | URLها، overlap، duplicate cards | قرارداد canonical و UX |
| Sitemap/robots | بالا، فقط پس از مجوز | URLهای Production و فایل‌ها | parse، URL membership، directives | هر اصلاح/انتشار نیازمند مجوز |
| Content acceptance | پایین/کمکی | brief و متن | checklist coverage، لینک منابع | تصمیم نویسنده، بازبین و آرشیا |
| Release/deploy | خارج از اختیار Agent | — | فقط گزارش آمادگی | مدیریت باید صریحاً مجوز بدهد |

## گردش کار پیشنهادی
1. Intake: ایجاد رکورد مقاله با ID، Issue، مالک محتوا، نسخه متن و وضعیت تحریریه.
2. Preflight: بررسی وجود ورودی‌ها؛ اگر HTML/تصویر/URL ناقص است، run در وضعیت BLOCKED بماند.
3. Static QA: استخراج href/src/meta/canonical/H1/JSON-LD از raw HTML.
4. URL QA: بررسی HTTP، redirect و مقصدها در محیط مجاز.
5. Browser QA: اجرا با JS روشن/خاموش و viewportهای موبایل/دسکتاپ در Preview.
6. Human review: بازبینی بصری، معنایی و پذیرش محتوا.
7. Release gate: فقط ثبت وجود مجوز مستقل مدیریت؛ Agent حق اجرای deploy، تغییر Production، sitemap، robots یا درخواست ایندکس ندارد.
8. Post-release QA: پس از انتشار مجاز، بررسی HTTP، canonical، sitemap، robots و regression؛ خروجی به رجیستری و Issue متصل شود.

## قرارداد داده پیشنهادی برای RAJ Intelligence
نمونه JSON:
{
  "event": "blog.article.qa.requested",
  "schema_version": "1.0",
  "article_id": "Q-XXX",
  "issue_url": "https://github.com/...",
  "content_version": "vX",
  "preview_url": "https://...",
  "production_url": null,
  "environment": "preview",
  "requested_checks": ["http", "links", "images", "metadata", "canonical", "schema", "blog_hub", "mobile"],
  "release_approval_ref": null
}

خروجی استاندارد باید شامل run_id، started_at، finished_at، environment، checks[] با status و evidence URL، blockers[] و human_review_required باشد. هیچ secret یا credential نباید در payload یا گزارش ذخیره شود.

## مرزهای ایمنی
- پیش‌فرض همه runها read-only و روی Preview است.
- Agent فقط پیشنهاد اصلاح می‌دهد؛ تغییر فایل/سایت باید در PR یا تحویل قابل بازبینی باشد.
- هیچ credential یا توکن در GitHub، Issue، گزارش یا لاگ ذخیره نشود.
- Production، deploy، sitemap، robots، canonical، درخواست index و تغییر Hub نیازمند مجوز صریح مدیریت است.
- Fail یا Unknown نباید به‌صورت خودکار به Pass تبدیل شود.

## برای اجرای Integration چه داده‌ای لازم است؟
1. URL مخزن یا مستندات RAJ Intelligence (یا نام دقیق مخزن).
2. روش اتصال مجاز: webhook، API، n8n workflow یا GitHub Action.
3. نمونه ورودی/خروجی فعلی Agent و فهرست ابزارهای مجاز آن.
4. محل نگهداری secrets و صاحب مجوز اتصال؛ secret را در چت یا GitHub نفرستید.
5. محیط Preview و سیاست allowlist دامنه‌ها.

## اولویت اجرا
- P0: Static QA از raw HTML و URL checks در Preview.
- P1: استخراج تصاویر، canonical، metadata و Schema و تولید گزارش خودکار.
- P2: browser automation برای JS/mobile/pagination.
- P3: اتصال به RAJ Intelligence پس از تأیید قرارداد و دسترسی.

تا دریافت اطلاعات اتصال، فقط طراحی و تفکیک کنترل‌ها انجام‌شده محسوب می‌شود؛ Integration اجرا نشده است.
