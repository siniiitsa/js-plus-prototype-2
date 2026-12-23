# Headliner layout 2 — section-by-section plan

This is the working checklist for fitting **layout 2 of the Headliner template** to its own Figma frames, from the file
*JustPay — Batch 2* (`ORILFywSzuadscu6RzskCW`), frames **"Layout 2 · Headliner Structured · Desktop / Tablet / Mobile —
Claude Design 26 Nov"**. It runs one unit per session, clearing context between units; git and this file are the memory.
Written 2026-12-18 from a planning read: pictures of every block but a few narrow ones seen only in the whole-master render (too small to read type on), `use_figma` walks of
all 12 / 14 / 14 blocks (fills and bound variables, modes, padding, effects, rotations, radii, dashes, images, every
text with its size), and the field reach and seeds of `data.js` run in node. Session 0 (2026-12-18) rendered
today's placeholder at `theme=7&arch=1` and laid the foundation (*Settled in session 0*); section 1, the header, was drawn the same day.

**The links the pass was opened with are layout 1's frames** (`208:45085` · `208:48476` · `208:38608`, "Layout 1 ·
Headliner Structured"). Layout 1 was fitted from the older `1:4478` · `1:15259` · `1:16314` and closed 2026-11-24, QA
2026-12-01; the linked frames are a later copy that differs in places (open question 7) and is out of this pass.
Layout 2's masters were found by name on the same page. The file also holds Headliner's layouts 3 and 4 and a "Layout A ·
Marquee"; none is in this pass.

**This is the third layout-2 pass on a Batch 2 template.** The page is the same twelve sections in the same order with
nearly the same words as [`../paperback/layout-2.md`](../paperback/layout-2.md) (closed 2026-12-16) and
[`../midcentury/layout-2.md`](../midcentury/layout-2.md) (closed 2026-12-18). So the fields, seed mechanisms, live
controls and ledgers exist; the pass widens them and draws the look. **Midcentury's section is the nearest precedent for
every section.** This file states what differs.

**Read first, every session:** [`CLAUDE.md`](../../CLAUDE.md), then this file, then
- [`../midcentury/layout-2.md`](../midcentury/layout-2.md): *Per-session procedure*, *Settled in session 0*, the
  section's own *Settled in section N* and *For the user*, and its line under *Open calls*.
- [`layout-1.md`](./layout-1.md): *Headliner's visual language*, the section's *Settled* bullet, *Open calls*; and
  [`qa-fixes.md`](./qa-fixes.md) for any key a section reuses.
- [`../CONVENTIONS.md`](../CONVENTIONS.md), groups **A, B, F, G, H, K, L**.
- `notes/templates.md` (*Headliner*; *Midcentury · layout 2*) and the section's `notes/<section>.md`. The header session
  also reads `plans/sticky-nav.md`, `header-nav.md` and `header-fit.md`; the video session `notes/video.md`.

Then the memory notes `figma-frame-reading`, `verifying-the-published-tab`, `browser-tool-choice`, `load-figma-fonts`,
`digest-two-servers`, `limits-own-seat-only`, `ask-question-option-cap`, `fetch-before-ticket-work` and
`handoff-prompt-on-finishing`.

Branch: **`headliner-layout-2`**, from `origin/main` (`5b4b7ff` at planning; fetch first). Commit or push only when the
user asks.

## What the pass must deliver

1. **Every layout-2 section looks as close to its frame as reasonably possible** under Headliner, at 1440 (× 0.82 onto
   the 1180 canvas), 768 and 390.
2. **Every section works in the published tab**: every control its layout-2 seam owns, the menu, the pinned bar and the
   keyboard rings.
3. **Setup card 2 is a fitted Headliner page.** Cards 3 and 4 stay placeholders; card 1 and the template card do not move.
4. **Nothing else moves.** Themes 0–6, 8 and 9 digest to zero rows, Paperback's and Midcentury's `arch=1` included, and
   so does Headliner at `arch=0`, `2` and `3`. **Two named exceptions**, both folds onto design 1: the header at `arch=5`
   (moves in session 0) and Headliner's own video at `arch=0` (moves in section 4, under its call). **The digest cannot see a cap**, and `specAt` sends Midcentury to
   Headliner's row for some specs: a session that edits a cap also diffs `fieldCap` / `colCaps` for the other templates.

## The Figma source

| Canvas | Master | Size | Blocks under |
|---|---|---|---|
| Desktop | `208:11468` | 1440 × 10074.5 | `208:11469` |
| Tablet | `208:18858` | 768 × 11508 | `208:18859` |
| Mobile | `208:23840` | 390 × 10600.8 | `208:23841` |

- Desktop: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-11468&m=dev>
- Tablet: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-18858&m=dev>
- Mobile: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-23840&m=dev>

**Masters' modes**: `2 · Scheme = Scheme 8`, `0 · Device` per width, `1 · Primitives = Headliner`, and the strays
`JP Typography = Retro` and `Color = SDS Light`. **No block carries a mode**, so a seat is the block's own fill. Read
every size, face and colour off the node, never off a text style.

**Nested modes**: `Scheme 4` on the media's player bar (`208:11599`, `208:18978`, `208:23954`); `Device = Mobile` or
`Tablet` inside the desktop pricing (`208:11958`, `11960`, `11964` · `11985`), map (`208:12122`) and form (`208:12284`).
The Device ones are suspected leaks: each section decides from the picture.

Structure: **the media is one block at 1440 and three at 768 and 390** (head, fan + bar, list). **The desktop calendar is
a wrapper** (`208:12024`, no fill) round the real band **`208:12027`**: measure that one. `get_metadata` on a whole master
overflows; go per block. The Figma tools need `create_session` first.

## The sections

Session 0, twelve sections in page order, session 13 (proofs), the sweep. The page order is `PAGE_ORDERS[1]`, so card 2
needs no reorder. Compositions are the planning read, **to be re-measured**.

| # | Cat | Desktop · size | Tablet · size | Mobile · size | Composition | Status |
|---|---|---|---|---|---|---|
| 0 | *foundation* | — | — | — | Seats, gate, footer row, nav default, copy map, faces, art, photographs, before pictures | **done 2026-12-18** (`26dace6`) |
| 1 | `header` | `208:11470` · 1440 × 900 | `208:18860` · 768 × 1024 | `208:23842` · 390 × 856.8 | **Amber.** Bar: `KAI MERCER` (no red square), five links centred, black `Book now ↗`; 768 three links and Book now; 390 the name and an outlined `Menu`, no Book now. `● Available for bookings — Manchester, UK` (maroon), **`KAI / MERCER` at 236 / 170 / 98** (black), a black block arrow (none seen at 768 or 390), the Fraunces line, black `Enquire about a date ↗`. **The photograph turned 2°** in an 8 px black border. A **black strip** at the foot, two cells: `01` The face of the act, `02` Manchester, UK | **Done** (2026-12-18; *Settled in section 1*) |
| 2 | `bio` | `208:11525` · 1440 × 856 | `208:18908` · 768 × 1229 | `208:23884` · 390 × 918 | **Cream.** `Three kinds of night` (orange), **`ONE DJ.`** (120 / 103 / 84), three rows between black rules: an orange `01` `02` `03` (72 / 62 / 50), a title, a line. Right, a photograph **cut to a slanted left edge** (a mask, 538 × 664). Narrow: the photograph on top | **Done** (2026-12-19; *Settled in section 2*) |
| 3 | `media` | `208:11563` · 1440 × 867.5 | `208:18946` · 172.3; `208:18952` · 714.7; `208:18991` · 860 | `208:23922` · 127.1; `208:23928` · 636.4; `208:23967` · 700 | **Ink.** `Top tracks`, **`FIVE WORTH YOUR EAR`** (amber; 83 / 60 / 41), an orange block arrow, a **fan of three square photographs in black on orange** (image in `MULTIPLY` over orange; the outer two ±7°), an orange square play; an **amber player bar** with a black border. Right: an orange arrow + `● Popular`, `TOP TRACKS`, the sand eye, `5 featured / 5 max`, five ruled rows (a big numeral, title, release, time, a square play; row 01 orange, the other numerals dimmed) | **Done** (2026-12-19; *Settled in section 3*) |
| 4 | `video` | `208:11700` · 1440 × 902 | `208:19076` · 768 × 1046.9 | `208:24052` · 390 × 1108 | **Maroon.** The player in a 4 px black border, an orange square play, the transport bar; a square avatar, `LATE LIGHTS — MUSIC VIDEO`, the byline, orange `Follow ↗`. Right: `TOP MUSIC VIDEO`, `View all ›`, a rule, four rows (a black-bordered thumbnail with an orange `03:50`). 768: the rows 2 × 2 under the player. 390: three rows, no `Follow` | **Done** (2026-12-19; *Settled in section 4*) |
| 5 | `repertoire` | `208:11798` · 1440 × 904 | `208:19177` · 768 × 860 | `208:24131` · 390 × 654 | **Ink.** `REPERTOIRE` (48 / 40 / 34), three chips (`Wedding` a grey square with orange type, the others outlined pills), a **cream search box** with a black border; a full-bleed sand-ruled table of two columns of five; a pager of seven equal cells (sand arrows, orange `1`, the rest outlined). Two columns at 390 too | **Done** (2026-12-19; *Settled in section 5*) |
| 6 | `gallery` | `208:11914` · 1440 × 807 | `208:19294` · 768 × 570 | `208:24248` · 390 × 438 | **Amber.** The feature photograph (765 × 607, 4 px black border), an orange `Featured reel` tag, an orange square play; `MTV` (maroon), **`“MOOD SWING”`**, `View list ✕`, four tiles. 390: the one photograph, the heading and `Gallery ✕` under it | **Done** (2026-12-20; *Settled in section 6*) |
| 7 | `pricing` | `208:11950` · 1440 × 803 | `208:19331` · 768 × 860 | `208:24267` · 390 × 898 | **Orange.** A black arrow + `Pricing`, **`PERSONALISED PLANS & PRICING`** (56 / 42 / 39), the italic quote, `★★★★★ 32 reviews · 4.9`, two outlined pills, a large block arrow (none at 390). **One black plan card turned 1°**: `02`, `All-day · 8 — 12 hrs`, `THE WEDDING SET`, the blurb, **`£1,200`** (84 / 63 / 58) `/event`, a rule, four `→` features, an orange button; an orange `Most booked` tag at −3° on its corner | **Done** (2026-12-20; *Settled in section 7*) |
| 8 | `calendar` | **`208:12027`** · 1440 × 900 | `208:19405` · 768 × 837 | `208:24338` · 390 × 700 | **Ink.** `BOOK KAI®`, `● Available dates · Packages · Enquire`, a rule, **`FIND A DATE THAT WORKS FOR YOUR EVENT`** (54 / 52 / 39), an orange block arrow (1440 alone), `Date ↓ · Availability ↓`, four rows (`JUN 12` at 65 / 46 / 35, weekday, slot, `From` / price, a square arrow). Row 1 orange with a black square, the others outlined, sand rules. 390: `THU`, no `From`, no arrows, one tab | **Done** (2026-12-20; *Settled in section 8*) |
| 9 | `map` | `208:12109` · 1440 × 900 | `208:19486` · 768 × 860 | `208:24391` · 390 × 1291.2 | **Amber.** A **black travel card**: an orange arrow + `Travel radius`, `● Confirmed`, `VENUE DISTANCE`, the two places and a dashed line, three stat tiles (orange, amber, sand), `Venue link ↗`, `Get directions ↗`; `Other upcoming · 4`; four black-ruled rows (date, venue `↗`, `Manchester · 22:00`, plain `In transit`). Right, a **sand card** with a black border: the status, `PRIVATE WEDDING`, a **drawn dark map** in a 4 px orange border (grid, two roads, a solid orange radius disc, rings, pins, a maroon quarter disc), `+` / `–`, the foot line | **Done** (2026-12-20; *Settled in section 9*) |
| 10 | `form` | `208:12239` · 1440 × 854 | `208:19617` · 768 × 860 | `208:24521` · 390 × 671.3 | **Orange.** A black arrow + `Book the act`, **`LET'S MAKE YOUR NIGHT UNFORGETTABLE`** (76 / 62 / 39), three `→` promises (**a row at 1440**, stacked narrow), two photographs (431 × 260, 318 × 260) and a black block arrow top right, all three at 1440 alone. A **sand card** with a black border: a square avatar, name and role, `£1,200` `from / event`, stars and `42 bookings`, a rule, three **boxed cream** inputs under labels, an orange `Check availability ↗` across the card | **Done** (2026-12-21; *Settled in section 10*) |
| 11 | `testimonials` | `208:12316` · 1440 × 878 | `208:19688` · 768 × 833 | `208:24593` · 390 × 902.4 | **Amber.** Centred: an orange arrow + `What clients say`, **`HONEST FEEDBACK FROM PEOPLE WHO BOOKED`** (58 / 50 / 39), the line. A rail of three tiles (cream with a thick black foot, the current one black; initials in an outlined square) and a **black quote card**: a big sand `“`, five stars, the quote in Fraunces Light Italic 30 / 21 / 17, initials, name, role. A black `Book now ↗` under it. 390: the card, then the rail as a row, the button last | **Done** (2026-12-21; *Settled in section 11*) |
| 12 | `footer` | `208:12362` · 1440 × 503 | `208:19734` · 768 × 781 | `208:24638` · 390 × 699.7 | **Ink.** `KAI MERCER` and a sand rule, the sand eye, the statement **`LET'S MAKE YOUR NIGHT UNFORGETTABLE.`** (70 / 61 / 44), a vertical rule, eight links in two columns, an orange `Book now ↗`, a rule, the small print. Narrow: stacked, the vertical rule a horizontal one | **Done** (2026-12-21; *Settled in section 12*) |
| 13 | — | | | | **The proofs**, whole page | **Done** (2026-12-21; *Settled in session 13*; one fault fixed; `9151eee`) |
| — | — | | | | **The sweep** (*The sweep — the record*, below) | **Done** 2026-12-21 (no fault; one comment changed) |

**Grounds in order**: amber · cream · ink · maroon · ink · amber · orange · ink · amber · orange · amber · ink. Every seam
is straight, so nothing reads `above` or `aboveArch`. With the published page's unplayable video dropped, **the media meets
the repertoire, both ink**.

**Insets**: text stands 49 in at 1440 (the header 44, the calendar 116), 26 at 768, 24 at 390. Some narrow blocks carry
import-scaled numbers (768: 23.9, 25.5, 22.7, 24.4; 390: 23, 22.3), so measure each block's own. **Five tablet blocks are
exactly 860 tall** (the media list, repertoire, pricing, map, form): follow Midcentury's answer unless the picture disagrees.

## The tokens read at planning time

**Seats.** Every ground is an existing scheme of `THEMES[7]` **by hex**; several nodes bind another name (`sem/inactive/bg`,
`Icon/Default/Default`). Predicted row, session 0 writes it:

`SCHEMES_OF.Headliner[1] = { header: 4, bio: 2, media: 7, video: 3, repertoire: 7, gallery: 4, pricing: 5, calendar: 7,
map: 4, form: 5, testimonials: 4, footer: 7 }`

Only `bio: 2`, `video: 3` and `footer: 7` match today's row. The video's seat does not change, so a video on a layout-1
page (which folds onto design 1) is not recoloured by session 0.

**A seat does not give every ink.** Checked against `THEMES[7].schemes`:
- Sand type on ink, maroon and black is `#EEE3D1`. The `tx` of Schemes 3 and 7 is `#F8F2E7`. Read `s.onScheme[1].bg`.
- The bio's eyebrow and numerals are orange (`sem/text/3`). Scheme 2's `text3` here is maroon. Read `s.ac`.
- The media's amber heading is Scheme 7's `text1` and its orange label Scheme 7's `text3`: both hold.
- The maroon lines on amber (availability, `MTV`, the map's status) are no `text` key of Scheme 4 here: its `tags[0]`.
- **The cards' black is `#020202`**, not a ground of any scheme (it is the `tx` of Schemes 4 and 5): one named literal.
- Neutrals: `#5A5348` (placeholders, on cream), `#474747` (the lit chip), `#3D3D3D` (the video's track).

**Faces**
- **Anton Regular** sets heads, labels, buttons and small type; capitals are a transform, seeds stay mixed case.
  `antonEms` exists; a head's fit needs a measured per-site factor.
- **Inter Tight Regular** sets body, and the glyphs `↗︎ ▶︎ ★ ✔︎ ⚡︎ ⌕ + – →` (read the video's `⛶` and the byline's `✔︎` off
  their own runs). Anton sets `● → ← ↓ › ✕ ↻ … ® “`. Check both
  served files; **draw what they lack**.
- **Fraunces Regular** (the hero line, 18 / 15 / 13) and **Fraunces Light Italic** (the pricing and testimonials quotes).
  `index.css` holds `Fraunces Headliner` at **Light 300 upright only**, so without new files Blink fakes the slant and
  the Regular draws Light. Decision 6.

**Look**: square corners; black borders of 8 (hero), 4 (video, gallery, map) and 2 px (bar, cards, boxes); no shadow or
blur. **Rotations**: the hero photograph 2, the plan card 1, its tag −3, the fan ±7, the map's route −62 and pins 45.
**Blend**: `MULTIPLY` on the fan alone. **Radius 999**: the idle chips, pricing's pills, the map's circles. **Dashes**:
`[4, 2]` and `[6, 3]`.

**Smallest type**: 8 px in the desktop media and the 390 footer, 9 px in several blocks. Taken as drawn (both earlier
passes), listed *For the user*.

**Existing art** (`headlinerArt.jsx`): `HeadlinerBlockArrow`, `HeadlinerArrow`, `HeadlinerEye`, `HeadlinerPlay`. Check
each drawing against these frames: the eye here is an outline with a solid pupil.

**Photographs**: at 1440 nineteen, plus one raster in the map (611 × 545): hero 505 × 609; bio 538 × 664; fan 181, 203,
181; video 879 × 634, avatar 50, four at 156 × 147; gallery 765 × 607, four at 267 × 263; form 431 × 260, 318 × 260,
avatar 52. The template has eleven JPEGs (`headliner-*.jpg`).

## The decisions this plan hands over

Session 0 opens on 1–4 in one `AskUserQuestion`, recommended answer first; 5 and 6 at their steps. Each is written back
here as *settled: …*.

1. **Trees.** *Settled: A (user, 2026-12-18).* **A (recommended)**: an own tree per section, `Headliner<Cat>2`, on `s.v1 && s.headliner`, dispatched beside
   the `Midcentury<Cat>2` line and handed the same `g`; `HL2_<CAT>` tables and layout 1's stage pattern. B: re-dress
   Midcentury's trees.
2. **Copy.** *Settled: A (user, 2026-12-18).* **A (recommended)**: every frame text is a field seeded with the frame's words at layout 2 alone, uncased, not
   drawn when emptied; counts are computed; a resting state acts only on seeded content. B: today's fields only.
3. **Footer.** *Settled: A (user, 2026-12-18).* **A (recommended)**: `FOOTER_DESIGNS.Headliner = [0, 1, 0, 0]`, named *Guest list* / *Statement*; card 2
   gives the second. B: layout 1's footer on every page.
4. **Bar.** *Settled: A (user, 2026-12-18).* **A (recommended)**: the frame's look at layout 2; one link a section at desktop where they fit; below desktop
   Book now and the outlined `Menu` box on the right, reading `Close` while open; 390 keeps Book now; `Shows` for the
   map's link. A `headliner2NavFit` and its own vm key; the pinned bar redraws it. B: the frame's exact five / three /
   none, with no Book now at 390.
5. **Photographs.** *Settled: A, six new files (user, 2026-12-18).* **A (recommended)**: reuse a `headliner-*.jpg` where it is the same photograph and large enough for its
   slot; add the rest as `headliner2-*.jpg`. Midcentury's first answer left its largest slots soft and its sections added
   files later, so **match and check sizes together**. Say what the build grows by. B: all new.
6. **Serif.** *Settled: A, both styles (user, 2026-12-18).* **A (recommended)**: add `@font-face` files for Fraunces Regular and Light Italic under Headliner's own
   family names in `index.css`, with no `Fraunces` entry in any `<link>` (Retro's Black depends on that). Read the frames'
   SOFT and WONK by eye first. B: keep the Light upright.
7. **At their sections** (Midcentury's settled answer is the default):
   - **Header**: the heights as minimums; the open menu's look, which no frame draws.
   - **Media**: the frame lights row 01 while its bar names `Slow Burn`.
   - **Video**: **`videoDesign` folds design 0 onto 1**, so a video on a Headliner layout-1 page would draw the new tree.
   - **Repertoire**: the lit chip's grey square beside pills (design or leak); the search hint's strength, as `#5A5348` on
     cream is about .64 of the ink where the global is .45; long titles at 390.
   - **Pricing**: how one card and two pills let a visitor pick among the packages.
   - **Map**: drawn, not the real map; the raster traced or dropped.
   - **Form**: the placeholder strength again; the act type under the name is the page's one field (`DJ · Live Act`), where
     the frame says `Live band` (user call, 2026-12-01).

## The frame's copy, mapped to fields

Computed 2026-12-18 with `fieldReach` and `fieldSeed` at design 1 under Paperback (P), Midcentury (M) and Headliner (H).
Completed in session 0 (*Settled in session 0*, *The copy*): every text at three widths, the repeater seeds, the caps. Each
section corrects its own rows.

| Cat | Widen to Headliner design 1 | Reads today, the frame does not draw | Seeds |
|---|---|---|---|
| header | `availability`, `subtitle`, `location`, `placeBody` | `avatar`, `cta2` | `HERO2_MIDCENTURY`'s words are the frame's; `cta1` is `Book Now` today, the frame `Book now`. The availability line joins `availability` and `location` with a ` — ` (markup); `location` is the second cell's title too. `01` / `02` are markup. Leave out `faceNote`, `badgeMode`, `badgeText` |
| bio | `eyebrow`, `heading`, `kinds` | `tag`, `para1`, `credit`, the identity keys, `cta` | Eyebrow as M; **heading its own, `One DJ.`**; `KINDS_PAPERBACK` is the frame's three rows; the numerals are markup by position |
| media | `eyebrow`, `countLabel`, `listLabel`, `listHeading`, `totalLabel` | — | As M; heading with no full stop. At 390 the frame says `Late Lights` and `Slow Burn`: one title a track, so the longer one stays |
| video | `avatar`, `listHeading`, `followCta` | — | As M (`View all ›`). **Done, section 4**: `VIDEO2_HEADLINER`, a `COPY2.video` row |
| repertoire | — | — | Heading `Repertoire` (H gives `12 Songs`). Leave out `countNote`, `mostLabel`. **Done, section 5**: `REPERTOIRE2_HEADLINER`, a `COPY2.repertoire` row |
| gallery | `kicker`, `featureTag`, `viewLabel`, `youtube` | `railLabel` | As M; `viewLabel` is `Gallery` at 390. **Done, section 6**: `GALLERY2_HEADLINER`, a `COPY2.gallery` row; `railLabel` reaches no Headliner layout |
| pricing | `eyebrow`, `perks`, `badgeRing` | `images`, `note`, `featsLabel`, `sub` | As M; `02` is markup by position. **Done, section 7**: `PRICING2_HEADLINER`, a `COPY2.pricing` row, which is also the gate of `tiersSeed` and `tierCols` |
| calendar | `eyebrow`, `tabDates`, `tabPackages`, `tabEnquire` | `prompt` | As M. **Done, section 8**: `CAL2_HEADLINER`, a `COPY2.calendar` row, which is also the gate of `slotsSeed`; `eyebrow` is a function of the name (`cal2KickerOf`) and stands outside the row |
| map | `listLabel`, `chipLabel`, `status` | `terms`, `homeCaption`, `venueCaption` | As M (`Venue link`, `Get directions`, `Other upcoming`) |
| form | `eyebrow`, `photo2` | `note` | As M. Leave out `ringText` |
| testimonials | `eyebrow` | — | The reviews are `QUOTES2_PAPERBACK` (the frame shows the second; it names the others by initials alone); the eyebrow, heading and button take M's words. **The frame draws stars** where M drew none. Leave out `ringText` |
| footer | `statement` | — | As M; the frame's eight links. The eye is art: leave out `showBadge`, `ringText` |

**Seed gates.** Paperback's and Midcentury's layout-2 seeds are chosen by template name in `data.js` (the shared seed
functions and `fieldSeed`) and again in `sectionVm`. Headliner would be a third arm at each. Session 0 proposes **one
lookup by template** that both readers use, or says why not; it must change no other template's result.

**Ledgers do not fall from one template to another**: each section writes its own `Headliner.1.<cat>.*` rows in
`INLINE_OFF`, `INLINE_HEAD`, `INLINE_PART`, `INLINE_LINES` and `PHOTO_HEAD`.

## Frame faults, not to copy

- **Song titles and artists cut with `…`** where the cell has room (`SUPERSTITI…`, `GET LUC…` at 1440). The nodes hold
  the whole words. Print them whole.
- **`⚡︎` renders as a colour emoji.** Draw a flat bolt.
- **The 390 fan block (`208:23928`) has no fill** and renders on white; its ground is the ink of its neighbours. The 768
  one (`208:18952`) binds maroon but renders ink.
- **The byline's `✔︎` renders near black on maroon.** Read its colour; suspect the glyph's own.
- **The 768 map's radius is a stadium, not a circle**: a stretched import. Midcentury drew circles.

## Session 0 — the foundation

No section's layout code. Opens on decisions 1–4, then:

1. **Before pictures** of `theme=7&arch=1` at three widths, and the frames beside them.
2. **Seats**: confirm by hex on the nodes; write `SCHEMES_OF.Headliner[1]`.
3. **The gate**: `s.v1 && s.headliner`, the `HL2_` names, an empty `HL2_STAGES` with the `vm.pad` arm. Read whether
   layout 1's roots pad the surplus themselves before choosing `'0px <surplus>'` (its value today) or `'0px'`.
4. **The footer row**: `FOOTER_DESIGNS`, `FOOTER_LAYOUT_NAMES`, and an audit that every Headliner footer cap, `in` row and
   seed resolves at design 1 (a one-entry array reads `undefined` there). `reach.mjs`'s footer design count.
5. **The nav default**: `navModeDefault('Headliner', 1)` → `'sections'`.
6. **The copy map**, finished: every text at three widths, what each section widens, the seed-gate lookup. Widen nothing.
7. **Faces** (decision 6), and a check of the glyphs both served files hold.
8. **Art**: the existing four against these frames; the missing glyphs.
9. **Photographs** (decision 5): the match table with sizes; the header, bio and form seeds.
10. **`plans/README.md`**: this pass's row and tree line.

**Verify**: two-server digest, canvas and `&live=1` (the zero-row set is *What the pass must deliver*, 4); every `arch=1`
row that moves is named, and **the header at `arch=5`, which folds onto design 1**; the cap diff; `npm run build`;
`limits.mjs footer --themes=7 --seeds`; the four setup cards open and card 2 draws twelve sections at three widths.

## Per-session procedure (sections 1–12)

1. Read the files above, the section's row in the copy map, the seam it hands over, and **`Midcentury<Cat>2` and
   `Paperback<Cat>2`**, which stand on it.
2. Load `figma-design-to-code`, run `get_design_context` and a screenshot on the section's three nodes, and read sizes,
   fills, bound names, rotations and nested modes with `use_figma`. **Ask the section's call** with the numbers in hand.
3. Widen the rows, write the `<CAT>2_HEADLINER` seeds (read by `sectionVm` **and** `fieldSeed`), draw `Headliner<Cat>2`
   after the seam, join `HL2_STAGES`, set `--hvRing` / `--boxRing` on the live controls.
4. **Verify**: `preview.html?cat=…&arch=1&theme=7&w=…` (and `&live=1`) measured against the frame; every state; the
   longest content; `reach.mjs 7`; `limits.mjs <cat> --themes=7 --designs=1`, then `--check` and `--seeds`;
   `inline-probe`, `photo-probe` and `focus-probe` with `--theme Headliner --layout 2 --cat <cat> --width 1440,768`; the
   two-server digest and the cap diff. **The header's photograph and the plan card are turned**: check the canvas editor's
   box and the photo box there by eye too, and measure caps with `--upright`.
5. Replace the section's old design-1 records (`in`, caps, ledger rows), which are Grunge's numbers today.
6. Record it in `notes/<section>.md` (*Headliner · layout 2*) and below (*Settled in section N*, *For the user*). Set its
   Status. Commit when asked.
7. **Stop and print the next unit's prompt.** Do not refresh the root `index.html`.

## Session 13 — the proofs

The whole page (setup card 2), one probe at a time on a server of the session's own: `reach.mjs 7`; `limits.mjs --themes=7
--designs=1` with the recorded flags, `--check` and `--seeds`; a recount of the specs that still reach Headliner's
`specAt` fallback; `inline-probe --check`; `focus-probe --prime --check`; `photo-probe` `--check`, `--blank`, `--drop`;
`photo-aspect` at three widths.

## The end-of-pass sweep

1. The published page on card 2 at 1440, 768, 390 and 1920: every link, the pinned bar, the menu, every control, the
   video dropped and playing, the keyboard.
2. Cards 1, 3 and 4 publish; card 1 is byte-identical.
3. `CLAUDE.md`, `notes/templates.md` (*Headliner · layout 2*), the section notes, `CONVENTIONS.md`, `README.md`.
4. Refresh the root `index.html` and `published.html`, the two-build digest, and what the file grew by (from 18,005,758
   bytes).

## Open questions

1. *Closed in session 0: leaks; read sizes off the nodes.* The nested `Device` modes in the desktop pricing, map and form: leak or intent.
2. The five 860-tall tablet blocks. *The map's is its content's own sum (72.37 + 715.26 + 72.37), not an imposed height; the spare room is inside its rows, and a long venue's second line uses it (section 9). The form's is imposed: its content sums to 791 (73.09 + 235.4 + 39.2 + 370.19 + 73.09), and the card's seat has a 438.53 minimum with the card centred in it, about 34 above and below, the room a refusal line or the sent panel grows into without moving the page (section 10, kept as a minimum).*
3. *Closed in section 5, a user call: the frame's grey square (`#474747`, orange type) beside sand pills.* The lit chip's grey square.
4. *Closed in session 0: the match table.* The photographs' source size in Figma against their slots.
5. *Closed in section 9: the `#1E1E1E` ground, the street grid and two roads in `#3A3A3A`, and the orange border; all redrawn as vectors.* What the map's raster holds that its vectors do not.
6. *Closed in section 3: black on orange belongs to the card, so an upload takes it and an empty card is orange with black initials.* Whether the fan's black-on-orange treatment also covers an artist's own upload (`mix-blend-mode`, as the frame) and an
   empty slot.
7. **For the user: the linked layout-1 frames are not the ones layout 1 was fitted from.** At 768 the page is 12299 tall
   against 12234 and its hero 1024 where the code holds 900; at 390 it is 13003 against 13117. Whether layout 1 should
   follow them is a separate pass.

## Settled, by session

*(Each session appends: Settled in section N, For the user.)*

### Settled in session 0 — the foundation

Session 0, 2026-12-18, on `headliner-layout-2` (forked from `origin/main` at `5b4b7ff`; main had not moved). Calls 1–4 were asked
together, 5 and 6 at their steps, and all six were taken as recommended. **No section's layout code was drawn.**

**Seats.** One `use_figma` walk of all 12 / 14 / 14 blocks: no block carries a mode, and every fill confirms the planning table.
`SCHEMES_OF.Headliner[1]` is `{ header: 4, bio: 2, media: 7, video: 3, repertoire: 7, gallery: 4, pricing: 5, calendar: 7, map: 4,
form: 5, testimonials: 4, footer: 7 }`; rows 0, 2 and 3 are untouched.
- **`video: 3` is what row 1 already said**, so a video on a layout-1 page (which folds onto design 1) does not move. Section 4 still
  owes its call on that fold, because it will draw the new tree there.
- **The desktop calendar's wrapper `208:12024` has no fill**; the band is `208:12027`. The 390 fan `208:23928` has none either and the
  768 one `208:18952` binds maroon under an ink child: both are ink (*Frame faults*).
- Footers with two designs are seated by their own design (`seatScheme`, Midcentury's session 0). Rows 0 and 1 both say 7, so
  Headliner's footer is ink on any page.
- **Nested modes**, for the sections: the media's bar carries Scheme 4. `Device` modes inside desktop blocks are leaks (pricing
  `208:11958`, `208:11960`, `208:11964` Mobile and `208:11985` Tablet; the map's `208:12122` and the form's `208:12284` Tablet): read
  sizes off the nodes, not the tokens. That closes open question 1.
- **Inks read at the walk** (each section re-reads its own): sand type `#EEE3D1` is `s.onScheme[1].bg`; black is `#020202`, a literal;
  the search and form hints are `#5A5348`; the lit chip is `#474747` with orange type; the video's track `#3D3D3D` under white
  transport type; the pager's current number orange, its strokes sand; the map's roads `#1E1E1E` and `#F85E34`; cream boxes `#F8F2E7`.

**The gate and the names** (call 1). Each section is `Headliner<Cat>2` on `s.v1 && s.headliner`, with `HL2_<CAT>` tables, after its
section's hooks and seam, beside the `Midcentury<Cat>2` line. `HL2_STAGES` (`EncoreBuilder.jsx`, under `MC2_STAGES`) is **empty**; a
section adds its category when it draws a stage, and the arm sets **`vm.pad = '0px <surplus>'`**: layout 1's Headliner roots are
plain `containerType` boxes that do not pad the surplus themselves (only the hero reads `s.surplus`), unlike Midcentury's `'0px'`.

**The footer** (call 3). `FOOTER_DESIGNS.Headliner = [0, 1, 0, 0]`, `FOOTER_LAYOUT_NAMES.Headliner = ['Guest list', 'Statement']`.
`HeadlinerFooter` now stands on `s.v0`; design 1 falls to the shared tree in Headliner's tokens, the placeholder, until section 12.
- The audit (a node script printing the panel's reach, caps, column caps and seed of every field, all ten templates × every category
  × every design, before and after): 10,720 lines, **six differ**, all Headliner's: the nav default and its panel seed, the footer's
  design count, and three footer specs that read nothing at index 1 and now carry design 0's number until section 12 measures them
  (the links' label 19, `cta` 41, `copyright` 39). `IDENTITY_CHARS.footer.title` was doubled too (31). **No other template's cap,
  seed or reach moves**, Midcentury's included, which falls through Headliner's rows.
- At design 1 the panel lists **Footer links, Button and Small print**. **Section 12 owes**: `statement` (its `in` sends Headliner to
  `'*': [0]`) and its seed, the links' frame eight, and `sectionVm`'s guest-list block, which is not gated on the design.
- `scripts/reach.mjs`'s `designsOf` gives theme 7's footer two designs.

**The nav default** (call 4). `navModeDefault('Headliner', 1)` is `'sections'`. Until section 1 it lands on the placeholder's centred
bar, whose capsule now prints the section links.

**The copy.** Every text node at three widths, size 1440 | 768 | 390 (Anton in CSS capitals; *I* Inter Tight, *Fr* Fraunces). No node is
hidden. Where a width is missing the frame does not draw the line there.

| Cat | The frame's texts |
|---|---|
| header | Kai Mercer 26, 22, 19 · links 15, 12–13, — (1440 About, Tracks, Media, Shows, Pricing; 768 About, Tracks, Shows) · Book now `↗` 15, 13, — · Menu —, —, 12 · `● Available for bookings — Manchester, UK` 17, 15, 12 · the name on two lines 236, 170, 98 · *Fr* the Selector line 18, 15, 13 · Enquire about a date 15, 13, 12 · `01` `02` 54, 46, 37 · The face of the act / Manchester, UK 24, 21, 17 · *I* their two lines 14, 12, 11 |
| bio | Three kinds of night 15, 13, 10 · One DJ. 120, 103, 84 · numerals 72, 62, 50 · Weddings / Clubs / Private 32, 27, 22 · *I* their lines 15, 13, 11 |
| media | Top tracks 13, 44, 37 · Five worth your ear 83 (two lines), 60, 41 · `● Featured` 8, 10, 10 · the bar: Slow Burn (Edit) 17, 28, 21, Kai Mercer · Single 9, 10, 10, 1:38 / 4:55 9, 11, 11 · `● Popular` 11, 14, 12 · Top tracks 35, —, — · `5 featured / 5 max` 8, 10, 10 · row numerals 43, 55, 47, titles 22, 28, 24 |
| video | 02:05, 03:57, HD `⛶` 12, 10, 10 · Late Lights — music video 28, 24, 20 · the byline 12, 10, 10 · Follow `↗` 15, 13, — · Top music video 28, 24, 20 · View all › 13, 11, 10 · rows: 03:50 11, 9, 9, title 20, 17, 14, release 12, 10, 10, *I* meta 12, 10, 10 (three rows at 390) |
| repertoire | Repertoire 48, 40, 34 · chips 13 at every width (the narrow frames mix 10 to 13 in one row: section 5) · *I* `⌕` and the hint 15, 13, 12 · titles 20, 17, 14, numerals 12, 10, 10, *I* artists 13, 11, 10 · pager 15, 13, 11 |
| gallery | Featured reel 11, 9, 9 · MTV 13, 11, — · “Mood Swing” 44, 38, 20 · View list `✕` 13, 11, — · Gallery `✕` —, —, 10 |
| pricing | Pricing 18, 14, 12 · heading 56, 42, 39 · *Fr* quote 22, 16, 15 · stars 18, 14, 13 · 32 reviews · 4.9 14, 10, 11 · Per event, Custom brief 13 · `02` 44, 33, 31 · All-day · 8 — 12 hrs 12, 9, 10 · The Wedding Set 34, 25, 24 · *I* blurb 15, 11, 11 · £1,200 84, 63, 58 · /event 14, 10, 10 · four `→` features · Enquire about this set `↗` 15, 11, 12 · Most booked 15, 11, 11 |
| calendar | Book Kai® 27, 26, 20 · `●` Available dates 13, 12, 10 · Packages / Enquire 12, 12, — · heading 54, 52, 39 · Date ↓ / Availability ↓ 11, 11, — · date 65, 46, 35, weekday 25, 24, 18 (short at 390), slot 12, 11, 10, From 9, 10, —, price 28, 27, 21, `→` 16, 15, — |
| map | Travel radius 18, 15, 12 · Venue distance 34, 27, 24 · the card's labels, places, stats, Venue link `↗`, Get directions `↗` · Other upcoming · 4 and its four rows (`In transit`) · the panel: In transit, Updated 2m ago, Private wedding 30, 24, 21, Lake District National Park, `+` `–`, UK · 8 pins · 120 mi radius, Expand view `↗` |
| form | Book the act 18, 14, 12 · heading 76, 62, 39 · three `→` promises · Kai Mercer 16, 13, 12 · DJ · Live band · £1,200 34, 28, 24 from / event · stars, 42 bookings · Event date / Event type / Your email and their hints (dd / mm / yyyy, Wedding…, you@email.com) · Check availability `↗` 15, 12, 12 |
| testimonials | What clients say 18, 15, 13 · heading 58, 50, 39 · *I* the line 16, 13, 12 · IK, S&T, P&S 16, 13, 11 · `“` 96, 83, 67 · stars · *Fr* quote 30, 21, 17 · Sarah & Tom 15, 12, 11 · *I* Bride & Groom 13, 11, 10 · Book now `↗` 15, 13, 12 |
| footer | Kai Mercer 28, 25, 18 · statement 70, 61, 44 · eight links 16, 14, 11 · Book now `↗` 15, 13, 11 · © 2026 Kai Mercer 12, 10, 8 · A JustPay Product 12, 11, 9 |

- **The table above holds**, re-run field by field with `fieldReach` and `fieldSeed` in node. In particular the testimonials' `stars`
  is already read by Headliner at design 1 (Midcentury's row excludes it), so section 11 widens nothing for it and takes only its cap.
- **Every widened row needs a cap row of Headliner's own at index 1.** The ones it reads today are Grunge's numbers.
- **Repeater seeds**: at design 1 Headliner still resolves the shared `videoSeed` / `videoCols`, `tiersSeed` / `tierCols`, `songSeed`,
  `quotesSeed`, `slotsSeed` and `formFieldsSeed` (`Wedding, party…`), and `Book Now` for the two header and form buttons. Midcentury's
  arms of all of them hold this frame's words, read as they are; `footerLinksSeed`, `tagLabelsSeed` and `priceUnitSeed` already agree.

**The seed gates: one lookup a category, proposed, not built** (step 6). The last pass got half way there: `MAP2_SEEDS`, `FORM2_SEEDS`,
`TESTI2_SEEDS`, `QUOTES2_SEEDS`, `FOOTER2_SEEDS`, `EYEBROWS_2` and `DEFS_BY_DESIGN` are keyed by template and read by both
`sectionVm` and `fieldSeed`, so Headliner joins each with one row. **Eight categories still name templates in both readers**: header,
bio, media, video, repertoire, gallery, pricing and calendar; so do the repeater functions and the layout flags beside them
(`media2`, `video2`, `rep2mc`, `gal2`, `cal2`, the track split, `vm.bioKinds`, `NOW_PLAYING_PAPERBACK2`, `drawnRows`, `drawnSeq`, the slot-price split).
The proposal:
1. `COPY2 = { <cat>: { Paperback: …, Midcentury: …, Headliner: … } }` in `data.js` over the `<CAT>2_<TEMPLATE>` tables that exist, and
   `copy2(cat, themeName, design)`, which returns that table at design 1 and `undefined` elsewhere. `sectionVm` takes its seeds from it, and
   `fieldSeed` gets one line, `copy2(…)?.[f.k]`, in place of its arms for that category.
2. A repeater's seed and extra columns go in the same way (`LISTS2`), beside the shared functions that already hold the arm.
3. **A layout flag that means "this category has its own layout-2 tree with these mechanics" reads `!!copy2(cat, …)`**, so a
   section turns its mechanics on by adding its row, and never before: a page-wide `OWN2 = {Paperback, Midcentury, Headliner}` would
   switch on every undrawn section at once.
4. **Each section converts its own category, first thing, and digests it to zero before it adds Headliner's row.** Not done here: the
   change touches two finished templates in eight categories, and a zero digest is cheapest to read one category at a time.
- **What does not fit it**: Paperback's and Midcentury's calendar eyebrow (`cal2KickerOf`, a function of the name: the row
  holds the function); Paperback's `badgeText`; the bio's `cta`, Paperback's alone; `mediaCueOf` and `testiRestOf`, which are positions, not
  words. The ledgers stay as they are, keyed by template.

**Faces** (call 6). `index.css` gains two styles of the family `Fraunces Headliner`: **Regular 400 upright and Light 300 italic**, three
subsets each, on the v40 files Google serves; no `<link>` was touched. **All three serif lines match SOFT 0, WONK 1 and automatic
optical size**, the same instance as layout 1's Light, within 1 px of the frames' own outlines. Sizes / line heights: the hero's Regular
18, 15, 13 at −1.5 % and 150 %, 155 %, 147 %; pricing's italic 22, 16, 15 at 132 %, 136 %, 135.5 %; the quote's italic 30, 21, 17 at 132 %, 129.5 %, 130.4 %.
- Layout 1 is safe by construction: its six serif sites all set weight 300 upright, so none resolves to a new file.
- **Glyphs in the served Latin files**, measured: Anton holds `— · › … “ ” £ ® ↓ © – &` and lacks `● ⛶ ✕ ↻ → ←`; Inter Tight holds
  `· … – + é ‘ ’` and lacks `↗ ▶ ✔ ⌕ ★ ⚡ →`. Every missing one is drawn.

**Art** (`headlinerArt.jsx`, a *Layout 2* block; pure SVG, no hook). `HeadlinerBlockArrow`, `HeadlinerEye`, `HeadlinerArrow` and
`HeadlinerPlay` are layout 1's drawings and serve as they stand. New: **`HeadlinerGlyph`** (`ne`, `star`, `arrow`, `thin`, `search`,
`reload`, `close`, `full`, `dot`, `tick`, `bolt`), each the outline of the frame's own text node in em of its type size, so it stands in a
line as the glyph does; **`HeadlinerStars`** (1.165em advance); **`HeadlinerPageArrow`** (the pager's two). Rendered beside the
frame's exports at 3×: the nine outlines match, the star run measures 99.4 × 14.85 at 18 px against the frame's 100 × 15 export, and the
pager's two were rendered by themselves; section 5 checks them in their cells. `tick` and `bolt` are ours: both render as colour emoji in the frame. Arrow colours: black
in the header, pricing and form, orange in the media, calendar, map and testimonials.
- The bio photograph's slanted left edge is 12 % of its width at the foot, at every width (64.56 of 538, 85.92 of 716, 41.04 of 342).

**Photographs** (call 5). Each slot of the 1440 frame, matched by eye, and the file that fills it:

| Slot (1440 box) | Photograph | File | File px | Wired |
|---|---|---|---|---|
| header (505 × 609) | into a mirror | **`headliner2-mirror`** | 650 × 804 | now |
| bio (538 × 664; 716 × 631 at 768) | seated with a guitar | **`headliner2-guitar`** | 688 × 628 | now |
| form card avatar (52) | on the street | `headliner-hero` | — | now |
| fan, left · centre · right | orange wall · street · singing | `headliner-bio` · `-hero` · `-viewer` | — | section 3 |
| video stage (879 × 634) | the video's still | **`headliner2-video`** | 879 × 633 | section 4 |
| video avatar (50), thumbnails (156 × 147) | avatar; street · singing · mirror · guitar | `headliner-avatar`; `-hero` · `-viewer` · `headliner2-mirror` · `-guitar` | — | section 4 |
| gallery feature (765 × 607) | singing, wide | **`headliner2-stage`** | 765 × 606 | done (6) |
| gallery tiles (267 × 263) | mirror · guitar · armchair · dressing room | `headliner2-mirror` · `-guitar` · `headliner-cover` · `headliner2-dressing` | — | done (6); the dressing room is the form's closer crop |
| form photographs (431 × 260, 318 × 260) | portrait · dressing room | **`headliner2-portrait`** · **`headliner2-dressing`** | 430 × 259 · 318 × 259 | section 10 |

- **Six files, 525,401 bytes raw**, about 0.70 MB once inlined. Only the mirror and the guitar (238,049 bytes) are imported today; the
  other four sit on disk until their sections import them.
- `SEEDS.Headliner.layouts[1]` is `{ header: mirror, bio: guitar, form: hero }`. **No `video` row**: a video at `arch=0` folds onto design 1 and
  would read it (section 4).
- **The guitar file is a composite.** No layer holds the picture whole and wide: it is the 768 frame's fill (`208:18914`), whose
  slanted corner is baked in, completed from the desktop's copy (`208:17440`) and the video's thumbnail, aligned numerically (mean
  error 2.7 and 4.6 levels) and cut by the 28 px that no copy holds.
- Should a slot look soft: larger originals stand in the file's layouts 3 and 4 (street 1328 × 804 `208:17431`, singing 2880 × 1800
  `208:16919`, portrait 641 × 721 `208:27400`). That closes open question 4.
- The map's raster is `208:12216`, 611 × 545 (section 9).

**Before pictures.** `shots.mjs` at theme 7, arch 1, from the untouched `origin/main` tree, in the session scratchpad (it goes with the
session). Each section takes its own at its step 2.

**Verification** (2026-12-18).
- **Two-server digest** (`origin/main` in a worktree on one fresh Vite server, the working tree on another; the canvas pair, then
  the `&live=1` pair, one side at a time; 1,470 renders a side): **36 files differ, the same 36 in both pairs, all Headliner's**.
  Themes 0–6, 8 and 9 are zero, Paperback's and Midcentury's `arch=1` included; Headliner's `arch=0`, `2` and `3` are zero (its footer at `2` and `3`, which the
  script does not render, was compared separately, markup and pixels, canvas and live: zero); **the
  video is unmoved at all four arches**. What moved, each at three widths: the header at `arch=1` and, folding onto it, `arch=5`; the
  bio, media, repertoire, gallery, pricing, calendar, map, form, testimonials and footer at `arch=1`.
- **Of those, only the header at desktop and the footer change geometry.** The header: the capsule's links (nine for three) beside its
  new seat and photograph. The footer: `HeadlinerFooter` → the shared placeholder, 324 → 850 px on the desktop canvas. The other nine
  keep every box (compared row by row on position and size): they change seat, and the bio and the form their photographs.
- **Layout 1's serif**: 27 pages of layout 1 and the placeholder layouts 3 and 4, old server against new, screenshots
  hashed: **0 differ**. The new Regular and Light Italic load through the app's own CSS and measure the frames' widths.
- **The cap diff**: the audit above. `limits.mjs footer --themes=7 --seeds`: 0 over.
- `npm run build` passes. `page-check.mjs Headliner 1` (card 2, the full published walk): exit 0, no error; the only warnings are headless
  WebGL's.
- **The builder, headless**: the four setup cards open with no error and no throw. Card 1 eleven sections, card 2 **twelve, at Desktop,
  Tablet and Mobile**, card 3 eleven, card 4 twelve; the footer is *Statement* on card 2 alone. The footer's picker offers two rows,
  *Guest list* and *Statement*, and switches both ways (299 ↔ 850 px).

**Seen and left** (placeholders, each replaced by its own section): the hero's Enquire pill and face-card line are amber and orange on
amber at design 1's seat; the footer prints a statement and a seal with no box in the panel.

### For the user (session 0)

Decided without asking; each can be reopened.

1. **The guitar photograph is stitched from three copies.** I told you it would come whole from the Layout 3 frame; that copy is a
   650 × 804 portrait, too narrow for the 716-wide tablet slot. I can see no seam in it at the
   tablet size, the largest it is drawn. The six files came to 525 KB, where I had said about 545.
2. **Card 2's page looks less finished than it did, in one place, until section 12**: its footer was layout 1's fitted one and is
   now the shared placeholder, because the second design exists but is not drawn. It is tall, about 850 px on the canvas, with the
   statement set very large over seven lines. Midcentury's pass did the same.
3. **The tick and the bolt are ours**, because the frame's own are colour emoji.
4. **The smallest type is 8 px** in the frame (the media's labels at 1440, the copyright at 390), and the desktop canvas draws it at
   0.82 of that. The sections follow the frame unless you want a floor.
5. **Open question 7 stands**: the layout-1 frames you linked are a later copy than the ones layout 1 was fitted from.

### Settled in section 1 — the header

Section 1, 2026-12-18, on `headliner-layout-2` (session 0 is `26dace6`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended: the
heights are minimums; the open menu is amber with black links; the block arrow goes when the copy reaches it; an emptied half of the availability line leaves the
other. Record: `notes/templates.md`, *Headliner · layout 2 · The header*; `notes/nav.md`, *Headliner · layout 2*.

**Step 1, the seed gate.** The header's per-template arms became `COPY2` / `copy2` (`data.js`), read by `sectionVm`, `fieldSeed`, `defSeed` and
`headerCta1Seed`. Proved before Headliner's row went in: 11,635 rows of field reach, caps, seeds and hints identical to the base in node, and 0 of 180 header renders
different, canvas and live, on all ten themes. **A later section joins by adding its category to `COPY2`.**

**Step 2, the fields.** `availability`, `subtitle`, `location` and `placeBody` read design 1; `avatar` and `cta2` leave it. `reach.mjs 7` agrees with every
`in` row. Caps and flags are in the notes.

**Step 3, the hero and its bar.** `HeadlinerHero2`, `HeadlinerBar2`, `HeadlinerMenuBox`, `HeadlinerPill2`; `headliner2NavFit` → `vm.hl2Nav`, `headliner2Arrow` → `vm.hl2Arrow`;
`PIN_AFTER_HL2`. Only the header bleeds, so it does not join `HL2_STAGES`; the later sections do.

**Measured.** Roots 1440 × 899.94, 768 × 1023.97, 390 × 856.31 (the frames 900 / 1024 / 856.8). Every ink edge measured (the wordmark, the availability line, the name,
the subtitle, both buttons, the strip) is within 1 px of the frame at all three widths. The photograph's crop is `50% 20%` at all three, the best fit of a scan.

**Verify.** On a server of the session's own, one probe at a time:

- *States*: an 80-character name, one 24-letter word, Cyrillic, Japanese, every field at its cap, every field emptied, no photograph, 3 and 0 links: no text past the
  root, no sideways scroll, the arrow clear of the copy in each. At full caps the hero is 758 (canvas) / 1086 / 957 tall; with every field emptied 651 / 915 / 716, the strip gone.
- `limits.mjs --check` (with the notes' flags): 0 failing; `--seeds`: 0 over. `inline-probe`: PASS, 9 slots a width, 0 dead clicks. `focus-probe --prime`: PASS, 10
  controls a width. `photo-probe` `--check`, `--blank`, `--drop`: PASS, no `PHOTO_OFF` row. `photo-aspect`: PASS. By eye, the photo box turns with the photograph, the crop editor
  opens on the face, and a small nudge stays beside it.
- `page-check.mjs Headliner 1`: no error, every link lands. The published tab at 1920, 1440, 1280, 1180, 1024, 768, 390 and 360: no sideways scroll, the strip runs to both
  edges, the pinned bar takes over within 2 px of the hero's bar leaving (6 at 360).
  With an 80-character name the 1440 bar has the Menu box: its menu, in the hero and pinned, opens with Close in Menu's seat. Tab order, Enter and Escape on the menu hold. Preview too.
- **The two-server digest** against `26dace6`, ten themes, canvas and live: of 360 header renders only Headliner's `arch=1` and `arch=5` (which folds onto it) move, 12 in all;
  of 2,580 renders of the other eleven sections none moves. Noise, cleared by a rerun each time: one empty Paperback map render (the page reloaded on an
  edit), and, in two of the runs, 16 Paperback headers whose Figtree text measured 0.1 px wider on one side.
- **The cap diff** (node, every field × template × design): only Headliner header rows moved. `npm run build` passes.

### For the user (section 1)

Decided without asking; each can be reopened.

1. **One Location feeds the page**: layout 2's header prints it twice, and its cap here is 34. The panel shows the tightest cap on the page, 17 today, which is the **map**
   placeholder's (corrected in section 2: the bio's own was 23, and is now none). *Section 9 re-measured it: layout 2's map prints its own Town and not the Location, so it caps nothing, and the panel shows the header's own 34.* Some caps allow one more line than the frame at 390 (the availability line, the Location, the first strip title).
   The subtitle's 160 and the two strip lines' 150 are Midcentury's numbers, a judgement and not a measurement.
2. **An emptied cell of the black strip is not drawn, and the other becomes `01`**, so the strip never shows a lone `02`.
3. **`Top Tracks`, not the frame's `Tracks`**, and one link a section, not the frame's five and three.
4. **`Menu` at 768 and Book now at 390 are drawn by no frame**: each takes the height of the other button at its width.
5. **A short name stays on one line** (`DJ Max`), and at 1440 it then usually reaches the arrow, which goes.
6. **The photo field still reads** *Background photo, Fills the header behind the type*, which is not what layout 2 does on Headliner, Midcentury or Paperback.
7. **Two of layout 1's hints changed wording**, because one box now serves both layouts: the Subtitle's and the Location's.
8. **The black is the frame's `#020202`**, a literal, since no scheme holds it; and three small runs are lowered by about 1 px to meet the frame's ink, measured in headless
   Chrome alone.
9. **An existing fault, not this section's, left alone**: after a resize and a jump to the top in the same frame, the pinned bar can stay up over the hero, on any
   template. The cause and the one-line fix are in `notes/nav.md`, *Headliner · layout 2*. It is shared code, so it is your call.

### Settled in section 2 — the bio

Section 2, 2026-12-19, on `headliner-layout-2` (section 1 is `659a56d`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended: the heading may
take three lines at 390; fewer rows stay at the foot at 1440; the photograph keeps its file at 768; the Location cap is left to section 9. Record: `notes/bio.md`, *Headliner layout 2*;
`notes/templates.md`, *Headliner · layout 2 · The bio*.

**Step 1, the seed gate.** The bio's arms became a `COPY2.bio` row, read by `sectionVm` and `fieldSeed`, and `eyebrowOf` at design 1 reads the same table's `eyebrow`. `COPY2` moved below
the `<CAT>2_` tables it names. Proved before Headliner's row went in: 13,380 rows of reach, caps, seeds, hints and identity caps identical in node, and 0 of 240 bio renders different,
canvas and live, ten themes.

**Step 2, the fields.** `eyebrow`, `heading` and `kinds` read design 1; `tag`, `para1`, `credit`, `cta` and the four identity keys leave it. `reach.mjs 7` agrees with every `in` row and with
`IDENTITY_READS`. Caps: heading 23, eyebrow 49, row title 27, row line 106. No ledger row was needed.

**A premise corrected**: the page's 17-character Location cap was never the bio's (23); it is the map placeholder's. The panel still shows 17, until section 9.

**Step 3, the tree.** `HeadlinerBio2`, the first entry of `HL2_STAGES`; a `FOCUS` row `42% 0%` for `headliner2Guitar`; `vm.titleWordEms` for the head, with `…` and Greek or Cyrillic letters measured.

**Measured.** Roots 1440 × 855.98, 768 × 1229.05, 390 × 917.91 (the frames 856 / 1229 / 918). Every ink edge (eyebrow, heading, numerals, titles, lines) is within 1 px of the frame at all three widths,
the photograph's box within 0.1.

**Verify.** On servers of the session's own, one probe at a time:

- *States*: every field at and past its cap, a 25-letter word, Cyrillic, Japanese, typed line breaks, each field emptied, all emptied, no photograph, 2, 1 and 0 rows, a blank row: no text past its
  column, no sideways scroll. The Cyrillic heading did both at 390 until the fit was corrected.
- `limits.mjs --check` (with the notes' flags): 0 failing; `--seeds`: 0 over. `inline-probe`: PASS, 8 slots a width, 0 dead clicks. `focus-probe --prime`: PASS, 8 controls a width. `photo-probe`
  `--blank` and `--drop`: PASS; `--check` failed once at 768 on its positive control (the header's photo, *dialog frames null*, the known load flake) and passed twice on rerun. `photo-aspect`: PASS.
- `page-check.mjs Headliner 1`: no error, no sideways scroll at 390. The published tab at 1920, 1440, 1280, 1180, 1024, 768, 390 and 360: no sideways scroll, the section's content held to 1440 past it. By eye
  on the canvas: the hover box, the crop editor opening on the drawn crop, a small nudge staying beside it, and the layout picker's *Feature card* thumbnail.
- **The two-server digest** against `659a56d`, ten themes, every category: canvas 3 of 1,470 renders differ, live 3 of 1,470, all of them Headliner's bio at `arch=1`.
- **The cap diff** (node, every field × template × design): only Headliner bio rows moved. `npm run build` passes.

### For the user (section 2)

Decided without asking; each can be reopened.

1. **A heading of short words can take a fourth line at 390** (`One DJ. Three rooms now`): the cap of 23 is measured on ordinary prose, which holds three.
2. **The numerals follow the rows**: with a row removed, the rest renumber from `01`.
3. **With the eyebrow and heading both emptied the 1440 rows still stand at the foot**, under an empty head.
4. **Card 2 has no box for the tag chips now**, as on Midcentury: neither the header nor the bio draws them. The value is kept, and a layout that draws them brings the box back. The act type's box
   is the form's alone, so its cap there goes from 20 to 40.
5. **The rules are 3 px on the canvas too**, not scaled with the type, so on the desktop canvas they read slightly heavier than the frame; the published 1440 page is exact.
6. **The smallest type is the frame's**: the rows' lines are 11 px and the eyebrow 10 px on a phone.
7. **`headliner2-guitar` carries its crop with it** (`42% 0%`). Any later section that seeds the same file should look at it there.
8. **The panel's label for the rows is still *Cards***, the field's shared name, over a hint that calls them rows.
9. **The artist's name is capped at 11 characters on card 2 today**, by the media's placeholder (the header holds 80). Section 3 re-measures it; the Location's 17 waits for the map, section 9. *(Section 3: the media holds 58.)*

### Settled in section 3 — the media

Section 3, 2026-12-19, on `headliner-layout-2` (section 2 is `b6e0c6b`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended: **track 03 rests everywhere**
(bar, middle photograph and lit row) on the sample list; **black on orange belongs to the card**, so an upload takes it and an empty card is orange with black initials; **the fan reuses three files**
(`headliner-bio`, `-hero`, `-viewer`), the left one's crop moved up; **the frame's longer titles**, at every width, in this layout only. Record: `notes/media.md`, *Headliner · layout 2*; `notes/templates.md`,
*Headliner · layout 2 · The media*.

**Step 1, the seed gate.** The media's arms in `sectionVm` and `fieldSeed` became a `COPY2.media` row, and `EYEBROWS_2` is gone: `eyebrow2Of` reads `copy2(cat)?.eyebrow` alone. Proved before Headliner's row went in:
11,635 rows of reach, caps, seeds, hints and identity caps identical in node; 0 of 882 renders different (Paperback, Headliner and Midcentury, every category, canvas and live), and 0 of 144 more with the
media's copy typed and with it emptied. **One row moved in `eyebrowOf`**, the one expected: Paperback's media at design 1 has an eyebrow now. The section below it counts one higher for it, which prints nowhere, since
no Paperback eyebrow is numbered.

**Step 2, the fields.** `eyebrow`, `countLabel`, `listLabel`, `listHeading` and `totalLabel` read design 1; `reach.mjs 7` agrees with every `in` row. Caps: eyebrow 69, heading 19, track tag 66, list label 41, list
heading 17, both counter words 18, track title 30, its line 37. **The artist's name holds 58 here, where the placeholder's 11 bound the whole page.** Ledger rows `Headliner.1.media.*`: `tracks.sub` off, the two counter words as
parts, the fan's photographs by head.

**A rule the longer titles met**: a first edit stores the list that was showing, and it goes to every layout, so each layout's cap must hold it. `tracks.title` is 26 at layouts 1, 3 and 4 (17 / 21 / 17 before). Nothing drawn there
moves until an artist types a longer title.

**Step 3, the tree.** `HeadlinerMedia2`, after the media's hooks and seam; `media` joins `HL2_STAGES`. `headliner2-mirror` and `headliner2-guitar` (with its `42% 0%`) seat tracks 1 and 5, because layout 1's covers there are
176 px with a white edge, which the multiply printed as an orange strip.

**Measured.** Roots 867.6 / 1746.7 / 1463.2 (the frames 867.55 / 1747.02 / 1463.47). The ink of 67 marks at the three widths is within 2 px of the exports; the 768 counter stands 3 px right.

**Verify.** On servers of the session's own, one probe at a time:

- *States*: every field at and past its cap, all-`W` copy, a 42-letter word, Cyrillic, each label emptied, 0, 1, 2, 3 and 8 tracks, no photographs, an upload: no text past its box, no sideways scroll.
  Four faults found and fixed on the way: the middle card's initials cut by its play square, a three-line title at 390 sitting on its rule, a long counter squeezing the list label, and the orange strip above.
- *Live*, three widths: the middle card plays and pauses, the side cards step, a row cues, each loading its own track; the canvas answers no click. In the published tab the audio really ran.
- `limits.mjs --check` (with `--upright`): 0 failing; `--seeds`: 0 over. `inline-probe`: PASS, 12 slots a width, 0 dead clicks. `photo-probe` `--check`, `--blank`, `--drop`: PASS first time, 3 slots a width. `focus-probe --prime`: PASS,
  22 controls a width. `photo-aspect`: PASS.
- `page-check.mjs Headliner 1`: no error. The published tab at 1900, 1440, 1240, 1180, 1024, 768, 390 and 360: no sideways scroll, the content held to 1440 past it. The
  layout picker's *Card fan* thumbnail draws the fan in orange too. By eye on the canvas: the hover box turned with the left card, the crop editor, an upload in orange.
- **The two-server digest** against `b6e0c6b`, ten themes, every category: canvas 3 of 1,470 renders differ, live 3 of 1,470, all of them Headliner's media at `arch=1`.
- **The cap diff** (node, every field × template × design): only Headliner's media rows moved, and no Midcentury row falls to the new numbers. `npm run build` passes.

### For the user (section 3)

Decided without asking; each can be reopened.

1. **The left and middle photographs sit about 19 % and 16 % closer than the frame's**, because the files reused are tighter crops of the same shots. The theatre sign stays cut at the top (your call).
2. **The crop editor opens centred on the left photograph**, not on the crop the page draws, so its first nudge jumps. Setting it for the file would move layout 3's bio, which draws the same picture.
3. **Tracks 1 and 5 use the header's mirror and the bio's guitar photographs.** They come to the fan only when a visitor plays 1, 2, 4 or 5.
4. **The longer titles reach layout 1's limit.** The samples there still read `Late Lights` and `Slow Burn`, by your call, but a track title may now be 26 characters at layouts 1, 3 and 4 (17 / 21 / 17 before),
   because an edited list is kept when the layout changes. On layout 1 a cued title that long takes three lines in the player card and its photograph gets shorter.
5. **The 390 page prints the longer titles** too, so `Late Lights (Original Mix)` takes two lines there, as the frame's `Manchester at 3am` does. A title near the cap of 30 can take a third.
6. **The progress fill is 33.68 % of its rail on the canvas**, the number Paperback and Midcentury share; the frame draws 34.07 %, and 20.5 % on the phone under the same `1:38 / 4:55`.
7. **A playing track's squares show two bars**, published page only. The frames draw no pause.
8. **The cards and rows take no keyboard**, as on Paperback's and Midcentury's fans.
9. **The heading breaks by a measure, not a stored line break**: `Five worth / your ear` at 1440, one line narrow. A typed heading holds 19 characters on one phone line.
10. **The counter's words are capped at 18 by hand**, layout 1's number for the same field. The row would hold about 31 beside the sample heading.
11. **The small type is the frame's**: the releases, the byline and the counter are 8 to 9 px at 1440 and 10 on a phone.

### Settled in section 4 — the video

Section 4, 2026-12-19, on `headliner-layout-2` (section 3 is `4f2b8d7`, the digest's baseline). Three calls asked with the numbers in hand, all taken as recommended: **the new tree draws on layout-1 pages too**
(`videoDesign` folds design 0 onto 1; those pages showed the shared rounded player, 869 / 1025 / 852 tall, with another performer's thumbnails, and now draw this one at 902 / 1047 / 1108); **a phone's poster is
`headliner-bio.jpg`**, the same shot in portrait; **the behaviour is Paperback's and Midcentury's**. Record: `notes/video.md`, *Headliner · layout 2*; `notes/templates.md`, *Headliner · layout 2 · The video*.

**Step 1, the seed gate.** `video2` in `sectionVm`, `video2Design` (so `videoSeed` and `videoCols`) and both `fieldSeed` lines became a `COPY2.video` row. Proved before Headliner's row went in: 11,675 rows of reach, caps,
seeds, hints, identity caps and the two video resolvers identical in node, none moved; 0 of 882 renders different (Paperback, Headliner and Midcentury, every category, canvas and live), 0 of 168 (the other seven templates' video)
and 0 of 240 with the video's copy typed and emptied, all ten templates.

**Step 2, the fields.** `avatar`, `listHeading` and `followCta` read design 1, and the rows gain `meta` and `length`; `reach.mjs 7` agrees with every `in` row. Caps: title 46, release 41, views 34, length 8, list heading 27, both
buttons 16, the byline's name 58 (the media's). The seeded title of 25 fits layout 4's 49 and its measured 39.

**Step 3, the tree.** `HeadlinerVideo2`, after the video's hooks and seam; `video` joins `HL2_STAGES`. The tick is drawn in the line's sand: its run is sand in the file, and the near black is the import's emoji font.

**Step 4, the photographs.** `headliner2-video.jpg` imported; the avatar and the four thumbnails reuse the bundle. White edges found on the avatar and the viewer, scaled past.

**Measured.** Roots 902.3 (published at 1440) / 1046.8 / 1107.9 (the frames 902 / 1046.93 / 1108.04). The ink of 34 marks at the three widths is within 2 px of the exports.

**Verify.** On servers of the session's own, one probe at a time:

- *States*: every field at its cap, all-`W` copy, Cyrillic, each label emptied, 0, 1, 2, 3, 5 and 6 videos, a list with one linked row among the samples, rows with a title alone, no poster, no avatar: no sideways scroll, nothing past the root. Three faults found and fixed:
  a light hairline round the black keylines, the initials cut by the play square, and YouTube's black bar in the six-video player.
- *Live*, three widths: with links the player and each row are buttons; where the tab cannot embed they are links to YouTube; the canvas has neither.
- *The published tab*: with no playable link the section is gone and **the media meets the repertoire, both ink**, at every width. With links: no sideways scroll at 1920, 1440, 1180, 1024, 768, 390 and 360; Enter on a row
  plays it on the stage and returns the old one to the list; Follow and View all open the channel in a new tab. Tab from above the section: 7 stops at 1440 and 768,
  5 at 390, each ringed. A layout-1 page with a video added, the same.
- `limits.mjs --seeds`: 0 over. **`--check` is not clean, and session 13 should expect three lines at design 1**: `videos.title` 46 at 768, `videos.desc` 41 at 1440, `who.title` 58 at 390. No flag clears them; each was counted by
  hand and the notes say why. The fold repeats `who.title` at layout 1, and the layout-4 placeholder's two were there before. `inline-probe`: PASS, 22 slots a width, 0 dead
  clicks (and on Midcentury's video, whose `drawnRows` gate moved to `copy2`: PASS, 22). `photo-probe` `--check`, `--blank`, `--drop`: PASS first time, 2 slots a width. `focus-probe --prime`: PASS, 29 controls a width. `photo-aspect`: PASS. `page-check.mjs Headliner 1` ran with no error.
- **The two-server digest** against `4f2b8d7`, ten themes, every category: canvas 6 of 1,470 renders differ,
  live 6 of 1,470, all of them Headliner's video at `arch=0` and `arch=1` (the fold), three widths each.
- **The cap diff** (node, every field × template × design): only Headliner's video rows moved. `npm run build` passes.

### For the user (section 4)

Decided without asking; each can be reopened.

1. **The 768 thumbnails show the whole face.** The frame enlarges the same pictures about twice there, so most faces are cut at the eyes or the mouth.
2. **On the Mobile tab, clicking the sample poster opens the landscape photo**, not the portrait one the phone shows. Applying a crop there uses that tall crop at every width, as it does for any photo.
3. **At 768 the poster is about 5 % closer than the frame's**: one file serves 1440 and 768.
4. **Long titles in the list run to two lines** (three for a row of capital `W`s), and the 768 row grows with them; the thumbnail does not.
5. **The artist's name holds 58 characters on a page with this video**, the media's number, so it adds no new limit on card 2. On a layout-1 page it is new, and looser than that page's own.
6. **Follow and View all show the browser's own blue focus ring**, faint on maroon, where the player and rows show a sand one. Midcentury's are the same.
7. **Layout 4's video title cap is still Grunge's 49** where the phone holds 39. It was so before; the longest sample title is 25. It belongs to layout 4's pass.
8. **Midcentury's 1440 player shows about 9 px of YouTube's black bar, top and bottom, with six videos.** It is in that template already and was left alone here; a one-line fix. Paperback's does not.

### Settled in section 5 — the repertoire

Section 5, 2026-12-19, on `headliner-layout-2` (section 4 is `bdd7d0b`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended, each Midcentury's answer: **`All` first and lit at rest, the lit chip
the frame's grey square** (`#474747`, orange type, 2.94:1) beside sand pills; **the search hint at the site-wide .45** (3.26:1 on the cream); **a long title wraps to a second line**; **no count printed anywhere**. Record: `notes/repertoire.md`,
*Headliner · layout 2*; `notes/templates.md`, *Headliner · layout 2 · The repertoire*.

**Two readings of the plan corrected.** The hint is not about .64 of the ink: the node itself sits at 80 %, so it is `#7A7368`, about .52 (4.21:1). And 860 at 768 is no imposed height: 904, 860 and 654 are each the content's own sum, so the rows' minimums give them.

**Step 1, the seed gate.** `sectionVm`'s two arms, both `fieldSeed` lines and `songSeed` became a `COPY2.repertoire` row; the count beside the heading is drawn by the table that holds a `countNote`, Paperback's. Proved before Headliner's row went in: 12,019 rows of reach, caps,
seeds, hints, identity caps, songs and ledgers identical in node, none moved; 0 of 882 renders different (Paperback, Headliner and Midcentury, every category, canvas and live), 0 of 168 (the other seven templates' repertoire), 0 of 240 with the copy typed and 0 of 240 with it
emptied, all ten templates; and a chip pressed on the published Paperback and Midcentury reads the same on both servers, which the digest cannot see.

**Step 2, the fields.** `REPERTOIRE2_HEADLINER`, and `SONGS_PAPERBACK2` through `songSeed`. Caps at design 1: heading 42 (was Grunge's 38), title 33 (26), artist 26 (25), 390 binding each. The longest seeds, 17 and 18, fit layouts 1, 3 and 4 as well. One ledger row, the songs' length. `reach.mjs 7`
agrees: neither `countNote` nor `mostLabel` reads.

**Step 3, the tree.** `HeadlinerRepertoire2`, in the seam's arm with Midcentury's bundle; `repertoire` joins `HL2_STAGES`. No new art: the narrow frames' short arrow is the `arrow` already in `HL_GLYPHS`.

**Measured.** Roots 741.1 on the canvas (903.9 published at 1440) / 859.9 / 653.9 (the frames 904 / 860 / 654). The heading, numbers, titles, artists, page numbers, arrows and rules are within 1 px of the exports, the `…`, the last page and the right arrow too (read on a list of 60, which fills the frame's seven cells).

**Verify.** On servers of the session's own, one probe at a time:

- *States*, three widths: 0, 1, 4, 7, 11, 12 and 60 songs, every field at its cap, all-`W` copy, real long titles, Cyrillic (a one-word heading too), the heading emptied, a title or an artist alone: no sideways scroll, nothing past the root.
- *Live*, three widths: with 60 songs the pager, its seven cells and the block's height hold through every page (a wrapped title on one of them); a chip and a search page afresh and the heading holds still; a search with no match draws one ruled row and no pager.
- *The published tab*, 1920, 1440, 1180, 1024, 768, 390 and 360, no sideways scroll and no gap above: with a playable video the repertoire stands under its maroon, without one **the media meets it, both ink**. Nine tab stops at 1440, 768 and 390 (four chips, the search, four pager
  buttons), each ringed sand; Enter and Space work.
- `limits.mjs` `--check`: 0 failing (Paperback's and Midcentury's too), `--seeds`: 0 over. `inline-probe`: PASS, 21 slots a width, 0 dead clicks (Midcentury 21 and Paperback 23, PASS). `focus-probe --prime`: PASS, 46 controls a width (Midcentury 46, Paperback 48, PASS). `photo-probe` `--check`, `--blank`, `--drop`: PASS,
  no slot to hit. `page-check.mjs Headliner 1` ran with no error. `npm run build` passes.
- **The two-server digest** against `bdd7d0b`: ten themes, every category: canvas 3 of 1,470 renders differ, live 3 of 1,470, all of them Headliner's repertoire at `arch=1`, the three widths.
- **The cap diff** (node, every field × template × design): only Headliner's layout-2 heading and songs rows moved, with its song seed and its one ledger row.

### For the user (section 5)

Decided without asking; each can be reopened.

1. **With no playable video, the media and the repertoire run together on the published page**, both ink, with only their own space between them. The frames always draw the video there. Midcentury's pair does the same, in cream.
2. **The search box's 2 px black border barely shows on the ink** (1.24:1), as in the frame: the box reads by its cream fill. Its keyboard ring is sand, so that one is plain.
3. **All chips are one size, 13, at every width.** The 768 and 390 frames set one row at 10 to 13, which is the import's shrink.
4. **The lit chip's orange type is 2.94:1 on the grey**, under the 4.5:1 reading standard. It came with the look you chose; black on orange, the pager's, would be 6.56:1.
5. **The page arrows are long at 1440 and short at 768 and 390**, as the frames draw them.
6. **The sample list has two pages, so its pager is four cells from the left**, not the frame's seven across. The cells keep the frame's size and fill the row from five pages up.
7. **A song title may run to 33 characters here and 17 at layout 1**, so a long one typed here is shortened there.
8. **At 390 the widest copy takes more than two lines**: a 33-character title all in wide capitals, or in Cyrillic, runs to three or four, and the row grows. Ordinary English titles of that length take two.

### Settled in section 6 — the gallery

Section 6, 2026-12-20, on `headliner-layout-2` (section 5 is `1d165d6`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended: **Midcentury's behaviour as it stands** (`View list` opens every photo full screen on the
published page; the phone draws the one photo; `View list` / `Gallery` by width until typed; **the orange play square only while the YouTube link is set**, though all three frames draw it); **a picked tile wears the large photograph's
black border inside** (10.2:1 on the amber, where layout 1's orange ring is 1.6:1); **a longer heading may take a second line at 768**; **the sample holds seven photos**, the last two the street and the form's close portrait.
Record: `notes/gallery.md`, *Headliner · layout 2*; `notes/templates.md`, *Headliner · layout 2 · The gallery*; `notes/photography.md`, its last paragraph.

**Where the frame differs from Midcentury's.** The large photograph alone has a black border, 4 px at 1440 and 3 at 768 and 390; the play mark is an orange square (84 / 72 / 59) with a black triangle, not a disc; `MTV` is maroon over a black heading; the tag is
orange with black type. 390 is the same composition: one photograph, the heading and `Gallery ✕` under it. **One reading of the plan corrected**: the photograph's 765 × 607 is inside its border; the box is 773 × 615.

**Step 1, the seed gate.** `sectionVm`'s two heading lines and `gal2`, and `fieldSeed`'s four lines, became a `COPY2.gallery` row; `gal2` now resolves above the heading. Proved before Headliner's row went in: 12,020 rows of reach, caps, seeds, hints, identity caps
and ledgers identical in node, none moved; 0 of 882 renders different (Paperback, Headliner and Midcentury, every category, canvas and live), 0 of 168 (the other seven templates' gallery), 0 of 240 with the copy typed and 0 of 240 with it emptied and no
photos, all ten templates. `View list` pressed on the live (`&live=1`) Paperback and Midcentury at the three widths opens the same dialog on both servers: the same photo, count, buttons and colours.

**Step 2, the fields.** `GALLERY2_HEADLINER`. Caps at design 1: small heading 45, heading 22 (was Grunge's 26; counted by hand: at 23 one of the probe's samples takes a third line at 768), tag 36, label 17, each bound at 768 but the tag, at 390. `IDENTITY_CHARS.gallery.title` is `null` there, since no name is printed. `PHOTO_HEAD` ledgers
photos six and seven. `reach.mjs` agrees: `railLabel` reads at no Headliner layout, and `kicker`, `featureTag`, `viewLabel` and `youtube` at layout 2.

**Step 3, the photographs.** `headliner2-stage` and `-dressing`, and `-portrait` with them, are imported (178,542 bytes raw; the portrait and the dressing room are section 10's own pair). Scanned for white edges first: the three are clean; **`headliner-cover` has a white top
row and right column**, so it is drawn at 1.02 (the outer rows scanned in the tile and the large seat, 1440 and 768: no white left). The guitar takes a crop of its own in the 1440 tile (`18% 0%`, fitted against the frame's fill). **The dressing room is not the frame's crop**: the file is the form's, about 1.2 times closer, with the hair cut.

**Step 4, the tree.** `HeadlinerGallery2`, in the seam's arm with Midcentury's bundle; `gallery` joins `HL2_STAGES`. No new art.

**Measured.** Roots 661.3 on the canvas (807.0 published at 1440) / 570.0 / 438.0 (the frames 807 / 570 / 438). The tag, square, triangle, `MTV`, heading, label, `✕`, tiles and border are within 1 px of the exports at all three widths, but for the 1440 triangle's left edge (2 px). The canvas draws the border at a plain 4 px, so at 0.82 the tag stands 1 px further in than the frame's.

**Verify.** On servers of the session's own, one probe at a time:

- *States*, three widths, canvas and live: 0, 1, 4 and 12 photos, the first slot emptied, every field past its cap, Cyrillic, one 33-letter word, each field emptied and all of them: nothing past the root, no heading under the label.
- *The published tab*, 1920 to 360 (ten widths): no sideways scroll, no gap under the repertoire or over the pricing. **Keyboard**: 5 stops at 1440 and 768 and 1 at 390 (one more with a link), each ringed, black on the amber and sand on the photograph;
  Enter and Space pick a tile and give it back. **The viewer**: opens on the picked photo, counts `n / 7`, ← and → wrap, Escape, the X and a click outside close it, the page does not move and the focus returns to the label.
- *The video*: with a link the square plays it in the photograph's place and a tile stops it; with no web origin, or a channel address, the square opens YouTube in a new tab; without a link no square is drawn.
- `limits.mjs` `--check --extra-lines=heading`: 0 failing (Paperback's and Midcentury's too), `--seeds`: 0 over. `inline-probe`: PASS, 4 slots a width, 0 dead clicks. `photo-probe` `--check`, `--blank`, `--drop`: PASS, 5 slots a width, 2 off.
  `photo-aspect`: PASS at 1440, 768 and 390. `focus-probe --prime`: PASS, 5 controls a width. Midcentury's and Paperback's inline, photo and focus probes, and Headliner layout 1's inline, PASS as well.
- `page-check.mjs Headliner 1`: no errors. `npm run build` passes.
- **The two-server digest** against `1d165d6`: ten themes, every category: canvas 4 of 1,470 renders differed, live 3 of 1,470. Three of each are Headliner's gallery at `arch=1`, the three widths. The fourth
  was Midcentury's layout-1 header at 1440, where the *old* server drew the name in the fallback face (136 px wide for League Spartan's 117.7): run three more times, both servers agree.
- **The cap diff** (node, every field × template × design): only Headliner's gallery rows moved: layout 2's fields, caps and seeds, three hints, the name's cap and the one ledger row.

### For the user (section 6)

Decided without asking; each can be reopened.

1. **The dressing-room tile is a closer crop than the frame's**, with the top of the hair cut, because the file made for the form is the only one. It shows most at 768, where the frame has the seated figure with the papers and ours the head and shoulders. The frame's tile could be exported as a small file of its own (about 280 × 340).
2. **In the full-screen viewer the armchair photo shows a thin white line** at its top and right. It is in layout 1's file; the tile and the large photo are drawn past it.
3. **An empty tile cannot be pressed.** In Midcentury and Paperback it can, and puts the initials in the large photo's place; a one-line fix in each, left alone here.
4. **The viewer's look has no frame**: black, orange square buttons with black marks, a sand count.
5. **An empty photo is a maroon square with sand initials**, the ground the frame has under its tiles.
6. **A heading may run to 22 characters here and 16 at layout 1**, so a long one typed here is shortened there. At 768 one in all wide capitals takes three lines, and one in Cyrillic three or four.
7. **A label near its cap at 768 wraps onto a second line**, leaving the heading less room.

### Settled in section 7 — the pricing

Section 7, 2026-12-20, on `headliner-layout-2` (section 6 is `84647be`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended: **Midcentury's picker, the shown name a solid black square** and the others
outlined pills; **at 768 the block grows with the name row and the arrow keeps its seat under the card** (Midcentury gave the spare room to the row); **the tag on the Featured package alone, and the number follows the shown package**; **the heading
may take a second line at 1440, and longer copy never reaches the arrow**. Record: `notes/pricing.md`, *Headliner · layout 2*; `notes/templates.md`, *Headliner · layout 2 · The pricing*.

**Where the frame differs from Midcentury's.** One black card turned a degree, with sand type and a number; an orange tag hung over its corner; round outlined highlights; a block arrow at 1440 **and 768**; the quote in Fraunces Light Italic; square `→` features; a solid orange button.

**Readings corrected.** (1) Figma's signs are CSS's reversed: the card is `rotate(-1deg)`, and the tag's −3 is `rotate(3deg)` inside it, +2 on the page. (2) **860 and 898 are imposed**: the content sums to 808.7 and 845.8; 803 is the content's own sum. The 51 at
768 is the arrow's seat. (3) Five text nodes of the desktop block carry leaked Device modes; the sizes are the nodes'. (4) The frame's bolt is the system emoji and exports empty, in a pill 8 px wider than its words need.

**Step 1, the seed gate.** `price2`, the two heading lines, `fieldSeed`'s two lines, `tiersSeed`, `tierCols` and the row gate in `limits.mjs` became one `COPY2.pricing` row. Proved before Headliner's row went in: of 18,575 audit rows none moved, two joined
(`eyebrowOf` now names Paperback's and Midcentury's layout-2 label, nothing reads it there, as in section 3); 0 of 882 renders different (Paperback, Headliner and Midcentury, every category, canvas and live), 0 of 168 (the other seven templates' pricing), 0 of 240
with the copy typed and 0 of 240 with it emptied, all ten templates. The name pills, pressed on the live Paperback and Midcentury at three widths, give the same card on both servers, again on the final tree.

**Step 2, the fields.** `PRICING2_HEADLINER`. Caps at design 1 in `notes/pricing.md`; measured, but for the numeral (6), the blurb (160), the quote (260) and the three highlights, which are kept rows, and the eight features, which are the rows the frames' column heights hold. `reach.mjs` agrees with the rows.

**Step 3, the tree.** `HeadlinerPricing2`; `pricing` joins `HL2_STAGES`. No new art. `HeadlinerPill2` gains an optional `ring`.

**Measured.** Roots 658.1 on the canvas (803.0 published at 1440) / 901.4 / 898.0; with one package 860.0 at 768. The copy, stars, card rows, rule, features, tag and arrow are within 1 px of the exports at all three widths (the eyebrow's arrow at 1440, 2). The highlights are the exception: ours are 95 and 111
wide for the frame's 93.5 and 117.3, with their words at the frame's distance from the left and equal padding.

**Verify.** On servers of the session's own, one probe at a time:

- *States*, three widths, canvas and live: 0, 1, 2, 3 and 6 packages, every field at or past its cap, Cyrillic, one 33-letter word, every field emptied: no element past the root's edges, with each package shown in turn. One fault found and fixed: a price range's second line was indented at 390.
- *The published tab*, 1920, 1440, 1180, 768 and 390: no sideways scroll, no gap under the gallery. **Keyboard**: four stops (three names, the button), black rings on the orange, sand on the card; Enter, Space and a click change the card; the button goes to the form.
- *The editor's inline box* on the turned card, by eye on the price and the tag and by its matrix on the name, the blurb and a feature: turned with the card, and with the tag.
- `limits.mjs --check --upright --extra-lines=heading`: 0 failing (without the flag the heading alone, its allowed second line at 1440); `--seeds`: 0 over, all categories. `inline-probe`: PASS, 21 slots a width, 0 dead clicks, 21 off. `photo-probe`: PASS (no photograph).
  `focus-probe --prime`: PASS, 44 controls a width. Midcentury's and Paperback's caps, inline and focus probes, and Headliner layout 1's inline and focus, PASS as well.
- `page-check.mjs Headliner 1`: no errors. A production build passes.
- **The two-server digest** against `84647be`: ten themes, every category: 3 of 1,470 renders differ on the canvas and 3 of 1,470 live, each Headliner's pricing at `arch=1`, the three widths.
- **The cap diff**: only Headliner's pricing rows moved: layout 2's fields, caps, seeds and ledger, three hints, and the package list its layout-2 page hands the calendar and the form.

### For the user (section 7)

Decided without asking; each can be reopened.

1. **A price holds 10 characters here**, one line at 390, so a range such as `£1,200 – £2,400` is shortened. Layout 1 holds 6. Paperback's layout 2 allows 17, over two lines, and this card would hold that too.
2. **Two of the three sample packages read £1,200**: The Wedding Set takes the frame's price, and The Festival Set already had it.
3. **The House Party and The Festival Set have no length line**, only the Wedding Set, as the frame writes one. The card's top right is empty for them.
4. **The card keeps the frame's height with few features**, so there is empty black under the list, as in the frame. Eight features fit; the list is cut there.
5. **The highlight pills are equally padded**; the frame's second is 6 px wider on the right, where its bolt failed to import. The bolt is drawn flat and black.
6. **With no packages the card is a thin black strip** saying `No packages yet.`, on the published page too, as in the other templates.
7. **A heading may run to 38 characters here and 24 at layout 1**, so a long one typed here is shortened there.
8. **On a whole page the calendar and the form now list the Wedding Set at £1,200**, since they read the same packages.

### Settled in section 8 — the calendar

Section 8, 2026-12-20, on `headliner-layout-2` (section 7 is `3f1e856`, the digest's baseline). Three calls asked with the numbers in hand, all taken as recommended: **Midcentury's behaviour as it stands** (a click picks, the orange follows, a
second click unpicks, the arrow opens the form, the tabs are links, fewer dates make a shorter block); **at 390 a tapped row gains a small arrow to the form** (Midcentury and Paperback leave a picked date leading nowhere on a phone); **a long heading
may take a third line**. Record: `notes/calendar.md`, *Headliner · layout 2*; `notes/templates.md`, *Headliner · layout 2 · The calendar*.

**Where the frame differs from Midcentury's.** Squares, not discs; an orange block arrow at 1440 alone, not a half-disc at 1440 and 768; a solid sand rule, not one at 50 %; a black foot rule on the picked row, so all four rows are one height; the 768 labels hug the
right edge, with no 167 cell; the 1440 column stands 116.1 in.

**Readings corrected.** (1) The heading's frame is 756 / 604.89 wide and its text node 507.86 / 462.39: fitted to the frame, the seed breaks in the wrong place. (2) The tabs read 13 and 12 and the amounts 28 and 29 on the nodes, with one box height each: one size each here, 12.6
and 28.8. (3) The 768 and 390 heights are the content's own sums (837.2, 700.04); nothing is imposed.

**Step 1, the seed gate.** `cal2`, the two heading lines, `fieldSeed`'s four lines, `slotsSeed`, the inline editor's price gate and `PRICE_SEATS` in `limits.mjs` became one `COPY2.calendar` row; the line over the heading stays a function (`cal2KickerOf`), called where the row exists.
Proved before Headliner's row went in: of 15,192 audit rows none moved; 0 of 882 renders different (Paperback, Headliner and Midcentury, every category, canvas and live), 0 of 168 (the other seven templates' calendar), 0 of 240 with the copy typed and 0 of 240 with it emptied,
all ten templates. The live Paperback and Midcentury, every row, tab and arrow pressed at three widths: 66 states, 0 different.

**Step 2, the fields.** `CAL2_HEADLINER`; `eyebrow`, `tabDates`, `tabPackages` and `tabEnquire` widened to design 1, `prompt` dropped. Caps in `notes/calendar.md`. `reach.mjs` agrees with the rows.

**Step 3, the tree.** `HeadlinerCalendar2`; `calendar` joins `HL2_STAGES` and the `titleWordEms` list. No new art.

**Measured.** Roots 738.0 on the canvas (900.5 published at 1440) / 836.8 / 699.9. Text, rules, squares and the arrow are within 3 px of the exports at 1440 and 768 (the 1440 labels and the first tab's right edge, 6: the import's advances), and within 1 px at 390.

**Verify.** On servers of the session's own, one probe at a time:

- *States*, three widths, canvas and live: 0, 1, 4 and 9 dates, booked and past, a row with no date, kind or price, Cyrillic, one unbroken word, every field emptied, a one-line heading: no element past the root's edges, no two texts over each other, at 390 with a row tapped too. Run again at the final caps.
- *The published tab*, 1920, 1440, 1181, 1180, 768 and 390: flush under the pricing and over the map, no sideways scroll; a pick, the arrow to the form and a second click at each.
- **Keyboard**: 11 stops at 1440 and 768, 5 at 390 and 6 after a pick; sand rings on the ink, black on the orange row; Enter and Space pick and unpick.
- `limits.mjs --check --extra-lines=heading`: 0 failing; `--seeds`: 0 over, all categories. `inline-probe`: PASS, 19 slots a width, 0 dead clicks, 1 off. `focus-probe --prime`: PASS, 21 controls a width. `photo-probe`: PASS (no photograph). Midcentury's and
  Paperback's caps, inline and focus probes, and Headliner layout 1's inline and focus, PASS as well; the 66 pressed states again, 0 different, on the final tree.
- `page-check.mjs Headliner 1`: no errors. A production build passes.
- **The two-server digest** against `3f1e856`: ten themes, every category: 3 of 1,470 renders differ on the canvas and 3 of 1,470 live, each Headliner's calendar at `arch=1`, the three widths; the same three of 120 with
  the calendar's copy typed and emptied, canvas and live.
- **The cap diff**: only Headliner's calendar rows moved: layout 2's fields, caps, seeds and ledger, and two hints.

### For the user (section 8)

Decided without asking; each can be reopened.

1. **The phone arrow is our design**, 35 px, the frame's square a size down. Paperback and Midcentury still have none; the same key would give it to them.
2. **On a phone a long slot name wraps when its price is long too**, and once the row is tapped the price wraps as well. The row keeps its height.
3. **A price holds 18 characters here** (`From £1,200` is 11), the phone's one line; Midcentury and Paperback allow 21.
4. **The heading holds 50 characters here and 14 at layout 1**, so a long one typed here is shortened there.
5. **A one-line heading keeps the room of two at 1440**, so the block arrow stays over the labels; with the heading and both labels emptied the arrow goes too.
6. **The section's 1440 column is narrower than its neighbours'** (116 px in, where they stand at 49), as the frame draws it.
7. **A Russian heading at the full 50 characters takes five lines**, not three: Anton has no Cyrillic, so it falls to a wider face. The block grows; nothing collides.
8. **When the first date is booked or past, no row is orange** until a visitor picks one, as in Midcentury.

### Settled in section 9 — the map

Section 9, 2026-12-20, on `headliner-layout-2` (section 8 is `eda2461`, the digest's baseline). Three calls asked with the numbers in hand, all taken as recommended: **Midcentury's behaviour as it stands** (the card rests on *Private wedding*, a row or a pin features its gig,
the drawn map and its `+` / `–`, `Venue link` drawn without a link but leading nowhere (closed by JP-302: the canvas alone), `↗` after a venue only with one, the 768 radius a circle and not the frame's oval, the computed `5 pins` and `120 mi`); **the route is black on the orange disc** (orange is 1.17:1 there, black 5.61:1);
**a long venue takes a second line**. Record: `notes/map.md`, *Headliner · layout 2*; `notes/templates.md`, *Headliner · layout 2 · The map*.

**Where the frame differs from Midcentury's.** A black travel card with three solid tiles in orange, amber and sand, where Midcentury's is navy; a sand map card with a black border; a black map in an orange border, its disc solid orange where Midcentury's is a tint; no date tiles, the date set large
beside the venue; 2 px black rules; the status plain, with no tag round it.

**Readings corrected.** (1) **860 at 768 is not imposed** (open question 2): 72.37 + 715.26 + 72.37 is the content's own sum. The spare room is in the rows, 101.51 tall for about 38 of type (81.9 for about 45 at 1440), which is where the second venue line goes. (2) **The raster holds only the ground, the street
grid, two roads and the orange border** (open question 5). (3) The frame's `Confirmed` overhangs the card's inner edge by 4 to 6 px at 1440 and 768, and its `In transit` the column by 1.6 at 768: kept inside here. (4) The nested *Tablet* mode at 1440 is a leak; sizes were read off the nodes.

**Step 1, the seed gate.** `MAP2_SEEDS` and `map2Seed`, `mapHeadingSeed`, `mapCueOf`, `fieldSeed`'s line, the kicker, list label, tag, foot and pill seeds became one `COPY2.map` row. `mapStatEms` stays a small table of its own, since it is a face's widths.
Proved before Headliner's row went in: 0 of 15,193 audit rows moved; 0 of 720 map renders different (ten templates, canvas and live, as seeded, typed and emptied). The live Paperback and Midcentury, rows, zoom and links pressed: 300 states, 0 different.

**Step 2, the fields.** `MAP2_HEADLINER`; `listLabel`, `chipLabel` and `status` widened to design 1, `terms`, `homeCaption` and `venueCaption` dropped there. Caps in `notes/map.md`. Typed into one at a time, every field moves the render exactly where the panel shows it.

**Step 3, the tree.** `HeadlinerMap2`; `map` joins `HL2_STAGES` and the `titleWordEms` list. The art is drawn in the tree; no new file.

**Measured.** Roots 737.5 on the canvas (900 published at 1440) / 860.1 / 1291.3. Ink within 1 px of the exports at 1440 and 390, and within 4 at 768 (`Expand view` 4 right, the heading, `Get directions` and the updated label 2).

**Verify.** On servers of the session's own, one probe at a time:

- *States*, three widths, canvas and live: 0, 1, 2, 4 and 12 gigs, links, sold out, long venues, Cyrillic, every box at its cap in capitals, every field emptied, no fee, only a fee, gigs with nothing but a venue, no Town (the sample town stands, never the Location): no element past the root's edges. Run again at the final caps.
- *Live*: every row and all five pins feature their gig, zoom runs 0.64 to 1.95, the links and their targets read without being followed, and the height holds on every page of twelve gigs.
- **Keyboard**: 8 stops on the seed, 16 with twelve gigs, each ringed; Enter and Space feature a gig and keep the focus in the list. **One fault found and fixed**: the ring round a venue ran across the town under it.
- *The published tab*, 1920, 1440, 1181, 1180, 768 and 390: flush under the calendar and over the form, no sideways scroll, no errors; a row, the zoom and the directions link at each.
- `limits.mjs --check`: 0 failing; `--seeds`: 0 over. `reach.mjs` agrees with the rows. `inline-probe`: PASS, 38 slots a width, 0 dead clicks, 3 off. `focus-probe --prime`: PASS, 53 controls a width. `photo-probe`: PASS (no photograph).
- **The two-server digest** against `eda2461`: ten themes, every category: 3 of 1,470 renders differ on the canvas and 3 of 1,470 live, each Headliner's map at `arch=1`, the three widths; the same three of 120 with
  the map's copy typed and emptied, canvas and live.
- The 300 pressed states of the live Paperback and Midcentury again, 0 different, on the final tree; their layout-2 map's caps, inline and focus probes, and Midcentury's and Headliner's layout-1 map caps, PASS. `page-check.mjs Headliner 1`: no errors. A production build passes.
- **The cap diff**: only Headliner's map rows moved: layout 2's fields, caps, seeds and ledger, five hints, and the map's Location cap.

### For the user (section 9)

Decided without asking; each can be reopened.

1. **The kicker, tag, pills and place labels share their lines**, so each pair has a cap that lets both be full: 21 and 12, 12 and 16, 24 and 24 characters.
2. **On a phone a long venue grows its row** by about 18 px; the other two widths hold their height.
3. **A Russian or Greek venue is wider than a Latin one**, since Anton has neither alphabet: at 768 a 14-letter town on both sides of the travel card breaks inside the word, and the buttons may take two rows. Nothing overlaps; the block grows.
4. **`In transit` stands on every gig**, a sold-out or past one too, as in Midcentury. It is one box in the panel.
5. **The pins are mouse-only**; by keyboard the list does the same thing.
6. **The panel's hint for *Map label* changed** on Headliner's other layouts too, because one box serves both. So did four hints whose boxes only layout 2 shows.
7. **The pager is our design**, the repertoire's: the frame draws five gigs and no pager.
8. **Featuring a gig with a two-line name makes the drawn map shorter by one title line**, so the page under it does not move.
9. **A longer month sets its date smaller** (`SEPT 30`), where the frame has room for three letters at its size.
10. **`Confirmed` ends inside the card**; the frame lets it hang 4 to 6 px over the card's inner edge at 1440 and 768.
11. **The header's Location box now takes 34 characters on this page**, up from 17, since the map no longer prints it. The calendar, bio and map do not shorten it at layout 2.

### Settled in section 10 — the form

Section 10, 2026-12-21, on `headliner-layout-2` (section 9 is `b6d6d3a`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended: **Midcentury's answers as
they stand**, adjusted for this frame (price, unit and bookings the form's own fields; `--ph: 0.66`, the frame's `#5A5348` on cream as a share of the ink, 6.8:1; the two photographs Headliner's own
`headliner2-portrait` and `headliner2-dressing`, the frame's crops, no position, the avatar the seeded street; the card not sticky; the act type the page's, not the frame's `Live band`);
**a refused box turns maroon, 3 px** (its 2 px border and a 1 px inset; the reason maroon under it: 10.65:1 on cream, 9.35:1 on sand, where orange is 2.49:1); **at 1440 the band grows rather than let the card
reach the block arrow** (the card's top stays 24 under the arrow's foot); **the 768 seat is kept** as a minimum. Record: `notes/form.md`, *Headliner · layout 2*; `notes/templates.md`, *Headliner · layout 2 · The form*.

**Where the frame differs from Midcentury's.** An orange band, where Midcentury's is navy; a sand card with a 2 px black border; labels over **boxed** cream inputs (2 px black), where Midcentury's
boxes are a bare underline; a **square** avatar in a black frame, not a disc; a black block arrow at the top right and the two photographs at 1440 alone, with no dot grid; the promises behind drawn
`→` in a row at 1440 and stacked narrow; black type on the orange submit.

**Readings.** (1) All three nodes stand under the Layout 2 masters (`208:11468`, `208:18858`, `208:23840`); the band is `#F85E34` at all three, Scheme 5. (2) The one nested mode at 1440 (`208:12284`,
the price) is a leak; sizes were read off the nodes. (3) **860 at 768 is imposed** (open question 2, above). (4) The import lays the card's 2 px border out inside its padding, and the narrow cards
are 1.4 and 0.6 shorter than their contents, so the last inset is squeezed (`foot`: 23.51 and 21 under 24.88 and 21.6). (5) The frame's `from / event` is padded from the left in a fixed column, 2.6 px
left of right-aligned at 768; it is right-aligned here, as Midcentury's.

**Step 1, the seed gate.** `FORM2_SEEDS` became one `COPY2.form` row a template (`FORM2_PAPERBACK`, which also carries its `ringText`, and `FORM2_MIDCENTURY`), moved above `COPY2`. The seeded heading,
`form2` / `vm.formCta` / `vm.formEyebrow`, `vm.formRingWords` (now the row's `ringText`, so no name is tested), `formFieldsSeed`, `formBtnSeed` and `fieldSeed`'s line read it; the price fit became
`FORM2_PRICE_EMS`, a table by face. Proved before Headliner's row went in: 18,189 audit rows, only `copy2` and `eyebrowOf` joining for Paperback's and Midcentury's form at design 1 (neither tree draws
`secEyebrow`); **0 of 441** renders of themes 6, 7 and 9 in every category different, canvas and live; 0 of 84 of the other seven templates' forms, canvas and live; 0 of 120 with the form's copy typed and
0 of 120 emptied, canvas and live, ten templates. The live Paperback and Midcentury forms pressed on both servers (typing, an empty and a bad submit, the date mask, a filled submit, the sent state and
back): 42 states, identical.

**Step 2, the fields.** `FORM2_HEADLINER`; `eyebrow` and `photo2` widened to design 1 (`photo2`'s hint and `photo`'s now Headliner's), `note` dropped there, no `ringText`. `fields` has a Headliner hint
(the label over the box and the hint in it). Caps in `notes/form.md`; `FLOOR_AT` `form.price` gains Headliner; `FOCUS_RING.Headliner.form[1]` is `#020202`. `SEEDS.Headliner.layouts[1].formPhotos`.

**Step 3, the tree.** `HeadlinerForm2` / `HL2_FORM`; `form` joins `HL2_STAGES` and the `titleWordEms` list. No new art or file.

**Measured.** Roots 699.8 on the canvas (854 at 1440) / 859.9 / 671.3. Sixteen text boxes a width against the frame's nodes, after two fixes (the 1440 labels' line heights, 14 at 12 and not
1.2, and the narrow cards' `foot`): within 0.6 px at 1440, within 1.0 at 390, and at 768 within 0.9 but for `from / event`, 2.3 px right (right-aligned, below) and `42 bookings`, 1.3 px left
(the frame's stars set 0.1 em wider there).

**Verify.** On servers of the session's own, one probe at a time:

- *States*, three widths, canvas and live: every field one past its cap at once, in Latin and in Cyrillic (Anton has none; the fallback face sets it): no element past the root's edges; the only cut
  is the Cyrillic hint at 390, an ellipsis inside its box. Run at the final caps.
- *Live*: the date mask, an empty and a bad submit (the maroon box and its line), a filled submit (the mailto with the three answers), the sent panel, and back. At 1440 and 768 the page holds its height
  through all of them; at 390 a refusal adds 18.5. The sent panel holds the height everywhere.
- **Keyboard**: three boxes and the submit, each ringed black; Enter on a filled submit hands the focus to `Write another`, and that back to the first box. With no enquiry address the submit is an
  inert span: no ring class, no pointer, no tab stop.
- *The published tab* (`page-check.mjs Headliner 1`): a straight seam under the amber map at 1440 and 390, the refusal and the mailto, no console errors, no overflow at 390. At 1180, 1440 and 1920
  the form keeps the frame's 854 and its geometry (the 1920 page adds 240 each side). **One fault found and fixed**: copied from Midcentury, the root padded the surplus the wrapper already pads,
  so at 1920 the form laid out narrower and 568 tall. The harness has no surplus, so no digest could show it.
- `limits.mjs --check`: 0 failing, no `--extra-lines` flag; `--seeds`: 0 over, every category. `reach.mjs` agrees with the rows. `inline-probe`: PASS, 15 slots a width, 0 dead clicks, 0 off (the name and
  act type are the header's copy). `focus-probe --prime`: PASS, 20 controls a width. `photo-probe`: PASS, 3 slots at 1440 and 1 at 768, with `--blank` and `--drop`. `photo-aspect`: PASS at the three widths.
- **The two-server digest** against `b6d6d3a`: ten themes, every category: 3 of 1,470 renders differ on the canvas and 3 of 1,470 live, each Headliner's form at `arch=1`, the three widths. After the
  surplus fix the form's three renders differ from that run only in the root's background, the band's own orange the wrapper already painted.
- The 42 pressed states of the live Paperback and Midcentury again on the final tree: identical to the baseline. Their layout-2 form on the final tree: `limits --check` 0 failing (Paperback
  `--upright`, Midcentury `--extra-lines=heading`); `inline-probe` PASS, 15 slots a width each; `focus-probe --prime` PASS, 21 and 20 controls.
- *Sparse and emptied*, three widths, canvas and live: every line emptied (the submit reads `Book now`), no field, one field, and no photographs (initials on maroon). **One fault found and
  fixed**: with no copy above the card the 768 and 390 heads stood empty, and the stack's 39.2 / 33.6 gap with them; narrow, an empty head is no longer drawn.
- *The arrow*: six fields push the card's top to 203, 24 under the arrow's foot at 179, and the band grows to 1,062 (1,084 refused), the copy column still on the row's foot.
- **The cap diff**: only Headliner's form rows moved: layout 2's fields, caps, seeds, the hints of `photo`, `photo2`, `eyebrow` and `fields`, the identity caps, and the ring colour; plus the two
  `copy2` / `eyebrow` joins of step 1.

### For the user (section 10)

Decided without asking; each can be reopened.

1. **The price holds 11 characters and its unit 26**, Midcentury's numbers, though alone they measure 14 and 33: the name and the act type share their rows and keep their room.
2. **The name holds 23 characters on the card and the act type 28**, measured beside a full price and unit. Past 23 the card's name ends in `…`; the page's name is unchanged.
3. **The act type's panel box takes 28 characters on a Headliner layout-2 page**, down from 40, since the form is the only section there that prints it.
4. **On a phone a refusal grows the page by 18.5 px**: the card's seat there is the card itself. At 768 and 1440 the seat absorbs it.
5. **A Russian or Greek hint is cut with `…` at 390** on the canvas, and by the box when live, where a Latin one at the cap fits. Anton has neither alphabet.
6. **The panel's hint for *Fields* changed on Headliner's other layouts too**, because one box serves them all; so did the hints of *Stage photo* and *Line over the heading*, which only layout 2 shows.
7. **`from / event` is right-aligned**; the frame starts it 2.6 px further left at 768.
8. **The sent panel is our design**, Midcentury's: no frame draws one.
9. **Midcentury's panel hint for *Fields* describes the wrong layout at its layout 2** (it says the label sits inside the box): found here, not changed.
10. **With no enquiry address, Midcentury's inert submit still carries the ring class**; it takes no tab stop, so nothing shows. Found here, not changed.

### Settled in section 11 — the testimonials

Section 11, 2026-12-21, on `headliner-layout-2` (section 10 committed first as `7a55fd8`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended: **Midcentury's rail
and card, redressed** (the tiles share the card's height, a cream tile adding its foot; the current tile black round a sand square, the others cream round a black one, no colour by position; the 390
row with the larger share for the current tile; the canvas resting on `S&T`; pressable tiles in a *Reviews* group while live; the card holding the frame's quote height and growing); **the stars
drawn** (`stars` reads at layout 2, each `★` an svg cell one advance wide, Paperback's run; emptied, no run, and the `“` keeps its row); **no seat for the date**, ledgered; **the quote shrinks to its
widest word** (min of the frame's size and the measure over the word's ems, a measured factor over Fraunces' table). Record: `notes/testimonials.md`, *Headliner · layout 2*; `notes/templates.md`,
*Headliner · layout 2 · The testimonials*.

**Where the frame differs from Midcentury's.** Amber, where Midcentury's is cream; a **black** card with sand type and a big Anton `“` where Midcentury's is navy with a `when` line and a clay
quarter; **stars**, which Midcentury's frame does not draw; the quote in Fraunces Light Italic; square tiles of initials in a 2 px outline, cream with a thick black foot and the current one black,
where Midcentury's colour their badges by position; no disc behind the row; the eyebrow after an orange block arrow; a black square `Book now ↗`.

**Readings.** (1) All three nodes stand under the Layout 2 masters (`208:11468`, `208:18858`, `208:23840`); the band is `#F8A351` at all three, Scheme 4. (2) **No node carries an explicit variable
mode**: no Device leak at 1440. (3) **833 at 768 is the content's own sum** (77 + 159 + 18.9 + 442.63 + 18.9 + 39.59 + 77 = 833.02); nothing is imposed but the quote's minimum height (294.64), which
the other two widths impose as well (239.22, 336.47). (4) The quote mark's text box (45 × 67 at 1440) overflows its clip frame (44.06 × 46); the frame shows its top. (5) The 768 eyebrow's text box
(19) overflows its row (18.59), and the 390 heading's wrapper stands 0.87 taller than its text (141.97 for the eyebrow, gap and heading), so the sub stands 9.27 under it, not 8.4.

**Step 1, the seed gate.** `TESTI2_SEEDS` and `QUOTES2_SEEDS` became one `COPY2.testimonials` row a template (`TESTI2_PAPERBACK`, `TESTI2_MIDCENTURY`, each carrying its reviews as `reviews`), moved
above `COPY2`. `vm.title`, `testi2` / `vm.testiCta` / `vm.testiEyebrow`, `quotesSeed`, `testiRestOf`, `drawnRows` and `fieldSeed`'s line read it; `markEms` became `TESTI2_MARK_EMS`, a table by
face. `vm.testiRingWords` names no template and stayed. Proved before Headliner's row went in: 18,309 audit rows, only `copy2` and `eyebrowOf` joining for Paperback's and Midcentury's testimonials at
design 1 (neither tree draws `secEyebrow`); **0 of 441** renders of themes 6, 7 and 9 in every category different, canvas and live; 0 of 84 of the other seven templates' testimonials, canvas and live;
0 of 120 with the section's copy typed and 0 of 120 emptied, canvas and live, ten templates. The live Paperback and Midcentury rails pressed on both servers (each tile clicked, then Enter, Tab,
Space and Shift+Tab, at three widths): 78 states, identical.

**Step 2, the fields.** `TESTI2_HEADLINER` in `COPY2.testimonials`; `eyebrow` widened to Headliner's design 1, with its own hint; Headliner hints for `stars` and `quotes`; `TESTI2_MARK_EMS.Headliner`
(Anton at +2 %); `testimonials` joins the `titleWordEms` list; the quote's `wordEms` (0.85 of `frauncesEms`, measured over 29 words, the Light Italic 0.61 to 0.91 of the table). Ledgers:
`INLINE_OFF` `Headliner.1.testimonials.stars` and `.quotes.when`, `INLINE_HEAD` `.quotes.quote` / `.who` / `.role`. Caps in `notes/testimonials.md`.

**Step 3, the tree.** `HeadlinerTestimonials2` / `HL2_TESTIMONIALS`; `testimonials` joins `HL2_STAGES`. No new art or file: `HeadlinerBlockArrow`, `HeadlinerPill2` and a drawn star.

**Measured.** Roots 719.3 on the canvas (877.8 at 1440) / 832.8 / 902.1. Every text box against the frame's nodes (twelve to fourteen a width): within 0.5 px at all three widths, after four fixes: **the quote mark
sat 44 frame px low** (its clip box's width had gone into the type triple's seat), the stars were drawn 2 px short (the glyph's ink is 0.857 em, read off the export), the 768 eyebrow row took its
text's 19 (the row's 18.59 now sets it) and the 390 sub stood 0.9 high. The ink of each against the 1× export: within 1 px but for the names and roles at 1440 (their glyphs 1 to 2 px higher in
boxes that agree) and two regions a neighbouring line's ink reaches.

**Verify.** On servers of the session's own, one probe at a time:

- *States*, three widths, canvas and live: every field one past its cap at once, in Latin and in Cyrillic: no element past the root's edges, nothing clipped, no quote shrunk. One review, eight,
  none, every line emptied, and a sparse page (no eyebrow, sub or stars; a review with no name). Run at the final caps.
- *Live*: each tile clicked, then Enter, Tab, Space and Shift+Tab, at three widths: the card follows, `aria-pressed` with it, the height never moves, and the focus ring is `#020202` on every tile and
  on `Book now`.
- *The published tab* at 1180, 1440 and 1920: directly under the form (its foot is the section's top), the card at the frame's 251 (491 at 1920, 240 of surplus), nothing past the section's edges,
  no sideways scroll; the root pads nothing.
- `limits.mjs --check`: 0 failing, no `--extra-lines` flag; `--seeds`: 0 over. `reach.mjs` agrees with the rows (`eyebrow` and `cta` layout 2, `stars` layouts 2 and 3). `inline-probe`: PASS, 7 slots
  a width, 10 off, 0 dead clicks. `focus-probe --prime`: PASS, 17 controls a width. `photo-probe`: PASS, no slot. `photo-aspect`: PASS at the three widths.
- **The two-server digest** against `7a55fd8`: ten themes, every category: **3 of 1,470 renders differ on the canvas**, Headliner's testimonials at `arch=1`, the three widths. The live pass
  first showed 93 of 1,470, 90 of them Paperback's and Headliner's other sections moving 0.1 px (font-load noise on a long run); rerun on both servers for themes 6 and 7, **3 of 294** differ, the
  same three. With the copy typed and emptied, ten templates: 3 of 120 each way, canvas and live, the same section. The other seven templates' testimonials: 0 of 84, canvas and live.
- The 78 pressed states of the live Paperback and Midcentury rails again on the final tree: identical to the baseline.
- **The cap diff**: only Headliner's testimonials rows moved: layout 2's caps, seeds and `copy2` row, the hints of `eyebrow`, `stars` and `quotes` at every design, and the five ledger rows; plus the
  two `copy2` / `eyebrow` joins of step 1.

### For the user (section 11)

Decided without asking; each can be reopened.

1. **Eight reviews make the card taller at 1440 and 768** (952 on the desktop canvas): each tile keeps the frame's height, so the rail sets the row. At 390 the tiles wrap to a second row.
2. **A review with no name marks its tile with its number**, Midcentury's rule.
3. **The quote's fit is 0.85 of Fraunces' table**: no seeded or ordinary word shrinks it; a word wider than the card does, and the few glyphs wider than that factor (`QQQQ…`) break inside the word.
4. **Russian and Greek set in the fallback faces**: neither Anton nor the served Fraunces Light Italic holds them.
5. **Stars with typed words beside them** set the words in Inter Tight after the drawn stars, right-aligned in the corner; the run's cap (49) is the 390 corner's one line.
6. **The heading's seed is the frame's words without a typed break**; the fit wraps it as the frame does. A break the artist types is kept.
7. **The panel's hints changed on Headliner's other layouts too**: *Reviews* (now says layout 2 has no seat for the date) at every layout, *Star rating* at layouts 2 and 3; *Line over the heading* shows at layout 2 alone.
8. **The quote's optical size is pinned to the frame's** (30 / 21 / 17), so the desktop canvas sets it as the frame does; layout 1's quote already did.

### Settled in section 12 — the footer

Section 12, 2026-12-21, on `headliner-layout-2` (section 11 committed first as `e9d3ca9`, the digest's baseline). Four calls asked with the numbers in hand, all taken as recommended: **the eye is
art**, always drawn, with no field and no `showBadge` row at layout 2; **the heights stay minimums** (the main block holds 339.59 / 621.64 / 565.28, the frame's); **one small-print size a width,
12 / 11 / 9** (the credit's); and **Midcentury's other answers** (the statement fitted to its widest word, the frame's seed without a typed break and a typed break kept; the eight links in two
columns read down, `Shows` for `Shows/coverage`; the 1440 rule between the columns only while the right one holds something, a narrow rule over the links; the right column at the block's
top; the name's 60 % rule giving way to a long name down to 24; the orange `Book now ↗`, always drawn, dropped when emptied; the credit `A JustPay Product`; a sand ring, Space follows
nothing; plain 2 px rules at all three widths). Record: `notes/footer.md`, *Headliner · layout 2 · Statement*; `notes/templates.md`, *Headliner · layout 2 · The footer*.

**Where the frame differs from Midcentury's.** Anton everywhere where Midcentury's sets League Spartan and Space Mono; **2 px** rules where Midcentury's are 1 px; **the sand eye** (art, the
media's drawing with round joins and caps) where Midcentury's has a clay disc; an **orange** button with black type where Midcentury's is rust with white; the right column at the block's top,
as Midcentury's.

**Readings.** (1) All three nodes stand under the Layout 2 masters (`208:11468`, `208:18858`, `208:23840`); the band is `#1E1E1E` at all three, Scheme 7. (2) No node carries an explicit
variable mode. (3) **The heights are imposed**: 503 = 56 + 339.59 + 20 + 32 + 55.41, 781.04 = 56 + 621.64 + 18 + 29.4 + 56 and 699.65 = 49.31 + 565.28 + 13.03 + 22.72 + 49.31, where the
main block's content is 204 / 446.31 / 374.3: its height is a minimum at all three widths, so the narrow frames stand 175 and 191 empty under the button. (4) The 390 statement's node
states a line height of 100.7 % but the frame lays its three lines out on a 132 box (the links stand at 107.25 + 132 + 15.67 + 1.76 + 15.67 = 272.35): the box is the line height, 1.0,
section 10's rule; the 390 name's 101.3 % sits in an 18 box that sets nothing. (5) The narrow frames set the copyright a size under the credit
(10 / 8 against 11 / 9) in line boxes of the same height. (6) The 768 links' first column is 65.52 wide, where the served Anton sets `Top Tracks` at 63.86.

**Step 1, the seed gate.** `FOOTER2_SEEDS` became `COPY2.footer` (`FOOTER2_PAPERBACK`, `FOOTER2_MIDCENTURY`, moved above `COPY2`): `foot2` is `copy2('footer', …)`; Paperback's row carries
`ringText` (the seal's words, `BADGE_PAPERBACK`), which gates its own reader, and Midcentury's `linkRows` (a function: the rows are built below the table), which `footerLinksSeed` reads
first; `pbFoot2` and Midcentury's design-1 fit became `FOOT2_EMS`, one ems function a template, giving the same numbers; `fieldSeed`'s footer line went, its `copy2` line covering it.
`footerCtaSeed` and the `limits.mjs` rows name no design-1 arm and stayed. Proved before Headliner's row went in: 29,602 audit rows, only `copy2` joining for Paperback's and Midcentury's
footer at design 1; **0 of 441** renders of themes 6, 7 and 9 in every category different, canvas and live; 0 of 63 of the other seven templates' footers, canvas and live; 0 of 90 with the
footer's copy typed (links with a web address and a plain row among them) and 0 of 90 emptied, canvas and live, ten templates. The live Paperback and Midcentury *Statement* footers pressed
on both servers (the links and the Book pill listed, Tab through each, Space and Enter on each, three widths): 228 lines, identical.

**Step 2, the fields.** `FOOTER2_HEADLINER` in `COPY2.footer` (`statement`, `cta`; the links are layout 1's eight); `statement` reads Headliner `[0, 1]`; the `cta` hint names both footers;
`FOOT2_EMS.Headliner` (`hl2WordEms` times `HL2_FOOT_FIT` 1.03); the guest-list block's `vm.footerWordEms` gated to `!foot2`; `FLOOR_AT['footer.statement']` gains Headliner `[1]`. No
ledger row: the inline probe found none to write.

**Step 3, the tree.** `HeadlinerFooter2` / `HL2_FOOTER` at `Footer`'s head; `footer` joins `HL2_STAGES` (the root pads nothing). `HeadlinerEye` takes `round` (default off, so the media's eye
is unchanged); `HeadlinerPill2` orange with `HL2_INK` type and its ring.

**Measured.** Roots 412.5 on the canvas (503.35 at 1440: each rule 2 px is 2.44 frame px there) / 780.97 / 699.81. Every box against its node: within 0.5 px at 1440 and 768, but the 768
links' second column (1.7 left, reading (6)); at 390 the column under the rule 0.24 lower (the plain 2 px rule against the import's 1.761). **The ink against the 1× exports**, region by region:
1440 to the pixel (name, eye, statement, rules, links, small print); 768 within 1 px but that column (2 px left) and the credit's end (the column's edge, 717, where the export's runs to 719);
390 within 1 px after one seat, **the name 1.5 lower** (its ink stood 2 px high). Fixed on the way: the 390 name's and the 768 credit's line heights (1.013, 1.178: a box over a rounded size had stood in
for the node's), and the 390 button's arrow seat (2.78, read off the nodes' centres, where the 768 value scaled had been written). The 390 statement keeps 1.0 (reading (4)).

**Verify.** On servers of the session's own, one probe at a time:

- *States*, three widths, canvas and live: every field past its cap at once, in Latin and in Cyrillic (the clamp's `…`; Cyrillic sets in the fallback face and wraps more, the 390 root
  710.4); everything emptied; no links; no button; neither (the 1440 rule hides, the narrow one goes); no name (the eye alone on the row, `© 2026`); one link; a typed break: no element
  past the root's edges, nothing clipped, the height the frame's minimum but for the Cyrillic. **The fit**: a 41-letter `M` run, a `W` run and two Russian words of 24 letters hold one
  line at all three widths; a run of Ж, Ш and Щ alone breaks inside itself.
- *Live*: Tab from the testimonials' button: About … Reviews down the two columns, then `Book now`, each ringed in sand (`--hvRing`); Space on a link does not follow it; Enter does, and
  the page settles with the section 71 px down, the pinned bar's `scroll-padding-top` (70.95: the bio, the map, the form). On the harness: a web-address row is `https://` in a new tab with
  `rel="noopener noreferrer"`, a `mailto:` keeps its address, a refused address (`javascript:`) and a plain row print with no `href` and take no Tab stop, a row whose section is missing
  drops; the canvas draws every row with no `href` and no Tab stop. The button's black label against the exports: within 1 px at all three widths, the arrow's top too.
- *The published tab* (`page-check.mjs Headliner 1` and a walk of its own): every footer link and `Book now` scroll to their sections; directly under the testimonials at 1180, 1440,
  1920, 768 and 390 (heights 412.5 / 503.4 / 503.1 / 781 / 699.8); at 1920 the wrapper pads 197 (240 after the zoom) and the stage is the frame's 1440, **the root pads nothing**; no
  sideways scroll. Cards 1, 3 and 4 publish the *Guest list* footer (its email box, no statement). The editor's one console error (a `margin` / `marginTop` mix on a rerender) is the
  baseline's too. *Session 13 traced it: it was true of this section's baseline, `e9d3ca9`, which already held section 11's tree; the error is the testimonials' sub line (section 11), logged on a resize between 390 and 768, and is fixed there.*
- `limits.mjs footer --themes=7 --designs=1 --check`: 0 failing, no `--extra-lines` flag; `--seeds`: 0 over (and without `--themes`). `reach.mjs 7` (`ONLY=footer.`) agrees with the rows:
  `statement`, `cta` and `copyright` at both layouts, the guest list, heads, Social and `showBadge` at layout 1. `inline-probe --cat footer`: PASS, 11 slots a width, 0 dead clicks (the name and
  the credit unhit, as Midcentury's). `focus-probe --prime --cat footer`: PASS, 19 controls a width. `photo-probe` (layout 2, whole): PASS. `photo-aspect`: PASS at the three widths.
- **The two-server digest** against `e9d3ca9`, ten themes, every category: **3 of 1,470 renders differ on the canvas**, Headliner's footer at `arch=1`, the three widths. The live pass
  first showed 93 of 1,470, 90 of them Paperback's and Headliner's other sections moving 0.1 px (font-load noise on a long run, as section 11's); rerun on both servers for themes 6 and 7,
  **3 of 294** differ, the same three. With the footer's copy typed and emptied, ten templates: 3 of 90 each way, canvas and live, the same section (the typed live pass first showed 8 of
  Paperback's footers 0.1 px off as well; rerun alone, 0 of 9). The 228 pressed lines of the live Paperback and Midcentury *Statement* footers again on the final tree: identical to the baseline.
- **On the final tree** (after the 390 name's seat and the statement's line height): `--check` 0 failing, `--seeds` 0 over, the states clean, the 390 boxes and ink as above; the footer digest
  again, ten templates: 3 of 90 differ, canvas and live (a canvas pass showed Paperback's nine 0.1 px off too; rerun alone, 0 of 9); Headliner's media, whose eye shares `HeadlinerEye`: 0 of
  12, canvas and live.
- **The cap diff** (29,602 audit rows): 14 keys move, all Headliner's footer (design 1's `statement`, link label, `cta`, `copyright` caps and seeds and its `copy2` row, the `cta` hint at every
  design, `IDENTITY_CHARS.footer.title`), plus step 1's two `copy2` joins.

### For the user (section 12)

Decided without asking; each can be reopened.

1. **One stored Statement for both of Headliner's footers**: the key is the same, so a tagline typed on the *Guest list* footer shows on *Statement*, clamped at 44 (each design's seed is its own).
2. **The 390 name is seated 1.5 px lower** than its box, where its ink stood against the export's.
3. **The small print's line heights are the credit's** (1.2 / 1.178 / 1.174), with the size you chose.
4. **The statement's fit is 1.03 of Anton's table**; a word of only Ж, Ш and Щ breaks inside itself, as the other layout-2 heads' do.
5. **Russian sets in the fallback face** (Anton holds none) and wraps more: at the caps the 390 footer grows to 710.
6. **The button's hint changed on Headliner's *Guest list* footer too**: it now says the *Statement* footer always shows the button.
7. **The 768 links' second column stands 1.7 px left of the frame's**: each column is its widest label as the served Anton sets it.
8. **The name's cap is 42**, two lines at 390 (Midcentury's is 33).
9. **The guest-list keys are still built at layout 2** (inert, as Midcentury's): nothing reads them there.

### Settled in session 13 — the proofs

*(2026-12-21, on `headliner-layout-2` off section 12's `8b14f81`, the digest's baseline; `origin/main` fetched first, still `5b4b7ff`, an ancestor. The whole page on
setup card 2 at theme 7, no `--cat`, one probe at a time on a Vite server of the session's own (port 5198, `BASE=`, restarted once before the digest), every output written to
a file. The scratch scripts (`reachcmp.mjs`, `fallback.mjs`, `capcmp.mjs`, `margin.mjs`, `margin2.mjs`, `tilt.mjs`, `carry.mjs`) lived in the job's temporary folder
and are not committed. **One fault was found and fixed** (below), so a digest, a build and the testimonials' probes were run again; nothing else changed. The whole-page
probes above the fault (`reach`, `limits`, `inline`, `focus`, `photo`, `photo-aspect`, `page-check`) ran on `8b14f81`'s tree, before the fix; the zero digest after it carries them over.)*

- **`reach.mjs 7`** (11,760 renders; the `who.*` probes are among them). Compared in node with every `in` row and `IDENTITY_READS`, the probe's layouts folded through
  `designOf`: **every row agrees, in both directions, but rows of four known kinds**: the probes that printed (132 for theme 7) and the 98 probe and section pairs that moved nothing, each against its row. `header.badgeMode=static` moves no layout (Headliner's numeral has no ring to stop; `badgeOptsFor` offers Visible / Hidden),
  where the row names layouts 1 and 5; **`header.cardLine` prints at placeholder card 3 with no Headliner row** (Midcentury's case, the layout-3 pass's); seven column probes against a
  whole-field row (`map.gigs.soldOut`, `.year`, `pricing.tiers.length`, `repertoire.songs.length`, `video.videos.desc` / `.length` / `.meta` at layouts the column does not reach);
  and the `tiers` probe, which has no field. Partial counts on rows that agree: the calendar's `availLabel`, `dateLabel`, `tabEnquire` and `tabPackages` 4/6 at layout 2 (1440 and
  768) and `slotCta` 2/6, `email` 3/6 at layout 4; `gallery.youtube` 3/6 at layout 1; `header.cta2` 2/6 at layout 3, `header.subtitle` 2/6 at layouts 1 and 5; `video.channel` 3/6
  and `video.followCta` 4/6 at layouts 1 and 2. The identity probes: the act type reaches the bio at layouts 3 and 4 and the form at 1 and 2, the town the bio at 3 and the
  calendar at 4, the tags and their switch the bio at 3 and 4: nothing else on a card-2 page. **Rows with no probe**: of the eleven rows naming Headliner that printed nothing,
  nine are empty rows (agreement); `bio.para2` has no committed probe; `form.photo2` (and `photo`) is shown by the photo probe below, drawn at 1440 and not at 768.
- **`limits.mjs <cat> --themes=7 --designs=1`**, all twelve categories, each with its section's flags (header `--upright --extra-lines=availability,location,faceTitle,heroCta`; bio
  `heading:2,kinds.sub`; media and pricing `--upright`; repertoire `heading,songs.title`; gallery and calendar `heading`; map `gigs.venue,travelTime,fee`; video, form,
  testimonials and footer none). **The measurement (180 rows) changes no cap.** 58 rows equal their cap and 67 are unseen at this layout (the seals, the identity rows the sections
  do not print, the derived and live-only copy); `calendar.slotCta` (26) is set and unseen (the arrow's screen-reader name), and `calendar.who.title` reads `8 (unseen)` with no cap
  (the section prints no name), as Midcentury's. **Four caps stand above the measure, each as its section recorded**: `pricing.heading` 38 against 28 (the second line at 1440, the
  `--check` flag) and section 4's three (`videos.title` 46 against 31, `videos.desc` 41 against 5, the byline's name 58 against 34). The other 50 are caps set below the measure,
  which cannot overflow: the judgement and shared rows (`header.title` 80, `subtitle` 160, `faceBody` / `placeBody` 150, `cta1` 16, `heroCta` 53; `pricing.tiers.blurb` 160, `quote`
  260, `feats#` 8, `perks#` 3, the numeral 6; the quote 190; `form.promises#` 9), the caps a shared line sets (the form's price, unit, name and act type; the map's kicker, chip,
  labels, pills, status, stats and gig columns; the calendar's labels, tabs, kind and price; the media's counter words), and the rows the sections bounded by hand.
- **`--check`**, the same flags with `pricing --extra-lines=heading`: **0 capped fields fail in eleven categories; the video reports three**, exactly section 4's (`videos.desc` 41 at
  1440, `videos.title` 46 at 768, `who.title` 58 at 390), and the measurement reads them as `notes/video.md` accounts for them: the title stops at 31 at 768 (`box`, Anton's letter
  box past its line), the description at 5 at 1440 (`overlap`, the title's letter box over the release line) and the name at 34 at 390 (the byline's first wrap). **`--seeds`**: 0 over, with `--themes=7 --designs=1` and over every template.
- **`specAt`'s fallback for Headliner** (Grunge's row, then Pop's), counted in node over every spec (255 in all, 191 keyed by template): **6 specs still land on a fallback row**,
  **Grunge's** 5 (`header.cardLine`, `media.cta`, and the identity rows `bio.seal`, `footer.seal`, `pricing.seal`) and **Pop's** 1 (`form.seal`), and 7 more name neither and
  resolve to nothing (`repertoire.countNote`, `.mostLabel`, `gallery.openCaption`, `footer.regionLabel`, `footer.region`'s two, `calendar.seal`). **CLAUDE.md's eighteen is out of
  date**; on `origin/main` the same count gives 44 (the layout-2 rows this pass wrote took the rest). **Neither fitted layout draws any of the six**: the two field rows are
  read by no Headliner design (`fieldShown` hides them), every `who.seal` is unseen at design 1 above, and layout 1's QA sweep recorded every seal row as one its layout 1
  does not read. A later spec on a field Headliner draws needs its own row.
- **`inline-probe --theme Headliner --layout 2 --width 1440,768 --check`**: **PASS**. At each width **187 slots hit**, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED /
  UNLEDGERED, 0 not drawn, **0 dead click**, 0 accepted, **4 paged** (the repertoire's eleventh and twelfth songs, title and artist), **81 off**. 187 is the sum of the twelve
  sections' own counts (header 9, bio 8, media 12, video 22, repertoire 21, gallery 4, pricing 21, calendar 19, map 38, form 15, testimonials 7, footer 11), so no two sections
  collide; the per-section click counts the probe prints are higher where a slot is drawn twice (the header's name and Location, the media's cued title, pricing's shown name, the map's `In transit` on every row).
  The `off` rows are the sections' ledgers: the header's kicker and tags, the media's track lines, the stage's description, the songs' lengths and tags, the three hidden packages'
  price, blurb and features and every package's tags, the calendar's `slotCta`, the featured gig's date and time, the stars and the hidden reviews and every `when`. Unhit nodes
  (counts only): 78 at 1440 and 70 at 768: the media 19, the repertoire 17, the header 12 and 4, the calendar 9, the testimonials 5, the video 4, the bio and the map 3, pricing, the
  form and the footer 2.
- **`focus-probe --theme Headliner --layout 2 --width 1440,768 --prime --check`**: **PASS**, **294 controls a width**, every one `ok`, 0 shared-line, none unprimed: header 10, bio 8,
  media 22, video 29, repertoire 46, gallery 5, pricing 44, calendar 21, map 53, form 20, testimonials 17, footer 19, each its section's own count.
- **`photo-probe --width 1440,768`** `--check`, `--check --blank` and `--check --drop`, each its own run: all **PASS** first time. **15 slots and 20 clicks at 1440, 13 and 18 at
  768** (the form's `photo` and `photo2` are 1440's alone: *not drawn* at 768), 0 WRONG / NOT-RESTORED / MISSING / dead spot / blocked / copy; `--blank` appends 5 (the gallery's five
  drawn tiles). No `PHOTO_OFF` row; **4 slots through `PHOTO_HEAD`** (the fan's tracks 1 and 5, the gallery's photos six and seven). Pictures that open from part of their box: the
  fan's middle card (128 of 144 points: the play square), the video's stage (130: the play square and the transport), the gallery's large photograph (143 and 142). The probe names what covers the rest only by tag (`span`, `svg`, `path`); it was not looked at further.
- **`photo-aspect --theme Headliner --layout 2 --width 1440,768,390 --check`**: **PASS**, 23 slots framed by the canvas's own box, the form's two photographs *not drawn* at 768 and 390.
- **The turned cards** (the real editor at a 1600 window, Desktop and Tablet tabs). *The hover box* on the header photograph (−2°) and the fan's two outer cards (∓7°): its bounding
  rectangle is the picture's to 0 px at both widths and its matrix the card's own (`0.999391, ∓0.0349` and `0.992546, ∓0.121869`); the upright middle card's box carries none. *The
  inline editor* on the plan card (−1°): the price, the name, the blurb and a feature open a box carrying the card's matrix (`0.999848, −0.017452`), and the tag a box carrying
  the composed +2° (`0.999392, 0.0349`: its +3° inside the card's −1°). Pictured at both widths and opened by eye (the header photograph at 1440 and 768, the left fan card at 768, the price at 1440 and 768, the name at 1440, the tag at 1440 and 768): each
  box lies on its card's edges (the header's inside the black frame, the left fan card's hidden part under the middle card, the tag's round its words). The first pictures were
  beyond-viewport clips and showed the canvas re-laid (no box, the wrong section); they were retaken as viewport clips, the numbers unchanged.
- **`page-check.mjs Headliner 1,0,2,3`**: card 2 walked whole: the bar's nine links, its Book now and the hero's pill land; pricing's, the calendar's and the testimonials' anchors land; the
  media plays; the form's refusal (the maroon ring) and the mailto; the footer's eight links and its Book now; the burger's ten at 390; 0 overflow at 390. Cards 1, 3 and 4 publish eleven sections each
  (card 4's video dropped, no playable link) with no error; their only warnings are headless WebGL's. **Card 2 logged one editor console error**, React's *Removing a style
  property during rerender (marginTop) when a conflicting property is set (margin)*: the fault below.
- **The fault, fixed.** The testimonials' sub line (`HeadlinerTestimonials2`, section 11) spread `marginTop` over `margin: 0` at 390 alone, so a resize from 390 to 768 (the published tab, Preview,
  or the canvas's device switch) removed `marginTop` while `margin` stood unchanged, and React cleared the line's top margin without setting the shorthand again. It drew no
  differently, because the page's reset holds a `<p>` at 0 (computed `0px` after the switch), but it was an error in the console. It was found by replaying the walk's resizes with
  `console.error` hooked, then comparing every element's inline style before and after each resize. **The line now always names `marginTop`** (`u(H.subTop)` at 390 under a heading,
  `0` otherwise), so its keys do not change between widths. **Re-proved**: the replay (published 1440 → 1180 → 1024 → 768 → 390 → 360 → 768 → 1440 → 1920 with scrolls, then the
  canvas Tablet / Mobile / Desktop twice over) logs 0 errors; `page-check.mjs Headliner 1` 0 errors, the whole walk as before; **the two-server digest** against `8b14f81` (a worktree
  on a second server), ten themes, every category, one side at a time: **0 of 1,470 renders differ on the canvas and 0 of 1,470 live**, no empty render; the testimonials'
  `inline-probe` (7 slots a width), `focus-probe --prime` (17) and `limits --check` (0 failing) again; `npm run build` passes. No `data.js` line moved, so no cap, seed, reach or
  ledger can have moved.
- **Carried from section 12, in the published tab** (the real editor, card 2, `st` patched through the fiber tree, Publish, Open, trusted clicks). *A footer of six rows*, a web
  address (`example.test/zz`), a `mailto:`, a `javascript:` address, `About` (the bio), a plain row and one aimed at the dropped video: at 1440, 768 and 390 the web row is
  `https://example.test/zz` with `target="_blank"` and `rel="noopener noreferrer"`, the `mailto:` keeps its address with no target, the refused and the plain rows print with no
  `href`, the video's row is dropped; Tab from the testimonials' button goes Site → Mail → About → Book now. Pressed: the web row opens one new tab at its address, the `mailto:`
  and the refused and plain rows leave the page where it is (pressed before `About`, scrollY unmoved; the mailto's click not prevented by the page), and `About` settles at
  829, the bio's top (899.97) less the pinned bar's `scroll-padding-top` (70.95). On the canvas every row draws with no `href`. *On the harness* (`preview.html?cat=footer&arch=1&theme=7`, the same six rows through `&cj=`): live at three widths the
  same `href`s, target and rel, the video's row dropped, and Tab stops at Site, Mail, About and Book now alone; on the canvas all six draw as `<a>` with no `href` and no stop.
  *A page with the bio and pricing removed*: the Statement footer prints the six links that still have a target, three a column, at the frame's heights (503.4 / 781.0 / 699.8); the
  desktop bar and the 390 menu drop the same two; no sideways scroll at any width. *The Guest list footer on cards 1, 3 and 4* against `origin/main` (`5b4b7ff`, a worktree on a
  second server, the same script): **its markup identical and every box equal** at 1440, 768 and 390 on all three cards (395.25 / 491.91 / 654.81 tall), email box and no statement. On the harness the Guest list footer (`arch=0`) with `&page=1` is byte-identical to the one with no page, at all three widths.
- **Not observed**: touch; a screen reader; the canvas at widths other than 1088 / 768 / 390; the turned cards' hover box at 390 (the editor draws no photo handlers on a phone) and
  the inline box at 390 (none on a phone); the panel's focus box on a turned card (`focus-probe` passes it and does not read its geometry); Preview (the published tab and the
  harness stood in for it); the 768 menu on the removed-sections page (its 390 menu was read); the `mailto:` row handing over to a mail client (headless has none); a footer address that is a section removed after publishing; the
  inline probe's unhit nodes by name; the margin fault's like in Paperback's and Midcentury's trees (their sweeps' page-checks logged none; not looked for here).

### For the user (session 13)

1. **One fault was fixed without asking**: the console error in the editor on card 2 (the testimonials' sub line, a resize between 390 and 768). Nothing on the page moved; the
   change is one line in `HeadlinerTestimonials2`, committed with the session as `9151eee`.
2. **Section 12's note that the error was the baseline's** was true of that baseline, which already held section 11's tree: section 11 brought it in. Section 12's record now says so.
3. **The video's `--check` keeps section 4's three recorded failures**: `videos.desc` 41 at 1440, `videos.title` 46 at 768 and the byline's name 58 at 390, each a hand-measured cap.
4. **`header.cardLine` prints on placeholder card 3 with no panel box** under Headliner, as under Midcentury; it wants a cap measured on a fitted card, so it is the layout-3 pass's.
5. **CLAUDE.md says eighteen specs reach Headliner's fallback**: six do now (none drawn by layouts 1 or 2), and seven more name no row at all. The sweep corrects the line.

### The sweep — the record (2026-12-21)

*(On `headliner-layout-2` at session 13's `9151eee`; `origin/main` fetched first, still `5b4b7ff` and the merge-base. Steps 1 to 3 on a
Vite server of the sweep's own (port 5221); the positive control for the resize replay on a second Vite server (port 5222) over a
worktree at section 12's `8b14f81`, before session 13's fix; step 5's digest on a static server (port 8981) over a scratch folder
holding the builds. Each server was stopped by its task id and both worktrees were removed. **No check failed and no code changed**
but one comment (over `specAt`, `data.js`), so there was no audit and no two-server digest. The walks are scratch scripts in the job's
temporary folder (`walk.mjs`, `spot.mjs`, `spot2.mjs`, `replay.mjs`, `pinfirst.mjs`, `wide.mjs`, `bd.mjs`, `fb.mjs`), not committed; every output
went to a file.)*

**1. The whole-page published check, setup card 2.** Publish → Open, a fresh tab per width, at 1440, 768, 390 and 1920, by real clicks
and key presses. **No console error and no warning at any width.** (The walk blocked YouTube's hosts, and its listener logged those
refused requests; nothing else.)
- **The page** (`page-check.mjs Headliner 1`, then `walk.mjs`): 0 errors, 0 warnings, the tab's title `Kai Mercer`, 11 sections (the
  seeded video has no YouTube link, so the published page drops it, JP-162). Heights at 1440 900 · 856 · 867 · 904 · 807 · 803 · 901 ·
  900 · 854 · 878 · 503; at 768 1024 · 1229 · 1747 · 860 · 570 · 901 · 837 · 860 · 860 · 833 · 781; at 390 856 · 918 · 1463 · 654 · 438
  · 898 · 700 · 1291 · 671 · 902 · 700. No sideways overflow at any of the four widths.
- **The video dropped and playing.** Dropped, the media (ink `rgb(30, 30, 30)`) meets the repertoire (the same ink) with a straight
  seam. With YouTube links patched into the video's five rows before publishing, the page has 12 sections, the video on maroon
  between them (902 / 1047 / 1108 tall), and every other height is unchanged. Its stage and every row mount
  `youtube-nocookie.com/embed/<id>?autoplay=1&rel=0`: the walk pressed the stage and the rows after it by index, which skipped
  *Manchester at 3am* once the stage became an iframe and the list shifted (Midcentury's sweep's warning), so a spot pressed that row by
  name, by Space, at all three widths (`…abcdefghij1`). No video was seen to play.
- **Every nav link.** At 1440 and 1920 the hero's bar draws nine links, Book now and *Enquire about a date*; each lands its section
  within 0.5 px of the pinned bar's foot (largest miss 0.42 at 1440, 0.48 at 1920). At 768 and 390 the bar is the name, `Menu` and
  Book now: `Menu` opens ten (Book now and nine links) in flow above the hero, `Close` in its seat; each link lands within 0.47 px and
  closes the menu.
- **The in-page links** land the same way: pricing's *Enquire about this set*, the calendar's three tabs and four *Start Enquiry*
  arrows, the testimonials' Book now, the footer's eight links and Book now: 18 landings at 1440, 768 and 1920, 12 at 390, where the
  calendar draws its *Available dates* tab alone and no row arrows (section 8).
- **The pinned bar.** At the top it is `inert` and hidden; scrolled, it shows, and `scroll-padding-top` is its height (70.95 / 62.58 /
  52.33; 70.94 at 1920, where it spans the window). At 1440 and 1920 its nine links and Book now land; at 768 and 390 its `Menu`
  (`aria-expanded`, `aria-controls="encore-pin-menu"`, reading `Close`) opens nine links under the bar, each lands and closes it, and
  its Book now lands the form. **JP-252 holds**: tabbing through its controls (ten at 1440, two narrow) from `scrollY` 3000 never
  moved the page.
- **1920**: no sideways overflow; every root is 1920 wide at x 0 and paints its own ground edge to edge, and every section's stage is
  the 1440 column (x 240, 1439 wide); the header and pricing pictures were looked at.
- **Every control of every section**, by the walk at all four widths and a spot (`spot2.mjs`) at 1440, 768 and 390:
  - the media's five list rows and three fan cards play (a real `<audio>`, `paused: false`); the playing one pauses;
  - the repertoire's chips filter (`All` already lit does nothing; a filter of four songs drops the pager), its search finds (`Vale` →
    `1 song`) and empties (*No songs match that.*, drawn as a table row with the rows' bleed, clipped by the root; a 1×1
    `role="status"` line repeats it), and Enter on its pager's *Page 2* turns the page with the focus kept on it;
  - the gallery's tiles change the large photo (390 draws none: one gallery tab stop, its label), and *View every photo* opens the
    viewer on the picked photo (`1 / 7` at rest, `3 / 7` after tile 3), which takes ArrowRight and ArrowLeft, wraps, and closes on
    Escape, on *Close* and on the backdrop, and steps by *Next photo* and *Previous photo*, handing the focus back to *View every photo*
    and restoring the page's overflow;
  - pricing's three pills switch the package (Space too);
  - the calendar's rows pick (row 1, the resting cue, already picked); at 390 a row's arrow comes and goes with the pick, by click,
    Enter and Space; at 1440 and 768 every row always draws its arrow (`notes/calendar.md`);
  - the map's four venue rows feature their gig, its pins and date nodes do the same (`page-check.mjs`), and its zoom discs step;
  - the form refuses an empty email (`aria-invalid`, the focus on the box, *Enter a valid email address.*), and a filled one builds
    `mailto:bookings@kaimercer.co.uk?subject=Enquiry&body=Event date: 24/07/2027 / Event type: Wedding / Your email: …`, then shows
    the sent panel with *Write another*;
  - the testimonials' three tiles switch the quote (Space too).
- **The keyboard.**
  - Tab from the top: **65 stops at 1440 and 1920** (header 11, repertoire 9, gallery 5, pricing 4, calendar 11, map 8, form 4,
    testimonials 4, footer 9), **57 at 768** (header 3) and **47 at 390** (gallery 1, calendar 5); with the video playable **70, 62 and
    51** (the video 5, 5 and 4). **Every stop draws a ring and is on screen when focused.** The rings are the sections' own (`.hv-focus`,
    sand or `#020202` by ground, 2 px; the form's `.hv-field`), **except the bar's nine links, Book now and the hero's *Enquire about a
    date*, which take the browser's default ring** (section 1 left them so), and the pinned bar's links and Book now, the same.
  - The walk read the pinned bar's first control as unringed: an artefact of focusing it from script, where `:focus-visible` does not
    apply. Reached by Shift+Tab it rings (`About` the default ring at 1440; `Open menu` 2 px `#020202` at 768 and 390).
  - Enter works every `role="button"` (Space checked on the video's rows, pricing's pills and the review tiles): the repertoire's chips, the gallery's label and tiles, pricing's pills, the calendar's rows, the
    map's venues and zoom discs, the review tiles, the video's rows.
  - At 768 and 390, Enter on `Menu` opens the menu with the focus on `Close`, Tab reaches Book now (ringed 2 px `#020202`), and Escape
    closes it and returns the focus to `Menu`.

**2. Session 13's fault, looked for in Paperback's and Midcentury's layout-2 trees.** A style key present at one width and absent at
another beside its shorthand makes React log *Removing a style property during rerender* when a resize drops it.
- **Read**: every conditional spread (`...(cond && { … })`) and every `key: cond ? v : undefined` in the `Paperback*2`, `Midcentury*2`
  and `Headliner*2` trees, each checked against the shorthands in the same style object. None in Paperback's or Midcentury's trees
  spreads a longhand beside its shorthand. **One lookalike**: `HeadlinerVideo2`'s *View all* sets `marginRight: u(allR)` at 390 alone
  and `undefined` elsewhere, beside the `margin: 0` its face helper sets. A key whose value is `undefined` is present, so React does
  not warn; but React writes `''` for it, at the first paint as on an update, so it clears the `margin-right` the shorthand set.
- **Replayed** (`replay.mjs`, card 2 with the video playable, every section scrolled through at each step): published resizes 1440 →
  1180 → 1024 → 768 → 390 → 360 → 768 → 390 → 1440 → 1920 → 768, then the canvas's Tablet, Mobile, Desktop, Mobile, Tablet and
  Desktop tabs, with `console.error` read in the editor and the tab. **Paperback, Midcentury and Headliner: no error** (12 sections
  each). **The positive control**, Headliner on section 12's tree (port 5222), logged *Removing a style property during rerender
  (marginTop) when a conflicting property is set (margin)* three times: on the published 390 → 768 resize and on the canvas's
  Desktop and Tablet tabs. So the replay sees the fault where it is, and session 13's fix holds.
- *View all*'s inline margin through the replay: `0px 0.7692cqw 0px auto` at 390 and 360; at 1440 (from the first paint), 1180, 1024,
  768 and 1920 the inline `margin-right` is empty (so the shorthand reads empty too) and computes `0px`, the span's own. Nothing draws
  differently, since a span's margin is 0 anyway.

**3. Setup cards 1, 3 and 4** (`page-check.mjs Headliner 0,2,3`): each publishes eleven sections in its own order with no console
error (cards 3 and 4 log headless Chrome's WebGL warnings, from the real map). Card 1 got the script's full walk: its bar links land,
the media plays, the form builds its mailto, the 390 burger's links land and close, no overflow at 390. **Card 1 is byte-identical**:
the two-build digest's `CARD=0` walk, below.

**4. The docs.**
- CLAUDE.md: the root `index.html` line; the Headliner paragraph (layouts 1 and 2 designed, row 1 of `SCHEMES_OF.Headliner`, the caps,
  and a new *Layout 2* passage); `specAt`'s count (*eighteen* became six on a row, none drawn by layouts 1 or 2, and seven on none);
  the `--ph` paragraph (a seventh set, the form's 0.66); the sticky cards; the sticky-nav and header-bar bullets (`HeadlinerBar2`,
  `headliner2NavFit`, `PIN_AFTER_HL2`); the focus-box ranking (`listHeading`) and its record; the inline editor's largest-type rule,
  its `INLINE_HEAD` map sentence and its record; the `data-markup` counter; `PHOTO_HEAD` and the photo record; the Preview bullet and
  the `s.live` list (the layout-2 viewer); the video and the footer in *Layout folding*; the `.hv-focus` list and the *Accessibility*
  paragraph; the header `in` paragraph; the notes table (`StepsField`). `photos/` stands at 133 files (10,901,880 bytes), as the
  line already said.
- `notes/templates.md`: the Headliner paragraph (layouts 1 and 2 designed) and a *Headliner · layout 2* overview block ahead of the
  sections' blocks, and *Headliner · layout 2 · The sweep* after them.
- The section notes: each already held its *Headliner · layout 2* block. `notes/testimonials.md` gained the line that the sub line
  names `marginTop` at every width (session 13's fix), and three stale lines were corrected (the footer's *one design*, the
  testimonials' *layouts 2–4 are Lime's tree*, the calendar's placeholder layout 2).
- `plans/CONVENTIONS.md`: a preamble paragraph for this pass (groups F, K and L inherited, no new group, no Headliner column).
- `README.md`: the designed layouts, the Headliner paragraph (a *Layout 2* passage), the header `in` placeholders, the file count
  (133) and the build size.
- `data.js`: the comment over `specAt`'s Headliner fallback (the six and the seven).

**5. The refresh and the digest.**
- **The build**: `npm run build` and `npm run build:standalone` pass. The standalone file is **18,827,848 bytes, 822,090 more than
  the 18,005,758** Midcentury's layout-2 sweep left: six `headliner2-*` JPEGs (525,401 bytes raw) inlined, and the rest code.
  `published.html` is unchanged (477 bytes). Both were copied to the root.
- **Against the session-13 commit**, the task's baseline: the root `index.html` at `9151eee` is origin/main's (`git diff --quiet origin/main
  -- index.html published.html`), so the digest of the root file below is the digest against that commit's shipped file; and `9151eee` built in a worktree gives a standalone file **byte-identical** to the sweep's (the
  sweep's one source change is a comment, which the build strips), so the two-build digest against it is zero by construction.
- **Against the root file it replaces** (origin/main's, Midcentury's sweep), `build-digest.mjs` (a copy that waits for each
  canvas to settle) at `CARD=0`, `1`, `2` and `3`, one walk at a time, every template at Desktop, Tablet and Mobile (31 files a card):
  **setup card 2 (`CARD=1`) differs in Headliner's three widths alone** (683 / 680 / 687 lines), the pass's own. **Setup cards 3
  and 4 are identical.** **Setup card 1 is byte-identical** once noise is set aside. The first walk differed in two more files, each by a
  0.1 px width: card 1's Midcentury tablet (one word of the footer, 276.8 against 276.9) and card 2's Paperback mobile (three media nodes, 172.9 against
  172.8). Re-walked on both builds, each page is identical between them, and the diff between a first and a second walk of one build is
  those same lines by the same 0.1 px: rendering noise, not the pass. Midcentury's card-1 mobile does the same on both builds (four
  spans at 72.4 or 72.5) without ever differing between them.
- **The shipped file** (`page-check.mjs Headliner 1,0,2,3` against the root served on port 8982): every card publishes eleven sections
  with no console error, the tab at `/published.html`; card 2's walk lands every bar link and anchor, plays the media, builds the form's
  mailto, shows no resize warning and no overflow at 390, and its burger's links land.

**Not observed.** The external links were read, not followed (the gallery's social rows, the map's directions, the footer's web rows):
section 12 and Midcentury's sweep followed the same `extLink` path. The over-cap and emptied *Statement* footer, a page with sections
removed and the *Guest list* footer on card 2 were proved in section 12 and session 13, not again here. No video was seen to play
(YouTube's hosts blocked). Touch, and a real phone, were not tried.

### For the user (the sweep)

1. **The bar's links, Book now and the hero's *Enquire about a date* take the browser's default focus ring**, on the hero's bar and the
   pinned bar, where every other stop on the page takes the section's own (sand or black, 2 px). Section 1 left them so, as Midcentury's
   layout 2 left its bar. Giving them `.hv-focus` is a small change if you want one ring throughout.
2. **`HeadlinerVideo2`'s *View all* names `marginRight` at 390 alone**, `undefined` elsewhere, beside `margin: 0`: the form of session
   13's fault that React does not warn on. Away from 390 the span's inline `margin-right` is cleared, from the first paint; a span's
   margin is 0 anyway, so nothing draws differently and the replay logged nothing. Left as written.
3. **The only source change is a comment** (over `specAt` in `data.js`: Headliner's six specs on a row and seven on none). No code was
   changed by the sweep.

## Open calls — everything the pass hands the user, in one place

Session 0's are under *For the user (session 0)*, section 1's under *For the user (section 1)*, section 2's under *For the user (section 2)*, section 3's under *For the user (section 3)*, section 4's under *For the user (section 4)*, section 5's under *For the user (section 5)*, section 6's under *For the user (section 6)*, section 7's under *For the user (section 7)*, section 8's under *For the user (section 8)*, section 9's under *For the user (section 9)*, section 10's under *For the user (section 10)*, section 11's under *For the user (section 11)*, section 12's under *For the user (section 12)*, session 13's under *For the user (session 13)*, the sweep's under *For the user (the sweep)*. Collected at the sweep (2026-12-21): every list is in place, and the items that stay open for the user are these.

- **The bar's focus ring** (section 1; the sweep, 1): the hero's and the pinned bar's links, Book now and *Enquire about a date* take the browser's default ring; every other stop takes the section's own. Midcentury's layout 2 left its bar the same.
- **The video's three hand-measured caps** whose `--check` stays failing by record (section 4; session 13, 3).
- **`header.cardLine` on placeholder card 3** with no panel box (session 13, 4): the layout-3 pass's.
- **The linked layout-1 frames are not the ones layout 1 was fitted from** (open question 7): whether layout 1 follows them is a separate pass.
- Open questions 3 and 6 were closed in their sections (5, by a user call; 3, *Settled in section 3*), and are marked so above.

## The first prompt

```text
Headliner layout 2, session 0: the foundation.

Read CLAUDE.md, then plans/headliner/layout-2.md (written 2026-12-18, still uncommitted: carry it onto the
branch), then plans/midcentury/layout-2.md (Session 0, Per-session procedure, Settled in session 0, Open
calls), plans/headliner/layout-1.md and qa-fixes.md, plans/CONVENTIONS.md groups A, B, F, G, H, K, L, and
Headliner and Midcentury · layout 2 in notes/templates.md.

Figma file ORILFywSzuadscu6RzskCW, Layout 2 masters: 208:11468 (1440), 208:18858 (768), 208:23840 (390).
208:45085, 208:48476 and 208:38608 are Layout 1: do not use them.

Fetch, then branch headliner-layout-2 from origin/main. Draw no section in this session.

Ask me decisions 1-4 first (trees, copy, footer, bar) in one question set, the recommended answer first.
Ask 5 (photographs) and 6 (the Fraunces faces) at their steps. Then do the plan's "Session 0 - the
foundation", steps 1-10, and its Verify paragraph.

Write the results into the plan under "Settled in session 0" with a "For the user" list, and set the
Status. Do not commit or push until I ask. Do not refresh the root index.html. Finish with the prompt for
section 1 (the header) and stop.
```
