# A1 Post-fix Capture — Classic & Mahrokh

- Archive: `Task15-A1-PostFix-20261213-114650.zip`
- Size: 9,455 bytes
- SHA-256: `ef53d0a374674f2b57a1f19e13a41563924b43d858ece003b806c3e0d711cbca`
- Capture owner-run from Windows PowerShell 5.1; GET-only; no website changes.

## Results

| Requested URL | Final status | Redirects | Canonical count | Canonical |
|---|---:|---:|---:|---|
| `/demos/classic/` | 200 | 0 | 1 | `https://rajtm.ir/demos/classic/` |
| `/demos/classic` | 200 | 1 | 1 | `https://rajtm.ir/demos/classic/` |
| `/demos/mahrokh/` | 200 | 0 | 1 | `https://rajtm.ir/demos/mahrokh/` |
| `/demos/mahrokh` | 200 | 1 | 1 | `https://rajtm.ir/demos/mahrokh/` |

Both no-slash variants return a single 301 to the slash URL, followed by HTTP 200. The final destination returns exactly one self-referential canonical with trailing slash. Headers confirm the exact Location values. No HTTP error was recorded.

## Finding disposition

- RI7-019 Classic: `PASS_OWNER_RUN_POSTFIX_CAPTURE`.
- RI7-037 Mahrokh: `PASS_OWNER_RUN_POSTFIX_CAPTURE`.
- This archive does not include rendered-DOM capture and does not add new H1 evidence.

## Owner-reported metadata fixes awaiting capture

- Ambra: owner reports all `ambra-eyewear` occurrences replaced by `ambra`.
- Dig-e-Aval: owner reports all `digeaval.example` occurrences replaced by `rajtm.ir/demos/dig-e-aval`.

These are not marked verified until post-fix HTML is captured and all relevant references/JSON-LD URLs are checked. No production changes or issue comments were made by the assistant.
