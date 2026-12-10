# Task 15 / Plan item 3 — Tala Javaher live indexability recheck
# Read-only GET capture. Does not modify website files, robots directives, canonicals, sitemap, or Search Console.
# Compatible with Windows PowerShell 5.1; requires curl.exe.

$ErrorActionPreference = "Stop"

if (-not (Get-Command curl.exe -ErrorAction SilentlyContinue)) {
    throw "curl.exe was not found. This script requires the Windows curl.exe executable."
}

$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$root = Join-Path ([Environment]::GetFolderPath("Desktop")) ("Task15-Tala-Recheck-" + $timestamp)
New-Item -ItemType Directory -Force -Path $root | Out-Null

$urls = @(
    "https://rajtm.ir/demos/tala-javaher/about.html",
    "https://rajtm.ir/demos/tala-javaher/contact.html",
    "https://rajtm.ir/demos/tala-javaher/gems.html",
    "https://rajtm.ir/demos/tala-javaher/shop.html"
)

function Get-TagAttribute {
    param([string]$Tag, [string]$Name)
    $pattern = '(?is)(?:^|\s)' + [regex]::Escape($Name) + '\s*=\s*(?:"([^"]*)"|''([^'']*)''|([^\s>]+))'
    $match = [regex]::Match($Tag, $pattern)
    if (-not $match.Success) { return "" }
    for ($i = 1; $i -le 3; $i++) {
        if ($match.Groups[$i].Success) { return [System.Net.WebUtility]::HtmlDecode($match.Groups[$i].Value).Trim() }
    }
    return ""
}

function Get-FinalHeaderBlock {
    param([string]$HeaderText)
    $blocks = [regex]::Split($HeaderText, '(?:\r?\n){2,}')
    for ($i = $blocks.Count - 1; $i -ge 0; $i--) {
        if ($blocks[$i] -match '(?im)^HTTP/\S+\s+\d{3}') { return $blocks[$i] }
    }
    return $HeaderText
}

$results = New-Object System.Collections.Generic.List[object]
$index = 0

foreach ($url in $urls) {
    $index++
    $uri = [uri]$url
    $slug = $uri.AbsolutePath.Trim("/") -replace '[^a-zA-Z0-9_-]', '_'
    $htmlPath = Join-Path $root ($slug + ".html")
    $headersPath = Join-Path $root ($slug + "-headers.txt")

    Write-Host ("[{0}/{1}] Capturing {2}" -f $index, $urls.Count, $url) -ForegroundColor Cyan

    $writeOut = "http_code=%{http_code}\nurl_effective=%{url_effective}\nnum_redirects=%{num_redirects}\ncontent_type=%{content_type}\nremote_ip=%{remote_ip}\ntime_total=%{time_total}\nsize_download=%{size_download}\nssl_verify_result=%{ssl_verify_result}\n"
    $curlArgs = @(
        "-sS", "-L", "--max-redirs", "10", "--connect-timeout", "15", "--max-time", "45",
        "-D", $headersPath, "-o", $htmlPath, "-w", $writeOut, $url
    )
    $curlOutput = & curl.exe @curlArgs 2>&1
    $curlExit = $LASTEXITCODE
    $curlText = ($curlOutput | ForEach-Object { [string]$_ }) -join [Environment]::NewLine

    $html = ""
    if (Test-Path -LiteralPath $htmlPath) {
        $html = Get-Content -LiteralPath $htmlPath -Raw -Encoding UTF8
    }

    $canonicalValues = New-Object System.Collections.Generic.List[string]
    foreach ($tagMatch in [regex]::Matches($html, '(?is)<link\b[^>]*>')) {
        $tag = $tagMatch.Value
        $rel = Get-TagAttribute -Tag $tag -Name "rel"
        if (($rel -split '\s+') -contains "canonical") {
            $canonicalValues.Add((Get-TagAttribute -Tag $tag -Name "href"))
        }
    }

    $robotsValues = New-Object System.Collections.Generic.List[string]
    foreach ($tagMatch in [regex]::Matches($html, '(?is)<meta\b[^>]*>')) {
        $tag = $tagMatch.Value
        $name = Get-TagAttribute -Tag $tag -Name "name"
        if ($name -ieq "robots") {
            $robotsValues.Add((Get-TagAttribute -Tag $tag -Name "content"))
        }
    }

    $headerText = ""
    if (Test-Path -LiteralPath $headersPath) {
        $headerText = Get-Content -LiteralPath $headersPath -Raw -Encoding UTF8
    }
    $finalHeaderBlock = Get-FinalHeaderBlock -HeaderText $headerText
    $xRobotsValues = @(
        [regex]::Matches($finalHeaderBlock, '(?im)^X-Robots-Tag\s*:\s*(.+?)\s*$') |
        ForEach-Object { $_.Groups[1].Value.Trim() }
    )

    $httpCode = [regex]::Match($curlText, '(?m)^http_code=(\d+)').Groups[1].Value
    $effectiveUrl = [regex]::Match($curlText, '(?m)^url_effective=(.+)$').Groups[1].Value.Trim()
    $redirects = [regex]::Match($curlText, '(?m)^num_redirects=(\d+)').Groups[1].Value
    $contentType = [regex]::Match($curlText, '(?m)^content_type=(.*)$').Groups[1].Value.Trim()
    $noindexMeta = (($robotsValues -join "; ") -match '(?i)\b(noindex|none)\b')
    $noindexHeader = (($xRobotsValues -join "; ") -match '(?i)\b(noindex|none)\b')
    $bodyBytes = 0
    if (Test-Path -LiteralPath $htmlPath) { $bodyBytes = (Get-Item -LiteralPath $htmlPath).Length }

    $results.Add([pscustomobject]@{
        RequestedURL = $url
        CurlExit = $curlExit
        HTTP = $httpCode
        FinalURL = $effectiveUrl
        RedirectCount = $redirects
        ContentType = $contentType
        CanonicalCount = $canonicalValues.Count
        CanonicalValues = ($canonicalValues -join " || ")
        RobotsMetaCount = $robotsValues.Count
        RobotsMetaValues = ($robotsValues -join " || ")
        XRobotsTagValues = ($xRobotsValues -join " || ")
        NoindexInMeta = [bool]$noindexMeta
        NoindexInHeader = [bool]$noindexHeader
        HTMLBytes = $bodyBytes
        HTMLFile = [IO.Path]::GetFileName($htmlPath)
        HeadersFile = [IO.Path]::GetFileName($headersPath)
        CurlDiagnostics = ($curlText -replace '\s+', ' ').Trim()
    })

    Start-Sleep -Seconds 2
}

$csvPath = Join-Path $root "tala-indexability-summary.csv"
$results | Export-Csv -LiteralPath $csvPath -NoTypeInformation -Encoding UTF8

$readme = @"
Task 15 — Plan item 3 — Tala Javaher read-only live recheck
Capture time (local): $(Get-Date -Format "yyyy-MM-dd HH:mm:ss zzz")
Machine: $env:COMPUTERNAME
Method: curl.exe GET with redirect following; raw response headers and HTML saved per URL.
Scope: four Tala Javaher subpages only.
Safety: read-only. No production files/settings, canonical tags, robots directives, sitemap, or Search Console entries were changed.

Files:
- tala-indexability-summary.csv
- one .html raw response body and one -headers.txt file per requested URL

Important interpretation:
- A meta robots directive and an X-Robots-Tag response header are separate controls; inspect both.
- Missing meta robots is not equivalent to noindex.
- Redirect count and final URL are reported separately from the requested URL.
- Canonical values are extracted from raw HTML; this is not a rendered-DOM audit.
- This capture does not determine the owner's intended indexability policy.
- Preserve noindex on all four pages unless a separate explicit owner/management decision authorizes a change.
"@
Set-Content -LiteralPath (Join-Path $root "README.txt") -Value $readme -Encoding UTF8

$results | Format-Table RequestedURL, HTTP, RedirectCount, CanonicalCount, CanonicalValues, RobotsMetaCount, RobotsMetaValues, XRobotsTagValues -AutoSize -Wrap
Write-Host ""
Write-Host "Capture directory: $root" -ForegroundColor Green
Write-Host "Summary: $csvPath" -ForegroundColor Green
Write-Host "READ-ONLY: no website files or settings were modified." -ForegroundColor Yellow
