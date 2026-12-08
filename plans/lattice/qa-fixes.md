# Lattice QA: JP-237 … JP-249

## Context

QA tested Lattice's layout 1 against the frames (file `ORILFywSzuadscu6RzskCW`; masters `1:306` / `1:8953` / `1:9934`;
per-section node ids in [`layout-1.md`](./layout-1.md), *The sections*). Almost nothing here is a bug in the code: the
tickets reopen layout 1's recorded choices (call 1 A, the standing copy removals, and the *Open calls*), on QA's
ruling of 27.11 that the design comes before the earlier client subtasks (`1amvuf5xq2v`). Headliner
([`../headliner/qa-fixes.md`](../headliner/qa-fixes.md)) and Backline ([`../backline/qa-fixes.md`](../backline/qa-fixes.md),
[`../backline/qa-round-3.md`](../backline/qa-round-3.md)) got the same tickets, so most of the machinery exists.

**User call (2026-12-03)**
- **The header matches the frames** (JP-237, 238, 239): wordmark, inline links at desktop, menu button on the right,
  the `■ Manchester, UK  DJ · Live Act` line. **Book Now stays at 390**, though the frame has none (Headliner's call:
  it is the hero's only booking button). **All nine nav links stay** (JP-033), where the frame draws eight. This is the
  opposite of Paperback's 2026-12-02 answer, and is Lattice's alone.

**Assumed when planning, not asked** (the user may overrule; each goes in the QA reply)
- Every fix is **Lattice's layout 1 alone**. Two exceptions in reach: the footer has one design, and `Shows` is said by
  every Lattice menu and footer.
- Reopened removals follow the house shape: **editable fields, seeded with the frame's words, uncased, not drawn when
  emptied.** Values that change are computed.
- **The `[ 00N ]` numbers are the page's count** (Backline's JP-196, `eyebrowNo`), three digits, **with the enquiry form
  taking a number it does not draw**: the default order then prints the frames' own 001 … 007 and 009, and a reorder
  renumbers. The calendar's and testimonials' literal `007` / `009` join the count. The bio's number is the one on its
  foot line.
- **The gallery's `· Club night` gets a new caption field** for the resting photo's slot alone (session 2 has the rule).
- **The role stays `DJ · Live Act`** (Headliner's user call): the form frame's `DJ · Live Band` comes from the same field.
- **The bio's foot keeps `Manchester, UK`**: one header `location` feeds the hero line (`MANCHESTER, UK`, JP-239), the
  bio's vertical rail (the same) and the foot, where the frame alone drops `, UK`. *[Reversed 2026-12-08, user call: the foot prints the town (*Retest*, below).]*
- **JP-248 reverses the recorded JP-089 answer** (no chip lit at rest) for Lattice, as Backline's, Headliner's and
  Paperback's did.

**Branch:** `lattice-qa-fixes`, off `origin/main` (`799822d` when planned; fetch first). Session 1's first commit holds
this plan and its row in `plans/README.md`. One commit or more per session. Push and PR only when asked.
**Digest baseline:** `799822d`.
**Code:** `source/src/builder/` (`EncoreSection.jsx`, `EncoreBuilder.jsx`, `data.js`, `photos.js`).
**Each session ends with a commit and a paste-ready prompt for the next one, then stops.**

## The tickets, sorted

| Ticket | What | Kind | Session |
|---|---|---|---|
| JP-249 | Default texts: map dot, `/ event`, form placeholders, curly quotes, footer `Shows` (role and bio foot: not changed; the foot reversed 2026-12-08) | Seeds | 1 |
| JP-248 | Pricing: `Solo` lit at rest | Rest state | 1 |
| JP-245 | Media rests on track 02, clock and progress | Rest state | 2 |
| JP-246 | Gallery rests on `IMG_02 · Club night` | Rest state + caption | 2 |
| JP-247 | Map: no `Sold out` | Arm of an existing field | 2 |
| JP-237 | Header 1440: wordmark and inline links | Header bar | 3 |
| JP-238 | Header 768 / 390: menu button on the right | Header bar | 3 |
| JP-240 | Header 1440: Book Now 7–9 px low | Deliberate offset, removed | 3 |
| JP-239 | Hero: town and act type line (390 avatar 30 px low) | Fields reopened | 4 |
| JP-241 | Bio: `KM / BIO`, `[ 001 ] —— Structure · Bio_01` (768 / 390 47 px short) | Fields | 5 |
| JP-242 | Media: `[ 002 ] —— Top tracks`, `5 / 5 featured` (42–46 px short) | Fields | 5 |
| JP-243 | Eyebrows `[ 003 ] Media`, `[ 004 ] Repertoire`, `[ 005 ] Shows / coverage`, `[ 006 ] Pricing` | Fields | 6 |
| JP-244 | Gallery: `Kai Mercer` over `Gallery` | Derived line | 6 |

## Rules for every session

- **Read first:** `CLAUDE.md`, this plan, `layout-1.md` (call 1, the touched sections' *Settled* records, *Open calls*),
  `notes/<cat>.md` for each touched section (*Lattice*, *Backline*, *Headliner* entries), `notes/templates.md`, and the
  matching session record in the Headliner and Backline QA plans.
- **Read all three frames** of every node a ticket touches before writing code (`create_session`, then the
  `figma-design-to-code` skill before `get_design_context`). QA's list and screenshots are not the measurement. The frames
  are an HTML-to-Figma import; watch for the import artefacts `layout-1.md` records.
- **Reuse existing field keys** (`eyebrow`, `refNote`, `countLabel`, gallery `kicker`, `soldLabel`) and widen `in` to
  Lattice's layout 1. Keep the other templates' behaviour byte-identical.
- **Caps:** a reused field's spec either names templates (and `specAt` then reads **Pop's** row for Lattice, or nothing)
  or is a single number Lattice would silently inherit. Give each an explicit Lattice row, measured with
  `limits.mjs <cat> --themes=5 --designs=0`, then `--check` and `--seeds`. No seed over its cap.
- A field needs `FIELDS`, `cv()` in `sectionVm`, markup, a `reach.mjs` probe, a measured cap, an updated hint, notes. A
  panel hint that describes Lattice's old behaviour is now wrong.
- A changed shared seed becomes a resolver used by **both** `sectionVm` and `fieldSeed` / `repeaterRows` (a heading's
  fallback is also in `EditPanel`'s chain). Shared constants don't move.
- **Frame defaults act only on seeded content.** An artist's own list never opens on track 2, hides packages or shows a
  gig as sold out.
- **Restored rows undo the compensations for their removal** (held desktop seats, the media's 390 `top: 98`, the bio's
  flank padding). Re-check every touched section's root height against the frame at 1440 (× 0.82), 768 and 390.
- **Drop each `INLINE_OFF` row that stops being true**; add one, with its reason, for anything the canvas can't edit.
  A derived node that can print what a field prints is `data-markup`.
- **Digest gate:** themes 0–4 and 6–8 at zero rows, and Lattice's layouts 2–4 too. Allowed differences: `Shows` in every
  Lattice menu and footer; the footer (one design); anything a session changes in shared track or gallery art, named in
  its record.
- `EncoreSection` stays effect-free, inline styles only.
- **Probes** at the end of a session, per touched section: `inline-probe.mjs --theme Lattice --layout 1 --cat <cat>
  --width 1440,768 --check`, `focus-probe.mjs --prime --check`, `photo-probe.mjs` (`--check`, `--blank`, `--drop`) where a
  photo is involved. Do **not** refresh the root `index.html` until session 7.

## Session 1: seeds and the lit tab (JP-249, JP-248)

| Item | Change | Seam to start from |
|---|---|---|
| Map dot | `Manchester, UK` → `Manchester` under the marker | `LatticeMap` prints `s.mapHome` (`mapBaseStat`, name and country). A Lattice layout-1 reading of the map's own town; the heading and *Based in* foot stay. Check `mapHome`'s other readers |
| Pricing unit | `/event` → `/ event` | `priceUnitSeed`. Measure the `unit` and `tiers.name` caps again (Headliner's name cap fell by one) |
| Form placeholders | `DD / MM / YYYY`, `Approx.` | `formFieldsSeed` (`FORM_FIELDS_BACKLINE`; check the rest of its rows match the Lattice frame) |
| Review quotes | curly `“ ”` | `quotesSeed` (`QUOTES_BACKLINE`). Re-check line counts and the quote's fit (`quotes[].wordEms`) |
| `Shows` | `Shows/Coverage` → `Shows` | `themedNavLabel` and `footerLinksSeed` (generalise `FOOTER_LINKS_HEADLINER`). Moves the Lattice header menu on every layout |
| Role `DJ · Live Band` | **not changed** | reply only |
| Bio foot without `, UK` | **not changed** *[reversed 2026-12-08]* | reply only |

**JP-248:** widen `tiersSeed` (`TIERS_BACKLINE`) and `vm.tierRest` to Lattice's layout 1. Check `LatticePricing` reads the
resting tab, the lit tab is the frame's teal, a second press clears it, the cards keep their seats, and the longer tag
list fits. An artist's packages that don't all carry the first tag rest on none.

### Session 1, result

**Done 2026-12-03**, on `lattice-qa-fixes` off `origin/main` at `799822d` (it had not moved). Frames read at all three
widths: map `1:796` · `1:9429` · `1:10401`, pricing `1:915` · `1:9547` · `1:10518`, form `1:1147` · `1:9778` · `1:10748`,
testimonials `1:1222` · `1:9851` · `1:10821`, footer `1:1251` · `1:9880` · `1:10850`, header `1:308` · `1:8955` · `1:9936` (only
1440 draws inline links). Every new seed is Lattice only, through a resolver `sectionVm` and the panel share.

- **JP-249, map.** The town under the marker is a new `vm.mapMarker` (`mapPlaceLabel`, cut at 16): `Manchester`.
  `vm.mapHome` is unchanged (the Retro and Lime-tree travel cards read it).
- **JP-249, pricing.** `PRICE_UNIT_LATTICE` `/ event` (layout 1). Caps measured again: `unit` 29, unchanged;
  `tiers.name` measures 15 and stays at 16, as before; `tiers.tags` count 3, unchanged.
- **JP-249, form.** `FORM_FIELDS_LATTICE` (Backline's list): `DD / MM / YYYY`, `Approx.`; the other rows already matched.
- **JP-249, testimonials.** `QUOTES_LATTICE` (Backline's list): curly `“ ”`. Lines 3 / 3 / 4 and roots 598.6 / 730 / 730,
  unchanged; the width table already carries both marks.
- **JP-249, `Shows`.** `themedNavLabel` names Lattice, and the footer seeds `FOOTER_LINKS_LATTICE`. The menu says `Shows`
  (to `#map`) on all four Lattice header layouts.
- **JP-249, not changed** (reply only): the role `DJ · Live Band` and the bio foot without `, UK`. *[The foot reversed 2026-12-08.]*
- **JP-248.** `tiersSeed` and `vm.tierRest` cover Lattice's layout 1. At rest *Solo* is lit (teal under `#111`) over all
  three cards, canvas and live; a press on it clears it and it stays cleared; *Trio* filters to two cards that keep
  their numbers and grounds; a list where one package lacks `Solo` rests on none. `LatticePricing` needed no code.

Calls:
1. **The marker's town is derived, not a field**, and `data-markup`: it prints the word the seeded heading and a gig's
   city print, so unmarked it would take or lose their clicks. It opens nothing on the canvas. The marker's box and square
   carry the mark too: with the label alone marked, a click on the square or the gap under it opened Heading (clicked in
   the editor at 1440 and 768; `inline-probe` clicks glyphs only and did not see it).
   `CLAUDE.md`'s list of `data-markup` nodes and its footer / seed mentions wait for session 7.
2. **`inline-probe` learned `data-markup`**: such a node that prints a slot's words and opens nothing is now listed as
   `accepted` (before: UNREACHED, failing) and is no dead click. A node marked by mistake would pass the same way.
3. **The pricing small print keeps its Oxford comma**: Lattice's frame sets it (Paperback's and Headliner's don't).
4. **Paperback's menu keeps `Shows/Coverage`**; its footer already seeded `Shows`. No ticket here touches it.

Checks (final code): `npm run build` passes. Digest, nine templates against `799822d`, 1296 renders: 18 differ, all
Lattice layout 1 (footer, also with `page=2`, form, map, pricing, testimonials, at three widths), each the change
above; no root moved; the other eight templates and Lattice's layouts 2–4 are at zero rows (the digest does not open
the menu: walked live). `limits.mjs pricing,form,testimonials,footer,map,header --themes=5 --seeds`: 0 over;
`--designs=0 --check` on the first five: 0 failing. `inline-probe --cat map,pricing,form,testimonials,footer` (1440, 768,
`--check`): PASS, 95 slots hit, 0 dead click, the marker accepted. `focus-probe --prime --check` on the same: PASS, 145
controls a width, 0 failing. `photo-probe --cat form` (`--check`, `--blank`, `--drop`): PASS. The header was not edited,
so it got no section probe; its menu was opened live. The marker's second and third marks came last: after them the
build passes, Lattice's 144 renders are byte-identical to the first run's, and `inline-probe` and `focus-probe` on the map
pass again. Pricing's and testimonials' probe counts equal the baseline's (30 and 4 slots); pricing lists a seventh
`off`, the new `Solo` tag.

## Session 2: rest states (JP-245, JP-246, JP-247)

**JP-245, media.** Widen `vm.mediaCue` to Lattice (`sampleList`'s rule; `../backline/qa-fixes.md`, session 2). Row 02 is
then marked and the card reads `02 / 05`.
- **Check the pictures.** In QA's crop the frame's sleeve looks like row 01's thumbnail, not row 02's. One field feeds
  row and sleeve; Headliner moved the cover to index 1 of its track art and let the thumbnail differ. Read the frame's
  fills before touching `LATTICE_TRACK_ART`, and say which other layouts draw it.
- **Clock and progress.** The canvas should already draw `NOW_PLAYING`'s `02:28` / `04:22` with all bars lit (verify).
  The published `00:00` is the real element's clock and stays: **no faked progress**. The idle published meter is dimmed
  where the frame's bars are all lit; if it can read as the frame does before first play without claiming progress, say
  how, else leave it.
- **The title** is the cued track's (`Manchester at 3am`). The frame's `Night Rain` is in no list: reply only.

**JP-246, gallery.** `LatticeGallery` opens on index 2 and prints `IMG_03`; the frame prints `IMG_02 · Club night`.
- Read **which strip tile's picture** the frame's viewer shows, then choose: open on index 1 and make that slot the
  viewer's picture (reorder the seed, or a viewer picture as Backline's slot two has). The resting picture must still
  match the frame. Check `SEEDS.Lattice.gallery`'s other readers.
- **`· Club night`** has no field. Proposed: a caption field for the resting slot, seeded `Club night`, drawn after
  `IMG_02` on that slot alone; the seed only while the slot holds the sample picture, a typed one always. Other slots
  print `IMG_0N`. Record the call.
- **`— 15`** is a count the page doesn't have: the counter stays computed (`02 — 07`). Reply only.

**JP-247, map.** Widen `sellsOut` and `soldLabel` to Lattice's layout 1 (JP-208 / JP-222's arm): the frame's filled orange
`■ Sold out` pill in the tickets pill's seat, `gigSoldOut` over the **stored** index, drawn on the canvas and live, with
or without a tickets link. `GigsField` then shows its tick; the gig columns' caps are measured beside the pill.

### Session 2, result

**Done 2026-12-03**, on `lattice-qa-fixes` after `4e54c8c`. Frames read: media `1:419` · `1:9052` · `1:10024`, gallery
`1:588` · `1:9221` · `1:10193`, map `1:796` · `1:9429` · `1:10401`. The frames' fills were matched to the repo's photos
byte for byte.

- **JP-245.** `vm.mediaCue` covers Lattice's layout 1 (`sampleList`'s rule): row 02 is marked and the card reads
  `02 / 05` over `Manchester at 3am`, canvas and live. The canvas clock and all-lit bars were already there. The published
  meter is now all lit until the visitor chooses a track (`chosen`), under the real clock's `00:00`; after the first pick
  it splits as before.
- **JP-246.** The viewer opens on slot 2 and prints `IMG_02 · Club night`; no tile is ringed at rest. `LATTICE_PHOTOS.gallery`
  slots 2 and 3 are swapped, so the viewer is the frame's picture. New field `openCaption` (*Opening photo caption*,
  Lattice layout 1, cap 15), `galleryOpenSeed`, `fieldSeed`'s new `seedImages`.
- **JP-247.** `sellsOut` and `soldLabel` cover Lattice's layout 1: the orange `■ Sold out` pill in the tickets pill's
  seat, canvas and live, with or without a link. Against the frames: pill 95.7 x 26 (95.73), the seeded row 68.5 at 768
  and 101 at 390 (68.48 / 100.97). `GigsField` shows its tick.
- **Reply only:** the frame's `Night Rain` is in no list (the card names the cued track); its `— 15` is a count the page
  doesn't have (`02 — 07`).

Calls:
1. **Row 02's thumbnail departs from the frame.** The frame's sleeve is row 01's picture and one field feeds row and
   sleeve, so `LATTICE_TRACK_ART[1]` took the sleeve's picture (Headliner's JP-206 route). Rows 01–03 now show one
   picture. The other choice keeps the thumbnail and shows the wrong sleeve. Lattice's media layouts 2–4 draw the same art.
2. **The idle published meter is all lit.** Nothing is loaded and the clock reads `00:00`, so it claims no progress.
3. **The card title takes two lines at 1440 and 390** (between words), so the sleeve is 30 frame px shorter than the
   frame's at 1440 and 25 at 390. The card keeps its 466. The title was not shrunk.
4. **The gallery's frame contradicts itself** (`IMG_02` over the picture of tiles 3 and 5), so tiles 2 and 3 trade places.
   Lattice's gallery layouts 2–4 draw that strip too.
5. **`openCaption`'s seed goes with the sample photo.** It shows while slot 2 holds the seed's second picture; replacing or
   removing that photo drops it, a typed caption stays, an emptied one leaves `IMG_02`. No `data-markup`: the number, the
   dot and the pill's padding were clicked in the editor at 1440 and 768 and open nothing; the words open the field.
6. **Gig caps fell beside the pill** (Lattice layout 1): `venue` 26 → 21, `city` 20 → 14, `time` 15 → 14; `soldLabel` is
   10 (an eleventh character takes a third venue line at 390). The seeds all fit. The caps were measured apart (`venue`
   beside the seeded `Sold out`, `soldLabel` beside the seeded venue), so both at their caps may give the venue a third
   line at 390; the two together were not measured.
7. **A sold-out gig with a link shows the pill, not Tickets**, and the row stays the link (JP-208's call).

**Reversed in `layout-1.md`, for session 7 to mark** *reversed 2026-12-03* (none is its call 1, which stands):
*Settled in section 3*, calls 1 (the canvas drew row 1 and `01 / 05`) and 3 (the idle published meter started dim);
*Settled in section 4*, calls 1 (opened on the third slot) and 2 (`Club night` dropped), and call 3's `03 — 07`, now
`02 — 07`; *Settled in section 6*, call 3 (`SOLD OUT` not drawn) and its `venue` / `city` / `time` caps; and the same
items in *Open calls* (Media, Gallery, and (d)'s *no `SOLD OUT`*).

Left standing against the frames, not these tickets: the gallery's `[ 003 ] — Media` line (session 6; the 768 canvas is
1391.8 against 1438), and at the map the `[ 005 ]` line (session 6), the pager under five rows and the canvas's *Tickets*
pills on unlinked rows (JP-045). `CLAUDE.md` waits for session 7.

Checks (final code): `npm run build` passes. Digest, nine templates, 1296 renders. Against `4e54c8c` 27 differ, all
Lattice: media, gallery and map at layout 1 (three widths each), and media and gallery at layouts 2–4, where only photo
addresses changed (calls 1 and 4). One root moved, the map at 390, 1220.1 → 1253.1 (the sold-out row's frame height).
Against `799822d` 42 differ: session 1's 18 and 24 of these. The other eight templates are at zero rows.
`limits.mjs media,gallery,map`: `--themes=5 --designs=0 --check` 0 failing, `--seeds` 0 over. `reach.mjs 5`:
`openCaption`, `soldLabel` and `gigs.soldOut` move layout 1 alone. `inline-probe --cat media|gallery|map` (1440, 768,
`--check`): PASS, 11 / 5 / 30 slots, 0 dead click (the map's marker accepted). `focus-probe --prime --check` on the
three: PASS, 73 controls a width. `photo-probe` on media and gallery (`--check`, `--blank` with 7 appended, `--drop`):
PASS; it lists the viewer as `partial`, the caption pill covering 4–5 of 144 points.

Walked by hand in the editor and in Preview: the caption pill's dead spots at 1440 and 768; a photo uploaded over slot 1
keeps the caption, over the viewer drops it and empties the panel box, a typed one stays; renaming the cued track keeps
the card on 02; an upload through the sleeve writes track 2 and shows; ticking a second gig draws a second pill; Next
splits the meter; a linked sold-out row is the link, and a lit row keeps ink on orange. The published tab itself waits
for session 7.

## Session 3: header bar (JP-237, JP-238, JP-240)

**The bar** (`LatticeHero`, `LatticeBurger`, `BracketButton`; nodes `1:308` · `1:8955` · `1:9936`):
- The wordmark: nine-dot mark, name in mono caps, rule. The footer draws the same row: share one component. The name is
  `s.brand` and opens Title on the canvas.
- 1440: the links inline (all nine, `Shows` from session 1), no menu button. 768: wordmark, Book Now, menu button.
  390: the same, **Book Now kept** (user call). The open menu's X and Book Now stand where the bar's do (`RightMenuRow`).
- A fit in `data.js` → `vm`, in `headlinerNavFit`'s order (tighter gaps, smaller name, then the menu button; never an
  overlap). Azeret Mono is monospaced, so it is arithmetic. Walk: a long name, a long button label, Minimal, two nav
  sections, none, 33 wide or non-Latin characters.
- **Stop and ask the user** if either gate fails: all nine links inline at 1440 with the seeded name; and the seeded
  name, Book Now and the menu button together at 390. Both are user calls, so neither a link nor the pill is dropped on
  a session's own say.

**JP-240.** The desktop bar's `27` top padding is deliberate (section 1): at the frame's `20` the canvas's section toolbar
covers Book Now's label and a click opens nothing. Take the frame's value at every width, and follow Backline's route for
its covered pill (an `INLINE_OFF` row; read it first, and what it does to the 768 click). Measure the published bar
against the frame afterwards.

### Session 3, result

**Done 2026-12-03**, on `lattice-qa-fixes` after `14f90f7`. Frames read at all three widths: bar `1:312` · `1:8959` ·
`1:9940` (headers `1:308` · `1:8955` · `1:9936`), footers `1:1251` · `1:9880` · `1:10850`. **Both gates passed**, so no link
and no pill was dropped: at 1440 all nine links stand at the frame's 24 gaps with 126 frame px clear on each side (the
frame leaves 187.5 around eight), and at 390 the name, Book Now (129.9) and the button stand together.

- **JP-237.** At 1440 the bar is the wordmark, the nine links centred between it and the pill, and Book Now; no button.
- **JP-238.** At 768 and 390: wordmark, Book Now, menu button on the right (the pill kept at 390). The open menu's Book Now
  and X stand where the bar's do, and its links on the bar's gutter.
- **The wordmark** is `LatticeWordmark`, shared with the footer (the footer digests to zero rows against `14f90f7`). The name
  is `s.brand` and opens Title on the canvas, as do the mark and the rule beside it (nothing marked `data-markup`).
  `LatticeBurger` is gone: the frame's glyph is `HeadlinerBurger`'s, byte for byte.
- **The fit** is `latticeNavFit` (`data.js`) → `vm.ltNav`, a count of Azeret Mono's one advance.
- **JP-240.** The bar is 20 from the top at every width.
- **Published against the frames:** at 1440 mark `48.98, 32.98`, rule ending `237.65` (frame 237.8), pill `1261.17, 20,
  129.84 × 43.98` (`1261.07, 20, 129.97 × 44`); at 768 pill `549.02, 21` and button `695.89, 20` (the frame's); at 390 button
  `320, 20` (the frame's) and name at `24`. Hero heights unchanged.

Calls:
1. **JP-240 costs the canvas its click on Book Now**, ledgered as the plan asked (`INLINE_OFF`
   `Lattice.0.header.cta1`; the panel edits it). Measured in the editor before the row: at the 1440 and 1560 windows a
   click on the left quarter of the words still opened the box and one from 45 % on hit the toolbar (pencil and arrows);
   at 1280 and 1181 it took all of them. **On the Tablet tab every point on the words opened, and the row takes that away
   too** (the ledger is per design). `inline-probe` slides its aim along covered words, so it would pass
   without the row: dropping the row is the other choice, and gives tablet and wide windows their click back.
2. **The fit's order.** 1440: the rule shortens, gaps 24 → 16 and clearances 32 → 24, the name down to 10, then the links
   go behind a menu button. 768 / 390 (and 1440 with no inline links): the rule shortens or goes, the name down to 10,
   Book Now's padding 22 / 12 → 14 / 8, the name cut with `…` (at least four characters), and last the pill's label
   sets smaller (only a long label in a wide script at 390).
3. **At 390 the seeded rule is 26.7 of the frame's 64**, and the pill stands 4 from the button's box: the frame draws no
   pill there. *Book a Free Call* takes the rule and sets the name at 10.9; a 16-character Japanese label there cuts the
   seeded name to `Kai M…` and sets smaller itself.
4. **At 1440** a 61-character name keeps all nine links (rule gone, name near its floor); a 69-character one gives them to
   the button. With no nav sections there is no button at 1440; narrow widths always have it.
5. **The bar scales down with a row narrower than the frame's** (`min(px, cqw)` in its own container): the canvas in a
   1440 window sets it at 0.92 of the rest of the hero, which stands at fixed px, and at 1181 at about 0.7; a phone under
   390 scales it too. It never scales up. The published desktop is zoomed, so it is the frame's from 1180 to 1440.
6. **With no inline links at 1440** (a very long name) the button stands at the right, as at 768.

**For session 7's docs:** `CLAUDE.md`'s header-bar bullet gains Lattice (wordmark, links, button on the right, the fit,
the ledger row); `layout-1.md`'s call 1, *Settled in section 1* (*The bar*: hamburger left, no wordmark, and the 5.7 px
drop) and *Open calls* (*Standing-rule calls* (a) for the bar, and the header's 5.7 px) are *reversed 2026-12-03*;
`notes/templates.md`, `notes/nav.md` and `notes/footer.md` (the shared wordmark) want the same.

**Seen, not this session's:** with a 33-`W` name the footer's wordmark scrolls the published page sideways under 390 (49 px
at 320, 9 at 360), the same at `14f90f7`.

Checks (final code): `npm run build` passes. Digest, nine templates, 1296 renders: against `14f90f7` 6 differ, Lattice's
header layout 1 (and its fold, `arch` 4) at three widths; against `799822d` 48, those and sessions 1 and 2's 42, all
Lattice. Layouts 2–4 and the other eight templates are at zero rows. The open menu of 68 other header renders (nine
templates, layouts 1–4, 1440 and 390; Lattice's layout 1 apart) is identical to `14f90f7`'s. Fit walk in the harness,
21 content cases (long, wide, Cyrillic, emoji and Japanese names; long and empty button labels; Minimal; two and no nav
sections) at nine widths from 320 to the 1180 canvas: no overlap, nothing past the row. Published tab: the seed at 12
widths from 1920 to 320 and seven cases at five: every inline and menu link scrolls to its section, Book Now to the
form (to pricing on the two-section page; no link where there is no section), the X closes, no page errors; the one sideways scroll is the footer's,
above. Editor: the wordmark clicked at 1440, 768 and (a cut name) on the Mobile tab opens Title; the template card, the
setup modal and the layout picker draw the bar. `limits.mjs header --themes=5 --designs=0 --check`: 0 failing (`title`
80, `cta1` 16); `--seeds`: 0 over. `inline-probe --cat header,footer` (1440, 768, `--check`): PASS, 18 slots a width, 0
dead click, 3 off. `focus-probe --prime --check` on both: PASS, 32 controls a width. `photo-probe --cat header`
(`--check`, `--blank`, `--drop`): PASS; it lists the header background as `partial` (114 of 138 points open at 1440, 125 of
135 at 768), the bar's and the hero's type covering the rest.

## Session 4: the hero line (JP-239)

Widen the header's `kicker` and `location` `in` to Lattice's layout 1 and drop their `Lattice.0` ledger rows
(1–3 stay). The line: teal square, town in ink, act type in orange; over the name at 1440 and 768, between card and name
at 390, where the card must then stand at the frame's height. Re-run the title's fit with the long-name stress cases and
measure both caps. Hero stays 750.

### Session 4, result

**Done 2026-12-03**, on `lattice-qa-fixes` after `94e3c99`. Frames read: `1:308` · `1:8955` · `1:9936` (the line `1:359` ·
`1:8992` · `1:9964`).

- **JP-239.** Layout 1 draws the line: an 8 teal square, the town in ink, the act type in orange (`text/3`), 20 apart and
  18 over the name; at 390 between the card and the name. It is the header's own `location` and `kicker`, both now listed
  in the header's panel, and their two `Lattice.0` ledger rows are gone (1–3 stay). The hero is 750; no root moved.
- **Published against the frames** (the real app): at 1440 square / town / act type at x `275.1 / 303.1 / 439.1` (frame
  `274.96 / 302.96 / 438.88`), the row's top `490.6` (`491.53`; the published hero is 749.3 tall there). At 768 `252.1 /
  280.1 / 416`, top `465.7` (`252.11 / 280.11 / 416.03`, `465.73`). At 390 the card's top is `253.9` (`253.91`; it stood
  at `286.3`), the row `479.9`, the name `512.3`, the chips `634`.
- **The title's fit** needed no change (`TITLE_SITES` untouched): in every long-name render the name's size and height are
  `94e3c99`'s (desktop canvas, also at `&fw=1088` and `838`; tablet; 390; and under those widths).
- **Caps:** `kicker` 37 and `location` 37, one line each beside the square at 390 (55 at 768, 107 at 1440). On the seeded
  page the panel's two boxes still hold 20 and 19, the bio's tighter caps.

Calls:
1. **The frame's one line is the seed's.** Each text is its own box in a wrapping row, so the act type drops under the town
   where the two don't both fit, and a text wraps inside itself only where it alone is wider than the column (a wide script
   at its cap, a phone under 390). The column grows upward. The seed holds one line down to 320.
2. **An emptied half goes; both emptied take the row and the square.**
3. **Nothing is `data-markup`.** Clicked in the editor (Desktop at 1440 and 1181, Tablet, Mobile): the town opens Location,
   the act type Small heading, the square opens nothing, and the gaps between and beside the texts open the background
   photo, as the hero's empty space does. The 18 gap under the row opens the Title on the Desktop and Tablet tabs (the
   name's glyph box reaches into it) and the photo on Mobile.
4. **Under 390 the hero still shrinks with the width, as before, and the line makes the stack there 32 frame px taller.**
   Seeded, nothing is clipped from 320 up. At 360 the card's top is 162 (was 195) and its box crosses the disc's by 4 px at
   the disc's tip; at 320 and 344 the card covered part of the disc already and covers more. With the chips and both line
   texts at their caps the last chips now clip on small phones: 60 px at 320 with the seeded name (none before), 2 px at
   360 with an 80-character one (none before), and with 80 wide letters 63 px at 360 (they cleared by 12.5) and 117 at 320
   (41 before). At 390 nothing clipped in any case tried, but in that last one the chips end 5.8 px off the hero's foot
   (52.6 before) and the card is up against the bar. **For the user:** holding the hero at 750 on phones under 390 too
   would, by arithmetic, clear the seeded overlap and every clip here but about 5 px of the 80-wide-letter one at 360. Not
   done and not tried, since it changes the hero's height on those phones.
5. **Three more meetings with the disc, all at extreme values:** at 390 centred, an 80-letter wide name now reaches it (card
   top 166 against the disc's foot at 195.5; was 198.6); on the editor's narrowest Desktop canvas (838) both line texts at
   37 run under its foot by about 2 px (the seeded page's panel stops them at 20 and 19); and on a published page 600 wide
   an 80-character name runs into it in more cases than before.
6. **An act type or town equal to a tag word for word takes the click from both** (tried with the act type `Live`: neither
   it nor the `Live` chip opens). Headliner and Backline do the same; it is new on Lattice. The seeds don't collide.

**For session 7's docs:** `CLAUDE.md`'s header-bar bullet (Lattice's layout 1 prints the act type and town too), the
`FIELDS` / header copy and the Lattice paragraph; `layout-1.md`'s call 1, *Settled in section 1* (the kicker row gone, the
two ledger rows) and *Open calls*, *Standing-rule calls* (a), marked *reversed 2026-12-03*; `notes/templates.md`'s
standing removals bullet (this session added the paragraph *The hero line* beside it).

Checks (final code, but for a comment reflow after them: the build passes and Lattice's 18 header renders are unchanged).
Digest, nine templates, 1296 renders, one tree at a time: against `94e3c99` 6 differ, Lattice's header layout 1 (and its
fold, `arch` 4) at three widths; against `799822d` still 48, all Lattice. `limits.mjs header --themes=5 --designs=0
--check`: 0 failing (`title` 80 and the chips' 22 hold on the taller stack); `--seeds`, all twelve sections: 0 over.
`reach.mjs 5`: `header.kicker` and `header.location` reach layout 1 (and 5, which folds onto it). `inline-probe --cat
header` (1440, 768, `--check`): PASS, 9 slots a width, 0 dead click, 1 off (`cta1`). `focus-probe --prime --check` on the
header, bio, form and calendar: PASS, 52 controls a width. `photo-probe --cat header` (`--check`, `--blank`, `--drop`):
PASS; the background is `partial` at 112 of 138 points open at 1440 (114 before) and 121 of 135 at 768 (125). Published tab
at nine widths from 1920 to 320, seeded: no sideways scroll and no page error. The setup modal's card 1 draws the line.

## Session 5: bio and media labels (JP-241, JP-242)

**The numbered row** (this session builds it, session 6 reuses it): `EYEBROWS.Lattice`, `vm.secEyebrow` padded to three
digits for Lattice, the number in its own span (`data-markup`), the form as a row that counts and draws nothing. Check
that every `sectionVm` caller already passes `secNo`, and the no-page fallback prints the frame's number. Backline's and
Headliner's output must not move.

**JP-241, bio.** `KM / Bio` (field `eyebrow`, seeded from the initials; two lines at 1440, one at 390) and the foot line
`[ 001 ] —— Structure · Bio_01` (number computed; words in `refNote`; emptied, the whole line goes). The 1440 flank
padding that held their seats is replaced by the real rows. Frame heights: 769 × 0.82 / 939 / 1050.

**JP-242, media.** `[ 002 ] —— Top tracks` (`eyebrow`) and `5 / 5 featured` (`countLabel`; the numbers computed and
`data-markup`, as `BacklineMedia` counts them). Undo the 390 `top: 98`. Frame heights: 1057 × 0.82 / 1404 / 1422.

### Session 5, result

**Done 2026-12-03**, on `lattice-qa-fixes` after `902e582`. Frames read: the bio `1:386` · `1:9019` · `1:9991` and the
media player `1:419` · `1:9052` · `1:10024`.

- **The numbered row.** `EYEBROWS.Lattice` (`digits: 3`), `vm.secEyebrow` and the new `LatticeEyebrow`: `[ 00N ]` in ink,
  the 40 x 1 rule, the words in `text/3`, the number `data-markup`. Its rows are the bio (`k: 'refNote'`), the media
  (`eyebrow`) and the form, which has no `k`: it counts and draws nothing. The canvas, `PublishedPage` and the edit
  panel's `LayoutPicker` already passed `secNo`; a caller with no page prints the frame's own number. Backline and
  Headliner do not move (digest below).
- **JP-241.** `KM bio` (`eyebrow`; two lines at 1440 and 768, one at 390) and the foot line `[ 001 ] —— Structure ·
  Bio_01` (`refNote`). The 1440 flank padding is gone: the three rows are real. Heights `630.55 / 939.17 / 1050.06`
  (frames 769 x 0.82 / 939 / 1050).
- **JP-242.** `[ 002 ] —— Top tracks` and `5 / 5 Featured` (`countLabel`; the numbers are the tracks drawn). The 390
  pad is 58 again and the eyebrow carries the frame's own 40. Heights `866.84 / 1404.36 / 1422.39` (1057 x 0.82 / 1404.4
  / 1422.4). The headings and the small rows read within 0.5 px of the frames, but for the desktop counter, 0.8 left of the
  frame's x: it is flush right on a 1180 canvas, where 1440 x 0.82 is 1180.8.

Calls:
1. **The bio's number counts on its foot line**, not on `KM bio`: emptying `KM bio` renumbers nothing; emptying the foot
   line takes the line and its number, and the media becomes 001.
2. **Emptied rows.** At 1440 the bio's two small rows keep their seats, so the statement does not move. At 768 and 390 an
   emptied row goes with its seat (`939` → `906` without `KM bio`, `925` without the line, `892` without both; `1050` →
   `1017 / 1036 / 1003`). The media's emptied eyebrow also gives its seat back (`1404` → `1362`, `1422` → `1336`, the
   canvas `867` → `832`). That is the height Lattice drew before this session; Backline and Headliner hold their seats.
3. **The seed is `KM bio`** (the frame's two text nodes; the ticket writes `KM / Bio`). The last word takes the second
   line, so a longer value of your own breaks before its last word; one word is one line.
4. **The counter stands beside the heading, not the eyebrow**, which keeps the head's whole width. At 390 it is at most 80
   wide, and a word over about nine letters breaks inside it.
5. **Caps:** bio `eyebrow` 39 and `refNote` 25; media `eyebrow` 25 and `countLabel` 17, the last measured with its extra
   line, as Backline's and Headliner's 18 were (one line fewer would cap it at 9).
6. **Seen, not changed:** a canvas click at the very start of a word puts the caret before the space ahead of it
   (`caretAt` counts non-space characters). It is every template's.

**For session 6:** the table's `k` reads a scalar field. The testimonials' words are a repeater column (`quotes.when`),
and a row with no `k` gets no `vm.secEyebrow`, so the literal `009` needs the number on its own; decide the same for the
calendar's `007`. `LatticeEyebrow` draws the whole row from `vm.secEyebrow`.

**For session 7's docs:** `CLAUDE.md`'s Lattice paragraph and `secNo` passage; `layout-1.md`'s *Settled in section 2*
(the removed `KM / BIO` and reference line, the flank padding, the 892 / 1003 heights), *Settled in section 3* (no eyebrow
or counter, the 390 `top: 98`, 832 / 1362 / 1376) and *Open calls* (the media eyebrow, the per-section bio and media
heights), marked *reversed 2026-12-03*.

Checks. The build and the digests are on the final code, as is a last `photo-probe --check`; the rest ran before
`LatticeEyebrow` was moved up the file and a comment reflowed, and were not run again. The build passes. Digest, nine templates, 1296 renders, one tree at a time: against `902e582` 6
differ, Lattice's bio and media layout 1 at three widths; against `799822d` 51, all Lattice (sessions 1–4's 48 and bio
layout 1's three). The first `902e582` run read 77, 71 of them Paperback and Headliner renders; run again on the same server it
read 6, and `799822d` matched the working tree on every non-Lattice render in both comparisons. `limits.mjs bio,media --seeds`: 0 over; `bio` and `media --themes=5 --designs=0 --check` (`media` with
`--extra-lines=countLabel`): 0 failing. `reach.mjs 5`: the four widened fields reach layout 1 alone. `inline-probe --cat
bio` and `--cat media` (1440, 768, `--check`): PASS, 4 and 13 slots a width, 0 dead click. `focus-probe --prime --check` on
both: PASS, 26 controls a width. `photo-probe` on both (`--check`, `--blank`, `--drop`): PASS, 6 slots a width. Real clicks
in the editor at 1440 and 768: the numbers, the rules, the gaps beside them, the space beside the counter's numbers and
the gap over the heading open nothing; `KM`, `bio` and each line's words open their own field. With a track titled `5 / 5`,
`[ 002 ]` or `Featured` and a foot line typed `[ 001 ]`, each of those opens its own field and the numbers still open
nothing (with the marks stripped off the page they open the track and the line). Walked: reorder, delete and an emptied
foot line renumber; every new field emptied, and at its cap, at the three widths. The published tab was not opened:
nothing new is live in it (session 7).

## Session 6: the remaining eyebrows and the gallery credit (JP-243, JP-244)

- **Gallery `[ 003 ] Media`:** `kicker`, seeded `Media` for Lattice's layout 1 through the table (the shared seed stays
  empty). The literal `[ 003 ]` becomes the computed number.
- **Repertoire `[ 004 ]`, map `[ 005 ] Shows / coverage`, pricing `[ 006 ]`:** `eyebrow`, widened to Lattice. QA notes
  the earlier subtasks never removed the repertoire's and pricing's.
- **Calendar and testimonials:** their words stay where they are (`heading`, `quotes.when`); the literal `007` / `009`
  becomes the computed number. Walk: reorder, delete a section, empty an eyebrow, the layout picker's thumbnail, the
  add composer.
- **JP-244:** the artist's name (derived, ink) over the credit `Gallery` (`railLabel`, teal), right-aligned beside the
  back link. No new field; the name line needs its click and focus-box verdict and a cap for a long name.
- Heights: gallery 923 × 0.82 / 1438 / 1020; map 983 / 1351 / 1454; pricing 1032 / 1572 / 2107; repertoire 1067 / 1067 /
  1555 (it stays short by the pager's seat while the seeded list is one page: say so).

### Session 6, result

**Done 2026-12-03**, on `lattice-qa-fixes` after `008f7bb`. All eighteen frames of the six sections read.

- **The rows.** `EYEBROWS.Lattice` is complete: gallery `kicker` (`Media`), repertoire, map and pricing `eyebrow`
  (`Repertoire`, `Shows / coverage`, `Pricing`, the three fields widened to Lattice's layout 1), calendar `heading`, and
  the testimonials as a row with no `k`. The seeded page reads 001 to 007 and 009; the form takes 008 and draws nothing.
- **`vm.secNum`** is new: the number alone, which the testimonials print beside the picked review's `when`. The calendar
  and testimonials keep their own markup (centred; all ink), with the computed number `data-markup`.
- **JP-243's seats:** 32 over the gallery's heading and the map's head row, 28 over the repertoire's and pricing's
  heading, inside its column.
- **JP-244:** the artist's name in ink over `railLabel` in teal, 4 apart, right-aligned in the 30.4 head row. No new
  field; the name is `data-markup`.
- **Heights** (1440 canvas / 768 / 390): gallery `756.88 / 1438.14 / 1020.06` (frames 923.09 × 0.82 / 1438.13 / 1020.05);
  pricing `845.94 / 1571.58 / 2106.77` (1031.83 × 0.82 / 1572 / 2107); repertoire `810.84 / 989.02 / 1476.58`, **78 short**
  of 1067 × 0.82 / 1067 / 1554.58 (the pager's seat: one page of seeded songs draws none); map `806.56 / 1289.48 /
  1299.45` (983 × 0.82 / 1351.47 / 1454): 62 short narrow for the same reason, and 92.5 more at 390, where the frame's four
  unticketed rows carry a *Tickets* pill that a gig with no address does not draw (JP-045; with addresses on them it is
  1391.8, the frame less the pager). Calendar and testimonials did not move.

Calls:
1. **The calendar's words are its heading**, so a heading emptied (or left as spaces) drops the row and its number and the
   testimonials move up one. The Heading box carries a Lattice hint saying so.
2. **The testimonials always count**, as the form does: their words are one per review, so a review with an emptied `when`
   draws no row and renumbers nothing, and paging the published reviews never changes a number.
3. **Emptied rows.** The repertoire, map and pricing rows go with their gap: each section is then exactly the height it was
   at `008f7bb`, at all three widths. The gallery keeps its desktop seat (the columns stand where the frame's do) and
   collapses narrow, as before; the calendar keeps its seat, as before.
4. **An emptied credit line drops the line alone**; the name stays. The name is the header's, so the gallery has no box for
   it: a click on it only selects the section.
5. **A long pair** (name or credit) drops under the back link, still to the right, and pushes the photograph down by the
   link's line.
6. **Caps:** `eyebrow` 25 on the repertoire, map and pricing; gallery `kicker` 25 (41 before the number sat beside it);
   `railLabel` 45 stands; the name in the gallery 85, two lines at 390. The header's Title box stops at 80, so the last
   never binds in the app.

**For session 7's docs:** `CLAUDE.md`'s Lattice paragraph and `secNo` passage (all of `EYEBROWS.Lattice`, `vm.secNum`);
`layout-1.md`'s *Settled in section 4* (the typed-only `[ 003 ]`, the removed name, the one-line credit, `kicker` 41),
*5*, *6* and *7* (no eyebrow, call 1; the section heights), *8* and *10* (the literal `007` / `009` and the calls to
confirm on them) and *Open calls* (the eyebrow items), marked *reversed 2026-12-03*. The notes files are done.

**Not matched, for the QA reply:** the map's `12 mile radius` (ours reads the miles the section holds), the gallery's
`02 — 15` (ours counts the photos on the page), and the heights above.

**For session 7:** the published tab was opened in neither session 5 nor 6, so the live walk at 1440 / 768 / 390 covers
both. `limits.mjs media --check` takes `--extra-lines=countLabel`. Session 4's under-390 hero question is still the
user's.

Checks (final code, but for comments: they were reflowed after the probes and walks, one once more after the digest; the
build passes on the last of them). Digest,
nine templates, 1296 renders, one tree at a time: against `008f7bb` 12 differ, Lattice's gallery, repertoire, map and
pricing layout 1 at three widths (the calendar and testimonials, whose numbers are computed now, digest as zero: the probe
reads text, not attributes); against `799822d` 54, all Lattice (sessions 1–5's 51 and repertoire layout 1's three).
`limits.mjs gallery,repertoire,map,pricing,calendar,testimonials --themes=5 --designs=0 --check`: 0 failing; `--seeds`,
all twelve sections: 0 over. `reach.mjs 5`: `repertoire.eyebrow`, `map.eyebrow` and `pricing.eyebrow` reach layout 1
alone, `gallery.kicker` layouts 1 and 4. On those six sections, `inline-probe --cat … --width 1440,768 --check`: PASS, 0
dead click, no new ledger row; `focus-probe --prime --check`: PASS, 165 controls a width. `photo-probe --cat gallery`
(`--check`, `--blank`, `--drop`): PASS, 7 slots a width. Real clicks in the editor at 1440 and 768, with a song, a venue,
a package, the calendar heading and a `when` typed as their own section's number, and the credit line typed `Kai Mercer`:
each number and the name open nothing and each typed node opens its field; with the marks stripped (the control) each
number opens the typed field, and the Heading and credit boxes land on the derived node (the other four are repeater
cells, which draw no box). The credit line is matched by its mark, not its text, so the name opens nothing there with or
without its own: its click was proved apart, with the gallery heading typed `Kai Mercer` (the name opens nothing;
stripped, it opens the Heading). Session 5's leftover click, `featured` in a media heading *Our featured picks.*, opens the
Heading at both widths. Walked: reorder, delete and each eyebrow emptied or blank renumber; the layout picker's thumbnails
print the page's numbers, the add composer's the frame's, and Preview agrees with the canvas. The published tab was not
opened: nothing new is live in it (session 7).

## Session 7: sweep, docs, build, QA reply

- Whole-page probes at layout 1, 1440 and 768: `inline-probe` (no `--cat`), `focus-probe --prime`, `photo-probe`
  (`--check`, `--blank`, `--drop`); `limits.mjs … --themes=5 --seeds` and `--check` (layouts 2–4 already fail 101 caps,
  `layout-1.md`: compare, add none); `reach.mjs 5` against `fieldReach()`.
- Full digest against `799822d`; `page-check.mjs Lattice 0`; the published tab at 1440 / 768 / 390 against the frames.
- Docs: `CLAUDE.md` (the header-bar bullet gains Lattice; the `FIELDS` / header copy; the Lattice paragraph), `README.md`,
  `notes/templates.md` and the section notes, `layout-1.md`'s call 1 and *Open calls* marked *reversed 2026-12-03* where
  they are, `plans/README.md`.
- Refresh the root `index.html` and `published.html`; the two-build digest; say what the file grew by.
- **QA reply, in the tester's language:** per ticket, and what the build deliberately does not match (the player's title
  and published clock, `02 — 15`, `Live Band`, the bio foot's `, UK`, nine links, Book Now at 390, and each call the
  sessions made).

### Session 7, result

**Done 2026-12-03**, on `lattice-qa-fixes` after `8bd606f`. `origin/main` had not moved (`799822d`). No `source/` file
changed in this session.

Probes, whole page at layout 1, 1440 and 768:
- `inline-probe --check`: PASS. 159 slots hit at each width; 0 WRONG, NOT-RESTORED, MISSING, UNREACHED, COVERED or not
  drawn; 16 paged, 39 off, 0 dead click, 1 accepted (the map marker's town).
- `focus-probe --prime --check`: PASS, 252 controls, 0 failing, 0 shared-line.
- `photo-probe`: `--check` PASS (16 slots a width, 19 clicks, no dead spot), `--blank` PASS (7 appended), `--drop` PASS.
  `partial`: the header background (121 of 135 points open at 768) and the gallery's viewer (139 of 144), as recorded.
- `limits.mjs --themes=5 --seeds`: 0 over. `--check`: layout 1 has 0 failing; layouts 2–4 fail 101 caps, the set
  `layout-1.md` records (98, and 3 of the media's under `--extra-lines=countLabel`). None added.
- `reach.mjs 5`, 9228 renders: agrees with `fieldReach()` and `IDENTITY_READS`, but for the calendar's recorded layout-3
  fold.

Digest against `799822d`, nine templates, 1296 renders a tree, one tree at a time: 54 differ, all Lattice, as session 6
left it: layout 1's header (and its fold, `arch` 4), bio, media, gallery, repertoire, map, pricing, form, testimonials
and footer (also `page=2`) at three widths, and media and gallery at layouts 2–4 (photo addresses). The other eight
templates are at zero rows.

Published tab, walked from the real app (the working tree's dev server) at 1440, 768 and 390: no page error and no
sideways scroll. All eleven sections at the three widths, 33 shots, were set beside their frames' screenshots and
compared by eye at reduced size. What differs is in the QA reply; the one difference no earlier record names is the
390 row title of track 02, which breaks after `at` where the frame breaks after `Manchester`.
- The eyebrows read 001 to 007 and 009 at all three widths. With the gallery moved first and the repertoire deleted, the
  canvas and a new publish both read 001 to 006 and 008 (the form takes 007).
- Section heights are sessions 1–6's. The gallery reads 228 under the canvas at 768 and 390 (1210.14 and 792.06): the
  three source rows with no address are not drawn live (`srcRows`, every template's rule). At 1440 the right column sets
  the height.
- Live, at 1440 and 390: the media card rests on 02 at `00:00` with the meter all lit, and a pick starts the clock and
  splits it. The gallery rests on `IMG_02 · Club night`, `02 — 07`; the arrows and *Back to beginning* step it. *Solo*
  rests lit over three cards, a press clears it, *Trio* leaves 02 and 03. Paging the reviews keeps `[ 009 ]`.
- `page-check.mjs Lattice 0`: no error or warning; every header and footer link scrolls to its section, Book Now to the
  form; the audio plays; the form refuses an empty send and composes the mailto; at 390 the burger opens and nothing
  overflows. Its `menu: opened false` at 1440 is the bar with no burger (JP-237).

Docs: `CLAUDE.md` (the header bar, `secNo`, the focus box, `data-markup`, the Lattice paragraph, probe counts, size),
`README.md`, `notes/templates.md`, `notes/nav.md`, `notes/footer.md`, `layout-1.md` (call 1, the *Settled* records and
*Open calls* marked *reversed 2026-12-03*) and `plans/README.md`.

Build: the root `index.html` is 16,315,218 bytes, 9,876 more than `799822d`'s 16,305,342 (code alone: the QA fixes add
no asset). `published.html` was copied and is unchanged. Two-build digest (`build-digest.mjs`, card 1, both builds from
one origin): themes 0–4 and 6–8 and the header modal are identical, Lattice's three tabs moved. The first walk of the
old build read six Backline mobile text rows 0.1 px off; a second walk of each build matched there.

Open for the user:
- Session 3: the `Lattice.0.header.cta1` ledger row. Dropping it gives the Tablet tab and wide windows their canvas click
  on Book Now back.
- Session 4: holding the hero at 750 on phones under 390 would, by arithmetic, clear the seeded card / disc overlap
  there and nearly every clip. The height is left alone.
- Session 2: the `venue` and `soldLabel` caps were measured apart; both at their caps may give the venue a third line at
  390.
- Session 3, not this ticket's and older than it: a 33-`W` name scrolls the footer sideways under 390.

## QA reply (checked at the sweep, 2026-12-03)

| Ticket | Reply |
|---|---|
| JP-237 | Fixed: the logo, name and rule, and the links inline on desktop. There are nine links, one per section, where the frame draws eight. A very long name or button label first tightens the spacing and shrinks the name, and in the end moves the links behind a menu button. In the editor only, the desktop view draws the bar smaller than the rest of the header (about 92% in a 1440 window, less in a narrower one); the published page matches the frame. |
| JP-238 | Fixed: the menu button is on the right. By design the phone keeps Book Now, which the frame doesn't draw, so the line beside the name is shorter there. A long button label shrinks that line and the name, and can cut the name with "…". |
| JP-239 | Fixed: town and act type, both editable, and the phone's photo card now sits where the frame has it. Where the two don't fit on one line, the act type drops under the town. Left empty, a text is not drawn, and with both empty the square goes too. If the town or act type is word for word the same as one of the tags, clicking either of the two in the editor opens nothing; use the side panel. |
| JP-240 | Fixed: the bar is 20 from the top. One side effect, in the editor only: Book Now's words are edited in the side panel, not by clicking them, because the section toolbar covers them on some screen sizes. |
| JP-241 | Fixed; both lines are editable. The first is pre-filled *KM bio* and breaks into two lines on desktop and tablet, as in the frames. The number sits on the bottom line and follows the section's place on the page: empty that line and its number goes, and later sections move up. An empty line keeps its space on desktop only. |
| JP-242 | Fixed. The count follows the track list; the words are editable. On the phone a count word longer than about nine letters breaks across lines. |
| JP-243 | Fixed. Numbers follow the page, so reordering or deleting sections renumbers them. The enquiry form takes number 008 and shows none, as in the frames. On the booking calendar the words are its Heading: empty it and the line and its number go. On the testimonials the words are each review's date line, and the section keeps its number even where that is empty. An empty line on the repertoire, map or pricing takes its space with it; the gallery keeps the space on desktop, and the calendar keeps it. |
| JP-244 | Fixed: the artist's name over *Gallery*. The name is the header's, so it is changed there. A long name or credit drops under *Back to beginning*. |
| JP-245 | Fixed for the sample list: track 02 is cued. The published timeline reads 00:00 until a track plays, with all its bars lit until a track is chosen. The title is the cued track's; the frame's "Night Rain" is in no track list. |
| JP-246 | Fixed for the sample photos. The caption is a new field, *Opening photo caption*; it goes if the photo is replaced, unless you typed your own. The counter shows the photos on the page (02 — 07), not the frame's 15. |
| JP-247 | Fixed: a per-gig *Sold out* setting, on for the first sample gig. |
| JP-248 | Fixed for the sample packages: *Solo* is lit at rest. |
| JP-249 | Fixed: the map label (it follows the map's town, with no box of its own), "/ event", the form placeholders, curly quotes and *Shows* in the footer and menu. Not changed: the role stays *DJ · Live Act* (the form frame says *Live Band*, and one field feeds both), and the bio's foot keeps ", UK" (the same location field feeds the header). *[The foot reversed 2026-12-08.]* |

**Where the build differs from the frames, beyond the above**
- Media: row 02's thumbnail uses the same picture as the player's cover, as the frame's cover does, so rows 01–03 show
  one picture. *Manchester at 3am* takes two lines in the player on desktop and phone, so the cover there is a little
  smaller; in the phone's track list it breaks after *at*.
- Gallery: two thumbnails trade places, so that the open photo is the frame's. The YouTube, Instagram and TikTok rows
  are published only once they have links; until then the section is 228 px shorter than the frame on tablet and phone.
- Map: the radius is the section's own (120 miles), not the frame's "12 mile radius". Tickets buttons are published only
  on gigs with a link. Five sample gigs make one page, so there is no pager: the section is 62 px shorter than the frame
  on tablet and phone, and on the phone a further 92 px shorter while the gigs have no links.
- Repertoire: the heading counts your list (*12 Songs*, the frame says 240), and the sample list's last song is not the
  frame's. One page of songs draws no pager, so the section is 78 px shorter than the frame at every width. On tablet
  *Earth, Wind & Fire* wraps where the frame sets *September* smaller.
- Calendar: the published page opens on the current month with no day picked; the frame shows June 2025 with the 12th
  picked.
- A sold-out gig with a ticket link shows *Sold out*, and its row stays the link.
- Any of the new labels, left empty, is not drawn.
- Phones narrower than 390: the header shrinks with the screen, as before, and the new line makes it more crowded. The
  photo card can run into the dotted disc, and with very long town, act type and tags the last tags can be cut off. With
  the sample copy no text is cut off down to 320.

**Character limits**
- New fields: town and act type in the header 37 each (while the page has a bio, its shorter limits apply); the bio's
  *KM bio* 39 and bottom line 25; the media line 25 and count word 17; the repertoire, map and pricing lines 25; the
  opening photo caption 15; the *Sold out* label 10.
- Shorter than before, to make room: the gallery's eyebrow 25 (was 41); gig venue 21 (was 26), city 14 (was 20), time 14
  (was 15).

All of this is Lattice layout 1 only, with three exceptions: the footer has one design (its part of JP-249), *Shows*
reads in the menu on every Lattice header layout, and JP-245 and JP-246 moved sample pictures, which the media and
gallery layouts 2–4 also show.

## Retest, 2026-12-08

QA retested build `9ae3ea8` and reported eight tickets as partly fixed, across Backline, Paperback and Lattice.
Branch `lattice-bio-town`, off `main` at `2cc864f`.

**User calls**
- The 1440 headers **keep all nine links** (JP-193, 230, 237).
- 390 **keeps Book Now** (JP-231, 238).
- Lattice's bio foot prints **the town only** (JP-249). This replaces the planning assumption above (*The bio's foot
  keeps `Manchester, UK`*), which was never asked.
- The form's `Live band` (JP-228, 249) and the player at rest (JP-245) are **still waiting on the BA**.

**Done:** `vm.roleLine` is overridden for Lattice's layout-1 bio (`townOf`), with a Location hint and the `TOWN_SEATS`
row. The root `index.html` is rebuilt.

**Checks:** build passes. Digest of the bio, nine templates, 108 renders against `2cc864f`: three differ, Lattice's
layout 1 at each width. `limits.mjs bio --themes=5 --designs=0 --check` 0 failing (Location stays 19), `--seeds` 0
over. `inline-probe` and `focus-probe --prime` on the bio (1440, 768): PASS. Live renders at three widths: seeded,
emptied, no comma and `, UK` read right, the rail keeps the whole value. The built file's Preview shows the new line.
The rule above the foot is solid 1px ink, as in the 1440 frame (`1:386`, compared by eye); the faint one in QA's screenshot
is not what the page draws here.

### QA reply

| Ticket | Reply |
|---|---|
| JP-193 | By design (product owner's call, confirmed 08.12): nine links, one per section on the page, where the frame draws six. A cut section would have no link in the desktop header. |
| JP-230 | By design (confirmed 08.12): nine pills, one per section, where the frame draws five, for the same reason. |
| JP-237 | By design (confirmed 08.12): nine links, where the frame draws eight, for the same reason. |
| JP-231 | By design (confirmed 08.12): Book now stays at 390. It is the phone header's booking button without opening the menu. |
| JP-238 | By design (confirmed 08.12): Book Now stays at 390, for the same reason. |
| JP-228 | Waiting on the BA: the form frame says *Live band*, other frames say *Live act*, and one field feeds them all. Which word? |
| JP-245 | Waiting on the BA: *Night Rain* is not in the frame's own track list, and nothing has played on a freshly published page. Should it still show the frame's title, time and progress? |
| JP-249 | Bio foot fixed: it prints the town. The form role waits on the BA, as JP-228. |

### Second retest, 2026-12-08

QA answered the table above and reported no new defect.
- **Confirmed:** JP-249's bio foot at 1440, 768 and 390, including the Location checks (a longer value with a comma, a
  town alone, empty).
- **Unchanged:** QA still lists JP-193, 230, 231, 237 and 238 as not fixed, quoting the *By design* replies. The user
  calls stand.
- **Still waiting on the BA** (no answer as of 2026-12-08): the form's `Live band` (JP-228, 249) and the player at rest
  (JP-245).

No source change and no rebuild.
