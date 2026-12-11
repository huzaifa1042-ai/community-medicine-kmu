# Medical Study Hub — Gynaecology rollout

This branch adds an independent Medical Study Hub entry point and an isolated Obstetrics & Gynaecology study room.

## Safety boundaries
- Existing root `index.html` remains the Community Medicine application and is not changed.
- No Block L content or Community Medicine assets are changed.
- Gynaecology lives under `gynecology/` with its own styles, scripts, theme key, reading-position key, completion data and annotation storage.
- The hub lives under `study/`.

## Source inspected
Irfan Masood & Wida Elyassi, *Obstetrics & Gynaecology*, Third Edition. The Library copy is a 166-page scanned PDF (81,328,608 bytes). The Gynaecology contents page lists 17 chapters, with printed page ranges 03–164. The reader uses the book's exact chapter titles and ranges. Printed page 3 maps to PDF page 4 (the printed page number is one greater than the PDF page index).

## Reader features
- Responsive chapter tree with chapter search and per-chapter completion tracking.
- Local PDF selection; the PDF is rendered in-browser with PDF.js and is not uploaded to GitHub or a server.
- Page navigation, chapter-to-page navigation, zoom, fullscreen and saved last reading position.
- Per-PDF-page freehand highlighter, pen and eraser.
- Undo last mark and clear all annotations on the current page with confirmation.
- Local persistence for annotations, theme, completion and reading position.
- Independent localStorage keys prefixed with `gynae:`.

## Browser requirements
- PDF.js is loaded from cdnjs, so an internet connection is needed to load the PDF rendering library.
- The 81 MB scanned PDF must be selected again after a browser reload; it is intentionally not stored in the repository or automatically uploaded.
- Since the book is scanned, annotation is freehand over the rendered page, not text-selection highlighting.

## Next development
Test on desktop and mobile with the actual PDF, then consider optional page thumbnails, a more advanced chapter/heading tree, annotation export/backup and an offline PDF.js bundle. Keep the original Community Medicine files untouched.
