# Watcher design

How Watcher looks and behaves, and why. Read this before changing anything visual. `PROJECT_STANDARDS.md` covers content, sourcing, code and testing; this file covers the look.

When a change adds or alters a pattern here, update this file in the same pull request. Record the reason in the decision log at the end.

## Identity

**What it is.** A public research guide to UFO/UAP history: who in government handled it, where cases happened, and when, with every claim shown beside the record.

**Who it's for.** Curious general readers, researchers and journalists. Many arrive from a podcast or a news story and want to check something quickly.

**What it should feel like.** Reading a well-kept case file, or watching a tracking screen. Calm, exact and a little uncanny. Never sensational, never "sci-fi". Trust comes from the sourcing, so the design should read as careful rather than flashy.

**What makes it Watcher, not a template:**
- The **two themes are two worlds with one layout**: light is the case file (paper, serif, ink, rubber stamps) and dark is the tracking console (near-black, grid, signal green, status dots).
- **Monospace for anything you could look up**: dates, years, coordinates, counts, file labels and source types.
- **Statuses are stamps or signals**, not pills.
- **Rules, not shadows.** Edges are drawn with lines; nothing floats, glows or lifts.
- **A drawn map**, not a tile map: our own outlines on a paper chart or a console screen.

**Writing voice.** Plain, specific and attributed ("he says", "according to the FBI"). Short sentences. No hype words ("shocking", "bombshell"), no exclamation marks. Labels say what a control does ("Show on map", not "Explore!").

## Themes and color

All colors are CSS custom properties set on `:root` in `index.html`, in the block headed `Watcher look`. Use the tokens. Don't write raw hex values into new rules, except inside canvas drawing code, which can't read CSS variables (see "Map" below).

The theme follows the visitor's system setting until they press the sun/moon button. The choice is saved in `localStorage` as `watcher-theme` and set on `<html data-theme>` before first paint.

### Core tokens

| Token | Light: case file | Dark: console | Used for |
|---|---|---|---|
| `--bg` | `#EDE6D6` paper | `#0B1210` | Page background |
| `--vpbg` | `#E6DECB` | `#070C0A` | Behind the org chart, timeline and welcome screen |
| `--card` | `#F6F1E4` | `#0F1A16` | Cards, buttons, boxes |
| `--panel` | `#F6F1E4` | `#0D1613` | Details panel, floating controls |
| `--ink` | `#1D1A16` | `#D8EEE2` | Main text, strong rules |
| `--ink2` | `#5A5144` | `#86A898` | Secondary text, labels |
| `--line` | `#8C806A` | `#3D6352` | Stronger borders |
| `--hair` | `rgba(29,26,22,.22)` | `rgba(120,255,170,.15)` | Hairline borders and dividers |
| `--grid` | `rgba(29,26,22,.06)` | `rgba(120,255,170,.05)` | Grid lines, hover tint |
| `--focus` | `#1F4E79` ink blue | `#5FE39A` signal green | Focus rings, links, the selected item |
| `--amber` / `--amber-bg` | `#8A4B08` / `#EEDDBD` | `#FFB347` / `#2A2010` | Active offices, pressed toggles, eyebrows |
| `--alarm` | `#B3261E` | `#FFB347` | Reserved for warnings |

Background texture is `--paper`: faint horizontal print lines in light and a 28px grid in dark. It's used only on the details panel and the welcome card.

### Statuses (claims ledger)

`--st-*` tokens, one per status. They predate the redesign and keep their original light and dark values for contrast:

| Status | Light | Dark |
|---|---|---|
| Confirmed | `#0B6E67` | `#4CC3B5` |
| Partly confirmed | `#2E7559` | `#7CCBA8` |
| Disputed | `#94580A` | `#E9A443` |
| Contested | `#80580E` | `#D9B060` |
| Unverified | `#5F6B79` | `#9AABBE` |
| Officially denied | `#6A4BA6` | `#B49BE3` |
| Officially explained | `#29629F` | `#7FB0E6` |
| Shown false | `#B23A3A` | `#F08A8A` |

Never rely on color alone: every status is also written out in words.

### Categories

Map pins and timeline marks use `--mil` (military), `--civ` (civilian research), `--co` (companies), `--sec` (secret projects), `--book`, `--film` and `--amber` (UAP sites). They're redefined for the map in `body.mode-map`, light and dark.

## Typography

Three families from Google Fonts, all under the SIL Open Font License:

| Role | Light | Dark | Token |
|---|---|---|---|
| Reading text, headings | Source Serif 4 | Inter Tight | `--f-body`, `--f-head` |
| Labels, numbers, controls | IBM Plex Mono | IBM Plex Mono | `--f-mono`, `--f-ui` |

Rules:
- **Mono** for dates, years, coordinates, counts, key-fact labels (`.kf dt`), eyebrows (`.eb`), source types, statuses, buttons and tabs. It's uppercase with letter-spacing `.06em` when used as a label.
- **The reading face** for entry text, titles and claim text. Buttons that hold content, such as claim rows, search results and welcome cards, use the reading face too.
- Body text is 15px at line-height 1.5. Panel titles (`.ph h2`) are 24px, 28px on the map. Section heads (`h3`) are 17px at weight 600. Ledger title is 34px (28px on phones).
- Nothing below 11px. Map pin labels are 11px mono, which is the floor.
- Canvas text (map labels, Connections graph) uses the same families through the `SERIF`, `SANS` and `COND` constants. Measure text with the same font the CSS uses, or labels will overlap.

## Shape, rules and depth

- **Corners are square.** `border-radius:0` everywhere, except true circles (`50%`): dots, round pins, avatars and logos.
- **No drop shadows, glows, hover lifts or background blur.** Floating things (search results, map controls, tooltips, cards over the map) get a 1px `--ink` border instead. The only box-shadows left are functional: focus and selection rings, pin outlines that keep pins visible on the map, and flag and logo hairlines.
- **The details panel** is separated by a 2px `--ink` rule (left edge on desktop, top edge on phones).
- **Dividers** are 1px `--hair`. Dashed rules mark key-fact blocks.

## Components

| Component | Look | Notes |
|---|---|---|
| Header | Logo, subtitle, view switcher, tools | View switcher is a segmented control (`.seg`). The active segment is ink on paper in light and green on black in dark. |
| Buttons | `--card` fill, 1px `--hair` border, mono 13px | Pressed toggles use `--amber-bg` and `--amber`. Square icon buttons are `.sq`, 36px. |
| Details panel (`#panel`) | Eyebrow, title, subtitle, then chips, key facts, text, claims, sources | Key facts (`.kf`) are a mono definition list between dashed rules. |
| Claim status (`.stb`) | **Light:** double-ruled rubber stamp, rotated −3°. **Dark:** colored dot and label. | Inside lists (`.clx`) the stamp isn't rotated. |
| Claims ledger (`#ledger`) | Full-screen page of claim cards | Header has the quiz button, theme switch (`#lgtheme`) and close button. On phones the quiz button drops below the title. |
| Org chart boxes (`.node`) | Square boxes; collapse chevron (`.ntog`) top right | Selected box gets a `--focus` ring. A collapsed box shows its hidden count in amber. |
| Map pins | HTML layer above the canvas; labels are mono uppercase on a `--panel` chip | Labels are placed only where they don't collide. |
| Map key (`.fkey`) | `--panel` card, ink text | Struck-through rows are hidden categories. |
| Welcome screen (`#welcome`) | One bordered card on `--vpbg` | |
| Place link (`.gmap`) | "Open in Google Maps ↗", mono, underlined | Earth places only. |

## Map

The map is drawn on a canvas from the site's own data (`data/geo.json`, plus `data/detail.json` on deep zoom over the U.S.). There's no tile service and no map library.

- **Light:** a paper chart. Ocean `#D2D9D1`, land `#F4EDDB`, ink coastlines `#3B3226`, dashed borders, a serif for place names, and a printed star chart around the globe.
- **Dark:** a console. Ocean `#07120E`, land `#0F1F18`, green coastlines `#5FE39A`, a 28px grid in space, and mono place names.
- Colors live in `MPL` and `MPD` in `index.html`, and label styles in `mkLST(dark)`. `mapTheme()` swaps them when the theme changes.
- Stars, constellations, the Sun and the Moon are flat marks: no glow sprites or shading.
- The Moon and Mars keep their photographic textures. That mismatch is known; see the open questions.
- Street-level detail is handed off to Google Maps through each place's link.

## Motion

- Motion is for feedback and orientation only: flying the globe to a place, opening and closing the panel, collapsing a branch while keeping it in place.
- No decorative motion: no parallax, scroll-triggered animation, carousels or hover lifts.
- Short and plain: 150–250ms, `ease` or `ease-out`. Globe flights are longer (700–1400ms) because they carry the viewer somewhere.
- `prefers-reduced-motion` turns flights into jumps (`RM` in the code) and removes transitions.

## Layout and responsiveness

- One page, three views (org chart, map, timeline) plus full-screen ledger, Connections and quiz.
- The details panel is a right-hand column on wide screens (`--pw`, 420–620px) and a bottom sheet on phones.
- Breakpoint: 640px. Everything must work at 390px wide with no horizontal scrolling, including the header, which must keep its controls on two rows.
- Touch targets are at least 32px; standard buttons are 36px.

## Accessibility

- Every control is a real `<button>` or link with a readable name.
- Focus rings are 2px `--focus` with a 2px offset, and are never removed.
- Text contrast: `--ink` on `--bg` and `--ink2` on `--card` must stay at WCAG AA (4.5:1) in both themes. Check any new color pair.
- Status is never shown by color alone.

## References

Look to the subject's own world rather than to design galleries:
- Declassified files in the FBI Vault and the CIA Reading Room: typed labels, file numbers, stamps, redactions.
- NARA finding aids and catalog records: plain hierarchy, exact metadata.
- Radar, air-traffic and tracking displays: one signal color on black, a grid, numbers everywhere.
- Printed star charts and USGS topographic maps: ink on paper, restrained labels.
- Long-form investigative pages: clear sourcing and quiet type.

## Known gaps

- The generated entry pages (`people/`, `places/`, and so on, styled by `pages.css`) still use the old look.
- The redesign is an override layer at the end of the stylesheet. Older rules above it still contain pre-redesign values; consolidate them when touching those areas.
- The map's switched-off MapLibre, satellite, cloud and terrain code is still in `index.html`. The About page still credits and names those services.

## Decision log

| Date | Decision | Why |
|---|---|---|
| Dec 2026 | Two themes: case file (light) and tracking console (dark), one layout | The old look read as a generic template; these fit the subject and give the site an identity. |
| Dec 2026 | Square corners; rules instead of shadows; no glows, lifts or blur | These effects were the most recognisable template signals. |
| Dec 2026 | Fonts: Source Serif 4, Inter Tight, IBM Plex Mono (replacing Barlow, Barlow Condensed and Cormorant Garamond) | A reading face per theme plus one mono for facts and controls. |
| Dec 2026 | Claim statuses as stamps (light) and signal dots (dark) | Statuses are the site's core idea; they should look like part of the record, not like tags. |
| Dec 2026 | Drawn map replaces the street map, Satellite, 3D terrain and Clouds | Faster (about 8 MB less on first view), self-contained, and distinctive. Google Maps links cover street detail. |
| Dec 2026 | Each place links out to Google Maps | Keeps street-level detail one click away without loading a map service. |
| Dec 2026 | Light/dark switch on the claims ledger | The ledger covers the header, so it needs its own switch. |

## Open questions

- Should the Moon and Mars get drawn, stylized versions to match Earth?
- Should the entry pages (`pages.css`) adopt the same two themes?
