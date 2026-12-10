# Wide header photograph: QA fixes (JP-253 … JP-259)

QA's pass over the wide-window header work ([`header-wide-photo.md`](./header-wide-photo.md), windows past 1440). All causes
were read off the code on 2026-12-10, before any was reproduced. Base: `origin/main` (PR #113 merged). Branch:
`header-wide-qa-fixes`.

## The batch, as filed

(Translated from the tester's Ukrainian. All seven are Low, proposed.)

> **JP-253** · A light uploaded photo reads as a bright panel in the middle, between darker sides. Retro, Full photo; upload
> a near-white landscape; publish, open at 2560. Actual: the sharp 1440-wide photo glows as its own panel between sides
> darkened to 0.6; the transition is soft but the boundary shows. Expected: the brief asks for "no hard vertical line or
> dark band"; the developer listed this effect as known and accepted. Seen: Retro L1, Lime L4, Backline L1 (strongest),
> softer on Paperback L3 (0.85).

> **JP-254** · Light navigation and name are hardly readable on a light photo (so before the feature too). Same steps, open
> at 1440. Actual: Retro L1's nav links and KAI MERCER are white on near-white; Lime L4 at 2560 sets a pale lime name on a
> light photo. Expected: header text reads on any uploaded photo. Other templates not checked. Same at 1440.

> **JP-255** · Grunge L3: the grain ends in a vertical edge on a wide card. Grunge, Framed photo; publish, open at 2560.
> Actual: the grain covers 1148 layout px from the card's left, then stops, about mid-window. Expected: grain over the whole
> card. Seen above 1440. (The developer's notes say the card has the same edge without the feature; not checked by QA.)

> **JP-256** · Lattice L1: the dot field stretches with the window. Full photo; publish, open at 1440 and 2560. Actual: at
> 2560 the dots are sparser and bigger (the field is stretched to 100% of the width). Expected: the same pitch at any width.
> (Noted as older behaviour.)

> **JP-257** · Past ~4300 px, flat bands at the header's edges. Pop, Full photo; publish, open at 4400. Actual: black bands
> with no photo at both edges. Expected: the side copies fill to the edges. Seen on Pop L1; others not checked above 3440.

> **JP-258** · Past 1440 an uploaded photo is on the published page 4 times. Retro, Full photo; upload 3.26 MB (3240×2430);
> publish, open at 1440 then 2560. Actual: its data: URL is in the DOM once at 1440 (9.62 MB of markup), 4 times at 2560
> (17.90 MB). Expected: once, with the copies referring to it. No slowness or fault seen; slow devices not checked.

> **JP-259** · A dark seed photo: a slight darker trough by the seam. Editorial, Framed photo; publish, open at 2560, right
> seam (x 1980) at full size. Actual: a band in the feather darker than both sides (about 12 against 22 of 255); no hard
> line. Expected: no dark band where the sharp photo meets the sides. 9 of 54 seams viewed; clear only here.

## Triage

| Ticket | Cause | Verdict | Status |
|---|---|---|---|
| JP-255 | Grunge's `Grain` in `HeaderV2` is a fixed `u(1400)` box on a card that grows by `s.surplus` each side | Fix | fixed, session 1 (2026-12-10) |
| JP-256 | The dot layer is `backgroundSize: 100% 100%` over the whole window (`LatticeHero`; the bio's `s.bioDots` the same shape) | Fix. Older than the feature, but cheap | fixed, session 1: a plain `repeat-x` (flipped copies doubled dots on both seams). Testimonials below |
| JP-257 | `WideBackdrop` reaches three stage widths (~4300 px) | Fix. 5120-wide screens exist, and stretching the mirrors costs no extra copy of the photo | fixed, session 1; its left-seam hairline fixed, session 2 |
| JP-253 | The mirrors and the underlay are darkened to a flat .6 | Decide on renders (session 1). .6 was the user's call, but only flat levels were compared, not a gradual ramp | fixed, session 2: the ramp (user call, 2026-12-10) |
| JP-259 | Perhaps the .6 underlay under the 9 % feather, perhaps the photo's own content | Measure first; JP-253's change would probably cover it. Otherwise accept: no hard line, 1 seam of 9 | accepted: the ramp softens the dip, which stays (session 2) |
| JP-254 | Upload-dependent contrast; not from this feature | Leave. A possible follow-up: a head shade behind Retro's capsule-less bar, for uploads only | left |
| JP-258 | Four `<img>` of one data URI | Leave: the user's call of 2026-12-10 on the same numbers (`header-wide-photo.md`, Phase 6) | left |

**Also seen in session 1:** Lattice's testimonials have a third dot field (`latticeTestiDots`) that stretched with the window the same way. Fixed in session 2 (user call).

## Fixes (all in `source/src/builder/EncoreSection.jsx`)

Every change is gated on `parseFloat(s.surplus) > 0`, with no new style keys otherwise, so the canvas and 1440 stay
byte-identical. A changed string such as `calc(1148px + 0px)` would break that proof.

- **JP-255**, `HeaderV2`'s Grunge `Grain`: width `u(grain[1])` becomes `calc(u(grain[1]) + 2 * s.surplus)`. This also
  covers tablet-width windows (800–1179), where the card grows too. Spot-check Grunge's body sections at 2560 for the same
  defect and report it, without widening the fix unasked.
- **JP-256**, `LatticeHero`'s dot layer and the bio's `s.bioDots` background: keep the stage width's pitch (`s.surplus` in
  from each side) and continue it outward. The field is not periodic, so judge a plain `repeat-x` against flipped copies on
  a render, and take the one with no visible seam.
- **JP-257**, `WideBackdrop`'s `mirror(side)`: `k = max(1, surplus / 1100)`; when `k > 1`, `scaleX(k)` with
  `transformOrigin: side`. The seam column stays exact, no new `<img>`, nothing changes up to about a 4100 window.
- **JP-253 / JP-259** (approved, session 2): the underlay under the sharp layer at brightness 1, and each mirror's
  darkening ramping from none at the seam to today's level further out (a gradient overlay, no extra copy; Paperback ends at
  .85).

## Sessions

One session per row; git and this file are the memory.

1. Branch, commit this plan; JP-255, JP-256, JP-257, one commit each (reproduce first, correct the triage if the cause
   differs); measure JP-259 (luminance at x≈1980, Editorial L3, 2560); render the JP-253 candidate beside today's on a
   near-white upload (Retro L1, Lime L4, Backline L1) and on the Editorial L3 seed; ask one question: ramp or keep. No
   `index.html` refresh, no push.
2. The ramp if approved; `notes/templates.md`, *The wide-window header photograph* (its "Seen, not changed" grain line, the
   stretched-dots line, the ~4300 reach); `npm run build:standalone` and copy `index.html` and `published.html` to the root;
   QA replies in Ukrainian for all seven.

## Verification

- `node scripts/digest.mjs` before and after for the templates touched: 0 differ.
- Preview sweep at 1440 / 1920 / 2560 / 3440: header `outerHTML` unchanged at 1440. Reuse `sweep.mjs` from
  `/private/tmp/claude-501/s/339760918499/scratchpad/` (not durable; else rebuild it in the session's scratchpad, never in
  `source/scripts/`).
- JP-255: Grunge L3 at 1000, 2560, 3440, no edge. JP-256: Lattice L1 hero and bio at 1440 against 2560, same pitch, no
  seam. JP-257: Pop L1 at 4400 and 5120, no flat band, no horizontal scrollbar.
- If `WideBackdrop`'s markup changes: `photo-probe --check / --blank / --drop` (layouts 3 and 4 need a scratchpad copy with a
  700 ms wait) and `npx vite build`.

## Session 1 (2026-12-10)

JP-255, JP-256 and JP-257 reproduced as filed and are fixed, one commit each; none of the three causes differed. No
`index.html` refresh, no push.

**Proof.** Preview, all 38 template x header-layout pages at 1440 / 1920 / 2560 / 3440 / 4400 / 5120, header and bio
`outerHTML` (data URIs elided) against `origin/main`: 1440 identical on all 38; 1920 to 3440 differ only on Grunge L3 (the
grain) and Lattice L1 (the dots); 4400 and 5120 also differ on the 25 strip pages, by the mirrors' `transform` alone. No
mirrored render is short of the hero's edges or has moved off the stage, and none scrolls sideways. `digest.mjs`, all nine
themes at three widths: 1296 renders, 0 differ. `vite build` passes. Real published tab: Grunge L3 grain and Lattice L1 dots at
600 / 1000 / 1179 / 1440 / 2560, Pop L1 width at 4400 / 5120. `photo-probe` not run: the canvas markup is unchanged.

- **JP-255.** The other Grunge sections have no such layer: every full-width grain reaches both window edges on all four
  layouts at 2560. Seen, not changed: on tablet the frame's own box (20 down, 964 tall in a 1004 card) leaves thin strips with
  no grain at the card's head and foot.
- **JP-256.** Plain repeat against flipped copies, rendered at 2560: at real strength the repeat's row step (up to about
  15 px at each stage edge) did not read, and the flipped copies' doubled dots did.
- **JP-259.** Editorial L3, 2560, mean luminance of three row bands against the right stage edge (x 1975): today about 13 at
  the seam, 19 inside (-100), 19 outside (+96). With the candidate: 17.4, 21.5, 24.7. The unfeathered photograph is brighter
  at its edge (about 30). So the .6 darkening is part of the trough, and the rest stays under the candidate (17 against 21.5
  inside, 25 outside): that is the blurred copy of the photo's own right side at full brightness. The ramp lifts the seam but
  does not remove the dip.
- **JP-253 candidate** (DOM injection, not in the tree): underlay brightness 1; each mirror brightness 1 under a black
  gradient from 0 at the seam to alpha `1 - brightness` (.4, Paperback .15) at 260 layout px. Rendered at 2560 against today
  on Retro L1, Lime L4 and Backline L1 (near-white upload) and the Editorial L3 seed: softer on the three uploads, nearly
  the same on the seed. If built, the gradient sits inside the mirror's box, so past 4100 it stretches with JP-257.

## Session 2 (2026-12-10)

User calls: **JP-253 ramp**, and **fix the testimonials' dot field too**. Three commits, one each for JP-253, JP-257 and JP-256.

- **JP-253.** `WideBackdrop`: underlay and mirrors at full brightness, each mirror under a black gradient from 0 at the seam to alpha `1 - brightness` at 260 layout px (`WIDE_RAMP`). No extra copy of the photo. Further than the ramp from the
  seam the render matches the old one (largest pixel difference 1 of 255, 3 on Paperback), and the photo's middle is unchanged.
- **JP-257, found while checking the ramp.** Past about 4100 the scaled mirror met the stage with a dark column at the **left** seam at some widths (4400, 4555, 4777, 5120; none at 4210, 5000, 5333): on a 2x screen a column up to 22 levels of 255 darker than its neighbours
  before the ramp, 36 with it. The right seam never showed it. A stretched mirror now reaches 1px under the underlay; at 15 widths from 1500 to 5333, 1x and 2x, no seam column differs from its neighbours by more than 0.7 (Pop 1, Lattice 1, Backline 1,
  Retro 3). Session 1 checked JP-257 for coverage and overflow, not for the seam column.
- **JP-256 (testimonials).** The same gate as the other two fields, with `repeat` (this one tiles both ways). At each stage edge the rows step slightly, as on the hero and bio.
- **JP-259, on the build** (Editorial L3, 2560, mean of three row bands): seam 13.0 to 17.7, inside (-100) 18.1 to 20.0, outside (+96) 18.7 to 24.7.

**Proof.** Preview, all 38 pages at 1440 / 1920 / 2560 / 3440 / 4400 / 5120, `#header`, `#bio` and `#testimonials` `outerHTML` against the session's start: 1440 identical on all 38; above it only the 25 strip headers and Lattice 1's
testimonials differ. In the real published tab of the committed build, Lattice 1's testimonials keep their pitch at 1000 and 1179 as well. `digest.mjs`, nine themes at three widths against a copy of the start: 1296 renders, 0 differ (after normalising the dev server's port in `url()` values). `vite build` passes. `photo-probe` not run: the canvas never mounts
the backdrop. **A trap:** three probe pages in parallel once left both Lattice 1 and 2 with no surplus at all (a background tab's missed resize); the Lattice pages were re-run one at a time.

## QA replies (send once deployed)

**JP-253.** Виправлено (пом'якшено). Тепер бічні копії темнішають поступово: біля шва вони такої ж яскравості, як фото, і
приблизно за 320 px доходять до того самого затемнення, що й раніше. Чіткої межі «світла панель між темними боками» більше
немає. Далі від шва боки лишаються затемненими, тож на майже білому фото середина все одно світліша за краї, це задумано.
Перевірити: Retro, Full photo, світле фото, 2560.

**JP-254.** Залишаємо без змін. Читабельність залежить від завантаженого фото й однакова на 1440 і ширших екранах, тобто це
не наслідок роботи з широкими екранами. Можливе окреме покращення: легке затінення під шапкою для завантажених фото.

**JP-255.** Виправлено. Зернистість тепер покриває всю картку на широких екранах (Grunge, Framed photo; перевірити на 2560).
Окремо: на планшетній ширині біля верхнього й нижнього країв картки лишаються тонкі смужки без зерна. Ми це бачили й не
змінювали.

**JP-256.** Виправлено. Крок крапок однаковий на 1440 і ширше: у шапці, у блоці біографії та у відгуках (там був той самий
дефект). Там, де поле повторюється (на краях центральної колонки), ряди крапок трохи зсуваються. Це очікувано, бо малюнок
не є безшовним.

**JP-257.** Виправлено. На 4400 і 5120 px бічні копії фото доходять до країв вікна. Також прибрали тонку темну вертикальну
лінію біля лівого переходу, яка з'являлася на деяких ширинах понад 4100 px.

**JP-258.** Залишаємо без змін, це свідоме рішення. Фото справді чотири рази присутнє в розмітці понад 1440 px, але
уповільнення чи збоїв ми не виявили.

**JP-259.** Пом'якшено, але не прибрано повністю. Editorial, Framed photo, 2560, праворуч: яскравість на самому шві зросла
з 13 до 17,7 (з 255) при 20 всередині та 24,7 зовні. Залишок дає темний край самого фото в розмитій підкладці. Чіткої лінії
немає, тому залишаємо так.
