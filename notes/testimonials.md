# The testimonials — working notes

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **The testimonials carousel pages, in the published tab only, and the reviews are the
  artist's.** It was the last §10.2 section that was a picture on *both* sides: its two arrows
  carried a pointer cursor and no handler, and layout 1 drew `QUOTES[0]` and nothing else, so
  the other two seeded reviews were unreachable. Three flat keys reached that one review —
  `quote`, `who`, `role` — the card's own date line was editable by nothing at all, and no
  field could add a fourth review; `c.quotes` is now a `QuotesField` repeater of
  `{ quote, who, role, when }`, the pricing packages' flattened-key-set case rather than a
  textarea's. `cur` starts at **0**, the enquiry form's chip and pricing's `active`, not the
  `-1` the player's `cur`, the gallery's `pick` and the map's `sel` start at: the frame draws a
  filled card, so the picture *is* a choice. It is clamped against the list — the artist can
  delete the review the visitor is on, and Publish re-renders a tab that is already open — and
  the arrows **wrap at both ends**, the player's rule, so the published page never opens on a
  dead arrow. They are **not rendered at one review**, the pager's and the chip row's rule,
  which is derived from the list and so holds on the canvas too; the desktop row then centres
  the card, because `space-between` with one child would stand it against the gutter. The seed
  carries five — three until layout 3's QA added the bento wall's two named reviews, appended so
  the first card on show is unchanged. Every value on the card is emptiable
  now, so each is rendered or not rather than printed blank — a `col` gap is spent on an empty
  span the same as on a full one — and the attribution is **composed in `sectionVm` as
  `vm.quotes[].byline`**, the calendar's one-composed-line-per-cell rule, or an emptied role
  would print a bare separator. The two pills are still `who` and `role`, the frame's own
  reading of the card, so they repeat the attribution by design; they key **positionally**, both
  strings being the artist's. An emptied list keeps the card, the two backs, the tear and the
  grain and prints pricing's one message inside it: the section is a composition, and a hole
  where the card stands is not one of its states. `vm.quote1` is gone, so the three-up layout's
  `i === 0 ? s.quote1 : q.q` seam goes with it — **every** row is cased now, which is the
  intended diff on a casing theme. There is **no autoplay and no swipe**: both want an effect
  or touch state, and there is none in the file. **The two arrows, their wrapping and the two
  pills are layout 1's**: layout 2 is an editorial feature — a centred display head over one
  wide orange card — and it pages through a **rail of initial tiles** down the card's left,
  one per review, sharing the seam whole rather than growing one: the same `cur`, the same
  clamp, the same pinned 0 on the canvas and the same not-drawn-at-one, which there means the
  card simply takes the whole width. The picked tile is also the **wide** one in the 390 row;
  under Lime and Grunge it widens in the desktop and 768 column as well, where the idle tiles hug their
  padding inside a column pinned at the frame's widest tile, while Retro's column gives every
  tile one fixed width. Under Editorial and Pop no tile is wide: every one fills both axes in
  its frame, so the 390 row divides into equal parts (`flex: 1 1 0`, `minWidth: 'min-content'` so
  it can still wrap) and the column is one width, and the pick is its Scheme 3 fill and a paper
  dash alone under Editorial, and its Scheme 3 pink and 3px violet ring under Pop, whose picked
  tile is not the card (the card is Scheme 2's lime `box/1`). The tile's mark is **`vm.quotes[].mark`**, composed in
  `sectionVm` beside `byline` — the reviewer's initials, or the row's number when the name is
  empty, punctuation spaced out first so "Sarah &amp; Tom" marks the tile `ST` and not `S&`.
  The frame's `★★★★★` is a section field, `stars`, seeded with the frame's copy and printed in
  the card's corner, so `when` has no seat in layout 2; its heading falls back to the frame's
  own two-line "Honest feedback / from people who booked" (`TESTI_HEADING_2`, resolved in
  `sectionVm` and `EditPanel` alike) where the other layouts keep the shared default — under Grunge,
  Editorial and Pop set `pre-wrap`, so the typed break holds, and a long second line wraps at the
  ramp size rather than shrinking to fit (Editorial's three lines at desktop and Pop's at 768,
  where each frame sets two).
  It also draws the section's **head**, which no earlier layout did: `heading` had
  reached the flat tail alone, and `FIELDS.testimonials` gained `sub` and `cta` — a line of
  prose and the centred Book Now pill on `vm.bookTo`, which needs no self-exclusion because
  `testimonials` is not in `CTA_TARGETS.book` (the footer's rule); `sub` since reaches layout
  3 as well, `cta` still layout 2 alone. Layout 2 draws neither the
  grain nor the torn edge: its frame carries no texture at all and stands on the beige page,
  so the root's `cream` flag stays layout 1's, and **layout 3 draws neither either** for the
  same reason. **Layout 3 is a bento wall and the one design here that pages nothing**: it is
  the stat card and then *one card per review*, three to a row and one at 390, so `cur`
  reaches no control at all — the arrows and the rail exist because their layouts draw a
  single card, and a design that shows the whole list owes no pager. Its cards are one
  template whose disc, name and role are each rendered or not, so a review with neither `who`
  nor `role` collapses to the frame's own quote-only cell and nothing the artist typed is
  discarded; two seats are stated (275 leading the first row, 276 trailing the second when it
  is full) and every other cell is `minmax(0, 1fr)`, with rows past the second three equal
  fills. Its stat card is where the frame's claims are re-seated as fields (JP-065, user call,
  2026-09-28, reversing the fit's review count): the big numeral is **`rating`**
  (`vm.testiRating`, seeded `TESTI_RATING` '4.9', uncased, `in: [2]`) beside a literal `/5`, 4
  apart as the frame sets them, and an emptied rating gives the seat back to
  **`s.quotes.length`** with a pluralised unit, 8 apart. `stars` (layout 2's field, now
  `in: [1, 2]`) is printed 12 right of the disc stack, in the frame's `avs` row, while it is
  filled, whatever the rating; each drops alone. The stars take the numeral's ink and `/5` the
  card's, on every frame. The sentence under it is `sub`, the line above the disc stack is
  `s.brand`, and the stack is one `vm.quotes[].mark` per **named** review, so it never invents a
  face for a card the wall itself shows unattributed; the frame's photographs are a named diff,
  and the `®` stays out, a claim no field states. `when` and `cta` have no seat there, which is
  the only content this section's first three layouts do not between them read. **Layout 4 is a wall that pages**: a display head with a pair of arrow discs at
  its right over *one row* of cards — four at 1440, three at 768, one and a peek at 390 — so it
  is the third design to share `cur` whole rather than grow a seam, reading it as the review
  **leading the row** where layouts 1 and 2 read it as the single card on show. The row is one
  card per review as everywhere else; the arrows are derived from the list and **not drawn at
  one page**, which the seeded five never are. The hue is the **seat's** and not the review's, the media player's fan
  rule, and its cost is that the fourth seat (Retro's rust card, Lime's page-ink card,
  Grunge's red one, Editorial's bare paper one, Pop's bare teal one) is
  unreachable at 768 and 390 at any
  count, and needing four reviews at 1440. It is the section's second full-bleed sheet and its
  first mustard one — `s.pillBg` with a `pillFg` head, the enquiry form's layout-2 pair on the
  identical ground; under Lime the sheet is Scheme 4's pale `s.tx` with `s.bg` ink and the head
  `s.dispLg` at every width, and under Grunge there is no sheet at all — Scheme 4 is the page,
  so the widened block paints the page's own black under a red head, and its red fourth cell is
  drawn **without** the outline its neighbours carry, as the frame draws it (a white-15% ring
  on red would be a pink hairline; reversible in one line); and under Editorial the sheet is
  real but the seat's — Scheme 4's terracotta, painted by the root — so the block takes
  Grunge's no-sheet route for the opposite reason, with the head and the discs paper, the
  register written fresh (`box/1` in paper 56%, an ink cell off `s.onScheme[1]` in a terracotta
  ring, `box/1` again, and a bare paper fourth cell, as the frame draws it), every cell square,
  and the head fitted to its widest word at every width — and under Pop the same no-sheet route
  stands on Scheme 4's blue, painted by the root, with the head and the discs teal, a 10px teal
  rule at the sheet's foot at 1440 and 768, the head fitted as Editorial's, the desktop cell 430
  under its two-line head, and the register **four seats, one each** (`SEATS = [0, 1, 2, 3]`):
  Scheme 4's `box/1` lettered yellow, a black cell off `s.onScheme[1]` lettered pink, a pink one
  off `s.onScheme[3]` lettered violet, and a bare teal fourth cell lettered blue, as the frame
  draws it — so the root's `cream` flag stays layout 1's for the fifth time. `when`,
  `sub` and `cta` reach none of it, which leaves `when` a layout-1 column and `cta`
  layout 2 alone.
- **The eyebrow is gone** (user call, 2026-11-12). The small line over the heading, layout 2's
  `✎ What clients say` and layout 3's `● Testimonials`, was `FIELDS.testimonials.kicker`
  (`in: [1, 2]`; JP-071, JP-095 (a)). It is deleted, with `vm.testiKicker`, `testiKickerSeed` and
  its seeds, its two `INLINE_PART` rows and its `reach.mjs` probe, as the bio's decorative labels
  were. The heads are the heading and, at layouts 1 and 2, the sub. A stored `kicker` on an old
  page is never read.
- **Character caps** (`plans/char-limits.md`, session 9, 2026-10-13). Every text key and the four
  `quotes` columns carry a `chars` / `cols` cap per template and design; the readout is
  `plans/char-limits/session-9-probe.md`. The calls that shape them:
  - **The heading is a display head, not a block.** It is `type: 'area'` only so layout 2's typed
    break holds, so it takes the measured cap with its frame's lines, and the probe's `probesOf`
    gives no `heading` the block exemption (the form's, session 10, inherits that). Layout 2 holds
    the seed's 38 (*Honest feedback / from people who booked*) under Retro, Grunge and Editorial:
    the typed break packs the frame's two lines, and prose with no break reads 21–31 at 390.
    Editorial's layout-4 head is fitted to its widest word, so strict prose shrinks it at once (6);
    floorless it reads 21, so 22, the seed, either way.
  - **A review is read in every row at once.** Layouts 1 and 2 show `cur` (row 0 on the canvas),
    but the walls give each row a cell of its own width: layout 3's trailing 1440 cell (row 4) is
    177–187 wide where rows 0–3 stand in 367–379, and at 768 rows 0–3 are the 138–153 cells.
    Layout 2's rail prints `mark`, two initials at most (`initialsOf`), so it is never a seat.
  - **The quote is a block: 190** (3 × the seeded 66, *The room did not sit down once…*). The walls
    and layout 2 read open at 400; at 190 every cell grows with its copy (screenshotted). Layout 1's
    desktop card is a 420 floor (`minHeight`) with its pills on it, and once the copy uses the
    floor up the quote's line box meets the pill row under Lime (65), Editorial (57) and Grunge
    (68). Lime and Editorial therefore hold the seed's 66, whose own render under Editorial already
    sets the pills flush. Retro's and Pop's cards keep a gap and grow, open. `wordEms` (Editorial,
    Pop) never shrank: the seed's widest word, *"Professional*, outruns the samples' words.
  - **Retro's layout-1 byline wraps by design** (`whiteSpace: 'normal'`; the seeded row 1 takes two
    lines at 390), so `who` and `role` there are read by the pills under it (`nowrap`): 28 each.
    The probe's allowance is standing, `EXTRA_AT` in `scripts/limits.mjs` (Retro's design 0
    alone), so `--check` passes 28 there; the joint check exempts the same composed span.
  - **The role's floor is 26** (*Venue manager, Albert Hall*), which already takes a second line
    in layout 3's 768 cells and in Editorial's and Pop's layout-1 pill; prose reads 17–25 there.
    The name's floor, 13 (*Dan Whitfield*), binds Editorial's layout 3 at 768.
  - **The layout-1 pills are metadata, not sized**: they print the artist's content (a name, a
    role), the frame's own reading of the card. Sized, the name would be 26 where Lime reads 39 and
    Retro and Grunge 28. The user's to overrule.
  - **The rating takes prose** (one numeral beside a literal `/5`, no split): 5–9, Editorial's
    numeral row wrapping first at 1440. `stars` is metadata (32–44), `cta` sized (16).
  - **`QuotesField`'s role · date pair is top-aligned**, sessions 5's and 8's fix: the date has no
    cap at layouts 2–4, and the bare box stretched beside the role's counter.
  - **The heading's typed break counts one character** in Chrome's `maxLength` as in `capExcess`:
    *Honest feedback⏎from everyone who ever book* stopped at 43 with the counter at `43 / 43`.

## Inline editing (plans/inline-edit-all.md, Retro layout 2, 2026-10-21)

The initial tiles in the rail print `mark`, two initials of a `who`, not a field, so they are no slots; the reviews after the
first are *paged* (the canvas draws one), and `quotes.when` has no seat at layout 2, so it is ledgered
(`Retro.1.testimonials.quotes.when`).

## Inline editing (plans/inline-edit-all.md, Lime layout 2, 2026-10-21)

`quotes.when` is drawn only by the `s.v0` branch, so layout 2 has no seat for it at any template: `Lime.1.testimonials.quotes.when`.

## Inline editing (plans/inline-edit-all.md, Grunge layout 2, 2026-10-22)

`quotes.when` is drawn only by the `s.v0` branch (no `Reviewed` in Grunge's layout-2 HTML): `Grunge.1.testimonials.quotes.when`.

## Inline editing (plans/inline-edit-all.md, Retro layout 3, 2026-10-22)

Layout 3's wall repeats no copy (five distinct reviewers), so no claim or rank was needed and every `quote` / `who` / `role` hits; `quotes.when` is ledgered (`Retro.2.testimonials.quotes.when`: the wall has no seat for it).

## Inline editing (plans/inline-edit-all.md, Lime layout 3, 2026-10-22)

As Retro's layout 3: the wall repeats no copy and `quotes.when` is ledgered (`Lime.2.testimonials.quotes.when`).

## Inline editing (plans/inline-edit-all.md, Pop layout 3, 2026-10-22)

As Retro's layout 3: the wall repeats no copy and `quotes.when` is ledgered (`Pop.2.testimonials.quotes.when`). (Pop's kicker-`●` finding, plans/pop/inline-layout-3.md, went with the kicker.)

## Inline editing (plans/inline-edit-all.md, Retro layout 4, 2026-10-22)

Layout 4 pages from its arrow discs, so the canvas draws the first four reviews at 1440 and the first three at 768 (the rest *paged*). `quotes.when` is ledgered (`Retro.3.testimonials.quotes.when`: no *Reviewed …* anywhere in the section).

## Inline editing (plans/inline-edit-all.md, Lime layout 4, 2026-10-22)

Layout 4 pages from its arrow discs, so the canvas draws the first four reviews at 1440 and three at 768 (the rest *paged*). `quotes.when` is ledgered (`Lime.3.testimonials.quotes.when`: no *Reviewed …* in the section).

## Inline editing (plans/inline-edit-all.md, Grunge layout 4, 2026-10-22)

Layout 4 pages from its arrow discs, so the canvas draws the first four reviews at 1440 and three at 768 (the rest *paged*). `quotes.when` is ledgered (`Grunge.3.testimonials.quotes.when`: no *Reviewed …* in the section).

## Inline editing (plans/inline-edit-all.md, Editorial layout 4, 2026-10-22)

Layout 4 pages from its arrow discs, so the canvas draws the first four reviews at 1440 and three at 768 (the rest *paged*). `quotes.when` is ledgered (`Editorial.3.testimonials.quotes.when`: no *Reviewed …* in the section).

## Inline editing (plans/inline-edit-all.md, Pop layout 4, 2026-10-22)

Layout 4 pages from its arrow discs, so the canvas draws the first four reviews at 1440 and three at 768 (the rest *paged*). `quotes.when` is ledgered (`Pop.3.testimonials.quotes.when`: no *Reviewed …* in the section).

## Inline editing — the attribution line (JP-157, plans/inline-qa-fixes.md, Session 3, 2026-10-26)

Retro's layout-1 card prints `vm.quotes[].byline` as **one node**, `HANNAH L. · PRIVATE HOST` (the `s.v0` branch's `labelStyle` span), above the two pills that print `who` and `role` bare. The pills opened their slots; the line opened nothing, on the name or the role. It is measured, not assumed, that **no other page prints the composed line**: over all five templates, layouts 1–4 (and Retro's 5 and 6, whose body is layout 1's) at 1440, 768 and 390, the only leaf holding a `·` is that span. Every other design splits the byline into a `who` span and a `role` span of its own, so those are bare slots already.

`INLINE_LINES`, scoped `Retro.0.` (not `*`): `quotes.who` and `quotes.role` are each `['{}', '{who} · {role}']`. The bare `{}` stays because a slot with a line is *spoken for* by it (`claimed`), and the pills would stop opening without their own form (the layout-6 kicker's precedent). A blank half drops the line, since `inlineSlots` drops a template with an empty cell, and the page drops the separator the same way (`[who, role].filter(Boolean).join(' · ')`).

**The blank half needed one more rule in `inlineFieldAt`.** With the role emptied the byline *is* `Hannah L.`, so the bare line is drawn twice (the byline span and the pill) and only one slot prints it. The lined branch demands as many nodes as slots, so both nodes went dead (the exact path used to open both, before the slot was claimed). A line that exactly one slot prints belongs to that slot however many nodes draw it (`same.length === 1`). Measured with each half emptied: both nodes open `who` (or `role`).

## Layout picker offers four rows (2026-11-11)

`CATS.testimonials.n` is 4, level with `NVAR.testimonials`: it had been 8, so the picker listed
layouts 5–8 that rendered exactly like 1–4. A draft that stored `arch` 4–7 still renders (the
design is `arch % 4`), and `LayoutPicker` and the sidebar's `layoutLabel` show it as the row it
renders when the number is not one the picker offers. Stored state is not rewritten.

## Lattice — layout 1 (plans/lattice/layout-1.md, section 10, 2026-11-19)

`LatticeTestimonials` (`EncoreSection.jsx`, dispatched in `Testimonials` on `s.v0 && s.limeTree && s.lattice` **after** the seam, ahead of Lime's block). Frames `1:1222` · `1:9851` · `1:10821` (all 730 tall).
`cur` is the one hook and stays `Testimonials`'s: `n`, `at`, `q`, `go`, `paging` and `step` are the seam's, and the block takes `q`, `paging` and `step` in `g`, so the published arrows are the one seam in a new
picture (they wrap at both ends and are not drawn at one review, as before). Every number is the frame's (desktop x .82 through `u`, 768 and 390 verbatim; raw sizes 43.2 / 35 / 29 quote, 12 and 11 mono, not the ramp).

- **The card** is one 1px, 20-radius box on the section's own ground (`s.bg`, opaque: no dot shows inside it), ruled in full ink, with a white 22% halo (`0 0 90`, a `boxShadow`, no spread: the Figure's DROP_SHADOW reads radius 90, spread 0, read off the node; Figma's radius is CSS's blur, and the column of the 390 raster above the card matches `0 0 90`, not 45, which the design-context export's `drop-shadow(0 0 45)` suggested). Padding 36 across and
  down at 1440, 27 / 31 at 768, 18 / 25 at 390; 24 between rows. At 1440 it is a fixed 720 centred; at 768 it fills the track between the arrows (24 off each); at 390 the column, with the arrows in a row under it.
- **The eyebrow row** is `[ 009 ]`, a 40-wide rule and `quotes.when`, 16 apart. **`when` is the seat of the words** (the seed is *Reviewed 6 days ago*, byte for byte; per review, uncased, dropped when emptied), so
  the number and the rule are the markup's around it and go with an emptied `when`. **The number is the page's** (JP-243, 2026-12-03, reversing the literal `009`): `vm.secNum`, counted like every numbered eyebrow (notes/templates.md), `data-markup`. The words are a repeater cell, so the section **counts whether or not the picked review prints a row**: one review's emptied `when` renumbers nothing. No new field.
- **The quote** is `Archivo Lattice` 500 at line 1, uppercase, +0.004em (the alias-corrected tracking every Lattice head uses, not the frame's raw -0.01em), fitted to its widest word through `100cqi` and
  `vm.quotes[].wordEms` (now also Lattice's, with the per-glyph 0.004em). Three lines at 1440 and 768 and four at 390, as the frames.
- **The caption** is a 1px rule across the card, then the byline (`who` and `role` as two mono 12 labels, 16 apart) and, right of it, the two chips (`who` filled teal, `role` ruled; 26 tall, radius 3, a 5px
  square marker, mono 11). **The chips repeat the byline by design** (the frame draws both, as the pills always repeated it). It wraps: past the card's width the chips drop under the byline and a chip wraps
  inside itself, so the seeded rows 2 to 5 (*Venue manager, Albert Hall*) never leave the card; at 390 it is a column from the first row.
- **The arrows** are 44 square 3px boxes round an Arial 13.333 `←` / `→`, centred on the card, at the content's edges at 1440 and 768 and a centred row of two (12 apart, 20 under the card) at 390. At one
  review they are not drawn but the two 44 tracks are held, so the card does not change width.
- **The dot field** is the root's own `background-image` (`vm.testiDots`, `latticeTestiDots` in `data.js`): the frames' 730-tall dot raster at 70%, as an SVG data URI from the bio's recipe (558 / 842 / 465
  dots), `repeat-y` from the middle, so a section taller than 730 keeps dots instead of ending them. It is not a node, so `limits.mjs` counts no picture. Wider than the frame it covers (`slice`: the tile scales up to the width; seen once at a forced 1500 root, no gap; the builder never draws a wider root, since the canvas is 1180 and the published page zooms and puts the surplus in the gutters).
- **Height.** The frames state only a card centred in a 730 band, so `vm.pad` is chosen (78.72 / 77 / 58 top and foot, the siblings') and the block's `minHeight` holds the band: the section is 598.6 / 730 /
  730 at the seed and stays there while the reviews page (a long one grows it past 730). Empty list: *No reviews yet.* inside the card.

**Calls for the user to confirm.**
1. **Closed (JP-243, 2026-12-03): the number follows the page** and is drawn only with a `when` (above).
2. **Closed (JP-249, 2026-12-03): the seeded quotes carry the frame's curly `“ ”`** (`QUOTES_LATTICE`, Backline's list, through `quotesSeed`; layout 1; the first and fifth rows, which carried marks). The line
   counts (3 / 3 / 4) and the section's heights did not move. An artist's own quote is printed as typed.
3. **The chips repeat the byline** (the frame's own reading); emptying a name or role drops its label and its chip, and the caption with both.
4. **The padding is chosen**, not read (above), and the card keeps its width at one review.
5. **`quotes.when` is capped at 21 at every width**, the 390 one-line limit and the longest seed (*Reviewed 3 weeks ago*): *Reviewed 11 months ago* (22) prints with `…` at 1440, where 62 fit, though the row wraps safely.
6. **`who` and `role` are capped at 35** (the 390 limit) and wrap; the frame's one-line caption holds for the seeded first row alone.

**Fields and caps** (`limits.mjs testimonials --themes=5 --designs=0`, then `--check`: 0 fail; `--seeds`: 0 over). Layout 1 reads `quotes` alone (`heading`, `sub`, `stars`, `rating` and `cta` are layouts 2-4's).
Explicit `Lattice` rows: `quotes.who` **35** and `quotes.role` **35** (77 / 63 / 35 each; both print twice and wrap), `quotes.when` **21** (62 / 47 / 21, the seed's own at 390), `quotes.quote` held to the shared
**190** (measured open at 400: the card grows); `heading` and `rating` carry Pop's numbers for layouts 2-4 (unmeasured). No `INLINE_OFF` row: the block prints every field the layout reads. The quote's +0.004em tracking is proved by line counts only (3 / 3 / 4 against the frames').

## Paperback — layout 1 (plans/paperback/layout-1.md, section 10, 2026-11-21)

`PaperbackTestimonials` (`EncoreSection.jsx`, dispatched in `Testimonials` on `s.limeTree && s.paperback`, after the seam and ahead of Lattice's block). Frames `1:3354` · `1:12016` · `1:13198` (all 730 tall).
`cur`, `at`, `q`, `go`, `paging` and `step` are the seam's; the block takes `{ q, paging, step }` in `g`, so the published arrows wrap at both ends and are not drawn at one review, as before. Layouts 2–4 are still Lime's tree in Paperback's tokens.

- **Stage**: `PAPER_TESTI` holds the frame numbers per width, `u(v)` in `cqw` of a `containerType: inline-size` stage, `vm.pad = '0px <surplus>'` (`testimonials` joins the Paperback pad condition in `EncoreBuilder.jsx`),
  the stage a 730-frame-px minimum with the card centred in it (a longer review grows the section past 730). The ground is Scheme 1's pale yellow (the section's own: no card margin).
- **The wave floor is the outer box's CSS background**, not a node (a data-URI svg drawn `fw` x 310 with `preserveAspectRatio='none'`, `left bottom / 100% auto`, filled `s.box2`): the 768 and 390 vectors are the 1440 one's x scaled, so at `100% auto` the floor is the frame's 310 tall at its own width at every width
  (an svg with no width / height and a 1440:310 viewBox keeps that ratio and shrank the floor to 165 / 84 tall at 768 / 390: found at review). The outer box reaches over the root's `s.surplus` padding and the stage inside is that far in, so on a published window past 1440 the floor runs to the page's edges (the hero's waves do the same; its height then follows the root's width). As a background `limits.mjs` does not read a quote that grows over it as a collision (the same reason Lattice's dot field is a background).
- **The card** is white (`PAPER_WHITE`), 24 radius, turned -2 degrees about its centre: 720 wide at 1440 (centred between two 48 arrow tracks, 24 off each), the track at 768 (572), the column less 24 each side at 390. Padding 40 / 30 / 20 across and 40 / 34 / 28 top and foot, 20 between its rows.
  Row 1, the script, is `quotes.when` (Caveat 700 at 28 / 25 / 23, `s.text3`) in a box the card's content wide turned -3 degrees about its own centre, seated in a 41 / 38 / 36 slot. Row 2, the quote, is Bricolage 800 at 48 / 38 / 32 (lh .9, -0.035em), fitted to its widest word by `vm.quotes[].wordEms`
  (now Paperback's too: Bricolage's table less the tracking, times 1.12, set on the container's font-size and read as `min(1em, calc(100cqi / ems))`). Row 3 is the chips: `who` pink under white, `role` cyan (`s.onScheme[2].box3`) under ink, 26 tall, wrapping.
  **The two chips are the attribution**: the frame draws no byline line, so `vm.quotes[].byline` is not read here and `who` / `role` are bare slots for the inline editor.
- **The star disc** (124 / 124 / 104, turned 8 degrees; the ring `s.ac`, a white disc, the yellow `star` art) hangs off the card's top-right corner, seated by its centre (16 / 16 / 38 in from the right edge, 8 / 8 / -2 from the top). **The three sparkles** are seated off the card's *foot*, so a longer review leaves them at the lower-left corner
  (the frame's top less its height: 273 / 240 / 244). The trophies are seated by their centres off the stage's top (the 110) and foot (the 90).
- **The ring text is drawn since QA round 1, session 6 (JP-226): `ringText`** (see the end of this section). It is drawn at 768 and 390 alone, as the frames do. The curly quotes the frame sets are the seed's straight ones (Lattice's call 2).
- **Empty list**: *No reviews yet.* in the card, the disc, sparkles and trophies kept. One review: no arrows, their 48 tracks held at 1440 and 768, so the card keeps its seat; at 390 the pair is not drawn and the card centres in the band.
- **Caps** (`limits.mjs testimonials --themes=6 --designs=0 --upright`, then `--check` and `--seeds`: 0 failing, 0 over): `who` 45, `role` 45 (each prints once, on its chip), `when` 31 (the script meets the star disc at 390), `quote` 170 (measured 293 / 260 / 195 on three samples; the fourth, all-lower-case one `--check` adds fails at 180 at 390, where nine lines run the card down over the foot trophy).
  Layouts 2–4 keep Pop's rows.

- **QA round 1, session 2 (JP-228, JP-216, JP-223; 2026-12-02; `plans/paperback/qa-fixes.md`).** The seeded reviews' straight marks are the frame's curly ones (`QUOTES_PAPERBACK` = Backline's list, through `quotesSeed`), on the two rows that carry marks; it **reverses** *straight quotes: kept*. A stored list is untouched.

- **QA round 1, session 6 (JP-226; 2026-12-02): the star disc's ring, `ringText`.** `in: { Paperback: [0], '*': [] }`, `stamp: 'fit'`, seeded `Five-star hosts · Reviewed` (`TESTI_RING_PAPERBACK`; the typed `·` is set as the frame's bullet, so the ring prints `FIVE-STAR HOSTS • REVIEWED •`), uncased and upper-cased in JS, not drawn when emptied (`vm.testiRingWords`). **`PaperbackRing`'s recipe** (the media's and repertoire's discs, pricing's badge) on the disc's 124 viewBox (the 104 disc scales it): Figtree Bold 10.54 (8.84 at 390), baseline radius `TESTI_RING_R` 46.75 (0.377 of the disc), one textPath tracked 0.3em, `textLength` the circumference less 0.5, closed by ` •`; `P.ring` is false at 1440, true at 768 and 390; `over` 0 (293.7 of 299.4, the arc, at 768; the same at 390). The ring is drawn after the pink circle and before the white inner disc, inside the disc's own turn (8 degrees).
  - **The turn is read back, not derived** (`TESTI_RING_ROT` 0.2): the frame's 24 per-glyph angles fit -1.8 (0.5 degree at worst) in the ring's own, unturned frame, but the disc's 8 degree turn and the text's CTM do not add up the way the media ring's did, so the rotation was set from the frame's own 4x export of the disc (`1:12041`, `1:13220`): the angular occupancy of the ring's white pixels, cross-correlated against ours, reads **0 degrees at 768 and at 390** (it read 2 at -1.8). A new ring should be set the same way, from the render, with the glyph list as the cross-check.
  - **Cap 29** (`limits.mjs testimonials --themes=6 --designs=0 --keys=ringText`: 29 at 768 and 390, `fit` 299.4 over the arc's 293.7, unseen at 1440; `--check` and `--seeds` pass). Ledger: `INLINE_OFF` `Paperback.0.testimonials.ringText` (an svg textPath; the disc takes no click, the panel edits it and its focus box lands on the disc). `reach.mjs 6`: `testimonials.ringText` moves layout 1 (4 of 6 renders: not at 1440).
  - Heights unchanged (the ring is inside the disc's svg).

## Paperback · layout 2 (plans/paperback/layout-2.md, section 11, 2026-12-16)

`PaperbackTestimonials2` (`EncoreSection.jsx`, after layout 1's `PaperbackTestimonials`), an own tree dispatched in `Testimonials`'
layout-2 branch on `s.paperback`, after the seam's `n`, `at`, `q` and `rail` and before Lime's block. Frames `208:64566` · `208:9307` ·
`208:13242` (878 / 833.02 / 902.43). The seam hands over `{ n, rail, picked, setCur }` in `g`; section call 11 and the section's own calls
are the plan's.

- **Stage**: `PAPER2_TESTIMONIALS` per width, `u(v)` in `cqw`, the root itself the stage with no padding of its own (`testimonials` is in
  `PAPER2_STAGES`, so the wrapper's `vm.pad` takes the published surplus). The theme's own yellow band (Scheme 1), no wedge and no
  neighbour read (`&above=` changes nothing). Padded 96 / 77 / 58 and 49 / 26 / 24; the head, the review row and the pill 22 / 18.9 / 15.4
  apart, centred.
- **The head**: a pink `PaperbackSparkle` and the script line (`eyebrow`, new: Caveat Bold 30 / 26 / 21, its box turned −2°), the heading
  (Bricolage 800, 58 / 50 / 39, fitted to its widest word in an 860 / 716 / 342 measure, the ×1.13 list; a typed break kept), the sub
  (`testiSub`, Figtree SemiBold). At 1440 it holds 81.3 under the seal.
- **The review row**: at 1440 (1154.11 wide) and 768 (the column) the rail beside the card, 16 / 13.8 apart; at 390 the card, then the
  rail as a wrapping row 9.8 under it, in that DOM order. **The tiles**: `#CDC275` (`PB2_TILE`, a named literal) radius 28 / 24 / 20; the
  current one white in a 3 px ink inset keyline on a pink 8 / 6.9 / 5.6 offset. Each holds a disc (46 / 39.59 / 32.19, a 2 px ink
  keyline) of the reviewer's mark, blush on the current tile, cyan before it, yellow after. They share the card's height at 1440 and 768
  down to a floor (70 / 63.59, the current 6 more), past which the card grows; at 390 they split the row by the frame's shares and wrap.
- **The card**: white in a 3 px ink inset keyline on the pink offset, radius 28 / 24 / 20, padded 26 / 22.4 / 18.2 inside the keyline.
  The top row: the drawn star run (`stars`) and a yellow sparkle; the quote (Bricolage 800, 30 / 16 / 15, lh 1.32, −2 %, at least
  243.14 / 297.25 / 339.02 tall); the foot: a cyan disc and the name over the role (75 %). **No seat for `when`** (ledgered).
- **The stars**: each `★` an svg cell one advance wide (the frame's tracked Inter), `☆` hollow, any other character typed set as
  Figtree beside them; the run is `role="img"` named by the typed text while live. No loaded face holds `★`.
- **The marks**: `vm.quotes[].mark` keeps a couple's `&` here alone (`Sarah & Tom` → `S&T`; `amped` in `sectionVm`), and carries `markEms`
  (`figtreeEms`), so a three-letter mark shrinks into its disc. Every other layout and template marks as before.
- **Paging**: the tiles are the rail and its only control, live only: `pressable` spans (`role="button"`, Enter and Space, `aria-pressed`,
  `.hv-focus` in ink via `--hvRing`) in a `group` named *Reviews*, each a tab stop. Published with a rail, every review lies in one grid cell,
  the others `visibility: hidden` and `aria-hidden`, so paging never moves the page. No rail at one review (the card takes the row); no row
  at none (the head and the pill stand).
- **The resting review**: `Testimonials`' `cur` is `picked ?? 0` over `useState(null)`, so the other carousels read 0 as before. This tree
  rests on `vm.testiRest` until a visitor picks (`testiRestOf`, data.js): 1, the frame's lit second tile, while the reviews are the sample
  ones (absent, or stored with at least one sample review's words still in its own row: `mediaCueOf`'s rule), else 0, clamped to the list.
  Not "absent" alone: the first edit stores the whole list, and the card jumped to review 1 under the typing (`inline-probe` caught it as
  three WRONG). The canvas always draws the rest.
- **The pill**: `PaperbackPill2` on `vm.bookTo`, pink with an ink 4 drop, `cta` seeded `Book now` (`TESTI2_PAPERBACK`); emptied, not drawn.
- **The seal** (1440 alone): the form's (`PaperbackStarSeal2`, shared since this section), 130 turned 12°, its centre 137 in from the band's
  right and 135.24 down, `ringText` round it. `ringText` reads `{ Paperback: [0, 1], '*': [] }` now; the form's seal reads it too.
- **Seeds** (`QUOTES2_PAPERBACK` through `quotesSeed(…, 1)`; `TESTI2_PAPERBACK` through `sectionVm` and `fieldSeed`): `Imran K.` (the shared
  first row's words, with the frame's curly marks), `Sarah & Tom` (the frame's review) and `Priya & Sam` (ours, for the frame's `P&S`).
- **Caps** (2026-12-16, `limits.mjs testimonials --themes=6 --designs=1 --upright`, then `--check`, 0 failing, and `--seeds`, 0 over):
  `eyebrow` 43 (98 / 76 / 43: one line at 390; at 1440 it meets the seal at 98), heading 46 (61 / 60 / 46: the seed's lines), sub 111
  (185 / 111 / 123: the 768 line's one line), `quotes.who` 48 (133 / 94 / 48) and `quotes.role` 54 (157 / 104 / 54), each the 390 line in the
  card's foot, `quote` the shared 190 (open at 400: the card grows, the tiles with it), `stars` 42 (115 / 76 / 42: the 390 row beside the
  sparkle), `cta` 61 (200 / 119 / 61: the 390 pill's one line; `chars` is per template now, `'*'` keeping 16), `ringText` 29 (the seal's
  fit, as the form's and layout 1's).
- **Ledgers**: `INLINE_OFF` `Paperback.1.testimonials.ringText` (the seal takes no click) and `.stars` (no type to open on: the panel edits
  the run; its focus box is none, as a repeater cell's); `INLINE_HEAD` `Paperback.1.testimonials.quotes.quote` / `.who` / `.role` (the card
  prints one review, `drawnRows`' testimonials branch names the resting one; the tiles' initials are no slot). `quotes.when` was ledgered
  already. No `PHOTO_OFF` / `PHOTO_HEAD` row (no photograph).
- **Proofs** (the plan's *Settled in section 11*): the harness within 0.5 of the frames' boxes at three widths; `inline-probe --cat
  testimonials` 7 slots a width, 0 failing; `photo-probe` filled, `--blank` and `--drop`; `focus-probe --prime` 18 controls; `reach.mjs` as
  `in` reads; the digest against section 10 moves this layout alone.

## Paperback · layout 3 (plans/paperback/layout-3.md, section 10, 2026-12-30)

`PaperbackTestimonials3` (`EncoreSection.jsx`, after `PaperbackTestimonials2`), an own tree dispatched in `Testimonials` on `s.v2 && s.paperback`, after the hook and the seam, ahead of the shared bento wall. Its numbers are `PAPER3_TESTIMONIALS`. Frames `208:20404` · `208:6307` · `208:7910` (910 / 860 / 865; drawn 910 / 859.6 / 864.7).

- **A wall of every review: no control, and none is to be added.** It reads neither `cur` nor the arrows, is the same live and on the canvas, and holds no tab stop.
- **The cards** are the rating card, then a card a review. `pb3Rows(n)` breaks them into rows with none alone (threes; a last four in twos) and `PB3_WALL` gives a row its twelfths, taken in turn. At 390 they stand one to a row at their own height. A 1440 or 768 row is 296.47 / 300.84 at the least and grows with its copy.
- **Dress and make-up are separate.** The dress (`DRESS`: ground, keyline, offset, sparkle, disc) follows the place in the list, round by five. The make-up follows the review: a name or a role brings the sparkle and the foot row, a name the disc of its initials (a role alone has none, or it would print the row's number); neither leaves the quote alone, centred.
- **The rating card** reads `vm.testiScore` (`sectionVm`, this layout alone): `score`, `line` and `stars`, five of 0, 0.5 or 1, or `null` for a score that is no number from 0 to 5 (a comma is read as the point), which drops the `/5` too. Both emptied, no card. The half star is a nested `<svg>` that clips, so there is no gradient id to clash. The `stars` field is not read here (`in` `Paperback: [1]`), and the shared stat card's review count takes no seat.
- **The keyline is padding on an ink box** with the ground inside at radius r − 3.02. An inset shadow left a hair of yellow outside the ink beside the ink offset.
- **No wedge and no `vm.blobAbove`**: white, straight at the head and the foot. A slanted section moved under it takes a white wedge.
- **Seeds**: `TESTI3_PAPERBACK` in `COPY3` (`eyebrow`, `sub`, and `reviews` through `quotesSeed`), the frame's five reviews, three with no name. The heading is `TESTI_HEADING_3`, the score `TESTI_RATING`.
- **Marks** keep a couple's `&` and are fitted to the disc (`markEms`), as layout 2's.
- **Caps** (2026-12-30, `limits.mjs testimonials --themes=6 --designs=2 --upright --extra-lines=quotes.who:2,quotes.role:2,sub`; the same flags with `--check`): `eyebrow` 43 (127 / 76 / 43), heading 21 (61 / 36 / 21), `sub` 85 (124 / 85 / 119, a line past the frame's), `rating` 4 (9 / 4 / 15), `quotes.who` 26 (56 / 26 / 147), `quotes.role` 41 (63 / 41 / 163), `quote` the shared 190 (open at 400). The 165 px card at 768, with some 70 px beside the disc, binds the two; a line-height under the face's own there reads as a `box` failure at the second line, so the 768 name is set at 1.2.
- **Ledgers**: `INLINE_OFF` `Paperback.2.testimonials.quotes.when`, there before. No `INLINE_HEAD` row (every review is drawn) and no `PHOTO_OFF` row (no photograph).

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 3's rows below are superseded by this file's* Paperback · layout 3 *entry (2026-12-30).*
*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16); layouts 3 and 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs testimonials --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `heading` [45,22,22] → [45,19,22]; `sub` [114,67,–] → [97,67,–]; `quotes.who` [32,15,27] → [31,13,23]; `rating` [–,7,–] → [–,4,–]; `quotes.role` [48,26,29] → [46,26,28]; `stars` [44,36,–] → [37,33,–]; `title` [–,67,–] → [–,63,–].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `quotes.role` L3 (26, 23), `quotes.who` L3 (13, 10). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these.
- **Layout 2 has frames since section 11 of `plans/paperback/layout-2.md` (2026-12-16)**: its index of every row above was re-measured on `PaperbackTestimonials2` (*Paperback · layout 2*, above), so the lowered layout-2 numbers here are history; layouts 3 and 4 keep them.

## Headliner — layout 1 (plans/headliner/layout-1.md, section 10, 2026-11-24)

`HeadlinerTestimonials` (`EncoreSection.jsx`, dispatched in `Testimonials` on `s.limeTree && s.headliner` **after** the seam, ahead of Paperback's and Lattice's). Frames `1:5460` · `1:16233` · `1:17282` (all 730 tall).
`cur`, `at`, `q`, `go`, `paging` and `step` are the seam's; the block takes `{ q, paging, step }` in `g`, so the published arrows wrap at both ends and are not drawn at one review, as before. Layouts 2–4 were still Lime's tree in Headliner's tokens (layout 2 is its own since 2026-12-21, `HeadlinerTestimonials2`, below; layouts 3–4 still are).

- **Stage**: `HEADLINER_TESTI` holds each width's `fw`, gutter, figure width and the two type sizes; `u(v)` is a frame px in `cqw` of a `containerType: inline-size` stage; `vm.pad = '0px <surplus>'` (`testimonials` joins the Headliner pad line in `EncoreBuilder.jsx`). **The 730 box centres its content at every width** (171.93 + 386.14 + 171.93; 177.24 + 375.52 + 177.24; 167.75 + 394.5 + 167.75), so the stage is `minHeight: u(730)` with `align-items: center`: a longer review grows the section past 730 and the content stays centred in it. The ground is Scheme 5's orange, the section's own (no card, so `vm.pageBg` / `cardOnPage` are not wanted).
- **The figure is one column on a 24 gap**, centred: the **mark** (a maroon Anton `“`, 220 / 136 / 88 at lh .5 em, in a 100-tall seat at every width: art, not a field, drawn also on an empty list), `quotes.when` (Anton 16 at +.02em, lh 16.8), the **quote** (Anton 86.4 / 54 / 38, lh .98, -0.005em, upper-cased by the block, `#020202`) and the **two pills** (28 tall, radius 999, Anton 13 at +.02em, padding 4 / 12, 8 apart, wrapping: `who` `#760000`, `role` `#1E1E1E`, both with sand type). The pills **are the attribution**: the frame draws no byline line, so `vm.quotes[].byline` is not read and `who` / `role` are bare slots for the inline editor.
- **The quote is fitted to its widest word** (`vm.quotes[].wordEms`, now Headliner's at layout 1 too: `antonEms(w, -0.005)`, the header's rule, no per-size factor since Anton has no optical axis): set on the container's font-size and read as `min(1em, calc(100cqi / ems))`. Walked over a 34-letter word (75.5 / 39.5 / 24.8 px against 86.4 / 54 / 38) and 29 capital Ws (50.1 / 26.2 / 16.5): nothing overflows at three widths.
- **The arrows are the gallery's square**: 46, `#020202` fill with a 1 px border of the same, the 16 x 14 line arrow at stroke 2.4 in the orange `#F85E34` (the design context's two icon svgs are the gallery's two paths byte for byte). `headlinerLineArrow(u, back, stroke)` and `headlinerSquare(u, fill, stroke, back, onClick)` are now **module-level helpers** the gallery's local `lineArrow` / `square` delegate to (the theme-7 gallery digests unchanged). At 1440 and 768 three grid tracks (`46 | 1fr | 46` on a 40 gap, `0 gutter` padding; the figure's `max-width` is 1040 and centred in its track: 105 each side at 1440, 543.77 wide at 768), **the tracks held at one review** so the figure keeps its seat; at 390 a centred pair under the figure (12 apart, 20 below it), not drawn at one review and then the figure alone is centred.
- **Drawn although the plan's table said removed: `REVIEWED 6 DAYS AGO`**, because `quotes.when` is exactly that field (seeded `Reviewed 6 days ago` byte for byte, uncased, dropped when emptied) — Lattice's and Paperback's finding again. Emptied, it drops with its 24 gap. **Nothing else is removed here.**
- **Empty list**: the mark and *No reviews yet.* in Anton 16. One review: no arrows, the 46 tracks held at 1440 and 768. A review with no name and no role draws neither pill (nor the row); with no `when`, no line.
- **Geometry** (measured off the stage, frame px = canvas px ÷ .8194 at desktop): every box agrees with the frames to 0.1 at all three widths (figure 200 / 112.1 / 24 left, `when` 295.93 / 301.23 / 291.75 top, quote 336.73 / 342.02 / 332.54 and 169.32 / 158.74 / 111.7 tall, pills 530.05 / 524.77 / 468.23 top and 76.04 + 91.84 wide, arrows 48.96 and 1345.05 / 26.11 and 695.89 / 143 and 200.99), the section 730 at every width with the seed.
- **Caps** (`limits.mjs testimonials --themes=7 --designs=0`, then `--check` and `--seeds`: 0 failing, 0 over): `who` and `role` **54** (179 / 91 / 54 each: each prints once on its pill; past 91 a pill takes a second line at 768, and 54 is the 390 limit), `when` **47** (148 / 76 / 47, one line), `quote` held to the shared **190** (measured open at 400: a longer review grows the section past 730; Lattice's rule). Layouts 2–4 are Grunge's rows, written out (`who` `[54, 50, 25, 27]`, `role` `[54, 48, 26, 29]`, `heading` `[null, 38, 30, 30]`, `rating` `[null, null, 9]`). **`in` rows unchanged** (`reach.mjs 7`: `rating` layout 3, `stars` layouts 2 and 3; layout 1 reads `quotes` alone). Ledgers: none (`INLINE_OFF` and `PHOTO_OFF` gain no row: the block prints every field the layout reads, and the section has no photograph).

**Calls for the user to confirm.**
1. **Settled (JP-212, 2026-12-01): the seeded quotes carry no marks.** `QUOTES_HEADLINER` (`quotesSeed`, layout 1) strips the straight `"` the shared rows 1 and 5 carried; the big `“` is the art. An artist's own quote is printed as typed.
2. **`REVIEWED 6 DAYS AGO` is drawn** (above); alternative: leave `when` unread at layout 1.
3. **`who` and `role` wrap past 54** and the pills grow into stadiums of two lines; the frame's pills are one line. The cap holds them to one line at 390.
4. **The quote's 190 is the shared cap, not the probe's 400**: a 190-character review sets seven lines at 1440 (the section grows to 809, +79) and nine and ten at 768 and 390, which still fit the 730.
5. **A long word shrinks the type** instead of breaking (the fit), down to the least the figure's width allows.

## Backline — layout 1 (plans/backline/layout-1.md, section 10, 2026-11-25)

`BacklineTestimonials` (`EncoreSection.jsx`), an own tree, dispatched in `Testimonials` on `s.limeTree && s.backline` **after** the seam, ahead of Headliner's line. Frames `1:6810` · `1:18582` · `1:19912`, all 730 tall. Not Lime's *Stacked tag card*: no backing cards, a turned taped card, a stamp. `cur`, `at`, `q`, `paging` and `step` are the seam's, handed over in `g`. Layouts 2–4 are still Lime's tree in Backline's tokens.

- **Stage**: `BACKLINE_TESTI` (frame px at all three widths, `u(v)` in `cqw`, `vm.pad = '0px <surplus>'`). A mustard band (Scheme 4) under a torn paper head. The stage is `minHeight: u(730)` and centres its content, so a long review grows the section and a short one stays centred. The card's colours are Scheme 1's (`s.onScheme[1]`): ink `text1`, olive `text3`, cream `box1`.
- **The card**: 980 / 544 / 342 wide, turned -1°, `BL_TICKET`, half-strength paper grain, the calendar card's two shadows (a render's shadow profile under the card is within about 3 luma levels of the 1440 frame's), two `BacklineTape`.
- **A review** is a column on a 22 gap: `when` (olive, upper case), the quote (TT2020 66.24 / 48 / 38, lh 1, -0.045em, **lower-cased by the block**), two notched pills (`who` ink, `role` cream) cut with `blNotchMask`. The pills do **not** use `backlineNotch`: its four background tiles showed a hairline across a turned pill. The pills are the attribution, so `vm.quotes[].byline` is not read.
- **The olive tail** is the quote's last two words, only in a quote of three or more; a closing quote mark after them stays ink. The paragraph's text is the stored copy to the letter (the inline editor matches on it). No mark is added: a quote carries its own (the seeded marks are the next bullet).
- **The seeded quotes carry curly marks** (JP-192, 2026-11-27): `quotesSeed(themeName, design)` gives Backline's layout 1 `QUOTES_BACKLINE`, which turns the straight marks of the two rows that have them (the first and fifth) into `“ ”` and adds none to the others. The frame draws the first review alone, and its wording matches the seed. TT2020's subset carries the curly quotes (`backline-fonts.css`). The closing mark stays ink after the olive tail, as in the frame.
- **The quote is fitted to its widest word** (`vm.quotes[].wordEms`, now Backline's at layout 1 too: `ttEms`, TT2020 being monospaced).
- **The date line is drawn** (user call, 2026-11-25): it is `quotes.when`, seeded `Reviewed 6 days ago`. The removed `kicker` was never its field. Emptied, it drops with its gap.
- **The stamp prints `rating` out of 5** (user call, 2026-11-25). `rating` now reads at Backline layout 1 too (`in: { Backline: [0, 2], '*': [2] }`), seeded `5` there (`TESTI_RATING_BACKLINE`, in `sectionVm` **and** `fieldSeed`). Emptied, no score is drawn (the rings, stars and phrases stay). The score is the frame's 12 px up to three characters and **10 px past them**: at 12, `4.95/5` met the inner ring on both sides. An empty list draws no stamp.
- **The two phrases round the rings** (JP-188, 2026-11-30, reopening call 1 A): `ringLead` (`Five stars`) and `ringTail` (`Hosts agree`), read at this layout alone (`RING_BACKLINE`, `vm.testiRing`), upper-cased by the art, each followed by one of the frame's two stars. Archivo Bold 10 (`s.ui`, normal width, not the condensed label face), tracked .06 em, on a 33.07 radius of the 96 box, centred at -29.5 and 130.8 degrees before the 14-degree turn, each at its **natural width** (63 of 73.9 and 79 of 86.6 for the seeds). A phrase estimated wider than its arc (`srWide`) is squeezed onto it, and `data-fit` states the arc for `limits.mjs`. An emptied phrase is not drawn; **the rings and both stars stay**. Both keys are in `STAMP_KEYS` (the panel's box is looked for in the svg, so `Five stars` typed in a quote cannot take it), are `INLINE_OFF` (the stamp takes no click) and box **the whole disc** from the panel (a `focus-probe` `LEDGER` row, since the two share it).
- **The pill row is held clear of the phrases** (`BACKLINE_TESTI.pills`: 736 / 420 / 198 wide, centred). The frames let the stamp cover a pill's corner at 390; here a longer pair wraps inside that width and every letter stays readable. With the row unlimited, a 40-character `role` crossed the lettering at 390 (the control: `limits.mjs --check` failed there, and passes with the limit). The seeded pair (about 184) fits at 390.
- **The stamp is two layers.** The rings, stars and phrases (`BacklineScoreRings`, `backlineArt.jsx`) lie **under** the copy, so a long line crosses them and every word of the review stays whole. The score is its own layer **over** the copy, with only its two spans taking the pointer: as one layer under the copy, the column's transparent box covered the score at 1440, and `inlineFieldAt` gives up when the clicked element has no slot in or above it, so a click on `5` opened nothing. The copy never reaches the score (walked at the caps, three widths).
- **At 1440 a long last line** (`blLastLine`, a greedy monospaced wrap) that would reach the ring takes the pills, and the card's foot with them, 44 lower. With neither pill the row keeps its 26 under a quote for the same reason. The narrow widths need no rule: the stamp hangs lower there, its score under the pills.
- **Paging is steady in the published page**: every review is stacked in one grid cell, the others `visibility: hidden` and `aria-hidden`, so the card holds the tallest one's height and the arrows never move. The canvas draws the one review. One review draws no arrows.
- **Arrows**: two 46 squares, Previous outlined and Next filled ink, at the section's sides at 1440 and 768 (gutters 48.96 / 26.11) and as a centred pair 20 under the card at 390.
- **The head** is `BACKLINE_TEARS.testimonials`, **the repertoire's contour rotated 895** (`rotateTear`; r .9977 against the desktop master's raster, mean +0.01, sd 0.50). No new path and no bias.
- **Caps** (`limits.mjs testimonials --themes=8 --designs=0 --upright`, then `--check` and `--seeds`: 0 failing, 0 over): `who` **40** (122 / 67 / 40), `role` **40** (131 / 67 / 40), `when` **40** (125 / 65 / 40), each the 390 one-line limit; `quote` the shared **190** (open at 400); since JP-188's narrower pill row `who` and `role` hold their 40 on **two lines** at 390 (re-measured with `--extra-lines=testimonials.quotes.who,testimonials.quotes.role,quotes.who,quotes.role`: 48 each, one line only 26), so use that flag; `ringLead` **10** and `ringTail` **12** (prose's room on each arc); `rating` **4** (walked at 10 px: `4.95`, `9.99`, `10.0`, `Five` and `100%` clear the inner ring at three widths, as does `4.9…`, what a longer value typed at layout 3 clamps to; four wide letters such as `WWWW` cross it; the probe allows 14 because it does not read the ring). Layouts 2–4 resolve as before. `limits.mjs` gained one rule: a mark carrying `data-underprint` (the rings and stars, on a `<g>` of their own since JP-188) is no collision, and its hit test passes over it; the phrases and the score are text and still count, a phrase's letters being met by their glyphs and not the arc's box.
- **Ledgers**: two `INLINE_OFF` rows since JP-188, `Backline.0.testimonials.ringLead` and `ringTail` (none before it). No photo slot.

## Midcentury · layout 1 (plans/midcentury/layout-1.md, section 10, 2026-12-14)

`MidcenturyTestimonials` (`EncoreSection.jsx`, just before `Testimonials`), an own tree dispatched in `Testimonials` on `s.limeTree && s.midcentury` **after** the seam,
ahead of Backline's line. Frames `208:36656` · `208:40519` · `208:42631`, all 730 tall. `cur`, `at`, `q`, `paging` and `step` are the seam's, handed over in `g`, so the
published squares wrap at both ends and are not drawn at one review, as before. Layouts 3–4 are still Lime's tree in Midcentury's tokens (layout 2 is `MidcenturyTestimonials2` since 2026-12-18, *Midcentury · layout 2*).

- **Stage**: the bio's (the root is the stage, `content-box`, padded by the published surplus, `vm.pad` `0px` on the Midcentury line in `EncoreBuilder.jsx`), `u(v)` in
  `cqw`, `MIDCENTURY_TESTI` the frame's numbers at all three widths. **A navy band** (Scheme 8, painted by the section's wrapper). The 730 is a floor (`minHeight`)
  padded 96 / 77 / 58 with the content centred in it, so a long review grows the section and keeps clear of the stripe.
- **The figure**, a column on a 28 gap, everything centred: the `when` line (a 10 clay square 10 before Space Mono 15 at a line of 1, clay; the gallery's eyebrow
  recipe), the quote and the two tags. **The quote** is League Spartan Bold 78 / 48 / 38 at .92, +0.005em, upper-cased by CSS, **white** (`scheme/5/text2`, as the
  frames bind it; the plan's row said cream), **its last word clay and the trailing punctuation or closing mark white** (the trailing run comes off first, so a
  detached `!` leaves the word before it clay; a one-word quote is all clay). The paragraph's text is the stored copy to the letter. Fitted to its widest word
  (`vm.quotes[].wordEms`, now Midcentury's at layout 1 too: `spartanEms` upper-cased, +0.005em a letter) against the figure's width, so a long word sets the type
  down. **The tags** are square, 28 tall, padded 10, Space Mono 13: `who` rust under white, `role` clay under navy (`#1E3348`), 8 apart, wrapping. The tags are the
  attribution (no byline line), so `vm.quotes[].byline` is not read.
- **Each master's grid**: at 1440 a fixed 1000 figure centred between two 48 tracks on a 40 gap; at 768 the figure is the track's width (539.8); at 390 the column,
  the two squares a centred pair 12 apart and 20 under it. **The tracks are held at one review** (no squares drawn, the figure keeps its seat); at 390 no pair.
- **The squares** (48, 2 px border in px; `McArrow`, the gallery's recipe): Previous outlined round a white arrow, its border `comp/card/bg` `#FBF6EC` at 1440
  and white narrow; Next filled clay round a `#15263A` arrow, its border `grid/line` at 1440 and clay narrow (each master's). **Mouse only** (user call,
  2026-12-14, as every template's testimonials and Midcentury's calendar): `aria-hidden` spans, no tab stop.
- **Steady paging** (user call, 2026-12-14, Backline's way): on the published page every review stands in one grid cell, the others `visibility: hidden` and
  `aria-hidden`, so the figure is the tallest review's height and the squares never move. The canvas draws the one review. On the seeded five the 390 pair stands
  17.5 px lower on the published page than on the canvas (the second review is the tallest).
- **The stripe** (`McStripe`, its first caller) at the band's foot, absolute across the root's padding box, so it runs through the published surplus: one 14 row
  at 1440 (navy 480, clay 240, rust 600, pale blue 120: the first bar is navy on the navy band, a spacer), two 7 rows of halves at 768 (navy | clay over rust |
  pale blue), **none at 390** (each master's).
- **Seeds**: the frame prints the first review bare, so Midcentury's layout 1 takes `QUOTES_MIDCENTURY` (Headliner's mark-less list) through `quotesSeed`.
  `when` is drawn (seeded `Reviewed 6 days ago`), and an emptied `when`, name or role drops its line or tag. Empty list: *No reviews yet.* in clay.
- **Caps** (`limits.mjs testimonials --themes=9 --designs=0`, then `--check` 0 failing and `--seeds` 0 over): `who` **42** and `role` **42** (129 / 68 / 42 each, one
  tag each; 42 is the 390 one-line limit), `when` **36** (112 / 59 / 36, one line), `quote` held to the shared **190** (measured open at 400: the band grows past
  its 730). Layouts 2–4 as `specAt` resolved them before (Headliner's `who`, `'*'`'s `role`, `when` and `quote`). Re-checked together at their caps (a 190-letter
  quote, 42-letter `W` and `M` tags, a 36-letter `when`): no overflow, no square meets the copy, at three widths, canvas and live. `in` rows unchanged
  (layout 1 reads `quotes` alone). Ledgers: none.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 11, 2026-12-18)

`MidcenturyTestimonials2` (`EncoreSection.jsx`, before the layout-1 `Testimonials`; dispatched on `s.v1 && s.midcentury`, after the seam and after Paperback's line, with the same bundle `n`, `rail`,
`picked`, `setCur`). Frames `208:23750` · `208:4260` · `208:7218` (878 / 832.84 / 902 tall; rendered 877.82 / 832.73 / 901.91). `cur` and its paging are the seam's; the block owns no hook.

- **Stage**: the root is the stage (`content-box`, padded by `s.surplus`), `MC2_TESTIMONIALS` holds each width's numbers, `u(v)` in `cqw`; `'testimonials'` is in `MC2_STAGES`. Cream (the seat
  `SCHEMES_OF.Midcentury[1]` already gave it); the card and the current tile navy (`s.onScheme[8].bg`), the tiles clay, the badges rust / brown / the cream `s.onScheme[2].box1`.
- **Composition**: a centred head (`McTrio` and `eyebrow`, the heading fitted by `titleWordEms` in a measure of 860 / 716 / 342, the sub); at 1440 (a 1154.11 row) and 768 a rail of tiles left of the
  card, the tiles sharing the card's height equally; at 390 the card, then the rail as a wrapping row where the current tile takes the larger share (`grow` / `onGrow` over a `floor`). The card: the
  review's `when` beside a clay quarter (the row holds the quarter's height, so an emptied line moves nothing), the quote with the frame's minimum height, a rust square of the initials beside the name
  over the role. `MidcenturyPill2` (`drawn`, `ring`) on `s.bookTo` under the row. **A 130 clay disc at 1440 alone**, absolute from the stage's right, under the content.
- **No stars**: the frame draws none, so `stars` is `in: { Midcentury: [2], '*': [1, 2] }`.
- **A badge goes by position**: rust before the current tile, the cream disc on it, brown after it.
- **Copy**: `TESTI2_MIDCENTURY` (`eyebrow` `What clients say`, `heading`, `cta` `Book now`) through `TESTI2_SEEDS`, and `QUOTES2_MIDCENTURY` through `QUOTES2_SEEDS`: Paperback's three reviews with
  `when` reading `Awards night` / `Summer wedding` / `Autumn wedding` (user calls, 2026-12-18: the frame's `Summer wedding` is the review's `when`; the other two are our words). `sectionVm` and
  `fieldSeed` read the same tables; `quotesSeed`, `testiRestOf` (the second sample review), the `&`-keeping marks and `drawnRows` go by table. `markEms` is Space Mono's at −2.9 % for Midcentury.
  `eyebrow`'s panel label is `Line over the heading` for Paperback too, its hint per template.
- **Live**: with more than one review the tiles are `pressable` spans in a `role="group"` named *Reviews* (`aria-pressed`, *Review by …*), ringed navy through `--hvRing` on the root, and every review
  lies in one grid cell (the others `visibility: hidden` and `aria-hidden`), so picking moves no box. The tiles never unmount, so no focus is handed on. Enter and Space each pick; Space on `Book now`
  (a link) scrolls the page and follows nothing.
- **Caps** (index 1, `limits.mjs testimonials --themes=9 --designs=1`, desktop / tablet / mobile): heading **41** (48 / 47 / 41), sub **91** (144 / 94 / 91), eyebrow **50** (156 / 94 / 50), `who`
  **41** (107 / 69 / 41), `role` **45** (123 / 82 / 45), `when` **47** (136 / 93 / 47), cta **43** (147 / 88 / 43), `quote` the shared **190** (open at 400). `--check` with no `--extra-lines` flag;
  `--seeds` 0 over. No identity copy is printed (the `who.*` probes are unseen). Every field one past its cap at once: all wraps inside its box; only 390 grows (901.91 to 945.14).
- **Ledgers**: `INLINE_HEAD` `Midcentury.1.testimonials.quotes.quote` / `.who` / `.role` / `.when` (the card shows one review). Probes: inline 8 slots a width with 8 off, focus 16 controls a width,
  photo 0 slots.
- **States**: one review draws no rail; none draws the head and the button; eight grow the card with the rail at 1440 and 768 and wrap the tiles to two rows at 390. With the head emptied the card's
  corner covers part of the 1440 disc (left as it is).

## Headliner · layout 2 (plans/headliner/layout-2.md, section 11, 2026-12-21)

`HeadlinerTestimonials2` / `HL2_TESTIMONIALS` (`EncoreSection.jsx`, before the layout-1 `Testimonials`; dispatched on `s.v1 && s.headliner` after Midcentury's line, with the same bundle `n`,
`rail`, `picked`, `setCur`). Frames `208:12316` · `208:19688` · `208:24593` (878 / 833 / 902.4 tall; rendered 877.8 / 832.8 / 902.1). `cur` and its paging are the seam's; the block owns no hook.

- **Stage**: `'testimonials'` is in `HL2_STAGES`, so **the root pads nothing** (the wrapper pads the published surplus); `u(v)` in `cqw` of the root. Amber, Scheme 4 (`#F8A351`, the seat session 0
  gave it, confirmed by hex at all three widths). The card and the current tile are `HL2_INK`, the other tiles cream (`s.onScheme[2].bg`), the card's type and the current square sand
  (`s.onScheme[1].bg`), the eyebrow's block arrow orange (`s.onScheme[5].bg`). Rules and borders are plain px: the squares' 2 px outline, the cream tiles' 6 / 5 / 4 px black foot.
- **Composition** (Midcentury's, redressed; user call, 2026-12-21): a centred head (`HeadlinerBlockArrow` and `eyebrow` in Anton, the heading fitted by `titleWordEms` in a measure of 860 / 716 / 342,
  the sub in Inter Tight); at 1440 (a 1154.11 row) and 768 a rail of tiles left of the card, sharing its height; at 390 the card, then the rail as a wrapping row where the current tile takes the
  larger share (`grow` 38.92 / `onGrow` 81.59 over a `floor` of 56.19: the frame's 95.11 / 137.78 / 95.11). A tile is content-box, so a cream tile's foot adds to it and the current one stands that
  much shorter (131.05 / 125.06 / 131.06 at 1440). No colour goes by position: the current tile is black round a sand square, the others cream round a black one.
- **The card**: the top row holds the frame's height (46 / 39.59 / 32.19) with both its marks gone, so an emptied run moves nothing. The big `“` is art (`aria-hidden`), sand Anton at 96 / 83 / 67 in
  the frame's clip box (44.06 / 37.89 / 30.84 wide). The quote is **Fraunces Light Italic** (`s.serif`, italic 300) in sand, at 30 / 21 / 17 with the frame's line heights (1.32 / 1.295 / 1.304) and
  its minimum height (239.22 / 294.64 / 336.47), `opsz` pinned to the frame's size (the desktop canvas draws at 0.82, and `opsz` auto would set it wider). The foot: a sand-outlined square of the
  initials beside the name (Anton) over the role (Inter Tight at 0.75). `HeadlinerPill2` (`HL2_INK`, sand, `ring`) on `s.bookTo` under the row.
- **The stars are drawn** (user call, 2026-12-21): `stars` reads at layout 2 (as it already did by the `'*'` row), each `★` / `☆` a sand svg in a cell one tracked advance wide (1.165 em), its ink the
  frame's glyph's (0.857 em tall from the box's top; served Inter Tight holds neither), anything else typed set as type beside them; the run is named by its text while live. Emptied, no run is drawn
  and the `“` keeps its row. `INLINE_OFF` `Headliner.1.testimonials.stars` (the canvas cannot edit a shape).
- **No seat for the date** (user call, 2026-12-21): `quotes.when` is not drawn at layout 2 (`INLINE_OFF` `Headliner.1.testimonials.quotes.when`; the *Reviews* hint says layouts 2, 3 and 4 have no
  seat for it).
- **The quote is fitted to its widest word** (user call, 2026-12-21): `vm.quotes[].wordEms` is `0.85 × frauncesEms` (Fraunces' table is Retro's Black; the Light Italic measured 0.61 to 0.91 of it over
  Latin words, digits, an address and Cyrillic, ordinary words 0.72 to 0.84), and the size is `min(frame size, measure ÷ wordEms)`, the measure the card's content width (994.11 / 578.31 / 305.6).
  Only a word wider than the measure shrinks it; one of the few that outrun 0.85 (`QQQQ…`) breaks inside itself.
- **Copy**: `TESTI2_HEADLINER` (`eyebrow` `What clients say`, `heading` `Honest feedback from people who booked`, `cta` `Book now`, `reviews` Paperback's three, the frame's `IK` / `S&T` / `P&S`), the
  `COPY2.testimonials` row `sectionVm` and `fieldSeed` both read; the tree sets all but the sub, quote and role in capitals. `markEms` is Anton's at +2 %. The seeds rest on the second review
  (`testiRestOf`), the frame's lit `S&T`.
- **Live**: with more than one review the tiles are `pressable` spans in a `role="group"` named *Reviews* (`aria-pressed`, *Review by …*), ringed `HL2_INK` through `--hvRing` on the root, and every
  review lies in one grid cell, so picking moves no box (the height held through every click and key at three widths). Enter and Space each pick; Tab runs the tiles, then `Book now`. At 390 the
  card comes first in the DOM, as on the page.
- **Caps** (index 1, `limits.mjs testimonials --themes=7 --designs=1`, desktop / tablet / mobile): heading **59** (64 / 63 / 59), sub **131** (204 / 131 / 133), eyebrow **54** (165 / 104 / 54), `who`
  **54** (142 / 100 / 54), `role` **63** (174 / 115 / 63), stars **49** (157 / 103 / 49), cta **55** (196 / 116 / 55), `quote` the shared **190** (open at 400). No copy shares a line with other copy
  (the `“` beside the stars is art). `--check` 0 failing with no `--extra-lines` flag; `--seeds` 0 over. No identity copy is printed (the `who.*` probes are unseen).
- **Ledgers**: `INLINE_HEAD` `Headliner.1.testimonials.quotes.quote` / `.who` / `.role` (the card shows one review). Probes: inline 7 slots a width with 10 off (the initials and the `“` unhit by
  design), focus 17 controls a width (`--prime`), photo 0 slots.
- **States**: every field one past its cap at once, Latin and Cyrillic (Anton and the Fraunces file have no Cyrillic; the fallback faces set it): nothing past the root's edges, nothing clipped; 1440
  holds its height, 768 grows to 853 (903 Cyrillic) and 390 to 961 (1,078). One review draws no rail; none draws the head and the button; eight grow the card with the rail at 1440 and 768 (952 on
  the canvas) and wrap the tiles to two rows at 390; a review with no name marks its tile with its number. Emptied, nothing but the band's padding stands.
- **The sub line names `marginTop` at every width** (session 13's fix, 2026-12-21; `plans/headliner/layout-2.md`, *Settled in session 13*): `u(H.subTop)` at 390 under a
  heading, `0` otherwise, beside the `margin: 0` that `inter()` sets. Section 11 spread `marginTop` in at 390 alone, so a resize from 390 to 768 removed the key while
  `margin` stood unchanged: React cleared the line's top margin without setting the shorthand again and logged *Removing a style property during rerender (marginTop)
  when a conflicting property is set (margin)*. It drew no differently (the page's reset holds a `<p>` at 0), but a style's keys must be the same at every width when it
  also sets their shorthand. A key whose value is `undefined` at some widths is present, so React does not warn, but it writes `''` for it, at the first paint as on
  an update, clearing what the shorthand set; the sweep found that form in `HeadlinerVideo2`'s *View all* (`marginRight` beside
  `margin: 0`, set at 390 alone), where the cleared `margin-right` falls back to a `<span>`'s 0, so nothing draws differently and nothing
  is logged (`notes/templates.md`, *Headliner ·
  layout 2 · The sweep*).

## Backline · layout 2 (plans/backline/layout-2.md, section 11, 2026-12-22)

`BacklineTestimonials2` / `BL2_TESTIMONIALS`, dispatched from `Testimonials` after Headliner's line with the seam's bundle (`{ n, rail, picked, setCur }`). Frames `208:51607` · `208:50479` ·
`208:58595` (932.98 / 833 / 903.02 tall; ours 932.94 / 833.14 / 902.92 at the frames' widths). Cream (`O[5]`) under the torn head of the section above (`vm.seamAbove`).

- **The rail is the only control** (user call, 2026-12-22, Headliner's behaviour): a tile shows its review by click, Enter or Space; one review draws no rail. The canvas and the first load rest on
  `vm.testiRest` (the sample's second). Live, every review lies in one grid cell, so a pick moves nothing on the page.
- **The current tile is as drawn** (user call, 2026-12-22): bare paper in a dashed olive outline, the others solid khaki; `aria-pressed` says it, and the keyboard's ring is ink (`--hvRing`) outside it.
  Every tile keeps a 1 px border, so a pick changes no box.
- **The stamp prints the section's own fields** (user call, 2026-12-22): `ringLead`, `ringTail` and `rating` (`5` prints `5/5`), layout 1's, so they survive a layout switch. At 1440 alone. All three
  emptied, or no review at all, and it is not drawn.
- **The quote keeps the frame's size** (user call, 2026-12-22): the card holds the frame's height and grows only if it must; the type shrinks only for one word wider than the card
  (`vm.quotes[].wordEms`, TT2020 at −3 %). **Han, kana and Hangul are not counted as one word** (`unbrokenRuns`, `data.js`), in the quote and in this heading: a Japanese review has no spaces, and
  counted as one word it set at 8 px on a phone.
- **`re:` is markup** beside the review's `when` (a `data-markup` span), and goes with it; the row keeps its height, so the quote does not move. The stars keep their line and a long date line wraps.
- **The role's frame box is shorter than its line** (10 for 15.6): two negative margins centre the line on it, or the name and role sit 3 to 4 px high.
- **The tape is drawn whole at 1440**, where the frame's own wrapper clips it at the card's edge; the 768 and 390 frames hang it over, as ours does at every width.
- **Book now** goes to `vm.bookTo`: the enquiry form, else the calendar, else plain text.
- **Copy**: `TESTI2_BACKLINE` (`COPY2.testimonials`): the shared words with the heading's full stop, drawn in `BL2_MOSS`, and Midcentury's three reviews, whose `when` is the frame's `Summer wedding`.
- **Caps** (index 1, `limits.mjs testimonials --themes=8 --designs=1 --upright`, desktop / tablet / mobile): heading **46** (59 / 54 / 46), sub **105** (162 / 107 / 105), eyebrow **60** (161 / 118 / 60),
  `who` **44** (117 / 75 / 44), `role` **50** (138 / 92 / 50), `when` **37** (139 / 90 / 37), stars **35** (101 / 69 / 36), cta **45** (161 / 96 / 45), `ringLead` 10, `ringTail` 12, `rating` 4 (layout 1's; the probe reads it open, since the art squeezes it, and `4.95/5` clears the inner ring), `quote` the shared **190**
  (open at 400). `--check` and `--seeds`: 0. Layout 1's `who` and `role` fail `--check` at 390 by themselves, before this section as after it (the plan's *For the user*).
- **Ledgers**: `INLINE_OFF` `Backline.1.testimonials.ringLead` / `.ringTail` / `.rating` / `.stars`; `INLINE_HEAD` `Backline.1.testimonials.quotes.quote` / `.who` / `.role` / `.when`.

## Lattice · layout 2 (plans/lattice/layout-2.md, section 11, 2026-12-24)

`LatticeTestimonials2` / `LT2_TESTIMONIALS`, dispatched from `Testimonials` after Backline's line with the seam's bundle (`{ n, rail, picked, setCur }`). Frames `208:5259` · `208:10318` · `208:14169`
(877.98 / 833.03 / 903.01 tall; ours 878.24 / 832.84 / 902.92). Teal (Scheme 4), straight between the form's orange and the footer.

- **The rail is the only control** (user call, 2026-12-24, Headliner's behaviour): a tile shows its review by click, Enter or Space; one review draws no rail. The canvas and the first load rest on `vm.testiRest` (the sample's second).
  Live, every review lies in one grid cell, so a pick moves no height. At 390 the card comes first in the DOM.
- **The current tile is as drawn** (user call, 2026-12-24): near-black `#161616` round a pale square, the others `#FAFAFA` round a near-black one; `aria-pressed` says it, the ring is ink (`--hvRing`). At 390 it also takes the larger share: each tile is
  `flex: grow 1 floor` (`grow` 37.25, `onGrow` 78.94 over a `floor` of 58.19), three tiles the frame's 95.44 / 137.13 / 95.44, so widths change on a tap. From six the row wraps.
- **The quote keeps the frame's size** (user call, 2026-12-24; 30 / 16 / 15) and every height is a minimum: the rail sets the row's from six reviews at 1440 and seven at 768. It shrinks only for one unbroken run wider than the card:
  `vm.quotes[].wordEms` at design 1 is `figtreeEms(run, 0)` over `unbrokenRuns`, since no Archivo Regular table exists and the Regular sets 0.74 to 1.02 of Figtree Bold's (ordinary words 0.92 to 0.97). Layout 1's arm is the display face's, for `d !== 1`.
- **`over`**: the 1440 quote's text box stands 2 px past the card's room, so the card's right padding is 2 less and the star row pads them back. Not a negative margin: `limits.mjs` reads that as copy past its box, and capped the quote at 73.
- **The heading's measure** (`hw`) is 840 / 680 / 342 where the frames' is 860 / 716 / 342: the display stand-in runs narrow, and the seed must break before `booked`.
- **The stars are drawn** (`LatticeStar`, `latticeArt.jsx`): each `★` / `☆` of the typed run in a cell one tracked advance wide, anything else as type; the run is named by its text while live. The `“` is type, and art to a screen reader.
- **Book now is the header's solid box** (`LatticePill2`, `ring`; user call, 2026-12-24, over the prompt's bracket button), on `vm.bookTo`: the form, else the calendar, else pricing, else plain text.
- **The number** is `vm.secEyebrow`'s: `TESTI2_LATTICE` in `COPY2.testimonials` wakes `EYEBROW2_NO`'s row, 005 on the seeded card-2 page. It goes with the line's words.
- **No seat for the date** (`INLINE_OFF` `Lattice.1.testimonials.quotes.when`, beside `.stars`); `INLINE_HEAD` `Lattice.1.testimonials.quotes.quote` / `.who` / `.role`.
- **Caps** (index 1, `limits.mjs testimonials --themes=5 --designs=1`, desktop / tablet / mobile): heading **41** (76 / 76 / 41), sub **124** (192 / 124 / 127), eyebrow **36** (146 / 88 / 36), `who` **34** (89 / 62 / 34), `role` **58** (164 / 109 / 58),
  stars **50** (156 / 104 / 50, three rows at 390), cta **38** (140 / 85 / 38), `quote` the shared **190** (open at 400). `--check` and `--seeds`: 0. No identity copy is printed.
- **Probes**: inline 7 slots a width with 10 off, focus 17 controls a width (`--prime`), photo 0 slots.
