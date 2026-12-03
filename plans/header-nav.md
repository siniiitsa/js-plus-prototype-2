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
