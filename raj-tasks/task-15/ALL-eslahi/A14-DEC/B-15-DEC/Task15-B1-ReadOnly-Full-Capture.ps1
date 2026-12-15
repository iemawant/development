
#requires -Version 5.1
<#
Task 15 - B1 / Activity 8
Read-only live capture:
  1) Cache behavior: first GET, repeated GET, optional conditional GET
  2) Main content extraction: title, H1, main text, main links, boilerplate samples
  3) Passive security observations: HTTPS/TLS, security headers,
     mixed content, limited sensitive-data pattern scan

No POST/PUT/PATCH/DELETE, no login, no crawling, no indexing requests,
no server configuration changes, no external redirect following.

PowerShell: Windows PowerShell 5.1
Output: Desktop\Task15-B1-Capture-<timestamp>\
#>

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

# ------------------------- CONFIGURATION -------------------------

$BaseHost = "rajtm.ir"
$SitemapUrl = "https://rajtm.ir/sitemap.xml"

$FixedPages = @(
    [pscustomobject]@{ Id="HOME";     Name="Home";     Url="https://rajtm.ir/" },
    [pscustomobject]@{ Id="SERVICES"; Name="Services"; Url="https://rajtm.ir/services.html" },
    [pscustomobject]@{ Id="WORK";     Name="Work";     Url="https://rajtm.ir/work.html" },
    [pscustomobject]@{ Id="BLOG_HUB"; Name="Blog Hub"; Url="https://rajtm.ir/blog.html" }
)

$RequestDelayMs = 800
$TimeoutSeconds = 35
$MaximumRedirects = 5
$UserAgent = "RAJTM-Task15-B1-ReadOnly-Audit/1.0"

# ------------------------- OUTPUT FOLDER -------------------------

$Desktop = [Environment]::GetFolderPath("Desktop")
$RunStamp = Get-Date -Format "yyyyMMdd-HHmmss"
$OutputRoot = Join-Path $Desktop "Task15-B1-Capture-$RunStamp"

$Folders = @(
    $OutputRoot,
    (Join-Path $OutputRoot "html"),
    (Join-Path $OutputRoot "headers"),
    (Join-Path $OutputRoot "extraction"),
    (Join-Path $OutputRoot "security"),
    (Join-Path $OutputRoot "logs")
)

foreach ($Folder in $Folders) {
    New-Item -ItemType Directory -Path $Folder -Force | Out-Null
}

# Persistent result collections.
# Do not reuse these variable names for individual row objects.
$script:RequestLog = New-Object System.Collections.Generic.List[object]
$script:CacheRows = New-Object System.Collections.Generic.List[object]
$script:SecurityRows = New-Object System.Collections.Generic.List[object]
$script:ExtractionRows = New-Object System.Collections.Generic.List[object]
$script:PageRows = New-Object System.Collections.Generic.List[object]
$script:AllFindings = New-Object System.Collections.Generic.List[object]
$script:LastTls = $null
$script:HttpClient = $null

# ------------------------- GENERAL HELPERS -------------------------

function Write-Log {
    param([string]$Message)

    $Line = "{0} | {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $Message
    Add-Content -LiteralPath (Join-Path $OutputRoot "logs\run.log") -Value $Line -Encoding UTF8
    Write-Host $Message
}

function Save-Text {
    param(
        [string]$Path,
        [AllowEmptyString()][string]$Content
    )

    $Parent = Split-Path -Parent $Path

    if (-not (Test-Path -LiteralPath $Parent)) {
        New-Item -ItemType Directory -Path $Parent -Force | Out-Null
    }

    [System.IO.File]::WriteAllText(
        $Path,
        $Content,
        (New-Object System.Text.UTF8Encoding($false))
    )
}

function Get-SafeFileName {
    param([string]$Value)

    $Safe = $Value -replace '[^a-zA-Z0-9_-]', '-'
    $Safe = $Safe.Trim('-')

    if ([string]::IsNullOrWhiteSpace($Safe)) {
        $Safe = "page"
    }

    return $Safe
}

function Get-HeaderValue {
    param($Headers, [string]$Name)

    if ($null -eq $Headers) {
        return ""
    }

    foreach ($Key in $Headers.Keys) {
        if ([string]$Key -ieq $Name) {
            return [string]$Headers[$Key]
        }
    }

    return ""
}

function Convert-HeadersToMap {
    param($Response)

    $Map = [ordered]@{}

    foreach ($Header in $Response.Headers) {
        $Map[$Header.Key] = ($Header.Value -join ", ")
    }

    if ($null -ne $Response.Content) {
        foreach ($Header in $Response.Content.Headers) {
            $Map[$Header.Key] = ($Header.Value -join ", ")
        }
    }

    return $Map
}

function Test-AllowedUri {
    param([string]$Url)

    try {
        $Uri = [uri]$Url

        if ($Uri.Scheme -ne "https") {
            return $false
        }

        if ($Uri.Host -ine $BaseHost) {
            return $false
        }

        return $true
    }
    catch {
        return $false
    }
}

# ------------------------- HTTP CLIENT / TLS -------------------------

try {
    Add-Type -AssemblyName System.Net.Http
    Add-Type -AssemblyName System.Security
}
catch {
    Write-Host "Required .NET assemblies could not be loaded."
    throw
}

$Handler = New-Object System.Net.Http.HttpClientHandler
$Handler.AllowAutoRedirect = $false
$Handler.UseCookies = $false
$Handler.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate

# Certificate validation callback.
# Certificate validation is never bypassed.
$Handler.ServerCertificateCustomValidationCallback = {
    param($Request, $Certificate, $Chain, $SslPolicyErrors)

    try {
        $CertInfo = $null

        if ($null -ne $Certificate) {
            $Cert2 = New-Object System.Security.Cryptography.X509Certificates.X509Certificate2($Certificate)

            $CertInfo = [ordered]@{
                Subject       = $Cert2.Subject
                Issuer        = $Cert2.Issuer
                Thumbprint    = $Cert2.Thumbprint
                SerialNumber  = $Cert2.SerialNumber
                NotBefore     = $Cert2.NotBefore.ToString("o")
                NotAfter      = $Cert2.NotAfter.ToString("o")
                DnsNameList   = ""
                PolicyErrors  = [string]$SslPolicyErrors
                IsValid       = ($SslPolicyErrors -eq [System.Net.Security.SslPolicyErrors]::None)
            }

            try {
                $CertInfo.DnsNameList = (($Cert2.Extensions |
                    Where-Object { $_.Oid.Value -eq "2.5.29.17" } |
                    ForEach-Object { $_.Format($false) }) -join "; ")
            }
            catch {}
        }
        else {
            $CertInfo = [ordered]@{
                Subject=""
                Issuer=""
                Thumbprint=""
                SerialNumber=""
                NotBefore=""
                NotAfter=""
                DnsNameList=""
                PolicyErrors=[string]$SslPolicyErrors
                IsValid=$false
            }
        }

        $script:LastTls = $CertInfo
    }
    catch {
        $script:LastTls = [ordered]@{
            Subject=""
            Issuer=""
            Thumbprint=""
            SerialNumber=""
            NotBefore=""
            NotAfter=""
            DnsNameList=""
            PolicyErrors="Certificate callback error: $($_.Exception.Message)"
            IsValid=$false
        }
    }

    # Never bypass certificate validation.
    return ($SslPolicyErrors -eq [System.Net.Security.SslPolicyErrors]::None)
}

$script:HttpClient = New-Object System.Net.Http.HttpClient($Handler)
$script:HttpClient.Timeout = [TimeSpan]::FromSeconds($TimeoutSeconds)
$script:HttpClient.DefaultRequestHeaders.UserAgent.ParseAdd($UserAgent)
$script:HttpClient.DefaultRequestHeaders.Accept.ParseAdd("text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8")

# ------------------------- SAFE GET REQUEST -------------------------

function Invoke-ReadOnlyGet {
    param(
        [Parameter(Mandatory=$true)][string]$Url,
        [string]$IfNoneMatch = "",
        [string]$IfModifiedSince = "",
        [string]$Label = "GET"
    )

    $OriginalUrl = $Url
    $CurrentUrl = $Url
    $Redirects = New-Object System.Collections.Generic.List[string]
    $Started = Get-Date
    $Timer = [System.Diagnostics.Stopwatch]::StartNew()
    $LastHeaders = [ordered]@{}
    $Body = ""
    $StatusCode = $null
    $StatusText = ""
    $ErrorText = ""
    $BlockedRedirect = ""
    $FinalUrl = $Url
    $TlsInfo = $null

    for ($Hop = 0; $Hop -le $MaximumRedirects; $Hop++) {

        if (-not (Test-AllowedUri -Url $CurrentUrl)) {
            $BlockedRedirect = "Blocked URL outside HTTPS/$BaseHost allowlist"
            break
        }

        $Request = $null
        $Response = $null

        try {
            $Request = New-Object System.Net.Http.HttpRequestMessage(
                [System.Net.Http.HttpMethod]::Get,
                [uri]$CurrentUrl
            )

            if ($Hop -eq 0) {
                if (-not [string]::IsNullOrWhiteSpace($IfNoneMatch)) {
                    $Request.Headers.TryAddWithoutValidation("If-None-Match", $IfNoneMatch) | Out-Null
                }

                if (-not [string]::IsNullOrWhiteSpace($IfModifiedSince)) {
                    $Request.Headers.TryAddWithoutValidation("If-Modified-Since", $IfModifiedSince) | Out-Null
                }
            }

            $script:LastTls = $null
            $Response = $script:HttpClient.SendAsync($Request).GetAwaiter().GetResult()
            $TlsInfo = $script:LastTls

            $StatusCode = [int]$Response.StatusCode
            $StatusText = [string]$Response.ReasonPhrase
            $LastHeaders = Convert-HeadersToMap -Response $Response
            $FinalUrl = $CurrentUrl

            $Location = Get-HeaderValue -Headers $LastHeaders -Name "Location"

            if ($StatusCode -in @(301,302,303,307,308) -and
                -not [string]::IsNullOrWhiteSpace($Location)) {

                if ($Hop -ge $MaximumRedirects) {
                    $BlockedRedirect = "Maximum redirect count reached"
                    break
                }

                try {
                    $NextUri = [uri]::new([uri]$CurrentUrl, $Location)
                    $NextUrl = $NextUri.AbsoluteUri
                }
                catch {
                    $BlockedRedirect = "Invalid redirect Location"
                    break
                }

                if (-not (Test-AllowedUri -Url $NextUrl)) {
                    $BlockedRedirect = "External or non-HTTPS redirect not followed: $NextUrl"
                    break
                }

                $Redirects.Add("$StatusCode $CurrentUrl -> $NextUrl")
                $CurrentUrl = $NextUrl
                continue
            }

            if ($null -ne $Response.Content -and $StatusCode -ne 304) {
                $Body = $Response.Content.ReadAsStringAsync().GetAwaiter().GetResult()
            }

            break
        }
        catch {
            $ErrorText = $_.Exception.GetBaseException().Message
            break
        }
        finally {
            if ($null -ne $Response) {
                $Response.Dispose()
            }

            if ($null -ne $Request) {
                $Request.Dispose()
            }
        }
    }

    $Timer.Stop()

    $Result = [pscustomobject]@{
        Label            = $Label
        RequestedUrl     = $OriginalUrl
        FinalUrl         = $FinalUrl
        StatusCode       = $StatusCode
        StatusText       = $StatusText
        DurationMs       = [math]::Round($Timer.Elapsed.TotalMilliseconds, 2)
        StartedAt        = $Started.ToString("o")
        CompletedAt      = (Get-Date).ToString("o")
        RedirectCount    = $Redirects.Count
        RedirectChain    = ($Redirects -join " || ")
        BlockedRedirect  = $BlockedRedirect
        Error            = $ErrorText
        Headers          = $LastHeaders
        Body             = $Body
        BodyBytes        = [System.Text.Encoding]::UTF8.GetByteCount($Body)
        TLS              = $TlsInfo
    }

    $script:RequestLog.Add([pscustomobject]@{
        Label=$Label
        RequestedUrl=$OriginalUrl
        FinalUrl=$FinalUrl
        StatusCode=$StatusCode
        DurationMs=$Result.DurationMs
        RedirectCount=$Result.RedirectCount
        BlockedRedirect=$BlockedRedirect
        Error=$ErrorText
        BodyBytes=$Result.BodyBytes
    })

    return $Result
}

# ------------------------- SITEMAP PAGE DISCOVERY -------------------------

function Resolve-TargetPages {
    $Pages = New-Object System.Collections.Generic.List[object]

    foreach ($Page in $FixedPages) {
        $Pages.Add($Page)
    }

    Write-Log "Reading sitemap once to identify one real blog article and one case study."

    $SitemapResult = Invoke-ReadOnlyGet -Url $SitemapUrl -Label "SITEMAP_DISCOVERY"

    $SitemapBody = $SitemapResult.Body
    Save-Text -Path (Join-Path $OutputRoot "sitemap-response.xml") -Content $SitemapBody

    $ArticleUrl = ""
    $CaseUrl = ""

    if ($SitemapResult.StatusCode -eq 200 -and
        -not [string]::IsNullOrWhiteSpace($SitemapBody)) {

        try {
            [xml]$Xml = $SitemapBody
            $Locations = @()

            foreach ($Node in $Xml.SelectNodes("//*[local-name()='loc']")) {
                $Value = [string]$Node.InnerText

                if (Test-AllowedUri -Url $Value) {
                    $Locations += $Value
                }
            }

            $ArticleCandidates = @(
                $Locations |
                Where-Object {
                    $Path = ([uri]$_).AbsolutePath.TrimEnd("/")
                    $Path -match '(?i)^/blog/.+' -and
                    $Path -notmatch '(?i)^/blog/(page|category|tag)(/|$)'
                } |
                Sort-Object
            )

            $CaseCandidates = @(
                $Locations |
                Where-Object {
                    ([uri]$_).AbsolutePath -match '(?i)^/case-studies/.+'
                } |
                Sort-Object
            )

            if ($ArticleCandidates.Count -gt 0) {
                $ArticleUrl = [string]$ArticleCandidates[0]
            }

            if ($CaseCandidates.Count -gt 0) {
                $CaseUrl = [string]$CaseCandidates[0]
            }

            Save-Text -Path (Join-Path $OutputRoot "sitemap-discovered-urls.txt") -Content (
                "Sitemap status: $($SitemapResult.StatusCode)`r`n" +
                "Allowed URL count: $($Locations.Count)`r`n" +
                "Article candidates: $($ArticleCandidates.Count)`r`n" +
                "Case Study candidates: $($CaseCandidates.Count)`r`n" +
                "Selected article: $ArticleUrl`r`n" +
                "Selected case study: $CaseUrl`r`n"
            )
        }
        catch {
            Write-Log "Sitemap XML parsing failed: $($_.Exception.Message)"
        }
    }
    else {
        Write-Log "Sitemap could not be captured as HTTP 200 with a non-empty body."
    }

    if ([string]::IsNullOrWhiteSpace($ArticleUrl)) {
        $ArticleUrl = Read-Host "Enter the full HTTPS URL of ONE blog article on rajtm.ir"
    }

    if ([string]::IsNullOrWhiteSpace($CaseUrl)) {
        $CaseUrl = Read-Host "Enter the full HTTPS URL of ONE Case Study on rajtm.ir"
    }

    if (-not (Test-AllowedUri -Url $ArticleUrl)) {
        throw "The selected blog article URL is not HTTPS on rajtm.ir. No page tests were started."
    }

    if (-not (Test-AllowedUri -Url $CaseUrl)) {
        throw "The selected Case Study URL is not HTTPS on rajtm.ir. No page tests were started."
    }

    $Pages.Add([pscustomobject]@{
        Id="BLOG_ARTICLE"
        Name="One Blog Article"
        Url=$ArticleUrl
    })

    $Pages.Add([pscustomobject]@{
        Id="CASE_STUDY"
        Name="One Case Study"
        Url=$CaseUrl
    })

    return ,$Pages.ToArray()
}

# ------------------------- HTML / TEXT EXTRACTION -------------------------

function Decode-HtmlText {
    param([string]$Value)

    if ([string]::IsNullOrWhiteSpace($Value)) {
        return ""
    }

    $Decoded = [System.Net.WebUtility]::HtmlDecode($Value)
    $Decoded = $Decoded -replace '(?is)<script\b.*?</script>', ' '
    $Decoded = $Decoded -replace '(?is)<style\b.*?</style>', ' '
    $Decoded = $Decoded -replace '(?is)<[^>]+>', ' '
    $Decoded = $Decoded -replace '[\r\n\t]+', ' '
    $Decoded = $Decoded -replace '\s{2,}', ' '

    return $Decoded.Trim()
}

function Get-FirstMatch {
    param([string]$Html, [string]$Pattern)

    $Match = [regex]::Match(
        $Html,
        $Pattern,
        [System.Text.RegularExpressions.RegexOptions]::IgnoreCase -bor
        [System.Text.RegularExpressions.RegexOptions]::Singleline
    )

    if ($Match.Success) {
        return $Match.Groups[1].Value
    }

    return ""
}

function Get-Attribute {
    param([string]$Tag, [string]$Attribute)

    $Pattern = "(?is)\b" + [regex]::Escape($Attribute) + "\s*=\s*(?:""([^""]*)""|'([^']*)'|([^\s>]+))"
    $Match = [regex]::Match($Tag, $Pattern)

    if (-not $Match.Success) {
        return ""
    }

    foreach ($Index in 1..3) {
        if ($Match.Groups[$Index].Success) {
            return [System.Net.WebUtility]::HtmlDecode($Match.Groups[$Index].Value)
        }
    }

    return ""
}

function Get-PageExtraction {
    param(
        [string]$Html,
        [string]$PageUrl,
        [string]$PageId
    )

    $Title = Decode-HtmlText (Get-FirstMatch -Html $Html -Pattern '<title[^>]*>(.*?)</title>')
    $H1Matches = [regex]::Matches($Html, '(?is)<h1\b[^>]*>(.*?)</h1>')
    $H1List = @()

    foreach ($Match in $H1Matches) {
        $H1List += (Decode-HtmlText $Match.Groups[1].Value)
    }

    $MainHtml = Get-FirstMatch -Html $Html -Pattern '<main\b[^>]*>(.*?)</main>'
    $MainSource = "main"

    if ([string]::IsNullOrWhiteSpace($MainHtml)) {
        $MainHtml = Get-FirstMatch -Html $Html -Pattern '<article\b[^>]*>(.*?)</article>'
        $MainSource = "article"
    }

    if ([string]::IsNullOrWhiteSpace($MainHtml)) {
        $MainHtml = Get-FirstMatch -Html $Html -Pattern '<body\b[^>]*>(.*?)</body>'
        $MainSource = "body-fallback"
    }

    $MainTextHtml = $MainHtml

    $MainTextHtml = [regex]::Replace(
        $MainTextHtml,
        '(?is)<(script|style|noscript|svg|nav|header|footer|aside)\b.*?</\1>',
        ' '
    )

    $MainTextHtml = [regex]::Replace(
        $MainTextHtml,
        '(?is)<(button|form)\b.*?</\1>',
        ' '
    )

    $MainText = Decode-HtmlText $MainTextHtml

    $Paragraphs = @()

    foreach ($Match in [regex]::Matches($MainTextHtml, '(?is)<p\b[^>]*>(.*?)</p>')) {
        $Text = Decode-HtmlText $Match.Groups[1].Value

        if ($Text.Length -ge 25) {
            $Paragraphs += $Text
        }
    }

    $MainLinks = @()

    foreach ($Match in [regex]::Matches($MainHtml, '(?is)<a\b[^>]*>.*?</a>')) {
        $Tag = $Match.Value
        $Href = Get-Attribute -Tag $Tag -Attribute "href"
        $Label = Decode-HtmlText $Tag

        if (-not [string]::IsNullOrWhiteSpace($Href) -and
            -not [string]::IsNullOrWhiteSpace($Label)) {

            try {
                $Absolute = ([uri]::new([uri]$PageUrl, $Href)).AbsoluteUri
            }
            catch {
                $Absolute = $Href
            }

            $MainLinks += [pscustomobject]@{
                Label=$Label
                Href=$Href
                AbsoluteUrl=$Absolute
            }
        }
    }

    $Boilerplate = @()

    foreach ($BlockName in @("nav","header","footer","aside")) {
        $Pattern = "(?is)<$BlockName\b[^>]*>(.*?)</$BlockName>"

        foreach ($Match in [regex]::Matches($Html, $Pattern)) {
            $Text = Decode-HtmlText $Match.Groups[1].Value

            if ($Text.Length -gt 0) {
                $Boilerplate += [pscustomobject]@{
                    Block=$BlockName
                    Sample=$Text.Substring(0,[math]::Min(350,$Text.Length))
                }
            }
        }
    }

    $CtaSamples = @()

    foreach ($Match in [regex]::Matches(
        $MainHtml,
        '(?is)<a\b[^>]*(?:class|aria-label)\s*=\s*["''][^"'']*(?:cta|btn|button|contact|شروع|تماس)[^"'']*["''][^>]*>.*?</a>'
    )) {
        $Sample = Decode-HtmlText $Match.Value

        if ($Sample) {
            $CtaSamples += $Sample
        }
    }

    return [pscustomobject]@{
        PageId=$PageId
        PageUrl=$PageUrl
        Title=$Title
        H1Count=$H1List.Count
        H1=($H1List -join " || ")
        MainSource=$MainSource
        MainTextLength=$MainText.Length
        MainText=$MainText
        ParagraphSamples=@($Paragraphs | Select-Object -First 8)
        MainLinks=$MainLinks
        BoilerplateSamples=@($Boilerplate | Select-Object -First 12)
        CtaSamples=@($CtaSamples | Select-Object -First 10)
    }
}

# ------------------------- PASSIVE SECURITY OBSERVATIONS -------------------------

function Get-SecurityObservations {
    param(
        $ResponseResult,
        [string]$PageId,
        [string]$PageUrl
    )

    $Headers = $ResponseResult.Headers
    $Tls = $ResponseResult.TLS
    $Body = [string]$ResponseResult.Body

    $HttpsStatus = "PASS"

    if ($PageUrl -notmatch '^https://') {
        $HttpsStatus = "FINDING"
    }

    $TlsStatus = "NOT OBSERVED"

    if ($null -ne $Tls) {
        if ($Tls.IsValid -eq $true) {
            $TlsStatus = "PASS"
        }
        else {
            $TlsStatus = "FINDING"
        }
    }

    $HeaderNames = @(
        "Strict-Transport-Security",
        "Content-Security-Policy",
        "X-Content-Type-Options",
        "Referrer-Policy"
    )

    $HeaderResults = @()

    foreach ($Name in $HeaderNames) {
        $Value = Get-HeaderValue -Headers $Headers -Name $Name

        $State = "NOT OBSERVED"

        if (-not [string]::IsNullOrWhiteSpace($Value)) {
            $State = "OBSERVED"
        }

        $HeaderResults += [pscustomobject]@{
            PageId=$PageId
            Header=$Name
            State=$State
            Value=$Value
        }
    }

    $MixedMatches = [regex]::Matches(
        $Body,
        '(?i)(?:src|href|action|poster)\s*=\s*["'']http://[^"'']+|url\(\s*["'']?http://[^)''"]+'
    )

    $MixedSamples = @()

    foreach ($Match in $MixedMatches) {
        $MixedSamples += $Match.Value.Substring(0,[math]::Min(220,$Match.Value.Length))
    }

    $MixedStatus = "PASS"

    if ($MixedMatches.Count -gt 0) {
        $MixedStatus = "FINDING"
    }

    # Limited pattern scan only.
    # Matched values are never written to output.
    $SensitivePatterns = @(
        @{
            Name="Private key marker"
            Pattern="-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----"
        },
        @{
            Name="Credential-like assignment"
            Pattern="(?i)\b(password|passwd|client_secret|api[_-]?key|access[_-]?token|secret)\b\s*[:=]\s*['""][^'""]{8,}"
        },
        @{
            Name="JWT-like token"
            Pattern="eyJ[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}"
        },
        @{
            Name="AWS access key pattern"
            Pattern="\bAKIA[0-9A-Z]{16}\b"
        }
    )

    $SensitiveFindings = @()

    foreach ($Rule in $SensitivePatterns) {
        $Matches = [regex]::Matches($Body, $Rule.Pattern)

        if ($Matches.Count -gt 0) {
            $SensitiveFindings += [pscustomobject]@{
                Pattern=$Rule.Name
                Count=$Matches.Count
                Evidence="MATCH FOUND; raw matched value intentionally not retained"
            }
        }
    }

    $SensitiveStatus = "PASS"

    if ($SensitiveFindings.Count -gt 0) {
        $SensitiveStatus = "FINDING"
    }

    return [pscustomobject]@{
        PageId=$PageId
        PageUrl=$PageUrl
        Https=$HttpsStatus
        Tls=$TlsStatus
        TlsSubject=$(if ($Tls) { $Tls.Subject } else { "" })
        TlsIssuer=$(if ($Tls) { $Tls.Issuer } else { "" })
        TlsThumbprint=$(if ($Tls) { $Tls.Thumbprint } else { "" })
        TlsNotBefore=$(if ($Tls) { $Tls.NotBefore } else { "" })
        TlsNotAfter=$(if ($Tls) { $Tls.NotAfter } else { "" })
        TlsPolicyErrors=$(if ($Tls) { $Tls.PolicyErrors } else { "No TLS details captured" })
        MixedContentStatus=$MixedStatus
        MixedContentCount=$MixedMatches.Count
        MixedContentSamples=($MixedSamples -join " || ")
        SensitivePatternStatus=$SensitiveStatus
        SensitivePatternFindings=$SensitiveFindings
        HeaderObservations=$HeaderResults
    }
}

# ------------------------- MAIN EXECUTION -------------------------

try {
    Write-Log "Starting Task 15 B1 read-only capture."
    Write-Log "Output folder: $OutputRoot"

    $Pages = Resolve-TargetPages

    if ($Pages.Count -ne 6) {
        throw "Expected exactly six target pages; found $($Pages.Count)."
    }

    $Pages |
        ConvertTo-Json -Depth 6 |
        Set-Content -LiteralPath (Join-Path $OutputRoot "TARGET-PAGES.json") -Encoding UTF8

    foreach ($Page in $Pages) {
        Write-Log "=================================================="
        Write-Log "Testing $($Page.Id): $($Page.Url)"

        if (-not (Test-AllowedUri -Url $Page.Url)) {
            throw "A page URL is outside the approved HTTPS/$BaseHost scope: $($Page.Url)"
        }

        $SafeId = Get-SafeFileName $Page.Id

        # First GET
        $First = Invoke-ReadOnlyGet -Url $Page.Url -Label "$($Page.Id)_FIRST_GET"

        Start-Sleep -Milliseconds $RequestDelayMs

        # Repeated GET
        $Second = Invoke-ReadOnlyGet -Url $Page.Url -Label "$($Page.Id)_REPEAT_GET"

        Start-Sleep -Milliseconds $RequestDelayMs

        # Conditional GET only when a validator exists.
        $ETag = Get-HeaderValue -Headers $First.Headers -Name "ETag"
        $LastModified = Get-HeaderValue -Headers $First.Headers -Name "Last-Modified"

        $Conditional = $null

        if (-not [string]::IsNullOrWhiteSpace($ETag) -or
            -not [string]::IsNullOrWhiteSpace($LastModified)) {

            $Conditional = Invoke-ReadOnlyGet `
                -Url $Page.Url `
                -IfNoneMatch $ETag `
                -IfModifiedSince $LastModified `
                -Label "$($Page.Id)_CONDITIONAL_GET"

            Start-Sleep -Milliseconds $RequestDelayMs
        }

        $FirstHeadersText = ($First.Headers | ConvertTo-Json -Depth 5)
        $SecondHeadersText = ($Second.Headers | ConvertTo-Json -Depth 5)

        Save-Text -Path (Join-Path $OutputRoot "headers\$SafeId-first.json") -Content $FirstHeadersText
        Save-Text -Path (Join-Path $OutputRoot "headers\$SafeId-repeat.json") -Content $SecondHeadersText

        if ($null -ne $Conditional) {
            Save-Text -Path (Join-Path $OutputRoot "headers\$SafeId-conditional.json") -Content (
                $Conditional.Headers | ConvertTo-Json -Depth 5
            )
        }

        # Store raw HTML from the first successful non-empty response.
        $HtmlSource = $First

        if (($First.StatusCode -ne 200 -or [string]::IsNullOrWhiteSpace($First.Body)) -and
            $Second.StatusCode -eq 200 -and
            -not [string]::IsNullOrWhiteSpace($Second.Body)) {

            $HtmlSource = $Second
        }

        $HtmlPath = Join-Path $OutputRoot "html\$SafeId.html"
        Save-Text -Path $HtmlPath -Content ([string]$HtmlSource.Body)

        # Cache observations.
        # IMPORTANT: $CacheRow is a single row.
        # $script:CacheRows remains the persistent collection.
        $CacheRow = [pscustomobject]@{
            PageId=$Page.Id
            PageName=$Page.Name
            RequestedUrl=$Page.Url
            FirstStatus=$First.StatusCode
            FirstDurationMs=$First.DurationMs
            FirstBodyBytes=$First.BodyBytes
            RepeatStatus=$Second.StatusCode
            RepeatDurationMs=$Second.DurationMs
            RepeatBodyBytes=$Second.BodyBytes
            CacheControl=Get-HeaderValue -Headers $First.Headers -Name "Cache-Control"
            ETag=$ETag
            LastModified=$LastModified
            Vary=Get-HeaderValue -Headers $First.Headers -Name "Vary"
            Expires=Get-HeaderValue -Headers $First.Headers -Name "Expires"
            Age=Get-HeaderValue -Headers $First.Headers -Name "Age"
            ConditionalAttempted=($null -ne $Conditional)
            ConditionalStatus=$(if ($null -ne $Conditional) { $Conditional.StatusCode } else { "" })
            ConditionalDurationMs=$(if ($null -ne $Conditional) { $Conditional.DurationMs } else { "" })
            FirstFinalUrl=$First.FinalUrl
            RepeatFinalUrl=$Second.FinalUrl
            FirstRedirectChain=$First.RedirectChain
            RepeatRedirectChain=$Second.RedirectChain
            FirstError=$First.Error
            RepeatError=$Second.Error
        }

        $script:CacheRows.Add($CacheRow)

        # Extraction from captured response only.
        $Extraction = Get-PageExtraction `
            -Html ([string]$HtmlSource.Body) `
            -PageUrl $HtmlSource.FinalUrl `
            -PageId $Page.Id

        $Extraction |
            ConvertTo-Json -Depth 8 |
            Set-Content -LiteralPath (Join-Path $OutputRoot "extraction\$SafeId-extraction.json") -Encoding UTF8

        $ExtractionSummary = [pscustomobject]@{
            PageId=$Page.Id
            PageName=$Page.Name
            PageUrl=$Page.Url
            CaptureStatus=$HtmlSource.StatusCode
            CaptureBytes=$HtmlSource.BodyBytes
            Title=$Extraction.Title
            H1Count=$Extraction.H1Count
            H1=$Extraction.H1
            MainSource=$Extraction.MainSource
            MainTextLength=$Extraction.MainTextLength
            MainTextSample=$Extraction.MainText.Substring(0,[math]::Min(1200,$Extraction.MainText.Length))
            ParagraphSampleCount=$Extraction.ParagraphSamples.Count
            MainLinkCount=$Extraction.MainLinks.Count
            MainLinks=($Extraction.MainLinks | ConvertTo-Json -Depth 5 -Compress)
            BoilerplateSamples=($Extraction.BoilerplateSamples | ConvertTo-Json -Depth 5 -Compress)
            CtaSamples=($Extraction.CtaSamples -join " || ")
        }

        $script:ExtractionRows.Add($ExtractionSummary)

        # Security observations based on captured HTML response.
        $Security = Get-SecurityObservations `
            -ResponseResult $HtmlSource `
            -PageId $Page.Id `
            -PageUrl $Page.Url

        $Security |
            ConvertTo-Json -Depth 8 |
            Set-Content -LiteralPath (Join-Path $OutputRoot "security\$SafeId-security.json") -Encoding UTF8

        foreach ($HeaderObservation in $Security.HeaderObservations) {
            $script:SecurityRows.Add([pscustomobject]@{
                PageId=$Page.Id
                PageUrl=$Page.Url
                Control=$HeaderObservation.Header
                Status=$HeaderObservation.State
                ObservedValue=$HeaderObservation.Value
            })
        }

        $script:SecurityRows.Add([pscustomobject]@{
            PageId=$Page.Id
            PageUrl=$Page.Url
            Control="HTTPS"
            Status=$Security.Https
            ObservedValue=$Page.Url
        })

        $script:SecurityRows.Add([pscustomobject]@{
            PageId=$Page.Id
            PageUrl=$Page.Url
            Control="TLS certificate validation"
            Status=$Security.Tls
            ObservedValue=$Security.TlsPolicyErrors
        })

        $script:SecurityRows.Add([pscustomobject]@{
            PageId=$Page.Id
            PageUrl=$Page.Url
            Control="Mixed content"
            Status=$Security.MixedContentStatus
            ObservedValue=$Security.MixedContentSamples
        })

        $script:SecurityRows.Add([pscustomobject]@{
            PageId=$Page.Id
            PageUrl=$Page.Url
            Control="Sensitive pattern scan"
            Status=$Security.SensitivePatternStatus
            ObservedValue=($Security.SensitivePatternFindings | ConvertTo-Json -Compress)
        })

        $PageStatus = "CAPTURED"

        if ($HtmlSource.StatusCode -ne 200 -or $HtmlSource.BodyBytes -eq 0) {
            $PageStatus = "INCOMPLETE"
        }

        $script:PageRows.Add([pscustomobject]@{
            PageId=$Page.Id
            PageName=$Page.Name
            Url=$Page.Url
            SelectedFinalUrl=$HtmlSource.FinalUrl
            HTTPStatus=$HtmlSource.StatusCode
            BodyBytes=$HtmlSource.BodyBytes
            CaptureStatus=$PageStatus
            RawHtmlFile="html\$SafeId.html"
            FirstDurationMs=$First.DurationMs
            RepeatDurationMs=$Second.DurationMs
        })

        Write-Log "$($Page.Id): first=$($First.StatusCode), repeat=$($Second.StatusCode), bytes=$($HtmlSource.BodyBytes), extraction=$($Extraction.MainSource)"
    }

    # ------------------------- EXPORT REPORTS -------------------------

    $script:PageRows |
        Export-Csv -NoTypeInformation -Encoding UTF8 -LiteralPath (Join-Path $OutputRoot "PAGES-REPORT.csv")

    $script:RequestLog |
        Export-Csv -NoTypeInformation -Encoding UTF8 -LiteralPath (Join-Path $OutputRoot "REQUEST-LOG.csv")

    $script:CacheRows |
        Export-Csv -NoTypeInformation -Encoding UTF8 -LiteralPath (Join-Path $OutputRoot "CACHE-REPORT.csv")

    $script:ExtractionRows |
        Export-Csv -NoTypeInformation -Encoding UTF8 -LiteralPath (Join-Path $OutputRoot "EXTRACTION-REPORT.csv")

    $script:SecurityRows |
        Export-Csv -NoTypeInformation -Encoding UTF8 -LiteralPath (Join-Path $OutputRoot "SECURITY-OBSERVATIONS.csv")

    $AllData = [pscustomobject]@{
        GeneratedAt=(Get-Date).ToString("o")
        Computer=$env:COMPUTERNAME
        PowerShellVersion=$PSVersionTable.PSVersion.ToString()
        Scope="HTTPS only; rajtm.ir only; GET only; no login; no writes"
        TargetPages=$Pages
        PageResults=$script:PageRows
        RequestLog=$script:RequestLog
        Cache=$script:CacheRows
        Extraction=$script:ExtractionRows
        Security=$script:SecurityRows
    }

    $AllData |
        ConvertTo-Json -Depth 12 |
        Set-Content -LiteralPath (Join-Path $OutputRoot "B1-COMPLETE-RESULTS.json") -Encoding UTF8

    # Compact HTML overview.
    $PageHtml = $script:PageRows |
        ConvertTo-Html -Fragment -PreContent "<h2>Six page capture status</h2>"

    $CacheHtml = $script:CacheRows |
        ConvertTo-Html -Fragment -PreContent "<h2>Cache observations</h2>"

    $ExtractHtml = $script:ExtractionRows |
        Select-Object PageId,PageUrl,CaptureStatus,Title,H1Count,H1,MainSource,MainTextLength,MainLinkCount |
        ConvertTo-Html -Fragment -PreContent "<h2>Main content extraction</h2>"

    $SecurityHtml = $script:SecurityRows |
        ConvertTo-Html -Fragment -PreContent "<h2>Security observations</h2>"

    $ReportHtml = @"
<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Task 15 B1 Read-only Capture</title>
<style>
body{font-family:Segoe UI,Tahoma,Arial,sans-serif;margin:28px;color:#222}
h1,h2{color:#17324d}
table{border-collapse:collapse;width:100%;margin:12px 0 28px;font-size:12px}
th,td{border:1px solid #ccc;padding:6px;vertical-align:top;word-break:break-word}
th{background:#edf2f7}
.note{padding:12px;background:#f4f6f8;border-left:4px solid #557}
</style>
</head>
<body>
<h1>Task 15 - B1 / Activity 8</h1>
<p>Generated: $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")</p>
<div class="note">Read-only GET capture. No login, no server changes, no indexing requests, and no external redirects followed. Missing security headers are recorded as NOT OBSERVED, not automatically treated as defects.</div>
$PageHtml
$CacheHtml
$ExtractHtml
$SecurityHtml
</body>
</html>
"@

    Save-Text -Path (Join-Path $OutputRoot "B1-REPORT.html") -Content $ReportHtml

    # Summary with explicit limitations.
    $SuccessCount = @(
        $script:PageRows |
        Where-Object { $_.CaptureStatus -eq "CAPTURED" }
    ).Count

    $IncompleteCount = @(
        $script:PageRows |
        Where-Object { $_.CaptureStatus -ne "CAPTURED" }
    ).Count

    $FindingCount = @(
        $script:SecurityRows |
        Where-Object { $_.Status -eq "FINDING" }
    ).Count

    $NotObservedCount = @(
        $script:SecurityRows |
        Where-Object { $_.Status -eq "NOT OBSERVED" }
    ).Count

    $Summary = @"
TASK 15 - B1 / ACTIVITY 8
Generated: $(Get-Date -Format "o")
Computer: $env:COMPUTERNAME
PowerShell: $($PSVersionTable.PSVersion)
Scope: HTTPS GET-only, rajtm.ir only.

Pages expected: 6
Pages captured with HTTP 200 and non-empty HTML: $SuccessCount
Incomplete page captures: $IncompleteCount
Request records: $($script:RequestLog.Count)
Security rows marked FINDING: $FindingCount
Security rows marked NOT OBSERVED: $NotObservedCount

Important interpretation:
- A missing cache or security header is not automatically a defect.
- TLS validation is only PASS when the operating system/.NET certificate validation reports no policy errors.
- Mixed-content scan covers references visible in the captured HTML source; it is not a full browser-rendered scan.
- Sensitive-pattern scan is heuristic and limited to the explicit patterns in the script. It does not prove absence of all sensitive data.
- Main-content extraction is a lightweight HTML heuristic, not a browser DOM or JavaScript-rendered extraction.
- No active security testing, authentication testing, vulnerability scanning, or configuration testing was performed.
- Any blank/error/zero-byte capture must be reviewed as incomplete, never PASS.
- Redirects outside HTTPS://$BaseHost are recorded but not followed.

Files:
PAGES-REPORT.csv
REQUEST-LOG.csv
CACHE-REPORT.csv
EXTRACTION-REPORT.csv
SECURITY-OBSERVATIONS.csv
B1-COMPLETE-RESULTS.json
B1-REPORT.html
TARGET-PAGES.json
sitemap-response.xml
html\
headers\
extraction\
security\
logs\

No production changes were made by this script.
"@

    Save-Text -Path (Join-Path $OutputRoot "SUMMARY.txt") -Content $Summary

    # ZIP all evidence for transfer.
    $ZipPath = "$OutputRoot.zip"

    if (Test-Path -LiteralPath $ZipPath) {
        Remove-Item -LiteralPath $ZipPath -Force
    }

    Compress-Archive `
        -Path (Join-Path $OutputRoot "*") `
        -DestinationPath $ZipPath `
        -CompressionLevel Optimal

    Write-Log "B1 capture finished."
    Write-Log "Summary: $(Join-Path $OutputRoot 'SUMMARY.txt')"
    Write-Log "HTML report: $(Join-Path $OutputRoot 'B1-REPORT.html')"
    Write-Log "ZIP: $ZipPath"

    Write-Host ""
    Write-Host "================ B1 CAPTURE FINISHED ================" -ForegroundColor Green
    Write-Host "Output folder: $OutputRoot"
    Write-Host "ZIP file:      $ZipPath"
    Write-Host "Pages captured: $SuccessCount / 6"
    Write-Host "Incomplete:     $IncompleteCount"
    Write-Host "====================================================="
}
catch {
    $Fatal = $_.Exception.GetBaseException().Message

    Write-Log "FATAL ERROR: $Fatal"

    Save-Text -Path (Join-Path $OutputRoot "FATAL-ERROR.txt") -Content $Fatal

    Write-Host "The run stopped. Review FATAL-ERROR.txt and logs\run.log." -ForegroundColor Red
}
finally {
    if ($null -ne $script:HttpClient) {
        $script:HttpClient.Dispose()
    }

    if ($null -ne $Handler) {
        $Handler.Dispose()
    }
}
