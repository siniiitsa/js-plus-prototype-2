# Encore Builder — working notes

Read [`README.md`](./README.md) first: it is a full architecture doc and this file does not
repeat it. What follows is only what a fresh session tends to get wrong.

## Tool permissions

Run any shell command and any MCP tool (chrome-devtools, claude-in-chrome, Figma and the rest)
you need for the task without asking first. This does not change when to commit or push: only
when asked.

## Where the code is

All source lives in **`source/`**. Two files at the repo root are *not* source:

- **`index.html`** (~19.8 MB — most of it the inlined photography of all ten templates; 19,831,160 bytes after Paperback's layout-3 pass and sweep, 2026-12-31, 108,155 more than the 19,723,005 Lattice's layout-2 pass and sweep left, 2026-12-28, itself 123,641 more than the 19,599,364 JP-302's Venue Link fix left, 2026-12-23, itself 403 more than the 19,598,961 Backline's layout-2 pass and sweep left the same day, itself 771,113 more than the 18,827,848 Headliner's layout-2 pass and sweep left, 2026-12-21, itself 822,090 more than the 18,005,758 Midcentury's layout-2 pass and sweep left, 2026-12-18, itself 752,745 more than the 17,253,013 Paperback's layout-2 pass and sweep left, 2026-12-16, itself 149,124 more than the 17,103,889 Midcentury's layout-1 pass and sweep left, 2026-12-14, itself 719,167 more than the 16,384,722 the wide-header QA fixes (`87304b4`) left, 2026-12-10, itself 4,999 more than the 16,379,723 after the sticky-nav ticket's desktop bar and pinned bar, 2026-12-09, 21,672 more than the 16,358,051 Lattice's bio foot printed the town alone left, 2026-12-08, itself 199 more than the 16,357,852 the menu button's Tab-order fix of that day left, itself 32 more than the 16,357,820 the repertoire keyboard fix's second pass of 2026-12-07 (Lattice, Paperback, Headliner, Backline and layout 2) left, itself 800 more than the 16,357,020 its first pass left, itself 895 more than the 16,356,125 the focus ring on the enquiry and repertoire-search boxes of the same day left, itself 672 more than the 16,355,453 the header menu's keyboard fixes of that day left, itself 1,531 more than the 16,353,922 the enquiry-line fix for Paperback, Headliner and Backline of 2026-12-04 left, itself 438 more than the 16,353,484 Lattice's enquiry-line fix of the same day left, itself 78 more than the 16,353,406 the enquiry form's stale-prompt fix of the same day left, itself 606 fewer than the 16,354,012 the classic themes' enquiry-line fix of that day left, itself 210 more than the 16,353,802 Paperback's QA round 2 of the same day left, itself 6,562 more than the 16,347,240 Backline's QA round 4 of the same day left, itself 32,022 more than the 16,315,218 Lattice's QA fixes of 2026-12-03 left, itself 9,876 more than the 16,305,342 Paperback's QA round 1 merged with Headliner's and Backline's QA on `main` that day left, itself 20,182 more than the 16,285,160 Headliner's QA fixes of 2026-12-01 left, itself 4,812 fewer than the 16,289,972 Backline's QA round 3 of the same day left (the deleted `headliner-shot-2.jpg` outweighs the new code), itself 10,846 more than the 16,279,126 Backline's QA round 2 of 2026-11-30 left, itself 26,671 more than the 16,252,455 Backline's release ticket of 2026-11-27 left, itself 3,687 more than the 16,248,768 the header background fix of that day left, 1,634 more than the 16,247,134 the layout-1 repertoire pager fix left, itself 673 more than the 16,246,461 JP-172's held pager on the other eight templates left, itself 936 more than the 16,245,525 the Backline QA fixes of 2026-11-26 left, itself 841 more than the 16,244,684 JP-173 left, itself 240 more than the 16,244,444 JP-171 left, itself 32 more than the 16,244,412 Backline's tear and grain fixes left, itself 756 more than the 16,243,656 its pass left, which was +0.94 MB on the 15.31 MB the Headliner pass left, itself +0.72 MB on the 14.59 MB before it, which was +1.56 MB after the Paperback pass, on the 13.03 MB the Lattice pass left, +1.10 MB) is the generated
  single-file build, committed so the demo is
  double-clickable. Never hand-edit it.
- **`mock-template.html`** (~12 MB, untracked) is a reference artefact.

`SPEC.md` is the normative spec that README and code comments number against (§3, §10.2, …).
It has been removed from the working tree but lives on in git history — read it with
`git show 8fa8ff4:SPEC.md`.

Design-pass plans live in **`plans/<template>/`**, one file per pass — Retro's are
`plans/retro/layout-2.md` … `layout-4.md`. Start at [`plans/README.md`](./plans/README.md).

## Commands

```bash
cd source
npm install
npm run dev              # Vite dev server with HMR
npm run build            # → source/dist/
npm run build:standalone # → source/dist-standalone/index.html
```

Refreshing the committed double-clickable app is a deliberate, separate step — no build script
does it for you:

```bash
cp source/dist-standalone/index.html index.html
cp source/public/published.html published.html
```

**Both files go to the root.** The site is served from the repo root, and Publish → Open requests
`published.html` beside `index.html`; if it is missing the host answers with its own 404, whose CSP
blocks Google Fonts and the YouTube iframe (JP-134). `openPublished` detects that (it looks for
`<meta name="encore-published">`) and falls back to `about:blank`, but the fallback cannot play YouTube.

## Source files

The hand-written code is `src/builder/` (`EncoreBuilder.jsx`, `EncoreSection.jsx`, `data.js`,
`photos.js`, and `paperbackArt.jsx`, `headlinerArt.jsx`, `backlineArt.jsx`, `midcenturyArt.jsx` and `latticeArt.jsx`, Paperback's doodle art, Headliner's line art, Backline's torn seams, grain, tape and stamps, Midcentury's flat shapes, and Lattice's layout-2 signs), `src/index.css` (which imports `backline-fonts.css`, Backline's two faces) and `src/App.jsx`. Everything under `src/components/ui/` is stock
shadcn.

`photos.js` is the only module that imports the files in `src/builder/photos/`. Keep those
imports out of `data.js` — it is documented as pure, import-free data, and the assets are ~10.8 MB (142 files).

## The one architectural rule

Two styling systems, deliberately (README §"Two styling systems, deliberately"):

- **Builder chrome** — top bar, sidebar, edit panel, drawers, sheets, toast — uses Tailwind v4
  utilities and shadcn/ui on the tokens in `src/index.css`.
- **`EncoreSection.jsx`** uses **neither**. Every value is an inline `style={{}}`, because
  section colours are arbitrary runtime hexes (`background: s.bg` where `s.bg` is `#7A58A7`).
  Its only library imports are `lucide-react` and, for the events map, the leaf module `RealMap.jsx`
  (MapLibre; `notes/map.md`, *The real map*), plus Paperback's `paperbackArt.jsx`, Headliner's `headlinerArt.jsx`, Backline's `backlineArt.jsx`, Midcentury's `midcenturyArt.jsx` and Lattice's `latticeArt.jsx` (pure SVG functions,
  no hook, no library: `notes/templates.md`, *Paperback*, *Headliner*, *Backline*); from React it takes `useId`, `useState` and
  `useRef` — and no effect.

Do not try to unify them. Only `.hv-indent`, `.hv-acbord` and `.hv-acfill` cross the boundary,
because each reads the per-section `--ac` / `--acFg` custom properties (`.hv-focus`, the focus ring of a pressable span (the header menu's, the repertoire's chips, `Pager`, Midcentury's pricing tabs and form chips, Paperback's layout-2 and layout-3 gallery tiles, plan pills, calendar rows, venue rows and review tiles, Midcentury's layout-2 `Menu` box, video player and rows, gallery label and tiles, plan pills, calendar tabs, rows and arrows, venue rows, zoom discs and map links, form submit, review tiles and footer links, Backline's layout-2 video player and rows, its gallery's play, label and tiles, its pricing's package names and plan button, its calendar's tabs, strips and arrows, its map's venue rows, zoom discs and map links, its form's submit, its review tiles and button and its footer's links and button, Lattice's layout-2 video player, rows, `Follow` and `View all`, its gallery's play, label and tiles, its pricing's package names and plan button, its calendar's tabs, strips and arrows, its map's venue rows, tickets, pills, pager, zoom squares and Expand view, its form's submit, its review tiles and Book now and its footer's links and Book now, and Headliner's layout-2 video player and rows, gallery label and tiles, plan pills, calendar tabs, rows and arrows, venue rows, zoom discs and map links, form submit, review tiles, pricing's and the testimonials' pills and footer links), crosses too, reading `--hvRing` or else `currentColor`, and `.hv-menu`, the same ring on the open menu's links, reading its `--menuInk`; and `.hv-field` / `.hv-search`, the ring on the published enquiry and repertoire-search boxes, reading `--boxRing`; not `--ring`, which is the chrome's own token). One rule reads a custom
property the same way (JP-093, user call, 2026-10-01): `index.css`'s `::placeholder` is
`opacity: var(--ph, .45)`, and a box whose frame states its placeholder's strength sets `--ph`
inline. Ten sets do. The enquiry form's four label-in-box inputs (layouts 2 and 3, both bodies)
set `--ph: 1`, because their placeholder is the box's only label. Pop's layout-1 form sets
`--ph: 0.8` on each live box, its frame's white at 80% (JP-119, user call, 2026-10-08). Pop's
layout-1 repertoire search sets `--ph: 0.8` too, and its canvas span draws the same, though its
frame states 50% (JP-119's retest, user call, 2026-10-12: 3.07:1 where 50% is 2.07:1). Paperback's
layout-1 form and its footer guest-list box (JP-227) set `--ph: 0.565` on their boxes, the frame's ink at that tint on white (`PAPER_FORM_PH`;
the label sits above the box, so the placeholder is a hint). Paperback's layout-2 form sets `--ph: 0.607` on its boxes and canvas spans, the frame's `#6B6B6B`
on white (`PAPER2_FORM_PH`; user call, 2026-12-16, `plans/paperback/layout-2.md` section 10), and its layout-3 form the same (user call, 2026-12-29). Midcentury's layout-2 form sets `--ph: 0.675` on its boxes and canvas spans, the frame's navy at 75 % inside a box at 90 %
(`MC2_FORM_PH`; user call, 2026-12-18, `plans/midcentury/layout-2.md` section 10); its layout-2 repertoire search stays at .45 (user call). Headliner's layout-2 form sets `--ph: 0.66` on its boxes and canvas spans, the frame's `#5A5348` on the cream box
(`HL2_FORM_PH`; user call, 2026-12-21, `plans/headliner/layout-2.md` section 10); its layout-2 repertoire search stays at .45 (user call, section 5). Backline's layout-2 form sets `--ph: 0.75` on its boxes and canvas spans, the frame's ink at 75 % on the cream card
(`BL2_FORM_PH`; user call, 2026-12-22, `plans/backline/layout-2.md` section 10). Lattice's layout-2 form sets `--ph: 0.614` on its boxes and canvas spans, the frame's grey on the pale box
(`LT2_FORM_PH`; user call, 2026-12-24, `plans/lattice/layout-2.md` section 10). Every
other placeholder is a hint at .45, so a box joins by a call, not by the rule alone: **Headliner's layout-1 repertoire search and form boxes
draw at .45**, not the frame's `#757575` (about .59 of the ink on the cream), and a `--ph: 0.6` join is the user's call (the plan's *For the user*, sections 5 and 9). **Backline's layout-1 repertoire search and form boxes draw at .45 too** (the form's frame is about .57 of the ink on its card), on the same terms, and so does its layout-2 repertoire search (user call, 2026-12-22), as does Lattice's (user call, 2026-12-23). **So do Midcentury's layout-1 repertoire search and form boxes** (user calls, 2026-12-13 and 12-14; each frame's `#757575` is about .6 of the navy on cream). The footer guest-list boxes draw at .45 as well, where each frame states `#757575` (Backline's, JP-190, on the olive; Headliner's, JP-211, on `#1E1E1E`).

Every section is projected through **`sectionVm()`** into a flat, fully-resolved view-model
before rendering, so `EncoreSection` does zero colour maths. `sectionVm` takes `themeIdx` as an
argument rather than reading state, so previews can render a theme that is not the active one.
The **enquiry form, the calendar's layout-4 wizard and the footer guest lists (Backline's, Headliner's and Midcentury's layout 1, and Paperback's) are the exceptions to "fully-resolved"**:
the form's `vm.formMailto` and `vm.formCheck`, the wizard's `vm.calWizard.dateOf` (JP-052),
`vm.calMailto` and `vm.calCheck` (JP-053), and the footer's `vm.footMailto` (JP-190; JP-227 gave Paperback's layout 1 the same key), are *closures*, not values, because their inputs are
the visitor's keystrokes and `sectionVm` never sees those. Everything else about them — the
address, the labels, the casing, the date parse and the booked and past tests — is still bound in
`sectionVm`, so `EncoreSection` hands over indexes and raw strings and composes nothing. They are
the only function-valued keys on the whole view-model.

**Four inputs name the rest of the page**, because a few seams are drawn against a neighbour that
may or may not stand there, and one number counts the sections. The fourth is **`secNo`** (JP-196),
the section-eyebrow number of Backline's layout 1 (two digits) and Lattice's (three, JP-241 … JP-243): the canvas, `PublishedPage` and the edit panel's
`LayoutPicker` pass `eyebrowNo(sections, i, themeName)` (`data.js`), and a caller with no page gets
the frame's own number for the category (`notes/templates.md`, *Backline*, *The section eyebrows*; *Lattice*, *The numbered section eyebrows*).
Lattice's count also takes the enquiry form, which draws nothing, and hands the testimonials the number alone (`vm.secNum`).
**A new `sectionVm` caller that has the page's array passes it.** Of the other three, `page` is the header's design (the footer's seat, below). `above` and
`below` are the *categories* of the sections either side (`plans/video.md`, session 3): the canvas
and `PublishedPage`, the two callers that hold the page's array, pass the section **drawn** above (`drawnAbove(pageRows(…))`, which is `arr[i - 1]` on every page that does not compose) and
`arr[i + 1]?.cat`, and `sectionVm` folds them into booleans, `vm.videoAbove` / `vm.videoBelow` and
`vm.mediaAbove` (`above === 'media'`). Lime's layout-4 media and gallery draw their arcs against
the video's band only while it stands between them, and Grunge's 390 video continues the media's
band in a torn head only while the media stands directly above. **A caller that passes none** (the
layout picker's thumbnails, the setup modal's cards, the harness without `&above=` / `&below=`)
renders the seam fitted without a video, so a page whose video was deleted or never added keeps
the 2026-09-18 call. Editorial and Pop read neither `above` nor `below` (their seams are straight);
the only readers of the two neighbour keys are Lime's media and gallery and Grunge's video
(`notes/video.md`), while `page` is read by the footer's seat (below).
**A fifth, `aboveArch`** (Paperback layout 2's session 0, 2026-12-14, `plans/paperback/layout-2.md` call 4): the `arch` of
the section above, passed beside `above` by the canvas and `PublishedPage` (off the array the unplayable video has left), and
as `&above=<cat>:<arch>` by the harness. With it, `sectionVm` gives Paperback's five layout-2 wedge sections (media, video,
repertoire, gallery, pricing) **`vm.seamAbove`**: the neighbour's ground through `seatScheme`, `null` where it equals the
section's own, and the frame's colour when no caller names the neighbour's layout. It is the third reader of the neighbour.
**Paperback's layout 3 reads it too** (its session 0, 2026-12-28, `plans/paperback/layout-3.md`): the repertoire, calendar, gallery, map and form, `null` in the composed row.
**Its repertoire rises over the layout-3 media or bio above it** (`vm.seamRise`, a negative margin, its section 5), and **`vm.blobAbove`** there tells the section below to draw the repertoire's blob at 768 and 390 (the calendar, the gallery, the map and the form do). Directly over the footer, or any section of the same indigo, it draws none (`vm.blobOff`, off `below` and **`belowArch`**, the layout of the section below, which the canvas, `PublishedPage` and the harness's `&below=<cat>:<arch>` pass; its only reader). **A slanted section under the layout-3 form meets it straight** (`underForm3`, the sweep, 2026-12-31).
Its sections standing in that row (`vm.inColumn`) read `above` / `aboveArch` / `below` for their insets (`vm.columnTop`, `vm.columnFoot`) and paint no ground, so the row's own shows (its section 2), with the page's wave behind both columns (`arrangeRows`' `wave`, its section 4).
**Backline's layout 2 is the fourth** (its session 0, 2026-12-22, `plans/backline/layout-2.md`): every section but the header opens under a torn edge in `vm.seamAbove`,
and **`vm.seamGround`** names that ground's paper (`BL_GROUND`), which picks the torn strip, fringe and grain; `BacklineSeam` (`backlineArt.jsx`) draws it. All twelve are fitted: the header (section 1, no seam), the bio (section 2), the media (section 3), the video (section 4), the repertoire (section 5), the gallery (section 6), pricing (section 7), the calendar (section 8), the map (section 9), the form (section 10), the testimonials (section 11) and the footer (section 12), 2026-12-22. **The narrow media tells its neighbour from the olive its head stands on**, not from its dark seat, and tears a second time inside (`notes/media.md`).
The gallery reads it twice (section 6): **`vm.blobAbove`** is true where the section above is the layout-2 repertoire (or no caller
names it), and only then does the gallery's wedge carry the foot of the repertoire's blob.

## Navigation and state

No router, no context, no state library. One flat `useState` object `st` in `EncoreBuilder`,
mutated through a single `patch()` helper.

- **The page is rows, and nearly every row is one section.** The exception was layout 3's
  composed page (**Paperback's alone since 2026-12-28**: the calendar's layout 3 was removed on 2026-11-13 and is back for that one
  template, `CAL_LAYOUT_3` in `data.js`, so no other page composes; `plans/paperback/layout-3.md`): at desktop, `pageRows()` in `data.js` stands a calendar on layout 3 in a
  right column beside the bio / media sections on layout 3 directly above it, and
  `arrangeRows()` in `EncoreBuilder.jsx` draws that row as a grid (`columnSplit` / `rowLook`: 858fr : 405fr inside the
  page gutter; Paperback's 886.7 : 431.3 on its own side and ground). Both the editor canvas and `PublishedPage` go through the pair, and the
  sections in it are built with `sectionVm({ column: true })`, which drops their horizontal
  padding. **The right cell is sticky** (JP-043, user call, 2026-09-24; no Frame 300 declares
  it): `position: sticky; top: 0; alignSelf: start` on the cell div (Paperback's, published, sticks `lift` higher: `COLUMN_SPLITS`, `notes/calendar.md`), not the calendar's root,
  so the calendar stays in view while the left column scrolls and the one-row grid area
  releases it at the row's end. **The canvas sticks too** (JP-072, user call, 2026-09-28,
  reopening JP-043's "inert on the canvas"): the card round the page clips with
  `overflow: clip`, not `hidden`, which would make the card, which never scrolls, every sticky
  box's scroll container. So the canvas's scroller is what they stick to, 28px down, since a
  sticky box stops at its scroller's padding edge, where the published tab's pins at 0. That
  holds for every sticky box the page carries, not the cell alone: repertoire layout 4's A–Z
  rail at desktop and the form's layout-2 card at desktop and 768 stick on the canvas as well (Paperback's, Midcentury's, Headliner's, Backline's and Lattice's layout-2 cards, own trees, are not sticky: each plan's section 10).
  Do not put `hidden` back on the card. A window shorter than the cell (~680 at 1440) pins it
  with its foot below the fold until the row ends. Tablet and mobile never compose. `PAGE_ORDERS[2]` is the narrow frames' order —
  media, repertoire, calendar — and at desktop `pageRows` looks past that one layout-3
  repertoire, composing the columns and standing the repertoire after them; moving a section
  out of the run undoes it.

- `st.stage` is `'template' | 'editor'` — an early return dispatches to `TemplateStage`, else the
  inline editor JSX. **There is no header stage any more**: SPEC §6's full-screen picker is gone,
  and picking a template opens the editor on the built page with `st.onboard` armed. The header
  choice is then asked for by the **setup modal** — a `Dialog` over the finished page rendering
  `HeaderChoices` — see README "Choosing a header". Its cards commit on click, not on hover;
  there is no preview state. **A card lays out the whole page, not only the header**: the layout
  indices are aligned across categories by construction (layouts 1, 2, 3 and 4 of every section
  are one Figma page each), so `pickHeader` writes `arch` to *every* section, folded through
  `pageLayout()` in `data.js` — `i % designCount(cat)`, which is always a row the layout picker
  can highlight, and is the lowest `arch` rendering the design asked for. It also **reorders**
  the page into `pageOrder(i)` (`data.js`), because each Figma page stacks its sections in its
  own order — layout 2's reads repertoire before gallery and map after calendar. **It also adds
  or drops the one section whose frames only some pages draw**: the video stands after the media
  player on cards 2 and 4 and is gone on cards 1 and 3 (`pageOrder(i)` naming it is the whole
  test; the drop writes no `st.removed` entry, since the gate runs over a page nobody has touched;
  `plans/video.md` call 1, `notes/video.md`), so a card still lays out the whole page and
  re-picking one round-trips. That is the setup modal alone: the sidebar's `LayoutPicker` still moves the one section it is opened on, and
  must keep doing so, or a later header swap would silently undo everything the user had tuned.
  The bulk write is only safe because the modal is a one-shot gate over a page nobody has touched
  yet. The editor opens with the header `selectedId` so the sidebar
  lands on its edit panel; the mobile edit drawer stays shut, or it would cover the page before
  it has been seen.
- **Sticky-nav ticket (2026-12-08 / 09; `plans/sticky-nav.md`, `notes/nav.md` *The desktop bar and the pinned bar*)
  reverses the next bullet at desktop, and adds a pinned bar.** At **desktop** (1180 and up on the published tab and
  Preview; the editor canvas draws it from 830–1125 by template, so Editorial shows the burger on a 1440 window's 1088
  canvas) layouts 1–4 of **all ten templates** draw the Figma bar again, a **reversal** of these header-nav calls: no
  inline links, no wordmark or globe, no centred name, no Listen, no links capsule (and 2026-11-13's *no capsule ground*,
  where the links are drawn). Layouts 1 and 4: mark and name, every section link, Book Now, on the classic five's capsule (Retro none).
  Layouts 2 and 3: a Music / Gigs / About capsule, the name centred, Listen (`cta2`), Book Now. The newer five draw the same shapes in their
  own wordmarks, faces and pills (our design for their layouts 2–4, awaiting sign-off; the file has since been found to hold frames for those layouts, of which only Paperback's, Midcentury's, Headliner's, Backline's and Lattice's layout 2 have been fitted: each bar is its frame's, the wordmark and every section link, `PaperbackBar2`, `MidcenturyBar2`, `HeadlinerBar2`, `BacklineBar2` and `LatticeBar2`). **Tablet and phone are untouched: burger and
  Book Now.** `navModeDefault` is *Minimal* again at designs 1 and 2 on all ten but Lattice's, Paperback's, Midcentury's, Headliner's and Backline's design 1 and Paperback's design 2, *Follow my sections* (so *Menu style* tells the truth), and **two
  lists now exist**: `vm.barLinks` (the desktop bar, follows the resolved `navMode`) and `vm.navLinks` (the burger menus,
  follow only a **stored** `navMode`, else every section). Each fit is arithmetic in `data.js` (`classicNavFit`, `centredNavFit`,
  `ownDeskFit` / `ownCentredFit` over `OWN_BAR`, the newer five's `*NavFit` for layout 1, `paperback2NavFit`, `midcentury2NavFit`, `headliner2NavFit`, `backline2NavFit` and `lattice2NavFit` for their layout 2), carried as `vm.navBar`; the burger takes
  over where the links do not fit. **"The menu never covers the page" no longer holds on a scrolled page**: the **pinned bar**
  (`StuckBar`, exported from `EncoreSection.jsx`; its host `PinnedNav` and `scrollPortOf` in `EncoreBuilder.jsx`, `vm.stuck`) is a
  separate page-level `position: sticky` bar at **every width, published tab and Preview only** (the canvas never sticks it), shown
  when an `IntersectionObserver` says the hero's bar (`HeaderRoot`'s `data-pin-sentinel`, live only) has left the screen, hidden
  and `inert` otherwise. Where it has a burger, its drop-down covers the page under the bar. The hero copy removed on 2026-11-11
  (location, kicker, availability, subtitle, place card) **stays removed**. **Offsets:** `PinnedNav` sets `scroll-padding-top` on the
  scroll port and `--pin-top` on the page's wrapper, and `vm.stickTop` (`var(--pin-top, 0px)` when live, `0` elsewhere) is what
  the A–Z rail, the form's card and the composed cell stick at, so a link or letter lands under the bar and no sticky box
  hides behind it. The bar's own controls cancel that padding (`--pin-h` and `index.css`'s `[data-pin-face] *`), or
  each Tab through them scrolls the page (JP-252). Never put a `transform` or `backdrop-filter` on an ancestor of a `position: fixed` box in the pinned bar.
- **The header bar is a hamburger and Book Now, and nothing else — below desktop since 2026-12-08** (header-nav ticket, user calls,
  2026-11-11; `plans/header-nav.md`). At layouts 1–4 of every template the bar is the hamburger on the
  left and `BookPill` on the right at every width: no strip or capsule behind the two (QA ticket, 2026-11-13; Pop layout 1's glass layer excepted), no wordmark, no globe, no inline links, no centred
  name, no Listen, no links capsule. The links are behind the hamburger. **The menu opens in flow and
  pushes the hero down, so it never covers the photograph**: `HeaderRoot` (`EncoreSection.jsx`) holds
  the one `useState(open)` and passes `menu = { open, toggle }` as a *prop* (React state cannot be bound
  in `sectionVm`) to `HeaderV0`–`V3`, `NavBar` and `NavMenu`; while open it renders `MenuPanel` above the
  hero (its own X and Book Now row, then `s.navLinks`) and hides the hero's bar (`visibility: hidden`;
  layout 2's is `display: none`, since its negative margin would pull the spread under the panel; layouts
  3 and 4 bleed the panel past the root padding the way their hero does). Only `s.live` opens it. Retro's
  layouts 5 and 6 (`NavLinks`) were out of scope: they draw their inline row at desktop alone (JP-250,
  2026-12-10), and below it a burger that opens `NavMenu`'s full-viewport fixed panel. **Copy removed from the header** (stored values stay in `c` and keep feeding the other
  sections): layouts 1 and 4 print no act type (kicker) or location; layout 2 no availability pill
  (`availability` and `placeBody` are deleted from `FIELDS`), subtitle, place card or, in Retro, the photo
  rail; layout 3 no location. `FIELDS.header` `kicker` / `location` / `subtitle` / `cta2` therefore read
  only Retro's layouts 3, 5 and 6 (`in: { Retro: […], '*': [] }`; a template an `in` object does not name
  *reads* the field), the shared ones still hosted by the bio, calendar and form, with `INLINE_OFF` rows for
  every design that stopped drawing them. **Backline's, Headliner's, Lattice's, Paperback's and Midcentury's layout 1 are the exceptions, twice over.** All five print the act type
  and town (JP-176, 2026-11-27; JP-202, 2026-12-01; JP-239, 2026-12-03; JP-232, 2026-12-04; Midcentury from its section 1, 2026-12-11), so `kicker` and `location` carry a `[0]` row for each, and Headliner's also reads
  `subtitle`, as the small line under its own `tagline` (JP-199). **And each bar matches its frames** (JP-193 · JP-194, 2026-11-30;
  JP-200 · JP-201, 2026-12-01; JP-237 · JP-238, 2026-12-03; JP-230 · JP-231, 2026-12-04; user calls; Midcentury's from the start): the name as a wordmark (Headliner's beside a red square of its initials; Midcentury's beside its `McMark`;
  Lattice's between a nine-dot mark and a rule, `LatticeWordmark`, the footer's own row; Paperback's beside a small two-line `DJ LIVE`, its own field `brandTag`), the links inline at
  desktop, and the menu button **on the right**, after Book Now, at 768 and 390 (and at desktop where the links don't fit); the open
  menu's X is on the right too. **Lattice keeps Book Now at 390 and all nine links**, where its frames draw no pill and eight links (user call).
  **So do Backline's, Headliner's and Paperback's** (user calls, 2026-12-04), **and Midcentury's** (its call 1): 390 keeps Book Now, and the bar keeps one link a section where the
  frames draw six (Paperback's draw five). Backline's map link reads `Shows`, in bar, menu and footer, as Headliner's, Lattice's, Paperback's and Midcentury's do (`themedNavLabel`, JP-193 · JP-230).
  **Paperback's layout 2 takes the same shape from its own frames** (`PaperbackBar2`, `vm.pb2Nav`; its section 1): the wordmark, every section
  link inline at desktop, Book now, and an outlined `Menu` pill on the right at 768 and 390, which reads `Close` while open.
  **So does Midcentury's layout 2** (`MidcenturyBar2`, `vm.mc2Nav`, `midcentury2NavFit`; its section 1): the name with no mark, the links inline at desktop while
  they fit, an outlined `Book now →`, and an outlined `Menu` box on the right at 768 and 390 (`Close` while open); 390 keeps Book now, where its frame draws none.
  **So does Headliner's layout 2** (`HeadlinerBar2`, `vm.hl2Nav`, `headliner2NavFit`; its section 1): the name in Anton with no red square, one link a section inline at
  desktop while they fit, a solid black `Book now ↗`, and an outlined `Menu` box on the right at 768 and 390, ahead of Book now in the markup (`Close` in its seat while open);
  390 keeps Book now, where its frame draws none. Its pinned bar's sentinel is `PIN_AFTER_HL2`.
  **So does Backline's layout 2** (`BacklineBar2`, `vm.bl2Nav`, `backline2NavFit`, `PIN_AFTER_BL2`; its section 1): the name in the typewriter face with an ink dot, a solid ink `Book now →`, the same `Menu` box; 390 keeps Book now.
  **So does Lattice's layout 2** (`LatticeBar2`, `vm.lt2Nav`, `lattice2NavFit`, `PIN_AFTER_LT2`; its section 1): the name alone in the wide Archivo, a solid pale `Book now →`, the same `Menu` box; 390 keeps Book now.
  **Paperback's layout 3 draws a white capsule on its photo card** (`PaperbackBar3`, `vm.pb3Nav`, `paperback3NavFit`, `PIN_AFTER_PB3`; its section 1, 2026-12-28): the same row, and the pinned bar and open menu keep the capsule (`notes/nav.md`).
  Each fit is arithmetic in `data.js` (`backlineNavFit` → `vm.blNav`, `headlinerNavFit` → `vm.hlNav`, `latticeNavFit` → `vm.ltNav`,
  `paperbackNavFit` → `vm.pbNav`, `midcenturyNavFit` → `vm.mcNav`; `notes/templates.md`, *Backline*, *Headliner*, *Lattice*, *Paperback* and *Midcentury*, *The header*). Lattice's bar stands the frame's 20 from the top (JP-240), so
  the canvas's section toolbar covers Book Now's words and the panel edits them (`INLINE_OFF` `Lattice.0.header.cta1`). **Paperback's layout 1 has one more line of its own**
  (JP-214, QA round 1, user call, 2026-12-02): the script note `bookingNote` (seeded `Booking 2026`, at 1440 and 768) beside the photo card, a field
  of its own with `in: { Paperback: [0], '*': [] }`, and its vinyl rings `badgeText` seeded with the frame's words at 768 alone (JP-213). `navModeDefault` is *Follow my sections* at every layout (Minimal
  stays pickable), and `vm.navFits` / `vm.navNameFit` are gone. **The badge has three states**: the header's
  `badgeMode` (`'rotating'` default, `'static'`, `'hidden'`) replaces its `showBadge`; `sectionVm` folds it
  into `vm.showBadge` (so every existing reader holds) and `vm.badgeSpin`, which `SealBadge` reads to drop
  the `seal-spin` class from its ring (static = same artwork, text and placement). `legacyContent` turns a
  stored header `showBadge: 'hide'` into `'hidden'`; the footer keeps its own `showBadge`. **The bio's circular badge takes the same three states** (2026-11-11): `FIELDS.bio.badgeMode`, read at layouts 1 and 3
  (layout 5 folds onto 1; Editorial's layout 3 draws a sparkle, so it reads layout 1 alone), folded by `sectionVm` the way the header's is;
  Pop's layout-1 sun (`PopSun`) turns too. Paperback's layout-3 gallery, pricing, map and form seals take the three as well (`FIELDS.gallery.badgeMode`, `FIELDS.pricing.badgeMode`, `FIELDS.map.badgeMode`, `FIELDS.form.badgeMode`, 2026-12-29). Hidden frees the seal's seat (layout 3's left column and floor). Lime's and
  Editorial's layout-1 badge (a reticle, a star) has no ring to turn, so `badgeOptsFor()` offers those two
  Visible / Hidden only.
- **A focused panel field walks the canvas to what it prints** (user call, 2026-10-14). `EditPanel`'s
  per-field wrapper reports focus (and typing) to `EncoreBuilder`'s `onFocusField` — an input or
  textarea reports its own value, so a tag row reports the row and not the whole comma string
  (JP-147) — which finds the smallest visible element in that section whose text holds the
  field's value (`findFieldNode(root, text, key)`: case and whitespace ignored, first line, and
  if not found whole, retried by its first *words*, longest first, down to two words and 8
  squashed characters (JP-149), so `cased()`, word-split spans and a clamp's `…` still match;
  failing that, an element whose whole text is a stem of the value plus `…` — a clamp that cut
  inside a word, `The Midnigh…` — of at least 4 squashed characters, longest stem first),
  scrolls the canvas scroller (`canvasRef`) only if it is not already in view — on a phone into
  the top 16vh a drawer over the canvas leaves free, and only while one is open: `canvasBand`'s
  `covered` is the Edit drawer on a section or the Sections / Theme sheet, and with none open the
  whole scroller is the band, so a section moved from the canvas toolbar stays put (JP-151, user
  call, 2026-10-16) — and draws a box round it inside the section's
  `data-sid` wrapper. A section with no node to box (photos, repeaters, selects) counts as in view
  only when at least `min(its height, half the band)` of it is inside the band (JP-150), not on
  any overlap. It is **matched by text, in chrome, so `EncoreSection` carries no field markers**.
  Do not tag `EncoreSection` for this without a reason the text match cannot meet.
  **Text cannot tell two fields with the same text apart** (JP-146, user call, 2026-10-16), and the
  default state is a collision on every template: Title, Badge text, the nav brand and the seal's
  ring all hold the artist's name. So `findFieldNode` collects every minimal match and the
  field's `key` (carried in `focusF`, so the box-following layout effect and the scroll pick the
  same node) ranks them: `title` the largest type (as the media's `listHeading`, which Midcentury's, Headliner's, Backline's and Lattice's layout 2 seed with their eyebrow's words, `Top tracks`), `badgeText` the match inside an svg,
  `releaseFormat` the match that is the value alone (Backline's `LP` is also a word of the ticket's top line), as `soldLabel`,
  `kicker`, `location` (a bare `DJ` is also a word of Headliner's tagline, which stands first; JP-199) and `followCta` (Paperback's and Midcentury's layout-2 `Follow`, inside the byline's `followers`), `dateLabel` and `availLabel` the match that begins
  with the value (Paperback's and Midcentury's layout-2 `Date ↓`, whose word is inside the `Available dates` tab), any other
  key the first in document order. A node composed of a copy and a markup child (the media counter, JP-198, JP-205 and JP-242) is
  ranked first for `countLabel`, and for any other key only when it is the one match. **The node a canvas click opened the inline editor on
  (`inlineNode`) is the box's only while that editor is open on that field** (JP-165): it is dropped when the
  editor closes and when a panel field takes the focus, or every later panel field of the section was
  boxed on the last canvas click. `scripts/focus-probe.mjs --prime --check` proves it (it clicks canvas copy,
  presses Escape, then focuses every panel control). A repeater's cell, a select and the town and radius draw no
  box, by design. A tag row (`tags`) takes only the chip that *is* the row (or
  its `…`), else none: a one-word tag such as "Live" sits inside other copy, and a layout that
  draws no chips has no box. Measured over header layouts 1–4 of the first five templates (and
  Retro's 5; the 2026-10-14 measurement predates Lattice and Paperback, whose boxes `focus-probe --prime` proves at layouts 1–4 for Paperback (layouts 2 and 3 again on their own trees, over the whole page: 303 controls a width, its session 13, and 294 at the three widths, layout 3's section 12) and at layout 1 for Lattice and Headliner, section by section, and for Backline and Midcentury, over the whole page; Midcentury's layout 2 too, whole, on its own trees: 293 controls a width, its session 13; and Headliner's layout 2, whole, on its own trees: 294 controls a width, its session 13; and Backline's layout 2, whole, on its own trees: 313 controls at 1440, 768 and 390, its session 13; and Lattice's layout 2, whole, on its own trees: 295 controls at 1440, 768 and 390, its session 13), plus bio and calendar: no collision the ranking cannot settle, and every other key
  picks the node it always did. **A seal is boxed as its disc** (JP-148): a node inside an svg is
  boxed through `fieldRect`, which takes the outermost svg's `getScreenCTM()` and viewBox to
  the disc's centre and diameter, because the ring's own box is one `<textPath>` arc that swings
  with `seal-spin` and the tilted svg's is 1.38x the disc. All four `SealBadge` arms draw the
  same viewBox-is-the-disc svg, so one rule covers them. **An svg whose viewBox is not square is no disc** (Backline's coverage
  rings, JP-183): the node itself is boxed.
- **Picking a section in the sidebar scrolls the canvas to it** (`openEdit(id, { reveal: true })` from the list row and its
  *Edit content* item; `scrollToSection`): its top goes 16px under the band's top, the header to scrollTop 0, and the composed
  row's sticky cell is measured by its grid row. A click on the canvas and the canvas toolbar's pencil do not scroll, so the
  section stays under the pointer.
- **Clicking text on the canvas edits it there** (user calls, 2026-10-20: piloted on Retro's layout 1, then rolled out
  to every template and layout by `plans/inline-edit-all.md`; desktop and tablet, never a phone;
  `plans/inline-edit.md`). **A click on a section's text selects it and edits it in the one click** (JP-154, user call, 2026-10-26,
reversing 2026-10-20's "an already-selected section": the `text` cursor shows on any section's copy; a phone is unchanged),
**with the caret at the clicked character, not the text selected** (JP-155, `caretAt`). It maps to a *slot* (`inlineSlots`: a
  scalar field, one item of a list field, one cell of a repeater row, or a part of a price or composed line) by
  `inlineFieldAt`: the node must print exactly the slot's copy, or a part slot's words inside a longer line.
  **The gate is a default and a ledger, not an allowlist.** Every text / area / list field `fieldShown` says the
  design reads, and every text cell of a repeater (`INLINE_ROWS`), is a slot, less **`INLINE_OFF`** in `data.js`: one
  row per group the canvas does not edit, keyed `Template.design.cat.key[.col]` (design 0-based as `in` reads it, `*`
  for any, a key covers the groups under it), its value the reason. `INLINE_MARKED` and `INLINE_PART` are keyed the same
  way (`inlineRule`). A page is *known* to work only because **`scripts/inline-probe.mjs --theme T --layout N --width
  1440,768 --check`** passed it: it clicks every text node with a real mouse, types a sentinel, presses Escape, and
  reports WRONG, NOT-RESTORED, MISSING and (across both widths) UNLEDGERED, a slot drawn nowhere that `INLINE_OFF`
  does not name (see the script's header for the flags; its last line is `inline-probe: PASS` or `FAIL`). **Retro also
  takes `--layout 5` and `6`**, its header-only designs, whose body is layout 1's page. It also fails a slot as WRONG when typing
  into it changes another slot of the same cell (a price's other parts, a list's other items) or drops a space typed after a word of
  a list item or price part (pass 21: both were bugs, invisible to a one-word sentinel). It also *reports*, without failing, a
  **dead click**: a node that prints a hit slot's copy and opens nothing while another node opens it, which `--check` counts as
  hit. A `data-markup` node that prints a slot's words and opens nothing is listed as `accepted` instead, and is neither unreached nor a dead click. **The rule is every node the pointer can reach**: the field's copy opens its box wherever the page prints it. The
  exceptions are the ones the probe skips or the audit shows as noise: a node under another element (the media fan's back
  cards), vertical type (Retro layout 2's `Manchester, UK` rail, the gallery's `Gallery` wordmark) and markup that is not the
  field's copy (`·`, a song's row number). Pass 20 found the kicker dead on one of two nodes and fixed it with an
  `INLINE_LINES` row, not a ledger row. **Lattice layout 1 passed whole at the end of its pass** (2026-11-20, 1440 and 768: 148 slots hit, 0 WRONG, 0 UNREACHED, 0 dead click, 39 slots ledgered off at each width), **and whole again at the QA fixes' sweep** (2026-12-03: `--check` PASS at 1440 and 768, 159 slots hit at each width, 0 failing, 16 paged and 39 off, no dead click, the map marker's town `accepted`). **Paperback passed at layouts 1–4** (session 12, 2026-11-21/22: 143–154 slots hit per page and width, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / UNLEDGERED, no dead click); **layout 1 passed whole again after QA round 1** (session 7, 2026-12-02, 1440 and 768: 160 and 158 slots hit, 0 failing, 0 dead click, 51 off and 16 paged at each width; the two *not drawn* at 768 are `bio.meNote` and `map.turfLabel`, 1440 alone by design), **and again at QA round 2's sweep** (2026-12-04: 163 and 161 slots hit, 0 failing, 0 dead click, 49 off; the header at 390 too, 11 hit); layouts 2–4 ride the `INLINE_OFF` rows written for the other templates' designs (`inlineRule` falls from `Paperback.<design>.` to `Paperback.*.`, `*.<design>.`, `*.*.`), so the `Paperback.*` rows are few (the sections' own, written as each passed; session 12 added none). **Headliner layout 1 passed section by section** (`--cat <cat>`, 1440 and 768, 2026-11-23/24, each ending `inline-probe: PASS`, no dead click), with five ledger rows then. **Since its QA fixes the whole page passes in one run** (their sweep, 2026-12-01: 1440 and 768, 167 and 166 slots hit, 0 failing, 0 dead click, 16 paged and 44 off at each width, 1 not drawn at 768); the ledger is `INLINE_OFF`'s `Headliner.0.media.tracks.sub`, `.repertoire.songs.length`, `.calendar.prompt` and `.footer.cta`, and `INLINE_PART`'s `Headliner.0.media.countLabel`. **Backline layout 1 passed section by section and then whole** (2026-11-25, 1440 and 768: 144 slots hit, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, 16 paged and 45 off at each width, one reported dead click, the seeded `12` of the repertoire's heading). Its ledger rows are `INLINE_OFF`'s `Backline.0.*` (the header's pill, which the canvas toolbar covers; the words inside the stamps' and rings' svgs; derived and undrawn copy; the footer's fallback `cta`), and the header's kicker and location left it with JP-176 (those counts predate the QA fixes; the whole page's last run, QA round 3's sweep, 2026-12-01, `--check` PASS at 1440 and 768: 187 slots hit, 0 failing, 16 paged and 52 off at each width, the same one dead click). **Midcentury layout 1 passed section by section and then whole** (session 12, 2026-12-14, 1440 and 768: 165 slots hit at each width, 0 failing, 0 dead click, 16 paged and 44 off; its ledger is `INLINE_OFF`'s `Midcentury.0.*`, the media's track subs, the repertoire's lengths and tags, pricing's tags, the calendar's prompt and the footer's `cta`). **Paperback layout 2, on its own trees, passed whole at its session 13** (2026-12-16, 1440 and 768: 190 and 189 slots hit, 0 failing, 0 dead click, 4 paged and 85 off at each width; its ledger is the `Paperback.1.*` rows of `INLINE_OFF` and `INLINE_HEAD`). **Paperback layout 3, on its own trees, passed whole at its section 12** (2026-12-31, 1440 and 768: 170 and 158 slots hit, 0 failing, 0 dead click, 0 and 10 paged and 62 off a width; its ledger is the `Paperback.2.*` rows). **Midcentury layout 2, on its own trees, passed whole at its session 13** (2026-12-18, 1440 and 768: 188 slots hit at each width, 0 failing, 0 dead click, 4 paged and 79 off; its ledger is the `Midcentury.1.*` rows of `INLINE_OFF`, `INLINE_HEAD`, `INLINE_PART` and `INLINE_LINES`). **Headliner layout 2, on its own trees, passed whole at its session 13** (2026-12-21, 1440 and 768: 187 slots hit at each width, 0 failing, 0 dead click, 4 paged and 81 off; its ledger is the `Headliner.1.*` rows of `INLINE_OFF`, `INLINE_HEAD`, `INLINE_PART` and `INLINE_LINES`). **Backline layout 2, on its own trees, passed whole at its session 13** (2026-12-23, 1440 and 768: 189 slots hit at each width, 0 failing, 0 dead click, 4 paged and 98 off; its ledger is the `Backline.1.*` rows). **Lattice layout 2, on its own trees, passed whole at its session 13** (2026-12-28, 1440 and 768: 187 slots hit at each width, 0 failing, 0 dead click, 4 paged and 81 off; its ledger is the `Lattice.1.*` rows). `--width 768` clicks the Tablet tab and keeps the window at 1440, because a window
  at 820 or under is the phone chrome. Until a page's pass in `plans/inline-edit-all.md` it is on and unproved.
  `InlineEditor` opens a `<textarea>` over the text's own line rectangles (`inlineBox`)
  with transparent type and a caret, so the page keeps drawing the copy; a tilted card's box is given the
  tilt's matrix (`placeBox`), and the header seal's badge text edits in a floating box (a slot reached through its
  svg, never by text, so `header.badgeText` stays out of the exact-text map). It writes through
  `setContent` and the panel's caps (`fieldCapOf`, `colCaps`), and the header's Title keeps `NameInput`'s
  never-empty rule. The repeaters' seeds come from `repeaterRows`, which `EditPanel`'s `*Val` closures share — all of
  them but `setsVal`: layout 3's set details are an object, so `repeaterRows('sets')` is the sets the songs make, and
  the panel keeps the object `SetsField` writes. **The node is `e.target`'s, corrected by the stack under the pointer**
  (`elementsFromPoint`): among the slots the stack holds, the one whose own text box under the pointer is the smallest
  wins (Pop's title words stand across its kicker and location). Measured on Grunge's and Pop's layout 1, nothing
  painted over the copy hid it from `e.target`, and letting a lower slot win past a non-slot element on top was worse
  (a seal over a small-print line opened the line), so only slots compete, **and a lower slot does not compete when an element above it in the stack, one that does not contain it, paints a ground** (`paintsOver`: an image, gradient or colour at alpha ≥ .5): the media fan's back card lies under the front one, and its smaller box won a click on the front card's visible glyphs (Pop pass 9, every template), **and a click on text that is no slot, the smaller box under the pointer, is not the slot's** (pass 21): Pop lifts the testimonials' heading 0.14em over its kicker, so the heading's box held the lower half of the kicker's `●`, and `ownTextBoxUnder` now vetoes the slot when a text node outside the chosen node, outside what holds it and not covered by a ground, has a smaller box strictly under the pointer. **Copy over its cap is drawn clamped** (`Kai Mercer…`), and a node whose whole text is a stem of one field's copy and `…` is that field's (the focus box's stem rule), or the header dies to a click; **rows with the same copy, some drawn more than once**, pair with the nodes by draw order (`drawnSeq`: repertoire layout 3's *Valerie* twice). Where a pager or carousel draws fewer
  nodes than there are slots with the same copy, the nth node is the nth slot only if what is drawn of that column
  reads as the head of the slots (`prefixSlot`).
  **Where the words are not enough, `INLINE_LINES` names the forms the copy is printed in** (`'● {}'`, `'{} ↓'`, a gig's
  `'{city} · {month} · {time}'`; scoped like `INLINE_PART`, built in `plans/retro/inline-layout-2.md`): a node that prints
  exactly one is the slot's, and exact copy standing in several fields is settled by claims (a slot whose line is drawn
  is spoken for), then the copy as typed, then the heading on the largest type (`heading` / `title`, and `listHeading` since Midcentury layout 2's media, whose eyebrow and list heading are both seeded `Top tracks`, as Headliner layout 2's are). A line drawn **fewer times than rows print it** is the column head's (the map's layout-3 card prints the first row's bare city, JP-158); where the head's rows print different lines and a later page repeats one, the **pair lines** drawn (`City · Time`, `Mood · Length`) are paired with the column's head instead (`pairLine`, JP-173: a list long enough to page, which `inline-probe` never sets), and a line **one slot prints** is that slot's however many nodes draw it (an emptied role leaves Retro's byline and its pill both `Hannah L.`, JP-157). **Where the canvas draws only a head of a repeater, `INLINE_HEAD` ledgers the rows it does not draw**: repertoire layout 3
  stands each song in a card per tag, four rows a card and three cards a page, so a song is drawn twice or not at all; `drawnRows()` works out the drawn
  rows from the same tags and `inlineSlots` puts the others in the ledger (`off`, *live-only copy*), which also keeps the exact-copy pairing honest
  (plans/retro/inline-layout-3.md). Paperback layout 2's map (and Midcentury's, Headliner's, Backline's and Lattice's, on their own `Midcentury.1.`, `Headliner.1.`, `Backline.1.` and `Lattice.1.` rows) takes the same route a column at a time (`Paperback.1.map.gigs.month` / `.day` /
  `.time`): its list prints every gig but the featured one, whose date and time print nowhere (`drawnRows`' map branch, section 9). The box is re-placed on the canvas's
  scroll, so it keeps to a sticky card; vertical type anywhere in a node leaves it to the panel.
  `EncoreSection` carries **three inert text marks** (photos carry `data-photo`, below): two `data-inline`, on the gallery's credit line and source
  label (`railLabel` and `sourceLabel`, which text cannot tell from each other or from Retro's vertical wordmark; set
  in the gallery's two layout-1 blocks, Retro's and the Lime tree's), and `data-markup`, on Backline's and Lattice's eyebrow numbers (JP-196, JP-241; Lattice's calendar and testimonials draw theirs in their own markup), the
  numbers of the media counter (`5 / 5`: Backline's JP-198, Headliner's JP-205, Lattice's JP-242; Midcentury's, Headliner's, Backline's and Lattice's layout 2's `5 featured / 5 max`), Headliner's red square of initials, box and lines,
  in the header and the footer (JP-200), the town under Lattice's map marker with its box and square (JP-249) and the artist's name over Lattice's
  gallery credit (JP-244), which are markup and can print what a field prints (the map's `05`, a gig's day;
  a track titled `5 / 5`; a tag `DJ` under the name `DJ Max`), so the click, the peer count and the focus box skip them; do not add more where text can decide.
  **A node whose own text is a part slot's copy, beside a `data-markup` child, is that slot's**, however many longer lines hold the
  word (the counter's *Featured* under a heading *Our featured picks.*). Nothing in
  the published tab, the preview or the thumbnails mounts the editor. Enter inserts a line break only where the
  node's `white-space` keeps one (`pre-*`).
- **Clicking a photo on the canvas opens the image editor on it** (user call, 2026-10-23; `plans/photo-edit.md`; desktop and
  tablet, never a phone; **on the first click, from any section**, like text: the click selects the section and opens the editor in
  the one click, the pointer and hover box showing on every section. User call, 2026-10-29, JP-154's photo half, reversing 2026-10-23's
  "an already-selected section" and 2026-10-27's keep). `photoFieldAt` takes the stack under the pointer top-down: the first
  `[data-photo]` node wins (`Photo`'s inert mark, `notes/photography.md`), and anything that `blocksPhoto` first (a control,
  an icon, text under the pointer's own line boxes, a solid ground) ends the walk; scrims, grain and empty wrappers let the
  click through. **Copy goes first** (`targetAt`), except that a text node *wrapping* the picture is not the click's. A filled
  slot calls `editImages` as the panel's Edit does, with **Upload another** inside the dialog; an empty one opens the file
  picker, then the editor. **The crop frame is the photo's box on the canvas now** (`photoAspectOf`; the field's `aspect` is only the fallback; `notes/photography.md`). **The header background alone is not cut to that frame** (user call, 2026-11-27): Apply keeps the whole picture, and the frame sets the `object-position` every width crops it around (`keepsWhole` / `headerFocus` in `photos.js`, read by `Photo` as `s.imageFocus`; `notes/photography.md`). `photoSlots` is the universe (every image field `fieldShown` says the layout reads, each index of an
  `images` field, each track row), `PHOTO_OFF` in `data.js` its ledger (and `PHOTO_HEAD`, `INLINE_HEAD`'s twin: the rows of a repeater the canvas draws only some pictures of, Paperback's, Midcentury's, Headliner's, Backline's and Lattice's layout-2 media fans, and Paperback's, Midcentury's, Headliner's, Backline's and Lattice's layout-2 galleries, whose canvas draws the first five photos, read off `drawnRows`; `notes/media.md`), `photoWrite` the panel's own writes: a list index past
  the end *appends*, so the photo lands on the first free tile. Hover draws a thin box and a pointer, turned with a tilted card (`photoBox`); focusing a photo field in
  the panel boxes the picture, and a media track's art button boxes its row's. Remove, reorder and Add stay in the panel. A page is *known* to work only because
  **`scripts/photo-probe.mjs --theme T --layout N --width 1440,768 --check`** passed it (`--blank` walks the empty slots; its header lists the
  verdicts). Retro layout 1 has passed, by hand too (the Step 2 pilot, with Pop layout 1's hit-test spike), and layouts 2, 3 and 4 on all five templates and Retro's 5 and 6 (Step 3, 2026-10-23), then re-run whole at Step 4 (all 22 pages, both widths, filled and `--blank`: PASS, with `--drop` too). Lattice layout 1 (the sixth template) passed whole at the end of its pass, 2026-11-20: 16 slots at both widths, filled, `--blank` (7 appended) and `--drop`, and again at its QA fixes' sweep (2026-12-03, the same counts). Paperback (the seventh) passed at layouts 1–4 (session 12: 16–22 slots hit, no `PHOTO_OFF` row; layout 1 `--blank` with 7 appended and `--drop` too), and layout 1 whole again after the footer photo moved (session 7, 2026-12-02: 17 slots a width, PASS, `--blank` with 7 appended and `--drop` too). Headliner (the eighth) passed at layout 1 section by section, `--check`, `--blank` and `--drop`, with no `PHOTO_OFF` row. Backline (the ninth) passed at layout 1 whole, last re-run at QA round 2's sweep (2026-11-30: 16 slots a width, 19 clicks at 1440 and 25 at 768, `--blank` with 7 appended and `--drop`; PASS), with no `PHOTO_OFF` row. Midcentury (the tenth) passed at layout 1 whole at its session 12 (2026-12-14: 16 slots and 19 clicks a width, `--blank` with 7 appended and `--drop`; PASS), with no `PHOTO_OFF` row. Paperback's layout 2, on its own trees, passed whole at its session 13 (2026-12-16: 15 slots and 20 clicks at 1440, 13 and 18 at 768, `--blank` with 5 appended and `--drop`; PASS), with no `PHOTO_OFF` row and 4 slots through `PHOTO_HEAD`. Its layout 3, on its own trees, passed whole at its section 12 (2026-12-31: 10 slots a width, 13 clicks at 1440 and 11 at 768, `--blank` with 7 appended and `--drop`; PASS), with one `PHOTO_OFF` row, the media's track artwork, which it does not draw; `photo-aspect` passes at the three widths. Midcentury's layout 2, on its own trees, passed whole at its session 13 (2026-12-18: 15 slots and 20 clicks at 1440, 13 and 18 at 768, `--blank` with 5 appended and `--drop`; PASS), with no `PHOTO_OFF` row and 4 slots through `PHOTO_HEAD`; `photo-aspect --theme Midcentury --layout 2` passes at 1440, 768 and 390 (its sweep). Headliner's layout 2, on its own trees, passed whole at its session 13 (2026-12-21: 15 slots and 20 clicks at 1440, 13 and 18 at 768, `--blank` with 5 appended and `--drop`; PASS), with no `PHOTO_OFF` row and 4 slots through `PHOTO_HEAD`; `photo-aspect --theme Headliner --layout 2` passes at 1440, 768 and 390. Backline's layout 2, on its own trees, passed whole at its session 13 (2026-12-23: 15 slots and 20 clicks at 1440, 13 and 19 at 768, `--blank` with 5 appended and `--drop`; PASS), with no `PHOTO_OFF` row and 4 slots through `PHOTO_HEAD`; `photo-aspect` passes at the three widths. Lattice's layout 2, on its own trees, passed whole at its session 13 (2026-12-28: 15 slots and 20 clicks at 1440, 13 and 18 at 768, `--blank` with 5 appended and `--drop`; PASS), with no `PHOTO_OFF` row and 4 slots through `PHOTO_HEAD`; `photo-aspect` passes at the three widths.
  **A file dropped on a section's photo replaces it** (Step 4, 2026-10-23; the handlers are the wrapper's, `EncoreSection` is not touched): a drag that carries files is
  cancelled anywhere over a section, a photo under it or not, with `dropEffect` `copy` over a photo `photoFieldAt` would open and `none` elsewhere (or the browser opens the file in the
  tab and the page is gone); the drop frames the file in the crop editor, filled slot or empty, and Apply writes through the same `photoPut`. Where a click opens, a drop lands: copy and controls
  over a photo take no drop. A text drag is left alone, a phone takes no photo handlers, the drop selects the section as a click does, and the hover box doubles as the drop highlight. **A file drag over nothing that takes it is cancelled with `dropEffect: none`** (user call, 2026-10-24: a root `onDragOver` / `onDrop` on the editor's outer div, acting only when `hasFiles(e) && !e.defaultPrevented`, so a section's photos and the panel's drop zones, which cancel first, keep their effect): a miss never opens the file in the builder's tab.
  `photo-probe --drop` proves it the way `--check` proves the click; the probe selects *another* section before every click and drop, so each is a first click.
- `st.theme` is an **integer index** into `THEMES`, not a name or object.
- **`st.device` is the toggle, `device` is what the canvas draws.** A window at most 1180 wide
  (iPad Air landscape; `useTabletCap`) caps it at tablet and disables the Desktop tab, since
  the desktop composition squeezed beside the sidebar breaks; at most 820 the phone chrome
  forces mobile, as before. Read `device`, never `st.device`, for anything drawn.
- **`st.preview` is the published page, live, in an overlay over the editor** (user call, 2026-10-14).
  The top bar's *Preview* button (an eye icon on a phone) mounts `PreviewOverlay`, which renders
  `PublishedPage` with `frameW`: its width is told rather than measured, so the overlay's scroller
  on desktop, 768 / 390 inside a bezel for the narrow frames (laid out at 768×1024 and 390×844 and scaled down to fit the
  window, so a tablet stays portrait), the scroller on a phone. The editor
  stays mounted and goes `inert` (selection, panel and canvas scroll are there on Exit), and the
  overlay is its sibling, so a click in it never reaches `closeAll`. It reads `st.device`, so
  switching device in Preview switches the canvas too. Three details are load-bearing: the
  scroller is what every sticky box sticks to; the wrapper round it carries a `transform` so the
  layout-3 gallery viewer (and Paperback's, Midcentury's, Headliner's, Backline's and Lattice's layout-2 viewers, the same recipe), a `position: fixed` box, is confined to the frame instead of covering
  the bar (on the wrapper, not the scroller: a fixed box in a scrolling containing block scrolls);
  and Escape is a `window` listener, since closing that viewer unmounts the focused node and leaves
  focus on `<body>`. The viewer stops its own Escape, so the first closes it and the second exits.
  `#` links go through `scrollToFragment`, shared with the published tab. It opens on the selected
  section's anchor. Its state is fresh each open. *Publish* inside it exits first, then opens the
  dialog. YouTube needs an http(s) origin, as in the published tab.
- **`st.removed` is `{ [cat]: { arch, c, at, before } }`, the last deleted section of each
  category**, so re-adding a category restores its content (data-URI uploads and all) and the
  add composer opens on its old layout; the composer's *Start fresh* tick (`st.add.fresh`) opts
  out. **It keeps the seat too** (JP-073, user call, 2026-09-28): `before` is the *category* the
  section stood before — always one, the footer being last — and `at` its index, so `addSection`
  reinserts before `before` while that is on the page, else at `min(at, sections.length - 1)`,
  *Start fresh* or not; SPEC §9.1's "immediately before the footer" is left to a category with
  no entry, which the UI never reaches (a template pick builds every category and `del` always
  writes one). A category rather than an id, because re-adding the follower mints a new id. Its keys
  are only ever categories **not** on the page — `addSection`, Undo and Start fresh all consume
  the entry, and picking a template resets it. `del` is still one click from all three call
  sites (the list row's menu, `EditPanel`'s Delete, the canvas toolbar's trash) and toasts an
  **Undo** that reinserts the very same section object at `min(oldIndex, sections.length - 1)`
  (the footer stays last) without selecting it. The toast helper takes an optional
  `{ label, run }` action; such a toast lives 6 s but is still replaced by the next toast, since
  `st.removed` holds the content either way. `del` and `addSection` read the section off the
  **rendered** `st.sections`, not from inside the `patch` updater — React may run an updater
  after the handler returns, so a flag set in there is not there yet. On a phone the toaster
  moves to the top while any drawer is open (closing the drawer remounts a live toast at the
  bottom, fade and timer restarting). The drawers also carry `keepOnToast`, a guard against a
  press on a toast counting as outside, though vaul was measured not to close on one anyway.
- **The artist's name is the header's `c.title`, and it is required** (JP-050, user call,
  2026-09-23). The `artistName` prop only seeds it: the builder derives `artistName` from the
  header section (`nameOf()`: trimmed, the prop only while the key is absent — a fresh page) and
  passes *that* everywhere — the h1 included (`vm.heroTitle` is `vm.brand`; the header resolves
  its own `c.title` the same way, so a header preview or a harness `&cj=` cannot split them),
  nav brand, initials placeholders, bylines, badge,
  `copyrightOf()`, the enquiry form's layout-3 head (`formHeading3()`, JP-070; Paperback's takes the first name, `notes/form.md`), the published
  tab's `<title>` (reset on every republish, not only when the tab
  is first opened) and the dialog's site address. `NameInput` never commits a Title that trims
  to empty: the box may sit empty (with a "Your name is required" line) while the page keeps the
  last name, and leaving it puts that name back — so no slot ever falls back to the prop once
  the artist has typed one, and Publish never meets an empty name. Header `badgeText` and footer `copyright` have
  no static default for that reason (Headliner's hero ring excepted, seeded `26`, JP-212); `EditPanel` special-cases them
  beside `title`, and the form's `heading` at layout 3 beside them. **The
  artist's role and town are the header's too** (F1): `headerIdentity()` in `data.js` reads the
  header's raw `kicker` / `location`, and `sectionVm({ identity })` gives them to every other
  section — the bio (its role lines, polaroid rail and ID card), the calendar (layout 1's polaroid
  stamp, which Lime's layout-1 block — Grunge's, Editorial's and Pop's too, since they share it — does not draw, and layout 4's summary card), the enquiry form's credit and the events map's layout-2 travel card (the town under its *Based in* label, JP-096; `base` reads layouts 1 and 3 alone) — which have no field for either. The header
  reads its own `c`, so previews of other layouts still show theirs. Canvas, published tab and
  `LayoutPicker` all pass it; the harness takes `&who=<json>`. `vm.roleLine` is the pair
  composed with its `·`, so an emptied half drops with the separator, and an emptied value
  drops the ID card's column (the `since` rule). **The layout-3 card's second line is not the
  kicker** (JP-061, user call, 2026-09-28). Lime's, Grunge's, Editorial's and Pop's *Inset Hero*
  portrait card prints `FIELDS.header.cardLine` (`vm.cardLine`) under the name. It is seeded
  `CARD_LINE_3`, "Performing since 2021", uncased, and dropped when emptied (Paperback's own layout-3 card prints it over the name, in script, seeded in lower case). Retro's polaroid
  prints the kicker in that seat. So the kicker has one seed at every layout, `'DJ · Live Act'`
  (`'DJ · Live act'` under Paperback, as its frames spell it: `kickerSeed(themeName)`, JP-228, 2026-12-04),
  and the bio's *Current role* always prints what the Kicker field shows. At layout 3 the header's
  panel therefore has no Kicker box; the bio's panel does (2026-11-09, `IDENTITY_READS`), as at layout 2.
  **That card's name and line wrap** (JP-062, user call, 2026-09-28). They wrap at the content box
  plus half the padding on each side. That is `100cqi` of the card, which is the container, plus
  one padding when the card is upright, and the room beside the portrait plus half the right padding (7) at 390. The
  measure is not the content box, because Editorial's frame sets its own name 8.5 into the
  padding and Lime's seeded line ran past it. It is not the whole padding either,
  because that let the tester's 768 name run to the ring. The name wraps between words and
  shrinks only when its widest word would outrun the measure (`vm.cardNameEms`, `titleWordEms`'
  rule, taken in `navFace`, so `faced()` stays outside the fit). The line breaks inside such a
  word instead (`overflowWrap: 'anywhere'`), since no body face has an ems table; the name does the same where its display face has none
  (Paperback, Headliner, Backline). Retro's
  `nowrap` polaroid is unchanged.
  **The tag chips are the header's as well**
  (JP-037): `FIELDS.header.tags` is a comma list seeded with `TAG_LABELS` (six, as the header
  frames at layouts 1, 3 and 4 and Lime's, Grunge's, Editorial's and Pop's Genres rows draw them — JP-081, user
  call, 2026-09-29, reopening JP-037's five; Retro's layout-4 header and Lime's layout-2 bio draw
  five and seed the sixth anyway), and `identity` carries `tags` and `showTags` to the bio,
  which prints them in layouts 2 and 4 and Lime's, Grunge's, Editorial's and Pop's 3 (measured, `scripts/reach.mjs`). An emptied
  list folds into `vm.showTags = 'hide'`, since every reader of that key is a chip-row gate.
  **`vm.chips` is a palette, not the chip row**: six colour seats off `TAGS`, read as
  `s.chips[3].bg` and the like across header, media, map and pricing, carrying no label and
  never changing length; the rows print `vm.tagChips`, the labels seated on it by index,
  wrapping. Layout 2's other three literals went the same way: the hero pill is
  `FIELDS.header.heroCta` (`vm.heroCta`), and the bio card's foot row is `FIELDS.bio.credit` /
  `cta` — `vm.bioCredit` is `{ lead, rest }`, the first three words taking the accent, split in
  `sectionVm`; each drops when emptied and the row with both (under Editorial, whose frame
  rules a dashed divider over the foot, the divider goes too once the chips are hidden as well).
  **So did the rest of layout 2's copy** (JP-059, user call, 2026-09-28, reversing Lime's fit):
  the header's "● Available for bookings" pill was `availability`, and its two cards' copy under
  the photograph `faceTitle` / `faceBody` and `placeBody` (the place card's title was already
  `location`); **the pill, the place card and the subtitle are gone since the header-nav ticket**
  (above, *The header bar*), leaving `vm.faceTitle` / `vm.faceBody`; the bio card's
  "/Featured" pill is `FIELDS.bio.tag` (`vm.bioTag`), on every template, Pop included. Each is
  seeded with the frames' own bytes and uncased (every site keeps its own casing), and each drops
  when emptied; a card keeps its tile, and both pills wrap rather than widen a 390 page. The face
  card's "Performing since 2021" is the artist's copy inside `faceBody`, **not** the bio's `since`,
  which it does not read (`cardLine`'s precedent, above); the hint says to change both.
  **And eight frame labels went the same way** (JP-071, user call, 2026-09-29, reversing Retro
  layout 2's "a frame label stays a literal" for the eight the tester reported): the bio's ID-card
  labels `sinceLabel` / `roleLabel` / `baseLabel` (one line each; `sectionVm` breaks them before
  the last word, as the frames do) and `aboutLabel` (its Genres line `tagsLabel` was removed 2026-11-11, with the bio's initials / Bio eyebrow;
  notes/bio.md), media's `listLabel` ("● Popular", layouts 2 and 3; removed 2026-11-12: notes/media.md) and layout 3's `kicker` on the map
  (the testimonials' was removed 2026-11-12: notes/testimonials.md). JP-059's shape: seeded with the literal, uncased, dropped when emptied. The
  `●` and `[ ]` are the markup's and go with an emptied word; a stat's label also goes with its
  value, as before. **Three more at layout 1, every template** (JP-090, user call, 2026-09-30;
  a fourth, the bio's `refLabel` `[ 001 ] Structure · Bio_01` line, was removed 2026-11-11):
  the map's `listLabel` over the gig list (its `· N` the markup's, layout 1 alone since 2026-11-12), the form's
  `typeLabel` over the chip row, which reads its seed again when emptied (`messageLabel`'s
  rule; it never reaches the mailto, whose subject carries the chip). (The map's "Shows/coverage" and
  layout 3's "Gigs & travel" eyebrows were removed 2026-11-12: `kicker` is layout 2's "Travel radius" alone.) A typed
  label wraps rather than outrun a 390 page. **Eight more at layout 2, every template** (JP-095
  (a), user call, 2026-10-01): pricing's `featsLabel` (`WHAT’S INCLUDED`, seeded in the capitals the frame types and printed as typed; layout 3
  prints `featsLabel` too, and its FEATURED badge is `badgeLabel`, JP-125), the
  calendar's `dateLabel` / `availLabel` over the slot list (the `↓` the markup's; an emptied
  Date keeps its seat, and both emptied drop the row) and media's `chipLabel` (the fan's
  `● Featured`). (The media counter's `countLabel` / `totalLabel` — "5 Featured / 5 Max",
  layout 1's "5 / 5 Featured" — went 2026-11-12 with the media `kicker` ("Top tracks") and
  `listLabel`: notes/media.md. Backline's, Headliner's and Lattice's layout 1 read a `countLabel` again, JP-198, JP-205 and JP-242. The testimonials' "✎ What clients say" went with its `kicker` field, 2026-11-12.)
  The calendar's `prompt`, *Pick a date to enquire*, which every layout prints
  while no day is cued, reads its seed again when emptied and stays `cased()`. **And the map's
  layout-2 travel card and list, every template** (JP-095 (b) · JP-096, user call, 2026-10-01):
  `kicker` (*Travel radius*) reaches layout 2 alone; its *Other upcoming · N* list label was removed
  2026-11-12, and `mapKickerSeed` / `mapListLabelSeed` went with the other layouts' labels (the fields' `d` is the
  seed). The card's `homeLabel` / `homeCaption` and `venueLabel` /
  `venueCaption` (*Based in* / *Home location*, *Willing to travel to* / *Venue location*), and
  the stat row's `radiusLabel` / `travelTimeLabel` / `feeLabel`, are new; an emptied stat label
  leaves its value alone. The pills `venueCta` / `routeCta` read their seed again when emptied.
  Venue Link wraps only once typed longer than its seed (`vm.mapVenueCtaWraps`), because Lime's 768
  seed runs 1px into the disc's gap. **And the gallery's 768 head row** (JP-098, user call,
  2026-10-01): `railLabel`, seeded *Gallery*, read at layout 2 at tablet alone (the hint says
  so, since `in` names no width), dropped when emptied; the heading it used to hold is the caption
  pill's first line at every width. **And the gallery's layout 1, every template** (JP-120
  (gallery), user call, 2026-10-08): `kicker` (*Media*, which layout 4's eyebrow prints too, so
  `in: [0, 3]`), and `railLabel` again as the credit line under the name, at every width (`in:
  [0, 1]`), each dropped when emptied; `backLabel` (*Back to beginning*) and `sourceLabel` (the
  open source row's *Gallery*, printed at desktop alone in both bodies), which read their seed
  again when emptied, since the link and the row always stand. Typed, each wraps. The unreported
  siblings stay literals: the bio's `Bio` eyebrow, the calendar legend and its slot line's
  " selected", the repertoire's `All` chip and search placeholder, Retro's gallery rail wordmark
  *Gallery*, and the footer's *A JustPay Product*. The gallery's *YouTube*, *Instagram* and
  *TikTok* are the services' names, not labels.
- A page section is `{ id, cat, arch, c }` — category, layout index, sparse content overrides.
  Colours are per-section only where a template's frames make them so: every section renders in
  the active theme's single `palette`, **unless its frames stand it on another colour scheme** —
  Editorial's do (plans/editorial/layout-1.md, decision 3, user call, 2026-09-24). `THEMES[3]`
  carries Sienna Vale's Schemes 2 (taupe), 3 (ink), 4 (terracotta) and 5 (blush — no section's
  seat, read only through `s.onScheme[5]`, below) as `schemes`, and
  `SCHEMES_OF.Editorial` in `data.js` seats a section by its *design* — at layout 1 media and
  pricing on 2 and header, repertoire, form and footer on 3; at layout 2 media and the calendar on
  2 and the form on 4; at layout 3 the gallery on 2, the map on 4 and the header on 3, its frame's
  Scheme 8 differing from 3 only in tag seats the two-seat system never reads
  (plans/editorial/layout-3.md, decision 1, user call, 2026-09-25); at layout 4 the header,
  bio, gallery and repertoire on 3, the media on 2 and the testimonials on 4 — so a design with
  no row stands on Scheme 1. **The footer's seat is read off the page**, since it has one design: at
  `sectionVm`'s head a footer takes `SCHEMES_OF[theme][page].footer` ahead of its own design's
  row, `page` being the header's design, so layout 3's page stands it on 2 (taupe) where layouts
  1 and 2 keep row 0's 3; a caller that passes no `page` — the layout picker's thumbnail, the
  harness without `&page=` — sees row 0's ink, and `digest.mjs` renders the footer once more at
  `page=2`. **A footer with two designs (Lattice's, Paperback's, Midcentury's, Headliner's, Backline's) is seated by its own design instead** (`seatScheme`; Midcentury layout 2's session 0): Midcentury's *Statement* is navy and its *Guest list* cream on any page, and Paperback's rows agree, so nothing of its moved. `sectionVm` spreads that
  scheme over the theme at its head, so every `T.palette` / `T.sem` / `T.tags` read below it,
  and every key derived from them, is the section's own ground's. The root needs no flag for it;
  only a theme carrying `schemes` moves. **An entry can be a `[desktop, tablet, mobile]` triple**
  where the frames move a section between widths (plans/editorial/layout-2.md, decision 1, user
  call, 2026-09-25): layout 2's repertoire is `[4, 1, 1]` and its pricing `[3, 1, 1]`, read off
  `Z.dev` through `DEV_SEAT` (a 1 needs no entry in `schemes`; it falls through to the theme),
  and every caller's `Z` names its width, so the published desktop, the picker's thumbnails and
  the modal's cards take the desktop seat. Two consequences: under Editorial `s.bg` is the
  section's own ground, not the page behind it (inert, since no Editorial page draws a seam — a
  Lime or Grunge seam reads `s.bg` as a neighbour's colour, which a seat would change), and the reads outside
  `sectionVm` — the page gutter, the published `documentElement`, the picker's dots — stay the
  theme's, Scheme 1. **A card on another scheme seats its section on the card's**: layout 2's
  media panel and calendar card are Scheme 2 cards on the page's paper (on Pop's white too), so
  `s.bg` there is the card's taupe (Pop's lime), the block paints the card, and the root paints
  **`vm.pageBg`** round it — `theme.palette[0]`, the page's own ground whatever the seat —
  through its `cardOnPage` flag (`editorialCard` until Pop's layout-2 sweep). Pop's layout 3
  stands its calendar the same way in the composed column, and its header at desktop alone: the
  header's card is Scheme 6 at every width while the frame round it is white at 1440 and the
  card's own violet narrow, so the header is seated on 6 and `cardOnPage` paints the page's white
  round the card at desktop (plans/pop/layout-3.md, decision 1, user call, 2026-10-06).
  **A nested node on another scheme reads `s.onScheme[n]`**: every scheme of a theme carrying
  `schemes`, flat (`flatScheme()`: `bg` / `ac` / `tx` / `acFg`, the `sem` keys, `pillBg` /
  `pillFg`, and the scheme's own two `chips`), keyed by number with 1 the theme's own, and
  undefined under every theme carrying no `schemes`, so a reader sits behind `s.editorial` or
  `s.pop`. Layout 2's header
  and bio Book pills read `[4]`, the calendar's head band `[1]` at desktop and `[3]` narrow, the
  map's travel card and viewport `[3]` and its map card `[2]`, the testimonials' card and picked
  tile `[3]`. Layout 3's header reads `[5]` for its blush nav capsule, links and Book pill and
  `[1]` for its chips and three rings — nodes that name Scheme 1's variables outright under the
  Scheme 3 seat, so a binding's *collection* is read as well as its token — and so do the
  gallery's tile rings under the taupe seat; the audio card reads `[2]`, the repertoire's three
  sets `[4]` / `[2]` / `[3]`, pricing's featured row and the map's panel `[3]`, and the
  testimonials' three registers `[1]` / `[3]` / `[4]`. Layout 4's header reads `[1]` for its
  paper capsule, links, pill and chips and `[4]` for its seal, the bio's and pricing's chips
  `[1]`, the gallery's arrow discs `[4]`, the map's viewport and the calendar's Back pill `[3]`,
  and the testimonials' second cell `[1]`. Layout 1's one such site (pricing's Book
  pills, Scheme 1 inside Scheme 2) predates the key and stays named literals. **Pop's layout-1
  frames bind no colour outside the header**, so its seats there are inferred rather than read: a
  section stands on the scheme whose ground it paints, and a tint no scheme key holds is a named
  literal (plans/pop/layout-1.md, decision 4, user call, 2026-10-02). **Its layout-2, layout-3
  and layout-4 frames are bound** (plans/pop/layout-2.md, layout-3.md, layout-4.md), so those
  seats are read off the masters, and a raw hex there is a leak. `THEMES[4]` carries Schemes 2,
  3, 4, 5, 6, 7 and 8 (5 and 8, teal and yellow, seat only nested nodes: layout 2's media cards,
  layouts 2's and 3's media rows, layout 3's teal testimonials cell, and layout 4's 390 seal and
  map ticker), and `SCHEMES_OF.Pop` seats layout 1's repertoire
  on 6, calendar on 4, testimonials on 2 and footer on 3 (row 0 alone, so the footer is pink on
  every page), layout 2's media and calendar on 2 (lime cards on the white page, Editorial's
  mechanism) and the form on 4 (a blue band), and layout 3's header on 6 (above), the calendar
  on 2 (layout 2's lime card, in the composed column), the gallery on 2 (a lime sheet) and the
  map on 4 (a blue band), and layout 4's header, bio, gallery and repertoire on 3 (pink), the
  media on 2 (a lime band) and the testimonials on 4 (a blue sheet) — Editorial's layout-4 row
  in shape, every seat the same at all three widths. Its nested cards read `s.onScheme[n]`
  (`notes/templates.md`): at layout 2 the header's Enquire pill `[3]`, its place card `[6]`
  ringed in `[3]`'s `stroke2` and its Book pill `[3]` at 1440 and 768 and `[4]` at 390, the
  bio's Book pill `[4]`, the media fan's cards `[5]` / `[4]` / `[2]` / `[3]` / `[6]` and list rows
  `[3]` / `[4]` / `[5]` / `[7]` / `[8]` round `[1]`-ringed discs, pricing's plan card `[7]` and
  its rule `[6]`, the map's travel card and viewport `[3]` and its map card `[2]`, the form's
  sidebar card `[2]`, and the testimonials' card `[2]` and picked tile `[3]`; at layout 3 the
  header's well, capsule and card rings and its chips `[1]` (nodes naming Scheme 1 outright under
  the Scheme 6 seat), the bio's seal `[4]`, the audio card `[2]` and the list's rows `[3]` /
  `[4]` / `[5]` / `[7]` / `[8]` round `[1]`-ringed discs, the repertoire's three sets `[2]` /
  `[3]` / `[4]`, the gallery's tile rings `[1]` under the lime seat, pricing's featured row and
  the form's card `[2]`, the map's lit row, *See all gigs*, panel and viewport `[3]`, and the
  testimonials' stat card `[3]` and five quote cells `[7]` / `[2]` / `[4]` / `[5]` / `[6]`; at
  layout 4 the header's capsule, links and black Book pill `[1]` and its seal `[4]` at 1440 and
  768 and `[5]` at 390 (`SealBadge`'s Lime disc, the Pop arm stepping aside at those two), the
  bio's card `[2]` at 1440 and 768 (the seat's own at 390) and its chips `[1]`, the media head
  `[1]`, the gallery's arrow discs `[4]` and its two stickers' tints `[1]`, the map's viewport
  `[3]`, its four stat cells `[6]` / `[2]` / `[3]` / `[4]` and its ticker `[5]`, pricing's
  feature pills `[1]`, the calendar's Back `[3]` and Send Enquiry `[2]`, and the testimonials'
  black cell `[1]` and pink cell `[3]`. Its Scheme 1 adds a `sem` key no other theme carries,
  **`text3`** (`s.text3`), the frames' second ink, where `s.tx` is violet; at layouts 2, 3 and
  4 body copy binds `text/2`, so it is `s.tx` there, and `text3` is read only where a node binds
  it (layout 2's place card's body and the form's promises and credit; layout 3's white name,
  Listen and location in the header; layout 4's white name in the header, the bio card's meta
  row and prose, and the media's black sleeve well and bar fill under Scheme 2).
- **Lattice is the sixth template, and the first whose layout-1 page widens no Lime block**
  (`plans/lattice/layout-1.md`, `notes/templates.md` *Lattice*; 2026-11-19 to 11-20; **layouts 1 and 2 are designed**, layout 2 by its own pass (below) —
  layouts 3–4 and the header cards 3–4 are placeholders in Retro's and Lime's arms in its tokens). `sectionVm` carries `lattice: T.name === 'Lattice'`, with `designed` and `limeTree`
  widened to it (so `limeTree` named five templates, six with Paperback, seven with Headliner, eight with Backline and nine with Midcentury), but **every section has its own tree**: a
  `Lattice*` function (`LatticeHero`, `LatticeBio`, `LatticeMedia`, `LatticeGallery`,
  `LatticeRepertoire`, `LatticeMap`, `LatticePricing`, `LatticeCalendar`, `LatticeForm`,
  `LatticeTestimonials`, `LatticeFooter`) standing on `s.lattice` (and the branch's own `s.v0` / `s.limeTree`,
  per site) *after* the section's hooks and seam (the hookless bio, hero and footer stand at the head), so a section's published controls are the shared seam's and only its picture is
  Lattice's. Its frames are an HTML-to-Figma import with no variable modes, so each section's twin was
  settled by composition and geometry; `limeTreeTheme` is **not** widened (its three seeds are
  per-section calls). It **carries `schemes`** (`THEMES[5]`: Scheme 1 `#DADADA` / `#111` as its palette,
  Schemes 2–9 beside it), and `SCHEMES_OF.Lattice` rows 0, 2 and 3 are identical (row 1 is layout 2's own seats; the placeholder layouts copy
  row 0): the gallery and the calendar stand on 2 (`#F2F2F2`), the testimonials on 5 (`#ED6D40`), the
  header, media, video, repertoire, pricing, form and footer on 8 (`#111`), and the bio and the map on the
  theme's own Scheme 1, and nested nodes read `s.onScheme[n]` (the hero's orange `[1]`, pricing's three cards `[3]` / `[5]` / `[4]`, the gallery's pick ring and the map's pills `[7]`, the calendar's glow `[4]`). **The page's gutter is not a section's ground**:
  The page's own ground is **`#111`** (user call, 2026-11-20: `THEMES[5].pageGround`, read through
  `pageGroundOf()` for the published `documentElement`, the preview's scroller, the arranged rows and
  `vm.pageBg`), where Scheme 1's `#DADADA` is the bio's and the map's: a theme with no `pageGround` reads
  `palette[0]`. Display is **`Archivo Lattice`**, an `@font-face` alias in `index.css` pinning the one
  Archivo file to `font-weight: 500` and `font-stretch: 113%` (the frames' own face is custom), so no
  section names an axis and the `Archivo` link stays byte-identical; labels and mono are Azeret Mono
  (`index.html` and `preview.html`). Its **dot field is a per-width vector set, not a pattern**
  (`LATTICE_DOTS`, `latticeDotField(dev)`), its dotted disc a lossless-WebP *mask* (`LATTICE_ART`), and
  its photography four 1536-wide JPEGs. A **`chars` / `count` / `num` spec** that names templates but neither Lattice
  nor `'*'` is **read as Pop's** by `specAt` (`data.js`: `spec[Lattice] ?? spec['*'] ?? spec.Pop`, and the
  same for Paperback and Backline; **Headliner's fallback is Grunge's row, then Pop's**, since it sets Anton in square frames, **and Midcentury's is Headliner's, then Grunge's, then Pop's**: 8 specs reach it since its layout-2 pass (22 after layout 1), none on anything its layouts 1 or 2 draw), so a cap a layout-2–4 pass has not re-measured is Pop's, not an absence. **Paperback
  no longer reaches a number through the fallback** (recounted 2026-12-31): 28 specs name neither it nor `'*'`, all on fields and seals no Paperback layout draws, and none has a Pop row, so
  a number added later needs a Paperback row or it falls through to Pop's silently. **Headliner still reaches its fallback** for six
  specs on a row (recounted at its layout-2 pass's session 13 and sweep, 2026-12-21: Grunge's `header.cardLine`, `media.cta` and the bio's, footer's and pricing's
  `who.seal`, Pop's `form.who.seal`; none drawn by its layouts 1 or 2), and seven more name neither it, `'*'`, Grunge nor Pop and resolve to no cap
  (`repertoire.countNote` and `.mostLabel`, `gallery.openCaption`, the footer's `regionLabel` and `region` with its count, `calendar.who.seal`); every spec
  layouts 1 and 2 read has its own row, and layouts 3–4 are mostly Grunge's numbers written out, so a layout-3 or -4 pass for Headliner re-measures them. **`in` rows and the `INLINE_OFF` / `PHOTO_OFF`
  ledgers have no such fallback**: an `in` object that names neither Lattice nor `'*'` *reads* the field.
  **QA reopened session 0's call 1** (every standing removal held; JP-237 … JP-249, 2026-12-03, `plans/lattice/qa-fixes.md`): what the
  frames print is now drawn from editable fields, seeded with the frame's words, uncased, not drawn when emptied, at layout 1 alone. That is
  the header's wordmark, inline links, town and act type (above, *The header bar*), the `[ 00N ] —— WORDS` eyebrows (`EYEBROWS.Lattice`,
  counting the page: bio, media, gallery, repertoire, map, pricing, calendar (**its `heading`**), the enquiry form (which draws nothing) and
  the testimonials; `vm.secEyebrow`, `vm.secNum`), the bio's `KM bio`, the media's counter (`countLabel`; the numbers are the tracks drawn),
  the artist's name over the gallery's credit, `openCaption` (the caption of the photo the viewer opens on) and the map's `Sold out` pill.
  **The frames' resting states act only on seeded content**: the media cues track 02 (`mediaCue`), pricing rests on *Solo* (`tierRest`,
  reversing JP-089 for Lattice), the gallery opens on slot 2 and the first sample gig is sold out. **Seeds follow the frames** through
  resolvers `sectionVm` and the panel share (`/ event`, the form's `DD / MM / YYYY` and `Approx.`, curly review quotes, `Shows` in the menu
  and footer), and the town under the map marker is derived (`vm.mapMarker`). Still not the frames': the player's title (the cued track's)
  and its published `00:00`, the gallery counter (the photos on the page), the map's miles and the role `DJ · Live Act`. The bio's foot prints the town alone (`townOf`; QA retest, user call, 2026-12-08), its vertical rail the whole Location.
  **Layout 2 is the fifth layout-2 pass on a Batch 2 template** (`plans/lattice/layout-2.md`, `notes/templates.md` *Lattice · layout 2*;
  2026-12-23 to 12-28; frames desktop `208:4346`, tablet `208:9434`, mobile `208:13368`, the same file, no block carrying a mode, so each seat is
  the block's own fill): twelve own trees on `s.v1 && s.lattice` (`LatticeHero2`, `LatticeBio2`, `LatticeMedia2`, `LatticeVideo2`,
  `LatticeRepertoire2`, `LatticeGallery2`, `LatticePricing2`, `LatticeCalendar2`, `LatticeMap2`, `LatticeForm2`, `LatticeTestimonials2`,
  `LatticeFooter2`), each after its section's hooks and seam (the hookless hero, bio and footer at the head), on Headliner's arm with its bundle (`g`)
  and **its field keys widened, not copied** (an `in` and `chars` row, a `COPY2` row read by `sectionVm` **and** `fieldSeed`, ledger rows under
  `Lattice.1.`). `LT2_` frame tables, `LT2_STAGES` arms `vm.pad`; the hero's root bleeds, and **there is no `vm.heroH` at design 1**: the frames'
  heights are minimums. `SCHEMES_OF.Lattice[1]` seats the header and testimonials on 4 (teal), the bio on 2 (pale), the video on 8 (near-black), the
  repertoire and calendar on 3 (`#262626`), the gallery, pricing and form on 5 and the map on 7 (one orange), and **two sections change ground with the
  width**: the media `[9, 8, 8]` (grey, then near-black over a pale list) and the footer `[3, 8, 3]`. **Every seam is straight**, so nothing reads
  `above` / `aboveArch`; the gallery meets pricing, and the map the form, in one unbroken orange. The look is layout 1's instruments on flat bands:
  bracket-cornered buttons, barcodes, crosshairs, dot grids, a drawn grey street map, one turned photograph, fan and plan card; signs the served faces
  lack are drawn (`latticeArt.jsx`). **The `[ 00N ]` labels count the page** (`secNo`, `EYEBROW2_NO`): on the sample page the media 001, pricing 002, the map
  003, the form 004, the testimonials 005; the bio, repertoire, gallery and calendar print none. The bar is `LatticeBar2` (`vm.lt2Nav`, `lattice2NavFit`), shared by the pinned bar, which
  takes over at `PIN_AFTER_LT2`; the footer is its second design, *Thin circle* (`LatticeFooter2`; *Layout folding* below). **No new photograph**: layout 1's four files,
  re-seated by `SEEDS.Lattice.layouts[1]`. The proofs passed whole at its session 13 (2026-12-28: `inline-probe` 187 slots a width, `focus-probe` 295
  controls, `photo-probe` 15 / 13 slots) and the sweep's published walk is the plan's *The sweep — the record*. Setup card 2 is a fitted page; the calls the
  pass made on its own are the plan's *Open calls*.
- **Paperback is the seventh template and Lattice's shape again: eleven own-tree blocks, none widening a Lime block**
  (`plans/paperback/layout-1.md`, `notes/templates.md` *Paperback*; 2026-11-20 to 11-22; **layouts 1, 2 and 3 are
  designed**, layout 2 by its own pass (below), and layout 3 by its own (below, closed 2026-12-31) — layout 4 and header card 4 are Lime's / Pop's trees in Paperback's tokens, the placeholders,
  which render and publish; layout 1's frames are *JustPay — Batch 2*, "Paperback Playful — Claude Design", the same HTML-to-Figma
  file as Lattice's but **with variable modes bound**, so each section's scheme was read off `explicitVariableModes`). `sectionVm`
  carries `paperback: T.name === 'Paperback'`, with `designed` and `limeTree` widened to it (so `limeTree` now names six
  templates), and each section is a `Paperback*` function (`PaperbackHero`, `PaperbackBio`, `PaperbackMedia`,
  `PaperbackGallery`, `PaperbackRepertoire`, `PaperbackMap`, `PaperbackPricing`, `PaperbackCalendar`, `PaperbackForm`,
  `PaperbackTestimonials`, `PaperbackFooter`) standing on `s.paperback` (with the branch's own `s.v0` / `s.limeTree`, per site)
  *after* the section's hooks and seam, except the hookless bio, hero and footer, which stand at the head; so a section's
  published controls are the shared seam's and only its picture is Paperback's. **The stage pattern** (the bio's, then every
  section's): a `PAPER_<CAT>` table of the frame's numbers, a `containerType: inline-size` stage, `u(v)` turning a frame px into
  `cqw` of it, so the collage keeps its proportions at any canvas width and **the numbers are the frame's own at all three
  widths, not × 0.82**; the vertical insets live in a child (a container's own lengths do not resolve against it), and
  `vm.pad = '0px <surplus>'` leaves the root to pad only the published tab's surplus (ten sections share that line in
  `EncoreBuilder.jsx`). A head is fitted by `vm.titleWordEms` (`bricolageEms`, from `WEIGHT=800 node scripts/ems-table.mjs`, **times
  a measured per-site `fit`**: the table is read at 1000 px and a smaller head sets 3–12 % wider, up to 1.18 for the footer's
  name). `PaperbackPill` is the template's one split button (`bg` / `fg` / `ext` / `to` / `as`), `PAPER_WHITE` the frames' white card
  ground (a named literal). **Faces:** display **Bricolage Grotesque ExtraBold 800** at -3.5 %, label / UI / body **Figtree**, and a
  **third face, the script**, **Caveat Bold** — the first template with one, so `THEMES[].script` is a new key and `vm.script`
  is `T.script ?? T.body`; all free Google Fonts, one combined `family=` entry each in `index.html` and `preview.html`
  (`published.html` loads none), and casing `'title'` with nothing upper-cased. **It carries `schemes`** (`THEMES[6]`: Scheme 1,
  pale yellow `#FAED8F` / pink `#F8158F` / ink `#0B0B0B`, as its palette, Schemes 2–9 beside it; its Scheme 1 carries
  `text3` `#3B308F`, the script notes' indigo): `SCHEMES_OF.Paperback` rows 0 and 3 are identical (layout 4's placeholder copies row 0; row 1 is layout 2's, below, and row 2 layout 3's own seats, below), the
  header, gallery and testimonials stand on the theme's own Scheme 1, the bio, media, video, repertoire, pricing, calendar and
  form on 2 (white, each with its card), the map and the footer on 3 (indigo `#3B308F`), and nested nodes read
  `s.onScheme[n]` (4–9: orange, pink, lilac, magenta, ink, pale yellow; the footer reads its pink, yellow and ink off their own
  schemes, since `s.ac` there is orange). **The page's own ground is white** (`THEMES[6].pageGround`, `pageGroundOf()`), where the
  theme's Scheme 1 is the header's band. **Decoration**, all behind `s.paperback` and from `paperbackArt.jsx` (pure SVG
  functions, the frames' own vectors, no effect): tilted cards with a white keyline, tape strips, four-point sparkles, blobs,
  confetti and a hero squiggle field (one 5,935-curve path at every width), doodle discs (vinyl, note, heart, headphones,
  trophy, chat) and hand-drawn marks (the hero's underline, the calendar's circle); **no grain, arcs or tears, and straight seams
  except the hero's rounded foot**. **The standing removals** (call 1, option A, and call 2) **were reopened and are closed** (QA round 1,
  user call 2026-12-02, `plans/paperback/qa-fixes.md`, sessions 1–7): every frame text with no field became one, seeded with the frame's
  words, uncased, not drawn when emptied, read at layout 1 alone — the hero's `Booking 2026` and the vinyl's ring (768 alone), the bio's `KM bio`,
  `that's me!` and its chips, the media's `Top tracks`, `5 / 5 featured` (its word; the numbers are the tracks drawn) and disc ring, the
  repertoire's `Repertoire` and disc ring, the gallery's `Media` and `Kai Mercer gallery` credit, the map's `Shows / coverage`, `home turf` and pink
  `Sold out` pill (`gigSoldOut`'s second arm), pricing's `Pricing` and `MOST BOOKED` badge ring, the calendar's `pick your night!` and `Your night,
  your playlist`, the testimonials disc's ring and the footer's guest list. **QA round 2 reopened the header too**
  (JP-230 · JP-231 · JP-232 · JP-228, user calls, 2026-12-04, `plans/paperback/qa-round-2.md`; closed *by design* two days earlier): the
  bar is the frames' (above, *The header bar*; 390 keeps Book Now, the 1440 bar all nine links), the town and act type stand in two pills
  over the name, and the bio's script line reads `DJ · Live act Manchester`, the town up to the Location's first comma, held to one line
  at 1440 (user call), so the page's act type and Location cap at 18 while its bio is on layout 1. The footer's *Join the guest list* is drawn while the page has an Enquiry Form address (its right column; the photo back at the middle
  column's centre; the Book pill dropped while it stands; `notes/footer.md`). **The hero is 750 tall at 768 and 390** (`vm.heroH`, layout 1 of the header
  alone). **Photography** is a seventh shoot of eleven JPEGs (`paperback-*.jpg`: hero, avatar, bio, shots 1–7, the gallery
  viewer's own picture; 959,840 bytes raw, 1152 px q50), `PAPERBACK_PHOTOS` / `PAPERBACK_TRACK_ART` / `PAPERBACK_VIEWER` and
  `SEEDS.Paperback` in `photos.js`; the footer's photograph is shot 4 behind a Paperback-only `footer.image` field. Its **caps
  are all its own**, measured on its own trees at layouts 1, 2 and 3 and, lower-only and never under the seed, on the placeholder card at
  layout 4 (`limits.mjs --themes=6`, with `--upright` for a turned card and `--extra-lines=<keys>` where the frame wraps); the seeds
  wider than the placeholder cards hold are layout 1's plan's *Open calls*, for whoever fits layout 4 (the layout-2 and layout-3 passes settled theirs).
  **Layout 2 is the first layout-2 pass on a Batch 2 template** (`plans/paperback/layout-2.md`, `notes/templates.md` *Paperback · layout 2*;
  2026-12-14 to 12-16; frames *Layout 2 · Paperback Playful*, desktop `208:63530`, tablet `208:8360`, mobile `208:12408`, the same file,
  **no section carrying a mode**, so each seat was read off the block's fills): twelve own trees on `s.v1 && s.paperback` (`PaperbackHero2`,
  `PaperbackBio2`, `PaperbackMedia2`, `PaperbackVideo2`, `PaperbackRepertoire2`, `PaperbackGallery2`, `PaperbackPricing2`, `PaperbackCalendar2`,
  `PaperbackMap2`, `PaperbackForm2`, `PaperbackTestimonials2`, `PaperbackFooter2`), each after its section's hooks and seam (the hookless
  hero, bio and footer at the head), with `PAPER2_` frame tables and the stage pattern (`PAPER2_STAGES` arms `vm.pad`; the hero's root
  bleeds and its stage is a child). `SCHEMES_OF.Paperback[1]` seats the header, bio, video, gallery and calendar on 2 (white), the media on
  6 (lilac), the repertoire, map and form on 5 (pink), pricing and the footer on 3 (indigo) and the testimonials on the theme's own yellow. **Five seams
  slant** (media, video, repertoire, gallery, pricing), each drawn by the lower section in its neighbour's ground, `vm.seamAbove` off
  `above` / `aboveArch` (above; the gallery's `vm.blobAbove` too), so a moved section, a mixed layout or the published page's dropped video
  recolours them, and the calendar, map, form, testimonials and footer meet their neighbours straight. The look is layout 1's collage on
  **hard offset shadows** (`paperOffset`, no blur), pink squiggle fields, ring seals, Caveat eyebrows and the footer's wave; **every glyph
  Figtree and Google's Inter subsets lack is drawn** (`PaperbackArrow2` for `↗︎`, discs for `●`, svg stars, ticks, bolts and crosses). **The
  frame's copy is drawn from the start**, as seeded fields (per-design seeds in `sectionVm` **and** `fieldSeed`, `HERO2_PAPERBACK` …
  `FOOTER2_PAPERBACK`), and a repeater may seed, add columns and rest per design (`videoSeed` / `videoCols`, `songSeed`, `tiersSeed` /
  `tierCols` / `tierShownOf`, `slotsSeed`, `quotesSeed`, `mapCueOf`). The bar is `PaperbackBar2` (`vm.pb2Nav`, `paperback2NavFit`), shared
  by the pinned bar; the footer is its second design, *Statement* (`PaperbackFooter2`; `FOOTER_DESIGNS`, setup cards 2 and 3, *Layout
  folding* below). **No new photograph**: the frames' pictures are layout 1's eleven, re-seated by `SEEDS.Paperback.layouts[1]`. Setup card 2
  is a fitted page; the calls the pass made on its own are the plan's *Open calls*.
  **Layout 3 is the first layout-3 pass on a Batch 2 template** (`plans/paperback/layout-3.md`, `notes/templates.md` *Paperback · layout 3*;
  2026-12-28 to 12-31; desktop `208:19778`, tablet `208:5348`, mobile `208:7305`, the same file, no block carrying a mode): ten own trees on
  `s.v2 && s.paperback` (`PaperbackHero3`, `PaperbackBio3`, `PaperbackMedia3`, `PaperbackCalendar3`, `PaperbackRepertoire3`, `PaperbackGallery3`,
  `PaperbackPricing3`, `PaperbackMap3`, `PaperbackForm3`, `PaperbackTestimonials3`) and layout 2's `PaperbackFooter2`, with `PAPER3_` frame tables, `PAPER3_STAGES`
  and its seeds in `COPY3` (`copy3`, read by `sectionVm` **and** `fieldSeed`). `SCHEMES_OF.Paperback[2]` seats the header, bio, media and calendar on 6 (lilac), the
  repertoire and the footer on 3 (indigo), the gallery and pricing on the theme's own yellow, the map and the testimonials on 2 (white) and the form on 8 (ink, under a
  photograph). **It is the one page that composes at desktop** (above, *Navigation and state*): the bio and the media beside a sticky calendar, on **one wave field**
  that starts behind the header (`PaperbackPageWave`, which stretches to a longer column and a wider window). Five seams slant against the real neighbour (above). The bar is a
  white capsule on the photo card (`PaperbackBar3`). The frames draw no video. **No new photograph**: layout 1's eleven, re-seated by `SEEDS.Paperback.layouts[2]`.
  The proofs passed whole at its section 12 (`inline-probe` 170 / 158 slots, `focus-probe` 294 controls, `photo-probe` 10) and again after the sweep's changes; the
  published walk is the plan's *The sweep — the record*. Setup card 3 is a fitted page; the calls the pass made on its own are the plan's *Open calls*.
- **Headliner is the eighth template and the third own-tree one: eleven blocks, none widening a Lime block**
  (`plans/headliner/layout-1.md`, `notes/templates.md` *Headliner*; 2026-11-23 to 11-24; **layouts 1 and 2 are
  designed**, layout 2 by its own pass (below) — layouts 3–4 and the header cards 3–4 are Lime's / Pop's trees in Headliner's tokens, the placeholders, which
  render and publish; the frames are *JustPay — Batch 2*, "Headliner Structured — Claude Design", the same HTML-to-Figma file as
  Paperback's, so each section's scheme was read off the node's resolved variable mode). `sectionVm` carries
  `headliner: T.name === 'Headliner'`, with `designed` and `limeTree` widened to it (so `limeTree` now names seven templates), and
  each section is a `Headliner*` function (`HeadlinerHero`, `HeadlinerBio`, `HeadlinerMedia`, `HeadlinerGallery`,
  `HeadlinerRepertoire`, `HeadlinerMap`, `HeadlinerPricing`, `HeadlinerCalendar`, `HeadlinerForm`, `HeadlinerTestimonials`,
  `HeadlinerFooter`) standing on `s.headliner` *after* the section's hooks and seam, except the hookless hero, bio and footer, which
  stand at the head (`HeadlinerFooter` itself holds the guest list's state since JP-211, since `Footer` owns no hook); so a section's
  published controls are the shared seam's and only its picture is Headliner's. **The stage
  pattern** is Paperback's: a `HEADLINER_<CAT>` table of the frame's numbers, a `containerType: inline-size` root with `overflow:
  hidden`, `u(v)` turning a frame px into `cqw`, **the frame's own numbers at all three widths**, vertical insets in a child, and
  `vm.pad = '0px <surplus>'` (one line in `EncoreBuilder.jsx` names the ten sections that share it). A head is fitted by
  `vm.titleWordEms` = `antonEms(w, -0.005)` (the calendar's the widest of its two lines, the testimonials' quote `vm.quotes[].wordEms`).
  **The look is the opposite of Paperback's**: square corners everywhere, 1 px hairlines (drawn unscaled on the canvas, so a desktop
  box reads about 0.2 px a rule over the frame's), full-bleed colour bands with straight seams, no tilt, tape, sticker, confetti or
  grain, and Anton set enormous; its only art is a wavy-line field (the hero's orange wedge and the calendar's maroon panel), a
  ringed numeral, concentric rings, two arrow glyphs and an eye, all in `headlinerArt.jsx` (pure SVG functions, no hook). The
  template's one split button is `HeadlinerPill` (`bg` / `ink` / `as` / `tagProps` / `style`), and `headlinerSquare` /
  `headlinerLineArrow` are the shared 46 square arrow button. **The hero is 900 tall at 768 and 390** (`vm.heroH`; desktop keeps its
  aspect, 738 on the canvas) with a photograph under two clipped wedge panels and a **three-colour name that is three stacked
  clipped copies** (two at 390, which has no orange panel; the real `<h1>` and the `aria-hidden` divs, none `pointer-events: none`, so a click reaches the title slot);
  the numeral's text is `badgeText`, **seeded `26`** (`HERO_NUMERAL_HEADLINER`, JP-212; cap 3; the calendar's disc and the footer's
  square keep the name's initials), and `badgeOptsFor` offers Visible / Hidden only. `TemplatePreview` passes `fit` for Headliner
  (user call, 2026-11-23) because its hero outgrows the picker's card.
  **QA reopened session 0's call 1** (JP-199 … JP-212, 2026-12-01, `plans/headliner/qa-fixes.md`): what the frames print is
  now drawn from editable fields, seeded with the frames' words, uncased, not drawn when emptied. That is the header's wordmark and
  inline links (above, *The header bar*), the tagline and its small line (desktop alone, in Chakra Petch; a wrapped desktop name
  leaves it room, `HEADLINER_TAG_ROOM`), the act type and town beside the avatar, the section labels (bio, gallery, repertoire,
  map, pricing; none numbered), the bio's reference chip, the media's count, the map's *Sold out* pill, and the footer's three
  column heads, Social column and guest list. Most of those keys are Backline's, their `chars` split per template. **The frames' resting
  states act only on seeded content**: the sample list cues track 02 and the sample packages rest on *Solo* (`mediaCue` /
  `tierRest`, Backline's two keys), the gallery's current tile is ringed, and the first sample gig is sold out. **Faces:** display and labels **Anton** (already loaded for Retro, no `faceK`),
  UI and body **Inter Tight** (`family=Inter+Tight:wght@400;500;600` in `index.html` and `preview.html`; `published.html` loads
  none), and the serif **`Fraunces Headliner`**, a CSS alias in `index.css` pinning the file Google serves for `Fraunces` at
  **Light 300, SOFT 0, WONK 1** (opsz live; Regular 400 and Light Italic 300 beside it for layout 2's frames, the same family and instance), with **no `Fraunces` entry added to any `<link>`** so Retro's Fraunces Black (900, SOFT 100)
  is untouched (`vm.serif = T.serif ?? T.body`); casing `'title'`. **It carries `schemes`** (`THEMES[7]`: Scheme 1 sand `#EEE3D1`
  as its palette, Schemes 2–7 beside it: cream `#F8F2E7`, maroon `#760000`, amber `#F8A351`, orange `#F85E34`, teal `#3B758B` and
  `#1E1E1E`; only seven are defined, so a nested node that needs another ground names a literal), `SCHEMES_OF.Headliner` rows 0, 2 and 3
  identical (the placeholders copy row 0; row 1 is layout 2's, below): the header, media and video stand on 3 (maroon), the bio, repertoire and form on 2 (cream),
  the gallery and pricing on the theme's own 1 (sand), the calendar on 4 (amber), the testimonials on 5 (orange), the map on 6 (teal)
  and the footer on 7 (`#1E1E1E`), and nested nodes read `s.onScheme[n]`. **The page's own ground is sand** (`pageGround`, equal to
  `palette[0]`). Its Scheme 1 adds a `sem` key and a vm key, **`text1`** (`s.text1`, plumbed beside `text3`: maroon and ink set it amber
  where `text/2` is cream). Literals no scheme holds include the monogram square's `#CE1F1A` (`HL_RED`), the footer box's ring
  `HL_FOOT_BOX` and the hero's small-line face `HL_SMALL_FACE`. **Photography** is an
  eighth shoot of eleven JPEGs (`headliner-*.jpg`: hero, avatar, bio, cover, shots 1 and 3–7, the gallery viewer's own picture;
  470,005 bytes raw), `HEADLINER_PHOTOS` / `HEADLINER_TRACK_ART` / `HEADLINER_VIEWER` / `HEADLINER_COVER` and `SEEDS.Headliner` in `photos.js`;
  the media player's cover is seeded as **track two's** art, the cued track (JP-206), and **the footer draws no photograph** (no
  `footer` key, no `footer.image` field). Its **caps are measured at layout 1 per section** (`limits.mjs --themes=7`, `--check`
  and `--seeds`: 0 failing, 0 over; where a line wraps by design a plain `--check` fails, so pass
  `--extra-lines=tagline` for the header, `eyebrow,countLabel` for the media, `gigs.venue` for the map and
  `links.label,socials.label` for the footer), and at layout 2 on its own trees (`--designs=1`, each section's flags in the layout-2 plan's *Settled in session 13*),
  layouts 3–4 Grunge's rows written out, and the seeds re-written for Headliner
  (the QA fixes' own among them) go through resolvers or tables `sectionVm` **and** `fieldSeed` both read. The calls the sections
  and the QA sessions made on their own are the *For the user* lists of the two plans (`layout-1.md`'s *Open calls*;
  `qa-fixes.md`).
  **Layout 2 is the third layout-2 pass on a Batch 2 template** (`plans/headliner/layout-2.md`, `notes/templates.md` *Headliner · layout 2*;
  2026-12-18 to 12-21; frames *Layout 2 · Headliner Structured*, desktop `208:11468`, tablet `208:18858`, mobile `208:23840`, the same file,
  **no block carrying a mode**, so each seat was read off the block's fill): twelve own trees on `s.v1 && s.headliner` (`HeadlinerHero2`,
  `HeadlinerBio2`, `HeadlinerMedia2`, `HeadlinerVideo2`, `HeadlinerRepertoire2`, `HeadlinerGallery2`, `HeadlinerPricing2`, `HeadlinerCalendar2`,
  `HeadlinerMap2`, `HeadlinerForm2`, `HeadlinerTestimonials2`, `HeadlinerFooter2`), each after its section's hooks and seam (the hookless hero, bio
  and footer at the head), on the arm Paperback's and Midcentury's trees stand on, with their bundle (`g`), **their field keys widened, not copied**
  (an `in` and `chars` row each), every seed one **`copy2(cat, template, design)`** lookup over `COPY2` (`data.js`), read by `sectionVm` **and**
  `fieldSeed` (the header session moved Paperback's and Midcentury's seeds onto it, section by section, digesting each to zero), and the ledger rows
  written under `Headliner.1.`. The stage pattern is layout 1's (`HL2_` frame tables, `HL2_STAGES` arms `vm.pad = '0px <surplus>'`; the hero's root
  bleeds and its stage is a child), and **there is no `vm.heroH` at design 1**: the hero's heights are minimums. `SCHEMES_OF.Headliner[1]` seats the
  header, gallery, map and testimonials on 4 (amber), the bio on 2 (cream), the media, repertoire, calendar and footer on 7 (`#1E1E1E`), the video on 3
  (maroon) and pricing and the form on 5 (orange). **Every seam is straight**, so nothing reads `above` / `aboveArch`. The look is layout 1's
  brutalism in Anton capitals on full-bleed bands, with a black `#020202` (`HL2_INK`, a literal) for cards, rims and squares, four turned pieces (the
  hero's photograph −2°, the fan's two outer cards ∓7°, the plan card −1° with its tag +3°), Fraunces Headliner Regular 400 and Light Italic 300 for
  the hero's line, pricing's quote and the reviews, and **every glyph the served Anton and Inter Tight lack is drawn** (`HeadlinerGlyph`,
  `HeadlinerStars`, `HeadlinerPageArrow`). The bar is `HeadlinerBar2` (`vm.hl2Nav`, `headliner2NavFit`), shared by the pinned bar, which takes over at
  `PIN_AFTER_HL2`; the footer is its second design, *Statement* (`HeadlinerFooter2`, ink on any page; *Layout folding* below). **Photography**: six
  new files (`headliner2-mirror`, `-guitar`, `-video`, `-stage`, `-portrait`, `-dressing`; 525,401 bytes raw) beside layout 1's eleven, seated by
  `SEEDS.Headliner.layouts[1]` (with a phone's own seed for the video's poster, `layouts[1].phone`). The proofs passed whole at its session 13
  (2026-12-21: `inline-probe` 187 slots a width, `focus-probe` 294 controls, `photo-probe` 15 / 13 slots, after one fix: the testimonials' sub line)
  and the sweep's published walk is the plan's *The sweep — the record*. Setup card 2 is a fitted page; the calls the pass made on its own are the
  plan's *Open calls*.
- **Backline is the ninth template and the fourth own-tree one: eleven blocks, none widening a Lime block**
  (`plans/backline/layout-1.md`, `notes/templates.md` *Backline*; 2026-11-24 to 11-25; **layouts 1 and 2 are designed**, layout 2 by its own pass (below) —
  layouts 3–4 and the header cards 3–4 are Lime's / Pop's trees in Backline's tokens, the placeholders, which render and
  publish; the frames are *JustPay — Batch 2*, "Backline Evolved — Claude Design", the same HTML-to-Figma file, and **they bind
  no variables or modes**: each section's only fill is a grain raster, so every colour is sampled from a render). `sectionVm`
  carries `backline: T.name === 'Backline'`, with `designed` and `limeTree` widened to it (so `limeTree` now names eight
  templates), and each section is a `Backline*` function (`BacklineHero`, `BacklineBio`, `BacklineMedia`, `BacklineGallery`,
  `BacklineRepertoire`, `BacklineMap`, `BacklinePricing`, `BacklineCalendar`, `BacklineForm`, `BacklineTestimonials`,
  `BacklineFooter`) standing on `s.backline` *after* the section's hooks and seam, except the hero, bio and footer, which stand
  at the head because `Hero`, `Bio` and `Footer` own no hook (`BacklineFooter` itself holds the guest list's state since JP-190); so a section's published controls are the shared seam's and only its picture is Backline's.
  **The stage pattern** is Paperback's: a `BACKLINE_<CAT>` table of the frame's numbers, a `containerType: inline-size` root,
  `u(v)` turning a frame px into `cqw`, the frame's own numbers at all three widths, `vm.pad = '0px <surplus>'` (one line in
  `EncoreBuilder.jsx` names the ten sections that share it). **The look is a torn-paper scrapbook in paper, olive, moss and
  mustard**: every band after the first stands under a **torn seam** in the band above's colour (`BacklineTear`, 88 frame px, a
  pale fibre fringe and a soft shadow; ten contours in `BACKLINE_TEARS`, most of them windows or rotations of a few 1440-periodic
  strips, so **test a new master against every contour at every shift modulo 1440 before tracing**; at 768 and 390 the strip is
  the desktop contour cropped from the left at 1:1, never squeezed), each band carries **one grain tile** under `overlay`,
  192 **frame** px (`size={u(192)}`), inverted on olive (`BacklineGrain`, `GRAIN_OPACITY` per ground, `vm.backlineGrain`; a seam's fringe
  takes its `ground` and the colour `below` it), and cards are turned, taped, ticket-notched
  (`blNotchMask` on a turned box, `backlineNotch` on a chip) with stamps, barcodes and hand marks. **The art carries no words
  the artist did not type** (session 0, call 1 A: a line with no field is **not drawn**). **QA round 2 reopened the call**
  (JP-174…JP-192, `plans/backline/qa-fixes.md`): the frames' ticket, stamp, setlist and footer lines are now fields, read at
  layout 1; **QA round 3 reopens more** (`plans/backline/qa-round-3.md`; the header's wordmark and inline links, the numbered
  section eyebrows of the bio, media, gallery, repertoire, map, pricing and calendar, and the two labels beside them: the bio's
  reference chip, `refNo` / `refNote`, not renumbered with the page, and the media's counter, `n / n` and `countLabel`; all drawn
  since 2026-11-30 to 12-01), and **still not drawn** is pricing's price unit. **The footer's column heads, Social column and guest list are drawn** (JP-189,
  JP-190: seven fields; the guest list needs the Enquiry Form's address, and the Book pill takes its seat without one). **The hero's LP release
  ticket is drawn** (call 2 reopened after QA, user calls 2026-11-27): six header fields read at Backline's layout 1 alone
  (`RELEASE_BACKLINE`, `LP` and the number included) and a Show / Hide, `vm.release`. **So are its next-stop line and its polaroid
  with the act type and town beside it** (JP-175, JP-176, user calls 2026-11-27: `nextStop`, the `avatar` slot, `kicker`,
  `location`), and at 768 and 390 the name stands 0.0635em over its box, as every typewriter line does there (the narrow face, JP-177). The ticket, the polaroid's
  row, the name and the chips are one bottom-anchored column, so a longer name or more chips push the top of it up
  (`notes/templates.md`, *Backline*). The torn layer over a
  band's head is tagged `data-seam`, and the testimonials' score rings and stars and the media's photo tape
  `data-underprint` (as is Paperback's layout-2 footer wave, under its small print); **only `limits.mjs` reads the two**,
  though both reach the published markup. **The hero is 914.44 tall at 768 and 880 at 390** (`vm.heroH`, layout 1 of the header
  alone; 799.74 on the desktop canvas), and `TemplatePreview` passes `fit` for Backline too (user call, 2026-11-24). Layout 1
  draws **no seal in the header or the footer**; the bio's round stamp is the badge, Visible / Hidden only (`badgeOptsFor`).
  **Faces** (`casing: 'title'`; the frames' lower-case display is a per-site CSS transform): display **TT2020 Base**, a typewriter
  face that is **not on Google Fonts** (OFL 1.1, subset to 24 KB and inlined as a data URI in `src/backline-fonts.css`, behind
  `Courier Prime` and `monospace`; **monospaced at 0.547 em**, so a head's fit is arithmetic, `ttEms`, and it has no arrow,
  star, cross or bullet: those are SVG; **written twice, each face with one set of vertical metrics in both tables**
  (`scripts/tt2020-metrics.mjs`, JP-177), because the font's two sets disagree between operating systems: `TT2020 Base` for desktop and
  `TT2020 Base Narrow` (`THEMES[8].displayNarrow`) for every design-0 section at 768 and 390, the *Guest list* footer included on any page (**not design 1**, whose narrow frames measure as the 1440 one), whose frames set every typewriter line
  0.0635em above its box. Never write that raise as an offset; `notes/templates.md`, *Backline*), labels **`Archivo Backline`** (a CSS alias pinning Archivo at width 75, weight 700), UI
  Archivo, body Inter. **It carries `schemes`** (`THEMES[8]`: Scheme 1 paper `#EAECD7` as its palette, Schemes 2–5 beside it:
  dark olive `#4C4E29`, moss `#A7A03B`, mustard `#D2BD21` and the paper card `#F5F6E8`, and layout 2's 6, 7 and 9: dark `#363719`, khaki `#C7C59F`, pale `#EDEFDA`), `SCHEMES_OF.Backline` rows 0, 2 and 3 identical (row 1 is layout 2's own seats):
  the header, media, video, repertoire, calendar and footer stand on 2, the map on 3, the testimonials on 4 and the rest on the
  theme's own 1. **On a Scheme 1 section `s.text1` is ink**; cream type on a nested dark card there reads `s.onScheme[1].box1`.
  **The page's own ground is paper** (`pageGround`, equal to `palette[0]`). **Photography** is a ninth shoot of JPEGs
  (`backline-*.jpg`, 16 files, 542,077 bytes raw, beside the grain tile's 27,632), `BACKLINE_PHOTOS` / `BACKLINE_COVER` /
  `BACKLINE_TRACK_ART` / `BACKLINE_VIEWER` / `BACKLINE_ART` and `SEEDS.Backline` in `photos.js`; the cover is track two's art,
  the gallery's slot two the viewer's picture, and **the footer draws no photograph**. Its **caps are measured at layouts 1 and 2**
  (`limits.mjs --themes=8 --designs=0`, and `--designs=1` with each section's flags in the layout-2 plan's *Settled in session 13*); a spec that names neither Backline nor `'*'` is read as **Pop's** (`specAt`), and
  **7 specs still reach that fallback** (22 after layout 1), one of them on a field layout 1 draws (`pricing.tiers.price`'s numeral cap, Pop's 7,
  which the whole price's own cap of 7 never lets bind; it binds at layout 2, where a price holds 14; recounted at layout 2's session 13, when nine more name no row and resolve to no cap), the rest on layouts 3–4 or on seats layouts 1 and 2 do not draw. The calls
  the sections made on their own are the plan's *For the user* lists, collected in its *Open calls*.
  **Layout 2 is the fourth layout-2 pass on a Batch 2 template** (`plans/backline/layout-2.md`, `notes/templates.md` *Backline · layout 2*;
  2026-12-22 to 12-23; frames *Layout 2 · Backline Evolved*, desktop `208:50595`, tablet `208:49536`, mobile `208:57764`, the same file, the bands
  binding nothing, so each ground was sampled from its raster): twelve own trees on `s.v1 && s.backline` (`BacklineHero2`, `BacklineBio2`,
  `BacklineMedia2`, `BacklineVideo2`, `BacklineRepertoire2`, `BacklineGallery2`, `BacklinePricing2`, `BacklineCalendar2`, `BacklineMap2`,
  `BacklineForm2`, `BacklineTestimonials2`, `BacklineFooter2`), each after its section's hooks and seam (the hookless hero, bio and footer at the head),
  on Headliner's arm with its bundle (`g`) and **its field keys widened, not copied** (an `in` and `chars` row, a `COPY2` row read by `sectionVm`
  **and** `fieldSeed`, ledger rows under `Backline.1.`). The stage pattern is layout 1's (`BL2_` frame tables, `BL2_STAGES` arms `vm.pad`; the hero's root
  bleeds), and **there is no `vm.heroH` at design 1**: the frames' heights are minimums. `SCHEMES_OF.Backline[1]` seats the header, repertoire and
  pricing on 7 (khaki), the bio and form on 2 (olive), the media, gallery, map and footer on 6 (dark olive), the video and calendar on 9 (pale) and the
  testimonials on 5 (cream). **Every seam is torn in the real neighbour's colour** (`vm.seamAbove` / `vm.seamGround`, above; `BacklineSeam`, five
  contours chosen by the ground above), and two neighbours on one ground meet with none. The look is layout 1's scrapbook, quieter: turned, taped
  white-rimmed photographs, dashed `2 1` rules, mustard ring stamps with words of their own a section, a pencil ring round pricing's last word, a drawn map.
  **The typewriter face is the wide one at every width** (`displayNarrow` stays layout 1's), and the glyphs it and Archivo lack are drawn (`BacklineGlyph`,
  `BacklineStars`). **Han, kana and Hangul wrap at full size in every fitted heading, the form's price, the quote, and the footer's statement and name** (`unbrokenRuns`,
  `data.js`; user call, the sweep, 2026-12-23); a last word that wraps so takes no pencil ring (`vm.titleTailEms`). The bar is `BacklineBar2`
  (`vm.bl2Nav`, `backline2NavFit`), shared by the pinned bar, which takes over at `PIN_AFTER_BL2`; the footer is its second design, *Statement*
  (`BacklineFooter2`, dark olive on any page; *Layout folding* below). **Photography**: nine new files (`backline2-studio`, `-sofa`, `-meadow`, `-wall`, `-hills`,
  `-sunset`, `-lounge`, `-overcast`, `-session`; 450,242 bytes raw) beside layout 1's sixteen, seated by `SEEDS.Backline.layouts[1]`. The proofs passed whole at
  its session 13 (2026-12-23: `inline-probe` 189 slots a width, `focus-probe` 313 controls, `photo-probe` 15 / 13 slots) and the sweep's published walk is the
  plan's *The sweep — the record*. Setup card 2 is a fitted page; the calls the pass made on its own are the plan's *Open calls*.
- **Midcentury is the tenth template and the fifth own-tree one: eleven blocks, none widening a Lime block**
  (`plans/midcentury/layout-1.md`, `notes/templates.md` *Midcentury*; 2026-12-11 to 12-14; **layouts 1 and 2 are designed**, layout 2 by its own pass (below); the file holds frames for its layouts 3–4 too, and for the four Batch 2 templates before it (the plan's open question 1);
  layouts 3–4 and the header cards 3–4 are Lime's / Pop's trees in Midcentury's tokens, the placeholders, which render and
  publish; the frames are *JustPay — Batch 2*, "Layout 1 · Midcentury Clay — Claude Design 26 Nov", the same HTML-to-Figma file,
  **bound by name** (`scheme/N/*`, `grid/line`) **with no section carrying a mode**, so each seat was read off the bound names and the
  node's fills, and every size off the node: the masters carry a stray `JP Typography = Retro` mode whose text styles store another
  template's values). `sectionVm` carries `midcentury: T.name === 'Midcentury'`, with `designed` and `limeTree` widened to it (so
  `limeTree` names nine templates), and each section is a `Midcentury*` function (`MidcenturyHero`, `MidcenturyBio`,
  `MidcenturyMedia`, `MidcenturyGallery`, `MidcenturyRepertoire`, `MidcenturyMap`, `MidcenturyPricing`, `MidcenturyCalendar`,
  `MidcenturyForm`, `MidcenturyTestimonials`, `MidcenturyFooter`) standing on `s.midcentury` *after* the section's hooks and seam, except
  the hero, bio and footer, which stand at the head (`MidcenturyFooter` holds the guest list's state itself). **The stage pattern** is
  Paperback's, with the root itself the stage (`content-box`, padded by `s.surplus`, `u(v)` in `cqw`, the frame's own numbers at all
  three widths, `vm.pad = '0px <surplus>'`) and **no `overflow: hidden` on a root whose aspect is a minimum**. **The look is mid-century
  modern**: a cream page with two navy bands (the map and the testimonials) and a navy head strip (the media's), every block **a grid of
  cells on 1 px hairlines** (CSS: a `grid/line` `#D9C4A8` ground at 1440, clay at 768 and 390, `gap: 1px`, cream cells, rows
  `minmax(<frame>, auto)`), and art that is **flat geometry in five colours** (`midcenturyArt.jsx`: quarter-circles, arches, domes,
  circles, a triangle, a 4 × 4 dot grid, stacked diamonds with the repertoire's in `multiply`, target rings, a four-colour stripe and the
  `McMark` logo, `McMarkNarrow` in the narrow footers). **No tilt, tape, grain, tear, shadow or radius.** **The hero** (`MidcenturyHero`)
  is a six-column cell grid (two at 390) at its frame's aspect at desktop (738 on the canvas), **1024 at 768 and 844.4 at 390**
  (`vm.heroH`; the 390 master is a 513-wide import scaled by 0.760, measured on its real section node), its photograph a cell, so **nothing
  strips past 1440**; its name is fitted (`TITLE_SITES.Midcentury`, `MIDCENTURY_NAME_ROOM`), its booking card's year is `badgeText` in an
  svg (Visible / Hidden, `badgeOptsFor`), and `TemplatePreview` passes `fit` for it (as Headliner's and Backline's). **The bar**
  (`MidcenturyBar`, shared with the pinned bar) is the mark, the name, the links inline at desktop, Book now and the menu button on the
  right (`midcenturyNavFit` → `vm.mcNav`; 390 keeps Book now; `OWN_BAR.Midcentury` feeds cards 3–4; card 2's bar is `MidcenturyBar2`, below). **Faces** (`casing: 'title'`, the
  frames' capitals a per-site CSS transform): display **League Spartan Bold 700** (`spartanEms`, `faceK` 1, tracked +0.5 %), labels, UI
  and body **Space Mono** Regular and **Italic** (`spaceMonoEms`, monospaced at 0.612 em, tracked −3 %); one combined `family=` entry
  each in `index.html` and `preview.html`, Space Mono's turned `ital,wght@0,400;0,700;1,400`, so the upright files every other template
  loads are byte-identical and the italic is Midcentury's alone. **It carries `schemes`** (`THEMES[9]`: Scheme 1 sand as its palette,
  Schemes 2–9 beside it, numbered as Figma's): `SCHEMES_OF.Midcentury` rows 0, 2 and 3 identical, the map and the testimonials on 8 (navy),
  everything else on 2 (cream), and row 1 its layout-2 frames' seats (below); a navy cell with white type on a cream card reads `s.onScheme[3]`. **The page's own ground is cream**
  (`pageGround` `#F2EADC`). **What the frames print is drawn from the start** (call 1 A, the end state four QA rounds reached on the
  templates before it): the wordmark and links, the act type and town, the section eyebrows (`EYEBROWS.Midcentury`, unnumbered), the bio's
  `KM bio`, the media's counter, the map's Sold out, the footer's About / Connect / Region columns (`regionLabel` / `region`, its own two
  fields) and guest list, each seeded with the frame's words, uncased, not drawn when emptied; the resting states (`mediaCue`, `tierRest`,
  the first gig sold out) act only on seeded content. **Keyboard** reaches its pricing tabs and form chips (user calls). **Photography** is a
  tenth shoot of fourteen JPEGs (`midcentury-*.jpg`, 468,053 bytes raw), `MIDCENTURY_PHOTOS` / `MIDCENTURY_COVER` /
  `MIDCENTURY_TRACK_ART` / `MIDCENTURY_VIEWER` and `SEEDS.Midcentury` in `photos.js`; the cover is track two's art, and **the footer draws
  no photograph**. Its **caps are measured at layouts 1 and 2** (`limits.mjs --themes=9 --designs=0`, and `--designs=1` with layout 2's own flags, `notes/templates.md` *Midcentury · layout 2 · The proofs*; layout 1's flags:
  header `--extra-lines=kicker,location,cardKicker,cardFoot,tags#`, footer `--extra-lines=who.title:20`; the plan's *Session 12 — the
  record*). The proofs passed whole at layout 1 (2026-12-14): `inline-probe` 165 slots a width, 0 failing, 0 dead click; `focus-probe`
  256 controls; `photo-probe` 16 slots, `--blank` and `--drop` too, no `PHOTO_OFF` row. The calls the sections made on their own are
  the plan's *Open calls*.
  **Layout 2 is the second layout-2 pass on a Batch 2 template** (`plans/midcentury/layout-2.md`, `notes/templates.md` *Midcentury · layout 2*;
  2026-12-16 to 12-18; frames *Layout 2 · Midcentury Clay*, desktop `208:22858`, tablet `208:3419`, mobile `208:6449`, the same file,
  **no block carrying a mode**, so each seat was read off the block's bound fill): twelve own trees on `s.v1 && s.midcentury` (`MidcenturyHero2`,
  `MidcenturyBio2`, `MidcenturyMedia2`, `MidcenturyVideo2`, `MidcenturyRepertoire2`, `MidcenturyGallery2`, `MidcenturyPricing2`, `MidcenturyCalendar2`,
  `MidcenturyMap2`, `MidcenturyForm2`, `MidcenturyTestimonials2`, `MidcenturyFooter2`), each after its section's hooks and seam (the hookless
  hero, bio and footer at the head), most on the layout-2 arm Paperback's trees stand on, with Paperback's bundle (`g`) and **Paperback's field keys
  widened, not copied**: an `in` and `chars` row, a `<CAT>2_MIDCENTURY` seed table read by `sectionVm` **and** `fieldSeed`, and the ledger rows
  re-written under `Midcentury.1.` (`inlineRule` does not fall from one template to another). The stage pattern is layout 1's (`MC2_` frame tables,
  `MC2_STAGES` arms `vm.pad`), and **there is no `vm.heroH` at design 1**: the hero's heights are minimums (900 / 1024 / 844.8 on the seeds).
  `SCHEMES_OF.Midcentury[1]` seats the header on 9 (sand, Scheme 1 key for key), the bio and the video on 4 (clay; the bio's shows only as its cells'
  rules), the media, repertoire and testimonials on 2 (cream), the gallery on 5 (rust), pricing, the form and the footer on 8 (navy), the calendar on 6
  (brown) and the map on 7 (pale blue). **Every seam is straight**, so nothing reads `above` / `aboveArch`; with the published page's unplayable video
  dropped the media meets the repertoire, both cream. The look is layout 1's flat geometry on full-bleed colour bands: the photograph in a CSS arch,
  the `McTrio` eyebrow mark, a fan of three square photographs (the outer two turned 7°, the pass's one tilt), a drawn street map (inline SVG, no
  raster), and **every glyph the served Space Mono lacks is drawn** (`←` `→` `⌕` `✕` `▶` `●`; it holds `…`, `›` and `×`). The bar is `MidcenturyBar2`
  (`vm.mc2Nav`, `midcentury2NavFit`), shared by the pinned bar, which takes over at `PIN_AFTER_MC2`; the footer is its second design, *Statement*
  (`MidcenturyFooter2`, navy on any page; *Layout folding* below). **Photography**: five new files (`midcentury2-arch`, `-desk`, `-doorway`, `-stage`,
  `-street`; 473,365 bytes raw) beside layout 1's fourteen, seated by `SEEDS.Midcentury.layouts[1]`. The proofs passed whole at its session 13
  (2026-12-18: `inline-probe` 188 slots a width, `focus-probe` 293 controls, `photo-probe` 15 / 13 slots) and the sweep's published walk found no fault
  (the plan's *The sweep — the record*). Setup card 2 is a fitted page; the calls the pass made on its own are the plan's *Open calls*.
- **`FIELDS` exposes every key any layout reads. A layout that does not consume a key simply
  ignores it, and the panel hides it**: a field's `in` lists the designs that read it (0-based,
  `arch % designCount` and never the raw `arch`; an array, or an object keyed by template with
  `'*'` for the rest), and `fieldShown()` in `data.js` (`fieldReach()`, or `shared`) is what
  `EditPanel` filters its list by, so a field appears only at the layouts that draw it. Its copy
  stays in `c` — switching layouts never discards it, and the field comes back with a layout that
  reads it. The exception is `shared: true`, the header's four identity keys (`kicker`,
  `location`, `tags`, `showTags`): other sections print them, and the value is the header's alone.
  **The panel lists such a key in every section whose layout draws it** (user call, 2026-11-09,
  reversing 2026-10-13's "listed at every header layout, marked Not shown in this layout"): the
  header's panel while its own `in` reads it, and the bio's, form's and calendar's panel while
  `IDENTITY_READS` in `data.js` (measured by `scripts/reach.mjs`'s `who.*` probes, so re-measure
  when a reader changes) says that section's design prints it. A hosted box reads and writes the
  header section, so there is one copy; the hint ends *Also printed in: …* off the same table
  (`identityHint`); a key no section on the page draws has no box. **A field's `hint` is a string, or
  `{ '*': '…', <Template>: '…' }`** where one template's copy differs (`EditPanel` reads
  `hint[themeName] ?? hint['*']`; Lattice's footer *Links* is one, since its frame reads the
  list two to a row, not in two columns). `fieldShown` is unchanged, since
  the inline editor's universe and `INLINE_OFF` read it. `in` is **measured, not read off the prose**: type into the field and
  see whether the section's HTML moves, canvas and `live`, at all three widths. The header's
  `in` names all ten templates (Lattice's, Paperback's, Headliner's, Backline's and Midcentury's are measured over their fitted Heroes alone (and each over its fitted card 2 as well, and Paperback's over its fitted card 3): their other cards are placeholders, so those seats are Lime's twins' rows until a layout pass fits them; Grunge's row measured over its four fitted
  cards, 2026-09-24 — the first measurement with no placeholder card; Editorial's over its four
  fitted cards, 2026-09-30, card 2 having lost the placeholder's `showBadge` and `badgeText`
  since its frame draws no seal, and cards 3 and 4 re-measured unchanged; Pop's over its fitted
  Hero and three placeholder cards, 2026-10-03, again over fitted card 2, 2026-10-05, which
  took `showBadge` and `badgeText` off design 1 as Editorial's had, and over fitted card 3,
  2026-10-06, which took design 2 off the kicker and gave `cardLine` a Pop row, the twins' rows
  exactly, and over fitted card 4, 2026-10-07, unchanged — the last placeholder card of any
  template gone, so every header row but Lattice's, Paperback's, Headliner's, Backline's and Midcentury's is measured over fitted cards). One header row keeps a
  `'*'`: `cardLine` (JP-061), whose `'*': []` hides it under
  Retro, as `FIELDS.media.cta`'s row does, because only the `HeaderV2`
  block Lime, Grunge, Editorial and Pop share, and Paperback's own layout-3 hero, read it. A field no design reads is deleted, not kept at `in: []`: `bio.statement` and
  `map.sub` went that way with the fallthroughs that read them (the other seven NVAR-4
  sections still end in one after `v3`, which `arch % designCount` never reaches).
- **Every text field has a measured character cap** (`plans/char-limits.md`, user calls,
  2026-10-13). A `FIELDS` entry carries `chars` in `in`'s shape (a number, an array by design,
  an object by template with `'*'`); a list field adds `list: ','` / `'\n'` and `count`, `chars`
  then being the per-item cap; a repeater adds `cols: { <col>: <chars spec> }`. The sections
  that print the header's `title` / `kicker` / `location` / `tags`, or the name on a seal's ring,
  have no field for it, so their caps are `IDENTITY_CHARS[cat]` (`seal` read through
  `sealCap()`). `fieldCap` / `colCaps` / `identityCap` resolve them; the panel's Title box takes
  the header's own cap, and its kicker, location and tags the tightest over the page's sections
  (`identityCap`). **The clamp is at `sectionVm`'s head**, once `design` is known and before any
  read of `c`, `identity` or `artistName` (`clampContent`, `clampIdentity`; `clamp: false`, the
  harness's `&noclamp=1`, switches it off): stored copy is never trimmed, only what renders, at a
  word with `…`, so canvas, published tab, picker thumbnails and modal all clamp at once and a
  layout that fits brings the text back. `EncoreSection` knows nothing of it. The panel's boxes
  are `CappedText` (`maxLength`, or a guard that refuses an over-long list edit, and `CharCount`'s
  `n / cap` from 80%, red with *shortened on the page* past it). Seeds are absent keys, so the
  clamp never touches one, and **every seed must fit its cap**: a cap is measured with
  `node scripts/limits.mjs <cat>` and re-checked with `--check` (every cap, four samples) and
  `--seeds` (no browser). A field, column or seat added later needs its cap probed, and a section
  that gains a seal a `who.seal` row. **Paperback's caps are measured at all four layouts** (87 rows, session 12, above) and
  **Lattice's caps are measured at layouts 1 and 2** (`limits.mjs --themes=5 --designs=1`, each section's flags in the layout-2 plan's *Settled in session 13*): a spec that
  names templates and neither Lattice nor `'*'` falls to Pop's row (`specAt`; 6 still do, none drawn by layouts 1 or 2), and an array row of
  Lattice's carries Pop's numbers at layouts 3–4 until a pass fits them; the
  sweep's audit of which caps are still Pop's is in the plan (*Open calls*). Per-section caps and their judgement calls live in each
  `notes/` file.
- The `startTheme` prop in `App.jsx` skips the template picker (and the onboarding with it) when
  it names a real theme (`"Picker"` deliberately matches nothing, giving the full flow).

## Intentional limits — not bugs

- **No persistence.** Reload loses everything, including uploaded images. No URL sync.
- **Publish opens a second tab, and that tab is a live React root** (opened on `public/published.html` over http(s), for the gallery's YouTube embed: notes/gallery.md; about:blank under `file://`) (the *Publish* block in
  `EncoreBuilder.jsx`; it is post-SPEC, so it carries no § number),
  not a serialised snapshot — it has to be, because `EncoreSection` has no media queries and
  would otherwise be frozen at the editor's width. `PublishedPage` calls `sectionVm` directly,
  never `makeVm`. Two rules there are load-bearing: build the popup's document by DOM mutation,
  **never `document.write`** (it implies `document.open()`, which rewrites the popup's URL to the
  opener's, so the tab would claim to be the builder and reload into it); and set the page
  background on `documentElement`, not `body`, because the cloned reset already paints `html`.
  The tab is a child of the editor and freezes if the editor reloads. Accepted. **Its desktop
  page zooms** (JP-038 reopened, user call, 2026-09-23): the canvas is the 1440 frame at 0.82,
  so between 1180 and 1440 `PublishedPage` wraps the rows in a CSS `zoom` of
  `min(w, 1440) / 1180` and lays them out at `w / k` — a 1440 window is the frame at 1:1 — and
  only width past 1440 goes into the gutters (`padX`, as before). Tablet and mobile never zoom,
  and nothing in `EncoreSection` knows; it has no vw / vh unit for the zoom to disagree with.
  **The layout-1 header photograph of Retro, Lime, Grunge, Editorial, Pop, Lattice and Backline, and the layout-3 and layout-4 header photographs of all ten (Midcentury's layout 4 since its sweep, 2026-12-14; Paperback's layout 3 left the list on 2026-12-28: its photo card keeps 1396 px and the page's wave fills the sides), stand on that surplus as a stage** (2026-12-09,
  `plans/header-wide-photo.md`): past 1440 it keeps the frame's own width with a blurred mirror of itself each side
  (`WideBackdrop`, opted in per template in `HeaderV0`'s `wideV0`, in `HeaderV2`'s `wideV2` and `HeaderV3`'s `wideV3` and Retro's arms of both, and in `LatticeHero` and `BacklineHero` at their own call sites, `notes/templates.md`) instead of a cropped, upscaled strip; layout 3's photograph is the rounded card, so its mirrors sit inside the card and its overflow and radius clip them. The other header photographs do not strip (plan, Phase 0; Midcentury's layout 1 is a cell of its grid, so it never strips).
- **`s.live` is false everywhere except the published tab.** It is the seam for making a control
  real, and **twenty things read it**: `Repertoire` — its search field, its filter chips and
  its pager, and in layout 3 the set cards' *View full set* reveal, which is the one control
  in the file that is a **reveal rather than a toggle**: the frame draws four song rows and a
  link, so the link is what reaches the fifth song and there is no way back (Paperback's own tree opens and closes, and steps its cards by two discs), and in layout 4
  the **A–Z index rail**, which is the one control in the file that **scrolls from inside
  `EncoreSection`** — a `scrollIntoView` off a callback ref, on a letter some song actually
  starts with (a title whose first letter or digit is not A–Z files under `#`, and
  `vm.repRail` then leads the rail with a `#` cell, JP-083), where the header's nav needs the
  published tab's own delegated listener — the
  **header's
  navigation**, the **bio's own Listen** (layout 4 alone, in the overlay card's meta row: the
  header's `ListenLink` on the same `vm.listenTo`, which is resolved for every section, worded
  by the bio's own `cta2`, *Listen link* — JP-082 — and not drawn when that is emptied),
  the **media player** (below), the **gallery's arrows
  and thumbnail strip, layout 3's fullscreen viewer (Paperback's in its own dress, at layouts 2 and 3, and Midcentury's, Headliner's, Backline's and Lattice's layout 2's), and layout 1's 390 source row, which
  scrolls sideways only when live and clips on the canvas** (below — the file's one scroll
  container, JP-087), the **events map's pager, its pin/row pairing, its map zoom
  (layouts 3 and 4, and Lime's, Grunge's, Editorial's and Pop's layout 2) and — in layout 3 alone — its city chip row, its See all gigs reveal
  and its rows' Upcoming / Past pill** (below; the pill is `vm.gigs[].status`, which
  `sectionVm` derives only when live, off `today`, the calendar's rule, JP-106),
  the **pricing section's chip row and Book pill** (below — the row filters the deck in layout 1,
  picks the single big plan in layout 2 and filters the stack in layout 3, where it also moves
  which row is featured),
  the **booking calendar's month arrows, its day picking, its foot pill (at layout 1 under Lime,
  Grunge, Editorial and Pop, the foot's line, JP-088) and — in layout 4 — its
  enquiry wizard and the summary column that follows it, *Package ›* included** (below),
  the **enquiry form's boxes, its event-type chips and its submit** (below),
  the **testimonials carousel's arrows** (below — layout 2 pages the same `cur` from a rail of
  initial tiles instead, layout 4 pages it from a pair of arrow discs in its head, and layout 3
  reads it **not at all**: it is a wall of every review, so there is nothing to page),
  the **footer's link columns and its Book pill** (below),
  **Backline's, Headliner's and Midcentury's footer guest list** (JP-190, JP-211, section 11 of `plans/midcentury/layout-1.md`, layout 1: a real email box and a Sign up / Subscribe
  `<a href="mailto:">` to the page's enquiry address, with no `<form>`; a picture on the canvas; `notes/footer.md`),
  **Paperback's footer guest list** (JP-227, layout 1: the same recipe in `PaperbackFooter`, which owns the box's state; `Subscribe` is an `<a href="mailto:">`,
  and the Book pill stands only where the list does not; its fields are `guestHeading`, `guestEmailLabel`, `guestPlaceholder` and `guestButton`),
  **Lime's media-player Book pill** (layout 1: `vm.mediaCta` on `vm.bookTo`, below),
  **the video's players** (every template): layout 2's stage and rows, and layout 4's picture and its two skip discs, which step
  through the same list, so a click mounts a YouTube embed, or links out to YouTube where the tab has no http(s) origin (`notes/video.md`,
  *YouTube links* and *Layout 4 plays the list*; its panel's title lookup is the builder's first network request, the events map's Photon town lookup its second),
  **the pinned bar** (`StuckBar`, `HeaderRoot`'s sentinel and `vm.stickTop`: sticky-nav ticket; the host that observes the sentinel and
  measures the bar is `PinnedNav` in `EncoreBuilder`, so `EncoreSection` still holds no effect; it is `PublishedPage`'s alone, never the canvas's),
  and the four sets of outbound links — the **media player's
  Soundcloud button**, the **gallery's YouTube / Instagram / TikTok rows**, the
  **events map's per-gig tickets link** and the **footer's web-address rows** (Backline's and Headliner's Social names among them, JP-189, JP-210)
  (`extLink()` in `EncoreSection`, `extUrl()` in
  `data.js`: they open in a new tab, and a schemeless address is given `https://`, or
  `<base href>` would resolve it against the builder; anything `urlProblem()` refuses — a scheme
  outside http / https / mailto / tel, whitespace inside, a schemeless host with no dot, `//host`
  — comes out `''`, which is each seam's existing no-link state, and a track's audio also refuses
  mailto / tel. Every address input in `EditPanel` is a `UrlInput`, which prints that reason under
  the box whenever it is not being typed in — derived from the stored value, so a remount shows
  a bad address at once (JP-049, retest)). Do **not** make `EncoreSection` interactive
  without gating on it: the editor canvas is a picture of a website, and a live filter chip there
  would both filter and select the section. `EncoreSection` therefore imports `useState` and
  `useRef` as well as `useId`; that is the whole of its React surface and it stays that way —
  there is **no effect anywhere in the file**, which is why `NavMenu`'s panel has no Escape key,
  no scroll lock and no focus trap. Each of those wants one — except the Escape key and the scroll
  lock, which the gallery's layout-3 viewer gets without one: it focuses itself off a callback
  ref and reads its own `onKeyDown`, and the same ref locks the page's overflow and returns a
  React 19 ref cleanup that restores it. `NavMenu` could take the same route.
- **Reordering** is drag-by-handle *or* arrows. `SectionList` owns the drag; `dragRef` is the
  source of truth and the `drag` state only mirrors it for rendering, so pointerup commits
  what it can see rather than what the last render observed. Rows are a uniform height, so
  the drop index is the pointer delta in row-heights, not a hit test.
- **Layout folding.** Every category offers exactly as many layout choices as it has distinct designs
  (user call, 2026-11-16, a QA ticket: four named layouts per section, Retro's header six). Bio, media,
  pricing and repertoire were the last to offer more (6 / 7 / 8 / 7 rows for four designs) and were cut to
  `n: 4`, joining the header and footer (always level; Paperback's footer has two designs since its layout 2's session 0, `FOOTER_DESIGNS` in `data.js`: *Guest list* and *Statement*, setup cards 2 and 3 giving the second, drawn by `PaperbackFooter2` since section 12, `notes/footer.md`; Lattice's has two since its layout 2's session 0, 2026-12-23, *Dotted disc* and *Thin circle*, the second drawn by `LatticeFooter2` since its section 12, 2026-12-28; Midcentury's has the same two since its layout 2's session 0, 2026-12-16, the second drawn by `MidcenturyFooter2` since its section 12, 2026-12-18; Headliner's has them since its layout 2's session 0, 2026-12-18, the second drawn by `HeadlinerFooter2` since its section 12, 2026-12-21; Backline's has them since its layout 2's session 0, 2026-12-22, the second drawn by `BacklineFooter2` since its section 12, the same day), `gallery` and `map` (the layout-4 pass),
  `testimonials` (2026-11-11), `video` (level with holes, below) and `calendar` since 2026-11-13: its
  layout 3 was removed (user call; every template, **Paperback's back since 2026-12-28**), so the picker offers layouts 1, 2 and 4
  (`layoutChoices`; Paperback's all four) and the layout-5 duplicate went with it (`n: 4`). **Every picker row is named**, in the
  picker and the sidebar / canvas / drawer summary alike (`LAYOUT_NAMES`, `layoutLabel()`, `headerLayout()` in
  `data.js`; the names alone, no "Bio layout 3"): the header's Full photo, Side by side, Framed photo, Stacked
  (+ Floating card, Wide stage on Retro); bio Statement / Feature card / ID card / Story; media Playlist /
  Card fan / Track list / Simple player; gallery Photo viewer / Feature photo / Photo grid / Spotlight;
  repertoire Song list / Song cards / Curated sets / A–Z index; map Map & gig list / Travel card / Live map /
  Gig ticker; pricing Package cards / Featured plan / Filter & compare / Service list; calendar Polaroid
  calendar / Date table / Calendar & enquiry (*Simple calendar* is layout 3, Paperback's alone);
  testimonials Single quote / Review carousel / Rating summary / Review grid; form Classic form / Price & form /
  Simple form / Step by step. Only `video` stays numbered. A stored `arch` past the rows (a draft from when
  the picker offered more) is shown as, and renders, `arch % designCount` (`pageLayout`), its content kept.
  **Design 2 stays in the code, unreachable but under Paperback**, like video's
  holes, so `in`, caps and ledgers keep their index: `designOf()` in `data.js` folds a stored `arch`
  2 onto layout 1 (the nearest month grid), and every reader of `arch % designCount` goes through it
  (`sectionVm`, `EditPanel`, `inlineDesign`, `identityCap`, `identityHint`, `pageRows`), so setup card 3
  gives the calendar layout 1 and a stored draft opens as layout 1. With no calendar on layout 3 the
  composed row never forms (but under Paperback), and the bio / media on layout 3 stand full-width at desktop
  (accepted).
  **The categories are the sections on Retro layout 1's Figma page** (`964:58575`), **plus `video`**:
  `tags` and `audio` were removed from the project, every layout, because that page draws none of
  them. `video` was removed with them and came back (`plans/video.md`, user calls 2026-10-27)
  because the frames draw it at **layouts 2 and 4 of the first five templates** (Lattice's, Midcentury's, Headliner's and Backline's layout-1 frames draw none), **and at Paperback's, Midcentury's, Headliner's, Backline's and Lattice's layout 2**, own trees (`PaperbackVideo2`, `MidcenturyVideo2`, `HeadlinerVideo2`, `BacklineVideo2`, `LatticeVideo2`), which that template's video at layouts 1 and 2 draws (`videoDesign` folds design 0 onto 1; Midcentury's stands on clay, Headliner's on maroon, Backline's on pale and Lattice's on near-black on any page; at layouts 3 and 4 it is the shared layout-4 tree in the template's tokens). It is the one
  **layout-bound** category: `NVAR.video = 4` with designs 0 and 2 empty (`videoDesign()` folds them onto
  1 and 3), the sidebar's `LayoutPicker` offers only layouts 2 and 4 (`layoutChoices`), and the setup
  modal's cards 2 and 4 insert it after the media player and cards 1 and 3 drop it (`pickHeader`,
  no `st.removed` write). It has no nav link (`CATS.video.noNav`). **The published page and Preview leave it out while no row has a YouTube link** (`videoPlayable`, JP-162, `PublishedPage` filters before it names any neighbour; the canvas never does). Both its layouts, on every template, play the
  artist's YouTube links when live (`notes/video.md`): layout 2 lists them beside a stage, layout 4 plays
  them one at a time under its skip discs; on the canvas each is a picture of its player. The 10 non-header, non-video
  categories are also the ones that stay *numbered*: only the header's layouts have names
  (`headerLayout()` in `data.js`), because it is the one a first-time user is asked to choose.
- **Accessibility is scoped to the chrome.** The rendered preview is a picture of a website,
  not a website. **One exception, live only** (keyboard-nav ticket, 2026-12-07): the header's hamburger and the open menu's X are
  buttons the keyboard reaches, named, the open menu's links take a visible ring, and Escape closes the menu (`notes/nav.md`, *Keyboard*). The canvas keeps no tab stop. **And the enquiry form's boxes and the repertoire search draw a focus
  ring when live** (2026-12-07; `notes/form.md`, `notes/repertoire.md`, *Focus ring*). **And the repertoire's layouts 1 and 2
  on every template (chips, search name, pager, result count) and every `Pager` work by keyboard** (2026-12-07; `notes/repertoire.md`, *Keyboard*).
  **And Midcentury's layout-1 pricing tabs** (user call, 2026-12-14; `notes/pricing.md`, *Midcentury · layout 1*), **and its form's event-type chips**
  (user call, 2026-12-14; `notes/form.md`, *Midcentury — layout 1*). **And Paperback's layout 2**: its gallery's disc, label and tiles, its plan
  pills, its calendar's open rows, its map's venue rows and its review tiles (2026-12-15 to 12-16, each section's own decision, not asked: the plan's *Open calls*; each section's notes, *Paperback · layout 2*;
  the sweep's keyboard walk, 78 tab stops at 1440, each ringed), and its layout 3's media (the play disc and the rows, 2026-12-28), calendar (the open days, the month arrows and the pill, 2026-12-29) repertoire (*View full set* and the arrow discs, the same day), gallery (its tiles, which open the viewer, the same day), pricing (the switch's tabs, the same day) and map (its tabs, venues, links and *See all gigs*, the same day) and form (its boxes, submit and *Write another*, the same day); the sweep's published keyboard walk, 66 tab stops at 1440 and 1920, 59 at 768 and 52 at 390, each ringed (the bar's links, Book now, *Listen*, *Say hi*, the calendar's pill, the *Enquire* pills, the map's links and the footer's take the browser's default ring). **And Midcentury's layout 2**: its `Menu` box, its video player and rows, its gallery's label and tiles, its plan
  pills, its calendar's tabs, rows and arrows, its map's venue rows, zoom discs and links, its form's submit, its review tiles and its footer's links (2026-12-17 to 12-18, each
  section's own decision unless its *For the user* list says asked: the plan's *Open calls*; the sweep's published keyboard walk, 65 tab stops at 1440, 70 with a playable video,
  57 at 768 and 47 at 390, each ringed; the bar's links and Book now, the hero's pill and pricing's take the browser's default ring). Its media fan and list take no keyboard.
  **And Headliner's layout 2**: its `Menu` box, its video player and rows, its repertoire's chips and pager, its gallery's label and tiles, its plan pills, its calendar's
  tabs, rows and arrows, its map's venue rows and zoom discs, its form's submit, its review tiles and its footer's links (2026-12-18 to 12-21, each section's own decision
  unless its *For the user* list says asked: the plan's *Open calls*; the sweep's published keyboard walk, 65 tab stops at 1440 and 1920, 70 with a playable video, 57 at 768
  (62) and 47 at 390 (51), each ringed; the bar's links, Book now and the hero's *Enquire about a date* take the browser's default ring). Its media fan and list take no keyboard.
  **And Backline's layout 2**: its video player and rows, its repertoire's chips and pager, its gallery's play, label, tiles and viewer, its pricing's package names, its calendar's tabs, strips and arrows, its map's venue rows, tickets, pills, pager, zoom discs and Expand view, its form's boxes, submit and *Write another*, its review tiles and *Book now*, and its footer's links and *Book now* (sections 4 to 12, 2026-12-22;
  the sweep's published keyboard walk, 65 tab stops at 1440 and 1920, 70 with a playable video, 57 at 768 (62) and 47 at 390 (51), each ringed; the bar's links, Book now and the hero's
  *Enquire about a date* take the browser's default ring). Its media fan and list take no keyboard.
  **And Lattice's layout 2**: its video's player, `Follow`, `View all` and rows (section 4, 2026-12-23), its repertoire's chips, search and pager (section 5, the same day), its gallery's play, label, tiles and viewer (section 6, 2026-12-24), its pricing's package names and plan button (section 7, the same day), its calendar's tabs, strips and arrows (section 8, the same day), its map's venue rows, tickets, pills, pager, zoom squares and Expand view (section 9, the same day), its form's boxes, submit and *Write another* (section 10, the same day), its review tiles and *Book now* (section 11, the same day), and its footer's links and *Book now* (section 12, 2026-12-28);
  the sweep's published keyboard walk, 65 tab stops at 1440 and 1920, 70 with a playable video, 57 at 768 (62) and 47 at 390 (51), each ringed; the bar's links, Book now and the hero's
  *Enquire about a date* take the browser's default ring. Its media fan and list take no keyboard.

## Per-section notes — read before touching the section

The per-section decisions live in `notes/`, one file per section, and load only when read.
**Before changing a section's rendering, its `vm` keys, its fields or its live behaviour, read its
file.** A design pass under `plans/` reads `notes/templates.md` and the notes of every section it
touches. **Record new section-level decisions in the section's `notes/` file, not here**: this
file is loaded into every session and holds only what is cross-cutting.

| Notes file | Covers |
|---|---|
| [`notes/bio.md`](./notes/bio.md) | The bio: the layout-1 reference line, the character caps and their word-bound heading |
| [`notes/media.md`](./notes/media.md) | The media player: `<audio>`, `cur`, the layout-2 fan, layout 4's sleeve and grid |
| [`notes/video.md`](./notes/video.md) | The video section: layout-bound to layouts 2 and 4, the setup modal's insert / drop, no nav link, the artist's playable YouTube list at both layouts (layout 4 one at a time, stepped by skip discs) |
| [`notes/repertoire.md`](./notes/repertoire.md) | The repertoire: the character caps, the tag as a set's key, the shared set line |
| [`notes/gallery.md`](./notes/gallery.md) | The gallery: `pick`, the strip and its mobile window, social rows, the layout-3 viewer |
| [`notes/map.md`](./notes/map.md) | The events map: pager, pin/row pairing, city chips, zoom, the ticker, the stat wall |
| [`notes/nav.md`](./notes/nav.md) | The header's nav: anchors, `navHref()`, nav labels, Minimal (the fit rules in it were retired by the header-nav ticket) |
| [`notes/pricing.md`](./notes/pricing.md) | Pricing: chip filter, `tierHero` / `tierRow`, Featured, the Book pills |
| [`notes/calendar.md`](./notes/calendar.md) | The booking calendar: `open` / `booked` / `today`, slots, the layout-4 wizard and its mailto |
| [`notes/form.md`](./notes/form.md) | The enquiry form: the mailto submit, `formRows`, errors, every layout's card and seeds |
| [`notes/testimonials.md`](./notes/testimonials.md) | Testimonials: `cur`, the tile rail, the bento wall, the paging wall |
| [`notes/footer.md`](./notes/footer.md) | The footer: `LinksField`, the two derived columns, the Book pill |
| [`notes/list-editors.md`](./notes/list-editors.md) | The thirteen repeaters (the bio's `kinds`, Paperback's, Midcentury's and Headliner's layout 2, reuses `StepsField`), `BookedField`, `SetsField`, `blankRow`, the seed resolvers |
| [`notes/photography.md`](./notes/photography.md) | Seeded photography: `SEEDS`, `null` vs absent, the two-slot categories, `FOCUS` (a seed's own crop) |
| [`notes/templates.md`](./notes/templates.md) | Retro, Lime, Grunge, Editorial, Pop, Lattice, Paperback, Headliner, Backline and Midcentury: the `s.lime` / `s.limeTree` / `s.pop` / `s.lattice` / `s.paperback` / `s.headliner` / `s.backline` / `s.midcentury` blocks, faces, decoration, header families |

## Load-bearing rules from the notes

Copied from the notes files so they are never missed. Each is explained where it came from.

- **Media:** the audio source is assigned **imperatively** (`a.src = url; a.play()`), never as a
  `src` prop. Do not mark the playing card by raising it out of the stack. Do not centre the
  layout-2 fan's seats on `at`. (`notes/media.md`)
- **Nav:** on the canvas the links carry **no href at all** (not `#`, which would jump the builder
  to its own top); `navHref()` is the whole of that gate. (`notes/nav.md`)
- **Form:** the submit is an **`<a href="mailto:">`, never a `<form>`**. There is no `<form>`
  element in the section and there must never be one: submitting it posts to `<base href>` and
  the published tab reloads into the builder. The chip starts at **0**; do not "fix" it to -1.
  (`notes/form.md`)
- **Calendar:** all the date maths lives in `data.js` and `sectionVm`, never in `EncoreSection`,
  and every sum goes through `Date.UTC`. (`notes/calendar.md`)
- **Photography:** **Remove** writes `null`, not `undefined`: an absent key selects the seeded
  photo, so it would come straight back. (`notes/photography.md`)
- **Repeaters:** each seed resolver in `EditPanel` has to resolve exactly what `sectionVm`
  resolves. The heading's fallbacks live in `sectionVm` **and** in `EditPanel`'s chain: change
  one, change both. (`notes/list-editors.md`)
- **Editorial's face:** Gloock is one Google Fonts entry, `family=Gloock`, never a second, and
  it has one weight: an Editorial site sets 400, never Bold, or Blink synthesises one.
  (`notes/templates.md`)
