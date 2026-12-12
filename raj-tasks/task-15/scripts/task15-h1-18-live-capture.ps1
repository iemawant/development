# Task 15 — Independent live H1 verification for 18 Blog Hub articles
# Read-only: fetches live HTML and rendered DOM; does not modify website files/settings.
# Run in Windows PowerShell 5.1+ with Chrome or Edge installed.

$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$repoRaw = "https://raw.githubusercontent.com/iemawant/development/main/raj-tasks/task-15/Task15-Priority-Audit-20261210-115124/html"
$targets = @(
    @{ File="ai-brand-visibility.html"; Snapshot="034-blog_ai-brand-visibility_html.html" },
    @{ File="better-performance-with-fewer-resources.html"; Snapshot="041-blog_better-performance-with-fewer-resources_html.html" },
    @{ File="branding-marketing-systemization-priority.html"; Snapshot="042-blog_branding-marketing-systemization-priority_html.html" },
    @{ File="business-consulting-vs-execution.html"; Snapshot="043-blog_business-consulting-vs-execution_html.html" },
    @{ File="business-growth-plan.html"; Snapshot="038-blog_business-growth-plan_html.html" },
    @{ File="business-investment-roi-guide.html"; Snapshot="039-blog_business-investment-roi-guide_html.html" },
    @{ File="business-process-automation-selection.html"; Snapshot="037-blog_business-process-automation-selection_html.html" },
    @{ File="business-progress-kpis.html"; Snapshot="040-blog_business-progress-kpis_html.html" },
    @{ File="business-systemization.html"; Snapshot="035-blog_business-systemization_html.html" },
    @{ File="customer-management-sales-follow-up.html"; Snapshot="036-blog_customer-management-sales-follow-up_html.html" },
    @{ File="differentiate-brand-from-competitors.html"; Snapshot="047-blog_differentiate-brand-from-competitors_html.html" },
    @{ File="digital-investment-roi.html"; Snapshot="031-blog_digital-investment-roi_html.html" },
    @{ File="digital-transformation-planning.html"; Snapshot="045-blog_digital-transformation-planning_html.html" },
    @{ File="does-my-business-need-a-website.html"; Snapshot="048-blog_does-my-business-need-a-website_html.html" },
    @{ File="google-customer-acquisition.html"; Snapshot="033-blog_google-customer-acquisition_html.html" },
    @{ File="one-company-or-multiple-service-providers.html"; Snapshot="044-blog_one-company-or-multiple-service-providers_html.html" },
    @{ File="seo-vs-geo.html"; Snapshot="032-blog_seo-vs-geo_html.html" },
    @{ File="where-to-start-business-growth.html"; Snapshot="046-blog_where-to-start-business-growth_html.html" }
)

function Find-Browser {
    $candidates = @(
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "$env:ProgramFiles(x86)\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe",
        "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles(x86)\Microsoft\Edge\Application\msedge.exe",
        "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe"
    )
    foreach ($candidate in $candidates) { if (Test-Path $candidate) { return $candidate } }
    foreach ($name in @("chrome.exe","msedge.exe")) {
        $cmd = Get-Command $name -ErrorAction SilentlyContinue
        if ($cmd) { return $cmd.Source }
    }
    return $null
}

function Get-HttpCapture([string]$Url) {
    $request = [System.Net.HttpWebRequest]::Create($Url)
    $request.Method = "GET"
    $request.UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36"
    $request.Timeout = 30000
    $request.ReadWriteTimeout = 30000
    $request.AllowAutoRedirect = $true
    $request.MaximumAutomaticRedirections = 10
    $response = $null
    try { $response = $request.GetResponse() }
    catch [System.Net.WebException] {
        if ($_.Exception.Response) { $response = $_.Exception.Response } else { throw }
    }
    try {
        $stream = $response.GetResponseStream()
        $reader = New-Object System.IO.StreamReader($stream)
        $body = $reader.ReadToEnd()
        $reader.Dispose()
        return [pscustomobject]@{
            Status = [int]$response.StatusCode
            FinalUrl = $response.ResponseUri.AbsoluteUri
            ContentType = [string]$response.ContentType
            Body = $body
        }
    } finally { $response.Close() }
}

function Get-H1Texts([string]$Html) {
    $matches = [regex]::Matches($Html, '(?is)<h1\b[^>]*>(.*?)</h1\s*>')
    $values = @()
    foreach ($m in $matches) {
        $v = [regex]::Replace($m.Groups[1].Value, '(?is)<script\b.*?</script\s*>', ' ')
        $v = [regex]::Replace($v, '(?is)<style\b.*?</style\s*>', ' ')
        $v = [regex]::Replace($v, '(?is)<[^>]+>', ' ')
        $v = [Net.WebUtility]::HtmlDecode($v)
        $values += [regex]::Replace($v, '\s+', ' ').Trim()
    }
    return ,$values
}

function Get-One([string]$Html, [string]$Pattern) {
    $m = [regex]::Match($Html, $Pattern, [System.Text.RegularExpressions.RegexOptions]::IgnoreCase -bor [System.Text.RegularExpressions.RegexOptions]::Singleline)
    if ($m.Success) { return [Net.WebUtility]::HtmlDecode($m.Groups[1].Value).Trim() }
    return ""
}

function Get-ComparableHash([string]$Html) {
    # Ignore all H1 elements and insignificant whitespace; compare the remaining source.
    $v = [regex]::Replace($Html, '(?is)<h1\b[^>]*>.*?</h1\s*>', '')
    $v = [regex]::Replace($v, '\s+', ' ').Trim()
    $bytes = [Text.Encoding]::UTF8.GetBytes($v)
    $sha = [Security.Cryptography.SHA256]::Create()
    try { return ([BitConverter]::ToString($sha.ComputeHash($bytes))).Replace("-", "").ToLowerInvariant() }
    finally { $sha.Dispose() }
}

$browser = Find-Browser
if (-not $browser) { throw "Chrome/Edge not found. Install one or edit Find-Browser with its executable path." }

$stamp = Get-Date
$outDir = Join-Path ([Environment]::GetFolderPath("Desktop")) "Task15-H1-18-LiveCapture"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null
$results = @()

Write-Host "TASK15_H1_AUDIT=READ_ONLY"
Write-Host "CAPTURE_LOCAL_TIME=$($stamp.ToString('o'))"
Write-Host "TIME_ZONE=$([TimeZoneInfo]::Local.Id)"
Write-Host "BROWSER=$browser"
Write-Host "OUTPUT=$outDir"
Write-Host ""

foreach ($target in $targets) {
    $url = "https://rajtm.ir/blog/$($target.File)"
    Write-Host "CHECKING $url"
    $live = $null
    $sourceError = ""
    $domError = ""
    $dom = ""
    $browserExit = $null

    try { $live = Get-HttpCapture $url }
    catch { $sourceError = $_.Exception.Message }

    $profile = Join-Path $env:TEMP ("task15-h1-" + [guid]::NewGuid().ToString("N"))
    try {
         $browserArgs = @("--headless","--disable-gpu","--disable-dev-shm-usage","--no-first-run",
            "--no-default-browser-check","--disable-extensions","--no-sandbox",
            "--virtual-time-budget=15000","--dump-dom","--user-data-dir=$profile",$url)
        $raw = @(& $browser @browserArgs 2> (Join-Path $outDir "chrome-stderr.log"))
        $browserExit = $LASTEXITCODE
        $dom = ($raw | Out-String)
        if ($dom -notmatch '(?is)<html\b') { $domError = "Browser did not return parseable HTML DOM." }
    } catch { $domError = $_.Exception.Message }
    finally { if (Test-Path $profile) { Remove-Item $profile -Recurse -Force -ErrorAction SilentlyContinue } }

    $baseline = ""
    $baselineError = ""
    try {
        $baselineUrl = "$repoRaw/$($target.Snapshot)"
        $baseline = (Invoke-WebRequest -Uri $baselineUrl -UseBasicParsing -TimeoutSec 30).Content
    } catch { $baselineError = $_.Exception.Message }

    $sourceH1 = @()
    $renderedH1 = @()
    $baselineH1 = @()
    if ($live) { $sourceH1 = Get-H1Texts $live.Body }
    if ($dom -match '(?is)<html\b') { $renderedH1 = Get-H1Texts $dom }
    if ($baseline) { $baselineH1 = Get-H1Texts $baseline }

    $canonical = if ($live) { Get-One $live.Body '<link\b(?=[^>]*\brel=["'']canonical["''])(?=[^>]*\bhref=["'']([^"'']+)["''])[^>]*>' } else { "" }
    $robots = if ($live) { Get-One $live.Body '<meta\b(?=[^>]*\bname=["'']robots["''])(?=[^>]*\bcontent=["'']([^"'']+)["''])[^>]*>' } else { "" }
    $title = if ($live) { Get-One $live.Body '<title[^>]*>(.*?)</title>' } else { "" }

    $baselineHash = if ($baseline) { Get-ComparableHash $baseline } else { "" }
    $liveComparableHash = if ($live) { Get-ComparableHash $live.Body } else { "" }
    $nonH1SourceMatch = ($baselineHash -ne "" -and $baselineHash -eq $liveComparableHash)

    $h1Result = if ($renderedH1.Count -eq 1 -and $renderedH1[0]) { "PASS_ONE_RENDERED_H1" }
                elseif ($renderedH1.Count -gt 1) { "MULTIPLE_RENDERED_H1" }
                elseif ($renderedH1.Count -eq 0) { "MISSING_OR_CAPTURE_FAILED" }
                else { "EMPTY_RENDERED_H1" }

    $results += [pscustomobject]@{
        CaptureTime=$stamp.ToString("o")
        TimeZone=[TimeZoneInfo]::Local.Id
        URL=$url
        HTTPStatus=if ($live) { $live.Status } else { "" }
        FinalURL=if ($live) { $live.FinalUrl } else { "" }
        ContentType=if ($live) { $live.ContentType } else { "" }
        Canonical=$canonical
        Robots=$robots
        PageTitle=$title
        BaselineSourceH1Count=$baselineH1.Count
        LiveSourceH1Count=$sourceH1.Count
        LiveSourceH1Text=($sourceH1 -join " || ")
        RenderedDOMH1Count=$renderedH1.Count
        RenderedH1Text=($renderedH1 -join " || ")
        H1Result=$h1Result
        NonH1SourceComparableHashMatch=$nonH1SourceMatch
        BaselineComparableSHA256=$baselineHash
        LiveComparableSHA256=$liveComparableHash
        SourceError=$sourceError
        DOMError=$domError
        BaselineError=$baselineError
        BrowserExitCode=$browserExit
    }
    Write-Host "  HTTP=$($results[-1].HTTPStatus) DOM_H1=$($results[-1].RenderedDOMH1Count) RESULT=$h1Result NON_H1_SOURCE_MATCH=$nonH1SourceMatch"
}

$csv = Join-Path $outDir "task15-h1-18-live-results.csv"
$json = Join-Path $outDir "task15-h1-18-live-results.json"
$results | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $csv
$results | ConvertTo-Json -Depth 5 | Set-Content -Encoding UTF8 -Path $json

Write-Host ""
Write-Host "========== SUMMARY =========="
$results | Select-Object URL,HTTPStatus,FinalURL,LiveSourceH1Count,LiveSourceH1Text,RenderedDOMH1Count,H1Result,NonH1SourceComparableHashMatch | Format-Table -AutoSize -Wrap
Write-Host "CSV=$csv"
Write-Host "JSON=$json"
Write-Host "NOTE: Hash comparison removes all H1 elements and normalizes whitespace; a mismatch requires a focused diff and is not automatically proof of an unintended change."
Write-Host "NOTE: LiveSourceH1Text is parsed from the HTTP response source. RenderedDOMH1Count is separately captured by Chrome."
Write-Host "NOTE: This script performs read-only GET requests and local browser inspection only. It does not edit or deploy anything."
