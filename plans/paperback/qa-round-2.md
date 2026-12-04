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

## QA reply (to finalise in session 2)

| Ticket | Reply |
|---|---|
| JP-230 | Fixed: wordmark with `DJ Live`, inline links at 1440. Nine links, one per section, where the frame draws five. |
| JP-231 | Fixed: menu button on the right at 768 / 390. Book now stays at 390; the name sets smaller to fit it. |
| JP-232 | Fixed: town and act-type pills over the name, editable. |
| JP-216 | Unchanged, waiting on the BA (as JP-179 / JP-206): `Night Rain` is not in the list; the published player is at 00:00 until a track plays. |
| JP-228 | Bio line now reads `DJ · Live act Manchester`; the act type is spelled `Live act`. Waiting on the BA (as JP-192 / JP-212): the form's `Live band`; one field feeds the hero, bio and form, and the frames disagree. |

**Calls made without asking** (list in the reply for confirmation): `brandTag` is a new field; at 390 the bar tightens Book now and
shrinks the name before dropping `DJ Live`; the 390 avatar joins the bottom-anchored column; the act-type seed is theme-wide, so
Paperback's bio and form change one letter at layouts 2–4; the bio line prints the town up to the Location's first comma.
