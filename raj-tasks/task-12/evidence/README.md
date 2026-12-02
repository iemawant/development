# Evidence Index — Task 12

## مراجع
| مرجع | کاربرد |
|---|---|
| [Issue #12](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/12) | دامنه و تحویل Task |
| [Issue #13](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/13) | معیار پذیرش و تصمیم استقرار |
| [Issue #15](https://github.com/arshiayazdani2020-cmd/raj-web-ops/issues/15) | ممیزی مادر و اولویت بعدی |
| [RAJ Intelligence 7.0](https://github.com/iemawant/development/blob/main/raj-tasks/RAJ-Intelligence/RAJ-Intelligence7.0-report.json) | گزارش crawl |
| [Inventory و SHA-256 محلی](rajtm-file-inventory.csv) و [manifest هش](rajtm-sha256-manifest.csv) | فهرست فایل‌ها و هش‌های استخراج‌شده در محیط محلی |\n| [ZIP Blog Hub](https://github.com/iemawant/development/blob/main/raj-tasks/Blog%20Hub/blog-hub.zip) | سورس Blog Hub و 11 مقاله |

## گزارش اصلی
- [گزارش تجمیعی تحویل Task 12 — 2026-12-02](../DELIVERY_REPORT_2026-12-02.md)

## شواهد فنی
| فایل | محتوا | محدودیت |
|---|---|---|
| [live-http-capture.md](live-http-capture.md) | HTTP، redirect، canonical و headers سه صفحه زنده | snapshot مورخ 2026-11-29 |
| [backup-subset-inventory.md](backup-subset-inventory.md) | بررسی ZIP زیرمجموعه قدیمی | فقط همان زیرمجموعه |
| [blog-hub-archive-review-2026-11-30.md](blog-hub-archive-review-2026-11-30.md) | بررسی ZIP اختصاصی و 11 پست | static review |
| [local-blog-hub-smoke-test-2026-12-01.md](local-blog-hub-smoke-test-2026-12-01.md) | فهرست، مقاله، Pagination و تصاویر | تأیید دستی کاربر |
| [local-php-and-canonical-check-2026-12-01.md](local-php-and-canonical-check-2026-12-01.md) | PHP 8.2.12، lint چهار فایل و canonical | تأیید دستی کاربر |
| [local-js-disabled-test-2026-12-01.md](local-js-disabled-test-2026-12-01.md) | HTML، فهرست و محتوای مقاله بدون JS | تأیید دستی کاربر؛ Pagination به JS وابسته است |
| [local-blog-hub-initial-baseline-2026-12-02.md](local-blog-hub-initial-baseline-2026-12-02.md) | شمارش 11 کارت، 6 visible، 5 hidden، pagination و canonical | خروجی Console و HTML pasteشده توسط کاربر؛ فایل capture مستقل هنوز pending |
| [known-good-restore-status-2026-12-02.md](known-good-restore-status-2026-12-02.md) | دامنه runtime، روش hash و Restore مستقل | روش اجرا؛ هنوز اجرا نشده |
| [known-good-manifest-template.csv](known-good-manifest-template.csv) | قالب manifest فایل‌های runtime | عمداً خالی؛ تا دریافت hashها |
| [admin-security-test-plan-2026-12-02.md](admin-security-test-plan-2026-12-02.md) | تست عدم دسترسی، CSRF، POST و شکست حذف | برنامه آزمون؛ runtime test انجام نشده |
| [backup-and-rollback.md](../deliverables/backup-and-rollback.md) | رویه backup/rollback | restore هنوز انجام نشده |\n| [netafraz-backup-and-restore-2026-12-02.md](netafraz-backup-and-restore-2026-12-02.md) | بک‌آپ خودکار/دستی و مسیرهای بازیابی نت‌افراز | اعلام مستقیم مالک؛ بدون Restore آزمایشی |
| [review-followup-2026-11-30.md](review-followup-2026-11-30.md) | تصمیم مرحله‌ای آرشیا | مجوز Production نیست |

## وضعیت موارد باز
- [ ] ذخیره HTML اولیه به‌صورت فایل مستقل
- [ ] ذخیره raw HTTP response و status code
- [ ] screenshot موبایل
- [x] Inventory کل پروژه: 3,910 فایل / 188.05 MB\n- [x] SHA-256 manifest برای 317 فایل، 0 خطا (subset؛ نه پوشش کامل runtime)\n- [ ] تعیین scope کامل فایل‌های runtime و تطبیق manifest با آن
- [ ] Restore روی کپی مستقل
- [ ] مقایسه hash و smoke test کپی بازیابی‌شده
- [ ] تست پنل و CSRF با حساب آزمایشی
- [ ] آزمون failure mode حذف HTML و یکپارچگی JSON
- [ ] Review نهایی آرشیا

## اعتبار شواهد
تست‌های PHP lint، canonical، smoke test، JS-off و DOM baseline از گزارش مستقیم کاربر ثبت شده‌اند؛ دستیار آن‌ها را مستقلاً اجرا نکرده است. HTML اولیه در مکالمه paste شده، اما فایل capture مستقل و raw response هنوز ثبت نشده‌اند. برنامه Restore و تست پنل مستند شده‌اند ولی اجرای واقعی آن‌ها انجام نشده است. هیچ Production change یا restore انجام نشده است.
