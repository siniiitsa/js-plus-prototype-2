# Header: hamburger-only nav, fewer lines of copy, a three-state badge

User calls, 2026-11-11 (ticket "Header — Simplify navigation, remove layout-specific text and add badge
controls"; the full plan was agreed in session):

1. **Bar.** Layouts 1–4 of all five templates: hamburger top-left, Book Now top-right, at every width.
   No globe, no small act name, no inline links, no centred name, no standalone Listen.
2. **Menu opens in flow and pushes the hero down** (photo never covered). `HeaderRoot` holds the state;
   `MenuPanel` is the panel; the hero's bar is hidden while open. The ticket's open-menu, tablet and
   mobile designs are pending; this is our reading of it.
3. **Scope is layouts 1–4**; Retro's layouts 5 and 6 are untouched.
4. **Removals.** L1: location + marker + act type. L2: availability pill (field deleted, old drafts keep
   the stored value unread), subtitle ("act description"), place card (`placeBody` deleted), Retro's photo
   rail. L3: location line. L4: act type above and location below. Kept: tags, `faceTitle`/`faceBody`,
   `heroCta`, `cardLine`, Retro's layout-3 polaroid kicker.
5. **Badge.** `badgeMode` rotating / static / hidden, per artwork (Lime and Editorial layout 1 offer
   Visible / Hidden). Feature spread's control shows on Retro only, the one template that draws a badge there.
6. **Minimal nav** stays pickable; its default is gone (Follow my sections everywhere).

Bookkeeping done: `FIELDS.header` `in`/`chars`, `INLINE_OFF` rows, `reach.mjs` probes, docs. Not done /
open: the Hero closed-menu images in the ticket were not seen; Stacked's 768 seal anchor
(`bottom: 185.46px`) was calibrated against the old name block — check it.

## 2026-11-13 — no bar between the two controls (QA ticket, P3)
`NavBar` no longer paints a capsule ground (`background` / `borderRadius`) behind the hamburger and Book Now under Lime, Grunge,
Editorial (layouts 1 and 4) and Pop (layout 4); its padding stays, so both controls keep their seats. The `fill` prop is gone; a
`glass` prop marks Pop's layout-1 hero, the one translucent layer left (not in the ticket). Layout 4's Editorial / Pop hamburger now
inks in `s.onScheme[1].bg` (the old capsule's cream / white), since the old dark ink would sit on the photograph.

## 2026-11-30 — Backline's layout 1 is an exception (Backline QA round 3, JP-193 · JP-194)
User call: match Backline's frames. Its layout 1 draws the name as a wordmark on the left and, at desktop, the links
inline; at 768 and 390 the menu button stands **on the right**, after Book Now (kept at 390, where the frame draws none).
Where the links don't fit at desktop, the button stands there too. The open menu's X is on the right to match. No other
template or layout changes. Record: `notes/templates.md`, *Backline*, *The header*; `backline/qa-round-3.md`, session 1.

## 2026-12-01 — Headliner's layout 1 is the second exception (Headliner QA, JP-200 · JP-201)
As Backline's: a red square of initials and the name on the left, the links inline at desktop, the menu button **on the right**
at 768 and 390 after Book Now (kept at 390, user call, where the frame draws none), and the open menu's X on the right. All nine
links stay (JP-033), where the frame draws six. Header layouts 2–4 change in one word: the map's link says `Shows`. Record:
`notes/templates.md`, *Headliner*, *The header*; `headliner/qa-fixes.md`, session 2.

## 2026-12-08 / 09 — reopened at desktop by the sticky-nav ticket (`plans/sticky-nav.md`, `notes/nav.md`)
User calls: the desktop bar matches Figma per layout at layouts 1–4 of all nine templates, and a bar is pinned on scroll. **Reversed
here**: call 1 (the bar is the hamburger and Book Now at every width: now at desktop it draws the links, and the wordmark or globe, the
centred name, Listen and the links capsule are back, **at desktop only**); 2026-11-13's *no bar between the two controls* (the capsule
grounds return where the links are drawn); call 2's "the menu never covers the page" (on a scrolled page the pinned bar's drop-down
covers it; the hero's own menu still pushes the hero down); call 6's *Follow my sections everywhere* (`navModeDefault` is *Minimal*
again at layouts 2 and 3 (designs 1 and 2) on all nine; the burger menus follow only a *stored* `navMode`). **Kept**:
tablet and phone (burger and Book Now), call 3's scope for the hero's menu, call 4's removals (location, kicker, availability,
subtitle, place card stay removed), call 5's badge states, and every newer-four layout-1 exception above. Where the Backline /
Headliner / Lattice / Paperback exceptions above say the links are inline "at desktop" and the button stands on the right below it,
that is now the rule for every template at desktop; their layouts 2–4 gained a bar of their own (no frames: our design).

