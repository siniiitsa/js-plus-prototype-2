# Backline QA, round 3: JP-193 … JP-198

## Context

QA's crops are from `f54c65e`, which predates round 2 (`main` is `c6c61e1`).

- **JP-195 is already fixed** (JP-176, `9ff164d`, [`qa-fixes.md`](./qa-fixes.md) session 3). The line is in the committed
  `index.html`. No work: reply only. (Checked in the code, the build's strings and session 3's record; not re-screenshotted
  when this plan was written. Session 3 below re-checks it.)
- **The other five were deliberate.** Round 2 listed them under *Differences QA didn't file, left as they are*. They came
  from the header-nav ticket (2026-11-11, [`../header-nav.md`](../header-nav.md), every template), the removals of
  2026-11-11 and 11-12 (`notes/bio.md`, `media.md`, `map.md`) and Backline's call 1 A.

**User calls (2026-11-30). All are Backline's layout 1 alone; no other template or layout changes.**

- **Header (JP-193, JP-194):** match the frames. A name wordmark; inline links at desktop; the menu button on the right at
  768 and 390. This is an exception to the header-nav rule, as JP-176 was.
- **390:** **keep Book Now.** It is the hero's only booking control. This departs from the frame, which draws the wordmark and the
  menu button alone (`1:18699`, checked 2026-11-30; `layout-1.md`'s "`BOOK NOW` at every width" is wrong about 390).
- **Labels (JP-196, 197, 198):** restore them as fields. This reopens the 11-11 / 11-12 removals for Backline, and gives the
  gallery's eyebrow a seed, reversing its seeded-empty call for Backline.
- **Numbering:** by page order.

**Branch:** `backline-qa-round-3`, off `main`. One commit or more per session. Push and PR only when asked. Session 1's first
commit holds this plan and its row in `plans/README.md`.
**Digest baseline:** `c6c61e1`.
**Figma:** file `ORILFywSzuadscu6RzskCW`; masters `1:5541` / `1:17363` / `1:18697`; per-section node ids are in
[`layout-1.md`](./layout-1.md), *The sections*.
**Code:** `source/src/builder/` (`EncoreSection.jsx`, `EncoreBuilder.jsx`, `data.js`, `backlineArt.jsx`), `source/src/preview.jsx`.

Each session ends with a commit and a paste-ready prompt for the next one, then stops.

## Rules and verification

[`qa-fixes.md`](./qa-fixes.md), *Rules for every session* and *Verification*, apply as they stand, against this plan's
baseline. In short: a new field takes `in: { Backline: [0], '*': [] }`; words are fields, uncased, not drawn when emptied;
values that change are computed; each new field gets `FIELDS`, `cv()`, markup, a `reach.mjs` probe, a measured cap and notes;
**themes 0–7 digest to zero rows**, and Backline's layouts 2–4 do too.

## Session 1: header (JP-193, JP-194)

**Done 2026-11-30.** Both gates passed; no question went back to the user. The full record is `notes/templates.md`,
*Backline*, *The header*. The brief below is as approved.

**Corrections to the brief**
- The wordmark is **30 / 27 / 25** frame px, not "48, tracked −2.16": the three text nodes are 165.67, 149.09 and 138.06 wide,
  each 11 cells of 0.502 em. So it is 138 wide at 390, not 135.
- Its dot is olive at 1440 and mustard at 768 and 390, as the `h1`'s is.
- The frame's links are **not centred on the page**: `1:5549` centres them between the wordmark and Book Now (277.8 each side),
  27 frame px right of the page's centre. The build follows the brief's rule (centre on the page when there's room). For the
  user to change if the frame's placing is wanted.

**Gates**
- (a) The nine seeded links fit inline **at the frame's own spacing**, centred: published at 1180, 1440 and 1900, and on the
  editor canvas at windows 1440 (row 1014) and 1560 (1100).
- (b) At 390 the wordmark keeps 25 beside Book Now and the button.

**Settled** (open to the user's change)
- `backlineNavFit` (`data.js`) → `vm.blNav`. Spacing tightens from 32 / 32 (between links / clear of wordmark and pill) to
  18 / 24; the wordmark's floor is 18 at desktop and 16 narrow; 16 clear of the pill where there are no links.
- Nine links stay inline for a name of up to about 42 characters; a longer one gets the menu button at desktop. At the
  67 cap, 768 shows about 63 characters and 390 about 17, then `…` with no dot. **The Title cap is still 67.**
- **A very wide button label:** the name yields, never the pill. It keeps at least four characters, set under the floor if it
  must. Only a pathological label gets there (sixteen `W`s at 390: `Kai M…` at 10.9); *Book a Free Call* leaves the seeded name
  whole at 18.6.
- The open menu at layout 1 has Book Now and the X on the right and **no wordmark** (the brief asked only for the X's side).
- No nav section on the page: no button at desktop; 768 and 390 keep it, as before.
- `header.cta1` stays in `INLINE_OFF`: the canvas toolbar still covers the pill at desktop, and the ledger is per design.

**Checks** (baseline `c6c61e1`)
- Fit rule in node: 38,592 combinations of width, name length (1–67), button label (1–16) and link set; none outruns the row.
- Digest, `header,footer` canvas and `header` live, themes 0–8: only theme 8's header layout 1 differs (and `arch` 4, which
  folds onto it), and every changed row is in the bar. Themes 0–7 and Backline's layouts 2–4: no difference.
- Open menu, all nine templates' layouts 1–4 bar Backline's 1, three widths: 105 compared, 0 differ.
- Published tab (real app), 1900 / 1440 / 1180 / 768 / 390, in five cases (seeded; Minimal; two nav sections; `Al`; 67
  characters): no overlap, no sideways scroll, every link scrolls to its section, the X where the button was; no page error.
- `limits.mjs header --themes=8 --designs=0 --check --upright --extra-lines=releaseTitle`: 0 failing (without
  `--extra-lines` the ticket's title fails the same way on the baseline). `--seeds`: 0 over.
- `inline-probe --cat header` 1440 and 768: PASS (a click on the wordmark opens Title). `focus-probe --prime` both widths:
  PASS (Title's box is the `h1`). `photo-probe --cat header` `--check`, `--blank`, `--drop`: PASS; the photo's open sample
  points fall from 111 to 103 of 143 at 1440 and 105 to 102 of 142 at 768, under the new words.
- A cut name (67 characters, Tablet canvas, real mouse): a click on the wordmark opens Title with the whole name, typing across
  the cut saves and the page cuts it again, Escape restores it, and the panel's Title box still takes the `h1`.
- Preview, seeded: desktop's nine inline links and the 768 menu's nine all scroll to their sections.
- Not run here: the root `index.html` build (the sweep's); `reach.mjs` (no field was added).

Read `notes/nav.md`, `notes/templates.md` (*Backline*, *The header*), `../header-nav.md` and `../header-fit.md`. Frames:
`1:5543` / `1:17365` / `1:18699`. Gate everything on Backline **and** design 0. `HeaderV1`–`V3` keep `NavBar`.

**The bar** (`BacklineHero`):

| Width | Left | Middle | Right |
|---|---|---|---|
| 1440 | wordmark | inline links | Book Now |
| 768 | wordmark | | Book Now, menu button |
| 390 | wordmark | | Book Now, menu button (Book Now is our departure) |

- **390 gate:** the wordmark (about 135 wide in the frame), Book Now and the button share a 342 row. If the seeded wordmark
  can't stand at the frame's size beside the other two, stop and ask the user.
- **Wordmark:** `s.brand`, lower-case TT2020 (the frame: 48 at 1440, tracked −2.16, smaller when narrow), with the drawn dot in
  the frame's colour. It is the header's Title, not a new field, so a canvas click must open it. Check that the panel's focus
  box for Title still lands on the `h1` (largest type).
- **Long names:** TT2020 is monospaced (`ttEms`), so the fit is arithmetic. Shrink to a floor, then end with `…`. Test at the
  Title cap (67). **The cap must not go down.**
- **Links:** `s.navLinks` through `navHref()` (no `href` on the canvas), Archivo Backline 14, upper-case, in both nav modes.
  The seeded page gives **nine** links where the frame draws six, and says *Shows/Coverage* where the frame says *Shows*.
  Keep every link and the builder's labels (JP-033: no section may be unreachable from the nav).
- **Fit rule** (no effect, so no DOM measuring): compute it in `sectionVm` and hand the component resolved keys, as the retired
  `vm.navFits` did (`vm.navEms` / `vm.navNameEms` are what is left of it; read them first). Estimate widths from advance tables (`ttEms`; `scripts/ems-table.mjs` for
  Archivo Backline). In order: the frame's spacing; then tighter gaps; then a smaller wordmark; then, if they still don't fit,
  **no inline links and a menu button right of Book Now**. Links never wrap or overlap.
  - **Gate:** the seeded nine-link page shows its links inline at 1440 published and on the 1180 canvas. If it can't, stop
    and ask the user.
  - Centre the links on the page when there is room, else in the free space.
- **Open menu** (`MenuPanel`, shared by all four layouts): for Backline's design 0 the X stands on the right, where the button
  was. The other layouts and templates stay as they are.

**Check:** published at 1440, 768 and 390, and at 1180 and 1900. Cases: seeded (nine links, the most there can be, since
video has none); Minimal; a page with two nav sections; a 2-letter name; the 67-character name; the menu open and closed;
the fallback at desktop. In each: no overlap, no sideways scroll, every link scrolls to its section. Run `limits.mjs header` (`--check`, `--seeds`), `inline-probe`,
`focus-probe --prime` and `photo-probe` on the header (the new row must not block the photo's click more than its own boxes).

**Docs:** CLAUDE.md (*The header bar is a hamburger and Book Now* gains this exception, and Backline's paragraph loses
"still not drawn" for the wordmark and links), `notes/nav.md`, `notes/templates.md`, a dated note in `../header-nav.md`.

## Sessions 2a and 2b: the section eyebrows (JP-196)

### Session 2a: the shared parts, bio, media, gallery

**Done 2026-11-30.** The gate passed (no root height moved); no question went back to the user. The full record is
`notes/templates.md`, *Backline*, *The section eyebrows*. The brief under this record is as approved.

**Settled** (open to the user's change)
- **Counting before 2b:** the helper counts only the categories in its table, `EYEBROWS` (`data.js`), which holds the bio,
  media and gallery today. So the numbers never gap at any commit, and **2b adds four rows**. Until then, a repertoire (or
  map, pricing, calendar) standing between two of the three is numbered straight past, and gains its number when it joins.
- `eyebrowNo(sections, at, themeName)` does not ask whether section `at` draws an eyebrow, so the layout picker can number a
  layout the section is not on yet. It travels as `sectionVm({ secNo })` to `vm.secEyebrow = { no, text } | null`.
- Callers: the canvas, `PublishedPage` and the edit panel's `LayoutPicker` pass the page's count; the harness takes `&no=`.
  The add composer's thumbnails have no page, so they print the frame's number. `TemplatePreview` and `HeaderChoices` draw
  the header alone and pass nothing.
- The bio's composed seed takes the name **as typed** (before the clamp), as `fieldSeed` does.
- The words are a field's, the number markup, in two spans: no `INLINE_PART` / `INLINE_LINES` row.
- The gallery's `kicker` is shared with layout 4: words typed or cleared at one layout are at the other. Only the **seed** is
  layout 1's.

**What the frames say**
- **13, both the number and the words** (lines 13.8 and 14.95, tracking 0.72 and 0.78), a 28 rule dashed 2 on 1 off, gaps
  of 12. Capitals are CSS. The gallery's old 28 rule and 13 label were right.
- **The map's number nodes read 12** at all widths, and pricing's at 390. Checked at 4x on the gallery only (ink 12.25 x 9.25,
  which is 13). **2b: check the map's number at 4x.**
- All of bio, media and gallery draw it at all three widths. Label box x, y: bio 113.35, 112 / 90.39, 39.56 / 88.39, 73.53;
  media 113.8, 178.2 / 90.95, 90 / 88.84, 67; gallery 113.83, 112 / 90.99, 90 / 88.88, 67. The build is within 0.1 px
  (the words' box is 1 lower than the frame's so that the ink matches).
- Colour is the scheme's `text/3` on both grounds, **except the map's, which is ink `#23240F`** (its Scheme 3 `text3` is
  olive, so it passes `ink={s.text1}`).
- **For 2b**, the eyebrow row's x, y at 1440 / 768 / 390: repertoire 48.96, 144.8 / 26.11, 90.24 / 24, 67 (`#C7C59F`); map
  48.96, 112 / 26.11, 108.98 / 24, 67 (`#23240F`); pricing 48.96, 111.99 / 26.11, 90 / 24, 67 (`#6F630A`); calendar
  739.99, 151.84 / 26.11, 530 / 24, 497 (`#C7C59F`). **The calendar draws it at all three widths**; at 768 and 390 it stands
  below the month card, not at the section's head.
- **For Session 3:** the bio's chip is bottom-left **only at 1440** (container 48.96, 684). At 768 and 390 it stands at the
  **top right, in the eyebrow's row** (564, 32.56, 178 x 28; 185.52, 67, 178.48 x 28). 2a's narrow bio eyebrow stops 12
  short of those seats.

**Caps** (layout 1; 390 binds each): `bio.eyebrow` **19** (on two lines, out of flow; `--extra-lines=eyebrow`, one line
would hold 11), `media.eyebrow` **26**, `gallery.kicker` **39** (was 41).

**Checks** (baseline `c6c61e1`)
- Digest, themes 0–8, all categories, canvas and then live (1296 renders each): 15 files differ in each. They are theme 8's
  bio, media and gallery layout 1 at three widths, and the header's layout 1 and `arch` 4 (Session 1's: the header alone,
  digested against `e625b60`, 18 renders, 0 differ). In the three sections every changed row is a new eyebrow row (41 a
  pass) or the same node moved by at most 0.1 px. **No root height moved.** Themes 0–7 and Backline's layouts 2–4: no
  difference.
- `limits.mjs bio|media|gallery --themes=8 --designs=0 --check` (bio with `--extra-lines=eyebrow`, gallery with
  `--extra-lines=railLabel,sourceLabel,heading`): 0 failing. `--seeds`: 0 over.
- `reach.mjs 8` (7752 renders, two new probes): `bio.eyebrow` and `media.eyebrow` move layout 1 alone; `gallery.kicker`
  layouts 1 and 4.
- `inline-probe` whole page, 1440 and 768: PASS (180 slots, was 177; the one dead click is the old one).
  `focus-probe --prime`, whole page, both widths: PASS, each eyebrow field boxes its own words. `photo-probe`
  `--cat bio,media,gallery` `--check`, `--blank`, `--drop`: PASS.
- Real app, canvas, Preview and published tab at 1440 / 768 / 390, all five equal at every step: seeded `01` `02` `03`;
  the gallery moved above the bio (it takes `01`); media deleted (the numbers close up) and re-added; the bio on layout 2
  (no eyebrow, the later ones move up; its picker's layout-1 thumbnail still reads the bio's place); one and then two
  eyebrows emptied (the boxes stay empty on remount); all three at their caps. No sideways scroll, no page or console error.
- Emptied heights, in the harness: with its eyebrow emptied, each of the bio, media and gallery has the seeded root height at
  all three widths (frame px: 823.96 / 1152.83 / 1255.47, 1056.99 / 1376.59 / 1205.64, 902.31 / 1350.56 / 931.34).
- Not run here: the root `index.html` build (the sweep's).

- **2a:** the number helper, the new input at every caller and `BacklineEyebrow`; then bio, media and gallery. Pilot on the
  gallery, which already draws the dashed rule.
- **2b:** repertoire, map, pricing and calendar.

`NN ┈┈ LABEL`, in seven sections. Take colour, size, rule length and seat from each section's three frames, and check
whether 390 draws them.

| Section | Seeded words | Field |
|---|---|---|
| bio | `{initials} bio` (`KM bio`) | new `eyebrow`. The seed is composed from the name (`initialsOf`) in `sectionVm` **and** `fieldSeed`, as `setlistHead` is |
| media | `Top tracks` | new `eyebrow` |
| gallery | `Media` | the existing `kicker`, with a Backline design-0 seed (a resolver in both places; the shared `GALLERY_KICKER` stays empty) |
| repertoire | `Repertoire` | new `eyebrow` |
| map | `Shows / coverage` | new `eyebrow` (not `kicker`, which is layout 2's *Travel radius*) |
| pricing | `Pricing` | new `eyebrow` |
| calendar | `Booking` | new `eyebrow` |

- **The vm key must not be `eyebrow`:** `s.eyebrow` is already a type-ramp size. Use something like `vm.secEyebrow = { no, text }`.
- **One component** (`BacklineEyebrow`) for all seven. The gallery's drawn eyebrow (28 dashed rule, label 13) is the start.
- **The number is computed:** a pure helper in `data.js` over the page's sections. Count, top to bottom, the sections that
  **draw** an eyebrow: one of the seven, on design 0, its words not emptied. Pad to two digits. So the numbers never gap or
  go out of order. Emptied, the whole row goes (number and rule too), and the later numbers move up.
- **Every `sectionVm` caller** passes it: `grep -n "sectionVm(" source/src/builder/EncoreBuilder.jsx source/src/preview.jsx`
  (five calls in the builder, one in the harness). Canvas, published tab and Preview must agree. A caller with no page falls
  back to the frame's own number for the category (01 bio … 07 calendar); the harness may take a parameter for it.
  The default page order is the frame's, so the seeded page reads 01–07.
- The number is markup, not copy: the canvas edits the words only, so check the part-slot rules (`INLINE_PART` / `INLINE_LINES`).
- **Seats:** most were left as padding (`notes/map.md`, `repertoire.md`, `gallery.md`, `bio.md`; media moved its head into the
  seat in other templates, so measure Backline's). **Gate: no root height moves at the seed** at any width, unless a frame
  shows that our height was wrong.
- A long label wraps or is capped; it must not push anything at its cap.

**Check:** the seed against the 21 frame crops; reorder, delete and re-add a section; one section switched to layout 2; an
eyebrow emptied; each on canvas, Preview and the published tab. Probes and digest as above.

### Session 2b: repertoire, map, pricing, calendar

**Done 2026-11-30.** The gate passed: at all twelve section and width pairs the root height equals `c6c61e1`'s, both seeded and
with the eyebrow emptied (frame px, repertoire 1067 / 1067 / 1532.94, map 1041.48 / 1494.16 / 1234.53, pricing
1135.3 / 1595 / 2196.41, calendar 835.11 / 1108.19 / 1103.41). No question went back to the user. The full record is
`notes/templates.md`, *Backline*, *The section eyebrows*.

**Settled**
- Four `EYEBROWS` rows (4–7), each with an `eyebrow` field (*Section label*). All seven have joined.
- **Positions** match 2a's table: x, rule and words within 0.07 px of the frames. y is exact on the map and pricing and within
  0.25 on the calendar. The repertoire's box is centred, so at the seed's twelve songs its head, eyebrow included, stands
  36–37 lower than in the frames' 240-song picture (the old, recorded offset).
- **The number is 12 on the map (all widths) and on pricing at 390**, 13 elsewhere. Confirmed on 4x exports (12: ink
  11.25–11.5 x 8.5; 13: 12.25 x 9.25). *A call the user may want to change:* it follows the frames' own inconsistency.
- **The seats are the old head paddings**, in flow and width-capped, so a short or emptied head cannot leave an eyebrow under
  the repertoire's search box or pricing's tabs. The repertoire's is a **fixed** height: as a minimum, its second line at 768
  pushed the card's content down.
- **The number is now `data-markup`** (a third inert text mark; `CLAUDE.md`). Found in the real app: the map's `05` is also
  what a gig on the 5th prints. Clicking the number opened that gig's day, and **with two such gigs neither day cell opened**.
  It needs no unusual data: a seeded gig falls on the `02`nd, so moving the map into second place sets up the same clash. The
  proof was a scratch click script, not a committed probe. Only Backline emits the attribute, so it is inert for themes 0–7.
  The click, the peer list and the focus box now skip it. Checked with 0, 1 and 2 gigs on `05` at 1440 and 768.

**Caps:** `repertoire.eyebrow` **36** (768 binds; 390 holds 39), `map.eyebrow` **39**, `pricing.eyebrow` **34**,
`calendar.eyebrow` **39** (390 binds the last three). At their caps no root height moves. In wide capitals some wrap to a
second line inside their seats.

**Checks** (baseline `c6c61e1`)
- Digest, themes 0–8, all categories, canvas and then live (1296 renders each): 30 files differ in each. They are theme 8's
  layout 1 of the header (and its `arch` 4), bio, media, gallery, repertoire, map, pricing and calendar (and its `arch` 2,
  which folds onto layout 1 and renders the same), at three widths. Themes 0–7 and Backline's layouts 2–4: no difference.
  In the four new sections, canvas and live, **all 24 root heights are `c6c61e1`'s and the only differing rows are the added
  eyebrow nodes** (5 a render, 4 on the calendar); no existing node moved.
  Bio, media and gallery against `ae0019b`, canvas and live: 0 of 36 differ.
- `limits.mjs --themes=8 --designs=0 --check` and `--seeds` on repertoire, map, pricing, calendar, bio, gallery, header and
  media, with each section's flags: 0 failing, 0 over.
- `reach.mjs 8` (7944 renders, four new probes): each moves layout 1 alone (the calendar also its folded `arch` 2).
- `inline-probe` whole page, 1440 and 768: PASS (184 slots, was 180; the same one dead click). `focus-probe --prime`, whole
  page at 1440 and at 768: PASS, 290 controls each, and each *Section label* boxes its own words. Its priming report names the node it
  *measured*: on the map the canvas moved before the click, which hit the town (`map.heading` opened, rightly).
  `photo-probe` was not run: none of the four draws a photo at layout 1.
- Real app: canvas, Preview and published tab at 1440 / 768 / 390, all as the rule predicts in eight states: seeded `01`–`07`;
  pricing moved above the bio with the sidebar's arrows (it takes `01`); the repertoire deleted and re-added through the
  composer; the map on layout 2; media and map emptied; all seven emptied (nothing drawn, every root at its seeded height);
  all seven at their caps in wide capitals (nothing cut, covered or off the page). No page or console error.
- Not run here: the root `index.html` build (the sweep's).

**For Session 3**
- **Open, for the user: two of 2a's caps let the page grow at 390.** `media.eyebrow` (26) and `gallery.kicker` (39) can take a
  second line there, and the section grows by 15 px (14.94 in frame px; nothing is cut or covered). Wide letters do it,
  ordinary words included: *MIDNIGHT WAREHOUSE SESSION* is 26. A mixed prose sample at each cap stays on one line, and
  `limits --check` passes. At 1440 and 768 nothing grows. 2b's four wrap inside their seats. It was left alone, since 2b was
  not to move those sections. The choice: lower the two caps, or give the two seats room for a second line.
- The bio chip is bottom-left only at 1440; at 768 and 390 it is top right in the eyebrow's row (above, 2a's record).
- A counter or chip that prints digits can collide with a field's copy as the eyebrow number did. If it is markup, mark it
  `data-markup`, and test a click on a field that prints the same text, with one such field and with two. The media counter
  is derived, but it holds the editable word, so it needs its `INLINE_PART` row and the same two-field test.

## Session 3: bio chip, media counter, sweep (JP-197, JP-198)

**Done 2026-12-01**, with the sweep. The gate passed: bio and media keep their root heights at all three widths, seeded
and with `refNo`, `refNote`, both, or `countLabel` emptied (frame px: bio 823.96 / 1152.83 / 1255.47, media 1056.99 /
1376.59 / 1205.64). The full records are `notes/bio.md` (the reference chip) and `notes/media.md` (the counter).

**User call, 2026-12-01: leave `media.eyebrow` (26) and `gallery.kicker` (39) as they are.** In wide capitals either can
take a second line at 390, and its section grows about 15 px. Nothing is cut or covered. No code changed for it.

**Settled**
- **The chip:** `refNo` (`001`, cap 5) and `refNote` (`Structure · Bio_01`, cap 24), each drawn only when not emptied and
  not renumbered with the page. Bottom-left at 1440; top right in the eyebrow's row at 768 and 390. Widest 320 / 320 /
  180 frame px. The note takes a second line, since its seed already fills one; 24 is the most that stays clear of the
  tape at 390 in all `W`s beside a 5-character number (26 puts a fourth line on it). The tag is on a flat box, so its
  notch is `blNotchMask`. Every chip box is within about 0.5 frame px of its frame.
- **The counter:** `countLabel` (*Counter label*, `Featured`, cap 18), printed `{n} / {n} {word}` at the head's
  foot-right: one line at 1440, the numbers on their own line at 768 and 390. It may grow 16 frame px past the frame's
  label width, then wraps upward. Emptied, or with no tracks, nothing is drawn. Boxes are within 0.1 frame px.
- **Markup:** the counter's numbers are `data-markup` (the chip prints no markup). Two matcher changes in
  `EncoreBuilder.jsx` came out of testing them, both reachable only through `data-markup`, which only Backline emits:
  - *Click:* with a longer line holding the word (the heading *Our featured picks.*), a click on the counter's word did
    nothing. A node whose **own** text is a part slot's copy, beside a `data-markup` child, is now that slot's.
  - *Focus box:* *Counter label* boxed the eyebrow when the eyebrow read `Featured`, and *Player heading* boxed the
    counter when it read `Featured`. The composed node now ranks first for `countLabel`, and for any other key only
    when it is the one match.
- **Click tests** (scratch scripts, not committed), 1440 and 768. With one field printing `Featured` or `5 / 5` (a track
  title, the eyebrow, the player heading), the counter's word opens `countLabel`, its numbers open nothing and the field
  opens itself; each panel field boxes its own node. With the mark removed, a click on the numbers opens the `5 / 5`
  track, so the mark is what does it.
- **Pre-existing, left alone:** two single fields holding the same text on one page open nothing on a click (checked with
  `Featured` and with an unrelated word), while the counter still opens. Some other markup still prints digits or words
  a field could print (the media rows' `01`–`05`, the player's `· 02`, the bio's `About`).

**Sweep, 2026-12-01** (baseline `c6c61e1`)
- Digest, themes 0–8, all categories, canvas and then live (1296 renders each): 30 files differ in each. They are theme
  8's layout 1 of the header (and its `arch` 4), bio, media, gallery, repertoire, map, pricing and calendar (and its
  `arch` 2, which folds onto layout 1), at three widths, and **all 30 keep `c6c61e1`'s root size**. Themes 0–7 and
  Backline's layouts 2–4: no difference. Against `ef54933`, 6 files differ in each: the bio's and the media's layout 1,
  which gain the chip's four rows and the counter's three. No existing row changes.
- `limits.mjs --themes=8 --designs=0 --check`, all twelve categories with their flags: 0 failing. `--seeds`: 0 over.
- `reach.mjs 8`: `bio.refNo`, `bio.refNote` and `media.countLabel` each move layout 1 alone.
- `inline-probe` whole page, 1440 and 768: PASS (187 slots at each, was 184: the three new fields; 16 paged, 52 off, the
  same one dead click, the repertoire heading's `12`).
- `focus-probe --prime --check`, 1440 and 768: PASS, 293 controls each. At each width its report measures the *Counter
  label* box above the window; a focus from a far-scrolled canvas, with only the panel scrolled, rests it in view on the
  counter.
- `photo-probe` `--check`, `--blank` and `--drop`, header and media: PASS.
- **Published tab** at 1440 / 768 / 390: seeded, every new field of JP-196 … JP-198 emptied, and all at their caps. No
  sideways scroll. The only root heights to change are media and gallery at 390 at the caps (the user call above).
- States: the player's arrows and rows; pricing's tabs; the calendar before a pick, picked and unpicked; the menu open
  and closed; the guest list empty, invalid, valid, and with no enquiry address (the Book pill takes its seat); a linked
  gig with Tickets, a linked gig sold out and an unlinked one sold out. No page error. The only console errors are the
  sample tracks' audio files, which the headless browser could not fetch.
- **JP-195:** the published header was captured at 1440, 768 and 390; the polaroid stands with `DJ · Live Act` and
  `Manchester, UK` at all three. The captures are not committed.

The brief as approved:

- **Bio chip** (`001` in a notched ink chip, then a dashed box with `Structure · Bio_01`), bottom-left. QA reports 1440 and
  768; **read the 390 frame** and follow it. Two bio fields, `refNo` (`001`) and `refNote` (`Structure · Bio_01`), each drawn
  only when not emptied. They are decorative reference text, so they are **not** renumbered with the page. The notch is
  `backlineNotch`; on a turned box use `blNotchMask`.
- **Media counter:** `countLabel`, seeded `Featured`, printed `{n} / {n} Featured`, `n` being the number of tracks drawn
  (the rule the counter had before its removal, `19e81b8`; the list holds up to 8, so it can read `8 / 8`). At the head's
  foot-right; at 768 the frame breaks it in two lines. Read the 390 frame. Emptied, or with no tracks, nothing is drawn. It
  needs an `INLINE_PART` row, as the old one had.
- **Gate:** no root height moves at the seed. Both stand clear of the art at every cap.

**Sweep**
- **JP-195:** screenshot the published header at 1440, 768 and 390 with the polaroid's two lines.
- All of *Verification* in `qa-fixes.md`, over the whole page, against `c6c61e1`.
- Docs: CLAUDE.md (Backline's paragraph and header rule), `notes/{templates,nav,bio,media,gallery,repertoire,map,pricing,calendar}.md`,
  `layout-1.md` (call 1: these are now reopened too; and the 390 bar's record).
- `npm run build:standalone`, copy to the root `index.html` (and `published.html` if it changed), and record the size in CLAUDE.md.
- Fill in the QA reply below.

## QA reply

Checked at the sweep (2026-12-01). All are on `backline-qa-round-3`; retest after merge. The new texts are editable in the
panel.

| Ticket | Reply |
|---|---|
| JP-193 | Fixed: the wordmark and inline links. Tablet and phone have no inline links, as in the frames. There are nine links, one per section on the page, where the frame draws six, and the labels are the builder's (*Shows/Coverage*). If a very long name leaves no room for them, desktop shows the menu button. |
| JP-194 | Fixed: the menu button is on the right. By design: the phone keeps Book Now, the hero's only booking button. |
| JP-195 | Already fixed in the last round (JP-176). The crops are from `f54c65e`, which is older than the fix. |
| JP-196 | Fixed. The words are editable. The numbers follow the section order on the page. |
| JP-197 | Fixed, and both texts are editable. As in the frames, it is bottom-left on desktop and top right on tablet and phone. |
| JP-198 | Fixed. The count follows the track list; the word is editable. |

All of these are Backline layout 1 only. Other templates keep the earlier header and label removals.
