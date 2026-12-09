# Task 15 — PowerShell 5.1 parser compatibility fix

**Date:** 2026-12-09  
**Observed failure:** Owner's Windows PowerShell 5.1 run stopped during parsing, before any audit HTTP requests or output generation.

## Evidence from owner console

Reported parser diagnostics included:
- Unexpected token around the `priority-core` assignment and the `||` join delimiters.
- Missing string terminator at the final `Write-Host`.
- Cascading missing-brace diagnostics around `Get-LocsFromXml`.

These are parse-time errors, so the script did not execute its audit loop. No Production/site changes were made by the failed run.

## Source correction

The current script was inspected directly in the repository. Its only non-ASCII source character was an em dash in a quoted warning string/comment context. This character was replaced with an ASCII hyphen to eliminate the code-page dependency for Windows PowerShell 5.1 when the raw UTF-8 file is saved without a BOM.

- Updated script: `scripts/task15-priority-pages-sitemap-audit.ps1`
- Commit: `96bcbaec6fb07b41ddac4fce5eb399fef0cb29cd`
- Verified source contains ASCII characters only.

## Next owner action

Download the current raw script using `Invoke-WebRequest` and write it with `Set-Content -Encoding UTF8` (Windows PowerShell 5.1 writes a UTF-8 BOM), then run the script. If parsing still fails, run the parser-only diagnostic before any network capture and send the output.

## Status

**Parser fix committed; local Windows parse and live audit remain pending owner verification.** Do not treat the sitemap/indexability audit as complete until a successful capture is received and reviewed.
