# Assets

This directory is currently **empty of artwork**. The design handoff bundle
(`_ds_bundle.js`) references the files listed below, but none of them were
included when the bundle was uploaded to this repository — only the root-level
files came across.

Until a file lands at its path, `index.html` substitutes a grey placeholder
labelled with the missing filename, so the page still lays out correctly. Drop
the real file in and the placeholder disappears — no code change needed.

## Expected files

Paths are relative to this directory. Filenames are hard-coded in the design
bundle, so they must match exactly.

### Brand

| Path | Used by | Notes |
| --- | --- | --- |
| `logo-full-colour.png` | Nav, Footer, Splash | Pink JMK mark + blue "STUDIOS.", transparent background. Rendered at 42px tall in the nav, 38px in the footer, and up to 260px wide on the splash screen — supply it at 3x that largest size. |
| `logo-white.png` | — | White logotype for dark surfaces. Not referenced by the current page, but named in the design system. |
| `favicon.png` | `index.html` | Browser tab icon. |

### Photography

| Path | Used by |
| --- | --- |
| `photography/photo-story-team.jpg` | Our Story portrait (4:5, parallaxed) |
| `photography/photo-work-01.jpg` | Work — Simba & KSI "Loose" Activation Campaign |
| `photography/work-music-videos.jpg` | Work — St. Luce Brothers |
| `photography/photo-work-commercial.jpg` | Work — Kickers Campaign |
| `photography/work-documentary-bts.jpg` | Work — Behind the Scenes, Tom Bryan |
| `photography/work-corporate-events.jpg` | Work — SALT Halloween Party 2022 |
| `photography/work-editorial.jpg` | Work — OG Emmy Editorial Shoot |
| `photography/work-lifestyle-fashion.jpg` | Work — Mercy Worldwide 2018 |
| `photography/work-personal-life-events.jpg` | Work — Wedding Photography |

Work covers are cropped to 4:3 and object-fit cover, so supply them landscape
and keep the subject clear of the edges.

### Awards

| Path | Label |
| --- | --- |
| `awards/laurel-winner-90sec.png` | Winner — 90 Second Short Film, 2017 |
| `awards/laurel-music-shorts-1.png` | Official Selection — Music Shorts Film Festival, 2019 |
| `awards/laurel-first-time-filmmaker.png` | Official Selection — First-Time Filmmaker Sessions, 2019 |
| `awards/cert-excellence-2021.png` | Certificate of Excellence, 2021 |

Laurels sit in square tiles with 16px padding and are contained, not cropped —
transparent PNGs work best.

### Clients

| Path | Used by |
| --- | --- |
| `clients/client-logos-marquee.gif` | Full-width client logo strip |
| `clients/shopify-partners.png` | Partner badge (3:1 tile) |
| `clients/wix-partner-creator.png` | Partner badge (3:1 tile) |
