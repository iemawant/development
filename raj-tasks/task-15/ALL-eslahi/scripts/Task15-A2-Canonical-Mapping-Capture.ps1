# Task 15 / Activity A2 — read-only canonical mapping evidence capture
# Windows PowerShell 5.1 | No website changes | No indexing requests
# Run: Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
#      & "$env:USERPROFILE\Desktop\Task15-A2-Canonical-Mapping-Capture.ps1"

$ErrorActionPreference = "Stop"
$SourceCsv = Join-Path $PSScriptRoot "A2-CANONICAL-DECISION-MATRIX.csv"
if (-not (Test-Path -LiteralPath $SourceCsv)) {
    $SourceCsv = Join-Path $env:USERPROFILE "Desktop\A2-CANONICAL-DECISION-MATRIX.csv"
}
if (-not (Test-Path -LiteralPath $SourceCsv)) { throw "A2-CANONICAL-DECISION-MATRIX.csv must be beside this script or on Desktop." }
$Rows = Import-Csv -LiteralPath $SourceCsv
if ($Rows.Count -ne 93) { throw "Expected exactly 93 mapping rows; found $($Rows.Count)." }

$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Out = Join-Path $env:USERPROFILE "Desktop\Task15-A2-Capture-$Stamp"
New-Item -ItemType Directory -Path $Out -Force | Out-Null
$HtmlDir = Join-Path $Out "html"
New-Item -ItemType Directory -Path $HtmlDir -Force | Out-Null

function Get-PageCapture {
    param([string]$Url,[string]$Key)
    $Result = [ordered]@{ Key=$Key; RequestedUrl=$Url; StatusCode=$null; FinalUrl=$null; RedirectCount=$null; ContentType=$null; CanonicalCount=0; CanonicalValues=""; MetaRobots=""; XRobotsTag=""; Title=""; H1Count=0; H1Texts=""; HtmlBytes=0; TextSha256=""; BodyTextSample=""; Error="" }
    try {
        $Response = Invoke-WebRequest -Uri $Url -UseBasicParsing -MaximumRedirection 10 -TimeoutSec 35
        $Html = [string]$Response.Content
        $Result.StatusCode = [int]$Response.StatusCode
        $Result.FinalUrl = [string]$Response.BaseResponse.ResponseUri.AbsoluteUri
        $Result.ContentType = [string]$Response.Headers["Content-Type"]
        $Result.XRobotsTag = [string]$Response.Headers["X-Robots-Tag"]
        $Result.HtmlBytes = [Text.Encoding]::UTF8.GetByteCount($Html)
        $Result.RedirectCount = if ($Result.FinalUrl -eq $Url) { 0 } else { "FINAL_URL_DIFFERS" }

        $Canon = [regex]::Matches($Html,'(?is)<link\b(?=[^>]*\brel\s*=\s*["'']?canonical)(?=[^>]*\bhref\s*=\s*["'']([^"'']+)["''])[^>]*>')
        $CanonVals = @()
        foreach($m in $Canon) { $hm=[regex]::Match($m.Value,'(?is)\bhref\s*=\s*["'']([^"'']+)["'']'); if($hm.Success){$CanonVals += [System.Net.WebUtility]::HtmlDecode($hm.Groups[1].Value)} }
        $Result.CanonicalCount=$Canon.Count
        $Result.CanonicalValues=($CanonVals -join " || ")

        $Rob=[regex]::Matches($Html,'(?is)<meta\b(?=[^>]*\bname\s*=\s*["'']robots["''])(?=[^>]*\bcontent\s*=\s*["'']([^"'']*)["''])[^>]*>')
        $RobVals=@()
        foreach($m in $Rob){$cm=[regex]::Match($m.Value,'(?is)\bcontent\s*=\s*["'']([^"'']*)["'']');if($cm.Success){$RobVals += $cm.Groups[1].Value}}
        $Result.MetaRobots=($RobVals -join " || ")

        $tm=[regex]::Match($Html,'(?is)<title\b[^>]*>(.*?)</title>')
        if($tm.Success){$Result.Title=([System.Net.WebUtility]::HtmlDecode(($tm.Groups[1].Value -replace '<[^>]+>',' ' -replace '\s+',' '))).Trim()}
        $h1s=[regex]::Matches($Html,'(?is)<h1\b[^>]*>(.*?)</h1>')
        $H1Texts=@()
        foreach($m in $h1s){$H1Texts += ([System.Net.WebUtility]::HtmlDecode(($m.Groups[1].Value -replace '<[^>]+>',' ' -replace '\s+',' '))).Trim()}
        $Result.H1Count=$h1s.Count
        $Result.H1Texts=($H1Texts -join " || ")

        $Plain=[System.Net.WebUtility]::HtmlDecode(($Html -replace '(?is)<script\b.*?</script>',' ' -replace '(?is)<style\b.*?</style>',' ' -replace '(?is)<[^>]+>',' ' -replace '\s+',' ')).Trim()
        if($Plain.Length -gt 1200){$Plain=$Plain.Substring(0,1200)}
        $Result.BodyTextSample=$Plain
        $Bytes=[Text.Encoding]::UTF8.GetBytes($Html)
        $sha=[Security.Cryptography.SHA256]::Create()
        $Result.TextSha256=[BitConverter]::ToString($sha.ComputeHash($Bytes)).Replace('-','').ToLowerInvariant()
        $Safe=($Key -replace '[^A-Za-z0-9._-]','_')
        [IO.File]::WriteAllText((Join-Path $HtmlDir "$Safe.html"),$Html,[Text.Encoding]::UTF8)
    } catch {
        $Result.Error=$_.Exception.Message
        if($_.Exception.Response){try{$Result.StatusCode=[int]$_.Exception.Response.StatusCode}catch{};try{$Result.FinalUrl=$_.Exception.Response.ResponseUri.AbsoluteUri}catch{}}
    }
    [pscustomobject]$Result
}

$UrlMap = @{}
foreach($r in $Rows){
    if(-not $UrlMap.ContainsKey($r.source_url)){$UrlMap[$r.source_url]=New-Object System.Collections.Generic.List[string]}
    $UrlMap[$r.source_url].Add("SRC-$($r.finding_id)")
    if(-not $UrlMap.ContainsKey($r.observed_canonical_target)){$UrlMap[$r.observed_canonical_target]=New-Object System.Collections.Generic.List[string]}
    $UrlMap[$r.observed_canonical_target].Add("TGT-$($r.finding_id)")
}
$Captures=New-Object System.Collections.Generic.List[object]
$PairResults=New-Object System.Collections.Generic.List[object]
$Index=0; $Total=$UrlMap.Count
foreach($url in ($UrlMap.Keys | Sort-Object)){
    $Index++; Write-Host "[$Index/$Total] $url"
    $key=($UrlMap[$url] -join "_")
    $cap=Get-PageCapture -Url $url -Key $key
    $Captures.Add($cap)
    Start-Sleep -Milliseconds 350
}
$CaptureByUrl=@{}
foreach($c in $Captures){$CaptureByUrl[$c.RequestedUrl]=$c}
foreach($r in $Rows){
    $s=$CaptureByUrl[$r.source_url];$t=$CaptureByUrl[$r.observed_canonical_target]
    $PairResults.Add([pscustomobject]@{
        FindingId=$r.finding_id;Group=$r.group;SourceUrl=$r.source_url;TargetUrl=$r.observed_canonical_target
        SourceStatus=$s.StatusCode;SourceFinalUrl=$s.FinalUrl;SourceCanonicalCount=$s.CanonicalCount;SourceCanonical=$s.CanonicalValues;SourceRobots=$s.MetaRobots;SourceXRobots=$s.XRobotsTag;SourceTitle=$s.Title;SourceH1Count=$s.H1Count
        TargetStatus=$t.StatusCode;TargetFinalUrl=$t.FinalUrl;TargetCanonicalCount=$t.CanonicalCount;TargetCanonical=$t.CanonicalValues;TargetRobots=$t.MetaRobots;TargetXRobots=$t.XRobotsTag;TargetTitle=$t.Title;TargetH1Count=$t.H1Count
        SourceHtmlSha256=$s.TextSha256;TargetHtmlSha256=$t.TextSha256;SourceError=$s.Error;TargetError=$t.Error
        ContentEquivalence="NOT_DETERMINED_BY_HTML_HASH_ALONE";OwnerIntent="DECISION_REQUIRED"
    })
}
$Captures | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $Out "A2-URL-CAPTURES.csv")
$PairResults | Export-Csv -NoTypeInformation -Encoding UTF8 (Join-Path $Out "A2-PAIR-COMPARISON.csv")
$PairResults | ConvertTo-Json -Depth 5 | Set-Content -Encoding UTF8 (Join-Path $Out "A2-PAIR-COMPARISON.json")
@"
Task 15 / Activity A2 — read-only capture
Timestamp: $(Get-Date -Format o)
Mappings: $($Rows.Count)
Unique URLs requested: $Total
Capture rows: $($Captures.Count)
Pair rows: $($PairResults.Count)
Errors: $(($Captures | Where-Object {$_.Error}).Count)
No Production changes, deployments, canonical edits, redirects, robots changes, or indexing requests were made.
Note: matching hashes are byte identity only; differing hashes do not by themselves prove content non-equivalence. Review rendered page purpose/entity and owner intent separately.
"@ | Set-Content -Encoding UTF8 (Join-Path $Out "SUMMARY.txt")
$Zip= "$Out.zip"
Compress-Archive -Path (Join-Path $Out "*") -DestinationPath $Zip -Force
Write-Host ""
Write-Host "CAPTURE COMPLETE"
Write-Host "Folder: $Out"
Write-Host "ZIP: $Zip"
Write-Host "Unique URLs: $Total | Mapping pairs: $($PairResults.Count)"
Write-Host "Send the ZIP for reconciliation."
