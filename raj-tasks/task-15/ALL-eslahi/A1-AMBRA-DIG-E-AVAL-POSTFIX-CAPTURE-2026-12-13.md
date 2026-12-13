# A1 Post-fix Capture — Ambra & Dig-e-Aval

- Archive: `Task15-A1-Ambra-DigAval-20261213-115125.zip`
- Size: 18,791 bytes
- SHA-256: `05af8d6912cb617ffdf3f8d2e63283d16e8bda89809bfc02945ba654a0932f7f`
- Owner-run Windows PowerShell 5.1; HTTP GET only; no production changes.

| Page | HTTP | Redirect | Canonical | og:url | JSON-LD | Legacy occurrence |
|---|---:|---|---|---|---:|---:|
| Ambra | 200 | None | 1 correct self-canonical | 1, matches canonical | 3 blocks | `ambra-eyewear=0` |
| Dig-e-Aval | 200 | None | 1 correct self-canonical | Absent | 1 block | `digeaval.example=0` |

## Ambra
- Canonical and og:url both equal `https://rajtm.ir/demos/ambra/`.
- og:image is `https://rajtm.ir/demos/ambra/assets/og-image.png`.
- Three JSON-LD blocks (OpticalStore, WebSite, FAQPage) use the updated Ambra path for primary URLs/SearchAction.
- No `ambra-eyewear` occurrence in captured HTML.
- Independent GET of the OG image or Shop endpoint was not part of this capture.

## Dig-e-Aval
- Canonical equals `https://rajtm.ir/demos/dig-e-aval/`.
- One Restaurant JSON-LD block; `url`, `image`, and `hasMenu` reference the updated rajtm.ir path.
- og:image is relative: `assets/images/opt/og-image.jpg`.
- No `digeaval.example` occurrence in captured HTML.
- No og:url element was found. This is recorded as a non-blocking observation because og:url is not an explicit A1 / Activity 3 acceptance criterion.
- Image and menu destinations were not independently fetched.

## Disposition
The post-fix capture verifies the corrected target pages. Combined with the prior post-fix Classic/Mahrokh capture and previously documented redirect/H1 determinations, A1 / Activity 3 acceptance criteria are satisfied. This is not a claim that optional asset endpoints or Google indexing were tested.

No production changes, issue comments, or board changes were made.
