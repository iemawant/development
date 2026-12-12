# Task 15 / Item 14 — safe archive integrity + isolated extraction
# Windows PowerShell 5.1 compatible. Read-only against the source archive.
$ErrorActionPreference = "Stop"

$Archive = Join-Path $env:USERPROFILE "Downloads\backup-Dec-09-2026-1.tar.gz"
$Desktop = [Environment]::GetFolderPath("Desktop")
$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$Destination = Join-Path $Desktop ("Task15-Item14-Isolated-Restore-" + $Stamp)
$Expected = @(
    @{ Path = "domains/rajtm.ir/public_html/services.html"; Bytes = 15657; Sha256 = "A35A2D357BD7F3FA80E402F1174DCA94F843746AD821314EB15D27AADA97A77A" },
    @{ Path = "domains/rajtm.ir/public_html/cafe-restaurant.html"; Bytes = 16535; Sha256 = "0024E8D2B29A946056EFDE1FC778FAF8720FEC6165CB858104CA9E22D1C16432" },
    @{ Path = "domains/rajtm.ir/public_html/packages.html"; Bytes = 23855; Sha256 = "5AC37416C428B5A076AC0AF50B3CBCBCCD6B237CF20C28F581B35308DB48A7E3" },
    @{ Path = "domains/rajtm.ir/public_html/contact.html"; Bytes = 14529; Sha256 = "98537734F0548BFFDCAEDB49C3BF3A9EAF709805B1EC3C9530871C285E10B905" }
)

Write-Host "=== TASK 15 ITEM 14 — ARCHIVE PREFLIGHT + ISOLATED RESTORE ===" -ForegroundColor Cyan
if (-not (Test-Path -LiteralPath $Archive -PathType Leaf)) { throw "Archive not found: $Archive" }
if (Test-Path -LiteralPath $Destination) { throw "Destination already exists; refusing to overwrite: $Destination" }
$File = Get-Item -LiteralPath $Archive
$ArchiveHash = (Get-FileHash -LiteralPath $Archive -Algorithm SHA256).Hash
Write-Host ("Archive: {0}" -f $Archive)
Write-Host ("Compressed bytes: {0}" -f $File.Length)
Write-Host ("SHA256: {0}" -f $ArchiveHash)
Write-Host ("Local file timestamp (not provider creation time): {0:o}" -f $File.LastWriteTime)

$PythonExe = $null
$PythonArgs = @()
if (Get-Command py -ErrorAction SilentlyContinue) { $PythonExe = (Get-Command py).Source; $PythonArgs = @("-3") }
elseif (Get-Command python -ErrorAction SilentlyContinue) { $PythonExe = (Get-Command python).Source }
if (-not $PythonExe) { throw "Python 3 was not found. No extraction was attempted. Install/use Python 3, then rerun." }

$Helper = Join-Path $env:TEMP ("task15-item14-archive-" + $Stamp + ".py")
$Py = @'
import sys, json, tarfile, hashlib, shutil, pathlib, posixpath, traceback

archive = pathlib.Path(sys.argv[1])
destination = pathlib.Path(sys.argv[2])
expected = json.loads(sys.argv[3])
report_path = destination.parent / (destination.name + "-REPORT.json")
manifest_path = destination.parent / (destination.name + "-MANIFEST.csv")

def file_sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""): h.update(chunk)
    return h.hexdigest()

def fail(message, report=None):
    if report is None: report = {}
    report.update({"status":"BLOCKED", "error":message})
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps(report, indent=2, ensure_ascii=False))
    sys.exit(2)

try:
    if destination.exists(): fail("Destination already exists; refusing to overwrite.")
    destination.parent.mkdir(parents=True, exist_ok=True)
    records, seen = [], set()
    total_bytes = regular_count = directory_count = 0

    # Phase 1: read/decompress every regular member; validate names and types.
    with tarfile.open(archive, mode="r:gz") as tf:
        for member in tf:
            raw = member.name
            name = raw.replace("\\", "/")
            normalized = posixpath.normpath(name)
            parts = name.split("/")
            if (not name or name.startswith("/") or name.startswith("//")
                or (len(name) >= 2 and name[1] == ":")
                or normalized in (".", "..") or normalized.startswith("../")
                or any(part == ".." for part in parts)):
                fail("Unsafe archive path rejected: " + repr(raw))
            if normalized in seen: fail("Duplicate archive member path rejected: " + normalized)
            seen.add(normalized)
            if member.isdir():
                directory_count += 1
                records.append({"name":normalized, "type":"dir", "size":0})
            elif member.isfile():
                regular_count += 1
                if member.size < 0: fail("Negative member size: " + normalized)
                total_bytes += member.size
                source = tf.extractfile(member)
                if source is None: fail("Could not read archive member: " + normalized)
                digest, actual = hashlib.sha256(), 0
                while True:
                    chunk = source.read(1024 * 1024)
                    if not chunk: break
                    digest.update(chunk); actual += len(chunk)
                source.close()
                if actual != member.size: fail("Member length mismatch: " + normalized)
                records.append({"name":normalized, "type":"file", "size":actual, "sha256":digest.hexdigest()})
            else:
                fail("Non-regular archive entry rejected (link/device/special): " + normalized)

    usage = shutil.disk_usage(destination.parent)
    required = int(total_bytes * 1.25) + (512 * 1024 * 1024)
    if usage.free < required:
        fail("Insufficient free space: need uncompressed size + 25% + 512 MiB.",
             {"uncompressed_bytes":total_bytes, "free_bytes":usage.free, "required_bytes":required,
              "archive_members":len(records), "regular_files":regular_count, "directories":directory_count})

    destination.mkdir(parents=False, exist_ok=False)
    extracted = []
    record_by_name = {x["name"]:x for x in records if x["type"]=="file"}
    root = destination.resolve()
    # Sequential second pass; never use tar.extract() or trust archive paths.
    with tarfile.open(archive, mode="r:gz") as tf:
        for member in tf:
            name = posixpath.normpath(member.name.replace("\\", "/"))
            target = destination.joinpath(*name.split("/"))
            resolved = target.resolve()
            if resolved != root and root not in resolved.parents:
                fail("Resolved extraction path escaped destination: " + name)
            if member.isdir():
                target.mkdir(parents=True, exist_ok=True)
                continue
            rec = record_by_name.get(name)
            if rec is None or not member.isfile(): fail("Archive changed or member type differs: " + name)
            target.parent.mkdir(parents=True, exist_ok=True)
            source = tf.extractfile(member)
            if source is None: fail("Cannot read member during extraction: " + name)
            digest, written = hashlib.sha256(), 0
            with open(target, "xb") as out:
                while True:
                    chunk = source.read(1024 * 1024)
                    if not chunk: break
                    out.write(chunk); digest.update(chunk); written += len(chunk)
            source.close()
            if written != rec["size"] or digest.hexdigest() != rec["sha256"]:
                fail("Post-extraction verification mismatch: " + name)
            extracted.append({"path":name, "bytes":written, "sha256":digest.hexdigest()})

    expected_results = []
    by_name = {x["name"]:x for x in records if x["type"]=="file"}
    for item in expected:
        name = item["Path"]
        if name not in by_name:
            expected_results.append({"path":name,"result":"MISSING_FROM_ARCHIVE"}); continue
        target = destination.joinpath(*name.split("/"))
        actual_hash, actual_size = file_sha256(target), target.stat().st_size
        ok = actual_hash.upper() == item["Sha256"].upper() and actual_size == int(item["Bytes"])
        expected_results.append({"path":name,"bytes":actual_size,"sha256":actual_hash,
                                 "expected_sha256":item["Sha256"],"result":"PASS" if ok else "HASH_OR_SIZE_MISMATCH"})

    disk_files = [x for x in destination.rglob("*") if x.is_file()]
    disk_bytes = sum(x.stat().st_size for x in disk_files)
    with open(manifest_path, "w", encoding="utf-8", newline="") as f:
        f.write("relative_path,bytes,sha256\n")
        for item in extracted:
            f.write(json.dumps(item["path"], ensure_ascii=False) + "," + str(item["bytes"]) + "," + item["sha256"] + "\n")

    all_expected_pass = len(expected_results)==len(expected) and all(x["result"]=="PASS" for x in expected_results)
    report = {
        "status":"PASS" if all_expected_pass and len(disk_files)==regular_count and disk_bytes==total_bytes else "PARTIAL",
        "archive_name":archive.name, "archive_bytes":archive.stat().st_size,
        "archive_sha256":file_sha256(archive), "archive_listing_and_full_member_read":"PASS",
        "unsafe_paths_or_special_entries":"NONE_FOUND", "member_count":len(records),
        "regular_file_count":regular_count, "directory_count":directory_count,
        "uncompressed_regular_file_bytes":total_bytes, "extracted_regular_file_count":len(disk_files),
        "extracted_regular_file_bytes":disk_bytes, "expected_prechange_files":expected_results,
        "isolated_destination":str(destination), "manifest_path":str(manifest_path),
        "note":"Local isolated file extraction only. This does not validate live hosting restore, database import, mailbox usability, DNS, cron, permissions or application runtime."
    }
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps(report, indent=2, ensure_ascii=False))
    sys.exit(0 if report["status"]=="PASS" else 3)
except SystemExit:
    raise
except Exception as e:
    fail(type(e).__name__ + ": " + str(e), {"traceback":traceback.format_exc()})
'@

Set-Content -LiteralPath $Helper -Value $Py -Encoding UTF8
$ExpectedJson = ConvertTo-Json -InputObject $Expected -Depth 5 -Compress
Write-Host ""
Write-Host "Preflight reads and hashes every regular archive member before extraction." -ForegroundColor Yellow
Write-Host "Extraction target: $Destination" -ForegroundColor Yellow
Write-Host "Links, devices, special entries, duplicate paths and traversal paths cause a safe stop." -ForegroundColor Yellow
$Confirm = Read-Host "Type EXTRACT to proceed with isolated local extraction"
if ($Confirm -cne "EXTRACT") { Write-Host "Cancelled; no extraction performed." -ForegroundColor Yellow; exit 1 }
try { & $PythonExe @PythonArgs $Helper $Archive $Destination $ExpectedJson; $ExitCode = $LASTEXITCODE }
finally { if (Test-Path -LiteralPath $Helper) { Remove-Item -LiteralPath $Helper -Force } }
Write-Host ""
Write-Host ("Python exit code: {0}" -f $ExitCode)
Write-Host ("Report: {0}" -f (Join-Path $Desktop ((Split-Path $Destination -Leaf) + "-REPORT.json")))
Write-Host ("Manifest: {0}" -f (Join-Path $Desktop ((Split-Path $Destination -Leaf) + "-MANIFEST.csv")))
Write-Host "Never upload the extracted archive or any credentials/private keys to GitHub."
if ($ExitCode -ne 0) { throw "Full PASS not achieved; preserve the report and do not mark Item 14 complete." }
'