# Poulad gallery and lightbox — Production browser validation

**Date:** 2026-12-07  
**URL:** https://rajtm.ir/demos/poulad/  
**Evidence source:** owner-run PowerShell resource check and owner-performed browser test.

## 1. Gallery asset availability

The ten image files referenced by the Poulad gallery data were requested individually from the live host. All ten returned **HTTP 200** with content type **image/webp** and a response size greater than 1 KB.

| # | Asset | HTTP | Content type | Bytes | Result |
|---:|---|---:|---|---:|---|
| 1 | hero-gym.webp | 200 | image/webp | 85,432 | PASS |
| 2 | space-cardio.webp | 200 | image/webp | 105,522 | PASS |
| 3 | space-pilates.webp | 200 | image/webp | 93,670 | PASS |
| 4 | space-boxing.webp | 200 | image/webp | 86,662 | PASS |
| 5 | space-crossfit.webp | 200 | image/webp | 122,412 | PASS |
| 6 | space-yoga.webp | 200 | image/webp | 101,830 | PASS |
| 7 | space-gymnastics.webp | 200 | image/webp | 104,014 | PASS |
| 8 | space-cafe.webp | 200 | image/webp | 157,312 | PASS |
| 9 | space-massage.webp | 200 | image/webp | 146,412 | PASS |
| 10 | space-locker.webp | 200 | image/webp | 95,486 | PASS |

**Resource result: 10/10 PASS.** This validates resource availability and response type; it does not alone prove browser rendering or interaction.

## 2. Browser interaction test

The owner then opened the live Poulad demo and manually verified the gallery. The owner explicitly confirmed that gallery images display correctly, image alt text is correct in the tested gallery experience, gallery controls/buttons work, and the lightbox opens and its controls/functionality work.

**Owner-reported browser result: PASS** for the above tested Poulad gallery/lightbox behavior.

## 3. Source correlation

The reviewed data.js contains ten GALLERY records with image source and descriptive Persian alt values. The reviewed app.js showLightbox() path assigns the selected record's g.src and g.alt to #lbImage, and assigns the caption to #lbTitle. This source behavior is consistent with the owner-reported browser result.

The initial automated text scan did not detect the assignment because it searched for a narrower set of patterns/identifiers. That scan was inconclusive and is superseded for Poulad by the source-path review, 10/10 asset check and owner-performed browser test.

## 4. Scope and limitations

- This validation applies to the Poulad gallery/lightbox path tested by the owner.
- The browser test is owner-reported; no independent browser session by the assistant is claimed.
- The separate Pari Gold Quick View still has source-level evidence that #qvImg.alt is assigned from p.name, but a corresponding owner browser test was not included in this validation.
- No site code or Production asset was changed during these checks. This was verification and documentation only.

**Conclusion:** Poulad gallery/lightbox image resources, displayed images, alt text and tested controls are recorded as PASS. The combined RI7-148 empty-alt review is only partially closed until the separate Pari Gold Quick View runtime behavior is verified.