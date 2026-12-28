# Lattice layout 2 — section-by-section plan

The working checklist for fitting **layout 2 of the Lattice template** to its own Figma frames, from *JustPay — Batch 2*
(`ORILFywSzuadscu6RzskCW`). One unit per session, clearing context between units; git and this file are the memory.

**Status: closed 2026-12-28.** All twelve sections, the proofs and the sweep are done (*The sweep — the record*).

Approved 2026-12-23; **session 0 (the same day) walked every node at three widths** and corrected this file from them.
*Settled in session 0* holds what every section starts from.

**This is the fifth layout-2 pass on a Batch 2 template**, after Paperback, Midcentury, Headliner and Backline. The twelve sections stand in the
same order with nearly the same words, so the fields, `COPY2`, the live controls, the ledgers and the probes exist. The pass widens them and draws
the look. **`Headliner<Cat>2` is the nearest precedent for mechanics (straight seams, flat bands); Lattice's own layout 1 for the look.**

**Read first, every session:** [`CLAUDE.md`](../../CLAUDE.md), then this file, then
- [`../headliner/layout-2.md`](../headliner/layout-2.md): the section's own *Settled in section N* and *For the user*; and the same section of
  [`../backline/layout-2.md`](../backline/layout-2.md), the newest pass.
- [`layout-1.md`](./layout-1.md) for the look, and [`qa-fixes.md`](./qa-fixes.md) for any key a section reuses (the numbered eyebrow, the counter, the bar).
- [`../CONVENTIONS.md`](../CONVENTIONS.md), groups **A, B, F, G, I, K, L**.
- `notes/templates.md` (*Lattice*; *Headliner · layout 2*; *Backline · layout 2*) and the section's `notes/<section>.md`. The header session also reads
  `plans/sticky-nav.md`, `header-nav.md` and `header-fit.md`; the video session `notes/video.md`.

Branch: **`lattice-layout-2`**, from `origin/main` `8c4af39`. Commit or push only when the user asks.

## Done means

- Every layout-2 section matches its frame as closely as possible at 1440, 768 and 390, and works when published: menu, pinned bar, players, form, keyboard.
- Setup card 2 is a fitted Lattice page. Cards 1, 3 and 4 do not move, and neither do the other nine templates.
- One known exception, because it folds onto layout 2: the header at `arch=5`. A video on a Lattice layout-1 page also folds onto design 1; session 0 did not
  move it, section 4 did.

## The Figma source

Masters: desktop `208:4346` (1440 x 10007.82), tablet `208:9434` (768 x 11306.19), mobile `208:13368` (390 x 10503.72).
`get_metadata` shows the video, repertoire, footer and narrow calendar bands empty: walk them with `use_figma`, read-only.

| Section | 1440 | 768 | 390 | Ground |
|---|---|---|---|---|
| 1 Header | `208:4348` (900) | `208:9436` (1024.02) | `208:13370` (860.04) | teal `#5C939F` |
| 2 Bio | `208:4403` (856) | `208:9483` (1228.99) | `208:13409` (917.99) | `#F2F2F2` |
| 3 Media | `208:4442` (804.34) | head `208:9520` (147.09), fan `208:9526` (666.16), list `208:9566` (859.99) | `208:13446` (137.09), `208:13452` (576.19), `208:13491` (699.02) | `#DADADA`; narrow, near-black head and fan over a `#F2F2F2` list |
| 4 Video | `208:4577` (902) | `208:9649` (1061.9) | `208:13574` (1108.05) | `#111111` |
| 5 Repertoire | `208:4682` (904.09) | `208:9756` (859.99) | `208:13651` (654) | `#262626` |
| 6 Gallery | `208:4802` (807) | `208:9877` (570) | `208:13772` (437.99) | orange `#ED6D40` |
| 7 Pricing | `208:4839` (803) | `208:9913` (860) | `208:13791` (898) | orange |
| 8 Calendar | `208:4927` (861.1; the band is `208:4930`) | `208:9996` (837) | `208:13875` (699.04) | `#262626` |
| 9 Map | `208:5010` (900) | `208:10076` (860.02) | `208:13928` (1291.12) | orange |
| 10 Form | `208:5171` (888) | `208:10238` (716.97) | `208:14089` (622.09) | orange |
| 11 Testimonials | `208:5259` (877.98) | `208:10318` (833.03) | `208:14169` (903.01) | teal |
| 12 Footer | `208:5305` (504.3) | `208:10365` (781.04) | `208:14216` (700.09) | `#262626`; `#111111` at 768 |

Every seam is straight, with no grain and no tear; gallery to pricing, and map to form, are one continuous orange.

## The sections

1. **Header**: the bar; the availability line; the name on two lines; the photograph turned 2 degrees in a black frame (border 8 / 6 / 5); a thin crosshair at 1440; a full-width
   black strip with `01 The face of the act` and `02 Manchester, UK`. No portrait, so the `avatar` slot goes. Open: the menu's look, which no frame draws.
2. **Bio**: `Three kinds of night` (no number), `One DJ.`; three thick-ruled rows `01` to `03`; the photograph with a slanted left edge **at every width**; the header's thin crosshair, right of the label at 1440.
3. **Media**: a fan of three rounded photographs (the outer two at 7 degrees), a square white play, a pale player card with a barcode bar (none at 390); five ruled rows,
   the lit one in orange. Settled: track 03 rests lit, and the long titles stand at every width (section 3). QA's question about a player at rest (JP-245, [`qa-fixes.md`](./qa-fixes.md)) still waits on the BA.
4. **Video**: a player with barcode progress, a bracket-cornered `Follow` (none at 390), four thumbnails with orange time tags (three at 390). Settled: a video on a layout-1 page draws
   this tree too, and the 768 thumbnails, which the frame crops about 2.4 times tighter than 1440 does, are a plain cover (section 4).
5. **Repertoire**: three chips, a white search box, a full-width two-column table on 2 px rules, a seven-cell pager. The hint stays at .45 (user call).
6. **Gallery**: a feature photograph and four rounded tiles; at 390 the one photograph. Settled: the play stands only with a link, and a picked tile takes a near-black ring inside (section 6).
7. **Pricing**: one near-black plan card turned 1 degree, its `Most booked` tag turned 3, a bracket button. Settled: a row of the packages' names picks,
   the shown one a solid near-black box, and the tag stands on the Featured package alone (section 7).
8. **Calendar**: four rounded date strips, the first orange. At 390 short weekdays, no arrows, `● Available dates` alone. Settled: Headliner's behaviour, and at 390 the strip a visitor taps gains an arrow (section 8).
9. **Map**: a near-black travel card with orange, teal and grey tiles; square and round date badges; a pale card with a drawn map. Settled: Headliner's behaviour, a venue on up to two lines, and the 768 map card widened to the margin (section 9).
10. **Form**: heading, three promises, two photographs at 1440 alone, a pale card with three boxes and a bracket button. Settled: the hints at 61 %, a refused box in burnt orange, and growth downward from the crosshair (section 10).
11. **Testimonials**: a rail of three initial tiles beside one dark quote card; at 390 the rail is a row under it. Settled: Headliner's behaviour, the current tile near-black (the wider one at 390), and a solid Book now (section 11).
12. **Footer**: name and rule, a thin circle (a dot grid at 768), the statement, eight links, Book now, small print.
13. **Proofs**: the whole page through `limits`, `reach`, `inline`, `focus`, `photo` and `photo-aspect` probes.
14. **Sweep**: the published walk at 1440, 768, 390 and 1920, the docs, then the root `index.html` refresh (now 19,599,364 bytes).

## Decisions

All seven answered as recommended (user calls, 2026-12-23).

1. **Trees**: an own tree per section, `Lattice<Cat>2`, on `s.v1 && s.lattice`.
2. **Copy**: the frame's words as editable fields, seeded at layout 2 alone, uncased, not drawn when emptied.
3. **Footer**: a second design for card 2 only; layout 1's left alone.
4. **Bar**: one link a section where they fit at desktop; below it Book now and an outlined `Menu`; Book now kept at 390, where the frame drops it.
5. **Section numbers**: count the page, as layout 1 does (the frames print `[ 001 ]` three times, then `007`, `003` and `002`). The media's second label takes the media's own number.
6. **Photographs**: reuse layout 1's four, draw the map; no new image file.
7. **The 768 footer**: follow the frame, ground, dot grid and bracketed Book now.

## The frame's copy, mapped to fields

Computed 2026-12-23 with `fieldShown` at design 1 against the four fitted layout 2s. **The frames' sample rows (five tracks, five videos, the songs, the three packages, the four
strips, the five gigs, the three reviews) are the rows `Headliner`'s layout 2 already seeds, word for word**, so no new sample is written: a section adds Lattice to the seed's gate. The
capitals in the frames are CSS; seeds stay mixed case.

| Cat | Widen to Lattice design 1 | Shown today, the frame does not draw it (take out) | Seeds (`COPY2.<cat>.Lattice`) |
|---|---|---|---|
| header | `availability`, `subtitle`, `placeBody`, and `location`'s row (a shared key: read `fieldReach`) | `avatar`, `cta2` | Headliner's four: `availability`, `subtitle`, `placeBody`, `cta1` `Book now`. The availability line is composed, `● {availability} — {location}` |
| bio | `heading`, `kinds`, `eyebrow` | `tag`, `para1`, `credit`, `cta` | `Three kinds of night`; `One DJ.` |
| media | `eyebrow`, `countLabel`, `listLabel`, `listHeading`, `totalLabel` | — | `Top tracks`; `Five worth your ear`; `Popular`; `Top tracks`; `featured`; `max` |
| video | `avatar`, `listHeading`, `followCta` | — | `Top music video`; `View all ›`; `Follow` |
| repertoire | — | — | `Repertoire` |
| gallery | `kicker`, `featureTag`, `viewLabel`, `youtube` | `railLabel` | `MTV`; `“Mood Swing”`; `Featured reel`; `View list`, `Gallery` at 390 |
| pricing | `eyebrow`, `perks`, `badgeRing` | `images`, `note`, `featsLabel`, `sub` | `Pricing`; `Personalised plans & pricing`; `Enquire about this set`; `Per event, Custom brief`; `Most booked` |
| calendar | `eyebrow`, `tabDates`, `tabPackages`, `tabEnquire` | `prompt` | Headliner's four. `Book Kai®` is composed from the name, as theirs |
| map | `listLabel`, `chipLabel`, `status` | `terms`, `homeCaption`, `venueCaption` | Headliner's six; `kicker` `Travel radius` is the numbered label |
| form | `photo2`, `eyebrow` | `note` | `Book the act`; the heading with no typed break; `Check availability` |
| testimonials | `eyebrow` | — (`stars` stays) | `What clients say`; the heading; `Book now`; `reviews` `QUOTES2_PAPERBACK` |
| footer | `statement` | — | `Let's make your night unforgettable.`; `Book now` |

**The act type** under the form's name is the page's own Kicker (`DJ · Live Act`), where the frame says `DJ · Live band`. **The map's link** reads `Shows`, where the footer frame says
`Shows/coverage` and the bar's `Tracks` is our `Top Tracks`.

**Cap work.** These specs carry no Lattice row and no `'*'`, so today they are silently Pop's; each needs a measured Lattice number at index 1 in its own session: header `availability`,
`subtitle`, `placeBody`; bio `kinds.title`, `kinds.sub`; media `listLabel`, `listHeading`, `totalLabel`; video `videos.title`, `.meta`, `.length`, `listHeading`, `followCta`; repertoire `songs.title`, `.length`, `.tags`;
gallery `featureTag`, `viewLabel`; pricing `tiers.price`, `.tags`, `.feats`, `.length`, `perks`, `cta`; calendar `slots.kind`, `slots.price`, the three tabs; map `chipLabel`, `venueCta`, `routeCta`; testimonials `eyebrow`;
form `eyebrow`, `price`, `cta`. Every other Lattice row's index 1 is the placeholder's number and is re-measured too.

## Frame faults, not to copy

- 1440 map: `Willing to travel to` wraps onto `Lake District`. 768 map: the right card stops 45 px short of the margin.
- 390: `Manches/ter` breaks inside the word; `Don't stop me now` is cut off; the video byline runs past the margin.
- The bolt in pricing is a colour emoji; the video byline's tick is dark on black; the dot grids are cut at their edge.
- The three repertoire chips are set at different sizes (`Wedding` 9 at 1440 and 390, the others 13); `Per event`'s text touches its box at 768 and 390.
- 7 to 9 px labels in the 1440 media: follow the frame, list them *For the user*.

## Per-session procedure (sections 1–12)

1. Read the files above, the section's rows here, `Headliner<Cat>2` and `Backline<Cat>2` for the mechanics and `Lattice<Cat>` for the look.
2. Load the Figma skill, read the section's nodes and their screenshots. **Ask the section's open call** with the numbers in hand.
3. Write `<CAT>2_LATTICE` and its `COPY2` row (read by `sectionVm` **and** `fieldSeed`; the row is also the gate of the repeater seeds and layout flags), widen the `in` and `chars` rows, draw `Lattice<Cat>2`
   from an `LT2_<CAT>` frame table after the section's hooks and seam (the hookless hero, bio and footer at the head), and join `LT2_STAGES`. Set `--hvRing` / `--boxRing`.
4. Walk the *Widening checklist* below by grep, not from memory.
5. **Verify**: `preview.html?cat=…&arch=1&theme=5&w=…` (and `&live=1`) against the frame at three widths; every state; the longest content; `reach.mjs 5`; `limits.mjs <cat> --themes=5 --designs=1` (`--upright`
   for a turned card), then `--check` and `--seeds`; `inline-probe`, `photo-probe` and `focus-probe` with `--theme Lattice --layout 2 --cat <cat> --width 1440,768`, one at a time; the two-server digest and the cap diff.
6. Replace the section's old design-1 records (`in`, caps, ledger rows), which are the placeholder's. Ledger rows are `Lattice.1.<cat>.*`; they do not fall from one template to another.
7. Record it in `notes/<section>.md` (*Lattice · layout 2*) and below (*Settled in section N*, *For the user*). Set its Status. Commit when asked.
8. **Stop and print the next unit's prompt.** Do not refresh the root `index.html`.

## Settled, by session

### Settled in session 0 (2026-12-23)

**No section is drawn.** Every number is off the nodes. Font sizes are integers in the file. Display is *Lattice Display Medium*, which our `Archivo Lattice` stands in for: on eight heads its
width table, less the frames' -4.2 % tracking, lands within about 3 % of the frame's ink (`Kai` alone is further off, a three-letter word).

**1. Seats.** `SCHEMES_OF.Lattice[1] = { header: 4, bio: 2, media: [9, 8, 8], video: 8, repertoire: 3, gallery: 5, pricing: 5, calendar: 3, map: 7, form: 5, testimonials: 4, footer: [3, 8, 3] }`.
The import bound colours by value, so the bound names mislead. Where two schemes share a ground the pick is by a nested colour only one of them holds:
- header 4, not 6: the availability line is `#262626`, 4's `stroke2` (6's is orange). Gallery 5, not 7: its tag `#F07F57` is 5's `box1`. Map 7, not 5: its square badges `#E7E7E7` are 7's `box1`.
- media 9, not 1, at 1440, by the bound name (the two differ in tags alone). Narrow, its head's texts state Scheme 8, the only explicit mode on the page; the list's pale ground is `s.onScheme[2]`, painted by the tree.
- **Ties**, settled by the neighbour: testimonials 4 (as the header), pricing and form 5 (as the gallery and layout 1's orange card). A node that needs the other scheme reads `s.onScheme[n]`.
- The video keeps 8, so a layout-1 page's video did not move. The footer is seated by its own design.

**2. Wiring**, all of it inert on the placeholder but the seats, the nav default and the footer:
- `LT2_STAGES` (`EncoreBuilder.jsx`), empty, with its `vm.pad` arm. **The header joins it for its bar and takes no pad**: its strip runs to the window's edges, so it bleeds and insets its own stage.
- `lattice2NavFit`, `LT2_NAV`, `LT2_MENU`, `lt2NameEms`, `lt2LabelEms` (`data.js`) and `vm.lt2Nav`, set once `LT2_STAGES` holds `'header'`. Checked against the frame: Book now 135.3 and 115.2 wide (135.3 / 116.3),
  `About` 52.5 (52.5), `Menu` 55.2 (54.9). Against the served faces drawn at 11 to 20 px, the name's sum is 1 % over and the labels' exact, so nothing it calls fitting can overflow. **All nine links fit at 1440 at the frame's gap of 28 with the name at 20**; a 43-letter name takes the burger there and is cut at 390 alone.
- `PIN_AFTER_LT2 = [74, 78, 58]`; `barIsInline`, `pinAfter` and the sentinel's `top` read `s.lt2Nav`.
- **Left to section 1**, because each needs its tree: `HeaderRoot`'s pick, `MenuPanel`, `StuckBar`'s `PinnedOwnRow` (its `s.lattice` arm is layout 1's, so `s.lattice && s.v1` goes ahead of it) and the pinned drop-down's padding.
- `navModeDefault('Lattice', 1)` is `'sections'`.
- `FOOTER_DESIGNS.Lattice = [0, 1, 0, 0]`, named **Dotted disc** and **Thin circle**: the four templates before it say *Guest list* / *Statement*, but both Lattice footers print the statement and neither has a guest list.
  `LatticeFooter` and its glow stand on `s.v0`; until section 12, design 1 draws the shared tree. Its caps carry design 0's numbers.
- **Numbering** (call 5): `EYEBROW2_NO` beside `eyebrow2Of`. The frames number five sections and the seeded page counts them media 001, pricing 002, map 003, form 004, testimonials 005; the bio, repertoire, gallery and calendar
  print none. An emptied label gives up its number, and a mixed page counts both layouts' (proved by simulation). Each row wakes when its section adds its `COPY2` table.

**3. Glyphs.** The served Azeret Mono and Archivo hold `↓ ↑ › “ ” ’ … · — – £ × © − | [ ]` and lack `→ ← ↗ ✕ ↻ ⚡ ✔ ⛶ ⌕ ■ ● ★ ▶`: **draw all thirteen**. The arrow is the commonest (every button, the promises, the package's list).

**4. Flattened bands: all CSS or SVG, no image.** The band rasters lie under opaque solid frames and show nothing. The narrow media head's (`208:9520`, `208:13446`) is the page's near-black with a faint teal glow at the top right: a CSS gradient.
The barcode progress (`208:4490`, `4592`, `9562`, `9664`, `13590`), the dot grids (`4576`, `9648`, `13573`, `10374`) and the three map drawings (`5148` 613 x 555, `10215` 291 x 589, `14066` 309 x 501: a `#DADADA` ground, a light grid, two
diagonal roads) are drawn in code.

**5. Photographs.** Each of the 48 photo fills was set against layout 1's four files, by template search and, for the turned or half-hidden fan cards and the small video rows, by eye. **Every one is one of the four, and none needs a zoom past its cover** except the 768 video rows (section 4's open call, and a tight crop of these files still fills a 150 px slot), so decision 6 stands.

| Slot | 1440 | 768 | 390 | File |
|---|---|---|---|---|
| header | 505 x 613 | 656 x 395, **from the top** | 301 x 291, near the top | `latticeBio` |
| bio | 538 x 664 | 716 x 700 | 342 x 470 | `latticeHero` |
| media fan, left / middle / right | 181 / 203 / 181 | 290 / 324 / 290 | 210 / 235 / 210 | `latticeHero` / `latticePortrait` / `latticeAlt` |
| video stage | 879 x 634 | 710 x 578 | 336 x 562 | `latticeHero` |
| video avatar | 52 | 44 | 36 | `latticeBio` |
| video rows | 156 x 149 | 150 x 90 | 124 x 83 (three) | `latticePortrait`, `latticeAlt`, `latticeBio`, `latticeHero` |
| gallery feature | 773 x 615 | 411 x 416 | 342 x 285 | `latticeBio` |
| gallery tiles | 267 x 269 | 139 x 161 | — | `latticeBio`, `latticeHero`, `latticePortrait`, `latticeAlt` |
| form pair | 431 x 260, 318 x 260 | — | — | `latticePortrait` (**at 14 % down**), `latticeAlt` |
| form avatar | 54 | 44 | 37 | `latticePortrait` |

All are centred but the three marked. **`FOCUS` (`photos.js`) is keyed by file, and these files also stand in layout 1**, so those three take a position of their own by slot and width, as `BL2_VIDEO_POS` does; never a `FOCUS` row. The files are 1536 x 1024 (`alt` 1535), so every slot has the pixels. `SEEDS.Lattice.layouts[1]` seats the header, the bio and the form's avatar; `video`, `gallery`, `rowArt` and `formPhotos` are their sections'.

**6. Text sizes**, 1440 / 768 / 390 (La the display face, Az Azeret Mono, Ar Archivo, In a fallback to draw; — not drawn at that width):

- **Header.** Kai Mercer (La) 20+132 / 20+95 / 18+55; About (Az) 15 / 13 / —; Tracks (Az) 15 / 13 / —; Media (Az) 15 / — / —; Shows (Az) 15 / 13 / —; Pricing (Az) 15 / — / —; Book now (Az) 13 / 11 / —; ● Available for bookings — Manchester, UK (Az) 17 / 15 / 12; Selector. House, soul, disco. Five years of reading rooms and keeping floors moving. (Ar) 18 / 15 / 13; Enquire about a date (Az) 13 / 11 / 11; 01 (La) 30 / 26 / 21; The face of the act (La) 20 / 20 / 17; Same person you'll meet on the night. Performing since 2021. (Ar) 14 / 12 / 12; 02 (La) 30 / 26 / 21; Manchester, UK (La) 20 / 20 / 17; Available across the UK · 120 mi standard travel radius. (Ar) 14 / 12 / 12; Menu (Az) — / — / 12
- **Bio.** Three kinds of night (Az) 15 / 13 / 10; One DJ. (La) 67 / 58 / 47; 01 (La) 40 / 35 / 28; Weddings (La) 20 / 20 / 20; Ceremony to last dance, one DJ all day. (Ar) 15 / 13 / 11; 02 (La) 40 / 35 / 28; Clubs (La) 20 / 20 / 20; Peak-time sets on vinyl or CDJ. (Ar) 15 / 13 / 11; 03 (La) 40 / 35 / 28; Private (La) 20 / 20 / 20; House parties to festival stages. (Ar) 15 / 13 / 11
- **Media.** [ 001 ] —— Top tracks (Az) 11 / 11 / 11; Five worth / your ear (La) 52 / 37 / 26; ● Featured (Az) 8 / 10 / 10; Slow Burn (Edit) (La) 17+13 / 20+16 / 17; Kai Mercer · Single (Az) 9 / 10 / 10; 1:38 / 4:55 (Az) 9 / 11 / 10; [ 007 ] (Az) 7 / 9 / 9; ● Popular (Az) 7 / 9 / 9; Top tracks (La) 25 / 32 / 27; 5 featured / 5 max (Az) 8 / 10 / 10; 01 (La) 31 / 40 / 34; Late Lights (Original Mix) (La) 13 / 16 / —; Single (Az) 8 / 10 / 10; 5:42 (Az) 9 / 12 / 10; 02 (La) 31 / 40 / 34; Manchester at 3am (La) 13 / 16 / 19; Hidden Sessions Vol. 2 (Az) 8 / 10 / 10; 6:18 (Az) 9 / 12 / 10; 03 (La) 31 / 40 / 34; 4:55 (Az) 9 / 12 / 10; 04 (La) 31 / 40 / 34; Echo & The Floor (La) 13 / 16 / 19; Live at the Deaf Institute (Az) 8 / 10 / 10; 7:01 (Az) 9 / 12 / 10; 05 (La) 31 / 40 / 34; Roomtone (La) 13 / 16 / 19; 5:24 (Az) 9 / 12 / 10; Late Lights (La) — / — / 19; Slow Burn (La) — / — / 19
- **Video.** 02:05 (Az) 12 / 10 / 10; 03:57 (Az) 12 / 10 / 10; HD ⛶ (Az) 12 / 10 / 10; Late Lights — music video (La) 20 / 20 / 20; Kai Mercer (Az) 12 / 10 / 10; Follow (Az) 13 / 11 / —; Top music video (La) 20 / 20 / 20; View all › (Az) 13 / 11 / 10; 03:50 (Az) 11 / 9 / 9; Manchester at 3am (La) 11 / 11 / 11; Hidden Sessions (Az) 12 / 10 / 10; 25K views · 4 weeks ago (Ar) 12 / 10 / 10; Disco Maghreb (edit) (La) 11 / 11 / 11; Single (Az) 12 / 10 / 10; 1.7K views · 1 day ago (Ar) 12 / 10 / 10; Slow Burn (La) 11 / 11 / 11; 8.1K views · 1 day ago (Ar) 12 / 10 / 10; Echo & The Floor (La) 11 / 11 / —; Live (Az) 12 / 10 / —; 12K views · 2 weeks ago (Ar) 12 / 10 / —
- **Repertoire.** Repertoire (La) 27 / 23 / 20; Wedding (Az) 9 / 13 / 9; Festival (Az) 13 / 13 / 13; Club (Az) 13 / 13 / 13; ⌕ (Ar) 15 / 13 / 12; Search songs or artists… (Ar) 15 / 13 / 12; 1 (Az) 12+15 / 10+13 / 10+11; Valerie (La) 20 / 11 / 11; Amy Winehouse (Ar) 13 / 11 / 10; 6 (Az) 12 / 10 / 10; Crazy in Love (La) 20 / 11 / 11; Beyoncé (Ar) 13 / 11 / 10; 2 (Az) 12+15 / 10+13 / 10+11; Superstition (La) 20 / 11 / 11; Stevie Wonder (Ar) 13 / 11 / 10; 7 (Az) 12 / 10 / 10; Mr. Brightside (La) 20 / 11 / 11; The Killers (Ar) 13 / 11 / 10; 3 (Az) 12+15 / 10+13 / 10+11; Uptown Funk (La) 20 / 11 / 11; Bruno Mars (Ar) 13 / 11 / 10; 8 (Az) 12 / 10 / 10; I Wanna Dance (La) 20 / 11 / 11; Whitney Houston (Ar) 13 / 11 / 10; 4 (Az) 12 / 10 / 10; Dancing Queen (La) 20 / 11 / 11; ABBA (Ar) 13 / 11 / 10; 9 (Az) 12 / 10 / 10; Don't Stop Me Now (La) 20 / 11 / 11; Queen (Ar) 13 / 11 / 10; 5 (Az) 12 / 10 / 10; Sex on Fire (La) 20 / 11 / 11; Kings of Leon (Ar) 13 / 11 / 10; 10 (Az) 12 / 10 / 10; Get Lucky (La) 20 / 11 / 11; Daft Punk (Ar) 13 / 11 / 10; ← (Az) 15 / 13 / 11; … (Az) 15 / 13 / 11; 20 (Az) 15 / 13 / 11
- **Gallery.** Featured reel (Az) 11 / 9 / 9; MTV (Az) 13 / 11 / —; “Mood Swing” (La) 32 / 27 / 20; View list ✕ (Az) 13 / 11 / —; Gallery ✕ (Az) — / — / 10
- **Pricing.** [ 003 ] (Az) 12 / 8 / 10; Pricing (Az) 12 / 8 / 10; Personalised plans & pricing (La) 31 / 24 / 22; “Kai read the room better than any DJ we'd worked with. We had him back twice that year.” (Ar) 16 / 16 / 15; ★★★★★ (In) 18 / 14 / 13; 32 reviews · 4.9 (Az) 14 / 10 / 11; ↻ Per event (Az) 13 / 13 / 13; ⚡︎ (In) 13 / 13 / 13; Custom brief (Az) 13 / 13 / 13; 02 (La) 25 / 18 / 20; All-day · 8 — 12 hrs (Az) 12 / 9 / 10; The Wedding Set (La) 20 / 17 / 20; Ceremony underscoring through to the last dance. (Ar) 15 / 11 / 11; £1,200 (La) 47 / 35 / 32; /event (Az) 14 / 10 / 10; Ceremony underscoring (Ar) 15 / 11 / 11; Drinks + dinner sets (Ar) 15 / 11 / 11; Full evening party (Ar) 15 / 11 / 11; MC + first dance edit (Ar) 15 / 11 / 11; Enquire about this set (Az) 13 / 10 / 11; Most booked (Az) 15 / 11 / 11
- **Calendar.** Book Kai® (La) 19 / 20 / 18; ● Available dates (Az) 13 / 12 / 10; Packages (Az) 12 / 12 / —; Enquire (Az) 12 / 12 / —; Find a date that works for your event (La) 39 / 37 / 28; Date ↓ · Availability ↓ (Az) 12 / 11 / —; JUN 12 (La) 47 / 33 / 25; Thursday (La) 18 / 14 / —; Evening (Az) 12 / 11 / 10; From (Az) 10 / 10 / —; £1,200 (La) 21 / 20 / 19; JUN 14 (La) 47 / 33 / 25; Saturday (La) 18 / 14 / —; Full day (Az) 12 / 11 / 10; £2,400 (La) 21 / 20 / 19; JUN 20 (La) 47 / 33 / 25; Friday (La) 18 / 14 / —; Late (Az) 12 / 11 / 10; £1,400 (La) 21 / 20 / 19; JUL 05 (La) 47 / 33 / 25; Wedding (Az) 12 / 11 / 10; £2,200 (La) 21 / 20 / 19; Thu (La) — / — / 11; Sat (La) — / — / 11; Fri (La) — / — / 11
- **Map.** [ 001 ] (Az) 12 / 9 / 10; Travel radius (Az) 12 / 9 / 10; ● Confirmed (Az) 11 / 9 / 10; Venue distance (La) 24 / 20 / 20; Based in (Az) 11 / 9 / 9; Manchester, UK (La) 20 / 13 / 12; Willing to travel to (Az) 11 / 9 / 9; Lake District (La) 20 / 13 / 12; Max travel (Az) 11 / 9 / 9; 100 mi (La) 20 / 19 / 17; Travel time (Az) 11 / 9 / 9; ~2 hrs (La) 20 / 19 / 17; Booking fee (Az) 11 / 9 / 9; £1,200 (La) 20 / 19 / 17; Venue link (Az) 13 / 11 / 11; Get directions (Az) 13 / 11 / 11; Other upcoming · 4 (Az) 12 / 10 / 10; JUL (Az) 11 / 9 / 9; 12 (La) 20 / 18 / 15; Hidden Warehouse (La) 24 / 11 / 11; Manchester · 22:00 (Az) 12 / 10 / 10; In transit (Az) 11 / 9 / 10; 25 (La) 20 / 18 / 15; The Deaf Institute (La) 24 / 11 / 11; Manchester · 21:00 (Az) 12 / 10 / 10; AUG (Az) 11 / 9 / 9; 16 (La) 20 / 18 / 15; Mint Lounge (La) 24 / 11 / 11; Manchester · 23:00 (Az) 12 / 10 / 10; 30 (La) 20 / 18 / 15; Gorilla (La) 24 / 11 / 11; ● In transit (Az) 12 / 10 / 10; Updated 2m ago (Az) 12 / 9 / 10; Private wedding (La) 22 / 19 / 20; Lake District National Park (Az) 12 / 10 / 10; + (In) 11 / 9 / 10; – (In) 11 / 9 / 10; UK · 8 pins · 120 mi radius (Az) 12 / 9 / 10; Expand view (Az) 12 / 9 / 10
- **Form.** [ 001 ] (Az) 12 / 10 / 10; Book the act (Az) 12 / 9 / 10; Let's make your night unforgettable (La) 43 / 35 / 22; Replies within 24 hrs (Ar) 15 / 12 / 11; Free, no-obligation quote (Ar) 15 / 12 / 11; Covers 120 mi from Manchester (Ar) 15 / 12 / 11; Kai Mercer (Az) 16 / 13 / 12; DJ · Live band (Az) 12 / 10 / 10; £1,200 (La) 20 / 19 / 20; from / event (Az) 11 / 9 / 10; ★★★★★ (In) 15 / 12 / 12; 42 bookings (Az) 12 / 9 / 10; Event date (Az) 12 / 10 / 10; dd / mm / yyyy (Ar) 15 / 12 / 12; Event type (Az) 12 / 10 / 10; Wedding… (Ar) 15 / 12 / 12; Your email (Az) 12 / 10 / 10; you@email.com (Ar) 15 / 12 / 12; Check availability (Az) 13 / 11 / 11
- **Testimonials.** [ 002 ] (Az) 12 / 10 / 10; What clients say (Az) 12 / 10 / 10; Honest feedback from people who booked (La) 32 / 26 / 22; Real words from couples, planners and venues across the North West. (Ar) 16 / 13 / 12; IK (Az) 16 / 13 / 11; S&T (Az) 16 / 13 / 11; P&S (Az) 16 / 13 / 11; “ (La) 54 / 46 / 38; ★★★★★ (In) 14 / 12 / 12; “Our dance floor was packed from the first song to the last. Absolutely made the wedding.” (Ar) 30 / 16 / 15; Sarah & Tom (Az) 15 / 12 / 11; Bride & Groom (Ar) 13 / 11 / 10; Book now (Az) 13 / 11 / 11
- **Footer.** Kai Mercer (La) 20 / 20 / 17; Let's make your night unforgettable. (La) 39 / 34 / 25; About (Az) 16 / 14 / 11; Shows/coverage (Az) 16 / 14 / 11; Top Tracks (Az) 16 / 14 / 11; Pricing (Az) 16 / 14 / 11; Media (Az) 16 / 14 / 11; Enquiries (Az) 16 / 14 / 11; Repertoire (Az) 16 / 14 / 11; Reviews (Az) 16 / 14 / 11; Book now (Az) 13 / 12 / 10; © 2026 Kai Mercer (Az) 12 / 10 / 8; A JustPay Product (Az) 12 / 10 / 8

**7. Frame measures the sections start from.**
- **Header.** Gutter 44 / 37.8 / 30.18. Bar: links 28 apart (24.1 at 768), Book now 135.3 x 46 (116.34 x 39.59), `Menu` 54.88 x 27.76 with a 1 px rule. Name line-height 96.1 %. Enquire button 244.5 x 46 / 210.33 x 39.59 / 195 x 37.24.
  Photograph with its frame 521 x 629 / 668 x 407 / 311 x 301. Strip 101 / 108.8 / 176.86 tall. Crosshair 110 x 1 by 1 x 37 at 633.59, 144.49, opacity .7, 1440 alone.
- **390, where it is another composition:** bio photograph on top; media bar 342 x 80.2 with no barcode; repertoire search on its own row, cells 199 x 75.55; pricing card 342 x 504; calendar strips 345 x 107; map travel card 342 x 234 and
  panel 342 x 621 (rings 605 / 395 / 204); form card 342 x 339 with the promises in one column; quote card 342 x 535 over a tile row 64 tall; footer circle 67.

**Widening checklist.** One pattern misses most sites. Per section, grep all of: `'Backline'` (27 lines in `data.js`, 38 in `EncoreBuilder.jsx`), `Backline: ` (310 and 6: the `in`, `chars` and hint rows), `s.v1 && s.backline` and `s.backline && s.v1` (4 and 5 in
`EncoreSection.jsx`), and **`|| s.backline)` (6), four of which are the shared arms that dispatch pricing, the repertoire, the gallery and the map to the own trees**, with the pinned bar's two (`PinnedOwnRow`'s gate and the root's `bleed`). By name: `tracksSeed`, `mediaCueOf`, `gigsSeed`, `FOCUS_RING`, `TESTI2_MARK_EMS`, `STAT_EMS`,
`FORM2_PRICE_EMS`, `FOOT2_EMS`, the `BL2_*_POS` constants, `titleFitK`'s list, the header `avatar`'s `in`, `MenuPanel`, `PinnedOwnRow`.

**Verified.** Written down first: only Lattice `arch=1` and the header at `arch=5` may move. Two-server digest against `8c4af39`, canvas and `&live=1`: 1,470 renders each, 1,436 identical, and the 34 that differ are exactly those (the media at 1440 alone; the video
nowhere). Cap, reach and seed diff over ten templates: four Lattice changes, the header's `navMode` seed and the footer's design row, its `statement` and Seal select unread at design 1 until section 12. `npm run build` passes. The four setup cards open and publish; card 2 was walked whole:
every bar, menu, footer and button link lands, the form refuses and fills, no sideways scroll at 390. Cards 3 and 4 log React style warnings in the editor's console; the old commit logs the same (layout 1's plan, *Learned on session 12*: a `background` shorthand beside `backgroundImage` on one root, so a new root should not mix the two).
The footer's seat was read on mixed pages: design 0 is `#111111` and design 1 `#262626` / `#111111` / `#262626` whatever page it stands on.

### For the user (session 0)

- **Card 2 looks unfinished until its sections are drawn**: the old placeholder in the new colours, teal on orange in places. That is expected.
- **The footer designs are named *Dotted disc* and *Thin circle*** in the layout picker. Say so if you want other words.
- **The footer's statement cannot be edited, nor its seal hidden, on card 2 until section 12**, because those two settings are not yet offered for the second design. Both still show.
- **Some colour picks are ties** (testimonials, pricing, form): two colour schemes give the same ground and nothing in the frame decides. It can only show in small nested details.
- **Section numbers will read 001 to 005 down the page**, not the frames' repeats, and move when sections are added, removed or reordered (your call 5).
- **The bar carries nine links** where the 1440 frame draws five, and 390 keeps *Book now* beside `Menu` (your call 4).
- **The header's portrait slot goes** in section 1, since the frame has none; the 144 px avatar set on 2026-12-10 was for the placeholder.
- **The same four pictures appear many times down the page**, as in the frames.
- **Two of QA's questions still wait on the BA**, and touch this layout too: *Live band* or *Live act* under the form's name (JP-228), and what a player that has not played shows (JP-245).

### Settled in section 1 — the header (2026-12-23)

On `lattice-layout-2`, uncommitted, over session 0 (also uncommitted, so the digest's baseline was `8c4af39` plus session 0's own diff). Two calls, both taken as recommended: **the open menu** is the header's teal with near-black
Azeret Mono capitals; **the name** stands one word to a line when it has two words, and wraps as it fits when it has three. Record: `notes/templates.md`, *Lattice · layout 2 · The header*, and `notes/nav.md`, *Lattice · layout 2*.

**Readings.** (1) The photograph's turn is `rotate(-2deg)` in CSS. (2) The strip's text is `#F2F2F2` and the pills `#FAFAFA`. (3) The 768 picture is cut from the file's top, and a `FOCUS` row is ruled out (session 0, 5), so the header has a crop map
of its own, `HEADER_FOCUS`, which the crop editor reads too. (4) Azeret Mono's cell at the frames' 5 % tracking is 0.7em, not 0.65.

**Measured.** Roots 899.9 / 1024.0 / 860.0. Against the 1x exports the copy, buttons, photograph, crosshair and strip stand within 2 px. The exception is the display face: about 2 % narrower than the frame's (`Mercer` ends 13 px short at 1440).
At 390 `The face of the act` takes two lines where the frame takes three.

**Verify.** Two-server digest, ten themes, 1,470 renders on the canvas and 1,470 live: **12 move, Lattice's header at `arch=1` and `arch=5`**, three widths, both sides. The cap, seed and reach diff: Lattice's header rows alone.
Three widths of long names, one word, one long word, accents, Cyrillic, Japanese, a long line under the name, emptied fields, no photograph, no Location, 0 and 3 links, and every field at its cap at once, in prose and in `W`: no sideways scroll, the hero grows and the strip stays under the photograph. `reach.mjs 5` (`ONLY=header.`) agrees with every `in` row;
`limits.mjs` `--check` and `--seeds`: 0. `inline-probe` 9 slots a width, `photo-probe` 1 slot (`--check`, `--blank`, `--drop`), `focus-probe --prime` 10 controls at three widths, `photo-aspect`: all PASS.
`page-check.mjs Lattice 1` (the published tab at 1440 and 390): every bar and menu link scrolls to its section, no errors. `vite build` passes. The open menu, the pinned bar and its drop-down's list were read in the harness (`&live=1`, `&stuck=`).

**The two checks left open were run in section 2's session (2026-12-23), on a local dev server; both pass and nothing needed a fix.**
- **The published tab by keyboard, 1920 / 1440 / 768 / 390**: 42 / 42 / 34 / 34 Tab stops, all on screen, each with a ring but the placeholder repertoire's search box, whose ring is its wrapper's by `index.css` (read, not seen drawn).
  Enter opens the menu, focus goes to `Close`, Escape closes it and focus is back on `Menu`. The pinned bar comes on a real scroll, its drop-down opens and closes the same way, tabbing it does not move the page, and `#pricing` lands
  within 0.5 px of its foot. The strip spans 0 to 1920. One of six walks at 1440 tabbed to the header at the top instead of the pinned bar; five repeats did not, and the cause was not proved (most likely Tab before the bar had come).
- **The crop editor on the 768 header**: opens on the drawn crop (`50% 0%`); Apply untouched leaves the seed; a 4 px nudge gives `50% 12.94%` and reopens there.

### For the user (section 1)

- **The crosshair disappears when the copy reaches it** (a long Location or availability line, or a long name with a long line under it). My call, by the rule you chose for Headliner's arrow.
- **A single word of about 20 letters or more breaks inside itself**, because no title goes below half its size (your rule of 2026-11-18, on every template).
- **390 shows Book now beside Menu**, where the frame draws Menu alone. Both are 28 px tall, the frame's height: small for a thumb. The main button is 37.
- **The bar carries nine links** where the 1440 frame draws five.
- **The availability line is grey on teal at about 4.4 : 1**, the frame's own colours, just under the usual 4.5.
- **A Japanese name shrinks to half size before it wraps**, since it counts as one word. Your call for Backline was to wrap at full size; that covered its headings, and no template's header does it.
- **Stacked accents can touch**: the frame's tight lines let a cedilla meet the accents of the line under it.
- **The place note does not follow the events map**: its `120 mi` is typed, as on the other templates.

### Settled in section 2 — the bio (2026-12-23)

On `lattice-layout-2`, uncommitted, over session 0 and section 1 (the digest's baseline was a copy of the tree with both). Four calls, all taken as recommended: **the heading may take one line more than the frame** (two at 1440 and 768, three
at 390); **the crosshair goes when the copy reaches it** (within 20 px); **with fewer than three rows, 1440 keeps them at the foot**; **Han, kana and Hangul headings wrap at full size**. Record: `notes/bio.md`, *Lattice layout 2*, and
`notes/templates.md`, *Lattice · layout 2 · The bio*.

**Readings.** (1) The photograph's left edge slants at all three widths, not at 1440 alone, by 12 % of its width. (2) A crosshair stands right of the label at 1440, the header's own mark; this file had missed it. (3) The label and numerals are
`#C4542C`, not the scheme's orange, and the lines `#161616`; both are read off `s.onScheme` (5's and 3's `box3`).

**Measured.** Roots 856.0 / 1228.9 / 918.0 (856 / 1228.99 / 917.99). All 33 inks stand within 3 px of the 1x exports but the heading's right end, 4 to 5 px short: the display face, as in the header. The row block's ink is 1 to 2 px high at 1440.

**Fields.** `eyebrow`, `heading` and `kinds` joined design 1; `tag`, `para1`, `credit`, `cta` and the four identity keys left it. `IDENTITY_CHARS.bio` has explicit Lattice rows, `null` at index 1 and otherwise what `specAt` resolved before.
Caps: label 48, heading 24, row title 20, row line 112 (`limits.mjs bio --themes=5 --designs=1 --extra-lines=heading:2,kinds.sub`; `--check` needs the same flags).

**One fault found and fixed**: accented capitals (`ÇÑ`) and Japanese stand taller than the frame's capitals and crossed the crosshair's foot, so a heading that holds them and reaches the mark hides it too.

**Verify.** Two-server digest, ten themes, 1,470 renders on the canvas and 1,470 live: **6 move, Lattice's bio at `arch=1`**, three widths, both sides. The cap, hint, reach and identity-cap diff: Lattice's bio rows alone. The section numbers (`eyebrowNo`) of a pure layout-1 page, a pure layout-2 page and both mixes are what they were: the bio takes none. Nineteen content states at three widths
(every field at its cap in prose and in `W`, a long word, Cyrillic, Japanese, typed line breaks, each field emptied and all, 2 / 1 / 0 rows, a blank row, no photograph, unclamped copy): nothing leaves its box, no sideways scroll.
`reach.mjs 5` (`ONLY=bio.`) agrees with `in`; `limits.mjs` `--check` and `--seeds`: 0. `inline-probe` 8 slots a width with no ledger row, `photo-probe` 1 slot (`--check`, `--blank`, `--drop`), `focus-probe --prime` 8 controls at
three widths, `photo-aspect`: all PASS. The published tab at 1920, 1440, 1280, 1180, 1024, 768, 390 and 360: the pale band reaches both window edges, no sideways scroll, no errors. `page-check.mjs Lattice 1`: every bar and menu link
lands. `npm run build` passes.

### For the user (section 2)

- **The label and the numerals are about 4 : 1 on the pale ground**, the frame's own colours, under the usual 4.5 for the small label (10 px on a phone).
- **The rows' lines are 11 px on a phone**, the frame's size.
- **The crosshair goes once the label passes about 34 letters**; the label itself holds 48. It also goes when a tall heading (accents, Japanese) reaches it. The second half is my call.
- **One very long word shrinks the heading to fit its line**, with no smallest size: 23 letters set at about 19 px on a phone, where the seed is 47. Headliner's layout 2 does the same.
- **The numerals follow the rows' order**: remove the first and the next becomes `01`.
- **On a card-2 page the genre tags have no box to edit them in**, because neither this bio nor the header prints them. The tags are kept and come back with a layout that does. The same is true of the last three templates' layout 2.
- **The heading's end is 4 to 5 px short of the frame**, the stand-in display face again.

### Settled in section 3 — the media (2026-12-23)

On `lattice-layout-2`, over `86c3a1e` (the digest's baseline). Three calls, all taken as recommended: **track 03 rests lit** (card, middle photograph and row) on the sample list, track 01 on an artist's own; **the long titles stay at
every width**, with the 390 numeral column narrowed from 87.02 to 79.5 so `(Original Mix)` and `Manchester` hold a line each; **`#161616` is the dark ground of the whole head and fan at 768 and 390**, where the 768 frame steps to `#111111` under
the head. Record: `notes/media.md`, *Lattice · layout 2*, and `notes/templates.md`, *Lattice · layout 2 · The media*.

**Readings.** (1) A crosshair stands behind the fan at every width, and a small dot grid over the list's right; this file had neither. (2) The narrow head carries a faint teal light at the top right, sampled off the exports. (3) The card's bars are all
ink with one orange tick as the playhead, not a two-colour fill. (4) The lit square is white at 1440 and grey (`#C6C6C6`, a literal: no scheme holds it) in a white rim narrow. (5) The rest of the nested colours are read off `s.onScheme`, since the seat turns between widths and they do not.

**Measured.** Roots 804.2 / 1673.0 / 1412.3 (804.34 / 1673.24 / 1412.3). Laid beside the 1x exports by eye, the blocks, cards, rows and squares stand where the frames' do. The headings end short of the frame's (about 6 px at 1440 and 390, 10 at 768): the display face, as in the header and bio.

**Fields.** `listLabel`, `listHeading` and `totalLabel` joined, and `eyebrow` and `countLabel` took design 1 beside design 0. Seeds: `MEDIA2_LATTICE` in `COPY2.media`, which also woke the number (`EYEBROW2_NO`) and the list label's (`vm.secEyebrow.no`).
Caps: label 31, heading 23, tag over the track 30, list label 40, list heading 13, the counter's two words 18 (by hand; the probe reads 44 / 42), track title 26, its line 33, the artist's name 23
(`limits.mjs media --themes=5 --designs=1 --upright --extra-lines=tracks.title,tracks.sub`; `--check` needs the same flags). **`tracks.title` is 26 at layouts 1, 3 and 4 too** (17 before): a first edit stores the long seeds for every layout, as on Headliner and Backline.

**Photographs.** `SEEDS.Lattice.layouts[1].rowArt.media`: the fourth, the hero, the portrait, the fourth, the bio. Tracks 2, 3 and 4 are the frame's fan. With four pictures for five tracks one pair must meet, round track 05.

**One fault found and fixed**: the dot grid was unmounted when long copy reached it, which moved its siblings and made `limits.mjs` read a false failure; it now hides by `visibility`, as the bio's crosshair.

**Verify.** Said first: only Lattice's media at `arch=1` would move, six renders. Two-server digest: Lattice whole (147 renders on the canvas, 147 live) and the media of the other nine templates (108): **those 6 move and nothing else**. **The section numbers**: no later layout-2
section prints one yet, so a card-2 page shows `001` alone; on a page that mixes layouts, a layout-2 media is counted, so the layout-1 sections under it read as on a pure layout-1 page (`eyebrowNo` in node). The cap, hint, reach, seed, identity-cap and ledger diff (76,155 rows, ten themes): Lattice's media rows alone.
Nine content states at three widths (0 / 1 / 2 / 8 tracks, no photographs, labels emptied two ways, every line long or in `W`, Cyrillic, Japanese): nothing leaves its box. `reach.mjs 5` agrees with `in`; `limits.mjs` `--check` at layout 2 and `--seeds`: 0.
`--check` at layouts 3 and 4 fails twice on the artist's name (13 and 31); the baseline fails the same two. `inline-probe` 12 slots a width, 5 ledgered; `photo-probe` 3 slots (`--check`, `--blank`, `--drop`), 2 ledgered; `focus-probe --prime` 22 controls at three widths; `photo-aspect`: all PASS.
**The player** (`&live=1`, three widths, real clicks): the middle photograph plays track 03 and pauses it, a row plays its track and turns the fan to it, the end goes on to the next, the bars and the clock follow. On the published tab `page-check.mjs Lattice 1` starts a track and every bar and menu link lands, no errors;
at 1920, 1440, 1200, 1000, 768 and 390 no sideways scroll, and the narrow grounds reach both window edges. `npm run build` passes.

### For the user (section 3)

- **The published player rests at `0:00 / 0:00` over track 03** until a visitor presses play. The canvas shows the frame's `1:38 / 4:55`. This is QA's JP-245 question, still with the BA. **A phone has no progress mark at all**, because its frame draws no barcode.
- **The labels are 7 to 9 px at 1440**, the frame's sizes, and smaller again on the editor's canvas. The orange `Featured` is about 4 : 1 on its card, under the usual 4.5.
- **Emptying the first label takes both numbers away**: the section then has no number, so the list's label reads `● Popular` alone.
- **The dot grid is drawn whole**, where the frame cuts its last column, and **it disappears when a long list label or heading reaches it**. My call, by the crosshair's rule.
- **The list's label repeats the section's number** (`001`), as you chose; the frame prints `007`.
- **A track title may now hold 26 letters on Lattice's other layouts** (17 before). Layout 1 fits it on two lines on a phone; layouts 3 and 4, still placeholders, cut it with `…`.
- **The artist's name is cut at 23 letters in the player card** (the page's own name is not): a phone's line holds no more beside the release.
- **While track 05 plays, the same photograph stands on both sides of the fan**: there are four pictures for five tracks.
- **The fan and the rows cannot be reached by keyboard**, as on the last four templates' layout 2.
- **With fewer than five tracks, 1440 keeps the list at the foot of its column**; with six or more, the heading and the fan move down, since both columns end level. The other templates do the same.

### Settled in section 4 — the video (2026-12-23)

On `lattice-layout-2`, over `68de183` (the digest's baseline). Three calls, all taken as recommended: **a video on a layout-1 page draws the new tree too**; **the 768 thumbnails show the whole face**, a centred cover; **the other four templates'
behaviour**, whole (every video but the stage's in the list, three and no Follow on a phone, a pressed row moves onto the stage and plays, the time bar on the canvas alone). Record: `notes/video.md`, *Lattice · layout 2*.

**Readings.** (1) The keyline round every picture is `#111111` on `#111111`: an inset, drawn as padding. (2) The barcode's pitch is 5 px at every width, two of white and three off. (3) The first 768 row's picture is 158 × 90 where the other three are
156 × 93: all four take the three's. (4) At 390 `View all ›` stops about 12 px short of the rule's end, an import's fixed gap: ours stands on the margin. (5) The 390 byline's own box is two lines tall, and ours wraps into it.

**Measured.** Roots 902.3 / 1061.8 / 1108.0 (902 / 1061.9 / 1108.05). Ink against the 1x exports at three widths: within 2 px everywhere but the display lines, which end 3 to 7 px short (the stand-in face, as in sections 1 to 3), and the 390 `View all` above.

**Fields.** `avatar`, `listHeading` and `followCta` joined at design 1. `VIDEO2_LATTICE` in `COPY2.video`, whose row also brings the five sample videos and the two row columns. Caps: the row's title 40, release line 41, views line 34, length 8, heading 19, View all and Follow 16,
the artist's name 48. Three ledger rows. **Photographs**: `video`, `avatars.video` and `rowArt.video` in `SEEDS.Lattice.layouts[1]`; none needs a crop. **`LatticeBracket2`** is the frames' bracket button, for pricing, the form and the footer.

**One fault found and fixed**: with no photograph, the initials on a phone touched the play square; they stand higher now.

**Verify.** Said first: only Lattice's video at `arch` 0 and 1 would move, six renders a side. Two-server digest, ten themes, 1,470 renders on the canvas and 1,470 live: **those 12 move and nothing else**. The cap, reach, seed, hint and ledger diff: Lattice's video rows, and the
wording of two shared ledger notes. Sixteen content states at three widths (0 / 1 / 2 / 3 / 6 videos, every cap filled, all `W`, Cyrillic, Japanese, accents, labels emptied, no photographs, YouTube pictures, no embeds): nothing overlaps or leaves the root.
`reach.mjs 5` agrees with `in`; `limits.mjs` `--check` at layout 2 and `--seeds`: 0 (layout 4 fails two at 390, and so does the baseline). `inline-probe` 22 slots a width, 1 ledgered; `photo-probe` 2 slots (`--check`, `--blank`, `--drop`); `focus-probe --prime` 29 controls at three widths;
`photo-aspect`: all PASS. The published tab at 1920, 1440, 1180, 1024, 768, 390 and 360, and a layout-1 page at 1440, 768 and 390: no sideways scroll, no page error; Enter on a row puts it on the stage; Follow and View all open the channel in a new tab; every stop is ringed; with no YouTube link
the section is not there. **The player was mounted with the right address and not seen playing**: this machine's hosts file blocks YouTube's addresses, so Headliner's video fails here the same way. `page-check.mjs Lattice 1` and `npm run build` pass.

### For the user (section 4)

- **Nobody has watched a video play in it yet.** The machine it was built on blocks YouTube (`/etc/hosts`); the mount is the shared one, untouched. One press on a published page settles it.
- **The row titles are 11 px and the lines under them 10 to 12**, the frame's sizes, and smaller again on the editor's canvas.
- **The stage and the last row show the same photograph** on the sample, as the frame does: there are four pictures. Real videos bring their own.
- **A short list leaves the right column empty at 1440**, since the player keeps the frame's height. The other templates do the same.
- **The list heading holds 19 letters**, fewer than the other templates' 22 to 27: the wide face fills a phone's line beside `View all`.
- **On a phone the line under the title wraps** (`… 8.1K / VIEWS`), where the frame lets it run off the edge.
- **`View all` ends on the margin on a phone**, where the frame stops it 12 px short.
- **The sample's followers, views and lengths are sample copy.** Pasting a link clears them, and nothing fills them in from YouTube but the title and the channel.

### Settled in section 5 — the repertoire (2026-12-23)

On `lattice-layout-2`, over `a9d6f3c` (the digest's baseline). Three calls, all taken as recommended: **the search hint stays at the site-wide .45** (3.0:1, the frame's 3.4:1); **`All` stands first and lit**, where the frame draws three chips with `Wedding` lit; **a long
title wraps to a second line**. Record: `notes/repertoire.md`, *Lattice · layout 2*.

**Readings.** (1) The lit chip has no border, no radius and no square; the others have all three. (2) `Wedding` at 9 px is the import's fault: one size, 13. (3) The table is wider than the text column at every width, and past the page at 768 and 390. (4) The nodes hold no cross,
so none was drawn. (5) A song's length is not drawn, so it gets a ledger row and no cap.

**Measured.** Roots 904.4 / 859.8 / 653.9 (904 / 860 / 654). Ink against the exports at three widths: within 1 px, but the display lines, which end 1 to 5 px short (the stand-in face, as in sections 1 to 4), and the 768 hint, 3 px longer.

**Fields.** `REPERTOIRE2_LATTICE` in `COPY2.repertoire`, whose row also brings the twelve songs. Caps: heading 47, title 29, artist 25, three tags a song. One ledger row, one `FOCUS_RING` row.

**Verify.** Said first: only Lattice's repertoire at `arch` 1 would move, three renders a side. Two-server digest, ten themes, 1,470 renders on the canvas and 1,470 live: **those 6 move and nothing else**. The cap, reach, seed, hint and ledger diff: Lattice's repertoire at design 1.
Seventeen content states at three widths, canvas and live (0 / 1 / 4 / 7 / 11 / 12 / 60 songs, every cap filled, all `W`, Cyrillic, Japanese, accents, 36 tags, no tags, no heading, titles alone, artists alone): nothing overlaps or leaves the root. **Live, the block's height and the pager's
place hold on every page**: on all six of 60 songs, and on a last page of two songs, seeded and at the caps, at three widths. A chip, a search and a search with no match answer by mouse and by keyboard, and every stop is ringed. `reach.mjs` (its repertoire probes) agrees with `in`; `limits.mjs` `--check` and `--seeds`: 0. `inline-probe`, `photo-probe` (`--check`, `--blank`, `--drop`; it has no
photograph) and `focus-probe --prime`: all PASS. The published tab at 1920, 1440, 1180, 1024, 768, 390 and 360, with a playable video above it and without: no sideways scroll, no gap, no page error. `page-check.mjs Lattice 1` and `vite build` pass.

### For the user (section 5)

- **The chips move a little when one is picked**: the lit chip loses its small square, as the frame draws it, so the ones between it and the last pick shift 13 to 15 px.
- **The sample shows a short pager**, `← 1 2 →`, standing from the left: twelve songs make two pages. The frame's `1 2 3 … 20` appears with a real list.
- **Titles are 11 px and artists 10 to 11 px on tablet and phone**, the frame's sizes.
- **The search box's dark edge hardly shows** on this ground (`#111111` on `#262626`), as drawn.
- **A title holds 29 characters here and 17 at Lattice's other layouts**, so a long one can be cut when the layout changes. The panel keeps it whole.
- **A song makes three chips at most**, one fewer than this layout allowed before, and the same as Lattice's others.
- **The table's lines stop at the page's column** wherever the window is wider than it (past 1440, and between 768 and 1180), and 9 px inside the page at 1440, as drawn.
- **Small targets on a phone**, as drawn: the chips are 27 px tall and the pages 32.

### Settled in section 6 — the gallery (2026-12-24)

On `lattice-layout-2`, over `742dd1c` (the digest's baseline). Four calls, all taken as recommended: **the play square stands only while a YouTube link is set**; **a picked tile wears a near-black ring inside** (4 px, 3 at 768); **the sample is the frame's five seats**, bio,
bio, hero, portrait, alt; **the corners follow the frames**, the large photograph round at 1440 alone. Record: `notes/gallery.md`, *Lattice · layout 2*.

**Readings.** (1) The large photograph is round 20 at 1440 and square at 768 and 390, while the tiles are round 20 at both. (2) `View list ✕` runs 3 px past its column at 1440: the import's, not copied. (3) Every crop is a centred cover, so no crop key was needed.
(4) The placeholder's `IDENTITY_CHARS` cap at design 1 (the name, 26) is gone, since this layout prints no name.

**Measured.** Roots 806.97 / 569.97 / 437.98 (807 / 570 / 437.99). Ink against the exports at three widths: within 2 px, but the heading's right end, 2 to 5 px short (the stand-in face, as in sections 1 to 5).

**Fields.** `GALLERY2_LATTICE` in `COPY2.gallery`. Caps: small line 25, heading 18, tag 23, label 10. One `PHOTO_HEAD` row, no `INLINE_OFF` row. Four hints reworded for Lattice (photos, small heading, gallery caption, YouTube link), which its other layouts show too.

**Verify.** Said first: only Lattice's gallery at `arch` 1 would move, three renders a side. Two-server digest, ten themes, 1,470 renders on the canvas and 1,470 live: **those 6 move and nothing else**. The cap, reach, seed, hint and ledger diff: Lattice's gallery at design 1 and the four hints.
The section numbers, by simulation on both trees: the same on a pure layout-1 page, a pure layout-2 page and both mixes; the gallery takes none. Seventeen content states at three widths, canvas and live (0 / 1 / 5 / 7 / 12 photographs, an emptied first slot, both with and without a link, every cap filled,
all `W`, Cyrillic, Japanese, accents, emptied fields): nothing overlaps or leaves the root. One fault found and fixed: a one-word heading dropped its last letter, because it was fitted beside the sample label and not the widest one. Live at three widths: a tile picked and given back by click, Enter and Space; the viewer opens on
the pick, steps, wraps, answers the arrow keys, and shuts by the cross, Escape and a press outside, with focus back on the label and the page unmoved; the video mounts in the large seat, a tile takes the seat back, and with no web origin the square is a link out. **The player was seen to mount, not to play**: this machine
blocks YouTube. `limits.mjs` `--check` and `--seeds`: 0. `inline-probe`, `photo-probe` (`--check`, `--blank`, `--drop`), `focus-probe --prime` and `photo-aspect`: all PASS. The published tab at 1920, 1440, 1180, 1024, 768, 390 and 360, between the repertoire and pricing: no sideways scroll, no gap, no page error.
The gallery probes of `reach.mjs` agree with `in` (the whole script was not run). `page-check.mjs Lattice 1`: no errors, and the same kinds of browser warning as the old commit. `vite build` passes. The viewer
reaches all seven photographs, skips empty slots, and holds seven of twelve; its keyboard ring lies on the near-black, 3 px off the button.

### For the user (section 6)

- **The picked tile's ring is quiet on the sample photographs.** It is 6.2:1 on the orange, the number you were given, but a median of 1.2 to 1.7:1 against the photographs' own dark edges, so it reads as a dark rim. A pale ring inside would stand out more on dark pictures and less on light ones.
- **The tag's white type is 2.67:1** on its lighter orange, at 9 to 11 px, as drawn. Near-black type there would be easier to read.
- **The first tile repeats the large photograph** in the sample, so pressing it changes nothing but the ring.
- **`MTV` shares its box with layout 1's numbered label** (`Media`): a word typed at one layout shows at the other.
- **The heading holds 18 characters and the label 10**, in the frames' wide faces; layout 1's heading holds 16. What is past them is cut on the page and kept in the panel.
- **A long Japanese, Chinese or Korean heading makes the section taller** (27 px for a third line at 768), the rule Backline's layout 2 took.
- **The gallery and pricing are one unbroken orange**, as drawn, so nothing marks where one ends.
- **The viewer is drawn by no frame**: near-black, with the play square's pale buttons. Tab past its last button goes on to the page behind it, as in every template's viewer.

### Settled in section 7 — the pricing (2026-12-24)

On `lattice-layout-2`, over `d1a0079` (the digest's baseline). Four calls, all taken as recommended: **a row of every package's name under the highlights, from two packages up**; **the shown name is a solid near-black box, the others outlined with no small square**;
**the tag stands on the Featured package alone**; **the heights are minimums**. Record: `notes/pricing.md`, *Lattice · layout 2*.

**Readings.** (1) The first highlight's words run into its padding at 1440, an import fault, not copied. (2) The bolt exports empty, being an emoji there. (3) The 390 card's orange glow cannot be seen on the orange ground, so it is not drawn. (4) The card's edge `#3D3D3D` is in no scheme.
(5) The label's number has a fixed width in the frames (58.81 / 43.61 / 49), wider than its text at 1440 and 768.

**Measured.** Roots 802.96 / 860 / 898 with one package (803 / 860 / 898), 916.1 at 390 with the three names. Ink against the exports with one package, on the final tree: within 2 px (the highlights' words within 1), but the display face, 2 to 13 px short on the heading, the name and the price (the stand-in, as in sections 1 to 6),
the first highlight (above), and the 768 button's arms, 4 px wider.

**Fields.** `PRICING2_LATTICE` in `COPY2.pricing`; `eyebrow`, `badgeRing` and `perks` widened, `images`, `note`, `featsLabel` and `sub` dropped. Caps and ledger in the notes. Three hints reworded for Lattice (packages, badge text, highlights); the packages' one shows at its other layouts too.

**Verify.** Said first: only Lattice's pricing at `arch` 1 would move, three renders a side. Two-server digest, ten themes, 1,470 renders on the canvas and 1,470 live: **those 6 move**. The parallel run also showed one Headliner render on the canvas and 90 of Paperback's and Headliner's live, by a sub-pixel or a web font's load;
run again one server at a time, all 441 of those two templates' renders are identical (Paperback live, Headliner canvas and live). The cap, reach, seed, hint and ledger diff: Lattice's pricing alone.
**The section numbers**, by simulation: a pure layout-2 page reads media 001, pricing 002, and 003 is the next one's; pricing on layout 2 in a layout-1 page 005, as before; emptying a label or deleting the media moves the count back; pricing moved over the media reads 001.
Fifteen content states at three widths, each package shown in turn (0, 1, 2, 3 and 6 packages, every cap filled, all `W`, Cyrillic, Japanese, every field emptied, no rating, no count, a price of words, a range): nothing leaves the root, meets the card or reaches the crosshair, and a pick moves no height. Fourteen more, canvas and live, compared line by line (both sets of caps again, three packages with every other word emptied, and each field emptied alone): 84 renders, no overlap.
Live at three widths: a name picked by click, Enter and Space, focus kept, no box's width changed; near-black rings on the orange and a pale one on the card; the canvas has no control. The published tab at 1920, 1440, 1180, 1024, 768, 390 and 360: flush between the gallery and the calendar, no sideways scroll, no page error,
and the button lands the form under the pinned bar. The editor's inline box lies on the turned name. `limits.mjs` `--seeds`: 0; `--check --extra-lines=perks#`: 0. The published calendar and form print the same prices, at the same sizes and heights, as the old commit's. `inline-probe` 21 slots a width, `focus-probe --prime` 44 controls at three widths, `photo-probe` (no photograph): all PASS.
`reach.mjs 5` (`ONLY=pricing`) agrees with `in`. `page-check.mjs Lattice 1`: no errors. `vite build` passes.

### For the user (section 7)

Decided without asking; each can be reopened.

- **The package list starts at £1,200 for the Wedding Set on a card-2 page**, as on the four templates before it. If the calendar there is switched to layout 4, it offers the same packages.
- **The 390 card's orange glow is not drawn**, since it cannot be seen on the orange ground, and **the bolt is drawn flat** in the words' colour, where the frame has an emoji.
- **The first highlight's box is about 8 px wider than the frame's at 1440**: there the words run into the box's right edge, so ours is padded evenly.
- **The tag is the ground's own orange**, as drawn, so it reads as a notch cut from the card's corner more than as a label on it.
- **Small type follows the frames**: the label is 8 px at 768, and the card's copy 9 to 11 px at 768 and 390.
- **The card is mostly empty with four features**, as drawn. It holds eleven at the frame's height; a twelfth cannot be printed.
- **With no packages** the card is a short strip saying `No packages yet.`, and the section keeps its height, so there is a wide empty orange under it.
- **A heading holds 31 characters here** and 42 at layout 1; one typed longer there is shortened here, with the full copy kept in the panel.
- **The 1440 crosshair keeps clear of the copy**: long copy makes the section taller, where the frame would let it run over the lines.
- **The price unit is small and dim** (80 % of the pale), as drawn.

### Settled in section 8 — the calendar (2026-12-24)

On `lattice-layout-2`, over `a297409` (section 7, the digest's baseline). Four calls, all taken as recommended: **the last four templates' behaviour** (a click picks and the orange follows, a second unpicks, the arrow opens the form, the tabs are links); **at 390 the strip a visitor tapped gains a 35 px arrow**, at rest the frame's picture;
**the heading may take one line more than the frame's** (3 / 4 / 4), the heights being minimums; **booked and past strips at .52**, small labels too. Record: `notes/calendar.md`, *Lattice · layout 2*.

**Readings.** (1) The frames' picked strip has no border and is about 2 px shorter; ours are one height. (2) At 1440 the two labels stand a line above the heading's foot; kept. (3) The tabs are 13 and 12 px in boxes cut for one size; ours are 12.6. (4) The price's ink ends about 4 px short of `From`'s, being left-aligned in a box that ends on the same edge; ours are right-aligned on that edge.
(5) The arrow is Inter's thin one, traced as `thin`. (6) The heading's box at 768 is 506 for 520.8, or our narrower face sets the sample on two lines.

**Measured.** Roots 861.3 / 836.9 / 699.0 (861.1 / 837 / 699.04). Ink against the exports within 3 px, but the price (above), the display face (the heading 12 / 8 / 6 px short, the stand-in, as in sections 1 to 7) and the tabs' right end at 1440 (4 px: ours reach the margin).

**Fields.** `CAL2_LATTICE` in `COPY2.calendar`; `eyebrow` and the three tabs widened, `prompt` dropped. Caps and ledger in the notes. Three hints reworded for Lattice (heading, section label, the arrow's name); the heading's shows at its other layouts too.

**One fault found and fixed**: at 390 an unpicked strip kept its price against the edge (`padding` beside `paddingRight`). The live walk now compares every text's place before a pick and after the unpick.

**Verify.** Said first: only Lattice's calendar at `arch` 1 would move, three renders a side. Two-server digest, one server at a time, ten themes, 1,470 renders on the canvas and 1,470 live: **those 6 move, nothing else**. The cap, reach, seed, hint and ledger diff: Lattice's calendar alone.
**The section numbers**, by simulation on both trees, none moved: a pure layout-2 page counts pricing 002, map 003, the calendar printing none, its label typed or emptied; the calendar alone on layout 2 in a layout-1 page is not counted, so the map there reads 006 for 007, as before; the calendar alone on layout 1 in a layout-2 page is 003 and the map 004.
Twenty-six content states at three widths, canvas and live, each live one again after a pick (0, 1, 4, 8 and 9 dates, booked, past, no date, no kind, no price, neither, `From` alone, a price of words, a range, every cap filled, all `W`, Cyrillic, Japanese, every field emptied): no text leaves the root or its strip, meets the arrow or other text; the checker flags copy past the caps, as it should.
Mouse and keyboard at three widths: a pick by click and Enter, an unpick by a second click and Space, focus kept, no height moved; 11, 11 and 5 stops (6 after a pick), each ringed; the canvas has no control. The published tab at 1920, 1440, 1180, 1024, 768, 390 and 360: flush between pricing and the map, no sideways scroll, no page error,
and the arrow, Packages and Enquire land their sections under the pinned bar. `limits.mjs` `--check` and `--seeds`: 0. `inline-probe` 19 slots a width, 1 off; `focus-probe --prime` 21 controls at three widths; `photo-probe` (no photograph): all PASS. `reach.mjs 5` (`ONLY=calendar`) agrees with `in`. `page-check.mjs Lattice 1`: no errors, its warnings the headless browser's WebGL ones alone. `vite build` passes.

### For the user (section 8)

Decided without asking; each can be reopened.

- **A kind holds 12 characters**, where the last four templates hold 15 to 18: that is one line at 390 in this wide mono. `Corporate event` is shortened.
- **On a phone, tapping a strip with a long kind or a price range moves its weekday left** by up to about 25 px, so the word stays whole. Short ones, the sample's included, do not move.
- **A phone prints no `From`**, as drawn: `From £1,200` reads `£1,200` there.
- **Small type follows the frames**: the kind is 10 px at 390, and `From` 10 px elsewhere at 75 % (4.3:1 on the orange, a little under the 4.5:1 guideline).
- **All strips are one height**, so the last strip stands 2 px lower than drawn at 1440.
- **With no dates** one dark strip says `No dates yet.`, and the section is short (about 460 at 1440).
- **3 / 4 / 4 heading lines hold for ordinary words.** At the 55-character cap, several long words in a row take 5 or 6 lines at 390 and the section grows (821 at the worst measured). Nothing overlaps.
- **A heading holds 55 characters here** and 25 at layout 1; one typed longer than 25 here is shortened if the calendar is switched to layout 1, with the full copy kept in the panel.

### Settled in section 9 — the map (2026-12-24)

On `lattice-layout-2`, over `4b70aba` (section 8, the digest's baseline). Four calls, all taken as recommended: **the last four templates' behaviour** (it rests on Private wedding, a row or a pin features its gig, the zoom, Venue link and the arrows with a tickets link alone on the published page, a pager from the sixth gig, computed pins and miles); **the colours as drawn**, the low contrasts too;
**a long venue takes two lines** inside its row; **the heights are minimums, the 768 map card reaches the right margin, and *Willing to travel to* keeps one line at 1440 and the frame's two at 768**. Record: `notes/map.md`, *Lattice · layout 2*.

**Readings.** (1) The raster under the map is flat: the grid and both roads are `#C4C4C4`, the roads cross at the box's centre, the rings are true circles at every width, and the pins stand on Midcentury's shares. (2) The frames type 8 pins against five gigs, `100 mi` beside `120 mi radius`, and *Lake District National Park*; ours are the page's own numbers and town.
(3) The two `↗` are Inter's, Medium after a venue and Regular after *Expand view*: one drawing.

**Measured.** Roots 900.15 / 859.97 / 1291.41 (900 / 860.02 / 1291.12). Ink against the exports within about 1 px in height; the display face runs up to 5 px short, the stand-in, as in sections 1 to 8.

**Fields.** `MAP2_LATTICE` in `COPY2.map`; `listLabel`, `chipLabel` and `status` widened, `terms`, `homeCaption` and `venueCaption` dropped. Caps and ledger in the notes. Five hints of Lattice's own (small heading, travel card tag, both buttons, map label). `limits.mjs` names Lattice in the two fitted tiles' floor and in the rows it writes.

**Verify.** Said first: only Lattice's map at `arch` 1 would move, three renders a side. Two-server digest, one server at a time, ten themes, 1,470 renders on the canvas and 1,470 live: **those 6 move, nothing else**.
**The section numbers**, by simulation: a pure layout-2 page counts pricing 002, map 003, form 004, and the form 003 with the map's label emptied or the map gone; the map alone on layout 2 in a layout-1 page is 007 and the form 008, its label emptied 007; the map alone on layout 1 in a layout-2 page is 003 and the form 004. Against the old tree one thing moved: with a layout-2 map that prints its label, every numbered section after it counts one more (on a layout-1 page the form 007 to 008, the testimonials 008 to 009).
Twenty-six content states at three widths, canvas and live (0, 1, 2, 5, 6 and 12 gigs, sold out, past, linked, one linked, no date, no town, no time, none of them, no venue, every cap filled, all `W`, long words, Cyrillic, Japanese, every field emptied): no text leaves its box or meets other text, no sideways scroll.
Live at three widths: every row and pin by mouse, two rows by Enter and Space with the focus handed on, no height moved, and **every node back where it stood after each pick was undone**; the zoom's six steps by mouse and one by key; 16 stops, each ringed; three pages of twelve gigs at one height; the canvas has no control.
The published tab at 1920, 1440, 1180, 1024, 768, 390 and 360: flush between the calendar and the form, no sideways scroll, no page error. `limits.mjs` `--check` and `--seeds`: 0. `inline-probe` 38 slots a width, 3 off; `focus-probe --prime` 53 controls at three widths; `photo-probe` (no photograph): all PASS. `reach.mjs 5` (`ONLY=map`) agrees with `in`. `page-check.mjs Lattice 1`: no errors. `vite build` passes. The project has no lint script or config, so none was run.

**The form below is still the placeholder**, which paints near-black over its orange seat, so the one continuous orange shows once section 10 is drawn.

### For the user (section 9)

Decided without asking; each can be reopened.

- **Longer copy is shortened with `…`, at every width**: a venue holds 32 characters, a town 15, a time 11, a month 5 and a day 3 (what the round badge holds on a phone). The full copy stays in the panel.
- **On the published page at 768, with no tickets link on any gig**, *Venue link* is left out and the left column ends about 45 px above the map card's foot. With a link on any gig the space is kept, so a pick moves nothing.
- **The badges' shape follows the place in the list**, square then round, so a gig's badge can change shape when another is picked.
- **The pager is our design**: the frames have five gigs and draw none. It is the repertoire's, in near-black on the orange.
- **With no gigs** the map card says `No dates yet.` beside the travel card, and the left column under it is empty orange.
- **Small type follows the frames**: 9 px labels at 768 and 390, some at 75 to 80 %.

### Settled in section 10 — the form (2026-12-24)

On `lattice-layout-2`, over `c1cd018` (section 9, the digest's baseline). Three calls, all taken as recommended: **the hints in the boxes at the frame's 61 %** (`--ph: 0.614`, 5.1:1); **a refused box in burnt orange `#C4542C`, 3 px, with the reason under it in near-black**;
**growth goes down, clear of the crosshair**: the card is centred up to four boxes, held 24 under the crosshair's foot from five, and the band grows from six; heights are minimums. Record: `notes/form.md`, *Lattice · layout 2*.

**Readings.** (1) The card's shadow is the ground's own orange at 30 %, so it cannot be seen and is not drawn. (2) The frame's `DJ · Live band` is not seeded: the line is the page's Kicker. (3) The frame's `[ 001 ]` is the page's own count here, 004.

**Measured.** Roots 888 / 717.8 / 621.4 (888 / 716.97 / 622.09). Ink against the exports within about 1 px at 1440 and 390, up to 1.6 at 768, where the hints stand about 1.3 high; the display face runs about 2 % narrow (the heading ends some 11 px short at 1440), the stand-in, as in sections 1 to 9.

**Fields.** `FORM2_LATTICE` in `COPY2.form`; `photo2` and `eyebrow` widened to design 1, `note` left to design 2. Every cap measured, in the notes; no ledger row. Four hints reworded for Lattice (portrait, stage photo, small heading, boxes). `limits.mjs` names Lattice in the price's floor. `LatticeBracket2` gained `as` / `tagProps`.

**Verify.** Said first: only Lattice's form at `arch` 1 would move, three renders a side. Two-server digest, one server at a time, ten themes, 1,470 renders on the canvas and 1,470 live: **those 6 move, nothing else**. The cap, seed, hint and ledger diff: Lattice's form at design 1 and the hints.
**The section numbers**, by simulation: a pure layout-2 page counts map 003, form 004, testimonials 005, and the testimonials 004 with the form's label emptied or the form gone; the form alone on layout 2 in a layout-1 page is 008 and the testimonials 009, its label emptied 008; the form alone on layout 1 in a layout-2 page is 004 and the testimonials 005; the testimonials alone on layout 1 after it 005, the label emptied 004. The published page prints `[ 004 ]`.
Thirty content states at three widths, canvas and live (one to eight boxes, every cap filled, all `W`, Cyrillic, Japanese, every field emptied, no address, blank photographs, the longest name beside the longest price): no text meets other text or the crosshair, no sideways scroll. Unbroken runs of `W` break inside themselves, and a hint too wide for its box ends in `…`.
Live at three widths: a refusal by mouse, Enter and Space puts focus on the first refused box with its reason under it, and the boxes keep their height; correcting clears it and everything stands as before; the date masks; the mailto carries the three answers; a filled form sent by mouse and Enter, *Write another* by mouse, Enter and Space, with focus handed on; **every node's inline style and box back as it stood** after a refusal, a correction, a send and *Write another*; four stops, each ringed; refused with 1, 4, 5, 6 and 7 boxes; with no address an inert span; no `<form>`; the canvas has no control.
The published tab at 1920, 1440, 1180, 1024, 768, 390 and 360: flush under the map on one unbroken orange, flush over the testimonials, the card the same size at 1920 as at 1440, no sideways scroll, no page error. A replaced photograph is centred, the seeded one 14 % down.
`limits.mjs` `--check --extra-lines=who.kicker` and `--seeds`: 0. `inline-probe` 15 slots a width, `focus-probe --prime` 20 controls at three widths, `photo-probe` (`--check`, `--blank`, `--drop`) 3 slots at 1440 and 1 at 768, `photo-aspect`: all PASS. `reach.mjs 5` (`ONLY=form.` and `ONLY=who.`) agrees with `in` and `IDENTITY_READS`; the fields it does not probe were typed into one by one, canvas and live, and agree too (the two photographs at 1440 alone). `page-check.mjs Lattice 1`: no errors, no warnings. `vite build` passes.

### For the user (section 10)

Decided without asking; each can be reopened.

- **On a card-2 page the panel's *Kicker* (the act type) now stops at 30 characters**, because it stands beside the price on the form's card. At 390 a long one takes a second line.
- **A long name beside a long price takes up to three lines at 390**, and two at 1440.
- **The price holds 10 characters and its unit 18.** The unit alone could hold 21; it gave up three so the name keeps its room.
- **At 1440 the card moves a little when its height changes**: about 9 px up when a box is refused, and about 47 px lower for the shorter sent panel, since it stays centred. Tablet and phone only grow down.
- **The crop editor opens the left photograph centred**, not 14 % down as the page draws it. *Apply* with nothing moved keeps the page's crop, as on Midcentury's layout 2.
- **The name on the card is cut at 24 characters**; the full name stays in the panel and elsewhere on the page.
- **An emptied button reads `Book now`**, as Paperback's layout 2 does.
- **A 50-character hint ends in `…` at 390** when its letters are wide.
- **The space bar does not send a filled form**, only Enter or a press: once filled, the button is a plain link, on every template tried. Not changed here, since it is the shared code's.
- **Small type follows the frames**: 9 and 10 px labels at 768 and 390.
- **The map and the form are one unbroken orange**, as drawn, so nothing marks where one ends.

### Settled in section 11 — the testimonials (2026-12-24)

On `lattice-layout-2`, over `ea1d0a8` (section 10, the digest's baseline). Four calls, all taken as recommended: **the rail and Book now behave as Headliner's and Backline's** (the tiles are the only control, the card opens on Sarah & Tom while the reviews are samples, one review draws no rail);
**the current tile is as drawn** (near-black round a pale square, and at 390 the wider one, so widths change on a tap and no height does); **the quote keeps its size and heights are minimums** (it shrinks only for one word wider than the card);
**Book now is the solid pale box, `LatticePill2`**: this section's prompt named `LatticeBracket2`, but all three frames draw a solid box. Record: `notes/testimonials.md`, *Lattice · layout 2*.

**Readings.** (1) The frame's `[ 002 ]` is the page's own count here, 005. (2) The 1440 quote paragraph alone carries an explicit variable mode, which changes nothing it paints. (3) The 1440 quote's text box runs about 2 px past the card's room, so its first line ends on `made`: the card's right padding gives those 2 px up.
(4) The heading's measure is 840 and 680, not the frame's 860 and 716: the display stand-in runs about 2 % narrow, and at the frame's measure `booked` came up onto the first line. The 390 measure is the frame's.

**Measured.** Roots 878.24 / 832.84 / 902.92 (877.98 / 833.03 / 903.01). Ink against the exports within about 1 px at the three widths (the most is the 1440 tiles' initials, about 1 high); the heading ends some 8 px short of each side at 1440, the stand-in, as in sections 1 to 10.

**Fields.** `TESTI2_LATTICE` in `COPY2.testimonials`; `eyebrow` widened to design 1. Every cap measured, in the notes. Two `INLINE_OFF` rows, three `INLINE_HEAD`. Three hints written for Lattice (the line over the heading, reviews, stars). `latticeArt.jsx` gained `LatticeStar`, one star of a typed run.
`vm.quotes[].wordEms` has a design-1 arm for Lattice, in Figtree Bold's ems over `unbrokenRuns` (Archivo Regular sets 0.74 to 1.02 of it); the layout-1 arm now says `d !== 1`.

**Verify.** Said first: only Lattice's testimonials at `arch` 1 would move, three renders a side. Two-server digest, one server at a time, ten themes, 1,470 renders on the canvas and 1,470 live: **those 6 move, nothing else**. The cap, seed, hint and ledger diff: Lattice's testimonials at design 1 and the hints.
**The section numbers**, by simulation: 005 on a pure layout-2 page, with the form on layout 1, and with the testimonials themselves on layout 1; 009 for the testimonials alone on layout 2 in a layout-1 page; 004 with no form. A typed label counts as the seed does, and with the reviews moved above the form an emptied one takes the form from 003 to 002. The published page prints `[ 005 ]`, 004 without the form.
Thirty-two content states at three widths, canvas and live (0, 1, 2, 3, 5, 6, 7, 8 and 12 reviews, no name, no role, no quote, every cap filled, all `W`, Cyrillic, Japanese, a long address, every field emptied): no text meets other text, no sideways scroll. Unbroken runs of `W` break inside themselves.
Live at three widths: every tile by mouse, Enter and Space, uneven reviews among them, with **no height moved and every tile's inline style back as it stood**; four stops, each ringed; the canvas has no control.
The published tab at 1920, 1440, 1180, 1024, 768, 390 and 360: flush under the form and over the footer, no sideways scroll, no page error. **Book now** lands on the form, the calendar without it, pricing without either, and is plain text with none of the three.
`limits.mjs` `--check` and `--seeds`: 0, with no flags. `inline-probe` 7 slots a width, `focus-probe --prime` 17 controls at three widths, `photo-probe` (no photograph): all PASS. `reach.mjs 5` (`ONLY=testimonials.`) agrees with `in`, and `ONLY=who.` finds no identity copy here. `page-check.mjs Lattice 1` and `vite build` pass.

### For the user (section 11)

Decided without asking; each can be reopened.

- **Book now falls back to pricing** when the page has neither a form nor a calendar. That is the shared rule on every template; the question I asked named only the first two.
- **The heading's measure is a little narrower than the frame's** at 1440 and 768, so it breaks before *booked* as drawn. With the real display face the frame's own measure would do.
- **The heading holds 41 characters**, two lines at 390. Forty-one of the widest letters take a third.
- **One very long unbroken word shrinks the whole quote**, as the call says: a full web address sets it at about 7 px on a phone, and a review of nothing but `W` is unreadable.
- **From six reviews the 390 tiles take a second row**, where the last ones are wider than the first.
- **Fifty stars fit, but wrap to three rows at 390.**
- **Emptying the small line drops its number too**, and any section moved below counts one less.
- **Small type follows the frames**: the role is 10 px and the name and button 11 px at 390.

### Settled in section 12 — the footer (2026-12-28)

On `lattice-layout-2`, over `1f8f649` (section 11, the digest's baseline). Four calls, all taken as recommended: **the links and Book now behave as Headliner's and Backline's** (two columns read down, first half then second; an odd count gives the first column the extra; one link is one column; with none Book now stands alone; ten make five rows; no socials; Book now goes to the form, else the calendar, else pricing, else is plain text, and goes when emptied);
**the circle stays empty, with Show / Hide** (the Seal select, one stored value for both Lattice footers, which hides the 768 dot grid too; the dots are drawn whole); **heights are minimums**; **the statement keeps its size in the frame's measure** (longer copy takes more lines, only a single word wider than the measure shrinks it, Han, kana and Hangul wrap at full size; a long name first takes its rule's room, 120 px down to 24, then wraps beside the circle).
Record: `notes/footer.md`, *Lattice · layout 2*.

**Readings.** (1) Book now is solid at 1440 and 390 (`LatticePill2`) and bracketed at 768 (`LatticeBracket2`), read off the nodes. (2) The circle holds nothing at 1440 and 390: 100 and 67 px, a 1 px outline. (3) The 768 frame's dot box is 108 x 58 and its image cuts the seventh row; seven whole rows are drawn. (4) The copy ends 139, 220 and 238 px short of the main block's foot at 1440, 768 and 390, as the frames have it. (5) The credit stops about 9 px short of the right margin at 768 and 390 in the frames, an import artefact; it is set flush at every width.
(6) The statement's measure is 440 / 430 / 291.45 where the frames say 447 / 446 / 291: the display stand-in runs 2 to 3 % narrow, and `NIGHT` could climb to the first line.

**Measured.** Roots 504.1 / 781 / 699.7 (504.3 / 781.04 / 700.09), the statement three lines at every width, ink within about 1 px of the frames'.

**Fields.** `FOOTER2_LATTICE` in `COPY2.footer`; `statement` and `showBadge` widened to design 1; caps measured, in the notes. Two hints written for Lattice (links, seal). No ledger row and no new sign. `vm.footerWordEms` / `vm.footerNameEms` take a Lattice arm in `FOOT2_EMS`, over `unbrokenRuns`; layout 1's block is gated to `!foot2`.

**Verify.** Said first: only Lattice's footer at `arch` 1 would move, three renders a side; the digest's `page=2` render is `arch` 0, layout 1's, and must stand. Two-server digest, one server at a time, ten themes, 1,470 renders on the canvas and 1,470 live: **those 6 move, nothing else**.
Content states at three widths (0, 1, 3 and 10 links, everything emptied, the circle hidden, `W` and `M` runs at the caps, Cyrillic, Japanese, long names): no overflow, and heights only grow. A web address opens a new tab; a refused address, a row with no target and every row on the canvas carry no `href`.
The published tab at 1440, 1920, 768 and 390: every link and Book now, by mouse and by Tab and Enter, lands its section within 1 px of the pinned bar's foot, each ringed in the pale ink; no sideways scroll, no page error. **Book now** goes to the form, the calendar without it, pricing without both, and is plain text with none of the three, where the links to the deleted sections go too.
*Thin circle* picked on the pages of cards 1, 3 and 4 and *Dotted disc* on card 2's: the same heights and seats as on their own pages, at three widths.
`limits.mjs` `--check` and `--seeds`: 0, with no flags. `inline-probe` 11 slots a width, `focus-probe --prime` 20 controls at three widths, `photo-probe` (no photograph): all PASS. `reach.mjs 5` agrees with `in` for the footer. `page-check.mjs Lattice 1,0,2,3`: cards 1 and 2 clean; cards 3 and 4 publish without a page error, but the *editor* logs React warnings that mix `background` with its longhands. **A worktree at `1f8f649` logs the same four messages**; session 0 recorded them and their cause. `vite build` passes.
The cap, seed, hint and ledger diff over ten templates and four designs: Lattice's footer alone, its `statement` and `showBadge` reach, the five caps and two seeds at design 1, and the two hints, which are per template and so read on the *Dotted disc* panel too, the one change outside `arch` 1.

### For the user (section 12)

Decided without asking; each can be reopened.

- **A name longer than 30 characters is shortened on this footer**, where the *Dotted disc* one holds 39: at 390 it shares its row with the rule and the circle.
- **A link's label holds 17 characters** here, 19 on the *Dotted disc* footer.
- **Hiding the circle closes the top row up** at 768 and 390, so the statement rises; the band's height does not change.
- **The statement's measure is a little narrower than the frames'** at 1440 and 768, so it breaks as drawn. With the real display face the frames' own would do.
- **The credit stands flush with the right margin**, where the 768 and 390 frames leave about 9 px.
- **The small print is 8 px at 390**, as the frame has it.
- **The hints under *Links* and *Seal* now name both footers**, so they changed on layout 1's panel too. The footer itself did not.

### Settled in session 13 — the proofs (2026-12-28)

On `lattice-layout-2` at `9be8f05` (section 12, committed), `origin/main` `8c4af39` fetched first and an ancestor. The whole page on setup card 2 at theme 5, on a Vite server of the session's own (5213). **No fault was found and no source file was edited**, so no digest was needed.
Photo-probe ran alone, one run at a time; the others ran side by side.

| Probe | 1440 | 768 | 390 |
|---|---|---|---|
| `inline-probe --check` | 187 slots hit, 0 failing, 0 dead clicks, 4 paged, 81 off | the same | — |
| `focus-probe --prime --check` | 295 controls, 0 failing, 0 shared-line | the same | the same |
| `photo-probe` `--check`, `--blank`, `--drop` | 15 slots, 20 clicks, 0 failing; `--blank` appends 5 | 13 slots, 18 clicks, 0; 5 | — |
| `photo-aspect --check` | 9 slots, PASS | 7, PASS | 7, PASS |

- **By section**, inline slots: header 9, bio 8, media 12, video 22, repertoire 21, gallery 4, pricing 21, calendar 19, map 38, form 15, testimonials 7, footer 11, each its section's own count (the probe's own per-section lines count every node that opened a box, 197 in all; its total counts distinct slots). Focus controls: 10, 8, 22, 29, 46, 5, 44, 21, 53, 20, 17, 20.
  The photo slots off are four, through `PHOTO_HEAD`: the fan's two resting tracks and the gallery's photos six and seven. The form's two photographs are 1440's alone.
- **`limits.mjs <cat> --themes=5 --designs=1`, the flags**, the same for the measurement and `--check`:

  | Section | Flags |
  |---|---|
  | header | `--upright --extra-lines=availability,location,faceTitle,heroCta` |
  | bio | `--extra-lines=heading:2,kinds.sub` |
  | media | `--upright --extra-lines=tracks.title,tracks.sub` |
  | video | `--extra-lines=videos.desc` |
  | repertoire | `--extra-lines=heading,songs.title` |
  | gallery | `--upright` |
  | pricing | `--upright --extra-lines=perks#` |
  | calendar | `--extra-lines=heading,slots.price,slots.kind,dateLabel,availLabel` (`slots.kind` since the sweep's cap of 18) |
  | map | `--extra-lines=kicker,radiusLabel,travelTimeLabel,feeLabel,gigs.venue,gigs.city,gigs.time,travelTime,fee` |
  | form | `--extra-lines=who.kicker` |
  | testimonials, footer | none |

  `--check`: 0 failing in all twelve. `--seeds`: 0 over. The measurement (180 rows): 61 caps equal their measure, 51 stand below it, 67 are unseen at this layout, **none stands above it**.
  One row has no cap, the name in the calendar (`calendar.who.title`): its `Book Kai®` is composed, and the probe cannot see it. Tried by hand with a hyphenated 23-letter first name, 40 `W`s, Cyrillic and Japanese: the line wraps and nothing overflows (pictures looked at). At 768 the 23-letter name keeps one line and the tabs drop under it, 24 px taller; at 390 it takes two, 38 px taller; the `W`s take three and four, 64 and 76 px.
  The probe sees neither the price at 390 nor a tapped strip (section 8).
- **`reach.mjs 5`** (12,384 renders) agrees with every `in` row and `IDENTITY_READS`, but for rows whose probe cannot see them: `badgeMode=static` in the header and the bio at layout 1 (no ring to stop), the column probes against a whole-field row (`pricing.tiers.length`, `repertoire.songs.length`, `map.gigs.year` / `.soldOut`, `video.videos.desc` / `.meta` / `.length`), and the `tiers` probe, which has no field.
  **The 30 fields it has no probe for were checked by hand** at layouts 1 and 2, three widths, canvas and live: each moves exactly where its row says (`form.photo` and `photo2` at 1440 alone; Soundcloud, Instagram and TikTok when live). At layout 2 a gig's year and a sold-out gig draw nothing, and the panel offers no *Sold out* tick there.
- **The `specAt` fallback**: 6 specs still reach Pop's row: `repertoire.songs.length`, `repertoire.sets.mood`, `form.sub` and the bio's, form's and footer's `who.seal`. **Layouts 1 and 2 draw none of them.** 29 more name no row and resolve to no cap (the stamps, the footer's extra columns and guest list, `bio.refNo`, `media.cta`, `pricing.rateLabel`, `repertoire.countNote` / `.mostLabel`, the calendar's and pricing's seal), and no Lattice layout reads one.
- **Layout 1, whole again**: `inline-probe` 159 slots a width, 0 failing, 0 dead clicks, 16 paged, 39 off, the map marker's town `accepted`; `focus-probe --prime` 252 controls at each of three widths, 0 failing; `photo-probe` 16 slots and 19 clicks a width, `--blank` (7 appended) and `--drop`; `photo-aspect`: all PASS.
- **Turned pieces** (the real editor, Desktop and Tablet): the hover box lies on the header's photograph (2 degrees) and the fan's two outer cards (7) to 0 px, with the picture's own matrix; the inline box opens with the plan card's matrix (1 degree) on all its copy, and with the tag's own on `Most booked`.
- **`page-check.mjs Lattice 1,0,2,3`**: card 2 walked whole, every link landing, 0 px of sideways scroll at 390, 0 errors; card 1 clean; cards 3 and 4 publish, with the known React style warnings in the editor.
- **A resize replay** on cards 2 and 1 (eight device switches on the canvas, then the published tab over 37 widths, 360 to 1920 and back): every return visit has the same styles and boxes, no sideways scroll, no console error. Card 3 was the control: its known warnings were caught, so the replay does see them.
  At widths where the spare room is odd (769, 391 …) the sections stand up to 3.6 px shorter, which fits a stage 1 px narrower (worked out from the heights, not measured); no line breaks differently.
- **Not observed**: touch, a screen reader, YouTube playing.

### For the user (session 13)

- **Nothing failed and nothing was changed.** The page is as section 12 left it.
- **A very long first name makes the calendar a little taller.** `Book Maximiliana-Bartholomew®` takes two lines on a phone, and on a tablet the tabs drop under it.

### The sweep — the record (2026-12-28)

*(On `lattice-layout-2` at session 13's `4d19094`, committed before the start. `origin/main` `8c4af39`, fetched first and again before the build, is an ancestor. Two Vite servers of the sweep's own, 5241 on the working tree and 5242 on a
worktree at `4d19094`, and static servers on 8941 and 8942 for the two builds. The walks are scratch scripts, not committed.)*

**The four decisions**, asked first: 1 **raise the cap** (built); 2 **a pale line inside the ring** (built); 3 keep the frame's white; 4 leave the header's Japanese, Chinese and Korean names.

**What was built.**
- **Decision 1.** `slots.kind` holds **18** at this layout, for 12. It measures 20 (the phone; 65 at 768, 208 at 1440); real phrases of 14 to 18 letters take one line at 1440 and 768 and two at 390, at rest and tapped, beside one price or a range, and no height moves.
  The one exception found is 18 unbroken `W`s beside a price range on a tapped phone strip: 22.8 px taller.
- **Decision 2.** The picked tile's near-black ring has a 2 px pale line inside it (`LT2_GALLERY`'s `line`). Looked at at 1440 and 768: clear on the orange and on the photographs.
- **A fault the sweep found: a pale hairline round the front fan card's lower corners** in the media. The grey ground an empty card needs showed from under the photograph at the rounded corners. A card with a photograph now paints no ground; one without keeps it.
- **Proofs.** The two-server digest for decisions 1 and 2 (1,470 renders a side on the canvas and 1,470 live, all ten templates): **0 differences**, as foretold, since the seeded kinds are short and the ring needs a pick. For the hairline (the media, 12 canvas and 12 live): the six
  layout-2 renders alone, as foretold. `limits.mjs --check` for the calendar (with `slots.kind` in `--extra-lines` now), the gallery and the media, and `--seeds` for all twelve: 0. `inline-probe` (calendar 19, gallery 4, media 12 slots), `focus-probe --prime` (21, 5 and 22 controls a width), `photo-aspect` and
  `photo-probe` for the gallery and the media, `--blank` and `--drop` too: PASS.

**1. The published page, setup card 2**, at 1440, 768, 390 and 1920, with the video dropped and with five playable rows. No console error and no sideways scroll; the browser logs one warning about the video's frame (`allow` beside `allowfullscreen`), as on every template.
- **Heights** at 1440: 900 · 856 · 804 · 904 · 807 · 803 · 861 · 900 · 888 · 878 · 504 (the video 902); at 768: 1024 · 1229 · 1673 · 860 · 570 · 860 · 837 · 860 · 718 · 833 · 781 (1062); at 390: 860 · 918 · 1412 · 654 · 438 · 916 · 699 · 1291 · 621 · 903 · 700 (1077). Every join is flush.
- **Links.** The bar's nine, `Menu`'s nine, *Book now*, the in-page links (18; 12 at 390, 13 with a date tapped) and the pinned bar's all land within 0.5 px of the bar's foot. The pinned bar is 70.95 / 62.58 / 48.72 tall, and tabbing through it never moved the page.
- **Controls.** The media's cards and rows play and pause; every video row mounts one YouTube embed; chips, search, an empty search and the pager; the gallery's video, tiles and viewer (arrows, wrap, Escape, *Close*, backdrop, focus handed back); pricing's names; the calendar's strips; the map's rows,
  pins, zoom and Google Maps links; the review tiles. The form refuses an empty email with the focus on the box, and a filled one builds its mailto, shows the sent panel and comes back. A filtered song list is shorter than the full one (904 at 1440; `Festival` 625, no match 410), as on the other four card-2 pages of this file, measured beside it; nothing else changes a height.
- **Keyboard: 65 stops at 1440 and 1920, 57 at 768, 47 at 390; with a playable video 70, 62 and 51. Every stop is ringed and on screen.** The bar's links, *Book now* and *Enquire about a date* take the browser's own ring.
- **Resizes** (20 widths from 1921 to 360 and back): the same height on every return. The edges were scanned at 360, 391, 769, 1181, 1441 and 1921: no strip of the page's ground shows.
- **Against the frames**, all twelve sections side by side at 1440, 768 and 390: no difference but those in *Open calls* and the hairline above.

**2. Mixed pages**, published at the four widths: each section on layout 2 in a layout-1 page, each on layout 1 in a layout-2 page, two pages that alternate, three reordered, a video on a layout-1 page, both footers. 28 pages, 1,552 checks, 0 failing. Every join is flush and full width, no line shows across a seam,
and the section numbers rise on every page. A layout-1 enquiry form counts and prints nothing, so the number after it is skipped, as on layout 1's own page.

**3. The setup modal and the pickers.** Card 2 shows the page it opens. Every section's layout menu was opened: the layout-2 thumbnail is the fitted section, the footer offers *Dotted disc* and *Thin circle*, the video its two layouts. Some small signs are drawn large there: the menu's own svg rule, on every template.
Cards 1, 3 and 4 publish eleven sections each with every control answering; cards 3 and 4 log the React `background` warnings known since session 0.

**4. The docs.** `CLAUDE.md`, `README.md` (Paperback's *layout 1 only* line was out of date too), `plans/README.md`, `plans/CONVENTIONS.md`, `notes/templates.md` (an overview block and *The sweep*), `notes/calendar.md`, `notes/gallery.md`, `notes/media.md`, `notes/nav.md`, and `specAt`'s comment (six specs on Pop's row, twenty-nine on none).

**5. The refresh.** `npm run build` and `build:standalone` pass. The standalone file is **19,723,005 bytes, 123,641 more than the 19,599,364** it replaces: code alone, no new photograph. `published.html` is unchanged. Both were copied to the root.
- **The two-build digest** against the file it replaces, every template at Desktop, Tablet and Mobile (31 files a card): **cards 3 and 4 are byte-identical**, and card 2 differs in Lattice's three widths, the pass's own. Beyond those, a few text boxes differ by 0.1 px, on card 1 (Backline's tablet and phone) and card 2 (Headliner's
  and Backline's phone). Cards 1 and 2 were walked three times more on each build: it is rendering noise. Those four pages, and Paperback's and Midcentury's phone on card 2, come out more than one way from the old file alone; two variants came once from the new file only (Midcentury's tablet on
  card 1, Backline's phone on card 2), and they too are 0.1 px and nothing else. Lattice's own tablet varies the same way.
- **The shipped file**, served from the root: `page-check.mjs Lattice 1,0,2,3` publishes every card with no error, and the link and control walks pass on it.

**Not observed.** No video was seen to play. The external links were not followed. No real phone, no touch, no screen reader.

### For the user (the sweep)

1. **The hairline in the media was mended without being asked for** (above, *What was built*).
2. **A date's kind of 16 to 18 letters is shortened if the page is switched to Midcentury, Headliner or Backline**, which hold 15; what was typed is kept.
3. **A tapped date stays picked when a tablet page narrows to a phone**, and goes back to the resting one when the window crosses 1180, as every pick on the page does.
4. **The bar's links, *Book now* and *Enquire about a date* take the browser's focus ring**, as on Midcentury, Headliner and Backline.
5. **Filtering the songs shortens the section**, so the page below moves up (about 280 px for `Festival` at 1440, 490 when nothing matches). The four other layout 2s from this file do the same; holding the height would be one change for all of them.

## Open calls — everything the pass hands the user, in one place

Merged from every *For the user* list of sessions 0 to 13 (2026-12-28). Repeats are one line, and what a later session settled is left out. The numbers in brackets are the sessions. The lists themselves stay above as the record.

### Needs a decision — all four answered at the sweep (2026-12-28)

**1: raise the cap (built: 18). 2: a pale line inside the ring (built). 3: keep the frame's white. 4: leave it.** The questions stand below as they were asked; what the sweep adds is in *For the user (the sweep)*.

1. **A date's kind holds 12 characters (8)**, so `Corporate event` is shortened, where the last four templates hold 15 to 18. Measured at the sweep: 15 letters keep one line at 1440 and 768 and take two on a phone, and no height moves. Recommended: raise the cap to what two phone lines hold.
2. **The picked gallery tile's ring (6)** is near-black, 6.2:1 on the orange but 1.2 to 1.7:1 against the photographs' own dark edges, so it reads as a dark rim. Recommended: a thin pale line inside it. The other choices are to keep it, or a pale ring alone.
3. **The gallery's tag (6)** is white on light orange, 2.67:1 at 9 to 11 px, as drawn. Recommended: keep the frame's. Near-black would be about 7:1.
4. **A Japanese, Chinese or Korean name in the header (1)** counts as one word, so it shrinks to half size before it wraps; the page's headings wrap at full size. No template's header does otherwise. Recommended: leave it, and change every template's header together in a ticket of its own if it is wanted.

**Not asked, because Backline's sweep answered the same question (2026-12-23):** the long sample track titles stay, with a title's cap at 26 on Lattice's other layouts too (3); *Book now* goes to the form, else the calendar, else pricing (11, 12); the act type stops at 30 characters on a page with this form, two lines on a phone when the price beside it is long (10).

### To check before a real artist publishes

- **Samples that are ours (4, 7, 11):** the reviews, the video's followers, views and lengths, and the package list, which starts at £1,200 for the Wedding Set as on the four templates before it. Pasting a YouTube link clears a row's sample figures; only its title and channel are filled in.
- **Typed copy that follows nothing (1, 9):** the place note's `120 mi` does not follow the events map, and `In transit` stands on every gig.
- **The section numbers count the page (0, 3, 11):** 001 to 005 on the sample page, and they move when a section is added, removed or reordered. An emptied label gives up its number, and every numbered section below counts one less; the media's first label takes the number off its list label too.
- **On a card-2 page the genre tags have no box in the panel (2)**, because neither this header nor this bio prints them. They are kept, and come back with a layout that does.
- **`MTV` shares its box with layout 1's numbered label `Media` (6)**, so a word typed at one layout shows at the other.

### Where ours differs from the frames

- **The display face (all)** is a stand-in, about 2 % narrower than the frames' custom one: lines end 2 to 13 px short, and the footer's and the testimonials' measures are narrowed so their lines break as drawn (11, 12).
- **Header (1):** nine links where the 1440 frame draws five; 390 keeps *Book now* beside `Menu`.
- **Crosshairs and dot grids (1, 2, 3, 7, 10):** the header's, the bio's and the media's go when long copy reaches them; pricing's and the form's stay and the band grows. The dot grids are drawn whole, where the frames cut them.
- **Media and video (3, 4):** track 03 rests lit, not 01 (your call); the list's label repeats the section's own number (your call); `View all` ends on the margin on a phone, and the line under the video's title wraps there.
- **Repertoire (5):** `All` stands first and lit (your call); twelve songs make a short pager; the lit chip loses its small square, so its neighbours shift 13 to 15 px on a pick; past 1440 the table's lines stop at the page's column.
- **Gallery (6):** the play square needs a YouTube link (your call); the full-screen viewer is our design, and so are a picked tile's ring and the pale line in it; the first tile repeats the large photograph, as drawn.
- **Pricing (7):** the row of package names is ours, 916 tall for the frame's 898 at 390; the tag stands on the Featured package alone; the bolt is flat; the 390 card's glow, which could not be seen, is not drawn.
- **Calendar (8):** all strips are one height, so the last stands 2 px lower than drawn at 1440; on a phone a tapped strip gains an arrow (your call), and there is no `From`, as drawn.
- **Map (9):** the numbers and towns are the page's own; the pager, from the sixth gig, is our design; a badge is square or round by its place in the list, so it can change on a pick; the 768 map card reaches the margin.
- **Form (10):** the act type is the page's own Kicker; the sent panel is our design; at 1440 the card is centred, so it moves about 9 px up when a box is refused and about 47 px lower for the sent panel; the crop editor opens the left photograph centred, not 14 % down as the page draws it.
- **Footer (12):** the credit stands flush with the margin; hiding the circle raises the statement at 768 and 390.
- **Unbroken orange (6, 10):** the gallery and pricing are one band, and so are the map and the form, as drawn.

### Limits worth knowing

- **Shorter caps than at layout 1 or on other templates:** pricing's heading 31, for 42 at layout 1; the footer's name 30, for 39, and link label 17, for 19; the gallery's heading 18 and label 10; the video's list heading 19; the media card's artist name 23 and the form's 24; the map's venue 32, town 15 and time 11; the review heading 41. What is past a cap is cut on the page and kept in the panel.
- **Longer caps than at the other layouts:** a song title 29, for 17; the calendar's heading 55, for 25. One typed long here is cut when the layout changes.
- **At the caps some copy takes more lines (8, 9, 10, 13):** the calendar's heading, a long first name in `Book Kai®`, a long name beside a long price on the form's card.
- **One very long unbroken word shrinks its text (2, 11):** the bio's heading has no smallest size, and a full web address in a review sets the whole quote at about 7 px on a phone. In the header a single word of about 20 letters breaks inside itself instead (1).
- **Small type and faint colours, as drawn (1 to 12):** 7 to 9 px labels in the media at 1440, 8 to 11 px in most sections at 768 and 390; the search hint is 3.0:1 (your call), the availability line 4.4:1, the bio's label and numerals about 4:1, `From` 4.3:1.
- **Small targets on a phone, as drawn (1, 5):** the bar's two buttons 28 px, the chips 27, the pager 32.
- **Empty room (3, 4, 7, 8, 9):** few videos or tracks, few features, no packages, no dates and no gigs each leave the frame's room bare. At 768 with no tickets link on any gig the map's left column ends about 45 px early.
- **The media's fan and rows cannot be reached by keyboard (3)**, as on the last four templates. The gallery's viewer lets Tab go on to the page behind it, as every template's does (6).
- **Four pictures serve the whole page (0, 3, 4)**, as in the frames, so some meet: round track 05, and the video's stage and last row.
- **Several panel hints reworded for Lattice** also show at its other layouts (6, 7, 8, 12).

### Outside this pass

- **Two of QA's questions still wait on the BA (0, 3):** *Live band* or *Live act* under the form's name (JP-228), and what a player shows before it has played (JP-245; ours rests at `0:00 / 0:00` when published, and a phone has no progress mark at all).
- **The space bar does not send a filled form (10)** on any template tried: once filled, the button is a plain link, which only Enter and a press follow.
- **YouTube has not been seen playing (4, 6)**: this machine's hosts file blocks it. The player was seen mounted with the right address.

## The prompt for the sweep

```text
Lattice layout 2, the end-of-pass sweep.

Read CLAUDE.md, then plans/lattice/layout-2.md (all of it: this session collects every "For the user" list). Then
plans/backline/layout-2.md, "The sweep — the record", "For the user (the sweep)" and "Open calls", as the model;
plans/CONVENTIONS.md; and Lattice layout 1 and layout 2 in notes/templates.md.

Branch lattice-layout-2. Fetch origin/main first and say whether it is an ancestor. If session 13 is not committed yet, ask me
whether to commit it before you start.

1. Merge the "For the user" lists of sessions 0 to 13 into one "Open calls" section, as Backline's: needs a decision, to check
   before a real artist publishes, where ours differs from the frames, limits worth knowing, outside this pass. Leave out what a
   later session settled. Then ask me the ones that need a decision, the recommended answer first, and build what I choose.
2. The published page on card 2 at 1440, 768, 390 and 1920, with the video dropped and with playable rows: every link and its
   landing, the pinned bar, the menu, every control (media, video, chips, search, pagers, gallery viewer, plan names, dates, map
   rows and zoom, form refused and filled, review tiles), and a keyboard walk with every stop ringed. Compare each section with
   its frame once more. No sideways scroll, no console error.
3. Mixed pages, published: each section on layout 2 in a layout-1 page and the reverse, moved sections, a video on a layout-1
   page, both footers. Every seam is straight; look for gaps. The layout pickers' thumbnails and the setup modal's card 2.
   Cards 1, 3 and 4 publish. Their React warnings about background and its longhands (cards 3 and 4) are known since session 0.
4. Digest any source change against the commit before it, one server at a time, and say first which renders may move. Run again
   the probes of every section you touch, with the flags in "Settled in session 13".
5. The docs: CLAUDE.md (a Lattice layout-2 paragraph like Backline's; the lines that call layouts 2 to 4 placeholders, that say
   the proofs or the sweep are still to come, and the keyboard line with the walk's counts), notes/templates.md and the section
   notes, plans/README.md, plans/CONVENTIONS.md, README.md, and specAt's comment (6 specs on Pop's row, 29 on none).
6. Last: npm run build and build:standalone, copy index.html and published.html to the root, record the size and its growth over
   19,599,364 bytes in CLAUDE.md, and run the two-build digest against the root file it replaces: cards 1, 3 and 4 and the
   other nine templates must not move. Check the file served from the root.

Record it in the plan ("The sweep — the record", "For the user (the sweep)", Status). Do not commit or push until I ask. Finish
with what I should review and the commands to push and open the pull request, and stop.
```
