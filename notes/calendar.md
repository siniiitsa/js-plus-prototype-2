# The booking calendar — working notes

> **Layout 3 was removed 2026-11-13** (user call, every template). The picker offers layouts 1, 2 and 4
> (`layoutChoices`; `CATS.calendar.n` 4, the layout-5 duplicate of layout 1 gone). `designOf()` in
> `data.js` folds a stored `arch` 2 onto layout 1, so setup card 3 and any stored draft render
> layout 1, and the picker highlights it. **Paperback alone has it back since 2026-12-28** (`CAL_LAYOUT_3`,
> `plans/paperback/layout-3.md`: a placeholder until that pass's section 4), so what follows is live there. Under the other nine, everything below that describes layout 3 (the arrows, the
> `mAt` / `at` rule, the composed sticky column, its inline-edit sections, `HEADING_3`, `heading` /
> `prompt` `chars` slots) is **unreachable history**, left in the code as Video's holes are.

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **The booking calendar navigates and picks, in the published tab only.** It was the last §10.2
  section that was entirely a picture — arrows and day cells with a pointer cursor and no handler
  in either mode, over three constants and a sentence. The whole section is built from **one
  date** now: `FIELDS.calendar.open` is the month the grid opens on *and* the day it opens picked,
  and a field that is empty, half-typed or impossible (31 June) parses to null and falls back to
  `CAL_OPEN`, so the calendar can never open on a month the artist did not choose. `booked` is
  the dates they are taken on and `time` the hour the foot line names; an emptied `time` drops
  its clause rather than printing a trailing " at ", the Soundcloud rule.
  **All the date maths lives in `data.js` and `sectionVm`**, never in `EncoreSection`: every sum
  goes through `Date.UTC` (a local-time `Date` names the wrong weekday west of Greenwich), and
  `vm.calMonths` resolves the whole `CAL_SPAN` window — label, cells, booked flags and **one
  composed enquiry line per cell** — so the section looks a line up rather than working a date
  out, the way it draws the pin `sectionVm` paired with a gig. Nothing on the canvas reads the
  clock: the canvas opens on the artist's date, not on today, or its picture would drift off the
  reference frame's June overnight. **The published tab knows what day it is** (F20), and so
  do `BookedField` (below), which pages the published window and nothing else, and
  `SlotsField`'s past-date line (JP-123, below):
  `PublishedPage` reads today once, in UTC, and passes it to `sectionVm` as the ISO `today`,
  which is honoured only when `live`. With it, a day or slot before today carries **`dead`**
  beside `booked` — `EncoreSection`'s one `blocked()` test, so the two behave identically in all
  four layouts: no handler, no enquiry line, never the pick, and the booked look **without the
  strike** (Lime's layout 2 — and Grunge's, Editorial's and Pop's, which widen its block — dims a
  past row to .38 like a booked one since JP-123, user call, 2026-10-09, reversing 2026-09-17's
  full ink, made while its seeded slots had no editor and were all past; Lime's
  layout-4 exception went with JP-052; except layout 3 on every template, whose legend names the
  booked fill *Booked*, so a past day there is the *free* dot at .38, booked or not, lest the
  month before today read as taken — JP-064, user call, 2026-09-28) — a cued `open` in the past cues nothing and the foot prints `vm.calPrompt`, and a
  past `open` month gives way to today's as the first month, `CAL_SPAN` counting from there
  (`max(open, today)`, `calStart()` in `data.js`, which `BookedField` shares so the artist
  can block every day a visitor can pick; it fades the days before today and takes no click on
  them unless they are already blocked). So the published first paint is the canvas's picture only while `open`
  is today or later: a named, accepted diff. The harness takes `&today=` (opt-in, so a `live=1`
  digest never moves with the date). The arrows **stop** at both ends of the window, **dimmed** (JP-152,
  user call, 2026-10-19, reversing the media player's wrap, whose reason was a first month
  opening on a dead-looking arrow: the dim is now the end being signalled, which is what the
  tester asked for). The arrow that cannot go further has **no handler** — `step(dir)` is
  `undefined` at the end in its direction — and each draw (Retro's `nav`, the Lime-family disc,
  layout 3's two) adds `opacity: s.live && !onClick ? 0.38 : undefined`, so the cursor, read off
  the handler as `Pager`'s rule has it, drops for free. **Live only: a named canvas/live diff.**
  The canvas is pinned to month 0 and keeps both arrows solid, while the published opening
  month's ‹ is dimmed (the same kind of diff as the foot's Book pill and the empty prompt).
  **`mi` is clamped at the write** (`setMi(v => clampMo(v + dir))`), not only on the read, so it
  can never run past an end and need two clicks back; the read clamp stays as a guard. A
  one-month window would dim both arrows, with no special case. The pick is an ISO date
  searched through the whole window, so it survives the far end and back. Every other pager
  still wraps (the media player, gallery, map, testimonials and the wizard's *Package ›*): a
  dated window has real ends, a carousel does not, and that call was not put again. **The
  editor's `BookedField` picker follows**: the end's button is `disabled` (opacity .4,
  `cursor: default`, as its own past-day cells) and `mi` clamps at the write there too, to
  `CAL_SPAN - 1` whatever `start` is, so changing `open` while at an end cannot leave it out of
  range. `sel` is an
  **ISO date, not an index**, because it must survive the month turning, and the **empty string is
  this section's `-1`**: nothing chosen, so `vm.calPick` renders and the published first paint is
  the canvas's picture by construction, the clock aside. Blocking the *cued* day cues nothing (`vm.calPick` is
  `''`) and the foot prints `vm.calPrompt`, rather than sliding the pick to the day after — the
  artist blocked it. A booked day is muted, struck through and handlerless (under Lime it is
  dimmed to .38 with no strike, its frame's own state, and Grunge's, Editorial's and Pop's layout 1
  share it), which is a **content** state and not a
  live one, so it renders on the canvas too; the seed blocks nothing, which is
  what keeps the reference picture. Two **intended diffs from the frame**: under Retro the
  foot row gains the Book pill on `vm.calBookTo` — `bookTo` minus `calendar` itself, the tier
  pills' rule, since `CTA_TARGETS.book` ends here — which is what turned `cta` from a field that
  edited nothing into a control (under Lime, Grunge, Editorial and Pop the line is the link
  instead, below, JP-088), and `para` went with `DEFS.calPara` because it rendered in neither layout; and a
  month needing six rows grows one where June needs five, the grid never being padded to 35.
  **Only the grid grows: the photo half is pinned to the five-row height** (2026-11-16, tester report: the
  photo went 486 → 552 → 486 px paging Dec 2026 → Jan → Feb 2027). At desktop it is `u(525.97)`, which is
  what a five-row grid stands (the 768 master's `526px`), `alignSelf: start`; Retro's stack of prints takes `551.22` (its measured five-row grid; the 768 master's 553.398 stays narrow), so the photograph and its crop
  are one size in a four-, five- or six-row month; a six-row month leaves 66px of panel ground under it, a
  four-row one leaves the panel at the photo's height. The panel as a whole still grows, and the foot with it.
  The unreachable fallthrough after layout 4 still draws the hardcoded `CITIES` and reads
  none of this.
  **Everything in this paragraph from "The arrows **stop**" on is layout 1's**, except that its
  arrows, its `sel` and its blocked cue are layout 3's as well (below). Layout 2 is a
  bold list of named slots — `c.slots`, maintained by `SlotsField` (JP-052) and resolved by
  the `songs` rule onto `vm.calSlots`. Its seed is **not four dates**: `CAL_SLOTS` is four day
  offsets (`CAL_SLOTS`, dated by `slotDate()` in `data.js`) from `open` on the canvas and in the editor — which
  reproduces the frame's Jun 12 / 14 / 20 / Jul 05 from `CAL_OPEN` — and from
  `max(open, today)` by day on the published page, layout 1's F20 diff, so a published page is
  never all past. **A seeded row keeps its offset when it is edited** (JP-123, user call,
  2026-10-09, reversing JP-052's "`slotsVal` writes the canvas's dates out on the first edit",
  which froze a published list in 2025 on the first keystroke of a kind or a price): `slotsVal`
  hands `SlotsField` `CAL_SLOTS` itself, so the rewrite stores `{ after, kind, price }`, and
  `slotDate()` dates a row for `sectionVm` and the panel alike — a typed `date` wins, else
  `after` days from the base, else none. An emptied date box gives the count back; a row the
  artist adds has no `after` and is dated by hand. `after` is in `SLOT_KEYS`, so a seeded row
  whose kind and price are emptied keeps its date. The panel's box shows an offset row's
  canvas date with a line saying it counts from today on the published page once `open` has
  passed (while the box has focus it shows its own value, so a cleared or half-typed segment,
  which a native date box reports as `''`, is not refilled under the artist's typing), and a
  typed date before today warns under its row ("This date has passed, so
  visitors can't pick it."), derived from the stored value and held while the box has focus
  (`UrlInput`'s rule) — `SlotsField` reads the clock once per mount, `BookedField`'s rule. It has no month,
  so no arrows and no `mi`. Everything else it shares whole:
  `sel` is the same ISO date, `open` cues the same day (slot one *is* `CAL_OPEN`, so the
  seeded page opens on the frame's picture), `booked` kills a row there as it strikes a cell
  here (under Lime, Grunge, Editorial and Pop the row is dimmed to .38 with no strike, the same state their cells take), the foot prints the slot's own short line — `vm.calSlots[].line`, "Thursday evening
  selected", composed from the weekday and the slot's `kind` — or the same `calPrompt`, and the
  pill takes the same `calBookTo` under its own label, `slotCta` ("Start Enquiry"; the frame's
  "Star Enquiry" read as a typo), chip, line and pill on one row at every width. Under Lime, Grunge,
  Editorial and Pop that is true again since JP-100 (user call, 2026-10-01): their `s.limeTree` foot
  stacked the pill at 390, a fit slip off Retro's pre-QA foot. At 390 their chip and line are a
  group that wraps, and the line's minimum is its widest word (`break-word`, not `anywhere`, which
  would make it one glyph). So the line stands beside the chip wherever that word fits, and drops
  under it otherwise. That is Lime's and Grunge's seed beside it (80 / 89 of room for *Thursday*'s
  58), and Editorial's and Pop's under it (Editorial's Gloock pill is 215.2 to the frame's 184,
  leaving 30, so its line takes three lines and the foot is 117.5 against the master's 84; Noto's
  pill was 198, leaving 47; Pop's Titan pill is 201 to the frame's 190, leaving 44, so its 390 foot is 98 on a picked day
  against the master's 104, whose line is squeezed to 54 and breaks inside *Thursday*). A
  `maxWidth: 100%` clamps that minimum, so a long word in the prompt still breaks inside the cell.
  The foot wraps by the same rule: the group's minimum is its own min-content, so a typed `slotCta`
  long enough to leave the line less than its widest word drops the pill under the group.
  Retro's foot never wraps: at 360 it breaks *Thursday* inside itself, as it always has. (Pop's
  layout 2 drew Retro's body until its layout-2 pass widened the Lime block to it, 2026-10-05.)
  **Its head is the heading alone** (user call, 2026-11-12, every template): the artist's name
  (`s.brand`) at the top left and the stacked *● Availability / Pricing / Enquiries* link list
  (`vm.calFlow`, deleted) at the top right were removed, and with them the row that held them and
  the 28px gap under it, so the heading is the head's first child. `IDENTITY_CHARS.calendar.title`
  went too: the layout prints no name. `heading`, which once headed only the unreachable fallthrough,
  heads it; `image` does not reach it at all.
  **Layout 3 pages the same window** (JP-063, user call, 2026-09-28). Its frames draw no month
  arrows, and the fit's month 0 left a visitor on 28 September three pickable days. So a pair
  of arrows follows the month name on its own line, on both surfaces. Each is the template's own
  free dot a size down (24, so the pair does not read as two more days and fits inside the
  month's line box) round layout 1's arrow glyph. They step layout 1's `mi`: live only, with no
  cursor on the canvas, stopping at both ends with the end's arrow dimmed (JP-152, above), and
  the canvas pinned to month 0. **Layout 3's `at` is the pick's cell index in the month on
  show, not the month index** (layout 1's `at` is the month), so its month index is `mAt`,
  and `step` reads that. The pick is
  searched through the whole window, layout 1's `reduce`, so the foot pill names a July pick
  from June. The head's numeral and weekday are the pick's only while it is in the month on
  show; otherwise the head reads the month alone, since "15" over "JUNE" names the wrong date.
  **Layout 4's right-hand column is the enquiry wizard's summary** (JP-052, user call,
  2026-09-23; it was fitted as layout 2's slot list stacked, which printed dates and prices no
  field edited — Retro L4 section 10's reading, now reversed). The frame's dark card is step 1's
  type over step 2's four answers — GUESTS / SET LENGTH / BUDGET / SOUND, the very boxes step 2
  asks — then a date card, a package card and Send Enquiry. So the card's head line is the
  picked type (the artist's name when the types are emptied) over `location`, beside `image`,
  and its cells are `vm.calWizard.steps[1].boxes`: the **canvas prints each box's bare `eg`**
  (the frame's picture of a filled-in wizard), and live an unanswered cell prints its `ph`,
  "e.g." and all, at .45 — a named canvas/live diff, so nothing published reads as a quote the
  artist never gave. The date card is `vm.calWizard.dateOf(typed)`, a closure (above): nothing
  typed shows the section's cue (`vm.calPick`, so *Opens on* moves it and a past or booked
  `open` shows `calPrompt`), a typed date is parsed day-first (`parseDayFirst()`), and a booked
  or past one is **refused** there with the date dimmed (the box itself is masked to `dd/mm/yyyy` by `EncoreSection`'s `maskDate`, digits only, so only the day's existence, booking and age are left to refuse; send is not gated on it); `vm.calTime` stands at its end. The
  package card is the **Pricing section's** packages, read across sections through
  `sectionVm({ tiers })` (`pageTiers(sections, themeName)` in `data.js`, the `identity` precedent; it reads the pricing section's own design's seed, so Paperback's layout-2 pricing lists its `£1,200` Wedding Set here, plans/paperback/layout-2.md section 7; the
  harness takes `&tiers=<json>` or `&tiers=none`) onto `vm.calPackages`: name over price, and
  *Package ›* (`wPkg`, appended after `wVals`) steps and wraps, live only; at one package the
  chevron and the handler go, and with no pricing section the card is not drawn. `sel` and
  `mi` reach nothing in this design, `booked` reaches it only through a typed date, and `cta`
  only as the submit's label: `vm.calWizard.send` is `cta`, seeded `CAL_SEND_4` "Send Enquiry"
  at this layout where `d` is layout 1's "Check a date" (JP-082, user call, 2026-09-29,
  `FORM_BTN_4`'s shape, in `sectionVm` and `EditPanel`'s chain), and an emptied label reads the
  seed again, since the wizard has no other way to send. Its foot is `BookPill` at layout 3's
  own numbers labelled `vm.calWizard.send`, on
  the same mailto as the wizard's last step (below); and it is
  the one calendar layout that paints a **sheet** — the Figma wrapper's tan panel, which
  carries the page's own "Book Us" head (`CAL_HEADING_4`) and would otherwise leave that head on
  a ground no master draws. That panel also holds the page's **enquiry wizard** (QA,
  2026-09-15) — the frame's "C · Multi-step wizard", beside the stack at desktop and above it
  narrow, since `form` took the editorial band and the wizard has no section of its own. Its
  hooks (`wStep`, `wType`, `wVals`, `wPkg`) are appended after `sel`; only step 1 is designed, so
  steps 2 and 3 take the summary card's own labels and a name and email, every string resolved
  onto `vm.calWizard`; its inputs exist only when `s.live`, and there is no `<form>`. The pill
  row is SPACE_BETWEEN with no column gap under Editorial and wraps, the forward pill keeping the
  right edge on its own line: at 390 in Gloock that happens from step 1 (Back 129 + Next Step
  174.4 in the 290; the frame fits 121 + 161), where Noto's held one row until step 3's Send
  Enquiry (accepted, `plans/editorial/display-face.md` step 4, layout 4, user call,
  2026-10-06). Pop's widens the same block and takes the same row: its Titan pills (Back 122.5 +
  Next Step 163.8 at 390, the frame's 124 + 162) hold one row at step 1, and step 3's Send Enquiry
  takes its own line there, as Noto's did (Pop layout 4, section 8). **Send
  Enquiry mails, like the form** (JP-053, user call, 2026-09-23 — it was a fragment link to
  `calBookTo`, which lost every answer): both pills are an `<a href="mailto:">` composed by
  `vm.calMailto` over the type, the date as typed, step 2's four answers, the package and the
  contact boxes, with the body's labels raw. The address is the **calendar's own `email`, which
  follows the enquiry form section's until the artist types one** (JP-076, user call,
  2026-09-29, taking JP-053's option C in part; `copyrightOf()`'s chain shape):
  `FIELDS.calendar.email` has no `d`, `sectionVm` resolves `emailAddr(cv('email', email))` once
  for `vm.calEmail`, which `calMailto` and the confirmation both read, and `EditPanel`'s chain
  shows the form's address in the box while the key is absent. So a page that never types one
  keeps one address, and a page with no form can still send. The form's is read across sections
  through `sectionVm({ email })` (`pageEmail(sections)` in `data.js`, `tiers`' precedent,
  threaded through the same five call sites; the harness takes `&email=<address>`, `&email=` or
  `&email=none`, and `&cj={"email":…}` the calendar's own). With neither — no form section and
  nothing typed, an emptied box, or an address `emailProblem()` refuses — both pills stay spans,
  the form's no-address state, and at layout 4 the calendar's panel says so above the box
  (`calNoMailHint`, the `navGoneHint` precedent), naming whether the form is gone or holds no
  address; a typed address that is refused is left to `UrlInput`'s own line. The click asks
  `vm.calCheck` — step 3's name and email by `formErrors()`' rules — and a refusal marks the boxes
  (`wErrs`, appended, cleared per box: Retro's hairline doubled inside, Lime's 2px of `s.tx`,
  Editorial's 2px of solid `s.stroke2` terracotta with the idle ink dash gone, Pop's 4px of
  violet `s.tx` against its 4px pink idle ring — the idle ring's own weight, a colour change),
  prints `vm.calWizard.prompt` and, from the foot pill, walks to step 3. A valid send (`wSent`)
  swaps the wizard card's parts for a confirmation printing the address in plain text, with
  *Start again*, which keeps every answer and opens step 1; the pills are spans until then. The
  summary column does not change — though at 768 and 390, where it stacks under the card, the
  shorter card lets it ride up. `extLink()` gives a `mailto:` / `tel:` no `target`, so the foot
  pill takes `BookPill`'s `ext` (and an additive `onClick`), and a footer row or a gig's tickets
  link holding a mailto no longer leaves an empty tab behind.
  Its summary card is `s.tx`, **not `s.deep`** — the frame binds the fill to the *text*
  token, and `deep` is the page ground on two palettes and collides with the panel on the same
  two. The cost it would carry — on Grunge `tx` and `paper` are one value, so a card and rows
  in the flat body's `paper` would share a fill — is no template's: Lime's own frame restores
  the three-level stack — `s.box1` rows under the `s.tx` card on a `s.box2` panel — and
  Grunge's, which widens that block, is the same stack one binding over: `#1A1A1A` `s.box1`
  rows under the white card (ringed 1px in `s.stroke2`) on a `#0E0E0E` `s.box3` panel.
  Editorial's is Lime's stack on Lime's keys: `#FFF9F2` `s.box1` rows dashed in terracotta under
  the ink card on the `#EDE6DC` `s.box2` panel, every one square. Pop's is Lime's stack again:
  `#F5F5F5` `s.box1` rows ringed 1px pink under the violet card (ringed 1px pink too, its GUESTS
  `text/1` pink) on the `#EBEBEB` `s.box2` panel, the wizard card, its idle chips and the date
  box ringed 4px pink, every card Lime's rounded shape (the wizard 50 at every width); Back is
  Scheme 3's lime lettered pink and the foot's Send Enquiry Scheme 2's pink lettered and disced
  lime.
- **Layout 1's head is the frame's under Lime, Grunge, Editorial and Pop** (JP-089, user call,
  2026-09-30, reversing Lime layout 1's "AVAILABILITY where the frame types BOOK NOW"; Pop's
  frame 964:58631 reads the same since its layout-1 pass, 2026-10-02). Their `s.limeTree` block
  prints `s.title` over the month. With `heading` absent at `d === 0`, `sectionVm` sets it to
  `CAL_HEADING_1`, "Book Now", beside the `HEADING_3` / `HEADING_4` arms, and `EditPanel`'s
  chain has the same arm; both gates are the group (`vm.limeTree`, `limeTreeTheme(…)`), which
  names Pop since its layout-4 sweep folded the pair in, `tiersSeed()`'s way.
  Retro's layout 1 prints no head, so it keeps `TITLES.calendar`, "Availability", which also
  stays the seed at layout 2. An emptied heading behaves as before.
- **Layout 1's foot is the frame's under Lime, Grunge, Editorial and Pop: the line alone, and the
  line is the link** (JP-088, user call, 2026-09-30, reversing Lime layout 1's "the foot keeps
  Retro's BookPill"; Pop joined it in its layout-1 pass, user call, 2026-10-02, its frame
  `964:58631` drawing no pill either). No frame draws the pill, Retro's included (`964:58583`); it
  was Retro's one deliberate addition, so a picked date leads somewhere. Their `s.limeTree` block
  drops it, and the
  foot's enquiry line takes its job: on the published page, while the line names a picked day
  (`cur`), it is an `<a>` to `navHref(s, s.calBookTo)`, in the line's own type, with a pointer and
  no underline. The prompt (`vm.calPrompt`) never links, since "Pick a date" is not a way on, and a
  page with no `calBookTo` keeps a span. On the canvas it is always a span with no cursor. So the
  foot is the frames' 101 / 100 / 100. `FIELDS.calendar.cta` reaches only layout 4 there
  (`{ Lime: [3], Grunge: [3], Editorial: [3], Pop: [3], '*': [0, 3] }`, measured). Retro keeps
  the pill.
- **Layout 2's column labels and every layout's prompt are the artist's** (JP-095 (a), user call,
  2026-10-01). `dateLabel` and `availLabel` (`in: [1]`, both bodies) are the `Date ↓` and
  `Availability ↓` over the slot list, the `↓` the markup's. An emptied Date keeps its pinned
  seat, so Availability stays over its column; with both emptied the head row and its rule go.
  `prompt` (`CAL_PROMPT`, no `in`) is `vm.calPrompt`, which every layout prints while no day is
  cued: layout 1's and 2's foot line, layout 3's pill and layout 4's date card. It stays
  `cased()`, as the slot line beside it is, and reads its seed again when emptied
  (`messageLabel`'s rule), since an empty foot reads as broken. The canvas never reads the clock,
  so no harness render prints it unless the cued day is blocked: its `reach.mjs` row and any sweep
  stand on `booked: [CAL_OPEN]`. A long word in it breaks at every site, except in Retro's
  layout-2 foot at 1440 and 768, which ellipsises the line as it always has the slot line.
  The slot line's " selected" and the legend stay literals, unreported siblings.
- **Pop's layout-2 marks are four colours, seated by row** (Pop layout 2, section 7, 2026-10-05).
  Pop widens the `s.limeTree` block, seated on Scheme 2 as Editorial's is. Its four slot marks bind
  `sem/media` (teal), `text/2` (violet), `text/1` and `stroke/2` (both pink) at all three widths,
  where the twins' all bind `text/2`. Because the last three are not one colour, this is a row
  palette, not a pick state: `G.marks[i % 4]` by rendered row, so `&n=8` cycles it and a booked
  row dims its mark with the rest. The pick's cue is still the foot's chip alone.
- **Character caps** (`plans/char-limits.md`, session 7, 2026-10-13; the readout is
  `plans/char-limits/session-7-probe.md`). Every own text key has a `chars` cap per template and
  layout, the slots' `kind` and `price` have `cols`, and `types` is a ',' list (`list`, `chars`
  per chip, `count`). The calls a later change to this section has to keep in mind:
  - **The slot price is set whole** (no `priceParts()` split), so it is measured with prose, not
    pricing's digit-led samples. A change that splits it like a package price needs re-measuring.
  - **A slot's kind is capped by its row, not by the foot line** (33–40). The foot's *Thursday …
    selected* prints the cued slot's kind too, and its wrap (the Lime tree) or ellipsis (Retro)
    is the fallback. Read with the foot, the kind would be 12–20 at 390. That is the user's to
    overrule.
  - **`dateLabel` and `availLabel` share the head row, so their caps are a joint split**: Date
    16, Availability 33 under Retro and 38 under the rest. Each alone reads 41–52, and both at
    those take two lines each at 768 and 390.
  - **`kind` and `price` are stacked** in one `flex: none` column, so their caps are already
    joint: the column is the wider of the two. A change that sets them side by side needs a
    joint split.
  - **The event types are 13 a chip and 4 in all**: the 390 grid's fixed half-width cells hold
    13, and a fifth type starts a third row of chips. With a third row allowed the count would
    be 6, the user's to overrule.
  - **Layout 1's `time` is 13 under Lime, Grunge and Editorial**, because the foot's enquiry
    line is one line in their frames (JP-088's link).
  - **`IDENTITY_CHARS.calendar.location` at Retro's layout 1 is 19**, lowered from session 1's
    22 by `--check`. Its overlap is with the photographs of the polaroids behind the front card,
    which the card covers; the probe does not yet tell covered ink from shown ink.
  - The probe stages `prompt` (and `slots.kind`) on `booked: [CAL_OPEN]` (`KEY_CJ` in
    `limits.mjs`), because the prompt prints only while no day is cued.

## Inline editing (plans/inline-edit-all.md, Grunge layout 1, 2026-10-21)

`prompt` (*Pick a date to enquire*) prints only while no day is cued and the canvas opens with one cued, so it is
*not drawn*: ledgered as `<Template>.0.calendar.prompt` in `INLINE_OFF`, per template, as Retro's, Lime's, Grunge's,
Editorial's and Pop's are. Its `heading` and the slot's `time` are hit at both widths; no other calendar field is drawn at layout 1.

## Inline editing (plans/inline-edit-all.md, Retro layout 2, 2026-10-21)

Layout 2's slot list is the first page whose `slots` repeater is proved: `kind` and `price` ×4 are hit and restored (the
`after` offsets survive a rewrite). `heading` and `availLabel` both read *Availability*, and a third literal, the top bar's
`● Availability`, prints it too: `availLabel` declares its line in `INLINE_LINES` (`'{} ↓'`, the arrow is the markup's),
which leaves the heading the one bare node of its words. `dateLabel` (`Date ↓`) is an `INLINE_PART` row. `prompt` is
ledgered as `Retro.1.calendar.prompt`, as at layout 1.

## Inline editing (plans/inline-edit-all.md, Lime layout 2, 2026-10-21)

Retro layout 2's rows carry over (`availLabel`'s `'{} ↓'` line, `dateLabel` a part row); `slots` `kind` / `price` ×4 hit. `prompt` is
ledgered as `Lime.1.calendar.prompt`.

## Inline editing (plans/inline-edit-all.md, Grunge layout 2, 2026-10-22)

The Retro/Lime rows carry over unchanged (`availLabel`'s `'{} ↓'` line, `dateLabel` a part row); `slots` `kind` / `price` ×4 hit.
`prompt` is ledgered as `Grunge.1.calendar.prompt`.

## Inline editing (plans/inline-edit-all.md, Retro layout 3, 2026-10-22)

`prompt` is ledgered (`Retro.2.calendar.prompt`: it shows only while no day is cued). `heading` (*Book Me*) is the one slot layout 3 draws. At 1440 the calendar stands in
`pageRows`' sticky right column: a box opened on *Book Me* stays 1.1 px under the node while the cell is stuck (y 162 from scrollTop 806 to the row's end) and through
its release, and at 768, where nothing composes, it follows the in-flow section (1.5 px). `sticky3.mjs`'s shape; no code change.

## Inline editing (plans/inline-edit-all.md, Lime layout 3, 2026-10-22)

`prompt` is ledgered (`Lime.2.calendar.prompt`). `heading` (*Book Me*) is the one slot drawn; in the sticky right column the box stays 1.8 px under the node while the cell is stuck and through its release, and 1.1 px at 768. No code change.

## Inline editing (plans/inline-edit-all.md, Retro layout 4, 2026-10-22)

The wizard is live-only; the canvas draws its first step. Slots that hit: `heading`, the four event types, `time` and `cta`; `prompt` is ledgered (`Retro.3.calendar.prompt`). The summary column echoes the chosen type, so *Wedding* is drawn twice (the chip and the summary): both open `types#0`, the two-*Valerie* shape, and the summary mirrors the chip by construction. Every other node (step titles, *Guests*, *Budget*, the date card) is literal or derived.

## Inline editing (plans/inline-edit-all.md, Lime layout 4, 2026-10-22)

The wizard is live-only; the canvas draws its first step and `prompt` is ledgered (`Lime.3.calendar.prompt`: the page prints the cued day, no *Pick a date*). Everything else hits, as on Retro.

## Inline editing (plans/inline-edit-all.md, Grunge layout 4, 2026-10-22)

As on Retro and Lime: the wizard is live-only, the canvas draws its first step, and `prompt` is ledgered (`Grunge.3.calendar.prompt`: the page prints the cued day, no *Pick a date*). Everything else hits.

## Inline editing (plans/inline-edit-all.md, Editorial layout 4, 2026-10-22)

As on Retro, Lime and Grunge: the wizard is live-only, the canvas draws its first step, and `prompt` is ledgered (`Editorial.3.calendar.prompt`: the page prints the cued day, no *Pick a date*). Everything else hits.

## Inline editing (plans/inline-edit-all.md, Pop layout 4, 2026-10-22)

As on the other four templates: the wizard is live-only, the canvas draws its first step, and `prompt` is ledgered (`Pop.3.calendar.prompt`: the page prints the cued day, no *Pick a date*). Everything else hits.

## Lattice · layout 1 (plans/lattice/layout-1.md, section 8, 2026-11-19)

Frames `1:1039` · `1:9670` · `1:10640` (1440 x 781 / 768 x 564 / 390 x 894). **A block of its own, `LatticeCalendar`**, not Lime's *Scheduler* (nor Grunge's / Editorial's / Pop's widenings of it): it stands in `Calendar`'s
`if (s.v0)` **after the seam**, dispatched on `s.limeTree && s.lattice` ahead of the Lime block. `Calendar` owns eight `useState` hooks, so an early return above them would change the hook count on a theme switch;
`month`, `cur`, `line`, `step` (the arrows, which stop at both ends and dim there live) and a `pick(c)` handler (a blocked day has none; the lit day unlights on a second click) come over in `g`, so the published arrows, day
picking and the foot are the one seam in a new picture. All date maths stays in `data.js` / `sectionVm`; the block composes nothing but the zero-padded numeral (`01`).

- **The picture** is one 1px, 20-radius card on Scheme 2 (`#F2F2F2`, ink `#111`, `s.text3` the teal ink; no other scheme): a grid of two halves (1fr : 1fr side by side at 1440 and 768, stacked at 390 with **no divider**:
  the 390 master's right border on the grid half is the desktop divider leaking, a transparent border keeps its 1px so the cells are the frame's 38.71) over a foot. Every number is the frame's (desktop x 0.82 through `u`, 768
  and 390 verbatim; raw sizes 40 / 32 / 26 month at lh 1, 12 mono numerals and foot, 11 mono weekday names and town, Arial 13.333 arrows, not the ramp). Left: padding 28 / 21 / 16 (top 28 / 24 / 20), a 44-square head row (two
  3px boxes round an Arial `←` / `→`, the month between them in `Archivo Lattice`), 16 down a 30-tall weekday row (text 6 down), 6 down the grid (seven columns, gap 6, cells 65.94 / 31.75 / 30.97 tall, 1px ring, 3px
  radius, a two-digit mono numeral; the lit day is filled ink under paper). Right: the `[ 007 ] --- AVAILABILITY` eyebrow centred 28 / 24 / 20 down (16 apart, the rule 40 x 1), the art 64 down at a fixed 377.69 / 198.75 / 252
  tall, and the town (`s.location`, the header's) with an 80 x 1 rule at the half's foot, inset 95.55 / 55.65 / 49.89. The foot is a 1px rule, 18 / 18 padding, the enquiry line (mono, wraps to three lines at 390) and a
  `Continue →` bar (44 tall, 22 in, ink ground under a paper label, 129.97 wide).
- **The art is a mask**: the frames' own raster per width (`lattice-calendar-{desktop,tablet,mobile}.webp`, 1340 x 755 / 714 x 398 / 680 x 504 at 2x, ink on transparent, lossless, 39 / 25 / 31 KB; `photos.js`
  `LATTICE_ART.calendar`), painted in `s.tx` through a CSS mask on an `aria-hidden` span inside the art box. The **glow is the art box's own `radial-gradient(ellipse 50% 50% at 50% 50%, <Scheme 4 teal> 18% -> 0 at 70%)`**
  (the frames' `gradientTransform` reduces to that at all three widths). Neither is a `url()` background on a node `limits.mjs` would count as a picture. **The art box and the right half are pinned to the five-row month's
  height** (the frames' June 2025), so paging into a six-row month grows the grid alone and the torus never rescales (the 2026-11-16 tester report's rule): a six-row month leaves 72 of empty ground under the torus, a
  four-row one leaves the grid half at the right half's height.
- **The month fits the room between its arrows** by its own width (`month.ems` plus the 0.004em tracking per glyph, Pop's recipe) and keeps the frame's size wherever it fits: June at every width, SEPTEMBER 2025 a
  little smaller at 390.
- **`heading` is the eyebrow's word** (the section's seeded, uncased, drop-when-emptied field; call 1's rule): `FIELDS.calendar.heading` reaches Lattice's layout 1, and the `CAL_HEADING_1` ("Book Now") seed that
  `vm.limeTree` gives the family's layout 1 is **not** Lattice's (`sectionVm` `&& !vm.lattice`; `fieldSeed` already read `limeTreeTheme`, which excludes Lattice), so the seed is TITLES.calendar, "Availability". The
  The rule and the number are drawn with a word and dropped with it; the seat is kept (the art keeps its 64). **The number is the page's** (JP-243, 2026-12-03, reversing the literal `007`): `EYEBROWS.Lattice.calendar` names `heading` as its words, so it is counted like every numbered eyebrow (notes/templates.md), an emptied or blank heading leaves the count and the sections below renumber, and the number is `data-markup` (a heading typed `[ 007 ]` opens and boxes the heading). The panel's Heading box carries a Lattice hint.
- **`cta` is the Continue bar's label** (the frame draws a button where JP-088 removed the family's pill, so *no frame draws it* no longer holds): seeded `CAL_CTA_LATTICE` "Continue" for Lattice's layout 1 in `vm.calCta` and
  `fieldSeed`, so layout 4's wizard still seeds `CAL_SEND_4` and a label typed at layout 1 still follows it there. **Live it is an `<a href="#form">`** (`navHref(s, s.calBookTo)`: the form, or the pricing, or nothing) **whether or
  not a day is cued**, Retro's pill rule, and a picture on the canvas; an emptied `cta` drops the bar; the foot's line is plain text, never the link. A call to confirm: a Continue that is dimmed until a day is picked
  would be the other reading.
- **A booked or past day** is the family's: opacity .38, no strike, no handler (the frames draw none, so the look is the Lime block's, not Lattice's own).
- **`image` does not reach Lattice's layout 1** (`in: { Lattice: [3], '*': [0, 3] }`): the polaroid's seat holds art, not a photograph, so the panel offers no Photo and the section holds no photo slot (`photo-probe`:
  0 slots, PASS filled, `--blank`, `--drop`).
- **Caps** (`limits.mjs calendar --themes=5 --designs=0`): `heading` **25** (65 / 27 / 25: the 390 eyebrow row), `time` **16** (104 / 30 / 16: the foot's line is three lines at 390), `prompt` **33** (137 / 63 / 33),
  `IDENTITY_CHARS.calendar.location` **19** (50 / 19 / 19), `cta` measured 29 (box) and **held to 12** so the bar stays under a third of the 390 foot and the line keeps its room: a judgement call, the user's to
  overrule. Layouts 2-4 of those rows are Pop's, copied into explicit `Lattice` rows (layout 2's are its own since 2026-12-24, this file's last entry). `slotCta`, `availLabel` (`'*'` rows) and `slots` `kind` / `price`, `types`, `dateLabel` are layout 2's and 4's and unmeasured for Lattice.
  `--check`: 0 fail; `--seeds`: 0 over. `IDENTITY_READS.location.calendar` names Lattice's layout 1 (`reach.mjs 5` agrees: `who.location` reaches calendar layouts 1, 3 and 4).
- **Inline editing**: `heading`, `time` (a part of the line) and `cta` are hit at 1440 and 768; `prompt` is ledgered as `Lattice.0.calendar.prompt`, as every template's. `inline-probe --theme Lattice --layout 1 --cat
  calendar --width 1440,768 --check`: PASS, 3 slots hit, 0 UNLEDGERED.

## Paperback · layout 1 (plans/paperback/layout-1.md, section 8, 2026-11-21)

Frames `1:3131` · `1:11793` · `1:12975` (835 / 676 / 910 tall). **A block of its own, `PaperbackCalendar`** (`EncoreSection.jsx`, ahead of `Calendar`), dispatched in `Calendar`'s `if (s.v0)` **after the seam**, in the same `if (s.limeTree && (s.lattice || s.paperback))` as Lattice's, handed the same `g = { month, cur, line, step, pick }`: the month, the pick, the arrows (which stop at both ends and dim there live) and the Continue link are `Calendar`'s, so only the picture is Paperback's. Stage pattern as the pricing's: `containerType: 'inline-size'`, `u(v) = v/fw*100 cqw` with the frame's px verbatim at all three widths (`PAPER_CAL`), vertical insets in a child, `vm.pad = '0px <surplus>'` (`EncoreBuilder.jsx`, `cat === 'calendar'`).

- **The page**: a 40-radius blush card (`s.box2`, Scheme 2) on the white page, 141.1 / 70 / 24 down (the 1440 frame is an 835 min-height with the card centred; held as padding), two halves 40 apart (stacked at 390). Left: two 44 black discs round the month (Bricolage ExtraBold 52 / 42 / 34, lh .9, -0.035em), a weekday row, a seven-column grid of 48-tall white 14-radius cells 6 apart; the picked cell is `s.ac` under white with the **indigo circle** (`ART.circle`, and a narrower loop at 768 and 390: `circleTablet`, `circleMobile`) centred on it by the frame's offset. Right: `ART.blobMagenta`, a yellow tile (`s.onScheme[1].box2`) turned -4 degrees with the speaker, the confetti set per width (`confettiCalendar`, `…Tablet`, `…Mobile`) and a white disc turned -10 degrees with the headphones. Foot: a white pill (a 128-tall 24-radius card at 390) with the enquiry line and `PaperbackPill`.
- **The right half is pinned to the five-row month's height** (`alignSelf: start`, 360.8 / 358 / 240), so a six-row month grows the grid alone and the picture never rescales (the 2026-11-16 tester report's rule). At 390 it is a full-width block under the grid (`alignSelf` would collapse an all-absolute box there).
- **The month is fitted** to the room between its discs: `month.ems` for Paperback is Bricolage's table less the tracking (`calMonths`, `EncoreBuilder.jsx`), times a per-width `fit` (1.09 / 1.115 / 1.125; the table is read at 1000px). Walked over every month of the window (June 2025 to May 2027, 24) at `&live=1`: none overflows its box at 768 (tightest 1.1 px, *November 2026*) or at 390 (tightest 2.4 px, the same month). The first values (1.07–1.08, then 1.09 / 1.105 / 1.105, set from *September 2025* alone) overflowed by up to 0.8 px on *November 2026*, *February 2026* and *September 2026*, whose digits are wider. At 1440 the box is 200+ px wider than any label, so `fit` is inert there. The box is a container whose own `font-size` is the frame's, the span `min(1em, 100cqi / ems)`: June keeps the frame's 34 at 390 and shrinks to 41.3 at 768 (frame 42; the table over-reads June there); the longest months shrink to about 25 at 768 and 24 at 390.
- **Draws what the standing rules leave:** the two scripts are drawn since QA round 1, session 6 (below). `heading` and `image` are not read at layout 1 (`in` rows name Paperback `[1, 2, 3]` and `[3]`). **`cta` is the Continue label**, seeded `Continue` through `CAL_CTA_LATTICE` (widened from Lattice to Paperback in `vm.calCta` and `fieldSeed`), a link to `calBookTo` live whether or not a day is cued and a picture on the canvas; an emptied `cta` drops the pill (and the 390 foot's 128 minimum with it). The foot's line is plain text, never the link (Lattice's rule, not Lime's JP-088).
- **A booked or past day** is the family's: dimmed to .38, no strike, no handler. A pick is the lit day; a second click unlights it.
- **Caps** (`limits.mjs calendar --themes=6 --designs=0 --upright`, then `--check` and `--seeds`: 0 failing, 0 over): `time` **24** (binds at 768, where the line is one line), `prompt` **36**, `cta` measured 34 (the 390 foot) and **held to 12** as Lattice's, so the 768 foot's line keeps its room: a judgement call, the user's to overrule. Layouts 2–4 of the `time` / `prompt` rows are Pop's and Lattice's numbers; `cta` layout 4 is `'*'`'s.
- **QA round 1, session 6 (JP-225; 2026-12-02): the two scripts, `footNote` and `tileNote`.** Fields of their own, `in: { Paperback: [0], '*': [] }`, seeded `pick your night!` / `Your night, your playlist` (`CAL_FOOT_NOTE_PAPERBACK`, `CAL_TILE_NOTE_PAPERBACK`; `vm.calFootNote` / `vm.calTileNote` in `sectionVm`, the FIELDS seed the same string), uncased, not drawn when emptied. Caveat Bold, `s.text3`, line height 0.95, -0.01em. Numbers in `PAPER_CAL` (`foot`, `tnote`, `gap`), read from the design context's `top-[...]`, not the rotated boxes' metadata.
  - **`footNote`** is turned -4 and stands in the left half under the month, in the seat beside the last row's empty cells: at 1440 one line (`wrap: false`, 152 wide, 30), at 768 two (126 wide, 27) and at **390 two at 25 in a 90-wide text box 62.47 in from the box's left** (the frame's text box is 123 wide, but the panel's edge is 83 px beyond the text's start, so a longer note ran off the panel and the page: the seed breaks the same, `pick your / night!`). Its seat is the last row's: `lastRow = ((cells - 1) % 7) + 1`. **Where the row is full to the note's first column** (`FN.col`: 4 at 1440 and 768, 5 at 390; a month ending Thursday or later in the grid) **the note stands below the grid** (`top: calc(100% + 2)`) and the left half takes its height (`marginBottom` = box height + 6 - gap, never negative) so it never meets a day: the frames draw June 2025 only, so this is a rule they do not state (checked on February 2026 at 768 and 1440). The section's height is the frames' (835 / 676 / 910) for the seeded month.
  - **`tileNote`** is turned +6 in the right half's top corner over the speaker tile (125 x 61 at 1440, 113 x 55 at 768, 102 x 49 at 390), after the tile and before the confetti. The frame sets it on two lines (`Your night,` / `your playlist`); **the cap allows a third** (`EXTRA_LINES.tileNote` in `limits.mjs`: the line reads over the tile's yellow without meeting the speaker's art). It is not `pointer-events: none`, so a click reaches the inline editor.
  - **Caps** (`limits.mjs calendar --themes=6 --designs=0 --keys=footNote,tileNote`, then `--check --upright`: 0 failing; `--seeds`: 0 over): `footNote` **17** (25 at 1440, 22 at 768, 17 at 390 where the room is two 90-wide lines), `tileNote` **26** with the extra line (18 without it, which the 25-character seed would break).
  - Proofs: `reach.mjs 6` (`calendar.footNote` and `calendar.tileNote` move layout 1, and design 2 which folds onto it), `inline-probe` (both slots hit at 1440 and 768, no ledger row), `focus-probe --prime`: PASS.
- **Inline editing**: `time` and `cta` are hit at 1440 and 768; `prompt` is ledgered as `Paperback.0` / `.3.calendar.prompt`, as every template's (`.1` until layout 2's own tree, which reads no `prompt`: next section but one). `inline-probe --theme Paperback --layout 1,2,3,4 --cat calendar --width 1440,768 --check`: PASS. `photo-probe` (layouts 1–4, and layout 1 `--blank` and `--drop`) and `focus-probe --prime` PASS; layout 1 has no photo slot.

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16), and layout 3's by* Paperback · layout 3 *(2026-12-29); layout 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs calendar --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `heading` [20,24,15] → [14,24,15]; `time` [–,–,33] → [–,–,26]; `prompt` [32,24,50] → [22,24,44]; `slots.kind` [36,–,–] → [31,–,–]; `slots.price` [40,–,–] → [37,–,–]; `types` [–,–,13] → [–,–,11]; `slotCta` [26,–,–] → [25,–,–]; `location` [–,–,67] → [–,–,29].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `prompt` L2 (22, 19). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these.
- **Layout 2 is fitted since 2026-12-15** (next section): its caps are re-measured there, and `prompt` is no longer read at layout 2.

## Paperback · layout 2 (plans/paperback/layout-2.md, section 8, 2026-12-15)

Frames `208:64231` · `208:9004` · `208:12969` (1000 / 837 / 700 tall; the harness reads 999.86 / 837.34 / 700.27). **A block of its own,
`PaperbackCalendar2`** (`EncoreSection.jsx`, ahead of `Calendar`, with `PAPER2_CALENDAR`), dispatched in `Calendar`'s `if (s.v1)` **after
`want` / `hit` / `cur` / `line`** and before Lime's *Date table*, handed `g = { cur, setSel, blocked }`: the pick is the seam's `sel`, so
only the picture is Paperback's. Stage pattern (`u(v)` in cqw, the frame's px at all three widths), `calendar` in `PAPER2_STAGES`. **No
wedge**: the calendar meets pricing straight, so `vm.seamAbove` is not read (its height is the same under every neighbour).
- **The picture**: a white band. A head row (`Book Kai®` in Bricolage, the tabs in Figtree Bold), a 2 px ink rule, the heading (fitted by
  `vm.titleWordEms` in its 840 / 561.73 box) beside `Date ↓ · Availability ↓` on its foot (not at 390), a gold sparkle, and
  four keyline cards (an inset-shadow keyline, never a border): the picked one yellow on an ink offset, the rest white on a pink one. Each
  card: the mark (`JUN 12`) in a fixed column, the weekday over the kind, the price right-aligned (`From` small over the amount), a pink
  arrow disc. 390 draws one tab, no labels, the short weekday (`Thu`), no `From` and no disc. `●` and `→` are drawn (no loaded face holds
  them; `↓` and `®` are in Figtree's and Bricolage's subsets). Each `↓` is tied to its word by a no-break space, so a wrap falls at the `·`
  (and `sectionVm` trims the labels at this layout, or a trailing space would undo it).
- **The sparkle hangs from the heading row** (absolute in it, `spark`: its size and its box's right and top off the row), at the frame's
  place for the seeded head row, so a wrapped head row (a long kicker or tab) moves it with the heading instead of leaving it over the rule.
  At 390 it stands over the heading's box, which the frame's seed clears only by being short, so **the heading's measure there is 304**
  where the frame's box is 345.32: the seed's lines (269.5 at most) break where the frame's do, and a long heading ends 6.4 short of it.
  **It goes with an emptied heading**, and while the row carries the labels too the row keeps a floor (`rowMin` 117.5 at 1440, 101 at
  768, a hair under the seed's two lines, which therefore never move), so a one-line heading sits on the labels' foot and the labels stay
  under the sparkle.
- **The head row** (section call 8 (1) and (2)): `vm.calKicker` is the `eyebrow` field (now `in: { Backline: [0], Paperback: [1] }`), seeded
  `Book <first word of the name>®` (`cal2KickerOf`, in `sectionVm` and `fieldSeed` both); `vm.calTabs` is three fields, `tabDates` /
  `tabPackages` / `tabEnquire` (`CAL2_PAPERBACK`, `in: { Paperback: [1] }`), each a link to its section live (`navHref`: this section,
  pricing, the form), a tab dropped when emptied or (past the first) when its section is not on the page; the first carries the dot. 390
  draws the first alone.
- **The slots** (section call 8 (3) and (4)): **a click on an open row picks it** live (a second click unpicks; `setSel`, the seam's), and
  the yellow card follows the pick; at rest it is the cue (`calPick`). **The arrow is a Book link** to `calBookTo` (the form, else pricing),
  named by `slotCta` (`aria-label`; the field is otherwise not printed, and `INLINE_OFF` ledgers it; emptied, it reads its seed again, since
  a link needs a name), and a click on it picks its row too; a blocked row (booked, or past live) dims to .38 and its arrow is a span.
  **Keyboard**: a live open row's date, weekday and price are one pressable element (`role=button`, `tabIndex 0`, `aria-pressed`, Enter and
  Space toggle with the default prevented, the ink `.hv-focus` ring) beside the arrow link, never round it, so nothing interactive nests and
  Tab reads the tabs, then each row and its arrow. The card keeps the mouse handler (a click on its padding or its arrow picks too). At 390
  the row is the only control: the frame draws no arrow and no `Enquire` tab there, so a picked date leads nowhere (an open call). There is no foot, so `prompt` and the picked line are not read
  (`prompt`'s `in` is `{ Paperback: [0, 2, 3] }`). An empty list draws one card saying *No dates yet.*
- **The seed**: `slotsSeed(themeName, design)` (`data.js`; `sectionVm`, `repeaterRows` and `limits.mjs` all call it) is `CAL_SLOTS` but
  the Wedding row's `From £2,200` (`CAL_SLOTS2_PAPERBACK`) at Paperback's layout 2. The price is split in `sectionVm`
  (`vm.calSlots[].priceParts`, `slotPriceParts`): the words before the price's last token before its first number are the small lead
  (`From`, `Starting at`), the rest the amount; a price with no number, or prose after it (`priceCuts`), is all amount. The inline editor's
  part slots (`price.lead`, `price.amount`) cut alike (`slotPriceCut`, `priceWrite(…, slot)`). `vm.calSlots[].short` is the short weekday.
- **The resting cue live** (a call of this section's): live, a seeded `open` (12 June 2025) has passed, so the seam cues nothing, and a
  seeded published page would never draw the frame's yellow card. At this layout, **when `open` is the seed and has passed, the cue moves
  to the first row**, which counts from today as the seeded rows do, unless that day is booked or past (the cue never slides sideways). An
  `open` the artist typed keeps the seam's rule: past, nothing is cued.
- **Caps** (`limits.mjs calendar --themes=6 --designs=1 --upright`; then `--check` (0 failing) and `--seeds` (0 over)): `heading` **42**
  (768: a longer one makes a third line), `eyebrow` **26** (the longest that keeps the tab on its row at 390, measured directly: limits
  cannot see the head row wrap, and read 35), the tabs **24** each (held: they measure 47 at 390 and 68–77 at 768 on one row beside the
  seeds), `dateLabel` **9** and `availLabel` **15** (the labels' one line at 768 beside the other's seed, measured directly as well as by
  limits; past it they wrap at the `·`. Limits' own verdict at 10 is an overlap naming the sparkle, whose box stands 16 px above the label,
  so the one-line rule is what holds the number; desktop holds 70), `slots.kind` **18** (390, one line), `slots.price` **21** (one line of
  the amount at 768 beside its `From`; at 390, which draws the amount alone and which limits therefore cannot see, 21 is two lines inside
  the row's own height, measured by hand: one line holds 8). **The price is read with price-shaped samples** (`PRICE_SEATS` in
  `limits.mjs`, Paperback's layout 2 alone: `From £1,250 for the evening…`), because the cut between the small lead and the amount falls at
  the first digit and the prose samples have none, so they measured the lead's face (15) and never the amount's. `slotCta` keeps 25 (not
  printed). The labels keep to the room beside the heading's box (`calc(100% - hw - gap)`), so a long one wraps there rather than squeeze
  the heading.
- **The focus box**: `Date` is a word of the `Available dates` tab, which stands first, so `findFieldNode` takes the match that begins
  with the value for `dateLabel` and `availLabel` (`Date ↓`); elsewhere the first match already begins with it, so nothing else moves.
- **The placeholder layout 2 elsewhere is not this layout's** (closed: all four have their own trees, Backline's since 2026-12-22 and Lattice's since 2026-12-24): Lattice's, Headliner's, Backline's and Midcentury's (Lime's *Date table* in
  their tokens; Midcentury's and Headliner's layout 2 have their own trees since, 2026-12-17 and 12-20) fail `inline-probe --cat calendar` (`calendar.prompt`, drawn and in no ledger) and `limits.mjs --check --keys=slots.price`
  (their fallback caps, at 390), identically before this section.

## Paperback · layout 3 (plans/paperback/layout-3.md, section 4, 2026-12-29)

Frames `208:20864` · `208:5783` · `208:7381`. **`PaperbackCalendar3`** (`EncoreSection.jsx`, with `PAPER3_CALENDAR`), dispatched in `Calendar`'s `if (s.v2)` after `step` and before Lime's block, handed
`{ month, hit, line, step, blocked, pickDay }`: the month and the pick are the seam's, so JP-063's and JP-064's rules hold and only the picture is Paperback's. The only template that offers this layout (`CAL_LAYOUT_3`).

- **Three stages**: the composed row's right cell (`s.inColumn`, 431.3 wide), the page at 768 and 390, and alone at 1440 the tablet's card centred, the heading at the page's left edge (user call).
- **The card's height is a minimum** and its four parts are spread down it, never closer than `gap`, so a six-week month takes the spare room before the card grows (user call): 0 at 1440, 13 at 390, 80 at 768.
- **Days**: a ring; booked ink; picked pink in the ring; past the ring at 38 %, booked or not. Rings and keylines are inset shadows, since a border floors to whole pixels. `cells[].day` and `.name` (this design alone) are the head's weekday and the label a screen reader says.
- **The month arrows** stand at the legend's end and overhang its row, so they move nothing (user call). The end's one is dimmed and **stays a disabled tab stop**: without that it drops the focus of the visitor who paged to it. In a six-week month at 390 the pair rises 6 px, or it touches the pill.
- **The pill** is `cells[].short` (`Enquire about June 12`) or the prompt, and links to `calBookTo` picked or not (user call).
- **Sample bookings** (`bookedOf`, `data.js`): the frame's six June days, while `booked` is not an array and `open` is absent. `EditPanel`'s `bookedVal` stays empty **on purpose**, the one seed the panel does not mirror: its calendar starts at today and could not show them, and the first day the artist blocks must replace the sample, not join it.
- **When stuck** (user call): the 169 over the heading is `lead` (the cell's margin, scrolled away first) and `inset` (the section's own, which keeps the editor's label and toolbar off the heading); the published cell sticks `lift` higher, so the heading stops 24 under the pinned bar. All three are in `COLUMN_SPLITS.Paperback`; `rowLook` and `arrangeRows` read them. **A link to the calendar lands there too** (user call, the sweep, 2026-12-31): `vm.landTop`, the root's `scroll-margin-top`, live in the row alone. Before that the bar's *Availability* landed the heading 72 under the bar and the cell settled as the page scrolled on.
- **The foot of the cell is 136** at 1440 (`vm.columnFoot`), 40 more than the row's 96, so the cell lets go before the repertoire's slant, which covers the row's last 88 (section 5). At 768 and 390 the section draws the repertoire's blob in its wedge on `vm.blobAbove` (`PaperbackBlobFoot`).
- **The wave**: the row draws it at 1440; at 768 and 390 the section draws the frames' own box; alone at 1440 it runs on from this page's header (`vm.waveTop`).
- **Caps**: `heading` 20 (one line in the cell; two lines hold 36), `prompt` 36.

## Headliner · layout 1 (plans/headliner/layout-1.md, section 8, 2026-11-24)

Frames `1:5205` · `1:15976` · `1:17026` (858.52 / 1044.33 / 1026.9 tall; the harness reads 858.64 / 1044.22 / 1026.8 with the seeded June). **A block of its own, `HeadlinerCalendar`** (`EncoreSection.jsx`, ahead of `Calendar`), dispatched in `Calendar`'s `if (s.limeTree && (s.lattice || s.paperback || s.headliner))` **after the seam**, handed the same `g = { month, cur, line, step, pick }` as Lattice's and Paperback's, so the arrows, the pick and the foot are the one seam in a fourth picture.

- **The picture**: a flat square cream card (`s.onScheme[2].bg`) on the amber band, **which is the section's own seat** (Scheme 4 in `SCHEMES_OF`), so the root paints the band and **no `cardOnPage` / `vm.pageBg` is wanted** (unlike Paperback's). The table `HEADLINER_CAL` carries each width's numbers (`top` 96 / 76.99 / 58.01, `side` 48.96 / 26.11 / 24); the stage is `containerType: inline-size`, `u(v)` in cqw, the frame's px verbatim at all three widths, `vm.pad` = the surplus alone (the Headliner line in `EncoreBuilder.jsx` now names `calendar`). **Nothing is centred in a taller box**: the 96 / 77 / 58 are padding round the card.
- **Desktop is two columns and a foot, narrow frames stack**: the month half (two 44 outlined squares in `#1E1E1E` round the Anton month, a 34-tall weekday row in `s.onScheme[2].text3` 18 down, a grid of **54-tall cells with a top rule only**: `HL_GAL_HAIR`; an absent cell draws no rule, so a short last row carries a rule under its two cells) beside the maroon panel; at 768 the panel stands beside the foot (a column, the line at the top and Continue at the foot), at 390 the panel is a full-width block over a one-row foot. **The panel's height is its own content's at every width**: 32 / 27 / 22 round a 120 ring-and-eye row, the in-flow head, and a 110 arrow row. The picked day is a `s.activeFg` square under an orange Anton numeral; a booked or past day is the family's (dimmed to .38, no strike, no handler); a second click unlights.
- **The head is two lines at the middle word** (the gallery's and pricing's rule: `Pick a` / `date.`, the space kept before the `<br>`), because no measure makes the frame's break at 390. **The narrow frames draw it 109.25 / 115.59 below its flow box, over the arrow row** (`position: relative; top`), where the block arrow is turned -90 to point up (a 110 x 132 box at +38 / +34 right and -22 / -19 up). It is fitted (`vm.titleWordEms` = the widest *line*, `antonEms(l, -0.005)`, in `sectionVm`'s calendar block) against `free` 607.047 at 1440 and 224 / 220 at 768 and 390, the room left of the up arrow. An emptied head keeps its two-line seat as an empty box.
- **The wave field is the hero's dataset**: `HeadlinerWaveField` (`headlinerArt.jsx`) draws `WAVE_X768` / `WAVE_Y` (70 six-point lines; proved identical to the calendar's field to 0.03 px over 420 points) as orange at .22 in a box of the panel's own width and height at the frames' stroke (.578 / .376 / .337), `preserveAspectRatio: none`. The hero's `HeadlinerWaves` is untouched (the digest's themes 0-6 are exact and theme 7's header is unchanged).
- **The `KM` disc prints `vm.initials`** (the hero's numeral rule) and ignores `badgeMode`; its Anton is nudged `top: .04em` to centre the cap height in the ring. The eye is the gallery's glyph in sand.
- **The month is fitted** to the room between its squares: `month.ems` for Headliner is `antonEms(label, -0.005)` (`calMonths`), the span `min(1em, 100cqi / ems)` in a container whose own font-size is the frame's 56 / 45 / 37. June 2025 sets the frame's 224.8 / 180.7 / 148.6; the widest month (SEPTEMBER 2025, 6.407 ems) shrinks to 30.8 px at 390. Walked over the 24 months of the window at all three widths: no month meets a square, no sideways scroll. **The row keeps the frame's height** (58.875 / 48.094 / 44) so a shrunk month does not move the grid.
- **Seeds and fields**: `heading` is the template's own seed `Pick a date.` (`CAL_HEADING_HEADLINER`, in `sectionVm` and `fieldSeed`; the "Book Now" line excludes Headliner), `cta` is `Continue` (`CAL_CTA_LATTICE`, widened to Headliner), `prompt` is the line while no day is cued, `time` the line's tail. **`image` is not read** at layout 1 (`in: { Headliner: [3] }`); `heading` reads `[0, 1, 2, 3]`, `cta` `[0, 3]` (hints updated).
- **Caps** (`limits.mjs calendar --themes=7 --designs=0`, then `--check` and `--seeds`: 0 failing, 0 over): `heading` **14** (seed 12; the probe read 5 at 768 until `FLOOR_AT['calendar.heading'].Headliner = [0]` let the fitted head shrink to 75 % before it counts), `time` **10** (binds at 390, where the line is three lines), `prompt` **29** (390), `cta` measured **37** and **held to 12** as Lattice's and Paperback's, so the foot's line keeps its room. Layouts 2-4 are Grunge's rows, written out (`prompt` `[29, 24, 36, 50]`, `time` `[10, null, null, 37]`).
- **The 768 foot's line stands in the frame's 175.891 measure** (three lines, `Enquiry for` / `Thursday, June 12 at` / `9:00pm`); 176 or a pixel wider fits `at` on the second line and the frame's break goes, so the number is a measured floor, not a round one.
- **Inline editing**: `heading`, `time` and `cta` are hit at 1440 and 768 (3 slots, 0 WRONG, 0 UNLEDGERED, 0 dead click); `prompt` is ledgered `Headliner.0.calendar.prompt` (shows only while no day is cued; the canvas opens with one cued). `photo-probe --check`: PASS (no photograph). `focus-probe --prime --check`: PASS, 5 controls per width, 0 failing; **`prompt`'s box falls on the head** (its first words, `Pick a date`, are the head's, and the prompt is not drawn), so `focus-probe.mjs` gained an `ACCEPTED` table (theme, section, label, reason), reported as `accepted` and not failing; it holds this one row.
- **Live** (`&live=1`): the arrows step June 2025 to July and back, dimmed and handler-less at the window's ends (June 2025 and May 2027); a day picks and the line follows (`Friday, June 20`), a second click returns to the cued default; Continue links `#form`; no console error. States walked: emptied `cta` (the foot keeps the line), emptied head (two-line seat kept), a three-word head, a one-word head (one line, no break), six-row months (+54 tall on the narrow frames; desktop stays 704 because the panel is the taller half).

## Backline · layout 1 (plans/backline/layout-1.md, section 8, 2026-11-25)

Frames `1:6558` · `1:18328` · `1:19659` (835 / 1108.30 / 1103.50 tall; the harness reads 835.11 / 1108.19 / 1103.41 with the seeded June). **A block of its own, `BacklineCalendar`** (`EncoreSection.jsx`, ahead of `Calendar`), dispatched in `Calendar`'s own-tree line **after the seam**, handed `g = { month, cur, hit, line, step, pick }`: Headliner's five plus **`hit`**, the picked cell itself, whose `stub` the ticket prints. All date maths stays in `sectionVm`: `stub` (`Thu 12 June 9:00pm`, lower-cased by the block) is composed per cell beside `line` and `short`, for Backline's layout 1 alone.

- **The picture**: dark olive (the section's own seat, Scheme 2) under a torn paper head. A paper month card (`BL_TICKET`, grain at .5) turned **-0.8deg** with the repertoire card's two shadows and two `BacklineTape`s centred 34 in and 42 down at both top corners, turned -50 / +50; two 43 outlined squares round the TT2020 month (`june ` ink, `2025` olive); Archivo Condensed weekdays in olive; rows of 52 (52.61 at 390) with the frame's **2-on-1-off** rule as a repeating gradient. The picked day is an olive number inside **a hand-drawn circle**: the master's one path in a 112 × 71 box, 14 left and 9 above its cell and 28 wider than it, `preserveAspectRatio: none` with `vector-effect: non-scaling-stroke` and the width in cqw, `pointer-events: none`. A booked or past day has the family's no strike and no handler, **dimmed to .52, not the family's .38** (user call, 2026-11-26, past and booked alike, Backline alone; QA measured .38 on the card's paper at 2.18 : 1 against 11.65 for a free day, under the client's *calendar with no numbers* complaint; .52 computes 3.07 : 1 on `BL_TICKET`, QA's own method, and 3.08 with flat ink composited over the ground sampled from the render, grain included. A pixel sample of the drawn digits reads lower, 2.72–2.97, and reads a free day 8.6–10.4 by the same method: TT2020's thin antialiased strokes under-read). Editorial and Pop, which QA measured at 1.54 and 1.89, stay as they were. The month squares' dimmed end stays .38 (JP-152). `BACKLINE_CALENDAR` holds each width's numbers; the frame's px at all three widths; **nothing is centred in a taller box** (the 151.6 / 90 / 67 are padding), and the right column is top-aligned, so a six-week month grows only the card.
- **The head** is the heading field, lower-cased, TT2020 72 / 48 / 38: **cream up to the first comma, mustard after it** (no comma: all cream). The 1440 master paints that run in the band's own olive, so it vanishes (the "cut second line" seen at planning); the 768 and 390 masters paint it mustard, and every width does. It is fitted to its widest word (`vm.titleWordEms`, `ttEms`). Seed `CAL_HEADING_BACKLINE` (`Pick a date, we’ll do the rest.`), in `sectionVm` and `fieldSeed`.
- **The ticket** is turned +2.5deg, 210 tall at least, with 12 px bites (`blNotchMask`), the frame's two shadows as `drop-shadow()` on the turned wrapper (deviations 14 and 1, the SVG filter's own), and the **media's barcode** (its bar list is identical; `BacklineBarcode` gained `dotR`, 2 here against the media's 3.4). It prints `hit.stub`, **the town** (`vm.ticketTown`: the header's `location` up to its first comma, `townOf`, so `Manchester, UK` reads `Manchester`; JP-187, QA round 4, user call, 2026-12-04; the field, its cap and every other seat keep the whole value, and `findFieldNode` falls back to the town so the panel's Location box still lands here; `IDENTITY_READS.location.calendar.Backline = [0, 3]`) and the frame's words (the next bullet). **The date is never shrunk**: a long one wraps, as the 390 master's seeded one does. **With no day picked** (the published page whenever the opening date is past or booked, which with the seeded June 2025 is any visit today) the date's seat is a **blank dashed rule to be written on**; the prompt stands once, in the terminal line.
- **The section eyebrow** `07 ┈┈ BOOKING` (JP-196, 2026-11-30, reopening call 1 A; `notes/templates.md`, *Backline*, *The section eyebrows*): field `eyebrow` (`in: { Backline: [0] }`), seeded *Booking*, uncased, `#C7C59F`. **All three widths draw it**: at the right column's head at 1440, and below the month card with the head at 768 and 390. It stands in the old 44.94 seat, a minimum that stays when it is emptied. **Cap 39** (390 binds).
- **The ticket's words** (JP-187, 2026-11-30, reopening call 1 A): five fields read at this layout alone (`CAL_TICKET_BACKLINE`, `vm.calTicket`), uncased, upper-cased by CSS, each not drawn when emptied. `requestLabel` (`Booking request · Admit 120`, olive, Archivo Condensed 13 / 13 / 12; **its 22 stays when emptied**, so the date does not move), `kindLabel` (`Private party`, before the town, with a `·` that needs both), `pencilLabel` (`Pencilled in`), `gigLabel` (`Gig`, the stub's head) and `noLabel` (`No.`, the stub's foot). **The number is not a field**: it is the picked day as month then day (`0612`), composed per cell in `sectionVm` as `no`, beside `stub`; all date maths stays there. **With no day picked** every word, the stamp and the barcode are drawn, the date is the blank rule and **no number is drawn** (`No.` stands alone). An emptied `noLabel` takes the number with it.
  - **The kind line** runs 20 into the padding before the stub, so the seeded `Private party · Manchester, UK` stays on one line at 390 (the frame's town has no country). A longer pair wraps with **the town whole** (an inline block). Its line height is **14.2, not the frame's 13.8**: Archivo's text box is 14 at 12 px, so a wrapped town's box met the line above (`limits.mjs` read it as a collision; the type does not move).
  - **The `Pencilled in` stamp** is the ticket's sibling, as the frames set it: turned **-10deg** from the page, outside the ticket's turn, mask and shadow, **over** the ticket, a 3 px mustard border (asked at 3.01, since Chrome floors 2.9998 to 2 and drew it at 2 until the 2026-11-30 sweep; the desktop canvas, at .82, still draws 2), 167 × 42 at 22 px (154.59 × 40 at 20 at 390), its right edge 130 in and its foot 26 up (measured on the harness against the three frames, within a pixel). **It never wraps**: a phrase too long for that seat gives up the 130 and slides toward the stub (an empty flex span after it shrinks first), since a second line grew it upward into the town. The turn lifts a wider stamp's right end, so the text keeps `clear` under it (83 / 83 / 80, the seeded stamp's highest corner) **plus 4 per character past 12**. With the stamp emptied the foot is 26 again. Its wrapper takes no pointer, so the ticket under it stays clickable.
- **The foot**: a 2-on-1-off cream rule (`BL_RULE`) 48 under the content, the terminal line (`> ` and `_` are `aria-hidden` markup round the line) in TT2020 18, and the mustard `BacklinePill` to `calBookTo`. At 390 the line is held to **188** while there is a button (with none it takes the row): the master's 189.766 box breaks before `at`, which TT2020 here sets a hair narrower.
- **The month is fitted** between its squares (`month.ems` = `ttEms(label)`, `min(1em, 100cqi / ems)`, with 4 of air each side). Walked over all 24 months live at three widths: the least gap to a square is 3.47 px, at 390.
- **The picked number on the narrow masters is 14 px**, bound to the file's body-small token, among 24 / 22 numbers: read as a leak, and the block keeps the row's size.
- **Seeds and fields**: `heading` reads `[0, 1, 2, 3]`, `cta` `[0, 3]` (`Continue`, `CAL_CTA_LATTICE` widened to Backline in both places), `time` is the tail of both the line and the stub, `prompt` is the line while no day is cued, **`image` is not read** at layout 1 (`in: { Backline: [3] }`). `reach.mjs` (calendar, theme 8, 768 renders) agrees with every row.
- **Caps** (`limits.mjs calendar --themes=8 --designs=0 --upright --extra-lines=calendar.time,time,prompt,who.location,requestLabel,calendar.requestLabel,kindLabel,calendar.kindLabel`, then `--check` and `--seeds`: 0 failing, 0 over): `heading` **32** (1440: a longer one makes a third line), `time` **25** (390), `prompt` **47** (390), the town **48** (held; it measures 55 since JP-187's wider kind line, two lines allowed). The ticket's (JP-187, all bound at 390): `requestLabel` **40** (measures 48 on two lines), `kindLabel` **40** (measures 55, two lines), `pencilLabel` **15** (measures 27 by its box at 390, on the stamp that never wraps; held), `gigLabel` **13** (one line), `noLabel` **8** (measures 18). All at their caps at once were walked at three widths in prose and in wide capitals: the ticket grows, and in prose and in `W`s nothing meets anything else; a 15-`W` stamp hangs a few px over the ticket's foot at 1440. `cta` measured **40** and is **held to 12** as Lattice's, Paperback's and Headliner's, so the 390 foot's line keeps its room. Layouts 2–4 are Pop's rows, provisional.
- **Inline editing**: `heading`, `time`, `cta` and the five ticket words are hit at 1440 and 768; `prompt` is ledgered `Backline.0.calendar.prompt`. **`time` is drawn twice** (the ticket and the terminal line) and one slot printed by two nodes used to open from neither, so `INLINE_PART` gained the value **`'every'`** (this one key): any node that prints the part is the slot's. `photo-probe`: no slot. `focus-probe --prime --check`: 6 controls per width, 0 failing, 1 accepted (`prompt`'s box falls on the head, whose first words are its own; the Headliner case).
- **Live** (`&live=1`, a real mouse at three widths): 23 controls each take a click inside the page; a pick moves the circle, the stub and the line, a second click returns to the cued day, a past day takes none; the arrows walk June 2025 to May 2027 and back, dimmed and handler-less at the ends; Continue links `#form`. Walked: a long time and town, `September`, a six-week month, booked and past days with no cue, an emptied heading, town, time and button, a 28-letter one-word heading.

## Midcentury · layout 1 (plans/midcentury/layout-1.md, section 8, 2026-12-14)

Frames `208:36416` · `208:40304` · `208:42419` (835 / 835 / 681 tall; the harness reads 835.61 / 834.97 / 680.91 with the seeded June). **A block of its own, `MidcenturyCalendar`** (`EncoreSection.jsx`, ahead of `Calendar`), dispatched in `Calendar`'s own-tree line **after the seam**, handed Headliner's `g = { month, cur, line, step, pick }`, so the arrows, the pick and the foot are the one seam in a sixth picture. All date maths stays in `sectionVm`.

- **The picture**: a cream band (Scheme 2, the section's own seat; no `cardOnPage`), the card 96 / 77 / 58 down and 48.96 / 26.112 / 24 in (`MIDCENTURY_CAL`, the frame's px at all three widths, `u(v)` in cqw, `vm.pad` `'0px'` on the Midcentury line in `EncoreBuilder.jsx`). **One hairlined card on a 12-column grid** (a line-coloured ground, `gap` and `padding` 1 px, cream cells), **each master's own**: at 1440 the month cell (6 columns, 560 at least, padded 40) beside a flat navy panel (3) with a clay disc 0.62 of its width, centred, and a cream panel (3) with a 4 × 4 navy dot grid (`McDots`, 14.112 at a 42 pitch, 97.07 in and 81.135 down) and a rust half disc of 280 (`McDome`) on its floor; at 768 the month cell (8, 598 at least, padded 34 / 30) beside the navy panel (4, a 147.094 disc) and **no dot panel**; at 390 the month cell alone (padded 28 / 20). The foot spans the card, under a hairline at 1440 and 768 and **straight under the month at 390, where the master draws no rule** (user call, 2026-12-14: follow the frame).
- **The hairlines follow each master**: `MC_HAIR` (`#D9C4A8`) at 1440, clay (`s.onScheme[4].bg`) at 768 and 390, as the pricing's. Inks: navy `O[8].bg` for the month, squares, weekdays, days and dots; rust `O[5].bg` for the picked cell, the half disc and Continue, under white `O[5].tx`.
- **The month head**: two 48 squares, a 2 px navy border in px (a cqw border floors), each round an `McArrow` 16 × 12. The month is League Spartan Bold 52 / 42 / 34, upper-cased by CSS, lh .88, **fitted to the room between the squares with 8 of air a side** (`month.ems` for Midcentury's layout 1 is `spartanEms(label.toUpperCase())` plus the 0.005em tracking per letter, in `calMonths`; the span `min(1em, 100cqi / ems)` in a container whose own size is the frame's). The row keeps the squares' 48, so a shrunk month moves nothing. Walked live over the window's 24 months at three widths: the least gap to a square is 7.98 px (the 8), no sideways scroll; `December 2026` and `September` shrink at 768 and 390.
- **The grid**: 22 under the head, a weekday row of 38 (Space Mono **Italic** 13, the real italic) and day rows of 60 (Space Mono 16, centred). The lead blanks and the last row's tail are cream cells, so the grid is whole weeks. **A booked or past day is the family's** (no strike, no handler) and is dimmed to .38 **on its numeral alone**, since a dimmed cell would let the hairline ground through its cream. A second click on the lit day unlights it.
- **The panels are pinned to the five-week month's height** (the month cell's `min-height`), so a six-week month grows the grid inside the cell at 1440 and 768 (835 stays) and the art never rescales; **at 390 the card grows by a row** (742 for a six-week month, 620 for February 2026's four).
- **The foot**: 80 at least, padded 16 / 16 / 16 / 40 (30 at 768, 20 at 390). The line (Space Mono 16, lh 1.25) takes the remainder and wraps (three lines at 390, as the master's `Enquiry for / Thursday, June / 12 at 9:00pm`), and `Continue →` is `MidcenturyPill` filled rust (`bg` / `fg`); live it links `calBookTo`, cued or not (Lattice's rule), and an emptied `cta` drops it. The line is plain text, never the link.
- **Seeds and fields**: no heading (`heading`'s `in` has no Midcentury 0, and the `CAL_HEADING_1` "Book Now" line in `EncoreBuilder.jsx` excludes Midcentury), no eyebrow (`EYEBROWS.Midcentury` has no calendar row); `cta` `Continue` (`CAL_CTA_LATTICE`, widened to Midcentury in `sectionVm` and `fieldSeed`; hint updated); `prompt` is the line while no day is cued; `time` the line's tail; **`image` is not read** at layout 1 (`in: { Midcentury: [3] }`, hint updated).
- **Caps** (`limits.mjs calendar --themes=9 --designs=0 --extra-lines=time,prompt`, then `--check` (0 failing) and `--seeds` (0 over)): `time` **15** (the seeded stage reads 23 at 390, but the window's longest date, `Wednesday, September 30`, fills three of the 390 line's lines, so 15 keeps any date at four lines beside the seeded `Continue` (five beside a 12-letter button) and one line at 768 and 1440: a judgement call; 16 makes five), `prompt` **44** (390, four lines), `cta` measured **29** and **held to 12** as Lattice's, Paperback's, Headliner's and Backline's, so the 390 line keeps its room. Layouts 2–4 are what `specAt` resolved before (Headliner's: `time` `[_, null, null, 37]`, `prompt` `[_, 24, 36, 50]`; `cta`'s `'*'` 24 at layout 4). Re-checked beside the neighbours: a 15-letter time on September 30 with a 12-`W` button (five lines at 390, the card 720.91; nothing meets), and a 44-letter prompt (clamped) beside a 12-letter button with the 30th booked: no overlap, no sideways scroll at any width. **No `IDENTITY_CHARS.calendar` row** (`who.*` unseen).
- **Inline editing**: `time` and `cta` are hit at 1440 and 768 (0 WRONG / NOT-RESTORED / MISSING / UNREACHED, 0 dead click); `prompt` is ledgered `Midcentury.0.calendar.prompt` (shows only while no day is cued; the canvas opens with one cued). `focus-probe --prime --check`: 4 controls a width, 0 failing. `photo-probe` (`--check`, `--blank`, `--drop`) and `photo-aspect`: PASS, no slot.
- **Mouse only** (user call, 2026-12-14): the arrows and days take no keyboard, as every other template's calendar.
- **Live** (`&live=1`, a real mouse at three widths, seeded and with `today=2026-12-14`): the arrows step June 2025 to July and back, dimmed (.38) and handler-less at the window's ends (June 2025 and May 2027; December 2026 and November 2028 from today); a day picks and the line follows, a second click returns to the cued day (or to the prompt with none); a past day takes no click; Continue links `#form`; no console error. **Today's first paint** is December 2026 with no cue: the prompt in the foot, no rust cell, the back arrow dimmed, two lead blanks.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 8, 2026-12-17)

`MidcenturyCalendar2` / `MC2_CALENDAR` (`EncoreSection.jsx`, after `PaperbackCalendar2`), dispatched from `Calendar`'s `s.v1` branch
ahead of Paperback's line with the same `g` (`cur`, `setSel`, `blocked`). Frames `208:23433` (in the wrapper `208:23430`) /
`208:3963` / `208:6950`, a brown band (`SCHEMES_OF.Midcentury[1].calendar`, Scheme 6), straight against its neighbours.

- **The stage** is the root (`content-box`, padded by the surplus, `u(v)` in `cqw`; `'calendar'` in `MC2_STAGES`). One column
  19.8 / 18.9 / 14.34 apart inside 86.4 / 77 / 53.99 over 49 / 26 / 22.34: the head row, a cream rule at 50 %, the heading row,
  the list. The 1440 band is a 0.9 import, taken as drawn. The 768 foot is 75.33 (the frame clips 838.67 of content at 837).
- **The head row**: `eyebrow` (`vm.calKicker`, seeded `Book <first name>®` by `cal2KickerOf`, League Spartan 27 / 25 / 20) and the
  tabs (`vm.calTabs`, Space Mono 13 / 12 / 10), apart; the row wraps the tabs under the line when they do not fit. The first tab
  carries a drawn dot (0.77em in a 1.39em cell); 390 draws that tab alone. Live each tab is a link (`calendar`, `pricing`,
  `form`), drawn while its section is on the page. Seeds: `CAL2_MIDCENTURY`, read by `sectionVm` (`cal2`, which picks the table by
  template for Paperback's whole layout-2 arm) and `fieldSeed`.
- **The heading row**: the heading (seeded `Find a date that works for your event`, 54 / 52 / 39, fitted by `vm.titleWordEms` in
  the frame's 756 / 533 / 345.3 box) and, at 1440 and 768, `dateLabel` and `availLabel` as one line (`Date ↓ · Availability ↓`,
  80 %) on its foot: hugging the right edge at 1440, left-aligned in the frame's 167 cell at 768, wrapping there when long.
- **The rows** (`vm.calSlots`, 5.4 / 6 / 5.59 apart): the picked one rust with white ink and a navy arrow disc, the others navy
  with cream ink, an outlined disc and a cream foot rule **inside the box**, so the picked row is the rule's height shorter
  (129.6 / 130.5 at 1440). Each: the mark in a column of a **set** width (225 / 215 / 126.54; the widest, `NOV 30`, is 231 at 1440 and runs 6 px into the
  gap, so every row's weekday keeps one x), the weekday over `kind`, `From` small over the
  amount (`slotPriceParts`), the disc (`McArrow`). **390**: the short weekday, no `From`, no disc. All four rows are one layout
  (user call: the 1440 frame's first row holds its price 133 px in, the import's). Heights are minimums.
- **Live** (user call: Paperback's four answers): a click on an open row picks it and the rust follows; a second click unpicks,
  and the cued day (the first row on a seeded page, counted from today) is rust again. The arrow is the Book link (`calBookTo`:
  the form, else pricing), named by `slotCta`, and picks its row too. A booked or past row dims its content to .38, is no button
  and its arrow no link. **At 390 a picked date leads nowhere** (no disc; user call, on the open-calls list). On the canvas it is
  a picture.
- **Keyboard**: each row's date, weekday and price is one `role="button"` beside the arrow link (never round it), Enter and
  Space, `aria-pressed`; the tabs and arrows are links. All take `.hv-focus`, `--hvRing` cream on the root when live.
- **The half-disc** (`McDome dir="down"`, rust) stands at each frame's own seat (user call): 39.6 under the top edge over the
  tabs at 1440, 20 over the foot at the right at 768 (so it follows a growing list), none at 390.
- **Caps** (`limits.mjs calendar --themes=9 --designs=1`, `--check` with no flag): heading 41, kind 15, price 21, availability
  label 15, date label 7; the line 20 by direct measure (what keeps the tabs on its row at 390: the probe cannot see a row
  wrap); the tabs 24 by hand (Paperback's, under the direct measure). `prompt` is not read at this design.
- **Ledger**: `INLINE_OFF` `Midcentury.1.calendar.slotCta` (not printed). The shared `*.1.calendar` rows (`INLINE_PART`
  `dateLabel`, `INLINE_LINES` `availLabel`) and `findFieldNode`'s begins-with rank for the two labels apply as they stand; the
  inline editor's two-part slot price names both templates.
- **Testing**: the live harness needs `&today=` for the rows to count from a day, and `booked` is a list of ISO days.

## Headliner · layout 2 (plans/headliner/layout-2.md, section 8, 2026-12-20)

`HeadlinerCalendar2` / `HL2_CALENDAR` (`EncoreSection.jsx`, after `MidcenturyCalendar2`), dispatched from `Calendar`'s `s.v1` branch beside
Midcentury's line with its `g` and one key more, `picked` (below). Frames `208:12027` (in the wrapper `208:12024`, no fill) / `208:19405` /
`208:24338`, an ink band (`SCHEMES_OF.Headliner[1].calendar`, Scheme 7), straight against its neighbours.

- **The gate is `COPY2.calendar`** (Paperback, Midcentury, Headliner). `sectionVm`'s layout-2 arm (`cal2`), the seeded heading, `fieldSeed`, `slotsSeed`,
  the inline editor's two-part slot price and `limits.mjs`'s price samples all read it, so a later template takes the six by adding a row. **The line over the
  heading is not in the row**: it is a function of the artist's name (`cal2KickerOf`), and a function there would reach `eyebrow2Of` and `fieldSeed` as if it
  were words. `sectionVm` and `fieldSeed` call it wherever the template has a row.
- **The stage** is the root (`u(v)` in `cqw`; `'calendar'` in `HL2_STAGES`), the frame's own numbers at three widths, **rules and outlines 2 px, unscaled**.
  One column 19.8 / 18.9 / 14.34 apart inside 86.4 / 77 / 53.99 over **116.1** / 26 / 22.34: at 1440 the frame insets this section further than its neighbours (49).
  Heights are the content's sums, so fewer dates make a shorter block.
- **The head row**: the line (27 / 26 / 20) and the tabs (12.6 / 12 / 10), the first behind a drawn dot (`HeadlinerGlyph` `dot`: Anton holds no `●`); 390 draws that
  tab alone. Live each is a link. Under it a solid sand rule.
- **The heading row**: the heading (54 / 52 / 39) in the frame's **text box**, 507.86 / 462.39 / 345.32 wide, not the wider frame round it, so its lines break where
  the frame's do; a third line for longer copy (user call). The two labels are one line on its foot, hugging the right edge, at 1440 and 768. **The block
  arrow** (`HeadlinerBlockArrow`, 125.64 wide, 1440 alone) hangs off this row's top right; `rowMin` 106 keeps the labels under it when the heading is one
  line. With the heading and both labels emptied the row goes, and the arrow with it.
- **The rows** (128.7 / 119.31 / 107.98 tall, 5.4 / 6 / 5.59 apart): the picked one orange with `HL2_INK` type and a black square, the others sand on the ink with
  an outlined square; the foot rule is inside the box, black on the orange. Mark in a column of a set width, weekday over `kind`, `From` over the amount,
  `HeadlinerGlyph` `thin` in the square (Inter Tight's served file holds no `→`). **390 at rest**: short weekday, no `From`, no square.
- **Live** (user call: Midcentury's answers): a click picks a row and the orange follows, a second click unpicks; the arrow is the Book link. Booked and past rows dim to .38
  and link nowhere. On the canvas it is a picture.
- **At 390 a tapped row gains a 35 px black square with the arrow to the form, and its price moves left** (user call, the one departure from Paperback and Midcentury,
  where a picked date leads nowhere on a phone). It shows for **the visitor's own pick alone** (`g.picked`, `!!sel && cur === sel`), never the resting cue, so the page at rest is the
  frame's; unpicking removes it, and with neither a form nor pricing on the page it is not drawn.
- **Keyboard**: each row's date, weekday and price is one `role="button"` beside the arrow, Enter and Space, `aria-pressed`. `.hv-focus`, `--hvRing` sand on the root and
  black on the orange row: 11 stops at 1440 and 768, 5 at 390 (6 after a pick).
- **Caps** (`limits.mjs calendar --themes=7 --designs=1 --check --extra-lines=heading`): heading 50 (three lines, counted; the probe alone allows 59, which runs to four
  under two samples), kind 15, tabs 24. **Four are set by combinations the probe cannot see**: the line 28 (beside the tab at 390; alone, 34), the
  labels 14 and 28 (the pair on one line at 768; alone, 33 and 40), price 18 (one line at 390, where the probe finds no seat; 25 without). At 390 a row whose kind and price
  are both near their caps wraps the kind at rest, and the price too once tapped, inside the row's own height (one unbroken word grows it). **Anton has no Cyrillic**: a heading in it at the cap falls to a
  wider face and takes five lines; the block grows and nothing collides.
- **Ledger**: `INLINE_OFF` `Headliner.1.calendar.slotCta`. `prompt` is not read at this design.

## Backline · layout 2 (plans/backline/layout-2.md, section 8, 2026-12-22)

`BacklineCalendar2` / `BL2_CALENDAR` (`EncoreSection.jsx`, after `HeadlinerCalendar2`), dispatched from `Calendar`'s `s.v1` branch with Headliner's `g`. Frames `208:51272` (in the
wrapper `208:51269`) / `208:50178` / `208:58323`: a pale band (`SCHEMES_OF.Backline[1].calendar`, Scheme 9) with the dates as four turned paper strips.

- **It joined by adding `CAL2_BACKLINE` to `COPY2.calendar`**; the line over the heading is `cal2KickerOf`'s, as Headliner's.
- **The head is torn at all three widths** (user call), where the 1440 frame meets the pricing straight. `vm.seamAbove` colours it, khaki when no neighbour is named and none under a pale one. The desktop's
  start on its strip (`SEAM_START.calendar[0]`, 0) is our own; its lowest tooth stops about 28 px over the first line.
- **The stage** is the root (`'calendar'` in `BL2_STAGES`), the frame's own numbers at three widths, rules and edges 1 px. Heights are the content's sums, so fewer dates make a shorter block.
- **The strips** turn −0.4 / +0.4 / −0.3 / +0.3 degrees and repeat. They turn about their centre; at 1440 they hang from their higher top corner (`hang`), 3.5 to 4.7 px lower, which is where that import stands them.
  The picked one is mustard with no shadow. **All are one height** (124.65 / 116.5 / 97.275, the mean of the frames' two, whose picked strip has no border), or a pick would move the list.
- **The heading** keeps to the frame's text box (556.68 / 580 / 345.3), so its lines break where the frame's do, and is fitted to its widest word (`vm.titleWordEms`). **Han, kana and Hangul wrap at full size** (`unbrokenRuns`; user call, the sweep, 2026-12-23), so a Japanese heading takes more lines and the band grows (at the cap 55: 6 / 5 / 6 lines).
- **Live** (user call: Headliner's answers): a click picks a strip and the mustard follows, a second unpicks; the tabs are links; the arrow is the Book link. At 390 only the strip the visitor picked (`g.picked`)
  gains a 34 px arrow to the form. **Booked and past strips dim to .52** (user call, layout 1's value: about 3.2:1; the small labels drop their own .8 and .75 there, or they would go under it), link nowhere and cannot be picked. The template's sample dates move with today, so they are never past.
- **Keyboard**: 11 stops at 1440 and 768, 5 at 390 (6 after a pick), ringed in ink on pale and on mustard. The canvas keeps none.
- **Packages is a link to the pricing section** and prints no list here; the strips' prices are the dates' own.
- **Caps** (`limits.mjs calendar --themes=8 --designs=1 --upright --check --extra-lines=heading,dateLabel,availLabel,slots.price`): heading 55 (57 at 390, on four lines), kind 15, tabs 24. Three are set by what the probe cannot see:
  the line 23 (alone it holds 34 at 390), the labels 14 and 24 (together at most three lines of words at 768, four of `W`s), the price 18 (two lines at 390). An 18-character price in Japanese grows its strip by 41 px at 390 once tapped, the one copy at a cap that moves the list.
- **Ledger**: `INLINE_OFF` `Backline.1.calendar.slotCta`. `prompt` is no longer read at this design; `eyebrow` is layout 1's words too, one copy.

## Lattice · layout 2 (plans/lattice/layout-2.md, section 8, 2026-12-24)

`LatticeCalendar2` / `LT2_CALENDAR` (`EncoreSection.jsx`, before `Calendar`), dispatched from `Calendar`'s `s.v1` branch with Headliner's `g`. Frames `208:4930` (in the
wrapper `208:4927`) / `208:9996` / `208:13875`: a flat near-black band (Scheme 3, `#262626`) with the dates as four rounded strips. The behaviour is Headliner's (above); what is Lattice's own:

- **It joined by adding `CAL2_LATTICE` to `COPY2.calendar`**; the line over the heading is `cal2KickerOf`'s. **It prints no number and is not in `EYEBROW2_NO`**, so the map after it stays 003 on a seeded page.
- **The strips**: the picked one is `s.onScheme[5].bg` (orange) with `.tx` (`#111`), the others `s.box3` with `LT2_CARD_EDGE` (`#3D3D3D`, in no scheme). **All are one height**, the orange one with an edge in its own colour: the
  frames' picked strip has no border and is about 2 px shorter, and a pick would move the list.
- **The stage** is `vm.pad`'s (`'calendar'` in `LT2_STAGES`), rules and edges 1 px. **Heights are minimums** (user call): 861 / 837 / 699 are the content's own sums, so fewer dates make a shorter block.
- **The heading's box is 506 at 768**, not the frame's 520.8: the stand-in face is narrow enough to set `Find a date that works` (514) on one line there, and the frame breaks after *that*. It is fitted to its widest unbroken run
  (`vm.titleWordEms`), so Han, kana and Hangul wrap at full size.
- **The labels** (`Date ↓ · Availability ↓`) stand beside the heading's last line at 1440, a line above its foot, as that frame has them, and on its foot at 768; 390 draws none.
- **At 390 only the strip a visitor tapped gains the arrow** (user call; `g.picked`, never the resting cue): a 35 px square, with closer gaps. The price moves left. **The kind keeps its longest word whole** (`Anniversary`), and the date's column gives up its spare
  width for it, so the weekday moves only beside a kind or a price that needs the room. An amount is fitted by its widest word (`vm.calSlots[].amountEms`, Lattice's design 1 alone) to the tapped strip's room, so a tap changes no size.
- **The strip's padding is written whole, four sides.** With `padding` and a `paddingRight` beside it, React clears the right side when a tap is undone and the price sticks to the edge.
- **Booked and past strips dim to .52** (user call; 5.1:1 on the strip), the small labels dropping their own .8 and .75; they link nowhere and cannot be picked.
- **Drawn signs**: `thin` in `latticeArt.jsx`, the frames' Inter arrow (`208:4964`), and the tab's `dot`. `↓` is in the served face.
- **Keyboard**: 11 stops at 1440 and 768, 5 at 390 (6 after a pick). The ring (`--hvRing`) is pale on the dark ground and near-black on the orange strip and its arrow. The canvas keeps none.
- **Caps** (`limits.mjs calendar --themes=5 --designs=1 --check --extra-lines=heading,slots.price,slots.kind,dateLabel,availLabel`): heading 55 (60 at 390, on four lines), line 28, kind 18 (12 until the sweep, user call, 2026-12-28: `Corporate event` was cut; two lines at 390 with no height moved, one at 1440 and 768; measured 20), price 21 (a range, `From £2,000 – £3,500`, whole; two lines at 390),
  labels 14 and 24 (together two or three lines at 768), tabs 24. The probe cannot see the price at 390, nor a tapped strip.
- **The name in `Book Kai®` has no cap** (`calendar.who.title`, unseen by the probe, since the line is composed). Looked at in session 13: a long first name wraps, the tabs drop under it at 768 and 390, and the band grows (up to 76 px for 40 `W`s).
- **Ledger**: `INLINE_OFF` `Lattice.1.calendar.slotCta`; the labels ride the `*.1.calendar` rows. `prompt` is no longer read at this design.
