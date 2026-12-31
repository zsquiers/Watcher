# Watcher design

How Watcher looks and behaves, and why. Read this before changing anything visual. `PROJECT_STANDARDS.md` covers content, sourcing, code and testing; this file covers the look.

When a change adds or alters a pattern here, update this file in the same pull request. Record the reason in the decision log at the end.

## Identity

**What it is.** A public research guide to UFO/UAP history: who in government handled it, where cases happened, and when, with every claim shown beside the record.

**Who it's for.** Curious general readers, researchers and journalists. Many arrive from a podcast or a news story and want to check something quickly.

**What it should feel like.** Reading a well-kept case file, or watching a radar scope in a chart room. Calm, exact and a little uncanny. Never sensational, never "sci-fi". Trust comes from the sourcing, so the design should read as careful rather than flashy.

**What makes it Watcher, not a template:**
- The **two themes are two worlds with one layout**: light is the case file (archive-grey paper, serif, ink, rubber stamps) and dark is the chart room (deep teal, grid, pale cyan signal); claim statuses are stamps in both. A deep teal header ties them together.
- **Monospace for anything you could look up**: dates, years, coordinates, counts, file labels and source types.
- **Statuses are stamps**, not pills, in both themes.
- **Rules, not shadows.** Edges are drawn with lines; nothing floats, glows or lifts.
- **A drawn map**, not a tile map: our own outlines on a paper chart or a chart-room screen.

**Writing voice.** Plain, specific and attributed ("he says", "according to the FBI"). Short sentences. No hype words ("shocking", "bombshell"), no exclamation marks. Labels say what a control does ("Show on map", not "Explore!").

## Themes and color

All colors are CSS custom properties set on `:root` in `index.html`, in the block headed `Watcher look`. Use the tokens. Don't write raw hex values into new rules, except inside canvas drawing code, which can't read CSS variables (see "Map" below).

The theme follows the visitor's system setting until they press the sun/moon button. The choice is saved in `localStorage` as `watcher-theme` and set on `<html data-theme>` before first paint.

### Core tokens

| Token | Light: case file | Dark: chart room | Used for |
|---|---|---|---|
| `--bg` | `#E3E4E0` archive grey | `#003747` deep teal | Page background |
| `--vpbg` | `#D9DBD6` | `#002E3C` | Behind the org chart, timeline and welcome screen |
| `--card` | `#F3F3F0` | `#065465` | Cards, buttons, boxes |
| `--panel` | `#F3F3F0` | `#04495A` | Details panel, floating controls |
| `--ink` | `#15171A` | `#EAF4F6` | Main text, strong rules |
| `--ink2` | `#4F545B` | `#A9C9D0` | Secondary text, labels |
| `--line` | `#7E848B` | `#06768D` | Stronger borders |
| `--hair` | `rgba(21,23,26,.2)` | `rgba(234,244,246,.16)` | Hairline borders and dividers |
| `--grid` | `rgba(21,23,26,.06)` | `rgba(143,220,235,.05)` | Grid lines, hover tint |
| `--focus` | `#046276` teal | `#8FDCEB` pale cyan | Focus rings, links, the selected item |
| `--amber` / `--amber-bg` (coral) | `#A33A1C` / `#F3DACF` | `#FFA88D` / `#2E1A14` | Active offices, pressed toggles, eyebrows, the welcome card's accents |
| `--alarm` | `#B3261E` | `#FFB347` | Reserved for warnings |

The teal palette comes from five steps: `#003747`, `#04495A` (between the first two), `#065465`, `#046276` and `#06768D`.

The header bar and the top of each entry use `--hd-*` tokens, the same in both themes: `--hd-bg #003747`, `--hd-btn #065465`, `--hd-line #06768D`, `--hd-ink #EAF4F6`, `--hd-ink2 #A9C9D0`.

Background texture is `--paper`: faint horizontal print lines in light and a 28px grid in dark. It's used on the details panel in both themes and on the welcome card in light only; in dark the welcome card is a plain panel.

### Statuses (claims ledger)

`--st-*` tokens, one per status. Dark values are brightened so each passes 4.5:1 on the teal cards:

| Status | Light | Dark |
|---|---|---|
| Confirmed | `#0B6E67` | `#6FE0D2` |
| Partly confirmed | `#2E7559` | `#A2E2C4` |
| Disputed | `#94580A` | `#F5BE6A` |
| Contested | `#80580E` | `#EACB86` |
| Unverified | `#5F6B79` | `#C6D2DC` |
| Officially denied | `#6A4BA6` | `#D0BFF4` |
| Officially explained | `#29629F` | `#AACFF4` |
| Shown false | `#B23A3A` | `#F8B0B0` |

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
| Header | Deep teal bar in both themes: logo, subtitle, view switcher, tools | Buttons are `--hd-btn` with `--hd-line` borders. The view switcher's active segment is near-white with teal text. Pressed toggles are `--hd-line`. |
| Buttons | `--card` fill, 1px `--hair` border, mono 13px | Pressed toggles use `--amber-bg` and `--amber`. Square icon buttons are `.sq`, 36px. |
| Details panel (`#panel`) | Deep teal title block (eyebrow in amber, title, subtitle), then chips, key facts, text, claims, sources | Key facts (`.kf`) are a mono definition list between dashed rules. |
| Claim status (`.stb`) | Double-ruled rubber stamp, rotated −3°, in both themes (in the status colour). | Inside lists (`.clx`) the stamp isn't rotated. |
| Claims ledger (`#ledger`) | Page of claim cards under the shared header | The site header stays above it, with Claims pressed and the tagline changed; the header's theme switch and view buttons are used, so the ledger's own switch and close button are hidden. The quiz button sits by the title; on phones it drops below it. |
| Connections (`#conn`) | Network graph under the shared header | Same header as the views, with Connections pressed. Its own row holds the search, Fit all, maximize and the category filters. Maximize still goes full screen over the header. |
| Org Chart boxes (`.node`) | Square boxes; collapse chevron (`.ntog`) top right | Selected box gets a `--focus` ring. A collapsed box shows its hidden count in amber. |
| Map pins | HTML layer above the canvas; labels are mono uppercase on a `--panel` chip | Labels are placed only where they don't collide. |
| Map key (`.fkey`) | `--panel` card, ink text | Struck-through rows are hidden categories. |
| Welcome screen (`#welcome`) | One bordered card on `--vpbg`: the Claims ledger first, then the three views, Connections and the quiz | When it opens, focus goes to the card itself (no ring), so screen readers start inside it and Tab reaches the first control. |
| Place link (`.gmap`) | "Open in Google Maps ↗", mono, underlined | Earth places only. |

## Map

The map is drawn on a canvas from the site's own data (`data/geo.json`, plus `data/detail.json` on deep zoom over the U.S.). There's no tile service and no map library.

- **Light:** a paper chart. Ocean `#C9D6D9`, land `#F3F3F0`, deep teal coastlines `#003747`, dashed borders, a serif for place names, and a printed star chart around the globe.
- **Dark:** a chart-room screen. Ocean `#003747`, land `#065465`, pale cyan coastlines `#8FDCEB`, a 28px grid in space, and mono place names.
- Colors live in `MPL` and `MPD` in `index.html`, and label styles in `mkLST(dark)`. `mapTheme()` swaps them when the theme changes.
- Stars, constellations, the Sun and the Moon are flat marks: no glow sprites or shading.
- From afar, Earth is NASA's cloud-free Blue Marble photo (`img/earth/earth-bluemarble-2k.jpg`) in the same two tones, under the drawn coastlines, borders and labels. WebGL draws it on the canvas beneath the map (`#moonc`, raised under `#globe` by `body.earthphoto`), and the map canvas cuts a window in its globe to show it; nothing is copied between canvases, which some browsers return blank. The window closes between zoom 4 and 8 with the 2k photo; once you zoom in, a sharper 8k photo loads (4k on small screens or graphics cards), and the window then closes between about 6.5 and 13, leaving the flat drawn map that is always painted underneath. The Moon and Mars likewise load 8k images when zoomed in (`texUp` in the code); a lower image never replaces a sharper one.
- The Moon and Mars keep their photographic textures for the surface detail, but the shader redraws each in the theme's two tones: dark areas in `bA`, bright areas in `bB`, and an outline in `rim`. They're lit evenly all over, with no night side (`bN` is kept in the shader but unused). Light is `#7D888D`, `#F3F3F0` and `#A3ACAF` with a `#003747` outline; dark is `#04495A`, `#CFE4E9` and `#012630` with a `#8FDCEB` outline. Each texture has its own brightness range (`LV`) so its features fill the two tones.
- Street-level detail is handed off to Google Maps through each place's link.

## Motion

- Motion is for feedback and orientation only: flying the globe to a place, opening and closing the panel, collapsing a branch while keeping it in place.
- No decorative motion: no parallax, scroll-triggered animation, carousels or hover lifts. The one exception: org chart boxes grow slowly by 5% under the mouse (no shadow, mouse only, off with reduced motion).
- Short and plain: 150–250ms, `ease` or `ease-out`. Globe flights are longer (700–1400ms) because they carry the viewer somewhere.
- Switching to the Moon or Mars is instant, with no flight. Back to Earth returns to the exact view you left.
- `prefers-reduced-motion` turns flights into jumps (`RM` in the code) and removes transitions.

## Layout and responsiveness

- One page, three views (org chart, map, timeline) plus the ledger and Connections, which sit under the same header, and the full-screen quiz. Each has its own address: `#/org`, `#/map`, `#/timeline`, `#/claims`, `#/connections`.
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

## Decision log

| Date | Decision | Why |
|---|---|---|
| Dec 2026 | Two themes: case file (light) and tracking console (dark), one layout | The old look read as a generic template; these fit the subject and give the site an identity. |
| Dec 2026 | Square corners; rules instead of shadows; no glows, lifts or blur | These effects were the most recognisable template signals. |
| Dec 2026 | Fonts: Source Serif 4, Inter Tight, IBM Plex Mono (replacing Barlow, Barlow Condensed and Cormorant Garamond) | A reading face per theme plus one mono for facts and controls. |
| Dec 2026 | Claim statuses as stamps (light) and signal dots (dark) | Statuses are the site's core idea; they should look like part of the record, not like tags. |
| Dec 2026 | Drawn map replaces the street map, Satellite, 3D terrain and Clouds | Faster (about 8 MB less on first view), self-contained, and distinctive. Google Maps links cover street detail. |
| Dec 2026 | Each place links out to Google Maps | Keeps street-level detail one click away without loading a map service. |
| Dec 2026 | Light theme moves from warm cream to archive grey | Cream with a serif is a common AI-page look; grey reads as official paper and lets the colored marks stand out. |
| Dec 2026 | Dark theme moves from black and signal green to the owner's deep teal palette, with pale cyan as the signal; deep teal header and entry title block in both themes | The owner chose the teal; it ties the two themes together and reads less like a terminal. |
| Dec 2026 | Moon and Mars redrawn in the theme's two tones, with flat Sun marks and no Earth glow | The photographs looked out of place next to the drawn Earth. |
| Dec 2026 | Moon and Mars switch instantly instead of flying there | The owner tried a smoother flight and preferred no flight at all. |
| Dec 2026 | Welcome screen: Claims ledger moved to the top; "Continue where you left off" removed | The owner wanted the ledger to lead; the last entry read is still on the Your notes page. |
| Dec 2026 | Earthrise removed, along with Earth drawn in the Moon's sky | The owner didn't want it. |
| Dec 2026 | Day/Night removed; the Moon and Mars are lit evenly | The site is moving away from realism. |
| Dec 2026 | Earth shown as a two-tone satellite photo from afar, like the Moon and Mars | The owner liked the realistic but on-palette look of the Moon and Mars. A cloud-free image keeps the land visible. |
| Dec 2026 | "Flight paths" renamed "Paths and zones"; it also shows the Bermuda and Bridgewater triangles | Zones are the same kind of overlay as paths; an opened zone always shows. |
| Dec 2026 | Light/dark switch on the claims ledger | The ledger covers the header, so it needs its own switch. |
| Dec 2026 | "Ley grid" button: the world grid as a dotted ink overlay, off by default | The owner asked for ley lines; one published grid, drawn neutrally and tied to its unverified claim card. |
| Dec 2026 | On phones, the map's "What's here" button sits top left, opposite the compass | Top right it covered the top of the globe when the map opened. |
| Dec 2026 | No grid on the dark welcome card | The owner preferred the plain teal card; the grid stays on the details panel. |
| Dec 2026 | The accent (`--amber`) changes from gold to coral | The owner chose coral from five options. The dark value is a light coral (`#FFA88D`) so small text keeps 4.5:1 on the teal cards; the map's UAP-site orange is unchanged. |
| Dec 2026 | Claim statuses use the rubber stamp in dark too, replacing the signal dots | The owner preferred the stamp; one look for statuses in both themes. |
| Dec 2026 | Claims and Connections keep the site header; each view gets its own address | The owner wanted all five to share the same top of the page. The header's second row is replaced by each one's own controls; the ledger's separate light/dark switch is no longer needed. |
| Dec 2026 | Header buttons at the top right on desktop | The owner wanted Claims, the views, Connections and the theme switch in the same spot on every page. Zoom and Fit (views only) sit to their left so the shared buttons never move; the tagline sits on its own line under the logo (cut with an ellipsis if it's too long) so the logo is in the same place on every page, and on tablets (641–1120px) the buttons drop to a right-aligned second row. Phones are unchanged. |
| Dec 2026 | One joined group for the five pages: Claims, Org Chart, Map, Timeline, Connections | Claims and Connections are pages now, not pop-ups, so the header reads as picking one of five; the order matches the welcome card. On phones the group fills its own row. Zoom, Fit and the theme switch stay separate. |
| Dec 2026 | Desktop header order: search, page buttons, zoom and Fit, theme switch | The owner asked for search to the left of Claims, and zoom to the right of Connections next to the theme switch. On Claims and Connections, zoom and Fit are hidden but keep their space, so the logo, search, page buttons and theme switch sit in the same place on all five pages. |
| Dec 2026 | Org Chart boxes grow 5% on hover, over 0.45s | The owner asked for it. It is a scale only, with no shadow or lift, and only for a mouse, and it is off with reduced motion. |
| Dec 2026 | Ley grid overlay removed from the Earth and Moon globes | The owner asked for it to go. The ley-line claim card and its sources stay. |
| Dec 2026 | On phones the five page buttons always fit on one row | Connections was cut off on narrow screens or with browser text zoom. The labels now shrink slightly (down to 10px) rather than clip, and all five use the same size. |
| Dec 2026 | Welcome card is spun aluminium, like a saucer's hull | The owner asked for a brushed, metallic UFO look inside the card. A grey concentric-brushing texture made for the site (`img/texture/spun-aluminium.jpg`) and a conic "bow tie" sheen are blended into the card colour with soft-light; in light mode the card is a pale metal grey (#D5D8D4) so the brushing shows, and the boxes on it stay paper-coloured. An approved exception to "no decorative texture". |
| Dec 2026 | The Org Chart zooms to fit and centres what's shown when the key changes | The owner asked for it. It fits the boxes that are not dimmed, never zooming out past Fit; with nothing shown it falls back to Fit. |
| Dec 2026 | The Org Chart always opens on the U.S. with every box type shown | The owner asked for Show all by default. Opening the site straight onto the chart now gets the same first view as clicking Org Chart (fitted on wide screens; centred on AARO with its panel open on phones). |
| Dec 2026 | The Sun in the globe's sky is a solid disc with eight short rays; the Sun and Moon are labelled | The ring-and-dot star-chart symbol read as a target. A solid disc pairs with the Moon marker, thin rays match the constellation line weight, and "SUN" and "MOON" use the constellation label style. No glow. |

## Open questions

- Should the entry pages (`pages.css`) adopt the same two themes?
