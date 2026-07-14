# JMK Studios — Design System

Independent creative, strategy and digital studio. "Think Outside The Box." Bold, editorial, culturally aware — credible enough for established businesses, unconventional enough to stand out from traditional agencies.

**Sources provided:** brand brief (company description, service lines, design direction, voice, colours, type spec) plus two logo files (`JMK Studios FULL COLOUR Logo.png`, `JMK Studios WHITE Logo.png`) uploaded to this project. A cover video was referenced in the brief but not present in `uploads/` — not used. No codebase, Figma file, or existing product UI was provided, so this is a from-scratch brand-guidelines run: components are a standard set sized to the brand, not lifted from an existing product.

## Company

JMK Studios combines creativity, strategy, media, technology and digital execution across the full customer journey. Six service lines: **Creative** ("Your Story, Your Impact"), **Strategy** ("Cultivating Inspirational Bonds with the End Consumer"), **Consulting** ("Our Minds for the Taking"), **Paid Media** ("Business Returns. Not Just Reach & Clicks"), **Platform Build** ("Building Digital Platforms That Drive Impact"), **Digital Enablement** ("Empowering Growth Through Digital Transformation").

Positioning: big-agency thinking without the big-agency baggage.

## Content fundamentals

- **Voice:** confident, conversational, intelligent, energetic, unconventional. Cheeky and witty where it earns its place — never arrogant, childish or unprofessional.
- **English:** British English throughout (organise, colour, optimise).
- **Person:** speaks as "we"; addresses the reader as "you" — direct and collaborative, not third-person corporate ("JMK Studios delivers...").
- **Headlines:** short, direct, expressive sentence fragments or imperatives. Real examples from the brief: "Your Story, Your Impact.", "Our Minds for the Taking.", "Business Returns. Not Just Reach & Clicks."
- **Body copy:** demonstrates strategic depth in plain language — no academic hedging, no jargon stacking. Explains *why*, not just *what*.
- **Casing:** sentence case for body copy; headlines and the slogan use title case or full caps for display treatment. The slogan itself is always four short lines: **Think / Outside / The / Box.**
- **Emoji:** never used. This is an editorial, cinematic brand — emoji would undercut the credibility the brief explicitly protects.
- **Banned phrases (never write these):** "full-service agency", "innovative solutions", "cutting-edge experiences", "passionate about helping brands grow", "one-size-fits-all", "results-driven creativity." Replace generic claims with a specific point of view.
- **Vibe:** a smart friend explaining a sharp idea, not a pitch deck reading itself aloud. Every claim should be backed by a specific mechanism ("we plan, create, buy, optimise and analyse campaigns around the actions that matter" — not "we drive results").

## Visual foundations

- **Colour:** two brand colours carry all the energy — Primary Pink `#FF62B1` and Secondary Blue `#299CDF` — on a white field with near-black text `#111111`. Colour is used boldly and flat (no gradients, no tints layered for depth) — a headline word, an underline, a full-bleed panel. White space is the third colour; the brand is minimal without feeling empty because scale and confidence fill the space, not clutter.
- **Type:** three-font system, each with one job. Road Rage (brush/distressed display, standing in for the brand's custom lettering) is reserved for the logotype and the "Think Outside The Box" slogan device — never for body copy or UI labels. Bodoni Moda (serif, high-contrast) carries editorial headlines — big, confident, often set at dramatic scale against small body copy. Inter carries all body copy and UI at Regular/Medium/SemiBold. Letter-spacing stays tight to neutral on display, slightly wide on all-caps UI labels/eyebrows.
- **Scale:** dramatic jumps between headline and body sizes are a deliberate signature (see `--text-4xl` → `--text-7xl` vs `--text-base`) — a technique for "confident headlines" without extra decoration.
- **Layout:** clean grid as the default, broken deliberately in moments that reinforce "think outside the box" (an oversized word bleeding off a column, a stat set diagonally, one card in a grid rotated a few degrees) — always as an intentional exception on top of a working grid, never as the base layout method.
- **Backgrounds:** flat white or flat near-black are the two working surfaces (the pink/blue tint tokens exist for small accents, not full backgrounds). No textures, no gradients, no repeating patterns. Photography, when used, should feel real and culturally observed (candid, editorial) rather than staged corporate stock — full-bleed rather than boxed.
- **Motion:** confident and quick, never bouncy or playful-elastic. Use `--ease-confident` (a fast-out, gentle-settle curve) with short-to-mid durations. Entrances are fades/slides into place, not scale-bounces. No looping decorative animation.
- **Hover state:** primary surfaces darken one step (`--color-primary-hover`, `--color-secondary-hover`); text links and ghost buttons pick up the primary pink. No lightening, no glow.
- **Press/active state:** a slight scale-down (~0.98) plus the hover colour — quick, tactile, no shadow pop.
- **Borders:** thin (1px) neutral hairlines for structure; a strong 2px near-black border is the "confident" accent border used sparingly on outline buttons and editorial rules — never a coloured left-border-accent card treatment.
- **Shadow:** minimal and flat by default. A soft, low-opacity shadow (`--shadow-sm`/`--shadow-md`) lifts cards only when they float over imagery or need separation — the brand does not rely on shadow for hierarchy.
- **Corner radius:** mostly sharp (`--radius-none`/`--radius-sm`). Radius is not a brand signature — buttons use a pill shape with a fixed `--radius-button: 25px` curvature (not a full 999px pill — a soft 25px corner reads more editorial), tags/badges get the full `--radius-pill`, everything else stays square. This is deliberate: soft, heavily-rounded cards read as "generic startup," which the brief explicitly avoids.
- **Cards:** white surface, thin hairline border or a light shadow (not both), sharp-to-slightly-rounded corners, generous internal padding. No coloured left border accent.
- **Transparency/blur:** used only for overlay scrims on top of imagery/video (dark gradient scrim under white text) — not for glassmorphism panels.
- **Imagery colour vibe:** natural colour, not desaturated or heavily graded; when black-and-white is used it's for contrast against a pink/blue callout, not the default treatment.

## Iconography

No icon set, icon font, or SVG sprite was supplied with the brand brief. Recommended substitute: **Lucide** (lucide.dev), loaded from CDN — closest match to the brand's confident-but-not-corporate line weight (1.5–2px stroke, minimal, no fill). This is a substitution — flag it if the studio has existing icon preferences. Unicode characters are not used as icons. Emoji are never used as icons or otherwise. Components and UI kit screens that need an icon use inline Lucide SVGs at `stroke-width: 1.75`.

## Fonts — substitution flag

**Road Rage** (Google Fonts) is used as the nearest open substitute for the brand's actual custom distressed brush lettering, per the brief. It is loaded from the Google Fonts CDN, not shipped as a local binary. **If real brush-lettering font files exist, please attach them** — the logo should ultimately be replaced by real hand-set type or continue to use the logo image assets provided. Bodoni Moda and Inter are used as specified in the brief and are also loaded from Google Fonts CDN (no local `.woff2` binaries were provided to embed).

## Assets

- `assets/logo-full-colour.png` — primary logotype (pink JMK mark + blue "STUDIOS."), transparent background. Use on white/light surfaces.
- `assets/logo-white.png` — white/transparent logotype for dark surfaces (near-invisible on white — this is expected).
- No other illustrations, photography, icon sprites or background imagery were supplied. UI kit and slide screens use grey placeholder blocks labelled for the kind of image that belongs there (do not treat placeholders as final imagery).

## Index

- `styles.css` — root stylesheet, imports the token files below.
- `tokens/colors.css`, `tokens/typography.css`, `tokens/spacing.css` — CSS custom properties (base + semantic).
- `guidelines/` — foundation specimen cards (Type, Colors, Spacing, Brand groups) shown in the Design System tab.
- `assets/` — logo files.
- `components/core/` — Button, IconButton, Badge, Tag; `components/forms/` — Input, Select, Checkbox, Switch; `components/feedback/` — Card, Tooltip, Tabs, Dialog. See each directory's `.prompt.md` for usage.
- `ui_kits/marketing-site/` — click-through recreation of a JMK Studios marketing site (home, services, contact) built from the components above.
- `slides/` — sample slide layouts (title, service/section, big quote, comparison) for pitch decks in the JMK visual style.
- `SKILL.md` — portable skill file for use in Claude Code or other agent environments.

## Intentional additions

No source defined a component inventory, so a standard primitive set was authored, sized to what the marketing UI kit and slide templates actually use: Button, IconButton, Badge, Tag, Card, Input, Select, Checkbox, Switch, Tabs, Tooltip, Dialog.
