# Midcentury layout 2 — section-by-section plan

This is the working checklist for fitting **layout 2 of the Midcentury template** to its own Figma frames, from the file
*JustPay — Batch 2* (`ORILFywSzuadscu6RzskCW`), frames **"Layout 2 · Midcentury Clay · Desktop / Tablet / Mobile — Claude
Design 26 Nov"**. It runs one unit per session, clearing context between units; git and this file are the memory.
Written 2026-12-16 from a planning read: a screenshot of every desktop block and of both narrow masters whole (the narrow
ones too small to read type on: each section screenshots its own nodes), three `use_figma` walks of all 12 / 14 / 14
blocks (fills and the variable each binds, explicit modes with their names, padding, faces and sizes, effects, rotations,
radii, dashes, image fills), and a delegated read of every text against `FIELDS` (*The frame's copy, mapped*). **Today's
placeholder at `theme=9&arch=1` was not rendered at planning**: session 0's *before* pictures are the first. Nothing in
`source/` has been touched.

**The links the pass was opened with are layout 1's frames** (`208:35712` · `208:39598` · `208:41715`, fitted and closed
2026-12-14). Layout 2's masters are `208:22858` · `208:3419` · `208:6449` (*The Figma source*, below), found by name on
the same page and confirmed against `plans/midcentury/layout-1.md`, open question 1.

**This is the second layout-2 pass on a Batch 2 template, and it is written as deltas against the first**:
[`../paperback/layout-2.md`](../paperback/layout-2.md) (closed 2026-12-16, merged as PR #116, `bd1130c`). **The two
templates' layout-2 frames are one page in two dresses**: the same twelve sections in the same order, nearly the same
words (*Five worth your ear*, *Late Lights — music video*, *“Mood Swing”*, *Personalised plans & pricing*, *Find a date
that works for your event*, *Venue distance*, *Let's make your night unforgettable*, *Honest feedback from people who
booked*). So most of what Paperback's pass had to invent already exists and is reused, not rebuilt:

1. **Mechanisms that exist** (`data.js`, `photos.js`, `EncoreBuilder.jsx`): a second footer design by a row in
   `FOOTER_DESIGNS` (+ `FOOTER_LAYOUT_NAMES`), design-keyed seeds (`SEEDS.<T>.layouts[1]`, `defaultImages` /
   `defaultTrackArt` by design, `layouts[d].avatars`, `.formPhotos`, `.rowArt`), per-design copy seeds read by `sectionVm`
   **and** `fieldSeed` (`DEFS_BY_DESIGN`, the `<CAT>2_<T>` tables), per-design repeater seeds, columns and rests
   (`videoSeed` / `videoCols`, `songSeed`, `tiersSeed` / `tierCols` / `tierShownOf`, `slotsSeed`, `quotesSeed`,
   `mapCueOf`), the head ledgers (`drawnRows` → `INLINE_HEAD`, `PHOTO_HEAD`), `seatScheme`, and the layout-2 arm of
   `vm.pad` (`PAPER2_STAGES`).
2. **Keys that exist as Paperback-only rows** (`in: { Paperback: [1], '*': [] }`) and are **widened to Midcentury's
   design 1**: the bio's `kinds` repeater, the header's `availability` / `placeBody`, the media's `listLabel` /
   `listHeading` / `countLabel` / `totalLabel`, the video's `meta` / `length` columns, avatar, `followCta` and `allCta`,
   the gallery's `featureTag` / `viewLabel`, and the rest of *The frame's copy, mapped*. **Widening a row must not move
   Paperback**: Paperback at `arch=1` is in this pass's zero-row set. **The seeds are gated as well as the rows**: nearly
   every layout-2 seed is `themeName === 'Paperback' && design === 1` in `fieldSeed` **and** `sectionVm` (`videoSeed`,
   `songSeed`, `tiersSeed`, `slotsSeed`, `quotesSeed`, `formFieldsSeed`, `mediaCueOf`, `mapCueOf`, `videoCols`,
   `tierCols`), so each gate gains a Midcentury arm with Midcentury's frame's words, or the widened field seeds empty.
   **Not widened** (the Midcentury frames print none): `faceNote` (`hello!`), the header's seal (`badgeText` /
   `badgeMode`), the bio's `cta` and card numerals, the repertoire's `countNote` / `mostLabel` and `+`, every `ringText`
   (form, testimonials, footer), the testimonials' star run.
3. **User calls already made once.** Paperback's four session-0 calls and its section calls were all settled as
   recommended (its *The decisions this plan hands over*). They are this plan's recommended defaults. **They are still
   asked**: this is another template, and several frames differ (below).

**What differs from Paperback's layout 2**, and is therefore this pass's own work:

- **The dress.** Flat mid-century geometry on square corners: no keyline cards, **no hard offset shadows, no effect of
  any kind**, no script face, no ring seals, no squiggle, no wave. Grounds are full-bleed colour bands.
- **No slanted seam.** No block carries a head `Icon`; every seam is straight. `vm.seamAbove`, `aboveArch` and
  `vm.blobAbove` are **not read** by Midcentury (the `-180°` `Icon`s in the media and the calendar are domes).
- **Five grounds no Midcentury section stands on yet**: the header on `scheme/9/bg`, the bio and the video on clay
  (`scheme/4/bg`), the gallery on rust (`scheme/5/bg`), the calendar on brown (`scheme/6/bg`), the map on pale blue
  (`scheme/7/bg`); pricing, the form and the footer on navy (`scheme/8/bg`). *The tokens*, below.
- **Layout 1's own rules that this page reverses** (`notes/templates.md`, *Midcentury*): *no radius* (this page has
  full discs: play buttons, avatars, date and arrow discs, radius 999), *no tilt* (the media fan's side cards are ±7°),
  *every block a hairlined cell grid* (only the bio is one; the repertoire is a ruled two-column table), a photograph
  that is always a cell (the hero's is **an arch**), the italic (the frames set **Space Mono Regular only**), and the
  wordmark beside the `McMark` (the bar prints the name alone; the three shapes come back as a small trio beside
  eyebrows).
- **Section differences from Paperback's frames**: the bio has an eyebrow and no `See pricing` pill; the header has no
  seal and the availability line is plain text; the repertoire is two columns **at 390 too**, with no *Most requested*
  pill and no `+`, and the frame itself ellipsises seeded titles at 768 and 390; pricing's *Most booked* is a square
  tag, not a ring; the form's card is upright and has no seal; the testimonials card prints an event label (`Summer
  wedding`) and its quote in Space Mono; the footer has a clay disc where Paperback has a seal, and no wave.

**Read first, every session:** [`CLAUDE.md`](../../CLAUDE.md), then this file, then
- [`../paperback/layout-2.md`](../paperback/layout-2.md): *The decisions this plan hands over*, *Per-session procedure*,
  *Settled in session 0*, **the section's own *Settled in section N* and its entry under *Open calls*** (what the key,
  the seed mechanism, the live behaviour and the ledger rows ended as), *Session 13 — the record* and *The sweep — the
  record*.
- [`layout-1.md`](./layout-1.md): *Settled in session 0*, *Midcentury's visual language*, the section's *Settled*
  bullet, *Session 12 — the record*, *Open calls*.
- [`../CONVENTIONS.md`](../CONVENTIONS.md), groups **A, B, F, G, H** (first row: a seat read off the bound names and
  fills), **J** (Midcentury) and **K** (a layout-2 page on a fitted template, with own trees).
- `notes/templates.md` (*Midcentury*, *Paperback · layout 2*), the section's `notes/<section>.md` (its *Paperback ·
  layout 2* block is the nearest precedent); for the header session `plans/sticky-nav.md`, `plans/header-nav.md`,
  `plans/header-fit.md` and `plans/header-wide-photo.md`; for the video session `notes/video.md` and `plans/video.md`.

Then the memory notes `figma-frame-reading`, `verifying-the-published-tab`, `browser-tool-choice`, `load-figma-fonts`,
`digest-two-servers`, `limits-own-seat-only`, `ask-question-option-cap`, `fetch-before-ticket-work` and
`handoff-prompt-on-finishing`. `SPEC.md` lives in git history: `git show 8fa8ff4:SPEC.md`.

Branch: **`midcentury-layout-2`**, forked from `origin/main` (`bd1130c`, after PR #116; fetch first). Commit or push only
when the user asks (CLAUDE.md); each session's prompt says whether to commit.

## What the pass must deliver

1. **Every layout-2 section looks as close to its Figma frame as reasonably possible** under Midcentury, at 1440 (× 0.82
   onto the 1180 canvas), 768 and 390.
2. **Every section works in the published tab**: every control the layout-2 seam owns (the fan and the player, the
   video's stage and rows, the repertoire's search, chips and pager, the gallery's pick and viewer, pricing's plan row
   and Book pill, the calendar's slots, the map's pager, pairing and zoom, the form's boxes, chips and submit, the
   carousel's tile rail, the footer's links and pill), plus the menu button, the pinned bar and the keyboard rings.
3. **Setup card 2 is a fitted Midcentury page** (cards 3 and 4 stay placeholders). Card 1 and the template card do not
   move.
4. **Nothing else moves.** Themes 0–8 digest to zero rows at every category, layout and width, **Paperback's `arch=1`
   included**; **Midcentury at `arch=0`, `2` and `3` digests to zero rows too**, except where a unit states a shared
   change on purpose (the footer's second design; the video, whose design 0 folds onto 1: section 4).

## The Figma source

File `ORILFywSzuadscu6RzskCW` (*JustPay — Batch 2*), `Page 1` (`0:1`). The Figma tools need `create_session` first.

| Canvas | Frame | Node | Size | Blocks under |
|---|---|---|---|---|
| Desktop | Layout 2 · Midcentury Clay · Desktop — Claude Design 26 Nov | `208:22858` | 1440 × 10013.3 | `208:22859` |
| Tablet | … · Tablet — … | `208:3419` | 768 × 11564.6 | `208:3420` |
| Mobile | … · Mobile — … | `208:6449` | 390 × 10579.8 | `208:6450` |

- Desktop: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-22858&m=dev>
- Tablet: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-3419&m=dev>
- Mobile: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-6449&m=dev>

**Masters' modes**: `0 · Device` = Desktop / Tablet / Mobile, `1 · Primitives` = Midcentury Clay, `2 · Scheme` =
Scheme 1 (desktop) / **Scheme 7** (tablet and mobile), and the two strays **`JP Typography = Retro`** and `Color = SDS
Dark`. **No block carries a mode**, so a seat is the block's own bound fill. **Read every size, face and colour off the
node**, never off a text style or `get_variable_defs` (layout 1's open question 3: the styles store another mode's
values). Nested nodes that do carry a mode, to be read by their sections: `Device = Mobile` inside the **desktop** master
(header 1 text, pricing 2, **map 7**, form 1), `Scheme 7` on three video texts, `Scheme 2` on a pricing text, `Scheme 4`
(and `Device = Desktop`) on the narrow media head, `Scheme 1` on a narrow testimonials text.

`get_metadata` on a whole master overflows: go per block. **Screenshot per block** (`maxDimension` 1440 at desktop) and
`curl` the short-lived URL in the next call. Two structural notes: **the media is one block at 1440 and three at 768 and
390** (head, fan + bar, list); **the desktop calendar is a wrapper** (`208:23430`, `Container:transform:margin`, 1440 × 900, no
fill, unclipped) round two 1600 × 1000 import shells and the real band **`208:23433`** (1440 × 900.5, brown, padded 49 a
side): full-bleed, as at 768 and 390. A screenshot of the wrapper shows a cream strip under the band; it is the shells'
overflow, which the map covers on the page. **Screenshot and measure `208:23433`.**

## The sections

Session 0 first, then twelve sections in the page's order, then session 13 (the proofs) and the sweep. Heights are the
blocks' own. **The page order is `PAGE_ORDERS[1]`** (header, bio, media, video, repertoire, gallery, pricing, calendar,
map, form, testimonials, footer), so setup card 2 needs no reorder. The composition column is the planning read of the
pictures, **to be re-measured**; the placeholder today is Lime's / Pop's layout-2 tree in Midcentury's tokens.

| # | Cat | Desktop | Size | Tablet | Size | Mobile | Size | Composition (from the pictures) | Status |
|---|---|---|---|---|---|---|---|---|---|
| 0 | *foundation* | `208:22858` | — | `208:3419` | — | `208:6449` | — | `SCHEMES_OF.Midcentury[1]`, the gate and names, the footer row, the widened rows' audit, art, photography, before pictures |**Done** (2026-12-16; *Settled in session 0*) |
| 1 | `header` | `208:22860` | 1440 × 900 | `208:3421` | 768 × 1024 | `208:6451` | 390 × 844.8 | **Sand `#ECE0CC`.** Bar: `KAI MERCER` (League Spartan, **no mark**), five links centred (`About · Tracks · Media · Shows · Pricing`), a rust-outlined `Book now →`; 768 three links (`About · Tracks · Shows`) and Book now; **390 the name and an outlined `Menu`, no Book now**. Left column: `● Available for bookings` (rust, plain text), **`KAI MERCER`** at 100 in two lines (navy), the line `Selector. House, soul, disco. …`, a rust-filled `Enquire about a date →`, a 4 × 4 rust dot grid at the foot. Centre: the **photograph in an arch** with a navy keyline, standing on a **clay block**. Right: a **navy card** (a rust disc cut by its top-right corner, `THE FACE OF THE ACT`, two lines) over a **pale-blue card** (a cream quarter-disc top-right, `MANCHESTER, UK`, `Available across the UK · 120 mi standard travel radius.`). 768: the copy left and the arch right, the two cards side by side under them. 390: copy left and a narrow arch right, the two cards side by side | **Done** (2026-12-17; *Settled in section 1*) |
| 2 | `bio` | `208:22924` | 1440 × 856 | `208:3464` | 768 × 1229 | `208:6489` | 390 × 918 | **Clay ground showing as 1 px rules** (`#D9C4A8` hairline round the cells). A **photograph cell** (385 × 854, full height, left); a head cell `■ Three kinds of night` (rust) + **`ONE DJ. THREE ROOMS.`** (68); **three tall cells** (cream / clay / cream), each a shape at the top (a rust disc, a navy quarter, a pale-blue triangle) and, at the foot, a title (`WEDDINGS` / `CLUBS` / `PRIVATE`, 30) and a line. 768: the photograph full width (766 × 751) over the head and three **rows**; 390 the same, stacked. No prose, no chips, **no pill** | **Done** (2026-12-17; *Settled in section 2*) |
| 3 | `media` | `208:22955` | 1440 × 838.3 | `208:3494` · `208:3500` · `208:3553` | 768 × 161.7 · 741.7 · 860 | `208:6521` · `208:6526` · `208:6578` | 390 × 154.5 · 576.4 · 700 | **Cream.** Left: `Top tracks`, **`FIVE WORTH YOUR EAR`** (72, two lines), a rust dot grid, a rust **dome**, **a fan of three square photographs** (the outer two ±7°, the middle upright with a rust play disc), a **navy now-playing bar** (`● Featured`, `SLOW BURN (EDIT)`, `Kai Mercer · Single`, a rust progress with a knob on a cream track, `1:38 / 4:55`). Right: a **three-shape trio** (clay quarter, navy arch, rust disc) + `● Popular`, **`TOP TRACKS`** (43), the trio again right, `5 featured / 5 max`, **five ruled rows** (a numeral at 43: `01` rust, the rest grey; the title 22; the release; the time; a play disc: rust-filled on row 01, outlined on the rest). 768 and 390: head, then fan + bar, then the list | **Done** (2026-12-17; *Settled in section 3*) |
| 4 | `video` | `208:23109` | 1440 × 902.1 | `208:3639` | 768 × 1088.3 | `208:6665` | 390 × 1108.2 | **Clay.** A square-cornered **player** (887 × 641; a rust play disc; `02:05`, a rust progress, `03:57`, `HD ⛶` over a gradient foot); under it a round avatar, `LATE LIGHTS — MUSIC VIDEO`, `Kai Mercer ✔︎ · 22.7K followers · 8.1K views`, a rust-filled `Follow →`. Right: `TOP MUSIC VIDEO`, `View all ›`, a rule, **four rows** (a thumbnail with a rust `03:50` tag, title, release, `25K views · 4 weeks ago`); a two-shape mark bottom-right. 768: the rows a 2 × 2 grid under the player. 390: three rows, **no `Follow`** | **Done** (2026-12-17; *Settled in section 4*) |
| 5 | `repertoire` | `208:23207` | 1440 × 903 | `208:3739` | 768 × 860 | `208:6745` | 390 × 654 | **Cream.** `REPERTOIRE` (48), three square chips (`Wedding` rust-filled, `Festival`, `Club` outlined), an **underlined search** (`⌕ Search songs or artist…`, a rust rule) right; a **full-bleed ruled table of two columns of five** (a small grey number, the title 20, the artist), a centre rule; a pager of **seven equal cells** (navy `←`, `1` rust, `2`, `3`, `…`, `20` outlined, navy `→`). **Two columns at 768 and at 390**, where the frame's render cuts seeded titles (`DON'T STOP ME NO…` and `GET LUC…` at 768, `DON'T STOP ME…` at 390; the map's `HIDDEN WAREHO…` and `THE DEAF INSTITU…` at 768 too); 390 puts the search under the chips and narrows the pager. No sub line, no pill, no `+` | **Done** (2026-12-17; *Settled in section 5*) |
| 6 | `gallery` | `208:23321` | 1440 × 807 | `208:3854` | 768 × 569 | `208:6860` | 390 × 437 | **Rust.** A large **feature photograph** (773 × 615; a lighter-rust `Featured reel` tag, a lighter-rust play disc); right `MTV`, **`“MOOD SWING”`** (44, navy), `View list ✕`, **four tiles** 2 × 2. 390: the one photograph, the heading under it and `Gallery ✕`; no tiles | **Done** (2026-12-17; *Settled in section 6*) |
| 7 | `pricing` | `208:23355` | 1440 × 803 | `208:3889` | 768 × 860 | `208:6878` | 390 × 898 | **Navy.** Left: the trio + `Pricing` (clay), **`PERSONALISED PLANS & PRICING`** (56, cream), the quote, `★★★★★ 32 reviews · 4.9`, two square chips (`↻ Per event` brown, `⚡ Custom brief` clay); a **rust arch** standing on the band's foot. Right: **one rust plan card**, upright: a small brown arch, `All-day · 8 — 12 hrs`, `THE WEDDING SET`, the blurb, **`£1,200`** `/event`, a rule, four features (round bullets at 768 and 390), an outlined `Enquire about this set →`, and a **navy `Most booked` tag** on its top-right corner. 768 and 390: the card under the copy | **Done** (2026-12-17; *Settled in section 7*) |
| 8 | `calendar` | `208:23433` (in the wrapper `208:23430`) | 1440 × 900.5 | `208:3963` | 768 × 837 | `208:6950` | 390 × 701.5 | **Brown `#6E4A2E`**, a full-bleed band at every width. `BOOK KAI®`, tabs `● Available dates · Packages · Enquire`, a rust **dome** hanging from the top-right, a rule, **`FIND A DATE THAT WORKS FOR YOUR EVENT`** (65), `Date ↓ · Availability ↓`; **four slot rows** (`JUN 12` at 65, `THURSDAY` / `Evening`, `From` / `£1,200`, an arrow disc): **row 1 rust with a navy disc, the rest navy with outlined discs**, cream rules between. 390: `THU`, no `From`, no discs, one tab | **Done** (2026-12-17; *Settled in section 8*) |
| 9 | `map` | `208:23513` | 1440 × 900 | `208:4042` | 768 × 860 | `208:7003` | 390 × 1289.7 | **Pale blue `#A7BFCB`.** Left a **navy travel card**: the trio + `Travel radius`, a clay `● Confirmed` tag, `VENUE DISTANCE`, `Based in` / `MANCHESTER, UK` — a dashed line — `Willing to travel to` / `LAKE DISTRICT`, three stat tiles (rust `100 MI`, clay `~2 HRS`, pale blue `£1,200`), a rust `Venue link →`, an outlined `Get directions →`; `Other upcoming · 4`; **four ruled gig rows** (a date tile, **square rust and round navy alternating**; the venue `↗`; `Manchester · 22:00`; a navy `In transit` tag). Right a **cream map card**: `● In transit`, `Updated 2m ago`, `PRIVATE WEDDING`, `Lake District National Park`, **a drawn map** (one image fill 615 × 550 under vector work: a sand street grid, two dashed rings, a navy disc, rust pins, a dashed rust route, a pale-blue blob, navy `+` / `–` discs), `UK · 8 pins · 120 mi radius`, `Expand view ↗`. 768 two columns; 390 stacked | **Done** (2026-12-17; *Settled in section 9*) |
| 10 | `form` | `208:23656` | 1440 × 823 | `208:4186` | 768 × 860 | `208:7147` | 390 × 695.6 | **Navy.** Left: the trio + `Book the act` (clay), **`LET'S MAKE YOUR NIGHT UNFORGETTABLE`** (76, cream, three lines), three promises led by rust dots, **two photographs** (431 × 260, 318 × 260; **1440 only**); a clay dot grid top-centre. Right a **cream card**, upright: a round avatar, `Kai Mercer` / `DJ · Live band`, `£1,200` / `from / event`, `★★★★★ 42 bookings`, a rule, three **underlined** boxes (`Event date` `dd / mm / yyyy`, `Event type` `Wedding…`, `Your email` `you@email.com`), a rust `Check availability →`. 768 and 390: the card under the copy, no photographs | **Done** (2026-12-18; *Settled in section 10*) |
| 11 | `testimonials` | `208:23750` | 1440 × 878 | `208:4260` | 768 × 832.8 | `208:7218` | 390 × 902 | **Cream.** Centred: the trio + `What clients say`, **`HONEST FEEDBACK FROM PEOPLE WHO BOOKED`** (58, two lines), the sub; a **clay disc** top-right. A **rail of three tiles** (clay / **navy, the current** / clay, each an initials badge: a rust square, a cream disc, a brown square) left of a **navy quote card**: `Summer wedding`, the quote in **Space Mono 30**, a clay quarter top-right, an initials square, `Sarah & Tom` / `Bride & Groom`; a rust `Book now →` centred under it. 390: the card, then the rail as a row | **Done** (2026-12-18; *Settled in section 11*) |
| 12 | `footer` | `208:23799` | 1440 × 503 | `208:4307` | 768 × 781 | `208:7265` | 390 × 700.1 | **Navy.** `KAI MERCER` and a cream rule; a **clay disc**; a vertical rule; eight links in two columns (`About · Top Tracks · Media · Repertoire`, `Shows/coverage · Pricing · Enquiries · Reviews`); a rust `Book now →`; the statement **`LET'S MAKE YOUR NIGHT UNFORGETTABLE.`** (54); a rule; `© 2026 Kai Mercer` · `A JustPay Product`. *Today*: layout 1's cream footer on every page (`MidcenturyFooter`: three link columns, the guest list) — call 3 | **Done** (2026-12-18; *Settled in section 12*) |
| — | — | | | | | | | **Session 13: the proofs** at layout 2 | **Done** 2026-12-18 (no code changed) |
| — | — | | | | | | | **The sweep** (*The sweep — the record*, below) | **Done** 2026-12-18 (no fault; one comment changed) |

**The ground sequence**, read off each block's bound fill (the same at all three widths):
sand (header) · clay (bio, showing as rules) · cream (media) · clay (video) · cream (repertoire) · rust (gallery) · navy
(pricing) · brown (calendar) · pale blue (map) · navy (form) · cream (testimonials) · navy (footer). **Every seam is
straight.** **Insets**: 96 / 49 at 1440 (the media 72 / 49, the form 136 / 49, the footer 56 / 49), 77 / 26 at 768, 58 /
24 at 390; several narrow blocks carry scaled insets instead (70.7 / 23.9, 75.5 / 25.5, 67.2 / 22.7, 72.4 / 24.4, 73.1 /
24.7 at 768; 55.5 / 23, 54 / 22.3, 49.3 / 43.1 at 390): the import scaled those blocks, so **measure each block's own
numbers** (layout 1's 0.760 hero is the precedent). **Five tablet blocks are exactly 860 tall** (the media list, the
repertoire, pricing, the map, the form) and so were four of Paperback's: no `minHeight` is set on them, so whether 860 is a height to honour or the import's artefact is open: read how
Paperback's sections 5, 7, 9 and 10 treated theirs before deciding (open question 2).

## The tokens read at planning time

- **Seats** (session 0 writes them as `SCHEMES_OF.Midcentury[1]`; rows 0, 2 and 3 do not move). Each block's fill binds
  a scheme's `bg`, and **every ground is an existing Midcentury scheme**, checked against `THEMES[9].schemes` in `data.js`
  (4 clay `#DDA28C`, 5 rust `#D2541E`, 6 brown `#6E4A2E`, 7 pale blue `#A7BFCB`, 8 navy `#1E3348`, 9 sand `#ECE0CC`,
  whose comment reads *Scheme 1 again with a glow — seats nothing*), so no new scheme is predicted:

  | Cat | Fill | Bound variable (1440; narrow) | Seat |
  |---|---|---|---|
  | header | `#ECE0CC` | `scheme/9/bg` | **9** (the theme's own Scheme 1 has the same ground: session 0 compares the two schemes' inks and takes whichever the header's nodes bind; `sem/text/3` `#AA4418` and `scheme/1/text3` both appear) |
  | bio | `#DDA28C` | `scheme/4/bg` | 4 |
  | media | `#F2EADC` | `scheme/2/bg` (the narrow head and fan blocks have no fill: the page's cream) | 2 |
  | video | `#DDA28C` | `scheme/4/bg` | 4, **written by section 4, not session 0** (below) |
  | repertoire | `#F2EADC` | `scheme/2/bg` | 2 |
  | gallery | `#D2541E` | `sem/inactive/bg`; `scheme/5/bg` | 5 |
  | pricing | `#1E3348` | `scheme/8/bg` | 8 |
  | calendar | `#6E4A2E` | `scheme/6/bg`; `sem/inactive/bg` | 6 |
  | map | `#A7BFCB` | `scheme/7/bg` | 7 |
  | form | `#1E3348` | `scheme/8/bg` | 8 |
  | testimonials | `#F2EADC` | `scheme/2/bg` | 2 |
  | footer | `#1E3348` | `scheme/8/bg` | 8 (read off `page`, as every footer seat: layout 1's pages keep 2) |

  **Predicted row:** `1: { header: 9, bio: 4, media: 2, video: 4, repertoire: 2, gallery: 5, pricing: 8, calendar: 6,
  map: 7, form: 8, testimonials: 2, footer: 8 }`. **Two folds reach row 1 from other layouts** (`SCHEMES_OF`'s own
  comment): a **video at `arch=0`** folds onto design 1 (`videoDesign`) and reads this row, so `video: 4` would recolour
  the video on a layout-1 page; **session 0 leaves `video: 2`** and section 4 writes 4 together with its call on the
  fold. And the **header at `arch=5`** (Retro's fifth layout, rendered by the digest for every theme) folds onto design
  1, so the header's seat and nav default move it: a named mover, not a regression. Nested cards read `s.onScheme[n]` (the header's navy and pale-blue
  cards, the bio's cream and clay cells, the media's navy bar, pricing's rust card and navy tag, the calendar's rust
  and navy rows, the map's navy and cream cards and its three tiles, the form's cream card, the testimonials' navy card
  and tiles). **A section seated off Scheme 2 changes what `s.ac` / `s.tx` / `s.text1` mean** inside it (CONVENTIONS A:
  a block that paints from Scheme 1 keys paints the seat's): each section reads its inks off the bound names.
- **Colours outside the nine grounds**, all bound, none a leak: `#E36E3C` (`scheme/5/box1`: the gallery's tag and disc,
  the fan's play disc), `#26405A` (`scheme/8/box1`), `#FBF6EC` (`sem/box/1`), `#AA4418` (`text/3`: the rust type on
  light grounds), `#15263A` (`scheme/4/text2`, `sem/text/1`), `#D9C4A8` (`grid/line`, the bio block's outer border; the rules between its cells are the clay ground: section 2). **One
  neutral**: `#808080` (`color/neutral/500`) on the map's four ring / grid strokes: section 9 reads whether it is the
  design or a leak.
- **Faces**: **League Spartan Bold** (72 runs at 1440) and **Space Mono Regular** (181), both loaded. **No Space Mono
  Italic** on this page. **Inter Regular** (17 runs: `▶︎`, `★★★★★`, `✔︎`, `⚡︎`, the map's `↗︎` and `+` / `–`, the calendar's `→`): glyph runs, and
  **Google's Inter subsets do not hold them** (Paperback layout 2's open question 2): **draw them as shapes**
  (`McPlay`, `McArrow`, and new marks in `midcenturyArt.jsx`), never name Inter. **Space Mono sets the rest in the frames** (the pills' `→`, `●`, `■`, `⌕`, `↻`, `✕`, `↓`, `›`, the
  pager's arrows): check each is in the subset Google serves before relying on it (layout 1 sets `→` and `■` in it).
- **Display sizes** (1440 / 768 / 390, off the nodes): hero name 100 / 100 / 37 (the 390 block is scaled: read it),
  bio 68 / 58 / 48, media head 72 / 52 / 36 and list head 43 / 44 / 37, repertoire 48 / 40 / 34, gallery 44 / 38 / 20,
  pricing 56 / 42 / 39, calendar 65 / 46 / 35, form 76 / 62 / 39, testimonials 58 / 50 / 39, footer statement 54 / 49 /
  35. Body is Space Mono 16 → 10. **`spartanEms` and `spaceMonoEms` exist** (layout 1); a head's fit is
  `vm.titleWordEms` with a measured per-site factor.
- **Effects**: none on any block at any width. **Blends**: none. **Rotations**: the fan's two outer cards (7 and −7),
  the domes (`Icon`, −180), the map's pins (45) and its route (−62). **Dashes**: the map's rings and travel line
  (`[4, 2]`, the route `[6, 3]`).
- **Radii**: 999 on discs only (play 52 / 84, row plays 30, avatars 54–56, the calendar's arrow discs 45, the map's
  date discs 64 and zoom discs 34, bullets 12, the header's rust disc 150). Every card, tile, chip, tag, button and box
  is **square**. Strokes: 1 px navy rules and outlines, 2 px on the map (`#ECE0CC` streets, navy rings).
- **Photography**: **20 image fills at 1440, 18 at 768, 13 at 390**, re-encoded per width (one hash, the fan's middle
  card `7ac1beb9`, repeats between 1440 and 768). One of the twenty is the map's drawing. Call 5.

## The decisions this plan hands over

Each is settled by the user at the head of the session that needs it, with the plan's recommendation as the default, and
written back here as *settled: …*. (`AskUserQuestion` takes four options a question and four questions a call: split by
lever.) **Session 0 opens on calls 1–4 in one `AskUserQuestion`; call 5 at its step; the section calls (6) at their
sections.** Calls 1–3 and 5 were asked for Paperback's layout 2 on 2026-12-14 and all taken as recommended.

### 1. Own trees at layout 2  *(session 0)*

- **A (recommended): an own tree per section, `Midcentury<Cat>2`** (`MidcenturyHero2` … `MidcenturyFooter2`), each on
  **`s.v1 && s.midcentury`**, dispatched inside the seam's own `if (s.v1)` branch after the state that design computes
  (beside the `Paperback<Cat>2` dispatch; the hookless hero, bio and footer at the head), handed the seam's live state in
  `g`. Layout 1's stage pattern (the root the stage, `content-box`, padded by `s.surplus`, `u(v)` in `cqw`, the frame's
  numbers at all three widths, no `overflow: hidden` on a root whose aspect is a minimum), `MC2_<CAT>` tables, and
  `vm.pad = '0px <surplus>'` through the layout-2 arm (`PAPER2_STAGES`' twin, or that set made per template).
  `midcenturyArt.jsx`, `MidcenturyPill`, `MidcenturyWordmark`, `spartanEms` / `spaceMonoEms` reused.
- **B: dress Paperback's `Paperback<Cat>2` trees** with a Midcentury arm (the two pages share copy and state). Less new
  code, but the geometry differs in every block (bands for cards, straight for tilted, no shadows), and every edit is
  inside Paperback's fitted page.
- **C: per section.**

*settled (2026-12-16, user call): **A**, an own tree per section, `Midcentury<Cat>2` on `s.v1 && s.midcentury`, dispatched inside
the seam's own `if (s.v1)` branch after the state that design computes (the hookless hero, bio and footer at the head), handed
the seam's live state in `g`; layout 1's stage pattern with `MC2_<CAT>` tables. No `Paperback<Cat>2` tree and no Lime layout-2
block is edited.*

### 2. The frame's copy: seeded fields from the start, on Paperback's keys  *(session 0)*

- **A (recommended): the post-QA rule from the start**, at Midcentury's layout 2 alone: every text in *The frame's
  copy, mapped* is drawn through its key, seeded with **Midcentury's frame's words** (a `<CAT>2_MIDCENTURY` table read by
  `sectionVm` **and** `fieldSeed`), uncased (the frames' capitals are a per-site CSS transform, as layout 1), not drawn
  when emptied; a number that changes is computed; a resting state acts only on seeded content. **Where Paperback's
  layout 2 already has the key, its row is widened** (`{ Paperback: [1], Midcentury: [1], '*': [] }`), with a cap row of
  Midcentury's own. The bar's QA exceptions stand, as at layout 1 and at Paperback's layout 2: one link a section where
  the links fit, the menu button on the right, **Book now kept at 390** though the 390 frame draws none, `Shows` for the
  map's link.
- **B: the standing removals first** (the placeholder's field set); QA reopens what it reports.
- **C: by item.**

*settled (2026-12-16, user call): **A**, the post-QA rule from the start, at Midcentury's layout 2 alone. Every text in* The
frame's copy, mapped *is drawn through its key, seeded with Midcentury's frame's words (`<CAT>2_MIDCENTURY`, read by `sectionVm`
**and** `fieldSeed`), uncased, not drawn when emptied; where Paperback's layout 2 has the key its row is widened, with a cap row
of Midcentury's own; a number that changes is computed; a resting state acts only on seeded content. The bar's QA exceptions
stand: one link a section where the links fit, the menu button on the right, Book now kept at 390, `Shows` for the map's link.
**Each section widens its own rows** (the audit under* Settled in session 0*); session 0 widened none.*

### 3. The footer on a layout-2 page  *(session 0)*

The frame's footer is a different composition from layout 1's (navy; no guest list, no Region column; a statement, two
link columns, a disc). The mechanism exists (`FOOTER_DESIGNS`, Paperback layout 2's call 3 A).

- **A (recommended): a second footer design for Midcentury**, `FOOTER_DESIGNS.Midcentury = [0, 1, 0, 0]` and two names
  in `FOOTER_LAYOUT_NAMES` (Paperback's are *Guest list* / *Statement*; the same two fit), so setup card 2 gives design 1
  and cards 1, 3 and 4 design 0; `MidcenturyFooter2` draws it (section 12). `in`, caps, the ledgers and the probes key
  on the design. `digest.mjs`'s footer count is already 2.
- **B: layout 1's footer on every page**, re-seated navy on a layout-2 page. Cheapest; not the frame.
- **C: page-bound** (`MidcenturyFooter` draws the frame when `page === 1`): no picker row, more plumbing.

*settled (2026-12-16, user call): **A**, a second footer design for Midcentury, `FOOTER_DESIGNS.Midcentury = [0, 1, 0, 0]`, named
*Guest list* / *Statement*; setup card 2 gives design 1, cards 1, 3 and 4 design 0. Session 0 built the row (and seated a
two-design footer by its own design: *Settled in session 0*); section 12 draws `MidcenturyFooter2`.*

### 4. The bar  *(session 0, because the foundation's nav default depends on it)*

- **A (recommended): the frame's bar at layout 2 alone**: the name (no mark), every section link inline at desktop
  (one a section, `themedNavLabel`'s words: `Top Tracks` where the frame says `Tracks`, as Paperback's section 1
  settled), `Book now →`; **at 768 Book now and the menu button** (all links or the button, not the frame's three
  links); the menu button the frame's outlined **`Menu` text pill** on the right, reading `Close` while open; a fit
  (`midcentury2NavFit` → its own vm key) that gives the links up where they do not fit; *Follow my sections* the
  design-1 default with Minimal pickable; the pinned bar redraws it. Layouts 3 and 4 keep `OWN_BAR.Midcentury`.
- **B: the frame's exact link sets** (five at 1440, three at 768), the rest behind the button.
- **C: keep `OWN_BAR.Midcentury`** (layout 1's bar with the `McMark`) at layout 2.

*settled (2026-12-16, user call): **A**, the frame's bar at layout 2 alone: the name with no mark, one inline link a section at
desktop where they fit, `Book now →`; below desktop Book now and the frame's outlined `Menu` text pill on the right, reading
`Close` while open; `midcentury2NavFit` and its own vm key; *Follow my sections* the design-1 default, Minimal pickable; the
pinned bar redraws it. Layouts 3 and 4 keep `OWN_BAR.Midcentury`. Session 0 wrote the default (`navModeDefault`); section 1
draws the bar.*

### 5. Photography  *(session 0's step)*

Nineteen photographs at 1440 of the layout-1 shoot's performer (the hero's arch, the bio's doorway, three fan cards,
the video's stage, avatar and four thumbnails, the gallery's feature and four tiles, the form's two photographs and
avatar). Midcentury's set is fourteen JPEGs (`midcentury-*.jpg`, 468,053 bytes).

- **A (recommended): reuse an existing `midcentury-*.jpg` wherever the frame's picture is the same photograph** (match
  by eye on a 1× export beside the files; Paperback's pass matched all 19 of its and added none), re-seated by
  `SEEDS.Midcentury.layouts[1]`; **add only what has no match**, as `midcentury2-*.jpg` at layout 1's settings, budgeted
  before adding, and say what the build grows by (the root `index.html` is 17,253,013 bytes). `FOCUS` rows where a crop
  needs one (the arch and the bio's tall cell are narrow crops).
- **B: every layout-2 picture new.** **C: layout 1's fourteen only**, re-cropped, whatever the frame shows.

*settled (2026-12-16, user call): **A**, reuse and add only what has no match. Thirteen of the frame's 19 photographs at 1440 are
one of layout 1's fourteen files; six are two photographs the set does not hold (the street doorway, the podcast desk), added as
`midcentury2-street.jpg` and `midcentury2-desk.jpg` (165,892 bytes raw together). The match table, the resolution caveat and what
the build grows by are under* Settled in session 0*.*

*settled (2026-12-17, user call, section 1), reopening A for one slot: **the header's arch takes the frame's own fill**, a new
`midcentury2-arch.jpg` (342 × 692, 35,413 bytes raw), in place of the 264 px avatar file upscaled 2.6×. The stage and the gallery's
feature (session 0's item 2) are still sections 4's and 6's to ask.*

### 6. Section calls  *(asked at their sections; Paperback's settled answer is the default where the frames agree)*

- **Header (1).** The hero's height (900 / 1024 / 844.8: fixed through `vm.heroH`, or the content's, as
  `PaperbackHero2` ended); the arch photograph (a card, so nothing strips past 1440: write down what a 1920 window
  does); `availability` as plain text with its `●`; the face card and place card on `faceTitle` / `faceBody` and
  `location` / `placeBody`; **no seal** (the header's badge is not read at layout 2: say so in the panel); the
  open menu's look, which no frame draws.
- **Bio (2).** The three cells on `kinds` (widened), the heading reseeded `One DJ. Three rooms.`, **the eyebrow the bio's `eyebrow`** (read at
  design 0 today, seeded `■ Three kinds of night`'s words at design 1; the `■` is markup), the shapes by position; **no pill** (Paperback's `cta` is not drawn here); prose, chips and identity
  keys not drawn, as Paperback's.
- **Media (3).** Paperback's four answers as defaults: the sample list rests on the bar's track so canvas and published
  agree (**the frame lights row 01 while its bar names `Slow Burn`**: which wins is the call), the canvas clock, the
  three head fields, a release line split from its time. Midcentury's own: the fan's three squares, the trio marks.
- **Video (4).** Paperback's answers (five seeded rows, `meta` / `length`, the artist row, the canvas-only transport
  bar; 390 draws three rows). **The fold**: `videoDesign` folds design 0 onto 1, so a video added to a Midcentury
  layout-1 page would draw `MidcenturyVideo2` on clay; read how Paperback's section 4 settled its own and state it.
- **Repertoire (5).** **Two columns at 390** and the frame's own ellipsis: caps are measured so **every seed fits**
  (`limits.mjs --seeds`), so either the 390 title wraps, or the type steps down, or the seeds at this design are the
  ones that fit (the user's call, with the measured numbers). The seam's live result count and empty state have no
  frame.
- **Gallery (6).** Paperback's answers (`View list` opens every photo; the phone draws one photo; `featureTag`, the
  disc plays the gallery's YouTube link; `viewLabel` seeded per width).
- **Pricing (7).** One plan and two chips, where the seam's chip row picks the plan: Paperback's answer (read its
  section 7) as the default; `Most booked` a square tag on Paperback's `badgeRing` key (flat text here, not a ring).
- **Calendar (8).** The tabs as links to the calendar, pricing and form; row 1's rust as the cued
  slot (Paperback's `slotsSeed` rest); the dome hanging from the band's top edge.
- **Map (9).** **Art, not the real map** (Paperback's, Headliner's and layout 1's call): the drawing from vectors, the
  frame's one raster either traced or dropped (never shipped as a per-width raster without the user's say), rings
  scaled to `vm.mapMiles`, `+` / `–` on the seam's zoom, the footer line computed; the alternating square and round
  date tiles by row index; `#808080`.
- **Form (10).** The two photographs at 1440 alone (Paperback's `photo` / `photo2`), the card's price from the featured
  tier, stars and `42 bookings` seeded, **underlined boxes** (their focus ring through `--boxRing`; the placeholder
  strength a `--ph` call only if the frame states one), the submit a `mailto:` anchor, never a `<form>`.
- **Testimonials (11).** The rail as the seam's tile picks (`pressable`), **`Summer wedding`** (candidate: the review's `when`, which layout 1 prints as
  `Reviewed 6 days ago`; the other two reviews' lines are not in the frame), the quote in Space Mono, the 390 rail under the card.
- **Footer (12).** Under call 3: the statement, the two columns and the pill on the footer's existing keys (as
  `PaperbackFooter2`), the clay disc art.

## The frame's copy, mapped

*A delegated read (a subagent walked every text node of the three masters and of Paperback's layout-2 masters, and
resolved `fieldReach` / `fieldSeed` by importing `data.js` in node). It is a planning read: `sectionVm` was not run and no
cap was measured. **Each section re-reads its own rows at step 1 and corrects them here.***

Read 2026-12-16. Read-only: nothing in the repo or the Figma file was changed.

**Sources**
- **Frames**: file `ORILFywSzuadscu6RzskCW`, page 1. Every TEXT node of the twelve blocks at the three masters (desktop
  `208:22859`, 276 texts; tablet `208:3420`, 274; mobile `208:6450`, 252) by one `use_figma` walk per master: characters,
  font, size, fill, `textCase`. No text node is hidden or under a hidden ancestor.
- **Code**: `data.js` imported in node (scratch scripts of the planning session, not kept).
  `fieldReach(f, theme, design)` and `fieldSeed({ cat, f, themeName, design, c: {}, artistName: 'Kai Mercer' })` for
  Midcentury and Paperback at design 1.
- **Paperback's frame words**: dumped from Paperback's own layout-2 masters (the ids in `plans/paperback/layout-2.md`'s
  block table), so flags (a) and (b) compare frame with frame, not frame with the plan's summary.
- **Paperback's keys**: that plan's *Settled in section N* blocks plus the live `in` rows, not its early mapped table
  (several keys were renamed during the pass).

**Reading the tables**
- **PB key**: the key Paperback's layout 2 prints the same text through today.
- **MC reads**: `fieldReach` at Midcentury design 1 today. `kicker` and `location` are `shared`, so `fieldShown` is true
  for them at every design; the column is `fieldReach`.
- **Seed today**: what Midcentury design 1 resolves with nothing stored. `fieldSeed` returns `''` for a repeater, so
  repeater seeds are quoted from the seed functions (`tracksSeed`, `videoSeed`, `songSeed`, `tiersSeed`, `slotsSeed`,
  `quotesSeed`, `gigsSeed`, `formFieldsSeed`, `footerLinksSeed`). It is `fieldSeed`'s answer: `sectionVm` was not run, and the two are
  meant to agree but that was not proved here.
- **Pictures**: image-fill nodes were counted per block and width (a second walk); the counts are in the sections.
- All display type is League Spartan Bold with `textCase: UPPER` on the node: the characters are mixed case
  (`Kai Mercer`, `One DJ. Three rooms.`), the capitals are a transform. Seeds stay mixed case.
- **Almost every Paperback layout-2 seed is gated `themeName === 'Paperback' && design === 1`** (`HERO2_PAPERBACK`,
  `MEDIA2_PAPERBACK`, `MAP2_PAPERBACK`, `videoSeed`, `songSeed`, `tiersSeed`, `slotsSeed`, `quotesSeed`,
  `formFieldsSeed`, …) in `fieldSeed` **and** `sectionVm`. "Widen" below therefore means two things: the `in` row gains
  `Midcentury: [1]`, and the seed gate (both readers) gains Midcentury, or a `*2_MIDCENTURY` table where the words differ.

**The footer is resolved at design 0.** `FOOTER_DESIGNS` is `{ Paperback: [0, 1, 0, 0] }`; Midcentury has no entry, so
`designOf('footer', 1, 'Midcentury')` is 0 and `designCount` is 1. The footer rows below say what design 0 reads; the
frame is a second design that does not exist yet.

---

### Copy · header — `208:22860` / `208:3421` / `208:6451`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `Kai Mercer` (wordmark, 26 / 22 / 18) | `title` | yes | the name · same | as is |
| `About` `Tracks` `Media` `Shows` `Pricing` (1440); `About` `Tracks` `Shows` (768); none at 390 | derived: `themedNavLabel`, `navMode` | yes (`navMode`) | `navModeDefault('Midcentury', 1)` is `minimal` (the Music / Gigs / About capsule); Paperback's is `sections`. Labels today: `About`, `Top Tracks`, `Media`, `Shows`, `Pricing` | computed, no field. `navModeDefault` → *sections* at Midcentury design 1; a `midcentury2NavFit` for which links fit. `Tracks` vs `Top Tracks`: Paperback kept `Top Tracks` (`themedNavLabel` takes no design, so the frame's word would rename the footer's link too) |
| `Book now` + `→` (1440, 768; **not drawn at 390**) | `cta1` | yes | `Book Now` · case differs | reseed: `headerCta1Seed` gains Midcentury design 1 (`cta1Seed` gives `Book now` at design 0 alone). 390: Paperback kept Book now at the `Menu` pill's size, its own call |
| `Menu` (390 alone, Space Mono 12) | markup (`PB2_MENU`) | — | — | markup, no field |
| `● Available for bookings` | `availability` | **no** (`{ Paperback: [1], '*': [] }`) | `Available for bookings` · same | widen `in`; the `●` is markup |
| `Kai\nMercer` (the name card, 100 / 100 / 37; the break is typed in the node, as in Paperback's) | `title` | yes | same | as is; the break comes from the fit |
| `Selector. House, soul, disco. Five years of reading rooms and keeping floors moving.` | `subtitle` | **no** (`{ Retro: [4], Headliner: [0], Paperback: [1], '*': [] }`) | `DJ & selector. Clubs, weddings and festivals across the North — …` · differs (the frame's words are `HERO2_PAPERBACK.subtitle`, which Paperback's design 1 resolves) | widen `in` + seed gate |
| `Enquire about a date` + `→` | `heroCta` | yes | same | as is |
| `The face of the act` | `faceTitle` | yes | same | as is |
| `Same person you'll meet on the night. Performing since 2021.` | `faceBody` | yes | same | as is |
| `Manchester, UK` (place card title) | `location` (shared) | **no** (`Midcentury: [0]`) | `Manchester, UK` · same | widen `in` to `[0, 1]` |
| `Available across the UK · 120 mi standard travel radius.` | `placeBody` | **no** (`{ Paperback: [1], '*': [] }`) | same | widen `in` |

The frame holds one photograph at each width (342 × 691 / 227 × 473 / 111 × 394): `image`. Read at Midcentury design 1
today, **not in the frame**: `avatar` (its `in` is `{ Paperback: [0, 2, 3] }`, which names neither Midcentury nor `'*'`,
so Midcentury reads it; no second picture is drawn), `cta2` (Listen, through
`'*': [1, 2]`), and the capsule *Minimal* draws. Paperback's `faceNote` (`hello!`) and `badgeText` / `badgeMode` (the
`MOST BOOKED` seal) have no counterpart here: leave Midcentury out of both rows.

*Section 1 (2026-12-17) did the table's actions: `availability`, `subtitle`, `placeBody` and `location` widened to Midcentury's
design 1 with caps of its own, `HERO2_MIDCENTURY` the seeds (`sectionVm` and `fieldSeed`), `headerCta1Seed` giving `Book now`,
`avatar` and `cta2` taken out of design 1. The name's break is the fit's wrap, not a typed one.*

### Copy · bio — `208:22924` / `208:3464` / `208:6489`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `■ Three kinds of night` (Space Mono 13 / 11 / 10, clay `#AA4418`) | **none** (Paperback's frame has no eyebrow) | `eyebrow`: **no** (`Midcentury: [0]`) | `fieldSeed` gives `''` at design 1 (`eyebrowOf` is design 0 only: `KM bio`) | **new for this template**: `eyebrow` at `Midcentury: [0, 1]` with a design-1 seed `Three kinds of night`; the `■` is markup (layout 1's `■ WORDS` shape) |
| `One DJ. Three rooms.` | `heading` | **no** (`'*': [0, 2, 3]`) | `Reads the room.` · differs. Paperback's seed is `One DJ, three kinds of night.` | widen `in` + **its own seed** (not `BIO2_PAPERBACK.heading`) |
| `Weddings` / `Ceremony to last dance, one DJ all day.` | `kinds.title` / `.sub` | **no** (`{ Paperback: [1], '*': [] }`) | `KINDS_PAPERBACK` is the frame's three rows word for word; `sectionVm` sets `vm.bioKinds` in a Paperback layout-2 block | widen `in`; widen the `vm.bioKinds` block |
| `Clubs` / `Peak-time sets on vinyl or CDJ.` | same | same | same | same |
| `Private` / `House parties to festival stages.` | same | same | same | same |
| one photograph (385 × 854 / 766 × 751 / 388 × 482) | `image` | yes | — | as is |

Read today, **not in the frame**: `tag` (`/Featured`), `para1`, `credit`, **`cta`** (`Book Now`; Paperback's frame has
`See pricing ↗`, Midcentury's has **no pill**), and the identity `kicker`, `location`, `tags`, `showTags`
(`IDENTITY_READS.*.bio` reads `[1, …]` for Midcentury). Each leaves Midcentury's design 1. Paperback's cards carry
numerals `1` `2` `3`; Midcentury's carry none.

*Section 2 (2026-12-17) did the table's actions: `eyebrow` widened to design 1 through a new `EYEBROWS_2` row, `heading` widened
with its own seed (`BIO2_MIDCENTURY`), `kinds` widened on `KINDS_PAPERBACK` with caps of its own, and `tag`, `para1`, `credit`, `cta`
and the four identity keys taken out of design 1. The photograph is a new file, not "as is" (*Settled in section 2*).*

### Copy · media — `208:22955` / `208:3494` + `208:3500` + `208:3553` / `208:6521` + `208:6526` + `208:6578`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `Top tracks` (eyebrow, Space Mono 13 / 13 / 11) | `eyebrow` | **no** (`Midcentury: [0]`) | `Top tracks` · same (Paperback's is lower-case `top tracks`, with a `✦`) | widen `in` to `[0, 1]`; seed already right, no `✦` |
| `Five worth\nyour ear` (1440, 390: the break is typed in the node); `Five worth your ear` (768). Paperback's node has no break at any width | `heading` | yes | `Five worth your ear.` at design 1 (the full stop; `HEADINGS_MIDCENTURY.media` drops it at design 0 only) | reseed at design 1 without the full stop; the break by measure or typed: the section's call |
| `● Featured` | `chipLabel` | yes | `Featured` · same | as is |
| `Slow Burn (Edit)` (the bar) | cued row's `tracks.title` | yes | `mediaCueOf({}, 'Midcentury', 1)` is 0 (`Late Lights`); Paperback's is 2 (`Slow Burn`) | widen `mediaCueOf`; the `(Edit)` is not in the seed (below) |
| `Kai Mercer · Single` | derived (name · cued `tracks.sub`) | — | — | computed |
| `1:38 / 4:55` | canvas literal `NOW_PLAYING_PAPERBACK2` | — | Midcentury reads `NOW_PLAYING` (`02:28 / 04:22`) | markup; widen the literal's gate |
| `● Popular` | `listLabel` | **no** (`{ Paperback: [1], '*': [] }`) | `popular` · **case differs** (capital P here) | widen `in` + its own seed |
| `Top tracks` (list heading, 34 / 44 / 37) | `listHeading` | **no** | `Top tracks` · same | widen `in` |
| `5 featured / 5 max` | `countLabel` + `totalLabel`; the numbers are the tracks drawn | **no** / **no** | design 1 gives `Featured`; the frame's is lower-case, which `MEDIA_COUNT_PAPERBACK` gives Midcentury at design 0 only. `totalLabel`: `max` · same | widen both `in` rows; reseed `countLabel` at design 1 |
| `01` … `05` | derived | — | — | markup |
| `Late Lights (Original Mix)` (1440, 768); `Late Lights` (390) | `tracks.title` | yes | `Late Lights` | as is: Paperback kept the plain shared titles (its section 3, own call 3) |
| `Manchester at 3am`, `Echo & The Floor`, `Roomtone` | `tracks.title` | yes | same | as is |
| `Slow Burn (Edit)` (1440, 768 list); `Slow Burn` (390 list) | `tracks.title` | yes | `Slow Burn` | as is, same call |
| `Single`, `Hidden Sessions Vol. 2`, `Live at the Deaf Institute` | `tracks.sub` | yes | same | as is |
| `5:42` `6:18` `4:55` `7:01` `5:24` | the seed tuple's time; no `tracks` column | — | same numbers | computed, as Paperback |
| `▶︎` (Inter) | markup | — | — | drawn shape |

Three cover pictures at each width (the fan). Not read by Paperback's layout 2 and not in this frame: `ringText`,
`soundcloud`, `cta`.

*Section 3 (2026-12-17) did every action above: `MEDIA2_MIDCENTURY` (`eyebrow`, `heading` without the full stop, `listLabel`
`Popular`, `listHeading`, `countLabel` `featured`, `totalLabel`), the eyebrow in `EYEBROWS_2`, the five `in` rows widened to
design 1, `mediaCueOf` and the clock's gate widened. The heading's break is a measure (560 / 290), not a typed line break. The titles are the
shared plain ones and a stored line is split (calls asked). Record: *Settled in section 3*.*

### Copy · video — `208:23109` / `208:3639` / `208:6665`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `▶︎`, `02:05`, `HD ⛶` | canvas literals | — | — | markup (the live stage is YouTube's player) |
| `03:57` (the bar's total) | stage row's `videos.length` | **no column** (`videoCols('Midcentury', 1)` is `[]`) | — | widen `videoCols` |
| `Late Lights — music video` | stage row's `videos.title` | yes | row 0 is `Manchester at 3am` · differs | widen `videoSeed` (`VIDEO_SEED_PAPERBACK2` is the frame's five rows) |
| `Kai Mercer ✔︎ · 22.7K followers · 8.1K views` | derived: name, tick, stage row's `videos.meta` | **no column** | — | widen `videoCols` + seed; the `✔︎` is Inter, markup |
| `Follow` + `→` (1440, 768; **not at 390**) | `followCta` | **no** (`{ Paperback: [1], '*': [] }`) | `Follow` · same | widen `in` |
| `Top music video` | `listHeading` | **no** | same | widen `in` |
| `View all ›` | `allCta` | yes | `View All ›` · case differs | reseed (`VIDEO2_PAPERBACK.allCta` gate) |
| `Manchester at 3am` / `Hidden Sessions` / `25K views · 4 weeks ago` / `03:50` | `videos.title` / `.desc` / `.meta` / `.length` | title, desc yes | `desc` today is `Hidden Sessions · April 2026`; no meta, no length | widen seed + cols |
| `Disco Maghreb (edit)` / `Single` / `1.7K views · 1 day ago` / `03:50` | same | same | same | same |
| `Slow Burn` / `Single` / `8.1K views · 1 day ago` / `03:50` | same | same | same | same |
| `Echo & The Floor` / `Live` / `12K views · 2 weeks ago` / `03:50` (1440, 768; **not at 390**) | same | same | same | same; 390 lists three |

Pictures: the stage, a round avatar (54 / 46 / 38) and four thumbnails (three at 390). So the frame draws the byline's
`avatar` (Paperback `[1]`; Midcentury does **not** read it today: widen). `channel` and `image` are read at both.

**Section 4 (2026-12-17) did every row**: `videoSeed` / `videoCols` widened (the frame's five rows are `VIDEO_SEED_PAPERBACK2` word
for word, so Midcentury reads that list), `avatar`, `listHeading` and `followCta` read at `Midcentury: [1]`, `allCta` reseeded
`View all ›` through `VIDEO2_MIDCENTURY`. `▶︎`, `✔︎` and `⛶` are drawn; `›` and `→` are typed (Space Mono holds both).

### Copy · repertoire — `208:23207` / `208:3739` / `208:6745`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `Repertoire` | `heading` | yes | `12 Songs` (the derived count) · differs | reseed in `fieldSeed` **and** `sectionVm` (`REP2_PAPERBACK.heading`'s gate) |
| `Wedding` (lit) `Festival` `Club` | derived from `songs.tags` | yes | default `songSeed` tags are `Weddings`, `Pubs`, `Birthdays` | widen `songSeed` (`SONGS_PAPERBACK2` carries the frame's three tags). No `All` chip is drawn in either template's frame |
| `⌕` (Space Mono) | markup | — | — | markup |
| `Search songs or artists…` | a literal | — | not compared with the code's placeholder | check the literal against the frame |
| `1` … `10` | derived | — | — | markup |
| ten titles and artists, column-major: Valerie, Superstition, Uptown Funk, Dancing Queen, Sex on Fire / Crazy in Love, Mr. Brightside, I Wanna Dance, Don't Stop Me Now, Get Lucky | `songs.title` / `.artist` | yes | the default seed's first ten end `September`, `Don't Stop Me Now` and hold no `Get Lucky`; `songSeed('Paperback', 1)`'s first ten are the frame's, in order | widen `songSeed` |
| `←` `1` `2` `3` `…` `20` `→` (Space Mono) | pager markup | — | — | markup |

**Not in this frame** though Paperback's has them: `240 songs · requests welcome` (`countNote`), `★ Most requested` /
`★ Top` at 768 (`mostLabel`), and the rows' `+`. Leave Midcentury out of `countNote` and `mostLabel`.

**Section 5 did** (2026-12-17): `heading` reseeded `Repertoire` through `REPERTOIRE2_MIDCENTURY` (`sectionVm` and `fieldSeed`), with no
live count behind it; `songSeed` widened to Midcentury's design 1 (`SONGS_PAPERBACK2`, its `seed` tag kept); `All` leads the chips,
lit (user call); the search literal stays the code's `Search songs or artists…` (the frame types `artist…`, flagged); `⌕`, `←` and `→`
are drawn, `…` is typed. `countNote`, `mostLabel` and `eyebrow` are not widened.

### Copy · gallery — `208:23321` / `208:3854` / `208:6860`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `Featured reel` | `featureTag` | **no** (`{ Paperback: [1], '*': [] }`) | same | widen `in` |
| `▶︎` (Inter 30 / 26 / 21) | markup; the disc plays `youtube` | `youtube`: **no** (`{ Paperback: [0, 1], '*': [0] }`) | — | markup; widen `youtube` if the disc is to play |
| `MTV` (1440, 768; **not at 390**) | `kicker` | **no** (`'*': [0, 3]`) | `''` · differs | widen `in` + seed gate (`GALLERY2_PAPERBACK.kicker`) |
| `“Mood Swing”` | `heading` | yes | `See us in action` · differs | reseed (`GALLERY2_PAPERBACK.heading`, quotes typed) |
| `View list ✕` (1440, 768); `Gallery ✕` (390) | `viewLabel`, seeded per width (`viewLabelMobile`) | **no** | `View list` · same | widen `in`; the `✕` is Space Mono, part of the same text node |

Pictures: one large and four tiles at 1440 and 768, **one at 390** (Paperback's shape). Read today, not in the frame:
`railLabel` (`Gallery`, the 768 head row; Paperback's design 1 dropped it).

**Section 6 did** (2026-12-17): `GALLERY2_MIDCENTURY` (the frame's five strings, Paperback's letter for letter, in a table of its
own), `heading` and `kicker` seeded from it in `sectionVm` and `fieldSeed`, `featureTag` and `viewLabel` (`View list` / `Gallery`
by the block's width) through the widened `gal2` arm; `kicker`, `featureTag`, `viewLabel` and `youtube` widened to design 1 and
`railLabel` taken off it (the tree draws no head row over the tiles). The `▶︎` and the `✕` are drawn, not typed. Caps at index 1:
`kicker` 32, `heading` 17, `featureTag` 29, `viewLabel` 12; `IDENTITY_CHARS.gallery.title` `null` there (no name printed).

### Copy · pricing — `208:23355` / `208:3889` / `208:6878`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `Pricing` (Space Mono 14 / 10 / 10, `#DDA28C`) | `eyebrow` | **no** (`Midcentury: [0]`) | `Pricing` · same (Paperback's is lower-case `pricing`) | widen `in` to `[0, 1]`; seed already right |
| `Personalised plans & pricing` | `heading` | yes | `Choose the set that's right for your night` · differs | reseed |
| `“Kai read the room better than any DJ we'd worked with. We had him back twice that year.”` | `quote` | yes | same | as is |
| `★★★★★` (Inter) | drawn while `rating` is filled | yes | — | drawn shapes |
| `32 reviews · 4.9` | `reviews` · `rating` | yes / yes | same | as is; the `·` is markup |
| `↻ Per event` (one Space Mono node) · `⚡︎` (Inter) + `Custom brief` | `perks` (list) | **no** (`{ Paperback: [1], '*': [] }`) | `Per event, Custom brief` · same | widen `in`; `↻` and `⚡︎` are markup |
| `All-day · 8 — 12 hrs` | `tiers.length` | **no column** (`tierCols('Midcentury', 1)` is `[]`) | — | widen `tierCols` + `tiersSeed` |
| `The Wedding Set` | `tiers.name` | yes | the card rests on tier 0, `The House Party` | widen `tierShownOf` / `tiersSeed` (the Wedding Set is `featured` in `TIERS2_PAPERBACK`) |
| `Ceremony underscoring through to the last dance.` | `tiers.blurb` | yes | Wedding Set's blurb today: `Ceremony, dinner, dance. One DJ for the whole day.` | widen `tiersSeed` |
| `£1,200` | `tiers.price` | yes | Wedding Set's price today: `£650` | widen `tiersSeed` |
| `/event` | `unit` | yes | same | as is |
| `Ceremony underscoring` · `Drinks + dinner sets` · `Full evening party` · `MC + first dance edit` | `tiers.feats` | yes | today five features, one matching | widen `tiersSeed` |
| `Enquire about this set` + `→` | `cta` | yes | `Enquire about a date` · differs | reseed |
| `Most booked` (plain Space Mono 12 / 8 / 10, white) | `badgeRing` | **no** (`{ Paperback: [0, 1], '*': [] }`) | `Most booked` · same | widen `in`. Here it is a flat label, not a ring of glyphs |

**Section 7 (2026-12-17):** every row above is done as written; `PRICING2_MIDCENTURY` holds the eyebrow, heading, pill, highlights
and tag, the plan is `TIERS2_PAPERBACK`'s through the widened `tiersSeed` / `tierCols`, and the four keys below left design 1.

Read today, not in the frame: `images` (the block holds no image fill at any width), `note`, `featsLabel`, `sub`.
Paperback's frame sets a `✓` (Inter) before each feature; this frame has no `✓` text node (a vector, if anything: not
checked).

### Copy · calendar — `208:23430` / `208:3963` / `208:6950`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `Book Kai®` | `eyebrow` (`cal2KickerOf`: `Book <first word>®`) | **no** (`{ Backline: [0], Paperback: [1], '*': [] }`) | `Booking` · differs | widen `in` + seed gate |
| `● Available dates` | `tabDates` | **no** | same | widen `in`; the `●` is markup |
| `Packages` · `Enquire` (1440, 768; **not at 390**) | `tabPackages` · `tabEnquire` | **no** | same | widen `in` |
| `Find a date that works for your event` | `heading` | yes | `Availability` · differs | reseed (`CAL2_PAPERBACK.heading`); the cap must be re-measured (37 characters) |
| `Date ↓ · Availability ↓` (one node; 1440, 768; **not at 390**) | `dateLabel` + `availLabel` | yes / yes | same | as is; `↓` and `·` markup |
| `JUN 12` `JUN 14` `JUN 20` `JUL 05` | derived from `open` + `slots.after` | yes | 2025-06-12 + 0 / 2 / 8 / 23: same | computed |
| `Thursday` `Saturday` `Friday` `Saturday`; `Thu` `Sat` `Fri` `Sat` at 390 | derived | — | — | computed |
| `Evening` `Full day` `Late` `Wedding` | `slots.kind` | yes | same | as is |
| `From` over `£1,200` `£2,400` `£1,400` `£2,200`; **390 drops `From`** | `slots.price`, split by `slotPriceParts` | yes | fourth row today `From £2,800`; the frame's `£2,200` is `slotsSeed('Paperback', 1)` | widen `slotsSeed` and the split |
| `→` (Inter 16 / 15; **not at 390**) | markup; a Book link named by `slotCta` | `slotCta` yes | — | drawn shape |

**Section 8 (2026-12-17):** every row above is done as written; `CAL2_MIDCENTURY` holds the heading and the three tabs, the line
is `cal2KickerOf`'s, the rows are `CAL_SLOTS2_PAPERBACK`'s through the widened `slotsSeed`, and `prompt` left design 1. The `●`
and the `→` are drawn.

Read today, not in the frame: `prompt` (Paperback's design 1 dropped it: no foot line).

### Copy · map — `208:23513` / `208:4042` / `208:7003`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `Travel radius` | `kicker` | yes | `Travel radius` · same (Paperback reseeded to lower-case) | as is |
| `● Confirmed` | `chipLabel` | **no** (`{ Paperback: [1], '*': [] }`) | same | widen `in` |
| `Venue distance` | `heading` | yes | `Manchester` (the town) · differs | reseed (`mapHeadingSeed`'s Paperback arm) |
| `Based in` · `Willing to travel to` | `homeLabel` · `venueLabel` | yes | same | as is |
| `Manchester, UK` | derived from `place` | — | — | computed |
| `Lake District` | featured gig's `gigs.city` | yes | `mapCueOf` rests on gig 3 for Paperback only | widen `mapCueOf` |
| `Max travel` · `Travel time` · `Booking fee` | `radiusLabel` · `travelTimeLabel` · `feeLabel` | yes | same | as is |
| `100 mi` | computed off `miles` | — | prints `120 mi` (the frame's own foot and hero say 120) | computed, as Paperback |
| `~2 hrs` · `£1,200` | `travelTime` · `fee` | yes | same | as is |
| `Venue link` + `→` | `venueCta` | yes | `Venue Link` · case | reseed |
| `Get directions` + `→` | `routeCta` | yes | `Get Directions` · case | reseed |
| `Other upcoming · 4` | `listLabel`; `· N` markup | **no** (`{ Paperback: [0, 1], '*': [0] }`) | `Upcoming gigs` · differs | widen `in` + seed |
| `JUL` `12`, `JUL` `25`, `AUG` `16`, `AUG` `30` | `gigs.month` / `.day` | yes | same (`gigsSeed`) | as is |
| `Hidden Warehouse ↗︎`, `The Deaf Institute ↗︎`, `Mint Lounge ↗︎`, `Gorilla ↗︎` | `gigs.venue`; `↗︎` (Inter Bold) drawn while `gigs.link` is set | yes | same four, plus `Private wedding` as the featured row | as is |
| `Manchester · 22:00` / `21:00` / `23:00` / `23:00` | `gigs.city` · `gigs.time` | yes | same | as is |
| `In transit` (each row's pill) and `● In transit` (map card) | `status`, one field at both seats | **no** (`{ Paperback: [1, 2], '*': [2] }`) | same | widen `in` |
| `Updated 2m ago` | `updated` | yes | same | as is |
| `Private wedding` | featured gig's `gigs.venue` | yes | same once the cue is widened | computed |
| `Lake District National Park` | none: Paperback prints the featured gig's city, `Lake District` (its open call 3 of section 9) | — | — | computed, or a new key: a call |
| `+` · `–` (Inter) | zoom discs | — | — | markup |
| `UK · 8 pins · 120 mi radius` | derived (`mapFootOf`) | — | Paperback's prints the real gig count | computed |
| `Expand view ↗︎` | `expand`; the `↗︎` is Inter | yes | same | as is |

The map card holds one image fill at each width (615 × 550 / 339 × 587 / 311 × 501): the map picture is a raster in the
frame (Paperback drew its map as SVG art). Read today, not in the frame: `terms`, `homeCaption`, `venueCaption`.

**Section 9 (2026-12-17):** every row above is done as written, the four *computed* rows on Paperback's answers (the user's
call): `120 mi`, the real pin count, the featured gig's city under its venue, and the venue's `↗` only for a gig with a link.
`MAP2_MIDCENTURY` holds the kicker, the heading, the tag, the list label and the two pills' words, read through `map2Seed`
(`MAP2_SEEDS`) by `sectionVm` and `fieldSeed`; `mapCueOf` rests the sample list on *Private wedding*; `status` and `chipLabel`
gained design 1, and `terms`, `homeCaption` and `venueCaption` left it. The raster is drawn as SVG, and the `●`, `→`, `↗`,
`+` and `–` are drawn.

### Copy · form — `208:23656` / `208:4186` / `208:7147`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `Book the act` | `eyebrow` | **no** (`{ Paperback: [1], '*': [] }`) | `book the act` · **case differs** | widen `in` + its own seed |
| `Let's make your night unforgettable` | `heading` | yes | `Let's make\nyour night unforgettable.` · a break and a full stop | reseed (`FORM2_PAPERBACK.heading`) |
| `Replies within 24 hrs` · `Free, no-obligation quote` · `Covers 120 mi from Manchester` | `promises` | yes | same | as is |
| `Kai Mercer` | the name | — | — | computed |
| `DJ · Live band` | header `kicker` through `IDENTITY_READS.kicker.form` (`[0, 1]`) | yes | `DJ · Live act` | as is: Paperback kept the page's act type |
| `£1,200` · `from / event` | `price` · `priceUnit` | yes | same | as is |
| `★★★★★` (Inter) | drawn beside `bookings` | — | — | drawn shapes |
| `42 bookings` | `bookings` | yes | same | as is |
| `Event date` · `Event type` · `Your email` | `fields.label` | yes | same | as is |
| `dd / mm / yyyy` · `Wedding…` · `you@email.com` | `fields.placeholder` | yes | second row today `Wedding, party…` | widen `formFieldsSeed`; a `--ph` call for the hints |
| `Check availability` + `→` | `cta` | yes | `Check Availability` · case | reseed |

Pictures: **two photographs at 1440 alone** (431 × 260 and 318 × 260) and a round avatar at every width (56 / 46 / 39).
So `photo` (read) and `photo2` (Paperback `[1]`; **not** read by Midcentury: widen) are both drawn, at desktop only, as
Paperback's. Which field feeds the avatar disc (`image`, read at `[0, 1]`) was not traced. Read today, not in the
frame: `note` (`No charge to enquire`). `ringText` is Paperback's: this frame has **no ring**.

**Section 10 (2026-12-18):** every row above is done as written. `FORM2_MIDCENTURY` holds the eyebrow, the heading and the
submit's words, read through `FORM2_SEEDS` by `sectionVm` and `fieldSeed`; `eyebrow` and `photo2` gained Midcentury's design
1 and `note` left it; `formFieldsSeed` gives design 1 Paperback's card rows (`Wedding…`). The act type stays the page's
(`DJ · Live act`, Paperback's answer), the avatar disc is the form's `image` (the podcast desk), the stars and the `→` are
drawn, and the hints join at `--ph: 0.675` (the user's call).

### Copy · testimonials — `208:23750` / `208:4260` / `208:7218`

| Frame text | PB key | MC reads | Seed today vs frame | Action |
|---|---|---|---|---|
| `What clients say` | `eyebrow` | **no** (`{ Paperback: [1], '*': [] }`) | `what clients say` · **case differs** | widen `in` + its own seed |
| `Honest feedback from people who booked` | `heading` | yes | `Honest feedback\nfrom people who booked` · a typed break | reseed (`TESTI2_PAPERBACK.heading`) |
| `Real words from couples, planners and venues across the North West.` | `sub` | yes | same | as is |
| tiles `IK` · `S&T` (lit) · `P&S` | derived from `quotes.who`; the `&` kept by `amped` (Paperback design 1 only) | — | default `quotesSeed` gives Hannah L., Amara Okafor, … | widen `quotesSeed`, `amped` and `testiRestOf` |
| **`Summer wedding`** (Space Mono 12 / 10 / 10, over the quote) | **none**: Paperback's frame has no such line, and its layout 2 does not draw `quotes.when` | `quotes` yes | `quotes.when` of that review is `Reviewed 3 weeks ago` | **new**: draw `quotes.when` with a Midcentury seed, or a new column. Only the lit review's line is visible, so the other two rows' words are unknown |
| `“Our dance floor was packed from the first song to the last. Absolutely made the wedding.”` | resting `quotes.quote` | yes | Paperback's seed row 2 | widen `quotesSeed` |
| `S&T` (card), `Sarah & Tom`, `Bride & Groom` | derived; `quotes.who`; `quotes.role` | yes | same | widen `quotesSeed` |
| `Book now` + `→` | `cta` | yes | `Book Now` · case | reseed |

**No `★★★★★` text here** (Paperback's card has one, through `stars`). `stars` is read today (`[1, 2]`): not in the
frame unless drawn as vectors (not checked). No ring: leave Midcentury out of `ringText`. No image fill.

`Summer wedding` and `quotes.when`: `data.js`'s `EYEBROWS.Midcentury` comment says the layout-1 testimonials' line *is
the review's `when`*, so `when` is the precedent for this line; the seed word differs (`Reviewed 3 weeks ago`).

**Section 11 (2026-12-18):** every row above is done as written, and `Summer wedding` is the review's `when` (user call),
the other two rows seeded `Awards night` and `Autumn wedding` (user call: our words). `TESTI2_MIDCENTURY` holds the line,
the heading and the button's words and `QUOTES2_MIDCENTURY` the three reviews, read through `TESTI2_SEEDS` /
`QUOTES2_SEEDS` by `sectionVm` and `fieldSeed`. No star is drawn as a vector either, so `stars` left design 1 for
Midcentury.

### Copy · footer — `208:23799` / `208:4307` / `208:7265`

The frame is Paperback's *Statement* footer. Midcentury has one footer design.

| Frame text | PB key (design 1) | MC reads (design 0) | Seed today vs frame | Action |
|---|---|---|---|---|
| `Kai Mercer` | the name | — | — | computed |
| `Let's make your night unforgettable.` | `statement` | **no** (`{ Paperback: [1], Midcentury: [], '*': [0] }`) | `Let's make\nyour night unforgettable.` · a typed break | `FOOTER_DESIGNS.Midcentury = [0, 1, 0, 0]`; `statement` → `Midcentury: [1]`; seed gate |
| `About` `Top Tracks` `Media` `Repertoire` / `Shows/coverage` `Pricing` `Enquiries` `Reviews` (two columns, read down) | `links` | yes | `footerLinksSeed('Midcentury')` is `The Story`, `Repertoire`, `Pricing`, `FAQ` · differs | a design-1 seed (Paperback's eight, with `Shows`, its QA label, where the frame says `Shows/coverage`) |
| `Book now` + `→` | `cta` | yes | `Book now` · same | as is |
| `© 2026 Kai Mercer` | `copyright` | yes | same | as is |
| `A JustPay Product` | literal (`vm.footerCredit`) | — | not resolved here | check the literal at the new design |

Read at design 0, **not in the frame**: `exploreLabel`, `socialLabel`, `socials`, `guestLabel`, `guestPlaceholder`,
`guestCta`, `regionLabel`, `region`, `showBadge`. Each needs `Midcentury: [0]` (or stays there) once a second design
exists. Paperback's `ringText` (`NOW BOOKING • WEDDINGS • CLUBS •`) has no counterpart.

**Section 12 (2026-12-18):** every row above is done as written. `FOOTER2_MIDCENTURY` holds the statement and the button's
words, read through `FOOTER2_SEEDS` by `sectionVm` and `fieldSeed`; the links' design-1 seed is
`footerLinksSeed('Midcentury', 1)`, the shared eight with `Shows`; the credit at this design is the shared literal
`A JustPay Product`, as the frame types it (design 0 keeps `A JustPay product`). The fields read at design 0 alone
already carried `Midcentury: [0]`; `showBadge` stays there, since the frame's clay disc is art (user call).

---

### Copy · flags

#### (a) Texts one template's frames have and the other's do not

**Midcentury only**
- Bio: `■ Three kinds of night` (an eyebrow).
- Testimonials: `Summer wedding` (a line over the quote).

**Paperback only** (so these Paperback-only keys should *not* gain Midcentury)
- Header: `hello!` (`faceNote`); the `MOST BOOKED • MOST BOOKED •` ring (`badgeText` / `badgeMode`).
- Bio: the cards' numerals `1` `2` `3`; `See pricing ↗` (`cta`).
- Repertoire: `240 songs · requests welcome` (`countNote`); `★ Most requested` / `★ Top` (`mostLabel`); the rows' `+`.
- Pricing: a `✓` before each feature.
- Form: the `FIVE-STAR HOSTS • REVIEWED •` ring (`ringText`); a `✓` before each promise.
- Testimonials: `★★★★★` (`stars`); the same ring (`ringText`).
- Footer: the `NOW BOOKING • WEDDINGS • CLUBS •` ring (`ringText`).
- Media: the `✦` before `top tracks`.

Everything else is in both, at the same widths: the same drops at 768 (`Media`, `Pricing` leave the bar) and at 390
(the bar's links and `Book now`, `Follow`, the fourth video, `MTV`, `Packages` / `Enquire`, the labels row, `From`,
the slot arrows, the long weekday).

#### (b) Wording differences for the same slot

| Slot | Paperback frame | Midcentury frame |
|---|---|---|
| bio heading | `One DJ, three kinds of night.` | `One DJ. Three rooms.` |
| media eyebrow | `✦ top tracks` | `Top tracks` |
| media list label | `● popular` | `● Popular` |
| pricing eyebrow | `pricing` | `Pricing` |
| map kicker | `travel radius` | `Travel radius` |
| form eyebrow | `book the act` | `Book the act` |
| testimonials eyebrow | `what clients say` | `What clients say` |
| media heading | `Five worth your ear`, no break | `Five worth\nyour ear` at 1440 and 390 |
| pricing badge | a ring, `MOST BOOKED • MOST BOOKED •` | flat text `Most booked` |
| pill arrows (Book now, Enquire, Follow, Venue link, Get directions, Check availability) | `↗︎`, Inter | `→`, Space Mono |

Paperback's lower-case script lines are sentence case here, so three Midcentury seeds differ from the `*2_PAPERBACK`
tables by case alone (`listLabel`, form `eyebrow`, testimonials `eyebrow`; map `kicker` and pricing / media `eyebrow`
already resolve to the frame's case for Midcentury). Identical in both: nav labels (`About`, `Tracks`, `Media`,
`Shows`, `Pricing`), `Menu`, `Follow`, `View all ›`, `View list ✕` / `Gallery ✕`, the calendar's `→` (Inter in both),
the map's `↗︎` after venues and `Expand view`, the footer's eight links and `Shows/coverage`.

#### (c) Seeded titles the frame itself cuts with an ellipsis

The characters are whole in every node; the cut is `textTruncation: ENDING`, one line. Read off renders of the blocks.

| Width | Drawn | Whole |
|---|---|---|
| 1440 | `Search songs or artist…` | `Search songs or artists…` (the placeholder; its own `…` is typed) |
| 768 | `Search songs or artist…` | same |
| 768 | `DON'T STOP ME NO…` | `Don't Stop Me Now` |
| 768 | `GET LUC…` | `Get Lucky` |
| 768 | `HIDDEN WAREHO…` | `Hidden Warehouse ↗︎` (the arrow is cut with it) |
| 768 | `THE DEAF INSTITU…` | `The Deaf Institute ↗︎` (likewise) |
| 390 | `DON'T STOP ME…` | `Don't Stop Me Now` |

The setting is also on `Mr. Brightside`, `Don't Stop Me Now`, `Sex on Fire` (1440) and `Amy Winehouse`, `Uptown Funk`,
`I Wanna Dance` (390), all of which draw whole. At 390 the search placeholder draws whole.

#### (d) Glyphs that are markup, by the font the frame sets them in

- **Inter** (no loaded face holds them: drawn shapes, as Paperback's): `▶︎` (media, video, gallery), `★★★★★` (pricing,
  form), `✔︎` (the video byline), `⚡︎` (pricing's second perk), `↗︎` (after the map's venues, Inter Bold; after
  `Expand view`, Inter Regular), `+` and `–` (the map's zoom), and the calendar's `→`.
- **Space Mono** (Midcentury's own loaded face, so type could set them): the pills' `→`, `●`, `■`, `⌕`, `↻`, `✕`, `↓`,
  `›`, the pager's `←` `→` `…`, `⛶`. Whether Google's Space Mono subset holds each glyph was not checked.

### Copy · not determined

- Whether pricing or the testimonials draw ticks or stars as vectors: only text nodes and image fills were read.
- Which field feeds the form card's avatar disc.
- The `when` line of the two reviews the frame does not show.
- The code's repertoire search placeholder and footer credit literals at Midcentury's design 1.
- Caps: none measured. Paperback's plan found three frame strings over the placeholder caps (the calendar heading, the
  video title, a track title); the same strings are here.

## Session 0 — the foundation

This session touches no section's layout code. It opens on **calls 1–4** (one `AskUserQuestion`, four questions, the
recommended answer first in each), then:

1. **Seats.** Confirm the table above on the nodes (one `use_figma` walk, `figma-use` loaded) and settle the header's 9
   against the theme's own 1; read every nested card's ground and ink onto a scheme or a named literal; write
   **`SCHEMES_OF.Midcentury[1]`** and its comment. Check `seatScheme` gives no Midcentury section a `vm.seamAbove`
   (the key is Paperback's alone) and that a Paperback section under a Midcentury-shaped seat is not a case (one theme a
   page).
2. **The gate and the names** (call 1): `s.v1 && s.midcentury`, `Midcentury<Cat>2`, `MC2_` tables, the `vm.pad` arm
   (an empty `MC2_STAGES` set each section joins when it draws a stage), `vm.heroH` at design 1 left as it is until section 1.
3. **The footer row** (call 3): `FOOTER_DESIGNS.Midcentury`, the names, design 1's caps carried from design 0 until
   section 12 measures them (**audit by hand that every Midcentury footer cap, `in` row and seed resolves at design 1**:
   a spec written as a number or a one-entry array reads differently at index 1), the placeholder drawn at design 1
   until section 12; prove the picker, the setup cards and the panel as Paperback's session 0 did.
4. **The nav default** (call 4): `navModeDefault` at Midcentury's design 1.
5. **The widened rows' audit.** List every `Paperback: [1]` row, per-design seed table, repeater seed / column / rest
   function and ledger prefix the copy map names, and say for each what widening needs (an `in` entry, a `chars` /
   `count` / `cols` row of Midcentury's, a seed arm, a `Midcentury.1.<cat>.*` ledger row, a `findFieldNode` rank). **No
   row is widened in session 0** except what the footer row and the seats force: each section widens its own, so the
   panel never lists a field the placeholder does not draw. Write the list under *Settled in session 0*.
6. **Art** in `midcenturyArt.jsx` (pure SVG functions, no hook): what layout 1 lacks — **the three-shape trio** (is it
   `McMark` at a size, or another drawing: read the vectors), the two-shape mark (video), the **arch photo frame** and
   its clay block (CSS radius, or a clip), a play triangle and discs (`McPlay` exists), and the Inter glyphs as shapes: `★`, `✔︎`,
   `⚡︎`, `↗︎`, `+` / `–` (the pills' `→`, `●`, `■`, `⌕`, `↻`, `✕`, `↓`, `›` are Space Mono's in the frame: type, once the
   served subset is checked, open question 7), the map's drawing (parked for section 9). `McDome`, `McDots`, `McQuarter`, `McCircle`, `McTriangle`,
   `McArch`, `McArrow` exist.
7. **Photography** (call 5): the match table, `SEEDS.Midcentury.layouts[1]` single-slot rows (header, bio, the form's
   portrait); the list rows are their sections'.
8. **Before pictures**: `node scripts/shots.mjs mc-l2-before 9 1 desktop` (and `tablet`, `mobile`) into the scratchpad,
   and the frames' screenshots beside them.

**Verification for session 0:** the two-server digest — **themes 0–8 zero rows (Paperback `arch=1` included), Midcentury
`arch=0`, `2` and `3` zero rows**, the Midcentury `arch=1` rows that move each named (the new seats, the re-seated
photographs, the footer's design 1, the nav default), **and the header's `arch=5`, which folds onto design 1**; the video
at every `arch` unmoved (its seat waits for section 4); the builder opens, picking Midcentury and each setup card does not throw, card 2
renders twelve sections at three widths; `npm run build`; `limits.mjs footer --themes=9 --seeds`.

## Midcentury layout 2's visual language

What every section session may use, so the sections agree (re-measure each):

- **Full-bleed colour bands with straight seams**, in nine grounds; cards are flat squares on another scheme. No
  shadow, no keyline card, no tilt but the fan's.
- **Flat geometry as decoration**: discs, quarter-discs cut by a card's corner (the header's two cards, the
  testimonials card), domes hanging from or standing on an edge (media, calendar), an arch standing on a band's foot
  (pricing), dot grids (header, media, form), the trio beside eyebrows, a triangle. All `midcenturyArt.jsx`.
- **Type**: League Spartan Bold capitals for heads, titles and numerals (a CSS transform over uncased copy); Space Mono
  Regular for everything else, down to 8–10 px in the narrow frames (check each against the 390 canvas before taking
  the frame's size: a floor is a section call, not a silent change).
- **Buttons**: square, a `→` after the label; rust-filled on light and navy grounds, outlined on rust (pricing) and for
  secondary actions. `MidcenturyPill` already draws both.
- **Chips and tags**: square, 1 px outline or a flat fill. **Discs** only for play, avatars, arrows, bullets, zoom and
  alternate date tiles.
- **Rules**: 1 px, navy on cream, cream on navy and brown; the bio's block bordered in `grid/line`, its cells ruled by the clay
  ground through 1 px gaps (section 2).

## Per-session procedure

Paperback layout 2's (its *Per-session procedure*), with `Paperback<Cat>2` read as **`Midcentury<Cat>2`**, theme 6 as
**theme 9** and these changes:

1. Read the files above, the section's rows in *The frame's copy, mapped*, the `FIELDS` rows they name, **the layout-2
   seam the section hands over** (the section's `s.v1` branch: its hooks and live state) **and `Paperback<Cat>2`**, the
   one tree already standing on that seam: its `g`, its seeds and its ledgers are the pattern.
2. `get_metadata` and a screenshot of **the section's three nodes** (the narrow media is three blocks; the calendar's
   desktop band is `208:23433`); load `figma-design-to-code` and run `get_design_context` on all three; read sizes,
   fills, bound names, rotations and the nested-mode nodes off the nodes (`use_figma`, `figma-use` loaded). **Ask the
   section's call** (6) with the numbers in hand. Write the verdict under *Seen at planning time* before code.
3. Widen the section's rows (the session-0 audit's list), write its `<CAT>2_MIDCENTURY` seeds, implement
   `Midcentury<Cat>2` after the seam (the stage pattern), set the keyboard rings' custom properties on every live
   control.
4. **Verify**: the harness at `theme=9&arch=1` (`preview.html?cat=…&arch=1&theme=9&w=desktop|tablet|mobile`, `&live=1`),
   numbers by `getBoundingClientRect()` against the frame, every control in its active, idle and refused states, the
   artist's longest content, and the probe recipe at layout 2: `reach.mjs 9`, `limits.mjs <cat> --themes=9 --designs=1`
   then `--check` and `--seeds`, `inline-probe` / `photo-probe` / `focus-probe` with `--theme Midcentury --layout 2
   --cat <cat> --width 1440,768`, and the two-server digest: **themes 0–8 zero rows, Paperback `arch=1` among them;
   Midcentury `arch=0,2,3` zero rows**.
5. **Redo the section's stale design-1 records**: its Midcentury `in` rows at `[1]`, its caps at index 1 (today Lime's
   twins' or the `specAt` fallback's), its `Midcentury.1.<cat>.*` ledger rows.
6. Record the section in its `notes/<section>.md` (*Midcentury · layout 2*) and here under *Conventions → Settled in
   section N*, with a *For the user* list of what it decided unasked. Commit when asked; set the row's Status.
7. **Stop and hand off** (`handoff-prompt-on-finishing`): print the next unit's prompt, filled in.

Do **not** refresh the root `index.html` per section.

## Session 13 — the proofs

Layout 1's session 12 at layout 2, on the whole page (setup card 2), one probe at a time on a server of the session's
own: `reach.mjs 9`; `limits.mjs --themes=9 --designs=1` with each section's recorded flags, `--check`, `--seeds`; the
`specAt` fallback recount for Midcentury; `inline-probe --theme Midcentury --layout 2 --width 1440,768 --check`;
`focus-probe … --prime --check`; `photo-probe` `--check`, `--blank` and `--drop`. The fan's two turned cards are the one
tilted case (`placeBox`, `photoBox`).

## The end-of-pass sweep

1. **One whole-page published check** on setup card 2: Publish → Open, every nav link, the pinned bar, the menu at 768
   and 390, Book now, every control of every section, the page with the unplayable video dropped (the media then meets
   the repertoire: both cream) and with it playing, a 1920 window, the keyboard.
2. **Setup cards 1, 3 and 4** still render and publish; card 1 is byte-identical.
3. CLAUDE.md (the Midcentury paragraph: layouts 1 and 2 designed; the footer's two designs; `limeTree` / placeholder
   wording), `notes/templates.md` (*Midcentury · layout 2*), each section's `notes/` file, `plans/CONVENTIONS.md`
   (group K's column for Midcentury, and a group of its own only for rows three sections met), `plans/README.md`.
4. **Refresh the root `index.html` and `published.html`** (CLAUDE.md, *Commands*), the two-build digest, and say what
   the file grew by (from 17,253,013 bytes).

### The sweep — the record (2026-12-18)

*(On `midcentury-layout-2` off session 13's `a0d3b7c`; `origin/main` fetched first, still `bd1130c` and an ancestor. Steps 1 to 3 on a
Vite server of the sweep's own (port 5211), step 5's digest and the shipped-file check on a static server at the repo root (port 8973),
each stopped by its pid; no worktree was made. **No check failed and no code changed** but one comment (over `specAt`, `data.js`), so
there was no audit and no two-server digest. The walks are scratch scripts in the job's temporary folder (`walk.mjs`, `extras.mjs`,
`focusbox.mjs`, `vid2.mjs`, `bd-settle.mjs`), not committed; every output went to a file.)*

**1. The whole-page published check, setup card 2.** Publish → Open, a fresh tab per width, at 1440, 768, 390 and 1920, by real clicks
and key presses. **No console error and no warning at any width.** (The walk's own listener logged failed requests for the sample
mp3s: a track switched or paused aborts the load in flight. The `<audio>` element itself played, below.)
- **The page** (`page-check.mjs Midcentury 1`, then `walk.mjs`): 0 errors, 0 warnings, the tab's title `Kai Mercer`, its address
  `/published.html`, 11 sections (the seeded video has no YouTube link, so the published page drops it, JP-162). Heights at 1440
  900 · 856 · 838 · 903 · 807 · 803 · 900 · 900 · 823 · 878 · 503; at 768 1024 · 1229 · 1763 · 860 · 569 · 879 · 837 · 860 · 860 · 833
  · 781; at 390 845 · 918 · 1431 · 654 · 437 · 936 · 701 · 1289 · 696 · 902 · 700. No sideways overflow at any of the four widths.
- **The video dropped and playing.** Dropped, the media (cream `rgb(242, 234, 220)`) meets the repertoire (the same cream) with a
  straight seam. With YouTube links patched into the video's five rows before publishing, the page has 12 sections, the video on clay
  between them (902 / 1088 / 1108 tall), and every other height is unchanged. Its stage and each row, pressed by name, mount
  `youtube-nocookie.com/embed/<id>?autoplay=1&rel=0` (five at 1440, four at 390, the last by Enter); the walk blocked YouTube's hosts,
  so no video was seen to play. The one console warning of those runs is Chrome's *Allow attribute will take precedence over
  'allowfullscreen'*, the embed's.
- **Every nav link.** At 1440 and 1920 the hero's bar draws nine links, Book now and *Enquire about a date*; each lands its section
  within 0.5 px of the pinned bar's foot (largest miss 0.47 at 1440, 0.49 at 1920). At 768 and 390 the bar is the name, Book now and
  `Menu`: `Menu` opens ten (Book now and nine links) in flow above the hero, the pill in its seat reading `Close`; each link lands
  within 0.4 px of the pinned bar's foot and closes the menu, and `Close` closes it.
- **The in-page links** land the same way: pricing's *Enquire about this set*, the calendar's tabs and its four row
  arrows (no arrow at 390), the testimonials' Book now, the footer's eight links and Book now. 35 landings read at 1440, 36 at 768, 34 at 390.
- **The pinned bar.** At the top it is `inert` and hidden; scrolled, it shows, and `scroll-padding-top` is its height (76.95 / 66.58 /
  52.38; 76.94 at 1920, where it spans the window). At 1440 and 1920 its nine links and Book now land; at 768 and 390 its `Menu`
  (`aria-expanded`, `aria-controls="encore-pin-menu"`, the pill reading `Close`) opens nine links under the bar, each lands and closes
  it, and its Book now lands the form. **JP-252 holds**: tabbing through its controls (ten at 1440, two narrow) from `scrollY` 3000 never
  moved the page.
- **1920**: no sideways overflow; every root is 1920 wide at x 0 and paints its own ground edge to edge; the bar, the cards and every
  stage keep the 1440 column (the picture, looked at whole); the bio's clay shows either side of its grid (section 2's open call).
- **Every control of every section**, at all four widths:
  - the media's five list rows play and pause their own track, and the fan's three cards play (a real `<audio>`, `paused: false`): the
    outer cards step to the neighbouring track, the middle one pauses and resumes;
  - the repertoire's chips filter (`All` already lit does nothing), its search finds (`Vale` → `1 song`) and empties (*No songs match
    that.*), its pager goes to page 2 (songs 11 and 12) and back;
  - the gallery's four tiles change the large photo (390 has one gallery tab stop, its label), and *View list* opens the viewer on the picked photo
    (`5 / 7`), which takes ArrowRight and ArrowLeft, wraps, steps by its two buttons, and closes on Escape, on *Close* and on the
    backdrop, restoring the page's overflow; Escape hands the focus back to the label that opened it (`View every photo`);
  - pricing's three pills switch the package (£450 · £1,200 · £1,200; `Most booked` on *The Wedding Set* alone);
  - the calendar's rows pick and unpick (the cue back to the first row), and a row's arrow lands the form;
  - the map's four venue rows feature their gig, its five pins do the same, and its zoom steps 1.25 · 1.5625 and back to 1 (one more
    *Zoom out* gives 0.8); *Get directions* and *Expand view* are `target="_blank"` Google Maps links; *Venue link* is a span with no
    address (section 9's open call);
  - the form refuses an empty email (`aria-invalid`, the 2 px `rgb(170, 68, 24)` underline, the focus on the box, *Enter a valid email
    address.*), and a filled one builds `mailto:bookings@kaimercer.co.uk?subject=Enquiry&body=Event date: 24/07/2027 / Event type:
    Wedding / Your email: …`, then shows *Check your mail app*, whose *Write another* restores the three boxes with their values;
  - the testimonials' three tiles switch the quote.
- **The keyboard.**
  - Tab from the top: **65 stops at 1440 and 1920** (header 11, repertoire 9, gallery 5, pricing 4, calendar 11, map 8, form 4,
    testimonials 4, footer 9), **57 at 768** (header 3) and **47 at 390** (gallery 1, calendar 5); with the video playable **70, 62 and
    51**. Every stop draws a ring and is on screen when focused. The rings are the sections' own (`.hv-focus`, navy on light grounds and
    cream on dark; the form's `.hv-field`; the search's `.hv-search` wrapper), **except the bar's links and Book now, the hero's pill and
    pricing's pill, which take the browser's default ring** (section 1's *Left for the sweep*: left as found). The walk met no
    pinned-bar stop from the top; the media's fan and list have none (section 3).
  - Enter and Space each work every `role="button"`: the repertoire's chips, the gallery's label and tiles, pricing's pills, the
    calendar's rows, the map's venues and zoom discs, the review tiles; the focus stays in the section after each.
  - Enter on the form's submit hands the focus to *Write another* (ringed), and Enter there hands it back to *Event date*.
  - At 768, Enter on `Menu` opens the menu with the focus on `Close`, its links ring in navy (2 px), and Escape closes it and returns
    the focus to `Menu`; the pinned bar's `Menu` does the same without moving the page.

**2. Session 13's carried items, in the published tab** (a fresh Publish per state, the footer's `c` or the page's sections patched in
the editor's state first; read at 1440, 768 and 390).
- **A footer link with a web address, followed**: a schemeless `instagram.com/kaimercer` prints `https://instagram.com/kaimercer`,
  `target="_blank"`, `rel="noopener noreferrer"`, and a click opened a new tab on Instagram while the published tab stayed where it
  was; a `mailto:` row keeps its address with no target; a `javascript:` row and a row aimed at *Nothing* print their label with no
  `href`.
- **The over-cap Statement footer**: the statement clamps at a word with `…` (`LET US MAKE YOUR NIGHT COMPLETELY AND…`), each link
  (`A very long footer…`), the button and the small print likewise; the footer keeps its seeded height (502.95 / 781 / 700.02),
  nothing leaves the column and the page does not overflow.
- **The emptied Statement footer** (statement, links, button and small print all empty): it prints the name and `A JustPay Product`
  alone, at the seeded heights, with no link.
- **The page with its target sections removed** (the bio and pricing): nine sections; the footer prints the six links that still have
  a target, at its seeded height at all three widths, and the 1440 bar drops the same two. (The narrow menus were not opened on it.)
- **The Guest list footer on a card-2 page with every section on it** (footer `arch` 0): cream, layout 1's block (*About* with three
  links and a plain `FAQ`, *Connect*, *Region*, the guest list's box and `Subscribe`, `A JustPay product`), 412.38 / 751.89 / 982.73
  tall, no overflow; the picture at 1440 was looked at.
- **A 33-character name with no typed small print**: at 390 the footer is **711.02 tall against the seeded 700.02**, the harness's
  number; the name sets on two lines there, the derived `© 2026 Kai Mercer and the Night Selector` on
  two beside the credit, and nothing leaves the column. At 1440 and 768 the name and the line are one line each and the height is the
  seeded one.
- **The link that drew dimmer under a resting pointer**: reproduced and explained. `index.css` has `a:hover { opacity: .72 }`, for
  every template; the link under the pointer reads `opacity: 0.72` and `:hover`, the other eight 1, at 1440 and at 390. Not a fault.
- **The panel's focus box on a turned fan card**: focusing *Edit artwork for track 2* and *for track 4* (the fan's outer cards while
  track 3 is cued) draws the box as the card's own box padded 5 px and turned by the card's matrix (`0.992546, ∓0.121869`): its
  bounding rectangle is 163.89 square round the card's 152.74 at 1440 and 321.56 round 310.42 at 768, offset 5.57 px each way, the
  padding turned. The middle card's box carries no transform. Tracks 1 and 5 draw no box (the fan does not show them). One picture
  opened (1440, the left card): the blue box lies on the turned card.
- **`photo-aspect --theme Midcentury --layout 2 --width 1440,768,390 --check`**: **PASS**, 23 `ok` and 4 *not drawn* (the
  form's `photo` and `photo2` at 768 and 390), no fallback.

**3. Setup cards 1, 3 and 4** (`page-check.mjs Midcentury 0,2,3`): each publishes eleven sections in its own order with no console
error (cards 3 and 4 log headless Chrome's WebGL warnings, from the real map). Card 1 got the script's full walk: its ten bar links
land, the media plays, the form builds its mailto, the 390 burger's ten links land and close, no overflow at 390. **Card 1 is
byte-identical**: the two-build digest's `CARD=0` walk, below.

**4. The docs.**
- CLAUDE.md: the root `index.html` line and `photos/` (127 files, ~9.9 MB); the Midcentury paragraph (layouts 1 and 2 designed, row 1
  of `SCHEMES_OF.Midcentury`, the caps, `OWN_BAR` feeding cards 3–4, and a new *Layout 2* passage); the `--ph` paragraph (a sixth set,
  the form's 0.675); the sticky cards; the sticky-nav and header-bar bullets (`MidcenturyBar2`); the focus-box ranking (`listHeading`,
  `followCta`, `dateLabel`) and its record; the inline editor's largest-type rule, its `INLINE_HEAD` map sentence and its record; the
  `data-markup` counter; `PHOTO_HEAD` and the photo record; the Preview bullet and the `s.live` list (the layout-2 viewer); the video
  and the footer in *Layout folding*; the `.hv-focus` list and the *Accessibility* paragraph; `specAt`'s count (8); the header `in`
  paragraph; the notes table's `kinds`.
- `notes/templates.md`: the Midcentury paragraph's stale *Only layout 1 is designed*, a new overview *Midcentury · layout 2* ahead of
  its thirteen blocks, and *Midcentury · layout 2 · The sweep*. The eleven sections' notes already carried their *Midcentury · layout
  2* entries; four stale layout-1 lines were corrected (`notes/footer.md`'s *one design*, `notes/testimonials.md`'s and
  `notes/templates.md`'s *Layouts 2–4*, `notes/form.md`'s caps line).
- **Not brought up to date**: `notes/list-editors.md` and `notes/photography.md` have no *Midcentury · layout 2* entry; what they say of
  Paperback's layout 2 (the per-design repeater seeds, `SEEDS.<T>.layouts[1]`) holds for Midcentury's through the same mechanisms.
- `plans/CONVENTIONS.md`: group **K**'s fourth column (eleven of its thirteen rows; no slanted seam, no Bricolage), a new group **L**
  (seven rows, each met by three sections or more) and the preamble paragraph. `plans/README.md`: the layout-2 row and tree line closed.
- `README.md` (not on the sweep's list): the file count, the build's size, and Midcentury's paragraph and summary line. **Its Paperback
  paragraph still describes layout 1 alone**, as Paperback's sweep left it; not touched.
- **The `specAt` comment** (`data.js`, the one source change): Midcentury reaches the fallback chain for the 8 specs session 13 counted.
- **`midcentury2-street.jpg` is imported** (`photos.js:151`, since section 4; the video's and the gallery's rows seat it), so it stays;
  `photos/` is 127 files, 10,376,479 bytes.

**5. The refresh.** `npm run build` and `npm run build:standalone`: clean. The two-build digest (`build-digest.mjs` in a scratch copy
that waits until two reads 600 ms apart agree; the root `index.html?v=old` against `source/dist-standalone/index.html` from one
origin, the eight walks one after another, `UNSETTLED` 0 in all, the modal offering four cards on all ten templates on both sides):
- **`CARD=1`** (setup card 2): 31 files a side, **three differ, Midcentury's desktop, tablet and mobile and nothing else**: the
  layout-2 page, 12 roots a width, 844 / 786 / 735 rows against the placeholder's 683 / 678 / 687. **Themes 0–8: zero rows, Paperback's
  `arch=1` among them.**
- **`CARD=2` and `CARD=3`** (setup cards 3 and 4): 31 files a side each, **zero differ**: Midcentury `arch=2, 3` zero rows.
- **`CARD=0`** (setup card 1): **zero differ between the old build and the new**, Midcentury's `arch=0` included, on the second walk
  of the new build. The first walk of the new build differed from the old in 18 files (themes 0, 1, 2, 3, 5, 6 and 8; one to 32 rows a
  file, the row counts equal), every difference a 0.1 px text width; a second walk of the *same* new build differed from the first in
  the same 18 files and equalled the old build's first walk byte for byte in all 31. So the 18 were that one walk's noise. A second
  walk of the old build differed from its first in one row (Midcentury's tablet footer, 276.8 against 276.9), the same kind.

Then `cp source/dist-standalone/index.html index.html` and `cp source/public/published.html published.html` (unchanged: `cmp` equal
before the copy). **The root `index.html` is 18,005,758 bytes, 752,745 more than the 17,253,013 Paperback's sweep left** (CLAUDE.md's
line updated): the five `midcentury2-*` photographs (473,365 bytes raw, about 631,000 inlined) and the twelve trees. **The shipped file,
published** (`page-check.mjs Midcentury 1,0` against the served root): setup card 2 opens `/published.html` with 11 sections at step
1's heights at 1440 and 390, its eleven bar links, nine in-page links and nine footer links land, the media plays, the form builds
its mailto, the 390 menu's ten links land and close, no overflow, no console error; setup card 1 publishes its eleven sections.

**Not observed**: a touch screen; a screen reader; a real mail handler opening; a YouTube video actually playing (its hosts were
blocked; the embed's address was read); a browser other than headless Chrome; the tab under `file://`; Shift+Tab; a long page (more
gigs or songs than the seeds; the repertoire's two seeded pages were paged); the controls of setup cards 3 and 4 (render and publish
only); the removed-target page's narrow menus; the playable-video page at 1920; the hover and focus-box pictures at 768 (measured
only); the canvas at widths other than 1180 / 768 / 390.

**For the user** (seen at the sweep, none changed):
1. **The bar's links and Book now, the hero's pill and pricing's pill take the browser's default focus ring**, where every other
   control of the page draws the template's (navy or cream, 2 px). Section 1 left it for the sweep; the sweep left it for you.
2. **Pressing a video row leaves the focus on `<body>`** (read with YouTube blocked), by click or by Enter: a keyboard user starts
   again from the top unless the real embed takes the focus, which the walk could not see. Section 4's record says nothing of the
   focus after a press, so this is no failed check; group **L**'s hand-on rule (`CONVENTIONS.md`) would cover it if wanted.
3. **The map's *Zoom out* goes under the resting size** (0.8 after 1).
4. **A calendar row's arrow lands the form with its date box empty** at 1440 and 768: the picked row is not carried over (the arrow is a Book link, section 8).
5. **The keyboard reach** the sweep wrote into CLAUDE.md's *Accessibility* paragraph is the sections' own decisions where their
   *For the user* lists say so; keep, or take any back. The media's fan and list take no keyboard.
6. **`README.md`'s Paperback paragraph** predates its layout 2 (and its `photos.js` lines the 2026-12-16 counts): a README pass of its
   own, if wanted.

## Open questions

1. **The nested `Device = Mobile` nodes in the desktop master** (header 1, pricing 2, map 7, form 1): leaks or intent,
   per section.
2. **The five 860-tall tablet blocks**: a minimum height to honour (centred content, tall bands) or the import's
   artefact to drop. Paperback's sections met the same number; follow its answer unless the pictures disagree.
3. **The trio mark**: `McMark` at a small size, or a different drawing (its three fills differ by ground: clay / navy /
   rust on cream, clay / brown / rust on navy).
4. **The header's Scheme 9 against Scheme 1** (the same ground): which inks.
5. **`#808080`** on the map's strokes.
6. **The map's raster** (615 × 550 at 1440; re-cropped per width): what it holds that the vectors do not.
7. **Whether Space Mono holds `→ ↗ ● ■ › ✕`** in the subsets Google serves; whatever it lacks is drawn.
8. **The video's fold** (design 0 → 1) at Midcentury, and whether the layout-1 page's "no video" stance changes.
9. **The narrow frames' 8–10 px Space Mono**: taken as drawn, or floored.

## Conventions

### Seen at planning time

- Block ids, sizes, grounds, bound names, modes, faces, radii, rotations, dashes and image counts: the tables above.
- The frames print **no text in an svg ring** and no vertical type: every text is a plain run, so the inline editor's
  box needs no `placeBox` but on the fan (which prints none).
- The desktop bar's five links and the tablet's three are the frame's own selection of the nine sections; the footer
  prints eight.
- Paperback's keys are named in *The frame's copy, mapped*; where that map says *new key*, the section asks before
  adding it.

- **Section 1, the header** (2026-12-17): the three nodes agree with the planning table but for two things the pictures did not
  show: the frame's arch raster carries its own alpha (the arch is baked in), and the 390 frame is the only one with a `Menu`
  box, the 768 the only narrow one with Book now. The numbers are under *Settled in section 1*.

- **Section 2, the bio** (2026-12-17): the three nodes (`208:22924` / `208:3464` / `208:6489`) correct the planning table in four
  places. (1) **The rules are two colours**: the grid's 1 px inside stroke, `grid/line` `#D9C4A8`, is only the block's outer border;
  the 1 px rules *between* the cells are the grid's own clay fill showing through its gaps, at all three widths. (2) **The
  photograph is three framings**, not one: a tall 385 × 855 crop at 1440 (head to thighs), a wide 1532 × 1502 shot at 768 (head to
  pockets, with the street and the brick wall) and 388 × 484 at 390; session 0's `midcentury2-street.jpg` is the 1440 crop alone.
  (3) **The quarter is a top-left radius, not a true quarter, at 768 and 390** (74 with radius 74; 63.59 with radius 60; 51.8 with
  radius 48). (4) The grid is `1.1fr 1fr 1fr 1fr` over rows 158.77 / 694.22 at 1440 and one column of 750.97 / 136.67 / 3 × 111.77
  (482.42 / 156.62 / 3 × 90.98) below; the 768 head cell is 135.67 in its 136.67 row, the import's rounding. Every title and line
  binds `scheme/2/text2` navy, the clay cell's too; the eyebrow `text3` `#AA4418`. **Calls asked** (user, 2026-12-17): *the bio's
  seed is the wide fill*, a new file, cropped by a focus at 1440; *one or two cards keep their thirds at 1440 and the row closes
  with cream cells* (with none, three empty cream cells).

- **Section 3, the media** (2026-12-17): the seven nodes (`208:22955`; `208:3494` · `208:3500` · `208:3553`; `208:6521` · `208:6526` ·
  `208:6578`) correct the planning table in six places. (1) **The fan's cards are bare photographs**: no keyline, no radius, no
  shadow; the outer two are the middle's size less a step (181.42 / 278.56 / 210 against 203.19 / 311.98 / 235.2), turned ∓7° and
  18.9 / 29.4 / 17.3 lower than it. (2) **The dome is a bowl**: the `-180°` `Icon` is a half-disc with its flat edge up, hanging from the
  fan block's top edge at the right (108.85 / 129 / 105 wide), not a dome standing on anything. (3) **The head carries no trio and
  no bullet**: `Top tracks` is plain Space Mono at 85 %; the three-shape trio (`McTrio`, 52.82 × 16.02) stands before `● Popular`
  alone, and **the mark at the list's top-right is `McMark`** (stepped 24.82 / 23.58 / 19.86, a 73.23 × 24.82 box; 93.11 and 79 wide
  narrow), not the trio again. (4) **The list heading is 34 at 1440** (44 / 37 narrow), not 43; 43 / 55 / 47 is the row numeral.
  (5) **The play disc on the fan is `#D2541E` at 1440 and `scheme/5/box1` `#E36E3C` at 768 and 390**; the row discs are rust-filled
  with a white triangle on the lit row and a 0.75 / 1 / 1 px navy outline elsewhere. (6) **The narrow head's two texts sit under a
  nested Scheme 4 mode** and resolve `#15263A` where the desktop's are navy `#1E3348`. The bar is navy (`scheme/8/bg`), padded
  13.08 / 15.5 / 12.6, a grid `1fr 2.35fr 60.75` (`1fr 2.40fr 71.62` at 768; at 390 no rail: the words, an empty 86.88 seat, the
  clock); the rail 2.53 / 3.38 cream with a rust fill and a 10.13 / 12 rust knob; `1:38 / 4:55` at 33.8 %. Rows 95.27 / 122.07 /
  98.5 on a 0.72 / 0.92 / 0.96 navy rule, 4.33 / 5.51 / 5.74 apart; the 390 frame wraps two titles to two lines (69.38 title
  blocks). The heading's break at 1440 and 390 is typed in the node (`FIVE WORTH YOUR EAR` at 72 outruns the 659 column, but
  the column alone would break after `YOUR`; at 52 it sets 541 of 716 at 768). **Calls asked** (user, 2026-12-17, all as recommended, Paperback's four answers): *the sample page rests on
  track 3, as the bar* (row 03 lit, the fan's middle the desk photograph; the frame lights row 01); *the canvas clock is the
  frame's `1:38 / 4:55`*; *the shared plain titles seed the list* (not the frame's `(Original Mix)` / `(Edit)`); *a stored line
  that ends in a time is split*, the release under the title and the time in its column.

- **Section 4, the video** (2026-12-17): the three nodes (`208:23109` / `208:3639` / `208:6665`; one `use_figma` walk each,
  `get_design_context` on the desktop block, the tablet list `208:3672` and the mobile player column `208:6667`) correct the planning
  table in five places. (1) **The corner mark's quarter is the ground's own clay** (`scheme/4/bg` on `scheme/4/bg`), so only the navy
  arch and the rust disc show; it is `McMark` at 30 (1440: 20 off the foot, its right edge 45.5 off the block's) and at 21 (390:
  310.2, 1073.22); **768 draws none**: `208:3735` sits at y 1101.96 in a clipped 1088.26 block. (2) **The player has no gradient
  foot of its own but the bar's** (a black 80 % → 0 gradient, padded 40 / 22 / 16, 34.4 / 18.9 / 13.8, 28 / 15.4 / 11.2), and **the
  bar's three texts sit under a nested Scheme 7 mode and resolve `#15263A`**, nearly invisible on it; the rail is cream 4 / 3.38 / 3
  with a rust fill to 52 % and a rust knob 14 / 12 / 10. (3) **The player's height is the list's**: at 1440 the grid is `2.06fr 1fr`
  (886.69 | 431.31, gap 24), both columns stretched to 710.06 = 27 + 12 + 1 + 12 + 4 × 155.52 + 3 × 12, and the player takes what the
  14 gap and the 54 artist row leave (642.03); at 768 and 390 it is its own 585.06 / 599.73. (4) **The 768 list is two rows of two
  358 cells with no gap between the cells** (a 190 × 105 thumbnail, 12, a 156 text column), 10.3 apart, and **its thumbnails are
  4–5× close-ups**, the importer's raster of that width alone (Paperback's 768 too); 1440 rows are `1fr 1.55fr` at gap 14 (163.89 ×
  155.52 thumbnails), 390 three rows 129.94 × 89.97 beside 202.26 at 9.8. (5) **`Follow` stands at the artist row's top**
  (`items-start`), not its centre. Type: titles League Spartan Bold 28 / 24 / 20 (the stage's, 100 / 100.4 / 98 %), 28 / 24 / 20 (the
  list heading, 96 / 96.4 / 96 %), 20 / 17 / 14 (a row's, 110 / 111.3 / 110 %); Space Mono 12 / 10 / 10 for the byline (80 %), the
  release (80 %) and the views line (70 %), 13 / 11 / 10 for `View all ›`, 11 / 9 / 9 for the badge, 15 / 13 for `Follow`. Every ink
  on the clay is navy `scheme/2/text2` `#1E3348`; discs, badges and `Follow` rust with white. The rule is 1 px navy at 50 %. The play
  disc is 84 / 72 / 59, its top 253.31 / 232.81 / 246.36 down the picture. **Line boxes**: the blocks' heights sum from whole pixels
  at 1440 (the heading's 27) and from the stated percentages at 768 and 390 (23.13 and 19.19), as the media's.
  **Calls asked** (user, 2026-12-17, all as recommended): *Paperback's four answers as they stand* (five seeded rows, the first on
  the stage and the list the rest, three at 390; `meta` / `length`; the artist row follows the stage video; the transport bar on
  the canvas alone); *the clay tree everywhere*: `SCHEMES_OF.Midcentury[1].video` is 4 and `MidcenturyVideo2` draws every design-1
  video, on a layout-1 page too (Add section gives it `arch` 1; a stored `arch` 0 folds onto it), which is Paperback's answer (one
  tree, one seat); *the stage takes the frame's own fill*, a new `midcentury2-stage.jpg` (887 × 643), reopening call 5 A for this
  slot as session 0's item 2 proposed; *the bar's texts are cream*, not the node's `#15263A`.

- **Section 5, the repertoire** (2026-12-17): the three nodes (`208:23207` / `208:3739` / `208:6745`; two `use_figma` walks,
  `get_design_context` on the mobile filters `208:6750`) correct the planning table in five places. (1) **The table is not
  full-bleed at 1440**: its grid stands in a `−40` margin (`−33.73`, `−28`) with cells padded 40 (33.73, 28), so the rules run
  9 … 1431 at 1440 and past the block's clipped edges at 768 (−8.24 … 776.24) and 390 (−4 … 394); the centre rule is the left
  cell's right stroke, at 720 / 384 / 195. Each cell carries a 1 px top rule (0.98 at 768) and the grid a foot rule. (2) **The
  768 cut is the import's, the 390 cut is real**: the 768 titles' boxes hug a stale width (`DON'T STOP ME NOW` 164.74 where the
  string sets 166.6, `GET LUCKY` 84.33 against 85.7) in a column with 294.6 of room; at 390 the one seeded title over its column
  is `DON'T STOP ME NOW`, 137.2 in 117.8. (3) **Two 768 titles are 16, not 17** (`Superstition`, `Mr. Brightside`, at 116 %):
  the import's shrink, not taken. (4) **The search hint is at 80 %** (`208:23222` / `3755` / `6761`, opacity 0.8 on the navy),
  under a 1 px navy foot rule and beside a Space Mono `⌕`; 429.44 / 229.46 wide, full width under the chips at 390. (5) **The
  lit chip has no outline and is 0.2 / 1.54 shorter than its neighbours at 768 / 390** (24 against 24.2; 20.4 against 21.94): the
  import's, one height taken. Numbers: padding 96 / 49 / 95.08 (75.51 / 25.5 / 74.26; 58 / 24 / 58), gaps 18 / 15.2 / 12.6; the
  heading League Spartan Bold 48 / 40 / 34 in a 46 / 39 / 32 box; chips Space Mono 13 / 11 / 10 at 110 / 109.8 / 115.5 %, padded
  6 × 12 (5.1 × 10.1; 4.2 × 8.4), 28 / 24.2 / 21.94 tall, 8 / 6.77 / 6 apart; the search 46 / 39.22 / 34 tall, Space Mono 15 / 13 /
  12, gap 10 / 8.43 / 7; rows 103.77 / 109.15 / 74.37 (the 768 minimum says 108.85, the rows stand 109.15 apart), a number Space
  Mono 12 / 10 / 10 at 70 % in a 20 / 16.67 / 14 seat, 16 / 13.53 / 11.2, the title League Spartan Bold 20 / 17 / 14 at 110 %
  (109.1 % at 768) over 6 / 5.88 / 6 and the artist Space Mono 13 / 11 / 10 at 75 % in a 20 / 16.67 / 15 box; the pager seven
  equal cells 46 / 39.22 / 32.19 tall, 10 / 8.43 / 7 apart, Space Mono 15 / 13 / 11, the arrows navy with cream glyphs
  (`scheme/3/text2`), the current page rust with white, the rest a 1 px navy outline. Every ink is navy `scheme/2/text2`; no nested
  mode. **Heights sum from whole-pixel boxes at all three widths** (903 = 96 + 46 + 18 + 46 + 18 + 519.92 + 18 + 46 + 95.08;
  859.98; 653.77), not the stated percentages (903.08; 859.86; 654.04). **Calls asked** (user, 2026-12-17, all as recommended):
  *a long title wraps* to a second line (not the frame's ellipsis, not a smaller size); *the hint stays at the global 45 %*, not
  the frame's 80 % (layout 1's call again); *`All` leads the chips, lit at rest* (Paperback's answer; the frame draws three chips
  with `Wedding` lit); *the published page shows no count*: the list and pager change, the hidden status line announces it, and
  an empty result is a ruled row.

- **Section 6, the gallery** (2026-12-17): the three nodes (`208:23321` / `208:3854` / `208:6860`; one `use_figma` walk,
  `get_design_context` on all three) correct the planning table in four places. (1) **Nothing has a keyline or a radius but the
  disc**: the feature and the four tiles are bare photographs, clipped square. (2) **The grid is `1.42fr 1fr`** (772.86 | 545.14
  at 1440, 411 | 289 at 768, gap 24 / 16), and **the row's height is the feature's own content** (10 + 26 + 204.89 + 84 + 290.11 =
  615; 8.59 + 24.8 + 121.97 + 72 + 188.64 = 416), which the right column's head and tiles equal (63.81 + 12 + 539.17; 91 + 10.3 +
  313.69 is 414.99, a pixel short of the 416 its tiles end on at 492.29). 390 is one column: the photograph 342 × 286.02, 16.8,
  then the heading and `Gallery ✕` on one centred row (19 tall). (3) **The tiles overrun their rows**: each image is 264 (152)
  tall in a 263.56 / 263.59 (151.69) row, 12 (10.3) apart both ways, 266.57 (139.35) wide. (4) **The feature is 773 × 615 and the
  same photograph as the video's stage** (`midcentury2-stage.jpg`), cropped at the sides; the 768 and 390 fills are tighter
  crops of it. Paddings 96 / 49 / 96 (77 / 26 / 76.01; 58 / 24 / 57.18). The tag: `scheme/5/box1` `#E36E3C`, white `scheme/5/text2`
  Space Mono 11 / 9 / 9 at 120 / 126.7 / 126.7 %, padded 4 × 8 (3.4 × 6.9; 3 × 5.6), min 26 / 24.8 / 24 tall, 10 / 8.59 / 7 in from
  the photograph's corner. The disc: `scheme/5/box1`, radius 999, 84 / 72 / 59, its centre at **46 %** of the photograph's height
  at all three widths (282.89 / 615, 191.36 / 416, 131.56 / 286.02), an Inter `▶︎` at 30 / 26 / 21 in white. The head: `MTV` Space
  Mono 13 / 11 at 120 / 122.2 %, 6 over the heading, League Spartan Bold 44 / 38 / 20 at 96 / 95.5 / 96 %, +0.5 %, upper-cased (one
  line at 1440 in a fixed 328.75 box, **two at 768** in 208.89, one at 390); `View list ✕` (`Gallery ✕` at 390) Space Mono 13 / 11 /
  10 at 120 / 122.2 / 126 %, one text node, top-right (centred on the heading at 390). Every ink on the rust is navy
  `scheme/2/text2` `#1E3348`; no nested mode. **Heights**: 1440 sums from the stated percentages (15.6 + 6 + 42.24 = 63.84, the
  node 63.81; whole pixels give 64), 768 from whole pixels (13 + 6 + 72 = 91; the percentages give 92.02), 390 from whole pixels
  (58 + 286.02 + 16.8 + 19 + 57.18 = 437). **Calls asked** (user, 2026-12-17, all as recommended): *Paperback's four answers as
  they stand* (`View list` opens every photo full screen on the published page; the phone draws the one photo; the tag is a field
  and **the disc is drawn only while the gallery's YouTube link is set**, though all three frames draw it; the label is seeded per
  width); *the large photo is `midcentury2-stage.jpg`*, section 4's file, not the 445 px `midcentury-hero.jpg` session 0 matched
  and not a new fill; *the two 184 px tiles stay* (call 5 A; no new file); *a visitor's picked tile takes a 3 px navy ring
  inside*.

- **Section 7, the pricing** (2026-12-17): the three nodes (`208:23355` / `208:3889` / `208:6878`; one `use_figma` walk each,
  `get_design_context` on the desktop block) correct the planning table in six places. (1) **The arch is 1440's alone**: a 150 px
  rust arch at 90 %, `208:23383`, on the band's foot at x 547.19–697.19 inside the left column; the 768 and 390 frames draw none.
  (2) **The 1440 bullets are invisible**: 12 px discs filled `sem/inactive/bg` `#D2541E` on the card's own `#D2541E`; at 768 and
  390 they are white (`scheme/5/text3`), 8.72 and 8 px. (3) **The card's padding is 28 at 1440 and 51.02 / 39.6 at its head
  narrow** (21.02 / 19.6 a side, 19.95 / 19 at the foot), so the tag on its top-right corner (101 × 30, 75.88 × 24.42, 81 × 26;
  `scheme/8/box1` `#26405A`, white Space Mono 12 / 8 / 10) clears the first row there; at 1440 the tag's foot (126.5) is a pixel
  over the length line's top (127.5), which it stands beside, not over. (4) **The narrow blocks hold spare room at the foot**:
  the content ends at 772.42 of 860 and 809.8 of 898 under the node's own symmetric padding (67.16 and 58), so the 860 and 898
  are heights the content does not fill (20.42 and 30.2 over). (5) **The rule is an absolute node that drifts from its 1 px
  placeholder** (0.12 above it at 1440, 2.52 at 768, 5.72 at 390): white at 50 %, 1 / 0.87 / 1 px. (6) **The chips are 13 px at
  all three widths** (padded 6 × 12, 6.02 × 12.04, 5.2 × 10.4; 26 and 27 tall at 1440, the import's pixel), the first brown
  `scheme/6/bg` (`sem/tag/7/bg` under a nested `Scheme 2` mode) with white, the second clay `scheme/4/bg` with navy
  `scheme/2/text2`; `↻` is Space Mono's own run inside the first chip's text, `⚡︎` an Inter node. Two more nested modes, both
  `Device = Mobile` in the desktop master (the stars' frame `208:23371` and the plan name's `208:23391`): open question 1's
  leaks, the sizes read off the nodes (18 and 34). Layout: at 1440 a row of two 659 columns, gap 24, padded 96 / 49, the left
  column's 281 px of content centred in 611 (top 261) and the card absolute on the right, 610 tall, centred; narrow, the head
  (gap 13.52 / 12.6) over the card at 42.04 / 39.2. The head: `McTrio` (16 / 14.4 / 12.8, clay, **brown**, rust) 12 / 8.98 / 8.4
  before `Pricing` (Space Mono 14 / 10 / 10, clay `#DDA28C`), 12 / 8.98 / 8.4 over the heading (League Spartan Bold 56 / 42 / 39
  at 96 %, cream `scheme/3/text2`, two lines at 1440 and 390, one at 768), the quote (Space Mono 16 / 16 / 15, cream), the stars
  (Inter 18 / 14 / 13, clay, +12 %) 12 / 8.98 / 8.4 before `32 reviews · 4.9` (Space Mono 14 / 10 / 11, cream). The card (rust
  `scheme/5/bg`, every ink white `scheme/5/text2`, gap 12 / 8.98 / 8.4): a brown arch 20 / 17.99 / 16 and the length line (Space
  Mono 12 / 9 / 10 at 85 %) on one row; the name League Spartan Bold 34 / 25 / 24; the blurb Space Mono 15 / 11 / 11 at 155 /
  158.5 / 162 % (two lines at 390); the price League Spartan Bold 84 / 63 / 58 with `/event` (Space Mono 14 / 10 / 10 at 80 %)
  10.09 / 7.14 / 6.98 after it, 18.1 / 13.29 / 13.1 off the price box's foot; the rule; the features (Space Mono 15 / 11 / 11,
  rows 19 / 15 / 15 on a gap of 8 / 6.02 / 6, the bullet 10 / 7.5 / 7 before the text) in a column at least 274 / 187.52 / 192
  tall; the pill (253 × 48, 190.14 × 36.63, 198 × 40; a 1 px clay `scheme/5/inactive/border` outline, cream Space Mono 15 / 11 /
  12 and `→`, padded 20 / 15 / 14, gap 10 / 7.5 / 7). **Heights sum from whole-pixel boxes at all three widths** (the heading's
  lines 54 / 40 / 38, the quote's 21 / 22 / 20), not the stated percentages (53.76; 40.36; 37.64). **Calls asked** (user,
  2026-12-17, all as recommended): *Paperback's four answers as they stand* (the frame's plan seeded and ticked Featured, the
  card opening on the Featured package; a row of name pills under the chips, drawn with two packages or more, which costs the
  narrow blocks a row: about 879 and 936 against 860 and 898; the chips a `perks` list; a `length` column); *white bullets at
  all three widths*, not 1440's rust on rust; *`Most booked` a flat tag on `badgeRing`, on the Featured package alone*; *the
  arch at 1440 alone, behind the copy*.

- **Section 8, the calendar** (2026-12-17): the three nodes (`208:23433` / `208:3963` / `208:6950`; two `use_figma` walks,
  `get_design_context` on the desktop band, the tablet heading row `208:3977` and a mobile row `208:6963`) correct the planning
  table in six places. (1) **The sizes were the marks'**: the heading is League Spartan Bold **54 / 52 / 39** (two lines of 52 in
  a fixed 756 box at 1440, three of 50 in 533 at 768, three of 38 in 345.3 at 390); 65 / 46 / 35 is the date mark. (2) **The
  half-disc is a bowl and is not on the top edge**: a `-180°` `Icon` (flat edge up, `scheme/5/bg`), 79.2 × 39.6 at (1265.8, 39.6)
  at 1440, over the tabs; **at 768 it is at the foot right**, 75.69 × 37.84 at (662.31, 779.16), under the list; **390 draws
  none**. Both are absolute. (3) **The desktop band is a 0.9 import**: padding 86.4 / 49 / 85.5, gap 19.8, rows 129.6 on a 5.4
  gap. (4) **The lit row is 0.9 shorter than the others**: rust `scheme/5/bg`, min 129.6 (107.47; 98.68), no rule; the navy rows
  (`scheme/8/bg`) are 130.5 (108.5; 99.61) with a 0.9 (1; 0.93) cream foot rule inside, their content centred in the 129.6
  above it. (5) **Row 1 at 1440 is out of line**: its middle box is a fixed 736.2 where the others grow, so its price and disc
  stand 133.3 left of theirs (the disc at 1192.9 against 1326.2); the 768 frame lines all four up. (6) **Import wobble**: the
  amounts are 29 in two rows and 28 (at 102.9 %) in two at 1440, 21 and one 20 at 390, in one 29 / 28 / 21 box; the tabs' text
  boxes (133, 62, 54; 123, 57, 50) overrun their fixed frames (124.2, 58.5, 51.3; 118.62, 55.88, 48.88), so the drawn gaps are
  11 and 16 where the row says 19.8 (18.9), and `Enquire` ends 1.8 past the content's edge; the 768 labels are left-aligned in
  a 167 cell (the heading row is a grid `3.19fr 1fr`, gap 16) and their ink ends about 20 short of the right edge, where 1440's
  hug the right. Numbers: padding 86.4 / 49 / 85.5 (77 / 26 / 77; 53.99 / 22.34 / 53.44), gap 19.8 / 18.9 / 14.34; the kicker
  League Spartan Bold 27 / 25 / 20 in a 27 / 26 / 20 box; the tabs Space Mono 13 / 12 / 10 in a 15 / 14 / 12 box, 19.8 / 18.9
  apart, the `●` typed in the first tab's run; the rule 0.9 / 1 / 0.93 cream at 50 %; the labels Space Mono 12 / 11 at 80 % in
  a 14 / 13 box on the heading's foot; the list's gap 5.4 / 6 / 5.59 (a 416.11 minimum at 390, 1.83 over its rows); a row padded
  19.8 / 18.9 / 14.34 with gap 25.2 / 24.1 / 18.25: the mark 65 / 46 / 35 in a 225 / 215 column (at 390 it grows, 126.54), the
  weekday 25 / 24 / 18 over 5.4 / 6 / 5.59 and the kind Space Mono 12 / 11 / 10 at 80 % (a 45 / 43.52 / 35.37 box; the 390
  column a fixed ~90), `From` Space Mono 9 / 10 at 75 %, right-aligned, 5.4 / 6 over the amount (29 / 27 / 21 in a 29 / 28 / 21
  box), the disc 45 / 43 (navy-filled on the lit row, a 1 px cream outline elsewhere; an Inter `→` 16 / 15, cream). Inks: white
  `scheme/5/text2` on the rust row, cream `scheme/3/text2` `#F2EADC` everywhere else; no nested mode. **Heights sum from
  whole-pixel boxes at all three widths** (900.5 = 86.4 + 27 + 19.8 + 0.9 + 19.8 + 104 + 19.8 + 537.3 + 85.5; 701.49), but **the
  768 block clips**: its content sums to 838.67 in a fixed 837 frame (the stated percentages give 837.1). **Calls asked** (user,
  2026-12-17, all as recommended): *Paperback's four answers as they stand* (the tabs are links, three seeded fields, the first
  alone at 390; the eyebrow seeded `Book <first name>®`; a click on an open row picks it and the rust row with its navy disc
  follows the pick, the cued date at rest and the first row on a seeded published page, the arrow a Book link; the frame's
  seed with `From` small over the amount); *the half-disc at each frame's own seat* (over the tabs at 1440, at the foot right
  at 768, none at 390); *all rows aligned at 1440*, the lit row's 133 px read as the import's; *390 as the frame*: no disc and
  one tab, so a picked date leads nowhere there (Paperback's open call again).

- **Section 9, the map** (2026-12-17): the three nodes (`208:23513` / `208:4042` / `208:7003`; `use_figma` walks of every
  node, `get_design_context` on the desktop map art `208:23632` alone, the rotated pins and route read off
  `absoluteBoundingBox`) correct the planning table in six places. (1) **`#808080` is not on the rings**: `color/neutral/500`
  is the 1 px foot rule inside each of the four gig rows (0.94 at 768); the rings are navy `scheme/5/stroke/1`, 2 px inside,
  dashed 4-2 (3.76-1.88 at 768), the outer at 35 %, the middle at 60 %, the disc navy-filled at 90 %. (2) **The raster is only
  the street drawing**: a sand ground `#ECE0CC` (`scheme/1/bg`), a 2 px grid of 100 x 80 cells (x 1 / 0.93 / 0.7; its lines
  -8.5 / +16.5 / -16.7 and -43 / -33.7 / +26.7 from the map's centre) and two roads about 8 wide crossing at the centre
  (27.7 and -65.3 degrees, Paperback's), all `#D9C4A8` (`grid/line`); pixel scans of the three fills. (3) **The 768 rings are
  not circles**: 753.74 x 707.74, 507.49 x 461.49 and a 284.92 x 238.73 stadium, the pins at 0.345 … 0.57 of the width where
  1440 and 390 have them at 0.40 / 0.52 / 0.30 / 0.58 / 0.66. (4) **The desktop content grid is absolute at y -3.02**, so the
  export stands 3 px higher than the flow; the block's 900 is 96 + 708 + 96, where the left column's content is 705.82 and the map
  card's 707.02 (the fixed frame is 0.98 taller than its content). (5) **The 768 content is 860.73 in the 860 frame** (72.37 +
  715.99 + 72.37) and its list overruns its fixed 445.51 box by 2.04 (four 102.45 rows end 0.63 under the map card's foot); 390
  sums exactly (1289.71 = 58 + 536.17 + 19.6 + 618.42 + 57.52). (6) **The sample gigs carry no link**, and the frame draws `↗`
  (Inter Bold) after all four venues; the 768 frame cuts two venues with an ellipsis in a 170.5 column (the arrow with them).
  Numbers: padding 96 / 49 (72.37 / 24.44; 58 / 24), columns 659 + 24 + 659 (328.96 + 15.04 + 375.01; one column, 19.6 apart),
  the left stack's gap 16 / 12.97 / 11.2. **The travel card** navy `scheme/8/bg`, padded 26 (21.05; 18.2) with 25.19 / 19.6 /
  17.19 at the foot, gap 14 / 11.28 / 9.8: the trio 16 / 14.29 / 12.8 tall (clay, brown, rust) 12 / 9.68 / 8.4 from the kicker
  (Space Mono 14 / 11 / 10, clay) and the clay tag (26 / 21.77 / 20.4 tall, padded 6 12 / 4.89 9.68 / 4.2 8.4, navy Space Mono
  13 / 11 / 10, the `●` typed); the heading League Spartan Bold 34 / 27 / 24 in a 33 / 26.32 / 23 box, cream; the places (label
  Space Mono 11 / 9 / 9 at 75 % in a 13 / 11 / 11 box, 6 / 5.64 / 6 over League Spartan 22 / 13 / 12) either side of a dashed
  rule (2 px, 4-2, cream at 60 %, 2 / 1.88 / 2 over the row's foot; thirds at 1440, 62.03 wide at 768, 84.13 at 390); three
  tiles (65 / 53.12 / 48.8 tall, padded 12 / 9.68 / 8.4, 10 / 8.08 / 7 apart: rust with white ink, clay with navy, pale blue
  with `#15263A`; label 11 / 9 / 9 at 80 %, 4 / 3.76 / 4 over League Spartan 24 / 19 / 17); the pills (rust 46 / 37.6 / 38 tall,
  outlined 1 px clay 48 / 39.48 / 40, padded 20 / 16.17 / 14, Space Mono 15 / 12 / 12, a Space Mono `→` 10 / 8.08 / 7 after).
  **The list**: the label Space Mono 12 / 10 / 10 navy at 80 % (3.38 / 3.2 / 2.8 under it), rows 82.06 / 102.45 / 62.59 on a 6 /
  5.64 / 6 gap, each a date tile 64 / 51.69 / 44.8 (**square rust and round navy in turn**; month Space Mono 11 / 8 / 9 over
  League Spartan 22 / 18 / 15, cream, 6 / 5.64 / 6 apart), 16 / 12.97 / 11.2 to the venue (League Spartan 24 / 19 / 16 in a
  clipped 25 / 20.68 / 18 box, navy) over the city and time (Space Mono 12 / 10 / 10 at 80 %, 6 / 5.64 / 6 under), and a navy
  `In transit` tag (the travel card tag's box, cream ink). **The map card** cream `scheme/2/bg`, padded 22 / 17.76 / 15.4, gap
  12 / 9.68 / 8.4: `● In transit` in `#AA4418` (`sem/text/3`) and `Updated 2m ago` navy at 70 % (Space Mono 12 / 10 / 10);
  the venue League Spartan 30 / 24 / 21 in a 29 / 23 / 20 box, 6 / 5.64 / 6 over the place line (Space Mono 12 / 10 / 10 at
  80 %); the art 615 x 550.02 / 339.44 x 587.44 / 311.2 x 501.3, square, clipped: the rings' centre at (0.46, 0.54) of it, the
  pale-blue blob at 45 % (246 at 418.19, -66, radii 113 133 98 148; 117.49 at 245.39, -70.27; 124.47 at 211.64, -60.14), the
  home pin navy 9 / 7.3 / 6.3 over the centre and five rust pins (18 / 15.04 / 13 squares turned 45, radius 8 / 8 / 6 on three
  corners, a 2 px `#ECE0CC` stroke), the route rust 3 px dashed 6-3, 135 / 64.85 / 68 long at 62 degrees from the third pin's
  point, the zoom discs navy 34 / 27.26 / 28, 6 / 4.89 / 4.2 apart, 14 / 11.45 / 9.78 from the right and foot (Inter `+` and
  `–` 12 / 10 / 11, cream); the foot line Space Mono 12 / 10 / 10 navy, `Expand view` 12 / 9 / 10 with an Inter `↗`. The only
  nested modes are `Device = Mobile` on seven desktop nodes (the heading, the two place values, the tiles, a day): sizes were read off the nodes. **Calls asked**
  (user, 2026-12-17, all as recommended): *the map is traced art* (the raster drawn as SVG, no raster shipped, no `RealMap`,
  tile or Photon; live, `+` / `–` scale the drawing and a pin or a row features its gig, the route following); *fixed circles*
  (the frame's diameters at 1440 and 390, circles on the frame's heights 707.74 / 461.49 / 238.73 at 768 with the pins at the
  1440 shares; the rings do not follow the radius); *the row rules `#808080` as drawn*, a named literal; *Paperback's four
  derived answers* (`120 mi` from the page's radius, the real gig count in the foot, the featured gig's city under its venue,
  and the venue's `↗` only for a gig with a link, so the seeded canvas draws none).

- **Section 10, the form** (2026-12-18): the three nodes (`208:23656` / `208:4186` / `208:7147`; one `use_figma` walk of every
  node, `get_design_context` on the desktop block and the tablet card seat `208:4217`, pixel scans of the 1440 export) correct
  the planning table in six places. (1) **The card is not beside the copy's centre, and not sticky**: at 1440 the row is
  `items-end`, a 772.86 copy column (551 tall: 236 + 18 + 19 + 18 + 260) and a fixed 545.14 card, 444 tall, **on the row's
  foot** (its top at 243, 107 under the copy's); no node states `sticky`. At 768 and 390 the card stands under the copy,
  centred in a seat with a minimum (459.41 holding a 366.66 card; 338.31 holding 338). (2) **The dot grid is 1440's alone**:
  sixteen 7.56 clay discs at a pitch of 22.5 in a 75.06 box, absolute, 525.86 from the right and 69.63 from the top (over the
  card, clear of it by 98); 768 and 390 draw none. (3) **The promises lose their dots' frame at no width**: a rust disc 12 /
  9.49 / 8 (`sem/inactive/bg`, `scheme/5/bg`), 2 px low in its seat, 10 / 8.16 / 7 before the line; a row 22 apart at 1440, a
  column 6.55 / 6 apart narrow. (4) **The boxes have no side padding**: a 46 / 37.97 / 34 box at 90 % with a 1 px (0.95 at
  768) navy foot rule inside, the hint at 75 % inside it, flush left, so **the hint is navy at 0.675** (scanned: `99,110,120`
  on the cream, the rule `51,69,87`) and the rule at 0.9; the label Space Mono 12 / 10 / 10 at full navy, 6 / 5.7 / 6 over
  the box. (5) **The rule under the stars is navy at 50 %** (`scheme/5/stroke/1`, `136,143,146` on the export), 1 / 0.95 / 1.
  (6) **The price column is a fixed 103 / 83.53 / 72** with the unit right-aligned by a left padding (26 / 17.09 / 2), under a
  nested `Device = Mobile` mode at 1440 (open question 1: the sizes are the nodes', 34 and 11). Numbers: padding 136 / 49
  (73.09 / 44.18 / 72.69; 58 / 24 / 57.68), the row's gap 24, the stack's 39.2 / 33.6; the head: `McTrio` 16 / 14.39 / 12.8
  (clay, brown, rust) 12 / 9.78 / 8.4 before `Book the act` (Space Mono 14 / 11 / 10 at 120 / 124.3 / 126 %, clay), 12 / 9.78 /
  8.4 over the heading (League Spartan Bold 76 / 62 / 39 at 90 / 90.1 / 96.5 %, +0.5 %, cream `scheme/3/text2`, three lines of
  68 in 772.86 at 1440, two of 56 at 768, three of 38 at 390), 18 / 14.71 / 12.6 to the promises (Space Mono 15 / 12 / 11 at
  130 / 132.7 / 135.9 %, cream) and 18 to the photographs (a grid `1.36fr 1fr`, gap 24, 260 tall, square, no keyline: 431.36
  and 317.5 wide). The card: cream `scheme/2/bg`, square, padded 28 (22.88 with 21.32 at the foot; 19.6 with 19), gap 12 /
  9.78 / 8.4; the avatar disc 56 / 45.56 / 39, 12 / 9.78 / 8.4 before the name (Space Mono 16 / 13 / 12 in a 19 / 16 / 14 box)
  over 6 / 5.7 / 6 and the act type (12 / 10 / 10 at 75 % in a 14 / 12 / 12 box); the price League Spartan Bold 34 / 27 / 23
  in a 34 / 28 / 24 box over 6 / 5.7 / 6 and the unit (Space Mono 11 / 9 / 10 at 75 %, a 13 / 11 / 12 box); the stars Inter
  15 / 12 / 12 at +12 % in rust (`comp/tag/bg`, `sem/tag/3/bg`), 8 / 6.55 / 6 before `42 bookings` (Space Mono 12 / 10 / 10);
  the hint Space Mono 15 / 12 / 12 at line-height auto; the submit rust `scheme/5/bg`, 46 / 37.97 / 38 tall, padded 20 /
  16.33 / 14, white `scheme/5/text2` Space Mono 15 / 12 / 12 and a typed `→` 10 / 8.16 / 7 after. **Heights sum from
  whole-pixel boxes at all three widths**: 823 = 136 + 551 + 136; 859.97 = 73.09 + 215.58 + 39.2 + 459.41 + 72.69 (the 860
  is the seat's minimum, not a block height); 695.59 = 58 + 208 + 33.6 + 338.31 + 57.68. **The photographs** are the armchair
  shot wide (the bio's file's top band) and the studio microphone (shot 4), and the avatar the podcast desk at all three
  widths. **Calls asked** (user, 2026-12-18, all as recommended): *the price, its unit and the bookings line are the form's
  own fields* (Paperback's answer; not read off the Featured package); *the hints join at `--ph: 0.675`*, the frame's (the
  repertoire's search on the page stays at .45); *a refused box is a 2 px underline in `#AA4418`* (`sem/text/3`), the reason
  under it in the same colour; *the two photographs are the existing files*, `midcentury-bio.jpg` left and
  `midcentury-shot-4.jpg` right (186 px in a 318 × 260 box, soft at 1440: no new file).

- **Section 11, the testimonials** (2026-12-18): the three nodes (`208:23750` / `208:4260` / `208:7218`; one `use_figma` walk
  of every node, `get_design_context` on each block, the three vectors downloaded and read, the three blocks exported at 1×)
  correct the planning table in three places. (1) **No stars**: the card holds no star text and no star vector at any width,
  so `stars` leaves design 1 for Midcentury. (2) **The clay disc is 1440's alone**: a 130 full circle, absolute, 57.59 from the
  right and 52.67 from the top; 768 and 390 draw none. (3) **The tiles are equal parts of the card's height, the current one
  no larger**: 130.63 each of 415.91 at 1440 (three and two gaps of 12), 141.72 / 141.75 / 141.75 at 768 (gaps of 10.3); at
  390 the rail is a row under the card, 64.38 tall, and there the current tile *is* wider, 137.78 against 95.11 (gaps of 7; a
  floor of 56.19 and grow shares of 81.59 and 38.92). Numbers: padding 96 / 49 / 95.16 (77 / 26 / 77; 58 / 24 / 57.4), the
  column's gap 22 / 18.9 / 15.4. The head, centred: `McTrio`'s shapes 15.95 / 14.4 / 12.75 tall (clay quarter, navy arch, rust
  disc) 12 / 10.3 / 8.4 before `What clients say` (Space Mono 14 / 12 / 10, navy, a 17 / 14 / 13 box), 12 / 10.3 / 8.4 over the
  heading (League Spartan Bold 58 / 50 / 39 at 96 / 95.8 / 96.5 %, +0.5 %, capitals, in a measure of 860 / 716 / 342: two lines
  of 56 at 1440, two of 48 at 768, three of 38 at 390) and the same over the sub (Space Mono 16 / 13 / 12 in lines of 25 / 21 /
  19, −3 %; two lines at 390). The review row is 1154.11 wide at 1440 (centred) and the column's width at 768, the rail 92 /
  79.09 wide, 16 / 13.8 before the card; at 390 the card, 9.8, the rail. A tile is clay `#DDA28C` (the current navy), padded
  12 / 23 (12 / 19.75; 12 all round), round a badge of 46 / 39.59 / 32.19: **a rust square on the first tile, a cream disc
  `#FBF6EC` with a navy mark on the current one (the only node carrying a mode), a brown `#6E4A2E` square on the third**; the
  mark Space Mono 16 / 13 / 11 at −2.9 %, cream. The card is navy, square, padded 26 / 22.4 / 18.2 with gaps of 14 / 12 / 9.8:
  a top row 34 / 29.19 / 23.8 tall holding `Summer wedding` (Space Mono 12 / 10 / 10, cream) and, at its right, a clay quarter
  of that size (right angle top-left, the arc bottom-right); the quote Space Mono 30 / 16 / 15 in lines of 40 / 21 / 20, cream,
  in a paragraph with a minimum height of 255.89 / 308.27 / 344.09; the foot a rust square of the initials (the badge's size and
  mark) 12 / 10.3 / 8.4 before the name (Space Mono 15 / 13 / 11) over 6 and the role (13 / 11 / 10 at 75 %). The button: rust,
  square, 46 / 39.59 / 38 tall, padded 20 / 17.2 / 14, white Space Mono 15 / 13 / 12, a `→` 10 / 8.6 / 7 after. **Heights sum
  from whole-pixel boxes at all three widths**: 878.01 = 96 + 180.94 + 22 + 415.91 + 22 + 46 + 95.16; 832.84 = 77 + 155.6 +
  18.9 + 445.85 + 18.9 + 39.59 + 77; 902.01 = 58 + 184.74 + 15.4 + 458.89 + 9.8 + 64.38 + 15.4 + 38 + 57.4. The seat is the
  frame's cream (`scheme/2/bg`); no ring, no image fill. **Calls asked** (user, 2026-12-18, both as recommended): *`Summer
  wedding` is the review's own `when` column* (no new field); *the other two reviews' lines are our words in the same voice*,
  `Awards night` (Imran K.) and `Autumn wedding` (Priya & Sam).
- **Section 12, the footer** (2026-12-18): the three nodes (`208:23799` / `208:4307` / `208:7265`; one `use_figma` walk of
  every node, `get_design_context` on each block, the three blocks exported at 1× and looked at) agree with the planning
  table and add the layout. The frame is navy `#1E3348` (`scheme/8/bg`), every ink and rule cream `#F2EADC`
  (`scheme/3/text2`), no section mode, no effect, no rotation, **no seal and no wave**. Padding 56 / 49 / 55.41 (56 / 49 / 56;
  49.31 / 43.14 / 49.31), then a **main block held at 340.59 / 622.64 / 566.16** (a minimum: at 768 and 390 its content sums
  to 445.33 and 368.08, so the frames stand 177 and 198 px empty under the button), 20 / 18 / 13.03, and the small print row
  (31 / 28.4 / 22.27: a 1 px rule, 0.88 at 390, 16 / 14.4 / 10.39 of padding, `© 2026 Kai Mercer` left and `A JustPay
  Product` right at 80 %, both Space Mono 12 / 11 / 9 in boxes of 14 / 13 / 11). **At 1440 the block is two columns**, 56
  apart with a 1 px cream rule between them, as tall as the block: the left (737.41) the top row over the statement, pushed
  apart; the right (491.59) the links, 26, the button, **at the block's top** (the column hugs 222). **At 768 and 390 one
  column** with gaps of 21.6 / 15.67: the top row, the statement, a 1 px rule (0.88), the links, the button. The top row:
  `KAI MERCER` (League Spartan Bold 28 / 25 / 18, +0.5 %, capitals) 12 / 10.8 / 7.84 before a rule 120 × 2 / 108 × 2 / 78.36 ×
  1.76 at 60 %, centred on the name's box, and at the row's right end a **clay disc** `#DDA28C` (`scheme/4/bg`), 100 / 90 /
  66.92. The statement: League Spartan Bold 54 / 49 / 35 at 96 / 95.2 / 96.6 %, +0.5 %, capitals, two lines at 1440 and 768
  (104 and 94 tall), three at 390 (102). The links: Space Mono 16 / 14 / 11 at −3 % in boxes of 24 / 21 / 16.73, two columns
  64 / 57.6 / 41.74 apart, rows 18 / 16.2 / 11.71 apart, **read down** (`About`, `Top Tracks`, `Media`, `Repertoire`; then
  `Shows/coverage`, `Pricing`, `Enquiries`, `Reviews`). The button: rust `#D2541E`, square, 46 / 41.38 / 33.46 tall, padded
  20 / 18 / 13.03, white Space Mono 15 / 13 / 11 and a typed `→` 10 / 9 / 6.52 after. **Heights sum from whole-pixel
  boxes**: 503 = 56 + 340.59 + 20 + 31 + 55.41; 781.04 = 56 + 622.64 + 18 + 28.4 + 56; 700.08 = 49.31 + 566.16 + 13.03 + 22.27
  + 49.31. The 768 and 390 credit's text box is narrower than its string (106.81 and 87.17), so its ink runs 1 to 2 px past
  the row's right edge in the exports. **Calls asked** (user, 2026-12-18, both as recommended): *the clay disc is art, always
  drawn* (the footer's Show / Hide stays the Guest list footer's alone); *the 768 and 390 block keeps the frame's height*.

*(Each session appends: *Settled in session 0*, *Settled in section N*, *For the user (section N)*.)*

### Settled in session 0 — the foundation

Session 0, 2026-12-16, on `midcentury-layout-2` (forked from `origin/main` at `bd1130c`; main had not moved). Calls 1–5 were asked
and all taken as recommended (written back under *The decisions this plan hands over*). No section's layout code was touched.

**Seats.** One `use_figma` walk of all 12 / 14 / 14 blocks (each block's fill and bound variable, its explicit modes, and a histogram
of every bound colour under it) confirmed the planning table at all three widths; no block carries a mode.
`SCHEMES_OF.Midcentury[1]` is `{ header: 9, bio: 4, media: 2, video: 2, repertoire: 2, gallery: 5, pricing: 8, calendar: 6, map: 7,
form: 8, testimonials: 2, footer: 8 }`; rows 0, 2 and 3 are untouched.
- **The header is seated on 9** (open question 4, closed). Its fill binds `scheme/9/bg` at all three widths, and `THEMES[9].schemes[9]`
  equals the theme's own Scheme 1 key for key (compared in node: palette, tags and every `sem` key, `glow` included), so the two
  seats resolve the same and the bound fill decides. The header's inks bind `scheme/2/text2` (navy, the name and links),
  `scheme/1/text3` / `sem/text/3` (`#AA4418`, the availability line), Scheme 5's rust and white (the pill, the discs and dots) and,
  on its nested cards, `scheme/8/bg` + `scheme/3/text2` (the navy face card) and `scheme/7/bg` + `scheme/4/text2` (the pale-blue place
  card, `#15263A` type), over a `scheme/4/bg` clay block and a `scheme/2/bg` cream quarter.
- **`video: 2` is left in row 1** though the frame's video is clay (`scheme/4/bg`): a video at `arch=0` folds onto design 1 and reads
  this row. Section 4 writes the seat with its call on the fold.
- **A footer with two designs is seated by its own design, not the page's** (`seatScheme`, `EncoreBuilder.jsx`). The page rule
  (`SCHEMES_OF[theme][page].footer`) would have drawn the picker's *Guest list* on a layout-2 page in the *Statement* footer's navy,
  and *Statement* on a layout-1 page on cream: Midcentury's rows 0 and 1 differ, where Paperback's all say 3 (so nothing of
  Paperback's moved, digest-proved). A one-design footer still reads the page's row.
- `seatScheme` gives no Midcentury section a `vm.seamAbove`: the key is set only inside `theme.name === 'Paperback' && d === 1`.
- **Nested grounds read at the walk**, for the sections (each re-reads its own): bio cells `scheme/2/bg` on a clay ground with a
  `grid/line` stroke, shapes rust / navy / pale blue; the media's bar `scheme/8/bg` with `scheme/3/text2`, play discs Scheme 5,
  `scheme/5/box1` on the fan's disc; the video's tags and discs rust, type `scheme/2/text2` and `sem/text/1` `#15263A`; the
  repertoire's pager navy and rust on cream; the gallery's tag and disc `scheme/5/box1`, heading navy; pricing's card rust with white
  `scheme/5/text2`, chips brown (`scheme/6/bg`) and clay, the tag `scheme/8/box1` `#26405A`; the calendar's rows rust and navy on
  brown, cream rules; the map's card navy, tiles rust / clay / pale blue, the map card cream, `color/neutral/500` on four strokes
  and `scheme/1/bg` sand on six (the streets); the form's card cream on navy; the testimonials' card and current tile navy, tiles
  clay, badges rust / cream (`sem/box/1`) / brown; the footer's disc clay, rules cream.

**The gate and the names** (call 1). Each section is `Midcentury<Cat>2` on `s.v1 && s.midcentury`, with `MC2_<CAT>` tables.
`MC2_STAGES` (`EncoreBuilder.jsx`, beside `PAPER2_STAGES`) is **empty**: a section adds its category when it draws a stage, and the
arm then sets **`vm.pad = '0px'`**, layout 1's value, not Paperback's `'0px <surplus>'`: Midcentury's root is the stage and pads the
surplus itself (`content-box`). A section whose root does not pad the surplus changes its own arm. `vm.heroH` at design 1 is
untouched (section 1's).

**The footer** (call 3). `FOOTER_DESIGNS.Midcentury = [0, 1, 0, 0]`, `FOOTER_LAYOUT_NAMES.Midcentury = ['Guest list', 'Statement']`.
- `designCount` / `layoutCount` give Midcentury's footer 2; `designOf` folds cards 1, 3 and 4 to design 0 and card 2 to design 1.
- `MidcenturyFooter` stands on `s.v0`; design 1 falls to the shared tree in Midcentury's tokens on navy (the placeholder, 428 px tall
  at 1440 and 577 at 390) until section 12.
- **The audit by hand** (a node script printing `fieldShown`, `fieldCap`, `colCaps` and `fieldSeed` for every footer field at designs
  0 and 1, before and after): design 0 is unchanged line for line. At design 1 the panel lists **Footer links, Button and Small
  print**; every other field is hidden by `in` (`statement` is `Midcentury: []`, the guest list's, Social's and Region's rows are
  `Midcentury: [0]`, `showBadge` is `'*': [0]`). Four specs were one-entry arrays that resolved `undefined` at index 1 and now carry
  design 0's number until section 12 measures them: the links' label `[16, 16]`, `cta` `[25, 25]`, `copyright` `[40, 40]` and
  `IDENTITY_CHARS.footer.title` `[80, 80]`. Seeds at design 1: `cta` `Book now`, `copyright` `© 2026 Kai Mercer`, the links
  `footerLinksSeed('Midcentury')`'s four (section 12 reseeds to the frame's eight).
- **Section 12 owes**: `statement` → `Midcentury: [1]` and its seed; the links' design-1 seed; `sectionVm`'s
  `(Backline | Headliner | Midcentury) && cat === 'footer'` block (the guest list's keys) is not gated on the design; the
  `Midcentury.1.footer.*` ledger rows (`Midcentury.0.footer.cta` is design 0's); `showBadge`'s Midcentury hint.
- `scripts/reach.mjs`'s `designsOf` gives theme 9's footer two designs (it named theme 6 alone). `digest.mjs` already renders
  `footer arch=1`. No other script assumes one Midcentury footer.

**The nav default** (call 4). `navModeDefault('Midcentury', 1)` is `'sections'`. It lands on the placeholder's centred bar
(`OWN_BAR.Midcentury`), whose capsule now prints the nine section links where it printed Music / Gigs / About; they fit at 1440 on
the canvas and live (rendered: no overflow, no error), and below desktop the bar is the burger as before. The header at `arch=5`
folds onto design 1 and moves with it.

**The widened rows' audit** (step 5; nothing widened here). Computed in node, `fieldReach` at design 1 under both templates, then
read against *The frame's copy, mapped*. **Each section does its own lines.**

| Cat | Widen `in` to Midcentury design 1 | Leave Paperback-only (no frame text) | Midcentury reads today, the frame does not draw (take design 1 out) |
|---|---|---|---|
| header | `availability`, `subtitle`, `placeBody`, `location` (`Midcentury: [0]` → `[0, 1]`) | `faceNote`, `badgeMode`, `badgeText` | `avatar` (its `in` names neither Midcentury nor `'*'`, so it reads), `cta2` |
| bio | `kinds` (type `kinds`), `heading`, `eyebrow` (`[0]` → `[0, 1]`) | `cta` at Paperback's wording (the frame has no pill) | `tag`, `para1`, `credit`, `cta`; the identity `kicker` / `location` / `tags` / `showTags` (`IDENTITY_READS.*.bio`) |
| media | `eyebrow`, `countLabel` (`[0]` → `[0, 1]`), `listLabel`, `listHeading`, `totalLabel` | — | — |
| video | `avatar`, `listHeading`, `followCta` | — | — |
| repertoire | — | `countNote`, `mostLabel` | — |
| gallery | `kicker`, `featureTag`, `viewLabel`, `youtube` | — | `railLabel` |
| pricing | `eyebrow` (`[0]` → `[0, 1]`), `badgeRing`, `perks` | — | `images`, `note`, `featsLabel`, `sub` |
| calendar | `eyebrow`, `tabDates`, `tabPackages`, `tabEnquire` | — | `prompt` |
| map | `listLabel`, `chipLabel`, `status` | — | `terms`, `homeCaption`, `venueCaption` |
| form | `photo2`, `eyebrow` | `ringText` | `note` |
| testimonials | `eyebrow` | `ringText` | `stars` (section 11 checks for vectors) |
| footer | `statement` (`Midcentury: []` → `[1]`) | `ringText`, `showBadge` at design 1 (the clay disc is art; section 12's call) | — |

Every widened row also needs **a cap row of Midcentury's own at index 1** (`chars` / `count` / `cols`; `specAt` otherwise falls to
`'*'`, then Headliner's, Grunge's, Pop's row, or to Paperback's layout-2 number where the spec is a bare number).

**The seed gates**, each spelled `themeName === 'Paperback' && design === 1` (or `T.name === 'Paperback' && d === 1`) and each
needing a Midcentury arm in **both** readers where its section draws it:

- **`data.js`, functions shared by `sectionVm`, `fieldSeed`, `repeaterRows` and `limits.mjs`**: `videoSeed` / `videoCols`
  (`VIDEO_SEED_PAPERBACK2`, `['meta', 'length']`), `headerCta1Seed` (`Book now`), `tiersSeed` / `tierCols` (`TIERS2_PAPERBACK`,
  `['length']`; `tierShownOf` takes no template), `songSeed` (`SONGS_PAPERBACK2`), `mapHeadingSeed`'s arm and `map2Seed`
  (`MAP2_PAPERBACK`), the two map cue functions at lines 4060 and 4070 (`mapCueOf`), `mediaCueOf` (line 3288: 2 for Paperback),
  `quotesSeed` (`QUOTES2_PAPERBACK`), `formFieldsSeed` (`FORM_FIELDS_CARD_PAPERBACK`), `slotsSeed` (`CAL_SLOTS2_PAPERBACK`), the
  form's submit seed (line 4592), `eyebrowOf` (design 0 only: the bio's, media's and pricing's design-1 eyebrows need an arm),
  `footerLinksSeed` (takes no design), `DEFS_BY_DESIGN` (`heroSub`).
- **`fieldSeed`'s own arms** (lines 6926–6984): header `badgeText`; media `eyebrow` / `heading` / `countLabel`; video `allCta`;
  pricing `eyebrow` / `heading` / `cta`; calendar `eyebrow` (`cal2KickerOf`) / `heading`; the map, form, testimonials and footer
  tables by `f.k in <CAT>2_PAPERBACK`; the bio's, repertoire's and gallery's `heading`, the gallery's `kicker`, the bio's `cta`.
- **`sectionVm`'s blocks** (`EncoreBuilder.jsx`): the header's two (lines 1125 and 1325) and `badgeText` (1186), `media2` (1144),
  `vm.priceEyebrow` (1158), the title fit's `pageW` exception (1425: Midcentury already passes none), the bio's `vm.bioKinds` (1566),
  the track split (1666), `video2` (1692), `NOW_PLAYING_PAPERBACK2` (1741), `vm.pricingCta` (1775), `vm.pricePerks` (1779), `rep2`
  (1963), `vm.galKicker` and the gallery block (2261, 2264), `vm.mapChip` and `vm.mapFoot` (2766, 2771), `testi2` (2830), `form2`
  (2938), `foot2` (3050). `PAPER2_WEDGE` / `vm.seamAbove` (672) is **not** widened: no Midcentury seam slants.
- **The tables whose words Midcentury shares** and can read as they are: `VIDEO2_PAPERBACK`, `GALLERY2_PAPERBACK`,
  `CAL2_PAPERBACK`, `REP2_PAPERBACK.heading`, `KINDS_PAPERBACK`, `SONGS_PAPERBACK2`, `VIDEOS_PAPERBACK2`, `TIERS2_PAPERBACK`,
  `CAL_SLOTS2_PAPERBACK`, `QUOTES2_PAPERBACK` (plus a `when` for `Summer wedding`), `FOOTER2_PAPERBACK`. **Those that need a
  `<CAT>2_MIDCENTURY` of their own** (flag (b): case or wording): the bio's heading and eyebrow, the media's eyebrow, heading (no
  full stop), `listLabel` (`Popular`) and `countLabel`, pricing's eyebrow, the map's kicker / `venueCta` / `routeCta` / `listLabel`,
  the form's eyebrow, heading and `cta`, the testimonials' eyebrow, heading and `cta`, the footer's links.
- **The canvas's own readers** (`EncoreBuilder.jsx`, below `sectionVm`; the third place a design-1 arm lives, beside
  `sectionVm` and `fieldSeed`): `drawnRows`' testimonials branch (line 7892: the one resting review, `testiRestOf`) and video
  branch (7899: the list less the stage's row), `drawnSeq`'s video arm (7914: every row, the playable one first), and
  `inlineSlots`' slot-price split (7999: `From` over `£1,200` as two nodes); its media, map, gallery and pricing branches are
  read through `Paperback.1.*` `INLINE_HEAD` / `PHOTO_HEAD` rows, so they follow the ledger. `sectionVm`'s line 1516 keeps
  `centredNavFit` off while `vm.pb2Nav` stands: section 1's own key needs the same guard. `paperback2NavFit` (`data.js` 2439)
  is the model for `midcentury2NavFit`. `EditPanel` carries no template arm of its own for these: its `*Val` closures call the
  shared `data.js` functions above (`videoSeed`, `tiersSeed`, `slotsSeed`, …), so an arm added there reaches the panel.
  `TITLE_SITES.Paperback` has a layout-2 row (128 / 96 / 59, no `pageW`); `TITLE_SITES.Midcentury` needs one (section 1).
  `IDENTITY_READS`' bio rows name `Midcentury: [1, 2, 3]` for the kicker and `[1, 2]` for the location and fall to `'*'` for
  the tags: design 1 comes out of all four in section 2, as Paperback's did.
- **Ledgers** have no fallback from `Paperback.1.` to Midcentury (`inlineRule` falls `Midcentury.1.` → `Midcentury.*.` → `*.1.` →
  `*.*.`), so each section writes `Midcentury.1.<cat>.*` rows where its tree needs them. Paperback's count per category, as the
  size of what to expect: header 2, media 4, video 3, repertoire 1, gallery 1, pricing 7, calendar 1, map 7, form 1,
  testimonials 6, footer 1, across `INLINE_OFF`, `INLINE_HEAD`, `INLINE_PART`, `INLINE_LINES` and `PHOTO_HEAD`. `drawnRows`' media
  and map branches are Paperback's and need a Midcentury arm where the canvas draws a head of a list (the fan's three covers, the
  map's list less the featured gig, the video's rows at 390).
- **`findFieldNode` ranks** Paperback's layout 2 added and Midcentury's will meet again: `followCta` (inside the byline),
  `dateLabel` / `availLabel` (the match that begins with the value), `countLabel` beside a markup child.

**Art** (`midcenturyArt.jsx`, a *Layout 2* block; pure SVG, no hook).
- **`McTrio`**, new (open question 3, closed): the eyebrow's three shapes are **not** `McMark`. They are one height in a 52.75 × 16
  box (quarter 16, arch 15.15 × 16 at 18.79, disc 16 at 36.75), where `McMark`'s step down. Clay quarter and rust disc on every
  ground; the arch navy on cream (media, testimonials) and brown on navy (pricing, map, form), the caller's prop. 14.4 tall at 768
  and 12.8 at 390, the same proportions. Checked against `208:23360`'s 8× export.
- **The corner mark is `McMark` at 0.75** (the video's `208:23111`–`23113`: 30 / 27 × 28.5 / 24 at 0 / 33 / 64.5, bottom-aligned;
  the plan's "two-shape mark" is three shapes). The repertoire carries one at 768 and 390 too (`208:3735`, `208:6741`).
- **`McStars`**: the `★★★★★` runs, five-point stars on the frame's 1.165em advance, 0.861em wide, sized in em (checked against
  `208:23372`'s 8× export). **`McTick`**, **`McBolt`**, **`McArrowNE`** (`bold` for the venues' Inter Bold) and **`McPlus`** /
  **`McMinus`** are drawn to the glyphs and rendered once in the harness; **the section that first uses each checks it against its
  node** (CONVENTIONS J). **The frame's `⚡︎` renders as the system's colour emoji**, an import leak: `McBolt` is a flat bolt.
- **The hero's arch is CSS, not art**: `208:22911` is a 353.69 × 697.47 box, radius 999 / 999 / 0 / 0, a 6 px navy stroke inside on
  three sides (none at the foot), clipping the 341.69 × 691.47 photograph, on a 431.31 × 460.02 clay block. Section 1's.
- `McPlay` on a radius-999 box is every play disc; the calendar's `→` is `McArrow`; `McDome`, `McDots`, `McQuarter`, `McCircle`,
  `McTriangle`, `McArch` cover the rest. The map's drawing is section 9's.
- **Space Mono's glyphs** (open question 7) were not checked against the served subset here; each section checks its own
  (`→` and `■` are known good from layout 1).

**Photography** (call 5 A). The frame's 19 photographs at 1440, matched by eye on a contact sheet beside the fourteen files:

| Slot (1440 box) | Photograph | File | File px |
|---|---|---|---|
| hero arch (342 × 691) | armchair, hand to head | `midcentury-avatar.jpg` | 264 × 264 |
| bio cell (385 × 854) | street doorway | **`midcentury2-street.jpg`** (new) | 381 × 851 |
| fan, left (181) | armchair, guitar on a stand | `midcentury-bio.jpg` | 445 × 558 |
| fan, middle (203) | podcast desk, headphones | **`midcentury2-desk.jpg`** (new) | 428 × 428 |
| fan, right (181) | singing at a microphone | `midcentury-viewer.jpg` | 652 × 492 |
| video stage (887 × 641) | on stage with the guitar | `midcentury-hero.jpg` | 445 × 572 |
| video avatar (54) | armchair, hand to head | `midcentury-avatar.jpg` | 264 |
| video thumbnails (164 × 156) | desk · singing · armchair with guitar · street | `midcentury2-desk` · `-viewer` · `-shot-1` · `midcentury2-street` | 428 · 652 · 184 · 381 |
| gallery feature (773 × 615) | on stage with the guitar | `midcentury-hero.jpg` | 445 × 572 |
| gallery tiles (267 × 264) | armchair with guitar · street · sofa with a cup · headphones at a studio microphone | `-shot-1` · `midcentury2-street` · `-cover` · `-shot-4` | 184 · 381 · 362 · 186 |
| form photographs (431 × 260, 318 × 260) | armchair, wide · studio microphone | `-bio` · `-shot-4` | 445 · 186 |
| form card avatar (56) | podcast desk | `midcentury2-desk.jpg` | 428 |

- **Two photographs are not in the set**, in three slots each, so two files were added (each the frame's fill less its transparent
  margin, `sips` q80, as layout 1's): `midcentury2-street.jpg` 108,001 bytes and `midcentury2-desk.jpg` 57,891, **165,892 raw**. The
  inlined build therefore grows by about 221 KB (base64); the root `index.html` (17,253,013 bytes) is not refreshed here, the sweep
  measures it. `src/builder/photos/` is 124 files.
- **Written now** (`SEEDS.Midcentury.layouts[1]`): `header` the avatar file, `bio` the street, `form` (the card's avatar, the form's
  `image`) the desk. **No `video` row**: a video at `arch=0` folds onto design 1 and would read it (section 4's).
- **Left to the sections**: the fan's covers (`rowArt.media`, section 3), the video's poster, avatar and rows (section 4), the
  gallery's order (section 6), the form's two photographs (`formPhotos`, section 10).
- **The 20th fill at 1440 is the map's drawing** (615 × 550, section 9's). The narrow masters' fills were not matched; each
  section checks its own.

**Before pictures.** `shots.mjs` at theme 9, arch 1, from the untouched `origin/main` tree, in the session scratchpad
(`/private/tmp/claude-501/s/187094912999/scratchpad/shots/mc-l2-before-{desktop,tablet,mobile}/`, twelve JPEGs each; the scratchpad
goes with the session). Beside them, `…/scratchpad/fig/block-{header,bio,media,video,gallery,form}.png`, the 1440 exports of six
blocks, and the 19 photograph fills. Each section screenshots its own three nodes at its step 2.

**Verification.**
- **Two-server digest** (`origin/main` in a worktree on one Vite port, the working tree on another; the canvas pair, then the
  `&live=1` pair, one side at a time; 1,470 renders a side, ports and `?t=` stamps normalised): **themes 0–8 zero rows**,
  Paperback at `arch=1` included; **Midcentury `arch=0`, `2`, `3` zero rows**; **the video unmoved at all four arches**; the media
  and the repertoire at `arch=1` unmoved (their seat was 2 already and no key of theirs changed). What moved, the same thirty
  files in both pairs, each ×3 widths: the **bio** (cream → clay seat, the street photograph), **gallery** (cream → rust),
  **pricing** (cream → navy), **calendar** (cream → brown), **map** (navy → pale blue), **form** (cream → navy, the desk
  photograph), **testimonials** (navy → cream), **footer** (`MidcenturyFooter` → the placeholder tree on navy), the **header at
  `arch=1`** (row 1 said cream, Scheme 2, for it as for everything else; now sand: spot-diffed at desktop, the root's 773 px
  unchanged, the grounds `#F2EADC` → `#ECE0CC`, the avatar file in the photograph's seat, six more link nodes in the capsule) and
  the **header at `arch=5`**, which folds onto design 1. The other sections' reasons are the seat table's and the two seeds',
  not read diff by diff.
- **The published page, card 2** (`page-check.mjs Midcentury 1`, the full walk on the working tree's server): exit 0, no
  error, the only console warnings headless WebGL's (the map); the 1440 bar draws its links with no burger and every link,
  the form's submits, the resize walk and the 390 burger walk ran.
- `npm run build` passes. `limits.mjs footer --themes=9 --seeds`: 0 seeds over their caps.
- **The builder, headless** (trusted clicks, the working tree's server): picking Midcentury and each of the four setup cards
  throws nothing and logs no console error. `st.sections` after each card: card 1 eleven sections, footer `arch` 0; **card 2 twelve
  sections, every `arch` 1, footer 1**, drawn at Desktop, Tablet and Mobile (twelve `[data-sid]` wrappers at each); card 3
  footer 0 (calendar folded to 0); card 4 twelve sections, footer 0.
- **The footer's picker and panel**: on card 2 the sidebar reads *Footer · Statement*, the picker offers two rows, the panel
  lists *Footer links, Button, Small print*; picking the first row draws the cream *Guest list* footer (313 px, `#F2EADC`) **on
  the layout-2 page** and the panel grows to design 0's fourteen rows; picking the second returns the navy 428 px footer. On
  card 1 the same walk in reverse (*Statement* is navy on the layout-1 page; back to cream 313).
- The harness: footer `arch=1&page=0` navy, `arch=0&page=1` cream; Paperback's footer `arch=1&page=0` still indigo.
- **Seen and left** (the placeholder's, section 12's): the shared tree at design 1 prints a statement and a seal, neither with a
  box in the panel at design 1.

### For the user (session 0)

Decided without asking; each can be reopened.

1. **A footer with two designs is seated by its own design, not the page's.** Without it, *Guest list* picked on a layout-2 page
   drew the cream footer on navy. It changes a shared rule (`seatScheme`), with Paperback's footer digest-identical.
2. **The header's arch is seeded with a 264 px file.** The frame's arch photograph is the armchair portrait, which the set holds
   only as the 264 × 264 avatar; call 5 A says reuse where the photograph matches. A cover of it into the arch (342 × 691 in the
   frame, 280 × 567 on the 1180 canvas, 342 × 691 published at 1440) is upscaled about 2.1× on the canvas and 2.6× published, and
   will look soft. The same goes, less sharply, for the stage photograph (445 px wide) in the video's 887-wide stage and the
   gallery's 773-wide feature (1.6× to 2×), and the 184 px shots in 267-wide gallery tiles (1.2× on the canvas). **Recommended**:
   let sections 1, 4 and 6 add the frame's own larger fills for those three slots (the arch 342 × 692, the stage 887 × 643, the
   feature 773 × 616; roughly 250–350 KB raw together), which is a change to call 5's answer and so the user's to make.
3. **`vm.pad` is `'0px'` for a layout-2 stage**, layout 1's value, where the session prompt's wording was Paperback's
   `'0px <surplus>'`: Midcentury's roots pad the surplus themselves. Inert until a section joins `MC2_STAGES`.
4. **`McBolt` is a flat bolt**, where the frame's own render is a colour emoji.
5. **The nav default changed on the placeholder bar**: until section 1 draws the frame's bar, setup card 2's header shows nine
   links in layout 1's centred capsule.

### Settled in section 1 — the header

Section 1, 2026-12-17, on `midcentury-layout-2` (`origin/main` still `bd1130c`). One call asked (the arch's photograph: the frame's
own fill, written back under call 5). Record: `notes/templates.md`, *Midcentury · layout 2 · The header*; `notes/nav.md`,
*Midcentury · layout 2*.

**Read off the nodes** (`208:22860` / `208:3421` / `208:6451`; no text style trusted). Padding 44 / 49 (37.8 / 26; 30.18 / 23.52 /
29.6), bar 48 / 41.59 / 31.42, wordmark 26 / 22 / 18, links 15 / 13 at a gap of 28 / 24.1, Book now a 1 px inside stroke at 48 /
41.59 with a typed `→`; three 431.31 columns at a gap of 24 (411 | 289 at 16; 181.45 | 145.04 at 16.46); name 100 / 100 / 37 at 90 %
(97.3 % at 390), availability 15 / 13 / 10, subtitle 16 / 14 / 12, the filled button 46 / 39.59 / 37.24; the arch 353.69 × 697.47
(236.97 × 478.34; 118.58 × 397.88) with a 6 / 5 / 3.92 keyline on three sides, on a clay block 460.02 / 315.52 / 262.64 tall; cards
363 / 363.52 / 302.82 tall, padded 28 / 24.1 / 19.21, titles 30 / 26 / 21, bodies 15 / 13 / 12, a rust disc 150 / 129 / 102.9 set
20 past the navy card's top-right corner and a cream quarter 110 / 94.59 / 75.46; the dot grid at 1440 alone (6.72 discs, pitch 20).

**Built.** `MidcenturyHero2`, `MidcenturyBar2`, `MidcenturyPill2`, `MidcenturyMenuPill` and `MC2_HERO` (`EncoreSection.jsx`);
`midcentury2NavFit`, `MC2_NAV`, `HERO2_MIDCENTURY`, the `TITLE_SITES.Midcentury[1]` row, the widened `FIELDS.header` rows and two
`INLINE_OFF` rows (`data.js`); `vm.mc2Nav`, `vm.availability` / `vm.placeBody` at design 1, `'header'` in `MC2_STAGES`
(`EncoreBuilder.jsx`); the arch's seed (`photos.js`). Plumbing arms beside Paperback's layout 2: `HeaderRoot`'s pick and sentinel,
`barIsInline`, `MenuPanel` (row and link gutter), `PinnedOwnRow` (a `s.midcentury && s.v1` branch ahead of the layout-1 Midcentury
branch, which reads `s.mcNav` and so must not be reached at layout 2), `StuckBar`'s route, and `pinAfter` (`PIN_AFTER_MC2`, 76 / 80 /
62: the shared layout-2 row left 28 px at 1440 and 14 at 390 with no bar on screen).

**`vm.heroH`: none at design 1.** The frame's heights are minimums on the rows, so the seeded hero is 899.3 (at 1:1) / 1023.9 /
844.8 and long copy grows it. **`'header'` joins `MC2_STAGES`** (`vm.pad` `0px`; the root pads the surplus itself).

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1 / 0.82): every box within 0.6 px of its node at
all three widths, and the glyph ink of the name, wordmark, availability line, card title and Book now within 1 px of a 1× export
(the name 53–413 × 351–508 in the frame, 52.4–413.4 × 350–507.4 drawn).

**Caps** (`limits.mjs header --themes=9 --designs=1 --extra-lines=location,faceTitle,heroCta,availability`; `--check` 0 failing,
`--seeds` 0 over; the three block fields by the root's height under three prose samples): title 80 (open), availability 54 (one
line holds 28 at 390), subtitle 160 (judgement; the height holds past 300), Location 24 and `faceTitle` 24 (the frame's own line
count holds 18 at 390, under `faceTitle`'s 19-character seed, which takes two lines there as the frame's does), `heroCta` 39 (one
line holds the seed's 20 exactly at 390), `faceBody` / `placeBody` 150 (195 at 390), `cta1` 16 (the bar's fit; the probe alone
passes 39).

**Proofs.**
- **Two-server digest**, the old side a worktree at **`e378799`** (session 0, not `origin/main`), 1,470 renders a side, canvas and
  `&live=1`: themes 0–8 zero rows; Midcentury `arch=0, 2, 3` zero rows; **the only files that differ are `header` at `arch=1` and
  `arch=5`** (which folds onto 1) at the three widths, in both pairs. The four runs went in parallel and no untouched render
  wobbled, so no sequential re-run was needed. The digest does not render `&stuck=`; the pinned bar was checked as below.
- `inline-probe --theme Midcentury --layout 2 --cat header --width 1440,768 --check`: PASS, 9 slots hit a width, 0 failing, 0 dead
  click, 7 off (`kicker`, six `tags`).
- `focus-probe --prime --check`: PASS, 10 controls a width, 0 failing.
- `photo-probe` `--check`, `--blank`, `--drop`: PASS, 1 slot and 2 clicks a width, no `PHOTO_OFF` row.
- **The published tab** (`page-check.mjs Midcentury 1`, and a walk of the pinned bar): no error; header 900 / 1024 / 845 tall at
  1440 / 768 / 390, no sideways overflow; at 1440 nine links and both buttons scroll to their sections; at 768 and 390 the `Menu`
  box opens the list with focus on `Close`, and a link closes it and lands its section under the pinned bar (every link walked at
  390 by `page-check`; About, Shows and Reviews at 768 and 390 by hand); the pinned bar is hidden and `inert` at the top and shown
  within 5 px of the hero's bar leaving (it flips at 96 / 84 / 64 of scroll, the bar ending at 92 / 79 / 62), 77 / 67 / 52 tall, its `Menu` box reading `Close` over a nine-link drop-down, Escape closing it with focus back on
  `Menu`. Tab reaches the links, Book now and the button under the name at 1440, and `Menu` (a 2 px navy ring), Book now and the
  button at 768 and 390. At a 1920 window the hero keeps its 1440 stage (899.5 tall, the dot grid 8 px inside the gutter, no overflow).
- `reach.mjs 9` (`ONLY=header.`): `availability`, `subtitle`, `placeBody`, `faceTitle`, `faceBody` and `heroCta` hit layout 2 (and
  6, its fold) alone, `location` layouts 1 and 2, `avatar` layouts 1, 3 and 4, `cta2` layout 3; `kicker`, `tags` and the badge keys
  do not hit layout 2. The `in` rows agree.
- `npm run build` passes. The root `index.html` was not refreshed.

**Left for the sweep.** `CLAUDE.md` still says `photos/` is 124 files (125 now), that no Midcentury layout-2 section is fitted, and
names no layout-2 header for Midcentury. The bar's links and the two buttons take the browser's default focus outline, not a ring
of the template's (as the other templates' bars do).

### For the user (section 1)

Decided without asking; each can be reopened.

1. **No fixed hero height at layout 2.** The frame's 900 / 1024 / 844.8 are minimums, so long copy grows the hero instead of
   clipping or shrinking.
2. **The open menu is layout 1's**: Book now and a `Close` box in the `Menu` box's seat, then the links in League Spartan capitals.
   The frames draw no open state.
3. **`Menu` at 768 is Book now's height** (41.59), and **Book now at 390 is the `Menu` box's** (31.42, 12 px type), since each frame
   draws only one of the two.
4. **`Top Tracks`, not the frame's `Tracks`**, and one link a section, not the frame's five and three (call 4 A's wording).
5. **The name is one wrapping run**, so `Kai Mercer` breaks where the frame types its break only because the column is narrower
   than both words; a short name (`Jo Li`) stays on one line.
6. **Caps allow one more line than the frame** for the availability line, the button under the name, the Location and the face
   card's title, because the copy column is centred and the cards' copy is bottom-anchored, so the extra line moves nothing.
   **The Location's 24 binds the whole page's Location while the header is on layout 2** (layout 1's is 55).
7. **Subtitle 160 and the two card bodies 150** are judgement caps under what the layout holds.
8. **The `→` is typed** (Space Mono's glyph, as the frame sets it) and **the `●` is drawn**; the dot grid stands at 1440 alone, as
   in the frames.
9. **The arch file's corners are synthesised.** The frame's raster is transparent outside the arch; those pixels were filled from
   the photograph just under the arc so the crop editor shows no white. They are never seen on the page.
10. **The header draws no avatar, Listen, act type or tag chips at layout 2** (the frame has none): `avatar` and `cta2` leave the
    panel there; the act type and tags stay editable from the sections that print them.

### Settled in section 2 — the bio

Section 2, 2026-12-17, on `midcentury-layout-2` (section 1 is `396f1e8`; `origin/main` still `bd1130c`). Two calls asked (the
photograph; what fewer than three cards draw), both taken as recommended and written under *Seen at planning time*. Record:
`notes/bio.md`, *Midcentury layout 2*; `notes/templates.md`, *Midcentury · layout 2 · The bio*; `notes/list-editors.md`.

**Read off the nodes** (`208:22924` / `208:3464` / `208:6489`; one `use_figma` walk, `get_design_context` on all three). A grid on
the clay ground with a 1 px `grid/line` inside stroke and 1 px gaps: `1.1fr 1fr 1fr 1fr` over rows 158.77 / 694.22 at 1440; one
column of 750.97 / 136.67 / 3 × 111.77 at 768 and 482.42 / 156.62 / 3 × 90.98 at 390. Head: padded 36 (31 / 31 / 30.07 / 31; 25.2 /
25.2 / 24.44 / 25.2), gap 10 / 8.6 / 8, eyebrow Space Mono 13 / 11 / 10 at 120 / 122.2 / 126 %, heading League Spartan Bold 68 / 58
/ 48 at 90 / 90.8 / 89.3 %, +0.5 %, upper-cased on the node. Cells: padded 28 × 26 (24.1 × 22.4; 19.6 × 18.2), shape 74 / 63.59 /
51.8, the quarter's top-left radius 74 / 60 / 48, title 30 / 26 / 21, line Space Mono 14 / 12 / 11 at 150 %, 8 between them; at
1440 a column spread top and foot, below a row centred with 12 / 10 beside the shape. The triangle's mask is `M37 0L74 74H0Z`.
**The head's line boxes are whole pixels on the nodes** (eyebrow 16 / 13 / 13, a heading line 61 / 53 / 43), not the stated
percentages (15.6 / 13.44 / 12.6; 61.2 / 52.66 / 42.86), and `MC2_BIO` carries the boxes: with the percentages the 390 heading's ink
stood 2 px over the frame's.

**Built.** `MidcenturyBio2` and `MC2_BIO` (`EncoreSection.jsx`), dispatched at the head of `Bio`; `BIO2_MIDCENTURY`, `EYEBROWS_2`
(read by `eyebrowOf` at design 1), the widened `FIELDS.bio` rows (`eyebrow`, `heading`, `kinds` in; `tag`, `para1`, `credit`, `cta`
out of design 1), `IDENTITY_READS` / `IDENTITY_CHARS` at the bio's design 1 (all four keys and the name's row off) and the heading's
`fieldSeed` arm (`data.js`); `vm.bioKinds` for both templates, the heading's seed and its fit at design 1, `'bio'` in `MC2_STAGES`
(`EncoreBuilder.jsx`); `midcentury2-doorway.jpg`, its seed and its `FOCUS` (`photos.js`). No ledger row was needed.

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1440 / 1180): every box within 0.6 px of its
node at all three widths; block 856.8 / 1228.9 / 918.0 against 856 / 1229 / 918 (the 1 px rules do not scale with the canvas).
**Ink** (a row scan of a 1× export of each frame against the render at the frame's width): the heading's lines on the same rows at all
three widths (65–109; 807–845; 532–563 and 575–606), the eyebrow within 1 px.

**The photograph** (call asked). `midcentury2-doorway.jpg`: the 768 frame's fill (`208:3467`, 1532 × 1502) at 780 × 764, **q70,
153,618 bytes** (q80 at 900 wide, the size quoted when asking, came to 230 KB: the brick wall is costly), `FOCUS` `70% 50%`.
`midcentury2-street.jpg` stays on disk for sections 4 and 6 but is **no longer imported** (session 0 seeded it here alone), so the
build carries the new file in its place: about +61 KB of base64 on section 1's build. `photos/` is 126 files.

**Caps** (`limits.mjs bio --themes=9 --designs=1 --extra-lines=heading,kinds.sub`; `--check` 0 failing, `--seeds` 0 over):
`eyebrow` 55, `heading` 30, `kinds.title` 18, `kinds.sub` 85. Without the flag the frame's own lines give heading 20 and line 45.

**Proofs.**
- **Two-server digest**, the old side a worktree at `396f1e8`, 1,470 renders a side, canvas and `&live=1`: the only files that
  differ are **`bio` at `arch=1`, theme 9, at the three widths**, in both pairs. Themes 0–8 zero rows; Midcentury `arch=0, 2, 3`
  zero rows. **Four runs in parallel crashed this time** (`Target closed` at 568 renders each); run as two pairs, one pair at a
  time, they completed and no untouched render wobbled.
- `reach.mjs 9` (`ONLY=bio.` and `ONLY=who.`): `eyebrow` layouts 1 and 2, `heading` all four, `kinds` layout 2, `para1` 1, 3 and 4;
  `tag`, `credit` and `cta` reach nothing; the identity keys reach the bio at layouts 3 and 4 alone (the town at 3). The rows agree.
- `inline-probe --theme Midcentury --layout 2 --cat bio --width 1440,768 --check`: PASS, 8 slots a width, 0 failing, 0 dead click, 0 off.
- `focus-probe --prime --check`: PASS, 8 controls a width. `photo-probe` `--check`, `--blank`, `--drop`: PASS, 1 slot, 2 clicks.
- **The published tab** (`page-check.mjs Midcentury 1`: exit 0, no error, headless WebGL warnings only; and a walk of `#bio`): 856 /
  1229 / 918 tall at 1440 / 768 / 390, no sideways overflow, nothing focusable in it. At a 1920 window the block keeps its 1440
  stage and the gutters each side are the seat's clay.
- **The page's identity caps on a card-2 page** (`identityCap` over `pageOrder(1)`, against `396f1e8`): the name 11 and the town 17,
  unchanged; the act type 40 where the bio's 20 bound it before (the form's cap now binds); the tags none, since nothing draws them.
- `npm run build` passes. The root `index.html` was not refreshed.

**Left for the sweep.** `CLAUDE.md`: `photos/` is 126 files; no Midcentury layout-2 bio is named. `midcentury2-street.jpg` is
unimported until section 4 or 6 seeds it; if neither does, delete it.

### For the user (section 2)

Decided without asking; each can be reopened.

1. **The new photograph is 780 × 764 at q70 (154 KB), not the roughly 900 × 882 and 130 KB quoted in the question.** At q80 that
   size was 230 KB. Published at 1440 the tall cell upscales it 1.12×.
2. **The focus is `70% 50%`, and the crop is tighter than the frame's at 1440 and at 390.** At 1440 the tall cell shows the
   performer's head and torso with a strip of the brick wall. At 390 the frame's own fill is a taller shot (the street on the left,
   the figure down to the thighs); ours is the 768 fill cut to the cell, about 1.25× closer, head to pockets with a sliver of street.
   Only 768 is the frame's picture exactly. One file cannot hold all three; a taller source photograph would.
3. **The rules are two colours, as the nodes have them**: the outer border `#D9C4A8`, the rules between cells the clay ground.
   The session prompt read them as one `#D9C4A8` hairline.
4. **The act type may now run to 40 characters on a card-2 page** (the form's cap; the bio's 20 no longer applies there).
   **Caps allow one more line than the frame** for the heading (30, three lines at 390) and a card's line (85, two lines at 390):
   every cell's height is a minimum, so the extra line grows its cell and moves nothing else. A card's title holds one line (18).
5. **An emptied eyebrow or heading does not hold its seat** (layout 1's bio does): the head cell keeps its height and the other
   line moves up.
6. **A clay band at 1920**: past 1440 the gutters beside the block are the seat's clay, between the sand header and the cream media.
7. **The tag chips have no box on a card-2 page any more.** Neither the layout-2 header nor this bio draws them, and the panel
   lists an identity key only in a section that draws it. Their value is kept and comes back with any layout that prints them.
   (Section 1's item 10 said they stay editable from the sections that print them; on card 2 none does now.) The act type is
   still edited in the form's panel.
8. **The 10 and 11 px Space Mono at 768 and 390 is taken as drawn** (open question 9), as section 1 took its 10 px line.
9. **The repeater's panel words are Paperback's** (*Cards*, *Add card*); only the hint is Midcentury's own.

### Settled in section 3 — the media

Section 3, 2026-12-17, on `midcentury-layout-2` (section 2 is `ce23e08`; `origin/main` still `bd1130c`). The section's call
(decision 6) was asked with the numbers in hand, four questions, all taken as recommended and written under *Seen at planning
time* with the six corrections to the planning table. Record: `notes/media.md`, *Midcentury · layout 2*; `notes/templates.md`,
*Midcentury · layout 2 · The media*.

**Read off the nodes** (`208:22955`; `208:3494` · `208:3500` · `208:3553`; `208:6521` · `208:6526` · `208:6578`; three `use_figma`
walks, `get_design_context` on the desktop block and the two narrow fan blocks). The numbers are `MC2_MEDIA`'s and are listed
under *Seen at planning time*. Line boxes: whole pixels on the 1440 nodes (eyebrow 14, the list heading 33; the heading's node
is 136 tall), and **the stated percentages at 768 and 390**, where the blocks' own heights sum from them (161.69 = 56 + 14.3 + 10
+ 49.4 + 32; 154.47 = 44 + 12.1 + 6 + 68.4 + 24). **The 1440 heading's two lines stand 68.4 apart in the export, not 68**: the
node's box is whole pixels but its lines are the stated 95 %.

**Built.** `MidcenturyMedia2` and `MC2_MEDIA` (`EncoreSection.jsx`), dispatched from `Media` after its hooks and seam, beside
Paperback's, with the same `{ at, count, playing, now, track, audio, onPick }`; `McTrio` joins the file's imports. `MEDIA2_MIDCENTURY`,
the `EYEBROWS_2` row, the `fieldSeed` arm, `mediaCueOf`'s design-1 arm, the widened `FIELDS.media` rows (`eyebrow`, `countLabel` to
`[0, 1]`; `listLabel`, `listHeading`, `totalLabel` gaining `Midcentury: [1]`; Midcentury hints for four of them), the caps, and
the ledger rows `INLINE_OFF` `Midcentury.1.media.tracks.sub`, `INLINE_PART` `…countLabel` / `…totalLabel`, `PHOTO_HEAD`
`Midcentury.1.media.tracks` (`data.js`). `media2`, the sub's split, the clock's literal, the heading's seed and its fit widened to
Midcentury at design 1, and `'media'` in `MC2_STAGES` (`EncoreBuilder.jsx`). `SEEDS.Midcentury.layouts[1].rowArt.media`
(`photos.js`): tracks 2, 3 and 4 are `midcentury-bio.jpg`, `midcentury2-desk.jpg` and `midcentury-viewer.jpg`, the frame's left,
middle and right round the resting track three; tracks 1 and 5 keep layout 1's cover. **No new file**; `photos/` is still 126.
`drawnRows` needed no change (its media branch reads `mediaCueOf`).

**One shared-editor change.** The eyebrow and the list heading are both exactly `Top tracks`, so a canvas click on either opened
nothing (Paperback's differ in case, which the *as typed* rule settles). `inlineFieldAt`'s largest-type rule now counts
`listHeading` beside `heading` and `title`, as `findFieldNode` already ranked it: the 34 px node is the list heading's, the 13 px
one the eyebrow's. Paperback's layout-2 media was re-probed after it (PASS, 12 slots a width, unchanged).

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1440 / 1180): block **838.2 / 1762.6 / 1430.8**
against 838.28 / 1763.41 / 1430.89 (the 768 list sums 859.2 where the node says 859.99); every box within 0.4 px of its node: the
fan container 595.75 × 367.89, the cards 203.19 and 181.42 (311.97 / 278.56; 235.19 / 210) on centres ±144.29 / ±221.55 / ±166,
the bar 74.21 / 87.97 / 78.19, the rows 95.26 / 122.06 / 98.48, the mark's three shapes 24.81 / 22.33 × 23.57 / 19.85. **Ink** (a
row scan of each 1× export against the render): at 768 and 390 the heading and the eyebrow on the frame's rows and columns exactly
(82–116, 29–568; 64–87 and 98–121, 24–223). **The 390 heading stood 1 px high with the node's own gap**, so `MC2_MEDIA.mobile`
carries a 7 gap and a 23 foot where the node states 6 and 24 (the block's height unchanged). **At 1440 it is within a row, and
cannot be closer**: the desktop canvas is the frame at 0.82 and Blink seats a line on a CSS pixel there, 1.22 frame px. Rendered at
the frame's width (device scale 1440 / 1180) the heading's rows are 98–146 and 167–215 against 99–147 and 167–215, and at four
times that its ink runs 98.3 to 215.5 against the node's 98.62 to 215.87; the eyebrow is one row high (74–82 against 75–83). With
68-px lines the second line stood 1.3 px high, so the heading's lines are 0.95 and the gap and the foot give 0.4 each
(`h2Trim`), the block below staying at 260.

**Short lists and long copy.** No track: no card, no counter, the chip hidden in its seat, the bar naming `s.mediaEmpty` at
`0:00 / 0:00`. One track: the middle card. Two: the middle and the right. The section keeps 838.2 / 1430.8 through all of them (the
narrow list holds its frame height). Titles and releases wrap in their rows; the bar's three lines are one ellipsised line each.

**Caps** (`limits.mjs media --themes=9 --designs=1`, then `--extra-lines=tracks.title,countLabel,totalLabel`; `--check` with the
same flag 0 failing, `--seeds` 0 over): `eyebrow` 53, `heading` 22, `chipLabel` 21, `listLabel` 36, `listHeading` 13,
`tracks.title` 18 (two lines at 390, as the frame wraps two; 11 without the flag), `tracks.sub` 33, the name in the bar's byline
(`IDENTITY_CHARS.media.title`) 15. **`countLabel` 19 and `totalLabel` 17 are bounded by hand**: the counter breaks between its two
pairs before the heading wraps and each pair holds its line, so the probe reads 53 / 51 (the heading gives way, and it is not
the probed seat); the caps are what the 390 row holds beside the seeded heading (127 px, 21 characters with the pair's number).

**Proofs.**
- **Two-server digest**, the old side a worktree at `ce23e08` on its own port, 1,470 renders a side, canvas and `&live=1`, as two
  pairs one side at a time: the only files that differ are **`media` at `arch=1`, theme 9, at the three widths**, in both pairs.
  Themes 0–8 zero rows; Midcentury `arch=0, 2, 3` zero rows; no untouched render wobbled. The pairs were taken before the 390
  heading's 1 px, a comment and the editor's rule; a canvas re-digest of themes 9 and 6 on the final tree against that after-set
  differs in the 390 media render alone, and a third of theme 9 after the 1440 heading's line height in the 1440 one as well.
- `ONLY=media. node scripts/reach.mjs 9`: `eyebrow` and `countLabel` layouts 1 and 2; `chipLabel`, `listLabel`, `listHeading`,
  `totalLabel` layout 2. The rows agree.
- `inline-probe --theme Midcentury --layout 2 --cat media --width 1440,768 --check`: PASS, 12 slots a width (the eyebrow, the
  heading, the chip, the counter's two words, the list's label and heading, five titles), 0 failing, 0 dead click, 5 off.
- `focus-probe --prime --check`: PASS, 22 controls a width; the eyebrow's box is the 13 px line, the list heading's the 34 px one.
- `photo-probe` `--check`, `--blank`, `--drop`: PASS, 3 covers a width, 2 off (`PHOTO_HEAD`), 6 clicks.
- **The published tab** (`page-check.mjs Midcentury 1`: exit 0, no error, headless WebGL warnings only; the player `paused: false`,
  `moved: true`; and a walk of `#media`): 838.2 / 1762.9 / 1430.8 tall at 1440 / 768 / 390, no sideways overflow, nothing
  focusable; at rest row 03 lit and the fan bio · desk · viewer; a click on row 01 plays track 1 (`cur` moves: the row, the bar,
  the fan and the clock), a second click on the playing row pauses, a click on a side card plays that neighbour and the fan wraps.
  At a 1920 window the block keeps its 1440 stage between cream gutters.
- `npm run build` passes. The root `index.html` was not refreshed.

**Left for the sweep.** `CLAUDE.md`: Midcentury's layout-2 media is named nowhere (the `PHOTO_HEAD` sentence names Paperback's fan
alone; the `listHeading` rule in *Clicking text on the canvas*). `midcentury2-street.jpg` is still unimported (sections 4 and 6).

### For the user (section 3)

Decided without asking; each can be reopened.

1. **The fan's right photograph is tighter than the frame's.** The frame crops a wider take of the singer (waist up, the drummer
   behind); the file on disk, `midcentury-viewer.jpg`, is the gallery viewer's closer crop of it. The brief was layout 1's files
   plus the desk, so no file was added; the wider fill is on the node if it is wanted.
2. **Playing track 1 or 5 shows the same cover twice in the fan.** Tracks 1, 4 and 5 shared one picture at layout 1 and only 2, 3
   and 4 were re-seated here, so the fan round track 1 is cover · cover · armchair. Two more pictures would fix it.
3. **The narrow head's ink is `#15263A`, as drawn** (a nested Scheme 4 mode on the 768 and 390 head blocks), where 1440 is navy.
4. **The fan's play disc is two rusts, as the nodes have it**: `#D2541E` at 1440, `#E36E3C` at 768 and 390.
5. **A playing track shows a pause mark** (two bars) on the fan's disc and its row's disc, published only. The frames draw no
   playing state.
6. **No keyboard on the rows or the fan**, as Paperback's media and every other media layout: they are pointer targets.
7. **The counter breaks between `5 featured` and `/ 5 max`** when the two no longer fit beside the list heading, and the caps on
   its two words (19 and 17) are arithmetic, not the probe's.
8. **A track title may take two lines at every width** (cap 18; the frame wraps only at 390), and **the bar cuts a long title,
   chip or byline with an ellipsis** (one line each). **The name caps at 15 on a card-2 page, where it was 11** (`identityCap`
   over `pageOrder(1)`): the placeholder media's 11 bound it, and the bar's byline holds 15. The act type stays 40, the town 17.
9. **The 390 heading sits 1 px lower than the node's numbers give** (gap 7, foot 23), to stand on the export's rows.
10. **The canvas bar's fill is 33.68 %** (Paperback's literal, shared), 0.4 px short of this frame's 115.09 of 340.39.
11. **The 8 px Space Mono at 1440** (the chip, the counter, a row's release: 6.6 px on the desktop canvas) and the 10 px at 768
    and 390 are taken as drawn (open question 9).
12. **The heading breaks after `WORTH` by a measure, not a typed break**: the head wraps in 560 of the 659 column at 1440 and 290
    of 342 at 390, which gives the frame's two lines for the seed and lets any other heading wrap as it will (the column alone
    would break after `YOUR`). 768 is the full 716, one line.
13. **The canvas editor's rule changed for every template** (above): where two fields print the same words and one is the media's
    list heading, the larger type is the heading's. Nothing else printed that collision today.

### Settled in section 4 — the video

Section 4, 2026-12-17, on `midcentury-layout-2` (section 3 is `e683908`; `origin/main` still `bd1130c`). The section's call
(decision 6) was asked with the numbers in hand, four questions, all taken as recommended and written under *Seen at planning
time* with the five corrections to the planning table. Record: `notes/video.md`, *Midcentury · layout 2*; `notes/templates.md`,
*Midcentury · layout 2 · The video*.

**Read off the nodes** (`208:23109`, `208:3639`, `208:6665`; three `use_figma` walks, `get_design_context` on the desktop block, the
768 list and the 390 player column). The numbers are `MC2_VIDEO`'s and are listed under *Seen at planning time*. Heights: the 1440
block sums from whole-pixel boxes (96 + 710.06 + 96), the 768 and 390 blocks from the stated percentages (77 + 643.43 + 25.8 +
265.02 + 77; 58 + 647.53 + 21 + 323.71 + 58), as the media's did.

**Built.** `MidcenturyVideo2` and `MC2_VIDEO` (`EncoreSection.jsx`), dispatched from `Video` after its hooks and seam, beside
Paperback's, with the same `g`; `McTick` joins the file's imports and `MidcenturyPill2` takes `ext` (an outbound `extLink`) for
Follow. `SCHEMES_OF.Midcentury[1].video` is 4; `videoSeed` / `videoCols` widened through one `video2Design` test; `VIDEO2_MIDCENTURY`
and its `fieldSeed` arm; `FIELDS.video`'s `avatar`, `listHeading`, `followCta` at `Midcentury: [1]`, the caps, Midcentury hints for
`videos`, `followCta` and `channel`; `IDENTITY_CHARS.video.title`; the ledger rows `INLINE_OFF` `Midcentury.1.video.videos.meta` /
`.length` (`null`) and `INLINE_HEAD` `Midcentury.1.video.videos.desc` (`data.js`). `video2` reads either template's table, `'video'`
is in `MC2_STAGES`, and `drawnRows` / `drawnSeq` name Midcentury beside Paperback (`EncoreBuilder.jsx`). `limits.mjs`'s `rowsAt`
writes a video column into all five rows for Midcentury too. `SEEDS.Midcentury.layouts[1]` gains `video`, `avatars.video` and
`rowArt.video` (`photos.js`). **One new file**, `midcentury2-stage.jpg` (the 1440 fill `208:23117` less its transparent margin,
885 × 641, `sips` q70, 118,442 bytes), and `midcentury2-street.jpg` is imported at last; `photos/` is 127.

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1440 / 1180): block **902.21 / 1088.2 / 1107.95**
against 902.06 / 1088.26 / 1108.24; the player 887.3 × 642.24, 716.03 × 585.05, 342.03 × 599.72; the disc 84 / 72 / 59 at the
frame's top; the rows 155.52, 105 and 89.97 tall; the mark 90 × 30 at 1306, 852 and 63 × 21 at 310.2, 1073. **Ink** (a row scan of
each 1× export against the render, desktop at the frame's width): at 1440 every line within one row (the heading 97–116 on
97–116; the stage title 756–775 against 757–776; a row's title, release and views lines one row high), which is the 0.82 canvas's
floor; at 768 and 390 the heading, the stage title and the list's lines on the frame's rows and columns, the small lines within a
row. The 390 `View all ›` stands 3–4 px right of the frame's, whose text box is a fixed width.

**Short lists and emptied labels.** No video: the Poster in the player, no artist row, the head, the rule and `No videos yet.` on
the canvas (834 / 786 tall). One video: the stage alone. Emptied `listHeading`, `allCta` and `followCta`: none drawn, the rule stays.

**Caps** (`limits.mjs video --themes=9 --designs=1`; `--check --extra-lines=videos.desc` 0 failing but the name's, below; `--seeds` 0 over, at every design):
`videos.title` 44, `videos.desc` 41 (two lines in the 768 cell; it measures 47, and one line is 26, which the other layouts' sample
release lines exceed), `videos.meta` 34, `listHeading` 22. **The byline's name is 55, by hand** (`IDENTITY_CHARS.video.title`, Paperback's method): with
the views line at its cap the byline is two lines at 390 at 55 and three at 60. The probe's `who.title` reads the first wrap, 17,
and a page-wide 17 would have cut a layout-1 page's name (26) once a video was added. **`--check` therefore reports one failure,
`who.title` at 390 at 55** (`overlap`: the wrapped name's box takes in the tick and the views line, which is the wrap itself). `fieldCap` / `colCaps` / `identityCap` compared before and after by design: the video's caps move
at design 1 alone, and the name's page cap is 26 (layout-1 page) and 15 (card 2) as before. **Held by judgement,
Paperback's numbers**: `length` 8 (measures 21), `followCta` 16 (82), `allCta` 16 (55). **`listHeading` and `allCta` share the head's
row**: each was measured beside the other's seed, and both at their caps wrap the heading to two lines at 390 (22 characters at
about 11 px and 16 at 5.8 px against 342), which the block takes.

**Proofs.**
- **Two-server digest**, the old side a worktree at `e683908` on its own port, 1,470 renders a side, canvas and `&live=1`, as two
  pairs one side at a time: the only files that differ are **`video` at `arch=0` and `arch=1`, theme 9, at the three widths**, in
  both pairs (six files a pair), and `arch=0`'s is `arch=1`'s byte for byte: the fold. Themes 0–8 zero rows, Paperback's video
  among them; Midcentury `arch=2, 3` zero rows; the header (whose pill gained `ext`) zero rows. The caps and the notes were
  written after the pairs; no render-path code changed after them but the cap numbers.
- `ONLY=video. node scripts/reach.mjs 9`: `allCta`, `avatar`, `listHeading`, `videos.desc` / `.meta` / `.length` at layouts 1 and 2,
  `followCta` and `channel` there at the widths that draw them, `heading` at 3 and 4. The rows agree.
- `inline-probe --theme Midcentury --layout 2 --cat video --width 1440,768 --check`: PASS, 22 slots a width, 0 failing, 0 dead
  click, 1 off (the stage row's description).
- `focus-probe --prime --check`: PASS, 29 controls a width.
- `photo-probe` `--check`, `--blank`, `--drop`: PASS, 2 slots, 5 clicks.
- **Paperback's video re-probed** after the shared `drawnRows` / `drawnSeq` arms: `inline-probe` PASS (22 slots), `focus-probe`
  PASS (29 controls).
- **The published tab** (`page-check.mjs Midcentury 1`: exit 0, no error; and a walk of the real builder to the published tab at
  1440, 768, 390 and a 1920 window, twice). *Absent* (the seeded rows carry no link, so `videoPlayable` drops the section): the
  page is header … media, repertoire …, the media's foot meeting the repertoire's head with no gap. *Present* (five rows given
  YouTube links and a channel through the builder's state): `#video` stands between them on clay, 902.2 / 1088.2 / 1108 tall,
  both seams straight with no gap, no sideways overflow; the player and every listed row are named buttons (five at 1440 and
  768, the stage and three rows at 390), Follow and View all go to the channel in a new tab, a pressed row moves onto the stage
  and mounts the `youtube-nocookie` embed while the one it replaced returns to the list, and a focused button carries
  `.hv-focus` with `--hvRing` navy. At 1920 the block keeps its 1440 stage between clay gutters.
- **Where the tab cannot embed** (the harness, `&live=1&embeds=0` with five linked rows, at the three widths): the player and
  each listed row are `<a target="_blank">` to the video on YouTube at their frame boxes, no `role="button"` is drawn, and a click
  mounts no player. With embeds, Tab reaches a row and the navy 2 px ring is drawn 3 px off it (seen at 768).
- `npm run build` passes. The root `index.html` was not refreshed.

**Left for the sweep.** `CLAUDE.md`: Midcentury's layout-2 video is named nowhere (the *Layout folding* paragraph says its video
"stands on the hero's photograph in their tokens"; the `.hv-focus` list; the `s.live` list's video line is template-neutral).

### For the user (section 4)

Decided without asking; each can be reopened.

1. **The 768 and 390 stages are the centred cover of the one 1440 photograph.** The frames crop tighter there (390 is a closer
   portrait of the same shot); one Poster field seeds all three widths.
2. **The 768 thumbnails are the whole pictures**, where the frame shows close-ups of them (its fills are scaled past the box).
3. **The mark's quarter is not seen**: the node's quarter is the band's own clay, so two shapes show at 1440 and 390, and 768
   draws none (the frame's are clipped off its block).
4. **The player and the rows draw a navy keyboard ring** on the published page. Paperback's have the tab stop and no ring.
5. **The release line may take two lines** (cap 41, Paperback's; one line would be 26 and cut the other layouts' sample lines),
   and **a title three** in the 768 cell (cap 44).
6. **`length`, `followCta` and `allCta` keep Paperback's judged caps** (8, 16, 16); the heading and View all at both caps wrap the
   heading at 390.
7. **The name caps at 55 in the byline, measured by hand** (two lines at 390 beside the longest views line), not the probe's 17,
   so no page's name cap moves: 26 on a layout-1 page, 15 on card 2. `limits.mjs --check` flags it at 390 (the wrap reads as an overlap).
8. **Lines sit within a row of the frame at 1440** (the 0.82 canvas's floor), and the 390 `View all ›` 3–4 px right of the frame's.
9. **The stage's YouTube picture is cropped at the sides** (YouTube's 4:3 file in a 1.38 box, `ytCover`, as Paperback's), and a
   list thumbnail the same.
10. **`VIDEO2_MIDCENTURY` repeats Paperback's three words** in its own table, and the five sample rows are Paperback's list itself.
11. **The 10 px Space Mono at 768 and 390** (bylines, release and views lines, 9 px badges) is taken as drawn (open question 9).

### Settled in section 5 — the repertoire

Section 5, 2026-12-17, on `midcentury-layout-2` (section 4 is `fb1eb6f`; `origin/main` still `bd1130c`). The section's call
(decision 6) was asked with the numbers in hand, four questions, all taken as recommended and written under *Seen at planning
time* with the five corrections to the planning table. Record: `notes/repertoire.md`, *Midcentury · layout 2*; `notes/templates.md`,
*Midcentury · layout 2 · The repertoire*.

**Read off the nodes** (`208:23207`, `208:3739`, `208:6745`; three `use_figma` walks, `get_design_context` on the mobile filters).
The numbers are `MC2_REPERTOIRE`'s and are listed under *Seen at planning time*. Every block's height sums from **whole-pixel
boxes at all three widths** (903; 859.98; 653.77), where the media's and the video's narrow blocks summed from the stated
percentages. Every ink is navy `scheme/2/text2` on the cream seat; the lit chip and the current page are `scheme/5` rust with
white, the arrows `scheme/8` navy with `scheme/3` cream. No nested mode, no mark (session 0's `208:3735` / `208:6741` are the video's).

**Built.** `MidcenturyRepertoire2` and `MC2_REPERTOIRE` (`EncoreSection.jsx`, before layout 1's `v0` block), dispatched inside
layout 2's seam: Paperback's arm is now `if (s.paperback || s.midcentury)` and hands both trees the one `g` (ten a page, two
columns down each at every width, the held window, `sheets`). `REPERTOIRE2_MIDCENTURY`, `songSeed` widened, the `fieldSeed` arm,
the three caps at index 1 and the ledger row `INLINE_OFF` `Midcentury.1.repertoire.songs.length` (`data.js`). `sectionVm`'s
`rep2mc` seeds the heading and keeps the design out of the count heading and `repCountTitles`; `titleWordEms` joins at design 1;
`'repertoire'` is in `MC2_STAGES` (`EncoreBuilder.jsx`). No new art, no new file: the pager's arrows are `McArrow`, the search
glyph is drawn in the tree.

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1440 / 1180): block **903.09 / 859.92 / 653.69**
against 903 / 860 / 654; the heading's box 49, 96, 46 tall; the chips 28 / 24.2 / 21.94 tall from 168.98; the search 429.43 × 46 at
961.59; the table 9 … 1431 (−8.23 … 776.24; −4.02 … 394.01), rows 103.77 / 109.23 / 74.36; the first title's box at 252.48 (frame
252.38), the artist's at 280.45 (280.38). **Ink against the 1× exports** (a pixel scan of seventeen bands a width, desktop at
`deviceScaleFactor: 1440 / 1180`): the heading's rows equal at 1440 and 390 and, after a −1 seat, at 768; the pager's cells on
the frame's rows and columns, and its `←` and `1` (scanned inside their fills) within a pixel of the nodes' at all three (the `←`
8 × 6 at 1440 against our 9 × 5); every rule on its row at 768 and 390, and at 1440 starting on the frame's row and 1.22 frame px
thick (a 1 px rule on the 0.82 canvas; read off the boxes, 223.97 and 327.74 against 224 and 327.77, not scanned at 4×). Blink sets League Spartan 2 px higher than Figma in the 20 and 17 px title
boxes and Space Mono's row number 1 px higher, so the table carries a seat for each (a `top`, no box moves); after it the titles,
the artist and the hint are within a row of the frame's at all three widths (the first title equal at 768 and 390, the tenth a
row off).

**Checked by hand** (`&cj=`, canvas and `&live=1`): 0 songs (*No songs yet.* in a ruled row, no pager), 3 and 7 (the short right
column closed with empty ruled cells), 60 (pager `← 1 2 3 … 6 →`, seven cells of 150 / 43 at every page, the block's height held:
`1 … 4 … 6` in the middle), unclamped 60-character titles and artists and a 40-character heading at 390 (each wraps, rows grow
together, nothing crosses; `rowPad` keeps air in a grown cell).

**Proofs.**

- **Two-server digest**, the old side a worktree at `fb1eb6f` on port 5191, this session's server on 5192, themes 0–9, canvas and
  `&live=1` as two pairs, each side on its own: 1,470 renders a side. **Only `repertoire` `arch=1` under theme 9 differs** (three
  widths, both pairs); themes 0–8 zero rows, Paperback's layout-2 repertoire among them (the widened arm); Midcentury `arch=0, 2, 3`
  zero rows. No render-path code changed after the pairs.
- `limits.mjs repertoire --themes=9 --designs=1 --extra-lines=heading,songs.title`: `heading` 31 (two lines, 390 binding; 18 on
  one), `songs.title` 23 (two lines, 390 binding; 14 on one, under the seed's 17, which wraps there by the call), `songs.artist`
  20 (one line at 390), tags held by the shared rows (five chips to a row at 390 with `All`). `--check` with the same flags: 0
  failing. `--seeds`, with and without `--designs`: 0 over. Nothing here is arithmetic or measured by hand; the title stands over
  the artist, so no row is shared. `fieldCap` / `colCaps` / `identityCap` compared by design before and after: only design 1's
  three numbers move (38 → 31, 26 → 23, 25 → 20).
- `ONLY=repertoire. node scripts/reach.mjs 9`: `eyebrow` at layout 1 alone, `sets` and `songs.length` at layout 3 alone; the rows agree.
- `inline-probe --theme Midcentury --layout 2 --cat repertoire --width 1440,768 --check`: PASS, 21 slots a width, 0 failing, 0
  dead click, 4 paged, 33 off.
- `focus-probe --prime --check`: PASS, 46 controls a width.
- `photo-probe` `--check`, `--blank`, `--drop`: PASS, 0 slots (the section draws no photograph).
- **Paperback's repertoire re-probed** after the shared arm: `inline-probe` PASS (23 slots), `focus-probe` PASS (48 controls).
- **The published tab** (`page-check.mjs Midcentury 1`: exit 0, no error, no sideways overflow at 390; and a walk of the real
  builder to the published tab at 1440, 768, 390 and a 1920 window, twice). *Video absent* (the seeded rows carry no link): the
  media's cream foot meets the repertoire's head with no gap or line, and the gallery's rust starts on the repertoire's foot row.
  *Video present* (five rows given YouTube links through the builder's state): `#video` (clay, 902.2 / 1088.2 / 1108) ends on
  the repertoire's first row at all four widths. The section is 902.9 / 859.9 / 653.7 tall. **By pointer**: `Wedding` leaves 8
  songs and no pager, the heading still `Repertoire`, the hidden status *8 songs in Wedding*; `All` restores 12 and the pager;
  typing `queen` leaves two rows, `queenzzz` the ruled *No songs match that.*; the pager's cells and both arrows turn the page in the
  published tab (1440 and 390), and a 60-song list was walked page by page in the harness. **By keyboard**: the search box rings navy (2 px) while typed in; Shift+Tab reaches the
  chips, each a tab stop with the navy 2 px ring 3 px off it, Enter lights `Club` (7 songs) and Space `All`; Tab reaches the
  pager's cells, Enter on `2` turns the page and the status reads *12 songs, page 2 of 2*. At 1920 the block keeps its 1440
  stage between cream gutters (the heading at 289), so the table's rules end 249 px inside each edge.
- `npm run build` passes. The root `index.html` was not refreshed.

**Left for the sweep.** `CLAUDE.md`: Midcentury's layout-2 repertoire is named nowhere (the keyboard paragraph's "the repertoire's
layouts 1 and 2 on every template" already covers it).

### For the user (section 5)

Decided without asking; each can be reopened.

1. **The search hint reads `Search songs or artists…`**, the words every template's search carries (and its accessible name); the
   frame types `Search songs or artist…`.
2. **A long heading may take a second line** (cap 31; one line would be 18). The frame's `Repertoire` is one.
3. **An artist's cap is one line at 390** (20; the seed's longest is 18); past it the line would wrap, not cut.
4. **A cell grown by wrapped copy keeps 12 / 10 / 8 px of air** over and under it (`rowPad`); the frame's cells have no vertical
   padding of their own.
5. **A short right column is closed with empty ruled cells**, so the table stays a rectangle; a list of one song is one cell and
   an empty one beside it.
6. **The chips are one height each width** (28 / 24.2 / 21.94), where the frame's lit chip is 0.2 and 1.54 shorter at 768 and
   390, and the lit chip keeps a 1 px rust outline so no chip changes size when picked.
7. **Titles are 17 at 768**, where the frame sets two of them at 16 (the import's shrink).
8. **At a window past 1440 the table's rules stop with the 1440 stage** (9 px inside it), the gutters plain cream.
9. **The row numbers are plain** (`1` … `10`, running on across pages: `11`, `12`), as the frame's.
10. **The empty states** are a ruled row reading *No songs match that.* (a search or chip with no match) or *No songs yet.*
11. **Lines sit within a row of the frame at 1440** (the 0.82 canvas's floor); the search glyph is a drawn 9-unit lens, 1 px
    shorter than the frame's at 1440.
12. **The 10 px Space Mono at 768 and 390** (chips, numbers, artists) is taken as drawn (open question 9).

### Settled in section 6 — the gallery

Section 6, 2026-12-17, on `midcentury-layout-2` (section 5 is `562d50f`; `origin/main` still `bd1130c`). The section's call
(decision 6) was asked with the numbers in hand, four questions, all taken as recommended and written under *Seen at planning
time* with the four corrections to the planning table. Record: `notes/gallery.md`, *Midcentury · layout 2*; `notes/templates.md`,
*Midcentury · layout 2 · The gallery*.

**Read off the nodes** (`208:23321`, `208:3854`, `208:6860`; one `use_figma` walk, `get_design_context` on all three). The numbers
are `MC2_GALLERY`'s and are listed under *Seen at planning time*. The block's height sums from the **stated percentages at 1440**
(15.6 + 6 + 42.24 = 63.84 against the head's 63.81; 63.81 + 12 + 539.17 = 615, the photograph's) and from **whole-pixel boxes at
768 and 390** (13 + 6 + 72 = 91; 91 + 10.3 + 313.69 = 414.99 against the photograph's 416, so the grid stretches by the pixel;
58 + 286.02 + 16.8 + 19 + 57.18 = 437). Every ink on the rust seat is navy `scheme/2/text2`; the tag and the disc are the lighter
rust `scheme/5/box1` with white. No nested mode, no keyline, no radius but the disc's.

**Built.** `MidcenturyGallery2` and `MC2_GALLERY` (`EncoreSection.jsx`, between `PaperbackGallery2` and `Gallery`), dispatched from
`Gallery`'s layout-2 seam: Paperback's arm is now `if (s.paperback || s.midcentury)` and hands both trees the one `g` (`pick`,
`src`). `GALLERY2_MIDCENTURY`, the widened `in` rows, hints and caps, the two `fieldSeed` arms, `IDENTITY_CHARS.gallery.title`
`[42, null]` and the ledger row `PHOTO_HEAD` `Midcentury.1.gallery.images` (`data.js`; `drawnRows`' gallery line was already
ungated). `sectionVm`'s `gal2` picks the template's table for the kicker, the tag and the label, the heading is seeded beside
Paperback's, `titleWordEms` joins at design 1, and `'gallery'` is in `MC2_STAGES` (`EncoreBuilder.jsx`).
`SEEDS.Midcentury.layouts[1].gallery` (seven of the set's own files, no new one) and a `FOCUS` row for the tall street file
(`photos.js`). No new art: the play mark is the video's triangle, the `✕` a drawn cross.

**The viewer** (no frame draws it): Paperback's recipe (a sibling of the stage, focus and scroll lock off a callback ref with a
React 19 cleanup, Escape, the arrow keys, a click outside closes) on a 94 % `#15263A` scrim with rust discs, white lucide marks and
a cream `n / N`. One thing of its own: **closing hands the focus back to the label** (`opener`, a `useRef`; no effect), so a
keyboard visitor is not dropped at the page's top.

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1440 / 1180): block **806.97 / 568.98 / 436.98**
against 807 / 569 / 437; the photograph 772.88 × 614.99 at (48.99, 95.99), 411.02 × 416, 342.03 × 286.02; the tiles 266.59 × 263.59
from (845.85, 171.8) and 139.36 × 152.2 from (452.98, 178.28) (the frame's rows are 151.69: the grid stretches to the photograph's
foot, the 1 px the 768 column is short by); the tag 99.17 × 25.99 at (58.98, 105.98) against 99.23 × 26 at (59, 106); the heading's
box 42.24 / 72 / 19 tall; the play mark's centre at (436, 378.9) against the disc's (435.4, 378.9). **Ink against the 1× exports**
(a pixel scan of five boxes a width, the tag's white inside its own fill, desktop at `deviceScaleFactor: 1440 / 1180`): after the
seats, the kicker, the heading, the label and the tag are on the frame's rows at 1440 and 768 and within a row at 390, and within
1–2 columns everywhere (the 390 label 1–2 px right: the import's fixed-width text box). Blink seats League Spartan 2 px higher
than Figma in the 44 px head at 1440 (none at 38 or 20), and Space Mono 1 px higher in the tag at all three widths and in the 768
head: each is a `top` on the ink, no box moves. The served Space Mono holds neither `✕` nor `▶` (each falls back, at a 0.602 em
advance against the face's 0.612), so the cross is drawn, 0.68 em square on the frame's rows.

**Checked by hand** (`&cj=`, canvas and `&live=1`, three widths): 0, 1, 4 and 12 photos and a list with gaps keep the block's
height (an empty slot is a navy cell with the initials in cream; with no photo the label is a picture); the kicker emptied, the head
emptied and all four fields emptied (the label reads its seed again; the tiles grow to the photograph's foot); every field at its
cap in prose and in `W`: nothing leaves the stage or scrolls sideways (the heading fits its widest word; at 768 a 31-character
kicker beside a 12-character label takes a second line, *For the user* 1).

**Proofs.**

- **Two-server digest**, the old side a worktree at `562d50f` on port 5195, this session's server on 5196 (restarted before its
  side), themes 0–9, canvas and `&live=1` as two pairs, each side on its own: 1,470 renders a side. **Only `gallery` `arch=1`
  under theme 9 differs** (three widths, both pairs); themes 0–8 zero rows, Paperback's layout-2 gallery among them (the widened
  arm and `gal2`); Midcentury `arch=0, 2, 3` zero rows, and the video's rows, which seat the same street file, do not move (the
  `FOCUS` row is read for a list slot alone). No render-path code changed after the pairs.
- `limits.mjs gallery --themes=9 --designs=1` (no `--extra-lines` flag): `kicker` 32 (one line of its 208.89 column at 768),
  `heading` 17 (two lines at 768, the frame's own two; 18 on the one line at 1440), `featureTag` 29 (one line in half the 390
  photograph), `viewLabel` 12 (its third of the 768 row). `--check`: 0 failing. `--seeds`, with `--designs`, with `--themes`
  alone and bare: 0 over. The head row two fields share is bounded before measuring (the label at most a third of it, the kicker
  and heading the rest); nothing is arithmetic or measured by hand. `fieldCap` / `colCaps` / `fieldShown` / `fieldSeed` /
  `identityCap` compared for every template and design before and after: only Midcentury's design 1 moves (ten rows).
- `ONLY=gallery. node scripts/reach.mjs 9`: `kicker` at layouts 1, 2 and 4, `railLabel` at 1, `featureTag` and `viewLabel` at 2,
  `youtube` at 1 and 2; the rows agree.
- `inline-probe --theme Midcentury --layout 2 --cat gallery --width 1440,768 --check`: PASS, 4 slots a width, 0 failing, 0 dead
  click, 0 off. No `INLINE_OFF` row was needed, and no two fields share seed words.
- `focus-probe --prime --check`: PASS, 5 controls a width.
- `photo-probe` `--check`, `--blank` (5 appended), `--drop`: PASS, 5 slots and 6 clicks a width, 2 off through `PHOTO_HEAD`.
- **Paperback's gallery re-probed** after the shared arm: `inline-probe` PASS (4 slots), `focus-probe` PASS (5 controls),
  `photo-probe --check` PASS (5 slots).
- **The published tab** (`page-check.mjs Midcentury 1`: exit 0, no error, no sideways overflow at 390; and a scripted walk of the
  real builder to the published tab at 1440, 768, 390 and a 1920 window, every click scoped to `#gallery` and its control's
  name). The repertoire's cream foot meets the gallery's rust and the gallery's foot pricing's navy with no gap or line (0 px
  between the boxes at all four). The section is 807 / 569 / 437 tall, 806.5 at 1920 on its 1440 stage between rust gutters.
  **By pointer**: a tile moves its photo into the large seat and takes the 3 px navy ring, a second click hands it back; the label
  opens the viewer on the large photo (`1 / 7`, the page's scroll locked), over the pinned bar (the pointer finds the dialog at
  the bar's seat and the close disc at its own), Next steps, Close shuts and the focus is the label's. **By keyboard**: Tab
  reaches the label and the four tiles (the label alone at 390), each with the navy 2 px ring 3 px off it; Enter opens the
  viewer, → steps, Tab rings the close disc in cream, Escape closes it and the ring is back on the label; Space and Enter on a
  tile pick it and hand it back. **With a YouTube link** (set through the builder's state): the disc is drawn, a click mounts the
  `youtube-nocookie` player in the photograph's place at 1440 and 390; in the harness a tile stops it, with `&embeds=0` the
  disc is a link out in a new tab, and by keyboard the disc is the first tab stop (the navy 2 px ring 3 px off it) and Enter
  mounts the player, at all three widths.
- `npm run build` passes. The root `index.html` was not refreshed.

**Left for the sweep.** `CLAUDE.md`: `.hv-focus`'s list and the *Accessibility* paragraph name Paperback's layout-2 gallery, not
Midcentury's; the preview's `transform` note names "the layout-3 gallery viewer (and Paperback layout 2's)"; *twenty things read
`s.live`* names "layout 3's fullscreen viewer (and Paperback layout 2's)".

### For the user (section 6)

Decided without asking; each can be reopened.

1. **At 768 a kicker near its cap beside a label near its cap takes a second line** (each cap is measured beside the other's
   seed; one line beside a 12-character label would be 28, not 32). Nothing clips. Paperback's gallery does the same.
2. **The viewer's look** is the template's, not a frame's: a navy scrim, rust discs with white marks, a cream counter.
3. **Closing the viewer returns the focus to the label** that opened it (Paperback's leaves it on the page).
4. **Photos six and seven**, which only `View list` shows, are seeded with the singer at the microphone and the armchair
   portrait, the two largest files left in the set.
5. **The street tile is cropped from its top** (`FOCUS`), so the head stays in the near-square tile; a centred crop cut it at the chin.
6. **The tag takes at most half the photograph's width and the label a third of its row**, each wrapping past it.
7. **With the kicker or the heading emptied the tiles grow** to keep the column level with the photograph's foot.
8. **The `✕` and the play mark are drawn**, the cross 0.68 em square; the served Space Mono has neither glyph.
9. **At a window past 1440 the block keeps its 1440 stage** between rust gutters.
10. **A long heading may take a second line at 1440 too** (it is fitted to its widest word, then wraps between words).
11. **The 9 and 10 px Space Mono at 768 and 390** (the tag, the 390 label) is taken as drawn (open question 9).

### Settled in section 7 — the pricing

Section 7, 2026-12-17, on `midcentury-layout-2` (section 6 is `d7fd5c1`; `origin/main` still `bd1130c`). The section's call
(decision 6) was asked with the numbers in hand, four questions, all taken as recommended and written under *Seen at planning
time* with the six corrections to the planning table. Record: `notes/pricing.md`, *Midcentury · layout 2*; `notes/templates.md`,
*Midcentury · layout 2 · The pricing*.

**Read off the nodes** (`208:23355`, `208:3889`, `208:6878`; three `use_figma` walks, `get_design_context` on the desktop). The
numbers are `MC2_PRICING`'s and are listed under *Seen at planning time*. Every block's height sums from **whole-pixel boxes** at
all three widths. The band is navy `scheme/8/bg`; the card rust with white ink; the eyebrow, stars and second chip clay; the first
chip brown under a nested `Scheme 2` mode; the tag `scheme/8/box1`; the pill's outline `scheme/5/inactive/border`.

**Built.** `MidcenturyPricing2` and `MC2_PRICING` (`EncoreSection.jsx`, after `PaperbackPricing2`), dispatched from `Pricing`'s
layout-2 seam: Paperback's arm is now `if (s.paperback || s.midcentury)` and hands both trees the one `g` (`chip`, `setChip`).
`PRICING2_MIDCENTURY`, the widened `tiersSeed` and `tierCols`, the `in` rows (`eyebrow`, `badgeRing` and `perks` gain design 1;
`images`, `note`, `featsLabel` and `sub` lose it), hints, caps, the `fieldSeed` arm and the ledger rows (`data.js`). `sectionVm`'s
`price2` picks the template's table for the eyebrow, the tag, the pill and the chips, the heading is seeded beside Paperback's,
`titleWordEms` joins at design 1, and `'pricing'` is in `MC2_STAGES` (`EncoreBuilder.jsx`). `limits.mjs`'s row gate names both
templates. Art: `McTrio`, `McArch` (both arches match their nodes), `McStars`, `McBolt`; the turning arrow is drawn in the tree
(no art file holds one, and the served Space Mono has no `↻`). No photograph.

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1440 / 1180, the one-package list the frames
draw): block **802.96 / 860 / 897.98** against 803 / 860 / 898; the card 659 × 610 at (732, 96.5), 722.64 × 472.21 at y 300.21,
342 × 476 at y 333.8; the heading 659 × 108 / 722.66 × 40 / 342 × 76; the price 253 × 84 / 190 × 63 / 175 × 59 (the 390 import's box
is 177). **Ink against the 1× exports** (a pixel scan of 22–27 boxes a width, each against its own region's commonest colour, so
the card's ink against rust and the tag's against its navy; desktop at `deviceScaleFactor: 1440 / 1180`): after the seats every
box is on the frame's rows and columns within 1 px (the chips' words, the 768 and 390 stars, price and unit re-scanned with regions
strictly inside their fills, the price's stopping above the rule), but for **the 390 stars** (2 px right and 1 down: the drawn
stars' side bearing), **the 768 and 390 chips' words** (2–3 px right of the frame's, whose glyph slots are the fallback faces'), **the rule** (ours 2 px lower at 768 and 6 at 390: it stands at its
placeholder's seat, where the import draws it over the gap), **the pill's label** (1 px high at 1440 and 390; the shared
`MidcenturyPill2` takes no seat) and **the first chip's words** (7 px left at 1440: the frame's fallback `↻` is wider than its text
box, so its words run into the right padding; ours keeps the padding even). Seats: the tag's words −1 / −1 / −1.5, the 768 and 390
names −1, their features +1, the 390 length +1.5. The 390 price is the node's 58 px (its ink is 172 wide in the export, as ours), though
its box is 177: the gap to the unit is the node's 6.98 and that 2.1, so the unit keeps the frame's x.

**Checked by hand** (`&cj=`, canvas and `&live=1`, three widths): one package (no picker), the seeded three, a two-package list
with every field at or past its cap (clamped with `…`; the card grows, nothing leaves the stage or scrolls sideways), an emptied
list (`No packages yet.`), the eyebrow, quote and highlights emptied (the head re-centres at 1440). Live in the harness at 1440 and
390: a press on a name pill shows that package and drops the tag from a package that is not Featured; Tab reaches each pill with a
2 px cream ring; Enter and Space pick; `aria-pressed` follows; the plan button links to `#form`.

**Proofs.**

- **Two-server digest**, the old side a worktree at `d7fd5c1` on port 5198, this session's server on 5199 (restarted before its
  side), themes 0–9, 1,470 renders a side, canvas and `&live=1` as two pairs, one side at a time: the only files that differ are
  `cat_pricing_arch_1_theme_9` at the three widths, in each pair. Themes 0–8 zero rows (Paperback's `arch=1` among them),
  Midcentury `arch=0`, `2` and `3` zero rows. After the digests one comment in `MC2_PRICING`'s head changed and nothing else (a 390 price size tried and reverted to the digested
  58 / 9.1; `git diff` showed the comment alone). The digest renders a section alone, so the
  calendar's and form's package list on a card-2 page (*For the user* 14) is outside it.
- **The cap audit** (`fieldShown` / `fieldCap` / `colCaps` / `fieldSeed` / `identityCap`, `tiersSeed` and `tierCols`, every
  template × category × design 0–5, before and after on the final tree): the only rows that differ are Midcentury's pricing at
  design 1. The first cut of `badgeRing`'s row moved its cap at the unreachable designs 4 and 5 of every template; the row is now
  written out to six indexes and they read 29 again.
- `limits.mjs pricing --themes=9 --designs=1`: `heading` 29 (two lines at 390, one at 768: desktop 39, tablet 30, mobile 29),
  `eyebrow` 50, `tiers.name` 22, `tiers.price` 9, `tiers.feats` 66 a line and 9 lines (the 768 and 390 cards), `tiers.length` 47,
  `unit` 52, `reviews` 47, `rating` 40, `perks` 40 a chip, `cta` 37, `badgeRing` 26; all measured, none arithmetic or by hand.
  `perks`' count stays the user's 3 (Paperback's) where the probe reads 2 at 390, so **`--check` needs `--extra-lines=perks#`**:
  with it 0 fail. `tiers.blurb` (160), `quote` (260) and the price numeral (6) keep their rows; the probe reads more. `--seeds`
  0 over, with `--designs=1`, without it, and over all twelve categories.
- `ONLY=pricing. node scripts/reach.mjs 9`: `badgeRing`, `perks` and `tiers.length` at layout 2 alone, `eyebrow` at 1 and 2,
  `featsLabel`, `intro` and `offer` at 3, `sub` and `rowCta` at 1, 3 and 4; the rows agree.
- `inline-probe --theme Midcentury --layout 2 --cat pricing --width 1440,768 --check`: PASS, 21 slots hit a width, 0 WRONG /
  NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead click, 21 off (the packages the card does not show, and the tags). The tag's
  words open their box on the canvas. `focus-probe --prime --check`: PASS, 44 controls a width (768 re-run alone after a
  `Connection closed`). `photo-probe` `--check`, `--blank` and `--drop`: PASS, no slot (the design reads no photo).
- **Paperback's layout-2 pricing re-probed** (the seam arm and `sectionVm`'s arms are shared): `inline-probe` PASS, 20 slots a
  width, 22 off; `focus-probe` PASS, 44 controls a width; `photo-probe --check` PASS. Its digest rows are zero.
- **The published tab** (`page-check.mjs Midcentury 1`: no console error, the warnings headless WebGL's, 0 px of sideways scroll
  at 390, every pricing pill answering the control probe; then a scripted walk at 1440, 768, 390 and a 1920 window, every click
  scoped to `#pricing`): the block is 803 / 879 / 936 / 803 tall, flush with the gallery above and the calendar below (0 px each,
  straight seams, the arch standing on the foot at 1440 and 1920); a press on the third name pill shows the Festival Set without
  the tag; Shift+Tab and Enter return to the Wedding Set with a 2 px cream ring on the pill (seen in the 1920 picture); Tab
  reaches the plan button, Enter and a click on it land on the form. At 1920 the card stands at x 972, the 1440 stage centred.
- `npm run build`: clean.

### For the user (section 7)

Decided without asking; each can be reopened.

1. **The rule stands at its placeholder's seat**, 2 px lower than the 768 frame draws it and about 6 lower at 390 (the import
   places it absolutely, over the gap above).
2. **Even padding in the first chip**: the frame's arrow glyph is a fallback wider than its box, so its words sit 7 px further
   right than ours at 1440.
3. **The turning arrow and the bolt are drawn**, the bolt navy where the frame's is the system's yellow emoji.
4. **The picker's look** is the template's, not a frame's: square pills in the chips' box, the shown one rust, the others outlined
   in cream, a name past its room cut with an ellipsis.
5. **With the picker the narrow blocks are taller than the frames** (879 against 860, 936 against 898 with the three seeded
   packages); with one package they are the frames' heights.
6. **A third highlight makes a second row of chips at 390**; the cap stays three (Paperback's), and `--check` needs
   `--extra-lines=perks#`.
7. **The reviews count and the rating share a line** that wraps when both are long (caps 47 and 40, each measured beside the
   other's seed, as Paperback's).
8. **A long unit or price wraps the price row** rather than shrinking the price; a price with no digit sets at 60 % and wraps.
9. **The tag is one line with an ellipsis**, at most half the card wide and never narrower than the frame's.
10. **The pill is at least the frame's width**, its label at the left; a long label wraps inside it.
11. **The pill's label sits 1 px higher than the frame's at 1440 and 390**, as the shared pill draws it in the earlier sections.
12. **Nine features** is the cap: what the 768 and 390 cards hold inside the frames' heights (1440 holds sixteen).
13. **At a window past 1440 the block keeps its 1440 stage** between navy gutters, the arch with it.
14. **A card-2 Midcentury page's form reads the pricing's new seed** through `pageTiers`: the published page's form shows
    `£1,200` (observed). What it showed before this section was not observed; by the code it was layout 1's list.
15. **The 8 to 11 px Space Mono at 768 and 390** (the tag, the length, the eyebrow, the features) is taken as drawn (open question 9).
16. **The heading's cap is 29, one over the seed's 28**, and the price's 9 is one line at 390: both are the frames' own line
    counts, measured without `--extra-lines`, though the tree would wrap either.
17. **The plan button's focus ring is the browser's own** (`auto 1px`), as the shared pill has it in sections 1–6; it was read
    off the computed style and not pictured. The name pills' cream ring was pictured.
18. **The 390 stars stand 2 px right of the frame's**, and the chips' words 2–3 px right at 768 and 390.

### Settled in section 8 — the calendar

Section 8, 2026-12-17, on `midcentury-layout-2` (section 7 is `aeff454`; `origin/main` still `bd1130c`). The section's call
(decision 6) was asked with the numbers in hand, four questions, all taken as recommended and written under *Seen at planning
time* with the six corrections to the planning table. Record: `notes/calendar.md`, *Midcentury · layout 2*; `notes/templates.md`,
*Midcentury · layout 2 · The calendar*.

**Read off the nodes** (`208:23433`, `208:3963`, `208:6950`; `use_figma` walks, `get_design_context` on the desktop band, the
tablet heading row `208:3977` and a mobile row `208:6963`). The numbers are `MC2_CALENDAR`'s and are listed under *Seen at planning
time*. The 1440 and 390 blocks sum from **whole-pixel boxes** (900.5, 701.49); the 768 frame clips 838.67 of content at its fixed
837, so the foot padding there is 77 less that 1.67. The band is brown `scheme/6/bg`; the picked row rust with white ink and a navy
disc; the others navy with cream ink, a cream outline disc and a cream foot rule inside the box (so the picked row is the rule's
height shorter). No nested mode.

**Built.** `MidcenturyCalendar2` and `MC2_CALENDAR` (`EncoreSection.jsx`, after `PaperbackCalendar2`), dispatched from `Calendar`'s
layout-2 seam ahead of Paperback's line with the same `g` (`cur`, `setSel`, `blocked`). `CAL2_MIDCENTURY` (heading and the three
tabs), the widened `slotsSeed`, the `in` rows (`eyebrow` and the three tabs gain design 1, `prompt` loses it), hints, caps, the
`fieldSeed` arms and `INLINE_OFF`'s `Midcentury.1.calendar.slotCta` (`data.js`). In `sectionVm` Paperback's layout-2 arm now picks
the template's table once (`cal2`) and runs for both: the line, the tabs, the arrows' name, the trimmed labels and the live resting
cue; the heading is seeded beside Paperback's, `titleWordEms` joins at design 1, `'calendar'` is in `MC2_STAGES`, and the inline
editor's two-part slot price names both templates (`EncoreBuilder.jsx`). `limits.mjs`'s `PRICE_SEATS` names both. Art: `McDome
dir="down"` (the node is a plain half-circle) and `McArrow` for the frame's Inter `→`, sized to that glyph's 12 × 10 ink at 16 with
a 2 px stroke; the tab's dot is drawn. **Glyphs by advance** in the served faces: Space Mono holds `↓`, `·` and `…`, League Spartan
`®` and `£`. No photograph, no date maths in the tree.

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1440 / 1180, the four seeded rows): block
**900.44 / 836.84 / 701.44** against 900.5 / 837 / 701.5; the picked row 129.58 / 107.47 / 98.67 and the others 130.5 / 108.47 /
99.61; the heading 756 × 104 / 533 × 150 / 345.3 × 114; the mark column 225 / 215 / 126.5; the half-disc 79.2 × 39.6 at
(1265.8, 39.6) and 75.69 × 37.84 at (662.3, 779). **Ink against the 1× exports** (a pixel scan of 26 / 25 / 17 boxes, each against
its own region's commonest colour, the rows' ink against rust or navy; desktop at `deviceScaleFactor: 1440 / 1180`): after the
seats every box is on the frame's rows and columns within 1 px, but for **the first tab** (the frame's stands 8 to 10 px right of
ours at 1440 and its words end 3 px later at 768 and 390: its text boxes overrun the import's fixed frames, and ours takes the
flow gap), **two desktop amounts and one 390 amount** (2 to 3 px narrower in the frame: the import sets those rows a pixel
smaller) and **the 390 fourth mark** (2 px lower at its top). Seats: the two labels +1 at 1440 and 768, the 1440 weekday +1.5 and
amount +1, the kind +1 at every width, `From` +0.5 / +1, the 390 amount +0.5. The dot is 0.77em in a 1.39em cell, measured on
the exports (the frame's `●` is a fallback glyph, wider than Space Mono's advance).

**Checked by hand** (`&cj=`, three widths). On the canvas: the seeded four rows; an emptied list (`No dates yet.` in one navy
row); the line, the tabs and the heading emptied (each goes, the rule stays); a row with no kind, with no price and with no date;
**the widest marks** (`NOV 30` 231.1, `MAR 30` 228.5, `MAY 28` 224.3 against the 225 column at 1440; 163.6 in 215 at 768, 124.5
in 126.5 at 390). The first cut gave the column a minimum width, and `NOV 30` pushed its row's weekday 6 px right of the others
at 1440; it is now a set width, the ink runs up to 6 px into the 25.2 gap and every weekday stands at x 319 / 284 / 181.4. **On
the final tree, `&live=1&today=2026-12-17`**, every field typed past its final cap, one booked day and one typed past date:
each field is cut at a word with `…`; the three long tabs stay on the line's row at 1440 and wrap under it at 768; the two labels wrap to two
lines in their cell at 768; the long price sets beside `Wednesday` at 1440 and 768 and breaks to two lines beside `Wed` at 390;
the heading takes three lines at 768 and four at 390; nothing scrolls sideways. The booked row and the past row each dim their
content to .38, are no button and carry no link, at all three widths; the two open rows are buttons with `#form` arrows (no
arrow at 390). A typed `open` in the past cued no row.

**Proofs.**

- **Two-server digest**, the old side a worktree at `aeff454` on port 5198, this session's server on 5199 (restarted before its
  side), themes 0–9, 1,470 renders a side, canvas and `&live=1` as two pairs, one side at a time: the only files that differ are
  `cat_calendar_arch_1_theme_9` at the three widths, in each pair. Themes 0–8 zero rows (Paperback's `arch=1` among them),
  Midcentury `arch=0`, `2` and `3` zero rows. **One edit came after** (the mark column's set width): this session's server was
  restarted and theme 9 digested again, both pairs, 147 renders each: the same three files differ, and the seeded desktop render
  is byte-identical to the first new side's. `--check`, `--seeds`, the audit, `inline-probe`, `focus-probe` and the build were
  re-run on that tree (the audit unchanged, the rest passing as below).
- **The cap audit** (`fieldShown` / `fieldCap` / `colCaps` / `fieldSeed` / `identityCap`, the seed resolvers and every ledger
  through `inlineRule`, every template × category × design 0–5, 114,540 rows, before and after on the final tree): the only rows
  that differ are Midcentury's calendar at design 1 (and `slotsSeed('Midcentury', 1)`). `eyebrow`'s row is written out to six
  indexes, every other one the 39 it read through `'*'`; `heading`'s is Headliner's `[14, ·, 35, 23]` as `specAt` resolved it.
- `limits.mjs calendar --themes=9 --designs=1`: `heading` **41** (46 / 46 / 41, three lines at 390), `slots.kind` **15**
  (124 / 41 / 15), `slots.price` **21** (57 / 21, with the price samples), `availLabel` **15** and `dateLabel` **7** (768, the
  probe's `overlap` at 8; read as the pair wrapping in the 167 cell, not examined further). **By direct measure**, since the probe reads each seat's own lines and not a row wrap:
  `eyebrow` **20**, the longest line that keeps the tabs on its row over the probe's three prose samples, the others at their
  seeds (70 or more / 31 / 20; the probe's own rule reads 30). **By hand**: the three tabs stay at Paperback's **24**, under the
  direct measure (37 at 390 for the first, 52 and 51 at 768). `slotCta` is not drawn and keeps `'*'`'s 26. `--check`: 0 fail,
  **no `--extra-lines` flag**. `--seeds`: 0 over, with `--designs=1` and without.
- `ONLY=calendar. node scripts/reach.mjs 9`: `eyebrow`, `slots` and the three tabs at layout 2 alone (`tabPackages`,
  `tabEnquire`, `dateLabel` and `availLabel` at 1440 and 768, not 390), `heading` at 2 and 4, `prompt`, `time` and `cta` at 1,
  3 and 4, `slotCta` in 2 of the 6 renders (the arrows' name, not printed); the rows agree.
- `inline-probe --theme Midcentury --layout 2 --cat calendar --width 1440,768 --check`: PASS, 19 slots hit a width, 0 WRONG /
  NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead click, 1 off (`slotCta`). `focus-probe --prime --check`: PASS, 21 controls
  a width. `photo-probe` `--check`, `--blank` and `--drop`: PASS, no slot.
- **Paperback's layout-2 calendar re-probed** (the seam, `sectionVm`'s arm and the price split are shared): `inline-probe` PASS,
  19 slots a width; `focus-probe` PASS, 21 controls a width. Its digest rows are zero.
- **The published tab** (`page-check.mjs Midcentury 1`: no console error, the warnings headless WebGL's, 0 px of sideways scroll
  at 390; then scripted walks at 1440, 768, 390 and a 1920 window, every click scoped to `#calendar`): the block is 900 / 837 /
  701 / 900 tall, straight against the pricing above (its arch on its own foot) and the map below. At rest the first row is
  rust (the seeded cue, counted from today). A click on the second and third rows moves the rust and the navy disc; a second
  click unpicks and the first row is cued again; a click on the fourth arrow picks its row and lands on the form; the three tabs
  land on the calendar, the pricing and the form. By keyboard, Tab reaches **11 stops in order at 1440, 768 and 1920** (three
  tabs, then each row and its arrow) **and 5 at 390** (one tab, four rows), none lost; Enter and Space pick and unpick a row,
  `aria-pressed` follows, Enter on an arrow picks and goes to the form. Every stop's computed ring is 2 px solid cream; **pictured**:
  a tab's at 1440, a row's at 1440, 768 and 390, an arrow's at 1440 and 768. At 1920 the 1440 stage is centred between brown
  gutters, the half-disc with it (x 1505). **A walk that takes a clipped screenshot between Tab presses loses the focus at 768**
  (Paperback's calendar the same): the order was read without pictures, the rings pictured by viewport.
- `npm run build`: clean.

**Not observed**: a touch screen, a screen reader, the tab's and the arrows' rings at 390 and 1920 as pictures (computed style
only), the editor's panel by hand (the three probes drive it), and a card-2 page with the form or the pricing removed (the arrows'
and tabs' fallbacks are `sectionVm`'s, unchanged).

### For the user (section 8)

Decided without asking; each can be reopened.

1. **The tabs take the flow gap from the right edge**, so the first one stands 8 to 10 px left of the 1440 frame's (3 px at 768
   and 390), whose text boxes overrun their fixed frames.
2. **The dot and the arrow are drawn**: a 0.77em disc in the fallback glyph's 1.39em cell, and `McArrow` at Inter's 12 × 10 ink.
3. **The 768 foot padding is 75.33**, not the node's 77: the frame clips its content at 837, and the block is 837.
4. **At 768 the half-disc keeps 20 from the band's foot** as the list grows; at 1440 it keeps 39.6 from the top. Past 1440 it
   stays with the 1440 stage.
5. **The unpicked row's rule is inside its box** (an inset line), and every row height is a minimum: a kind that wraps grows it.
6. **Seats** of 0.5 to 1.5 px on the small Space Mono lines, the 1440 weekday and amount, set from the exports.
7. **The line's cap is 20** (what keeps the tabs on its row at 390), under Paperback's 26; **the tabs keep Paperback's 24** by
   hand; **the date label's is 7** and the heading's 41.
8. **Several long head-row fields together wrap the tabs under the line**; each cap was measured beside the others' seeds.
9. **The seeded line is not clamped**: a long first name (`Book <first word>®`) wraps the head row.
10. **The two labels wrap in their 167 cell at 768** when both are at their caps, growing up from the heading's foot.
11. **The tabs and the arrows take the cream `.hv-focus` ring** as the rows do (Paperback's links keep the browser's).
12. **A booked or past row dims its content only**: the navy ground and its rule stay at full strength.
13. **A mark wider than its column runs into the gap** (up to 6 px of the 25.2 at 1440, `NOV 30`), so the rows stay aligned
    (the user's call 3) and the mark is not shrunk.
14. **The empty list** reads `No dates yet.` in one navy row; a row with no date keeps its mark column's room; a row with no kind
    keeps the weekday at the column's top.
15. **One size for the amounts** (29 and 21) where the import sets three rows a pixel smaller.
16. **The 9 to 12 px Space Mono** (`From`, the kind, the labels, the 390 tab) is taken as drawn (open question 9).
17. **The tabs' field defaults name Paperback's table** (`d: CAL2_PAPERBACK.…`, the same words); `fieldSeed` and `sectionVm` read
    `CAL2_MIDCENTURY`, so the two can part by editing that table alone.

### Settled in section 9 — the map

Section 9, 2026-12-17, on `midcentury-layout-2` (section 8 is `7846301`; `origin/main` still `bd1130c`). The section's call
was asked with the numbers in hand, four questions, all taken as recommended and written under *Seen at planning time* with
the six corrections to the planning table. Record: `notes/map.md`, *Midcentury · layout 2*; `notes/templates.md`,
*Midcentury · layout 2 · The map*.

**Read off the nodes** (`208:23513`, `208:4042`, `208:7003`; `use_figma` walks of every node, `get_design_context` on the
desktop map art alone, pixel scans of the three raster fills). The numbers are `MC2_MAP`'s and are listed under *Seen at
planning time*. The 1440 block is 96 + 708 + 96, the 390 block sums exactly (1289.71); **the 768 frame clips 860.73 of
content at its fixed 860**, so the foot padding there is 71, the node's 72.37 less the difference and the list's 0.63
overrun. The band is pale blue `scheme/7/bg`, the travel card navy, the map card cream on a sand drawing. No section mode;
the seven nested `Device = Mobile` modes on desktop nodes change text styles only, and every size is the node's.

**Two numbers differ from the planning bullet, both from the 1× export.** The map card's venue stands in a **30** box at
1440, not the node's 29: with 29 the art drew 1.5 px tall of the export and the venue and place line 1 px high. And the
desktop content grid, absolute at y −3.02 in the frame, **takes the flow seat** (96 from the band's top), so every desktop
ink row is 3 px under the export's; the ink check below shifts the export by that 3.

**Built.** `MidcenturyMap2`, `MC2_MAP`, `MC2_MAP_PINS`, `MC2_MAP_AT` and the literal `MC2_MAP_RULE` (`#808080`)
(`EncoreSection.jsx`, before `EventsMap`), dispatched from `EventsMap`'s layout-2 seam, which now runs for Paperback **or**
Midcentury and hands both the same `g` (`pages`, `pg`, `first`, `shown`, `feat`, `gig`, `rowsOf`, `onPick`, `zoom`,
`setZoom`, `setPage`, `stats`, `dir`, `win`). In `data.js`: `MAP2_MIDCENTURY`, `MAP2_SEEDS` (so `map2Seed`, `mapHeadingSeed`
and `fieldSeed`'s map arm read the template's table), `mapCueOf` for both templates, the `in` rows (`chipLabel` and `status`
gain design 1, `listLabel` keeps `[0, 1]`, `terms`, `homeCaption` and `venueCaption` lose it), four hints, the caps, and the
`INLINE_HEAD` and `INLINE_LINES` rows under `Midcentury.1.map.*`. In `EncoreBuilder.jsx`: `vm.mapChip` and `vm.mapFoot` for
both templates, `'map'` in `MC2_STAGES` and in the design-1 `titleWordEms` list, and **`vm.mapStatEms`** (Midcentury's design 1
alone: each stat value's widest word in League Spartan ems), which the tree reads to set a long word smaller in its tile
(`min(the frame's size, tile ÷ ems ÷ 1.06)`) instead of breaking inside it. `limits.mjs`'s `rowsAt` writes rows 0, 1 and
2 for Midcentury's design 1 (the cue's row, so the featured venue and city are probed; Paperback's `[0, 1]` unchanged), and
its `FLOOR_AT` gives `map.travelTime` and `map.fee` the fitted seats' 75 % floor there.
`MidcenturyPill2` gained two props, `drawn` (the arrow as `McArrow` in Space Mono's advance, where the other callers type
`→`) and `ring` (the `.hv-focus` class on a pill that links); callers that pass neither render as before (the digest's zero
rows). Art: `McTrio`, `McArrow`, `McArrowNE`, `McPlus`, `McMinus`, all already in `midcenturyArt.jsx`; the street grid and
the two roads are an inline SVG (`PB2_ROADS`' two angles, the frame's). No raster, no `RealMap`, no tile or Photon request,
no photograph, no date maths in the tree.

**Measured against the frames** (the harness, `getBoundingClientRect()`, desktop × 1440 / 1180): block **899.96 / 859.86 /
1289.48** against 900 / 860 / 1289.71. **Ink against the 1× exports** (every text leaf's ink box against its region's
commonest colour, desktop at `deviceScaleFactor: 1440 / 1180` with the export shifted 3 px): every box within 1 px at the
three widths but for the first desktop row's status tag (1 to 2 px lower at its foot), the 768 venues of rows 3 and 4 (2 px,
the frame's own wobble between rows) and horizontal differences that are the import's overruns (the tag's words past its
box, the 768 pills 2 px, the 768 status tag 3 px, `Updated 2m ago` 2 px and `Expand view` at 768). Colour runs across the 1440 export at three
columns and four rows agree on the card, the tiles, the two pills (146 and 182 wide), the date tiles, the rules, the tag,
the art box, the grid lines and the roads. **The seeded venues `Hidden Warehouse` and `The Deaf Institute` are cut with an
ellipsis at 768** (180 and 173 px of words in a 168 box), as the frame cuts its own; **ours cuts `The Deaf Institute` one
glyph earlier, 12 px**: the frame's venue column is 170.5, because its status tag's words overrun the tag's box by 3 px
(read off the export: the words end 3 px further right against the same right edge), and ours gives the tag its words'
width. Seats, each a `top` on the ink after
the boxes agreed, are the third number of each `[size, line box, seat]` triple in `MC2_MAP`.

**Checked by hand** (`&cj=`, three widths, `&live=1&today=2026-12-17`; the empty list and the long copy again on the final
tree, canvas and live). **Twelve gigs, half with a tickets link**: three
pages; the pager (the repertoire's dress) by pointer through *Next*, *Next*, *Previous* and *Page 1*; the block's height the
same on every page (786.28 / 912.05 / 1332.86 on the harness) with one row on the last; a pin's click features its gig; a
linked row draws its `↗` and an unlinked one none. **An emptied list**: `No dates yet.` on the map card, no list, no pills,
no pins, the foot `UK · 120 mi radius`; **the first cut left `Willing to travel to` standing over nothing** and the label now
goes with the gig (the rule then runs to the card's edge). **Every field typed past its final cap at once, with twelve long
gigs**: each is cut at a word with `…`, nothing reaches past the root or scrolls sideways (0 px at the three widths), the
block grows to 806 / 947.8 / 1349.9 on the harness, the tag wraps under the kicker, and the art grows with the left column.
**That render first showed a stat value broken inside its word at 768** (`KESTRE / L / MOO…`, and `90 minutes` as `90 /
MINUTE / S`): the tile holds about six capitals at the frame's 19. The value is now fitted by its widest word; measured at
768, `90 minutes` sets at 16.35 on two lines, `Negotiable` at 11.48 on one, `£12,000` at 18.56 on one, and the seeds at the
frame's 19 / 17. **The shared rows, measured directly** at and one past each cap: tag 15 and kicker 19 keep the head row at 768 (16
and 20 break it); both pills at 11 and 15 keep their row (12 and 16 alone do, 13 and 18 do not); the two place labels at
22 each keep one line (23 takes two at 768); `updated` 38 beside an 11-letter status keeps the head row (39 breaks it at
390); `expand` 22 keeps its line (24 takes two at 390).

**Proofs.**

- **Two-server digest**, the old side a worktree at `7846301` on port 5192, this session's server on 5191 (restarted
  before its side, after the last edit), themes 0–9, 1,470 renders a side, canvas and `&live=1` as two pairs, one side at a
  time: the only files that differ are `cat_map_arch_1_theme_9` at the three widths, in each pair. Themes 0–8 zero rows
  (Paperback's `arch=1` map among them), Midcentury `arch=0`, `2` and `3` zero rows, and no other Midcentury section at
  `arch=1`. **Two edits came after** (the stat values' fit, in `EncoreBuilder.jsx` and the tree, and `limits.mjs`'s floor
  row): this session's server was restarted and theme 9 digested again, both pairs, 147 renders each: the same three files
  differ from the old side, and each is byte-identical to the first new side's (the seeds set at the frame's size). The
  audit (unchanged), `--check`, `--seeds`, the three probes, `page-check`, the walks and the build were re-run on that tree
  and pass as below.
- **The cap audit** (`fieldShown` / `fieldCap` / `colCaps` / `fieldSeed` / `identityCap`, hints, the seed resolvers and the
  ledgers, every template × category × design 0–5, 26,259 rows before and 26,262 after, on the final tree): outside
  Midcentury's map at design 1 the only rows that differ are **four hints** of Midcentury's map at the other designs
  (`chipLabel`, `venueCta`, `routeCta`, `status`: the words, for fields those designs do not show or show unchanged), plus
  `mapCueOf`, `mapHeadingSeed` and `map2Seed` for Midcentury at design 1. Every shared cap row is written out to its old
  length: `heading` `[11, 19, 37, 25]`, `status` `[null, 11, 20]`, `updated` `[null, 38, 34]`, the gig columns' four-index
  rows.
- `limits.mjs map --themes=9 --designs=1`: `heading` **19** (32 / 19 / 23), `kicker` **19** (51 / 19 / 28), `listLabel`
  **52**, `radiusLabel`, `travelTimeLabel` and `feeLabel` **13**, `status` **11** (31 / 11 / 20), `gigs.venue` **18**,
  `gigs.month` **8**, `gigs.day` **5**; `travelTime` and `fee` **12**, fitted, on two lines
  (**`--extra-lines=travelTime,fee`**: the probe reads 14 with the 75 % floor, and 8 on one line; 12 is kept by hand, under
  both the probe and the 13 the fields read before). **Arithmetic, then measured directly** (Space Mono is monospaced; the probe reads each
  alone on its row): `chipLabel` **15** (probe 39), `homeLabel` and `venueLabel` **22** (24), `venueCta` **11** and
  `routeCta` **15** (34 each), `updated` **38** (53), `gigs.city` **15** and `gigs.time` **11** (17 and 15; the pair is one
  29-character line at 768). `expand` keeps the 22 it read. `--check --extra-lines=travelTime,fee`: 0 fail. `--seeds`: 0
  over, with `--designs=1` and without.
- `ONLY=map. node scripts/reach.mjs 9`: `kicker`, `chipLabel`, the three stat labels, `homeLabel`, `venueLabel`, `venueCta`
  and `routeCta` at layout 2 alone; `listLabel` at 1 and 2; `status`, `updated` and `expand` at 2 and 3; `terms` at 1 alone;
  `homeCaption` and `venueCaption` nowhere. The `in` rows agree.
- `inline-probe --theme Midcentury --layout 2 --cat map --width 1440,768 --check`: PASS, 38 slots hit a width, 0 WRONG /
  NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead click, 3 off (the featured gig's month, day and time, printed
  nowhere). `focus-probe --prime --check`: PASS, 53 controls a width (its first run lost the 768 pass to a closed browser
  connection; re-run, it passed). `photo-probe` `--check`, `--blank` and `--drop`: PASS, no slot.
- **Paperback's layout-2 map re-probed** (the seam, `map2Seed`, `mapHeadingSeed`, `mapCueOf` and `fieldSeed`'s arm are
  shared): `inline-probe` PASS, 38 slots a width; `focus-probe` PASS, 53 controls a width. Its digest rows are zero.
- **The published tab** (`page-check.mjs Midcentury 1`: no console error, no warning, 0 px of sideways scroll at 390; then
  scripted walks at 1440, 768, 390 and a 1920 window, every click scoped to `#map`): the block is 900 / 859.86 / 1289.48 /
  899.47 tall, straight against the calendar's brown above and the form below, and at 1920 the 1440 stage is centred in
  pale-blue gutters. A click on each of the four rows features its gig (the map card's venue and the list follow; a pin's
  click does the same); `+` and `–` scale the drawing between 0.64 and 1.95 and stop there. **By keyboard, 8 stops in order at every
  width** on the seeded page (`Get directions`, four venues, `Zoom in`, `Zoom out`, `Expand view`; `Venue link` is no stop
  while the gig has no link), none lost; Enter and Space feature a venue's gig, Space zooms. **15 stops with twelve gigs**
  on the harness (the tickets arrows and the pager's five among them; the hidden pages take none); Enter on *Page 2* and on
  *Next page* turns the page and keeps the focus. Every stop's computed ring is 2 px solid, navy, and cream on the two
  pills; **pictured by viewport**: a venue's, `Zoom in`'s, `Expand view`'s and `Get directions`' at the four widths on the
  published tab, and a tickets arrow's, `Venue link`'s and the pager's at the three widths on the harness.
- `npm run build`: clean.

**Two keyboard faults found on the walk and fixed.** (1) **Enter on a venue dropped the focus to the page**: the picked gig
leaves the list for the map card, so the pressed span unmounts. The venue's own key handler now hands the focus to the
venue standing at that place in the list (the list keeps its length), on the next frame. Measured: Enter on the second
venue leaves the focus on the second row, Space on the last on the last. Paperback's rows share the seam and the fault,
and were left alone. (2) **The two pills took the browser's ring**, navy-blue on the navy card: they take `.hv-focus` in
cream (`ring`).

**Not observed**: a touch screen, a screen reader, the editor's panel by hand (the three probes drive it), **a link
followed** (`Venue link`, the tickets arrows and `Expand view` were read by `href`, `target` and `rel` on the harness, not
activated; `Get directions` was opened, by the walk's fault below), the pins by
keyboard (they are mouse-only, as Paperback's: the rows are the keyboard's way), a list whose rows share city, month and
time (the older open faults in `notes/map.md` need them), and a card-2 page with the calendar or the form removed. The
first two published walks' pin click landed on `Get directions` (a selector fault in the walk, since fixed; the pin was
walked on the third), which opened Google Maps on a sample gig from the headless browser each time.

### For the user (section 9)

Decided without asking; each can be reopened.

1. **The desktop content takes the flow seat**, 3 px under the frame's absolutely placed grid; the block is still 900.
2. **The 768 foot padding is 71**, not the node's 72.37: the frame clips its content at 860.
3. **The map card's venue box is 30 at 1440**, not the node's 29 (the export's rows).
4. **At 768 the rings are circles** on the frame's heights and the pins stand at the 1440 shares (your call), so the pins
   are not the 768 frame's own.
5. **The route runs from the featured pin toward the home pin**, at the frame's length; the frame's is one fixed line at 62°.
6. **The seeded page draws no `↗`** after a venue (your call: only a gig with a link), where the frame draws four.
7. **The tag's dot is drawn** in the fallback glyph's cell, so the tag is about 3 px wider than the node; the pills' arrow
   is drawn in Space Mono's advance.
8. **`Venue link` with no link is drawn and links nowhere** (a span), as Paperback's. **Closed by JP-302 (2026-12-23): without a link the published page does not draw it; the canvas does.**
9. **A sold-out or past gig still reads `In transit`**; the tree reads neither.
10. **The pins are mouse-only**; the venue rows are the keyboard's way to the same gigs.
11. **After a keyboard pick the focus stays at that place in the list**, on the venue that took the row. Paperback's map
    still drops it.
12. **The pills' ring is cream**, every other ring in the section navy.
13. **The two seeded venues cut at 768** stay cut, as the frame's, `The Deaf Institute` one glyph earlier than the frame's
    (the status tag takes its words' width, 2.5 px more than the import's box); the venue's cap stays 18.
14. **A stat value is fitted to its tile by its widest word**, down from the frame's size and never up, and wraps between
    words to a second line (the three tiles grow together); its cap is 12. Twelve `W`s set at 6 px at 768: no floor is set
    in the tree.
15. **Caps by arithmetic** for the rows two fields share (tag 15 beside the kicker's seed, the place labels 22 each, the
    pills 11 and 15, `updated` 38); a kicker and a tag both at their caps wrap the head row.
16. **With no gigs** the venue place, the pills, the list and the pins go; the status line, `Updated 2m ago` and
    `Expand view` (linking nowhere) stay.
17. **`#808080` is a named literal** (`MC2_MAP_RULE`): no scheme holds it.
18. **The 8 to 12 px Space Mono** (the labels, the month, the foot line) is taken as drawn (open question 9).
19. **Past 1440** the band is full-bleed and the 1440 stage centred.

### Settled in section 10 — the form

Section 10, 2026-12-18, on `midcentury-layout-2` (section 9 is `1ed2df3`; `origin/main` still `bd1130c`). The section's call
was asked with the numbers in hand, four questions, all taken as recommended and written under *Seen at planning time* with
the six corrections to the planning table. Record: `notes/form.md`, *Midcentury · layout 2*; `notes/templates.md`,
*Midcentury · layout 2 · The form*.

**Read off the nodes** (`208:23656`, `208:4186`, `208:7147`; one `use_figma` walk of every node, `get_design_context` on the
desktop block and the tablet card seat, pixel scans of the 1440 export). The numbers are `MC2_FORM`'s and are listed under
*Seen at planning time*. Heights sum from whole-pixel boxes at all three widths (823; 859.97; 695.59). The band is navy
(`SCHEMES_OF.Midcentury[1].form`, already seated), the card cream (`s.onScheme[2]`). No section mode.

**Built.** `MidcenturyForm2` on `s.v1 && s.midcentury`, dispatched from `EnquiryForm` after the seam and after Paperback's
line, with the seam's `g` (`at`, `errs`, `errKey`, `errText`, `sent`, `Pill`, `pillLink`, `onSubmit`, `cp`, `pid`): the
typed boxes, the date mask, the refusal, the `role="alert"` line, the mailto submit and the sent state are the seam's. The
block owns no hook and **there is no `<form>`** (the published walk counted 0). `MC2_FORM` holds each width's numbers;
`'form'` joined `MC2_STAGES`. Left: `McTrio` and the clay eyebrow, the heading (fitted by `titleWordEms`, `pre-line`), the
promises with drawn rust discs (a row at 1440, a column narrow), and at 1440 alone the two photographs and `McDots`. Right
at 1440, under the copy narrow: the cream card, with the avatar disc, the name and the page's act type, the price column,
five drawn stars and the bookings line, a navy rule at 50 %, three label-over-underline boxes and the rust submit with a
drawn arrow. **The card is not sticky** (no node states it; the walk read `position: static`).

**Rendered heights**: 822.95 at 1440 (674.34 on the 1180 canvas), 859.91 at 768, 695.55 at 390, against the frames' 823,
860 and 695.6. Canvas and `&live=1` are the same height at each width.

**Ink against the 1× exports**, on the final tree (the ink seats in), by the vertical bands of ink in each picture. 390:
every band within 1 px. 768: the copy column and the card within 1 px, the stars' row excepted (its top 454 against 452:
drawn stars for Inter's glyphs). 1440 (the canvas scanned at 4×, canvas and live the same to the hundredth, read in frame
px): the copy column within 1 px; in the card the labels' tops are 381.97 / 460.07 / 536.95 against 382 / 460 / 538, the
hints' tops 416.14 / 495.76 / 573.86 against 415 / 494 / 572 with their feet within 0.6, the rules 444.20 / 522.31 / 599.19
against 444 / 522 / 600, and the head row, the stars and the submit within 1.2. The DOM boxes of the three labels stand
77.95 apart (379.11, 457.06, 535.00), so the third label's ink sits about 1 px high in its box on the 1180 canvas and the
hints' ink starts 1 to 2 px lower than the export's; no cause was established and nothing was changed for it.

**The calls** (user, 2026-12-18): the price, unit and bookings are the form's own fields; `--ph: 0.675` (`MC2_FORM_PH`,
on the live boxes and the canvas spans; computed `::placeholder` opacity read 0.675 on the published tab); a refused box is
a 2 px `#AA4418` underline with the reason under it in the same colour (read on the published tab: `rgb(170, 68, 24) 0px
-2px 0px 0px inset`); the two photographs are `midcentury-bio.jpg` (seeded focus `50% 13%`, `vm.formPhotoPos`, dropped once
the artist uploads) and `midcentury-shot-4.jpg`, through `SEEDS.Midcentury.layouts[1].formPhotos`. No new file.

**Fields, seeds, caps.** `FORM2_MIDCENTURY` (`eyebrow`, `heading`, `cta`) through `FORM2_SEEDS`, read by `sectionVm` and
`fieldSeed`; `formFieldsSeed` and `formBtnSeed` widened. `in`: `eyebrow` and `photo2` gained `Midcentury: [1]`, `note` lost
design 1 for Midcentury. Caps at index 1, measured with `limits.mjs form --themes=9 --designs=1` (desktop / tablet /
mobile, the tightest taken): heading 35 (46 / 33 / 41: **the seed's 35 is the floor**, two more than 768 measures, since the
seed wraps to the frame's own two lines there), promises 51 a line (count left at 9), `fields.label` 52,
`fields.placeholder` 43, eyebrow 50, price 11, priceUnit 26, bookings 39, cta 37; identity `title` 25 and `kicker` 30
(`IDENTITY_CHARS.form`). The price is fitted by its widest word (`vm.formPriceEms`, `min(frame size, half the card ÷ ems)`)
with a `FLOOR_AT` row, `'form.price': { Midcentury: [1] }`. **`--check` passes with `--extra-lines=heading`** (the one flag);
`--seeds` 0 over, with and without `--designs`. The audit of `fieldCap` / `colCaps` / `fieldShown` / `fieldSeed` / hints /
identity caps / every ledger over all ten templates and designs 0–5, before and after and again on the final tree: **only
Midcentury's form rows differ**. At design 1 they are the changes above (and the hidden `button`'s seed, `Book now`, and
`note` no longer shown); at designs 0 and 2–4 only the hint text of the hidden `photo` and `eyebrow`; arch 5 folds to
design 1. The audit does not read labels: **`eyebrow`'s panel label changed for Paperback too** (below).

**Every field one past its cap at once**, final tree, canvas and live, three widths, pictures looked at: everything wraps or
cuts inside its own box and nothing overlaps; the card grows. At 390 the name takes three lines and the act type two beside
an 11-character price; a hint one past its cap is cut at 390, by the box when live and with an ellipsis on the canvas.
Looked at: the desktop live, the tablet canvas and both mobile pictures; the desktop canvas file is byte-for-byte the
size of the live one and the tablet pair likewise, and all three pairs have the same heights.

**reach.mjs** (theme 9): `ONLY=form.` lists `cta` and `eyebrow` at layout 2 and `promises` at layouts 1 and 2, and no longer
`note` at layout 2; `ONLY=who.` lists the form's `kicker` at layouts 1 and 2, as `IDENTITY_READS` has it, and no location,
tags or seal in the form.

**Ledgers**: none. No `INLINE_OFF`, `INLINE_HEAD`, `PHOTO_OFF` or `FOCUS_RING` row.

**Probes** (`--theme Midcentury --layout 2 --cat form --width 1440,768`, one at a time): `inline-probe --check` PASS, 15
slots hit a width, 0 failing, 0 dead click, 0 off (the name and the act type are identity copy and open nothing);
`focus-probe --prime --check` PASS, 20 controls a width; `photo-probe` `--check`, `--blank` and `--drop` PASS, 3 slots and 4
clicks at 1440, 1 slot at 768 (`photo` and `photo2` are 1440's alone). The first inline run lost its 768 pass to a closed
connection and the second hung; the third passed. **Paperback's layout-2 form re-probed** after the shared edits
(`FORM2_SEEDS`, the `formRingWords` gate, the label): inline, focus and the three photo probes all PASS.

**Digest**, two servers (`1ed2df3` in a worktree on 5191, this tree on 5192, restarted before its side), canvas and
`&live=1` as two pairs, one side at a time, 1,470 renders a side. Live: 3 files differ, Midcentury's form at arch 1 at the
three widths. Canvas: those 3, plus 82 Paperback and 3 Headliner files in the first run, in renders this section does not
touch (one was read: 0.1 px text widths); **both servers restarted and themes 6 and 7 re-digested: 0 of 294 differ**. So themes 0–8 are
zero rows and Midcentury moves at the form's arch 1 alone. No edit to `source/` followed the digest.

**Published tab** (`page-check.mjs Midcentury 1`: no console error or warning, eleven sections, the form's refused and filled
submits; then a scripted walk at 1440, 768, 390 and a 1920 window). Seams: the map above and the testimonials below meet the
form with a 0 px gap at all four widths, pictured at 1440 and 390; the page is not wider than its window. Tab order in the
section: date, type, email, submit (from the map's `Expand view`, on to the testimonials); each box takes the `.hv-field`
ring and the submit `.hv-focus`, both navy, pictured by viewport at each width (looked at: the box ring at 768, the submit ring at 1920, the refused card at
1440 and 390, the sent panel at 1440 and 768; the other pictures were taken and not opened; the outline was read as navy
at every stop at all four widths). Empty: the submit has no `href`
(`role="button"`, `tabindex` 0); Enter on it, Space on it with a bad email typed, and a click each leave no `href`, print
`Enter a valid email address.`, mark the email box `aria-invalid` and put the focus in it. Filled (date typed through the
mask as `24/12/2027`): the `href` is `mailto:bookings@kaimercer.co.uk?subject=Enquiry&body=Event date: … Event type: … Your
email: …` (read, percent-encoded). Enter inside a box does nothing (no sent panel, the URL unchanged). **Enter on the
filled submit shows the sent panel and the focus lands on `Write another`; Space there brings the boxes back, their values
kept, with the focus in the first box.** **Space on the filled submit does nothing** (it is a link, as every layout's; read on the harness with `&live=1`). By
pointer the same two presses work and the focus is left on the body. At 1920 the
band is full-bleed and the 1440 stage centred. **Links followed: none.** The mailto was read off the `href`; the filled
submit was pressed (the headless browser has no mail handler, and the tab's URL did not change).

**Not observed**: a real browser's mail handler opening; touch; the canvas at widths other than 1180 / 768 / 390; a form
with more than three boxes or with a message box at this layout beyond the cap renders; the form with no enquiry address;
a card-2 page with the map or the testimonials removed. `npm run build` passes.

### For the user (section 10)

Decided without asking; each can be reopened.

1. **The act type under the name is the page's** (`DJ · Live act`), where the frame prints `DJ · Live band`. Paperback's
   answer.
2. **The right photograph is soft at 1440**: `midcentury-shot-4.jpg` is 186 px wide in a 318 × 260 box (your call: no new
   file).
3. **The price column is right-aligned** and at most half the row; the import's is a fixed-width box with left padding,
   which draws the same for the seed.
4. **The `eyebrow` field's panel label is now `Line over the heading`** for every template that reads it, so Paperback's
   reads that too where it said `Script line`. Its hint is per template.
5. **The heading's cap is 35**, the seed's length: 768 measures 33, where the seed wraps to the frame's own two lines.
6. **At 390 a name and a price both at their caps** take the name to three lines and the act type to two.
7. **After Enter on the filled submit the focus goes to `Write another`, and from there (Enter or Space) to the first
   box.** Space does nothing on the filled submit, a link. By pointer the focus is left where the browser puts it.
   Paperback's form has no such hand-off in its code.
8. **The `→` and the five stars are drawn** (Space Mono lacks the arrow; the frame's stars are Inter's).
9. **The rings are navy** on the cream card (`--hvRing` on the card); no `FOCUS_RING` row.
10. **The card is not sticky** at any width; the frame states none.
11. **An emptied submit reads `Book now`** (`formBtnSeed`, Paperback's word).
12. **A hint past its cap is cut at 390**: by its box on the published page, with an ellipsis on the canvas.
13. **The 10 to 12 px Space Mono** (labels, the unit, the act type) is taken as drawn (open question 9).
14. **Past 1440** the band is full-bleed and the 1440 stage centred.

### Settled in section 11 — the testimonials

Section 11, 2026-12-18, on `midcentury-layout-2` (section 10 is `839fe7d`; `origin/main` fetched, still `bd1130c`). The
section's call was asked with the numbers in hand, two questions, both taken as recommended and written under *Seen at
planning time* with the three corrections to the planning table. Record: `notes/testimonials.md`, *Midcentury · layout 2*;
`notes/templates.md`, *Midcentury · layout 2 · The testimonials*.

**Read off the nodes** (`208:23750`, `208:4260`, `208:7218`; one `use_figma` walk of every node, `get_design_context` on
each block, the three vectors read, the three blocks exported at 1×). The numbers are `MC2_TESTIMONIALS`'s and are listed
under *Seen at planning time*. Heights sum from whole-pixel boxes at all three widths (878.01; 832.84; 902.01). The band is
cream (`SCHEMES_OF.Midcentury[1].testimonials`, already seated). No section mode.

**Built.** `MidcenturyTestimonials2` on `s.v1 && s.midcentury`, dispatched from `Testimonials` after the seam and after
Paperback's line, with the same bundle (`n`, `rail`, `picked`, `setCur`): `cur` and its paging are the seam's, and the
block owns no hook. `MC2_TESTIMONIALS` holds each width's numbers; `'testimonials'` joined `MC2_STAGES`. The head (`McTrio`
and the line, the heading fitted by `titleWordEms` in its measure with `pre-line`, the sub); the rail of tiles beside the
navy card at 1440 and 768 and under it at 390 (the card first in the DOM there); the card's top row (the review's `when`
and a CSS clay quarter, the row held at the quarter's height so an emptied line moves nothing), the quote holding the
frame's minimum height, the foot; `MidcenturyPill2` (`drawn`, `ring`) on `s.bookTo`; the 130 clay disc at 1440 alone,
absolute from the stage's right, painted under the content. A tile's badge goes by position: a rust square before the
current tile, the cream disc on it, a brown square after it. While live, with more than one review, the tiles are
`pressable` spans in a `role="group"` named *Reviews* (`aria-pressed`, named *Review by …*) and every review lies in one
grid cell, the others hidden and `aria-hidden`, so picking moves no box. The canvas is a picture resting on
`vm.testiRest` (the second sample review).

**Rendered heights**: 877.82 at 1440 (719.33 on the 1180 canvas), 832.73 at 768, 901.91 at 390, against the frames' 878,
832.84 and 902. Canvas and `&live=1` are the same height at each width. Published: 877.86 / 832.73 / 901.91, and 877.38 in
a 1920 window.

**Ink against the 1× exports**, on the final tree (the seats in), by the bounding rows of ink of fourteen regions at 1440
and 768 and seventeen at 390. 768 and 390 at 1×: every region's top and foot within 1 px. 1440 (the canvas scanned at 4×,
read in frame px): every top and foot within 1 px (the largest: the role's foot 681.25 against 682, the quote's second
line 421.5–449 against 422–450). The button's ink ends 2.5 / 1 / 2 px short of the frame's on the right at the three
widths: the arrow is drawn (`McArrow`), the frame's is a typed glyph. The seats that were needed are in the table (the
third number of a triple); no cause was looked for.

**The calls** (user, 2026-12-18): `Summer wedding` is the review's `when`; the other two rows read `Awards night` and
`Autumn wedding`.

**Fields, seeds, caps.** `TESTI2_MIDCENTURY` (`eyebrow`, `heading`, `cta`) through `TESTI2_SEEDS`, and
`QUOTES2_MIDCENTURY` (Paperback's three reviews with the three `when` lines) through `QUOTES2_SEEDS`, read by `sectionVm`
and `fieldSeed`; `quotesSeed`, `testiRestOf`, the `amped` marks (`markEms` in Space Mono ems at −2.9 % for Midcentury)
and `drawnRows` widened by table, not by name. `in`: `eyebrow` gained `Midcentury: [1]`; **`stars` lost design 1 for
Midcentury** (the frame draws none). Caps at index 1, measured with `limits.mjs testimonials --themes=9 --designs=1`
(desktop / tablet / mobile, the tightest taken): heading 41 (48 / 47 / 41), sub 91 (144 / 94 / 91), eyebrow 50 (156 / 94 /
50), `quotes.who` 41 (107 / 69 / 41), `quotes.role` 45 (123 / 82 / 45), `quotes.when` 47 (136 / 93 / 47), cta 43 (147 / 88
/ 43); `quotes.quote` held to the shared 190 (measured open at 400). No fitted value was added beyond the heading and the
marks, so no `FLOOR_AT` row. **`--check` passes with no `--extra-lines` flag** (0 failing); `--seeds` 0 over, with and
without `--designs`. The identity probes (`who.kicker`, `who.location`, `who.tags`, `who.title`, `who.seal`) are *unseen*
at this layout: the section prints no identity copy, and `IDENTITY_CHARS` was not touched. The audit of `fieldCap` /
`colCaps` / `fieldShown` / `fieldSeed` / hints / identity caps / repeater seeds / every ledger over all ten templates and
designs 0–5, before, after the data patch and again on the final tree: **27 keys differ, all Midcentury's testimonials**.
At design 1 they are the changes above (with the seeds `What clients say`, the heading without its typed break, `Book
now`, the three reviews, and the rest index 1); at designs 0 and 2–5 only the hint text of the hidden `eyebrow` and of
`quotes`. The audit does not read labels: **`eyebrow`'s panel label changed for Paperback too** (below).

**Every field one past its cap at once**, final tree, canvas and live, three widths, all six pictures opened: everything
wraps inside its own box and nothing overlaps. At 1440 and 768 the heights do not move; at 390 the section grows from
901.91 to 945.14 (the eyebrow, the `when` line, the name, the role and the button each take a second line). A wrapped
eyebrow at 390 is set left beside the shapes. **States** (live, three widths rendered): eight reviews (the card grows with
the rail at 1440 and 768, 1105.93 and 967.63; at 390 the tiles wrap to two rows, 973.28; desktop and mobile opened), one
review (no rail; 877.82 / 832.73 / 824.92; not opened), none (the head and the button; not opened), the four labels emptied
(the row and the disc alone; desktop opened: the card's corner covers part of the 1440 disc).

**reach.mjs** (theme 9): `ONLY=testimonials.` lists `cta` and `eyebrow` at layout 2 and `rating` and `stars` at layout 3,
so `stars` no longer at layout 2; `ONLY=who.` lists nothing for the testimonials.

**Ledgers**: four `INLINE_HEAD` rows, `Midcentury.1.testimonials.quotes.quote` / `.who` / `.role` / `.when` (the card
shows one review). No `INLINE_OFF`, `PHOTO_OFF` or `FOCUS_RING` row.

**Probes** (`--theme Midcentury --layout 2 --cat testimonials --width 1440,768`, one at a time, each to a file):
`inline-probe --check` PASS, 8 slots hit a width, 0 failing, 0 dead click, 8 off (the two undrawn reviews' four columns),
and `4 unhit` printed at each width (the probe's count of text that opens no box; Paperback's run prints the same 4; not named);
`focus-probe --prime --check` PASS, 16 controls a width; `photo-probe` `--check`, `--blank` and `--drop` PASS with **0
slots** (the section has no picture). **Paperback's layout-2 testimonials re-probed** after the shared edits (the seed
tables, `testi2`, `drawnRows`, the label): inline PASS (7 hit, 11 off), focus PASS (18 controls), the three photo probes
PASS (0 slots).

**Digest**, two servers (`839fe7d` in a worktree on 5197, this tree on 5196, restarted before its side), canvas and
`&live=1` as two pairs, one side at a time, 1,470 renders a side, themes 0–9. Each pair: 1,467 files identical, 3 differ,
Midcentury's testimonials at arch 1 at the three widths. So themes 0–8 are zero rows, Midcentury's arch 0, 2 and 3 are zero
rows, and no re-digest was needed. No edit to `source/` followed the digest.

**Published tab** (`page-check.mjs Midcentury 1`: no console error or warning, eleven sections; then a scripted walk at
1440, 768, 390 and a 1920 window, no error). Seams: the form above and the footer below meet the section with a 0 px gap at
all four widths (pictured; the 1440 one above was opened); the page is not wider than its window. **Each tile by pointer**
(a trusted click at its centre) picks its review: `aria-pressed` moves, the card shows that review, the focus is on the
tile, no ring. **Each tile by keyboard** (the second and third reached by a Tab from the tile before it, itself focused by script; the
first by Shift+Tab from the second), **Enter and Space each** (another review picked by pointer in
between): the review is picked, `document.activeElement` is still that tile, the page does not scroll, and the outline is
`rgb(30, 51, 72)` solid (navy; 2 px, 1.64 in the zoomed desktop tab). The tiles never unmount, so no focus is handed on.
**The button** (`Book now → #form`): Tab from the last tile reaches it, ringed navy; **Space does not follow it and scrolls
the page** (229 / 240 / 258 / 139 px: it is a link, as every layout's); Enter and a click each scroll to the form (to 6831
at 1440, under the pinned bar) with the focus on the form's section and no hash written. Across the walk's resizes the pick (the third review each time) was kept from 768 to 390, with the focus, and
was back on the resting second review after 1440 → 768 and after 390 → 1920, the focus on the body; no cause was looked
for. At 1920 the band is full-bleed and the 1440 stage centred, the disc at the stage's right. **Pictures**: 16
rings, 8 seams and 4 sections taken by viewport; opened: the ring on the current tile at 1440, on the first tile at 390, on
the button at 768, the section at 1920 and the seam above at 1440. **Links followed**: the section's one link, `#form`, by
Enter and by click at each width.

**Not observed**: touch; the canvas at widths other than 1180 / 768 / 390; the ring pictures not opened (their outline was
read as navy at every stop); a card-2 page with the form or the footer removed; a review with an emptied `when`, name or
role on the published tab (the harness renders of one review had both emptied); the Tab order into the section from the
form's submit; the panel on screen (in the code `QuotesField` draws the date-line box in every row at every layout, capped
by `caps.when`, its placeholder `Reviewed 6 days ago`). `npm run build` passes.

### For the user (section 11)

Decided without asking; each can be reopened.

1. **The three sample reviews are Paperback's** (Imran K., Sarah & Tom, Priya & Sam), which the frame's tiles agree with
   (`IK`, `S&T`, `P&S`), resting on the second.
2. **No stars at this layout**: the frame draws none, so the `Stars` field is hidden here for Midcentury.
3. **A tile's badge goes by position**, not by row: rust before the current tile, the cream disc on it, brown after it. So
   with the first review picked, both others are brown; with the third picked, both others are rust.
4. **The `eyebrow` field's panel label is now `Line over the heading`** for every template that reads it, so Paperback's
   testimonials panel reads that too where it said `Script line`. Its hint is per template.
5. **The `→` is drawn** (Space Mono lacks it), 1 to 2.5 px narrower than the frame's typed one.
6. **The rings are navy** on the cream band, on the tiles and the button; the current tile is navy too, and its ring
   stands 3 px off it on the cream. No `FOCUS_RING` row.
7. **The top row keeps its height with the line emptied**, so the quote does not move up.
8. **More reviews grow the card** at 1440 and 768 (each tile at least its badge and padding); at 390 the tiles wrap to more
   rows.
9. **With the head emptied the card's corner covers part of the 1440 disc.** Left as it is.
10. **A wrapped line over the heading at 390 is set left** beside the three shapes, not centred.
11. **The panel's date-line box still hints `Reviewed 6 days ago`** (the shared repeater's placeholder), where this
    layout's lines read like `Summer wedding`.
12. **The 10 to 12 px Space Mono** (the date line, the role) is taken as drawn (open question 9).
13. **Past 1440** the band is full-bleed and the 1440 stage centred.
14. **A picked review went back to the resting one when the published window crossed the desktop width** (1440 → 768 and
    390 → 1920 in the walk; kept from 768 to 390). Not changed in this section.

### Settled in section 12 — the footer

Section 12, 2026-12-18, on `midcentury-layout-2` (section 11 is `4081cda`; `origin/main` fetched, still `bd1130c`). The
section's call was asked with the numbers in hand, two questions, both taken as recommended and written under *Seen at
planning time* (the verdict was written after the first render, not before the code). Record: `notes/footer.md`,
*Midcentury · layout 2 · Statement*; `notes/templates.md`, *Midcentury · layout 2 · The footer*.

**Read off the nodes** (`208:23799`, `208:4307`, `208:7265`; one `use_figma` walk of every node, `get_design_context` on
each block, the three blocks exported at 1× and opened). The numbers are `MC2_FOOTER`'s and are listed under *Seen at
planning time*. Heights sum from whole-pixel boxes at all three widths (503; 781.04; 700.08). The band is navy
(`SCHEMES_OF.Midcentury[1].footer`, seated by the footer's own design since session 0). No section mode.

**Built.** `MidcenturyFooter2` on `s.limeTree && s.midcentury && s.v1`, at `Footer`'s head ahead of layout 1's line (no
hook, no state). `MC2_FOOTER` holds each width's numbers; `'footer'` joined `MC2_STAGES`. The top row (the name, its 60 %
rule, `McCircle` in clay), the statement, the links (`vm.footerCols` down two `fit-content` columns), `MidcenturyPill2`
(`drawn`, `ring`) on `s.bookTo`, the 1 px rules and the small print. The main block holds the frame's height as a minimum.
The links and the button are `<a>`s: `extLink` / `navHref`, so no `href` on the canvas; `.hv-focus` and a cream `--hvRing`
while live.

**The data.** `FOOTER2_MIDCENTURY` (`statement`, `cta`) and `FOOTER2_SEEDS = { Paperback, Midcentury }`, read by `sectionVm`
(`foot2` is now the table's row at design 1, `pbFoot2` Paperback's own Bricolage fit and seal words) and by `fieldSeed`.
`statement` → `in: { Paperback: [1], Midcentury: [1], '*': [0] }`. `footerLinksSeed(themeName, design)` gives Midcentury's
design 1 the shared eight in its words (`themedFooterLinks('Midcentury')`: `Shows` for the frame's `Shows/coverage`);
its four callers pass the design (`sectionVm`, `repeaterRows`, `limits.mjs` twice). Midcentury's name fit
(`vm.footerWordEms` at layout 1) is told the design: at design 1 `vm.footerWordEms` is the statement's and
`vm.footerNameEms` the name's, each `spartanEms` plus the tracking times `MC2_FOOT_FIT` 1.06. `vm.footerCredit` is the
shared `A JustPay Product` at this design (the frame's capital P); layout 1 keeps `A JustPay product`. The guest-list keys
are still built for Midcentury at both designs and read at design 0 alone. `showBadge` is untouched (`[0]`, user call). No
ledger row was needed: `inline-probe` reported 0 off and 0 unledgered, and the section draws no photograph.

**Rendered heights**: 502.91 at 1440 (412.11 on the 1180 canvas), 781.00 at 768, 700.02 at 390, against the frames' 503,
781.04 and 700.09. Canvas and `&live=1` are the same height at each width. Published: 502.95 / 781 / 700.02, and 502.67 in
a 1920 window, where the band is full-bleed and the 1440 stage centred (the root padded 197 px a side before the zoom).

**Ink against the 1× exports** (row bands scanned in the exports and in renders at `deviceScaleFactor` 1 for 768 and 390,
1440 / 1180 and 4× that for 1440). Before seating: at 768 the name stood 1 row high, the statement 1 low and the small
print 1 high; at 390 every band agreed, bar single rows of one line's edge; at 1440 the name stood 1 row high (56.75
against 58 at 4×), the statement 294.5 / 345.75 against 295 / 347, the copyright 434.5 against 436 and the credit 435.75
against 437, the links 62.0 / 103.5 / 146.0 / 187.5 against 62 / 104 / 146 / 188. Seats (a `top` that moves no box): +1.2
on the 1440 name, statement and small print; +1, −1 and +1 at 768; none at 390 and none on the links. After: 768 agrees
row for row (the small-print rule is drawn on 697–698 where the export inks 696–698); 1440 reads the name 58–78 and the
statement's first line 295–333 as the export, its second line 346–384 against 347–385, the copyright 435–445 against
436–446 and the credit 436–448 against 437–448. **The 1440 links carry no seat and the two scans disagree about them**: at
1440 / 1180 their rows begin at 61 / 103 / 145 / 187 against the export's 62 / 104 / 146 / 188, one row high; at 4× they
read 62.0 / 103.5 / 146.0 / 187.5. The disc, the rules, the links' columns (899.4 and 1056.5) and the button (232–278) stand
on the export's rows. The 768 and 390 credit ends at the column's edge (718 / 346) where the export's
runs to 720 / 348.

**Caps** (`limits.mjs footer --themes=9 --designs=1`, no `--extra-lines` flag): `statement` 41 (43 / 43 / 41; a
`FLOOR_AT['footer.statement']` row for Midcentury's design 1), link label 20 (22 / 37 / 20), `cta` 41 (49 / 81 / 41),
`copyright` 39 (173 / 85 / 39), the name (`IDENTITY_CHARS.footer.title`) 33 (73 / 74 / 33). `--check`: 0 capped fields
fail; `--seeds`: 0 over, and 0 over without `--designs`, both re-run on the final tree. **The audit** (`fieldCap`,
`colCaps`, `fieldShown`, `fieldReach`, `fieldSeed`, `identityCap`, `sealCap`, hints, `footerLinksSeed`, and the `INLINE_*`,
`PHOTO_*`, `FOCUS_RING`, `IDENTITY_READS` and `IDENTITY_CHARS` tables, ten templates × twelve categories × designs 0–5,
86,110 keys, before and after on the final tree): 23 keys differ, all Midcentury's footer. At design 1: `statement` shown
and reached, its cap none → 41 and its seed without the typed break; the link label 16 → 20; `cta` 25 → 41; `copyright`
40 → 39; the name 80 → 33 (and at `arch` 5, which folds onto design 1); the links' seed four → eight. At designs 0–5: the
`links` and `cta` **hints** (reworded to name both footers; twelve keys). No label changed, no ledger moved, and design 0's
caps are as they were (a first pass had turned design 0's unread statement cap from 36 to none; the row is `[36, 41]`).

**Past the caps, all at once** (statement, button, small print, eight links and the name each typed past its cap, the
final tree, canvas and live, three widths; six pictures, all six opened, the live ones the same as the canvas ones): each clamps with `…`; the links
keep two columns; the button stays one line; at 390 the name takes two lines beside a shortened rule; the heights are the
frames' (502.91 / 781 / 700.02). A statement word wider than its column sets smaller on one line (read at 17, 20, 26 and
27 letters with the clamp off: 94.3 % of the measure when fitted). **Emptied** (statement, button, links and small print
together; the links alone; the button and statement; twelve renders, three opened): the rules between the columns and
over the links leave with what they divide, the small-print rule and the credit stay, the heights do not move.

**Proofs.** (a) The two-server digest (old: a worktree at `4081cda` on 5199; new: 5198, restarted before its side; one
side at a time; themes 0–9, every category, 1,470 renders a side): canvas pair, 3 files differ; `&live=1` pair, 3 files
differ; each is `cat=footer&arch=1&theme=9` at one width (94 or 95 rows). Themes 0–8: zero rows. Midcentury's other
sections, its footer at `arch=0` and the `&page=2` render: zero rows. No 0.1 px noise appeared, so no re-run. (b) above.
(c) `ONLY=footer. node scripts/reach.mjs 9`: `statement` at layout 2 alone; `copyright` and `cta` at both; the column
heads, Social, the guest list and `showBadge=hide` at layout 1 alone. `ONLY=who.`: the footer reads no kicker, location
or tags; `IDENTITY_READS` unchanged. (d) `--theme Midcentury --layout 2 --cat footer --width 1440,768`, one at a time:
`inline-probe --check` PASS (11 slots hit a width: the statement, eight links, the button, the small print; 0 off; the
name and the credit unhit, as layout 1's); `focus-probe --prime --check` PASS (19 controls a width, 0 failing);
`photo-probe` `--check`, `--blank` and `--drop` PASS (0 slots). Paperback's footer re-probed because `foot2`, `fieldSeed`
and `footerLinksSeed` are shared: layout 1 inline 13 slots, focus 23 controls, photo 1 slot; layout 2 inline 11, focus 21,
photo 0; all PASS. (e) Published (`page-check.mjs Midcentury 1`: 0 errors, 0 warnings, the nine footer links each scrolled
to its section; then a scripted walk at 1440, 768, 390 and a 1920 window): each of the eight links and the button **by
pointer** (each click on its own handle) and **by Enter** scrolled to its section with the focus on that section; read
again after 3.5 s at 768, every target stood 66 or 67 px down, under the pinned bar (at 1.1 s the far ones were still in
flight). **Space on a link or on the button did nothing**: `scrollY` and `document.activeElement` unchanged (they are
links; the page was at its end). **Tab order** from the testimonials' `Book now`: `About`, `Top Tracks`, `Media`,
`Repertoire`, `Shows`, `Pricing`, `Enquiries`, `Reviews`, `Book now`, then out of the page (the body, then the bar). Each
stop reads `:focus-visible` with a cream outline (2 px, 3 px off; 1.64 / 2.46 under the desktop zoom). The page ends at
the footer's foot at each width. **Pictures**: 36 rings, 4 seams and 4 page ends taken by viewport; opened: the ring on
`Repertoire` and on the button at 1440, on `Shows` at 390, the page's end at 768, the seam above at 1440 and at 1920.
**Links followed**: all nine at each width, by pointer and by Enter (per width the log holds 18 such lines, each ending on
its own target's section, 9 Space lines with nothing moved and 9 ring lines in the cream). (f) `npm run build` passes.

**Not observed**: touch; the canvas at widths other than 1180 / 768 / 390; the 30 ring pictures not opened (their outline
was read as cream at every stop); a link with a web address on the published tab (`extLink` is the shared seam's); the
footer on a page whose target sections were removed; the Guest list footer on a card-2 page; the panel on screen (the
field list is read from `fieldShown`); the over-cap and emptied states in the published tab (they were harness renders); a long name with no typed small print
(the over-cap render typed its own `copyright`, so the derived `© 2026 <name>` at the name's 33 was not pictured).
In two published pictures a link under the resting pointer drew dimmer (`Repertoire`, and the button); its cause was not
looked for.

### For the user (section 12)

Asked: the disc is art; the 768 and 390 block keeps the frame's height. Decided without asking; each can be reopened.

1. **The eight links print `Shows`** where the frame types `Shows/coverage` (the template's own label, as the copy table
   planned). An existing page's stored links are untouched.
2. **The right column stands at the block's top at 1440**, as the node's boxes do (Paperback's is centred).
3. **The credit reads `A JustPay Product`** on this footer and `A JustPay product` on the Guest list one, each as its
   frame types it.
4. **A long name first shortens its rule (to 24), then wraps**, fitted to its widest word; the footer prints at most 33
   characters of it (the header's own caps are unchanged).
5. **The statement keeps a typed line break**; its seed has none, so it wraps as the frame does.
6. **The `→` is drawn** (Space Mono lacks it).
7. **The rings are cream** on the navy band, on the links and the button. No `FOCUS_RING` row.
8. **Space does nothing on the links and the button** (they are links; Enter follows them), as on Paperback's footer.
9. **The `Footer links` and `Button` hints now describe both footers** for Midcentury, so the Guest list footer's panel
   reads the longer text too.
10. **The 1440 statement's second line, the copyright and the credit stand one row above the export's, and so do the eight
    links at the frame's own scale** (61 / 103 / 145 / 187 against 62 / 104 / 146 / 188; at 4× they read within half a row,
    so they were left unseated). The canvas seats a line on a whole pixel of its 0.82 scale.
11. **The 768 and 390 credit ends at the column's edge**; the export's runs 1 to 2 px past it.
12. **With everything emptied the footer keeps its height**: the name, the disc, the rule and the credit on the navy band.
13. **Past 1440** the band is full-bleed and the 1440 stage centred.
14. **The 9 to 12 px Space Mono** (the small print, the 390 links) is taken as drawn (open question 9).

### Settled in session 13 — the proofs

*(2026-12-18, on `midcentury-layout-2` off section 12's `6b0079c`; `origin/main` fetched before and after, still `bd1130c`. The
whole page on setup card 2 at theme 9, no `--cat`, one probe at a time, on a Vite server of the session's own (port 5193,
`BASE=`), every output written to a file. **No proof failed and no code changed**, so there was no audit, no digest and no
build this session: the tree the probes ran on is `6b0079c`'s. The scratch scripts (`fallback.mjs`, `reachcmp.mjs`,
`reachx.mjs`, `capcmp.mjs`, `hover.mjs`, `carry.mjs`, `walk.mjs`) lived in the job's temporary folder and are not committed.)*

- **`reach.mjs 9`** (11,760 renders), then `ONLY=who.` (2,016): every `in` row and every `IDENTITY_READS` row holds for
  Midcentury once the probe's layouts are folded as the page folds them (`designOf`) and the header's shared keys are read
  through `fieldReach`. Of 133 theme-9 rows, nine differ, all of the kinds layout 1's session 12 named:
  `header.badgeMode=static` moves layout 4 alone (`in` names 1, 4 and 5; `hidden` moves them), **`header.cardLine` still
  prints at placeholder card 3 with no Midcentury row** (left as found, the layout-3 pass's), and seven column probes against
  a whole-field row (`map.gigs.soldOut`, `map.gigs.year`, `pricing.tiers.length`, `repertoire.songs.length`,
  `video.videos.desc` / `.length` / `.meta`). Partial counts, each a row that agrees: the calendar's `availLabel`,
  `dateLabel`, `tabEnquire` and `tabPackages` 4/6 at layout 2 (the probe prints counts; section 8 read them as 1440 and 768, not 390), `slotCta` 2/6, `email` 3/6 at layout
  4; `gallery.youtube` 3/6 at layout 1; `header.cta2` 2/6 at layout 3; `video.channel` 3/6 and `video.followCta` 4/6.
  Identity: the act type reaches the bio at layouts 3 and 4 and the form at 1 and 2, the town the bio at 3 and the calendar
  at 4, the tags and their switch the bio at 3 and 4; nothing else on a card-2 page reads them. **The other way round**:
  eleven rows name Midcentury and printed no probe row. Eight are empty rows (`header.align`, `bio.tag` / `.credit` /
  `.cta`, `pricing.images` / `.note`, `map.homeCaption` / `.venueCaption`), which is agreement. Three have no committed
  probe and were probed from a scratch copy: `form.photo2` (and `form.photo`) reach layout 2 in 2 of 6 renders (counts only; the photo
  probe below draws both at 1440 and neither at 768), `footer.regionLabel` and `footer.region` layout 1 alone, as their rows say. **What this check does not cover**: the committed script probes label keys, so 27
  more rows that carry an `in` and reach Midcentury at some design have no probe at all (`bio.para2`, `.since`;
  `media.soundcloud`; `pricing.heading`, `.unit`, `.quote`, `.reviews`, `.rating`, `.cta`, `.badgeLabel`;
  `gallery.instagram`, `.tiktok`; `map.place`, `.miles`, `.travelTime`, `.fee`, `.cta`, `.span`; `testimonials.heading`,
  `.sub`; `form.para`, `.types`, `.message`, `.price`, `.priceUnit`, `.bookings`, `.available`). Of the fifteen that reach
  design 1, the thirteen text ones were *seen* by `limits.mjs` at design 1 below (a cap measured on each); `map.place` and
  `.miles` are not text. The other twelve rest on their sections' own records.
- **`limits.mjs <cat> --themes=9 --designs=1`**, all twelve categories, each with its section's recorded flags: header
  `--extra-lines=location,faceTitle,heroCta,availability`; bio `heading,kinds.sub`; media
  `tracks.title,countLabel,totalLabel`; repertoire `heading,songs.title`; map `travelTime,fee`; video, gallery, pricing,
  calendar, form, testimonials and footer none. **The measurement (179 rows) changes no cap.** 76 rows equal their cap; 66
  are unseen at this layout (every section's `who.` rows but the ones below, `repertoire.songs.length`,
  `pricing.tiers.tags`, `calendar.slotCta`, the map's `place` and `miles`); one more, `calendar.who.title`, reads `8
  (unseen)` at all three widths and has no cap set (the section prints no name). **Four caps stand above the measure, each as its
  section recorded**: `video.videos.desc` 41 against 26 (one line; its two lines are the `--check` flag), the video
  byline's name 55 against 17 (by hand), `pricing.perks#` 3 against 2, `form.heading` 35 against 33 (the seed's floor). The
  other 32 are caps set below the measure, which cannot overflow: the judgement and shared rows (`header.title` 80,
  `subtitle` 160, `faceBody` / `placeBody` 150, `cta1` 16; `pricing.tiers.blurb` 160 and `quote` 260; the testimonials'
  quote 190; `form.promises#` 9; `repertoire.songs.tags` 18 a chip and 4; the price numeral 6 against 8), Paperback's
  numbers kept (`video.videos.length` 8, `allCta` and `followCta` 16; the calendar's three tabs 24), and the rows the
  sections bounded by arithmetic or direct measure (`media.countLabel` 19 and `totalLabel` 17; `calendar.eyebrow` 20; the
  map's `chipLabel` 15, `homeLabel` / `venueLabel` 22, `venueCta` 11, `routeCta` 15, `updated` 38, `expand` 22, `gigs.city`
  15, `gigs.time` 11, `travelTime` / `fee` 12).
- **`--check`**, with the flags above and three more (`video --extra-lines=videos.desc`, `pricing --extra-lines=perks#`,
  `form --extra-lines=heading`): **0 capped fields fail in eleven categories; the video reports one**, `who.title` at 390 at
  55 (the wrapped byline read as an overlap), the failure section 4 recorded and kept. **`--seeds`**: 0 over, with
  `--designs=1` and without.
- **`specAt`'s fallback for Midcentury** (Headliner's row, then Grunge's, then Pop's): of 191 template-keyed specs (255 in
  all, identity rows included), **8 specs still reach a fallback row** (22 at layout 1's session 12): **Grunge's** 4
  (`header.cardLine`, `media.cta`, and the identity rows `footer.seal` and `pricing.seal`), **Headliner's** 3
  (`testimonials.rating`, `form.sub`, `footer.moreLabel`) and **Pop's** 1 (`form.seal`). **Layout 2 draws none of them.**
  The five field rows have no seat at design 1 and `fieldShown` hides each field there; of the three seal rows only
  `footer.seal` (a bare 14) resolves at design 1, and `limits.mjs` reads `footer.who.seal` as unseen at all three widths:
  the Statement footer draws no seal.
- **`inline-probe --theme Midcentury --layout 2 --width 1440,768 --check`**: **PASS**. At each width **188 slots hit**, 0
  WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED / UNLEDGERED, 0 not drawn, **0 dead click**, 0 accepted, **4 paged**
  (the repertoire's eleventh and twelfth songs, title and artist), **79 off**. The totals are the sum of the twelve
  sections' own slot counts (header 9, bio 8, media 12, video 22, repertoire 21, gallery 4, pricing 21, calendar
  19, map 38, form 15, testimonials 8, footer 11), so no two sections collide. **The ledger rows, by key**: `INLINE_OFF`
  `Midcentury.1.header.kicker` (1) and `.header.tags` (6), `.media.tracks.sub` (5), `.repertoire.songs.length` (12; the 21 song
  tags are off by a row not keyed `Midcentury.1.`), `.pricing.tiers.tags` (6), `.calendar.slotCta` (1), and three `null` rows that switch a column back on
  (`.video.videos.meta`, `.video.videos.length`, `.pricing.tiers.length`); `INLINE_HEAD` `.video.videos.desc` (1),
  `.pricing.tiers.price` (2 leads, 2 amounts), `.blurb` (2) and `.feats` (9), and `.pricing.tiers.length` (a row the probe's off list did not print), `.map.gigs.month` / `.day` / `.time` (1
  each), `.testimonials.quotes.quote` / `.who` / `.role` / `.when` (2 each); `INLINE_PART` `.media.countLabel` and
  `.totalLabel`; `INLINE_LINES` the map's four gig columns. Unhit nodes (counts only; the probe names none): 74 at 1440 and
  66 at 768, the media 19, the repertoire 17, the header 11 and 3, the calendar 9, the video 5, the testimonials 4, the map
  3, pricing, the form and the footer 2 each.
- **`focus-probe --theme Midcentury --layout 2 --width 1440,768 --prime --check`**: **PASS**, **293 controls a width**, 0
  failing, 0 shared-line, no section unprimed: header 10, bio 8, media 22, video 29, repertoire 46, gallery 5, pricing 44,
  calendar 21, map 53, form 20, testimonials 16, footer 19, each its section's own count.
- **`photo-probe --width 1440,768`** `--check`, `--check --blank` and `--check --drop`, each its own run: all **PASS**.
  **15 slots and 20 clicks at 1440, 13 and 18 at 768** (the form's `photo` and `photo2` are 1440's alone: *not drawn* at
  768, drawn at 1440, so not unledgered), 0 WRONG / NOT-RESTORED / MISSING / dead spot / blocked / copy; `--blank` appends
  5 (the gallery's five drawn tiles). No `PHOTO_OFF` row; **4 slots through `PHOTO_HEAD`** (`Midcentury.1.media.tracks`:
  rows 0 and 4 filled, 2 and 3 with `--blank`, where the fan rests on another row; `Midcentury.1.gallery.images`: photos
  six and seven). Pictures that open from part of their box: the fan's middle card (136 of 144 points at 1440, 138 at 768),
  the video's stage (140), the gallery's first photo (142 and 141) and the bio's photograph at 768 (142); what covers the
  rest was not looked at.
- **The fan's two turned cards** (the one tilted case). They carry no copy, so `placeBox` has nothing to turn at this
  layout. The photo probe opens both from every point of their visible area (`tracks:1` 82 of 82 points at 1440 and 81 of 81 at 768, `tracks:3` 92 of 92 and 91 of 91, the `--check` run's rows) and
  writes each to its own row. The probe does not read the hover box, so it was measured apart: with the pointer on each
  card, at 1440 and 768, the box's bounding rectangle is the card's to 0.01 px (152.74 square at 1440, 310.42 at 768, the
  137 and 279 px cards turned 7°) and its matrix is the card's own (`0.992546, ∓0.121869`); the upright middle card's box
  carries no transform. One picture opened (1440, the left card): the blue box lies on the turned card's edges.
- **Carried from section 12, observed here.** *The panel on screen at the Statement footer*: Layout `Statement`, then
  Statement (`36 / 41`), Footer links (the picture shows its first four rows), Button and Small print; no guest-list, column-head or badge box. *A
  33-character name with no typed small print at 390* (the harness, canvas and live alike): the name takes three lines
  beside the shortened rule, the derived `© 2026 <name>` (40 characters, unclamped: the cap is the typed field's) wraps
  to two lines beside the credit, the footer is **711.02 tall against the seeded 700.02**, and nothing leaves the 390
  column. *A link with a web address* (the harness, `&live=1`): a schemeless address gets `https://`, `target="_blank"`
  and `rel="noopener noreferrer"`; a `mailto:` keeps its address with no target; a `javascript:` address prints the label
  with no `href`; on the canvas no row has an `href`. *A page whose target sections were removed* (the real editor, the
  bio and pricing taken out of the page's state, then Preview at 1440): the Statement footer prints the six links that
  still have a target, three a column, at its seeded height, and the bar drops the same two. *The Guest list footer on that
  same page* (footer `arch` 0, Preview at 1440): cream, layout 1's block, its About column down to `Repertoire` and `FAQ`.
  On the harness the Guest list footer with `&page=1` is byte-identical to the one with no page, at all three widths.
- **Not observed**: touch; a screen reader; the canvas at widths other than 1180 / 768 / 390; anything in the published
  **tab** (Preview and the harness stood in for it: a web-address link followed, the over-cap and the emptied footers, the
  removed-target page and the Guest list footer there are the sweep's whole-page check); the Guest list footer on a card-2
  page with every section still on it; the removed-target page at 768 and 390; the link under the resting pointer that drew
  dimmer in two of section 12's published pictures (not reproduced, cause not looked for); `photo-aspect` at layout 2 (not
  in this session's list); the hover box on a turned card as a picture at 768 and on the right card (measured only); the panel's focus box on a
  turned card (a track's art button; `focus-probe` passes it and does not read its geometry); the
  inline probe's unhit nodes by name.

### For the user (session 13)

Nothing was decided; three things were left as found.

1. **The video's `--check` keeps its one recorded failure** (the byline's name at 390 at 55), section 4's hand-measured cap.
2. **`header.cardLine` prints on placeholder card 3 with no panel box** under Midcentury, as under Headliner; it wants a cap
   measured on a fitted card, so it is the layout-3 pass's.
3. **A name at the Statement footer's 33-character cap with no typed small print grows the 390 footer by 11 px** (the derived
   copyright line wraps to two lines). Nothing overflows; the derived line is not clamped.

## Open calls — everything the pass hands the user, in one place

*(Empty at planning. Each unit appends what it decided on its own.)*

- **Section 1, the header** (*For the user (section 1)*): no fixed hero height; the open menu's shape; the `Menu` and 390 Book now
  box sizes; `Top Tracks`; the name as one wrapping run; caps one line past the frame's, and the Location's 24 binding the page;
  the judgement caps; the typed `→` and drawn `●`; the arch file's synthesised corners; no avatar, Listen, act type or chips.
- **Section 2, the bio** (*For the user (section 2)*): the photograph's size and quality against the quote, and its focus; the
  two-colour rules; caps one line past the frame's; no held seat for an emptied eyebrow or heading; the clay gutters at 1920; the
  tag chips with no box on a card-2 page; the narrow frames' 10 and 11 px type as drawn; the repeater's panel words.
- **Section 3, the media** (*For the user (section 3)*): the right photograph's tighter crop; one cover twice in the fan round
  tracks 1 and 5; the narrow head's `#15263A`; the play disc's two rusts; the pause mark; no keyboard; the counter's break and its
  hand-bounded caps; two-line titles and the bar's ellipsis, the name's 15; the 390 heading's 1 px; the bar fill's 33.68 %; the
  8 px type as drawn; the heading's measure; the editor's largest-type rule widened to the list heading.
- **Section 4, the video** (*For the user (section 4)*): the narrow stages as a cover of the one photograph; whole thumbnails at
  768; the mark's unseen quarter; keyboard on the player and rows; two-line release lines and three-line titles; Paperback's judged
  caps kept; the name's hand-measured 55; the 1440 row floor and the 390 View all; YouTube's cropped picture; the shared sample rows; the 10 px
  type as drawn.
- **Section 5, the repertoire** (*For the user (section 5)*): the hint's `artists…`; a second heading line; the artist's one-line
  cap; the grown cell's air; the empty ruled cells; one chip height and the lit chip's outline; 17 at 768; the rules stopping with
  the stage past 1440; plain running numbers; the empty states' words; the 1440 row floor and the drawn lens; the 10 px type as drawn.
- **Section 6, the gallery** (*For the user (section 6)*): the 768 kicker's second line beside a long label; the viewer's look;
  the focus handed back to the label; photos six and seven; the street tile's top crop; the tag's half and the label's third; the
  tiles growing under an emptied head; the drawn `✕` and play mark; the 1440 stage past 1440; a second heading line; the small type.
- **Section 7, the pricing** (*For the user (section 7)*): the rule at its placeholder's seat; even chip padding; the drawn arrow
  and navy bolt; the picker's look and the taller narrow blocks with it; a third highlight's second row; the shared reviews line;
  the wrapping price row; the tag's and the pill's bounds and the pill label's 1 px; nine features; the heading's 29 and the price's 9;
  the plan button's browser ring; the stars' and chips' 2–3 px; the 1440 stage past 1440; the
  calendar's and form's package list on a card-2 page; the small type as drawn.
- **Section 8, the calendar** (*For the user (section 8)*): a picked date leading nowhere at 390 (the user's call, kept on this
  list); the tabs' flow gap; the drawn dot and arrow; the 768 foot's 75.33; the half-disc's two anchors; the rule inside the row;
  the seats; the line's 20, the tabs' 24, the date label's 7 and the heading's 41; the wrapping head row and labels; the unclamped
  seeded line; the cream ring on the tabs and arrows; a blocked row's dimmed content; a wide mark running into the gap; the empty states; one amount size; the small
  type as drawn; the tabs' defaults naming Paperback's table.
- **Section 9, the map** (*For the user (section 9)*): the flow seat 3 px under the frame's grid; the 768 foot's 71; the
  venue box's 30; circles and the 1440 pin shares at 768; the route toward home; no `↗` on the seeded page; the drawn dot
  and arrows; `Venue link` drawn with no link; `In transit` on a sold-out or past gig; mouse-only pins; the focus kept in
  the list after a keyboard pick (Paperback's still drops it); the pills' cream ring; the venues cut at 768; the fitted
  stat values and their 12; the caps by arithmetic and the wrapping head row; the empty state; the `#808080` literal; the small type as drawn;
  the 1440 stage past 1440.
- **Section 10, the form** (*For the user (section 10)*): the page's act type under the name; the soft right photograph;
  the right-aligned price column; `eyebrow`'s panel label renamed for Paperback too; the heading's 35 as the seed's floor;
  the head row's wraps at 390; the focus handed to `Write another` after Enter and back (Paperback's does not); the drawn arrow and
  stars; the navy rings; the card not sticky; `Book now` behind an emptied submit; a long hint cut at 390; the
  small type as drawn; the 1440 stage past 1440.
- **Section 11, the testimonials** (*For the user (section 11)*): Paperback's three sample reviews; no stars at this layout;
  the badges coloured by position; `eyebrow`'s panel label renamed for Paperback's testimonials too; the drawn arrow; the
  navy rings; the top row's kept height; the card growing with more reviews; the card's corner over the 1440 disc when the
  head is emptied; a wrapped eyebrow set left at 390; the panel's `Reviewed 6 days ago` hint; the small type as drawn; the
  1440 stage past 1440; a pick lost when the window crosses the desktop width.

- **Section 12, the footer** (*For the user (section 12)*): `Shows` for the frame's `Shows/coverage`; the right column at
  the block's top at 1440; `A JustPay Product` here and `product` on the Guest list footer; a long name shortening its rule,
  then wrapping, 33 characters at most; the statement keeping a typed break; the drawn arrow; the cream rings; Space doing
  nothing on the links; the two hints reworded for both footers; three 1440 lines and the 1440 links one row above the export's; the narrow
  credit ending at the column's edge; the emptied footer keeping its height; the 1440 stage past 1440; the small type as
  drawn.

- **Session 13, the proofs** (*For the user (session 13)*): nothing decided. Left as found: the video `--check`'s one recorded
  failure; `header.cardLine` on placeholder card 3 with no panel box; the 390 Statement footer 11 px taller under a
  33-character name with no typed small print.

- **The sweep** (*The sweep — the record*, *For the user*): nothing decided beyond the docs' wording. Left as found: the browser's
  default ring on the bar's links and the three pills; the focus on `<body>` after a video row; *Zoom out* under the resting size; a row
  arrow landing an empty date box; README's Paperback paragraph. One wording call: CLAUDE.md's *Accessibility* paragraph now lists
  layout 2's keyboard reach as the sections decided it.

