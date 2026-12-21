# SUPERSEDED — DO NOT RUN (2026-12-21)
# This patch script was generated from the outdated nested source snapshot `21-DEC-in-progress/raj-inustrial-source/`.
# The current source package has already been updated; see `evidence/A2-SOURCE-AUDIT-2026-12-21-UPDATED.md`.
# Running this script would apply obsolete canonical changes. It is retained for historical audit only.

[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$SourceRoot,

    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$OutputRoot
)

$ErrorActionPreference = "Stop"

$sourceFull = [System.IO.Path]::GetFullPath($SourceRoot).TrimEnd('\')
$outputFull = [System.IO.Path]::GetFullPath($OutputRoot).TrimEnd('\')
$sourcePrefix = $sourceFull + '\'
$outputPrefix = $outputFull + '\'

if (-not (Test-Path -LiteralPath $sourceFull -PathType Container)) {
    throw "SourceRoot does not exist or is not a directory: $sourceFull"
}
if (Test-Path -LiteralPath $outputFull) {
    throw "OutputRoot already exists. Choose a new empty destination; the script never overwrites an existing output."
}
if ($outputFull.StartsWith($sourcePrefix, [System.StringComparison]::OrdinalIgnoreCase) -or
    $sourceFull.StartsWith($outputPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw "SourceRoot and OutputRoot must be separate, non-nested directories."
}

$manifestPath = Join-Path $PSScriptRoot "evidence\A2-SOURCE-PATCH-MANIFEST-2026-12-21.csv"
if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) {
    throw "Manifest not found: $manifestPath"
}

$manifest = @(Import-Csv -LiteralPath $manifestPath -Encoding UTF8)
if ($manifest.Count -ne 73) {
    throw "Expected exactly 73 approved A2 rows; found $($manifest.Count). No files were changed."
}

# Copy the complete source tree first. All edits happen only in this output copy.
New-Item -ItemType Directory -Path $outputFull | Out-Null
Get-ChildItem -LiteralPath $sourceFull -Force | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination $outputFull -Recurse -Force
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$results = New-Object System.Collections.Generic.List[object]
$oldBase = "https://rajindustrial.ir"
$newBase = "https://rajtm.ir/demos/raj-industrial"
$expectedBasePath = "/demos/raj-industrial"

foreach ($row in $manifest) {
    $uri = [System.Uri]$row.source_url
    if (-not $uri.AbsolutePath.StartsWith($expectedBasePath, [System.StringComparison]::Ordinal)) {
        throw "Unexpected source URL path for $($row.finding_id): $($row.source_url)"
    }

    $route = $uri.AbsolutePath.Substring($expectedBasePath.Length)
    if ([string]::IsNullOrWhiteSpace($route) -or $route -eq "/") {
        $relativeFile = "index.html"
    }
    else {
        $relativeFile = $route.Trim('/').Replace('/', '\') + '\index.html'
    }

    $targetFile = Join-Path $outputFull $relativeFile
    if (-not (Test-Path -LiteralPath $targetFile -PathType Leaf)) {
        throw "Mapped source file is missing for $($row.finding_id): $relativeFile"
    }

    $before = [System.IO.File]::ReadAllText($targetFile, [System.Text.Encoding]::UTF8)
    $beforeHash = (Get-FileHash -LiteralPath $targetFile -Algorithm SHA256).Hash

    $after = $before.Replace($oldBase, $newBase)

    $canonicalPattern = '(?is)<link\b(?=[^>]*\brel=["'']canonical["''])[^>]*>'
    $canonicalMatches = [System.Text.RegularExpressions.Regex]::Matches($after, $canonicalPattern)
    if ($canonicalMatches.Count -ne 1) {
        throw "Expected exactly one canonical tag for $($row.finding_id) in $relativeFile; found $($canonicalMatches.Count)"
    }

    $oldTag = $canonicalMatches[0].Value
    $newTag = '<link rel="canonical" href="' + $row.expected_canonical + '">'
    $after = $after.Replace($oldTag, $newTag)

    $verifyCanonical = [System.Text.RegularExpressions.Regex]::Matches($after, $canonicalPattern)
    if ($verifyCanonical.Count -ne 1 -or $verifyCanonical[0].Value -notmatch [regex]::Escape($row.expected_canonical)) {
        throw "Canonical post-check failed for $($row.finding_id) in $relativeFile"
    }

    if ($after.Contains($oldBase)) {
        throw "Legacy-domain reference remains in mapped page $relativeFile"
    }

    $h1Count = [System.Text.RegularExpressions.Regex]::Matches($after, '(?is)<h1\b').Count
    if ($h1Count -ne 1) {
        throw "H1 invariant failed for $($row.finding_id) in $relativeFile; expected 1, found $h1Count"
    }

    [System.IO.File]::WriteAllText($targetFile, $after, $utf8NoBom)
    $afterHash = (Get-FileHash -LiteralPath $targetFile -Algorithm SHA256).Hash

    $results.Add([pscustomobject]@{
        finding_id = $row.finding_id
        relative_file = $relativeFile
        expected_canonical = $row.expected_canonical
        h1_count = $h1Count
        legacy_domain_remaining = $false
        sha256_before = $beforeHash
        sha256_after = $afterHash
    })
}

# Align central deployment configuration with the approved subdirectory.
$configPath = Join-Path $outputFull "config\site-config.js"
if (-not (Test-Path -LiteralPath $configPath -PathType Leaf)) {
    throw "Central config is missing: config\site-config.js"
}
$configBefore = [System.IO.File]::ReadAllText($configPath, [System.Text.Encoding]::UTF8)
$configAfter = $configBefore
$configAfter = $configAfter.Replace('siteUrl: "https://rajindustrial.ir"', 'siteUrl: "https://rajtm.ir/demos/raj-industrial"')
$configAfter = $configAfter.Replace('basePath: ""', 'basePath: "/demos/raj-industrial"')
$configAfter = $configAfter.Replace('phpContactEndpoint: "/api/contact.php"', 'phpContactEndpoint: "/demos/raj-industrial/api/contact.php"')
$configAfter = $configAfter.Replace('phpStatusEndpoint: "/api/contact.php?action=status"', 'phpStatusEndpoint: "/demos/raj-industrial/api/contact.php?action=status"')

if ($configAfter -eq $configBefore) {
    throw "No expected deployment settings were changed in config\site-config.js; inspect the source version before proceeding."
}
if ($configAfter.Contains('siteUrl: "https://rajindustrial.ir"')) {
    throw "Legacy siteUrl remains in config\site-config.js"
}
[System.IO.File]::WriteAllText($configPath, $configAfter, $utf8NoBom)

# Reconcile local href/src targets across the copied HTML package.
$linkResults = New-Object System.Collections.Generic.List[object]
$htmlFiles = @(Get-ChildItem -LiteralPath $outputFull -Recurse -File -Filter "*.html")
foreach ($htmlFile in $htmlFiles) {
    $pageRelative = $htmlFile.FullName.Substring($outputFull.Length).TrimStart('\')
    $pageText = [System.IO.File]::ReadAllText($htmlFile.FullName, [System.Text.Encoding]::UTF8)
    $pageUri = [System.Uri]::new("https://local.invalid/" + $pageRelative.Replace('\', '/'))
    $references = [System.Text.RegularExpressions.Regex]::Matches($pageText, '(?is)\b(?:href|src)\s*=\s*(["''])(.*?)\1')

    foreach ($reference in $references) {
        $rawValue = [System.Net.WebUtility]::HtmlDecode($reference.Groups[2].Value).Trim()
        if ([string]::IsNullOrWhiteSpace($rawValue)) { continue }

        $attribute = if ($reference.Value -match '^(?i)\s*src') { "src" } else { "href" }
        $status = ""
        $resolvedPath = ""

        if ($rawValue -match '^(?i)(https?:)?//') {
            if ($rawValue -match '^https?://rajindustrial\.ir(?:/|$)') {
                $status = "LEGACY_HOST_REFERENCE"
            } else {
                $status = "EXTERNAL_URL"
            }
        }
        elseif ($rawValue -match '^(?i)(mailto:|tel:|javascript:|data:)') {
            $status = "NON_HTTP_REFERENCE"
        }
        elseif ($rawValue.StartsWith("#") -or $rawValue.StartsWith("?")) {
            $status = "SAME_PAGE_REFERENCE"
        }
        elseif ($rawValue.StartsWith("/")) {
            $status = "ROOT_RELATIVE_HOST_DEPENDENCY"
            $resolvedPath = $rawValue
        }
        else {
            $pathPart = ($rawValue -split '[?#]', 2)[0]
            if ([string]::IsNullOrWhiteSpace($pathPart)) {
                $status = "SAME_PAGE_REFERENCE"
            } else {
                try {
                    $targetUri = [System.Uri]::new($pageUri, $pathPart)
                    $relativeTarget = [System.Uri]::UnescapeDataString($targetUri.AbsolutePath).TrimStart('/').Replace('/', '\')
                    if ([string]::IsNullOrWhiteSpace($relativeTarget) -or $relativeTarget.EndsWith('\')) {
                        $relativeTarget = Join-Path $relativeTarget "index.html"
                    } elseif ([string]::IsNullOrEmpty([System.IO.Path]::GetExtension($relativeTarget))) {
                        $relativeTarget = Join-Path $relativeTarget "index.html"
                    }
                    $resolvedPath = $relativeTarget
                    $targetFile = Join-Path $outputFull $relativeTarget
                    if (Test-Path -LiteralPath $targetFile -PathType Leaf) {
                        $status = "LOCAL_TARGET_EXISTS"
                    } else {
                        $status = "LOCAL_TARGET_MISSING"
                    }
                } catch {
                    $status = "URL_RESOLUTION_ERROR"
                }
            }
        }

        $linkResults.Add([pscustomobject]@{
            source_html = $pageRelative
            attribute = $attribute
            reference = $rawValue
            resolved_path = $resolvedPath
            status = $status
        })
    }
}

$linkAuditPath = Join-Path $outputFull "A2-LOCAL-LINK-AUDIT.csv"
$linkResults | Export-Csv -LiteralPath $linkAuditPath -NoTypeInformation -Encoding UTF8
$linkCounts = $linkResults | Group-Object -Property status | ForEach-Object { "$($_.Name)=$($_.Count)" }

$resultsPath = Join-Path $outputFull "A2-LOCAL-PATCH-RESULTS.csv"
$results | Export-Csv -LiteralPath $resultsPath -NoTypeInformation -Encoding UTF8

$summary = @"
A2 local source patch output

Approved mapped HTML pages processed: $($results.Count)
Central config updated: config/site-config.js
Local HTML link audit rows: $($linkResults.Count)
Local link audit: A2-LOCAL-LINK-AUDIT.csv
Link status counts: $($linkCounts -join "; ")

This script copied the source tree and modified only the output copy.
Original source files were not edited.

Intentionally unchanged pending scope/owner disposition:
- sitemap.xml (74 URLs; one URL is absent from the 73-row A2 matrix)
- robots.txt (its sitemap directive still points to the legacy host)
- en/insights/structuring-technical-product-catalogues-b2b/index.html (not present in the 73-row A2 matrix)
- 404.html and en/404.html (outside the 73-row A2 matrix)

Rollback: delete this output directory. The supplied source directory remains the untouched baseline.
No upload, deployment, redirect, or production action is performed by this script.
"@
[System.IO.File]::WriteAllText((Join-Path $outputFull "A2-LOCAL-PATCH-README.txt"), $summary, $utf8NoBom)

Write-Host "Local patch copy created successfully."
Write-Host "Mapped HTML files processed: $($results.Count)"
Write-Host "Output: $outputFull"
Write-Host "Results manifest: $resultsPath"
Write-Host "Local link audit: $linkAuditPath"
Write-Host "The source directory was not modified."
