# Task 15 — Rendered H1 audit (read-only)
# Uses Chrome/Edge headless to execute page JavaScript and inspect the resulting DOM.
# Captures browser diagnostics if DOM output is unavailable. No website files/settings are modified.

$ErrorActionPreference = "Stop"
$targets = @(
    "https://rajtm.ir/demos/cherie/",
    "https://rajtm.ir/demos/classic/",
    "https://rajtm.ir/demos/khaneh-gard/",
    "https://rajtm.ir/demos/mahrokh/"
)

function Find-Browser {
    $candidates = @(
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "$env:ProgramFiles(x86)\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe",
        "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles(x86)\Microsoft\Edge\Application\msedge.exe",
        "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe"
    )
    foreach ($candidate in $candidates) {
        if (Test-Path $candidate) { return $candidate }
    }
    foreach ($name in @("chrome.exe", "msedge.exe")) {
        $cmd = Get-Command $name -ErrorAction SilentlyContinue
        if ($cmd) { return $cmd.Source }
    }
    return $null
}

$browser = Find-Browser
if (-not $browser) {
    throw "Chrome or Microsoft Edge was not found. Edit Find-Browser with the browser executable path."
}

Write-Host "BROWSER: $browser"
Write-Host "MODE: headless DOM inspection after JavaScript execution"
Write-Host "READ_ONLY: website files/settings are not modified"
Write-Host ""

$results = @()
foreach ($url in $targets) {
    Write-Host "========================================"
    Write-Host "URL: $url"
    $profile = Join-Path $env:TEMP ("task15-h1-" + [guid]::NewGuid().ToString("N"))
    $arguments = @(
        "--headless",
        "--disable-gpu",
        "--disable-dev-shm-usage",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-extensions",
        "--no-sandbox",
        "--virtual-time-budget=15000",
        "--dump-dom",
        "--user-data-dir=$profile",
        $url
    )

    try {
        $raw = @(& $browser @arguments 2>&1)
        $exitCode = $LASTEXITCODE
        $html = ($raw | Out-String)

        if ([string]::IsNullOrWhiteSpace($html) -or $html -notmatch '(?is)<html\b') {
            Write-Host "RENDER_RESULT: FAILED_TO_CAPTURE_DOM"
            Write-Host "BROWSER_EXIT_CODE: $exitCode"
            if ($raw.Count -gt 0) {
                Write-Host "BROWSER_DIAGNOSTIC:"
                $raw | Select-Object -Last 12 | ForEach-Object { Write-Host "$_" }
            } else {
                Write-Host "BROWSER_DIAGNOSTIC: (no stdout/stderr captured)"
            }
            $results += [pscustomobject]@{ URL=$url; H1Count=$null; H1Text=""; Result="CAPTURE_FAILED (exit $exitCode)" }
            continue
        }

        $h1Matches = [regex]::Matches($html, '(?is)<h1\b[^>]*>(.*?)</h1\s*>')
        $h1Texts = @(
            foreach ($match in $h1Matches) {
                $value = $match.Groups[1].Value
                $value = [regex]::Replace($value, '(?is)<script\b.*?</script\s*>', ' ')
                $value = [regex]::Replace($value, '(?is)<style\b.*?</style\s*>', ' ')
                $value = [regex]::Replace($value, '(?is)<[^>]+>', ' ')
                $value = [System.Net.WebUtility]::HtmlDecode($value)
                [regex]::Replace($value, '\s+', ' ').Trim()
            }
        )

        Write-Host "BROWSER_EXIT_CODE: $exitCode"
        Write-Host "RENDERED_H1_COUNT: $($h1Matches.Count)"
        if ($h1Texts.Count -gt 0) {
            for ($i = 0; $i -lt $h1Texts.Count; $i++) {
                Write-Host "H1[$($i + 1)]: $($h1Texts[$i])"
            }
        } else {
            Write-Host "H1_TEXT: (none found in rendered DOM)"
        }

        if ($h1Matches.Count -eq 1 -and $h1Texts[0]) { $result = "PASS_ONE_RENDERED_H1" }
        elseif ($h1Matches.Count -eq 0) { $result = "MISSING_RENDERED_H1" }
        elseif ($h1Matches.Count -gt 1) { $result = "MULTIPLE_RENDERED_H1" }
        else { $result = "EMPTY_RENDERED_H1" }

        Write-Host "RESULT: $result"
        $results += [pscustomobject]@{
            URL=$url; H1Count=$h1Matches.Count; H1Text=($h1Texts -join " | "); Result=$result
        }
    }
    finally {
        if (Test-Path $profile) {
            Remove-Item $profile -Recurse -Force -ErrorAction SilentlyContinue
        }
    }
}

Write-Host ""
Write-Host "========== SUMMARY =========="
$results | Format-Table -AutoSize -Wrap
Write-Host ""
Write-Host "NOTE: Checks rendered H1 elements, not visual prominence, semantic quality, or HTTP status."
Write-Host "CAPTURE_FAILED means the browser did not provide parseable DOM; it is not an H1 failure."
Write-Host "Inspect any missing/multiple result in a normal browser before changing production."
