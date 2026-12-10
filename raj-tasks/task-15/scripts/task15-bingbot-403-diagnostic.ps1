[CmdletBinding()]
param(
    [string]$BaseUrl = "https://rajtm.ir",
    [string]$OutputDirectory = (Join-Path ([Environment]::GetFolderPath("Desktop")) "Task15-Bingbot-403"),
    [int]$DelaySeconds = 2,
    [int]$TimeoutSeconds = 20
)

$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

if ($DelaySeconds -lt 1 -or $DelaySeconds -gt 10) {
    throw "DelaySeconds must be between 1 and 10."
}
if ($TimeoutSeconds -lt 5 -or $TimeoutSeconds -gt 60) {
    throw "TimeoutSeconds must be between 5 and 60."
}

$BaseUrl = $BaseUrl.TrimEnd("/")
$null = [Uri]$BaseUrl
New-Item -ItemType Directory -Path $OutputDirectory -Force | Out-Null

$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$csvPath = Join-Path $OutputDirectory "bingbot-ua-results-$stamp.csv"
$txtPath = Join-Path $OutputDirectory "bingbot-ua-run-$stamp.txt"

$targets = @(
    @{ Name = "Homepage"; Url = "$BaseUrl/" },
    @{ Name = "Robots";   Url = "$BaseUrl/robots.txt" },
    @{ Name = "Sitemap";  Url = "$BaseUrl/sitemap.xml" }
)

$userAgents = @(
    @{
        Name = "Browser-Chrome-Windows"
        Value = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36"
    },
    @{
        Name = "Bingbot"
        Value = "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)"
    },
    @{
        Name = "Googlebot"
        Value = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
    }
)

$results = New-Object System.Collections.Generic.List[object]
$runStart = (Get-Date).ToUniversalTime().ToString("o")

foreach ($target in $targets) {
    foreach ($agent in $userAgents) {
        $started = (Get-Date).ToUniversalTime()
        $request = $null
        $response = $null
        $status = $null
        $description = ""
        $location = ""
        $server = ""
        $retryAfter = ""
        $contentType = ""
        $bodyBytes = 0
        $bodySha256 = ""
        $errorText = ""

        try {
            $request = [System.Net.HttpWebRequest]::Create($target.Url)
            $request.Method = "GET"
            $request.UserAgent = $agent.Value
            $request.Accept = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
            $request.Timeout = $TimeoutSeconds * 1000
            $request.ReadWriteTimeout = $TimeoutSeconds * 1000
            $request.AllowAutoRedirect = $false
            $request.KeepAlive = $false
            $request.Proxy = [System.Net.WebRequest]::DefaultWebProxy
            if ($request.Proxy) {
                $request.Proxy.Credentials = [System.Net.CredentialCache]::DefaultCredentials
            }

            try {
                $response = [System.Net.HttpWebResponse]$request.GetResponse()
            }
            catch [System.Net.WebException] {
                if ($_.Exception.Response) {
                    $response = [System.Net.HttpWebResponse]$_.Exception.Response
                }
                else {
                    throw
                }
            }

            $status = [int]$response.StatusCode
            $description = [string]$response.StatusDescription
            $location = [string]$response.Headers["Location"]
            $server = [string]$response.Headers["Server"]
            $retryAfter = [string]$response.Headers["Retry-After"]
            $contentType = [string]$response.ContentType

            $stream = $response.GetResponseStream()
            if ($stream) {
                $memory = New-Object System.IO.MemoryStream
                $stream.CopyTo($memory)
                $bytes = $memory.ToArray()
                $bodyBytes = $bytes.Length
                $sha = [System.Security.Cryptography.SHA256]::Create()
                $hashBytes = $sha.ComputeHash($bytes)
                $bodySha256 = ([BitConverter]::ToString($hashBytes)).Replace("-", "").ToLowerInvariant()
                $sha.Dispose()
                $memory.Dispose()
                $stream.Dispose()
            }
        }
        catch {
            $errorText = $_.Exception.Message
            if ($_.Exception.Response -and $_.Exception.Response.StatusCode) {
                $status = [int]$_.Exception.Response.StatusCode
            }
        }
        finally {
            if ($response) { $response.Close() }
        }

        $finished = (Get-Date).ToUniversalTime()
        $elapsed = [Math]::Round(($finished - $started).TotalMilliseconds, 0)

        $results.Add([pscustomobject]@{
            TimestampUtc = $started.ToString("o")
            FinishedUtc = $finished.ToString("o")
            Target = $target.Name
            URL = $target.Url
            UserAgent = $agent.Name
            HTTPStatus = $status
            StatusDescription = $description
            RedirectLocation = $location
            Server = $server
            RetryAfter = $retryAfter
            ContentType = $contentType
            BodyBytes = $bodyBytes
            BodySHA256 = $bodySha256
            ElapsedMs = $elapsed
            Error = $errorText
        })

        Write-Host ("[{0}] {1,-8} {2,-26} HTTP={3} ms={4}" -f $finished.ToString("HH:mm:ss"), $target.Name, $agent.Name, $status, $elapsed)
        Start-Sleep -Seconds $DelaySeconds
    }
}

$results | Export-Csv -Path $csvPath -NoTypeInformation -Encoding UTF8

$lines = New-Object System.Collections.Generic.List[string]
$lines.Add("Task 15 Bingbot controlled User-Agent comparison")
$lines.Add("StartedUtc=$runStart")
$lines.Add("FinishedUtc=$((Get-Date).ToUniversalTime().ToString('o'))")
$lines.Add("BaseUrl=$BaseUrl")
$lines.Add("DelaySeconds=$DelaySeconds")
$lines.Add("TimeoutSeconds=$TimeoutSeconds")
$lines.Add("Requests=$($results.Count)")
$lines.Add("Note=User-Agent simulation only; this does NOT prove the request originated from Microsoft's Bingbot IP ranges.")
$lines.Add("Note=No hosting, WAF, CDN, DNS, robots.txt, or Production settings were changed.")
$lines.Add("CSV=$csvPath")
$lines.Add("")
$lines.Add(($results | Format-Table TimestampUtc,Target,UserAgent,HTTPStatus,RedirectLocation,Server,ElapsedMs,Error -AutoSize | Out-String))
$lines | Set-Content -Path $txtPath -Encoding UTF8

Write-Host ""
Write-Host "Completed. No configuration was changed."
Write-Host "CSV: $csvPath"
Write-Host "TXT: $txtPath"
