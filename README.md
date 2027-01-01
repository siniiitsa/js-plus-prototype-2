# Encore Builder

A single-page, client-only prototype of a website builder for musicians and DJs, built to
[`SPEC.md`](./SPEC.md).

Pick one of nine visual **templates** from a spotlight-and-filmstrip picker and land straight in
the editor on a filled-in example page — a stack of **sections** you add, remove, reorder, swap
layouts on, recolour and rewrite — while seeing a live, fully re-skinned preview. The first thing
the editor asks for is a **header layout**, in a setup modal over the finished page; see
*Choosing a header* below.

It is a demo: nothing persists and nothing is sent to a server. **Publish** opens the finished
page in a second browser tab, with the builder chrome gone — see *Publishing* below.
All content is demo content for a fictional DJ, "Kai Mercer".

## Running it

The double-clickable build is committed at the repo root — open **`index.html`** directly from
`file://`, no server needed. Everything except the Google Fonts stylesheet is inlined.

To work on it:

```bash
cd source
npm install
npm run dev              # dev server with HMR
npm run build            # → source/dist/
npm run build:standalone # → source/dist-standalone/index.html
```

After a standalone build, copy the result to the repo root to refresh the double-clickable app:

```bash
cp dist-standalone/index.html ../index.html
cp public/published.html ../published.html   # Publish → Open needs it beside index.html
```

## Layout

```
index.html                   ← generated single-file build, committed at root
README.md
SPEC.md
source/
  index.html                 ← Vite dev entry (+ Google Fonts)
  vite.config.js
  vite.standalone.config.js  ← vite-plugin-singlefile target
  jsconfig.json              ← @/* alias, required by the shadcn CLI
  components.json            ← shadcn config
  src/
    main.jsx
    App.jsx
    index.css                ← Tailwind v4 entry + design tokens (§3)
    lib/utils.js
    components/ui/           ← shadcn components
    builder/
      data.js                ← all static data + colour helpers (§4)
      EncoreSection.jsx      ← presentational renderer for every section type (§10)
      EncoreBuilder.jsx      ← all state, all chrome, all interaction (§5–§9)
      photos.js              ← the only importer of photos/ (seeded photography, per template)
      paperbackArt.jsx       ← Paperback's doodle art: pure SVG, read by EncoreSection
      headlinerArt.jsx       ← Headliner's line art (wave field, rings, arrows, eye): pure SVG, read by EncoreSection
      backlineArt.jsx        ← Backline's torn seams, grain, tape, stamps, barcodes and hand marks: pure SVG, read by EncoreSection
      midcenturyArt.jsx      ← Midcentury's flat shapes (quarter-circles, arches, domes, dots, diamonds, target rings, stripe, mark): pure SVG, read by EncoreSection
```

## Two styling systems, deliberately

This is the one architectural rule worth knowing before editing anything (§12.9):

- **The builder chrome** (top bar, sidebar, edit panel, dropdowns, drawers, toast) uses **Tailwind
  utilities and shadcn/ui** on the design tokens in `src/index.css`.
- **`EncoreSection.jsx`** uses **neither** — every value is an inline `style={{}}`. Sections are
  painted with arbitrary hex values taken at runtime from the active theme's palette (under
  Editorial, the colour scheme its frame stands that section on, at that width), plus six
  derived `rgba()` values, and a static utility class cannot express `background: s.bg` where
  `s.bg` is `#7A58A7` picked at runtime. Its only library import is `lucide-react`, whose icons
  inherit `currentColor` and so stay theme-driven; from React it takes `useId`, `useState` — for
  the things that have live controls: Repertoire, the header's burger menu, the media player, the
  gallery, the events map, the pricing cards, the booking calendar and the enquiry form — and
  `useRef`, for the media player's one
  `<audio>` element, which is commanded rather than described. There is no effect anywhere in the file, and nothing else is imported but five leaf modules: `RealMap.jsx` (the events map's MapLibre), `paperbackArt.jsx` (Paperback's SVG art: pure functions, no hook), `headlinerArt.jsx` (Headliner's, the same), `backlineArt.jsx` (Backline's, the same) and `midcenturyArt.jsx` (Midcentury's, the same).

Do not try to unify them. Only three hand-written CSS classes cross the boundary —
`.hv-indent`, `.hv-acbord`, `.hv-acfill` — because each reads the `--ac` / `--acFg` custom
properties set per section at runtime. One more rule reads a custom property the same way:
`input::placeholder` is `opacity: var(--ph, .45)`, and a box whose frame states its placeholder's
strength sets `--ph` inline: the enquiry form's label-in-box inputs `1` (JP-093), Pop's
layout-1 form `0.8` (JP-119), and Pop's layout-1 repertoire search `0.8` (JP-119's retest, a
user call over the frame's 50%), and Paperback's layout-1 form `0.565` (the frame's ink at that tint). Headliner's layout-1 repertoire search and form leave theirs at the global .45 (the frame's `#757575` is about .59 of the ink on the cream; whether to join is the user's call), and Backline's and Midcentury's do the same (user calls for Midcentury, 2026-12-13 and 12-14).

Every section is projected through `sectionVm()` into a flat, fully-resolved view-model before
rendering, so `EncoreSection` does zero colour maths. The enquiry form and the calendar's
layout-4 wizard are the exceptions to "fully-resolved": `vm.formMailto`, `vm.formCheck`,
`vm.calWizard.dateOf`, `vm.calMailto` and `vm.calCheck` are closures rather than values, because their inputs are the visitor's
keystrokes and `sectionVm` never sees those. Every address, label
and case decision is still bound in `sectionVm`, so the renderer composes nothing.

## Deviations from SPEC.md

Six, all deliberate:

1. **No reference images; the Figma file replaced them.** `docs/feedback-reference/` is not
   present in this repo. The Figma file
   (`figma.com/design/uFoUbPaBrDicjyuSBEbtGT`) arrived instead and a fidelity pass has now been
   done against it for **layout 1 of all eleven sections it covers** — header, bio, media player,
   gallery, repertoire, events map, pricing, booking calendar, enquiry form, testimonials and
   footer — across its desktop (1440), tablet (768) and mobile (390) frames. Every other layout
   variant is untouched and still prose-derived. Two knock-on notes: the Figma display face is
   *Soulway*, which is commercial and cannot ship, so Retro sets its display type in **Fraunces**
   at `wght 900 / SOFT 100 / WONK 1 / opsz 144` — the nearest free match for Soulway's soft 70s
   slab, and much closer than the Alfa Slab One it replaced (its Anton and Inter faces are used
   as drawn). The media player's track artwork is the frame's own five album covers, which are
   real records: shipping them in the demo was a user call (2026-09-17), and they would have to be
   replaced before anything public. Everything else — the photography, the
   paper-grain texture and the Manchester map tile — now ships as committed assets; see
   *Seeded photography* below.
2. **React 19 / Vite 8** instead of §2.2's React 18.3 / Vite 6 pins, at the repo owner's
   request. All other dependencies are as specified. The React Compiler and ESLint from the
   original scaffold were dropped — §2.3's `vite.config.js` is normative and declares exactly
   `react()` + `tailwindcss()`.
3. **Radix packages.** §2.2 expects the shadcn CLI to add individual `@radix-ui/react-*`
   packages; the current CLI installs the unified `radix-ui` package instead. Same primitives.
4. **No stage 2.** §6's full-screen header-layout picker has been replaced by an in-editor
   setup modal. See *Choosing a header* below for what and why.
5. **Publish opens the page, rather than only toasting.** SPEC.md has no publish flow beyond
   §8.1's button, and §12.1 rules out persistence. The button now opens the finished page in a
   second tab — see *Publishing* below. Nothing is persisted or sent anywhere, so §12.1 stands;
   the tab is simply a second React root in the same session.
6. **Toast positioning.** §3.5 maps the toast to shadcn's `sonner`, and §9.2 also specifies a
   hand-positioned `toastUp` entry animation. Sonner owns the positioning and the mount
   transition (bottom-centre, 28px desktop / `calc(72px + env(safe-area-inset-bottom))` mobile,
   passed as both `offset` and `mobileOffset` because sonner reads the latter below 600px),
   which produces the same slide-up; the pill itself is styled to §9.2's exact values. The
   `toastUp` keyframe is still defined in `index.css` per §3.2. Two additions: while a mobile
   drawer is open the toast drops from the **top** instead, since the drawer covers the bottom
   nav and its own foot would sit under the pill; and the delete toast carries an **Undo**
   button and lives 6 s instead of 2.4 (see *Scope boundaries*).

## Choosing a header

SPEC.md's stage 2 was a full-screen *Choose a header* page between the template picker and the
editor. It tested badly: it asks for a decision about a part of a page the user has not seen yet,
and "Header layout 4" names nothing. It has been removed. Picking a template now builds the page
and opens the editor on it directly, with the whole page on layout 1, and the header choice is
asked for **inside** the editor — where it moves all of it, not just the masthead.

`st.stage` is `'template' | 'editor'`. The template picker is the app's first screen; picking one
opens the editor with `st.onboard` armed, and the **setup modal** goes up over the finished page:
a `Dialog` carrying a 3-up grid of the template's header layouts, one sentence saying what a
header is, and *Decide later* / *Use this header*. It is a gate, so both exits are real ones —
either clears `st.onboard` and the editor is then just the editor.

Four things about it are load-bearing:

- **One component.** `HeaderChoices` renders the grid — the first `setupHeaderCount()` layouts
  (at most four) of the ones the header's edit panel offers in its `LayoutPicker` dropdown, under
  the same names. Only layouts 1–4 are a whole Figma page, so Retro's *Overlay card* and *Stage
  wide* are left out of the modal and reached from the sidebar alone. Its frame is the *median*
  of the measured layout heights, so the tallest layouts neither crop nor strand the rest.
- **Click to try, at full size.** Hovering a card lights the card and nothing else; clicking one
  sets the real page behind the modal, which stays open. A click is a try rather than a
  verdict — the layout can be swapped as often as the user likes, and *Use this header* is what
  ends it. There is deliberately no hover preview: the page behind changed under the cursor
  faster than it could be read, and a layout that reverted on mouse-out read as a bug.
- **The whole page follows, not only the header.** The layout indices are aligned across
  categories by construction: layouts 1, 2, 3 and 4 of every section are one Figma page each, so
  *Feature spread* stands over the bio's split card and the testimonials' editorial feature,
  *Inset Hero* over the bento wall, and *Stacked* over the bio's portrait-with-overlays and the
  testimonials' video story wall. A card therefore writes `arch` to every section, folded by
  `pageLayout()` into that category's own design count. The one section a card also adds or
  drops is the video: the frames draw it at layouts 2 and 4 only, so cards 2 and 4 stand it
  straight after the media player and cards 1 and 3 leave it out (`plans/video.md`). The cards are named rather than
  numbered because the header is the one category whose layouts carry names (§4.4b). This is the setup modal only. The
  ordinary `LayoutPicker` in the sidebar still moves one section, so nothing the user has tuned
  by hand is ever overwritten; the modal can write the whole page because it is a one-shot gate
  over a page that has just been built and not yet touched.
- **Names, not numbers.** `headerLayout()` in `data.js` promotes the names the compositions
  already carried in `EncoreSection`'s §10.2 comments — Hero, Feature spread, Inset Hero, Stacked,
  Overlay card, Stage wide (Lime's, Grunge's, Editorial's, Pop's, Lattice's, Paperback's, Headliner's, Backline's and Midcentury's family is the first four)
  — into every label,
  including the ordinary `LayoutPicker` dropdown. Every other category stays numbered: its
  layouts are variations of one idea, and the number is honest about the folding.

The `startTheme` prop skips the template picker, and skips the onboarding with it.

## Seeded photography

All ten templates open with their Figma mock photography already in place.
The assets live in `src/builder/photos/` and are wired up by `src/builder/photos.js`, which is
the only module that imports them.

- **Every template.** `defaultImage()` / `defaultImages()` / `defaultTrackArt()` resolve
  through `SEEDS` in `photos.js`, one row per theme (a theme with none would return `undefined`
  and render the initials placeholder). Lime's row
  is a different shoot for the artist's own pictures (the hero, its portrait card, the bio and
  its layout-3 landscape shot, the calendar, the form avatar, the form's layout-2 stage photograph and the gallery spotlight) and
  Retro's files for the rest; Grunge's row is a third shoot, black-and-white in the assets themselves (nothing desaturates an upload); Editorial's is a fourth, in colour (`editorial-*.jpg`), whose gallery strip is the five pictures of its shoot and two crops of its hero, since its frame's strip repeats one thumbnail and borrows Retro's; and Pop's is a fifth, in colour (`pop-*.jpg`), whose strip seeds seven different pictures of its shoot where its frame borrows four of Retro's; Lattice's is a sixth, in colour (`lattice-*.jpg`), and only four photographs — the hero, the portrait, the bio's and a fourth — each a 1536-wide JPEG used as the frame's own file, since every thumbnail, track cover and avatar of its frames is one of them re-cropped (its dotted disc, map card and calendar torus are art, lossless WebPs used as masks and backgrounds, not photography); Paperback's is a seventh, in colour (`paperback-*.jpg`), eleven JPEGs (1152 wide, the avatar 512) — the hero, the avatar, the bio's portrait, seven shots (the gallery's strip, with shots 1–5 the media's covers, 3 the form's picture and 4 the footer's) and the gallery viewer's own picture (its doodles are SVG art in `paperbackArt.jsx`, not photography); Headliner's is an eighth, in colour (`headliner-*.jpg`), eleven JPEGs (470,005 bytes raw: the hero at 1440 wide, the avatar, the bio's portrait, the player's cover, which is track two's art, shots 1 and 3–7, with shots 1 and 3–5 the other four tracks' covers, and the gallery viewer's own picture, which stands second in the gallery strip among the six shots); its footer draws no photograph, and its line art is SVG in `headlinerArt.jsx`; Backline's is a ninth (`backline-*.jpg`), sixteen JPEGs (541,247 bytes raw: the hero in the frame's sepia, under an olive wash that is markup, the bio's portrait, the player's cover, which is track one's art, four more track covers, six gallery shots and the gallery viewer's own picture, which stands in the strip's second slot, the form's avatar and the header's avatar, which layout 1 does not draw), beside one 27.6 KB grain tile (`backline-grain.webp`, art); its footer draws no photograph. Midcentury's is a tenth (`midcentury-*.jpg`), fourteen JPEGs (468,053 bytes raw: one man with an acoustic guitar; the hero, the bio's portrait, the header's avatar, the player's cover, which is track two's art, two more track covers, six gallery shots, the gallery viewer's own picture, which stands in the strip's second slot, and the form's avatar), each the frame's fill with its transparent margin cropped; its footer draws no photograph. The photography is Retro's art direction, not the user's content, so switching template
  drops it — with one exception: the media player's track art is materialised into `c.tracks` the
  moment the artist edits the list (it has to be, or renaming track one would delete five
  photographs), so from then on it is theirs and survives a template switch.
- **Imports, never fetches.** §8.6 forbids a network request in the render path.
  `vite-plugin-singlefile` forces `assetsInlineLimit = () => true`, so all 142 files are
  base64-inlined and the committed `index.html` still opens from `file://`. It is ~19.8 MB (19,831,160 bytes after Paperback's layout-3 pass of 2026-12-31, 108,155 on the 19,723,005 Lattice's layout-2 pass left: code alone, no new photograph; 19,723,005 bytes after Lattice's layout-2 pass of 2026-12-28, 123,641 on the 19,599,364 JP-302's fix left: code alone, no new photograph; 19,598,961 bytes after Backline's layout-2 pass of 2026-12-23, 771,113 on the 18,827,848 Headliner's layout-2 pass left: nine `backline2-*` JPEGs, 450 KB raw, inlined, and the rest code; 18,827,848 bytes after Headliner's layout-2 pass of 2026-12-21, 822,090 on the 18,005,758 Midcentury's layout-2 pass left: six `headliner2-*` JPEGs, 525 KB raw, inlined, and the rest code; 18,005,758 bytes after Midcentury's layout-2 pass of 2026-12-18, 752,745 on the 17,253,013 Paperback's layout-2 pass left: five `midcentury2-*` JPEGs, 473 KB raw, inlined, and the rest code; 17,103,889 bytes after Midcentury's layout-1 pass of 2026-12-14, 0.72 MB on the 16,384,722 before it: fourteen `midcentury-*` JPEGs, 468 KB raw, inlined, and the rest code and the art; 16,353,802 bytes after Paperback's QA round 2 of 2026-12-04; 16,315,218 after Lattice's QA fixes of 2026-12-03; 16,285,160 after Headliner's of 2026-12-01, `CLAUDE.md` keeps the history; 16,244,684 after JP-173; Backline's pass grew it by 0.94 MB from 15.31: sixteen `backline-*` JPEGs, 541 KB raw, the 28 KB grain tile and the 24 KB typewriter face, all inlined, and the rest code and the art; the Headliner pass before it grew it by 0.72 MB from 14.59: twelve `headliner-*` files (eleven since its QA fixes), 485 KB raw and about 0.65 MB inlined, and the rest code and the art; the Paperback pass before it grew it by 1.56 MB from 13.03: eleven `paperback-*` files, 960 KB raw and about 1.28 MB inlined, and the rest code and the art; the Lattice pass before it grew it by 1.10 MB from 11.93).
  (The plain `npm run build` path has no such override and would emit them to `dist/assets/`
  instead; only the standalone build feeds the committed demo.)
- **`null` is the explicit-clear sentinel.** A fresh section carries no `image` key at all, and
  that absence is what selects the seeded photo — so **Remove** writes `null` rather than
  deleting the key, which would silently restore it. Absent → the mock photo, `null` → the
  initials placeholder, a string → an upload. `images` needs no sentinel: an emptied array is
  already distinguishable from an absent one.
- **Three shapes, not two.** A section's single `image`, a section's ordered `images`, and — since
  the media player — a photograph belonging to one *row of a list*. Its track artwork travels in
  `c.tracks[i].image` rather than in a section-level array, so the picture moves with the track
  instead of slot 3 silently meaning track 3; `defaultTrackArt()` seeds the untouched list and a
  sixth track the artist adds simply has none. `Photo` distinguishes `src` left off (fall back to
  the section's own photo) from `src={null}` (this slot has no picture), which is what stops an
  art-less track row inheriting one. The media player is also the one section with **no photo of
  its own**: the player shows the artwork of the track it is on, so the sleeve is track one's
  until a visitor picks another.
- The layout picker, the template spotlight and the header setup modal all resolve through the
  same `sectionVm()`, so each shows the photography without any extra wiring.

## Character limits

Every text field, list item and repeater column has a character cap per template and per layout,
because long copy would otherwise wrap a pill the frame draws on one line, run out of a fixed
card or overlap a neighbour (`plans/char-limits.md`, user calls of 2026-10-13). Each number was
measured, not guessed: the Figma census (`plans/char-limits/census/`) says how many lines the
frame draws a seat in, and `source/scripts/limits.mjs` renders realistic prose into the preview
harness at all three widths until a seat breaks that look. The caps sit on `FIELDS` as `chars`
(with `in`'s shape: a number, an array by design, or an object by template), with `list` and
`count` on a list field and `cols` on a repeater. The header's name, kicker, town and tags, as
the other sections print them, are `IDENTITY_CHARS`. The panel stops typing at the cap
(`maxLength`, or a guard for a list) and shows `n / cap` from 80%. A layout or template switch
never deletes copy: `sectionVm` clamps what it renders at its head (`clampContent`,
`clampIdentity`, at a word, ending in `…`), `c` keeps the full text, and the counter turns red,
*shortened on the page*, until a layout that fits it comes back. Seeds are absent keys, so they
are never clamped, and `limits.mjs --seeds` proves each one fits its cap.

## Publishing

**Publish** shows a success dialog naming the site, and **Open** puts the page in a new browser
tab with none of the builder around it. There is no backend and there never will be, so
"published" means a second tab rather than a URL — but it is a *live React root*, not a snapshot
of the canvas DOM.

Preview (the top bar's eye button) renders the same `PublishedPage` in an overlay over the editor
instead of a tab; see CLAUDE.md, `st.preview`.

That distinction is the whole design, and it buys two things:

- **The published page is responsive.** `EncoreSection` carries no media queries — its
  breakpoints are the `narrow` / `mob` booleans and the fixed px of `SIZES`, resolved into the
  view-model. Serialised HTML would be frozen at whatever width the editor happened to show.
  `PublishedPage` picks its own `Z` from its own window's width, at 390 / 768 / 1180+.
- **…and it holds its measure.** At desktop the canvas is the 1440 frame at 0.82, so between
  1180 and 1440 `PublishedPage` first zooms the whole page back up (`zoom: min(width, 1440) /
  1180` on a wrapper, laid out at `width / k`), and a 1440 window is the frame at 1:1. Past
  that, the design does not get wider: `PublishedPage` puts the surplus into `padX`, so the content column stays the width the
  type ramp was tuned for and the window keeps the rest. It does that through the gutter rather
  than with a centred wrapper because `padX` is also what `bleedTo()` and `TornEdge` offset
  against — so each section's background, its torn edges and its checker ribbons still run to both
  window edges, and the page reads as full-bleed bands with the content centred in them. The Retro
  hero is the one composition outside that padding, so it applies the gutter itself and clamps its
  height to `heroH`; a `width: 100%` there is load-bearing, because an `aspect-ratio` box with a
  biting `max-height` otherwise shrinks its own width to keep the ratio.
- **It is interactive, where a control has been made real.** `sectionVm` carries a **`live`**
  flag, true only in the published tab, as the seam a control branches on: the same component
  renders the editor canvas, and that is deliberately a picture of a website, so anything
  interactive has to be off there. **Ten sections read it**, plus the four sets of outbound
  links below.

  **Repertoire.** Its search box filters on title and artist, its filter chips filter on the tags
  the artist typed, and its pager is derived from the result — all three inert on the canvas,
  which still draws the picture the Figma frames show. What unblocked it was putting the songs in
  the content model (`FIELDS.repertoire.songs`). Layout 3 groups the songs into one set card per
  tag, and since JP-066 each card's line is the set's own mood and running time, which a
  structured field that is not a list keeps per tag (`SetsField`, `c.sets`, the twelfth
  structured editor after `BookedField`), while each row prints the song's `length`, a column no
  other layout reads.

  **The header's navigation.** Every section is given a DOM id — its category, which is unique per
  page — so the nav links, *Book Now* and *Listen* all scroll to the section they name, and the
  *Minimal* triple resolves Music / Gigs / About to the nearest section the page actually carries.
  A label with no such section stays on the canvas, is named in a hint above the Navigation links select,
  and is left out of the published nav, the footer's rule.
  **At desktop (1180 and up) layouts 1–4 of all ten templates draw the Figma bar** (sticky-nav ticket, 2026-12-08 / 09,
  `plans/sticky-nav.md`, reversing the header-nav ticket's burger-only bar): layouts 1 and 4 the mark, the name, every section link
  and Book Now; layouts 2 and 3 a Music / Gigs / About capsule, the name centred, Listen and Book Now. The burger takes over where
  the links do not fit. **At tablet and phone the bar is the hamburger and Book Now**, and the hamburger opens a menu in flow
  above the hero (the photograph is pushed down, never covered). Backline's, Headliner's, Lattice's, Paperback's and Midcentury's layout 1 put
  the hamburger on the right. Retro's layouts 5 and 6 still collapse their links to a hamburger below the desktop frame, which
  opens a full-screen menu.
  **On the published tab and in Preview the bar is also pinned** while scrolling, at every width (`StuckBar`, hosted by
  `PinnedNav`): it appears once the hero's bar has left the screen, and where it has a burger its drop-down covers the page under it.
  A link, Book Now or the repertoire's letter jump lands under the bar (`scroll-padding-top`), and the A–Z rail and the form's card
  stick below it (`vm.stickTop`). The editor canvas never pins it. `notes/nav.md`, *The desktop bar and the pinned bar*.
  The panels are deliberately thin — no Escape key, no scroll lock, no focus trap — because each of
  those wants an effect, and `EncoreSection` has no effects.

  **The media player, which plays.** The section owns one `<audio>` element, rendered only when
  `live`. A click anywhere on a track card loads that track and starts it; the transport under the
  sleeve is a real play/pause, previous and next, wrapping at both ends; the now-playing title,
  sleeve, clock and progress bar are the element's own state, and `ended` moves to the next track.
  Each row carries its own address (`FIELDS.media.tracks` grew an `audio` field beside `image`),
  normalised through `extUrl()` like the Soundcloud button below, and the five seeded demo tracks
  carry `TRACK_AUDIO` — remote files, so the double-clickable build is audible only online. Two
  details are load-bearing: the source is assigned to the element imperatively, never rendered as
  a `src` prop, because a re-render four times a second must not reload the file under the
  playhead and Safari will not autoplay a freshly mounted element; and `playing` mirrors the
  element's own `play`/`pause` events rather than the click handlers, so a browser that refuses
  the first `play()` cannot leave the button lying. The card names and shows the track the player
  is on — track one until a visitor picks another — so `FIELDS.media` no longer offers a
  now-playing track or sleeve of its own: a separately editable copy of what the card shows could
  only contradict the list it sits beside, and the section is now the one with no photo slot at
  all. Nothing is *marked* as playing, and the clock stays at 00:00, until the first pick; the
  canvas keeps `NOW_PLAYING`'s decorative clock, because the Figma frame draws a player caught
  mid-song — unless the list is empty, where the card says "No tracks yet." and the clock reads
  00:00 on both surfaces.

  **The gallery, which browses.** The seven-tile strip is a real filmstrip on the published page:
  every thumbnail is clickable, the rail's two arrows step through the slots and wrap at both
  ends, and "Back to beginning" rewinds. The tile counter and the large viewer follow. State is a
  single `pick`, starting at `-1` — nothing chosen — so both sides open on `galActive()` and the
  published tab's first paint is the canvas's picture by construction. Every slot is navigable,
  not just the filled ones, so the count never shifts under the visitor as photos are added or
  removed. Retro's, Lime's and Grunge's mobile frames draw four of the seven tiles; rather than
  stranding photos 5–7 where no phone can reach them, that window of four slides once the visitor
  walks past the fourth — and it is anchored at 0 for the first four, so the canvas's mobile
  picture is unchanged. Editorial's mobile frame draws all seven, smaller, so there is no window.

  **The gallery's three social rows, and the media player's Soundcloud button.** The page's
  *outbound* links. `FIELDS.gallery` grew `youtube`, `instagram` and `tiktok` beside
  `FIELDS.media`'s `soundcloud`; `GALLERY_SOURCES` names the key each row reads, so the first
  row — the page's own strip, which the arrows already drive — has none. `extUrl()` normalises
  each to an absolute URL, since a schemeless one would resolve against `<base href>`, i.e. the
  builder, and `extLink()` turns the row or the pill into an `<a>` with `target="_blank"`, since
  the delegated listener below swallows fragments and nothing else. An address that is not one
  — "not a url", `javascript:`, `//cdn.x`, a bare `localhost` — normalises to `''`, the same as an
  empty field, and the editor says why under the input once the artist leaves it
  (`urlProblem()`, shared with every other address field: a track's audio, a gig's tickets link,
  a footer link's url). An empty field leaves the
  Soundcloud pill the picture it always was (under Lime and Grunge, whose layout-1 frames draw Book
  Now in that seat, the seat is the `cta` Book pill and the Soundcloud pill is drawn only when
  filled; Editorial's frame draws Soundcloud there, as Retro's does)
  — but an empty *gallery* row is not published at all.
  A tile that promises a destination it cannot go to is worse than no tile, and unlike the pill,
  which sits alone, these sit in a row that reads as a list of where to follow the artist. The
  canvas still draws all four: it is the reference design, the three fields start empty, and an
  untouched page would otherwise open on a single tile with no hint that the rest are a field away.
  One layout consequence: the mobile source row is **one line that scrolls sideways** on the
  published page, as the frames run it off the right edge. Four content-sized tiles come to
  380–432px against the 390 page's 370 column, and the one off the edge is TikTok, which now carries
  an address, so the visitor can swipe to it. The canvas clips the row, since a scrollable region
  there would be interaction. It used to wrap onto a second line instead, until JP-087 reversed
  that (`plans/editorial/qa-fixes.md`).

  **The events map, which pages and pairs.** Its gig list became the artist's
  (`FIELDS.map.gigs`, a `GigsField` repeater of `{ venue, city, time, month, day, year, link }`; the year only derives layout 3's weekday and, on the published page, its rows' Upcoming / Past pill), and a
  list the artist owns cannot keep a pager that hardcodes twenty pages over five rows. So the
  pager is derived the way the repertoire's is, `PAGES` is deleted, and — again like the
  repertoire's — it is not drawn at one page: the five seeded gigs are one page, so the reference
  picture simply no longer shows a pager. Five to a page is `PINS.length`, not a literal: one page
  of gigs is one set of distinct pin positions, so the map redraws with the pager and never lights
  the same dot twice. Each gig carries the pin it lights, paired by index in `sectionVm`, and
  clicking either side lights both — a click, never a hover, because a phone has none and a
  `mouseleave` reset would fight the pin. `sel` starts at `-1` and indexes the whole list, so
  paging away from a lit gig and back finds it lit. A gig with a tickets link is an `<a
  target="_blank">`, so the one click both opens the tab and lights the pin; a gig without one
  stays the picture it was, the Soundcloud rule rather than the gallery's — a gig is a show, not
  a tile promising somewhere to go. `Pager`'s buttons also stopped showing a pointer when they
  carry no handler, which is what a pager on the canvas is.

  **The pricing cards, which filter.** The Solo / Trio / Band selector above the cards was a
  constant — `TIER_MODES`, three labels nothing could edit, over three cards hardcoded to the
  seed. The packages are the artist's list now (`FIELDS.pricing.tiers`, a `TiersField` repeater of
  `{ name, price, tags, blurb, feats }`), and the selector is **derived from the tags they type**,
  by the same `repChips()` the repertoire's chips come from: the three seeds carry Solo, Solo /
  Trio / Band and Trio / Band (Duo for Solo at layout 3, and one each of Private Event / Club Night
  / Festival at Lime's, Grunge's, Editorial's and Pop's layout 1, `tiersSeed()`), so the reference row is redrawn out of content. It carries no
  `All` (JP-089, 2026-10-05, reversing the extra chip once kept as the intended diff): at rest no
  chip is lit and every package shows, a press filters, and a press on the lit chip clears it. The
  row is not drawn at all when the packages carry fewer than two tags, since a filter with nothing
  to filter is the pager's case again. The cards key on the
  package's index in the *whole* list (a package left wholly empty is not in it: `blankRow()`
  drops it in `sectionVm`, so it draws no card on either surface), not its place in the filtered one — they cross-fade their
  background, and a positional key would animate one card's hue into another's on every chip
  click — while the tilt and the mobile deck's 18px overlap keep the rendered index, so the deck
  reads as a deck at any count. Three columns stay three: a fourth package wraps to a second row
  rather than squeezing the first three. Blurbs, feature lists and the `/event` suffix became
  content on the way through (the suffix is a section field, the rest per row), and each card's
  Book Now pill now scrolls to the booking section — `vm.tierBookTo`, which is the header's
  `bookTo` minus `pricing` itself, since `CTA_TARGETS.book` ends there and the pill must not
  scroll the visitor to the section they are already reading.

  **The booking calendar, which navigates and picks.** It was the last §10.2 section that was
  entirely a picture: its month arrows and its thirty day cells carried a pointer cursor and no
  handler at all, in both modes, and the month itself was three constants and a sentence
  (`CAL_MONTH`, `CAL_LEAD`/`CAL_LENGTH`, `CAL_PICKED`, `CAL_ENQUIRY`). The whole section is built
  from **one date** now — `FIELDS.calendar.open`, the month the grid opens on and the day it opens
  picked — plus the dates the artist is already taken on (`booked`) and the hour the foot line
  names (`time`). A visitor turns the month, picks a free day, and the line along the foot follows
  it; the pill beside that line takes them to the enquiry form.

  Every sum over a date goes through `Date.UTC` in `data.js`, and `sectionVm` resolves the whole
  twelve-month window — labels, cells, booked flags and one composed enquiry line per cell — so
  `EncoreSection` looks a line up rather than working a date out, the way it draws the pin
  `sectionVm` paired with a gig. The arrows **wrap** at both ends of that window rather than
  clamping, the media player's rule: a clamped first month would open the published page on a
  dead-looking arrow, which is a diff from the canvas. Layout 3's frames draw no arrows; its own
  pair follows the month name and steps the same window (JP-063), and its head names the pick
  only while the pick is in the month on show. `sel` is an ISO date rather than a cell
  index, because it has to survive the month turning — it names a day, not a square of whatever
  month is on screen — and the empty string is this section's `-1`, so `vm.calPick` renders until
  a visitor picks something and the published first paint is the canvas's picture by construction
  — up to the clock. The canvas never reads it, so it stays the frame's June; the published tab
  reads today once (in UTC) and, from it, kills every day and slot before today exactly as a
  booked one is killed but without the strike (layout 3, whose legend names the booked fill,
  draws a past day as the free dot dimmed instead, booked or not), drops a cued date that has
  passed, and opens on today's month when `open` is earlier.
  Blocking the *cued* day cues nothing rather than sliding the pick to the day after: the artist
  blocked it. Booked days are muted and struck through and take no handler (Lime dims them to .38
  with no strike, its own frames' state, in the layout-2 slot list as in the layout-1 grid; Grunge, Editorial and Pop share it in both, Editorial's and Pop's layout-1 frames dimming them the same way), which is a **content** state rather than a
  live one — it renders on the canvas too, and since the seed blocks nothing
  the reference picture does not move. Two intended diffs from the Figma frame: the foot row gains
  the Book pill (`vm.calBookTo`, `bookTo` minus `calendar` itself, the tier pills' rule), which is
  what turns `cta` from a field that edited nothing into a real control; and a month that needs
  six rows simply grows one, where June needs five.

  Its editor is the fifth structured field and the first that is not a repeater: `BookedField` is
  a month of the artist's own to click, because one row per blocked date is the wrong shape for a
  June with eight of them. It pages the same twelve-month window the *published* section does —
  from today's month once `open` has passed, with the days before today faded and unclickable
  unless already blocked — which makes it one of the editor's two readers of the clock (the other
  is `SlotsField`'s line under a typed slot date that has passed, JP-123). `para` went
  with `DEFS.calPara` — it rendered in neither calendar layout.

  Layout 2's named slots are the artist's too since JP-052 (`FIELDS.calendar.slots`, a
  `SlotsField` repeater of `{ date, kind, price }`). Their seed is four day offsets from `open`
  rather than four 2025 dates, and on the published page from today when `open` has passed, so a
  published slot list is never all past. A seeded row keeps its offset when its kind or price is
  edited, until a date is typed into it, and an emptied date box gives the count back (JP-123). Layout 4's right-hand column, which had been fitted as
  those same slots stacked, is the **enquiry wizard's summary**, which is how its frame reads: the
  event type over the four step-2 answers (the canvas prints the frame's examples, the published
  page the visitor's answers or a faint "e.g." placeholder), a date card that shows the typed
  date and refuses a booked or past one, a package card naming the **Pricing section's**
  packages (read across sections, the header identity's way; *Package ›* steps through them),
  and Send Enquiry. No date or price on it is one the artist did not type. Send Enquiry's label
  is the calendar's *Button*, layout 1's "Check a date" seeded "Send Enquiry" here (JP-082). The pill,
  there and on the wizard's last step, **mails the answers like the enquiry form does** (JP-053): a
  `mailto:` to the calendar's own address, which follows the form section's (read across sections
  the same way) until the artist types one (JP-076), refused until the name and email pass the
  form's checks, then a confirmation in the wizard card with *Start again*. With no address — no
  form section and none typed, an emptied box, or one the form's check refuses — both pills stay
  pictures, and the calendar's panel says so at layout 4.

  **The enquiry form, which fills in and sends.** It was the last §10.2 section whose every
  control was a picture — and the one the rest of the page points at, since `CTA_TARGETS.book`
  starts at `form`, so the header's *Book Now*, the pricing pills and the calendar's foot pill all
  scrolled the visitor to a set of `<span>`s they could not type into. Four of its seven values
  also bypassed the content model outright (`FORM_PROMISES`, `FORM_FIELDS`, `FORM_TYPES`,
  `FORM_MESSAGE` were constants), and `email` was a field that edited nothing. All of it is the
  artist's now: the promises are a newline textarea, the event types a comma one, the message
  placeholder a text field, and the boxes are `FIELDS.form.fields` — a `FormFieldsField` repeater
  of `{ label, placeholder, kind }`, the fifth repeater and the sixth structured editor, and the
  only one with a per-row select. `kind` is `text | email | number`, and it is what makes
  validation derivable rather than guessed: with a label and a placeholder alone there is no way
  to know which box holds the address a reply goes to. For the same reason the last `email` row
  cannot be removed or retyped in the editor: its trash button and its other kinds are disabled,
  with a hint that says why. A box with neither a label nor a placeholder names nothing yet would
  be required, so `sectionVm` drops it on both surfaces (`blankRow()` over `FORM_FIELD_KEYS`) —
  except that guarded email row, which always shows and reads "Email" when its label is emptied.
  The same blank-row drop covers every repeater: songs, tracks, gigs, packages, reviews,
  footer links and calendar slots.

  **The submit is a `mailto:`**, and `email` is what it is addressed to. There is no backend and
  never will be, so handing the enquiry to the visitor's own mail app is the one delivery that is
  genuinely front-end-only — and it is honest, where an inline "Sent!" over nothing is not.
  `enquiryMailto()` composes it in `data.js`, beside `extUrl()`, whose comment already said a
  `mailto:` is passed through untouched; `sectionVm` binds that over the address and the labels
  and hands the closure down, so `EncoreSection` — which imports nothing but React and lucide —
  still composes nothing of its own. The pill is an **`<a href>`, and never a `<form>`**: a form
  here has no action, so submitting it, which an Enter key in any text box does, would post to
  `<base href>` — the opener's URL — and the published tab would reload into the builder. That is
  the `document.write` failure through a second door, and with no form element there is no
  implicit submission either. Rendering the address on the anchor rather than calling
  `location.assign` in a handler is also what makes the whole thing verifiable: fill the boxes and
  read `getAttribute('href')`. An empty address — or one `emailProblem()` refuses, which
  `sectionVm` folds to empty through `emailAddr()` (JP-049) — composes to `''` and the pill goes back to being
  the span it always was — the Soundcloud button's rule rather than the gallery's, because a form
  the artist has not addressed is still the picture their page is built around.

  Three details are worth naming. The event chip starts at **0**, where the player's `cur`, the
  gallery's `pick`, the map's `sel` and the calendar's `''` all start at "nothing chosen": here
  the reference picture *is* chip 0 filled, and a form that defaults its first choice is what a
  form does — pricing's `active` pins 0 on the canvas for the same reason. The flat fallback draws
  no chip row and never has, so it sends the bare `Enquiry` rather than claiming a type the
  visitor was never offered. And **no palette in `THEMES` has a red**, so a refused box is drawn
  out of what exists: an inset rule in the accent's own ink — inset, so the frame's stated 60px
  box does not grow — under one prompt line. (Lime's boxes are pills, and a rule under a pill
  smears, so there the hairline thickens to a 2px inset ring of full ink; Grunge's idle ring is already full black at layout 1, the white 15% at layouts 2 and 3 and 1px of red at layout 4, so its refused box is a 2px white one in all four. Editorial's layout-1 box is a 56% dashed rule on the terracotta half, so a refusal drops the dashes for a solid 2px inset rule of full paper — colour, weight and dash at once; its layout-2 box is square and dashed all round in full ink on the terracotta band, and a refusal there is the same solid 2px of paper, as a ring; its layout-3 box is square and dashed in terracotta on a paper card, so a refusal there is a solid 2px ring of ink; its layout-4 box is an underline dashed in terracotta on the paper page, so a refusal there is a solid 2px ink underline. Pop's layout-1 box is a 31% hairline on the pink half, refused as a 2px white ring; at layouts 2 and 3 its idle ring is a full violet hairline on a lime card, refused as 2px of the card's pink; and its layout-4 pill is ringed 1px of lime on white, refused as Lime's 2px of violet — colour and weight at once. Its layout-4 calendar wizard is the one box whose idle ring is already thick, 4px of pink, so its refusal keeps the 4px and turns violet.) Errors are `useState`, set on a refused submit and
  checked again on every keystroke until nothing is refused; nothing needed an effect, and the file still has none. A
  valid submit swaps the mustard half alone for a confirmation that prints the address in plain
  text, since a browser that opened no mail app must still show one, and *Write another* comes
  back with what was typed.

  One layout consequence, measured off the frames rather than assumed: the boxes are paired two
  to a row in `sectionVm` (`vm.formRows`) rather than auto-flowed through one grid. All three
  frames space the two fields *inside* a row by 12 (10 at 390) and the rows themselves by the
  panel's own 14, and a single grid has one `rowGap`; an odd count trails one half-width cell,
  which is the pricing deck's rule again. A published placeholder draws at `::placeholder`'s .45
  where the canvas span draws it at full — Repertoire's box has always done that, so it is an
  accepted diff rather than a new one, and no fourth `.hv-*` class was added for it. That holds at
  layouts 1 and 4, where a label stands over the box and the placeholder is a hint, Pop's layout 1
  aside (below). At layouts 2
  and 3 the placeholder **is** the box's label, and the .45 left it faint with no other label
  (2.29:1 under Editorial). There the inputs set `--ph: 1`, so the published box draws the label
  full, as the canvas does (JP-093, reversing the accepted diff for those two layouts). Pop's
  layout-1 frame states its hint's strength, white at 80%, and the canvas span always drew that, so
  its five live boxes set `--ph: 0.8`: 3.0:1 on the pink box, where the .45 drew 1.7:1 (JP-119,
  reversing the accepted diff there alone). Pop's layout-1 repertoire search followed on the
  retest (user call, 2026-10-12): its frame states 50%, 2.07:1 on the violet box, and the canvas
  and the live box both draw 80% instead, 3.07:1, the form's strength.

  **The testimonials carousel, which pages.** It was the last §10.2 section that was a picture
  on *both* sides rather than only on the canvas: the two arrows flanking the quote card carried
  a pointer cursor and no handler in either mode, and layout 1 drew `QUOTES[0]` and nothing else,
  so the other two seeded reviews could not be reached at all. Three flat keys reached that one
  review — `quote`, `who`, `role` — the small date line above the quote was editable by nothing,
  and no field could add a fourth review or drop one. The reviews are now the artist's list
  (`FIELDS.testimonials.quotes`, a `QuotesField` repeater of `{ quote, who, role, when }` — the
  sixth repeater and the seventh structured editor), and
  on the published page the arrows walk them, wrapping at both ends the way the player's
  tracks do (the calendar's months stop at their ends since JP-152).

  `cur` starts at **0** rather than the "nothing chosen" `-1` the player, the gallery and the map
  start at: the frame draws a filled card, so here the picture already *is* a choice — the
  enquiry form's event chip again. It is clamped against the list, because the artist can delete
  the review the visitor happens to be on and Publish re-renders a tab that is already open. The
  arrows are **not drawn at one review**, which is the pager's rule and the pricing chips'; that
  is derived from the list rather than from `s.live`, so it holds on the canvas too, and the
  desktop row then centres the card instead of standing it against the gutter. The seeded three
  keep the reference picture, so the only diff to the Figma frames is the cursor the canvas
  arrows no longer carry over nothing.

  Every value on the card is emptiable now, so each is rendered or not rather than printed blank,
  and the attribution is composed in `sectionVm` as `vm.quotes[].byline` — the calendar's
  one-composed-line-per-cell rule, and what keeps a bare separator off a card whose role has been
  cleared. The two pills below it are still the reviewer and the role, which is the frame's own
  reading of the card, so they repeat the attribution deliberately. An emptied list keeps the
  card, its two rotated backs, the torn edge and the grain and prints one message inside it, the
  pricing deck's empty state: the section is a composition, and a hole where the card stands is
  not one of its states. `vm.quote1` is gone with the flat keys, which also closes the three-up
  layout's old `i === 0` seam — every card there is the artist's now, and every quote is cased,
  where only the first used to be. There is no autoplay and no swipe: both want an effect or
  touch state, and `EncoreSection` still has neither.

  **The footer, which navigates.** It was the last §10.2 section that was a picture on both
  sides, and the only one whose links were dead by the *header's own* rule: `linkCol` drew
  `<a href="#">`, which is precisely what `navHref()` had removed everywhere else — the published
  tab's delegated listener swallows a bare `#`, and on the canvas it jumps the builder to its own
  top. The Book pill beside them was passed no target, so it was a `<span>` on both surfaces, and
  its label read the header's `cta1`, a key no footer field named. `FOOTER_LINKS` was two
  hardcoded columns of four strings; the sitemap is the artist's now
  (`FIELDS.footer.links`, a `LinksField` repeater of `{ label, to, url }` — the seventh repeater
  and the eighth structured editor), and on the published page every link either scrolls to its
  section or opens an address in a new tab.

  It is the first repeater whose row carries two *kinds* of target, which is `BookPill`'s own
  `ext ? … : to` seam moved down to a row: `to` is a section id, or the sentinel `link`, and only
  a `link` row reads `url` — and only a `link` row renders the box for it, because an address
  field standing empty under eight section rows is noise rather than an affordance. Its options
  are `FOOTER_TARGETS`, every category a page *can* carry rather than the ones this one does: a
  Radix `Select` whose value names no item blanks its trigger, so a link to a section since
  deleted must still read as what it points at, and a link can be aimed at a section not yet
  added. Resolving the target against the actual page is `sectionVm`'s job. When a row's section
  is not on the page, the canvas keeps the label and the editor marks the row "Section not on the
  page", while the published footer leaves the row out, because a visitor gains nothing from a
  word that goes nowhere. A plain-label row (target *Nothing*) and a web-address row with a
  refused address still render. On a blank page the published footer is the Book pill alone,
  just as the header's nav is empty there. The columns are halved from the list that actually
  renders.

  The two columns are derived rather than stored. The frames draw four and four, so the list is
  halved with the remainder in column one — the pricing deck's odd-count rule, and column one is
  the one the pill stands in, so it is the one that should run long — and an empty second column
  is dropped rather than rendered as a `nav` with no children, `links` being a flex row where an
  empty child still spends its gap. The pill takes `vm.bookTo` with no self-exclusion filter,
  unlike the tier pills' and the calendar's: `footer` is not in `CTA_TARGETS.book`, so it can
  never point at the section it stands in. An emptied `cta` drops it, which the calendar's foot
  pill does not do — there the pill sits at the end of a row of type, here it is the block the
  column is built round, and a wordless block is not one of the section's states. Two smaller
  gaps close with it: `showBadge` is the header's own key and `vm.showBadge` already read this
  section's content, so the seal was hidable by nothing only because no field here named it; and
  `vm.footerCta` is deliberately **uncased** where the statement and the labels are cased,
  because the pill has always drawn the uncased `cta1` and casing it would recase the artist's
  own words on the templates that case. `FOOTER_CREDIT` stays a constant on purpose — it is the
  platform's byline, not the artist's. The footer keeps no local state: every link is an anchor
  whose href is `navHref()` or `extLink()`, so it needs none of the `useState` the sections above
  it take.

Two limits worth naming before demoing it: served over http(s) the tab opens on `published.html`
(an empty page that gives it a real address, so YouTube gets a Referer; it has to be deployed
beside `index.html`, and `openPublished` falls back to `about:blank` when it is not), and under
`file://` the address bar reads `about:blank` — the fake
domain is in the dialog copy, and the alternative (`document.write`) would make the tab claim the
builder's own URL and reload into the builder. That is also why a nav link is never *followed*:
`<base href>` pins the popup's fragment hrefs to the opener's URL, so one delegated click listener
swallows every `#…` and does the scroll itself. And the tab is a child of the editor, so
reloading or closing the editor freezes it. Publishing again re-renders the tab that is already
open rather than piling up tabs. One consequence has a sound now: the `<audio>` element lives in
the popup's own document, so a frozen tab keeps *playing* while its controls are dead. Close the
tab to stop it.

## Scope boundaries

These are intentional limits, not oversights — see §12 for the full list. The headlines:

- **No persistence.** Reload loses everything, including uploaded images — and, because the
  published tab is a live root owned by the editor tab, reloading or closing the editor leaves
  the published tab frozen on its last render.
- **Reordering** is by dragging a row's `GripVertical` handle in the page list, or by the
  arrow buttons on each row. The handle uses pointer events, so the mobile Sections sheet
  reorders by touch too, and it mirrors the arrows on ArrowUp / ArrowDown when focused.
  The header and footer are locked: they show a padlock instead of a handle, and a drag
  clamps to the slots between them.
- **Delete is one click, with Undo instead of a confirm.** Every delete — the page list's
  menu, the edit panel's button and the canvas toolbar's trash — toasts "*Section* removed ·
  Undo", which puts the same section back where it was (clamped so the footer stays last) and
  opens no editor. The next toast replaces it as any toast does. Separately, `st.removed` keeps
  each category's last deleted `{ arch, c }`, uploads included, so adding that category again
  brings its content back and the add composer opens on its old layout; a *Start fresh* tick
  in the composer opts out. The entry keeps the section's seat as well (`at`, and `before`, the
  category it stood before), so the re-add goes back where it was — before that category if it
  is still on the page, else at the old index — *Start fresh* or not; only a category with no
  entry lands immediately before the footer, as §9.1 says. It lives only as long as the
  session, like everything else.
- **Retro, Lime, Grunge, Editorial and Pop are designed at all four layouts, Paperback at layouts 1, 2 and 3, and Lattice, Midcentury, Headliner and Backline at layouts 1 and 2.** Retro ships six
  photographic header layouts and every other template the first four, every family closed, so
  no card of any template draws Retro's checker floor under another's tokens; there is no flat
  template, and no flat header family, any more.
  The §10.2 *layouts* are shared by all ten templates; Retro's decorative treatment — paper
  grain, torn edges, checkerboard, hard offset shadows, rotated cards — is gated on `s.retro`,
  the same split as `headerFamily()`. **Lime is designed at all four of its layouts**: each of its
  Figma pages is Retro's page of the same number in another variable mode, so its own treatment —
  arc seams between bands at layouts 1 and 4, glows at every layout, the arch portrait, the
  reticle — is gated on `s.lime` inside the same shared branches. Its header family is the first
  four photographic layouts, all four fitted (Lime's Inset Hero and its Stacked header are
  different compositions from Retro's: an upright glass card where Retro tilts a polaroid, and a
  glass nav capsule over an identity panel where Retro stands on a checker floor), so every card
  in the setup modal lays out a whole Lime page and the Lime family is closed. At layouts 2, 3
  and 4 the footer is layout 1's, standing at layout 3 on Scheme 2's olive, as Grunge's stands on
  its `#171716` there. **Grunge is designed at all four of its layouts**: its pages are Lime's
  four pages in a third Figma mode (*Static Youth*), so its treatment — at layout
  1 torn black seams round the three textured bands, grain as a lighten layer and the red seal; at
  layouts 2 and 3 a black page whose every card and photograph is ringed in red or a white hairline where
  Lime's glows — layout 3 keeping one full-bleed sheet, the gallery's `#171716` band, and standing
  the map on the page where Lime paints one, since its Scheme 4 is its Scheme 1 byte for byte;
  at layout 4 a black page with four red bands and one `#171716` band, torn seams again where
  Lime draws arcs, and the testimonials standing on the page where Lime paints a sheet;
  Anton at 0.75 standing in for Stones Crush throughout — is `s.grunge` arms inside
  Lime's blocks, widened to `(s.lime || s.grunge)`. Its header family is the same first four, all
  four fitted (its Stacked header is Lime's glass capsule, black over a red floor), so every card
  in the setup modal lays out a whole Grunge page and the Grunge family is closed. **Editorial is
  designed at all four of its layouts**: its pages are the fourth variant of the same component sets, in
  the mode *Sienna Vale* — the first **light** pages, paper, taupe, ink and terracotta grounds
  meeting on straight edges, with Gloock standing in for the frames' Fontspring demo face (it
  replaced Noto Serif Display, `plans/editorial/display-face.md`). Layout 1 draws dashed rules, blush tape strips, tilted prints under real
  drop shadows, sparkles and a terracotta seal; layouts 2 and 3 draw the dashed rules alone, on
  square cards (layout 3's bio keeps a strip of tape and a sparkle). Six of layout 1's sections
  stand on another colour scheme than the page, so `sectionVm`
  resolves each section's scheme (`SCHEMES_OF` in `data.js`) before anything reads the palette;
  layout 2's frames go further — the repertoire and pricing change scheme between 1440 and the
  narrow widths, media and the calendar are taupe cards on the paper page, and eight nodes
  inside sections stand on a scheme of their own — so a scheme can be a per-width triple, the
  root can paint the page's ground round a card, and `vm.onScheme` hands a nested node any
  scheme's colours. Layout 3's paper page runs between an ink header with a blush nav, a taupe
  gallery, a terracotta map and a taupe footer; that footer is the same component layouts 1 and
  2 stand on ink, so the footer's scheme is read off the page's layout rather than its own, and
  more than a dozen nested nodes — three repertoire sets, the featured price row, the map's
  panel, the wall's cells — take their own scheme's colours. Layout 4 runs ink, taupe, ink,
  paper and terracotta from the header down, every edge straight where Lime and Grunge draw
  arcs and tears, with layout 1's tilted prints and tape back on the media sleeve and the gallery
  spotlight and every card square. Its treatment is `s.editorial` arms inside Lime's blocks at
  all four layouts, widened to `s.limeTree` (Lime, Grunge and Editorial — and Pop, since its
  family closed). Its header family is
  the same first four, all four fitted (its Stacked header is Lime's capsule in paper over an
  ink floor, with an arch avatar and a terracotta seal), so every card in the setup modal lays
  out a whole Editorial page and the Editorial family is closed. **Pop is designed at all four
  of its layouts**: its layout-1 page is the fifth variant of the same component sets — Lime's layout-1 tree in ten
  sections, Retro's floating card stack in the media player — but drawn in raw colours rather
  than a variable mode, so each section stands on the scheme whose ground it paints (a violet
  repertoire, a blue calendar, lime testimonials and a pink footer on a white page), and every
  change of ground is a 10px rule rather than a seam. Its stickers — a spinning smiley-globe
  seal, a smiley sun, an asterisk, a lightning bolt and a heart, a starburst and rings, a
  sparkle — lime scribbles and squiggle arrows, dot grids and leant cards are `s.pop` arms
  inside Lime's layout-1 blocks, each widened per site to the pair `(s.limeTree || s.pop)` and
  folded into `s.limeTree` once the family closed, and inside Retro's media body. Titan One stands in for its demo display face. Its layout-2 page is Lime's layout-2 tree
  in all ten sections (and the video's Dashboard player, `plans/video.md`), and **bound** to its variable mode where layout 1's was raw: a white page
  of lime, pink, coral and blue cards on seven schemes (media and the calendar lime cards on the
  white, Editorial's mechanism; the form a blue band), drawn in solid inside rings — 8, 5, 4, 3,
  2 and 1px — with no seams, glows or 10px rules but the media's 5px lime pair at 1440, the
  header's dot grid and sun its only stickers, and pricing's coral plan card leant 3°. Its
  treatment is `s.pop` arms inside Lime's layout-2 blocks, widened the same way. Its layout-3
  page is Lime's layout-3 tree in every section but the bio, and bound again: a white page broken
  by a violet header card (the page's white round it at 1440), a full-bleed lime gallery sheet
  and a blue map band, with cards and cells on seven schemes (the testimonials' wall six of
  them), drawn in solid inside rings with no seams, rules or effects; the bio trades Lime's seal
  for Pop's smiley-globe seal, a teal sparkle and a lime scribble. Its layout-4 page is Lime's
  layout-4 tree, bound again, running pink, lime, pink, white and blue from the header down on
  straight edges, layout 1's 10px rules back at four band feet (none at 390), Lime's rounded
  cards in solid inside rings, and a dot grid, a smiley sun, an asterisk and a starburst on four
  sections. Its header family is the same first four, all four fitted (Feature spread an oval
  photograph under the sun, a white capsule ringed lime, pill-tall face and place cards; Inset
  Hero a violet card in a lime ring, a violet capsule ringed pink and a lime portrait card ringed
  pink; Stacked a white capsule over a pink floor, a lime-ringed stadium avatar and Lime's disc
  seal in blue), so every card in the setup modal lays out a whole Pop page and the Pop family is
  closed. **Lattice is designed at layouts 1 and 2**: the sixth template, from an HTML-to-Figma import
  (*JustPay — Batch 2*) with no component sets or variable modes, so its eleven sections were each read by
  composition and geometry, and **none widens a Lime block** — each is a `Lattice*` tree of its own
  (hero, bio, media, gallery, repertoire, map, pricing, calendar, form, testimonials, footer) standing on
  `s.lattice` (with the branch's own `s.v0` / `s.limeTree`) after the shared section's hooks and seam, so every published control is the
  shared one and only the picture is Lattice's. Its page alternates near-black `#111`, light `#F2F2F2` and
  grey `#DADADA` grounds with an orange `#ED6D40` testimonials band, every edge straight, on 1px hairline boxes
  and square 3px chips, with bracket-cornered Book Now buttons, a per-width vector dot field, dotted
  raster art in place of a seal or a map, and Archivo at its expanded width (`Archivo Lattice`, an
  `@font-face` alias) over Azeret Mono. The pass first left the frames' wordmark, inline links, kicker line and
  numbered eyebrows undrawn (user call, 2026-11-19); the QA fixes of 2026-12-03 (`plans/lattice/qa-fixes.md`)
  draw them at layout 1, with the frames' resting states and default copy. It carries
  `schemes` like Editorial and Pop. **Layout 2** (setup card 2; `plans/lattice/layout-2.md`, 2026-12-23 to 12-28) is twelve more trees of its
  own, `Lattice<Cat>2`, on Headliner's layout-2 field keys: teal, pale, near-black and orange bands with straight seams, barcodes, crosshairs, dot
  grids, bracket-cornered buttons, a drawn street map, its own bar (`LatticeBar2`) and the footer's second design, *Thin circle*, on layout 1's
  four photographs. Its caps are measured at layouts 1 and 2. Layouts 3–4 and setup cards 3–4 render and publish in Lattice's
  tokens but are Retro's and Lime's arms until a layout pass fits them. See `notes/templates.md`.
  **Paperback is designed at layouts 1, 2 and 3**: the seventh template, from the same Batch 2 file (*Paperback Playful*), whose
  frames, unlike Lattice's, bind the file's variable modes, so each section's scheme was read off the file. It is
  Lattice's shape again — **none widens a Lime block**; each of the eleven sections is a `Paperback*` tree of its own
  standing on `s.paperback` after the shared section's hooks and seam, so every published control is the shared one and only
  the picture is Paperback's. Its page is white, with a pale-yellow hero, gallery and testimonials, indigo map and footer
  bands, and cards on white for the rest; tilted keylined photo cards, tape, sparkles, confetti, doodle discs and hand-drawn
  marks (the underline, the circle) from `paperbackArt.jsx`, rounded corners (24 on cards, 999 on pills) and no grain, arcs
  or tears. Faces: Bricolage Grotesque ExtraBold for display, Figtree for labels and body, and **Caveat Bold, the first
  template script face**, for the notes. The first pass drew a note only where a field already was its seat; the two QA
  rounds (`plans/paperback/qa-fixes.md`, `qa-round-2.md`) gave every frame text a seeded, editable field. Its layout-1
  header is the frames' (a wordmark with `DJ Live`, inline link pills at desktop, the menu button on the right where
  they are not, the town and act-type pills over the name), 750 tall at 768 and 390. It carries `schemes`
  like Editorial, Pop and Lattice, and every character cap is its own. Layout 2 (setup card 2; `plans/paperback/layout-2.md`) is twelve more trees of its own.
  Layout 3 (setup card 3; `plans/paperback/layout-3.md`, 2026-12-28 to 12-31) is ten more, with layout 2's footer: at desktop its bio and media stand beside a sticky calendar on one
  lilac wave field, then indigo, yellow, white and photograph bands meet on slanted seams. Layout 4 and setup card 4 render and publish in Paperback's tokens but are Lime's and Pop's arms until a layout pass fits them. See `notes/templates.md`.
  **Headliner is designed at layouts 1 and 2**: the eighth template, from the same Batch 2 file (*Headliner Structured*), and
  Paperback's shape again — **none widens a Lime block**; each of the eleven sections is a `Headliner*` tree of its own standing
  on `s.headliner` after the shared section's hooks and seam, so every published control is the shared one and only the picture is
  Headliner's. It is the opposite of Paperback's look: **brutalist and flat** — square corners everywhere, 1 px hairlines, full-bleed
  colour bands with straight seams (maroon hero, cream bio, maroon media, sand gallery, cream repertoire, teal map, sand pricing,
  amber calendar, cream form, orange testimonials, `#1E1E1E` footer), no tilt, tape, sticker or grain — with Anton set enormous
  (the hero's name is three stacked, clipped copies in three colours over a slanted-photograph stage, 900 tall at 768 and 390).
  Its only art is a wavy-line field, concentric rings, a ringed numeral, two arrow glyphs and an eye, from `headlinerArt.jsx`.
  Faces: **Anton** for display and labels, **Inter Tight** for body and UI, and **Fraunces Light** (`Fraunces Headliner`, a CSS
  alias pinned to weight 300, so Retro's Fraunces Black is untouched) for the serifs. It carries `schemes` like Editorial, Pop,
  Lattice and Paperback, its page is sand, and every character cap is its own at layout 1. Since the QA fixes
  (`plans/headliner/qa-fixes.md`) its layout 1 draws the frames' header (wordmark, inline links, menu button on the right, tagline,
  act type and town), section labels, bio reference chip, media counter, *Sold out* pill and footer columns and guest list, all from
  editable fields. **Layout 2** (setup card 2; `plans/headliner/layout-2.md`, 2026-12-18 to 12-21) is twelve more trees of its own,
  `Headliner<Cat>2`, built on Paperback's and Midcentury's layout-2 field keys: full-bleed bands of amber, cream, `#1E1E1E`, maroon and
  orange with straight seams, black square cards and rims, four turned pieces (the hero's photograph, the fan's two outer cards, the plan
  card), Fraunces Regular and Light Italic beside layout 1's Light, its own bar (`HeadlinerBar2`) and the footer's second design,
  *Statement*; six `headliner2-*` photographs join layout 1's eleven. Layouts 3–4 and setup cards 3–4 render and publish in Headliner's
  tokens but are Lime's and Pop's arms until a layout pass fits them. See `notes/templates.md`.
  **Backline is designed at layouts 1 and 2**: the ninth template, from the same Batch 2 file (*Backline Evolved*), whose frames bind
  no variables at all, so every colour is sampled from a render. Its eleven sections are `Backline*` trees of their own standing
  on `s.backline` after the shared hooks and seam. The page is a **torn-paper scrapbook**: paper and dark-olive bands, one moss
  and one mustard, every band after the first standing under a torn edge in the colour above it, one grain tile over each, and
  turned, taped, ticket-notched cards with stamps, barcodes and hand-drawn marks, all from `backlineArt.jsx`. The frames' ticket-stub
  copy that no field holds is left undrawn (user call, 2026-11-24). Faces: **TT2020 Base**, a monospaced typewriter face under the
  SIL OFL that is not on Google Fonts, subset and inlined in `src/backline-fonts.css`; **Archivo Backline** (Archivo pinned
  condensed and bold) for the labels; Inter for body. Its hero is 914 tall at 768 and 880 at 390. It carries `schemes`, its page
  is paper. **Layout 2** (setup card 2; `plans/backline/layout-2.md`, 2026-12-22 to 12-23) is twelve more trees of its own,
  `Backline<Cat>2`, on Headliner's layout-2 field keys: khaki, olive, dark-olive, pale and cream bands, each opening under a torn edge
  in the colour of the section that really stands above it, turned and taped white-rimmed photographs, dashed rules, mustard ring stamps, a
  drawn map, its own bar (`BacklineBar2`) and the footer's second design, *Statement*; nine `backline2-*` photographs join layout 1's
  sixteen. Its caps are measured at layouts 1 and 2. Layouts 3–4 and setup cards 3–4 render and publish in Backline's
  tokens but are Lime's and Pop's arms until a layout pass fits them. See `notes/templates.md`.
  **Midcentury is designed at layouts 1 and 2**: the tenth template, from the same Batch 2 file (*Layout 1 · Midcentury Clay*),
  whose frames bind variables by name but put no section in a mode, so each seat is read off the bound names and the node's fills.
  Its eleven sections are `Midcentury*` trees of their own standing on `s.midcentury` after the shared hooks and seam. The page
  is **mid-century modern**: a cream page with two navy bands and a navy head strip, every block a grid of cells on 1 px hairlines
  (CSS, not art), and flat geometry in five colours — quarter-circles, arches, domes, a dot grid, diamonds, target rings, a
  four-colour stripe — all from `midcenturyArt.jsx`; no tilt, grain, tear, shadow or radius. What the frames print is drawn from
  editable fields from the start (wordmark and links, act type and town, eyebrows, counters, the footer's columns and guest list).
  Faces: **League Spartan Bold** for display and **Space Mono** Regular and Italic for everything else. Its hero is 1024 tall at
  768 and 844 at 390, its photograph a cell that never strips past 1440. It carries `schemes`, its page is cream, and its caps are
  measured at layouts 1 and 2. **Layout 2** (setup card 2; `plans/midcentury/layout-2.md`, 2026-12-16 to 12-18) is twelve more trees of its
  own, `Midcentury<Cat>2`, built on Paperback's layout-2 field keys: full-bleed bands on sand, clay, cream, rust, navy, brown and pale blue
  with straight seams, the photograph in an arch, a three-card fan, a drawn street map, its own bar (`MidcenturyBar2`) and the footer's
  second design, *Statement*. Layouts 3–4 and setup cards 3–4 render and publish in Midcentury's tokens but are Lime's and Pop's
  arms until a layout pass fits them. See `notes/templates.md`.
  One piece of Retro's treatment is placed
  rather than copied: the checker ribbon on header layout 1's floor is not in the Figma hero
  frame at all. It is lifted from the stacked header, which shares the same full-bleed
  photograph — a fixed band, unscaled at every breakpoint, run a third finer than the reference's
  24px so the squares read as texture: 16px tall, 8px squares.
- **Layout folding.** Every category offers exactly as many layout choices as it has distinct designs, each
  **named** (`LAYOUT_NAMES` in `data.js`; the header's names are `headerLayout()`), so the picker and the
  sidebar summary read e.g. *Feature card*, never "Bio layout 2" (2026-11-16; only `video` stays numbered). A
  stored `arch` past the rows (bio 5–6, media 5–7, pricing 5–8, repertoire 5–7, testimonials 5–8, form 5 / 6)
  is shown as the row it renders (`pageLayout`). **The booking calendar's layout 3 was removed (2026-11-13), and is back for Paperback alone (2026-12-28, `plans/paperback/layout-3.md`), whose layout-3 page composes at desktop; under every other template** its picker offers layouts 1, 2 and 4, a stored layout 3 renders as layout 1 (`designOf()`), and with it the desktop composed bio / media / calendar row no longer forms. **The video
  section is the one layout-bound category** (`plans/video.md`, `notes/video.md`): the Figma frames draw it
  at layouts 2 and 4 only, so it has four design slots with two holes, its picker offers two rows, and
  the setup modal's cards 2 and 4 stand it after the media player while cards 1 and 3 leave it out.
- **The desktop page is the 1440 frame at 0.82.** The editor draws it 1180 wide beside the
  sidebar — a 45.92px gutter (the frame's 56 × 0.82) and a 1088px column. The published tab
  zooms that page back up towards the frame: between 1180 and 1440 it is drawn
  `min(width, 1440) / 1180` times larger, so a 1440 window shows the frame at 1:1 (a 56px
  gutter), and only a window past 1440 widens the gutters (`PublishedPage`; `scripts/gutter.mjs`
  measures it). The gutter, `padX`, *is* the frames' side inset — 56 / 30 / 10 at 1440 / 768 /
  390 — so every section on every layout, the footer included, starts its type on the same
  line, and a sheet that bleeds and puts `u(56)` back lands where the page-ground section
  beside it does (JP-038, user call, 2026-09-24; `scripts/inset.mjs` measures each section's
  edges). The 390 masters themselves part — layout 1's bio, media, repertoire and pricing and
  layout 3's pricing draw 20 — and 10 was chosen so neighbours always agree. Layout 3's pricing
  has since taken its 20, and its master's 60 top and foot, under Lime, Grunge, Editorial and Pop
  (JP-126, user call, 2026-10-09): `sectionVm` sets that one section's `padX` at 390. The *vertical*
  inset is the page's `padY` (80 / 56 / 44) wherever no frame says otherwise, but under Lime,
  Grunge and Editorial, layouts 2 and 3 stand each section on its own frame's top and foot
  (and under Pop, layouts 2 and 3, whose frames state the twins' numbers to the pixel), and so
  does Pop's layout 1, whose frames part from the twins': the `vm.pad`
  arms in `sectionVm`. The page frames stack their sections with no spacing, so a
  gap between two sections is one's foot plus the next one's top. Layout 3's arms are the
  Editorial layout-3 sweep's (user call, 2026-09-26), and layout 2's is JP-094's (user call,
  2026-10-02), which took the tester's 197px header-to-bio gap to the frame's 112. Pop's
  layout-1 arm is JP-116's (user call, 2026-10-08). It also covers the footer, the same
  component on all four of Pop's pages. A block that reaches across the root's padding to its
  edge reads `padTop` / `padFoot`, the root's own top and foot, never `padY`.
- **Fields a layout does not read are hidden, not discarded.** Each section's panel lists only
  the fields its current layout reads, off the field's `in` list and `fieldShown()` in `data.js`.
  A hidden field keeps its copy, so switching to a layout that reads it brings it back with
  whatever was typed. The header's four identity fields (Kicker, Location, Tags, Tag chips) are
  `shared`: other sections print them, so they are listed at every header layout, marked "Not
  shown in this layout" where the header itself does not draw them. The header's `in` names all ten templates' layouts,
  each measured over fitted cards alone since Pop's Stacked was fitted (Lattice's, Paperback's, Midcentury's, Headliner's and Backline's cards 3–4 are placeholders, so their rows there are the twins').
- **Accessibility is scoped to the chrome.** Radix supplies focus management, keyboard
  navigation and ARIA there. The rendered preview is deliberately not accessible: it is a
  picture of a website, not a website. The seal badge honours `prefers-reduced-motion`.
