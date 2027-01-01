# The events map — working notes

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

## The real map (user call, 2026-11-09) — read this first

The map is **a place and a reach**: a town picked from a lookup of real places and a radius in
miles. It replaces the Manchester raster, the five fixed pins and the free-text coverage.
Where an older paragraph below disagrees, this section wins; the superseded points are listed at the end.

- **Data.** `c.place` is `{ name, region, country, cc, lat, lon }` (`FIELDS.map.place`, type `place`,
  all four layouts), stored whole from a pick; `c.miles` is a whole number 5–500 (`type: 'miles'`).
  Absent keys seed Manchester, UK and **120** (`MAP_PLACE`, `MAP_MILES`; `mapPlaceOf` / `mapMilesOf`
  resolve them and reject a stored place with no usable coordinates). Neither is typed copy, so
  neither is an inline slot, and `clampContent` skips both (`NO_CLAMP`).
- **The lookup is Photon** (`photon.komoot.io`, OpenStreetMap, keyless, fair use), in `PlaceField`
  (`EncoreBuilder.jsx`): 250 ms debounce, `AbortController`, two characters or more, `osm_tag=place`, results
  kept to city / town / village-class places and de-duplicated by name, region and country. **Not Nominatim**:
  its policy forbids search-as-you-type. A failed lookup says so and leaves the current place alone.
  It is the builder's second network request, after the video title lookup.
- **The picture is MapLibre GL over OpenFreeMap's `positron` style** (`RealMap.jsx`, a leaf module and
  `EncoreSection`'s one library import besides lucide; it owns the effects, the section still has none).
  `interactive: false`: the view is fixed, framed once with `jumpTo`, and re-framed when its box resizes (the
  ResizeObserver is the element's own window's, since the published tab is another window).
  `mapZoomFor(lat, miles, radiusPx)` in `data.js` is the Web-Mercator zoom at which `miles` spans `radiusPx`.
  **The outer ring is the radius**: RealMap is given the outer ring's share of the viewport the section already draws
  (`ringW[0] / 100`, or `rings[0].d / vw` in Retro's layout 3 block), so the three rings, their dress and their
  clip are unchanged and only the picture under them is real. Layout 1 draws no rings, so it gets one dashed
  ring and a centre dot (`GeoMark`, `GEO_FRAC` of the viewport's shorter side, `fit="min"`).
- **Ring labels are computed from the rings**, not typed: `miLabel(s, ringShare)` is `vm.mapMiles` times the ring's
  share of the outer one, so a label never disagrees with the picture. `FIELDS.map.radius` and `rings` are gone.
- **Opt-in per caller.** `sectionVm({ realMap: true })` sets `vm.mapGeo = { lat, lon, miles }`; the canvas
  (`makeVm`) and `PublishedPage` pass it, the layout picker's thumbnails and the setup modal's cards do not
  (they mount every layout, and a WebGL context apiece is too many), and the harness takes `&map=1`. Without
  it `mapGeo` is null and the section draws the seeded raster, pins and zoom buttons exactly as before.
  So `vm.pins`, `gig.pin` and `PINS` stay: they are the stand-in's.
- **The raster is also the fallback**: no WebGL, a style error or no `idle` within 12 s drops the canvas and
  paints `mapSrc` / `mapRadialSrc` in the same layer (the layer's tint and blend are on RealMap's own span).
- **No pins, no zoom buttons on the live map** (the five zoom blocks are gated `!s.mapGeo`; the pin lists are
  skipped). Rows still light on a click, live. The gig list, ticker and stat wall are text beside the map.
- **Attribution** is OpenFreeMap's licence: a static line drawn by RealMap (`attributionControl: false`, since the
  built-in one is a live node with a toggle button), its links clickable only when `live`.
- **Derived copy.** `vm.mapRadius` is `mapRadiusText(d, miles)`: layout 1 "N mile radius", layout 2 "N mi", layout 3
  "N mi radius". The seeds of `heading` (layouts 1 and 2), `base`, `terms` and the stat wall's Radius and Base cells
  follow the place and radius (`mapHeadingSeed`, `mapBaseSeed`, `mapTermsSeed`, `mapStatsSeed`, `mapBaseStat`),
  in `sectionVm` **and** `fieldSeed`'s chain and `repeaterRows` alike, each cut to its cap with an ellipsis.
  An artist who types over one keeps their copy. "N pins" in the layout-2 and layout-3 lines reads "N gigs"
  on the live map (the stand-in keeps "pins").
- **Reverses JP-096.** Layout 2's *Based in* value is `vm.mapHome`, the place as "Manchester, UK" (`mapBaseStat`),
  not the header's Location. The country code is deliberate: a bare "Manchester" is the same text as a gig's
  city, and a canvas click cannot tell the two apart (the Retro layout-2 probe failed on it).
- **Reverses JP-105.** One radius prints at every layout; layout 1's "12 mile radius" is "120 mile radius" at the seed.
- **Named, not fixed.** The form's third promise ("Covers 120 mi from Manchester") is the form's own seed and does
  not follow the map. The published tab draws the map from the opener's `requestAnimationFrame`; whether tiles
  finish painting while the builder tab is hidden has been tested only in an automation browser that never hides it.
  The single-file `index.html` and `published.html` were not rebuilt (CLAUDE.md, *Commands*).

**Superseded by the above:** the pin / row pairing's pin half, `PINS.length` as the page size's rationale (it
stays 5 for the stand-in), the zoom controls, layout 3's `[base, "N pins", radius]` line, the `radius`, `rings`
and `base` field paragraphs, JP-105's seeds and JP-096's home value.

- **The events map pages and pairs, in the published tab only.** Layout 1's gig list is the
  artist's (`FIELDS.map.gigs`, above), so nothing about it can stay a fixed five. The pager is
  **derived** from the list the way the repertoire's is, `PAGES` is gone, and it is **not
  rendered at one page** — with the seeded five gigs the reference picture therefore carries no
  pager at all, which is the intended diff, not a regression. `perPage` is `vm.gigPage`, which is
  `PINS.length`: one page of gigs is exactly one set of distinct pin positions, so the two counts
  move together and a page never lights the same dot twice. Each gig carries the `pin` it lights
  (`PINS[i % PINS.length]`, paired in `sectionVm` — `EncoreSection` does no maths), and the tile
  draws a pin per gig **on the current page**, so the map follows the pager. `sel` starts at
  **-1** for the reason `cur` and `pick` do, and it indexes the **whole** list rather than the
  page, so paging away from a lit gig and back finds it lit. Clicking a row *or* its pin toggles
  the pairing — **click on both sides, never hover**: a phone has no hover, a `<div>` is not
  focusable, and a `mouseleave` reset would wipe a pin click the moment the pointer crossed a
  row. The row's tickets link does not fight that: it is `target="_blank"`, so one click both
  opens the tab and lights the pin. An **empty link leaves the row a picture** — the Soundcloud
  rule, not the gallery's hide-the-row rule, because a gig is a show the artist is playing, not
  a tile promising somewhere to go. The hue is computed over the whole list in `sectionVm`, or a
  gig would change colour as the pager turned. **Everything in this paragraph from "Clicking a
  row *or* its pin" on is layout 1's**: layout 2 is a featured gig beside the rest of the page,
  and it shares the seam whole rather than growing one — the same `page` over the same
  `gigPage`, so its map draws the same one-pin-per-gig-on-the-page and cannot collide either;
  the same `sel` over the whole list, except that there it names the gig the **panel features**
  rather than the row that lights, so it is **picked, not toggled** (a featured panel always
  holds one, and there is nothing to toggle back to). Its list is the page **minus** that gig,
  which is where the frame's own "Other upcoming · 4" comes from, and `feat` falls back to the
  page's first gig whenever `sel` is off-page — the canvas, the -1 start and a gig deleted under
  the visitor, all in one test. Its pager takes the wide `pageWindow` except at 390; under Lime,
  Grunge, Editorial and Pop it takes the compact one at every width, layout 1's map recipe, and their
  map draws the same screened raster on Retro's own dark plate (Editorial's and Pop's frames too:
  each viewport states no fill, and the render samples the plate). No Pop master draws a pager, so
  Pop's wears the repertoire's layout-2 dress (`frame.lime`, the one pager its page draws on
  Scheme 1) rather than `Pager`'s Pop arm, which is layout 1's Scheme 6 seat. **Layout 3 is layout 1's lit row and layout 2's featured panel
  in one control**: its rows light *and* the panel beside them features, on the same `sel`, so
  nothing is removed from the page the way layout 2 removes the featured gig from its list — and
  the lit row is **not drawn at one row**, which is exactly the 390 canvas, where a page is one
  gig. It is also the only layout with a **filter**: a chip row derived from the gigs' own
  cities (`vm.gigChips`, one chip per distinct city with its count, behind an All and not built
  below two cities), because the frame's own Upcoming/Past chips were a status nothing here could
  know when they were chosen (JP-047). The chips stay cities. Its date disc prints the frames'
  third line, the weekday (JP-069, user call, 2026-09-29), as `vm.gigs[].weekday`, derived and
  never typed. **Each row carries the frames' Upcoming / Past pill on the published tab alone**
  (JP-106, user call, 2026-10-06): `vm.gigs[].status`, `'upcoming' | 'past' | ''`, is
  `gigStatus()` in `data.js` off the same `gigStamp()` the weekday reads, against `today`, which
  `sectionVm` honours only when live (the calendar's rule). So the canvas, a picture with no date,
  draws no pill, and nor does a row whose date names no day (no year, a two-digit one, 31 Jun).
  A gig dated today is upcoming, today being the tab's UTC date, as the calendar's is. The two words are literals (`vm.gigStatus`, `cased()`), since
  no ticket asks for a field. The pill sits between the lines and *Tickets →* at the wide widths
  (stacked over it in a centred column on the 768 lit row, the master's own), and on the right
  of the 390 row's second line, which it now draws for an unlinked gig too: the 390 row is the
  frame's 123 where it was 84. Idle it is unfilled in the row's ink, ringed in its hairline; on
  the lit row it is the lit row turned round (Pop's rings in the lit row's own violet, since its
  lit row is a nested Scheme 3 pill on the Scheme 4 band). `GIGS` seeds `year: '2031'` (2025's calendar, so the
  discs keep the frames' weekdays), so every seeded row reads *Upcoming* until 2031. That filter is the one thing in this section that can break the
  one-pin-per-gig-on-a-page rule: it punches holes in the indices, so a filtered page of six or
  more can seat two gigs on the same `PINS[i % 5]`. Pairing the dot with the row's place on the
  *page* would close it and pin every gig to dot 0 at 390, where a page is one gig, so the edge
  is named rather than fixed. `perPage` is `gigPage` at both wide widths and **1** at 390, where
  the master draws one row over a two-arrow pager. A gig's `link` reaches all three: layout 1's
  whole row, layout 2's ↗ and Venue Link pill (beside which its Get Directions pill takes
  `vm.gigs[].directions`, a Google Maps route composed from the venue and city), layout 3's
  Tickets → column — and layout 3 drops
  the frame's second `↗` beside the venue, the same address marked twice (re-asked by JP-106 and
  kept, 2026-10-06: a recorded drop of its own, not JP-047's). An empty or refused
  `link` draws **no ↗ and no Tickets →, on either surface** (JP-045, user call, 2026-09-24):
  they read `vm.gigs[].url`, which is resolved on both, never `extLink()`, which is null on the
  whole canvas — so the canvas no longer promises a link the published row cannot keep. That is
  the gallery's hide-the-row rule for an affordance; layout 1's row and layout 4's ticker have
  no mark of their own and stay pictures. **Layouts 2 and 3
  share the frame's four claims as fields** (JP-040, PO call, 2026-09-21; layout 2's fit had
  dropped them and layout 3's QA re-seated them): `status` is the panel's tab and `updated` the
  note beside it, `rings` labels each ring's right edge at the midline (layout 4 too), and
  `expand` is the foot's link on the featured gig's `directions` — a span on the canvas and
  where there is no route, and in layout 2 the travel card's Get Directions a second time, as
  the frame offers both. Layout 2 drew `status` as the chip on every gig row and as the panel's tab,
  with the row's own hour moved into the meta line; **it draws neither any more** (user call,
  2026-10-14, every template): the rows end at the meta line (the hour stays there), the panel's
  head row is the `updated` note alone, and `status` is a layout-3 field again (`in: [2]`).
  Each drops when emptied. Layout 2's
  Lime block (Grunge's, Editorial's and Pop's too, widened) reads layout 3's `zoom`; Retro's layout 2 draws no zoom controls. **Layout 4 is the
  pager alone**: its whole gig list is one ticker (mustard under Retro, an olive `s.box1`
  capsule in a `s.stroke1` hairline under Lime, `#1A1A1A` in a 1px `#FF0000` ring with red
  numerals under Grunge, `#FFF9F2` dashed 7, 7 in terracotta at radius 10 under Editorial, whose
  card and stat cells are dashed too and whose numerals are terracotta, and Scheme 5's teal
  `box/1` in a 4px violet ring at radius 50 under Pop, its arrows the lines' violet where the
  frame binds yellow — a user call, 2026-10-08 — whose four stat cells stand on Schemes 6 / 2 /
  3 / 4 by index, each lettered in its own `text/2`) at a `perPage` of **1**, so `page` is
  the only list state it reads — `sel` reaches nothing there, the way the testimonials' `cur`
  reaches nothing in their wall; its other state is layout 3's `zoom`, on the same radial
  raster, ring labels and zoom controls (QA, 2026-09-15) — and the arrows **wrap** at both ends
  rather than clamping, the media player's rule. It is also the one layout that draws raw `vm.pins` *and* has a list to pair
  with: all five seats are on the map and the gig on show lights the one it was paired with, by
  identity (`vm.gigs[].pin` and `vm.pins` are the same five objects), so one gig to a page means
  the one-pin-per-gig rule holds by construction and the filter's edge above cannot arise. The
  dots carry no handler — five seats over any number of gigs means a dot does not name one — the
  ticker's own text block is the gig's `link` where it has one (layout 1's empty-link rule
  again), and at one gig the ticker stands **without its arrows** and is gone at none (JP-080).
  **The stat wall beside the map is the artist's** (JP-077 · JP-078 · JP-082, user call,
  2026-09-29, reversing the fit's two derivations the way JP-065 did at layout 3):
  `FIELDS.map.stats`, `{ label, value, sub }` per card, at most four and two to a row, seeded
  `MAP_STATS_4` with the frame's RADIUS 120 / CITIES 21 / GIGS YTD 48 / BASE Manchester, UK
  verbatim. Each part drops alone when emptied and a blank row is dropped, so no card is an
  empty box. `radius`, `base` and `terms` no longer reach layout 4 (and `base` reads layouts 1
  and 3 alone since JP-096, below). The map viewport has no height
  of its own and stretches to the wall at desktop, so there the wall's grid holds two rows at the
  cell's minimum whatever it lists. That is a floor on the grid, not on the viewport: the
  seeded wall renders under the frame's 555 × 0.82, so a viewport floor lifted every seeded page.
  **A card's value is fitted to its widest word** under Lime, Grunge, Editorial and Pop (JP-110,
  user call, 2026-10-06; Pop since its layout-4 map, 2026-10-08, the gate `vm.limeTree`):
  `vm.mapStats[].wordEms` is `navFace` over the value, per row (the quotes'
  `wordEms`), the cell is an `inline-size` container, and the size is
  `faced(min(token, 100cqi / wordEms))`, so a city wraps between words and never inside one.
  There is no floor (the user's call): *Wolverhampton* sets 12.5 in Editorial's 119 cell at 390.
  `overflowWrap: 'anywhere'` stays as the last resort. Retro's half (Retro alone now) keeps the
  flat numeral, and Gloock's and Titan's seeds set *MANCHESTER, / UK* where their 390 frames
  break MANCHEST / ER. Its section stands on the
  page ground, so the root's `darkMap` flag stays layout 1's.
- **Three small labels are gone** (user call, 2026-11-12, the testimonials' and pricing's removals' shape).
  Layout 1's "Shows/coverage" eyebrow over the heading (every template, both bodies), layout 2's
  "Other upcoming · N" over the secondary gig list, and layout 3's "Gigs & travel" eyebrow over the heading are no
  longer drawn; each head or list is the content alone, with no empty row or gap. `FIELDS.map.kicker` is now
  `in: [1]` (layout 2's *Travel radius* alone) and `FIELDS.map.listLabel` `in: [0]` (layout 1's *Upcoming gigs · N*
  alone); both seed from their `d` (`mapKickerSeed`, `mapListLabelSeed` and the other layouts' seeds are deleted),
  and a stored value at a layout that no longer reads it is never drawn. `listLabel` (JP-090) is uncased, wraps inside a
  word once typed longer than its seed, takes its `· N` with it when emptied (under Grunge the row's rule too) and
  prints as two text nodes, `"<label> · "` and the count (a third node moved its width 0.1px under Lime and Grunge).
- **Layout 1's two cards are one size side by side** (user call, 2026-11-12). At desktop the map tile (map plate and
  the *Based in* foot) and the gig panel have the same outer width and height, top and bottom edges aligned: both
  columns are `1fr` with `alignItems: stretch` (Retro was `1fr 1.15fr` and `start`; Editorial's frame columns
  `633.43fr 658.57fr` and its tilted panel's rotated-box margin are gone at desktop), and Retro's map plate keeps its
  4 / 3.1 ratio as a flex floor (`flex: 1 0 auto`) and grows into the cell. The panel's spare height falls under its rows.
  Editorial's panel keeps its 1° tilt, so its rotated box swings about ±5px past the tile's; its layout box is equal.
  Tablet and mobile stack the two cards, unchanged.
- **Layout 2's travel card and list are the artist's too** (JP-095 (b) · JP-096, user call,
  2026-10-01), on every template, both bodies.
  - **One key is layout 2's alone now.** The eyebrow, *Travel radius*, is `kicker`, `in: [1]`.
    (The list's *Other upcoming · N* was removed 2026-11-12, above.)
  - **Nine keys are new, all `in: [1]`.** Over and under the two values sit `homeLabel` *Based in*,
    `homeCaption` *Home location*, `venueLabel` *Willing to travel to* and `venueCaption` *Venue
    location*. The stat row's labels are `radiusLabel`, `travelTimeLabel` and `feeLabel`; an
    emptied one leaves its value standing alone, and the cell still goes with its value. Each is
    the frame's own text (`964:64613`'s layer names), uncased, and not drawn when emptied.
  - **The pills.** `venueCta` *Venue Link* and `routeCta` *Get Directions* read their seed again
    when emptied (`messageLabel`'s rule). **Venue Link is not drawn on the published page (or in Preview) while the featured gig
    has no tickets link** (JP-302, 2026-12-23, every template: `venueLinkShown` in `EncoreSection`, JP-162's rule), since it was a
    filled button that did nothing; the canvas always draws it, so its label can be edited, and the field's hint says so. Featuring a
    linked gig brings it back. Alone, Get Directions takes the row under the first six templates, at the pill's own height. Get Directions wraps freely.
    Venue Link wraps only once typed longer than its seed (`vm.mapVenueCtaWraps`): Lime's 768 frame
    overlaps the seed's text with the disc, the fit runs the one-line label 1px into the gap, and a
    label free to wrap breaks there onto two lines. Under Editorial both pills are
    `min-width: fit-content` rather than `auto` over `nowrap`, so the 768 row still wraps them
    whole while a long label takes the row and wraps inside it.
  - **The home value is the header's `location`**, the frame's own *Manchester, UK*. It reverses
    Retro's fit, which dropped the frame's *Based in* label because `base`'s copy said it already
    (`../plans/retro/layout-2.md:608`). So `base` reads layouts 1 and 3 alone, and its hint sends
    the artist to the header. An emptied Location drops the home column and the connector with
    it (the bio ID card's `since` rule), and leaves the venue column alone in the row.
  - **Named, not fixed.**
    - A long single-word Location keeps `base`'s old style, so it does not break. At 390 a
      53-character word runs past its 119 column, over the connector and the venue column, on
      every template, and under Editorial 136px past the section (clipped, no page scroll).
      Breaking inside the word would split Editorial's seeded *MANCHESTER,* at 768, which already
      runs past its 105 column. The frame runs *Manchester, UK* past it too (129 in 105).
    - Lime's 13px body face wraps *Willing to travel to* onto two lines at 768.
    - Under Editorial and Pop the venue city keeps the frames' Body/MD, where Lime and Grunge
      normalise it to Display/List: both display faces break the uppercase *MANCHESTER* inside
      the word in the 768 column's 105. Both wrap the pill row there too, so Get Directions
      stands on its own line under Venue Link.
    - The unfiled seats on the tester's screenshot: the h2 (*Venue Distance*), the chip (*●
      Confirmed*, JP-060), the featured venue (the frame features its third gig) and *100 mi*
      (`MAP_RADIUS`; seeded *120 mi* since JP-124, below).
- **The coverage seeds per layout** (JP-105, user call, 2026-10-06). `radius` reads layouts 1–3.
  Its absent key resolves through `mapRadiusSeed(d)` in `data.js`, which `sectionVm` and
  `EditPanel`'s chain both call (`formBtnSeed()`'s shape; the chain's arm is gated on `map`).
  Layout 3's line under the map, `[base, "N pins", radius]` joined by ` · `, seeds its frames'
  *120 mi radius* (`MAP_RADIUS_3`), the outermost ring's. All twelve masters (Retro, Lime, Grunge
  and Editorial at 1440, 768 and 390) read "UK · 8 pins · 120 mi radius". Layout 2's Max travel
  seeds *120 mi* (`MAP_RADIUS_2`; JP-124, user call, 2026-10-09). Its frame's cell types *100
  mi* (`I986:17577;861:11188`), but its data bar and rings say 120, and so do the header's place
  card (`PLACE_BODY`), the line under the map (`MAP_TERMS`) and the form's third promise on the
  same page, so the 100 went to the designer. *12 mile radius* filled the 768 cell's third to
  4px of *~2 hrs*, and wrapped in Retro's narrower 88.66. Layout 1 keeps `MAP_RADIUS`, *12 mile
  radius*, since its frame prints *12 Mile Radius* beside its heading. A page shows the map at
  one layout, so a seeded page still claims one coverage. `base` keeps *Based in Manchester* at
  layout 3, where the frames print *UK* (Retro's fit seated it in this line,
  `../plans/retro/layout-3.md:959`). So the 768 line still wraps to two lines under every
  template, as it did before (the layout-3 fits' named diff, Retro's through Lime and Grunge).
- **Character caps** (`plans/char-limits.md`, *Session 8*, 2026-10-13; the user's calls of
  session 1, unchanged). Every text key has a `chars` spec, and both repeaters have `cols`. The
  decisions that are this section's own:
  - **A gig's city, time, month and day are one budget** wherever they share a line: the meta line
    (*city · time* at layouts 1 and 3, *city · MONTH · time* in layout 2's list), layout 2's
    when-chip and layout 4's ticker (*city · MON DD · time*). Their caps are a joint split, not
    each column read beside the others' seeds:
    - the date parts take a date's width: the month up to 9, the day up to 5;
    - the time takes up to 13 (*9pm till late*);
    - the city takes the rest, never under its floor of 13 (*Lake District*);
    - then the time, the month and the day give way.

    Layout 2's list line is full at the seeds at 768. So there the time is 5 (*22:00*), the month
    3–5 and the city 13–14. The user may trade that for decision 6's ellipsis. A cap change to
    any of the four is re-checked jointly (the session's `joint8.mjs`, every column at its cap at
    once).
  - **The venue has a line of its own** at every layout, so it is capped alone. At layout 2 the
    panel features row 0 and the list prints the others, so a probe of a gig column writes rows 0
    and 1 there (`rowsAt` in `scripts/limits.mjs`).
  - **The month and day are read as dates**, not prose: month names, and digit-led days.
    - Layout 1's stamp holds a 5-character month under Lime, Grunge and Editorial (*SEPT*, not
      *SEPTEMBER*). Retro's holds 7 and Pop's 9, and layout 3's disc 11–12.
    - A day longer than two digits prints, but `gigStamp` reads no weekday or status from it.
      The cap is fit, not validation, and `GigsField`'s layout-3 warning is what says so.
    - **What is typed is filtered** (QA, 2026-11-09 · 2026-11-11): `gigPart(col, raw, prev, row)` in `data.js`,
      in the panel's `GigsField.setAt` and the inline box alike. Day and year keep digits (two and four);
      the month is letters and a point, and only while it starts a month's name (`Ju`, `Sept`, `July`);
      a refused key leaves the box as it was, and deleting is always allowed so a month stored before
      can be cleared. Stored copy is not touched and the page still prints it as it stands.
      **Pass 2 (QA 1amvuf5xxq2, 2026-11-12):** "deleting" is `prev` with one run taken out (`isCut`), not
      "shorter than `prev`": select-all over the seeded `Jul` and typing `x` reports `x`, shorter, and
      skipped the filter (as did `9` over `12`, then `99`). The day also has to stay a possible 1–31
      (`3`, `31`; never `32` or `99`), a letter typed over a selection is refused rather than emptying
      the box, and the inline box filters the month and day too (the year has no canvas slot). The panel's date note (`gigDateNote`) now reads at
      every layout — a year of one to three digits or before 1900, or a month and day that name no day —
      since every layout prints the month and day on the disc; layout 3's line adds the weekday / pill.
      **Pass 3 (QA 1amvuf5xxq2, 2026-11-13):** `gigPart(col, raw, prev, row)` also takes the gig's other two
      boxes and refuses a keystroke that makes a date no day (`fitsRow`): day 31 against Feb or Jun, Feb
      against a typed 31, and a whole year that leaves Feb 29 on a non-leap year or is before 1900. A change is
      *refused*, never clamped, so editing one box does not rewrite another. With no year (or a part-typed
      one) the check assumes a leap year, so Feb 29 stays typeable until a year says otherwise. **`201` cannot
      be refused per keystroke** (it heads 2010–2019): the panel's year box takes it while it has focus and, on
      leaving, gives back the last whole year (`GigsField`'s `lastYear`, `settleYear`); an emptied year is
      left alone. The canvas has no year slot (the year is printed nowhere), so the inline box needs no revert;
      it passes the row for the month and day only. Stored values from before the rule still print and show
      `gigDateNote`; deleting is always allowed, so they can be cleared. `inline-probe`'s gig month sentinel is
      `Aug`, not `Sep`, because Sep is refused against a seeded 31st.
      **Pass 4 (QA 1amvuf5xxq2, 2026-11-17):** a lone day `0` heads `05`, so it cannot be refused per keystroke and
      was stored (`FEB 0`). It settles on leaving the box, as the year does: `GigsField`'s `lastDay` / `settleDay`
      and the inline box's blur and Enter (`closeSettled`) give back the last real day (`gigDayOk`, 1–31) the box
      held, or empty it. `00` was already refused. A stored `0` from before clears on the next focus and blur.
  - **`rings` is a ',' list of 3 at most**: the map slices its labels to its three rings. A ring
    label is a chip, capped at 13 (the sized rule).
  - **Venue Link stays at its seed's 10–11 under Retro, Lime and Grunge**, because the 768 pill
    wraps any longer label (`vm.mapVenueCtaWraps`, above). **The stat value is 14**: one line,
    as row 0's *120* is, floored at the seeded *Manchester, UK*, which already takes two lines at
    390.
  - **`GigsField`'s `pair()` rows are top-aligned**: a counter under the month (always showing at
    layout 2, where *Jul* is 3 / 3) stretched the uncapped year box beside it. That is session
    5's `SongsField` fix.

## Inline editing (plans/inline-edit-all.md, Retro layout 2, 2026-10-21)

Layout 2's gig cells print in three shapes, declared in `INLINE_LINES` (`*.1.map.gigs.…`): rows 1–4 as one line,
`Manchester · Jul · 21:00` (city, month, time; the bare month and day nodes inside and beside it are still edited from
their own nodes), and the featured gig (row 0) as the travel card's chip `● Jul 12 · 22:00` (month, day, time), with its
city alone under the venue. **The city *Manchester* is printed by five different fields' nodes**: the heading (seeded as
the first gig's city), the travel card's *Willing to travel to* (the featured city), the featured panel (the same city),
and rows 1, 3 and 4. The page's text cannot settle that, so `inlineFieldAt` does: a slot whose line is drawn is *claimed*
(per field, as many rows as nodes print the line), the bare nodes belong to the fields left, and between a heading and
another field the largest type is the heading. `radius` (`120 mi`) and the outermost ring (`120mi`) differ only in the
space, so the copy as typed decides. `terms` (`… · 5 pins`) and `expand` (`Expand view→`) are `INLINE_PART` rows. The
list is rows 1–4 of the gigs, the featured gig is row 0.

## Inline editing (plans/inline-edit-all.md, Retro layout 3, 2026-10-22)

Layout 3's line under the map, `Based in Manchester · 5 pins · 120 mi radius`, is one node holding two slots: `base` and `radius` are `*.2.` part rows,
settled on the click (`5 pins` is derived and a `·` opens nothing). `expand` (`Expand view→`) is a part row too. The gig rows print `City · time` and
hit as pairs; the featured gig's chip is layout 2's. The city chips and *See all gigs* need no ledger row (derived, or the field `cta`).

## Inline editing (plans/inline-edit-all.md, Retro layout 4, 2026-10-22)

**`stats` has its first proof**: the wall's twelve cells (`label` / `value` / `sub` ×4) hit at both widths and Escape restores `c.stats`. **The ticker is one gig on one line** (`vm.gigs[].meta`, `Manchester · JUL 12 · 22:00`, the month upper-cased in the string, not by CSS) under `Next: <venue>` (page 0 alone, which the canvas always is). `INLINE_LINES`, per column and scoped `*.3.` (a single `map.gigs` row would hand the venue the same line), names that line and the shorter forms the page prints when a piece is emptied (no time, no city, date only, no date). The venue is an `INLINE_PART` row on `Next: …`. **No claim or rank was needed**: the line repeats no other field's copy (the stat's *Manchester, UK* is a different string and the heading is not a gig's city). Rows 1–4 are *paged* (the arrows are live-only). Known limit: an emptied month or day alone (the page prints `Manchester · JUL · 22:00`) matches no line and opens nothing; the panel is the way in. The textarea holds the stored `Jul` where the page draws `JUL`: the first slot whose node case differs from the stored copy by the markup, not CSS. The box lies on the glyphs and the sentinel lands.

## Inline editing (plans/inline-edit-all.md, Lime layout 4, 2026-10-22)

Pass 15's rows carry over unchanged (`INLINE_LINES` and the venue part row are `*.3.`): Lime's olive-capsule ticker prints the same two lines, and every column of the one-line gig opens, also with the time emptied. The stat cells are fitted per word (`wordEms`) and the Base value `Manchester, UK` wraps to two lines at 1440 (one at 768): a click on either word opens `map.stats[3].value` and the box covers both lines. No claim or rank was needed. Same known limit as Retro (an emptied month or day alone opens nothing; the stored `Jul` sits under the drawn `JUL`).

## Inline editing (plans/inline-edit-all.md, Grunge layout 4, 2026-10-22)

Pass 15's rows carry over unchanged (`INLINE_LINES` and the venue part row are `*.3.`): Grunge's ticker prints the same two lines and every column of the one-line gig opens, also with the time emptied (`blank.mjs`). The Base stat's `Manchester, UK` wraps to two lines at 1440 and the box covers both. No ledger row.

## Inline editing (plans/inline-edit-all.md, Editorial layout 4, 2026-10-22)

Pass 15's rows carry over unchanged (`INLINE_LINES` and the venue part row are `*.3.`): Editorial's ticker prints the same two lines and every column of the one-line gig opens, also with the time emptied (`blank.mjs`). The Base stat's `Manchester, UK` (Gloock, uppercase) wraps to two lines at 1440 and the box covers both. No ledger row.

## Inline editing (plans/inline-edit-all.md, Pop layout 4, 2026-10-22)

Pass 15's rows carry over unchanged: Pop's ticker prints the same two lines and every column of the one-line gig opens, also with the time emptied (`blank.mjs`). The Base stat's `Manchester, UK` (Titan One, uppercase) wraps to two lines at 1440 and the box covers both; at 768 it is one line. No ledger row.

## Inline editing — layout 3's feature card (JP-158, plans/inline-qa-fixes.md, Session 3, 2026-10-26)

Layout 3's list rows print the pair `Manchester · 22:00`, which made `city` a `line` slot (`LINE_PAIRS`), and the **feature card** under the list prints the first gig's `city` bare, beside the venue. A bare `Manchester` is no pair line, and a `part` slot is out of the exact-text map, so the card's city opened nothing (the venue, status and *Updated* did). The card prints **no time and no date**, only venue and city, so only `city` needs the bare form.

`INLINE_LINES` `'*.2.map.gigs.city': ['{city} · {time}', '{}']`. Naming the column replaces the pair's own line, so the pair form is restated; `time` keeps `LINE_PAIRS`. The bare form is drawn **once** while four rows print `Manchester`, and the lined branch of `inlineFieldAt` took a node as a slot's only when the counts of nodes and slots were equal. It now takes the nth node as the nth of the rows that print the line when **fewer nodes draw it than rows print it and the rows that open the column are among them** (the unlined branch's `prefixSlot`, in the lined branch's terms: the column head). On the canvas, which is never live, the card shows `shown[0]`, the first row, so the one bare node is row 0's. The live card follows the pager and the picked row; the canvas is not that. Measured on all five templates at 1440, 768 and 390: the card's city opens `map.gigs[0].city`, typing there changes the list's first row and Escape restores both. The city filter chips (`Manchester · 4`) are live-only and open nothing, as before.

## Inline editing — Retro layout 2's viewport clips (JP-159, plans/inline-qa-fixes.md, Session 4, 2026-10-26)

At 390 the coverage rings are 138.7% of the viewport's width (477px) in a viewport 307 tall, and the ring `<span>`s are `aria-hidden` with no `pointer-events`. The viewport `<div>` had no `overflow`, so only the card clipped them, and the foot bar (`120 mi standard · further on request`, `EXPAND VIEW`) is inside the card: a 477px circle lay over the foot's text and a click on it opened nothing. **The block is Retro's layout 2** (`if (s.v1)`, `EncoreSection.jsx` ~21933); the "layout 3" in its comment is the ring labels' seat (JP-040). **It is Retro's alone**: the flat four's layout 2 goes through the Lime block, which clips, and a before/after pixel diff of all five templates at 1440, 768 and 390 moved only Retro.

**The viewport clips, with `overflow: 'hidden'`**, as every other map viewport in the file does (layouts 3 and 4, the Lime block) and as layout 3's note says the master does (`plans/retro/layout-3.md`: "Clip the viewport, not the container it shares with the foot bar"; Editorial's layout-2 plan: "the viewport clips … as the masters do"). The Figma masters were not re-fetched. Pixels: 0 at 1440, a thin arc across the foot bar at 768, the ring at 390. `pointer-events: none` on the decorative spans would have left the arc drawn over the text. The zoom buttons are untouched: Retro's layout 2 draws none (above). The two-build digest records rects and colours, not `overflow`, so it reads zero here; the pixel diff is the record.

**The probe now catches this class** (`scripts/inline-probe.mjs`, header). `--width 390` clicks the Mobile tab on a 1440 window, where inline editing is on (only a window of 820 or under is the phone). Two new failures: UNREACHED, a node that prints an active slot's copy, whole or inside a longer line, and a click on the slot's words opens nothing (JP-157's line, JP-158's bare city); COVERED, the same with an `aria-hidden` element on the words (this ticket). Proved on a worktree at HEAD with JP-157's and JP-158's fixes reverted: Retro L1 testimonials, Retro L3 map and Retro L2 map at 390 fail there and pass on the fixed tree. Over all 22 pages at 1440 and 768 the only nodes they name are on every template, and are by design, in the probe's `ACCEPTED` list: the layout-3 city filter chips (`Manchester · 4`, derived, live-only) and layout 2's `● Availability` (a literal that shares the heading's seeded words). `Manchester, UK` in layout 2's travel card is the header's `location` (above), exempt as the header's copy.

## Lattice · layout 1 (plans/lattice/layout-1.md, section 6, 2026-11-19)

Frames `1:796` · `1:9429` · `1:10401`. A block of its own, `LatticeMap` (`EncoreSection.jsx`), standing in `EventsMap`'s `if (s.limeTree)` **after the seam**: `perPage`, `pages`, `pg`, `shown`,
`lit`, `onPick` and the pager's window stay `EventsMap`'s and go over in `g` (`win` is `pageWindow(pages, pg, true)`: the compact `1 2 3` at every width, as the frames draw it), with the page and
step closures only while `s.live`. Not Lime's *Compact tile*: that is a raster map beside a list, and this is a dotted-ellipse card over a ruled foot beside a boxed list.

- **The picture is art, not the real map.** The frame draws a dotted bowl, so `RealMap` is not mounted for Lattice (no tiles, no Photon request from the canvas, no `s.mapGeo`). The bowl is the
  frame's raster as a **mask** (`LATTICE_ART.map.{desktop,tablet,mobile}`, lossless webp of the ink alone, ~16 KB each, 657 x 470 / 714 x 470 / 340 x 470 css): an `aria-hidden` span inside the card
  paints `s.tx` through it, so the card inks the art and a theme change recolours it. The mask is a span rather than the root's background because it is inside the card; the **warm glow is the card
  art box's own `radial-gradient`** (`s.onScheme[7]`'s orange at 16% to 0 at 75%), never a `url(`. `limits.mjs` counts no picture in the section.
- **The marker and the corner label are drawn on it**: a 10 teal square (`s.chips[0].bg`) with the town under it (`vm.mapMarker`, the place's name alone, `Manchester`, cut at 16; JP-249, 2026-12-03: it read
  `vm.mapHome`, `Manchester, UK`, which the other templates' travel cards keep), 275.56 down at 1440. It is derived, not a field, and prints the same word as the seeded heading and a gig's city, so it is
  `data-markup`: a click on it opens nothing and the panel's Heading box does not land on it. **The marker's box and square are marked too**: unmarked, a click on the square or the 8 gap walked up to the box, whose
  whole text is the town, and opened Heading (`inline-probe` clicks glyphs alone and missed it). Then `R = N mi`
  (`vm.mapMiles`) at the top right in `s.text3`. The foot is `vm.mapBase` over `vm.mapTerms`; each drops when emptied and the rule over them goes when both are.
- **The status pill is the tickets link (JP-045).** A gig with a `url` draws the frame's outlined `TICKETS` pill (a 5 square glyph span and the word span); a gig with none draws no pill.
  The pill is inside the row, which is the `<a>` (`extLink`), so a click on it is the row's.
- **A gig ticked sold out has the frame's orange pill in that seat** (JP-247, 2026-12-03; `sellsOut` and `soldLabel` widened to Lattice's layout 1; JP-184's `gigSoldOut` over the stored
  index, so the first sample rests sold out): Scheme 7's orange under `s.tx`, a transparent 1px border, 26 tall, canvas and live, with or without a link (a linked row stays its link), and
  the same ink on orange on the lit row. `soldLabel` (cap 10) uncased in the field, set in capitals by the pill; emptied, the seat stays bare. At 390 the seeded row is the frame's 101
  (venue and city each on two lines) and 68.5 at 768; an eleventh character of the label takes a third venue line.
- **The lit row** (live only, the seam's `lit(i)`): ink under paper, its fill bled 12 either side. The frames draw no lit row; this is the pairing's look.
- **The pager shows only past one page** (`pageWindow` answers no labels for one), so the seeded five gigs draw none; the frames' `01 02 03` pager over five rows has no seat held. At the foot of the panel at
  1440 (`marginTop: auto`), in flow under the rows narrow.
- **The eyebrow** `[ 005 ] ——— SHOWS / COVERAGE` (JP-243, 2026-12-03, reversing call 1 for it): `eyebrow`, widened to Lattice's layout 1,
  `LatticeEyebrow` as a row of its own 32 over the head. Emptied, the row and its gap go. **`vm.pad`** is the frames' 131.45 / 77 / 58 top and foot with
  the content insets, in `EncoreBuilder.jsx` after Pop's inset block. The heading fits its widest word through `vm.titleWordEms` (now also `map`). Cap 25
  (one line at 390).
- **Heights** 806.6 / 1289.5 / 1299.5 against the frames' 806.1 (983 x .82) / 1351.5 / 1454: narrow, the absent pager's 62, and at 390 another 92.5
  because the frame's four unticketed rows each carry a *Tickets* pill that wraps their lines (101 and 81.2 a row), which a gig with no address does
  not draw (JP-045); with addresses on them the section is 1391.8, the frame less the pager.
- **Caps** (`limits.mjs map --themes=5 --designs=0`, `--check` 0 fail, `--seeds` 0 over): `heading` 12, `base` 19, `terms` 39, `listLabel` 31, `soldLabel` 10, and beside the sold-out pill
  `gigs.venue` 21 (26 before JP-247, when the canvas drew no pill), `city` 14 (20), `time` 14 (15), `month` 8, `day` 3 (each measured alone; the city · time line shares one mono line that
  wraps). Layouts 2-4 stay Pop's rows.
- `INLINE_OFF`: none needed. `inline-probe` (1440 and 768) PASS, 29 slots hit, 0 UNLEDGERED; `photo-probe` PASS (no photo slot); `focus-probe --prime` PASS (41 controls). Since JP-249 the marker is listed
  `accepted`: the probe lets a `data-markup` node print a slot's words and open nothing.

## Paperback · layout 1 (plans/paperback/layout-1.md, section 6, 2026-11-21)

Frames `1:2822` · `1:11471` · `1:12654`. An **own tree**, `PaperbackMap` (`EncoreSection.jsx`, before `EventsMap`), dispatched in `EventsMap`'s `if (s.limeTree)` **after the seam** and ahead of Lattice's: `perPage`, `pages`,
`pg`, `shown`, `lit`, `onPick` and `pageWindow(pages, pg, true)` stay `EventsMap`'s and go over in `g` (`at0 = pg * perPage`, the page and step closures only while `s.live`). The bio's stage pattern: `PAPER_MAP` per width
(frame px verbatim, `u()` in cqw of an `inline-size` stage, vertical insets in a child), `vm.pad = '0px <surplus>'` and `vm.titleWordEms` extended to `map` in `EncoreBuilder.jsx`. The section stands on **Scheme 3** (indigo),
the confetti behind it is `confettiMap` (desktop) / `confettiMapTablet` / `confettiMapMobile` in `paperbackArt.jsx`.

- **The picture is art, not the real map** (Lattice's call): a lilac card turned -2 degrees with the frame's concentric rings (`PaperbackArt`, desktop only; the narrow frames draw the foot alone) and a black arrow drawn *after* the foot so it paints over it.
  `RealMap` is not mounted. The foot is `vm.mapBase` (orange display) over `vm.mapTerms` (indigo label); each drops when emptied.
- **The head is a hug-width box** with the three sparkles at `left: calc(100% + u(x))`, so they follow the words; the `120 mile radius` pill is `vm.mapRadius`. **The head fit reads Bricolage's table times `fit`**
  (1 / 1.033 / 1.0745 at 1440 / 768 / 390): the table is read at 1000 px, where the face is tightest, and a head sets 3-8% wider at 48-75 px (measured on *Wolverhampton*). Without it the widest word ran under the sparkles at 390.
- **Rows** are the frame's white pills: a 64 wide date tile (colours `[lilac, yellow, pink, cyan, magenta][(at0 + i) % 5]`, i.e. by the gig's place in the *whole* list, so a page turn does not recolour), the venue in display over `city · time`
  in the label face. `vm.gigs[].line` is that composed line, so an emptied half drops with its `·`. The tile keeps a minimum height so a title-only row does not collapse it. The lit row (live only) is a 3 px inset **yellow ring**; the frames draw none.
- **Not drawn** (call 1; the three scripts and the pill came back with QA round 1, session 5, below): **the Tickets chip is drawn only for a gig with an address** (JP-045), so the seeded rows, which carry none, draw none; the frame's chip on every row is not reproduced.
  The `05 of 12` count is derived (`shown` of `gigs`, two digits), no field.
- **The pager draws only past one page** (white prev disc, 40 px page rings with the current one yellow, yellow next disc, `space-between`); the seeded five gigs draw none, so the seeded section is 925.2 / 916.8 tall at 768 / 390 against the frames' 983 (the absent pager's height).
  At 1440 the section is 982.99 (the card sets the height). Empty list: a white *No upcoming gigs.* row.
- **Caps** (`limits.mjs map --themes=6 --designs=0`, `--check` 0 failing, `--seeds` 0 over): `heading` 11, `base` 25, `terms` 44, `listLabel` 30, `gigs.venue` 25, `city` 28, `time` 23, `month` 8, `day` 4. The other three designs keep the rows they read before (Pop's venue, `'*'` for city, time, month and day; Pop's heading).
- `INLINE_OFF`: none needed. `inline-probe` (layouts 1-4, 1440 and 768) PASS, 29 slots hit at layout 1; `photo-probe` PASS (no photo slot); `focus-probe --prime` PASS (41 controls at layout 1).

- **QA round 1, session 5 (JP-221 / 222 / 233 `Shows / coverage`; 2026-12-02; `plans/paperback/qa-fixes.md`).** Three fields and an arm, layout 1 alone (`in: { Paperback: [0], '*': [] }`; `soldLabel` gained Paperback beside Backline). Frame numbers from `get_design_context`, not the QA crops:
  - **`eyebrow`** (`Shows / coverage`, `vm.mapEyebrow`): Caveat Bold, the page's yellow, in an unturned box [607, 29] / [388, 26] / [258, 24] at the head's corner turned -6 about its centre (nodes 1:2851 · 1:11497 · 1:12680; size 30 / 27 / 25, line 28.5 / 25.65 / 23.75, tracked -0.01em), in the seat the heading leaves (the 56.5 / 53.65 / 51.75 seat stays as padding). Cap 26 (the 1440 box; 49 / 38 at 768 / 390).
  - **`turfLabel`** (`home turf`, `vm.mapTurf`, **desktop only**): a 97 x 29 box turned +4 about its centre at the arrow's seat less (3.5, 31) (container 1:2876 at (319.5, 121.5) in the card's own coordinates), 30 px, ink, drawn after the arrow so it paints over it. **The 768 and 390 frames draw the word too, but over the card's top edge, where the card clips it (the arrow's last 16 px is all that shows), so it is not drawn there**: the field's hint says desktop. Cap 33.
  - **The `Sold out` pill** (JP-222): `gigSoldOut(row, i)` (JP-184's resolver, unchanged: a stored tick wins, else the first sample while it stands in its own row) now has a Paperback arm. It takes **the Tickets chip's place**, the chip's own box (26 tall, 10 in, the 13 px label, 68.6 wide at the seed; nodes 1:2900 · 1:11542 · 1:12725), **pink (`onScheme[5].bg`) with white type**, drawn for any sold-out gig **with or without an address** (the seeded rows carry none), a linked row stays its link (Backline's rule: the pill is no link of its own). The word is `soldLabel` (`vm.mapWords.soldLabel`, Backline's key and seed, `Sold out`), emptied: the place stays bare. The panel's *Sold out* tick appears at Backline's and Paperback's layout 1 (`GigsField`'s `sellOut`). Cap 12 (judgement: measured 37 at 390 and 91 at 1440, but a pill is a word or two and a longer one takes the venue's room). The seeded section's first row is sold out, as the frame's.
  - The map's heights: 982.99 at 1440 and 925.1 at 768 unchanged; **the 390 build is 924.8, not 916.5 (corrected in session 7's sweep)**: the sold-out pill narrows the first row's text column to 157.5 px and `Hidden Warehouse` sets two lines, so the row is 84.8 tall, which is the frame's own row (`1:12714`, 84.80, venue box 40). The shortfall to the frame's 983 is the absent pager's seat, 58 px at 768 and 390 alike. The `data.js` comment *Only Backline's layout 1 draws it* now names both.

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16), and layout 3's by* Paperback · layout 3 *(2026-12-29); layout 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs map --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `gigs.venue` [18,28,40] → [18,26,32]; `kicker` [30,–,–] → [28,–,–]; `heading` [21,25,23] → [19,23,23]; `base` [–,33,–] → [–,28,–]; `terms` [51,–,–] → [42,–,–]; `travelTime` [13,–,–] → [11,–,–]; `fee` [13,–,–] → [11,–,–]; `homeLabel` [18,–,–] → [17,–,–]; `homeCaption` [18,–,–] → [17,–,–]; `radiusLabel` [17,–,–] → [16,–,–]; `venueCaption` [18,–,–] → [17,–,–]; `travelTimeLabel` [17,–,–] → [16,–,–]; `feeLabel` [17,–,–] → [16,–,–]; `venueCta` [20,–,–] → [10,–,–]; `routeCta` [28,–,–] → [14,–,–]; `cta` [–,24,–] → [–,20,–]; `updated` [35,34,–] → [35,32,–]; `span` [–,–,58] → [–,–,51]; `stats.label` [–,–,19] → [–,–,17]; `stats.sub` [–,–,20] → [–,–,19].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `routeCta` L2 (14, 13), `stats.value` L4 (14, 9), `venueLabel` L2 (20, 19). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these.
- **Layout 2's are replaced** by its own tree's (section 9 of `plans/paperback/layout-2.md`, 2026-12-15; below), and layout 3's by its own (2026-12-29). Layout 4 keeps these.

## Paperback · layout 2 (plans/paperback/layout-2.md, section 9, 2026-12-15)

Frames `208:64313` · `208:9087` · `208:13025`. An **own tree**, `PaperbackMap2` (`EncoreSection.jsx`, before `EventsMap`), dispatched in `EventsMap`'s `if (s.v1)` after the seam (`perPage`, `pg`, `shown`, `first`, `onPick`, `stats`, `dir`; the hooks `page`, `sel` and `zoom` are `EventsMap`'s head) and before Lime's block. The stage pattern: `PAPER2_MAP` per width (frame px verbatim, `u()` in cqw of the root), `'map'` in `PAPER2_STAGES` (`vm.pad = '0px <surplus>'`) and in the design-1 `titleWordEms` list. **A pink band** (Scheme 5) with **no wedge**: it meets the calendar's white straight and does not read `vm.seamAbove`.

- **Composition**: two columns at 1440 and 768 (659 / 328.97 and the rest, 24 / 15.04 apart): the white **travel card** over the **list**, and the yellow **map card** stretched to their height; one column at 390, the map card last. Every card's padding is inside its keyline (an inset shadow), the hard offsets `paperOffset` (the travel card's pink, the map card's ink, `Venue link`'s ink straight down).
- **The travel card**: a head row (pink sparkle and the script kicker `travel radius` turned −2°; the yellow `● Confirmed` tag, `vm.mapChip`, field `chipLabel`), the heading (`Venue distance`, fitted by `vm.titleWordEms` against the frame's box), the places (`homeLabel` over `vm.mapHome`, a dashed rule at 60 % that takes the rest, `venueLabel` over the featured gig's city; each place hugs its words), three stat tiles off the seam's `stats` (radius yellow and travel time cyan, each in an ink keyline; fee blush, none) and the two pills (`Venue link` pink to the gig's `url`; `Get directions` white in a 2 px keyline to its `directions`; `PaperbackPill2`, links live alone). `terms`, `homeCaption` and `venueCaption` are not printed at this layout (their `in` drops design 1 under Paperback).
- **The list**: `listLabel` (`Other upcoming`) with the markup's `· N`, then the page's gigs but the featured one, each ruled under in ink: a date tile (cyan and blush in turn by drawn order; square at 1440 and 768, stretched to the row at 390), the venue (one line, ellipsised in the frame's clipped box) with the tickets `↗` **only for a gig with an address** (a link live alone, `aria-hidden` otherwise), `vm.gigs[].line` at 80 %, and a cyan `status` pill. **`status` is one field at both seats** (section call 9 (4), reversing the 2026-10-14 call for this layout alone): `in: { Paperback: [1], '*': [2] }` since its layout 3 has a tree of its own (2026-12-29); emptied, the card's head and every pill drop it.
- **The featured gig** (section call 9 (2)): `featOf(page)` in the dispatch, the visitor's pick live while it is on the page, else `vm.mapCue` while it is, else the page's first. `mapCueOf` (`data.js`) is 2 while the list is the sample (absent, or a row still the seed's venue at its index), 0 for a typed list: the seeded card rests on *Private wedding*, as the frame. The card prints its venue over its city, or *No dates yet.* with no gigs.
- **The map is art** (section call 9 (1)): no `RealMap`, tile or Photon request on the canvas or the published tab (`vm.mapGeo` is not read). A cyan ground under an SVG of the white street grid (100 × 80 cells × 1 / 0.86 / 0.7) and two roads crossing at the centre (27.7° and −65.3°); the lilac blob (45 %) over the top-right corner; three pink circles (35 %, 60 %, the 90 % disc) at (0.455 / 0.466 / 0.461, 0.545) of the map, the frame's diameters; the dashed route (6 3) from the featured pin's point toward the home pin at the frame's length, never past 0.9 of the way; the ink home pin over the rings' centre and **five pink pins at the frame's shares, pin *i* the page's gig *i*** (`PB2_MAP_PINS`; a pin's click features its gig live; pins are mouse-only, the rows' venue the keyboard's way). **Live, `+` / `–` zoom** (pressables `Zoom in` / `Zoom out`): the seam's `zoom` −2 … 3 as `scale(1.25^zoom)` on the drawing and on the rings, route and pins, the blob unscaled; the drawing reaches 1.6 maps each way so its edge never shows.
- **The foot** is derived, no field: `vm.mapFoot` = `mapFootOf(c, n)`, the place's country code (`GB` reads `UK`), `N pin(s)` (the gig count) and `N mi radius`, each dropped when empty; `Expand view` (`expand`) links the featured gig's directions live (the seam's `dir`).
- **The pager**: section 5's dress (`pagerKeyboard`, *Gig pages*, ink arrows, the current page yellow), drawn past one page alone; live, the list holds its tallest page (`heldPages`).
- **Seeds** (`MAP2_PAPERBACK`, `COPY2.map` / `copy2` since Headliner’s section 9, in `sectionVm` and `fieldSeed`; the heading through `mapHeadingSeed`): `travel radius`, `Venue distance`, `Confirmed`, `Other upcoming`, `Venue link`, `Get directions`; uncased; each label not drawn when emptied, the two pills' words reading their seed again.
- **Caps** (`limits.mjs map --themes=6 --designs=1 --upright`, then a direct probe of every seat against the seeded section's height and clips, the lower of the two; `--check` 0 failing, `--seeds` 0 over): `kicker` 18, `chipLabel` 21, `heading` 22, `homeLabel` 33, `venueLabel` 30, `radiusLabel` 17, `travelTimeLabel` 15, `feeLabel` 14, `travelTime` 7, `fee` 7, `venueCta` 16, `routeCta` 19, `listLabel` 67, `status` 13, `updated` 53, `expand` 35, `gigs.venue` 18 (the 768 line **beside a tickets `↗`**, which the seeded rows do not draw: `limits.mjs` reads 20), `city` 23 (the featured card's line), `time` 27, `month` 7, `day` 4. The 768 seats bind nearly all of them. A kicker and tag both at their caps wrap the head row (the tag under the kicker). A status and a list venue both at their caps ellipsise the venue at 768 (each is measured beside the other's seed).
- **Inline editing**: `INLINE_HEAD` `Paperback.1.map.gigs.month` / `.day` / `.time` ledger the featured gig's (printed nowhere; `drawnRows`' map branch drops the cue's row), `INLINE_LINES` names the row's `'{city} · {time}'` line and the bare month and day. Unhit by design: the place (`Manchester, UK`, picked, not typed), the radius tile's value and the foot. No `PHOTO_OFF` / `PHOTO_HEAD` row (no photo slot).
- **Open calls** (`plans/paperback/layout-2.md`, *Open calls*, section 9): `120 mi` where the frame prints `100 mi`, `5 pins` where it says `8`, the city where it prints `Lake District National Park`, the tickets `↗` drawn only with an address, the route generalised, 768 drawn with circles, `Venue link` drawn without an address (closed by JP-302: the canvas alone), the stat values capped at 7, and a sold-out or past gig still `In transit` (the tree reads neither; markup identical, proved).

## Paperback · layout 3 (plans/paperback/layout-3.md, section 8, 2026-12-29)

`PaperbackMap3` (`EncoreSection.jsx`, before `EventsMap`) is an own-tree block, dispatched in `EventsMap` just ahead of the shared `if (s.v2)`, handed the seam's `chip`, `sel` and `allGigs` with their setters. Its numbers are `PAPER3_MAP`. Frames `208:20168` · `208:6112` · `208:7745` (916 / 993 / 700.1 tall; ours is 743.3 at 390, for the button). White, the wedge in `vm.seamAbove`, the repertoire's blob on `vm.blobAbove`, cut to this wedge's slant, whose deep end is the left one (`deep="left"`; the sweep, 2026-12-31: it spilled below the slant before). Under the layout-3 form there is no wedge.

- **The tabs are `vm.gigTabs`** (`{ key, label, count, n, rows, foot }`), not the shared layout 3's city chips. `rows` are places in `vm.gigs`, so a tile's colour and a pin's seat are the gig's own under any tab. Live they go by `gigs[].status`; the canvas has no date and counts every gig as upcoming (user call). A tab at 0 is faded, `aria-disabled` and inert.
- **The list rests at `P.rest`** (5 / 5 / 3) and `allGigs` opens it in place: no pager, and a way back, which the shared layout 3 has not. *Show less* clears a lit gig it hides; a new tab closes the list and clears the pair.
- **A row, its venue and its pin press one gig.** The row carries the mouse's click and the venue the keyboard's, with `onClick: undefined`: a click on the venue would otherwise count twice and undo itself. The two links stop the click. Pins are mouse-only and `aria-hidden`, with a hit area wider than the pin (`pin[3]`).
- **The map is art**, as at layout 2: no `RealMap`, no tile, no request. It is drawn from its top left at the frame's scale, never centred, so an open list lengthens the 1440 card without moving a pin. `PB3_MAP_PINS` holds twelve seats, the list's most: **raise `max` on the gigs and this needs more**. Each width has its own roads (crossing, angle, weight).
- **Sold out** is the ticked gigs' alone: `gigSoldOut` takes `(g, i, themeName, d)` and drops the sample's default where `copy3('map')` answers. `sellsOut` offers the tick there.
- **`footLabel`** is seeded by `mapCountryOf(c)`, in `sectionVm` and `fieldSeed` both. `mapFootOf` takes it as its third argument; layout 2 passes none.
- **The seal** (1440 alone; `ringText`, `badgeMode`) is `PaperbackSeal3Bio`, absolute. The head block's `minHeight` is the seal's foot, or an emptied heading puts the first row's link under it.
- **No seat** for `base`, `status`, `updated` or `expand`.
- **Caps**: the tabs (10), `ticketsLabel` (12) and `soldLabel` (10) are set together with the venue (24), not by `limits.mjs`, which types into one box at a time.
- **Inline editing**: `INLINE_OFF` `Paperback.2.map.ringText` / `.ctaLess` / `.soldLabel`, `INLINE_HEAD` `Paperback.2.map.gigs` (`drawnRows` gives the first five), `INLINE_PART` the two counted tabs and the foot's first word. The foot line must take the pointer: with `pointer-events: none` its word cannot be clicked.

## Headliner · layout 1 (plans/headliner/layout-1.md, section 6, 2026-11-23)

Frames `1:4955` · `1:15726` · `1:16776` (1051.41 / 1558.52 / 1435.13 tall). An **own tree**, `HeadlinerMap` (`EncoreSection.jsx`, before `EventsMap`), dispatched in `EventsMap`'s `if (s.limeTree)` **after the seam** and ahead of
Paperback's, handed the same `g` (`shown`, `at0`, `lit`, `onPick`, `win` = `pageWindow(pages, pg, true)`, and `onPage` / `onStep` only while `s.live`). The stage pattern: `HEADLINER_MAP` per width (the frame's px verbatim,
`u()` in cqw of an `inline-size` stage, the vertical insets 96 / 77 / 58 in a child), `vm.pad = '0px <surplus>'` and `vm.titleWordEms` = `antonEms(w, -0.005)`, both extended to `map` in `EncoreBuilder.jsx`. The section is **a teal band
(Scheme 6, the root's own ground, no card) with nothing centred in a taller box**.

- **The head** is the town in Anton (181.44 / 112 / 70, lh .98, -0.005em) and the `120 mile radius` pill (`vm.mapRadius`, amber, 28 tall) in a flex row with `flex-end`: the pill stands **at the head box's foot, 12 under the heading's
  baseline, not on it** (the frame's own: a 177.8 box whose line box ends below the glyphs). At 390 it is a column on a 14 gap with the pill left. **There is no empty sibling in this head** (the repertoire's had one): the two children are
  the hugging heading column and the pill, so nothing is reproduced as a spacer. The heading is fitted to its widest word against the room the pill leaves (`free` 1209.77 / 583.46 / 342); a two-word town wraps. The eyebrow
  `Shows / coverage` is `eyebrow` (JP-203, 2026-12-01), amber with its dash, in a fixed 31.75 seat; cap 45.
- **The card is the rings art, not the real map** (Lattice's and Paperback's call): no `RealMap`, no tiles, no Photon request from the canvas or the published tab. `HeadlinerRings` (`headlinerArt.jsx`; the rings weren't written in session 0) draws
  four rings of diameter .2 / .4 / .6 / .8 of the box's *width* (the .2 and .6 solid at .005 / .0025 of it, the .4 and .8 dashed, 52 and 108 dashes of .43 of the pitch, one centred on three o'clock) and an orange dot of radius .02667 of the width,
  about the box's centre; the box is 24 in on three sides and flush to the foot, 607.05 x 505.84 as the **remainder** at 1440 (the grid stretches the card to the list's height; `areaMin` 300 keeps it a picture when the list is short or
  empty, a guard the frame cannot say), 667.77 x 556.47 at 768 and 294 x 360 at 390. The svg fits the box it is given, so a taller list leaves the rings centred and a shorter one scales them down. The foot is the name (`vm.mapBase`, Anton 30 / 27 / 25)
  beside the terms (`vm.mapTerms`, amber Anton 13) in a flex row on a 1 px rule; **at 390 the name shrinks to its min-content and the terms take two lines**, as the frame's flex does. Each drops when emptied and the rule with both.
- **The tiles' fills are by the gig's place in the whole list**, `[orange, amber, sand, sand, sand][(at0 + i) % 5]`: the frame's first row is `Sold out` and its second `Tickets`, and rows two and three share a state and differ in fill, so
  it is the index, not the state. A page turn does not recolour (a filter that hides a gig must not either), and a twelve-gig list repeats the five. The frame's five-row repeat past the first page is the section's own call.
- **Rows** are flush on `HL_HAIR` rules (a 1 px top rule on each, the list's foot rule closing them): a 72-wide flat tile (month in Anton 13, raised 3, over the day in Anton 32 / 29 / 26 at lh .95), the venue in Anton 30 / 27 / 25 over `City · time`
  (`vm.gigs[].line`) in Inter Tight 15 at .85, an 18 / 18 / 10 gap. Row padding is the frame's (20.906 / 14 / 14 round the tile), and **106 is the floor of a row at 390**, where the frame's five are equal
  because its first venue wraps beside the Sold-out pill. A venue or a line wraps and the row grows. A gig ticked sold out draws the orange pill (*JP-208*, below). **Not drawn:** the outlined `Tickets` pill **except on a row with an address** (JP-045), so the
  seeded rows draw none; the `05 of 12` is derived (`shown` of `gigs`, two digits, `Paperback`'s rule), never typed.
- **The lit row** (live only, the pairing) is the row ringed 3 px inside in the pill's amber: the frame draws none. The pager draws **only past one page** (every template's rule), so the seeded five leave the section 54 px short of the frame's at every width: an outlined prev square, the window's squares (the current one orange, filled, with black type), an orange next square, space-between, **at every width**.
- **Caps** (`limits.mjs map --themes=7 --designs=0`, `--check` 0 failing, `--seeds` 0 over): `heading` 11 (15 / 12 / 11 at the three widths; layouts 2-4 are Grunge's `[20, 37, 25]`), `listLabel` 38, `base` 31, `terms` 58, `gigs.venue` 24,
  `city` 72, `time` 27, `month` 11, `day` 5 (venue, city and time as first measured; since JP-208 venue 24, city 46, time 14: below. Each alone; the city · time line shares one wrapping line, so a long pair grows the row and the cap is a ceiling, not a layout). The other three designs keep Grunge's rows, written out.
- **`in` rows unchanged** (`reach.mjs 7`: `base` layouts 1 and 3, `terms` 1 and 2, `listLabel` 1 alone). `INLINE_OFF`: none needed. `inline-probe` (1440 and 768) PASS, 29 slots hit, 0 UNLEDGERED; `photo-probe` PASS (no photo slot);
  `focus-probe --prime` PASS (41 controls).

### JP-208: Sold out (2026-12-01)

The row's `soldOut`, the resolver, the tick and `soldLabel` are Backline's (*JP-183 · JP-184*, below); `sellsOut(theme, design)` in `data.js` names the two designs that draw them, and `GigsField` and `limits.mjs` both read it. Headliner differs in the picture alone: **an orange pill in the outlined pill's place**, the radius pill's box in the first tile's orange with black Anton 13 (28 tall, 12 a side, no rule, as wide as its words; 70.63 at the seed against the frames' 70.64, within .2 px in place at all three widths). A sold-out row with a link stays that link. With `soldLabel` emptied the row draws neither pill. The seeded times don't change: all three frames print plain `22:00`.

**Caps beside the pill** (`limits.mjs map --themes=7 --designs=0`, which ticks row 0): `soldLabel` **11**, `gigs.venue` **24**, `city` **46** (was 72), `time` **14** (was 27). `--check` needs `--extra-lines=gigs.venue`: at 390 the venue beside the pill takes a second line, as the frame's own sold-out row does, inside the same 106 px. It holds 31 that way (17 on one line, under the 18-letter seed), and stays at 24, an unsold row's one line. The probe sees `soldLabel`'s pill alone (41), so 11 is a one-off at 390: the seeded row stays 106 tall to 11 characters, all `W`s too (a 12th grows it, a 13th `W` breaks `WAREHOUSE`). All four filled together at 390 give a 144 px row, two venue lines over three of city · time, with no broken word and no sideways scroll; 768 and 1440 keep one line each.

## Backline · layout 1 (plans/backline/layout-1.md, section 6, 2026-11-24)

Frames `1:6137` · `1:17928` · `1:19264` (1041.47 / 1560.25 / 1348.45 tall). An **own tree**, `BacklineMap` (`EncoreSection.jsx`, before `EventsMap`), dispatched in `EventsMap`'s `if (s.limeTree)` after the seam and ahead of
Headliner's, handed the same `g` (`shown`, `at0`, `lit`, `onPick`, `win` = `pageWindow(pages, pg, true)`, `onPage` / `onStep` only while `s.live`). The stage pattern: `BACKLINE_MAP` per width (the frame's px verbatim, `u()` in cqw of an
`inline-size` stage, vertical insets 112 / 90 / 67 in a child), `vm.pad = '0px <surplus>'` and `vm.titleWordEms` = `ttEms`, both extended to `map` in `EncoreBuilder.jsx`. **A moss band (Scheme 3, the root's own ground, no card) under a torn
dark-olive head** (the repertoire's olive, `s.onScheme[2].bg`).

- **The head** is the town in TT2020 (144 / 89 / 58, lh .9, -0.045em, lower-case, **one line**: `manchester.`, the stop seeded by `mapHeadingSeed` for Backline layout 1 as the gallery's and the repertoire's heads do) and **the round
  `120 mile radius` stamp** (`BacklineRadiusStamp`, `backlineArt.jsx`): two rings (r55 / r29) turned 10 deg, `vm.mapRadius` split into the first arc's words (all but the last) and the inner ring's last word (`radius`); the second arc is the `stampTail` field (*JP-183 · JP-184*, below). The stamp is right-aligned in the head at 1440 and 768 and **sits over the paper square's top-right corner at 390** (absolute, the frame's own, clipped by the
  root). It drops whole when `vm.mapRadius` is empty.
- **The section eyebrow** `05 ┈┈ SHOWS / COVERAGE` (JP-196, 2026-11-30, reopening call 1 A; `notes/templates.md`, *Backline*, *The section eyebrows*): field `eyebrow`, **not `kicker`** (layout 2's *Travel radius*), seeded *Shows / coverage*, uncased, **in ink (`s.text1`)**, its number 12 at all three widths. It stands 30.94 over the head's box (49.92 at 768, as that frame has it), in a seat that stays when it is emptied. **Cap 39** (390 binds). **Its number is `data-markup`**: it prints what a gig's day prints on the 5th, and unmarked it took that day's canvas click.
- **The paper square** is a card turned -1 deg (`BL_CARD`, the frames' two shadows, half-strength paper grain, a tape at the top) holding **the rings art** (`BacklineRings`: four rings of .18333 k of the box's width, the 2nd and 4th dashed
  in 68 and 140 dashes of .4 of the pitch, an olive dot; the `mcr` label beside the dot is the `dotLabel` field (below); **no `RealMap`, no tiles, no request**, Lattice's, Paperback's and Headliner's call) in a box 12 in (627x559 / 692x530 / 318x340), and a foot of
  `vm.mapBase` (TT2020 28 / 25 / 23, lower-case) beside `vm.mapTerms` (Archivo label 11, olive) in a flex row that **shrinks both at 390**, as the frame's does. Each drops when emptied. The card is 621 / 591 / 416 tall.
- **Tickets** are turned, notched paper (`BL_TICKET`, `blNotchMask(u(12))`, half-strength grain, drop-shadow on the turned wrapper so the shadow follows the bites): 100 / 92 tall at 1440 and 768 (content-driven at 390, 22 padding top and
  bottom), 8 apart, **turned -0.8 / 0.6 / -0.4 / 0.7 / -0.6 deg by the gig's place in the whole list** (`(at0 + i) % 5`): a page turn does not move them, and a longer list repeats the five. A dashed ink rule (**a repeating gradient: 1.8 on,
  1.8 off**, not CSS `dashed`) divides the date block (month in the label face, day in TT2020 40 / 32 / 26) from the venue (TT2020 28 / 25 / 18) over `vm.gigs[].line` (label 11). A gig ticked sold out draws the frame's turned stamp (below); **not drawn**: the ink `Tickets` square **except on a row with an address** (JP-045; the seeded rows draw none); the `05 of 12` is derived (`shown` of `gigs`, two digits), never typed. The rows are `<a target=_blank rel=noopener>` while
  they have an address and `s.live`.
- **The lit row** (live only, the pairing) is the ticket ringed 3 px inside in the olive `s.text3`: the frame draws none. The pager draws **only past one page** (every template's rule): a 44 outlined prev square with the line arrow, the
  window's squares (the current one ink with cream type), an ink next square, `space-between` at every width. With the seeded five the section stands 66 shorter than the frame's right column.
- **The published pager holds the tallest page** (JP-172's Backline half, 2026-11-26; QA: at 1440, page 3 of 12 gigs drew the pager 324 px higher, from under the pointer, while the section kept its height off the left card). With `s.live` and a pager,
  every page of tickets lies in one grid cell (`gridArea: '1 / 1'`, the testimonials' shape), the others `visibility: hidden` and `aria-hidden`, so they take no click and no Tab stop; the pick and its ring are the visible page's alone, and a ticket's turn
  still follows the gig's place in the whole list. A fixed height would not do: at 768 and 390 two full pages differ by their wrapped rows. The canvas and a one-page list render as before. Walked with 6 and 12 gigs, and a wrapping venue on the last page,
  at three widths: the root's height and the pager's offset are the same on every page. **A named canvas / live difference:** a published list whose later page is taller than its first opens taller than the canvas (at 390, 12 gigs: 1317.8 against 1296.5). The other eight templates took the same shape the same day (*The published pager on every template*, below).
- **The tear is a composition, not a sixth path**: the master's 88 px raster **is the form's contour shifted 249 px over x 0-1191 (correlation test, 2026-11-24)**; only the tail 1191-1440 is new. `BACKLINE_TEARS.map` is
  `composeTear(BACKLINE_TEARS.form, 249, TEAR_MAP_TAIL)`, the tail a traced 1.5 KB path, so the section costs 1.5 KB where a whole path costs 7. The tail was corrected against the master's edge in windows of 40 px (the first trace sat
  1.4 px proud of the body), and now measures -3.8 / -3.9 against the master at 2x for the body and the tail alike (the shared threshold bias). **Past 1191 the contour is a simplified trace** (eps .5): its edge deviates from the master's
  by a wider spread (sd 2.4-2.7 px against 1.9) in the 250 px nearest the right corner.
- **Caps** (`limits.mjs map --themes=8 --designs=0`, then with `--extra-lines` for the three that wrap; `--check` 0 failing, `--seeds` 0 over): `heading` 11 (16 / 12 / 11 at the three widths: a twelfth letter wraps the town; the seed
  `manchester.` is exactly 11, and `mapHeadingSeed` seeds the town in the cap less one, plus the stop), `listLabel` 39, `base` 28, `terms` 58, `gigs.venue` 23 (one line at 390; a 24th wraps and the row grows), `city` 20 (venue and city are now 19 and 18: *JP-183 · JP-184*, below), `time` 13,
  `month` 4, `day` 2. The city and the time share one label line that wraps at 390 (the frame's does), so each is capped alone at the shared rows' 20 and 13 (the probe reads 58 / 22 on one line, 65 / 53 with a wrapped line). Layouts 2-4
  are Pop's rows, written out.
- **`in` rows unchanged** (`reach.mjs 8` over the map, the scratch copy, `ONLY=map`, 2,832 renders: layout 1 reads `base`, `listLabel` and `terms`, as the existing rows say). `INLINE_OFF`: none needed then (two rows since JP-183, below; `inline-probe` PASS, 29 slots
  hit at 1440 and 768, 0 off). `photo-probe` PASS (no photo slot); `focus-probe --prime --check` PASS (41 controls, 0 failing). A live walk at `&n=12&live=1`: the pager steps 1 / 2 / 3 and back, a picked row rings, the linked rows are
  `<a>`s with `noopener`.

### JP-183 · JP-184: the stamp's second arc, the dot's label, Sold out (2026-11-29, call 1 A reopened)

Layout 1 alone. Three fields, uncased, each not drawn when emptied (`MAP_BACKLINE`, `vm.mapWords`):

- **`stampTail`** (*On the road*) is the radius stamp's second arc, set in capitals. Emptied, the stamp has one arc; its rings and both stars stay, as the bio stamp's do. The first arc and `radius` are still the radius's own words.
- **`dotLabel`** (*mcr*) stands beside the rings' dot (`BacklineRings`' `label`: .5267 w, h/2 − .0333 w, Inter .02 w). **It is seeded for the seeded town alone** (`mapDotSeed`: Manchester, `GB`): no rule yields another town's short form, so another town starts with no label, and the artist's own label stays whatever the town.
- **`soldLabel`** (*Sold out*) is the stamp on each sold-out gig, in the Tickets button's place: 34 tall, 98 wide at the seed, a 3 px olive rule (asked at 3.01; the desktop canvas, at .82, floors it to 2), turned −8°. It takes the place **even on a row with a link; the row stays that link**. Emptied, a sold-out row draws **neither** the stamp nor Tickets. Its 6 px side padding (ours; `minWidth` holds the frame's 98) keeps an ordinary label at its cap inside the box, so the venue's room holds; a wider label grows it and takes that room.
- Against the frames: the stamp's box is within .5 px at all three widths, `mcr` within .5 px at 768 and 390. At 390 the radius stamp lies over the tape and the card, as the frame layers it.

**Sold out is the row's `soldOut`, a boolean, kept out of `GIG_KEYS`** (a tick alone does not make a row). `GigsField` shows the tick at Backline's layout 1 alone (and Headliner's since JP-208, above: `sellsOut`); the value stays in the row through any template or layout switch, and no other design reads it (`reach.mjs`, `map.gigs.soldOut`).

**The frame's sold-out gig is a resolver, not a seed flag** (`gigSoldOut(row, i)`): a stored boolean wins; with none stored, a row is sold out only while it is **row 0 of the stored list and its venue is still `Hidden Warehouse`** (JP-180's rule). A `soldOut: true` in the seed row would be stored with the first edit of *any* gig, and an artist typing their own gig over that row would publish it sold out. So: renaming another gig, or editing row 1's time or city, keeps the stamp; renaming or deleting row 1 drops it; the tick in the panel shows the resolved state, and either click stores it. **Known:** the stamp goes with the first keystroke in row 1's venue, and comes back if the name is typed back; a stored list from another template whose first row is still `Hidden Warehouse` is stamped here too.

**The times** are `GIGS_BACKLINE` through `gigsSeed(theme, design)` (`Doors 22:00`), read by `sectionVm` and `repeaterRows`. The first gig edit stores them, so **they follow the list to every template and layout**. No time cap is now under their 11: layout 2's was 5 on all nine (its seed's length; it drew `Door…`), Pop's layout 1 was 8 and Retro's layout 4 10, each raised to 11 on a probe (`limits.mjs map --keys=gigs.time --check`, 36 of 36 ok). The other way, a list edited elsewhere first keeps its plain `22:00` here. **Known:** at Pop's layout 1 on a phone `Lake District · Doors 19:00` ellipsises, as that row does for any long city and time.

**Caps** (`--themes=8 --designs=0`; the probe ticks row 0, so the gig columns are measured beside the stamp): `stampTail` 11 and `dotLabel` 5 (both `stamp: true`, judged by `data-fit`: the arc's length, and .058 w to the inner ring), `soldLabel` 10 (the probe sees the stamp alone and reads 24; one-offs: the stamp's 6 px side padding keeps the probe's own 10-letter samples inside the 98 px box, so the venue's room is the seed's; wider labels grow it, and at 390 the seeded venue still holds whole at 12 letters or 8 `W`s and its word breaks at 14 letters or 10 `W`s), **`gigs.venue` 23 → 19** and **`gigs.city` 20 → 18** (the stamp leaves the venue about 100 px at 390), `time` 13, `month` 4, `day` 2. **Known:** the probe judges `dotLabel` on its own samples; a wider 5-letter word (`Mancs` is about 8 % over its room, `MANCS` more) runs onto the inner ring's line. A venue at 19 beside a city at 18, both from the probe's samples, takes two lines each at 390 under every 10-letter sample label. TT2020 is monospaced, so a name whose words do not pair (`The Warehouse Rooms`) takes a third line there, beside the seed stamp too: the ticket grows and no word breaks.

**Editing.** `stampTail` and `dotLabel` are svg text: two `INLINE_OFF` rows, and both are in `STAMP_KEYS`, so the panel's focus box looks for them inside an svg alone (a typed `man` would otherwise box the heading). `fieldRect` boxes a node in a **non-square** svg as itself, so `mcr` gets its own box, not a square the width of the rings; every seal's viewBox is square. `soldLabel` is an ordinary slot.

## Midcentury · layout 1 (plans/midcentury/layout-1.md, section 6, 2026-12-13)

Frames `208:36167` · `208:40051` · `208:42166` (985.3 / 1509.2 / 1395 tall). An **own tree**, `MidcenturyMap` (`EncoreSection.jsx`, before `EventsMap`), dispatched in `EventsMap`'s `if (s.limeTree)` after the seam, ahead of Backline's,
handed the same `g` (`shown`, `at0`, `lit`, `onPick`, `win` = `pageWindow(pages, pg, true)`, `onPage` / `onStep` only while `s.live`). The bio's stage: `MIDCENTURY_MAP` per width (the frame's px verbatim, `u()` in cqw of the root, which is the
`inline-size` stage, `content-box`, padded by `s.surplus`), `vm.pad` `0px` and `vm.titleWordEms` (`spartanEms` of the widest word, upper-cased, plus 0.005em a letter), both extended to `map` in `EncoreBuilder.jsx`. **A navy band** (Scheme 8, the
wrapper's ground), 96 / 77 / 58 top and bottom, 48.96 / 26.112 / 24 a side.

- **The head**: the clay `■ Shows / coverage` eyebrow (`eyebrow`, `EYEBROWS.Midcentury.map`, the repertoire's 15 seat that holds when emptied) over the town (`s.title`, the shared `heading`, seeded by `mapHeadingSeed` off the map's own place,
  not the header's Location), League Spartan Bold 121 / 75 / 48, lh .88, upper-cased, **white** (`scheme/5/text2`, `s.onScheme[5].tx`, not `s.tx`), one word to a line fitted to its widest in the room the tag leaves (an inline-size box, `min(1em,
  100cqi / ems)`). The clay `120 mile radius` tag (`vm.mapRadius`, Space Mono 15, 44 tall) stands at the head's foot right at 1440 and 768 and under the town at 390 (14 below it; 2 of those are the column's padding, which holds the town's em box, so
  a one-letter town at the full 48 runs past no box). The tag drops when `vm.mapRadius` is empty.
- **The rings card** (clay, `s.onScheme[4].bg`): `McTarget` in a box 24 in on three sides, the svg at `width: 100%`, aspect 1.2 at every width (607.02 × 505.84 / 667.78 × 556.47 / 294 × 245, centred in a 360 minimum at 390), the strokes scaling with
  the box as the frames' do. **Its dashed rings are the exported path's**: 52 and 108 dashes, each 0.43 of its pitch, one centred on three o'clock (`pathLength` and a dasharray), so they close on the circle; session 0's fixed `6.07 8.09` left
  a seam at three o'clock. No `RealMap`, no tiles, no request (Lattice's, Paperback's, Headliner's and Backline's call). Under it a cream foot (`s.onScheme[2].bg`): `vm.mapBase` (League Spartan 28 / 25 / 23) over `vm.mapTerms` (Space Mono 14),
  navy; each drops when emptied, and the foot with both.
- **The list**: `Upcoming gigs` (`vm.mapListLabel`) and the count `05 of 12` (derived: `shown` of `gigs`, two digits, never typed), Space Mono 16 white (an emptied label drops the count with it, the field's hint), over a list on **`scheme/3/box1` `#2B4967` hairlines at all three widths** (1 px gap and
  padding, cream rows). A row is a grid `72 · 1fr · auto` (column gap 18, 10 at 390), 104.05 / 83.63 / 101.5 at least: **the date tile** (72 wide, 62.5 / 59.63 / 57.75 at least; month Space Mono 13 in a 16.25 seat, day League Spartan 30 / 26 / 24),
  **filled clay, rust, navy, brown, navy by the gig's place in the whole list** (`(at0 + i) % 5`), so a page turn does not recolour; the venue (League Spartan 24 / 24 / 18, navy, upper-cased) over `vm.gigs[].line` (Space Mono 13); right, the rust
  `Sold out` tag on a gig ticked sold out (`soldLabel`, JP-184's resolver; Midcentury joins `SELLS_OUT`) or **the outlined `Tickets` tag on a gig with an address alone** (JP-045, user call 2026-12-13: the frame draws it on four of five
  rows). **Inks per master**: a clay tile's month and day `#15263A` at 1440, its day `#141414` (`color/neutral/900`, a named literal) at 768 and 390; a dark tile's white, its day `#FBF6EC` at 390. The rows are `<a target=_blank rel=noopener>` while
  they have an address and `s.live`.
- **Stretch to the card** (user call, 2026-12-13): at 1440 the list's rows share the height down to the card's foot (the 2026-11-12 *two cards one size*), so the seeded five meet the card; with a pager the rows are the frame's 104.05 and the pager
  stands below. Narrow, the rows hold their own heights. **A short page closes with a cream cell** wherever its box can be taller than its rows (1440, and a published held stack), or the line colour would show as a block. **The lit row** (live
  only, the pairing) is ringed 3 px inside in rust (user call, 2026-12-13; section 4's gallery ring): the frame draws none. No gigs draws *No upcoming gigs.* in a cream cell.
- **The pager** draws only past one page (every template's rule) and is the repertoire's recipe (`pagerKeyboard`, the seam's `onPage` / `onStep`, `--hvRing` while live) in the map's colours. **At 1440 it is outside the list, on the navy**, 8 under it:
  44 squares, the prev and the numbers outlined 2 px in the card cream (`s.onScheme[2].box1`), white numerals and arrow, `1` and `→` clay with a 2 px `grid/line` (`MC_HAIR`) border and `#15263A` type; ringed white. **At 768 and 390 it is the list's
  last cream cell** (12 / 18 / 12 / 12 in): 40 squares, the prev outlined 2 px navy, the numbers 1 px navy, `1` and `→` clay on a clay border; ringed navy. Number squares are fixed (Space Mono 15 / 14), `space-between` across the row.
- **The published pager holds the tallest page** (JP-172): with `s.live` and a pager every page lies in one grid cell, the others hidden and `aria-hidden`. **The stack is the map's own, not `heldPages`**: that helper aligns its pages to the start, and a
  short page has to stretch to the tallest so its cream cell closes the hairline ground (Backline's inline stack, the same shape).
- **Caps** (`limits.mjs map --themes=9 --designs=0`, the city and time with `--extra-lines=gigs.city,gigs.time`; `--check` with the venue's too, 0 failing; `--seeds` 0 over): `heading` 11 (17 / 12 / 11), `eyebrow` 32, `listLabel` 27,
  `soldLabel` 9 (the venue's cap: alone it holds 29, but at 390 a 10th letter gives a 22-letter venue beside it a third line), `base` 23, `terms` 36 (the seed's own length at 500 miles), `gigs.venue` 22 (beside the Sold out tag at 390, two lines), `city` 24 and `time` 18 (their shared line allowed a second), `month` 9, `day` 4. Layouts 2–4 of every
  touched spec are what `specAt` read before, written out (Headliner's `heading` and `venue`, `'*'` for the rest). **No `IDENTITY_CHARS.map` row**: layout 1 prints none of the header's keys (the town is the map's own place; `who.*` unseen), and
  `'*'`'s `[null, 17]` already gives design 0 nothing.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 9, 2026-12-17)

Frames `208:23513` · `208:4042` · `208:7003`. An **own tree**, `MidcenturyMap2` (`EncoreSection.jsx`, before `EventsMap`), dispatched from `EventsMap`'s layout-2 seam, which runs for `s.paperback || s.midcentury` and hands both trees the same `g` (`pages`, `pg`, `first`, `shown`, `feat`, `gig`, `rowsOf`, `onPick`, `zoom`, `setZoom`, `setPage`, `stats`, `dir`, `win`). The stage pattern: `MC2_MAP` per width (frame px verbatim, `u()` in cqw of the root), `'map'` in `MC2_STAGES` and in the design-1 `titleWordEms` list. **A pale-blue band** (Scheme 7, `SCHEMES_OF.Midcentury[1].map`), straight against the calendar above and the form below.

- **Composition**: two columns at 1440 and 768 (659 / 328.96 and the rest, 24 / 15.04 apart): the navy **travel card** over the **list**, and the cream **map card** stretched to their height; one column at 390, the map card last. The 1440 content takes the **flow seat** (the frame's grid is absolute, 3.02 higher); the 768 foot padding is **71** (the frame clips 860.73 of content at 860).
- **The travel card** (`s.onScheme[8]` ground, cream ink): `McTrio` and the clay `kicker`; the clay tag `vm.mapChip` (`chipLabel`) with a drawn dot; the heading fitted by `vm.titleWordEms`; `homeLabel` over `vm.mapHome`, a dashed cream rule, `venueLabel` over the featured gig's city (thirds at 1440, hugging at 768 and 390; **with no gig the venue place is not drawn**); three stat tiles off the seam's `stats` (rust with white ink, clay with navy, pale blue with `#15263A`; **each value fitted to its tile by its widest word**, `vm.mapStatEms`, down from the frame's size and never up, since the 768 tile holds about six capitals and a longer word broke inside itself); the two pills (`MidcenturyPill2` with `drawn` and `ring`: `Venue link` rust to the gig's `url`, `Get directions` outlined in clay to its `directions`; links live alone, `Venue link` not drawn live while the gig has no link, JP-302). `terms`, `homeCaption` and `venueCaption` are not printed (their `in` drops design 1 under Midcentury).
- **The list**: `listLabel` with the markup's `· N`, then the page's gigs but the featured one, each on a **`#808080` foot rule inside its box** (`MC2_MAP_RULE`, a named literal: user call): a date tile, **a rust square and a navy disc in turn** by drawn order; the venue on one clipped line (`Hidden Warehouse` and `The Deaf Institute` are cut at 768, as the frame's) with a `McArrowNE` tickets link **only for a gig with a link** (user call; the seeded page draws none); `vm.gigs[].line` at 80 %; a navy `status` tag. `status` is one field at both seats (`in: { Paperback: [1, 2], Midcentury: [1, 2], '*': [2] }`).
- **The featured gig** is the seam's `featOf`: the visitor's pick live, else `vm.mapCue` (`mapCueOf` is 2 for the sample list under Paperback and Midcentury, so the seeded card rests on *Private wedding*), else the page's first. The card prints its venue over its city, or *No dates yet.*
- **The map is traced art** (user call): the frame's raster (a sand ground, a 2 px street grid of 100 × 80 cells × 1 / 0.93 / 0.7 and two roads, all `#D9C4A8`) drawn as SVG; no raster, no `RealMap`, tile or Photon request. Over it the pale-blue blob at 45 %, three navy rings (dashed at 35 % and 60 %, the filled disc at 90 %) centred at (0.46, 0.54) of the art, **fixed circles** at the frame's diameters (at 768 circles on the frame's heights, user call; they do not follow the radius), the navy home pin, five rust pins at `MC2_MAP_PINS` (the 1440 shares at every width), pin *i* the page's gig *i*, and the rust dashed route from the featured pin toward home at the frame's length. **Live**, `+` / `–` (`McPlus` / `McMinus`, pressables `Zoom in` / `Zoom out`) scale the drawing by `1.25^zoom`, −2 … 3 (0.64 to 1.95 measured), and a pin's click features its gig.
- **The foot** is `vm.mapFoot` (`mapFootOf`, both templates): `UK · 5 pins · 120 mi radius` on the seed, where the frame types 8 pins; `Expand view` (`expand`) links the featured gig's directions live.
- **The pager** is the repertoire's dress (`pagerKeyboard`, *Gig pages*, navy squares with `McArrow`), past one page alone; live, the list holds its tallest page (`heldPages`). Walked with twelve gigs: the block's height is the same on every page.
- **Keyboard, live**: the venues, the tickets arrows, the two pills, the pager, the zoom discs and `Expand view` are tab stops in that order (8 on the seeded page, 15 with twelve gigs half linked), each ringed with `.hv-focus` (`--hvRing` navy on the root, **cream on the two pills**, which stand on navy). **A keyboard pick keeps the focus in the list**: the picked gig's row leaves for the map card, so the venue's own `onKeyDown` hands the focus, on the next frame, to the venue now at that place. `PaperbackMap2` has no such hand-on and drops the focus to the page (seen, not fixed). The pins are mouse-only.
- **Seeds** (`MAP2_MIDCENTURY` through `COPY2.map` / `copy2` since Headliner's section 9, in `sectionVm` and `fieldSeed`; the heading through `mapHeadingSeed`): `Travel radius`, `Venue distance`, `Confirmed`, `Other upcoming`, `Venue link`, `Get directions`; uncased; each label not drawn when emptied, the two pills' words reading their seed again.
- **Caps** (`limits.mjs map --themes=9 --designs=1`, `--check --extra-lines=travelTime,fee` 0 failing, `--seeds` 0 over): `heading` 19, `kicker` 19, `listLabel` 52, the three stat labels 13, `status` 11, `gigs.venue` 18, `month` 8, `day` 5; `travelTime` and `fee` 12, fitted, on **two lines** (the probe reads 14 with `FLOOR_AT`'s 75 % floor for the two keys, 8 on one line). **By arithmetic, then measured directly**, because the probe reads each alone on a row two fields share: `chipLabel` 15, `homeLabel` and `venueLabel` 22, `venueCta` 11 and `routeCta` 15, `updated` 38, `gigs.city` 15 and `gigs.time` 11. `expand` keeps 22. `limits.mjs`'s `rowsAt` writes rows 0, 1 and 2 at Midcentury's design 1, so the featured gig's seats are probed.
- **Inline editing**: `INLINE_HEAD` `Midcentury.1.map.gigs.month` / `.day` / `.time` ledger the featured gig's (printed nowhere), `INLINE_LINES` names the row's `'{city} · {time}'` line and the bare month and day. `inline-probe` 38 slots a width, `focus-probe --prime` 53 controls, `photo-probe` no slot.
- **Open calls** (the plan's *For the user (section 9)*): the flow seat, the 768 foot, the venue box's 30 at 1440, the route toward home, `Venue link` drawn with no link (closed by JP-302: the canvas alone), `In transit` on a sold-out or past gig, mouse-only pins, the empty state, the fitted stat values with no floor in the tree, `The Deaf Institute` cut one glyph before the frame's at 768.

## Headliner · layout 2 (plans/headliner/layout-2.md, section 9, 2026-12-20)

`HeadlinerMap2` / `HL2_MAP` (`EncoreSection.jsx`, after `MidcenturyMap2`), dispatched from `EventsMap`'s layout-2 seam, which now runs for `s.paperback || s.midcentury || s.headliner` and
hands it Midcentury's `g`. Frames `208:12109` / `208:19486` / `208:24391`, the amber band (`SCHEMES_OF.Headliner[1].map`, Scheme 4, confirmed by hex), straight against its neighbours.
**Behaviour is Midcentury's** (user call, above): the card rests on *Private wedding*, a row or a pin features its gig, the drawn map zooms, a tickets `↗` only with a link.

- **The gate is `COPY2.map`** (Paperback, Midcentury, Headliner): `MAP2_SEEDS` and `map2Seed` are gone. `sectionVm`'s kicker, list label, tag, pills and foot, `mapHeadingSeed`, `mapCueOf` and `fieldSeed` all
  read it, so a later template takes them by adding a row. **`vm.mapStatEms` is a table of its own** (`STAT_EMS`: Midcentury, Headliner), since it is a face's widths and not words.
- **The stage** is the root (`u(v)` in `cqw`, `'map'` in `HL2_STAGES`), the frame's own numbers at three widths, rules and borders in plain px. Two columns at 1440 and 768, one at 390. Seeded roots
  737.5 on the canvas (900 published at 1440) / 860.1 / 1291.3.
- **The black travel card** (`HL2_INK`, sand type): `HeadlinerBlockArrow` and the `kicker`; a drawn dot and `chipLabel`; the heading; the two places either side of a dashed rule; three **solid** tiles (orange, amber, sand, black type on each),
  the third inside a 2 px black border; `HeadlinerPill2` twice, with `ring`. **The values are fitted by their widest word** (`vm.mapStatEms`, Anton) and take a second line. Emptied labels, `terms`, `homeCaption` and `venueCaption` as Midcentury's.
- **The list**: 2 px black rules, the date and the venue in Anton, the status plain at the right. The date shrinks in its column (`vm.gigs[].dateEms`), so `SEPT 30` fits where the frame draws three letters.
  **A long venue takes a second line** (user call): at 1440 and 768 the row holds it (81.9 and 101.51 tall, for about 45 and 38 of type) through a per-width padding and, at 1440, a 31 line box; only a 390 row grows, about 18.
- **The tickets arrow is drawn over four no-break spaces** at the end of the venue's own text: an inline svg after a no-break space still breaks onto a line of its own in Chrome.
- **The pressable is a sheet over the venue's text box, not the words**: Anton's inline box is 1.5 em tall, and a ring on it ran across the town under the name. It sits under the tickets link.
- **The map card** (sand, 2 px black border): `status`, `updated`, the gig, the art, the foot. The art gives up one title line before the card grows (`cardMin`), so featuring a two-line venue does not move the page.
- **The art is traced** (no raster, no request): `#1E1E1E`, the street grid and two roads in `HL2_MAP_LINE` `#3A3A3A`, inside a 4 / 3 / 3 px orange border. **That is all the frame's raster holds**; the orange disc, the rings, the pins and the maroon quarter disc are the frame's own vectors.
  At 768 the frame squashes the whole drawing, so its disc is an oval and its pins shift: **drawn unsquashed**, circles on the frame's heights, the pins at the 1440 shares (user call).
- **The route is orange off the disc and black when the picked pin stands on it** (user call): orange on the disc is 1.17:1, black 5.61:1. A pin on the disc is outlined in black for the same reason.
- **Keyboard, live**: 8 stops on the seed, 16 with twelve gigs half linked: the pills, each venue and its tickets link, the pager, the zoom squares, `Expand view`. `--hvRing` is black on the root and **sand on the two pills and the two zoom squares**.
  Enter or Space on a venue hands the focus to the venue now at its place, as Midcentury's. The pins are mouse-only.
- **The pager** is the repertoire's: sand arrows on black squares, the current page orange, the rest outlined in black; `heldPages` holds the height (787.4 / 912.3 / 1334.7 on every page of twelve gigs).
- **Caps** (`limits.mjs map --themes=7 --designs=1 --check --extra-lines=gigs.venue,travelTime,fee`, 0 failing; `--seeds`, 0 over): `heading` 25, `listLabel` 70, the three stat labels 17, `status` 11, `updated` 42, `expand` 28, `travelTime` and `fee` 12, `gigs.venue` 33, `city` 18, `month` 5,
  `day` 3, `time` 11. **Set by the pair**: `kicker` 21 with `chipLabel` 12, `venueCta` 12 with `routeCta` 16, `homeLabel` with `venueLabel` at 24.
- **The header's Location caps nothing here** (`IDENTITY_CHARS.map.location.Headliner` is `[null, null]`): layout 2 prints the map's own Town. The 17 was the placeholder's, and the page's cap is the header's own 34 now.
- **Inline editing**: `Headliner.1.map.*` rows in `INLINE_HEAD` (the featured gig's date and time, printed nowhere) and `INLINE_LINES`. `inline-probe` 38 slots a width, `focus-probe --prime` 53 controls, `photo-probe` no slot.

## Backline · layout 2 (plans/backline/layout-2.md, section 9, 2026-12-22)

`BacklineMap2` / `BL2_MAP` (`EncoreSection.jsx`, after `EventsMap`), dispatched from `EventsMap`'s layout-2 seam, which now runs for `s.backline` too and hands it Midcentury's `g`. Frames
`208:51356` / `208:50264` / `208:58381`, the dark-olive band (Scheme 6), torn in the colour of the section above. **Behaviour is Headliner's** (user call): the card rests on *Private wedding*, a row or a
pin features its gig, the drawn map zooms, a tickets `↗` only with a link, and the foot line counts the page's own pins and radius.

- **The card's heading** is fitted to its longest unbroken run (`vm.titleWordEms`). **Han, kana and Hangul wrap at full size** (`unbrokenRuns`; user call, the sweep, 2026-12-23), so a Japanese heading takes more lines and the band grows (at the cap 21: 2 lines a width). The stat tiles' values and the list's dates still shrink to fit one line.
- **The stage** is the root (`'map'` in `BL2_STAGES`), the frame's own numbers at three widths. Seeded roots 808.0 on the canvas (986 at 1440) / 860.5 / 1292.0.
- **The wide typewriter face** at every width: the map is off `displayNarrow`. `STAT_EMS.Backline` and `gigs[].dateEms` read `bl2NameEms`.
- **Three rings**: `--hvRing` is cream on the root and ink on the travel card and the map card.
- **The list**: the weekday over each date is **worked out** (`gigs[].weekday`), and a date that names no real day prints without one, its column kept. The panel says so under the row (`gigDateNote`'s
  `weekday`). A long date sets smaller; **a long venue takes a second line** (user call, where the 768 frame cuts it with `…`).
- **`venueY` seats the venue's line** 1.7 / 2 / 2 lower: the frames' line holds a `↗` from another face, which stretches its box. It is not the typewriter's narrow raise.
- **The tickets arrow** stands on three no-break spaces, so it never breaks onto a line alone, and lands within 2 px of the frame's.
- **The art is traced** (no raster, no request): streets at 100 × 80, two roads (28° and −65°) crossing on the rings' centre, the disc, two dashed rings, the mustard corner disc, turned .6° about its centre. The zoom discs stand over it
  unturned. It gives up one title line before the card grows, so a two-line venue does not move the page.
- **At 768 the frame squashes the drawing** (stadiums, shifted pins): **true circles**, 231 for the disc, the pins at the 1440 shares (user call).
- **The route is cream while the picked pin stands on the disc, ink off it** (user call): ink on the disc is about 2.4:1.
- **The pager is ours** (the frames draw none): the repertoire's, turned for a dark ground: ink arrows on cream, the current page ink on mustard, the rest dashed cream. `heldPages` holds the height (858.1 / 912.7 / 1335.4 on every page
  of twelve gigs).
- **Keyboard, live**: the pills, each venue and its tickets, the pager, the zoom discs, `Expand view`; 15 stops with twelve gigs half linked. Enter or Space on a venue hands the focus to the venue now at its place. The pins are mouse-only.
- **Caps** (`limits.mjs map --themes=8 --designs=1 --check --extra-lines=gigs.venue,travelTime,fee`): `heading` 21, `listLabel` 54, the stat labels 13, `status` 12, `updated` 38, `expand` 28, `travelTime` and `fee` 13, `gigs.venue` 31,
  `city` 15, `time` 11, `month` 5, `day` 3. **By the pair, at 768**: `kicker` 21 with `chipLabel` 13, `venueCta` 11 with `routeCta` 14, `homeLabel` with `venueLabel` at 22.
- **The header's Location caps nothing here** (`IDENTITY_CHARS.map.location.Backline` is `[null, null]`): layout 2 prints the map's own Town. `terms`, `homeCaption` and `venueCaption` are not drawn, and not in the panel.
- **Inline editing**: `Backline.1.map.*` rows in `INLINE_HEAD` (the featured gig's date and time, printed nowhere) and `INLINE_LINES`. `inline-probe` 38 slots a width, `focus-probe --prime` 53 controls, `photo-probe` no slot.

## Inline editing — a pair line repeated past the pager (JP-173, 2026-11-26)

A gig row's `City · Time` line opened nothing, city and time both, when a row **past the pager** printed the same line as a drawn one. The ticket blamed the city matching the map's town; that is not the cause. The seeded five gigs are one page and every row opens. Renaming the city "fixed" a row only because it made its line unique, and `Lake District` opened for the same reason. The tester's list was longer than the seed (`05 OF 12`).

The lined branch of `inlineFieldAt` took fewer nodes than rows only when the rows that open the column all print this one line (JP-158, above), which a page of mixed lines never does. Each `LINE_PAIRS` slot now carries `pairLine`, and where the clicked node prints it, the pair lines drawn are read as the head of the column (`prefixSlot`): the nth is the nth row's. It is template-blind and covers layout 1's rows, layout 3's list and the repertoire's `mood · length` set lines (a fourth set repeating a drawn line). Measured with a 12-gig list set through React state, which `inline-probe` cannot do (it walks the seeded single page): Headliner and Lime layout 1 at 1440, 768 and 390, and layout 3 and the set lines on Retro, Lime, Grunge, Editorial and Pop at 1440: the rows go from dead to their own slots (compared with the old code). Layout 1 at 1440 was also run, on the fixed code only, on the other seven templates, where every row opens its own slots. Typing in row 5 changes `gigs[4]` alone on all nine.

**The fallback is the pair line's alone.** Layout 2's list prints `city · month · time` from the **second** row (the first is the travel card's), so pairing its head with the column's could be off by one.

**Open on layout 2, older than this fix, none of them fixed.** All need rows that share city, month and start time with another:
- **Wrong row from the list line.** On a paged list whose rows 1 and 2 are such twins, row 2's list line opens row 1's `city` and `time`, so typing edits the wrong gig. Seen on Retro, Lime, Grunge, Editorial and Pop, identical before and after. Likely JP-158's rule reading row 1 as drawn.
- **Wrong row from the featured card.** Lime, five gigs, row 4 sharing row 1's line: the card's bare city opens `gigs[3].city`. Seen on the old code, not traced.
- **Dead featured city.** With the paged twins list above, the card's two bare `Manchester` nodes open nothing on those five templates. On the seed (checked on Lime) they open `gigs[0].city`.

## The published pager on every template (JP-172, 2026-11-26)

Layout 1's other eight designs (Retro's, the tree Lime, Grunge, Editorial and Pop share, `LatticeMap`, `PaperbackMap`, `HeadlinerMap`) hold the tallest page as Backline does. One helper, `heldPages(count, current, draw)`, is the grid stack; `BacklineMap` and `BacklineRepertoire` keep their own inline copy of it. `EventsMap`'s seam hands the maps `holdPages(draw)`: live and past one page it stacks every page, else it draws the visible one, bare. `draw(list, from, current)` takes the gig's place in the whole list from `from` (the date tiles' colours), and a page that is not `current` takes **no pick and no ring**, since `onPick` and `lit` count from the visible page. The pins stay the visible page's. **Retro's rows are bare children of the panel's column**, so only its held pages get a column each, on the same gap; the canvas and a one-page list are the same markup as before on every template (675 renders of `#root`'s `innerHTML`, all nine templates, three widths: 0 differ).

Walked with real clicks on every page, by the arrows and the numbers, with 10 and 12 gigs, long copy on the last gig, and long copy on every gig of page 2 of 10 (`&noclamp=1`), at three widths: the pager's top and the root's height are the same on every page. Before, a short last page drew the pager 170 to 330 px higher (Lattice's 1440 map did not move: its pager sits on the panel's foot, and the card sets the height). **The rows of the shared Lime tree never grow** (venue and city ellipsise), so there only a short page moved it. The pick rings one visible row and is still lit after paging away and back. Editorial's leant panel had also moved its arrows 2 to 3 px sideways, with its height; it no longer does.

**Canvas / live difference**, as Backline's: a published list whose later page is taller than its first opens taller than the canvas (390: Lattice with 10 or 12 gigs, 1370.66 against 1337.67).

## Seen: layout 2's pager rides a short page (2026-11-26, not fixed)

Found while checking `pageWindow`'s other callers for the repertoire's pager fix ([repertoire.md](./repertoire.md)), which left the map's markup unchanged. Layout 2 does not hold its tallest page (JP-172 was layout 1): with 12 gigs, published, its pager moves up about 180 to 240 px on the short last page, on all nine templates at three widths. Sideways it holds. Layouts 3 and 4 pass `Pager` no numbers (`pages: []`, two arrows) and do not call `pageWindow` for it; their arrows' movement was not walked. **Paperback's layout 2 no longer does** (its own tree, 2026-12-15): it holds its tallest page with `heldPages`.

## The pager by keyboard (repertoire keyboard ticket, 2026-12-07)

Every events-map pager drawn by `Pager` is keyboard-operable when live, with the repertoire's names and ring ([repertoire.md](./repertoire.md), *Keyboard*). Layout 1 passes `ring: G.onPanel` (not under Editorial, whose default reads better) and layout 3 its ground's ink, where the default ring did not read. Lattice's, Paperback's, Headliner's and Backline's own layout-1 **map** pagers are still spans (their repertoire pagers are not). Midcentury's (section 6, 2026-12-13) is not: it takes `pagerKeyboard` with the seam's `onPage` / `onStep`, ringed white on the 1440 navy and navy in the narrow cream cell. Paperback's layout-2 map pager (2026-12-15) takes `pagerKeyboard` too, ringed ink.

## Lattice · layout 2 (plans/lattice/layout-2.md, section 9, 2026-12-24)

`LatticeMap2` / `LT2_MAP` (`EncoreSection.jsx`, before `BacklineMap2`), dispatched from `EventsMap`'s layout-2 seam with Headliner's `g`. Frames `208:5010` / `208:10076` / `208:13928`: the orange band (Scheme 7, `#ED6D40`) the form goes on in, with a near-black
travel card over the list on the left and a pale map card on the right. The behaviour is Headliner's (above; user call): it rests on Private wedding, a row or a pin features its gig, `+` / `–` zoom, five gigs a page. What is Lattice's own:

- **It joined by adding `MAP2_LATTICE` to `COPY2.map`.** `EYEBROW2_NO`'s map row takes its words from `kicker` (*Travel radius*), so the section reads 003 on a seeded card-2 page and the form after it counts 004. Emptied, the number, the dash and the words go, and the form counts 003.
- **The stage** is `vm.pad`'s (`'map'` in `LT2_STAGES`). **Heights are minimums** (user call): the map card's is `cardMin`, and the drawing gives up one title line before the card grows, so a venue on two lines does not move the page.
- **The 768 map card reaches the right margin** (user call), where the frame's ends 45 short. The rings and the disc keep the frame's sizes; the pins keep their shares of the wider box.
- **The travel card**: the label wraps beside the teal chip (`s.onScheme[4].bg`), so a long one takes a second line and no row of its own. The three tiles are `s.bg` orange, the teal and `s.onScheme[1].bg` grey; a label may take two lines, and the three values stand on one foot line. A value is fitted by its widest word
  (`STAT_EMS.Lattice`) and at 768 and 390 may run a few px into the tile's own padding, as the frame's `~2 hrs` does. *Willing to travel to* is one line at 1440 (the frame's second line runs onto *Lake District*) and the frame's two at 768 (user call).
- **At 768 the two buttons stack**, as drawn, and the row keeps both buttons' height while any gig has a tickets link, so a pick moves nothing under it.
- **The date badges** turn square (`s.box1`) and round (near-black) by the row's place in the list, not by gig. **A venue may take two lines** inside its row (user call). The tickets arrow stands on no-break spaces, so it never breaks onto a line of its own.
- **The map is drawn, not `RealMap`**: inline SVG (a street grid, two roads through the centre, a pale blob, two dashed rings, the disc, the dashed route), with Midcentury's pin seats (`MC2_MAP_PINS`, `MC2_MAP_AT`) and `PB2_ROADS`. No image file and no request.
- **The low contrasts are the frame's** (user call): the route 2.19:1 off the disc and 4.69 on it, the outer ring 2.14:1, the rows' rule 1.29:1. All decoration.
- **Drawn signs**: `ne` in `latticeArt.jsx` (the frames' Inter `↗`, after a venue and after *Expand view*), `dot` and `square`. The frames draw no pager; ours is the repertoire's cells, near-black on the orange.
- **Keyboard**: 16 stops with twelve gigs, one link in two: Venue link, Get directions, each venue and its tickets arrow, the pager, the zoom squares, Expand view. The ring (`--hvRing`) is pale on the travel card and near-black elsewhere. A picked venue hands the focus to the venue now at its place. The canvas keeps none.
- **Caps** (`limits.mjs map --themes=5 --designs=1 --check --extra-lines=kicker,radiusLabel,travelTimeLabel,feeLabel,gigs.venue,gigs.city,gigs.time,travelTime,fee`): kicker 22 beside chip 12, heading 20, home and venue labels 21 each, travel time and fee 12, the tile labels 17, Venue link 12 beside directions 14, map label 12 beside
  caption 28, Expand view 22, list heading 42; a gig's venue 32, city 15, time 11, month 5 and day 3 (what the round badge holds at 390; the probe reads the square one's 7 and 4). Any date fits the circle; three `W`s typed as a day pass its edge by up to 5 px.
- **Ledger**: `INLINE_HEAD` and `INLINE_LINES` `Lattice.1.map.gigs.*`, as Headliner's: the featured gig's date and time print nowhere.
