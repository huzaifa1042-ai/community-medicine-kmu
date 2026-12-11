# Medical Study Hub — Gynaecology rollout

This branch adds an independent Medical Study Hub entry point and an isolated Obstetrics & Gynaecology study-room shell.

## Safety boundaries
- Existing root `index.html` remains the Community Medicine application and is not changed.
- No Block L content or Community Medicine assets are changed.
- Gynaecology lives under `gynecology/` with its own styles, scripts, theme key and reading-position key.
- The hub lives under `study/`.

## Source
Irfan Masood & Wida Elyassi, *Obstetrics & Gynaecology*, Third Edition. The uploaded scan is 166 pages and approximately 78 MB. It is intentionally not committed to this repository to avoid a large binary commit. The Gynaecology reader currently lets the student select the PDF locally; the browser displays it without uploading it to the site.

## Current first-stage features
- Medical Study Hub landing page with Community Medicine, Gynaecology, and future subject slots.
- Existing Community Medicine link points to the unchanged root application.
- Independent Gynaecology chapter navigation for all 17 chapters listed in the book's contents.
- Printed-page to PDF-page mapping (the PDF has two front-matter pages before the printed page numbering).
- Local PDF selection and native browser PDF viewing.
- Local reading position, theme preference, page navigation, and fullscreen.

## Next development stage
Build the Gynaecology note-reading interface from the supplied source, then port/adapt the proven Community Medicine reading tools (tree navigation, highlighter, pen, eraser, per-heading clear, undo, completion tracking and responsive reading layout) into this independent application. Keep the original Community Medicine files untouched.
