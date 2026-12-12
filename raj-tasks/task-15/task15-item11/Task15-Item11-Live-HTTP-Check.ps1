[CmdletBinding()]
param(
    [int]$TimeoutSeconds = 25,
    [int]$MaxRedirects = 10
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

# Item 11: read-only live HTTP preflight.
# This script sends GET requests only. It does not modify website files or settings.
# Redirects are inspected manually (automatic redirect following is disabled).

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Targets = @(
    [pscustomobject]@{ Id = 'D01'; Name = 'Raika case study'; Url = 'https://rajtm.ir/case-studies/raika.html' }
    [pscustomobject]@{ Id = 'D02'; Name = 'Hamisa case study'; Url = 'https://rajtm.ir/case-studies/hamisa.html' }
    [pscustomobject]@{ Id = 'D03'; Name = 'Rafting Parsi case study'; Url = 'https://rajtm.ir/case-studies/rafting-parsi.html' }
    [pscustomobject]@{ Id = 'D04'; Name = 'Business development transformation'; Url = 'https://rajtm.ir/blog/business-development-transformation-signs.html' }
    [pscustomobject]@{ Id = 'D05'; Name = 'Business growth barriers'; Url = 'https://rajtm.ir/blog/business-growth-barriers.html' }
    [pscustomobject]@{ Id = 'D06'; Name = 'Smaller competitors'; Url = 'https://rajtm.ir/blog/why-smaller-competitors-get-more-customers.html' }
    [pscustomobject]@{ Id = 'D07'; Name = 'Services'; Url = 'https://rajtm.ir/services.html' }
    [pscustomobject]@{ Id = 'D08'; Name = 'Packages'; Url = 'https://rajtm.ir/packages.html' }
    [pscustomobject]@{ Id = 'D09'; Name = 'Business website type guide'; Url = 'https://rajtm.ir/blog/business-website-type-guide.html' }
    [pscustomobject]@{ Id = 'D10'; Name = 'Cafe restaurant'; Url = 'https://rajtm.ir/cafe-restaurant.html' }
    [pscustomobject]@{ Id = 'D11'; Name = 'Website design cost'; Url = 'https://rajtm.ir/blog/hazine-tarahi-site.html' }
    [pscustomobject]@{ Id = 'D12'; Name = 'Customer acquisition and conversion guide'; Url = 'https://rajtm.ir/blog/website-customer-acquisition-conversion-guide.html' }
)

function Get-CanonicalUrl {
    param([string]$Html, [string]$BaseUrl)

    $linkTags = [regex]::Matches($Html, '(?is)<link\b[^>]*>')
    foreach ($tag in $linkTags) {
        $relMatch = [regex]::Match($tag.Value, '(?is)\brel\s*=\s*["'']([^"'']*)["'']')
        if (-not $relMatch.Success -or $relMatch.Groups[1].Value -notmatch '(?i)(^|\s)canonical(\s|$)') {
            continue
        }

        $hrefMatch = [regex]::Match($tag.Value, '(?is)\bhref\s*=\s*["'']([^"'']+)["'']')
        if ($hrefMatch.Success) {
            try {
                return ([Uri]::new([Uri]$BaseUrl, $hrefMatch.Groups[1].Value)).AbsoluteUri
            }
            catch {
                return $hrefMatch.Groups[1].Value
            }
        }
    }
    return ''
}

function Invoke-ReadOnlyGet {
    param(
        [string]$StartUrl,
        [int]$Timeout,
        [int]$RedirectLimit
    )

    $currentUrl = $StartUrl
    $redirects = New-Object System.Collections.Generic.List[string]
    $lastStatus = 0
    $content = ''
    $contentType = ''
    $errorText = ''

    for ($hop = 0; $hop -le $RedirectLimit; $hop++) {
        $response = $null
        try {
            $request = [System.Net.HttpWebRequest]::Create($currentUrl)
            $request.Method = 'GET'
            $request.AllowAutoRedirect = $false
            $request.Timeout = $Timeout * 1000
            $request.ReadWriteTimeout = $Timeout * 1000
            $request.UserAgent = 'RAJ-Task15-Item11-ReadOnly-HTTP-Check/1.0'
            $request.Accept = 'text/html,application/xhtml+xml,*/*'
            $request.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate

            try {
                $response = $request.GetResponse()
            }
            catch [System.Net.WebException] {
                if ($_.Exception.Response) {
                    $response = [System.Net.HttpWebResponse]$_.Exception.Response
                }
                else {
                    throw
                }
            }

            $lastStatus = [int]$response.StatusCode
            $contentType = [string]$response.ContentType

            if ($lastStatus -ge 300 -and $lastStatus -lt 400) {
                $location = $response.Headers['Location']
                $response.Close()
                $response = $null

                if ([string]::IsNullOrWhiteSpace($location)) {
                    $errorText = 'Redirect response without Location header'
                    break
                }
                if ($hop -eq $RedirectLimit) {
                    $errorText = "Redirect limit exceeded ($RedirectLimit)"
                    break
                }

                $nextUrl = ([Uri]::new([Uri]$currentUrl, $location)).AbsoluteUri
                $redirects.Add("$lastStatus -> $nextUrl")
                $currentUrl = $nextUrl
                continue
            }

            if ($lastStatus -ge 200 -and $lastStatus -lt 300) {
                $stream = $response.GetResponseStream()
                if ($stream) {
                    $reader = New-Object System.IO.StreamReader($stream)
                    try { $content = $reader.ReadToEnd() }
                    finally { $reader.Dispose() }
                }
            }
            break
        }
        catch {
            $errorText = $_.Exception.Message
            break
        }
        finally {
            if ($response) { $response.Close() }
        }
    }

    $canonical = ''
    if ($content -and $contentType -match '(?i)(text/html|application/xhtml\+xml)') {
        $canonical = Get-CanonicalUrl -Html $content -BaseUrl $currentUrl
    }

    [pscustomobject]@{
        StartUrl       = $StartUrl
        FinalUrl       = $currentUrl
        HttpStatus     = $lastStatus
        RedirectCount  = $redirects.Count
        RedirectChain  = ($redirects -join ' | ')
        Canonical      = $canonical
        Error          = $errorText
    }
}

Write-Host ''
Write-Host 'RAJ - Task 15 / Item 11 / Live HTTP destination preflight' -ForegroundColor Cyan
Write-Host 'Mode: READ ONLY (GET requests only; no website changes)' -ForegroundColor Green
Write-Host "Targets: $($Targets.Count)"
Write-Host ''

$results = New-Object System.Collections.Generic.List[object]
$counter = 0

foreach ($target in $Targets) {
    $counter++
    Write-Progress -Activity 'Checking live destination URLs' -Status "$counter / $($Targets.Count): $($target.Name)" -PercentComplete (($counter / $Targets.Count) * 100)
    Write-Host "[$($target.Id)] $($target.Name) ..." -NoNewline

    $check = Invoke-ReadOnlyGet -StartUrl $target.Url -Timeout $TimeoutSeconds -RedirectLimit $MaxRedirects
    $canonicalMatch = if ($check.Canonical) { $check.Canonical.TrimEnd('/') -eq $target.Url.TrimEnd('/') } else { $false }
    $pass = ($check.HttpStatus -eq 200) -and ($check.RedirectCount -eq 0) -and $canonicalMatch -and (-not $check.Error)

    $results.Add([pscustomobject]@{
        Id             = $target.Id
        Name           = $target.Name
        RequestedUrl   = $target.Url
        FinalUrl       = $check.FinalUrl
        HttpStatus     = $check.HttpStatus
        RedirectCount  = $check.RedirectCount
        RedirectChain  = $check.RedirectChain
        Canonical      = $check.Canonical
        CanonicalMatch = $canonicalMatch
        Result         = if ($pass) { 'PASS' } else { 'FAIL' }
        Error          = $check.Error
    })

    if ($pass) {
        Write-Host " PASS (HTTP 200, no redirect, canonical match)" -ForegroundColor Green
    }
    else {
        Write-Host " FAIL (HTTP $($check.HttpStatus), redirects: $($check.RedirectCount))" -ForegroundColor Red
        if ($check.Error) { Write-Host "    Error: $($check.Error)" -ForegroundColor Yellow }
        if ($check.Canonical) { Write-Host "    Canonical: $($check.Canonical)" -ForegroundColor Yellow }
    }
}

Write-Progress -Activity 'Checking live destination URLs' -Completed

$passed = @($results | Where-Object { $_.Result -eq 'PASS' }).Count
$failed = $results.Count - $passed
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$scriptDirectory = Split-Path -Parent $MyInvocation.MyCommand.Path
$csvPath = Join-Path $scriptDirectory "Task15-Item11-Live-HTTP-Results-$stamp.csv"
$txtPath = Join-Path $scriptDirectory "Task15-Item11-Live-HTTP-Summary-$stamp.txt"

$results | Export-Csv -Path $csvPath -NoTypeInformation -Encoding UTF8

$summary = @(
    'RAJ Task 15 - Item 11 - Live HTTP destination preflight'
    "Run time: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss zzz')"
    'Mode: Read-only GET requests; no Production changes performed.'
    "Total destinations: $($results.Count)"
    "PASS: $passed"
    "FAIL: $failed"
    ''
    ($results | Format-Table Id, HttpStatus, RedirectCount, CanonicalMatch, Result, RequestedUrl -AutoSize | Out-String)
    "CSV: $csvPath"
)
$summary | Set-Content -Path $txtPath -Encoding UTF8

Write-Host ''
Write-Host "SUMMARY: $passed PASS / $failed FAIL / $($results.Count) total" -ForegroundColor Cyan
Write-Host "CSV report: $csvPath"
Write-Host "Text summary: $txtPath"
Write-Host ''

if ($failed -gt 0) {
    Write-Host 'One or more destinations did not meet the strict acceptance checks.' -ForegroundColor Yellow
    exit 1
}

Write-Host 'All 12 destinations passed the strict HTTP preflight.' -ForegroundColor Green
exit 0
