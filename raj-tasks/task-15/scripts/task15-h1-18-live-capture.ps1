# Task 15 — Read-only live H1 + rendered DOM verification for 18 Blog Hub articles
# Windows PowerShell 5.1+. Uses Chrome/Edge headless --dump-dom through .NET Process.
# No website, hosting, indexation, or production files/settings are modified.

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

function Quote-ProcessArgument([string]$Value) {
    # Windows command-line quoting for ProcessStartInfo.Arguments (.NET Framework / PS 5.1).
    $escaped = $Value -replace '(\\*)"', '$1$1\"'
    $escaped = $escaped -replace '(\\+)$', '$1$1'
    return '"' + $escaped + '"'
}

function Invoke-HeadlessDom([string]$BrowserPath, [string]$Url, [string]$Profile, [string]$StdoutPath, [string]$StderrPath) {
    $arguments = @(
        "--headless=new",
        "--disable-gpu",
        "--disable-dev-shm-usage",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-extensions",
        "--no-sandbox",
        "--disable-background-networking",
        "--virtual-time-budget=15000",
        "--dump-dom",
        "--user-data-dir=$Profile",
        $Url
    )
    $quoted = @()
    foreach ($arg in $arguments) { $quoted += (Quote-ProcessArgument ([string]$arg)) }

    $startInfo = New-Object System.Diagnostics.ProcessStartInfo
    $startInfo.FileName = $BrowserPath
    $startInfo.Arguments = ($quoted -join " ")
    $startInfo.UseShellExecute = $false
    $startInfo.CreateNoWindow = $true
    $startInfo.RedirectStandardOutput = $true
    $startInfo.RedirectStandardError = $true

    $process = New-Object System.Diagnostics.Process
    $process.StartInfo = $startInfo
    $stdout = ""
    $stderr = ""
    $exitCode = $null
    try {
        if (-not $process.Start()) { throw "Browser process could not start." }
        $stdoutTask = $process.StandardOutput.ReadToEndAsync()
        $stderrTask = $process.StandardError.ReadToEndAsync()
        if (-not $process.WaitForExit(60000)) {
            try { $process.Kill() } catch {}
            throw "Browser timeout after 60 seconds."
        }
        $process.WaitForExit()
        $stdout = $stdoutTask.Result
        $stderr = $stderrTask.Result
        $exitCode = $process.ExitCode
        [System.IO.File]::WriteAllText($StdoutPath, $stdout, (New-Object System.Text.UTF8Encoding($false)))
        [System.IO.File]::WriteAllText($StderrPath, $stderr, (New-Object System.Text.UTF8Encoding($false)))
        return [pscustomobject]@{ Html=$stdout; Error=$stderr; ExitCode=$exitCode }
    } finally { $process.Dispose() }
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
$domDir = Join-Path $outDir "rendered-dom"
$logDir = Join-Path $outDir "browser-logs"
New-Item -ItemType Directory -Force -Path $domDir,$logDir | Out-Null
$results = @()

Write-Host "TASK15_H1_AUDIT=READ_ONLY"
Write-Host "CAPTURE_LOCAL_TIME=$($stamp.ToString('o'))"
Write-Host "TIME_ZONE=$([TimeZoneInfo]::Local.Id)"
Write-Host "BROWSER=$browser"
Write-Host "OUTPUT=$outDir"
Write-Host "DOM_OUTPUT=$domDir"
Write-Host "LOG_OUTPUT=$logDir"
Write-Host ""

foreach ($target in $targets) {
    $url = "https://rajtm.ir/blog/$($target.File)"
    $safeName = [IO.Path]::GetFileNameWithoutExtension($target.File)
    Write-Host "CHECKING $url"

    $live = $null
    $sourceError = ""
    $domError = ""
    $dom = ""
    $browserExit = $null
    $browserStderr = ""

    try { $live = Get-HttpCapture $url }
    catch { $sourceError = $_.Exception.Message }

    $profile = Join-Path $env:TEMP ("task15-h1-" + [guid]::NewGuid().ToString("N"))
    $domPath = Join-Path $domDir ($safeName + ".html")
    $stdoutPath = Join-Path $logDir ($safeName + "-stdout.txt")
    $stderrPath = Join-Path $logDir ($safeName + "-stderr.txt")
    try {
        $browserResult = Invoke-HeadlessDom -BrowserPath $browser -Url $url -Profile $profile -StdoutPath $stdoutPath -StderrPath $stderrPath
        $dom = [string]$browserResult.Html
        $browserStderr = [string]$browserResult.Error
        $browserExit = $browserResult.ExitCode
        if ($dom -notmatch '(?is)<html\b') { $domError = "Browser completed but stdout did not contain an HTML document. See per-page stdout/stderr logs." }
        else { [System.IO.File]::WriteAllText($domPath, $dom, (New-Object System.Text.UTF8Encoding($false))) }
        if ($browserExit -ne 0 -and -not $domError) { $domError = "Browser exit code $browserExit; inspect per-page stderr log." }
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
                elseif ($renderedH1.Count -eq 0 -and $domError) { "DOM_CAPTURE_FAILED" }
                elseif ($renderedH1.Count -eq 0) { "NO_RENDERED_H1_FOUND" }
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
        BrowserExitCode=$browserExit
        DOMFile=if (Test-Path $domPath) { $domPath } else { "" }
        BrowserStdoutLog=$stdoutPath
        BrowserStderrLog=$stderrPath
    }
    Write-Host "  HTTP=$($results[-1].HTTPStatus) SOURCE_H1=$($results[-1].LiveSourceH1Count) DOM_H1=$($results[-1].RenderedDOMH1Count) RESULT=$h1Result BROWSER_EXIT=$browserExit"
}

$csv = Join-Path $outDir "task15-h1-18-live-results.csv"
$json = Join-Path $outDir "task15-h1-18-live-results.json"
$results | Export-Csv -NoTypeInformation -Encoding UTF8 -Path $csv
$results | ConvertTo-Json -Depth 5 | Set-Content -Encoding UTF8 -Path $json

Write-Host ""
Write-Host "========== SUMMARY =========="
$results | Select-Object URL,HTTPStatus,LiveSourceH1Count,RenderedDOMH1Count,RenderedH1Text,H1Result,BrowserExitCode | Format-Table -AutoSize -Wrap
Write-Host "CSV=$csv"
Write-Host "JSON=$json"
Write-Host "DOM_DIR=$domDir"
Write-Host "LOG_DIR=$logDir"
Write-Host "NOTE: Rendered DOM is Chrome/Edge --dump-dom output; it is evaluated separately from the raw HTTP source."
Write-Host "NOTE: Non-H1 hash removes H1 elements and normalizes whitespace; mismatch requires focused diff."
Write-Host "NOTE: Read-only GET requests and local browser inspection only. No website or hosting changes."
