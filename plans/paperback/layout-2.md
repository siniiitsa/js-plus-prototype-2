# Paperback layout 2 — section-by-section plan

This is the working checklist for fitting **layout 2 of the Paperback template** to its own Figma frames, from the file
*JustPay — Batch 2* (`ORILFywSzuadscu6RzskCW`), frames **"Layout 2 · Paperback Playful · Desktop / Tablet / Mobile —
Claude Design 26 Nov"**. It runs one unit per session, clearing context between units; git and this file are the memory.
Written 2026-12-14 from a planning read: `get_metadata` of all three masters (every block and text at every width), a
screenshot of every desktop block and of both narrow heroes, one `use_figma` walk of all 12 / 12 / 14 blocks (fills,
explicit modes on every node, padding, top-level children, effects, rotations), one read of every face and image fill,
and a render of today's placeholder at `theme=6&arch=1` beside them. Nothing in `source/` has been touched.

**This is the first layout-2 pass on any Batch 2 template.** Paperback's layout 1 (`plans/paperback/layout-1.md`, closed
2026-11-23, then QA rounds 1 and 2) built eleven own-tree blocks (`PaperbackHero` … `PaperbackFooter`); its layouts 2–4
and setup cards 2–4 are still **placeholders**: Lime's / Pop's layout-N trees (`s.v1` … `s.v3` inside `s.limeTree`) in
Paperback's tokens. This pass replaces the layout-2 placeholder with the frames. What differs from every pass before it:

1. **The frames draw Lime layout 2's inventory, section for section** (the *Feature spread* page: a side-by-side hero
   with a face card and a place card, a card-fan media player, the video, song cards, a feature photo, a featured plan,
   a date table, a travel card, a price-and-form card, a tile-rail carousel), **in Paperback's collage language**:
   rounded keyline cards with **hard offset shadows** (no blur, ink or pink), tilted cards, ring seals, sparkles and
   doodles, Caveat script eyebrows, two **squiggle fields** and **five slanted seams**. The compositions are not Lime's
   in geometry or in copy (the bio is three numbered cards and no prose; the header has four cards where the
   placeholder has two; the form card carries two photographs). **The placeholder is not a starting point to dress**:
   it is a reference for which live controls the layout-2 seam already owns.
2. **Same HTML-to-Figma import as layout 1** (`Container` / `Icon` / `Content` layers, no components). **No section
   carries a variable mode**: every block's `explicitVariableModes` is empty; the masters carry `2 · Scheme = Scheme 4`,
   `0 · Device = Desktop / Tablet / Mobile`, `1 · Primitives = Paperback`, and two strays, **`JP Typography = Retro`**
   and `Color = SDS Dark` (Midcentury's trap: never read a size off a text style; read the node). A few nested nodes
   carry `Device = Mobile` **inside the desktop master** (bio 1, video 6, pricing 1, calendar 4, map 11, footer 1): a
   possible size leak, read per section. So a section's seat is read off **its own `fills`** (Headliner's and
   Midcentury's way), and every ground is one of Paperback's existing schemes (*The tokens*, below).
3. **The page order is already right.** The frames stack header, bio, media, **video**, repertoire, gallery, pricing,
   calendar, map, form, testimonials, footer: exactly `PAGE_ORDERS[1]` (`data.js`), so setup card 2 needs no reorder
   and inserts the video as it does today. **This is the first Batch 2 frame that draws the video.**
4. **Standing removals were made at layout 2 for every template**, and the frames print them: the header's
   availability pill, subtitle and place card (header-nav ticket, 2026-11-11: `availability` and `placeBody` were
   *deleted* from `FIELDS`), media's list label and counter (2026-11-12), the testimonials' kicker (2026-11-12), the
   map's list label (2026-11-12), the gallery's `View list ✕` (JP-098, by design). Call 2 decides whether Paperback's
   layout 2 draws them.
5. **The footer has one design** (`NVAR.footer = 1`), and the layout-2 frame draws **a different footer** from layout
   1's (no photograph, no guest list; a ring seal, a statement, two link columns, a wave). Call 3.
6. **Five seams slant**, each drawn by the **lower** section at its head in the upper neighbour's colour, which
   reverses Paperback layout 1's "straight seams; `above` / `below` read nothing". Call 4.
7. **What Paperback layout 1 parked for "whoever fits layouts 2–4"** is this pass's to settle at layout 2: the 27 seeds
   wider than the placeholder cards (7 of them at L2: bio `credit`, calendar `prompt`, form `heading` and `promises[]`,
   map `routeCta` and `venueLabel`, …: `layout-1.md`, *Conventions session 12* and *Open calls*), Pop's and Lime's
   colours where Paperback had no seat, and the header portrait addendum (2026-12-10: 144 / 144 / 140 at layouts 2 and
   3 — **the layout-2 frame draws no portrait**, so the frame supersedes it at layout 2). **Every Paperback `in` row,
   cap and `INLINE_OFF` / `PHOTO_OFF` row at design 1 was measured on the placeholder cards** and is redone by the
   section that replaces its card.
8. **The cross-cutting tickets apply at layout 2 too**: the sticky nav (the desktop bar from the frame, replacing
   `OWN_BAR.Paperback` at layout 2 only, and the pinned bar), the keyboard focus rings (`notes/nav.md` *Keyboard*,
   `notes/form.md`, `notes/repertoire.md`), the header-fit rule, and the wide-header check at a 1920 window.

**Read first, every session:** [`CLAUDE.md`](../../CLAUDE.md), then this file, then
- [`layout-1.md`](./layout-1.md) — *Session 0*, *Paperback's decorative language*, *Per-session procedure*, *Session
  12*, *The end-of-pass sweep*, its **Conventions → Settled in session 0** and the section's *Settled* bullet, and
  *Open calls*; then [`qa-fixes.md`](./qa-fixes.md) and [`qa-round-2.md`](./qa-round-2.md) for what QA made the frames'
  copy into (the key a section reuses).
- [`../midcentury/layout-1.md`](../midcentury/layout-1.md) — the latest whole shape (call 1 A, frame copy as seeded
  fields from the start; *The frame's copy, mapped*; *Session 12 — the record*; *The sweep — the record*).
- [`../CONVENTIONS.md`](../CONVENTIONS.md), groups **A, B, F, G** and **J** (and H's first row: a seat read off the
  bound names and fills when no section carries a mode).
- For the layout-2 seam a section hands over: the section's *Settled* bullets in [`../lime/layout-2.md`](../lime/layout-2.md)
  and its entries in [`../lime/layout-2-qa-fixes.md`](../lime/layout-2-qa-fixes.md),
  [`../grunge/layout-2-qa-fixes.md`](../grunge/layout-2-qa-fixes.md) and
  [`../editorial/layout-2-qa-fixes.md`](../editorial/layout-2-qa-fixes.md) (JP-036 … JP-042, JP-059 · JP-060, JP-092 …
  JP-100), which moved those blocks.
- `notes/templates.md` (*Paperback*), the section's `notes/<section>.md`, and for the header session
  `plans/sticky-nav.md`, `plans/header-nav.md`, `plans/header-fit.md` and `plans/header-wide-photo.md`; for the video
  session `notes/video.md` and `plans/video.md`.

Then the memory notes `figma-frame-reading`, `verifying-the-published-tab`, `browser-tool-choice`, `load-figma-fonts`,
`digest-two-servers`, `ask-question-option-cap`, `fetch-before-ticket-work` and `handoff-prompt-on-finishing`.
`SPEC.md` lives in git history: `git show 8fa8ff4:SPEC.md`.

Branch: **`paperback-layout-2`**, forked from `origin/main` (`779166e`, after PR #115; fetch first). Commit or push only
when the user asks (CLAUDE.md); each session's prompt says whether to commit.

## What the pass must deliver

1. **Every layout-2 section looks as close to its Figma frame as possible** under Paperback, at 1440 (× 0.82 onto the
   1180 canvas), 768 and 390.
2. **Every section works in the published tab** — every control CLAUDE.md lists under *`s.live` is false everywhere
   except the published tab* that the layout-2 seam owns (the fan, the video's stage and rows, the repertoire's search,
   chips and pager, the gallery's pick, pricing's chip row and Book pill, the calendar's slots, the map's pager and
   zoom, the form's boxes, chips and submit, the carousel's tile rail, the footer's links and pill), plus the burger,
   the pinned bar and the keyboard rings.
3. **Setup card 2 is a fitted Paperback page** (cards 3 and 4 stay placeholders). Card 1 and the template card do not
   move.
4. **Nothing else moves.** Themes 0–5 and 7–9 digest to zero rows at every category, layout and width; **Paperback at
   `arch=0`, `2` and `3` digests to zero rows too** (layout 1 and the two other placeholders), except where a section
   states a shared change (the footer, call 3; a seed resolver shared with layout 1).

## The Figma source

File `ORILFywSzuadscu6RzskCW` (*JustPay — Batch 2*), `Page 1`, beside the earlier Batch 2 frames. The Figma tools need
`create_session` first.

| Canvas | Frame | Node | Size | Blocks under |
|---|---|---|---|---|
| Desktop | Layout 2 · Paperback Playful · Desktop — Claude Design 26 Nov | `208:63530` | 1440 × 10169.3 | `208:63532` (two single-child `Container`s down) |
| Tablet | … · Tablet — … | `208:8360` | 768 × 11620.7 | `208:8361` |
| Mobile | … · Mobile — … | `208:12408` | 390 × 10567.2 | `208:12409` |

- Desktop: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-63530&m=dev>
- Tablet: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-8360&m=dev>
- Mobile: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-12408&m=dev>

**`get_metadata` on a whole master overflows (137–168 K characters) and is saved to a file**: `jq -r '.[].text'` it to an
XML file, then walk the blocks with a small `python3 -I` script (descend single-child containers to the block list;
`text` nodes' `name` is their string). Better: `get_metadata` per block node. **Screenshot per block** (`maxDimension`
1440 at desktop) and `curl` the short-lived URL in the next call. Two wrappers: the form is a `Container:margin`
(`208:64456` → inner `208:64457`; tablet `208:9231` → `208:9232`; mobile `208:13168` → `208:13169`); measure the inner
node. **The 390 media is three blocks** (head, fan + bar, list) and the 768 media one `Frame 11` holding three.

## The sections

Session 0 first, then twelve sections in the page's order, then session 13 (the proofs) and the sweep. Heights are the
blocks' own. **Expect an own tree for every section** (call 1); the composition column is the planning read of the
pictures, to be re-measured.

| # | Cat | Desktop node | Size | Tablet node | Size | Mobile node | Size | Composition (from the pictures) · today's placeholder | Status |
|---|---|---|---|---|---|---|---|---|---|
| 0 | *foundation* | `208:63530` | — | `208:8360` | — | `208:12408` | — | `SCHEMES_OF.Paperback[1]`, the gate and naming (call 1), the seam colour (call 4), the footer mechanism (call 3), new art, photography (call 5) | done 2026-12-14 |
| 1 | `header` | `208:63533` | 1440 × 972 | `208:8362` | 768 × 1080 | `208:12410` | 390 × 888 | **White, under a full-bleed pink squiggle field** (one vector, 1748 × 1165 at desktop, faded to white at the foot by a linear-gradient layer). **Bar**: `Kai Mercer` wordmark, five inline links, a **yellow `Book now ↗` pill** with a 0/4 ink offset; 768 three links; **390 the wordmark and an outlined `Menu` pill, no Book now**. Then three columns of 24-radius cards: an **indigo name card** (a yellow sparkle, a cyan `● Available for bookings` pill, the name in white at display size in two lines, the line `Selector. House, soul, disco. …`, a pink `Enquire about a date ↗`); the **photograph** in a 2 px ink keyline card with a yellow **`MOST BOOKED` ring seal** (−12°); a column of a **yellow card** (`hello!` in pink Caveat, `The face of the act`, `Same person you'll meet on the night. …`) over a **cyan card** (a speaker doodle, `Manchester, UK`, `Available across the UK · 120 mi standard travel radius.`). 768 and 390: the name card full width over the photo and the two-card column; no seal narrow · *placeholder*: Lime's `HeaderV1` *Side by side* (photo, name, Enquire pill, a face card with a portrait), `OWN_BAR`'s capsule bar | done 2026-12-14 |
| 2 | `bio` | `208:63621` | 1440 × 856 | `208:8413` | 768 × 1229 | `208:12450` | 390 × 918 | **White.** A large **tilted photograph** in a white keyline card (the page's one soft shadow, 0/12 r28); right: a curved arrow doodle, a pink sparkle, **`One DJ, three kinds of night.`**, **three tilted numbered cards** (cyan / blush / yellow, an ink number disc, `Weddings` / `Clubs` / `Private`, a line at the foot, 0/4 ink offset), a pink **`See pricing ↗`**, a vinyl doodle · *placeholder*: Lime's bio L2 *Feature card* (prose, tag chips, credit line, Book Now, portrait card) — **none of its copy is in the frame** | done 2026-12-14 |
| 3 | `media` | `208:63670` | 1440 × 842.3 | `208:8451` (`Frame 11`) | 768 × 1766 | `208:12488` · `208:12497` · `208:12537` | 390 × 154.2 · 513.2 · 700 | **Lilac band `#9982DE`** with a squiggle vector (pink `#F8158F` paint: read its opacity / blend) and **a slanted white wedge at its head**. Left: script `✦ top tracks`, **`Five worth your ear`**, sparkles, **a fan of three tilted photo cards** (a pink play disc on the middle one), a white **now-playing bar** (`● Featured`, title, `Kai Mercer · Single`, a pink progress with a yellow knob, `1:38 / 4:55`, a 6/6 pink offset). Right: `✦ ● popular`, **`Top tracks`**, a vinyl doodle, `5 featured / 5 max`, five ruled rows (a big `01` numeral, title, sub, time, a play disc: pink on the cued row, yellow on the rest) · *placeholder*: Lime's L2 *Card fan* (five cards, a pill bar with transport, a list with thumbnails) | done 2026-12-14 |
| 4 | `video` | `208:63817` | 1440 × 962 | `208:8592` | 768 × 1085.8 | `208:12619` | 390 × 1128 | **White, a lilac wedge at its head.** A rounded keyline **player** (a pink play disc; `02:05`, a pink progress, `03:57`, `HD ⛶`); under it an avatar disc, `Late Lights — music video`, `Kai Mercer ✔︎ · 22.7K followers · 8.1K views`, a pink `Follow ↗`. Right: `Top music video`, `View all ›`, a rule, four rows (a keyline thumbnail with a pink `03:50` badge, title, sub, `25K views · 4 weeks ago`); a yellow sparkle. 390: three rows, no `Follow` · *placeholder*: Lime's video L2 (stage + rows) | done 2026-12-15 |
| 5 | `repertoire` | `208:63920` | 1440 × 904 | `208:8694` | 768 × 860 | `208:12702` | 390 × 654 | **Pink band `#F8158F`, a white wedge at its head**, a purple blob bottom-left (it continues into the gallery's head). `Repertoire` + a yellow sparkle, `240 songs · requests welcome`, three chips (`Wedding` yellow, `Festival`, `Club` white), a white keyline search pill; **two columns of five white keyline rows** with a 5/5 ink offset (a coloured number disc, title, artist, a yellow `+` disc; **row 1 yellow, tilted, with a black `★ Most requested` pill**, `★ Top` at 768); a pager of wide pills (ink arrows, the current page yellow). 390: one column, no `+` and no pill · *placeholder*: Lime's L2 *Song cards* | done 2026-12-15 |
| 6 | `gallery` | `208:64082` | 1440 × 807 | `208:8856` | 768 × 570 | `208:12838` | 390 × 438 | **White, a pink wedge and the purple blob at its head.** A large keyline **feature photograph** (an indigo `Featured reel` tag, an indigo play disc); right `MTV`, **`“Mood Swing”`**, `View list ✕` (390 `Gallery ✕`), **four keyline tiles** in a 2 × 2 grid · *placeholder*: Lime's L2 *Feature photo* (six tiles) | done 2026-12-15 |
| 7 | `pricing` | `208:64122` | 1440 × 803 | `208:8896` | 768 × 860 | `208:12863` | 390 × 898 | **Indigo band `#3B308F`, a white wedge at its head**, a lighter indigo disc bottom-right, a yellow sparkle. Left: script `✦ pricing`, **`Personalised plans & pricing`** (white), the quote, `★★★★★ 32 reviews · 4.9`, two chips (`↻ Per event` cyan, `⚡ Custom brief` yellow). Right: **one tilted white plan card** (8/8 pink offset): a trophy doodle, `All-day · 8 — 12 hrs`, `The Wedding Set`, the blurb, `£1,200` `/event`, a yellow **`MOST BOOKED` ring seal**, a rule, four ticked features (cyan tick discs), a pink `Enquire about this set ↗` · *placeholder*: Lime's L2 *Featured plan* (a plan-picking chip row, heading, quote, avatars, the plan card) | done 2026-12-15 |
| 8 | `calendar` | `208:64231` | 1440 × 1000 | `208:9004` | 768 × 837 | `208:12969` | 390 × 700 | **White, no wedge.** `Book Kai®`, tabs `● Available dates · Packages · Enquire`, a rule, **`Find a date that works for your event`**, a yellow sparkle, `Date ↓ · Availability ↓`; **four keyline slot rows** (`JUN 12` large, `Thursday` / `Evening`, `From` / `£1,200`, a pink arrow disc; row 1 yellow with an 8/8 ink offset, the rest white with 8/8 pink). 390: `Thu`, no `From`, no tabs · *placeholder*: Lime's L2 *Date table* | done 2026-12-15 |
| 9 | `map` | `208:64313` | 1440 × 900 | `208:9087` | 768 × 860 | `208:13025` | 390 × 1292.1 | **Pink band, no wedge.** Left a white keyline **travel card** (script `✦ travel radius`, `Venue distance`, a yellow `● Confirmed` pill, `Based in` / `Manchester, UK` — a dashed line — `Willing to travel to` / `Lake District`, three stat tiles yellow / cyan / blush `100 mi` · `~2 hrs` · `£1,200`, a pink `Venue link ↗`, a white `Get directions ↗`), `Other upcoming · 4`, four ruled gig rows (a coloured date tile, venue `↗`, `Manchester · 22:00`, a cyan `In transit` pill). Right a **yellow map card** (8/8 ink offset): `● In transit`, `Updated 2m ago`, `Private wedding`, `Lake District National Park`, **a drawn cyan map** (a white street grid and roads, two pink rings, a pink disc, pins, a lilac blob, black `+` / `–` discs), `UK · 8 pins · 120 mi radius`, `Expand view ↗` · *placeholder*: Lime's L2 *Travel card* on the real map | done 2026-12-15 |
| 10 | `form` | `208:64457` (in `208:64456`) | 1440 × 741 | `208:9232` (in `208:9231`) | 768 × 860 | `208:13169` (in `208:13168`) | 390 × 682 | **Pink band; a yellow 40-radius card**: script `✦ book the act`, **`Let's make your night unforgettable`**, three ticked promises in a row, **two keyline photographs**; right a **tilted white form card** (8/8 pink offset): an avatar, `Kai Mercer` / `DJ · Live band`, `£1,200` / `from / event`, `★★★★★ 42 bookings`, a rule, three labelled keyline boxes (`Event date` `dd / mm / yyyy`, `Event type` `Wedding…`, `Your email` `you@email.com`), a pink `Check availability ↗`; a pink **`FIVE-STAR HOSTS • REVIEWED •` ring seal** on its corner · *placeholder*: Lime's L2 *Price & form* | done 2026-12-16 |
| 11 | `testimonials` | `208:64566` | 1440 × 878 | `208:9307` | 768 × 833 | `208:13242` | 390 × 902.4 | **Yellow band `#FAED8F`** (Scheme 1). Script `✦ what clients say`, **`Honest feedback from people who booked`** (centred, two lines), the sub, a pink `FIVE-STAR HOSTS` ring seal; left **a rail of three initials tiles** (olive-yellow; the current one white, keyline, pink offset); a white keyline **quote card** (8/8 pink): stars, the quote in Bricolage, a sparkle, an initials disc, `Sarah & Tom` / `Bride & Groom`; a pink `Book now ↗` · *placeholder*: Lime's L2 *Review carousel* | done 2026-12-16 |
| 12 | `footer` | `208:64642` | 1440 × 504 | `208:9354` | 768 × 781 | `208:13288` | 390 × 700 | **Indigo.** `Kai Mercer` and a white rule; a **`NOW BOOKING • WEDDINGS • CLUBS •` ring seal** round a vinyl; a vertical rule; eight links in two columns; a pink `Book now ↗`; the statement **`Let's make your night unforgettable.`** (white, large); a rule; `© 2026 Kai Mercer` · `A JustPay Product`; **a lilac wave** at the foot (an `Icon`, 151 tall at 1440) · *today*: Paperback layout 1's footer on every page (`PaperbackFooter`: name, link pills, a tilted photo, the guest list) — call 3 | done `947c4ca` |
| — | — | — | — | — | — | — | — | **Session 13: the proofs** at layout 2 (*Session 13*, below) | done `3835145` |
| — | — | — | — | — | — | — | — | **The sweep** (*The sweep — the record*, below) | done `b04c9a3` |

**The ground sequence**, read off each block's own `fills` at all three widths (identical at every width): white
(header) · white (bio) · **lilac `#9982DE`** (media) · white (video) · **pink `#F8158F`** (repertoire) · white (gallery)
· **indigo `#3B308F`** (pricing) · white (calendar) · **pink** (map) · **pink** (form, under a yellow card) · **yellow
`#FAED8F`** (testimonials) · **indigo** (footer). **The five slanted seams** are `Icon` children at `(0, −1)` of the
**lower** block, **1440 × 56 / 768 × 31 / 390 × 19**: at the heads of the media (`208:63815` · `208:8590` · `208:12495`),
the video (`208:63918` · `208:8692` · `208:12700`), the repertoire (`208:64080` · `208:8854` · `208:12836`), the gallery
(`208:64118` · `208:8892` · `208:12857`) and pricing (`208:64229` · `208:9002` · `208:12967`); the block's content starts
under it (the media pads 49 / the video 60 at 1440). **The calendar, map, form, testimonials and footer meet their
neighbours straight.** The hero fades its squiggle into white at its foot; the footer ends in a lilac wave.

## The tokens read at planning time

- **Seats** (call 1 of session 0 writes them as `SCHEMES_OF.Paperback[1]`; rows 0, 2 and 3 do not move): **every ground
  is an existing Paperback scheme** (`THEMES[6]`), so no new scheme is predicted: white **2** (header, bio, video,
  gallery, calendar), lilac **6** (media), pink **5** (repertoire, map, form), indigo **3** (pricing; the footer, which
  is row 0's 3 already and is read off `page`), and the theme's own yellow **1** (testimonials: no entry). **Predicted
  row:** `1: { header: 2, bio: 2, media: 6, video: 2, repertoire: 5, gallery: 2, pricing: 3, calendar: 2, map: 5,
  form: 5, footer: 3 }`. Confirm each ink against the scheme (the pink band's heads are ink, the indigo's white) and
  read the nested cards' grounds (indigo name card, yellow and cyan cards, blush tiles, the form's yellow card, the
  map's yellow card) as `s.onScheme[n]` or named literals.
- **Faces**: the frames set **Bricolage Grotesque ExtraBold** (88 runs at 1440), **Figtree Bold / SemiBold** (253 / 35),
  **Caveat Bold** (7: the script eyebrows and `hello!`) — Paperback's own three, already loaded — **and Inter**
  (Bold 13, Regular 24, Extra Bold 4), which no Paperback site sets yet; Inter is already in the font link (400–800).
  The section that meets Inter decides whether it is the frame's intent (a player's chrome, a seal's ring) or a leak.
- **Effects** (no blur anywhere but one): **hard offset drop shadows** — `0/4` ink under every pill and button,
  **`8/8` (1440) · `7/7` or `6/6` (768) · `5/5` or `6/6` (390)** ink or pink under cards and rows, `5/5` ink under the
  repertoire's rows; the bio photograph's soft `0/12 r28` (`0/10 r24` at 768, `0/8 r20` at 390). **No grain, no tape**
  (layout 1's tape is absent from this page: confirm per section).
- **Rotations**: tilted cards and the seals' ring letters (header 24 nodes, bio 6, repertoire 13, pricing 25, form 27,
  testimonials 26, footer 27, map 8 at 1440). CSS-clockwise is Figma's negative (`figma-frame-reading`). **The narrow
  masters drop most seals**: rotated nodes fall to 1 / 1 in the header (768 / 390), 2 / 2 in the form and 1 / 1 in
  the testimonials, while pricing (25 / 25) and the footer (27 / 27) keep theirs; the bio's tilts go 6 → 4 → 1, the
  repertoire's 13 → 13 → 12, the map's 8 → 8 → 8.
- **Photography**: **20 distinct image fills at 1440, 18 at 768, 13 at 390, re-encoded per width** (no hash repeats
  across widths), so they cannot be matched to the existing `paperback-*.jpg` seeds by hash: by eye (call 5).
- **Radii** (to confirm): cards 24, the form's yellow card ~40, pills 999, tiles 18–24; strokes 2 px ink.

## The decisions this plan hands over

Each is settled by the user at the head of the session that needs it, with the plan's recommendation as the default,
and written back here as *settled: …*. (`AskUserQuestion` takes four options a question and four questions a call:
split by lever.) **Session 0 opens on calls 1–4 in one `AskUserQuestion`; call 5 at its step; the section calls (6)
at their sections.**

### 1. Own trees at layout 2, or dress Lime's layout-2 blocks?  *(session 0)*

- **A (recommended): an own tree per section, `Paperback<Cat>2`** (`PaperbackHero2`, `PaperbackBio2`, …,
  `PaperbackFooter2` if call 3 takes A or B), each standing on **`s.v1 && s.paperback`** *after* the layout-2 seam's
  hooks (the hero, bio and footer at the head, as layout 1's), handed that seam's live state in `g`, so the published
  controls stay the shared seam's and only the picture is Paperback's. The **stage pattern** (`PAPER2_<CAT>` tables of
  the frame's numbers, `containerType: inline-size`, `u(v)` in `cqw`, the frame's numbers at all three widths, insets
  in a child, `vm.pad = '0px <surplus>'` through a `paperback && d === 1` arm); layout 1's `paperbackArt.jsx`,
  `PaperbackPill`, `PAPER_WHITE`, `bricolageEms` and the seals reused. Why: the frames differ from Lime's blocks in
  copy and geometry everywhere; a delta inside a Lime layout-2 block risks moving Lime's, Grunge's, Editorial's and
  Pop's layout-2 pages; and every Batch 2 section so far came back own-tree.
- **B: widen Lime's `s.v1 && s.limeTree` blocks** with `s.paperback` deltas (Grunge's, Editorial's and Pop's way):
  less new code, but each edit is inside four templates' pages and cannot use the stage pattern.
- **C: per section** (each session chooses, default A).

*settled (2026-12-14, user call): **A**, an own tree per section, `Paperback<Cat>2` on `s.v1 && s.paperback`, after the
layout-2 seam's hooks (the hero, bio and footer at the head), handed the seam's live state in `g`; the stage pattern with
`PAPER2_<CAT>` tables. No Lime layout-2 block is edited.*

### 2. The frame's copy: drawn as seeded fields from the start?  *(session 0)*

Every Batch 2 layout-1 pass that took "the standing removals hold" was reopened by QA, ending at one rule (Midcentury
took it from the start, call 1 A): **a frame text is a seeded, uncased field, not drawn when emptied; a number that
changes is computed; a resting state (a cued track, a lit tab, a sold-out gig) acts only on seeded content.** At layout
2 the rule reverses **for Paperback's layout 2 alone** the removals listed in the head (item 4): the deleted
`availability` / `placeBody` come back as Paperback-only rows (`in: { Paperback: [1], '*': [] }`), and the 2026-11-12
labels likewise.

- **A (recommended): the post-QA rule from the start**, at Paperback layout 2 alone, every text in *The frame's copy,
  mapped* drawn through the key named there, with **QA's settled bar exceptions** (one nav link a section where the
  links fit, the menu button on the right, **Book now kept at 390** although the 390 frame draws none, `Shows` for the
  map's link).
- **B: the standing removals first**; QA reopens what it reports.
- **C: by item** (the user names them).

*settled (2026-12-14, user call): **A**, the post-QA rule from the start, at Paperback layout 2 alone. Every text in* The
frame's copy, mapped *is drawn through its key, seeded with the frame's words, uncased, dropped when emptied; a deleted or
removed key returns as a Paperback-only row (`in: { Paperback: [1], '*': [] }`); a number that changes is computed; a
resting state acts only on seeded content. QA's bar exceptions stand: one nav link a section where the links fit, the menu
button on the right, Book now kept at 390, `Shows` for the map's link.*

### 3. The footer on a layout-2 page  *(session 0)*

The footer has one design (`NVAR.footer = 1`), and its seat is already read off `page` (the header's design). `in`,
caps, `INLINE_OFF`, `inlineDesign`, `fieldShown` and the probes all key on the **design**; the layout picker's
thumbnails and the harness pass no `page`.

- **A (recommended): a second footer design for Paperback alone.** `designCount('footer', 'Paperback')` is 2
  (`designCount` already takes the template, for the header), so `in` rows `Paperback: [1]`, caps, the ledgers
  (`Paperback.1.footer.*`) and the probes work unchanged, and the footer's layout picker offers Paperback two named
  rows (call them by the frames: e.g. *Guest list* / *Statement*). **Fold card 3 → 0 and card 4 → 0**: `designOf` /
  `pageLayout` must map setup card *i* to footer design 1 only when *i* is 1 (`i % 2` would give card 4 the layout-2
  footer). The layout-2 footer draws no guest list, so its four fields hide there by `in`.
- **B: page-bound** — `PaperbackFooter` draws the layout-2 frame when `page === 1`; every design-keyed reader of the
  footer (`fieldShown`, `inlineDesign`, caps, the ledgers, both probes, `reach.mjs`) learns the page for Paperback. No
  picker change, more plumbing, and a caller with no `page` (thumbnails, harness) shows layout 1's.
- **C: layout 1's footer on every page** (the other templates' layout-2 passes' call). Cheapest; not the frame.

*settled (2026-12-14, user call): **A**, a second footer design for Paperback alone (`designCount('footer', 'Paperback')`
2), so `in`, caps, the ledgers and the probes key on the design as they do everywhere; the footer's picker offers Paperback
two named rows; setup card 2 gives the footer design 1, cards 1, 3 and 4 design 0. Session 0 builds the mechanism; section
12 draws the footer.*

### 4. The slanted seams and the neighbour  *(session 0)*

Each wedge is drawn by the lower section in the upper neighbour's ground. A user can move or delete a section, a page
can mix layouts, and the published page drops an unplayable video (then the media meets the repertoire, lilac over
pink).

- **A (recommended): read the neighbour.** `sectionVm` takes `above`, but only as a **category** (the canvas and
  `PublishedPage` pass `arr[i − 1]?.cat`), and a section's ground depends on its design too (a page can mix layouts),
  so the category alone cannot give the colour. Session 0 therefore **adds a second neighbour input** at the two
  callers that hold the page's array: the neighbour's design (e.g. `aboveArch`), or the colour itself resolved there
  through `SCHEMES_OF` and `pageGroundOf` (the cleaner of the two is session 0's to find). `sectionVm` folds it,
  for Paperback's layout 2, into **`vm.seamAbove`**. Each of the five sections draws its frame's wedge in that colour,
  and **no wedge when the colour equals its own ground**. With no neighbour input (the layout picker's thumbnails, the
  setup cards, the harness without `&above=`), **the frame's own neighbour colour**. Note it in CLAUDE.md beside
  `above` / `below` (a fifth input, and a third reader of the neighbour).
- **B: the frame's colours, fixed** (white / lilac / white / pink / white), whatever stands above.
- **C: no wedge** (straight seams, as layout 1).

*settled (2026-12-14, user call): **A**, read the neighbour. Session 0 adds a second neighbour input at the canvas and
`PublishedPage`, folded by `sectionVm` into `vm.seamAbove` for Paperback's layout 2; no wedge where it equals the section's
own ground; the frame's own neighbour colour when no caller passes it.*

### 5. Photography  *(session 0's step)*

Twenty pictures at 1440 (the hero, the bio, three fan cards, the video's stage, avatar and four thumbnails, the
gallery's feature and four tiles, the form's two photographs and avatar, …), of the same performer as layout 1's shoot.
**A (recommended): reuse an existing `paperback-*.jpg` where the frame's picture is the same photograph** (matched by
eye on a 1× export), **add the rest** as `paperback2-*.jpg` at layout 1's settings (1152 px, q50; layout 1's eleven
were 959,840 bytes), budgeting the set before adding it and saying what the build grew by (the root `index.html` is
17,103,889 bytes). `photos.js` (the only module that imports `src/builder/photos/`) already seeds by design:
`SEEDS.<T>.layouts[design][cat]` wins over `photos[cat]` and `avatars[design]` over `avatar` (`defaultImage`; Retro's
and Lime's layout-3 bio use it). **Session 0 checks what it does not cover** before relying on it: the list slots
(`photos` arrays for the gallery's tiles and the media's fan), `rowArt` (the media's per-track art and the video's
thumbnails), the form's `photo`, and a slot layout 2 draws that layout 1 has no key for (the form's two photographs,
call 6). Any of those that needs a design-keyed seed is a mechanism to build and digest (themes 0–9 at every other
design unmoved), not a row. `FOCUS` rows where a crop needs one. **B:** every layout-2 picture new. **C:** layout 1's
eleven only, re-cropped.

*settled (2026-12-14, user call): **A**, and it adds no file. Each of the 19 photographs at 1440 was matched by eye to one
of layout 1's eleven. A crop search scored ten of the pairs at 10–18 RMS (a wrong pair scored 53). Rendering shot-2 at
the crops it found matches the frame's hero, bio, fourth video thumbnail and second gallery tile in every background
detail, so those four are shot-2, not a sibling take. The build grows by 0 bytes. Session 0 writes the single-slot rows
and builds the design-keyed list mechanism. The media, video and gallery sections write their own list rows (*Settled in
session 0*, below).*

### 6. Section calls  *(asked at their sections, with these recommendations)*

- **Header (1): the bar.** The frame's shape (wordmark, inline links, a yellow `Book now ↗`) replaces `OWN_BAR.Paperback`
  **at layout 2 only** (layouts 3–4 keep it); the menu button is the frame's outlined **`Menu` pill** (a text button,
  still `aria`-named, on the right) rather than a burger glyph; a fit function (`paperbackNavFit`'s shape) decides when
  the links give way; the pinned bar gets a layout-2 arm. **Today's design-1 `navMode` default is *Minimal***, so the
  desktop bar is the sticky-nav ticket's Music / Gigs / About capsule with Listen: Paperback's design 1 defaults to
  *Follow my sections* (Minimal stays pickable, as at layout 1). **The wide check**: the squiggle field past 1440 (mirror,
  extend or centre) at a 1920 window.
  **Settled 2026-12-14 (user calls, all four as recommended):** (1) the frame's bar at layout 2 alone, every link (one a
  section, `themedNavLabel`'s words) between the wordmark and the yellow `Book now ↗` on its 0/4 ink, *Follow my sections* the
  design-1 default with Minimal pickable, and a fit (`paperback2NavFit` → `vm.pb2Nav`) that gives the links up for the `Menu`
  pill where they do not fit; layouts 3 and 4 keep `OWN_BAR`. (2) At 768, **all links or the button**: Book now and the `Menu`
  pill, not the frame's three links. (3) The menu button is the **outlined `Menu` text pill** on the right after Book now,
  `aria`-named; the pinned bar redraws this bar on its white band and hairline; the open menu lists its links as outlined pills
  on white (no frame draws it: *Open calls*). (4) Past 1440 the **squiggle scales with the window**: its box is in proportion
  to the root's full width, so it meets both edges with no seam (at 1920 the loops are 1.33x), while the bar and the cards keep
  the 1440 column.
- **Bio (2): the three cards.** No bio field holds them. **Recommended:** a Paperback-only repeater `kinds` (title +
  line, three rows seeded `Weddings` / `Clubs` / `Private` with the frame's lines; `INLINE_ROWS`, `blankRow`, a seed
  resolver shared by `sectionVm` and `EditPanel`, `notes/list-editors.md`), the heading on the bio's `heading` key
  seeded `One DJ, three kinds of night.`, and **`See pricing`** as the bio's `cta` linking to the pricing section (else
  the form). The bio's prose and chips are not drawn at Paperback layout 2 (the frame prints none) and say so in the
  panel's hint. *Alternative:* the cards derived from pricing's tiers (their names and blurbs differ from the frame's).
  **Settled 2026-12-14 (user calls, all four as recommended):** (1) the cards are a new Paperback-only repeater, `kinds`
  (`StepsField`'s `{ title, sub }` row, three at most, seeded with the frame's three). (2) The heading is the bio's `heading`,
  seeded `One DJ, three kinds of night.` at design 1. (3) `See pricing` is the bio's `cta`, linking to the pricing section
  (else the form, else the calendar). (4) The bio's prose, tag pill, foot line and the header's identity keys are **not
  drawn** at Paperback layout 2, and the panel says so.
- **Media (3): the bar, the clock and the list's head.** Not pre-written: built at the section from the copy map's open rows
  (the frame's bar names track 03 while its list lights row 01). **Settled 2026-12-14 (user calls, all four as
  recommended):** (1) **The sample list rests on track 03** (`vm.mediaCue` 2 at Paperback design 1, seeded content only), so the
  bar, its clock and the middle card are the frame's and the canvas and the published page agree; the lit row follows the player
  (03, where the frame lights 01). (2) **The canvas clock is the frame's `1:38 / 4:55`** at 33.7 %, whichever track the bar
  names; live, the audio's real time in the frame's `m:ss`. (3) **The list's head is three fields**: `listLabel` (`popular`,
  back for Paperback design 1 alone), a new `listHeading` (`Top tracks`) and the counter `n featured / n max`, its words
  `countLabel` (now read at designs 0 and 1) and a restored `totalLabel` (`max`), its numbers the tracks drawn; each seeded with
  the frame's words, uncased, dropped when emptied. (4) **A stored release line ending in a time is split**: `Single · 5:42`
  prints `Single` under the title and `5:42` in the time column, so the first edit moves nothing; a line with no trailing time
  prints whole and the column stays empty. No new column.
- **Video (4): copy no API gives.** `22.7K followers · 8.1K views`, `25K views · 4 weeks ago`, the rows' `03:50`:
  the video's `avatar`, `description`, `followCta` and `duration` fields were **deleted on 2026-10-28**
  (`plans/video.md`), so drawing them reverses that for Paperback's layout 2. **Recommended:** seeded, editable lines
  (a stage line field and a `meta` column on the rows), uncased, dropped when emptied; `Follow` a link field (the
  channel), `View all ›` (`allCta`) a link to the channel. *Alternative:* not drawn.
  **Settled 2026-12-15 (user calls, all four as recommended):** (1) **Up next**: five rows seeded at Paperback design 1
  (`Late Lights — music video`, then the frame's four); the list draws every row but the stage's, so the canvas is the frame; live, a
  picked row moves onto the stage and the one it replaces returns to the list; **390 draws the list's first three** (a fifth video or
  later is not shown on a phone). (2) **Seeded, cleared by a link**: two new row columns, `meta` (the views line) and `length` (the
  badge), seeded with the frame's words, uncased, not drawn when emptied; the release line is the row's `desc`; when a pasted link's
  answer lands, the row's seeded lines clear, as a seeded description already does. (3) **The artist row follows the video**: the avatar
  a restored Paperback-only photo slot (the template's portrait); the line is the stage video's channel name (oEmbed's, else the
  artist's name), a drawn tick, then that row's `meta`; `Follow` a new label, and it and `View all ›` link to `channel` when live. (4) **The
  transport bar is the canvas's alone**; the published poster shows the disc, and a playing video fills the frame's box as it is
  (YouTube letterboxes it), so nothing on the page moves.
- **Repertoire (5): `★ Most requested` and `+`.** **Recommended:** the pill a seeded label on the first song drawn
  (`mostLabel`, dropped when emptied), and the `+` drawn as a picture (no request feature exists; a live control would
  need one). *Alternative:* a per-song flag column.
- **Gallery (6): `View list ✕` / `Gallery ✕`.** JP-098 left it undrawn by design on the other templates.
  **Recommended:** drawn as the frame's label, linking to the gallery's source list (or inert on the canvas), `MTV` and
  `“Mood Swing”` the caption fields; the four tiles are the next four photos.
  **Settled 2026-12-15 (user calls, all four as recommended):** (1) **`View list` opens every photo** full screen, live, on the large
  photo's slot (← / → / ✕, Escape); a picture on the canvas; a phone visitor's only way to more than one photo. (2) **The phone draws the
  frame's one photo**, no tiles. (3) **The tag is a field** (`featureTag`, seeded `Featured reel`, dropped when emptied) **and the disc plays
  the gallery's YouTube link**, drawn only while one is set (`youtube` joins layout 2's panel); live, the video plays in the large photo's
  place. (4) **One label field seeded per width** (`viewLabel`: `View list` at 1440 and 768, `Gallery` at 390; typed, the same words at
  every width). `MTV` and `“Mood Swing”` are `kicker` and `heading`, seeded at Paperback's design 1.
- **Pricing (7): one plan and two chips.** The frame shows one plan and two attribute chips, where the layout-2 seam's
  chip row picks the plan. **Recommended:** keep the seam's plan-picking row, dressed as the frame's chips, only when
  more than one tier is filled, and draw `↻ Per event` / `⚡ Custom brief` as the featured tier's tags; the trophy
  doodle and the `MOST BOOKED` seal on the featured tier; `All-day · 8 — 12 hrs` a tier column (`length`).
- **Calendar (8): the tabs.** **Recommended:** `Available dates · Packages · Enquire` as links to the calendar, pricing
  and form anchors (dropped where the section is not on the page), seeded labels; `Book Kai®` the calendar's kicker.
- **Map (9): the card is art or the real map.** **Recommended: art**, drawn from the frame's vectors (Lattice's,
  Paperback layout 1's, Headliner's call: no `RealMap`, no tiles, no Photon request from the canvas), the rings scaled
  to `vm.mapMiles` with computed labels, `+` / `–` driving the seam's zoom over the art; `UK · 8 pins · 120 mi radius`
  computed (pins = gigs drawn, the radius `vm.mapMiles`); `In transit` / `● Confirmed` / `Updated 2m ago` seeded labels
  (dropped when emptied), never a clock.
- **Form (10): the two photographs and the card's price and stars.** **Recommended:** two Paperback-only image slots on
  the form at layout 2 (`PHOTO_OFF`-free, probed), the price from the featured tier (`£1,200` `from / event`), the stars
  and `42 bookings` from seeded fields (or the testimonials' rating); the ring seal's words a field.
- **Footer (12)**: under call 3, the seal's words, the statement and the two columns read the footer's existing keys
  where they hold (the agent's map below), the wave is art.

## The frame's copy, mapped

Read 2026-12-14 by a **delegated read** (a subagent imported `data.js` in node and resolved `fieldReach` / `fieldSeed`
for Paperback at design 1, the footer at design 0, against every text of the three masters); four `in` rows were
re-checked here by import and match (`bio.heading` `[0,2,3]`, `header.subtitle` `{ Retro: [4], Headliner: [0], '*': [] }`,
`map.status` `[2]`, `footer.statement` `{ Paperback: [], Midcentury: [], '*': [0] }`). **Each section re-checks its own
rows** before it builds on them. **Reach**: does the key reach Paperback's layout 2 today.
**Seed**: is its seed, resolved at design 1, the frame's string (*case* = only the case differs; *rests* = the key
reaches, but the canvas rests on another row than the frame shows). Under call 2 A every row is drawn through the key in
the last column: an existing key gains Paperback's design 1, or a design-1 seed through the resolvers `sectionVm`
**and** `fieldSeed` both read (layout 1's way: `cta1Seed`, `kickerSeed`); a deleted key returns as a Paperback-only row;
a *new* key is a suggestion the section may rename. **An array `in` that gains Paperback's design 1 becomes an object**
(`{ Paperback: [...], '*': <the old array> }`), so no other template moves; the same for a key Paperback's layout 2
stops reading. Line numbers drift, so none are given.

**Three frame strings outrun today's design-1 caps** (measured on the placeholder cards): the calendar's heading (37
characters against 14), the video's title `Late Lights — music video` (25 against 20) and a track title
`Late Lights (Original Mix)` (26 against 17). Each section re-measures its caps on its own tree (procedure, step 5),
and every seed must fit.

**1. Header**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `Kai Mercer` (wordmark; name card) | `title` | yes · the name | as is; the card's name fitted by `bricolageEms` |
| `About · Tracks · Media · Shows · Pricing` | derived (`themedNavLabel`); `navMode` | the design-1 default is *Minimal*, so today's desktop bar is the sticky-nav ticket's Music / Gigs / About capsule with Listen | the frame's bar (call 6, header): *Follow my sections* by default at Paperback design 1, one link a section; `Tracks` where today's label is `Top Tracks` (a design-1 label, or keep it: the section's call) |
| `Book now ↗` | `cta1` | yes · *case* (`cta1Seed` gives `Book now` at design 0 alone) | widen `cta1Seed` to design 1 |
| `● Available for bookings` | — (`availability` deleted by the header-nav ticket) | — | restore `availability`, `in: { Paperback: [1], '*': [] }` |
| `Selector. House, soul, disco. …` | `subtitle` | **no** (`Retro: [4], Headliner: [0], '*': []`) · no | add `Paperback: [1]` and the frame's seed |
| `Enquire about a date ↗` | `heroCta` | yes · yes | as is |
| `hello!` (script) | — (`bookingNote` is layout 1's script note, `Booking 2026`) | — | `bookingNote` at `Paperback: [0, 1]` with a design-1 seed, or a new key |
| `The face of the act` / `Same person you'll meet …` | `faceTitle` / `faceBody` | yes · yes | as is |
| `Manchester, UK` (place card) | `location` (shared) | **no** (Paperback `[0]`) · yes | add `[1]` |
| `Available across the UK · 120 mi standard travel radius.` | — (`placeBody` deleted) | — | restore `placeBody`, Paperback-only (whether `120 mi` follows the map's radius: the section's call) |
| `MOST BOOKED` ring | `badgeText` / `badgeMode` | **no** (Paperback `[0, 3]`) · at design 1 it would print the name | add `[1]`, seeded with the ring's words (Headliner's `26` precedent, JP-212) |

**2. Bio**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `One DJ, three kinds of night.` | `heading` | **no** (`[0, 2, 3]`) · no (`Reads the room.`) | add Paperback's `[1]`, design-1 seed |
| the three numbered cards | — (the bio has no repeater) | — | call 6 (bio) |
| `See pricing ↗` | `cta` | yes · no (`Book Now`; `Full bio` is design 0's) | design-1 seed, linking to pricing |
| the tilted photograph | `image` | yes | as is (call 5) |

**3. Media**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `✦ top tracks` | `eyebrow` | **no** (Paperback `[0]`) · *case* (`Top tracks`) | add `[1]`, design-1 seed (the `✦` is markup) |
| `Five worth your ear` | `heading` | yes · near (the seed ends in a full stop) | design-1 seed |
| `● Featured` | `chipLabel` | yes · yes | as is |
| `Slow Burn (Edit)` (the bar) | the cued row's `tracks.title` | yes · *rests* (`mediaCue` acts at design 0 alone; layout 2 plays `Late Lights`) | widen `mediaCue` to design 1, seeded content only (which row the frame cues: section 3 reads it) |
| `Kai Mercer · Single` | derived (the byline) | — | as is |
| `1:38 / 4:55` | the canvas literal `NOW_PLAYING` (`02:28 / 04:22`) | — | the section's call (a picture on the canvas; the real time live) |
| `✦ ● popular` | — (`listLabel` removed 2026-11-12) | — | restore `listLabel`, Paperback-only |
| `Top tracks` (the list's heading) | — | — | new key (e.g. `listHeading`) |
| `5 featured / 5 max` | — (`countLabel` reads layout 1 alone; `totalLabel` deleted) | — | `countLabel` at `[0, 1]` with a design-1 seed, `totalLabel` restored; the numbers are the tracks drawn |
| rows: `01`, title, sub, `5:42` | number derived; `tracks.title` / `sub`; **no duration column** (the time lives only in the seed tuple) | yes | a duration column, or not drawn (the section's call) |

**4. Video**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `Late Lights — music video` (stage) | the playing row's `videos.title` | yes · no (`Manchester at 3am`) | design-1 seeds, if the re-measured cap allows (25 > 20) |
| `Kai Mercer ✔︎ · 22.7K followers · 8.1K views` | `videos.desc`, else the channel name | yes · no (`Hidden Sessions · April 2026`) | call 6 (video) |
| `Follow ↗`; the rows' `25K views · 4 weeks ago` and `03:50` | — (`avatar`, `description`, `followCta` and `duration` deleted 2026-10-28) | — | call 6 (video) |
| `Top music video` | a literal in `EncoreSection` | — | a field (e.g. `listHeading`), seeded |
| `View all ›` | `allCta` | yes · *case* (`View All ›`) | design-1 seed |
| row titles | `videos.title` | yes | as is |
| player `02:05` / `03:57` / `HD ⛶` | — | — | a picture on the canvas (the published stage is YouTube's own player) |

**5. Repertoire**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `Repertoire` | `heading` | yes · no (the count, `12 songs`) | design-1 seed |
| `240 songs · requests welcome` | — (layout 1's `ringText` is the nearest) | — | new key (e.g. `sub`); the number seeded or counted (the section's call) |
| chips `Wedding` · `Festival` · `Club` | derived from `songs.tags` | yes | as is (check the seed tags give these three) |
| search placeholder | a literal | — | the frame's words if they differ |
| rows: number, title, artist | derived; `songs.title` / `artist` | yes · yes | as is |
| `★ Most requested` (`★ Top` at 768); `+` | — (no flag column) | — | call 6 (repertoire) |
| pager | markup | — | as is |

**6. Gallery**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `“Mood Swing”` | the caption pill's first line, `heading` | yes · no (`See us in action`) | design-1 seed (whether the quotes are typed or markup: the section's call) |
| `MTV` | — (the pill's other line is the artist's name today) | — | new key, or `kicker` at `[0, 1, 3]` |
| `Featured reel` | — | — | new key |
| `View list ✕` (1440, 768) / `Gallery ✕` (390) | dropped as a dead control; at 768 the head row prints `railLabel` (`Gallery`); 390 draws no head row | 768 alone | call 6 (gallery) |

**7. Pricing**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `✦ pricing` | — (`eyebrow` is Paperback `[0]`; layout 2's `[ PRICING ]` eyebrow removed 2026-11-12) | — | `eyebrow` at `[0, 1]`, design-1 seed |
| `Personalised plans & pricing` | `heading` | yes · no | design-1 seed |
| the quote; `★★★★★ 32 reviews · 4.9` | `quote`; `reviews` / `rating` (the stars while `rating` is filled) | yes · yes | as is |
| `↻ Per event` · `⚡ Custom brief`; `All-day · 8 — 12 hrs` | — (layout 2's chips are the package names; no tier column holds the hours) | — | call 6 (pricing) |
| `The Wedding Set`, blurb, `£1,200`, features | `tiers.name` / `blurb` / `price` / `feats` | yes · *rests* (chip 0 is `The House Party`, `£450`; the blurb differs; one feature matches) | rest on the frame's tier (`tierRest` at design 1, seeded content only); design-1 tier seeds: the section's call (the tiers are shared with layout 1) |
| `/event` | `unit` | yes · yes | as is |
| `MOST BOOKED` ring | `badgeRing` | **no** (Paperback `[0]`) · yes | add `[1]` |
| `Enquire about this set ↗` | `cta` | yes · no (`Enquire about a date`) | design-1 seed |

**8. Calendar**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `Book Kai®` | — | — | call 6 (calendar): it carries the artist's first name, so a literal seed would go stale |
| `● Available dates · Packages · Enquire` | — | — | call 6 (calendar) |
| `Find a date that works for your event` | `heading` | yes (`[1, 2, 3]`) · no (`Availability`); 37 characters against a cap of 14 | design-1 seed; cap re-measured |
| `Date ↓` / `Availability ↓` | `dateLabel` / `availLabel` | yes · yes | as is |
| `JUN 12` / `Thursday` (`Thu` at 390) | derived from `slots.date` / `after` | — | as is (the 390 short weekday: the section's) |
| `Evening` | `slots.kind` | yes · yes | as is |
| `From` over `£1,200` | one `slots.price` string, `From £1,200` | yes · yes | split for drawing in `sectionVm` (a leading `From` set small; 390 drops it) |

**9. Map**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `✦ travel radius` | `kicker` | yes · *case* (`Travel radius`) | design-1 seed |
| `Venue distance` | `heading` | yes · no (the town) | design-1 seed |
| `● Confirmed` | — (the chip prints the featured gig's date and time) | — | new key, seeded |
| `Based in` / `Willing to travel to` | `homeLabel` / `venueLabel` | yes · yes | as is |
| `Manchester, UK` | derived from `place` (`mapBaseStat`; its comment and hint calling it the header's Location are stale) | — | as is; the hint fixed (section 9: *the town is this section’s Town or city*) |
| `Lake District` | the featured gig's `gigs.city` (the canvas features the page's first gig) | — | as is; the seeds the section's call |
| stat labels; `~2 hrs` / `£1,200` | `radiusLabel` / `travelTimeLabel` / `feeLabel`; `travelTime` / `fee` | yes · yes | as is |
| `100 mi` | `mapRadiusText` off `miles`: prints `120 mi` | — | computed (the frame's foot and hero say 120) |
| `Venue link ↗` / `Get directions ↗` | `venueCta` / `routeCta` | yes · *case* | design-1 seeds |
| `Other upcoming · 4` | — (`listLabel` reads layout 1 alone since 2026-11-12) | — | `listLabel` at `[0, 1]` with a design-1 seed; the `· N` markup |
| gig rows: date tile, venue `↗`, `Manchester · 22:00` | `gigs.*` (the `↗` while `gigs.link` is set) | yes | as is |
| a row's `In transit` | — (no status column) | — | call 6 (map) |
| `● In transit` / `Updated 2m ago` / `Expand view ↗` | `status` / `updated` / `expand` | `status` **no** (`[2]`, user call 2026-10-14); the others yes · yes | `status` gains Paperback's `[1]` |
| `Private wedding` / `Lake District National Park` | — | — | the featured gig's venue and place, or seeded labels (the section's call) |
| `UK · 8 pins · 120 mi radius` | the foot prints `terms · N pins` | — | computed (call 6, map) |

**10. Form**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `✦ book the act` | — (`available` is layout 3's eyebrow) | — | new key, or `available` at `[1, 2]` with a design-1 seed |
| `Let's make your night unforgettable` | `heading` | yes · near (a break and a full stop) | design-1 seed |
| the three promises | `promises` | yes · yes | as is |
| `Kai Mercer` / `DJ · Live band` | the name; `kicker` through `IDENTITY_READS` | yes · the page's `DJ · Live act` | keep the page's act type (one shared key, one seed) |
| `£1,200` / `from / event` / `★★★★★ 42 bookings` | `price` / `priceUnit` / `bookings` | yes · yes | as is |
| `Event date` / `Event type` / `Your email` | `fields.label` | yes · yes | as is |
| `dd / mm / yyyy` / `Wedding…` / `you@email.com` | `fields.placeholder`, but layouts 2 and 3 draw the label *inside* the box and no placeholder (the seed is `Wedding, party…`) | — | the frame's label-above-box shape: placeholders drawn, design-1 seeds, and a `--ph` call (CLAUDE.md: a box joins by a call) |
| `Check availability ↗` | `cta` | yes · *case* | design-1 seed |
| `FIVE-STAR HOSTS • REVIEWED •` ring | — | — | new key (e.g. `ringText`, Paperback `[1]`) |
| the two photographs | — | — | call 6 (form) |

**11. Testimonials**

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `✦ what clients say` | — (`kicker` removed 2026-11-12) | — | restore `kicker`, Paperback-only |
| `Honest feedback from people who booked`; the sub | `heading`; `sub` | yes · yes | as is |
| `FIVE-STAR HOSTS` ring | `ringText` | **no** (Paperback `[0]`) · yes | add `[1]` |
| tiles `IK` · `S&T` · `P&S` | derived from `quotes.who` | — | as is |
| stars; quote; `Sarah & Tom` / `Bride & Groom` | `stars`; `quotes.quote` / `who` / `role` | yes · *rests* (seed row 1 is Hannah L., *Private host*) | rest on the frame's review (seeded content only); design-1 review seeds: the section's call |
| `Book now ↗` | `cta` | yes · *case* | design-1 seed |

**12. Footer** (call 3)

| Frame | Key today | Reach · seed | Under call 2 A |
|---|---|---|---|
| `Kai Mercer` | the name | — | as is |
| `NOW BOOKING • WEDDINGS • CLUBS •` ring | — (`showBadge` draws a `KM` initials disc; these words are the header `badgeText`'s layout-1 seed) | — | new key (the ring's words), `showBadge` its toggle |
| `Let's make your night unforgettable.` | `statement` | **no** (`Paperback: []`) | the layout-2 footer reads it |
| eight links | `links` | yes · the same eight in another order; `Shows` where the frame says `Shows/coverage` | the frame's order if it is only a seed; `Shows` stays (QA's settled label) |
| `Book now ↗` | `cta` | yes · *case*; hidden today while the guest list stands | drawn (this footer has no guest list); design-1 seed |
| `© 2026 Kai Mercer` | `copyright` | yes · yes | as is |
| `A JustPay Product` | a literal (`A JustPay product`) | — | the section's call |

**Read at layout 2 today but not in the frame** (each loses Paperback's design 1, or the section finds it a seat):
the header's `cta2` (Listen) and *Minimal*'s capsule; the bio's `tag`, `para1`, `credit` and the identity name, kicker,
location and tags (re-measure `IDENTITY_READS` with `reach.mjs`); pricing's `featsLabel`, `note`, `images` and `sub`;
the calendar's `slotCta` and its foot line (`prompt` or the slot line); the map's `homeCaption`, `venueCaption` and
`terms`; the form's `note`; the layout-2 footer's `image` and the four `guest*` keys.

**The repeaters' columns today**: `tracks` title, sub, image, audio, file (no duration); `songs` title, artist, tags,
length (no flag); `tiers` name, price, tags, blurb, feats and a `featured` tick (no hours); `slots` date, after, kind,
price (the weekday derived, the price one string); `gigs` venue, city, time, month, day, year, link and `soldOut` (no
status); `quotes` quote, who, role, when (no per-review rating); `videos` url, title, desc (plus `by` / `byFor`); the
form's `fields` label, placeholder, kind; the footer's `links` label, to, url.

## Session 0 — the foundation

This session touches no section's layout code. It opens on **calls 1–4** (one `AskUserQuestion`, four questions, the
recommended answer first in each), then:

1. **Seats.** Confirm the planning read of every block's ground at all three widths (one `use_figma` walk, `figma-use`
   loaded; the 2026-12-14 walk is described under *Conventions → Seen at planning time*), and every nested card's ground
   (the header's four cards, the bio's three, the map's and form's yellow cards, the stat tiles), mapped onto Paperback's
   schemes or named literals. Write **`SCHEMES_OF.Paperback[1]`** (rows 0, 2 and 3 untouched) and the nested seats
   under *Conventions*.
2. **The gate and the names** (call 1): `s.v1 && s.paperback` sites, `Paperback<Cat>2`, a `PAPER2_` prefix, the
   `vm.pad` arm (`paperback && d === 1` → `'0px <surplus>'`, beside the line in `EncoreBuilder.jsx` that names the
   sections sharing it), and `vm.heroH` for layout 2 (the frame's hero is **972 / 1080 / 888**, the 900 / 1024 inner
   containers plus the fade; settle what the root's height is before section 1).
3. **The seam colour** (call 4): the second neighbour input at the canvas and `PublishedPage` (the neighbour's design,
   or its resolved ground), `vm.seamAbove` in `sectionVm`, the frame's colour when no caller passes it, and the
   harness's `&above=` extended to carry it; tested on a moved section, a mixed-layout neighbour and the published
   page with the unplayable video dropped.
4. **The footer mechanism** (call 3): the design count / fold or the page plumbing, with no footer drawing yet (section
   12 draws it); prove the picker, the setup cards and the panel at Paperback with a throwaway arm.
5. **Art** in `paperbackArt.jsx` (pure SVG functions, no hook): **the pink hero squiggle field** and **the media's
   squiggle** (per-width vectors; layout 1's field is one 5,935-curve path), **the five wedges** (read each `Icon`'s
   path: one shape scaled per width, or five), **the footer's wave**, and the doodles layout 1 lacks (the speaker, the
   curved arrow, the trophy outline, the tick disc, the play disc, the `+` disc; reuse layout 1's sparkle, vinyl, star
   and ring seals). **The hard offset shadow** as one helper (`paperOffset(dx, dy, ink)` → `box-shadow` with no blur),
   the per-width offsets from the frames.
6. **Photography** (call 5).
7. **Before pictures**: `node scripts/shots.mjs pb-l2-before 6 1 desktop` (and `tablet`, `mobile`) into the
   scratchpad, and the frames' screenshots beside them.

**Verification for session 0:** the digest exit criterion — **themes 0–5 and 7–9 zero rows, and Paperback at `arch=0`,
`2` and `3` zero rows** (skip `.seal-spin`), plus whatever call 3 states on purpose; the builder opens, picking
Paperback and setup card 2 does not throw, and every section renders at three widths.

## The header, and setup card 2

Section 1 follows calls 2 and 6 (header). Whichever way they go:

- **The bar is the frame's at desktop**: wordmark, inline links, the yellow `Book now ↗` with its 0/4 offset; the menu
  button on the right where the links do not fit (a `paperbackNavFit`-shaped function for layout 2, carried as the
  template's own vm key); Book now kept at 390 if call 2 takes A. **The pinned bar** (`StuckBar`) gets the layout-2
  look at every width. **Keyboard**: the menu button and the open menu's X are named buttons, `.hv-menu` /
  `.hv-focus` rings.
- **The name** follows `header-fit.md` with `bricolageEms` (two lines in the name card at every width).
- **The photograph is a card**, so it does not strip past 1440 (`header-wide-photo.md`, Phase 0); **the squiggle field
  does run full-bleed**: check it at a 1920 window and write down what it does.
- **The seal** is the header's badge (`badgeMode`: rotating / static / hidden; the ring's words `badgeText`, seeded
  `Most booked`), drawn at desktop only, as the frame.
- **Setup card 2** becomes a fitted page: walk it at 1440, 768 and 390 at the sweep.

## Paperback layout 2's visual language

What every section session may use, so the sections agree (re-measure each):

- **Rounded keyline cards with hard offset shadows**: a 2 px ink stroke, radius 24 (tiles 18–24, pills 999), and a
  solid offset shadow with no blur, ink or pink by card, 8/8 at 1440 and 5–7 at the narrow widths; pills sit on a 0/4
  ink offset.
- **Tilted cards** (the bio's photograph and number cards, the media's fan, the pricing and form cards, the repertoire's
  first row), rotations read off the node.
- **Script eyebrows in Caveat**, led by a four-point sparkle (`✦ top tracks`, `✦ pricing`, `✦ travel radius`,
  `✦ book the act`, `✦ what clients say`; `hello!` in pink).
- **Ring seals** (`MOST BOOKED`, `FIVE-STAR HOSTS • REVIEWED •`, `NOW BOOKING • WEDDINGS • CLUBS •`): layout 1's
  `SealBadge` / ring helpers, recoloured.
- **Squiggle fields** (the hero's pink on white, the media's on lilac), **slanted seams** (call 4), the footer's wave,
  sparkles, a vinyl, a speaker, a trophy and a curved arrow. **No tape, no grain, no confetti.**
- **Pills**: pink `↗` pills on light grounds, the yellow `Book now` in the bar, white keyline pills; chips are rounded
  tags in the palette's tints.

## Per-session procedure

Paperback layout 1's, verbatim — [`layout-1.md`](./layout-1.md) *Per-session procedure* — with `arch=0` read as
**`arch=1`**, `s.v0` as **`s.v1`**, `Paperback*` as **`Paperback<Cat>2`**, and these changes:

1. Read the files above, the section's row in *The frame's copy, mapped*, the `FIELDS` rows it names, and **the
   layout-2 seam the section hands over** (read the section's `s.v1` branch: the hooks and the live state the
   placeholder's Lime block uses — the fan's `at`, the video stage's `cur`, the repertoire's search / chips / pager and
   keyboard, the gallery's `pick`, pricing's `tierHero` and chip row, the calendar's slots, the map's pager, pairing and
   zoom, the form's boxes, chips, submit and sticky card, the carousel's tile rail, the footer's links).
2. `get_metadata` on **the section's three nodes** (the 390 media is three blocks; the form's inner nodes); screenshot
   each; load `figma-design-to-code` and run `get_design_context` and `get_variable_defs` on all three; read doubtful
   fills, effects and rotations off the nodes (`use_figma`, `figma-use` loaded), and **the nested `Device = Mobile`
   nodes in the desktop master** where the section has them. Write the verdict under *Seen at planning time* before code.
3. Implement `Paperback<Cat>2` after the seam (the stage pattern); set the keyboard rings' custom properties on every
   live control; draw the wedge (call 4) where the section has one.
4. **Verify**: the harness at `theme=6&arch=1` (`preview.html?cat=…&arch=1&theme=6&w=desktop|tablet|mobile`, `&live=1`,
   `&above=<cat>` for the wedge), numbers by `getBoundingClientRect()`, every control in its active, idle and refused
   states, the artist's longest content (group I), and the probe recipe at **layout 2**: `reach.mjs 6`,
   `limits.mjs <cat> --themes=6 --designs=1` then `--check` and `--seeds`, `inline-probe` / `photo-probe` /
   `focus-probe` with `--theme Paperback --layout 2 --cat <cat> --width 1440,768`, and the two-server digest:
   **themes 0–5 and 7–9 zero rows, Paperback `arch=0,2,3` zero rows**.
5. **Redo the section's stale design-1 records**: its Paperback `in` rows at `[1]`, its caps at index 1 (the 27 wide
   seeds' L2 entries among them), its `Paperback.1.<cat>.*` ledger rows.
6. Commit when asked, the section named in the subject; set the row's Status to `done <sha>`; add what the next unit
   needs to *Conventions*.
7. **Stop and hand off** (`handoff-prompt-on-finishing`).

Do **not** refresh the root `index.html` per section.

## Session 13 — the proofs

Layout 1's session 12, at layout 2, on the whole page, one probe at a time: `reach.mjs 6`; `limits.mjs --themes=6
--designs=1` with each section's recorded flags, `--check`, `--seeds`; `inline-probe --theme Paperback --layout 2
--width 1440,768 --check`; `focus-probe --width 1440,768 --prime --check` on a layout-2 page; `photo-probe` `--check`,
`--blank` and `--drop` at layout 2. **The tilted cards are the hard case** for the inline box and the photo box
(`placeBox`, `photoBox`).

### Session 13 — the record

*(2026-12-16, on `paperback-layout-2` off section 12's `947c4ca`; `origin/main` fetched first, still `779166e` and an ancestor. The whole
layout-2 page (setup card 2) at theme 6, no `--cat`, one probe at a time, on a Vite server of the session's own (port 5201), restarted by
its pid before each long run. One change to code: `repertoire.mostLabel`'s cap, below. The walks are scratch scripts in the job's
temporary folder, not committed.)*

- **`reach.mjs 6`** (11,760 renders): identical to section 12's run, **zero lines of difference**.
- **`limits.mjs <cat> --themes=6 --designs=1 --upright`**, all twelve categories, each with its section's recorded flags: header
  `--extra-lines=location`, media `tracks.title`, repertoire `songs.title`, the other nine none; pricing's `--check` with
  `--extra-lines=tiers.price,perks#` (a plain `--check` fails those two by design). **The measurement against the stored caps**: five caps
  stand above this run's measure. Four are recorded: `bio.heading` 29 (the seed's floor; 22 at 390, section 2), `pricing.tiers.price` 17
  (a range on two lines, measured with `--extra-lines=tiers.price`; one line reads 10), `pricing.perks#` 3 (the user's; the third pill
  takes a second row at 390) and `footer.ringText` 30 (the seed's floor; 29). **The fifth failed `--check`**: `repertoire.mostLabel` 17 at
  768, on the second prose sample, `box` (the pill ellipsises at its half of the row, `pillMax`). This run measures it **41 / 16**, and
  section 5's own tree (`34e0261`, served from a scratch worktree on a second port) measures 16 and fails 17 the same way, so no
  later section moved it; why section 5 read 17 is not traced. **Fixed: the cap is 16** (`data.js`;
  `notes/repertoire.md`; *Open calls*, section 5, 3), above the seed's 14 and lower-only. Then **`--check`: 0 capped fields fail in all
  twelve** (two report `floor`: the bio heading at 390, the footer's ring at 1440 and 768) and **`--seeds`: 0 over**, at design 1 and at
  all four designs. Every other stored cap is at or below the measure.
- **`specAt`'s fallback** for Paperback: **15 specs** name neither Paperback nor `'*'`. They are 13 field specs added for other templates
  (`bio.refNo`'s second row and `bio.refNote`, `media.cta`, `gallery.openCaption`, and the footer's `exploreLabel`, `moreLabel`,
  `socialLabel`, `socials.label`, `guestLabel`, `guestCta`, `regionLabel` and `region`'s chars and count) and the identity rows
  `calendar.seal` (Retro's) and `pricing.seal` (Grunge's). None is on a field Paperback reads at any design (each `in` is `'*': []`;
  Paperback's `refNo` is its own row) or a seal that prints the name in a Paperback tree. The comment over `specAt` ("Paperback no
  longer reaches this fallback") is out of date by those rows alone; left as found.
- **`inline-probe --theme Paperback --layout 2 --width 1440,768 --check`**: **PASS**. **190 slots hit at 1440 and 189 at 768** (the
  sections' own counts summed), 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, **0 dead click**, 0 accepted, 4 paged (the
  repertoire's second page: two titles, two artists), **85 off** at each width: `header.kicker` and `.tags` ×6, `media.tracks.sub` ×5,
  `video.videos.desc`, `repertoire.songs.length` ×12 and `.tags` ×21, pricing's `badgeRing` and the undrawn packages' `price.lead` ×2,
  `price.amount` ×2, `blurb` ×2, `feats` ×9 and `tags` ×6, `calendar.slotCta`, the featured gig's `time`, `month` and `day`,
  `form.ringText`, testimonials' `ringText`, `stars` and the undrawn reviews' `quote`, `who` and `role` ×2 each and `when` ×3, and
  `footer.ringText`. One slot is not drawn at 768 (`header.badgeText`: the seal is the desktop's). 89 / 79 unhit nodes, and 3 / 1
  *unhit under an overlay*: the seals' rings (pricing's `MOST BOOKED`, the form's and the testimonials' `FIVE-STAR HOSTS` at 1440; pricing's
  alone at 768), each ledgered off.
- **`focus-probe --theme Paperback --layout 2 --width 1440,768 --prime --check`**: **PASS**, **303 controls a width**, 0 failing, 0
  shared-line, no section unprimed.
- **`photo-probe --theme Paperback --layout 2 --width 1440,768`** `--check`, `--check --blank` and `--check --drop`, each its own run:
  all **PASS**. **15 slots and 20 clicks at 1440, 13 and 18 at 768** (`form.photo` and `form.photo2` not drawn there: the 1440 frame alone
  draws them), 0 WRONG / NOT-RESTORED / MISSING / dead spot / blocked / copy; **4 off** through `PHOTO_HEAD` (the media fan's tracks 0 and
  4, the gallery's slots 5 and 6); `--blank` appends 5 (the gallery's first five). No `PHOTO_OFF` row.
- **The tilted cards** (a scratch walk at 1440 and 768: every photo and text node a transform turns, each as a first hover or click on an
  unselected section). **Photos**, four a width, the bio's (−2°), the media fan's side covers (±7°) and the form card's avatar (1.5°): the
  hover box (`photoBox`) at the picture's angle to 0.001° and its bounding rect within 0.01 px of the picture's. The avatar needed a dwell:
  a stepped pointer move onto a 39 px target lands inside the hover handler's 120 ms throttle, a scratch artefact (a click opens it, which
  is photo-probe's test). **Text**, 52 turned nodes a width: **37 open the inline box at the card's angle exactly** (`placeBox`; the header
  1, bio 6, media 2, repertoire 3, pricing 12, map 1, form 11, testimonials 1), its bounding rect within 6.5 px of the node's text's. **A
  control settles that the turn adds nothing**: each slot clicked again with its card's transforms switched off in the page (the layout
  unchanged, the angle 0) gives the same delta to within **0.45 px at 1440 and 0.52 px at 768**, all 37 at each width. The 6.3–6.5 px is
  the pricing card's price line flat as well (top and bottom alike: `inlineBox` sizes the box to the line box, which is shorter than the
  display face's content area the range reports; the script lines' 3–4.5 px the same), so `placeBox` carries `inlineBox`'s own box by the
  card's matrix and nothing more, and inline-probe's sentinel lands under every box. The other 15 open nothing by design: the bio's step numerals 1–3 and the repertoire's rank discs 1–10 (markup) and the form
  card's name and act type (identity copy, section 10).
- `npm run build`: PASS.

## The end-of-pass sweep

1. **One whole-page published check** on setup card 2: Publish → Open, every nav link, the pinned bar, the menu at 768
   and 390, Book now, every control of every section, the wedges against their real neighbours (and with the video
   dropped), a 1920 window, the keyboard.
2. **Setup cards 1, 3 and 4** still render and publish; card 1 is byte-identical.
3. CLAUDE.md (the Paperback paragraph: layout 2 is fitted; the `above` readers; the footer's designs if call 3 took A),
   `notes/templates.md` (*Paperback · layout 2*), each section's `notes/` file, `plans/CONVENTIONS.md` (the pass's
   *Inherited and used*), `plans/README.md` (the row closed).
4. **Refresh the root `index.html` and `published.html`** (CLAUDE.md, *Commands*), the two-build digest (themes 0–5 and
   7–9 zero rows, Paperback `arch=0,2,3` zero rows), and say what the file grew by (from 17,103,889 bytes).

### The sweep — the record (2026-12-16)

*(On `paperback-layout-2` off session 13's `3835145`; `origin/main` fetched first, still `779166e` and an ancestor. Steps 1 and 2 on a
Vite server of the sweep's own (port 5205), steps 2's byte check and 4 on a static server at the repo root (port 8961), each stopped
by its pid. One change to code: the comment over `specAt` (`data.js`), below. The walks are scratch scripts in the job's temporary
folder, not committed.)*

**1. The whole-page published check, setup card 2.** Publish → Open, the tab driven from the opener (`window.open` hooked), at 1440,
768, 390 and 1920. **No console error anywhere** but the YouTube hosts the walk blocks on purpose.
- **The page**: `page-check.mjs Paperback 1`: 0 errors, 0 warnings, 11 sections (the seeded video has no YouTube link, so the
  published page drops it, JP-162); 1440 heights 972 · 856 · 842 · 904 · 807 · 803 · 1000 · 901 · 742 · 878 · 504, 390 888 · 918 ·
  1367 · 655 · 438 · 967 · 700 · 1291 · 682 · 902 · 700; no sideways overflow at 390. The media plays (a real `<audio>`, not paused).
- **Every nav link**: the 1440 bar's nine links, Book now and *Enquire about a date* land on their sections; at 768 and 390 the
  hero's `Menu` opens ten (Book now and nine links), each lands **within 0.5 px of the pinned bar's foot** and closes the menu. The
  in-page links land too: the bio's *See pricing*, pricing's *Enquire about this set*, the calendar's tabs and row arrows, the
  testimonials' Book now, and the footer's eight links and Book now.
- **The pinned bar**: at the top it is `inert` and hidden; scrolled, it shows, and `scroll-padding-top` is its height (78.95 / 72.55 /
  51.72). At 1440 its nine links and Book now each land within 0.5 px of its foot; at 768 and 390 its `Menu` opens nine links
  (`aria-expanded`, the pill reading `Close`), each lands and closes it, and its Book now lands the form. **JP-252 holds**: tabbing
  through its controls never scrolls the page.
- **The wedges against their real neighbours** (the DOM read and pictures, at 390, 768, 1440 and 1920): with the video dropped the
  media's is white (deep right), the repertoire's lilac `#9982DE` (deep right), the gallery's pink with the blob (deep left) and
  pricing's white (deep right), each the colour of the section above, 56 / 31 / 19 tall and the window's full width. With the video
  played (YouTube links in its rows) the video's is lilac (deep left) and the repertoire's white (deep right), the rest unchanged. No
  other section draws one.
- **1920**: no sideways overflow; every root spans the window; the hero's squiggle and the footer's wave run edge to edge while the
  bar, the cards and every stage keep the 1440 column; the pinned bar centres the 1440 bar.
- **Every control of every section**, by real clicks at 1440 and 390:
  - the media's list rows play, switch and pause, and its fan cards play;
  - the repertoire's chips filter (*Wedding* → 8), its search finds (`Vale` → 1) and empties (*No songs match that.*), its pager pages;
  - the gallery's tiles change the large photo, and the viewer opens on the picked photo, wraps both ways, takes ArrowRight, and
    closes on Escape, on the backdrop and on Close, restoring the page's overflow;
  - pricing's pills switch the package (the seal on the featured one alone);
  - the calendar's rows pick and unpick (the cue back to the first row), and their arrows land the form;
  - the map's venues pick, its zoom steps 1.25 · 1.5625 and back, and a pin features its gig;
  - the form refuses an empty email (the pink ring, `aria-invalid`, focus), and a filled one builds
    `mailto:bookings@kaimercer.co.uk?subject=Enquiry&body=Event date: … / Event type: … / Your email: …`, then shows the sent panel,
    whose *Write another* restores the boxes with their values;
  - the testimonials' tiles switch the quote;
  - the video's stage and each of its rows mount a `youtube-nocookie.com/embed/<id>` player.
- **A long page** (12 gigs, 30 songs, patched into the editor's state before publishing): the map pages in three, each page featuring its
  first gig, and the list holds its tallest page (963 at 1440, 1334.7 at 390); the repertoire pages in three.
- **The keyboard**:
  - 78 tab stops at 1440, 62 at 768 and 52 at 390, every one ringed, in page order (the header, bio, repertoire, gallery, pricing,
    calendar, map, form, testimonials, footer, then the pinned bar);
  - Enter and Space work the repertoire's chips and pager, the gallery's tile and viewer, pricing's pills, the calendar's rows, the
    map's venues and zoom, and the review tiles;
  - at 768 and 390, Enter on `Menu` opens the menu with focus on `Close`, its links ring in ink, and Escape closes it and returns
    focus to `Menu`.

**2. Setup cards 1, 3 and 4** render and publish (`page-check.mjs Paperback 0,2,3`: 0 errors; the only warnings are headless
Chrome's WebGL, from the real map). **Card 1 is byte-identical**: the two-build digest's `CARD=0` walk, 31 files a side, zero differ,
Paperback's included.

**3. The docs.**
- CLAUDE.md:
  - the Paperback paragraph: layouts 1 and 2 designed, row 1 of `SCHEMES_OF.Paperback`, the caps, and a new *Layout 2* passage
    (twelve trees, seats, the five wedges off `above` / `aboveArch`, the look, seeds, the bar, the footer's *Statement*, no new
    photograph);
  - the sticky-nav bullet (Paperback's design 1 fitted, `navModeDefault` *Follow my sections* there);
  - the header-bar bullet (layout 2's bar);
  - the video in *Layout folding* (a Paperback video at layouts 1 and 2 is `PaperbackVideo2`);
  - the Preview bullet and the `s.live` list (Paperback layout 2's gallery viewer beside layout 3's);
  - the `.hv-focus` list and the accessibility line (layout 2's keyboard reach);
  - the three probe records (`inline-probe`, `photo-probe`, `focus-probe`);
  - the root `index.html` line.
- `notes/templates.md`: the Paperback paragraph's stale *Only layout 1 is designed*, its `opsz` note, the caps paragraph (`specAt`, the
  footer's two designs), and a new *Paperback · layout 2* with *Paperback · layout 2 · The header*. The header has no notes file; the
  other eleven sections' notes already carried their *Paperback · layout 2* entries, and none waited on the sweep; the ten *Paperback
  layouts 2–4: the caps* entries now say layout 2's rows are superseded by them. `notes/nav.md`: *Minimal* at designs 1 and 2, Paperback's
  design 1 excepted.
- `plans/CONVENTIONS.md`: group **K** (thirteen rows), its preamble paragraph and the decorative-language line; this plan's *Inherited
  and used*.
- `plans/README.md`: the layout-2 row and its tree line closed.
- **The `specAt` comment** (`data.js`, the one source change), which said Paperback no longer reaches the fallback: it now says Paperback
  reaches it only for the 15 specs session 13 counted, on seats it never draws (re-counted at the sweep: the same 15).

**4. The refresh.** `npm run build` and `npm run build:standalone`: clean (the usual chunk-size warning). The two-build digest
(`build-digest.mjs` in a scratch copy that waits until two reads 600 ms apart agree, the four walks one after another, root
`index.html?v=old` against `source/dist-standalone/index.html` from one origin):
- **`CARD=0`, `2`, `3`** (setup cards 1, 3 and 4): 31 files a side each (ten templates at three widths, and the modal's card counts),
  **zero differ**. So **themes 0–5 and 7–9: zero rows, and Paperback `arch=0, 2, 3`: zero rows**.
- **`CARD=1`** (setup card 2): three files differ, **Paperback's desktop, tablet and mobile and nothing else**: the layout-2 page, 12
  roots a width, 939 / 873 / 787 rows against the placeholder's 679 / 675 / 684. The other nine templates: zero rows.
- No walk needed the settle loop's cap (`UNSETTLED` 0 in all eight), and the modal offered four cards on all ten templates on both sides.

Then `cp source/dist-standalone/index.html index.html` and `cp source/public/published.html published.html` (unchanged: `cmp` equal
before the copy). **The root `index.html` is 17,253,013 bytes, 149,124 more than the 17,103,889 Midcentury's sweep left** (CLAUDE.md's
line updated). **The shipped file, published**: setup card 2 from the served root opens `/published.html` (its
`encore-published` marker present) with 11 sections at 1440, 768, 390 and 1920, the heights of step 1, no sideways overflow, the
media's, repertoire's and pricing's wedges white, lilac and white; every one of the bar's eleven links lands 78.5–79.3 px down, at the
pinned bar's foot, and the pinned bar shows once scrolled. No console error.

**For the user** (seen at the sweep, none changed):
1. **`1 songs`.** Layout 2's count beside `Repertoire` follows a chip or the search, and one match reads `1 songs · requests welcome`:
   `vm.repCounts` has no singular. The other templates' live count heads are built the same way (`vm.repCountTitles`, through
   `repCountWord`: Headliner's reads `37 Songs → 18 → 7`, so one match would read `1 Songs`), while this pass's own map foot does say
   `1 pin` (`mapFootOf`). A
   singular here alone, or on every template, is your call; either way the inline and focus probes would want a re-run.
2. **The gallery viewer's Escape leaves focus on the page's `<body>`**, not on the tile or label that opened it: the shared viewer recipe
   (layout 3's, every template), so a keyboard user starts again from the top.
3. **The map's `Venue link`** stays a pointer-cursor span that links nowhere while the featured gig has no address (section 9's open call
   16): the published walk met it on the seeded page. **Closed by JP-302 (2026-12-23): without a link the published page does not draw it; the canvas does.**
4. **The media's fan cards and list rows take no keyboard** (no tab stop), as every template's media player; the pass did not ask.
5. **The keyboard reach the sections gave on their own**: the gallery's disc, label and tiles (section 6), pricing's plan pills (7), the
   calendar's open rows (8), the map's venue rows and zoom discs (9) and the form submit's ink ring (10) were each the section's decision,
   not asked (their *Open calls*), where Midcentury asked each. The sweep wrote them into CLAUDE.md's accessibility line, marked *not
   asked*; keep, or take any back.

## Open questions

1. The nested `Device = Mobile` nodes inside the desktop master: leaks or intent, per section. *(Still open: each section
   decides its own at step 2.)*
2. Inter's 41 runs: which sites, and whether Paperback's layout 2 sets them in Inter or in Figtree. *Answered in session 0:
   they are glyph runs Figtree lacks (`▶︎`, `✓`, `⚡︎`, `↗︎`: the play and tick discs, the bolt, the pills' arrow); the
   `+` disc is Figtree's own. Inter is already loaded in `index.html` and `preview.html`, so a site names Inter for that
   glyph alone, as the frame does. No new font entry.* **Corrected in section 1:** Google serves Inter in subsets, and
   none of them holds `▶ ✓ ⚡ ↗ ● ★ ✦` (the latin range stops at `↑` / `↓`, U+2191 / U+2193; read off the `unicode-range`s
   of the `css2?family=Inter` sheet), so a site that names Inter draws another face's glyph: the header's first `↗︎` came out
   thin and long. **Each section draws these glyphs as shapes** (*Conventions*, *Settled in section 1*): `PaperbackArrow2`
   for `↗︎`, a disc for `●`; still no new font entry.
3. The media's squiggle vector is `#F8158F` paint on a lilac ground: its opacity / blend mode. *Answered in session 0:
   10 % opacity, normal blend. It is the hero's curve (`PaperbackSquiggle`), and the 390 media has none.*
4. The 390 media's three blocks: one section with three stages, or one stage (they are one `media` section). *(Still open:
   section 3's call. The walk confirmed three lilac blocks at 390 and, at 768, three lilac containers in Frame 11.)*
   *Answered in section 3: one stage. The three blocks share the band, so the stage stacks the head, the fan and the list,
   the blocks' own insets as its gaps; 768 and 390 land within 0.3 frame px of their frames.*

## Conventions

### Seen at planning time, per section

*(Each section writes its verdict here before code.)*

The planning walk (2026-12-14), one `use_figma` call per master: descend single-child containers to the block list;
per block its `fills`, `explicitVariableModes` (collections resolved with `getVariableCollectionByIdAsync`), padding,
the first nine children (id, name, type, x, y, w, h, fills, rotation), the `:margin` wrapper's inner child, and over
`findAll` the distinct nested modes, effects (`type(dx,dy,r)colour`) and the count of rotated nodes. Every block's own
mode list came back empty.

**Session 0's walk (2026-12-14) confirmed every block's ground at all three widths**, so the seats below are read, not
guessed:

| Block | Ground | Seat (`SCHEMES_OF.Paperback[1]`) |
|---|---|---|
| header, bio, video, gallery, calendar | white `#FFFFFF` | 2 |
| media | lilac `#9982DE` (768: three lilac containers in Frame 11; 390: three lilac blocks) | 6 |
| repertoire, map | pink `#F8158F` | 5 |
| pricing, footer | indigo `#3B308F` | 3 |
| form | the `:margin` wrapper pink `#F8158F` round a yellow `#FAED8F` card, radius 68 / 40 / 32 | 5 |
| testimonials | pale yellow `#FAED8F` | the theme's own (Scheme 1) |

Nested cards: yellow `#FAED8F` is `s.onScheme[1]` (or `[9]`), cyan `#A4F6F8` is Scheme 2's `box3`, blush `#FFDBFD` Scheme
2's `box2`, indigo `[3]`, the lilac disc `[6]`. Two are named literals: the testimonials' back tile `#CDC275`, and the
wave and sparkle yellow `#FFD24A` (Scheme 9's `box2`; an art default in `paperbackArt.jsx`). **The wedges** are `Icon`
frames at (0, −1) in the lower block; the thin end is 3/110 of the height at every width. Their fills: media white (deep
on the right), video lilac (deep left), repertoire white (right), gallery pink (left, with a `blobIndigo` fragment in
`#4A3FA3`), pricing white (right). **The squiggles** (the hero at three widths, the media at 1440 and 768) are layout
1's `PAPERBACK_WAVES` curve: its first point maps within 0.15 px on all five vectors. **The footer's wave** is `#FFD24A`
under an 18 % `Icon` at the footer's foot, one path per width (over the indigo it blends to about `#5E4D83`, the
"lilac wave" of the planning read). **Shadows** are hard offsets with no blur:
- pills 0/4 in ink;
- cards 8/8 at 1440 in ink or pink, 6.02–6.9 at 768, 5.21–5.6 at 390;
- the repertoire's rows 5 / 4.22 / 3.5 in ink;
- the media card 5.82 / 6.9 / 5.6 in pink.

The bio's photograph has the one soft shadow: 0/12, blur 28, 18 % at 1440; 0/10.3 blur 24.1 at 768; 0/8.4 blur 19.6 at 390.
Its three cards have the usual 0/4 ink.

#### Section 1 — the header (2026-12-14)

**Verdict: an own tree, `PaperbackHero2`**, hookless, picked in `HeaderRoot`'s `Hero` choice on `s.v1 && s.paperback` (not
at `HeaderV1`'s head: `PinnedCentred` renders `HeaderV1` with `render` for the pinned bar). The root bleeds as layout 1's does
(`bleed` widened; the stage is inset by `s.surplus` itself), so the squiggle and its fade reach the window's edges while the
bar and the cards keep the 1440 column. **Not a `PAPER2_STAGES` entry** for that reason.

Read off the three nodes (`get_metadata`, `get_design_context`, `get_variable_defs`, one `use_figma` walk): **no
`explicitVariableModes` anywhere under the three headers, no instance, no `Device` node**. Corrections to the planning row:
- the cards' radius is **32 / 28 / 20** (1440 / 768 / 390), not 24; the photograph's keyline is **3 px** ink at every width;
- the seal turns **+12° in CSS** (Figma's −12): a 110 box, a `#FFD24A` disc 106.7 across with a 1.75 ink stroke, a white
  inner disc of 55 (1.75 ink), a `#FFD24A` star 27.5 × 26.13 at (41.25, 40.7) with a 1.25 ink stroke, and the ring
  `MOST BOOKED • MOST BOOKED •` in Figtree Bold 9 (22 glyphs, their centres on r 44.55; the frame's capitals, not the field's);
  its centre (299.76, 82) inside the photo card. Layout 1's pricing badge is the same artwork in a 128 box;
- the bar's five links are `About · Tracks · Media · Shows · Pricing` in plain Figtree Bold 15 (not pills), between the
  wordmark (Bricolage ExtraBold 26, −0.035em) and the yellow `Book now ↗` (`#FAED8F`, label and arrow indigo `#3B308F`, 0/4
  ink); at 768 `About · Tracks · Shows` at 13 (wordmark 22); at 390 the wordmark at 19 and the outlined `Menu` pill (1 px ink,
  Figtree Bold 11, 51.94 × 26.76);
- the speaker is layout 1's `speaker` at 0.35 (1.5 stroke) at desktop alone, at (264.4, 49.16) in the cyan card; the 768
  and 390 cards draw none. The name card's sparkle is `PaperbackSparkle` in `#FFD24A` (56 / 37.8 / 34.48; strokes 2.75 /
  2 / 1.75, the component's 5 %).

The numbers (frame px; `PAPER2_HEADER`):

| | 1440 | 768 | 390 |
|---|---|---|---|
| block · inner · foot pad | 972 · 900 · 72 | 1080 · 1024 · 56 | 888 · ~843 · ~45 |
| content padding (x / y), gap | 49 / 44, 18 | 26 / 37.8, 15.5 | 23.52 / 30.184, 12.348 |
| bar height | 46 | 39.59 | 26.76 (the `Menu` pill) |
| grid | 3 cols 1.69fr / 1.25fr / 1fr, gap 16; rows 366 · 366 | 2 cols, gap 13.8; rows 360.34 · 252.69 · 252.69 | 2 cols, gap 10.976; rows 283.07 · 219.41 · 219.41 |
| name card | col 1, rows 1–2; p 36, gap 16 | cols 1–2, row 1; p 31, gap 13.8 | cols 1–2, row 1; p 24.696, gap 10.976 |
| pill (avail) | h 26.3, px 12, Figtree Bold 13, cyan | 22.7, 10.3, 11 | 19.6, 8.232, 10 |
| name | 128, lh 0.9 | 96 | 59, lh 0.897 |
| subtitle | Figtree SemiBold 17 / 1.5, w 490 | 15 / 1.46 | 13 / 1.47 |
| Enquire pill | pink, min-h 46, px 20, 15, 0/4 ink | 39.59, 17.2, 13 | 37.24, 13.72, 12, 0/3.92 |
| photo card | col 2, rows 1–2 | col 1, rows 2–3 | col 1, rows 2–3 |
| yellow / cyan cards | col 3, rows 1 / 2; p 26, gap 10 | col 2, rows 2 / 3; p 22.4, gap 8.6 | col 2; p 17.836, gap 7.84 |
| `hello!` | Caveat 40, pink, −4° | 34 | 27 |
| card title / body | 30 lh 1 · Figtree SemiBold 15 / 1.5 | 26 · 13 / 1.488 | 21 · 12 / 1.47 |
| squiggle box · fade | `PAPER2_SQUIGGLE.hero` · 219 (to white at 92 %) | · 150 | · 110 |

**The 390 bar under call 2 A**: Book now is kept where the frame draws none, at the `Menu` pill's size (26.76 tall, Figtree Bold
11, 9.8 a side), so the bar keeps the frame's height and the block its 888. **The heights are content's**: the rows are
`minmax(<frame>, auto)`, so a wrapped name grows its card and the block; only the squiggle-and-fade layer clips. With the seeds
the block is 972 (797.04 on the canvas) / 1080 / 888, so session 0's `vm.heroH` (1080 / 888) is gone: nothing reads it at
design 1.

**Records the advisor flagged** (to keep the rest of Paperback layout 2 straight): `centredNavFit` writes `vm.navBar` at
design 1 for every template and `barIsInline` reads it, so Paperback's design 1 takes its own fit key instead; the open menu
reads `menuColours` (white on white with layout 1's white link pills), so it needs a look of its own; `avatar` has no `in`
and this frame draws no portrait; `cta2` (Listen) reaches design 1 through `'*'`; `defSeed` reads its theme table at design 0
alone; `bookingNote` persists in `c`, so `hello!` is a key of its own; `themedNavLabel` takes no design, so `Tracks` would
also rename the footer's link (kept `Top Tracks`).

**Built and proved (2026-12-14).** `PaperbackHero2`, `PaperbackBar2`, `PaperbackPill2`, `PaperbackArrow2`, `PaperbackMenuPill`
and `PaperbackSeal2` (*Conventions*, *Settled in section 1*). By `getBoundingClientRect()` in the harness, every frame position
lands within 1.2 px at all three widths (the name at 161 / 124.7 in the frames, 160.3 / 124.5 drawn; `Book now` 1281.69 /
1281.1; the seal's centre (926.76, 190) / (926.0, 189.8); the arrows' ink on the frames' render bounds), and the block is
972 (796.5 on the canvas) / 1080 / 888.1. The name breaks after its first word at every width (`Title`'s rule; `TITLE_SITES`
`il` 0), as the frames set `Kai` over `Mercer` even at 768.
- **The published tab** (setup card 2 → Publish → Open): at 1920 the block is 971.4 with the bar, cards and name in the 1440
  column and the squiggle edge to edge; 1440, 1300 (zoomed), 768 and 390 as the harness. The pinned bar is the bar's row on the
  white band at every width (links at desktop, `Menu` narrow); opened at 768 and 390 its pill says `Close` (`aria-expanded`),
  the outlined pills hang under the band, Tab reaches Book now, Escape closes and returns focus to `Menu`. At 390 Tab runs
  `Menu` → Book now → Enquire; Enter opens the hero's menu with focus on `Close`, Escape closes it; its `About` lands the bio
  at the pinned bar's foot (52). A 66-character name gives the desktop links up for the `Menu` pill, which opens the panel
  live, `Close` in `Menu`'s seat (0.3 px) and Book now still; the cut name (`…`) clears both pills at 390, with a 16-character
  Book now too. The seal's ring turns about the disc's centre (a glyph at r 36.50 through four samples), `static` stops it,
  `hidden` drops it, emptied it is a bare ring. No console error anywhere.
- **Probes**: `reach.mjs 6` (three probes added: `availability`, `faceNote`, `placeBody`) moves exactly the design-1 `in` rows
  (availability, subtitle, location, heroCta, faceNote, faceTitle, faceBody, placeBody; badgeMode and badgeText at desktop
  alone) and none of avatar, cardLine, cta2, kicker, tags, bookingNote or brandTag. `limits.mjs header --themes=6 --designs=1`
  (with `--extra-lines=location`), `--check`: 0 fail; `--seeds`: 0 over; title `--sweep` 80, open. `inline-probe --check` PASS
  (11 slots hit at 1440, 10 at 768, 0 failing, 0 dead click; `badgeText` is hit through the seal at 1440 and not drawn at 768,
  so its session-0 ledger row was dropped); `photo-probe` `--check`, `--blank`, `--drop` PASS (1 slot, 2 clicks a width);
  `focus-probe --prime --check` PASS (13 controls a width). `npm run build` clean.
- **Two-server digest** (session 0's commit on a scratch worktree): canvas 6 of 1,470 files differ, `&live=1` 6 of 1,470 (run one
  side at a time), the header with `&live=1&stuck=open` 6 of 180 — each time Paperback's header at `arch=1` and `arch=5` (design
  1) at three widths, and nothing else: themes 0–5 and 7–9 zero rows, Paperback `arch=0,2,3,4` zero rows.
- **The caps redone at index 1**: availability 55, subtitle 95, location 30 (two lines), heroCta 42, faceNote 13, faceTitle 19,
  faceBody 108, placeBody 153, badgeText 30; title 80 and cta1 16 hold.
- **Noted, not changed**: the sidebar's layout picker caps every thumbnail at 210 px (`autoMax`), so *Side by side* (797 on the
  canvas) is cut at its foot there, as every hero past 614 is; setup card 2 shows it whole.

#### Section 2 — the bio (2026-12-14)

**Verdict: an own tree, `PaperbackBio2`**, hookless, at `Bio`'s head on `s.v1 && s.paperback` (as layout 1's `PaperbackBio` stands on
`s.v0`). Nothing of Lime's layout-2 *Feature card* (prose, tag pill, credit row, portrait card) is in the frame. A `PAPER2_STAGES` entry:
the root is the stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context`, `get_variable_defs`, one `use_figma` walk with render bounds). Corrections
and additions to the planning row:
- **The photograph** is a white card: an 8 / 6 / 5 px white inside stroke, radius 28 / 24 / 20, **−2° in CSS at every width** (Figma's
  +2), on the page's one soft shadow (0/12 r28, 0/10.3 r24.1, 0/8.4 r19.6, all `#0B0B0B` at 18 %). It is 545 × 664 at 1440 (the image
  648 tall), 716 × 786 at 768 (774) and 342 × 296 at 390 (286): **landscape at 390**.
- **The three cards have no keyline**: cyan `#A4F6F8` (`s.onScheme[2].box3`), blush `#FFDBFD` (`[2].box2`) and yellow `#FAED8F`
  (`[1].bg`), radius **20 / 20 / 16**, each on a 0/4 ink offset at every width (not scaled at 390). CSS tilts **−1.5° / +1° / −1°** at 1440
  and 768 (Figma 1.5 / −1 / 1); **upright at 390**, stacked. Inside: an ink disc 36 / 31 / 26 (the import's 36.93 and 36.62 are the
  turned bounding boxes of 36) with the number in Figtree Bold 15 / 13 / 12 white; the title in Bricolage ExtraBold 26 / 22 / 18 at
  −0.035em (768 −0.036em), line-height `normal`; the line in Figtree SemiBold 14 / 12 / 11 at 1.5 / 1.5 / 1.568. Padding 20 / 17.2 / 14,
  gap 8. **At 1440 the line stands at the card's foot** (the card is 378 tall, the line in a `justify-end` box); at 768 and 390 it
  follows the title. The cards' heights are 378 / 144.375 / 109, which this tree reads as `min-height`s, so a longer line grows them.
- **The heading** is Bricolage ExtraBold **56 / 48 / 39**, line-height 0.9 / 0.904 / 0.905, −0.035em: one line at 1440 and 768, and at 390
  a **273.74 box** (the import's fixed width), which breaks it `One DJ, three` / `kinds of night.` and leaves the sparkle its seat on the
  right. **The desktop heading carries the one nested `Device = Mobile` mode** (open question 1): its text style is `display-lg` 90, and
  the mode resolves it to 56. **Intent, not a leak**: the node renders 56, and 56 / 48 / 39 is a coherent ramp (90 would wrap it in the
  773 column). No other nested mode in the three blocks.
- **The pill** is `PaperbackPill2`, pink `#F8158F` on a 0/4 ink offset: 46 / 20 / 15 / 10 at 1440 and 39.59 / 17.2 / 13 / 8.6 at 768 (the
  header's `cta` boxes), **38 / 14 / 12 / 7 at 390** (not the header's 37.24); its `↗︎` ink lands on `PaperbackArrow2`'s 0.559em.
- **The art is layout 1's, no new vector**: the 1440 sparkle is `PaperbackSparkle` in pink (56 at (1312, 77.03), its 2.75 stroke the
  component's 5 %); the vinyl is `vinyl` at 0.8 (104, CSS +10°, its centre (1330.40, 744.09); stroke 2.08 against the frame's 2); the
  curved arrow is `arrowIndigo` at 64/60 centred in a 120 × 64 box (30.566 = 27.4 × 1.0667 + 1.33; stroke 2.24 against 2.25), CSS +8°,
  its box's centre (693.59, 134.72). **768 draws no art. 390 draws the sparkle alone** (35.19 at (321.42, 391.72)). The arrow (1440) and
  the sparkle (390) hang off the heading's box, so a wrapped heading or an emptied pill moves them with it; the 1440 sparkle stands off
  the stage's top and the vinyl off its foot.
- **Layout**: 1440 is a row, 49 in, 96 above and below, 24 apart: the photograph column 545 wide (the card centred in it) and the right
  column (773) centring heading → 16 → the cards (three equal tracks, 24 apart) → 16 → the pill. 768 stacks the photograph and the
  column 34.4 apart, 26 in and 77 above and below (gaps 13.8 inside, the cards 16 apart); 390 the same at 24 / 58, 28 apart (gaps 11.2,
  the cards 9.8 apart). Heights with the seeds: 856 / 1229 / 918.
- **No tape, no blob, no badge** (the vinyl is a doodle, not the bio's `badgeMode` badge, which is not read at design 1).

#### Section 3 — the media (2026-12-14)

**Verdict: an own tree, `PaperbackMedia2`**, on `s.v1 && s.paperback`, standing in `Media` after the hooks and the seam (it has state:
`cur`, the `<audio>`), beside the `s.v0` own trees. Nothing of Lime's layout-2 *Card fan* block is drawn (its fan of five, its list
of discs); the seam's player, `goTo` / `toggle` / `onPick` and the carousel's seats are reused. A `PAPER2_STAGES` entry: the root is
the stage, `vm.pad = '0px <surplus>'`. **Open question 4 (the narrow frames' three blocks) is settled as one stage**: 768's `Frame 11`
and 390's three nodes are one lilac column (head, fan and bar, list) whose blocks' insets become the gaps; nothing in them differs
from one block but the import's seams.

Read off the five nodes (`get_metadata`, `get_design_context`, `get_variable_defs`, screenshots). Corrections and additions to the
planning row:
- **The band** is Scheme 6, lilac `#9982DE` (`SCHEMES_OF.Paperback[1].media`), its ink `#0B0B0B`; the nested white card binds
  `scheme/5/text2` (ink) and the yellow disc `scheme/9/bg` `#FAED8F`; the pinks are `sem/inactive/bg` and `sem/tag/6/bg`, `#F8158F`. The
  squiggle is `PAPER2_SQUIGGLE.media` at 10 % (session 0), at 1440 and 768; 390 draws none. The wedge is `PaperbackWedge`, deep right, 56 /
  31 / 19 tall at (0, −1), in `vm.seamAbove`.
- **1440 is two columns** (659 each, 49 in, 72 above and below the row after a 49 head inset, 24 apart, `items-end`). The left column:
  the eyebrow `✦ top tracks` (Caveat Bold 26, lh 1.1, ink at 85 %, −2° in CSS, a 29 box), 18, the heading `Five worth your ear` (Bricolage
  ExtraBold 72, lh 0.95, −0.035em, no full stop), 28, then the fan and the bar in a 648.04 block (26.27 / 25.85 in, 11.73 apart). The
  right column, 27.28 in, 11.19 apart: the list's head and five rows.
- **The fan is three cards, not five**: the middle 203.19 square (2.75 ink keyline, radius 24) with the pink play disc (51.98, 2.75
  keyline, a 0 / 3.78 ink offset, a white `▶︎` 19) at its centre; the side cards 181.42 wide (2.5 keyline, radius 20), CSS −7° / +7°,
  their centres 144.29 either side and 18.87 lower, painted under the middle one. 768: middle 309.57 (4.18 keyline, radius 36, disc 79.19
  on 0 / 5.76), sides 276.40 (3.86, radius 30.85) about 220 either side; 390: middle 235.2 (3.25, radius 20, disc 50.4 on 0 / 4.48), sides
  210 (3, radius 20) 166 either side and 17.8 lower, **the side cards running off the page** (their centres at x 5 and 337).
- **The bar** is a white card (2.5 / 3 / 3 ink keyline, radius 20 / 24 / 20) on a **pink** hard offset 5.82 / 6.9 / 5.6, padded 13.08 /
  15.5 / 12.6: a grid `1fr 2.91fr 46.41` at 1440 (`1fr 2.99fr 54.75` at 768) of the chip `● Featured` (Figtree Bold 8 / 10 / 10, pink),
  the track (Bricolage ExtraBold 17 / 21 / 17, −0.036em, one line) and the byline `Kai Mercer · Single` (Figtree Bold 9 / 10 / 10 at
  75 %); the progress track (white, 1.75 / 2 ink keyline, 10.13 / 12 tall, a pink fill at 33.7 %, a yellow knob 16 / 19 wide with an ink
  keyline); the clock `1:38 / 4:55` (Figtree Bold 9 / 11 / 10). **390 draws no progress track** (an empty 114.31 seat), only the chip
  column and the clock.
- **The list's head**: a four-point sparkle (20.03 / 18.01 / 15.96) and `● popular` (Caveat Bold 19 / 24 / 20, −2°) over `Top tracks`
  (Bricolage ExtraBold 35 / 44 / 37, −0.035em), and on the right, foot-aligned, `5 featured / 5 max` (Figtree Bold 8 / 10 / 10 at 80 %).
- **The rows** (min 95.27 / 121.15 / 97.54 tall, an ink rule 1.44 / 1.84 / 1.91 under each, 4.33 / 5.51 / 5.74 apart): the numeral in an
  80.84 / 102.79 / 87.02 box (Bricolage ExtraBold 43 / 55 / 47; row 01 full ink, 02–05 at 35 %), the title (22 / 28 / 24, one line at
  1440 and 768, **wrapping at 390**) over the release (Figtree Bold 8 / 10 / 10 at 75 %), the time (Figtree Bold 9 / 12 / 11), and a disc
  29.59 / 37.63 / 32.51 (row 01 pink with a white `▶︎` on an ink offset, the others yellow, no offset). **The frame lights row 01 while
  the bar names track 03**, which is the seam's canvas picture today (the fan rests on its middle seat, the list on `at`).
- **The frame's titles differ by width**: 1440 and 768 print `Late Lights (Original Mix)` and `Slow Burn (Edit)`, 390 `Late Lights` and
  `Slow Burn` (the bar says `Slow Burn (Edit)` at all three).
- **Art**: `PaperbackSparkle` in yellow (50.79 / 60.19 / 49) and white (36.28 / 43 / 35) at the fan's corners; the vinyl at the list's
  top right (80.98 / 102.97, CSS +12°; 390 none), which session 0 matched to `vinyl` + `vinylBurst` at the 68 box. `✦` and `●` are
  glyphs Caveat lacks (the frames' renders are a fallback's solid star and disc), so they are drawn: the `✦` a solid four-point star,
  the `●` section 1's disc.
- Heights: 842.25 / 1765.95 / 1367.4.

#### Section 4 — the video (2026-12-15)

**Verdict: an own tree, `PaperbackVideo2`**, on `s.v1 && s.paperback`, standing in `Video` after its hooks (`cur`, `play`) and the
shared `at` / `now` / `playing` / `out` / `startable` / `playsHere`, which it takes in `g` as the media takes `m`. Nothing of the shared
*Dashboard player* tree is drawn (its panel, its 2 × 3 narrow grid, its ringed thumbnail); the iframe, the link-out and the keyboard arms
are the seam's. A `PAPER2_STAGES` entry; the root is the stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context`, `get_variable_defs`, one `use_figma` walk of paints, effects, text runs and
modes, screenshots). Corrections and additions to the planning row:
- **The band** is white (Scheme 2) at all three widths; its ink `scheme/5/text2` `#0B0B0B`. The wedge is the lilac `#9982DE` vector
  (`208:63918` · `208:8692` · `208:12700`), 56 / 31 / 19 at (0, −1), **deep on the left** (`PaperbackWedge deep="left"`), in `vm.seamAbove`.
  The content stands under the wedge's box: the block's own top is 60 / 34 / 20, then the column's 96 / 77 / 58 inset.
- **1440 is two columns**, 49 in, 24 apart, both 710 tall: the player column (flex, 886.69) and the list (431.31). **768 and 390 are one
  column**, 26 / 24 in: the player block, then 25.8 / 21, then the list. Heights 962 / 1085.78 / 1128.
- **The player** is a 3 px ink keyline (inside) round the picture, radius 28 / 24 / 20, its inner box **880.69 × 636 / 710 × 578.39 /
  336 × 593.73**: 1.385, 1.228 and 0.566 wide to tall, so **not 16:9** (a portrait card at 390). The picture is a centred cover. At its centre
  a pink `sem/inactive/bg` disc, 84 / 72 / 59, with a 3 px ink keyline and a hard 0 / 4 ink drop, holding a white `▶︎` (Inter 30 / 26 / 21,
  which Google's subset lacks: drawn, as the media's). At its foot a scrim (`#000` 80 % at the foot to 0 at the top), 70.38 / 60.53 / 51.2
  tall, padded 40 / 34.4 / 28 above, 16 / 13.8 / 11.2 below and 22 / 18.9 / 15.4 a side, 14 / 12 / 9.8 apart: `02:05` (Figtree Bold 12 /
  10 / 10, white), the track (a 2 px white keyline, 14.38 / 12.33 / 9.8 tall, a pink fill at 52 % and a yellow `scheme/9/bg` knob 22 / 19 /
  15 on a 2 px ink keyline), `03:57`, `HD ⛶`. `⛶` is a glyph no loaded face holds: drawn.
- **The artist row** under the player (14 / 12 / 9.8 apart, the row's own gap the same): an avatar disc 54 / 46.38 / 37.8 (a 3 px ink
  keyline round the picture), then the title `Late Lights — music video` (Bricolage ExtraBold 28 / 24 / 20, lh 1 / 1.004 / 0.98, −0.035em)
  over the byline `Kai Mercer ✔︎ · 22.7K followers · 8.1K views` (**Figtree Bold** 12 / 10 / 10 at 80 %, the `✔︎` Inter Bold: drawn; the
  design context's *Archivo* is a substitution artifact, the walk reads Figtree), and on the right at 1440 and 768 a pink `Follow ↗` pill
  (Figtree Bold 15 / 13, min 46 / 39.59 tall, 20 / 17.2 a side, 10 / 8.6 apart, a 0 / 4 ink drop: `PaperbackPill2`'s shape). **390 draws
  no Follow.**
- **The list's head**: `Top music video` (Bricolage ExtraBold 28 / 24 / 20, lh 0.98, −0.035em) and, foot-aligned on the right, `View all ›`
  (Figtree Bold 13 / 11 / 10, its box padded 10.19 / 10 / 7 above); then a 2 px ink rule; 12 / 10.3 / 8.4 apart.
- **The rows**: 1440 four, one column, 12 apart; **768 four in a 2 × 2 grid** (20 by 20); **390 three**, 8.4 apart. Each is a grid of the
  thumbnail and a text column, 14 / 12 / 9.8 apart: the thumbnail **163.89 × 155.14 / 125 × 81.5 / 129.94 × 89.5** (a 3 px ink keyline,
  radius 18 / 16 / 12), a square pink badge `03:50` 10 / 8.59 / 7 in (Figtree Bold 11 / 9 / 9 white, padded 4 / 3.4 / 3 by 8 / 6.9 / 5.6,
  min 26 / 24.8 / 24 tall); the text column centred: the title (Bricolage ExtraBold 20 / 17 / 14, lh 1.1, −0.035em; one line in every
  frame), the release `Hidden Sessions` / `Single` / `Single` / `Live` (Figtree Bold 12 / 10 / 10 at 80 %), the views `25K views · 4 weeks
  ago` (Figtree SemiBold 12 / 10 / 10 at 70 %), 6 apart.
- **The frame's rows are the sample list's first four titles** (`VIDEOS`: `Manchester at 3am`, `Disco Maghreb (edit)`, `Slow Burn`,
  `Echo & The Floor`; the fourth's release is `Live` where `VIDEOS` says `Live set`). **The stage's video is none of them**: the frame plays
  `Late Lights — music video` and lists four others, where the seam's stage is the list's current row.
- **Art**: one yellow sparkle at 1440 alone, `#FFD24A` on a 2.75 ink stroke, 54 square, 123.39 from the right and 16.02 under the block's
  top (`PaperbackSparkle`).
- **Photography** (session 0's matches, by eye): the stage the bio shot, the avatar the avatar, the thumbnails hero, viewer, shot-1 and
  shot-2. Each width re-crops them (distinct hashes per width).
- **Open question 1**: the six `Device = Mobile` nodes in the desktop video are the text wrappers of the stage's title, the list's heading
  and the four row titles; the drawn sizes are their own (28 / 28 / 20), so nothing leaks into what is drawn.

#### Section 5 — the repertoire (2026-12-15)

**Verdict: an own tree, `PaperbackRepertoire2`**, on `s.v1 && s.paperback`, standing in `Repertoire`'s layout-2 seam after its
computations (`active`, `filtered`, `pages`, `pg`, `shown`, `columns`, `labels` / `at`, `songGroup`, `pressable`, `songStatus`) and
before Lime's block, which it takes in `g` as layout 1's trees do. Nothing of Lime's layout-2 *Song cards* block is drawn (its sheet, its
rings, its `Pager` arm); the search, the chips, the pager and their keyboard are the seam's. A `PAPER2_STAGES` entry; the root is the
stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context`, `get_variable_defs`, one `use_figma` walk of strokes, effects, rotations,
opacity, clipping, modes and fonts, screenshots). Corrections and additions to the planning row:
- **The band** is pink `sem/inactive/bg` `#F8158F` (Scheme 5) at all three widths, its ink `scheme/5/text2` `#0B0B0B`. The wedge is the
  white vector (`208:64080` · `208:8854` · `208:12836`), 56 / 31 / 19 at (0, −1), **deep on the right**, in `vm.seamAbove`. Heights
  **904.05 / 859.99 / 654**; the content is inset 96 / 75.5 / 58 above and below, 49 / 25.5 / 24 a side.
- **The blob** is `blobIndigo` (`#4A3FA3`) **at 55 %**, a 360 / 303.59 / 252 box at (−100.8, 742.9) / (−53.75, 745.56) / (−57.3, 545.88),
  running 198.9 / 189.2 / 143.9 past the block's foot. **The block clips it** (`overflow-clip` on its own fill layer at 1440 and 390; the
  768 frame's bounds): the gallery's frame draws its own fragment, so this section draws its part clipped at its foot. Past 1440 it
  keeps to the band's left edge (the bleed layer's), sized by the stage.
- **390 is two columns of five**, not one: 161.55 wide, 15.4 apart, the titles wrapping (`Crazy in / Love`); the planning row's
  "one column" is wrong. 390 draws **no `+`, no pill and no `240 songs` line**; its row 1 is still yellow and tilted.
- **The head** (1440 and 768 one row, 390 the heading alone): `Repertoire` (Bricolage ExtraBold 52 / 44 / 36, lh 0.98 / 0.976 / 0.991,
  −0.035em), then 12 / 10.1 / 8.4, the yellow sparkle (`#FFD24A` on an ink stroke, 44 / 17.99 / 16, CSS +12°, centred on the row), and
  on the right, centred on the row, `240 songs · requests welcome` (Figtree Bold 13 / 10, lh 1.2 / 1.318). **The heading's underline is
  stroked in the band's own pink** (4 / 3.5 / 3, `#F8158F` on `#F8158F`): invisible, so not drawn.
- **The chips and the search**: 1440 and 768 one row, the chips left and the search right (429.44 / 229.46 wide); 390 the chips, 7, then
  the search across. A chip is Figtree Bold 13, lh 1.1, 26.3 / 25.77 / 24.69 tall, padded 12 / 11.67 / 10.4 a side, 8 / 6.77 / 6 apart,
  **the lit one yellow `scheme/9/bg`, the others white, no keyline**. The search is white, a 2 px ink keyline, round, min 46 / 39.22 /
  34 tall, padded 18 / 15.2 / 12.6, 10 / 8.43 / 7 between a `⌕` (`#6B6B6B`, a glyph no loaded face holds: drawn) and the hint
  `Search songs or artists…` (Figtree SemiBold 15 / 13 / 12, `#6B6B6B` at 80 %, the seam's literal word for word).
- **The list**: two columns, 22 / 18.53 / 15.4 apart, rows 13.61 / 11.77 / 9.8 apart, with 5 / 4.22 / 3.5 of room right and below for
  the shadows; **the page runs down each column** (1–5 left, 6–10 right: the seam's split). A row is a white card, a 3 / 2 / 2 px ink
  keyline, radius 24 / 20 / 16, a hard 5 / 4.22 / 3.5 ink offset, min 90 / 97.08 / 64 tall, padded 18 / 15.2 / 12.6 a side, 14 / 11.77 /
  9.8 between: the number disc, the text column, the pill and the `+`.
  - **The number disc**, 46 / 39.22 / 32, a 2 px ink keyline, the numeral Bricolage ExtraBold 18 / 15 / 13 (lh 1), **its colour and
    turn by the row's number**: 1 pink with a white numeral (−6°), then a cycle of four: blush `scheme/2/box2` (+5°), yellow `scheme/9/bg`
    (−3°), lilac `#C9BDF2` (`color/extra/3`, no scheme key: a named literal; +4°), cyan `scheme/2/box3` (−6°), from 2 on (2, 6, 10 blush).
  - **The text column**: the title (Bricolage ExtraBold 22 / 19 / 15, lh 1.08 / 1.053 / 1.109, −0.01em, wrapping) over the artist (Figtree
    SemiBold 14 / 12 / 10 at 80 %), 6 / 5.88 / 6 apart.
  - **The `+` disc**, 34 / 28.44, a 2 px ink keyline, `+` Figtree Bold 18 / 15 (Figtree's own glyph); yellow, white on row 1.
  - **Row 1** is yellow (`scheme/9/bg`) and **turned +0.5°** (CSS), the same keyline and offset, and at 1440 and 768 carries
    `★ Most requested` / `★ Top`: an ink pill (padded 6 / 11 and 5.1 / 9.3, 120 / 47.07 wide), `#FAED8F` Figtree Bold 11 / 10, CSS −4°,
    before the `+`. `★` is a glyph no loaded face holds: drawn.
- **The pager**: seven equal pills across (183.14 / 95.2 / 42.86, 10 / 8.43 / 7 apart), 46 / 39.22 / 32.19 tall, a 2 px ink keyline,
  Figtree Bold 15 / 13 / 11: the arrows ink with a white `←` / `→` (no glyph in Figtree's subset: drawn), the current page yellow, the
  rest white; **no offset**. The frame's `1 2 3 … 20` is fiction (twelve seeded songs make two pages).
- **The frame's songs** are the seeded list's first eight, then `Don't Stop Me Now` and `Get Lucky / Daft Punk` (the seed has
  `September` ninth and no `Get Lucky`), and its chips `Wedding · Festival · Club` with no `All` (the seed's tags give `All · Weddings ·
  Pubs · Birthdays`). Both are the section call's.
- **Art**: the sparkle and the blob; no squiggle, no tape. **Photography**: none.
- **Open question 1**: the one explicit mode on the desktop master is the heading's wrapper (`Heading 3`); its drawn size is its own 52.

#### Section 6 — the gallery (2026-12-15)

**Verdict: an own tree, `PaperbackGallery2`**, on `s.v1 && s.paperback`, dispatched in `Gallery`'s `if (s.v1)` before Lime's block (the
hooks, `pick` and `src`, are `Gallery`'s head), handed `g`. Nothing of Lime's layout-2 *Feature photo* block is drawn (its masonry of six,
its caption pill, its 768 head row). **Layout 2's seam has no arrows and no strip**: it owns `pick`, `home` (`galActive`, slot 3), `railSlot`
(six seats counting on from `home`) and the tile click (a pick moves the hero and rings its tile, a second click hands the hero back). Its
`home` and `railSlot` assume six tiles: on four seats they give slots 4, 5, 6, 0, so a four-photo list would draw three empty tiles and hide
photos 2 and 3. **This tree computes its own**: the feature at rest is slot 0, the four tiles slots 1–4. A `PAPER2_STAGES` entry; the root is
the stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context` at all three, one `use_figma` walk of fills, strokes, effects, opacity,
masks, modes, fonts and absolute boxes, with the repertoire's blob beside it; screenshots). Corrections and additions to the planning row:
- **The band** is white (Scheme 2) at all three widths. **No explicit mode anywhere in the three blocks** (open question 1: nothing to
  read). Heights **807 / 570 / 438**: 96 / 77 / 58 above and below, 49 / 26 / 24 a side.
- **The wedge** is the pink `#F8158F` vector (`208:64119` · `208:8893` · `208:12858`), 56 / 31 / 19 at (0, −1), **deep on the left**, in
  `vm.seamAbove`. **The blob's piece shows only inside the wedge**: a second copy of the wedge is the mask (`isMask`; at 390 a `Mask group`)
  over `blobIndigo` `#4A3FA3` at **55 %**, inside the `Icon`'s clip. **The two frames disagree about it**: the gallery's vector stands
  (−44, −125) 270.05 × 280.32 at 1440 where section 5's blob, clipped at the repertoire's foot, would continue at (−43.33, −122.04); 768 draws
  a smaller copy (220.26 × 228.63 at (−1.8, −88.29) against 227.73 × 236.39 at (−5.28, −81.43)); 390 (−17.77, −83) against (−17.06, −80.73).
  Both halves stand on the screen together, so **this tree draws section 5's box** (`PAPER2_REPERTOIRE[dev].blob`, measured from the gallery's
  top: its top 161.12 / 114.43 / 108.12 above it), in a bleed layer anchored as section 5's (the window's left edge past 1440), clipped to the
  wedge's polygon: one blob across the seam, 2–3 px off the gallery frame's (7 at 768). It is drawn **only where the section above is the
  layout-2 repertoire** (its owner), or where no caller names the neighbour (the frame's): `vm.seamAbove` is a colour alone, so a lilac wedge
  under a moved media would otherwise carry a blob with no body. A second key beside it (`vm.blobAbove`).
- **1440 and 768 are two columns**, the frame's `1.42fr / 1fr` (772.86 / 545.14 and 411 / 289), 24 / 16 apart; **the feature card stretches
  to the right column's height** (615 / 416), so a wrapped heading grows the card too. **390 is one column**: the card (342 × 285.59), 16.8,
  then one row.
- **The feature card**: a 3 px ink keyline (inside), radius **28 / 24 / 20**, the photograph a centred cover of the inner box. **The
  `Featured reel` tag**: indigo `scheme/3/bg` `#3B308F` (`s.onScheme[3].bg`), square, 10 / 8.59 / 7 in from the inner box's corner, padded
  4 / 3.4 / 3 by 8 / 6.9 / 5.6, min 26 / 24.8 / 24 tall, Figtree Bold 11 / 9 / 9 white (lh 1.2 / 1.267 / 1.267). **The play disc**: indigo,
  84 / 72 / 59, a 3 px ink keyline, a hard 0 / 4 ink drop at every width, a white `▶︎` (Inter 30 / 26 / 21: no loaded face holds it, drawn as
  the media's and the video's are), **its centre at 46 % of the card's inner height** at all three widths (280.1 / 609, 188.6 / 410, 128.6 /
  279.59), not 50 %: one rule that holds when the card stretches.
- **The head** (1440, 768): `MTV` (Figtree Bold 13 / 11, lh 1.2 / 1.222, ink), 6, the heading `“Mood Swing”` (Bricolage ExtraBold 44 / 38,
  lh 0.98 / 0.975, −0.035em; the quotes are typed in the frame's string); `View list ✕` on the right, top-aligned (Figtree Bold 13 / 11),
  the two 8.6 apart at least: the 768 heading wraps to two lines in the 224 its column leaves (93.5 tall), 1440's stands on one (64.7).
  **390**: `“Mood Swing”` (20, lh 0.98, one line) and `Gallery ✕` (Figtree Bold 10, lh 1.26), centred on one 19.59 row. `✕` is a glyph no
  loaded face holds (Figtree's subset): drawn as a shape beside the words, so the node's text is the field's.
- **The tiles** (1440, 768): a 2 × 2 grid, 12 / 10.3 apart (rows 263.14 / 150.94), under the head 12 / 10.3; each a 3 px ink keyline, radius
  28 / 24, the photograph 257 / 145 tall (the tile 263 / 151), a centred cover. No offset, no ring, no turn. **390 draws none.**
- **Photography** (session 0's matches; the narrow frames re-crop the same five, checked by eye): the feature is the viewer's picture, the
  tiles shot-1, shot-2, shot-3, shot-4. So layout 2 seeds a list of its own (`SEEDS.Paperback.layouts[1].gallery`): the viewer, shot-1 to
  shot-4, then two more to the section's seven.
- **Seats this layout leaves**: of seven photos the page draws five at 1440 and 768 and one at 390, and the shared layout-2 caption's
  name (`IDENTITY_CHARS.gallery.title`) is not printed. The section call decides what reaches the rest.

#### Section 7 — the pricing (2026-12-15)

**Verdict: an own tree, `PaperbackPricing2`**, on `s.v1 && s.paperback`, dispatched in `Pricing`'s `if (s.v1)` after `sel` / `t` and before
Lime's block (the hook, `chip`, is `Pricing`'s head), handed `g` (the seam's `sel`, `setChip`, the shown package). Nothing of Lime's
layout-2 *Featured plan* block is drawn (its head column, faces row, chip row of names, upright card, two-column includes grid, small
print). A `PAPER2_STAGES` entry; the root is the stage, `vm.pad = '0px <surplus>'`; `WRAP_LONG` on the root (notes/pricing.md).

Read off the three nodes (`get_metadata`, `get_design_context` at all three, `get_variable_defs` at all three, two `use_figma` walks of
fills, strokes, effects, opacity, rotations, explicit modes and fonts, the seal's glyphs against layout 1's badge; screenshots; the
assets' own SVG). Corrections and additions to the planning row:
- **The band** is indigo `scheme/3/bg` `#3B308F` (Scheme 3, the seat) at all three widths, **803 / 860 / 898** tall: at 1440 the card's
  611 decides it (96 above and below); at 768 and 390 the frame's `min-height` (860, 898) leaves 118.06 / 110.31 under the card where the
  content's own foot would be 67.16 / 58. **One explicit mode**: the 1440 heading's `Heading 3` (`208:64133`) is in `0 · Device = Mobile`,
  and its text still renders 56 (the node's own size): nothing to follow. No other mode in the three blocks.
- **The wedge** is white `#FFFFFF`, 56 / 31 / 19 at (0, −1), **deep on the right** (`M0 0H1440V56L0 1.527Z`): `PaperbackWedge` in
  `vm.seamAbove`, as the repertoire's is.
- **The disc** is `blobIndigo` (`scheme/3/box1` `#4A3FA3`, the same path, scaled) at **70 %**, 420 / 315.03 / 294 square, its box
  −115.19 / −61.19 / −31.19 past the band's right edge and −160.59 / −171.97 / −179.59 past its foot, so the band's foot clips it.
  **The yellow sparkle** (`scheme/9/box2` `#FFD24A`, an ink outline 3.25 on 64, `PaperbackSparkle`'s shape) is drawn at **1440 alone**,
  64 square at (576, 64.23) of the band, unturned.
- **Two columns at 1440**, 659 each, 24 apart, 49 a side: the head column centred against the card. **One column at 768 and 390**:
  the head, then the card 42.04 / 39.2 under it, 22.68 / 24 a side.
- **The head**: a pink sparkle (`scheme/5/bg`, ink outline, 20 / 18 / 16, unturned) 8 / 6.02 / 6 before the script `pricing` (Caveat Bold
  30 / 23 / 21, lh 1 / 0.978 / 1, `color/neutral/media` `#FAED8F`; **its box alone turned −2°**); 12 / 8.98 / 8.4; the heading
  (Bricolage ExtraBold 56 / 42 / 39, lh 0.98 / 0.981 / 0.985, −3.5 %, white; two lines at 1440 and 390, one at 768); then at 18 / 13.52 /
  12.6 apart the quote (Bricolage **ExtraBold** 16 / 16 / 15, lh 1.32 / 1.36 / 1.355, −2 % / −2.1 %, white; the curly quotes typed), the
  stars line (`★★★★★`, Inter 18 / 14 / 13 at +12 % / +11.6 %, `#FAED8F`: no loaded face holds `★`, so drawn; 12 / 8.98 / 8.4, then `32
  reviews · 4.9`, Figtree Bold 14 / 10 / 11, lh 1.2 / 1.256 / 1.2, white) and the chips (10 / 7.5 / 7 apart; 999 pills 26.3 / 26.17 /
  24.69 tall, padded 12 / 12.04 / 10.4; Figtree Bold 13 at every width, ink; `↻ Per event` on cyan `scheme/2/box3` `#A4F6F8`, `⚡︎ Custom
  brief` on yellow `scheme/9/bg` `#FAED8F`; `↻` sits in the Figtree run and `⚡︎` is Inter Bold: neither is in a loaded face, so both drawn).
  **No faces, no note, no `WHAT'S INCLUDED`, no small print**: layout 2's `images`, `note`, `featsLabel` and `sub` have no seat here.
- **The card**: white, turned **+1.5°** (CSS; Figma −1.5) about its centre in its slot, radius **28 / 20 / 20**, a **3 / 2.5 / 3 ink keyline**
  inside (the layout counts it: content 31 / 23.52 / 22.6 in), a hard **pink `#F8158F` offset 8 / 6.02 / 5.6** both ways, a column at
  12 / 8.98 / 8.4: the top row (the trophy left, `All-day · 8 — 12 hrs` right in Figtree Bold 12 / 9 / 10, lh 1.2, ink at 85 %), the name
  (Bricolage ExtraBold 34 / 25 / 24, lh 0.98 / 0.998 / 0.972, −3.5 % / −3.6 % / −3.5 %), the blurb (Figtree SemiBold 15 / 11 / 11, lh 1.45 /
  1.483 / 1.516), the price (Bricolage ExtraBold 84 / 63 / 59, lh 1 / 1 / 0.997, −3.5 %) with `/event` 10.06 / 8.01 / 3.93 after it on its
  foot (Figtree Bold 14 / 10 / 10 at 80 %, 8.1 / 7.1 / 6.1 over the numeral's box foot), a 2 / 1.74 / 2 ink rule, four features (a column
  **at least 236 / 197.99 / 218 tall**, 8 / 6.02 / 6 apart: a cyan `#A4F6F8` disc 22 / 16.57 / 15 in a 2 / 1.75 / 2 ink keyline with an ink
  `✓`, Inter 12 / 9 / 9, drawn; 10 / 7.5 / 7; Figtree SemiBold 15 / 11 / 11, lh 1.3 / 1.33 / 1.359), then the pink pill `Enquire about this set
  ↗︎` (white Figtree Bold 15 / 11 / 12; at least 46 / 34.89 / 38 tall, padded 20 / 15 / 14, 10 / 7.5 / 7 to the arrow, a hard ink drop
  straight down, 4 / 3.49 / 4, at most 212 / 158.74 / 165 wide). **The card's height is the frame's** (611 / 457.9 / 468) because the features' column holds its
  minimum: the pill stands at the card's foot under the blank the four rows leave.
- **The trophy** is `PaperbackArt`'s `trophy` (layout 1's doodle, the same vectors), an ink line drawing at 48.04 / 16.01 / 14.22 wide;
  the frames assemble its cup slightly off the handles per width (an import's rounding): the art is drawn whole, scaled to each frame's
  handle width.
- **The seal** is **layout 1's badge at 0.75** (the same disc, inner disc, star and 22 ring glyphs at the same turns: `MOST BOOKED •` twice,
  Figtree Bold 8 / 6 / 6), 96 / 72.04 / 67.19 square, turned 12°, centred **55.85 / 49.71 / 31** in from the card's outer right edge and
  **141.28 / −21.44 / −23.37** from its outer top (the design context's offsets are inside the 3 / 2.5 / 3 keyline; `get_metadata`'s outer y,
  84.35 / −64.16 / −63.21, and x less 96 · sin 12° agree): at 1440 beside the name and price, at 768 and 390 **straddling the card's top
  edge**, risen about 64 into the gap over it. **The ring is drawn at all three widths** (layout 1's 1440 badge is bare).
- **The seam's live controls**: one, the plan picker (`chip`, floored at 0). The frame draws no picker; the section call decides it.

#### Section 8 — the calendar (2026-12-15)

**Verdict: an own tree, `PaperbackCalendar2`**, on `s.v1 && s.paperback`, dispatched in `Calendar`'s `if (s.v1)` after `want` / `hit` /
`cur` / `line` and before Lime's block (the hooks, `sel` among them, are `Calendar`'s head), handed `g` (the pick, `setSel`, `blocked`).
Nothing of Lime's layout-2 *Date table* block is drawn (its panel and head band, the column heads as a ruled row, the ruled rows, the foot
with its chip, line and Start Enquiry pill). A `PAPER2_STAGES` entry; the root is the stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context` at all three, `get_variable_defs` at all three, one `use_figma` walk of
fills, strokes, effects, explicit modes and the glyph runs' fonts; the screenshots). Corrections and additions to the planning row:
- **The band** is white at all three widths, **1000 / 837 / 700** tall, every height the content's own: padded **96 / 77 / 53.99** above
  and below, **49 / 26 / 22.34** a side, a column at **22 / 18.9 / 14.34**. **No wedge, and no neighbour read**: the calendar meets the
  pricing band straight (the five wedges are the media's, video's, repertoire's, gallery's and pricing's heads), so `vm.seamAbove` is not
  read here. **One explicit mode**: the four 1440 marks' text frames (`208:64255` …) are in `0 · Device = Mobile`, and they render at the
  node's own 72: nothing to follow.
- **The head row**, 30 / 25.79 / 19.55 tall, the ends apart: **`Book Kai®`** (Bricolage ExtraBold 30 / 26 / 20, lh 1 / 0.992 / 0.977,
  −3.5 % / −3.5 % / −3.4 %, ink `#0B0B0B`; the `®` is in the run and in Bricolage's latin subset) and **the tabs** (Figtree Bold 14 / 12 /
  10, lh 1.2 / 1.2 / 1.229, ink, **22 / 18.9 apart**, unruled, no pill, no underline): `● Available dates`, `Packages`, `Enquire` at 1440
  and 768, **`● Available dates` alone at 390**. The `●` is in the Figtree run, so the disc is drawn (layout 1's 0.79em).
- **A 2 / 2 / 1.86 ink rule** (a top border, `grid/line`) the column's full width.
- **The heading row**, the ends apart, aligned at the foot: **`Find a date that works for your event`** (Bricolage ExtraBold 60 / 52 / 39,
  lh 0.98 / 0.972 / 0.982, −3.5 %; two lines at 1440 and 768 in an **840 / 561.73** box, three at 390 over the full width) and **`Date ↓ ·
  Availability ↓`** (Figtree Bold 13 / 11, lh 1.2 / 1.222, ink at 80 %; **not drawn at 390**). `↓` is in the Figtree run (the latin subset
  reaches U+2193; the build checks the face holds it before relying on it).
- **The sparkle** (`scheme/9/box2` `#FFD24A`, an ink stroke 3.5 / 3 / 2.25 centred, `PaperbackSparkle`'s shape, unturned) is 70 / 60.19 /
  45.61 square, its box **46.19 / 33.03 / 11.65** in from the column's right edge and **180 / 140.17 / 98** down from the band's top: over
  the labels at 1440 and 768, beside the heading's first line at 390.
- **Four slot rows**, **12 / 10.3 / 7.82 apart**, each a card **at least 139.09 / 116.63 / 97.74 tall** (the minimum decides it), radius
  **28 / 24 / 20**, a **3 / 3 / 2.75 ink keyline** inside, padded **22 / 18.9 / 14.34** a side, a row at **28 / 24.1 / 18.25**, items
  centred. **The first is yellow** (`scheme/9/bg` `#FAED8F`) with a hard **ink** offset **8 / 6.9 / 5.21** both ways; **the rest white with a
  pink `#F8158F`** offset. In each: **the mark** (`JUN 12`: Bricolage ExtraBold 72 / 46 / 35, lh 1 / 1.009 / 1.005, −3.5 %) in a **250 / 215 /
  124.74** column; **the weekday over the kind** (a column at 6 / 6 / 5.59: `Thursday` Bricolage ExtraBold 28 / 24 / 18, lh 1 / 1.004 /
  1.014, −3.5 %, **`Thu` at 390**; `Evening` Figtree Bold 13 / 11 / 10, lh 1.2 / 1.222 / 1.173, at 80 %), filling at 1440 and 768, hugging
  at 390; **the price**, right-aligned (a column at 6: `From` Figtree Bold 11 / 10 at 75 %, then `£1,200` Bricolage ExtraBold 32 / 27 / 21,
  lh 1 / 1.019 / 0.993, −3.5 % / −3.6 % / −3.5 %; **no `From` at 390**); **a pink arrow disc** (`sem/inactive/bg` `#F8158F`, 50 / 43, a 3
  ink keyline, a hard ink drop **0 / 4** straight down, a white `→` in Inter 18 / 15: no loaded face holds it, so drawn; **no disc at 390**).
- **The seeded rows are the shared seed's dates and kinds** (`JUN 12` / `JUN 14` / `JUN 20` / `JUL 05` off `open`, Evening / Full day /
  Late / Wedding, each price `From` over its amount: `£1,200` / `£2,400` / `£1,400`) **except the Wedding's, `From £2,200`**, where
  `CAL_SLOTS` says `From £2,800`.
- **The seam's live controls**: the row pick (`sel`, a click on an open row, a second click unpicks; a blocked row has none) and the foot's
  Book pill (`calBookTo`, worded by `slotCta`). **The frame draws no foot**: no picked line, no prompt, no Start Enquiry pill. The yellow
  first row is the seam's cued pick (`calPick` is `open`, the first slot's date). The section call decides the rest.

#### Section 9 — the map (2026-12-15)

**Verdict: an own tree, `PaperbackMap2`**, on `s.v1 && s.paperback`, dispatched in `EventsMap`'s `if (s.v1)` after `perPage` / `pg` /
`shown` / `first` / `feat` / `g` / `onPick` / `rest` / `stats` / `dir` and before Lime's block (the hooks, `page`, `sel` and `zoom` among
them, are `EventsMap`'s head), handed `g` (the page, the pick, the zoom and their setters). Nothing of Lime's layout-2 *Travel card* block
is drawn (its lime card, its ruled rows, its dark panel, `RealMap` or the raster plate, the labelled rings, the user-glyph centre pin, the
`terms · N pins` foot). A `PAPER2_STAGES` entry; the root is the stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context` at 1440, at 768 and at 390's two blocks, one `use_figma` walk of explicit
modes, image fills, vectors, rotations, effects and dash patterns; the screenshots; the three road rasters downloaded and looked at).
Corrections and additions to the planning row:
- **The band** is pink (`sem/inactive/bg` `#F8158F`) at all three widths, **900 / 860.02 / 1292.07** tall, every height the content's own:
  padded **96 / 72.37 / 58** above and below, **49 / 24.44 / 24** a side. **No wedge, and no neighbour read**: the root holds only the
  ground and the content (no `Icon` at (0, −1)), so the map meets the calendar's white band straight and `vm.seamAbove` is not read
  here. **No explicit mode** in the three blocks but eleven 1440 text frames in `0 · Device = Mobile` (the gig rows' and the stats'), which
  render at their own sizes: nothing to follow.
- **Two columns at 1440 and 768**, the left **659 / 328.97**, the right filling (659 / 375.11), **24 / 15.04** apart; the left column is
  the travel card, then **16 / 12.97** under it the list; **the map card stretches to the left column's height** (707.98 / 713.9). **One
  column at 390**: the travel card and the list (342 wide, 11.2 apart), then the map card 21 under them.
- **The travel card**: white, radius **28 / 24 / 20**, a **3 / 2.75 / 3 ink keyline** inside (the layout counts it), a hard **pink
  `#F8158F` offset 8 / 6.49 / 5.6** both ways (pink on the pink band, so it does not show; drawn anyway, as the frame), padded **26 / 21.05 / 18.2**, a column at **14 / 11.28 / 9.8**, **339.69 / 273.51 / 252.22** tall:
  - **the head row**, the ends apart: a pink sparkle (`PaperbackSparkle`'s shape, ink outline; **20 / 18.03 / 15.94**) **8 / 6.49 / 6**
    before the script **`travel radius`** (Caveat Bold **30 / 24 / 21**, lh 1 / 1.01 / 1, ink; **its box alone turned −2°**, 129 / 104.33 /
    90 wide) and the yellow pill **`● Confirmed`** (`scheme/9/bg` `#FAED8F`, padded 12 / 9.68 / 8.4 by 5 / 4.89 / 4.2, Figtree Bold **13 /
    11 / 10**, lh 1.1 / 1.053 / 1.155, ink; the `●` is in the Figtree run, so the disc is drawn, layout 1's 0.79em);
  - **the heading `Venue distance`** (Bricolage ExtraBold **34 / 27 / 24**, lh 0.98 / 0.996 / 0.972, −3.5 % / −3.6 % / −3.5 %);
  - **the locations row**: `Based in` over `Manchester, UK`, a **dashed ink rule at 60 %** (2 / 1.88 / 2 thick, dash **4 / 2** at 1440 and
    390, 3.76 / 1.88 at 768), then `Willing to travel to` over `Lake District`, right-aligned; the labels Figtree Bold **11 / 9 / 9** (lh 1.2
    / 1.191 / 1.267) at 75 %, the places Bricolage ExtraBold **22 / 13 / 12** (lh 1 / 0.998 / 1, −3.5 %), one line each; the columns
    **1.27fr 2.40fr 1fr** at 1440, 93.99 / 94.93 / 75.19 at 768, 87.63 / the rest (at least 65) / 80.48 at 390;
  - **three stat tiles**, **10 / 8.08 / 7** apart, **72.38 / 59.21 / 54.97** tall, radius **28 / 24 / 20**, padded **12 / 9.68 / 8.4**, a
    column at 4 / 3.76 / 4: **yellow** `#FAED8F` and **cyan** (`scheme/2/box3` `#A4F6F8`) each in a **3 / 2.75 / 3 ink keyline**, **blush**
    (`scheme/2/box2` `#FFDBFD`) **with none**; the label Figtree Bold **11 / 9 / 9** at 80 %, the value Bricolage ExtraBold **24 / 19 / 17**
    (lh 1 / 1.019 / 0.988, −3.5 %): `Max travel` / **`100 mi`**, `Travel time` / `~2 hrs`, `Booking fee` / `£1,200`; the columns **1.03fr
    1.03fr 1fr** at 1440, the first filling at 768 and the second at 390;
  - **two pills**, **10 / 8.08 / 7** apart, left: **`Venue link ↗`** pink, white Figtree Bold **15 / 12 / 12**, at least **46 / 37.6 /
    38** tall, padded **20 / 16.17 / 14**, **10 / 8.08 / 7** to the arrow, a hard **ink drop 0 / 4 / 3.76 / 4** straight down
    (`PaperbackPill2`); **`Get directions ↗`** white in a **2 px ink keyline**, at least **50 / 41.36 / 42** tall, ink type. The arrows are
    Inter Bold `↗︎` in the frame: drawn (`PaperbackArrow2`).
- **The list**: **`Other upcoming · 4`** (Figtree Bold **12 / 10 / 10**, lh 1.2 / 1.162 / 1.2, at 80 %, padded **4 / 3.2 / 2.8** under),
  then **four rows**, **6 / 5.64 / 6** apart (the label's gap too), each **at least 77.47 / 97.75 / 63.59** tall (padded 8.4 a side at 390
  alone), **ruled under** by a **2 / 1.88 / 2 ink rule**, a row at **16 / 12.97 / 11.2**, items centred:
  - **the date tile**, **64 / 51.69 / 44.8** wide and square at 1440 and 768 (**at 390 it stretches to the row**, 46.79 tall), radius **16 /
    12 / 12**, a **2 px ink keyline**, **cyan and blush in turn** (rows 1 and 3 cyan, 2 and 4 blush), a centred column at 6 / 5.64 / 6:
    the month in capitals (Figtree Bold **11 / 9 / 9**) over the day (Bricolage ExtraBold **24 / 19 / 17**);
  - **the venue with `↗`** (Bricolage ExtraBold **24 / 19 / 16**, lh 1.05 / 1.07 / 1.102, −3.5 %, one line in a box clipped at **25.19 /
    20.68 / 17.63**; the arrow Inter ExtraBold at 1.02 / 1.019 / 1.05 em: drawn) over **`Manchester · 22:00`** (Figtree Bold **12 / 10 /
    10** at 80 %), filling;
  - **a cyan pill `In transit`**, right (Figtree Bold **13 / 10 / 10**, padded 12 / 9.68 / 8.4 by 5 / 4.89 / 4.2, **77.4 / 62.97 / 59.92**
    wide), on every row.
  The four rows are the seed's other four (Hidden Warehouse, The Deaf Institute, Mint Lounge, Gorilla): **the featured gig is the
  seed's third, `Private wedding`**, where the seam features the page's first.
- **The map card**: yellow (`scheme/9/bg` `#FAED8F`), radius **28 / 24 / 20**, a **3 / 2.75 / 3 ink keyline**, a hard **ink offset 8 /
  6.49 / 5.6**, padded **22 / 17.76 / 15.4**, a column at **12 / 9.68 / 8.4**: the head row, the ends apart, **`● In transit`** (Figtree
  Bold **12 / 10 / 10**, the `●` drawn) and **`Updated 2m ago`** (the same at **70 %**); then at **6 / 5.64 / 6** apart **`Private
  wedding`** (Bricolage ExtraBold **30 / 24 / 21**, lh 0.98 / 0.99 / 0.98, −3.5 %) over **`Lake District National Park`** (Figtree Bold
  **12 / 10 / 10** at 80 %; the gig's city is `Lake District`); **the map**; the foot row, the ends apart, **`UK · 8 pins · 120 mi
  radius`** and **`Expand view ↗︎`** (both Figtree Bold **12 / 10 / 10**; the frame's `Expand view` run is Archivo Bold 9 at 768, an
  import's leak, and its arrow Inter: drawn).
- **The map**, **609 × 543.44 / 333.8 × 580.86 / 305.2 × 475.34**, radius **28 / 24 / 20**, a **3 / 2.75 / 3 ink keyline** over a clip,
  filling the card's height at 1440 and 768 and the frame's own height at 390. Inside, bottom to top:
  - **the road drawing**, the image fill (session 0's 20th): a **cyan `#A4F6F8` ground**, a **white street grid** (2 px lines on **100 ×
    80** cells at 1440, the same cells × **0.86 / 0.7** at 768 and 390; the 768 raster is stretched non-uniformly into its box) and **two
    straight white roads** crossing at the map's centre, one falling **27.7°** left to right, one rising at **65.3°**. Flat geometry
    in one colour on one ground: **drawn as an SVG**, no photograph and no photo slot;
  - **a lilac blob** (`scheme/6/bg` `#9982DE` at **45 %**), **241.19 / 112.79 / 119.69** square, an irregular rounded square (radii 111 /
    130 / 96 / 145 at 1440), overhanging the top-right corner (−48.23 / −22.38 / −23.96 right, −64.48 / −68.93 / −56.31 top);
  - **three concentric pink shapes** centred at **(0.455 / 0.466 / 0.461, 0.545)** of the map: an outer ring (2 px, **35 %**), a middle
    ring (2 px, **60 %**) and **a filled disc** (`#F8158F` in a 2 px pink ring, **90 %**), their heights **1.205 / 0.778 / 0.403** of the
    map's at every width (655 / 423 / 219 at 1440). **They are circles at 1440 and 390 and stadiums at 768**, where the desktop's widths
    leaked into a narrower box: circles at every width;
  - **a dashed pink route**, 3 / 2.82 / 3 thick, dash **6 / 3**, **133 / 62.03 / 66** long, turned **62°**, from the top-left pin toward
    the disc;
  - **six pins**: 18 / 15.04 / 13 squares turned **45°** with three corners rounded **8 / 8 / 6** (a teardrop, its point down), in a **2 px
    cyan keyline**: **one ink `#0B0B0B` pin over the disc's centre**, its point **15 / 16 / 13** above it, and **five pink**, at the
    frame's seats (1440, the turned boxes' corners: (228.45, 230.87), (300.81, 246.99), (168.16, 96.51), (337, 311.48), (385.23, 193.24));
  - **the zoom pair**, bottom right **14 / 11.45 / 9.78** in: two **34 / 27.26 / 28** ink discs, **6 / 4.89 / 4.2** apart, white `+` and
    `–` (Inter Regular 12 / 10 / 11 in the frame: drawn bars).
  **No ring labels, no user glyph, no home marker other than the ink pin.** The frame says `8 pins` and draws six.
- **Effects**: three hard drops (the travel card's pink, the map card's ink, `Venue link`'s ink straight down), no blur anywhere; the
  turned nodes are the script's box (−2°), the route (62°) and the six pins (45°).
- **The seam's live controls**: the pager (`page`, five gigs a page, `pageWindow`), the pick (`sel`: a pin or a row features its gig),
  the zoom (`zoom`, −2 … 3, a quarter a step over the art), the featured gig's **Venue link** (`g.url`) and **Get directions** (`dir`, a
  route to the venue), **Expand view** (the same route), a row's tickets `↗` (`gg.url`). The frame draws no pager (its five seeds fill one
  page). **The real map** (`vm.mapGeo`, opted into by the canvas and `PublishedPage`) is the seam's; the section call decides it.
- **The pins pair with the gigs by index.** The five pink pins stand at the same shares of the map at 1440 and 390 (the 768 frame's are
  shifted left of its disc, a leak), and the third, the top-left one (north-west: the Lake District), is where the dashed route starts,
  at its point: the frame features the seed's third gig. So the ink pin is home, pink pin *i* is the page's gig *i*, and the route runs
  from the featured gig's pin toward home.

**The section call** (user, 2026-12-15, *Map (9)*, every recommendation): **art, unlabelled** (an SVG drawing of the frame, no `RealMap`,
tiles or Photon request on the canvas or the published tab; the rings at the frame's sizes, no labels; live, `+` / `–` zoom the art and
take the keyboard, and a pin or a row features its gig, the route following); **the seeded cue** (while the gig list is the seed, the card
rests on its third gig, `mediaCue`'s rule; a typed list rests on its page's first; a visitor's pick wins); **a seeded `Confirmed`** in the
chip (a new field, uncased, not drawn when emptied; the featured gig's date and time are then drawn nowhere, and their boxes are
ledgered); **one `status` at both seats** (`In transit`, the card's with its `●` and every row's pill, reversing the 2026-10-14 call for
Paperback's layout 2 alone; emptied drops both).

#### Section 10 — the form (2026-12-16)

**Verdict: an own tree, `PaperbackForm2`**, on `s.v1 && s.paperback`, dispatched in `EnquiryForm` after its hooks (`vals`, `msg`,
`type`, `errs`, `sent`, `ctls`, `pid`) and the seam's derived values (`at` / `setAt`, `mailto`, `verdict`, `href`, `onSubmit`, `Pill`,
`pillLink`, `cp`, `errKey` / `errText`), before Lime's `if (s.v1 && s.limeTree)` block, handed them as `g`. Nothing of Lime's layout-2
*Price & form* block is drawn (its sticky card, its label-in-box inputs with `--ph: 1`, its stage photograph over the heading, its
`note` under the button). A `PAPER2_STAGES` entry; the root is the stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context` at all three, two `use_figma` walks: the seal's paints and its 24 glyphs'
radii and turns, image fills, effects, rotations, explicit modes, the columns' auto-layout and the absolute boxes at 1440; the screenshots).
Corrections and additions to the planning row:
- **The band** is pink (`sem/inactive/bg` `#F8158F`) at all three widths, **741 / 860.26 / 682.3** tall, the content's own: padded **49
  above, 98 below, 49 a side / 25.63 above and below, 30.95 a side / 16 round**. **No wedge, and no neighbour read** (no `Icon` at
  (0, −1)): the form meets the map's pink straight, and `vm.seamAbove` is not read, so `&above=` changes nothing here. **No explicit mode**
  on any node of the three blocks.
- **The yellow card** (`scheme/9/bg` `#FAED8F`): radius **68 / 40 / 32**, padded **49 / 33.53 / 28 top and bottom, 22 a side**, no keyline
  and no drop. **At 1440 two columns, 24 apart**: the left filling (673.66), the right **546.34** wide, its card **at the column's foot**
  (`counterAxisAlignItems: MAX`; the left column is 496 tall, the card's seat 452 at y 44). **At 768 and 390 one column**: the head, then
  **40.73 / 33.6** under it the card's seat, at least **464.5 / 345.31** tall with the card centred in it (386.59 / 345 tall; the 768 seat's
  39 a side is kept, it draws nothing wrong and leaves the tilt and the drop room).
- **The head** (a column, **18 / 15.29 / 12.6** to the promises, the eyebrow row **12 / 10.16 / 8.4** over the heading):
  - **the eyebrow row**, **8 / 6.81 / 6** apart: the pink sparkle (`PaperbackSparkle`'s shape, ink outline; **20 / 17.75 / 16**) and the
    script **`book the act`** (Caveat Bold **30 / 25 / 21**, lh 1 / 1.018 / 1, ink; **its box alone turned −2°**, 128 / 108.48 / 90 wide).
    The 390 run says weight 600, a leak: Bold at every width;
  - **the heading `Let's make your night unforgettable`** (Bricolage ExtraBold **76 / 64 / 39**, lh **0.9 / 0.907 / 0.985**, −3.5 %), two
    lines at 1440 and 768, three at 390 (`Let's make your` / `night` / `unforgettable`), no break typed and no full stop;
  - **the promises**: **a row at 1440, 22 apart** (it wraps where they do not fit), **a column at 768 and 390, 6.81 / 6 apart**; each a
    **22 / 18.74 / 15.38** cyan disc (`scheme/2/box3` `#A4F6F8`) in a **2 px ink keyline** with a `✓` (Inter in the frame: drawn), **10 /
    8.48 / 7** before the line (Figtree SemiBold **15 / 13 / 11**, lh 1.3 / 1.272 / 1.359). The 768 second line is set at 12 / 1.378, a
    leak: 13 / 1.272 as its siblings.
- **The two photographs, at 1440 alone**: under the promises (18 apart), a grid **1.39fr 1fr**, 16 apart, each a **3 px ink keyline**
  (padding on ink, the photograph inside) at radius **28**, **254** tall inside (**376.64** and **269.02** wide: about 3:2 and about
  square). The left is shot-7, the right shot-4 (session 0's table). **768 and 390 draw neither.**
- **The form card**, white, **turned 1.5°**, radius **28 / 24 / 20**, a **3 px ink keyline** (inset, the layout counting it), a hard **pink
  offset 8 / 6.81 / 5.6** both ways, padded **28 / 23.77 / 19.6**, a column at **12 / 10.16 / 8.4**, **546 / 639.06 / 314** wide and at least
  **452 / 386.59 / 345** tall:
  - **the head row**, **12 / 10.16 / 8.4** apart, centred: the **avatar**, a circle **56 / 47.34 / 39** in a **3 px ink keyline** (the
    form's `image`, the portrait); **the name** (Figtree Bold **16 / 14 / 12**, lh 1.2 / 1.167 / 1.2) over **the act type** (Figtree Bold
    **12 / 10 / 10**, lh 1.2, at 75 %), **6 / 5.92 / 6** apart, filling; **the price column**, **101 / 85.8 / 72** wide, right-aligned,
    **6 / 5.92 / 6** apart: **`£1,200`** (Bricolage ExtraBold **34 / 29 / 24**, lh 1 / 0.993 / 0.992, −3.5 %, one line) over **`from /
    event`** (Figtree Bold **11 / 10 / 10**, lh 1.2, at 75 %, indented **38 / 29.59 / 15** in the column: right-aligned it reads the same).
    The frame's act type is `DJ · Live band`; the page's is `DJ · Live act` (the copy map: one shared key, one seed);
  - **the stars row**, **8 / 6.81 / 6** apart: **`★★★★★`** (Inter Regular **15 / 13 / 12**, tracked 1.8 / 1.52 / 1.44: drawn stars, **87 /
    73.97 / 70** wide) and **`42 bookings`** (Figtree Bold **12 / 10 / 10**);
  - **a 2 / 1.97 / 2 ink rule**;
  - **three fields**, each **the label above the box** (Figtree Bold **12 / 10 / 10**, lh 1.2), **6 / 5.92 / 6** over **a white box** in a
    **2 px ink keyline**, radius **16 / 14 / 12**, at least **46 / 39.45 / 34** tall, padded **14 / 11.83 / 9.8** a side, its **placeholder
    drawn** (Figtree SemiBold **15 / 13 / 12**, `color/neutral/600` **`#6B6B6B`**, about .607 of the ink on white): `Event date` /
    `dd / mm / yyyy`, `Event type` / **`Wedding…`** (the card seed's is `Wedding, party…`), `Your email` / `you@email.com`;
  - **the submit**, a pink pill (`#F8158F`) the card's width, at least **46 / 39.45 / 38** tall, padded **20 / 16.96 / 14**, on a hard **ink
    drop 0 / 4 / 3.95 / 4** straight down: **`Check availability`** (Figtree Bold **15 / 13 / 12**, white; the seed is `Check Availability`)
    **10 / 8.48 / 7** before a white `↗︎` (Inter Bold: `PaperbackArrow2`). **No line under it** (the `note`, `No charge to enquire`).
- **The ring seal, at 1440 alone**: a **130** box **turned 12°**, painted **under** the white card (the yellow card's first child: the card
  covers its lower arc), its centre **9 in from the card seat's right and 34 above its top** (the frame places it on the yellow card; on the
  seat it stays on the corner when the left column grows). A **pink `#F8158F` disc** (126.1, a 2 px ink ring), **white letters** (Figtree
  Bold 11, their centres on r **52.65**, `FIVE-STAR HOSTS • REVIEWED •` once round from just above 9 o'clock, clockwise), a **white inner
  disc** (65, a 2 px ink ring) and **a yellow `#FFD24A` star** (32.5 × 30.87, a 1.5 ink outline). Pricing's layout-2 seal recoloured: the
  testimonials' layout-1 ring already holds the words (`TESTI_RING_PAPERBACK`, `Five-star hosts · Reviewed`).
- **Effects**: the card's pink drop and the submit's ink drop, no blur. Turned: the script's box (−2°), the card (1.5°), the seal (12°).
- **The seam's live state**: the boxes (`vals`, the date mask `at` / `setAt`), the errors (`errs`, the alert line `pid`, `role="alert"`,
  each box's `aria-describedby` and its `.hv-field` ring on `--boxRing`), the submit (an `<a href="mailto:">` while the page has an Enquiry
  address and the boxes pass, a `span` on the canvas and without an address), the sent panel (`sent`: `formSentTitle` / `formSentBody` /
  `formAgain`). **No chip row**: `showTypes` is layout 1's (`s.v0`), the type is a text box and the mail's subject is a bare `Enquiry`, so
  the brief's "each chip" stress does not apply here. **States the frame does not draw** (the error line, the sent panel, up to eight boxes):
  the card and its seat take **minimum** heights, never the frame's fixed ones. **Not sticky** (Lime's card sticks at `s.stickTop`; the
  frame's stands in the band).

**The section call** (user, 2026-12-16, *Form (10)*, every recommendation): **the photographs are `photo` and one new key** (the Stage
photo is the left picture, seeded shot-7, a new Paperback-only image field the right, seeded shot-4; both drawn at 1440 alone, probed, no
`PHOTO_OFF` row; `defaultImage(…, 'photo')` reads the design); **the card's price, unit and bookings are the form's own fields** (`price`,
`priceUnit`, `bookings`, as today, seeded with the frame's words; the stars drawn while `bookings` is filled; no tier read); **the seal's
words are a form field** in the testimonials' `ringText` shape (seeded `Five-star hosts · Reviewed`, uncased; emptied, the words drop and
the disc and star stay, pricing's layout-2 seal's rule); **the placeholders join at `--ph: 0.607`**, the frame's `#6B6B6B` on white.

#### Section 11 — the testimonials (2026-12-16)

**Verdict: an own tree, `PaperbackTestimonials2`**, on `s.v1 && s.paperback`, dispatched in `Testimonials`' layout-2 branch after its
hook (`cur`) and the seam's derived values (`n`, `at`, `q`, `rail`), before Lime's `if (s.limeTree)` block, handed them (and `setCur`) as
`g`. Nothing of Lime's *Review carousel* block is drawn (its pale head, its ringed tiles, its Scheme 3 card with the stars in the corner by
the reviewer). A `PAPER2_STAGES` entry; the root is the stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context` at all three, two `use_figma` walks: paints, strokes, effects, rotations,
radii, explicit modes, every node's box; the seal's 24 glyphs compared with the form's; the screenshots). Corrections and additions to
the planning row:
- **The band** is the theme's own yellow (`scheme/9/bg` `#FAED8F`, Scheme 1) at all three widths, **878 / 833.02 / 902.43** tall, the
  content's own: padded **96 / 77 / 58 above and below, 49 / 26 / 24 a side**, its three blocks (the head, the review row, the pill)
  **22 / 18.9 / 15.4** apart. **No wedge, and no neighbour read** (no `Icon` at (0, −1)): it meets the form's pink straight, so
  `vm.seamAbove` is not read and `&above=` changes nothing here. **No explicit mode** on any node of the three blocks.
- **The head**, centred (a column, the eyebrow row **12 / 10.3 / 8.4** over the heading, the heading as far over the sub):
  - **the eyebrow row**, **8 / 6.9 / 6** apart: the pink sparkle (`PaperbackSparkle`'s shape, ink outline; **19.97 / 17.97 / 16.05**) and
    the script **`what clients say`** (Caveat Bold **30 / 26 / 21**, lh 1 / 0.992 / 1, ink; **its box alone turned −2°**). The narrow runs say
    weight 600, the form's leak: Bold at every width. The section's `kicker` was deleted on 2026-11-12, so this is **a new field, `eyebrow`
    (*Script line*)**, Paperback `[1]` alone: the key sections 3–10 named theirs, and the form's script line is the same shape (the copy
    map's "restore `kicker`" names the line, not the key);
  - **the heading `Honest feedback from people who booked`** (Bricolage ExtraBold **58 / 50 / 39**, lh **0.98 / 0.978 / 0.985**, −3.5 %), in
    a measure of **860** at 1440 (the 1342 column inset 241 a side), the column's **716 / 342** narrow: **two lines at 1440 and 768**
    (`… from people` / `who booked`) and **three at 390** (`Honest feedback` / `from people who` / `booked`). **No break is typed**, where the
    shared seed `TESTI_HEADING_2` types one after `feedback` (Lime's frames): a Paperback design-1 seed without it, through `sectionVm`'s
    fallback (EncoreBuilder.jsx, the `TESTI_HEADING_2` line) and `fieldSeed`'s alike. Fitted to its widest word (`vm.titleWordEms`, the
    layout-2 ×1.13 list);
  - **the sub** `Real words from couples, planners and venues across the North West.` (Figtree SemiBold **16 / 14 / 12**, lh **1.45 / 1.429
    / 1.51**, centred): the seed already (`DEFS.testiSub`). One line at 1440 and 768, two at 390. The 768 text node is 443 wide `nowrap` in a
    box padded to 436, a leak: the sub sets in the column.
- **The review row** (1440 and 768): **the rail beside the card, 16 / 13.8 apart**, the row **1154.11** wide at 1440 (centred: 93.95 in from
  each side of the column), the column's **716** at 768. **At 390 the card comes first and the rail is a row under it, 9.8 apart**
  (the DOM in that order, never CSS `order`, so the Tab order reads as the page does).
- **The rail**: **three initials tiles** (`IK`, `S&T`, `P&S`), **12 / 10.3 / 7** apart, which **share the card's height between them** at
  1440 and 768 (125.05 + 131.05 + 125.05 + 24 is the card's 405.14; 136.94 + 142.94 + 136.94 + 20.6 its 437.44), **92 / 79.09** wide:
  - **an idle tile**: `#CDC275` (the plan's named literal), radius **28 / 24 / 20**, padded **12** above and below and **23 / 19.75** a side
    (12 at 390), at least **125.05 / 136.94 / 64.38** tall (93.44 wide at 390);
  - **the current tile**: white, **a 3 px ink keyline** (inset), a hard **pink offset 8 / 6.9 / 5.6** both ways, the same radius, padded so
    its content box is an idle tile's, at least **131.05 / 142.94** tall at 1440 and 768 (6 taller: its keyline both sides) and filling the
    390 row (141.13, at least 78);
  - **each a disc**, **46 / 39.59 / 32.19** (the tile's content width), a **2 px ink keyline**, the reviewer's initials in Figtree Bold **16 /
    13 / 11** (lh 0.975 / 1.038 / 0.991), ink. **The disc's colour goes by seat, not by reviewer**: the current tile's is blush (Scheme 2's
    `box2` `#FFDBFD`), the idle tile above it cyan (`box3` `#A4F6F8`), the one below it yellow (`#FAED8F`, the band's), while **the card's
    own disc for the same reviewer is cyan**. With more tiles than three: cyan before the current, yellow after it.
  - **The marks keep the `&`** (`S&T`, `P&S`), where `vm.quotes[].mark` (shared by layouts 2 and 4 of all ten) spaces punctuation out and
    marks *Sarah & Tom* `ST`: the section's call.
- **The card**: white, **a 3 px ink keyline** (inset), a hard **pink offset 8 / 6.9 / 5.6** both ways, radius **28 / 24 / 20**, padded **26 /
  22.4 / 18.2** inside the keyline, a column **14 / 12 / 9.8** apart, filling the row (at least **575 / 343** wide at 1440 and 768):
  - **the top row**, space-between, **30 / 25.8 / 21** tall: **`★★★★★`** (Inter Regular **18 / 15 / 13**, tracked about 0.12em: **104.84 /
    90.3 / 73.36** wide) and **a yellow sparkle** (`#FFD24A`, Scheme 9's `box2`, ink outline; **30 / 25.8 / 21**). No loaded face holds `★`,
    and `stars` is free text (cap 37), not a toggle: each `★` is drawn and any other character set as type (Figtree). The 390 run wraps
    `★★★★` / `★` in its 73.36 box, a leak: one line;
  - **the quote**, Bricolage ExtraBold **30 / 16 / 15**, lh **1.32 / 1.319 / 1.322**, **−2 %**, ink, **at least 243.14 / 297.25 / 339.02**
    tall (two lines, two, three: the narrow cards stand mostly empty). **30 → 16 is the frame's, not a leak** (768 and 390 agree); the
    seeded review is the frame's `“Our dance floor was packed from the first song to the last. Absolutely made the wedding.”`, curly marks
    its own;
  - **the foot**, **12 / 10.3 / 8.4** apart, centred: the **cyan disc** (**46 / 39.59 / 32.19**, 2 px ink keyline, the initials as the
    tile's) and **the name** (Figtree Bold **15 / 12 / 11**, lh 1.2 / 1.29 / 1.255) **6** over **the role** (Figtree SemiBold **13 / 11 / 10**,
    lh normal, **at 75 %**): `Sarah & Tom` / `Bride & Groom`. **No seat for `when`** (Lime's rule: ledgered).
- **The pill**, centred under the row: pink `#F8158F`, at least **46 / 39.59 / 38** tall, padded **20 / 17.2 / 14**, a hard **ink drop 4**
  straight down at all three, **`Book now`** (Figtree Bold **15 / 13 / 12**, white) **10 / 8.6 / 7** before a white `↗︎` (`PaperbackArrow2`):
  `PaperbackPill2` on `vm.bookTo`. The seed is `Book Now` (the shared one): a design-1 seed, the frame's case.
- **The ring seal, at 1440 alone**, glyph for glyph the form's (208:64611 against 208:64460: the same 24 letters at the same turns and
  places, the box turned 12°): a **130** box, its centre **137 in from the band's right and 135.24 down** (88 in from the column's right,
  39.24 under its top: it rises into the band's padding, clear of the heading's 860 measure). A pink disc (126.1, a 2 px ink ring), white
  `FIVE-STAR HOSTS • REVIEWED •` (Figtree Bold 11, `FORM2_RING`), a white inner disc (65, 2 px) and the yellow star. **The words are
  `ringText`**, today Paperback `[0]` (layout 1 draws them at 768 and 390 only): `in` widens to `[0, 1]` and its hint names both, seed and
  cap unchanged (`TESTI_RING_PAPERBACK`, the form's seed too). Emptied, the disc and the star stay, bare. While it stands **the head holds
  81.3 at 1440**, so an emptied heading never brings the card's sparkle corner up under the disc's foot (199.3).
- **Effects**: the card's and the current tile's pink offsets and the pill's ink drop, no blur. Turned: the script's box (−2°) and the seal
  (12°); nothing else.
- **The seam's live state**: `cur` (which review the card is on), paged by **the tiles**, which are the rail and its only control (no arrows):
  pressable while live (`pressable`: a `span`, `role="button"`, Enter and Space, `.hv-focus` on the tile, `--hvRing` ink), with `aria-pressed`
  on the current one, each tile a tab stop as `Pager`'s pages are (`pagerKeyboard` takes no arrow keys; *corrected at the build*: this line
  first said it did). **Every review is drawn in one grid cell** (the
  Backline / Midcentury rule): the card's height is its tallest review's, the others `visibility: hidden` and `aria-hidden`, so paging never
  moves the page. **No rail at one review** (`rail`, the seam's rule): the card takes the row; **no card and no rail at none**, the head and
  the pill standing. **The frame lights its middle tile**, where `cur` starts at 0 and the canvas pins the first review on every template:
  resting on the frame's review is the section's call.
- **Many reviews** (`max` 8): the frame draws three. At 1440 and 768 the tiles share the card's height down to a floor (the disc and its
  padding, 70 / 63.59), past which the card grows; **at 390 the row wraps** where the tiles no longer fit at that floor (four idle at 93.44
  and the current at 78 already need about 480 of the 342).

**The section call** (user, 2026-12-16, *Testimonials (11)*, every recommendation): **the seed is the frame's three** at Paperback's
layout 2 alone (`quotesSeed(…, 1)`: *Imran K.* with the shared row's words, *Sarah & Tom* with the frame's review, and a third couple for
`P&S` whose name and words are ours), layout 1 and the other templates keeping theirs; **the card opens on the frame's tile** (the second)
while the reviews are the seeded ones, through a "nothing picked yet" state in the shared `cur` (the media's null sentinel; every other
layout and template draws as before, the digest's proof), and on the first once the artist edits them (*refined at the build*: on the
first once no sample review's words stand in their own row, `testiRestOf`, the media's rule; "edits" alone moved the card off review 2
under the first keystroke typed into it; open call 11.4); **the marks keep the `&`** on this
layout alone (`S&T`, shrunk to the disc where three letters are too wide); **every review is a tile** (Lime's rule in the frame's dress: the
tiles share the card's height down to a floor at 1440 and 768, the card growing past it, and the 390 row wraps).

#### Section 12 — the footer (2026-12-16)

**Verdict: an own tree, `PaperbackFooter2`**, on `s.v1 && s.paperback` (footer design 1, *Statement*, which setup card 2 alone gives: call
3 A), dispatched at `Footer`'s head beside `PaperbackFooter` (the footer owns no hook, and this design holds no state: no guest list). Today
design 1 is **not** layout 1's `PaperbackFooter`, as the planning row says, but Lime's shared `s.limeTree` tree in Paperback's tokens (the
dispatch reads `s.v0`): the placeholder. A `PAPER2_STAGES` entry; the root is the stage, `vm.pad = '0px <surplus>'`.

Read off the three nodes (`get_metadata`, `get_design_context` at all three with their screenshots; the four 1440 assets: the wave, the
seal's disc, its inner disc and its vinyl). Corrections and additions to the planning row:
- **The band** is indigo (`scheme/3/bg` `#3B308F`, Scheme 3) at all three widths, **504 / 781 / 700** tall, the content's own: padded
  **56 / 56 / 49.48** above and **56.03 / 55.96 / 48.98** below, **49 / 49 / 43.1** a side (the 390 frame is a scaled import: its rules
  are 1.761, its sides 43.094 and 43.134), the main block **20 / 18 / 13.54** over the small print. **No wedge and no neighbour read**
  (no `Icon` at (0, −1)): it meets the testimonials' yellow straight, so `vm.seamAbove` is not read and `&above=` changes nothing. **The
  seat is 3 on every row of `SCHEMES_OF.Paperback`**, so `&page=1` and no page draw the same band.
- **The wave** (`208:64644` · `208:9356` · `208:13290`): `#FFD24A` under an 18 % `Icon`, one path a width (three crests), **64.2 / 99.5 /
  89.17** tall at the band's foot: already `PaperbackFooterWave` (`paperbackArt.jsx`, session 0), the frames' own paths. It paints under the
  small print, which stands on it. Past 1440 it stretches with the band (the wedges' rule: the full width, `preserveAspectRatio="none"`).
- **The main block**, **at least 339.59 / 621.64 / 565.28** tall (the narrow frames stand mostly empty under the pill, where the wave rises):
  - **1440: two columns, 56 apart, either side of a 2 px white vertical rule** (the block's height): the left **736.81** (space-between: the
    top row at its head, the statement at its foot), the right **491.19** (the links and the pill, **26** apart, at the column's head; drawn centred down the block until 2026-12-31, `layout-3.md`, section 11).
  - **768 and 390: one column, 21.6 / 15.67 apart**: the top row, the statement, **a 2 / 1.761 white rule** across the column, the links,
    the pill.
- **The top row**, space-between, top-aligned:
  - **the wordmark**: the name in Bricolage ExtraBold **28 / 25 / 18** (lh **1 / 1.008 / 1.013**, −3.5 %), white, one line, then **12 /
    10.8 / 7.84** after it **a 120 / 108 / 78.37 × 2 (1.761) white rule at 60 %**, centred on the name's line. The seed is one line; a
    longer name wraps between words in the room the seal leaves (the seal stands **112 / 100.8 / 74** tall, so three lines and more fit
    beside it before the row grows), fitted to its widest word. The rule holds its width;
  - **the seal**, **112 / 100.797 / 73.962** square, **turned 10°** (CSS, clockwise): a white disc (r **54.32** of the 112 box, a **1.75**
    ink ring), the words **`NOW BOOKING • WEDDINGS • CLUBS •`** (26 glyphs, Figtree Bold **10 / 9 / 6**, ink `#0B0B0B`, Scheme 5's `text2`)
    round it from 9 o'clock clockwise, a white inner disc (r **28**, 1.75 ink ring) and **the header's `vinylMini`** in the middle **29.12**
    (37 % in: the vinyl's own paths at 0.7467, its highlight's stroke 1 where the art's scales to 1.12). The glyph centres stand at **0.403 /
    0.41** of the box (768 / 390), so the baseline at **0.377**, `PaperbackRing`'s and `FORM2_RING`'s ratio (**R 42.26** of 112); the 390
    glyphs are 9.09 in the 112 box, not 10 (the import's rounding: its own size). The ring's turn is read off the frame's render at the
    build (JP-226's recipe). These are the header `badgeText`'s layout-1 seed words (`BADGE_PAPERBACK`), **a field no footer has**.
- **The statement `Let's make your night unforgettable.`** (`Heading 3`): Bricolage ExtraBold **60 / 54 / 39**, lh **0.98 / 0.98 / 0.982**,
  −3.5 %, white, in a measure of **690 / 621 / 303.77** (the column less a right pad of 46.81 / 49 / 0): **two lines at 1440 and 768**
  (`Let's make your night` / `unforgettable.`) and **three at 390** (`Let's make your` / `night` / `unforgettable.`). **No break is typed
  and the line ends in a full stop**, where the shared seed `FOOTER_STATEMENT` types one after `make` (Lime's frames): with it the 1440
  measure sets three lines. `statement` is **not read at Paperback today** (`in: { Paperback: [] }`).
- **The links**, two columns read **down** (`About`, `Top Tracks`, `Media`, `Repertoire` / `Shows/coverage`, `Pricing`, `Enquiries`,
  `Reviews`): **`vm.footerCols`, the halved list, in the seed's own order** (the DOM is the grid's row-major order; the page reads the
  columns). Figtree Bold **16 / 14 / 11**, lh normal, white, the columns **64 / 57.6 / 41.74** apart and as wide as their words, rows
  **19 / 18 / 13.21** on a **18 / 16.2 / 11.71** gap. `Shows/coverage` is the nav's word; Paperback's footer seed says `Shows` (JP-228, QA's
  settled label), which stays (the copy map).
- **The pill**: pink `#F8158F`, at least **46 / 41.375 / 33.46** tall, padded **20 / 18 / 13.03**, a hard **ink drop 4 / 4 / 3.52** straight
  down, **`Book now`** (Figtree Bold **15 / 13 / 11**, white) **10 / 9 / 6.52** before a white `↗︎` (`PaperbackArrow2`): `PaperbackPill2` on
  `vm.bookTo`. **Always drawn** (this footer has no guest list), dropped when emptied. The seed is `Book Now` (the shared one): a design-1
  seed, the frame's case (section 11's).
- **The small print**: a **2 / 2 / 1.761 white rule** across the column, **16 / 14.4 / 10.39** over a row, space-between: **`© 2026 Kai
  Mercer`** (`copyrightOf`, Figtree Bold **12 / 11 / 8**, lh 1.2 / 1.178 / 1.321, white) and **`A JustPay Product`** (Figtree Bold **12 / 11 /
  9**, lh 1.2 / 1.178 / 1.174, **at 80 %**; the 390 frame sets the credit a size over the copyright). Capital P: **the shared
  `FOOTER_CREDIT`**, where Paperback's layout 1 prints `A JustPay product` (JP-228).
- **Effects**: the pill's ink drop alone, no blur. Turned: the seal (10°); nothing else.
- **Not drawn here, read at design 1 today**: nothing of the guest list reaches design 1 (`guestHeading` / `guestEmailLabel` /
  `guestPlaceholder` / `guestButton` and `image` are Paperback `[0]`), and `showBadge`, `statement` and the ring's words must join design 1.
  `vm.footerGuest` / `vm.footMailto` are built for Paperback at every design: design 1 reads neither.
- **The live seam**: the links and the pill are links only live (`extLink` for a web address, `navHref` for a section, `vm.bookTo` for the
  pill); on the canvas, `<a>`s with no `href`. No other control.

**The section call** (user, 2026-12-16, *Footer (12)*, every recommendation): **the seal's words are a new footer field, `ringText`**
(*Seal ring text*, the testimonials' and the form's shape), Paperback `[1]` alone, seeded `Now booking · Weddings · Clubs`
(`BADGE_PAPERBACK`), the footer's `showBadge` its Show / Hide (joining design 1), emptied leaving the disc and the vinyl bare; **both seeds
are the frame's** at this design alone: the statement without the break (`sectionVm` and `fieldSeed` alike) and the credit `A JustPay
Product` (layout 1 keeps `A JustPay product`); **the wave stretches** into the published surplus to the page's edges (the wedges' rule), no
field; **the guest list stays hidden here** by `in` (its content kept, back with *Guest list*), the pill always drawn, dropped when emptied.

### Settled in session 0 — the foundation

**Seats.** Row 1 of `SCHEMES_OF.Paperback` is the table above. Rows 0, 2 and 3 are untouched; layouts 3 and 4 are still
placeholders on row 0's seats.

**The gate and the names** (call 1).
- Each section is `Paperback<Cat>2` on `s.v1 && s.paperback`, with `PAPER2_` tables.
- `vm.pad = '0px <surplus>'` is armed by `PAPER2_STAGES` in `EncoreBuilder.jsx`. The set is empty: each section adds
  its own category when it draws a stage.
- `vm.heroH` was 1080 at 768 and 888 at 390: the frame's outer hero, the 1024 / 900 inner containers plus the fade.
  Desktop kept the frame's aspect, 972 / 1440, which is 797.04 on the canvas, so no number was set there. **Section 1 removed
  it**: `PaperbackHero2`'s height is its content's, which with the seeds is the frame's at all three widths.

**The seam colour** (call 4).
- `sectionVm` takes a fifth neighbour input, **`aboveArch`**: the `arch` of the section above. The canvas (`makeVm`)
  and `PublishedPage` pass `arr[i − 1]?.arch` beside `?.cat`. `PublishedPage` reads both off the array that has
  already dropped an unplayable video.
- `seatScheme(theme, cat, d, page, dev)` is the one seat rule, shared by a section's own seat and its neighbour's
  ground, so the two cannot drift.
- For Paperback at design 1, the five wedge categories (`PAPER2_WEDGE`: media, video, repertoire, gallery, pricing) get
  **`vm.seamAbove`**: the neighbour's ground (`palette[0]` of its seat at its own design). It is `null` where that
  equals the section's own ground (no wedge). With no `above`, or no `aboveArch` (an older caller naming only the
  category), it is the frame's colour.
- No other template and no other design gets the key.
- The harness takes `&above=<cat>:<arch>`. `&above=<cat>` alone keeps its old meaning and gives the frame's colour.
- **Tested in `sectionVm` and through both callers**, though no section draws a wedge yet. Directly (`seam-test.mjs` in
  the scratchpad):
  - The frame's own order at all three widths reproduces the frame's five colours.
  - The dropped video (repertoire under media) is lilac.
  - A mixed layout works: the gallery under a layout-1 repertoire is `null` (both white), under a layout-2 one pink.
  - A moved section works: pricing under the map is pink; the repertoire under the map is `null`.
  - Video `arch=0` folds onto design 1 and takes the wedge.

  Through the callers (`seam-callers.mjs`, each `EncoreSection`'s `s` read off the fiber tree on setup card 2):
  - The canvas: 12 sections, the five wedges white / lilac / white / pink / white.
  - Preview (`PublishedPage`): 11 sections, since the seeded video is unplayable and dropped. The repertoire reads lilac
    from the media; the gallery and pricing keep pink and white.

**The footer** (call 3).
- `FOOTER_DESIGNS = { Paperback: [0, 1, 0, 0] }` (setup card → design) and
  `FOOTER_LAYOUT_NAMES = { Paperback: ['Guest list', 'Statement'] }` live in `data.js`.
- `designCount` / `layoutCount` give Paperback's footer 2. `designOf` folds a stored `arch` through the table, so
  cards 1, 3 and 4 give design 0 and card 2 design 1. `layoutLabel` reads the names. Every other template's footer is
  unchanged: one design, *Footer layout 1*.
- Design 1 carries design 0's caps until section 12 measures them: links label 47, `cta` 36, `copyright` 34, and the
  identity `title` 37.
- At design 1 the panel lists Footer links, Button and Small print. The guest list's four fields, `image`, `showBadge`
  and `statement` are hidden by `in`.
- Design 1 draws the shared tree in Paperback's tokens (the placeholder) until section 12. `PaperbackFooter` stands on
  `s.v0` alone.
- `scripts/digest.mjs`'s `CATS.footer` is 2. Under every other template the `arch=1` file equals `arch=0`'s.
- **Proved with a throwaway arm**, since removed:
  - Cards 1, 3 and 4 wrote `footer:0`; card 2 wrote `footer:1` and drew the arm.
  - The sidebar row read *Statement*.
  - The picker offered exactly *Guest list* and *Statement*, with thumbnails, and a round trip wrote arch 0, then 1.
  - Re-run without the arm: the placeholder draws, 428 / 707 / 661 px tall.

**Art** (`paperbackArt.jsx`, a *Layout 2* block; pure SVG functions, no hook).
- `PaperbackSquiggle` (`PAPERBACK_WAVES`, evenodd, stretched) with `SQUIGGLE_BOX` and `PAPER2_SQUIGGLE` places the curve
  per width: the hero at three, the media at 1440 and 768. The media's 10 % opacity is the caller's.
- `PaperbackWedge({ fill, deep })` is one 110-box path with `PAPER2_WEDGE_H` 56 / 31 / 19.
- `PaperbackFooterWave({ dev })` draws `FOOTER_WAVE`, one path per width, with `PAPER2_FOOTER_WAVE_H`
  64.2031 / 99.496 / 89.1718, in `#FFD24A` at 18 %.
- `paperOffset(dx, dy, ink)` returns the hard shadow (the offsets are under *Seen at planning time*).
- Layout 1's doodles cover the rest: the speaker is `speaker` at 0.35, the bio's and media's record `vinyl` +
  `vinylBurst`, the arrow `arrowIndigo`, the cup `trophy`, the footer's record `vinylMini`, the stars and sparkles
  `star` and `PaperbackSparkle`, and the gallery seam's blob `blobIndigo`.
- The play, tick and `+` discs are type glyphs (open question 2).

**Photography** (call 5). No new file. The 1440 frame's 19 photographs are covers of layout 1's eleven (matched by eye;
ten pairs scored by a crop search; shot-2 checked at its found crops):

| Slot | Photo |
|---|---|
| hero, bio | shot-2 |
| media fan, back two | bio, viewer |
| media fan, front | hero |
| video stage | bio |
| video avatar | avatar |
| video thumbnails | hero, viewer, shot-1, shot-2 |
| gallery feature | viewer |
| gallery tiles | shot-1, shot-2, shot-3, shot-4 |
| form portrait | hero |
| form's two photographs | shot-7, shot-4 |

The 20th fill is the map's road drawing (section 9's). The download returns 20 fills per narrow master: all 20 sampled
at 768 and 390 re-crop the same photograph per slot (checked by eye on a contact sheet). The rest of the narrow fills
are unchecked; each section checks its own.

**The mechanism.**
- `defaultImages(cat, theme, design)` and `defaultTrackArt(cat, theme, design)` read a layout's own list
  (`SEEDS.<T>.layouts[d][cat]` as an array, `layouts[d].rowArt[cat]`) before the template's. `defaultImage` skips a list
  row.
- Seven call sites pass the design: `sectionVm`'s `vm.images`, its row art and `galOpenCaption`; `EditPanel`'s identity
  fallback and `fieldSeed`; the tracks seed in `repeaterRows`; and `photoList`, which the canvas photo editor shares.
- `headerFocus` counts a layout's header seed as a seed, so it keeps each layout's own crop.
- Written now: `layouts[1]` header and bio shot-2, the form's `image` (portrait) the hero.
- **Left to the sections:**
  - the media's fan covers (section 3);
  - the video's stage and thumbnails (section 4). Its thumbnails fall to Retro's `ROW_ART.video` until then, as at
    layout 1. Video `arch=0` also folds onto design 1, so a video added to a layout-1 page would show the layout-2
    stage photo;
  - the gallery's order (section 5);
  - the form's two photographs (section 10, call 6). The form's `photo` still takes no design (`defaultImage(…, 'photo')`
    reads `seed.photo`), so section 10 widens it. Until then the placeholder draws the hero twice.

**Verification.**
- **Two-server digest**: old `96cdde6` on :5181, this tree on :5182, 1,470 renders a side, ports and cache-busters
  normalised.
  - Static: 30 files differ, all theme 6 at design 1. That is bio, footer, form, gallery, header, map, media, pricing
    and repertoire at `arch=1`, and the header at `arch=5` (which folds onto design 1), three widths each.
  - The `&live=1` pair, run one side at a time, differs in exactly the same 30.
  - **Themes 0–5 and 7–9: zero rows. Paperback `arch=0, 2, 3`: zero rows.**
  - The 30 are the new seats, the header's and bio's shot-2, the form's portrait, and the placeholder footer, all
    stated above.
- **The builder**: Paperback through all four setup cards with no console error, then card 2 at Desktop, Tablet and
  Mobile: 12 of 12 section wrappers drawn, none under 20 px.
- `npm run build` passes. `limits.mjs footer --themes=6 --seeds`: 0 seeds over their caps.
- CLAUDE.md names `aboveArch` beside `above` / `below`, and Paperback's two footer designs. The rest of the CLAUDE.md
  paragraph and the `notes/` files wait for the sweep.
- Before pictures: `shots/pb-l2-before-{desktop,tablet,mobile}/` in the job scratchpad
  (`/Users/rambutan/.claude/jobs/656a237d/tmp/pb2s0/`, which goes when the job is deleted), and
  `shots/pb-l2-after-{desktop,mobile}/` of the reseated placeholders. Beside them are `frames/frame-{1440,768,390}.png`,
  whole-master exports only 580 / 271 / 152 px wide and too small to read. So each section screenshots its own three
  nodes (the table's ids) at its step 2. There is also the legible 1440 hero, `frames/frame-1440-hero.png`.

### Settled in section 1 — the header

What the next sections reuse, all in `EncoreSection.jsx` beside `PaperbackHero2` unless named:
- **`PaperbackPill2({ s, label, to, u, P, bg, fg, offset, style })`**, the frames' 999 pill: a Figtree Bold label, then the
  arrow, on a hard `paperOffset(0, offset, ink)`; `P` is a `{ h, pad, size, gap }` box in frame px. A link only live (`#to`).
  The bar's `Book now` (yellow, indigo ink) and the name card's `Enquire about a date` (pink, white) are its two uses.
- **`PaperbackArrow2({ color })`** is the frames' `↗︎` (Inter Bold, which Google's subsets lack): an svg 0.754em wide (the
  advance `PB2_ARROW_EM` in `data.js`) and 0.559em tall, its ink flush right, raised 0.148em off the label's line-box centre,
  a 17-unit stroke of 100. All three widths' render bounds agree to 0.01em, so the em numbers hold at any size.
- **`●`** (Figtree's subset has none) is a disc 0.79em across, 0.04em in, 0.31em before the words: the availability pill.
- **`PaperbackBar2`** is the bar, shared by the hero and the pinned bar (`PinnedOwnRow`'s Paperback v1 arm, which pads it
  `pinY` 16 / 16 / 12 frame px on `StuckBar`'s white band and hairline); **`PaperbackMenuPill`** the outlined `Menu` pill, which
  says `Close` on the pinned bar while its list is open and as the open menu's closer (`closes`; `RightMenuRow`'s new
  **`closer`** render prop seats it where the X stood, so Book now does not move). The open menu's links are layout 1's
  `PaperbackNavPill` with a 1 px ink keyline (`line`), since the menu is white.
- **`vm.pb2Nav`** (`paperback2NavFit` in `data.js`, `PB2_NAV`): `{ inline, links, gap, clear, pillGap, mark }`; `barIsInline`
  reads it, and `centredNavFit` skips Paperback's design 1 (its `vm.navBar` would have spoken for the bar).
- **The header's own seeds**: `headerCta1Seed` (`Book now` at Paperback design 1; `cta1Seed` is the form's submit too, so it
  was not widened), `HERO2_PAPERBACK` (availability, subtitle, `hello!`, the place line, the seal's `Most booked`), and
  `defSeed` now reads a per-design table, `DEFS_BY_DESIGN` (the subtitle).
- **A block field's cap** (`type: 'area'`, which `limits.mjs` does not line-test) is the most prose that holds the block at
  its seeded height at all three widths (the root's height under the harness, `&noclamp=1`): subtitle 95, faceBody 108,
  placeBody 153 here. A name of one word too wide for its column even at the half-size floor breaks inside the word, as every
  template's does; the cap (80, `--sweep`) counts characters, not word length.
- **The stage** is the root's child, inset by `margin: 0 <surplus>` (the root bleeds), `containerType: inline-size`; the
  decoration layer is its own container as wide as the root, so it scales past 1440 where the stage stops.

### Settled in section 2 — the bio

What the next sections reuse, beside section 1's:
- **`PAPER2_STAGES` is live**: a section in it gets `vm.pad = '0px <surplus>'`, and its tree's root is the stage itself (`containerType:
  inline-size`, `u(v)` in cqw, the insets in a child), layout 1's shape. The header is the exception (its root bleeds; section 1).
- **A white keyline on a photograph is padding on a white ground, not a border**: Chrome snaps a border to whole pixels (the 8 frame px
  drew 6 on the 1180 canvas); the picture inside is clipped at the inner radius (`r − keyline`), as Figma's inside stroke leaves it.
- **A fitted Bricolage head at layout 2 multiplies `titleWordEms` by 1.13** (layout 1's tier titles' factor) and counts the clamp's `…`
  at 0.722 tracked: the ems table is read at 1000 px, and the optical axis sets a smaller size wider (1.061 at the desktop's pinned 56, up
  to 1.13 at 12 px narrow). Without it a 34-letter word broke inside itself at 390.
- **`StepsField` takes a `words` prop** (noun, placeholders, the blank row's line), so a `{ title, sub }` repeater of another section
  reuses it (`kinds`); the defaults are the steps' own.
- **Art that points at copy hangs off the copy's box** (the arrow and the 390 sparkle off the heading), so an emptied or wrapped line
  moves it along; art that decorates the band hangs off the stage.
- **Proofs (2026-12-14, uncommitted):** the harness at 1440 / 768 / 390 lands every part within 0.1 frame px of the frame (heights
  855.97 / 1229.28 / 918.13 against 856 / 1229 / 918), live too; the published tab holds 856 at 1440, 772.8 at 1300 (zoomed), the 1440
  stage at 1920, and *See pricing* scrolls to the pricing section. `reach.mjs 6`: only the bio's rows moved, each to its new `in` or
  `IDENTITY_READS` row. `limits.mjs bio --themes=6 --designs=1` (twice, the second on a quiet server), `--check` 0 failing (the heading
  the floor at 390), `--seeds` 0 over (bio, header, form, every template). `inline-probe` (8 slots a width, 0 failing; layouts 1, 3
  and 4 unchanged), `photo-probe` (`--check`, `--blank`, `--drop`), `focus-probe --prime` (8 controls a width; Retro's layout-4 form
  27): PASS. The two-server digest against ff5160f: 3 of 1470 renders differ on the canvas and 3 of 1470 live, theme 6's bio at
  `arch=1` at the three widths alone. `npm run build` clean.

### Settled in section 3 — the media

What the next sections reuse, beside sections 1's and 2's:
- **A section with state stands after its hooks and seam** (`Media`'s `if (s.v1 && s.paperback)`, behind the layout-1 own trees) and
  takes what it draws from the seam (`at`, `now`, `track`, `onPick`, `audio`); the `<audio>` is mounted once at the root.
- **A band that bleeds past 1440** draws its squiggle in its own `containerType: inline-size` layer, `left` / `right` at `-surplus`, so
  it scales with the window (section 1's rule), and its wedge spans the same; the stage root clips `overflow-x` narrow alone.
- **An ink keyline on a disc, a bar or a rule is an inset box-shadow**; on a photograph, padding on an ink ground (section 2's white
  keyline, in ink). Chrome snaps borders to whole pixels.
- **A frame's resting state names the bar over the list's lit row** when the two disagree: the frame lights row 01 while its bar
  plays track 03; the page lights the row the bar names (`at`), so canvas and published page agree at rest.
- **A turned script line's cap is measured `--upright`** (`limits.mjs`): the frame turns the eyebrow's column-wide box −2° about its
  centre, so a long line's right end rises past the head's box into the padding above, and Caveat's ascenders cross the turned
  corner; the line test still binds (one line at 390).
- **A row's companion copy shrinks beside its heading** (`flex: 0 1 auto`, wrapping right-aligned), so `limits.mjs` caps it at the
  room beside the seeded heading instead of letting it squeeze the heading out.
- **The focus box ranks `listHeading` by its type**, as `title`: `Top tracks` is the eyebrow's `top tracks` to the case-blind match,
  and the eyebrow stands first (`findFieldNode`).
- **`PHOTO_HEAD`** (data.js) is `INLINE_HEAD`'s twin for pictures: a repeater whose pictures the canvas draws only some of;
  `drawnRows` (EncoreBuilder.jsx) names the drawn rows, and the rest are ledgered *live-only*. **`mediaCueOf`** (data.js) is the
  resting track (`vm.mediaCue`) and the fan's seats, shared by `sectionVm` and the photo ledger.
- **Proofs (2026-12-14, uncommitted):** the harness at 1440 / 768 / 390 lands every part within 0.3 frame px of the frame (heights
  842.2 / 1765.9 / 1367.3 against 842.25 / 1765.95 / 1367.4), live too (row 04 plays track 4 and moves the fan, the bar and the lit
  row; a side card turns to the front; the middle disc pauses); the wedge takes the bio's and the header's white and the repertoire's
  pink (`&above=`); the published tab holds the 1440 stage at 1920 with the squiggle and the wedge across the window. `reach.mjs 6`:
  only the media's rows moved, each to its `in` row. `limits.mjs media --themes=6 --designs=1` (`--extra-lines=tracks.title`; the
  turned scripts `--upright`), `--check` 0 failing, `--seeds` 0 over (media, header, bio, form, every template). `inline-probe`
  (12 slots a width, 0 failing, 0 dead click), `photo-probe` (`--check`, `--blank`, `--drop`: 3 covers hit, 2 ledgered),
  `focus-probe --prime` (22 controls a width, *List heading* boxing `Top tracks`): PASS. The two-server digest against bac9c2b: 3 of 1470 renders differ on the
  canvas and 3 of 1470 live, theme 6's media at `arch=1` at the three widths alone. `npm run build` clean.

### Settled in section 4 — the video

What the next sections reuse, beside sections 1's to 3's:
- **`PaperbackPill2` takes `ext`**, an outbound address through `extLink` (live alone, a new tab), beside `to`'s in-page anchor; with
  neither the pill is drawn and links nowhere.
- **A stage and a list of the same repeater**: the list draws every row but the stage's (`at`), and `drawnSeq` / `drawnRows`
  (EncoreBuilder.jsx) name the stage first, so the inline editor pairs the stage's copy with its row and `INLINE_HEAD` ledgers what
  the stage does not print (its `desc`).
- **A repeater's seed and columns can be a design's own**: `videoSeed(themeName, design)` and `videoCols(themeName, design)` (data.js),
  read by `sectionVm`, `repeaterRows`, `VideosField` (`cols`) and `limits.mjs`; a seeded row carries a `seed` tag beside `art`
  (`videoSeedRow`), so it is still the seed's on another layout. `limits.mjs`'s `rowsAt` writes a video's value into every row here.
- **`INLINE_OFF` can switch a column off everywhere and back on at one design**: `'*.*.video.videos.meta'` with a `null` row at
  `'Paperback.1.video.videos.meta'` (`inlineRule` takes the narrowest scope that names the key, and `null` is *on*). **A new repeater
  column is a slot only once `INLINE_ROWS` (EncoreBuilder.jsx) names it**: until then its copy opens nothing and the probe counts it
  *unhit*, not failing, so read the slot list, not only the verdict.
- **A name printed inside a composed line** (the byline: name, tick, views) is capped in `IDENTITY_CHARS[cat].title`, measured by hand
  on the line's height: `limits.mjs`'s `who.title` reads the name's own seat, which never wraps on its own.
- **`reach.mjs` takes `ONLY=<prefix>`**, so a section's probes run on all ten templates without the rest; the video's probes are new.
- **The focus box ranks `followCta` by the node that is its value alone** (`findFieldNode`, the `releaseFormat` rule): `follow` is
  inside the byline's `followers`, which stands first, and the probe's `ok` only says the boxed node holds the value, so read a
  label's box coordinates, not the verdict (section 3's `Top tracks` again).
- **The harness takes `&embeds=0`**, a page that cannot embed YouTube (a `file://` tab), so a live video's link-out arms can be rendered.
- **A YouTube cover in a box that is not 16:9 is scaled** (`ytCover`): hqdefault is 4:3 with the picture letterboxed in it.
- **Proofs (2026-12-15, uncommitted):** the harness at 1440 / 768 / 390 lands every part within about 1 frame px of the frame (heights
  962.0 / 1085.7 / 1127.9 against 962 / 1085.78 / 1128); live, the stage and each playable row are the seam's buttons (a press mounts the
  embed on the stage and the replaced video returns to the list; no bar; the disc only on a row that plays), and with a channel Follow and
  View all link to it in a new tab; the wedge is the media's lilac (`&above=media:1`, and with no neighbour named), none under a white
  neighbour; every field at its cap at once, and 0, 1, 2 and 6 videos, and every label emptied: no sideways scroll at any width; the
  published tab holds the 1440 stage at 1920 with the wedge across the window and plays a pressed row. `reach.mjs 6`: every row as
  section 3 left it, plus the new video probes, each at its `in` (all ten templates with `ONLY=video.`). `limits.mjs video --themes=6
  --designs=1`, `--check` 0 failing, `--seeds` 0 over (video and header, every template). `inline-probe` (22 slots a width, 0 failing,
  0 dead click; Lime's and Midcentury's layouts 2 and 4 still PASS), `photo-probe` (`--check`, `--blank`, `--drop`: 2 slots, the stage
  and the avatar), `focus-probe --prime` (29 controls a width; *Follow button* boxed the byline's `followers` until `followCta` was ranked, then each
  label boxes its own copy, read by its coordinates): PASS. **The panel's clearing path**, oEmbed answered by canned JSON (setup
  card 2): a link in row 0 lands the answer's title, clears `desc` / `meta` / `length`, sets `by` / `byFor` and fills `channel` (the
  canvas byline then reads the channel and no views line, the bar no total); row 1's views line edited first survives its link while
  its untouched seeded columns clear; Lime's layout 2 still clears its seeded description and lands the title. **Link-out**
  (`&live=1&embeds=0`): the stage and each linked row are `<a target="_blank">` to YouTube, no button arm, no iframe, at three widths. The two-server digest against
  74cd8d9: 6 of 1470 renders differ on the canvas and 6 of 1470 live, theme 6's video at `arch=0` (the fold) and `arch=1` at the three
  widths alone. `npm run build` clean.

### Settled in section 5 — the repertoire

What the next sections reuse, beside sections 1's to 4's:
- **A layout-2 tree can stand inside the seam's own design branch**: `PaperbackRepertoire2` is dispatched in `Repertoire`'s `if (s.v1)`,
  after `status` and before Lime's block, handed `g` the way layout 1's trees are. The seam's `filtered` holds the song objects
  themselves, so `t === s.songs[0]` names the artist's first song wherever a filter or a page draws it.
- **A repeater's seed can be a design's own without new columns**: `songSeed(themeName, design)` (`SONGS_PAPERBACK2`), read by
  `sectionVm`, `fieldSeed`, `EditPanel`'s seed switch and `limits.mjs` (`videoSeed`'s four readers).
- **A heading seeded where other layouts derive it**: `REP2_PAPERBACK.heading` in `sectionVm` **and** `fieldSeed`, and the derived value
  moves to keys of its own (`vm.repCounts[n]`, the cased count for every match count, so the live count needs no new seam state).
- **A line kept on its neighbour's row, so its cap is measured there**: the heading `flex: none` with `maxWidth` the row less the
  sparkle, the count `flex: 1 1 0` set right and wrapping. With `flexWrap` the note dropped under the heading and measured 144.
- **A tag in a row takes a share of it, not what it likes**: `pillMax`, half the text room the disc and the `+` leave, with an
  ellipsis inside, so the title keeps its half and both caps are measured against it (Backline's and Midcentury's 60 % rule, here 50 %).
- **A pager of fixed slots**: `calc((100% - 6 * gap) / 7)`, the frame's seven `flex: 1` pills; the held window never passes five labels.
- **A doodle that runs into the next section** stands in a bleed layer with no `containerType` (so `u()` still reads the stage),
  `overflow: hidden`, clipped at the section's foot; the next section's frame draws its own piece.
- **`limits.mjs --extra-lines=songs.title`** where the rows hold two lines without growing (1440, 768) and 390 wraps by design.
- **Proofs (2026-12-15, uncommitted):** the harness at 1440 / 768 / 390 lands each part within about 1 frame px of the frame (heights
  904.2 / 859.6 / 655.2 against 904.05 / 859.99 / 654); live, a chip filters (Club: 7, Valerie's yellow row gone) and the count follows,
  `queen` finds 2, `zzzz` prints *No songs match that.*, page 2 and back, Enter and Space on the chips and the pager, Tab walks the chips,
  the search and the pager, each ringed in ink (the search by `.hv-search`); the wedge is the neighbour's ground (white with none named,
  the media's lilac under `&above=media:1`, none under another pink section); 0, 1, 5, 10 and 60 songs, every field at its cap at once and
  every label emptied, canvas and live at three widths: no sideways overflow, no page error; the published tab at 1920 / 1440 / 768 / 390
  (the band and wedge across the window, the blob at its left edge, no sideways scroll; a chip, the search and page 2, the section held at
  904.3 on page 2). `reach.mjs 6`: section 4's rows plus `countNote` and `mostLabel` at layout 2 (4/6: 390 draws neither), and the same
  on all ten templates with `ONLY=repertoire.`. `limits.mjs repertoire --themes=6 --designs=1 --extra-lines=songs.title`, `--check` 0
  failing, `--seeds` 0 over. `inline-probe --cat repertoire --width 1440,768 --check`: PASS (23 slots hit a width: the heading, the note,
  the tag, ten titles and ten artists; 4 paged, 33 off, 0 dead click; the 29 unhit are the numbers, `12 songs`, its dot, the chips, the
  hint and the `+`). `focus-probe --prime`: 48 controls a width, the heading, the note and the tag each boxing its own copy (read by
  their coordinates), a song's cell no box (by design). `photo-probe` `--check`, `--blank`, `--drop`: PASS (no slot). The two-server digest against
  2c42f1a: 3 of 1470 renders differ on the canvas and 3 of 1470 live, theme 6's repertoire at `arch=1` at the three widths alone.
  `npm run build` clean.

### Settled in section 6 — the gallery

Section call 6 (the user's, 2026-12-15, every answer as recommended): **`View list` opens every photo** live, full screen, on the large
photo's slot (the canvas draws it as a picture; it is a phone visitor's only way to more than one photo); **the phone draws the frame's one
photo**; **the tag is a field and the disc plays the gallery's YouTube link**, drawn only while one is set (so a seeded page shows the tag
alone; live, the video plays in the large photo's place); **the label is one field seeded per width** (`View list` at 1440 and 768,
`Gallery` at 390; once typed, the same words at every width). What the next sections reuse:
- **A layout-2 tree in the seam's design branch that keeps its own seats**: `PaperbackGallery2` is dispatched in `Gallery`'s `if (s.v1)`
  after `active`, handed `{ pick, setPick, src, setSrc }` and nothing of `home` / `railSlot` (six-tile seats). The large photo is slot 0 at
  rest, a visitor's pick live (a tile moves in and turns pink; a second click hands it back); the tiles are slots 1–4, fixed.
- **A second neighbour key beside `vm.seamAbove`**: `vm.blobAbove`, true where the section above is the layout-2 repertoire (`designOf`,
  so a stored arch past the rows folds) or where no caller names the neighbour. A lilac wedge under a moved media carries no blob.
- **One blob across a seam is drawn in one layer, not two antialiased edges**: with the blob, the wedge is a box whose ground is the wedge's
  colour, cut to the slant by `clip-path` and holding the blob (section 5's own box, `PAPER2_REPERTOIRE[dev].blob`, measured from this
  section's top). A box's ground and its overflow clip land on whole pixels, so the row it shares with the repertoire's blob is one colour;
  the wedge svg's antialiased top edge had drawn a pinker line through the blob at 1920 (`clip-path` polygon's right edge at 3 / 110 of the
  height, `PaperbackWedge`'s own `M0 0H110V3L0 110Z`). Without the blob the svg stands as before.
- **A disc placed by share, not by centre**: the play disc's centre at 46 % of the photo's height at all three widths, so it holds when the
  card stretches to a wrapped heading.
- **A full-screen viewer in an own tree** is a sibling of the stage (a fragment), never inside the `containerType` box: layout 3's recipe
  (focus and scroll lock off a callback ref with a React 19 cleanup, Escape, the arrow keys, a click outside closes), in the template's pink,
  white and ink. It walks the filled slots only (`n / N`).
- **A heading fitted against its neighbour's seed**: `titleWordEms` (×1.13, the layout-2 rule widened to the gallery) against the side
  column less the seed label's width and gap; the label takes at most a third of the row and wraps past it, so both caps are measured on
  the row.
- **Seeds and fields**: `GALLERY2_PAPERBACK` (`data.js`): `kicker` `MTV` and `heading` `“Mood Swing”` (each in `sectionVm` **and**
  `fieldSeed`), the new `featureTag` (`Featured reel`) and `viewLabel` (`View list` / `Gallery`; an emptied label reads its seed again, since
  it is the viewer's only way in). `kicker` and `youtube` widen their `in` to design 1 for Paperback; `railLabel` leaves it (no credit line).
  `SEEDS.Paperback.layouts[1].gallery`: the viewer, shots 1–4, 6 and 7.
- **Photos the canvas does not draw are ledgered by `PHOTO_HEAD`** (`Paperback.1.gallery.images`; `drawnRows` gives slots 0–4), so the
  photo slots past the fifth are not offered on the canvas and the panel keeps them; `photoSlots`' `images` branch now reads `PHOTO_HEAD`
  as the media's tracks do.
- **Caps** (`limits.mjs gallery --themes=6 --designs=1`): `kicker` 41, `heading` 19 (768 binds, two lines), `featureTag` 34, `viewLabel` 15;
  `IDENTITY_CHARS.gallery.title` is `null` at design 1 (no name printed). `--check` 0 failing, `--seeds` 0 over.
- **Proofs (2026-12-15, uncommitted):** the harness at 1440 / 768 / 390 lands each part within about 0.5 frame px of the frame (heights
  806.76 / 570.03 / 437.97 against 807 / 570 / 438; the tiles at 172.68 down, the frame's 172.7; the 390 heading at 360.38, the frame's
  360.39); the wedge and blob under `&above=repertoire:1`, the wedge alone under `media:1`, none under `bio:1` or `repertoire:0`; 0, 1, 4 and
  12 photos keep the height (an empty slot draws the initials); every field at its cap at once and each alone: nothing clips (the 768 kicker
  wraps, open call 6). Live at 1440, 768 and 390: a tile moves into the large photo and turns pink, a second click hands it back; the disc
  mounts the player and a tile stops it, or links out with `&embeds=0`; `View list` (`Gallery` at 390) opens the viewer on the large photo's
  slot, the arrows step, Escape and the X close, the page's scroll is locked while it stands; with no photo the label is a picture. Tab
  walks the disc, the label and the four tiles, each ringed in ink (`.hv-focus`, 2 px at 3, round on a tile and the disc). The published
  tab at 1920 / 1440 / 768 / 390: the wedge and blob across the window under the repertoire, the two blob boxes within 0.1 px, the seam row
  one colour through the blob (zoomed at 1920, 768 and 390, and on the 0.82 canvas at 1× and 2×), no sideways scroll; a tile, the viewer
  (3 / 7, → 4 / 7, Escape) and no page error; with the viewer open over the pinned bar (visible, not inert) the pointer finds the dialog at
  the bar's strip and the X's own path at the Close disc's centre, at 1440, 768 and 390. `reach.mjs 6`: against section 5's run only
  `kicker` (layout 2 at 1440 and 768), `railLabel` (layout 2 gone), `featureTag`, `viewLabel` and `youtube` (layout 2) moved; with
  `ONLY=gallery.` on all ten templates `featureTag` and `viewLabel` move Paperback's layout 2 alone, and `youtube` moves layout 1 (live, 3
  of 6) on every template as before and layout 2 at Paperback alone. `inline-probe --cat gallery --width 1440,768 --check`: PASS (4 slots
  hit a width: the tag, `MTV`, the heading, `View list`; 0 off, 0 unhit). `photo-probe` `--check`, `--blank` (5 appended) and `--drop`: PASS
  (slots 0–4 hit, 5 and 6 off through `PHOTO_HEAD`; the large photo 143 / 144 points open, the tag over one). `focus-probe --prime`: 5
  controls a width, each label's box on its own copy (`MTV` over the heading at the side column's left, the tag at the photo's corner, `View
  list` at the right; the empty YouTube link no box). Regressions on the shared `photoSlots` / `drawnRows` path, `--cat gallery` at 1440 and
  768: Paperback layout 1 (`inline-probe` 5 slots, `photo-probe` 7 slots, 0 off) and Midcentury layout 2 (`photo-probe` 7 slots, 0 off;
  `railLabel` hit at 768, not drawn at 1440): PASS. The two-server digest against 34e0261: 3 of 1470 renders differ on the canvas and 3 of
  1470 live, theme 6's gallery at `arch=1` at the three widths alone (theme 6 re-run after the ring: 3 of 147, both). `npm run build` clean.

### Settled in section 7 — the pricing

Section call 7 (the user's, 2026-12-15, every answer as recommended): **the frame's plan, Featured** (the sample Wedding Set is the frame's
`£1,200`, blurb, four features and length, ticked Featured; the card opens on the first Featured package, else the first, on the canvas
and live); **name pills under the chips** pick the package (drawn while there are two or more; live by click, Enter and Space); **the
chips are a section list field** (`perks`, seeded `Per event, Custom brief`, at most 3, coloured by place, the same for every package);
**the seal on Featured, and a length column** (the trophy on every package, `MOST BOOKED` on the Featured one alone, its words the existing
`badgeRing`; `tiers[].length` seeded on the Wedding Set). What the next sections reuse:
- **A layout-2 tree that keeps the seam's state**: `PaperbackPricing2` is dispatched in `Pricing`'s `if (s.v1)` after `sel` and `t`,
  handed `{ chip, setChip }`. `tierRest` is −1 at design 1, so `chip` is −1 until a visitor presses a pill and the card falls back to
  `vm.tierShown`; the seam's `tierBookTo` is the pill's target.
- **A resting row chosen by a flag, on the canvas and live alike** (`tierShownOf` in `data.js`, `vm.tierShown`), and the inline ledger
  reading the same row (`drawnRows`' pricing branch, read through `INLINE_HEAD` alone).
- **A design-aware page reader**: `pageTiers(sections, themeName)` takes the pricing section's own design's seed, so the calendar's
  package step lists what the pricing card shows (both callers pass the theme's name).
- **A repeater column shown per design**: `tierCols(themeName, design)` → `TiersField`'s `cols` (the video's `videoCols` precedent); the
  column's cap is `null` at every other design and `*.*.pricing.tiers.length` ledgers it off everywhere else.
- **Glyphs no loaded face holds are drawn** (`✦ ★ ↻ ⚡ ✓`), and **ink keylines are inset shadows** (the card, the idle pills, the tick discs).
- **`limits.mjs` probes a repeater on the row the design draws** (`rowsAt`: `tierShownOf`'s row at Paperback's layout 2), and `seedOf`
  reads that row's seed.
- **Seeds and fields**: `PRICING2_PAPERBACK` (`eyebrow` `pricing`, `heading`, `cta` `Enquire about this set`, each in `sectionVm` **and**
  `fieldSeed`; `perks`), `TIERS2_PAPERBACK` through `tiersSeed(themeName, 1)`. `eyebrow` and `badgeRing` widen their `in` to design 1;
  `images`, `note`, `featsLabel` and `sub` leave it (no seat). Caps: `notes/pricing.md`, *Paperback · layout 2*.
- **Proofs (2026-12-15, uncommitted):** the harness lands 802.95 / 860.31 / 898.23 with one package against the frames' 803 / 860 / 898
  (899.98 / 967.2 narrow with the seeded three: the picker's row); at 1440 the card stands 2 px right of the frame's, the seal's centre
  within about 1 px, the pill at 756–968 as the frame's. The wedge is the neighbour's ground: white under `&above=gallery:1` and `bio:1`, pink under `map:1` and
  `repertoire:1`, and none under an indigo neighbour (`map:0`, `pricing:1`). Stress (0, 1, 3, 6 long-named
  packages; one with 12 features, a range price and every field long): nothing crosses the seal or clips, the pills wrap into rows, a range
  takes two lines, an empty list draws *No packages yet.* Live in the harness at 1440, 768 and 390: a click, Enter and Space pick a package,
  `aria-pressed` follows, the seal leaves with the Featured package and returns with it, the ring is white 2 px (`.hv-focus`), and the height
  never moves. **The published tab** at 1920 / 1440 / 768 / 390: 802.5 / 803 / 900 / 967.2 tall under the gallery, the wedge across the
  window, the card on the 1440 frame's seat with 240 px gutters at 1920, no sideways scroll, no page error; a click and Enter pick, and
  *Enquire about this set* lands `#form` at 78.6 under the 79 px pinned bar. It caught one bug the harness cannot (it never mounts
  `PublishedPage`): `pageTiers(sections, T.name)` read `T` before its `const`, and the first publish threw; `T` now stands first.
  `reach.mjs 6` against section 6's run: only `pricing.eyebrow` and `badgeRing` (layout 2 gained), `featsLabel` (layout 2 gone) and the new
  probes `perks` and `tiers.length` (layout 2) and `sub` (layouts 1, 3, 4) moved; with `ONLY=pricing.` on all ten templates `perks` and
  `tiers.length` move Paperback's layout 2 alone, `images` and `note` move layout 2 on every template but Paperback, and `sub` every layout
  but Paperback's 2. `limits.mjs`: *Caps* in `notes/pricing.md`. `inline-probe --cat pricing --width 1440,768 --check`: PASS, 20 slots hit a
  width (the eyebrow, heading, quote, review count, rating, both highlights, the three names through the pills, and the shown package's
  length, name, blurb, price lead and amount, unit, four features and the pill), 22 off; the ring and the `·` unhit. Regressions,
  `--cat pricing` at 1440 and 768: layouts 1 and 2 of all ten templates and Paperback's 3 and 4, PASS, 0 dead click. `photo-probe`
  `--check`, `--blank` and `--drop`: PASS with 0 pricing slots (the whole page: 14 slots a width, the gallery's 6 and 7 off). `focus-probe
  --prime --cat pricing`: 44 controls a width, 0 failing; each label's box on its own copy (the script at the head's left, the heading, the
  quote, Review count and Rating side by side, the two highlights, the unit beside the price, the pill; *Badge ring text* on the seal's
  disc, 83 × 83 at 1440); the package cells draw no box (a repeater's). It first failed Rating as STALE: `reviews · rating` was three text
  nodes in one span, so the rating's smallest element was the whole line; each value is its own span now. The two-server digest against
  7026a72: 3 of 1470 renders differ on the canvas and 3 of 1470 live (run one side at a time), theme 6's pricing at `arch=1` at the three
  widths alone. `npm run build` clean.

### Settled in section 8 — the calendar

Section call 8 (the user's, 2026-12-15, every answer as recommended): **the tabs are links** (`Available dates`, `Packages`, `Enquire` to
this section, pricing and the form; each dropped where its section is absent or its words emptied; three label fields seeded with the
frame's words; the dot on the first; 390 draws the first alone); **`Book Kai®` is the calendar's `eyebrow`**, seeded `Book <first word of
the name>®` until typed, not drawn when emptied; **the arrow books, the row picks** (each arrow a Book link to the form, else pricing, named
for screen readers by `slotCta`; a click on an open row picks it live and the yellow card follows the pick, the cued `open` at rest; blocked
rows dim and their arrow links nowhere; no foot); **the frame's seed, split** (the Wedding row's `From £2,200` at this layout, each price's
leading words set small over the amount, the 390 row without them and with the short weekday). What the next sections reuse:
- **A tree after the seam's pick**: `PaperbackCalendar2` is dispatched in `Calendar`'s `if (s.v1)` after `want` / `hit` / `cur` / `line`,
  handed `{ cur, setSel, blocked }`; the published row pick is the seam's `sel`, and the arrows link where Lime's foot pill did (`calBookTo`).
- **A resting cue that follows seeded rows live**: at this layout `sectionVm` moves a seeded, passed `open` to the first row (counted from
  today, as the seeded rows are), unless that day is booked or past; a typed `open` keeps the seam's rule.
- **A price split into a small lead and the amount** (`slotPriceParts` / `slotPriceCut` in `data.js`, `vm.calSlots[].priceParts`), with the
  inline editor's part slots `price.lead` / `price.amount` cutting alike (`priceWrite(…, slot)`); pricing's `priceParts` is untouched.
- **Link fields that drop with their section** (`vm.calTabs`: label, target; filtered on `navSections`), the dot on the section's own.
- **A per-design repeater seed** (`slotsSeed(themeName, design)`), read by `sectionVm`, `repeaterRows` (so `slotsVal`) and `limits.mjs`.
- **Labels bounded to the room beside a fitted heading** (`maxWidth: calc(100% - hw - gap)`), so a long label wraps there and never squeezes
  the heading; a `↓` held to its word by a no-break space (the labels trimmed in `sectionVm`, so a trailing space cannot undo it).
- **A pressable row beside a link, never round it**: the row's copy is one `role=button` element (`aria-pressed`, Enter and Space, the
  `.hv-focus` ring) and the arrow a sibling `<a>`, with the mouse handler on the card, so nothing interactive nests.
- **Art that hangs from the row it belongs to, and goes with it**: the sparkle is absolute in the heading row, not the band, so a wrapped
  row above moves it with the heading; it is not drawn without the heading; the row keeps a floor while it carries the labels too, so they
  stay under it; where it stands over a text box, the box's measure stops short of it (the 390 heading's 304).
- **Price-shaped samples for a price seat** (`PRICE_SEATS` in `limits.mjs`, scoped by template and design): a seat that cuts a price at its
  first digit is measured with digits early; the other templates' seats keep their prose.
- **A focus box that prefers the label to a line that holds its word**: `dateLabel` (`Date`) is a word of the `Available dates` tab, which
  stands first, so `findFieldNode` takes the match that begins with the value for `dateLabel` and `availLabel`.
- **A head-row cap measured directly** where `limits.mjs` cannot see a row wrap (it reads each seat's own lines): the longest kicker and tab
  that keep the tabs on the kicker's row, over limits' own three prose samples.
- **Seeds and fields**: `CAL2_PAPERBACK` (`heading`, the three tabs) and `cal2KickerOf`, each in `sectionVm` **and** `fieldSeed`; the tabs
  `tabDates` / `tabPackages` / `tabEnquire` (`in: { Paperback: [1] }`); `eyebrow` widens to `{ Backline: [0], Paperback: [1] }`; `prompt`
  leaves design 1 (`{ Paperback: [0, 2, 3] }`; no foot). `INLINE_OFF` trades `Paperback.1.calendar.prompt` for `Paperback.1.calendar.slotCta`
  (not printed). No `PHOTO_OFF` / `PHOTO_HEAD` row: the calendar's `image` is read at layout 4 alone. Caps: `notes/calendar.md`,
  *Paperback · layout 2*.
- **Proofs (2026-12-15, uncommitted):** the harness reads 999.86 / 837.34 / 700.27 tall (the frames' 1000 / 837 / 700), every seeded box
  within about a pixel of the frame's, the crops alike; live at 1440, 768 and 390 the seeded page rests on its first row, a click on a
  row's copy or padding picks and a second unpicks, Tab reaches each row (the ink ring, `aria-pressed`) and Enter and Space toggle it
  without scrolling, an arrow's click and Enter pick its row and link `#form`, nothing interactive nests, no error; stressed with 0, 1 and
  8 slots, booked days, a past `open` (seeded: today's row; typed: nothing cued) and every field at its cap in prose and `W` at three
  widths, rerun on the final tree with the harness's clock set (`&today=2026-12-15`): a typed past `open` cues nothing, the seeded page
  rests on today's row, today booked lights none and its row is blocked (no button, its arrow a hidden span), a booked cue draws no yellow
  card, the arrow's name with `''` and with spaces reads *Start Enquiry*, an emptied heading drops the sparkle, a one-line heading sits on
  the labels' foot, a 40-letter first name wraps the 390 kicker to three lines with no sideways scroll. **The published tab** (the real app, setup card 2): 1920 (a 1439.2 stage on a 240.4 surplus), 1440, 768 and 390 at 999.3 /
  999.9 / 837.3 / 700.3 tall, no sideways scroll, the first row lit, the tabs to `#calendar` / `#pricing` / `#form` (one tab and no arrows
  at 390), a row click picks, Enter on an arrow picks its row and lands the form 79.3 down under the 79 bar, `Packages` lands pricing there
  too, no error; with the form deleted `Enquire` goes and the arrows link `#pricing`, with pricing deleted too `Packages` goes and the
  arrows are spans while the rows still pick, and an emptied `Packages` drops that tab alone. **`reach.mjs 6`** (11,148 renders) differs
  from section 7's run in calendar rows alone (the labels off at 390, `prompt` off layout 2, `eyebrow` on it, the new tab and `slotCta`
  probes), each as `in` reads (`heading`'s `in` names the folded layout 3 as before); `ONLY=calendar.` on all ten moves the tabs at
  Paperback's layout 2 alone. **`limits.mjs calendar --themes=6 --designs=1 --upright`**, then `--check` (13 caps, 0 failing) and
  `--seeds` (0 over); the labels' and the 390 price's numbers re-measured by hand as well; `--check --keys=slots.price` on all ten passes
  Paperback's and fails the four placeholder rows exactly as at `b087906`. **`inline-probe --cat calendar`** at 1440 and 768: PASS, 19
  slots hit a width, 1 off (`slotCta`), 0 dead click, the 9 unhit the date marks, weekdays and the `·`; Retro, Lime, Grunge, Editorial and
  Pop at layout 2 and Paperback at layouts 1, 3 and 4 PASS (the four placeholders fail as at `b087906`). **`photo-probe`** on the whole
  layout-2 page, filled, `--blank` and `--drop`: PASS (the calendar holds no photo slot). **`focus-probe --prime --cat calendar`** at 1440
  and 768: 21 controls, 0 failing, each label, tab, kicker and heading boxing its own copy; Lime's, Pop's and Retro's layout 2 at 1440
  PASS, their labels boxed as the old rule boxed them. **The two-server digest** against `b087906`, all ten templates, 1,470 renders a
  side: canvas and live each differ at `cat=calendar&arch=1&theme=6` at its three widths alone; after the last edits (the sparkle with
  the heading, the row's floor, the arrow name's trim) `limits --check` / `--seeds`, `inline-probe --cat calendar` (PASS, 19 a width) and
  the calendar digest on both servers again (layout 2 under Paperback alone; run one side at a time, since a parallel pair wobbles layout
  4's summary text by 0.1 px on both servers). `npm run build`: PASS.

### Settled in section 9 — the map

Section call 9 (the user's, 2026-12-15, every answer as recommended): **the map card is art, unlabelled** (an SVG drawing of the frame's
grid, roads, blob, rings, route and pins; no `RealMap`, tile or Photon request on the canvas or the published tab; live, `+` / `–` zoom the
drawing and take the keyboard, and a pin or a row features its gig, the route following); **the seeded cue** (the sample list rests on its
third gig, *Private wedding*, as the frame does; a typed list on its page's first; a visitor's pick wins); **a seeded `Confirmed`** in the
travel card's yellow tag (`chipLabel`, new; the featured gig's date and time are drawn nowhere, and ledgered); **one `status`** (`In
transit`) on the map card's head and on every row's pill. What the next sections reuse:
- **A tree after the seam's page and pick**: `PaperbackMap2` is dispatched in `EventsMap`'s `if (s.v1)` before Lime's block, handed
  `{ pages, pg, first, shown, feat, gig, rowsOf, onPick, zoom, setZoom, setPage, stats, dir, win }`. The featured gig is the page's
  `featOf`: the visitor's pick while it is on the page (live), else the cue while it is on the page, else the page's first; `rowsOf` is the
  page's other gigs, so the list never repeats the card.
- **A resting cue that follows the sample alone** (`mapCueOf(c, themeName, design)` in `data.js`, `vm.mapCue`, `mediaCue`'s rule): 2 while the
  gig list is the seed (absent, or a row still the seed's venue at its index), else 0. `drawnRows`' map branch reads the same, so the inline
  ledger takes the featured row's undrawn columns and the list's rows keep their slots.
- **Per-design seeds** (`MAP2_PAPERBACK`, `map2Seed`, in `sectionVm` **and** `fieldSeed`; the heading through `mapHeadingSeed`'s Paperback
  arm): `travel radius`, `Venue distance`, `Confirmed`, `Other upcoming`, `Venue link`, `Get directions`.
- **A derived foot** (`mapFootOf(c, n)`, `vm.mapFoot`): the place's country code (`GB` reads `UK`), `N pin(s)` (the gig count) and the
  radius, each dropped when empty. No field.
- **Art that zooms by scale, not by tiles**: two layers under one `transform: scale(1.25^zoom)` (the drawing; then the rings, route and pins,
  anchored at the rings' centre), the blob between them unscaled. The drawing reaches 1.6 maps each way, so the seam's −2 … 3 never shows
  its edge, and the column beside it can grow the card without a gap.
- **Pins at the frame's shares, paired by index** with the page's gigs (`PB2_MAP_PINS`, five, the page's five), the ink home pin over the
  rings' centre, the route from the featured pin's point toward home at the frame's length, never past nine tenths of the way.
- **Pins are mouse-only** (`aria-hidden` spans); a row's venue is the keyboard's way to the same pick, a pressable (`role=button`, Enter and
  Space, the ink `.hv-focus` ring) beside the tickets `↗` link, never round it. The zoom discs are pressables (`Zoom in` / `Zoom out`).
- **The published list holds its tallest page** (`heldPages`, JP-172's), so this layout no longer rides a short page (`notes/map.md`, *Seen:
  layout 2's pager rides a short page*); the pager is section 5's dress (`pagerKeyboard`, `Gig pages`), drawn past one page alone.
- **A one-line clipped title beside an optional mark** is capped with the mark drawn: the list's venue ellipsises at its box (the frame's), and
  its cap (18) is the 768 line beside a tickets `↗`, which the seeded rows do not draw; `limits.mjs`, run on the seed, reads 20.
- **Fields**: `chipLabel` (new, `in: { Paperback: [1] }`); `listLabel` widens to `{ Paperback: [0, 1] }` and `status` to `{ Paperback: [1, 2] }`;
  `terms`, `homeCaption` and `venueCaption` leave design 1 under Paperback (the frame prints none of them); the kicker's, the two pills' and
  `status`'s hints gained Paperback copy. `INLINE_HEAD` gains `Paperback.1.map.gigs.month` / `.day` / `.time` (the featured gig's), and
  `INLINE_LINES` the row's `'{city} · {time}'` for city and time and the bare month and day. No `PHOTO_OFF` / `PHOTO_HEAD` row: the art is
  SVG and the map holds no photo slot. Caps: `notes/map.md`, *Paperback · layout 2*.
- **Proofs (2026-12-15 / 16, uncommitted):** the harness reads 738 / 860 / 1291 tall (the frames' 900 at the canvas's 0.82, 860.02 and
  1292.07), the crops alike but for the open calls' words; the markup is the same with no neighbour and with `&above=calendar:1`,
  `pricing:1`, `header:1` and `repertoire:1` at three widths. Live (`&today=2031-07-01`) the sample rests on *Private wedding*, a row and a
  pin feature their gig with the route following, Enter and Space on the discs zoom, and a 12-gig list pages in three (*Venue 1*, *6*,
  *11* featured), its tickets `↗` a `_blank` link. Stressed at three widths with 0 gigs (*No dates yet.*, the home pin alone, `UK · 120 mi
  radius`), 1 typed gig (cued), every label emptied, and every field at its cap at once (738 / 955 / 1334 tall; at 768 the venue
  ellipsises beside a status at its cap, open call 15): no error. **Past and sold-out gigs** (`&today=` after three of the seeds and after all of them; the stored seed with its sold-out ticks moved, and every gig sold out and past) leave the markup identical at three widths: the cue, the list and the pages do not move (open call 18). **The held pages** (12 linked gigs, live): Tab reaches the current page's four rows and their tickets links alone, then the pager, the zoom and Expand view, on page 1 and on page 2; a point on a hidden page's row hits the visible page's (`visibility: hidden`). **The published tab** (the real app, setup card 2): 1920 (a 1439.2 stage
  on a 240.4 surplus), 1440, 768 and 390 at 900.5 / 901.0 / 859.8 / 1291.3 tall, no sideways scroll, *Private wedding* featured; a row's
  click features *The Deaf Institute* and a pin's *Hidden Warehouse*, Enter and Space on *Zoom in* scale the art 1.5625 and Enter on
  *Zoom out* 1.25; Tab reads Get directions › the four rows › Zoom in › Zoom out › Expand view, the rows and discs ringed ink under
  `:focus-visible`; **no request leaves the editor or the tab** but Google Fonts' (no tile, style or Photon lookup); with the calendar
  deleted the map stands after pricing, unchanged, and with the map deleted no link to `#map` stands; no error. **`reach.mjs 6`** (11,196
  renders) differs from section 8's run in the map's rows alone (`chipLabel` new at layout 2, `listLabel` and `status` gaining it, `terms`,
  `homeCaption` and `venueCaption` leaving it), each as `in` reads; `ONLY=map.` on all ten (12,960 renders) moves them at Paperback's
  layout 2 alone. **`limits.mjs map --themes=6 --designs=1 --upright`** and a direct probe of every seat (the section's height and clips
  against the seed's, with and without a tickets `↗`), the lower of the two, then `--check` (21 caps, 0 failing) and `--seeds` (0 over), both re-run on the final tree (the venue at 18, the list heading's new markup).
  **`inline-probe --cat map`** at 1440 and 768: PASS, 38 slots hit a width, 3 off (the featured gig's month, day and time), 0 dead click,
  the 3 unhit the picked place, the radius's value and the foot; Retro, Lime, Grunge, Editorial and Pop at layout 2 and Paperback at
  layouts 1, 3 and 4 PASS. **`photo-probe`** on the whole layout-2 page, filled, `--blank` and `--drop`: PASS, 14 slots a width (the map
  holds none). **`focus-probe --prime --cat map`** at 1440 and 768: 53 controls, 0 failing, each label, tag, heading and pill boxing its
  own copy (the list heading hugs its words since, re-proved with `inline-probe`); Lime's, Pop's and Retro's layout 2 at 1440 PASS. **The
  two-server digest** against `f7e1739`, all ten templates, 1,470 renders a side, every side run alone: canvas and live each differ at
  `cat=map&arch=1&theme=6` at its three widths alone. `npm run build`: PASS.


### Settled in section 10 — the form

Section call 10 (the user's, 2026-12-16, every answer as recommended): **two photographs** (`photo` the left, shot 7, and a new
Paperback-only `photo2` the right, shot 4; drawn at 1440 alone, as the frames), **the card's price, unit and bookings line are the form's own
fields** (not read off a package: the seeded packages mark none Featured and their unit is `/ event`), **a seal-ring field** (`ringText`, new,
seeded `Five-star hosts · Reviewed`, the testimonials' disc's words; emptied, the seal stays bare) and **the hints join at `--ph: 0.607`**
(the frame's `#6B6B6B` on white). What the next sections reuse:
- **A tree after the seam's hooks**: `PaperbackForm2` is dispatched in `EnquiryForm` on `s.v1 && s.paperback`, after the layout-1 trees and
  before Lime's layout-2 block, handed `{ at, setAt, errs, errKey, errText, sent, setSent, Pill, pillLink, onSubmit, cp, pid }`. It draws no
  chip row and no message box; `formNeedsMsg` is false at design 1, so `errKey` is always a row and the prompt line stands under its box.
- **Per-design seeds** in `sectionVm` **and** `fieldSeed` (`FORM2_PAPERBACK`): `book the act` (`eyebrow`), the heading `Let's make your
  night unforgettable` (`vm.title`, beside the calendar's layout-2 override) and `Check availability` (`cta`); the event-type box's
  `Wedding…` hint (`FORM_FIELDS_CARD_PAPERBACK`, through `formFieldsSeed`, which the panel and `limits.mjs` call). An emptied button reads
  `Book now` (`formBtnSeed`'s Paperback arm at design 1, the template's casing; section 1 left that seed to this section).
- **The root is the stage, padded by nobody**: the published tab's surplus is the wrapper's (`vm.pad`, `PAPER2_STAGES` gains `form`); a root
  that pads `s.surplus` itself takes it twice at 1920 (caught there: a 958 stage). The 1440 card column keeps 44 over its seat (`seatTop`,
  the frame's 452 card in a 496 column), so a card taller than the head keeps the seal's room under the band's top.
- **A type's seat and a card's foot, read off a turned card**: the rotated card's child *sizes* are bounding boxes but its child *offsets*
  are exact. 768's 10 px labels set at 1.219 in 11.834 boxes (a type triple's third number, a negative margin), and 768's card is 386.59
  tall with its rows running 1.33 past its padding (`padFoot`). 1440 and 390 needed neither.
- **The heading's fit** is the ×1.13 rule (`form` joins its list in `sectionVm`), against the head column's width (673.66 / 639.06 / 314).
- **Ink rings, live**: the boxes' `.hv-field` (`--boxRing`, `FOCUS_RING`'s ink), the submit's and *Write another*'s `.hv-focus` (`--hvRing`
  ink on the root): `currentColor` would be their white type on the white card.
- **The seal is an svg** (1440 alone): a pink r 63.05 disc in 2 px ink, `PaperbackRing` at R 49.05 and 11 (`rot` 0 lands on the frame's
  glyphs, compared at 3x), a white r 32.5 disc and the star at the frame's *path* box (`PaperbackArt`'s viewBox pads the path 0.8 a side, so
  its box is 1.0156 of the frame's). It is painted before the card, which covers its lower left, and seated by its centre 9 in from the
  seat's right and 34 over its top.
- **Fields**: `eyebrow` (*Script line*, new), `photo2` (*Second photo*, new) and `ringText` (*Seal ring text*, new, `stamp: 'fit'`), all
  `in: { Paperback: [1], '*': [] }`; `note` leaves design 1 under Paperback (`{ Paperback: [2], '*': [1, 2] }`); `photo`'s and `fields`'
  hints gained Paperback copy. `INLINE_OFF` gains `Paperback.1.form.ringText` and loses `Paperback.1.form.fields.placeholder` (the hint is
  drawn in its box now). No `PHOTO_OFF` / `PHOTO_HEAD` row. Seeds: `SEEDS.Paperback.layouts[1].formPhotos` (`notes/photography.md`). Caps:
  `notes/form.md`, *Paperback · layout 2*.
- **Proofs (2026-12-16, uncommitted):** the harness reads 741.73 / 860.47 / 682.19 tall (the frames' 741, 860.26, 682.3; open call 13), the
  three widths compared with the frames at 1:1 (the 1440 crops alike but for the act type; 768 and 390 within 0.3 of the frames' offsets,
  read off the rotated card's child offsets and the head's own), the seal's glyphs on the frame's at 3x. The markup is the same with no
  neighbour and with `&above=map:1`, `map:0`, `calendar:1`, `pricing:1`, `header:1` and `testimonials:1`, at three widths, canvas and live.
  **Live** (`&today=2031-07-01`): no `<form>`; each box takes `.hv-field` and `--ph: 0.607`; an empty submit refuses with *Enter a valid email
  address.* under the email box and focuses it (Enter on the refused pill the same), the line follows the typing and clears once the value
  passes; a past date is refused under its own box; a valid form's pill is the mailto (`Enquiry`, the three lines); its click shows the sent
  panel, and Enter on *Write another* brings the values back; Tab reads the three boxes and the pill; with the address emptied the pill is an
  inert span. **Stressed** at three widths with every field at its cap at once (eight boxes, five promises, the name 47 and the act type 29;
  1135.6 / 1170.2 / 1072.5 tall) and with every label, the heading, the script line, the promises, the price lines, the ring and the photos
  emptied (697 / 623.5 / 466.9): no text crosses the card's edge, nothing scrolls sideways, no error. **The sent panel** at three widths, seeded
  and with eight boxes: nothing crosses the card; the seeded card keeps its height (the card's minimum is the frame's, as the other own-tree
  forms' `sentH`), and a card the boxes grew past it drops back to it (691 → 370 on the canvas), as theirs do. **A typed line break** in the
  heading is kept (`pre-line`, the field's hint; it was dropped until the closing check). **The published tab** (the real app,
  setup card 2): 1920 (a 1439.2 stage on a 240.4 surplus; it read a 958 stage while the root padded its own surplus as well, fixed), 1440,
  768 and 390 at 741.3 / 741.7 / 860.5 / 682.2 tall, the seal at 1920 and 1440 alone; an empty submit refuses and focuses the email box, the
  typed form's pill is the mailto; Tab rings the boxes and the pill in 2 px ink under `:focus-visible`; no request leaves the editor or the
  tab but Google Fonts'; with the form deleted no link to `#form` stands; no error. **`limits.mjs form --themes=6 --designs=1 --upright`**,
  then `--check` (0 failing) and `--seeds` (0 over), both re-run on the final tree. **`inline-probe --cat form`** at 1440 and 768: PASS, 15
  slots hit a width, `ringText` off, 0 dead click, the unhit the seal's ring and the name and act type (layout 1's two as well); Retro, Lime,
  Grunge, Editorial and Pop at layout 2 and Paperback at layouts 1, 3 and 4 PASS. **`photo-probe`** on the whole layout-2 page, filled,
  `--blank` and `--drop`: PASS, 15 slots at 1440 and 13 at 768 (the two photographs at 1440 alone). **`focus-probe --prime --cat form`** at
  1440 and 768: 21 controls, 0 failing, each label, the price lines, the bookings line, the button and the script line boxing their own copy
  (the name column hugs its lines since: the act type's box was the column's 239), the ring the seal's disc; Lime's, Pop's and Retro's layout
  2 at 1440 PASS. **`reach.mjs 6`** (11,388 renders) is section 9's run plus the four new probes (`eyebrow` and `ringText` at layout 2, the
  ring at desktop alone; `cta` at layouts 2 and 3; `note` at layout 3), each as `in` reads; `ONLY=form.` on all ten (4,800 renders) moves
  `eyebrow` and `ringText` under Paperback alone and drops `note` from layout 2 there alone. **The two-server digest** against `8a6b2df`, all
  ten templates, 1,470 renders a side, every side run alone: canvas and live each differ at `cat=form&arch=1&theme=6` at its three widths
  alone. `npm run build`: PASS.


### Settled in section 11 — the testimonials

Section call 11 (the user's, 2026-12-16, every answer as recommended): **the frame's three reviews are this layout's seed**
(`QUOTES2_PAPERBACK` through `quotesSeed(…, 1)`), **the card rests on the frame's lit tile** (the second) while they are the seeded ones,
**the marks keep the `&`**, and **every review is a tile**. What the next sections reuse:
- **A tree after the seam's hook**: `PaperbackTestimonials2` is dispatched in `Testimonials`' layout-2 branch on `s.paperback` (inside
  `s.v1`), after `n`, `at`, `q` and `rail`, before Lime's block, handed `{ n, rail, picked, setCur }`. It reads its own `at`.
- **A "nothing picked yet" state in a shared hook**: `Testimonials`' `cur` is now `picked ?? 0` over `useState(null)` (the media's
  sentinel), so every other carousel reads 0 exactly as before (the digest's proof), and this tree rests on `vm.testiRest` until a visitor
  picks. `testiRestOf` (data.js, beside `mapCueOf`) is 1 while the reviews are the sample ones, absent or stored with at least one sample
  review's words in its own row (`mediaCueOf`'s rule: with "absent" alone the first edit stored the list and the card jumped to review 1
  under the typing, which `inline-probe` caught as three WRONG), else 0, clamped to the list by its readers. The canvas always draws the
  rest; the published card draws the visitor's pick from the first one on.
- **One review on the card is a head ledger**: `INLINE_HEAD` `Paperback.1.testimonials.quotes.quote` / `.who` / `.role`, `drawnRows`' new
  testimonials branch naming the resting row (the pricing card's route, section 7).
- **A per-design seed list** (`QUOTES2_PAPERBACK`): `quotesSeed` gains a first arm (`d === 1 && Paperback`) ahead of the `d !== 0`
  shared one. The panel's repeater, `sectionVm` and `limits.mjs` call `quotesSeed`, so the three agree.
- **Per-design seeds** in `sectionVm` **and** `fieldSeed` (`TESTI2_PAPERBACK`): `what clients say` (`eyebrow`), the heading `Honest
  feedback from people who booked` (no typed break; `vm.title`, beside the shared `TESTI_HEADING_2` line) and `Book now` (`cta`, the frame's
  case; an emptied button is not drawn, the field's rule).
- **A mark keeps a couple's `&`** (`amped` in `sectionVm`, Paperback design 1 alone: two non-empty halves round one `&`, the first initial of
  each), and every mark carries `markEms` (`figtreeEms`, now exported), so a disc sets `min(the frame's size, the disc less 10 / ems)`: `W&M`
  shrinks into a 46 disc, `IK` keeps 16.
- **The form's seal is shared**: `PaperbackStarSeal2({ s, words, style })` draws the pink disc, the ring, the white disc and the star, and
  the form's call site is byte-for-byte its old markup (the digest's proof). Both read `ringText` (`TESTI_RING_PAPERBACK` the seed of each),
  whose `in` is `{ Paperback: [0, 1], '*': [] }` now.
- **Drawn stars as a run**: each `★` (and `☆`, hollow) is an svg cell one advance wide (the frame's tracked Inter: 1.165 / 1.204 / 1.129 em),
  anything else typed set beside them in Figtree; the run is `role="img"` with the typed text as its name while live. `INLINE_OFF`
  `Paperback.1.testimonials.stars`: the canvas has no type to open it on; the panel edits it.
- **The rail's sizing**: at 1440 and 768 the tiles are a column, each `flex: 1 1 <floor>` (the current one 6 more), stretched to the card's
  height, so three seeded tiles are the frame's 125.05 / 131.05 / 125.05 (136.94 / 142.94 / 136.94) and eight floor out and grow the card;
  at 390 a wrapping row whose `flex-grow` is each tile's share of the frame's free room (37.25 idle, 78.94 current), so three tiles are the
  frame's 93.44 / 141.13 / 93.44 and eight wrap to two rows.
- **Fields**: `eyebrow` (*Script line*, new, `{ Paperback: [1], '*': [] }`); `ringText` widens to `{ Paperback: [0, 1], '*': [] }`; `heading`,
  `sub`, `quotes`, `stars` and `cta` read layout 2 as before. `quotes`' hint gained Paperback copy (the tiles keep a couple's `&`; layout 1's
  date line is its script). Caps at design 1 under Paperback: `eyebrow` 43, heading 46, sub 111, `quotes.who` 48, `quotes.role` 54,
  `quotes.quote` the shared 190, `stars` 42, `cta` 61 (its `chars` per template now), `ringText` 29 (`notes/testimonials.md`, *Paperback ·
  layout 2*). `INLINE_OFF` gains `Paperback.1.testimonials.ringText` and `.stars`; `INLINE_HEAD` gains `.quotes.quote` / `.who` / `.role`.
  No `PHOTO_OFF` / `PHOTO_HEAD` row, no `SEEDS` entry (the section has no photograph).
- **Proofs (2026-12-16, uncommitted):** the harness reads **877.86 / 832.88 / 902.33** tall (the frames' 878, 833.02, 902.43), and every
  box, in frame px, within 0.5 of the frames' at three widths (the 1440 tiles 125.03 / 131.03 / 125.03 beside a 1046.12 × 405.08 card, the
  quote 243.13 tall; 768's 136.92 / 142.94 / 136.94 beside 623.16 × 437.39; 390's row 93.45 / 141.14 / 93.44 under a 454.16 card; the seal's
  box at 1225.9, 58.13). The markup is the same with no neighbour and with `&above=form:1`, `form:0`, `map:1`, `calendar:1`, `header:1` and
  `&below=footer`, at three widths, canvas and live. **Live**: a click on each tile pages the card with the height unchanged; Tab reads the
  three tiles (`Review by …`, an ink `.hv-focus` ring) and then Book now; Enter and Space page; `aria-pressed` follows. **Stressed** at three
  widths, canvas and live: three long reviews (the quote at its cap, 190; a 28-character name and a 45-character role, under their caps,
  which `--check` walks; no change of height: the quote fills the frame's minimum), one review (no rail; 828.16 at 390), eight (920 / 982.19 / 973.7: the tiles floor and the
  card grows at 1440 and 768, the 390 row wraps to two, `W&M` shrinks into its disc), none (369.41 / 376.59 / 358.61: the head and the
  pill), every label emptied (573.88 / 591.36 / 644.33: the 1440 head holds the seal's room) and a typed star run (`4.9 ★★★★☆ from 42`);
  nothing crosses an edge, no error. **A first edit keeps the card**: with review 2's words replaced the canvas stays on review 2 (the
  `testiRestOf` rule; `inline-probe` read three WRONG under "absent" alone). **The published tab** (the real app, setup card 2): 1920 (a
  1439.2 stage on a 240.4 surplus), 1440, 768 and 390 at 877.4 / 877.9 / 832.9 / 902.3, the seal at 1920 and 1440 alone, the tiles paging by
  click at 1440 and 390 with the height steady, Tab ringing the tiles in ink; the pill links `#form`, and `#calendar` with the form deleted;
  with the testimonials deleted no link to `#testimonials` stands; no request leaves the editor or the tab but Google Fonts'; no error.
  **`limits.mjs testimonials --themes=6 --designs=1 --upright`**, then `--check` (0 failing) and `--seeds` (0 over), both re-run on the
  final tree. **`inline-probe --cat testimonials`** at 1440 and 768: PASS, 7 slots hit a width, 0 failing, 0 dead click, 11 off (the ring,
  the stars, the three `when`, and the two undrawn reviews' quote, name and role); Retro, Lime, Grunge, Editorial and Pop at layout 2,
  Pop's layout-3 wall, Paperback at layouts 1, 3 and 4, and Paperback's layout-2 form, pricing and map PASS, all re-run on the final tree
  (the `drawnRows` branch scoped to Paperback's layout 2). **`photo-probe`** on the whole layout-2 page,
  filled, `--blank` and `--drop`: PASS. **`focus-probe --prime --cat testimonials`** at 1440 and 768: 18 controls, 0 failing, the script
  line, heading, sub and button boxing their copy, the ring the seal's disc, *Star rating* and the review cells no box; Lime's, Pop's and
  Retro's layout 2 at 1440 PASS. **`reach.mjs 6`** (11,484 renders) is section 10's run plus the two new probes (`eyebrow` and `cta` at
  layout 2), and `ringText` at layout 2 (2 of 6: desktop alone); `ONLY=testimonials.` on all ten (3,360 renders) moves `eyebrow` under
  Paperback alone and `cta` at layout 2 everywhere. **The two-server digest** against `9f148c6`, all ten templates, 1,470 renders a side,
  every side run alone: canvas and live each differ at `cat=testimonials&arch=1&theme=6` at its three widths alone (the shared `cur`'s null
  sentinel changes no other render; the form's seal keeps its markup, and its fills, which the digest does not read, are the same three
  expressions, `s.onScheme[5].bg`, `PB2_INK` and `PAPER_WHITE`, read in the diff). `npm run build`: PASS.

### Settled in section 12 — the footer

Section call 12 (the user's, 2026-12-16, every answer as recommended): **the seal's words are a new footer field, `ringText`**, **both
seeds are the frame's** at this design, **the wave stretches** to the page's edges, and **the guest list stays hidden here** by `in`.
What the next unit reuses (`notes/footer.md`, *Paperback · layout 2 · Statement*):
- **The footer's second design draws**: `PaperbackFooter2` at `Footer`'s head on `s.limeTree && s.paperback && s.v1`, ahead of
  `PaperbackFooter`'s `s.v0` line; hookless (`Footer` owns none). The placeholder (Lime's shared tree in Paperback's tokens) no longer
  draws at design 1. `PAPER2_STAGES` gains `footer`: the root is the stage and pads nothing.
- **Per-design seeds** in `sectionVm` **and** `fieldSeed` (`FOOTER2_PAPERBACK`): the statement `Let's make your night unforgettable.` (no
  typed break) and the pill's `Book now`. `vm.footerCredit` is the shared `A JustPay Product` at this design (the frame's), layout 1's
  `A JustPay product` at design 0.
- **New vm keys at design 1 alone**: `vm.footerWordEms` (the statement's widest word, Bricolage less the tracking times **1.18**, layout 1's
  footer's factor: the layout-2 heads' 1.13 broke a 37-letter run of `M` onto two lines at all three widths and of `W` at 768 and 390) and
  `vm.footerNameEms` (the name's), and `vm.footerRingWords` (`ringText`, trimmed). The statement's `min(size, measure / ems)` fit and the
  name's are the same recipe; the seeds never reach it (their size caps first).
- **A seal by the name**: `PaperbackFootSeal2({ s, words, size, style })`, a 112 box (the white disc, its ring, `PaperbackRing` at
  `FOOT2_RING` R 42.26 with `rot` 0 and `over` 16.6, the inner disc, `vinylMini`), turned 10° by its caller. `rot` 0 is read off the
  frames' 4× exports by angular cross-correlation (768: 0°, 390: 0.75°, a 0.4 px arc, kept at 0).
- **The wordmark's rule gives way** to a long name (`flex: 0 1 <width>`, down to `PB2_FOOT_RULE_MIN`, 24 frame px) before the name wraps, so
  the 390 name keeps more of its size; `mark.room` is the column less the seal, the gaps and that minimum.
- **Rules stand only between content**: the 1440 vertical rule hides while the right column holds neither links nor pill, and the narrow
  rule is drawn only while something stands either side of it.
- **A link grid's columns share the row** (`fit-content(calc((100% − gaps) / n))`, the grid `alignSelf: stretch` so the percentage has a
  width): each column is its widest label, as the frame's, and the measured cap holds with every label at it, not row 0's alone (the
  `limits-own-seat-only` trap).
- **A print drawn under the copy by design takes `data-underprint`**: the wave, under the small print (the narrow frames stand the
  copyright and the credit on its crest).
- **Fields**: `statement` reads Paperback `[1]` (`{ Paperback: [1], Midcentury: [], '*': [0] }`); `ringText` (*Seal ring text*, new,
  `{ Paperback: [1], '*': [] }`, `stamp: 'fit'`); `showBadge` widens to Paperback `[0, 1]` with a hint for both seals; `links` and `cta` hints
  cover both footers. Caps at design 1 under Paperback: `statement` 44, `ringText` 30 (the seed's floor), link label 25, `cta` 55,
  `copyright` 57, `IDENTITY_CHARS.footer.title` 37 (session 0's provisional design-0 numbers replaced). `INLINE_OFF` gains
  `Paperback.1.footer.ringText`. No `PHOTO_OFF` / `PHOTO_HEAD` row, no `SEEDS` entry (no photograph at this design).
- **`reach.mjs`** probes Paperback's footer at both designs (`designsOf`), with four new probes: `footer.statement`, `footer.ringText`,
  `footer.copyright` and `footer.showBadge=hide`.
- **Proofs (2026-12-16, uncommitted):** the harness reads **412.94 / 780.91 / 699.92** tall (the frames' 504 × 0.82, 781, 700), the same with
  no page and `&page=0`, `1` and `2`, and with `&above=testimonials:1`, `form:1`, `map:0`, `media:1` and `&below=video`, at three widths, canvas
  and live; canvas links carry no `href`, live ones `#bio` … `#testimonials`, the pill `#form`. The seal's ring against the frames' 4×
  exports: glyph for glyph at 768 (0° best), 0.75° at 390. **Stressed** at three widths: every field at its cap with ten 47-character links
  (the columns wrap evenly, nothing crosses an edge), a 34-letter name and statement word (one line, fitted), single-word runs of `M`,
  `W`, `m` and a mix at the caps (37 and 44: one line each at three widths with the factor at 1.18), everything emptied (the rules
  hide where a side is empty, the block keeps its minimum), the seal hidden, one link, and typed breaks; the heights hold the frames'. **The
  published tab** (the real app, setup card 2): 1920 (a 1439.2 stage on a 240.4 surplus, the wave 0 → 1920 at the foot), 1440, 768 and 390
  at 503.7 / 504 / 780.9 / 699.9; *Reviews* and *Book now* scroll to their sections; with the form deleted `Enquiries` drops and the pill
  links `#calendar`, with the map deleted `Shows` drops (four over three); no request leaves the editor or the tab; no error. **The picker**:
  card 2's footer is *Statement*; *Guest list* draws the guest list and the photo, *Statement* brings back the seal and the statement, no
  error; the panel lists Statement, Seal ring text, Footer links, Button, Seal and Small print at *Statement*, the guest list's four,
  Photo, Footer links, Button, Seal and Small print at *Guest list*. **`limits.mjs footer --themes=6 --designs=1 --upright`**, then `--check`
  (0 failing; the seal's 30 *floor* at 1440 and 768) and `--seeds` (0 over), both on the final tree. **`inline-probe --cat footer`** at 1440
  and 768: layout 2 PASS (11 slots hit: eight links, the pill, the copyright, the statement; 0 failing, 0 dead click, `ringText` off, 3
  unhit: the name, the credit, the ring), layout 1 PASS. **`photo-probe`** at layout 2, filled, `--blank` and `--drop`: PASS (no slot).
  **`focus-probe --prime --cat footer`** at 1440 and 768: 21 controls, 0 failing. **`reach.mjs 6`** (11,760 renders) is section 11's run with
  `cta` at layout 2 and the four new probes (`copyright` and `showBadge=hide` at layouts 1 and 2, `ringText` and `statement` at layout 2);
  `ONLY=footer.` on all ten (1,980 renders) moves layout 2 under Paperback alone, `statement` nowhere under Midcentury and `showBadge`
  nowhere under Backline. **The two-server digest** against `9e1eaa6`, all ten templates, 1,470 renders a side, every side run alone:
  live differs at `cat=footer&arch=1&theme=6` at its three widths alone. The first canvas pair read 82 more renders of themes 6 and 7 off
  by at most 0.1 px of text width, in sections the change does not touch; re-run after restarting the after-server, themes 6 and 7 (294 a
  side), the same three alone. After the factor went to 1.18, theme 6's 147 renders a side, canvas and live, are identical to the 1.13 run.
  `npm run build`: PASS.


### Open calls — everything the pass hands the user, in one place

*Session 0 hands none.* Calls 1–5 were the user's. It made two choices on the plan's own numbers, and the sections may
revise either: the hero's `heroH` (1080 / 888, the frame's outer height; section 1 removed it) and the design-1 footer caps
(design 0's, until section 12).

**The sweep** hands five, listed under *The sweep — the record*, *For the user*: the live count's `1 songs`, the viewer's Escape
leaving focus on the page, the map's `Venue link` span, the media's mouse-only rows, and the keyboard reach the sections gave unasked.

**Section 1 (the header)** — section call 1 was the user's (four answers, all as recommended). What it decided on its own:
1. **The open menu's look**, which no frame draws: the `Close` pill and Book now on the bar's row, the links as outlined
   white pills (layout 1's pills with a keyline), wrapping, under them.
2. **Book now at 390 takes the `Menu` pill's size** (26.76 tall, 11 px), so the bar keeps the frame's height under call 2 A.
3. **`Top Tracks` is kept** where the frame's bar says `Tracks`: `themedNavLabel` takes no design, so the frame's word would
   rename the media's link in the footer and the menu of every Paperback layout.
4. **The place line's `120 mi` is copy**, not the events map's radius: the hint says to change both.
5. **The 1440 availability pill keeps the stated 12 px a side**, 3.2 px wider than the frame's, whose box the import fixed
   narrower than its own text (768 and 390 match within 1.1 px).
6. **The seal's words** are set twice while they fit twice (up to 11 characters, `paperRingTwice`), else once round, to 30.
7. **The header's photo field is still labelled *Background photo*** (*Fills the header behind the type*), every template's
   wording, though this layout draws it in a card. Not changed here: it is shared by all ten templates.

**Section 2 (the bio)**: section call 2 was the user's (four answers, all as recommended). What it decided on its own:
1. **The heading's cap is its seed, 29**, though 390 measured 22: the frame's 273.74 box holds two lines of about 13 characters and
   the seed fills them. A longer heading takes a third line at 390 and grows the section (`--check` reads it as the floor).
2. **Tags have no box on a page of layout-2 sections**: the bio was their only layout-2 reader, and a key no section on the page
   draws has no box. The act type stays in the form's panel and Location in the header's, until those sections' sessions.
3. **The vinyl is drawn still**: it is a doodle beside the cards, not the bio's badge, so `badgeMode` is not read at layout 2.
4. **The cards keep their frame width when fewer than three** (three equal tracks at 1440 and 768), rather than widening to fill the row.
5. **A card's number and colour follow its position** after blank rows are dropped (cyan, blush, yellow), so deleting the first
   card renumbers and recolours the others.
6. **An emptied heading takes the 1440 arrow and the 390 sparkle with it** (they point at it); the 1440 sparkle and the vinyl stay.
7. **With no pricing, form or calendar on the page the pill is still drawn and links nowhere**, as every Book pill whose target is gone.

**Section 3 (the media)**: section call 3 was the user's (four answers, all as recommended). What it decided on its own:
1. **The fan follows the player on the canvas too**: its middle card is the bar's track (`at`, the resting track three), so the canvas
   is the published page at rest. The frame's cards are not tied to a track; the covers seeded on tracks 2–4 are the frame's three.
2. **The list lights the bar's row** (03), where the frame lights 01 while its bar names track 03.
3. **The titles are the shared sample list's** (`Late Lights`, `Slow Burn`): the 1440 and 768 frames' `(Original Mix)` and `(Edit)`
   are not seeded, since the 390 frame's list drops them and layout 1 prints the plain titles (its bar still reads `Slow Burn (Edit)`).
4. **The counter's words drop alone** when emptied (`5 / 5 max`, `5 featured / 5`), the whole counter with both or with the last track;
   the numbers are the tracks drawn, never stored.
5. **The vinyl is drawn still**, the bio's call: a doodle, not a badge.
6. **`✦`, `●` and `▶︎` are drawn shapes** (open question 2: no loaded face holds them); the pause a playing track shows is two bars.
7. **Live, the clock starts at `0:00 / 0:00`** until the audio reports its length (the seam's clock, unpadded to m:ss).
8. **The release under a title takes 38 characters**, the stored line with its time (40 as prose); a longer one wraps at 390.
9. **A long counter wraps right-aligned** under itself rather than squeeze `Top tracks` (36 and 19 for its two words).
10. **An empty list hides the `● Featured` chip in its seat** (nothing is featured) so the bar keeps its height; it names *No tracks yet.*
11. **The two script lines' caps are read upright** (`eyebrow` 45, `listLabel` 29, both one line at 390, about 4.5x their seeds' width):
    turned, the plain run failed the eyebrow on *box* at 27 (Caveat's ascenders crossing the turned box's corner, into empty padding)
    and the label on *overlap* at 17 / 20 (a long label's left end turning down toward `Top tracks`'s box, not its ink). Both read
    cleanly at their caps on a stress render. The plain numbers (14 and 12) are the alternative.
12. **Every head field at its cap at once** squeezes the 390 head: `popular` and `Top tracks` take two lines beside a 55-character
    counter. Each cap is measured beside the others' seeds, the project's rule.
13. **A cover uploaded for a track outside the fan** (tracks 1 and 5 at rest) is not seen on the canvas: `PHOTO_HEAD` ledgers it, and
    the panel's tracks hint still says *one card in the stack* (it is shared by every template and layout).


**Section 4 (the video)**: section call 4 was the user's (four answers, all as recommended). What it decided on its own:
1. **768's thumbnails are drawn whole**: that frame's are 4–5× blurred close-ups of the faces, the importer's raster of that width
   alone (1440 and 390 crop the same files whole).
2. **The canvas bar's `02:05` and its 52 % are literals** of the picture; its total is the stage row's `length` (dropped when emptied).
3. **The stage row's release `Single` is seeded** though the stage never prints a release; it shows when the row returns to the list live.
4. **The views, followers and lengths are sample copy**, cleared from a row when its pasted link's answer lands; a linked row's own
   numbers are the artist's to type (no API gives them).
5. **A sixth video lengthens the 1440 list past the player column** (and 768's grid by a row); the frame lists four. 390 stops at three.
6. **Follow and View all with no channel are drawn as labels** that link nowhere, the shared tree's View All rule; the first pasted
   link's answer fills `channel` (VideosField's `onChannel`).
7. **Caps held by judgement**: `length` 8 (measures 24), `followCta` 16 (103), `allCta` 16 (68). The byline's name, 84, never binds
   beside this layout's header (its Title cap is 80); it guards a page whose header allows more.
8. **An emptied list keeps its head and rule** and says *No videos yet.* on the canvas (the shared tree's message); with one video live
   the list is empty under its rule.


**Section 5 (the repertoire)**: section call 5 was the user's (four answers, all as recommended). What it decided on its own:
1. **390 draws two columns of five** (the frame's), not the planning row's one column; ten a page at every width.
2. **The count line stays on the heading's row** and wraps there, set right, rather than drop under the heading: `countNote` measures 91
   (161 at 1440), a long cap for a note, since the row beside the heading is long.
3. **The first song's tag takes at most half the row's text room** and ellipsises past it, so a long tag never crushes the title
   (`mostLabel` 16, session 13; 17 until then). At 768 it prints the field's words (`Most requested`) where the frame's tag says `★ Top`, so the 768 title column is
   about 40 px narrower than the frame's.
4. **The pink disc marks the first song, not the first row**: a filter that hides the first song numbers its rows from 1 with the cycle's
   cyan, and page 2 continues the cycle (11 yellow, 12 lilac).
5. **The pager's slots keep the frame's width**: two pages draw four slots from the left, where the frame's twenty fill the row.
6. **The search hint is the shared placeholder at .45**, where the frame's `#6B6B6B` at 80 % is about .49 of the ink (the rule Headliner's,
   Backline's and Midcentury's searches keep); the `⌕` is the frame's grey at full strength.
7. **A heading at its cap in wide letters wraps at 390** and the sparkle then stands at the right of the heading's box, not after its
   last word (prose at the cap, 18, stays on one line).
8. **The blob is clipped at the band's foot**; its continuation is the gallery's to draw (section 6).
9. **Midcentury's layout 2 has no `songs.length` ledger row** (`inline-probe --theme Midcentury --layout 2 --cat repertoire` reads it
   UNLEDGERED; so does `2c42f1a`): that placeholder layout is unproved, and its row is for whoever fits it, not this pass.

**Section 6 (the gallery)**: section call 6 was the user's (four answers, all as recommended). What it decided on its own:
1. **The viewer's look is ours**: no frame draws it. Ink at 94 %, the photo contained, pink 52 / 44 discs (Close, previous, next) and a white
   `n / N` counter in Figtree, closed by Escape, the X or a click outside.
2. **The tiles are fixed slots 1–4**, not a rail counting on from the large photo (layout 2's shared seats): a pick moves a tile's photo into
   the large photo and turns the tile pink; the tile keeps its own photo.
3. **Photos 6 and 7 are seen only in the viewer** (and photos 2–5 too at 390): the panel holds them and `PHOTO_HEAD` keeps them off the canvas.
4. **`✕` is drawn from the 1440 render** (a thin cross the caps' height, 0.77em square, 0.34em after the words, 0.085em under the middle);
   the label measures 65.95 against the frame's 65.55 at 1440 and 55.85 against 56.39 at 768.
5. **The blob is section 5's box, 2–3 px off the gallery frame's own** (7 at 768): the two frames disagree and both halves stand together.
6. **Every head field at its cap at once wraps the 768 kicker** to two lines beside a 15-character label, and the section grows 570 → 583.5.
   Each cap is measured beside the others' seeds, the project's rule.
7. **The tag ellipsises nothing**: it wraps at half the photo's width (`featureTag` 34), so a long tag takes a second line over the photo.
8. **The disc, the label and the tiles are tab stops when live** (`role=button`, Enter and Space, the ink `.hv-focus` ring), which CLAUDE.md's
   list of keyboard exceptions does not name; section 4's video rows are tab stops too, with the browser's own ring. The viewer's buttons are
   `<button>`s.

**Section 7 (the pricing)**: section call 7 was the user's (four answers, all as recommended). What it decided on its own:
1. **The picker's look is ours**: no frame draws one. Outlined white pills (an inset keyline), the shown package filled white with a
   3 / 3 pink drop, in Figtree Bold; ellipsised at the column's width, wrapping into rows.
2. **The picker grows the narrow bands** by its row: 899.98 / 967.2 with the three sample packages, where the frames (one plan, no
   picker) are 860 / 898; one package gives the frames' heights (860.31 / 898.23). At 1440 the head column centres beside the card, so the
   picker raises the head by about 22 px.
3. **The stars are always five** (the frame's), not drawn from `rating`, which prints beside them as typed.
4. **The highlights are coloured by place, not by meaning**: the first cyan with a turning arrow, the second yellow with a bolt, the third
   cyan again; a typed `Per event` in second place takes the bolt. The bolt is ink, where the frame's render of `⚡︎` is a pale emoji.
5. **The seal is hidden while a visitor shows a package that is not Featured**; the trophy stays on every package.
6. **At most eight features** are drawn (the frame's column at its own height at all three widths); the column keeps that height, so a
   short list leaves room above the pill.
7. **A long price takes a second line and the unit drops under it** (`tiers.price` 17; one line holds 8 at 390), clear of the numeral
   by 0.2 of its size; at the seed the unit stands beside the price, as the frame's.
8. **The seed's Wedding Set is rewritten at this layout** (`£1,200`, the frame's blurb and features, a length, Featured), so a page that
   moves pricing from layout 1 to 2 shows other sample copy; the artist's own packages are never touched. The calendar's package step
   follows the pricing section's layout (`pageTiers`).
9. **`images`, `note`, `featsLabel` and `sub` leave the panel** at this layout (no seat); their copy stays in `c`.
10. **The `·` between the review count and the rating is markup**: a click on it opens nothing (each value is its own span, so the
    panel's focus box lands on the rating alone).
11. **With no packages** the card is a white keyline box saying *No packages yet.*, with no picker and no seal.
12. **A package name at its cap in wide letters wraps its last word at 390** (`The Wedding Celebration Se`; the cap's prose holds one
    line), and the card grows by a line. Every field at its cap at once: 972.14 / 1027.11 / 1319.83 tall, nothing crossing the seal.
13. **The canvas never shows a package that is not the resting one**: the others are edited in the panel and seen on the published page
    (or after ticking another Featured), and their price, blurb, features and length are ledgered off the canvas (`INLINE_HEAD`).
14. **The pills are tab stops when live** (`role=button`, Enter and Space, the white `.hv-focus` ring), which CLAUDE.md's list of keyboard
    exceptions does not name, as section 6's tiles and disc are not (its call 8).

**Section 8 (the calendar)**: section call 8 was the user's (four answers, all as recommended). What it decided on its own:
1. **The seeded page rests on its first row live.** The seeded `open` (12 June 2025) has passed on any published page, so the seam would cue
   nothing and the frame's yellow card would never show; at this layout a seeded, passed cue moves to the first row (today's, as the seeded
   rows count from today), unless that day is booked or past. A typed `open` that has passed still cues nothing (the seam's rule, every
   other layout's).
2. **A click on an arrow picks its row as well as linking** (the click reaches the row), so a visitor who books from row 3 leaves row 3
   lit; a row's second click unpicks it, an arrow's never does. **The rows are keyboard-pickable** (sections 6 and 7's `press()` shape): a
   live open row's date, weekday and price are one pressable element (`role=button`, `aria-pressed`, Enter and Space toggle, the ink
   `.hv-focus` ring) beside its arrow link, never round it, so Tab reads the tabs and then each row and its arrow. CLAUDE.md's list of
   keyboard exceptions does not name it, as it does not name sections 6's and 7's.
3. **`eyebrow` is 26, measured directly**: the longest kicker that keeps the tab on its row at 390 beside the seeded tab (`limits.mjs`
   reads 35, since it sees each seat's lines and not the row wrapping). A seeded kicker is the name's first word and is never clamped, so a
   very long first name wraps the head row (the tabs under the kicker, set right).
4. **The tabs are held at 24** each: on one row beside the seeds they measure 47 at 390 and 68–77 at 768. A kicker and a tab both at their
   caps wrap the 390 head row; each cap is measured beside the others' seeds, the project's rule.
5. **The labels keep to the room the frame leaves beside the heading's box** (135 at 768, 480 at 1440), and their caps are that room's one
   line beside the other's seed: `dateLabel` 9, `availLabel` 15. Past it they wrap at the `·`; a label's `↓` never leaves its word.
6. **A long price takes a second line at 390** (`slots.price` 21: one line of the amount at 768 beside its `From`, two at 390, inside the
   row's own height; `limits.mjs` cannot see the 390 seat, which draws the amount without its lead, so 390 was measured by hand: one line
   holds 8, two 21), and the weekday column keeps a floor (160 / 132 / 64 frame px), so a long price wraps beside it rather than squeeze it
   to a letter a line. The cap is read with price-shaped samples (digits early: `From £1,250 for the evening…`), since a price's cut falls at
   its first digit and `limits.mjs`'s prose has none (`PRICE_SEATS`, Paperback's layout 2 alone; every other template's slot price keeps the
   prose its cap was measured with).
7. **The kind is one line at 390** (`slots.kind` 18).
8. **A blocked row** (booked, or past live) dims to .38 with its pink offset kept, and its arrow links nowhere; a booked cue draws no
   yellow card (the cue never slides sideways).
9. **With no dates** one white keyline card says *No dates yet.* (no frame draws it), under the head and heading.
10. **`slotCta` is not printed**: it names the arrows for screen readers. Its panel label stays *Button (layout 2)* (shared by every
    template), with a Paperback hint saying so.
11. **`→` and `●` are drawn**: the arrow from the 1440 render (0.72em × 0.64em, 0.07em under the middle), the dot as layout 1's (0.79em).
12. **The `·` between the labels is markup**: a click on it opens nothing.
13. **At 390 a picked date leads nowhere**: the frame's 390 row has no arrow and its head no `Enquire` tab, so the section offers no Book link
    there (the header's Book Now and the page's own form remain). Drawing the arrow at 390 (the row would lose some of the price's room) or
    a foot link is a call for the user.
14. **The sparkle hangs from the heading row**, not the band's top (the frame's own place, unmoved at the seeds), so a wrapped head row moves
    it with the heading. At 390 it stands over the heading's box, so the heading's measure there is 304 where the frame's box is 345.32: the
    seed's lines (269.5 at most) break where the frame's do, and a long heading's first line ends 6.4 short of the sparkle. **It is the
    heading's**: an emptied heading takes it away (the labels stand alone), and while the row carries the labels as well it keeps about
    the frame's height (`rowMin` 117.5 / 101, a hair under the seed's two lines), so a one-line heading sits on the labels' foot and the
    labels never reach the sparkle.
15. **An emptied `slotCta` reads its seed again** (a link needs a name; spaces alone count as empty), and its hint says so.
16. **Not this section's, recorded:** the calendar's placeholder layout 2 under Lattice, Headliner, Backline and Midcentury (Lime's *Date
    table* in their tokens) fails `inline-probe --cat calendar` (`calendar.prompt` drawn there and in no ledger; Headliner's 1440 also a
    MISSING `dateLabel`) and `limits.mjs --check --keys=slots.price` (at 390, and Midcentury's at 768 too: the caps are the fallback rows),
    identically at section 7's commit (`b087906`). They are those templates' layout-2 passes' to settle.
17. **One very long word in the 390 heading** (a single 42-letter word) is shrunk by the shared fit to about 7 px inside the 304 measure and
    its last letter wraps, since the ems table reads type that small narrower than it sets; a real heading's words never come near it, and
    every Paperback layout-2 heading shares the fit.

**Section 9 (the map)**: section call 9 was the user's (four answers, all as recommended). What it decided on its own:
1. **`Max travel` prints the page's radius** (`120 mi`, the map's `miles`, seeded `MAP_MILES`), where the frame prints `100 mi`; the foot's
   `120 mi radius` agrees with it (the frame's own foot already says `120 mi radius` beside its `100 mi` tile). The radius is one field
   at every layout, so seeding 100 here alone would move it when the layout changes.
2. **`N pins` counts the gigs** (`5 pins` at the seed), where the frame says `8 pins` and draws six (five pink and the home pin).
3. **The featured card prints the gig's city** (`Lake District`), where the frame prints `Lake District National Park`; there is no
   field for a longer place line, and the travel card's `Willing to travel to` prints the same city.
4. **The tickets `↗` is drawn only for a gig with an address** (layout 1's rule, JP-045), a link only live, so the seeded rows draw none
   where the frame draws one on every row.
5. **The pins are mouse-only** (`aria-hidden`): a row's venue is the keyboard's way to the same pick, and the featured gig, which has no
   row, is already on the card. CLAUDE.md's list of keyboard exceptions does not name the rows or the zoom discs, as it does not name
   sections 6, 7 and 8's.
6. **The route is generalised**: the frame draws one, from its third pin at 62°; here it runs from whichever pin is featured toward the
   home pin at the frame's length (133 / 62.03 / 66), at most nine tenths of the way. The first and second pins, near the disc, draw a
   short one.
7. **768 draws circles and 1440's pin shares** at its own sizes: the frame's 768 rings are stadiums (the desktop widths in a narrower box)
   and its pins are shifted left of the disc, both leaks of the import.
8. **The street grid is uniform** at every width (100 × 80 cells scaled 1 / 0.86 / 0.7), where the 768 raster is stretched unevenly.
9. **`+` / `–` are drawn bars** (the frame's Inter glyphs) and `●` a disc (layout 1's 0.79em), as every glyph no loaded face holds.
10. **The zoom scales the drawing, the rings, the route and the pins together**, a quarter a step over the seam's −2 … 3, from the map's
    centre; the blob stays put. A zoomed-in pin can leave the map's clip.
11. **With no gigs** the map card says *No dates yet.* (a literal, no frame draws it), the pills and the list go, the home pin stands
    alone and the foot reads `UK · 120 mi radius`.
12. **The travel card's head row wraps** under a long kicker or tag (the tag under the kicker, set right), so the kicker's cap (18) and the
    tag's (21) are each the 768 row beside the other's seed. A long status takes a second line in its pill (`maxWidth` 40 % of the row),
    and its cap (13) is the 768 pill's one line.
13. **`Expand view` links the featured gig's directions** (the seam's `dir`, as Lime's layout 2 did), and on the canvas is no link.
14. **The country code reads `UK` for `GB`** in the foot; every other code prints as the place lookup gives it.
15. **A status at its cap narrows the list's venue at 768**: `gigs.venue` (18, the row's one line beside a tickets `↗`) and `status` (13,
    the pill's one line) are each measured beside the other's seed, the project's rule; both at their caps at once ellipsise the venue
    (its box is the frame's one clipped line).
16. **`Venue link` is drawn without an address**, a pill that links nowhere (a span), as every template's layout 2 draws its `BookPill`
    with an empty `url`; the seeded gigs carry none, so the seeded published card shows a pill that does nothing. Not drawing it without
    an address (the tickets `↗`'s rule), or linking a venue search, is a call for the user. **Closed by JP-302 (2026-12-23): without a link the published page does not draw it; the canvas does.**
17. **`travelTime` and `fee` are capped at 7** (the placeholder card's 11): the 768 tile's one line beside its seed (`~2 hrs`, `£1,200`
    are 6). Up to 13 the value takes a second line inside the tile's own height (the direct probe's number), so 13 is the alternative.
18. **A sold-out or past gig still wears `In transit`** at this layout: the tree reads neither the sold-out tick (layout 1's, whose panel
    tick shows at layout 1 alone) nor the gig's date against today (layout 3's Upcoming / Past pill); the frame draws `In transit` on
    every row and the seeded first gig is sold out by layout 1's rule. Drawing `Sold out` or `Past` in the pill is a call for the user.

**Section 10 (the form)**: section call 10 was the user's (four answers, all as recommended). What it decided on its own:
1. **The act type is the page's `DJ · Live act`**, where the frame prints `DJ · Live band`: one `kicker` feeds every section that prints it
   (layout 1's QA call, JP-228).
2. **The script line is a new key, `eyebrow`** (*Script line*), not layout 3's `available`, which that layout prints as a pill; its cap is 39,
   one line at 390 (measured upright: the line turns 2°).
3. **No line under the button**: the frame draws none, so `note` leaves design 1 under Paperback (its copy stays in `c`).
4. **The frame's words are this layout's seeds**: the heading, `Check availability` and the event-type box's `Wedding…` hint. A page that
   moves the form from another layout keeps its typed copy; only absent keys read them.
5. **Two import leaks are drawn as their siblings**: 768's second promise at 12 px (the others 13) and 390's script at weight 600 (Caveat Bold
   at the other widths).
6. **The 768 seat keeps the frame's 464.5** with the card centred in it (39 over and under), and 390's 345.31 the same.
7. **The card is not sticky**: the frame's stands in the band. Layout 2's shared card (Lime's tree) sticks at desktop and 768; CLAUDE.md says
   so beside the exception.
8. **The promises' count is held at 5** (`limits.mjs` reads it open, 16: the 1440 row wraps and the narrow column grows); past three the 1440
   row takes a second line and the yellow card grows. A promise is capped at 56, one line at 390, so long promises at 1440 each take a row.
9. **The states no frame draws are ours**: the prompt line (Figtree Bold, ink, under its box); a refused box in 4 px of the band's pink (the
   palette has no red); the sent panel (its title in the price's face and size, its lines in the boxes' type, *Write another* as the pink
   pill), which replaces the boxes and the submit and keeps the head row, the stars and the rule; up to eight boxes. They grow the card from
   its minimum height.
10. **The submit takes the ink `.hv-focus` ring** where every other form submit takes the browser's own; CLAUDE.md's keyboard exceptions name
    the form's boxes but not a submit (it is an `<a>`, a tab stop on every layout).
11. **Every field at its cap at once** grows the card to 847 / 723 / 693 (the section 1135.6 / 1170.2 / 1072.5); the name at 47 beside a price
    at 11 takes four lines at 390. Each cap is measured beside the others' seeds, the project's rule.
12. **The seal and the photographs are drawn at 1440 alone** (the frames'): their hints say a tablet or phone shows neither. An emptied photo
    keeps its keyline tile with the initials (`Photo`'s empty slot).
13. **The 1440 section is 741.73 tall** where the frame is 741: the frame's own head column (a 136.8 heading, the promises and the 260 photo
    row) overruns its card by 0.78, and the frame's numbers are kept. 768 reads 860.47 (860.26): the frame's promises box is 0.78 shorter
    than its rows.
14. **The mailto's subject is the bare `Enquiry`** (no chip row at this layout); the typed event type is a body line under its label.
15. **The price, its unit and the bookings line are sample copy** (`£1,200`, `from / event`, `42 bookings`), never derived from the packages
    or the reviews; the stars are drawn while the bookings line is filled, five always.

**Section 11 (the testimonials)**: section call 11 was the user's (four answers, all as recommended). What it decided on its own:
1. **The third review is ours**: the frame draws `P&S` as a tile and never its review, so `Priya & Sam` · `Wedding, Manchester` ·
   `“Every guest asked who the DJ was. Five hours and the floor never once emptied.”` · `Reviewed last month` are invented. *Imran K.*'s
   row is the shared list's own (`Read the room perfectly. Highly professional!`, `Events Manager`, `Reviewed 2 months ago`), given the
   frame's curly marks, which the shared row does not carry; its `when` is printed by no seat here.
2. **The script line is a new key, `eyebrow`** (*Script line*), as the form's (section 10): the section's old `kicker` was deleted on
   2026-11-12. Its cap is 43, one line at 390.
3. **The stars are free text, each `★` drawn**: `stars` keeps its text box (not a 1–5 toggle), and any other character typed (`4.9`, `from
   42`) is set in Figtree beside the drawn cells. The panel's *Star rating* box draws no focus box on the canvas (no type to match), and the
   canvas opens no editor on the run (`INLINE_OFF`). A toggle, or a focus box on the run, is a call for the user.
4. **The card rests on the frame's lit tile only while any sample review is in its own row** (`testiRestOf`); a list whose every quote is
   the artist's rests on the first. Rewording the second review alone keeps the card on it.
5. **The current tile's disc is blush and the card's own disc cyan for the same reviewer**, as the frame draws; idle discs are cyan before
   the current tile and yellow after it (the frame's three, extended to eight).
6. **A three-letter mark shrinks into its disc** (`W&M` at 46 sets about 13 where `IK` keeps 16); the frame's marks are two and three
   letters at one size because its three fit.
7. **Many reviews**: at 1440 and 768 the tiles keep a floor of the disc and its padding (70 / 63.59, the current tile 6 more) and the card
   grows past the frame's 405 / 437 with them (eight reviews: 920 / 982 tall sections); at 390 the row wraps at the tiles' floors (eight:
   two rows, 973.7). The frame's tile sizes hold for three.
8. **One review draws no rail** (the card takes the row at 1440 and 768, the full column at 390); **none draws no row**, the head and the
   pill standing (369 / 377 / 359 tall). No *No reviews yet* line, as the shared layout 2.
9. **The pill reads `Book now`** (the frame's case) at this layout alone, and keeps its link to `vm.bookTo`; its cap is 61, the 390 pill's
   one line, where the shared cap is 16.
10. **The seal's room**: while the seal stands (1440) the head keeps 81.3, so an emptied script line, heading and sub still leave the card's
    corner under the seal's foot; the seal stays when `ringText` is emptied (the disc and the star, bare).
11. **The heading carries no typed break** at this layout (the shared seed types one after `feedback`), so it breaks where the measure
    does: two lines at 1440 and 768, three at 390, as the frame.
12. **The 390 star run sets on one line**, where the frame's box wraps the fifth star (a 73.36 box; a leak), and **the 768 sub sets in the
    column**, where the frame's text node is 443 `nowrap` in a 436 box.
13. **The two layout-2 seals are two fields, seeded alike**: the form's `ringText` (*Seal ring text*, section 10) and the testimonials'
    (*Star badge ring text*, layout 1's field, widened to layout 2) are each their own section's, both seeded `TESTI_RING_PAPERBACK`;
    rewording one leaves the other. One field for both, or a hint that names the other seal, is a call for the user.

**Section 12 (the footer)**: section call 12 was the user's (four answers, all as recommended). What it decided on its own:
1. **The seal's ring is the frame's at 1440 and 768 and a 9.086 box size at 390**, the import's own rounding (its glyphs are 9.09 in the
   112 box, not 10), kept rather than evened up.
2. **A long name first takes the wordmark rule's room**: the rule shrinks from 120 / 108 / 78 to 24 frame px before the name wraps, then
   the name wraps between words, fitted to its widest; at its cap (37) it is two lines at 390 beside the seal. The frame's rule holds its
   width for the seed.
3. **The statement's cap is 44**, the frame's lines (two at 1440 and 768, three at 390); a longer one is clamped, not set over three lines
   at 1440 (the block's height would grow).
4. **The seal's cap is the seed's 30**: prose capitals are wider than the seed's (282.1 on its arc), so 29 measured, held at the floor
   (`--check` reports it as *floor*). The frame squeezes its own words about 6 % (`textLength`); a longer string squeezes further.
5. **Link labels are one line each, capped at 25**, the columns sharing the row; a label the artist types longer is clamped, where layout
   1's pills take 47.
6. **The pill's cap is 55**, one line across the 390 column (it grows to about five times the frame's width, as section 11's 61).
7. **Emptied rules**: with the links and the pill both gone, the 1440 vertical rule is hidden (its seat kept); the narrow rule is drawn
   only while something stands either side of it (the top row or the statement above, the links or the pill below). The small print's
   rule always stands, and the main block keeps its minimum height, so an emptied footer is the band, the name and the small print.
8. **The links read down** (`vm.footerCols`, the halved list), as the frame's text reads, though its DOM is row-major; a page of seven
   sections is four over three.
9. **`Shows`, not the frame's `Shows/coverage`**: Paperback's footer seed (JP-228) is kept at both designs.
10. **A name with no spaces wraps the small print**: the copyright is `© 2026 <name>`, so a 37-letter single-word name (a run of `m`) sets
    it on three lines at 390 and the band grows 21 px. A real name breaks between words; the copyright's own cap (57) is measured on prose.

## Inherited and used

*(Written at the 2026-12-16 sweep from the* Settled in session 0 *and* Settled in section N *blocks: this plan has no* Conventions
section N inherits *bullets, so each block's "What the next sections reuse" is the running list. Folded into
[`CONVENTIONS.md`](../CONVENTIONS.md) as group **K**.)*

**Inherited.**
- Group **F** whole: own trees from an HTML-to-Figma import, the verdict written before the code, raw values where nothing is bound, and
  the block after the seam, or at the head where the section owns no hook.
- From **G** (Paperback's own layout 1):
  - the stage pattern (`PAPER2_<CAT>` tables, `u(v)` in cqw, the insets in a child, `vm.pad` through `PAPER2_STAGES`);
  - `SCHEMES_OF` and `s.onScheme[n]`;
  - the seeded-label rule (`sectionVm` and `fieldSeed` in step);
  - a fitted head's `fit` measured, not borrowed (here 1.13);
  - `limits.mjs --upright` for a turned card and `--extra-lines` on the measure and the `--check` alike;
  - a seat the seeded data does not draw (a pager past one page) drawn only when its data is there;
  - colour by place in the list (the bio's cards: number and colour follow position once blank rows are dropped).
- From **H**: a scheme read off the block's fills where no section carries a mode, the probe recipe, and fixing a probe in the same
  commit (`limits.mjs`' `rowsAt` and `PRICE_SEATS`, `reach.mjs`' `ONLY=`).
- From **I**: the walk of the artist's longest content (every section's *Stressed* line) and re-running a flag-dependent cap probe with its
  flags.
- From **J**:
  - `specAt`'s `'*'` row read before the template's fallback;
  - the seam's resting state and paging handed to the own tree whole (`pagerKeyboard`, `heldPages`);
  - a kit piece lifted only when a later reader matches (`PaperbackPill2` grew `ext` in section 4);
  - a band that bleeds through the surplus checked at 1920;
  - `--extra-lines=key:N`.

**Added** (group **K**, which names where each was written):
- the layout-2 tree dispatched in the seam's own design branch;
- the frame's copy seeded per design;
- a repeater's seed, columns and resting row per design;
- head ledgers for the rows a canvas draws only some of;
- resting states on seeded content alone;
- the slanted seam drawn by the lower section in its neighbour's ground;
- the ×1.13 fit;
- copy beside a fitted head bounded and capped on its row;
- glyphs no loaded face holds drawn as shapes;
- ink keylines as inset shadows and white keylines as padding;
- art hung off the copy it points at;
- a live pick as a pressable beside a link, never round it;
- a focus-box rank for a word inside a longer line.
