# Task 12 — Runbook جمع‌آوری شواهد محلی — 2026-12-21

این راهنما فقط برای سیستم محلی مالک و XAMPP است. دستورات زیر هیچ تغییری در Production نمی‌دهند و فایل‌های سایت را ویرایش نمی‌کنند.

## A) Raw HTTP و HTML اولیه از localhost

PowerShell 5.1 را باز کن. اسکریپت زیر را در فایلی با نام Task12-Capture-Local.ps1 ذخیره و اجرا کن. مسیر پروژه مطابق محیط قبلی C:\xampp\htdocs\rajtm است.

~~~powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force

$ErrorActionPreference = "Stop"
$ProjectRoot = "C:\xampp\htdocs\rajtm"
$OutputRoot = Join-Path $env:USERPROFILE "Desktop\Task12-Capture-2026-12-21"

if (-not (Test-Path -LiteralPath $ProjectRoot -PathType Container)) {
    throw "Project folder not found: $ProjectRoot"
}
if (-not (Get-Command curl.exe -ErrorAction SilentlyContinue)) {
    throw "curl.exe was not found. Install/use Windows curl before continuing."
}
if (-not (Test-Path -LiteralPath (Join-Path $ProjectRoot "blog.php"))) {
    throw "blog.php not found under $ProjectRoot"
}
if (-not (Test-Path -LiteralPath (Join-Path $ProjectRoot "blogmaker\posts.json"))) {
    throw "blogmaker\posts.json not found under $ProjectRoot"
}

New-Item -ItemType Directory -Force -Path $OutputRoot | Out-Null

$targets = @(
    @{ Name = "blog-hub-html"; Url = "http://localhost/blog.html" },
    @{ Name = "blog-hub-php";  Url = "http://localhost/blog.php" },
    @{ Name = "sample-article"; Url = "http://localhost/blog/why-smaller-competitors-get-more-customers.html" }
)

$summary = foreach ($target in $targets) {
    $headers = Join-Path $OutputRoot ($target.Name + "-headers.txt")
    $body = Join-Path $OutputRoot ($target.Name + "-response.html")
    $meta = Join-Path $OutputRoot ($target.Name + "-curl-meta.txt")

    $format = "http_code=%{http_code}" + [Environment]::NewLine +
              "url_effective=%{url_effective}" + [Environment]::NewLine +
              "num_redirects=%{num_redirects}" + [Environment]::NewLine +
              "content_type=%{content_type}" + [Environment]::NewLine +
              "size_download=%{size_download}" + [Environment]::NewLine
    & curl.exe -sS -L --max-redirs 10 -D $headers -o $body -w $format $target.Url 2>&1 |
        Out-File -LiteralPath $meta -Encoding utf8

    $curlExit = $LASTEXITCODE
    if ($curlExit -ne 0) {
        "CURL_ERROR=$curlExit" | Add-Content -LiteralPath $meta -Encoding utf8
    }

    $hash = (Get-FileHash -LiteralPath $body -Algorithm SHA256).Hash
    [pscustomobject]@{
        Name = $target.Name
        RequestedUrl = $target.Url
        BodyFile = $body
        HeadersFile = $headers
        MetaFile = $meta
        BodyBytes = (Get-Item -LiteralPath $body).Length
        SHA256 = $hash
        CurlExitCode = $curlExit
    }
}

$summary | Export-Csv -LiteralPath (Join-Path $OutputRoot "capture-summary.csv") -NoTypeInformation -Encoding UTF8
$summary | Format-Table -AutoSize
Write-Host "Capture saved to: $OutputRoot"
~~~

نکته: curl -L تمام header blockهای redirect را در فایل headers ثبت می‌کند و metadata کد نهایی، URL نهایی و تعداد redirect را ثبت می‌کند. این capture مربوط به localhost است، نه Production.

اگر مسیر مقاله در localhost با 404 روبه‌رو شد، آن را به‌عنوان PASS یا FAIL ساختگی اصلاح نکن؛ مسیر واقعی فایل مقاله را از posts.json و ساختار پوشه محلی استخراج و در گزارش ثبت کن.

## B) ذخیره HTML اولیه و screenshot موبایل

1. در Chrome به http://localhost/blog.html برو.
2. از Developer Tools، تب Network را باز کن و گزینه Preserve log را فعال کن.
3. صفحه را با Ctrl+R reload کن.
4. ردیف Document مربوط به blog.html را انتخاب و تب Response را باز کن. در صورت امکان همان Response را با Save response ذخیره کن؛ این فایل با outerHTML پس از اجرای JavaScript یکسان نیست.
5. از Network، در صورت نیاز Save all as HAR with content بگیر؛ قبل از اشتراک‌گذاری، هر cookie، authorization header، token و داده خصوصی را حذف کن.
6. برای screenshot موبایل از Device Toolbar استفاده کن؛ viewport را روی 390×844 قرار بده، فهرست و یک مقاله را جداگانه ثبت کن. تصویر نباید شامل اطلاعات ورود یا داده خصوصی باشد.
7. تصویرها را با نام‌های blog-hub-mobile.png و article-mobile.png در پوشه خروجی ذخیره کن.

## C) کپی جدا و hash comparison

این مرحله فقط روی نسخه محلی انجام می‌شود. از کپی کردن فایل‌های محرمانه، .env، credential، session data، backupهای کامل یا اطلاعات مشتری خودداری کن. ابتدا پوشه‌های runtime را شناسایی کن و فقط مجموعه غیرحساس لازم برای Blog Hub را به کپی جدا منتقل کن.

شرط PASS:
- manifest مبدأ برای مجموعه runtime بازبینی‌شده ساخته شده باشد؛
- همان فایل‌ها با ساختار نسبی در پوشه Restore کپی شده باشند؛
- تعداد فایل‌ها و SHA-256 تک‌تک فایل‌ها بین مبدأ و مقصد برابر باشد؛
- smoke test روی مقصد جداگانه اجرا شده باشد.

از Restore روی C:\xampp\htdocs\rajtm یا هر مسیر Production خودداری کن. دستور ساده کپی کل پروژه بدون بررسی secrets و scope توصیه نمی‌شود.

## D) تست پنل

پیش‌شرط اجباری:
- یک کپی disposable مستقل؛
- حساب آزمایشی جدا؛
- داده/slug ساختگی؛
- احراز هویت Basic Auth واقعی یا معادل آزمایشی امن.

موارد:
- درخواست بدون اعتبارنامه باید رد/Challenge شود.
- حساب آزمایشی مجاز باید فقط به عملیات مجاز دسترسی داشته باشد.
- CSRF token مفقود یا نامعتبر باید بدون تغییر فایل/JSON رد شود.
- درخواست GET نباید عملیات تغییر وضعیت انجام دهد؛ عملیات مجاز فقط با POST معتبر انجام شود.
- پس از هر تست، فایل JSON و HTML و hashها کنترل شوند.

اگر تنظیم Basic Auth والد در دسترس نیست، تست Auth را BLOCKED ثبت کن؛ آن را خاموش یا دور نزن.

## E) Failure mode حذف مقاله

فقط روی کپی disposable و با یک مقاله آزمایشی:
1. hash و محتوای اولیه JSON و HTML آزمایشی را ثبت کن.
2. شرایطی کنترل‌شده بساز که حذف فایل HTML آزمایشی ناموفق شود.
3. عملیات حذف را با حساب آزمایشی اجرا کن.
4. پاسخ HTTP و پیام برنامه را ذخیره کن.
5. بررسی کن آیا JSON رکورد را حذف کرده ولی HTML باقی مانده است یا خیر.
6. نتیجه را با hash و inventory قبل/بعد ثبت کن.

این سناریو را روی Production یا داده واقعی اجرا نکن. اگر بازتولید امن ممکن نشد، NOT RUN/BLOCKED باقی بماند.

## F) بسته خروجی مورد انتظار

پوشه خروجی غیرحساس باید شامل موارد زیر باشد:
- capture-summary.csv
- سه فایل *-headers.txt
- سه فایل *-response.html
- سه فایل *-curl-meta.txt
- HTML اولیه ذخیره‌شده از Response خام مرورگر (در صورت امکان)
- screenshotهای موبایل
- manifest runtime منبع و کپی
- hash comparison
- smoke-test report
- گزارش نتایج ADM-01 تا ADM-06

قبل از commit، فایل‌ها را برای password، token، cookie، session، ایمیل خصوصی و داده مشتری بررسی و پاک‌سازی کن. هیچ HAR خام حاوی اطلاعات احراز هویت را بدون redaction به مخزن عمومی اضافه نکن.
