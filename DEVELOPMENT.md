# Running the site

No build step, no dependencies to install. It is a static page — serve the
repository root over HTTP and open it:

```sh
npx http-server -p 8080 .
# then open http://127.0.0.1:8080
```

Opening `index.html` straight off the filesystem (`file://`) will not work:
`styles.css` uses `@import`, which browsers block for local files.

## Layout

| File | What it is |
| --- | --- |
| `index.html` | The page. Fonts, vendored React, the design bundle, and the missing-asset placeholder. |
| `_ds_bundle.js` | **Generated.** Every component and page section, exported from Claude Design. Do not hand-edit — changes here are lost on the next handoff. |
| `styles.css` | Root stylesheet; imports everything below. |
| `tokens/` | Design tokens: colours, typography, spacing/radius/shadow, motion. |
| `base.css` | Element defaults and custom-cursor handling. |
| `responsive.css` | Collapses the bundle's desktop-only grids at narrow widths. |
| `vendor/` | React 18 UMD builds, vendored so the page has no CDN runtime dependency. |
| `assets/` | Artwork. **Currently empty** — see `assets/README.md`. |

`readme.md` is the brand and design-system specification; `README.md` is the
handoff note from Claude Design. Both are reference documents, not build inputs.

## Editing

Content and layout live in `_ds_bundle.js` as inline-styled React components
reading CSS custom properties. Two consequences worth knowing:

- **Restyling is usually a token change.** Adjusting `tokens/colors.css` or
  `tokens/typography.css` moves the whole site at once, which is the intended
  way to work.
- **Overriding a component's layout from CSS needs `!important`,** because it is
  competing with an inline style. `responsive.css` is the only place that does
  this, and its selectors are structural (section id + child position) since the
  bundle emits no class names. If the bundle is regenerated with a different
  child order, check those rules still bite.

Anything beyond that — new sections, changed copy, real CMS data — is better
done by editing the design source and re-exporting, or by porting the bundle
into a framework, rather than patching the generated file.

## Known gaps

- **Artwork is missing.** 18 files, listed in `assets/README.md`.
- **The contact form does not submit anywhere.** `Contact.jsx` calls
  `preventDefault()` and flips to a thank-you message; it needs a real endpoint.
- **Work and Originals are placeholder content.** Both are shaped for a Sanity
  query (`title` / `excerpt` / `cover` / `service`) but the data is hard-coded,
  the case-study cards link to `#`, and `Originals` has no `FEATURED_YOUTUBE_ID`
  set so it shows an empty video frame.
- **AI search is a mock.** It fakes a 900ms think and returns nothing.
- **Cookie and privacy policy links in the footer point at `#`.**
