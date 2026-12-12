# Task 15 Activity 2 — read-only live Sitemap reconciliation
# Compatible with Windows PowerShell 5.1. No Production writes or Search Console mutations.
$ErrorActionPreference = "Stop"
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$OutDir = Join-Path $env:USERPROFILE "Desktop\Task15-Sitemap-Reconcile-$Stamp"
New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
$SitemapUrl = "https://rajtm.ir/sitemap.xml"
$RobotsUrl = "https://rajtm.ir/robots.txt"

$ExpectedUrls = @(
    "https://rajtm.ir/"
    "https://rajtm.ir/cafe-restaurant.html"
    "https://rajtm.ir/services.html"
    "https://rajtm.ir/packages.html"
    "https://rajtm.ir/work.html"
    "https://rajtm.ir/process.html"
    "https://rajtm.ir/about.html"
    "https://rajtm.ir/contact.html"
    "https://rajtm.ir/blog.html"
    "https://rajtm.ir/playground.html"
    "https://rajtm.ir/demos/tala-javaher/"
    "https://rajtm.ir/demos/poulad/"
    "https://rajtm.ir/demos/nova-pet/"
    "https://rajtm.ir/demos/mafia/"
    "https://rajtm.ir/demos/pari-gold/"
    "https://rajtm.ir/demos/aadin/"
    "https://rajtm.ir/demos/lumea/"
    "https://rajtm.ir/demos/takapo/"
    "https://rajtm.ir/blog/digital-investment-roi.html"
    "https://rajtm.ir/blog/seo-vs-geo.html"
    "https://rajtm.ir/blog/google-customer-acquisition.html"
    "https://rajtm.ir/blog/ai-brand-visibility.html"
    "https://rajtm.ir/blog/business-systemization.html"
    "https://rajtm.ir/blog/customer-management-sales-follow-up.html"
    "https://rajtm.ir/blog/business-process-automation-selection.html"
    "https://rajtm.ir/blog/business-growth-plan.html"
    "https://rajtm.ir/blog/business-investment-roi-guide.html"
    "https://rajtm.ir/blog/business-progress-kpis.html"
    "https://rajtm.ir/blog/better-performance-with-fewer-resources.html"
    "https://rajtm.ir/blog/branding-marketing-systemization-priority.html"
    "https://rajtm.ir/blog/business-consulting-vs-execution.html"
    "https://rajtm.ir/blog/one-company-or-multiple-service-providers.html"
    "https://rajtm.ir/blog/digital-transformation-planning.html"
    "https://rajtm.ir/blog/where-to-start-business-growth.html"
    "https://rajtm.ir/blog/differentiate-brand-from-competitors.html"
    "https://rajtm.ir/blog/does-my-business-need-a-website.html"
    "https://rajtm.ir/blog/business-website-type-guide.html"
    "https://rajtm.ir/blog/logo-visual-identity-branding-difference.html"
    "https://rajtm.ir/blog/crm-what-is-when-business-needs-it.html"
    "https://rajtm.ir/blog/business-process-automation-guide.html"
    "https://rajtm.ir/blog/website-customer-acquisition-conversion-guide.html"
    "https://rajtm.ir/blog/business-growth-barriers.html"
    "https://rajtm.ir/blog/business-development-transformation-signs.html"
    "https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html"
    "https://rajtm.ir/case-studies/rafting-parsi.html"
    "https://rajtm.ir/case-studies/raika.html"
    "https://rajtm.ir/case-studies/hamisa.html"
    "https://rajtm.ir/case-studies/takapo.html"
    "https://rajtm.ir/case-studies/nova-pet.html"
    "https://rajtm.ir/case-studies/pari-gold.html"
    "https://rajtm.ir/blog/hazine-tarahi-site.html"
    "https://rajtm.ir/blog/menu-online-ya-site-cafe.html"
    "https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html"
)
$ExpectedSet = @{}
foreach ($u in $ExpectedUrls) { $ExpectedSet[$u.TrimEnd('/')] = $true }

function Save-Text($Path, $Value) {
    [System.IO.File]::WriteAllText($Path, [string]$Value, (New-Object System.Text.UTF8Encoding($false)))
}
function Get-Http($Url) {
    try {
        $r = Invoke-WebRequest -Uri $Url -UseBasicParsing -TimeoutSec 35 -MaximumRedirection 10
        $status = [int]$r.StatusCode
        $final = $Url
        if ($r.BaseResponse -and $r.BaseResponse.ResponseUri) { $final = $r.BaseResponse.ResponseUri.AbsoluteUri }
        return [PSCustomObject]@{ Ok=$true; Status=$status; FinalUrl=$final; Content=[string]$r.Content; Headers=$r.Headers; Error=$null }
    } catch {
        $status = $null
        $final = $Url
        $content = ""
        $headers = $null
        if ($_.Exception.Response) {
            try { $status = [int]$_.Exception.Response.StatusCode } catch {}
            try { $final = $_.Exception.Response.ResponseUri.AbsoluteUri } catch {}
            try {
                $stream = $_.Exception.Response.GetResponseStream()
                if ($stream) { $reader = New-Object System.IO.StreamReader($stream); $content = $reader.ReadToEnd(); $reader.Close() }
            } catch {}
            try { $headers = $_.Exception.Response.Headers } catch {}
        }
        return [PSCustomObject]@{ Ok=$false; Status=$status; FinalUrl=$final; Content=$content; Headers=$headers; Error=$_.Exception.Message }
    }
}

Write-Host "Output: $OutDir" -ForegroundColor Cyan
Write-Host "Fetching live sitemap and robots.txt (read-only)..." -ForegroundColor Cyan
$Sitemap = Get-Http $SitemapUrl
$Robots = Get-Http $RobotsUrl
if ($Sitemap.Content) { Save-Text (Join-Path $OutDir "live-sitemap.xml") $Sitemap.Content }
if ($Robots.Content) { Save-Text (Join-Path $OutDir "live-robots.txt") $Robots.Content }

$Locs = @()
$XmlValid = $false
$RootKind = "unknown"
$XmlError = $null
$ChildSitemaps = @()
if ($Sitemap.Ok -and $Sitemap.Content) {
    try {
        [xml]$xml = $Sitemap.Content
        $XmlValid = $true
        $RootKind = $xml.DocumentElement.LocalName
        if ($RootKind -eq "urlset") {
            $Locs = @($xml.SelectNodes("//*[local-name()='url']/*[local-name()='loc']") | ForEach-Object { $_.InnerText.Trim() })
        } elseif ($RootKind -eq "sitemapindex") {
            $ChildSitemaps = @($xml.SelectNodes("//*[local-name()='sitemap']/*[local-name()='loc']") | ForEach-Object { $_.InnerText.Trim() })
            foreach ($child in $ChildSitemaps) {
                $cr = Get-Http $child
                $safe = ($child -replace '[^a-zA-Z0-9._-]','_')
                if ($cr.Content) { Save-Text (Join-Path $OutDir ("child-" + $safe + ".xml")) $cr.Content }
                if ($cr.Ok -and $cr.Content) {
                    try {
                        [xml]$cx = $cr.Content
                        $Locs += @($cx.SelectNodes("//*[local-name()='url']/*[local-name()='loc']") | ForEach-Object { $_.InnerText.Trim() })
                    } catch { $XmlError = "Child sitemap XML parse error: $child :: $($_.Exception.Message)" }
                } else { $XmlError = "Child sitemap fetch failed: $child :: $($cr.Error)" }
            }
        } else { $XmlError = "Unexpected root element: $RootKind" }
    } catch { $XmlError = $_.Exception.Message }
} else { $XmlError = $Sitemap.Error }

$RawCount = @($Locs).Count
$Normalized = @($Locs | ForEach-Object { $_.TrimEnd('/') })
$Unique = @($Normalized | Sort-Object -Unique)
$DuplicateValues = @($Normalized | Group-Object | Where-Object { $_.Count -gt 1 })
$Invalid = @($Locs | Where-Object { $_ -notmatch '^https://rajtm\.ir/' })
$ExpectedNormalized = @($ExpectedUrls | ForEach-Object { $_.TrimEnd('/') })
$Missing = @($ExpectedNormalized | Where-Object { $Unique -notcontains $_ })
$Unexpected = @($Unique | Where-Object { $ExpectedNormalized -notcontains $_ })

$Rows = @()
foreach ($u in $ExpectedUrls) {
    $inMap = $Unique -contains $u.TrimEnd('/')
    $page = Get-Http $u
    $canonicalCount = 0
    $canonical = ""
    $robotsMeta = ""
    if ($page.Content) {
        $cms = [regex]::Matches($page.Content, '(?is)<link\b(?=[^>]*\brel\s*=\s*["'']canonical["''])(?=[^>]*\bhref\s*=\s*["'']([^"'']+)["''])[^>]*>')
        $canonicalCount = $cms.Count
        if ($canonicalCount -gt 0) {
            $hm = [regex]::Match($cms[0].Value, '(?is)\bhref\s*=\s*["'']([^"'']+)["'']')
            if ($hm.Success) { $canonical = $hm.Groups[1].Value }
        }
        $rm = [regex]::Match($page.Content, '(?is)<meta\b(?=[^>]*\bname\s*=\s*["'']robots["''])(?=[^>]*\bcontent\s*=\s*["'']([^"'']*)["''])[^>]*>')
        if ($rm.Success) {
            $cm = [regex]::Match($rm.Value, '(?is)\bcontent\s*=\s*["'']([^"'']*)["'']')
            if ($cm.Success) { $robotsMeta = $cm.Groups[1].Value }
        }
    }
    $xrobots = ""
    if ($page.Headers -and $page.Headers["X-Robots-Tag"]) { $xrobots = [string]$page.Headers["X-Robots-Tag"] }
    $Rows += [PSCustomObject]@{
        URL=$u; InSitemap=$inMap; HTTPStatus=$page.Status; FinalURL=$page.FinalUrl
        CanonicalCount=$canonicalCount; Canonical=$canonical; MetaRobots=$robotsMeta
        XRobotsTag=$xrobots; FetchError=$page.Error
    }
    Start-Sleep -Milliseconds 100
}

$Rows | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $OutDir "expected-53-page-check.csv")
$Locs | Set-Content -Encoding UTF8 (Join-Path $OutDir "live-sitemap-loc-raw.txt")
$Unique | Set-Content -Encoding UTF8 (Join-Path $OutDir "live-sitemap-loc-unique.txt")
$Missing | Set-Content -Encoding UTF8 (Join-Path $OutDir "expected-but-missing.txt")
$Unexpected | Set-Content -Encoding UTF8 (Join-Path $OutDir "live-but-not-in-expected.txt")
$DuplicateValues | Select-Object Name,Count | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $OutDir "duplicate-locs.csv")

$Summary = [PSCustomObject]@{
    CaptureLocalTime=(Get-Date).ToString("o")
    TimeZone=(Get-TimeZone).Id
    SitemapHTTP=$Sitemap.Status
    SitemapFinalURL=$Sitemap.FinalUrl
    RobotsHTTP=$Robots.Status
    RobotsFinalURL=$Robots.FinalUrl
    XMLValid=$XmlValid
    SitemapRoot=$RootKind
    ChildSitemapCount=@($ChildSitemaps).Count
    RawLocCount=$RawCount
    UniqueLocCount=$Unique.Count
    DuplicateLocCount=$DuplicateValues.Count
    InvalidHostLocCount=$Invalid.Count
    ExpectedBaselineCount=$ExpectedUrls.Count
    ExpectedMissingCount=$Missing.Count
    UnexpectedLiveCount=$Unexpected.Count
    XMLParseError=$XmlError
    PageHTTP200Count=@($Rows | Where-Object { $_.HTTPStatus -eq 200 }).Count
    PageNon200Count=@($Rows | Where-Object { $_.HTTPStatus -ne 200 }).Count
    PageFetchErrorCount=@($Rows | Where-Object { $_.FetchError }).Count
    PagesWithMissingCanonical=@($Rows | Where-Object { $_.CanonicalCount -eq 0 }).Count
    PagesWithMultipleCanonicals=@($Rows | Where-Object { $_.CanonicalCount -gt 1 }).Count
    PagesWithNoindexMeta=@($Rows | Where-Object { $_.MetaRobots -match '(?i)noindex' }).Count
    PagesWithXRobotsNoindex=@($Rows | Where-Object { $_.XRobotsTag -match '(?i)noindex' }).Count
    ThreeApprovedBlogArticlesPresent=@($Rows | Where-Object { $_.URL -in @(
        "https://rajtm.ir/blog/hazine-tarahi-site.html",
        "https://rajtm.ir/blog/menu-online-ya-site-cafe.html",
        "https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html"
    ) -and $_.InSitemap -and $_.HTTPStatus -eq 200 }).Count
    SixCaseStudiesPresent=@($Rows | Where-Object { $_.URL -match '^https://rajtm\.ir/case-studies/' -and $_.InSitemap }).Count
}
$Summary | ConvertTo-Json -Depth 6 | Set-Content -Encoding UTF8 (Join-Path $OutDir "summary.json")
$Summary | Format-List
Write-Host "Artifacts saved to: $OutDir" -ForegroundColor Green
Write-Host "Read-only: no site files, sitemap, robots, Search Console submissions or settings were changed." -ForegroundColor Cyan
