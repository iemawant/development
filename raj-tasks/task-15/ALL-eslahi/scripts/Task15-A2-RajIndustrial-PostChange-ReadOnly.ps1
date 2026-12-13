# ============================================================
# TASK 15 / ACTIVITY A2
# Raj Industrial - post-change read-only verification
# Windows PowerShell 5.1 compatible
# Requests only approved rajtm.ir/demos/ URLs from RI7-044..RI7-116
# No redirects are followed; no production writes are performed.
# ============================================================

param(
    [string]$OutputRoot = "$env:USERPROFILE\Desktop"
)

$ErrorActionPreference = "Stop"
$AllowedHost = "rajtm.ir"
$AllowedPath = "/demos/raj-industrial/"
$ExpectedCanonical = "https://rajtm.ir/demos/raj-industrial/"

$SourceUrls = @(
    'https://rajtm.ir/demos/raj-industrial/',
    'https://rajtm.ir/demos/raj-industrial/about/',
    'https://rajtm.ir/demos/raj-industrial/approach/',
    'https://rajtm.ir/demos/raj-industrial/assessment/',
    'https://rajtm.ir/demos/raj-industrial/catalogue-blueprint/',
    'https://rajtm.ir/demos/raj-industrial/contact/',
    'https://rajtm.ir/demos/raj-industrial/en/',
    'https://rajtm.ir/demos/raj-industrial/en/about/',
    'https://rajtm.ir/demos/raj-industrial/en/approach/',
    'https://rajtm.ir/demos/raj-industrial/en/assessment/',
    'https://rajtm.ir/demos/raj-industrial/en/catalogue-blueprint/',
    'https://rajtm.ir/demos/raj-industrial/en/contact/',
    'https://rajtm.ir/demos/raj-industrial/en/industries/',
    'https://rajtm.ir/demos/raj-industrial/en/industries/brick-and-block/',
    'https://rajtm.ir/demos/raj-industrial/en/industries/cement-and-clinker/',
    'https://rajtm.ir/demos/raj-industrial/en/industries/ceramics-and-tiles/',
    'https://rajtm.ir/demos/raj-industrial/en/industries/construction-materials/',
    'https://rajtm.ir/demos/raj-industrial/en/industries/industrial-machinery/',
    'https://rajtm.ir/demos/raj-industrial/en/industries/refractory-and-process/',
    'https://rajtm.ir/demos/raj-industrial/en/industries/steel-and-mining/',
    'https://rajtm.ir/demos/raj-industrial/en/insights/',
    'https://rajtm.ir/demos/raj-industrial/en/insights/building-industrial-srm-supplier-registry/',
    'https://rajtm.ir/demos/raj-industrial/en/insights/crm-vs-erp-manufacturing-system-boundaries/',
    'https://rajtm.ir/demos/raj-industrial/en/insights/designing-rfq-workflows-volatile-pricing/',
    'https://rajtm.ir/demos/raj-industrial/en/insights/digitalizing-dealer-networks-heavy-construction-materials/',
    'https://rajtm.ir/demos/raj-industrial/en/insights/phased-digitalization-iranian-factories/',
    'https://rajtm.ir/demos/raj-industrial/en/insights/practical-factory-mis-dashboards-kpis/',
    'https://rajtm.ir/demos/raj-industrial/en/insights/technical-seo-geo-aeo-industrial-manufacturers/',
    'https://rajtm.ir/demos/raj-industrial/en/services/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/b2b-lead-generation/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/business-intelligence/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/crm-industrial-sales/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/digital-documentation/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/digital-product-catalogues/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/hrms-workforce-management/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/industrial-seo-geo-aeo/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/industrial-website-development/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/mis-management-dashboards/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/rfq-quotation-management/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/srm-supplier-management/',
    'https://rajtm.ir/demos/raj-industrial/en/solutions/system-integration/',
    'https://rajtm.ir/demos/raj-industrial/industries/',
    'https://rajtm.ir/demos/raj-industrial/industries/brick-and-block/',
    'https://rajtm.ir/demos/raj-industrial/industries/cement-and-clinker/',
    'https://rajtm.ir/demos/raj-industrial/industries/ceramics-and-tiles/',
    'https://rajtm.ir/demos/raj-industrial/industries/construction-materials/',
    'https://rajtm.ir/demos/raj-industrial/industries/industrial-machinery/',
    'https://rajtm.ir/demos/raj-industrial/industries/refractory-and-process/',
    'https://rajtm.ir/demos/raj-industrial/industries/steel-and-mining/',
    'https://rajtm.ir/demos/raj-industrial/insights/',
    'https://rajtm.ir/demos/raj-industrial/insights/building-industrial-srm-supplier-registry/',
    'https://rajtm.ir/demos/raj-industrial/insights/crm-vs-erp-manufacturing-system-boundaries/',
    'https://rajtm.ir/demos/raj-industrial/insights/designing-rfq-workflows-volatile-pricing/',
    'https://rajtm.ir/demos/raj-industrial/insights/digitalizing-dealer-networks-heavy-construction-materials/',
    'https://rajtm.ir/demos/raj-industrial/insights/phased-digitalization-iranian-factories/',
    'https://rajtm.ir/demos/raj-industrial/insights/practical-factory-mis-dashboards-kpis/',
    'https://rajtm.ir/demos/raj-industrial/insights/structuring-technical-product-catalogues-b2b/',
    'https://rajtm.ir/demos/raj-industrial/insights/technical-seo-geo-aeo-industrial-manufacturers/',
    'https://rajtm.ir/demos/raj-industrial/services/',
    'https://rajtm.ir/demos/raj-industrial/solutions/',
    'https://rajtm.ir/demos/raj-industrial/solutions/b2b-lead-generation/',
    'https://rajtm.ir/demos/raj-industrial/solutions/business-intelligence/',
    'https://rajtm.ir/demos/raj-industrial/solutions/crm-industrial-sales/',
    'https://rajtm.ir/demos/raj-industrial/solutions/digital-documentation/',
    'https://rajtm.ir/demos/raj-industrial/solutions/digital-product-catalogues/',
    'https://rajtm.ir/demos/raj-industrial/solutions/hrms-workforce-management/',
    'https://rajtm.ir/demos/raj-industrial/solutions/industrial-seo-geo-aeo/',
    'https://rajtm.ir/demos/raj-industrial/solutions/industrial-website-development/',
    'https://rajtm.ir/demos/raj-industrial/solutions/mis-management-dashboards/',
    'https://rajtm.ir/demos/raj-industrial/solutions/rfq-quotation-management/',
    'https://rajtm.ir/demos/raj-industrial/solutions/srm-supplier-management/',
    'https://rajtm.ir/demos/raj-industrial/solutions/system-integration/'
)

if ($SourceUrls.Count -ne 73) {
    throw "STOP: Expected exactly 73 source URLs; found $($SourceUrls.Count)."
}

$uniqueUrls = @($SourceUrls | Sort-Object -Unique)
if ($uniqueUrls.Count -ne 73) {
    throw "STOP: Source URL list contains duplicates."
}

foreach ($url in $SourceUrls) {
    $uri = [Uri]$url
    if ($uri.Scheme -ne "https" -or $uri.Host -ne $AllowedHost -or -not $uri.AbsolutePath.StartsWith($AllowedPath, [StringComparison]::OrdinalIgnoreCase)) {
        throw "STOP: Out-of-scope URL detected: $url"
    }
}

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$OutputDir = Join-Path $OutputRoot ("Task15-A2-RajIndustrial-PostChange-" + $stamp)
$HtmlDir = Join-Path $OutputDir "html"
New-Item -ItemType Directory -Path $HtmlDir -Force | Out-Null

$results = New-Object System.Collections.Generic.List[object]
$index = 0

foreach ($url in $SourceUrls) {
    $index++
    Write-Host ("[{0}/73] {1}" -f $index, $url)

    $status = "TRANSPORT_ERROR"
    $response = $null
    $finalUrl = ""
    $location = ""
    $canonicalValues = @()
    $canonicalCount = 0
    $oldHostCount = 0
    $expectedCanonicalMatch = $false
    $decodedHtmlUtf8Sha256 = ""
    $errorText = ""
    $html = ""

    try {
        $request = [System.Net.HttpWebRequest]::Create($url)
        $request.Method = "GET"
        $request.AllowAutoRedirect = $false
        $request.Timeout = 30000
        $request.ReadWriteTimeout = 30000
        $request.UserAgent = "Task15-A2-ReadOnly-PostChange-Verification/1.0"

        try {
            $response = [System.Net.HttpWebResponse]$request.GetResponse()
        }
        catch [System.Net.WebException] {
            if ($null -ne $_.Exception.Response) {
                $response = [System.Net.HttpWebResponse]$_.Exception.Response
            }
            else {
                throw
            }
        }

        try {
            $status = [int]$response.StatusCode
            $finalUrl = $response.ResponseUri.AbsoluteUri
            $location = [string]$response.Headers["Location"]

            $encoding = [Text.Encoding]::UTF8
            if ($response.CharacterSet) {
                try { $encoding = [Text.Encoding]::GetEncoding($response.CharacterSet) } catch {}
            }

            $reader = New-Object System.IO.StreamReader($response.GetResponseStream(), $encoding)
            try { $html = $reader.ReadToEnd() } finally { $reader.Dispose() }
        }
        finally {
            if ($null -ne $response) { $response.Dispose() }
        }

        $tagMatches = [regex]::Matches($html, '<link\b[^>]*>', [Text.RegularExpressions.RegexOptions]::IgnoreCase)
        foreach ($tag in $tagMatches) {
            $relMatch = [regex]::Match($tag.Value, '\brel\s*=\s*["'']([^"'']*)["'']', [Text.RegularExpressions.RegexOptions]::IgnoreCase)
            if ($relMatch.Success -and (($relMatch.Groups[1].Value -split '\s+') -contains "canonical")) {
                $hrefMatch = [regex]::Match($tag.Value, '\bhref\s*=\s*["'']([^"'']*)["'']', [Text.RegularExpressions.RegexOptions]::IgnoreCase)
                if ($hrefMatch.Success) {
                    $canonicalValues += [System.Net.WebUtility]::HtmlDecode($hrefMatch.Groups[1].Value.Trim())
                }
                else {
                    $canonicalValues += "MISSING_HREF"
                }
            }
        }

        $canonicalCount = $canonicalValues.Count
        $oldHostCount = [regex]::Matches($html, 'rajindustrial\.ir', [Text.RegularExpressions.RegexOptions]::IgnoreCase).Count
        $expectedCanonicalMatch = ($canonicalCount -eq 1 -and $canonicalValues[0] -ceq $ExpectedCanonical)

        $bytes = [Text.Encoding]::UTF8.GetBytes($html)
        $sha = [Security.Cryptography.SHA256]::Create()
        try {
            $hashBytes = $sha.ComputeHash($bytes)
            $decodedHtmlUtf8Sha256 = ([BitConverter]::ToString($hashBytes)).Replace("-", "").ToLowerInvariant()
        }
        finally { $sha.Dispose() }

        $fileName = "{0:D3}.html" -f $index
        [IO.File]::WriteAllText((Join-Path $HtmlDir $fileName), $html, (New-Object -TypeName System.Text.UTF8Encoding -ArgumentList $false))
    }
    catch {
        $errorText = $_.Exception.Message
    }

    $results.Add([pscustomobject]@{
        index = $index
        source_url = $url
        http_status = $status
        final_url = $finalUrl
        redirect_location = $location
        canonical_count = $canonicalCount
        canonical_values = ($canonicalValues -join " || ")
        expected_home_canonical_match = $expectedCanonicalMatch
        old_rajindustrial_host_occurrences = $oldHostCount
        decoded_html_utf8_sha256 = $decodedHtmlUtf8Sha256
        error = $errorText
    })
}

$csvPath = Join-Path $OutputDir "A2-RAJ-INDUSTRIAL-POSTCHANGE-RESULTS.csv"
$results | Export-Csv -LiteralPath $csvPath -NoTypeInformation -Encoding UTF8

$http200 = @($results | Where-Object { $_.http_status -eq 200 }).Count
$redirects = @($results | Where-Object { $_.http_status -is [int] -and $_.http_status -ge 300 -and $_.http_status -lt 400 }).Count
$httpErrors = @($results | Where-Object { $_.http_status -is [int] -and $_.http_status -ge 400 -and $_.http_status -lt 600 }).Count
$transportErrors = @($results | Where-Object { $_.http_status -eq "TRANSPORT_ERROR" }).Count
$canonicalPass = @($results | Where-Object { $_.expected_home_canonical_match -eq $true }).Count
$oldHostClean = @($results | Where-Object { $_.old_rajindustrial_host_occurrences -eq 0 -and $_.http_status -ne "TRANSPORT_ERROR" }).Count

$allPass = ($results.Count -eq 73 -and $http200 -eq 73 -and $redirects -eq 0 -and $httpErrors -eq 0 -and $transportErrors -eq 0 -and $canonicalPass -eq 73 -and $oldHostClean -eq 73)

$summary = @(
    "TASK 15 / A2 - RAJ INDUSTRIAL POST-CHANGE READ-ONLY VERIFICATION"
    "Timestamp: $(Get-Date -Format o)"
    "Approved scope: https://rajtm.ir/demos/raj-industrial/ only"
    "URLs requested: $($results.Count)"
    "HTTP 200: $http200"
    "3xx (not followed): $redirects"
    "4xx/5xx: $httpErrors"
    "Transport errors: $transportErrors"
    "Exactly one expected homepage canonical: $canonicalPass / 73"
    "Responses with zero rajindustrial.ir occurrences: $oldHostClean / 73"
    "OVERALL: $(if ($allPass) { 'PASS' } else { 'FAIL / REVIEW REQUIRED' })"
    "Raw HTML directory: $HtmlDir"
    "Results CSV: $csvPath"
)
$summaryPath = Join-Path $OutputDir "SUMMARY.txt"
$summary | Set-Content -LiteralPath $summaryPath -Encoding UTF8
$summary | ForEach-Object { Write-Host $_ }

$zipPath = "$OutputDir.zip"
if (Test-Path -LiteralPath $zipPath) { Remove-Item -LiteralPath $zipPath -Force }
Compress-Archive -Path $OutputDir -DestinationPath $zipPath -Force

Write-Host ""
Write-Host "OUTPUT_DIR=$OutputDir"
Write-Host "RESULTS_CSV=$csvPath"
Write-Host "SUMMARY=$summaryPath"
Write-Host "ZIP=$zipPath"
