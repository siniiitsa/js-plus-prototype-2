# The repertoire — working notes

Created on 2026-10-13 for the character-limit pass (`plans/char-limits.md`, session 5). The
songs, the sets and the heading's fallbacks are in `notes/list-editors.md` (`SongsField`,
`SetsField`, `repSetsOf`, `HEADING_3` / `HEADING_4`). "Above" and "below" may point into
`CLAUDE.md` or another `notes/` file.

- **Character caps** (session 5 of the character-limits pass, 2026-10-13;
  `plans/char-limits.md`, *Session 5*, and the per-width readout in
  `plans/char-limits/session-5-probe.md`). `heading` has a `chars` row, `songs` has `cols` for
  `title`, `artist`, `length` and `tags` (item and count), and `sets` has `cols` for `mood` and
  `length`. The calls to keep:
  - **The heading is the song count at layouts 1 and 2** (*12 Songs*, 8), and layout 1 binds it
    hard: 8–14 at 768 and 390, its display head beside the search box. Editorial's 768 is the
    tightest: an eight-letter word in Gloock outruns the head's column into the search, where
    *12 SONGS*' narrow digits fit, so it holds the seed's 8 as a floor (session 2's word-bound
    heading again). Layout 2's head has room (21–38), and layouts 3 and 4 read 10–25 against
    *Curated sets* and *Repertoire*. Pop's layout 4 holds *Repertoire*'s 10 as a floor at 390.
  - **A column's floor is the longest seeded row**: *Don't Stop Me Now* (17) for the title,
    *Earth, Wind & Fire* (18) for the artist. Seven designs read the title under 17, and the
    seeds already show what a longer title does there: at 390 the title ellipsizes beside its
    artist (Pop's *SEPTEM…*, Editorial's layout-4 *DON'T STOP ME NO…*), and at layout 3's 768 the
    seeded *Dancing Queen* and *Don't Stop Me Now* already take JP-104's second line.
  - **The title and the artist share a row**, and each is measured beside the other's seed. An
    artist at its cap (73–74 under Lime and Grunge at layout 1) squeezes the title to its first
    word and an ellipsis. That was decision 6's fallback, left as it was until JP-136 (QA,
    2026-10-15: *Don't Stop Me Now* beside *Earth, Wind & Fire, The Emotions* read "Don'…" in
    every template). **Layout 1's row now wraps**: the inner row is `flexWrap: wrap`, the
    title and the artist each `maxWidth: 100%` with their own ellipsis, so an artist that
    cannot stand beside its title drops under it, at the left, and a row that fits stays on one
    line (the seeds are byte-identical). **Pop took the other course at first** (user call, 2026-10-15): its row is a
    pill, and a wrapped pill would be a tall oval, so the title kept its width (`flex: none`)
    and the artist gave way — `flex: 0 1 auto`, capped at 60%, with its own ellipsis. **QA's
    retest (2026-10-20) reopened that at 390**: the artist read "EART…" and even the seeded
    "STEVIE WOND…", against an Expected that wants both columns readable. So at 390 alone
    (`popWrap = pop && s.mob`) Pop wraps like the others — the 999px radius stays round on a
    two-line row — while 768 and 1440, where the frame's one line fits, keep the title-holds-
    its-width rule and the 60% cap. A row that fits stays on one line.
  - **A tag is 18 at every layout and template** (the sized rule on *Birthdays*' 9). A tag is a
    chip at layouts 1 and 2 and a set's name at layout 3, and there it is also the key of the
    set's details in `c.sets` (case-folded). A clamped tag would be a different key and lose its
    mood and length on the page, so the cap is one number everywhere and a stored tag is never
    clamped by a layout or template switch. Layout 4 prints no tags and takes the same 18.
  - **A tag count bounds one song, never the page.** The chip row (and layout 3's set cards) is
    the union of every song's tags. Twelve songs with two distinct tags each draw 24 chips, and
    no per-song cap can stop that. The count is how many distinct chips the binding row holds,
    so one song can carry every chip the row shows: 4 at layouts 1 and 2 (3 at Editorial's layout
    1, at 390), and 3 at layout 3, where a fourth set card starts a new row. Layout 4 takes the
    tightest, 3, so a list typed there is not cut elsewhere.
  - **The set line is one budget.** `repSetLine()` prints *MOOD · LENGTH* in a `nowrap` span
    that clips without an ellipsis, so each column at its own measure (mood 16–22, length 14–20)
    clipped mid-word with both full. The caps are a joint split, verified with both at their caps:
    the length takes up to 10 (*90 minutes*) and the mood the rest, never under *Easy listening*'s
    14. That gives mood 17 and length 10 under Retro, Grunge and Editorial, 14 and 10 under Pop,
    and 14 and 7 under Lime, whose 768 card the seed already fills.
  - **The song's length is layout 3's alone** (14–23), and the artist is every other layout's.
    Each column is capped only where it prints.
  - **The panel's Length box follows that** (user call, 2026-10-14): `SongsField` draws it only
    where `colCaps` gives `length` a cap, so layouts 1, 2 and 4 show Artist full width. Stored
    lengths stay in `c.songs` and return with layout 3. The Artist box is still drawn at layout 3
    (its cap is `null` there), which prints no artist.

## Inline editing (plans/inline-edit-all.md, Grunge layout 1, 2026-10-21)

`songs.length` is *not drawn* at layout 1 of Lime, Grunge, Editorial and Pop (only layout 3 prints a song's length): ledgered as
`<Template>.0.repertoire.songs.length` in `INLINE_OFF`, one row per template, and the song's `title` / `artist` are
hit at 1440 and (the first six songs) at 768. Rows past the pager are *paged*, not a gap.

## Inline editing (plans/inline-edit-all.md, Lime layout 2, 2026-10-21)

Layout 2 draws no song length: `Lime.1.repertoire.songs.length`. `title` / `artist` hit; the last two songs are *paged*.

## Inline editing (plans/inline-edit-all.md, Grunge layout 2, 2026-10-22)

Layout 2 draws no song length: `Grunge.1.repertoire.songs.length`. `title` / `artist` hit; the last two songs are *paged*.

## Inline editing (plans/inline-edit-all.md, Retro layout 3, 2026-10-22)

Layout 3 draws **a song once per tag, four rows a card, three cards a page** (`EncoreSection`'s `cap` and `perPage`; the All card closes the list
when a song has no tag and stands on the next page), so a song can be drawn twice and a later one not at all. `INLINE_HEAD` (`*.2.repertoire.songs`,
`data.js`) names the group; `drawnRows()` (`EncoreBuilder.jsx`) works out which rows the cards draw from the same tags, and `inlineSlots` ledgers the rest
(*live-only copy*: behind *View full set* or the pager). The seed's row 11 (*Valerie*, Pubs) is the Pubs card's fifth song, so the two drawn *Valerie*s both
open row 0, and typing in either rewrites both. `songs.artist` is not drawn (`Retro.2.repertoire.songs.artist`); `title` and `length` hit; `sets.mood` /
`sets.length` are parts of the set line (`Mellow · 45 min`). The 4 and 3 are copied from the section: change them there, change them in `drawnRows`.
Two different rows with one title, both drawn, open nothing (the counts differ); the panel is the way in.

## Inline editing (plans/inline-edit-all.md, Lime layout 3, 2026-10-22)

Lime's `limeCard` draws the same four rows a card and three cards a page as Retro's, so `INLINE_HEAD` / `drawnRows` carry over unchanged: the seed's rows 7, 8, 10 and 11 are ledgered and the two drawn *Valerie*s open row 0 (`valerie.mjs`). `songs.artist` is not drawn (`Lime.2.repertoire.songs.artist`); `sets.mood` / `sets.length` are parts of the set line.

## Inline editing (plans/inline-edit-all.md, Retro layout 4, 2026-10-22)

Layout 4 draws **every song, sorted by title** (all twelve seeded songs at both widths), so `INLINE_HEAD` does not apply and the two seeded *Valerie*s are two drawn nodes: the first opens row 0, the second row 11, and typing in one leaves the other (`valerie.mjs`, both widths). `songs.length` is not drawn (`Retro.3.repertoire.songs.length`). The A–Z rail is the one sticky box on the page (1440 only) and carries no slot; a box on a title scrolls with its row at a constant 1.2 px (768: 1.5 px).

## Inline editing (plans/inline-edit-all.md, Lime layout 4, 2026-10-22)

Layout 4 draws every song sorted by title, so `INLINE_HEAD` has no work and both *Valerie*s open their own rows (`valerie.mjs`, both widths). `songs.length` is ledgered (`Lime.3.repertoire.songs.length`: no song length is printed). The A–Z rail is the only sticky box (1440 alone) and holds no slot.

## Inline editing (plans/inline-edit-all.md, Grunge layout 4, 2026-10-22)

Layout 4 draws every song sorted by title, so `INLINE_HEAD` has no work and both *Valerie*s open their own rows (`valerie.mjs`, both widths). `songs.length` is ledgered (`Grunge.3.repertoire.songs.length`: no song length is printed). The A–Z rail is the only sticky box (1440 alone) and holds no slot.

## Inline editing (plans/inline-edit-all.md, Editorial layout 4, 2026-10-22)

Layout 4 draws every song sorted by title, so `INLINE_HEAD` has no work and both *Valerie*s open their own rows (`valerie.mjs`, both widths). `songs.length` is ledgered (`Editorial.3.repertoire.songs.length`: no song length is printed). The A–Z rail is the only sticky box (1440 alone) and holds no slot.

## Inline editing (plans/inline-edit-all.md, Pop layout 4, 2026-10-22)

Layout 4 draws every song sorted by title, so `INLINE_HEAD` has no work and both *Valerie*s open their own rows (`valerie.mjs`, both widths). `songs.length` is ledgered (`Pop.3.repertoire.songs.length`: no song length is printed). The A–Z rail is the only sticky box (1440 alone) and holds no slot.
- **The live heading counts the filtered list** (QA, 2026-11-16). At layouts 1 and 2, while the heading is the
  song-count fallback (`c.heading` absent), `sectionVm` sends `vm.repCountTitles`, the cased "N Songs" for every
  count 0..songs, and `Repertoire` indexes it by `filtered.length` (chip and search, across all pages) when `s.live`.
  The canvas and the panel keep the total. A typed heading, and layouts 3 and 4 (which overwrite the title), never
  read it. Data, not a closure, so `EncoreSection` still does no casing.

## Lattice · layout 1 (plans/lattice/layout-1.md, section 5, 2026-11-19)

Frames `1:673` · `1:9306` · `1:10278`. A block of its own, `LatticeRepertoire` (`EncoreSection.jsx`), standing in `Repertoire`'s `if (s.limeTree)` **after the seam**: `active`,
`filtered`, `shown`, `columns`, `labels` and `at` stay `Repertoire`'s and go over in `g`, with the search / chip / pager closures, so the published search, chips and pager are
the shared seam in a new picture. The section's root carries the warm glow as its own `radial-gradient` (60% x 55% at 15% / 20%, `s.text3` at 14% to 0 at 70%, `s.re && s.v0 && s.lattice`).

- **A page is twelve songs at every width** (`perPage` is 12 under Lattice, 6 on every other template's narrow frames): two columns of six at 768, one of twelve at 390, so `columns` splits
  down two columns at tablet for Lattice alone (`s.narrow && !(s.lattice && !s.mob)`). `pageWindow` takes an optional fourth argument (the numbered-button count), and Lattice passes 4:
  the frames draw `01 02 03 … 20`, not `01 02 03 04 … 20`. The numerals are zero-padded in the markup (`01`), the arrows their own spans (Arial 13.33).
- **The rows**: a 1px `s.tx` 3px-radius box, min 66 tall, padded 10 / 20 (12 at 390), 16 apart (28 at 390), the number in a 40 box (22 at 390), the title Archivo 400 at 20 (the body face, not
  the display alias), the artist an orange mono 11 label. **The title never breaks inside a word** (`minWidth: min-content`): the frame sets 768's *September* at 18 to keep it beside *Earth, Wind
  & Fire*, which a fixed 20 cannot, so the artist wraps under itself there (two lines in a 66 row). *I Wanna Dance* wraps between its words at 768, as the frame does.
- **The eyebrow** `[ 004 ] ——— REPERTOIRE` (JP-243, 2026-12-03, reversing call 1 for it): `eyebrow`, widened to Lattice's layout 1, seeded
  `Repertoire`, `LatticeEyebrow` 28 over the count inside the heading's column, so the search stays on the head's foot. It stands over an emptied
  heading too. Emptied, the row and its gap go and the section is the height it was without them. `vm.pad` is the frame's 113.6 / 116.77 / 58 top and
  foot. Cap 25 (one line at 390).
- **No pager seat is held.** With one page (the seeded twelve) no pager is drawn, as at every other template, so the section is 78 short of its
  frames (the pager's 46 and the 32 above it): 810.8 / 989 / 1476.6 against 874.9 / 1067 / 1554.6. Past twelve songs the pager stands exactly where
  the frame's does (checked with 240 songs: arrows 36.08 and pages 37.72 at 1440, 44 / 46 with the 6 gaps at 768 and 390, the 390 row spans the
  measure to 328 + 38).
- **The hint is typed in capitals** (`SEARCH SONGS OR ARTISTS…`), so the live box's placeholder (index.css: ink at .45, which is the frame's `#757575` on `#111`) and the canvas span read the same with no
  `--ph`, and what the visitor types keeps its case.
- **Caps** (`limits.mjs repertoire --themes=5 --designs=0 --check`, 0 fail; `--seeds` 0 over): heading 12 (1440 12, 768 17, 390 12), song title 17 (Pop's, the seeded *Don't Stop Me Now*'s floor at 768; measured 48 / 13 / 18),
  artist 22 (measured 44 / 22 / 22), tags per song 3 (390's four chips end at 320 of 342, so a fifth wraps). Layouts 2-4 stay Pop's rows.
- `INLINE_OFF`: `Lattice.0.repertoire.songs.length`. `inline-probe` (1440 and 768) PASS, 25 slots hit, 0 UNLEDGERED; `photo-probe` PASS (it has no photo slots); `focus-probe --prime` PASS (43 controls).

## Paperback · layout 1 (plans/paperback/layout-1.md, section 5, 2026-11-20)

Frames `1:2689` · `1:11313` · `1:12499`. An own tree, `PaperbackRepertoire` (`EncoreSection.jsx`, after `LatticeRepertoire`), `PAPER_REP` its frame numbers (frame px verbatim at 1440 / 768 / 390, `u()` in cqw of a
`containerType: inline-size` stage, vertical insets in a child, `vm.pad = '0px <surplus>'`). Dispatched in `Repertoire`'s `if (s.lattice || s.paperback)` **after the seam**: `active`, `filtered`, `shown`, `columns`, `labels`, `at` and the
search / chip / pager closures are `Repertoire`'s and go over in `g`, so the published controls are the shared seam in a new picture. The frame is a **yellow card** (`s.onScheme[1].box2`, radius 40, `margin: 0 u(side)`) with an orange blob
(`PaperbackArt blobOrange`) on the white page, the media's card mechanism.

- **A page is twelve songs at every width**, two columns of six at 1440 and 768 (a grid with `gridAutoFlow: column`), one of twelve at 390 (Lattice's rule: `perPage`, `columns` and `pageWindow`'s fourth argument widened to Paperback; at 390 the pager shows `1 2 … 4`, as the frame's).
- **The head** is the count (`240 songs`) in Bricolage with the heart-in-vinyl disc hung off its right end (`left: calc(100% + u(discAt[0]))`), so the disc follows the words. **Paperback prints `songs` lowercase** (the frame's), in three places that must agree: `vm.title`, `vm.repCountTitles` (`EncoreBuilder.jsx`) and `fieldSeed`'s heading fallback (`data.js`). **The script `Repertoire` and the disc's ring text are fields since QA round 1, session 4 (below).**
- **The rows** are 60-tall white pills (28 apart at 390): a number in a 40 box (22 at 390), the title in Bricolage inside its own `containerType: inline-size` box at `u(rowT)` with `min(1em, calc(100cqi / ems))` on the span (the container's own font-size, not a `cqw`, since a nested container's `cqw` resolves against itself), and an artist chip (26 tall, `maxWidth: 55%`, ellipsis) coloured by the row's place: `[lilac, pink, yellow, cyan, magenta, ink, orange]` then repeating (pink and ink take white type), as the frame colours rows 1–12.
- **Title fit.** `vm.songs[].ems` is Bricolage's table at 1000 px times 1.13 (small type sets 11-12% wider than the table reads: measured 1.109–1.121), so a long word shrinks as the frame's does and never breaks inside the word.
- **The pager** is round 44 buttons (`paperArrow`), page pills, the active one ink; it draws only past twelve songs and the card's foot grows by it then (`pagerFoot`, 58.2 at 390; at 1440 the frame's pager stands at 856.3, 44 tall, 6 apart — checked with 37 songs). **With one page no pager and no seat for it**, so the seeded section is shorter than the frame by the pager's rows (994.5 / 994.97 / 1525.9 against the frame's card heights, desktop and tablet within 0.5, mobile frame minus the pager seat plus the 58.2 foot).
- **The search** is a white pill with a 2px ink ring (an inset `box-shadow`, since Blink floors fractional borders); on the canvas a span with the hint `Search songs or artists…` at `.45` (no `--ph`: the frame's grey), live an `<input>`.
- Empty and no-match: a white pill row, *No songs yet.* / *No songs match that.*

**Caps** (`limits.mjs repertoire --themes=6 --designs=0`, then `--check --extra-lines=songs.title`: 0 failing; `--seeds`: 0 over): heading 13 (1440 13, 768 13, 390 14), song title 17 (the seed's floor at 768; measured 66 / 15 / 19 with the extra line),
artist 22 (the chip ellipsises past it; 1440 holds 48), tags per song 4 at 18 characters. `FIELDS.repertoire` gains a `Paperback` row for `heading` and `songs.artist`; the title falls to Pop's 17. Layouts 2–4 stay Pop's rows.
`--extra-lines=songs.title` because the frame wraps a long title to a second line in its 60-tall row; run `--check` with the same flag.

**Proof.** `INLINE_OFF`: `Paperback.0.repertoire.songs.length`, and for the placeholder cards `.1` / `.3` `songs.length` and `.2` `songs.artist` (Pop's reasons). `inline-probe` repertoire at layouts 1–4, 1440 and 768: PASS (layout 1: 25 slots hit, 0 WRONG / MISSING / UNREACHED / UNLEDGERED).
`photo-probe` PASS (no photo slots), `focus-probe --prime --check` layouts 1–4 PASS (43 controls at layout 1). Live (`&live=1`, 37 songs): page 2 starts at 13, page 4 holds the 37th, a chip filters (nine *Pubs*, the pager gone), the search narrows to the matching songs and an unmatched one draws *No songs match that.*

**QA round 1, session 4 (JP-218 / 219 / 220; 2026-12-02; `plans/paperback/qa-fixes.md`).**
- **The script `Repertoire` (`eyebrow`, JP-218)**: Caveat Bold in `s.text3` (32 / 29 / 26, line height .95, -0.01em) in a paragraph box **[463, 30] / [298, 28] / [200, 25]** at the head's top, turned -6 about its centre, over the count
  (the frame draws it after the heading, so it is on top, `zIndex: 1`). Nodes 1:2700 · 1:11323 · 1:12509. **The box's top is 0**: the metadata's y for a rotated paragraph is its bounding box's, read with the wrong sign (the first cut, at the metadata's
  +15.65, stood 32 px low). Checked against the section screenshot: the script's ink within 1.5 to 2 px of the frame's at 768. Seed `Repertoire` (`REP_EYEBROW_PAPERBACK`), uncased, not drawn when emptied; cap **12** (the phone binds; 25 at tablet, 35 at desktop).
- **The disc's ring (`ringText`, JP-219)**: `REQUESTS WELCOME · 240+ SONGS`, **drawn at 768 and 390 alone** (the 1440 disc is plain; the hint says so). `PaperbackRing`, the hero vinyl's recipe at the disc's scale (the 132 disc is the hero's 150 box at 0.88:
  R 49.82, 11.22 px at 768, 8.84 at 390 by the svg's own scale), ink. Residual against the frame's 26 glyph rotations (1:11329 …) in screen space, the disc's -10 turned in: **0.65 degrees at worst** after turning the text +8.33. **`240+ songs` is the frame's number, seeded,
  not derived**: the head stays the real count (`12 songs`). The seed (29 characters) sets 309.9 px of a 313 arc, so `data-fit` is the arc (`over` 0) and the cap is **29** (`stamp: 'fit'`). `INLINE_OFF` `Paperback.0.repertoire.ringText`.
- **JP-220, measured: not a regression of the layout, and no code changed.** QA saw the 768 root at 1089 against the frame's 1067. Measured at `daa3d4a` (the 2026-11-22 sweep), `060f125` and HEAD, harness and 26 songs (the seed's twelve cycled), canvas and `&live=1`:
  **1066.9 at 768 (874.2 on the 1180 desktop canvas = 1066.9 / 0.8194), 1655.9 at 390**, identical to the decimal at all three commits; `pagerFoot` is 0 at 768 (the pager's seat is the grid's 28 gap), so there is no seat that grew. The only thing that moves with the commit is the
  **held pager (JP-172, 2026-11-26)**: the published page sizes every page to the tallest one, so a *later* page whose row sets a third title line (22 px at line height 1) lifts the pager and the root on every page, +22 for one such row. Reproduced: song 15 `Mmmm Mmmm Mmmm Mm` (17 characters, inside the cap) with a long artist chip
  gives 1066.9 on the canvas and `daa3d4a` and 1120.4 live at HEAD; `Dancing In The Dark` +3.2, `Mamma Mia Here I Go` +2.0. The canvas draws page 1 alone, so it never shows it. By design (the pager must stand where it stood on page 1: JP-172), and the frames' 60-tall rows hold two lines: only a title of three lines costs a row more.
  **Open call, not made silently:** keep it; or cap `songs.title` for Paperback so no row sets a third line (changes the cap and the `--extra-lines` measurement); or hold Paperback's pager unheld (brings back the jumping pager).

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16); layout 3's by* Paperback · layout 3 *(2026-12-29); layout 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs repertoire --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `songs.length` [–,14,–] → [–,10,–]; `heading` [25,17,10] → [22,17,10].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `songs.title` L3 and L4 (17 against 9 / 11). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these.

## Headliner · layout 1 (plans/headliner/layout-1.md, section 5, 2026-11-23)

Frames `1:4830` · `1:15602` · `1:16651` (1067 / 1067 / 1603 tall). An own tree, `HeadlinerRepertoire` (`EncoreSection.jsx`, after `HeadlinerGallery`), `HEADLINER_REP` its frame numbers (frame px verbatim at 1440 / 768 / 390, `u()` in cqw of a
`containerType: inline-size` stage, vertical insets in a child, `vm.pad = '0px <surplus>'`; `vm.titleWordEms` = `antonEms(w, -0.005)`). Dispatched in `Repertoire`'s `if (s.lattice || s.paperback || s.headliner)` **after the seam**: `active`, `filtered`, `shown`, `columns`, `labels`, `at`
and the search / chip / pager closures are `Repertoire`'s and go over in `g`, so the published controls are the shared seam in a new picture. **Four seam conditions now name Headliner** (the dispatch, `perPage` 12 at every width, `columns` two at 768, `pageWindow`'s keep-4 at all three widths: the 390 frame draws `1 2 3 … 20` too, so
it takes Lattice's arm, not Paperback's `!s.mob`). The head reads `g.title`, not `s.title`, so the live count follows a chip and the search (`37 Songs` → `18` → `7` → `0`, checked at three widths).

- **A cream band, no card** (Scheme 2, the root's own ground). Desktop and tablet **centre their content in a 1067 box** (161.74 + 743.52 + 161.74; 153 + 761 + 153: the media's 768 padded, this one does not), 390 pads 58: `minHeight` plus centring over a 96 / 77 / 58 padding, so more songs grow the section.
- **The head is the count and an empty box beside it** (`1:4841` 239.67 x 82.06, 147.72 derived at 768, `1:16662` 141.02 x 128.69), a flex row on a 28 gap, bottom-aligned. The frame's two-line `240 / SONGS` at 768 and 390 is **that box squeezing the count, not a forced break and not a measure of the column**
  (`240 SONGS` sets 378 at 93 and 244 at 60), so the tree keeps the box as an empty spacer: at 390 it is `flex: none` and the count shrinks to the 172.97 left (height 128.69, which seats the count 11.09 down and makes the section 1603); at 768 the count's box is the frame's 254.55 (`hMax`) and the search takes the rest of the row
  (261.5); at 1440 `hMax` is 670, the room the 380 search leaves, and the count (608.56) stands on one line. The first cut let the left column flex-shrink to its min-content and set the search 287 wide, not 261.5: the frame's left is not clamped there, so `left` is `flex: none` and the count carries the measure. The word fit is `min(u(h2), u(fitW) / ems)`, `fitW` 850 / 316 / 173.
  The eyebrow `— REPERTOIRE` is `eyebrow` (JP-203, 2026-12-01), drawn in a fixed 31.75 seat, so emptying it moves nothing; cap 45. At 1440 and 768 it stands with the centred content, 37 under the frame's while the pager is not drawn.
- **Rows** are `1 + 16 + title box (32 / 29 / 27) + 16` = 65 / 62 / 60 on `HL_GAL_HAIR` (`rgba(30,30,30,.18)`) rules, contiguous at 1440 and 768 and **28 apart at 390** (an 88 pitch, a rule on each; the list's own foot rule closes it), in a grid (`gridAutoFlow: column`, `repeat(n, auto)` rows) so the two columns' rules stay level when a title wraps. Number Anton 15 in `s.text3` (maroon) in a 40 box, a 14 gap (10 at 390), the title Anton 30 / 27 / 25 in `s.activeFg` (`paddingTop` 2 inside the box, the frame's text offset) and the artist Inter Tight 15 at -0.015em in `s.text1` flush right. Both clip with an ellipsis at the row's width, and **an artist too long to stand beside its title drops under it** (JP-136's rule, a flex wrap), so a long pair never crushes the title.
- **The pager** draws only past twelve songs and **holds no seat** (every template's rule): the seeded twelve leave the section 74 shorter than the frame at 390 (1529.1 against 1603) and the content 37 lower than the frame's at 1440 and 768, where it is centred in the 1067. With 120 songs the pager stands where the frame's does (1440: top 861.9 against 861.26, 44 squares on a 50 pitch; 390: the five middle buttons 43.6 wide across the 342). The arrows are the frame's 16 x 14 line arrows at stroke 2.4 (the gallery's), the current page a filled `s.text1` square with sand (`s.onScheme[1].bg`) type.
- **Chips** are 40 tall, 1 px `s.text1` outlines on a 999 radius, Anton 15, padding 18 (the frame's 58.1 / 97.1 / 67.5 / 99.8 widths to 0.4 on the 1.22-scaled border), the active one filled `s.text1` with sand type, an 8 gap (a second row at 390, where `Birthdays` wraps as the frame's does).
- **The search** is a square 1 px `s.text1` box, 52 tall, 380 / 261.5 / full wide, Inter Tight 16 at -0.015em; its hint is the placeholder at the global .45 and the canvas span the same (see the user call below).
- **Caps** (`limits.mjs repertoire --themes=7 --designs=0`, then `--check` 0 failing and `--seeds` 0 over): `heading` **8** (the seed's floor; the probe reads 10 / 14 / 6, a seventh letter shrinking the count at 390, which the word fit allows), `songs.title` **17** (the seed's floor: 37 / 13 / 17 with an overlap at 390; a longer title ellipsises), `songs.artist` **29** (78 / 29 / 32), tags 18 x 4 held by the shared rows (`songs.tags[]` reads 400 / 197 / 47, `tags#` 5 at 390). Layouts 2-4 are Grunge's rows, written out (`heading` `Headliner: [8, 38, 25, 20]`, title `[17, 26, 23, 26]`, artist `[29, 25, null, 42]`, `length` `[null, null, 22]`, `sets.mood` `[null, null, 17]`).
- **Ledger**: `INLINE_OFF` `Headliner.0.repertoire.songs.length` (only layout 3 prints a song's length). `reach.mjs 7`: the repertoire's `in` rows do not move (`sets` and `songs.length`, layout 3 alone).
- **Proof.** `inline-probe --theme Headliner --layout 1 --cat repertoire --width 1440,768 --check`: PASS (25 slots hit, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / UNLEDGERED, 0 dead click). `photo-probe` `--check`: PASS (no photo slots). `focus-probe --prime --check`: 43 controls, 0 failing, both widths. Live (`&live=1`, 37 songs, three widths): page 2 starts at 13, page 4 holds the 37th, a chip filters (Pubs: 18, two pages) and the head count follows, a search narrows (`art 3` → 7), an unmatched one leaves no row, no sideways scroll, no console error.

## Backline · layout 1 (plans/backline/layout-1.md, section 5, 2026-11-24)

Frames `1:6031` · `1:17818` · `1:19154` (1067 / 1067 / 1532.94 tall). An own tree, `BacklineRepertoire` (`EncoreSection.jsx`, after `BacklineGallery`), `BACKLINE_REP` its frame numbers
(frame px verbatim at 1440 / 768 / 390, `u()` in cqw of a `containerType: inline-size` root, vertical insets in a child, `vm.pad = '0px <surplus>'`; the Backline line in `EncoreBuilder.jsx` now names
`bio`, `media`, `gallery` and `repertoire`). Dispatched in `Repertoire`'s `if (s.lattice || s.paperback || s.headliner || s.backline)` **after the seam**, so the search, the chips, the pager and the
count (`g.title`, which follows a chip and the search) are `Repertoire`'s, handed over in `g`. **Four seam conditions name Backline** (the dispatch; `perPage` 12 at every width; `columns` two at 768;
`pageWindow`'s keep-4 at all three widths: the 390 frame draws `1 2 3 … 20` as the others do). **The 390 master is one column of twelve rows** (298 wide, 28 between, a 342 x 1073 card); 768 keeps two columns of 297.

- **A dark olive band** (Scheme 2, the root's own ground, olive grain) **under a torn paper head**: `BacklineTear tear="repertoire"` in `s.onScheme[1].bg`, `ground="paper"`, 88 tall and 1 px above the band, `u(1440)` wide
  and clipped at the narrow widths. **The contour is a fifth traced path** (`BACKLINE_TEARS.repertoire`, 7.0 KB). The section-1 correlation test on the master's 88 px raster against the four held:
  **the repertoire's strip is the head's, shifted 148 px** (`rep[x] = head[x - 148]`, 1.000 over 1,292 columns) and the media's is the head's shifted the other way (`media[x] = head[x + 498]`): the head, media and
  repertoire rasters are windows of one longer torn strip, and the gallery's and the form's match nothing (best 0.70 and 0.74). The new path is traced whole (per-column lowest opaque row, RDP at 0.5 px) rather than composed from the
  head's, so the kit stays five self-contained paths; **a later section (the map, pricing, calendar, testimonials, footer) should run the same test against all five first**, since two of the three may reuse one and a shifted window costs no bytes.
  The paper is the gallery's (`#EAECD7`, sampled), the tone `paper`.
- **The section eyebrow** `04 ┈┈ REPERTOIRE` (JP-196, 2026-11-30, reopening call 1 A; `notes/templates.md`, *Backline*, *The section eyebrows*): field `eyebrow` (`in: { Backline: [0] }`), seeded *Repertoire*, uncased, `#C7C59F`. It heads the left column in the head's old padding, a **fixed** 30.94 / 22.44 / 30.94 and no wider than the head's room, so emptied it moves nothing. Because the box is centred, its y follows the songs. **Cap 36** (768 binds; 390 holds 39 on one line). The widest capitals at the cap take a second line at 768 and 390: at 390 the seat holds it, and at 768 it hangs 7.4 into the gap over the count's ink and moves nothing down the page.
- **The content is centred in a 1067 box** (the bio's and gallery's rule: padding 112 / 90 / 67 on the 1440 / 768 / 390 frames, a `minHeight` of 1067 / 1067 / 1532.94 so more songs grow the section). With one page there is no pager and no seat for it, so the seeded twelve stand 37 px lower than the frame's 240-song picture at 1440 and 768 (centred) and the section
  is the frame's height at 390.
- **The card's own words (JP-182, call 1 A reopened, 2026-11-28)**: three fields read at this layout alone, `vm.setlist`, each uncased and not drawn when emptied. `setlistHead` has no `d`: it is **composed**, `setlistHeadOf(name)` =
  `Setlist — {name} — Gorilla, MCR`, in `sectionVm` and `fieldSeed` (`copyrightOf`'s shape), so it follows the artist's name until one is typed. `sideStamp` is `Side A / Side B` and `encore` is `encore: whatever they shout loudest`
  (`SETLIST_BACKLINE`). **The head row** is 32 tall, 44 down the card and 12 over the list (the old 88): the heading in Archivo Backline 13 in ink, wrapping in what the stamp leaves, and the stamp the frames' 3 px olive box (6 / 12 padding,
  116 x 32), turned CSS +2 in the card (Figma -2). The box's border is asked at 3.01, since Chrome floors a border's width and 3 in `cqw` computes to 2.9998. The 8 between the two is ours: the 390 frame's flex row has none, and a long
  name ran into the box. **The encore** is TT2020 22 / 22 / 20 in olive, untracked, 18 / 18 / 17 a line, 16 under the list and, at desktop alone, lifted 1.5 to the frames' ink (`encDy`; at 768 and 390 the narrow face does it, JP-177). Its block is at least `footH` 32 / 32 / 46 over the card's own 32 (the old 64 / 64 / 78);
  the frames' own lines (one, one, two) hang 2 / 2 / 4 into that 32. **Both seats are minimums**: emptied, the card keeps its height; a longer text grows it. Ink boxes against the three frames: the head and the stamp's centre within 1 px,
  the encore within 1 px at 768 and 390. No art lies over any of the three: the tapes end 24 above the head row.
- **The head** is the count in TT2020 (`240 ` cream, the last word, `songs.`, in the tail colour: **moss `s.chips[2].bg` at 1440, mustard `s.activeBg` at 768 and 390**, the frames' two readings, as the media's `your ear.`) at 123.84 / 77 / 50,
  tracking -0.045em, lower-case, wrapping in the room the search leaves and fitted to its widest word (`vm.titleWordEms`, `ttEms`; the word fit is `min(u(h2), u(fitW) / ems)`, `fitW` 938 / 349 / 342). The count wraps to `240 / songs.` at 768 (line height 0.955, so the frame's 73.5 pitch;
  the head's padding 22.44 where the others' is 30.94, so the row keeps the frame's height) and stays one line at 1440 and 390. At 390 the search drops under the count (full width), the count's seat lifted 2.5 px to the frame's.
  **The heading is the count unless typed** (`fieldSeed`'s songs branch, `vm.title`, both through `repCountWord(themeName, design)`: Backline's layout 1 is `songs.` with the full stop, Paperback's `songs`, every other `Songs`).
- **The search** is a 50-tall box with the frame's underline, **2 px on and 1 px off, 1 px tall** (a repeating gradient: the frame's dash pattern, which CSS `dashed` and `dotted` both draw differently) in the cream, the text 16 in; the hint is
  the placeholder at the global .45 (no `--ph`; the frame's `#757575` on the olive is a user call, below) and the canvas a span of the same hint at the same opacity. 380 wide at 1440 and 768 (`flex: 0 1 380`, the same shrink the frame's row gives it), full width at 390.
- **Chips** are 42-tall square 1 px cream outlines (Archivo Backline 13, padding 16, a 6 gap), the active one a filled cream with ink type; **the pager** is 44 squares on a 6 gap (the frame's 16 x 14 line arrows at stroke 2 and the page numbers; at 390 the numbers stretch across the 342), the current page filled cream; it **draws only past twelve songs**.
- **The published pager holds the tallest page** (JP-172's Backline half, 2026-11-26; QA: at 1440, page 3 drew the pager 127 px higher, since the 1067 box re-centres a shorter card). `Repertoire`'s seam builds a page's columns in `columnsOf(p)` and hands
  `g` the page (`pg`) and, live and past one page, `sheets` (every page's columns of the **filtered** list; every layout-1 design reads it since the same day, below). Backline lays them in one grid cell, the others `visibility: hidden` and `aria-hidden`. The 390 title
  back-shift (`below`) restarts on each sheet. The canvas and a one-page list render as before; 60 songs make at most five sheets. Walked with 13, 25 and 60 songs, and a wrapping title on the last page, at three widths: the root's height and the
  pager's offset are the same on every page. **A named canvas / live difference:** a published list whose later page is taller than its first opens taller than the canvas (at 768, 25 songs: 1191.38 against 1141.38). **Not changed:** a chip or a search still changes the card's height, and the box re-centres it, so the head can move while a visitor filters.
- **The card** is `BL_TICKET` paper (`#E0DFC2`, the media ticket's) turned **-0.5 degrees** (measured off the edges: the 390 master's left edge runs 20 to 29 over 1,035 px, which ours matches to the pixel), the frames' two shadows, half-strength paper grain, two `BacklineTape` strips in the card's own
  coordinates (centres 153.94 / 1161.23 at 1440, 110.1 / 591.56 at 768, 83.94 / 251.2 at 390, 4 down, turned -5 and +4). Rows are 599 / 297 / 298 wide in a column-flow grid (`gridAutoFlow: column`, `repeat(n, auto)`), so a wrapped title keeps the two columns' rules level; a 56 gap between the columns at 1440 and 768, a 28 gap between rows at 390.
- **A row**: the number (Archivo Backline 12, `s.onScheme[1].text3`, olive, in a 52 / 52 / 35 column), the title TT2020 28 / 25 / 23 at -0.045em in `text1`, the artist TT2020 14 at -0.02em flush right, on a dashed `BL_BIO_RULE` top border (11 / 11, 9.41 / 12.59, 9.4 / 12.6 padding). **A single word that would outrun the room the artist leaves it
  steps down a size** (22 / 22 / 20: the 768 master's *Superstition* and *September*, the 390's *Superstition*), read from `vm.songs[].ems` / `.aems` (TT2020 is monospaced: 0.502 em a title letter, 0.527 an artist letter at -0.02; `sectionVm` writes them, since `EncoreSection` imports nothing from `data.js`); **a phrase wraps** in what the artist leaves it (*Mr. Brightside* is two lines at 768 and 390, one at 1440), and the artist's own room is capped at 62 % of the row so a long one ellipsises instead of crushing the title.
  **At 390 the frame stands every title on one x** (78 to 79 over 860 px) while the numbers and artists turn with the card, so a title there is moved back by what the card's turn carried it (`tan(0.5deg)` of its row's distance below the first, the rows' heights estimated from the line count): without it the last rows' titles sit 7 px right of the master's.
- **Measured against the three masters** (ink boxes of the same copy in the frame's and our renders, 240 songs): the title, artist and number boxes within 1 px at 768 and 390 and within 1 to 2.5 px at 1440; the head's count within 1 px (768's first line 2 px high: a line-height rounding); the chips, the pager squares and the search underline to the pixel; the root 1067 / 1067 / 1532.94.
- **Caps** (`limits.mjs repertoire --themes=8 --designs=0 --extra-lines=songs.title`, then `--check` 0 failing and `--seeds` 0 over): `heading` **13** (15 / 19 / 13: the count wraps and shrinks), `songs.title` **18** (60 / 18 / 20 with the extra line: the frame wraps a phrase to two lines, a third fails at 768), `songs.artist` **20** (46 / 20 / 22: the room the 62 % rule leaves),
  tags per song 3 at 18 (`tags#` reads 12 / 6 / 3: four chips with `All` fill the 342 at 390, a fifth wraps; `Backline: [3, 4, 3, 3]` as Lattice's). `FIELDS.repertoire` gains a `Backline` row for `heading` (`[13, 25, 17, 10]`, layouts 2–4 Pop's), `songs.title` (`[18, 17, 17, 17]`), `songs.artist` (`[20, 25, null, 19]`) and the tag count; `length` falls to Pop's.
- **Caps of the card's words** (JP-182): `setlistHead` **60** on three lines at 390 (`--extra-lines=songs.title,setlistHead`; two lines hold 42, three 65), the name's own extra line. The seed is 25 characters and the name, and a full page
  already holds the name to 26 (the media's artist line) or 30 (the footer), so the longest seed there is 55; **the panel calls any value over its cap shortened, which the page never does to a seed** (a page with neither section can seed
  past 60, and the page still draws it whole). `sideStamp` **16** (20 beside the seeded head; held lower because the stamp narrows the head as it grows: with both at their caps in prose the head takes four lines at 390, nothing overlapping), `encore` **48**. **The head prints the name and the section has no
  `IDENTITY_CHARS` row for it, on purpose.** One was tried (37, `who.title`: a third line at 390): over it the head drew `Setlist — Alexandra Montgomery-Fitzgerald III… — Gorilla, MCR`, which is no stem of the seed
  `fieldSeed` composes from the whole name, and a canvas click on the head did nothing (the footer's copyright survives its own clamp because its `…` ends the line). It bound on no full page either. So the head wraps
  instead: at the header's 67 it takes more lines and the card grows. Check with `limits.mjs repertoire --themes=8 --designs=0 --extra-lines=songs.title,setlistHead --check`.
- **Ledger**: `INLINE_OFF` `Backline.0.repertoire.songs.length` (only layout 3 prints a song's length). `reach.mjs 8` (the scratch copy, `ONLY=repertoire`, 288 renders): the repertoire's `in` rows do not move (`sets` and `songs.length`, layout 3 alone).
- **Proof.** `inline-probe --theme Backline --layout 1 --cat repertoire --width 1440,768 --check`: PASS (25 slots hit, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / UNLEDGERED; **one reported dead click, the heading's `12`**, which is the seeded page's twelfth row number: the heading `12 songs.` begins with the same two characters, so the probe pairs a node that prints a hit slot's words with the slot that does not own it. With any other count it does not exist; the click opens the row-number node's nothing, as the frame's row number is markup). `photo-probe`: not run (no photo slot). `focus-probe --prime --check`: 43 controls, 0 failing, both widths.
  Live (`&live=1`, 240 songs, desktop and mobile): page 3 starts at 25, a chip filters (Pubs: 100, nine pages) and the count follows, a search narrows (`queen`: 20, two pages), an unmatched one draws *No songs match that.*, no console error.


## Midcentury · layout 1 (plans/midcentury/layout-1.md, section 5, 2026-12-13)

Frames `208:36040` · `208:39920` · `208:42033` (1067 / 1067 / 1733.1 tall). An own tree, `MidcenturyRepertoire` (`EncoreSection.jsx`, after `MidcenturyGallery`), `MIDCENTURY_REP` its frame numbers, dispatched in `Repertoire`'s own-tree line **after the seam**, so the search, the chips, the pager, their keyboard and rings and the count that follows a chip or the search (`g.title`) are the shared seam's. **Four seam conditions name Midcentury** (the dispatch; `perPage` 12 at every width; `columns` two at 768; `pageWindow`'s keep-4 at all three widths: the 390 frame draws `1 2 3 … 20`).

- **The bio's stage**: the root is the stage (`content-box`, padded by the published surplus; `vm.pad` `0px`, the Midcentury line in `EncoreBuilder.jsx` now names the repertoire). Cream, nothing bleeding. Desktop and tablet **centre the content in a 1067 box** (`minHeight` over the 96 / 77 padding, so more songs grow it), 390 pads 58 (the frame's content sums to exactly 1733.1 there).
- **The head**: the `■ Repertoire` eyebrow (`eyebrow`, `EYEBROWS.Midcentury`, the gallery's 15 seat that holds when emptied) over the count in League Spartan 106 / 66 / 43 (line height 0.885 / 0.88 / 0.88, upper-cased by CSS, +0.005em), fitted to its widest word (`vm.titleWordEms`, `spartanEms`) against the room the right side leaves: 746 at 1440 (the 568 right group and a 28 gap), 584.37 at 768 and 251.71 at 390 (beside the diamonds, a 16 / 12 gap). The frame's 566.56 / 350.97 / 228.64 are the seed's own widths, not measures. At 1440 the diamonds (115.40) and the search (flex, at least 231) stand in the right group, bottom-aligned with the count; at 768 and 390 the diamonds stand top-right of the head (the frame's 28.94 / 1.19 drop on the count's column kept) and the search goes under it, 23.06 / 23.81 below, at most 420 wide at 768.
- **The diamonds** are `McDiamonds` in the frame's square box (the rhombi 92 % of it wide, 12 % down), clay over rust under `multiply`: **a blend, not a third shape**. The svg does not isolate it, so the rust multiplies with the cream as in Figma: sampled, the upper lobe `#DDA28C`, the overlap `#B63510`, the lower lobe `#C74D1A`, in ours and in the frame alike.
- **The search** is a 54-tall box, 2 px rust (`s.ac`), cream ground, Space Mono 15; its hint is the placeholder at the global .45 and the canvas span the same (**user call, 2026-12-13**: the frame's `#757575` would be about .6, and the rule holds, as Headliner's and Backline's). Its focus ring is navy (`currentColor`, the box's `color`), not the rust outline.
- **The chips** are 44-tall squares, 2 px navy outlines, Space Mono 15, padded 18, an 8 gap and an 8 row gap (`Birthdays` wraps at 390, as the frame's does); the active one filled navy with white type (`scheme/5/text2`). `--hvRing` navy on the group.
- **The rows** are a hairline grid (the bio's: a `grid/line` ground at 1440, clay at 768 and 390, `gap` and `padding` 1 px), `gridAutoFlow: column` with rows `minmax(74 / 74 / 102, auto)`; 390's rows are padded 14 over the frame's 74 inner row. A row: the number (Space Mono 14 / 1.25, rust) in a 44 column (22 at 390), a 14 gap (10 at 390), the title in League Spartan 24 / 24 / 22 at line height 1 (3 down, the frame's offset) in a box of its own, and the artist in a 1 px navy tag (30 tall, padded 10, Space Mono 13). The frame's per-row `fr` columns are the import's reading of those content widths. **A phrase wraps in the room the tag leaves and a single word too wide for it shrinks**: the title's box is an inline-size container whose font-size is the row size (read against the stage), and the span sets `min(1em, calc(100cqi / ems × 1.01))`, `vm.songs[].ems` being the widest word's `spartanEms` upper-cased plus 0.005em a letter (`sectionVm`, design 0). That reproduces the 768 master's *Superstition* at 18.85 (frame 19) and *September* at 16.31 (frame 16), and every wrap of all three masters. The tag stops at 60 % of the row and ellipsises.
- **A column shorter than its neighbour is closed with cream cells** (seven songs, one song, a short last page, a held sheet): on a hairline ground an empty grid cell is a block of the line colour.
- **The pager** is 44 squares, 2 px navy, the frame's 16 x 12 line arrows (`McArrow`), Space Mono 15, the current page filled navy with white type, the numbers stretching across the 342 at 390; it draws only past twelve songs and **holds no seat** (every template's rule): the seeded twelve stand 36 lower than the frame's 240-song picture at 1440 and 768 (centred) and leave the 390 section 72 short (1660.91 against 1733.1). With 37 songs the pager stands where the frame's does (768: 899.47 against 899.5; the 390 section 1732.91) and holds still on every page (`heldPages`).
- **Empty and no-match**: a cream cell on the hairline ground, *No songs yet.* / *No songs match that.*
- **Caps** (`limits.mjs repertoire --themes=9 --designs=0 --extra-lines=songs.title`, then `--check` 0 failing and `--seeds` 0 over): `heading` **10** (12 / 15 / 10), `songs.title` **17** (61 / 17 / 19: an eighteenth character takes a third line at 768), `songs.artist` **22** (47 / 22 / 22), `eyebrow` **26** (83 / 64 / 26), tags 18 × 4 (the shared rows). Layouts 2–4 of `heading`, `songs.title`, `songs.artist`, `songs.length` and `sets.mood` are written out as `specAt` resolved them before (Headliner's rows: none names `'*'`). **No `IDENTITY_CHARS.repertoire` row**: the section prints none of the header's keys.
- **Ledger**: `INLINE_OFF` `Midcentury.0.repertoire.songs.length` (only layout 3 prints a song's length); no `PHOTO_OFF` row (no photo slot).
- **Proof.** `inline-probe --theme Midcentury --layout 1 --cat repertoire --width 1440,768 --check`: PASS (26 slots hit, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead click, 30 off, 17 unhit literals: the chips, the row numbers and the hint). `focus-probe --prime --check`: 44 controls a width, 0 failing. `photo-probe` `--check`, `--blank`, `--drop` and `photo-aspect`: PASS (no photo slots). Live (`&live=1`, 37 songs, three widths): page 2 and the last page by the arrows and the numbers with the pager still, a chip filters (Pubs: 12) and the count follows, an unmatched search draws *No songs match that.*, no sideways overflow, no page error; Tab walks the search, the four chips, both arrows and every page, each ringed navy, Enter turns the page and keeps the focus. At **240 songs** (the frames' state) the pager is the frame's `← 1 2 3 … 20 →` (768: y 899.47 against 899.5; the `…` bordered, no tab stop), pages 10 and 20 window as `1 … 10 … 20` / `1 … 18 19 20`, and 390's numbers take 43.6 each with no overflow (the section 1732.91 against 1733.1).

## Paperback · layout 2 (plans/paperback/layout-2.md, section 5, 2026-12-15)

Frames `208:63920` · `208:8694` · `208:12702` (904.05 / 859.99 / 654 tall). An own tree, `PaperbackRepertoire2` (`EncoreSection.jsx`, before
layout 1's `v0` block), `PAPER2_REPERTOIRE` its frame numbers, dispatched **inside layout 2's seam** (`if (s.v1)`, after `status`, before
Lime's block), so the search, the chips, the pager, their keyboard and rings are the seam's. Layout 2's `perPage` (10) and two-column split
(`ceil(n / 2)` down the left column) hold at every width, **390 too** (the 390 frame draws two columns of five, not the planning row's one).

- **The stage**: `'repertoire'` is in `PAPER2_STAGES` (`vm.pad` `0px <surplus>`), the root a `containerType: inline-size` stage, `u(v)` in
  `cqw`, insets 96 / 75.51 / 58 and 49 / 25.5 / 24 a side. Pink (`SCHEMES_OF.Paperback[1].repertoire`, Scheme 5), under the wedge
  `vm.seamAbove` paints (deep right, the white frame colour with no neighbour named, none under another pink section). **The blob**
  (`blobIndigo` at 55 %) stands in a layer as wide as the band past 1440, at the window's left, sized by the stage and **clipped at the
  section's foot**: the gallery's frame draws its own piece.
- **The heading is the frame's `Repertoire`** (`REP2_PAPERBACK.heading`, sectionVm **and** `fieldSeed`), not the count the other layouts
  print, fitted to its widest word against the room the sparkle leaves (`vm.titleWordEms`, the bio's and media's ×1.13 rule). The yellow
  sparkle (`O[9].box2`, +12°) hangs off it and goes with it. **The count moves beside it** (section call 5 (1)): `vm.repCounts[n]`, the
  cased `12 songs` for every match count (live, the chips and the search's), then `· ` and **`countNote`** (`vm.repNote`, seeded
  `requests welcome`, uncased, dropped with its dot when emptied), in the rest of the heading's row, set right and wrapping there,
  **never under the heading**. 1440 and 768 alone.
- **The chips** (`All` first and lit at rest, then the songs' tags; the frame's `Wedding · Festival · Club` are the seed's tags) are
  Figtree Bold 13 pills with no keyline, the lit one yellow. **The search** is 429.44 / 229.46 wide (full width under the chips at 390),
  white with a 2 px inset ink keyline, a drawn `⌕` in `#6B6B6B` and the hint as placeholder at .45; its focus ring is `.hv-search`'s, in ink.
- **The rows** are white, a 3 / 2 / 2 inset keyline, radius 24 / 20 / 16 and a 5 / 4.22 / 3.5 ink offset (`paperOffset`), min height
  90 / 97.08 / 64: a 2 px keyline number disc (Bricolage), the title (Bricolage, −0.01em, wrapping) over the artist (Figtree SemiBold at
  80 %), and at 1440 and 768 a yellow `+` disc, **a picture** (section call 5 (4)). Disc colours and turns by the row's number: row 1 pink
  with a white numeral (−6°), then blush, yellow, lilac (`#C9BDF2`, a literal), cyan, cycling.
- **The first song** (section call 5 (3)): the row of `s.songs[0]` (by identity, wherever a filter or page draws it) is yellow and
  turned +0.5°, and at 1440 and 768 carries **`mostLabel`** (`vm.repMost`, seeded `Most requested` at both widths, where the 768 frame
  says `★ Top`) in an ink pill, yellow Figtree Bold, a drawn `★`, −4°. **The pill takes at most half the room the disc and the `+`
  leave a row** (`pillMax`) and ellipsises past it, so the title keeps the other half. Emptied, no pill; the row stays yellow.
- **The seed is the layout's own** (section call 5 (2)): `SONGS_PAPERBACK2`, the frame's ten and two more (twelve, two pages), through
  `songSeed(themeName, design)`, read by `sectionVm`, `fieldSeed`, `EditPanel`'s seed switch and `limits.mjs`. A typed list is the artist's
  at every layout.
- **The pager** is the held window (`pageWindow(pages, pg, false, 4, true)`: `1 2 3 … 20`, never more than five labels), every pill a
  seventh of the row less its gaps (a shorter window stands from the left at the same size), 2 px inset ink keyline, Figtree Bold; the
  arrows ink with a drawn white arrow, the current page yellow. Published, every page's columns are drawn under `heldPages`.
- **Empty and no-match**: a white keyline card, *No songs yet.* / *No songs match that.*; the count reads `0 songs`.
- **Caps** (`limits.mjs repertoire --themes=6 --designs=1 --extra-lines=songs.title`, then `--check` 0 failing and `--seeds` 0 over):
  `heading` **18** (53 / 32 / 18), `songs.title` **19** (64 / 19 / 19: a third line at 768 in the first row), `songs.artist` **19**
  (59 / 19 / 20), `countNote` **91** (161 / 91), `mostLabel` **16** (41 / 16, the half-row; recorded as 17 here until session 13's `--check` failed it at 768 on sample 1,
  `box`: the pill's ellipsis; section 5's own tree, `34e0261`, fails it too), tags 18 × 4 (the shared rows).
- **Ledger**: `INLINE_OFF` `Paperback.1.repertoire.songs.length` (the existing row) and `*.*.repertoire.songs.tags` (derived); no
  `PHOTO_OFF` row (no photo slot).
- **Proof** (2026-12-15). `inline-probe --theme Paperback --layout 2 --cat repertoire --width 1440,768 --check`: PASS (23 slots hit a
  width: the heading, `countNote`, `mostLabel`, ten titles and ten artists; 4 paged, 33 off, 0 dead click; the 29 unhit are the numbers,
  the derived `12 songs` and its dot, the chips, the hint and the `+`). `focus-probe --prime`: 48 controls a width, 0 failing, each
  label boxing its own copy. `photo-probe` `--check`, `--blank`, `--drop`: PASS (no slot). `reach.mjs`: `countNote` and `mostLabel` reach
  layout 2 alone, 4 of 6 renders (390 draws neither), on all ten templates. Live at three widths: a chip filters and the count follows,
  the search, the pager held at the tallest page, Tab and Enter / Space on every control, each ringed in ink. Published at 1920: the
  band, the wedge (the media's lilac above it) and the blob's left edge run to the window's edges, no sideways scroll. The digest
  against `2c42f1a` moves theme 6's `repertoire` `arch=1` at the three widths alone, canvas and live.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 5, 2026-12-17)

Frames `208:23207` · `208:3739` · `208:6745` (903 / 860 / 654 tall). An own tree, `MidcenturyRepertoire2` (`EncoreSection.jsx`, before
layout 1's `v0` block), `MC2_REPERTOIRE` its frame numbers, dispatched **inside layout 2's seam** by Paperback's arm, now
`if (s.paperback || s.midcentury)`: both trees take the one `g`, so the search, the chips, the pager, their keyboard and rings and the
hidden status line are the seam's, and ten a page in two columns down each column holds at every width.

- **The stage**: `'repertoire'` is in `MC2_STAGES` (`vm.pad` `0px`), the root the stage (`content-box`, padded by `s.surplus`), `u(v)` in
  `cqw`, insets 96 / 75.51 / 58 (foot 95.08 / 74.26 / 58) and 49 / 25.5 / 24 a side, an 18 / 15.2 / 12.6 gap between its four blocks.
  Cream (`SCHEMES_OF.Midcentury[1].repertoire`, Scheme 2), every ink navy, straight seams; the narrow root clips sideways.
- **The heading is the frame's `Repertoire`** (`REPERTOIRE2_MIDCENTURY.heading`, `sectionVm` **and** `fieldSeed`), League Spartan 48 /
  40 / 34 in a 46 / 39 / 32 box, fitted to its widest word (`vm.titleWordEms`) and wrapping. **No count is printed anywhere** (user
  call, 2026-12-17): `sectionVm` gives this design no `repCountTitles`, so the published heading holds still under a chip or a search
  and the status line says the count. `countNote`, `mostLabel` and `eyebrow` are not read.
- **Chips**: squares, Space Mono 13 / 11 / 10, 28 / 24.2 / 21.94 tall; **`All` first and lit at rest** (user call; the frame draws
  three with `Wedding` lit), the lit one rust with white type, the rest a 1 px navy outline. Each is a tab stop (`chipKeys`), ringed navy
  through `--hvRing` on the root.
- **The search**: a 1 px navy foot rule, 429.44 / 229.46 wide beside the chips and full width under them at 390, a drawn lens (the
  served Space Mono has no `⌕`), the hint the placeholder **at the global .45** (user call; the frame states 80 %) and the canvas span
  the same; `.hv-search` rings it in the box's navy.
- **The table**: a grid in a −40 / −33.73 / −28 margin with cells padded by the same, so its rules run 9 px inside the band at 1440
  and past the edges narrow. Each cell a 1 px top rule, the left cells the centre rule, the table the foot rule; rows a minimum of
  103.77 / 109.24 / 74.37; **a short column is closed with empty ruled cells**. A cell is the number (Space Mono 12 / 10 / 10 at 70 %),
  the title (League Spartan 20 / 17 / 14, upper-cased) over the artist (Space Mono 13 / 11 / 10 at 75 %). **A long title wraps to a
  second line** (user call: the 390 frame cuts `DON'T STOP ME NOW` with an ellipsis; the 768 frame's cuts are the import's text boxes).
- **The pager** is the held window in seven equal slots (`calc((100% - 6 gaps) / 7)`, a shorter window standing from the left), 46 /
  39.22 / 32.19 tall: navy arrows with a cream `McArrow`, the current page rust, the rest outlined; `pagerKeyboard`, the block's
  height held across pages (`heldPages`). It draws only past ten songs.
- **Empty**: a ruled row, *No songs yet.* or *No songs match that.*
- **Caps** (`limits.mjs repertoire --themes=9 --designs=1 --extra-lines=heading,songs.title`, then `--check` 0 failing, `--seeds` 0
  over): `heading` **31** (two lines at 390; 18 on one), `songs.title` **23** (two lines at 390; 14 on one), `songs.artist` **20**
  (one line at 390); tags held by the shared rows. Indexes 0, 2 and 3 of the three rows are what they were.
- **Seeds and ledger**: `songSeed('Midcentury', 1)` is `SONGS_PAPERBACK2` (the frame's ten in order, its three tags, the `seed` tag
  kept); `INLINE_OFF` `Midcentury.1.repertoire.songs.length`.
- **Proofs** (2026-12-17): the two-server digest moves theme 9's `repertoire` `arch=1` alone; `inline-probe` 21 slots a width,
  `focus-probe` 46 controls, `photo-probe` 0 slots, all PASS; the published tab walked at 1440, 768, 390 and 1920 by pointer and keyboard.

## Headliner · layout 2 (plans/headliner/layout-2.md, section 5, 2026-12-19)

Frames `208:11798` · `208:19177` · `208:24131` (904 / 860 / 654 tall). An own tree, `HeadlinerRepertoire2` (`EncoreSection.jsx`, after
Midcentury's), `HL2_REPERTOIRE` its frame numbers, dispatched **inside layout 2's seam** by the same arm, now
`if (s.paperback || s.midcentury || s.headliner)`, on the same `g`: what Midcentury's section above says of the seam, the held pager, the
closed short column and the empty row holds here. What differs:

- **The stage** is `vm.pad`'s: `'repertoire'` is in `HL2_STAGES`, so the tree does **not** pad `s.surplus` itself, as Midcentury's does. Insets
  96 / 75.51 / 58 (foot 96 / 75.02 / 58) and 49 / 25.5 / 24 a side, an 18 / 15.2 / 12.6 gap. Ink (`SCHEMES_OF.Headliner[1].repertoire`, Scheme 7);
  its type is sand, `s.onScheme[1].bg`, since the seat's own `tx` is cream.
- **The seeds come through `copy2`** (`COPY2.repertoire`), with Paperback's and Midcentury's: the heading in `sectionVm` and `fieldSeed`, and
  `songSeed` gives the twelve of `SONGS_PAPERBACK2` to any template with a row. **A table with a `countNote` is what prints the count**
  (`vm.repCounts`, `repNote`, `repMost`), Paperback's alone. **No count is printed here** (user call): no `repCountTitles`, the heading holds still, the status line says it.
- **Chips**: `All` first and lit at rest (user call; the frame draws three with `Wedding` lit). The lit one is the frames' **`#474747` square
  with orange type** (`HL2_CHIP`, no scheme holds it; 2.94:1), without a border, its neighbours' 1 px made up in the padding; the others 1 px sand pills. Anton 13
  at every width: the narrow frames set one row at 11 / 12 / 13 and 10 / 13 / 13, the import's shrink.
- **The search** is a cream box (`s.onScheme[2].bg`) in a 2 px `HL2_INK` rule, painted as a black box with the cream laid inside, so no light hairline
  shows at the 0.82 canvas. The lens is `HeadlinerGlyph name="search"` in `#5A5348`. **The hint is at the global .45** (user call; 3.26:1; the frame's `#5A5348` at 80 % is
  about .52, 4.21:1). **Its ring is sand**, `FOCUS_RING.Headliner.repertoire[1]`: the box's own black does not show on the ink.
- **The table**: 2 px sand rules in px, the bleed 40 / 33.73 / 28, rows a minimum of 103.2 / 108.65 / 72.95. Number Anton 12 / 10 / 10 at 70 %, title Anton
  20 / 17 / 14, artist Inter Tight 13 / 11 / 10 at 75 %. **A long title wraps to a second line** (user call). Anton is narrow, so every seeded title stands on one line at 390 (the longest 103
  in 118); the frames' `SUPERSTITI…`, `MR. BRIGHTSI…` and the 768 hint's `artist…` are the import's text boxes.
- **The height is the content's**: 904, 860 and 654 are each the frame's own sum, so the rows' minimums give them and nothing imposes one.
- **The pager**: seven equal slots, sand arrows with black signs, the current page black on orange, the rest a 2 px sand outline. The arrow is the long
  `HeadlinerPageArrow` (38 px) at 1440 and the short `HeadlinerGlyph name="arrow"` narrow, each as its frame draws it.
- **Caps** (`limits.mjs repertoire --themes=7 --designs=1 --extra-lines=heading,songs.title`; `--check` 0 failing, `--seeds` 0 over), 390 binding each: `heading` **42**
  (two lines; 23 on one), `songs.title` **33** (two lines; 19 on one), `songs.artist` **26** (one line). The seeds' longest, 17 and 18, also fit layouts 1, 3 and 4
  (17 / 23 / 26 and 29 / – / 42), which a first edit carries the list to.
- **Ledger**: `INLINE_OFF` `Headliner.1.repertoire.songs.length`. `countNote`, `mostLabel` and `eyebrow` are not read.
- **Proofs** (2026-12-19): `inline-probe` 21 slots a width, `focus-probe` 46 controls, `photo-probe` 0 slots, all PASS; nine tab stops on the published tab at
  1440, 768 and 390, each ringed sand (read the search's ring off the `.hv-search` wrapper, not the focused input).

## Backline · layout 2 (plans/backline/layout-2.md, section 5, 2026-12-22)

Frames `208:51010` · `208:49915` · `208:58089` (954 / 860 / 654 tall). An own tree, `BacklineRepertoire2` (`EncoreSection.jsx`, after Headliner's),
`BL2_REPERTOIRE` its frame numbers, dispatched **inside layout 2's seam** by the same arm, now `if (s.paperback || s.midcentury || s.headliner ||
s.backline)`, on the same `g`. What Headliner's section above says of the seam, the held pager, the closed short column, the empty row and the
content's height holds here. What differs:

- **The stage** is `vm.pad`'s (`'repertoire'` in `BL2_STAGES`); the root bleeds back through the surplus, so the grain and the tear reach the window's
  edges. Insets 146 / 75.51 / 58 (foot 96 / 75.02 / 58) and 49 / 25.5 / 24 a side. Khaki (`SCHEMES_OF.Backline[1].repertoire`, Scheme 7), all in its ink.
- **The torn head** is `BacklineSeam` in `vm.seamAbove`: pale under the video (and when no neighbour is named), dark olive under the media (the published
  page with no playable video), none on khaki.
- **The typewriter face is the wide one at 768 and 390 too** (heading ink at y 97.26 at 768: wide 96.80, narrow 94.80; 76.05 at 390: 76.07, 74.07), so
  `display`'s gate names the repertoire.
- **The heading** is seeded `Repertoire.` (`COPY2.repertoire`, with the songs), lower-cased by CSS, fitted by `vm.titleWordEms`. The frames colour its full
  stop `#2F3016`, which the eye cannot tell from the ink's `#23240F`: one run. **Han, kana and Hangul wrap at full size** (`unbrokenRuns`; user call, the sweep, 2026-12-23), so a Japanese heading takes more lines and the band grows (at the cap 39: 2 / 3 / 4 lines).
- **Every rule is the frames' 1 px dashed `2,1`**, an svg stroke over a transparent border or padding that keeps its pixel. A dashed pill's `rx` is **half its height less half the
  stroke**: a huge one is clamped per axis and comes out an ellipse.
- **Chips**: `All` first and lit at rest (user call; the frame draws three with `Wedding` lit): solid ink, cream type, no border. 13 px at every width
  (one narrow 12 is the import's shrink).
- **The search** stands on a dashed underline with no box. **The hint is at the global .45** (user call; 2.41:1; the frame's 80 % is 5.64:1). Both rings are the ink.
- **The table** is wider than the text column by 40 / 33.74 / 28 a side: at 1440 its rules stop 9 px inside the page, narrow they run off it (the root
  clips them). Rows a minimum of 103.4 / 108.85 / 73.15. **A long title wraps to a second line** (user call); at 390 the seeded `don't stop me now`
  does, inside its row.
- **The pager**: each pill a seventh of the row less its gaps, standing from the left (user call: real pages, so the twelve sample songs give `← 1 2 →`; five labels
  fill the row). Arrows cream on ink, the current page ink on mustard (`s.glow`) in a solid ink rule, the rest dashed.
- **Caps** (`limits.mjs repertoire --themes=8 --designs=1 --extra-lines=heading,songs.title`; `--check` 0 failing, `--seeds` 0 over), 390 binding each: `heading`
  **39** (two lines), `songs.title` **30** (two lines), `songs.artist` **22** (one line), a song's `tags` **3** (the count was Pop's 4; three
  is Backline's at every other layout). The cap is per song: a clamped fourth tag makes no chip and the filter misses that song under it; four tags spread over songs all draw.
- **Ledger**: `INLINE_OFF` `Backline.1.repertoire.songs.length`. No count is printed; `countNote`, `mostLabel`, `eyebrow` and layout 1's setlist lines are not read.
- **Proofs** (2026-12-22): `inline-probe` 21 slots a width, `focus-probe` 46 controls, `photo-probe` 0 slots, all PASS; nine tab stops at each width, each ringed.

## Lattice · layout 2 (plans/lattice/layout-2.md, section 5, 2026-12-23)

Frames `208:4682` · `208:9756` · `208:13651` (904 / 860 / 654 tall). An own tree, `LatticeRepertoire2` (`EncoreSection.jsx`, after Backline's), `LT2_REPERTOIRE` its frame numbers, dispatched
**inside layout 2's seam** by the same arm, now `… || s.backline || s.lattice)`, on the same `g`. What Headliner's section above says of the seam, the held pager, the closed short column, the empty row and the
content's height holds here. What differs:

- **The ground** is Scheme 3 (`#262626`) at every width, all in its `#F2F2F2`; orange and near-black are read off `s.onScheme[5]` and `[2]`. `'repertoire'` joins `LT2_STAGES`. Insets 96 / 75.51 / 58 (foot 96 / 75.02 / 58) and 49 / 25.5 / 24 a side.
- **The heading** is seeded `Repertoire` (`COPY2.repertoire`, with the songs), upper-cased by CSS, fitted by `vm.titleWordEms`; Han, kana and Hangul wrap at full size (`unbrokenRuns`).
- **Chips**: `All` first and lit at rest (user call; the frame draws three with `Wedding` lit). The lit one is solid orange, square, with no border and no mark; the others a 1 px outline at radius 3 with a small square before the word. 13 px at every
  width (the frame's 9 px `Wedding` is the import's fault). **A chip loses its square when picked, so the ones between it and the last pick move 13 to 15 px.**
- **The search** is a `#FAFAFA` box in a 2 px `#111111` edge, painted as a dark box with the pale laid inside. **The hint is at the global .45** (user call; 3.0:1; the frame's `#6B6B6B` at 80 % is 3.4:1). The box's own ink would not show as a ring on this
  ground, so `FOCUS_RING.Lattice.repertoire[1]` is `#F2F2F2`.
- **The table** is wider than the text column by 40 / 33.74 / 28 a side, on 2 px rules: at 1440 it stops 9 px inside the page, narrow it runs off it (the root clips it). Rows a minimum of 107.42 / 112.17 / 75.54. **A long title wraps to a second line** (user call); at
  390 the seeded `Don't Stop Me Now` does, inside its row, where the frame cuts it off.
- **The pager**: each cell a seventh of the row less its gaps, standing from the left, so the twelve sample songs give `← 1 2 →` and five labels fill the row. Arrows near-black on pale, the current page near-black on orange, the rest outlined.
- **Signs**: `latticeArt.jsx` gained `search` and `square`; the pager's arrows are its `arrow`, mirrored for back. The frame draws no cross.
- **Caps** (`limits.mjs repertoire --themes=5 --designs=1 --extra-lines=heading,songs.title`; `--check` 0 failing, `--seeds` 0 over), 390 binding each: `heading` **47** (two lines; one holds 25), `songs.title` **29** (two lines; one holds 15), `songs.artist` **25** (one line),
  a song's `tags` **3** (the count was 4; three is Lattice's at every other layout). A tag stays 18 characters, as everywhere. `songs.length` is not drawn, so it has no number.
- **Ledger**: `INLINE_OFF` `Lattice.1.repertoire.songs.length`. No count and no section number are printed; `countNote`, `mostLabel` and `eyebrow` are not read.
- **Proofs**: `inline-probe` 21 slots a width, `focus-probe` 46 controls, `photo-probe` 0 slots, all PASS; every chip, the search and every pager cell is a ringed tab stop.

## Inline editing — a repeated set line (JP-173, 2026-11-26)

Layout 3's `mood · length` line was dead on the canvas when a set past the third card repeated a drawn set's line. The fix is the events map's, shared through `LINE_PAIRS` and `pairLine` ([map.md](./map.md), *a pair line repeated past the pager*).

## The published pager on every template (JP-172, 2026-11-26)

Layout 1's other eight designs hold the tallest page as Backline does, through `heldPages` ([map.md](./map.md), *The published pager on every template*). `Repertoire`'s seam builds `sheets` once, above the template branches: Lattice's, Paperback's and Headliner's blocks take it in `g`, and the shared Lime tree and Retro's block read it directly. Each draws one page through one function (`sheet` / `songGrid`), so a sheet's own row count, border and column gap travel with it. `sheets` is the **filtered** list's, so a chip or a search resizes the held stack and returns to page 1. The canvas and a one-page list are the same markup as before.

Walked with 25 and 60 songs, long copy on the last song, and long copy on songs 13 to 24 of 25 (`&noclamp=1`), at three widths: the pager's top is the same on every page, and the root's height too, bar the 768 pager wrap, since fixed (below). Before, a short last page drew the pager 125 to 1100 px higher (the most on the 390 own-tree lists), and a taller later page moved it further (Lattice's 390: 2090). Chips and search checked live.

**Canvas / live difference**: a published list whose later page is taller than its first opens taller than the canvas (390, 25 or 60 songs: 15 to 19 px on the older five, 44 on Lattice).

**The sideways faults seen on that walk, fixed the same day** (layout 1 only; the map and the repertoire's other layouts take `pageWindow` and `Pager` as before). Both came from a row that did not draw the same on every page: Paperback's next arrow was clipped on page 3 of 5 at 390 (`1 … 3 … 5`, 344 px in 294), Lime, Grunge and Pop wrapped at 768 on pages 4 to 7 of 10 (+62 px, the next arrow 269 sideways), and the arrows shifted 9 px at 390 on the older five, 31 px at 768 on all five at ten pages, and under 1 px on Paperback.

- **Rows of four or five numbers hold page 1's label count** (`pageWindow`'s `hold`, passed by this seam alone). With a gap on both sides it drops the page before the current one: ten pages at 768 read `1 … 4 5 … 10` where they read `1 … 3 4 5 … 10`. That ends the wrap and the 31 px shifts.
- **Rows of three numbers (390) keep their labels.** 1, the current page, the last and two gaps are five labels to page 1's four, so the geometry holds the arrows. **Retro and the shared Lime tree** pass `Pager` a `pin` (live, 390): page 1's button count. The two arrows keep the width an equal split gives them there, and the pages share the rest. **Paperback**'s live number pills at 390 may shrink: 44 wide while they fit, 34 with five of them. The arrows stay 44.
- **Paperback wider than 390**: a pill sizes to its glyph, so each live pill takes its width from the label page 1 draws in the same seat (an unseen copy) and draws its own label over it.

**The canvas is unchanged** (every `#root` `innerHTML` identical: repertoire layouts 1 to 4 and map layouts 1 to 4, nine templates, three widths), and the published page 1 draws the canvas's pager (135 pagers compared, largest box difference 0.02 px). The only live first paints whose markup moved are this layout's, on the first five templates at 390 and Paperback at every width.

**Proof**: real clicks in `preview.html?cat=repertoire&arch=0&live=1`, 13, 19, 25, 31, 37, 43, 49, 55 and 60 songs (the panel's cap) at three widths, all nine templates, by next to the end, prev back and every number: both arrows' x, y, width and height are the same on every page, no button leaves the card, and the row and root heights hold. 25 and 60 also at 360 and 414 (`&fw=`): arrows still. Two pages at 390 (7 and 12 songs, the first five templates) too, page 1 matching the canvas exactly.

**The other callers** take the same markup as before. At their longest lists, repertoire layout 2 does not move and neither does map layout 1 (27 renders: 18 by the arrows; Paperback's, Headliner's and Backline's 9, which draw numbers alone, by the numbers). Map layout 2's pager does move, vertically: [map.md](./map.md), *Seen: layout 2's pager rides a short page*.

## Focus ring (2026-12-07)

The search is a bare `<input>` (no border, `outline: 'none'`) inside a drawn box, so **the box takes the ring**:
`className="hv-search"` on each of the eight wrappers, and `index.css`'s `:has(input:focus-visible)` rule. A new search
box needs the class. The colour is the box's ink, or `--boxRing` (`FOCUS_RING`, `data.js`: Pop's layout 1 alone, in white).

## Keyboard (repertoire keyboard ticket, 2026-12-07)

**Every template, layouts 1 and 2, live only.** The canvas keeps no tab stop and no ARIA, and its markup is unchanged. It came in two passes the same day: the first five templates' layout 1, then (the ticket's own report, on Lattice) the four own-tree templates' layout 1 and every template's layout 2.

- **Chips** are spans made buttons by `pressable` (the header menu's helper), with `aria-pressed`, in a group named *Filter songs by category*. Tab walks them; Enter and Space select. They are keyed by index and never remount, so focus stays on the one pressed.
- **The pager** is `pagerKeyboard`'s work, which `Pager` and the own-tree repertoires' local pagers share (Lattice's, Paperback's, Headliner's, Backline's and, since 2026-12-13, Midcentury's), so **repertoire layout 2's pager and every events-map pager drawn by `Pager` have it too**: *Previous page*, *Next page*, *Page N* with `aria-current`, `…` inert, in a named group (`frame.label`; the repertoire says *Song pages*). An arrow at its end keeps its tab stop and says `aria-disabled`, so focus never drops; the map's arrows-only rows have no labels to tell an end by and say nothing. **Buttons are keyed by page (`n3`) and gaps by the page before them, never by seat**: a shifting window otherwise moves focus to another page, or onto a gap.
- **The search box** is named. Its focus ring is the section above's (`.hv-search`), on all nine templates.
- **One hidden `role="status"` line** (`SR_ONLY`), mounted from the first paint: *5 songs in Pubs*, *…, page 2 of 2*, or the visible empty message. The category is in it so two chips with equal counts still change the text. Not debounced.
- **The ring's ink is `--hvRing`**, set on the group, because an active chip's own ink is the ground's. Default: `s.tx` (Pop `s.ac`), a Retro-arm pager its `colour`. The own trees take their ground's ink (Backline's the cream), layout 2 its sheet's, passed to its pager as `ring`; `frame.ring` overrides on map layout 1 and layout 3 where the default fell under 3:1. A new `Pager` caller on another ground checks its ring. It is not `--ring`, which is shadcn's.

**Not done** (each its own ticket): Lattice's, Paperback's, Headliner's and Backline's own map-layout-1 pagers (spans still); layout 3's set arrows and reveal; layout 4's A–Z rail; the pricing and map chips. **No screen reader was run.**

Proof: digests of repertoire and map, the first five templates, four layouts, three widths, canvas identical and live differing by the status line alone; a Tab / Shift+Tab / Enter / Space walk in Preview (390, 768, desktop), a 391 × 915 window and the published tab.

**Proof of the second pass**: canvas HTML, live geometry and live pixels identical before and after (repertoire layouts 1 and 2 with 12 and 37 songs, map layouts 1 and 2, nine templates, three widths), and a walk with real keys over nine templates × layouts 1 and 2 × three widths in the harness: Tab and Shift+Tab order, Enter and Space, one pressed chip, focus kept, the drawn songs per category across pages, search, and the pager over 120 songs to both ends.

## The A–Z rail sticks under the pinned bar (sticky-nav ticket, 2026-12-09; `notes/nav.md`, *Offsets*)

Layout 4's A–Z rail (both bodies; sticky at desktop only, so at 768 and 390 it is not) sticks at **`s.stickTop`** (`vm.stickTop`), not at
its old top. On the published tab and in Preview that is `var(--pin-top, 0px)`: the pinned bar's measured height plus 12px, divided
by the page's zoom, set by `PinnedNav` on the page's wrapper; on the canvas, the thumbnails and the harness it is `0`, as before.
The letter jump scrolls the song's heading to the scroll port's `scroll-padding-top` (the bar's foot), so the jumped-to heading is
not under the bar. Measured (production build, headless shell): the rail stands 12px under the bar (95.75 against 95.77) and the
heading lands at the bar's foot (|d| ≤ 0.4) at Lime and Editorial 1440 and Lime in Preview. A page with no header has no `--pin-top`
and the rail sticks at 0. Cause for a custom property rather than a vm key: `notes/nav.md`, *Offsets*.

## Paperback · layout 3 (plans/paperback/layout-3.md, section 5, 2026-12-29)

Frames `208:19782` · `208:5671` · `208:7309`. An own tree, `PaperbackRepertoire3` (`EncoreSection.jsx`), numbers in `PAPER3_REPERTOIRE`: up to three turned set cards at 1440, two at 768, one at 390, on indigo.

- **Four songs and a link.** Unlike the other templates' layout 3, *View full set* is a **toggle**: it opens that card in place and reads *Show less* (`setMore`, `setLess`; each reads its seed again when emptied). A set of four songs or fewer has no link. The link carries `aria-expanded` and keeps the focus.
- **The discs step one set**, not a page, and are drawn only where sets are out of view, so at 1440 only past three. An end disc stays a dimmed tab stop (`aria-disabled`), or the keyboard would lose its place. A hidden `role="status"` line names the sets shown.
- **A card's colour, mark, shadow and turn belong to the set** (its place in the list, cycled by three); its height and drop belong to the seat.
- **The seeds are this layout's own**: `SONGS_PAPERBACK3` (five songs a set) through `songSeed`, and `REP_SETS_PAPERBACK3` through `repSetsOf(c, themeName, design)`. A new caller of `repSetsOf` passes all three, or it reads the shared moods.
- **The head rises over the section above** (`vm.seamRise`, a negative margin on the root, which then paints no ground) under the layout-3 media, or the bio at 1440, so the wave shows in the slant. Under anything else it is `PaperbackWedge` in `vm.seamAbove`. Never give the root a ground back there: it would cover the wave.
- **The purple blob is half the next section's**: `PaperbackBlobFoot`, drawn below on `vm.blobAbove` at 768 and 390. **Directly over the footer it is not drawn** (`vm.blobOff`, off `below`; user call, 2026-12-31): the footer is the same indigo, so the cut showed. **Nor over any section of that indigo** (the layout-1 map, layout 2's pricing: `belowArch` names the layout; the sweep, the same day), for the same reason.
- **Caps** are in the plan. `setLess` is in `INLINE_OFF` (the canvas opens no set), and `INLINE_HEAD`'s shared layout-3 row covers the songs a card does not draw.
