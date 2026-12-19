# The media player — working notes

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **The media player plays, in the published tab only.** One `<audio>` element per section,
  rendered only when `s.live`; a click anywhere on a track card loads that track, and the
  transport is a real play/pause, previous and next, wrapping at both ends, with `ended`
  advancing. Three rules there: the source is assigned **imperatively** (`a.src = url; a.play()`),
  never as a `src` prop, or a re-render from `onTimeUpdate` would reload the file under the
  playhead — and Safari refuses to autoplay a freshly mounted element; `playing` mirrors the
  element's own `play`/`pause` events, not the click handlers, so a refused `play()` cannot leave
  the icon lying; and `cur` starts at **-1**, meaning nothing has been chosen, so nothing is
  marked as playing and the clock does not start — the card still names and shows track one,
  which is what the player is cued to. `FIELDS.media` therefore has **no now-playing track or
  sleeve field**: a second, separately editable copy of what the card shows could only
  contradict the list. Nor does `NOW_PLAYING`, which is only the canvas's mid-song clock: with
  **no tracks at all** the card names `vm.mediaEmpty` (the one "No tracks yet." the empty lists
  print too) and `sectionVm` stops the clock at 00:00 under an empty bar on both surfaces, since
  a mid-song clock with nothing cued is a lie. The transport stays wired but inert there —
  `goTo` returns on an empty list before its modulo. **The line under the title is the artist,
  `vm.nowPlaying.by`, at layouts 1, 3 and 4** (3 and 4 print the track's `rel` on a line of its
  own under it), **and at layout 2 the playing track's own `byline`** (JP-097, 2026-10-01, a fit
  slip of every template: each layout-2 frame types *Kai Mercer · Single*). `vm.tracks[].byline`
  is the artist and the track's `rel` on ` · `, the separator going with an empty `rel`, composed
  in `sectionVm`. The bar takes it off the track it names, the centre seat's on the canvas and
  `at`'s live, and `now.by` only with no track. `nowPlaying.by` is never composed with a release,
  which 3 and 4 would then print twice. Once the artist edits the list, `rel` is the row's whole
  subtitle, so the byline reads *Kai Mercer · Single · 4:55*; a separate release column would be
  a `TracksField` change. It ellipsises in its own box: the seed's *Single* fits every box but
  Retro's at 390 (97.5) and every box at 360, and the two longer releases ellipsise at every
  width, as those tracks' titles do. Do not mark the
  playing card by raising it out of the stack — the cards overlap by 18px at the foot and a raised
  one covers the *next* card's title; the Pause icon and the now-playing block are the whole cue.
  **Layout 2 plays through the same hooks**, and draws the one list twice: the fan and the
  numbered list beside it are both the whole of `s.tracks`, and **layout 3 is that numbered
  list under a bar-meter now-playing card** (its disc is the play/pause, its meter counts bars off
  `vm.contentW`), so `list` is `s.v0 || s.v1 || s.v2 || s.v3 ? s.tracks : s.tracks3` — every
  design plays the whole list, and `s.tracks3` (three) serves only the unreachable fallthrough,
  whose Next must not leave the page.
  **Layout 1's pill is per template, because the frames disagree** (JP-034, user call,
  2026-09-18): Retro's frame draws a Soundcloud pill, and so does Editorial's (`964:58614`), so under those
  two, Pop and Lattice (a bracketed pill, `BracketButton`'s `ext` arm) it is the `soundcloud` link and an empty address leaves it a picture; Lime's draws Book Now — and Grunge's,
  which shares Lime's block — so under those two the seat is `FIELDS.media.cta` — `vm.mediaCta`, uncased, on `vm.bookTo` with no
  self-exclusion since `media` is not in `CTA_TARGETS.book`, and an emptied label drops it, the
  footer pill's rule — and the Soundcloud pill stands beside it **only when filled**, in a
  wrapping row no master draws. `cta`'s `in` is `{ Lime: [0], Grunge: [0], '*': [] }`: the `'*'` row is what
  hides the field on the other templates (an empty row means no layout of that template reads
  the key), an uncovered template counting as read everywhere.
  Layout 2's fan is a **carousel**: the seats are fixed and symmetric about the middle, and the tracks
  rotate *through* them, wrapping, so the centre seat always holds the track the player is on.
  Do not centre the seats on `at` instead — `at` is 0 until a visitor picks, and the fan would
  open one-sided. Geometry and hue belong to the seat, not the track, or the composition would
  shuffle its colours on every pick; the centre is the accent and carries the Featured tab.
  Under Pop each seat is a **scheme** (`popCard(k)`, 5 / 4 / 2 / 3 / 6 from the left, the
  outermost repeating past five), and each list row is one by **index** (`popRow(i)`, 3 / 4 / 5 /
  7 / 8, cycling) — the row is the track's place in the list, which never rotates. **Layout 3's
  list is the same five pills on the same five schemes by index** (its own `popRow`, re-read off
  its masters, so layout 2's block is untouched), round the same `[1]`-ringed discs, under a
  Scheme 2 now-playing card that binds `box/1` `#D7FF23`, its disc the card's own fill so only the
  glyph shows. Each row is pinned at its master's division result (116.8 at 1440, 110.8 narrow,
  border-box), not the list's stated height as a minimum, so one track is one pill and more grow
  the list by the frame's pitch (`plans/pop/layout-3.md`, section 3). On
  the canvas the seats are unrotated (the Figma frame's picture) and the bar takes the **centre
  seat's** title and artwork rather than the shared now-playing block's, which names the cued
  first track — live the two are the same track by construction.
  **Layout 4 plays through the same hooks as well**: the sleeve is the track the player is on,
  and the grid beside it is one photographic tile per track with the tile at `at` carrying the
  same rust mark the sleeve's own border is. That mark is a **seat**, the fan's rule rather than
  `chosen`'s — `at` is 0 until the visitor picks, so the canvas draws the frame's own marked
  first tile by construction — and on the tile it is an **inset ring on the scrim**, not a
  border: `inset: 0` resolves against the padding box, so a border (even a transparent one on
  the unmarked tiles) would inset every photograph and widen the frame's own gutter. Under
  Lime the mark on both the sleeve and the tile is the frame's inset **glow** (a 34px `s.ac`
  inner shadow) rather than a ring, still a shadow on the scrim for the same reason; under
  Grunge it is a ring again, two reds on the same overlays — 1px of `s.ac` on the tile and 1px
  of `s.stroke2` on the sleeve; and under Editorial it is a paper ring, 3px on the tile and 5px
  round the sleeve, which is a **tilted print** there (Figma +2.33°) carrying layout 1's blush
  tape. Under Pop **no tile is marked** (user call, 2026-10-07): its frames ring no tile at any
  width, so `mark` is undefined and the sleeve — Lime's upright shape in a 5px violet
  `s.stroke1` ring — the now-playing title and Pause are the cue, layout 1's fan rule. It is also
  the one layout whose section paints the page's whole band — Retro's cream with a
  checkerboard strip at each end, Lime's olive `s.box1` with a lime arc seam at its head and a square foot (the
  frame's dark foot arc met the gallery's head arc as a lens; user call, 2026-09-18), Grunge's
  `#171716` with a red torn head and a black torn foot at 1440 and 768 and neither at 390,
  Editorial's taupe — its seat's `s.bg`, Scheme 2 — with no seam at all, Pop's lime — its seat's
  `s.bg`, Scheme 2 again — closed by a 10px violet rule inside its foot at 1440 and 768 and
  carrying a pink dot grid behind the sleeve (none at 390) — and the only media layout to draw
  those strips, arcs or tears.
- **Backline is the exception to "`cur` starts at -1" and "shows track one"** (JP-180, 2026-11-27): `cur` starts at `null` on every template and rests on `vm.mediaCue`; see *Backline · layout 1* below.
- **A track takes an uploaded recording as well as a link** (user calls, 2026-11-16, the "Upload recording" ticket). The row's
  `file` (a `data:audio/` URI, like `image`), `fileName` and `fileSize` sit beside `audio`; `RowAudio` in `TracksField` is the
  control (upload and drop target, then name, size, Replace, Remove). **The upload wins while it exists and Remove falls back to
  the link**, so neither is lost (`uploadedAudio()` in `data.js`, read in `sectionVm`'s track map, ahead of `extUrl(audio, true)`;
  `urlProblem` is unchanged, so a `data:` typed into the link box is still refused). MP3, M4A and WAV up to 10 MB (decimal, as
  images; `audioFiles.js`), printed under the control before any pick. A pick is vetted by type (the extension when the browser
  gives none; the data URI is rewritten to the canonical MIME), then by size, then **decoded by a detached `Audio`** (`verifyAudio`)
  so a renamed text file is refused rather than becoming a dead track; each refusal toasts and prints under the row, and a refused
  Replace leaves the file there. `'file'` is in `TRACK_KEYS`, so a row holding only an upload is still a track. Nothing in
  `EncoreSection` changed: playback is the one `src` seam above. In-session persistence only (CLAUDE.md, *Intentional limits*).
  Memory is the cost: 10 MB is ~13 MB of base64 a track.
- **Layout 2's fan chip is the artist's** (JP-095 (a), user call, 2026-10-01, JP-071's label
  shape). `chipLabel` is the front card's `● Featured` (`in: [1]`, both bodies; the dot is the
  markup's). It wraps inside the card at its own inset from each edge, since the card clips.
- **The small labels round the heading and the list are gone** (user call, 2026-11-12, brief
  "Media Player — remove Top Tracks, Popular and featured track counters by layout", every
  template, every width). Layouts 1 and 5: the `Top tracks` kicker over the heading and the
  `5 / 5 Featured` counter beside it. Layouts 2 and 6: `● Popular` and the `5 Featured / 5 Max`
  counter, so the track list starts at its first row (the fan's `● Featured` chip stays).
  Layouts 3 and 7: the kicker, `● Popular` and the counter. Layout 4 never drew them. Four
  fields went with them, `kicker`, `listLabel`, `countLabel` and `totalLabel`, deleted
  from `FIELDS.media` along with their `vm` keys, seeds, `INLINE_PART` rows and `reach.mjs` probes (stored
  values in `c` are simply never read), and `trackCount()` / `trackCountFit()` in
  `EncoreSection`. The whole label row is removed, padding and Editorial's dash with it, so no
  blank label row stands over a list; Editorial's per-row dashes stay. **Layout 2's narrow
  column states 596 less the row's 44 and, where the rows are spaced, one 10 gap**
  (542 for Retro and Pop, 552 for Lime, Grunge and Editorial), so each row keeps the height it had (100.4).
  The `Top Tracks` *nav link* (`CATS.media.nav`) is not a label over the heading and stays.
  Layout 2's flat rows (neither Editorial nor Pop) keep their hairline along the top; the first now opens the list.
- **Layout 2's 390 bar draws ♡ ↓ ⋯ and drops the sleeve and the clock** (JP-099, user call,
  2026-10-05, reversing the 2026-10-01 reply and Retro's first-pass override). Both bodies
  do this: the `s.limeTree` bar (Pop's too) and Retro's. The master seats the icons by squeezing
  sleeve, title and clock into 22.9, so it names no track. The page pays for the icons with the
  sleeve and its 12 gap instead. It keeps the override's padding (16, Retro 20) and its gaps of
  14, and draws the glyphs at 768's size (Retro's at its own 14). The Lime bar closes the
  glyphs' 12 gap to 11 at 390 (user call, same day), so Editorial's seeded SLOW BURN (112.6)
  stays whole. So the title box is 114.4 (Retro 97.5) at 390 and 414, and 84.4 (67.5) at 360.
  The glyphs are inert spans at every width. A title the box cuts ellipsises in it: the
  canvas's SLOW BURN under Pop, and the cued LATE LIGHTS under Editorial and Pop at 390 and
  under every template at 360.
- **Character caps** (session 3 of the character-limits pass, 2026-10-13;
  `plans/char-limits.md`, *Session 3*, and the per-width readout in
  `plans/char-limits/session-3-probe.md`). Every own text key has a `chars` row, and `tracks` has
  the first `cols` (`title`, `sub`). Three calls to keep:
  - **A track column's floor is its longest seeded row**, not row 0's: *Manchester at 3am* (17)
    and *Live at the Deaf Institute · 7:01* (33), strings the frames draw. Once the artist edits
    any row the seeded array is stored, and a cap under them would clamp the seeds and paint
    their counters red. So the title caps at 17 wherever the probe read less (layouts 2 and 4 on
    every template read 10–15), and `sub` is 33 everywhere. A title of that length behaves as the
    seeded *Manchester at 3am* already does. The fan clips it under the next card, the layout-4
    tiles and the layout-2 bar ellipsize it, and the layout-4 now-playing title takes a second
    line (Editorial's seed already does at 1440). The ellipsis is the fallback (decision 6).
    Looser layouts take their measure: Retro 25 and Lime / Grunge 19–21 at layout 3, Lime 40 and
    Grunge 27 at layout 1.
  - **The heading is 20, its seed, at most designs.** Its frame box is two lines at a fixed
    width. *FIVE WORTH / YOUR EAR.* fills it, and prose of 15 can take three lines when its first
    two words cannot share one (*KESTREL SOUND / B*, Editorial 390 and Pop 768). That is a
    line-packing bound, not the bio's widest-word one, and a length cap cannot do better.
  - **`kicker`, `listLabel`, `countLabel` and `totalLabel` have no cap any more** (removed 2026-11-12, above); `chipLabel`'s
    seed *Featured* has no sibling to twin with.

**Superseded 2026-11-12:** the passes below record `listLabel`, `totalLabel`, `countLabel` and the kicker as slots that hit; those
fields and their `INLINE_PART` rows are gone with the labels (above). Everything else they record stands.

## Inline editing (plans/inline-edit-all.md, Retro layout 2, 2026-10-21)

Layout 2 prints the list label, the fan's chip and the counter's words inside decoration: `● Popular`, `● Featured`,
`5 Featured / 5 Max`. `listLabel` and `totalLabel` are `INLINE_PART` rows (`*.1.media.…`, their words are unique on
the page); `countLabel` already was. **`chipLabel` and `countLabel` both read *Featured*** and sit in two nodes, so the chip
declares its line in `INLINE_LINES` (`'● {}'`): a node that prints exactly another field's line is not a peer of the
counter's words, and the counter's click settles on the words it is near. The fan is edited card by card: the topmost
card's title opens its own box, a card behind it opens by the part of its title still in view (the box is the title's
whole line and may run under the front card), and the box takes each card's tilt through `placeBox`. The list under it
prints every track again, so a title has two nodes for one slot (`here.length === 1`).
**`tracks.sub` is ledgered** (`Retro.1.media.tracks.sub`, a derived value): the seeded page prints the release and the
running time as two nodes (`rel`, `dur`), and the whole line only once the list is stored, when `rel` and `dur` both
become the row's subtitle. `INLINE_OFF` is state-blind, so the cell stays in the panel even then.

## Inline editing (plans/inline-edit-all.md, Lime layout 2, 2026-10-21)

The Retro layout-2 rows (`*.1.media.…`) carry over unchanged: the fan, the list rows, `chipLabel`, `listLabel`, `totalLabel` and
`countLabel` all hit on Lime's page. `tracks.sub` is ledgered again, `Lime.1.media.tracks.sub`, for the same seeded shape.

## Inline editing (plans/inline-edit-all.md, Grunge layout 2, 2026-10-22)

The `*.1.media.…` rows carry over: the fan (cards tilted about ±10.6° and ±5.3°, the box follows each card's `matrix()`), the list rows,
`chipLabel`, `listLabel`, `totalLabel` and `countLabel` all hit on Grunge's page. `tracks.sub` is ledgered again, `Grunge.1.media.tracks.sub`,
for the same seeded shape.

## Inline editing (plans/inline-edit-all.md, Editorial layout 2, 2026-10-22)

The `*.1.media.…` rows carry over: the fan (the same tilts, the box follows each card's `matrix()`), the list rows, `chipLabel`, `listLabel`,
`totalLabel` and `countLabel` all hit on Editorial's page; `tracks.sub` is ledgered again, `Editorial.1.media.tracks.sub`. **Gloock is wider than the
other faces, so the back card *Manchester at 3am* wraps to two lines and the middle of its first line lies under the front card's *Slow Burn***: a click
there opens *Slow Burn*, which is what is on top, and the probe counts that as a click under an overlay, not a WRONG (`plans/editorial/inline-layout-2.md`,
generic fix 2). The back card is reached by the words that show beside the front card, and the same slot by its list row.

## Inline editing (plans/inline-edit-all.md, Pop layout 2, 2026-10-22)

The `*.1.media.…` rows carry over: the fan, the list rows, `chipLabel`, `listLabel`, `totalLabel` and `countLabel` all hit on Pop's page, and
`tracks.sub` is ledgered again, `Pop.1.media.tracks.sub`. **The fan's cards overlap, and a click on a back card's visible glyphs used to open the card
behind it** (*Echo & The Floor* opened *Roomtone*, whose box is smaller and lies under the card in front): the stack rule skips a slot that something opaque
covers (`paintsOver` in `EncoreBuilder.jsx`, `plans/pop/inline-layout-2.md`, generic fix 1). Checked by clicking every visible character of the five
titles, which the probe's line-middle aim cannot do.

## Inline editing (plans/inline-edit-all.md, Retro layout 3, 2026-10-22)

Layout 3 is a numbered list, not a fan: no card overlaps another, and every visible character of every title opens its own track (a character sweep).
`listLabel` (`● Popular`) and `totalLabel` (`5 Featured / 5 Max`) are `*.2.` part rows; `tracks.sub` is ledgered again (`Retro.2.media.tracks.sub`: the release
and the running time are two nodes).

## Inline editing (plans/inline-edit-all.md, Lime layout 3, 2026-10-22)

`listLabel` and `totalLabel` are the `*.2.` part rows (Lime draws the `●` in its own span, so `Popular` is a bare node); `tracks.sub` is ledgered again (`Lime.2.media.tracks.sub`).

## Inline editing (plans/inline-edit-all.md, Retro layout 4, 2026-10-22)

`tracks.sub` is ledgered (`Retro.3.media.tracks.sub`): the list tile prints the release alone (`Single`) and the `02:28` / `04:22` are the player's clock, so the field's line (`Single · 5:42`) is in no node. Title, heading and the rest hit.

## Inline editing (plans/inline-edit-all.md, Lime layout 4, 2026-10-22)

Ledgered as on Retro (`Lime.3.media.tracks.sub`): the list tile prints `Single` alone and `02:28` / `04:22` are the player's clock.

## Inline editing (plans/inline-edit-all.md, Grunge layout 4, 2026-10-22)

Ledgered as on Retro and Lime (`Grunge.3.media.tracks.sub`): the list tile prints `Single` alone and `02:28` / `04:22` are the player's clock.

## Inline editing (plans/inline-edit-all.md, Editorial layout 4, 2026-10-22)

Ledgered as on the other templates (`Editorial.3.media.tracks.sub`): the list tile prints `Single` alone and `02:28` / `04:22` are the player's clock.

## Inline editing (plans/inline-edit-all.md, Pop layout 4, 2026-10-22)

Ledgered as on the other templates (`Pop.3.media.tracks.sub`): the list tile prints `Single` alone and `02:28` / `04:22` are the player's clock. **The list tile's title is clamped** (`overflow: hidden; text-overflow: ellipsis`, `nowrap`): at 768 Pop's tiles are 136 wide and `MANCHESTER AT 3AM` reads `MANCH…`, its range 172 wide with its middle in the clipped part. A hand on the visible glyphs opens `tracks[1].title` (it always did); the probe aimed at the middle of the range and called it covered, and now aims at what a clipping ancestor leaves (`scripts/inline-probe.mjs`, `__aim`). The box is as wide as the whole title, past the `…`.

## Layout 4's foot arc is neighbour-aware (video section, session 3, 2026-10-27)

Under Lime the media sheet ends square (user call, 2026-09-18) unless a video stands directly under it: then it draws the frame's own foot arc, `ArcEdge` `side="bottom"` in the page `s.bg`, gated on `s.videoBelow` (`sectionVm({ below })`, the next section's category). Grunge, Editorial and Pop are excluded at the site. See `notes/video.md`, *Lime · layout 4*, the seam bullet.

## Lattice · layout 1 (plans/lattice/layout-1.md, section 3, 2026-11-19)

`LatticeMedia` (`EncoreSection.jsx`) is a block of its own, dispatched from `Media` **after** its hooks and seam (`sleeveSlot`), not at the head:
an early return above `useRef` / `useState` would change the hook count on a theme switch. `Media` hands it `{ at, count, playing, now, sleeve,
sleeveSlot, audio, goTo, toggle, onPick }`, so the player is the one seam in a new picture (the `<audio>` rules above all hold).

- **Frame** `1:419` · `1:9052` · `1:10024`. Desktop x 0.82 through `u`, the narrow two verbatim; raw type sizes (24 / 24 / 18 row titles, 30 / 27 / 25
  card title, 12 / 11 mono), not the ramp. Rows are 93 tall (`minHeight`, so a wrapped 390 row grows rather than clips), a 1px hairline in `s.tx`
  each, number · title+sub · 56 cover (44 at 390) · 44 square button, 3px radius. Grid 886.72 : 431.375 at 24 (desktop); the card is 466 tall at
  every width, its sleeve the flex remainder (206.4 / 217.4 / 227.4), centred at 431 at 768 and full width at 390 below the Soundcloud pill.
- **The head is the frame's** (JP-242, 2026-12-03, reversing section 0's removal): the numbered eyebrow `[ 002 ] —— Top tracks` (`eyebrow`,
  `LatticeEyebrow`; notes/templates.md) 28 over the heading, and the counter at the head's foot-right. The heights are the frames' (866.84 on the canvas,
  1404.36, 1422.39). The 390 master sets its eyebrow 40 under the section's top inset (an import artefact: y 98, not 58) with the heading 32 under it; the
  40 belongs to the eyebrow's own box, so `vm.pad` is the same 58 as the foot, and an emptied eyebrow gives both back.
- **The counter** is Backline's markup: `n / n` (the tracks drawn) in a `data-markup` span, `countLabel` (seeded `Featured`) a bare text node beside
  it, with `INLINE_PART`'s `Lattice.0.media.countLabel`. It stands beside the heading, not the eyebrow, which keeps the head's whole width. At 390 it is
  two lines, 80 wide at most, 6 over the heading's last line, and a long word wraps upward. Not drawn when the word is emptied or the list is empty.
- **Two literals the frame draws on the card:** the card's `Now playing` label (a frame label with no field, JP-071's "unreported sibling stays
  a literal") and the `0N / 0M` position, which is derived (`at + 1` of the list length, `00 / 00` when empty) and is not the head's counter.
- **The player rests on track 02** (JP-245, 2026-12-03: `vm.mediaCue`, the sample list's second, by the `sampleList` rule of JP-180 / JP-206), so row 02 takes
  the marked ground (`s.box1`, radius 3) and filled square, and the card reads `02 / 05`, canvas and live. The marked row is still the card's track (`at`),
  layout 4's tile seat. The card names that row's title, `Manchester at 3am`; the frame's *Night Rain* is in no list. Pause shows on the marked row only while `playing`.
- **The cover is row 02's art, and the frame's sleeve is row 01's picture.** One field feeds row and sleeve, so `LATTICE_TRACK_ART[1]` is the sleeve's
  picture (`[alt, alt, alt, portrait, hero]`): row 02's thumbnail departs from the frame's (the portrait), Headliner's JP-206 route. Lattice's media at
  layouts 2-4 draws the same art, so their row 02 picture moved too.
- **The meter** is 48 flex bars, gap 3, heights `4 + i % 9`, one ink in the frame. **Until the visitor chooses a track it is all lit, live too** (JP-245: `chosen`,
  not `s.live`): nothing is loaded and the clock reads `00:00`, so there is no played share to draw, and no progress is claimed. From the first pick it lights the
  played share (`now.pct`) and dims the rest to .3. The canvas keeps `NOW_PLAYING`'s `02:28` / `04:22` over the all-lit bars; the published clock is the element's.
- **Soundcloud** is `BracketButton ext={s.soundcloud}`: a picture on the canvas and while the address is empty, an outbound link in the published tab. `cta`
  reads nothing under Lattice (`'*': []`).
- **Ground and glow.** Scheme 8 (`#111`); the root's own `radial-gradient(ellipse 42% 38.5% at 85% 60%, glow 14%, 0)`, the frames' one gradient at every
  width (no `url(`, so `limits.mjs` does not count it). `vm.pad` 106.13 / 77 / 58 top and foot, the bio's content insets.
- **The card title wraps, it does not clip.** The resting `Manchester at 3am` is 315 in a 308 box at 390 and 310 in 305.5 at 1440, so it takes two lines there
  (between words; `overflowWrap: anywhere`, centred); the sleeve is the flex remainder, so the second line costs it 30 frame px at 1440 and 25 at 390 (176 and
  202 against the frame's one-line card) and the card stays 466. Seventeen-character samples on row 02 keep every word whole at the three widths. The artist line ellipsises.
- **Caps** (`limits.mjs media --themes=5 --designs=0 --check`): `heading` 20 and `tracks.title` 17 / `sub` 33 hold at their seeds (the seeded rows wrap at 390 in
  the frame, so the probe's one-line test is not the bound there); `IDENTITY_CHARS.media.title.Lattice[0]` = 40, the artist line's box at 390.
  JP-242's two: `eyebrow` 25 (390, one line) and `countLabel` 17 (`--extra-lines=countLabel`, as Backline's and Headliner's: the counter wraps upward).


## Paperback · layout 1 (plans/paperback/layout-1.md, section 3, 2026-11-20)

`PaperbackMedia` (`EncoreSection.jsx`, ahead of `Media`) is a tree of its own, dispatched from `Media` **after** its hooks and seam, handed `{ at, count, playing, now, sleeve,
sleeveSlot, audio, goTo, toggle, onPick }` as Lattice's is, so the published player is the same seam in a new picture (every `<audio>` rule above holds: the source is assigned
imperatively, `cur` starts at -1, the card names the cued track).

- **Frame** `1:2450` · `1:11054` · `1:12240` (1057 / 1398 / 1361 tall). `PAPER_MEDIA` holds the frame's px per width, **verbatim at all three** (desktop is not x 0.82: `u()` is cqw of a
  `containerType: inline-size` stage as wide as the page, so the stage's width does the scaling); the stage's vertical insets are in a child and `vm.pad = '0px <surplus>'`
  (`EncoreBuilder.jsx`, beside the bio's). A cyan card (`s.onScheme[2].box3`, radius 40) at 48.96 / 26.11 / 12 in, padded 64 / 48 / 36 / 16, on the white page; the head, then a 48
  gap, then the list column and the player (a 820.05 : 394.02 grid at 1440, a stack with 28 gaps at 768 and 390).
- **Removed copy** (call 1) **was reopened 2026-12-02: see *QA round 1, session 4* below**, which draws the `Top tracks` and `5 / 5 featured` scripts and the ring text. The kicker's 56 / 54 / 51 seat stays as padding (the bio's convention), so the section is the frame's
  1057 / 1398.7 / 1361.3 tall. The disc is decoration, not a badge (no `badgeMode` on the media).
- **Head.** Bricolage ExtraBold 800, -0.035em, lh .82, at 95.04 / 59 / 38. It **wraps and fits to the room left of the sparkles** (`free` 423 / 282 / 192, the sparkles' left edge): `maxWidth: u(free)`
  and the font `min(u(size), calc(u(free) / titleWordEms))`, `vm.titleWordEms` now set for the Paperback media as for its bio. The first cut wrapped at 5.4em and `limits.mjs` found the heading overlapping the sparkles at
  11 characters; held to the free width it breaks after "worth" for the seed and only a third line (17 characters of prose) can cost anything, which the heading's 20 already allows.
- **Rows** are 84 tall at a 2.9 vertical inset and a 94 pitch: the frame's wrapped 390 rows (title, chip, chip on a second line: 78.2 of content) sit in 84 and do not grow. Number (indigo, 16),
  cover (56 / 44, radius 14), title (Bricolage 800, 26 / 26 / 18, lh .9), the release chip and the duration chip (13, 26 tall, wrapping at a 6 / 4 gap, ellipsised in a column that cannot hold them), a 44 disc. The duration chip is drawn
  only while it differs from the release (`t.dur !== t.rel`), as layout 2's list: a stored list's `sub` is the whole line, drawn once, as the release chip.
- **Marked row and chip colours.** The marked row is the player's track (`at`), not the frame's row 02 (Lattice's rule: the frame names *Night Rain*, which is not in its list), so the canvas draws row 1 yellow
  with a pink disc and `Late Lights` on the player; Pause shows on the marked row only while `playing`. The chip colours follow the row's place (yellow, cyan, magenta, ink, orange, repeating), as the frame's five rows
  draw them; a marked row's yellow chip goes white, since yellow on yellow is no chip.
- **Player.** 394 x 460 (334 x 460 at 390) turned 3 degrees clockwise about its centre, a flex column at the frame's gaps (20) whose **sleeve is the flex remainder** (217 / 233 / 246 square, a 5px white keyline, radius 20), so a title that wraps
  (`overflowWrap: anywhere`) costs the sleeve its height and the card stays 460. Title 40 / 32 / 26 centred, the artist (`now.by`) 15 on one ellipsised line, three discs (40 / 56 / 40: white, pink, white; arrows are drawn paths), the
  clocks (`now.at` / `now.of`, 13) and a yellow bar over a 25% white track. **Live the fill is `now.pct`; on the canvas it is 56.15%** (the frame's 137 of 244, the clock's mid-song picture) while a track exists, and **0 under an empty list on both surfaces**, beside `00:00 / 00:00`. The disc (128, turned 10 degrees) sits at the card's
  (358, 12) (298 at 390) and overflows it: the mobile cyan card does not clip, as its frame's does not, so the disc runs to the page's edge.
- **Soundcloud** is `PaperbackPill` in ink (`bg = s.tx`, `fg = PAPER_WHITE`), `ext={s.soundcloud}`: a picture on the canvas and while the address is empty, an outbound link in the published tab. `cta` and `chipLabel` are not read at layout 1.
- **Confetti** is `ART.confettiMedia` (1342.08 x 924.27), `confettiMediaTablet` (715.77 x 1350.3) and `confettiMediaMobile` (366 x 1313): the frames' 24-piece sets, which are not the same pieces moved.
- **Caps** (`limits.mjs media --themes=6 --designs=0`, then `--check`: 0 failing; `--seeds`: 0 over): `heading` 20 (the seed; 17 / 18 / 18 characters of prose make a third line, a packing bound), `tracks.title` 17 and `sub` 33 hold at their seeds
  (the probe reads 13 / 25 at 390, where the seeded rows already wrap or ellipsise), `IDENTITY_CHARS.media.title.Paperback[0]` = 41 (the artist line, one ellipsised line; layouts 2–4 are Pop's 11 / 13 / 31).
- **Ledger.** `Paperback.0.media.tracks.sub` (and `.1`–`.3`, Pop's placeholder rows): the seeded page prints the release and the running time as two chips, never the whole line. `inline-probe` media at layouts 1–4, 1440 and 768: PASS (layout 1: 6 slots hit,
  the heading and the five titles). `photo-probe` PASS (layout 1: 5 slots at both widths, `--blank` and `--drop` too); `focus-probe --prime` layouts 1–4 PASS.

- **QA round 1, session 2 (JP-228, JP-216, JP-223; 2026-12-02; `plans/paperback/qa-fixes.md`).** **The resting track is `vm.mediaCue`, Backline's rule** (JP-216, `sampleList` in `sectionVm`): on Paperback's layout 1 the player rests on track two while the list is the sample one (absent, or stored with at least one sample title still in its own row), else track one; layouts 2–4 rest on track one. So the canvas lights **row 02** (yellow, pink disc) and the player names the cued `Manchester at 3am` with its art; this **supersedes** the *Marked row* bullet above (row 1, `Late Lights`). **The frame's player names `Night Rain`, a track that is not in its list**, so that one word cannot be matched: the card names the cued track. The clock (`02:28 / 04:22`) and the yellow fill (56.15 % on the canvas, `now.pct` live, 0 under an empty list) were already the frame's. Row four's seed is the frame's `Echo & the Floor` (`TRACKS_PAPERBACK`, `tracksSeed(themeName, d)`, which `sectionVm`, `repeaterRows` and the sample-list test all call; `TRACKS` did not move). Live, `cur` is `null` until the visitor picks, so Play from rest loads track two.

- **QA round 1, session 4 (JP-217 / 233 `Top tracks` / 235; 2026-12-02; `plans/paperback/qa-fixes.md`): the scripts and the disc's ring.** Three fields, each `in: { Paperback: [0], '*': [] }`,
  seeded with the frame's words, uncased, not drawn when emptied (`MEDIA_EYEBROW_PAPERBACK`, `MEDIA_COUNT_PAPERBACK`, `MEDIA_RING_PAPERBACK` in `data.js`; `vm.mediaEyebrow`, `vm.mediaCountWord`, `vm.mediaRing`,
  one `cv()` line each in `sectionVm`, so the seed is the same string in the panel).
  - **`eyebrow` (`Top tracks`)**: Caveat Bold in `s.text3` (32 / 29 / 26, line height .95, -0.01em), a paragraph box **[411, 30] / [271, 28] / [180, 25]** at the head's corner, turned -6 about its centre, the text at the box's own corner
    (nodes 1:2480 · 1:11084 · 1:12270). **The box's top is 0**: Figma's metadata reports a rotated paragraph's *bounding-box* y with the wrong sign (+14.24 for a box whose true bounding box top is -14.09), so the design context's
    `top-[-14.09px]` is the number to trust. The seat (56 / 54 / 51) was already padding: the head's height did not change.
  - **`countLabel` (the word of `5 / 5 featured`)**: the numbers are **derived, `n / n` with n the tracks drawn** (Backline's JP-198 shape; the repeater's own max is 8, which would print `5 / 8` at the seed and
    break the frame's `5 / 5`), the word is the field. Caveat Bold 30 / 27 / 22, turned +6, right-aligned at the head's right edge, bottom 14 / 14 / 0 above its foot (1:2491 · 1:11095 · 1:12275); drawn only with a word and at least one track.
    **The numbers and the word are two spans**, so the click-to-edit matcher finds the word as a node that prints exactly the field's copy: Backline's matcher edits (`data-markup`, `ownText`, the `composed` ordering) are
    on `backline-qa-round-3` and not on this branch, and are not needed. **Merged 2026-12-03:** `FIELDS.media.countLabel` and `eyebrow` are one entry each for Backline, Headliner and Paperback (`in`, `chars` and the hint per template); Paperback's counter word is seeded `featured` by `fieldSeed` (an arm ahead of the entry's `d`, Backline's `Featured`), and `vm.mediaCountWord` / `vm.mediaEyebrow` read it as before.
  - **`ringText` (`NEW MIX · EVERY MONTH`)**: **drawn at 768 and 390 alone** (the 1440 frame's disc is plain; the hint says so, `railLabel`'s precedent). `PaperbackRing` (`EncoreSection.jsx`) is the hero vinyl's recipe at the disc's scale (the disc is the hero's 150 box at 0.853:
    R 48.3, 10.88 px Figtree Bold, tracked 0.3em, `textLength` = the circumference, closed by ` •`, uppercase in JS, the typed `·` set as the frame's bullet), white. **Read back in screen space against the frame's 18 glyph rotations
    (1:11216 …), every ancestor turn counted (the disc's 10 and the card's 3): the residual is 0.38 degrees at the worst after turning the text -14.91.** The frame's string sets 219 px of a 303.5 arc and the frame spreads it
    by spacing, which `lengthAdjust="spacing"` does the same; the seed does not overrun its arc, so `data-fit` is the arc itself (`over` 0; the hero's 7.5 was its own string's overrun). Cap **29** (`stamp: 'fit'`: the unsqueezed width against the arc, 309.3 against 303.5 at 30).
    The ring is an svg textPath: `INLINE_OFF` `Paperback.0.media.ringText` (the panel edits it, the focus box lands on the disc).
  - Caps (`limits.mjs media --themes=6 --designs=0`): eyebrow **39** (the phone binds), counter word **9** (the phone's room beside the sparkles; the frame's own counter overlaps the small sparkle at 390, as ours does), ring **29**.
    `--check` and `--seeds`: 0 failing. Heights unchanged (1057 / 1398.7 / 1361.3).

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16); layouts 3 and 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs media --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `chipLabel` [10,–,–] → [9,–,–]; `title` [11,13,31] → [10,12,30].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `heading` L3 and L4 (20, 19), `tracks.title` L2-4 (17 against 11 / 12 / 10), `tracks.sub` L2-4 (33 against 14 / 20 / 12). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these.

## Headliner · layout 1 (plans/headliner/layout-1.md, section 3, 2026-11-23)

`HeadlinerMedia` (`EncoreSection.jsx`, ahead of `Media`) is a tree of its own, dispatched from `Media` **after** its hooks and seam (`if (s.v0 && s.headliner)`, behind Paperback's line), handed `{ at, count, playing, now, sleeve,
sleeveSlot, audio, goTo, toggle, onPick }` as Lattice's and Paperback's are, so the published player is the same seam in a new picture (every `<audio>` rule above holds). Retro's `v0` media is overlapping cards, Lime's / Grunge's a row stack beside a card whose background is the sleeve and Lattice's a card with a bar meter; none draws this frame's flat black card, so nothing could be dressed.

- **Frame** `1:4650` · `1:15421` · `1:16471` (1057 / 1219 / 1251 tall). `HEADLINER_MEDIA` holds the frame's px per width, **verbatim at all three** (the stage's width does the scaling: `u()` is cqw of a `containerType: inline-size` stage as wide as the page); `vm.pad = '0px <surplus>'` (`EncoreBuilder.jsx`, the Headliner line now names `bio` and `media`). Heights 1057 / 1218.5 / 1251 against the frames'; the card, cover, title row, progress rail, rows and pill agree to a tenth at the three widths.
- **Desktop centres its content in a 1057 box**: the frame's 694.39 of content sits 181.3 down and 181.3 above the foot, where 768 and 390 pad 77 / 58. So the desktop child holds `minHeight: u(1057)` with `justify-content: center` over a 96 padding: the frame's number at the seed, and a taller list (up to 8 tracks) grows the section instead of crowding a fixed 181.3.
- **Head.** Anton 155.52 / 72 / 62, lh .98, -0.005em, `s.activeFg` (`#020202` black on the maroon: the frame's own 1.9:1). `vm.titleWordEms` = `antonEms(w, -0.005)` (the bio's rule, now for the media too), the font `min(frame size, content width / ems)`, so a long word fits the content and never breaks. One line at 1440 for the seed, two at 390. The head box is the frame's 152.39 / 70.55 / 201.09 as a `min-height`; at 390 the label pair stands 24 under the head, in the frame's seat.
- **The label pair** (JP-205, 2026-12-01; `plans/headliner/qa-fixes.md`, session 4). Two amber Anton 16 lines on a 16.8 line, 8 apart: `eyebrow` (`Top tracks`) over the count, `n / n` and `countLabel` (`Featured`; the frame types lower case, the capitals are CSS). At 1440 and 768 the pair stands out of flow at the head's foot-right, right-aligned, at least 94.563 wide and at most 104, so a long line wraps upward; at 1440 it overhangs the gutter by the frame's 11.31. While either line is drawn the head's measure is narrowed to clear it (1242.8 and 597.2, from the frame's width); with both emptied the head takes the width back. At 768 the head's box also reaches 24 into the top inset, equal margin and padding, so a wrapped pair stays inside it and nothing moves. At 390 the pair stands in flow, left-aligned, 24 under the head. An emptied eyebrow leaves the count on the pair's foot (at 390 it moves up); with no tracks the count is not drawn. The numbers are `data-markup` and follow the stored list, so a click on them opens nothing and the label is the editor's part slot (`INLINE_PART`). Caps: `eyebrow` 23, `countLabel` 18 (the probe passes 22, where all wide letters left the section at 768). A track titled `Featured` or `5 / 5` takes no click from the counter, and gives none to it (1440 and 768). A three-line head at 390 pushes the pair and the card down.
- **Fields it reads:** `heading`, `eyebrow`, `countLabel`, `tracks` (title, sub, image, audio), `soundcloud`. `cta` reads `'*': []` for Headliner (the frame has no Book Now here) and `chipLabel` is layout 2's.
- **Rows** are 85 / 85 / 73 with the 1 px rule (`rgba(238,227,209,.22)`, `HL_HAIR`) inside each and a foot rule on the list: the place number (Anton 16, **the index, not `t.n`**: the frame prints `1`), a 56 / 44 square cover, the title (Inter Tight 500, 22 / 22 / 18, -0.015em) over the subtitle (400, 14, opacity .8) at a 4 gap, both **one line, ellipsised** (rows keep their height), the running time (Anton 15, right-aligned) and a 44 square button. The time is drawn only while it differs from the subtitle (`t.dur !== t.rel`: the seed has both, a stored list's `sub` is the whole line and prints once, as Paperback's). The marked row is `at`, the **player's track, not the frame's row 02** (Lattice's rule): number orange, title and sub `#f4f4f4`, time cream, an orange button with the black triangle (pause bars while `playing`); the others are `rgba(238,227,209,.72)` with a cream-outlined button. **The sample list rests on track 02** (JP-206, below), so the canvas lights row 2; the player names that row's title, not the frame's *Night Rain*.
- **Player.** A 426-tall black square card (426.016 / 426 / 342 wide; 24 padding, a gap of 18) on a flex column: the photograph is the **flex remainder** (267.25 / 276.05 / 281.94 square-cornered, `slot = sleeveSlot`), then the title row, then the rail. The title (Anton 44 / 35 / 29, lh .98, cream, wraps with `overflowWrap: anywhere`) and the artist (`now.by`, Anton 14, amber `s.text1`, one ellipsised line: the frame's 18 box with its 14.7 text 9 / 7 / 7 down, written as margins so the block is the frame's 61.11 / 52.3 / 46.39) stand left; the **transport (three 44 squares, a 6 gap) stands on the row's foot** (`align-items: flex-end`: the frame's offsets 17.11 / 8.3 / 2.39 are the row less 44), so a title that wraps costs the photograph and the card stays 426. The rail is a 3 px track (`rgba(238,227,209,.22)`) with an orange fill between two 30.125 clocks (`now.at` / `now.of`): **live the fill is `now.pct`, on the canvas 56** (the frame's 164.5 of 293.75) while a track exists, 0 under an empty list on both surfaces beside `00:00 / 00:00`. Prev, Play and Next are `goTo(at - 1)`, `toggle`, `goTo(at + 1)` and inert on the canvas.
- **`HEADLINER_COVER` is seeded as track two's art** (`HEADLINER_TRACK_ART[1]`, `photos.js`; track one's until JP-206). The player has no cover field: it shows the cued track's art, and the 176 px row crops would draw a soft 378 px sleeve, so the cued row carries the 379 x 268 cover. Row 02's 56 px thumbnail is therefore the cover's centre crop, where the frame gives the row a stage shot and shows the interview photo in the sleeve alone, and rows 02 and 03 look nearly alike (the plan's session 1, call 5, **for the user**). Row 1 is shot 1, rows 3-5 shots 3-5; `headliner-shot-2.jpg` is deleted. Layouts 2-4's placeholders cue track one, so their sleeve is shot 1's 176 px crop.
- **The cued track** (JP-206): `vm.mediaCue` is 1 while any sample title still stands in its own row (`sampleList`, Backline's rule, `plans/backline/qa-fixes.md`, session 2). A list with every title replaced, or an artist's own, rests on track 1. The published clock reads `00:00` until a track plays; the canvas draws `NOW_PLAYING`'s `02:28` / `04:22`.
- **The player's title is fitted to its widest word** (`tracks[].wordEms`, in a container round the title): the cued `Manchester at 3am` broke inside a word at 390. It takes two lines where the frame's `Night Rain` takes one, so the card's photograph is shorter (224.1 against 267.3 at 1440). A clamped one-word title can still break before its `…`.
- **Soundcloud** is `HeadlinerPill` (the hero's square orange button, 147 x 46) with `ext={s.soundcloud}`: a picture on the canvas and while the address is empty, an outbound link in the published tab.
- **Caps** (`limits.mjs media --themes=7 --designs=0`, then `--check` 0 failing and `--seeds` 0 over): `heading` **19** (the seed; it held 20 while the head had the page's width, and JP-205's pair takes the head's right end), `tracks.title` **17** (26 since layout 2's longer seed, 2026-12-19, below) and `sub` **33** hold at their seeds (the probe reads 11 / 14 / 10 and 120 / 92 / 32, under the seed's 17 and 33 at 390; a longer one ellipsises in its row), `IDENTITY_CHARS.media.title.Headliner[0]` = **50** (the artist line, 65 / 65 / 50). Layouts 2-4 are Grunge's rows (`Headliner: [19, 20, 20, 25]`, `[17, 17, 21, 17]`, `[50, 11, 21, 31]`), until their passes. `reach.mjs 7`: the media's `in` rows do not move (`chipLabel` layout 2 alone).
- **Ledger.** `INLINE_OFF` `Headliner.0.media.tracks.sub` (derived value: the seeded page prints the release under the title and the time at the right, never the whole line). `PHOTO_OFF` none.
- **Proofs.** `inline-probe --theme Headliner --layout 1 --cat media --width 1440,768 --check`: PASS (6 slots hit, the heading and five titles; 5 off). `photo-probe` `--check`, `--blank`, `--drop`: PASS (5 slots). `focus-probe --prime --check`: 17 controls, 0 failing. Live (`&live=1`, a trusted click on row 3): the `<audio>` loads SoundHelix 3, the player names Slow Burn, the clock runs (00:02 after 2.5 s), Pause pauses and resumes, Previous steps to Manchester at 3am and Next twice to Echo & The Floor. An emptied list draws *No tracks yet.* and an initials sleeve with the transport inert and no console error; a 52-character title and a 55-character subtitle ellipsise in their rows and the title wraps in the card, the section and card heights unchanged.

## Backline · layout 1 (plans/backline/layout-1.md, section 3, 2026-11-24)

`BacklineMedia` (`EncoreSection.jsx`, ahead of `Media`) is a tree of its own, dispatched from `Media` **after** its hooks and seam (`if (s.v0 && s.backline)`, behind Headliner's line), handed `{ at, count, playing, now, sleeve, sleeveSlot, audio, goTo, toggle, onPick }`. Nothing in Retro's, Lime's, Grunge's or Lattice's media draws turned taped polaroid rows under a notched ticket, so it is not a re-dress.

- **Frame** `1:5736` · `1:17534` · `1:18870` (1057 / 1376.72 / 1205.72 tall). `BACKLINE_MEDIA` holds the frame's px per width, **verbatim at all three**; `u()` is cqw of a `containerType: inline-size` stage; `vm.pad = '0px <surplus>'` (the Backline line in `EncoreBuilder.jsx` now names `bio` and `media`). Read back off the preview against the frames: section 1056.99 / 1376.67 / 1205.70; rows on an 89 / 89 / 73 pitch (the frame's top 360.79 at 1440); the pill, the card (421 x 446 at 1440 and 768, 342 wide at 390) and the card's inner boxes (photo, title block, three 37 squares, progress rail, barcode) within 0.1 px.
- **Band and tear.** Dark olive (`s.bg`), `BacklineGrain tone="olive"`, and **`BacklineTear tear="media"` in the bio's paper** (`s.onScheme[1].bg`, `ground="paper"`) hanging off the root at `top: u(-1)`, 88 tall, `u(1440)` wide and clipped at the narrow widths (the contour is cropped from the left at 1:1). Tear, grain and band hang off the root, so a published window wider than the frame carries them to its edges (checked at 1580).
- **Head.** `heading` in TT2020 (`s.display`) 115.2 / 71 / 46, lower-cased by CSS, `lineHeight .9`, -0.045em, **the last two words in `s.activeBg` (mustard)**; it is fitted by `vm.titleWordEms` (`ttEms` of the widest word) so a long word shrinks rather than outruns the measure, and wraps (*five worth your / ear.* at 768, *five worth / your ear.* at 390). The frame's 1440 master paints the tail in the band's own olive; the two narrow masters paint it mustard, and mustard is used at all three (*For the user*).
- **Rows.** A dashed rule (`rgba(237, 239, 218, .24)`) a row, the two-digit number (Archivo, `s.label`), a **polaroid cover** (60 / 60 / 44, white card, tilt cycling `[-3, 2, -2, 3, -1]`, a `<Photo slot="tracks:<row>">` so `data-photo` and the crop editor see it), the title in TT2020 and its sub, the running time (only when it differs from the release) and a 44 outlined square with a play triangle (pause while playing). **The cued track is the lit row**: mustard number, a mustard filled square, and the frame's **hand-drawn strike over the title** (`BacklineStrike`, `backlineArt.jsx`: the frame's two-stroke path, scaled to the title's width, `(min(len, 40) * .502 + .342) * size`, and the title drops 7 / 1.86 / .24 as the frame's does). The frame's lit row is its row 2 (*Night Rain*); here it is the cued track, the one the player shows: row 2 too while the sample list stands (JP-180, below; row 1 until 2026-11-27). The sub is clamped to **two lines at 390 alone**.
- **Soundcloud** is `BacklinePill` (transparent, the cream 1 px border, `ext={s.soundcloud}`): a picture on the canvas and while the address is empty, an outbound link in the published tab.
- **The ticket card** (421 x 446; 342 wide at 390) is a **turned wrapper** (`rotate(1.5deg)`, the drop shadows on the wrapper so they follow the notches) round a masked paper div: `#E0DFC2` (`BL_TICKET`, sampled; the frame's paper raster is mottled, which the card does not carry) with `BacklineGrain tone="paper"` at **half** opacity (the band's tile at full strength read blotchy on the small card), and **four 12 px quarter-circle bites** cut by a `mask-image` of four radial gradients (`blNotchMask`, `mask-composite: intersect`, plus the `-webkit-` spelling). Inside: the cover polaroid (`<Photo>` over the cued track's art, white card inset 8, CSS -2deg, **in the flex remainder** so a card keeps its height), a **`BacklineTape`** strip (`s.onScheme[1].box3`, +3deg, in the card's own coordinates), the title block and three 37 transport squares (absolute at left 252.98 / top 6.43 beside the title at 1440, stacked under it at 768 and 390), the progress row (30-wide `00:00` labels and a 4 tall olive fill at `now.pct` live, 56 % while the list has tracks and nothing is cued, 0 without) and **`BacklineBarcode`** (`backlineArt.jsx`: the frame's 27 horizontal bars, 26 x 96, a dot in the middle) at the stub, `left = stub[0] + stub[1]`, `top = stub[2]`.
- **The cover is seeded as track two's art** (JP-180, 2026-11-27; it was track one's until then). The player has no cover field, it shows the cued track's art (Headliner's precedent), and layout 1 cues track two. `BACKLINE_COVER` is `BACKLINE_TRACK_ART[1]`; `backline-track-1.jpg`, the frame's row-1 thumbnail, is restored, and `backline-track-2.jpg` is removed (the cover replaces it). Layouts 2-4, the placeholders, cue track one, so their sleeve is its 110 px crop and soft. That is accepted until those layouts have frames.
- **The resting track is `vm.mediaCue`** (JP-180, user calls, 2026-11-27): 1 on Backline's layout 1 while the list is the sample one, else 0 (so every other template and Backline's layouts 2-4 rest on track one). **The sample list is `tracks` absent, or stored with at least one sample title still in its own row** (`sampleList` in `sectionVm`); a list with every title replaced rests on track one. The plan's first rule, `tracks` absent alone, was built and failed: the first rename or photo stores the whole list, so typing in the card's title swapped the card to track one under the caret (`inline-probe`: 1 WRONG, 1 NOT-RESTORED, 1 MISSING), and a photo put through the sleeve vanished from it after Apply, showing only on row two's thumbnail. `photo-probe` passed through that, since it reads which keys Apply wrote and not what the sleeve then draws. **Known consequence:** an artist who replaces only some songs still rests on track two, their own song or not; and replacing the last remaining sample title moves the card to track one. `Media`'s `cur` is `null` while the visitor has chosen nothing and resolves to the cue on each render, never stored. **Test `cur !== null`, not `cur >= 0`** (`null >= 0` is true). The canvas pins the cue, so Backline's lights row 02 as its frame does, and Play from rest loads track two.
- **The ticket's four words are fields** (JP-179, 2026-11-28, call 1 reopened): `nowLabel` *Now playing*, `sideLabel` *Side A*, `trackLabel` *Track*, `ticketNo` *No. 000227* (`PLAYER_BACKLINE`, `vm.player`, `in: { Backline: [0] }`, uncased: the capitals are CSS), each not drawn when emptied. The **heading row** is 14 tall and as wide as the photograph, drawn or not, so an emptied heading moves nothing: `nowLabel` left in the olive at 13, the side label right at 12. **After the side label stands the cued track's place** (`· 02`, two digits, computed from `at`, so it follows a row, Prev and Next with the lit row): it is a span of its own, so a canvas click on the label edits the label alone; with no tracks the label stands without it, and an emptied label takes the number with it. `trackLabel` and `ticketNo` are centred in the stub, the card's right 100, over and under the barcode (tops 16 and 417). All four are one line, cut with an ellipsis. **The heading row stands above the photograph's tape** (`zIndex: 1`), **a departure from the frame's layer order** (1:18991 paints the tape over the row): the tape's raised end reaches the foot of the row's 14 px box, under the capitals, so at the seed neither order differs to the eye, and a heading of 12 characters runs into the tape's box. Lifted, no tail of a typed letter can go under it. The tape carries `data-underprint`, which only `limits.mjs` reads.
- **The section eyebrow** `02 ┈┈ TOP TRACKS` (JP-196, 2026-11-30; `notes/templates.md`, *Backline*, *The section eyebrows*): field `eyebrow` (`in: { Backline: [0] }`), seeded *Top tracks*, uncased. It takes the 30.94 that was the head's top padding (14.94 and 16 under it, a minimum kept when emptied), and it is as wide as the head's measure, so the counter's seat at the foot-right stays free. No root height moved. **Cap 26**, one line at 390.
- **The counter** `5 / 5 FEATURED` (JP-198, 2026-12-01; round 2 had left it out under call 1 A, reopened 2026-11-30; frames `1:5748` · `1:17546` · `1:18882`):
  - **One field, `countLabel`** (*Featured*, `MEDIA_COUNT_BACKLINE`, `vm.countLabel`, `in: { Backline: [0] }`, uncased). The numbers are `n / n`, `n` being **the tracks drawn** (`s.tracks`; the list holds 8, so it can read `8 / 8`). Emptied, or with no tracks, nothing is drawn.
  - **Drawn** in Archivo Backline 700 13, line 14.95, .06em, `s.text3`, out of flow at the head's foot-right, at least `labelW` wide (88.06 / 76.06 / 61.56: the seat the head's measure already leaves). At 768 and 390 the numbers are a line of their own, as in the frames; at 1440 it is one line. It may grow 16 into the 24 beside the head, and a longer text wraps **upward**, into the column the eyebrow and the heading stop short of. No root height moves. The ink matches the frames' to the pixel at 1440 and 390, within 1 px at 768.
  - **Cap 18** (`--extra-lines=countLabel`; on the frames' own line count it reads 10). At 18 in all Ws it is four lines at 390, still clear of everything.
  - **Canvas.** `INLINE_PART` `Backline.0.media.countLabel`. The numbers are `data-markup` and the word is a bare text node beside them, so a click on the word opens `countLabel` and a click on a number opens nothing. **Positive control:** with the mark taken off, a click on the number opens a track titled *5 / 5*. Do not wrap the word in an element of its own: it would be a second exact match for any field that prints it.
  - **Two changes in `EncoreBuilder.jsx`, both reading "a node with a markup child".** `inlineFieldAt`: a node whose **own** text is the part slot's copy, beside markup, is that slot's. Without it, a longer line holding the word (a heading, *Our featured picks.*) made the counter dead. `findFieldNode`: *Counter label* takes that node first, and every other field takes it only when nothing else matches; without it, *Player heading* typed *Featured* boxed the counter, and with the section label typed *Featured*, *Counter label* boxed the section label. Tested at 1440 and 768 with one track, the section label and the player heading each printing *Featured*, tracks printing *5* and *5 / 5*, and two rows printing the same title. Two fields holding identical text (the section label and the player heading, say) stay dead to a click, as with any other word; the counter's word still opens.
- **The progress line** (JP-179): the 2 px track has a faint rail along its whole length (`BL_PLAY_RAIL`, the bio's dashed-rule ink) under the olive fill, so a line shows when the published player rests at 0. **No progress is faked**: the fill is `now.pct` live, 56 % on the canvas as the frames draw it.
- **Caps** (`limits.mjs media --themes=8 --designs=0`, then `--check` 0 failing and `--seeds` 0 over): `heading` holds its **20** (the probe reads 19 at 390 under the seed's own 20: the wrap to a third line there is the frame's, and the section absorbs it), `tracks.title` its **17** (floor), `tracks.sub` its **33** (the sub clamps), and `IDENTITY_CHARS.media.title.Backline` **`[26, 11, 13, 31]`** (the player's artist line, one ellipsised line in a 236 / 269 / 190 box: 33 / 37 / 26 read, so 26; layouts 2–4 are Pop's numbers). The ticket's words (2026-11-28, 390 binding): `nowLabel` **12** and `sideLabel` **10** (they measured 17 and 11, each beside the other's seed; they share one row, so both are held lower and *Now spinning* beside *Side Bravo · 02* fits whole at 390), `trackLabel` **12**, `ticketNo` **15**.
- **`in` rows.** `reach.mjs 8` over the media (240 renders; 2026-11-24, 300 ms settle, retry on `Timed out` and `detached`): the only moved key is `chipLabel` at layout 2, as before. Nothing re-written.
- **Ledger.** `INLINE_OFF` `Backline.0.media.tracks.sub` (derived value, Headliner's reason). `PHOTO_OFF` none.
- **Proofs.** `inline-probe --theme Backline --layout 1 --cat media --width 1440,768 --check`: PASS (6 slots hit, the heading and five titles; 5 off). `photo-probe` `--check`, `--blank`, `--drop`: PASS (5 slots, 7 clicks). `focus-probe --prime --check`: PASS (17 controls, 0 failing). Live: a row click, Prev and Next move the cued track and the strike; an empty list draws *no tracks yet*, a bare card and no console error.

## Midcentury · layout 1 (plans/midcentury/layout-1.md, section 3, 2026-12-13)

`MidcenturyMedia` (`EncoreSection.jsx`, ahead of `Media`) is a tree of its own, dispatched from `Media` **after** its hooks and seam (`if (s.v0 && s.midcentury)`, behind Backline's line), handed `{ at, playing, now, sleeve, sleeveSlot, audio, goTo, toggle, onPick }`. The `<audio>` is `Media`'s and is mounted once, inside the card. No shared branch draws a navy head strip over a hairlined list.

- **Frame** `208:35847` · `208:39726` · `208:41840` (1055.98 / 1552.2 / 1617.4 tall). `MIDCENTURY_MEDIA` holds the frame's px per width, `u()` is cqw of the root (the hero's and the bio's stage: `content-box`, padded by `s.surplus`, `vm.pad` `0px` on the bio's line in `EncoreBuilder.jsx`). Read back off the preview: **1057.67 (frame px; the canvas's 866.7) / 1552.14 / 1616.59**. Desktop runs 1.7 over: the 1440 heading's line is 85.5 where Figma rounds 85 (+0.45), and the list's six hairlines are unscaled 1 px on the 0.82 canvas (+1.3; also in the published tab, whose 1.22 zoom scales the 1 px with it). 390 runs 0.8 under (the pair's two lines set 44.5 against the frame's 45).
- **The head strip** is navy (`s.onScheme[8].bg`) from the section's top, padded 56 / 55.516 / 56 / 56 over the gutter (48.96 / 26.11 / 24), and **bleeds through the published surplus** (`margin: 0 -surplus`, its padding the surplus plus the gutter), so at 1920 it reaches both edges (checked). The **heading** is white (`s.onScheme[5].tx`, the frame's `scheme/5/text2`) League Spartan 95 / 59 / 38, line 0.9, +0.005em, upper-cased by CSS, **seeded without the full stop** (`HEADINGS_MIDCENTURY`, read by `sectionVm` and `fieldSeed`). Its measure: at 1440 the room beside the pair (the frame's 999.625 box is the seed's own 999.31 width, so a fixed measure would wrap it on rounding); at 768 and 390 the frame text boxes' fixed **448.28** and **245.59**, which break the seed after WORTH. It is fitted to its widest word (`vm.titleWordEms`, the bio's rule, now `cat === 'bio' || 'media'`), drops 6.61 / 4.61 inside its box at 768 / 390 as the frames' text does, and its box (85 / 106.19 / 68.38) holds its seat when emptied.
- **The pair**: `■ Top tracks` (`eyebrow`, through `EYEBROWS.Midcentury`; a 10 clay square 10 before Space Mono 15 / 1, clay) 12 over `5 / 5 featured` (Space Mono 14 / 1.25, white). Right-aligned beside the head at 1440 and 768 (the 768 frame centres it vertically and overflows its gutter by 7.6; ours keeps it inside), 24 under it and flush left at 390. **The numbers are `data-markup`**, the word a bare text node beside them (`INLINE_PART` `Midcentury.0.media.countLabel`, Backline's recipe). **The word is seeded lower-case `featured`** (`vm.mediaCountWord`, Paperback's seed; `fieldSeed`'s Paperback arm names Midcentury too). Each line is not drawn when emptied; the count needs a track.
- **The list** is a grid on a hairline ground (`gap` / `padding` 1 px; `MC_HAIR` at 1440, clay `s.onScheme[4].bg` at 768 and 390, each master's), rows `minmax(125.094 / 92 / 120, auto)`. A row is a grid `44 | 64 | 1fr | auto | 48` (`22 | 44 | …` at 390), gaps 18 / 18 / 10, padded 14 over the 20 / 20 / 12 inset: the number (Space Mono 15, rust), a square cover (`<Photo slot="tracks:<row>">`, its empty ground the cream card `s.box1` through `Photo`'s `style`, so it reads on the navy row), the title (League Spartan 28 / 25 / 18, line 0.95, 3 down) 8 over the release (Space Mono 13 / 1.25), the time (Space Mono 14, drawn only when it differs from the release) and a 48 square play (2 px navy outline, a 12 × 14 navy triangle; two bars while playing). **Titles and releases wrap at every width** (the 390 frame wraps both), so a long one grows its row. **The cued row is lit**: navy ground, white title, release and time, a clay number, and a clay-filled play with a 2 px `grid/line` border (`#D9C4A8` at 1440, clay narrow) and a `#15263A` triangle (`s.onScheme[4].tx`). The empty list prints `s.mediaEmpty` in one row of the frame's height.
- **The cued track is row 02** while the list is the sample one (`vm.mediaCue` names Midcentury; the frames light row 02). The sample list is Midcentury's `tracksSeed`, the shared five (the frame's row 4 is `Echo & the Floor`, but the CSS upper-cases it, so `TRACKS_PAPERBACK` is not needed).
- **Soundcloud** is `MidcenturyPill` with a new `ext` arm (`extLink`: a picture on the canvas and while the address is empty, an outbound link live); the header and bio pass none, so their pills are unchanged.
- **The player card** is navy, padded 32 / 32, 27 / 24, 22 / 16, a centred column with 22 gaps. **It keeps the frame's height at every width and the photograph is the flex remainder** (user call, 2026-12-13, *Photo shrinks*): 631 / 543.84 at 768 / 390, and at 1440 the list's own height, `calc(u(625.47) + 6px)`, so the two feet meet on the canvas and in the published tab (961.8 and 961.8). The frame's 632.375 is Figma's 66 px rounding of the title block (a browser sets 65.1). The photograph is **a square**: `min(<frame side>, 100cqh)` of a `container-type: size` box, centred, so it is the frame's 364.125 / 381.75 / 310 while the title takes one line and shrinks when it takes more (325.93 at 1440 with `MANCHESTER AT / 3AM`). **The clay disc** (`McCircle`, 72, at −28 / −28 of the photograph, in the photograph's own cqw) is the photograph's sibling, so the card does not clip it; it leaves the card at 768 and 390, as the frames' does. The title is the cued track's (`now.track`; the frame's *Night Rain* is in no list), League Spartan 44 / 35 / 29, line 0.9, white, centred, **fitted to its widest word against the card's content width** (`tracks[].wordEms`, Headliner's per-track rule in `spartanEms`), so a one-word title shrinks rather than breaks. The artist line is Space Mono 14, white, **one ellipsised line** (the precedent). The transport: 44 squares outlined 2 px (`s.box1` `#FBF6EC` at 1440, white narrow) with white 16 × 12 arrows, a 56 clay play bordered as the lit row's; live only. The progress row: the clocks (Space Mono 13) either side of a 4 px white rail with a clay fill, `now.pct` live, 56 % on the canvas while the list has tracks (`02:28` / `04:22`), 0 without.
- **Caps** (`limits.mjs media --themes=9 --designs=0`, `--check --extra-lines=tracks.title,tracks.sub` 0 failing, `--seeds` 0 over): `heading` **19** (the seed; 20 sets a second line at 1440, a third at 390), `eyebrow` **25** and `countLabel` **23** (768-bound, one line), `tracks.title` **29** and `tracks.sub` **40** with `--extra-lines` (the 390 frame wraps both to two lines; 29 / 40 keep 1440 and 768 at one: alone they read 39 / 32 and 81 / 58), `IDENTITY_CHARS.media.title.Midcentury` **`[38, 11, 21, 31]`** (the artist line holds 44 / 82 / 38). Layouts 2–4 are written as what they resolved to before (`specAt` reads `'*'` ahead of the Headliner fallback: title `[29, 17, 17, 17]`, heading `[19, 20, 20, 20]`, sub `[40, 33, 33, 33]`). A 29-character cued title is two lines in the card at every width; the photograph gives way.
- **Ledger.** `INLINE_OFF` `Midcentury.0.media.tracks.sub` (derived value, Headliner's and Backline's reason). `PHOTO_OFF` none.
- **Proofs.** `inline-probe --theme Midcentury --layout 1 --cat media --width 1440,768 --check`: PASS (8 slots hit, the heading, eyebrow, counter word and five titles; 5 off; 0 dead click). `focus-probe … --prime --check`: 19 controls a width, 0 failing. `photo-probe` `--check`, `--blank`, `--drop`: PASS (5 slots a width). `photo-aspect`: PASS (1.00). Stress at three widths (`&n=8`, `&n=0`, a 17-letter one-word title): the card's height holds every time.

## Paperback · layout 2 (plans/paperback/layout-2.md, section 3, 2026-12-14)

`PaperbackMedia2` (`EncoreSection.jsx`, after layout 1's `PaperbackMedia`) is a tree of its own, dispatched from `Media` **after** its hooks and seam (`if (s.v1 && s.paperback)`, behind the layout-1 own trees), handed `{ at, count, playing, now, track, audio, onPick }`. The `<audio>` is `Media`'s, mounted once at the root, its source assigned imperatively by the seam's `goTo` (above).

- **Frame** `208:63670` · `208:8451` · `208:12488` / `12497` / `12537` (842.25 / 1765.95 / 1367.4 tall). `PAPER2_MEDIA` holds the frame's px per width, `u()` is cqw of the root (the stage: `PAPER2_STAGES` names `media`, so `vm.pad` is `0px <surplus>`). Read back off the preview: **842.2 / 1765.9 / 1367.3**, every part within 0.3 frame px (the heading 168 at 1440, 133 at 768, 96 at 390; the list's heading 205.5 / 1009.7 / 750.9). The 1440 frame stands its list 1.32 lower than the fan's foot, kept (`marginBottom: u(-1.32)` on the right column).
- **The band** is Scheme 6, lilac `#9982DE` (`SCHEMES_OF.Paperback[1].media`), under `PaperbackSquiggle` in the band's pink at 10 % (`PAPER2_SQUIGGLE.media`, 1440 and 768; none at 390) in its own container as wide as the section (it bleeds the published surplus, so past 1440 it scales with the window, the hero's rule). **The wedge** at its head is the section above's ground (`vm.seamAbove`, `PaperbackWedge` deep right, `PAPER2_WEDGE_H` 56 / 31 / 19, 1 px over the seam), spanning the surplus too; none where the neighbour's ground is the band's.
- **The head**: a script `✦ top tracks` (`eyebrow`, Caveat 26 / 26 / 20, turned −2°, ink at 85 %; seeded `MEDIA2_PAPERBACK.eyebrow`) 18 / 18 / 12 over **`Five worth your ear`** (`heading`, seeded without a full stop, Bricolage 72 / 52 / 36, line .95, −0.035em, fitted to its widest word through `vm.titleWordEms` × 1.13, section 2's factor). `✦` is `PaperbackSparkle` solid ink, 0.73em; `●` is a 0.74em disc, section 1's (no face the page loads holds either).
- **The fan** is a carousel (call 3 (1)): three fixed seats, the middle the player's track (`at`) and its neighbours either side, wrapping; two tracks fill the middle and the right, one the middle alone. **On the canvas `at` is the resting track three** of the sample list (`vm.mediaCue` 2 through `mediaCueOf`, data.js, seeded content only), so canvas and published page agree at rest; the bar names `at` and the list lights `at`'s row (the frame lights row 01 while its bar names track 03: the call follows the bar). The middle card 203.19 / 309.57 / 235.2 square, keyline 2.75 / 4.18 / 3.25 ink (padding on an ink ground, the picture clipped at `r − keyline`), radius 24 / 36 / 20, a pink play disc on it (51.98 / 79.19 / 50.4, an inset ink keyline and an ink drop); the sides 181.4 / 276.4 / 210, turned ∓7°, centred ± 144.29 / 219.84 / 166 across and 18.87 / 28.74 / 17.8 down, painted under it. At 390 the side cards run off the page (the root clips `overflow-x` narrow, never at desktop, where the surplus bleeds). **The covers are tracks 2, 3 and 4** (`SEEDS.Paperback.layouts[1].rowArt.media`: the bio's, the hero's and the gallery viewer's pictures, the frame's left, middle and right); tracks 1 and 5 keep layout 1's. Live, a side card plays its track and turns to the front; the middle one plays or pauses.
- **The bar**: a white card on an inset ink keyline (2.5 / 3 / 3) and a pink hard offset (5.82 / 6.9 / 5.6), radius 20 / 24 / 20. The chip `● Featured` (`chipLabel`, pink), the track's title (`now.track`, Bricolage 17 / 21 / 17) and its byline (`track.byline`, the artist's name and the release) in one ellipsised line each; a progress track (1440 and 768: white with an ink keyline, a pink fill, a yellow knob) and the clock. **The canvas clock is the frame's `1:38 / 4:55` at 33.7 %** (`NOW_PLAYING_PAPERBACK2`, call 3 (2)); live it is the audio's, unpadded m:ss (`0:00 / 0:00` until a track loads). 390 draws no progress track: an empty 114.31 seat between the words and the clock.
- **The list's head** (call 3 (3), three fields at layout 2 alone): an ink sparkle and `● popular` (`listLabel`, Caveat 19 / 24 / 20, turned −2°), `Top tracks` (`listHeading`, Bricolage 35 / 44 / 37) under it, and at the head's right foot the counter `5 featured / 5 max` (Figtree Bold 8 / 10 / 10 at 80 %): **the numbers are the tracks drawn, `data-markup`**, each word a field beside them (`countLabel`, its layout-2 seed `featured`, and `totalLabel`, `max`; `INLINE_PART` `Paperback.1.media.countLabel` / `totalLabel`, Backline's recipe). An emptied word drops alone; the counter goes with both, or with the last track. **The vinyl** (`vinyl` and `vinylBurst` art, a 68.27 / 86.82 box turned 12°) hangs off the list's box at 1440 and 768, drawn still.
- **The rows**: a numeral (Bricolage 43 / 55 / 47, the unlit rows at 35 %), the title (Bricolage 22 / 28 / 24) over the release (Figtree Bold 8 / 10 / 10 at 75 %), the time, and a play disc (29.59 / 37.63 / 32.51; the lit row pink with an ink drop and a white `▶`, the rest yellow `#FAED8F` with an ink one), on a 1.44 / 1.84 / 1.91 ink rule (an inset shadow). Titles and releases wrap (the 390 frame wraps two titles). **A stored line that ends in a time is split** (call 3 (4), `splitTrackSub`): the release under the title, the time in its column, as the seeded rows print them; no new column. The time is drawn only when it differs from the release.
- **Short lists** keep every seat's height: no track draws no card and no counter, hides the chip in its seat (nothing is featured) and the bar names `s.mediaEmpty` at `0:00 / 0:00`; one track the middle card alone; two the middle and the right. The list keeps its frame height (768's 859.98 block, 390's 512.58 list), so 0, 1 or 2 tracks leave the section at 842.2 / 1765.9 / 1367.3.
- **Caps** (`limits.mjs media --themes=6 --designs=1 --extra-lines=tracks.title`, the two turned scripts `--upright`; `--check` 0 failing, `--seeds` 0 over): `heading` **20** (the `'*'` row; the seed is 19, one line at 1440), `eyebrow` **45** and `listLabel` **29** (one line at 390, the eyebrow beside its `✦`, measured upright: the frame turns the eyebrow's column-wide box about its centre, so a long line's right end rises past the head's box into the padding above, and the probe read Caveat's ascenders crossing the turned corner as *box*), `chipLabel` **24** (one ellipsised line, 768 and 390), `listHeading` **13**, `countLabel` **36** and `totalLabel` **19** (each one line beside the other's seed at 390: the counter shrinks and wraps right-aligned rather than squeeze the heading), `tracks.title` **20** (two lines at 390, as the frame wraps two titles; 81 / 67 at 1440 / 768), `tracks.sub` **38** (40 as prose; a stored line with its time keeps the release on one line at 390 to 38, a hand probe, since the samples cannot end in a time), `IDENTITY_CHARS.media.title.Paperback[1]` **18** (the bar's byline, one ellipsised line; 22 / 24 / 18).
- **Ledger.** `INLINE_OFF` `Paperback.1.media.tracks.sub` (derived value: the release and the time are two nodes, a stored line split). `INLINE_PART` `Paperback.1.media.countLabel` and `.totalLabel` (each word a bare text node beside its number's `data-markup` span). **`PHOTO_HEAD`** `Paperback.1.media.tracks` (new, `INLINE_HEAD`'s twin for pictures): the covers the fan does not draw are *live-only*, read off `drawnRows`, which names the fan's three seats round `mediaCueOf`. `drawnSeq`, which pairs repeated text, knows nothing of it: the list prints every title, and the bar's title is the one slot of that row drawn twice.
- **Proofs.** `inline-probe --theme Paperback --layout 2 --cat media --width 1440,768 --check`: PASS (12 slots a width: the eyebrow, the heading, the chip, the counter's two words, the list's label and heading, five titles; 5 off; 0 dead click). `photo-probe` `--check`, `--blank`, `--drop`: PASS (3 covers a width, 2 off). `focus-probe --prime --check`: 22 controls a width, 0 failing; **the focus box ranks `listHeading` by its type** (`findFieldNode`, as `title`), since the case-blind match reads the eyebrow's `top tracks` as `Top tracks` and the eyebrow stands first. `reach.mjs 6`: only the media's rows moved, each to its `in` row. The two-server digest against `bac9c2b`: 3 of 1470 renders differ on the canvas and 3 of 1470 live, theme 6's media at `arch=1` at the three widths alone.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 3, 2026-12-17)

`MidcenturyMedia2` (`EncoreSection.jsx`, before `Media`) is a tree of its own, dispatched from `Media` **after** its hooks and seam (`if (s.v1 && s.midcentury)`, beside Paperback's line), handed `{ at, count, playing, now, track, audio, onPick }`. The `<audio>` is `Media`'s, its source assigned imperatively by the seam. It is Paperback layout 2's composition and keys in Midcentury's dress; what differs is below.

- **Frame** `208:22955` · `208:3494` / `3500` / `3553` · `208:6521` / `6526` / `6578` (838.28 / 1763.41 / 1430.89). `MC2_MEDIA` holds the frame's px per width; the root is the stage (`content-box`, padded by `s.surplus`, `MC2_STAGES` names `media`). Read back: **838.2 / 1762.6 / 1430.8**, every box within 0.4 px. The 1440 list stands 1.12 lower than the fan block's foot, kept (`listDrop`). Line boxes are the nodes' whole pixels at 1440 and the stated percentages at 768 and 390 (the blocks' heights sum from them). Two head seats are the export's, not the node's numbers: **the 390 head carries a 7 gap and a 23 foot** where the node states 6 and 24 (the heading's ink stood 1 px high), and **the 1440 heading's lines are 0.95**, 68.4 apart as the export has them, in a node 136 tall, the gap and the foot giving 0.4 each (`h2Trim`). At 1440 the ink is within a row of the frame and no closer: the 0.82 canvas seats a line on a CSS pixel, 1.22 frame px.
- **The band** is Scheme 2, cream; no seam, no art behind the head. Inks through `s.onScheme`: navy `[8].bg`, rust `[5].bg`, the bar's cream `[3].tx`, the trio's and mark's clay `[4].bg`. **The narrow head's two texts are `[4].tx` `#15263A`** (a nested mode on the 768 and 390 head blocks); 1440's are navy.
- **The head**: `Top tracks` (`eyebrow`, plain Space Mono 13 / 13 / 11 at 85 %, no bullet, no trio) over `Five worth your ear` (`heading`, League Spartan 72 / 52 / 36, seeded without a full stop). The frame types a break after `WORTH` at 1440 and 390; here it is a measure, 560 of the 659 column and 290 of 342 (the column alone would break after `YOUR`), 768 the full 716, so no break is stored in the seed; fitted to its widest word (`vm.titleWordEms`, which now runs for the media at design 1).
- **The fan**: three **bare square photographs** (no keyline, radius or shadow), the middle 203.19 / 311.98 / 235.2, the outer two 181.42 / 278.56 / 210 on centres ±144.29 / ±221.55 / ±166, turned ∓7° and 18.9 / 29.4 / 17.3 lower than the middle, painted left, right, middle. The same carousel as Paperback's (`at` in the middle, neighbours wrapping; two tracks the middle and the right, one the middle). A rust play disc on the middle (51.98 / 79.81 / 50.4; **`#D2541E` at 1440, `[5].box1` `#E36E3C` narrow**, as the nodes have it). Behind: a 4 × 4 rust dot grid (`McDots`) and a rust half-disc hanging flat side up (`McDome dir="down"`). At 390 the outer cards run off the page and the root clips sideways (`overflowX: clip`, narrow only).
- **Resting state**: `mediaCueOf(c, 'Midcentury', 1)` is 2 (user call), so the seeded page's fan is tracks 2 · 3 · 4, the bar names *Slow Burn* and row 03 is lit; the frame lights row 01 under a bar naming track 03. Seeded content only. `SEEDS.Midcentury.layouts[1].rowArt.media` seats `midcentury-bio.jpg`, `midcentury2-desk.jpg` and `midcentury-viewer.jpg` on tracks 2, 3 and 4 (the frame's left, middle, right); tracks 1 and 5 keep layout 1's cover, so the fan round track 1 or 5 shows it twice (for the user).
- **The bar**: navy, square. `● Featured` (`chipLabel`, rust, Space Mono 8 / 10 / 10), the title (`now.track`, 17 / 21 / 17) and the byline (`track.byline`), one ellipsised line each; at 1440 and 768 a cream rail with a rust fill and knob in a `1fr 2.35fr 60.75` (`2.4fr 71.62`) grid; at 390 no rail (an empty 86.88 seat). The canvas clock is the frame's `1:38 / 4:55` (`NOW_PLAYING_PAPERBACK2`, shared: its 33.68 % is 0.4 px short of this frame's fill); live it is the audio's, `mss`.
- **The list's head**: `McTrio` and `● Popular` (`listLabel`, seeded with a capital: `MEDIA2_MIDCENTURY`, where the field's `d` is Paperback's `popular`), `Top tracks` (`listHeading`, 34 / 44 / 37), the counter `5 featured / 5 max` at the right foot (numbers `data-markup`, words `countLabel` / `totalLabel`), and `McMark` at the list's top-right corner (24.82 / 31.56 / 26.78 tall; it is the logo's stepped shapes, not the trio again). **The counter is a wrapping flex row**: it takes the room the heading leaves and breaks between its two pairs, each `nowrap`, before the heading wraps; a second line stands 0.35em under the first (Space Mono's content box is 1.48em, so two 1.2 lines' boxes cross and the probe reads *overlap* without it).
- **The rows**: numeral (43 / 55 / 47, rust on `at`'s row, the rest at 35 %), title (22 / 28 / 24) over release (Space Mono 8 / 10 / 10 at 75 %), time, a disc (29.59 / 37.63 / 32.51: rust with a white triangle on `at`'s row, a 0.75 / 1 / 1 navy inset ring elsewhere), on a 0.72 / 0.92 / 0.96 navy rule (an inset shadow in cqw). A stored line ending in a time is split (`splitTrackSub`, user call). `●` and `▶︎` are drawn; **a playing track's discs show two bars** (live only, our design).
- **Short lists** as Paperback's: no track draws no card and no counter, hides the chip in its seat, and the bar names `s.mediaEmpty`; the narrow list keeps its frame height (`listMin`).
- **Same copy in two fields.** The eyebrow and the list heading are both exactly `Top tracks`. `inlineFieldAt`'s largest-type rule now counts `listHeading` beside `heading` and `title` (it was `findFieldNode`'s rule already), or a click on either opened nothing.
- **Caps** (`limits.mjs media --themes=9 --designs=1 --extra-lines=tracks.title,countLabel,totalLabel`; `--check` 0 failing, `--seeds` 0 over): `eyebrow` 53, `heading` 22, `chipLabel` 21, `listLabel` 36, `listHeading` 13, `tracks.title` 18 (two lines; 11 on one at 390), `tracks.sub` 33, the name in the byline 15 (`IDENTITY_CHARS.media.title`). **`countLabel` 19 and `totalLabel` 17 are by arithmetic** (the 390 row's 127 px beside the seeded heading): the probe reads 53 / 51 because the heading, not the probed seat, gives way to a wide pair.
- **Ledger.** `INLINE_OFF` `Midcentury.1.media.tracks.sub`; `INLINE_PART` `Midcentury.1.media.countLabel` / `.totalLabel`; `PHOTO_HEAD` `Midcentury.1.media.tracks` (the fan's three seats off `drawnRows`, unchanged code).
- **Proofs.** Digest (worktree at `ce23e08`, canvas and live, 1,470 a side): only `media` `arch=1` theme 9 at three widths. `inline-probe`: PASS, 12 slots a width, 5 off. `focus-probe --prime`: 22 controls, 0 failing. `photo-probe` `--check` / `--blank` / `--drop`: 3 covers, 2 off. Published: plays, `cur` moves from the rows and the fan's side cards, a second click pauses; 1920 keeps the 1440 stage on cream.
- **The whole-page proofs** (session 13, 2026-12-18; the plan's *Settled in session 13*): the fan's two turned cards are the page's one
  tilted case. They hold no copy, so the inline editor turns nothing here. `photo-probe` opens both from every point of their visible
  area and writes each to its own row, and the hover box, measured apart at 1440 and 768, is the card's rectangle to 0.01 px on the
  card's own 7° matrix (the upright middle card's box has no transform).

## Headliner · layout 2 (plans/headliner/layout-2.md, section 3, 2026-12-19)

`HeadlinerMedia2` (`EncoreSection.jsx`, before `Media`) is a tree of its own, dispatched from `Media` **after** its hooks and seam (`if (s.v1 && s.headliner)`, beside Midcentury's line), handed `{ at, count, playing, now, track, audio, onPick }`. The `<audio>` is `Media`'s, its source assigned imperatively by the seam. It is Midcentury layout 2's structure and field keys in Headliner's dress; what differs is below.

- **Frame** `208:11563` · `208:18946` / `18952` / `18991` · `208:23922` / `23928` / `23967` (867.55 / 1747.02 / 1463.47). `HL2_MEDIA` holds the frame's px per width. Read back: **867.6 / 1746.7 / 1463.2**; the ink of 67 marks (type, arrows, dots, eye, rules, squares) is within 2 px of the exports, the 768 counter 3 to the right. The stage is `HL2_STAGES`' (`vm.pad` carries the surplus), so the tree pads nothing for it. Every height is a minimum. Rules and keylines are plain px.
- **The band** is the seat's, Scheme 7, ink, at every width (the 390 fan block has no fill in the file). Amber `s.text1`, orange `s.text3`, sand `s.onScheme[1].bg`, the black `HL2_INK`. **The player bar is Scheme 4**, as its node is, read through `s.onScheme[4]`.
- **The head**: `Top tracks` (`eyebrow`, amber Anton 13 / 13 / 11 at 85 %) over `Five worth your ear` (`heading`, 83 / 60 / 41, no full stop, fitted to its widest word by `vm.titleWordEms`). The 1440 frame types a break after `WORTH`; here it is a 500 measure in the 659 column (the line is 659.0 wide, so the column alone would hold or break it by a rounding).
- **The fan** is Midcentury's carousel of three squares: the middle 203.19 / 323.42 / 235.2, the outer two 181.42 / 288.77 / 210 on centres ±144.29 / ±229.67 / ±166, turned ∓7° and about 19 / 30 / 18 lower. An orange square play button on the middle one, `HeadlinerBlockArrow` behind the fan's head. Narrow, the outer cards meet or pass the page's edges and the root clips sideways.
- **Black on orange is the card's treatment, not the file's** (user call): the photograph is `grayscale(1) contrast(1.2)` under `mix-blend-mode: multiply` on an orange ground (`HL2_FAN_INK`; fitted against the three baked fills, correlation .99), `isolation: isolate` on the card. An upload takes it too; the crop window and the panel's thumbnail show the picture in its own colours. An empty card is the orange with ink initials; the middle one's stand over the play square, by padding inside the photo's box, so the crop frame stays the card's square.
- **Photographs** (user call: reuse the three files). `SEEDS.Headliner.layouts[1].rowArt.media`: `headliner-bio` · `headliner-hero` · `headliner-viewer` on tracks 2, 3 and 4, the frame's left, middle and right. `headliner2-mirror` and `headliner2-guitar` on 1 and 5, which only a visitor turns to the front: layout 1's covers there are 176 px with a white edge baked in, and the multiply prints that edge as an orange strip.
- **Where each is cropped** is `tracks[].fanPos`, worked out in `sectionVm`: `HL2_FAN_POS` `50% 13%` for the left photograph, else the file's own `FOCUS` row. The left one is **not** a `FOCUS` row because layout 3's bio draws the same file. So the crop editor opens centred on it, and a nudge starts from there.
- **Resting state** (user call): `mediaCueOf(c, 'Headliner', 1)` is 2, so the bar, the middle photograph and the lit row are all track 03, where the frame lights row 01 under a bar naming `SLOW BURN (EDIT)`. Sample content only; an artist's own list rests on track 1.
- **Titles** (user call): `TRACKS_HEADLINER2` through `tracksSeed` sets `Late Lights (Original Mix)` and `Slow Burn (Edit)`, this layout alone, at every width. A first edit stores the list and it goes to every layout, so **`tracks.title` floors at 26 at layouts 1, 3 and 4 too** (17 / 21 / 17 before); each row there ellipsises past its room.
- **The bar**: amber, a 2 px black border, `● Featured` (`chipLabel`), the title and the byline, one ellipsised line each; at 1440 and 768 the words take up to 46 % of it, then the rail, then the clock. **At 390 it is a column**: words, a full-width rail, the clock. The canvas clock is `1:38 / 4:55` (the shared literal, 33.68 % where the frame draws 34.07, and 20.5 at 390); live it is the audio's.
- **The list**: the small orange arrow and `● Popular` (`listLabel`) on a line of their own, so a long counter cannot narrow them; `Top tracks` (`listHeading`) and the counter (`countLabel`, `totalLabel`, numbers `data-markup`) under it; `HeadlinerEye` at the corner. Rows 95.27 / 122.07 / 98.5 with a sand rule: the numeral (orange on `at`'s row, sand at 35 % elsewhere), the title over the release, the time, a play square (filled orange on `at`'s row). Titles wrap. A playing track's squares show two bars (live only, our design).
- **Short lists** as Midcentury's: no track draws no card and no counter and hides the chip in its seat; the narrow list keeps its frame height (`listMin`).
- **Caps** (`limits.mjs media --themes=7 --designs=1 --upright`; `--check` 0 failing, `--seeds` 0 over): `eyebrow` 69, `heading` 19 (the seed; one line at 390), `chipLabel` 66, `listLabel` 41, `listHeading` 17, `tracks.title` 30 (two lines at 390 as the probe's prose breaks; long words can take a third, and the row holds it), the name in the byline **58** (`IDENTITY_CHARS.media.title`, the placeholder's 11 before). By hand: `tracks.sub` 37, one line at 390 beside a stored time; **`countLabel` and `totalLabel` 18**, layout 1's own cap for the word. The probe reads 72 / 70 because the heading gives way to a wide pair; beside the seeded heading the 390 row holds 32 / 31, and at 18 a long heading keeps a usable column.
- **Ledger.** `INLINE_OFF` `Headliner.1.media.tracks.sub`; `INLINE_PART` `Headliner.1.media.countLabel` / `.totalLabel`; `PHOTO_HEAD` `Headliner.1.media.tracks`.
- **Seeds**: `MEDIA2_HEADLINER`, a `COPY2.media` row. The media's layout-2 arms in `sectionVm` and `fieldSeed` are gone for Paperback and Midcentury too, and so is `EYEBROWS_2`.
- **Proofs.** `inline-probe`: PASS, 12 slots a width, 5 off, 0 dead clicks. `photo-probe` `--check` / `--blank` / `--drop`: PASS, 3 slots, 2 off. `focus-probe --prime`: 22 controls a width, 0 failing. `photo-aspect`: PASS at three widths. Live: the middle card plays and pauses, the side cards step, a row cues, at three widths; the canvas answers no click. Digest against `b6e0c6b`, ten themes, 1,470 a side, canvas and live: only `media` `arch=1` theme 7 at three widths. Published at eight widths from 360 to 1900: no sideways scroll.
