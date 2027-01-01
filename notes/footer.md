# The footer — working notes

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **The footer is the artist's sitemap, and the published one navigates.** It was the last
  §10.2 section that was a picture on *both* sides, and the only one whose links were dead by
  the **header's own rule**: `linkCol` drew `<a href="#">`, which the published tab's delegated
  listener swallows (`href.length > 1` is false) and which on the canvas jumps the *builder* to
  its own top — exactly what `navHref()` was written to remove everywhere else. The Book pill
  beside them was passed neither `to` nor `ext`, so it was a `<span>` on both surfaces, and its
  label read `s.cta1`, a key no footer field named. `FOOTER_LINKS` was two hardcoded columns of
  four strings; `c.links` is now a `LinksField` repeater of `{ label, to, url }`, the **eighth
  structured editor and the seventh repeater**, and the first whose row carries two *kinds* of
  target — `to` is a section id resolved against the page, or `link`, which takes the row's own
  address through `extUrl()`. That is `BookPill`'s own `ext ? … : to` seam moved down to a row.
  `FOOTER_TARGETS` lists **every category the page can carry, not the ones it does**: a Radix
  `Select` whose value names no item blanks its trigger, so a link to a section since deleted
  must still read as what it points at, and one can be aimed at a section not added yet.
  Resolving it against the page is `sectionVm`'s job. When a section target fails (§4.3a, F25),
  the **canvas keeps the row** and `LinksField` prints "Section not on the page" under its
  select, but the **published footer drops it** — the gallery's hide-the-empty-row rule, since a
  visitor gains nothing from a dead word. Only a missing section is dropped: a `none` row is a
  label the artist chose, and a `link` row whose address `extUrl()` refuses stays a picture (the
  Soundcloud rule, with `UrlInput` saying why). `BLANK_PAGE`'s published footer is therefore the
  Book pill alone, a span with nothing to book at, where its canvas still draws all eight labels.
  The header's **Minimal** nav follows the same rule: a Music / Gigs / About label with no
  candidate on the page is kept on the canvas, named in a hint above the Navigation links
  select, and left out of the published nav (`vm.navLinks`, filtered before `navEms` measures
  it). The two columns are **derived**, not stored, and derived from the **rendered** list, after
  that drop, or the published columns would go lopsided. The frames draw four and four, so the list is halved with the remainder in **column one** — the pricing
  deck's odd-count rule, and column one is the one the pill stands in, so it is the one that
  should run long — and an empty second column is dropped rather than rendered as a `nav` with
  no children, because `links` is a flex row and an empty child still spends its gap. The pill
  takes `vm.bookTo` with **no self-exclusion filter**, unlike the tier pills' and the
  calendar's: `footer` is not in `CTA_TARGETS.book`, so it can never point at the section it
  stands in. An emptied `cta` **drops** it, which the calendar's foot pill does not do — there
  the pill sits at the end of a row of type, here it is the block the column is built round,
  and a wordless block is not one of the section's states. `showBadge` is the header's own key,
  and `vm.showBadge` already read this section's content: the seal was hidable by nothing only
  because no field here named it. `FOOTER_CREDIT` stays a constant on purpose — it is the
  platform's byline, not the artist's. `vm.footerCta` is **uncased** where `vm.footerStatement`
  and the labels are cased, because the pill has always drawn the uncased `cta1` and casing it
  would recase the artist's own words on the templates that case (Grunge and Pop case `'title'`
  since their session 0s; a template's pill that wants capitals takes `textTransform`, as
  `BookPill`'s branch does). The footer keeps **no local state**:
  every link is an `<a>` whose href is `navHref()` or `extLink()`, so nothing here needs the
  `useState` the eight sections above it take.
- **The rule beside the name yields, and the name wraps past its floor** (JP-092, 2026-10-05,
  `plans/editorial/retest-qa-fixes.md`). Both trees draw the wordmark row as
  `[mark + name]`, a 20 gap, then the frames' 150 × 2 rule. The rule was `flex: 'none'` beside a
  `nowrap` name, so a long name (*Maximilian Featherstonehaugh*) pushed it past a 390 page and
  the page scrolled sideways (Retro, Lime, Editorial; Pop's root clips, so there the rule was cut
  at the page's edge instead; Grunge's narrower label fits). It is now NavBar's §10.2 rule
  (`flex: 0 1 …`, a 30 floor at narrow widths), with one change: its basis is **0**, grown to a
  `maxWidth` of 150, not shrunk from a 150 basis. Flex shares a deficit by basis, so a 150 basis
  beside a wrapping name would wrap the name while the rule still had room to give; at basis 0
  the rule stands at its floor before the name gives a pixel. Past the floor the name wraps
  between words, never inside one (CLAUDE.md JP-062's rule for a display name), so Retro's row
  is a `minHeight` of 31, not a `height`. The seeded name never fills the row, so the rule keeps
  its 150 (123 on the desktop canvas) everywhere.
- **At 390 the name's measure stops short of the seal, and Pop's small print keeps the sun's
  corner** (JP-122, user call, 2026-10-09, `plans/pop/layout-2-qa-fixes.md`). Every 390 frame
  stands its seal absolute over the wordmark row's right end, with the disc's equator level with
  the name. So with JP-092's measure alone, a long name ran under the disc: Pop's, Editorial's
  and Retro's *Featherstonehaugh*, and Retro's *Florence*.
  - **The seal.** In both trees the mark-and-name group is capped at the row less the disc's left
    edge and the row's own 20. That edge is `inX` plus the radius in from the column's right in
    Lime's tree, and `sealPos.right` plus `sealSize` in Retro's. The rule still runs on under the
    seal, as the frames draw it, and still yields first; then the name wraps between words.
  - **The group keeps its `min-content`**, so a single word wider than the room pushes the rule
    as before rather than running over it. It still reaches the seal: JP-113's named one-word
    footer item.
  - **The cap's reach.** A hidden seal frees the room. 768 and 1440 are uncapped: no disc reaches
    its row there.
  - **Pop's small print.** Pop's 390 row packed both strings right, so a long copyright wrapped
    from the column's edge, under the corner sun. The row now starts the row's own 10 past the
    sun's ink at the type's height (54.25 past the column's edge, mapped row by row; the foot ray
    reaches 59). The two strings stand side by side while they fit. Past that the row wraps as a
    whole: the credit drops under the copyright, both right-aligned, and the copyright wraps
    between words. The row is a `minHeight` there, so a long typed Small print grows it rather
    than spill.
  - **The seed.** It keeps the frame's one line at 390 and 414. At 360 its credit drops, where
    the © used to sit on a ray.
- **At 390 the second link column fills the row and breaks after its slash, under Pop and
  Editorial** (Pop's frame, FILL 173, SHOWS/ over COVERAGE; Editorial's on a user call,
  2026-10-06, `plans/editorial/display-face.md` step 5). The column is `flex: 1 1 0` with
  `minWidth: 0`, the label `normal` with a `<wbr>` after each `/`, the first column hugging. In
  Gloock the Book pill (194.1) and SHOWS/COVERAGE (163) set the two columns 383 wide, so a 360
  page scrolled 23px sideways and a 390 one ran 3 into the frame's 10 inset; Noto's ended at
  337.7. So Editorial's seed breaks at 390 too, where its frame sets one line. Lime, Grunge and
  Retro keep their `nowrap` columns.
- **Character caps** (`plans/char-limits.md`, session 11, 2026-10-14; the per-width readout is
  `plans/char-limits/session-11-probe.md`). The footer has one design, so each cap is one number a
  template, and a template switch is the only move to a tighter one.
  - **The statement is a display head**, held to its frame's three lines, not a block: 36, the
    seed's own length (*Let's make\nyour night unforgettable.*), and 45 under Grunge. Two things
    under 36 are not caps. At 390 the seal's disc stands over the right end of the first line,
    which the seed's typed break keeps short; a statement typed without a break runs under the disc
    from 10–19 characters (Retro, Lime, Pop). That wants the first line to keep the disc's room,
    JP-122's `sealRoom` for the wordmark row, and is the user's call. Editorial's fitted head sets
    prose larger than the seed (whose *UNFORGETTABLE.* pulls it to 41px), so prose takes a line
    more there.
  - **A link label is read in every row at once**, since the rows are halved into two columns side
    by side and each pushes the other. Sized at 28 (Lime, Grunge); Retro 19, Editorial 20, Pop 14,
    its floor. Pop's corner sun stands under the second column's last row at 1440, clear of the
    seeded *Shows/Coverage* in row 5 but met by a last-row label of 11 characters or more.
  - **The Book pill and the labels share column 1's width**: 16, but Editorial 12 (beside labels of
    20; 16 would need labels of 14) and Pop 11, where a 12th character squeezes the seeded second
    column so *Shows/Coverage* takes three lines.
  - **The copyright** is read beside the credit, a literal: Retro 31, Lime 28, Grunge 32, Editorial
    24, Pop 35. Pop's 390 row may drop the credit under it (JP-122). `vm.copyright` is composed after
    `sectionVm`'s clamp, so it prints the name at `IDENTITY_CHARS.footer.title` (Pop 10:
    `© 2026 Kestrel…`), while the panel's box shows the composed seed with the full name, and its
    counter knows nothing of that clamp.
  - **The page's seat moves no text**: every text rect and ring `textPath` reads the same at
    `&page=` 0–3, so the harness's page-less render measures every page.

## Lattice — layout 1 (2026-11-20; `plans/lattice/layout-1.md`, *Settled in section 11*)

- **The block is `LatticeFooter`, standing at the head of `Footer` on `s.limeTree && s.lattice`, ahead of Lime's block.** `Footer` owns no hook (the grep over the whole function for
  `useState | useRef | useId | useEffect | useMemo | useCallback | useReducer` finds none), so, unlike every section since the bio, no early return can change a hook count; **if `Footer` ever gains a
  hook, this dispatch must move below it.** The seam is restated in the block: `extLink` / `navHref` per link row, `BracketButton` on `bookTo` (no self-exclusion filter, as the pill's note says), the pill dropped
  with its label. Frames `1:1251` · `1:9880` · `1:10850` (1440 x 480, 768 x 612.19, 390 x 586.19); desktop x 0.82 through `u`, 768 and 390 verbatim, raw sizes (40 / 32 / 26 statement, 12 / 11 mono), not the ramp.
- **The links are read ROW BY ROW, from `vm.footerLinks`, not halved from `vm.footerCols`.** The frame's DOM order is `About, Top Tracks / Media, Repertoire / Shows, Pricing / Enquiries, Reviews`, which is
  `FOOTER_LINKS`' own order, laid in a 2-column grid. The halved columns every other template draws would put *About, Top Tracks, Media, Repertoire* down the left, where the frame draws *About, Media, Shows,
  Enquiries*. An odd count leaves the last row one link (the first column long, as the notes' rule wants); an empty list drops the grid and the pill stands alone. The panel's hint says so for Lattice
  (`FIELDS.footer.links.hint` is `{ '*': …, Lattice: … }`, `EditPanel` reads the template's).
- **The 12-column grid** (89.84, gap 24) puts the left block on columns 1-7 and the links on 9-12 at 1440. 768 and 390 stack them, **36 and 28 apart**, the frames' own numbers. The left block carries a
  **1px right border at every width**: at 768 and 390 it stands at the stacked block's right edge, which looks like an import leftover and is drawn as the frame renders (a call to confirm).
- **The statement** is `Archivo Lattice` 500, line 1, +0.004em, uppercase, in a wrapper of **11em of its own size** (a container, `inline-size`): the seed's one typed break plus that measure fold the frame's three hand-broken
  lines at all three widths (UNFORGETTABLE. is 10.4em; *YOUR NIGHT UNFORGETTABLE.* 16em). The fit to the widest word (`vm.footerWordEms`, Lattice's own line in `sectionVm`, the alias's table plus 0.004em a glyph) reads that same box,
  so a long word shrinks instead of running on towards the disc. The 11em is chosen, not read (a call to confirm).
- **The disc is the header's raster** (the 400 x 400 ink box of the frame's footer is the file `LATTICE_ART.disc` was cut from: crop (74, 95), 256 x 162, ink 250 x 156), a mask inked `s.tx`, 128 x 81, **70 off the block's
  right and 10.5 off its top**, at 1440 and 768; the 390 master draws none, so the footer's `showBadge` (Show / Hide, the footer's own field) changes nothing at 390 (the bio's 390 is the same). It is no ring and does not
  spin. The wordmark group's measure stops 20 short of the disc's left edge while it is drawn (`discRoom`, JP-122's rule in the other direction): the measured name cap (39) never reaches it, but a typed one past the cap
  stored in the content would.
- **The small print** is `s.text3` (orange) mono 11 on a 1px full-ink rule inside the content insets, 20 under it; the copyright takes the room the credit leaves and wraps, the credit never does (`A JustPay Product` is `FOOTER_CREDIT`,
  a literal). An emptied copyright leaves the credit at the right.
- **Ground and glow.** Scheme 8 (`#111`, `SCHEMES_OF.Lattice` row 0; `footerBand` is undefined for Lattice, so `page === 2` reads the same ground). The glow is the root's own `radial-gradient(ellipse 60% 55% at 85% 40%, glow 14%, 0
  at 70%)`, which all three masters' `gradientTransform`s reduce to. **No dot field** (the frames draw none), so the root holds no `url()`. `vm.pad` is 96 / 80 at 1440 (x 0.82: 78.72 / 65.6) with the block's `minHeight` flooring the section at
  480 x 0.82 and centring the content in it (the frame's 96.91 / 80.9); 56 / 40 narrow, where the section is its natural height.
- **Caps** (`limits.mjs footer --themes=5`, then `--check`: 0 fail; `--seeds`: 0 over): statement **37**, link label **19**, button **36**, copyright **25**, the name (`IDENTITY_CHARS.footer.title`) **39**. The ring is not drawn,
  so `who.seal` reads *unseen* and `IDENTITY_CHARS.footer.seal` keeps Pop's number, unread.
- **The map's row seeds `Shows`**, as the frame draws it (JP-249, 2026-12-03: `FOOTER_LINKS_LATTICE` through `footerLinksSeed` and `themedNavLabel`, which Lattice's header menu reads too, on every
  Lattice layout; until then the shared `Shows/Coverage` printed). Headliner's has since JP-212. Paperback's footer seeds `Shows` (JP-228), and its header menu has since JP-230 (QA round 2, 2026-12-04). An artist's own label wins.
- **The wordmark row is shared with the header** (JP-237, 2026-12-03): `LatticeWordmark`, drawn by this footer and the
  layout-1 header bar (`notes/templates.md`, *Lattice*, *The header*). The footer's picture did not move.
- **It is design 0 of two** since 2026-12-23 (`FOOTER_DESIGNS`; `plans/lattice/layout-2.md`, call 3, user call): *Dotted disc*, this block, on `s.v0`, its glow with it.
  Design 1, *Thin circle*, is setup card 2's: `LatticeFooter2` since that plan's section 12 (2026-12-28; *Lattice · layout 2*, below).

## Paperback — layout 1 (2026-11-21; `plans/paperback/layout-1.md`, *Settled in section 11*)

- **The block is `PaperbackFooter`, standing at the head of `Footer` on `s.limeTree && s.paperback`, ahead of Lattice's line.** `Footer` owns no hook, so the dispatch is an early return at the head; **if `Footer` ever gains a hook, it must move below it** (Lattice's rule). Frames `1:3395` · `1:12081` · `1:13263` (486.59 / 798.47 / 876.27 tall). `PAPER_FOOTER` holds the per-width numbers; `u(v)` is the frame px in `cqw` of a `containerType: inline-size` stage, `vm.pad = '0px <surplus>'` (`footer` joins the Paperback pad condition in `EncoreBuilder.jsx`), the padding in a child (a container's own lengths do not resolve against it).
- **The picture:** an indigo band (Scheme 3, the section's own ground; `SCHEMES_OF.Paperback[page].footer` is 3 on every page, so `&page=2` moves nothing). **Scheme 3 flips the tokens** (`s.tx` white, `s.ac` orange), so the frame's pink, yellow and ink are read off their own schemes as `PaperbackMap` does: pink `onScheme[5].bg`, yellow `onScheme[1].box2`, ink `onScheme[8].bg`, the card's keyline and the disc's ring `PAPER_WHITE`.
  The name is Bricolage 800 at 44 / 35 / 29 (lh .9, -0.035em), fitted to its widest word by `vm.footerWordEms` (the table less the tracking times **1.18**, `EncoreBuilder.jsx`, Paperback alone) on a container, so a 27-letter word shrinks to about 24 / 23px at 1440 and 390 and a long name wraps between words. The 1.18 is measured, not borrowed (the form's and the testimonials' 1.12 broke a 37-character run of `W`, `M` or `m` inside the word at 1440 and 390: `M` needs 1.05 beyond 1.12, `W` 1.02, `m` 1.01); with it every single word at the cap, `W` `m` `i` `M` runs, a letters-and-digits mix and a 33-letter word, stands on one line at all three widths, and a typed name wider than its column never overflows. **The sitemap is a wrapping row of pills read ROW BY ROW from `vm.footerLinks`**, not the halved `footerCols`: 44 tall, radius 999, white at 12%, Figtree Bold 14, 16 aside, 6 apart, so the wrap is the flow's (the frame's own rows at 1440 and 390 come out of the container width; the seeded `Shows/Coverage` is wider than the frame's `Shows` and pushes `Reviews` onto a second row at 768).
  The Book pill (`PaperbackPill`, pink under white, 24 under the pills) is the shared link to `vm.bookTo` with no self-exclusion filter, dropped with its label. The photograph is a 351 x 280 keyline card (4px white, radius 24; 262 wide at 390) turned -8 degrees in a 300-tall box with the initials disc (98, 3px white ring, Bricolage 35 / 32 / 29) 10 in from the box's right edge, three sparkles at (6, 242) (48, 220) (58, 268). The small print is a 1px white-30% rule that bleeds past the root's surplus, 48 under the content, over the copyright and the credit (`FOOTER_CREDIT`, one line, never wrapping).
- **No newsletter** (call 2: A; **reopened by QA round 1, session 6: the guest list is drawn while the page has an Enquiry Form address, see the end of this section**). With none, the freed seat is the photo's: at 1440 the photo is centred in the two columns the frame gives the photo and the form; at 768 and 390 it is the last block, centred. The band's foot is 32 under the small print at every width. The section is 486.59 x 0.82 tall at 1440 (the 300 box, not the left block, sets it), 718 at 768 and 748 at 390 (the frames' 798 and 876 less the newsletter's seat, plus the Book pill's 72).
- **Not drawn:** the statement (`FIELDS.footer.statement` takes `in: { Paperback: [1], Midcentury: [], '*': [0] }`, so the panel offers it on the *Statement* footer alone, below), and the frame's lower-case `A JustPay product` (the constant is `A JustPay Product`, a literal on purpose; QA round 1 gave layout 1 the frame's words, below).
- **Fields it reads:** the header's name (`vm.brand`), `links`, `cta`, `showBadge` (Show / Hide on the initials disc, which has no ring to turn), `copyright`, and **`image`**, new: `FIELDS.footer.image`, `in: { Paperback: [0], '*': [] }`, `aspect: [5, 4]`, seeded `PAPERBACK_PHOTOS.footer` (shot 4, the same file as the gallery's fourth tile and the media's fourth cover). No other template's footer draws a photograph and none offers the box. An emptied photo (`null`) draws the initials placeholder on the pink card.
- **Caps** (`limits.mjs footer --themes=6 --designs=0 --upright`, then `--check --upright`: 0 failing; `--seeds`: 0 over): link label **47** (390 binds; 61 at 1440, 108 at 768), button **36**, copyright **34** (one line beside the credit at 390), the name (`IDENTITY_CHARS.footer.title`) **37** (1440 binds; 84 at 768, where the line count passes two; 47 at 390). The ring is not drawn, so `who.seal` reads *unseen* and `IDENTITY_CHARS.footer.seal` keeps Pop's number, unread.
- **Proofs:** `inline-probe` footer at layouts 1-4, 1440 and 768: PASS (10 slots hit: eight link labels, the button, the copyright; the name, the disc's initials and the credit are not footer slots), no `INLINE_OFF` row. `photo-probe` PASS at layouts 1-4, layout 1 also `--blank` and `--drop` (the disc covers 6 of 112 points of the photo), no `PHOTO_OFF`. `focus-probe --prime` layouts 1-4: PASS (19 controls). **The rule's bleed is proved with a non-zero surplus** (a temporary `&sur=100px` in the harness, reverted: the root pads 100, the rule spans the root's 1600 and the copyright and credit stand 47.6 in from the stage, the frame's 48.96 x 1400 / 1440).

- **QA round 1, session 2 (JP-228; 2026-12-02; `plans/paperback/qa-fixes.md`).** Two seeds now follow the frame, Paperback only: the link rows' seed is `FOOTER_LINKS_PAPERBACK` (the map's row reads `Shows`; `footerLinksSeed(themeName)`, which `sectionVm`, `repeaterRows` and `limits.mjs` call), and the credit prints `A JustPay product` (`FOOTER_CREDIT_PAPERBACK`, chosen at `vm.footerCredit` in `sectionVm`). **`FOOTER_CREDIT` did not move** (the platform's byline on every other template) and **`navLabel('map')` stays `Shows/Coverage`**, and a page whose `links` are stored keeps whatever the artist wrote (the header's menu kept the shared word until QA round 2, JP-230, 2026-12-04, when `themedNavLabel` took Paperback: menu, bar and footer now say `Shows`). Not changed: the footer's own `Book Now` pill (the frame's wording for it was not in the ticket). Whether the 768 `Reviews` wrap is gone is checked in the session's probe record in `plans/paperback/qa-fixes.md`.

- **QA round 1, session 6 (JP-227; 2026-12-02): the guest list, Backline's JP-190 recipe on Paperback's frame** (frames `1:3430` · `1:12116` · `1:13298`). **`PaperbackFooter` now owns hooks** (`useState` for the box's text and the refusal line, `useRef` for the box and the Subscribe `<a>`, `useId` for the error line): `Footer` itself still owns none, and the dispatch stays an early return at its head, so nothing below it moved.
  - **Fields**, each `in: { Paperback: [0], '*': [] }` except the shared key, seeded and uncased (`GUEST_PAPERBACK` in `data.js`, the same string in `sectionVm` through `frameWords` and in `FIELDS`): `guestHeading` (*Join the guest list*, Bricolage 800 at 36 / 32 / 30, cap 23; also the mailto's subject), **`guestEmailLabel`** (*Email address*, cap 57), `guestPlaceholder` (*you@email.com*, cap 41; **Backline's key and seed, widened to read at Paperback's layout 1**, `in: { Backline: [0], Paperback: [0] }`, `chars: { Paperback: 41, '*': 34 }`) and `guestButton` (*Subscribe*, cap 36). **The brief named the box's label `guestLabel`, which is Backline's key for its heading** (`GUEST_BACKLINE.guestLabel` = *Join the guest list*): one key in one FIELDS cat cannot be two fields (the inline editor and the scripts find fields by key), so Paperback's is `guestEmailLabel` and its heading `guestHeading`. Each text drops when emptied; the box and the button stay (an emptied button drops the whole list, below).
  - **The list stands only with an address and a button:** `vm.footerGuest` is the resolved words when the page's Enquiry Form has an address (`emailAddr(email)`, `sectionVm`'s `email` input) **and** `guestButton` is not emptied, else null. **The Book pill and the guest list never stand together** (the frame draws no pill beside its newsletter): with the list the pill is dropped (`cta` reads only without it, and its `INLINE_OFF` row says so); with none, **the layout is the one call 2 left (A)**: the Book pill under the links and the photo centred in the two columns at 1440 / last at 768 and 390. `limits.mjs` probes `footer.cta` with `guestButton` emptied (`KEY_CJ`), and `reach.mjs` the same.
  - **The send** is `vm.footMailto(value)`, a closure like Backline's (`enquiryErrors` / `enquiryMailto` through `emailAddr(value)`, subject the heading or its seed, the body the one `Email:` line), returning `{ href }` or `{ error }`. `s.live` draws a real `<input type="email">` (`name="email"`, `autoComplete="email"`, `aria-invalid` and `aria-describedby` on a refusal); the canvas draws a hint span, a picture. Subscribe is `PaperbackPill` `as='a'` with `tagProps`: an `<a href="mailto:">` while the box holds an address, and with none a `role="button"` `<a>` whose click prevents the navigation, prints the refusal (`Enter a valid email address.`) under the button and refocuses the box; Enter in the box clicks the same `<a>` through a ref; typing clears the refusal. **There is no `<form>`** (notes/form.md). Checked live: rest, a refused `nope`, a valid `fan@example.com` (`mailto:book@kai.example?subject=Join%20the%20guest%20list&body=Email%3A%20fan%40example.com`), 0 forms.
  - **`--ph` (the call): the box's placeholder draws at `PAPER_FORM_PH` (0.565 of the ink on white), the frame's own `#757575`** (`--ph: 0.565` on the live `<input>`, the same opacity on the canvas span), as Paperback's form does, not the .45 default: the box's label stands above it, so the placeholder is a hint, but the frame states its colour.
  - **Layout.** At 1440 the section is a three-column grid on the frame's 431.36 columns and a 24 gap: the name and pills, **the photo back at the middle column's centre** (`gridColumn: 2`), and the list in the third, centred vertically. At 768 and 390 it is the name and pills, the photo, then the list: **345.89 wide at 768** (the frame's column of two, left-aligned) and the full width at 390, 14 between the heading, the label's block and the button (the label 6 over the 52-tall white box, radius 8, Figtree 600 16; the error line a 14 Figtree). **Heights** (the seeded page): 486.5 at 1440 (the 300 box sets it, as before), **798.4 at 768 and 876.2 at 390, the frames' 798.47 and 876.27** (the heights call 2 had taken out; with no list the page is 486.5 / **668.1** / 747.6, measured in QA round 1 session 7: 668.1, not the 718 the first Paperback pass drew, because session 2's `Shows` label took the 768 `Reviews` wrap out).
  - **Caps** (`limits.mjs footer --themes=6 --designs=0 --upright`, then `--check --upright`: 0 failing; `--seeds`: 0 over): `guestHeading` **23** (25 at 1440; 23 at 768 and 24 at 390 break to a second line), `guestEmailLabel` **57**, `guestPlaceholder` **41**, `guestButton` **36**, and the existing `cta` 36, the name 37 and the link label 47 unchanged. Proofs: `reach.mjs 6` moves layout 1 for all four guest keys and `footer.cta` with the button emptied; `inline-probe` footer at 1440 and 768: PASS (13 slots hit, `footer.cta` ledgered); `focus-probe --prime`: PASS.

## Paperback · layout 2 · *Statement* (2026-12-16; `plans/paperback/layout-2.md`, *Settled in section 12*)

Paperback's footer alone has two designs (`FOOTER_DESIGNS` / `FOOTER_LAYOUT_NAMES` in `data.js`, the plan's call 3): design 0, *Guest list*, is
the block above, and **design 1, *Statement***, which setup cards 2 and 3 give (3 since 2026-12-28, `plans/paperback/layout-3.md`), is **`PaperbackFooter2`**, dispatched at `Footer`'s head on
`s.limeTree && s.paperback && s.v1`, ahead of `PaperbackFooter`'s `s.v0` line (hookless: no guest list). Frames `208:64642` · `208:9354` ·
`208:13288`, **504 / 781 / 700** tall, the content's own height (412.94 on the 1180 canvas). `PAPER2_FOOTER` holds the per-width numbers;
`footer` is in `PAPER2_STAGES`, the root is the stage (`containerType: inline-size`, `u(v)` in `cqw`) and pads nothing.

- **The picture**: the indigo band (Scheme 3, every row of `SCHEMES_OF.Paperback`, so `&page=` moves nothing), no wedge and no neighbour
  read (`&above=` moves nothing). At 1440 two columns either side of a 2 px white rule (the left 736.81, the top row at its head and the
  statement at its foot; the right the links and the pill, from the column's head: they were centred down it until 2026-12-31, below); at 768 and 390 one column, a white rule between the
  statement and the links. A 2 px white rule over the small print (`© 2026 Kai Mercer`, `copyrightOf`; `A JustPay Product` at 80 %), and
  **the wave** (`PaperbackFooterWave`, `#FFD24A` at 18 %) at the foot under the small print, stretched past 1440 to the page's edges
  (the wedges' rule: `left: calc(-1 * surplus)`). It carries `data-underprint`, so `limits.mjs` does not fail the small print for standing
  on it, as the frames draw.
- **The wordmark**: the name in Bricolage 800 28 / 25 / 18, then a white 60 % rule (120 / 108 / 78.37) centred on its first line. A long
  name first takes the rule's room (the rule gives way to `PB2_FOOT_RULE_MIN`, 24), then wraps between words, fitted to its widest word
  (`vm.footerNameEms`, the statement's recipe).
- **The seal**: a white disc turned 10° by the name, a 1.75 ink ring, **`ringText`** round it (*Seal ring text*, a new footer field, Paperback
  `[1]` alone, seeded `BADGE_PAPERBACK`, the header vinyl's words: `PaperbackRing` at R 42.26 of 112, Figtree Bold 10 / 10 / 9.086 in the
  box), an inner disc and `vinylMini`. The ring's turn is the frame's (`rot` 0, read off the 4× exports, JP-226's recipe); `over` 16.6 states
  the seed's own unsqueezed 282.1 on the 265.5 arc. **The footer's `showBadge`** (*Seal*, Show / Hide) hides it all and now reads design 1
  (`in: { Backline: [], Paperback: [0, 1], '*': [0] }`, a Paperback hint naming both seals); `ringText` emptied leaves the disc and the
  vinyl bare. `INLINE_OFF['Paperback.1.footer.ringText']`: the svg takes no click; the panel edits it, its focus box the disc.
- **The statement** (`statement`, `in: { Paperback: [1], Midcentury: [], '*': [0] }`): Bricolage 800 60 / 54 / 39, lh 0.98, white, in a
  690 / 621 / 303.77 measure, fitted to its widest word (`vm.footerWordEms`: Bricolage less the tracking, times **1.18**, layout 1's factor;
  1.13 broke a cap-length run of `M` or `W` onto a second line). **Its seed is the
  frame's, `Let's make your night unforgettable.`**, no typed break (`FOOTER2_PAPERBACK`, read by `sectionVm` and `fieldSeed`), so two lines
  at 1440 and 768 and three at 390; the shared `FOOTER_STATEMENT` types a break the 1440 measure would set as a third line.
- **The links**: `vm.footerCols`, two columns read down, Figtree Bold 16 / 14 / 11, the columns 64 / 57.6 / 41.74 apart. **Each column is
  `fit-content` of an equal share of the row** (the grid stretched across its column, or the share has no width to read), so it is its
  widest label, as the frame's, and a label at the cap holds with every label at it. Live, an address goes through `extLink`, a section
  through `navHref`; on the canvas, `<a>`s with no `href`.
- **The pill**: `PaperbackPill2`, pink, a 4 / 4 / 3.52 ink drop, `cta` seeded **`Book now`** at this design (`FOOTER2_PAPERBACK.cta`), to
  `vm.bookTo`; **always drawn** (no guest list here), dropped when emptied. The credit is the shared **`A JustPay Product`** (the frame's
  capital P); layout 1 keeps `A JustPay product`.
- **The guest list is not read here**: its four fields and `image` are Paperback `[0]`, so the panel hides them at *Statement* (their copy
  stays in `c` and comes back with *Guest list*). `vm.footerGuest` / `vm.footMailto` are still built for Paperback at both designs; design 1
  reads neither. The panel at *Statement* lists Statement, Seal ring text, Footer links, Button, Seal and Small print.
- **Caps at design 1** (`limits.mjs footer --themes=6 --designs=1 --upright`, then `--check`: 0 failing; `--seeds`: 0 over): `statement`
  **44** (47 / 47 / 44, its frame lines), `ringText` **30** (the seed's floor: prose of 30 capitals runs 284 on the arc the seed's 282.1
  fills; 29 / 29 / 33 measured), link label **25** (28 / 44 / 25), `cta` **55** (67 / 108 / 55: the 390 pill one line up to its column),
  `copyright` **57** (221 / 110 / 57), the name (`IDENTITY_CHARS.footer.title`) **37** (83 / 84 / 37).
- **Proofs** (2026-12-16): `inline-probe --cat footer` at 1440 and 768: PASS (11 slots hit, `ringText` off; the name, the credit and the ring
  unhit, as layout 1's name and credit); `photo-probe` filled, `--blank` and `--drop`: PASS, no slot; `focus-probe --prime`: 21 controls, 0
  failing. Heights 504 / 780.9 / 699.9 in the published tab, the wave edge to edge at 1920.
- **On layout 3's page** (setup card 3; 2026-12-31, `plans/paperback/layout-3.md`, *Settled in section 11*): the same block and the same frames (208:20461 · 208:6369 · 208:7967), so `arch` 1 and 2 render alike
  and a change here moves both cards. The check moved the 1440 links and pill up 68.8 px, to 56 and 212 (user call): the frame's right column has centred rows but is only as tall as they are. **An
  auto-layout's CENTER moves nothing in a box that hugs: read the children's own `y`.** It meets any section straight. With the form removed the pill goes to the calendar, with both removed to pricing, and with none
  of the three it is a plain pill; `Enquiries` goes with the form, and the calendar has no link. Its links and pill take the browser's own focus ring (its white line 10.5 to 1 on the indigo).

## Headliner — layout 1 (2026-11-24; `plans/headliner/layout-1.md`, *Settled in section 11*)

**Superseded in part on 2026-12-01 (JP-210, JP-211; the next section):** the frame's three column heads, its Social column and its newsletter
are drawn. So the bullets below on the links, the newsletter and its Book pill, the seeded heights and the `statement` / link label / `cta`
caps are history where the two differ. The monogram is now `vm.monogram` in `HL_RED` (JP-200).

- **The block is `HeadlinerFooter`, standing at the head of `Footer` on `s.limeTree && s.headliner`, ahead of Paperback's line.** `Footer` owns no hook, so the dispatch is an early return (**if `Footer` ever gains a hook, it must move below it**: Lattice's and Paperback's rule). Frames `1:5480` · `1:16253` · `1:17302` (395.31 / 491.94 / 655.02 tall). `HEADLINER_FOOT` holds the per-width numbers; `u(v)` is the frame px in `cqw` of a `containerType: inline-size` stage, `vm.pad = '0px <surplus>'` (`footer` joins the Headliner pad condition in `EncoreBuilder.jsx`), the vertical insets in a child. **Nothing is centred in a taller box**: 64 / 51 / 38 round the content, 48 to the rule, 18 under it, 13.625 of small print.
- **The picture:** a bare `#1E1E1E` band (Scheme 7, the section's own ground). Every ink is the frame's sand `#EEE3D1`, read as `s.onScheme[1].bg` (not `s.tx`, which is the seat's cream), the Book pill's type `s.onScheme[1].text1`, the rule `HL_HAIR`. The monogram's `#CE1F1A` (`HL_FOOT_RED`) is the one literal no scheme holds. Desktop is a grid on a 32 gap (540.516 | 426.016 | 311.516), **768 two rows** (the left block, then the links 341.89 beside the pill's column), **390 three** (left, links, pill, 32 apart).
- **The links are the two derived columns** (`vm.footerCols`), which are the frame's first two columns exactly (the seed's first four and last four links; the frame's third, `SOCIAL`, is four services no field holds). Anton 20, 31-tall boxes 43 apart, the first 26.69 down (where the frame's `EXPLORE` / `MORE` / `SOCIAL` eyebrows stood: no field, so **their seat stays as padding**). A column is `min(colW, 100%)` wide at the least and **grows into the dropped third column's seat** (the seed's `Shows/Coverage` sets 140 where the frame's `Shows` is 55 in 128.67), wrapping between words only past that.
- **The tagline is drawn: `FIELDS.footer.statement` is its seat** (an `area`, seeded, uncased on a `title` template, dropped when emptied), re-seeded for Headliner as the frame's `House, disco, soul and 80s — chosen by the room.` (`FOOTER_STATEMENT_HEADLINER`, in `sectionVm` and `fieldSeed`; the shared seed is the form's head, which this frame prints one section up). Fraunces Headliner 300 at 30 / 27 / 25 (lh 1.06, -0.015em), `pre-wrap`, so it breaks at `chosen by` at 1440 and sets one line at 768 as the frame does. Not fitted (no head).
- **The newsletter is not drawn** (call 1). Its sand `SUBSCRIBE →` is `HeadlinerPill`'s own box, so **the Book pill (`cta`, the shared link to `vm.bookTo`, no self-exclusion filter, dropped with its label) takes its seat in the pill's sand and `#1E1E1E`**: level with the first link at 1440 and 768 (the same 26.69), under the links on the 32 gap at 390. The seeded section is therefore 395.49 / 491.92 / 568.24 tall (the frame's 395.31 / 491.94, and 655.02 less the newsletter's column, since the 390 stack has no seat for it).
- **The monogram is `vm.footerMono`**, composed in `sectionVm`: the first three letters of the name's first and last word, upper-case (`Kai Mercer` is the frame's `KAI` / `MER`); a one-word name stands alone (`ANA`), a clamp's `…` or any mark that is not a letter or digit is not a letter of it; `aria-hidden`; hidden by the footer's own `showBadge` (Show / Hide, with a Headliner hint). The hero's numeral and the calendar's disc are `vm.initials`; this square is the frame's own text.
- **Fields it reads:** the header's name (`vm.brand`, `IDENTITY_CHARS.footer.title`), `statement`, `links`, `cta`, `showBadge`, `copyright`. **No photograph** (`HEADLINER_PHOTOS` has no `footer` key, no `FIELDS.footer.image`).
- **Caps** (`limits.mjs footer --themes=7 --designs=0`, then `--check` and `--seeds`: 0 failing, 0 over): `statement` **59** (the seed's 48 fits; 80 at 1440), link label **18** (a 19th wraps at 768 and 390), button **41** (the 1440 pill column's box), copyright **39** (390 binds; 216 at 1440), the name (`IDENTITY_CHARS.footer.title`) **31** (390 binds; 48 / 66 at the wider two). The ring is not drawn, so `who.seal` reads *unseen* and `IDENTITY_CHARS.footer.seal` keeps its fallback, unread. `reach.mjs 7` finds no footer-owned or identity read, so no `in` row moved.
- **Proofs:** `inline-probe --cat footer` at 1440 and 768: PASS (11 slots hit: eight link labels, the button, the copyright and the statement; 4 unhit, the monogram's two words, the name and the credit, which are not footer slots), no `INLINE_OFF` row. `photo-probe` PASS (the section reads no photograph). `focus-probe --prime --check`: 20 controls, 0 failing, both widths. Live: eight links carry `#bio` … `#testimonials`, the Book pill `#form`; the canvas carries no href. The two-server digest (HEAD `693ff56`, confirmed by `grep -c HeadlinerFooter` = 0 on the old tree): themes 0-5 and 7, 6 of 1008 differ, all theme 7's footer; theme 6's 66 of 144 are 0.1 px Figtree noise (a comment line added to `EncoreBuilder.jsx` brought the diff to 0 against the old tree; see the plan). States: statement, button, links emptied and the seal hidden (the section is the name and the small print, 196.64 at 390), a 31-letter name at 390 (wraps in the word, no overflow), a one-word name.


## Backline — layout 1 (2026-11-25; `plans/backline/layout-1.md`, *Settled in section 11*)

- **The block is `BacklineFooter`, standing at the head of `Footer` on `s.limeTree && s.backline`, ahead of Headliner's line.** `Footer` owns no hook, so the dispatch is an early return (**if `Footer` ever gains a hook, it must move below it**: the own-tree templates' rule); the block's hooks (the tear's `useId`, and since JP-190 the guest list's state) are its own. Frames `1:6867` · `1:18639` · `1:19969` (337.44 / 546.72 / 712.02 tall). `BACKLINE_FOOTER` holds the per-width numbers; `u(v)` is the frame px in `cqw` of a `containerType: inline-size` stage, `vm.pad = '0px <surplus>'` (`footer` joins the Backline pad condition in `EncoreBuilder.jsx`), the vertical insets in a child. The block is its own tree: the frame is three blocks on a grid under a torn head, which no other footer has. Lime's, the planning guess, is not widened.
- **The seat is Scheme 2** (`SCHEMES_OF.Backline`, the same on every page, so `&page=` moves nothing): `s.bg` `#4C4E29`, `s.tx` `#F5F6E8` (the name, the tagline, the links, the small print), `s.ac` `#D4BE1E` (the dot), the Book pill `s.onScheme[1].box1` under `.text1`, the tear `s.onScheme[4].bg`. **`s.box1` is olive on this seat, not the cream.** No node of the three masters has an effect, a shadow or a turn.
- **The picture:** the name is the header's, lower-cased, TT2020 48 / 38 / 32 with a mustard `.` that stays with the last word, fitted to its widest word by `vm.footerWordEms` (`ttEms`, the dot counted in the last word). Under it the tagline, then the links, the guest list or the Book pill (below, JP-190), a dashed rule (`BL_RULE`, 2 on 1 off), and the copyright beside `FOOTER_CREDIT` in Archivo Backline 11. Desktop is a grid (426.016 | 540.516 | the rest, on a 31.99 gap); at 768 the name block, then the links beside the guest list or pill; at 390 one column. **With no links the 768 guest list or pill drops to the margin** under the tagline; at 1440 it keeps its column. **The dot is mustard at every width**: the 1440 master paints it the band's own olive, so it does not show (`1:6871`), where 768 and 390 paint mustard.
- **The links are the two derived columns** (`vm.footerCols`), TT2020 17 in 24-tall boxes on the frame's 24 pitch (18 of line, 3 over and under), so a wrapped label sets closer than two links stand. Since JP-189 they stand under heads, beside Social (below).
- **The tagline is `FIELDS.footer.statement`** (seeded, uncased, `pre-wrap`, dropped when emptied), re-seeded for Backline as the frame's `House, disco, soul and 80s. Played loud, chosen by the room.` (`FOOTER_STATEMENT_BACKLINE`, in `sectionVm` and `fieldSeed`). It and the links track -0.02em, not the display's -0.045em.
- **The Book pill** (`cta`, the shared link to `vm.bookTo`, no self-exclusion filter, dropped with its label) is cream under ink with the frame's arrow. Since JP-190 it stands only where the guest list does not (below). `BacklinePill` is one `nowrap` line, so this caller lets it grow (`height: auto`, `minHeight`, `whiteSpace: normal`). The seeded section now stands at the frames' heights.
- **No seal and no disc**: none of the three frames draws one, so `showBadge` takes `in: { Backline: [], '*': [0] }`. No photograph, and no `image` field.
- **The tear** is `BACKLINE_TEARS.footer`, a tenth contour, traced from the 1440 master's own raster (`1:6923`, 2880 × 178): none of the nine matches it at any shift modulo 1440 (best .76). The 768 and 390 rasters (`1:18696` · `1:20025`) are its first 768 and 390 columns (r 1.000; the 390 one 1 px higher), so the narrow footer crops it at 1:1. Traced as the pricing's was (750 points, 7.0 KB, rms 0.20 px, worst 0.50), then raised 0.5: on a render, the fibre's lower edge column by column against the three masters reads -0.2 / +0.1 / +1.1 px. It paints over the copy, as the frame does. At 768 and 390 the name's line box reaches into the strip; counted by pixels, no letter is covered at 1440, on narrow frames only tall ascenders and accents register at all, and the count includes the shadow: 59 of 7,925 ink pixels at 390 on a 20-character run of ascenders, where a crop shows no glyph visibly cut, and 198 of 4,585 on 38 `l`s, past the cap.
- **Caps** (`limits.mjs footer --themes=8 --designs=0`, then `--check` 0 failing and `--seeds` 0 over): `statement` **74** (390 binds), link label **17** (768 and 390 bind; 29 at 1440), button **31** (1440 binds; 35 narrow; walked at the cap with 31 `W`s, since the probe does not see the arrow), copyright **36** (390 binds), the name (`IDENTITY_CHARS.footer.title`) **30** (1440 binds; 72 / 39 narrow). The name's first measure read 20, because its line box meets the tear's box, so **`limits.mjs` gained `data-seam`**: a layer so tagged is no collision (the attribute reaches the published markup; only the probe reads it). No other template's resolved caps moved.
- **Proofs.** Footer-only reach (a scratch copy of `reach.mjs`'s method, theme 8, 6 renders a key): `statement`, `links`, `cta`, `copyright` and the name move all 6; `image`, `showBadge`, `badgeText` and the four identity probes move none; the no-op control none. `inline-probe --cat footer` at 1440 and 768: PASS (11 slots; the 4 unhit are the name's two words, its dot and the credit), no ledger row then (since JP-190, one: `Backline.0.footer.cta`). `focus-probe --prime --check`: 19 controls, 0 failing, both widths. `photo-probe --check`: PASS, no slot. A live walk at three widths with a real mouse (seed, everything at its cap in prose and in long single words, mixed-case copy with a line-broken tagline, seven links, one, none, no pill, bare, one-word copy): 30 renders, every link line takes its own click, nothing leaves the band, no two runs of copy meet, the arrow stays inside the pill. Read off a live render of ten rows: the eight section rows carry `#bio` … `#testimonials`, two web rows `https://example.com/…` with `target="_blank"` and `rel="noopener noreferrer"`, the Book pill `#form`; the canvas carries no href. The builder's Preview at a 1900 window: the band spans the scroller (1890), the root pads the surplus (184) and the copy stands centred (273.5 to 1616.5). `npm run build` clean. **Digest** (themes 0–8, 1,296 renders a side, `f8a54f9` on :5176, confirmed the old tree by `BacklineFooter` appearing 0 times, against `0465061` on :5177): exactly six files differ, Backline's footer at the three widths and its three `&page=2` renders (the positive control); themes 0–7 and every other Backline render are identical, with no Figtree noise this time.

## Backline · layout 1 · the column heads, Social and the guest list (JP-189, JP-190; 2026-11-30; `plans/backline/qa-fixes.md`, session 8)

Call 1 A is reopened for the footer: the frame's three heads, its Social column and its newsletter are drawn. Seven fields, all
`in: { Backline: [0], '*': [] }`, seeded with the frames' words, uncased.

- **Heads** (`exploreLabel`, `moreLabel`, `socialLabel`; `FOOTER_HEADS_BACKLINE`, `vm.footerHeads`): Archivo Backline 13 / 13.8 in mustard, over the
  two derived columns and Social. **A head stands only over a column with rows.** An emptied head leaves its seat blank, so the links keep their line.
  The space under a head (7 over a link's own 3; 12 over the guest box) is its box's **padding**, not slack in a `minHeight` (`headBox`), so a
  head on two lines keeps it.
- **Social** is the `socials` repeater (`SocialsField`, `{ label, url }`, max 6; `FOOTER_SOCIALS`: Instagram, Soundcloud, TikTok, YouTube, **no
  addresses**). `SOCIAL_KEYS` is `label` alone: an address with no name prints nothing, so such a row is not drawn and the panel says so. A name
  with an address `extUrl()` accepts is an `<a>` through `extLink` (new tab; none for `mailto:` / `tel:`); any other is **plain text**, a
  `<span>`, as is every name on the canvas. An emptied list draws no column and no head. The first edit stores all four rows with `url: ''`.
- **The grid** is three equal columns across the links' 540.52 at 1440 (166.84 on a 19.99 gap) and two on narrow frames (160.9), where
  Social wraps below at a 20 gap. Each column takes back 7 under its last link (`marginBottom`), which stands the second row and the stacked
  blocks where the frames put them. The columns no longer grow into free room. With one derived column Social stands beside it.
- **The guest list** (`guestLabel`, `guestPlaceholder`, `guestCta`; `GUEST_BACKLINE`, `vm.footerGuest`): the third grid column at 1440, the second
  at 768, under the links at 390. **No `<form>`** (`notes/form.md`). The box is an `<input type="email">` only when `s.live`, and a span showing the
  hint on the canvas. Sign up is an `<a href="mailto:">` composed on every render by `vm.footMailto(value)`, the view-model's sixth
  function-valued key. **The recipient is `pageEmail()` alone**, the Enquiry Form's address; the visitor's own goes in the body (`Email: …`),
  and the subject is the list's heading, or the seed's words when that is emptied. `enquiryMailto` takes an optional `subject` for it; its
  other callers are unchanged. Every `sectionVm` caller that can build a footer already passed `email` (the canvas, `PublishedPage`, the
  layout picker, the harness); the two header-only previews do not need it.
- **A refused address** is judged by the enquiry form's rule (`enquiryErrors` over one email box): the `<a>` has no `href` and is a focusable
  `role="button"`, so a click, Enter or Space prints *Enter a valid email address.* under the button, turns the underline mustard and focuses the
  box. Typing clears it. **Enter in the box** clicks the same `<a>` through a ref, since with no `<form>` Enter does nothing by itself.
  There is no sent state, and nothing is stored or sent.
- **The fallback.** With no Enquiry Form, an empty or refused address there, or an emptied `guestCta`, `vm.footerGuest` is null and the Book pill
  takes the seat. So `cta` stays listed; its Backline hint says when it shows. On the seeded page it is not drawn, so it has an `INLINE_OFF`
  row (**the fallback pill is therefore edited in the panel alone**), and `limits.mjs` (`KEY_CJ`) and `reach.mjs` probe it with `guestCta` emptied.
  An emptied `guestLabel` or `guestPlaceholder` keeps the list.
- **Against the frames:** the seeded root is 337.38 / 546.48 / 711.72 tall at 1440 / 768 / 390 (frames 337.44 / 546.72 / 712.02); heads,
  links, hint, underline and button ink are within a pixel. The heads are set 0.8 down, and the box carries 6 of bottom
  padding to stand the hint where the frames do (the narrow frames' extra raise is the narrow face's, JP-177). **The hint draws at `::placeholder`'s .45**, not the frame's `#757575`, like Backline's other
  boxes (CLAUDE.md, `--ph`). The map's footer link reads `Shows`, as the frames' (`themedNavLabel`; JP-193, QA round 4, 2026-12-04).
- **Caps** (`limits.mjs footer --themes=8 --designs=0`, no extra flags): heads **22**, Social name **17**, `guestLabel` **44**,
  `guestPlaceholder` **34**, `guestCta` **31**; link label 17, `cta` 31, `statement` 74, `copyright` 36 and the name 30 are unchanged. The caps
  stop where the probe's prose takes a second line.
- **Known:** wider words take that second line within the cap at 768 and 390 (*Wander the whole progr*, *Meet me somewhere onli*). The head keeps its
  space, and that column's own links stand 14 lower than its neighbour's.

## Headliner · layout 1 · the column heads, Social and the guest list (JP-210, JP-211; 2026-12-01; `plans/headliner/qa-fixes.md`, session 6)

The footer had one design then, so this was every Headliner page (since layout 2's pass, 2026-12-21, it is the *Guest list* design, design 0; setup card 2's *Statement* is `HeadlinerFooter2`, below). The seven fields are Backline's (the section above), their `in` widened to
`{ Backline: [0], Headliner: [0], '*': [] }`, and the vm keys are the same four: `footerHeads`, `footerSocials`, `footerGuest`, `footMailto`.
Its rules hold here too: a head only over a column with rows; a Social name with no address is plain words; no `<form>`; the input only when
`s.live`; the recipient is `pageEmail()`; a refused address leaves the `<a>` with no `href`; Enter in the box clicks that `<a>`; with no
list the Book pill takes the seat. `HeadlinerFooter` restates the block rather than share `BacklineFooter`'s, and holds its own state.

- **Seeds:** the heads, Social names, list heading and box hint are Backline's. **The button reads `Subscribe`**: `GUEST_HEADLINER`,
  read through `guestSeed(themeName)` by `sectionVm` **and** `fieldSeed`.
- **The columns are three equal ones at the frame's widths** (128.67 at 1440, about 100.65 at 768 and 390, on a 20 gap), Social in the
  third **at every width**, where Backline wraps it below on narrow frames. The old two derived columns grew into the third's room; they
  no longer do. A column that is not drawn leaves the others their width.
- **One link size, fitted to the widest word** (`vm.footerWordEms`, `headlinerFootEms` in `data.js`, `antonRunEms` x 1.01): 20, down to
  `HL_FOOT_LINK_MIN` 16, for the links and the Social names together. The seeds hold 20 (`Soundcloud` sets 98.75 in 100.65).
  `Testimonials`, `Photography` and `Performances` each stay on one line; unfitted they broke inside the word on narrow frames. A longer
  word still breaks. A label may also break after a `/` (`<wbr>`: a stored `Shows/Coverage` reads `Shows/` over `Coverage`).
- **A link is a 31 box with a 24 line** (3 over, 4 under), so one line stands where it did and a wrapped label's lines stand 24 apart,
  closer than two links (43).
- **Heads:** Anton 14 / 14.69, +.02em, `#F85E34` (`s.onScheme[1].activeBg`), set 0.8 down (measured: the ink stood 0.6 to 1 high). The
  box is the 26.69 the old padding seat held, so an emptied head moves nothing.
- **The guest list** takes the 311.5 column at 1440, x 400 at 768, and stands under the links on the 32 gap at 390. The box is 48 tall, a
  1 px `#F4F4F4` ring (`HL_FOOT_BOX`, the literal no scheme holds), Inter Tight 16 in sand, the hint at `::placeholder`'s .45 (the
  frame's `#757575` is about .42 of the sand, so no `--ph`). Subscribe is `HeadlinerPill` in sand, let grow with a long label.
- **Refused:** the ring turns orange with a 1 px inset (2 px in all), and *Enter a valid email address.* prints in sand under the button.
  The form's maroon would not show on `#1E1E1E`. No frame draws the state.
- **With no columns at 768** the list (or the pill) drops to the margin, as Backline's does.
- **Ledger:** `INLINE_OFF['Headliner.0.footer.cta']`: the seeded page draws no Book pill, so **when the pill does show, the panel alone
  edits it**. `limits.mjs` and `reach.mjs` already probe it with `guestCta` emptied.
- **Heights:** the seeded root is 395.25 / 491.91 / 654.81 against the frames' 395.31 / 491.94 / 655.02. Ink rows are within a pixel of
  the 1x renders. With the fallback pill 390 is 568.16.
- **Caps** (`limits.mjs footer --themes=7 --designs=0`): heads **15** (one line, 768 binds), `guestLabel` **49**, `guestPlaceholder`
  **40**, `guestCta` **34**; `cta` 41, `statement` 59, `copyright` 39 and the name 31 are unchanged. **Link label and Social name 19,
  over two lines** (link label was 18 in the wider columns): **`--check` needs `--extra-lines=links.label,socials.label`**. On one line
  the narrow columns hold 11, one over the seeded `Soundcloud` and `Repertoire`. Backline's numbers are unchanged; every reused cap is
  now a per-template spec.
- **Known.** Within the cap, wide words can take a second line in a head (`Wander the whol`). The head keeps its space, and that
  column's links stand lower than its neighbours' (Backline's known limit).
- **Identical text** (real clicks, 1440 and 768; Backline the same): two footer nodes that print one word both open nothing (a head and a
  link, two heads, `socialLabel` and a Social name, a link and a Social name, `guestLabel` and a head or the button, the box hint and the
  button or the heading, the button and a link). With one of the two emptied, the other opens its own field. A field that is stored but
  not drawn (the list's words while `guestCta` is empty, `socialLabel` with no Social rows) still counts. No seeds collide. The click
  mapper is unchanged.

## Midcentury · layout 1 (2026-12-14; `plans/midcentury/layout-1.md`, *Settled in section 11*)

This was the footer's one design, so every Midcentury page (cards 2–4 too); since layout 2's pass it is the first of two, *Guest list*, on setup cards 1, 3 and 4, and card 2 gives *Statement* (`MidcenturyFooter2`, *Midcentury · layout 2 · Statement*, below). **`MidcenturyFooter`**, an own tree at `Footer`'s head (hookless
there; the block holds the guest list's state). The seven guest-list and Social fields are Backline's, their `in` widened to
`{ Backline: [0], Headliner: [0], Midcentury: [0], '*': [] }`, the vm keys the same four (`footerHeads`, `footerSocials`, `footerGuest`,
`footMailto`) plus **`footerRegion`** (`{ label, rows }`). Backline's rules hold: a head only over a column with rows, a Social name with no
address plain words, no `<form>`, the input only when `s.live`, the recipient `pageEmail()`, a refused address leaving the `<a>` with no
`href`, Enter clicking that `<a>`.

- **The look**: one hairlined grid on cream (the hair `MC_HAIR` at 1440, clay narrow; a 1 gap and a 1 frame, cells that stretch). 1440:
  links 6 columns, the list 3, the mark 3, then the copyright and the credit 6 and 6. 768: links 7, list 5, the mark the whole row, 6 + 6.
  390: one column of five cells. The link cell is three columns at 1440 (`About` · `Connect` · `Region`) and two narrow, Region under both.
- **Heads** Space Mono Italic 15 / 1.25 navy, holding an 18.75 seat when emptied; **rows** Space Mono 15 rust, 14 apart (`normal` line
  height: the frame's text box is 22, the browser's 22.2).
- **About is the footer `links` as one column**, seeded `FOOTER_LINKS_MIDCENTURY` (The Story → bio, Repertoire, Pricing, `FAQ` with no
  target, which prints as plain words; user call). No second head: `moreLabel` is not read.
- **Region is two Midcentury fields** (call 8, user call): `regionLabel` (*Third column heading*) and `region` (*Region lines*, one a line,
  `list: '\n'`, six at most), seeded from `REGION_MIDCENTURY`, not derived from the header's town.
- **The guest list**: the head, a 2 px rust box 50 tall (the hint at `::placeholder`'s .45, user call; navy type, so the `.hv-field` ring is
  navy), then `Subscribe →`, a rust text link with `McArrow` 10 after it. Refused, the box turns navy with a 1 px inset (the form's call)
  and *Enter a valid email address.* prints navy, Space Mono 13, under the link. **With no address, or `guestCta` emptied, `cta`
  (seeded `Book now`, `footerCtaSeed`) takes the seat in the same style** (user call), to `bookTo`; `INLINE_OFF['Midcentury.0.footer.cta']`.
- **The mark cell**: the logo top right (`McMark` at 1440, `McMarkNarrow` at 768 and 390: each master's own drawing), hidden by the
  footer's Show / Hide (user call), over the name, League Spartan Bold 40 / 32 / 26, lh 0.9, upper-cased, **one word a line**, right-aligned,
  fitted to its widest word (`vm.footerWordEms`, `spartanEms`, Backline's container recipe). The cell's inner column floors at 162.75 /
  121.59 / 110.77, so the name's foot stands where the frame's does.
- **The small print**: Space Mono 13 / 1.25 rust; the credit is the frame's `A JustPay product` (`FOOTER_CREDIT_PAPERBACK`'s words).
- **`statement` is not read** (`in: { Paperback: [], Midcentury: [], '*': [0] }`).
- **Heights**: frames 411.75 / 752.09 / 983.02; drawn 337.91 on the 1180 canvas (412.36 at 1440; the published 1440 reads 412.38: the three 1 px
  hairlines are drawn unscaled), 751.89 and 982.73; with the fallback link 390 is 886.03.
- **Caps** (`limits.mjs footer --themes=9 --designs=0`): heads, link labels and Social names **16**; `guestLabel` **28**, `guestPlaceholder`
  **24**, `guestCta` and `cta` **25**; `regionLabel` and a region line **21**, six lines; `copyright` **40**; the name
  (`IDENTITY_CHARS.footer.title`) **80**, the largest of the header's own Title caps (64 at layout 1, 80 at cards 2–4; a word is a line, so the
  stock line rule fails it from 19, so check it with `limits.mjs footer --themes=9 --designs=0 --extra-lines=who.title:20`; nothing else
  binds to 124). Other templates' numbers
  are unchanged.

## Midcentury · layout 2 · *Statement* (2026-12-18; `plans/midcentury/layout-2.md`, *Settled in section 12*)

Midcentury's footer has two designs too (`FOOTER_DESIGNS`, the plan's call 3): design 0, *Guest list*, is the block above, and **design 1,
*Statement***, which setup card 2 alone gives, is **`MidcenturyFooter2`**, dispatched at `Footer`'s head on `s.limeTree && s.midcentury &&
s.v1`, ahead of `MidcenturyFooter`'s `s.v0` line (hookless: no guest list, no state). Frames `208:23799` · `208:4307` · `208:7265`, **503 /
781.04 / 700.09** tall. `MC2_FOOTER` holds the per-width numbers; `footer` is in `MC2_STAGES`, the root is the stage (`content-box`,
padded by `s.surplus`, `u(v)` in `cqw`).

- **The picture**: the navy band (Scheme 8, the footer's own design's seat through `seatScheme`, so `&page=` moves nothing), every ink and
  rule the frame's cream (`s.onScheme[3].tx`), no seam drawn. **The main block holds the frame's height as a minimum** (340.59 / 622.64 /
  566.16; user call, 2026-12-18: the 768 and 390 frames stand 177 and 198 px empty under the button, and so does the page). At 1440 two
  columns either side of a 1 px cream rule: the left (737.41) the top row over the statement, pushed apart; the right (491.59) the links
  over the button, **at the block's top** (Paperback's are centred). At 768 and 390 one column, a 1 px rule (0.88 at 390) between the
  statement and the links. Then a 1 px rule and the small print (`copyrightOf`; the credit at 80 %, one size for both).
- **The top row**: the name in League Spartan Bold 28 / 25 / 18, upper-cased by CSS, then a 2 px cream rule at 60 % (120 / 108 / 78.37) on
  its first line; at the row's right end **a clay disc** (`McCircle`, `s.onScheme[4].bg`, 100 / 90 / 66.92). **The disc is art** (user
  call, 2026-12-18): no field hides it, and the footer's `showBadge` stays `[0]` for Midcentury, so a `hide` stored on the *Guest list*
  footer does not reach it. A long name first takes the rule's room (down to `MC2_FOOT_RULE_MIN`, 24), then wraps between words, fitted
  to its widest word (`vm.footerNameEms`).
- **The statement** (`statement`, `in: { Paperback: [1], Midcentury: [1], '*': [0] }`): League Spartan Bold 54 / 49 / 35 in whole-pixel
  lines of 52 / 47 / 34, upper-cased, `pre-line` (a typed break is kept), fitted to its column by its widest word (`vm.footerWordEms`:
  `spartanEms` of the capitals plus the +0.5 % tracking, times **`MC2_FOOT_FIT` 1.06**; a fitted word then fills 94.3 % of the measure,
  on one line at all three widths: read with words of 17, 20, 26 and 27 letters). **Its seed is the frame's**, `Let's make your night
  unforgettable.`, no typed break (`FOOTER2_MIDCENTURY`): two lines at 1440 and 768, three at 390.
- **The seeds go through one table**: `FOOTER2_SEEDS = { Paperback, Midcentury }` (`statement`, `cta`), read by `sectionVm` (`foot2` is the
  template's row at design 1, `pbFoot2` what is Paperback's alone: its Bricolage fit and its seal's words) **and** `fieldSeed`. A third
  template's *Statement* footer adds a row. **Since Headliner's section 12 (2026-12-21) that table is `COPY2.footer`** (`copy2('footer', …)`,
  the other categories' lookup): `foot2` is its row, `pbFoot2` is gone (Paperback's row carries `ringText`, which gates the seal's words; the
  statement and name fits are `FOOT2_EMS`, one function a template), and Midcentury's row carries its links' seed as `linkRows`, which
  `footerLinksSeed` reads first.
- **The links**: `vm.footerCols`, two columns read down (the DOM and the Tab order read the same), Space Mono 16 / 14 / 11, 64 / 57.6 /
  41.74 apart, rows 18 / 16.2 / 11.71 apart; each column `fit-content` of an equal share (Paperback's recipe). **Their seed at this design
  is the shared eight in Midcentury's words** (`footerLinksSeed(themeName, design)`, which now takes the footer's design: `About`, `Top
  Tracks`, `Media`, `Repertoire`, `Shows`, `Pricing`, `Enquiries`, `Reviews`; the frame types `Shows/coverage`, the template's label is
  `Shows`). Design 0 keeps its four. **Every caller passes the design** (`sectionVm`, `repeaterRows`, and `limits.mjs` twice), or the
  panel, the inline editor and the cap probe read layout 1's four rows.
- **The button**: `MidcenturyPill2` (rust, square, white Space Mono 15 / 13 / 11, the arrow drawn: `drawn`, `ring`), `cta` seeded `Book now`,
  to `vm.bookTo`; **always drawn** here, dropped when emptied. The credit is the shared **`A JustPay Product`** (the frame's capital P);
  layout 1 keeps `A JustPay product`.
- **The guest list is not read here**: the column heads, Social, the guest list and Region are Midcentury `[0]`, so the panel hides them
  at *Statement* (their copy stays in `c`). `sectionVm` still builds the guest-list keys for Midcentury at both designs; design 1 reads
  none. The panel at *Statement* lists Statement, Footer links, Button and Small print. **The `links` and `cta` hints for Midcentury now
  name both footers** (they print at both designs).
- **Live**: the links and the button are `<a>`s (`extLink` / `navHref`; no `href` on the canvas) with `.hv-focus`, and the root sets
  `--hvRing` to the cream. Tab order from the testimonials' button: the first column down, the second column down, the button.
- **Ink against the 1× exports** (2026-12-18): 768 and 390 agree row for row after seats of +1 (the name), −1 (the statement) and +1 (the
  small print) at 768 and none at 390; at 1440 (scanned at `deviceScaleFactor` 1440 / 1180, and at 4×) seats of 1.2 on the name, the
  statement and the small print leave the statement's second line, the copyright and the credit one row high. The 1440 links carry no seat: their rows read 61 / 103 /
  145 / 187 against the export's 62 / 104 / 146 / 188 at the frame's scale and 62.0 / 103.5 / 146.0 / 187.5 at 4×.
  The 768 and 390 credit ends at the column's edge where the export's runs 1 to 2 px past it (the import's text box is narrower than its
  string).
- **Caps at design 1** (`limits.mjs footer --themes=9 --designs=1`, no `--extra-lines` flag, then `--check`: 0 failing; `--seeds`: 0
  over, and again without `--designs`): `statement` **41** (43 / 43 / 41, its frame lines; `FLOOR_AT['footer.statement']` gives it the
  name's floor), link label **20** (22 / 37 / 20), `cta` **41** (49 / 81 / 41: one line), `copyright` **39** (173 / 85 / 39), the name
  (`IDENTITY_CHARS.footer.title`) **33** (73 / 74 / 33). Design 0's numbers are unchanged (the statement's unread 36 written out).
- **Emptied**: the statement, the links, the button and the small print each leave alone; the rule between the 1440 columns stands only
  while the right column holds something, the narrow rule only over the links or the button; the small-print rule and the credit always
  stand, and the height does not move (the block's minimum).
- **Proofs** (2026-12-18): the two-server digest moves only `cat=footer&arch=1&theme=9` (three widths, canvas and live; 1,470 renders a
  side); `inline-probe --cat footer` at 1440 and 768: PASS (11 slots hit, 0 off; the name and the credit unhit, as layout 1's);
  `focus-probe --prime`: 19 controls, 0 failing; `photo-probe` filled, `--blank` and `--drop`: PASS, no slot; no ledger row.
  Published heights 502.95 / 781 / 700.02, and at 1920 the band full-bleed with the 1440 stage centred. All nine controls follow by pointer
  and by Enter and land under the pinned bar; Space on them does nothing.
- **Session 13** (2026-12-18; the plan's *Settled in session 13*), section 12's carried items, **on the harness and in Preview, not the
  published tab**: the panel lists Statement, Footer links, Button and Small print alone; a web-address row is `https://` in a new tab
  with `rel="noopener noreferrer"`, a `mailto:` keeps its address, a refused address prints its label with no `href`; with the bio and
  pricing off the page the footer prints the six links that still have a target at its seeded height; the Guest list footer stands on
  such a page as layout 1's block (and with `&page=1` is byte-identical to no page). **A 33-character name with no typed small print
  grows the 390 footer to 711.02** (700.02 seeded): the derived `© 2026 <name>` is 40 characters, is not clamped, and wraps to two
  lines; nothing overflows.

## Headliner · layout 2 · *Statement* (2026-12-21; `plans/headliner/layout-2.md`, *Settled in section 12*)

Headliner's footer has two designs (`FOOTER_DESIGNS`, its plan's call 3): design 0, *Guest list*, is `HeadlinerFooter` (above), and **design 1,
*Statement***, which setup card 2 alone gives, is **`HeadlinerFooter2`**, dispatched at `Footer`'s head on `s.limeTree && s.headliner && s.v1`,
ahead of `HeadlinerFooter`'s `s.v0` line (hookless: no guest list, no state). Frames `208:12362` · `208:19734` · `208:24638`, **503 / 781.04 /
699.65** tall, all three under the Layout 2 masters, no node carrying a mode. `HL2_FOOTER` holds the per-width numbers; `footer` is in
`HL2_STAGES`, so **the root is the stage and pads nothing** (the wrapper pads the published surplus, `vm.pad`): at 1920 the band is full-bleed
and the stage the frame's 1440, 240 in from each side.

- **The picture**: the ink band (`#1E1E1E`, Scheme 7, confirmed by hex at all three widths; the footer's own design's seat through
  `seatScheme`, so `&page=` moves nothing), every ink and rule the frames' sand (`s.onScheme[1].bg`), the eye's glint cream (`s.onScheme[2].bg`).
  **The main block holds the frame's height as a minimum** (339.59 / 621.64 / 565.28; user call, 2026-12-21: its content is 204 / 446 / 374, so the
  768 and 390 frames stand 175 and 191 empty under the button, as Midcentury's). At 1440 two columns either side of a **2 px** sand rule: the
  left (736.81) the top row over the statement, pushed apart; the right (491.19) the links over the button, **at the block's top**. At 768 and 390
  one column, a 2 px rule between the statement and the links. Then a 2 px rule and the small print. **Every rule is a plain 2 px** (user call:
  the 390 frame's 1.761 is the import's scale), so the desktop canvas draws 2.44 frame px a rule.
- **The top row**: the name in Anton 28 / 25 / 18, tracked −0.5 %, upper-cased by CSS, then a 2 px sand rule at 60 % (120 / 108 / 78.37) on its
  line's middle; at the row's right end **the sand eye** (`HeadlinerEye`, the media's drawing, with `round`: the frame's round join on the lens and
  round caps on the glint; 110.4 / 99.35 / 72.91 wide in a 120 / 108 / 79.25 box, 14 / 12.6 / 9.25 from its top). **The eye is art** (user call,
  2026-12-21): no field hides it, `showBadge` stays `[0]` for Headliner, so a `hide` stored on the *Guest list* footer does not reach it. A long name
  first takes the rule's room (down to `HL2_FOOT_RULE_MIN`, 24), then wraps between words, fitted to its widest word (`vm.footerNameEms`).
  The 390 name is seated 1.5 lower (its ink against the export's).
- **The statement** (`statement`, now `in: { …, Headliner: [0, 1] }`; design 0 prints the tagline in the same key): Anton 70 / 61 / 44 at the
  frame's line heights (1.0 / 1.003 / 1.0: the 390 node states 100.7 %, but the frame lays its three lines on a 132 box, which its links' position proves), tracked −0.5 %, `pre-line` (a typed break is kept), fitted to its column by its widest word (`vm.footerWordEms`: `hl2WordEms` times
  **`HL2_FOOT_FIT` 1.03**; at 1 the desktop canvas broke a 41-letter run of `M`). Its seed is the frame's, `Let's make your night unforgettable.`,
  no typed break: two lines at 1440 and 768, three at 390.
- **The seeds**: `FOOTER2_HEADLINER` (`statement`, `cta`) in **`COPY2.footer`**, which section 12's step 1 made of `FOOTER2_SEEDS` (Paperback's
  and Midcentury's, above). The links' seed is layout 1's eight (`FOOTER_LINKS_HEADLINER`, `Shows` for the frame's `Shows/coverage`); the
  credit the shared **`A JustPay Product`**, the frame's.
- **The links**: `vm.footerCols`, two columns read down, Anton 16 / 14 / 11 tracked 2 / 2.1 / 2 %, rows 24 / 22 / 16.73 tall and 18 / 16.2 / 11.71
  apart, columns 64 / 57.6 / 41.74 apart, each `fit-content` of an equal share. The 768 second column stands 1.7 px left of the frame's (Figma's
  `Top Tracks` box is wider than the served Anton sets it).
- **The button**: `HeadlinerPill2`, orange (`s.onScheme[5].bg`) with black Anton (`HL2_INK`) 15 / 13 / 11 and the drawn `↗`, the box 46 / 41.38 /
  33.46 tall, `cta` seeded `Book now`, to `vm.bookTo`; **always drawn**, dropped when emptied, a long label wraps.
- **The small print**: the copyright and the credit (at 80 %) in Anton at **one size a width, 12 / 11 / 9** (user call: the narrow frames set the
  copyright a size under the credit in a line box of the same height), line heights 1.2 / 1.178 / 1.174, space-between.
- **The guest list is not read here**: the column heads, Social and the guest list are Headliner `[0]`; `sectionVm` still builds those keys at both
  designs, but **its `vm.footerWordEms` for layout 1's links is gated to `!foot2`**, or it would overwrite the statement's fit. The panel at
  *Statement* lists Statement, Footer links, Button and Small print. **The `cta` hint for Headliner now names both footers**, at every design.
- **Live**: the links and the button are `<a>`s (`extLink` / `navHref`; no `href` on the canvas) with `.hv-focus`, the root setting `--hvRing` to the
  sand; Tab from the testimonials' button runs the first column down, the second, then the button, each ringed in sand. Space on a link does not
  follow it.
- **Caps at design 1** (`limits.mjs footer --themes=7 --designs=1`, no `--extra-lines` flag; `FLOOR_AT['footer.statement']` gains Headliner `[1]`):
  `statement` **44** (46 / 48 / 44), link label **26** (30 / 48 / 26, one line), `cta` **53** (64 / 107 / 53), `copyright` **56** (238 / 119 / 56, beside the
  credit), the name (`IDENTITY_CHARS.footer.title`) **42** (88 / 99 / 42, two lines at 390). `--check`: 0 failing; `--seeds`: 0 over. Design 0's
  numbers are unchanged.
- **Proofs** (2026-12-21): the two-server digest against `e9d3ca9` moves only `cat=footer&arch=1&theme=7` (three widths, canvas and live; 1,470
  renders a side, the live pass rerun for themes 6 and 7 past font-load noise); `inline-probe --cat footer` at 1440 and 768: PASS (11 slots hit, 0
  off; the name and the credit unhit); `focus-probe --prime`: 19 controls, 0 failing; `photo-probe` and `photo-aspect`: PASS; no ledger row. Published
  heights 412.5 (1180) / 503.4 / 781 / 699.8, at 1920 the band full-bleed round the 1440 stage; all nine controls follow to their sections.

## Backline · layout 2 · *Statement* (2026-12-22; `plans/backline/layout-2.md`, *Settled in section 12*)

Backline's footer has two designs (`FOOTER_DESIGNS`, its plan's call 3): design 0, *Guest list*, is `BacklineFooter` (above), and **design 1, *Statement***,
which setup card 2 alone gives, is **`BacklineFooter2`**, dispatched at `Footer`'s head on `s.limeTree && s.backline && s.v1` (its one hook, the svg ids', is
its own; no guest list, no state). Frames `208:51680` · `208:50525` · `208:58639`, **517 / 781.04 / 699.65** tall. `BL2_FOOTER` holds the per-width numbers;
`footer` is in `BL2_STAGES`, and the root bleeds back through `vm.pad`, as the pass's other bands do.

- **The picture**: the dark olive band (Scheme 6, the design's own seat, on any page) under the torn seam (`vm.seamAbove`, `BL2_TEAR.footer`), grain `dark`, every ink and
  rule cream (`s.onScheme[5].bg`). The import is Midcentury's: at 1440 the top row over the statement, pushed apart, a dotted 1 px rule, and the links over
  the button at the block's top; at 768 and 390 one column with the rule between the statement and the links. Then a dotted rule and the small print. **The
  main block holds the frame's height as a minimum** (340.59 / 622.64 / 566.16; user call), so 194 and 213 stand empty under the button at 768 and 390. The 1440
  content starts 14 lower than the frame's padding says (its content frame stands at y 14): `top` is 70. Every rule is an svg line dashed `2 1` at 1 px (the
  390 frame's .88 is the import's scale); the vertical one hides while the right column is empty, the narrow one while there is neither link nor button.
- **The typewriter face is the wide one at every width** (the twelfth section of twelve): the statement's ink top in its box is 14.75 at 768 and 12.5 at 390 in the frame, 15 and 12.5
  in `TT2020 Base`, 12 and 10.5 in the narrow face. `display`'s gate names the footer at design 1; **design 0 keeps the narrow face**. The 390 name is seated 1.25 lower.
- **The top row**: the name (28 / 25 / 18), a 2 px rule at 60 % (120 / 108 / 78.37), and at the row's right end the ring stamp. A long name first takes the rule's
  room (down to `BL2_FOOT_RULE_MIN`, 24), then wraps beside the stamp, fitted to its longest unbroken run (`vm.footerNameEms`). With no stamp the name takes its room.
- **The stamp** is `BacklineNameStamp` (`backlineArt.jsx`), a third set of rings: box 108 / 97.19 / 72.2, turned **+10°**, each width stating its own radii, letter size
  and tracking, since the import stepped its type. Its words are **three fields of the footer's own** (user call), `stampLead` / `stampTail` / `stampNote`, seeded
  `Manchester` / `DJ · Selector` / `est. 21` in `FOOTER2_BACKLINE` and read through `vm.stamp`, which is null at design 0. An emptied word is not drawn; all three emptied, no stamp. There is no Show / Hide.
- **The statement** (`statement`, now `in: { …, Backline: [0, 1] }`): 48 / 45 / 33 in lower case by CSS, `pre-line`, held to the frame's 575 / 517.5 / 303.71, its own
  last full stop mustard at all three widths. It wraps at its size and shrinks for one long run alone (`vm.footerWordEms`, by `unbrokenRuns`, so Japanese wraps).
  **The `vm.footerWordEms` block for layout 1's name is gated to `!foot2`.**
- **The links** are layout 1's eight (`Shows` for the frame's `Shows/coverage`; user call), Archivo Condensed Bold 16 / 14 / 11, two columns read down, each `fit-content` of an equal
  share. **The button** is `BacklinePill2` in mustard with ink type, to `vm.bookTo` (the form, else the calendar, else pricing, else plain), dropped when emptied. **The small
  print** is one size a width, 12 / 11 / 8 (user call: the 768 frame sets the copyright at 10).
- **Live**: links and button carry `.hv-focus` and the root sets `--hvRing` to the cream.
- **Caps at design 1** (`limits.mjs footer --themes=8 --designs=1`; `FLOOR_AT['footer.statement']` gains Backline `[1]`): `statement` **41** (42 / 41 / 47), link label **22**
  (24 / 40 / 22), `cta` **43** (53 / 88 / 43), `copyright` **51** (193 / 96 / 51), the name **39** (79 / 79 / 39), the stamp **11 / 13 / 13**. Design 0's are unchanged.
- **Ledger**: `INLINE_OFF`'s three `Backline.1.footer.stamp*` rows; `focus-probe` boxes the three on the one disc.
- **Proofs** (2026-12-22): the two-server digest against `ec9d718` moves only `cat=footer&arch=1&theme=8` (three widths, canvas and live; 1,470 renders a side); `inline-probe --cat footer`: PASS
  (11 slots hit a width, 3 off); `focus-probe --prime`: 22 controls, 0 failing; `photo-probe` and `photo-aspect`: PASS. Published heights 517.3 (1920) / 517.6 / 781 / 699.7.

## Lattice · layout 2 · *Thin circle* (2026-12-28; `plans/lattice/layout-2.md`, *Settled in section 12*)

The footer's second design, which setup card 2 alone gives; the picker offers both on every page. `LatticeFooter2` / `LT2_FOOTER`, hookless, at `Footer`'s head on `s.limeTree && s.lattice && s.v1`, ahead of layout 1's line.
Frames `208:5305` · `208:10365` · `208:14216`, **504.3 / 781.04 / 700.09** tall. `footer` is in `LT2_STAGES`. No guest list, no socials, no state.

- **The picture**: a flat dark band on the footer's own seat, `[3, 8, 3]` (`#262626`, `#111111` at 768), on any page, straight under its neighbour, every ink and rule `#F2F2F2`. Midcentury's import: at 1440 the top row over the statement, pushed apart, a 1 px rule, and the links over
  the button at the block's top; at 768 and 390 one column with a rule between the statement and the links. Then a rule and the small print. **The main block holds the frame's height as a minimum** (340.59 / 621.64 / 566.16; user call), so 139, 220 and 238 px stand empty under the copy.
  The vertical rule hides while the right column is empty, the narrow one while there is neither link nor button.
- **The top row**: the name (20 / 20 / 17), a 2 px rule at 60 % (120 / 108 / 78.36), and at the row's right end **the thin circle**, empty, 100 px at 1440 and 67 at 390, **a grid of 12 x 7 dots at 768** (`LatticeDotGrid`; the frame's box cuts the seventh row, ours does not). A long name first takes the rule's room (down to
  `LT2_FOOT_RULE_MIN`, 24), then wraps beside the circle, fitted to its longest unbroken run (`vm.footerNameEms`).
- **Show / Hide** (user call): the Seal select, `showBadge` `in: { …, Lattice: [0, 1] }`, hides the circle and the dot grid; one stored value for both designs. Hidden, the name takes its room, and at 768 and 390 the row closes up while the band keeps its height.
- **The statement** (`statement`, now `Lattice: [0, 1]`; seeded `FOOTER2_LATTICE`): 39 / 34 / 25 in the wide Archivo, capitals by CSS, `pre-line`, held to 440 / 430 / 291.45 (**under** the frames' 447 / 446 at the wide two, because the stand-in face runs 2 to 3 % narrow and `NIGHT` would climb a line). It wraps at its size and shrinks for one long run
  alone (`vm.footerWordEms`, `FOOT2_EMS.Lattice`, by `unbrokenRuns`, so Japanese wraps). **Layout 1's `vm.footerWordEms` block is gated to `!foot2`.**
- **The links** are layout 1's eight (`Shows` for the frame's `Shows/coverage`), mono 16 / 14 / 11, two columns **read down**, where the *Dotted disc* grid reads across: the panel's hint names both. Each column is `fit-content` of an equal share.
- **The button** is the solid `LatticePill2` at 1440 and 390 and `LatticeBracket2` at 768, as the frames draw it, to `vm.bookTo` (the form, else the calendar, else pricing, else plain), dropped when emptied. **The small print** is 12 / 10 / 8, the credit flush right at every width.
- **Live**: links and button carry `.hv-focus` and the root sets `--hvRing` to the pale ink.
- **Caps at design 1** (`limits.mjs footer --themes=5 --designs=1`, no flags; `FLOOR_AT['footer.statement']` gains Lattice `[1]`): `statement` **44** (44 / 46 / 45), link label **17** (19 / 31 / 17), `cta` **37** (47 / 73 / 37), `copyright` **35** (141 / 76 / 35), the name **30** (85 / 75 / 30). Design 0's are unchanged.
- **Ledger**: none; the circle holds no words.
- **Proofs** (2026-12-28): the two-server digest against `1f8f649` moves only `cat=footer&arch=1&theme=5` (three widths, canvas and live; 1,470 renders a side); `inline-probe --cat footer`: PASS (11 slots hit a width, 0 off); `focus-probe --prime`: 20 controls, 0 failing; `photo-probe`: PASS. Published heights 504.2 (1920) / 504.5 / 781 / 699.7.
