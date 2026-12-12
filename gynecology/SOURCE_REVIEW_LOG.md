# Gynaecology source-review log

This log tracks textbook pages that could not be directly inspected, so existing website notes must not be treated as source-verified until the pages are supplied in readable form.

## Current review queue

The uploaded file `gyne-obs-irfan-masood-al-hayat_compress.pdf` is available, but its searchable text layer exposes only the repeated “Scanned with CamScanner” watermark. The actual page text and page images are not available through the current file-inspection results.

| Chapter | Website chapter title | Printed pages needing a readable copy | Status |
|---|---|---:|---|
| 13 | Vulva & Vagina | 133–138 | Pending source verification |
| 14 | Urogynecology | 139–145 | Pending source verification |
| 15 | Pelvic Organ Prolapse | 147–150 | Pending source verification |
| 16 | Menopause | 151–157 | Pending source verification |
| 17 | Instruments | 159–164 | Pending source verification |

**Total queued:** 30 printed pages across Chapters 13–17.

Please share clear page images or a searchable/OCR PDF for these ranges. Individual page images are fine; the pages do not need to be combined into one file.

## Work completed without the unavailable source

- Inspected the live `gynecology/index.html` in the repository.
- Confirmed that the 17-chapter navigation maps to the chapter content in order; Chapter 1 is supplied by the live article markup and Chapters 2–17 by their templates.
- Checked all 52 literal JavaScript DOM lookups against the page's declared IDs: no missing IDs were found.
- Checked the chapter source templates and confirmed that all 16 template blocks (Chapters 2–17) contain heading content.
- Checked in-page hash links: no broken targets were found.
- Compiled the embedded JavaScript for syntax: one script block, no syntax errors.
- No textbook-specific corrections were made where the source could not be read. Existing notes have been preserved rather than guessed or silently rewritten.

## Verification rule

When readable pages arrive, compare each queued chapter against the supplied edition, record any omissions or mismatches, then update the website in small chapter-sized commits. Keep textbook statements distinct from any separately labelled current-guideline additions.
