# A1 Supplemental Capture Manifest — 2026-12-13 11:13

## Provenance
- Owner-provided archive: `Task15-A1-Final-Validation-20261213-111301.zip`
- Size: 88,013 bytes
- SHA-256: `bf6ab8c4f1166c5be079ad969322f57f4f1643a5661d7a7010111ca8e7291bed`
- Capture method: PowerShell on owner's Windows machine; GET-only.
- This manifest transcribes the CSV findings and inspects the supplied raw HTML/headers. It does not claim that the assistant independently executed the requests.

## HTTP summary
- 16 requested URLs; all final statuses recorded as HTTP 200; no HTTP error text in the CSV.
- Four `index.html` aliases each returned one 301 to the corresponding directory URL, then 200.
- Classic and Mahrokh no-slash variants each returned one 301 to the slash variant, then 200.
- All eight main page destinations/targets captured with exactly one canonical tag.
- At capture time Classic and Mahrokh canonical values omitted the trailing slash. The owner later reported these two canonicals were corrected; the archive predates that report and is not post-fix evidence.

## Rendered DOM limitation
- Six DOM output files are zero bytes.
- The script then attempted Regex parsing with a null input and raised ArgumentNullException.
- Therefore the six DOM rows are invalid/failed captures. A zero count must not be interpreted as no rendered H1.
- Raw HTML had zero H1 for Cherie, Classic, Khaneh-Gard and Mahrokh. These are SPA shell responses and are not H1 verdicts.
- Existing Findings Register and Execution Log evidence records owner-verified rendered DOM with one H1 for each of RI7-004 through RI7-007. Reuse that evidence; do not repeat or misclassify the raw-source count.

## Other raw HTML observations
- Ambra canonical is `https://rajtm.ir/demos/ambra/`, but OG/JSON-LD references remain under `/demos/ambra-eyewear/`.
- Dig-e-Aval canonical is `https://rajtm.ir/demos/dig-e-aval/`, but JSON-LD includes `https://digeaval.example/`, an obvious placeholder domain.
- These metadata mismatches require confirmed destination values or owner approval to remove placeholder properties before a local patch can be prepared.

## Full source archive
The original ZIP and all raw HTML/header/DOM files remain in the owner's submitted attachment. This manifest preserves its cryptographic identity and key extracted findings; it does not pretend the ZIP binary has been committed to Git.
