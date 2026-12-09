# Known-good Inventory, SHA-256 and Restore — Status — 2026-12-02

**Source candidate:** `C:\\xampp\\htdocs\\rajtm`  
**Confirmation:** User confirmed this is the current local version used for the reported XAMPP tests.  
**Status:** A production restore was later reported successful and supported by written hosting-provider confirmation. The separate-copy Known-good restore test remains pending; no complete runtime checksum set has been established.

## 1. Required scope

Identify the complete runtime dependency set from the actual local tree. Expected core items include:

- `blog.php`
- `blogmaker/posts.json`
- All 11 article HTML files
- CSS, JavaScript, images and fonts required by Blog Hub/article rendering
- Relevant PHP include files and runtime configuration required to execute the hub
- Any access-control configuration required for the local test, excluding secrets and credentials

Do not assume the ZIP-only inventory is the complete dependency set: the dedicated Blog Hub ZIP does not contain all shared site assets.

## 2. Safety constraints

- Do not modify the source directory while preparing the manifest.
- Do not overwrite or delete the current local project.
- Do not copy passwords, tokens, private keys, production credentials or personal data into Git.
- Create the restore target as a separate disposable directory, not inside the original source tree.
- Do not perform any restore or write operation against Production.

## 3. Suggested PowerShell workflow

Run from the project root in PowerShell. First confirm the current directory:

```powershell
Set-Location "C:\xampp\htdocs\rajtm"
Get-Location
```

Check the core paths:

```powershell
Test-Path ".\blog.php"
Test-Path ".\blogmaker\posts.json"
```

List article HTML files and runtime assets before selecting the complete manifest:

```powershell
Get-ChildItem -Recurse -File |
  Where-Object {
    $_.FullName -match '\\blog\\' -or
    $_.Name -in @('blog.php','posts.json') -or
    $_.Extension -in @('.css','.js','.png','.jpg','.jpeg','.webp','.svg','.woff','.woff2')
  } |
  Select-Object FullName, Length
```

After reviewing the list and excluding secrets/non-runtime files, calculate SHA-256 for the selected files. Do not use a broad unreviewed recursive hash list as the final runtime manifest.

Example for a reviewed explicit file list:

```powershell
$files = @(
  ".\blog.php",
  ".\blogmaker\posts.json"
  # Add the verified article HTML and required runtime asset paths here.
)
$files | ForEach-Object {
  Get-FileHash -LiteralPath $_ -Algorithm SHA256
} | Select-Object Path, Algorithm, Hash |
  Export-Csv "$env:USERPROFILE\Desktop\task12-known-good-manifest.csv" -NoTypeInformation -Encoding UTF8
```

The example is intentionally incomplete until the actual runtime paths are reviewed. Do not treat it as a completed hash operation.

## 4. Restore test sequence

1. Freeze the reviewed file list and SHA-256 manifest.
2. Create a separate test directory, for example `$env:USERPROFILE\Desktop\Task12-Restore-Test`.
3. Copy the selected Known-good files into that directory while preserving relative paths.
4. Validate that the restore copy contains the expected file count and directory structure.
5. Compare the SHA-256 values of source and restored copies.
6. Configure only the minimum local test settings required; do not copy production secrets.
7. Run smoke tests against the restored copy: Blog Hub list, one full article, links, CSS/images, and pagination with JavaScript enabled.
8. Record exact commands, outputs, date, file counts and any failures in a dated evidence file.
9. Keep the original source directory untouched.

## 5. Acceptance criteria

Restore can be marked PASS only when all of the following are recorded:
- Reviewed runtime file inventory exists.
- SHA-256 manifest exists for the source set.
- Restore was performed to a separate copy.
- Source and restored-copy hashes match for every selected file.
- Smoke tests on the restored copy pass.
- Any excluded configuration/dependency is explicitly documented.

Until then the status remains **OPEN / NOT RUN**. A backup archive or a source ZIP by itself does not prove successful restoration.
