# Evidence Index — Task 12

این فهرست منابع، شواهد مستقیم و محدودیت‌های باقی‌مانده را تفکیک می‌کند.

## A. مراجع
| مرجع | کاربرد |
|---|---|
| [Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12) | دامنه و تحویل Task |
| [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) | معیار پذیرش، تصمیم استقرار و rollback |
| [Issue #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15) | ممیزی مادر؛ جلوگیری از اسکن تکراری |
| [RAJ Intelligence 7.0 report](https://github.com/iemawant/development/blob/main/raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json) | گزارش crawl و یافته‌های قابل تطبیق با Blog Hub |
| [ZIP اختصاصی Blog Hub](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) | سورس Blog Hub، posts.json، پنل مدیریت و 11 مقاله |

## B. شواهد فنی
| فایل | محتوای شاهد | محدودیت |
|---|---|---|
| [live-http-capture.md](live-http-capture.md) | خروجی PowerShell کاربر: HTTP 200، صفر redirect، self-canonical، headers و SHA-256 سه صفحه | snapshot زمان capture |
| [backup-subset-inventory.md](backup-subset-inventory.md) | 113 ورودی ZIP قدیمی، اندازه و SHA-256، مقایسه صفحات بک‌آپ و زنده | فقط زیرمجموعه قدیمی |
| [blog-hub-archive-review-2026-11-30.md](blog-hub-archive-review-2026-11-30.md) | فهرست و استخراج ZIP اختصاصی، تطبیق 11 پست، static review PHP | اجرای PHP/runtime در آن زمان انجام نشده |
| [local-blog-hub-smoke-test-2026-12-01.md](local-blog-hub-smoke-test-2026-12-01.md) | تأیید دستی کاربر: فهرست، مقاله کامل، Pagination و تصاویر/استایل در localhost | بدون screenshot/HAR؛ php lint، پنل و restore را پوشش نمی‌دهد |
| [backup-and-rollback.md](../deliverables/backup-and-rollback.md) | رویه backup/rollback | restore واقعی یا آزمایشی هنوز انجام نشده |
| [review-followup-2026-11-30.md](review-followup-2026-11-30.md) | تصمیم مرحله‌ای آرشیا و گام‌های بعد | مجوز Production نیست |

## C. وضعیت محیط
کاربر تأیید کرده راژ فقط سایت اصلی Production را دارد و Preview/Staging آنلاین جداگانه‌ای وجود ندارد. نسخه محلی XAMPP/localhost اکنون برای smoke test عمومی Blog Hub استفاده شده است. localhost محیط توسعه است و به معنی staging آنلاین یا مجوز انتشار نیست.

## D. موارد باز
- [ ] ثبت نسخه دقیق PHP و اجرای php -l روی فایل‌های PHP
- [ ] بررسی canonical محلی، HTML اولیه و JS off
- [ ] ثبت Known-good و checksum فایل‌های PHP/assets/data
- [ ] تأیید Basic Auth والد بدون افشای credential
- [ ] تست پنل و CSRF فقط با حساب آزمایشی
- [ ] آزمون سناریوی شکست حذف HTML پس از تغییر JSON
- [ ] restore آزمایشی روی کپی محلی جدا
- [ ] تصمیم صریح آرشیا/مالک در #13 درباره هر انتشار Production

## E. قاعده اعتبار
- داده HTTP زنده از خروجی PowerShell ارائه‌شده توسط کاربر است.
- smoke test localhost به‌صورت دستی توسط کاربر انجام و گزارش شده است؛ دستیار آن را مستقلاً اجرا نکرده است.
- خطای واکشی ابزار مرور به معنی down بودن سایت نیست.
- ZIP اختصاصی Blog Hub دریافت و استخراج تحلیلی شده؛ تست پنل و restore ادعا نشده‌اند.
- هیچ رمز، token یا داده حساس مشتری در این بسته قرار نمی‌گیرد.
