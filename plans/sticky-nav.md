# Bring back the desktop menu bar and pin it on scroll

## Context

Since 2026-11-11 (`18c81dc`, `plans/header-nav.md`) header layouts 1–4 draw only a burger and Book Now, even on desktop.
Only layout 1 of Lattice, Paperback, Headliner and Backline, and Retro's layouts 5 and 6, show links.
The goal is the Figma bar back on desktop, and a menu bar that stays at the top while scrolling and looks good there.
`origin/main` is at `e7eeb58`, the same as local (checked 2026-12-08).

## Decisions (user, this session)

1. **The desktop bar matches Figma per layout.**
   - Layouts 1 and 4: globe or mark with the name, all section links, Book Now.
   - Layouts 2 and 3: a Music / Gigs / About capsule, a centred name, then Listen and Book Now.
2. **The bar sticks at all widths.** Tablet and phone stay burger and Book Now. Once scrolled, the menu drops down from the bar.
3. **Everything sticks:** all nine templates and all layouts, including the bars already inline.
4. **It sticks in the published tab and Preview only.** The editor canvas shows the bar in the header and does not stick it.

**This reverses recorded calls** (note this in the docs): the burger-only bar; no wordmark, centred name or Listen;
no capsule ground (2026-11-13, reversed only where desktop links are drawn); and "the menu never covers the page"
(the pinned drop-down does). Hero copy removed on 2026-11-11 (location, kicker, availability, subtitle, place card)
**stays removed**.

**No Figma frames exist** for any scrolled state, nor for layouts 2–4 of Lattice, Paperback, Headliner and Backline
(12 bars). Both are our design and need your sign-off from screenshots.

## Design

Paths: `ES` = `source/src/builder/EncoreSection.jsx`, `EB` = `…/EncoreBuilder.jsx`, `data` = `…/data.js`.

### A. The bars in the header (canvas, thumbnails, live)

- **Port selectively** from `git show '18c81dc^:source/src/builder/EncoreSection.jsx'`; never revert.
  - Keep today's `menu` prop, hide-while-open, keyboard and Tab-order work, and the narrow bar.
  - Layouts 1/4: `NavBar`'s desktop arm → `ES:2019-2046` (callers 3367, 5126, 5297).
  - Layout 2: old desktop nav and Retro `navCapsule` → `ES:3714`, `4044`.
  - Layout 3: → `ES:4367`, `4645`.
- **The old fitted geometry is the source.** Figma at 1440 (draw × 0.82) is the cross-check:

| | Box | Ground | Links |
|---|---|---|---|
| L1/L4 | x56, y28, 1328 wide; gap 23 | Capsule 74 high, radius 85, padding 10/10/10/20. Retro: none, 42 high | 16–24px by template |
| L1 fills | | Lime `#15180f`, Grunge `#000`, Editorial `#0e0e0e`, Pop white 12% + blur | |
| L4 fills | | Lime `#15180f`, Grunge `#000`, Editorial `#f6f0e8`, Pop `#fff` | |
| L2 | y30, 55 high | None; links capsule outlined, 34 high, padding 8/18, gap 18 | name 24px (Lime 32) |
| L3 | in the hero card, y36 | Links capsule filled and stroked | as L2 |

  Values come from theme and scheme tokens in `sectionVm`; a hex no token holds is a named literal.
- **Newer four, layouts 2–4:** the same shapes with their own wordmarks (no Paperback `brandTag`), faces and Book Now.
- **Fit.** Links never wrap.
  - Classic five: port the old fit (`vm.navEms` is still computed at `EB:1249-1278`; restore `navFits` / `navNameFit` from the old code).
  - Newer four: reuse their `*NavFit` arithmetic (`data:1422-2076`, `EB:1180-1208`).
  - Order: tighter gaps, smaller type, smaller name, name cut with `…` (the title cap is now 80), then burger.
  - `MenuPanel` renders only where the bar has a burger.
- **Links.**
  - `navModeDefault(theme, design)` (`data:1356`) returns `'minimal'` again at designs 1 and 2, now on all nine templates, so the panel's *Menu style* select tells the truth.
  - New `vm.barLinks` follows that resolved value.
  - `vm.navLinks` (the burger menus) follows only a **stored** `navMode`, else every section. Phone menus therefore keep the full list.
  - Add a hint on the field saying so.

### B. The pinned bar (live only)

- **A separate page-level bar**, because the heroes clip and a sticky child would release at the header's end.
- **`export function StuckBar` in ES**, reusing `BookPill`, `Wordmark`, the four template wordmarks, `ListenLink`, `navHref`, `menuColours` and the `MenuPanel` link styles. No effects.
  - Extract each newer template's bar row into a component the hero and `StuckBar` share.
- **A host in EB** (`PinnedNav`) owns the `IntersectionObserver`, `shown` and the drop-down's max height.
  - Keeping that state there means a scroll never re-runs `sectionVm` for the page.
  - The observer comes from `node.ownerDocument.defaultView`.
- **`PublishedPage` (`EB:6736-6761`)** builds the header vm once, uses it for both, and always wraps the page in the zoom div.
  - First child: `position: sticky; top: 0; height: 0; zIndex: 50`.
- **Sentinel** in `HeaderRoot` (`ES:1206`), `s.live` only, including the layout 5/6 path. It ends at the hero bar's bottom, so the pinned bar appears once that bar has left the screen.
- **Hidden state:** `visibility: hidden` and `inert`. Entrance: a short fade and slide in `index.css`, off under reduced motion. Its `nav` gets its own label.
- **Each width mirrors the hero bar** (Retro 5/6 keep inline links at 768). Where there is a burger:
  - An absolute drop-down under the bar.
  - Escape closes only it (capture phase).
  - A link or outside click closes it, and hiding the bar resets it.
- **Look** (`vm.stuck` tokens):

| Source layout | Pinned look |
|---|---|
| L1/L4 | The floating capsule, solid, soft shadow (Retro gets its dark menu ground; Pop drops the glass) |
| L2/L3 | Full-width solid band in the section's ground, hairline below, same capsule, name and pill |
| Newer four L1 | Their bar row on a solid band |
| Retro 5/6 | As L1 |

### C. Scroll offsets (live only)

- `scroll-padding-top` = bar height × zoom on the popup's `<html>` and on Preview's scroller. This covers nav links and the repertoire letter jump.
- Preview's open-on-section maths (`EB:6844`) subtracts the bar.
- A `s.stickTop` offset for the other sticky boxes: A–Z rail (`ES:18926`, `19097`), form card (`ES:36057`, `36457`), composed cell (`EB:6995`).

## Order of work

One phase per session, each ending with a paste-ready prompt for the next.

| # | Work | Verify |
|---|---|---|
| 0 | Branch off `main`; write `plans/sticky-nav.md` and its README row from this file. **Spike (gate):** sticky strip, sentinel and scroll padding | Zoomed popup at 1440 and 1920, Preview desktop and framed |
| 1 | `barLinks`, fit, tokens; classic layouts 1 and 4 | Screenshots against Figma at 1440, 1180 and the canvas; digest shows only desktop headers moved |
| 2 | The `navModeDefault` restore; classic layouts 2 and 3; Listen (`cta2`) | Same, plus the two *Menu style* checks (Reference, below) |
| 3 | Newer four, layouts 2–4; extract their L1 rows | Their L1 digest unchanged; **screenshots for your sign-off** |
| 4 | `StuckBar`, host, drop-down | 9 templates × layouts × 1440 / 768 / 390; keyboard walk in popup and Preview; reduced motion; **sign-off on the pinned look** |
| 5 | Offsets and other sticky boxes | Every link, letter jump, open-on-section; gallery viewer above the bar |
| 6 | `page-check.mjs`, docs, standalone build | All scripts pass |

**Each of phases 1–3 closes its own ledgers:**

- `in`: `cta2` becomes designs 1 and 2 on all nine, Retro also 4.
- `INLINE_OFF` rows, including where the canvas toolbar now covers Book Now.
- `inline-probe`, `focus-probe` and `photo-probe` on the header.
- `limits.mjs --check` and `--seeds`, and `reach.mjs`.
- An 80-character name, plus pages with 3 and 10 links.
- A long-title check, since a taller bar takes hero room.

**Other files:**

- `scripts/page-check.mjs:131-167` expects links behind a burger.
- `preview.jsx` gets `&stuck=1`.
- Docs: `notes/nav.md`, the header bullet in `CLAUDE.md`, `README.md`, `plans/header-nav.md`.
- At the end, rebuild the root `index.html` and `published.html` per `CLAUDE.md`. Commit only when asked.

## Risks

- Observing from the popup's window and inside framed Preview is unproven; phase 0 settles it before anything is built on it.
- Nine links with a long name will fall back to the burger on desktop; Editorial and the seeded pages are the tight cases.
- The sentinel must not change header geometry (check margin collapse on layout 2).
- Keyboard users reach the pinned bar only by tabbing back to the start of the page.

---

# Progress

Branch `sticky-nav` (off `e7eeb58`). Phases 0 to 6 done; phases 4 to 6 are uncommitted. Commit only when asked; nothing is pushed yet.

## Phase 0 — spike (2026-12-08): passes in the headless shell

Temporary code, measured and then removed. Phase 4 builds the real thing from this.

**Mechanism that works**

- `PublishedPage` returns `<div style={{ zoom: k === 1 ? undefined : k }}><PinHost />{page}</div>` (the wrapper at every width).
- `PinHost`'s root is `position: sticky; top: 0; height: 0; zIndex: 50`, the bar absolute inside it.
- Sentinel, in `HeaderRoot` between `MenuPanel` and the hero, `s.live` only:
  `<div aria-hidden style={{ position: 'relative', height: 0 }}><div data-pin-sentinel style={{ position: 'absolute', top: 0, left: 0, width: 1, height: <hero bar's bottom>, pointerEvents: 'none' }} /></div>`
- Observer, in an effect: `new el.ownerDocument.defaultView.IntersectionObserver(([e]) => setShown(!e.isIntersecting))`
  on `el.parentElement.querySelector('[data-pin-sentinel]')`. The implicit root is enough: Preview's scroller clips it.
- Scroll port: walk up from the pin to the first `overflow-y: auto | scroll` ancestor below `body`, else `documentElement`.
  `scale` = port's rect width / `offsetWidth` (1 for `documentElement`).
  `port.style.scrollPaddingTop = bar.getBoundingClientRect().height / scale + 'px'`; clear it on cleanup.

**Measured** (headless shell; Lime card 1 and Retro card 2)

- The pin holds at the port's top (`barTop` 0) at every scroll position: published 1440 and 1920 (zoom 1.22), 1180, 768, 390;
  Preview desktop (zoom 1.212), framed tablet (scale .778) and framed mobile (.94).
- A Book Now click (through `scrollToFragment`) lands the form's top one bar height down, within 0.5px, in all of them.
- The sentinel leaves every header element's top and height unchanged: Retro, Lime, Pop, Backline × cards 1–4 × 1440 / 768 / 390.
- No page errors.

**Traps**

- The observer's callback can take more than 300 ms after the first big jump (first raster of that part of the page).
  A probe must wait about 1.5 s, or poll.
- The spike's effect had no dependency list, so it re-subscribed on every render. The real host needs one that
  re-runs on width, device and section changes.

**Not tested**

- **A hidden builder tab, which is the production case**: whoever views the published tab has the builder tab in the
  background, and the headless shell never hides a tab. The observer's update is not a React event, so its render is
  probably scheduled through the builder's window. **Phase 4's first step:** a real window with `chromeForTesting()`
  (`scripts/gutter.mjs`'s recipe) and the builder tab backgrounded. If the bar lags, wrap the update in `flushSync`,
  or toggle the bar's DOM from the callback.
- Retro's layouts 5 and 6 (the spike placed no sentinel on `HeaderRoot`'s early return).
- An open in-flow menu above the sentinel.
- The always-on wrapper at 1180 / 768 / 390: only the sentinel was diffed, not the wrapper.
- Safari and Firefox.

## Phase 1 — classic layouts 1 and 4 (2026-12-08): done, committed

**What landed**

- `data.js`: `classicNavFit()`, the bar's fit.
- `EB` `sectionVm`: `vm.barLinks` (follows the resolved `navMode`), `vm.navLinks` (follows only a stored one, so the
  menus do not move in phase 2), `vm.navEms` now off `barLinks`, and `vm.navBar` (fit and colours): header only,
  desktop, designs 0 and 3, themes 0–4. Everywhere else it is absent and the bar is today's.
- `ES`: `DeskBar` (chosen by `NavBar` when `s.navBar.inline`), `GlassLayer`, `Wordmark`'s `fit` (the dead 390 arm
  went), `.hv-focus` on the bar's links, and `HeaderRoot` mounts no panel while any bar is inline (the newer four's too).

**The fit, in order**: tighter gaps (floor 14.76), smaller type, smaller name or two lines inside the pill's height, two
lines ending in `…`, then the burger. The last two are decided in `sectionVm` against `pageW ?? 1180`, the rest in CSS.
Published and Preview lay desktop out at 1180 or wider (under 1180 is tablet), so the `1180` fallback holds there.

**Where it differs from the old tree** (`18c81dc^`, same widths)

- Lime and Grunge: same positions. Retro: same positions at 1180.
- Editorial and Pop: gaps tighten before the type shrinks, so the type (and Editorial's name) comes out slightly
  larger. Editorial's layout 4 wrapped its links to two rows before; it is one now.
- The old tablet gate (`navFits`) is not restored: tablet stays burger.
- The name's two-line fit now applies at layout 4 as well, on all five.

**Differs from Figma**

- Nine links, not eight: *Availability* is a section on our page.
- Editorial's name stands on two lines (one in the frame) and its links are about 11.6px.
- Editorial's Book Now label is wider than the frame's (about 114px against 90). The pill is unchanged from before.

**For the user**

1. **Editorial shows the burger on the editor canvas in a 1440 window.** The canvas there is 1088 wide, and
   Editorial needs about 1125 for nine links. Preview and the published tab (1180) show the links. Pop needs about 1070,
   so it only just fits at 1088; Retro, Lime and Grunge hold down to 830–905. Options: accept it; take Editorial's
   link floor and Book Now label down; or drop a link from the bar.
2. **Editorial is close to the burger on the published page too**: about 57px of room at 1180 with the seeds. By the
   fit's arithmetic, *Book Us Today* cuts the name at layout 1 and *Book Your Date* drops layout 1 to the burger.
   A 16-character label of wide letters does that to Editorial and Pop at both layouts.
3. A long name is cut with `…` in Editorial and Pop (80 characters, 9 links); Retro, Lime and Grunge hold two lines.
4. **One departure from "links never wrap", my call**: the row has `flexWrap`. Until a web font arrives (or if it never
   does: offline) the fallback face is wider, and without it the links ran over the name. Fitted widths never wrap.

**Verified**

- Digest, canvas and live, 1,296 renders each against `e7eeb58`: only the desktop headers of layouts 1 and 4 moved,
  themes 0–4 (plus arch 4 on themes 1–4, which folds to layout 1). Themes 5–8 did not move.
- Preview harness: one row and no overlap at every sampled width from each template's threshold to 1180
  (430 renders, seeded and 80-character names). Pages with 3 and 0 links, a Cyrillic name, fonts blocked.
  Ten links is not reachable: nine is the most a page has.
- Bar and pill heights are what they were, so the hero and its title fit do not move.
- Published tab, 5 × layouts 1 and 4: nine links on one row at 1180 / 1440 / 1920, burger at 768, a menu left open at
  768 is gone back on desktop, Tab goes through the links to Book Now with a ring on each link, Preview shows them,
  the canvas's links carry no `href`. A link clicked right as the tab opens sometimes landed short; after a 2.5s wait
  it landed on the section's top (Grunge, 3 of 3). The early miss was **not** compared with the untouched tree.
- Ledgers: no new `in` or `INLINE_OFF` rows. `inline-probe` and `focus-probe` PASS (header, 5 × layouts 1, 4 ×
  1440, 768). `limits.mjs header --check` (designs 0, 3) 0 fail, `--seeds` 0 over, title cap still 80. `reach.mjs`
  restricted to its `header.*` probes: identical on both trees.
- The probes' window is 1440, where Editorial's canvas shows the burger. So all three were run again for Editorial,
  layouts 1 and 4, from scratch copies with a 1600 window (canvas 1180, nine links): PASS.
- `photo-probe`: layout 1 PASS. **Layout 4 is red on the untouched tree too** ("the dialog frames null"): the probe
  reads the dialog before its picture is in. A scratch copy that waits passes all ten. The script is not changed.

**Left for later**

- Phase 2: the field hint saying *Menu style* drives the desktop bar and only a stored value drives the menus
  (it means nothing until `minimal` is the default again at layouts 2 and 3).
- Phase 6: `page-check.mjs`. It reports no errors on Lime card 1, but with no burger its menu step takes Book Now's
  arrow disc for one, so its `menu` rows there are meaningless.
- Phase 3: the newer four's layout-1 fits (`blNav`, `hlNav`, `ltNav`, `pbNav`) and their bars still read
  `vm.navLinks`. It equals `barLinks` at their layout 1 today.
- `inline-probe` and `photo-probe` can lose their browser on a long combined run; run one template and layout per process.

## Phase 2 — Menu style and classic layouts 2 and 3 (2026-12-08): done, committed

**What landed**

- `data.js`: `navModeDefault` returns `'minimal'` at designs 1 and 2 on all nine templates; the *Menu style* hint;
  `centredNavFit()` (beside `classicNavFit`); `cta2` is read at designs 1 and 2 of the classic five and Retro's 4
  (the newer four join in phase 3), with a hint.
- `EB`: `vm.navBar` for designs 1 and 2, desktop, themes 0–4. The panel's *Menu style* select stores a value that is
  re-picked.
- `ES`: `CentredBar` (links capsule, centred name, Listen and Book Now), used by the four layout-2 and -3 arms when
  `s.navBar.inline`; otherwise today's burger bar. `ListenLink` takes a `className`.

**The fit**: gaps and type tighten, the name shrinks or stands on two lines, then ends in `…`, then the burger. The
name is centred while the two sides are equal; a long link row pushes it right.

**What the menu-style default moves by itself**: no render (header digest, canvas and live: 0 of 162 each differ with
the default and hint alone). It moves the panel: *Menu style* shows *Minimal* at layouts 2 and 3 on all nine
templates, with that value's dead-link warning. The burger menus still follow only a stored value.

**The two *Menu style* checks** pass. Unstored: the panel shows *Minimal*, the phone menu lists every section. Stored
`minimal`: the same panel, a Music / Gigs / About menu. Radix did not fire on a re-pick, so `minimal` could not be
stored from the default; `EditPanel` now handles pointer-up and Enter / Space on the shown option. Opening the select
and leaving it stores nothing. Touch is not tested.

**Differs from the old tree and my calls**

- The bar's row keeps the burger bar's height, so the hero does not move (header heights unchanged).
- Listen is weight 400 (the old Retro drew a synthetic bold). Emptied, it is not drawn.
- With no links at all the capsule is not drawn.
- `centredNavFit` replaces the old `navNameFit` / `navFits`; tablet stays burger.
- Retro's layout 3 takes the frame's 13.12 links and 19.68 name, not the theme's tokens.
- The fit counts `…` as three dots (`barRun`, shared with layouts 1 and 4: no seeded render moved).

**Differs from Figma**

- Retro's layout 2 sits about 7px lower (where the bar already stood), and its Book Now pill is about 15px wider
  (today's pill).
- Editorial's links capsule is about 14px wider (Gloock for Fisterra).
- About 3px in x at layout 2 (our page padding against the frame's 52).

**For the user**

1. **With *Follow my sections* (nine links) chosen**: Editorial's layout 2 shows the burger at every desktop width.
   Pop's layout 2 holds the links at 1180 (Preview, published) but not on a 1088 canvas. Editorial's and Pop's layout 3
   hold from 1088. Retro, Lime and Grunge hold at both layouts. The name is no longer centred, and Grunge's links are
   about 9px.
2. Retro's layout 3 caps the name at 14 characters (the polaroid's caption), so a long name is cut there although the
   bar has room. That cap predates this branch.
3. **Listen does nothing on a page with no media player**: it is drawn, with a pointer cursor and no link. Retro's
   layout 5, the bio's Listen and the old bar behave the same. Option: drop it from the live page there.
4. Because of the re-pick fix, choosing *Follow my sections* at layout 1, where it is already shown, now stores it. A
   later switch to layout 2 or 3 then draws nine links, which on Editorial's layout 2 means the burger.

**Verified**

- Digest, canvas and live, 1,296 each against `64f3df2`: 14 differ in each, the desktop headers of layouts 2 and 3 on
  themes 0–4 plus arch 5 on themes 1–4 (folds to layout 2). Inside them only the bar's own band changed. Themes 5–8
  did not move.
- Harness sweep, 5 × layouts 2, 3 × 12 states × 9 widths (820–1180): 80-character, one-word and Cyrillic names; 9, 3
  and 0 links; Listen emptied; widest 14- and 12-letter buttons. The only misses are extremes: Lime with both widest
  buttons and nine links runs 1.8px past the row, and four long-name cases run 2–3px past the name's box. With web
  fonts blocked nothing overlaps; with nine links Retro, Lime and Grunge wrap them onto two rows (the `flexWrap`
  fallback, as on layouts 1 and 4).
- Preview, 10 pages: every link, Listen and Book Now scroll to their section, Tab goes in order with a ring, and the
  canvas's links carry no `href`. Published tab (4 pages): a menu open at 768 is gone at desktop.
- Ledgers: no new `INLINE_OFF` rows (the toolbar covers neither). `inline-probe` PASS and `focus-probe --prime` PASS
  (header, 5 × layouts 2, 3 × 1440, 768). `limits.mjs header --check` (designs 1, 2) 0 fail, `--seeds` 0 over. `cta2`'s
  reach measured on all nine matches its `in`.
- `photo-probe` PASS but for Retro's layout 3 ("the dialog frames null"). With the script's 160ms wait, `64f3df2` failed
  at 1440 and passed 768 in 4 of 4 runs; this tree failed 1440 too, and 768 in 4 of 5 runs. A scratch copy
  that waits 900ms passes 3 of 3 at both widths on both trees, and the tablet header does not move in the digest, so
  I take it for timing. The script is not changed.

**Left for later**

- Phase 3: the *Menu style* hint speaks of a desktop bar that the newer four's layouts 2–4 do not draw yet.
- `vm.navEms` / `vm.navCtaEms`: check whether anything still reads them (phase 6 tidy-up).
- Phase 6: docs and `page-check.mjs`, as before.

## Phase 3 — the newer four, layouts 2–4 (2026-12-09): done, committed, awaiting sign-off

**What landed**

- `data.js`: `classicNavFit` and `centredNavFit` hand Lattice, Paperback, Headliner and Backline to `ownDeskFit` /
  `ownCentredFit` (table `OWN_BAR`: each template's layout-1 measures and faces); `pbNameEms` factored out of
  `paperbackNavFit`; `cta2` is read at designs 1 and 2 on all nine (Retro also 4).
- `EB`: `vm.navBar` at designs 1, 2 (all nine) and design 3 (the four join the shape; the classic gate is unchanged);
  `blNav`, `hlNav`, `ltNav`, `pbNav` read `vm.barLinks`. Their design 0 takes no `navBar`.
- `ES`: the layout-1 bar rows are `LatticeBar`, `PaperbackBar`, `HeadlinerBar`, `BacklineBar` (each reads
  `s.barLinks`). `OwnMark`, `OwnPill`, `ownLinkStyle`; `DeskBar` and `CentredBar` use them when `bar.mark` is set.
  A head fade on layout 3's card, for these four only, while the bar is inline.

**The fit**: layout 4 tightens gaps, then type (Paperback, Headliner), then the name; layouts 2 and 3 tighten type, then
the name. The name stays on one line: it shrinks, then ends in `…`, then the burger. 6px is kept free for the sums.

**My calls (no frames; for sign-off)**

1. Links and Listen take the name's ink, not the accent.
2. The capsule stands on the header's own ground. Corners: Lattice 3px, Paperback 19px (layout 4), Headliner and
   Backline square. Headliner's links capsule is ringed in its hairline; Backline's dot is mustard.
3. Layout 3's head fade: without it the names are unreadable on a pale photograph.
4. Lattice's and Backline's link type does not shrink. Lattice draws at its layout-1 size, so it reads small (9.84px),
   and its name goes to 8.2px before it is cut.
5. The templates' pills are taller than the 30.6px row of layouts 2 and 3 and spill it evenly, so the hero stays put.
6. Nine links, a name of up to 80 characters, and the menu button where they do not fit (tablet and phone unchanged).
7. **Fonts blocked or not yet loaded** (phases 1 and 2 had no overlap): the wordmark may shrink and clip, so that it
   cannot push Book Now off the row. With nine links at layouts 2 and 3, Backline's seeded name is then clipped and
   meets Listen by about 3px; Headliner and Backline overlap by up to 17px in the extreme states.

**Where the bar gives way to the burger** (harness, 820–1180)

- Seeds: layout 4 at 820 on all four (Lattice also 900). Layouts 2 and 3 hold at every width.
- *Follow my sections* (nine links) at layouts 2 and 3: holds from Lattice 1000, Paperback and Backline 960,
  Headliner 900 (the widths sampled).
- Widest 16- and 14-letter buttons with nine links: Paperback's layouts 2 and 3 take the burger at every desktop width;
  the others up to 1040–1088.

**Verified**

- Digest, canvas and live, 1,296 each against `21692b7`: 16 differ in each, the desktop headers of arch 1, 2, 3 and 5
  (folds to design 1) on themes 5–8. No root height changed. Layout 1 and the classic five did not move.
- Harness sweep, 4 × layouts 2–4 × 14 states × 9 widths (1,512): 26 misses, all Headliner with a Japanese name (its
  initials square clips 2px; at 820 the name clips too). With web fonts blocked:
  links wrap onto two rows (Paperback's and Headliner's seeded layout 4 too), and the overlaps of call 7.
- Preview and published tab, 4 × layouts 2–4: every link, Listen and Book Now scroll to their section; one row at
  1180 / 1440 / 1920; Tab goes in order with a ring; canvas links carry no `href`; a menu open at 768 is gone at
  desktop. Layout 1's links, Tab walk and menu are identical to `21692b7`.
- Ledgers: no new `INLINE_OFF` or `PHOTO_OFF` rows. `cta2`'s reach matches its `in`; `limits.mjs header --check`
  (`title`, `cta1`, `cta2`, desktop) 0 fail, `--seeds` 0 over. `focus-probe --prime` PASS (header, 4 × layouts 2–4 ×
  1440, 768).
- `inline-probe` (same pages): 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, Listen now a hit. Its verdict is
  FAIL on UNLEDGERED `kicker` / `location` / `tags` rows that are line for line the same on `21692b7`.
- `photo-probe`: the script as it is fails several layout-3 and -4 hero pages ("the dialog frames null", the symptom
  phases 1 and 2 traced to timing; not run on `21692b7` for these four). A scratch copy that waits 900ms instead of
  160 passes all 12 pages at both widths. The script is not changed.
- An 80-character name, 4 × layouts 2–4 × 1180 and 1088: header heights equal `21692b7`'s and no hero text or small
  picture starts above the bar's foot. The tightest is Headliner's layout 4, its portrait 2px under the bar.

**Left for later**

- Older than this branch: the UNLEDGERED rows above (the newer four's layouts 2–4, which draw no kicker or location),
  and React's "conflicting style property" warnings on Lattice's published pages (13 on `21692b7`, 12 here).
- Outside the bar, seen with the 80-character name: layout 3's portrait card clips long words on Paperback, Headliner
  and Backline (the card is not touched here).
- Phase 6: docs (`notes/nav.md`, `notes/templates.md`, `CLAUDE.md`'s header bullet) and `page-check.mjs`, as before.

## Phase 4 — the pinned bar (2026-12-09): built, not committed, awaiting sign-off

**Until phase 5, a section jumped to from a link lands under the bar, and the repertoire's A–Z rail and the form's
layout-2 card stick behind it.**

**The gate: no `flushSync` or DOM toggle needed.** The built app served by `vite preview` (no hot reload), Chrome for
Testing with throttling left on, the builder tab hidden for 5.5 minutes: all 8 scrolls after that were right, headless
and in a visible window, with the popup drawing throughout. Shortly after hiding, the bar shows in about 30 ms. Three
earlier long runs on a synthetic root showed stalls: source edits were made under the dev server during them (the
builder realm probably reloaded), and in one the popup stopped drawing altogether, which I have **not** explained. To
rerun such a test, point it at a server nobody is editing.

**What landed**

- `ES`: `StuckBar` (exported), `pinDismisses`, `pinCapsuleBox`, `PinnedOwnRow`, `PinnedCentred`; the sentinel in
  `HeaderRoot` (`PIN_AFTER`, `s.live` only); shared with the heroes: `MenuLinks`, `HeaderV4Bar` / `HeaderV5Bar`,
  `navBarPill`, and `HeaderV1` / `V2`'s `render` prop, which hands the pinned bar their pieces. Each burger glyph turns
  to an X on the pinned bar while its list is open.
- `EB`: `PinnedNav` and `scrollPortOf`; `vm.stuck` (header only); the classic capsule colours are now resolved at every
  width; `PublishedPage` builds the view-models once and always wraps the page.
- **The observer re-subscribes each time the page is rendered** (`[s]`). Subscribing on mount alone left it watching a
  detached sentinel after publishing Retro's layout 5 or 6, switching theme away and back, and republishing into the open
  tab: the bar then stood over the top of the page.
- **The wrapper is keyed `flat` / `zoomed`.** Without that, a desktop-to-narrow resize restyled the sections in place
  instead of remounting them, and Pop's layout-4 calendar came out 66px taller at 390 (*Next Step* on a second row).
- `index.css`: `.pin-in`, off under reduced motion. `preview.jsx`: `&stuck=1`, `&stuck=open`.

**My calls (for sign-off)**

1. Capsule grounds: Retro and its layouts 5, 6 take the menu's dark; Lime and Grunge the section's; Editorial's layout 1
   its dark box and layout 4 its paper; Pop violet with lime links at layout 1, white at 4; the newer four their own.
2. Retro's layout-3 band sets the name and Listen in ink: the hero's cream would not read on paper.
3. Backline's layout-1 band takes the mustard dot of the narrow frames.
4. The drop-down is a rounded card under a capsule and a full-width sheet under a band, in the hero menu's colours and
   link styles, and lists what the hero's menu lists. It scrolls inside the screen if it is too tall.
   The bands carry a soft drop shadow as well as the plan's hairline.
5. The sentinel's heights are a measured table, not read off the bar. With the seeds the bar appears 1–52px after the
   hero's has left (median 12). Retro's layouts 5 and 6 wrap with the content, so there it can be early or late.

**For the user**

1. **Retro's layout 5 pins two rows** (117px at 1440, 140 at 768), and layout 6 108px at 768. Their heroes wrap the same
   way. Option: a burger there, or drop the name and Listen from the pinned bar.
2. Retro's layout 4 keeps the hero's black Book Now on the dark capsule.
3. Faint menu buttons, the same as their heroes': Editorial's layout 3 (cream on peach, about 1.6:1), Pop's layout 3
   (pink on violet, about 1.8:1).
4. A capsule in a dark section's own ground is parted from a dark page by its shadow alone (Lime, Grunge, Lattice,
   Headliner, Backline). Option: a hairline.
5. **A bug older than this branch:** Escape on the hero's own menu drops focus to `<body>` in the published tab
   whenever the builder tab is hidden, which is every real visit (same on `bcf89c5`). `HeaderRoot` and `NavMenu` wait on
   the builder window's `requestAnimationFrame`, which does not run there. The node's own window's would. Not changed.

**Verified**

- Published tab, 9 templates × layouts (Retro 6) × 1440 / 768 / 390, 114 cells: hidden and `inert` at the top, not shown
  while the hero bar is on screen, held at the top, same links or burger as the hero, nothing outside the bar, drop-down
  on screen, Escape closes it and returns focus. Layouts 1–4 also at 1180 and 1920 (72 cells).
- Keyboard walk, popup (1440, 390) and Preview (desktop, mobile frame): Lime, Paperback, Backline layout 1; Retro 5;
  Editorial 2; Pop 3. Tab order, rings, Enter and Space, Escape in turn with the hero's menu and Preview, outside press,
  link to section. Reduced motion (Lime, popup): no animation.
- Resizing while scrolled across 1440 / 1180 / 1181 / 768 / 390 keeps one bar, in the right state.
- Republish into the open tab after a theme switch and back, six pairs: the bar still follows the hero.
- Drop-down taller than the room (390×480, 768×420, 844×390; Editorial's desktop burger under zoom at 1180, 1440 and
  1920; Preview desktop): it ends inside the screen, scrolls, and its last link can be reached.
- React console warnings, 36 pages against `bcf89c5`: no style warning differs.
- Harness, `&stuck=1`, 912 renders (80-character, one-word and Cyrillic names, 3 and 0 links, 1180 / 1088 / 768 / 390):
  nothing outside the bar or overlapping.
- Against `bcf89c5`: header and footer digest, canvas 0 of 216; live, only the two sentinel elements in each of the 162
  header renders. The hero's open menu, 106 pages: identical. Published section boxes, 8 pages × 5 widths: identical.
- React's "conflicting style property" warning on Lattice's layout-3 card shows on `bcf89c5` too.
- `npm run build` passes.

**Not tested:** Safari, Firefox, a real touch device, a screen reader, Preview's tablet frame, fonts blocked.
`inline-probe`, `focus-probe` and `photo-probe` were not rerun (the canvas digest did not move).

**Left for later**

- Phase 6: docs (`notes/nav.md`, `notes/templates.md`, `CLAUDE.md`'s header bullet and its `s.live` list, `README.md`,
  `plans/header-nav.md`), `page-check.mjs`, the root `index.html` and `published.html`.

## Phase 5 — offsets (2026-12-09): done, not committed (phase 4 and 5 both in the working tree)

**What landed**

- `EB` `PinnedNav` (`zoom` prop, `k` from `PublishedPage`): a layout effect measures the bar's own box (`firstElementChild`,
  so the entrance slide does not move it), hidden or shown, and sets `scroll-padding-top` on the scroll port (`scrollPortOf`,
  else `<html>`) in the port's px (rect width / `offsetWidth` for a scaled Preview frame), and `--pin-top` on the page's
  wrapper: `(height + PIN_GAP 12) / zoom`, so a sticky box inside the desktop zoom draws 12px under the bar. A
  `ResizeObserver` on the bar and the window's `resize` re-measure; `[s, zoom]` re-run it on a new width, device or layout;
  the cleanup clears both.
- `EB` `sectionVm`: `vm.stickTop` = `var(--pin-top, 0px)` when live, `0` on the canvas, thumbnails and harness. `ES` reads it at
  the four sticky boxes (the repertoire's A–Z rail, both bodies; the form's layout-2 and layout-3 card sites).
  `arrangeRows` takes `stickTop` (the composed cell, dormant; `PublishedPage` passes the var, the canvas nothing).
- `EB` `PreviewOverlay`'s open-on-section subtracts the scroller's `scroll-padding-top`.
- The capsule's float counts: the bar's box includes its 8px top inset, so the padding is the capsule's foot.

**Why a custom property for the sticky boxes**: the bar's height is measured, and a vm key would rebuild the page's view-models
on every font arrival or resize. `--pin-top` has no readers but `stickTop`, and with no header (no `PinnedNav`) it falls back to 0.

**Verified** (production build served by `vite preview`; puppeteer on the headless shell; every landing is the section's top
against the port's `scroll-padding-top`, 1.9s after the click)

- Links, published tab, 1440 / 768 / 390: Lime 0, Retro 0 (also 1180), Editorial 3, Pop 0, Grunge 2, Paperback 1, Backline 0,
  Headliner 0, Lattice 0 (Editorial 0 also at 1920 and 1180): every link in the hero bar, in the hero's menu and in the pinned
  bar (its burger list where it has one), and Book Now: all land within 0.5px (max |d| 0.50), none bad.
- Preview: Lime 0 at tablet and mobile frames (18 ok each; the frame is scaled .778 / .94 and the padding follows),
  Backline 0 mobile, Retro 1 tablet: within 0.5px.
- Letter jump (layout 4's A–Z rail): Lime 3 and Editorial 3 at 1440, Lime 3 in Preview: the rail stands 12px under the bar
  (95.75 against 95.77) and the jumped-to song heading lands at the bar's foot (|d| ≤ 0.4). At 768 and 390 the rail is not
  sticky, by design.
- Form card (layout 2): Lime 1, popup at 1440 / 768 (73.55 against 73.55; 67.91 / 67.92), Preview desktop and the tablet frame
  (52.82 / 52.83). At 390 the card is not sticky (the columns stack), as before this branch.
- Open-on-section: Lime 1 in Preview with the repertoire and then the calendar selected, desktop, tablet frame and mobile
  frame: the section's top is within 0.6px of the bar's foot.
- Gallery viewer (layout 3): in Preview the fixed viewer covers the bar (hit test at the bar's centre lands in the viewer),
  desktop, tablet, mobile. In the published tab the viewer's `overflow: hidden` on `<body>` makes `<body>` the sticky box's scroll
  container, so the bar is released and scrolls off screen while the viewer is open (it is under the full-window scrim in any
  case) and comes back on close. Not new: it follows from the viewer's lock, which this branch did not touch.
- `npm run build` passes. No page errors in any run.

**Probe traps** (the script lived in the scratchpad and is not kept): at a scaled Preview frame, scroll offsets and rects
differ by the scale; the burger is about 20px wide there, so a 25px floor misses it; the Preview's device buttons must be
picked inside the dialog (the editor has its own); layout 2's bar draws three links, so most sections have no bar link there
(the walk skips them: that is the "skipped" count).

**Not tested**: Safari, Firefox, a real touch device, a hidden builder tab with the offsets (phase 4's gate covers the observer;
the padding does not depend on it), the composed cell (dormant), Preview opened with the header selected.

**Left for phase 6**

- Docs: `notes/nav.md`, `notes/templates.md`, `CLAUDE.md`'s header bullet and its `s.live` list (`stickTop`, `scroll-padding-top`),
  `README.md`, `plans/header-nav.md`, `notes/repertoire.md` / `notes/form.md` (the sticky boxes' offset).
- `scripts/page-check.mjs` (the burger step) and its report; a Lime / Preview pass.
- The root `index.html` and `published.html` per `CLAUDE.md`.
- Phase 4's open "For the user" calls stand.

## Phase 6 — page-check, docs, standalone build (2026-12-09): done, not committed (phases 4 to 6 in the working tree)

**What landed**

- `scripts/page-check.mjs`: the burger is `#header [role="button"][aria-label="Open menu"]` (`BURGER`, `burgerPoint`), found by role and
  name, so Book Now's arrow disc is no longer taken for one. The menu's panel is `#header #encore-menu, #header .hv-menu`
  (`PANEL_LINKS`), so a desktop bar's own `<nav>` of links is never read as the panel. The report has `bar` (`links`, `burger`
  at 1440): a bar that draws links is walked link by link (each from the top, after the smooth scroll has settled), and the menu walk
  runs only where there is a burger. The anchors walk skips `[data-pin]`. The 390 step opens the burger, counts the panel's links
  and now **walks every one** (scrolled, closed after), reported as `burger.walk`.
- Docs: `notes/nav.md` (a banner and *The desktop bar and the pinned bar*), `notes/templates.md` (the same for the nine templates),
  `notes/repertoire.md` and `notes/form.md` (the sticky boxes' offset), `CLAUDE.md` (a leading bullet that reverses the header bullet
  at desktop, the header bullet retitled, the `s.live` list now twenty things, the root file's byte count), `README.md`'s
  navigation paragraph, `plans/header-nav.md` (a closing entry listing every reversed call) and the `plans/README.md` rows. The reversed calls are
  named in each: the burger-only bar, no wordmark / centred name / Listen / links capsule, no capsule ground (2026-11-13), the
  menu never covering the page, and *Follow my sections everywhere*.
- Root `index.html` rebuilt from `build:standalone` (16,379,723 bytes, 21,672 more than 16,358,051; it carries the sentinel and the bar).
  `published.html` copied: byte-identical, git shows no change.

**Verified**

- `page-check.mjs` on Lime, Retro and Backline (cards 0–3, dev server, 1440 / 768 / 390): no console error or page error on any card; at
  1440 the bar has 10 `#header` links (nine and Book Now) and no burger, every one scrolls to its section; 4–5 anchors, the media
  player (plays), the form (mailto), 8–9 footer links: all scrolled; 390 overflow 0; the 390 panel lists 10 links. Resize warnings:
  Lime 4, Retro 4, Backline 0 (React's style-collision warnings that the script reports as before; not compared with `bcf89c5`).
- The burger walk on Lime card 0 at 390: all 10 panel links scroll to their section and the menu closes after each.
- `npm run build` passes (only the chunk-size warning). `build:standalone` passes.

**Not done / notes**

- The burger walk at **1440** never ran in these three: all nine links fit. A template whose bar takes the burger at desktop (Editorial,
  with long labels) would run it; none was run. The 390 walk covers the panel.
- The pinned bar is not walked by `page-check` (its probes are the phase 4 and 5 ones, kept in the scratchpad, not in the repo).
- Not rerun: `inline-probe`, `focus-probe`, `photo-probe`, `limits.mjs`, `reach.mjs`; nothing in this phase touches source.
- Nothing is committed. Still open from phase 4: the pinned look's sign-off, and the newer four's layouts 2–4 bars.

## Sign-off (2026-12-09)

The user tested the branch in the browser and accepted every call made in phases 1 to 4: the pinned look, the newer four's layouts 2–4
bars, and the open *For the user* items (Editorial's burger on the 1088px canvas and its narrow margin at 1180, Retro's two-row layout 5,
the faint menu buttons on Editorial's and Pop's layout 3, shadow-only dark capsules, Listen with no media player). All stand as built.

**2026-12-10, QA** ([`sticky-nav-qa-fixes.md`](./sticky-nav-qa-fixes.md), JP-250): the acceptance of Retro's wrapped bars is
reversed **for tablet only**: layouts 5 and 6 draw the burger below 1180. Layout 5's two-row desktop bar stands.

## Next session

Phases 0 to 6 are done and signed off. Remaining: push `sticky-nav` and open the PR when asked (not pushed yet).

---

# Reference (gathered 2026-12-08)

## Figma, file `uFoUbPaBrDicjyuSBEbtGT` (`create_session` first)

Desktop 1440 header frames. Pages: Layout 1 `964:58571`, 2 `964:58572`, 3 `964:58573`, 4 `964:58574`.
**No scrolled or sticky nav state exists** (Components and Playground pages searched).

| | Retro | Lime | Grunge | Editorial | Pop |
|---|---|---|---|---|---|
| L1 (750) | `964:58576` | `964:58588` | `964:58600` | `964:58612` | `964:58624` |
| L2 | `964:64637` | `964:64580` | `964:64618` | `964:64599` | `964:64561` |
| L3 | `964:68622` | `964:68654` | `964:68686` | `964:68718` | `964:68751` |
| L4 (900) | `964:72511` | `964:72849` | `964:72944` | `964:73038` | `964:73128` |

`get_screenshot` per node works; `node.screenshot()` in `use_figma` returned only one image per call.
Batch 2 (`ORILFywSzuadscu6RzskCW`) holds the newer four's layout-1 frames, already matched in code.

### Layouts 1 and 4 (x56, y28, 1328 wide; capsule: radius 85, padding 10 / 10 / 10 / 20, gap 30, backdrop blur 44)

Links are gap 23, nine nodes in the row (eight links and the pill).

| | Retro | Lime | Grunge | Editorial | Pop |
|---|---|---|---|---|---|
| L1 bar | no ground, h42 | h74 `#15180f` | h74 `#000000` | h74 `#0e0e0e` | h74 white 12% |
| L1 link size / ink | 20 `#fbf6ea` | 24 `#f2ffd0` | 24 `#ffffff` | 16 `#f6f0e8` | 16 `#c6f200` |
| L4 bar | no ground, h42 | h74 `#15180f` | h74 `#000000` | h74 `#f6f0e8` | h74 `#ffffff` |
| L4 link size / ink | 20 `#fbf6ea` | 24 `#f2ffd0` | 20 `#ffffff` | 20 `#141414` | 16 `#6b2cff` |

Left group: globe (Editorial L1: a sparkle) and name; Retro adds a short rule after the name.

### Layouts 2 and 3 (links capsule: radius 999, padding 8 / 18, gap 18; right group gap 12)

Book pill h35, radius 57.18, padding 4.27 / 4.27 / 4.27 / 17.92, gap 8.53; drop shadow on L2.
Between the three groups the frames stand two 1px spacers, so the name is centred.

| L2 | Retro | Lime | Grunge | Editorial | Pop |
|---|---|---|---|---|---|
| nav x, y, w, h | 52, 30, 1336, 55 | 52, 30, 1336, 55 | 132, 30, 1176, 55 | 132, 30, 1176, 55 | 92, 23, 1256, 129 (row at y71) |
| section ground | `#ead7b8` | `#15180f` | `#000000` | `#f6f0e8` | `#ffffff` |
| capsule w × h, stroke | 176×34 `#5b5e2e` | 165×36 `#afe335` | 149×34 `#ff0000` | 198×34 `#c86e52` | 219×34 `#c6f200` |
| name size / ink | 24 `#111111` | 32 `#f2ffd0` | 24 `#ffffff` | 24 `#141414` | 24 `#ff2da0` |
| Listen size | 16 | 18 | 16 | 16 | 16 |
| Book pill fill, w | `#d8a227`, 120 | `#f2ffd0`, 115 | `#df262c`, 108 | `#c86e52`, 139 | `#ff2da0`, 145 |

| L3 (in `hero-card` at 20, 20, 1400×860; nav 52, 36, 1336 wide, 67–70 high) | Retro | Lime | Grunge | Editorial | Pop |
|---|---|---|---|---|---|
| capsule fill / stroke | `#d8a227` / `#5b5e2e` | `#15180f` / `#f2ffd0` 15% | `#1a1a1a` / `#ff0000` | `#e6b6a0` / `#141414` | `#6b2cff` / `#ff2da0` |
| name size / ink | 24 `#fbf6ea` | 32 `#f2ffd0` | 24 `#ffffff` | 24 `#f6f0e8` | 24 `#ffffff` |
| Book pill fill | `#d8a227` | `#afe335` | `#df262c` | `#e6b6a0` | `#6b2cff` |

## Code map (line numbers at `e7eeb58`; `ES` / `EB` / `data` as above)

**Today**

- `Wordmark` ES:914 (`fitName` / `fitBox` / `fitRow` 906-913 have no caller passing `fit`), `navHref` 979,
  `menuColours` … `menuCloser` 1030-1064, `NavMenu` 1071 (its own fixed panel at 1096), `MenuPanel` 1124-1202
  (per-theme link styles 1169-1199, `id="encore-menu"`), `HeaderRoot` 1206-1225, `NavLinks` 1227, `BookPill` 1277,
  `ListenLink` 1383, `NavBar` 2019-2046.
- `HeaderV0` 3237 (`NavBar` 3367; returns early to the newer four's heroes 3238-3241), `V1` 3598 (template branch
  3710-3750, `display: none` while the menu is open; Retro 4044-4080), `V2` 4240 (template from 4364; Retro 4650-4676),
  `V3` 4858 (`NavBar` 5126, 5297), `V4` 5347, `V5` 5410.
- Newer four's L1 bars: `LatticeHero` 2171 (bar 2211-2240), `PaperbackHero` 2502 (2630-2645), `HeadlinerHero` 2754
  (2807-2833, the only one with an opaque ground), `BacklineHero` 3114 (3159-3180). All size in `cqw` of their hero
  stage, so `StuckBar` needs a container of the same width with the `s.surplus` inset.
- Clipping boxes round each bar: V0 3335, Lattice 2194, Paperback 2529, Headliner 2799, Backline 3135, V2 4585 / 4788,
  V3 5065 / 5270.
- vm: `navMode` EB:1091, `navLinks` EB:1173-1176, the four fits called EB:1180-1208 (header, design 0 only),
  `navFace` EB:1244-1246, `navEms` / `navCtaEms` EB:1249-1278 (computed, read nowhere), `bookTo` EB:1309,
  `navSectionsOf` data:1334, `NAV_MINIMAL` data:1321, `navModeDefault` data:1356, `fieldSeed`'s arm data:5644,
  `FIELDS.header` `cta2` data:4117, `navMode` data:4190, `INLINE_OFF` data:5707.
- z-index: `MenuPanel` 3, the newer bars 4, canvas overlays 20 / 21, Retro's fixed menu ES:1096 and the gallery
  viewer ES:21903 100. Other in-page values top out around 10.
- Canvas inline edit and focus boxes search only inside the section root; thumbnails render `EncoreSection` alone.

**Old code** (`18c81dc^`): ES `NavBar` ~1906-2071, `HeaderV1` template ~2565-2710, Retro `navCapsule` ~3022-3095,
`HeaderV2` template ~3395-3520 and Retro ~3800-3850, `HeaderV3` 4339 and 4528; EB `navNameFit` / `navFits` ~927-1000.
`aa13e0f` later removed the capsule grounds and the `fill` prop and added `glass`. `b991fc6`, `a6ceef0` and `2cc864f`
(menu scroll, keyboard, Tab order) landed after and must survive.

## Cautions

- Do not widen `navFace`: it is null for Retro, Paperback, Headliner and Backline, and other blocks test its keys.
- Any `requestAnimationFrame` in the pinned bar comes from the node's own window, not the builder's.
- Never mount `NavMenu`'s fixed-panel arm inside the pinned bar (Retro 5/6 included); no `transform` or
  `backdrop-filter` on an ancestor of a `position: fixed` box.
- The pinned drop-down's Escape must not reach Preview's `window` listener (which exits Preview) or the hero's menu.
- *Menu style* checks for phase 2: an unstored and a stored `minimal` look the same in the panel but give different
  burger menus; and re-picking the value a Radix select already shows may not fire, so check `minimal` can be stored
  from the default.

## The spike's probe

Run from the scratchpad (`createRequire` off `source/package.json`, `headlessShell()`), driven as `page-check.mjs`
drives the app: picker, setup card, *Use this header*, *Preview* or *Publish* → *Open*.

```js
const portOf = () => { let p = document.querySelector('[data-pin]').parentElement
  while (p && p !== document.body && !/auto|scroll/.test(getComputedStyle(p).overflowY)) p = p.parentElement
  return p && p !== document.body ? p : document.documentElement }
// read: bar.rect.top - port top (0 for documentElement), bar visibility, port.style.scrollPaddingTop,
// #form's top relative to the port.
// walk: scrollTop 0 -> 40 -> 2500 -> end -> 0 (wait >= 1.5 s after a jump), then
// document.querySelector('#header a[href="#form"]').click(), wait 1.6 s, #form's top == the bar's height.
```
