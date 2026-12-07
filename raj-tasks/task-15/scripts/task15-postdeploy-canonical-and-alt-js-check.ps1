$ErrorActionPreference = "Stop"

$OutDir = Join-Path ([Environment]::GetFolderPath("Desktop")) ("Task15-PostDeploy-Check-" + (Get-Date -Format "yyyyMMdd-HHmmss"))
New-Item -ItemType Directory -Path $OutDir -Force | Out-Null

$Targets = @(
    @{ Name = "services"; Url = "https://rajtm.ir/services.html"; Expected = "https://rajtm.ir/services.html" },
    @{ Name = "cafe-restaurant"; Url = "https://rajtm.ir/cafe-restaurant.html"; Expected = "https://rajtm.ir/cafe-restaurant.html" },
    @{ Name = "packages"; Url = "https://rajtm.ir/packages.html"; Expected = "https://rajtm.ir/packages.html" },
    @{ Name = "contact"; Url = "https://rajtm.ir/contact.html"; Expected = "https://rajtm.ir/contact.html" },
    @{ Name = "mafia"; Url = "https://rajtm.ir/demos/mafia/"; Expected = "https://rajtm.ir/demos/mafia/" }
)

$Report = New-Object System.Collections.Generic.List[string]
$Report.Add("Task 15 - post-deployment canonical verification")
$Report.Add("Timestamp: " + (Get-Date -Format "yyyy-MM-dd HH:mm:ss"))
$Report.Add("Mode: read-only")
$Report.Add("")

foreach ($Target in $Targets) {
    $BodyPath = Join-Path $OutDir ($Target.Name + ".html")
    $CurlOutput = & curl.exe -sS -L --max-time 30 -o $BodyPath -w "%{http_code}|%{url_effective}|%{num_redirects}" $Target.Url 2>&1
    $CurlExit = $LASTEXITCODE
    $Meta = [string]($CurlOutput -join "")
    $Parts = $Meta -split "\|"

    $HttpCode = ""
    $FinalUrl = ""
    $Redirects = ""
    if ($Parts.Count -ge 3) {
        $HttpCode = $Parts[0]
        $FinalUrl = $Parts[1]
        $Redirects = $Parts[2]
    }

    $CanonicalCount = 0
    $CanonicalValues = @()
    if (Test-Path $BodyPath) {
        $Html = Get-Content -LiteralPath $BodyPath -Raw
        $Tags = [regex]::Matches($Html, '(?is)<link\b(?=[^>]*\brel\s*=\s*["'']canonical["''])[^>]*>')
        $CanonicalCount = $Tags.Count

        foreach ($Tag in $Tags) {
            $Href = [regex]::Match($Tag.Value, '(?is)\bhref\s*=\s*["'']([^"'']+)["'']')
            if ($Href.Success) {
                $CanonicalValues += $Href.Groups[1].Value
            }
        }
    }

    $ValueMatch = ($CanonicalCount -eq 1 -and $CanonicalValues.Count -eq 1 -and $CanonicalValues[0] -eq $Target.Expected)
    $HttpPass = ($CurlExit -eq 0 -and $HttpCode -eq "200")
    $RedirectPass = ($Redirects -eq "0" -and $FinalUrl -eq $Target.Url)
    $Pass = ($HttpPass -and $RedirectPass -and $ValueMatch)

    $Report.Add("URL: " + $Target.Url)
    $Report.Add("CurlExit: " + $CurlExit)
    $Report.Add("HTTP: " + $HttpCode)
    $Report.Add("FinalURL: " + $FinalUrl)
    $Report.Add("Redirects: " + $Redirects)
    $Report.Add("CanonicalCount: " + $CanonicalCount)
    $Report.Add("CanonicalValues: " + ($CanonicalValues -join "; "))
    $Report.Add("ExpectedCanonical: " + $Target.Expected)
    $Report.Add("Result: " + $(if ($Pass) { "PASS" } else { "CHECK" }))
    $Report.Add("")
}

$Scripts = @(
    @{ Name = "poulad-app.js"; Url = "https://rajtm.ir/demos/poulad/assets/js/app.js"; Tokens = @("lbImage", "lbTitle") },
    @{ Name = "pari-gold-app.js"; Url = "https://rajtm.ir/demos/pari-gold/app.js"; Tokens = @("qvImg", "qvName") }
)

foreach ($Item in $Scripts) {
    $JsPath = Join-Path $OutDir $Item.Name
    $JsOutput = & curl.exe -sS -L --max-time 30 -o $JsPath -w "%{http_code}|%{url_effective}|%{num_redirects}" $Item.Url 2>&1
    $JsExit = $LASTEXITCODE
    $JsMeta = [string]($JsOutput -join "")
    $JsParts = $JsMeta -split "\|"
    $JsHttp = ""
    $JsFinal = ""
    if ($JsParts.Count -ge 2) {
        $JsHttp = $JsParts[0]
        $JsFinal = $JsParts[1]
    }

    $Report.Add("SCRIPT: " + $Item.Url)
    $Report.Add("CurlExit: " + $JsExit)
    $Report.Add("HTTP: " + $JsHttp)
    $Report.Add("FinalURL: " + $JsFinal)

    if (Test-Path $JsPath) {
        $Js = Get-Content -LiteralPath $JsPath -Raw
        foreach ($Token in $Item.Tokens) {
            $HasToken = $Js.Contains($Token)
            $DirectAltPattern = [regex]::IsMatch($Js, [regex]::Escape($Token) + '\s*\.\s*alt\s*=', "IgnoreCase")
            $SetAttributePattern = [regex]::IsMatch($Js, [regex]::Escape($Token) + '\s*\.\s*setAttribute\s*\(\s*["'']alt["'']', "IgnoreCase")
            $Report.Add($Token + " found: " + $HasToken)
            $Report.Add($Token + " direct .alt assignment found: " + $DirectAltPattern)
            $Report.Add($Token + " setAttribute(''alt'') found: " + $SetAttributePattern)
        }
        $Report.Add("DownloadedBytes: " + (Get-Item $JsPath).Length)
    }
    $Report.Add("")
}

$ReportPath = Join-Path $OutDir "report.txt"
$Report | Set-Content -LiteralPath $ReportPath -Encoding UTF8
$Report | ForEach-Object { Write-Host $_ }
Write-Host "OUTPUT_FOLDER=$OutDir"
Write-Host "REPORT_FILE=$ReportPath"
