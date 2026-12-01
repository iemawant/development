# Evidence Index — Task 12

## مراجع
| مرجع | کاربرد |
|---|---|
| [Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12) | دامنه و تحویل Task |
| [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) | معیار پذیرش و تصمیم استقرار |
| [Issue #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15) | ممیزی مادر |
| [RAJ Intelligence 7.0](https://github.com/iemawant/development/blob/main/raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json) | گزارش crawl |
| [ZIP Blog Hub](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) | سورس Blog Hub و 11 مقاله |

## شواهد
| فایل | محتوا | محدودیت |
|---|---|---|
| [live-http-capture.md](live-http-capture.md) | HTTP، redirect، canonical و headers سه صفحه زنده | snapshot مورخ 2026-11-29 |
| [backup-subset-inventory.md](backup-subset-inventory.md) | بررسی ZIP زیرمجموعه قدیمی | فقط همان زیرمجموعه |
| [blog-hub-archive-review-2026-11-30.md](blog-hub-archive-review-2026-11-30.md) | بررسی ZIP اختصاصی و 11 پست | static review |
| [local-blog-hub-smoke-test-2026-12-01.md](local-blog-hub-smoke-test-2026-12-01.md) | تأیید دستی فهرست، مقاله، Pagination و تصاویر | بدون screenshot/HAR |
| [local-php-and-canonical-check-2026-12-01.md](local-php-and-canonical-check-2026-12-01.md) | PHP 8.2.12، lint چهار فایل، مقصدهای canonical گزارش‌شده | syntax خام href و JS-off هنوز بررسی نشده |
| [backup-and-rollback.md](../deliverables/backup-and-rollback.md) | رویه backup/rollback | restore هنوز انجام نشده |
| [review-followup-2026-11-30.md](review-followup-2026-11-30.md) | تصمیم مرحله‌ای آرشیا | مجوز Production نیست |

## موارد باز
- [ ] تأیید syntax دقیق href از View Source خام
- [ ] بررسی HTML اولیه و JS off
- [ ] ثبت Known-good و checksum فایل‌های runtime
- [ ] تست پنل و CSRF فقط با حساب آزمایشی
- [ ] آزمون سناریوی شکست حذف HTML
- [ ] restore آزمایشی روی کپی محلی جدا
- [ ] مجوز صریح انتشار در #13، در صورت نیاز به deploy

## اعتبار شواهد
نتایج PHP lint، شمارش و مقصد canonical و smoke test از گزارش مستقیم کاربر ثبت شده‌اند؛ دستیار آن‌ها را مستقلاً اجرا نکرده است. هیچ Production change یا restore انجام نشده است.
