# Backline QA, round 2: JP-174 … JP-192

## Context

QA tested `f54c65e` against the Backline frames. Most tickets are not bugs in the code. Backline's call 1 A (2026-11-24) left out
every frame text that had no editable field. **The user has now reopened it for all of these (2026-11-27).**

**User calls**
- **Stub texts:** editable fields, like the LP ticket: seeded with the frame's words, uncased, not drawn when emptied.
- **JP-176:** the polaroid **and** the act type and town beside it.
- **JP-189:** column headings and a Social column.
- **JP-190:** a guest-list signup that opens the visitor's mail app.
- **JP-184:** a per-gig *Sold out* setting, and seeded `Doors HH:MM` times.
- **JP-180 / 186:** match both (track 02 cued, SOLO lit, every seeded package tagged Solo).
- **JP-192:** all the frame's texts **except the role**, which stays `DJ · Live Act`. The frame's hero says *Live Act* and its form says *Live Band*, and one field feeds both.

**JP-174 is already fixed** in `dc4d5b5` (`origin/backline-lp-ticket`, not in `main`). It needs a merge only.

**Branch:** `backline-qa-round-2`, off `backline-lp-ticket`. One commit or more per session. Push and PR only when asked.
**Figma:** file `ORILFywSzuadscu6RzskCW`; masters `1:5541` / `1:17363` / `1:18697`; per-section node ids are in `plans/backline/layout-1.md`, *The sections*.
**Code:** `source/src/builder/` (`EncoreSection.jsx`, `EncoreBuilder.jsx`, `data.js`, `backlineArt.jsx`, `photos.js`).

Each session ends with a commit and a paste-ready prompt for the next one, then stops. Session 1 first copies this plan to
`plans/backline/qa-fixes.md` and records the baseline digest.

## Rules for every session

- A new field takes `in: { Backline: [0], '*': [] }`. Follow `dc4d5b5`: `FIELDS`, `cv()` in `sectionVm`, markup, `reach.mjs` probe, measured cap, notes.
- A changed shared seed becomes a Backline resolver used by **both** `sectionVm` and `fieldSeed` / `repeaterRows` (the `tiersSeed` shape). Shared constants don't move.
- **Frame defaults act only on seeded content.** An artist's own list must never open on track 2, hide packages or show a gig as sold out.
- **Words are fields; values that change are computed.**
- Text inside an SVG ring (bio, map, testimonials) is out of reach of text-matched inline editing. Give it an `INLINE_OFF` row with a reason, and check that the panel's focus box lands on the disc (`fieldRect`).
- Themes 0–7 must digest to zero rows. `EncoreSection` stays effect-free, with inline styles only.

## Session 1: rendering bugs (measure first, no guessed constants)

**Done 2026-11-27.** The baseline for every session's digest is **`dc4d5b5`** (serve it from a git worktree on a free port).

- **JP-181:** the cause was the ticket mask. Its 10 px corner bites cut the corners off the CSS border. The bites are now the open row's alone, and the closed rows draw the frame's inset outline (`blRowDash`, `bb54049`). An SVG path following the notches, as proposed below, was not needed: the frame's outline has no notches.
- **JP-191:** the strip now carries the band's grain tile as an HTML layer clipped to the torn body, with the fibre fringe drawn flat above it (`notes/templates.md`, *Backline*). Its opacity per ground is its own (`STRIP_GRAIN`: paper .47, olive .157, moss .123, mustard .172), tuned to the frames' strips. At 1440 the sd reads 3.3 on paper (frame 3.3), 4.0 on olive (3.8 to 4.2), 3.8 on moss (3.7 to 3.8) and 3.5 on mustard (3.4); 390 and 768 are within 0.2, and 1900 within 0.2 (no stretch). At the band's own opacity the strip read 4.5 to 5.5, stronger than the frames. The strip trial was never approved. The user asked for this version to be committed (2026-11-27) and has not commented on its look. `stash@{0}` is superseded and has not been dropped. Left: the tile's phase restarts at the strip's top, and the strip is a little quieter than its band, as in the frames.

- **Checks.** Digest, all nine themes, `bb54049` against JP-191's first version: themes 0 to 7 have no differing render. Theme 8 re-digested on the final version: 39 of 144 renders differ, all layout 1 of the sections with a tear, and the only changed rows are the tear's own elements. JP-181 is outside that comparison; its diff from `dc4d5b5` is inside `BacklineGallery` and its own helper `blRowDash`. `limits.mjs --themes=8 --designs=0 --check`, the 11 sections with a tear, each with its recorded flags: 0 failing; `--seeds` 0 over. `inline-probe`, `focus-probe --prime` and `photo-probe` over the whole page at 1440 and 768: PASS (`photo-probe --blank` and `--drop` on the header: PASS). Olive and paper strips snapshotted in the system WebKit (before the fringe moved above the grain, plus the olive gallery seam after).

The text below is the brief as approved.


- **JP-181, gallery dashed rows** (`BacklineGallery`). Reading the code shows no cause. Reproduce on the published tab at 1440, then switch off the `blNotchMask` mask and then the row rotation to isolate it. If the mask is the cause, draw the dashed outline as an SVG path that follows the notches. Check 768 and 390.
- **JP-191, flat strip above each tear.** Start from `stash@{0}` (*strip-grain trial*; it applies cleanly). It was never approved, and has two recorded faults to fix before keeping it:
  - The grain stretches in windows wider than 1440, because the SVG uses `preserveAspectRatio="none"`. Try the grain as a CSS layer masked to the tear's shape, with the tile at `u(192)`. This also keeps the olive invert working in WebKit.
  - At 0.55 it reads strong. Tune each ground toward the frame's strips (sd: paper 3.3, olive 3.8–4.2, moss 3.7–3.8, mustard 3.4).
  - Check all ten seams at 390, 768, 1440 and 1900, and show the user before and after crops. Re-run `limits.mjs`, since the new layer may count as a box.

## Session 2: shared seeds and defaults

**Done 2026-11-27.** All three are Backline's layout 1 alone.

- **JP-180's cue rule changed (user call, 2026-11-27).** The rule below, *1 only when `tracks` is absent*, was built and failed its own gate. The first rename or photo stores the whole list, so typing in the card's title swapped the card to track 1 under the caret (`inline-probe`: 1 WRONG, 1 NOT-RESTORED, 1 MISSING; the NOT-RESTORED was only the order of style properties). A photo put through the sleeve vanished from it after Apply and showed only on row 2's thumbnail. `photo-probe` passed through that: it reads which keys Apply wrote, not what the sleeve then draws. **The cue is now track 2 while any sample title is still in its own row** (`sampleList`, `sectionVm`); a list with every title replaced rests on track 1. Known: an artist who replaces only some songs still rests on track 2, and replacing the last sample title moves the card to track 1.
- **JP-192:** `defSeed`, `formFieldsSeed` and `quotesSeed` are the resolvers. Only the two quotes that had straight marks (rows 1 and 5) changed; no marks were added to the others. **JP-186:** `TIERS_BACKLINE` and `vm.tierRest` as below.
- **Art:** `backline-track-1.jpg` is restored and `backline-track-2.jpg` removed (the cover is track 2's art). The placeholder layouts 2 to 4 cue track 1, so their sleeve is now its soft 110 px crop.
- **Heights.** At 390 the bio, media, pricing, form and testimonials are within 1 px of the frames (bio 1255 against 1256). At 768 the bio is 1153 against 1066: the master clips its button, which is a departure `notes/templates.md` already records. At desktop the seeded card title wraps to two lines, so the card's photo is 26 px shorter.
- **Checks.** Digest against a worktree at `e839047`, the whole canvas set and a live set over the five sections: themes 0 to 7 have no differing render; theme 8 differs only in the five sections touched (both digests predate the new cue rule, which changes only a stored track list, and they render none). `limits.mjs` bio, media, pricing, form, testimonials `--check` 0 failing, `--seeds` 0 over (media `--check` re-run after the cue change, 0 failing). No new field, so no new `reach.mjs` probe (it was not re-run). `inline-probe` whole page at 1440 and 768: PASS (150 slots a width). `focus-probe --prime`: 0 failing. `photo-probe` `--check`, `--blank`, `--drop`, header and media: PASS (the header's ran before the cue change, which does not reach it). Published tab at 1440, 768 and 390: rest states, every pricing tab, the media row, Play, Prev and Next, a renamed card title, a card photo, a list with every title replaced, and own package lists (no package hidden at rest).

The text below is the brief as approved.

**JP-192** (all Backline only)

| Item | New seed |
|---|---|
| Bio lead | `DJ and selector from Manchester. Five years of reading rooms — chosen by the room, never the algorithm.` The underline still lands on `reading rooms`. |
| Bio About | `House, disco, soul and 80s. Weddings, clubs, private parties and the odd festival main stage.` |
| Form hints | `DD / MM / YYYY`, `Approx.` (themed `FORM_FIELDS` resolver, also used by the panel) |
| Pricing note | `Prices may vary by date, location and length of set.` |
| Review quotes | Curly quotes. Compare the wording with the frame. |

Re-check the 390 Bio height against the frame.

**JP-180, media**
- `cur` starts as `null` (untouched) and resolves to `vm.mediaCue`: 1 only when `tracks` is absent, else 0. A stored initial value would go stale while the artist edits.
- The player's cover is the cued track's art, so move `BACKLINE_COVER` to track 2. Restore row 1's picture with `git show 1132f96^:source/src/builder/photos/backline-track-1.jpg`. Row 2's thumbnail then shows the cover.

**JP-186, pricing**
- `TIERS_BACKLINE` through `tiersSeed`: Festival's tags become `Solo, Trio, Band`; the other two already include Solo.
- `active` starts as `null` and resolves to `vm.tierRest`: 0 only when **every** package carries the first chip's tag, else -1. A lit tab therefore never hides anything at rest. This amends JP-089 for Backline.

## Session 3: header (JP-175, JP-176, JP-177)

**Done 2026-11-28.** Backline's layout 1 alone; the record is `notes/templates.md`, *Backline*, *The header*. Digest baseline: `d419c7f`.

- **JP-175:** `nextStop` as below. It is the artist's own words: it does not follow the events map. Emptied, the pin goes with it.
- **JP-176:** `BacklineFace`. Boxes within 0.1 px of the frames at all three widths. `avatar` now has no `in` (every layout reads it). An emptied photo first drew a **blank card**: `Photo`'s placeholder tints are the dark ground's. The slot now states the card's ink. Every probe had passed over it; it showed in a screenshot.
- **JP-177: neither branch below applied.** Before the fix the name's ink top read 649.96 / 670.97 / 675.0 against the frames' 651.0 / 663.0 / 671.0. The build's name boxes already matched the frames' heading boxes, but the 768 and 390 frames set the name's text node 7.94 and 3.87 px above its own heading box, which is **0.0635em** at both. The name alone is raised by that (`lift`); fit and face metrics were fine. The 1 px at 1440 is left. Published tab after: 650.03 / 663.05 / 671.14.
- **Caps:** kicker 31, location 31, next stop 45 (all bound at 390, each held to one line). The title's stays 67. `limits.mjs --keys=title --sweep` reads `mobile – (unseen)` on the baseline as on this build, so it says nothing about 390. The evidence for the taller stack is a one-off probe (not in the repo): every header field at its cap, in three prose samples and one of wide letters, never brings the ticket to the next-stop line or the bar; nor does a title alone up to 80 characters.
- **Checks.** Digest, canvas and live, 1,296 renders each: themes 0 to 7 have no differing render; theme 8 differs only in the header's layout 1 (and `arch` 4, which folds onto it): 12 new nodes, the name up 8.0 / 3.9 at 768 / 390, the ticket within 0.1 px, no node gone, the chips unmoved. `reach.mjs 8` with new probes `header.nextStop` and `header.avatar`: as the `in` rows say. `limits.mjs` header, form, calendar `--check` 0 failing; `--seeds` over the eleven non-video sections 0 over. `inline-probe` whole page at 1440 and 768: PASS (153 slots a width). `focus-probe --prime`: 0 failing. `photo-probe` `--check`, `--blank`, `--drop`, header and media: PASS (the header's `--blank` again after the placeholder fix). A scripted walk of the UI with real mouse clicks: a click on the polaroid opens its picture, the crop window is the photo's own 72:84 (0.858, not the turned box's 0.874), Upload another and Apply draw the new photo where the click was; the emptied slot opens the file picker and does the same. Published tab at 1440, 768 and 390, the seed beside the frames at all three: seed, the three new texts emptied, one line with no photo, all at cap, over cap, ticket hidden, menu open and closed: no sideways scroll, no console errors.

The text below is the brief as approved.

- **JP-175:** new `nextStop`, seeded `Next stop · Gorilla, Manchester · 30.08`, with an SVG pin, at frame y 108 at all widths.
- **JP-176:** a keylined, tilted polaroid (`<Photo>` on the `avatar` slot; `backline-avatar.jpg` is already imported) with `kicker` and `location` beside it.
  - It takes the row that the ticket's `gap: 114 / 125` reserves, in the same bottom-anchored column (ticket, row, name, chips).
  - Add design 0 to the `avatar`, `kicker` and `location` `in` rows, and delete the two `Backline.0.header` kicker and location rows in `INLINE_OFF`.
  - Measure caps for kicker and location. Re-measure the title cap with the taller stack, especially at 390, where a long name must not push the ticket into `nextStop` or the bar.
  - Amend CLAUDE.md's header rule ("layouts 1 and 4 print no act type or location") with this exception.
- **JP-177:** the build's constants match the frame's boxes within about 1 px (name box 628–794, chips 18 below). The frame's ink top is about 0.11 em below the box top at all three widths (1440: 650.9; 768: 662.9; 390: 670.9).
  - Measure the build's glyph bounds at 1440 and 768.
  - If only desktop is off, look at `fitSz` or the published zoom. If both are, look at the face's vertical metrics.

## Session 4: bio (JP-178) and media (JP-179)

**Done 2026-11-28.** Backline's layout 1 alone; the records are `notes/bio.md` and `notes/media.md` (*Backline · layout 1*) and `notes/templates.md`, *Backline*, *The stamp*. Digest baseline: `9ff164d`.

- **JP-178:** the three fields as below. The ring letters land within 1.4° of the frame's. **The ring's old name path is gone from this layout**: neither the artist's name nor the header's badge text reaches the stamp, so `IDENTITY_CHARS.bio.seal` is unused at design 0 (`who.seal` reads *unseen*) and **the stamp is capped on the three fields' own `chars`: 11, 13 and 12**. Neither arc changed size or tracking: *DJ · Selector* sets 104 on its 118. `badgeOptsFor` stays Visible / Hidden. An emptied word is not drawn; with all three emptied the rings and stars stay. Three `INLINE_OFF` rows (svg art takes no canvas click); the panel's focus box lands on the disc, and a hidden stamp draws no box (`findFieldNode` looks for these three inside an svg alone, or *Manchester* boxed the lead).
- **`limits.mjs` has a new `fit` test.** The arcs squeeze an over-long word with `textLength`, so no box ever overruns and the probe passed any length. The stamp's text states its room as `data-fit`, and a `stamp: true` field is judged on its natural width against it (positive control: the lower arc fails at 14, `fit 120.1>117.83`).
- **JP-179:** the four fields as below, and the cued track's number after the side label, which follows a row, Prev and Next. Caps 12, 10, 12, 15. The heading and side label share a row and measured 17 and 11 apiece; they are held to 12 and 10 so both fit at their caps at 390. The row is lifted above the photograph's tape, whose end reaches its foot (the frame layers the tape on top; at the seed the two look the same) (`data-underprint` on the tape, read by `limits.mjs` alone). With no tracks the side label stands without a number.
- **No progress is faked.** The rail is new; the fill is 0 at rest when published and moves only with real playback (56 % on the canvas, as the frames draw it).
- **Checks.** Digest, canvas and live, 1,296 renders each: themes 0 to 7 have no differing render; theme 8 differs only in the bio's and the media's layout 1 (six renders a set), and at desktop only in the stamp's text, the four new spans and the rail's colour. `limits.mjs` bio and media `--check` 0 failing; `--seeds` over both on all nine templates 0 over. `reach.mjs 8` (6,792 renders) with a probe per new key: all seven reach layout 1 alone, as the `in` rows say. `inline-probe` whole page at 1440 and 768: PASS (157 slots a width, 47 off: four more hit and three more ledgered than before). `focus-probe --prime`: 0 failing, with a new `LEDGER` row (the three stamp fields box one disc). Its click on *Stamp, upper arc* is swallowed by the Badge select it has just opened, so that field was focused by a one-off: the box is the disc. `photo-probe` `--check`, `--blank`, `--drop`, header, bio and media: PASS (8 slots a width). Published tab, scripted with real clicks: a photo put through the card shows on row two and the card; a title renamed in the panel shows on both; a row click, Play, Pause, Next and Prev move the card's photo, `· NN`, the lit row and the audio file together. The seven fields typed in the panel stop at their caps and publish whole; emptied, and with the badge hidden, at 1440, 768 and 390: no sideways scroll, no console errors. At 390 the polaroid's tape crosses the stamp, as in the frame.

The text below is the brief as approved.

- **Bio:** `stampLead` `Manchester`, `stampTail` `DJ · Selector`, `stampNote` `est. 21`. These are separate fields: the header's role doesn't hold these words. Extend `BacklineStamp` to two arcs plus a centre, and re-measure the arc caps (about 11 today; `DJ · Selector` is 13, so adjust tracking or size to the frame). Settle what the existing badge-text and ring-name path becomes, and `badgeOptsFor`.
- **Media fields:** `nowLabel` `Now playing`, `sideLabel` `Side A` (followed by a computed `· 02`, the cued track's number), `trackLabel` `Track`, `ticketNo` `No. 000227`.
- **Progress line:** the fill already exists (56% on canvas, real progress when live) and is empty at rest when published. Add a faint full-length rail so a line is always visible. **Don't fake progress**; say so in the QA reply.

## Session 5: repertoire (JP-182) and pricing (JP-185)

**Done 2026-11-28.** Backline's layout 1 alone; the records are `notes/repertoire.md` and `notes/pricing.md` (*Backline · layout 1*) and `notes/templates.md`, *Backline*. Digest baseline: `3eef011`.

- **JP-182:** the three fields as below (`SETLIST_BACKLINE`, `setlistHeadOf`, `vm.setlist`), in the card's old padding, which is now a head row and a foot block of minimum height. The stamp's 3 px box is asked at 3.01 (Chrome floors 2.9998 to 2). An 8 px gap between head and stamp is ours: without it a long name ran into the box. Ink within about 1 px of the frames; no art lies over any of the three texts. Caps 60, 16, 48.
- **The head has no `IDENTITY_CHARS` row, on purpose.** One was tried (37): a clamped name sat mid-line, the drawn head was then no stem of `fieldSeed`'s string, and a canvas click on it did nothing. A long name wraps instead (five lines at 390 for 66 characters). The panel still calls a composed seed over 60 shortened, though the page draws it whole; only a page with neither the media player nor the footer takes a name long enough.
- **JP-185:** `admitLabel` and `noLabel` (`TICKET_BACKLINE`, `vm.admit`), and `vm.tiers[].no`, the place in the whole list. **No `INLINE_LINES` form was added**, a departure from the brief: `{cell}` fills only from the row's own cells, and the ticket words are the section's. Each word is its own span instead, so a package name stays an exact-text node. An emptied `noLabel` takes the number with it. Caps 14 and 8, and **`tiers.name` drops from 43 to 25**, since the name now shares its line.
- **Checks.** Digest, canvas and live, 1,296 renders each: themes 0 to 7 have no differing render; theme 8 differs only in the repertoire's and the pricing's layout 1 (six renders a set). No root height moved; the repertoire gains five nodes a width and its others sit within 0.1 px; pricing's three name nodes became the three top rows. Theme 8 was re-digested after the last `data.js` edit (the name row's removal): 0 differing from that run. `reach.mjs 8` (7,032 renders): the five new keys reach layout 1 alone. `limits.mjs` repertoire (`--extra-lines=songs.title,setlistHead`) and pricing (`--upright`) `--check` 0 failing, `--seeds` 0 over. `inline-probe` whole page at 1440 and 768: PASS (162 slots hit a width, 47 off, the same one dead click). `focus-probe --prime --check`: 0 failing, and each new field boxes its own text under its own key. Preview-harness screenshots (stored copy injected, three widths) of the five fields at cap, over cap and emptied. Through the panel with real keys: each box stops at its cap (60, 16, 48, 14, 8) and publishes that text at 1440, 768 and 390; each box, cleared, stays empty after the panel remounts (the composed head too), and the canvas and the republished tab draw none of the five at the three widths; the head cleared in the canvas's inline editor does the same (published shots of both states; no sideways scroll, no page or console errors). A canvas click opens the head with a 26 and a 47 character name. Published tab, scripted with real clicks at 1440, 768 and 390: Solo, Trio and Band hide packages and renumber nothing; a package renamed on the canvas and republished prints in its admit line under its old number; a song search leaves the card's three texts; no sideways scroll, no page errors. Both sections compared with their frames at all three widths. `photo-probe` was not run: neither section has a photo.

The text below is the brief as approved.

- **Repertoire** (into the seats already kept as padding):
  - `setlistHead`, seeded as `Setlist — {artist name} — Gorilla, MCR`. Compose the name in `sectionVm` and `fieldSeed`, as `copyrightOf` does.
  - `sideStamp` `Side A / Side B`.
  - `encore` `encore: whatever they shout loudest`.
- **Pricing:** `admitLabel` `Admit one` (printed `Admit one · {name}`) and `noLabel` `No.`, followed by `001…` computed from the package's place in the whole list (`t.n`), so filtering doesn't renumber. Keep package names inline-editable (add an `INLINE_LINES` form for the composed line).

## Session 6: map (JP-183, JP-184)

**Done 2026-11-30.** Backline's layout 1 alone, but for the gig time caps (below); the records are `notes/map.md` (*Backline · layout 1*, *JP-183 · JP-184*), `notes/list-editors.md` and `notes/templates.md`, *Backline*. Digest baseline: `59fcc82`.

- **JP-183:** `stampTail` and `dotLabel` as below, in `MAP_BACKLINE` / `vm.mapWords`. Emptied, the stamp has one arc and keeps both stars. **`mcr` is seeded for the seeded town alone** (`mapDotSeed`: Manchester, `GB`), since no rule gives another town's short form; a typed label stays whatever the town. `fieldRect` now boxes a node in a **non-square** svg as itself (`BacklineRings` is the only one that holds text), so the focus box lands on `mcr`.
- **JP-184:** as below, with `soldLabel`. **A departure from the brief: the first gig's sold-out is a resolver, not a seed flag** (`gigSoldOut`). A stored tick wins; with none, a row is sold out only while it is row 1 of the stored list and its venue is still `Hidden Warehouse`. A flag in the seed row would be stored by the first edit of any gig, so an artist typing their own gig over row 1 would publish it sold out. So the stamp goes at the first keystroke in that venue and returns if the name is typed back. A sold-out row with a link stays a link. With `soldLabel` emptied, such a row draws neither the stamp nor Tickets.
- **The `Doors HH:MM` times follow the stored list** to every template and layout after the first gig edit. **No gig time cap is under 11 now:** layout 2's was 5 on all nine templates (it drew `Door…`), Pop's layout 1 was 8 and Retro's layout 4 10.
- **Caps** `stampTail` 11, `dotLabel` 5, `soldLabel` 10 (the stamp's side padding is 6 px, so an ordinary 10-letter label stays inside the 98 box; at 12 it grew to 105–109 and the capped venue and city samples took a third line at 390); **`gigs.venue` 23 → 19 and `gigs.city` 20 → 18**, measured beside the stamp (`limits.mjs` now ticks row 1 for Backline's layout 1). The seeds' longest venue is 18.
- **Frames.** At all three widths the stamp's box is within .5 px and the root heights match the baseline at 1440 and 768; 390 is 21 px taller, where the `Doors` lines wrap. `mcr` is within .5 px at 768 and 390. At 390 the radius stamp lies over the tape and the card, as in the frame.
- **Checks.** Digest, canvas and live, 1,296 renders each: themes 0 to 7 have no differing render; theme 8 differs only in the map's layout 1 (three renders a set). The live pair, digested in parallel, also showed widths 0.1 px apart in themes 6 and 7, in 76 renders; re-rendered one side at a time, those two themes differed in none of 288, and the baseline differed from its own first run in 76. `reach.mjs 8`: the four new probes reach layout 1 alone. `limits.mjs map --themes=8 --designs=0 --check` 0 failing, `gigs.time --check` on every template and layout 36 of 36 ok, `--seeds` 0 over on every section. `inline-probe` whole page at 1440 and 768: PASS (163 slots hit a width, 49 off: `soldLabel` hit, the two svg words ledgered; the same one dead click). `focus-probe --prime --check`, whole page: 0 failing; the three new fields box the stamp's disc, `mcr` and the turned stamp. In the panel with real keys each stops at its cap, and cleared stays empty after the panel remounts. Published, scripted with real clicks: all three words at their caps, all three emptied, and the seeds, at 1440, 768 and 390, and a sold-out row with a 19-letter venue and an 18-letter city at the three widths; sold out with and without a link; no row sold out; seven gigs with the 7th sold out on page 2; Pop and back through the top bar's theme menu, and Backline layout 2 and back through the layout picker; at 1440, a rename, a time edit, a removed first row and a hand tick through the panel. The town was changed in state, with no lookup, and the seeded `mcr` went and came back. The canvas's inline editor opens on the turned stamp at 1440 and 768. No page errors. The padding change came after the full digest and probes: theme 8's map, re-digested canvas and live (12 renders each), matches it, and `limits.mjs map` `--check` and `--seeds` were re-run. `photo-probe` was not run: the map has no photo.
- **Known.** A wide 5-letter dot label (`Mancs`, about 8 % over its room) reaches the inner ring's line; the cap was judged on the probe's samples. A 19-letter venue whose words do not pair in two lines (`The Warehouse Rooms`) takes a third at 390. At Pop's layout 1 on a phone `Lake District · Doors 19:00` ellipsises, as that row does for any long city and time. A stored list from another template whose first row is still `Hidden Warehouse` is stamped on Backline too.

The text below is the brief as approved.

- `stampTail` `On the road` replaces the repeated radius on the second arc. When emptied, draw one arc. `dotLabel` `mcr` sits beside the dot on the rings.
- **Sold out:**
  - A gig row gets a boolean `soldOut`. **Keep it out of `GIG_KEYS`**, so a flag alone doesn't make a row non-blank.
  - `GigsField` shows a checkbox only for Backline layout 1. The flag survives theme and layout switches.
  - The stamp (words in `soldLabel`, `Sold out`) replaces the Tickets button, even when the row has a link.
- `gigsSeed(theme, design)`: at Backline layout 1, times become `Doors HH:MM` and the first gig is sold out. Use it in `sectionVm` and in `repeaterRows` (`case 'gigs'`), and grep for other readers of `GIGS`.

## Session 7: calendar (JP-187) and testimonials (JP-188)

- **Calendar fields:** `requestLabel` `Booking request · Admit 120`, `gigLabel` `Gig`, `kindLabel` `Private party` (printed before the town the ticket already shows), `pencilLabel` `Pencilled in`, `noLabel` `No.`
- **Ticket number:** computed from the picked day as month then day (`0612` for 12 June), in `sectionVm`; all date maths stays there.
- **No day picked** (how the published page opens): all labels, the stamp and the barcode are drawn, the date stays a blank dashed rule, and the number is not drawn.
- **Testimonials:** `ringLead` `Five stars`, `ringTail` `Hosts agree`, drawn round the score rings. The rating stays in the centre. Keep `data-underprint` behaviour correct for `limits.mjs`.

**Done 2026-11-30.** Decisions are in `notes/{calendar,testimonials,templates}.md`.
- **Fields.** The seven are plain scalar seeds read at Backline's layout 1 alone, uncased, each not drawn when emptied. None is stored with a list's first edit (checked: editing a review stores `quotes` alone). The number is composed per cell in `sectionVm` (`no`, beside `stub`).
- **Calendar.** The ticket matches the three frames (the stamp's box within a pixel at 1440 and 768). The stamp is the ticket's sibling, over it, as the frames set it. With no day picked: every word, the stamp and the barcode, a blank dashed rule, no number.
- **Testimonials.** The phrases and their two stars match the frames' positions, each at its natural width. An emptied phrase leaves the rings and both stars. Both keys are in `STAMP_KEYS`, are `INLINE_OFF`, and box the whole disc from the panel (a `focus-probe` `LEDGER` row).
- **Departures from the frames.**
  - The 390 frame prints `Manchester`; the header's seeded town is `Manchester, UK`. The kind line runs 20 further, so it stays on one line. A longer pair wraps with the town whole.
  - The kind line's line height is 14.2, not 13.8: Archivo's text box is 14, and a wrapped town's met the line above.
  - The `Pencilled in` stamp never wraps. A phrase too long for its seat slides toward the stub, and past 12 characters the ticket keeps 4 px more under its text per character (a second line grew into the town).
  - The 390 frame paints the review stamp over the `Private host` pill's corner. Here the rings and phrases stay under the copy (session 10's call), and the pill row is held to 736 / 420 / 198 so no pill reaches the lettering.
- **Caps** (all bound at 390). Ticket heading 40 (measures 48, two lines), event kind 40 (55), stamp 15 (27 by its box on the never-wrapping stamp, held), stub label 13, number label 8 (18). Ring phrases 10 and 12: little room past the seeds (`Five stars`, `Hosts agree`); wider letters are squeezed onto the arc. `who` and `role` stay 40, now on two lines at 390 (one line would be 26), so testimonials needs `--extra-lines=testimonials.quotes.who,testimonials.quotes.role,quotes.who,quotes.role`. Calendar's flags gain `requestLabel,calendar.requestLabel,kindLabel,calendar.kindLabel`. The town stays 48.
  - Fields that share a row were also rendered at their caps together. All ticket fields in prose and in wide capitals at three widths: the ticket grows and no type meets other type or art; at 1440 a 15-`W` stamp hangs a few pixels over the ticket's foot. `who` and `role` at 40 with both phrases at their caps and rating `4.95`: no pill or quote line crosses a letter. The town at its own 48 beside an event kind at 40 also stays clear at three widths. `Wow mummy!` / `Awesome wow!` on the ring squeeze onto their arcs and still read.
- **`limits.mjs`.** `data-underprint` moved off the svg onto a `<g>` round the rings and stars, so the phrases still count. Its hit test passes over underprint, and a phrase is met by its glyphs, not its arc's box. Control: with the pill row unlimited, `--check` fails `role` at 390; with the limit, 0 failing.
- **Checks.**
  - Digest against a worktree at `742fb05`, canvas and live (1296 renders each): themes 0 to 7 have no real difference; theme 8 differs in the 9 calendar (layouts 1 and 3, which fold together) and testimonials (layout 1) renders of each set. The canvas pair first showed 0.1 px text widths in themes 6 and 7. The unchanged baseline differed from its own first run in 70 of those files, and a back-to-back re-render of both sides gave 0 of 288.
  - `limits.mjs` calendar and testimonials `--check` 0 failing, `--seeds` 0 over. `reach.mjs 8` agrees with every new row.
  - `inline-probe` whole page at 1440 and 768: PASS (the 768 summary, the one read: 168 hit, 51 off, the same one dead click). `focus-probe --prime --check` (1440): 0 failing. With the first review's quote saying both phrases, each ring field still boxes the disc; an emptied phrase boxes nothing.
  - In the panel, each new field typed past its cap stores the cap's length; published at cap, cleared, still empty after the panel remounts, published again, at 1440, 768 and 390 with no overflow.
  - Published tab at the three widths: no day picked on opening; 24 December gives `1224` and 9 December `1209`.
- **Not run:** `photo-probe` (neither section has a photo).

## Session 8: footer (JP-189, JP-190)

- **Columns:**
  - `exploreLabel` and `moreLabel` over the two derived columns (`vm.footerCols`).
  - `socialLabel` and a new `socials` repeater (label + URL): Instagram, Soundcloud, TikTok, YouTube, **with empty URLs**. Use `UrlInput` and `extLink`; with no address, draw plain text.
  - Desktop has three columns of about 166.8 across `linksW`. At 768 and 390, Social wraps below.
- **Guest list:** `guestLabel` `Join the guest list`, `guestPlaceholder` `you@email.com`, `guestCta` `Sign up`.
  - **No `<form>`.** A real `<input>` only when `s.live`; a picture on the canvas. `useState` goes inside `BacklineFooter`.
  - SIGN UP is an `<a href="mailto:">` built by a `vm.footMailto(value)` closure (reuse `enquiryMailto`'s encoding and the form's email check). Enter activates it. An invalid address shows an error and doesn't navigate.
  - The recipient is `pageEmail(sections)`. Check that every `sectionVm` caller passes it to the footer.
  - With no form section or email, or an emptied `guestCta`, **fall back to the Book Now pill**. So the `cta` field stays listed for this layout.
- Update CLAUDE.md: a third function-valued vm key, and one more `s.live` reader.

**Done 2026-11-30.** Backline's layout 1 alone; the records are `notes/footer.md` (*Backline · layout 1 · the column heads, Social and the guest list*), `notes/list-editors.md` (*SocialsField*) and `notes/templates.md`, *Backline*. Digest baseline: `6adb0b3`.
- **JP-189:** as above. A head stands only over a column with rows, and an emptied head keeps its seat. `SOCIAL_KEYS` is `label` alone, so a row with an address and no name is not drawn (the panel says so). An emptied list draws no column and no head. A missing or refused address prints plain text; `mailto:` and `tel:` take no new tab. The first edit stores all four rows with `url: ''`.
- **JP-190:** as above. `vm.footMailto` is the third exception to "fully resolved" (the view-model's sixth function-valued key). **The recipient is `pageEmail()`**, and every caller that can build a footer already passed `email`. The subject is the list's heading, or the seed's words when that is emptied (`enquiryMailto` took an optional `subject`); the body is `Email: <address>`. A refused address leaves the `<a>` with no `href`, prints the form's *Enter a valid email address.*, turns the underline mustard and focuses the box. Enter in the box clicks the same `<a>`.
- **Fallback:** the Book pill takes the seat, so `cta` stays listed. It has an `INLINE_OFF` row, since the seeded page does not draw it; **when it does show, the canvas can't edit it, only the panel.** `limits.mjs` and `reach.mjs` probe it with `guestCta` emptied.
- **Caps** (no `--upright` or `--extra-lines` flags): heads 22, Social name 17, `guestLabel` 44, `guestPlaceholder` 34, `guestCta` 31; the footer's other caps are unchanged. `--check` (read unfiltered) 0 failing; `--seeds`, themes 0 to 8, 0 over. All fields at cap together, 10 links, 6 social rows and a 30-character name, in five kinds of text, with the guest list on the canvas, live, and as the Book pill, at 1180 / 1440 / 768 / 390: 0 findings in 60 renders (the checker fired on a planted collision). That checker sees overlaps, not lost spacing (next line).
- **Known.** Within the cap, ordinary wide words take a second line at 768 and 390 (*Wander the whole progr*; the probe's own prose stops at one line), and that column's links stand 14 px lower than its neighbour's. A first build also lost the space under a wrapped head (11 to 4, text box to text box; the guest heading's 12 to 0): the space was slack in a `minHeight`. It is the box's padding now (`headBox`), 11 and 12 on one line or two at all three widths. The seeded footer re-digests the same but for 0.1 px of vertical rounding at desktop (24 lines in the 4 desktop renders; tablet, mobile and the rest of theme 8, canvas and live, are identical). `limits.mjs` footer measured, `--check` and `--seeds`, and the 60-render stress, were re-run after the change.
- **Frames.** Root heights 337.38 / 546.48 / 711.72 against 337.44 / 546.72 / 712.02; heads, links, hint, underline and button ink within a pixel; the tear is on top, as in the frames.
- **Checks.**
  - Digest against a worktree at `6adb0b3`, canvas and live (1296 renders each): themes 0 to 7 have no differing render; theme 8 differs only in the footer (6 renders a set).
  - `reach.mjs 8`: the eight footer probes (seven new keys and `cta`) reach layout 1 alone.
  - `inline-probe` whole page at 1440 and 768: PASS, 177 slots hit and 52 off at each width (168 and 51 before: ten new slots hit, and `footer.cta` moved to off), the same one dead click.
  - `focus-probe --prime --check` (1440): 284 controls, 0 failing, no new `LEDGER` row. *First column heading* follows the link rows' buttons and got a false `ok` (no box); a one-off shows it boxes `Explore`. *Button* boxes nothing while the guest list stands and `Book Now` in the fallback.
  - In the panel with real keys each new field stops at its cap and stores that length. Published at cap, cleared, still empty after the panel remounts, published again, at 1440, 768 and 390: no overlap, nothing outside the footer, no sideways scroll; with the button emptied too, the Book pill.
  - Guest list, published at the three widths, scripted with real clicks and keys (the `mailto:` click intercepted): empty and invalid refused by a click, Enter in the box, and Space and Enter on the button; valid sends by a click and by Enter, to the form's address, with `+ & = % @` percent-encoded; no `<form>`, and the tab keeps its URL. The Book pill takes the seat with the form's address emptied or invalid, with the form deleted (it then books at the calendar), and with `guestCta` emptied. A changed form address is the new recipient. With the heading and hint emptied the list stays, the box is named `Email` and the subject is the seed's.
  - Social rows through the panel: an address, a rename, a removal, a blank row added, an address with no name, six rows (Add goes), and all removed (`[]`, no column, no head). Retro, Headliner and back through the top bar's theme menu, then the four form layouts through the panel's picker, republishing into the same tab. No console errors on the published tab.
- **Seen, older than this session.** In the dev console React warns about mixing `border` and `borderColor` when a refused `UrlInput` box takes the focus again. It reproduces at `6adb0b3` with the gallery's *YouTube link*; left alone.
- **For the user.** The hint draws at .45, not the frame's `#757575` (a `--ph` join is your call). SIGN UP only opens the visitor's mail app: nothing is collected or stored, and there is no sent state. The fallback Book pill is edited in the panel only. A wide column head at the cap takes two lines on narrow screens (**Known**, above); one line for any wording would need a lower cap.
- **Not run:** `photo-probe` (the footer has no photo).

## Session 9: sweep

**Docs**
- Mark call 1 A reopened in `plans/backline/layout-1.md` and strike the superseded *For the user* items.
- Update CLAUDE.md's Backline paragraph and `notes/{templates,bio,media,repertoire,map,pricing,calendar,form,footer,testimonials,photography}.md`.

**Build:** `npm run build:standalone`, copy to the root `index.html` (and `published.html` if it changed), and record the byte size in CLAUDE.md.

**Done 2026-11-30.** Digest baseline: `dc4d5b5`.
- **Docs:** call 1 A is marked reopened in `layout-1.md`, and the superseded items there are struck. CLAUDE.md's Backline paragraph and the notes are corrected where they had gone stale; `notes/photography.md` gained *Backline's seeds*.
- **One fix.** Chrome floored three 3 px rules to 2: the calendar's `Pencilled in` stamp (JP-187), and, from the layout-1 pass, the gallery's `Contact sheet` stamp and the picked thumbnail's ring. Each asks `u(3.01)` now, as the map's stamp did. On the published tab at 1440, 768 and 390 no border asked in container units draws .45 px or more off. The desktop canvas still draws 2.
- **Caps:** `--check` 0 failing in all 12 categories, `--seeds` 0 over. Gallery and calendar were re-checked after the fix.
- **`reach.mjs 8`:** 7,656 renders; 104 fields against `fieldReach`, 0 disagree.
- **What ran after the fix:** the border measurement, `build-digest`, and gallery and calendar's `--check` and `inline-probe`. The `dc4d5b5` digest, `reach`, `focus-probe`, `photo-probe`, the other caps, the whole-page `inline-probe` and the published walks ran before it.
- **Digest,** canvas and live, 1296 renders each: themes 0 to 7 have no differing render; 51 theme-8 renders differ in each set, the set predicted before the run. **`build-digest.mjs`,** the old root `index.html` against the new one, fix included: only theme 8's three canvas files differ.
- **Probes:** `inline-probe` whole page at 1440 and 768, PASS (177 slots hit, 52 off, one dead click, the heading's `12`); gallery and calendar re-run after the fix, PASS. `focus-probe --prime --check`: 284 controls, 0 failing; four controls that follow buttons were confirmed by a one-off. `photo-probe` whole page, `--check`, `--blank` (7 appended) and `--drop`: PASS.
- **Published tab** at 1440, 768 and 390, beside the 33 section renders; the new fields seeded, emptied, in prose and in wide words at their caps; and the ticket states by real clicks and keys (`mailto:` intercepted). No page or console error, no sideways scroll, nothing outside its section.
- **`index.html`:** 16,279,126 bytes. `published.html` is unchanged. The committed file opens over `file://`, loads both faces and publishes to `about:blank`.
- **New, for the user.** The media ticket's four labels are cut with `…` when typed in wide letters up to the cap (the ticket number at all three widths, the others at 390, by under half a pixel in the milder case). `limits.mjs`'s sample sentences print whole.
- **Seen, older than this round, left alone.** On the desktop canvas three of the filled header chips show a hairline across the middle (headless Chrome; the same at `dc4d5b5`; the 1440 published tab has none). The likely cause, not proved, is `backlineNotch`'s four 51 % tiles snapping short. The `border` / `borderColor` React warning (Session 8).

**For the user: open items from all sessions**
- **S1.** The strip grain (JP-191) was committed on request; its look has had no comment. The tile restarts at the strip's top, and the strip is a little quieter than its band. `stash@{0}` (the old trial) is not dropped.
- **S2.** An artist who replaces only some sample songs still rests on track 2, and replacing the last sample title moves the card to track 1. The placeholder layouts 2–4 draw the sleeve as a soft 110 px crop. The seeded player title wraps at desktop (its photo is 26 px shorter). The bio at 768 is 1153 tall against 1066 (the master clips the button).
- **S5.** The panel calls a composed setlist head over 60 shortened, though the page draws it whole.
- **S6.** A wide five-letter dot label (`Mancs`) reaches the inner ring. A 19-letter venue whose words don't pair takes a third line at 390. At Pop's layout 1 on a phone, `Lake District · Doors 19:00` ellipsises. A stored list from another template whose first row is `Hidden Warehouse` is stamped on Backline. `mcr` is seeded for Manchester, GB only.
- **S7.** A pencil stamp of 15 `W`s hangs over the ticket's foot at 1440. The review pill row is held clear of the stamp's phrases, so a name and role at their caps take two lines at 390.
- **S8.** The guest-list hint draws at .45, not the frame's `#757575` (joining `--ph` is your call). SIGN UP only opens the mail app: nothing is collected or stored. The fallback Book pill is edited in the panel only. A wide column head at its cap takes two lines at 768 and 390.
- **S9.** The player's labels cut wide lettering at their caps (above).
- **Still open from layout 1** ([`layout-1.md`](./layout-1.md)): `--ph` for the repertoire search and form hints; layouts 2–4's caps are unmeasured and their placeholders not presentable; card 2's player buttons are covered at desktop; the masters' colour disagreements; the other choices listed there.

## Verification

Each session runs the items for the sections it touched, from `source/`; the sweep runs them all.
- `digest.mjs` / `build-digest.mjs` against the baseline (two-server recipe): **themes 0–7 show zero rows**; theme 8 changes only as intended.
- `limits.mjs <cat> --themes=8 --designs=0`, with each section's recorded `--upright` / `--extra-lines` flags, then `--check` (0 failing) and `--seeds` (0 over).
- `reach.mjs 8`, with a probe for each new key.
- `inline-probe.mjs --theme Backline --layout 1 --width 1440,768 --check`: PASS.
- `focus-probe.mjs --prime --check`: 0 failing.
- `photo-probe.mjs` with `--check`, `--blank` and `--drop` for header and media.
- Published tab at 1440, 768 and 390, beside the Figma renders, one pass per ticket. Walk each state: tabs, cue and arrows, sold out with and without a link, calendar before and after a pick, guest list (empty, invalid, valid, no email), all new fields emptied, all at their caps.

## QA reply (filled in at the sweep)

Checked at the sweep (2026-11-30). All are on `backline-qa-round-2`; retest after merge. The new texts are editable in the panel (stamp-ring text in the panel only).

| Ticket | Reply |
|---|---|
| JP-174 | Fixed in `dc4d5b5`: the LP ticket is back. |
| JP-175, 176, 177 | Fixed: the next-stop line, the polaroid with act type and town, and the name's seat on tablet and phone. |
| JP-178 | Fixed. |
| JP-179 | Fixed. The timeline reads 00:00 until a track plays. The title is the cued track's; the frame's "Night Rain" doesn't match its own lit row. |
| JP-180 | Fixed for the sample list: track 02 is cued. A list with every title replaced starts on track 1. |
| JP-181 | Fixed. On the published page a social row shows only once its link is filled in. |
| JP-182 | Fixed. |
| JP-183 | Fixed. |
| JP-184 | Fixed: a per-gig *Sold out* setting. The sample gigs have no ticket links, so no Tickets button is published until links are added. |
| JP-185 | Fixed. |
| JP-186 | Fixed for the sample packages: SOLO rests lit. A tab rests lit only when it hides nothing. |
| JP-187 | Fixed. Until a day is picked, the date is a blank line and "No." has no number. |
| JP-188 | Fixed. |
| JP-189 | Fixed. The sample Social names have no addresses, so they are plain text until addresses are added. |
| JP-190 | Built. SIGN UP opens the visitor's mail app, addressed to the enquiry form's email; nothing is collected or stored. With no form email, the Book button takes its place. |
| JP-191 | Fixed: the strip above each tear is grained. The grain and fibre edge are close to the frames, not pixel-identical. |
| JP-192 | Fixed, except the role: the frame contradicts itself, and one field feeds the hero and the form. |

**Differences QA didn't file, left as they are:**
- The header has a menu and Book Now, not the wordmark and inline links.
- No numbered section eyebrows (`01 ┈┈ …`) or the labels beside them (the track counter among them), and no bio
  `001 · Structure · Bio_01` chip.
- The 12th sample song is *Valerie* again (the frame has *Le Freak*), and the heading counts 12 songs, not 240. So the songs have no
  pager, and their heading and card sit about 36 px lower, centred in the section's fixed height. The five sample gigs fit one page, so
  no pager there either.
- Footer links use the page's section names.
- The calendar ticket prints *Manchester, UK* at every width (the frames: *Manchester*).
- The second track's thumbnail is the player's photo, at every width.
- On the published page at 768 and 390 the review card is taller than the frame (364 against 316, and 396 against 324): it holds the
  longest review's height, so the arrows don't move. The canvas card matches the frame.
