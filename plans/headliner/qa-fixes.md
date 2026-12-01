# Headliner QA: JP-199 … JP-212

## Context

QA tested Headliner's layout 1 on `f54c65e` against the frames. Nothing merged since then fixes any of these tickets
(checked in the diff of `f54c65e..a71257b` when this plan was written), so none is a reply-only ticket.

None is a bug in the code. They are layout 1's own choices: call 1 A (the standing copy removals and the header-nav
rule) and the *Open calls* of [`layout-1.md`](./layout-1.md). QA cites a ruling of 27.11: the design comes before the
earlier client subtasks. Backline got the same tickets in rounds 2 and 3 ([`../backline/qa-fixes.md`](../backline/qa-fixes.md),
[`../backline/qa-round-3.md`](../backline/qa-round-3.md)), so most of the machinery exists.

**Assumed when planning, not asked** (the user may overrule)

- Every fix is **Headliner's layout 1 alone**; no other template or layout changes. **The footer is the exception in reach,
  not in kind:** it has one design, so its changes (the `Shows` link and session 6) show on every Headliner page.
- The removals are **reopened for Headliner as they were for Backline**, on the tickets and the 27.11 ruling: the frames'
  texts become editable fields, seeded with the frames' words, uncased, not drawn when emptied, and the header matches the
  frames (wordmark, inline links, menu button on the right, tagline, act type and town). This is an exception to the
  header-nav rule and to the 11-11 / 11-12 removals.

**User calls (2026-12-01)**

- **390 header (JP-201):** **keep Book Now.** It is the hero's only booking button. The frame draws logo, name and menu
  button alone.
- **Hero ring (JP-212):** seed **`26`**, editable. The calendar's ring keeps `KM`, as its frame does.
- **`Shows` (JP-200, JP-212):** Headliner says **`Shows`** in the header and the footer. The header **keeps all nine
  links** (JP-033: no section may be unreachable from the nav), where the frame draws six.
- **Role (JP-212):** stays **`DJ · Live Act`**. The hero frame says *Live Act* (JP-202 quotes it) and the form frame
  says *Live Band*, and one field feeds both.

**Branch:** `headliner-qa-fixes`, off **`origin/main`** (`a71257b`; the local `main` is stale). One commit or more per
session. Push and PR only when asked. Session 1's first commit holds this plan and its row in `plans/README.md`.
**Digest baseline:** `a71257b`.
**Figma:** file `ORILFywSzuadscu6RzskCW`; masters `1:4478` / `1:15259` / `1:16314`; per-section node ids are in
[`layout-1.md`](./layout-1.md), *The sections*.
**Code:** `source/src/builder/` (`EncoreSection.jsx`, `EncoreBuilder.jsx`, `data.js`, `headlinerArt.jsx`, `photos.js`).

Each session ends with a commit and a paste-ready prompt for the next one, then stops.

## Rules for every session

- **Read first:** `CLAUDE.md`, this plan, the touched sections' `notes/<cat>.md` (their *Headliner* and *Backline*
  entries), `notes/templates.md` (*Headliner*, *Backline*), and the matching session record in the two Backline plans.
- **Read all three frames** of every node a ticket touches before writing code. QA's list is not the measurement.
- **Reuse Backline's field keys.** Widen `in` to `{ Backline: [0], Headliner: [0], '*': [] }`. Keep what Backline does
  byte-identical.
- **A reused field's cap is usually a single number** (`chars: 19`), which Headliner would silently inherit. Turn it into
  a per-template spec, keep Backline's number, and measure Headliner's own
  (`limits.mjs <cat> --themes=7 --designs=0`, then `--check` and `--seeds`).
- A field needs: `FIELDS`, `cv()` in `sectionVm`, markup, a `reach.mjs` probe, a measured cap, an updated hint, notes.
  A panel hint that names Backline alone, or Headliner's old behaviour, is now wrong.
- A changed shared seed becomes a resolver used by **both** `sectionVm` and `fieldSeed` / `repeaterRows`. A heading's
  fallback is also in `EditPanel`'s chain. Shared constants don't move.
- **Frame defaults act only on seeded content.** An artist's own list never opens on track 2, hides packages or shows a
  gig as sold out.
- **Words are fields; values that change are computed.** The frames' capitals are CSS.
- **Drop each `INLINE_OFF` row that stops being true**, and add one, with its reason, for anything the canvas can't edit.
- **Digest gate: themes 0–6 and 8 show zero rows**, and so do Headliner's layouts 2–4. Two exceptions: session 1's media
  art, and the footer, whose one design also renders at those layouts (its `&page=2` render included). Backline is the likeliest to move, since the helpers being widened are gated on it.
- `EncoreSection` stays effect-free, with inline styles only.

## Sessions

| # | Tickets | What |
|---|---|---|
| 1 | JP-212, 206, 209, 207 | Seeds and resting states |
| 2 | JP-200, 201 | Header bar |
| 3 | JP-199, 202 | Hero stage |
| 4 | JP-203, 204, 205 | Section labels, bio chip, media counter |
| 5 | JP-208 | Map: Sold out |
| 6 | JP-210, 211 | Footer: columns, Social, guest list |
| 7 | all | Sweep, docs, root build, QA reply |

## Session 1: seeds and resting states (JP-212, JP-206, JP-209, JP-207)

### JP-212, default copy

Headliner's layout 1 (the footer: every Headliner page). **Take every string from the Headliner frame**, not from Backline's seed, even where the
ticket makes them look alike. The ticket quotes some of them in part.

| Item | Change | Seam to start from |
|---|---|---|
| Hero ring | initials → `26` | `vm.badgeText`'s Headliner arm and its mirror in `fieldSeed`; the *Badge text* hint. The calendar's disc and the footer's monogram don't read it: check that both stay as they are |
| Bio heading | no full stop | `sectionVm`, `fieldSeed`, `EditPanel`'s chain |
| Bio lead | the frame's, ending `… not the algorithm.` | `defSeed('bioP1')` |
| Bio About | `House, disco, soul and 80s. Weddings, …` | `defSeed('bioP2')` |
| Media heading | no full stop | as the bio heading |
| Pricing unit | `/ event` | a Headliner seed beside `PRICE_UNIT` (new: Backline draws no unit). Check the other readers of the unit |
| Pricing note | no Oxford comma | `defSeed('pricingSub')` |
| Form hints | `DD / MM / YYYY`, `Approx.` | `formFieldsSeed` |
| Review quotes | **no quote marks at all** (the big `“` is the art) | `quotesSeed`: strip them. Backline's are curly; Headliner's are bare. Compare the wording too |
| Footer link | `Shows/Coverage` → `Shows` | `FOOTER_LINKS` is built from `navLabel(to)`: see *One resolver for `Shows`* below |
| Role | unchanged (user call) | — |

**One resolver for `Shows`.** Write one themed label resolver here and use it for the footer-links seed, in `sectionVm`
**and** `repeaterRows`; session 2 reuses it for the header. Links go by `to`, so the anchors hold. It is Headliner's on
**every** page, header layouts 2–4 included, so their menus and the footer under them say the same word (their menus
therefore change in session 2: an allowed difference in the open-menu check).

After the copy: `--seeds` on every touched section, and re-check the bio and media heights against the frames (layout 1
recorded the 390 bio about 30 px tall because of the longer seeds). A head without its stop is refitted, so re-measure
its size.

### JP-206, the player rests on track 02

- Widen `vm.mediaCue` to Headliner. Keep Backline's rule (`sampleList`: track 2 while any sample title is still in its
  own row), and read why in `../backline/qa-fixes.md`, session 2. Check that `HeadlinerMedia` and `Media`'s seam read it.
- **Move the cover to index 1 of `HEADLINER_TRACK_ART`** and put shot 1 back at index 0 (`photos.js`). Otherwise the
  player shows the wrong picture. Check `HEADLINER_COVER`'s other readers. Headliner's layouts 2–4 draw track art, so
  their media digests change: that is the one allowed difference there.
- The canvas already draws `02:28` / `04:22` (`NOW_PLAYING`). The published `00:00` is the real clock: **don't fake
  progress**; it goes in the QA reply. The title is the cued track's, not the frame's *Night Rain*.

### JP-209, SOLO rests lit

Widen `tiersSeed`'s all-Solo list and `vm.tierRest` to Headliner. Check that the three cards keep their fills (they
follow the stored place) and that the longer tag list fits.

### JP-207, the current thumbnail is ringed

At rest `HeadlinerGallery` already shows slot 2 (`at`) and rings nothing (`marked` is -1 until a visitor picks).
`PaperbackGallery`'s dispatch, just above it, passes `marked: video ? -1 : at`: follow it. The ring is drawn at rest now, so QA will compare it: read the frame's ring width and colour, and measure
the published border at 1440, 768 and 390. Chrome floored Backline's 3 px `cqw` borders to 2, and it asks `u(3.01)`
(`../backline/qa-fixes.md`, session 9). Walk the arrows, a tile,
the YouTube player (no ring) and a list with one photo.

**Done 2026-12-01.** All four tickets, Headliner's layout 1; the footer's `Shows` is on every Headliner page. No field key is new.

- **JP-212.** Ring `26` (`HERO_NUMERAL_HEADLINER`); bio and media heads without the stop (`HEADINGS_HEADLINER`); lead, About and small
  print (`DEFS_HEADLINER`); `/ event` (`priceUnitSeed`); the two form hints; bare quotes (`QUOTES_HEADLINER`); the footer's `Shows`
  (`themedNavLabel`, `footerLinksSeed`). The calendar's disc keeps the initials and the footer's monogram is untouched. Role unchanged.
  The bio's section height, lead and About now measure within 1 px of its frames at all three widths (390: 1209.2 against 1209.22). Both heads keep the
  frames' sizes and line counts (media: 155.5 on one line, 72, 62 on two).
- **JP-206.** The cue and `HEADLINER_TRACK_ART` as planned. At 1440, 768 and 390 the published player rests on row 02, and Next and Prev
  walk from it. A list with every title replaced, or of the artist's own two tracks, rests on track 1; one with only track 2 renamed
  stays on 02. In the editor, renaming the title on the card doesn't move the card, and a photo uploaded through the sleeve shows in it.
- **JP-209.** `SOLO` rests lit over all three cards at the three widths. The fills are as before, and a second press clears the tab.
- **JP-207.** The published ring measures 3 screen px at all three widths (2.458 px × the desktop zoom of 1.22 at 1440; the canvas floors
  it to 2). It follows the arrows and the tiles, is gone while the YouTube player stands, and rings slot 1 of a one-photo list.

Calls:

1. **JP-207: no gallery frame draws a ring**, at any width (fills, strokes, effects and opacity of every strip node, and a 3× export).
   The block's own live ring is kept (3 px, `s.ac`, inset), now drawn at rest and on the canvas. Its width and colour are ours.
2. **Headliner has its own `DEFS`**: its lead differs from Backline's (`based in Manchester`, `not the algorithm`). The About and the
   small print are the same words.
3. **Quote marks are stripped from rows 1 and 5**, the two that carried them. The frame shows one review; its wording matches row 1.
4. **`headliner-shot-2.jpg` is deleted** (Backline's precedent). Layouts 2–4 cue track 1, so their sleeve is now shot 1's 176 px crop.
5. **Row 02's thumbnail no longer matches the frame.** The frame gives it a stage shot (the deleted file) and shows the interview photo
   in the sleeve only. One field feeds both, so the thumbnail is now the sleeve's crop, and rows 02 and 03 look nearly alike. This
   follows the plan; the other choice is the frame's thumbnail with the wrong picture in the player. **For the user.**
6. **The player's title is now fitted to its widest word** (`tracks[].wordEms`, a container round the title). It was outside the ticket,
   but the cued `Manchester at 3am` broke inside the word at 390 (27.9 px there now; the frame's size is 29). A clamped one-word title
   can still break before its `…`, which the ems table lacks; it takes copy typed under layout 3's cap of 21.
7. **The cued title takes two lines**, where the frame's `Night Rain` takes one. The card's height is fixed, so the cover is shorter:
   224.1 against 267.3 at 1440, 241.8 against 276 at 768, 255.8 against 281.9 at 390.
8. **`pricing.tiers.name`'s cap is 31, from 32**: `/ event` is a character wider beside the name (measured 40 / 31 / 32; `unit` keeps 16).
9. **A Headliner *Badge text* hint is new** (there was none). `TIERS_BACKLINE` and `FORM_FIELDS_BACKLINE` keep their names and are shared.
10. **The header's links and menu don't read `themedNavLabel` yet**: that is session 2's.

Noticed and left: the frame writes `Echo & the Floor`, the shared seed `Echo & The Floor`; no ticket names it.

Checks (final code): `npm run build`; the digest against `a71257b`, themes 0–6 and 8 at zero rows, theme 7 changed only in the header,
bio, media, gallery, pricing, form, testimonials and footer (media's layouts 2–4 in image URLs alone), with no layout-1 root height
moved on the canvas; `limits.mjs --themes=7 --designs=0`, `--check` 0 failing and `--seeds` 0 over (Backline's too);
`inline-probe` `--width 1440,768 --check` PASS; `focus-probe --prime` 0 failing at 1440 and 768; `photo-probe` `--check`, `--blank` and
`--drop` PASS for header, bio, media and gallery. The published walk at 1440, 768 and 390 logged no errors.

## Session 2: header bar (JP-200, JP-201)

**Done 2026-12-01.** Both tickets, Headliner's layout 1. Both gates passed (nine links inline; the seeded name whole at 390 at
the frame's 22), so no question went back to the user. No field key is new. The brief under this record is as planned.

- **The bar** (`HeadlinerHero`): the red square and the name (24 / 24 / 22), the nine links inline at desktop (Anton 16, 26 apart),
  Book Now, and the menu button on the right at 768 and 390, its box flush with the gutter. At 768 every box is within 0.2 px of the
  frame. The fit is `headlinerNavFit` → `vm.hlNav` (`data.js`), in `backlineNavFit`'s order. Backline's function is untouched.
- **The square** is `vm.monogram` (was `vm.footerMono`), drawn by one `HeadlinerMonogram` for the header and the footer, in
  `HL_RED` (was `HL_FOOT_RED`). It is `data-markup`, box and both lines. Unmarked, it took a tag's clicks: with the name `DJ Max`
  and a tag `DJ`, clicking the square opened the tag, and the tag's panel box landed on the square.
- **`Shows`:** `vm.navLinks` reads `themedNavLabel`, so every Headliner header says it, bar and menu. Minimal is unchanged.
- **The open menu:** Book Now and the X where the bar's two stand, the links on the gutter. Its top row is now shared with
  Backline's (`BacklineMenuRow` → `RightMenuRow`). `HeadlinerBurger` lost its left-gutter offset and its `style` prop.

Calls (the user may change any):

1. **Links are centred between the name and Book Now**, as the frame stands them (731 against the page's 720). Backline centres
   its links on the page.
2. **390: Book Now stands 4 from the button's box**, where 768 has 15.67. The box holds 13 clear round its bars, so 17 shows.
   The seeded name then stays at 22, about 14 from the pill.
3. **Where a name or button label is long and the links aren't inline:** the name shrinks to 16; then Book Now's box tightens
   (side padding 18 → 12, arrow gap 14 → 8); then the name ends with `…` (at least four letters); and only then the pill's label
   sets smaller. At 390, *Book a Free Call* leaves the seeded name whole at 16.05. Sixteen `W`s give `Kai M…` with the label at
   11.5, and with a 33-character all-wide name too, `WMWM…` at 10.5.
4. **At desktop the nine links stay inline at the Title cap** (33), even in all-wide letters (the name at 20.1, the gaps tighter).
   Only that name together with the sixteen-`W` label brings the menu button.
5. **The square has no Show / Hide in the header.** The header's *Badge* is the hero ring. The footer's *Seal* toggle hides the
   footer's square only, and its hint now says so. **For the user.**
6. **The square and name are not a home link**, though the frame's layer is named one. Backline's wordmark isn't one either.
7. **The square takes no click**, since its letters are derived. That includes a short name it prints whole (`Al`). The wordmark
   opens Title, and the panel's Title box still takes the `h1`.
8. **No nav section on the page:** no button at desktop; 768 and 390 keep it (Backline's rule).
9. **The fit measures with its own `antonRunEms`**: `antonEms` reads `…` as 0.494 em (0.708 measured) and Cyrillic too narrow.
   `antonEms` is unchanged. A Cyrillic name draws in a fallback face and is cut a little early at 390.
10. **A name the sum still reads too narrow is clipped, never overlapped.** In Chinese, 33 characters ran 172 px under the links
    at desktop. The links no longer give way (16 clear each side): the name's box clips, with no `…`.

Checks:

- `npm run build`.
- `DJ Max` + tag `DJ` and `Pop Rocks` + tag `Pop`, 1440 and 768: the chip opens its tag, the square opens nothing, and the tag
  row boxes the chip. At 1440, 33 Chinese characters and 31 Lisu ones clip with 16 clear each side. The Headliner digest is
  identical before and after these two fixes (144 canvas, 144 live).
- Digest, canvas and live, all nine themes (1296 renders each). Against `a71257b`, themes 0–6 and 8 have zero differing files.
  Against `1f4de61`, only theme 7's header layout 1 differs (and `arch` 4, which folds onto it): every changed row is in the bar,
  and no root height moved.
- Open menu against `1f4de61`: 107 compared, 12 differ, all Headliner. Layout 1 has no menu at desktop now and a new panel when
  narrow; layouts 2–4 differ only in the map's word.
- Published tab (real app) at 1900 / 1440 / 1180 / 768 / 390, 11 cases (seeded, Minimal, two nav sections, none, `Al`, 33
  characters in prose and in wide letters, a Cyrillic name, *Book a Free Call*, sixteen `W`s, both long): no overlap, no sideways
  scroll, every link scrolls, the X where the button was, no page error.
- Editor canvas at windows 1280 / 1440 / 1560 / 1900: nine inline links, no `href`. Preview's nine links all scroll. A name cut
  on the Tablet canvas opens with all 33 characters. The template card and the setup modal's cards were looked at.
- `limits.mjs header --themes=7 --designs=0 --check`: 0 failing, so the Title cap stays 33. `--seeds`: 0 over. **`--keys=title
  --sweep` is flaky at 390:** it returned 9 or 80 from run to run, here and on `1f4de61`. At 9 its reason is `samples` (a length
  that failed once and passed when rendered again). It no longer reproduces layout 1's 33.
- `inline-probe --cat header` and `--cat footer`, 1440 and 768: PASS. `focus-probe --prime --check`: whole page at 1440 (232
  controls, 0 failing, 1 accepted, before the two fixes); header (12, 0) and footer (20, 0) at 1440 and 768 after them.
  `photo-probe --cat header` `--check`, `--blank`, `--drop`: PASS.
- Not run here: `reach.mjs` (no field added) and the root build (the sweep's).

**For the sweep:** CLAUDE.md and `notes/{nav,templates,footer}.md` still call Backline's bar the one exception. CLAUDE.md,
`notes/footer.md` and `notes/templates.md` still name `HL_FOOT_RED`, and the two notes name `vm.footerMono`. CLAUDE.md's
list of `data-markup` nodes needs the square, and `plans/header-nav.md` its dated note.

Frames: `1:4481` / `1:15262` / `1:16317`. Read `notes/nav.md`, `../header-nav.md`, `../header-fit.md` and
`../backline/qa-round-3.md`, session 1.

| Width | Left | Middle | Right |
|---|---|---|---|
| 1440 | red square + wordmark | inline links | Book Now |
| 768 | red square + wordmark | | Book Now, menu button |
| 390 | red square + wordmark | | Book Now, menu button (Book Now is our departure) |

- **Red square:** `#CE1F1A`, 40, `KAI` over `MER`. Reuse the footer's derivation (`vm.footerMono`) under a key the header
  reads too. No new show/hide control; list it for the user.
- **Wordmark:** the header's Title, not a new field, so a canvas click opens it and the panel's Title box still takes the
  `h1` (largest type).
- **Links:** `s.navLinks` through `navHref()` (no `href` on the canvas), Anton upper-case, both nav modes. **`Shows`** for
  the map, in the inline row and the menu, through **session 1's resolver** (every Headliner page). Read how `notes/nav.md` labels links first; an
  artist's own label wins.
- **Fit:** arithmetic in `data.js`, as `backlineNavFit` → `vm.blNav` (there's no effect to measure with). Share its order
  (frame spacing, tighter gaps, smaller wordmark, then the menu button) without changing Backline's output. Widths from
  `antonEms`. An estimate says nine links fit at 1440 (about 576 px of text at 16 px, in a 1342 row).
- **390 gate:** the square, gap and name (about 154), the pill (132) and the button's box (46) come to about 332 of 342,
  **before the gaps** (estimates). The user chose to keep Book Now and to let the name or pill get smaller. If the seeded
  name can't stand beside them whole at a readable size (about 16 px or more), stop and ask.
- **Gate:** the nine links show inline at 1440 published and on the 1180 canvas. If not, stop and ask.
- **Open menu:** the X on the right, as Backline's.
- Long names: a floor, then `…`. Test at the Title cap (33). **The cap must not go down.**

**Check:** published at 1900 / 1440 / 1180 / 768 / 390: seeded, Minimal, two nav sections, `Al`, 33 characters, a long
button label, menu open and closed. No overlap, no sideways scroll, every link scrolls. A digest of the open menu for the
other templates. `inline-probe`, `focus-probe --prime` and `photo-probe` on the header.

## Session 3: hero stage (JP-199, JP-202)

**Done 2026-12-01.** Both tickets, Headliner's layout 1. The brief under this record is as planned, except for the small
line's face (call 1). One new field, `tagline`.

- **Frames (confirmed):** the small line is on the 1440 frame only (`1:4601`). The act type and town stand 14 off the avatar at
  all three widths. In the harness the new boxes land within half a pixel of the frames at 1440, 768 and 390.
- **JP-199.** The Fraunces line is `tagline`, at 38 / 34 / 22, with 2 / 3 / 3 lines at the seed. The small line is the existing
  `subtitle` key (only Retro's layout 5 reads it otherwise), seeded for this header from `DEFS_HEADLINER.heroSub`.
- **JP-202.** `kicker` and `location` beside the avatar. Headliner's design 0 joins their `in`; the two `INLINE_OFF` rows are
  gone.
- **Panel box:** `findFieldNode` now gives `kicker` and `location` the node that prints the value alone, as it does `soldLabel`.
  Unfixed, an act type of `DJ` boxed the word in the tagline.

Calls (the user may change any):

1. **The small line is in Chakra Petch.** That is the frame's `font/ui` in its own Headliner variable mode, and this node is
   the only one on the three masters that reads it. Session 0 took it for a Grunge leak, and the brief says Inter. It is a
   named literal (`HL_SMALL_FACE`); the theme's UI face stays Inter Tight. **For the user.**
2. **The tagline's optical size is pinned to the frame's type size**, and its 1440 box is 364 against the frame's 360. Without
   both, the seed broke a third line.
3. **Caps:** tagline 56 (one line over the frame's; measured with `--extra-lines=tagline`, since with none over it is 39, under
   the seed); small line 139 (three lines on three prose samples; a fourth sample took four, which still clears the name's
   column); act type and town 35 (one line each, 390 binds). They also tighten the bio's hosted boxes while the header is on
   layout 1.
4. **At 390 an act type or town past about 16 characters runs off the maroon onto the photograph.** A cap that kept it on the
   maroon would refuse `Newcastle upon Tyne, UK`. **For the user.**
5. **The desktop name now has a ceiling** (`HEADLINER_TAG_ROOM`) while the tagline or small line is drawn. A name that wraps
   grows upward, and two lines at full size reached the tagline even at its seed. Wrapped names set smaller than before (32
   characters: 115 px on two lines, against 147 on three with both top lines emptied). The narrow frames need no ceiling.
6. **One overlap is left:** a 33-character name in all-wide capitals, with both top lines at their caps, covers 18 canvas px of
   the small line's foot at desktop. The name is already at the fit's half-size floor, which stays.
7. **An act type or town that matches a tag word for word takes the click from both.** With act type `DJ` and a tag `DJ` (or
   town `Live` and a tag `Live`), a canvas click on either copy opens nothing, and that **tag row's** panel box lands on the
   act type or town, not the chip. The act type's and town's own boxes are right. **This is new on Headliner:** on `63c76c7`,
   which draws neither line, both chips opened Tags and were boxed. Backline behaves the same on all four nodes and both tag
   rows (its lines have been drawn since JP-176), so the click mapper and the tag ranking are unchanged. The seeds don't
   collide. **For the user.**

Checks (final code, but for two comment-only edits made after them):

- `npm run build`.
- Digest, canvas and live, all nine themes (1296 renders each). Against `a71257b`, only theme 7 differs. Against `63c76c7`,
  only its header's layout 1 differs (and `arch` 4, which folds onto it): rows are only added, and no root height moved. So
  Headliner's header layouts 2–4 are untouched.
- `limits.mjs header --themes=7 --designs=0 --check --extra-lines=tagline`: 0 failing, so the Title cap stays 33. `--seeds`: 0
  over (themes 7 and 8, all sections). `bio,form --check --keys=who.kicker,who.location`: 0 failing.
- **The Title sweep is still flaky, and now known why:** at 390 one render sometimes has no `#root` within its 10 s (the third
  sample at length 10, the first one scanned), passes when rendered again, and the scan reads that as a `samples` failure
  at 9. A second `fonts.ready` wait and timer polling didn't cure it, so the script is unchanged. A clean run reads 80, open, at
  all three widths, so the sweep no longer reproduces 33; `--check` holds 33.
- `reach.mjs 7` with a new `header.tagline` probe: `tagline`, `kicker` and `location` reach header layout 1 (and 5, which folds
  onto it); `subtitle` the same, in 2 of 6 renders (desktop only). `who.*` agrees with `IDENTITY_READS`.
- `inline-probe --cat header`, 1440 and 768: PASS (the small line is not drawn at 768). `focus-probe --prime --check`,
  Headliner's whole page at 1440 and 768: 236 controls, 0 failing, 1 accepted. Backline's and Retro's header, bio and form at
  1440: 0 failing. `photo-probe --cat header` `--check`, `--blank`, `--drop`: PASS, with as many of the photo's points open as
  on `63c76c7`.
- Published tab (real app): the seed at 1900 / 1440 / 1280 / 1180 / 768 / 390, then each field emptied, both top lines and both
  face lines emptied, every cap, and a 32-character name, at 1440 / 768 / 390. No sideways scroll or page error, at least 75 px
  between the top lines and the foot's column, act type and town on one line each.
- The editor's Desktop canvas at windows 1190 / 1280 / 1440 (838 / 928 / 1088 px wide): the seeded tagline holds two lines,
  and with a 32-character name and every cap at least 49 px stays clear. The template card and setup card 1 were looked at.
- Not run here: the root build (the sweep's).

**Noticed and left:** the avatar shows a thin light edge on its top and left on the published page. Its rows in the digest are
those of `63c76c7`.

**For the sweep:** CLAUDE.md still says Backline's layout 1 is the one that prints the act type and town in the header, lists
neither the tagline nor `HEADLINER_TAG_ROOM`, counts Headliner's `kicker` / `location` among its undrawn lines and `INLINE_OFF`
rows, and says Headliner reaches the spec fallback for the header's keys. `layout-1.md` still marks the tagline not drawn and
the small line's face a leak.

- **Tagline:** two header fields, the Fraunces line and the small Inter line (`s.serif`, weight 300). The ticket and QA's
  crops show the small line at 1440 only: confirm on all three frames. First check whether an existing key (`subtitle`)
  can carry either without dragging another layout's copy along.
- **Act type and town** beside the avatar, at all widths: `kicker` and `location`, as Backline's JP-176. Add Headliner's
  design 0 to their `in`, and delete `INLINE_OFF`'s `Headliner.0.header.kicker` and `.location`.
- The tagline's room is the **slanted maroon wedge**, and the name's column is bottom-anchored and grows **up** toward
  it. `limits.mjs` compares boxes and may not see a slanted edge: check what it reports, and look at the pictures. The
  tagline must not land on the face or the orange wedge at its cap.
- **Re-check the title cap (33)** with the new rows, at 390 above all (JP-171: two colour copies there). Names that wrap
  must not push anything into the tagline or the bar.
- A canvas click on each of the four texts opens its field. `photo-probe` on the header: the photo stays clickable.

## Session 4: section labels, bio chip, media counter (JP-203, JP-204, JP-205)

**Done 2026-12-01.** All three tickets, Headliner's layout 1. The brief under this record is as planned. No new field: all
of them are Backline's keys, `in` widened and every cap split into a Backline row (unchanged) and a measured Headliner row.

- **Frames:** in the harness every new node lands within about 0.1 frame px of its frame at the three widths, on one line at
  the seed. One exception, from before: the repertoire's label stands 37 under the frame's at 1440 and 768, where the content
  is centred and the seeded list draws no pager.
- **JP-203.** `EYEBROWS` is a table per template. Headliner's rows carry no number, so `vm.secEyebrow.no` is empty and
  `secNo` is not read. The gallery's `kicker` is seeded `Media`.
- **JP-204.** `HeadlinerRefChip` on `refNo` and `refNote`.
- **JP-205.** `eyebrow` over the count and `countLabel`. The numbers are `data-markup`; `INLINE_PART` has a Headliner row.

Calls (the user may change any):

1. **The media pair is out of flow at 1440 and 768**, at the head's foot-right, with the frame's 11.31 overhang past the
   gutter at 1440. At 390 it is in flow, 24 under the head. Its foot padding is 13.9 against the frame's 13.99, so that it
   doesn't outrun the frame's 390 head.
2. **The head's measure is narrowed while the pair is drawn** (1242.8 at 1440, 597.2 at 768), so the media `heading` cap
   goes **from 20 to 19**, the seed's length. With both lines emptied the head takes the width back.
3. **The counter label's cap is 18**, under the probe's 22: at 22, all wide letters ran off the section's top at 768. A long
   line wraps upward in the pair's 104. At 768 the head's box reaches 24 into the top inset (equal margin and padding, so
   nothing moves) to hold it.
4. **One line emptied:** the other keeps the pair's foot (at 390 it moves up). With no tracks the count is not drawn and the
   eyebrow stays.
5. **The seed is `Featured`**, shared with Backline. The frame types it in lower case; the capitals are CSS.
6. **Every label stands in a fixed seat**, so a label emptied or wrapped moves nothing. At 1440 the bio's label and chip are
   held to 244 wide, clear of the turned heading. Each half of the chip drops when emptied. `refNo` is the artist's text.
7. **Caps:** bio `eyebrow` 28, `refNo` 5 (the tag holds far more; kept at Backline's), `refNote` 29; media `eyebrow` 23,
   `countLabel` 18; gallery `kicker` 45 (unchanged); repertoire, map and pricing `eyebrow` 45. `refNote` was measured beside
   the seeded number: beside a 5-character one, 29 takes a second line at 1440, inside the column, and nothing moves.

**The two-field click test** (real app, real clicks, 1440 and 768; each node found by a unique placeholder, then clicked by
its DOM path). **The click mapper is unchanged.**

- **The media is clean.** With a track titled `Featured` or `5 / 5` (in its row and on the player, or in an uncued row), or
  the heading or eyebrow reading `Featured`, or the heading reading `Top tracks`, every node opens its own field, on
  Headliner and on Backline. A click on the counter's numbers opens nothing: they are markup.
- **Other pairs, one word typed into both fields. For the user.** None collides at the seed. Backline was run at 1440. **The
  map and pricing rows are new on Headliner with this session:** on `5d7a7ab`, which draws no section label, the list label
  and all three units opened their own fields (1440 and 768). The two bio rows are between fields that are new here.

| Same text in | Headliner | Backline |
|---|---|---|
| bio `eyebrow` and `refNote` | both nodes open nothing | same |
| bio `refNo` and `refNote` | both nodes open nothing | same |
| map `eyebrow` and `listLabel` | the list label opens the **eyebrow** | same |
| pricing `eyebrow` and `unit` | the eyebrow and all three units open nothing | the eyebrow opens (no unit is drawn) |

  Every other pair opened its own fields: media `eyebrow` and `countLabel`; gallery `kicker` with `heading` or
  `sourceLabel`; the repertoire, map and pricing `eyebrow` with its `heading`.
- **Noticed and left:** a headline's box reaches up over the label above it (repertoire and map at both widths, gallery and
  pricing at 1440). No ink overlaps, and a real click still opens the label, since the mapper reads the whole stack.

Checks:

- `npm run build`.
- Digest, canvas and live, all nine themes (1296 renders each). Against `a71257b`, only theme 7 differs: layout 1, and the
  media's layouts 2–4 (session 1's allowed difference). Against `5d7a7ab`, only layout 1 of the bio, media, gallery,
  repertoire, map and pricing differs. No root height moved, and no box that was already there moved, but for two meant ones:
  the media headline is narrower at 1440 and 768, in place, and its head box at 768 reaches 24 further up.
- `limits.mjs` for the six sections, `--themes=7 --designs=0 --check` (the media with
  `--extra-lines=eyebrow,countLabel`): 0 failing. `--seeds`, themes 7 and 8, all sections: 0 over.
- `reach.mjs 7`: the new rows reach layout 1 alone (`gallery.kicker` layouts 1 and 4, as before).
- `inline-probe.mjs --theme Headliner --layout 1 --width 1440,768 --check`: PASS (157 and 156 slots hit, 0 failing, 43 off;
  at 768 the one "not drawn" is the desktop-only small line).
- `focus-probe.mjs --theme Headliner --prime --check`, 1440 and 768: 244 controls, 0 failing, 1 accepted.
- `photo-probe.mjs --cat header,bio,media,gallery`, `--check`, `--blank`, `--drop`, 1440 and 768: PASS.
- Published tab (real app) at 1440, 768 and 390: seeded, every label emptied, every label at its cap. Each of the 18 section
  and width pairs keeps one height across the three; no sideways scroll, no text over text, no page or console error.

**For the sweep:** CLAUDE.md still says Headliner draws no eyebrow without a seeded field as its seat (the section labels, the
chip and the counter are drawn now), that `data-markup`, the counter's `countLabel` and the numbered eyebrows' fields are
Backline's alone, and lists five Headliner ledger rows (`INLINE_PART` has one more now). `layout-1.md` still marks these
labels not drawn. A plain `limits.mjs media --themes=7 --designs=0 --check` fails on `eyebrow` and `countLabel`, which wrap
beside the heading: pass `--extra-lines=eyebrow,countLabel`.

- **Eyebrows:** `— WORDS`, a rule and a label, **with no number**. Five sections: bio (`KM bio`, composed from the name),
  gallery (`Media`, in its `kicker`, already drawn when typed, so it only needs the seed), repertoire (`Repertoire`),
  map (`Shows / coverage`, amber on teal) and pricing (`Pricing`). The calendar has none.
- `EYEBROWS`, `eyebrowOf` and `eyebrowNo` are Backline's table **and** its numbering. Give Headliner its own rows; don't
  widen the theme test with an `||`. Headliner needs no `secNo`.
- Seats were kept as padding (about 31.75). **Gate: no root height moves at the seed**, nor when an eyebrow is emptied.
- **Bio chip (JP-204):** `refNo` `001` and `refNote` `Structure · Bio_01`.
- **Media (JP-205):** one pair at the head's foot-right: `Top tracks` (the media's `eyebrow` key) over `n / n Featured`
  (`countLabel`). Read where 768 and 390 put it (390 keeps an empty seat under the head). The numbers are `data-markup`;
  copy Backline's `INLINE_PART` row and rerun its two-field click test (a track title reading `Featured` or `5 / 5`).

## Session 5: map, Sold out (JP-208)

**Done 2026-12-01.** Headliner's layout 1. The brief under this record is as planned. No new field: `soldLabel` and the gig's
`soldOut` are Backline's. `sellsOut(theme, design)` (`data.js`) now names the two designs that draw them, and `GigsField` and
`limits.mjs` read it (the brief's "row 1" is the first row).

- **The pill** (`HeadlinerMap`): orange `#F85E34`, black Anton 13, 28 tall, 12 a side, no rule, as wide as its words, in
  *Tickets*' place. A linked row stays a link. With the label emptied, neither pill is drawn.
- **Frames** (`1:4999` · `1:15770` · `1:16820`): 70.63 x 28 against 70.64 x 28, within .2 px in place at the three widths. With a
  second page of gigs, the published section is within .4 px of the frames' heights.
- **The first gig's sold-out stays Backline's resolver** (`gigSoldOut`), not a seed flag.
- **Times unchanged.** All three frames print plain times, with no *Doors*, and the seeded venues, cities and dates.

Calls (the user may change any):

1. **The venue stays at 24, on two lines at 390.** On one line beside the pill it holds 17, under the seed's own 18
   (`The Deaf Institute`). With a second line, as the frame's sold-out row takes, it holds 31. 24 is what an unsold row holds on
   one line. **A plain `--check` fails on it: pass `--extra-lines=gigs.venue`.**
2. **City 72 → 46, time 27 → 14**, measured beside the pill under the same line counts as before (city two lines at 390, time
   one). A cap is per column, so it holds on every row, sold out or not. Stored copy is not trimmed.
3. **`soldLabel` is 11** (Backline keeps 10). The probe sees the pill alone and reads 41. At 390 the seeded row stays 106 tall
   to 11 characters, all `W`s too. At 12 it grows, and a longer venue can take a third line. At 13 `W`s, `WAREHOUSE` breaks.
4. **All four at their caps at once** make a 144 px row at 390: the venue on two lines over city and time on three. No word
   breaks and nothing scrolls sideways. At 768 and 1440 each stays on one line.
5. **At 390 the seeded `Hidden Warehouse` stays on one line**, where the frame breaks it: it fits by about .1 px (our column
   179.48, the frame's 179.34). The row is 106 either way. Not forced.
6. **The panel still calls the field *Sold-out stamp*** on Headliner. A field's label is one string for every template. The
   hint under it says *orange pill*. **For the user.**

**The identical-text click test** (real app, real clicks, 1440 and 768; nodes found by a unique placeholder, then clicked by
DOM path). **The click mapper is unchanged.** Backline gave the same result in every case. No seeds collide. With the pill's
label emptied (so no pill is drawn), each of these fields opens its own box (run on Headliner). **For the user.**

| The pill's label reads the same as | Result |
|---|---|
| map `eyebrow` | both open nothing |
| map `listLabel` | the list label opens **`soldLabel`** |
| map `heading` | each opens its own |
| map `base`, `terms`, or any gig's venue | both open nothing |
| *Tickets*, beside a linked row's own *Tickets* | both open `soldLabel` |

Two rows ticked: both pills open the one `soldLabel`.

Checks:

- `npm run build`.
- Digest, canvas and live, all nine themes (1296 renders each). Against `a71257b`, only theme 7 differs. Against `17f3cb8`, only
  its map's layout 1 differs: one element added (the pill), the first row's text column narrower, and no height moved. The
  parallel canvas run also showed two Lattice header renders as moved. Re-run one tree at a time, none of Lattice's 18 header
  renders differs.
- `limits.mjs map --themes=7 --designs=0 --check --extra-lines=gigs.venue`: 0 failing. `--keys=gigs.time --check` on every
  template and layout: 0 failing. Backline's `soldLabel`, `gigs.venue` and `gigs.city` (with `--extra-lines=gigs.venue`): 0
  failing. `--seeds`, themes 7 and 8, all sections: 0 over.
- `reach.mjs 7`: `map.soldLabel` and `map.gigs.soldOut` reach layout 1 alone.
- `inline-probe.mjs --theme Headliner --layout 1 --width 1440,768 --check`: PASS (158 and 157 slots hit, 0 failing, 43 off).
  `focus-probe.mjs --theme Headliner --prime --check`, 1440 and 768: 250 controls, 0 failing, 1 accepted. `photo-probe` not
  run: the map has no photo.
- Published tab (real app) at 1440, 768 and 390: seeded; sold out with and without a link (a real click on the pill opens the
  row's link); the label emptied, at 11 `W`s, and all caps at once; no row sold out; the first row renamed; a stored untick;
  an artist's own list; seven gigs with the 7th sold out on page 2 (same height on both pages). No sideways scroll, no page or
  console error.
- Panel (real clicks and keys): the label stops at 11 and stays empty when cleared and remounted; renaming row 5 keeps the
  pill; renaming row 1 drops it and typing the name back restores it; a hand untick and tick stay stored through layout 2,
  Pop and Backline and back; removing the first row moves no pill onto the next.

**For the sweep:** CLAUDE.md and `notes/templates.md` (*Headliner*) still treat the frame's *Sold out* as having no field and
undrawn. `layout-1.md` marks it not drawn and records the caps as 24 / 72 / 27. `notes/map.md` and `notes/list-editors.md` are
updated. A plain `limits.mjs map --themes=7 --designs=0 --check` now fails on `gigs.venue`, which wraps beside the pill: pass
`--extra-lines=gigs.venue`.

- Widen the `GigsField` checkbox (`sellOut`), `gigSoldOut`'s readers and `soldLabel` to Headliner: an orange pill in
  Tickets' place, even on a row with a link; with a link the row stays a link. Read `../backline/qa-fixes.md`,
  session 6, for why the first gig's state is a resolver and not a seed flag.
- **Don't inherit Backline's `Doors` times.** Compare Headliner's frame with the seeded gigs and change them only if its
  words differ.
- `gigs.venue` 24 and `gigs.city` 72 were measured **alone**. Measure them again beside the pill: widen `limits.mjs`'s
  tick of row 1 to theme 7. A gig time cap must stay 11 or more.

## Session 6: footer (JP-210, JP-211)

**Done 2026-12-01.** Headliner's footer, which has one design, so every Headliner page shows it. The brief under this record
is as planned. `notes/footer.md`, *Headliner · layout 1 · the column heads, Social and the guest list*, holds the rules.

- **The seven fields** are Backline's, `in` widened to `{ Backline: [0], Headliner: [0] }`. Heads, Social names, list heading
  and box hint share Backline's seeds. The button's is its own (`GUEST_HEADLINER`, `Subscribe`, read through `guestSeed()`).
- **The columns** are the frame's three at all three widths. The guest list takes its seat at each. The Book pill takes it
  with no enquiry address (emptied, invalid, or the form deleted) or an emptied button.
- **Gate:** 395.25 / 491.91 / 654.81 against 395.31 / 491.94 / 655.02. Boxes within .1 px, ink within a pixel of the 1x
  renders. Seeded in the app: 395 / 492 / 655. With the fallback pill, 390 is 568.
- **Caps:** heads 15, `guestLabel` 49, `guestPlaceholder` 40, `guestCta` 34, link label and Social name 19 on two lines.
  Backline's numbers are unchanged; each shared cap is now a per-template spec. `statement`, `cta`, `copyright` and the
  name are unchanged.
- **Ledger:** one new `INLINE_OFF` row, `Headliner.0.footer.cta` (not drawn on the seeded page).

Calls (the user may change any):

1. **Link label cap 18 → 19, over two lines.** The frame's columns (100.65 at 768 and 390) hold 11 on one line. A wrapped
   label sets on a 24 line; a one-line box is as it was. Stored copy is not trimmed.
2. **One link size for all three columns,** fitted to the widest word: 20, down to 16. The seeds hold 20. Without it
   `Testimonials`, `Performances` and `Photography` broke inside the word on narrow frames, which the old wider columns
   never did. `Performances` sets all the links at 16.5 there. A longer word still breaks.
3. **A label may also break after a `/`** (`Shows/` over `Coverage`). A canvas click on either half opens the label.
4. **Always three equal columns.** The old two no longer grow into free room. A column with no rows is not drawn; an
   emptied head keeps its space.
5. **The heads are set 0.8 down,** to match the frame's ink.
6. **The refused state** (no frame draws it): a 2 px orange ring and a sand message. `HeadlinerForm`'s maroon would not show
   on `#1E1E1E`.
7. **The box hint stays at .45,** no `--ph`. The frame's `#757575` is about .42 of the sand.
8. **The box's `#F4F4F4` ring is a literal** (`HL_FOOT_BOX`): no scheme holds it.
9. **At 768 with no columns** the list or the pill drops to the margin (Backline's rule).
10. **A long button label wraps** and the button grows.
11. **The fallback Book button is edited in the panel only,** since the seeded canvas doesn't draw it. The *Button* box has
    Backline's hint, which says when it shows.
12. **Known.** Within the cap, wide words can put a head on two lines (`Wander the whol`). That column's links then sit
    lower than its neighbours', as on Backline.

**The identical-text click test** (real app, real clicks, 1440 and 768, Headliner and Backline; nodes found by a unique
placeholder, then clicked by DOM path). **The click mapper is unchanged**, and the two templates gave the same results.
No seeds collide. **For the user.**

| Both read the same | Result | With either emptied, the other |
|---|---|---|
| a head and a link in its column; the two link heads; the list heading and a head | both open nothing | opens its own |
| `socialLabel` and a Social name; a link and a Social name | both open nothing | opens its own |
| the button and a link, the list heading or the box hint; the hint and the heading | both open nothing | opens its own (emptying the button removes the whole list) |

A field that is stored but not drawn still counts. With `socials` emptied, a `socialLabel` that reads like a link leaves the
link opening nothing. With the button emptied, the list's hidden heading does the same to a head or link.

Checks:

- `npm run build`.
- Digest, canvas and live, all nine themes (1296 renders each). Against `a71257b`, only theme 7 differs: themes 0–6
  and 8 show zero rows. Against `aad9637`, only theme 7's footer differs: its six renders in each run, the `&page=2` ones
  included. The six runs went one at a time, and no render was a false diff.
- `limits.mjs footer --themes=7 --designs=0 --check --extra-lines=links.label,socials.label`: 0 failing. Backline's footer
  (`--themes=8 --designs=0 --check`): 0 failing. `--seeds`, every section and template: 0 over.
- `reach.mjs 7`: the seven new keys and `footer.cta` reach layout 1 alone.
- `inline-probe.mjs --theme Headliner --layout 1 --width 1440,768 --check`: PASS (167 and 166 slots hit, 0 failing, 44 off;
  the footer 20 hit, 0 WRONG). `focus-probe.mjs --theme Headliner --prime --check`, 1440 and 768: 264 controls, 0 failing,
  1 accepted. `photo-probe` not run: the footer has no photo.
- A harness stress run: every footer text at its cap in four kinds of words, six Social rows and ten links, and each
  emptied state, canvas and live at four widths. 112 renders, no overflow, overlap or sideways scroll; planted faults were
  caught.
- Published tab (real app), the guest list at 1440, 768 and 390: empty and invalid refused by click, Enter and Space; a valid
  address writes the mail by click and Enter, correctly encoded. No `<form>`; the canvas has no input and no link. At caps
  and with the new words cleared, also at three widths: no sideways scroll.
- Published tab at 1440 only: each fallback (the button emptied, also pictured at 390; the form address emptied, invalid, or
  the form deleted and restored); a changed form address is the new recipient; an emptied heading leaves the box named
  `Email` and keeps the seeded subject.
- Panel (real clicks and keys): each new box stops at its cap and stays empty when cleared and remounted; a Social address
  makes an `<a>` (a `javascript:` one stays plain words). Retro hides the seven fields; Backline and Headliner keep the
  stored copy.
- One React dev warning in the walk (`Removing borderColor border`) comes from the panel's address box, `UrlInput`, when a
  refused address is edited. That code is unchanged.

**For the sweep:**

- CLAUDE.md calls the footer guest list Backline's alone in the "fully-resolved" exceptions (`vm.footMailto`) and the
  `s.live` list, and its placeholder note names Backline's box alone at .45 (it counts the `--ph` sets, which are unchanged).
- CLAUDE.md's Headliner paragraph and `layout-1.md` (sections *footer (11)*, the table row and *Open calls*) still say the
  newsletter and the footer's eyebrows are not drawn, that the footer has two derived columns, that the Book pill sits in
  the newsletter's seat, and that link labels cap at 18. `notes/footer.md`, `notes/templates.md` and
  `notes/list-editors.md` are updated.
- A plain `limits.mjs footer --themes=7 --designs=0 --check` now fails on `links.label` and `socials.label`: pass
  `--extra-lines=links.label,socials.label`.

- **Columns:** `exploreLabel` and `moreLabel` over the two derived columns, `socialLabel` and the `socials` repeater as the
  third (Backline's keys and rules, `../backline/qa-fixes.md`, session 8).
- **Guest list:** `guestLabel` `Join the guest list`, the frame's placeholder, and its button, **`Subscribe`** (not
  Backline's `Sign up`): Headliner needs its own seed set. No `<form>`; a real input only when `s.live`;
  `vm.footMailto`; the recipient is `pageEmail()`. With no form email, or an emptied button, the Book pill takes the
  seat, so `cta` stays listed.
- `useState` goes inside `HeadlinerFooter`. It stands at `Footer`'s head, which must stay hook-free.
- The placeholder stays at .45 unless the user asks for `--ph`.
- **Gate:** heights against the frames (395.31 / 491.94 / **655.02**; the 390 build is 568 today).
- Walk the published states as Backline's session did: empty, invalid, valid, Enter and click, no email, emptied button.

## Session 7: sweep

- All of *Verification*, over the whole page, against `a71257b`.
- **Docs:** mark call 1 reopened in `layout-1.md` and strike the superseded *Open calls*. CLAUDE.md: Headliner's
  paragraph, and every line that says **Backline alone**: the header-nav rule and its exceptions, the footer guest list
  (the "fully-resolved" exceptions, the `s.live` list, the `--ph` list), `data-markup`, `mediaCue` / `tierRest`, the
  hero's contents. Then `notes/{templates,nav,bio,media,gallery,repertoire,map,pricing,form,footer,testimonials,list-editors,photography}.md`
  and `plans/README.md`.
- `npm run build:standalone`, copy to the root `index.html` (and `published.html` if it changed), and record the byte size
  in CLAUDE.md.
- Check the QA reply below against the build, and list **the differences QA didn't file** (start from layout 1's *Open
  calls*: the pager seats, the footer's seats, the lit map row, the player's title).

### Done (2026-12-01)

All of *Verification*, over the whole page. No file under `source/` changed.

- **Digest**, canvas and live, all nine themes (1296 renders each), two servers, against `a71257b`: **themes 0–6 and 8
  show zero rows.** Theme 7 differs in 45 canvas renders and 42 live ones: layout 1 of the header (and the layout that
  folds onto it), bio, media, gallery, repertoire, map, pricing, testimonials and the footer (`&page=2` too), plus the form
  on the canvas. Media at layouts 2–4 differs by one image address alone (JP-206's art move). The calendar didn't move.
  At layout 1 only the 390 footer changed height on the canvas: 568.2 → 654.8.
- **Caps:** `limits.mjs --themes=7 --designs=0 --check`, every section: 0 failing, with `--extra-lines=tagline` (header),
  `eyebrow,countLabel` (media), `gigs.venue` (map) and `links.label,socials.label` (footer). `--seeds`, every section,
  all nine themes: 0 over.
- **Reach:** themes 7 and 8. Every new or widened key reaches layout 1 alone, `who.*` agrees with `IDENTITY_READS` row by
  row, and the panel lists what is drawn, with one gap that predates these sessions: Headliner's layout-3 placeholder header draws `cardLine` and the panel has no box for
  it (the field's row is the same on `a71257b`). The other mismatches are the shared identity keys.
- **Probes:** `inline-probe`, whole page, 1440 and 768: PASS (167 and 166 slots hit, 0 failing, 0 dead click, 44 off).
  `focus-probe --prime --check`: 264 controls a width, 0 failing, 1 accepted. `photo-probe` on header, bio, media and
  gallery, `--check`, `--blank` (7 appended) and `--drop`: PASS (15 slots a width).
- **A footer label with a `/`, typed on the canvas** (`Shows/Coverage`): each half opens the label with the caret at the
  clicked character, the typed letter is stored and drawn, and Backspace restores it.
- **Root build:** `index.html` is 16,285,160 bytes, 4,812 fewer than before (`headliner-shot-2.jpg` is gone).
  `published.html` didn't change.
- **QA reply, on the root build served over HTTP:** published tab at 1440, 768 and 390, no console error, no sideways
  scroll, no `<form>`. Every ticket's claim holds. Also walked: four tracks (`4 / 4`, track 02 still cued), all titles
  replaced (track 1 cued), two gig links (one Sold out, one Tickets), and no form email or an emptied button (the Book
  pill). The guest list refused an empty box, and a valid address wrote the `mailto:` to the form's email. The published
  header menu on all four setup cards, at 768 and 390: the map link reads *Shows* on each; layout 1's menu button and its
  X stand on the right, cards 2–4 keep theirs on the left.
- **Every new field at once, emptied and at its cap,** three widths: nothing leaves its section's width or makes the page
  scroll sideways. At the caps only the footer grows, by 96. The emptied button was walked apart, since it removes the
  whole guest list.
- **Beside the frames,** every ticket's section at 1440, 768 and 390. The differences are the ones below.
- **Docs:** CLAUDE.md, README, the notes files, `layout-1.md` (call 1 marked reopened, superseded *Open calls* struck),
  `plans/header-nav.md`, `plans/README.md`.

**Differences QA didn't file** (published page, sample content):

- **Gallery:** only the *Gallery* row is published. The frames also draw *YouTube*, *Instagram* and *TikTok*; each
  appears once it has an address (every template's rule; the canvas draws all four). The section is about 10 short at 1440
  and about 200 short at 768 and 390.
- **Map at 390:** the frame breaks `Hidden Warehouse` onto two lines beside the pill; ours fits it on one by about 0.1 px
  (session 5, call 5).
- **Repertoire and map:** no pager, since the sample lists fit one page. The heading counts 12 songs, not 240, and the map
  reads `05 of 05`, not `05 of 12`. The repertoire's content sits about 37 low at 1440 and 768, and the 390 section and
  all three maps are shorter than the frames.
- **The 12th sample song** is *Valerie* again; the frames have *Le Freak*. The sample list is shared between templates.
- **The form card's avatar:** the frames draw a different picture there; ours is the hero's portrait. Its role reads
  `DJ · Live Act`, the frame's `DJ · Live Band` (in JP-212's reply).
- **Media:** row 02's thumbnail is a crop of the player's cover, so rows 02 and 03 look nearly alike. The sample's
  two-line player title makes the cover shorter at all three widths. `Echo & The Floor` is `Echo & the Floor` in the frames.
- **Gallery strip:** the second thumbnail is the viewer's picture. The ring on it is ours (JP-207).
- **Placeholders** draw lighter (.45) than the form frame's (about .59).
- **Ours, with no frame:** the lit map row's 3 px amber ring, the maroon (footer: orange) refused boxes, and no
  *Featured* mark on a package.
- **Footer:** the red square's letters are derived from the name.
- **Hero:** the published avatar has a thin light edge at the top and left.
- **Layouts 2–4** are still placeholders. Some caps are held below what the layout could take (`layout-1.md`).

**For the user** (calls the sessions made; none changed here):

- The header's red square has no Show / Hide; the footer's *Seal* hides only the footer's (session 2, call 5).
- The hero's small line is in Chakra Petch, the frame's own face for it (session 3, call 1).
- At 390, an act type or town past about 16 characters runs onto the photo (session 3, call 4). A 33-character all-wide
  name covers 18 px of the small line at desktop (call 6).
- Session 1's calls 5–7 are the media items above. Session 5's call 6: the map's tick is called *Sold-out stamp* in the
  panel, though Headliner draws a pill.
- **Two fields with identical text** can't be told apart by a canvas click. No seeds collide, and the click mapper is
  unchanged. Where two typed values match:
  - Header: an act type or town that matches a tag takes the click from both (session 3, call 7; Backline does the same).
  - Neither opens: bio eyebrow and reference note; the two reference chips; `soldLabel` and the map eyebrow; two footer
    texts in session 6's table.
  - One takes or loses the other's click: map eyebrow and list label (the list label opens the eyebrow); pricing eyebrow and
    price unit (the eyebrow and the units open nothing; Backline's eyebrow opens); `soldLabel` equal to the list label (the
    list label opens `soldLabel`), to the map's base, terms or venue text (neither opens), or reading `Tickets` beside a
    linked row's *Tickets* (both open `soldLabel`).
  - The footer: two text boxes, a button and a link, or the hint and a heading with the same words: neither opens;
    emptying one restores the other, and a field stored but not drawn still counts.
  - All of these are new on Headliner, with the fields that made them: the act type or town against a tag (session 3), the
    two bio rows and the map and pricing rows (session 4; before it the list label and the units opened their own
    fields), `soldLabel` (session 5) and the footer (session 6).
  - The full tables are in the records of sessions 3–6.

**Noticed and left:** headline boxes reach over the labels above them (no ink overlaps); the panel's address box logs a
React `borderColor` warning (`UrlInput`, unchanged); `limits.mjs --sweep` on the Title is flaky, so it was checked with
`--check`.

## Verification

Each session runs the items for what it touched, from `source/`; the sweep runs them all.

- `digest.mjs` against `a71257b` (two-server recipe): **themes 0–6 and 8 show zero rows**; theme 7 changes only as
  intended.
- `limits.mjs <cat> --themes=7 --designs=0`, then `--check` (0 failing) and `--seeds` (0 over). `--seeds` for Backline too
  wherever a shared cap spec changed shape.
- `reach.mjs 7` with a probe for each new or widened key, and `reach.mjs 8` once at the sweep.
- `inline-probe.mjs --theme Headliner --layout 1 --width 1440,768 --check`: PASS.
- `focus-probe.mjs --theme Headliner --prime --check`: 0 failing.
- `photo-probe.mjs` with `--check`, `--blank` and `--drop` for header, bio, media and gallery.
- Published tab at 1440, 768 and 390 beside the Figma renders, one pass per ticket, with each new field seeded, emptied
  and at its cap.

## QA reply (checked at the sweep, 2026-12-01)

| Ticket | Reply |
|---|---|
| JP-199 | Fixed; both lines are editable. The small line shows on desktop only, as in the frames. |
| JP-200 | Fixed: logo, name and inline links. There are nine links, one per section, where the frame draws six. Tablet and phone have none, as in the frames. |
| JP-201 | Fixed: the menu button is on the right. By design: the phone keeps Book Now, the hero's only booking button. |
| JP-202 | Fixed. |
| JP-203 | Fixed on all five sections; the words are editable. |
| JP-204 | Fixed; both texts are editable. |
| JP-205 | Fixed. The count follows the track list; the words are editable. |
| JP-206 | Fixed for the sample list: track 02 is cued. The published timeline reads 00:00 until a track plays. The title is the cued track's; the frame's "Night Rain" doesn't match its own lit row. A list with every title replaced starts on track 1. |
| JP-207 | Fixed. No gallery frame draws a ring, so its width and colour are ours. |
| JP-208 | Fixed: a per-gig *Sold out* setting. The sample gigs have no ticket links, so no Tickets button is published until links are added. |
| JP-209 | Fixed for the sample packages. A tab rests lit only when it hides nothing. |
| JP-210 | Fixed. The sample Social names have no addresses, so they are plain text until addresses are added. |
| JP-211 | Built. Subscribe opens the visitor's mail app, addressed to the enquiry form's email; nothing is collected or stored. With no form email, the Book button takes its place. |
| JP-212 | Fixed, except the role: the hero frame says *Live Act* and the form frame *Live Band*, and one field feeds both. |

All of these are Headliner layout 1 only, with three exceptions. The footer has one design, so JP-210, JP-211 and its
part of JP-212 show on every Headliner page. The map's menu link now reads *Shows* in the header menu on every Headliner
layout too. And JP-206 moved a sample picture, so the media player's cover picture also changed on layouts 2–4.
