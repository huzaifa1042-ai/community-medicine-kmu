# Community Medicine KMU Study Room

A lightweight, responsive, offline-friendly study website for KMU Community Medicine.

## Structure
- Block J → chapters/sections → individual headings
- Block K → chapters/sections → individual headings
- Block L → chapters/sections → individual headings

The first content currently added is **Block K: Health Care System of Pakistan**. Blocks J and L are ready for content.

## Use
Open `index.html` in a browser. No build step, framework, external library, or internet connection is required.

## Features
- One heading at a time with Previous / Next navigation
- Sidebar navigation grouped by block and chapter
- Reading progress indicator
- Light and dark themes
- Keyboard navigation with arrow keys
- Responsive layout for desktop and mobile

## Adding notes
Add lessons to the `data` array in `index.html`. Each lesson has `block`, `chapter`, `title`, `intro`, and `body` fields.
