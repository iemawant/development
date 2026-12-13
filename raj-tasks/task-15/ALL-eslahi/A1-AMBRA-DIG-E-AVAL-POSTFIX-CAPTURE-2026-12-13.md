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


## Follow-up — og:url tag supplied to owner (2026-12-13)

The owner requested the exact Open Graph URL tag for manual insertion:

```html
<meta property="og:url" content="https://rajtm.ir/demos/dig-e-aval/">
```

The content URL matches the verified canonical. Status: `READY_FOR_OWNER_IMPLEMENTATION`; the tag has been provided but has not yet been confirmed live. After the owner adds it, a fresh live capture must verify exactly one og:url element and an exact match to the canonical. No production change was made by the assistant.


## Follow-up — owner reports og:url insertion (2026-12-13)

The owner reports that the supplied tag has now been added to the live Dig-e-Aval page:

```html
<meta property="og:url" content="https://rajtm.ir/demos/dig-e-aval/">
```

Evidence class: `OWNER_REPORTED`. No post-insertion live capture has yet been reviewed, so the exact tag count and canonical match are not independently verified. This optional metadata check is outside the A1 / Activity 3 acceptance criteria. No production change was made by the assistant.
