# Task 15 - Priority pages + sitemap/robots audit (read-only)
# Windows PowerShell 5.1+; uses curl.exe only. No website files/settings are modified.
# Scope: Home, Services, Work, Blog Hub, Q-001/Q-002/Q-003, three Blog Hub
# articles, six Work case studies, and every sitemap URL (maximum 500 total targets).
# Q-002 and case-study URLs are explicit targets even if missing from sitemap.
$ErrorActionPreference = "Stop"

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$root = Join-Path $env:USERPROFILE "Desktop\Task15-Priority-Audit-$stamp"
New-Item -ItemType Directory -Force -Path $root | Out-Null
$htmlDir = Join-Path $root "html"
$headerDir = Join-Path $root "headers"
New-Item -ItemType Directory -Force -Path $htmlDir,$headerDir | Out-Null

$base = "https://rajtm.ir"
$coreUrls = @(
  "$base/",
  "$base/services.html",
  "$base/work.html",
  "$base/blog.html",
  "$base/blog/hazine-tarahi-site.html", # Blog Hub article RI7-151
  "$base/blog/menu-online-ya-site-cafe.html", # Blog Hub article RI7-152
  "$base/blog/sabt-kasbokar-google-map-neshan-balad.html", # Blog Hub article RI7-153
  "$base/blog/business-growth-barriers.html", # Q-001
  "$base/blog/business-development-transformation-signs.html", # Q-002 - confirmed by Arshia 2026-12-09
  "$base/blog/why-smaller-competitors-get-more-customers.html", # Q-003
  "$base/case-studies/rafting-parsi.html",
  "$base/case-studies/raika.html",
  "$base/case-studies/hamisa.html",
  "$base/case-studies/nova-pet.html",
  "$base/case-studies/takapo.html",
  "$base/case-studies/pari-gold.html"
)

function Get-UrlKey([string]$value) {
  try {
    $u = [uri]$value
    if (-not $u.IsAbsoluteUri -or $u.Scheme -notin @("http", "https")) { return $value.Trim() }
    $path = $u.AbsolutePath
    if ([string]::IsNullOrEmpty($path)) { $path = "/" }
    if ($path.Length -gt 1) { $path = $path.TrimEnd("/") }
    # URL paths and query strings can be case-sensitive. Normalize only scheme/host.
    $authority = $u.GetLeftPart([System.UriPartial]::Authority).ToLowerInvariant()
    return ($authority + $path + $u.Query)
  } catch { return $value.Trim() }
}

function Get-UniqueUrls([object[]]$items) {
  $seen = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::Ordinal)
  $out = New-Object 'System.Collections.Generic.List[string]'
  foreach ($item in $items) {
    $value = [string]$item
    if ([string]::IsNullOrWhiteSpace($value)) { continue }
    $value = $value.Trim()
    $key = Get-UrlKey $value
    if ($seen.Add($key)) { $out.Add($value) }
  }
  return $out.ToArray()
}

function Get-LocsFromXml([string]$file) {
  if (-not (Test-Path $file)) { return @() }
  try {
    [xml]$doc = Get-Content -Raw -Encoding UTF8 $file
    return @($doc.SelectNodes("//*[local-name()='loc']") | ForEach-Object { $_.InnerText.Trim() } | Where-Object { $_ })
  } catch {
    Write-Warning "Could not parse XML: $file - $($_.Exception.Message)"
    return @()
  }
}

function Invoke-CurlCapture([string]$url,[string]$bodyPath,[string]$headerPath,[int]$timeout=30) {
  $writeOut = 'http_code=%{http_code}\neffective_url=%{url_effective}\nredirects=%{num_redirects}\nremote_ip=%{remote_ip}\ntime_total=%{time_total}\nsize_download=%{size_download}\nssl_verify_result=%{ssl_verify_result}\n'
  $meta = & curl.exe -sS -L --max-redirs 10 --connect-timeout 10 --max-time $timeout -D $headerPath -o $bodyPath -w $writeOut $url 2>&1
  $exit = $LASTEXITCODE
  return [pscustomobject]@{ Exit=$exit; Output=($meta -join [Environment]::NewLine) }
}

function Get-Attr([string]$tag,[string]$name) {
  $doubleQuote = [char]34
  $singleQuote = [char]39
  $pattern = '(?is)\b' + [regex]::Escape($name) + '\s*=\s*(?:' + $doubleQuote + '([^' + $doubleQuote + ']*)' + $doubleQuote + '|' + $singleQuote + '([^' + $singleQuote + ']*)' + $singleQuote + '|([^\s>]+))'
  $m = [regex]::Match($tag,$pattern)
  if (-not $m.Success) { return "" }
  foreach ($i in 1..3) { if ($m.Groups[$i].Success) { return [System.Net.WebUtility]::HtmlDecode($m.Groups[$i].Value) } }
  return ""
}

function Clean-Text([string]$value) {
  $v = [regex]::Replace($value,'(?is)<script\b.*?</script>|<style\b.*?</style>',' ')
  $v = [regex]::Replace($v,'<[^>]+>',' ')
  return ([System.Net.WebUtility]::HtmlDecode($v) -replace '\s+',' ').Trim()
}

# Capture robots.txt and sitemap.xml first.
$robotsPath = Join-Path $root "robots.txt"
$robotsHeaders = Join-Path $headerDir "robots-headers.txt"
$robotsResult = Invoke-CurlCapture "$base/robots.txt" $robotsPath $robotsHeaders
$sitemapPath = Join-Path $root "sitemap.xml"
$sitemapHeaders = Join-Path $headerDir "sitemap-headers.txt"
$sitemapMeta = Invoke-CurlCapture "$base/sitemap.xml" $sitemapPath $sitemapHeaders

$robotsText = if (Test-Path $robotsPath) { Get-Content -Raw -Encoding UTF8 $robotsPath } else { "" }
$robotsDirectives = @($robotsText -split '\r?\n' | Where-Object { $_.Trim() -match '^(?i)(sitemap|allow|disallow)\s*:' } | ForEach-Object { $_.Trim() })
$robotsDirectives | Set-Content (Join-Path $root "robots-directives.txt") -Encoding UTF8

$sitemapUrls = @(Get-LocsFromXml $sitemapPath)
$sitemapWarnings = New-Object 'System.Collections.Generic.List[string]'
$sitemapKind = "urlset-or-unknown"
if (Test-Path $sitemapPath) {
  try {
    [xml]$sx = Get-Content -Raw -Encoding UTF8 $sitemapPath
    $rootName = $sx.DocumentElement.LocalName
    if ($rootName -eq "sitemapindex") {
      $sitemapKind = "sitemapindex"
      $childSitemaps = @($sitemapUrls)
      $sitemapUrls = @()
      $childNo = 0
      foreach ($childUrl in $childSitemaps) {
        $childNo++
        $childBody = Join-Path $root ("child-sitemap-$childNo.xml")
        $childHeaders = Join-Path $headerDir ("child-sitemap-$childNo-headers.txt")
        $childResult = Invoke-CurlCapture $childUrl $childBody $childHeaders
        if ($childResult.Exit -ne 0) {
          $sitemapWarnings.Add("Child sitemap fetch failed (curl exit $($childResult.Exit)): $childUrl")
        } elseif (Test-Path $childBody) {
          try {
            [xml]$childXml = Get-Content -Raw -Encoding UTF8 $childBody
            $childRootName = $childXml.DocumentElement.LocalName
            if ($childRootName -eq "urlset") {
              $sitemapUrls += @($childXml.SelectNodes("//*[local-name()='loc']") | ForEach-Object { $_.InnerText.Trim() } | Where-Object { $_ })
            } elseif ($childRootName -eq "sitemapindex") {
              $sitemapWarnings.Add("Nested sitemap index detected but not recursively expanded: $childUrl")
            } else {
              $sitemapWarnings.Add("Unrecognized child sitemap XML root '$childRootName': $childUrl")
            }
          } catch {
            $sitemapWarnings.Add("Child sitemap XML parse failed: $childUrl - $($_.Exception.Message)")
          }
        } else {
          $sitemapWarnings.Add("Child sitemap response body missing: $childUrl")
        }
        Start-Sleep -Seconds 2
      }
    } elseif ($rootName -eq "urlset") { $sitemapKind = "urlset" }
  } catch { $sitemapKind = "xml-parse-failed" }
}
$sitemapUrls = @($sitemapUrls | Where-Object { $_ -match '^https?://' })
$sitemapRawCount = $sitemapUrls.Count
$sitemapUrls = @(Get-UniqueUrls $sitemapUrls)
$sitemapDuplicateCount = $sitemapRawCount - $sitemapUrls.Count
$sitemapKeys = @($sitemapUrls | ForEach-Object { Get-UrlKey $_ })
$sitemapUrls | Set-Content (Join-Path $root "sitemap-urls.txt") -Encoding UTF8
$sitemapWarnings | Set-Content (Join-Path $root "sitemap-warnings.txt") -Encoding UTF8

# Audit all sitemap URLs (maximum 500), plus the required priority pages.
$targets = @(Get-UniqueUrls ($coreUrls + $sitemapUrls))
$targetLimit = 500
$truncated = $false
$omittedTargets = @()
if ($targets.Count -gt $targetLimit) {
  $omittedTargets = @($targets | Select-Object -Skip $targetLimit)
  $targets = @($targets | Select-Object -First $targetLimit)
  $truncated = $true
}
$omittedTargets | Set-Content (Join-Path $root "omitted-targets-over-500.txt") -Encoding UTF8

$summary = [System.Collections.Generic.List[object]]::new()
$linkRows = [System.Collections.Generic.List[object]]::new()
$index = 0

foreach ($url in $targets) {
  $index++
  $key = Get-UrlKey $url
  $safe = ([uri]$url).AbsolutePath.Trim("/") -replace '[^a-zA-Z0-9_-]','_'
  if ([string]::IsNullOrWhiteSpace($safe)) { $safe = "home" }
  $bodyPath = Join-Path $htmlDir ("{0:D3}-{1}.html" -f $index,$safe)
  $headerPath = Join-Path $headerDir ("{0:D3}-{1}.txt" -f $index,$safe)

  $result = Invoke-CurlCapture $url $bodyPath $headerPath
  $raw = if (Test-Path $bodyPath) { Get-Content -Raw -Encoding UTF8 $bodyPath } else { "" }
  $headerText = if (Test-Path $headerPath) { Get-Content -Raw $headerPath } else { "" }

  $canonicalTags = @([regex]::Matches($raw,'(?is)<link\b[^>]*>') | Where-Object {
    ((Get-Attr $_.Value "rel") -split '\s+') -contains "canonical"
  })
  $canonicals = @($canonicalTags | ForEach-Object { Get-Attr $_.Value "href" })
  $title = Clean-Text ([regex]::Match($raw,'(?is)<title\b[^>]*>(.*?)</title>').Groups[1].Value)

  $description = ""
  $pageRobotsMeta = ""
  foreach ($tag in [regex]::Matches($raw,'(?is)<meta\b[^>]*>')) {
    $name = (Get-Attr $tag.Value "name").ToLowerInvariant()
    if ($name -eq "description") { $description = Get-Attr $tag.Value "content" }
    if ($name -eq "robots") { $pageRobotsMeta = Get-Attr $tag.Value "content" }
  }

  $h1 = @([regex]::Matches($raw,'(?is)<h1\b[^>]*>(.*?)</h1>') | ForEach-Object { Clean-Text $_.Groups[1].Value })
  $images = @([regex]::Matches($raw,'(?is)<img\b[^>]*>'))
  $missingAlt = 0
  foreach ($img in $images) {
    $alt = Get-Attr $img.Value "alt"
    if ([string]::IsNullOrWhiteSpace($alt)) { $missingAlt++ }
  }
  $jsonLdTypes = [System.Collections.Generic.List[string]]::new()
  $singleQuote = [char]39
  $doubleQuote = [char]34
  $jsonLdPattern = '(?is)<script\b[^>]*type\s*=\s*(?:' + $singleQuote + 'application/ld\+json' + $singleQuote + '|' + $doubleQuote + 'application/ld\+json' + $doubleQuote + ')[^>]*>(.*?)</script>'
  foreach ($script in [regex]::Matches($raw,$jsonLdPattern)) {
    try {
      $json = $script.Groups[1].Value | ConvertFrom-Json
      if ($json.'@type') { $jsonLdTypes.Add(($json.'@type' -join '|')) }
      elseif ($json.'@graph') {
        foreach ($node in $json.'@graph') { if ($node.'@type') { $jsonLdTypes.Add(($node.'@type' -join '|')) } }
      } else { $jsonLdTypes.Add("JSON-LD_PRESENT_TYPE_UNRESOLVED") }
    } catch { $jsonLdTypes.Add("JSON-LD_PARSE_ERROR") }
  }

  $sameHostLinks = 0
  foreach ($anchor in [regex]::Matches($raw,'(?is)<a\b[^>]*>.*?</a>')) {
    $href = Get-Attr $anchor.Value "href"
    if ([string]::IsNullOrWhiteSpace($href) -or $href -match '^(?i)(#|mailto:|tel:|javascript:|data:)') { continue }
    try {
      $abs = if ($href -match '^https?://') { [uri]$href } else { [System.Uri]::new([uri]$url,$href) }
      if ($abs.Host -ieq "rajtm.ir" -or $abs.Host -ieq "www.rajtm.ir") {
        $sameHostLinks++
        $linkRows.Add([pscustomobject]@{
          SourceURL=$url; LinkText=(Clean-Text $anchor.Value); Href=$href; AbsoluteURL=$abs.AbsoluteUri
          Rel=(Get-Attr $anchor.Value "rel"); Target=(Get-Attr $anchor.Value "target")
        })
      }
    } catch {}
  }

  $xRobots = @([regex]::Matches($headerText,'(?im)^X-Robots-Tag:\s*(.+)$') | ForEach-Object { $_.Groups[1].Value.Trim() } | Select-Object -Last 1) -join "; "
  $http = [regex]::Match($result.Output,'http_code=(\d+)').Groups[1].Value
  $final = [regex]::Match($result.Output,'effective_url=(.+)').Groups[1].Value
  $redirects = [regex]::Match($result.Output,'redirects=(\d+)').Groups[1].Value

  $priorityKeys = @($coreUrls | ForEach-Object { Get-UrlKey $_ })
  if ($key -in $priorityKeys) { $group = "priority-core" } else { $group = "sitemap-discovered" }
  $summary.Add([pscustomobject]@{
    Group=$group; URL=$url; CurlExit=$result.Exit; HttpCode=$http; FinalURL=$final; Redirects=$redirects
    Title=$title; Description=$description; CanonicalCount=$canonicals.Count; Canonical=($canonicals -join " || ")
    MetaRobots=$pageRobotsMeta; XRobotsTag=$xRobots; H1Count=$h1.Count; H1Text=($h1 -join " || ")
    ImageCount=$images.Count; ImagesMissingAlt=$missingAlt; JsonLdTypes=($jsonLdTypes -join " || ")
    SameHostAnchorCount=$sameHostLinks; InSitemap=($sitemapKeys -contains $key)
    CurlOutput=($result.Output -replace '\s+',' ')
  })

  Write-Host "[$index/$($targets.Count)] HTTP=$http H1=$($h1.Count) $url"
  Start-Sleep -Seconds 2
}

$summary | Export-Csv (Join-Path $root "page-audit.csv") -NoTypeInformation -Encoding UTF8
$linkRows | Export-Csv (Join-Path $root "same-host-links.csv") -NoTypeInformation -Encoding UTF8

$coverage = foreach ($u in $coreUrls) {
  [pscustomobject]@{ PriorityURL=$u; InSitemap=($sitemapKeys -contains (Get-UrlKey $u)) }
}
$coverage | Export-Csv (Join-Path $root "priority-sitemap-coverage.csv") -NoTypeInformation -Encoding UTF8

$report = @(
  "Task 15 priority pages and sitemap/robots audit"
  "Timestamp: $(Get-Date -Format o)"
  "Sitemap kind: $sitemapKind"
  "Sitemap HTTP status: $([regex]::Match($sitemapMeta.Output,'http_code=(\d+)').Groups[1].Value)"
  "robots.txt HTTP status: $([regex]::Match($robotsResult.Output,'http_code=(\d+)').Groups[1].Value)"
  "Sitemap URL count (unique): $($sitemapUrls.Count)"
  "Sitemap duplicate loc count: $sitemapDuplicateCount"
  "Sitemap warnings: $($sitemapWarnings.Count) (see sitemap-warnings.txt)"
  "Target count audited: $($targets.Count)"
  "Target list truncated at 500: $truncated"
  "Targets omitted by 500-target safety limit: $($omittedTargets.Count)"
  "robots.txt curl exit: $($robotsResult.Exit)"
  "sitemap.xml curl exit: $($sitemapMeta.Exit)"
  "robots directives saved: robots-directives.txt"
  "Page results: page-audit.csv"
  "Same-host links: same-host-links.csv"
  "Priority sitemap coverage: priority-sitemap-coverage.csv"
  "Explicit priority targets include Q-001/Q-002/Q-003 and six Work case studies; each is audited even if absent from sitemap."
  "All captured HTML and response headers are stored in html/ and headers/."
  "Limitations: regex-based raw-HTML parsing only; this does not replace rendered-DOM, mobile visual, Core Web Vitals, Google indexation, or Search Console checks."
  "Sitemap index handling: root index plus one child level; nested child indexes are detected and explicitly recorded in sitemap-warnings.txt, not misclassified as page URLs."
  "No website files or settings were modified."
)
$report | Set-Content (Join-Path $root "README.txt") -Encoding UTF8
Write-Host ""
Write-Host "Audit complete. Evidence directory: $root"
Write-Host "Read-only: no website files or settings were modified."