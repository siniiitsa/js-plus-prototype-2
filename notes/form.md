# The enquiry form — working notes

> **Four layouts, named (2026-11-16, user call, every template).** The picker offered six rows for four designs;
> `CATS.form.n` is now 4 and the rows read *Classic form · Price & form · Simple form · Step by step*
> (`LAYOUT_NAMES` / `layoutLabel()` in `data.js`, shared by `LayoutPicker` and `makeVm`'s `layoutLabel`). A stored
> `arch` 4 / 5 (an in-session draft, a restored removed section, a harness `&arch=`) folds onto 1 / 2 through
> `pageLayout`, content untouched; nothing else moved.

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **The enquiry form fills in and sends, in the published tab only.** It was the last §10.2
  section whose every control was a picture, and the one the whole page points at:
  `CTA_TARGETS.book` starts at `form`, so the header's Book Now, the pricing pills and the
  calendar's foot pill all scroll the visitor to a set of `<span>`s. Four of its seven values also
  bypassed `cv()` — `FORM_PROMISES`, `FORM_FIELDS`, `FORM_TYPES`, `FORM_MESSAGE` were constants —
  and `email` was a field that edited nothing, `cta`'s and `para`'s state on the calendar. It is
  now what the form is *for*: **the submit is a `mailto:`**, composed by `enquiryMailto()` in
  `data.js` beside `extUrl()` (whose comment already said a `mailto:` is passed through untouched),
  bound in `sectionVm` over the address and labels, and rendered as an **`<a href>`, never a
  `<form>`**. That is load-bearing: a `<form>` here has no action, so submitting it — which an
  Enter key in any text box does — posts to `<base href>`, the opener's URL, and the published tab
  reloads into the builder. The `document.write` failure through a different door. There is no
  `<form>` element in the section and there must never be one; with none, Enter does nothing at
  all. The `<a>` is also what makes the whole thing testable from the opener: fill the boxes
  synthetically and read the composed address off `getAttribute('href')`. An empty `email`, or
  one `emailProblem()` in `data.js` refuses (JP-049 — the one email test, which `urlProblem`'s
  `mailto:` branch and `formErrors` ask too; a pasted `mailto:` is taken off, and the field is a
  `UrlInput` taught `check={emailProblem}`), composes to `''` and the pill goes back to being a span — the Soundcloud rule, not the gallery's
  hide-the-row rule: a form the artist has not addressed is still the picture their page is built
  around. The chip starts at **0**, not the `-1` the player's `cur`, the gallery's `pick`, the
  map's `sel` and the calendar's `''` start at — the frame draws chip 0 filled, so here the
  picture *is* a choice, and pricing's `active` pins 0 on the canvas for the same reason; do not
  "fix" it to -1. It is clamped for pricing's reason too, since Publish re-renders the tab that is
  already open. `showTypes` is `s.v0 && nTypes`, and the **mailto reads it rather than the count**:
  a layout that draws no chip row sends the bare `Enquiry` rather than claiming a type
  the visitor was never offered. **No palette has a red**, so a refused box is an *inset* rule in
  `ctlInk` — inset, so the frame's stated 60 does not grow — under a prompt line (Lime's boxes
  are pills, so there its hairline thickens to a 2px inset ring of full ink, layout 2's rule; Grunge's idle
  ring is already full black, so its refused box is 2px of `s.tx` — colour, not weight alone,
  Lime's layout-4 rule; Editorial's idle mark is a 56% dashed rule under the box, so a refusal
  drops the dashes for a solid 2px inset rule of full paper — colour, weight and dash at once;
  Pop's boxes are Lime's pills in a 31% white hairline on its pink half, so a refusal is a 2px
  inset ring of the half's own full white — colour and weight at once);
  errors are
  `useState`, set on a refused submit and taken again on every keystroke after it (below, *Feedback after a
  refusal*), because there is still no effect in the file. A valid submit swaps the **mustard half only** for a confirmation
  that prints the address in **plain text**, since a browser that opened no mail app must still
  show one; the olive half, the shell and the one sheet of grain do not move, and *Write another*
  keeps what was typed. Two more rules: the boxes are **paired two to a row in `sectionVm`**
  (`vm.formRows`), not auto-flowed, because all three frames space the two fields *inside* a row
  by 12 (10 at 390) and the rows themselves by the panel's own 14 — one grid has a single
  `rowGap` — and an odd count trails one half-width cell, the pricing deck's rule; and a published
  placeholder draws at `::placeholder`'s `.45` where the canvas span draws it full, which is
  **Repertoire's accepted diff**, not a new one, and is why no fourth `.hv-*` class was added.
  *(Reversed for layouts 2 and 3 by JP-093, user call, 2026-10-01: there the placeholder is the
  box's only label, so their inputs set `--ph: 1` and it draws full, below. Layouts 1 and 4 keep
  the .45, since their placeholder is a hint under a label, Pop's layout 1 aside.)*
  *(Reversed for Pop's layout 1 by JP-119, user call, 2026-10-08: its frame fills the hint white
  at 80%, which the canvas span always drew (`POP_FORM.ph`, read as `G.ph`). So each live box
  sets `--ph: 0.8` on its own style, never in `box()`, gated on `G.ph`: the seed's four inputs
  and the message. The colour needs nothing, since `::placeholder` inherits the box's `G.on`,
  `S3.text3` white. The published tab now draws the frame's 3.0 : 1 on the `#EE138B` box, where
  the .45 drew 1.7 : 1. Lime's, Grunge's and Editorial's layout 1 share the block and keep the
  .45, as does every layout 4.)*
  **Everything in this paragraph from "The chip starts at 0" on is layout 1's**: layout 2 is a
  narrow sidebar card on a full-bleed mustard sheet (pale under Lime; Grunge's frame paints no
  sheet at all, its Scheme 4 being its Scheme 1; under Editorial the sheet is the root's own
  terracotta, the section seated on Scheme 4; under Pop the root's own blue, Scheme 4 again, with
  the card a lime nested Scheme 2 read through `s.onScheme[2]`), and it shares the seam whole rather than
  growing one — the same `vals`, the same `errs`, the same `sent`, the same `<a href="mailto:">`
  and the same *Write another*. What it does not draw is the chip row (so `showTypes` stays
  `!!s.v0 && nTypes` and its mailto sends the bare `Enquiry`), the message textarea, or the
  boxes' placeholders: its box holds the field's **label** instead, uppercased as a *string* so
  the live input can carry it as a placeholder without also shouting whatever the visitor types,
  which is what keeps the published first paint the canvas's picture. The input also sets
  `--ph: 1` inline, so that placeholder draws at full strength, as the canvas span does, where
  `index.css`'s `var(--ph, .45)` dims every hint (JP-093). Its refused box thickens an
  inset **ring** where layout 1 draws an inset rule — a rule under a 999px pill reads as a smear
  (under Lime the ring is 2px of full ink, Lime's layout-1 rule, and under Grunge 2px of `s.tx`,
  the idle ring being the white 15%; Editorial's boxes are square and dashed 6, 6 in full ink, so
  its refusal drops the dash for a solid 2px ring of paper — colour, weight and dash at once; Pop's
  are Lime's pills in a 1px hairline of full violet on the lime card, so a refusal is 2px of the
  card's own pink, `G.badRing` — colour and weight at once) —
  and its card carries the frame's price row, `★★★★★ 42 bookings` line, "Check Availability"
  label and "No charge to enquire" line as fields seeded with the frame's copy (`price`,
  `priceUnit`, `bookings`, `cta`, `note`), each dropping when emptied except the label, which is
  the submit and falls back to `button` (Lime's card draws all five, the stars in ink, since
  Scheme 4 binds both of the line's colours to it; Grunge's, Editorial's and Pop's line is two-tone, the
  stars in the accent — paper under Editorial, the card's pink under Pop — and the count in ink). The stage photograph above the heading is
  `FIELDS.form.photo`, a **third single-photo slot** beside `image` and `avatar`, because this
  section's `image` **is** the artist: the header's pair is the other way up,
  and layout 1 has drawn `image` as the 48px circle since it was fitted.
  **The credit row yields at 390** (JP-120, user call, 2026-10-07, every template): the
  promises / credit row was a no-wrap space-between row with the credit `flex: 'none'`, so a
  long name squeezed the promises to a word a line and, under Editorial's Gloock, ran past the
  page (*Maximilian Featherstonehaugh*, 375 wide on a 370 measure). At 390 the row now wraps as
  1440's does, the promises hold half of it (`flex: '1 1 0'` floored at `50%` less half the gap —
  a zero basis, because the line break reads the flex-base size and the promises' max-content
  would have wrapped Kai Mercer's credit too), and the credit shrinks (`0 1 auto`), so a name
  wider than the other half stands under the promises and wraps between words, inside one with
  `break-word`. The seeded name keeps the frame's row (its credit is 128–169 of 370); only the
  promises' box widens into the space-between gap. 1440 and 768 do not move.
  **Layout 3 is layout 2's card again, beside a display head instead of under a
  photograph**, and it shares the seam whole for the second time — the same `vals`, the
  same `errs`, the same `sent`, the same `<a href="mailto:">`, the same *Write another*,
  the same label-in-the-box and the same bare `Enquiry` subject, since `showTypes` is
  still `!!s.v0`. What it does not draw is the portrait, so **`image` now reaches layouts
  1 and 2 alone** — the frame has no credit row. Its eyebrow is `available`, seeded with
  the frame's "Available 2025 / 2026" and emptiable; `para` takes the paragraph under the
  head; and the card carries **layout 2's own card fields** — the price row, the
  `★★★★★ 42 bookings` line, the `cta` submit label and the `note` line under the pill —
  because it is the same card component (QA, 2026-09-15). So `promises` skips layout 3:
  layouts 1 and 2 read it (layout 4 numbers `steps` instead, JP-079). **Its head is the frame's, off the artist's name**
  (JP-070, user call, 2026-09-29): every layout-3 frame reads "Book Kai for / your event",
  naming its mock artist, so with `heading` absent `sectionVm` resolves `formHeading3(name)`,
  "Book {name} for\nyour event" (the break folds to a space here), and `EditPanel`'s chain
  carries the same arm, `copyrightOf()`'s rule; a typed head stops following the name and an
  emptied one stays empty. Under Lime and Grunge a refused box takes layout 2's 2px
  ring of full ink, and under Editorial — whose card and boxes are square, dashed 10, 10 and
  6, 6 in terracotta on the paper page — the dash gives way to a solid 2px ring of ink `s.tx`
  (colour, weight and dash at once). Under Pop the section is the white page with no band and
  the card a nested Scheme 2 node, so every card leaf reads `s.onScheme[2]` (the block's
  `card`, `s` itself under the twins): `box/1` `#D7FF23` in a 1px violet hairline, its boxes
  the same pills, its pill pink lettered and disced in Scheme 2's `sem/bg` lime — the block's
  own `pill()`, not `BookPill`, so the trap was `s.bg`'s white, not `pillBg`'s black — and a
  refusal is 2px of the card's own pink, layout 2's Pop call (colour and weight at once).
  Under Lime, Editorial and Pop the desktop
  head shrinks to fit its widest word in the half column (`vm.titleWordEms`, beside
  `navNameEms` and the header card's `vm.cardNameEms`, JP-062) rather than breaking inside it —
  Grunge's Anton at 0.75 set the old seed's UNFORGETTABLE.
  at 484 against the 501 column, so the key was measured and left out for Grunge here.
  Editorial's arm is Gloock's (`gloockEms` × `faceK`, `navFace`'s table), one table for this
  head at design 2 and its layout-1 statement (below), both set at Gloock's one weight, 400
  (`plans/editorial/display-face.md` step 3; Noto's 540 and Bold tables are gone). Pop's is
  Titan's (`titanEms` × `faceK`, `navFace`'s table), read by this head and by its layout-1
  statement, which fits the frame's fixed 313.43 box rather than its column. The old seed
  set at 100 under Lime and 70 under Editorial; the name-derived one fits at the ramp's 107 and
  97, and Pop's 67 (65.66 faced), so the fit bites only on a long word the artist types or a
  long one-word name.
  Two things in the branch are not the frame's: its `flex-[1_0_0]` halves are written as
  two `minmax(0, 1fr)` grid columns, because a zero flex-basis resolves against the
  *content* box whatever `box-sizing` says and the padded card came out 41 wider than the
  block beside it; and the card's stated `sticky` is dropped rather than written inert,
  since the frame's own `items-center` gives it nowhere to travel where layout 2's
  `alignSelf: stretch` made it real.
  **Layout 4 is the editorial band, and it shares the seam whole for the third time** —
  the same `vals`, `errs`, `sent`, `<a href="mailto:">` and *Write another*, so its whole
  live surface is four handlers and the only line outside the branch is one comment. It
  is a display head over a 4px mustard rule (1px of `s.stroke1` under Lime, 1px of
  `s.stroke2` under Grunge, 1px of `s.stroke2` dashed 10, 10 under Editorial, 1px of
  `s.stroke1` under Pop, which is full pink there), a small-caps
  line under it (`FIELDS.form.sub`, layout 4 alone, emptiable),
  and then two columns: the boxes over a mustard submit pill (pale `s.tx` under Lime, white
  under Grunge, ink under Editorial, violet under Pop), and the artist's steps numbered
  01 / 02 / 03 beside them. **Its head, that line and its pill seed the frame's own copy**
  (JP-054, user call, 2026-09-23; Retro's frame and Lime's agree, so no theme gate — Grunge's
  and Editorial's masters print the component's unoverridden "KAI MERCER" and keep the shared
  seed, a named diff and the user's call, JP-081's reply):
  `FORM_HEADING_4` "Contact Us" joins `HEADING_4`, `sub` defaults to `FORM_SUB_4` "Enquire"
  (the line printed `s.brand` until then), and `button` falls back to `FORM_BTN_4` "Check
  Availability" at this layout and "Book Now" at the others — each resolved in `sectionVm`
  **and** in `EditPanel`'s fallback chain. *(Since JP-089, user call, 2026-09-30: layout 1 under
  Lime, Grunge and Editorial falls back to `FORM_BTN_1` "Enquire", their frames' submit, where
  Retro's frame reads Book Now. `formBtnSeed(themeName, d)` in `data.js` is the one expression
  both callers use. Pop's frame reads Enquire too (964:58632), named beside `limeTreeTheme()`
  there until Pop's layout-4 sweep folded it inside. Layouts 2 and 3's `formCta` falls back to `button` only when its own `cta` is
  emptied, and `d` is 1 or 2 there, so it still reads Book Now.)* **So do its boxes** (JP-054 again, user call,
  2026-09-24, reversing the 2026-09-23 "the boxes stay the artist's one list"): with `fields`
  absent, layout 4 seeds `FORM_FIELDS_4`, the frame's five — Your name, Email, Event date,
  Event type, Location over its own placeholders, one `email` row so the guard holds, and the
  frame's Message being the `message` textarea — where layout 1 seeds `FORM_FIELDS`' four and
  layouts 2 and 3 their card's three, **`FORM_FIELDS_CARD`** (JP-070, user call, 2026-09-29):
  Event date, Event type, Your email, the email row last for the first time, which is safe
  because every reader finds it by `kind`. `sectionVm`'s `formList` gates on `d` and
  `formFieldsVal` on `design`, the seed-resolver rule. The gate is on the absent key alone,
  `FORM_BTN_4`'s: once the artist edits the list it is theirs at every layout. **Its steps
  are the frames' too** (JP-079 · JP-081, user call, 2026-09-29, reversing JP-054's "the steps
  stay one line"): `FIELDS.form.steps`, a repeater of `{ title, sub }` at layout 4 alone,
  seeded `FORM_STEPS` with all nine frames' three — Send your details / Date, type &
  location; I check availability / Reply within 24 hrs; Quote & confirm / Tailored package +
  price — each a title over a second line at the frame's gap of 2, each line drawn only when
  filled. The column numbered the one-line promises until then. Three things it does that no other layout here does. It draws
  a **label above a box *and* a placeholder inside it**, which is layout 1's pair and
  brings both `message` and the rows' `placeholder` column back after two layouts that
  spend their one slot on the label; a **trailing odd field runs the full measure** where
  layout 1 trails a half-width cell, the frame's own fifth box (the seed's Location) at all three widths
  (`vm.formRows` is unchanged — the pairing is the vm's and what a row of one does is the
  branch's); and it **reorders its two columns**, the form leading at 1440 and the
  steps leading at 768 and 390. Its steps are `vm.formSteps`, a blank row dropped before
  they are numbered in `sectionVm`, because this file pads nothing —
  and with none, the column is not drawn at all and the form takes the measure (the
  footer's empty-second-column rule). It draws no chip row, so `showTypes` stays
  `!!s.v0` and the mailto sends the bare `Enquiry` for the third time; `image`, `photo`
  and `para` reach none of it. Its boxes' outline and its step rules are **`vm.formRule`,
  which is `vm.tierRow.card`** — the pricing stack's own guarded walk, aliased in the
  form block rather than read across sections, because an outline standing on the page
  ground is exactly what that walk was written for. Under Lime none of that is read: the
  step rules are 1px of `s.stroke1`, the box ring is `s.ac`, and a refused box changes
  colour rather than weight alone — 2px of `s.tx`, since the idle ring is already lime. Grunge
  widens that block: the head rule and the box ring are 1px of `s.stroke2` (`#FF0000`, the
  box ring's binding on both templates, Lime's `stroke2` being its accent), and Lime's 2px of
  `s.tx` is white against the idle red, so the refusal needed no arm. Editorial widens it
  again with the frame's own dress: the head's rule is 1px of `s.stroke2` terracotta dashed
  10, 10 under a 42 pad; every box is an **underline** — paper, square, padded 12 / 0 so the
  placeholder stands on the label's edge, with a bottom-only 10, 10 terracotta dash (a
  `DashRule` on the field's column) — and a row's two boxes stand 44 apart; the step rules are
  1px of ink dashed 2, 2 and the step squares square; the submit is the ink `s.tx` pill with a
  paper label and disc. A refused box drops its dash for a solid 2px **ink underline** (`inset 0
  -2px 0`, layout 1's shape in layout 3's ink), colour, weight and dash at once, and never a
  ring, since the idle mark has one edge. Its head fits its widest word at every width, in its
  own div's `100cqi` — layout 3's desktop fit, and every layout-4 head's under Editorial.
  Pop widens it a fourth time with no dress of its own (Pop layout 4, section 9): every node
  binds Lime's key, so the mode swaps the values — a pink head over a 1px pink rule, violet
  labels and steps, white pill boxes in a 1px lime ring (`sem/stroke/2`, so `s.stroke2`,
  Grunge's arm, where Lime's block writes its own `s.ac`), pink step squares lettered white,
  the violet pill — and Display/Title is 28 / 22 / 20. Lime's refusal holds unchanged: 2px of
  violet `s.tx` against the idle 1px lime is colour and weight at once (the idle ring is thin,
  so the calendar's keep-the-idle-weight rule beside it does not apply), and the calendar's
  violet on the same page. The head fits its widest word in Titan, Editorial's fit widened;
  Titan lifts by token — the head 0.14em, ENQUIRE 0.1, the labels 0.08.
- **The chip row's label is the artist's** (JP-090, user call, 2026-09-30): `FIELDS.form.typeLabel`,
  *Event type label*, `in: [0]`, seeded `FORM_TYPE_LABEL` "Event type" beside `messageLabel`,
  and on its rule. The row it heads always stands, so `vm.formTypeLabel` reads the seed again
  when the field is emptied (trimmed, `FORM_EMAIL_LABEL`'s rule). It stays raw, and both bodies
  upper-case it in CSS. **It never reaches the mailto**: `enquiryMailto()` puts the picked chip
  in the subject (`Wedding enquiry`) and the body carries no row for it, so an edited or emptied
  label sends the same mail. The three live lines (`formSentTitle`, `formSentBody`,
  `formAgain`) and layout 4's `formStepsLabel` are still literals the view-model owns.
- **Character caps** (`plans/char-limits.md`, session 10, 2026-10-13; the table and the readout are
  there). Every text key and both repeaters' columns carry a cap per template and layout.
  - **The heading is a display head**, held to its frame's lines though it is a textarea for layout
    2's typed break. At layout 3 its cap is a typed head's: a typed head replaces
    `formHeading3(name)` whole, and the composed line's copy of the name clamps apart, at
    `IDENTITY_CHARS.form.title`. The untouched box shows the composed seed with the real name, so a
    name 1–2 characters short of its own cap can turn the counter red over a head the page prints
    whole; flooring layout 3's cap at 20 + that cap is the user's call.
  - **`promises` is a `'\n'` list** (`list` on the field): each promise one line, 9 a column (6 at
    Editorial's layout 1, whose bottom-aligned column climbs into the head at 7). Its count is a
    block's, the package features' rule.
  - **`types` is a `','` list**: 15 a chip, 5 chips under Lime and Grunge and 8 elsewhere.
  - **`fields.placeholder` is uncapped at layouts 2 and 3**, which print no placeholder while a
    label is set; a box with an emptied label prints its placeholder there uncapped.
  - **The price row wraps by design** (`flexWrap: 'wrap'` in every block): price and unit are capped
    apart, and a long price drops the unit under it.
  - **The mailto heads an answer with the label as the page prints it**, clamped at a layout that
    shortens it, since `formMailto` reads the clamped `vm.formFields`. Left for the sweep.

## Inline editing (plans/inline-edit-all.md, Retro layout 2, 2026-10-21)

The sticky card's box follows the card as the canvas scrolls (`EncoreBuilder` re-places the box on the scroller's scroll;
measured at 1440 and 768, 60 and 120 px under a stuck card). The card's boxes print the *label*, so
`fields.placeholder` is ledgered (`Retro.1.form.fields.placeholder`): it prints only once the label is emptied, and the
ledger takes it out of the canvas whatever the label holds. `bookings` (`★★★★★  42 bookings`) is an `INLINE_PART` row.

## Inline editing (plans/inline-edit-all.md, Lime layout 2, 2026-10-21)

Lime's layout-2 card prints the uppercased label in each box and no placeholder (checked in the card's HTML), so
`Lime.1.form.fields.placeholder` is ledgered as Retro's is. The sticky card's box tracks a stuck card at 1440 and 768 (within 1 px at 0, +60
and +120 px of scroll). `bookings` is the `*.1.` part row.

## Inline editing (plans/inline-edit-all.md, Grunge layout 2, 2026-10-22)

Grunge's layout-2 card prints the uppercased label in each box and no placeholder (checked in the card's HTML), so
`Grunge.1.form.fields.placeholder` is ledgered as Lime's is. The sticky card's box sits exactly on the node at 1440 and 768 at 0, +60 and
+120 px of scroll, and follows the card's release at the row's foot. `bookings` is the `*.1.` part row.

## Inline editing (plans/inline-edit-all.md, Pop layout 2, 2026-10-22)

The sticky card's box follows it on Pop's blue band as on the other templates (0 px at every scroll step, 1440 and 768). `fields.placeholder` is ledgered
(`Pop.1.form.fields.placeholder`): the layout-2 card prints the uppercased label, no `input` stands in the section on the canvas, and the 80% `--ph` is layout 1's.

## Inline editing (plans/inline-edit-all.md, Retro layout 3, 2026-10-22)

Layout 3's `bookings` is printed `★★★★★ 42 bookings` (a `*.2.` part row); `fields.placeholder` is ledgered (`Retro.2.form.fields.placeholder`, the label is what
the boxes print) as at layout 2.

## Inline editing (plans/inline-edit-all.md, Lime layout 3, 2026-10-22)

`bookings` is the `*.2.` part row (`★★★★★ 42 bookings`); `fields.placeholder` is ledgered (`Lime.2.form.fields.placeholder`: the boxes print the uppercased label).

## Inline editing (plans/inline-edit-all.md, Retro layout 4, 2026-10-22)

`steps` has its first proof here: the three `title` / `sub` pairs are six slots, hit at both widths, and Escape restores `c.steps` (`FORM_STEPS` and the panel's `stepsVal` resolve alike). The numerals (`01`–`03`) and arrows are literal. `fields.placeholder` hits (layout 4 prints the placeholders in its boxes).

## Date boxes (2026-11-06)

A row's `kind` is `text`, `email`, `number` or **`date`** (`FORM_KINDS`); the three seeded `Event date` rows (`FORM_FIELDS`, `_4`, `_CARD`) are `date`. A date box is a masked text input, never `type="date"` (the native picker cannot be styled onto the panels): `EnquiryForm`'s `setAt` runs `maskDate()` (a module-local helper in `EncoreSection`, which imports nothing from `data.js`), so only digits are kept and the slashes are put in as they type, `dd/mm/yyyy`; `inputMode` is `numeric`. `formErrors(fields, vals, today)` refuses a date row that is empty, is not a real day (`parseDayFirst`), or, once `today` is known (published tab only, `vm.formCheck` passes `sectionVm`'s), is before today. The marked box is the generic one and carries `aria-invalid`; `formErrors` also returns `m[]`, a message for a date row (*Type the date as dd / mm / yyyy.*, *That date has already passed.*), and the form's prompt line prints the first one in place of the generic prompt (2026-11-11, QA: `99/99/9999` showed no reason). A year below 1900 is not a date (`MIN_YEAR`: `Date.UTC` reads 0–99 as 1900–1999). The wizard's date is unchanged (not gated). The placeholder keeps the frames' `dd / mm / yyyy`. The calendar wizard's `Approx. date` box is masked by the same helper (`setBox`).

## Validation before the handoff (QA, 2026-11-13 / 15)

The form used to compose its mailto href on every render and only refuse on the click, so the link payload
carried whatever was typed (`QA123`, `bad-email`, a past date, `0` guests) and no control reported a validity.
Now **no href exists until every box the layout shows passes `formCheck`**, which is `enquiryErrors()` in
`data.js` (the calendar wizard's `vm.calCheck` keeps the older `formErrors()`, unchanged).

- **Rules.** Required: the **name** (a row of the new `name` kind, seeded as layout 1's *Name* and layout 4's
  *Your name*; `nameProblem()`: trimmed, a letter, no `\p{N}` in any script, so accents, spaces, `'`, `’`, `-` pass),
  the **email** (`emailProblem()` and no internal whitespace) and the **message** where the layout draws one
  (`vm.formNeedsMsg`, layouts 1 and 4; whitespace alone is empty). Optional, checked only when typed: a
  **`number`** row (`countProblem()`: digits only, at least 1, so `0`, `-1`, `1.5` and text fail) and a **`date`**
  row (a real dd/mm/yyyy day, not before `today`; `today` is the published tab's and Preview's clock, never the canvas).
  A blank or whitespace-only optional box is omitted. This reverses the old "every box is required".
- **The pill.** Valid: `<a href="mailto:…">`, the click sets `sent`. Invalid but addressed: the same `<a>` with
  **no href**, `role="button"` and `tabIndex=0`; click, Enter and Space all run `refuse()`: the errors are set,
  the first refused control (`verdict.first`, a row index or `'msg'`) takes focus through the `ctls` ref map (set in
  the handler, no effect), and every entry stays. Unaddressed (no recipient): the inert span, as before. Still no `<form>`.
- **Per control.** `cp(key)` spreads `ref`, `aria-describedby` (the prompt line, which is `role="alert"` and carries
  the first refused control's own message: *Enter your name…*, *Enter a valid email address.*, *Enter a whole number,
  1 or more.*, the date messages, *Write a short message.*) and calls `setCustomValidity` with the current verdict,
  so `input.validity` agrees with what the page says. The message box takes the layout's refused ring (`msgBad`), and its
  `aria-invalid` comes from `cp('msg')` itself (2026-12-04: no message box on any layout carried it).
  **An empty name reads *Enter your name.*** (2026-11-26, every template; `NAME_REQUIRED_MSG`), where it read *This box is required.*: the line stood under the button, by no box (it still does at layouts 2–4), while up to three boxes were marked, and it was the one message that
  named none. The defect was inferred from an uncaptioned QA shot of Backline's refused form; the pale button in that shot is the pointer's `a:hover` (below, *Backline*).
  A fresh callback ref each render is what keeps the custom message following the box's value.
- **Feedback after a refusal is the live verdict** (QA, 2026-12-04; user calls the same day: every layout and
  template, and a box stays marked until its value passes). `errs` is `null` until a refused submit; from then
  `recheck()` in `setAt` / `setMessage` runs `formCheck` on the new values, so every box that fails now is marked
  and the line carries the first one's message, and `errs` goes back to `null` the moment nothing fails: marks,
  line, `aria-invalid`, `aria-describedby` and the paired rows' `alignItems` go together, with no second submit.
  An entry spoilt after that shows nothing until the next activation (the pill has already lost its href). It
  reverses "a mark clears on the first keystroke", which left *Add the missing details and try again.* standing
  over a valid form; that generic prompt (`vm.formPrompt`) is gone, since every refusal `enquiryErrors` returns
  has its own message. The calendar wizard keeps its own prompt and clearing.
- **Where the line stands: under the first refused box, at layout 1 under every template**
  (QA, 2026-12-04; user calls the same day: one line as before, at every width, layout 1 only; Retro, Lime, Grunge,
  Editorial and Pop first, Lattice on its own ticket, then Paperback, Headliner and Backline).
  Below the pill it began 155–237px under the visible foot of the 390 × 844 Preview frame, and 118–201px under in the
  published tab at 391 × 915 (Lattice 271 / 266px), while the focus stood on Name. The seam's `errKey` is the first row
  carrying a message, else `'msg'`; each block's `errLine(key)` (the classic themes' two, and one in each of the four own-tree
  forms) draws the one `pid` line there, inset to the box's own text (none under Editorial's bare box). It moves
  down as each box is corrected and goes with the last. No scroll code: the line is under the box `focus()` brings into view.
  While refused, the Lime tree's paired rows set `alignItems: 'start'`, or a line in one cell stretches its neighbour and
  drops Editorial's dashed rule off its box. **Backline's pair stands on a shared bottom edge** (`justifyContent: 'flex-end'`,
  so a wrapped caption does not part the underlines), which a line inside a cell would carry the other box down with; two to
  a row, its line is a grid item of its own in a second row under the box's column, its margin turning the 20 row gap into the
  field's 6.2, and stacked it is inside the field. Layouts 2–4 still draw the line by the pill.
- **Probe.** `scripts/page-check.mjs` types valid data per kind; reading the href before the form is valid now
  gives nothing. All 20 template × layout pages were driven at Desktop, Tablet and Mobile with the QA cases
  (invalid blocks and focuses, valid hands off trimmed, guests / dates / spaces-only edge cases).

## Lattice — layout 1 (plans/lattice/layout-1.md, section 9, 2026-11-19)

`LatticeForm` (`EncoreSection.jsx`, dispatched in `EnquiryForm` on `s.v0 && s.limeTree && s.lattice` **after** the seam, ahead of Lime's block). Frames `1:1147` · `1:9778` ·
`1:10748` (1440 x 689 / 768 x 990 / 390 x 1230). A block of its own, not Lime's *Split context + form* nor its widenings: the inventory is Lime's, no leaf is (the verdict is in the plan's
*Seen at planning time*). Everything the seam resolves goes over in one object `g` — `at`, `setAt`, `msg`, `setMessage`, `ti`, `setType`, `showTypes`, `errs`, `errKey`, `errText`, `msgBad`, `sent`, `setSent`, `Pill`,
`pillLink`, `onSubmit`, `cp`, `pid` — so the boxes, the chip, the mailto, the refusal and the sent state are the one seam in a new picture. **No `<form>`, and the chip still starts at 0** (the frame
draws *Wedding* lit, so rule and frame agree). The block owns no hook.

- **The card** is one 1px, 20-radius box on the section's own Scheme 8 ground (`#111`, ink `#F2F2F2`; no other scheme: the lit chip and the bar bind the page's `sem/bg` over `#111` text, which is
  `s.tx` over `s.bg`). Desktop: the context panel is a fixed 485 (x .82) of `s.box1` (`#1B1B1B`), the form half is *unfilled*, so the root's glow shows through. 768 and 390: the panel stacks on top at the
  card's full width. `vm.pad` (`EncoreBuilder.jsx`, after the calendar's arm): 78.72 / 77 / 58 top and foot with the content insets (40.15 / 26.11 / 24), the frames' own (card 496.55 / 835.72 /
  1114.11 tall in sections 689 / 990 / 1230).
- **The glow is the root's own `radial-gradient`** (`s.fo && s.v0 && s.lattice` in the root style): `ellipse 60% x 55% at 20% / 50%`, `s.text3` (the orange) 14% to 0 at 70%, which all three masters'
  `gradientTransform`s reduce to. No `url()` and no node, so `limits.mjs` counts no picture.
- **The context panel** pads 32 (27 / 24 at 768, 22 / 16 at 390), 28 between blocks. The avatar row: a 44 square at radius 3 (the form's `image`, `SEEDS.Lattice` seats `lattice-alt`), the name
  (`s.brand`, mono 12) over the role line (`s.kicker`, mono 11, orange), 4 apart; each drops when empty. The head is `Archivo Lattice` 40 / 32 / 26 at line 1, uppercase, in the frame's 419 measure at
  1440 and the column narrow, fitted to its widest word by `vm.titleWordEms` (`form` joins the Lattice list in `sectionVm`). The promises are a **ruled list** (a 1px top rule, each row 14 / 14 with a 1px
  rule under it): an orange `01 / 02 / 03` numeral (a count derived from the row's place, not a field) and the promise in mono 12. The list is the render's 382.688 (x .82) at 1440, where the avatar row and
  the list stop short of the panel's padding (the masters' own boxes), and the column narrow.
- **The boxes** are 48-tall 3px boxes in a 1px ring of full ink over an orange mono label (11, 8 above); text Archivo 16. Pairs are two to a row (`vm.formRows`) with an 18 column gap at 1440 and 768,
  and stacked at 390 with 28 between everything; the rows are 16 / 18 / 28 apart. The canvas draws the placeholder as a span at the ink's 45%, which is what `::placeholder` draws live (index.css) and the
  frame's `#757575` on `#111`, so no `--ph` and no literal. **A refused box** changes colour as well as weight (the idle ring is already full ink): its ring and a 1px inset of the label's orange, 2px in
  all, so the 48 holds. The prompt line (`role="alert"`, `id={pid}`) prints in the same orange, under the first refused box (above, *Where the line stands*).
- **The chip row**: the legend is a 26-tall box over a 13.2 line (so the chips stand 34 under its top, not 21), the chips 44-tall 3px boxes in a 1px ring with 14 padding, 6 apart, wrapping at 390 with
  the lit one filled ink. **The frames' fieldset box is 8 short of its content at 768 and 390**, so the message label stands 10 and 20 under the chips there (16 at 1440, where the box is whole); the block
  follows the render with a `-8` bottom margin narrow. The message box is 81 tall at every width (padding 14 / 16).
- **The submit** is a plain full-width square bar (ink ground, `s.bg` label, mono 12 `BOOK NOW` and `→` in its own span), **48 tall at every width**: the 1440 master's 50 is its content running 2 past the
  card's clipped foot (the card is 496.55 = 2 + 494.55). It is the seam's `Pill`, so it is the `<a href="mailto:">`, the `role="button"` refusal or the inert span; *Write another* is the same bar.
- **No eyebrow.** None of the three masters draws a `[ 00N ]` line anywhere (the context panel opens on the avatar). `typeLabel` and `messageLabel` seat only *EVENT TYPE* and *MESSAGE*, and the section is
  not shorter for it. `formBtnSeed` seeds *Book Now* at Lattice (`limeTreeTheme` excludes it) and the frame agrees.

**Calls for the user to confirm.**
1. **Closed (JP-249, 2026-12-03): the placeholders are the frame's `DD / MM / YYYY` and `Approx.`** (`FORM_FIELDS_LATTICE`, Backline's list, through `formFieldsSeed`, which `sectionVm` and the panel's
   `repeaterRows` share; layout 1 alone). Until then the shared lower-case hints printed.
2. **The role line prints the header's kicker** (`DJ · Live Act`), where the frame types `DJ · LIVE BAND`: the artist's copy, `IDENTITY_READS.kicker.form` read `[0, 1]` already.
3. **The list's rules stop short** (382.688 at 1440) as the render draws them, and the head sets in 419, although the panel's content box is 421; stacked they take the column.
4. **The 10 and 20 under the chips** at 768 and 390 follow the render, not the frames' 16 gap; the row looks tight at 768.
5. **A refused box is 2px of orange**, a call: no palette has a red.
6. **`button` is capped at 35** (measured), where the shared 15 is Retro's and Lime's pill; the bar has nothing to crowd.

**Fields and caps** (`limits.mjs form --themes=5 --designs=0`, then `--check`: 0 fail; `--seeds`: 0 over). Each has an explicit `Lattice` row, layouts 2-4 copied from Pop's (unmeasured): `heading` **37** (37 / 56 /
44), `fields.label` **40** (50 / 42 / 40), `fields.placeholder` **36** (47 / 39 / 36), `typeLabel` **40**, `messageLabel` **40**, `message` **39** (110 / 92 / 39), `button` **35**, `promises` chars **33** (the 390 row wraps past it) and
count 9 (16 measured, open), `types` count 8 (the chip row: 10 / 9 / 8), `IDENTITY_CHARS.form.title` **59** and `kicker` **33**. `fields` has no item-chars row, and `types` measured 38 a chip but is held to the shared 15. Still Pop's, unmeasured: `sub` and `steps` (layout 4), `para`, and layouts 2-4 of every other row. `FIELDS.form` `in` rows are all arrays, so no row
names a template; `image` reaches layouts 1 and 2 as before (`photo` is layout 2's), so `PHOTO_OFF` needs no row. No `INLINE_OFF` row: `inline-probe` reports 0 UNLEDGERED.

## Paperback — layout 1 (plans/paperback/layout-1.md, section 9, 2026-11-21)

`PaperbackForm` (`EncoreSection.jsx`, dispatched in `EnquiryForm` on `s.v0 && s.limeTree && s.paperback`, after the seam and ahead of Lattice's block). Frames `1:3269` · `1:11931` · `1:13112`
(687 / 898 / 1193 tall). Layouts 2–4 are still the placeholders. Everything the live seam owns (boxes, date mask, chip at 0, refusal, `role="alert"` line, mailto submit, sent state) goes over in `g`;
the block is only a new picture, and `PaperbackPill` took `as` / `tagProps` so the submit is the shared pill as the seam's `Pill`.

- **Stage**: `PAPER_FORM` holds the frame numbers per width, `u(v)` in `cqw`, `vm.pad = '0px <surplus>'` (`form` joins the Paperback pad condition in `EncoreBuilder.jsx`). At 1440 the card is two halves,
  an indigo panel (Scheme 3, 447.34 wide) and an orange form (Scheme 4, 894.72); narrow it stacks. The card clips (`overflow: hidden`) its blob art (`blobIndigo`).
- **The panel**: a 58 avatar with a 3px white ring (the form's `image`), the name over the role line, a Bricolage 800 head 52 / 42 / 34 and the promises (a 24 yellow disc with a ✓, Figtree 600 16).
  The head is fitted to its widest word by `vm.titleWordEms` (`form` joins the Paperback list) times `fit`, set on the **container's** font-size and read as `min(1em, calc(100cqi / ems))` on the h2, because a
  `cqw` inside a nested container resolves against that container. **`fit` is 1.12 at every width**: the table is read at 1000px, where the face sets narrowest; a word shrunk to 20–52px sets 7–12% wider
  (measured on five words: 1.068 at 52, 1.083 at 42, 1.096 at 34, 1.117 at 20). A per-width 1.07 / 1.078 / 1.09 broke a 34-letter word mid-word at 390.
- **The form half**: 52-tall boxes (2px ink border, radius 8, white), pairs 16 apart at 1440 and 768, one column at 390 (28 apart). A refused box takes the pink `s.ac` border and a 2px inset pink; the prompt line (Figtree 700 14, ink) stands under the first one, 20 in (above, *Where the line stands*).
  The chip row is 44 tall, lit ink under white; the message box is 89 tall at radius 24; Book Now is the ink pill. **A placeholder draws at `--ph: 0.565`** (the frame's ink at that tint on white); the canvas spans use the same opacity.
- **The chat bubble** is a yellow disc with a 3px ink ring, tilted `rotate(8deg)` (clockwise, checked on a 4× export), seated off the panel/form seam by `bubble: [disc, art, right, top]`.
- **The sent state** holds the card's height (`sentH`, 443.39 / 443.39 / 746.97) so the page below does not jump; *Write another* keeps the typed values and the chip.
- **Caps** (measured 2026-11-21, `limits.mjs form --themes=6 --designs=0 --upright`, `--check` and `--seeds` clean): heading 41 (the 1440 measure's fourth line), fields.label 45, placeholder 34, types 6 chips of 15,
  promises 5 rows of 29 (the seed is the floor; one line at 390 holds 20), message 37, `typeLabel` / `messageLabel` 45, button 34; identity: title 60, kicker 37.
- **Ledgers**: `Paperback.1.form.fields.placeholder` and `.2.` in `INLINE_OFF` (layouts 2 and 3 are Pop's placeholder cards: the label sits in the box). Layout 1 passes whole (inline-probe 21 slots, photo-probe 1 slot
  plus `--blank` and `--drop`, focus-probe 27 controls); the photo is the avatar. Digest themes 0–6 at three widths: only theme 6 form layout 1 moved.

- **QA round 1, session 2 (JP-228, JP-216, JP-223; 2026-12-02; `plans/paperback/qa-fixes.md`).** The submit's seed is `Book now` (`formBtnSeed` → `cta1Seed`, `BOOK_NOW_PAPERBACK`) and the two hints are the frame's `DD / MM / YYYY` and `Approx.` (`FORM_FIELDS_PAPERBACK`, Backline's list, through `formFieldsSeed`, which the panel's resolver and `limits.mjs` call). **The role stays `DJ · Live Act`**: the frame's hero says *Live act* and its form *Live band*, one `kicker` feeds both, and the user did not rule (Backline JP-192's call). The calendar's and footer's *Book Now* are not changed.

## Paperback · layout 2 (plans/paperback/layout-2.md, section 10, 2026-12-16)

`PaperbackForm2` (`EncoreSection.jsx`, dispatched in `EnquiryForm` on `s.v1 && s.paperback`, after the layout-1 trees and before Lime's
layout-2 block). Frames `208:64457` · `208:9232` · `208:13169` (741 / 860.26 / 682.3). The seam's boxes, date mask, refusal, prompt line,
mailto `Pill` and sent state go over in `g`; the tree is only the picture. Section call 10 and the section's own calls are the plan's.

- **Stage**: `PAPER2_FORM` per width, `u(v)` in `cqw`, the root itself the stage with no padding of its own (`form` is in `PAPER2_STAGES`, so
  the wrapper's `vm.pad` takes the published surplus). A pink band holds one yellow card (radius 68 / 40 / 32): at 1440 the head (the script
  line, the heading, the promises in a wrapping row and two keyline photos) fills the left and the form card stands at the foot of a 546.34
  column at least 44 under its top (`seatTop`); at 768 and 390 the card stands under the head in a seat of at least 464.5 / 345.31, centred.
- **The card**: white, turned 1.5°, a 3 px ink inset keyline and a pink 8 / 6.8 / 5.6 offset, minimum 452 / 386.59 / 345. The head row is
  the avatar (the form's `image`, a 3 px ink ring as padding), the name over the act type (`vm.brand`, `vm.kicker`), and the price over its
  unit in a right-aligned column at least the frame's width and at most half the row. Then five drawn stars and the bookings line (while it
  is filled), a 2 px ink rule, the boxes and the pink submit (an ink 4 px drop, `PaperbackArrow2`). No chip row, no message box, no note.
- **Boxes**: the label (Figtree Bold 12 / 10 / 10) over a white box in a 2 px ink inset keyline, radius 16 / 14 / 12, 46 / 39.45 / 34 tall;
  the hint in it at **`--ph: 0.607`** (`PAPER2_FORM_PH`, the frame's `#6B6B6B` on white; user call), the canvas span at the same opacity.
  A refused box takes 4 px of the band's pink inside its keyline; the prompt line (Figtree Bold, ink) stands under the box `errKey` names,
  which is always a row here (`formNeedsMsg` is false at design 1). Seeds: `FORM_FIELDS_CARD_PAPERBACK` (the card's three boxes with the
  frame's `Wedding…` hint), through `formFieldsSeed`.
- **The sent state**: the boxes and the submit give way to a title in the price's face, the shared lines, the address and *Write another* as
  the pink pill; the head row, the stars and the rule stand. *Write another* keeps the typed values. The card's own minimum (the frame's
  452 / 386.59 / 345) is what holds the page still, as the other own-tree forms' `sentH`: a card the boxes grew past it drops back to it.
- **The heading** keeps a typed line break (`white-space: pre-line`), as the field's hint says of layout 2.
- **Rings**: the boxes take `.hv-field` (`--boxRing`, ink); the submit and *Write another* take `.hv-focus` with `--hvRing` set to ink on the
  root while live (their own white type would be the ring on the white card). Every other form submit keeps the browser's ring.
- **The seal** (1440 alone): an svg turned 12° and painted before the card, a pink disc in 2 px ink, `ringText` in white Figtree Bold 11 round
  it (`PaperbackRing`, R 49.05, `rot` 0), a white inner disc and the yellow star. `ringText` is a new field (`stamp: 'fit'`, cap 29, seeded
  `TESTI_RING_PAPERBACK`); emptied, the seal stays bare.
- **Fields at design 1 under Paperback**: `photo` and `photo2` (the two pictures, 1440 alone; `notes/photography.md`), `eyebrow` (*Script line*,
  new), `heading`, `promises`, `fields`, `price`, `priceUnit`, `bookings`, `cta`, `ringText` (new), `email`. `note` leaves design 1 (`in:
  { Paperback: [2], '*': [1, 2] }`). Seeds through `FORM2_PAPERBACK` (its `COPY2.form` row since Headliner's section 10; `ringText` rides in it) in `sectionVm` and `fieldSeed`; an emptied `cta` reads `Book now`
  (`formBtnSeed`).
- **Caps** (2026-12-16, `limits.mjs form --themes=6 --designs=1 --upright`, then `--check`, 0 failing, and `--seeds`, 0 over): heading 36 (the
  1440 measure's two lines), `eyebrow` 39 (one line at 390), promises 56 a line (one line at 390) and 5 rows (measured open, held at layout
  1's), `fields.label` 57, `fields.placeholder` 42 (the 390 box's one line), price 11 (one line of the 390 column at half the row), unit 28,
  bookings 40, button 38, `ringText` 29 (the ring's fit); identity: the name 47 (two lines at 390, the name's allowance) and the act type 29.
- **Ledgers**: `INLINE_OFF` `Paperback.1.form.ringText` (the seal takes no click) added and `Paperback.1.form.fields.placeholder` removed
  (the hint is drawn in its box). No `PHOTO_OFF` / `PHOTO_HEAD` row.
- **Proofs** (the plan's *Settled in section 10*): `inline-probe --cat form` 15 slots a width, 0 failing; `photo-probe` filled, `--blank`
  and `--drop`; `focus-probe --prime` 21 controls; the digest against section 9 moves this layout alone.

## Paperback · layout 3 (plans/paperback/layout-3.md, section 9, 2026-12-29)

`PaperbackForm3` (`EncoreSection.jsx`, after Paperback's layout-2 branch in `EnquiryForm`) is an own-tree block handed layout 2's bundle (`g`): the boxes' state, the refusals, the mailto `Pill` and the sent state are the seam's. Its numbers are `PAPER3_FORM`. Frames `208:20314` · `208:6218` · `208:7825` (660 / 765 / 662, minimums).

- **The layers, back to front**: ink, the photograph at .85, the seal, the gradient (78 % to 25 %; 90° at 1440, 180° narrow, `pointer-events: none`), the wedge in `vm.seamAbove`, the blob on `vm.blobAbove`, the content. The photograph and the gradient run into `s.surplus`, so a wide window is filled.
- **The seal takes the pointer on purpose.** Let clicks through and one on it reaches the photograph and opens the photo editor. `INLINE_OFF` holds `Paperback.2.form.ringText`.
- **The photograph** is `photo` (`vm.formPhoto`), seeded in `SEEDS.Paperback.layouts[2].formPhotos`; `vm.formPhotoPos` is `P3_FORM_POS` for the seed alone. Emptied, `ink="transparent"` keeps the initials off the band.
- **The head clears the seal**: the spacer over it is at least `clear − padY` while the seal is drawn, so long copy grows the section and never reaches it.
- **The price line** wraps: the stars and bookings go under a long price, right-aligned. The unit needs a figure in the price, the stars need the bookings line.
- **The boxes** go one a line at 1440 and by `s.formRows` narrow, an odd last one full width. `--ph` is `PAPER2_FORM_PH` (0.607).
- **The sent message** lies in the boxes' own grid cell over the hidden form, so the card keeps its height.
- **By keyboard the focus is handed on** (user call, the sweep, 2026-12-31; this layout alone): the submit hands it to *Write another*, and that to the first box, by `handOn` from the handler, on the next frame. `data-pb3-form` marks the card it looks in. A pointer's click moves nothing. Layout 2 still drops it.
- **A slanted section under this one meets it straight** (`underForm3`, the same day): its wedge was the form's ink under a photograph.
- **The heading**: `formHeading3(name, themeName)` gives Paperback the first name, or the whole name where the first word is *The*, *DJ* or *MC*. `fieldSeed` passes the template too.
- **Rings**: `.hv-field` on the boxes, `.hv-focus` in ink on the submit and *Write another*.
- **Caps**: `limits.mjs form --themes=6 --designs=2 --upright --check` exits 1 on `who.title` (40) alone: a name kept whole wraps by design.

## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16), and layout 3's by* Paperback · layout 3 *(2026-12-29); layout 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs form --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `heading` [40,30,17] → [36,30,17]; `promises` [34,–,–] → [29,–,–]; `sub` [–,–,30] → [–,–,23]; `steps.title` [–,–,41] → [–,–,34]; `fields.placeholder` [–,–,24] → [–,–,20]; `steps.sub` [–,–,44] → [–,–,41]; `fields.label` [33,40,19] → [27,30,15]; `messageLabel` [–,–,41] → [–,–,33]; `message` [–,–,54] → [–,–,44]; `button` [–,–,36] → [–,–,31]; `price` [22,26,–] → [20,24,–]; `priceUnit` [47,54,–] → [45,52,–]; `bookings` [36,42,–] → [34,40,–]; `note` [47,54,–] → [45,52,–]; `available` [–,61,–] → [–,54,–]; `title` [54,11,–] → [32,11,–].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `heading` L2 (36, 31), `promises` L2 (29, 28). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these. **Layout 2's were replaced by its own card's** (section 10 of `plans/paperback/layout-2.md`, above).

## Headliner — layout 1 (plans/headliner/layout-1.md, section 9, 2026-11-24)

`HeadlinerForm` (`EncoreSection.jsx`, before `EnquiryForm`; dispatched there on `s.v0 && s.limeTree && s.headliner` after the seam and ahead of Paperback's). Frames `1:5385` · `1:16159` · `1:17207`
(714.05 / 1066.11 / 1309.13 tall). Everything the live seam owns (the typed boxes, the date mask, the chip at 0, the refusal, the `role="alert"` line, the mailto submit, the sent state) goes over in `g`,
the same object as Lattice's and Paperback's; the block owns no hook and there is no `<form>`.

- **Stage**: `HEADLINER_FORM` holds each width's numbers, `u(v)` in `cqw`, `vm.pad = '0px <surplus>'` (`form` joins the Headliner line in `EncoreBuilder.jsx`). **One flat square card** 48.96 / 26.11 / 24 in from the
  edges of the cream page (Scheme 2, the section's own seat: no `cardOnPage`), nothing centred in a taller box (96 / 76.99 / 58 round it). A grid: the panel `447.344` then the rest at 1440, a single column narrow.
  Sections measure 713.9 / 1066.0 / 1308.9 (frames 714.05 / 1066.11 / 1309.13); every box within 0.5 (the canvas draws 1 px rules unscaled: a 1 px border is 1.22 frame px at 1440).
- **The panel** (maroon, `s.onScheme[3].bg`): a 52 square photograph (the form's `image`; an unset one draws the initials on `O[3].box1`) beside the name (Anton 16, sand) over the role (Anton 13, amber), 14 apart, 4 between the lines;
  the head (Anton 64 / 48 / 38, lh .98, -0.005em, orange, 26 under the avatar row); the list (three 45-tall rows on `HL_HAIR`, an Inter Tight 16 `#f4f4f4` promise and an Anton 14 amber numeral derived from the row's place,
  the list's foot rule closing it). **At 1440 the panel is stretched to the form half and the list is foot-anchored** (`marginTop: auto` over a 26 padding, the frame's `List:align`); narrow it is its own height.
- **The head wraps at the content box by measure and is not forced**: `LET'S MAKE / YOUR NIGHT / UNFORGETTABLE.` at 1440 (the last word overhangs the 367.344 box by about 11 into the panel's padding, as the frame's
  381-wide text node does, so the h2 sets `overflow-wrap: normal` against the section's `anywhere`), two lines at 768 and three at 390. It is fitted to its widest word against `room` (393.344 / 655.766 / 302, content plus
  the 1440 overhang) with `vm.titleWordEms` = `antonEms(w, -0.005)` (`form` joins the Headliner line in `sectionVm`): a longer word shrinks the type (a 37-letter word sets 19.9 / 40.5 / 18.6 px) instead of breaking.
- **The boxes** are 50-tall 1 px `#1E1E1E` squares on cream (`O[2].bg`), padding 14, an Anton 14 label 8 above at lh 14.6875; two to a row on a 20 gap at 1440 and 768 and one column at 390, the blocks 18 apart (28 at 390).
  **A refused box changes colour as well as weight**: the ring and a 1 px inset in the panel's maroon (2 px in all, the 50 held); the prompt line is Anton 14 in the same maroon, under the first refused box, 15 in (above, *Where the line stands*). The event-type chips are 40-tall 1 px pills
  (Anton 14, padding 16, 6 apart, wrapping: `Other` takes a second row at 390), the lit one `#1E1E1E` under sand; the message box is 90 tall; **the submit is `HeadlinerPill` with `as={Pill}` and `tagProps`**
  (new props: the seam's `<a href="mailto:">`, refusing `role="button"` or inert span, in the pill's own 46-tall box; the other callers are unchanged).
- **The sent state** swaps the form half alone and holds its height (`sentH` 442.05 / 442.05 / 729.44, the frames' content heights; measured 585.08 against 585.02 at 1440, 1066.03 / 1309.03 narrow), an Anton head over two
  Inter Tight lines and the address in plain text, then *Write another* (the orange pill); it keeps the typed values and the chip.
- **Not drawn** (no removal is owed: the frame prints no eyebrow, script or ring text): no wave field, no bubble, no radius, no shadow. The frame's `KAI MERCER` / `DJ · LIVE BAND` are `vm.brand` and `vm.kicker`.
- **Caps** (2026-11-24, `limits.mjs form --themes=7 --designs=0`, then `--check` and `--seeds`: 0 failing, 0 over): `heading` **36** (the seed, a floor: the probe reads 31 at 1440, a fourth line, 61 / 46 narrow; a 32-36
  character head sets four lines at 1440 and the card absorbs it, the panel and the half growing together), `fields.label` 48, `fields.placeholder` 39, `typeLabel` / `messageLabel` 48, `message` 41, `button` 39, `promises[]` 39 (9 rows, 16
  measured, open), `types` 8 chips of the shared 15, identity `title` 33 and `kicker` 40. Layouts 2-4 are Grunge's rows, written out (`heading` `[36, 40, 41, 25]`, `fields.label` `[.., 62, 76, 30]`, `messageLabel` `[.., 64]`).
  **`in` rows unchanged** (`reach.mjs 7`: `button` and `messageLabel` layouts 1 and 4, `promises` 1 and 2, `typeLabel` 1, `steps` and `sub` 4; `who.kicker` reads the form at 1 and 2). `FIELDS.form.image`'s hint is now an
  object (the Headliner photograph is square).
- **Ledgers**: none (`INLINE_OFF` and `PHOTO_OFF` gain no row). `inline-probe`, layout 1 at 1440 and 768: PASS (21 slots hit, 5 unhit: the name, the role and the three numerals, which are no slot); `photo-probe`
  `--check`, `--blank` and `--drop`: PASS (the avatar, 1 slot); `focus-probe --prime --check`: PASS (27 controls, 0 failing, both widths).
- **Placeholders draw at the global .45**, where the frame's `#757575` on cream is about .59 of the ink (the repertoire's search, section 5): `--ph` is the user's call.
- **Seeds are the shared ones**: `Book Now` (the frame's `Book now`), the head `Let's make your night unforgettable.`, the three promises, the five chips and `Message` / `Event type` match the frame's words. The date and guests
  placeholders are the frame's `DD / MM / YYYY` and `Approx.` (JP-212, 2026-12-01: `formFieldsSeed` gives Headliner Backline's `FORM_FIELDS_BACKLINE`).


## Backline — layout 1 (plans/backline/layout-1.md, section 9, 2026-11-25)

`BacklineForm` (`EncoreSection.jsx`, just before `EnquiryForm`; dispatched there on `s.v0 && s.limeTree && s.backline` after the seam and ahead of Headliner's line). Frames `1:6725` · `1:18496` ·
`1:19825` (752.39 / 1071.38 / 1244.05 tall). Everything the live seam owns (the typed boxes, the date mask, the chip at 0, the refusal, the `role="alert"` line, the mailto submit, the sent state) goes
over in `g`, the same object as Lattice's, Paperback's and Headliner's; the block's only hook is `useId` (the tear's) and there is no `<form>`. **It is not Lime's *Split context + form*.**

- **Stage**: `BACKLINE_FORM` holds each width's numbers, `u(v)` in `cqw`, `vm.pad = '0px <surplus>'` (`form` joins the Backline line in `EncoreBuilder.jsx`). Rendered 751.8 / 1070.8 / 1243.8.
- **Ground**: Scheme 1 paper (no `form` row in `SCHEMES_OF.Backline`; no `cardOnPage`), under `BacklineTear tear="form"` in the calendar's olive (`s.onScheme[2].bg`), 88 tall at `top: -1`, the narrow widths
  the desktop contour cropped at 1:1. The raster matches that key at r .996-.997 at all three widths (it was traced in session 0 from the frames' tear order, and it is this master's).
- **Two cards, not one split card**: abutting (no gap), each turned on its own and with its own shadow, the form painted second. The panel turns -0.6 degrees, the form +0.4; a 1fr / 2fr grid at 1440,
  stretched to one height, and one column narrow.
- **Colours**: `ink = s.onScheme[1].text1`, `green = s.onScheme[1].text3` (`#6F630A`: the labels, the button, the refused underline, the prompt), **`cream = s.onScheme[1].box1`** (on this seat `s.text1`
  is ink, so cream type on the dark panel cannot read it, as the calendar, on Scheme 2, can), beige `s.chips[5].bg` (the role line, the statement's last word). The panel is `BL_PRICE_DARK` (sampled
  `#38391C`) with pricing's grain (`tone="olive"`, .29); the form's paper is `BL_TICKET` (paper grain at .5) under the calendar card's shadow.
- **The panel**: a 58 x 64 polaroid (the form's `image`, turned -4 degrees; unset draws the initials) beside the name (Archivo Backline 13) over the header's role (11, beige); the statement in TT2020,
  lower-cased by CSS (call 4), split at its last space with the tail in beige (one word is all cream), 50 / 40 / 33 at lh .9, fitted to its widest word by `vm.titleWordEms` (`ttEms`); the promises
  foot-anchored at 1440, each a 2-on-1-off dashed rule over an 11 px cross (a path: TT2020 has no `✕` glyph) and TT2020 15.
- **The form**: underlined TT2020 18 boxes, 44 tall, two to a row (one at 390), Archivo Backline 13 captions; the chips square, 40 tall, 1 px ink, the lit one ink under cream (**the chip starts at 0**);
  the message box 109 tall with the same underline; the olive `BacklinePill` submit (the seam's `<a href="mailto:">` as `as` / `tagProps`).
  **The pill grows here** (`height: auto`, `min-height: 46`, wrapping): the kit's pill is one `nowrap` line, and a long one-word label ran out of the 390 card.
- **A refused box** thickens its underline to 2 px and turns it olive (the palette has no red). The prompt line (`role="alert"`, TT2020 15, olive) stands under the first one, 2 in (above, *Where the line stands*).
- **The sent state** swaps the form card alone with a minimum of `sentH` (449 / 449 / 663): a lower-cased TT2020 head, the body, the address in olive as typed, and *Write another*.
- **Seeds** are the shared ones, and match the frame's words (`Book Now`; Backline is not in `limeTreeTheme`), **but for two hints** (JP-192, 2026-11-27): layout 1's boxes seed from `FORM_FIELDS_BACKLINE`, whose date and guests placeholders read `DD / MM / YYYY` and `Approx.` as the frame types them. `formFieldsSeed(themeName, design)` is what `sectionVm`, the panel's `repeaterRows` and `limits.mjs` call.
- **Not drawn** (call 1 A: the masters print no eyebrow or foot note). The frame's `DJ · LIVE BAND` is `vm.kicker` (`DJ · Live Act` seeded). The chips' sub-half-pixel hand turns are not reproduced.
- **Caps** (2026-11-25, `limits.mjs form --themes=8 --designs=0 --upright`, then `--check` and `--seeds`: 0 failing, 0 over): `heading` **36** (the seed, a floor: 33 measured at 1440, where a fourth line sets;
  61 / 47 narrow), `fields.label` 41, `fields.placeholder` 30 (the 390 box clips), `typeLabel` / `messageLabel` 41, `message` 30, `button` **30**, `promises[]` 35 (9 rows; 16 measured, open), `types` 6 chips
  of the shared 15, identity `title` 60 and `kicker` 37. **The probe reads text, not an SVG**: while the pill was `nowrap` it passed 36 for the button with the arrow hanging out of the 390 button, so a
  button's cap is walked as well as probed. Layouts 2-4 resolve as they did before the Backline rows (Pop's numbers written out, or the `'*'` row's where a spec has one:
  `promises`, `types`, `button`); the resolved caps were compared old against new, identity keys included.
- **`in` rows unchanged** (`reach`, theme 8, 1,152 renders: `image` 1-2, `button` / `message` / `messageLabel` 1 and 4, `promises` 1-2, `types` / `typeLabel` 1, `who.kicker` 1-2).
  `FIELDS.form.image`'s hint gained a Backline line.
- **Ledgers**: none. `inline-probe` PASS (21 slots at 1440 and 768; 2 unhit, the header's name and role); `focus-probe --prime --check` PASS (27 controls a width); `photo-probe` `--check`, `--blank`,
  `--drop` PASS (the avatar, 1 slot).
- **Checked outside the canvas**: in the builder's Preview at a 1900 px window the surplus goes to the gutters (the grid keeps the frame's 1343 px span, centred; paper and tear reach both edges). The cards'
  shadow is the three nodes' own (`0 1px 1px` at .18, `0 14px 26px -16px` at .55). The paler button in a refused shot is the pointer's hover (.72), not the refusal.
- **Placeholders draw at the global .45**, where the frame's `#757575` is about .57 of the ink on the card: `--ph` is the user's call.

## Midcentury — layout 1 (plans/midcentury/layout-1.md, section 9, 2026-12-14)

`MidcenturyForm` (`EncoreSection.jsx`, just before `EnquiryForm`; dispatched there on `s.v0 && s.limeTree && s.midcentury` after the seam, ahead of Backline's line). Frames `208:36578` ·
`208:40443` · `208:42551` (739.5 / 1078.5 / 1339.5 tall). The seam's `g` again (Lattice's object): the typed boxes, the date mask, the chip at 0, the refusal, the `role="alert"` line, the mailto
submit and the sent state are the seam's; the block owns no hook and there is no `<form>`.

- **Stage**: the bio's. The root is the stage (`content-box`, padded by `s.surplus`), `MIDCENTURY_FORM` holds each width's numbers, `u(v)` in `cqw`, and `vm.pad = '0px'` (`form` joins the Midcentury line
  in `EncoreBuilder.jsx`). Cream (Scheme 2; `SCHEMES_OF.Midcentury` already seated it). Rendered **739.75 / 1079.58 / 1338.14**: the 768 panel is padded 34 / 34 where the master's foot reads 33.047
  (an import residue), and 390's sits 1.4 short of the frame in the panel's lines.
- **One hairlined card of two cells, each master's own grid**: at 1440 a 12-column grid on `MC_HAIR` hairlines (`gap` and `padding` 1 px), the navy panel spanning 4 and the cream form 8, the panel
  stretched to the form's height; at 768 and 390 the panel stacked over the form in a **clay** 1 px frame (`s.onScheme[4].bg`), **with no rule between them** (the masters draw none).
- **Colours**: navy `O[8].bg`, cream `O[2].bg`, clay `O[4].bg`, rust `O[5].bg`, and **white `O[5].tx`** (`scheme/5/text2`) for every type on the panel, the picked chip's and Book now's; the frame's
  `.` after the last word is that white, not cream.
- **The panel**: a 52 square avatar (the form's `image`; unset draws the initials on `s.box1`) beside the name (Space Mono 15) and the act type (13, white at .8); the head, League Spartan 46 / 36 / 30
  upper-cased, lh .92, tracked 0.005em, **the last word clay and its trailing punctuation white** (split at the last space, as Backline's; a one-word head is all clay), wrapping by its measure (three
  lines at 1440 and 390, two at 768, the masters' breaks) and fitted to its widest word against `room`, the frame's own text box (368 / 653.776 / 300; `vm.titleWordEms`, `form` joins the Midcentury
  line, the `.` counted with the word); three promises led by 10 clay squares; and the rust `McDome`, 60 × 30 at 1440 in the flex remainder (30 in, on the foot of the frame's 120 × 60 box), 60 × 30
  at 768 and 73.99 × 37 at 390 flush left, 28 under the list.
- **The form**: italic Space Mono 14 labels over **2 px rust boxes**, 50 tall, the type navy (so the `.hv-field` ring is navy, not rust on rust), two to a row at 1440 and 768 and one at 390 (gap 20 / 18,
  28 at 390); the chips square, 44 tall, 2 px navy, 6 apart, the picked one navy under white (**the chip starts at 0**), wrapping to two rows at 390; the message box 98 tall; **Book now** a filled
  rust `MidcenturyPill` (it gained `as` / `tagProps` for the seam's `<a href="mailto:">`).
- **A refused box turns navy**, its 2 px ring plus a 1 px inset (the 50 held), since the idle ring is already full rust (user call, 2026-12-14: colour as well as weight). The prompt line (Space Mono
  13, navy) stands under the first refused box, 18 in (past the ring and the 16 padding).
- **The chips take the keyboard while live** (user call, 2026-12-14; pricing's tabs' recipe, `pressable`): a named button with a tab stop, Enter and Space, `aria-pressed`, in a `role="group"` named
  by the label, ringed 2 px navy (`--hvRing`).
- **The sent state** swaps the form cell alone with a minimum of `sentH` (465.5 / 465.5 / 762.5, the cell's content height; the section moves 0.1 px): a League Spartan navy head at .75 of the
  panel's, the body, the address as plain text, and an outlined *Write another*.
- **Seeds**: the shared ones match the frame's words (`Book now`, the promises, the types, the heading), **but for two hints**: Midcentury joins `formFieldsSeed`'s Backline / Headliner arm, so layout 1's
  date and guests placeholders read `DD / MM / YYYY` and `Approx.` as the frame types them. The frame's `DJ · Live band` is `vm.kicker` (`DJ · Live act` seeded), every own tree's rule.
- **The canvas hint wraps in the message box** (`overflow-wrap: anywhere`), as the live textarea's placeholder does; the boxes' one-line hints clip with `…`.
- **Placeholders draw at the global .45** (user call, 2026-12-14), where the frame's `#757575` is about .6 of the navy on cream: no `--ph`.
- **Caps** (2026-12-14, `limits.mjs form --themes=9 --designs=0`, then `--check` and `--seeds`: 0 failing, 0 over): `heading` **36** (the seed, a floor: 32 measured at 1440, where a fourth line sets;
  61 / 46 narrow), `fields.label` 36, `fields.placeholder` 30 (the 390 box clips), `typeLabel` / `messageLabel` 36, `message` 30 (one line at 390), `button` **26** (the probe read 31 by the page's
  edge; walked by hand, a 26-letter label ends 3 px inside the 390 cell's content edge with its arrow), `promises[]` 31 (9 rows; 16 measured, open), `types` **6** chips (a third row at 390 past it) of the
  shared 15, identity `title` 26 and `kicker` 30 (`IDENTITY_CHARS.form`). Layouts 2–4 resolve as they did before the Midcentury rows (Headliner's, or the `'*'` row's where a spec has one); layout 2's have since been measured on its own tree (*Midcentury · layout 2*).
- **`FIELDS.form.image`'s hint** gained a Midcentury line. No ledger row.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 10, 2026-12-18)

`MidcenturyForm2` (`EncoreSection.jsx`, before the Headliner layout-1 form; dispatched from `EnquiryForm` on `s.v1 && s.midcentury`, after the seam and after Paperback's line). Frames `208:23656` ·
`208:4186` · `208:7147` (823 / 860 / 695.6 tall; rendered 822.95 / 859.91 / 695.55). The seam's `g` again: the boxes, the date mask, the refusal, the `role="alert"` line, the mailto submit and the
sent state are the seam's; the block owns no hook and there is no `<form>`.

- **Stage**: the root is the stage (`content-box`, padded by `s.surplus`), `MC2_FORM` holds each width's numbers, `u(v)` in `cqw`; `'form'` is in `MC2_STAGES`. Navy (the seat
  `SCHEMES_OF.Midcentury[1]` already gave it), the card cream (`s.onScheme[2]`).
- **Composition**: at 1440 a copy column and a fixed 545.14 card on the row's foot; at 768 and 390 the card under the copy, centred in a seat with a minimum height. **The card is not sticky.** The two
  photographs (`photo` left, `photo2` right; `SEEDS.Midcentury.layouts[1].formPhotos`, the bio's file at a seeded focus `50% 13%`, `vm.formPhotoPos`, and shot 4) and `McDots` are 1440's alone. The
  avatar disc is the form's `image`.
- **Copy**: `FORM2_MIDCENTURY` (`eyebrow`, `heading`, `cta`), its `COPY2.form` row (through `FORM2_SEEDS` until Headliner's section 10 folded the gate in), read by `sectionVm` and `fieldSeed`. `eyebrow` (panel label `Line over the heading`, for Paperback too; hint per
  template) and `photo2` read design 1; `note` does not. `formFieldsSeed` gives the card Paperback's three rows (`Wedding…`). The name and act type are the page's (`s.brand`, `s.kicker`); the
  frame's `DJ · Live band` is not seeded. Each line is uncased and not drawn when emptied; an emptied submit reads `formBtnSeed`'s `Book now`.
- **Boxes**: a label over a box with no side padding and a 1 px navy foot rule at 90 % (`MC2_FORM_RULE`, an inset shadow). **`--ph: 0.675`** on the live boxes and the canvas spans
  (`MC2_FORM_PH`, the frame's; user call, 2026-12-18). A refused box is a 2 px `#AA4418` underline (`s.onScheme[2].text3`) with the reason under it in the same colour (user call).
- **Keyboard**: the boxes take `.hv-field` through the seam's `cp`, the submit and `Write another` `.hv-focus`, with `--hvRing` navy on the card. The filled submit's act unmounts it, so its
  `onClick` (keyboard alone, `e.detail === 0`) hands the focus to `Write another` on the next frame, and that one's `onKeyDown` hands it to the first box. No effect, no ref.
- **Fitted**: the heading by `titleWordEms`; the price by `vm.formPriceEms`, `min(frame size, half the card ÷ ems)`, with `limits.mjs`'s `FLOOR_AT` row `form.price`. The price column is
  right-aligned and at most half the row.
- **Caps** (index 1): heading 35 (the seed's floor; 768 measures 33, `--check` takes `--extra-lines=heading`), promises 51, `fields.label` 52, `fields.placeholder` 43, eyebrow 50, price 11,
  priceUnit 26, bookings 39, cta 37; `IDENTITY_CHARS.form` title 25, kicker 30. At 390 a name and a price both at their caps wrap the name to three lines.
- **Glyphs drawn**: the submit's arrow (`McArrow`), the five stars (`McStars`), the promises' discs.
- **Proofs**: `inline-probe` 15 slots a width, `focus-probe --prime` 20 controls, `photo-probe` 3 slots at 1440 and 1 at 768 with `--blank` and `--drop`; no ledger row. The published walk is in
  the plan's *Settled in section 10*.

## Headliner · layout 2 (plans/headliner/layout-2.md, section 10, 2026-12-21)

`HeadlinerForm2` / `HL2_FORM` (`EncoreSection.jsx`, after `MidcenturyForm2`; dispatched from `EnquiryForm` on `s.v1 && s.headliner`, after Midcentury's line). Frames `208:12239` · `208:19617` ·
`208:24521` (854 / 860 / 671.3 tall; rendered 854 / 859.9 / 671.3). The seam's `g`, as Midcentury's: the boxes, the date mask, the refusal, the `role="alert"` line, the mailto submit and the sent
state are the seam's; the block owns no hook and there is no `<form>`.

- **The seed gate** (step 1): `FORM2_SEEDS` is gone. Each template's layout-2 words are its `COPY2.form` row (`copy2('form', T, d)`), read by `sectionVm` (the heading, `vm.formCta`,
  `vm.formEyebrow`), `fieldSeed`, `formFieldsSeed` and `formBtnSeed`. `vm.formRingWords` reads the row's `ringText`, which only Paperback's carries. The price fit is a table by face,
  `FORM2_PRICE_EMS` (`EncoreBuilder.jsx`): Midcentury's League Spartan, Headliner's `hl2WordEms`; Paperback has none and sets its price at the frame's size. Proved to move nothing before
  Headliner's row went in (the plan's *Settled in section 10*).
- **Stage**: the root is the stage, and the wrapper pads the published surplus (`'form'` joins `HL2_STAGES`; the root itself pads nothing, Headliner's rule, where Midcentury's root pads it).
  Orange (Scheme 5, `SCHEMES_OF.Headliner[1]` already). The card sand (`s.onScheme[1]`), a 2 px `HL2_INK` border, which the import lays out inside its padding (each `pad` includes it).
- **Composition**: at 1440 a copy column and a fixed 545.14 card on the row's foot; the card's column carries `marginTop: u(27)`, so its top never rises within 24 of the block arrow's foot (user
  call, 2026-12-21): past that the band grows downward. The block arrow (120, from the band's top right) and the two photographs are 1440's alone. At 768 and 390 the card sits under the copy,
  centred in a seat with a minimum (438.53 / 343.31). The 768 frame's 860 is the content's 791 plus that seat, the room a refusal line or the sent panel grows into (open question 2, closed).
  **The card is not sticky.** Narrow, a head with no eyebrow, heading or promise is not drawn, so no stack gap stands over the card.
- **Photographs**: `photo` (left) and `photo2` (right) are `headliner2-portrait` and `headliner2-dressing` (`SEEDS.Headliner.layouts[1].formPhotos`, the frame's own crops, no position), on
  maroon. The avatar is the form's `image`, the seeded street (`headliner-hero`), square, in a 2 px black frame.
- **Copy**: `FORM2_HEADLINER` (`Book the act`, the heading, `Check availability`). `eyebrow` and `photo2` read design 1; `note` does not. The card's three rows are Paperback's (`Wedding…`). The name
  and the act type are the page's (`s.brand`, `s.kicker`): the frame's `DJ · Live band` is not seeded. All copy is set in capitals by the tree except the promises and the hints.
- **Boxes**: a label over a cream box in a 2 px black border. **`--ph: 0.66`** on the live boxes and the canvas spans (`HL2_FORM_PH`, the frame's `#5A5348` on cream, 6.8:1; user call). **A
  refused box** turns its border maroon and adds a 1 px maroon inset, 3 px in all, with the reason in maroon Anton under it (user call: 10.65:1 on cream, 9.35:1 on sand; orange would be 2.49).
- **Keyboard**: the boxes take `.hv-field`, ringed black (`FOCUS_RING.Headliner.form[1]`, now `#020202`); the submit and `Write another` take `.hv-focus` with `--hvRing` black on the root,
  each ring on the button's box, not on Anton's words. The hand-off is Midcentury's (`[data-hl2-form]`). With no enquiry address the submit is an inert span: no class, no pointer, no stop.
- **Fitted**: the heading by `titleWordEms` against the frame's text box (`hw`); the price by `vm.formPriceEms`, half the card's width, with `FLOOR_AT` `form.price: { Headliner: [1] }`.
- **Glyphs drawn**: the eyebrow's block arrow, the promises' `→` (`HeadlinerGlyph` `arrow`), the stars (`HeadlinerStars`), the submit's `↗` (`ne`).
- **Caps** (index 1, `limits.mjs form --themes=7 --designs=1`): heading 38, promises 70 a line (9 rows), `fields.label` 67, `fields.placeholder` 53, eyebrow 59, price 11, priceUnit 26 (alone
  14 and 33; kept at Midcentury's so the name keeps its room), bookings 50, cta 47; `IDENTITY_CHARS.form` title 23 and kicker 28, measured with an 11-character price and a 26-character unit
  beside them. `--check` passes with no `--extra-lines` flag.
- **Proofs**: `inline-probe` 15 slots a width (the name and act type are the header's copy, unhit), `focus-probe --prime` 20 controls, `photo-probe` 3 slots at 1440 and 1 at 768 with `--blank` and
  `--drop`; no ledger row.

## Backline · layout 2 (plans/backline/layout-2.md, section 10, 2026-12-22)

`BacklineForm2` (`EncoreSection.jsx`), on `s.v1 && s.backline`, dispatched after Headliner's with the same `g`; `BL2_FORM` holds the frames' numbers per width. The boxes, the date mask, the refusal, the mailto
submit and the sent state are the seam's.

- **Stage**: the root is the stage and bleeds through the published surplus (`'form'` in `BL2_STAGES`). Olive (Scheme 2), grain `olive2`, under the torn ground of the section above (`vm.seamAbove`). The card cream (`s.onScheme[5]`), turned −1° about its
  centre, its 1 px `2 1` dashed olive edge an svg rect over a transparent border.
- **Composition**: at 1440 a copy column and the card, both centred in a 696 minimum. **The card stands between two equal springs, the upper at least `clear` (120) while the stamp is drawn** (user call): past that the band grows down. At 768 and 390 the
  card is centred in a seat with a minimum (462.26 / 340.31). **The card is not sticky.** Narrow, a head with no eyebrow, heading or promise is not drawn.
- **1440 alone**: the two polaroids (`photo`, `photo2`: the meadow at +2°, the session at −2°) and the stamp. The avatar is the form's `image`, seeded `backline2-hills` (the meadow's taller crop), square, turned −3°.
- **Copy**: `FORM2_BACKLINE` (`COPY2.form`). `eyebrow` and `photo2` read design 1, `note` does not. The card's three rows are the other layout-2 cards' (`Wedding…`). The name and the act type are the page's (`s.brand`, `s.kicker`).
  The heading's typed last `.` is moss. The stamp is `stampLead` / `stampTail` / `stampNote` (user call; `vm.stamp`), Backline's design 1 alone; all three emptied, it is not drawn.
- **Boxes**: a label over a box that is only its dashed underline, an svg over the input's foot (`boxed`), so autofill cannot cover it. **`--ph: 0.75`** on the live boxes and the canvas spans (`BL2_FORM_PH`, 6.6:1; user call).
  **A refused box** turns the dashes to a solid 2 px olive line (`#6F630A`) with the reason in the same olive under it (user call; 5.6:1).
- **Keyboard**: the boxes take `.hv-field`, ringed ink (`FOCUS_RING.Backline.form[1]`); the submit and `Write another` take `.hv-focus` with `--hvRing` ink. The hand-off is Headliner's (`[data-bl2-form]`). With no enquiry address the submit is an inert span.
- **Fitted**: the heading by `titleWordEms` (`bl2NameEms`); the price by `vm.formPriceEms` in half the card's row, with `FLOOR_AT` `form.price: { Backline: [1] }`. Both by their unbroken runs (`unbrokenRuns`; user call, the sweep, 2026-12-23), so a Japanese heading or price wraps at full size (at the caps, 4 / 4 / 5 and 2 / 2 / 2 lines).
- **Glyphs drawn**: `№` (an N and an underlined `º`), the stars (`BacklineStars`), the submit's `→`. `[x]` is typed text.
- **Caps** (index 1, `limits.mjs form --themes=8 --designs=1 --upright`): heading 40, promises 55 a line (9 rows), `fields.label` 55, `fields.placeholder` 48, eyebrow 60, price 12, priceUnit 27, bookings 41, cta 39, stamp 10 / 12 / 5; `IDENTITY_CHARS.form`
  title 24, measured beside a 12-character price and a 27-character unit (48 alone), and kicker 31 (a second line past 18 at 390 beside that same column).
- **Proofs**: `inline-probe` 15 slots a width, the three stamp fields ledgered (`Backline.1.form.stamp*`); `focus-probe --prime` 23 controls; `photo-probe` 3 slots at 1440 and 1 at 768, with `--blank` and `--drop`.

## Lattice · layout 2 (plans/lattice/layout-2.md, section 10, 2026-12-24)

`LatticeForm2` / `LT2_FORM` (`EncoreSection.jsx`, just before `EnquiryForm`), on `s.v1 && s.lattice`, dispatched after Backline's with the same `g`. Frames `208:5171` · `208:10238` · `208:14089` (888 / 716.97 / 622.09 tall; rendered 888 / 717.8 / 621.4).
The boxes, the date mask, the refusal, the mailto and the sent state are the seam's; the block owns no hook and there is no `<form>`.

- **Stage**: the root is the stage (`'form'` in `LT2_STAGES`; it pads nothing itself). Orange (Scheme 5) at every width, one ground with the map above, no seam. The card `s.onScheme[2].bg`, its edge `s.onScheme[1].box3`, a box `s.onScheme[2].box1`. The frame's card shadow is the ground's own orange at 30 %, so it is not drawn.
- **Composition**: at 1440 a copy column (label, heading, promises, two photographs) and the card, each centred between two equal springs. **The card's upper spring never goes under `clear` (69 frame px), 24 below the crosshair's foot** (user call): centred up to four boxes, held there from five, and the band grows down from six.
  At 768 and 390 the card stands under the copy and grows down. Every height is a minimum. **The card is not sticky.** So at 1440 a refusal lifts a centred card's top by half the added line (about 9 px on the canvas), and the sent panel, being shorter, stands about 47 px lower than the form.
- **1440 alone**: the two photographs and the crosshair. `photo` is `latticePortrait` at **14 % down** (`vm.formPhotoPos`, `LT2_FORM_FOCUS`: `notes/photography.md`), `photo2` is `latticeAlt`, centred. The avatar is the form's `image`.
- **Copy**: `FORM2_LATTICE` (`COPY2.form`): `Book the act`, the heading with no typed break, `Check availability`. `eyebrow` and `photo2` read design 1; `note` reads design 2 alone. The name and the act type are the page's; the frame's `DJ · Live band` is not seeded.
  **The label carries the section's number** (`eyebrowNo`): 004 on a seeded card-2 page, and an emptied label drops the number and the section from the count.
- **Boxes**: a label over a box in a 2 px ink border. **`--ph: 0.614`** on the live boxes and the canvas spans (`LT2_FORM_PH`; user call). **A refused box** turns its border `#C4542C` (`s.box3`) and adds a 1 px inset of it, 3 px in all, with the reason in ink under it (user call).
- **Keyboard**: the boxes take `.hv-field` and the submit and `Write another` `.hv-focus`, all ringed ink: the root sets `--boxRing` and `--hvRing`, so there is no `FOCUS_RING` row. The hand-off is Headliner's (`[data-lt2-form]`). With no enquiry address the submit is an inert span.
  The submit is `LatticeBracket2`, which gained `as` and `tagProps` for it; its other callers did not move.
- **Fitted**: the heading by `titleWordEms`; the price by `vm.formPriceEms` (`FORM2_PRICE_EMS.Lattice`), with `FLOOR_AT` `form.price: { Lattice: [1] }`, both by their unbroken runs, so a Japanese one wraps at full size.
- **Glyphs drawn**: the promises' `→` (`long`), the submit's (`arrow`), the stars (`LatticeStars`).
- **Caps** (index 1, `limits.mjs form --themes=5 --designs=1 --check --extra-lines=who.kicker`: the act type takes a second line at 390): eyebrow 36, heading 41, promises 65 a line (9 rows), `fields.label` 43, `fields.placeholder` 50, price 10, priceUnit 18 (21 alone; lowered so the name keeps its room),
  bookings 32, cta 33; `IDENTITY_CHARS.form` title 24 and kicker 30. A 24-character name beside the longest price is 2 / 1 / 3 lines. A run of capital `W`s with no space breaks inside itself, and a hint too wide for its box ends in `…`.
- **Proofs**: `inline-probe` 15 slots a width, `focus-probe --prime` 20 controls at three widths, `photo-probe` 3 slots at 1440 and 1 at 768 with `--blank` and `--drop`; no ledger row.

## Focus ring (2026-12-07)

Every published box takes a 2px ring, 2px outside it, on `:focus-visible` (a text box matches on a click too).

- **One class, set in `cp()`** (`className: 'hv-field'`), the props every layout's `<input>` and `<textarea>` spreads.
  A new box that spreads `cp` has it; do not give a box a second `className`, which would drop the ring.
- `index.css`'s rule is `!important`, because many layouts state `outline: 'none'` inline.
- **The colour is the box's own ink**, or `--boxRing` where that ink measures under 3 : 1 on the card around the box:
  `FOCUS_RING` in `data.js` (template, section, design) → `vm.focusRing` → the section root. A new palette or card
  ground wants the ring looked at again.
- The calendar's layout-4 wizard boxes and the footer guest-list boxes are not covered.
- Proof: 513 live boxes in `preview.html` (nine templates; form layouts 1–4 and repertoire layouts 1–2; three widths),
  each shot unfocused and focused: the pixels that changed had a median contrast of at least 3.19 : 1 against what stood
  there, over at least the ring's expected area. No script is in the repo.

## The sticky card sticks under the pinned bar (sticky-nav ticket, 2026-12-09; `notes/nav.md`, *Offsets*)

Layout 2's card (desktop and 768) and layout 3's sticky card stick at **`s.stickTop`** (`vm.stickTop`: `var(--pin-top, 0px)` on the
published tab and in Preview, `0` on the canvas, the thumbnails and the harness), so on a scrolled page they stand 12px under the
pinned bar instead of behind it. Book Now and every other link to `#form` land the form's top at the scroll port's
`scroll-padding-top` (the bar's foot). Measured on Lime's layout 2: the card at 73.55 against 73.55 (1440), 67.91 / 67.92 (768),
52.82 / 52.83 (Preview's tablet frame); at 390 the columns stack and the card is not sticky, as before. The card's box on the canvas
is unchanged (the canvas never pins a bar).
