# The pricing section — working notes

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **The pricing cards filter, in the published tab only.** The Solo / Trio / Band selector was a
  constant (`TIER_MODES`, gone) over a hardcoded three cards; the packages are now the artist's
  (`FIELDS.pricing.tiers`, below) and the chip row is **derived from their tags** by the same
  `repChips()` the repertoire uses — so the seeds' tags are what redraw the frame's three modes.
  **The row carries no `All`** (JP-089, user call, 2026-10-05, reversing "the extra `All` chip …
  is the intended diff" and `../plans/editorial/qa-fixes.md` JP-089 decision 2A): no pricing
  frame on any template draws one, so `vm.tierChips` is `repChips()` with its `REP_ALL` head
  sliced off, at layouts 1 and 3 alike, where the repertoire's row keeps it (its frames draw it).
  At rest **no chip is lit and every package is on show** (`chip` starts at **-1**, not the form
  chip's 0: "every package" is the useful rest here, where the form's chip is a choice the
  visitor must make). A press lights a chip and filters to its packages, and a press on the lit
  chip clears it, the gallery tile's *second click resets*. The canvas pins -1. The frames' lit
  chip (*Club Night* at layout 1, *Duo* at layout 3) over every card is the one named diff left:
  a lit chip that filters nothing would mislead on the published page. **Backline's layout 1 is the amendment** (JP-186, user
  call, 2026-11-27): it rests on its first tab, lit on the canvas and in the published tab, **only while every package carries
  that tag** (`vm.tierRest`: 0, else -1; declared on Backline's layout 1 and, since JP-209, JP-223 and JP-248, on Headliner's,
  Paperback's and Lattice's, and on Paperback's layout 3 since 2026-12-29; every other template and layout rests unlit), so a lit tab never hides anything. Its
  seed makes that true: `TIERS_BACKLINE` through `tiersSeed` tags the Festival Set `Solo, Trio, Band`. An artist's own list
  rests lit only if every package carries the first tab's tag. The state is `null` until the first press and resolves to
  `vm.tierRest` where it is declared (`Math.min(null, n)` is 0, which would light a tab on every template). A press on the
  lit tab clears it (-1, which stays cleared), as everywhere. **Layout 3 seeds its own tags** (JP-070, user call,
  2026-09-29, reversing the "one tag list for every layout" reply): its frames' capsule reads Duo /
  Trio / Band where Retro's layout 1 reads Solo / Trio / Band, so with `tiers` absent, `sectionVm`
  and `tiersVal` both read `TIERS_3` at `d === 2`. That is `TIERS` with *Solo* → *Duo* and nothing
  else, so `pageTiers()` (name and price alone) keeps `TIERS` (Paperback's layouts 2 and 3 alone seed other names and prices, which `pageTiers(sections, themeName)` reads off the section's design: *Paperback · layout 2*, below). **Lime's, Grunge's and Editorial's
  layout 1 seeds its own tags too** (JP-089, user call, 2026-09-30, reversing Lime layout 1's inherited seed):
  their frames' row reads *Private Event / Club Night / Festival* and their cards print no tags, so
  at `d === 0` under those three templates an absent key is `TIERS_1`, one occasion per package in
  the frame's order. **Pop's layout 1 joined them** (its layout-1 pass,
  section 7, 2026-10-02): its frame's row reads the same three, so `tiersSeed` named `'Pop'` beside
  `limeTreeTheme()` until Pop's layout-4 sweep widened `limeTreeTheme()` itself and the seed
  became the group alone. Retro's
  layout 1 keeps `TIERS`. Both callers go
  through **`tiersSeed(themeName, d)`** in `data.js`, so `sectionVm` and `tiersVal` resolve one
  expression rather than two mirrored ones. The frame's lit *Club Night* is not reproduced (above).
  The gate is `FORM_FIELDS_4`'s, the
  absent key alone: once the artist edits the list it is theirs at every layout, Duo and all. The row is **not rendered at one chip**: a page whose
  packages carry no tags, or one tag between them, has little or nothing to filter, which is the
  pager's rule (JP-089 chose it over a lone toggling chip; before it, one tag drew *All · tag*).
  `active` is clamped against the row, and is -1 whenever the row is not drawn, so a republish
  down to one tag cannot leave a filter on that nothing on the page clears; the card **keys on the package's index in the whole
  list** (`t.n`) rather than on its place in the filtered one: the card cross-fades its
  background, so a positional key would hand a filtered-out card's node to its neighbour and
  animate one card hue into another. The tilt and the mobile overlap take the *rendered* index
  instead — they are decoration, and the deck has to read as a deck at any count. The hue is
  computed over the whole list in `sectionVm`, the gigs' rule. The empty state is one message where
  the repertoire's is two — every chip exists because some package carries its tag, so a
  filter here cannot empty a list that has anything in it; there is no search box to do what the
  repertoire's does. Three columns stay three columns:
  a fourth package wraps to a second row rather than squeezing the first three. The card's Book
  pill takes `vm.tierBookTo`, which is `vm.bookTo` **minus `pricing` itself** — `CTA_TARGETS.book`
  ends there, so the pill would otherwise scroll the visitor to the section they are reading; with
  neither a form nor a calendar on the page it resolves to nothing and `BookPill` stays a span.
  Its label is **`rowCta`**, the *Package button*, at layouts 1, 3 and 4 (JP-070, user call,
  2026-09-28; it had been layout 4's alone, and the other two printed the unfielded `cta1`). Like
  `FORM_BTN_4`, it seeds per layout: `vm.tierRowCta` is "Book Now", "Book" or "Start Enquiry"
  (`PRICING_ROW_CTA_3`, `PRICING_ROW_CTA`), resolved in `sectionVm` and `EditPanel`'s chain. An
  emptied label drops the pill at all three layouts. A long one wraps rather than widening the
  page, as layout 2's plan card pill (its own `cta`) does. **Editorial's layout-1 deck fits the
  label first** (user call, 2026-10-05, `plans/editorial/display-face.md` step 4): Gloock set the
  seeded BOOK NOW 104.8 wide at 768, where the frame's Fisterra is 88, so the pill needed 186.8
  in a 182.7 card and the seed wrapped. The label is now `min(list, max(12px, room / ems))`.
  The room is the card's content box, the pill's wrapper being the `inline-size` container, less
  BookPill's 82 of padding, gap and disc (× 0.82 on the canvas). The ems are
  `vm.tierRowCtaEms`, `navFace` of the label. It wraps only below 12px. The seed sets at 17.06
  at 768, and 1440 and 390 keep the ramp.
  **Everything in this paragraph from "The row is *not* rendered at one chip" on is the deck's**
  — layout 1's and, where it says the same thing, layout 3's: layout 2 is a single big plan, and
  its chip row names the
  **packages** rather than their tags — one chip each, the card showing the one selected, so the
  design cannot strand every package but the first. It is the same `chip` state, the same `s.live` gate and the same clamp,
  floored at 0 (layout 1's rest is -1), and the canvas pins 0, where the frame draws chip 0 filled;
  what it is not is a filter,
  which leaves `vm.tierChips` reaching layouts 1 and 3 (`FIELDS.media.soundcloud`'s case again —
  the field's hint says which layouts read the tags). Its card is painted from **`vm.tierHero`**,
  not from the selected package: the hue belongs to the seat, the media player's fan rule, or one
  card would recolour on every toggle. All three layouts' colours now come out of one
  `tierHues()` in `sectionVm`. Layout 2 also has no grain — its frame carries none — and it is
  what made **`BookPill`'s flat branch honour `bg`/`fg`** (defaulting to the accent pair): a pill
  standing on a card in the accent hue was invisible on Pop, in layout 1 as well as layout 2.
  That branch went with the flat family in Pop's layout-1 sweep, once Pop took the Lime pill at
  every layout.
  The card's pill is labelled by `cta` (`vm.pricingCta`, uncased) with `note`
  (`vm.pricingNote`) beside it and stacked under it at 390, in Retro's card, Lime's, Grunge's,
  Editorial's and Pop's alike
  (JP-036: Lime's pill took no label and printed the section's static `cta1`, "Book Now", where
  its frame reads the same "Enquire about a date"); an emptied label drops the pill, an emptied
  line its span, and both the row. The picked chip is redrawn in `sem/active` under Lime and
  Grunge, whose frames' pick is the card's own colour; Editorial's frame draws its pick visibly,
  a `tag/1/bg` fill in the idle chips' ring, so it is followed rather than redrawn. Pop's frame
  draws it the same way, but its label stays the idle chips' lime on the yellow fill (1.15 : 1),
  so Pop follows the fill and ring and re-inks the picked label to the tag's own ink, black
  (user call, 2026-10-05).
  **Layout 3 is a stack of full-width rows on the page ground**, and it filters as layout 1 does
  — the same `chip`, in the frame's segmented capsule instead of a loose chip row — but what it
  adds is a **seat that the filter moves**: one row *on show* is filled in `vm.tierRow`'s
  hue where the others are merely outlined in it, and carries the frame's FEATURED badge. It is
  the package the artist **ticked Featured** (JP-048, user call, 2026-09-24: a raw checkbox per
  `TiersField` row, the *Start fresh* precedent, acting as a radio that can be emptied —
  `vm.tiers[].featured`, not in `TIER_KEYS`, so `blankRow` ignores it) while the filter leaves
  it on show, and otherwise the last row on show — so the seed, which ticks nothing, keeps its
  picture, and hiding the ticked or the last package promotes whatever now ends the stack,
  though never onto a package the artist added and left empty, since `sectionVm` drops those
  first (JP-048, below). Layout 1's glow reads no tick and stays positional. That is the deck's own
  rule that the tilt and the mobile overlap take the **rendered** index while `t.n` keys the
  card, and it is not drawn at one row. `vm.tierRow` is `tierHero`'s shape with one extra
  constraint — it has to read against the **page** rather than on a card, so it walks `T.tags`
  from the frame's own index to the first hue that clears `tierHues`' 0.22 against `bg`, since a tag
  can be the page ground itself (Grunge's fourth was its black, before Static Youth left it two tags). Its selector is the one thing in that branch
  not standing on the page ground, so its outline and idle labels take `paperFg` and not `tx`.
  Its head's line is **`FIELDS.pricing.intro`**, `in: [2]`, seeded **`PRICING_INTRO_3`**, the
  frame's paragraph without its first sentence (JP-070, user call, 2026-09-29): "Four ways to book
  this act." counts packages the artist never typed, and the frame itself draws three.
  Beside it stands the frame's "Save 15% on bundles", **`FIELDS.pricing.offer`** (JP-046, user
  call, 2026-09-24; the fit had dropped it as a discount no field states): seeded with the
  frame's copy, emptiable, `in: [2]`, in every template's block, and the capsule's row stands
  on either half — an offer is not a filter, so it outlives a page whose packages carry no tags.
  **Lime's, Grunge's, Editorial's and Pop's stacks read no `vm.tierRow`**: Lime's frame outlines
  the rows in the accent and fills the moving seat with it, ringed and lettered in the page ink,
  Grunge's names Scheme 3's own three literals, Editorial's dashes its square paper rows 10,
  10 in the seat's terracotta and paints the moving seat off `s.onScheme[3]` — ink dashed blush,
  a terracotta numeral — and Pop's rings its white rows in lime and paints the seat off
  `s.onScheme[2]` (below), so the walk (which reaches pale lime under Lime and the page's own
  black under Grunge) is Retro's alone; the seat still moves exactly as above, every leaf of
  it read off the nested scheme wherever the filter stands it. The four templates' capsule
  draws the frame's own pick (`sem/text/1` under `sem/bg`), not layout 2's redraw.
  **Layout 4 filters nothing at all**: it is a stack of service rows on the page ground, the one
  pricing design with no chip row, no state and no control but the Book pill, so `chip` is
  untouched there. One row per package, divided by a 4px rule in **`vm.tierRow.card`** — layout
  3's own seat, reused because a rule has that outline's job of reading against the page (under
  Lime the rule is `s.ac` read directly, layout 3's `tierRow`-not-read rule, and under Grunge
  `s.stroke2`, `#FF0000`, in the same widened block; an inset shadow
  rather than a border so the frame's row height holds; under Editorial it is 1px of
  `s.stroke2` terracotta dashed 10, 10, a `DashRule` on the row, and the tag chips' leaked
  hairline is dropped, invisible on paper; under Pop it is Grunge's 4px `s.stroke2`, lime, and the
  hairline is dropped as Editorial's, invisible on white) — and
  that rule is the one thing in the branch that **bleeds**: the row cancels the root's padding and
  puts the identical value straight back, so the border reaches the page edges and the content
  keeps the section's column, which is the frame's 56 / 30 / 10 inset because `padX` is now that
  inset on every section and layout (JP-038, user call, 2026-09-24; the layout-4-only arm it
  replaced is gone), the footer included. The one exception is layout 3's 390 stack under the
  Lime tree, below. It is
  the first pricing layout to draw **no heading at all**, so `heading` reaches layouts 1, 2 and 3
  alone; and the only one to read a package's **tags and its features together** — the tags as the
  frame's small hairline chips, cased in `sectionVm` as `vm.tiers[].tagLabels` because `t.tags`
  stays raw for the filter matching, and the features as its coloured ones, one per feature over
  **`vm.tierFeatSeats`** (`vm.chips`' construction, a seat per index rather than a hue per
  feature; under Lime the seats are the layout-4 header's own chip pair, `s.box1` / `s.ac` by
  parity, inlined in the block, and under Editorial `s.onScheme[1].chips` by parity, blush and
  terracotta, the pair the frame names outright, and under Pop its first four seats **by index**,
  lime / pink / blue / teal, since the frame binds `scheme/1/tag1–4` and re-seats a row's pills by
  each label's place in its chip row). `unit` moves with it: nothing prints a suffix after the price here, so **`vm.tierKind`**
  — the unit with its leading slash dropped — stands above the numeral where the frame writes
  SET / PROJECT, which is one section-wide word against the frame's different one per row.
  **Under Editorial the name and the numeral are `faced`** (Display/SM through `faced` /
  `facedLh`, Grunge's arm; `plans/editorial/display-face.md` step 4, layout 4, user call,
  2026-10-06): the frame states Fisterra there, and raw, Gloock's taller cap set THE HOUSE PARTY
  and THE WEDDING SET on two lines in the 1440 name's 335.4. Faced they are 326.3 and 333.7 on
  one. The numeral is lifted 0.045em (Noto took 0.07). **Under Pop** they are Titan, `faced`
  and upper, the name and the numeral lifted 0.14em and the kind 0.1em, the price column's floor
  225 (`plans/pop/layout-4.md`, section 7).
- **The `[ PRICING ]` eyebrow is gone** (user call, 2026-11-12). The small bracketed line over layout 2's
  heading (design 1, so layouts 2 and 6 of the picker) was `FIELDS.pricing.kicker` (JP-095 (a)). It is
  deleted with `vm.pricingKicker`, `PRICING_KICKER`, its `INLINE_PART` row and its `reach.mjs` probe,
  as the testimonials' and the bio's labels were. The head is the heading, the quote and the credit
  row. A stored `kicker` on an old page is never read.
- **Layout 2's features label is the artist's** (JP-095 (a), user call, 2026-10-01, the label shape of
  JP-071 and JP-090): `featsLabel`, the `WHAT’S INCLUDED` over the plan card's features, `in: [1]` and
  read by both bodies. It is seeded `PRICING_FEATS_LABEL` in the capitals the frame types (`964:64610`'s
  text layers are named so), and printed as typed: the sites carry no casing, so none was added, and the seed is
  the rendered bytes, curly apostrophe included. Emptied, it is
  not drawn; the features label still stands only while the package has features. A long one
  wraps. **`featsLabel` reaches layout 3 too** (JP-125, user call, 2026-10-09): both bodies print
  it over every package's features, so it is `in: [1, 2]`. Layout 3's FEATURED badge is
  **`FIELDS.pricing.badgeLabel`** (`vm.tierBadge`, seeded `PRICING_BADGE`, `in: [2]`), the same
  shape: printed as typed, and emptied it is not drawn while the featured row keeps its fill,
  ring and inks.
- **Pop's layout-1 deck is three seats** (its layout-1 pass, section 7, 2026-10-02): by rendered
  index, Retro's tilt rule and Retro's angles (`TILT`, CSS +1 / −3 / +2), each seat a card ground
  off `s.onScheme[6]` / `[2]` / `[3]` with its own inks and Book pill pair, and the middle seat
  (`i % 3 === 1`, Lime's glow seat) carrying the starburst — so a filter moves colour, lean and
  burst onto whatever stands in each column, and one card on show is violet and unburst. The
  small print is the frame's one bound paint, `sem/text/1`, resolved in Pop's mode (`s.ac`). The
  rings and the 10px blue rule stand in a root-size layer that clips, and the root itself clips
  sideways (`popClip`, `overflow-x: clip`): a leant card's scrollable overflow is its whole
  overflow rectangle turned, burst included, which ran 21 past the published 390 page.
- **Pop's layout-2 plan card is a nested Scheme 7 and leans** (its layout-2 pass, section 6,
  2026-10-05): Lime's block, widened, reads the card's coral ground, lime ring, lime amount and
  `+`s and the pill's pair off `s.onScheme[7]`, while the head stays on the section's Scheme 1.
  The card turns CSS +3° at 1440 and 768 and +1° at 390 inside a slot-sized flex-column wrapper,
  with `w·sin θ / 2` of margin above and below (a percentage, which reads the wrapper's width):
  every master spaces it by its rotated box, so the row is that box's height. The published page
  needs no clip for it — the turned corners stay inside 768 and 390. The root's own 1px pink ring
  is drawn at 768 and 390 only, as the masters draw it.
- **Pop's layout-3 stack is Lime's geometry in Editorial's bindings** (its layout-3 pass, section
  7, 2026-10-07): the widened block's fourth `G` arm keeps Lime's 50 corner, 38 padding and 240
  tablet includes panel, outlines a plain row in `s.stroke2` (lime) on the white page, and reads
  every leaf of the moving FEATURED seat off `s.onScheme[2]` wherever the filter stands it — the
  row's `sem/bg` lime (not the Scheme 2 card's `box/1`), a pink ring, violet inks, a pink numeral,
  a `#D7FF23` badge lettered violet and a pink pill round a lime label and disc. The plain row's
  pill passes `s.ac` (`G.pillBg`), since `BookPill`'s default `pillBg` is black on Pop's Scheme 1.
  The root's 1px pink ring is drawn at every width (layout 2's was narrow only). The heading is
  lifted 0.1em and the numeral 0.14em; the names, at lh 1.2, are left.
- **Layout 3's 390 stack pads 60 / 20 / 60 / 20 under Lime, Grunge, Editorial and Pop** (JP-126,
  user call, 2026-10-09, reversing the layout-3 passes' named diff "390 keeps its 44" and JP-038's
  `padX` 10 for this one section). All four 390 masters stand the head, the capsule, the 350 rows
  and the small print 20 in, 60 from the top and 60 above the foot. `sectionVm`'s layout-3 pricing
  arm sets `vm.padX` to `20px` at mobile, the only section outside `column` to move it, and no
  node in the block reads `padX`. 768 keeps `padY` 56 over its head (JP-103: reported as
  matching), and Retro's own body keeps `padY` / `padX`.
- **Character caps** (session 4 of the character-limits pass, 2026-10-13;
  `plans/char-limits.md`, *Session 4*, and the per-width readout in
  `plans/char-limits/session-4-probe.md`). Every own text key has a `chars` row, and `tiers` has
  `cols` for `name`, `price`, `tags` (item and count), `blurb` and `feats` (item and count). The
  calls to keep:
  - **The price is measured as a price.** `priceParts()` splits it at its first digit, so a long
    price grows in its small tail (*£475 — £1,450 per evening*), and the probe reads it with
    digit-led samples. Prose has no digit and sets whole in the big numeral; that reading (a long
    *Price on application*) is lower. **JP-135 overruled it**: a digit-less price over 8
    characters is `prose` (from `priceParts()`) and wraps in its numeral's seat, a size smaller at
    layouts 2 and 3, instead of running past the card; *POA* and *TBC* stay a numeral. The caps
    did not move. Layout
    1's narrow deck holds 8–14, so the range form the layout-3 frames draw (13) does not fit every
    deck card; layouts 2–4 take 20–35.
  - **A column's floor is the longest seed of any design**, not this design's: the first edit
    stores the seed that was showing, and it then stands at every layout. Under the Lime-tree
    templates a tag chip is therefore 26 at every design (twice *Private Event*, layout 1's), and
    Retro's 12 (its seeds are *Solo*, *Trio*, *Band* and *Duo*). Layout 2 prints no tags and has no
    tag cap.
  - **The features' count is 15 at layouts 1–3 and 5 at layout 4.** One a line, the list grows
    down a hugging card and never broke up to the probe's 16, so it takes the block ceiling of
    three times the seed's five. Layout 4 draws them as a wrapping chip row, and a sixth wraps it.
  - **Floors.** The heading holds its seed's 42 at layouts 1 and 2 where line packing read 39–41.
    The names hold 16 (*The Festival Set*) at Pop's layouts 1 and 2 and at layout 4 under Retro
    and Editorial. The features hold 24 (*Drinks + dinner ambience*) at layout 3 on every template
    and at Retro's layouts 1–2 and Pop's layout 2. Grunge's small print holds 53 at layout 1,
    where the seed already takes two lines at 390.
  - **Editorial's layout-1 Book pill caps at 9**, one past *Book Now*: the deck fits the label by
    its ems (above), so a longer one shrinks at once. A shrink floor for it, as the name has, is
    the user's call.
  - **The leant cards' lines are counted upright** (`scripts/limits.mjs`): Retro's and Pop's
    layout-1 decks and Pop's layout-2 plan card turn, and the probe sets every turned ancestor
    upright while it counts a seat's lines.

- **Long words break and the numeral is capped** (user call, 2026-11-06; `plans/char-limits.md`,
  *Session 4*'s follow-up). Two inputs got past the caps above, which were read with prose and
  digit-led prices: one word with no space (a 160-letter blurb) and a price of digits alone.
  - `WRAP_LONG` in `EncoreSection.jsx` (`overflowWrap: 'anywhere'`) is on the root of each pricing
    layout, Lime tree and Retro both, and inherits to every name, blurb, feature and chip. **Put a
    new pricing layout's root on it too**, or a long word runs past its card again. It is not on
    the numeral (`white-space: nowrap`; the digit-less prose path has its own, JP-135).
  - `cols.price.num` caps the price's first number run (`priceCuts`), the big numeral, apart from
    `chars`, the whole price: **one number per template, the tightest layout's** (JP-168, user call,
    2026-11-11, was per layout: 5 6 12 12 Retro, 10 12 12 12 Lime, …): Retro 5, Lime 10, Grunge 11,
    Editorial 8, Pop 7, so a price typed at layout 2, 3 or 4 is not one the layout-1 deck then cuts.
    `clampNumeral` cuts the run on the page to `num − 1` characters and an **`…`**, which sets in the
    small tail (`priceParts` splits at the first non-number character): it was cut with no mark until
    JP-168, and `£450000000000` read as `£4500000000`, a price 100x smaller. A price stored over it
    (a layout swap, a legacy value) still renders cut, now marked;
    `capExcess` counts it, so `CappedText` refuses an edit past it and the counter reads
    `numeral n / cap`; the inline box reads it on the amount part only (`slotCap`). Not applied to a
    price with no digit. `limits.mjs pricing --keys=tiers.price.num` measures it.

- **A price with no digit is cut where its words start** (JP-156, user call, 2026-10-26;
  `plans/inline-qa-fixes.md`, Session 2). `priceParts()` cuts at the first digit; with none, the
  leading run of characters that are neither letters nor digits is the `lead` (trimmed) and the
  words are the `amount`: `£TBC` is `£` + `TBC`, `$ POA` is `$` + `POA`, drawn as `£650` is (small
  sign, big numeral), and the inline box on the numeral covers `TBC` alone. `TBC`, `POA` and
  `Contact me…` start with a letter, so they have no lead and stand whole, and so does `From £POA`,
  whose sign is not leading (prose after a symbol is left alone, the default taken in the plan).
  `prose` is judged on the amount, so `£Contact me for a custom quote` is still prose, now with a
  small `£` before it. `tail` is empty without a digit. **A price of symbols alone** (`£`, what is
  left when the words are deleted) is all lead with an empty amount, so the next word typed keeps the
  sign: without it, delete-then-type lost the `£` by the same route as the ticket. A lone `—` is cut
  the same way (a small dash, empty numeral).
  **One helper cuts the price: `priceCuts(raw)` in `data.js`**, returning `{ at, end, prose }`
  offsets into the string as given (`[0, at)` the lead's seat, `[at, end)` the amount, `[end, …)` the
  tail's). `priceParts()` reads the three parts off it and `priceWrite()` in `EncoreBuilder.jsx`
  splices a typed part back at the same offsets, keeping the other two as stored; `slotText` and
  `inlineSlots` read `priceParts()`. They drifted once (the write kept a regex of its own and had
  no lead for a no-digit price, so a typed `450` over `£TBC` came back as `450`); do not copy the
  regex into a third place. Not covered, named: a leading bracket or quote (`(TBC)`) is a lead like
  any other symbol run, since the rule assumes no currency.
  Measured at the change: the two-build digest of all five templates' seeded pages moved 0 of 16 files
  (no seed is a symbol without a digit); `limits.mjs pricing --seeds` 0 over their caps and `--check` 0
  failing; `inline-probe --cat pricing --check` PASS on layouts 1 and 4 of all five templates at 1440 and 768.
  A side effect: `£Contact me…` clamped on the page (`£Contac…`) opened nothing on the old cut, since the
  clamp stem was `£`-led; with the `£` in its own node the numeral opens.

## Lattice · layout 1 (plans/lattice/layout-1.md, section 7, 2026-11-19)

Frames `1:915` · `1:9547` · `1:10518`. **A block of its own, `LatticePricing`**, not Lime's: it stands in `Pricing`'s `if (s.limeTree)` **after the seam**, so `chip`,
`active`, `shown` and `pressChip` (the published filter, the Book pills' `tierBookTo`, the `s.live` gate) are the shared ones and come over in `g = { shown, active, pressChip }`.

- **Seats are by the package's place in the WHOLE list** (`t.n`), not by the rendered index (Pop's and Lime's rule): package *n* is on Scheme `[3, 5, 4][n % 3]` (dark `#262626`, orange
  `#ED6D40`, teal `#5C939F`) and prints `[ 0(n+1) ]`, so a filter never recolours a package or renumbers it. The card reads its seat's own pair (`S.bg` ground, `S.tx` ink); the bar is
  the reverse (`S.tx` ground, `S.bg` label), which is what all three frames draw (the dark card's `#F2F2F2` bar under `#262626`, the other two's `#111` bar under the card's colour). The
  dark card's feature rules are `S.tx` at 28%, the other two's solid. The halo is `boxShadow: 0 0 36 S.bg @ 30%`. The section stands on Scheme 8 (`SCHEMES_OF.Lattice` already seats
  pricing there: no row added) and `s.onScheme[n]` supplies the card schemes.
- **Grid**: three columns at 1440 (a fourth wraps), **two at 768 with the last card of an odd count spanning both**, one at 390, 24 apart everywhere; every card `min-height` 520 (x 0.82
  at desktop, where the content is taller), the bar pinned to its foot by `margin-top: auto` over the frame's 22 flow gap. Padding 28 / `24px 21px` / `20px 16px`.
- **The chip row** is a boxed segmented control (1px `s.tx` ring, 3px, 4 in, 40-tall tabs, the lit one `s.activeBg` under `s.activeFg`), at the right of the head at 1440 and under the heading narrow.
  Not drawn at one tag or fewer, wraps inside 342 at 390. **At rest *Solo* is lit, as the frame lights it, while every package carries it** (JP-248, 2026-12-03; JP-186's
  rule, `vm.tierRest`; until then none was, JP-089). The seed is `TIERS_BACKLINE` (the Festival Set takes `Solo` too), so the lit tab hides nothing; an artist's own list that
  does not tag every package with the first tab rests on none, and a press on the lit tab clears it.
- **The price is one run in the display face**, as the frame sets `£450`: the lead, the numeral and a range's tail are inline spans of one size, and a tail wraps at its spaces
  (`£475 — £1,450` reads `£475 —…` at its cap). `limits.mjs` read the earlier small-tail build (a body-face tail on the baseline) as two lines at every width.
- **The unit is the frame's `/ event`** (mono, upper-cased, right of `[ 0N ]`; JP-249, 2026-12-03: `PRICE_UNIT_LATTICE` through `priceUnitSeed`, layout 1; until then the shared `/event`
  printed). It is one stored string, so the slot stays editable. The small print keeps the shared seed's Oxford comma, which Lattice's frame sets too.
- **The eyebrow** `[ 006 ] ——— PRICING` (JP-243, 2026-12-03, reversing call 1 for it): `eyebrow`, widened to Lattice's layout 1, seeded `Pricing`,
  `LatticeEyebrow` 28 over the heading inside its column (732.22 / 585.77 / the measure), so the chip row stays on the head's foot at 1440. It stands
  over an emptied heading too. Emptied, the row and its gap go. Cap 25 (one line at 390). Heights 845.9 / 1571.6 / 2106.8 (the frames' 1031.83 x .82,
  1572, 2107). The frames draw no `Most popular` or `Sold out`: nothing to gate.
- **Glow** is the root's own `radial-gradient(ellipse 60% 55% at 50% 75%, glow 14%, 0 at 70%)` (`s.pr && s.v0 && s.lattice`), which all three frames' `gradientTransform`s reduce to. No `url()`.
- **Caps** (`FIELDS.pricing`, measured with `limits.mjs pricing --themes=5 --designs=0`): `heading` 42 (floor: measured 32, the seed's four lines at 390 are the frame's), `tiers.name` 16 (floor, measured
  15), `tiers.price` 9, `tiers.price.num` **7** (measured 9 / 10 / 12; held to Pop's provisional 7 because the scalar is one number per template, the tightest layout's, and layouts 2-4 are unmeasured),
  `tiers.tags` item 26 and count 3, `tiers.feats` item 24 / count 15, `unit` 29, `rowCta` 34, `sub` 85. Layouts 2-4 stay Pop's rows, copied into explicit `Lattice` rows so no spec reaches Lattice through `specAt`'s fallback.
- `titleWordEms` fits the heading to its measure (`cat === 'pricing'` joins the Lattice list); `vm.pad` 78.72 / 77 / 58 top and foot with the bio's content insets.

## Inline editing (Lattice layout 1, 2026-11-19)

Every field the layout reads is printed, so `INLINE_OFF` has no Lattice pricing row. `inline-probe --theme Lattice --layout 1 --cat pricing --width 1440,768 --check`: PASS, 30 slots hit, 0 UNLEDGERED
(the 7 `off` since JP-248's third `Solo`, 6 before, are the derived `tiers[].tags`, as every template). The price is lead, numeral and tail spans, the `*.0.` slots Lime's block already settled; the unit is a slot on its stored `/ event`.

## Inline editing (plans/inline-edit-all.md, Retro layout 2, 2026-10-21)

Layout 2 draws the first plan only: the other tiers' price, blurb and features are *paged* (the chip row is live-only), the
probe's `paged` reading. `reviews` and `rating` (`32 reviews · 4.9 ★`) are `INLINE_PART` rows: the
brackets, the dot and the star are the markup's, the words unique on the page.

## Inline editing (plans/inline-edit-all.md, Retro layout 4, 2026-10-22)

Layout 4 prints a plan's price as one node (`£450`): `price.lead` and `price.amount` are one `*.3.` part row (`pricing.tiers.price`), two slots in a node settled on the click (the tail is empty, so never a slot). **`unit` is ledgered** (`Retro.3.pricing.unit`): the layout drops the leading slash, so the page prints `event` where the field holds `/event`; the box could not lie on the stored text. All three plans are drawn (no paging at this layout).

## Inline editing (plans/inline-edit-all.md, Lime layout 4, 2026-10-22)

The `*.3.` price part row carries over: a price is one node (`£450`), two slots settled on the click, in Bebas Neue (box `line-height` against the content rect flags it in `boxcheck`, harmless). `unit` is ledgered (`Lime.3.pricing.unit`: the page prints `event`, the field holds `/event`).

## Inline editing (plans/inline-edit-all.md, Grunge layout 4, 2026-10-22)

The `*.3.` price part row carries over: a price is one node (`£450`), two slots settled on the click, in Anton (box `line-height` against the content rect flags it in `boxcheck`, harmless). `unit` is ledgered (`Grunge.3.pricing.unit`: the page prints `event`, the field holds `/event`).

## Inline editing (plans/inline-edit-all.md, Editorial layout 4, 2026-10-22)

The `*.3.` price part row carries over: a price is one node (`£450`), two slots settled on the click, in Gloock (400, uppercase; the box `line-height` against the content rect flags it in `boxcheck`, harmless). `unit` is ledgered (`Editorial.3.pricing.unit`: the page prints `event`, the field holds `/event`).

## Inline editing (plans/inline-edit-all.md, Pop layout 4, 2026-10-22)

The `*.3.` price part row carries over: a price is one node (`£450`), two slots settled on the click, in Titan One (400, uppercase; the box `line-height` against the content rect flags it in `boxcheck`, harmless). `unit` is ledgered (`Pop.3.pricing.unit`: the page prints `event`, the field holds `/event`).

## Paperback · layout 1 (plans/paperback/layout-1.md, section 7, 2026-11-21)

Frames `1:2968` · `1:11610` · `1:12793`. An **own tree**, `PaperbackPricing` (`EncoreSection.jsx`, before `Pricing`), dispatched in `Pricing()` **after the seam** (`chip`, `active`, `shown`, `pressChip`, `tierBookTo`, the `s.live` gate) and ahead of nothing else Paperback's: the block gets `g = { shown, active, pressChip }`, so the chip filter and the Book pills are the shared seam's and only the picture is Paperback's. Stage pattern as the map's: `containerType: 'inline-size'`, `u(v) = v/fw*100 cqw` with the frame's px verbatim at all three widths (`PAPER_PRICING`), vertical insets in a child, `vm.pad = '0px <surplus>'` (`EncoreBuilder.jsx`, `cat === 'pricing'`).

- **The page**: a head (the `heading` in Bricolage, fitted to its box by `titleWordEms` × a per-width `fit`, three `PaperbackSparkle`s beside it), a pale-yellow tab pill, a deck of cards (3 columns at desktop, 2 at tablet with an odd last card spanning, 1 at mobile) and the small print in Caveat. Desktop numbers are the frame's at ×.82 (the h2's 63.72 is 77.76 × .82).
- **The cards** are turned by `PAPER_PRICE_TURN[t.n % 3]` (-3, 2, -2 degrees) and seated on lilac / pink (white ink) / cyan by `t.n % 3`: **by position in the stored list, not by tier**, so a filter that hides one card leaves the others their colours. The cyan is the frame's `#1CE8ED` (`PAPER_CYAN`), not the theme's `#A4F6F8`.
- **The price is one run** in the display face (`t.lead`, `t.amount`, `t.tail` as spans of one size, 800, line-height .8). The numeral is `nowrap`; a range's second half wraps at its spaces; a price with no digit (`t.prose`) sets 0.6× the size and wraps anywhere.
- **The badge** (a yellow disc with a white ring and a star, 12 degrees) is drawn on the package at `t.n === 1` only, positional like the card colours. The ring's words, `MOST BOOKED`, are drawn at tablet and phone width since QA round 1, session 5 (below).
- **The tabs** draw only while `s.tierChips.length > 1`, and **no tab is lit at rest** (the seam's `chip` starts at -1): the lit tab is ink with white text, and pressing it again clears it.
- **The button** is `PaperbackPill` seeded *Book this set* (`PRICING_ROW_CTA_PAPERBACK`, `fieldSeed` and `vm.tierRowCta`), pinned to the foot of the card.
- **Empty list**: a pale-yellow "No packages yet." row; an emptied `sub` drops the small print; a package with only a name keeps its card and its button.
- **Caps** (`limits.mjs pricing --themes=6 --designs=0 --upright`, `--check`, `--seeds`: 0 failing, 0 seeds over): `heading` 46, `tiers.name` 29, `price` 10, `price.num` 7 (the box measures 9 / 11 / 14, held to Pop's 7 as Lattice's is), `tags` count 3, `feats` item 35 / count 15, `unit` 11, `rowCta` 34, `sub` 80. **`--upright` is new**: a deck turned up to 3 degrees has bounding boxes wider than its lines, and a wide numeral then crossed the name row's box. The flag sets every turned HTML box upright before measuring; without it the price cap read 4, below its seed. Layouts 2–4 stay on Pop's caps.
- **Inline editing**: layout 1 passes whole (30 slots hit, 0 WRONG, 0 UNREACHED, 6 derived `tiers[].tags` ledgered off, at 1440 and 768); layout 4 prints `unit` without its slash, so `Paperback.3.pricing.unit` is ledgered (*derived value*). Pricing has no photo slot: `photo-probe` passes with 0 slots and no `PHOTO_OFF` row.

- **QA round 1, session 2 (JP-228, JP-216, JP-223; 2026-12-02; `plans/paperback/qa-fixes.md`).** **Three Paperback seeds, layout 1 alone** (shared constants did not move): `TIERS_PAPERBACK` (= `TIERS_BACKLINE`: the Festival Set takes `Solo` too, so every seeded package carries the first chip's tag), through `tiersSeed`; `vm.tierRest` is 0 on Paperback's layout 1 as on Backline's (JP-223, JP-186's rule: **only while every package carries that tag**, so a lit `Solo` never hides one, and an artist's own packages that do not all carry it rest on none). It **reverses** *No tab lit at rest*. The price unit's seed is `/ event` with the space (`PRICE_UNIT_PAPERBACK`, `priceUnitSeed`, in `sectionVm` and `fieldSeed`; `vm.tierKind` strips the slash and spaces, so no other layout reads a difference), and the small print has **no Oxford comma** (`DEFS_PAPERBACK.pricingSub` through `defSeed`; the frame has none, and layout-1.md's *Open calls* section 7 said it did). `defSeed(key, themeName, d)` now reads a per-template table (Backline's and Paperback's).

- **QA round 1, session 5 (JP-224, JP-233 `Pricing`; 2026-12-02; `plans/paperback/qa-fixes.md`).** Two fields, layout 1 alone (`in: { Paperback: [0], '*': [] }`), seeded with the frame's words, uncased, not drawn when emptied.
  - **`eyebrow`** (`Pricing`, `vm.priceEyebrow`): Caveat Bold in `s.text3` (the indigo), an unturned box [665, 30] / [429, 28] / [342, 25] at the head's corner turned -6 about its centre (nodes 1:2976 · 1:11615 · 1:12798), size 32 / 29 / 26, line 30.4 / 27.55 / 24.7, tracked -0.01em. **The 1440 text stands at (0.94, -8.95) in its box**, the frame's own offset (read from the design context's `top-[…]`, not the metadata's rotated bbox); the narrow ones sit at the box's corner. The head's seat (58 / 56 / 53) stays as padding. Cap 17 (the 1440 box; 75 / 41 at 768 / 390).
  - **`badgeRing`** (`MOST BOOKED`, `vm.priceRing`, **768 and 390 alone**: the 1440 badge is a plain ring, and the field's hint says so, `railLabel`'s precedent): `PaperbackRing` on the badge's own 128 viewBox (the badge is that box scaled to 104 at 390, so the ring scales with it), `R` 48.3, Figtree Bold 10.88, ink, tracked 0.3em, `textLength` = the circumference. **The frame's ring reads `MOST BOOKED • MOST BOOKED •`, the phrase twice** (22 glyph nodes, 1:11765 …): the field holds it once and `paperRingTwice` lays it twice while it is 11 characters or fewer (the seed's), once above that, so a long phrase still fits as the media's and the repertoire's rings do. **Turn -13.85, read back in screen space against the frame's 22 glyph rotations** (`getRotationOfChar` + the text's turn + the badge's 12 degrees): 0.4 degree at worst, 0.2 on average, both widths (the 390 frame's glyph boxes are the 768's x 0.8125, so the angles are shared). The seed's string sets 263.2 px unsqueezed on a 303.5 arc, so `over` is 0. `INLINE_OFF` `Paperback.0.pricing.badgeRing` (an svg textPath; the panel edits it and its focus box lands on the disc). Cap 29 (one lap's arc, `stamp: 'fit'`; the seed fits twice over). **Edge:** 11 very wide letters laid twice (`WWWWWWWWWWW`) would overrun the arc and be squeezed by `textLength`; the probe's prose cannot show it.
  - Pricing heights unchanged (1067.4 / 1479.3 / 2037.8 against the frames' 1067.4 / 1478.6 / 2037.2).

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16), and layout 3's by* Paperback · layout 3 *(2026-12-29); layout 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs pricing --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `tiers.price` [34,25,23] → [25,21,17]; `tiers.name` [16,30,18] → [16,26,18]; `tiers.feats` [24,24,62] → [24,24,57]; `unit` [39,27,51] → [31,23,39]; `reviews` [55,–,–] → [53,–,–]; `rating` [47,–,–] → [44,–,–]; `cta` [27,–,–] → [23,–,–]; `note` [55,–,–] → [54,–,–]; `featsLabel` [68,55,–] → [61,51,–]; `sub` [67,63,67] → [53,53,53].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `sub` L2-4 (53, 51), `tiers.feats` L2 and L3 (24 against 22 / 19), `tiers.tags` L2 (the card draws one chip). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these.

## Headliner · layout 1 (plans/headliner/layout-1.md, section 7, 2026-11-23)

Frames `1:5067` · `1:15838` · `1:16888` (1152 / 1556 / 2112 tall). An **own tree**, `HeadlinerPricing` (`EncoreSection.jsx`, before `Pricing`), dispatched in `Pricing()`'s `if (s.limeTree)` **after the seam**, ahead of Lattice's and Paperback's, handed `g = { shown, active, pressChip }`, so the chip filter, `tierBookTo` and the `s.live` gate are the shared seam's and only the picture is Headliner's. The stage pattern as the map's: `containerType: 'inline-size'`, `u(v)` in cqw with the frame's px verbatim at all three widths (`HEADLINER_PRICING`), vertical insets (96 / 77 / 58) in a child, `vm.pad = '0px <surplus>'` and `vm.titleWordEms` (`antonEms(w, -0.005)`, against `free`, the room the tabs leave: 1078.28 / 451.97 / 342) both extended to `pricing` in `EncoreBuilder.jsx`.

- **The page**: a sand band (Scheme 1, the root's own ground, no card margin) holding a head, three flat square cards and the small print on a 40 gap. **Nothing is centred in a taller box** (96 + 960.016 + 96; 77 + 1401.969 + 77; 58 + 1996.109 + 58). Measured against the frames with the seeds (desktop divided by the stage's 1180 / 1440 scale): the section 1555.94 / 2112.1 against 1556 / 2112, the head, tabs, grid, cards, lists, buttons and small print within a tenth at 768 and 390, and at 1440 within 1.25 (six 1 px rules a card list, unscaled on the canvas, the repertoire's reading).
- **The head** is the gallery's rule: two lines at the middle word (`ceil(n / 2)`, the space kept before the `<br>`), Anton 123.84 / 77 / 50, lh .98, -0.005em, `s.activeFg`. The frame's two `<p>`s are also a measure's break (the left column hugs `Night's set`), but only at that exact width, so the forced break is the robust one. **The head's siblings are the left column and the tab list, no empty box**: the tabs stand at the head box's foot (`flex-end`) at the right edge at 1440 and 768, under the heading on a 24 gap at 390. The eyebrow `— PRICING` is `eyebrow` (JP-203, 2026-12-01), in a fixed 31.75 seat, so emptying it moves nothing; cap 45. An emptied or whitespace-only heading draws no `<h2>` and the tabs keep their seat.
- **The tabs** (draw only while `s.tierChips.length > 1`; **the sample deck rests on `Solo`, lit**, JP-209, 2026-12-01: `tiersSeed` returns the all-Solo list `TIERS_BACKLINE`, so the lit tab hides nothing, `vm.tierRest`, and an artist's own list rests with no tab lit, JP-089's rule): 44-tall outlined pills on a 6 gap, Anton 16, padding 22, the lit one `#1E1E1E` (`s.text1`) with sand type; a second press clears it (`pressChip(i, active)`). Widths 76.6 / 72.6 / 78.6 are the frame's.
- **The cards**: `min-height: 540` at every width (what fixes the narrow frames: 540 x 3 + 28 x 2 = 1676; 1116 = 540 + 36 + 540), the 1440 frame being its natural 582.219 (28 + 18.875 + 20 + 109.75 + 20 + 50.594 + 20 + a 221 list + 20 + 46 + 28). **The list is `flex: 1`** closed by its own foot rule, so a four-row card stands the five-row one's 221 and, at 768 / 390, takes what 540 leaves (228.891 / 265.016; 254.188 on the spanning card); a package with no features keeps the rule alone. Padding 28 / `24 21` / `20 16`; the deck is three columns on a 16 gap at 1440, two on a 16 / 36 gap at 768 **with the odd last card spanning both** (the frame's third card), one on a 28 gap at 390.
- **The fills are by the package's place in the stored list (`t.n % 3`)**, not by state: orange `#F85E34` (`O[1].activeBg`) with ink `#020202`, maroon `#760000` (`O[3].bg`) with sand `#EEE3D1` (rows `HL_MEDIA_LIT` `#f4f4f4`), teal `#3B758B` (`O[6].bg`) with sand. A filter that hides one card leaves the others their fills (walked: Band shows maroon and teal). **The frame draws no Featured mark on the middle card**, so none is drawn and `Featured` is read by nothing here.
- **A card**: the name Anton 18 (lh 1.05, .02em) beside `s.tierUnit` Anton 14 at .75 (non-shrinking and `nowrap`, so a long name wraps before the unit does); the price one run in the display face at 112 / 69 / 45 (lh .98, -0.005em; `t.lead` / `t.amount` / `t.tail` spans of one size, the numeral `nowrap`, a digit-less price 0.6x and wrapping anywhere); the blurb Fraunces Headliner 300 at 22 / 22 / 20 (lh 1.15, -0.015em); rows 44 tall (a 1 px rule, 11 padding, an Inter Tight 16 feature at lh 21 and an Anton 14 `01..` numeral flush right; a long feature wraps and the row grows); the Book button `HeadlinerPill` with `bg` / `ink` overridden per seat (black on orange with sand type, orange on maroon with `#020202`, sand on teal with `#1E1E1E`), pinned after a 20 gap. **`HeadlinerPill` gained optional `bg` and `ink` props** (defaults the orange it always was; the header, the menu and the media's Soundcloud button read it unchanged).
- **Seeds**: the frame's head (`PRICING_HEADING_HEADLINER`, `Pick your night's set`, where the shared seed is the Retro / Lime sentence) and button (`PRICING_ROW_CTA_PAPERBACK`, `Book this set`, now read by Headliner too) are seeded per template at layout 1, in `sectionVm` and `fieldSeed` alike; the unit is the frame's `/ event` (`priceUnitSeed`, JP-212) and the small print the frame's, without the Oxford comma (`DEFS_HEADLINER`). `tiersSeed` returns `TIERS_BACKLINE` (every package tagged `Solo`; the tabs are Solo / Trio / Band and the cards the seeded three).
- **Empty list** draws an orange "No packages yet." bar; an emptied `sub` drops the small print.
- **Caps** (`limits.mjs pricing --themes=7 --designs=0`, then `--check` and `--seeds`: 0 failing, 0 seeds over): `heading` **24** (42 / 36 / 24), `tiers.name` **31** (40 / 31 / 32; 32 until JP-212's `/ event` took a character beside the name), `price` **6** (6 / 10 / 16), `price.num` **6** (held at the 1440 box, under Pop's 7), `tags` count **3** (the seed's floor: the probe reads 13 / 7 / 1, a long prose chip wrapping the row, and the row is the union of every package's), `feats` item **40** (51 / 40 / 41) with count 15, `unit` **16** (16 / 50 / 50), `rowCta` **39** (50 / 40 / 39), `sub` 67 (the shared `'*'` row), `tags` item and `blurb` the shared rows (26 and 160). Layouts 2-4 are Grunge's rows, written out.
- **Ledgers**: none written. `inline-probe --theme Headliner --layout 1 --cat pricing --width 1440,768 --check` passes with 30 slots hit and the 6 derived `tiers[].tags` slots ledgered off by the shared `*.*.` row; `photo-probe` has no slot to hit (the layout-1 pricing reads no photograph).

## Backline · layout 1 (the ninth template; plans/backline/layout-1.md, section 7, 2026-11-25)

`BacklinePricing` (`EncoreSection.jsx`; 1:6322 · 1:18100 · 1:19431) is a block of its own, dispatched in `Pricing()` after the seam, ahead of
Headliner's line. It is handed `g = { shown, active, pressChip }`, so the chip filter, `tierBookTo` and the `s.live` gate are the shared
seam's. The stage pattern: `BACKLINE_PRICING`, an `inline-size` container, the frame's px in `cqw` at all three widths. Rendered heights:
1135.3 / 1595 / 2196.4 against 1135.38 / 1595 / 2196.50.

- **The band** is Scheme 1's paper (the pricing has no `SCHEMES_OF.Backline` row) with paper grain, under a **moss torn head** (the map's
  ground) drawn 1 above the band. It takes `ground="moss"`: the moss fibres are nearly as pale as the paper they lie over (about 230
  against the body's 151; every fringe is the frames' own fibre colour at .82 over the band below, `backlineArt.jsx`). The narrow widths draw the 1440 contour cropped from the left.
- **The section eyebrow** `06 ┈┈ PRICING` (JP-196, 2026-11-30, reopening call 1 A; `notes/templates.md`, *Backline*, *The section eyebrows*): field `eyebrow` (`in: { Backline: [0] }`), seeded *Pricing*, uncased, `#6F630A`. Its number is 13 at 1440 and 768 and **12 at 390**, as the frames have it. It stands in the 30.94 over the head, a minimum no wider than the head's measure, so it never reaches the tabs and emptied moves nothing. **Cap 34** (390 binds).
- **The head** is TT2020 at 77.76 / 48 / 38 on an `8.205em` measure, which reproduces all three masters' breaks, with the **last two
  words olive** (the media's rule: three or more words). It is fitted by `vm.titleWordEms` (`ttEms`). The seed is the frame's, with its
  full stop (`PRICING_HEADING_BACKLINE`, in `sectionVm` and `fieldSeed`).
- **The tabs** are 44-tall 1 px ink boxes (padding 19.75, overlapping by 1.5), at the head's foot-right at 1440 and 768 and under the head
  at 390. **At rest Solo is lit, as the frame lights it, while every package carries it** (JP-186, above; until 2026-11-27 none was, JP-089). A lit one is ink with cream type. **The list wraps, and where it
  cannot stand beside the head it drops under it whole.** The first build was one `nowrap` line like the frame's: with six tags it squeezed
  the head to 13 px (36 lines) at 768 and clipped tabs off the 390 page, and even the three occasions other templates seed gave the 768
  head a fourth line. Every box is pulled 1.5 up and left inside a 1.5 pad, so wrapped rows share a hairline as neighbours do. Walked at three
  widths with 2, 3, 6 and 9 tags up to the cap: every tab inside the page and clickable, the head three lines.
- **The cards**: three columns at 1440, two at 768 with an odd last card spanning both, one at 390, on a 24 gap. A card is **560 tall as a
  minimum** at every width, with four **14 px bites** (`blNotchMask`; the other tickets use 12) and the frame's two shadows on the turned
  wrapper (`drop-shadow` 12 / 16 and 1 / 1 at .2, at every width; its third value is the SVG filter's standard deviation, checked on a
  blank page: `drop-shadow(0 12px 16px)` and the filter at `stdDeviation` 16 read the same alpha at seven points under a box, and 32px does
  not).
- **The ground, turn and tape go by the package's place in the whole stored list (`t.n % 3`)**, so a filter moves nothing: dark olive
  (`BL_PRICE_DARK` `#38391C`, sampled; the nearest seat, Scheme 2's tag 3, is `#363719`) turned -1.2, mustard (`O[4].bg`) +0.8, moss
  (`O[3].bg`) -0.6. **The tape is on the middle seat.** It follows the seat, not the Featured tick: layout 1 reads no tick (JP-048).
- **Grain**: mustard and moss take the kit's own `GRAIN_OPACITY`, the dark card .29. **Compare crops, not the sd.** Raising the opacities
  until the sd matched the frame's 4.6 drew separate dark speckles the frame does not have, because the kit's tile is spottier than the
  frame's fine mottle.
- **The top row** (JP-185, call 1 A reopened, 2026-11-28): `ADMIT ONE · <NAME>` and, flush right at .7 opacity, `NO. 001`, in the label face at 12, capitals by CSS. Two fields, `admitLabel` (`Admit one`) and `noLabel` (`No.`)
  (`TICKET_BACKLINE`, `vm.admit`, read at this layout alone, uncased). The number is `vm.tiers[].no`: **the package's place in the whole list** (blank rows dropped), from `001`, so a filter renumbers nothing. **Each word is a
  span of its own**; the ` · ` and the number are markup. So the canvas opens each where it is printed with no `INLINE_LINES` row (the plan asked for one, but `{cell}` reads a row's own cells, and the ticket words are the
  section's), and a package name stays an exact-text node. Emptied: with no ticket words the name stands alone; with no number label the number goes too (the media's side label's rule); the row keeps its 14 with all three empty.
  The row wraps, the name's side flexing and the number's held to 45 %.
- **Inside**, under it: the price as one run in TT2020 at 96 / 60 / 38 (lead, numeral and tail; a price with no digit sets at
  .6), the blurb, and the features each led by a **drawn cross** (11 px, the text at 19; TT2020 has none) between dashed rules. The list takes the card's spare
  height and closes with its own rule. The foot holds the Book pill (166 × 46; `Book this set`, Paperback's and Headliner's seed; the
  button's ground is cream on the dark card and ink on the others), the frame's 1.3 px centre dot and the 90 × 30 barcode
  (`BacklinePriceBars`, 23 bars; ornament).
- **The price unit is not drawn at layout 1.** No master prints one, and its only seat is the ticket number's. `FIELDS.pricing.unit` gained
  `in: { Backline: [1, 2, 3], '*': [0, 1, 2, 3] }`; layouts 2-4, the placeholders, still print it.
- **The seeded small print is the frame's** (JP-192, 2026-11-27): `Prices may vary by date, location and length of set.`, no serial comma, through `defSeed('pricingSub', …)` at Backline's layout 1 alone (Headliner's layout 1 takes the same words since JP-212, `DEFS_HEADLINER`). The head, the button and (since JP-186) the tags are Backline's own too.
- **The small print** is `sub`, with the frame's `* ` in an `aria-hidden` span of its own, so the slot's node prints exactly the field. It
  drops with the field.
- **The top row's caps** (JP-185, 2026-11-28): `tiers.name` **25**, down from 43, since it now follows the ticket words and shares the line with the number (39 / 25 / 25 on one line beside the seeds). `admitLabel` reads 19 and `noLabel`
  15 beside the seeds; they are held to **14** and **8**, so that all three at their caps stay on two lines (wide letters take three; nothing overlaps).
- **Caps** (`limits.mjs pricing --themes=8 --designs=0 --upright`; `--check` 0 failing, `--seeds` 0 over): `heading` 45, `tiers.name` 25 (above),
  `price` 7 (`num` 7), `feats` 34, `rowCta` 40, `sub` 81, three tags a package (`count` needed a Backline row, or `'*'`'s 4 wins over the
  Pop fallback). The blurb (160) and the feature count (15) hold. Layouts 2-4 are Pop's numbers.
- **Data**: `reach.mjs 8` over pricing (the scratch copy, `ONLY=pricing`, 2,160 renders) held `rowCta` (layouts 1, 3, 4) and moved no
  pricing row; it has no `unit`, `heading` or `sub` probe. `INLINE_OFF` gains nothing (the generic `tiers[].tags` row covers the six tag
  slots). There is no photo slot.
- **Proofs** (layout 1, `--width 1440,768`): `inline-probe --cat pricing --check` PASS (29 slots hit, 0 WRONG / NOT-RESTORED / MISSING /
  UNREACHED, 0 dead click); `focus-probe --cat pricing --prime --check` PASS (35 controls, 0 failing); a live walk at all three widths (a
  tab filters and a second press resets, each card keeps its ground and turn, the pills link to `#form`; the canvas has no link and
  ignores a press; one tag draws no tabs; an empty list says `No packages yet.`; prose and over-long values clamp or wrap with no sideways
  scroll).

## Midcentury · layout 1 (the tenth template; plans/midcentury/layout-1.md, section 7, 2026-12-14)

Frames `208:36282` · `208:40167` · `208:42282` (1116.6 / 2112.5 / 2203 tall). An **own tree**, `MidcenturyPricing` (`EncoreSection.jsx`, before `Pricing`), dispatched in `Pricing()`'s `if (s.limeTree)` **after the seam**, ahead of Backline's, handed `g = { shown, active, pressChip }`: the filter, `tierBookTo` and the `s.live` gate are the shared seam's, only the picture is Midcentury's. The bio's stage: `MIDCENTURY_PRICING` per width (the frame's px verbatim, `u()` in cqw of the root, which is the `inline-size` stage, `content-box`, padded by `s.surplus`), `vm.pad` `0px` and `vm.titleWordEms` (`spartanEms`, the repertoire's line) both extended to `pricing` in `EncoreBuilder.jsx`. `WRAP_LONG` on the root. **A cream band** (Scheme 2, the wrapper's ground), 96 / 77 / 58 top and bottom, 48.96 / 26.112 / 24 a side, head, grid and small print on a 40 gap.

- **The head**: the rust `■ Pricing` eyebrow (`eyebrow`, `EYEBROWS.Midcentury.pricing`, the map's 15 seat that holds when emptied) over the heading (the shared `heading`, whose seed is already the frame's sentence), League Spartan Bold 72 / 48 / 38, lh .88, upper-cased, navy, **in the frame's column** (683.125 / 447.016, the whole width at 390), so the seed breaks where the masters do (`CHOOSE THE SET / THAT'S RIGHT FOR / YOUR NIGHT`, three lines at every width); fitted to its widest word (`min(size, measure / ems)`). An emptied heading draws no `<h2>`.
- **The tabs** (the packages' tags, `vm.tierChips`, drawn while there are two or more): Space Mono 15, 46 tall, padding 22, a **2 px navy box (px, not cqw), each pulled 2 up and left** inside a 2 pad, so neighbours and wrapped rows share one rule (the frame's `Tab:margin`, `left: -2`); the lit one navy with white type (`scheme/5/text2`), the rest transparent with navy. They stand at the head's foot right at 1440 and 768 and under it, left, at 390 (24 below). **They are the artist's words, so the row wraps**: the head row is `flex-wrap` and `space-between`, so a row too wide to stand beside the heading drops under it whole and starts at the left (390's arrangement), and a row wider than the page wraps inside itself. **The sample deck rests on `Solo`, lit** (`tiersSeed` → `TIERS_BACKLINE`, every package tagged Solo; `vm.tierRest`, JP-209's rule, so an artist's own list rests with none lit); a second press clears it (`pressChip(i, active)`).
- **The tabs take the keyboard while live** (user call, 2026-12-14, the repertoire's recipe): `pressable` (a named `role=button` with a tab stop, Enter and Space, `aria-pressed`), in a `role=group` *Package filter*, ringed 2 px navy (`.hv-focus` on `--hvRing`, offset 3; the outline paints over the overlapping neighbour). On the canvas they are a picture: no role, no tab stop.
- **The grid**: one hairlined grid (a 1 px gap and border in the line colour, cream cells), **three columns at 1440 and one at 768 and 390** (the narrow masters stack the cards; 768's span both of its two columns). **The hairlines follow each master**: `MC_HAIR` `#D9C4A8` at 1440, clay `#DDA28C` (`s.onScheme[4].bg`) at 768 and 390, in the cards' lists as in the grid. **A row the packages do not fill closes with cream cells** (a fourth package, or a filter leaving one or two at 1440), or the line colour would show as a block.
- **A card's head** is coloured **by the package's place in the whole stored list (`t.n % 3`)**, so a filter recolours nothing: navy with white type and a **clay circle**, rust with white and a **cream half disc** (the top half of its 92 box), clay with `#15263A` (`s.onScheme[4].tx`) and a **navy triangle** (`McCircle`, `McDome`, `McTriangle`, the frames' svgs). The head is at least 219.6 / 219.8 / 219.3 (24 / 24 / 23.6 padding): a row of the name (Space Mono 16, lh 1.25, in the room the 92 shape leaves, on a 16 gap) and the shape, then **the price pinned to the head's foot** (`margin-top: auto`), League Spartan Bold 76 / 48 / 38, lh .85, upper-cased, one run (`t.lead` / `t.amount` / `t.tail` spans of one size, the numeral `nowrap`, a digit-less price 0.6x and wrapping anywhere). A long name wraps beside the shape (about 19 letters a line at 390), and two or three lines stay inside its 92.
- **A card's body** (cream, padding 24, gap 18): the blurb Space Mono 15 at lh 1.5, navy, **followed in the same line by the unit** (`s.tierUnit`, seeded `/ event`, `PRICE_UNIT_MIDCENTURY`) at .7, the blurb and the unit **sibling spans with the space as markup**, so each prints exactly its field; the features on hairlines, **41 a row with its 1 px rule** (the rule is px, so the foot pad gives it back: `calc(10 frame px - 1px)`), the text at 20, **an 8 px square at 17** (navy, rust, navy by seat); **the filled `Book this set →`** (`rowCta`, `PRICING_ROW_CTA_PAPERBACK`, now read by Midcentury too) in the seat's mark colour with white type and arrow, hugging its label, pinned to the card's foot. **`MidcenturyPill` gained `bg` / `fg`**: `bg` fills it, its outline in the fill's colour, `fg` its type and arrow; the header's, the media's and the bio's outlines are unchanged. At 1440 the cards stand one row high and the list is the flex remainder, so the three buttons meet (the frame's 205 minimum on the four-row card).
- **The small print**: `sub` (`DEFS_MIDCENTURY.pricingSub`, the frame's sentence without the Oxford comma), Space Mono Italic 14, lh 1.25, navy; dropped when emptied. **Empty list** draws a cream "No packages yet." cell.
- **Read back** (the preview, seeded): **1116.44 / 2110.53 / 2200.84** against 1116.6 / 2112.5 / 2203. The narrow masters come from an HTML import that rounded text boxes to whole pixels (a 41 price slot for 0.85 × 48 = 40.8, a 23 blurb for 22.5), so each narrow card reads 0.7 under its master; the tabs' x at 768 is 497.17 (frame 497.12), the 1440 cards 445.7 × 601.5 on the 1180 canvas (frame 446.0 × 602), the buttons 184.4 × 48 (about 184 at 1440; 183.5 narrow).
- **Caps** (`limits.mjs pricing --themes=9 --designs=0`; the name with `--extra-lines=tiers.name`, two lines in the shape's height; `--check` with it, 0 failing; `--seeds` 0 over): `eyebrow` **36** (75 / 48 / 36), `heading` **42** (45 / 44 / 42, the seed's own; a 43rd letter takes a fourth line at 390), `tiers.name` **33** (60 / 114 / 33; two lines on the probe's samples, three with long words at 390, still inside the shape's 92), `price` **9** (9 / 26 / 15), `price.num` **6** (measured 9 / 24 / 13, held at the 6 it read before, Headliner's, so a price typed at layouts 2-4 is not one the deck then cuts), `tags` count **3** (the seed's floor: the probe reads 13 / 6 / 1, the row being the union of every package's, and it wraps by design), `tags` item 26 and `blurb` 160 (the shared rows), `feats` item **31** (43 / 74 / 31) with count 15, `unit` **33** (45 / 76 / 33), `rowCta` **25** (37 / 68 / 25), `sub` **82** (164 / 87 / 82). Layouts 2-4 of every touched spec are what `specAt` read before, written out (Headliner's `heading`, `name`, `price`, `unit` and `rowCta`; `'*'`'s `tags` count, `feats` and `sub`). **Re-checked beside their neighbours** (section 6's lesson): three 26-letter tabs beside a 42-letter heading drop under it whole at 1440 and wrap at 768 and 390, a 32-letter name beside the shape (three lines at 390) and a 10-letter price (`£12,000 to`) in the same head: no overflow at any width. **No `IDENTITY_CHARS.pricing` row**: layout 1 prints none of the header's keys (`who.*` unseen).
- **Ledgers**: none written.

## Paperback · layout 2 (plans/paperback/layout-2.md, section 7, 2026-12-15)

Frames `208:64122` · `208:8896` · `208:12863` (803 / 860 / 898 tall). An **own tree**, `PaperbackPricing2` (`EncoreSection.jsx`, after `PaperbackPricing`), dispatched in `Pricing()`'s `if (s.v1)` right after `sel` and `t`, ahead of Lime's block, handed `g = { chip, setChip }`: the seam's `pressed` state, `tierBookTo` and the `s.live` gate stay the shared seam's, and only the picture is Paperback's. Stage pattern: `PAPER2_PRICING` (the frame's px at all three widths), `u(v)` in cqw, `pricing` in `PAPER2_STAGES` (`vm.pad = '0px <surplus>'`).

- **The band**: Scheme 3's indigo `#3B308F` under the white wedge (`vm.seamAbove`, `PaperbackWedge … deep="right"`, the gallery's white), the lighter indigo disc (`blobIndigo` `#4A3FA3` at 70 %) in a bleed layer at the bottom right, and a yellow sparkle at 1440 alone.
- **The head**: a pink sparkle and the script `eyebrow` (`pricing`, Caveat, cream, turned −2°), the white `heading` (`Personalised plans & pricing`, `PRICING2_PAPERBACK`, in `sectionVm` **and** `fieldSeed`; fitted by `titleWordEms` × 1.13, the layout-2 rule), the `quote` in Bricolage, the stars line (five drawn stars, then `reviews · rating` in Figtree Bold), the highlights and the plan picker.
- **The opening plan** (section call 7, the user's): at Paperback's layout 2 the sample packages are `TIERS2_PAPERBACK` (`tiersSeed(themeName, 1)`): the Wedding Set is the frame's (`£1,200`, its blurb, four features, a length) and ticked Featured. **The card opens on the first Featured package, else the first** (`tierShownOf`, `vm.tierShown`), on the canvas and live alike; a pressed pill overrides it live. `pageTiers(sections, themeName)` reads the pricing section's own design's seed, so the calendar's package step lists the same `£1,200` (its callers pass the theme's name).
- **The plan picker** (call 7): one pill a package, under the highlights, drawn while there are two or more. Idle outlined white (an inset keyline), the shown package filled white with a 3 / 3 pink drop. Live: `role=button`, Enter and Space, `aria-pressed`, `aria-label` *Show <name>*, the `.hv-focus` ring in white (`--hvRing`). On the canvas, a picture. A pill names its package (`nowrap`, ellipsised at the column's width), so six long names wrap into rows.
- **Highlights** (`perks`, call 7): a comma list read at Paperback's layout 2 alone, seeded `Per event, Custom brief`, at most 3, coloured by place (cyan with a turning arrow, yellow with a bolt, repeating), the same for every package, not drawn when emptied. The frame renders `⚡︎` as a pale emoji-like bolt; the drawn bolt is ink, the text's colour.
- **The card**: turned 1.5° (Figma's −1.5), white, an ink keyline (inset shadow, never a border) and an 8 / 8 pink drop (`paperOffset`). Top row: the trophy (layout 1's doodle, on every package) and the **`length` column** (`tiers[].length`, call 7: a new repeater column, seeded on the Wedding Set alone, not drawn when empty; `TiersField` shows its box only where `tierCols(themeName, design)` names it, Paperback's layout 2). Then the name, the blurb, the price (layout 1's display run: lead, amount, tail; a price with no digit sets 0.6× and wraps), the unit at .8, a rule, the features (at most 8, cyan discs with an ink keyline and a drawn tick; the column keeps the frame's height, so a short list leaves room above the pill), and the pink `cta` pill (`Enquire about this set`, `PaperbackArrow2`, to `tierBookTo`).
- **The seal** (call 7): `MOST BOOKED` on the Featured package alone, layout 1's badge at .75, its ring the existing `badgeRing` (read at layout 2 too now), at all three widths. At 1440 it stands inside the card, and `room` (82) keeps the name, blurb and price off it; at 768 and 390 it stands over the card's top-right corner, and `reserve` (93 / 71) keeps the head's last rows off it. Hidden while the shown package is not Featured.
- **No seat**: `images` (the reviewers' faces), `note` (the line beside the plan's pill), `featsLabel` and `sub` leave design 1 for Paperback (`in` objects with `'*'`); a package's `tags` are not drawn (`INLINE_OFF` `Paperback.1.pricing.tiers.tags`).
- **Empty list**: a white keyline card, *No packages yet.*; the head stands as seeded.
- **Read back** (the harness, seeded): 802.95 / 899.98 / 967.2 against 803 / 860 / 898; with one package (no picker) 802.95 / 860.31 / 898.23. The picker's row is the difference narrow; at 1440 the head column centres beside the card and grows into it.
- **Caps** (`limits.mjs pricing --themes=6 --designs=1 --upright`, the package columns typed into the **Featured row**, which the card shows: `rowsAt` now names `tierShownOf`'s row at Paperback's layout 2, and `seedOf` reads that row's seed; `COLS.tiers` gained `length`): `eyebrow` **43** (60 / 88 / 43), `heading` **33** (48 / 36 / 33), `reviews` **46**, `rating` **39**, `perks` **50** an item (one pill on the row at 390) and **3** (the user's; the third takes a second row at 390), `cta` **42**, `unit` **25**, `tiers.name` **26**, `tiers.price` **17** (a range in two lines: 21 / 43 with `--extra-lines=tiers.price`; one line holds 8 at 390), `price.num` 7 (unchanged), `tiers.feats` **53** an item and **8** (the frame's column at its own height), `tiers.length` **54**, `badgeRing` 29 (the ring's arc, as at layout 1). `quote` (260) and `blurb` (160) read open and keep the shared numbers. `--check` with `--extra-lines=tiers.price,perks#`: 0 failing (a plain `--check` fails those two by design); `--seeds`: 0 over. **The price row's `rowGap` is 0.2 of the price's size**, so a unit dropped under a long price clears the numeral's text box, which overhangs its .997–1 line; at the seed the unit stands beside the price and the gap is never used.
- **Ledgers**: `INLINE_OFF` `Paperback.1.pricing.badgeRing` (the seal's svg textPath) and `Paperback.1.pricing.tiers.tags` (not drawn), `*.*.pricing.tiers.length` (only this design prints it) with `Paperback.1.pricing.tiers.length: null`; `INLINE_HEAD` `Paperback.1.pricing.tiers.price` / `.blurb` / `.feats` / `.length` (the packages not shown: `drawnRows` gives the shown package's stored index; the pills print every name, so `name` is not head-ledgered). No `PHOTO_OFF` / `PHOTO_HEAD` row: the layout draws no photo.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 7, 2026-12-17)

`MidcenturyPricing2` / `MC2_PRICING` (`EncoreSection.jsx`, after `PaperbackPricing2`), dispatched from the same arm as Paperback's
(`if (s.paperback || s.midcentury)`, in `Pricing`'s `s.v1` branch) with the same `g` (`chip`, `setChip`). Frames `208:23355` /
`208:3889` / `208:6878`, a navy band (`SCHEMES_OF.Midcentury[1].pricing`, Scheme 8).

- **The stage** is the root (`content-box`, padded by the surplus, `u(v)` in `cqw`; `'pricing'` in `MC2_STAGES`). **1440** is two
  equal columns 24 apart inside 96 / 49: the head, centred on the card's height, and the card (a minimum 611 tall). **768 and 390**
  stack the head over the card under the nodes' symmetric padding (67.16 / 22.68, 58 / 24) with the frames' 860 and 898 as minimum
  heights, so the picker's row takes the foot's spare room first (the seeded three-package blocks are 879 and 936).
- **The head**: `McTrio` (the arch brown here) and `eyebrow` (seeded `Pricing`, clay; not drawn when emptied, shapes and all), the
  heading (seeded `Personalised plans & pricing`, League Spartan 56 / 42 / 39, cream, fitted by `vm.titleWordEms`), `quote`, five
  drawn clay stars (`McStars`, while there is a rating) and `reviews` · `rating` in spans of their own, then `perks` as square
  chips by place: brown with white and a drawn turning arrow, clay with navy and `McBolt`, repeating. Seeds are
  `PRICING2_MIDCENTURY`'s, read by `sectionVm` (`price2`, which picks the table by template for the eyebrow, the tag, the pill and
  the chips) and `fieldSeed`.
- **The picker** (user call, 2026-12-17: Paperback's answer; no frame draws it): with two packages or more, every package's name in a
  square pill of the chips' box, the shown one rust, the others a 1 px cream outline, one line each with an ellipsis. Live it is a
  `role="group"` of `.hv-focus` spans (`pressable`: Enter and Space, `aria-pressed`, `Show <name>`); `--hvRing` is cream. On the
  canvas it is a picture.
- **The card** shows one package: the picked one, else the one ticked Featured, else the first (`vm.tierShown`; the seam's `chip`
  rests at −1 at this design). Rust, square, upright: a small brown `McArch` and `tiers[].length` (right, 85 %), the name, the blurb,
  the price as one display run with `unit` after it (a long unit or price wraps the row), a 50 % white rule **at its placeholder's
  seat** (the 768 and 390 frames draw it 2 and 5.5 px higher, an import artefact), the features behind **white** discs (user call:
  the 1440 frame's are the card's own rust, so unseen) in a block of the frame's minimum height, and `MidcenturyPill2` outlined in
  clay (`cta`, to `vm.tierBookTo`), at least the frame's width. No tags, no `featsLabel`, no `note`, no `sub`, no credit photos.
- **The tag** (`badgeRing`, seeded `Most booked`, flat Space Mono on `s.onScheme[8].box1`) stands on the top-right corner of **the
  Featured package alone** (user call); one line with an ellipsis, at most half the card, at least the frame's width. It is plain
  text, so the canvas click edits it (no `INLINE_OFF` row, unlike Paperback's ring).
- **The arch** (150, rust at 90 %) stands on the band's foot behind the copy **at 1440 alone** (user call), at the stage's x whatever
  the published surplus.
- **Seeds and columns are Paperback's, widened**: `tiersSeed`, `tierCols` and the `limits.mjs` row gate name both templates, so the
  seeded plan is `TIERS2_PAPERBACK`'s Wedding Set at £1,200, Featured. A card-2 Midcentury page's calendar and form read the same
  list through `pageTiers`.
- **Caps** (`limits.mjs pricing --themes=9 --designs=1`; `--check` needs `--extra-lines=perks#`, the third chip's second row at
  390): heading 29, eyebrow 50, name 22, price 9, feature 66 × 9, length 47, unit 52, reviews 47, rating 40, a highlight 40 (three),
  plan button 37, tag 26. `blurb`, `quote` and the price numeral keep their rows. The reviews and rating share a line that wraps when
  both are long.
- **Ledger**: `INLINE_OFF` `Midcentury.1.pricing.tiers.tags` (not drawn) and `.tiers.length: null` (drawn here); `INLINE_HEAD`
  `Midcentury.1.pricing.tiers.price` / `.blurb` / `.feats` / `.length` (the packages the card does not show).

## Headliner · layout 2 (plans/headliner/layout-2.md, section 7, 2026-12-20)

`HeadlinerPricing2` / `HL2_PRICING` (`EncoreSection.jsx`, just before `Pricing`), from the same arm of `Pricing`'s `s.v1` branch as Midcentury's and
Paperback's, with the same `g` (`chip`, `setChip`). Frames `208:11950` / `208:19331` / `208:24267`, an orange band (Scheme 5). The behaviour is
Midcentury's (above); what is Headliner's own:

- **The stage** is `vm.pad`'s (`'pricing'` in `HL2_STAGES`), so the root pads no surplus. Rules and outlines are plain px.
- **Heights.** 803 at 1440 is the content's own sum. **860 and 898 are imposed**: the content sums to 808.7 and 845.8. At 768 the spare 51 is the block
  arrow's seat under the card, so it is kept as the foot (118.46) and the name row grows the block to 901.4 (user call); one package gives 860. At 390
  there is no arrow and the name row fits the spare, so 898 holds.
- **The 1440 arrow** (150 x 105, absolute, under the copy). The head stands in a grid row between two equal spaces, the lower at least `clear` (101), so
  longer copy rises and then grows the block and never reaches the arrow (user call). It is CSS alone, no estimate of wrapped lines.
- **The picker** (user call): the highlights are already outlined round pills, so the other packages' names are the same outline and **the shown one is a
  solid black square with sand type**, the repertoire's lit chip against its outlined ones. Two packages or more. Live: a `role="group"`, Enter, Space.
- **The number** (`02`, Anton 44 / 33 / 31) is markup: the shown package's place in the list, two digits (user call). It follows a visitor's pick.
- **The card** is black, sand type, `rotate(-1deg)` (Figma's `1`: its signs are CSS's reversed). **The tag** (`badgeRing`) is inside it at
  `rotate(3deg)`, so +2 on the page; on the Featured package alone, one line, at most half the card.
- **Glyphs** are drawn: `HeadlinerGlyph` `reload`, `bolt` (flat; the frame's is the system emoji), `arrow`, `ne`; `HeadlinerStars`; `HeadlinerBlockArrow`.
- **The quote** is `s.serif` italic 300 with `opsz` pinned to the frame's size (22 / 16 / 15).
- **The focus ring** is black on the orange (`--hvRing` on the root) and sand on the card (set again on it). `HeadlinerPill2` takes `ring` for it: without
  it the pill keeps the browser's ring, as the header's and the video's do.
- **A price range's second half** follows a real space, not a margin, so it is not indented where it wraps (Paperback's and Midcentury's keep the margin).
- **Seeds**: `PRICING2_HEADLINER`, a `COPY2.pricing` row. `copy2('pricing', …)` is also the gate of `tiersSeed`, `tierCols` and the `limits.mjs` row, so a
  template joins all of them by its row. A card-2 page's calendar and form read the same £1,200 list (`pageTiers`).
- **Caps** (`limits.mjs pricing --themes=7 --designs=1 --upright`; `--check` needs `--extra-lines=heading`): heading 38 (two lines at 1440 and 390, one at
  768), eyebrow 59, name 30, price 10 (numeral 6, layout 1's), feature 62 x 8, length 59, unit 33, reviews 65, rating 58, a highlight 51 (three), plan button 47, tag 33.
- **Ledger**: `INLINE_OFF` `Headliner.1.pricing.tiers.tags` and `.tiers.length: null`; `INLINE_HEAD` `Headliner.1.pricing.tiers.price` / `.blurb` / `.feats` / `.length`.

## Backline · layout 2 (plans/backline/layout-2.md, section 7, 2026-12-22)

`BacklinePricing2` / `BL2_PRICING` (`EncoreSection.jsx`, just before `Pricing`), from the same arm of `Pricing`'s `s.v1` branch as Headliner's, Midcentury's and
Paperback's, with the same `g` (`chip`, `setChip`). Frames `208:51171` / `208:50078` / `208:58226`, khaki paper (Scheme 7) under a torn head. The behaviour is
Midcentury's (above); what is Backline's own:

- **The stage** is `vm.pad`'s (`'pricing'` in `BL2_STAGES`); the grain and the tear run to the window's edges. The dashes (2, 1) are svg strokes at a plain 1 px.
- **Heights are minimums** (user call). 803 at 1440 is the content's own sum. 860 at 768 is imposed over 810 of content, and the spare takes the row of names. 390 has no
  spare: one package gives the frame's 847, two 886, and the three seeded names, which need two rows there, **920**.
- **The picker** (user call): a row of every package's name under the highlights, in their box, from two packages up: the shown one solid ink with cream type, the others dashed. Live: a
  `role="group"`, Enter, Space. The card opens on the Featured package, else the first (`vm.tierShown`).
- **The pencil ring** (user call) stands round the heading's **last word, stop and all**, on an inline block of its own, so it follows the word onto another line and into a smaller size:
  its overhangs are in em. Olive, 4.25 at 1440; ink, 2 at 768; none at 390. The 768 frame's ring crosses the stop; ours takes it in. It is `data-underprint`. **A last word that wraps takes no ring** (`vm.titleTailEms`, the word whole, against the column; the sweep, 2026-12-23): Japanese has no spaces, so its last word is the whole heading, and Han, kana and Hangul wrap at full size there (`unbrokenRuns`, user call; at the cap 31, 3 / 2 / 4 lines).
- **`Rate card 02`**: the words are a field (`rateLabel`, `vm.rateLabel`), the number markup, the shown package's place in the list. The number goes with emptied words.
- **The stamp** (user call) is on every package: at the card's foot right at 1440 and 768, where the plan button and the features keep clear of it, and beside the price at 390, where the price row keeps
  55 px for it and a long price wraps. Its three texts are pricing's own fields (`stampLead`, `stampTail`, `stampNote`, `vm.stamp`); all three emptied, no stamp and no room kept.
- **It draws no** corner tag (`badgeRing`), reviewer photos, line beside the button, features heading or small print, so `images`, `note`, `featsLabel` and `sub` leave the panel here.
- **The blurb is one run**; the 1440 and 768 frames break it after `last`, over the price's box, an import fault.
- **The unit** is `/event`, the shared seed. A price of words alone sets at .6 and wraps.
- **The focus ring** is ink (`--hvRing`), 8.95:1 on the khaki and 14.45:1 on the card. `BacklinePill2` takes `ring` for it; without it the pill keeps the browser's ring.
- **Seeds**: `PRICING2_BACKLINE`, a `COPY2.pricing` row, which also gates `tiersSeed`, `tierCols` and the `limits.mjs` row. A card-2 page's calendar and form read the same £1,200 list.
- **Caps** (`limits.mjs pricing --themes=8 --designs=1 --upright`; `--check` needs `--extra-lines=tiers.price`): heading 31, eyebrow 60, name 24, price 14 (two lines at 390), feature 48 x 9, length 42,
  unit 45, rate label 37, reviews 58, rating 46, a highlight 42 (three), plan button 39, stamp 10 / 12 / 5. `blurb`, `quote` and the price numeral keep their rows.
- **Ledger**: `INLINE_OFF` `Backline.1.pricing.tiers.tags`, `.tiers.length: null`, `.stampLead` / `.stampTail` / `.stampNote`; `INLINE_HEAD` `Backline.1.pricing.tiers.price` / `.blurb` / `.feats` / `.length`.
  `focus-probe.mjs`'s own ledger names the three stamp fields, which share one disc, as the media's do.

## Lattice · layout 2 (plans/lattice/layout-2.md, section 7, 2026-12-24)

`LatticePricing2` / `LT2_PRICING` (`EncoreSection.jsx`, before Backline's), from the arm of `Pricing`'s `s.v1` branch the other four layout-2 trees stand on, with the same `g` (`chip`, `setChip`).
Frames `208:4839` / `208:9913` / `208:13791`, flat orange (Scheme 5). The behaviour is Headliner's (above); what is Lattice's own:

- **The stage** is `vm.pad`'s (`'pricing'` in `LT2_STAGES`). Hairlines are a plain 1 px.
- **Heights are minimums** (user call). 803 at 1440 is the content's own sum. 860 at 768 is imposed, and its spare 54 takes the names' row. At 390 the spare is 56: 898 with one package, **916** with the
  three seeded names, which need two rows there.
- **The picker** (user call): a row of every package's name under the highlights, from two packages up. The shown one is a **solid near-black box**, square-cornered, pale type (16.9:1); the others are outlined, **without the
  highlights' small square**, so a pick changes no box's width. Live: a `role="group"`, Enter, Space. The card opens on the Featured package, else the first (`vm.tierShown`).
- **The card** is `rotate(-1deg)`, `s.onScheme[3].box3` (`#161616`) with pale type (`s.onScheme[2].bg`); its 1 px edge `#3D3D3D` is a named literal (`LT2_CARD_EDGE`), since no scheme holds it.
- **The tag** (`badgeRing`, `vm.priceRing`) stands on the Featured package alone (user call), inside the card at `rotate(3deg)`, in the ground's own orange, so it reads as a notch in the corner. One line, at most half the card.
- **`02`** is markup, the shown package's place in the list.
- **The label is numbered** (`vm.secEyebrow`): `[ 002 ] —— Pricing` on a seeded card-2 page, the page's count. The `COPY2.pricing` row is what wakes `EYEBROW2_NO`'s number, and it moves the later sections' numbers on.
- **The 1440 crosshair** stands under the copy. The head is centred between two spaces, the lower never under 76 px (`clear`), so copy grows the section before it reaches the lines.
- **Drawn signs** (`latticeArt.jsx`): `reload`, `bolt`, `long` (the features' thin arrow) and `LatticeStars`. The frames' bolt falls to the emoji font, so ours is flat, in the run's ink. The button is `LatticeBracket2`.
- **The highlights' boxes are padded evenly.** The first one's words run into its right padding in the frame at 1440, an import fault, so ours is about 8 px wider.
- **It draws no** reviewer photos, line beside the button, features heading or small print, so `images`, `note`, `featsLabel` and `sub` leave the panel here.
- **The focus ring** (`--hvRing`) is near-black on the orange (6.2:1) and pale on the card.
- **Seeds**: `PRICING2_LATTICE`, a `COPY2.pricing` row, which also gates `tiersSeed`, `tierCols` and the `limits.mjs` row. The page's one other reader of the list is the calendar's layout 4 (`pageTiers`), which offers these packages if put on a card-2 page; the layout-2 calendar and form print prices of their own.
- **Caps** (`limits.mjs pricing --themes=5 --designs=1 --upright`; `--check` needs `--extra-lines=perks#`, the third highlight's second row at 390, a user call since Paperback): heading 31, eyebrow 36, tag 19, name 22, price 15, feature 57 x 11, length 38, unit 43, reviews 44, rating 31, a highlight 31 (three), plan button 33. `blurb`, `quote` and the
  price numeral keep their rows.
- **Ledger**: `INLINE_OFF` `Lattice.1.pricing.tiers.tags`, `.tiers.length: null`; `INLINE_HEAD` `Lattice.1.pricing.tiers.price` / `.blurb` / `.feats` / `.length`.

## Paperback · layout 3 (plans/paperback/layout-3.md, section 7, 2026-12-29)

`PaperbackPricing3` (`EncoreSection.jsx`, after `PaperbackPricing2`) is an own-tree block, dispatched in `Pricing` just ahead of the shared `if (s.v2)`, handed `{ chip, pressChip }`; its numbers are `PAPER3_PRICING`. Frames `208:19999` · `208:5965` · `208:7557` (1126 / 860 / 1348 tall). The theme's yellow, no slant, one turned row a package.

- **The switch is layout 1's filter** (user call), a button per tag when live. `vm.tierRest` lights the first tab at rest only while every package carries its tag, which `TIERS3_PAPERBACK` makes true with Duo. This is the one layout 3 that rests lit.
- **The lit row is `t.featured`** (user call), not the shared layout 3's moving seat: nothing ticked, nothing yellow. Do not read `vm.tierShown` here, since it falls back to the first package. The other looks (`LOOKS`) go by place among the unticked packages of the **whole** list, and the turn by `t.n`, so a filter changes neither.
- **`length`** prints under the name. `tierCols` names layouts 2 and 3 for Paperback; `Paperback.2.pricing.tiers.length: null` lifts the ledger's `*.*` row.
- **`unit`** is seeded `from` and drawn beside a price with a digit in it alone.
- **The seal** (`ringText`, `badgeMode`) stands at 768 and 390 alone. `badgeRing` is layouts 1 and 2's star badge, another field.
- **No seat** for `featsLabel`, `badgeLabel` or `sub`.
- **Caps are measured with the value in all four rows** (`rowsAt` in `limits.mjs`): the text columns get what the row's price leaves, so the £2,200 row is the narrowest. A price holds 17, a five-figure range; its lead and numeral are plain inline spans, since an `inline-block` lets `From £500` break after its £.
