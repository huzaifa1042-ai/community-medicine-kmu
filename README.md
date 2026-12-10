# Community Medicine KMU Study Room

A lightweight, responsive, offline-friendly study website for KMU Community Medicine.

## Structure
- Block J → chapters/sections → individual heading pages
- Block K → chapters/sections → individual heading pages
- Block L → chapters/sections → individual heading pages

## Block K content added
1. Health Care System of Pakistan
2. Primary Health Care
3. Hospital Administration

Each topic is divided into individual headings, with a separate high-yield MCQ review page. Content follows the supplied Haroon 2026 Block K PDF. Source discrepancies are flagged rather than silently reconciled.

## Use
Open [the study website](https://huzaifa1042-ai.github.io/community-medicine-kmu/) or open `index.html` directly. No build step, framework, external library, or internet connection is required for the study content.

## Features
- One heading at a time with Previous / Next navigation
- Collapsible sidebar: hamburger menu → Block → section → heading
- Mark individual headings complete
- Reading progress saved on the current device
- Light and dark themes
- Keyboard navigation with arrow keys
- Responsive desktop and mobile layout

## Adding notes
Lessons are stored in the `lessons` array in `index.html`. Each lesson has a block, chapter, title, learning-objective reference, introduction and body.
