# Paperback QA, round 1: JP-213 … JP-236

## Context

QA tested the committed build (`c6c61e1`, root `index.html` 16,279,126 bytes) against the Paperback frames
(file `ORILFywSzuadscu6RzskCW`; masters `1:2316` / `1:10903` / `1:12137`; per-section node ids in
`layout-1.md`, *The sections*). All 24 tickets are Low. Most are not bugs: Paperback's **call 1** (session 0,
option A) left out every frame text with no editable field, and *Open calls* recorded each one. **The user has now
reopened it (2026-12-02),** the way Backline's QA round 2 did (`plans/backline/qa-fixes.md`, round 3 on the branch
`backline-qa-round-3`, which is not in `main`).

**User calls (2026-12-02)**
- **Call 1 is reopened for every frame text that has no field** (JP-213, 214, 215, 217, 218, 219, 224, 225, 226, 227, 233,
  and the `Sold out` stamp, JP-222): each becomes an editable field, **seeded with the frame's words, uncased, not drawn
  when emptied**, read at Paperback's layout 1 alone.
- *Superseded 2026-12-04: QA round 2 ([`qa-round-2.md`](./qa-round-2.md)) reopened these three and drew them.*
- **JP-230 / 231 / 232 are closed as by design.** The header bar is a hamburger and Book Now at every width on every
  template (header-nav ticket, 2026-11-11, `plans/header-nav.md`), and the hero prints no act type or town pill.
  Hamburger-left at 768 and 390, the Book Now at 390 and the missing wordmark and links stay. They are answered in the
  QA reply, not coded.
- **JP-234 / 235 / 236 are reopened** (Backline's round 3 restored the same two lines, JP-197 / JP-198; JP-236 is the
  gallery credit's seed).

**Assumed, to be confirmed in the QA reply** (the user did not rule on these, so each is the least invasive reading and a
session reports it):
- **JP-216 and JP-223 follow Backline's JP-180 / JP-186** (user calls, 2026-11-27: *match both*): the seeded media list
  rests on track 2 and the seeded pricing rests on a lit *Solo*. This reverses two Paperback answers of 2026-11-23 (*row 1
  marked, player naming the cued track: kept*; *no tab lit at rest: kept*).
- **The role stays `DJ · Live Act`** (Backline JP-192's call): one `kicker` feeds the bio's role line and the form's
  credit (`DJ · Live band` in the frame), and the frame's hero says *Live act*. So JP-228's role line and form role are
  **not** changed, and the bio line's missing dot and `, UK` stay (`location` is the header's shared field). Say so.
- **The hero's ring text at 1440 is a plain disc** (JP-213, the frame): the text is read at tablet width alone, the hint
  says so (`railLabel`'s precedent, JP-098). This reverses the *Open call* "drawn at 1440 too".

**Branch:** `paperback-qa-round-1`, off `main`. One commit or more per session. Push and PR only when asked.
**Code:** `source/src/builder/` (`EncoreSection.jsx`, `EncoreBuilder.jsx`, `data.js`, `paperbackArt.jsx`, `photos.js`).
**Each session ends with a commit and a paste-ready prompt for the next one, then stops** (the *Hand off* rule).

## The tickets, sorted

| Ticket | What | Kind | Session |
|---|---|---|---|
| JP-229 | Big heads 2–3 % wider than the frame at 1440 | **Real, suspected face** | 1 |
| JP-228 | Default texts differ (13 items, below) | Seeds | 2 |
| JP-216 | Media: row 02 lit, player `Night Rain`, `02:28 / 04:22`, yellow progress | Rest state | 2 |
| JP-223 | Pricing: `Solo` lit at rest | Rest state | 2 |
| JP-213 | Hero: ring text on the vinyl (1440 plain, 768 `NOW BOOKING · WEDDINGS · CLUBS`) | Field | 3 |
| JP-214 | Hero: script `Booking 2026` (1440, 768) | Field | 3 |
| JP-215 | Bio: `that's me!` + arrow (1440) | Field | 3 |
| JP-233 | Five script eyebrows: `KM bio`, `Top tracks`, `Media`, `Shows / coverage`, `Pricing` | Fields | 3 / 4 / 5 |
| JP-234 | Bio: `001` + `Structure · Bio_01` chips (1440 foot, 390 head) | Fields | 3 |
| JP-217 | Media: disc ring `NEW MIX · EVERY MONTH` (768, 390) | Field | 4 |
| JP-235 | Media: `5 / 5 featured` | Field | 4 |
| JP-218 | Repertoire: script `Repertoire` | Field | 4 |
| JP-219 | Repertoire: disc ring `REQUESTS WELCOME · 240+ SONGS` (768, 390) | Field | 4 |
| JP-220 | Repertoire 768: 22 px too much above the pager (1089 against 1067) | **Regression** since 2026-11-23 | 4 |
| JP-221 | Map: `home turf` caption | Field | 5 |
| JP-222 | Map: `Sold out` stamp not drawn | Arm of an existing field | 5 |
| JP-224 | Pricing: badge ring `MOST BOOKED` (768, 390) | Field | 5 |
| JP-236 | Gallery: credit `Kai Mercer gallery` | Seed (composed) | 5 |
| JP-225 | Calendar: `pick your night!`, `Your night, your playlist` | Two fields | 6 |
| JP-226 | Testimonials: disc ring `FIVE-STAR HOSTS • REVIEWED •` (768, 390) | Field | 6 |
| JP-227 | Footer: `Join the guest list` + email box + `Subscribe →`, photo back at the frame's seat | Fields | 6 |
| JP-230 / 231 / 232 | Header wordmark and links, hamburger side, 390 Book Now, hero pills | **By design** | — |

## Rules for every session

- A new field takes `in: { Paperback: [0], '*': [] }`. Follow Backline's `dc4d5b5` and round 3: `FIELDS`, `cv()` in `sectionVm`,
  the markup, a `reach.mjs` probe, a measured cap (`limits.mjs <cat> --themes=6`), the notes. **`FIELDS` seed and `sectionVm`
  seed are the same string** (`fieldSeed`, `repeaterRows`).
- A changed shared seed becomes a **Paperback resolver** used by both `sectionVm` and `fieldSeed` / `repeaterRows` (the
  `tiersSeed` shape). **A shared constant does not move**: the other eight templates must digest to zero rows.
- **Frame defaults act only on seeded content.** An artist's own list never opens on track 2, hides a package, or shows a gig
  as sold out (`gigSoldOut`'s rule, JP-180's `sampleList`).
- **Words are fields; values that change are computed** (`Booking 2026` is the artist's words, `05 of 05` is derived).
- **A ring that is not drawn at a width says so in the field's hint** (the frames draw it at 768 and 390 alone, so `in` cannot
  name the width, JP-098). Text inside an SVG ring is out of reach of text-matched inline editing: give it an `INLINE_OFF` row with
  the reason, and check with `focus-probe --prime` that the panel's focus box lands on the disc (`fieldRect`).
- A script that stands behind another node needs its box measured against the frame at **all three widths** (the frames' own
  numbers, `u()` in `cqw`, never × 0.82). **Section heights must stay the frame's**: the kicker seats are kept as padding already,
  so a new script must fill a seat, not grow the section. Re-check each section's root height against the frame after.
- Faces: scripts are Caveat Bold (`s.script`, `vm.script`), casing `'title'`, nothing upper-cased by the field (ring text is
  uppercase in the frames: draw it uppercase in the SVG style, as the hero's ring does, not in the seed).
- Themes 0–5, 7 and 8 must digest to zero rows. `EncoreSection` stays effect-free, inline styles only.
- Probes at the end of every session that touches a section: `inline-probe.mjs --theme 6 --layout 1 --cat <cat> --width 1440,768 --check`,
  `focus-probe.mjs --prime --check`, `photo-probe.mjs --check` where a photo moves. Do **not** refresh the root `index.html` per
  session; session 7 does.
- Findings first: a ticket whose cause is not the call (JP-220, JP-229) is **measured before any code**, with numbers.

## Session 1: JP-229, the heads' width (measure first) — **DONE** (commit `0c654ee`)

QA reports `See us in action`, `Five worth your ear.`, `Choose the set…`, `Reads the room.` 2–3 % (+8…16 px) wider than the
frame at 1440, same breaks, font sizes equal to the plan's. Not found at the 2026-11-22 proofs, and it moves **every head's fit
and cap**, so it goes first.

- **Hypothesis to test first:** Bricolage Grotesque has `opsz` (12–96) and `wdth` axes. The frames' HTML sets display type with
  `font-optical-sizing: auto` (so at 80–140 px `opsz` is at its top end, which sets narrower), while our `<link>` asks for
  `wght@800` only and Google serves the default `opsz`. Read `index.html` / `preview.html`'s `family=` and the `@font-face` that
  results; read the frame's Dev Mode CSS (`font-variation-settings`, `font-stretch`, letter-spacing, the size) for the four
  heads. A *letter-spacing* off by a few thousandths of an em (the code sets `-0.035em`; read what the frame's CSS says) is the second
  suspect: 0.005em over 16 characters at 140 px is about 11 px.
- Measure ink width of each of the four heads at 1440 in the build and in the frame (`get_screenshot` + the canvas scan, or
  `get_design_context` text box widths). Settle the cause by changing **one** variable in the page and re-measuring.
- If it is the face's axes: fix the `family=` entry (one combined entry, in `index.html` **and** `preview.html`; `published.html`
  loads none) or pin the alias in `index.css` as `Fraunces Headliner` is. Then **regenerate `bricolageEms`'s table**
  (`WEIGHT=800 node scripts/ems-table.mjs`, and the per-site `fit` factors that were measured against the old face), re-run
  `limits.mjs --themes=6 --check` and `--seeds` for all eleven sections (a head's cap may rise). **Other templates that use
  Bricolage must not move**: Paperback is the only one (check `THEMES[].display`), so confirm with a digest at themes 0–5, 7, 8.
- If it is the letter-spacing: one constant. Re-check the footer's and the hero's fitted names, which carry their own `fit`.
- Record the finding in `notes/templates.md`, *Paperback* (the face's axes or the spacing), and in this plan.
- Digest baseline for the whole plan: record the commit that session 1 starts from.

### Session 1 result (2026-12-02)

**Digest baseline for the whole plan: `060f125`** (the plan's own commit, on `c6c61e1`'s code; served from a git worktree).

**Cause: neither of the two suspects.** The family entry is right (`opsz,wght@12..96,800`; the served face has a live `opsz`
axis) and the spacing is right (`-0.035em` is the frame's `-3.3264 px` at 95.04). The frames' heads and the build both set
`font-optical-sizing: auto`, which sets `opsz` to the **used px**, and the build's used px at desktop is the frame's x 0.82
(the canvas is the 1440 frame on a 1180 stage; the published tab's CSS `zoom` does not raise `opsz`, measured). So a 95.04
head took `opsz` 78 where the frame's own render takes 95, and the face sets narrower as `opsz` rises:

| Head | frame size | 1:1 auto (the frame) | the build, before | after the pin |
|---|---|---|---|---|
| `See us in action` | 95.04 | 608.3 | 623.7 (+2.5 %) | 608.2 |
| `Five worth` / `your ear.` | 95.04 | 410.8 / 340.9 | 422.8 / 349.5 (+2.9 / +2.5 %) | 410.7 / 340.9 |
| `Reads the room.` (2 lines) | 100.8 | opsz 96 | opsz 82.6 | opsz 96 |
| `Choose the set…` (3 lines) | 77.76 | opsz 77.76 | opsz 63.7 (+1.7 %) | opsz 77.76 |

(frame px; "after" is the canvas width / 0.8194, and the published tab at zoom 1.2203 gives 608.2.) The frame's auto-width text
boxes read the 1:1 auto render plus one tracking step (612 = 608.3 + 3.33; Figma counts the last glyph's tracking). Figma also
reports `opsz: 14` in `fontName.variationSettings`: **not rendered** (it would be 681), so nobody should chase it.
`Kai Mercer` (138) and `Manchester` (121) matched because 0.82 x their size is still over the 96 ceiling (117 frame px and
over). **768 and 390 draw the frame 1:1, so `auto` is right there**: the frames' boxes equal the build's ink plus one tracking
step at both (gallery 400 against 397.8 + 2.1; 266 against 263.8 + 1.3), and they are untouched by construction.

**Fix: `paperOpsz(s, size)` in `EncoreSection.jsx`**, desktop only, behind the Paperback blocks: it pins `font-variation-settings:
'opsz' <frame px>` (12..96), read off the first `cqw` length of the size string (100 cqw = the 1440 frame), on every Bricolage run
of the eleven blocks (53 text nodes across the layout-1 sections; a fitted head takes the frame's size, and a `1em` child of a
container takes it from the container, since the property inherits). `InlineEditor`'s style copy gained `fontVariationSettings`
(an explicit list, or the caret drifts up to 2.5 % off the glyphs). **Reported call:** every Bricolage run is pinned, not only
the four heads (a price, a track title, the month and the quote were +1.1 to +1.4 % wide from the same cause).

**Not done, on purpose.** `bricolageEms` and the per-site `fit` factors are **not regenerated**: the face and the table (read at the
96 ceiling) are unchanged, a higher `opsz` only narrows, so no fit or cap can break, and 768 / 390 still need the fits. A fitted
name (hero, footer) that shrinks now sets a little narrower at desktop. Layouts 2-4 and the video draw Bricolage through Lime's /
Pop's trees (placeholders) with no pin. Fraunces (Retro, Headliner's alias) has a live `opsz` too; the same mechanism probably holds
for its canvas, **not touched**.

**Proof.** Heads re-measured on the real nodes (`heads.mjs`-style range rects, 3 widths x 4 heads): desktop on the predicted
widths, tablet and mobile byte-identical to before. Digest `060f125` against the change, themes 0-8 x all cats x 3 widths (1296
renders): **0 differing files for themes 0-5, 7 and 8, and for theme 6 at tablet and mobile**; theme 6 desktop differs in 5
files, all Bricolage boxes (calendar month, media track titles, pricing prices, the repertoire head and the disc that hangs off
its end, now closer to the frame). The digest does not read `font-variation-settings` and a block head with a fixed column moves
no box, so the pin is proved by the sweep (every Bricolage text node of the 12 cats at desktop: 0 unpinned except the video's, a
placeholder). `limits.mjs --themes=6 --seeds`: 0 over; `--check`: 10 fields fail at their caps **before and after alike**
(identical cells; `pricing.tiers.price` and `.num`, `pricing.rowCta`, `gallery.railLabel` / `backLabel` / `sourceLabel`,
`testimonials.quotes.who` / `.quote` / `.role` / `.when`; none at desktop but `gallery.railLabel`): pre-existing, left for the
section sessions that own them. `inline-probe --theme Paperback --layout 1 --cat gallery,bio,media --width 1440,768 --check`: PASS.

## Session 2: seeds and rest states (JP-228, JP-216, JP-223) — **DONE** (commit `d5da134`)

Paperback resolvers only (`tiersSeed`'s shape). **JP-228, item by item** (the frame, then what to do):

| Item | Build | Frame | Action |
|---|---|---|---|
| Hero chips | `Sold Out` / `New Release` / `All Access` | `Sold out` / `New release` / `All access` | Paperback seed of `tags` (shared header seed; resolve through the header's `tags` default, not `TAG_LABELS`) |
| `Book Now` on the hero and the form | `Book Now` | `Book now` | Paperback `cta1` / form `cta` seeds. The header's menu pill is `cta1` too: check the header-nav rule |
| Bio role line | `DJ · Live Act · Manchester, UK` | `DJ · Live act Manchester` | **Not changed** (assumed call above); say so |
| Media row 04 | `Echo & The Floor` | `Echo & the Floor` | Paperback `tracks` seed (`tracksSeed`) |
| Gallery rows | `YouTube` / `TikTok` | `Youtube` / `Tiktok` | The services' names are literals; give Paperback's rows the frame's spelling, behind `s.paperback`, never in `extUrl` / the shared label |
| Pricing unit | `/event` | `/ event` | The field's seed (`price.unit`) takes the space for Paperback |
| Pricing small print | `…date, location, and length of set.` | `…date, location and length of set.` | Paperback seed. **Correct the plan:** `layout-1.md` *Open calls*, section 7 says the frame carries the Oxford comma; it does not |
| Form role | `DJ · Live Act` | `DJ · Live band` | **Not changed** (assumed call above) |
| Form placeholders | `dd / mm / yyyy`, `approx.` | `DD / MM / YYYY`, `Approx.` | `FORM_FIELDS` Paperback resolver, shared with the panel (Backline's `formFieldsSeed`) |
| Review quote | `"…"` straight | `“…”` curly | Paperback `quotesSeed`: only the rows whose seeds have straight marks (Backline's rule). Reverses Open call "straight quotes: kept" |
| Footer `Shows/Coverage` | `Shows/Coverage` | `Shows` | The nav label is the artist's copy shared with the header menu: read `notes/nav.md`, then a Paperback nav-label seed if it is one resolver (the 768 `Reviews` wrap goes with it). If it cannot be made Paperback-only, leave it and say why |
| Footer credit | `A JustPay Product` | `A JustPay product` | `FOOTER_CREDIT` is the platform's constant at every template: do **not** move it. A Paperback-only casing at the render site if one line, else leave and say so |

**JP-216, media rest state** (Backline JP-180's rule, `sampleList`): the seeded list rests on **track 2** while any sample title
is still in its own row, else track 1. Row 02 is the lit row, with the pink play. **The player cannot name `Night Rain`** (the
frame's player names a track that is not in its list, as *Open calls* section 3 says): it names the cued track, `Manchester at
3am`. The yellow progress bar and `02:28 / 04:22` are decided from Backline's rule (*no progress is faked*): a rail always
drawn; the fill 56 % on the canvas only; times real when live. Tell the user that this is the one part of the ticket the build
cannot match, with the reason. Placeholder layouts 2–4 keep cueing track 1.

**JP-223, pricing rest state** (JP-186): `Solo` lit at rest **when every seeded package carries the first chip's tag**
(`tierRest`), so a lit tab never hides a package; tag the seeded packages for it (a Paperback `TIERS_PAPERBACK` via
`tiersSeed`). An artist's own packages that do not all carry it rest on none. Reverses "No tab lit at rest".

Checks: digest (themes 0–5, 7, 8 zero rows; theme 6 changes only layout 1 text, media and pricing rest state, the form's
placeholders), `limits.mjs` for the sections whose seed changed (`--seeds`: 0 over), `inline-probe` for media, pricing, form,
testimonials and header at 1440 and 768.

### Session 2 result (2026-12-02)

**What changed** (Paperback layout 1 alone; every shared constant stayed; each seed is one function that `sectionVm`, the panel's resolver and `limits.mjs` all call):

| Item | Done |
|---|---|
| Hero chips | `TAG_LABELS_PAPERBACK` (`Sold out`, `New release`, `All access`) through `tagLabelsSeed(themeName, d)`: `sectionVm`'s chip row (the header's and, through `identity`, the bio's) and `fieldSeed`'s header `tags` |
| `Book now` | `cta1Seed` (the hero, **and the header's menu pill, which is the same `cta1` field**) and `formBtnSeed` (the form's submit). The footer's and the calendar's `Book Now` are not in the ticket and stay |
| Bio role line, form role | **Not changed** (assumed call): one `kicker` / `location` feeds the bio, the form and the hero |
| Media row 04 | `TRACKS_PAPERBACK` / `tracksSeed`: `Echo & the Floor` (also the sample-list test's titles) |
| Gallery rows | `Youtube` / `Tiktok` in `sectionVm`'s `vm.gallerySources` behind the flag (`GALLERY_SOURCE_LABELS_PAPERBACK`) |
| Pricing unit | `priceUnitSeed`: `/ event` |
| Small print | `DEFS_PAPERBACK.pricingSub` through the now per-template `defSeed`: no Oxford comma. **`layout-1.md` *Open calls* corrected** (the line said the frame carries it; it does not), and the other reopened calls there are marked *reversed 2026-12-02* |
| Form placeholders | `FORM_FIELDS_PAPERBACK` (= Backline's list) through `formFieldsSeed` |
| Quote marks | `QUOTES_PAPERBACK` through `quotesSeed`: curly on the two rows that carry marks |
| Footer `Shows` | `FOOTER_LINKS_PAPERBACK` through `footerLinksSeed`: **one resolver, Paperback-only**; the header's menu keeps `Shows/Coverage` (`navLabel`). The 768 `Reviews` wrap is gone (footer 718.1 to 668.1) |
| Footer credit | `FOOTER_CREDIT_PAPERBACK` chosen at `vm.footerCredit` in `sectionVm` (one line); `FOOTER_CREDIT` did not move |
| JP-216 | `vm.mediaCue` names Paperback beside Backline: row 02 lit with the pink play, the player naming `Manchester at 3am` with its art. **The one part the build cannot match: the frame's player says `Night Rain`, a track that is not in its list** (it names the cued track). `02:28 / 04:22` and the yellow fill (56.15 % on the canvas) were already drawn; no progress is faked live |
| JP-223 | `TIERS_PAPERBACK` (the Festival Set takes `Solo`), `vm.tierRest` 0 while every package carries the first chip's tag. A stored list that does not rests on none |

**Proof.** Digest `060f125` against the working tree, all nine themes x every cat x 3 widths (1296 renders; the baseline predates session 1, so session 1's opsz pin is in the desktop rows too): **0 differing files for themes 0-5, 7 and 8; 30 for theme 6**, all layout 1 (header x6 with `arch` 4's fold, bio none, gallery, media, pricing, form, testimonials, footer x6 with `&page=2`, and the desktop calendar and repertoire from session 1), each row a text, a width that follows it or a rest-state colour. The footer changed height at 768 only, through the `Reviews` wrap. `limits.mjs ... --themes=6 --seeds`: 0 over. `inline-probe --theme Paperback --layout 1 --cat media,pricing,form,testimonials` and `--cat header,gallery,footer`, 1440 and 768: PASS (61 and 23 slots hit, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED, no dead click). `focus-probe --prime --check` on the same eight sections at 1440: 146 controls, 0 failing. `limits.mjs` over all eleven sections, `--themes=6 --check`: **10 capped fields fail at their cap, the same ten session 1 recorded** (gallery `railLabel` / `backLabel` / `sourceLabel`, pricing `price` / `price.num` / `rowCta`, testimonials `quote` / `who` / `role` / `when`), none new and none from a seed this session changed.

## Session 3: header, hero and bio (JP-213, 214, 215, 233 `KM bio`, 234) — **DONE** (commit `8b7142b`)

- **JP-213, the vinyl's ring.** The existing `badgeText` field prints the artist's name at 1440 and 768. The frame prints
  `NOW BOOKING · WEDDINGS · CLUBS` at 768 and a plain disc at 1440 (no sticker at 390). Seed `badgeText` with the frame's words
  for Paperback (`Now booking · Weddings · Clubs`, uncased, ring drawn uppercase in SVG), draw the ring at **768 only**, the plain
  disc at 1440, and hint "Shown at tablet width". The three badge states act on the sticker where it stands. Re-measure the
  ring's arc fit and `badgeText`'s cap with the new seed (the frame's string is 30 characters). Keep `Hidden` removing the disc.
  The name no longer reaches the ring: check `IDENTITY_CHARS.header.seal` is unused for Paperback and `who.seal` reads *unseen*.
- **JP-214.** New header field `bookingNote`, seeded `Booking 2026`, script, at the frame's seat right of the photo card at 1440
  and right of the name at 768 (frame numbers from the two nodes, never from the QA crops). Not drawn at 390.
- **JP-215.** New bio field `meNote`, seeded `that's me!`, with the frame's arrow (a vector in `paperbackArt.jsx`, from
  `1:2397`), 1440 only.
- **JP-233 `KM bio`.** New bio field `eyebrow` (check the existing `FIELDS.bio` for a free name; `Bio` eyebrow was removed 2026-11-11), seeded
  `KM bio`: **the frame's `KM` are the artist's initials**, so compose it (`initialsOf`, cap 3) + ` bio` in `sectionVm` **and** `fieldSeed`
  as `copyrightOf` does, uncased. Drawn at 390 (head) and 1440.
- **JP-234.** `001` (black) + `Structure · Bio_01` (lilac) chips: Backline's JP-197 is the recipe (see its commit `e665714`).
  Two fields, `refNo` / `refLabel`, seeded with the frame's words; drawn at the 1440 foot and the 390 head; the 768 frame is
  checked before deciding (the QA crops do not show it). The bio's height must stay the frame's: 832 / 1213 / 1211.
- Update `notes/bio.md` and `notes/templates.md`, *Paperback*; amend CLAUDE.md's header-copy sentence if the hero gains a line.

### Session 3 result (2026-12-02)

**What changed** (Paperback layout 1 alone; five fields, each `in: { Paperback: [0], '*': [] }`, seed = `sectionVm`'s = `fieldSeed`'s, uncased, dropped when emptied):

| Item | Done |
|---|---|
| JP-213 ring | `badgeText` seeded `BADGE_PAPERBACK` (`Now booking · Weddings · Clubs`) for the header's layout 1; the name no longer reaches the ring. Drawn **at 768 alone** (`P.ring`; a plain disc at 1440, no sticker at 390), uppercase in JS, the typed `·` set as the frame's `•`, text turned back 1.6 (glyph angles read back against the frame's 26: within 2.3, 1.6 on average). Hint *Shown at tablet width*. Hidden still removes the disc. Cap **30**, measured at tablet only |
| `limits.mjs` | `stamp: 'fit'` (new): the fit test where a seat states `data-fit`, the ordinary ring test elsewhere; `data-fit` = arc + 7.5 (the frame's own string overruns its circle by that and the frame squeezes it back) |
| `IDENTITY_CHARS.header.seal` | There is none; `who.seal` reads `unseen` for the header and the bio at layout 1 (checked in the `--check` run) |
| JP-214 | `bookingNote` (`Booking 2026`), Caveat Bold in `s.text3`, turned -8, at (1314.5, 666) at 1440 and (649, 667.5) at 768, none at 390. Cap 15 |
| **Side effect** | `header.tags` Paperback count at layout 1 is **7** (was the shared 8): an eighth chip at 768 ran into the note (`limits.mjs --check`). Layouts 3-4 unchanged |
| JP-215 | `meNote` (`that's me!`) with `arrowIndigo` (already in `paperbackArt.jsx`, byte-equal to node 1:2427), 1440 alone. Cap 10 |
| JP-233 `KM bio` | `eyebrow` = `bioEyebrowOf(name)` = `initialsOf(name)` + ` bio`, composed in `sectionVm` and `fieldSeed`; at 1440 and 390, and at 768 as the frame draws it (the head's script, turned -6 about its box centre with the frame's own text offset). Cap 14 |
| JP-234 | `refNo` (`001`, black) and `refLabel` (`Structure · Bio_01`, lilac `s.onScheme[6].bg`): 1440 foot of the heading column, **768 and 390 under the head** (the 768 frame was read: it draws them). Caps 5 and 18 |
| Heights | Bio 681.75 / 1213 / 1211.59 and the hero 750 at 768 and 390, unchanged |

**Ledger.** `INLINE_OFF` `Paperback.0.header.badgeText` (the ring is an svg textPath at tablet width alone, in bullets). `focus-probe` now reads `·` and `•` as one (`sq`), a probe-wide, comparison-only change: the box on the ring is the disc, which is what JP-148 wants. `reach.mjs 6`: the four bio fields read layout 1 alone, `bookingNote` and `badgeText` at layout 1 at tablet and layout 5 folds (4 of 6 renders, the ring and note drawn at 768 only); `badgeText` still also moves layout 4, as before.

**Proof.** `inline-probe --theme Paperback --layout 1 --cat header,bio --width 1440,768 --check`: PASS (16 and 15 slots hit, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, no dead click, 3 off). `focus-probe --prime --check` header and bio at 1440 and 768: PASS. `limits.mjs header,bio --themes=6 --seeds`: 0 over; `--check`: 0 failing after the tags count (the one failure was `header.tags#` at 768). `photo-probe` not run: no photo moved. Digest `060f125` against the working tree (1296 renders): **0 differing files for themes 0-5, 7 and 8; 33 for theme 6** (session 2's 30, plus the bio's three; the header's six were already there). The header at 390 differs only by session 2's chip widths.

**Not done / calls for the user.** The frame's ring and notes are one line each; a second line is left open (caps 30 / 17 would take it). `eyebrow`'s name collides in kind, not in key, with Backline's JP-196 on `backline-qa-round-3` (merge call). The root `index.html` was not refreshed.

## Session 4: media and repertoire (JP-217, 218, 219, 220, 233 `Top tracks`, 235) — DONE at dec5829

**Start with JP-220, measured.** The repertoire at 768 was 1067 on 2026-11-23 (26 songs) and is 1089 today: the pager seat grew
22 px. Candidates, in the order of the log: **JP-172's held pager on the other eight templates** (2026-11-26/27, +673 bytes of root) and **the layout-1 repertoire pager fix** (+1,634 bytes), both in the root-size line of CLAUDE.md. Bisect with `git bisect` or by diffing
`PaperbackRepertoire`'s pager block between `daa3d4a` and `HEAD`, reading `getBoundingClientRect()` of the last row, the pager
and the root at 768 with 26 songs. Fix the cause, then re-check 390 and 1440 (the frames: 1067 at 1440 and 768, 1656 at 390),
and note the cause in `notes/repertoire.md`. If the seat is the held-pager's `min-height` the fix is Paperback's own value, not
the shared one.

- **JP-217 / 219.** Ring text `NEW MIX · EVERY MONTH` on the media disc, `REQUESTS WELCOME · 240+ SONGS` on the repertoire disc:
  fields `ringText`, 768 and 390 only (the 1440 frames print none; hint says so), seeded, ring in SVG uppercase, textPath
  geometry from the frames' own ring (radius and start angle measured from the node, as Backline's `BacklineStamp` was within 1.4°).
  `240+ songs` is the frame's number: seed it, do not derive it (the repertoire's head stays the real count).
- **JP-218 / JP-233.** Repertoire script `Repertoire`, media script `Top tracks`: fields `eyebrow`, at the kickers' kept seats
  (the media's 56 px seat, the repertoire's head seat). No height change.
- **JP-235.** Media `5 / 5 featured` script (`countLabel` was removed 2026-11-12: Backline's JP-198 is the recipe): `featured` count
  is **derived** (shown / max, `5 / 5` for five), the word `featured` is the field.
- `limits.mjs media repertoire --themes=6 --check` and `--seeds`; `inline-probe --cat media`, `--cat repertoire`.

### Session 4 result (2026-12-02)

**JP-220: measured, not a regression, no code change.** The repertoire at 768 is **1066.9** (1655.9 at 390; 874.2 on the 1180 desktop canvas) at `daa3d4a`, `060f125` and HEAD alike; the pager's seat did not grow.
The 22 px QA saw is the **held pager's** (JP-172) tallest-page rule: a later page with a row that sets a third title line lifts the pager and the root on every page (the canvas draws page 1 alone and never shows it).
The cause and the numbers are in `notes/repertoire.md`. **Open call for the user:** keep it (by design); cap `songs.title` for Paperback so no row sets a third line; or un-hold Paperback's pager.

**What changed** (Paperback layout 1 alone; five fields, each `in: { Paperback: [0], '*': [] }`, seed = `sectionVm`'s = `fieldSeed`'s, uncased, dropped when emptied):

| Item | Done |
|---|---|
| JP-233 `Top tracks` | media `eyebrow`, Caveat Bold, turned -6, box [411,30] / [271,28] / [180,25] at the head's corner. Cap 39 |
| JP-218 `Repertoire` | repertoire `eyebrow`, same recipe, box [463,30] / [298,28] / [200,25] over the count. Cap 12 |
| JP-235 `5 / 5 featured` | media `countLabel` (`featured`, cap 9), the numbers derived `n / n` (n = tracks drawn; the repeater's max is 8, which would print `5 / 8`), drawn only with a word and a track; the word is its own span, so the matcher needed no edit |
| JP-217 / 219 rings | media `ringText` (`New mix · Every month`) and repertoire `ringText` (`Requests welcome · 240+ songs`, seeded, not derived), **768 and 390 alone**. `PaperbackRing`, the hero vinyl's recipe at each disc's scale; turns read back against the frames' glyph angles in screen space: media -14.91 (0.38 degrees worst), repertoire +8.33 (0.65). Caps 29, `stamp: 'fit'` |
| Heights | Media 1057 / 1398.7 / 1361.2 and repertoire 994.9 seeded at 768, unchanged |

**Frame-reading trap, recorded in `notes/templates.md`:** the metadata's y for a rotated paragraph is its bounding box's, read with the wrong sign; the design context's `top-[…]` is the number to use (the first cut stood the repertoire script 32 px low).

**Ledger.** `INLINE_OFF` `Paperback.0.media.ringText` and `Paperback.0.repertoire.ringText` (svg textPath at tablet and phone width, bullets for the typed dots). `reach.mjs 6` probes for all five fields: layout 1 alone (the rings 4 of 6 renders: 768 and 390).

**Proof.** `limits.mjs media,repertoire --themes=6 --check` and `--seeds`: 0 failing, 0 over. `inline-probe --theme Paperback --layout 1 --cat media,repertoire --width 1440,768 --check`: PASS (34 slots hit at each width, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, no dead click; 1 unhit under an overlay at 768). `focus-probe --prime --check`: PASS (65 controls, 0 failing, both widths). No photo moved, so no photo-probe.
Digest against `060f125` (all 1,296 renders, port and `?t=` stamps normalised): **themes 0-5, 7 and 8: 0 differing files**; theme 6 differs in the cats sessions 1-4 touched (session 1's optical-size pin reaches every Paperback section at desktop).

**Not done / calls for the user.** JP-220's trade-off (above). `countLabel` and `eyebrow` collide in key with Backline's round 3 on `backline-qa-round-3` (`countLabel` seed `Featured`, `in: { Backline: [0] }`): the merge needs one entry with a per-template seed. The root `index.html` is not refreshed.

## Session 5: gallery, map and pricing (JP-236, 233 `Media` / `Shows / coverage` / `Pricing`, 221, 222, 224) — DONE at 47fdc66

- **JP-236.** The gallery's credit `railLabel` seeds `{name} gallery` (the frame's `Kai Mercer gallery`), composed in `sectionVm`
  and `fieldSeed` (Backline's `setlistHeadOf` shape). It wraps to three lines in the frame's 104 / 93 / 85 box: check the cap with
  a long name (the stored name is capped, not the credit). **`Media` script:** seed the gallery's `Small heading` with `Media` for
  Paperback (it is seeded empty at every template: a Paperback resolver).
- **JP-221.** Map field `homeLabel`? **No**: `homeLabel` / `homeCaption` already exist for layout 2. Name the new one
  `turfLabel` (`FIELDS.map`, `in: Paperback [0]`), seeded `home turf`, script beside the existing arrow at 1440 only.
- **JP-222.** `gigSoldOut` and the `soldOut` tick exist (JP-184, Backline layout 1 alone: `MAP_BACKLINE.soldLabel`). Give
  Paperback layout 1 an arm: a pink `Sold out` pill (frame numbers from `1:2822`) **in place of `Tickets`**, drawn for a gig that
  `gigSoldOut` says is sold out, link-less. Seed the first sample gig sold out (the frame's), as Backline's. Re-word the data.js
  comment *Only Backline's layout 1 draws it*. A stored tick always wins.
- **JP-233 `Shows / coverage`** (map) and **`Pricing`** (pricing): fields `eyebrow`, at the kept seats.
- **JP-224.** Pricing badge ring `MOST BOOKED`, 768 and 390 only: field `badgeRing`, the badge's `badgeLabel`-style hint.
- Heights: map 983 / 983 / 983 (the 768 and 390 builds are 925 / 917 *because the pager is absent*, an accepted call, unchanged),
  pricing 1067 / 1479 / 2037.

### Session 5 result (2026-12-02)

**What changed** (Paperback layout 1 alone; no photo moved, so no `photo-probe`):

| Item | Done |
|---|---|
| JP-236 | gallery `railLabel` seeds `{name} gallery` (`galleryCreditOf`, in `sectionVm` and `fieldSeed`); `kicker` seeds `Media` for Paperback's layout 1 (`GALLERY_KICKER_PAPERBACK`). No render change: the seats were already the frame's. **Cap 25** (was 18; measured 25 at all three widths), the longest credit the title cap (14) can make is 22. `IDENTITY_CHARS.gallery.title` for Paperback fell 106 to **18**, since the name now prints in the credit |
| JP-221 | map `turfLabel` (`home turf`, cap 33), Caveat Bold 30 turned +4 beside the arrow, **1440 only**: the 768 and 390 frames draw it over the card's top edge where the card clips it |
| JP-222 | `gigSoldOut`'s second arm: a pink (`onScheme[5]`) `Sold out` pill in the Tickets chip's box (26 tall, 68.6 wide at the seed), drawn for any sold-out gig with or without an address; a linked row stays its link. `soldLabel` takes Paperback (cap 12); the panel's tick shows at Backline's and Paperback's layout 1. The first seeded gig is sold out. The data.js comment names both templates |
| JP-233 | map `eyebrow` (`Shows / coverage`, cap 26) and pricing `eyebrow` (`Pricing`, cap 17), Caveat Bold turned -6 at the head's corner; pricing's 1440 text stands at the frame's (0.94, -8.95) in its box |
| JP-224 | pricing `badgeRing` (`Most booked`, cap 29, `stamp: 'fit'`), **768 and 390 alone**, `PaperbackRing` on the badge's 128 viewBox, `R` 48.3, the phrase laid twice while it is 11 characters or fewer (the frame prints it twice); turn -13.85 read back against the frame's 22 glyph angles: 0.4 degree worst |
| Heights | map 983.0 at 1440, 925 / 917 narrow (the absent pager); pricing 1067.4 / 1479.3 / 2037.8; unchanged |

**Caps the seeded sold-out pill moved:** `map.gigs.city` 28 to **17** and `map.gigs.time` 23 to **11** (at 390 the pill takes 68.6 of the row, so the `city · time` line wraps past those). A Tickets chip on a linked row would have done the same.

**Ledger.** `INLINE_OFF` `Paperback.0.pricing.badgeRing` (svg textPath). `reach.mjs 6` probes for all seven keys (`gallery.kicker`, `gallery.railLabel`, `map.eyebrow`, `map.turfLabel`, `map.soldLabel`, `pricing.eyebrow`, `pricing.badgeRing`).

**Proof.** `limits.mjs gallery,map,pricing --themes=6 --check`: 5 failing, all of the known ten and none new (gallery `backLabel` / `sourceLabel` at 390, pricing `price`, `price.num`, `rowCta` at 768); **gallery `railLabel`, which was one of the ten, now passes**. `--seeds`: 0 over.
`inline-probe --theme Paperback --layout 1 --cat gallery,map,pricing --width 1440,768 --check`: PASS (68 slots hit at 1440 and 67 at 768, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, no dead click). `focus-probe --prime --check`: PASS (96 controls, 0 failing, both widths).
Digest against `060f125` (1,152 renders each side, port and `?t=` stamps normalised): **themes 0-5, 7 and 8: 0 differing files**.

**Calls for the user.** "Link-less" was read as the pill being drawn with no address (the seeded rows carry none), the row staying its link if it has one, as Backline's does. The ring repeats a phrase of 11 characters or fewer twice, as the frame does. `home turf` is 1440 only. The gallery credit does not follow the name once typed over. `eyebrow` collides in key with Backline's round 3 on `backline-qa-round-3` (merge: one entry, a per-template seed), as `countLabel` does. The root `index.html` is not refreshed.

## Session 6: calendar, testimonials and footer (JP-225, 226, 227) — DONE at 89ca2f1

- **JP-225.** Calendar `pick your night!` (the seat under the month's last row at 768 and 1440 foot) and `Your night, your
  playlist` (the corner above the speaker tile): two fields, `footNote` and `tileNote`, seeded, uncased. Both are the frame's
  seats at 768 (`pick your night!` over two lines); 1440 draws them as the crops show. Check the 390 frame before drawing.
  The calendar's `prompt` is a different, unrelated line (*Pick a date to enquire*).
- **JP-226.** Testimonials disc ring `FIVE-STAR HOSTS • REVIEWED •` (the bullets are the frame's), 768 and 390: `ringText`.
- **JP-227, the footer's guest list**, Backline's JP-190 recipe (`BacklineFooter` holds the state; read `notes/footer.md`): fields
  `guestHeading` (`Join the guest list`), `guestLabel` (`Email address`), `guestPlaceholder` (`you@email.com`, `--ph: .45` or the
  frame's; state the call), `guestButton` (`Subscribe`). A real email box and a `Subscribe →` **`<a href="mailto:">`** to the page's
  enquiry address (`vm.footMailto`, a closure, no `<form>`, a picture on the canvas). **No enquiry form on the page:** the Book Now
  pill takes the family seat as today and the photo keeps the frame's. With one, the guest list takes the frame's right column and
  **the photo returns to the middle column's centre** (call 2 option A's two seats are reversed). Update CLAUDE.md's `s.live`
  list (eighteen things, **Backline's footer guest list** is named; add Paperback's) and its footer sentence.
- `limits.mjs testimonials footer --themes=6`; `inline-probe --cat footer`, `focus-probe --prime`.

### Session 6 result (2026-12-02)

**What changed** (Paperback layout 1 alone; no photo moved, so no `photo-probe`):

| Item | Done |
|---|---|
| JP-225 | calendar `footNote` (`pick your night!`, cap 17) and `tileNote` (`Your night, your playlist`, cap 26), Caveat Bold turned -4 and +6, at the frames' seats at all three widths (the 390 frame checked: two lines at 25). A month whose last row is full to the note's column stands the note below the grid and the left half grows by its height (a rule the June 2025 frames do not state; checked on February 2026 at 768 and 1440) |
| JP-226 | testimonials `ringText` (`Five-star hosts · Reviewed`, cap 29, `stamp: 'fit'`), 768 and 390 alone, `PaperbackRing` on the 124 viewBox (R 46.75, 10.54), turn **0.2** read from the frame's own 4x export of the disc (0 degrees remaining at both widths; the glyph list alone said -1.8) |
| JP-227 | the footer's guest list, Backline's JP-190 recipe: `guestHeading`, `guestEmailLabel`, `guestPlaceholder` (Backline's key, widened) and `guestButton`; a real `<input type="email">` live, `Subscribe` an `<a href="mailto:">` through `vm.footMailto`, no `<form>`, a picture on the canvas. With an Enquiry Form address it takes the right column and the photo returns to the middle column's centre; without one (or with the button emptied) the Book pill and call 2's layout stand |
| Heights | calendar 835 / 676 / 910 and testimonials unchanged; footer **486.5 / 798.4 / 876.2** with the list (the frames' 798.47 and 876.27), 486.5 / 668.1 / 747.6 without (session 7 re-measured the 768 figure: 668.1, which session 2's `Shows` label already left; 717.6 does not reproduce) |

**Caps:** `calendar.footNote` 17, `tileNote` 26 (one line past the frame's two: `EXTRA_LINES.tileNote` in `limits.mjs`; 18 without), `testimonials.ringText` 29, `footer.guestHeading` 23, `guestEmailLabel` 57, `guestPlaceholder` 41 (Paperback's row; Backline's stays 34), `guestButton` 36. The 390 footNote's text box is 90 wide, not the frame's 123, so a longer note stays on the panel; the seed breaks as the frame's does.

**Ledger.** `INLINE_OFF` `Paperback.0.testimonials.ringText` (svg textPath) and `Paperback.0.footer.cta` (not drawn while the list stands, the seeded page). `reach.mjs 6` probes: `calendar.footNote`, `calendar.tileNote`, `testimonials.ringText`, `footer.guestHeading`, `guestEmailLabel`, `guestButton`; `footer.cta` is probed with `guestButton` emptied (and `limits.mjs`'s `KEY_CJ` likewise). All move layout 1 only (the ring: 4 of 6 renders, not at 1440).

**Proof.** `limits.mjs calendar,testimonials,footer --themes=6 --designs=0 --check --upright`: 0 failing (the known testimonials failures did not recur at design 0 with `--upright`); `--seeds`: 0 over. `inline-probe --theme Paperback --layout 1 --cat calendar,testimonials,footer --width 1440,768 --check`: PASS (21 slots hit per width, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, no dead click). `focus-probe --prime --check`: PASS (50 controls at 1440 and 768, 27 at 390 for calendar and testimonials). Live behaviour of the guest list, driven in the harness: rest, a refused `nope` (alert, `aria-invalid`, box refocused), typing clears, a valid address gives `mailto:book@kai.example?subject=Join%20the%20guest%20list&body=Email%3A%20fan%40example.com`, 0 forms; with no address or an emptied button the list is gone and Book Now returns.
Digest against `060f125` (1,152 renders each side, port and `?t=` stamps normalised): **themes 0-5, 7 and 8: 0 differing files**.

**Calls for the user.**
- **`guestEmailLabel`, not `guestLabel`.** `guestLabel` is Backline's key for its heading (*Join the guest list*); one key in one FIELDS cat cannot be two fields. Paperback's heading is `guestHeading`, the box's label `guestEmailLabel`.
- **The Book pill is dropped while the guest list stands** (the frame draws none beside its newsletter), and returns when the page has no Enquiry Form address or the button is emptied.
- **`--ph` is the frame's `#757575`** (0.565 of the ink on white, `PAPER_FORM_PH`, as Paperback's form), not .45.
- **`tileNote` may wrap to a third line** (cap 26); the third line reads over the tile's yellow, clear of the speaker's art.
- **The 390 `footNote` wraps at 90 px**, not the frame's 123, or any note past the seed ran off the panel.
- The calendar collision rule above (a full last row drops the note below the grid).
The root `index.html` is not refreshed.

## Session 7: the sweep and the build — DONE (see *QA reply*)

- A whole-page `inline-probe --theme 6 --layout 1 --width 1440,768 --check`, `focus-probe --prime --check`, `photo-probe --check`
  (the photo slots moved only in the footer): PASS. `limits.mjs --themes=6 --check` and `--seeds`: 0 failing. Digest, canvas and
  live, all nine themes: 0 to 5, 7, 8 no differing render; 6 only the planned deltas.
- Section heights at 1440 / 768 / 390 against the frames (the table in `layout-1.md`).
- Docs: CLAUDE.md (the call-1 paragraph for Paperback now lists fields; the sizes line of the root `index.html`; the `--ph` list if
  the guest list's box is new; the `s.live` list), `notes/templates.md` *Paperback*, the section notes, and **`layout-1.md`'s *Open
  calls* amended** (each reopened call marked *reversed 2026-12-02*, the Oxford-comma claim corrected). A *QA reply* section below
  with the ticket by ticket answers, including JP-230 / 231 / 232 (by design, with the header-nav ticket's reason), JP-216's player
  name, and the three assumed calls.
- The deliberate separate step: `cp source/dist-standalone/index.html index.html && cp source/public/published.html published.html`
  after `npm run build:standalone`. One commit.

## QA reply

*(written by session 7, 2026-12-02; QA tested `c6c61e1`, root `index.html` 16,279,126 bytes; the answers below are for the build this branch ends on)*

All 24 tickets were Low. Twenty are answered in code, three (JP-230 / 231 / 232) are closed as by design, and one (JP-220) was measured and is not a regression.
*(JP-230 / 231 / 232 and the role line of JP-228 were reopened on 2026-12-04: [`qa-round-2.md`](./qa-round-2.md).)*

| Ticket | Answer |
|---|---|
| **JP-213** hero vinyl ring | **Done.** `badgeText` is seeded `Now booking · Weddings · Clubs` (uncased; the ring is drawn uppercase with the typed `·` as the frame's `•`) and drawn **at 768 alone**, a plain disc at 1440 and none at 390, as the frames. The name no longer reaches the ring. Hint: *Shown at tablet width*. |
| **JP-214** `Booking 2026` | **Done.** `bookingNote`, Caveat Bold, turned -8, at the frames' seats at 1440 and 768; not drawn at 390 (the frame draws none). |
| **JP-215** `that's me!` + arrow | **Done.** Bio `meNote` with the frame's indigo arrow, 1440 alone. |
| **JP-216** media rest state | **Done, except one thing the build cannot match.** The seeded list rests on **track 2**: row 02 is lit with the pink play disc; the yellow progress and `02:28 / 04:22` are drawn on the canvas (fill 56.15 %; no progress is faked on a live page). **The player names `Manchester at 3am`, the cued track, not the frame's `Night Rain`: `Night Rain` is no track of the frame's own list**, so naming it would mean inventing a track. An artist's own list never opens on track 2 (JP-180's rule). |
| **JP-217** media disc ring | **Done.** `ringText` `New mix · Every month`, 768 and 390 alone (the 1440 frame prints none). |
| **JP-218** `Repertoire` script | **Done.** `eyebrow`, at the head's seat, no height change. |
| **JP-219** repertoire disc ring | **Done.** `ringText` `Requests welcome · 240+ songs`, 768 and 390 alone. `240+` is seeded, not derived: the head still prints the real count. |
| **JP-220** repertoire 768 too tall | **Not a regression; no code change.** 1066.9 on 2026-11-23 (26 songs) and **1066.9 today** at `daa3d4a`, `060f125` and HEAD alike. What QA saw is **the held pager's** tallest-page rule (JP-172): a later page with a row that sets a third title line lifts the pager and the root on every page. **Call for the user:** keep it (by design), cap `songs.title` so no row sets a third line, or un-hold Paperback's pager (`notes/repertoire.md`). |
| **JP-221** `home turf` | **Done.** `turfLabel`, **1440 only**: the 768 and 390 frames draw it over the card's top edge, where the card clips it. |
| **JP-222** `Sold out` stamp | **Done.** A pink `Sold out` pill in the `Tickets` chip's place, for a gig `gigSoldOut` says is sold out (a stored tick wins; the first seeded gig is sold out). Drawn with or without an address; a linked row stays its link. |
| **JP-223** pricing `Solo` lit | **Done.** `Solo` rests lit while every seeded package carries the first chip's tag (`TIERS_PAPERBACK`, `vm.tierRest`); an artist's own packages that do not all carry it rest on none. |
| **JP-224** `MOST BOOKED` ring | **Done.** `badgeRing`, 768 and 390 alone. |
| **JP-225** calendar scripts | **Done.** `footNote` (`pick your night!`) and `tileNote` (`Your night, your playlist`), at the frames' seats at all three widths. |
| **JP-226** testimonials ring | **Done.** `ringText` `Five-star hosts · Reviewed`, 768 and 390 alone. |
| **JP-227** footer guest list | **Done.** `Join the guest list`, the email box and `Subscribe →`, with the photo back at the middle column's centre. A real `<input type="email">` live and `Subscribe` an `<a href="mailto:">` to the page's Enquiry Form address (no `<form>`, a picture on the canvas). **It is drawn only while the page has that address** (and the button is not emptied); without one the Book pill and call 2's layout stand. |
| **JP-228** default texts (13) | **All but two done.** Done: hero chips (`Sold out` / `New release` / `All access`), `Book now` (hero, header menu pill and form), media row 04, gallery `Youtube` / `Tiktok`, pricing `/ event`, the small print without the Oxford comma (**the plan had said the frame carries it; it does not, and `layout-1.md` is corrected**), form placeholders, curly review quotes, footer `Shows`, footer `A JustPay product`. **Not changed: the bio role line (`DJ · Live Act · Manchester, UK` against the frame's `DJ · Live act Manchester`) and the form's role (`DJ · Live Act` against `DJ · Live band`).** One `kicker` / `location` feeds the hero, the bio and the form, so one change would move all three (Backline JP-192's call). |
| **JP-229** heads 2–3 % wide | **Fixed, and the cause was neither suspect.** The build's canvas is the frame at 0.82, and the face's optical size follows the *used* px, so a 95 px head took `opsz` 78 where the frame takes 95, and Bricolage sets wider at a lower `opsz`. Desktop pins `opsz` to the frame's px on every Bricolage run of the eleven blocks (`paperOpsz`): `See us in action` 623.7 to 608.2 against the frame's 608.3. 768 and 390 were already 1:1. |
| **JP-230 / 231 / 232** header wordmark and links, hamburger side, 390 Book Now, hero pills | **Closed as by design (user call, 2026-12-02), not coded.** The header bar is a **hamburger and Book Now at every width on every template** (header-nav ticket, 2026-11-11, `plans/header-nav.md`): no wordmark, no inline links, no `DJ LIVE` or kicker pills, the hamburger on the left and Book Now on the right at 768 as at 1440. The links are behind the hamburger. At 390 the Book Now stays (the frame draws none; the rule is the page's). |
| **JP-233** five script eyebrows | **Done.** `KM bio` (the artist's initials + ` bio`, composed), `Top tracks`, `Media` (the gallery's `Small heading`, seeded for Paperback), `Shows / coverage`, `Pricing`; each a seeded, uncased, drop-when-emptied field. |
| **JP-234** `001` + `Structure · Bio_01` | **Done.** `refNo` and `refLabel`: the 1440 foot of the heading column and under the head at 768 and 390 (the 768 frame was read: it draws them). |
| **JP-235** `5 / 5 featured` | **Done.** `countLabel` (`featured`); the numbers are derived (`n / n`, n the tracks drawn). |
| **JP-236** gallery credit | **Done.** `railLabel` seeds `{name} gallery` (`Kai Mercer gallery`); it does not follow the name once typed over. |

**Assumed calls (the user did not rule on them; each is the least invasive reading, please confirm or reverse):**

1. **JP-216 and JP-223 follow Backline's JP-180 / JP-186** (match both). This reverses two Paperback answers of 2026-11-23: *no tab lit at rest* and *row 1 marked, player naming the cued track*.
2. **The role stays `DJ · Live Act`** and the bio line keeps its dot and `, UK` (JP-228, above).
3. **The hero's ring at 1440 is a plain disc**, the words only at 768 (the frame), which reverses the 2026-11-23 *drawn at 1440 too* call.
4. **`guestEmailLabel`, not `guestLabel`** (JP-227): `guestLabel` is Backline's key for its heading, and one key in one `FIELDS` category cannot be two fields. Paperback's heading is `guestHeading`, the box's label `guestEmailLabel`.
5. **The Book pill is dropped while the guest list stands** (the frame draws none beside its newsletter); it returns when the page has no address or the button is emptied.
6. **The guest box's `--ph` is the frame's `#757575`**, 0.565 of the ink on white (`PAPER_FORM_PH`, as the form), not the .45 default; CLAUDE.md's `--ph` list says so.
7. **`tileNote` may wrap to a third line** (cap 26), which reads over the tile's yellow, clear of the speaker.
8. **The 390 `footNote` wraps at 90 px**, not the frame's 123, or a note longer than the seed ran off the panel.
9. Also from the sessions: every Bricolage run is pinned for `opsz`, not only the four heads (JP-229); the hero's tags count is 7 at layout 1 (an eighth chip ran into `Booking 2026` at 768); the sold-out pill lowers `map.gigs.city` to 17 and `time` to 11; a calendar month whose last row is full drops `pick your night!` below the grid (a rule the June 2025 frames do not state); the ring and note lines are one line each (a second line is left open); `eyebrow` and `countLabel` collide in key with Backline's round 3 on `backline-qa-round-3`, so a merge needs one entry with a per-template seed.

**Sweep (session 7), at the branch's code `83f5ce4`:**

- **`inline-probe --theme Paperback --layout 1 --width 1440,768 --check`: PASS** whole page: 160 slots hit at 1440 and 158 at 768, 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead clicks, 51 off, 16 paged (the two *not drawn* at 768 are `bio.meNote` and `map.turfLabel`, which are 1440 alone by design). **`focus-probe --prime --check`: PASS**, 261 controls at 1440 and 768, 0 failing. **`photo-probe --check`: PASS** (17 slots hit at both widths, 0 WRONG; the footer photo's 6 of 112 points under its disc are the known partial), and with `--blank --drop` PASS (7 appended).
- **`limits.mjs --themes=6 --seeds`: 0 over.** **`--check`: 9 capped fields fail at their cap, the nine session 1 recorded** (gallery `backLabel` and `sourceLabel` at 390; pricing `price`, `price.num` and `rowCta` at 768; testimonials `quote`, `who`, `role` and `when` at 390), **none new**; `gallery.railLabel`, the tenth, passes since session 5. (The check was run in pieces after the headless browser dropped twice under a whole-page run, `Target closed` and a protocol timeout; the categories were re-run until each had all its rows: header 21, bio 48, media 40, video 30, repertoire 52, gallery 34, map 86, pricing 82, calendar 44, form 64, testimonials 50, footer 13.) **One finding:** with `--upright` (the flag for turned boxes, which pricing's earlier runs never used) the nine pass but **`pricing.unit` fails at 768** (cap 11 committed; 9 measured upright, 12 without it). It is a judgement call between two ways to measure a turned card and the seed `/ event` fits both; **not changed**.
- **Digest, canvas, `060f125` against the working tree, all nine themes x every category x 3 widths (1,296 renders each side; port and `?t=` stamps normalised): themes 0–5, 7 and 8: 0 differing files. Theme 6: 42, every one layout 1** (the eleven sections x 3 widths, plus the header's `arch` 4 fold, the calendar's `arch` 2 fold and the footer's `page=2` render): layouts 2–4 and the video do not move.
- **Digest, live (`&live=1`, one side at a time), the same 1,296 renders a side: themes 0–5, 7 and 8: 0 differing files; theme 6: the same 42, all layout 1.**
- **Heights against the frames** (`fw` 1440 / 768 / 390, theme 6, layout 1; frame in brackets): header 614 / 750 / 750 (750; the desktop 614 is the standing 0.82 call, `layout-1.md`); bio 832.0 / 1213.0 / 1211.6 (832 / 1213 / 1211); media 1056.8 / 1398.7 / 1361.2 (1057 / 1398 / 1361); gallery 909.2 / 1428.8 / 1004.7 (909 / 1429 / 1005); pricing 1067.6 / 1479.3 / 2037.8 (1067 / 1479 / 2037); calendar 834.9 / 676.0 / 909.9 (835 / 676 / 910); form 686.9 / 897.5 / 1192.5 (687 / 898 / 1193); testimonials 730 at all three; **footer with the guest list 486.5 / 798.4 / 876.2 (486.59 / 798.47 / 876.27)**. **Short of the frame by the pager's seat, as accepted**: repertoire 994.8 / 994.9 / 1525.8 (1067 / 1067 / 1656; a pager only past twelve songs) and map 983.0 / 925.1 / 924.8 (983; a pager only past five gigs). **Footer without the guest list** (a page with no Enquiry Form address): 486.5 / **668.1** / 747.6, against 486.5 / 718.1 / 747.6 at `060f125` (session 2's `Shows` label took the 768 `Reviews` wrap out). Two numbers to correct: **session 6 wrote 717.6 for the no-list 768 footer, which reads 668.1 in all three no-list states (no `email`, an emptied `email`, an address with `guestButton` emptied)**, and **session 5 wrote the map's 390 height as unchanged (916.5); it is 924.8**: the sold-out pill narrows the first row's text column to 157.5 px and `Hidden Warehouse` sets two lines, so the row is 84.8 tall, which **is the frame's own** (row `1:12714`, 84.80, with the venue's 40-tall box), and the shortfall to the frame's 983 is now 58 px at 768 and 390 alike, the pager's seat.
- **The build:** `npm run build:standalone`, copied to the root `index.html` (16,299,739 bytes, +20,613 on the 16,279,126 QA tested) and `published.html` (unchanged, byte-identical), the deliberate separate step; CLAUDE.md's size line is updated.

**Open for the user (collected):** JP-220's three options; the assumed calls above; `pricing.unit`'s cap under `--upright`; the nine known cap failures; `eyebrow` / `countLabel` against Backline's round 3.

### Answers to the open calls (user, 2026-12-03)

Decided in the session that followed the close at `68f4de5`. **No code, seed or cap moved**, so `limits.mjs` was not re-run and the root `index.html` is unchanged.

1. **JP-220: keep the held pager.** By design (JP-172): the published page sizes every page to the tallest one. No cap on `songs.title`, no un-hold. The QA reply's answer stands: not a regression, 1066.9 at 768.
2. **The nine assumed calls are confirmed as written** (*Assumed calls*, 1 to 9, including JP-216 / JP-223 matching Backline's JP-180 / JP-186, the role staying `DJ · Live Act`, the hero's ring a plain disc at 1440, `guestEmailLabel`, the Book pill dropped while the guest list stands, the guest box's `--ph` 0.565, `tileNote` wrapping to three lines and the 390 `footNote` at 90 px).
3. **`pricing.unit`'s cap stays 11.** The `--upright` failure at 768 (9 measured upright, 12 without) is a judgement call between two ways to measure a turned card; the seed `/ event` fits both. A future cap change re-measures both ways.
4. **`eyebrow` and `countLabel` against Backline's round 3: one `FIELDS` entry per key, with a per-template seed, cap and `in`.** Neither branch is changed now; **whichever merges second folds the other template into the first's entry**. The collision, read off `data.js` here and on `backline-qa-round-3` at `0516c5b`: `eyebrow` in **bio, media, repertoire, map and pricing** (Backline's round 3 adds it to the calendar too; Paperback has none there) and `countLabel` in **media**. Each branch's entry is one template's (`in: { <Template>: [0], '*': [] }`) with its own `d` and `chars` (Paperback's `eyebrow` caps 14 / 39 / 17 / 12 / 26 and its `countLabel` 9; Backline's 19 / 26 / 36 / 39 / 34 and 18), so the merged entry needs `d`, `chars` and the label `l` ('Small heading' against 'Section label') per template, and `in` naming both. Check that `fieldSeed` and the `d` readers accept a per-template object before choosing the shape; the `INLINE_OFF` / ledger rows are keyed by template and stay separate.

**Still open** (not asked in this session): the nine known cap failures under `--check`, which are session 1's and none new.

### Merge with `main` (2026-12-03)

`origin/main` had gone ahead by Backline's round 3 (PR #94, merged) and Headliner's QA fixes, so the PR showed five conflicts: `CLAUDE.md`, `index.html`, `notes/bio.md`, `EncoreBuilder.jsx` and `data.js`. Resolved by merging `main` into this branch (no rebase: the branch was pushed). The call-4 shape was applied: **`eyebrow` (bio, media, repertoire, map, pricing) and `countLabel` (media) are one `FIELDS` entry each**, with `in: { Backline, Headliner, Paperback }`, a per-template `chars` and hint, and the shared label *Section label* (Paperback's own was *Small heading*; the entry has one `l`). The seeds were already the same words (`KM bio`, `Top tracks`, `Repertoire`, `Shows / coverage`, `Pricing`), so only `countLabel` needed an arm in `fieldSeed` (Paperback `featured`, Backline's `Featured`). Paperback keeps its own `vm.*` keys for these; it is not in `EYEBROWS`, which is Backline's and Headliner's numbered / dashed rows. Other joins: `sellsOut` names Paperback; `tiersSeed`, `priceUnitSeed`, `quotesSeed`, `footerLinksSeed`, `defSeed` (now a `DEFS_BY_THEME` table) and the form's field seed carry all three templates; the sold-out gig columns take Paperback's `city` 17 / `time` 11 and Headliner's `46` / `14`; `vm.mediaCue` and `vm.tierRest` read the three. Checked after the merge: `limits.mjs --themes=6,7,8 --seeds` 0 over, and a canvas digest of all nine themes against the pre-merge Paperback branch (theme 6) and against `origin/main` (the rest).

