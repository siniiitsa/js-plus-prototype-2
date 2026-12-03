# Backline QA, round 4: the retest of JP-177, JP-187, JP-193 and the replies

**Branch:** `backline-qa-round-4`, off `main`. **Digest baseline:** `759b05f`. Push and PR only when asked.

QA retested the Backline and Headliner fixes on `e8b3a45`. JP-177 (the hero name's height) came back as *not fixed*; JP-187,
JP-193 / JP-200, JP-194 / JP-201, JP-192 / JP-212 and JP-179 / JP-206 as partial or open.

**User calls (2026-12-04)**

- The 1440 bar keeps **all nine links**; Backline's map link becomes **`Shows`**.
- **390 keeps Book Now** (Backline and Headliner).
- JP-187: Backline's calendar ticket prints **the town only**.

## JP-177: the cause

The inlined TT2020 Base ships two sets of vertical metrics that disagree:

| set | read by | ascent / descent / gap (em) |
|---|---|---|
| `hhea` | macOS, iOS | .682 / .155 / 0 |
| OS/2 typo (`USE_TYPO_METRICS` on) | Windows, Linux | .547 / .147 / .052 |

A baseline differs by **0.0635em**. Emulating the typo set in Chrome on the committed build raised the name 12.5 / 8 / 4 px at
1440 / 768 / 390, against QA's ≈12 / ≈8 / ≈3. Every Google font in `source/index.html` was parsed; none differs between its
sets. The frames split the same way by width: 1440 sets a typewriter text node on its element's box, 768 and 390 0.0635em
above it.

**Inferred, not confirmed: QA is not on macOS.** QA's "1440 was ≈16 before" does not quite fit (the theory says ≈12.5 both
times), so the reply asks for the OS and browser.

## Step 1: two faces (JP-177)

`scripts/tt2020-metrics.mjs` patches the font **tables** (Safari ignores CSS `ascent-override`) and writes the face twice,
each with one set in both: `TT2020 Base` (682 / −155 / 0) and `TT2020 Base Narrow` (619 / −218 / 0, the same content height,
so no box moves). `THEMES[8].displayNarrow` is the display face of layout 1 and the footer at 768 and 390. `--check` parses
both. About 32 KB more in the build.

**The gate** (every typewriter node of the 768 and 390 masters against the build, old and new) found that earlier rounds had
written the same raise by hand in more places than the two `lift`s. Each would have been raised twice, and each is removed:

| Section | Removed |
|---|---|
| header | the name's and the wordmark's `lift` |
| footer | `nameRise`, `textRise`, and the guest box's extra bottom padding |
| map | the head's `hDy`, the gig day's `dayDy`; the 390 caption's `nameDy` is now 14 |
| testimonials | the quote's `rise` |
| repertoire | narrow row paddings back to 11 / 11 (the Archivo numbers kept still by `numDy`); the 390 head's `hDy`; the 768 head's tighter `hPad` and looser line (22.44 / 0.955, now the frame's 30.94 / 0.9; the block's height is unchanged); the narrow encore's −1.5 (`encDy`; desktop keeps it) |
| calendar | the narrow `dayTop`, now 12 / 13.5 |
| pricing | the narrow blurb paddings, now 22 / 22.1 and 20 / 20 |

Kept, because they are the frames' own geometry and not the raise: the media's `litDy` and `strikeTop`, the bio's
underline, the calendar's circle.

**The first gate missed two lines** (the 768 repertoire head and the narrow encore): it compared line boxes against a
typed list, and the seeded head's words are not the frame's. The check that settled it compares **ink**: the frames set
glyphs on the text node's box (Figma's render bounds), so 88 typewriter lines of 22 px and up at 768 and 390 were each
isolated in the build and scanned against their nodes. Before the two fixes 77 of 88 were within 1.6 px at the middle;
after them all 25 repertoire lines are (the 768 head reads rows 123–172 and 207–251, the frame 123–172 and 207–252). The
rest outside 1.6 px, read from the numbers alone:

- the header ticket's title and the calendar's terminal line at 390: the tops are on the frame (within 0.7), the bottoms
  are not (a turned line of another width, or one line of a two-line node matched);
- two 768 pricing blurbs: 1–4 px at one end, as before this round or about a pixel nearer;
- **the 390 gig list's rows 2–5, 10–46 px above the frame's, the same before this round**: the frame sets venue names on
  two lines where the build keeps one. Why was not looked into; not changed.

In the published root app the header wordmark is within 1 px of its frame at 768 and 390, and the media player's title
(measured with the frame's words in place of the cued track's) within 1 px at its top.

Smaller type was compared by box only (estimates, not ink). Past about 1 px: the repertoire's search placeholder (about
3 low), the form's promises (2.5 low) and box placeholders (1.6–1.9 low) and the pricing feature lines (1.6 low), each
nearer than before on macOS; and the media rows' second line at 390 (about 1.5 high) and the form's message placeholder
(about 1 high), which moved away by the raise.

Also seen, unchanged and not this ticket's: the bio's underline at 390 sits a line lower than the frame's.

## Step 2: `Shows` (JP-193)

`themedNavLabel` and `footerLinksSeed` take Backline: the bar and the open menu at every Backline layout, and the footer's
seeded links. All three masters' footers read `Shows`. The map's section eyebrow (`Shows / coverage`) is a field and stays.
An artist's own footer label wins.

## Step 3: the town on the ticket (JP-187)

`townOf()` (`data.js`): the Location up to its first comma, trimmed; `vm.ticketTown`, printed by `BacklineCalendar` alone.
The field, its cap and every other seat keep the whole value. Tried: seeded, `Brooklyn, NY`, no comma,
`Greater Manchester Area, UK`, `, UK` (no town, no `·`), emptied, padded spaces; 1440 and 390, before and after picking a day.
`findFieldNode` falls back to the town, so focusing Location in the calendar's panel still boxes the ticket. The field's
Backline hint says what the ticket prints. `limits.mjs` reads this seat's samples without commas (`TOWN_SEATS`).

## Open, waiting on the BA

- **JP-192 / JP-212, the role:** one field feeds the hero (`LIVE ACT` on its frame) and the form (`LIVE BAND` on its frame).
- **JP-179 / JP-206, the player at rest:** the published player stands at 00:00 with an empty bar until a track plays; the
  frames draw a playing state.

## Verification

- Both packed faces parse with `hhea` equal to OS/2 typo (`node scripts/tt2020-metrics.mjs --check`). That, not a macOS render,
  is what shows the operating system no longer matters.
- `digest.mjs`, all nine templates, canvas and live, against `759b05f`: themes 0–7 identical, and Backline's layouts 2–4
  too. Backline's rows that moved: narrow layout 1 and the footer (the face, and the removed offsets), then the 1440 bar's
  links, the footer's `Shows` and the ticket's line.
- After the repertoire fix: `digest.mjs`, theme 8, canvas and live, moves only the layout-1 repertoire at 768 and 390;
  `limits.mjs repertoire` `--check` and `--seeds` 0 failing; `inline-probe --cat repertoire --width 768`: PASS.
- `limits.mjs` map, testimonials and pricing `--check`: 0 failing, as on the baseline. `focus-probe --prime --check` on
  Retro and Lattice layout 1 (the town fallback is every template's): PASS.
- The committed `index.html`, published, on macOS: the name's ink starts at row 650 / 663 / 671 at 1440 / 768 / 390 (frames
  651 / 663 / 671); the narrow face loads; nine links, inline and centred at 1440, in the menu at 768 and 390; menu and
  footer read `Shows`; the ticket reads `PRIVATE PARTY · MANCHESTER` before and after picking a day; no page errors.
- `inline-probe --theme Backline --layout 1 --width 1440,768 --check`: PASS. `focus-probe --prime --check`: 0 failing
  (its new `DRAWN` row judges the calendar's Location box on the town). `limits.mjs` header (`--upright
  --extra-lines=releaseTitle`), footer and calendar, `--themes=8 --designs=0`, `--check` and `--seeds`: 0 failing (its new
  `TOWN_SEATS` row reads the ticket's samples without commas).
- Not checked: a real Windows or Linux machine, Safari, and a phone.
