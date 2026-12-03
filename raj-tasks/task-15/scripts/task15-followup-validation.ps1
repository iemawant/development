# Task 15 follow-up validation — read-only
# Run from Windows PowerShell. No site files are modified.
$ErrorActionPreference = "Stop"
$root = Join-Path $env:USERPROFILE "Desktop\Task15-Followup-$(Get-Date -Format 'yyyyMMdd-HHmmss')"
New-Item -ItemType Directory -Force -Path $root | Out-Null
$urls = @(
"https://rajtm.ir/demos/cherie/","https://rajtm.ir/demos/classic/","https://rajtm.ir/demos/khaneh-gard/","https://rajtm.ir/demos/mahrokh/",
"https://rajtm.ir/demos/dig-e-aval/","https://rajtm.ir/demos/dig-e-aval/menu.html","https://rajtm.ir/demos/khanehno/","https://rajtm.ir/demos/watch-gallary/",
"https://rajtm.ir/blog/hazine-tarahi-site.html","https://rajtm.ir/blog/menu-online-ya-site-cafe.html","https://rajtm.ir/blog/sabt-kasbokar-google-map-neshan-balad.html","https://rajtm.ir/demos/ivan/",
"https://rajtm.ir/demos/lumea/about.html","https://rajtm.ir/demos/lumea/contact.html","https://rajtm.ir/demos/lumea/products.html",
"https://rajtm.ir/demos/tala-javaher/about.html","https://rajtm.ir/demos/tala-javaher/contact.html","https://rajtm.ir/demos/tala-javaher/gems.html","https://rajtm.ir/demos/tala-javaher/shop.html",
"https://rajtm.ir/","https://rajtm.ir/services.html","https://rajtm.ir/work.html","https://rajtm.ir/blog.html",
"https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html","https://rajtm.ir/blog/logo-visual-identity-branding-difference.html",
"https://rajtm.ir/demos/chaapkhoneh/","https://rajtm.ir/demos/raj-industrial/en/insights/structuring-technical-product-catalogues-b2b/"
) | Select-Object -Unique
$results = [System.Collections.Generic.List[object]]::new()
$i=0
foreach($url in $urls){
  $i++
  $name=([uri]$url).AbsolutePath.Trim("/") -replace '[^a-zA-Z0-9_-]','_'
  if([string]::IsNullOrWhiteSpace($name)){$name="home"}
  $body=Join-Path $root "$name.html"; $headers=Join-Path $root "$name-headers.txt"
  $meta=& curl.exe -sS -L --max-redirs 10 --connect-timeout 10 --max-time 30 -D $headers -o $body -w "http_code=%{http_code}\neffective_url=%{url_effective}\nredirects=%{num_redirects}\nremote_ip=%{remote_ip}\ntime_total=%{time_total}\nsize_download=%{size_download}\nssl_verify_result=%{ssl_verify_result}\n" $url 2>&1
  $curlExit=$LASTEXITCODE; $joined=$meta -join [Environment]::NewLine
  $raw=""; if(Test-Path $body){$raw=Get-Content -Raw -Encoding UTF8 $body}
  $canonical=[regex]::Match($raw,'(?is)<link\b(?=[^>]*\brel\s*=\s*["'']canonical["''])[^>]*\bhref\s*=\s*["'']([^"'']+)["''][^>]*>').Groups[1].Value
  $h1=@([regex]::Matches($raw,'(?is)<h1\b[^>]*>(.*?)</h1>') | ForEach-Object {([regex]::Replace($_.Groups[1].Value,'<[^>]+>',' ') -replace '\s+',' ').Trim()})
  $title=[regex]::Match($raw,'(?is)<title[^>]*>(.*?)</title>').Groups[1].Value
  $description=[regex]::Match($raw,'(?is)<meta\b(?=[^>]*\bname\s*=\s*["'']description["''])[^>]*\bcontent\s*=\s*["'']([^"'']*)["''][^>]*>').Groups[1].Value
  $robotsMeta=[regex]::Match($raw,'(?is)<meta\b(?=[^>]*\bname\s*=\s*["'']robots["''])[^>]*\bcontent\s*=\s*["'']([^"'']*)["''][^>]*>').Groups[1].Value
  $links=@([regex]::Matches($raw,'(?is)<a\b[^>]*\bhref\s*=\s*["'']([^"'']+)["'']') | ForEach-Object {$_.Groups[1].Value} | Where-Object {$_ -match '^(/|https?://(www\.)?rajtm\.ir/)'})
  $headerText=if(Test-Path $headers){Get-Content -Raw $headers}else{""}
  $xRobots=@([regex]::Matches($headerText,'(?im)^X-Robots-Tag:\s*(.+)$') | ForEach-Object {$_.Groups[1].Value.Trim()} | Select-Object -Last 1) -join "; "
  $results.Add([pscustomobject]@{
    URL=$url; CurlExit=$curlExit
    HttpCode=([regex]::Match($joined,'http_code=(\d+)').Groups[1].Value)
    FinalURL=([regex]::Match($joined,'effective_url=(.+)').Groups[1].Value)
    Redirects=([regex]::Match($joined,'redirects=(\d+)').Groups[1].Value)
    Canonical=$canonical; H1Count=$h1.Count; H1Text=($h1 -join " || ")
    Title=([regex]::Replace($title,'<[^>]+>',' ') -replace '\s+',' ').Trim()
    MetaDescription=$description; MetaRobots=$robotsMeta; XRobotsTag=$xRobots
    InternalLinkCount=$links.Count; BodyBytes=$(if(Test-Path $body){(Get-Item $body).Length}else{0})
    CurlOutput=($joined -replace '\s+',' ')
  })
  Write-Host "[$i/$($urls.Count)] $url"
  Start-Sleep -Seconds 2
}
$results | Export-Csv (Join-Path $root "summary.csv") -NoTypeInformation -Encoding UTF8
$results | Format-Table URL,HttpCode,Redirects,Canonical,H1Count,MetaRobots,XRobotsTag -AutoSize
Write-Host "Evidence directory: $root"
Write-Host "Read-only: no website files or settings were modified."
