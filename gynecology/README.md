# Obstetrics & Gynaecology Study Room

This is the Gynaecology study room inside the **Medical Study Hub** repository.

## Open the study rooms

- [Medical Study Hub](../study/)
- [Community Medicine Study Room](../)
- [Gynaecology Study Room](./)

Live site: https://huzaifa1042-ai.github.io/community-medicine-kmu/gynecology/

## How the heading system works

The reader keeps the same focused study pattern as Community Medicine:

1. Open a chapter in the sidebar.
2. Expand a numbered section.
3. Select an individual heading.
4. Only that heading's notes appear in the reading area.
5. Use Previous / Next to move between individual headings; the reading area is replaced, not appended.

The source notes are embedded in `index.html`. The chapter tree is built from the embedded chapter headings. It does not require selecting or uploading a PDF.

## Study tools

- Chapter → section → heading navigation with search.
- One selected heading at a time.
- Previous / Next heading navigation.
- Light, Dark, Luxe and Neon appearance modes.
- Reading-size controls and fullscreen.
- Text highlighting, freehand pen and eraser.
- Per-heading completion tracking.
- Local browser storage for reading progress, highlights and pen strokes.

## Storage and content safety

Highlights are stored locally by heading ID. When the website's heading structure changes, an older saved snapshot must not replace the current heading's notes. The reader rebases saved highlights onto the current heading text where possible and displays the latest source content.

No study notes or annotations are uploaded to a server. Clearing browser storage may remove locally saved progress and annotations.

## Repository layout

- `index.html` — Community Medicine Study Room.
- `gynecology/index.html` — this Gynaecology Study Room.
- `study/index.html` — Medical Study Hub landing page.
- `index.text-only.backup.html` — Community Medicine text-only fallback.
- `.github/workflows/validate-study-room.yml` — JavaScript, structure and navigation checks.

The study rooms are self-contained HTML pages and do not need a frontend framework or external runtime library.
