#!/usr/bin/env python3
"""Safely extract and verify the Dec-03 Task 15 backup in an isolated WSL directory."""
import csv, hashlib, json, os, posixpath, shutil, stat, sys, tarfile
from pathlib import Path, PurePosixPath

ARCHIVE = Path("/mnt/c/Users/Rayaneh Pardaz/Downloads/backup-Dec-03-2026-1.tar.gz")
EXPECTED_ARCHIVE_SHA256 = "e8893e9ef9c6435a48fb4d67af852a9ede4d199923f85a72bea67bc9818162b6"
DEST = Path.home() / "task15-item14-dec03-isolated-restore-20261212"
REPORT = Path.home() / "task15-item14-dec03-restore-report.json"
MANIFEST = Path.home() / "task15-item14-dec03-restore-manifest.csv"

EXPECTED = {
    "domains/rajtm.ir/public_html/services.html": ("A35A2D357BD7F3FA80E402F1174DCA94F843746AD821314EB15D27AADA97A77A", 15657),
    "domains/rajtm.ir/public_html/cafe-restaurant.html": ("0024E8D2B29A946056EFDE1FC778FAF8720FEC6165CB858104CA9E22D1C16432", 16535),
    "domains/rajtm.ir/public_html/packages.html": ("5AC37416C428B5A076AC0AF50B3CBCBCCD6B237CF20C28F581B35308DB48A7E3", 23855),
    "domains/rajtm.ir/public_html/contact.html": ("98537734F0548BFFDCAEDB49C3BF3A9EAF709805B1EC3C9530871C285E10B905", 14529),
}

def sha256_file(p):
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(8 * 1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

def safe_rel(name):
    if not name or "\x00" in name or "\\" in name or name.startswith("/"):
        raise ValueError(f"Unsafe member path: {name!r}")
    p = PurePosixPath(name)
    if not p.parts or any(x in ("", ".", "..") for x in p.parts):
        raise ValueError(f"Unsafe member path: {name!r}")
    return Path(*p.parts)

def inside(root, candidate):
    try:
        candidate.resolve(strict=False).relative_to(root.resolve())
        return True
    except ValueError:
        return False

def main():
    if not ARCHIVE.is_file():
        raise FileNotFoundError(ARCHIVE)
    if DEST.exists():
        raise FileExistsError(f"Refusing to overwrite existing destination: {DEST}")
    size = ARCHIVE.stat().st_size
    print("ARCHIVE_BYTES =", size)
    actual_archive_hash = sha256_file(ARCHIVE)
    print("ARCHIVE_SHA256 =", actual_archive_hash)
    if actual_archive_hash != EXPECTED_ARCHIVE_SHA256:
        raise RuntimeError("Archive SHA-256 does not match the recorded Dec-03 artifact")

    report = {"archive": str(ARCHIVE), "archive_bytes": size,
              "archive_sha256": actual_archive_hash, "destination": str(DEST),
              "status": "FAILED", "regular_files": 0, "verified_files": 0,
              "verified_bytes": 0, "directories": 0, "symlinks": [],
              "special_entries": 0, "four_reference_results": {}}
    rows = []
    with tarfile.open(ARCHIVE, "r:gz") as tar:
        members = tar.getmembers()
        report["member_count"] = len(members)
        seen = set()
        regular, dirs, links = [], [], []
        for m in members:
            rel = safe_rel(m.name.rstrip("/"))
            key = rel.as_posix()
            if key in seen:
                raise RuntimeError(f"Duplicate normalized path: {key}")
            seen.add(key)
            if m.isfile():
                regular.append((m, rel))
            elif m.isdir():
                dirs.append((m, rel))
            elif m.issym():
                target = m.linkname
                if not target or target.startswith("/") or "\\" in target or "\x00" in target:
                    raise RuntimeError(f"Unsafe symlink target: {m.name} -> {target!r}")
                resolved = posixpath.normpath(posixpath.join(posixpath.dirname(key), target))
                if resolved == ".." or resolved.startswith("../") or resolved.startswith("/"):
                    raise RuntimeError(f"Symlink escapes archive root: {m.name} -> {target}")
                links.append((m, rel, target, resolved))
            else:
                report["special_entries"] += 1
                raise RuntimeError(f"Unsupported hardlink/special member: {m.name} (type={m.type!r})")

        report["regular_files"] = len(regular)
        report["directories"] = len(dirs)
        report["symlink_count"] = len(links)
        total_bytes = sum(m.size for m, _ in regular)
        free = shutil.disk_usage(Path.home()).free
        if free < total_bytes * 1.25 + 512 * 1024 * 1024:
            raise RuntimeError(f"Insufficient free space: {free} bytes for {total_bytes} bytes payload")

        DEST.mkdir(mode=0o700)
        for _, rel in sorted(dirs, key=lambda x: len(x[1].parts)):
            (DEST / rel).mkdir(parents=True, exist_ok=True)
        for i, (m, rel) in enumerate(regular, 1):
            out = DEST / rel
            out.parent.mkdir(parents=True, exist_ok=True)
            source = tar.extractfile(m)
            if source is None:
                raise RuntimeError(f"Cannot read member: {m.name}")
            h = hashlib.sha256()
            count = 0
            with source, out.open("xb") as dst:
                while True:
                    chunk = source.read(1024 * 1024)
                    if not chunk:
                        break
                    dst.write(chunk); h.update(chunk); count += len(chunk)
            if count != m.size:
                raise RuntimeError(f"Size mismatch while extracting: {m.name}")
            digest = h.hexdigest().upper()
            rows.append((m.name, count, digest, "PASS"))
            report["verified_files"] += 1
            report["verified_bytes"] += count
            if i % 500 == 0 or i == len(regular):
                print(f"EXTRACTED_AND_HASHED={i}/{len(regular)}")

        # Create links only after all regular files/directories exist.
        for m, rel, target, resolved in links:
            link_path = DEST / rel
            target_path = (link_path.parent / target)
            if not inside(DEST, target_path):
                raise RuntimeError(f"Symlink target escapes destination: {m.name}")
            if not target_path.exists():
                raise RuntimeError(f"Symlink target missing after extraction: {m.name} -> {target}")
            link_path.parent.mkdir(parents=True, exist_ok=True)
            os.symlink(target, link_path)
            if not link_path.exists():
                raise RuntimeError(f"Symlink does not resolve: {m.name}")
            report["symlinks"].append({"path": m.name, "target": target, "resolved": str(link_path.resolve())})

    by_name = {r[0]: (r[1], r[2]) for r in rows}
    for path, (expected_hash, expected_size) in EXPECTED.items():
        actual = by_name.get(path)
        ok = bool(actual and actual[0] == expected_size and actual[1] == expected_hash)
        report["four_reference_results"][path] = {
            "expected_size": expected_size, "actual_size": actual[0] if actual else None,
            "expected_sha256": expected_hash, "actual_sha256": actual[1] if actual else None,
            "match": ok}
    all_refs = all(x["match"] for x in report["four_reference_results"].values())
    report["all_regular_files_extracted_and_hashed"] = report["verified_files"] == report["regular_files"]
    report["all_four_reference_files_match"] = all_refs
    report["status"] = "PASS" if report["all_regular_files_extracted_and_hashed"] and all_refs else "FAILED"

    with MANIFEST.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["archive_path", "extracted_bytes", "sha256", "status"]); w.writerows(rows)
    REPORT.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print("SYMLINKS =", json.dumps(report["symlinks"], ensure_ascii=False))
    print("FOUR_REFERENCE_MATCHES =", sum(x["match"] for x in report["four_reference_results"].values()), "/ 4")
    print("STATUS =", report["status"])
    print("REPORT =", REPORT)
    print("MANIFEST =", MANIFEST)
    print("RESTORE_DIR =", DEST)
    if report["status"] != "PASS":
        sys.exit(2)

if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print("RESTORE_VALIDATION=FAILED")
        print("ERROR =", repr(exc))
        sys.exit(1)
