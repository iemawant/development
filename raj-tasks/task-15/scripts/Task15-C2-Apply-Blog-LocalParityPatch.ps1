#requires -Version 5.1
<#
Task 15 / C2
Purpose:
  - Align the local Source and Preview blog.php files on the first-rendered
    article image priority rule.
  - Remove stale inline goToPage() handlers; pagination already uses
    addEventListener handlers inside its own closure.
Safety:
  - Local XAMPP paths only. No HTTP requests, no Production path, no deploy.
  - Creates timestamped Desktop backups before writing.
  - Validates PHP syntax and rolls both files back if validation fails.
Run only in Administrator Windows PowerShell 5.1.
#>

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$sourcePath  = 'C:/xampp/htdocs/rajtm/blog.php'
$previewPath = 'C:/xampp/htdocs/rajtm-local/blog.php'
$phpExe      = 'C:/xampp/php/php.exe'

foreach ($required in @($sourcePath, $previewPath, $phpExe)) {
    if (-not (Test-Path -LiteralPath $required -PathType Leaf)) {
        throw "Required local file not found: $required"
    }
}

$allowedRoots = @(
    ([System.IO.Path]::GetFullPath('C:/xampp/htdocs/rajtm') + [System.IO.Path]::DirectorySeparatorChar),
    ([System.IO.Path]::GetFullPath('C:/xampp/htdocs/rajtm-local') + [System.IO.Path]::DirectorySeparatorChar)
)
foreach ($target in @($sourcePath, $previewPath)) {
    $full = [System.IO.Path]::GetFullPath($target)
    if (-not ($allowedRoots | Where-Object { $full.StartsWith($_, [System.StringComparison]::OrdinalIgnoreCase) })) {
        throw "Refusing unexpected target path: $full"
    }
}

$desktop = [Environment]::GetFolderPath('Desktop')
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backupRoot = Join-Path $desktop "Task15-C2-Blog-LocalPatch-Backup-$stamp"
New-Item -ItemType Directory -Path $backupRoot -Force | Out-Null

function Read-Utf8File {
    param([Parameter(Mandatory=$true)][string]$Path)
    $bytes = [System.IO.File]::ReadAllBytes($Path)
    $hasBom = ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF)
    $offset = if ($hasBom) { 3 } else { 0 }
    $content = [System.Text.Encoding]::UTF8.GetString($bytes, $offset, $bytes.Length - $offset)
    $crlf = [string][char]13 + [string][char]10
    $newline = if ($content.Contains($crlf)) { $crlf } else { [string][char]10 }
    return @{ Content = $content; HasBom = $hasBom; Newline = $newline }
}

function Write-Utf8File {
    param(
        [Parameter(Mandatory=$true)][string]$Path,
        [Parameter(Mandatory=$true)][string]$Content,
        [Parameter(Mandatory=$true)][bool]$HasBom
    )
    $encoding = New-Object System.Text.UTF8Encoding($HasBom)
    [System.IO.File]::WriteAllText($Path, $Content, $encoding)
}

function Replace-ExactlyOne {
    param(
        [Parameter(Mandatory=$true)][string]$Content,
        [Parameter(Mandatory=$true)][string]$Old,
        [Parameter(Mandatory=$true)][string]$New,
        [Parameter(Mandatory=$true)][string]$Description
    )
    $count = ([regex]::Matches($Content, [regex]::Escape($Old))).Count
    if ($count -eq 1) { return $Content.Replace($Old, $New) }
    if ($count -eq 0 -and $Content.Contains($New)) { return $Content }
    throw "$Description expected exactly one old pattern or one already-patched pattern; old count=$count"
}

function Convert-BlogFile {
    param(
        [Parameter(Mandatory=$true)][string]$Path,
        [Parameter(Mandatory=$true)][string]$Content,
        [Parameter(Mandatory=$true)][string]$Newline
    )

    $oldLoop = '<?php foreach ($posts as $post): ?>'
    $indexedLoop = '<?php foreach ($posts as $postIndex => $post): ?>'
    $firstKeyLine = '<?php $firstPostKey = array_key_first($posts); ?>'

    if ($Content.Contains($oldLoop)) {
        $replacement = $firstKeyLine + $Newline + '    ' + $indexedLoop
        $Content = Replace-ExactlyOne -Content $Content -Old $oldLoop -New $replacement -Description "$Path loop"
    }
    elseif ($Content.Contains($indexedLoop) -and -not $Content.Contains($firstKeyLine)) {
        $Content = Replace-ExactlyOne -Content $Content -Old $indexedLoop -New ($firstKeyLine + $Newline + '    ' + $indexedLoop) -Description "$Path indexed loop"
    }
    elseif (-not ($Content.Contains($indexedLoop) -and $Content.Contains($firstKeyLine))) {
        throw "Unrecognized Blog foreach structure in $Path. No write performed."
    }

    $oldLazyImage = '<img src="<?= htmlspecialchars($post[''image''], ENT_QUOTES, ''UTF-8'') ?>" alt="<?= htmlspecialchars($post[''title''] ?? '''', ENT_QUOTES, ''UTF-8'') ?>" loading="lazy">'
    $oldIndexZeroImage = '<img src="<?= htmlspecialchars($post[''image''], ENT_QUOTES, ''UTF-8'') ?>" alt="<?= htmlspecialchars($post[''title''] ?? '''', ENT_QUOTES, ''UTF-8'') ?>" loading="<?= $postIndex === 0 ? ''eager'' : ''lazy'' ?>"<?= $postIndex === 0 ? '' fetchpriority="high"'' : '''' ?>>'
    $newImage = '<img src="<?= htmlspecialchars($post[''image''], ENT_QUOTES, ''UTF-8'') ?>" alt="<?= htmlspecialchars($post[''title''] ?? '''', ENT_QUOTES, ''UTF-8'') ?>" loading="<?= $postIndex === $firstPostKey ? ''eager'' : ''lazy'' ?>"<?= $postIndex === $firstPostKey ? '' fetchpriority="high"'' : '''' ?>>'

    if ($Content.Contains($oldLazyImage)) {
        $Content = Replace-ExactlyOne -Content $Content -Old $oldLazyImage -New $newImage -Description "$Path image priority"
    }
    elseif ($Content.Contains($oldIndexZeroImage)) {
        $Content = Replace-ExactlyOne -Content $Content -Old $oldIndexZeroImage -New $newImage -Description "$Path indexed image priority"
    }
    elseif (-not $Content.Contains($newImage)) {
        throw "Unrecognized Blog image markup in $Path. No write performed."
    }

    $Content = $Content.Replace(' onclick="goToPage(currentPage - 1)"', '')
    $Content = $Content.Replace(' onclick="goToPage(currentPage + 1)"', '')

    if ($Content -match 'onclick\s*=\s*"goToPage\(') { throw "Stale inline goToPage handler remains in $Path." }
    if (-not $Content.Contains('$postIndex === $firstPostKey')) { throw "First-post priority expression missing in $Path." }
    if (-not $Content.Contains('fetchpriority="high"')) { throw "fetchpriority high expression missing in $Path." }
    if (-not $Content.Contains('addEventListener("click"')) { throw "Expected pagination event listeners missing in $Path." }

    return $Content
}

$sourceState = Read-Utf8File -Path $sourcePath
$previewState = Read-Utf8File -Path $previewPath
$sourceNew = Convert-BlogFile -Path $sourcePath -Content $sourceState.Content -Newline $sourceState.Newline
$previewNew = Convert-BlogFile -Path $previewPath -Content $previewState.Content -Newline $previewState.Newline

$sourceBackup = Join-Path $backupRoot 'source-blog.php'
$previewBackup = Join-Path $backupRoot 'preview-blog.php'
Copy-Item -LiteralPath $sourcePath -Destination $sourceBackup
Copy-Item -LiteralPath $previewPath -Destination $previewBackup

$writeStarted = $false
try {
    $writeStarted = $true
    Write-Utf8File -Path $sourcePath -Content $sourceNew -HasBom $sourceState.HasBom
    Write-Utf8File -Path $previewPath -Content $previewNew -HasBom $previewState.HasBom

    foreach ($target in @($sourcePath, $previewPath)) {
        $lint = & $phpExe -l $target 2>&1
        $exitCode = $LASTEXITCODE
        Write-Host ([Environment]::NewLine + "PHP LINT: $target")
        $lint | ForEach-Object { Write-Host $_ }
        if ($exitCode -ne 0) { throw "PHP syntax validation failed for $target (exit=$exitCode)" }
    }

    $sourceHash = (Get-FileHash -LiteralPath $sourcePath -Algorithm SHA256).Hash
    $previewHash = (Get-FileHash -LiteralPath $previewPath -Algorithm SHA256).Hash

    Write-Host ([Environment]::NewLine + 'PATCH RESULT: PASS')
    Write-Host "Source SHA256 : $sourceHash"
    Write-Host "Preview SHA256: $previewHash"
    if ($sourceHash -eq $previewHash) {
        Write-Host 'SOURCE/PREVIEW BYTE PARITY: PASS'
    }
    else {
        Write-Warning 'Source and Preview hashes still differ. Do not report byte parity; inspect the remaining diff.'
    }
    Write-Host "Backup directory: $backupRoot"
    Write-Host 'Scope: only the two local blog.php files listed in this script.'
    Write-Host 'Production, Apache, Hosts, Toolbar JS/CSS, and remote URLs were not modified.'
}
catch {
    if ($writeStarted) {
        Copy-Item -LiteralPath $sourceBackup -Destination $sourcePath -Force
        Copy-Item -LiteralPath $previewBackup -Destination $previewPath -Force
        Write-Warning "Patch validation failed. Both Blog files were restored from: $backupRoot"
    }
    throw
}
