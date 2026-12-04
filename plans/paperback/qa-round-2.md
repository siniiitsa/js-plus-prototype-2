# Paperback QA, round 2: JP-230 / 231 / 232 reopened (JP-216, JP-228 answered)

## Context

QA retested Paperback layout 1 (build `41b53f73…`, 03.12). It reports two tickets as partly fixed (JP-216, JP-228) and three as
not fixed (JP-230, 231, 232). The three were closed *by design* on 2026-12-02; QA cites the 27.11 ruling that the design wins,
which Backline, Headliner and Lattice have since followed.

**User calls (2026-12-04)**
- **Reopen JP-230 / 231 / 232: match the frames.**
- **390 keeps Book Now** (the frame draws none).
- **The 1440 bar keeps all nine links** (the frame draws five). The map link reads `Shows`.
- **Paperback's act type is seeded `DJ · Live act`** (the hero and bio frames). This replaces the 12-03 "stays `DJ · Live Act`".
- **Paperback layout 1's bio line matches the frame** (`DJ · Live act Manchester`): act type, a space, the town alone.

**No code**
- **JP-216** (player names the cued track, published player at 00:00): the BA question already open as JP-179 / JP-206.
  `Night Rain` is no track of the frame's list; progress is drawn on the canvas only (`PaperbackMedia`, `pct`).
- **JP-228's last item, the form's `Live band`**: the BA question open as JP-192 / JP-212 (one field, two frames' words).
- **JP-220**: its screenshot is attached but the text doesn't list it. The 12-03 call (keep the held pager) stands.

**Branch:** `paperback-qa-round-2` off `origin/main` after a fetch (`191ed2e` today; the current `backline-qa-round-4` is already
merged). That commit is also the digest baseline. Commit per session; push and PR only when asked.
**Sessions:** three, each ending with a commit and a paste-ready prompt for the next, then stopping.
**Scope:** Paperback layout 1, except the `Shows` label and the act-type seed, which show on every Paperback layout.
**Figma:** file `ORILFywSzuadscu6RzskCW`; hero `1:2318` / `1:10905` / `1:12139`; bar `1:2376` / `1:10991` / `1:12183`; hero text
block `1:2338` / `1:10927` / `1:12156`. Read `get_design_context` (load its skill first) for type sizes and colours.

First commit: this plan as `plans/paperback/qa-round-2.md` plus its row in `plans/README.md`.
Read first: `CLAUDE.md`, `plans/lattice/qa-fixes.md` (header-bar session), `notes/nav.md`, `notes/templates.md` (*Paperback*,
*Headliner* header).

## Session 1: the header bar (JP-230, JP-231)

Frames: 1440 = wordmark `Kai Mercer` + small two-line `DJ LIVE`, white link pills centred between it and Book now; 768 = wordmark,
Book now, menu button on the right; 390 = wordmark, menu button.

1. **`data.js`**
   - New header field `brandTag` ("DJ Live", uncased, capitals by CSS, not drawn when emptied, `in: { Paperback: [0], '*': [] }`).
     It is a field because the frames' words are fields; it is not derived from the act type. Draw it as **one text node** that
     wraps by its 26-wide box: two spans would print `Live`, the copy of a tag chip, and collide in the click and focus match.
   - `paperbackNavFit({ dev, name, links, cta, tag })`, modelled on `headlinerNavFit` (frame px). Desktop ladder: frame spacing
     (pill padding 16, gap 6) → tighter → smaller name → menu button. 768 / 390: tighten Book now → shrink name → drop the tag →
     cut the name with `…` (at least 4 printing characters, so click and focus still match).
   - Widths: `bricolageEms` for the name (measure the per-size factor, mind `paperOpsz`); a new Figtree Bold table from
     `WEIGHT=700 node scripts/ems-table.mjs Figtree`.
   - `themedNavLabel` gains Paperback (`Shows`).
2. **`EncoreBuilder.jsx`:** `vm.pbNav` for header, design 0, Paperback (beside `vm.hlNav` / `vm.ltNav`).
3. **`EncoreSection.jsx`**
   - `PaperbackHero` bar: wordmark, inline pills (`navHref`, so no href on the canvas), `PaperbackPill`, burger on the right when
     not inline. Take the pill from `MenuPanel`'s Paperback arm into one shared `PaperbackNavPill`.
   - `PaperbackBurger`: drop the left-side `marginLeft` offset; the 46 box sits flush with the right gutter.
   - `MenuPanel`: Paperback layout 1 joins the `right` arm (`RightMenuRow`, `PAPER_HERO[dev]`, top 18), links on the gutter.
     Layouts 2–4 stay as they are.

Width estimate at 1440: nine pills ≈ 892 (five measured in the frame, four estimated) + wordmark 180 + Book now 158 = 1230 of 1342,
so the seeded page should fit at frame size. At 390, keeping Book now means the name sets about 21 px against the frame's 25
(estimate; the call was asked with "about 22").

### Session 1, result

**Done 2026-12-04.** Frames read at all three widths (`1:2376` · `1:10991` · `1:12183`).

- **JP-230.** At 1440 the bar is the wordmark, nine link pills centred between it and Book now, and Book now; no button. The
  pills stand at the frame's padding and gap with 60 frame px clear on each side. The map link reads `Shows`.
- **JP-231.** At 768 and 390: wordmark, Book now, menu button on the right. The open menu's Book now and X stand where the bar's
  do (`RightMenuRow`), its pills on the bar's gutter (`PaperbackNavPill`, shared with the bar).
- **The fit** is `paperbackNavFit` (`data.js`) → `vm.pbNav`, with a new `FIGTREE_EM` table; the name's sum is `bricolageEms`
  × 1.12 (measured 1.09–1.11 at 25–30 px, up to 1.21 for a name of narrow letters, whose box clips), a wide script's character
  a full em. The name's optical size is pinned to the frame's px at desktop (`paperOpsz`).
- **`brandTag`** (`Small line beside your name`, seeded `DJ Live`), one text node broken by a computed box width. Cap **14**: a
  judgement, since `limits.mjs` measures 106 (the fit shrinks or drops it instead of overflowing). A `reach.mjs` probe is
  added; **the run is session 2's**.
- **Measured against the frames** (harness): 1440 wordmark `49, 23, 180.3 × 38` (frame `48.96, 23, 179.9 × 38`), pill widths
  within 0.1, Book now at `1233.2, 18` (`1233.1, 18`); 768 Book now `531, 18` and button `695.9, 19` (the frame's); 390 button
  `320, 18` (the frame's), name `20.8` against 25.

Calls made here:
1. **The narrow ladder:** Book now's padding 18 → 12 (the pill 4 from the button's box at 390), then the name down to its floor
   (30 → 20, 27 → 18, 25 → 16), then `DJ Live` goes, then the name is cut with `…`, and last the pill's label sets smaller.
   A 14-character tag therefore drops at 390 with the seeded name at 25; a 14-character name drops it too. *Book a Free Call* at
   390 sets the seeded name at 18.5 without the tag.
2. **At 1440** the nine links stay for every name at its cap (a 14-`W` name sets 22.8); they go behind the button only for a
   name, button label and small line all near their caps in wide letters.
3. The 390 bar's row is 46 tall (the frame's), so the 48 pill stands at 17.

Checks: `npm run build` passes. Stress walk in the harness, 16 content cases (long, wide, narrow, Japanese and Cyrillic names;
long button labels; empty, long and one-word small lines; Minimal; two and no nav sections) at seven widths from 320 to 1440:
no overlap and nothing past the row; the only clipping or cutting is the ladder's `…`. Open menu looked at, live, at 390 and
768. `inline-probe --cat header` (1440, 768, `--check`): PASS, 10 slots a width, 0 failing. `focus-probe --prime --check` and
`photo-probe --check` on the header: PASS. `limits.mjs header --themes=6 --check`: 0 failing; `--seeds`, nine themes: 0 over.
Digest, header and footer, canvas, nine templates, 216 renders against `191ed2e`: 6 differ, Paperback's header layout 1 (and
its fold, `arch` 4) at three widths.

**Not yet looked at** (session 3): the editor's setup card and layout-picker thumbnail; Preview and the published tab (links
scrolling, a 1180–1440 window); the open menu at Paperback's layouts 2–4 (its pills are now the shared `PaperbackNavPill`,
which adds `flex: none`, and the map link there reads `Shows`; the digest renders the closed bar alone); the open menu at 1440
when the links fall back to the button; the `&live=1` digest, **run one side at a time**.

**Owed from session 1** (session 2): the `reach.mjs 6` run, in the background (it outlasts a 600 s foreground call).

**CLAUDE.md was stale until session 3** (updated there): it still said Paperback's wordmark, inline nav and kicker pills are undrawn by design
and that its header printed no act type.

## Session 2: the hero pills and the bio line (JP-232, JP-228)

1. `PaperbackHero`: town pill (ink) then act pill (pink), 26 tall, 8 apart, 10 above the name, inside the indented block; each
   dropped when emptied. **At 390 move the avatar card into the same bottom-anchored column** (the frame's `1:12156` is one), so a
   two-line name pushes it up instead of running under it. Check long name + pills against the KM disc and vinyl at 768 / 1440.
2. `kickerSeed(themeName)` in `data.js`, gated on **theme alone** so the header's field and the bio's and form's lines never
   disagree. Callers: `vm.kicker` (`EncoreBuilder.jsx:970`), `fieldSeed`, `scripts/limits.mjs` (the `who.kicker` sample and list).
3. **Bio line** (Paperback, bio, design 0 only): `PaperbackBio`'s `role` (`EncoreSection.jsx:5592`) prints the act type, then
   `townOf(location)` (`data.js:5368`): joined by a space at 1440, on two lines at 768 / 390 as now. Compose in `sectionVm`.
   Follow JP-187: update the Location hint, add the seat to `TOWN_SEATS` in `limits.mjs`, check `findFieldNode`'s town fallback
   boxes it. If a canvas click can no longer map the town to Location, add an `INLINE_LINES` / `INLINE_PART` row or ledger it.
4. Fields: `kicker` and `location` `in` gain `Paperback: [0]`; remove `INLINE_OFF` rows `Paperback.0.header.kicker` / `.location`;
   update hints. Measure `in` with `reach.mjs 6` (these two and `brandTag`).
5. Caps: `limits.mjs header --themes=6 --designs=0` for `title`, `tags` count, `kicker`, `location`, `brandTag`, `cta1`; add a
   **Paperback entry to every touched spec** (`kicker` / `location` `chars` have none, and Paperback no longer falls back to Pop);
   then `--check` and `--seeds`; `limits.mjs bio form --themes=6 --check` (hosted boxes take the tighter cap).

### Session 2, result

**Done 2026-12-04.** Hero text blocks read at all three widths (`1:2338` · `1:10927` · `1:12156`).

- **JP-232.** Over the name: the town in an ink pill, then the act type in a pink one, 26 tall, 8 apart, 10 above the name; each
  dropped when emptied. Pill widths are the frame's at 768 and 390 (112.8 / 91.1). At 390 the avatar's card now heads the name's
  bottom-anchored column (24 over the pills), so a longer name pushes it up; the seeded page moves it 0.1 px.
- **JP-228.** The bio line reads `DJ · Live act Manchester` at 1440 and sets on two lines at 768 / 390 (`vm.paperRole`, design 0
  of the bio alone). The act-type seed is `kickerSeed(themeName)`: `DJ · Live act` under Paperback, at every layout.
- **The bio line's focus box needed a change.** With the town alone on the line, the panel's Location box fell on the About
  paragraph (`based in Manchester`). Each half is now a span of its own, and the finder is unchanged.
- **Click-to-edit.** The two hero pills open Small heading and Location. The bio line opens nothing, as before this session
  (checked on the old code first): the two fields are the header's, edited in the bio's panel.
- **Fields.** `kicker` and `location` read at Paperback's header layout 1; their two `INLINE_OFF` rows are gone; the Location
  hint says the bio prints the part before the first comma.

**Caps** (each measured, not estimated):

| Field | Cap | Binds at |
|---|---|---|
| header `kicker` / `location` (layout 1) | 53 | one pill on one line at 390 |
| `IDENTITY_CHARS.bio.kicker` (layout 1) | 18, was 13 | the bio line, one line at 1440 |
| `IDENTITY_CHARS.bio.location` (layout 1) | 18, was 17 | the same |
| `title` 14, tag count 7, `brandTag` 14, `cta1` 16 | unchanged | the pills did not lower the name's |

Probe changes: `limits.mjs` reads the name on its line boxes under Paperback's two pills (`NAME_BOX`): its em box runs into
them where no glyph does, so Location read 19 at 768. `TOWN_SEATS` gains the bio line. `focus-probe.mjs` gains the town-only
`DRAWN` row, and now closes a select's open list: the list was swallowing the next control's click, which then read `ok`
untested.

The committed probe reproduces both 18s (`limits.mjs bio --themes=6 --designs=0 --keys=who.kicker,who.location --upright`,
re-run after the span split; `--check` there: 0 failing). `inline-probe --cat header --width 390 --check`: PASS, 11 slots.

Calls made here (they join the QA reply's list; call 1 was answered in session 3, *keep one line*):
1. **The 1440 bio line is held to one line**, as the frame has it. Location's 18 bounds the whole string, so
   `Newcastle upon Tyne` (19) does not fit while the page's bio is on layout 1 (the old cap there was 17). Letting the line take
   the two lines its box already holds would put both caps in the thirties.
2. The hero pills take 53 on their own, but the header's boxes take the bio's 18 on a page that carries it.
3. With two long pills they stack, and at 768 under a two-line name they stand over the foot of the photo card.

Checks: `npm run build` passes. `inline-probe` on the whole page (1440, 768, `--check`): PASS, 163 and 161 slots, 0 failing;
header and bio again after the span change: PASS. `focus-probe --prime --check` on header, bio and form: PASS. `photo-probe
--check` (1440, 768), `--blank --drop`, and the header at 390 (a scratch copy: the script takes no 390): PASS. `limits.mjs`
`header --check`, `bio,form --check --upright`: 0 failing; `header,bio,form --seeds`: 0 over. Stress cases in the harness (pills at
the cap, Japanese and Cyrillic, a wide two-word name, either half and both emptied): the column grows upward, nothing runs
under the avatar; a name of fourteen `M`/`W` runs past the hero's right edge at 768 and 390. This session did not change the
name's code (read off the diff, not off a baseline render). Digest, header, bio and
form, canvas, nine templates, 378 renders against `191ed2e`: Paperback alone differs (header layout 1 and its fold, bio 1–4,
form 1–2); at bio 2–4 and the form only the one letter and its width.

`reach.mjs 6`: header `kicker`, `location` and `brandTag` move layout 1 alone (and 5, its fold); `who.kicker` moves bio 1–4 and
form 1–2, `who.location` bio 1–3 and calendar 4, which is `IDENTITY_READS` as it stands.

**Not yet looked at** (session 3), besides session 1's list: Preview and the published tab with the pills; the `&live=1` digest;
the canvas digest of the other nine sections.

**For session 3**
- `focus-probe` now tests the control after a select, which it used to skip. It was run on header, bio and form only, so a
  whole-page run may turn up failures that are old rather than regressions.
- The 390 photo proof was a throwaway copy of `photo-probe` with 390 allowed, header and `--check` only. Add
  `inline-probe --cat header --width 390` to the sweep.
- Docs pass, beyond the list below: `notes/bio.md` still gives the bio's layout-1 kicker and location caps as 13 and 17.

## Session 3: sweep, docs, build, reply

1. The verification below.
2. Docs: `CLAUDE.md` (both "by design" passages for Paperback, the header-bar exceptions, the `Shows` sentence, the build size),
   `notes/templates.md`, `notes/nav.md`, `notes/bio.md`, `notes/footer.md` (menu no longer says `Shows/Coverage`),
   `plans/paperback/layout-1.md` call 1 marked reversed, `plans/paperback/qa-round-2.md` with the QA reply.
3. `npm run build:standalone`, copy to root `index.html` and `published.html`.

## Verification

- `npm run dev`; header at 1440 / 768 / 390 against the frames, canvas, Preview and the published tab: links scroll, no href on the
  canvas, menu opens in flow with X on the right, Book now at 390.
- Stress: 14-character and wide-script names, long `cta1`, emptied tag / town / act type, Minimal menu, a page with one section,
  a 1180–1440 published window.
- `inline-probe --theme Paperback --layout 1 --width 1440,768 --check` (confirm Book now isn't newly covered by the canvas
  toolbar), `inline-probe --cat bio`, `focus-probe --prime --check`,
  `photo-probe --check` and `--blank --drop` (the avatar moves at 390).
- `digest.mjs`, canvas and live, all nine themes against the baseline: themes 0–5, 7, 8 zero rows. Paperback: the layout-1 header
  and bio line, plus only the one-letter act-type change wherever it prints (bio, form, header) at layouts 1–4.

### Session 3, result

**Done 2026-12-04.** No code changed: the sweep found nothing to fix.

**Call 1 of session 2 is settled (user, 2026-12-04): keep one line.** The 1440 bio line stays on one line, and the act type and
Location stay capped at 18 while the page's bio is on layout 1.

- **Digest against `191ed2e`**, nine templates, every category, three widths, 1,296 renders a side, canvas and `&live=1` (the live
  pair one side at a time): themes 0–5, 7 and 8, **0 differing files**. Paperback: **24 in each**, the header's layout 1 and its fold
  and bio 1–4 and form 1–2, at three widths; the other nine sections, 0. At bio 2–4 and the form the change is the one letter
  (`Live act`) and the widths that follow it (checked row by row at 1440 and 390 on the canvas pair).
- **Probes**, Paperback layout 1: `inline-probe` whole page (1440, 768, `--check`): PASS, 163 and 161 slots, 0 failing, 0 dead
  click, `header.cta1` hit (the canvas toolbar lies over part of `Book now`, which still takes the click); the header at 390: PASS, 11 slots (bio is in the whole-page run). `focus-probe --prime --check`: PASS,
  264 controls a width, 0 failing (so testing the control after a select turned up nothing, old or new). `photo-probe --check`:
  PASS, 17 slots a width; `--blank --drop`: PASS, 7 appended (its first run did not load the editor at 1440, a navigation timeout,
  and passed whole on the rerun). `limits.mjs` `--seeds`, nine themes: 0 over. (`--check` was session 2's.)
- **Preview and the published tab** (a scratch puppeteer script): the canvas pills carry no `href`; Preview's pills carry fragments
  and the three tried (About, Shows, Reviews) land at offset 0; the published tab at 1180, 1200, 1300, 1440 and 1920 stands all nine
  pills with no overlap and no sideways scroll, and the links tried land on their sections; at 768 and 390, in Preview and published,
  the menu opens in flow with Book now and the X on the right, and `Shows` lands on the map (the menu closes, checked in Preview).
- **Stress, published, at 1180, 1310, 1440, 768 and 390:** 14 `W` name, label and small line (the links go behind the button at every
  width; the name is cut at 390), a long ordinary name, a Japanese name, emptied small line / town / act type, *Book a Free Call*,
  Minimal (`Music` / `Gigs` / `About`): no overlap among the link pills, Book now and the menu button, none of them past the hero, no
  sideways scroll. The script did not measure the wordmark: it was judged by eye in the 14-`W` and Japanese shots (session 1's
  harness walk covered it). A page of header, bio and
  footer stands one pill at 1440. The open menu behind the button at 1440 was looked at.
- **The setup card, the template picker's card, the layout-picker thumbnail** and the open menu at layouts 2–4 (opened at three widths) were
  looked at: layouts 2–4 keep the X on the left, their pills read `Shows`.
- **The 14 `M` / `W` name past the hero's right edge is old:** the harness measures the same right edge on `191ed2e` and on this
  branch (`W` 789 of 768 and 405 of 390; `M` 794 and 412).
- **Build:** `npm run build:standalone` copied to the root `index.html` (16,353,802 bytes, +6,562 on 16,347,240) and `published.html`
  (unchanged). The built file opened from `file://` stands the nine pills, `DJ Live`, `DJ · Live act` and the bio line, no page error.
- **Docs:** `CLAUDE.md`, `README.md`, `notes/templates.md` (*Paperback · layout 1 · The header*), `bio.md`, `nav.md`, `footer.md`,
  `plans/README.md`, and the reversal notes in `layout-1.md` and `qa-fixes.md`.

## QA reply

*(final, session 3, 2026-12-04; QA tested build `41b53f73…`, 03.12; the answers are for the build this branch ends on, root
`index.html` 16,353,802 bytes)*

| Ticket | Reply |
|---|---|
| **JP-230** header wordmark and links | **Fixed.** The wordmark with `DJ Live` (editable: *Small line beside your name*) and the links inline at 1440. **Nine links, one per section, where the frame draws five.** The map link reads `Shows`. |
| **JP-231** menu button, 390 | **Fixed.** The menu button is on the right at 768 and 390, and the open menu's X with it. **Book now stays at 390** (the frame draws none); to fit it the name sets 20.8 against the frame's 25, and Book now's side padding is 12 against 18. |
| **JP-232** hero pills | **Fixed.** The town and act-type pills stand over the name, both editable, each gone when emptied. |
| **JP-228** default texts | The bio line now reads `DJ · Live act Manchester` and the act type is spelled `Live act`. **Waiting on the BA** (as JP-192 / JP-212): the form's `Live band`. One field feeds the hero, bio and form, and the frames disagree. |
| **JP-216** player and published clock | **Unchanged, waiting on the BA** (as JP-179 / JP-206): `Night Rain` is not a track in the frame's own list, and the published player is at 00:00 until a track plays. |
| **JP-220** repertoire height | Not in the retest's text (a screenshot is attached). **Unchanged**: the 2026-12-03 call to keep the held pager stands. |

**Calls made without asking (please confirm or reverse):**

1. `Small line beside your name` is a new field, seeded `DJ Live`; it does not follow the act type. Its cap of 14 is a judgement (the
   probe would allow 106, since the bar shrinks or drops the line instead).
2. Where the narrow bar runs out of room it tightens Book now, then shrinks the name, then drops `DJ Live`, then cuts the name with
   `…`, and last sets the button's label smaller. At 390 *Book a Free Call* drops `DJ Live` and sets the name at 18.5; a 16-`W`
   button label cuts the seeded name to `Kai M…` and sets the label at 10 px.
3. At 1440 the nine links stay for every name at its cap; they go behind the menu button only when name, button label and small
   line are all near their caps in wide letters.
4. The 390 bar's row is 46 tall (the frame's), so the 48 pill stands at 17.
5. At 390 the avatar's card heads the name's column, so a longer name pushes it up instead of running under it.
6. The act-type seed `DJ · Live act` is Paperback-wide, so its bio and form change one letter at layouts 2–4.
7. The bio line prints the town up to the Location's first comma.
8. The hero pills alone would take 53 characters, but the header's boxes take the bio's 18 on a page that carries the layout-1 bio.
9. Two long pills stack, and at 768 under a two-line name they stand over the foot of the photo card.

**Answered (user, 2026-12-04):** the 1440 bio line stays on one line, so the act type and Location cap at 18 (`Newcastle upon Tyne`,
19, does not fit while the page's bio is on layout 1).

**Known, not changed:** a name of fourteen `M` or `W` runs past the hero's right edge at 768 and 390, as it did before this round.
