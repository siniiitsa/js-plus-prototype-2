# The header's navigation — working notes

> **Reopened at desktop (sticky-nav ticket, 2026-12-08 / 09; `plans/sticky-nav.md`; the section *The desktop bar and the
> pinned bar* at the foot of this file).** Since then layouts 1–4 of all nine templates draw the Figma bar at desktop again:
> the links inline, the wordmark or globe, the centred name and Listen at layouts 2 and 3, the links capsule, and `navMode`'s
> default is *Minimal* at designs 1 and 2 again (Paperback's design 1 excepted since its layout-2 pass, 2026-12-14: *Follow my sections*, its
> own bar `PaperbackBar2`, `notes/templates.md` *Paperback · layout 2 · The header*; Midcentury's design 1 since its section 1, 2026-12-17:
> `MidcenturyBar2`, *Midcentury · layout 2 · The header*; Headliner's design 1 since its section 1, 2026-12-18: `HeadlinerBar2`, *Headliner ·
> layout 2*; and Paperback's design 2 since its layout 3's section 1, 2026-12-28, *Paperback · layout 3* below). **That reverses the superseding note below** wherever it says the bar is the
> hamburger and Book Now "at every width", and reverses its "no wordmark, no globe, no inline links, no centred name, no Listen,
> no links capsule" and the *no capsule ground* of 2026-11-13 (where the links are drawn). Tablet and phone keep the burger
> bar. The fits named below as **history** (`navFits`, `navNameFit`, JP-091, JP-101, JP-121) stay history: the new fits are new
> rules (`classicNavFit`, `centredNavFit`, `ownDeskFit`, `ownCentredFit`), not a revival.

> **Superseded in part (header-nav ticket, 2026-11-11; `plans/header-nav.md`).** Layouts 1–4 of every
> template no longer draw links, a wordmark or Listen in the bar: it is the hamburger and Book Now at
> every width, and the menu opens in flow above the hero (`HeaderRoot` / `MenuPanel`). So `navFits`,
> `navNameFit`, JP-091's name-gives-way fit, JP-101's and JP-121's narrow fits and the 768 fit-gating
> below are **history**: the code is gone. What still holds: anchors and `navHref()`, labels, `navMode`
> (its default is now *Follow my sections* at every layout; Minimal stays pickable) and Retro's layouts
> 5 and 6, which keep `NavLinks`.
>
> **Four exceptions: Backline's layout 1** (JP-193 · JP-194, 2026-11-30)**, Headliner's** (JP-200 · JP-201, 2026-12-01)**,
> Lattice's** (JP-237 · JP-238, 2026-12-03) **and Paperback's** (JP-230 · JP-231, 2026-12-04) draw the
> name's wordmark and, at desktop, the links inline again, with the menu button on the right wherever they are not. Their fits are
> `backlineNavFit` / `vm.blNav`, `headlinerNavFit` / `vm.hlNav`, `latticeNavFit` / `vm.ltNav` and `paperbackNavFit` / `vm.pbNav` (and **Midcentury's**, built so from its
> first session, 2026-12-11: `midcenturyNavFit` / `vm.mcNav`, the menu button right of Book now at 768 and 390, Book now kept at 390), new rules, not a revival of
> `navFits` (`notes/templates.md`, *Backline*, *Headliner*, *Lattice* and *Paperback*, *The header*). Their links go through `navHref()` and the same delegated listener as every other nav
> link. **Headliner's say `Shows`** for the map, in bar and menu on all its header layouts, **and so do Lattice's menu** (JP-249,
> 2026-12-03) **and Backline's bar and menu** (JP-193, QA round 4, 2026-12-04; its nine links all stay, user call) **and Paperback's, on every layout** (JP-230, 2026-12-04; nine links at 1440 where the frame
> draws five): `themedNavLabel` (`data.js`), which `vm.navLinks` and the footer's seeded links read. An artist's own label wins.

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **The header's nav scrolls, and the scroll lives outside `EncoreSection` — because it is an
  `href`.** The repertoire's layout-4 A–Z rail scrolls from *inside* the file, and the two do not
  contradict: the nav's target is a fragment, which cannot be followed in the popup, so it needs
  the delegated listener below; the rail holds the node itself on a callback ref and calls
  `scrollIntoView` on it, which needs nothing outside. `sectionVm` gives
  every section `vm.anchor = cat` (categories are unique per page, so `#repertoire` is a valid
  id), the section root applies it as `id` **only when `s.live`** — the editor document renders a
  dozen header previews and they would all claim `id="header"` — and one delegated `click`
  listener in `dressPublishedWindow` turns a fragment href into a `scrollIntoView`. A fragment can
  never be *followed* in the popup: `<base href>` pins it to the opener's URL, so the tab would
  reload the builder. On the canvas the links carry **no href at all** (not `#`, which would jump
  the builder to its own top); `navHref()` in `EncoreSection` is the whole of that gate.
  **`scrollToFragment` scrolls on the next animation frame, not in the click** (2026-11-13, the
  hamburger-overshoot ticket): a hamburger link closes the menu in the same click, and the open
  `MenuPanel` is an in-flow block above the hero, so a `scrollIntoView` measured before React commits
  the close lands the panel's height (414–620px by theme) past the heading. In Preview the nav's
  `menu.toggle` and the overlay's `onClick` run in one React dispatch. `preventDefault` and the target
  lookup stay synchronous, since the swallow must never wait.
  `navSections` is `{ cat, label }` and `vm.navLinks` is `{ label, to }` — key the map on `label`,
  because the label is what is distinct by construction in both modes; `to` is not promised to
  be (Minimal's old Shows and Book could land on one section, and today's three preference
  lists are disjoint only by their seeds). **The label is the visitor's
  word, not the editor's** (JP-033): `CATS[].nav` through `navLabel()` in `data.js` — About, Top
  Tracks, Media, Repertoire, Shows/Coverage, Pricing, Enquiries, Reviews, the eight every frame's
  footer draws and layouts 1 and 4's navs with it, plus **Availability** for the calendar, which is on the seeded page and in
  no frame's nav (user call, 2026-09-18: a ninth link over an unreachable section). `catName()`
  keeps every editor-side use, `FOOTER_TARGETS`' select included. One `navSectionsOf(cats)`
  builds the list for the editor, `PublishedPage`, the picker's `previewNav` and the harness, and
  `FOOTER_LINKS` seeds its labels from the same `navLabel()`, so a fresh page's two lists agree;
  the footer's rows are then the artist's to reword and the nav's are not. (Calendar layout 2's
  head once printed these labels as `vm.calFlow`; the link list was removed 2026-11-12.) **Minimal's triple is the frames' own** (JP-033, second pass): layouts 2
  and 3 draw Music / Gigs / About in Retro and Lime alike (and in Grunge's, Editorial's and Pop's), so
  `NAV_MINIMAL` is those three —
  Gigs on the map or the calendar, About on the bio, Book gone because its pill already stands
  beside the links — and **`navMode`'s default follows the layout** (`navModeDefault()` in
  `data.js`, JP-039 reopened, user call, 2026-09-23): Minimal at layouts 2 and 3 of every
  template (Pop's joined with its layout-2 and layout-3 passes, each once its frame was read),
  *Follow my sections* everywhere else, and in
  `EditPanel`'s fallback chain too, so the panel names what the canvas draws. A stored value
  always wins, so the seeded header is its frame's picture at all four layouts and moves with the
  layout until the artist picks. **At 768 the links are
  fit-gated in layouts 2 and 3, and folded everywhere else** (JP-039, user call, 2026-09-21).
  The 768 masters of layouts 2 and 3 draw Music / Gigs / About in the capsule, in Retro and
  Lime alike (and in Grunge's, Editorial's and Pop's two); those of layouts 1 and 4 hide all eight link nodes beside a burger. But `navLinks`
  is the artist's page, and the seeded eleven sections give nine — 576px of type at the master's
  own 16px, 720 with the capsule's eight 18px gaps, in a 708px bar that also seats the wordmark,
  Listen and the pill. So `sectionVm` sums the bar's one row at the master's own sizes — the
  capsule, the name, Listen and the pill, against 708 in layout 2 (the root's column since JP-038) and 684 in layout 3 — and
  **`vm.navFits`** is the answer: the links draw when it is true and `NavMenu`'s burger stands
  otherwise, in the same bordered capsule, which the 390 masters draw the burger in. Minimal's
  three fit under the seeded name (the wordmark is in the sum, so a long one can fold them too); *Follow my sections* on the seeded names fits up to four links in Retro
  layout 2, five in Retro layout 3, seven in Lime's layout 2 and six in its layout 3, eight in Grunge's layout 2 and seven in its
  layout 3, four in each of Editorial's layouts 2 and 3, and three in Pop's layout 2 and four in
  its layout 3 (it is the words' width that counts, not their number), so a page switched to *Follow my
  sections* is still the burger. It is a vm boolean
  because `EncoreSection` has no effect to measure with: Lime's sum is `navEms` /
  `navNameEms` / `navCtaEms` (Bebas, `bebasEms()`), Retro's is `antonEms()` in `data.js`, its
  0.02em tracking folded in (Grunge's arm is the same table at a tracking of 0, its mode stating
  none; Editorial's `navEms` family is `gloockEms()` × `faceK`, advances and kerning pairs read
  off the rendered DOM, and its layouts 2 and 3 take Grunge's arm — the same bar, the same fixed
  18 gaps — in Gloock (five links ran 697.4 in Noto and 791.9 in Gloock), layout 3's links at
  Label/SM where Grunge's are Label/MD, against 684; Pop's layout 2 takes it too, in `titanEms` × 0.98, against **656**, the frame's bar, inset 26 inside the 708 spread, and its layout 3 against layout 3's 684, Editorial's layout-3 bar box for box). It is set at tablet only — desktop never reads it and always draws
  the links — and is undefined, so the burger, at 390, on an empty nav and in layouts 1 and 4;
  layouts 5 and 6 draw `NavLinks`, which
  collapses to the burger below desktop (JP-250, 2026-12-10; before it the link row wrapped at 768).
  The harness takes `&nav=<n>` to shorten the page and walk the flip.
- **At desktop, layout 1's capsule gives the name away before the links** (JP-091, user call,
  2026-10-01, reversing "below the floor it wraps"). Under Lime, Grunge, Editorial and Pop the links
  take the room the wordmark and the pill leave, sized `100cqi / navEms` between their 12px floor
  (Grunge's row 16, faced to 12) and their cap. The name used to keep its size whatever it was,
  so a long one pushed the links below the floor and onto a second row: Editorial's nine Noto
  links needed 636px at 12, which left a name 6.75 em (Gloock's need 720, so since
  `plans/editorial/display-face.md` the seed itself takes the two-line branch below, at 16.8).
  Now the bar is a query container, and the name's room is the capsule's content box less the mark, the gaps, the pill (its label off
  `vm.navNameFit.pill`) and the links at their floor. In that room the name:
  - keeps its size while it fits on one line (`navNameFit.one`);
  - otherwise shrinks on one line;
  - once one line would put it below 20.1, the size at which two lines of 1.1 fit the pill's
    44.28, wraps between words, balanced, onto two lines at no more than that size
    (`navNameFit.two`, the best split's wider line);
  - takes whichever of those is larger, so the bar never grows;
  - never goes below the links' own floor. There its box grows past the room to the best split's
    wider line and the links wrap as before. Only a very long pill label, or one word too long
    for the room (a 34-letter word under Editorial in Noto), gets that far.

  **Under Pop the links' floor is 11 in this capsule, not 12** (JP-114 · JP-115, user call,
  2026-10-08, `plans/pop/qa-fixes.md`). It is the name's floor too. Pop's nine Titan links need
  746px at 12, which left the name 77: the seeded KAI MERCER took two lines at its own 16, and
  *Florence and the Machine*, *Maximilian Featherstonehaugh* and *Supercalifragilistic* reached the
  floor and wrapped *Reviews*. At 11 the room is 139. The seed sets on one line at 16, and every
  name in the long-name set holds the row at 1180–1920. A single word past about 12.5 Titan em
  (about 18 letters) still takes the last resort above. The lower floor is desktop's alone: the
  390 fit keeps 12. Pop's layout-4 capsule takes it too, with the name fit (below). **Editorial
  sits where Pop did**, named
  there and not changed: since the Gloock swap its nine links need 720 at 12, which leaves the
  name 70.9, and all four long names wrap *Reviews* at 1180–1920.

  At desktop this is design 0's alone (NavBar's `s.v0`), and Pop's design 3 (below). **Layout
  4's capsule** where it passes `links` (Grunge's and Editorial's) and **Retro's bar** (whose
  pill drops to a second row with a long name) keep their wrap, and are named in
  `plans/editorial/qa-fixes.md`'s JP-091 for their own tickets. Editorial's layout-4 seed wraps
  *Reviews* at 1180–1920 (Gloock, 718.8 at 12 in 680.5), named again by JP-127.

  **Pop's layout-4 capsule gives the name away too** (JP-127, user call, 2026-10-09,
  `plans/pop/layout-4-qa-fixes.md`; *reversing* JP-091's scope there and `plans/pop/layout-4.md`
  open question 10). It passes no `links`: its Label/SM 16 links a fixed 23 apart are the em
  reading (`navGapEm`'s 23/16 at `d === 3`) at the cap. Its mark, gaps and pill are layout 1's
  to the pixel, and its name is `s.labelLg` 20 under the same 18.45 cap, so NavBar's `floor` and
  `fit` take `s.v3` beside `s.v0`, behind `pop`, with the room's constants unchanged. The seeded
  nine needed 733.6 of 702.2 at 12, so *Reviews* sat alone on a second row (the bar held 60.64).
  At 11 they need 672.5: the seed holds one row at about 11.3 with KAI MERCER at 20 on one line,
  and every name in the long-name set holds the row at 1180–1920, *Florence and the Machine* at
  the 18.45 cap on two lines and *Supercalifragilistic* at 11.7 on one. On the 1088 editor canvas
  the seed's name takes two lines at about 11.5, and the long names still wrap there.
- **At 390 the name gives way to the pill, in layouts 1 and 4** (JP-101, user call, 2026-10-05,
  `plans/editorial/retest-qa-fixes.md`). The narrow capsule has no links, only the wordmark,
  the pill and the burger, and the name used to stay `nowrap` at a flat size, so a long one ran
  under the pill (the hero clips it, so nothing scrolled). Now its left half is the query
  container, and the name's room is up to the pill: the half plus the halves' gap, less the mark
  and its gap. In that room the name (a `narrow` fit in `Wordmark`):
  - keeps its size while one line fits;
  - otherwise wraps between words, balanced, onto two lines at the size the longer one fits
    (`navNameFit.two`), capped at its own size, and the bar grows by the line. The hero is a
    fixed `aspectRatio` with its content `space-between`, so the extra comes out of the empty
    middle, never the identity block;
  - below 12px (Grunge's nominal 16) takes a third line, its box being the room;
  - goes below that floor only for a word too wide for the room at the floor
    (`navNameFit.word`, the widest word), so no name reaches the pill or breaks inside a word.

  Its row is `flex: none`, because Editorial's seed already ran 2.8px past its half into the
  gap in Noto, which a shrinkable row would wrap. So `sectionVm` builds `navNameFit` for design 3
  too. Lime's, Grunge's and Pop's seeds keep their size and one line at 390 and 414. Editorial's
  layout-1 *Kai Mercer* wraps onto two lines at its 24.18 at 390 and 414, and at 21.62 at 360,
  since Gloock's needs about 143 of the 121 up to the pill (`plans/editorial/display-face.md`
  step 4, layout 1; in Noto it wrapped at 360 alone, having run 22.8px under the pill). Its
  layout-4 seed keeps one line at all three. Lime, Grunge, Editorial and Pop; 768 fits every name, and
  **Retro** (no ems table) and **Editorial's layout-3 centred name** (`HeaderV2`, its own span)
  are named in the entry, not fitted. Pop's layout-3 name is that span too (the block is shared);
  it ran under the 390 pill the same way until JP-121's retest fitted it (below).
- **Layout 2's 390 bar takes the same fit, between the burger and the pill** (JP-121, user call,
  2026-10-09, `plans/pop/layout-2-qa-fixes.md`), under Lime, Grunge and Pop. Its name is centred
  between two cells (`HeaderV1`'s `s.limeTree` row), and a long one used to run over the burger's
  capsule, whose cell could collapse, and push the pill off the page. At 390 both cells now hold
  their content (`minWidth: max-content`), so the name stays centred while it fits and slides
  toward the narrower side when not. Its room is the row less the capsule, the pill and the two
  gaps, with the row the query container at 390 as at desktop. In that room the name takes the
  `narrow` fit above: one line at its size, else two balanced lines, the 12 floor (Grunge's 16),
  a third line, then `word`. A wrapped name's box is the whole room, so its lines centre between
  the capsule and the pill. The pill's box is summed in the faces' ems (`navNameFit.pill`); under
  Grunge its 390 label is Anton at an unfaced 12.07, so the term divides `faceK` back out. So
  `sectionVm` builds `navNameFit` at design 1 too. Lime's and Grunge's smaller faces fit every
  reported name at 390 and 414 anyway, so only Pop moves there. **Editorial keeps its row**: the
  user accepted its layout-2 case as a remainder of JP-101 on 2026-10-07, and that call stands. So
  with *Featherstonehaugh* its pill still runs to 407 and its page scrolls sideways. Retro's bar
  was named, not fitted, until JP-137 (QA, 2026-10-15; the name at its cap of 22 beside the
  label *Book a Free Call* put the pill 18px off a 390 page): at 390 the name is now a
  `flex: 1 1 0` cell between the burger and the pill, centred and wrapping balanced, a word wider
  than the room breaking, the burger's capsule `flex: none` and the two spacers gone. No ems
  table, since Retro has no `navFace`; the seeded bar is the same to the pixel.
- **Layout 3's 390 bar takes it too** (JP-121's retest, user call, 2026-10-12,
  `plans/pop/retest-qa-fixes.md`), under Lime, Grunge and Pop: `HeaderV2`'s `s.limeTree` row,
  the same two pinned cells, the row the query container at 390, and the same `narrow` fit in
  the room the capsule, the pill (BookPill's box, its Label/SM label faced as `navFace` is, so
  no `faceK` term) and the two gaps leave. So `sectionVm` builds `navNameFit` at design 2 as well.
  **Pop's pill keeps the master's overrun**: its 390 master runs the pill 8.2 into the gap beside
  *Kai Mercer*, which kept the name centred, so the pill carries `marginLeft: -9px` (`allow`).
  Its cell's min-content counts the margin, and a cell wider than the pill never sees it, so at
  390, the master's width, the seed stands where it stood (digest 0) and a longer name stops 7
  short of the pill. At 360 the seed moves: it sat 7 under the pill there, and now stands 7 clear. Lime's and
  Grunge's pills fit their half, so their `allow` is 0. **Editorial keeps its row** here as at
  layout 2: named, not fitted, its pill overrunning freely. Retro's layout 3 fits by itself.
- **The name's character cap is the header's own** (`plans/char-limits.md`, session 1, user calls,
  2026-10-13). `FIELDS.header.title.chars` is measured over every seat the header prints the name
  in: the nav brand, the h1 and the layout-3 card name. Each may take one line more than its frame
  draws, and shrink to 75% of the seed's size (`FLOOR` / `EXTRA_LINES` in `scripts/limits.mjs`).
  So the fits above (`navNameFit`, JP-091's room, JP-101's narrow wrap, `vm.cardNameEms`) are what
  the cap is measured through, and they stay as the fallback. The caps run 10–31 by template and
  layout. The tightest are 11–12: Editorial's layouts 1 and 4 (Gloock), and Lime's and Pop's layout 4. Retro's layout 5 was held
  at the seed's 10, since its card covered the nav brand at 768; JP-138 put the card below the nav, and
  the measured 20 is written (`notes/templates.md`). EditPanel's Title box takes
  `fieldCap(title)`, not `identityCap`: a section that prints the name tighter clamps its own copy,
  and the seal's ring clamps its copy to its fit (`sealCap`, `notes/templates.md`).

## Keyboard (2026-12-07, the hamburger ticket)

On the published tab and in Preview (`s.live`) the header's menu is operable from the keyboard; on the canvas none of it
exists (no tab stop, no ARIA: the canvas is a picture).

- **The trigger is a `role="button"` span** with a name (`Open menu`), `aria-expanded`, `tabIndex 0`, Enter and Space on
  keydown (a span makes no click) and the `.hv-focus` ring (`index.css`; inline styles cannot state `:focus-visible`;
  `currentColor`, so the trigger carries its ink as `color`). One helper, `pressable()` in `EncoreSection.jsx`, builds it;
  `menuOpener` is used by `NavMenu` (Retro, Lime, Grunge, Editorial, Pop, and Retro's 5 and 6) and by the right-hand burgers
  of Headliner, Backline, Lattice and Paperback; `menuCloser` by the X of `MenuPanel`, `RightMenuRow` and `LatticeMenuRow`.
- **No effect in the file, so focus moves by callback ref and rAF.** The bar is hidden (`visibility` / `display: none`) while the
  panel stands, so its trigger cannot hold focus: the X takes it on mount (`focusOnMount`, a *stable* ref, so a re-render
  never steals it back), and closing by the X or Escape focuses the trigger on the next frame (`menu.close(true)`,
  `HeaderRoot`'s `triggerRef`), once React has shown the bar. Escape is a document listener held by a ref with a cleanup
  (`escapeCloses`, the gallery viewer's recipe), so it works with focus anywhere while the menu stands.
- **Escape stops at the menu.** Preview exits on a `window` listener, so the menu's handlers (`escapeCloses`, and the fixed
  panel's `onKeyDown` at Retro's 5 and 6) call `stopPropagation`, or one press closes both. The next Escape exits Preview.
- **The X says `aria-expanded="true"`** (and `aria-controls="encore-menu"` on layouts 1–4): the trigger is hidden while the
  panel stands, so the X is the only control that can say it.
- **The open menu's links and Book Now take the ring in the menu's ink** (`.hv-menu a:focus-visible`, `--menuInk` set on the
  panel's root). The browser's own ring, at the base layer's 50% tint, is thin and is lost on a blue ground. Links outside
  the menu, the desktop bar's inline ones included, keep it.
- **Book Now in the panel's top row closes the menu**, as the links below do (a wrapper's `onClick`, acting on an `<a>` alone).
- **The menu button comes before Book Now in the Tab order** (QA 1amvuf60zdn Lattice and 1amvuf60zdp Paperback, user
  calls, 2026-12-08, reversing 2026-12-07's *Tab order is the order drawn*). At layouts 1–4: closed, hamburger then Book
  Now; open, X, Book Now, the links. (Retro's 5 and 6 draw the button ahead of Book Now already; their fixed panel ends on
  Book Now, after the links.) Where the button is drawn on the right (Backline's, Headliner's, Lattice's and
  Paperback's layout 1) it **stays on the right** (JP-194, JP-201, JP-238, JP-231): the span stands ahead of the pill in the
  markup and takes `order: 1` (`HeadlinerBurger`, `PaperbackBurger`, and the X of `RightMenuRow` / `LatticeMenuRow`). So on
  those four the focus ring goes right, then left; that is accepted. Keep both halves: swapping the markup back breaks the
  order, dropping `order` moves the button. No positive `tabIndex`, which would jump ahead of Preview's own bar. At desktop
  the four draw their links inline and no button, so Tab goes the links, then Book Now.
- **No trap.** The panel is in flow above the hero: Tab walks it, then goes on into the page.
- **A link takes the destination's focus.** `scrollToFragment` (`EncoreBuilder.jsx`, Preview and the published tab) gives the
  target `tabindex="-1"` and no outline, and focuses it with `preventScroll`, in the same rAF as the scroll. It applies to
  every `#` link (Book Now, footer), and the next Tab continues from the section.
- Probe: `source/scripts` has no keyboard probe; the check is a puppeteer walk (Tab order, Enter, Space, Escape, X, a link,
  `document.activeElement` after each) in **Preview and the published tab**. The popup alone cannot see an Escape that also
  exits Preview. Wait about 2.5 s after a link before measuring: the smooth scroll is still short of the heading at 1.3 s.

## The desktop bar and the pinned bar (sticky-nav ticket, 2026-12-08 / 09; `plans/sticky-nav.md`)

User calls, 2026-12-08: the desktop bar matches Figma per layout; the bar sticks at all widths; everything sticks, all nine
templates and all layouts (Retro's 5 and 6 included); it sticks in the published tab and Preview only, never on the canvas.
**Reversed calls** (recorded here and in `plans/header-nav.md`): the burger-only bar; no wordmark, centred name or Listen; no
capsule ground (2026-11-13); and "the menu never covers the page" (the pinned drop-down does). The hero copy removed on
2026-11-11 (location, kicker, availability, subtitle, place card) **stays removed**. No Figma frame exists for any scrolled
state, nor, as read then, for layouts 2–4 of Lattice, Paperback, Headliner and Backline (Paperback's, Headliner's, Backline's and Lattice's layout-2 bars have since been fitted to their frames; the other bars are our design: `plans/sticky-nav.md`,
phases 3 and 4, *My calls*, still awaiting sign-off).

### The desktop bar

- **Where.** Desktop means the published tab and Preview at 1180 and up, and the canvas at its desktop width (a 1440 window's
  canvas is 1088, so Editorial draws the burger there; Pop's layout 2 too with nine links). Tablet and phone: burger and Book Now.
- **Two lists.** `vm.barLinks` is what the desktop bar draws and follows the *resolved* `navMode` (so `navModeDefault`'s
  *Minimal* at designs 1 and 2 on all nine templates, Paperback's design 1 excepted, is what the panel's *Menu style* select tells and what the bar draws).
  `vm.navLinks` is what the burger menus list and follows only a **stored** `navMode`, else every section: a phone menu keeps the
  full list on a page whose desktop bar is Music / Gigs / About. An unstored and a stored `minimal` look the same in the panel and
  differ in the burger menus. The *Menu style* hint says so. `EditPanel` stores a re-picked value (pointer-up and Enter / Space
  on the shown option), because Radix does not fire on re-picking the value it already shows.
- **`vm.navBar`** carries the fit and colours: header only, desktop, designs 0–3 (the newer four, and Midcentury, join at 1–3; their design 0 keeps
  `blNav` / `hlNav` / `ltNav` / `pbNav` / `mcNav`, which now read `barLinks`). Everywhere else it is absent and the bar is the burger bar.
  Classic five: `classicNavFit` (layouts 1 and 4) and `centredNavFit` (2 and 3). Newer four: both hand over to `ownDeskFit` /
  `ownCentredFit` (table `OWN_BAR`: each template's layout-1 measures and faces). `DeskBar` and `CentredBar` draw them; the newer four's
  rows are `LatticeBar`, `PaperbackBar`, `HeadlinerBar`, `BacklineBar` and `MidcenturyBar`, shared with the pinned bar.
- **The fit.** Links never wrap (Retro, Lime and Grunge hold two rows only while the web font is not in: `flexWrap` is a fallback).
  Layouts 1 and 4: gaps tighten (floor 14.76), then type, then the name shrinks or takes two lines inside the pill's height, then
  ends in `…`, then the burger. Layouts 2 and 3: type, then the name, then the burger; the name is centred while the two sides are
  equal. The last steps are decided in `sectionVm` against `pageW ?? 1180`, the rest in CSS. Nine links with a long name fall back
  to the burger (Editorial's the tight case: about 57px of room at 1180 on its layout 1).
- **Listen** is `cta2`, read at designs 1 and 2 of all nine templates and Retro's 4; emptied, it is not drawn. It does nothing on a
  page with no media player (as the bio's Listen).
- **The menu does not mount while the bar draws links.** `HeaderRoot` mounts no `MenuPanel` while any bar is inline; the burger
  and its panel are the narrow bar's and the fallback's. A menu left open at 768 is gone when the window goes back to desktop.

- **Retro's layouts 5 and 6 draw their links at desktop alone** (JP-250, user call, 2026-12-10, reversing the 2026-12-09
  sign-off of the wrapped bars **for tablet only**). Nine links took two or three rows at 768–1179 and made a pinned bar of
  147px (layout 5) and 116px (layout 6). `NavLinks` now returns `NavMenu` on `s.narrow`, not `s.mob`: layout 5's bar is burger,
  name, Listen, Book Now; layout 6's is name, burger, Book Now (it has never drawn a Listen). The hero opens `NavMenu`'s fixed
  panel and the pinned bar its drop-down, as at 390, and the tablet canvas changes with them. Layout 5's two-row desktop bar
  stays, by the same call.
- **No globe on Retro's layout 4** (JP-251, 2026-12-10). Frame `964:72511` holds one in `#111111` on the dark photograph,
  so none shows (`plans/retro/layout-4.md`). `vm.navBar.globe` is `'hidden'` there alone: `DeskBar` passes `ghost` to
  `Wordmark`, which keeps the mark's seat with `visibility: hidden`, so the name and rule stay where the frame has them.
  `StuckBar` turns it into `'none'`, no mark and no seat. Layout 1's frame draws its globe, and keeps it.

### The pinned bar

- **`StuckBar`** (exported from `EncoreSection.jsx`; `PinnedOwnRow`, `PinnedCentred`, `pinCapsuleBox`, `pinDismisses`, the heroes'
  `HeaderV4Bar` / `HeaderV5Bar`, `MenuLinks` and `navBarPill` are shared with the hero bars) is a **separate page-level bar**, not a
  sticky child of the header, because the heroes clip and a sticky child would release at the header's end. It reuses
  `BookPill`, the wordmarks, `ListenLink`, `navHref` and the menu's colours and link styles. **No effect in the file.**
- **`PinnedNav`** (`EncoreBuilder.jsx`) is the host: `PublishedPage`'s first child, `position: sticky; top: 0; height: 0;
  zIndex: 50`, the bar absolute inside it; `data-pin`. It owns the `IntersectionObserver`, `shown` and the drop-down's max height.
  Keeping that state there means a scroll never re-runs `sectionVm` for the page. `PublishedPage` builds the header's view-model
  once for both bars and **always wraps the page in a div keyed `flat` / `zoomed`** (the key remounts on a width change; without
  it a desktop-to-narrow resize restyled the sections in place and Pop's layout-4 calendar came out 66px taller at 390).
- **The sentinel** is `HeaderRoot`'s `data-pin-sentinel` (`PIN_AFTER`, `s.live` only, including Retro's layouts 5 and 6): a
  zero-height relative box with an absolute child as tall as the hero's bar's foot. Its heights are a measured table, not read off
  the bar: with the seeds the bar appears 1–52px after the hero's has left (median 12); Retro's 5 and 6 wrap with the content
  (at desktop, and at 390 under a long name), so there it can be early or late. Their tablet figure is the burger bar's (122
  measured, 132 written, JP-250). It does not change any header element's top or height.
- **The observer** comes from the sentinel's own window (`ownerDocument.defaultView`), not the builder's: the published tab is a
  popup. **It re-subscribes each time the page renders** (`[s]`); subscribing on mount alone left it watching a detached sentinel
  after republishing Retro's 5 or 6, or switching theme away and back. A hidden builder tab needs neither `flushSync` nor a DOM
  toggle (measured, 5.5 minutes hidden, Chrome for Testing).
- **Hidden state:** `visibility: hidden` and `inert`; shown it fades and slides in (`.pin-in`, `index.css`, off under reduced
  motion). Its `<nav>` is labelled `Pinned section links`. Keyboard users reach it only by tabbing back to the start of the page.
- **Each width mirrors the hero bar** (Retro's layout 5 pins two rows, 117px, at 1440; below desktop 5 and 6 pin a burger bar).
  Looks (`vm.stuck`): layouts 1 and 4 the floating capsule, solid with a soft shadow (Retro takes the menu's dark; Pop drops the
  glass); layouts 2 and 3 a full-width solid band in the section's ground, hairline and shadow below, the same capsule, name and pill;
  the newer four's layout 1 their own bar row on a solid band. Where there is a burger the drop-down is absolute under the bar, a
  rounded card under a capsule and a full-width sheet under a band, in the hero menu's colours, scrolling inside the screen when too
  tall; the burger glyph turns to an X while it is open. **Escape closes only it** (capture phase, `stopPropagation`: Preview's
  `window` listener exits Preview, and the hero's menu is separate); a link or an outside press closes it, and hiding the bar resets it.
- **Never mount `NavMenu`'s fixed-panel arm inside the pinned bar**, and no `transform` or `backdrop-filter` on an ancestor of a
  `position: fixed` box. The gallery's layout-3 viewer (fixed, z 100) covers the bar in Preview; in the published tab its
  `overflow: hidden` on `<body>` releases the bar while it is open (it is under the scrim anyway).
- **Any `requestAnimationFrame` in the pinned bar comes from the node's own window.** The hero menu's `HeaderRoot` and
  `NavMenu` still wait on the builder window's: **a bug older than this branch**, Escape on the hero's own menu drops focus to
  `<body>` in the published tab whenever the builder tab is hidden. Not changed.

### Offsets

`PinnedNav` measures the bar's own box (its first element child, so the entrance slide does not move it), hidden or shown, and sets
`scroll-padding-top` on the **scroll port** (`scrollPortOf`: the first `overflow-y: auto | scroll` ancestor below `body`, else
`<html>`), in the port's px (rect width / `offsetWidth` for Preview's scaled tablet and mobile frames), and `--pin-top` on the
page's wrapper: `(height + PIN_GAP 12) / zoom`. A link, Book Now, the footer's links and the repertoire's letter jump therefore land
under the bar, and `PreviewOverlay`'s open-on-section subtracts the scroller's `scroll-padding-top`. **`vm.stickTop`** is
`var(--pin-top, 0px)` when live and `0` on the canvas, the thumbnails and the harness; `EncoreSection` reads it at the four sticky
boxes (the A–Z rail, both bodies; the form's layout-2 and layout-3 cards) and `arrangeRows` at the composed cell (dormant). It is a
custom property, not a vm key, because the bar's height is measured and a vm key would rebuild the page's view-models on every font
arrival or resize; with no header it falls back to 0. The capsule's 8px top inset counts, so the padding is the capsule's foot.

**The bar's own controls cancel that padding** (JP-252, 2026-12-10). They stand inside the padded band and, being sticky, never
leave it, so Chrome re-centred the page on every Tab (`scrollY` 1000 → 600 → 200 → 0, published tab and Preview). `PinnedNav`
also sets `--pin-h` (the bar's height / `zoom`) on the page's wrapper, and `index.css` gives `[data-pin-face] *` a
`scroll-margin-top` of minus that and a `scroll-margin-bottom` of it. The padding stays, so link landing, the A–Z rail, Preview's
open-on-section and the form's first-error focus are unchanged. Removing the padding on `focusin` instead does not work: Chrome
scrolls first. The drop-down stands below the face, outside the rule, and needs none (Tab and Shift+Tab through it hold the page
at 768 and 1179). **Tab past the bar's last control goes to the hero's bar at the top of the page**, the pinned bar being the
page's first node: accepted (user, 2026-12-10); on a burger bar of two controls that is the third Tab. Safari and Firefox are
not tested.

### Verifying

`scripts/page-check.mjs` finds the burger by `role="button"` named *Open menu*, inside `#header`; the pinned bar sits
outside `#header` in `[data-pin]`. Preview's harness page takes `&stuck=1` (the pinned bar, shown) and `&stuck=open` (its drop-down open).
Probe traps: observer callbacks can take over a second after a big jump; wait about 1.5 s, or poll. At a scaled Preview frame scroll
offsets and rects differ by the scale. Not tested: Safari, Firefox, a real touch device, a screen reader.

## Paperback · layout 3 (section 1, 2026-12-28; `plans/paperback/layout-3.md` call 5 and section 1's calls 1 and 2)

- **The bar is the frame's white capsule** in a 3 px ink keyline, standing on the photo card: `PaperbackBar3` round `PaperbackBar2`'s row, so the name, every section link inline at desktop, Book now, and the `Menu` pill at 768 and 390 or where the links do not fit. 390 keeps Book now; 768 draws `Menu` where its frame draws three links.
- **The fit is `paperback3NavFit`** (`data.js`, over `PB3_NAV`; the steps are `paperbackPlainFit`'s, which layout 2's fit uses too) → **`vm.pb3Nav`**, which also turns `centredNavFit` off. Nine links stand at the frame's gap at 1440. `navModeDefault` is *Follow my sections* at Paperback's design 2.
- **The open menu** is `PaperbackMenu3`, returned at the head of `MenuPanel`: in flow, the capsule in the seat it has in the hero with `Close` for `Menu`, the links as white keylined pills, on the lilac and the mirrored wave. Escape closes it and returns the focus.
- **The pinned bar** is `PinnedPaperback3`: the same capsule 8 px from the top, no band behind it, its drop-down a white card in the same keyline (`vm.stuck` white and ink). It appears past `PIN_AFTER_PB3` (96 / 102 / 79), the sentinel standing at the root's top.

## Midcentury · layout 2 (section 1, 2026-12-17; `plans/midcentury/layout-2.md` call 4 A)

- **The bar is the frame's at layout 2 alone**: `MidcenturyBar2` (`EncoreSection.jsx`), the name in League Spartan with no mark, one link a
  section inline at desktop, an outlined `Book now →`, and below desktop (or where the links do not fit) an outlined **`Menu`** text box on
  the right, after Book now and ahead of it in the markup, so Tab reaches it first. Layouts 3 and 4 keep `OWN_BAR.Midcentury`.
- **The fit is `midcentury2NavFit`** (`data.js`, over `MC2_NAV`; `paperback2NavFit`'s shape) → **`vm.mc2Nav`** `{ inline, links, gap, clear,
  pillGap, mark }`. Links are inline at desktop alone, while name + links + Book now fit the frame's 1342 at a gap no tighter than 16; the
  name sets down to a floor and is then cut. `sectionVm` keeps `centredNavFit` off the design (`!vm.mc2Nav`, beside `!vm.pb2Nav`), and
  `barIsInline` reads `s.mc2Nav?.inline`. `MC2_MENU` (`'Menu'`) is declared in both files: change one, change both.
- **Labels are `themedNavLabel`'s**: `Shows` for the map, and `Top Tracks`, where the frame's own selection reads `Tracks` (not followed; the
  frame's five-of-nine at 1440 and three at 768 are not followed either: one link a section, call 4 A).
- **390 keeps Book now** (the frame draws the name and `Menu` alone), at the Menu box's height, 31.42.
- **The open menu** is `MenuPanel`'s right-hand row: Book now and a `Close` box standing exactly where the Menu box stood, the links in
  `MenuLinks`' Midcentury arm at the frame's gutter. Escape closes it and focus returns to `Menu` (the shared seam).
- **The pinned bar** redraws `MidcenturyBar2` on the sand band with a hairline (`vm.stuck` `{ band, fill, line }`); where it has the Menu box,
  the box reads `Close` while the drop-down is open. The sentinel's height is `PIN_AFTER_MC2` (76 / 80 / 62, the bar's own foot), so the
  pinned bar shows within 5 px of the hero's bar leaving the screen.

## Headliner · layout 2 (section 1, 2026-12-18; `plans/headliner/layout-2.md` call 4)

- **The bar is the frame's at layout 2 alone**: `HeadlinerBar2` (`EncoreSection.jsx`), the name in Anton with no red square, one link a section
  inline at desktop, a solid black `Book now ↗`, and below desktop (or where the links do not fit) an outlined **`Menu`** box on the right,
  ahead of Book now in the markup, so Tab reaches it first. Layouts 3 and 4 keep `OWN_BAR.Headliner`.
- **The fit is `headliner2NavFit`** (`data.js`, over `HL2_NAV`; `midcentury2NavFit`'s shape) → **`vm.hl2Nav`**. Links are inline while name + links +
  Book now fit the frame's 1352 at a gap no tighter than 18; the name sets down to a floor and is then cut. `sectionVm` keeps `centredNavFit` off the
  design (`!vm.hl2Nav`), and `barIsInline` reads `s.hl2Nav?.inline`. `HL2_MENU` is declared in both files: change one, change both.
- **Labels**: `Shows` for the map, `Top Tracks` where the frame reads `Tracks`; one link a section, not the frame's five and three. **390 keeps
  Book now** at the Menu box's height (31.36), and the 768 Menu takes Book now's (39.58): each frame draws one of the two.
- **The open menu** (user call, 2026-12-18; no frame draws it) is `MenuPanel`'s right-hand row on the amber: Book now, and a `Close` box exactly in the Menu box's
  seat (the same width, so neither moves), then `MenuLinks`' Headliner arm at `s.v1`: black Anton capitals.
- **The pinned bar** redraws `HeadlinerBar2` on the amber band. Its drop-down stands at the bar's own gutter (a share of the width, in `StuckBar`),
  not the page's `s.padX`, which is 10 at 390 and would stand the links left of the wordmark. The sentinel's height is `PIN_AFTER_HL2` (74 / 78 / 62).
- **Seen and left: the pinned bar can stay up at the top of the page, on every template.** `PinnedNav`'s observer reads the **first** entry of a batch
  (`([entry]) =>`). When a re-render and a jump to the top land in one frame the batch is `out, in`, so the stale one wins until the next scroll past
  the hero. Measured by resizing and scrolling to 0 in one tick: 8 of 30 here, and 7 of 30 for Headliner and 4 of 30 for Paperback on `26dace6`,
  before this section. The fix is to read the last entry (`entries.at(-1)`).

## Lattice · layout 2 (section 1, 2026-12-23; `plans/lattice/layout-2.md` call 4)

- **The bar is the frame's at layout 2 alone**: `LatticeBar2` (`EncoreSection.jsx`), the name alone as the wordmark (no nine-dot mark, no rule), one link a section inline at desktop, a solid pale
  `Book now →`, and below desktop (or where the links do not fit) an outlined **`Menu`** box on the right, ahead of Book now in the markup, so Tab reaches it first. Layouts 3 and 4 keep `OWN_BAR.Lattice`.
- **The fit is `lattice2NavFit`** (`data.js`, over `LT2_NAV`; `backline2NavFit`'s shape) → **`vm.lt2Nav`**, set while `LT2_STAGES` holds `'header'`. The nine seeded links stand at the frame's gap, 28. A 43-letter name puts
  them behind `Menu`; on a phone a long name is cut with `…`. `LT2_MENU` is declared in both files, and Book now's arrow box in `LT2_NAV` and `LT2_HERO`: change one, change both.
- **390 keeps Book now**, where its frame draws `Menu` alone, at the Menu box's height (27.76); the 768 Menu takes Book now's (39.59), where its frame draws none.
- **The open menu** (user call, 2026-12-23; no frame draws it) is `MenuPanel`'s right-hand row on the header's teal: Book now, a `Close` box in the Menu box's seat, then `MenuLinks`' Lattice layout-2 arm, near-black Azeret
  Mono capitals, 18 apart on the bar's gutter. `Close` is one 0.7em cell longer than `Menu`, so half a cell comes off each side and Book now does not move.
- **The pinned bar** redraws `LatticeBar2` on a flat teal band (`PinnedOwnRow`'s `s.lattice && s.v1` arm, ahead of layout 1's). Its drop-down stands at the bar's own gutter. The sentinel's height is `PIN_AFTER_LT2` (74 / 78 / 58).

## Backline · layout 2 (section 1, 2026-12-22; `plans/backline/layout-2.md` call 4)

- **The bar is the frame's at layout 2 alone**: `BacklineBar2` (`EncoreSection.jsx`), the name as `BacklineWordmark` with its dot in the ink, one link
  a section inline at desktop, a solid ink `Book now →`, and below desktop (or where the links do not fit) an outlined **`Menu`** box on the right, ahead of
  Book now in the markup, so Tab reaches it first. Layouts 3 and 4 keep `OWN_BAR.Backline`.
- **The fit is `backline2NavFit`** (`data.js`, over `BL2_NAV`; `headliner2NavFit`'s shape) → **`vm.bl2Nav`**. The nine seeded links stand at the frame's own gap,
  28; a longer name closes it to 18, then sets down to 18 px, and then the links go behind `Menu`. `sectionVm` keeps `centredNavFit` off the design
  (`!vm.bl2Nav`), and `barIsInline` reads `s.bl2Nav?.inline`. `BL2_MENU` is declared in both files: change one, change both.
- **390 keeps Book now**, where its frame draws `Menu` alone, at the Menu box's height (27.44); the 768 Menu takes Book now's (39.59), where its frame draws none.
- **The open menu** (user call, 2026-12-22; no frame draws it) is `MenuPanel`'s right-hand row on the khaki **with the band's grain**: Book now, a `Close` box in the
  Menu box's seat, then `MenuLinks`' Backline arm, lower-case typewriter in ink. The grain is a `z-index: -1` child of the panel, which is a stacking context.
- **The pinned bar** redraws `BacklineBar2` on a flat khaki band, with no grain, as layout 1's has none. Its drop-down stands at the bar's own gutter. The sentinel's height is
  `PIN_AFTER_BL2` (74 / 78 / 58).
