# Paperback layout 3 — section-by-section plan

The working checklist for fitting **layout 3 of the Paperback template** to its own Figma frames, from *JustPay — Batch 2*
(`ORILFywSzuadscu6RzskCW`). One unit per session, clearing context between units; git and this file are the memory.

**Status: closed 2026-12-31.** Session 0 and sections 1 to 3 on 2026-12-28, 4 to 9 on 12-29, 10 on 12-30, 11 (the footer), 12 (the proofs) and 13 (the sweep) on 12-31, with the root `index.html` refreshed.
Every section is fitted, on the composed row's wave. The footer is layout 2's *Statement*, corrected on both pages. What the sweep did is in *The sweep — the record*; what is left is in *For the user (the sweep)* and *Open calls*.

**This is the first layout-3 pass on a Batch 2 template**, and the first page since 2026-11-13 to stand its calendar beside the bio and the media at desktop.
**`Paperback<Cat>2` is the nearest precedent for the look and the mechanics; Retro's and Lime's layout 3 for the two-column page.**

**Read first, every session:** [`CLAUDE.md`](../../CLAUDE.md), then this file, then
- [`layout-2.md`](./layout-2.md): the section's own *Settled in section N* and its entry in *Open calls*; [`layout-1.md`](./layout-1.md) for any art a section reuses.
- [`../retro/layout-3.md`](../retro/layout-3.md) and [`../lime/layout-3.md`](../lime/layout-3.md), the section's bullets: what the live controls of design 2 do.
- [`../CONVENTIONS.md`](../CONVENTIONS.md), groups **A, B, F, G, K**.
- `notes/templates.md` (*Paperback*; *Paperback · layout 2*) and the section's `notes/<section>.md`. The header session also reads
  `plans/sticky-nav.md`, `header-nav.md` and `header-fit.md`; the calendar session `notes/calendar.md` on layout 3 (JP-043, JP-063, JP-064, JP-072).

Branch: **`paperback-layout-3`**, from `origin/main` `6608019`. Commit or push only when the user asks. The root `index.html` is refreshed at the sweep alone.

## Done means

- Every layout-3 section matches its frame as closely as possible at 1440, 768 and 390, and works when published: menu, pinned bar, player, filters, calendar, form, keyboard.
- At 1440 the bio and the media stand in the left column with the calendar beside them, on one wave field that starts behind the header.
- Setup card 3 is a fitted Paperback page. Cards 1, 2 and 4 do not move, and neither do the other nine templates. One exception, by user call: card 2's footer at 1440 (section 11).

## The Figma source

Masters: desktop `208:19778` (1440 x 8792.05), tablet `208:5348` (768 x 10324.26), mobile `208:7305` (390 x 8591.92). No block carries a variable mode, so each
seat is the block's own fill. Heights are the frames'.

| Section | 1440 | 768 | 390 | Ground |
|---|---|---|---|---|
| 1 Header | `208:20549` (900) | `208:5357` (1024) | `208:8053` (843.9) | lilac `#9982DE`, the wave field |
| 2 Bio | head `208:20611` / `20614`, cards `208:20619`–`20679`, Genres `208:20680` | head `208:5409` (173), cards `208:5416` (1046.4) | `208:8095` (126.2), `208:8102` (650.1) | the same |
| 3 Media | head `208:20704` / `20707`, player `208:20709`, list `208:20785`–`20863` | `208:5506` (521), list `208:5584` (859.5) | `208:8197` (351.5), `208:8279` (700) | the same |
| 4 Calendar | `208:20864` (431.3 x 777.2) | `208:5783` (860.4) | `208:7381` (572.4) | the same at 1440; its own wave at 768 and 390 |
| 5 Repertoire | `208:19782` (733) | `208:5671` (721) | `208:7309` (403.1) | indigo `#3B308F` |
| 6 Gallery | `208:19933` (909.1) | `208:5899` (860) | `208:7499` (648.3) | yellow `#FAED8F` |
| 7 Pricing | `208:19999` (1126) | `208:5965` (860) | `208:7557` (1348) | yellow |
| 8 Map | `208:20168` (916) | `208:6112` (993) | `208:7745` (700.1) | white |
| 9 Form | `208:20314` (660) | `208:6218` (765) | `208:7825` (662) | ink `#0B0B0B` under a photograph at 85 % and a black gradient, 78 % to 25 % |
| 10 Testimonials | `208:20404` (910) | `208:6307` (860) | `208:7910` (865) | white |
| 11 Footer | `208:20461` (504) | `208:6369` (781) | `208:7967` (700) | indigo |

The page's order at 768 and 390 is `PAGE_ORDERS[2]`'s; the frames draw no video.

**The composed row** (`208:20606`, y 900 to 3121.9): the left column 886.7 wide at x 49, the right 431.3 at x 959.7, 24 apart, 48.96 from each edge; the first line 96 under
the header. The left column is about 2,030 tall and the calendar 777.2.

**The wave field** is one curve at every width, and it is art we have: `PAPERBACK_WAVES` (layout 1's hero field, layout 2's squiggle) **turned a quarter**
anticlockwise. It is the same curve at every width, **stretched differently at each**: the turned boxes are 1.5004, 1.528 and 1.453 to 1, so it takes its own width and height at each (`PAPER3_WAVES`). Section 1 overlaid it on the frames' wave: at most 0.031 % of the pixels differ at any width. Indigo `#3B308F` at **41 %** on the lilac. Its boxes, turned, from the page's top left: 1440 `208:20548` 2057.54 x 3087.16 at (−309.62, 1.72); 768 `208:5356`
2411.03 x 3684.07 at (−822.51, 2.01); 390 `208:8052` 1937.73 x 2815.95 at (−775.68, −71.46). The narrow calendars draw it again in boxes of their own: 768
`208:5786` 1503.75 x 2255.75 at (−320, 2.26) from the wedge's top, 390 `208:7384` 1053.12 x 1579.12 at (−224, 1.88).

**The seams.** Five sections slant, `PaperbackWedge` at `PAPER2_WEDGE_H` (56 / 31 / 19, 1 px above the section), each in the ground of the section above it on the page:

| Seam | 1440 | 768 | 390 | Deep on the |
|---|---|---|---|---|
| repertoire's head | the wave field's own mask, 3034 to 3089 (`208:20544`) | mask, 3595.8 to 3626.3 (`208:5352`) | mask, 2693.1 to 2710.1 (`208:8048`) | left, **with the wave inside it** |
| calendar's head | none (it heads its column) | indigo `208:5898` | indigo `208:7495` | right |
| gallery's head | **indigo** `208:19971` | **lilac** `208:5964` | lilac `208:7529` | right |
| map's head | yellow `208:20277` | `208:6217` | `208:7824` | left |
| form's head | white `208:20403` | `208:6306` | `208:7909` | right |

Header to row, gallery to pricing, form to testimonials and testimonials to footer meet straight.

## The sections

Sizes read 1440 / 768 / 390, in frame px. The Caveat eyebrows are 30 / 26 / 21 with a four-point star before them unless a line says otherwise; heads are Bricolage ExtraBold at −3.5 %.

1. **Header**: a rounded photo card with a 3 px ink keyline (1396 x 856, r 40; 730.2 x 986.2, r 32; 359.6 x 813.5, r 28). The bar is a white capsule inside it, 1350 x 72 (326.3 x 46.5 at 390),
   wordmark 26 / 22 / 19, links Figtree Bold 15, a pink `Book now` on a 0/4 ink shadow. A pink ring seal, `NEW MIX • EVERY MONTH` round a note (118.4 at 1440), two sparkles, and the name card at the foot: 639.4 x 300.3 / 683 x 260.8 / 321.4 x 202.9 on a pink offset 10 / 8.6 / 6.9,
   holding a Caveat line, the name (100 / 84 / 49), four chips, `Book now` and `Listen`.
2. **Bio**: `km bio` (26 / 26 / 20) and `Reads the room.` (72 / 52 / 36) in yellow; three stacked cards (blush −15°, cyan +7°, a white pass −3°, 408.4 x 475.2) with a slot, a round photograph
   in a yellow ring, the name, three chips, `all access` and an ink pill; a small vinyl seal; then a pale-yellow *Genres* card (886.7 x 152.1) of six chips.
3. **Media**: `top tracks`, `Five worth your ear` (56 / 52 / 36); an indigo player (886.7 x 215 / 716 x 215 / 342 x 130.4) on a hard ink offset with 40 pink bars and time marks; then `popular`, `Top tracks`,
   the vinyl doodle and a counter over five ruled rows, the lit numeral in ink and its disc pink.
4. **Calendar and the composed row**: `Book me` (40 / 44 / 32) in yellow over a white card on a pink offset (382.1 x 545.6 / 708 x 674.4 / 332 x 410): the day's numeral, the month, seven columns of round days, a legend, a full-width pink
   pill. The session also draws the wave field over the header and the whole row, and proves the sticky cell.
5. **Repertoire**: `repertoire`, `Curated sets` (52 / 45 / 36) in white and a line at the right (1440 alone); three tilted set cards (−1.5° white, +1° yellow, −1° cyan), four songs each and `View full set →`; two cards at 768 and one at 390 with two arrow discs. A purple blob at the foot of the narrow bands.
6. **Gallery**: `media`, `Gallery` (56 / 43 / 39), `15 photos`, the note seal, and a mosaic with a 3 px keyline: seven tiles at 1440 and 768, four at 390.
7. **Pricing**: `pricing`, `Four ways to book this act` (52 / 38 / 36), a line, a `Duo / Trio / Band` switch and a note chip; four turned rows (1342 x 165, ±0.5°) with an icon, name, line, two features, price and `Enquire`. The vinyl seal at 768 and 390.
8. **Map**: `gigs & travel`, `Where I'm playing` (52 / 45 / 30), three chips, five ruled gigs with a date tile and `Tickets →` (three at 390), `See all gigs` at 1440, and the drawn cyan map (659 x 724 / 716 x 228.5 / 349.9 x 193).
9. **Form**: `available 2025 / 2026`, `Book Kai for your event` (64 / 55 / 45) in white over the photograph, a line, a dimmed vinyl seal, and a white card (431 x 364 / 716 x 251.9 / 342 x 163, +1.5°) with the price, stars and three boxes.
10. **Testimonials**: `testimonials`, `Experiences.` (48 / 41 / 34), an indigo rating card on an orange offset and five quote cards in white, yellow, white, cyan and blush.
11. **Footer**: layout 2's *Statement*, already mapped (call 3). The session checks it on this page (the links, the pill, the seam under the testimonials) and draws nothing new.

Then **12 Proofs** (`inline-probe`, `focus-probe`, `photo-probe`, `limits`, `reach` over the whole page) and **13 Sweep** (the published walk, docs, the root refresh).

## Decisions

1. **The layout-3 calendar is back, for Paperback alone.** *From the user's session-0 brief (step 4), as the outline recommended.* It reopens 2026-11-13's removal for this one
   template; the other nine keep layouts 1, 2 and 4.
2. **The desktop page is composed as drawn**, the calendar beside the bio and the media on one wave field *(the brief)*, and **the calendar stays in view** while the left column scrolls,
   under the pinned bar, until the row ends *(user call, 2026-12-28)*.
3. **The footer is layout 2's *Statement*.** *From the brief, on the comparison below:* the two footers are one drawing.
4. **Every frame text is an editable field** seeded with the frame's words, uncased, not drawn when emptied, read at layout 3 alone; counts and dates come from the page's own data. *(User call, 2026-12-28.)*
5. **The bar is the frame's capsule**: at 1440 one link a section where they fit, else `Menu`; at 768 and 390 `Book now` and `Menu`, where the 768 frame draws three links and no menu and the 390 one no `Book now`. *(User call, 2026-12-28.)*
6. **No new photograph.** Every picture in the frames is one of the eleven files. They are 1152 wide, so at 1440 the header card enlarges its picture about 1.21 times and the form 1.25. *(User call, 2026-12-28.)*
7. **The map is the frame's drawing**, not the live street map; the pins are the artist's gigs, and `All / Upcoming / Past` filter the list when published. *(User call, 2026-12-28.)*
8. **The 390 form keeps the email box** its frame leaves out, so its card is one row taller. *(User call, 2026-12-28.)*

## The frame's copy, mapped to fields

*Now* is what Paperback's design 2 reads today. **New** is a key design 2 does not read yet, though another design or template may; a section widens that key's `in` before it adds one.
Each seed goes in `COPY3` (below) and is read by `sectionVm` and `fieldSeed` alike.

| Section | The frame prints | Field |
|---|---|---|
| Header | `Kai Mercer`; `Book now`; `Listen`; `performing since 2021` | `title`; `cta1`; `cta2`; `cardLine` (now, its seed the frame's lower case) |
| | House, Soul, Disco, 80s | `tags` (the header's six; the card's row wraps) |
| | `NEW MIX • EVERY MONTH` | **new**: `badgeText`, `badgeMode` |
| Bio | `km bio`; `Reads the room.` | **new** `eyebrow`; `heading` |
| | `DJ`, `Live act`, `MCR` | the header's act type and town; `MCR` is a short form nothing stores (section call) |
| | `all access`; `Say hi`; `NOW BOOKING • WEDDINGS • CLUBS` | **new**: a line; `cta`; the seal's words |
| | `Genres`; `What I play` and six chips | **new**: two labels; the header's `tags` |
| Media | `top tracks`; `Five worth your ear`; `popular`; `Top tracks`; `featured` / `max` | **new** `eyebrow`, `listLabel`, `listHeading`, `countLabel`, `totalLabel`; `heading` |
| | `Mix 028`; the rows | the lit track's release; `tracks` |
| Calendar | `Book me`; `11`, `June 2025`, the weekday; `Enquire about June 11` | `heading` (seeded `Book Me` today); `open`; composed (`cells[].short`) |
| | `Booked`, `Selected`, `Free` | literals, as the legend is on every template |
| Repertoire | `repertoire`; `Curated sets`; `Three moods, one night. Mix and match.` | **new** `eyebrow`; `heading`; **new** line, 1440 alone |
| | the sets and songs; `View full set` | `sets` / `songs`; **new** label |
| Gallery | `media`; `Gallery`; `15 photos`; `NEW MIX • EVERY MONTH` | **new** `kicker`; `heading`; the count derived, its word a **new** field; **new** seal words |
| Pricing | `pricing`; the head; the line; `Save 15% on bundles` | **new** `eyebrow`; `heading`; `intro`; `offer` |
| | Duo, Trio, Band; the rows; `from`; `Enquire`; the seal | the tiers' tags (section call); `tiers` and **new** `length` column; `unit`; `rowCta`; **new** `ringText`, `badgeMode` |
| Map | `gigs & travel`; `Where I'm playing`; `See all gigs` | **new** `kicker`; `heading`; `cta` |
| | `All`, `Upcoming · 5`, `Past · 3`; the rows; `Tickets` | labels **new**, counts derived; `gigs`; **new** label |
| | `30 mi`, `60 mi`; `UK · 8 pins · 120 mi radius`; the seal | from `miles`; pins and radius derived, `UK` **new**; **new** seal words |
| Form | `available 2025 / 2026`; the head; the line | `available`; `heading`; `para` |
| | `£1,200`, `from / event`, stars, `42 bookings`; the boxes; `Check availability`; the seal | `price`, `priceUnit`, `bookings`; `fields`; `cta`; **new** `ringText` |
| Testimonials | `testimonials`; `Experiences.`; `4.9`, `/5`; `From 56+ events…`; the quotes | **new** `eyebrow`; `heading`; `rating`; `sub`; `quotes` |
| Footer | all of it | layout 2's fields |

**Photographs** (each session writes its row of `SEEDS.Paperback.layouts[2]`): the header and the bio's pass `shot-1`; the form `viewer`; the gallery `hero`, `viewer`, `shot-1`, `shot-2`, `shot-3`, `shot-4`, `shot-5`
(the first four at 390, in the same order: section 6).

## Frame faults, not to copy

- **11 June 2025 is a Wednesday**; the frames say *Tuesday* over a grid that seats it on Wednesday. Ours derives the weekday.
- The player's `1:30 / 3:24` is not the length its own list gives *Late Lights* (`5:42`).
- 768: track 05's release stands over its title; the form's script line breaks into the heading; the rating card's fifth star wraps; the testimonials carry typed line breaks.
- 768: the pricing rows drop their line of hours, features and `from`, and *The Festival* is white where 1440 and 390 are lilac (section call).
- 390: the Genres row is cut at the frame's edge (`Garage` runs to 438); the calendar's numeral is ink at 768 and 390 and pink at 1440 (drawn as each frame has it).
- `15 photos` over seven tiles and `Past · 3`, `8 pins` over five gigs: ours count what is on the page.
- The footer's `Shows/coverage` is our `Shows`, as at layout 2. The header's `Tracks` is our `Top Tracks`.

## Per-session procedure (sections 1–10)

1. `git fetch`; read the files above and the section's *Settled in session 0* lines. Read the section's nodes at three widths with `use_figma`, read-only.
2. Put the section's open choices to the user with measured numbers, and wait.
3. Add `Paperback<Cat>3` on `s.v2 && s.paperback`, **after** the section's hooks and seam and ahead of its shared `s.v2` arm (the hookless hero, bio and footer at the head). Frame tables `PAPER3_<CAT>`,
   a `container-type: inline-size` stage, `u(v)` in `cqw`, the frame's numbers at all three widths; add the category to `PAPER3_STAGES`. **In the composed row the stage is the column**, so
   the bio, media and calendar tables take `fw` 886.7 / 431.3 at desktop *in the row* and 1440 when the section stands alone (`column` tells them apart).
4. Fields: `in` and `chars` rows at design 2, a `COPY3` row, `INLINE_OFF` / `PHOTO_OFF` rows under `Paperback.2.`. The `in`, caps and ledgers standing there now were measured on the placeholder: re-measure them.
5. Prove it: `limits.mjs <cat> --themes=6 --designs=2` (then `--check`, `--seeds`), `inline-probe`, `focus-probe` and `photo-probe` with `--theme Paperback --layout 3 --cat <cat>`, `reach.mjs 6`, stress copy, the published tab at
   1920, 1440, 768 and 390, and the two-server digest: only this section at `arch=2&theme=6` moves.
6. Write *Settled in section N* and *For the user* here and the section's `notes/` file. Print the next prompt and stop.

## Settled, by session

### Settled in session 0 (2026-12-28)

**The footers are one drawing.** `PaperbackFooter2`'s frames (`208:64646` · `208:9358` · `208:13292`) and layout 3's hold 77 / 75 / 75 content nodes each; aligned past layout 3's four extra ground and wave layers, every type, fill, string and size
agrees and no box is more than **0.017 / 0.008 / 0.004 px** off. The heights are the same 504 / 781 / 700, and the wave is `PAPER2_FOOTER_WAVE_H`'s 64.2 / 99.5 / 89.2 at 18 %.

**What is wired** (`data.js`, `EncoreBuilder.jsx`; `EncoreSection.jsx` is untouched):
- **Seats**: `SCHEMES_OF.Paperback[2]` is `{ header: 6, bio: 6, media: 6, repertoire: 3, calendar: 6, map: 2, form: 8, testimonials: 2, footer: 3 }`; the gallery and pricing stand on the theme's own yellow. A video added to this page folds onto design 3 and reads row 3.
- **Seeds**: `COPY3` (empty) and `copy3(cat, themeName, design)`, beside `copy2` and not a widening of it: about twenty readers take a `copy2` row to mean the layout-2 tree and its repeaters' seeds. `fieldSeed` reads it already; **each section's arm of `sectionVm` must read the same row.**
- **Stages**: `PAPER3_STAGES` (empty) arms `vm.pad = '0px <surplus>'` at design 2.
- **The calendar's design 2**: `CAL_LAYOUT_3` in `data.js` names Paperback; `designOf` and `layoutChoices` read it. The picker's third row is *Simple calendar* (the name was never removed).
  **It is a change of tree:** card 3's calendar was layout 1's `PaperbackCalendar` and is now the shared `s.v2` block, the placeholder until section 4.
- **The row**: `columnSplit(themeName)` (`data.js`) and `rowLook(T, Z)` (`EncoreBuilder.jsx`). Paperback's is 886.7 : 431.3, 24 apart, on a 48.96 side of its own (the page gutter is 45.92 on the canvas, the frame's side 40.12), the side and gap as shares of the page so they hold
  on a canvas narrower than 1180, plus the published surplus; its ground is the calendar's seat, lilac, not the page's white. Every other template keeps 858 : 405, 55, its gutter and its page ground. `contentW` in the row is 727 / 353 (the harness's `&column=` takes it).
- **The drawn neighbour**: `drawnAbove(rows)` (`data.js`), read by the canvas and `PublishedPage` for `above` / `aboveArch`. It differs from the list only on a composed page: there the gallery follows the repertoire and the calendar the header. `below` is still the list's (its readers are Lime's and Grunge's).
- **The seams**: `PAPER3_WEDGE` gives the five sections `vm.seamAbove` at design 2, the drawn neighbour's ground, `null` in the row or where the two grounds are one; a caller that names no neighbour gets that width's frame colour. **Nothing draws it yet**: each section does, with `PaperbackWedge`.
- **The footer**: `FOOTER_DESIGNS.Paperback` is `[0, 1, 1, 0]`.

**For the sections:**
- **The wave field is wider than any one section.** At 1440 it runs behind the header and the row, at 768 and 390 behind the header, bio and media, and it ends in the repertoire's slanted head. The header session draws its own part, placed from the page's top left, in a
  way sections 2 to 4 can continue; section 4 joins them. A section is built alone in the picker and the harness, so each part must also stand alone.
- **The repertoire's wedge holds the wave**, not a flat lilac: `vm.seamAbove` is only its ground.
- **A calendar shown alone at desktop** (the picker's thumbnail, the bare harness) names no neighbour and no column, so it falls back to an indigo `vm.seamAbove` the 1440 frame does not draw. Section 4 decides what it shows there.
- `↗`, `→`, `●`, `○`, `★` and `▶` are drawn (`PaperbackArrow2`, `PaperbackRightArrow`): the served faces lack them.

**Proved (2026-12-28), against `origin/main` `6608019` on a second server.** All ten templates, every layout, three widths, 1,470 renders a side, canvas and live. **The same 27 move in each run and nothing else does: Paperback at `arch=2`, nine sections at three widths.**

| Moves (`theme=6&arch=2`) | Why |
|---|---|
| header, bio, media | their seat: yellow, white, white to lilac |
| repertoire | white to indigo |
| calendar | **the tree** (layout 1's to the shared layout-3 block) and white to lilac |
| pricing | white to yellow |
| map | indigo to white |
| form | white to ink |
| testimonials | yellow to white |
| footer, `arch=2` by hand (the digest renders 0 and 1 alone) | *Guest list* to *Statement*: byte-identical to `arch=1`, old and new, at three widths |

The gallery does not move (yellow before and after). With `&column=left` and `&column=right` (themes 0, 1, 4, 6 and 8, the bio, media and calendar at 1440) only Paperback moves, at **every** `arch`: the harness's wrapper is `contentW`, now 727 / 353. The builder stands no section but a layout-3 one in a column.

- **The page rule**: over the ten templates' four pages, composed and not, `drawnAbove` is `i − 1` everywhere but on Paperback's page 3 at desktop, where it moves the calendar's and the gallery's neighbour.
- **The builder**: Paperback's cards 1, 2 and 4 and Lime's, Pop's and Lattice's card 3 are identical, old against new, at the three tabs. Card 3 composes at desktop alone, with the calendar on layout 3 and the footer on *Statement*. The seams the page hands down are the table's above at the three widths.
- **Published at 1440**: the left column is 886.77 wide, the calendar 431.33 at x 959.70 (the frame: 886.7, 431.3, 959.7), with no sideways scroll. In Preview at 1440 and 1920 the calendar holds under the pinned bar and leaves with the row; at 1920 the row keeps its 1440 column in the middle of the lilac.
- **Probes**: `limits --seeds` 0 over. `inline-probe` at 1440 and 768: 155 and 154 slots, 0 WRONG, one unledgered (`calendar.prompt`), now an `INLINE_OFF` row, and the calendar re-run passes. **`photo-probe` ends FAIL**, four *the dialog frames null* verdicts a width; the old commit fails with four a width too (the known load flake). It has one slot fewer, the *Guest list* footer's portrait. `npm run build` passes. `focus-probe`, `reach` and the caps' `--check` were not run: each section re-measures its own.

### For the user (session 0)

1. **Until its section is drawn, card 3 is a placeholder in new colours**: lilac, indigo, yellow, white and ink bands with Lime's shapes on them, and the simple calendar beside the bio at desktop. Some of its copy is hard to read there (the player's ink on dark green, the calendar pill's lilac on pink), so this branch should not ship between sections.
   Its footer loses the guest list and the portrait, which *Statement* does not have.
2. **A calendar already on layout 3 in an open draft** now shows as layout 3 under Paperback, where it folded onto layout 1.
3. **`MCR` on the bio's pass** is stored nowhere: section 2 asks whether it is a field or the town in full.

### Settled in section 1 — the header (2026-12-28)

**Six user calls (2026-12-28).**
1. **The open menu**: the capsule stays in its seat with `Close` where `Menu` stood; the links stand under it as white pills in an ink outline, on the lilac and its wave; the photo card moves down.
2. **The pinned bar**: the same capsule, floating 8 px from the top with the page showing round it; its menu drops as a white card in the same keyline.
3. **A long name** takes a second line at full size and the card grows upward; past two lines it sets smaller, to half size at the least. The header keeps its height, so the wave still meets the bio.
4. **Past 1440** the photo card keeps its 1396 px, centred, and the wave fills both sides.
5. **Six tags** wrap to a second row at 390 (the card is 32 px taller than its frame) and stand on one row at 1440 and 768.
6. **The sample tags are the frame's genres**, House, Soul, Disco, 80s, Funk, Garage, at this layout alone. The bio reads the same tags, so its placeholder's words change with them.

**What is drawn** (`EncoreSection.jsx`): `PaperbackHero3`, picked in `HeaderRoot` on `s.v2 && s.paperback`; `PaperbackBar3`, the capsule round layout 2's bar row, shared by the hero, the open menu (`PaperbackMenu3`) and the pinned bar (`PinnedPaperback3`, `PIN_AFTER_PB3`);
`PaperbackSeal3`; the frame's numbers in `PAPER3_HEADER`. The root bleeds. The fit is `paperback3NavFit` over `PB3_NAV` → `vm.pb3Nav`; the seeds are `HERO3_PAPERBACK` through `COPY3`; the photograph is `shot-1`, cropped at 20.9 % from the top (only 1440 crops its height) by a `HEADER_FOCUS` row in `photos.js`, so the crop editor opens on it; an upload keeps the place it was given.

**The wave, for sections 2 to 4**: `<PaperbackPageWave s={s} top={…} />`, `top` being how far down the page the section stands in the frame, in frame px (the bio's is 900 at 1440, 1024 at 768, 843.9 at 390). It fills the section's root, clipped, and is laid out in the page column's units, so past 1440 it runs into the gutters.
It is indigo at 41 % under one opacity, so two copies can overlap. `up` and `fold` are the open menu's: the wave mirrored above the header, folded 14 px down at 1440 and 768, where its shapes begin with rounded heads. **In the composed row the ground belongs to the row**, not to a column, so sections 2 and 3 cannot each paint it at 1440: section 4 draws it once behind the row. It cannot drop this component in as it is: the row is drawn in `EncoreBuilder.jsx`, the component is not exported,
and it measures `cqw` in the root it stands in, so section 4 needs it exported and given a full-width box behind the row whose units are the page column's, with `top` 900.

**A 3 px keyline in `cqw` draws at 2**: `u(3)` computes to 2.9998 and a border width is floored. `PAPER3_KEY` is 3.02 for that reason; **every section of this page that rules a 3 px border uses it.**

**Measured.** Root 900 / 1024 / 843.9, the frames'. Every box within about 1 px of the frame at 768 and 390, and the name card 1.2 px short on the 1180 canvas, where a 2.46 px border draws at 2. Pixels more than 40 off the master, with four tags and the badge still: 2.50 % / 2.62 % / 3.48 %, which includes the links and pills we add.

**Caps** (`limits.mjs header --themes=6 --designs=2`): `badgeText` 28 (381.8 > 372 at 29), `cardLine` 37 (390, one line); `title` 80, `tags` 22 × 6, `cta1` 16 and `cta2` 14 stand. `--check` 0 failing, `--seeds` 0 over. The name's `--sweep` twice stopped short at 768 (53, then 29, the second on the old commit) and read 80 in the other four runs.

**Proved.**
- `inline-probe` PASS at 1440 and 768: 11 slots a width, 0 failing, no dead click, 2 off (`kicker`, `location`, rows that stood). `focus-probe --prime` PASS over the whole page at the three widths, 259 controls each. `photo-aspect` PASS. `reach` agrees with every `in` row at design 2.
- `photo-probe`: `--blank` and `--drop` PASS. **The plain `--check` ends FAIL, three runs in three**, *the dialog frames null*. The dialog does show the right picture, but its image arrives between 150 and 300 ms after the click here and the probe reads it at 160. A copy of the probe that waits 700 passes at both widths. The probe fails the same way on the old commit's layout-3 header, with another photograph. The committed probe is unchanged.
- Published at 1920, 1440, 768 and 390: no console error and no sideways scroll. The menu opens, closes on Escape with focus back on its button, and its links land; the pinned bar and its drop-down work at 768 and 390; every Tab stop walked is ringed.
- With a 69-character name, published at 1440 and 1920: the bar falls back to `Menu`, Enter opens the menu, the wave runs through the seam, and the pinned drop-down stands. An uploaded photograph keeps the crop set in the editor.
- The two-server digest against `7e001e9`, 1,470 renders a side, canvas and live: only the header at `arch=2&theme=6` moves, and the bio's there by the tag words (call 6). The ten-template run came before the open menu's fold; Paperback alone was run again after it (147 a side, canvas and live), with the same result. One old-side live run in that repeat came back with 0.1 px text widths in 87 files, against its own first run, and was clean when repeated. With the pinned bar shown, shut and open (`&live=1&stuck=1` and `=open`), the ten templates again differ in those two sections alone, and layout 2's open menu is byte-identical at 768 and 390. `npm run build` passes.

### For the user (section 1)

1. **390 has `Book now`** and **768 has `Menu` instead of its frame's three links** (call 5 of session 0), so neither bar is quite its frame.
2. **The fifth and sixth tags start the four colours again**: the frame draws four tags.
3. **On a window wider than about 2056 px the wave stops** and plain lilac shows at the two edges: the frame's wave is that wide.
4. **With its words emptied, the seal stays** as a pink disc with the note. *Corner badge* → Hidden removes it.
5. **The panel still labels the handwritten line *Line under your name***, the label every template shares, though here it stands over the name; its hint says so.
6. **Layout 2's 3 px outlines draw at 2 px**, by the rounding above. Not touched: it is another page's look.
7. **If the window is resized and jumps to the top in the same instant, the pinned bar can stay over the header's own** until the next scroll. It was there before and is recorded in `notes/nav.md`.
8. **`photo-probe --check` ends FAIL on this header, and did before**: it looks at the crop dialog too soon. Waiting longer in the script would fix it; that is yours to call, as the script serves every template.

### Settled in section 2 — the bio (2026-12-28)

**Four user calls (2026-12-28).**
1. **`MCR` is the town in full**: the third chip is the header's Location up to its first comma (`townOf`), `Manchester`. No new field.
2. **A long name** takes two lines at full size (32 / 37 / 26) and the pass grows; past two lines it sets smaller, to half size at the least.
3. **The bio text is not drawn**: the frame has no seat for it, so *Paragraph 1* and *2* leave the panel at this layout and keep what was typed for the layouts that print them.
4. **Alone at 1440** (no calendar beside it) it is the tablet frame's shape, wide: the head at the page's left edge, the stack centred, the Genres card the page's 1342.

**What is drawn** (`EncoreSection.jsx`): `PaperbackBio3`, hookless, at `Bio`'s head on `s.v2 && s.paperback`; `PaperbackSeal3Bio`; the frame's numbers in `PAPER3_BIO`. `'bio'` is in `PAPER3_STAGES`. The photograph is `shot-1` (`SEEDS.Paperback.layouts[2].bio`), a centred cover.
The keys are resolved in `sectionVm`'s `bio3` arm: `vm.passChips` (the act type split at its `·`, then the town), `vm.passK` (the name's fit), `vm.passNote`, `vm.genresHeading`, `vm.genresNote`, `vm.bioRing`; the seeds are `BIO3_PAPERBACK` through `COPY3`, and `km bio` is `bioEyebrow3Of`, composed from the name.

**For sections 3 and 4, the column's three rules:**
- **`vm.inColumn`** is true for a `PAPER3_STAGES` section standing in the composed row. Its stage is then the column, so its `u()` divides by `PAPER3_COLUMN` (886.7) and not 1440. `paperOpsz` reads a share of the 1440 page, so inside a column it takes the size as `px / 14.4` cqw (`opsz` in `PaperbackBio3`).
- **The insets**: `vm.columnTop` is 96 for the row's first section and 36 for one that follows another bio or media on layout 3; `vm.columnFoot` is 96 for the last, the one no bio or media follows in the list (on the sample page the repertoire stands between the media and the calendar, so *the calendar is next* is not the test), and 0 otherwise. The media reads the same pair, so the gap is not counted twice whichever comes first.
- **The ground**: a section with `inColumn` paints nothing at its root (`transparent`), so what `arrangeRows` draws behind the row shows through. **Until section 4 draws the wave there, the row is plain lilac at 1440**; the header above it already has its wave, which stops at the row. Alone at 1440, and at 768 and 390, the bio draws its own part of the wave.

**The frame against this plan's inventory**: the eyebrow is 26 / 26 / 20, turned −2 at 85 % (not 30 / 26 / 21); the Genres card's keyline is **4 px of `#000`** on `#FFF2B3`, a colour no scheme holds (both literals), not 3 px of ink; no 3 px border stands in this section; the seal is not drawn at 390, where the frame clips it out of view.

**Measured.** Published, the section is 1,055.1 / 1,219.3 tall at 1440 and 768 (the frame: 1,055.1 and 1,219.4) and 809.3 at 390, the frame's 776.3 and the Genres card's second row of chips.

**Caps** (`limits.mjs bio --themes=6 --designs=2 --upright`): `eyebrow` 45, `heading` 20, `passNote` 37, `genresHeading` 21, `genresNote` 50, `ringText` 30 (the frame's own string, whose overrun of the 1440 arc is allowed for in `data-fit`), `cta` 14 (the pill rule; 39 measured); the name 42, the act type and the town 27 each, tags 22 × 8. `--check` 0 failing, `--seeds` 0 over. `TOWN_SEATS` and `FLOOR_AT` in `limits.mjs` name the design.

**Proved.**
- `inline-probe` PASS at 1440 and 768: 6 slots a width, 0 failing, no dead click, 1 off (`ringText`, words on an svg ring). `focus-probe --prime` PASS at the three widths, 17 controls each. `photo-aspect` PASS. `reach` agrees with every `in` row of the bio's at design 2.
- `photo-probe`: `--blank` and `--drop` PASS. **The plain `--check` ends FAIL**, *the dialog frames null*, the known early read of the crop dialog (section 1); the old commit fails with the same words, and a copy of the probe that waits 700 ms passes at both widths, 1 slot each.
- Published at 1920, 1440, 768 and 390, and alone at 1920 and 1440 with the calendar deleted: no console error, no sideways scroll. With the media deleted the bio is the column's last section and stands on its 96 px foot. `Say hi` has no `href` on the canvas; published it goes to the enquiry form and takes the browser's focus ring.
- Stress copy at the caps, every field emptied, the badge hidden, no photograph: nothing leaves a card. One fault found and fixed: a fourth chip on the pass was white on white, so the pass cycles three colours.
- The two-server digest against `d2c5a8f`, ten templates, 1,470 renders a side on the canvas and 1,470 live, and 120 a side for the bio, media and calendar in the row's left column (`&column=left`): only the bio at `arch=2&theme=6` moves. `npm run build` passes.

### For the user (section 2)

1. **The pass's chips are not edited on the canvas**: the act type, the town and the tags are the header's, and the bio's panel edits them, as on the other layouts.
2. **The act type becomes one chip for each part between its `·`**, so `DJ · Live act` is two. One with no `·` is one chip.
3. **The Genres card lists the header's tags in the header's order** (House, Soul, Disco, 80s, Funk, Garage); the frame has them as House, Disco, Soul, Funk, 80s, Garage. It holds eight.
4. **At 390 the six genres take two rows**, where the frame cuts the row at the card's edge, and the card is 33 px taller. The media's part of the wave at 390 therefore starts 33 px lower than in the frame.
5. **With its words emptied, the seal stays**, a white disc with the record. *Badge* → Hidden removes it.
6. **`Say hi` goes to the calendar when the page has no enquiry form**, and is a plain pill with neither.
7. **A name with a long hyphenated word sets smaller than it needs to**: the fit counts `Mercer-Featherstonehaugh` as one word, though the browser breaks it at the hyphen.
8. **`photo-probe --check` still ends FAIL**, as section 1 reported: the script is unchanged.
9. **At 1440 the row behind the bio and the calendar is plain lilac until section 4** draws the wave there, so the header's wave stops at a straight line above it.
10. **The pass shortens a name past 42 characters with `…`**, where the header prints up to 80; and on a page whose bio is on this layout the act type and the town each stop at 27 in the panel.

### Settled in section 3 — the media (2026-12-28)

**Seven user calls (2026-12-28).**
1. **A long title** wraps to two lines at 390 and keeps one at 1440 and 768; the player's title is always one line, cut with `…`.
2. **A long list** shows every track (eight at most); the section grows 99.6 / 126.7 / 103.3 frame px a track.
3. **An emptied list** leaves the player alone, with `No tracks yet.`, `0:00 / 0:00` and every bar dimmed; the list's heading, record and counter go with it and return with the first track.
4. **The counter's two numbers** are both the tracks on the page (`3 featured / 3 max`); both words are fields.
5. **Alone at 1440** it is the same stack 1342 wide; the bars keep their size, so there are 61 and not 40.
6. **The bars** are all pink until a visitor starts a track; then the played ones stay pink and the rest stand at 35 %.
7. **The time marks** are round times of the track's own length, each over the point where it falls. The sample reads 1:00 to 5:00, with `1:30 / 5:42` on the canvas; the published player takes the audio's length once it is known.

**What is drawn** (`EncoreSection.jsx`): `PaperbackMedia3`, on `s.v2 && s.paperback` after `Media`'s hooks, handed the raw `pos`, `len` and `chosen`; the frame's numbers in `PAPER3_MEDIA`, the bars' heights in `PAPER3_BARS`, the marks from `timeMarks`. `'media'` is in `PAPER3_STAGES`.
`sectionVm`'s `media3` resolves the keys beside `media2` (`mediaOwn` is either), never as a `copy2` row, which about twenty readers take to mean the layout-2 tree. The seeds are `MEDIA3_PAPERBACK` through `COPY3`. A track's listed time in seconds is `track.secs` (`clockSecs`), and the canvas's clock stops at `NOW_AT_PAPERBACK3` (1:30) or the track's end.

**Which top the wave joins at** (`PAPER3_MEDIA[dev].top`): the sample page's as published, not the frame's.

| | the section starts at | why |
|---|---|---|
| 1440, in the row | not drawn | the row owns the ground (section 4) |
| 1440, alone | 2051.1 | header 900 + the bio alone, 1151.1; the frame's 1955.1 is true inside the row only |
| 768 | 2243.3 | the frame's |
| 390 | 1653.2 | the frame's 1620.2 and the bio's second row of genres (33) |

A page whose header or bio is taller than the sample's breaks the join, as the bio's own part does under a taller header.

**The wave runs out**: it ends 3089 / 3686 / 2744 px down the page, on flat feet the frames hide under the next section. The section alone at 1440, a longer list at 768 and 390 and, at 390, a wrapped list heading go past that, so `PaperbackPageWave` took `tail`: the field and its mirror are cut 30 px above the feet and meet there. The section always draws it outside the row; on the sample at 768 and 390 the cut stands below the section's foot and does not show. **Section 4 needs the same in the row** once a list is long.

**The frame against this plan's inventory**: the four-point star before `popular` is a different piece from the script's `✦` (orange, an ink line at 1440 and 768, a yellow one at 390); the record is layout 1's in yellow line (`PaperbackArt` took `ink`) and is not drawn at 390; nothing here is a photograph.

**Measured.** Published, the section is 1,167.4 tall in the row (the frame's 1,070.8 and the row's 96 foot), 1,380.7 at 768 (1,380.5) and 1,049.9 at 390 (1,051.5).

**Caps** (`limits.mjs media --themes=6 --designs=2 --upright --extra-lines=tracks.title`): `eyebrow` 45, `heading` 20, `listLabel` 29, `listHeading` 13, `countLabel` 36, `totalLabel` 19, a track's title 20 and its line 38 (40 measured without a time beside it; layout 2's row is the same at 390), the name 45. `--check` 0 failing, `--seeds` 0 over.

**Proved.**
- `inline-probe` PASS at 1440 and 768: 11 slots a width, 0 failing, no dead click, the five track lines off. `focus-probe --prime` PASS at the three widths, 21 controls each. `photo-probe --check` PASS with the five artworks off, and `photo-aspect` PASS. `reach` moves the section for each of its five label fields at design 2; the panel shows those, the heading and the tracks, and all seven are drawn.
- Published at 1920, 1440, 768 and 390 by a real mouse, the sample sound files answered by a 100-second test tone: play, pause, another row, the clock, the marks changing to 0:15 … 1:30 and the bars dimming; Tab, Enter and Space on the rows, each with a ring. No page error, no sideways scroll.
- The same four widths alone (the calendar deleted), with eight tracks and with none. A track with no sound file is lit, plays nothing and leaves every bar pink; one with no time shows no marks and `0:00`. One fault found and fixed here: picked while another track played, a silent track kept the pause icon (*For the user* 10).
- Stress copy at the caps and every label emptied: nothing leaves its box.
- The two-server digest against `7540958`: 1,470 canvas renders a side over ten templates, 147 live for Paperback and 120 for the bio, media and calendar in the row's left column. Only the media at `arch=2&theme=6` moves. `npm run build` passes.

### For the user (section 3)

1. **The sample list keeps the short titles** (`Late Lights`, `Slow Burn`), as layout 2 does. The 1440 and 768 frames print `Late Lights (Original Mix)` and `Slow Burn (Edit)`; the first is 26 characters and the cap is 20.
2. **The line under the player's title is the artist and the track's release** (`Kai Mercer · Single`). The frame's `Mix 028` matches no track in the list.
3. **Track artwork is not shown at this layout**: the frames draw none. The pictures stay with the list for the layouts that do.
4. **The play disc and the rows work from the keyboard** on the published page, each with a yellow ring. Layout 2's media is mouse-only.
5. **Clicking the bars does nothing**: they show progress and do not seek.
6. **Before anything plays**, the clock's end is the time typed beside the track, and the audio's own length replaces it. If the two differ, the marks and the clock change when the track starts.
7. **Alone at 1440, and with a longer list at 768 and 390, the wave is mirrored** past the point where the frame's ends, so its bands meet in points there. No frame draws a page that tall.
8. **In the row at 1440 the ground is still plain lilac** until section 4 draws the wave.
9. **A track line longer than 38 characters is cut from its end, and the time goes first.** The panel stops typing there; only a list saved from elsewhere can reach it.
10. **The shared player has a small fault this section works around**: pick a track with no sound file while another plays, and `Media`'s `goTo` reloads the element before its pause event fires, so `playing` stays true and a pause icon shows on the silent track. The other layouts read the same flag. The fix is one line (`setPlaying(false)` in `goTo`'s no-address branch), left for you to call because it touches every template.
11. **A long Japanese or Chinese title takes three lines at 390**, not two: the cap counts characters, and theirs are twice as wide.
12. **The Tracks hint in the panel still speaks of artwork and a sleeve**, which this layout does not draw.

### Settled in section 4 — the calendar and the composed row (2026-12-29)

**Seven user calls (2026-12-28).**
1. **A month of six weeks** takes the card's spare room first: at 1440 the card keeps its 545.6 (the gaps close from 44 to 30), at 390 it grows 13 (410 to 423), at 768, which has no room, 80 (674 to 754).
2. **Days**: booked is solid ink, picked is pink in an ink ring, free is the ring. A past day is the ring and its numeral at 38 %, booked or not, and takes no click (JP-064's rule).
3. **Before a pick** the head is the month alone, with no numeral or weekday, and the pill reads `Pick a date to enquire`. The pill links to the form (pricing without one) picked or not.
4. **Alone at 1440** it is the tablet's card, 708 x 674, in the middle of the page, with the heading at the page's left edge.
5. **The month arrows**, which no frame draws, are two ringed discs at the end of the legend's row, at the days' own size (40 at 768 and alone).
6. **When stuck**, `Book me` stops 24 px under the pinned bar and the empty space over it scrolls away first. At 1440 the card then ends 723 px down the window, so all of it shows on a 13-inch laptop.
7. **Six sample bookings** (6, 7, 14, 20, 21, 27 June), at this layout alone, until the artist types a start date or blocks a day.

**What is drawn** (`EncoreSection.jsx`): `PaperbackCalendar3` on `s.v2` after the section's hooks and seam and before Lime's block, handed `{ month, hit, line, step, blocked, pickDay }`; its numbers in `PAPER3_CALENDAR`, whose `column` row is the right cell (431.3 wide). `'calendar'` is in `PAPER3_STAGES`.
`sectionVm`'s `cal3` seeds the heading (`CAL3_PAPERBACK`: `Book me`), words the pill (`Enquire about June 12`) and gives each day its weekday and its full name, the name being the day's label for a screen reader. The sample bookings are `bookedOf` (`data.js`).

**The right cell's 169 over its heading** (the row's 96 and the frame's own 73) is split in `COLUMN_SPLITS.Paperback`: `lead` 97 is the cell's margin, `inset` 72 the section's own, and `lift` 60 is how much higher the cell sticks on the published page. The section keeps 72 because the editor's label and toolbar stand on its top edge and would cover the heading. The canvas has no bar and does not lift.

**The row's wave**: `rowLook` hands `arrangeRows` a `PaperbackPageWave` at `top={900}` with `tail`. It clips itself: `overflow` on the row would take the sticky cell from the page's scroller. The left cell is `position: relative` with it, or the wave would paint over that column. The other templates' rows are untouched.

- **The join at the header's foot is unbroken** at 1440 and 1920: every edge of the wave moves 0 to 2 px between the rows of pixels either side of it, as it does above and below.
- **The sample's own row runs past the wave's end** (3122 against 3089), so its mirror line, 3059 down, shows in the last 63 px as points in the bands. The frame hides that strip: its repertoire starts at 3033.9 and covers the row's last 88 px. **Section 5 settled it:** the repertoire covers the row's last 88 px and the line moved to 15 above the feet.

**The narrow calendars** draw the wave in boxes of their own (`wave` in the table), under the seam's wedge. Alone at 1440 under this page's header the wave runs on from the header (`vm.waveTop` 900); under anything else it starts at its own head. Measured under the header at 1440 and 1920: the join is as unbroken as the row's.

**The frame against ours.** Its 11 June is a Wednesday and it says *Tuesday*; ours is derived, and the sample day stays the 12th, which every layout shares. The 768 frame clips the card's shadow at its foot, the other two do not, so ours is drawn whole. The 390 frame draws its wedge twice; ours once. The purple blob that hangs into the 390 calendar (`208:7497`, `208:7498`) is the repertoire's.

**Measured.** 860.2 tall at 768 (860.4) and 572.4 at 390 (572.4); overlaid on the frames, every shared edge is within a pixel. The row is 2,222 (2,221.9). Alone at 1440, 940 frame px.

**Caps** (`limits.mjs calendar --themes=6 --designs=2`): `heading` 20, the frame's one line in the cell (it was 24, the placeholder's); `prompt` 36 (it was 24). `--check` 0 failing, `--seeds` 0 over.

**Proved.**
- `inline-probe` PASS at 1440 and 768 (the heading; the prompt was already ledgered off). `focus-probe --prime` PASS at the three widths, 3 controls each. The section draws no photograph, so `photo-probe` has nothing to click; the bio's photograph, which now stands over the row's wave, still opens (PASS at 1440). `reach` (`ONLY=calendar.`): design 2 reads the heading, the start date and the prompt, which are the panel's boxes beside *Booked dates*.
- Published at 1920, 1440, 768 and 390 with a real mouse: a day picked, the month turned, a day picked in January (six weeks), the pick undone. By keyboard at the same four: Tab walks the open days, the arrows and the pill, each ringed (the pill in the browser's own ring); Enter picks; Space turns the month to the last and back to the first and stops at each without moving the page; the pill lands on the form.
- The cell sticks on the canvas, in Preview and on the published tab at 1440 x 900, 1440 x 789, 1920 and 1200, and lets go at the row's end.
- The row with the media deleted, the bio deleted, both deleted, eight tracks and none; a heading over its cap and an emptied one. No page error, no sideways scroll.
- In the panel, blocking one day clears the six samples, and unblocking it leaves none.
- The two-server digest against `d4871e9`: 1,470 canvas renders a side over ten templates, 147 live for Paperback and 36 in the row's left column. Only the calendar at `arch=2&theme=6` moves. Run again for the bio, the media and the calendar after the last edit, the `inset` / `lift` split: the same one mover. (Beside another probe the digest shows Figtree widths 0.1 px off; run it alone.) `npm run build` passes.

Two faults found and fixed on the way: at 390 a six-week month closed the gaps until the arrows touched the pill (they rise 6 px there), and an arrow that reached the end of the 24 months dropped the keyboard's focus, so the next Space scrolled the page (it now stays a disabled stop).

### For the user (section 4)

1. **The six sample bookings are only ever seen in the editor**: on a published page that June has passed. The panel's own calendar does not show them either, since it starts at today, and says *0 blocked*.
2. **A published sample page opens with a nearly empty head**: the month, no big numeral, and most of the month faded. That follows from calls 2 and 3; typing a start date in the future brings the numeral back.
3. **`Enquire about`, `Booked`, `Selected` and `Free` are fixed words**, as on every other template.
4. **The weekday letters start on Sunday**, as the frame's do.
5. **The heading is cut at 20 characters**, so that it stays on one line in the 1440 column. Two lines would hold 36.
6. **At 768 and 390 the calendar's wave does not join the section above it**: the frames give it a wave of its own.
7. **In a six-week month at 390 the arrows stand 6 px higher** than in the others.
8. *Settled by section 5:* the repertoire covers the end of the 1440 row, where the wave's mirror line showed.
9. **The pinned bar's *Availability* link lands with the heading 72 px under the bar**, not 24: the calendar settles to 24 as the page scrolls on.

### Settled in section 5 — the repertoire (2026-12-29)

**Five user calls (2026-12-29).**
1. **The row's foot.** The repertoire covers the row's last 88 px at any length of the left column, with the wave showing in its slant. The calendar lets go of the window 40 px earlier for it.
2. **View full set** opens in place: a card shows its first four songs, and the link grows that card to all of them and becomes *Show less*, the focus staying on it. The other cards keep their height. A set of four songs or fewer has no link and keeps the rows' spacing.
3. **The arrow discs step one set at a time**: 768 goes from sets 1–2 to 2–3. The disc at an end dims. 1440 has the same discs only with more than three sets, and no width has them when every set fits. One or two cards keep their width, from the left.
4. **The purple blob** at 768 and 390 runs on through the slant of whichever section stands below, and ends at the repertoire's foot where that section starts straight. The 768 frame cuts it flat; ours does not. None at 1440.
5. **The sample sets** are the frame's three (*Cocktail hour*, *Dinner*, *Dancefloor*) with a fifth song each, at this layout alone, so that the link has something to open.

**What is drawn** (`EncoreSection.jsx`): `PaperbackRepertoire3` on `s.v2 && s.paperback`, after the section's hooks and seam, handed `{ page, setPage, open, setOpen }`; its numbers in `PAPER3_REPERTOIRE`. `'repertoire'` is in `PAPER3_STAGES`.
A card's ground, mark, shadow and turn go by the set's place in the list (cycled by three), its height and drop by its seat, so a set keeps its look as the discs step. The three line marks are `PaperbackSetMark` (`paperbackArt.jsx`).

**The head rises over the section above** (`vm.seamRise`, `PAPER3_RISE`: 88.1 / 28.1 / 16.9 frame px, a negative margin on the section's root) where that is the layout-3 media, or at 1440 the bio. The root paints no ground there and the slant is a clip on the indigo, so whatever wave stands behind shows in it. Under any other section `vm.seamAbove` draws the plain `PaperbackWedge`.
- The composed calendar's `vm.columnFoot` is **136** (it was 96): that is the 40 px.
- **The wave's mirror line** (`PAPER3_WAVE_FOOT`) is 15 above the feet at 1440, where it was 30: the slant hides it on the sample page. At 2 a longer page showed notches where the feet round off; at 30 the sample page showed points in the slant.
- At 768 the slant's left end falls 2.4 px below the media's foot, where the frame is cut flat, so the indigo is whole from the media's foot down.

**The blob** is `PaperbackBlobFoot({ s, u })`, drawn by the section *below* on `vm.blobAbove` (narrow widths, the layout-3 repertoire directly above, and a slant to draw it in). The calendar draws it. **`sectionVm` already sets the key for the gallery, the map and the form: each has to draw `PaperbackBlobFoot` after its wedge when its session fits it.** Until then the blob ends at the repertoire's foot over those three.

**The frame against ours.** Its discs are both lit; ours dims the end (call 3). The 768 frame draws *Dinner*'s mark in white and the 1440 one in ink; ours is ink at both.

**Measured**, published on the sample page: 733.1 tall at 1440 (733), 749.0 at 768 (721 and the 28 it rises) and 420.4 at 390 (403.1 and 16.9). It starts at 3034.3 at 1440 (3033.9), 3595.9 at 768 (3595.8) and 2686.2 at 390 (2693.1: the 7 px are the sections above it).

**Fields**: `eyebrow` at design 2, and new `setsNote` (1440 alone), `setMore` and `setLess`, seeded from `REP3_PAPERBACK` in `COPY3`. The first two are not drawn when emptied; the link's two words read their seed again. The sets' moods and lengths are `REP_SETS_PAPERBACK3`, through `repSetsOf(c, themeName, design)`.

**Caps** (`limits.mjs repertoire --themes=6 --designs=2 --upright`): `eyebrow` 29, `heading` 15 (390, beside the discs; a longer word sets smaller), `setsNote` 60 (81 measured without the discs), `setMore` and `setLess` 30 (35 measured), a song's title 28 (36 beside a short time) and length 10, a set's name 18, its mood 28 and length 10. `--check` 0 failing, `--seeds` 0 over.
`setLess` stands only in an open card, which the probe does not open: seen by eye at 30 characters at the three widths, with every other field at its cap and four sets.

**Proved.**
- `inline-probe` PASS at 1440 (34 slots) and 768 (23), no dead click; `setLess` is ledgered off, since the canvas opens no set. `focus-probe --prime` PASS at the three widths, 71 controls each. `photo-probe` PASS with nothing to click. `reach`: `setsNote`, `setMore` and `eyebrow` move design 2.
- Published at 1440, 768 and 390, by a real mouse and by keyboard: a set opened and closed with Enter and Space, the focus kept; the discs stepped to the end, held there and back, ringed (white 2 px; the links in ink); a hidden line says which sets are shown. The same at 1920, and the discs at 1920 and 1440 with five sets. The bar's *Repertoire* link lands the heading clear of the bar.
- The section under the row, the row with the calendar and no media, the media alone, the header, and after the gallery; four sets, one, none; every head field emptied; a row of seven tracks. No page error, no sideways scroll.
- On the canvas at Desktop, Tablet and Mobile the outline, the label and the toolbar follow the raised section.
- The two-server digest against `ca031a0`: all of Paperback, and the repertoire and calendar of the other nine templates. Only the repertoire at `arch=2&theme=6` moves, with the narrow calendar (the blob) and the 1440 media (the mirror line); Paperback live moves the same. With `&column=left` and `&column=right` at 1440 the calendar moves (its foot, 136) and the repertoire, which the builder never stands in a column. `npm run build` passes.
- A visitor on the last set at 390 who widens to 768 sees sets 2 and 3, and at 1440 all three. The calendar directly under the media draws no blob, and at 1440 under the repertoire the wedge alone.
- In the panel the *Set lists* boxes show the seeded moods, and typing one leaves the others.

### For the user (section 5)

1. **A long left column still shows the wave's mirror line**: with seven tracks the bands turn back in points about 200 px above the row's foot. The sample page hides it.
2. **At 768 an opened card ends about 80 px below its neighbour**, since only that card grows.
3. **A set with one or two songs leaves the lower half of its card empty** (call 2 keeps the spacing).
4. **An artist's own tags lose the sample moods**: a set whose name is not one of the frame's three reads *6 songs* until its mood and length are typed.
5. **A song's artist is not printed on this layout**, as on every template's layout 3; the Songs box keeps it.
6. **The heading is cut at 15 characters**, for the discs beside it at 390. *Curated sets* is 12.

### Settled in section 6 — the gallery (2026-12-29)

**Four user calls (2026-12-29).**
1. **Fewer photos close the gaps.** On the published page and in Preview the tiles re-arrange to leave no hole and the section gets shorter: 205 px at 1440 with five photos or fewer, 161 at 768 with four to six and 322 with three or fewer, 154 at 390 with three or fewer. The canvas keeps every seat, an empty one showing the initials, so a click can fill it.
2. **A click on a photo opens Paperback's viewer** (layout 2's: ink, pink discs, a white count) on that photo, and it walks them all. The phone draws the frame's four tiles and reaches the rest there; no "+3" mark.
3. **The count is real, its word a field**: `7 photos` at every width. Untouched, the word is `photo` for a single one; emptied, or with no photo, the line is not drawn.
4. **The seal has the three states**, starting on Rotating, and its words are a field.

**What is drawn** (`EncoreSection.jsx`): `PaperbackGallery3` on `s.v2 && s.paperback`, after the section's hooks and seam, handed `{ pick, setPick }`; its numbers in `PAPER3_GALLERY`. `pick` is the slot the viewer is open on, as on the shared layout 3. `'gallery'` is in `PAPER3_STAGES`.
- **`seats` is a mosaic for each number of photos**, the last row the frame's. The live page takes `seats[n - 1]` for the filled slots, the canvas always the last. A hole in the list closes too. With no photo the head stands alone.
- **The viewer is `PaperbackViewer`**, lifted out of `PaperbackGallery2`, which draws it as before. Closing it here hands the focus back to the tile it was opened from; layout 2's still leaves it on the page.
- **The seal is the header's `PaperbackSeal3`** at three quarters, which now takes `words`, `weight` and `tail`; the header's is unchanged.
- The keyline is padding on the ink, not a border: the 768 frame's is 2.75 and a border floors to 2.
- **The wedge and the blob**: `PaperbackWedge` in `vm.seamAbove`, deep on the right, then `PaperbackBlobFoot` on `vm.blobAbove`. The map and the form are still to draw it.

**The photographs** are `hero`, `viewer`, `shot-1` … `shot-5` at every width. (The plan had `shot-2` before `shot-1` at 390; the frame has the same order as the others.)
Each is cropped at `50% 22%` (`P3_GALLERY_POS`, `EncoreBuilder.jsx`), found by scanning the seven against the 1440 and 390 renders (21 to 24 where the height is cropped). `sectionVm` binds it to the sample files alone, with no `FOCUS` row, since they stand in other layouts; an artist's own photo stays centred.

**Measured**: 908.9 tall at 1440 (909.1), 860.1 at 768 (860.0) and 648.3 at 390 (648.3); every tile, the heading and the seal within 0.3 px. The count's box is dropped 2 / 2 / 1 px to the frame's baseline.

**Fields**: `kicker` at design 2, and new `countLabel`, `ringText` and `badgeMode`, read there alone. `GALLERY3_PAPERBACK` in `COPY3` seeds them, but for the count's word, which `galleryCountOf(images)` gives `sectionVm` and `fieldSeed` both.

**Caps** (`limits.mjs gallery --themes=6 --designs=2 --upright`): `kicker` 31, `heading` 13 (390, beside the seal; 22 at 768, 47 at 1440), `countLabel` 15, `ringText` 28. `--check` 0 failing, `--seeds` 0 over.

**Proved.**
- `inline-probe` PASS at 1440 and 768, 3 slots each, no dead click; `ringText` is ledgered off (words on an svg ring) and `countLabel` is a part slot. `focus-probe --prime` PASS at the three widths, 5 controls each. No `PHOTO_OFF` or `PHOTO_HEAD` row: the canvas draws all seven where it takes a click.
- `photo-probe`: 7 slots a width, PASS with `--blank` (7 appended) and `--drop`. The plain `--check` failed twice on the known timing fault ("the dialog frames null", on other slots each time); a copy that waits 700 ms instead of 160 passed at both widths. `photo-aspect` PASS.
- `reach`: `countLabel`, `ringText` and `badgeMode` move design 2 alone, `kicker` all four (three probes added to `reach.mjs`).
- Zero to seven photos at the three widths, live and on the canvas: no hole and no overlap.
- Published at 1920, 1440, 768 and 390, by a real mouse and by keyboard: a tile opened by click, Enter and Space; the arrows by key and by click; closed by Escape, the X and a click outside, the focus back on its tile with an ink ring and the page where it was. In Preview the first Escape closes the viewer and the second leaves.
- Under the repertoire at 1440 and the calendar at 768 and 390, directly under the repertoire (the blob), under the header, after the form. No page error, no sideways scroll.
- The two-server digest against `4a76c7b`: all ten templates on the canvas (1,470 renders) and Paperback live (147). Only the gallery at `arch=2&theme=6` moves. Layout 2's viewer opened, stepped and closed at the three widths. `npm run build` passes.

### For the user (section 6)

1. **The heading is cut at 13 characters**, for the seal beside it at 390. The placeholder allowed 15; the seed is 7.
2. **The count says 7 where the frame says 15**, since the gallery holds seven photos at most.
3. **With six photos at 1440 the large one grows to three rows** (664 x 602) and the section keeps its height.
4. **A photo added while the editor shows Mobile is framed tall** (about 1:2): the editor crops to the largest tile, and on a phone that is the tall one by a hair. On a computer such a photo in a wide seat shows only a band. Adding photos on Desktop avoids it.
5. **The empty tiles show on the canvas and not on the published page** (call 1), so with fewer than seven photos the two differ in height.
6. **With no photos the published section is its heading alone**, about 307 px tall at 1440.

### Settled in section 7 — pricing (2026-12-29)

**Five user calls (2026-12-29), all as recommended.**
1. **The switch filters the rows**, and rests with Duo lit. Its tabs are the packages' tags; the four samples all carry Duo, so the lit tab hides nothing. Trio keeps three and Band two. An artist's own list rests lit only if every package carries the first tag.
2. **The narrow rows print everything**: the hours line, the features and `from`, which the 768 frame drops and the 390 one drops in part.
3. **The Festival is lilac with yellow words at every width**, about 2.7:1. The 768 frame has it white.
4. **The yellow row is the package ticked Featured**, with the ink offset and the trophy. The others take white and the speaker, white and the headphones, lilac and the record, by their place in the whole list, so the switch recolours none. With nothing ticked no row is yellow.
5. **The seal has the three states**, starting on Rotating, its words a field, at 768 and 390 alone.

**What is drawn** (`EncoreSection.jsx`): `PaperbackPricing3` on `s.v2 && s.paperback`, after the section's hooks and seam, handed `{ chip, pressChip }`; its numbers in `PAPER3_PRICING`. `'pricing'` is in `PAPER3_STAGES`. It paints no slant: the gallery above is the same yellow.
- **A row is its frame's height at the least** and grows with its copy. At 1440 the price and the pill keep their size and the name, the blurb and the features share the rest at 1.1 : 1.2 : 1. At 768 the features stand between the two columns the frame draws.
- **`from` stands over the price at 768 and 390** and after it at 1440, where the frame has it. It is drawn beside a figure alone: *from POA* says nothing.
- **The keyline is padding on the ink**, not an inset shadow: with the ink offset under it, an inset one left a hair of yellow between the two.
- **The marks** are `PaperbackPriceMark` (`paperbackArt.jsx`), the frames' own paths. At 768 they stand bare, as drawn, in ink on the lilac row too.
- **The seal is the bio's `PaperbackSeal3Bio`**, which now takes `words`, `size` and `stroke`; the bio's is unchanged. The head keeps clear of it when its heading or everything in it is emptied.

**The sample packages** are `TIERS3_PAPERBACK` through `tiersSeed`, each with a `length` and two features. `tierCols` offers the Length box at layout 3 as at layout 2.

**Measured**: 1126.1 tall at 1440 (1126), 859.8 at 768 (860) and 1347.8 at 390 (1348), so call 2's extra lines made no row taller.

**Fields**: `eyebrow` at design 2, and new `ringText` and `badgeMode`, read there alone. `PRICING3_PAPERBACK` in `COPY3` seeds the eyebrow, heading, unit, pill and ring. `featsLabel`, `badgeLabel` and `sub` leave Paperback's design 2, which has no seat for them.

**Caps** (`limits.mjs pricing --themes=6 --designs=2 --upright`, the package columns typed into all four rows): `heading` 29, `eyebrow` 31, `unit` 11, `ringText` 30, name 32 in two lines (one holds 17), price 17 (a five-figure range in two lines; words of 16 and 17 take a third at 768 and 390), feature 28, `length` 35. Six features a package is our limit, not a measured one; the intro, the offer, the blurb and the pill keep the caps they had. `--check --extra-lines=tiers.name,tiers.price:2 --no-floor=tiers.price` 0 failing, `--seeds` 0 over.

**Proved.**
- `inline-probe` PASS at 1440 and 768, 34 slots each, no dead click; `ringText` and the tags are ledgered off. `focus-probe --prime` PASS at the three widths, 45 controls each.
- `reach`: `ringText` and `badgeMode` move design 2 alone, at 768 and 390 (three probes added).
- No packages, three and six; a price that is a sentence, *POA* and a range; no tags in common; every field at its cap; an empty head.
- Published at 1920, 1440, 768 and 390: each tab by a real click, Enter or Space, a second press clearing it, with an ink ring; every *Enquire* by a click and by Enter, landing on the form. Under the gallery, under the header, before the form and between the bio and the media. No page error, no sideways scroll.
- The two-server digest against `bc5f84d`: all ten templates on the canvas (1,470 renders) and Paperback live (147). Only pricing at `arch=2&theme=6` moves. The first canvas run also showed 0.1 px text widths in 69 untouched renders of Paperback and Headliner; the *before* side re-run on a fresh server took them to none. `npm run build` passes.

### For the user (section 7)

1. **A price holds 17 characters**: `£12,500 – £18,000` fits. The placeholder allowed 21. A wordy one, such as *From £500 a night*, takes three lines at 768 and 390.
2. **A package shows six features at most** at this layout (15 before). Each past the second makes the 390 row taller.
3. **`from` is not printed beside a price with no figure**, such as *POA*. Every other layout prints its unit there.
4. **At 768 the lilac row's record is drawn in ink**, not yellow like its words: the lines are under 1 px and yellow would barely show.
5. **The calendar's package step reads these four packages** while pricing is on layout 3 with its samples, since it reads the page's own list.
6. **With no package on the list the page prints *No packages yet.***, published too, as layout 1 does.
7. **The Featured label, the features heading and the small print are not drawn here**, so their boxes leave the panel at this layout. What was typed is kept and comes back on a layout that prints it.

### Settled in section 8 — the map (2026-12-29)

**Eight user calls (2026-12-29), all as recommended.**
1. **The counts.** The canvas has no date, so it counts every gig as upcoming (`Upcoming · 5`, `Past · 0`). Published, each gig is counted by its date on the day of the visit; one with no real date stands under *All* alone. A tab at 0 is faded and does nothing.
2. **`See all gigs` is a button at every width.** It opens the rest in place and reads `Show less` while open. Five rows rest at 1440 and 768, three at 390. It stands where rows are hidden; the 1440 canvas draws it always, as the frame does.
3. **A pin for every gig**, all twelve: the first five in the frame's seats, seven in ours. The pins under the lit tab all show, listed row or not, and the foot line counts them.
4. **A press lights the pair**: the date tile pink with white type, the pin yellow and half as big again. A second press clears it. A pin whose row is hidden opens the list first. The keyboard presses the venue; the pins are for the mouse.
5. **Nothing is lit at rest.** The tiles go cyan, blush, yellow by the gig's place in the whole list, so a tab recolours none.
6. **Sold out marks the ticked gigs alone**, a pink pill where *Tickets* stands. The sample sells nothing out here.
7. **`Tickets` opens the gig's address**: on every row of the canvas, published only where there is one (JP-302). The `↗` opens directions.
8. **The seal is at 1440 alone**, with the three states, starting on Rotating, its words a field.

**What is drawn** (`EncoreSection.jsx`): `PaperbackMap3` on `s.v2 && s.paperback`, after the section's hooks and seam, handed `{ chip, setChip, sel, setSel, allGigs, setAllGigs }`: no new hook. Its numbers are in `PAPER3_MAP`, `'map'` is in `PAPER3_STAGES`. White, under `PaperbackWedge` in `vm.seamAbove` (deep on the left) and `PaperbackBlobFoot` on `vm.blobAbove`.
- **The map is the frame's drawing** (call 7 of session 0), drawn from its own top left at the frame's scale. A longer list lengthens the card at 1440 and moves no pin. The streets are lines; the two roads take each frame's own crossing, angle and weight.
- **The head stands as tall as the seal's foot** while the seal is drawn, so an emptied heading leaves the first row's link clear of it.

**Measured**: 916.05 tall at 1440 (916) and 992.7 at 768 (993). At 390 it is **743.3 against 700.1**: call 2's button is 43.2 of it, and with three gigs, so no button, it is 699.1.

**Fields**: `kicker` at design 2 too; new `chipAll`, `chipUpcoming`, `chipPast`, `ticketsLabel`, `footLabel`, `ctaLess`, `ringText` and `badgeMode`, read there alone; `soldLabel` there too. `MAP3_PAPERBACK` in `COPY3` seeds them, but `footLabel` follows the picked town's country until it is typed over (`mapCountryOf`). A control's word reads its seed again when emptied. `base`, `status`, `updated` and `expand` leave Paperback's design 2, which has no seat for them. The gigs are the shared sample's: the frame lists the same five.

**Caps** (`limits.mjs map --themes=6 --designs=2 --upright`): `heading` 21, `kicker` 45, `ringText` 30, venue 24, month 6, day 4; city 20 and time 13 stand. The tabs are held to 10 each, `ticketsLabel` to 12 and `soldLabel` to 10, under what each holds alone, so three tabs stay on a line and a venue keeps one beside a pill at 390. `footLabel`, `cta` and `ctaLess` are 20, ours. `--check` 0 failing, `--seeds` 0 over.

**Proved.**
- `inline-probe` PASS at 1440 and 768, 33 and 32 slots, no dead click; `ringText`, `ctaLess` and `soldLabel` are ledgered off, and `INLINE_HEAD` names the rows past the fifth. `focus-probe --prime` PASS at the three widths, 54 controls each. No photo slot.
- `reach`: the eight new keys move design 2 alone, but `ctaLess`, which only a click draws (eleven probes added).
- No gigs, one and twelve; past, undated and sold-out gigs; a month past its cap (*September*), which still sorts its gig by its real date; every field at its cap; every field emptied, which is what showed the seal over the first link.
- Published at 1920, 1440, 768 and 390, with the sample and with twelve gigs: every tab, row, pin, `Tickets` and `↗` by a real click, the tabs, venues and button by Enter or Space too, and the first of each link by Enter, the pairs lit and cleared, a pin opening the list, the links lighting nothing, every pin clear of the others. Under pricing, the repertoire, the header and the gallery, and before the footer. No page error, no sideways scroll.
- The two-server digest against `892b3cb`: all ten templates on the canvas (1,470 renders), and seven templates' map, pricing, gallery and repertoire live (336). Only the map at `arch=2&theme=6` moves. The seal fix came after; it is inside `PaperbackMap3`, and the maps of four templates were digested again. `npm run build` passes.

### For the user (section 8)

1. **The phone page is 43 px taller than its frame**, for the button (call 2).
2. **The pins do not stand where the venues are.** They are the frame's drawing (session 0's call 7), a seat each in the list's order. The town, though, changes the foot line's first word, and the radius its last.
3. **The published sample shows no `Tickets`**, since no sample gig has an address, and no `See all gigs` at 1440 or 768, since all five show.
4. **The rings read `30 mi` and `60 mi`**, a quarter and a half of the radius, as the frame has them, and follow it.
5. **A long venue is cut at 24 letters** (26 before), a month at 6: *September* is printed short. The three-letter months the sample uses are safe.
6. **A tab at 0 still takes the keyboard's focus**, and is announced as unavailable.
7. **With no gigs the page prints *No dates yet.***, published too, and the map stays.
8. **The `↗` and `Tickets` take the browser's own focus ring**; the tabs, venues and button take an ink one.

### Settled in section 9 — the form (2026-12-29)

**Seven user calls (2026-12-29), all as recommended.**
1. **The seal is the frames'**, at all three widths and under the gradient, so it reads dimmed. Rotating / Static / Hidden, starting on Rotating; its words are a field.
2. **The price line: each part leaves with its own.** `from / event` stands beside a figure alone, the stars go with the bookings line, and with both emptied the line is not drawn.
3. **The height is the photograph's**: 660 / 765 / 662 are minimums. The section grows only when its copy and card fill it, or when the copy would reach the seal. The sent message keeps the card's height.
4. **The heading takes the first name**, as the frame does (`Book Kai for your event`). A name starting with *The* stays whole.
5. **The hints are the frame's grey**, `--ph: 0.607` (`PAPER2_FORM_PH`, layout 2's).
6. **Errors as at layout 2**: a 4 px pink keyline inside the box's own, and the reason in black Figtree Bold directly under the first refused box, one at a time.
7. **On a wide window the photograph fills it.**

**What is drawn** (`EncoreSection.jsx`): `PaperbackForm3` on `s.v2 && s.paperback`, after the section's hooks and seam, handed layout 2's bundle (`g`). Its numbers are in `PAPER3_FORM`, `'form'` is in `PAPER3_STAGES`. From the back: ink, the photograph at 85 %, the seal, the gradient (left to right at 1440, top to bottom at 768 and 390), `PaperbackWedge` in `vm.seamAbove` (deep on the right), `PaperbackBlobFoot` on `vm.blobAbove`, the copy and the card.
- **The photograph is layout 1's viewer file** (call 6 of session 0), seated at `50% 22%` (`P3_FORM_POS`), read off the 1440 frame. An upload is centred.
- **The card's boxes** stand one a line at 1440 and in pairs at 768 and 390, an odd last one full width, so the 390 card's third row is the email box (call 8 of session 0).

**Measured**: 660 / 765 / 662, the frames' heights. The card is 299 at 1440 before its turn and keyline, 252 at 768, and 221 at 390, where the frame's has no email row.

**Fields**: `photo` at design 2 too; new to design 2 `ringText` and `badgeMode`; `available`, `para`, `cta` and `ringText` seeded by `COPY3.form`, the boxes by layout 2's list (`Wedding…`). `note` left design 2, since the frames print none. Caps: heading 28, `para` 210, price 23, unit 52, bookings 47, button 43, script line 43, labels 30, hints 22, `ringText` 30, the name 40.

**Checks**
- `limits --check`: every field passes; the run still exits 1 on `who.title`, since a name kept whole wraps by design. `--seeds`: 0 over.
- `inline-probe` PASS (13 slots at 1440 and 768), `photo-probe` PASS with `--blank` and `--drop`, `photo-aspect` PASS at three widths, `focus-probe --prime` PASS (19 controls a width). `reach` (eight probes added: the two seal states, `available`, `para`, `note`, `price`, `bookings`, `photo`) agrees with every `in` row it measures and with `IDENTITY_READS`; `note` moves nothing.
- Canvas states: five and eight boxes (707.7 and 933.8 at 1440; eight are 791.5 and 699.4 at 768 and 390), the price line's parts emptied, no photograph, a 40-letter name.
- Published at 1920, 1440, 768 and 390: every box typed into; the email, the unreal date and the past date each refused and each cleared by typing; the mail's address, subject and body read (its link was stopped, so no mail app opened). The submit went by a real click at 1920 and 768 and by Tab and Enter at 1440 and 390; *Write another* by Enter at 1440 and by a click at the other three. Every field at its cap at once, the price with a figure so its note prints too: nothing clipped, nothing on the seal; the section grows at 390 alone, to 716.2 with an error up.
- Published at 1440 and 390 under the map, pricing, the gallery, the calendar, the repertoire (the blob), the media, the bio, the header and the testimonials: the wedge takes each neighbour's ground, and the height never moves; under the repertoire at 768 too, with its blob. No page error, no sideways scroll.
- The two-server digest against `89cc33a`: the form on all ten templates, canvas and live (240 renders), and every section of Retro, Editorial and Paperback on the canvas (441). Only the form at `arch=2&theme=6` moves. The first whole-page run showed some 70 Paperback renders 0.1 px apart; the old server's own two runs disagreed the same way, and two later comparisons were clean. **Warm the old server before taking its digest.** A production build passes.

### For the user (section 9)

1. **DJ and MC are treated as *The* is**: *DJ Marlow* stays whole, where the first word alone would print *Book DJ for your event*. That goes past call 4 as you answered it.
2. **The phone card is one row taller than its frame's**, for the email box, so the copy stands higher over the photograph. The section is still 662.
3. **The bookings line drops under a long price** (`Price on request` at 1440 and 390), kept to the right.
4. **With the photograph removed the band is plain ink** under the gradient, with no initials.
5. **A click on the seal does nothing on the canvas**, where the photograph lies behind it; its words are edited in the panel.
6. **A long name or extra boxes make the section taller than its frame.** A 40-letter name is 768 at 768 and 714.6 at 390.
7. **The seal crosses the singer's face at 1440 and 768**, as the frames have it.
8. **The photograph is enlarged about 1.25 times at 1440, and about 1.67 at 1920** (the file is 1152 wide), so it is softer on a wide window.
9. **The line under the button is not printed here**, since the frames have none, so no Paperback layout prints it now; what was typed is kept.
10. **After the submit or *Write another* is pressed by keyboard, the focus returns to the page**, because the button that held it is gone.
11. **A slanted section moved to stand under the form opens with a black wedge**, the form's ink, under the photograph's straight foot. The testimonials, its neighbour in the frames, have no slant.
12. **At 768 and 390 an error lifts the copy 9 to 11 px** while it shows, since the card grows inside a section that keeps its height.

### Settled in section 10 — the testimonials (2026-12-30)

**Seven user calls (2026-12-30), all as recommended.**
1. **Every review is on the wall.** Six to eight take a third row at the same height, with no card alone on a row and nothing to press.
2. **A short list widens its cards** to fill the row, the rating card first. With no review the rating card takes the whole row.
3. **A quote is capped at 190 characters and its card grows**, the type staying the frame's size.
4. **A card's colour is its place in the list**: white, yellow, white, cyan, blush, then round again. A name prints on any of them.
5. **The rating card's parts go one by one.** An emptied score takes the `/5` and the stars; an emptied line leaves the score; with both emptied the card is not drawn and the reviews close up. No review count takes a seat.
6. **The stars are drawn from the score**, to the nearest half: 4.9 is five, 4.5 four and a half. A score that is not a number from 0 to 5 has no stars and no `/5`. The *Star rating* box leaves this layout's panel, its text kept.
7. **The sample reviews are the frame's five**, at this layout alone, two of them named.

**What is drawn** (`EncoreSection.jsx`): `PaperbackTestimonials3` on `s.v2 && s.paperback`, after the section's hook and seam, of which it reads nothing. Its numbers are in `PAPER3_TESTIMONIALS`, `'testimonials'` is in `PAPER3_STAGES`.
- **No card is turned** in the frames, at any width; only the script line leans. **No wedge and no blob**: the section is not in `PAPER3_WEDGE`, so the repertoire's purple blob ends at that section's own foot.
- **The rows** are `PB3_WALL` and `pb3Rows`: twelve columns, 3 : 5 : 4 then 5 : 4 : 3, a last four in twos. At 768 the rows are 708.54 wide in a 716.53 column, as drawn, which keeps the offsets inside the column.
- **A review with a name or a role** has a sparkle, and a name brings the disc of its initials; one with neither is a centred quote. A row with nothing in it draws no card.
- **The keyline is padding on an ink box**, not an inset shadow, which would show a hair of the ground against an ink offset.
- `sectionVm` resolves `vm.testiScore` (`score`, `line`, and `stars` as five of 0, 0.5 or 1), so the block does no arithmetic on copy.

**Measured**: 910 / 859.6 / 864.7, against 910 / 860 / 865. Every quote breaks into the frame's number of lines at 1440 and 390, and at 768 without the typed breaks (a frame fault).

| Reviews | 1440 | 768 | 390 |
|---|---|---|---|
| none to two | 595.5 | 543.5 | 309.8 to 448.1, unnamed |
| three to five | 910 | 859.6 | 517.3 to 586.5 for three and four unnamed, 864.7 for the sample |
| six to eight | 1224.4 | 1175.8 | 718.8 to 857.2, unnamed |
| eight, everything at its cap | 1225.8 | 1421.8 | 1854 |

**Fields**: `eyebrow` at design 2 too; `stars` left it (`Paperback: [1]`); `rating` has a Paperback hint. `TESTI3_PAPERBACK` in `COPY3` seeds the script, the line and the reviews. Caps: script 43, heading 21, line 85, score 4, quote 190, name 26, role 41.

**Checks**
- `limits --check` with `--upright --extra-lines=quotes.who:2,quotes.role:2,sub`: 0 failing. `--seeds`: 0 over.
- `inline-probe` PASS (13 slots at 1440 and 768, no dead click), `focus-probe --prime` PASS (24 controls a width, three widths), `photo-probe` PASS with no slot, since no photograph is drawn, so `--blank` and `--drop` were not run. `reach` for this section's keys agrees with every `in` row it measures and with `IDENTITY_READS` (`testimonials.sub` is a new probe). The rest of `reach` was not run to its end.
- Canvas and live renders of 26 states at three widths: none to eight reviews, each part of the rating card emptied, 4.5, `4,0`, `A+`, no head, a role with no name, a blank row, unbroken words and Japanese. Nothing leaves its card.
- Published at 1920, 1440, 768 and 390: under the form, directly under the repertoire, under the header and between pricing and the map, then with one review, eight, and every field at its cap. No page error, no sideways scroll. The section draws no control: a click on every node changes nothing, and Tab goes from the form to the footer. Under it the calendar's wedge turns white, and the map, white itself, draws none.
- The two-server digest against `19387b0`: all of Paperback on the canvas (147 renders) and live, and the testimonials of the other nine templates (108). Only the testimonials at `arch=2&theme=6` move. A first run, with both servers read at once and `reach` running, showed some 70 renders 0.1 px apart; run one after the other, they agree and the old server repeats itself. **Take the two digests one after the other.** A production build passes.

### For the user (section 10)

1. **The colours of the disc and the sparkle are ours on three of the five cards**, since the frames name only the two white ones: cyan disc and pink sparkle on yellow, blush and amber on cyan, yellow and pink on blush.
2. **A white card with no name is a plain centred quote**, without the sparkle. No frame draws one.
3. **A long surname breaks inside the word in the narrowest card at 768** (165 wide): `Montgomery-Clark` does, and the longest name the box takes stands on three lines there.
4. **A list of three, four, six or seven makes rows of two**, 5 : 7 then 7 : 5. The frames have only rows of three.
5. **With one or two reviews the section is about 315 shorter** than the frame at 1440 and 768: one row, not two.
6. **A couple keeps its `&` in the disc** (`Sarah & Tom` reads `S&T`), as at layout 2.
7. **A score takes a comma as well as a point** (`4,5`).
8. **The stars are not announced to a screen reader**, as the score beside them says the same.
9. **The repertoire's purple blob is cut straight** where the testimonials stand directly under it at 768 and 390, as it is above any section with no slant.
10. **The review's date is not printed**, as before at this layout; what was typed is kept.

### Settled in section 11 — the footer (2026-12-31)

**The footer is layout 2's *Statement*, as decision 3 says, and the check found one fault in it.** The two pages' frames were read again: 47 leaves each, the same type, fills and words, at most
0.016 / 0.008 / 0.004 px apart. `FOOTER_DESIGNS` folds `arch` 1 and 2 onto the one design, and the two render the same: in the harness at three widths, canvas, live and with this page named, and
published on setup cards 2 and 3 at four widths, every box and word alike (only the seal ring's generated ids differ).

**Two user calls (2026-12-31), both as recommended.**
1. **At 1440 the links and the pill start at the head of their column**, at 56 and 212, as both frames draw them. Ours were centred down it, 68.8 px lower (124.8 and 280.8). The frame's column does centre its
   rows, but it is as tall as they are, so nothing moves; section 12 of layout 2 read that as centring in the block. **Setup card 2 moves too**, as it is the same block. 768 and 390 do not change.
2. **The repertoire draws no blob where the footer stands directly under it** (`vm.blobOff`, off `below`; 768 and 390). Both are the same indigo, so the blob ended in a flat cut, 178 and 174 px wide.

**Ours against the frames** (published): 503.97 / 780.91 / 699.92 tall, against 504 / 781 / 700, and every line of type starts within about 2 px of the frame's. What differs is the words' own width: *Shows* for
*Shows/coverage* (a recorded frame fault), and the pill, 129.0 / 113.4 / 90.4 wide against 129.3 / 116.4 / 88.1, whose arrow is a drawing and not a glyph. The rest is how two renderers set the type.

**Checks**
- Published at 1920, 1440, 768 and 390, under the testimonials, the form, the map, the repertoire, the gallery, pricing, the calendar alone, the media, the bio and the header: it meets each straight, its
  height never moves, the wave reaches both edges at 1920, no page error, no sideways scroll.
- **Every link and the pill, by a real click and by Enter, at the four widths** (72 landings): each section's top lands within 1 px of the pinned bar's foot and its first line at least 44 px below it. Tab takes the
  eight links, then the pill, then leaves the page. Each shows the browser's own ring, whose white line is 10.5 to 1 on the indigo. On the canvas no link has an `href`.
- **Sections removed**, at the four widths:

| Removed | `Book now` goes to | The links |
|---|---|---|
| nothing | the form | eight, four and four |
| the form | the calendar | *Enquiries* goes: four and three |
| the calendar | the form | all eight; the calendar has no link of its own |
| both | pricing | *Enquiries* goes: four and three |
| all but the header, the map and the footer | nowhere: a plain pill, no tab stop | *Shows* alone |

- Every field at its cap with a 37-letter name, canvas and live: nothing leaves the page or meets other copy, and the height holds. Live too with sixteen links (the section grows 10 px at 1440), one link, none, no pill, and neither.
- `inline-probe` PASS at 1440 and 768 (11 slots, no dead click, `ringText` off), `focus-probe --prime` PASS (21 controls a width, three widths), `photo-probe` PASS with no slot: layout 2's counts. `limits footer --themes=6
  --designs=1 --upright --check` 0 failing, `--seeds` 0 over, `reach` with `ONLY=footer.` as every `in` row says. **The footer's design here is 1, not 2**, so `limits` and `reach` measure the same renders as at layout 2.
- The two-server digest against `4718cdf`, one server after the other: all of Paperback on the canvas and live (147 renders each), the footer and repertoire of the other nine templates (189), and both with
  `&below=footer`. Only the footer at `arch=1&theme=6` on the desktop moves, and the repertoire at `arch=2` above a footer at 768 and 390. A production build passes.

### For the user (section 11)

1. **Setup card 2's footer changed with this one**: its links and pill stand 68.8 px higher at 1440. The root `index.html` keeps the old one until the sweep refreshes it.
2. **The calendar has no link in the footer**, on any page, as in the frames. The Links box can add one.
3. **With no form, calendar or pricing on the page `Book now` still looks like a button** and does nothing, as on every template.
4. **The blob is still cut straight above the testimonials** (section 10's ninth), where the ground changes from indigo to white.

### Settled in section 12 — the proofs (2026-12-31)

*(On `9f33172`; `origin/main` fetched first, still `6608019` and an ancestor. The whole layout-3 page, setup card 3, at theme 6, one probe at a time, on a Vite server of the session's own (port 5210).)*

**The page passes whole. No section's drawing, field or cap changed.** What they corrected is two scripts, a comment, some notes and, on the user's call, one line of the shared player (below).

- **`inline-probe`, 1440 and 768: PASS.** 170 and 158 slots hit, which is each section's own Settled count and their sum: header 11, bio 6, media 11, calendar 1, gallery 3, pricing 34, form 13, testimonials 13 and footer 11 at both widths, repertoire 34 and 23, map 33 and 32.
  0 WRONG, NOT-RESTORED, MISSING, UNREACHED, COVERED or dead click, 62 slots ledgered off a width. 10 are paged at 768 (the third set), and two are not drawn there (`setsNote`, and `See all gigs` with five gigs). Three nodes a width are the seals' rings under other pieces, each ledgered, and two are the map's `30 mi` and `60 mi`, which no field prints.
- **`focus-probe --prime`, 1440, 768 and 390: PASS**, 294 controls a width, 0 failing, 0 shared-line, no section unprimed.
- **`photo-probe`, 1440 and 768: PASS** as `--check`, `--blank` (7 appended) and `--drop`: 10 slots a width (header, bio, form, and the gallery's seven), 13 and 11 clicks, the media's five artworks off. **`photo-aspect`: PASS** at the three widths.
  - **The plain `--check` passed three runs in three**, where sections 1, 2 and 6 saw it fail. The fault was still there, until the call below: over 40 timed clicks the dialog's picture was first seen 230 to 341 ms after the click, and the script looks at 160. It passes when the page is busy enough to answer late. A copy that waits 700 passes too.
- **`limits`**, each section with its own flags: `--check` 0 failing in ten of the eleven, and in the form `who.title` alone, by design (section 9). `--seeds` 0 over in all eleven.
  - **Specs with no Paperback number.** 28 name neither Paperback nor `'*'`: 26 on fields no Paperback layout reads and two seal rows (the calendar's and pricing's) no Paperback tree prints. None has a Pop row to fall to, so none caps anything. Read here through the shared or `'*'` number: `header.cta1` 16, `cta2` 14 and `tags` 22, `media.heading` 20, pricing's `intro` 240, `offer` 59, `blurb` 160 and `tags` 26, the repertoire's song `tags` 18 (3 a song) and set `length` 10, and the form's `para` 210.
  - **Caps the placeholder had and this page keeps**, measured now on its own trees, so none is too long: `rowCta` 12 (48 measured), `offer` 59 (68), `intro` 240, `blurb` 160, `para` 210 and the quote's 190 (all open at 400), `cta1` 16 (31), `cta2` 14 (44), `tags` 22 (40) and six of them (8), `media.heading` 20 (20), a set's `length` 10 (41), a gig's `city` 20 (55) and `time` 13 (48), `map.cta` 20 (53), `rating` 4 (4), `fields.label` 30 (31), `priceUnit` 52 (65). `pricing.tiers.tags` was not measured again.
- **`reach.mjs 6`, to its end** (14,112 renders): every `in` row it measures at design 2 (the footer's at 1) and `IDENTITY_READS` agree. Two rows look like misses and are not: `map.soldLabel` moves only with a gig ticked, and a gig's year only with a date for *today*, which the script does not pass (with one, 2025 counts as past and 2027 as upcoming).
  - **One probe was blind and is fixed**: `repertoire.sets` typed into a *Weddings* set, which Paperback's layout-3 sample does not have. It now types into *Cocktail hour* too, and moves layout 3 on Retro, Lime, Grunge, Editorial, Pop, Lattice and Paperback, the seven it was run on.
- **The ledgers**: each `Paperback.2.` row was taken out in turn and the page's slots compared, with the sample and with fuller content. All act but one, `INLINE_LINES`' `Paperback.2.map.gigs.city`, which says what the shared `*.2.` row says; it stays, as one of the four that describe that list. None was removed.
- **The two-server digest against `6608019`**, the old server first, each warmed by a whole throwaway run: ten templates, 1,500 renders a side on the canvas and 1,500 live, the footer at `arch=2` included. **Outside Paperback nothing moves. In Paperback, the eleven sections at `arch=2` at three widths, and the footer at `arch=1` on the desktop** (section 11). Each server repeated its own Paperback renders exactly.
  In the row's left column (120 a side) Paperback's bio, media and calendar move at every `arch`, as in session 0: the harness's wrapper is Paperback's own width there.
- **The two calls it asked** (user, 2026-12-31: yes to both).
  - **`photo-probe.mjs` waits for the crop dialog's picture** (1.8): an open dialog with no picture yet is read again until it has one, for up to 1.5 s, after a click and after a drop. Layout 3 passes at both widths as `--check`, `--blank` and `--drop` with the counts above, its header and bio three more times, and Retro's and Editorial's layout 1 too (Editorial's at 1440 alone).
    A copy that never sees the picture still ends FAIL.
  - **The shared player's stuck pause icon is fixed** (3.10): `goTo`'s no-address branch calls `setPlaying(false)` itself, since `load()` drops the queued pause event. In all 40 layouts (ten templates, layouts 1 to 4) a silent track now stops the player's *playing*, also when picked straight after the first, and the first track plays again after it.
    Section 3's workaround in `PaperbackMedia3` went with it. The media's digest against the tree before the fix (120 renders on the canvas, 120 live): 0 on the canvas; live, one run differed by 0.1 px in 13 files (ten of Paperback's, three of Headliner's layout 4), and three repeats of all 120 were identical.
- `npm run build` passes. **Corrected in the docs**: CLAUDE.md's *in progress* and its line on where the caps were measured, the `specAt` counts there and in `data.js`, the notes of the gallery, media and testimonials that still said layout 3's old caps stand, and the blob's list in `notes/templates.md`.

### For the user (section 12)

1. **The root `index.html` is still the old one**, for the sweep to refresh.

### The sweep — the record (2026-12-31)

*(On `paperback-layout-3` at section 12's `13c45f1`, committed on the user's word before the start. `origin/main` `6608019`, fetched first and again before the build, is an ancestor. Two Vite servers of the sweep's own, 5251 on the working tree and 5252 on a worktree at `13c45f1`. Static servers on 8951, for the two builds, and 8953, for the root. The walks are scratch scripts, not committed.)*

**The six decisions**, asked first, all answered as recommended and built: the wave stretches to a longer page and to a wider window; a slanted section meets the layout-3 form straight; the form hands the keyboard's focus on; *Availability* lands 24 px under the bar; the Tracks hint is reworded. The questions are in *Open calls*.

**What was built.**
- **The wave** (`PaperbackPageWave`). `tail` is a number now, the px of the foot the next section covers, and a section that runs past the wave's end stretches it to its own height (`cqh`); past a window of about 2025 it is widened with the window. With 6 and 8 tracks at 1440 and 8 at 768 and 390 no band turns back in points; at 2560 it reaches both edges; the sample page's heights do not move.
  The answer named the row; the media standing alone uses the same code, so it stretches too (3.7).
- **The form's neighbour** (`underForm3`): the wedges of layouts 2 and 3 are not drawn directly under it.
- **The focus**: Enter on the submit goes to *Write another*, Enter or Space there to the first box, with the page still. A pointer's click moves nothing. Paperback's layout 2 and Midcentury are as they were.
- **`vm.landTop`**: the calendar's `scroll-margin-top`, published and in the row alone. The heading lands 24.2 under the bar's foot and stays there as the page scrolls on; in Preview too.
- **Three faults the mixed pages showed, mended without being asked for**: the repertoire's blob spilled pink below the slant of the map under it (768 and 390); it ended in a flat cut over a section of its own indigo, the layout-1 map and layout 2's pricing, where it is not drawn now, as over the footer (`belowArch`, a new input to `sectionVm`); and with no risen repertoire under it the 1440 row ended in a 49 px strip of mirrored wave (`rowRisen`).

**Proofs.**
- **The two-server digest** against `13c45f1`, all ten templates, 1,470 renders a side on the canvas and 1,470 live. Foretold: the media at layout 3 alone at desktop. **That render moved in both, and nothing else**. With a layout-3 form named above, 31 of Paperback's 147 move: the slanted sections of layouts 2 and 3, and that media. With the repertoire named above, that media alone. In the row, 0.
  `belowArch`, on Paperback (147 a side): with a neighbour named below and no layout, that media alone moves; with the layout-1 map or layout 2's pricing named, the layout-3 repertoire at 768 and 390 loses its blob and nothing else moves; with the gallery, 0.
  The digest does not read `clip-path` or `scroll-margin-top`, so the blob's new cut and the calendar's landing were checked by eye and by measure.
- **The probes**, on the whole page again: `inline-probe` 170 and 158 slots, `focus-probe --prime` 294 controls a width, `photo-probe` 10 slots a width as `--check`, `--blank` and `--drop`, `photo-aspect` at the three widths: PASS. `limits --check` for every section touched at layout 3, and for layout 2's five slanted sections, each with its own flags: 0 failing, but the form's `who.title` and the third of layout 2's perks at 390, both by design. `--seeds` for all twelve: 0 over.
  Layout 2's `inline-probe`, `focus-probe` and `photo-probe` were not run again: its renders are digest-identical unless a layout-3 form stands above.

**1. The published page, setup card 3**, at 1440, 768, 390 and 1920, as seeded, and at 1440 and 390 with fuller content (8 gigs, two past; 5 sets). No console error, no warning, no sideways scroll.
- **Heights** at 1440: 900 · the row 2134 · 733 · 909 · 1126 · 916 · 660 · 910 · 504; at 768: 1024 · 1219 · 1381 · 749 · 860 · 860 · 860 · 993 · 765 · 860 · 781; at 390: 844 · 809 · 1050 · 420 · 572 · 648 · 1348 · 743 · 662 · 865 · 700. Every join is flush.
- **Links**: 37 a page at 1440 and 1920, 38 at 768 and 390, each landing within 0.5 px of where it should. The pinned bar is 81.75 / 70.78 / 54.47 tall, hidden and inert at the top.
- **The menu** at 768 and 390 opens from the header and from the pinned bar; Escape closes it and gives the focus back.
- **Controls.** The media plays, pauses and switches; the calendar's arrows and days, a pick taken back; *View full set* opens and closes; the repertoire's discs; the gallery's tiles and viewer (arrows, wrap, Escape, the focus handed back); pricing's three tabs; the map's tabs, venues, *See all gigs* and directions; the form refuses a bad address, builds its mailto from a good one, shows the sent message and comes back with what was typed.
- **The row at 1440**: the calendar sticks 24 under the bar beside the bio and the media, at windows 789, 900 and 1080 tall, and lets go 48 px before the repertoire.
- **Keyboard: 66 stops at 1440 and 1920, 59 at 768, 52 at 390**, 72 on the fuller page at 1440. Every stop is ringed, on screen and clear of the bar. The pinned bar has 10 stops at 1440 and 2 below; an open menu 11.
- **Resizes** (20 widths from 1921 to 360 and back): the same height on every return.
- **Against the frames**, exported again and laid beside the page at the three widths: no difference but those in *Open calls*. The page is 8792 tall at 1440 (the frame 8792), 10323 at 768 (10324) and 8645 at 390 (8592).

**2. Mixed pages**, published at 1440, 768 and 390: each section on layout 3 in a layout-1 and a layout-2 page and the reverse, moved sections, the calendar and the repertoire deleted, a video on the page, both footers. 62 pages, 2,131 joins, no gap and no sideways scroll, and the three faults above; the pages that showed them were run again after the fix (8 pages, 233 joins), clean.
What stays is in *Limits*: the wave stops at a plain wedge under any section but the layout-3 repertoire.

**3. The setup modal and the pickers.** Card 3 shows the page it opens, and each of the eleven layout menus shows the fitted section. Cards 1, 2 and 4 publish eleven sections each, with no gap and no error.

**4. The player**, published, on Paperback (card 3), Retro (card 3) and Lime (card 1): a track with a sound file plays and shows the pause sign; one without, picked next, stops it, and every sign goes back to play. Looked at by eye on all three.

**5. The refresh.** `npm run build` and `build:standalone` pass. The standalone file is **19,831,160 bytes, 108,155 more than the 19,723,005** it replaces: code alone, no new photograph. `published.html` is unchanged. Both were copied to the root.
- **The two-build digest** against the file it replaces, every template at Desktop, Tablet and Mobile: **card 4 is byte-identical**; card 3 differs in Paperback's three widths, the pass's own; card 2 in Paperback's desktop footer, 13 boxes 52 px higher on the canvas (11.1); card 1 in nothing of Paperback's.
  Beyond those, a few boxes on cards 1 and 2 differ by 0.1 px from run to run, in Midcentury, Backline, Lattice and Paperback. One of them, Midcentury's phone on card 2, came out one way from the old file and the other from the new three times running, so both were walked five times more: each file gives both. It is rendering noise.
- **The shipped file**, served from the root: `page-check.mjs Paperback 2,0,1,3` publishes every card with no error, and the whole-page walk passes on it at 1440 and 390.

**6. The docs.** `CLAUDE.md`, `README.md`, `plans/README.md`, `plans/CONVENTIONS.md`, `notes/templates.md` (*The sweep*), and the calendar's, form's, map's, media's and repertoire's notes.

**Not observed.** No video was seen to play: this machine blocks YouTube. The external links were not followed. Preview was opened for *Availability* alone. No real phone, no touch, no screen reader.

### For the user (the sweep)

1. **Three faults were mended without being asked for** (*What was built*): the blob over the map, the blob over an indigo section, and the strip under the 1440 row.
2. **The wave also stretches where the media stands alone**, which your answer did not name.
3. **The Tracks hint's new wording shows at Paperback's other layouts too**: a hint can differ by template, not by layout.
4. **Card 2's footer changes with this build**: its links and pill stand 68.8 px higher at 1440 (11.1, your call in section 11).

## Open calls — everything the pass hands the user, in one place

Sorted at the sweep (2026-12-31) from the *For the user* lists of session 0 to section 12, which stay above as the record. The number is the section and its place in that list. What a later session settled is left out (0.1, 0.3, 1.8, 2.8, 2.9, 3.8, 3.10, 4.8, 10.9, 12.1).

### Needs a decision — all six answered at the sweep (2026-12-31), each as recommended

1. **The wave on a long page (5.1, with 3.7)**: stretch it to fit (built). It turned back in points about 200 px above the row's foot with seven tracks.
2. **The wave on a wide window (1.3)**: widen it to the window (built). Plain lilac showed at both edges past about 2056 px.
3. **A slanted section under the form (9.11)**: meet the form straight (built). It opened with a black wedge.
4. **The focus after the submit by keyboard (9.10)**: hand it on, at this layout (built).
5. **Where the bar's *Availability* link lands (4.9)**: 24 px under the bar (built). It was 72.
6. **The panel's wording (3.12, 1.5)**: reword the Tracks hint (built); the label *Line under your name* stays, shared with every template.

### To check before a real artist publishes

- **The sample page looks emptier published than in the editor**: its six bookings stand in June 2025, which has passed, so the calendar opens on the present month with the days gone faded and no big numeral (4.1, 4.2); no sample gig has a ticket link, so no `Tickets` shows (8.3).
- **An artist's own sets lose the sample moods (5.4)**: a set not named like one of the frame's three reads *6 songs* until its mood and length are typed.
- **Pins do not stand where the venues are (8.2)**: the map is a drawing.
- **`Say hi` needs an enquiry form or a calendar on the page (2.6)**, and the footer's `Book now` a form, a calendar or pricing (11.3); with none they are plain pills.
- **A calendar already on layout 3 in an open draft shows as layout 3 now (0.2)**, where it folded onto layout 1.

### Where ours differs from the frames

- **Header**: 390 keeps `Book now`, 768 has `Menu` for three links, and 1440 every section link for five (1.1); six tags for four, the colours taken in turn (1.2).
- **Bio**: the town in full for `MCR`; the genres in the header's order (2.3), on two rows at 390, so the card is 33 px taller there (2.4).
- **Media**: short track titles (3.1), the release under the title (3.2), the clock and its marks from the track's own length (3.6).
- **Calendar**: month arrows, which the frames lack; at 390 they stand 6 px higher in a six-week month (4.7).
- **Repertoire**: the disc that leads nowhere is dimmed.
- **Gallery**: 7 photos where the frame says 15 (6.2).
- **Pricing**: the 768 rows print the hours, the features and `from`, and the Festival is lilac there, as at 1440; its record is ink, not yellow (7.4).
- **Map**: 43 px taller at 390, for the button (8.1).
- **Form**: an email box on the phone, so the copy stands higher over the photograph (9.2).
- **Testimonials**: the disc's and the sparkle's colours are ours on three of the five cards (10.1).
- **Footer**: `Shows` for *Shows/coverage*, as in the bar; the calendar has no link in it, as drawn (11.2). **Setup card 2's footer changed with this one: its links and pill stand 68.8 px higher at 1440 (11.1).**

### Limits worth knowing

- **Caps**: a calendar heading 20 (4.5), the repertoire's 15 (5.6), the gallery's 13 (6.1), a track line 38, cut from its end, the time first (3.9), a price 17 (7.1), six features a package (7.2), a venue 24 and a month 6 (8.5). The bio's pass shortens a name past 42 where the header prints 80, and holds the act type and the town to 27 each (2.10).
- **Not edited on the canvas**: the pass's chips (2.1) and the seals' rings (9.5); the panel edits them.
- **Emptied words leave their disc**: the header's seal with the note (1.4), the bio's with the record (2.5). An act type is one chip for each part between its `·` (2.2).
- **Not drawn at this layout, and kept**: track artwork (3.3), a song's artist (5.5), pricing's Featured label, features heading and small print (7.7), the line under the form's button (9.9), a review's date (10.10).
- **Media**: the bars do not seek (3.5); a long Japanese or Chinese title takes three lines at 390 (3.11).
- **Long names**: a hyphenated one sets smaller than it needs to on the pass (2.7) and can break inside the word in the narrowest review card (10.3); a long one makes the form taller than its frame (9.6). *DJ*, *MC* and *The* keep the name whole in *Book Kai for your event* (9.1).
- **Calendar**: fixed words for the legend and the pill (4.3), weeks from Sunday (4.4), a wave of its own at 768 and 390, as drawn (4.6).
- **Empty room and uneven cards**: an opened set stands about 80 px below its neighbour at 768 (5.2), and a set of one or two songs leaves half its card empty (5.3); six photos make the large one three rows tall (6.3), fewer leave holes on the canvas alone (6.5), none leaves the heading alone (6.6); one or two reviews make one row (10.5), three, four, six or seven make rows of two (10.4).
- **A photo added while the editor shows Mobile is framed tall (6.4).**
- **Pricing and map**: no `from` beside a price with no figure (7.3); the calendar's package step reads these four packages (7.5); *No packages yet.* and *No dates yet.* are published too (7.6, 8.7); the rings are a quarter and a half of the radius (8.4); a tab at 0 takes the focus and says it is unavailable (8.6).
- **Form**: the bookings line drops under a long price (9.3); with no photograph the band is plain ink (9.4); the seal crosses the singer's face at 1440 and 768, as drawn (9.7); the photograph is enlarged 1.25 times at 1440 and 1.67 at 1920 (9.8); an error lifts the copy 9 to 11 px while it shows (9.12).
- **Testimonials**: a white card with no name is a plain centred quote (10.2); `S&T` for a couple (10.6); `4,5` is a score (10.7); the stars are not read aloud, the score is (10.8).
- **The blob is cut straight above the testimonials (11.4)**, and the same happens in a mixed page where a layout-2 band's disc or blob ends over another layout's slant.
- **Keyboard**: the media's disc and rows have a yellow ring (3.4); the map's `↗` and `Tickets` the browser's own (8.8).

### Outside this pass

- **Layout 2's 3 px outlines draw at 2 px (1.6)**, by a rounding layout 3 avoids.
- **The pinned bar can stay over the header's own until the next scroll (1.7)** when the window is resized and jumps to the top in the same instant (`notes/nav.md`).
- **The focus still drops to the page after a keyboard submit at Paperback's layout 2**, as it did here (layout 1 was not tried).

## The prompt for section 13

```
Paperback layout 3, section 13: the end-of-pass sweep.

Plan: plans/paperback/layout-3.md. Branch: paperback-layout-3 (session 0 and sections 1 to 11 are committed, last 9f33172; section 12, the proofs, is in the working tree unless I have committed it since). git fetch first and say whether origin/main (6608019 on 2026-12-31) is still an ancestor. If section 12 is not committed, ask me whether to commit it before you start. Do not commit or push until I ask.

Read CLAUDE.md, the plan (all of it), plans/lattice/layout-2.md ("The sweep — the record", "For the user (the sweep)" and "Open calls") as the model, plans/CONVENTIONS.md, and notes/templates.md (Paperback; Paperback · layout 2; Paperback · layout 3).

1. Sort the plan's Open calls into: needs a decision, to check before a real artist publishes, where ours differs from the frames, limits worth knowing, outside this pass. Keep the numbers and leave out what is struck. Ask me the ones that need a decision, the recommended answer first, with measured numbers, and wait. Build what I choose.
2. The published page on card 3 at 1440, 768, 390 and 1920: every link and its landing, the pinned bar, the menu, every control (media, calendar days and arrows, the repertoire's View full set and discs, gallery tiles and viewer, pricing's switch, the map's tabs, venues, links and See all gigs, the form refused and filled), and a keyboard walk with every stop counted and ringed. At 1440 also the composed row: the sticky calendar beside the bio and media, its release, and where the bar's Availability link lands. Resize across 1180 and 820 and back. No sideways scroll, no console error. Compare each section with its frame once more.
3. Mixed pages, published: each section on layout 3 in a layout-1 and a layout-2 page and the reverse, moved sections (the row undone, the repertoire's blob over each neighbour, a slanted section under the form), the calendar deleted, a video on the page, both footers. Look for gaps and wrong seam colours. Then the setup modal's card 3 and every layout picker's thumbnail. Cards 1, 2 and 4 publish.
4. The player, published: section 12 fixed the stuck pause icon in the shared Media (setPlaying(false) in goTo). Check it by eye on Paperback and two other templates: play a track with a sound file, then pick one without.
5. Digest any source change against the commit before it, one server after the other, each warmed first, and say first which renders may move. A single live run can differ by 0.1 px (seen on Paperback and Headliner): repeat it before reading anything into it. Run again the probes of every section you touch, with the flags in its Settled block (photo-probe now waits for the dialog's picture, so no scratch copy is needed).
6. The docs: CLAUDE.md (Paperback's layout-3 paragraph like its layout-2 one; every line that says the sweep and root build are still to come; the keyboard line with the walk's counts), notes/templates.md and the section notes, plans/README.md, plans/CONVENTIONS.md and README.md.
7. Last: npm run build and build:standalone, copy dist-standalone/index.html and public/published.html to the root, record the size and its growth over 19,723,005 bytes in CLAUDE.md, and run the two-build digest against the root file it replaces: cards 1 and 4 and the other nine templates must not move; on Paperback's card 2 only the desktop footer may (11.1). Check the file as served from the root.
8. Write "The sweep — the record" and "For the user (the sweep)" in the plan and close its status line.

Run the probes one at a time. Port 5173 may be serving another project: start this one's Vite on a free port and pass BASE= to the scripts. Do not edit source/ while a run is going.

Then stop and tell me what is left for me to do.
```
