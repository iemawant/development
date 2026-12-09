# Task 15 — Priority audit script: PowerShell 5.1 parser status correction

**Review date:** 2026-12-09  
**Purpose:** Correct the earlier overstatement that an ASCII cleanup constituted a verified parser fix.

## Observed owner-run failure

The owner reported that Windows PowerShell 5.1 stopped while parsing the audit script, before the HTTP audit loop and before evidence output was generated. The reported diagnostics included unexpected tokens around the priority group / string joins and cascading string-terminator and brace errors.

The failed run is **not** an HTTP audit result. It did not establish the live state of the site and did not modify Production.

## What was actually changed earlier

A prior repository update replaced a non-ASCII em dash with an ASCII hyphen. The current repository source is ASCII-only, but this change only removes a possible code-page dependency.

**Important correction:** ASCII-only source is not proof of valid PowerShell syntax. The earlier label “PowerShell 5.1 parser fix” and the statement “parser fix committed” were premature and are withdrawn.

## Current repository source inspected

- Path: scripts/task15-priority-pages-sitemap-audit.ps1
- Current blob SHA: bebae3e4e4cd75211276b0cb77a1654da97dd606
- Length: 240 lines
- Character set: ASCII-only
- Static source review: completed; no Windows PowerShell parser was executed.

The current script source in GitHub is not sufficient to determine whether the file that produced the owner's console error was byte-for-byte identical to this revision. The exact Desktop file used in the failed run has not been supplied for comparison.

## Verification limitation

The assistant execution environment used for this review does not contain Windows PowerShell 5.1 or a compatible PowerShell runtime. Therefore:
- no claim of PowerShell 5.1 parse PASS is made;
- no claim of successful execution of the current script is made;
- no new live HTTP audit has been run through this script;
- the script must remain **UNVERIFIED / DO NOT RUN** until the exact file is parser-validated on Windows PowerShell 5.1.

## Scope gaps found in static review

The current 13-target list covers Home, Services, Work, Blog Hub, Q-001/Q-002/Q-003 and six Case Studies. The 2026-12-07 evidence review has since identified three additional indexable Blog Hub articles linked from Blog Hub but absent from the sitemap snapshot:
- /blog/hazine-tarahi-site.html
- /blog/menu-online-ya-site-cafe.html
- /blog/sabt-kasbokar-google-map-neshan-balad.html

The script also exports same-host links but does not check every link destination's HTTP status, compute orphan/depth, or reproduce a Bingbot-specific 403. Those checks require separate scope and evidence; they must not be described as covered by this script.

The script's existing raw-HTML/headers scope also does not replace rendered DOM, Search Console URL Inspection, mobile visual checks or Core Web Vitals.

## Correct next step

Before issuing another run instruction, obtain the exact Desktop .ps1 file that generated the parser errors and compare it byte-for-byte with the current repository source. Then run a parser-only check against the agreed final file using Windows PowerShell 5.1. Only after a clean parse should the read-only network capture be run.

No Production change, sitemap/robots change, indexing request or Issue status change is authorized by this report.
