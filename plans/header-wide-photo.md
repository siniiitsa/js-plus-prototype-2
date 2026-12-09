# The header photograph on wide windows (2026-12-09)

Status: **DONE (2026-12-10). Retro layout 1 and the helper (Phase 1), `HeaderV0` layout 1 under Lime, Grunge, Editorial and Pop (Phase 2), `LatticeHero` / `BacklineHero` layout 1 (Phase 3), `HeaderV3` layout 4 on all nine
(Phase 4) and `HeaderV2` layout 3 on all nine (Phase 5), all 2026-12-09; Phase 6, the cross-cutting checks, and Phase 7, the close (the notes made one description per template, no behaviour change), 2026-12-10.**
Every site that strips is done; nothing else strips. Committed code is `EncoreSection.jsx` and eight `INLINE_OFF` rows in `data.js`. **Not done, on purpose:** the root `index.html` and `published.html` are not refreshed (a separate step
the user asks for), and re-encoding a header PNG as JPEG at `ImageEditor`'s bake is a recorded follow-up outside this plan. Decision record: `notes/templates.md`, *The wide-window header photograph* (one description, a per-template table);
the ghost copies' weight: `notes/photography.md`.

## Problem

A header whose photograph is its background is clamped to a band (`s.heroH`, 614 layout px, about 750 drawn), and the published
page and Preview lay the page out at `w / k` with the surplus past the canvas split into the gutters. On a window past 1440 the
photograph, `object-fit: cover`, is scaled to the width and cropped to a thin top slice. It is cropped and upscaled, never
stretched. Measured on Retro's 2400 x 1250 seed, top-anchored:

| Window | Band | Photo visible | Photo scale |
|---|---|---|---|
| 1440 | 1.92:1 | 100 % | 0.60x |
| 1920 | 2.56:1 | 75 % | 0.80x |
| 2560 | 3.41:1 | 56 % | 1.07x |
| 3440 | 4.59:1 | 42 % | 1.43x |

## Options weighed (design canvas, 2026-12-09)

The four wishes (full-bleed, not a strip, not cropped, not upscaled) cannot all hold, so each option gives one up:
A, a taller band (gives up "not cropped" and reverses the clamp's "a band, not a wall"); B, a contained stage with flat ground
beside it (gives up full-bleed); **C, the stage with a blurred mirror of the photograph each side (gives up a pure photograph),
chosen by the user**; D, the photograph anchored right with the copy on the ground (gives up the centred composition).

## What was built

`WideBackdrop`, `wideBackdrop(s, wide)` and `Photo`'s `ghost` prop in `EncoreSection.jsx`; `HeaderV0` draws them when the gate is true.
(Phase 1 widened the signature, below; the numbers here are Retro's, and are now the helper's defaults.)
Numbers (layout px, the page's zoom is 1.22 past 1440): stage = `left` / `right: s.surplus`; mirror = stage-wide, `scaleX(-1)`,
`blur(23px) brightness(.6) saturate(1.1)`, 66 px bleed; feather 9 % each side of the sharp layer; ground `#111111`. A third,
unflipped blurred copy fills the stage under the sharp layer, so the feather fades into the picture the mirrors reflect (found in
review: the first build faded into the flat ground, a hard seam on any upload that was not dark).

## Proved (2026-12-09, Preview at 1920, 2560 and 3440 on the dev server)

- Stage 1439 x 749 drawn (1440 x 750), centred; two ghost layers, none at 1440 and below; nav, name and chips unmoved.
- A portrait upload and a near-white landscape upload, at 2560, **after** the underlay fix: the seam blends on both (the second
  is the weak case, a brightness step between the stage and its darkened sides).
- `photo-probe --theme Retro --layout 1 --width 1440,768` with `--check`, `--blank` and `--drop`, each run ending `photo-probe: PASS`
  (17 slots hit at 768, 0 WRONG / NOT-RESTORED / MISSING / dead spot; run before the underlay, which sits inside the
  gate the canvas never takes, so it stands).
- Not run: the digest before and after (the `Photo` hunk was read instead: `pic` is the old object, same keys in the same order),
  and the real published tab (Publish) at 2560; Preview renders the same `PublishedPage`.

## Phase 1: the helper generalised (2026-12-09)

**Signature.** `wideBackdrop(s, wide)`: `s.retro` is gone from the helper; the caller passes its own opt-in (`HeaderV0` passes `s.retro`),
so a site is in only once it has been looked at. `WideBackdrop({ s, style, ground, stage, blur, brightness })`:

| Prop | Meaning | Default |
|---|---|---|
| `style` | the photograph's own style (`objectPosition`, a flip), shared by the sharp layer and every blurred copy | none (Retro passes `objectPosition: '50% 0%'`) |
| `ground` | the colour the mirrors meet where they run out, the site's scrim floor | **none, on purpose** (decision 2: the template's, not `#111`); Retro passes `#111111` |
| `stage` | the sharp layer's box inside the root, spread over `top: 0; bottom: 0` | `{ left: s.surplus, right: s.surplus }`; a framed card passes its own |
| `blur`, `brightness` | the mirrors' filter (`saturate(1.1)` is fixed) | 23 px, .6 (Retro's numbers; decision 3 makes them a per-site call) |

The bleed (66) and the 9 % feather are still constants; a site that blurs harder than 23 checks the bleed clears it. Mirrors still
position against the stage with `100%` offsets, so a stage that is not the page's gutters (the layout-3 card) needs nothing more.

**Proved, nothing moved** (dev server on 5199, before = the working tree at the start of the session, after = the edit):
- `digest.mjs` theme 0 (Retro), `WIDTHS=desktop`: 48 renders, 0 differ. (The harness always sets `surplus: '0px'`, so this proves the
  canvas path and every other section's `Photo`; the wide path is the next two lines.)
- `sweep.mjs Retro 1440,1920,2560,3440 1` (Preview, window 1440 tall): the whole result JSON is byte-identical before and after; stage
  1430 x 744 at 1440 (1439 x 749 at 1920, 1439.5 at 2560, 1440.9 at 3440), 3 ghost `<img>` at 1920 and up, none at 1440; and the
  header's `outerHTML` (data URIs elided) is byte-identical at all four windows. The screenshots differ by JPEG bytes, and so do two
  runs of the *same* tree (the seal spins), so they are not the proof; the 2560 render was read by eye: stage centred, mirrors
  continuous, nav, name and chips where they were.
- `photo-probe --theme Retro --layout 1 --width 1440,768 --check`, `--check --blank` and `--check --drop`: each ends `photo-probe: PASS`
  (17 slots hit at 768, 0 WRONG / NOT-RESTORED / MISSING / dead spot; `--blank` 7 appended).
- `npx vite build`: passes.

## Phase 2: `HeaderV0` layout 1 under Lime, Grunge, Editorial and Pop (2026-12-09)

**The call site.** `HeaderV0` builds `wideV0` (`{ ground, pos }`, or `null` for a template not yet in) from the template flags, and passes
it to `wideBackdrop(s, wideV0)` and `WideBackdrop`'s `ground` / `style.objectPosition`. Brightness and blur stay the helper's defaults
(.6, 23 px) for every template: none needed its own.

| Template | Flag | `ground` | `objectPosition` | Why |
|---|---|---|---|---|
| Retro | `s.retro` | `#111111` | `50% 0%` | Phase 1 |
| Lime | `s.lime` | `#15180F` | `50% 50%` | `SCRIM.lime`'s floor |
| Grunge | `s.grunge` | `#000000` | `50% 50%` | `SCRIM.grunge`'s floor (solid to 21.5 %) |
| Editorial | `s.editorial` | `#141414` | `50% 50%` | `SCRIM.editorial`'s floor |
| Pop | `s.pop` | `#000000` | `50% 50%` | **the open call, below** |

`50% 50%` is what the old tree drew for these four (`lime ? undefined`), so the sharp layer's crop is the 1440 one: the stage restores each
seed's 1440 share of its height (Lime and Editorial .78, Grunge .98, Pop .67), where the unfixed band was down to .44 / .55 / .38 at 2560.
`s.lime` is `T.name === 'Lime'` alone, so the newer four (whose layout 1 is their own hero, and whose HeaderV0 is not reached) stay out.

**Pop's ground (open call, taken, flagged for the user).** Pop's scrim is black at .74 over a **white** root, so "the scrim's floor"
is not the page. The photograph covers the whole hero and the ground shows only past the mirrors' reach, about 4300 px (stage 1180
layout px x 3 x the 1.22 zoom), so I took the scrim's own colour, **`#000000`**, with the default brightness .6. Seen at 2560 on the
seed, a near-white landscape and a portrait: the seam blends, and the scrim and the lime ribbon below land as before. At a 4600 window
the black reads as a flat band about 140 px each side against the indigo mirrors; a deep violet would match the seed there but would
mismatch every upload, so it was not taken. If the user would rather have another ground, it is the one literal in `wideV0`.

**Proved** (dev server on 5199, scratchpad scripts; the before set is the working tree at the start of the session):
- `digest.mjs` themes 1 to 4, `WIDTHS=desktop`, all categories x layouts: 192 renders before, then 48 per theme after each template's edit,
  **0 differ** for every theme (the harness sets no surplus, so this proves the canvas path, the 1440 path and every other section).
- `sweep.mjs <Theme> 1440,1920,2560,3440 1` (Preview): the hero's box is identical to before at every window; **no ghost `<img>` at
  1440 and the header's `outerHTML` (data URIs elided) byte-identical to before there**; 3 ghost `<img>` at 1920 and up; the stage is
  1439 x 749 at 1920, 1439.5 at 2560 and 1440.9 at 3440 (1430 x 744 at 1440, Preview's classic scrollbar). Retro re-run at the end: the
  header `outerHTML` is byte-identical to Phase 1's at all four windows, so Retro layout 1 did not move.
- A near-white landscape and a portrait upload at 2560 under each template (a generated JPEG written to the header's `c.image`, so
  `headerFocus` gives it `50% 25%`): the seam blends on all eight, nothing covered that was not before, nav, name and chips unmoved.
  On the near-white landscape the stage is brighter than the sides darkened to .6, but the scrim and the seam hide the step; it reads as
  light ambient fill, not a panel (Retro's *weak case* in the Phase 0 notes, no worse here). A light photograph under Pop's lime-on-glass
  nav is low-contrast at 1440 too (not changed).
- `photo-probe --theme T --layout 1 --width 1440,768` with `--check`, `--check --blank` and `--check --drop`, each `photo-probe: PASS`
  for Lime, Grunge, Editorial and Pop (17 slots a width, 0 WRONG / NOT-RESTORED / MISSING / dead spot; `--blank` 7 appended; the same
  `partial` lines as before for an svg over the bio and gallery photos).
- `inline-probe --theme T --layout 1 --width 1440,768 --cat header --check`: `inline-probe: PASS` for all four (8 to 9 slots hit, 0 failing,
  2 off).
- `npx vite build`: passes.

**Not done, by scope:** layout 2 (no strip), layouts 3 and 4 (Phases 4 and 5), Lattice and Backline (Phase 3, next section), tablet, the real published
tab at 2560 (Phase 6; Preview renders the same `PublishedPage`). The root `index.html` is not refreshed.

## Phase 3: `LatticeHero` and `BacklineHero` layout 1 (2026-12-09)

**The call sites.** Both heroes are own-tree (`aspectRatio` + `maxHeight`, not `HeaderV0`), so each opts in where it draws its photograph:
`wideBackdrop(s, s.lattice)` / `wideBackdrop(s, s.backline)` and `<WideBackdrop s style={{ objectPosition: '50% 50%' }} ground={s.bg} />` in place of the `Photo`
(the old tree drew `50% 50%` on desktop; an upload's `headerFocus` still overrides it, in the ghosts too). Brightness .6 and blur 23 stand for both; neither
needed its own, so nothing was put to the user.

| Template | Flag | `ground` | Why |
|---|---|---|---|
| Lattice | `s.lattice` | `s.bg`, `#111` | the scrim's floor and the band's ground; the photograph sits in an `opacity .55` wrapper, and the wrapper holds the whole backdrop, so stage and mirrors take the same .55 |
| Backline | `s.backline` | `s.bg`, olive `#4C4E29` | the band's ground; the wash, the 90deg scrim and the torn foot are later siblings over the whole root |

**The risk, checked: Backline's torn foot.** `BacklineTear` is a sibling after the photograph wrapper at `left` / `right: -surplus`, so no mirror box clips it. Seen at 1920, 2560
and 3440 (crops of the screenshots): the fringe, the soft shadow and the paper grain run unbroken across both stage edges and out over the mirrors, on the seed, a
near-white landscape and a portrait. The 90deg scrim spans the window, not the stage (as before); the stage's left edge sits on a lighter point of it at 2560 than at 1440,
which the old strip also did. Lattice's dot field likewise still stretches over the window (not moved: it is not the photograph).

**Proved** (dev server on 5199, scratchpad scripts, the before set the working tree at the start of the session; sweeps at a 1440-tall window so Backline's 976 px hero shows whole):
- `digest.mjs` themes 5 (Lattice) and 8 (Backline), `WIDTHS=desktop`, all categories x layouts: 48 renders each, **0 differ** (canvas path, 1440 path, every other section).
- `sweep.mjs <Theme> 1440,1920,2560,3440 1` (Preview): the hero's box identical to before at every window; **no ghost `<img>` at 1440 and the header's `outerHTML`
  (data URIs elided) byte-identical to before there**; 3 ghost `<img>` at 1920 and up; stage 1439 x 749 (Lattice) / 1439 x 976 (Backline) at 1920, 1439.5 at 2560, 1440.9 at 3440
  (1430 wide at 1440, Preview's scrollbar). Restored visible share of the photograph's height: Lattice .78 at all four windows (unfixed .59 / .44 / .33 past 1440), Backline 1.00 (unfixed .75 / .57 / .42).
- A near-white landscape and a portrait upload at 2560 under each (a generated JPEG written to the header's `c.image`): the seam blends on all four, the tear and the ticket
  and chips are where they were. **Weak case, flagged, not changed:** on the near-white landscape the stage is brighter than the sides darkened to .6. Under Lattice it is
  soft (the .55 wrapper dims both); under Backline, whose seed photograph is not dimmed, it reads as a clearly lit stage with a soft feathered edge. If the user wants a lighter
  mirror for a light upload, it is `brightness` on the one `WideBackdrop` call per template (the Phase 6 "light-upload brightness" call, across templates).
- `photo-probe --theme T --layout 1 --width 1440,768` with `--check`, `--check --blank` and `--check --drop`, each `photo-probe: PASS` for Lattice (16 slots, 19 clicks; `--blank` 7 appended)
  and Backline (16 slots, 25 clicks; `--blank` 7 appended); 0 WRONG / NOT-RESTORED / MISSING / dead spot. Lattice's two `partial` lines are the chips over the header photograph and
  an svg over the gallery's, the same as before.
- `inline-probe --theme T --layout 1 --width 1440,768 --cat header --check`: `inline-probe: PASS` for both (Lattice 9 slots hit, Backline 16, 0 failing, 1 off each).
- Retro layout 1 re-run at the end: the header `outerHTML` is byte-identical to Phase 2's at all four windows.
- `npx vite build`: passes.

**Not done, by scope:** layouts 2 to 4, Headliner 1 and Paperback 1 (no strip), tablet, the real published tab at 2560 (Phase 6). The root `index.html` is not refreshed.

## Phase 4: `HeaderV3` layout 4, all nine templates (2026-12-09)

**The call sites.** `HeaderV3` has two photograph sites and each opts in where it draws the picture. The Lime tree (Lime, Grunge, Editorial, Pop, Lattice,
Paperback, Headliner, Backline) builds `wideV3` from the template flags, `{ ground: floor, style }`, and draws `WideBackdrop` in place of its `Photo` while
`wideBackdrop(s, wideV3)` is true; Retro's own arm does the same with `wideBackdrop(s, s.retro)`, `objectPosition: '50% 0%'` and `ground="#5B5E2E"`. In both the
old `aria-hidden` wrapper stays and holds either the backdrop or the old `Photo`, so below 1440 the markup is the old markup. The fade's floor is now one
name in the Lime arm, `floor = ed || pop || s.lattice ? s.bg : s.ac`, read by the scrim **and** by `ground`, so the two cannot drift.

| Template | `ground` (the fade's floor) | style | Why |
|---|---|---|---|
| Retro | `#5B5E2E` | `objectPosition: '50% 0%'` | `SCRIM.stack`, the next band's olive; top-anchored as the old tree drew it |
| Lime | `#AFE335` | `transform: scaleX(-1)` on the seed alone | the flip, below |
| Grunge | `#DF262C` | none | `s.ac` |
| Editorial | `#141414` | none | `s.bg`, the ink seat |
| Pop | `#FF2DA0` | none | `s.bg`, the pink seat |
| Lattice | `#111111` | none | `s.bg` |
| Paperback | `#F8158F` | none | `s.ac` (the placeholder card's pink) |
| Headliner | `#F8A351` | none | `s.ac` |
| Backline | `#D4BE1E` | none | `s.ac` |

**Lime's flip.** The old tree flipped the seed at desktop (`s.lime && !s.imageFocus`, a CROP node's mirror; an upload reads backwards, so it is the seed's alone).
`wideV3.style` carries that same `transform: scaleX(-1)` into the sharp layer **and** every blurred copy (they all take `style` through `Photo`), so each mirror,
itself `scaleX(-1)` of the stage, continues the flipped picture. Seen at 2560 on the seed: the DJ stands right of the name as at 1440 and the mirrors reflect the
flipped crowd. With an upload `style` is `undefined`, the crop is the upload's own `50% 25%`, and the transform is `none` in the measure.

**The open call, put to the user and answered (2026-12-09): the dark mirror stands.** Every other floor on this layout is a bright accent, so a mirror darkened to
.6 beside it was a user call, not a default. Three looks were rendered at 2560 on the seed under Lime, Grunge and Pop and on a near-white upload, and the user chose
**A, the dark mirror at .6 with the accent floor as ground** (the helper's defaults, as layout 1): the accent fade at the foot runs unbroken under the stage and both mirrors
and meets the next band; Grunge's red scrim hides the step on a monochrome seed; Lime and Pop read as darker ambient fill. Not taken: **B**, brightness .85 on the six bright
floors (nearly the same on the seeds; shrinks the near-white step), and **C**, no mirror and the accent as a flat ground with a 4 % feather (reads as a haloed panel on a
colour wall: a dark halo round the photo and no longer full-bleed). The screenshots were `var-A/B/C` in the scratchpad (not durable). No `brightness` is passed at any site,
so a later "lighter on the bright six" is one prop per `WideBackdrop` call.

**The scrim lands where it did.** The fade (`linear-gradient(0deg, floor 0%, transparent 100%)`) is a later sibling spanning the whole band, so past 1440 it lies over the stage
and the mirrors alike and the band's foot is the accent edge to edge, meeting the next section. Seen at 2560 and 3440 on all nine, on the seed and both uploads.

**Proved** (dev server on 5199, scratchpad scripts, before = the working tree at the start of the session, HeaderV3 untouched):
- `digest.mjs` themes 0 to 8, `WIDTHS=desktop`, all categories x layouts: 432 renders before, 48 per theme after, **0 differ** for every theme (the harness sets no surplus: the canvas path,
  the 1440 path and every other section).
- `sweep.mjs all 1440,1920,2560,3440 4` (Preview, window 1440 tall), before and after: the hero's box is identical at every window on all nine (1430 x 894.3 at 1440, 900.6 tall
  past it); **no ghost `<img>` at 1440 and the header's `outerHTML` (data URIs elided) byte-identical to before there**; 3 ghost `<img>` at 1920 and up; the stage 1439 x 900.6 at 1920,
  1439.5 at 2560, 1440.9 at 3440, centred on the window (x 235.5 at 1920). The photograph's visible share of its height is restored to its 1440 value at every window: Retro and
  Grunge and Headliner 1.00 (unfixed .905 / .678 / .504 for Retro), Lime, Editorial, Lattice and Paperback .94, Backline .92, Pop .80 (unfixed .453 and .337 at 2560 and 3440).
  Lime's sharp layer reads `matrix(-1, 0, 0, 1, 0, 0)` at every window, the other eight `none`.
- **Tablet unchanged:** Preview's Tablet tab at 1440 and 2560 on all nine: a 768 x 1024 frame at both, 0 ghost layers, 2 images.
- A near-white landscape and a portrait upload at 2560 under all nine (a generated JPEG written to the header's `c.image`): the seam blends on all 18, the scrim and the band's
  foot land on stage and mirrors, nav, name, chips and seal where they were, and Lime's upload carries no flip. **Weak case, as in Phases 2 and 3, flagged and not changed:** on the
  near-white landscape the dark-floored templates (Retro, Editorial, Lattice) show the lit stage against sides darkened to .6, a soft panel; under the bright floors the
  accent fade softens it.
- `photo-probe --theme T --layout 4 --width 1440,768`: `--check --blank` and `--check --drop` end `photo-probe: PASS` for all nine (`--blank` 7 appended; the same `partial` line for the
  video photograph's static spans as before). **`--check` alone, run as `scripts/photo-probe.mjs` is, ends `FAIL` on all nine** with one to four WRONGs, every one the same message,
  `the dialog frames null but the panel shows <the seed>`, on `header.image` of every template and also on untouched sections' slots (bio, media, gallery). **It is not this change:** the probe
  runs on the canvas path (no surplus, so the gate is off and the DOM is the old DOM, digest-proved), and **the unmodified HEAD, run as a control on a second server, fails the same way**
  (the same message at both widths). The cause is the probe's own timing: `clickAt` reads `__dialog()` 160 ms after the click, and the crop dialog's `<img>` has not mounted by then on this
  machine at layout 4 (`src` is `null` when there is no `<img>`). **A scratchpad copy of the probe with 700 ms there ends PASS** (Retro first: 17 slots at both widths, 0 WRONG; the eight
  others in the line below). `scripts/photo-probe.mjs` itself was not edited (rule: no script under `source/scripts/`); whoever next touches it should lengthen that wait.
  **All nine end `photo-probe: PASS` with the 700 ms copy** (`--check`, 1440 and 768: 17 slots hit each, Paperback 18, 0 WRONG / NOT-RESTORED / MISSING / dead spot, 22 to 42 clicks).
- `inline-probe --theme T --layout 4 --width 1440,768 --cat header --check`: `inline-probe: PASS` for all nine (9 slots hit, 0 failing, 2 off: the header's kicker and location, not drawn at layout 4).
  **Headliner and Backline failed it first, and that predates this change:** `UNLEDGERED header.kicker / header.location, drawn at no width`, because `INLINE_OFF` has no `Headliner.3.` or
  `Backline.3.` row for the two keys (the other seven templates have theirs; `data.js` was untouched by this phase until then). **Four ledger rows were added in `data.js`**
  (`Headliner.3.header.kicker`, `.location`, `Backline.3.header.kicker`, `.location`, the same reasons as Lattice's) and both probes re-run end PASS. Their layouts 2 and 3 very likely
  have the same gap; **no rows were written for them** because nothing measured them (an unledgered slot is the probe's way of saying so).
- Retro layout 1 and Backline layout 1 re-run at the end: the header `outerHTML` is byte-identical to Phase 2's (Retro) and Phase 3's (Backline) at all four windows, so layout 1 did not move.
- `npx vite build`: passes.

**Not done, by scope:** layout 3 (Phase 5), layouts 1 of Headliner and Paperback, layout 2, tablet, the real published tab at 2560 (Phase 6; Preview renders the same `PublishedPage`). The root `index.html` is not refreshed.

## Phase 5: `HeaderV2` layout 3, all nine templates (2026-12-09)

**The call sites.** `HeaderV2` has two photograph sites. The Lime tree (Lime, Grunge, Editorial, Pop, Lattice, Paperback, Headliner, Backline) builds
`wideV2 = { ground: floor, brightness }` and draws `WideBackdrop` in place of its `Photo` while `wideBackdrop(s, wideV2)`; Retro's own arm does the same with
`wideBackdrop(s, s.retro)`, `objectPosition: '50% 0%'` and `ground="#111111"`. As in Phase 4 the fade's floor is one name, `floor = ed ? s.bg : pop ? s.box3 : s.box1`,
read by the scrim **and** by `ground`, so the two cannot drift. No style is passed on the Lime tree (the old tree drew the seed centred).

**The stage is the card, and needed no `stage` prop.** The brief expected to pass the card's own box. It is already the default: the card is `s.surplus` wider each side than
its 1440 self (its content is padded in by `calc(padX + s.surplus)`), and the helper's default stage is `left` / `right: s.surplus` inside the photograph wrapper, which is the card's
padding box. Measured, the stage is 1389 to 1401 px wide at 1920 to 3440 (the 1440 card is 1390.3; Retro 1382.3 to 1390.9) and centred on the window (x 255.5 at 1920). The mirrors
live inside the card, so **its `overflow: hidden` and radius clip them**: the four corners at 1920, 2560 and 3440 (crops, seed, near-white and portrait; Retro, Lime, Grunge, Editorial, Pop,
Lattice, Paperback, Headliner) are clean, and Retro's 5 px border, Pop's 8 px ring and Paperback's and Lattice's hairlines stand over stage and mirrors alike. The card has no outer
shadow; its ring is a later sibling span, and the scrim, Grunge's head fade and the nav's head fade are later siblings too, so they still land.

| Template | `ground` (the floor, checked in the DOM) | mirror |
|---|---|---|
| Retro | `#111111` | .6 |
| Lime | `#2E3928` | .6 |
| Grunge | `#1A1A1A` | .6 |
| Editorial | `#141414` | .6 |
| Pop | `#4612BE` | .6 |
| Lattice | `#1B1B1B` | .6 |
| Paperback | `#FFF6C2` | **.85** |
| Headliner | `#8A0F0F` | .6 |
| Backline | `#5C5E36` | .6 |

**The open call, put to the user and answered (2026-12-09): Paperback .85, the others .6.** Paperback's floor is a light cream, where a mirror darkened to .6 stands as a grey-yellow
band beside a pale card (clearest on a near-white upload; the seed is milder). Rendered at 2560 under Paperback, Pop and Lime, on the seed and a near-white upload: mirror .6, .75, .85, 1.0 and a
flat floor with a 3 % feather. .6 left the step; 1.0 was seamless but carries no depth; the flat floor reads as a haloed panel on a cream wall and is no longer full-bleed. The user chose **.85
on Paperback alone**. One `brightness` prop on that site, via `wideV2.brightness` (`undefined` for the other eight, so the helper's .6 applies). The screenshots were
`mt-<Theme>-seed|white.png` in the scratchpad (not durable).

**Proved** (dev server on 5199, scratchpad scripts, before = the working tree at the start of the session):
- `digest.mjs` themes 0 to 8, `WIDTHS=desktop`, all categories x layouts: 432 renders before, 48 per theme after, **0 differ** for every theme.
- `sweep.mjs all 1440,1920,2560,3440 3` (Preview, window 1440 tall), before and after: the hero's box is identical at every window on all nine (1430 x 894.3 at 1440, 900.6 tall past it);
  **no ghost `<img>` at 1440 and the header's `outerHTML` (data URIs elided) byte-identical to before there**; 3 ghost `<img>` at 1920 and up; the stage as above. The photograph's visible share
  of its height is restored to its 1440 value at every window: Retro, Grunge and Headliner 1.00 (unfixed .878 / .653 / .483 for Retro), Lime, Editorial, Lattice and Paperback .92, Backline .91, Pop .79 (unfixed .44 and .33 at 2560
  and 3440). Mirrors read `brightness(0.6)` on eight templates and `0.85` on Paperback.
- **Tablet unchanged:** Preview's Tablet tab at 1440 and 2560 on all nine: a 768 x 1024 frame at both, 0 ghost layers, 2 images. The editor canvas is the digest's `surplus: 0px` path.
- The seed, a near-white landscape and a portrait upload at 2560 under all nine (a generated JPEG written to the header's `c.image`): the seam blends on all 27, the scrim and the card's foot land on stage
  and mirrors, nav, name, chips and polaroid where they were. **Weak case, as in earlier phases, flagged and not changed:** on the near-white landscape the dark-floored templates (Retro, Editorial, Lattice,
  Grunge) show a lit stage against sides darkened to .6, a soft panel. **Seen, not changed:** Grunge's grain patch (`Grain`, 1148 layout px wide from the card's left) ends in a vertical edge on a wide
  card; the unfixed card shows it too.
- `photo-probe --theme T --layout 3 --width 1440,768`: `--check --blank` and `--check --drop` end `photo-probe: PASS` for all nine (`--blank` 7 appended; 15 to 16 slots hit a width, 0 WRONG / NOT-RESTORED /
  MISSING / dead spot). **`--check` alone is the Phase 4 trap** (`the dialog frames null`, the probe reads the crop dialog 160 ms after the click; it fails at HEAD too) and was not run as such: the scratchpad
  copy with a 700 ms wait ends `photo-probe: PASS` for all nine (Retro 16 slots hit at both widths; Lattice, Headliner and Backline 15; the rest 16). `scripts/photo-probe.mjs` was not edited.
- `inline-probe --theme T --layout 3 --width 1440,768 --cat header --check`: PASS for all nine. **Headliner and Backline failed it first, and that predates this change:** exactly
  `UNLEDGERED header.kicker / header.location`, because `INLINE_OFF` had no `Headliner.2.` or `Backline.2.` row. **Four ledger rows were added in `data.js`** (`Headliner.2.header.kicker`, `.location`,
  `Backline.2.header.kicker`, `.location`; Lattice's reasons) and both re-run end PASS (8 and 9 slots hit at 768, 0 failing, 2 off). **The `*.1.` rows are still not written**: layout 2 is
  not in scope and nothing has measured it.
- **Layouts 1 and 4 did not move:** the header `outerHTML` of Retro's and Backline's layout 1 is byte-identical to Phase 3's at all four windows, and layout 4 of all nine is byte-identical to Phase 4's at
  all four windows (44 files compared, 0 differ).
- `npx vite build`: passes.

**Not done, by scope:** layout 2 (no strip), Retro 5 and 6, Headliner 1, Paperback 1, tablet, the real published tab at 2560 (Phase 6; Preview renders the same `PublishedPage`). The root `index.html` is not refreshed.

## Phase 6: cross-cutting, nothing new strips (2026-12-10)

**No code changed.** Both open calls were put to the user with numbers and screenshots and both came back *leave it*; `git status` is clean, so no digest, probe or build was
re-run (there is nothing for them to prove). What the phase produced is the measurements below, which Phase 7 copies into the notes.

**1. Upload weight (decision 4): the user chose to leave it (2026-12-10).** `WideBackdrop` draws four `<img>` of one source (sharp layer, two mirrors, underlay), so an upload
(a data URI) is four `src` attributes past 1440. Measured in Preview at 2560 on Retro layouts 1, 3 and 4 (the three sites on one page are not possible, so one at a time; the
numbers are the same at all three to the tenth of a MB), one fresh headless Chrome per case, a generated photograph-like picture written to the header's `c.image`:

| Upload | Data URI | Header `src` bytes at 1440 | at 2560 (data URI) | at 2560 (one blob URL) |
|---|---|---|---|---|
| JPEG 2400 x 1600 | 1.73 MB | 1.65 MB | 6.61 MB | 0 (four short blob URLs) |
| PNG 2400 x 1600 | 10.3 MB | 10.26 MB | 41.0 MB | 0 |
| JPEG 6000 x 4000 | 10.0 MB | 10.0 MB | 40.0 MB | 0 |

JS heap is **flat** (46 to 48 MB in every case, so V8 shares the string; the cost is the DOM attribute and what Blink holds). Whole-process RSS swung by hundreds of MB between
identical runs and decided nothing; **renderer RSS, median of three** (`ps` by `--type=renderer`, after three GCs) did:

| Upload | 1440 | 2560, data URI | 2560, blob URL |
|---|---|---|---|
| JPEG 2400 (1.7 MB) | 694 MB | 754 MB (+60) | 767 MB (+73, no gain) |
| PNG 2400 (10.3 MB) | 907 MB | 1059 MB (+150) | 933 to 940 MB (+30; one run read 651) |

**What the numbers say.** A blob URL helps only a large upload. **The editor's Apply bakes a header photograph to a data URI capped at 2400 px (`WHOLE_MAX_EDGE`, JPEG at .9), so a
real upload is a ~0.5 to 2 MB JPEG and the blob saves nothing measurable there.** The heavy cases are a **PNG** (`bake` keeps `image/png`; 10 MB at 2400 px of a photograph) and
the `finish(original)` fallback when baking throws (an uncapped original). Options put to the user: leave it; a blob URL always (memoised per data URI in `PublishedPage`, revoked on unmount);
a blob only over ~3 MB; leave it and re-encode a header PNG as JPEG at the source. **Chosen: leave it**, and the PNG re-encode is recorded as a follow-up, not done (it is `ImageEditor`'s bake,
outside this plan). A blob would also need an effect and revoke bookkeeping in `PublishedPage` and risks a revoked URL on republish into the open tab. The editor tree under Preview
holds the same data URI too (the document read 10.4 MB against the header's 6.6 for the JPEG), so a blob in the published tree alone would not have halved the page.

**2. The real published tab at 2560 (Publish, then the dialog's Open), against Preview.** Twelve pages, one template per site: Retro 1 / 3 / 4, Lime 1 / 3 / 4, Backline 1 / 3, Paperback 3 / 4,
Headliner 3 / 4, at 1440 and 2560, window 1440 tall (the popup driven as a `Page`, `popup.setViewport` plus a dispatched `resize`). **All 24 renders agree with Preview:** 0 ghost `<img>` at
1440 and 3 at 2560 in both; the hero is 749.3 / 900.6 / 975.3 to 976 tall in both; the sharp photograph's box matches within the scrollbar (the tab's classic-scrollbar-free window is 1440 and
2560 wide where Preview's scroller is 10 px narrower: stage 1439.8 against 1439.5 at 2560, the card 1399.8 against 1399.5); the photograph's visible share of its height is identical to the third
decimal (Retro 1 .999, Retro 3 / 4 1.00, Lime 1 .781, Lime 3 .922, Lime 4 .938, Backline 1 1.00, Backline 3 .907, Paperback 3 .922, Paperback 4 .938, Headliner 3 / 4 1.00); the page zoom is
1.2203 in the tab at both windows (Preview reads 1.2119 at 1440 for the same reason, 1.2203 at 2560). 0 page errors. Seen by eye on Backline 1 and Paperback 3 in the tab: the tear and the card's
ring run unbroken over stage and mirrors. **Preview and the real tab render the same `PublishedPage`, and this is now measured on all five site shapes, not read.**

**3. Tablet: the real tab adds something Preview's Tablet tab does not, and is clean.** Preview's Tablet tab is a fixed 768 frame (surplus 0), so it cannot show a surplus. The real published tab
picks its layout by window width alone (`w < 1180` is tablet), and **a tablet-width window does carry a surplus** (the tablet canvas is 768, so a 1000 px window has 116 px a side), which is the
case the `!s.narrow` gate exists for. Measured in the real tab at **800, 1000 and 1179 wide**, layouts 1, 3 and 4 of all nine templates: **81 renders, 0 ghost layers, 2 `<img>` each, the photograph
at its full height (visible share 1.00; Lattice 1 at 1179 .954, the number Phase 0 recorded)**, no page error. Preview's Tablet tab at 1440 and 2560 was already clean in Phases 4 and 5. Nothing strips
at tablet.

**4. The light-upload brightness call: the user chose to keep .6 (2026-12-10); Paperback layout 3 stays .85.** A near-white landscape (the generated JPEG of the earlier phases) at 2560 under
Retro, Editorial, Lattice and Grunge at layouts 1, 3 and 4, mirror **.6 against .8** (the filter edited in the DOM, `var.mjs`, since no `brightness` is passed): on all twelve the lit stage shows
as a soft panel against the darkened sides at .6, and **.8 roughly halves the step without removing it**; on the seed photographs the two are nearly indistinguishable (.8 a touch more ambient
fill). Grunge 1 and 3 are the least affected (the black scrim hides most of the step). Not seen in either: a hard seam, a covered nav,
name or chip. **Also seen, not changed (not the mirror's doing):** on a near-white landscape the top-row nav copy that is white on the scrim's thin head (Retro 1 and 4's links, Lattice's)
is low-contrast, at 1440 too. Options put to the user: keep .6; .8 on the four dark-floored templates; .8 as the helper's default; an automatic per-upload luminance read. **Chosen: keep .6**,
so no `brightness` prop was added anywhere and the helper's default stands. The screenshots were `mtv-<Theme>.png` (near-white) and `mts-<Theme>.png` (seed) in the scratchpad (not durable).

**Not done, by scope:** nothing new strips (layout 2, Retro 5 and 6, Headliner 1 and Paperback 1 stay out); the PNG re-encode (above); the root `index.html` is not refreshed. Phase 7 closes.

## Rollout plan (other templates and layouts)

Status: **all phases done. Retro layout 1, `HeaderV0` under Lime, Grunge, Editorial and Pop, Lattice and Backline layout 1, and `HeaderV3` layout 4 and `HeaderV2` layout 3 on all nine (Phases 1 to 5, 2026-12-09); Phase 6, the cross-cutting checks, and Phase 7, the close, 2026-12-10, neither with a behaviour change; scope confirmed by the user,
in the order of the numbered list under *The sites really in scope*.** One phase is one session and ends in a hand-off prompt. Every phase
keeps the standing rules: nothing under 1440 and nothing on the editor canvas changes, no commit or push unless asked, the root
`index.html` is not refreshed, and a one-off probe or script lives in the scratchpad, not `source/scripts/` (a new file there reloads Vite).

### What Phase 0 measured (2026-12-09; replaces the survey by reading, which was wrong in five places, listed below the tables)

**Method.** Every template x header layout 1 to 4 (Retro also 5 and 6), 38 pages, at windows 1440 / 1920 / 2560 / 3440, in **Preview**
(`PublishedPage`, live; the editor walked from the picker, Retro's 5 and 6 set through the builder's `st`, as `photo-probe` does). Per
render: the hero's box, the header photograph's box, `object-fit: cover`'s visible share of its height and width, the photograph's
scale, clipping ancestors, ghost layers, the scrim, a screenshot. 152 renders, 0 page errors, 0 failures.
Checked: the **real published tab** (Publish, Open) at 1440 and 2560 for Retro 1, Lime 3 and 4, Backline 1 and Headliner 1 agrees with
Preview (boxes within 10 px, visible share within 0.012); Preview's scroller is a classic-scrollbar 10 px narrower than the window, so
its "1440" lays out at 1430 (zoom 1.2119, not 1.2203). **Window height does not matter**: the sweep ran at 900 and again at 1440 tall
and all 152 renders match to the tenth of a pixel. **Tablet windows** (layout 1 of all nine, published tab, 1000 and 1179 wide): no
strip (visible height 1.00, Lattice 0.954 at 1179), so decision 5 stands. Numbers are the **seed photographs'**; an upload's share
follows its own aspect, and the box is the invariant. Ghost layers: Retro layout 1 past 1440 only (3 `<img>`: two mirrors and the
underlay; none at 1440 and none in the other 148 renders).
Shots: `/private/tmp/claude-501/s/339760918499/scratchpad/out/shots-h1440/<Theme>-L<n>-<width>.jpg` (1440 px tall, whole heroes; the
scratchpad is not durable). Script `.../scratchpad/sweep.mjs`, data `.../scratchpad/out/sweep-h1440.json`.

**Matrix.** Each cell is a verdict and the photograph's visible share of its height at 1440 · 1920 · 2560 · 3440. A site that strips is
one whose photograph box grows with the window at a fixed height; the shares then fall. A stage restores a design's 1440 share, not
100 % (Lime, Editorial, Lattice and Pop are already cropped at 1440 by their seeds' aspect).

| | L1 | L2 Side by side | L3 Framed photo | L4 Stacked | L5 / L6 |
|---|---|---|---|---|---|
| Retro | **done** 1.00 · 1.00 · 1.00 · 1.00 (unfixed: 1.00 · .75 · .56 · .42) | no strip | **strips** 1.00 · .88 · .65 · .48 | **strips** 1.00 · .91 · .68 · .50 | no strip |
| Lime | **strips** .78 · .59 · .44 · .33 | no strip | **strips** .92 · .69 · .51 · .38 | **strips** .94 · .71 · .53 · .39 (flipped) | n/a |
| Grunge | **strips** .98 · .74 · .55 · .41 | no strip | **strips** 1.00 · .86 · .64 · .48 | **strips** 1.00 · .89 · .66 · .49 | n/a |
| Editorial | **strips** .78 · .59 · .44 · .33 | no strip | **strips** .92 · .69 · .51 · .38 | **strips** .94 · .71 · .53 · .39 | n/a |
| Pop | **strips** .67 · .50 · .38 · .28 | no strip | **strips** .79 · .59 · .44 · .33 | **strips** .80 · .61 · .45 · .34 | n/a |
| Lattice | **strips** .78 · .59 · .44 · .33 | no strip | **strips** .92 · .69 · .51 · .38 | **strips** .94 · .71 · .53 · .39 | n/a |
| Paperback | no strip (tilted card) | no strip | **strips** .92 · .69 · .51 · .38 | **strips** .94 · .71 · .53 · .39 | n/a |
| Headliner | no strip (fixed stage) | no strip | **strips** 1.00 · .81 · .60 · .45 | **strips** 1.00 · .83 · .62 · .46 | n/a |
| Backline | **strips** 1.00 · .75 · .57 · .42 | no strip | **strips** .91 · .68 · .51 · .38 | **strips** .92 · .70 · .52 · .39 | n/a |

**Sites.** Boxes are screen px at 1440 to 3440 (Preview, so 1430 to 3430 wide); `pos` is the photograph's `object-position`.

| Site | Layouts | Photograph's box | Verdict | pos | Scrim floor (the ground the mirrors meet) |
|---|---|---|---|---|---|
| `HeaderV0` | L1: Retro (done), Lime, Grunge, Editorial, Pop | the hero band, 1430 to 3430 x 744 to 749 | strips | Retro `50% 0%`, rest `50% 50%` | Retro `#111`; Lime `#15180F`; Grunge `#000` solid to 21.5 %; Editorial `#141414`; **Pop black at .74 over a white root** |
| `LatticeHero` | Lattice L1 | the hero band, 1430 to 3430 x 744 to 749 | strips | `50% 50%` | `#111` at .55 to .9 over `#111`, plus an orange radial |
| `BacklineHero` | Backline L1 | the hero band, 1430 to 3430 x 968 to 976 | strips | `50% 50%` | a 90deg olive scrim (`#23240F` .82 to .25 to .55) and a 0deg wash over `#4C4E29` |
| `HeaderV2` | L3, all nine | a rounded card the window wide less its 20 px margin (25 for Retro), 1390 to 3390 x 855 to 861 (Retro 1382 to 3380 x 847 to 851) | strips | Retro `50% 0%`, rest `50% 50%` | Retro `#111`; Lime `#2E3928`; Grunge `#1A1A1A`; Editorial `#141414`; Pop `#4612BE`; Lattice `#1B1B1B`; **Paperback `#FFF6C2` (light)**; Headliner `#8A0F0F`; Backline `#5C5E36` |
| `HeaderV3` | L4, all nine | the hero band, 1430 to 3430 x 894 to 901 | strips | Retro `50% 0%`, rest `50% 50%`; **Lime `scaleX(-1)`, the only flip** | **accent colours**: Retro `#5B5E2E`; Lime `#AFE335`; Grunge `#DF262C`; Editorial `#141414`; Pop `#FF2DA0`; Lattice `#111`; Paperback `#F8158F`; Headliner `#F8A351`; Backline `#D4BE1E` |
| `HeaderV1` | L2, all nine | a framed picture, 614 to 636 x 636 to 762 (Pop's is the tall one), the same at every window | no strip | per template (22 %, 50 %, 95 %) | n/a |
| Retro `HeaderV4`, `HeaderV5` | Retro L5, L6 | a framed card, 1319 to 1329 x 701 to 706 (L5) and 618 to 623 (L6), the same at every window, on flat sand | no strip | `50% 50%` | n/a |
| `HeadlinerHero` | Headliner L1 | a stage of 1439 x 819 under clipped wedge panels; the panels' maroon and orange run out to the window's edges (seen at 2560) | no strip | `50% 50%` | n/a |
| `PaperbackHero` | Paperback L1 | a tilted (6 degrees) card, 492 x 589, on a coloured band | no strip | `50% 50%` | n/a |

**Where the measurement overturns the survey by reading**

1. **Layout 4 strips on all nine templates**, not "probably not": its band is 900 tall but the window grows past it. It is milder than
   layout 1 at 1920 (.83 to .94 of baseline) and as bad at 2560 and 3440.
2. **Layout 3's card is not in the page gutter.** It is the window wide less 20 px a side at a fixed height, with rounded corners, so
   the mirrors live inside the card, not on the page. Retro's card is 25 px a side.
3. **Layouts 3 and 4 read on nine templates, not the first five.** The four newer templates' placeholders share the Lime tree (their boxes
   match Lime's to the tenth of a pixel); Retro has its own numbers for both.
4. **Retro 5 and 6 do have a photograph**, in a card that stays 1319 to 1329 wide, so they do not strip.
5. **Only Lime's layout 4 carries the flip.** The eight others on that tree draw the seed unflipped.

**The sites really in scope**, in the order I would take them (a user call, since it swaps the plan's Phases 3 to 5 as worded: newer
four, then `HeaderV3`, then `HeaderV2`): layout 1 first because it is the layout every template's setup modal leads with, then the
band that is the same shape as `HeaderV0`, then the card, which has the most to settle.

1. **Phase 1:** the helper, with Retro layout 1 moved onto it (nothing new strips).
2. **Phase 2:** `HeaderV0` layout 1 under Lime, Grunge, Editorial and Pop. Open: Pop's scrim is black at .74 over a **white** root, so
   "the scrim's floor" is not a ground there.
3. **Phase 3:** `LatticeHero` and `BacklineHero` layout 1 (two own-tree components, so the 90deg scrim and the torn foot are the risk).
   With 2, every template's layout 1 is done (Headliner and Paperback need nothing).
4. **Phase 4 (done 2026-12-09):** `HeaderV3` layout 4, nine templates, Lime's flip carried into the mirrors. Open, settled (the dark mirror stands): the floors are bright accents
   (lime, red, pink, amber, mustard), so a darkened mirror beside them is a user call, not a default.
5. **Phase 5 (done 2026-12-09):** `HeaderV2` layout 3, nine templates, the stage being the card. Open, settled (Paperback's mirror is .85, the other eight .6): Paperback's floor is a light `#FFF6C2`, where
   Retro's brightness .6 is wrong; the rounded corners clip the mirrors, and the ring and scrims stand over them.

**Out of scope** (no strip): layout 2 on all nine, Retro 5 and 6, Headliner 1, Paperback 1, tablet. Phase 6 (upload weight, the published tab at 2560) and Phase 7 are unchanged.

Layouts 2 to 4 of Lattice, Paperback, Headliner and Backline are Lime's / Pop's trees in their tokens (placeholders), so they
inherit whatever `HeaderV2` / `HeaderV3` get, with that template's own ground. The `s.footer`, gallery and video photographs are not headers.

### Design decisions the rollout needs (recommended answers; the user can overrule)

1. **One helper, parameterised.** `wideBackdrop(s)` loses `s.retro` and gains a per-site opt-in (a `wide` argument at the call
   site), because a site is only in once it has been looked at. `WideBackdrop` takes: the photograph's `style` (its `objectPosition`
   or flip, shared by the sharp layer and all blurred copies), the stage's own box (default `left` / `right: s.surplus`; the framed card
   passes its own), the **ground** colour (Retro `#111111`; each template's scrim floor or `s.bg`), and optionally the blur strength.
2. **The ground is the template's, not `#111`.** Read it from the scrim's floor colour per template, or the seam leaks a black band
   on Lime's, Pop's and Editorial's lighter headers.
3. **Brightness .6 is Retro's.** Check each template's mirror against its scrim; a light template may want a lighter mirror
   (a per-site number, not a global). Option B (flat ground, no blur) stays the fallback for a site where blur looks wrong.
4. **Weight.** Four `<img>` copies of an upload is a data URI four times. Phase 6 decides between a blob URL made once per upload and
   leaving it; measure the published page's DOM size first.
5. **Tablet** stays out (`!s.narrow`): its hero is 3 / 4. Revisit only if Phase 0 shows a strip there.

### Phases

- **Phase 0, measure. Done 2026-12-09 (the tables above).** A sweep (scratchpad script, puppeteer on the cached headless Chrome, `source/scripts/digest.mjs` as the model)
  that, for every template x layout 1 to 4 (and Retro 5 and 6) at windows 1440 / 1920 / 2560 / 3440 in the published tab, records the hero's
  box, the photograph's box and `object-fit` crop (visible share of its height), whether a ghost exists, and a screenshot. Output: a table in
  this file replacing the survey above, marking each site *strips* / *no strip*, and a list of the sites that are really in scope.
  Decision gate: the user confirms the scope before any code.
- **Phase 1, generalise the helper. Done 2026-12-09 (the section above).** `wideBackdrop(s, wide)` and `WideBackdrop`'s props per decisions 1 to 3,
  Retro layout 1 moved onto the new signature, proved unchanged.
- **Phase 2, `HeaderV0` under Lime, Grunge, Editorial and Pop (layout 1). Done 2026-12-09 (the section above).** One template at a time, each its own ground and brightness,
  a seed, a light upload and a portrait upload at 2560 each, then `photo-probe --theme T --layout 1 --width 1440,768` three ways and `inline-probe`
  for the header (the mirrors carry no text, so it must not move). Open: Pop's scrim is black at .74 over a white root.
- **Phase 3, `LatticeHero` and `BacklineHero` (layout 1). Done 2026-12-09 (the section above).** Their heroes are `aspectRatio` + `maxHeight`; Backline's 90deg scrim and torn
  foot are the risk. With Phase 2, every template's layout 1 is done (Headliner and Paperback need nothing).
- **Phase 4, `HeaderV3` (layout 4), all nine templates. Done 2026-12-09 (the section above).** Lime's desktop flip is carried into the copies (the only flip). The floors are
  accent colours; the user chose the dark mirror (.6) with the accent as ground, so no per-template brightness was added.
- **Phase 5, `HeaderV2` (layout 3), all nine templates. Done 2026-12-09 (the section above).** The stage is the card (the default stage already is: no `stage` prop); the rounded corners clip the mirrors, and Paperback's light floor takes .85. Layouts 2 to 4 of the newer four are Lime's / Pop's
  trees in their tokens, so Phases 4 and 5 give them the template's own ground.
- **Phase 6, cross-cutting. Done 2026-12-10, no code change (the section above).** The upload weight (decision 4: left, the numbers recorded), the real published tab at 2560 (12 pages, agrees with Preview),
  tablet (the real tab at 800 / 1000 / 1179, 81 renders, no strip) and the light-upload brightness call (.6 kept, Paperback layout 3 .85).
- **Phase 7, close. Done 2026-12-10, no behaviour change.** `notes/templates.md`'s section rewritten as one description (the gate and helper, a per-template table of ground, mirror brightness, flips and positions, the per-site notes, the weak case,
  Phase 6's weight and brightness, the proof and the probes' traps) in place of the per-phase paragraphs; `notes/photography.md`'s ghost-copy bullet checked against the code (it said two mirrors and omitted the unflipped underlay: corrected; the weight note's
  figures match Phase 6's and `WHOLE_MAX_EDGE` / `bake` / `finish(original)` exist as named); `CLAUDE.md`'s one sentence was already widened to the shipped scope by the layout-3 commit (Retro, Lime, Grunge, Editorial, Pop, Lattice and Backline layout 1, layouts 3 and 4
  of all nine), so it was left alone; `plans/README.md`'s index line brought up to date; `npm run build` from `source/` passes. Refreshing the root `index.html` and `published.html` stays a separate step the user asks for.

### Proof every phase repeats

At 1440 and below and on the canvas: no ghost layers and a `digest` with no diff for the sites touched. At 1920 / 2560 / 3440 in the
published tab: the band's height as before, the sharp photograph at the stage's own width, no hard seam on the seed, a light and a
portrait upload, nothing covered that was not before. `photo-probe --check`, `--blank` and `--drop` end `PASS`; the mirrors carry no
`data-photo`. `npx vite build` passes.
