# Task 15 — A2 Final Live Recapture Review
Date: 2026-12-14
Capture folder: `ALL-eslahi/A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/`
Capture time recorded by script: 2026-12-14 12:53:06–12:53:07 (+03:30)

## 1. Evidence inspected

- `RESULTS.csv`
- `SUMMARY.txt`
- All ten raw HTML files under `html/`
- Raw HTML independently parsed from the repository evidence; the PowerShell summary was not accepted as authoritative where its own runtime errors contradicted the captured source.

## 2. Independently verified results

| Check | Result | Interpretation |
|---|---:|---|
| HTTP status | 10/10 returned 200 | PASS |
| Final URL | 10/10 exactly matched requested URL | PASS; no redirect observed |
| Canonical | 10/10 have exactly one canonical equal to the expected self URL | PASS |
| Existing `og:url` | 5 present; all 5 exactly match expected self URL | PASS for existing tags |
| Missing `og:url` | 5 absent | Explicitly OUT OF SCOPE per owner instruction; not failures |
| JSON-LD blocks | 10 pages have one block each | Observed |
| JSON syntax | 10/10 blocks parsed successfully when independently parsed from captured HTML | PASS |
| Arka Phone schema type | Captured JSON-LD has `@type: MobilePhoneStore`; former `arka-phonePhoneStore` value absent | Corrected value observed |
| Targeted legacy aliases | 10/10 pass according to the capture's targeted scan | PASS within the limited alias list only |

The five pages with an existing matching `og:url` are Ambra Shop, Arka Phone, Kid Learning, Saharkhiz and Voltage. The five pages without an `og:url` are Banafsheh, Elora Beauty, Rahgozar, Shekofeh and Shoko. No missing `og:url` tag was added or treated as a failure.

## 3. Script defects found in the generated report

The PowerShell script output itself is internally inconsistent and must not be used as-is:

1. `RESULTS.csv` reports `JsonLdValidCount=0` and `JsonLdInvalidCount=1` for every page, but the error is the same PowerShell parameter-binding exception: `Cannot convert 'System.Object[]' to the type 'System.String' required by parameter 'InputObject'`. This is a script-side array/parameter handling problem, not evidence that the captured JSON-LD is malformed. Independent parsing of all ten captured JSON-LD blocks succeeded.
2. The script reports `OgUrlCount=1` with an empty value and `FAIL` for five pages. Inspection of the raw HTML confirms those five pages contain no `og:url` meta tag. This is a PowerShell empty-array/counting defect; absence is out of scope.
3. The script reports Arka Phone `SchemaTypeCheck=FAIL` despite the captured HTML containing `MobilePhoneStore`. This is another script-side collection/comparison issue. The raw type value is corrected.
4. Therefore the script's aggregate `REVIEW REQUIRED`, `0 PASS / 10 FAIL`, JSON syntax score and OG failure count are not valid acceptance results. The underlying read-only HTML capture remains useful and has been independently inspected.

## 4. Per-page canonical and OG evidence

| ID | Page | Canonical | Existing OG URL |
|---|---|---|---|
| RI7-014 | Ambra Shop | Exact self-canonical | Present; exact match |
| RI7-015 | Arka Phone | Exact self-canonical | Present; exact match |
| RI7-017 | Banafsheh | Exact self-canonical | Absent — out of scope |
| RI7-024 | Elora Beauty | Exact self-canonical | Absent — out of scope |
| RI7-031 | Kid Learning | Exact self-canonical | Present; exact match |
| RI7-043 | Rahgozar | Exact self-canonical | Absent — out of scope |
| RI7-119 | Saharkhiz | Exact self-canonical | Present; exact match |
| RI7-120 | Shekofeh | Exact self-canonical | Absent — out of scope |
| RI7-121 | Shoko | Exact self-canonical | Absent — out of scope |
| RI7-133 | Voltage | Exact self-canonical | Present; exact match |

All ten canonical values in the captured HTML match the exact expected URLs, including the corrected Ambra Shop path `https://rajtm.ir/demos/ambra/shop.html`.

## 5. A2 reconciliation

- The ten Same-host live targets have now passed the independently verified checks listed above.
- RI7-025 current Work source check was previously completed: current `work.html` points to `/demos/raj-industrial/`; the old `/demos/industrial-demo/` href was absent from the supplied current source inventory. The old path's separate 404 lifecycle remains separate.
- The 73-page Raj Industrial live verification remains PASS 73/73 as recorded in the earlier evidence package.
- RI7-132 / Volta remains self-canonical on `rajtm.ir`; no cross-subdomain migration is requested.
- Missing `og:url` tags remain explicitly out of scope.
- No production change was performed by this review. The capture is read-only.
- No Issue comment was posted and no Project Board status was changed.

## 6. Status

**Ten-page final live verification: PASS by independent review of the captured HTML.**

**A2 evidence status: the outstanding ten-page recapture is complete and reconciled.** The 10-page capture script needs correction before reuse; its reported aggregate failure is a tooling defect, not a site failure. Before marking the entire A2 activity closed, reconcile the full 93-row decision matrix and confirm there are no other unresolved rows or scope decisions. No issue comment or board transition is made by this update.

## 7. Source evidence links

- [Capture folder](../A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/)
- [CSV results](../A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/RESULTS.csv)
- [Summary](../A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/SUMMARY.txt)
- [Raw HTML captures](../A14-DEC/Task15-A2-Final-Live-Recapture-20261214-125306/html/)
