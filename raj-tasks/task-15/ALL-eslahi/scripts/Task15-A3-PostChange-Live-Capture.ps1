# Task 15 - A3 read-only post-change capture
# PowerShell 5.1 compatible. GET requests only; redirects are not auto-followed.
# No production writes, indexing requests, or configuration changes.

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$ErrorActionPreference = 'Stop'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$root = Join-Path ([Environment]::GetFolderPath('Desktop')) "Task15-A3-Live-Capture-$stamp"
$headersDir = Join-Path $root 'headers'
$htmlDir = Join-Path $root 'html'
New-Item -ItemType Directory -Force -Path $headersDir,$htmlDir | Out-Null

function Get-HttpCapture {
    param([Parameter(Mandatory=$true)][string]$Url)
    $req = [System.Net.HttpWebRequest]::Create($Url)
    $req.Method = 'GET'
    $req.UserAgent = 'Task15-A3-ReadOnlyAudit/1.0'
    $req.Timeout = 30000
    $req.ReadWriteTimeout = 30000
    $req.AllowAutoRedirect = $false
    $req.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate
    $resp = $null
    try { $resp = $req.GetResponse() }
    catch [System.Net.WebException] {
        if ($_.Exception.Response) { $resp = $_.Exception.Response } else {
            return [pscustomobject]@{ RequestedUrl=$Url; StatusCode=0; StatusDescription='TRANSPORT_ERROR'; Location=''; FinalUrl=''; ContentType=''; Headers=''; Body=''; Error=$_.Exception.Message }
        }
    }
    try {
        $body = ''
        if ($resp.GetResponseStream()) {
            $reader = New-Object System.IO.StreamReader($resp.GetResponseStream())
            $body = $reader.ReadToEnd()
            $reader.Dispose()
        }
        $headerText = ($resp.Headers.AllKeys | ForEach-Object { '{0}: {1}' -f $_,$resp.Headers[$_] }) -join [Environment]::NewLine
        return [pscustomobject]@{
            RequestedUrl=$Url
            StatusCode=[int]$resp.StatusCode
            StatusDescription=[string]$resp.StatusDescription
            Location=[string]$resp.Headers['Location']
            FinalUrl=[string]$resp.ResponseUri.AbsoluteUri
            ContentType=[string]$resp.ContentType
            Headers=$headerText
            Body=$body
            Error=''
        }
    } finally { $resp.Close() }
}
function Save-Capture {
    param($Capture,[string]$Name)
    $safe = ($Name -replace '[^A-Za-z0-9._-]','_')
    $Capture.Headers | Set-Content -LiteralPath (Join-Path $headersDir ($safe+'.txt')) -Encoding UTF8
    if ($Capture.Body) { $Capture.Body | Set-Content -LiteralPath (Join-Path $htmlDir ($safe+'.html')) -Encoding UTF8 }
}
function Get-CanonicalInfo {
    param([string]$Html)
    $matches = [regex]::Matches($Html,'<link\b(?=[^>]*\brel\s*=\s*["'']canonical["''])(?=[^>]*\bhref\s*=\s*["'']([^"'']+)["''])[^>]*>','IgnoreCase')
    $values = @()
    foreach($m in $matches) {
        $h = [regex]::Match($m.Value,'\bhref\s*=\s*["'']([^"'']+)["'']','IgnoreCase')
        if($h.Success){ $values += $h.Groups[1].Value }
    }
    $robots = [regex]::Matches($Html,'<meta\b(?=[^>]*\bname\s*=\s*["'']robots["''])(?=[^>]*\bcontent\s*=\s*["'']([^"'']*)["''])[^>]*>','IgnoreCase')
    $robotValues = @()
    foreach($m in $robots){ $x=[regex]::Match($m.Value,'\bcontent\s*=\s*["'']([^"'']*)["'']','IgnoreCase'); if($x.Success){$robotValues += $x.Groups[1].Value} }
    return [pscustomobject]@{ CanonicalCount=$values.Count; CanonicalValues=($values -join ' || '); RobotsMeta=($robotValues -join ' || ') }
}
$rows = New-Object System.Collections.Generic.List[object]

$redirects = @(
    @{Name='legacy-raj-marmar'; Source='https://rajtm.ir/demos/raj-marmar/'; Expected='https://rajtm.ir/demos/marmar/'},
    @{Name='legacy-mobile-store'; Source='https://www.rajtm.ir/demos/mobile-store/'; Expected='https://rajtm.ir/demos/arka-phone/'}
)
foreach($item in $redirects){
    $src = Get-HttpCapture -Url $item.Source
    Save-Capture $src ($item.Name+'-source')
    $location = ''
    if($src.Location){ try { $location = ([Uri]::new([Uri]$item.Source,$src.Location)).AbsoluteUri } catch {} }
    $destUrl = if($location){$location}else{$item.Expected}
    $dst = Get-HttpCapture -Url $destUrl
    Save-Capture $dst ($item.Name+'-destination')
    $meta = Get-CanonicalInfo $dst.Body
    $rows.Add([pscustomobject]@{
        Check='REDIRECT'; Name=$item.Name; RequestedUrl=$item.Source; Status=$src.StatusCode
        Location=$location; ExpectedDestination=$item.Expected; DestinationStatus=$dst.StatusCode
        DestinationFinalUrl=$dst.FinalUrl; CanonicalCount=$meta.CanonicalCount
        Canonical=$meta.CanonicalValues; RobotsMeta=$meta.RobotsMeta; JsonLdCount=''
        JsonLdValid=''; JsonLdTypes=''; Error=($src.Error+' '+$dst.Error).Trim()
    })
}

$work = Get-HttpCapture -Url 'https://rajtm.ir/work.html'
Save-Capture $work 'work-page'
foreach($expectedHref in @('/demos/marmar/','/demos/arka-phone/')){
    $found = [regex]::IsMatch($work.Body,('href\s*=\s*["'']'+[regex]::Escape($expectedHref)+'["'']'),'IgnoreCase')
    $rows.Add([pscustomobject]@{
        Check='WORK_HREF'; Name=$expectedHref; RequestedUrl=$work.RequestedUrl; Status=$work.StatusCode
        Location=$work.Location; ExpectedDestination=$expectedHref; DestinationStatus=''
        DestinationFinalUrl=$work.FinalUrl; CanonicalCount=''; Canonical=''; RobotsMeta=''
        JsonLdCount=''; JsonLdValid=''; JsonLdTypes=''; Error=('Found='+$found+' '+$work.Error).Trim()
    })
}

$schemaPages = @(
    @{Name='roastkhaneh'; Url='https://rajtm.ir/demos/roastkhaneh/'},
    @{Name='aniline'; Url='https://rajtm.ir/demos/aniline/'},
    @{Name='volta'; Url='https://rajtm.ir/demos/volta/'}
)
foreach($page in $schemaPages){
    $cap = Get-HttpCapture -Url $page.Url
    Save-Capture $cap ('schema-'+$page.Name)
    $meta = Get-CanonicalInfo $cap.Body
    $blocks = [regex]::Matches($cap.Body,'<script\b(?=[^>]*\btype\s*=\s*["'']application/ld\+json["''])[^>]*>([\s\S]*?)</script>','IgnoreCase')
    $valid = 0
    $types = New-Object System.Collections.Generic.List[string]
    $errors = New-Object System.Collections.Generic.List[string]
    foreach($block in $blocks){
        try {
            $obj = $block.Groups[1].Value | ConvertFrom-Json -ErrorAction Stop
            $valid++
            if($obj.'@type'){ $types.Add([string]$obj.'@type') }
            if($obj.'@graph'){ foreach($node in $obj.'@graph'){ if($node.'@type'){ $types.Add([string]$node.'@type') } } }
        } catch { $errors.Add($_.Exception.Message) }
    }
    $rows.Add([pscustomobject]@{
        Check='JSONLD'; Name=$page.Name; RequestedUrl=$page.Url; Status=$cap.StatusCode
        Location=$cap.Location; ExpectedDestination=$page.Url; DestinationStatus=''
        DestinationFinalUrl=$cap.FinalUrl; CanonicalCount=$meta.CanonicalCount
        Canonical=$meta.CanonicalValues; RobotsMeta=$meta.RobotsMeta; JsonLdCount=$blocks.Count
        JsonLdValid=$valid; JsonLdTypes=(($types | Select-Object -Unique) -join ' | ')
        Error=(($errors -join ' | ')+' '+$cap.Error).Trim()
    })
}

$canonicalPages = @(
    @{Name='darokhaneh'; Url='https://rajtm.ir/demos/darokhaneh/'; Expected='https://rajtm.ir/demos/darokhaneh/'},
    @{Name='nabz-slash'; Url='https://rajtm.ir/demos/nabz/'; Expected='https://rajtm.ir/demos/nabz/'},
    @{Name='nabz-no-slash'; Url='https://rajtm.ir/demos/nabz'; Expected='https://rajtm.ir/demos/nabz/'}
)
foreach($page in $canonicalPages){
    $cap = Get-HttpCapture -Url $page.Url
    Save-Capture $cap ('canonical-'+$page.Name)
    $meta = Get-CanonicalInfo $cap.Body
    $rows.Add([pscustomobject]@{
        Check='CANONICAL'; Name=$page.Name; RequestedUrl=$page.Url; Status=$cap.StatusCode
        Location=$cap.Location; ExpectedDestination=$page.Expected; DestinationStatus=''
        DestinationFinalUrl=$cap.FinalUrl; CanonicalCount=$meta.CanonicalCount
        Canonical=$meta.CanonicalValues; RobotsMeta=$meta.RobotsMeta; JsonLdCount=''
        JsonLdValid=''; JsonLdTypes=''; Error=$cap.Error
    })
}

$rows | Export-Csv -LiteralPath (Join-Path $root 'A3-RESULTS.csv') -NoTypeInformation -Encoding UTF8
$summary = @(
    'Task 15 - A3 read-only live capture'
    ('Generated: '+(Get-Date -Format o))
    ('Output: '+$root)
    'GET-only; redirects are not auto-followed; no production writes or indexing requests.'
    ('Checks: '+$rows.Count)
    ('HTTP 200 rows: '+(@($rows | Where-Object {$_.Status -eq 200}).Count))
    ('Transport errors: '+(@($rows | Where-Object {$_.Status -eq 0}).Count))
    'Review A3-RESULTS.csv and raw headers/html folders. Do not treat blank fields as PASS.'
)
$summary | Set-Content -LiteralPath (Join-Path $root 'SUMMARY.txt') -Encoding UTF8
Compress-Archive -Path (Join-Path $root '*') -DestinationPath ($root+'.zip') -Force
Write-Host "A3 capture completed: $root"
Write-Host "ZIP: $root.zip"
