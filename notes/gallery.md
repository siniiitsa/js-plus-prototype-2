# The gallery — working notes

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **The gallery browses, in the published tab only, and its three social rows leave the page.**
  Thumbnails are clickable, the rail's arrows step and wrap, "Back to beginning" (`backLabel`)
  rewinds, and the tile counter and viewer follow. `pick` starts at **-1** for the same reason `cur` does: nothing
  chosen, so both sides open on `galActive()` and the published first paint is the canvas's
  picture by construction. All **seven slots** are navigable, not just the filled ones — an empty
  one shows in the viewer the placeholder it shows in the strip, so the count cannot shift under
  the visitor. Mobile draws four of the seven under Retro, Lime, Grunge and Pop (Editorial's 390 master draws all
  seven, smaller, so under Editorial the strip maps every slot and nothing slides), and that
  window **slides** once the visitor walks past the fourth (`from = clamp(active - 3, 0, 3)`), which leaves the first four anchored at 0 so
  the canvas's mobile picture is the Figma frame's, unchanged. The three social rows read
  `youtube` / `instagram` / `tiktok`, whose keys live on `GALLERY_SOURCES` — change the field list
  in `FIELDS.gallery`, change that array. The first row has no key: it *is* the strip. An
  **unfilled social row is not rendered at all when `s.live`** — an artist with no TikTok should
  not publish a tile promising one — which is where the gallery parts company with the Soundcloud
  button, still a picture when empty (that is the "Soundcloud rule" wherever this file says it —
  though under Lime the button it is named after no longer follows it: JP-034, in the media
  player's paragraph above). The **canvas keeps all four regardless**: it is the reference
  design, the three fields start empty, and a fresh page would otherwise open on a single tile with
  no clue the others are a field away. The filter carries the index, because `srcIcons` and the
  per-source colours are positional. And the mobile source row is **one line that runs off the
  right edge**, as every template's 390 frame draws it (JP-087, user call, 2026-10-01, reversing
  "wraps rather than clipping"). Four content-sized tiles come to 380–432px against the 370
  column (Grunge's to Retro's), and TikTok, the one off the edge, carries an address. So when
  `s.live` the row scrolls sideways (`overflowX: auto`, scrollbar hidden) and the visitor swipes
  to it. On the canvas it is `overflow: clip`, the frame's picture: `clip` is not a scroll
  container at all, where `hidden` still is one to script. It is the only scroll container in
  `EncoreSection`. The scroller (`srcScroll`, shared by both bodies) clips at its padding box, so
  it takes 10 above and below for Lime's 7 / 9 offset shadows and Retro's tilted open tile, and
  `s.padX` at the sides. Negative margins cancel that padding, so no tile moves and the run-off
  reaches the page's edge. With one or two addresses the published row fits and does not scroll.
  **Everything in this paragraph from "Mobile draws four" on is layout 1's**:
  layout 2 browses through the same `pick`, but it is a hero photograph beside a masonry of six
  and it draws **no source rows at all**, so the hide-the-empty-row rule and the four-tile mobile
  window are that layout's and not the section's. Its **tiles are fixed** (user call, 2026-09-15;
  they used to rotate through the seats, the media player's fan rule, and read as the thumbnails
  shuffling under the click): the rail is the six slots other than `galActive()`'s, counting on
  from the one after it and wrapping — the old rotation's order at rest, so the canvas is
  unchanged — six tiles at 1440 and 768, and ten at 390, where they loop — and a pick moves only
  the hero. **Six at 768 is a decision** (JP-098, user call, 2026-10-01): the master shows four,
  because its third tile in each column is a 1px leaked desktop height, and four would leave two
  slots unreachable there. **768 adds a head row over the tiles** that prints `railLabel`
  (*Gallery*, the frame's word, uncased; `in: [1]`, read at tablet alone). Emptied, the row goes
  and the band takes the column's 392. The heading is the caption pill's first line, over the
  artist's name, at every width: the row held it until JP-098. The frame's *View list* and ✕ are
  not drawn, because they are dead controls (kept, JP-098).
  The picked tile carries an inset accent ring, and clicking it again resets `pick` to -1, which
  is the only way back to the `galActive()` slot, since that one has no tile. No ring on the
  canvas or the published first paint, which therefore stay the Figma picture. Under Pop the
  ring is the hero's lime (`s.stroke2`), not `s.ac`. Pop's tiles are already edged 5px in pink,
  so a pink ring inside them read as no change. Pop's hero also anchors by slot: the
  `galActive()` slot is centred, as its frames' `FILL` of that photograph states, and a picked
  slot keeps the twins' top anchor, because centred, three of the seeds lose the singer's head
  at 1440;
  the three social addresses reach layout 1 only, which is `FIELDS.media.soundcloud`'s case three
  times over and is why their hints name a layout. **Layout 3 opens a fullscreen viewer on the
  same `pick`** (user call, 2026-09-15 — its frame draws a plain grid and nothing to open): -1 is
  closed and a slot index is open on it, so the canvas draws no overlay; only filled slots open
  and the arrows step through only those; the overlay is `position: fixed` inside the section,
  takes focus off a callback ref so Escape and ← / → reach its own `onKeyDown`, closes on any
  click that is not a control, and locks the popup's scroll while open — `overflow: hidden` on
  its `<html>` and `<body>` with the scrollbar gutter kept, set in that same ref and undone by
  the ref's React 19 cleanup (under Lime, Grunge, Editorial and Pop alike its scrim is the page's
  darkest ink at .94 and its controls a light key on it — Lime's and Grunge's pale `s.tx`, under
  Editorial `#141414` and the taupe seat's paper `s.ac`, since its `s.tx` is ink, and under Pop
  `#000000` and the lime seat's pink `s.ac`, since its violet `s.tx` reads at 3:1 on the scrim —
  the only thing about the viewer that moves; no frame draws it, so each palette's reading of it
  is that template's own call). Pop's layout-3 tiles are ringed 5px INSIDE in the sheet's own lime
  (`s.onScheme[1].stroke2`), on the twins' overlay, so the ring hides nothing that leaks past
  it: the photograph is clipped 2px inside the tile, or its anti-aliased edge showed as a dark
  arc outside each round corner. An empty slot's initials there are the seat's black `text/3`
  on the olive `s.box3` well (7.5:1, where the twins' `s.tx` is violet at 2.2:1). **Layout 4 browses through the same `pick` for
  the fourth time** — a spotlight photograph beside a rail of all seven thumbnails, with two arrow
  discs under it that step and wrap on layout 1's own `go`. Under Retro it carries **no active
  mark**: its Figma frame rings all six of its thumbnails identically, and what names the chosen
  slot is the spotlight, which on the canvas is `galActive()`'s slot 3 — the frame's own fourth
  thumbnail. Lime's wide masters *do* mark it — the fourth thumbnail is ringed at 3px where the
  others are 1px, so under Lime the ring follows `active` on the wide rail (an inset-shadow
  overlay, not a border, so no photograph is inset) and is 4px on every 390 tile, not live-gated
  because the canvas draws the frame's own ringed fourth thumb. Grunge widens that block whole:
  its ring is black (Lime's own `s.bg`, so the 1 / 3 / 4 mechanism is unchanged), its discs are
  `#0E0E0E`, and its 390 pills are radius 5 with no shadow. Editorial widens it as well: its
  thumbs are square in a terracotta `s.ac` ring, 4px and 8 on `active` at 1440 and 768 and 4 on
  every 390 tile (Lime's mechanism at its own weights, scaled through `u()`); its discs and 390
  pills are square `s.onScheme[4]` buttons, `#BE6346` round ink arrows with no shadow; and its
  spotlight is a tilted print in a `#1D1D1D` mount under a drop shadow, a centred cover where
  the twins anchor it at the top, since the frame's node holds our own seed (the thumbs keep the
  top anchor, the frame's strip being Retro's placeholders). Pop widens it a fourth time, on its
  pink seat: the spotlight is Lime's well with no brackets and no padding, so the photograph is
  the whole card, radius 50 (30 at 390), in a 5px lime `s.ac` ring, centred on the frame's own
  slot 3 and top-anchored on the others (layout 2's Pop hero rule); the thumbs are lime-ringed
  stadiums on blue wells, 4px (`s.inactiveLine`) and 8 on `active` (`s.ac`) at 1440 and 768 and 4
  on every 390 tile, through `u()`; the discs are `s.onScheme[4]`'s `#1044C7` squares at radius 10
  with yellow arrows, and the 390 pills radius 60 with teal ones and no shadow. Under Pop the
  photograph and its well are clipped 2px inside every ring, the spotlight's and each thumb's:
  a lime ring on the pink sheet hides the photograph's anti-aliased edge no better than layout
  3's lime-on-lime did, so the corner's outer pixel read darker than the clean pink-to-lime
  blend. Two stickers ride on the sheet, which clips them: the smiley sun behind the head, which
  never reaches it (JP-128, user call, 2026-10-09: at 768 and on a phone the head fits and wraps in
  a measure that ends where the frame's own mixed-case head ink ends, 552.5 / 285.24 in the head
  column, the sun's ink less the frame's 6.94 / 13.21; so the seed reads SNAPS FROM THE / NIGHT at
  768, the root ~45 taller than the frame's 751, and SNAPS FROM / THE NIGHT at 390), and the
  asterisk over the spotlight's lower-left corner at 768 and 390, anchored off the sheet's foot.
  Its
  **390 master runs its strip off its own page** (six fixed 121px tiles in a 370 frame, so three
  and a sliver show and the one its spotlight is on does not), so there the three visible tiles are
  a **sliding window** on layout 1's formula, `from = clamp(active - 2, 0, 4)` — not live-gated, so
  the canvas and the published first paint agree on slots 1–3. It draws no source rows either: the
  Figma wrapper carries layout 1's four as a `hidden` frame.
- **Layout 1's labels are the artist's** (JP-120 (gallery), user call, 2026-10-08), in both
  bodies, each seeded with the frame's word and uncased, so the seeded page did not move:
  - `kicker` (`vm.galKicker`), which layout 4's eyebrow prints too, the same word. **Seeded empty, so not drawn**
    (user call, 2026-11-11, reversing the frames' *Media*). Typing *Media* shows it like any word: a
    `legacyContent()` rule that read a stored `Media` as empty hid it and was removed (QA 1amvuf5yjyz, 2026-11-12);
  - `railLabel`, *Gallery* (`vm.galRailLabel`), layout 1's credit line at every width, as well as
    layout 2's 768 head row. **The artist's name that stood over it is gone** (QA 1amvuf5yjyz,
    user call, 2026-11-12), in both bodies, so the credit is this one line;
  - `backLabel`, *Back to beginning* (`vm.galBackLabel`), the rewind;
  - `sourceLabel`, *Gallery* (`vm.gallerySources[0].label`, seeded off `GALLERY_SOURCES[0].l`),
    the open source row, which prints its label at desktop alone in both bodies: the narrow rows
    are icon-only tiles.

  An emptied kicker or credit line is not drawn. An emptied back link or row label reads its seed
  again (`venueCta`'s rule), since the link is a control and the row always stands. Typed, each
  wraps (`whiteSpace: 'normal'`, `overflowWrap: 'anywhere'`, `minWidth: 0`) where the seed's
  `nowrap` would run it off a 390 page. The Lime-tree capsule's row label keeps its ellipsis,
  since the capsule is a fixed height; Retro's row grows. The services' names (*YouTube*,
  *Instagram*, *TikTok*), the counter and Retro's rail wordmark *Gallery* stay literals.
- **Layout 1's head row wraps** (JP-113, 2026-10-08, both bodies, JP-120 (form)'s shape). The
  back link and the credit stand on one row, as every frame draws them, and the seed keeps it at
  every width. A credit line too long for the row wraps it (it once shared the credit with the artist's name): the credit drops under the
  back link, at the row's **start** (a lone item on a `space-between` line stands at its start,
  as Retro's row and the form's credit always did), shrinks to the measure (`flex: '0 1 auto'`,
  `minWidth: 0`), and its two lines wrap between words, right-aligned inside the credit, breaking
  inside a word only when that word alone outruns the measure (`overflowWrap: 'anywhere'`). It
  is a wrap, not a shrink: an 11px credit fitted to its widest word would be illegible. The back
  link keeps its line. Before, the Lime-tree row did not wrap, so a long name squeezed the back
  link a few glyphs wide (Pop's *Maximilian Featherstonehaugh Windsor* at 360: 15 lines, the page
  379), and Retro's credit column was `nowrap`.
- **A seed keeps its performer's head** (JP-129, JP-131, user call, 2026-10-12). Layout 3's
  tiles and layout 1's spotlight (both bodies, the Lime tree's polaroid and Retro's viewer) set
  `objectPosition: s.imagesPos[i]`, the slot's seed focus (`notes/photography.md`). The masters'
  FILL is centred, and a centred cover of the strip files into those wide boxes cut most heads
  off, at the eyes or above the chin. An upload has no entry and keeps the centred cover. The
  layout-2 and layout-4 strips keep their own `50% 0%` anchors, and the thumbnail strips under
  the spotlight are untouched. Lime's spotlight seed, `lime-gallery-4`, has no entry, so Lime's
  layout 1 does not move.
- **The labels and the heading have character caps** (character-limit pass, session 6,
  2026-10-13; `plans/char-limits.md`, *Session 6*). `chars` is on `kicker`, `heading`,
  `railLabel`, `backLabel` and `sourceLabel`. The three social addresses are urls and take none.
  - **Two caps are width-gated.** `railLabel` is layout 1's credit line at every width, but at
    layout 2 it prints at 768 alone, so layout 2's cap (64–70) is a tablet reading.
    `sourceLabel` prints at desktop alone, so its cap (37–58) is a 1440 reading. The narrow source
    rows are icon-only tiles.
  - **Retro's `sourceLabel` is desktop's 42.** The probe's own column reads 1, because the seed
    *Gallery* is also Retro's rail wordmark, a literal, which the seed's render seats at 768 and
    390, where the row prints no label.
  - **The back link is sized**, 34 (`max(2 × 17, 17 + 8)`), on the bio's Listen-link precedent:
    a text link that is a control, not a pill, and that reads its seed again when emptied. It
    measured 48–52 at 390. **This one is the user's to overrule.**
  - **Editorial's layout-1 credit line is 32**, against 49–55 elsewhere. At 390 the credit drops
    under the back link and runs into the tilted tape over the viewer.
  - **Pop's layout-4 kicker is 39**, against 51 on the twins. At 1440 its line runs into the
    smiley sun's spike.
  - **The heading's floors.** Editorial's and Pop's layout 1 hold *See us in action*'s 16. That
    is line packing (*KESTREL NIGHTS* cannot share a line), and Pop's head also meets the
    asterisk at 11. Editorial's layout 4 holds *Snaps from the night*'s 20, because the head is
    fitted to its widest word and any seven-letter word shrinks it (to 90% at 1440). A shrink
    floor for that fit, like the name's 75%, is the user's call. Editorial's layout 3 is 11, a
    one-line head that fills its taupe band.
  - **The name in layout 2's caption is clamped at 26–27** (`IDENTITY_CHARS.gallery.title`,
    lowered from session 1's 28–29). Its caption line ellipsizes past that at 390. A name of wide
    capitals ellipsizes sooner, and the caption's ellipsis is the fallback.
  - **Layout 1's head row was checked jointly**: back link and credit (and, before 2026-11-12, the name), each at its cap, on
    every template and width. The row wraps as JP-113 designed it, and nothing meets the tape,
    the viewer or the sun.
- **The YouTube row plays in the viewer** (user call, 2026-10-14, layout 1, every template). When
  the address names one video, short, live stream or playlist, `youtubeEmbed()` in `data.js`
  resolves it to a `youtube-nocookie.com/embed/…` address, which `sectionVm` hands down as
  `vm.gallerySources[1].embed`. On the published tab the row is then **not a link but the other
  stop of the viewer**: `src` (state beside `pick`) is 0 for the photographs and the row's index
  for the player, `open` is `src` only while that row has an `embed` (so the canvas is always 0,
  the Figma picture), and `srcRows` maps each row's `on` to `i === open`, so the open look
  (cross, tilt, fill) follows with no change to the row styling. Clicking the row again, the
  Gallery row, a thumbnail, an arrow or the back link returns to photographs (`go()` also resets
  `src`). The player replaces the photograph in its seat (the Lime tree's `well`, Retro's photo
  box) and, in the Lime tree, hides the arrow discs, which would sit over its controls; the
  thumbnail strip stays so the height does not move, and marks no photograph while the player is
  up (`lit`). An address that names no video (channel, @handle, bare site) has no `embed` and
  keeps the outbound link. Instagram and TikTok stay links. **The embed needs a Referer**: YouTube
  answers an embed with none with Error 153, and an `about:blank` popup sends none. So when the
  builder is served over http(s) the Publish tab opens on `public/published.html`, an empty
  same-origin page (`openPublished`), and is dressed once its navigation has committed. The
  double-clickable `file://` build has no such page and no origin, so a player there shows
  Error 153 whatever is done; the row is still live and still toggles.
- **The Photos field reorders** (user call, 2026-10-14). Each tile of `ImagesField` carries a grip
  (bottom-right, drawn from two photos on) that drags the photo to another cell, or moves it on
  ←/→ (one place) and ↑/↓ (a row, `PHOTO_COLS`). Pointer events on the grip, `SectionList`'s shape,
  so touch works in the mobile Edit drawer (`touchAction: 'none'` on the grip alone; the tile body
  still scrolls the panel and opens the editor on a click). **The DOM never reorders mid-drag**: a
  node moved by React's keyed reconcile would lose its pointer capture, so every tile is
  translated to the cell it will land in and `c.images` is written once, on drop. Cell boxes are
  read as `offsetLeft` / `offsetTop` in the grid's own coordinates, which ignore transforms and
  survive a panel scroll. A keyboard move remounts nothing but hands focus to the grip at the new
  index (an effect on `value`). The array stays strings, so a seed moved to another slot keeps its
  crop (`seedFocus` looks up the URL) and `pick` (published-tab state) is untouched. `ImagesField`
  is shared, so pricing's *Reviewer photos* reorder too; every other repeater stays "order is
  entry order".
- **Preview confines the layout-3 viewer** (user call, 2026-10-14). The viewer is `position: fixed`
  and, in the published tab, the window's. In the editor's Preview overlay the wrapper round the
  scroller (and the tablet / mobile bezel) carries a `transform`, which makes it the viewer's
  containing block, so it covers the page, not the bar. Its Escape is stopped
  (`e.stopPropagation()`), so the overlay's own Escape exits only on a second press. The scroll lock
  still targets `<html>` / `<body>`, which is not what scrolls there, so the page scrolls behind
  the scrim with the wheel.

## Lattice · layout 1 (plans/lattice/layout-1.md, section 4, 2026-11-19)

`LatticeGallery` is an own-tree block, dispatched in `Gallery`'s `if (s.v0)` **after the seam** (`pick`, `src`, `go`, `srcRows`, `srcAct`, `video`
and `player` are Lime's, handed over in `g`), so Lime's block no longer reaches Lattice at design 0 and the published gallery is the one seam in a new
picture. Differences that bind:

- **Seven tiles at every width, no sliding window, no `srcScroll`.** The 390 master draws all seven (40.3 each), so Lattice is Editorial's case, not the
  four-tile windows above; the source rows stack at all three widths (116.7 tall at 1440, 64 at 768 and 390), so the file's one scroll container does not
  exist here. An empty social row is still not rendered when `s.live`.
- **The viewer opens on the second slot** (JP-246, 2026-12-03; `images.length > 1 ? 1 : 0`, where it opened on the third and printed `IMG_03`). The frame captions
  its viewer `IMG_02` but shows the picture of its third and fifth tiles, so the seed's slots two and three are swapped (`LATTICE_PHOTOS.gallery`): the viewer
  matches the frame, tiles two and three trade places, and Lattice's layouts 2-4 draw that strip too. No tile is marked on the canvas or the published first paint
  (the frame draws none); a visitor's own pick rings its tile in 3px of Scheme 7's orange inside, a live state the frame cannot show.
- **The caption pill** is `IMG_0N`, derived from the viewer's slot, and on the opening slot alone `· ` and **`openCaption`** (a field of its own, `in: { Lattice: [0] }`,
  cap 15, uncased, not drawn when emptied). Its seed `Club night` goes with the sample photograph: `galleryOpenSeed(c.images, defaultImages(…))` seeds it while
  `images` is absent or its second slot is still the seed's second picture (the first edit of any photo stores the whole array, so absence alone is no test); a typed
  caption always draws. `sectionVm` (`vm.galOpenCaption`) and `fieldSeed` (`seedImages`, passed by the panel and the canvas box) both call it. The pill grows upward
  from its 30 and stops 8 short of the arrows. The number, the dot and the padding open nothing on the canvas (clicked in the editor at 1440 and 768); no `data-markup`.
- **The counter** `0N — 07` is derived (the frame's `02 — 15` counts photos the page does not have); the progress line's played segment is `(N) / 7` of the track.
- **The eyebrow** `[ 003 ] ——— MEDIA` (JP-243, 2026-12-03, reversing "drawn only when typed"): `kicker`, seeded `Media` for this layout through
  `EYEBROWS.Lattice` (the shared `GALLERY_KICKER` stays empty, layout 4's reading included), drawn by `LatticeEyebrow` with the page's number
  (notes/templates.md). Emptied, nothing is drawn and the sections below renumber; at desktop its seat (14.4 + 32 frame px) is kept so the columns
  stand where the frame's do, narrow it collapses.
- **The credit is the artist's name over `railLabel`** (JP-244, 2026-12-03, reversing the 2026-11-12 removal of the name for this layout): `s.brand`
  in ink over *Gallery* in `s.text3`, 4 apart, right-aligned beside the back link, inside the frame's 30.4 head row, so the figure still stands 50.4
  down. No new field: the name is the header's Title, so it is `data-markup` (a click on it only selects the section, and a `railLabel` typed as the
  name boxes the label, not the name. Both proved in the editor with the mark stripped as the control: with the heading typed as the name, a
  click on the stripped name opens the heading; with the credit line typed so, its box lands on the stripped name). **An emptied `railLabel` drops the line alone**,
  the name stays (the field's hint speaks of the line). A pair too wide for the row drops under the back link, still to the right, and moves the
  photograph down by the link's line; a long name wraps there (at 390 a name and labels at their caps add 38.4). The name's cap is
  `IDENTITY_CHARS.gallery.title` Lattice **85** (two lines at 390); the header's own Title box stops at 80, so it never binds in the app.
- **A playing video** takes the figure's seat and hides the caption and arrows; the row switches as in the other blocks.
- **Heights** 756.9 / 1438.1 / 1020.1 (the frames' 923.09 x .82, 1438.13, 1020.05).
- **Caps** (`limits.mjs gallery --themes=5 --designs=0`): `kicker` 25 (41 before the number, JP-243), `sourceLabel` 25 (it prints at every width here, so the narrow reading binds: 62 / 69 / 25),
  `railLabel` 45, `openCaption` 15 (one line beside the arrows at 390), `heading` 16 (line packing: a 14-character *Kestrel Nights* fills the first line, so the seed's 16 is the floor, as Editorial's and Pop's), `backLabel` 34 as everywhere.

## Paperback · layout 1 (plans/paperback/layout-1.md, section 4, 2026-11-20)

`PaperbackGallery` is an own-tree block, dispatched in `Gallery`'s `if (s.v0)` **after the seam** (before Lattice's line), handed `{ at, marked, strip, go, srcRows, srcAct, video, player }` as Lattice's
is, so the published gallery is the same seam in a new picture (`pick` starts at -1, an unfilled social row is not rendered when `s.live`, a YouTube row with an `embed` is the viewer's other stop, every
arrow, tile and the back link leave the video). Frame `1:2617` · `1:11239` · `1:12425` (908.8 / 1428.5 / 1004.9 tall). `PAPER_GALLERY` holds the frame's px per width, **verbatim at all three** (cqw of a
`containerType: inline-size` stage, vertical insets in a child, `vm.pad = '0px <surplus>'`: the bio's and media's pattern). Differences that bind:

- **A pale-yellow band, not a card.** Scheme 1's `bg` is the root's own ground, so there is no card margin: the content is two 655.05 columns at 1440 (a 31.95 gutter, 48.96 in) and one 715.77 / 342 column
  at 768 / 390 (the left column then the right, a 36 / 28 gap). Top and foot are 96 / 77 / 58.
- **Source rows and strip draw at every width.** Four 24-radius rows (125.6 / 72 / 72 tall, a 12 gap), the open one yellow (`s.onScheme[1].box2`) with a `×` disc, the others white with a `+`; the label is
  Bricolage 800 at 30 / 27 / 25, **`sourceLabel` prints at every width** (Lime's narrow rows are icon-only tiles). Seven tiles (85 / 94 / 40, turned -3 2 -2 3 -1 2 -3 degrees, radius 16) at every width: no sliding
  window, no `srcScroll`, so the file's one scroll container does not exist here.
- **The canvas draws the frame's picked tile, the second.** A 4px pink ring (`s.ac`) on tile 2, and the viewer shows **slot 2's photograph** (`at = s.images.length > 1 ? 1 : 0` off the seam's `pick`). A visitor's own
  pick moves both. **The frame's viewer picture is none of the seven** (`PAPERBACK_VIEWER`), and the viewer can only show a slot, so the seed's slot 2 *is* that picture (`PAPERBACK_PHOTOS.gallery[1]`); the 85px
  thumbnail differs from the frame's by that one photograph. The playing video takes the viewer's seat, hides the arrows and marks no tile.
- **Copy.** The head (`heading`, Bricolage 800, lh .82, -0.035em at 95.04 / 59 / 38) wraps in the column and is fitted to its widest word (`vm.titleWordEms`, extended to the gallery for Paperback). The script `Media`
  is `kicker`, **seeded `Media` for Paperback's layout 1** (QA round 1, session 5, JP-233; every other template seeds it empty), drawn in its frame seat (a 655-wide box turned -6 degrees about its centre, so its left end sits 34 down; the 44 / 42 / 39 seat stays as padding). The credit script
  is `railLabel` alone, **seeded `{name} gallery`** (the frame's `Kai Mercer gallery`; JP-236, session 5), Caveat 28 / 25 / 23 in a 104 / 93 / 85 box turned 4 degrees: it wraps there, which is the frame's own (it prints three lines at 1440, two
  at 768 and 390). `backLabel` is the white pill (the arrow is the markup's; it wraps rather than clip). Both `Gallery` labels carry the inert `data-inline` marks (`sourceLabel`, `railLabel`; text cannot tell them apart); the kicker has none.
- **Decoration.** The pink tape (130 x 30, turned 40 degrees, `s.ac` at .9, the hero's torn polygon clip) centred at (620 / 681 / 307, 37) in the card's box; three sparkles at the card's left edge (44 yellow, 26 lilac
  `s.chips[0].bg`, 16 pink `s.ac`, ink outlines), in front of the rows' right edge at 1440 and clipped by the page at 768 and 390 as the frame's are. Round white arrow discs (44, a 2px ink arrow) are `paperArrow()`.
- **Caps** (`limits.mjs gallery --themes=6 --designs=0`, then `--check --extra-lines=railLabel,backLabel,sourceLabel`: 0 failing; `--seeds`: 0 over): `heading` 16 (the seed's own length: a 16-character head that
  does not pack its first line at 1440 is the floor, as Editorial's and Pop's), `kicker` 25 (the probe reads `box` from 26 at 1440 and 32 at 768; the frame's own is 5), `railLabel` 18 (**two lines**: the box is 104
  wide), `sourceLabel` 36 (**two lines** in a 72-tall row at 390: the probe's one-line reading was 20), `backLabel` stays 34 (two lines in the pill). Layouts 2–4 read Pop's rows.
- **Ledger.** None: `inline-probe` gallery at layouts 1–4, 1440 and 768: PASS (layout 1: 4 slots hit, 0 WRONG / MISSING / UNREACHED / UNLEDGERED). `photo-probe` layouts 1–4 PASS, layout 1 also `--blank` (7 appended) and `--drop`;
  `focus-probe --prime` layouts 1–4 PASS.

## Headliner · layout 1 (plans/headliner/layout-1.md, section 4, 2026-11-23)

`HeadlinerGallery` (`EncoreSection.jsx`, ahead of `Gallery`) is an own-tree block, dispatched in `Gallery`'s `if (s.v0)` **after the seam** (behind Paperback's line), handed `{ at, marked, strip, go, srcRows, srcAct, video, player }` as Lattice's and Paperback's are, so the published gallery is the same seam in a new picture (`pick` starts at -1, an unfilled social row is not rendered when `s.live`, a YouTube row with an `embed` is the viewer's other stop, every arrow, tile and the back link leave the video). Frame `1:4766` · `1:15538` · `1:16587` (849.25 / 1385.94 / 943.02 tall). `HEADLINER_GALLERY` holds the frame's px per width, **verbatim at all three** (cqw of a `containerType: inline-size` stage, the vertical insets in a child, `vm.pad = '0px <surplus>'`: the Headliner line in `EncoreBuilder.jsx` now names `bio`, `media` and `gallery`). Differences that bind:

- **A sand band, no card, nothing centred.** The root's own ground is Scheme 1; the frame's 96 / 77 / 58 top and foot wrap the taller column (849.25 = 96 + 657.25 + 96), so unlike the media's 1440 there is no `minHeight`. Two columns at 1440 (540.516 and 655.047 on a 146.5 gutter, 48.96 in), one 715.766 / 342 column at 768 / 390 (the head and rows, a 36 / 28 gap, then the viewer).
- **The head is two lines at the middle word.** The frame breaks `See us` / `in action` and no measure can make that break (Anton at 129.6: `See us in` 436.5, `in action` 451), so `<h2>` splits its words in half (`ceil(n / 2)` on the first line), the space kept before a `<br>` so the node's text is the field's own, each line wrapping in the column; one word stands alone. Anton 129.6 / 80 / 52, lh .98, -0.005em, fitted to the widest word (`vm.titleWordEms` = `antonEms(w, -0.005)`, the line in `EncoreBuilder.jsx` names the gallery now).
- **Four flush rows, the frame's inventory.** 85.625 / 69.469 / 66 tall on a `rgba(30,30,30,.18)` 1 px rule (the sem/text/1 hairline; the container's foot rule closes the last), the label Anton 64 / 48 / 38 (lh .95, -0.005em, upper-case), the arrow a 54 x 45 block arrow at the row's right (orange `s.ac` with the open row, black `s.activeFg` on the others). **`sourceLabel` prints at every width** (the first row's label; Lime's narrow rows are icon-only tiles), and the three services' names are literals. A row grows (`minHeight`) rather than clip a long label; its label wraps with `overflowWrap: anywhere`. An unfilled social row is not rendered when `s.live`; the canvas keeps all four.
- **The viewer.** A figure on the frame's constant 655.047 : 481.469 aspect (`aspect-ratio`, so the three widths agree), `objectPosition: s.imagesPos[at]`, with the **black (`s.activeFg`, a cream arrow) and orange (`s.ac`, a black arrow) 46 squares flush in its foot-right corner** (hidden while the YouTube player stands in the figure). Seven flat 1 : 1 tiles in a seven-column grid on an 8 gap (86.72 / 95.375 / 42), no radius, no turn, no sliding window at 390: the frame draws all seven, so the file's one scroll container does not exist here either.
- **The head row.** A square back link (`backLabel`, Anton 16, +0.02em, a 1 px `s.text1` outline, the 16 x 14 line arrow 14 after the text) at the row's left and the **teal eye** (96 x 51, `s.onScheme[6].bg` and `[2].bg` for the glint) at the right. The eye is art, not a control. **`railLabel` is not read**: the frame draws no credit line (`in: { Headliner: [1], '*': [0, 1] }`), and the standing removal of the artist's name from it holds anyway.
- **The section label** (JP-203, 2026-12-01). The eyebrow is `kicker`, seeded `Media` at layout 1 (`EYEBROWS.Headliner`; it was seeded empty until then) and drawn by the shared `HeadlinerEyebrow`; emptied, its dash goes with it and the 15.75 + 22 seat stays, so the head stands where the frame's does either way. Cap 45. Layout 4 reads the same key with its own seed.
- **The canvas draws the second slot in the viewer.** `at = s.images.length > 1 ? 1 : 0`, and the seed's second slot is the frame's viewer picture (`HEADLINER_PHOTOS.gallery[1]` is `headlinerViewer`, Paperback's shape; set in session 0). Thumbnail 2 therefore differs from the frame's by that picture; thumbnail 1 keeps shot 1 (the media took the cover for track one, not the gallery). **The current tile is ringed at rest** (JP-207, 2026-12-01; `marked: video ? -1 : at`, Paperback's dispatch), **3 px of `s.ac`** inside, on the canvas too, and none while the YouTube player stands. No gallery frame draws a ring at any width, so its width and colour are ours. It measures 3 screen px published (the canvas floors it to 2).
- **Caps** (`limits.mjs gallery --themes=7 --designs=0`, then `--check` 0 failing and `--seeds` 0 over): `heading` **16** (the seed; the probe reads 14 at 1440, where a sample's long word shrinks the fitted two-line head, so 16 is the floor as at Editorial, Pop, Lattice and Paperback; layouts 2-4 are Grunge's [26, 23, 24], written out), `kicker` **45**, `sourceLabel` **17** (a longer label wraps its row to two lines at 1440 and 390, which the probe counts), `backLabel` **23** (the link wraps at 24 at 390; the others keep 34). `FIELDS.gallery.sourceLabel`'s hint says *every width* for Headliner.
- **Ledger and proofs.** None needed: `INLINE_OFF` and `PHOTO_OFF` gain no row. `sourceLabel` is reached through the inert `data-inline` mark on row 0's label (`INLINE_MARKED`, since the seed `Gallery` is also `railLabel`'s text); `railLabel` is hidden by `in` and has no mark here. `inline-probe` gallery layout 1 at 1440 and 768: PASS (3 slots hit); `photo-probe` `--check`, `--blank` (7 appended) and `--drop`: PASS (7 slots); `focus-probe --prime --check`: 7 controls, 0 failing. Live (`&live=1`): a tile, the arrows (wrapping 7 to 1 and 1 to 7) and the back link walk slots and the ring follows; the YouTube row swaps the viewer for the player and hides the arrow pair, the Gallery row brings the photographs back; Instagram is an outbound link and the unfilled TikTok row is not rendered; no console error at 1440, 768 or 390.

## Backline · layout 1 (plans/backline/layout-1.md, section 4, 2026-11-24)

`BacklineGallery` (`EncoreSection.jsx`, ahead of `Gallery`) is an own-tree block, dispatched in `Gallery`'s `if (s.v0)` **after the seam** (ahead of Paperback's line), handed `{ at, marked, strip, go, srcRows, srcAct, video, player }` as Lattice's, Paperback's and Headliner's are, so the published gallery is the same seam in a new picture (`pick` starts at -1, an unfilled social row is not rendered when `s.live`, a YouTube row with an `embed` is the viewer's other stop, every arrow, tile and the back link leave the video). Frame `1:5934` · `1:17730` · `1:19066` (902.42 / 1350.88 / 931.31 tall). `BACKLINE_GALLERY` holds the frame's px per width, **verbatim at all three** (cqw of a `containerType: inline-size` stage, vertical insets in a child, `vm.pad = '0px <surplus>'`: the Backline line in `EncoreBuilder.jsx` now names `bio`, `media` and `gallery`). Read back off the preview: section 902.31 / 1350.56 / 931.34, the head at 150.9 / 128.94 / 105.92 down and the rows' turned boxes (537.0 x 81.3 at 1440, the frame's 537.18 x 81.34) where the frame has them. Differences that bind:

- **A paper band under a torn olive head.** The root's own ground is Scheme 1 (paper, `#EAECD7`, sampled off the master). The tear is `BacklineTear tear="gallery"` in the **media's olive** (`s.onScheme[2].bg`, `#4C4E29`; the master's tear zone averages `#4E4F2B` with its fibres, ours `#4C4E29`), `ground="olive"`, `u(1440)` wide and clipped at the narrow widths, 1 px above the band. Grain is `BacklineGrain tone="paper"` at full strength; the media draws no tear at its foot.
- **Two columns at 1440 (535.844 and 651.047 on a 155.19 gutter, 48.96 in), one at 768 / 390** (the left column, a 36 / 28 gap, the right). Top and foot are 112 / 90 / 67 and the taller column's height sits between them. **The rows hang from the left column's foot** at desktop (the frame's `Container:align` is 434.09 tall and the rows stand at its foot, 24 under the head at the least): `justifyContent: space-between` in a stretched grid cell, so a longer head pushes the rows down and the section grows.
- **The head** is TT2020 at 100.8 / 62 / 40, line 0.9, -0.045em, lower-cased by CSS, ink with its **last word olive** (`s.text3`, `#6F630A`), wrapping in the column (two lines at 1440, `see us in` / `action.`, with no break forced: the measure makes it; one line at 768 and 390, where the seed is 341.4 of 342 at 390). It is fitted to its widest word (`vm.titleWordEms`, `ttEms`, the line in `EncoreBuilder.jsx` names the gallery now). **The seed carries the frame's full stop**: `GALLERY_HEADING_BACKLINE` is `See us in action.` (layout 1 only; the shared seed has none, as the bio's and media's carry theirs), in `sectionVm` (`c.heading === undefined`) and `fieldSeed`.
- **Four rows on a 10 gap** (72 / 63 / 57 tall, label TT2020 44 / 35 / 29, the two-digit index Archivo 12 at 22 from the right). The open one is a ticket: a **CSS mask of four 10 px quarter-circle bites** (`blNotchMask(u(10))`, the media's helper; the frame's own `Notch mask` path is 10 px bites on a 536 x 72 box) and **turned a fraction of a degree** (CSS -1, 0.6, -0.4, 0.8 degrees, top to bottom, as the masters' wrappers state them). The open row is a filled ink bar with a cream label (`s.box1`), and **the bites are its alone**: the others are transparent with an inset dashed outline, `blRowDash` (JP-181, 2026-11-27), read off the frame's raster (`1:5960`): 5.5 in from the row's box, each edge stopping 5 short of the corners, dashes 3 on and 2 off, four background layers that follow a row as it grows. The mask over a CSS border had cut every corner away. `sourceLabel` prints at every width (Lime's narrow rows are icon-only tiles) and carries the inert `data-inline="sourceLabel"` mark (`INLINE_MARKED`: its seed `Gallery` is also the stamp's old text); the three services' names are literals. The index is the row's place among the rows that stand (`01`..`04`, or `01`..`03` when the published page drops an unfilled TikTok). A row grows (`minHeight`) rather than clip a long label.
- **The viewer is a taped paper card turned -1.2 degrees** (CSS), `BL_CARD` `#F1F2E4` (the master's own raster mean, sampled: `#F1F2E4`, the polaroid's `#F1F2E5`) with half-strength paper grain and the media's two shadows, the photograph inset 12 (627 x 443 at 1440, 692 x 490, 318 x 222) and **two tape strips in the card's own coordinates** (`BacklineTape` in `s.box3`, centred at (36, 36) turned -58 and 100 in from the right edge, 2 down, turned +4: read off the three masters, whose boxes differ only by the card's width). The card's height is the frame's 467 / 514 / 246 and the box round it 0.39 / 0.11 / -0.48 off that (the frame's rounding), so the squares sit in the unturned box: **a paper and an olive 46 square, 6 apart, 26 in from its right and foot** (the previous arrow ink on paper, the next arrow cream on `s.text3`). The photograph is `<Photo slot="images:<at>">`, `objectPosition: s.imagesPos[at]`; the YouTube player takes its seat and the squares go while it stands.
- **The stamp's and the picked thumbnail's 3 px rules** are asked at 3.01: Chrome floors a computed 2.9998 to 2, and both drew at 2 until the 2026-11-30 sweep (the desktop canvas, at .82, still draws 2). The map's `Sold out` stamp does the same.
- **The back link and the stamp** share a 46 row (`space-between`, wrapping with an 8 row gap, JP-113's rule). The link is a 1 px ink outline, `minWidth` 199.469 at 1440 and 768 (the frame's, text 14.23 in, the arrow ending 6.24 in), natural width at 390 (11 padding, a 19 gap: 189 wide), Archivo Backline 14 +.06em. **The stamp is the credit line's seat**: `railLabel`, **seeded `Contact sheet` at Backline's layout 1** (`GALLERY_RAIL_LABEL_BACKLINE`, in `sectionVm` and `fieldSeed`; the frame's word, uncased, dropped when emptied: call 1 A's rule that a printed label is a seeded drop-when-emptied field), a 142 x 34 box with a 3 px olive border turned -3 degrees, flush right, growing to its words; it carries `data-inline="railLabel"`. Layout 2's tablet head row keeps `Gallery`.
- **The film strip** is an ink bar turned +0.6 (121 / 130 / 77 tall), the media's shadows and the olive grain tone, seven square thumbnails (86 / 94 / 41) 10 in from its sides and 18 down, **spread edge to edge** (`space-between`: the frame's gaps are 5 / 6.28 / 5.86), each on `#EFEFEF` with its photograph inset 1 px (the frame's pale keyline). All seven draw at every width, so there is no sliding window and no `srcScroll`. The frame's two 7 px bars at the strip's edges hold nothing the export draws.
- **The canvas draws the second slot in the viewer, and rings no tile** (Paperback's and Headliner's rule): the frame's viewer picture, `The band in the control room`, is none of the seven, so `BACKLINE_PHOTOS.gallery[1]` **is** `backlineViewer` and `backline-shot-2.jpg` is removed from the repository (thumbnail 2 differs from the frame's by that picture). A visitor's pick rings its tile in **3 px of the mustard** (`s.activeBg`; live only, `marked` is -1 on the canvas and while the player stands).
- **The section eyebrow** `03 ┈┈ MEDIA` (JP-196, 2026-11-30, reversing the seeded-empty eyebrow for this layout; `notes/templates.md`, *Backline*, *The section eyebrows*). Its words are `kicker`, **seeded *Media* for Backline's layout 1 alone** (and Headliner's since JP-203, in the same table; `EYEBROWS.<template>.gallery`, in `sectionVm` and `fieldSeed`; `GALLERY_KICKER` stays empty, so layout 4 draws none until one is typed; the two layouts share the stored value, so words typed or cleared at one are at the other). `BacklineEyebrow` replaces the 28 px solid-dash eyebrow in the same 14.94 seat. No root height moved. `FIELDS.gallery.kicker`'s hint is per template.
- **Caps** (`limits.mjs gallery --themes=8 --designs=0`, then `--check --extra-lines=railLabel,sourceLabel,heading`: 0 failing; `--seeds`: 0 over): `heading` **17** (the seed; an eighteenth letter sets a third line at 1440 and a second at 390; layouts 2-4 are Pop's `[27, 15, 20]` written out), `kicker` **39** (41 until JP-196 put the number beside it), `railLabel` **40** (a stamp of 41 wraps to two lines at 390), `sourceLabel` **18** (a row wraps to two lines past it), `backLabel` stays **34** (the probe reads 36). `FIELDS.gallery.railLabel`'s and `sourceLabel`'s hints are per template.
- **Ledger and proofs.** None needed: `INLINE_OFF` and `PHOTO_OFF` gain no row. `inline-probe` gallery layout 1 at 1440 and 768: PASS (4 slots hit, 0 off, 7 unhit literals); `photo-probe` `--check`, `--blank` (7 appended), `--drop`: PASS (7 slots, 9 clicks; one partial, the viewer 142 of 144 points open under a tape); `focus-probe --prime --check`: 8 controls, 0 failing. Live (`&live=1`, 1440 and 390): a thumbnail rings its tile and moves the viewer, the next arrow steps, the back link returns to slot 1, the YouTube row swaps the viewer for the player (arrows gone, the viewer's photograph gone from the page), the Gallery row brings the photographs back, the unfilled TikTok row is not rendered; no console error.

## Midcentury · layout 1 (plans/midcentury/layout-1.md, section 4, 2026-12-13)

`MidcenturyGallery` (`EncoreSection.jsx`, ahead of `Gallery`) is an own-tree block, dispatched in `Gallery`'s `if (s.v0)` **after the seam** (behind Backline's line, the same shape), handed `{ at, marked, strip, go, srcRows, srcAct, video, player }`, so the published gallery is the same seam in a new picture (`pick` starts at -1, an unfilled social row is not rendered when `s.live`, a YouTube row with an `embed` is the viewer's other stop, every arrow, tile and the back link leave the video). Frame `208:35970` · `208:39850` · `208:41964` (863.59 / 1331.88 / 962.38 tall). `MIDCENTURY_GALLERY` holds the frame's px per width, **verbatim at all three** (the bio's stage: the root is a `containerType: inline-size` box, `content-box`, padded by `s.surplus`; `vm.pad` `0px`, the Midcentury line in `EncoreBuilder.jsx` names `bio`, `media` and `gallery`). Read back off the preview: 708.36 on the 1180 canvas (the frame × 0.8194 is 707.6), 1331.81 and 962.31. Differences that bind:

- **Cream, no band, nothing bleeds.** The root's own ground is Scheme 2 (`#F2EADC`); top and foot 96 / 77 / 58 wrap the taller column. Two columns at 1440 (540.53 and 655.04 on a 146.51 gutter, 48.96 in), one 715.78 / 342 column at 768 / 390 (the left column, a 36 / 28 gap, the right).
- **The eyebrow and head are the bio's.** `■ Media` (a 10 rust square, Space Mono 15 rust, in a 15 seat that holds when emptied) is `kicker` through `EYEBROWS.Midcentury.gallery` (`vm.secEyebrow`, `sectionVm` and `fieldSeed`; `GALLERY_KICKER` stays empty, so layout 4 draws none until one is typed). The head is League Spartan Bold 95 / 59 / 38, line 0.88, +0.005em, upper-cased by CSS, navy, wrapping in the column (`SEE US IN` / `ACTION` at 1440 by the measure alone, one line narrow), fitted to its widest word (`vm.titleWordEms`, `spartanEms`; the line in `EncoreBuilder.jsx` names the gallery now). The seed is the shared `See us in action`, the frame's words.
- **Four rows on a hairline grid** (the bio's `gap: 1px; padding: 1px` on a `grid/line` ground at 1440 and clay at 768 / 390, section 1's rule), rows `minmax(107.06 / 72 / 72, auto)`, 24 in, the label League Spartan 32 / 29 / 26 upper-cased with a 4 top pad, a 44 square with a 2 px border and a Space Mono 20 `+` at the right. **The open row (`r.on`, so a YouTube row while its player stands) is a navy bar** whose label and square are white (`scheme/5/text2`), the glyph `×`; the others are cream with navy type. `sourceLabel` prints at every width and carries the inert `data-inline="sourceLabel"` mark; the services' names are the shared literals (the frame's `Youtube` / `Tiktok` upper-case the same). A long label wraps and grows its row.
- **The head row.** The back link (`backLabel`, Space Mono 15, a 2 px navy outline, 48 tall, 18 in, `McArrow dir="left"` 14 after the text: 218.42 wide at 1440 off the seed's own width) at the left and **the credit at the right**: `railLabel`, Space Mono Italic 14 / 1.25, **seeded `{name} · gallery`** (`galleryCreditMidcenturyOf`, in `sectionVm` and `fieldSeed`; one field, composed off the artist's name until typed: user call, 2026-12-13, Paperback's shape; the frame's `Kai Mercer · gallery`), not drawn when emptied, carrying `data-inline="railLabel"`. The row wraps (JP-113), and at 390 the credit drops 12 under the link, left-aligned, as the frame draws it.
- **The viewer** sits in a 1 px hairline frame on the frame's constant 653.04 : 491.17, `objectPosition: s.imagesPos[at]`, with **a navy (white arrow) and a clay (`#15263A` arrow, its 2 px border `grid/line` at 1440 and clay narrow) 48 square flush in its foot-right corner**, borders in px; the YouTube player takes the picture's seat and the squares go while it stands.
- **Seven square thumbnails in one hairlined row** (92.42 / 101.1 / 47.7), each on `MC_TILE` `#EFEFEF`, at every width: no sliding window, no `srcScroll`. The narrow frames repeat thumbnail 1 seven times (an import leak); ours draws the seven.
- **The canvas draws the second slot in the viewer, and rings no tile** (user calls, 2026-12-13; Backline's rule): the frame's viewer picture is none of the seven, so `MIDCENTURY_PHOTOS.gallery[1]` **is** `midcenturyViewer` and `midcentury-shot-2.jpg` is removed (thumbnail 2 differs from the frame's by that picture). A visitor's pick rings its tile in **3 px of rust** (`s.ac`) inside; live only, `marked` is -1 on the canvas and while the player stands.
- **The photographs were re-exported** in this section (user call): every Midcentury file is its Figma fill with the fill's transparent 1–2 px margin cropped, since session 0's encode flattened it onto white as a light ring (`notes/photography.md`'s rule stands: same names, q80).
- **Caps** (`limits.mjs gallery --themes=9 --designs=0`): `heading` **16** (the seed; the probe reads 15 at 390, where a sixteenth letter of the samples sets a second line, and 16 at 1440; layouts 2–4 are Headliner's `[26, 23, 24]`, which `specAt` read before), `kicker` **36** (a 37th sets a second line at 390; layout 4's 51 is `'*'`'s), `sourceLabel` **15** (a row wraps at 16 at 390), `backLabel` **31** (the link wraps at 32 at 390), `railLabel` **42** (one line under the link at 390; layout 2 keeps `'*'`'s 70), and `IDENTITY_CHARS.gallery.title` **42** at layout 1 (the credit's name; past it the credit outruns its row at 1440). Hints for `kicker`, `railLabel` and `sourceLabel` are per template.
- **Ledger and proofs.** None needed: `INLINE_OFF` and `PHOTO_OFF` gain no row (`sourceLabel` and `railLabel` reached through their `data-inline` marks). `inline-probe` gallery layout 1 at 1440 and 768: PASS (5 slots hit, 7 unhit literals); `photo-probe` `--check`, `--blank` (7 appended) and `--drop`: PASS (7 slots, 9 clicks); `focus-probe --prime --check`: 8 controls, 0 failing; `photo-aspect`: PASS. Live (`&live=1`, 1440 and 390): the next square, a thumbnail and the back link walk slots and the ring follows. With a YouTube and an Instagram link: the YouTube row swaps the viewer for the player (filling the figure, the squares gone, no ring, the navy bar on its row), a thumbnail, the back link and the Gallery row bring the photographs back, Instagram is an outbound `<a>` and the unfilled TikTok row is not rendered. The published tab at 1920 centres the content (`page-check Midcentury 0`, 0 errors), and with no social link filled only the Gallery row stands.

## Inline editing (plans/inline-edit-all.md, Lime layout 1, 2026-10-21)

Canvas inline editing reaches every gallery text field the layout reads. Layout 1 prints *Gallery* twice at desktop —
the open source row's label and the credit line's second line — and text cannot tell the two fields apart, so each
carries an inert `data-inline` mark (`sourceLabel`, `railLabel`; `INLINE_MARKED`). They stand in **both** layout-1
blocks: Retro's, and the Lime tree's shared by Lime, Grunge, Editorial and Pop (the block's `eyebrow` / `pt` helpers
take a `mark`; the row label's rule is Retro's, `g.on ? 'sourceLabel' : undefined`). The row label prints at desktop
alone, so at 768 it is *not drawn* and needs no ledger row (the probe's union rule). No other gallery key is marked.

The two marks are scoped to layout 1 (`*.0.gallery.…` in `INLINE_MARKED`; Retro layout 2, 2026-10-21): layout 2 draws
`railLabel` once, at 768, where text tells it from the heading, and no `data-inline` stands in its block.

## Layout 4's head arc is neighbour-aware (video section, session 3, 2026-10-27)

Under Lime the head arc is the media's olive `s.box1` (user call, 2026-09-18), unless a video stands directly above the gallery: then it is the page `s.bg`, the frame's dome meeting the video band's ground, gated on `s.videoAbove` (`sectionVm({ above })`, the previous section's category). See `notes/video.md`, *Lime · layout 4*, the seam bullet.

- **QA round 1, session 2 (JP-228, JP-216, JP-223; 2026-12-02; `plans/paperback/qa-fixes.md`).** The rows read `Youtube` and `Tiktok`, the frame's spelling (JP-228): `GALLERY_SOURCE_LABELS_PAPERBACK`, applied in `sectionVm`'s `vm.gallerySources` behind `T.name === 'Paperback' && d === 0`. The names stay literals, not slots, and `GALLERY_SOURCES`, `extUrl` and the panel's *YouTube link* labels did not move.

- **QA round 1, session 5 (JP-236, JP-233 `Media`; 2026-12-02; `plans/paperback/qa-fixes.md`).** Two seeds, layout 1 alone, each one function that `sectionVm`, `fieldSeed` and `limits.mjs` call.
  `railLabel` is `galleryCreditOf(name)` (`{name} gallery`, composed in `sectionVm` off the header's name as `copyrightOf` is, and mirrored in `fieldSeed`; a typed credit wins and does not follow the name),
  and `kicker` is `GALLERY_KICKER_PAPERBACK` (`Media`) where `GALLERY_KICKER` stays `''` at every other template and at Paperback's layout 4 (Lime's tree). **Nothing was redrawn**: the script's seat and the credit's 104 / 93 / 85 box were already
  the frame's, and only a seed fills them (the credit wraps to three lines at 1440 and two at 768 and 390, as in the frame). **The credit's cap is 25, not 18** (`limits.mjs gallery --themes=6 --designs=0`: 25 at all three widths, where the old 18 was the seed `Gallery`'s measure and failed its own `--check` at the cap),
  and the longest credit the header's own name cap can make is 14 + 8 = 22, inside it: the stored name is capped (the header's `title`, 14 at Paperback's layout 1), not the credit. The kicker's cap stays 25.

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16); layouts 3 and 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs gallery --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `railLabel` [70,–,–] → [64,–,–]; `heading` [27,15,20] → [23,15,20]; `title` [26,–,–] → [23,–,–].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** none. The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these.
- **Layout 2's were replaced by its own pass** (`plans/paperback/layout-2.md`, section 6, below): `heading` 19, `kicker` 41, and `railLabel` is no longer read there.

## Paperback · layout 2 (plans/paperback/layout-2.md, section 6, 2026-12-15)

`PaperbackGallery2` (`EncoreSection.jsx`, ahead of `Gallery`) is an own-tree block, dispatched in `Gallery`'s `if (s.v1)` after `active`, handed `{ pick, setPick, src, setSrc }` and **not** the layout-2 seam's `home` / `railSlot`, which seat six tiles counting on from `galActive` (on four seats they would draw slots 4, 5, 6, 0 and hide 2 and 3). Frame `208:64082` · `208:8856` · `208:12838` (807 / 570 / 438 tall). `PAPER2_GALLERY` holds the frame's px per width, verbatim at all three (`u(v)` in cqw of the root, `PAPER2_STAGES` names the gallery, so `vm.pad` is `0px <surplus>`). Read back off the preview: 806.76 / 570.03 / 437.97. Differences that bind:

- **White under the section above's wedge, deep on the left** (`vm.seamAbove`; `PaperbackWedge deep="left"`, 56 / 31 / 19). **With the layout-2 repertoire above, the wedge holds the foot of its blob** (`vm.blobAbove`: the section above is the repertoire at design 1, or no caller names the neighbour), section 5's own box (`PAPER2_REPERTOIRE[dev].blob`, its top measured from this section's), `blobIndigo` at 55 %. Drawn then as **one layer** the window's width, its ground the wedge's colour, cut to the slant by `clip-path` (right edge at 3 / 110 of the height) and clipped by `overflow`: a box's ground and clip snap to whole pixels, where the svg's antialiased top edge drew a pinker line through the blob at 1920.
- **Two columns at 1440 and 768** (772.86 : 545.14 and 411 : 289 `fr`, 24 / 16 apart; 49 / 26 a side), **the large photo stretched to the right column's height**, so a wrapped heading grows it. **390 is one column**: the photo (285.59 tall), 16.8, then the heading and the label on one row. No tiles at 390.
- **The large photo** is a 3 px ink keyline (an ink ground padded by the keyline, never a border), radius 28 / 24 / 20, slot 0 at rest. **Its tag** is `featureTag` (seeded `Featured reel`, not drawn when emptied; Figtree Bold on `s.onScheme[3].bg` indigo, at most half the photo's width, wrapping). **Its play disc** (indigo, a 3 px ink keyline, a 0 / 4 ink drop, a drawn white triangle) stands at 46 % of the photo's height and only **while the gallery's YouTube link is set** (`youtube` is read at layout 2 for Paperback): live, it plays the video in the photo's place where the page can embed (`s.videoEmbeds`), else it is an outbound `<a>`; on the canvas it is a picture.
- **The head** (1440, 768): `kicker` (seeded `MTV` at Paperback's design 1, `GALLERY2_PAPERBACK`, in `sectionVm` and `fieldSeed`), 6, the heading (seeded `“Mood Swing”`, the quotes typed, the same two readers), fitted to its widest word against the column less the seed label (`vm.titleWordEms` ×1.13, the layout-2 rule) and wrapping; **`View list ✕` on the right** (`viewLabel`, one field seeded per width: `View list` at 1440 and 768, `Gallery` at 390 until typed, then the same words at every width; an emptied label reads its seed again, since it is the viewer's only way in). The label takes at most a third of its row. `✕` is drawn (no loaded face holds it), read off the 1440 render.
- **Four tiles** (1440, 768): slots 1–4, fixed, a 2 × 2 grid in the large photo's keyline (radius 28 / 24, 263 / 151 tall). Live a tile is a button: it moves its photo into the large photo and turns its keyline pink (`s.onScheme[5].bg`), stops a playing video, and a second click hands the large photo back. The tile keeps its own photo.
- **The viewer** (live): `View list` opens every filled slot full screen, on the large photo's slot (else the first filled one), a sibling of the stage, never inside the `containerType` box: layout 3's recipe (focus and the page's scroll lock off a callback ref with a cleanup, Escape, the arrow keys, a click outside closes), ink at 94 %, the photo contained, pink discs for Close / previous / next and a white `n / N`. Its look is ours: no frame draws it. With no photo the label is a picture.
- **Keyboard** (live): the disc, the label and the four tiles are tab stops (`role=button`, Enter and Space) with the ink `.hv-focus` ring, 2 px at 3, round on a tile (its wrapper takes the keyline's radius) and on the disc; the viewer's controls are `<button>`s. Outside CLAUDE.md's listed keyboard exceptions (the plan's open call 8).
- **Photography**: `SEEDS.Paperback.layouts[1].gallery` is the viewer's picture, shots 1–4, 6 and 7 (the frame's five first). **The canvas draws slots 0–4** (`drawnRows`), and `PHOTO_HEAD`'s `Paperback.1.gallery.images` ledgers the rest, so `photoSlots`' `images` branch now reads `PHOTO_HEAD` as the media's tracks do: photos 6 and 7 (and 2–5 at 390) are reached by the panel and the viewer.
- **Not read at this layout**: `railLabel` (no credit line; `in: { Headliner: [1], Paperback: [0], '*': [0, 1] }`), `sourceLabel`, `backLabel`, and the caption's name (`IDENTITY_CHARS.gallery.title` is `null` at design 1).
- **Caps** (`limits.mjs gallery --themes=6 --designs=1`, then `--check` 0 failing and `--seeds` 0 over): `kicker` **41**, `heading` **19** (768 binds, two lines), `featureTag` **34**, `viewLabel` **15**. Every head field at its cap at once wraps the 768 kicker to two lines (the section 570 → 583.5); each cap is measured beside the others' seeds.
- **Ledger and proofs.** `INLINE_OFF` gains no row (`inline-probe --cat gallery` at 1440 and 768: PASS, 4 slots hit: the tag, `MTV`, the heading, `View list`); `PHOTO_HEAD` gains `Paperback.1.gallery.images` (`photo-probe` `--check`, `--blank` with 5 appended and `--drop`: PASS, slots 0–4 hit and 5–6 off); `focus-probe --prime --check`: 5 controls, 0 failing. The two-server digest against section 5's commit moved theme 6's gallery at `arch=1` alone.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 6, 2026-12-17)

`MidcenturyGallery2` / `MC2_GALLERY` (`EncoreSection.jsx`, between `PaperbackGallery2` and `Gallery`), dispatched from the same arm
as Paperback's (`if (s.paperback || s.midcentury)`) with the same `g` (`pick`, `setPick`, `src`, `setSrc`); the viewer's `view` is
the block's own state. Frames `208:23321` / `208:3854` / `208:6860`, a rust band (`SCHEMES_OF.Midcentury[1].gallery`, Scheme 5),
every ink navy.

- **The stage** is the root (`content-box`, padded by the surplus, `u(v)` in `cqw`; `'gallery'` in `MC2_STAGES`), padded 96 / 49 / 96,
  77 / 26 / 76.01, 58 / 24 / 57.18. **1440 and 768** are a grid `772.86fr 545.14fr` (`411fr 289fr`), 24 / 16 apart: the large
  photograph (a minimum 615 / 416 tall, stretched to the right column) and, beside it, the head and a 2 × 2 grid of tiles whose rows
  are `minmax(263.58 / 151.69, 1fr)`, so the column always ends on the photograph's foot. **390** is the photograph (286.02), 16.8,
  then the heading and the label on one row; no kicker, no tiles. Bare photographs: no keyline, no radius. An empty slot is a
  navy cell with the initials in cream.
- **The large photo** is slot 0 at rest and a visitor's pick live. **Its tag** is `featureTag` (seeded `Featured reel`, not drawn when
  emptied; Space Mono 11 / 9 / 9 in white on `s.onScheme[5].box1`, at most half the photo's width, wrapping). **Its play disc**
  (the same lighter rust, 84 / 72 / 59, centred at 46 % of the photo's height) is **drawn only while the gallery's `youtube` link is
  set** (user call; all three frames draw it): live it mounts the embed in the photo's place (`src === 1`, where the page embeds),
  else it is an `extLink` anchor. The mark is the video's drawn triangle.
- **The head** (1440, 768): `kicker` (seeded `MTV`) over the heading (seeded `“Mood Swing”`, League Spartan 44 / 38, fitted by
  `vm.titleWordEms` against the column less the seed label's width and gap, wrapping between words), with the label at the right.
  Seeds are `GALLERY2_MIDCENTURY`'s, read by `sectionVm` (`gal2`) and `fieldSeed`. `railLabel` does not reach this design.
- **The label** is `viewLabel`: `vm.galView[0]` (`View list`) at 1440 and 768, `[1]` (`Gallery`) at 390, a typed value at both; an
  emptied one reads its seed again, since it is the viewer's only way in. Its `✕` is a drawn cross in a span of its own (the served
  Space Mono has no `✕`), so the label's node prints the field alone. It takes at most a third of its row.
- **Four tiles** (1440, 768): slots 1–4, fixed. Live each is a button: it moves its photo into the large seat, stops a playing
  video and takes a **3 px navy ring inside** (an overlay, user call); a second click hands the large photo back.
- **The viewer** (live; no frame): every filled slot full screen, Paperback's recipe (a sibling of the stage, since the root is a
  `containerType` box; focus and scroll lock off a callback ref; Escape, ← / →, a click outside), a navy scrim, rust discs, a cream
  `n / N`. **Closing hands the focus back to the label** (`opener`, a ref). Its buttons ring in cream (`--hvRing` on the dialog);
  the stage's pressables ring in navy (`--hvRing` on the root, live alone).
- **Photos**: `SEEDS.Midcentury.layouts[1].gallery`, seven of the set's own files (the stage photograph, shot 1, the street
  doorway, the cover, shot 4, then the viewer's and the bio's, which only the viewer shows); no new file. The street file carries a
  `FOCUS` of `50% 0%`. The canvas draws slots 0–4; the others are ledgered by `PHOTO_HEAD` `Midcentury.1.gallery.images`.
- **Caps** (`limits.mjs gallery --themes=9 --designs=1`, no flag): `kicker` 32, `heading` 17 (two lines at 768), `featureTag` 29,
  `viewLabel` 12; `IDENTITY_CHARS.gallery.title` is `null` at design 1. At 768 a kicker and a label both near their caps put the
  kicker on a second line (accepted, as Paperback's).
- **Seats**: Blink sets League Spartan 2 px higher than Figma in the 44 px head at 1440 and Space Mono 1 px higher in the tag and
  the 768 head; `MC2_GALLERY`'s third numbers and the tag's `seat` are a `top` on the ink that moves no box.
- **Proofs** (2026-12-17): the plan's *Settled in section 6*.

## Headliner · layout 2 (plans/headliner/layout-2.md, section 6, 2026-12-20)

`HeadlinerGallery2` / `HL2_GALLERY` (`EncoreSection.jsx`, between `MidcenturyGallery2` and `Gallery`), dispatched from the same arm as
Paperback's and Midcentury's with the same `g` (`pick`, `setPick`, `src`, `setSrc`); the viewer's `view` is the block's own state. Frames
`208:11914` / `208:19294` / `208:24248` (1440 × 807, 768 × 570, 390 × 438), an amber band (Scheme 4), ink the frames' black (`HL2_INK`). It is
Midcentury's composition and behaviour; what follows is where it differs.

- **The stage** pads no surplus itself (`'gallery'` in `HL2_STAGES`: `vm.pad` carries it). Padded 96 / 49 / 95.61, 77 / 26 / 77, 58 / 24 / 58. The
  row is the large photograph's 615.39 / 416, a minimum; 1440 sums the head from whole line boxes (16 + 6 + 44), 768 from the stated
  percentages (13.44 + 6 + 37.81), the reverse of Midcentury's.
- **The large photograph alone has a border**: black, plain px (4 at 1440, 3 narrow), over a black ground, so no hairline of another
  colour shows round it at the canvas's 0.82. The tiles are bare. An empty seat is maroon (the frames' own ground under the tiles) with sand initials.
- **The tag and the play mark are orange with black on them.** The mark is a **square** (84 / 72 / 59, `HeadlinerPlay` in it), at 46 % of
  the photograph's height, **drawn only while the `youtube` link is set** (user call; all three frames draw it). Its focus ring is sand, since
  it lies on a photograph; every other pressable rings in black.
- **The head**: `MTV` in maroon (`s.onScheme[3].bg`, 5.85:1), the heading in black Anton 44 / 38 / 20, `View list` and a drawn `✕`
  (`HeadlinerGlyph name="close"`: Anton has none). At 768 the seed fits one line with 10 px to spare beside the label, and **a longer heading takes a second** (user call).
- **A picked tile wears the large photograph's black border inside** (user call): the width's own 4 or 3 px, an overlay. **An empty tile takes
  no press** (Midcentury's and Paperback's do, and put the initials in the large seat).
- **The viewer**: black at 94 %, orange square buttons with black marks, a sand `n / N` in Anton; focus goes back to the label on closing.
- **Photos**: `SEEDS.Headliner.layouts[1].gallery`, seven: `headliner2-stage`, the mirror, the guitar, `headliner-cover`, `headliner2-dressing`, then the
  street (`headliner-hero`) and `headliner2-portrait`, which only the viewer shows (user call). Slots 5 and 6 are ledgered by `PHOTO_HEAD`.
- **Two vm keys of its own**, matched by file so a reordered list keeps them: **`vm.galTilePos`** (each tile's crop: the guitar's `18% 0%` at 1440,
  where the `FOCUS` row's 42 % is the bio's tall seat; `imagesPos` otherwise, and for the large photo) and **`vm.galTrim`** (the cover, whose top row and
  right column are white: drawn at `scale(1.02)`, past the box). The viewer shows files whole, so the cover's white edge shows there.
- **Seeds** are `COPY2.gallery`'s, all three templates' (`copy2`, `gal2` in `sectionVm`, which now resolves above the heading line).
- **Caps** (`limits.mjs gallery --themes=7 --designs=1 --extra-lines=heading`; the flag is the second line at 768): `kicker` 45, `heading` 22,
  `featureTag` 36, `viewLabel` 17; `IDENTITY_CHARS.gallery.title` is `null` at design 1. `railLabel` reaches no Headliner layout.

## Backline · layout 2 (plans/backline/layout-2.md, section 6, 2026-12-22)

`BacklineGallery2` / `BL2_GALLERY` (`EncoreSection.jsx`, between `HeadlinerGallery2` and `Gallery`), dispatched from the same arm as the other three with the
same `g` (`pick`, `setPick`, `src`, `setSrc`); the viewer's `view` is the block's own state. Frames `208:51126` / `208:50032` / `208:58206` (1440 × 890,
768 × 570, 390 × 438), dark olive (Scheme 6) under a torn khaki head. It is Headliner's composition and behaviour; what follows is where it differs.

- **The heading** is fitted to its longest unbroken run (`vm.titleWordEms`) in the room its label leaves. **Han, kana and Hangul wrap at full size** (`unbrokenRuns`; user call, the sweep, 2026-12-23), so a Japanese heading takes more lines and the band grows (at the cap 19: 2 / 4 / 2 lines; the 768 tiles give up the height).
- **The stage** is this pass's: the root bleeds through the surplus (`'gallery'` in `BL2_STAGES`), under grain and `BacklineSeam`. Padded 179 / 49 / 95.61, 77 / 26 / 77,
  58 / 24 / 58; the row is the large card's 615.39 / 416, a minimum (user call). With no tear (a dark-olive neighbour) the paddings stay.
- **Every photograph is in a white card** (10 / 8.6 / 7 px) with the video's soft shadow (30 % on the large one, 25 % on the tiles). Each tile has **an opaque khaki strip of tape** across its top
  edge, −4°, a plain rectangle (86 × 24, 74 × 21): not `BacklineTape`, whose ends are torn. It takes no pointer, so a click on it is the tile's.
- **The tag and the play are mustard**: `featureTag` in black on one line (the 768 import breaks it out of its own box), and a round play (84 / 72 / 59) at 46 % of the photograph's
  height, **drawn only while the `youtube` link is set** (user call; all three frames draw it).
- **The head**: `MTV` in mustard, the heading in the wide typewriter face, lower-cased by CSS (seeded `“Mood swing”`), `View list` and a drawn `✕`. The heading may take
  two lines at 768, the frame's own two (user call). 390 has no small line and no tiles.
- **No tile is marked at rest; a visitor's pick turns its white card mustard** (user call; 6.4:1 on the olive), and a second press puts it back. An empty tile takes no press.
- **The ring is cream** (`--hvRing` on the root, live alone, and on the dialog): 11.2:1 on the olive, where ink is 1.3:1. On the play disc it lies on the photograph.
- **The viewer**: near-black olive at 95 %, round mustard buttons with ink marks, a cream `n / N` in the typewriter face; focus goes back to the label on closing.
- **An empty seat** is the band's own olive inside its white card, with cream initials.
- **Photos**: `SEEDS.Backline.layouts[1].gallery`, seven: `backline2-sunset`, `-overcast`, `-lounge`, `-studio`, `-session`, then `-wall` and `-hills`, which only the viewer shows (user call).
  A centred cover is the frames' crop at every width. `-lounge` and `-overcast` carry a `FOCUS` of `50% 0%`, which acts only in the large seat a pick moves them to. Slots 5 and 6 are ledgered by `PHOTO_HEAD`.
- **Caps** (`limits.mjs gallery --themes=8 --designs=1 --upright`): `kicker` 36, `heading` 19 (two lines at 768), `featureTag` 26 (390 binds), `viewLabel` 13 (768 binds);
  `IDENTITY_CHARS.gallery.title` is `null` at design 1. `railLabel` reaches layout 1 alone.

## Lattice · layout 2 (plans/lattice/layout-2.md, section 6, 2026-12-24)

`LatticeGallery2` / `LT2_GALLERY` (`EncoreSection.jsx`, between `BacklineGallery2` and `Gallery`), dispatched from the same arm as the other four with the same `g`; the viewer's `view` is the block's own state.
Frames `208:4802` / `208:9877` / `208:13772` (1440 × 807, 768 × 570, 390 × 438). It is Backline's composition and behaviour; what follows is where it differs.

- **The ground** is one flat orange band (Scheme 5, `#ED6D40`) at every width, straight at both ends, all in its near-black. `'gallery'` joins `LT2_STAGES`. Padded 96 / 49, 77 / 26, 58 / 24; the row is the large photograph's 615 / 416 and the
  390 photograph 285.19, all minimums. No card, tape, tilt or shadow.
- **Corners** follow the frames (user call): the large photograph is round 20 at 1440 and square at 768 and 390; the tiles are round 20 at both widths they are drawn at.
- **The tag** is the lighter orange (`box1`, `#F07F57`) with white type, as drawn: 2.67:1. It takes at most half the photograph's width, wrapping past it.
- **The play is a white square** (84 / 72 / 59, radius 2, the video's), at 46 % of the photograph's height, **drawn only while the `youtube` link is set** (user call; all three frames draw it).
- **The head**: `MTV`, the heading in capitals by CSS, `View list` (`Gallery` at 390) and a drawn `✕` (`close` in `latticeArt.jsx`, off the frame's own outline). The label takes at most a third of its row, and the heading is fitted
  (`vm.titleWordEms`) to what that leaves; Han, kana and Hangul wrap at full size (`unbrokenRuns`), so a long Japanese heading makes the band taller. 390 has no small line and no tiles.
- **No tile is marked at rest; a visitor's pick wears a near-black ring inside with a 2 px pale line within it** (user calls, 2026-12-24 and, for the pale line, the sweep, 2026-12-28; the ring 4 px at 1440, 3 at 768, `P.ring` and `P.line`, following the corners), and a second press puts it back. It is 6.2:1 on the orange, but **a median of 1.2 to 1.7:1 against the sample
  photographs' own dark edges**, so alone it read as a dark rim; the pale line is what tells it there. An empty tile takes no press.
- **The keyboard ring** is near-black on the orange (`--hvRing` on the root, live alone) and pale on the play square, which lies on a photograph, and in the viewer.
- **The viewer**: near-black at 95 %, square pale buttons with near-black marks, a pale `n / N` in the mono; focus goes back to the label on closing. It steps through every filled slot, seven at most. As in the other viewers, Tab past its last button goes on
  to the page behind.
- **An empty seat** is near-black with pale initials, lifted clear of the play square while that stands.
- **An address that is not YouTube's** opens in a new tab from the same square, named `Open the video` for a screen reader.
- **Photos**: `SEEDS.Lattice.layouts[1].gallery`, the frame's five seats from layout 1's four files (user call): bio, bio, hero, portrait, alt, so the large photograph and the first tile are one picture. A centred cover is the frames' crop at every
  width; no crop key. Slots 5 and 6 are ledgered by `PHOTO_HEAD`.
- **Caps** (`limits.mjs gallery --themes=5 --designs=1 --upright`): `kicker` 25 (768 binds), `heading` 18 (two lines at 768; one line at 1440 and 390 holds 19), `featureTag` 23 (390 binds), `viewLabel` 10 (768 binds);
  `IDENTITY_CHARS.gallery.title` is `null` at design 1. `railLabel` reaches layout 1 alone. `kicker` is one key with layout 1's numbered label.
- **Proofs**: `inline-probe` 4 slots, `photo-probe` 5 slots (`--check`, `--blank` with 5 appended, `--drop`), `focus-probe --prime` 5 controls, a width each; all PASS.

## Paperback · layout 3 (plans/paperback/layout-3.md, section 6, 2026-12-29)

`PaperbackGallery3` (`EncoreSection.jsx`, after `PaperbackGallery2`) is an own-tree block, dispatched in `Gallery` just ahead of the shared `if (s.v2)`, handed `{ pick, setPick }`; its numbers are `PAPER3_GALLERY`. The theme's yellow, a wedge head deep on the right, seven tiles at 1440 and 768 and four at 390.

- **`seats[n - 1]` is the mosaic for `n` photos** (user call). Live, the filled slots close every gap and the section shortens; the canvas always draws the frame's seats, so an empty one can be clicked. Each row of `seats` must cover its grid exactly: check a changed one for holes and overlaps at that width.
- **A tile is a button when live** and opens `PaperbackViewer` on its photo (shared with layout 2; a sibling of the stage, never inside it). `pick` is the open slot, -1 shut. The tile that opened it takes the focus back, whichever photo the visitor ended on, since a phone has no tile for photos 5 to 7.
- **The count** is the photos the gallery holds, `data-markup`, and `countLabel` the word after it. Its seed follows the count (`galleryCountOf`, read by `sectionVm` and `fieldSeed`), so it is not in `COPY3`.
- **The seal** is `PaperbackSeal3` in Bold with its own words (`vm.galRing`). `badgeMode` is folded for this gallery as for the header and the bio, and no other gallery reads it.
- **`P3_GALLERY_POS` (`50% 22%`, `EncoreBuilder.jsx`)** crops the sample photos, through `vm.imagesPos`; an artist's own stays centred. Do not add `FOCUS` rows for these files: they stand in other layouts.
- No `PHOTO_OFF` or `PHOTO_HEAD` row. `photo-probe` can fail a slot on "the dialog frames null", a timing fault: a copy that waits 700 ms after the click passes.
- **The crop frame on the Mobile tab is the tall tile's**, larger than the wide one by under 1 % (`photoAspectOf` takes the largest).
