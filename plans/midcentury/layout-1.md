# Midcentury layout 1 — section-by-section plan

This is the working checklist for bringing a **tenth template, Midcentury**, to the builder at **layout 1**, from the
Figma file *JustPay — Batch 2* (`ORILFywSzuadscu6RzskCW`), frames named **"Layout 1 · Midcentury Clay · … — Claude
Design 26 Nov"**. It runs one unit per session, clearing context between units; git and this file are the memory.
Written 2026-12-11 from a planning read of all three masters: a screenshot of every desktop section and of five narrow
ones (both narrow heroes, the 768 media, the 390 bio and footer), the full `get_metadata` of all three masters (every
text string at every width), `get_variable_defs` on the desktop master, `get_design_context` on the footer, and two
`use_figma` reads (every section's fill, padding and `explicitVariableModes`; the masters' modes; the hero's font
sizes at three widths). Nothing in `source/` has been touched.

**This is the pass Backline's, Headliner's, Paperback's and Lattice's layout 1 were** — the same file, the same eleven
categories, the same builder. It leans on [`../headliner/layout-1.md`](../headliner/layout-1.md) and
[`../backline/layout-1.md`](../backline/layout-1.md) for procedure and for everything the builder grew after Pop (caps,
ledgers, the sweep, the stage pattern), and on their QA plans for what QA made the frames' copy into. It does not
repeat them. What is written here is what differs:

1. **Same file, same HTML-to-Figma import** (`Section` / `Container` / `Link` / `Text` / `Icon` layers, no component
   sets, no `Theme=` variants): a section's twin is decided by composition and geometry. Variables are **bound by name**
   (`scheme/2/bg`, `scheme/8/bg`, `comp/tag/bg`, `grid/line`, …). **The masters carry explicit modes**
   (`2 · Scheme = Scheme 1`, `0 · Device = Desktop / Tablet / Mobile`, **`1 · Primitives = Midcentury Clay`**, and
   **`JP Typography = Retro`**, the last one another template's), **but no section does** (an empty
   `explicitVariableModes` on all 33 section nodes; the collections are a library's, so
   `getLocalVariableCollectionsAsync()` returns none and `getVariableCollectionByIdAsync` resolves them). So a section's
   scheme is read off the bound *names* and the node's own `fills` (Headliner's way), with Primitives in Midcentury
   Clay's own mode (Paperback's group-G rule); the `JP Typography = Retro` mode is a trap for any size read off a text
   style rather than the node.
2. **The look is mid-century modern / Bauhaus: flat, square, hairlined, and geometric.** A cream page (`#F2EADC`) with
   **two navy bands** (the map and the testimonials) and **one navy head strip** (the media's), every block drawn as a
   **grid of cells separated by 1 px `grid/line` (`#D9C4A8`) hairlines**, and decoration that is **pure flat geometry
   in five colours**: quarter-circles, arches, semicircles, circles, a 4 × 4 dot grid, two stacked diamonds, a
   triangle, target rings with a rust quadrant, and a four-colour stripe. **No tilt, no tape, no grain, no tear, no
   shadow, no radius** (the photographs are square too). It is **Headliner's flat square look** (group H) with
   **Lattice's cell grid** (group F), not Backline's or Paperback's collage.
3. **Faces: League Spartan Bold (display, upper-case by style) and Space Mono Regular and Italic (labels, body, UI).**
   Both are free Google Fonts, but **League Spartan is not loaded today** and **Space Mono is loaded at `wght@400;700`
   with no italic**, while the frame sets every label, field name and column head in *Space Mono Italic* (call 3).
4. **The 390 hero is a scaled drawing.** Its frame `208:41716` is 390 × 1111, but its real section is
   `208:41719`, **389.9 × 844.4**, inside a 513-wide, 1111-tall `Content` box: the 390 hero is the import of a
   **513-wide layout scaled by 0.760**. **Its numbers are already in 390 space** (read on the nodes: the bar is 57.8
   tall, not 76; the wordmark 18 where 768 and 1440 set 26; the location line 11 where they set 15; the chips 10 where
   they set 13; the name 41; the booking card's `2026` 26 — the import rounded each size), so they are read as they
   stand, and **the 390 hero's type is markedly smaller than any other 390 section's**. The bio's `Section` then sits at
   `y −266.53` inside its 1302 frame (1111 − 844.4 = 266.6), so the 390 page is continuous. **Measure `208:41719` and
   `208:41807`, never the 1111 / 1302 wrappers** (call 2).
5. **What QA reopened four times is the starting point here.** Every earlier Batch 2 template opened on "the standing
   copy removals hold" and **every one was reopened by QA** (JP-174 … JP-198, JP-199 … JP-212, JP-213 … JP-236,
   JP-237 … JP-249): the frames' labels, eyebrows, counters, resting states, header wordmark and links, town and act
   type, footer columns and guest list all came back as seeded fields. **Call 1 recommends that end state from the
   start**, and most of the keys it needs already exist (*The frame's copy, mapped*, below).
6. **Four cross-cutting tickets landed after Backline's plan** and a tenth template owes each its row: the **sticky
   nav** (the desktop bar per Figma and the pinned bar at every width: `plans/sticky-nav.md`, `notes/nav.md`), the
   **wide header photograph** (`plans/header-wide-photo.md`), the **keyboard** focus rings (`notes/nav.md`
   *Keyboard*, `notes/form.md`, `notes/repertoire.md`), and the header's **portrait sizes** on placeholder layouts
   2 and 3 (`notes/templates.md`, *The header's portrait sizes*).
7. **A new template owes** the character caps, the inline-edit ledger, the photo-edit ledger and the per-template `in`
   rows: *proofs*, run per section and again whole-page as session 12.

**Read first, every session:** [`CLAUDE.md`](../../CLAUDE.md), then this file, then
- [`../headliner/layout-1.md`](../headliner/layout-1.md) — *Session 0*, *Per-session procedure*, *Session 12*, *The
  end-of-pass sweep*, *Headliner's visual language*, and its **Conventions → Settled in session 0** and *Inherited and
  used*. **Headliner is the nearest relative** (flat, square, hairlined bands; Anton-scale heads fitted by an ems
  table; the 96 / 77 / 58 section insets this frame shares).
- [`../backline/layout-1.md`](../backline/layout-1.md) — the latest example of the whole shape, including what
  `grep -n -i "Backline"` finds in `data.js` (355 hits), `EncoreSection.jsx` (225), `EncoreBuilder.jsx` (112),
  `photos.js` (43), `index.css` (1) and eight scripts; its *Session 12 — the record* and *The sweep — the record*.
- The QA plans that turned frame copy into fields: [`../headliner/qa-fixes.md`](../headliner/qa-fixes.md),
  [`../backline/qa-fixes.md`](../backline/qa-fixes.md) and [`../backline/qa-round-3.md`](../backline/qa-round-3.md),
  [`../lattice/qa-fixes.md`](../lattice/qa-fixes.md), [`../paperback/qa-fixes.md`](../paperback/qa-fixes.md) and
  [`../paperback/qa-round-2.md`](../paperback/qa-round-2.md) — read the one whose key a section reuses.
- [`../CONVENTIONS.md`](../CONVENTIONS.md), groups **A, B, F, G and H** (I's rows on dashed rules, walking the
  artist's longest content, printing a seat's inks and the probe flags too).
- `notes/templates.md` (the Lattice, Headliner and Backline sections), the section's `notes/<section>.md`, and for the
  header session `plans/sticky-nav.md`, `plans/header-nav.md`, `plans/header-fit.md` and
  `plans/header-wide-photo.md`.

Then the memory notes `figma-frame-reading`, `verifying-the-published-tab`, `browser-tool-choice`, `load-figma-fonts`,
`digest-two-servers`, `ask-question-option-cap` and `handoff-prompt-on-finishing`. `SPEC.md` lives in git history:
`git show 8fa8ff4:SPEC.md`.

Branch: **`midcentury-layout-1`**, forked from `main` (fetch first: `fetch-before-ticket-work`).

## What the pass must deliver

1. **Every section works in the published tab under Midcentury** — every control CLAUDE.md lists under *`s.live` is
   false everywhere except the published tab*, the pinned bar and the keyboard rings included.
2. **Every section looks as close to its Figma frame as possible**, at 1440 (× 0.82 onto the 1180 canvas), 768 and 390.
3. **Midcentury's template card** on the picker — big preview and filmstrip thumbnail — is a live `HeaderV0`.
4. **The setup modal shows four Midcentury cards.** Card 1 is the fitted Hero; cards 2–4 only need to render, publish
   and read legibly in Midcentury's tokens, including its `OWN_BAR` desktop bar (every earlier template's rule).
5. **The other nine templates do not move.** `theme=0…8` digest to zero rows across every category and width.

## The Figma source

File `ORILFywSzuadscu6RzskCW` (*JustPay — Batch 2*), the page that holds the earlier Batch 2 frames. The Figma tools
need `create_session` first.

| Canvas | Frame | Node | Size |
|---|---|---|---|
| Desktop | Layout 1 · Midcentury Clay · Desktop — Claude Design 26 Nov | `208:35712` | 1440 × 9473.73 |
| Tablet | … · Tablet — … | `208:39598` | 768 × 12761.39 |
| Mobile | … · Mobile — … | `208:41715` | 390 × 14168 (its sections end at 14057.6; the 1111 hero frame holds an 844.4 section) |

- Desktop: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-35712&m=dev>
- Tablet: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-39598&m=dev>
- Mobile: <https://www.figma.com/design/ORILFywSzuadscu6RzskCW/JustPay---Batch-2?node-id=208-41715&m=dev>

**Each master's children are the eleven `Section`s directly** (no `Body`, no `Main Content`). `get_metadata` on a whole
master is ~125 KB and overflows the tool: it is saved to a file, and `jq -r '.[].text'` plus a small Python walk (strip
the trailing advice paragraph before parsing the mobile one) lists every section and text. Screenshot **per section
node**, `maxDimension` 1440 at desktop, then `curl` the short-lived URL in the next call. **At 390, screenshot and
measure `208:41719` (the hero's real section) and `208:41807` (the bio's), not their `…:margin` wrappers.**

## The sections

Session 0 first, then eleven sections in the page's order. **The page has exactly Retro's eleven categories in Retro's
order, and the masters pair 1:1 by order and by copy** (checked at planning: the same strings in the same order at all
three widths, but for the header's links and Book now, below). Heights are the section nodes'; the 390 hero and bio are
their real sections, not the frames.

| # | Cat | Desktop node | Size | Tablet node | Size | Mobile node | Size | Composition (from the pictures) · predicted twin | Status |
|---|---|---|---|---|---|---|---|---|---|
| 0 | *foundation* | `208:35712` | — | `208:39598` | — | `208:41715` | — | `THEMES[9]`, ramp, faces, photos, the flag, `midcenturyArt.jsx` || done 0012df7 |
| 1 | `header` | `208:35713` | 1440 × 900 | `208:39599` | 768 × 1024 | `208:41719` (in `208:41716`) | 389.9 × 844.4 (×0.760) | **Cream. A 76 bar** (a hairline under it): the **logo mark** (three flat shapes: a clay quarter-circle, a navy arch, a rust circle) + `KAI MERCER` (League Spartan, navy), **six inline links** centred at 1440 (`About · Top Tracks · Media · Repertoire · Shows · Pricing`, Space Mono 15, rust), a **rust-outlined `Book now →`**; at 768 the links go and a **burger stands right of Book now**; at 390 **the bar is the mark, the name and the burger alone** (no Book now). **Under it a hairlined 12-column grid** (inset 48.96 a side): a wide cell with `■ DJ · Live act · Manchester, UK` (rust square, Space Mono, rust) and **six square chips** (`Default` navy, `Sold out` rust, `New release` clay, `Archive` navy, `Live` pale blue, `All access` brown); shape cells (a rust quarter-circle; a navy quarter-circle; a 4 × 4 rust dot grid; a rust circle; a clay cell with a navy semicircle); the **photograph** in a tall right cell; a foot row: **a square avatar** + **`KAI MERCER` at 135 px** (League Spartan Bold, navy, one line at 1440, two at 768) and a **navy card `Booking` / `2026` / `Weddings · Clubs`**. 390 re-lays it as one column of cells (chips cell; a 2-column grid of the shapes and the photograph; avatar over the name; the booking card beside a clay cell) · **own tree `MidcenturyHero`** (no shared branch draws a cell grid of shapes) | done 017fd5d |
| 2 | `bio` | `208:35813` | 1440 × 769 | `208:39693` | 768 × 769 | `208:41807` (in `208:41806`) | 390 × 1568.8 | **Cream; one hairlined card of five cells**: `■ KM bio` (rust), **`READS THE ROOM.`** (League Spartan ~95, three lines at 1440, two at 390), a navy `001` chip + an outlined `Structure · Bio_01`; the **photograph** filling the middle cell; `About` (Space Mono Italic) + the paragraph (Space Mono 16 / 1.6); two shape cells (a rust **arch**, **two stacked diamonds** clay over navy). 390 stacks every cell · **own tree `MidcenturyBio`** | done 5070cb6 |
| 3 | `media` | `208:35847` | 1440 × 1056 | `208:39726` | 768 × 1552.2 | `208:41840` | 390 × 1617.4 | **A navy head strip** (196 tall at 1440) holding **`FIVE WORTH YOUR EAR`** (one line at 1440, two at 768 and 390, cream) and, right, `■ Top tracks` (clay) + `5 / 5 featured`; then **cream**: five hairlined rows (rust `01`, a square cover, the title in League Spartan 28 upper, the sub in Space Mono, the time, an **outlined square play**), **row 02 lit navy with a clay-filled play**; a rust-outlined `Soundcloud →`; right a **navy player card** (a clay disc overlapping the photo's top-left corner, the photo, `NIGHT RAIN`, `Kai Mercer`, three square transport buttons with a clay play, `02:28 ▬ 04:22` in clay over cream). 768 and 390: the player under the list and Soundcloud · **own tree `MidcenturyMedia`** (Headliner's list + player is the inventory) | done 5c72f18 |
| 4 | `gallery` | `208:35970` | 1440 × 863.6 | `208:39850` | 768 × 1331.9 | `208:41964` | 390 × 962.4 | **Cream.** Left: `■ Media` (the gallery's `kicker`), **`SEE US IN ACTION`** in two lines, **four accordion rows** (`GALLERY` open as a **navy bar** with an outlined `×` square; `YOUTUBE`, `INSTAGRAM`, `TIKTOK` cream with outlined `+` squares). Right: a navy-outlined `Back to beginning ←`, the italic credit `Kai Mercer · gallery`, the **viewer photograph** with two square arrows in its foot-right (navy `←`, clay `→`), and **a strip of seven thumbnails** · **Lime's *Photo viewer* inventory, own tree `MidcenturyGallery`** | done 0cbf1a6 |
| 5 | `repertoire` | `208:36040` | 1440 × 1067 | `208:39920` | 768 × 1067 | `208:42033` | 390 × 1733.1 | **Cream.** `■ Repertoire`, **`240 SONGS`** (~101), **two stacked diamonds** (clay over rust, their overlap a darker rust: read whether it is a blend or a third shape), a **rust-outlined search box** right; four square chips (`All` navy filled; `Weddings`, `Pubs`, `Birthdays` outlined); **two columns of six hairlined rows** (rust number, League Spartan title, an **outlined artist tag** right); a pager of square buttons (`← 1 2 3 … 20 →`, `1` navy). 390: **one column of twelve** (the texts run 01…12 in order) · **own tree `MidcenturyRepertoire`** | done 3a90e13 |
| 6 | `map` | `208:36167` | 1440 × 985.3 | `208:40051` | 768 × 1509.2 | `208:42166` | 390 × 1395 | **Navy band.** `■ Shows / coverage` (clay), **`MANCHESTER`** at ~135 (cream), a **clay `120 mile radius` tag** right; left **a clay card** with **target rings** (two solid, two dashed, a crosshair, **a rust quadrant**, a navy square centre) over a cream foot `BASED IN MANCHESTER` + `120 mi standard · further on request`; right `Upcoming gigs` / `05 of 12`, **five cream rows** with **coloured date blocks** (clay, rust, navy, brown, navy: `Jul 12`), the venue in League Spartan, `Manchester · 22:00`, a **rust `Sold out` tag** or an outlined `Tickets`; a pager (outlined `←`, `1` clay-filled `2 3`, a clay-filled `→`) · **own tree `MidcenturyMap`** (Headliner's / Backline's rings card + gig list) || done e5ef7ff |
| 7 | `pricing` | `208:36282` | 1440 × 1116.6 | `208:40167` | 768 × 2112.5 | `208:42282` | 390 × 2203 | **Cream.** `■ Pricing`, a three-line head `CHOOSE THE SET THAT'S RIGHT FOR YOUR NIGHT`, a **segmented `Solo / Trio / Band`** right (`Solo` navy); **three cards in one hairlined grid**, each a **coloured head** (navy / rust / clay) holding the plan name (Space Mono), **a shape** (a clay circle / a cream semicircle / a navy triangle) and the **price** (League Spartan ~76, cream / cream / navy), over a cream body: the blurb + a grey `/ event`, four or five hairlined features led by **square bullets** (navy / rust / navy), a **filled `Book this set →`** (navy / rust / navy); an italic foot `Prices may vary by date, location and length of set.` 768 and 390: the cards stacked · **own tree `MidcenturyPricing`** | done 4278b0a |
| 8 | `calendar` | `208:36416` | 1440 × 835 | `208:40304` | 768 × 835 | `208:42419` | 390 × 681 | **Cream; one hairlined card**: left the **month** (`JUNE 2025` in League Spartan between two outlined arrow squares; italic `Sun…Sat`; a hairlined day grid; **`12` picked as a rust-filled cell**); **a navy panel with a clay circle**; **a cream panel with a 4 × 4 navy dot grid and a rust semicircle at its foot**; a foot row `Enquiry for Thursday, June 12 at 9:00pm` + a **rust `Continue →`**. **No eyebrow and no heading** (the month is the head). **At 768 the dot panel is not drawn** (the month cell 8 columns, the navy panel 4) **and at 390 neither panel is** (the month cell and the foot row only, with no rule between them) · **own tree `MidcenturyCalendar`** | done 2ee8f5d |
| 9 | `form` | `208:36578` | 1440 × 739.5 | `208:40443` | 768 × 1078.5 | `208:42551` | 390 × 1339.5 | **Cream; one hairlined card of two cells**: a **navy panel** (a square avatar + `Kai Mercer` / `DJ · Live band`; **`LET'S MAKE YOUR NIGHT UNFORGETTABLE.`** with the last word clay and the `.` cream; three promises led by clay squares; a rust semicircle at its foot) beside a **cream form**: italic labels, **2 px rust-outlined boxes** (`Name`, `Email`, `Event date`, `Guests`), five square event-type chips (`Wedding` navy), `Message`, a **rust `Book now →`** · **own tree `MidcenturyForm`** | done c14b0e8 |
| 10 | `testimonials` | `208:36656` | 1440 × 730 | `208:40519` | 768 × 730 | `208:42631` | 390 × 730 | **Navy band, 730 at every width.** `■ Reviewed 6 days ago` (clay: the review's `when`), the quote centred at ~76 cream upper with **the last word clay and a cream `.`**, two square tags (`Hannah L.` rust, `Private host` clay), **two square arrows at the edges** (cream-outlined `←`, clay-filled `→`); **a four-colour stripe at the foot** (14 tall at 1440: navy 480 · clay 240 · rust 600 · pale blue 120; at 768 two rows of two, 384 × 7 each; **not drawn at 390**) · **own tree `MidcenturyTestimonials`** | done 7b53022 |
| 11 | `footer` | `208:36681` | 1440 × 411.75 | `208:40544` | 768 × 752.1 | `208:42651` | 390 × 983 | **Cream; one hairlined 12-column grid** (read in full: `get_design_context`): **three link columns** `About` / `Connect` / `Region` (Space Mono Italic 15 navy heads; Space Mono 15 rust links on a 14 gap: `The Story · Repertoire · Pricing · FAQ`, `Instagram · Soundcloud · TikTok · YouTube`, `Manchester · North West · 120 mi radius`); **a guest-list cell** (`Join the guest list` italic, a 2 px rust-outlined `Your email *` box, a rust text link `Subscribe →`); **the logo mark + `KAI MERCER`** (League Spartan 40, two lines, right); a foot row `© 2026 Kai Mercer` · `A JustPay product` (Space Mono 13, rust). 390 stacks the cells · **own tree `MidcenturyFooter`** | done b2363f5 |
| — | `video` | *none* | — | — | — | — | — | not on this page: it takes session 0's tokens and nothing else (the frames draw it at layouts 2 and 4 only) | — |

**The ground sequence**, read off each section node's own `fills` at all three widths: **cream `#F2EADC`** everywhere
but **the map and the testimonials, navy `#1E3348`**; the media's head strip is its first child's navy fill. Every
seam is **straight** (no tear, arc or wave). The cards (bio, pricing, calendar, form, footer) are **hairlined cells on
the cream page**, not cards on another scheme: a cell's ground is a nested node (`s.onScheme[n]`), the section's seat
is the page's. **The section insets are Headliner's**: top and foot **96 / 77 / 58** (1440 / 768 / 390) on every
section but the hero (0 top, 48 foot at 1440 and 768) and the footer (48 / 64, 48 / 51, 48 / 38); the media's head strip
starts at 0. **Re-measure every ground and height from the frame; these are reads of the pictures and one `fills`
walk.**

**Re-measure from the Midcentury frame; never reuse a twin's block sizes.** A section whose composition turns out to
differ from its prediction is the exception: **stop, and record it under *Conventions* before writing code.** Expect
**own-tree for every section**, as Lattice's, Paperback's, Headliner's and Backline's all came back.

## The tokens read at planning time

`get_variable_defs` on the desktop master (`208:35712`) and `get_design_context` on the footer (`208:36681`). **The
bound set is node-dependent and answers wrongly at least once**: the master answers `sem/bg` **rust `#D2541E`**, which
no section paints (every one is cream or navy by its own `fills`), and the footer uses `sem/bg` as an *ink* (`© 2026 …`)
and `comp/tag/bg` for its links.

- **Faces.** Display **League Spartan Bold 700**, upper-case, tracked **+0.5 %** (`ls0.5`: `0.2px` at 40), line-height
  0.80–1.00 by size (`135 · 80.2`, `101 · 87.8`, `95 · 90 / 88`, `76 · 85`, `72 · 88`, `52 · 90`, `46 · 92`, `40 · 90`,
  `28 · 95`, `24 · 100`). Labels and body **Space Mono 400**, Regular and **Italic**, tracked **−3 %** (`ls-3`:
  `-0.45px` at 15), line-height 1.25 (labels) and 1.6 (body). `font/label` = `font/body` = Space Mono.
- **Ramp** (desktop, the master's answer; measure each head per section): `step/135`, `121`, `106`, `101`, `95`, `78`,
  `76`, `72`, `52` (`display-sm`), `46`, `44`, `40`, `32`, `30`, `list 28`, `title 26`, `step/24`, `body-lg 20`,
  `body-md 16`, `step/15`, `eyebrow 14`, `step/13`. `border/hairline 1`, `border/fine 1.5`, **`border/thin 2`** (the
  form's, the search box's and the footer box's rust outlines), `radius/full 999` (bound, **not seen on any box**: the
  dots and circles are shapes). Narrow ramps are read per node. **The hero's sizes, read on the nodes** (1440 / 768 /
  390): the name 135 / 84 / 41, the wordmark 26 / 26 / 18, the location line 15 / 15 / 11, the chips 13 / 13 / 10,
  `Booking` 14 / 14 / 11, `2026` 52 / 32 / 26.
- **Palette** (named tokens; confirm per section): **cream** `scheme/2/bg #F2EADC` with **navy** ink
  `scheme/2/text2 #1E3348`; **navy** `scheme/8/bg #1E3348` with cream `scheme/3/text2 #F2EADC`; a lighter navy
  `scheme/3/box1 #2B4967`; **clay** `scheme/4/bg #DDA28C` (`sem/tag/2/bg`, `sem/tag/3/bg`) with ink `#15263A` and a
  darker clay `scheme/4/box3 #CD7858`; **rust** `scheme/5/bg #D2541E` (`comp/tag/bg`, `sem/active/bg`,
  `sem/inactive/bg`, `sem/state/inactive/border`) with white `#FFFFFF`; **brown** `scheme/6/bg #6E4A2E`; **pale blue**
  `scheme/7/bg #A7BFCB`; the **hairline** `grid/line #D9C4A8`; a card cream `comp/card/bg #FBF6EC`; the placeholder
  `color/neutral/550 #757575`. **The tags**: `Default` navy, `Sold out` rust, `New release` clay, `Archive` navy, `Live`
  pale blue, `All access` brown (six seats, two the same navy).
- **Casing.** League Spartan is upper-cased **by its text style** (`… · upper`) over mixed-case source text
  (`Kai Mercer`, `Reads the room.`); Space Mono is as typed. So `casing: 'title'` and a per-site
  `textTransform: 'uppercase'` on every display site (call 4).

## The decisions this plan hands over

Each is settled by the user at the head of the session that needs it, with the plan's recommendation as the default,
and written back here as *settled: …*. (`AskUserQuestion` takes four options a question and four questions a call:
split by lever.) **Session 0 opens on calls 1 to 4 and 6; call 5 at its art step; calls 7 and 8 at their sections.**

### 1. The frame's copy: drawn as seeded fields from the start, or the standing removals first?  *(session 0 opens on this)*

Every earlier Batch 2 template took "the standing removals hold" at session 0, and QA reopened every one, ending at the
same rule: **a frame text is a seeded, uncased field, read at that template's layout 1 alone, not drawn when emptied;
a number that changes is computed; the frames' resting states (a cued track, a lit tab, a sold-out gig) act only on
seeded content**. The exceptions QA settled stand: **Book Now kept at 390** (the 390 frame draws none), **one nav link
a section** (nine, where the frame draws six), and **`Shows`** for the map's link in bar, menu and footer.

- **A (recommended): the post-QA rule from the start.** Every text in *The frame's copy, mapped* (below) is drawn, each
  through the key named there. Each section session then writes its `in` rows, caps, `INLINE_OFF` rows and focus rules
  for those keys as it goes, which is what QA's rounds did after the fact.
- **B: the standing removals first**, as the four earlier passes did; QA then reopens what it reports. Cheaper per
  section, and it repeats four QA rounds.
- **C: by item.** The user names the items.

*settled (2026-12-11, user call): **A**, the post-QA rule from the start. Every text in* The frame's copy, mapped *is drawn
through its key, seeded, uncased, read at layout 1 alone, dropped when emptied; Book Now kept at 390, one nav link a section,
`Shows` for the map.*

### 2. The hero's height, and the 390 hero's scale

The frame's hero is **900 / 1024 / 844.4** (1440 / 768 / 390), the 76 bar included. The 390 one is **the 513-wide
layout scaled by 0.760** (*The Figma source*, item 4 in the head).

- **Height, A (recommended):** `vm.heroH` is **1024 at 768 and 844.4 at 390** behind `midcentury`, desktop at its frame
  aspect (900 × 0.82 = **738 on the canvas**, Headliner's number), so the picker's aspect, the setup cards and the other
  nine stay byte-identical. **B:** the frame's height at every canvas, the picker following it for this template alone.
- **The 390 scale, A (recommended): draw the 390 frame as it stands** — the ordinary stage pattern at 390, the frame's
  own numbers in (a 57.8 bar, an 18 wordmark, 10–11 px labels, a 41 name): the frame is the spec, however it was made.
  **B: re-lay the 390 hero at the 513 layout's sizes** (a 76 bar, 13–15 px labels, the cells re-flowed and taller),
  which is our design, not the frame's, and matches the other 390 sections' type. Either way **the pinned bar at 390**
  (`StuckBar`) must agree with the hero's bar height or say why not.

*settled (2026-12-11, user call): height **A** (`vm.heroH` 1024 at 768 and 844.4 at 390 behind `midcentury`; desktop at its
aspect, 738 on the canvas; section 1 writes it) and the 390 scale **A** (the 390 frame drawn as it stands, its own numbers).*

### 3. The faces: League Spartan, and Space Mono's italic

Both are free Google Fonts (`load-figma-fonts`: load the frame's face, never stand one in).

- **League Spartan, A (recommended):** a new combined entry `family=League+Spartan:wght@700` in `index.html` **and**
  `preview.html` (`published.html` loads none; the cloned head carries it), and an ems table from
  `WEIGHT=700 node scripts/ems-table.mjs` for every fitted head (`header-fit.md`; Headliner's `antonEms`, Paperback's
  `bricolageEms`). Measure a **`faceK`** against `absoluteRenderBounds` on a handful of strings (expected 1: it is the
  frame's own face).
- **Space Mono Italic.** The loaded entry is `Space+Mono:wght@400;700` (Retro's and Pop's mono); the frame sets every
  label, field name, column head and day name in its **Italic**. **A real italic would change any existing site that
  sets `fontStyle: 'italic'` on Space Mono today (Blink synthesises one now), and a monospaced face keeps its advances,
  so the zero-row digest would not see it.** Session 0 greps every `italic` site that resolves to `s.mono` or names
  Space Mono under themes 0–8 first.
  - **A (recommended if the grep finds any): an alias family, `Space Mono Midcentury`**, `@font-face` rules in
    `index.css` declaring **both its Regular (`font-style: normal`) and its Italic (`font-style: italic`)** from the files
    Google serves (`Fraunces Headliner`'s and `Archivo Backline`'s shape; a family holding only an italic face would set
    upright copy in italic), with **no change to the existing `<link>`**, so no other template meets a real italic.
  - **B (if the grep finds none): a second entry, `family=Space+Mono:ital,wght@1,400`**, and a pixel check of one Retro
    and one Pop italic-free page to prove it.

*settled (2026-12-11, user calls): League Spartan **A** (a Google Fonts entry `League+Spartan:wght@700` in `index.html` and
`preview.html`, an ems table, a measured `faceK`). Space Mono Italic **B**: the grep found **no italic of any kind** in `src/`
outside `components/ui` (no `fontStyle` / `font-style: italic`, no `<em>` / `<i>` / `<cite>` / `<address>` / `<var>` /
`<dfn>`; the inline editor's textarea copies a computed `fontStyle`, which is upright on every template 0–8), so the italic
is loaded beside the upright faces and a Retro and a Pop page are pixel-checked.*

### 4. Casing

**A (recommended):** `casing: 'title'`, `textTransform: 'uppercase'` per display site (League Spartan), Space Mono as
typed; a stored `Kai Mercer` renders `KAI MERCER` in the heads and `Kai Mercer` in the mono lines, as the frame does.
**B:** `casing: 'upper'`, which would also upper-case the Space Mono copy the frame sets mixed.

*settled (2026-12-11, user call): **A**, `casing: 'title'` and a per-site `textTransform: 'uppercase'` on League Spartan.*

### 5. The art

Everything is flat geometry in the palette: no raster but the photographs.

- **A (recommended): `midcenturyArt.jsx`**, pure SVG functions (no hook, no library; `headlinerArt.jsx`'s shape): the
  logo mark (quarter-circle, arch, circle, its colours seated), the quarter-circles, arch, semicircles, circle, the 4 ×
  4 dot grid, the two diamonds (read whether the overlap is a blend or a third shape), the triangle, the target rings
  with their quadrant and centre square, and the four-colour stripe. Read each off its `Icon` / `Shapes` node (the
  footer's mark is `208:36730`, a 120 × 40 SVG asset) and draw it in palette colours, so a scheme can recolour it.
- **The hairline grid is CSS, not art**: the frame builds it the CSS way already — a grid whose ground is
  `grid/line`, `gap: 1px`, each cell painting cream (the footer's design context shows it). 1 px is unscaled on the
  canvas (group H's row): measure in frame px.
- **B: export the frame's SVG assets** as they are: exact, but fixed colours and more bytes.

### 6. The template's name and the flag

The frames are *Midcentury Clay*. Earlier folders took the frame name's first word (*Paperback Playful*, *Headliner
Structured*, *Backline Evolved*). **Recommended: `Midcentury`** — `THEMES[9].name`, `plans/midcentury/`, the flag
`s.midcentury`, the functions `Midcentury*`, the picker's `sub` *League Spartan · clay & navy*. **Alternative:
`Clay`** (shorter; the folder, flag and functions follow). Then **the name inventory**:
`grep -n -i "backline" source/src/builder/*.js* source/src/index.css` and `grep -l -i "backline" source/scripts/*.mjs`
are the places a tenth template needs a row or falls through; `specAt` gives a template with no row **Pop's**, and an
`in` object that names neither it nor `'*'` *reads* the field; `INLINE_OFF` / `PHOTO_OFF` have no fallback. Write the
list under *Settled in session 0*.

*settled (2026-12-11, user call): **`Midcentury`** — `THEMES[9].name`, flag `s.midcentury`, `Midcentury*`, `plans/midcentury/`,
sub *League Spartan · clay & navy*.*

### 7. Photography  *(session 0's step 6)*

The frames' photographs are **one man with an acoustic guitar, on stage, in a studio armchair and on a sofa**:
**a tenth shoot**. Count at planning (to confirm on the image fills): the hero (on stage), the avatar and the bio
(armchair), five track covers (one picture for 01 / 03 / 04 / 05, another for 02, as the screenshots show: read the
hashes), the player (sofa), the viewer and seven thumbnails (seven pictures), the form's avatar. Seed them as
`SEEDS.Midcentury` in `photos.js` (the only module that imports `src/builder/photos/`), JPEG-compressed at Headliner's
or Backline's settings (Headliner's eleven: 470,005 bytes; Backline's sixteen: 542,077), **budget the set before adding
it and say what the build grew by** (the root `index.html` is 16,379,723 bytes). Read each fill's `scaleMode` before
its `imageTransform` (group A).

### 8. Three texts with no key yet  *(asked at their sections: 1, 11)*

The rest of the frame's copy maps onto keys QA built (*The frame's copy, mapped*); these three do not.

- **The hero's booking card** (`Booking` / `2026` / `Weddings · Clubs`, section 1). Paperback seeds two of the words
  already (`BOOKING_NOTE_PAPERBACK` `Booking 2026`, `BADGE_PAPERBACK` `Now booking · Weddings · Clubs`), and
  Headliner's hero numeral is `badgeText` seeded `26` (JP-212). **A field's label `l` is one string for every template**
  (no `FIELDS` row varies it; only `hint` takes a per-template object), so reusing `bookingNote` (*Script note*) or
  `brandTag` (*Small line beside your name*) would mislabel the panel. **Recommended:** `badgeText` for `2026` (its
  label *Corner badge text* is generic; Visible / Hidden through `badgeMode`, Headliner's precedent), and **two new
  Midcentury-only fields** for `Booking` and `Weddings · Clubs` (e.g. `cardKicker` / `cardFoot`, labelled for the card),
  each with a `[0]` row; **alternative:** reuse the Paperback keys and teach `l` a per-template object, as `hint` reads.
  *Settled (2026-12-11, user call, section 1): **the recommendation.** `2026` is `badgeText` (seeded `HERO_YEAR_MIDCENTURY`
  in `sectionVm` and `fieldSeed`, Visible / Hidden through `badgeMode`, no spin), and `Booking` / `Weddings · Clubs` are
  `cardKicker` (*Booking card, top line*) and `cardFoot` (*Booking card, bottom line*), `in: { Midcentury: [0], '*': [] }`,
  seeded from `CARD_MIDCENTURY`, uncased, not drawn when emptied.*
- **The footer's `Region` column** (`Manchester · North West · 120 mi radius`, section 11). **Recommended:** a
  heading field and a comma list field, Midcentury's alone (`regionLabel` / `region`), seeded with the frame's words;
  **alternative:** derived from the town and the map's radius (`North West` cannot be derived, so it would be dropped).
  *Settled (2026-12-14, user call, section 11): **the recommendation**, with the lines one per line rather than comma-separated
  (a region line such as `Leeds, York` keeps its comma): `regionLabel` (*Third column heading*) and `region` (*Region lines*, `list: '\n'`),
  `in: { Midcentury: [0], '*': [] }`, seeded from `REGION_MIDCENTURY`, uncased, each not drawn when emptied.*
- **Pricing's foot line** (`Prices may vary by date, location and length of set.`, section 7): look for an existing
  small-print key first (Backline's pricing drew one); else a seeded field.

## The frame's copy, mapped

Call 1 A's work list: each frame text, the key it reads, and the template whose QA built it. **Re-read each `FIELDS`
row before using it** (label, `in`, seed, caps): a reused key gets a `Midcentury: [0]` `in` row, a Midcentury cap, and
its seed through the resolver `sectionVm` **and** `fieldSeed` share where the frame's words differ.

| Section | Frame text | Key (precedent) |
|---|---|---|
| header | `KAI MERCER` wordmark, six links, `Book now` | the name; `vm.barLinks` / `vm.navLinks`; `cta1` (Backline / Headliner / Lattice / Paperback bars) |
| header | `DJ · Live act · Manchester, UK` | `kicker` + `location`, a `[0]` row each (JP-176, JP-202, JP-232, JP-239); the seed is `kickerSeed`'s `DJ · Live act` (Paperback's spelling, JP-228) |
| header | the six chips | `tags` on `vm.tagChips`; the frame's labels are Backline's frame's (`Default / Sold out / New release / Archive / Live / All access`): read how Backline seeded them |
| header | the avatar | `avatar` (Backline's, JP-175) |
| header | `Booking` / `2026` / `Weddings · Clubs` | call 8 (`badgeText` for `2026`; two new fields) |
| bio | `KM bio` | `eyebrow` (`EYEBROWS`, the initials' seed) |
| bio | `001` · `Structure · Bio_01` | `refNo` / `refNote` (Backline's and Headliner's) |
| bio | `About` + paragraph | the bio's existing `aboutLabel`-family and body (check which key layout 1 prints) |
| media | `Top tracks`, `5 / 5 featured` | `eyebrow`, `countLabel` (the numbers are the tracks drawn, JP-198 · JP-205) |
| media | row 02 lit, `Night Rain` in the player | `mediaCue` (Backline's / Headliner's resting state) |
| gallery | `Media`, `Back to beginning`, `Kai Mercer · gallery` | `kicker`, `backLabel`, `railLabel` (the credit, as Lattice's and Paperback's) |
| repertoire | `Repertoire`, `Search songs or artists…` | `eyebrow`; the search placeholder (a literal by CLAUDE.md's list: check) |
| map | `Shows / coverage`, `120 mile radius`, `Based in Manchester`, `120 mi standard · further on request`, `05 of 12`, `Sold out`, `Tickets` | `eyebrow`; `vm.mapRadius`; the travel line's existing keys (`notes/map.md`); `soldLabel` and `gigSoldOut`'s first sample gig; the count computed |
| pricing | `Pricing`, the head, `Solo` lit, `/ event`, `Book this set`, the foot line | `eyebrow`, `heading`, `tierRest`, `unit` (Lattice's `/ event` seed), the plan button's seed, call 8 |
| calendar | `June 2025`, the picked `12`, `Enquiry for …`, `Continue` | computed; the calendar's own prompt and button seeds (`notes/calendar.md`) |
| form | `Kai Mercer` / `DJ · Live band`, the head, the promises, labels and placeholders (`DD / MM / YYYY`, `Approx.`) | derived credit (`identity`); `heading`; the promise rows; Lattice's placeholder seeds |
| testimonials | `Reviewed 6 days ago`, `Hannah L.`, `Private host` | the review's `when`, `who`, `role` columns (Lattice and Headliner draw `when`) |
| footer | `About` / `Connect` heads, links, socials | `exploreLabel`, `socialLabel`, `links`, `socials` (JP-189, JP-210) |
| footer | `Join the guest list`, `Your email *`, `Subscribe` | Backline's and Headliner's family: `guestLabel`, `guestPlaceholder`, `guestCta` (JP-190, JP-211) |
| footer | `Region` + three lines | call 8 |
| footer | `© 2026 Kai Mercer`, `A JustPay product` | `copyrightOf()`; the literal |

## Session 0 — the foundation

This session touches no section's layout code. Its job is to make every later session decoration and measurement.
**Headliner's *Session 0*, items 1 to 9, with `THEMES[9]`, theme index 9 and these differences:**

1. **Tokens and seats.** No section carries a mode, so **read each section's scheme off the bound names and the node's
   own `fills`** (group H's first row), resolving the library collections through a bound variable
   (`getVariableCollectionByIdAsync`) with Primitives in `Midcentury Clay`. **Scheme 1 was never read at planning, and
   Scheme 3's ground is unknown** (only its `box1` and `text2` were bound): read both. Write the palette, the ramp at
   three widths and the literals no variable holds under *Conventions*.
2. **`THEMES[9]`**, appended (`st.theme` is an index: **never reorder**): `display` League Spartan, `label` / `ui` /
   `body` Space Mono (and the italic, call 3), `casing` (call 4), `dls` (+0.5 % display, −3 % mono), `radius 0`,
   `btnR 0`, `bw 1`, `palette`, `tags` (the six seats), `sem`, `schemes`, `SCHEMES_OF.Midcentury` (rows 0–3 identical;
   the map and testimonials on navy, the rest on cream) and `pageGround` cream. **How the theme's own palette (its
   Scheme 1 in `THEMES`' numbering) maps to Figma's numbering is session 0's decision**: the page's cream is Figma's
   `scheme/2`, navy `scheme/8`, clay `4`, rust `5`, brown `6`, pale blue `7`, and Figma's Schemes 1 and 3 are unread;
   write the mapping down so `s.onScheme[n]` reads one numbering.
3. **The ramp** (`RAMP` / `THEME_RAMP`, layered; `preview.jsx`'s `Z`): every other template's stays byte-identical.
4. **Fonts** (call 3), `faceK`, and the League Spartan ems table.
5. **The flag and the name inventory** (call 6): `headerFamily` → a `midcentury` family of four (`HEADER_COUNT`,
   `HEADER_NAMES`), `IDENTITY_CHARS`, `FIELDS[].in`, `chars` / `count` / `num` (**seed Midcentury's from Headliner's,
   not Pop's**, until each section measures: a bold, wide display in square frames is Headliner's case; write that
   choice down), `FOCUS`, `INLINE_OFF` (`Midcentury.0.…`), `PHOTO_OFF`, `EYEBROWS.Midcentury` (**unnumbered**,
   Headliner's shape: bio, media, gallery, repertoire, map, pricing; the calendar draws none, the testimonials' line is
   `when`), `themedNavLabel` (`Shows`), `kickerSeed` (`DJ · Live act`), `OWN_BAR.Midcentury` (layouts 2–4's desktop
   bar, `plans/sticky-nav.md`), and the nav-fit function for layout 1 (`midcenturyNavFit`, `backlineNavFit`'s shape;
   section 1 writes its numbers).
6. **Photography** (call 7) and **the art** (call 5).
7. **The tooling accepts a tenth theme — check, do not assume:** `digest.mjs`, `focus-probe.mjs`, `inline-probe.mjs`,
   `limits.mjs` (`--themes=`, `FLOOR_AT`), `photo-aspect.mjs`, `photo-probe.mjs`, `reach.mjs`, and `build-digest.mjs` /
   `shots.mjs` / `page-check.mjs`. Fix what hard-codes nine in one commit named for the scripts; prove each runs once
   at `theme=9`.
8. **The template card** (`TemplatePreview`, the filmstrip): the picker offers ten templates; check its grid with ten
   entries, and whether the hero needs `fit` (Headliner and Backline pass it).
9. **`pageGroundOf()`** cream; the published `documentElement` and the preview's scroller follow.

**Verification for session 0:** Headliner's, with themes **0–8** as the exit criterion (zero rows, `.seal-spin`
skipped), the eleven Midcentury sections screenshotted at `theme=9` before and after (the pass's "before" pictures),
and the builder opening with ten templates, picking Midcentury without a throw, every section rendering at three widths.

## The header, and the four cards

Section 1 follows calls 1, 2 and 8. Whichever way they go:

- **The bar is the frame's at desktop** (the sticky-nav ticket's rule for layout 1 of every template): mark, wordmark,
  the links (call 1: nine, `Shows`), the outlined `Book now →`; **the burger takes over where the links do not fit**,
  by `midcenturyNavFit` (arithmetic in `data.js`, carried as `vm.navBar` / the template's own key), **on the right
  after Book now** at 768 and 390, its open menu's X on the right too (Backline's, Headliner's, Lattice's and
  Paperback's call). Book now stays at 390 (call 1). The menu opens in flow (`MenuPanel`), and **the pinned bar**
  (`StuckBar`, `vm.stuck`, `vm.stickTop`) gets a Midcentury arm at every width: the bar's ground, hairline and height
  are this frame's.
- **Keyboard:** the burger and the menu's X are named buttons, the open menu's links take `.hv-menu` (`--menuInk`), and
  every pressable span `.hv-focus` (`--hvRing`); the canvas keeps no tab stop.
- **The name is one line at 1440 and two at 768** (`KAI MERCER` at 135): it follows the artist's name at any length
  (`header-fit.md`: a 50 % floor, then a cap) with the League Spartan table, `vm.titleWordEms`.
- **The photograph is a cell, not the hero's ground**, so **it does not strip past 1440** (`header-wide-photo.md`,
  Phase 0: only full-bleed layout-1 photographs take `WideBackdrop`). Confirm at a 1920 window, and write it down.
- **The chips** print `vm.tagChips` on six seats; **the badge** is the booking card's `2026` (call 8: Visible / Hidden,
  no spin); **the avatar** is `avatar` at its cell's square.
- **The four setup cards** (2–4): render, publish and read legibly in Midcentury's tokens, with the `OWN_BAR` desktop
  bar; the header's portrait on placeholder layouts 2 and 3 is **144 / 144 / 140** (`notes/templates.md`).

## Midcentury's visual language

What every section session may use, so the sections agree:

- **Square and flat.** `border-radius: 0` on every box, button, field, chip, card, photo and tile; round only in the
  art (circles, arches, semicircles, dots, rings). **No shadow, no gradient, no blur, no grain, no tilt** (confirm each
  section's `effects` are empty).
- **The cell grid.** Cards are 12-column grids of cells split by **1 px `grid/line` hairlines** (`gap: 1px` on a line
  ground); rows of lists (media, repertoire, pricing features, map gigs) are hairlined too. Outlines on controls are
  **2 px** (`border/thin`): rust for inputs and the bar's Book now, navy for arrows, chips and pager squares.
- **Two faces, two jobs.** League Spartan Bold upper-case for every head, title, price and the wordmark; Space Mono
  for everything else, **Italic for labels** (`About`, field names, column heads, day names, the gallery credit, the
  pricing foot).
- **The `■` eyebrow**: a small square in the eyebrow's colour (rust on cream, clay on navy) before Space Mono 14.
- **Five colours, used as blocks**: cream ground, navy ink and bands, rust for action (Book now, Continue, the picked
  day, `Sold out`), clay for accents (the lit play, the next arrow, the radius tag), and brown / pale blue only in the
  chips, date blocks and stripe.
- **Square buttons in two inks**: outlined (2 px, ink on ground) and filled (navy, rust or clay); arrows are thin
  line arrows.
- **Art is flat shapes** (call 5): never words.

## Per-session procedure

Headliner's, verbatim — [`../headliner/layout-1.md`](../headliner/layout-1.md) *Per-session procedure* (which is
Paperback's, Lattice's and Lime's) — with `s.headliner` read as `s.midcentury`, `theme=7` as `theme=9`, and these
changes:

1. Read the files above, the section's row in *The frame's copy, mapped*, and the `FIELDS` rows it names.
2. `get_metadata` on **the section's three nodes** (at 390 the real section, not the `…:margin` wrapper); screenshot
   each; run `get_design_context` (load `figma-design-to-code` first) and `get_variable_defs` on all three, and read
   the doubtful fills off the nodes (`use_figma`, load `figma-use` first). Write the verdict under *Seen at planning
   time* before code.
3. Implement in a `Midcentury*` tree *after* the section's hooks and seam (the hero, bio and footer at the head, since
   `Hero`, `Bio` and `Footer` own no hook; **`MidcenturyFooter` holds the guest list's state itself**, as
   `HeadlinerFooter` and `BacklineFooter` do), the **stage pattern** (`MIDCENTURY_<CAT>` table, `containerType: inline-size`, `u(v)` in `cqw`, the frame's
   numbers at all three widths, insets in a child, `vm.pad = '0px <surplus>'`); set the keyboard rings' custom
   properties on every live control.
4. **Verify**: the preview harness at `theme=9` (`preview.html?cat=…&arch=0&theme=9&w=desktop|tablet|mobile`), numbers
   by `getBoundingClientRect()`, `&live=1` with every control in its active, idle and refused states, the artist's
   longest content (group I), and **the probe recipe** (group H's last-but-two row: `reach.mjs 9`, `limits.mjs <cat>
   --themes=9 --designs=0` then `--check` and `--seeds`, the three probes with `--cat <cat> --width 1440,768`, the
   two-server digest, themes **0–8** zero rows).
5. Commit with the section named in the subject; set the row's Status to `done <sha>`; add what the next unit needs to
   *Conventions*; commit that.
6. **Stop and hand off** (`handoff-prompt-on-finishing`).

Do **not** refresh the root `index.html` per section.

## Session 12 — the proofs

Headliner's and Backline's session 12, on the whole page at theme 9, layout 1, one probe at a time, each its own commit:
`reach.mjs 9`; `limits.mjs --themes=9 --designs=0` with each section's recorded flags, `--check`, `--seeds`; a count of
the specs that still reach Pop's fallback in `specAt` (report it); `inline-probe --theme Midcentury --layout 1 --width
1440,768 --check`; `focus-probe --width 1440,768 --prime --check`; `photo-probe` `--check`, `--blank` and `--drop`.
**The 390 hero is the hard case** if call 2 takes A: a 0.760 stage under the pointer, and the inline box over scaled
type.

### Session 12 — the record

*(2026-12-14, on `midcentury-session-12` off section 11's `07100cd`. The whole page at theme 9, layout 1, no `--cat`, one probe at a
time, on a Vite server of the session's own (port 5191, `BASE=`). One commit changed code: `304acf0`, the `limits.mjs` flag below.)*

- **`reach.mjs 9`** (9,444 renders): every `in` row and `IDENTITY_READS` row holds for Midcentury once the probe's layouts are folded
  as the page folds them (`designOf`: the calendar's layout 3 renders layout 1; the header's 5 and 6 are 1 and 2) and the header's four
  shared keys are read through `fieldReach` (`fieldShown` lets a `shared` key through everywhere). The other differences are the known
  ones: `header.badgeMode=static` moves nothing at layout 1 (the badge is Visible / Hidden, `badgeOptsFor`; `hidden` moves it, so `in`
  keeps the 0, as Headliner's does), `map.gigs.soldOut`, `map.gigs.year` and `repertoire.songs.length` (a column probed where `in` names
  the whole field), the second of `FIELDS.bio`'s two `refNo` rows (pair by position), and the partial counts every template shows
  (`calendar.email` 3/6, `gallery.railLabel` 4/6 at layout 2, `header.cta2` 2/6). **One finding, left as found**: placeholder card 3 prints
  `header.cardLine` under Midcentury (the shared `HeaderV2` block), but its `in` names no Midcentury row, so `'*': []` hides the field
  from the panel. Headliner has the same gap, left as found on 2026-12-10 (`notes/templates.md`, *Layout 3 and the placeholders' layout
  2, probed*): giving it `Midcentury: [2]` also wants a cap measured on a card no frame fits, so it is the layout-3 pass's.
  **The other way round** (every `FIELDS` row that reaches Midcentury at some design, and every `IDENTITY_READS` row, against the
  output): no row whose committed probe printed nothing. The committed script probes the label keys alone (headings, images and lists are
  every layout's), so the rows that *name* Midcentury with no committed probe are two, `footer.regionLabel` and `footer.region` (`[0]`
  each): section 11's scratch `reachx.mjs` probed every footer key and measured both reaching layout 1 alone.
- **`limits.mjs --themes=9 --designs=0`**, all twelve categories, each with its section's recorded flags: header
  `--extra-lines=kicker,location,cardKicker,cardFoot,tags#`; media `tracks.title,tracks.sub`; repertoire `songs.title`; map
  `gigs.city,gigs.time` (and `gigs.venue` for `--check`); pricing `tiers.name`; calendar `time,prompt`; footer `who.title:20`; bio,
  video, gallery, form and testimonials none. **The measurement** (154 rows) **changes no cap**. Four caps are set *above* the measure,
  each the seed's own length held as a floor, as the sections recorded (`bio.heading` 15 against 14 at 768, `gallery.heading` 16 against
  15 at 390, `form.heading` 36 against 32 at 1440, `pricing.tiers.tags#` 3 against 1 at 390). Every other difference is a cap set
  *below* the measure, which cannot overflow: most are the sections' recorded judgements or shared rows (the footer's name 80 against
  124, `soldLabel` 9 against 29, `calendar.time` 15, `form.button` 26, `region` six lines, the 190 quote, the header's shared chip and
  `cta1` numbers, `badgeText` 4), and the rest are below the measure without a recorded reason this session traced (`bio.refNo` 5
  against 22, `calendar.cta` 12 against 29, `form.types[]` 15 against 32, `repertoire.songs.tags[]` 18 against 36, `header.tags#` 8
  against 9, `bio.para1` 390, `pricing.tiers.blurb` 160 and `.tags[]` 26, `.feats#` 15, `form.promises#` 9). **`--check`: 0 capped fields fail in all twelve** (the four floors report `floor`). **`--seeds`: 0 over**, at layout 1
  and at all four layouts.
- **The footer's name, settled with a flag** (`304acf0`): `--extra-lines` now takes `key:N` as well as `key` (one line), so the name's
  check is `limits.mjs footer --themes=9 --designs=0 --extra-lines=who.title:20`. Control: the stock `--keys=who.title --check` still
  fails it at 80 at all three widths; with the flag it passes.
- **`specAt`'s fallback for Midcentury** (Headliner's row, then Grunge's, then Pop's): of 158 template-keyed specs (227 in all, identity
  rows included), **22 specs, 32 layout seats**, still reach a fallback row: **Grunge's** 12 (`header.cardLine`, `.heroCta`; `media.cta`;
  `video.videos.title`; `pricing.cta`; `calendar.slots.kind`, `.slots.price`; `map.venueCta`, `.routeCta`; the identity rows `bio.title`,
  `footer.seal`, `pricing.seal`), **Headliner's** 9 (`header.subtitle`, `.faceTitle`; `calendar.heading`; `testimonials.heading`,
  `.rating`; `form.sub`, `.price`, `.cta`; `footer.moreLabel`) and **Pop's** 1 (`form.seal`). **None is on anything layout 1 draws**:
  the field rows' design-0 seats are on fields `fieldShown` hides at Midcentury's layout 1 (`media.cta`, `header.subtitle`,
  `calendar.heading`, `footer.moreLabel`), and the three `seal` identity rows have no seal to clamp (no Midcentury tree draws one). A
  further **50 specs (109 seats)** carry a Midcentury row whose layouts 2–4 equal what `specAt` resolved before: written-out copies,
  unmeasured, for the layout 2–4 passes.
- **`inline-probe --theme Midcentury --layout 1 --width 1440,768 --check`**: **PASS**. At each width **165 slots hit**, 0 WRONG /
  NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 not drawn, **0 dead click**, 0 accepted, 16 paged (the testimonials' four reviews ×
  four columns), **44 off** (the sections' ledger: `media.tracks.sub` ×5, `repertoire.songs.length` ×12 and `.tags` ×18,
  `pricing.tiers.tags` ×7, `calendar.prompt`, `footer.cta`). The probe prints only counts of unhit nodes (102 at 1440, 93 at 768): the
  calendar 39, the media 20, the repertoire 17, the header 10 at 1440 and 1 at 768, the gallery 7 (section 4's *7 unhit literals*), the
  rest 0–3. That they are literals is read off the per-section proofs, not this run, which lists no node.
- **`focus-probe --theme Midcentury --layout 1 --width 1440,768 --prime --check`**: **PASS**, 256 controls a width, 0 failing, 0
  shared-line.
- **`photo-probe --width 1440,768`** `--check`, `--check --blank` and `--check --drop`, each its own run: all **PASS**. 16 slots and 19
  clicks a width, 0 WRONG / NOT-RESTORED / MISSING / dead spot / blocked / copy; `--blank` appends 7 (the gallery's empty list). No
  `PHOTO_OFF` row. Two pictures open from part of their box: the cued track's cover (140–143 of 144 points, under the player's disc and
  mark) and the gallery viewer's picture (142 of 144, its two squares; section 4).
- **`photo-aspect --theme Midcentury --layout 1 --width 1440,768,390 --check`**: **PASS**, six slots at each width, every one framed by
  its drawn box (the header's photograph 0.78 / 0.34 / 1.24, the bio's 0.80 / 0.44 / 0.80, the gallery's 1.33), none on its declared
  fallback.

## The end-of-pass sweep

Backline's list (*The end-of-pass sweep*), with *nine templates* for *eight*, themes **0–8** zero rows in the two-build
digest and theme 9 non-zero, and these additions:

- **The pinned bar and the keyboard** in the whole-page published check: scroll the hero's bar away at 1440, 768 and
  390, use the pinned bar's links and burger, and Tab through the bar, the menu, the form, the repertoire search, chips
  and pager.
- **A window past 1440** (1920): the hero's photograph cell holds its frame width and no section strips.
- **`plans/CONVENTIONS.md`**: fold the *Inherited and used* list in as group **J**.
- **Refresh the root `index.html` and `published.html`** and say what the file grew by (from 16,379,723 bytes).

### The sweep — the record (2026-12-14)

*(On `midcentury-sweep` off session 12's `6b572eb`, local only, as were `midcentury-section-11` and `midcentury-session-12`; `origin/main`
fetched first and already an ancestor. A Vite server of the session's own on port 5197, and the repo root served on 8947 for the digest.
The walks are scratch scripts in the job's temporary folder, not committed: `kb.mjs` and `kb2.mjs` (card 1), `cards.mjs` (cards 2–4) and
`bd-settle.mjs` (the digest with a settle wait).)*

- **Step 0** is *Session 12 — the record*, above.
- **Docs** (`01c896e`, `77acf92`, `6c03d9c`): the plan's *Open calls* and *Inherited and used*; `CONVENTIONS.md` group **J**; CLAUDE.md's
  Midcentury paragraph, its probe records, `specAt`'s chain and the template counts (each "all nine" checked before it became ten: every
  header `in` row with no `'*'` names Midcentury, `navModeDefault` is template-blind, the own bar names it); README.md's first Midcentury
  lines (the tree, the leaf modules, the photography, the bar, the placeholder hint, the designed-templates paragraph) and its stale
  `108 files` (122); `notes/templates.md`'s title and *Its visual language*. **Comments** (`3527ff3`, comments only): the "newer four" of
  the bar code are `ownBar`'s five; `photos.js`, `navModeDefault` and the header's `in` count ten. Frame, master, link and repeater
  counts and dated measurements were left.
- **Card 1 published** (`page-check Midcentury 0,1,2,3`): no console error on any card. At 1440 the bar's nine links and Book now land;
  pricing's three `Book this set` and the calendar's `Continue` go to `#form`; the media plays on a trusted click; the form refuses an
  empty submit (navy rings), then builds the mailto and shows the sent state; the footer's three About links land; at 390 the burger's ten
  links each land and close the menu; no sideways overflow at 390. The controls that did nothing are already-picked ones: the repertoire's
  `All`, and in the gallery (traced click by click with the viewer's picture read after each) the arrow inside *Back to beginning* pressed
  at the beginning, and the first tile's picture and the layer over it while that tile is the pick. Its two arrows (wrapping to shot 7 and
  back) and the other six tiles each change the viewer.
- **The pinned bar** (card 1, 30 songs and 11 gigs dispatched through `st`, so the repertoire's and the map's pagers draw): hidden and
  `inert` at the top at 1440, 768 and 390, shown once scrolled (76 / 76 / 58 tall). At 1440 its links land each target at its foot (76);
  at 768 and 390 its burger opens the ten links, and a link lands its target at the bar's foot and closes the menu. Its Book now lands
  the form at the foot too, once the smooth scroll has settled (58 at 390, as Headliner's 79; a first read 13 px low was mid-scroll).
- **The keyboard**, at all three widths: Tab from the top reaches the bar's links (1440) or the menu button and Book now (768, 390),
  each ringed; Enter opens the menu, Tab walks Book now and the links with a navy ring, Escape closes it and returns the focus to the
  button. Tabbing the pinned bar's controls holds the scroll (JP-252: 3000 throughout). The repertoire's search box rings on its
  `.hv-search` wrapper (2 px navy; 1.64 at the zoomed 1440), its chips and pager ring; Enter on *Pubs* filters (15 songs), Enter on page
  2 shows songs 13–24 and Space on *Next* 25–30. The map's pager is reached by Tab too, ringed (section 6 took the repertoire's
  `pagerKeyboard`): Enter on page 2 shows venues 6–10, and a click on *Next* venue 11. The form's boxes, chips and Book now ring, and
  Space picks a chip. The calendar and the testimonials' arrows are mouse only (the users' calls).
- **1920** (card 1): no sideways overflow; every section spans the window, the cream, the media's navy head strip, the two navy bands and
  the four-colour stripe edge to edge, and the content keeps the 1440 frame centred; the hero's photograph keeps its 446-wide cell, so
  nothing strips; the pinned bar shows its ten links.
- **Cards 2–4, the full walk** (`page-check Midcentury 1`, then `2`, then `3`: the first card named gets the whole walk): no console error
  on any (the warnings are headless WebGL's, from the real map). Card 2's desktop bar (Music, Gigs, About, Listen, Book Now and the hero's
  *Enquire about a date*), card 3's (five) and card 4's (ten) each land; at 390 each card's burger opens ten links, each landing and
  closing the menu; every section pill goes to its target (the bio's, pricing's, the calendar's and the testimonials' on card 2; the
  calendar's and pricing's three on card 3; the bio's Listen and pricing's three on card 4); the media plays; the form refuses an empty
  submit, then builds the mailto; the footer's links land; no sideways overflow at 390. The probe's controls that did nothing are
  already-picked chips, tabs, tiles and letters (the repertoire's `All` and card 4's first letter, card 2's first package and lit review
  tile, card 3's map `All`, its day and `Upcoming`), and two read as such but **not traced**: an svg `path` in card 2's map and the first
  span in card 4's calendar; the probe found no control in card 3's gallery or its
  testimonials wall, which reads none.
- **Cards 2–4 at four widths** (`cards.mjs`, 1440, 768, 390 and 1920): each publishes eleven sections in its `pageOrder(i)` (the video,
  which cards 2 and 4 insert, is left out of the published page with no YouTube link); no console error and no sideways overflow at any
  width. The script *found* 33 / 30 / 26 controls on card 2, 22 / 19 / 21 on card 3 and 31 / 23 / 23 on card 4 (buttons, `role=button`,
  links and boxes only, so a span control is the full walk's) and *clicked* 22 / 21 / 21, 18 / 15 / 17 and 18 / 19 / 19, the rest being
  outbound links (the map's directions and attribution, card 4's mailto: listed, not opened) and the desktop bar's links, which a first
  read took as covered: the pinned bar caught mid-scroll after an earlier link, as on Headliner's card 4; from a settled top none is
  covered, and the full walk above clicks them. Its "did nothing" test was broken (an unset scroll baseline) and is not used.
  **One fault, fixed** (`76c180c`): **card 4's photograph stripped at 1920** (1920 × 901, no mirrors), since `wideV3` named every other
  template on `HeaderV3`'s tree and Midcentury came after `header-wide-photo.md`'s Phase 4. With the flag it reads as Headliner's (the
  1439 stage at 240, three mirrors), and the picture was looked at: the whole photograph between blurred mirrors that fade into the rust
  floor, no seam. Card 3's layout-3 photograph already had its mirrors; card 2's layout-2 photograph is out of that ticket's scope.
- **What cards 2–4 look like**: Lime's and Pop's placeholder trees in Midcentury's faces and colours, legible but for one site, listed
  in *Open calls*: card 4's repertoire is pale type on a lime card, as Headliner's card 4 is (the placeholder's own, not Midcentury's).
- **`npm run build`** and **`build:standalone`** pass: 17,103,889 bytes (+14 on session 12's 17,103,875, the `wideV3` flag).
- **The two-build digest** (`build-digest.mjs`, the old root against the new build, one origin). The stock script's fixed 700 ms wait
  caught the phone canvas mid-resize in both walks (464 to 535 px wide, six files), so the clean run is the scratch copy that waits
  until two reads 600 ms apart are identical, the walks run one after the other: **themes 0–8, 26 of 27 files identical**, and the
  27th (Backline's mobile) differs in six 0.1 px TT2020 widths that differ the same way between two walks of the *old* build (the first
  walk's old file equals the second walk's new one byte for byte): noise. Theme 9's three files are new (822 / 792 / 781 rows), and the
  modal's list gains `9 Midcentury: 4 cards`.
- **The refresh**: the root `index.html` is **17,103,889 bytes, +719,167 (0.72 MB) on the 16,384,722 it measured** before the copy
  (`87304b4`'s; CLAUDE.md's line had said 16,379,723, 4,999 short), close to session 0's estimate of 0.67 MB for the photographs.
  `published.html` was already the same as `source/public/`'s. The new root, served, publishes card 1 (no error, every nav link and burger
  link lands, the mailto, the media) and card 4.

## Open questions

1. **Layouts 2–4.** The frames are named *Layout 1 · Midcentury Clay*, unlike the earlier Batch 2 frames: the file may
   hold Midcentury layouts 2–4. Session 0 lists the page (`page.query('[name*=Midcentury]')`) and, if they exist, says
   so here; this pass still fits layout 1 alone.
   *Answered in session 0 (2026-12-11): **yes.** Page 1 (`0:1`, 88 top-level frames) holds Midcentury Clay layouts 2
   (`208:22858` · `208:3419` · `208:6449`), 3 (`208:10413` · `208:17858` · `208:26433`) and 4 (`208:37720` · `208:15137`
   · `208:22027`) at all three widths, and a *Layout A · Marquee — Midcentury Clay* set (`208:70259` · `208:70915` ·
   `208:71532`). The same file now holds layouts 2–4 for Lattice, Paperback, Headliner and Backline too (CLAUDE.md still
   says they have none). This pass fits layout 1 alone; the four header cards 2–4 stay Lime's / Pop's placeholders.*
2. **The 390 hero's scale** (call 2): is the 0.760 the designer's intent or the import's? If the designer can answer,
   the call is easy.
3. **`JP Typography = Retro`** on all three masters: do any of this page's text styles resolve a size or face through
   that collection, so that a `get_variable_defs` answer is Retro's ramp, not Midcentury's? Session 0 reads one node's
   `fontSize` against its style's bound value.
   *Answered in session 0: **no size or face resolves through it** (0 bindings to `JP Typography` at all three widths).
   Sizes bind `0 · Device::size/*` or `1 · Primitives::size/step/*`, faces `font/label` / `font/body`. **The trap is the
   text styles' stored values, which are another mode's**: the wordmark's style says 30 where the node sets 26, `Booking`
   12 for 14, `2026` 40 for 52, and the faces Azeret Mono / Archivo where the node is Space Mono. **Read every size off
   the node**, never its style or `get_variable_defs`.*
4. **The diamonds' overlap** (bio, repertoire): a blend mode, an opacity or a third shape? Read the node.
   *Answered in session 0: **a blend, and only in the repertoire.** The repertoire's lower rhombus (rust) is
   `MULTIPLY`; the bio's (navy) is `PASS_THROUGH` over clay, so it simply covers. `McDiamonds`' `blend` prop.*
5. **The testimonials' stripe**: does its first 480 bar paint navy on the navy band (a spacer) or another ink? Read the
   fills; at 768 it is two rows of two, and at 390 it is gone.
   *Answered in session 0 (desktop): four `GRID` cells, `#1E3348` 480, `#DDA28C` 240, `#D2541E` 600, `#A7BFCB` 120: the
   first is navy on the navy band, so it reads as a spacer (`McStripe`, `MC_STRIPE`). The 768 and 390 reads are section
   10's.*
   *Section 10 (2026-12-14): at 768 it is two 7-tall rows of two halves (`#1E3348` | `#DDA28C` over `#D2541E` | `#A7BFCB`); the
   390 master draws none.*
6. **Track covers**: are rows 01, 03, 04 and 05 one picture (as the screenshots look), so the seed set is smaller?
   *Answered in session 0: at **1440** rows 01, 04 and 05 are one picture (`1b3f404e`), row 03 another (`6c4ea678`) and
   row 02 a third (`79b70f8f`, a street shot); at 768 and 390 row 03 is row 01's again. Seeded as the frame's desktop
   rows, with row 02 the player's cover (Headliner's and Backline's rule; *Photography* below).*
7. **The hero's chips at 768** wrap to two rows of three and at 390 to rows of five and one: a fixed break or a wrap?
   Section 1 reads it.
   *Answered in section 1: **a wrap.** The chip row is a wrapping auto layout (gap 6, and 4.36 / 4.56 at 390) in a cell
   of the frame's width; a plain `flex-wrap` at the frame's numbers breaks the seeds exactly where the masters do.*

## Conventions

*(Filled in as the pass goes: **Seen at planning time, per section**; **Settled in session 0 — the foundation**;
**Settled in sections 1–11**; **Conventions section N inherits**; **For the user**; **Inherited and used**; **Open
calls**. Headliner's and Backline's files are the shape.)*

### Seen at planning time, per section

What the pictures and the metadata show that the table's one line cannot hold. **All of it is a read, not a
measurement**; each section's session re-reads its three nodes before trusting a number.

- **header (1).** At 1440 the bar's three children are the home link (235.6 × 30 at x 48.96, y 22.5), `Navigation -
  Primary` (504.8 × 46) and the Book now link (139.8 × 48); the grid below is `208:35740` (1440 × 776 at y 76, its
  inner 1342 wide). At 768 the bar's right group is `Frame 5` (195.8 × 48: Book now + burger) and the grid 900 tall; at
  390 the real section `208:41719` holds `Header` (389.9 × 57.8) and `Container` (389.9 × 750.1). The texts at 768 lose
  the six links; at 390 they lose Book now too.
- **bio (2).** One card (`208:35814`, 1440 × 559.3 at y 104.8, 1342 inner). At 768 the card is 545.75 tall and the
  section the same 769; at 390 the section is 1568.8 (all five cells stacked). The two shape cells are the arch and
  the diamonds.
- **media (3).** The head strip is the section's first child, **navy, from y 0**: the section's top inset is 0 and its
  foot 96 / 77 / 58. At 390 the head (`Heading 2:translate`, 246 × 68) breaks after `FIVE WORTH`, the list is five
  rows of 120 (`Numbered List` 342 wide), `Soundcloud` 157 × 48, and the player 342 × 544 (its photo 310 square).
- **gallery (4).** At 768 the section is 1331.9 (the viewer under the rows); at 390 962.4. The accordion's open row is
  the gallery's source; the `+` rows are YouTube, Instagram and TikTok.
- **repertoire (5).** 1067 at 1440 and 768 (two columns of six at both); 1733.1 at 390 (one column of twelve).
- **map (6).** Navy at every width; the rings card and the gig list sit side by side at 1440 and stack narrow.
- **pricing (7).** 1116.6 / 2112.5 / 2203: the cards stack at 768 and 390. Each card's colour is its place in the
  stored list (group G's row), not the theme's.
- **calendar (8).** At 1440 the card is `208:36416`'s 1342 × 643: the month cell 670 × 560, two 334 × 560 panels (navy
  with the 207 circle; cream with the 187 × 168 dot grid and a 334 × 280 semicircle cell), and the 1340 × 80 foot row.
  **At 390 the card is the month cell (340 × 471) and the foot row (340 × 92) alone.**
  *Re-read in section 8 (2026-12-14), before code: **the 768 card is not 1440's.** It draws the month cell and the navy panel
  alone (spans 8 / 4 of a 12-column hairline grid, 475.52 + 237.27, 598 tall), no cream dot panel and no semicircle. So the dot
  panel is a 1440 picture; 768 keeps the navy one; 390 neither. And **the 390 master draws no hairline between the month cell
  and the foot** (the foot starts at y 472, under the 471 cell), where 1440 and 768 draw one. Each master is followed.*
- **form (9).** Two cells, navy and cream, in one hairlined card; the inputs are 50 tall with 2 px rust outlines.
- **testimonials (10).** 730 at every width; the quote figure is 1000 × 315 at 1440, 539.8 × 231 at 768 and 342 × 239
  at 390, the arrows 48 square (beside the figure at 1440 and 768, under it at 390); the stripe `Container` is
  1440 × 14 (four `Text` bars) at 1440, 768 × 14 (2 × 2 bars of 384 × 7) at 768, and absent at 390.
- **footer (11).** Read in full (`get_design_context`): the grid is 12 columns, rows 242.75 and 54; the link columns
  span 6 (an inner 3-column grid, gap 24, each column `gap: 14`), the guest list 3, the mark and name 3; cells pad
  32 / 40; the box is `min-height: 50`, `padding: 0 16`, 2 px `sem/state/inactive/border`; `Subscribe` with a 16 × 12
  arrow, gap 10; the mark is a 120 × 40 SVG; the name is League Spartan 40 / 0.9, tracked 0.2 px, right-aligned in two
  lines; the foot row's two cells span 6 each, padded 32 / 18, Space Mono 13 / 1.25 tracked −0.39 px.

### Settled in session 0 — the foundation

Session 0, 2026-12-11. Commits `27c06f7` (the calls), `f4e3030` (theme, seats, ramp, fonts, flag and gates), `7cbdfc9`
(ems table), `6eb0022` (photography), `a9bc014` (art), `e758172` (scripts).

**The calls** (all user calls, all as recommended): 1 A (the post-QA rule from the start), 2 A / A (the hero 1024 at 768
and 844.4 at 390, desktop at its aspect; the 390 frame drawn as it stands), 3 A + B (League Spartan from Google Fonts
with an ems table; Space Mono Italic added to the link), 4 A (`casing: 'title'` and a per-site upper-case), 6
(`Midcentury`). **Call 5 was taken as recommended without asking** (A: `midcenturyArt.jsx`, pure SVG in palette colours;
the session prompt asked only 1, 2, 3, 4 and 6); **call 7 is not a choice** (the photography is seeded as the frame's).
Reopen 5 with the user if they would rather have the frame's SVG exports.

**The masters' modes.** Scheme 1, Device Desktop / Tablet / Mobile, `1 · Primitives` = **Midcentury Clay**, `JP Typography`
= Retro (inert: open question 3), and at 1440 `Color` = SDS Dark. **No section carries an explicit mode**: every
section's scheme is read off its bound names (`1 · Primitives::scheme/N/*`, 1,561 bindings at 1440; `2 · Scheme::sem/*`
114; `3 · Tokens` 446; `0 · Device` 80) and its own `fills`.

**The schemes** (Primitives' `scheme/N/*` in the Midcentury Clay mode, read whole; `$CLAUDE_JOB_DIR/tmp/schemes.json`
was the dump):

| Scheme | bg | text1 | text2 | text3 | active bg / fg | box1 / 2 / 3 | stroke1 / 2 | hl |
|---|---|---|---|---|---|---|---|---|
| 1 | `#ECE0CC` sand | `#1E3348` | `#1E3348` | `#AA4418` | `#D2541E` / `#FFFFFF` | `#FBF6EC` / `#E6D7BD` / `#DECAA6` | `#1E3348` / `#1E3348` | `#15263A` |
| 2 | `#F2EADC` cream | `#1E3348` | `#1E3348` | `#AA4418` | `#D2541E` / `#FFFFFF` | `#FBF6EC` / `#EDE2CF` / `#E9DBC2` | `#1E3348` | `#1E3348` |
| 3 | `#1E3348` navy | `#FFFFFF` | `#F2EADC` | `#FFFFFF` | `#DDA28C` / `#15263A` | `#2B4967` / `#162534` / `#0D161E` | `#1E3348` / `#DDA28C` | — |
| 4 | `#DDA28C` clay | `#15263A` | `#15263A` | — | `#D2541E` | `#E8C0B1` / `#D58C71` / `#CD7858` | — | — |
| 5 | `#D2541E` rust | `#FFFFFF` | `#FFFFFF` | — | `#DDA28C` | `#E36E3C` / `#AA4418` / `#813312` | — | — |
| 6 | `#6E4A2E` brown | — | — | — | `#A7BFCB` | — | — | — |
| 7 | `#A7BFCB` pale blue | — | — | — | `#6E4A2E` | — | — | — |
| 8 | `#1E3348` navy | `#DDA28C` | `#F2EADC` | — | `#DDA28C` | `#26405A` / … | `#F2EADC` / `#DDA28C` | — |
| 9 | ≈ Scheme 1, `glow` `#D2541E` | | | | | | | |

**The numbering is Figma's, 1:1** (the mapping session 0 owed): `THEMES[9]`'s own palette and `sem` are Figma's Scheme 1
(sand, which no section paints), `schemes` holds 2–9, and `s.onScheme[n]` is Figma's `scheme/n`. **`SCHEMES_OF.Midcentury`
seats every category** (rows 0–3 identical): the map and the testimonials on **8** (navy; their narrow masters bind the
same navy through `sem/tag/4/bg` and `sem/tag/6/bg`), everything else on **2** (cream), the video included. `pageGround`
is cream `#F2EADC`. **Scheme 3 and Scheme 8 are both navy**: 3's `text1` is white and its active pill clay on `#15263A`,
8's `text1` clay. A navy band is 8; a navy cell on a cream card names 3 where its type is white (the form's panel, the
calendar's), which each section reads off its node. `palette` is `[bg, active/bg, text2]`, `hl` the file's
`hl3/text`, `inactiveLine` its `inactive/border`, `glow` the scheme's own (Scheme 9 alone) or else its active ground. The
seven tag seats are the hero chips' order (Default, Sold out, New release, Archive, Live, All access, then a seventh):
Figma's tags 4, 2, 3, 6, 5, 1, 7.

**Primitives' other tokens** (Midcentury Clay): `font/display` League Spartan, `font/label` and `font/body` Space Mono;
`grid/line` `#D9C4A8` (the hairline grid's colour, a literal no scheme holds); `color/neutral/550` `#757575`;
`border/hairline` 1, `border/thin` 2 (the inputs', the search box's and Book now's rust outlines), `border/default` 2,
`border/heavy` 4; every radius 0 (`radius/full` 999 is bound to no box). The faces track **League Spartan +0.5 %** and
**Space Mono −3 %**, stated per site (`dls: '0px'`).

**The ramp** (`THEME_RAMP.Midcentury`; node sizes, 1440 / 768 / 390; LS League Spartan Bold, SM Space Mono, SMi its
Italic; desktop keys are the frame × 0.82, 768 and 390 verbatim; every other template's ramp byte-identical):

| Section | Sizes |
|---|---|
| header | LS wordmark 26 / 26 / 18; SM location line 15 / 15 / 11; SM chips 13 / 13 / 10; **LS name 135 / 84 / 41** (lh 80 %); SM `Booking` 14 / 14 / 11; LS `2026` 52 / 32 / 26; SM `Weddings · Clubs` 13 / 13 / 10 |
| bio | LS head 101 / 57 / 40 (88 %); SM `KM bio` 15; SM chip 13; SMi `About` 16; SM body 16 / 160 % |
| media | LS head 95 / 59 / 38 (90 %); SM eyebrow 15, count 14, number 15; LS titles 28 / 25 / 18; SM sub 13; LS player title 44 / 35 / 29 |
| gallery | LS head 95 / 59 / 38; LS row 32 / 29 / 26; SM × 20; SM back 15; SMi credit 14 |
| repertoire | LS head 106 / 66 / 43; LS titles 24 / 24 / 22 (the tablet also 19 and 16); SM number 14, artist 13 |
| map | LS head 121 / 75 / 48; LS `Based in` 28 / 25 / 23; SM 14 / 16 / 13; LS day 30 / 26 / 24; LS venue 24 / 24 / 18 |
| pricing | LS head 72 / 48 / 38; LS price 76 / 48 / 38 (85 %); SM name 16; SM blurb 15 / 150 %; SMi foot 14 |
| calendar | LS month 52 / 42 / 34; SMi day names 13; SM 16; button 15 |
| form | LS head 46 / 36 / 30 (92 %); SM 15 / 13; SMi labels 14 |
| testimonials | LS quote 78 / 48 / 38 (92 %); SM 15 / 13 |
| footer | SMi heads 15; SM links 15; LS name 40 / 32 / 26; SM 13 |

The keys: dispXl the header's name, dispLg the repertoire's head, dispMd the prices, dispSm the form's head, title the
player's name, list a track's name, labelLg the map card's foot; the Space Mono keys one size at every width. The heads
between keys (bio, media, gallery, map, pricing's head, the month, the quote, the footer's name) are their sessions'.

**Faces.** `display` `'League Spartan', sans-serif`; `label` / `ui` / `body` / `mono` `'Space Mono', monospace`. The link
in `index.html` and `preview.html` gains `family=League+Spartan:wght@700` and turns Space Mono's entry into
`ital,wght@0,400;0,700;1,400` (the upright files' URLs are unchanged, so Retro's and every other Space Mono site load the
same bytes; `published.html` loads none). **No site under themes 0–8 sets italic** (grepped: no `fontStyle`, `font-style`,
`<em>`, `<i>`, `<cite>`; the inline editor only copies the computed style), so the italic file is Midcentury's alone.
**`spartanEms`** (`LEAGUE_SPARTAN_EM` / `_KERN`, `WEIGHT=700 node scripts/ems-table.mjs "League Spartan" --check`: within
0.8 % of the DOM, `Kai Mercer` 0.77 % over), and **`faceK` 1** (`NIGHT RAIN` at 44, tracked +0.5 %, sums 237.9 to the
frame's 238; `TIKTOK` at 32, 103.1 to 103). The frames upper-case by CSS, so a caller sums the text in the case it draws.

**The flag and the gates** (`f4e3030`): `midcentury: T.name === 'Midcentury'` in `sectionVm`, with `designed` and
`limeTree` widened to it (so until a section has its own tree, Lime's block stands in Midcentury's tokens);
`headerFamily` → `'midcentury'`, `HEADER_COUNT.midcentury` 4, `HEADER_NAMES.midcentury` the photographic four; the eight
header `in` rows that name every template (`heroCta`, `faceTitle`, `faceBody`, `tags`, `showTags`, `badgeMode`,
`badgeText`, `align`) copy Lime's values; `themedNavLabel` → `Shows`; `kickerSeed` → `DJ · Live act`;
`EYEBROWS.Midcentury`, Headliner's unnumbered shape (bio `KM bio`, media `Top tracks`, gallery `Media`, repertoire
`Repertoire`, map `Shows / coverage`, pricing `Pricing`; inert until an own tree reads `vm.secEyebrow`). **`specAt`
reads Midcentury as Headliner, then Grunge, then Pop**: a bold, wide display in square frames is Headliner's case, and
every cap that reaches it is provisional until its section measures it. **`CENTRED_BAR.Midcentury`** is Lime's margins:
without a row, header cards 2 and 3 threw at desktop (`margin[l]` of undefined; the theme-9 sweep found it).

**Owed by the sections, not written here** (each gets a `Midcentury` row, or falls through, when its section draws it):
the `Midcentury: [0]` `in` rows and their seeds (call 1 A's copy, *The frame's copy, mapped*), the seed resolvers shared
by `sectionVm` and `fieldSeed`, `mediaCue` and `tierRest` (the resting states), `SELLS_OUT` / `gigSoldOut`, `FOCUS_RING`,
`FOCUS` (photo crops), `INLINE_OFF` / `INLINE_PART` / `PHOTO_OFF` rows (no fallback: `Midcentury.0.…`), `IDENTITY_CHARS`
and every cap (from Headliner's rows, `limits.mjs --themes=9 --designs=0`), `TITLE_SITES.Midcentury`, `vm.heroH` (call
2: 1024 / 844.4, section 1), `FLOOR_AT` rows in `limits.mjs`, and **section 1 owes `OWN_BAR.Midcentury` and the
`ownBar` list** (`EncoreBuilder.jsx`) **with Midcentury arms in `OwnMark`, `OwnPill` and `ownLinkStyle`**
(`EncoreSection.jsx`), on its own wordmark (`McMark` + the name) and Book now pill, and **`midcenturyNavFit`** →
`vm.mcNav` for layout 1's bar (`backlineNavFit`'s shape). Until then cards 2–4 draw the classic bar.

**Photography** (`6eb0022`; call 7): a tenth shoot, one man with an acoustic guitar (on stage, in an armchair, on a
sofa, in a vocal booth, on a street), **fifteen JPEGs, 500,529 bytes raw** (Headliner's eleven 470,005, Backline's
sixteen 542,077), so the inlined build should grow by about 0.67 MB. Every fill is the frame's image as the file holds it,
near its box's 1x (an HTML-to-Figma import: the hero 447 × 574, the bio 447 × 558, the viewer 654 × 492, the cover 366,
the avatar 266, the thumbnails 186, the row covers 130, the form's 106), re-encoded with `sips` q80. Every fill is `FILL`
but the 768 hero's `CROP` (`[[0.437, 0, 0.281], [0, 1, 0]]`: 43.7 % of the width from 28.1 %, upscaled about 1.2x;
section 1 fits it). `SEEDS.Midcentury`: `MIDCENTURY_PHOTOS` (header the hero, bio, video the hero, form the 52 px avatar,
gallery the frame's seven thumbnails in order, pricing the shared reviewers), `MIDCENTURY_COVER` (the sofa picture of the
player), `MIDCENTURY_TRACK_ART` (rows 1, 4, 5 one picture, row 3 its own, row 2 the cover: the player shows the cued
track's art and layout 1 cues track two), `MIDCENTURY_VIEWER` (singing at a microphone, none of the seven). **No
thumbnail is ringed in the frame**, so which slot the viewer opens on is section 4's call; the narrow frames repeat the
first thumbnail seven times (an import leak, not a design). The form's avatar differs at each width (three crops); the
desktop one is seeded. The footer draws no photograph.

**The art** (`a9bc014`; `midcenturyArt.jsx`, pure SVG, colours as props, the frame's literals the defaults): `McQuarter`,
`McArch`, `McDome`, `McCircle`, `McTriangle`, `McDiamonds` (`blend`), `McDots`, `McTarget` (rings 2 and 4 dashed 6.07 /
8.09, the frame's `dashPattern`; a 1 px crosshair; the centre square), `McStripe` / `MC_STRIPE`, `McMark` (the logo,
120 × 40; the header's 78 × 26 is it at 0.65), `McArrow` (the 16 × 12 line arrow, stroke 1.5) and `McPlay`. Each was
checked against its node's screenshot. **The hairline grid is CSS** (a `grid/line` ground, `gap: 1px`, cream cells), not
art.

**The scripts** (`e758172`): nothing caps at nine (the probes pick a template by name, the census reads `D.THEMES`,
`build-digest` and `page-check` walk the picker's cards until they run out); `limits.mjs --themes`'s default and
`photo-aspect.mjs`'s list gain `9` / `Midcentury`, and the usage lines of `digest`, `focus-probe`, `inline-probe`,
`photo-probe` and `reach` name it. `FLOOR_AT` has no Midcentury row yet (a section adds one where its head shrinks).

**One fix the proofs found** (`0012df7`): `page-check` at theme 9 found the published tab blank. `StuckBar` read
`vm.stuck.band` of undefined, since Midcentury is in neither the classic five nor `ownBar` yet. `sectionVm` now seats a
template that no branch seats on the capsule (`{ fill: vm.bg, ink: vm.tx }`, the menu button and Book Now, as the newer
four's layout 4); every template already seated keeps its own, so it reaches Midcentury alone. **Section 1 replaces it**
when it puts Midcentury in `ownBar` (its layout-1 band and layout-4 capsule), and **also owes `TemplatePreview`'s `fit`
check** once its real hero stands (the placeholder fits the card; Headliner's and Backline's heroes did not).

**The proofs** (2026-12-11):
- **Two-server digest, themes 0–8:** `27c06f7` (the plan, before any code) on one Vite port against the branch on
  another, every category × layout × width, the footer once more at `page=2`. **0 of 1,296 files differ** after the port /
  `?t=` / `?|` normalisation (81,764 rows; no file empty).
- **Theme 9:** the harness at every category × layout × width, canvas and `&live=1`, 282 renders, 0 page errors, 0 empty
  roots. Each script ran once: `digest` (30 renders), `limits --seeds` (0 seeds over their caps), `photo-aspect` (PASS),
  `reach 9` (9,300 renders), `focus-probe` header and footer (32 controls, 0 failing, PASS), `inline-probe` header and
  footer at 1440 (19 hit, 0 failing, PASS), `photo-probe` header and bio at 1440 (3 hit, PASS), `page-check Midcentury`
  with each of the four cards first (0 errors on each).
- **The "before" pictures:** `shots.mjs` at theme 9, layout 1, all twelve categories at 1440, 768 and 390 (in the
  session's scratchpad: Lime's blocks in Midcentury's tokens, the expected state).
- **The picker** offers ten templates (`Retro` … `Backline`, `Midcentury`) and opens Midcentury's card without an error.
- **`npm run build`** and **`build:standalone`** pass; the standalone file is 16,936,013 bytes (the committed root
  `index.html`, not refreshed here, is 16,384,722).

### Settled in section 1 — the header

**The verdict: an own tree, `MidcenturyHero`** (`EncoreSection.jsx`, at `HeaderV0`'s head, hookless), as predicted. No shared
branch draws a hairlined grid of cells. The three masters read (2026-12-11, `208:35713` · `208:39599` · `208:41719`):

- **The stage is the root.** A `containerType: inline-size` box padded by `s.surplus` with `box-sizing: content-box`, its
  aspect the frame's (1440 / 900, 768 / 1024, 390 / 844.36), so the hero is 738 on the 1180 canvas, 1024 at 768 and 844.36 at
  390 (`vm.heroH` 1024 / 844.4, call 2), and a 1920 window widens only the cream and the bar's hairline (the published header
  is 900 tall at 1440 and 1920). **The photograph is a cell, so nothing strips past 1440** (`header-wide-photo.md`, Phase 0;
  confirmed at 1920). The root has no `overflow: hidden`, so the aspect is a minimum.
- **The grid is CSS** on the frame's numbers: inset 48.96 / 26.11 / 18.24; six columns (two at 390) on 1 px hairlines (0.76
  at 390); rows 286 / 286 / 200, 348 / 348 / 200, and at 390 123.88 / 142.12 / 92.72 / 92.72 / 199.12 / 92.72, each
  `minmax(<frame>, auto)`. Seeds give exactly the frame's height; longer copy grows its row instead of clipping.
- **Each master is followed where they differ** (Backline's precedent): the hairlines are `grid/line` `#D9C4A8` at 1440
  and the clay `sem/tag/3/bg` at 768 and 390, and the quarter disc is clay's `box3` `#CD7858` at 1440 and rust narrow.
- **The cells**, art from `midcenturyArt.jsx`. A: `■` and the act type and town (Space Mono 15 / 15 / 11, rust, a node
  each), and the six chips at the foot (13 / 13 / 10, padded 10 / 10 / 7.6, the frame's ink per seat). B: the quarter disc
  of radius 286 / 348 / 175.57, its right angle at the cell's top-left. C: the photograph, two rows high. D: navy, a cream
  disc of 267 / 142 / 111.72 on its bottom-right corner. E: the 4 × 4 dots. F: the rust disc. G: clay, the navy dome on the
  floor. H: the avatar (132 / 132 / 100.24) and the name. I: the navy booking card (call 8).
- **The name** is League Spartan Bold 135 / 84 / 41 at line height 0.8, upper-cased and tracked +0.005em, dropped
  0.0676em / 0.0719em at 1440 / 768. It is **fitted to its fixed cell**: `TITLE_SITES.Midcentury` row 0
  (`[110.7, 84, 41]`, W `[725.35, 380.64, 324.54]`) with `MIDCENTURY_NAME_ROOM` (118.08 / 144 / 34) as the ceiling, so the
  seed sets one line at 1440 and 390 and two at 768. It is read at the frame's width (no `pageW` for Midcentury: the cell
  and the name scale together in cqw) and set as `u(135 × titleK)`. A long name shrinks to the half-size floor, then wraps.
- **The booking card** (call 8). `cardKicker` and `cardFoot` are Space Mono 14 / 13 (11 / 10 at 390). The year is an svg
  `<text>` at League Spartan 52 / 32 / 26: the canvas reaches it as the seal (`header.badgeText` is reached by its svg) and
  the focus box picks "the match inside an svg". It sits at `central` less 0.02em, which puts it within 0.1 px of an HTML
  line. `data-fit` is the card's measure, so `limits.mjs` takes its fit test, after the script learnt to let a stamped seat
  past the ring gate.
- **The bar** (`MidcenturyBar`, shared with the pinned bar): `McMark` (78 × 26) and the name (26 / 26 / 18), the links
  (Space Mono 15, rust, padded 12 / 4, spaced between the name and the pill), `MidcenturyPill` (2 px rust outline in px,
  since a cqw border floors to 1 px; 139.77 wide at 768 against the frame's 139.84), and `MidcenturyBurger` on the right
  after it below desktop. **The 390 bar keeps Book now at 0.76 of the 768's** (call 1), 7.6 from the button.
  `midcenturyNavFit` → `vm.mcNav`, in frame px: the frame's spacing, then tighter gaps (18 → 6) and clearance (32 → 24),
  then a smaller name (26 → 18), then the menu button. Without inline links the name shrinks, then ends in `…` (stem 4).
  Space Mono is monospaced (`spaceMonoEms`, 0.612 an advance, measured: `Book now` at 15 tracked −0.45 is 69.84, the
  frame's to the hundredth). The seeded 1440 bar holds all nine links.
- **The menu** opens in flow (`MenuPanel`): Book now and the X on the right (`RightMenuRow`, its X scaled by `k`), the
  links in League Spartan at the `title` size (no frame draws it). **The pinned bar** stands the same row on the band
  (`PinnedOwnRow`'s Midcentury arm), 76 / 76 / 57.76 tall with the master's hairline (`vm.stuck.line`).
- **Session 0's `!vm.stuck` fallback is gone**: Midcentury is in `ownBar`, so layout 1 takes the band and layout 4 the
  capsule. `OWN_BAR.Midcentury` (the mark's 92, links 15 → 13 at 26 apart, name 26 → 18, the pill's arithmetic) feeds
  cards 2–4's desktop bars through the Midcentury arms of `OwnMark`, `OwnPill` and `ownLinkStyle`.
  `CENTRED_BAR.Midcentury` is deleted, since `OWN_BAR` short-circuits it.
- **Fields and seeds**: `kicker` and `location` gain `Midcentury: [0]`, `badgeText` `[0, 3]`, and `align` loses its `[0]`
  (the hero draws no alignment). `tagLabelsSeed` and `cta1Seed` give Midcentury's layout 1 Paperback's sentence-case six
  and `Book now`, and `badgeOptsFor` gives it Visible / Hidden.
- **Caps** (`limits.mjs header --themes=9 --designs=0`, then `--check`, `--seeds`): title `[64, 80, 80, 80]`; kicker 61
  and location 55 (two lines at 768 with `--extra-lines`; the cells grow); `badgeText` 4 (a year; the seed fills the 768
  card); `cardKicker` 17 and `cardFoot` 23 (two lines of the 768 card, one at 390); chips 22 a chip and 8 chips (the shared
  numbers hold); `cta1` 16 (the shared). `--check`: 0 capped fields fail at their cap **with
  `--extra-lines=kicker,location,cardKicker,cardFoot,tags#`** (those lines wrap by design: a plain `--check` fails them,
  as Headliner's header needs `--extra-lines=tagline`). `--seeds`: 0 over. **Card 2's `title` at desktop fails at 80**
  (`--designs=1 --keys=title --check`), the same on `7dd6630`: the placeholder card has no `TITLE_SITES.Midcentury` row,
  so the name never shrinks there; Headliner's and Backline's placeholder cards pass. Left for the layout-2 pass.
- **No ledger row**: the probes found nothing for `INLINE_OFF`, `INLINE_PART` or `PHOTO_OFF` to name.

**The proofs** (2026-12-11):
- **Two-server digest, themes 0–8:** `7dd6630` on one Vite port against the branch on another, every category × layout ×
  width, the footer once more at `page=2`. **0 of 1,296 files differ** (81,764 rows; no file empty). The `&live=1` header
  pair, run one side at a time: **0 of 162 differ**. **Theme 9 itself, every category × layout × width** (144 renders a
  side): the header's (layout 1 at three widths, cards 2–6's desktop bars and card 5's three widths) and **the form's
  layout 1 at three widths**, whose submit seed reads `Book now` where it read `Book Now` (`formBtnSeed` falls to
  `cta1Seed` outside the Lime tree, and `cta1Seed` now gives Midcentury's layout 1 Paperback's spelling). That is the form
  frame's own `Book now →`, so section 9 inherits it. No other category moves.
- **`inline-probe --theme Midcentury --layout 1 --cat header --width 1440,768 --check`**: 13 slots hit at each width,
  0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead click, PASS (the unhit nodes are the bar's nav labels and
  the `·`). **`focus-probe … --prime --check`**: 16 controls a width, 0 failing, PASS. **`photo-probe … --check`**,
  **`--blank`** and **`--drop`**: 2 slots a width, PASS.
- **`page-check Midcentury 0,1,2,3`** (re-run on the committed tree): 0 errors on every card. At 1440 the bar's ten links each land, as does every
  burger link at 390 (the menu closes after each). The header is 900 tall at 1440 and 844 at 390, with no sideways
  overflow at 390. **`page-check Headliner 0,3`** is unchanged (the shared menu and pinned-bar code). The published tab
  at 1920, 1440, 768 and 390 shows the hero and, scrolled, the pinned bar.
- **`npm run build`** and **`build:standalone`** pass (16,953,647 bytes, +17,634 on session 0's).
- **The pictures** (the session's scratchpad): the frames, the before (Lime's hero in Midcentury's tokens) and the after at
  three widths; 768 and 390 match the masters almost pixel for pixel.

### Conventions section 2 inherits

- **The root is the stage** (`content-box`, padded by `s.surplus`, `u` in cqw of it), and **no `overflow: hidden` on a
  root whose aspect should be a minimum**. Clip in the cells.
- **A grid of cells is CSS**: a hairline ground, `gap` / `padding` in px, rows `minmax(<frame>, auto)`. Anything that
  must not size a row is absolute.
- **Borders in px, not cqw** (Chrome floors a cqw border to whole device pixels).
- **Space Mono sums are counts** (`spaceMonoEms`); League Spartan is `spartanEms` on the upper-cased text, plus 0.005em a
  character where the site tracks it.
- **A Space Mono run at line height 1 that can wrap** takes a row gap of 0.5em between its wrapped parts, or `limits.mjs`
  reads the content area as an overlap.
- **The frame's colours per master** where 1440 and the narrow pair bind differently; each is a *For the user* line.
- **A field that names the badge's or seal's words in an svg** is reached by the svg route; give it `data-fit` for its cap.

### For the user (section 1)

1. **The hairlines and the quarter disc follow each master**: `#D9C4A8` / `#CD7858` at 1440, clay / rust at 768 and 390
   (the masters bind them apart). One colour for all three widths is a one-line change.
2. **The template picker scales Midcentury's card to fit** (`TemplatePreview`'s `fit`, as Headliner's and Backline's):
   the hero is 738 tall against the 614 frame, which would crop the name and the booking card. Applied on their precedent;
   say if you want it cropped instead.
3. **The 390 bar keeps Book now** (call 1), at 0.76 of the 768 pill, 7.6 from the menu button; the frame draws none.
4. **The act type and the town may take a second line** (caps 61 and 55, two lines at 768), and the town parts from the
   act type whole, its `·` leading the new line. The frame draws one line; the cell grows.
5. **The open menu's links are League Spartan, upper-case, at 36 / 35 / 29.** No frame draws the menu.
6. **The desktop bar draws all nine links** where the frame draws six (call 1: one link a section, as every template).


### Settled in section 2 — the bio

**The verdict: an own tree, `MidcenturyBio`** (`EncoreSection.jsx`, at `Bio`'s head, hookless), as predicted: no shared branch draws a
hairlined card of cells. The three masters read (2026-12-12, `208:35813` · `208:39693` · `208:41807`; `get_metadata`, `get_design_context`
on each, the shapes' SVG exports read for their fills only):

- **The stage is the hero's**: the root, `content-box`, padded by `s.surplus`, `u` in cqw of it; `vm.pad` is `0px` (`EncoreBuilder.jsx`).
  At 1440 and 768 the card is centred in a **769** box (padding 96 / 77 at the least), at 390 padded **58**. The card is a grid on the
  frame's numbers: inset 48.96 / 26.11 / 24; six columns at 1440 and 768 (areas `a a b b c c` / `a a b b d e`), one at 390; rows
  `minmax(<frame>, auto)`: 328.14 / 228.17, 322.75 / 220, and 320 / 424.84 / 245.97 / 228 / 228.
- **The frames' rows are the content's height in a browser.** The import shows the About cell 3.25 px (768) and 2 px (390) past its row,
  with no hairline under it at 768: Figma rounds the paragraph's 25.6 px line to 26. Our paragraph sets 25.6, so the rows land on the
  frame's numbers (322.73 at 768) and **the hairline under the About cell is drawn** where the 768 import covers it.
- **Read back** against the frames (section-relative, frame px; the preview at `theme=9`): every cell, text box and shape within 0.5 px at
  all three widths. Heights **630.14 on the canvas (769 × 1180 / 1440), 769, 1568.77** (frame 1568.8). The desktop card is 0.65 px taller than
  the frame's 559.31: its three hairlines are unscaled 1 px (group H).
- **Hairlines follow each master** (section 1's rule): `MC_HAIR` `#D9C4A8` at 1440, clay `s.onScheme[4].bg` at 768 and 390.
- **The cells.** A: the eyebrow (`■` 10 rust, 10 before Space Mono 15 / 1, rust), the heading (League Spartan Bold 101 / 57 / 40, line
  height 0.878 / 0.88 / 0.88, +0.005em, upper-cased by CSS, navy) and the chip, spread `space-between`, padded 40 / 36, 40 / 27, 40 / 18.
  The chip is the navy `001` tag (28 tall, 46 × 30 at 390, as the frame) and a 1 px navy-outlined box (30 tall) 6 to its right, wrapping
  14 under it where there is no room, and a column at 768 (`chipCol`), where the frame stacks them whatever the box's length. B: the photograph, absolute. C: `About` (Space Mono **Italic** 16 /
  1.25) 18 over `para1` (Space Mono 16 / 1.6), padded as A. D: the rust arch, square (124.59 / 66.145 / 190.39), centred on the cell's
  floor (`McArch`). E: the diamonds (139.2 / 73.92 / 142.64 wide), clay over navy, centred (`McDiamonds`, the frame's 0.5652 / 0.4615).
- **The user's calls** (2026-12-12): **`About` is a field**, `aboutLabel` (`in: { Midcentury: [0, 2], '*': [2] }`, seeded `About`,
  uncased, dropped when emptied, a per-template hint), where Headliner, Lattice and Paperback draw a literal. **No badge**: `badgeMode`
  `Midcentury: [2]`; the arch and diamonds are fixed art. **Emptied rows hold their seats**: the eyebrow's 15 and the chip's 30 / 72 / 30,
  so the heading stays where the frame puts it.
- **Fields and seeds**: `eyebrow`, `refNo`, `refNote` gain `Midcentury: [0]` (Backline's keys; `KM bio` through `EYEBROWS.Midcentury`,
  which `sectionVm` and `fieldSeed` already share). `heading` and `para1` are the shared seeds, already the frame's words. `para2` is not
  read. **`IDENTITY_READS.bio`** kicker `Midcentury: [1, 2, 3]`, location `[1, 2]`, and **`IDENTITY_CHARS.bio`** kicker / location / seal
  `null` at design 0 (layouts 2–4 keep the numbers they resolved before): while the bio stood on layout 1 the fall-through rows clamped the
  header's act type to 20 and town to 24 through `identityCap`, though the bio prints neither. `reach.mjs 9` (9,444 renders) agrees with
  every row.
- **The heading is fitted** (`vm.titleWordEms` = `spartanEms` of the upper-cased widest word plus 0.005em a letter, the bio at design 0
  alone, since Lime's placeholder blocks read the key on other sections) against the cell's 374.03 / 183.26 / 304, and
  `FLOOR_AT['bio.heading']` names Midcentury (75 %).
- **Caps** (`limits.mjs bio --themes=9 --designs=0`; `--check` 0 failing; `--seeds` 0 over; no `--extra-lines`): `heading` **15**
  (`Midcentury: [15, null, 20, 18]`: 1440 and 390 read 21, 768 14, where `KESTREL BOOKING`'s wide word reaches the floor in the 183
  column, so the seed's own 15 holds and `--check` says `floor`), `eyebrow` **18**, `aboutLabel` **19**, `refNote` **21** (all three
  768-bound, one line), `refNo` **5** (the shared; its tag would hold 22), `para1` 390 (open at 400).
- **No ledger row**: nothing for `INLINE_OFF`, `INLINE_PART` or `PHOTO_OFF`.

**The proofs** (2026-12-12):
- **`inline-probe --theme Midcentury --layout 1 --cat bio --width 1440,768 --check`**: 6 slots hit at each width, 0 WRONG / NOT-RESTORED /
  MISSING / UNREACHED / COVERED, 0 dead click, 0 unhit, PASS. **`focus-probe … --prime --check`**: 6 controls a width, 0 failing, PASS.
  **`photo-probe` `--check`, `--blank`, `--drop`**: 1 slot a width, PASS.
- **`reach.mjs 9`**, **`limits.mjs`** as above.
- **Two-server digest:** `a8b4f76` (section 1) on one Vite port against the branch on another, themes **0–9**, every category × layout ×
  width, the footer once more at `page=2`: **3 of 1,440 files differ**, the theme-9 bio at layout 1 at three widths, after the port /
  `?t=` / `?|` normalisation (no file empty). Themes 0–8 zero rows; theme 9's other categories and the bio's layouts 2–4 unmoved. The
  `&live=1` bio pair, run one side at a time: **3 of 120**, the same three.
- **The published tab** (`page-check Midcentury 0`: 0 errors, `About → #bio` lands, no sideways overflow at 390), and the bio measured
  in it at five windows: 769 tall with the card at 49 / 1342.1 at 1440, the same card centred at 1920 (the surplus pads the cream either
  side), zoomed at 1300, 769 at 768 and 1568.8 at 390.
- **The held seats, rendered** (`&cj=` at three widths: the eyebrow emptied, both chips, `refNote` alone, `aboutLabel` with `para1`):
  the heading's top and the root's height equal the seeded run's every time. A short `refNote` (`Bio_01`) stacks under `001` at 768.
- **`photo-aspect.mjs --theme Midcentury --layout 1 --cat bio --check`**: PASS (the 768 photograph frames at 0.44, its own box).
- **`npm run build`** and **`build:standalone`** pass (16,959,360 bytes, +5,713 on section 1's).
- **The pictures** (the session's scratchpad): the frames, the before (Lime's bio in Midcentury's tokens, 698.77 / 1040.73 / 704.27 tall)
  and the after at three widths; the after matches the masters but for the 768 hairline above.

### Conventions section 3 inherits

- **The stage and the cell grid are the bio's and the hero's**: the root as the stage (`content-box`, `s.surplus`, `vm.pad` `0px` in
  `EncoreBuilder.jsx` beside the bio's line), the card a grid on a hairline ground with rows `minmax(<frame>, auto)`; art and photographs
  absolute in their cells.
- **Read a frame's row against its content before trusting it**: a Figma text box rounds a 1.6 line height up (25.6 → 26), so an import's
  cell can overflow its own row by a few px and hide a hairline. Our rows land on the browser's numbers; record the difference.
- **Centred or padded**: the bio centres its card in a 769 box at 1440 and 768 and pads it at 390 (`justify-center` on the section in the
  design context). Read each section's.
- **Pieces in the kit** (inline in `MidcenturyBio`, not yet lifted): the `■` eyebrow (`s.secEyebrow`, `s.ac`), the navy tag
  (`s.onScheme[8].bg` / `s.acFg`) and the outlined box, Space Mono Italic labels. Lift one only when a later section really matches.
- **Hold a `space-between` column's seats** with `minHeight` on each row's wrapper (the user's call for the bio).
- **`IDENTITY_CHARS` rows count even where `IDENTITY_READS` says a design prints nothing**: `identityCap` reads the caps alone, so a section
  whose layout 1 prints none of the header's keys writes `null` at design 0.

### For the user (section 2)

1. **The 768 bio draws the hairline under the About cell**, which the frame's import covers (its paragraph box rounds to 26 px lines and
   overflows its row by 3 px). The 1440 frame draws that rule; ours is the same card at every width.
2. **The heading's cap is the seed's 15**: at 768 a fifteen-letter heading with a wide seven-letter word reaches the 75 % floor in the
   183 px column, so 16 would be refused there; 1440 and 390 would hold 21.
3. **`About` is editable** (your call), cap 19, one line at 768.

### Settled in section 3 — the media

**The verdict: an own tree, `MidcenturyMedia`** (`EncoreSection.jsx`, dispatched from `Media` after its hooks and seam, behind Headliner's and
Backline's lines), as predicted. The three masters read (2026-12-13, `208:35847` · `208:39726` · `208:41840`; `get_design_context` on each,
browser widths of the head's and the titles' strings). The full record is `notes/media.md`, *Midcentury · layout 1*; the decisions:

- **The user's call: the card keeps the frame's height and the photograph shrinks** (2026-12-13, *Photo shrinks*, the recommendation). The
  card names the cued track, `MANCHESTER AT 3AM`, two lines at 1440 where the frame's *Night Rain* takes one, so the photograph, a square
  in the flex remainder, is 325.93 there and the frame's 381.75 / 310 at 768 / 390. At 1440 the card's height is the list's own
  (`calc(u(625.47) + 6px)`: the frame's 632.375 is Figma rounding the title block to 66), so the feet meet.
- **The frames' copy is fields, seeded, uncased, not drawn when emptied**: `eyebrow` *Top tracks* and `countLabel` *featured* gain
  `Midcentury: [0]` (Backline's / Headliner's / Lattice's keys; the numbers are `data-markup`, `INLINE_PART`), and the heading is seeded with
  the frame's words **without the full stop** (`HEADINGS_MIDCENTURY`, `sectionVm` and `fieldSeed`). The resting track is row 02
  (`vm.mediaCue`), the cover its art (session 0's `MIDCENTURY_TRACK_ART[1]`).
- **The inks are the masters'**: the head, the lit row, the card's type and the rail are white (`scheme/5/text2`), not cream; the hairlines
  and the lit play's border `grid/line` at 1440 and clay narrow; the transport's outline the card cream at 1440 and white narrow.
- **The head's measure**: at 1440 the room beside the pair (the frame's box is the seed's own width); at 768 / 390 the text boxes' fixed
  448.28 / 245.59 (two lines). Fitted to the widest word. The 768 pair stays inside the gutter (the frame overflows it by 7.6).
- **Titles and releases wrap at every width** (the 390 frame wraps both); rows are `minmax(<frame>, auto)`.
- **Read back** (frame px, the preview at `theme=9`): **1057.67 / 1552.14 / 1616.59** (frame 1055.98 / 1552.2 / 1617.4): the 1440 strip's line
  is 85.5 (+0.45) and the six hairlines are unscaled (+1.3); the 390 pair sets 44.5 against 45. The card 631 / 543.84 and the cover 381.75 /
  310 exact narrow; rows 125.08 / 92 / 119.98.
- **Caps**: heading 19, eyebrow 25, countLabel 23, `tracks.title` 29 and `tracks.sub` 40 (`--extra-lines`, the 390 wrap), the artist line
  `IDENTITY_CHARS.media.title` `[38, 11, 21, 31]`. Layouts 2–4 written out as they resolved before (`specAt` reads `'*'` ahead of the
  Headliner fallback, so title and heading were `'*'`'s, not Headliner's).
- **Ledger**: `INLINE_OFF` `Midcentury.0.media.tracks.sub` (derived value); `PHOTO_OFF` none.

**The proofs** (2026-12-13):
- **`inline-probe --theme Midcentury --layout 1 --cat media --width 1440,768 --check`**: 8 slots hit a width, 0 WRONG / NOT-RESTORED /
  MISSING / UNREACHED / COVERED, 0 dead click, 5 off, PASS. **`focus-probe … --prime --check`**: 19 controls a width, 0 failing, PASS.
  **`photo-probe` `--check`, `--blank`, `--drop`**: 5 slots a width, PASS. **`photo-aspect`**: PASS.
- **`limits.mjs`** as above (`--check` 0 failing, `--seeds` 0 over). **`reach.mjs 9`** (9,444 renders): the media's moved keys are
  `eyebrow` and `countLabel` at layout 1 alone and `chipLabel` at layout 2, as the rows say. Two whole runs died mid-way with *Target closed*
  (a headless-shell crash: the same queries render alone in 0.4 s, a fresh Vite server did not cure it, and a third run went through).
- **Two-server digest:** `e0d0e97` (section 2) on one Vite port against the branch on another, themes **0–9**, every category × layout ×
  width, the footer once more at `page=2`: **3 of 1,440 files differ**, the theme-9 media at layout 1 at three widths, after the port /
  `?t=` / `?|` normalisation. Both runs' browsers died at the end, leaving theme 9's mobile tail as section 2's files (30 / 24 older
  than the run); theme 9 at mobile was digested again into a fresh folder, both sides complete: **1 of 48**, the media at layout 1. The
  `&live=1` media pair, one side at a time: **3 of 120**, the same three.
- **The published tab** (`page-check Midcentury 0`: 0 errors, the player plays: `paused: false`, the rail moved; `Top Tracks → #media`
  lands). At 1920 the strip runs 0–1920 and the card's and list's feet meet (961.3 / 961.27). A click on row 04 lights row 04 alone with the
  pause glyph, the card reads `Echo & The Floor`, and Song-4 plays.
- **Stress** (three widths): `&n=8`, `&n=0`, a 17-letter one-word title and a 29-character cued title: the card's height holds every time,
  no box overflows, a one-word title shrinks.
- **`npm run build`** and **`build:standalone`** pass (16,968,347 bytes, +8,987 on section 2's).
- **The pictures** (the session's scratchpad): the frames, the before (Lime's media in Midcentury's tokens, 1139.2 frame px (933.52 on the
  canvas) / 1443.30 / 1129.80 tall) and the after at three widths; the after matches the masters but for the named departures above **and the cover's cream ring** (a 1 px
  light edge round the card's photograph, baked into session 0's `midcentury-cover.jpg`; the frame's cover is unstroked: *For the user* 3).

### Conventions section 4 inherits

- **Everything section 3 inherited holds** (the stage, the hairline grid, reading a row against the browser's line, the kit, held seats,
  `IDENTITY_CHARS` at design 0).
- **A band that starts at the section's top bleeds through the surplus**: `margin: 0 calc(-1 * surplus)` and padding of the surplus plus the
  gutter (the media's head strip). Check it at 1920 in the published tab; the harness and the digest run at surplus 0.
- **`specAt` reads `'*'` before Midcentury's Headliner fallback**: a spec with a `'*'` row was never Headliner's for Midcentury. Write
  layouts 2–4 as what `specAt` resolved, not as Headliner's row.
- **An empty photograph slot on navy** takes `style={{ background: s.box1 }}` on the `Photo` itself (`notes/templates.md`).
- **A Figma box that hugs its text** (the media card's title block, 188.89 wide) is the seed's width, not a measure: give the copy the
  container's width, or a longer word breaks.
- **Session 0's photographs carry a light 1–2 px ring on some edges** (the export bled the page): `midcentury-cover.jpg` (366 square, a cream
  ring), `track-1`, `track-3` and `shot-1` on their left / top edges, `bio` on its left. The frames draw no stroke (the cover node
  `208:35944` is unstroked). The gallery (section 4) shows `shot-1` large: re-export or trim before judging its pictures (*For the user*).
  **Fixed in section 4** (user call: re-export all): every file is its fill with the transparent margin cropped.

### For the user (section 3)

1. **The player card names the cued track, `MANCHESTER AT 3AM`**, not the frame's *Night Rain* (in no list), and keeps the frame's height
   (your call), so at 1440 the photograph is 326 square where the frame's is 364.
2. **The counter's word is lower-case `featured`** as the frame types it (Paperback's seed); the eyebrow, the counter and the heading are
   editable and drop when emptied.
3. **Session 0's exported photographs show a light 1–2 px ring** round some edges (the cover's is visible on the navy card). A re-export at
   the frames' crops, or a 1 px trim, would remove it; not done here, since it touches the gallery's pictures too. **Done in section 4**
   (your call: re-export all).
4. **The desktop section is 1.7 px taller than the frame on the canvas**: the six list hairlines stay 1 px where the frame's scale to 0.82.

### Settled in section 4 — the gallery

**The verdict: an own tree, `MidcenturyGallery`** (`EncoreSection.jsx`, dispatched in `Gallery`'s `if (s.v0)` after the seam, behind
Backline's line and in its shape), Lime's *Photo viewer* inventory as predicted. The three masters read (2026-12-13, `208:35970` ·
`208:39850` · `208:41964`). The full record is `notes/gallery.md`, *Midcentury · layout 1*; the decisions:

- **The user's calls** (2026-12-13, each the recommendation): **re-export all the photographs** (the ring: each Figma fill is a PNG with a
  transparent 1–2 px margin, which session 0's JPEGs flattened onto white; 14 files re-encoded from their fills with the margin cropped, q80,
  their own commit `08dc2cc`); **slot 2 is the viewer** (`MIDCENTURY_PHOTOS.gallery[1]` is `midcenturyViewer`, the canvas opens on it,
  `midcentury-shot-2.jpg` removed); **a visitor's pick rings its tile in 3 px rust** inside, none on the canvas or at first paint; **the
  credit is one field** (`railLabel`, seeded `{name} · gallery` by `galleryCreditMidcenturyOf`, `sectionVm` and `fieldSeed`).
- **The frames' copy is fields, seeded, uncased, not drawn when emptied**: `kicker` *Media* (`EYEBROWS.Midcentury.gallery`, session 0's row,
  read now), `railLabel` (above), `backLabel` and `sourceLabel` (the shared seeds, the frame's words); the services' names stay literals.
  The heading is the shared seed, the frame's words. No `in` row changed: every key already reached Midcentury's layout 1.
- **The inks are the masters'**: the open row's label and square white (`scheme/5/text2`), the next square's arrow `#15263A`; the hairlines
  and the next square's border `grid/line` at 1440 and clay narrow. The open row follows `r.on` (a YouTube row while its player stands).
- **The 390 head row is the frame's wrap**: the credit drops 12 under the back link, left-aligned (JP-113's `flex-wrap`, `rowGap` 12).
- **Read back** (the preview, `theme=9`): **708.36 on the 1180 canvas** (the frame × 0.8194 is 707.6; the hairlines stay 1 px), **1331.81** and
  **962.31** (frame 1331.88 / 962.38). Head 77.85 / 59 / 38 px, rows 87.72 / 72 / 72, the back link 179.69 (frame 179.0 on the canvas) /
  218.28 / 218.41, the viewer 713.78 × 536.84 at 768 and 340 × 255.73 at 390, tiles 101.11 / 47.72.
- **Caps**: heading 16 (the seed), kicker 36, sourceLabel 15, backLabel 31, railLabel 42, `IDENTITY_CHARS.gallery.title` 42 at layout 1.
  Layouts 2–4 written as `specAt` resolved them before (`'*'` first, Headliner's heading row where no `'*'`).
- **Ledger**: `INLINE_OFF` and `PHOTO_OFF` gain no row.


**The proofs** (2026-12-13):
- **`inline-probe --theme Midcentury --layout 1 --cat gallery --width 1440,768 --check`**: 5 slots hit a width (kicker, heading, sourceLabel,
  backLabel, railLabel), 0 WRONG / NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead click, 0 off, 7 unhit literals, PASS.
  **`focus-probe … --prime --check`**: 8 controls a width, 0 failing, PASS. **`photo-probe`** `--check`, `--blank` (7 appended) and `--drop`:
  7 slots and 9 clicks a width, PASS (the viewer 142 of 144 points open, under its two squares). **`photo-aspect`** (1440, 768, 390): PASS.
  (A zsh loop of `$m` passes `--blank --check` as one argument: the first `--blank` / `--drop` runs were plain runs, re-run one by one.)
- **`limits.mjs`** as above (`--check` 0 failing, `--seeds` 0 over). **`reach.mjs 9`** against `526ae7f` on a second Vite port (9,444 renders
  a side): one row moved, `gallery.sourceLabel` now reaching layout 1 at all six renders (Lime's narrow rows were icon-only, 2 of 6); no
  `in` row changes. The first run died with *Target closed* at its start; a restarted Vite server cured it.
- **Two-server digest:** `526ae7f` (section 3) against the branch, themes **0–9**, every category × layout × width, the footer once more at
  `page=2` (every file this run's): **12 of 1,440 differ**, all the theme-9 gallery: layout 1 at three widths, and layouts 2–4 at three
  widths by **one cell each**, tile 2's picture (`shot-2` → `viewer`, the slot-2 call), with no geometry change. The re-exported photographs
  moved nothing in the header, bio or media (the before side predates them). The `&live=1` gallery pair, one side at a time: **12 of 120**, the
  same twelve.
- **Live** (the harness, `&live=1`, 1440 and 390): it opens on the viewer picture with no ring; the next square goes to slot 3 and rings it,
  thumbnail 5 shows and rings slot 5, the back link returns to slot 1. **With a YouTube and an Instagram link** (`&cj=`, 1440 and 390): the YouTube row
  swaps in the player, which fills the figure exactly (534.77 × 402.2 / 340.03 × 255.73), the two squares go, no tile is ringed, and the navy
  bar and `×` move to the YouTube row (Gallery cream with `+`); a thumbnail, the back link and the Gallery row each leave the video; Instagram
  is an `<a>` (`target=_blank`, navy, no underline) and the unfilled TikTok row is absent; no error. **The media's cover** on its navy card,
  re-taken at 2x after the re-export: no light edge (section 3's *For the user* 3 is closed). **The published tab** (`page-check Midcentury 0`: 0 errors; the gallery's
  walk moves the pick on Back, previous and next, the other three clicks idempotent). At **1920** the section is 863.38 tall, the content
  centred (the head at 289.33, the credit's end at 1630.63: 240 + the frame's insets); only the Gallery row stands, the sample page filling
  no social link.
- **`npm run build`** and **`build:standalone`** pass (17,054,080 bytes, +85,733 on section 3's): the viewer picture is inlined for the first
  time (+121,315 of base64: section 3's build dropped the unused `MIDCENTURY_VIEWER`), shot-2 leaves (-24,743) and the re-exports save ~19 KB.
- **The pictures** (the session's scratchpad): the frames, the before (Lime's *Photo viewer* in Midcentury's tokens, 727.36 / 1080.97 /
  763.03 tall) and the after at three widths; the after matches the masters but for thumbnail 2 (the viewer picture, your call) and the
  narrow strips (seven photographs where the frames repeat the first, an import leak).

### Conventions section 5 inherits

- **Everything section 4 inherited holds** (the stage, the hairline grid, held seats, `specAt`'s `'*'` first, the kit, `IDENTITY_CHARS` at
  design 0). The photographs carry no ring now: judge a picture as drawn.
- **An own tree after a seam with a resting state takes Backline's dispatch shape** (`at` the seeded resting slot unless a live pick, the
  ring only on a live pick); the published page hides unfilled social / outbound rows, so a section that lists them looks shorter there.
- **A Figma fill is an RGBA PNG with a transparent margin**: crop it by mean alpha (≥ 245) before encoding a new photograph.
- **Pass a flag list to a script through `${=VAR}` in zsh**, or run each mode on its own line.

### For the user (section 4)

1. **Thumbnail 2 is the frame's viewer picture** (singing at the microphone), not the frame's second thumbnail (your call); the frame's
   second photograph (`midcentury-shot-2.jpg`) is removed from the repository.
2. **No tile is ringed on the canvas or at first paint**; a visitor's pick rings its tile in 3 px of rust (your call; the frames ring none).
3. **The credit `Kai Mercer · gallery` follows the name until typed** (your call: one field); emptied, it is not drawn.
4. **On the published page only the Gallery row shows until YouTube, Instagram or TikTok links are filled** (the shared rule), so the left
   column there is shorter than the frame's four rows.
5. **A name over 32 characters seeds a credit longer than its 42-character cap**, so the credit is cut with `…` on the page (the name's
   own cap there is 42, and a typed credit is the artist's to shorten). Paperback's `{name} gallery` has the same shape.
6. **The standalone grew by 86 KB**, almost all of it the viewer picture, which is now shown.

### Settled in section 5 — the repertoire

**The verdict: an own tree, `MidcenturyRepertoire`** (`EncoreSection.jsx`, after `MidcenturyGallery`, dispatched in `Repertoire`'s own-tree
line after the seam, beside Backline's), handed the seam's `g`. The three masters read (2026-12-13, `208:36040` · `208:39920` · `208:42033`).
The full record is `notes/repertoire.md`, *Midcentury · layout 1*; the decisions:

- **The user's call** (2026-12-13, the recommendation): **the search hint draws at the global .45** (no `--ph` join; the frame's `#757575`
  is about .6 of the navy on cream), as Headliner's and Backline's.
- **The diamonds are a blend, not a third shape**: the frame's svg puts the rust rhombus in a `mix-blend-mode: multiply` group. `McDiamonds`
  takes `blend="multiply"`; the svg does not isolate it, so the rust multiplies with the cream as in Figma (sampled equal: `#DDA28C`,
  `#B63510` overlap, `#C74D1A` lower lobe).
- **The frames' copy is fields**: `eyebrow` *Repertoire* (`EYEBROWS.Midcentury.repertoire`, session 0's row, read now: `in` and `chars` gain
  a Midcentury row, and a hint); the count is the shared `heading` (*N Songs*, the seam's `g.title`, which follows a chip and the search);
  the chips are the songs' tags, the artist tag the song's `artist`. The search hint, *All* and the empty lines stay literals.
- **The seam keeps search, chips, pager and their keyboard and rings**; four seam conditions name Midcentury (dispatch, `perPage` 12,
  two columns at 768, `pageWindow`'s keep-4). The rings are navy: the chips' and pager's `--hvRing`, the search's `currentColor`.
- **A row title fits like the frame**: a phrase wraps beside the tag, a single word too wide for the room shrinks (`vm.songs[].ems`, the
  widest word's `spartanEms`), which reproduces 768's *Superstition* at 18.85 (frame 19) and *September* at 16.31 (frame 16).
- **A short column is closed with cream cells**, or the hairline ground shows as a block.
- **The pager holds no seat** (every template's rule): the seeded twelve stand 36 lower than the frame's at 1440 and 768 and the 390 section is
  72 short (1660.91 against 1733.1). With 37 songs the pager stands where the frame's does (768: 899.47 against 899.5; 390: 1732.91).
- **Read back** (the preview, `theme=9`): **874.34 on the 1180 canvas** (1067 × 0.8194), **1067** and **1660.91** (no pager); the 768 head:
  the count 584.41 wide at 66, the diamonds 115.39 at 626.5, the search 420 × 54 at 302.59, chips 66.17 / 109.8 / 74.91 / 118.52 (frame
  66.19 / 109.84 / 74.92 / 118.56); 390: `Birthdays` on a second row, as the frame's.
- **Caps** (`limits.mjs repertoire --themes=9 --designs=0 --extra-lines=songs.title`): `heading` 10, `songs.title` 17, `songs.artist` 22,
  `eyebrow` 26; `--check` 0 failing, `--seeds` 0 over. Layouts 2–4 of every touched spec written as `specAt` resolved them before (Headliner's
  rows: none of them names `'*'`). **No `IDENTITY_CHARS.repertoire` row**: the section prints none of the header's keys.
- **Ledger**: `INLINE_OFF` gains `Midcentury.0.repertoire.songs.length` (only layout 3 prints a length); `PHOTO_OFF` none.


**The proofs** (2026-12-13):
- **`inline-probe --theme Midcentury --layout 1 --cat repertoire --width 1440,768 --check`**: 26 slots hit a width, 0 WRONG / NOT-RESTORED /
  MISSING / UNREACHED / COVERED, 0 dead click, 30 off (the lengths, the derived tags), 17 unhit literals, PASS. **`focus-probe … --prime
  --check`**: 44 controls a width, 0 failing, PASS. **`photo-probe`** `--check`, `--blank` and `--drop` (each on its own line) and
  **`photo-aspect`**: PASS (no photo slot).
- **`limits.mjs`** as above. **`reach.mjs 9`** against `aee9832` on a second Vite port (9,444 renders a side): one row moved,
  `repertoire.eyebrow` now reaching Midcentury's layout 1, the new `in` row.
- **Two-server digest:** `aee9832` (section 4) against the branch, themes **0–9**, every category × layout × width, the footer once more at
  `page=2` (1,440 files a side, every one this run's): **3 differ**, theme 9's repertoire layout 1 at three widths. The `&live=1`
  repertoire pair, one side at a time: theme 9's three, plus seven Paperback renders by 0.1 px of Figtree text width; re-rendered, theme 6
  is 0 of 12 against the base and 0 of 12 against a base rerun (the font-timing noise the memory note names).
- **Live** (the harness, `&live=1`, 37 songs, three widths): the pager stands (`← 1 2 3 4 →`, the numbers stretching at 390), turns by
  arrow and number and holds still; a chip filters (Pubs: 12) and the count follows; an unmatched search draws *No songs match that.*;
  7, 1 and 0 songs close the short column in cream or draw *No songs yet.*; no overflow, no error.
  **240 songs, the frames' own state** (`&n=240`, three widths): `240 Songs` at the frame's size (86.86 on the canvas, 66, 43), the pager
  `← 1 2 3 … 20 →` at 768 from x 26.11, y 899.47 (frame 899.5) in 44 cells, the `…` bordered and out of the tab order; pages 10 and 20 draw
  `1 … 10 … 20` and `1 … 18 19 20` with the pager still; at 390 the numbers 43.6 wide (the room left after the arrows), no overflow, the
  section 1732.91 (frame 1733.1). The pager on the published sample page never draws (twelve songs): its proof is the harness's. Tab walks the search, the chips, the
  arrows and every page, each ringed navy (2 px), Enter turns the page and keeps the focus.
- **The published tab** (`page-check Midcentury 0`: 0 errors; the chips' walk moves the section on Weddings, Pubs and Birthdays, All
  idempotent). At **1920** the section is 1066.39 tall, the content centred (the head at 289.33: 240 + the frame's 48.96); a search for
  *queen* leaves two songs, Weddings six, Space on a chip filters, Tab walks search → chips; no overflow, no error.
- **`npm run build`** and **`build:standalone`** pass (17,061,238 bytes, +7,158 on section 4's 17,054,080: code alone).
- **The pictures** (the session's scratchpad): the frames, the before (Lime's *Song list* in Midcentury's tokens, 758.97 / 882.83 / 906.14
  tall) and the after at three widths; the after matches the masters but for the count and the pager (the seeded twelve songs, below).

### Conventions section 6 inherits

- **Everything section 5 inherited holds.** A list on hairlines that can run short closes its column with cream cells.
- **A seam with a pager keeps it**: the own tree takes `pagerKeyboard` / `heldPages` and the seam's `onPage` / `onStep`, and rings in navy
  through `--hvRing`; the map's pager (`← 1 2 3 →`, `1` and `→` clay-filled) is the same recipe with the map's own colours.
- **`McDiamonds`' `blend`** is read off the frame's svg (`mix-blend-mode` on the group), never guessed from the overlap colour.
- **A line of type that must shrink a single word** uses the repertoire's container recipe (an inline-size box, `min(1em, 100cqi / ems)`).

### For the user (section 5)

1. **The search hint draws at .45** (your call), a little lighter than the frame's grey.
2. **The count reads the page's songs** (*12 Songs* on the sample page, the frame's *240 Songs* a picture of a long list), and **the pager
   draws only past twelve songs**, so the sample page stands 36 lower than the frame at 1440 and 768 and 72 shorter at 390. With more songs
   it matches the frame.
3. **A single word too wide for its row shrinks**, as the frame's *Superstition* and *September* do at 768; a phrase wraps.
4. **The artist tag stops at 60 % of its row** and ends in `…` past that (the frame's longest, *Earth, Wind & Fire*, fits at every width).

### Settled in section 6 — the map

**The verdict: an own tree, `MidcenturyMap`** (`EncoreSection.jsx`, before `EventsMap`, dispatched in its `if (s.limeTree)` after the seam,
ahead of Backline's), handed the seam's `g` (`shown`, `at0`, `lit`, `onPick`, `win`, `onPage` / `onStep` while live). The three masters read
(2026-12-13, `208:36167` · `208:40051` · `208:42166`). The full record is `notes/map.md`, *Midcentury · layout 1*; the decisions:

- **The user's calls** (2026-12-13, each the recommendation): **at 1440 the list's rows stretch to the card's foot** when no pager draws
  (the 2026-11-12 *two cards one size*); **`Tickets` is drawn only on a gig with an address** (JP-045; the frame draws it on four of five
  rows, the seeded rows have none); **a picked row (live) is ringed 3 px inside in rust** (section 4's gallery ring; no frame draws one).
- **A navy band** (Scheme 8), the town **white** (`scheme/5/text2`, `s.onScheme[5].tx`), not `s.tx`. The head is the repertoire's eyebrow over
  the town fitted one word to a line (the container recipe), the clay `120 mile radius` tag at the head's foot right, under the town at 390.
- **The rings card**: `McTarget` at aspect 1.2 at every width, `width: 100%`; **its dashed rings are now the exported path's** (52 and 108
  dashes, 0.43 of the pitch, one centred on three o'clock, `pathLength`), which close on the circle where session 0's `6.07 8.09` left a seam.
  The target had no caller before, so nothing else moves.
- **The list is on `scheme/3/box1` hairlines at every width** (not `MC_HAIR`), the date tiles clay, rust, navy, brown, navy by the gig's place
  in the whole list (`at0 + i`), the inks per master (a clay tile's day `#15263A` at 1440, `#141414` narrow; a dark tile's `#FBF6EC` at 390).
- **The frame's copy is fields**: `eyebrow` *Shows / coverage* (`EYEBROWS.Midcentury.map`) and `soldLabel` *Sold out* gain `in` rows,
  caps and hints; Midcentury joins `SELLS_OUT` (the panel's Sold out tick). The radius tag, `Upcoming gigs`, the base line and the terms are
  the shared `vm.mapRadius` / `mapListLabel` / `mapBase` / `mapTerms`; the town is the shared `heading` (the map's own place). **The count
  `05 of 12` is derived** (the gigs drawn of the gigs, two digits). `Tickets` and *No upcoming gigs.* stay literals.
- **The pager** is the repertoire's recipe in the map's colours, and **changes seat per master**: outside the list on the navy at 1440 (44
  squares, cream outlines, white type, a white ring), the list's last cream cell narrow (40 squares, navy outlines, a navy ring); `1` and `→`
  clay at every width. It draws only past one page (every template's rule). **The published held stack is the map's own**, not `heldPages`
  (which aligns pages to the start): a short page stretches to the tallest and a cream cell closes it.
- **Read back** (the preview, `theme=9`): the seeded page (five gigs, no pager) **807.06 / 1443.55 / 1329.13**; **the frames' own state**
  (twelve gigs, rows 2–5 linked, live) **808.7 on the 1180 canvas** (985.3 × 0.8194 = 807.4; its seven 1 px hairlines are not scaled),
  **1508.53** (1509.2) and **1394.06** (1395); the 768 target 667.78 × 556.47 (frame 667.776 × 556.469), the 390 one 294.06 × 245.05 (294 × 245).
- **Caps** (`limits.mjs map --themes=9 --designs=0`, the city and time with `--extra-lines`): `heading` 11, `eyebrow` 32, `listLabel` 27,
  `soldLabel` **9** (alone it held 29, but the venue is measured beside the seed: at 390 a 10th letter gives a 22-letter venue a third line,
  and 29 left it one letter a line; 1440 and 768 hold 22 beside 22), `base` 23, `terms` 36, `gigs.venue` 22, `city` 24, `time` 18, `month` 9, `day` 4; `--check` 0 failing, `--seeds` 0 over.
  Layouts 2–4 of every touched spec written as `specAt` resolved them before (Headliner's `heading` and `venue`, `'*'` for the rest).
  **No `IDENTITY_CHARS.map` row**: layout 1 prints none of the header's keys (the town is the map's own place; `who.*` unseen), and `'*'`'s
  `[null, 17]` already leaves design 0 unclamped.
- **The 390 head column holds the town's em box** in 2 px of padding taken from the 14 to the tag (the geometry is unchanged): League
  Spartan's em box runs 0.06em past a .88 line, and a one-letter town at the full 48 otherwise read as running past the column.
- **Ledger**: `INLINE_OFF` and `PHOTO_OFF` gain no row (the radius tag and the count are derived; the probe leaves both unhit).


**The proofs** (2026-12-13 / 14):
- **`inline-probe --theme Midcentury --layout 1 --cat map --width 1440,768 --check`**: 31 slots hit a width, 0 WRONG / NOT-RESTORED /
  MISSING / UNREACHED / COVERED, 0 dead click, 0 off, 2 unhit (the derived `120 mile radius` and `05 of 05`), PASS. **`focus-probe … --prime
  --check`**: 48 controls a width, 0 failing, PASS. **`photo-probe`** `--check`, `--blank` and `--drop` (each on its own line) and
  **`photo-aspect`**: PASS (no photo slot).
- **`limits.mjs`** as above. **`reach.mjs 9`** against `a06321d` on a second Vite port (run one side at a time through a scratch copy that
  retries a crashed page: the stock script died on *Target closed* on both trees, at the old tree's calendar; six jobs retried, 0 on the
  new): three rows moved, `map.eyebrow`, `map.soldLabel` and `map.gigs.soldOut` now reaching Midcentury's layout 1, the new `in` rows.
- **Two-server digest:** `a06321d` (section 5) against the branch, themes **0–9**, every category × layout × width, the footer once more at
  `page=2` (1,440 files a side, every one this run's): **3 differ**, theme 9's map layout 1 at three widths. The `&live=1` map pair, one side
  at a time (120 a side): the same three, nothing else. The canvas digest ran before two later edits that cannot move a seeded render: the
  count dropping with an emptied label (the label is seeded) and `soldLabel`'s cap coming down to 9 (the seed is 8); the live pair ran after
  the first.
- **Live** (the harness, `&live=1`, twelve gigs, the frames' state, three widths): the pager stands (`← 1 2 3 →`), turns by number and by
  Enter, keeps the focus, ringed 2 px white at 1440 and navy at 768 and 390; the section's height (808.7 / 1508.53 / 1394.06) and the pager's
  offset hold on all three pages; page 3's two gigs close the list with a cream cell; the Sold out tag on row 1, `Tickets` on the linked
  rows; no overflow, no error. **The picked row** (a mouse click, three widths): an unlinked row rings 3 px rust, a click on a linked row moves
  the ring there, a second click clears it; page 2 shows no ring, a pick there rings it, and page 1 is clear again. **Long lists** (60 and 100
  gigs, 768 and 390, the first, a middle and the last page): `1 2 … 12` / `1 … 6 … 12` / `1 … 11 12` (and 20's), the section's height the
  same on every page, the `…` not pressable, no overflow. **Short lists**: 0 gigs draws *No upcoming gigs.*; 1 gig; 6 gigs' page 2, one row,
  `01 of 06`, closed in cream at 1440; no overflow, no error.
- **The published tab** (`page-check Midcentury 0`: 0 errors, 0 warnings; the map 985 tall). At **1920** the map is 984.7 tall, the navy edge
  to edge, the content centred (the town at 289.33: 240 + 48.96), the target 606.72 × 505.58; at 1440 985.3 (frame 985.3); no overflow, no error.
- **`npm run build`** and **`build:standalone`** pass (17,071,101 bytes, +9,863 on section 5's 17,061,238: code alone).
- **The pictures** (the session's scratchpad): the frames, the before (Lime's *Map & gig list* in Midcentury's tokens: a map card and a pill
  list, the town navy on the navy, 764.91 / 1118.59 / 1304.19 tall) and the after at three widths, seeded and at the frames' state; the
  after at the frames' state matches the masters.

### Conventions section 7 inherits

- **Everything section 6 inherited holds.** A navy (or other dark) section reads its inks per master off the frame (`scheme/5/text2` white,
  the card cream `#FBF6EC`), never `s.tx` by default.
- **A list's hairline colour is read per section** (`MC_HAIR` on cream, `scheme/3/box1` on navy), and a pager may change seat per master.
- **Art with no caller yet is checked against the frame's export before first use** (`McTarget`'s dashes were not the frame's); pricing's
  shapes (a circle, a semicircle, a triangle) are read off the svg the same way.
- **A fitted League Spartan head whose box ends at its line** gives the em box 2 px (from the gap below, the geometry unchanged), or
  `limits.mjs` reads a short head as running past.
- **zsh does not split `$A`**: a probe chain's flags go in as `${=A}`, or every probe runs its default (Retro, the whole page).

### For the user (section 6)

1. **At 1440 the gig rows stretch to the card's foot** (your call), so the sample page's five rows are a little taller than the frame's 104;
   with more than five gigs they are the frame's and the pager stands below.
2. **`Tickets` is drawn only on a gig with a ticket link** (your call; the sample gigs have none, the frame draws it on four rows).
3. **A picked row on the published page is ringed in rust** (your call; no frame draws one).
4. **The count `05 of 12` is the gigs on the page of the gigs in the list** (the sample page reads `05 of 05`), never typed; emptying
   *List heading* drops the label and the count.
5. **The target's dashed rings now close on the circle** as the frame's do (52 and 108 dashes); nothing else used the target yet.

### Settled in section 7 — the pricing

**The verdict: an own tree, `MidcenturyPricing`** (`EncoreSection.jsx`, before `Pricing`, dispatched in its `if (s.limeTree)` after the seam,
ahead of Backline's), handed the seam's `g` (`shown`, `active`, `pressChip`). The three masters read (2026-12-14, `208:36282` · `208:40167` ·
`208:42282`). The full record is `notes/pricing.md`, *Midcentury · layout 1*; the decisions:

- **The user's call** (2026-12-14, the recommendation): **the Solo / Trio / Band tabs take the keyboard while live**, the repertoire's
  `pressable` recipe (a named button with a tab stop, Enter and Space, `aria-pressed`, a 2 px navy ring), in a `role=group` *Package filter*.
  CLAUDE.md's accessibility exceptions name them.
- **A cream band** (Scheme 2). The head is the map's eyebrow (rust here) over the shared `heading` in **the frame's column** (683.125 / 447.016,
  the whole width at 390), so the seed breaks where all three masters do; the tabs at its foot right, under it at 390. **The tabs are the
  artist's words, so the row wraps**: too wide to stand beside the heading, it drops under it whole and starts at the left (`space-between`).
  2 px navy boxes in px, each pulled 2 up and left so neighbours share one rule (the frame's `Tab:margin`).
- **One hairlined grid, three columns at 1440 and one narrow**; **the hairlines follow each master** (`MC_HAIR` at 1440, clay at 768 and 390);
  a row the packages do not fill closes with cream cells. **The heads are coloured by the package's place in the whole list** (`t.n % 3`:
  navy, rust, clay), so a filter recolours nothing; their type is **white** on navy and rust (`scheme/5/text2`, where row 7 of the table says
  cream) and `#15263A` on clay. The shapes are the frames' svgs (`McCircle`, `McDome`, `McTriangle`, checked against the export).
- **The body**: the blurb and the unit (`/ event` at .7) sibling spans with the space as markup; 41 px feature rows with a px rule given back in
  the foot pad and an 8 px square bullet in the seat's colour; **the filled `Book this set →`**, for which `MidcenturyPill` gained `bg` / `fg`.
  At 1440 the list is the flex remainder, so the buttons meet.
- **The frame's copy is fields**: `eyebrow` *Pricing* (`EYEBROWS.Midcentury.pricing`) gains its `in` row, cap and hint; `unit`
  (`PRICE_UNIT_MIDCENTURY`), `rowCta` (`PRICING_ROW_CTA_PAPERBACK`) and `sub` (`DEFS_MIDCENTURY`) are seeded per template at layout 1, in
  `sectionVm` and `fieldSeed` alike. `tiersSeed` gives the all-Solo `TIERS_BACKLINE`, and Midcentury joins `vm.tierRest`, so the sample deck
  rests on a lit Solo that hides nothing.
- **Read back** (the preview, seeded): **1116.44 / 2110.53 / 2200.84** against 1116.6 / 2112.5 / 2203: the narrow masters are an HTML import
  that rounded text boxes to whole pixels (a 41 price slot for 40.8, a 23 blurb for 22.5), 0.7 a card.
- **Caps** (`limits.mjs pricing --themes=9 --designs=0`, the name with `--extra-lines=tiers.name`): `eyebrow` 36, `heading` 42 (the seed's own),
  `tiers.name` 33 (two or three lines beside the shape, inside its 92), `price` 9, `price.num` 6 (measured 9, held at what it read before), `tags` count 3 (the
  seed's floor), `feats` 31, `unit` 33, `rowCta` 25, `sub` 82; `--check` 0 failing, `--seeds` 0 over. Layouts 2–4 as `specAt` resolved them
  before (Headliner's `heading`, `name`, `price`, `unit`, `rowCta`; `'*'` for `tags`, `feats`, `sub`). **Re-checked beside the neighbours**:
  three 26-letter tabs with a 42-letter heading, a 32-letter name beside the shape (three lines at 390) with a 10-letter price: no overflow at any width.
  **No `IDENTITY_CHARS.pricing` row** (`who.*` unseen).
- **Ledger**: `INLINE_OFF` and `PHOTO_OFF` gain no row.

**The proofs** (2026-12-14):
- **`inline-probe --theme Midcentury --layout 1 --cat pricing --width 1440,768 --check`**: 31 slots hit a width, 0 WRONG / NOT-RESTORED /
  MISSING / UNREACHED / COVERED, 0 dead click, 7 off (the derived `tiers[].tags`, the shared `*.*.` row), 3 unhit (the tabs' derived
  `Solo` / `Trio` / `Band`), PASS. **`focus-probe … --prime --check`**: 38 controls a width, 0 failing, PASS. **`photo-probe`** `--check`,
  `--blank` and `--drop` (each on its own line) and **`photo-aspect`**: PASS (no photo slot).
- **`limits.mjs`** as above; the full `--check` ran before the head row's last edit (`space-between`), so the head's keys (`heading`,
  `eyebrow`, `tiers.tags[]`, `tiers.tags#`, `tiers.name`) were re-checked after it: 0 failing. **`reach.mjs 9`** against `c5f0587` on a second Vite port (the scratch copy, one side at a time, both exit 0):
  one row moved, `pricing.eyebrow` now reaching Midcentury's layout 1, the new `in` row.
- **Two-server digest:** `c5f0587` (section 6) against the branch, themes **0–9**, every category × layout × width, the footer once more at
  `page=2` (1,440 files a side, every one this run's, none empty): **3 differ**, theme 9's pricing layout 1 at three widths. The `&live=1`
  pricing pair, one side at a time (120 a side): the same three, nothing else.
- **Live** (the harness, `&live=1`, three widths): the sample deck rests on a lit Solo (`aria-pressed`), a press on Trio filters to two cards
  (at 1440 a cream cell closes the row), a second press clears it; Tab reaches the tabs (a navy 2 px ring, none on a mouse press), Enter
  lights Band, Space clears it without scrolling the page; the Book buttons link `#form`; no console error. The ring on a middle tab draws over
  both neighbours (its left side is navy on a lit Solo).
- **The published tab** (`page-check Midcentury 0`: 0 errors, 0 warnings, the pricing 1115 tall, the three tabs pressed). At **1920** the
  pricing is 1114.6 tall, the cream edge to edge, the content centred (the heading at 289.33: 240 + 48.96), the grid 1341.3 wide; at 1440
  1115.4 (frame 1116.6), the tabs' right edge 1391.05 (1391.04), the grid 1342.09 (1342.08); no overflow, no error.
- **`npm run build`** and **`build:standalone`** pass (17,077,816 bytes, +6,715 on section 6's 17,071,101: code alone).
- **The pictures** (the session's scratchpad, `pics7/`): the 1440, 768 and 390 frames, the before (Lime's *Package cards* in Midcentury's
  tokens: three rounded cards, an orange sentence-case head and pill chips) and the after at three widths;
  the after matches the masters.

### Conventions section 8 inherits

- **Everything section 7 inherited holds.** Inks per master (white `scheme/5/text2` on navy and rust, `#15263A` on clay), hairlines per
  master, art checked against the export, 2 px of em box for a fitted head whose box ends at its line, `${=A}` in zsh.
- **A row of the artist's words wraps.** A control row that sits beside a head (tabs, chips) is `flex-wrap` with the head and
  `space-between`, so it drops under the head whole and starts at the left; its boxes share their rules by a negative px margin.
- **A narrow master that is an HTML import reads whole pixels** (41 for 40.8, 23 for 22.5): match the layout, not the rounding.
- **A filled `MidcenturyPill`** is `bg` / `fg`; the outline stays the default (the calendar's `Continue →` and the form's `Book now →` are
  filled rust in the plan's table: `bg={rust}`).

### For the user (section 7)

1. **The Solo / Trio / Band tabs work by keyboard on the published page** (your call): Tab to them, Enter or Space to press, a navy ring.
2. **The tabs are your packages' tags, so they wrap**: tags too long to stand beside the heading put the row under it, at the left.
3. **The cards' colours follow each package's place in your list** (navy, rust, clay, then again), so filtering never recolours a card; a
   fourth package starts a second row at 1440, closed with cream cells.
4. **The type on the navy and rust heads is white**, as the frames draw it (the plan's table had said cream).
5. **A long package name wraps beside the shape** (cap 33: two lines, or three with long words at 390, always inside the shape's height); the price stays one run (cap 9).

### Settled in section 8 — the calendar

**The verdict: an own tree, `MidcenturyCalendar`** (`EncoreSection.jsx`, before `Calendar`, dispatched in its own-tree line after the seam,
ahead of Backline's), handed Headliner's `g = { month, cur, line, step, pick }`. The three masters read (2026-12-14, `208:36416` · `208:40304` ·
`208:42419`). The full record is `notes/calendar.md`, *Midcentury · layout 1*; the decisions:

- **The user's calls** (2026-12-14, each the recommendation): **follow the frame at 390** (no hairline between the month cell and the foot,
  as the master draws it); **mouse only** (the arrows and days take no keyboard, as every other calendar); **Continue held to 12** (it measures
  29, and the 390 line keeps its room).
- **Each master's own grid** (the table's row 8 said both panels went at 390; the 768 master drops the dot panel too): 6 / 3 / 3 of 12 columns
  at 1440, 8 / 4 at 768, the month cell alone at 390. **The hairlines follow each master** (`MC_HAIR` at 1440, clay at 768 and 390).
- **The month is the head**: League Spartan 52 / 42 / 34 between two 48 outlined squares, fitted by `month.ems` (a new Midcentury arm in
  `calMonths`, `spartanEms` of the upper-cased label plus its tracking) with 8 of air a side. No heading (the "Book Now" line and `heading`'s
  `in` exclude Midcentury's layout 1) and no eyebrow (`EYEBROWS.Midcentury` has no calendar row).
- **The grid is whole weeks** (cream lead and tail cells), the picked day a rust cell under white type, a blocked day's numeral alone dimmed
  to .38. The panels are pinned to the five-week month's height, so a six-week month grows the grid inside the cell at 1440 and 768 and the
  card at 390 (+61).
- **The frame's copy is fields**: `cta` `Continue` (`CAL_CTA_LATTICE`, widened in `sectionVm` and `fieldSeed`), `prompt`, `time`; `image` not
  read at layout 1 (`in: { Midcentury: [3] }`). No new seed constant.
- **Read back** (the preview, seeded): **835.61 / 834.97 / 680.91** against 835 / 835 / 681; the month sets 254.1 at 1440 (the frame's box
  254.09), the picked cell 82.77 × 60, the foot's line three lines at 390 with the master's breaks.
- **Caps** (`limits.mjs calendar --themes=9 --designs=0 --extra-lines=time,prompt`): `time` 15 (a judgement: the longest date keeps four
  lines at 390 beside the seeded `Continue`, five beside a 12-letter button), `prompt` 44, `cta` 12 (measured 29, held); `--check` 0 failing (re-run after the last source edit), `--seeds` 0 over.
  Layouts 2–4 as `specAt` resolved them before (Headliner's `time` and `prompt`, `'*'`'s `cta`). Re-checked beside the neighbours (a 15-letter
  time on September 30 with a 12-`W` button, five lines at 390; a clamped 44-letter prompt beside `Book it now!`): no overlap. **No `IDENTITY_CHARS.calendar` row**.
- **Ledger**: `INLINE_OFF` gains `Midcentury.0.calendar.prompt` (Headliner's and Backline's row); `PHOTO_OFF` none.

**The proofs** (2026-12-14):
- **`inline-probe --theme Midcentury --layout 1 --cat calendar --width 1440,768 --check`**: 2 slots hit a width (`time`, `cta`), 0 WRONG /
  NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead click, 1 off (`prompt`), PASS. **`focus-probe … --prime --check`** at 1440 and 768:
  4 controls a width, 0 failing, PASS. **`photo-probe`** `--check`, `--blank` and `--drop` (each on its own line) and **`photo-aspect`**:
  PASS (no photo slot).
- **`reach.mjs 9`** against `0403ce6` on a second Vite port (the scratch copy with `ONLY=calendar`, one side at a time, both exit 0, 576 renders a side;
  the stock full run was stopped after 24 minutes, since no other section's code changed and the digest moved nothing else): three rows
  moved, each intended: `calendar.cta` now reaches layouts 1 and 3 (the folded 3), `calendar.heading` leaves them, and `calendar.image` reads
  layout 4 alone. `FIELDS` agrees (`cta` `'*': [0, 3]`, `heading` `'*': [1, 2, 3]`, `image` `Midcentury: [3]`).
- **Two-server digest:** `0403ce6` (section 7) against the branch, themes **0–9**, every category × layout × width, the footer once more at
  `page=2` (1,440 files a side, every one this run's, none empty): **6 differ**, theme 9's calendar at layout 1 and at the folded layout 3
  (`designOf` folds arch 2 onto 1; the after files of the two are byte-identical) at three widths. The `&live=1` pair, one side at a time
  (1,440 a side): the same six, nothing else.
- **Live** (the harness, `&live=1`, three widths, seeded and from today): the arrows walk June 2025 to May 2027 (December 2026 to
  November 2028 from today), dimmed and handler-less at the ends; a pick lights a rust cell and the line follows, a second click unlights;
  a past day takes none; Continue links `#form`; no console error. The 24 months walked at three widths: the least gap to a square 7.98 px.
- **The published tab** (`page-check Midcentury 0`: 0 errors, 0 warnings; the calendar 836 tall at 1440 and 669 at 390, today's December).
  At **1920** the calendar is 835.16 tall, cream edge to edge, the card centred (289.33: 240 + 48.96) and 1341.34 wide; at 1440 835.66
  (frame 835), the card 1342.09 (1342.08); no overflow, no error.
- **`npm run build`** and **`build:standalone`** pass (17,082,560 bytes, +4,744 on section 7's 17,077,816: code alone).
- **The pictures** (the session's scratchpad, `pics8/`): the 1440, 768 and 390 frames, the before (Lime's polaroid calendar in Midcentury's
  tokens: a `Book Now` head, pill days, a `KM` placeholder card) and the after at three widths, seeded and today's December; the after
  matches the masters.

### Conventions section 9 inherits

- **Everything section 8 inherited holds.** Inks per master, hairlines per master (`MC_HAIR` at 1440, clay narrow), art checked against the
  export, a filled `MidcenturyPill` for `Book now →` (`bg={rust}`), `${=A}` in zsh.
- **Read each narrow master's grid, not the table's prose**: the 768 calendar dropped a panel the table kept. The form's card is two cells
  at every width in the table; check whether a narrow master stacks them or drops the semicircle.
- **A cell that dims dims its content, not its ground**: the hairline grid's ground shows through a translucent cream cell.
- **A grid of the artist's items closes with cream cells** (the pricing's row, the calendar's weeks), so the hairlines never end mid-row.

### For the user (section 8)

1. **At 390 the foot sits straight under the month with no line between them**, as the frame draws it (your call).
2. **The calendar's arrows and days are mouse only** (your call), as on every other template.
3. **`Continue` is capped at 12 letters** (your call), so the date line beside it keeps its room on a phone.
4. **At 768 the dotted panel is not drawn**, as the 768 frame draws it (the plan had said both panels stay until 390).
5. **A six-week month makes the phone's card one row taller**; at 768 and 1440 the card keeps its height and the art does not move.
6. **The time after the date is capped at 15** (a judgement, not a measure: the longest date, Wednesday, September 30, keeps the phone's
   line to four lines beside `Continue`, five beside a 12-letter button; nothing overlaps).

### Settled in section 9 — the form

**The verdict: an own tree, `MidcenturyForm`** (`EncoreSection.jsx`, just before `EnquiryForm`, dispatched there after the seam, ahead of
Backline's line), handed the seam's `g` (Lattice's object: the boxes, the date mask, the chip at 0, the refusal, the `role="alert"` line, the
mailto submit and the sent state). No `<form>`. The three masters read (2026-12-14, `208:36578` · `208:40443` · `208:42551`). The full record
is `notes/form.md`, *Midcentury — layout 1*; the decisions:

- **The user's calls** (2026-12-14, each the recommendation): **a refused box turns navy** (its 2 px ring and a 1 px inset, the 50 held; the
  prompt line navy too), since the idle ring is already full rust; **the event-type chips take the keyboard while live** (pricing's tabs'
  `pressable` recipe, `aria-pressed`, a `role="group"` named by the label, `--hvRing` navy); **placeholders at the global .45** (no `--ph`).
- **Each master's own grid**: one hairlined card of two cells, the navy panel 4 of 12 columns and the cream form 8 at 1440 on `MC_HAIR`; at 768
  and 390 the panel stacked over the form in a clay 1 px frame, **with no rule between them** (neither narrow master draws one). The half disc
  stays at every width, each master's own size and seat (checked against the three svg exports).
- **Inks**: every type on the panel is **white** (`O[5].tx`, `scheme/5/text2`, as the frame binds it; the plan's row said cream), the head's
  last word clay and its punctuation white. The boxes' type is navy, so the `.hv-field` ring is navy rather than rust on rust.
- **The head** (League Spartan 46 / 36 / 30, lh .92) wraps by its measure, giving each master's breaks (3 / 2 / 3 lines), and is fitted to its
  widest word against the frame's own text box (`vm.titleWordEms`; `form` joins the Midcentury line). Split at its last space (Backline's cut),
  then the tail into word and trailing punctuation.
- **`MidcenturyPill` gained `as` / `tagProps`** (the seam's `<a href="mailto:">`); its other callers pass neither and are unchanged.
- **The frame's copy was already the seeds** but for two hints: Midcentury joins `formFieldsSeed`'s Backline / Headliner arm (`DD / MM / YYYY`,
  `Approx.`). The role line prints the kicker (`DJ · Live act`), not the frame's `Live band`, every own tree's rule.
- **Read back** (the preview, seeded): **739.75 / 1079.58 / 1338.14** against 739.5 / 1078.5 / 1339.5 (the 768 panel padded 34 / 34 where the
  master's foot reads 33.047, an import residue; 390 1.4 short in the panel's lines). The head sets at the full 46 / 36 / 30.
- **Caps** (`limits.mjs form --themes=9 --designs=0`): `heading` 36 (the seed, a floor; 32 measured at 1440), `fields.label` 36,
  `fields.placeholder` 30, `typeLabel` / `messageLabel` 36, `message` 30 (the canvas hint now wraps, as the live placeholder does), `button` 26
  (walked by hand at 390: the arrow ends 3 px inside the cell; the probe read 31 by the page's edge), `promises[]` 31 (9 rows), `types` 6 chips,
  identity `title` 26 and `kicker` 30 (`IDENTITY_CHARS.form`). `--check` 0 failing (re-run after the last source edit), `--seeds` 0 over. Re-checked
  together at their caps (36-letter labels, nine 31-letter promises, six 15-letter chips, a 26-letter button, the longest name and act type):
  nothing overlaps at three widths. Layouts 2–4 as `specAt` resolved them before: every resolved cap compared old against new (8,840, theme ×
  field × design, identity included), and only Midcentury's form at layout 1 moved.
- **Ledgers**: none. `FIELDS.form.image`'s hint gained a Midcentury line.

**The proofs** (2026-12-14):
- **`inline-probe --theme Midcentury --layout 1 --cat form --width 1440,768 --check`**: 21 slots hit a width, 0 WRONG / NOT-RESTORED / MISSING
  / UNREACHED / COVERED, 0 dead click, 0 off, 2 unhit (the header's name and act type, which the panel prints: Backline's two), PASS.
  **`focus-probe … --prime --check`**: 27 controls a width, 0 failing, PASS. **`photo-probe`** `--check`, `--blank` and `--drop` (each on its own
  line): the avatar, 1 slot a width, PASS. **`photo-aspect`**: `form.image` 1.00 against 1.00 at both widths, PASS.
- **`reach`** against `6ee51ef` on a second Vite port (the scratch copy with `ONLY=form`, one side at a time, both exit 0, 480 renders a side):
  identical, so no `in` row moved.
- **`fieldSeed`** over both trees (every theme × field × design, 8,120): 0 differ. **`formFieldsSeed`** over every theme × design (the
  repeater's own seed, which `fieldSeed` does not reach): 1 differs, Midcentury's layout 1, the two hints.
- **Two-server digest:** `6ee51ef` (section 8) against the branch, themes **0–9**, every category × layout × width, the footer once more at
  `page=2` (1,440 files a side, every one this run's, none empty): **3 differ**, theme 9's form at layout 1 at three widths. The `&live=1` pair,
  one side at a time (1,440 a side): the same three, nothing else.
- **Live** (the harness, `&live=1`, three widths): Tab reaches the chips (a 2 px navy ring), Enter and Space pick, a click picks; an empty
  submit refuses Name, Email and Message (navy, the inset), the prompt under Name, then under Email once a name is typed; a filled submit
  links the full mailto (the picked chip the subject) and swaps the form cell for the sent state, the section held within 0.1 px; *Write
  another* brings the form back. No console error.
- **The published tab** (`page-check Midcentury 0`: 0 errors, 0 warnings; the form 740 tall at 1440 and 1338 at 390; the refused rings, the
  mailto and the sent state read back). At **1920** the form is 739.33 tall, cream edge to edge, the card centred (289.33) and 1341.34 wide;
  at 1440 739.88, the card 1342.09; no overflow, no error.
- **`npm run build`** and **`build:standalone`** pass (17,090,041 bytes, +7,481 on section 8's 17,082,560: code alone).
- **The pictures** (the session's scratchpad, `pics9/`): the 1440, 768 and 390 frames, the before (Lime's split form in Midcentury's tokens: a
  sage panel, a rust card, lime boxes, a pill submit) and the after at three widths, seeded, refused and sent; the after matches the masters.

### Conventions section 10 inherits

- **Everything section 9 inherited holds.** Inks per master (check `text2` against cream: the form's panel binds white), hairlines per
  master, art checked against the export, `${=A}` in zsh, each narrow master's grid read rather than the table's prose.
- **`MidcenturyPill` takes `as` / `tagProps`** now, for a seam that owns the tag (the testimonials' arrows are discs of their own, not pills).
- **A control that takes the keyboard is the user's call**, asked; where it does, it is pricing's `pressable` recipe with `--hvRing` set while
  live, and CLAUDE.md's accessibility line names it.
- **A text the canvas draws inside a box wraps as the live control does** (the message hint), or the cap measures the canvas and not the site.

### For the user (section 9)

1. **A refused box turns navy** (your call): its ring goes from rust to navy and thickens, and the message under it is navy too.
2. **The event-type chips work by keyboard on the published site** (your call), as the pricing tabs do.
3. **The hints in the boxes are the site-wide grey (.45)** (your call), a shade lighter than the frame's.
4. **The line under the name prints your act type** (`DJ · Live act`), as every template does, where the frame types `DJ · Live band`.
5. **Everything on the navy panel is white**, as the frame binds it (the plan's table had said cream).
6. **At 768 the panel's foot is 1 px deeper than the frame's** (34 where the import reads 33.05), and at 390 the section is 1.4 px shorter.
7. **The button holds 26 letters** (the phone's cell beside the arrow), and the head 36, the seed (a fourth line sets past 32 at 1440).

### Settled in section 10 — the testimonials

**The verdict: an own tree, `MidcenturyTestimonials`** (`EncoreSection.jsx`, just before `Testimonials`, dispatched there after the seam, ahead of
Backline's line), handed `{ q, at, paging, step }`. The three masters read (2026-12-14, `208:36656` · `208:40519` · `208:42631`; `get_design_context`
and `get_metadata` on each, the four arrow svgs read for their strokes). The full record is `notes/testimonials.md`, *Midcentury · layout 1*; the
decisions:

- **The user's calls** (2026-12-14, each the recommendation): **the squares are mouse only** (as every template's testimonials and the calendar's
  arrows: `aria-hidden` spans, no tab stop); **the published figure holds the tallest review** (Backline's stacked cell, the others hidden and
  `aria-hidden`), so the squares never move while paging. The canvas draws the one review.
- **Each master's grid, read, not the table's prose**: a fixed 1000 figure between two 48 tracks on a 40 gap at 1440, the track's width (539.8) at
  768, the column at 390 with the squares a centred pair 12 apart and 20 under it. The tracks are held at one review. The content is centred in a
  730 floor padded 96 / 77 / 58 (the frames centre a 315 / 231 / 307 block in 730).
- **Inks per master**: the quote **white** (`scheme/5/text2`; the plan's row said cream) with its last word clay and the `.` white; the tags rust under
  white and clay under navy `#1E3348`; Previous outlined `#FBF6EC` (`comp/card/bg`) at 1440 and white narrow, round a white arrow; Next filled clay, its
  border `grid/line` at 1440 and clay narrow, round a `#15263A` arrow (the frames' strokes are 1.5 with square caps; `McArrow`'s butt caps are the
  gallery's squares', kept for the template's one arrow).
- **The stripe follows each master** (`McStripe`'s first caller): navy 480, clay 240, rust 600, pale blue 120 of 1440 at 1440; two 7-tall rows of halves
  at 768; none at 390. Absolute at the root's foot across its padding box, so it runs through the published surplus (proportional, as the frame's
  `fr` grid).
- **The last word's cut**: the trailing run of punctuation and closing marks comes off first, then the last word, so `encore.` colours `encore` and a
  detached `superb !` still colours `superb` (found by the stress walk). The paragraph's text is the stored copy to the letter.
- **The frame's copy is fields**: `when` (*Reviewed 6 days ago*), `who`, `role` and `quote` are the shared `quotes` columns; the frame prints the first
  review bare, so Midcentury's layout 1 takes **`QUOTES_MIDCENTURY`** (Headliner's mark-less list) through `quotesSeed`. No `in` row changes (layout 1
  reads `quotes` alone).
- **Read back** (the preview, seeded, frame px): **729.99 / 730 / 730** (598.19 on the 1180 canvas). The `when` line at 207.88 / 249.28 / 211.59
  (frame 207.5 / 249.5 / 211.5), the quote 3 / 3 / 4 lines at 78 / 48 / 38 (215.26 / 132.47 / 139.81 tall), the tags at 494.12 / 452.72 / 422.41
  (494.5 / 452.5 / 422.5), 88.07 and 110.76 wide (88.11 / 110.78), the squares at y 341 / 341 / 470.39 and x 48.95 · 1343.06 / 26.11 · 693.89 / 141 · 201
  (frame 341 / 341 / 470.4; 48.96 · 1343.04 / 26.11 · 693.89 / 141 · 201), the stripe 1440 × 14 at 716 and two 768 × 7 rows.
- **Caps** (`limits.mjs testimonials --themes=9 --designs=0`): `who` **42** and `role` **42** (129 / 68 / 42 each: one tag each, the 390 one-line limit),
  `when` **36** (112 / 59 / 36), `quote` held to the shared **190** (open at 400: the band grows past 730). `--check` 0 failing (re-run after the last
  source edit), `--seeds` 0 over. Layouts 2–4 as `specAt` resolved them before (Headliner's `who`, `'*'`'s `role`, `when`, `quote`). **Re-checked
  together at their caps** (a 190-letter quote, 42-letter `W` / `M` tags, a 36-letter `when`), a 36-letter single word, a one-review list and an empty one,
  at three widths, canvas and live: no overflow, no square meets the copy, the squares' top the same canvas and live. **No `IDENTITY_CHARS.testimonials`
  row** (the section prints none of the header's keys).
- **Ledgers**: none (`INLINE_OFF`, `INLINE_PART`, `PHOTO_OFF`).

**The proofs** (2026-12-14):
- **`inline-probe --theme Midcentury --layout 1 --cat testimonials --width 1440,768 --check`**: 4 slots hit a width (`quote`, `who`, `role`, `when`), 0 WRONG /
  NOT-RESTORED / MISSING / UNREACHED / COVERED, 0 dead click, 16 paged, 0 off, 0 unhit, PASS. **`focus-probe … --prime --check`**: 20 controls a width,
  0 failing, PASS. **`photo-probe`** `--check`, `--blank` and `--drop` (each on its own line) and **`photo-aspect`**: PASS (no photo slot).
- **`reach`** against `68c116e` on a second Vite port (the scratch copy with `ONLY=testimonials`, one side at a time, both exit 0): identical, so no `in`
  row moved.
- **`fieldSeed`** over both trees (8,120): 0 differ. **`quotesSeed`** over every theme × design (the repeater's own seed, which `fieldSeed` does not
  reach): 1 of 40 differs, Midcentury's layout 1, the first and fifth rows' marks gone. **Resolved caps** old against new (8,840, theme × field ×
  design, identity included): 1 differs, Midcentury's `testimonials.quotes` at layout 1. (The scratch `capdiff.mjs` paired fields by key and showed 37
  more, all `bio.refNo` at layouts 2–4 on every template: `FIELDS.bio` holds two `refNo` rows in both trees, an artefact of the script; paired by
  position, they are equal.)
- **Two-server digest:** `68c116e` (section 9) against the branch, themes **0–9**, every category × layout × width, the footer once more at `page=2`
  (1,440 files a side, every one this run's, none empty): **3 differ**, theme 9's testimonials at layout 1 at three widths. The `&live=1` pair, one side
  at a time (the testimonials, themes 0–9, 120 a side): the same three, nothing else.
- **Live** (the harness, `&live=1`, three widths): Next walks the five reviews and wraps to the first, Previous wraps to the fifth; the squares and the
  section's height never move; no tab stop; no console error. On the seeded five the 390 pair stands 17.5 lower than on the canvas (the second review is
  the tallest).
- **The published tab** (`page-check Midcentury 0`: 0 errors, 0 warnings; the testimonials 730 tall, `Reviews → #testimonials` lands, both squares move
  the section). At **1920** the section is 729.58 tall, the navy and the stripe edge to edge (0–1920), the content centred (the quote 460.28–1459.7, the
  squares at 289.3 and 1582.7: 240 + the frame's insets); at 1440 730, the squares at 49 / 1343.1; no overflow, no error.
- **`npm run build`** and **`build:standalone`** pass (17,094,645 bytes, +4,604 on section 9's 17,090,041: code alone).
- **The pictures** (the session's scratchpad, `pics10/`): the 1440, 768 and 390 frames, the before (Lime's *Stacked tag card* in Midcentury's tokens:
  a cream rounded card on two backs, round arrows, the quote navy in mixed case with its marks) and the after at three widths, seeded and at the caps;
  the after matches the masters, line breaks included.

### Conventions section 11 inherits

- **Everything section 10 inherited holds.** Inks per master (white `scheme/5/text2` on navy and rust, `#15263A` on clay), hairlines per master
  (`MC_HAIR` at 1440, clay narrow), art checked against the export, `${=A}` in zsh, each narrow master's grid read rather than the table's prose.
- **A band-wide strip at the section's foot is absolute across the root's padding box** (the stripe), so it runs through the published surplus with no
  negative margin; check it at 1920.
- **The seam's resting state and paging go to the own tree whole** (`g`); a published control that would move under the pointer gets the held stack
  only by the user's call.
- **A diff script that pairs fields by key** meets `FIELDS.bio`'s two `refNo` rows: pair by position (the scratch `capdiff2.mjs`).
- **The footer (section 11)** is hookless at `Footer`'s head, and **`MidcenturyFooter` holds the guest list's state itself** (Headliner's and Backline's
  footers); call 8's `Region` column (`regionLabel` / `region`, recommended) is asked at its head; the mark is `McMark` at 40.

### For the user (section 10)

1. **The review arrows are mouse only** (your call), as on every template.
2. **Paging never moves the arrows** (your call): the published section is the height of your longest review, so with a short review on show there is
   more navy round it, and at 390 the arrows stand a little lower than on the canvas.
3. **The quote is white**, as the frames bind it (the plan's table said cream), its last word clay and the full stop white.
4. **The seeded reviews carry no quote marks**, as the frame prints the first one; a review you type is printed as typed.
5. **The four-colour stripe is two rows at 768 and gone at 390**, as each frame draws it; past 1440 it stretches with the window in the frame's
   proportions.
6. **The name and role tags hold 42 letters** and the date line 36, one line each on a phone; a review holds the shared 190 and grows the band past 730.

### Settled in section 11 — the footer

**The verdict: an own tree, `MidcenturyFooter`** (`EncoreSection.jsx`, just before `Footer`, dispatched at `Footer`'s head ahead of Backline's line;
`Footer` owns no hook, and the guest list's state, `from` / `refusal` / two refs / `useId`, is the block's own, as Headliner's and Backline's).
The three masters read (2026-12-14, `208:36681` · `208:40544` · `208:42651`; `get_design_context` and `get_metadata` on each, the three mark exports
downloaded). The full record is `notes/footer.md`, *Midcentury · layout 1*; the decisions:

- **The user's calls** (2026-12-14, each the recommendation): **call 8's Region column is two new fields** (`regionLabel` / `region`, above);
  **About is the footer `links` drawn as one column**, seeded with the frame's four (`The Story` → bio, `Repertoire`, `Pricing`, and `FAQ` with no
  target, plain words); **with no Enquiry Form address, or the button emptied, the Book link (`cta`, seeded `Book now`) takes the guest cell's seat in
  Subscribe's style**; **the box hint draws at the global .45** (no `--ph`; the frame's `#757575` is about .6 of the navy on cream); **the footer's
  Show / Hide hides the mark** (the header's mark always shows); **the credit is the frame's `A JustPay product`**; **the name is one word a line**,
  right-aligned, fitted to its widest word.
- **Each master's grid, read**: one hairlined grid (background the hair, a 1 gap and a 1 frame, cream cells that stretch), 12 columns at 1440 (links 6,
  list 3, mark 3; small print 6 + 6), 768 (links 7, list 5; the mark the whole row; 6 + 6) and one column of five cells at 390. The link cell's inner grid
  is 3 columns at 1440 and 2 narrow, Region under both. The stage is 48 down and 64 / 51 / 38 over the foot, the cells padded 40 / 32, 24, 16.
- **Hairlines per master**: `MC_HAIR` at 1440, clay (`s.onScheme[4].bg`) at 768 and 390.
- **The mark is each master's own drawing**: `McMark` at 1440, the new `McMarkNarrow` (`midcenturyArt.jsx`, the tablet and mobile exports verbatim:
  a different quarter, a full-height arch, a 40 disc) at 768 and 390; 120 × 40 with the drawing 118 of it.
- **The frame's copy is fields** (each seeded with the frame's words through a resolver `sectionVm` **and** `fieldSeed` read, uncased, not drawn when
  emptied): the heads `About` / `Connect` (`FOOTER_HEADS_MIDCENTURY` through `footHeadsSeed`), the guest list's `Your email *` and `Subscribe`
  (`GUEST_MIDCENTURY` through `guestSeed`), `Region` and its lines (`REGION_MIDCENTURY`), the links (`FOOTER_LINKS_MIDCENTURY`), `Book now`
  (`footerCtaSeed`) and the credit. `statement` leaves Midcentury (`in: { Paperback: [], Midcentury: [], '*': [0] }`): no frame draws one.
- **A head holds its 18.75 seat when emptied** and stands only over a column with rows; a Social name with no address and a link with no target are
  plain words; an address leaves in a new tab; a section link scrolls (live).
- **The guest list is Headliner's recipe**: no `<form>`; the `<input className="hv-field">` only when `s.live` (the canvas draws the hint in a span);
  `vm.footMailto(value)` to the page's enquiry address; a refused address leaves Subscribe a `role=button` that sets the refusal and focuses the box;
  Enter clicks the one `<a>`. Refused, the box turns navy with a 1 px inset (the form's call) and *Enter a valid email address.* prints navy under it.
- **Read back** (the preview, seeded; frames 411.75 / 752.09 / 983.02): **337.91** on the 1180 canvas (412.36 at 1440/1180; the published tab reads
  412.38 at 1440: the +0.6 is the three 1 px hairlines, drawn unscaled), **751.89** and **982.73**.
  At 768 the mark cell at 443.36 (443), the small print at 645.91 (646); heads at 89, rows 36 apart, the name's foot on the mark cell's 162.75 floor.
- **Caps** (`limits.mjs footer --themes=9 --designs=0`): a head, a link label and a Social name **16** (390 binds, the 142 column); `guestLabel` **28**,
  `guestPlaceholder` **24** (past it the box cuts the hint), `guestCta` and `cta` **25** (768); `regionLabel` and a region line **21** (1440, the 186
  column), **six region lines** (a judgement: the probe ran open to 16); `copyright` **40**. **The name** (`IDENTITY_CHARS.footer.title` Midcentury
  **80**): one word a line, so the line rule reads 19 (three words); with lines open nothing binds to 124, and 80 is the largest of the header's own
  Title caps (64 at layout 1, 80 at cards 2–4; the footer stands on every page), so the footer never shortens a name the header prints. **`--check` on the name needs the line rule opened** (then a scratch `limitsx.mjs`,
  `who.title` 20 extra lines; since session 12 `--extra-lines=who.title:20`): 0 failing; the stock `--check` reports it as the one failure. `--check` otherwise 0 failing (run after the last source
  edit), `--seeds` 0 over. Layouts 2–4 keep `specAt`'s rows (the footer has one design).
- **Ledgers**: `INLINE_OFF['Midcentury.0.footer.cta']` (the seeded page draws the guest list, so the Book link is the panel's alone); no `PHOTO_OFF`.

**The proofs** (2026-12-14):
- **`inline-probe --theme Midcentury --layout 1 --cat footer --width 1440,768 --check`**: 18 slots hit a width, 0 WRONG / NOT-RESTORED / MISSING /
  UNREACHED / COVERED, 0 dead click, 1 off (`cta`), PASS. **`focus-probe … --prime --check`**: 26 controls a width, 0 failing, PASS. **`photo-probe`**
  `--check`, `--blank` and `--drop` (each its own run) and **`photo-aspect`**: PASS (no photo slot).
- **`reach`** against `c77d33c` on a second Vite port (the scratch `reachx.mjs`, `ONLY=footer`, footer probes added for every key, themes 0–9): theme 9
  alone moves, gaining `exploreLabel`, `socialLabel`, `socials`, `guestLabel`, `guestPlaceholder`, `guestCta`, `regionLabel` and `region` and losing
  `statement`; `fieldShown` reads the same list, and every other template's list is unchanged.
- **`fieldSeed`** over both trees (8,200): 100 differ, all the footer: Midcentury's `About`, `Connect`, `Your email *`, `Subscribe`, `Book now` and the
  two new fields' seeds, which every other template carries as an unread default (`in` hides them). **Resolved caps** old against new (8,920, paired by
  position, identity included): 90 differ, Midcentury's footer caps above and the two new fields' `[null, null]` elsewhere.
- **Two-server digest:** `c77d33c` against the branch, themes **0–9** (1,440 files a side, the before side rerun alone after its browser died): **6
  differ**, theme 9's footer at three widths, plain and `page=2`. The `&live=1` pair, one side at a time: the same six, nothing else.
- **Live** (the harness, `&live=1`): an empty click or Enter refuses, focuses the box and sets `aria-invalid`; a valid address makes Subscribe a mailto
  to the enquiry address; no address or an emptied button stands the Book link (`#form`); neither leaves the cell empty; no `<form>`.
- **The published tab** (`page-check Midcentury 0,1,2,3`: 0 errors on every card, WebGL noise alone; the footer 412 tall at 1440 and 983 at 390, the
  three About links land). At **1920** the cream runs edge to edge, the grid keeps the frame's 1341 centred (289.33), 412 tall, no overflow.
- **Hand walk at 390** (the stress page: every field at its cap, ten links, six Social names, six region lines, a two-word 28-letter name): no box
  leaves its cell, no clip, no overflow; Subscribe's 25 letters keep one line with the arrow.
- **`npm run build`** and **`build:standalone`** pass (17,103,875 bytes, +9,230 on section 10's 17,094,645: code alone).
- **The pictures** (the session's scratchpad, `probe/pics/`, `figshots/`): the three frames, the before (Lime's footer in Midcentury's tokens: the
  statement, the seal and a Book pill under a navy rule) and the after at three widths, seeded, at the caps and with the fallback; the after matches the
  masters.

### Conventions … / hand-off (what remains of layout 1)

- **Every section of layout 1 has its own tree**; **session 12 is done** (*Session 12 — the record*, above); what remains is **the
  end-of-pass sweep**.
- **The name's line rule**: a stock `limits.mjs footer --check` reports `footer.who.title` failing at 80, because the name sets a word a line and the
  line rule allows one extra line. *Session 12 settled it:* check it with `--extra-lines=who.title:20` (`limits.mjs` takes `key:N` since `304acf0`).
- **`specAt`'s fallbacks**: *counted in session 12*: 22 specs (32 seats), none on anything layout 1 draws.

### For the user (section 11)

1. **The Region column is two new fields** (your call): a heading and up to six lines, one per line in the panel, not derived from your town.
2. **About is your footer links in one column**; `FAQ` is seeded with no target, so it prints as plain words until you point it at a section.
3. **With no enquiry address, the guest list gives way to a `Book now` link** in Subscribe's style (your call).
4. **The footer's Show / Hide hides the logo mark** (your call); the header's mark is unaffected.
5. **The name sets one word a line**, right-aligned; a long word shrinks to the cell, and each word adds a line. It holds **80 letters**, the
   header's Title cap on cards 2–4 (a judgement: nothing in the footer binds below 124), and `limits.mjs footer --check` reports it as failing
   unless its line rule is opened (above).
6. **The box hint draws at the shared .45** (your call), a touch lighter than the frame's grey.
7. **The logo mark at 768 and 390 is the narrow frames' own drawing** (`McMarkNarrow`: a different quarter, a full-height arch, a larger disc),
   not the header's `McMark` the plan named (my call, from the exports); say if you want the one mark everywhere.

## Open calls — everything the pass hands the user, in one place

*(Collected at the 2026-12-14 sweep from the sections' lists, which hold the detail; **s5.2** is section 5's item 2. The items the user already
called (marked *your call* there) are settled and not repeated here.)*

**Made without a call — say if you want them otherwise**

- **Call 5, the art** (session 0): taken as recommended without asking. The shapes are `midcenturyArt.jsx`, pure SVG in the palette's
  colours, each checked against its node's screenshot, not the frames' own SVG exports.
- **Per-master colours** (s1.1): the hairlines and the hero's quarter disc follow each master (`#D9C4A8` / `#CD7858` at 1440, clay / rust at
  768 and 390). One colour for all three widths is a one-line change.
- **The picker scales Midcentury's card to fit** (s1.2), as it does Headliner's and Backline's.
- **The open menu's links** (s1.5) are League Spartan, upper-case, at 36 / 35 / 29. No frame draws the menu.
- **The 768 bio draws the hairline under About** (s2.1), which the frame's import covers.
- **Caps that are judgements, not measures**: the bio's heading at the seed's 15 (s2.2); the calendar's time at 15 (s8.6); the footer's name
  at 80, the header's cap on cards 2–4 (s11.5). Session 12 also lists ten caps set below the measure without a recorded reason
  (*Session 12 — the record*). None can overflow.
- **The repertoire's count and pager** (s5.2): the count reads the page's songs, and the pager draws only past twelve. The artist tag stops
  at 60 % of its row (s5.4).
- **A name over 32 characters** seeds a gallery credit past its 42 cap, so the credit is cut with `…` (s4.5).
- **The form's line under the name prints the act type** (`DJ · Live act`), where the frame types `DJ · Live band` (s9.4).
- **The footer's mark at 768 and 390 is the narrow frames' own drawing** (`McMarkNarrow`, s11.7).
- **Card 4's header photograph stands on the wide stage past 1440** (the sweep, `76c180c`): one flag joining Midcentury to `wideV3`, as every
  other template on that placeholder tree; nobody asked for it, so say if a wide window should crop it instead.
- **Small read-backs against the frames** (s3.4, s9.6): the desktop media is 1.7 px taller on the canvas (unscaled hairlines). At 768 the
  form's panel foot is 1 px deeper, and at 390 the form section is 1.4 px shorter.

**Carried to a later pass**

- **`header.cardLine`** (session 12): placeholder card 3 prints it under Midcentury, but its `in` names no Midcentury row, so the panel
  hides it. Left as found, as Headliner's: a `Midcentury: [2]` row wants a cap measured on a card no frame fits.
- **Card 2's Title fails `--check` at 80 at desktop** (section 1): the placeholder card has no `TITLE_SITES.Midcentury` row, so the name
  never shrinks there.
- **`specAt`'s fallback** (session 12): 22 specs (32 seats) reach Headliner's, Grunge's or Pop's row, none on anything layout 1 draws. A
  further 50 specs (109 seats) are written-out copies at layouts 2–4, unmeasured.
- **Card 4's repertoire is pale type on a lime card** (the sweep): the placeholder tree's own colours, as on Headliner's card 4. A layout-4
  pass fits it.
- **Layouts 2–4 have frames** (open question 1): Midcentury's layouts 2, 3 and 4 and a *Layout A · Marquee* set are on the file's page 1, and
  so are layouts 2–4 for Lattice, Paperback, Headliner and Backline. This pass fits layout 1 alone; cards 2–4 stay Lime's and Pop's
  placeholders in Midcentury's tokens.

## Inherited and used

*(Written at the 2026-12-14 sweep from the per-section* Conventions section N inherits *and* Settled in *bullets. Folded into
[`CONVENTIONS.md`](../CONVENTIONS.md) as group **J**.)*

**Inherited.** Group **F** whole: own trees from an HTML-to-Figma import, the verdict written before the code, raw values where nothing is
bound, the block after the seam, and at the head where the section owns no hook. From **G**: the stage pattern, `SCHEMES_OF` and
`s.onScheme[n]`, the seeded-label rule (`sectionVm` and `fieldSeed` in step), colour by place in the stored list (pricing), and a seat drawn
only when its data is there (the repertoire's pager, the map's `Tickets`). From **H**: a scheme read off the bound names and the node's
fills (no section carries a mode here); centred or wrapped; the 1 px rule unscaled on the canvas; the probe recipe; fixing the probe in the
same commit. From **I**: the walk of the artist's longest content, printing a seat's inks before placing type, a capped label beside an arrow
walked, and re-running a flag-dependent cap probe with its flags.

**Added** (group **J**, which names where each was written): the root as the stage with no `overflow: hidden`; a grid of cells as CSS on a
hairline ground; borders in px, not cqw; each master's colours followed where they bind apart; each narrow master's grid read rather than the
plan's prose; inks per master on a dark seat; Space Mono sums as counts and League Spartan fitted upper-cased; 2 px of em box for a fitted
head whose box ends at its line; art checked against the export before first use; a grid of the artist's items closed with cream cells; a band
that bleeds through the surplus, checked at 1920; `specAt`'s `'*'` row read before the template's fallback; the seam's resting state and
paging handed to the own tree whole; the keyboard as the user's call; a shared kit piece lifted only when a later reader matches; a Figma
box that hugs its text being the seed's width; reading every size off the node (the masters' `JP Typography = Retro` trap); a scaled
narrow import measured on its real section node; `${=VAR}` for a probe's flag list in zsh; and `--extra-lines=key:N` for a line rule a
field breaks by design.
