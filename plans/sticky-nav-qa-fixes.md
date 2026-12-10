# Sticky nav — QA fixes (JP-250, JP-251, JP-252)

QA's pass over the sticky-nav work ([`sticky-nav.md`](./sticky-nav.md)) and the Retro headers. All three causes were read off
the code on 2026-12-10. Base: `origin/main` (`acf757c`, PR #112 merged). Branch: `sticky-nav-qa-fixes`.

## The batch, as filed

(Translated from the tester's Ukrainian.)

> **JP-250** · Medium (proposed) · Retro, header layouts 5 (Floating card) and 6 (Wide stage), tablet 768–1179.
> Actual: 9 links in 2–3 rows instead of a hamburger. The pinned bar is two rows: 147px on L5, 116px on L6 on an 800px-high
> screen. The hamburger appears only from 767 down. Expected: a hamburger on tablet. It was so before this change too (the
> links already stood at 768 when JP-138 was checked) and the developer left it on purpose. Bug, or an exception for Retro 5
> and 6? Screens: `JP-250-Retro-L5-768-hero-inline-links-no-hamburger.png`, `…-L5-768-pinned-bar-147px-no-hamburger.png`,
> `…-L6-768-hero-inline-links-no-hamburger.png`, `…-L6-768-pinned-bar-116px-no-hamburger.png`.

> **JP-251** · Low (proposed) · Retro, header layout 4 (Stacked), desktop 1440. A globe is drawn before the name that frame
> `964-72510` does not have: the frame has only KAI MERCER, the rule, the links and BOOK NOW (looked at full size). On the
> other templates the L4 globe is in the frame, so the difference is Retro's alone. Screens:
> `JP-251-Retro-L4-1440-Figma-frame-no-globe.png`, `JP-251-Retro-L4-1440-build-globe-before-name.png`.

> **JP-252** · Medium (proposed) · all templates. Every Tab through the pinned bar throws the page up about 400px. Steps:
> publish → wheel down (y 1000) → press Tab 3 times. Actual: 1st Tab, focus on MUSIC, page at y 579; 2nd, GIGS, y 157; 3rd,
> the page is at the top and the pinned bar is gone. Expected: the page stays, focus walks the bar. Seen on the real published
> tab (Lattice L2), publishing in a test frame (Lattice L2), and Preview on desktop and mobile (Retro L1; on mobile the jump
> is from the hamburger to Book Now). Control: removing `scroll-padding-top` from the scroll port by hand stops the jumps.
> Screens: `JP-252-Lattice-L2-1707-real-tab-before-Tab-scrollY-1000.jpg`, `…-after-3-Tabs-scrollY-0.jpg`.

## Triage

| Ticket | Cause | Verdict | Status |
|---|---|---|---|
| JP-252 | `PinnedNav` sets `scroll-padding-top` on the scroll port. The bar's own links sit inside that band and, being sticky, never leave it, so Chrome re-centres on each focus | Bug. Reproduced in the app with real Tab presses (1000 → 600 → 200 → 0, published tab and Preview) | done (2026-12-10) |
| JP-251 | `DeskBar` draws `Wordmark logo` at layouts 1 and 4 | Bug. Frame `964:72511` does hold the globe (`Group 6`), in `#111111` on the dark photograph (recorded in `plans/retro/layout-4.md`), so it cannot be seen; its seat stays and the name starts at x≈93 | done (2026-12-10). Name and rule did not move: the build has the name at x=97.5 (its globe and gap are drawn larger than the frame's), left so |
| JP-250 | `NavLinks` switches to the burger on `s.mob` only (`EncoreSection.jsx` ~1262) | Bug (user call, 2026-12-10), reversing the 2026-12-09 sign-off of the wrapped bars **for tablet only** | done (2026-12-10). Reproduced: pinned bar 148px (L5) and 116px (L6) at 768–1179; now 70px, one row |

## Calls (2026-12-10)

- **JP-250 is a bug** (user): below 1180, layouts 5 and 6 show burger, name, Listen and Book Now, in the hero and the pinned
  bar.
- **Desktop stays** (user): layout 5's two-row pinned bar at 1440 (117px) is not part of this round.
- **JP-251's pinned bar** (mine, for sign-off): no globe and no seat for it. It has no frame, and a 37px blank at the head of
  a capsule would read as a fault.
- **The Tab after the pinned bar's last control is accepted** (user, 2026-12-10). The pinned bar is the page's first node, so
  Tab goes on to the hero's bar at the top and the page scrolls there. Measured: on a burger bar (390, 768) that is the
  **third** Tab (burger, Book Now, the hero's burger, `scrollY` 0, the pinned bar hidden), and it happens after the pinned
  drop-down's last link and after the desktop bar's last control too. Ordinary document order: say so to QA; no focus is
  moved by hand.

## Fixes

### JP-252 (all templates)

- `EncoreBuilder.jsx`, `PinnedNav`'s `measure()`: beside `--pin-top`, set `--pin-h` = `h / zoom` on the same wrapper; remove
  it in the cleanup.
- `source/src/index.css`, beside `.pin-in`, so the bar's own controls cancel the port's padding:

  ```css
  [data-pin-face] * { scroll-margin-top: calc(-1 * var(--pin-h, 0px)); scroll-margin-bottom: var(--pin-h, 0px); }
  ```

- The padding itself stays, so link landing, the A–Z rail, Preview's open-on-anchor (it reads `style.scrollPaddingTop`) and
  the form's first-error focus are unchanged.
- Measured in the model: the page holds at 1000 under a 1.2 zoom, inside a Preview-style scroller, with a two-row 147px bar,
  with Tab and Shift+Tab.
- **Do not** remove the padding on `focusin` instead: tried, and Chrome scrolls before the handler takes effect (1000 → 99).

### JP-251 (Retro layout 4, desktop)

- `EncoreBuilder.jsx`, in `sectionVm`, where the classic five's `vm.navBar` is built (~1369; the fit, `classicNavFit`, is in
  `data.js`): a flag for Retro design 3.
- `EncoreSection.jsx`, `DeskBar` and `Wordmark`'s generic branch (Retro's): in the hero draw the mark
  `visibility: hidden`, so the name and rule stay where the frame has them.
- `StuckBar`'s `DeskBar` call: no mark and no seat.
- `classicNavFit` is unchanged. Layout 1 keeps its globe (its frame draws one).
- This reverses the reuse recorded in `plans/retro/layout-4.md` (the globe drawn cream, *"invisible on the photograph either
  way"*, which it was not). Note it there.

### JP-250 (Retro layouts 5 and 6)

- `NavLinks`: `if (s.mob)` → `if (s.narrow)`. The hero then opens `NavMenu`'s fixed panel and the pinned bar its drop-down,
  as at 390 today. The tablet canvas changes too.
- Re-measure the **tablet** column of `PIN_AFTER` for v4 and v5 (196 and 186 were measured on wrapped bars).
- Update `HeaderV4`'s comment about "768's wrapped nav".

## Per-session procedure

One session per row; git and this file are the memory.

1. Read `CLAUDE.md`, this file, `notes/nav.md` (*Keyboard* and *The desktop bar and the pinned bar*) and the memory notes
   `browser-tool-choice` and `verifying-the-published-tab`. Fetch first.
2. Reproduce the ticket in the real app (`npm run dev`) before fixing it; correct the triage table if the cause differs.
3. Fix, run the checks, commit one per ticket, tick *Status*.
4. Stop and print the next session's opening prompt. No push.

### Session 1: JP-252, then JP-251

This plan and its `plans/README.md` row were left uncommitted in the `retro-wide-photo` worktree, on
`header-portrait-rest`; `git switch -c sticky-nav-qa-fixes origin/main` carries them. Commit them, then the two tickets.
No `index.html` refresh.

**JP-252 checks** (real Tab presses, not `element.focus()` alone):

- Publish, wheel to y≈1000, Tab 3 times: `scrollY` unchanged. Lattice layout 2 and Retro layout 1; published tab and
  Preview; 1440, a width between 1180 and 1440 (the zoom), and 390 (burger → Book Now, open the drop-down, Escape).
- Retro layout 5 at 1440: Tab into the second row of the two-row bar.
- Regressions: a bar link and an A–Z letter still land below the bar; Shift+Tab to a page control under the bar still scrolls
  it into view.
- QA's own repro, three Tabs, at 390 and 768 too (burger bar): record where the third one lands and put the *Open* call above
  to the user before closing JP-252.

**JP-251 checks** (Figma file `uFoUbPaBrDicjyuSBEbtGT`, frame `964:72511`; `create_session` first): hero and pinned bar at 1440 against the frame (name x, rule), canvas and published; Retro layout 1
unchanged.

### Session 2: JP-250, then the sweep

1. Fix; check Retro 5 and 6 at 768, 1024, 1179, 1180 and 390, hero, open menu and pinned bar.
2. `node scripts/inline-probe.mjs --theme Retro --layout 5 --width 1440,768 --check`, the same for `6`;
   `node scripts/limits.mjs header --themes=0 --designs=4,5 --check`.
3. Docs: `notes/nav.md` (JP-250, and JP-252's `--pin-h` and `[data-pin-face] *` rule); `CLAUDE.md`: the two lines saying
   Retro's 5 and 6 keep their inline row (now desktop only), and the rule in the sticky-nav bullet's *Offsets* sentence; a
   dated line under *Sign-off* in `plans/sticky-nav.md`.
4. `npm run build:standalone`, copy `index.html` and `published.html` to the root, spot-check the committed build, and write
   the QA replies for the three tickets in Ukrainian.

## Session 2 results (2026-12-10)

- **Fix:** `NavLinks` on `s.narrow`; `PIN_AFTER`'s tablet column for v4 and v5 is 132 (the bar's foot is 122 at 768–1179).
- **Checked** on Retro 5 and 6: 390 and 1180 / 1440 read as before; 768–1179 one row. Hero menu (Escape, X, Enter, a link),
  pinned drop-down (Tab and Shift+Tab hold the page), Preview at tablet, the tablet canvas, a name at the cap (56 / 39).
- `inline-probe` Retro layouts 5 and 6 at 1440 and 768: PASS (one dead click each, the gallery's `Gallery` wordmark).
  `limits.mjs header --themes=0 --designs=4,5 --check`: 0 fail.

## Not done / out of scope

- Desktop link wrapping on Retro's layouts 5 and 6 (kept by the user's call).
- Safari and Firefox are not tested for JP-252 unless the session says so.

## QA replies (send once deployed)

**JP-250.** Виправлено, це був баг. Нижче 1180 px макети 5 (Floating card) і 6 (Wide stage) шаблону Retro тепер показують
меню-бургер, і в шапці, і в закріпленій панелі; панель стала однорядковою (близько 70 px замість 147 і 116). У макеті 5:
бургер, ім'я, Listen, Book Now. У макеті 6: ім'я, бургер, Book Now (посилання Listen у цьому макеті немає на жодній
ширині, так було й раніше). Десктоп без змін: дворядкову закріплену панель макета 5 на 1440 px залишено свідомо.

**JP-251.** Виправлено. У фреймі Figma глобус перед іменем є, але він майже чорний на темному фото, тому його не видно, а
ми малювали його світлим. Тепер у макеті 4 шаблону Retro на десктопі глобуса немає: у шапці його місце залишено порожнім,
щоб ім'я й лінія не зсунулися, а в закріпленій панелі немає ні глобуса, ні відступу. Макет 1 та інші шаблони без змін.

**JP-252.** Виправлено для всіх шаблонів: Tab переходить по елементах закріпленої панелі, а сторінка не рухається, і в
опублікованій вкладці, і в Preview. Зверніть увагу: Tab після **останнього** елемента панелі (або останнього посилання
відкритого меню) переносить на початок сторінки, до шапки. Це очікувана поведінка: закріплена панель стоїть першою в
документі, тому далі за порядком обходу йде шапка. На планшеті й телефоні в панелі лише дві-три кнопки, тому там це
стається вже на третьому чи четвертому Tab. Перевірено в Chrome; Safari та Firefox не перевіряли.
