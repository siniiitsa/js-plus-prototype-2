# The bio — working notes

Created on 2026-10-13 for the character-limit pass (`plans/char-limits.md`, session 2). The
JP-090 bullet came over word for word from `notes/templates.md`. "Above" and "below" may point
into `CLAUDE.md` or another `notes/` file.

- **The layout-1 reference line (`refLabel`) is gone** (2026-11-11, see the section at the foot). Its JP-090 notes were retired with it.
- **Every bio text field has a character cap** (`plans/char-limits.md`, session 2, the user's
  rules of 2026-10-13). The caps are `chars` on `FIELDS.bio`, per template and design, measured
  by `scripts/limits.mjs bio`. The readout is `plans/char-limits/session-2-probe.md`.
  - **Labels and headings** take the measured cap, usually set by 390 or by layout 3's composed
    1440 column.
  - **Pills and buttons** take `min(measured, max(2 × seed, seed + 8))`: the pill `tag` 18, the
    button `cta` 16 and layout 4's Listen `cta2` 14. That matches the header's Listen.
  - **The two paragraphs** came back open at 400 at every width, so they take 3 × the seed,
    rounded down to 10: `para1` 390 and `para2` 340.
  - The header's keys as the bio prints them (`kicker`, `location`, the tags, the name and the
    seal) are `IDENTITY_CHARS.bio`, from session 1.
- **The heading is fitted to its widest word where 1440 stacks it a word a line**
  (`plans/char-limits.md`, session 12; the user's call of 2026-10-13 left it to the sweep).
  These are Lime's, Editorial's and Pop's layout 1 and Pop's layout 4. At the token a
  seven-letter word ran past the flank (Lime, Pop layout 1), under Editorial's arch, or into Pop's
  layout-4 dot grid, and no length cap could hold that. Now:
  - **Layout 1** sets the h2 at `min(dispLg, 100cqi / vm.titleWordEms)` on the flank, an
    `inline-size` container (the header name's JP-092 rule, `navFace`'s ems, `faced()` outside
    the fit). Grunge has no ems table and no fit; its seeded room holds.
  - **Editorial's seed binds.** Its Gloock *ROOM.* at the token, 93.8px, ran 59px past the flank
    and about 19px into the seal's disc on the seeded 1440 page. The fit sets it at 77.3px, 0.82
    of the token, 7px clear of the seal. That is the one seeded change, desktop only.
  - **Pop's layout 4** was already fitted, to the frame's 572.9 measure, which lays over the dot
    grid: *KESTREL* ran 16px into the dots. At 1440 the fit's measure is now the room left of the
    grid, 533.97 (437.9px). The seed's widest word takes 348 of it, so it does not bind.
  - **The caps**: the head may shrink to 75% of the seed's size there (the name's floor,
    `FLOOR_AT` in `limits.mjs`), and 768 and 390 now bind: Lime 19, Editorial 15, Pop 17 at
    layout 1 and 19 at layout 4. Editorial's 1440 reads 14 under the floor, so it reports
    `floor`; with no floor it reads 21.
- **Retro's Performing since is 9 at layout 3**, the seed's own "June 2021". In the composed
  1440 column the ID card's stat cell is 80px wide, so a tenth character wraps the value out of
  its cell. So "March 2019" is refused, and typing "September 2021" stops at "September". Lime
  takes 22 there, and Grunge, Editorial and Pop take 20. Layout 4's overlay line takes 31 on
  every template.
- **The ID card's labels draw two lines by design.** `sectionVm` breaks each one before its
  last word (`breakLast`), so the first line is the one that binds. *Performing since:* measured
  14 at 768 (and in the column on Retro and Lime, at 390 on Retro, Grunge and Pop), under its own
  17. So its cap is the seed's 17, and `--check` reports `floor`. *Current role:* takes 14 and
  *Based in:* takes 16–19. With caps this close to the seeds, the 80% counter is already showing
  at the seed (`17 / 17`, `13 / 14`). That is the mechanism working, not a bug.
- **`aboutLabel` (*About*)** takes its measured number (48–59); its seat is a stretched block, so the probe's `×grow` reads 1. (*Genres*, `tagsLabel`, was removed 2026-11-11.)

## Inline editing (plans/inline-edit-all.md, Retro layout 3, 2026-10-22)

Layout 3's `aboutLabel` is printed `[ About ]` (three text nodes of one span): a `*.2.` part row, box on the word, brackets left out.

## Inline editing (plans/inline-edit-all.md, Retro layout 4, 2026-10-22)

Layout 4's meta line (the overlay card until 2026-11-11, now the left column) prints `Performing since <date>` in one span and the Listen link beside its arrow (`Listen ↗`), so `since` and `cta2` are `*.3.` part rows (`INLINE_PART`, design index 3), box on the date and on `Listen`; the literal *Performing since* and the `↗` open nothing. The name, role line and six tag chips are the header's identity keys with no bio field: unhit, as at every layout (the open cross-section question).

## Line breaks in the paragraphs (2026-11-06)

`para1` and `para2` keep the artist's line breaks: every `<p>` that prints `s.bioP1` / `s.bioP2` sets `whiteSpace: 'pre-line'`, so `Hello⏎⏎World!` draws an empty line between the words (the same holds for the header's `subtitle`, pricing's `intro` and `quote` and the form's `para`). Runs of spaces still collapse and lines still wrap. Caps count characters, so blank lines add height beyond what `scripts/limits.mjs` measured; the cap is not tightened for it. On the canvas Enter now inserts a line break in these fields too (`pre-*` is what the inline editor looks for).

## The header's identity keys are edited here too (2026-11-09)

The bio's panel lists the header's `kicker` (every layout), `location` (layouts 1–3) and `tags` / `showTags` (layouts 2–4; Retro 2 and 4) as boxes of its own, since it prints them: `IDENTITY_READS` in `data.js`. They read and write the header section, so the value is one; the header's panel drops a key its layout does not draw (Lime's layout-3 header has no Kicker box, the bio does). The form (kicker, layouts 1–2) and the calendar (location, layout 4; Retro's layout 1 too) host the same way. Measured 2026-11-09: the map's layout-2 travel card no longer moves with the location (it reads its own `base` / place), so the map hosts none.

## Decorative labels removed, layout 4 recomposed, bio badge (2026-11-11)

QA ticket, all five templates. User calls in the session that built it.

- **Gone**: the `<initials> BIO` eyebrow at layouts 1, 3 and 4 (Retro's layout-1 flank held two label rows), the layout-1 reference line (`refLabel`, field deleted) and the *Genres* line over the chips at layouts 3 and 4 (`tagsLabel`, field deleted). Stored `c.refLabel` / `c.tagsLabel` in old drafts are simply never read. The chips, their order and `showTags` are untouched; `aboutLabel` stays. Layout 1's heading column is now the heading alone, centred in the column at desktop (where its `space-between` over three rows seated it).
- **Layout 4 (every template, `s.v3`)**: the portrait card is bare at every width. The left column is heading → both paragraphs → artist name + meta line (kicker · Performing since · Listen ↗) → chips, top-aligned, printed on the band in the band's own inks (Lime `s.bg`, Grunge `s.tx` with the name's second word `s.bg`, Editorial `s.tx`, Pop `s.text3` white, since its violet `s.tx` is 2.1 : 1 on the pink band, Retro cream). Narrow, the stack comes first and the portrait follows (4 : 5 at 390, 720 tall at 768). The frosted panel, its `dusk` box, the phone's clear-stage (`stageH` / `stageOver`) and the photograph wrapper's `{top,height}` ↔ `{inset:0}` flip are gone, which closes the Safari card report that used to stand here. Pop's dot grid is the sheet's at desktop and peeks over the portrait's top-right corner narrow (a wrapper round the portrait), since the full-width copy would otherwise sit on it.
- **Badge**: `FIELDS.bio.badgeMode` (rotating default / static / hidden, `in: { Editorial: [0], '*': [0, 2] }`) at layouts 1, 3 and 5 (5 folds to design 0). `sectionVm` folds it for `cat === 'bio'` as for the header (`showBadge`, `badgeSpin`), so an absent key is today's rotating seal. `badgeOptsFor(theme, design, cat)` offers all three for the bio at every theme (its layout-1 artwork is the real ring; the Lime / Editorial reticle and star rule is the header's). **Pop's layout-1 sun (`PopSun`) is gated and turns** (`spin` prop, `seal-spin` on its paths inside the tilt). **Hidden frees the seat**: layout 3's Lime / Grunge / Retro about band drops its 188 px left spacer and the seal's floor height; the other seals are absolutely placed. Editorial's layout 3 draws a sparkle, not a badge, so the field is not offered there.
- Measured: `scripts/reach.mjs` (bio rows), the badge states in all five themes × layouts 1, 3 × three widths (`seal-spin` present / absent, hidden → no svg), and layout 4 by eye at 1440 / 768 / 390.

## Lattice layout 1 (2026-11-19, plans/lattice/layout-1.md *Settled in section 2*)

- **An own-tree block, `LatticeBio`** (`EncoreSection.jsx`), dispatched ahead of Lime's block on `s.v0 && s.lattice`. A plain 20-radius portrait with a rail (a teal square, the town set vertical, a 1px line), on a 12-column grid at desktop; no arch, glow or seal. `KM / BIO` and the `[ 001 ] Structure · Bio_01` line are removed copy, as everywhere (user call, 2026-11-19).
- **The heading** is a raw 77.76 / 48 / 38 (not a ramp key), `Archivo Lattice` 500, and stacks **one word a line at every width** (`width: min-content`): the frame's seed has hard breaks. It is fitted to its flank through `vm.titleWordEms` (set for Lattice's bio only). Its cap is 21 (`Lattice: [21, null, 17, 19]`): it passes because the probe's widest word is seven letters, and a 21-letter word sets at 38% of the size at 1440, as Lime's and Pop's do.
- **Raw type, not the ramp**: 12 / 11 / 16 x 0.82 (`u()`), because the ramp's 10 / 9 / 13 wraps the paragraph a line early at 1440.
- **The disc is desktop alone** (the narrow masters clip it away), a white mask in `mix-blend-mode: difference`. So `badgeMode: hidden` changes nothing at 768 and 390; `badgeOptsFor` offers Visible / Hidden.
- **The dot field is the root's own `background-image`** (`vm.bioDots`), never a node: `scripts/limits.mjs` counts a `url()` background as a picture and read a long paragraph entering its box as an overlap (`para1` came back 237 at 768 until it moved).
- Caps: `IDENTITY_CHARS.bio.location` `Lattice: [19, 34, 15]` (the vertical rail is the tightest), `kicker` 20 off `'*'`, `para1` 390 holds (open at 400).

## Paperback layout 1 (2026-11-20, plans/paperback/layout-1.md *Settled in sections 1–11*)

- **An own-tree block, `PaperbackBio`**, ahead of Lime's block on `s.v0 && s.paperback`: a 411 x 600 keyline portrait turned -4 with tape, a blush blob, a vinyl doodle and three sparkles, a Bricolage head, `About` + `para1` + the black `Full bio` split pill (`bioCta`, `PaperbackPill`), and the script role line. A stage in cqw, the frame's px at all three widths; `vm.pad` is `0 <surplus>`.
- **`FIELDS.bio.cta` is read at layouts 1 and 2 for Paperback** (`in: { Paperback: [0, 1], '*': [1] }`), seeded `Full bio` (`BIO_CTA_PAPERBACK`, in `sectionVm` and `fieldSeed`); it links to the booking section when live. `About` is a literal. The `KM bio` and `that's me!` scripts and the `001` / `Structure · Bio_01` chips are not drawn.
- **The vinyl is the badge** (`badgeMode`): Rotating turns its disc, Static does not, Hidden drops it and keeps the sparkles.
- Caps: `heading` `Paperback: [15, null, 17, 19]` (15 is the seed, the 390 head on one line), `IDENTITY_CHARS.bio.kicker` 13 and `location` 17 at layout 1 (the role line is one line at 1440); `FLOOR_AT['bio.heading']` names Paperback.

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs bio --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `credit` [43,–,–] → [39,–,–]; `since` [–,20,31] → [–,12,31]; `baseLabel` [–,19,–] → [–,16,–]; `aboutLabel` [–,56,–] → [–,48,–]; `location` [34,15,–] → [25,14,–]; `title` [37,17,39] → [30,17,38].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `credit` L2 (seed 39, measured 37), `sinceLabel` L3 (17, 14). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these.

## Headliner layout 1 (2026-11-23, plans/headliner/layout-1.md *Settled in sections 1–11*, section 2)

- **An own-tree block, `HeadlinerBio`** (`EncoreSection.jsx`), the head of `Bio` on `s.v0 && s.headliner`, hookless (so before any seam), after Paperback's line. Retro's `v0` bio sets a small vertical label and Lime's / Grunge's shared block an arch- or round-topped photograph between two flanks; none draws a head turned a quarter turn *over* a square portrait, so nothing could be dressed. The stage pattern: a `containerType: inline-size` root (`overflow: hidden`), `u(v)` frame px in `cqw`, `HEADLINER_BIO` the numbers, **the frame's px at all three widths**, `vm.pad = '0px <surplus>'` (`EncoreBuilder.jsx`, a Headliner bio line beside Paperback's).
- **Desktop** is a flex row in the frame's own numbers: 96 top and foot, 49 in, three 426.016 columns 32 apart. The first column, 640 tall, holds the section label at its head and the reference chip at its foot (JP-203, JP-204; an empty seat until then), each held to 244 wide, clear of the turned heading; the second is the 426 x 640 portrait; the third is the lead (top) and the About block (foot, `justify-content: space-between`, `min-height` 640, so a longer lead grows the section rather than meeting the rule). **768 and 390** stack a 101.75 seat (the eyebrow + chip rows and the gap after them), the portrait (426 centred / 342 at 24), then a lower block 32.25 / 32 below with `min-height` 365 / 319.47 holding the lead (`min-height` 163.98 / 142.67 incl. its 24 foot gap) and the About block. Heights 681.75 / 1292.92 / 1209.19 against the frames' 832 × 1180/1440 / 1293 / 1209.
- **The statement is a transform, not `writing-mode`.** The frame's box is a horizontal 640-wide one turned -90, and the glyph seats differ by a few px between that and `vertical-rl`. The `h2` stands in the portrait's box at `left: x0`, `top: y0` with `transform-origin: 100% 0; transform: translateX(-100%) rotate(-90deg)` and `text-align: right`, so the ends of its lines meet at the portrait's top edge and a third line grows to the right. `x0` is the first line's left edge against the portrait's: **-198 / -149.65 / -11.92** (it overhangs the gutter at 390 by 12), `y0` 0 / .85 / 1.3 (the frames' right-edge offsets). Anton 400 at **150 / 124.839 / 54.432**, lh .98, -0.005em, upper-case, `s.activeFg` (`#020202`, `sem/active/text`), painted over the photograph (the frame's DOM order).
- **The frame's `READS THE` / `ROOM` break is the measure's.** The box is `min(640u, max(5em, <widest word>em))` wide, so the seed wraps after *THE* at every width (at 390 the 640 would hold the whole line on one line, which the frame does not draw). The size is `min(frame size, 640u / ems)` with `vm.titleWordEms` = Anton's widest word in ems at -0.005em (`antonEms(w, -0.005)`, set for the Headliner bio at layout 1 in `sectionVm`, the header's rule), so a long word shrinks to the portrait's height (`Antidisestablishment` sets at 61 px at 1440) and never breaks.
- **Copy.** `heading` is the statement; **`para1` is the Fraunces lead** (Light 300 on `Fraunces Headliner`, 34 / 31 / 28 at lh 1.06, -0.015em, `s.text1`) and **`para2` is the paragraph under `About`** (Inter Tight 17 / 25.5, -0.015em, `s.text1`; `About` is Anton 16 in `s.text3` maroon, a literal as at Lattice and Paperback). `FIELDS.bio.para2` is therefore read at layout 1 for Headliner (`in: { Headliner: [0, 2, 3], '*': [2, 3] }`, cap 340, the seed-times-three rule). Either emptied drops its block; both emptied drops the foot's rule, the label included. The hairline is the frame's own literal `rgba(30,30,30,.18)` (`HL_BIO_HAIR`).
- **The first use of the serif**: the section-1 hero draws no tagline, so this is where `Fraunces Headliner` first meets the page (it loaded at weight 300 in the harness).
- **What the layout does not draw**: **no badge** (the frame has none: `FIELDS.bio.badgeMode` is `Headliner: [2]`), **no role line or tags** (`IDENTITY_READS.bio` kicker is `Headliner: [1, 2, 3]` and location `[1, 2]`, so the panel lists neither at layout 1; the form still hosts the kicker). Measured by `reach.mjs 7`: layout 1 reads none of `bio.aboutLabel` / `badgeMode` / `baseLabel` / `credit` / `cta` / `cta2` / `roleLabel` / `sinceLabel` / `tag` or `who.kicker` / `location` / `tags` / `showTags`.
- **The section label and the reference chip** (JP-203, JP-204, 2026-12-01; `plans/headliner/qa-fixes.md`, session 4; they reopen the standing removal). `HeadlinerEyebrow`: a 22 x 2 orange dash and the words in Anton 15, capitals by CSS, with no number; the field is `eyebrow`, seeded from the name (`KM bio`). It is the one label every Headliner section draws (`EYEBROWS.Headliner`, `data.js`; `notes/templates.md`). `HeadlinerRefChip`: `refNo` in a dark pill and `refNote` in an outlined one, the frame's 28 and 30 tall on a 6 gap, each dropped when emptied. They are Backline's keys with Backline's seeds (`001`, `Structure · Bio_01`), and `refNo` is the artist's text: nothing renumbers it. At 768 and 390 both stand in the frame's 101.75 seat, and the eyebrow's own 39.75 is held when it is emptied, so no emptied or wrapped value moves the portrait. Caps (`--themes=7 --designs=0`): `eyebrow` 28, `refNo` 5, `refNote` 29 (measured beside the seeded number; beside a 5-character one it wraps sooner, inside the 244, and nothing moves). `inline-probe` now hits 6 slots here.
- **The portrait's ground is `s.ac`** (Scheme 2's orange) under the photograph, so a removed photo draws the initials on orange rather than on the soft grey.
- **Seed copy is longer than the frame's**, which the frame's boxes do not show: the seed lead (131 characters, shared by every template) sets 5 lines at 1440 and 390 against the frame's 4, and the seed About paragraph (114) sets 3 at 1440 and 390 against 2. The boxes, seats and section heights agree with the frames; at 390 the About block therefore stands about 30 px lower than the frame's, inside the lower block's `min-height`. The statement keeps the seed's full stop (`ROOM.`), the frame prints `ROOM`. Left as seeded, not re-seeded per template.
- **Caps** (`limits.mjs bio --themes=7 --designs=0`, then `--check` 0 failing and `--seeds` 0 over): `heading` **17** (desktop; 19 at 768 and 390: the statement is two lines in the 5em measure and a third reaches into the portrait; `Headliner: [17, null, 20, 18]`, layouts 3 and 4 still Grunge's); `para1` 390 and `para2` 340 hold, both open at 400; the identity keys are unseen at layout 1. `FLOOR_AT['bio.heading']` names Headliner (the 75 % floor); it moved nothing.
- **Ledgers: none.** The statement is a transform, not vertical type, so the inline editor places its box over it with the tilt machinery (`placeBox`) and the plan's expected ledger rows were not needed. `inline-probe --check` at 1440 and 768: 3 slots hit (heading, lead, About copy), 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / UNLEDGERED, 1 unhit (the literal `About`). `photo-probe` `--check`, `--blank` and `--drop`: 1 slot, PASS (the statement covers 18 of 144 points of the photograph at 768, "partial", counted as hit). `focus-probe --prime --check`: 3 controls, 0 failing. No `INLINE_OFF` or `PHOTO_OFF` row.

## Backline layout 1 (2026-11-24, plans/backline/layout-1.md *Settled in section 2*)

- **An own-tree block, `BacklineBio`** (`EncoreSection.jsx`), ahead of Lime's block on `s.v0 && s.backline`: a taped polaroid turned CSS +2deg with the statement a quarter turn over it, a round olive stamp, the TT2020 lead with a hand-drawn underline, `About`, `para2` and the ink `Full bio` pill.
  The stage pattern, the frame's px at all three widths, `vm.pad` `0 <surplus>`. The full record is `notes/templates.md`, *Backline*.
- **Copy**: `heading` is the statement (lower-cased by CSS; a final `.` is coloured olive), `para1` the lead, `para2` the paragraph under `About`, `cta` the button (*Full bio*, `BIO_CTA_PAPERBACK`, a link to the booking section when live). `FIELDS.bio.para2` and `cta` are read at layout 1 for Backline
  (`in: { Backline: [0, 2, 3] }` and `[0, 1]`). `vm.bioMark` splits the lead for the underline (the last two words before its first spaced dash).
- **The seeded words are the frame's at layout 1** (JP-192, user call, 2026-11-27): `para1` and `para2` seed through `defSeed(key, themeName, design)` in `data.js`, which `sectionVm` and `fieldSeed` both call (`DEFS_BACKLINE`; every other template and Backline's layouts 2-4 keep `DEFS`). The new lead keeps `reading rooms` ahead of its first dash, so the underline lands there.
- **The badge** is the stamp, Visible / Hidden (`badgeOptsFor`). **Its words are three fields** (JP-178, 2026-11-28): `stampLead` (the upper arc, *Manchester*), `stampTail` (the lower, *DJ · Selector*) and `stampNote` (the middle, *est. 21*), `STAMP_BACKLINE`, `in: { Backline: [0] }`, uncased (the arcs' capitals are the art's), each not drawn when emptied; the rings and the two stars stay, with all three emptied too (hiding the stamp is the badge's job). They are the bio's own, not the header's act type and town, which do not hold these words. **The artist's name is no longer on it**, and the header's badge text does not reach the layout. The ring is svg, so a canvas click does not open it (`INLINE_OFF`, three rows): the panel edits it, and the focus box lands on the disc (`findFieldNode` looks for a `STAMP_KEYS` field inside an svg alone, so a hidden stamp draws no box rather than one round *Manchester* in the lead). No role line, tags or location at layout 1 (`IDENTITY_READS.bio` `Backline: [1, 2, 3]` / `[1, 2]`).
- Caps: `heading` `Backline: [17, null, 17, 19]` (17 measured; 3 and 4 Pop's), `IDENTITY_CHARS.bio.seal` `Backline: [null, null, 12]` (layout 1's stamp prints no name now); `stampLead` 11, `stampTail` 13 (its seed's length: a fourteenth letter sets 120 on a 118 arc), `stampNote` 12; `para1` 390, `para2` 340 and `cta` 16 hold.

### Backline · layout 1 · the section eyebrow (JP-196, 2026-11-30)

`01 ┈┈ KM BIO` (`BacklineEyebrow`; the shared record is `notes/templates.md`, *Backline*, *The section eyebrows*). Field `eyebrow` (`in: { Backline: [0] }`), **seeded from the name**, `{initials} bio` (`EYEBROWS.bio.seed`, in `sectionVm` and `fieldSeed`; no `d`), uncased. It follows the name until the artist types; cleared, it stays cleared.
- **Seats.** At 1440 it stands in flow at the head of the left column (48.96, 112), over the stamp, which is absolute. At 768 and 390 it is **out of flow** at (26, 39.56) / (24, 73.53) (`BACKLINE_BIO.eb`), in the band's head over the polaroid, so no root height moved.
- **Its width at 768 and 390 stops short of the reference chip's seat** (526 / 149.52 wide; the chip is below). The frames set that chip **at the top right of this same row at 768 and 390** and at the bottom left only at 1440.
- **Cap 19** (`limits.mjs bio --themes=8 --designs=0 --extra-lines=eyebrow`; `--check` with the same flag). 390 binds. One line holds 11; the second line ends about 24 px over the polaroid's tape and moves nothing, so it is allowed. The seed is 6.

### Backline · layout 1 · the reference chip (JP-197, 2026-12-01)

`001` in an ink tag and `STRUCTURE · BIO_01` in a dashed box beside it (`BacklineRefChip`; frames `1:5704` · `1:17475` · `1:18806`; round 2 had left it out under call 1 A, reopened 2026-11-30).
- **Two fields**, `refNo` (*001*) and `refNote` (*Structure · Bio_01*), `REF_BACKLINE` in `data.js`, `vm.refChip`, `in: { Backline: [0] }`, uncased (the capitals are CSS), each not drawn when emptied; with both emptied nothing is drawn. They are decorative reference text: **the number is not renumbered with the page**, unlike the section eyebrow's. Both are fields, so nothing in the chip is `data-markup`.
- **Drawn.** Archivo Backline 700 12, .06em, 10 in from the sides, 6 between the two. The tag is 26 tall in `s.text1` with its number in `s.box1`, a 5 px bite out of each corner; the box is 28 tall (at least), 1 px dashed `s.text1`. The ink sits within 1 px of the frames' at the three widths. **The bites are cut by the cards' mask (`blNotchMask`) over one fill, not `backlineNotch`**, whose four background tiles can show a hairline (seen on the header's chips on the desktop canvas); the chip was checked clean at 1× and 2×.
- **Seats, all out of flow, so no root height moves** (checked with each field and both emptied). At 1440 its foot is the polaroid's (600 down the left column, so frame y 684 for one line) and a second line grows it upward; its row keeps 28, so an emptied box leaves the tag where it was. At 768 and 390 it is right-aligned, 26 in from the right, from 32.56 / 67 down, at most **320 / 180** wide (the frame's own is 178; 768 has the room, so a long text stays on fewer lines there).
- **Caps: `refNo` 5, `refNote` 24** (`limits.mjs bio --themes=8 --designs=0 --extra-lines=eyebrow,refNote`, `--check` 0 failing, `--seeds` 0 over). `refNote` takes a second line, as its seed all but fills one (with one line it caps at 17, under the seed's 18); alone, ordinary words read 31. **24 is set by the two together**: beside a 5-character number at 390 it keeps to three lines, ending 121 down, clear of the polaroid's tape, even in all Ws with the eyebrow at its cap; at 26 all Ws take a fourth line onto the tape. `refNo`'s own probe reads 21, which says nothing: the tag never wraps and takes the width from the box.
- **Canvas.** A click on the tag opens `refNo`, on the box `refNote`; the panel's focus boxes each. `refNo` typed as the eyebrow's `01` still opens (that number is markup). `refNote` typed as the eyebrow's own words leaves **both** dead to a click, and the panel boxes the first of the two: two fields holding the same text, which the editor cannot tell apart on any template.

