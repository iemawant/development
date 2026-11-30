# Evidence Index — Task 12

این فهرست منابع، شواهد مستقیم و محدودیت‌های باقی‌مانده را تفکیک می‌کند.

## A. مراجع
| مرجع | کاربرد |
|---|---|
| [Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12) | دامنه و تحویل Task |
| [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) | معیار پذیرش، تصمیم استقرار و rollback |
| [Issue #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15) | ممیزی مادر؛ از تکرار اسکن جلوگیری می‌کند |
| [RAJ Intelligence 7.0 report](https://github.com/iemawant/development/blob/main/raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json) | گزارش crawl و یافته‌های قابل تطبیق با Blog Hub |
| [ZIP اختصاصی Blog Hub](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) | سورس Blog Hub، posts.json، پنل مدیریت و 11 مقاله |

## B. شواهد فنی
| فایل | محتوای شاهد | محدودیت |
|---|---|---|
| [live-http-capture.md](live-http-capture.md) | خروجی PowerShell کاربر: HTTP 200، صفر redirect، self-canonical، headers و SHA-256 سه صفحه | snapshot زمان capture |
| [backup-subset-inventory.md](backup-subset-inventory.md) | 113 ورودی ZIP قدیمی، اندازه و SHA-256، مقایسه صفحات بک‌آپ و زنده | فقط زیرمجموعه قدیمی؛ کامل‌بودن آرشیو را ثابت نمی‌کند |
| [blog-hub-archive-review-2026-11-30.md](blog-hub-archive-review-2026-11-30.md) | فهرست و استخراج ZIP اختصاصی جدید، تطبیق 11 پست، static review PHP و محدودیت‌ها | اجرای PHP/runtime هنوز انجام نشده |
| [backup-and-rollback.md](../deliverables/backup-and-rollback.md) | رویه و وضعیت بررسی backup/rollback | restore واقعی انجام نشده |
| [review-followup-2026-11-30.md](review-followup-2026-11-30.md) | تصمیم مرحله‌ای آرشیا در #13 و گام بعد | مجوز Production نیست |

## C. وضعیت محیط
کاربر تأیید کرده راژ فقط سایت اصلی Production را دارد و Preview/Staging جداگانه‌ای وجود ندارد. URLهای Work، Blog Hub و Q-001 صفحات Production هستند، نه Preview.

## D. موارد باز
- [ ] فراهم‌کردن assetهای مشترک CSS/JS/font/image از منبع Known-good
- [ ] تأیید parent Basic Auth برای مسیر /blogmaker/ بدون افشای password/hash
- [ ] اجرای PHP سازگار در محیط محلی و بازسازی read-only
- [ ] بررسی HTML اولیه، cards، links، canonical، JS و pagination
- [ ] ثبت Known-good و تست تکرارپذیر
- [ ] تصمیم آرشیا در #13 درباره پذیرش نهایی یا هر مجوز تغییر Production

## E. قاعده اعتبار
- داده HTTP زنده در این بسته از خروجی PowerShell ارائه‌شده توسط کاربر است.
- خطای واکشی ابزار مرور به معنی down بودن سایت نیست.
- ZIP اختصاصی Blog Hub دریافت و استخراج تحلیلی شده؛ اجرای PHP یا پنل مدیریت ادعا نشده است.
- تفاوت فایل بک‌آپ و خروجی زنده به‌تنهایی اثبات خرابی Production نیست.
- تست before/after و restore که انجام نشده‌اند، Pass علامت نمی‌خورند.
- هیچ رمز، token یا داده حساس مشتری در این بسته قرار نمی‌گیرد.
