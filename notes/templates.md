# The designed templates: Retro, Lime, Grunge, Editorial, Pop, Lattice, Paperback, Headliner, Backline and Midcentury — working notes

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **Retro, Lime, Grunge, Editorial and Pop are designed at all four layouts**, and every
  header family is closed: no card of any template draws Retro's checker under another
  template's tokens. There is no flat
  template and no flat header family any more (`FlatHeader` and its three layouts went in Pop's
  layout-1 sweep). Retro's decorative language is gated on `s.retro`, and it gets six
  photographic header layouts where every other template gets four. **Lime is designed at all four of
  its layouts**: each of its Figma pages is the same components as Retro's page of that number
  in another variable mode, so its decoration (arc seams at layouts 1 and 4, glows at every
  layout, the arch portrait) lives in **`s.lime`** blocks inside the shared branches, never in
  a branch of its own — `if (s.lime)` or `if (s.v0 && s.lime)` in the `v0` code, and
  `if (s.v1 && s.lime)` / `if (s.v2 && s.lime)` / `if (s.v3 && s.lime)` ahead of an
  `if (s.v1)` / `if (s.v2)` / `if (s.v3)` whose state is hoisted or `if (s.lime)` inside it
  after the seam — and a value Retro and Lime both draw is gated `(s.retro || s.lime)`.
  The header components are the exception: each is its own branch, so its Lime block is
  `if (s.lime) { … return }` at the head (`HeaderV1`; `HeaderV2`, whose Lime frame is a
  different composition — an upright glass card where Retro tilts a polaroid; and `HeaderV3`,
  a glass nav capsule over an identity panel with no checker floor, whose desktop photograph
  is drawn **mirrored** because its 1440 master's crop flips it — an artist's upload reads
  backwards at desktop and forwards at 768 and 390, a named product call reversible in one
  line). Its header family is `'lime'`: the first four photographic layouts, all four fitted,
  so every card in the setup modal lays out a whole Lime page and the family is closed
  (`plans/lime/`). At layouts 2, 3 and 4 the footer is layout 1's (`NVAR.footer` is 1), and
  at layout 3 it stands on Scheme 2's olive `box1`. That is `vm.footerBand`, read off the page's
  design like Editorial's seat, and it paints the root, the seal's disc and the Book pill's label
  and disc, every node the frame binds to `sem/bg` (JP-067 threaded the pill). Two
  shared helpers grew an additive prop for layout 4: `ArcEdge` takes `TornEdge`'s `bleed`
  (`false` inside a sheet the branch has already bled), and `SealBadge`'s Lime disc takes a
  `scheme` (3 = lime disc with ink marks, 4 = pale disc with ink marks) because the layout-4
  header's seal changes colour between widths.
  **Grunge is designed at all four of its layouts** (`plans/grunge/layout-1.md` … `layout-4.md`;
  the Figma mode is called *Static Youth*, and nothing in the file says Grunge). Its pages are
  Lime's four pages in a third mode, so it has **no blocks of its own**: each of the eleven Lime
  layout-1 blocks, the ten layout-2 ones, the ten layout-3 ones (the gallery's, which has no
  block at either layout, as seven and then eleven ternaries) and the ten layout-4 ones is
  widened to `(s.lime || s.grunge)` and Grunge's differences are `s.grunge` arms inside it —
  or, past a handful, a `G` lookup at the block's head whose Lime arm is the block's own literals. The
  gates are `s.grunge`, the named pairs — `(s.retro || s.grunge)` for grain and torn edges,
  `(s.lime || s.grunge)` for the `sem` reads and the capsule nav — and **`s.designed`** for what
  every designed template draws alike (`TagChips`' sentence-case chips, the root's full-bleed
  hero, the map raster); a
  `(s.retro || s.lime)` site Grunge does not share stays as it is, widened per site from the
  frame and never by grep. Its display face is **Anton standing in for Stones Crush** (not a
  Google Font; user call, 2026-09-21), a third larger per em, so every Grunge size in that face
  goes through `faced()` (× 0.75) and its line height through `facedLh()` — both read `s.faceK`,
  the theme's `faceK` (1 wherever it states none), with an identity branch so no other theme's
  size gains a `calc`; casing stays
  `'title'` and each display or label string takes `textTransform: 'uppercase'` in its own arm.
  **The display sizes carry a distress mask** (JP-056's option C, user call, 2026-09-29,
  `plans/grunge/display-face.md`), since Stones Crush has no web licence: the glyphs stay
  Anton's, and `THEMES[2].distress` — a pinned-seed `feTurbulence` tile inlined as an SVG data
  URI, with its `4em 4em` size — reaches the section as `vm.distress`, which **`distressed(s,
  style)`** beside `faced()` spreads as `mask-image` / `-webkit-mask-image` on the element that
  sets the face, never on a span inside it. The cut is by ramp key at the call site:
  `dispXl` … `dispSm` and `title` (and `Title`, and the `Wordmark` at its Display/Title size —
  header 4's label-size one passes `clean` through `NavBar`) take it; `list`, every label key
  and every `labelStyle` site stay clean, since the texture eats thin strokes. A theme with no
  key gets its style object back untouched, so no other template moves. A mask moves no
  geometry; a glyph whose side bearing overhangs its box loses up to 1px at that edge (map
  layout 4's stat values at desktop), a named diff.
  At layout 1 its decoration is torn black seams owned by the three Scheme-2 bands (media, map, form —
  `TornEdge`'s `grunge` prop), the grain raster as a `lighten` layer (`Grain`'s `grunge` /
  `exact`), a red seal in four sections (`SealBadge`'s `line` is the footer's) and the media
  heading's `GrungeStar`. **Layout 2 is a black page with rings**: no seams, no band grain, no
  seal but the footer's; every glow Lime's layout-2 frames draw is a 1px inside ring instead
  (`s.stroke2` `#FF0000`, `s.ac` or `s.stroke1`, read per node), the grain is inside three
  photographs only (header, bio, gallery), the repertoire's `s.box1` sheet is the page's one
  full-bleed ground, and the form paints no sheet. Its Scheme 2 (`#171716`) and its two Scheme 3
  reds (`#F52E34` on the map's travel card, `#9E1F17` on the testimonials' card) are named
  literals, since no vm key holds them. **Its live states are redrawn, never inherited** — Lime's rule: the
  repertoire pager's current page and the map's pin and lit row are ours (its frames draw
  none), the refused box is the white ring above. **Layout 3 is a black page with one sheet**:
  the gallery's `#171716` band is the only full-bleed ground, since Scheme 4 is Scheme 1 byte
  for byte and the map that paints a sheet under Lime stands on the page here; no seams, no
  band grain, no seal but the bio's red disc and the footer's; grain inside two photographs
  (the header's well and the bio's); and every Lime glow is a plain inside ring again — this
  time proved rather than guessed, since **not one node of the 39 masters carries an effect**.
  Its Scheme 3 is **three** reds, not two (`#DF262C` its `bg` on the pricing stack's featured
  row, `#9E1F17` its `box/1` on the repertoire's middle set card and three testimonials cells,
  `#F52E34` its `box/2` on the map panel), and inside a Scheme 3 node `stroke2` is **white**,
  `stroke1` black 15% and `text1` black — so a Lime block reading those keys lands on the wrong
  value. Its live states are redrawn for the third time where the frames draw none: the
  gallery viewer's scrim and controls, and the map's pin and lit row. **Layout 4 is a black
  page with four red grounds and one dark band, and its seams are torn again**: the header's
  floor, the bio, the gallery and the repertoire stand on Scheme 3's `#DF262C` with black heads,
  the media on Scheme 2's `#171716`, and everything else on the page — the testimonials
  included, since Scheme 4 is the page, so the sheet Lime paints there collapses onto it. The
  seams are layout 1's `TornEdge` path, not Lime's arcs (`ArcEdge` stays Lime's): the media owns
  a red head tear and a black foot at 1440 and 768, the bio a `#171716` foot at 390, the gallery
  a black head and the repertoire a black foot. Effects are back, and every one is a backdrop
  blur (four a page, three of them behind opaque fills); every Lime glow is a ring. Its Scheme 3
  is **four** literals here (`#DF262C` `bg`, `#9E1F17` `box/1`, `#F52E34` `box/2`, `#82211B`
  `box/3`), and two panels moved their binding (the repertoire's to `box/2`, Book Us' to
  `box/3`). The desktop form has no instance on its page, so its main component (`725:2990`)
  is the master, and every Grunge form master prints the component's "KAI MERCER" where ours
  keeps JP-054's shared "Contact Us" — a named diff, the user's call. Its header family is
  `'grunge'`: four cards, Hero spread, Feature spread, Inset Hero and Stacked, all four fitted
  (`HeaderV3`'s Lime block, widened: a black capsule over the red floor, no checker, and the
  desktop photograph **not** mirrored — Grunge's fill is `FILL`), so every
  card in the setup modal lays out a whole Grunge page and the family is closed
  (`plans/grunge/`). At layouts 2, 3 and 4 the footer is layout 1's, and at layout 3 it stands
  on Scheme 2's `#171716`, as Lime's and Editorial's do: `vm.footerBand` takes Grunge as a
  named literal, the gallery sheet's (JP-067). Layout 4 grew two shared
  helpers additive props — `NavBar` takes `links={{ gap, cap }}` (the capsule's fixed 23 gaps,
  the type clamped to fit) and `mark`, and `Wordmark` takes `gap` — and `SealBadge`'s Lime
  `scheme` a Grunge arm at 4, a black disc with red marks.
  **Editorial is designed at all four of its layouts** (`plans/editorial/layout-1.md` …
  `layout-4.md`; the Figma mode is called *Sienna Vale*, which is also its frames' mock artist).
  Its pages are the fourth variant of the same eleven component sets — Lime's layout-1 tree in
  every section at layout 1, its layout-2 tree at layout 2, its layout-3 tree at layout 3 and its
  layout-4 tree at layout 4 — so it has **no blocks of its own** either: every Lime block, at
  all four layouts, is widened to
  **`s.limeTree`** — Lime, Grunge and
  Editorial then, and Pop since its layout-4 sweep folded its pair in; one group flag so no
  block spells a third name — and Editorial's deltas sit behind
  **`s.editorial`**, as a `const ed = s.editorial` and arms or a third arm at the head of the
  block's `G`, the twins' arms byte-identical. A site Editorial does not share keeps
  `(s.lime || s.grunge)`, and one is left: layout 2's gallery caption fill, whose other arm
  (`s.chips[0].bg`) is Editorial's own binding. The gallery's two layout-3 ternaries still
  spelling the pair stand behind an `ed` arm; layout 1's three shared helpers are `s.limeTree`
  now — `LogoMark`'s globe behind an `s.editorial && !s.v3` sparkle arm, `SealBadge`'s Lime disc
  behind an Editorial arm that steps aside at `scheme` 4, and `Photo`'s backdrop outright — and
  every layout-4 block is `s.limeTree`, its seams the twins' own arms (`ArcEdge` `!ed && …` in
  Lime's, `TornEdge` Grunge's). It is **the first light page**
  — paper, taupe and ink bands meeting on straight edges, no seams, arcs, tears or band grain —
  and six of its layout-1 sections stand on another scheme, resolved in `sectionVm` (the
  per-section scheme rule above).
  Its display and label face is **Gloock 400**, standing in for Fontspring's demo Fisterra Fora
  (`plans/editorial/display-face.md` step 2, user call, 2026-10-05, replacing session 0's Noto
  Serif Display at wdth 62.5): one Google Fonts entry, `family=Gloock`, never a second. Gloock
  has one weight, so every Editorial site sets 400 and none asks for Bold, which Blink would
  synthesise. Its cap is .750 of the em against Fisterra's .725, so `faceK` is 0.967 and
  `faced` / `facedLh` scale every Editorial site that calls them. Its widths are `gloockEms()`
  in `data.js` (`GLOOCK_EM` plus the `GLOOCK_KERN` pairs, since Gloock kerns hard), times
  `faceK`, which is `navFace`'s Editorial arm and every Editorial fit's. Casing `'title'`, each
  display or label string uppercased in its own arm (Grunge's rule). Its decoration: **dashed rules** (`DashRule`, an inline-SVG overlay at the
  node's own `dashPattern` — `gap` beside `dash` for an uneven one — on a row's edge, a
  column's upright side (`'left'` / `'right'`) or `side="all"` round a card, taking no height),
  **tape** (`Tape`, a blush or terracotta strip clipping the grain raster at SCREEN, seated by
  its centre), **tilted prints under real drop shadows** (the media mount, the gallery viewer,
  the map's gig panel, the calendar photograph), **sparkles** (`GrungeStar` with a `fill` — the
  same silhouette), an **arch** portrait in the header and the bio, and a terracotta **seal** in
  the bio and the footer (`SealBadge`'s Editorial arm, whose `line` — the footer's flag — inks the
  name in `sem/active/text`, the disc's own pair, where the bio's is `s.bg`: paper under layout
  1's Scheme 3, and ink on layout 3's taupe, where the frame's own `tag/1/bg` would be blush on
  the blush disc). `SIENNA_MEDIA` (`#E6B6A0`, `sem/media`) is
  the one literal no vm key holds; pricing's Book pills are named Scheme 1 literals on
  `BookPill`'s additive `discBg`, and pricing alone draws its instance's stroke
  (`editorialRule`). **Its three hand-scaled Bold statements** — the form's, the testimonials'
  quote and the footer's — are fitted to their widest word rather than broken inside it, as the
  demo face's measure broke them: `min(frame size, calc(100cqi / ems))` on an `inline-size`
  container, the frame's box a `max-width` over `min-width: min-content`, the ems `navFace`'s (Gloock
  at 400, the frames' Bold set at the Regular; the testimonials' and the footer's sizes are
  `faced`) — `vm.titleWordEms`'s Editorial arm for the form,
  `vm.quotes[].wordEms` per review and `vm.footerWordEms` for the footer, each undefined off
  Editorial. **Its live states are redrawn where its frames draw none** (Lime's rule): at layout
  1 the map's pin and lit row (paper in an ink ring; paper under ink, bled to the row's edges) and
  the refused box above; and where they draw one it is followed — the repertoire's pager marks
  its page in a terracotta ring (`Pager`'s Editorial arm; Grunge's frames mark none) and the
  map's by its ink numeral alone. That decoration — tape, prints, sparkles, the seal — is layout
  1's (layout 3's bio borrows the tape and a sparkle, and layout 4's media and gallery the tape
  and the prints). **Layout 2 is a paper page with the dashed rule alone**: no tape, leant print, sparkle or
  seal but the footer's; `DashRule` on nine sections (all but the gallery), 10, 10 on cards and
  rows, 5, 5 on the repertoire and the testimonials' tiles, 6, 6 on the form's boxes and 10, 11
  round the bio's card; square cards where the twins round theirs; and a terracotta-ringed arch
  photograph in the header. Its sections stand on four schemes — the repertoire's terracotta
  sheet and pricing's ink band at 1440 alone, paper narrow; media's and the calendar's taupe
  cards on the paper page; the form's full-bleed terracotta band — with eight nested nodes on
  `s.onScheme` (the scheme rule above). Its live states: the repertoire's pager is filled at
  every width (`Pager`'s additive `endBox` fills its two arrows) and marks the current page with
  an ink ring no frame draws; the map's lit pin is redrawn, an ink disc in a paper ring, where
  its idle dots are the frame's own paper at .6; pricing's picked chip is the frame's; and the
  form's refused box is a solid 2px paper ring. **Gloock's J descends 0.187em** where the
  frames' face sits on the line, so the calendar's slot marks are lifted 0.05em in their tight
  line box (a `position: relative` nudge that moves no box; Noto's was 0.09) and pinned to
  Gloock's widest mark, `OCT 06` (`u(436)` at 1440, 269 at 768), and the map's clipped venue box
  pads 0.02em under the glyphs and gives it back (Noto's 0.24em J took 0.1). **Layout 3 is a
  paper page between four full-bleed grounds** — the ink header (Scheme 3, its nav Scheme 5), the taupe gallery (2), the terracotta
  map (4) and the taupe footer (2, by page) — every band meeting its neighbour on a straight edge
  and **every card square** where the twins round theirs; no effect on any node, no leant print,
  no seal but the footer's, the bio trading Lime's seal for layout 1's tape and a terracotta
  sparkle over its square card. `DashRule` on eight sections (all but the header, the gallery
  and the footer): 10, 10 on cards and rows, 5, 5 on the repertoire's sets and square pager
  pills and the testimonials' cells (the ink `quote-cell` left bare, as its frame draws it — a
  seat, not a register), 6, 6 on the form's boxes. Its live states: the gallery viewer (above);
  pricing's moving FEATURED seat, the frame's own ink row read off `s.onScheme[3]` wherever the
  filter stands it; the map's lit row the frame's own and **followed** — paper dashed paper 56%
  under terracotta type — its idle dots **redrawn** in paper at the frame's .6, since Scheme 4's
  viewport resolves their `text/2` to ink on the dark plate, and its lit pin paper in a 2px ink
  ring; the form's refused box (above); the footer seal's name (above). Gloock's glyph floor is
  measured per site against the frame's `absoluteRenderBounds` and lifted only where it shows —
  0.055em on the calendar's numeral and month (the J of JUNE), 0.08em on pricing's numeral,
  0.055em on the map panel's title, 0.06em on the form's head and, as baseline-aligned rows
  lifted whole, the form's price row (0.08 × the price) and the testimonials' numeral row
  (0.055 × the numeral). Noto's were 0.09, 0.09, 0.07, 0.08, 0.09 and 0.08
  (`plans/editorial/display-face.md` step 4, layout 3's table). The bio's ID-card name is
  fitted to its widest word (`cardNameEms`, HeaderV2's rule), since Gloock's MERCER outran
  the 1440 cap. **Layout 4 is ink, taupe,
  paper and terracotta on straight edges**: the header's photograph fades to ink over the ink bio
  (Scheme 3), then the taupe media band (2), the gallery and the repertoire on one ink ground
  (3), the map, pricing, calendar and form on the paper page, and a terracotta testimonials
  sheet (4). The root paints every seat, so the Lime blocks' own grounds read the seat's `s.bg`
  where Lime's read Scheme 1 keys (the bio's band is `s.ac` under Lime), and the testimonials
  block paints no sheet, Grunge's route for the opposite reason. No seam anywhere — `ArcEdge`
  stays Lime's and `TornEdge` Grunge's — so the media meets the gallery taupe into ink, straight,
  where the frames stand the video between. Layout 1's language comes back on two sections: the
  media sleeve and the gallery spotlight are **tilted prints** (Figma +2.33° and +1°, so CSS
  `rotate(-2.33deg)` and `rotate(-1deg)`, spaced by the unrotated slot at 1440 and 768 and by the
  rotated box at 390), the sleeve bordered 5px paper under layout 1's blush **tape** and clipped
  at 390 by its column, the spotlight in a `#1D1D1D` mount under the drop shadow and clipped by
  its row at 1440 and 768; and the header's avatar is an **arch** in a 3px blush ring. **Every
  card is square** but the map card (6) and its ticker (10). `DashRule` on five sections: the
  repertoire's rows 7, 7 in paper 56% (the letter heads 2px); the map's card, stat cells and
  ticker 7, 7 in terracotta; pricing's row rule, the form's head rule and its underline boxes
  10, 10 in terracotta; the calendar's panel 5, 5 in ink (none at 390), its wizard card, idle
  chips and boxes 10, 10 in ink and its date and package cards 10, 10 in terracotta; and the
  form's step rules 2, 2 in ink. Effects are four backdrop blurs, of which only the bio's glass
  reads, and the print's shadow; every Lime glow is a ring (the sleeve's 5px paper border, tile
  `at`'s 3px paper ring, the gallery thumbs' 4px terracotta ring, 8 on `active` at 1440 and 768).
  Nested nodes read `s.onScheme`: the header's capsule, links, pill and chips `[1]` and its seal
  `[4]`, the bio's and pricing's chips `[1]`, the gallery's square arrow discs `[4]`, the map's
  viewport `[3]`, the calendar's Back pill `[3]` and the testimonials' second cell `[1]`; the
  media head is `SIENNA_MEDIA`. Every display head is fitted to its widest word (`vm.titleWordEms`,
  `navFace`'s Gloock ems; the header's name on `vm.cardNameEms`) where the twins' `break-word`
  heads would split a long word, and the repertoire's artist stops at 60% of its row where the
  twins let it take the title's room. Gloock's floor is lifted 0.07em on the map's numerals,
  0.055em on the calendar's stacked display lines, the form's head and ENQUIRE and the
  testimonials' head, 0.06em on the form's labels and 0.045em on pricing's numeral (Noto's were
  0.09, 0.09, 0.08, 0.08, 0.07 and 0.07; `plans/editorial/display-face.md` step 4, layout 4's
  table). The repertoire's clipped title pads 0.02em under its J (Noto's 0.1) and the artist
  pads none. Pricing's plan names and numerals are `faced`, as the frame states Fisterra there. Its live
  states: the repertoire's lit rail cell terracotta lettered ink, the map's lit pin the marker's
  ink disc in a paper ring, its 120 mi ring redrawn terracotta at .3 where the frame's ink
  vanishes on the raster, and the refused boxes, which drop their dash — the wizard's for 2px of
  solid terracotta, the form's for a 2px ink underline. As on Grunge's page, the desktop form
  has no instance (the main component `725:3049` is the master), and every form master prints
  "KAI MERCER" where ours keeps the shared "Contact Us". Its header family is
  `'editorial'`: four cards, **all four fitted** — Hero is `HeaderV0`'s Lime block, widened (an ink capsule on
  `s.box3` with the sparkle mark, an arch portrait card, a one-tone title fitted to its column
  in Gloock's ems (`navFace`), chips in terracotta and blush), and Feature spread `HeaderV1`'s (an outlined
  terracotta capsule on paper with Grunge's fixed 18 gaps, the arch photograph — its 1440 `CROP`
  a stretch, drawn instead as a cover anchored at `95% 50%` — dashed square face and place
  cards, the Book pill on `s.onScheme[4]`, `LimePin`'s additive `fill` for the outlined pin
  tile, and a one-tone title fitted to its column's widest word in Gloock's ems, `vm.cardNameEms`,
  at every width — JP-092, user call, 2026-10-01, which fits Lime's and Grunge's titles in the
  same block the same way, each in its own face's ems), and Inset Hero `HeaderV2`'s (a square well with one floor fade, ringed in Scheme 1's
  ink; a blush Scheme 5 capsule ringed ink round ink links at Grunge's fixed 18 gaps; a blush
  Book pill on an ink disc; a one-tone paper title over Scheme 1's blush and terracotta chips,
  fitted to its column's widest word, `vm.cardNameEms`, at every width — JP-102, user call,
  2026-10-06, JP-092's shape, which fits Lime's and Grunge's titles in the same block;
  and an ink arch card in a terracotta ring round an arch portrait), and Stacked `HeaderV3`'s (a
  paper capsule over the ink floor — `NavBar`'s additive `fill`, `s.onScheme[1].bg` — with
  Lime's globe, since `LogoMark`'s sparkle stops at layout 3, and the links at Grunge's fixed 23
  gaps, `navGapEm` 0 at `d >= 1`; the arch avatar; a one-tone paper name fitted to its column's
  widest word, and at 768 boxed and its whole line fitted to the room beside the seal, held at
  0.6 of the ramp — JP-109, user call, 2026-10-06, which fits Lime's and Grunge's names in the
  same block, each in its own face's ems;
  the photograph **not** mirrored, Editorial's fill being `FILL`; and Lime's disc seal on
  `s.onScheme[4]`, a terracotta disc with ink marks) — so every card in the setup modal lays out
  a whole Editorial page and the family is closed (`plans/editorial/`). The footer is layout 1's
  on every page, on ink but for layout 3's, which stands on taupe.
  **Pop is designed at all four of its layouts** (`plans/pop/layout-1.md` … `layout-4.md`; the
  Figma mode is called *Pop*, and its frames' mock artist is Kai Mercer). Its layout-1 page is
  the fifth variant of the same eleven component sets — Lime's layout-1 tree in ten sections
  and **Retro's** *Floating cards stack* in the media player — and its layout-2, -3 and -4 pages
  are Lime's trees in all ten, so it has no blocks of its own either. Each Lime block was widened
  per site, as its session fitted it, to the pair `(s.limeTree || s.pop)` with Pop's deltas
  behind **`s.pop`** (a `const pop` and arms, or a fourth arm at the head of the block's `G`),
  and once the family closed the pairs folded into **`s.limeTree`**, which now names all four
  designed templates (`limeTreeTheme()` with it; `plans/pop/layout-4.md`, decision 2). Retro's
  own `v0` media body is dressed behind `pop`, so Lime's layout-1 media block is the one that
  steps Pop out (`s.v0 && s.limeTree && !s.pop`) and Pop falls through it to Retro's. The shared
  helpers a Pop site calls take the same flag at every layout — `labelStyle`'s tracking,
  `LogoMark`'s globe, `BookPill`'s Lime branch, `TagChips`' padding, `NavBar` and `HeaderV0`'s
  `lime`, `Pager`'s Lime branch; three keep Pop's own arm first, and must: `SealBadge`'s
  smiley-globe ahead of the Lime disc (stepping aside at `scheme` 4 and 5), `Photo`'s backdrop
  and the layout-3 gallery tile's ink. **The layout-1 frames are not a variable mode
  outside the header**: ten of the eleven variants carry raw hexes and sizes, and the desktop page and
  several narrow masters are in Lime's mode, so a styled node renders Bebas Neue at Lime's
  size there — a mode leak, drawn in Pop's own ramp. Every other raw hex is followed as a named
  literal (the `POP_*` tables), Lime's and Retro's leaked hexes included; two leaks that read as
  defects are overridden (the gallery's invisible eyebrow, its counter chip) and three leaked
  faces are set in Pop's own (Anton pager numerals in the label face, Roboto Mono clocks in
  `s.body`, the 390 pill's Soulway in the display face). Its display and label face is **Titan
  One standing in for Chunko Bold Demo** (a demo licence; user call, 2026-10-02) at **`faceK`
  0.98**, so `faced()` / `facedLh()` are not the identity under Pop, layouts 2–4 included;
  Titan has one weight, so a Pop display string never takes a `fontWeight`. Its nav advance
  table is `titanEms()` (`TITAN_EM`, read off the DOM) × 0.98, and Titan sets its glyphs
  0.11–0.14em lower than Chunko in the same line box, so each display head is lifted per site
  (`top: -0.14em` at lh 0.75–0.89, 0.13 at ~0.83, 0.12 at 0.906, 0.11 on the calendar's month).
  Casing is `'title'`, each display or label string uppercased in its own arm. **Its schemes
  are inferred, not bound** (the per-section scheme rule above): `THEMES[4].schemes` carries 2,
  3, 4, 6 and 7, `SCHEMES_OF.Pop[0]` seats the repertoire on 6 (violet), the calendar on 4
  (blue), the testimonials on 2 (lime) and the footer on 3 (pink) — every page, since it has no
  page row — and the nested cards read `s.onScheme[n]`: the header's capsule `[3]`, the media's
  card and player `[3]` / `[6]` (its track cards on `[1]`'s seven tags), the gallery's panel
  `[2]`, the map's tile and gig panel `[6]` / `[7]`, pricing's three cards `[6]` / `[2]` / `[3]`,
  the form's shell and half `[6]` / `[3]`, the testimonials' card `[6]`. Two of Scheme 1's
  facts turn the twins' round: **`text3` is the frames' second ink** (black on white, white on
  the dark grounds), a `sem` and vm key of Pop's alone, where `s.tx` is violet; and the active
  pair is **black** under white, so `pillBg` is black and a Pop arm never takes it for the
  accent. Its decoration: **no seams** — where a ground changes it is a **10px inside rule** on
  one side of a section's root (the header's foot lime, the repertoire's top lime, pricing's
  blue, the calendar's pink, the testimonials' violet); **stickers** — the smiley-globe seal
  (`SealBadge`'s Pop arm, spinning, in the header, the form and the footer), the smiley sun
  (`PopSun`, the bio and the footer), the gallery's asterisk, the repertoire's lightning and
  heart, pricing's starburst and rings, the calendar's sparkle; **scribbles** (the header, the
  bio's stadium stroke, the map, the form) and **squiggle arrows** (the media, the calendar),
  each transcribed off its node's `fillGeometry`; **dot grids** (`PopDots`: the bio, the media
  card, the calendar); **leant cards** (the media's ±1°, pricing's three at Retro's `TILT`
  angles, the testimonials' backs as turned insets off the card); real drop shadows where the
  node's `effects` carry them (the bio photograph, the testimonials, the gallery's card); and
  no texture. Pricing's root clips sideways and the footer's both ways (`popClip`,
  `popFootClip`), so the leant deck and the 390 corner sun never scroll the page; `popClip`
  reaches layout 2's header too, whose 768 sun runs 15 past the page. **Four strings
  are fitted to their room** in `titanEms` × 0.98, where Titan sets wider than Chunko: the three
  hand-scaled statements by their widest word — the form's (`vm.titleWordEms`' Pop arm), the
  testimonials' quote (`vm.quotes[].wordEms`), the footer's (`vm.footerWordEms`) — and the
  calendar's 390 month by its whole label (`vm.calMonths[].ems`). **Its live states
  are redrawn where its frames draw none** (Lime's rule): the map's lit row and pin on Scheme 7's
  own active pair, the form's refused box a 2px white ring on the pink half; and where they draw
  one it is followed — the repertoire's pager marks its page pink, the calendar's booked day is
  the frame's .38 with no strike, and its foot is JP-088's line-as-link, no pill. The media
  keeps Retro's Soundcloud seat. Its photographs are its own (`SEEDS.Pop`, eight `pop-*.jpg`;
  the gallery strip seeds seven distinct pictures where the frame borrows Retro's), and
  `Photo`'s empty backdrop is `s.tx`, the violet the hero's frame stands under its
  photograph (`s.box2` at layout 3, `s.box3` at layout 4). Its header family is `'pop'`: four
  cards, **all four fitted** — Hero is `HeaderV0`'s Lime
  block widened: a glass capsule on Scheme 3 (`#FFFFFF` at 12% under a blur drawn on a layer of
  its own, never on the bar, so NavMenu's fixed panel is not trapped in it), a circle portrait
  in a pink ring, the location and kicker at Label/SM, a one-tone white title fitted to its
  column, a lime scribble under it, the smiley-globe seal and the 10px foot rule — and Feature
  spread, Inset Hero and Stacked are `HeaderV1`'s, `HeaderV2`'s and `HeaderV3`'s (below), so
  every card in the setup modal lays out a whole Pop page and the family is closed
  (`plans/pop/`). The footer is layout 1's on every page, on pink.
  **Layout 2 is a white page of rings, and it is bound** (`plans/pop/layout-2.md`): every
  variant but the footer binds its colours and type to the *Pop* mode, so its seats are read off
  `explicitVariableModes` and a raw hex is a leak, judged per site (the repertoire pager's Lime
  and Retro hexes followed through layout 1's `POP_REP`; the 390 header pill's Anton set in
  Titan). Every section is Lime's layout-2 tree node for node, its block widened per site (the
  pair, folded since) — the gallery, which has no block, site by site — with Pop's deltas
  behind `pop` or a fourth arm on `G`. **Body copy binds `sem/text/2`**, so it is `s.tx`
  (violet) here, layout 1's `text3` reflex turned round. The page is Scheme 1 white with media
  and the calendar lime Scheme 2 cards on it (the root's `cardOnPage` painting `vm.pageBg`
  round them), the repertoire a grey `box/1` sheet ringed 1px pink, the form a full-bleed blue
  Scheme 4 band, and the footer layout 1's pink. Nested nodes read `s.onScheme` (the scheme
  rule, listed there): the header's Book pill moves from Scheme 3 to 4 at 390
  (`s.onScheme[s.mob ? 4 : 3]`), each of the media fan's five cards and the list's five pill
  rows stands on its own scheme (Schemes 5 and 8 seat only these), and the form's sidebar and the
  testimonials' big card, both Scheme 2, bind `box/1` `#D7FF23` where the scheme's ground is
  `#C6F200`. Every edge is a **solid inside ring** — 8px (the header's photograph), 5 (the
  gallery), 4 (the bio card, the plan card, the media's rows and discs, the form's photograph),
  3 (the testimonials), 2 (the header's cards), 1 (chips, capsules, sheets, rows) — with no
  dash, no glow and no 10px rule: the media `Section`'s 5px lime top and foot at 1440 is the
  page's one band rule (`popMediaRule`, on the root beside `grungeRule` and `editorialRule`),
  and pricing's narrow roots are ringed 1px pink. The header carries layout 1's stickers alone —
  `PopDots` (an additive `xs` / `vw` for its uneven columns) and `PopSun` — round an oval
  photograph in an 8px lime ring, with pill-tall face and place cards (`LimePin`'s additive
  `ink` and `glyph`). Pricing's coral plan card leans 3° (1° at 390) inside a slot wrapper that
  gives back `w·sin θ / 2`, Figma's rotated-box spacing, and needs no clip. Effects are the
  frames' own: the hard offset `Retro/Poster` blocks under the nav's, the bio's and the
  calendar's pills (through the caller's `style`) and the bio photograph's soft shadow. Titan is
  lifted 0.14em at every display head (0.13 on the media's); the calendar's slot pin is
  re-measured in Titan (317 / 198 on the 1440 / 768 frames) and its marks are a four-colour row
  palette, teal, violet, pink and pink. **Its live states**: the repertoire's pager marks its
  page pink, the frame's own, and the map's pager, which no Pop map master draws, wears the
  repertoire's dress; the gallery's pick ring is re-inked lime against the pink tile edge;
  pricing's picked chip is the frame's yellow fill under its tag's black label (user call,
  2026-10-05); the form's refused box is 2px of the card's pink; and the testimonials' picked
  tile is Scheme 3 pink rather than the card's fill. The header defaults to Minimal at this
  layout, and `vm.navFits` takes the Grunge / Editorial arm against the frame's 656 bar
  (`notes/nav.md`).
  **Layout 3 is layout 2's bound page again, on Lime's layout-3 tree** (`plans/pop/layout-3.md`):
  every variant but the footer binds the *Pop* mode, and its one raw paint, the bio's teal
  sparkle, is Scheme 1's `tag4` to the byte (`s.chips[3].bg`). Every section is Lime's layout-3
  tree node for node but the bio, its block widened per site (the pair, folded since) — the
  gallery, which has no block, at eleven sites — with Pop's deltas behind `pop` or a fourth arm on
  `G`. The page is Scheme 1 white broken by the header's **violet card**, a full-bleed **lime
  gallery sheet** (Scheme 2) and a **blue map band** (4), then layout 1's pink footer, every band
  meeting the next on a straight edge — no seam, no rule between bands, no effect on any node.
  The header is seated on 6 at every width, since its card is Scheme 6 at all three while the
  frame round it is white at 1440 and the card's own violet narrow, so the root paints
  `vm.pageBg` round it at desktop alone (`cardOnPage`); the calendar is layout 2's lime Scheme 2
  card again, in the composed column. Inset Hero is `HeaderV2`'s block widened: a violet well
  under one `box/3` floor fade in a lime ring, a violet capsule ringed pink round lime links, a
  violet Book pill on the violet card, white name and Listen (`s.text3`), a one-tone lime title
  fitted to its column (`vm.cardNameEms`, JP-102's rule) over a white location and Scheme 1's six
  chips, and a lime card ringed pink round a portrait **centred** in it, as every twin's frame
  draws it and only Pop's block does. Cards and cells stand on seven schemes and read
  `s.onScheme` (the scheme rule, listed there): the audio card, the repertoire's lime, pink and
  blue sets, pricing's featured row, the map's panel with its viewport inheriting Scheme 3, the
  form's card, and the testimonials' five quote cells on five schemes beside a Scheme 3 stat card.
  Three Scheme 2 cards split as layout 2's did: the form's card and the testimonials' lime cell
  bind `box/1` `#D7FF23`, pricing's featured row `sem/bg` `#C6F200`. The bio trades Lime's seal
  for **Pop's smiley-globe seal on Scheme 4** (`SealBadge`'s Pop arm on `s.onScheme[4]`, at the
  photograph's corner, the 768 master's off-card x not followed), the calendar's sparkle
  (`POP_SPARKLE_D`, drawn behind the card's copy at 390) and the hero's scribble at 0.3455 under
  the name, and closes its card on a 5px pink bar where the twins rule a hairline. Every edge is
  a **solid inside ring** — 8 / 8 / 2 (the header's photograph), 5 (the gallery's tiles, lime on
  the lime sheet, so the photograph is clipped 2px inside it or its anti-aliased corner shows), 4
  (the header's card and portrait, the media's rows and discs, the repertoire's sets, the
  calendar's card), 2 (the map's date discs and lit row, the calendar's free dots), 1 (the rest).
  The media list is layout 2's five pills, each pinned at its master's division (116.8 / 110.8),
  so one track is never a list-tall stadium. Titan is lifted per site: 0.14em on
  every head at lh 0.89 and 1 and on the calendar's numeral and month, pricing's numeral and the
  testimonials' numeral row; 0.1 at Display/Title (the header card's name, *BOOK ME*, *PRICING*,
  the map's two heads) and on the form's price row; 0.12 on the testimonials' quotes and marks;
  0.08 on the map's venues and the testimonials' names. **Its live states**: the gallery viewer
  black at .94 under pink controls (`notes/gallery.md`); pricing's FEATURED seat, the frame's
  lime row wherever the filter stands it; the map's lit row the frame's own Scheme 3 pill, lime
  under pink type in a violet ring with its date disc turned pink, its lit pin that row's pair, its
  lit chip the band's teal, its 390 pager arrows unfilled (`Pager`'s `endBox`); the form's refused
  box 2px of the card's pink. The header defaults to Minimal here too, and `vm.navFits` takes the
  Grunge / Editorial arm against layout 3's 684 (`notes/nav.md`).
  **Layout 4 is pink, lime, pink, white and blue on straight edges, with layout 1's 10px rules
  back** (`plans/pop/layout-4.md`): bound again, every variant but the footer, and Lime's layout-4
  tree node for node in six sections, with Pop's stickers in the other four. The header's
  photograph fades from `sem/box/3` to pink over the pink bio (Scheme 3), then the lime media
  band (2), the gallery and the repertoire on one pink ground (3), the map, pricing, calendar
  and form on the white page, and a blue testimonials sheet (4) — `SCHEMES_OF.Pop[3]`,
  Editorial's row in shape. The root paints every seat, so each block's ground reads the seat's
  `s.bg` (Editorial's trap 1) and the testimonials paint no sheet. No seam: where a band ends at
  1440 and 768 a **10px inside rule** stands at its own foot — the bio's teal (`POP_MEDIA`), the
  media's and the repertoire's violet, the testimonials' teal — and none at 390; the media meets
  the gallery lime into pink under its violet rule, where the frames stand the video between.
  **Stickers on four sections, each layout 1's drawing at another scale**: the bio's lime dot
  grid (`PopDots` × 1.4376, 0.805 at 390), the media's pink one (× 0.517, none at 390, where the
  master's two are covered), the gallery's smiley sun and teal asterisk, the repertoire's violet
  starburst (`POP_STAR_D` verbatim); the sun and the starburst stand behind the uppercased heads
  that reach them. **Every card is Lime's rounded shape in a solid inside ring** — 5 (the media
  sleeve, the gallery spotlight), 4 (the gallery's idle thumbs, the map's card, cells and ticker,
  the wizard card, its idle chips and date box), 8 (the active thumb), 3.04 (the header's
  stadium avatar), 2 (the map's pin), 1 (the rest) — no dash, no tilt, no tape, no mount; the
  photographs inside a ring of another colour are clipped 2px inside it (the spotlight, the
  thumbs, the map raster on its outer sides). Effects are four backdrop blurs, of which only the
  bio's glass reads. Stacked is `HeaderV3`'s Lime block: a white capsule on `s.onScheme[1]` with
  Lime's globe stroked 4 and a black Book pill round a pink arrow, a lime-ringed stadium avatar
  (its own seed, `SEEDS.Pop.avatars[3]`), a white one-tone name (`s.text3`) fitted as JP-109's,
  the seat's six chips, and **Lime's disc seal** — `SealBadge`'s Pop arm steps aside at `scheme` 4
  and 5 — blue with teal marks at 1440 and 768 (`[4]`) and teal with violet at 390 (`[5]`).
  Nested nodes read `s.onScheme` (the scheme rule, listed there): the bio's card is Scheme 2 at
  1440 and 768 and the seat's own at 390 (one alias, `card`); the map's four stat cells stand on
  four schemes, its ticker on 5, its viewport on 3; the calendar's Back on 3 and Send Enquiry on
  2; the testimonials' four cells on four seats (blue, black, pink, teal). Every display head is
  fitted to its widest word in Titan's ems, and the repertoire's artist stops at 60% of its row,
  Editorial's cap. Titan is lifted by token: 0.14em on every head and on pricing's and the map's
  numerals, 0.1 at Display/Title (the kicker, the now-playing slot, the repertoire's rows as one,
  the wizard's stacked lines, ENQUIRE), 0.12 on the testimonials' marks, 0.08 on Display/List
  over a line. **Its live states**: the repertoire's lit rail cell lime lettered pink; the media
  grid marks no tile (the frame's, a user call); the map's lit pin the marker's own pair and its
  ticker's arrows violet where the frame's yellow vanishes on teal (a user call); the wizard's
  refused box 4px of violet at the idle ring's own weight, and the form's Lime's 2px of violet
  against its 1px lime ring. The desktop form is an instance at last (`964:73243`), and it prints
  "CONTACT US" where the narrow masters print "KAI MERCER"; ours keeps "Contact Us".
- **The bio's layout-1 reference line** (JP-090) moved to `notes/bio.md` on 2026-10-13, when the bio
  got a notes file of its own.
- **A seal's ring clamps its own copy of the name** (`plans/char-limits.md`, session 1, user call,
  2026-10-13). Wherever Badge text is empty, `SealBadge` sets `vm.badgeText`, the artist's name,
  twice round its circle. That is the header's seal, the footer's, bio layouts 1 and 3, Retro's
  calendar layout 1, Pop's form layout 1 and Grunge's pricing layout 1. A long name used to set the
  two copies over each other. `sectionVm` now clamps the fallback to the ring's fit, `sealCap(cat,
  theme, design)` in `data.js`: the header's `badgeText` cap, or `IDENTITY_CHARS[cat].seal`. The
  fit is measured by `scripts/limits.mjs`'s ring test, which reads each copy's span along the path
  (`startOffset`, `text-anchor`, `getComputedTextLength()`) against the other copy and the marks
  turning with it. It is one number per seal drawing:
  - Retro's §10.2 seal: 19;
  - Lime's: 13 (22 on its layout-3 bio, the classic seal);
  - Grunge's: 14;
  - Editorial's: 16 (10 on its layout-4 header);
  - Pop's: 12 (10 on its layout-4 header, the Lime-disc tree).

  Editorial's and Pop's layout-4 header seals fit the seed's ten characters exactly. A typed Badge
  text is capped to the same fit in the panel. `EncoreSection` is unchanged. A section that gains
  a seal needs an `IDENTITY_CHARS[cat].seal` entry, or its ring is unclamped.

- **Retro's header layouts 5 and 6 grow to fit** (JP-138 · JP-139 · JP-140, QA, 2026-10-15). They have
  no Figma page, so their `aspectRatio` is a floor, not a frame. Each root is `overflow: clip` (the
  radius, but no scroll container, so `min-height: auto` follows the in-flow content) and its content
  is in flow. Where it fits, the hero is the ratio's box to the pixel (layout 6 at desktop and 390 digest
  to zero); where it does not (the overlay card, a name that takes three lines) the hero takes the
  height. **`HeaderV4` is the grid itself** (rows `minmax(auto,1fr) auto minmax(auto,1fr)`, padding
  24 / 18): the nav row, the card in the middle row with a 12px margin, the photo, scrim and seal
  absolute. A wrapper between the ratio box and the grid made the fr rows indefinite and the hero
  overgrew by 38px at 1440. The card used to be centred on the hero by `top: 50%`, whatever the nav
  did, and sat on the links at 768; now it centres while the nav leaves room and drops below it
  when not. At 1440 it moved 15px down, because the old card overlapped the nav's box by 3px and
  the 12px margin is new. The in-flow children are `position: relative`, or the absolute scrim paints over them.
  `HeaderV5`'s tag block takes `marginLeft: auto`, so it stays at the right when it wraps onto its own line.

## Inline editing (plans/inline-edit-all.md, Retro headers 5 and 6, 2026-10-22)

Layouts 5 (*Overlay card*) and 6 (*Stage wide*) are header-only designs: the modal stops at four cards, so the probe reaches them as a user does, with card 1's page and the header's `arch` moved (`--layout 5` / `6`), and the body under them is layout 1's. Layout 5's card reads title, subtitle, `cta1`, `cta2`, the six chips and the seal's badge text; it draws **no kicker and no location** (`Retro.4.header.kicker` / `.location` in the ledger, though `shared` keeps them in the panel). Layout 6 reads title, kicker, location, `cta1`, the chips and the badge; it draws **the kicker twice**, bare in the inset card under the name and as `● DJ · LIVE ACT` above the title, so `*.5.header.kicker` is `INLINE_LINES` `['{}', '● {}']` (the bare form is listed too, since a slot with a line is spoken for by it and the card's copy would stop opening). The `Kicker` component is used by `HeaderV5` alone. Layout 5's stats (`4.9 ★ Experience`, `5 pcs Line-up`) and *Tell me your date* are the frame's literals, which no field owns (`FIELDS.header`'s own comment). Both seals open `header.badgeText` in the floating box, the field box on the disc, as the other templates' header seals do.

## Panel labels (2026-11-13, QA ticket: 47 field labels reworded)

Display strings only: each is the `l:` of a `FIELDS` entry in `data.js`; keys, caps, `in` and stored values did not move.
One mechanic is not a plain rename. The header's shared `kicker` was *Kicker* in Retro's header and *Small heading* in the Bio and
Form panels where the box is hosted (`hostedL`); QA 2026-11-17 made it *Small heading* everywhere and `hostedL` is gone. Gallery and
Map own a `kicker` and read *Small heading* outright. The header's `showTags` select is now labelled *Tags*, like the
list input beside it, so its options read *Show tags* / *Hide tags* (`SHOW_HIDE_TAGS`; stored values stay `show` / `hide`).

## The desktop bar and the pinned bar (sticky-nav ticket, 2026-12-08 / 09; `plans/sticky-nav.md`, `notes/nav.md`)

**This reverses the header-nav calls for every template at desktop** (a hamburger and Book Now at layouts 1–4; no wordmark, globe,
centred name, Listen or links capsule; no capsule ground, 2026-11-13) **and "the menu never covers the page"**, which the pinned
drop-down breaks. Tablet and phone keep the burger bar. Hero copy removed on 2026-11-11 stays removed. The newer four's own
*The header* subsections below describe their **layout 1**, which still stands (and stands on `vm.barLinks` now); their layouts 2–4
changed here.

- **Classic five, layouts 1 and 4** (`DeskBar`, `classicNavFit`): globe or mark (Editorial's layout 1 a sparkle) and the name, every
  section link, Book Now; a capsule 74 high, radius 85 (Lime `#15180f`, Grunge `#000`, Editorial `#0e0e0e` at layout 1 and paper
  `#f6f0e8` at 4, Pop white 12% with a blur layer at 1 (`GlassLayer`) and white at 4); Retro has no ground and is 42 high. Links 16–24px
  by template. Layouts 2 and 3 (`CentredBar`, `centredNavFit`): the Music / Gigs / About capsule (outlined at 2, filled at 3, in the
  hero card), the name centred, Listen and Book Now. Retro's layout 3 takes the frame's 13.12px links and 19.68px name, and its name
  caps at 14 characters (the polaroid's caption; older than this branch).
- **Newer four, layouts 2–4** have no frames: the same shapes in their own wordmarks (no Paperback `brandTag`), faces and pills
  (`OwnMark`, `OwnPill`, `ownLinkStyle`; fits `ownDeskFit` / `ownCentredFit` over `OWN_BAR`). Links and Listen take the name's ink, the capsule
  stands on the header's own ground (corners: Lattice 3px, Paperback 19px at layout 4, Headliner and Backline square; Headliner's
  links capsule is ringed in its hairline; Backline's dot is mustard), layout 3's card has a head fade while the bar is inline, and
  the pills spill the 30.6px row evenly so the hero stays put. Awaiting the user's sign-off from screenshots.
- **The pinned bar** per source layout: layouts 1 and 4 a solid floating capsule (Retro, and its layouts 5 and 6, take the menu's dark;
  Lime and Grunge the section's ground; Editorial's layout 1 its dark box, layout 4 its paper; Pop violet with lime links at layout 1
  and white at 4; the newer four their own); layouts 2 and 3 a full-width band in the section's ground (Retro's layout-3 band sets the
  name and Listen in ink); Backline's layout 1 takes the narrow frames' mustard dot; the newer four's layout 1 their bar row on a solid
  band. Faint menu buttons the heroes share: Editorial's layout 3 (cream on peach, about 1.6:1) and Pop's layout 3 (pink on violet,
  about 1.8:1). Open calls are *For the user* in `plans/sticky-nav.md` (phases 1, 2 and 4).
- **`navFace` stays null** for Retro, Paperback, Headliner and Backline (other blocks test its keys); the bar fits through its own
  tables.

## The wide-window header photograph (plans/header-wide-photo.md, 2026-12-09 to 12-10; layouts 1, 3 and 4, closed)

**What it is.** A header whose photograph is its background is clamped to a band (`s.heroH`, 614 layout px, about 750 drawn), and the published tab and Preview lay the page out at
`w / k` with the width past the canvas split into the gutters as `s.surplus`. On a window past 1440 the photograph, `object-fit: cover`, used to be scaled to the width and
cropped to a thin top slice (75 % of its height at 1920, 56 % at 2560, 42 % at 3440; a band of 2.6:1 to 4.6:1). Now it keeps the frame's own width, whole, between the gutters, and each
side is a **blurred, mirrored copy** of the same picture that darkens away from the seam (user call, 2026-12-09, from four options on a design canvas: **C, ambient fill**). The band stays the height the clamp makes
it, so "a band, not a wall" holds. The stage restores each seed's own 1440 share of the photograph's height at every window (a design already cropped at 1440 by its seed's aspect stays so).

**The gate and the helper** (`EncoreSection.jsx`). `wideBackdrop(s, wide)` is true when the **call site's own opt-in** `wide` is truthy, `!s.narrow`, an image is present and
`s.surplus` is above zero. `s.surplus` is `'0px'` on the canvas, in every thumbnail, on tablet and phone and in any window up to 1440, so the gate is false there and **the old tree
is drawn as before** (`Photo`'s `pic` is the old style object, key for key). The helper knows no template: a site is in only once it has been looked at, and a site opts in by passing
its `wide` flag and `ground`. `WideBackdrop({ s, style, ground, stage, blur, brightness })` draws, inside one `inset: 0` box painted `ground`: the **stage** (`stage`, default
`{ left: s.surplus, right: s.surplus }`, the page's gutters: the frame's 1180 layout px, 1440 drawn) holding the sharp picture, feathered 9 % each edge by `maskImage` on the sharp layer alone;
a **mirror** each side (stage-wide, `scaleX(-1)`, `blur(23px) saturate(1.1)`, a 66 px bleed the box clips, **under a black gradient from nothing at the seam to alpha `1 - brightness` at 260 layout px**, `WIDE_RAMP`; JP-253, user call 2026-12-10: a flat .6 made a light upload read as a bright panel between dark sides); and **under the sharp layer a third copy, the same blur and bleed, not flipped and not darkened**,
so the feather fades into the picture the mirrors reflect (without it the feather faded into the flat ground: a hard line with a dark band inside it, on a portrait or a light upload). `style` (the
`objectPosition`, a flip) goes to the sharp layer and every blurred copy alike. `ground` has **no default**: it is the site's scrim floor (never the page's own colour). **The mirrors cover the whole window at any width** (JP-257): past a surplus of 1100 layout px (a window past about 4100) each is stretched from its seam edge (`scaleX(surplus / 1100)`, the gradient with it) and tucked 1px under the underlay, or the scaled box leaves a dark hairline at the left seam at some widths. So the ground shows only through a transparent upload, where the ramp darkens it with the rest of the mirror.
The blurred copies are `Photo ghost` (no `data-photo`, `aria-hidden`, `pointer-events: none`, the same `objectPosition`, so an upload's `headerFocus` carries into them), so the canvas's photo click, hover and drop never see them.
`blur` (23) and `brightness` (.6, the level a mirror reaches at the ramp's far end) are Retro's numbers and a per-site prop; the bleed and the feather are constants (a site that blurs harder checks the bleed clears it).

**Per template.** Each cell is the `ground` the site passes: the scrim's floor, read in the DOM (where a site has a `floor` name, the scrim and `ground` read the same one, so they cannot drift). A mirror's far brightness is **.6
everywhere except Paperback's layout 3, .85**; blur is 23 everywhere. `objectPosition`: Retro `50% 0%` at all three sites; at layout 1 the other templates draw `50% 50%` (the crop the old tree drew); at layouts 3 and 4 no style
is passed (the seed centred, as before) except Lime's layout-4 flip. An upload's `headerFocus` (`50% 25%` by default) overrides the position, in the copies too.

| Template | Layout 1 (`HeaderV0`; Lattice and Backline, own hero) | Layout 3 (`HeaderV2`, the card) | Layout 4 (`HeaderV3`) |
|---|---|---|---|
| Retro | `#111111`, `50% 0%` | `#111111`, `50% 0%` | `#5B5E2E` (`SCRIM.stack`), `50% 0%` |
| Lime | `#15180F` | `#2E3928` | `#AFE335`, **flipped** |
| Grunge | `#000000` | `#1A1A1A` | `#DF262C` |
| Editorial | `#141414` | `#141414` | `#141414` |
| Pop | `#000000` (below) | `#4612BE` | `#FF2DA0` |
| Lattice | `#111` (`s.bg`) | `#1B1B1B` | `#111111` |
| Paperback | **no strip** (tilted card) | `#FFF6C2`, **mirror .85** | `#F8158F` |
| Headliner | **no strip** (fixed stage) | `#8A0F0F` | `#F8A351` |
| Backline | `#4C4E29` (`s.bg`) | `#5C5E36` | `#D4BE1E` |

**Not in, by measurement** (Phase 0: 152 renders of 38 pages at four windows): layout 2 on all nine (a framed picture, the same box at every window), Retro's layouts 5 and 6 (a framed card), Headliner's and Paperback's
layout 1, tablet and phone, and the canvas. Layouts 2 to 4 of Lattice, Paperback, Headliner and Backline are Lime's / Pop's trees in their tokens (placeholders), so they inherit what `HeaderV2` / `HeaderV3` do,
each with the template's own ground.

**Per site, what is not obvious.**
- **Layout 1, `HeaderV0`** builds `wideV0 = { ground, pos }` by template flag (`s.retro`, `s.lime`, `s.grunge`, `s.editorial`, `s.pop`; anything else is `null`). `s.lime` is Lime alone, so the newer four never reach it. **Pop's ground** is
  the scrim's own black, because its scrim is black at .74 over a **white** root, so "the scrim's floor" is not the page (a user
  call; it is the one literal in `wideV0`, and since JP-257 it shows only through a transparent upload). The scrim, the grain and the checker ribbon still bleed over stage and mirrors.
- **Layout 1, `LatticeHero`** (`wideBackdrop(s, s.lattice)`, `objectPosition: '50% 50%'`, `ground={s.bg}`): the photograph is the child of an `opacity: .55` wrapper over `#111` and an orange radial, so stage and mirrors both live inside it
  and take the same .55; the scrim, the disc and the dot field are full-root siblings over both. The dot field keeps its own pitch past 1440 (JP-256): it is sized to the stage and repeats sideways (`repeat-x`, `s.surplus` in), as the bio's and the testimonials' fields do (the testimonials' tiles both ways). The fields are not periodic, so each repeat leaves a small step in the rows at the stage's edges; flipped copies were rejected because their doubled dots read.
  **`BacklineHero`** (`s.backline`, `50% 50%`, `ground={s.bg}`): a plain `inset: 0` wrapper; the `color`-blend wash, the two-gradient scrim (a 90deg `.82 / .25 / .55` run, window-wide, so the stage's left edge sits on a lighter point of it at
  2560 than at 1440, as the old strip did) and the torn foot are later siblings, so they lie over stage and mirrors: **the tear's fringe, shadow and grain run unbroken across both stage edges** (it is `left` / `right: -surplus`, so no mirror box clips it).
- **Layout 3, `HeaderV2`: the stage is the card.** The card is the window wide less 20 px a side (Retro 25) at a fixed height, `s.surplus` wider each side than its 1440 self, its content padded in by that surplus. So the default stage already is the
  card's own box (1390 drawn, centred) and **no `stage` prop is passed**. The mirrors live inside the card, so its `overflow: hidden` and radius clip them (clean at the four corners at 1920, 2560 and 3440), and its ring or border (Retro's 5 px, Pop's 8 px
  ring, Paperback's and Lattice's hairlines), the scrim, Grunge's head fade and the nav's head fade are later siblings that stand over both. The Lime tree builds `wideV2 = { ground: floor, brightness }`, `floor = ed ? s.bg : pop ? s.box3 : s.box1`;
  Retro's own arm calls `wideBackdrop(s, s.retro)` with `ground="#111111"` (`SCRIM.hero`'s floor). **Paperback's .85** (user call, 2026-12-09): its floor is a pale cream, where .6 stood as a grey-yellow band beside a light card, clearest on a
  near-white upload; the options rendered were .6, .75, .85, 1.0 and a flat floor with a 3 % feather (.85 closes most of the step and keeps a hint of depth).
- **Layout 4, `HeaderV3`**: the Lime tree builds `wideV3 = { ground: floor, style }`, `floor = ed || pop || s.lattice ? s.bg : s.ac` (read by the fade **and** by `ground`); Midcentury's placeholder card 4 joined at its layout-1 sweep (2026-12-14, on the rust `s.ac` floor), whose 1920 walk found it stripping, since it was added after this phase; Retro's own arm calls `wideBackdrop(s, s.retro)` with `ground="#5B5E2E"`. The old
  `aria-hidden` wrapper stays round either arm. **Lime's flip** (`scaleX(-1)`, the seed alone, so `s.imageFocus` drops it: an upload reads backwards) is in `style`, so the sharp layer and every blurred copy carry it and each mirror continues the
  flipped picture; it is the only flip. **The dark mirror stands on every floor**, though the floors are bright accents (user call, 2026-12-09; three looks rendered at 2560: mirror .6 with the accent as ground; .85 on the bright six;
  no mirror and a flat accent with a short feather, which read as a haloed panel). The fade is a later sibling over the whole band, so the band's foot is the accent edge to edge.

**Grunge's framed card past 1440** (JP-255): its grain widens with the card (`calc(u(1400) + 2 * surplus)`), which also covers tablet-width windows. **Seen, not changed.** On tablet the grain's frame box (20 down, 964 tall in a 1004 card) leaves thin strips with
none at the card's head and foot. On a light upload, nav copy that is white on the scrim's thin head is low-contrast at 1440 too (Pop's lime-on-glass nav; Retro 1 and 4's links; Lattice's; JP-254, left). **On a dark seed**, Editorial's layout 3 keeps a slight trough by the right seam at 2560 (JP-259: about 18 of 255 against 20 inside and 25 outside, from 13
against 18 and 19 before the ramp): the unflipped underlay shows the photo's own darker side there. No hard line, one seam of nine viewed.

**Weight and brightness (Phase 6, 2026-12-10, no code change; both calls the user's).** *Weight, left as built:* an upload (a data URI) is four `src` attributes past 1440 (sharp layer, two mirrors, underlay): a 2400 px JPEG of 1.7 MB is 6.6 MB of
header markup, a 10 MB PNG 41 MB; the JS heap is flat and renderer RSS at 2560 reads +60 MB (JPEG) / +150 MB (PNG) over 1440. A blob URL measured no better for the JPEG and saved ~120 MB on the PNG, so none was made (it would need an effect and revoke
bookkeeping in `PublishedPage`, and the editor tree under Preview holds the data URI too). Apply's bake caps a header photograph at 2400 px (`WHOLE_MAX_EDGE`), so real uploads are ~0.5 to 2 MB JPEGs; the heavy cases are a PNG
(`bake` keeps `image/png`) and `finish(original)` after a failed bake. Re-encoding a header PNG as JPEG at the source (`ImageEditor`'s bake) is the follow-up, not done. *Brightness, left as called:* .6 everywhere (Paperback layout 3 .85); .8 on a
near-white upload roughly halves the step on Retro, Editorial, Lattice and Grunge (layouts 1, 3, 4) without removing it and is invisible on the seeds, so a later change is one `brightness` prop per `WideBackdrop` call or the helper's default. **Superseded the same day by JP-253**: .6 is now the ramp's far level, not a flat one.

**Proof, and the probes' traps.** Every phase: `digest.mjs` before and after on the sites touched (0 differ: the harness sets no surplus, so this proves the canvas path, the 1440 path and every other section); a Preview sweep at 1440 / 1920 / 2560 / 3440
(no ghost `<img>` at 1440 and the header's `outerHTML` byte-identical to before there; 3 ghost `<img>` at 1920 and up; the band's height as before); a seed, a near-white landscape and a portrait upload at 2560; `photo-probe` `--check`, `--blank`, `--drop`
and `inline-probe --cat header --check`. **The real published tab agrees with Preview** (12 pages, 24 renders at 1440 and 2560: ghosts, hero and photograph boxes within the scrollbar, visible share to the third decimal), and **a tablet-width window in
the real tab (800 to 1179, which does carry a surplus) never strips or ghosts** (81 renders): `!s.narrow` holds. Two traps. **`photo-probe --check` alone ends FAIL at layouts 3 and 4** (`the dialog frames null but the panel shows <the seed>`): `clickAt` reads
the crop dialog 160 ms after the click and its `<img>` has not mounted on this machine; **the unmodified HEAD fails the same way**, and a scratchpad copy with 700 ms ends PASS on all nine (`photo-probe.mjs` has waited for the picture,
up to 1.5 s, since 2026-12-31). **`INLINE_OFF`**: `data.js` gained eight rows over the work, the only code outside `EncoreSection.jsx`: `Headliner.3.` and `Backline.3.header.kicker` / `.location` (layout 4) and `Headliner.2.` / `Backline.2.` the same (layout 3), Lattice's reasons, each
the one failure of that layout's inline probe. The `*.1.` rows (layout 2) are **not written**: layout 2 is out of scope and nothing has measured it.

## The header's portrait sizes (user calls, 2026-12-10; `plans/retro/layout-2.md`, `plans/<template>/layout-1.md` … `layout-4.md`)

The artist's portrait (`header.avatar`) is drawn well past the frames' numbers in three layouts, because the frames' read too small. **Layout 2**
(the face card, `HeaderV1`): Retro 158 / 144 / 140; **the other eight templates 144 / 144 / 140**, each keeping its tile's shape (Pop's arch
144 x 222 / 140 x 216). The four placeholders (Lattice, Paperback, Headliner, Backline) share that arm and take the same numbers.
At 1180 the text stands beside the portrait, except on Pop, whose stretched stadium keeps the stack with its copy held to 380 frame px (past
that, a long body meets the curve, which `limits.mjs` does not see: it measures boxes). Tile and text stand 14 apart at every width (Pop's 1180
stack keeps the frame's 28); at 768 the card also takes 16 sideways and the row's gap is 44. The initials are 0.386 of the tile, as on Retro.
Grunge's hero grain is tagged `data-underprint` (`Grain`'s `underprint`), because its clipped sheet's box reached the longer body text.
`TITLE_SITES[...][1]` moved with it (`W` 332, `R`, and `room` as a desktop / tablet / mobile triple).
**Layout 3 (Framed photo, `HeaderV2`'s card)**, **the eight non-Retro templates: 144 / 144 / 140**, from 71–136. Editorial keeps its arch's
aspect (144 x 135.5 / 144 x 143 / 140 x 140); the others are square. The corner radius scales with the tile (`av`, from the frame's width), the
rings do not. **The card does not widen** (user call): the upright 220 re-pads to hold the portrait, 22 frame px at the head and sides at 1180
(the foot stays 40) and 38 at the sides at 768; the 390 row takes 14 round and a 14 gap. One `pad` drives the padding and the name's `measure`
(content plus one side pad upright, about 162 / 182; the room beside the portrait plus half the right pad at 390, about 175, from 212). The card
grows about 58 / 57 / 41 taller (Editorial's seeded one by -13 / 8 / 32, since its name now holds one line at 1180); only the 390 root moves (606 → 647, Editorial 663 → 695; `TITLE_SITES[...][2]` follows, though no fit reads a
design-2 `R`). Initials are 0.386 of the tile. **A name with no ems table now breaks inside a word** (`overflowWrap: 'anywhere'` while
`cardNameEms` is undefined: Paperback, Headliner, Backline): the narrower 390 column would have clipped a 12-letter surname.
**Layout 4 (Stacked, `HeaderV3`)**, **every template and both arms** (Retro's own, and the Lime tree's for
Lime, Grunge, Editorial, Pop and the four placeholders): **144 wide at the 1180 canvas and 768, 140 at 390**, from 92 / 113 / 116. Each template keeps its own
shape and aspect: `av(n)` scales the frame's numbers by `target / frame width` (112.6, 113 and 116; Editorial's and Pop's desktop 113), so Retro, Lime and
Grunge's rounded square is 144 x 152 / 144 x 152 / 140 x 144, Editorial's arch 144 x 185 at desktop (its narrow arches are the frame's 119 tall, so 144 x 152 and
140 x 144), Pop's stadium 144 x 229 / 144 x 229 / 140 x 217. Width, height and corner radius scale together; the frame's 3.04 stroke and inner ring do not. The
portrait stands alone above the name in this layout (no text beside it), so nothing was narrowed: the band's height is a floor and nothing reached it. In
`EncoreSection.jsx` the numbers are `avK` / `av` / `avW` in both arms; `data.js` is untouched (no cap or `TITLE_SITES` row moved). Probed: header layout 4
of all nine templates at 1180 / 768 / 390 with the seed, a 38-letter name with eight chips, a 24-letter single word and no chips or seal (nothing
overflows, the seal never meets the portrait, every root stays at its floor height 738 / 1024 / 844); `limits.mjs header --designs=3 --check` unchanged
(the placeholders' `badgeText` ring caps for Lattice and Headliner fail before and after: not this change); `--seeds` 0 over; `photo-aspect` PASS (0.95 /
0.78 / 0.63 by arm); `photo-probe` writes `header.avatar` with all 140 sample points opening it (its `header.image` WRONG, "dialog frames null", predates
the change and is identical on the previous code); `inline-probe --cat header --check` PASS at 1440 and 768 on all nine. A header digest of the nine
templates before and after differs in the 27 layout-4 renders alone; layouts 1, 2, 3, 5 and 6 are byte-identical.

**Layout 3 and the placeholders' layout 2, probed** (2026-12-10): a header digest of the nine templates moves exactly 48 renders (layouts 2 and 6
of Lattice, Paperback, Headliner and Backline, layout 3 of the eight) and nothing of Retro's; no card copy leaves its card or crosses the
portrait, glyph box by glyph box against the card's curve, with the seed, copy at the caps, every optional field emptied and a 52-letter name.
Caps that no longer fit came down: `cardLine` Pop 29 → 28, Backline (which read Pop's) 24; `faceTitle` Lattice 20 → 19, Headliner 29 → 24.
`faceTitle` stays at the seed's 19 for Lattice and Paperback although 768 measures 18. The seeded title takes one line more on Headliner (768) and Backline (768
and 390). `limits.mjs header --designs=1,2 --check` fails two `heroCta` rows (Headliner and Lattice, layout 2), as it did before.
**Left as found:** the placeholders' `TITLE_SITES[...][1]` still states Pop's base size (67 / 51 / 36) where their titles draw at 78–123, so a very
long surname runs past the title column on layouts 2 and 3; and `FIELDS.header.cardLine.in` names no Headliner, though its card prints the line.

## The header title's fit (plans/header-fit.md, 2026-11-18)

A long name shrinks the header's title instead of filling the header. `sectionVm` sets `vm.titleK`
(fraction of the layout's own size, 1 for every seed) and `vm.titleFloor` (0.5) on a header from
`titleFitK` in `data.js`, which reads `TITLE_SITES[template][design]` (base, line height, wrap model,
column width, header height, room). `EncoreSection`'s `fitSz()` is the only reader: it leaves a layout's own
size expression alone while `titleK` is 1 and holds the 50 % floor under it otherwise. **Retro is not in
`navFace`** (its fit branches test `navNameEms` / `cardNameEms`); its words are measured by
`frauncesEms` (`scripts/ems-table.mjs Fraunces`). Editorial's and Pop's layout 1 keep their whole-line fit
down to 50 % and wrap past it. A site added or moved needs its row in `TITLE_SITES` re-read off a
long-name render, and its cap re-measured with `limits.mjs header --keys=title --sweep`.

## Lattice (plans/lattice/layout-1.md, 2026-11-19 to 11-20)

The sixth template, from *JustPay — Batch 2* (`ORILFywSzuadscu6RzskCW`), an HTML-to-Figma import with no component
sets, no `Theme=` variants and no variable modes: every layer is named `Section` / `Container` / `Text`, so a
section's twin was settled by composition and geometry, not by a paired walk. **Layouts 1 and 2 are designed** (layout 2 by its own pass, *Lattice · layout 2* below). Layouts
3–4 render Retro's / Lime's arms in Lattice's tokens and publish, and header cards 3–4 do too; they are not fitted, so every cap, `in` row and probe pass for them is Pop's or the
`'*'`'s, listed in the plan's *Learned on session 12 and the sweep* (the 16 specs that read Pop's row, the 39 array rows, the 101 failing caps) and gathered in *Open calls*.

**Not a widened Lime tree.** Where Editorial and Pop widened Lime's blocks (`s.limeTree`, now four templates),
Lattice is **eleven own-tree blocks**: `LatticeHero` (`HeaderV0`'s head), `LatticeBio`, `LatticeMedia`,
`LatticeGallery`, `LatticeRepertoire`, `LatticeMap`, `LatticePricing`, `LatticeCalendar`, `LatticeForm`,
`LatticeTestimonials` and `LatticeFooter`. Each stands on `s.lattice`, with the `s.v0` / `s.limeTree` its shared branch already tests (the hero `s.lattice`, bio and media `s.v0 && s.lattice`, the form `s.v0 && s.limeTree && s.lattice`, the rest `s.limeTree && s.lattice`) — the flag set is
`lattice: T.name === 'Lattice'` in `sectionVm`, with `designed` and `limeTree` widened to it — **after the section's
hooks and seam** (an early return above a `useState` changes the hook count on a theme switch), except the bio and
the footer, which own no hook and stand at the head. The seam (the section's state, `extLink` / `navHref`, the
published controls) stays the shared component's; only the picture is Lattice's. `limeTreeTheme` is **not**
widened: its three seeds (`TIERS_1`, `FORM_BTN_1`, `CAL_HEADING_1`) are per-section calls, and Lattice's chips
read Solo / Trio / Band.

**The page.** Straight edges only, no arcs, tears or grain: photo · `#DADADA` bio · `#111` media · `#F2F2F2` gallery
· `#111` repertoire · `#DADADA` map · `#111` pricing · `#F2F2F2` calendar · `#111` form · `#ED6D40` testimonials ·
`#111` footer. `THEMES[5]` carries Scheme 1 (`#DADADA` / `#111`) as its palette and Schemes 2–9 as `schemes`
(Figma's numbering; the header, media, video, repertoire, pricing, form and footer stand on 8, the gallery and the
calendar on 2, the testimonials on 5, the bio and the map on the theme's own 1); `SCHEMES_OF.Lattice` rows 0, 2 and 3 are
identical because layouts 3–4 are placeholders (row 1 is layout 2's own). **The page's own ground is `#111`, not Scheme 1's `#DADADA`**
(user call, 2026-11-20, after the sweep measured the gutter): `THEMES[5].pageGround` is read by `pageGroundOf()`
in `EncoreBuilder.jsx` for the published `documentElement`, the preview overlay's scroller and the arranged rows' ground, and by
`vm.pageBg`, so an overscroll above the hero and below the footer is `#111`. A theme with no `pageGround` reads
`palette[0]`, as every other template does. The bio and the map still stand on the theme's own Scheme 1 (`#DADADA`),
and the picker's dots, which show the palette, are unchanged. No section showed the gutter beside it at 1300, 1600 or 1920 (plan,
*Learned on session 12 and the sweep*, item 8).

**Faces.** Display is `Archivo Lattice`, an `@font-face` alias in `index.css` that pins the variable Archivo file
(gstatic v25, three unicode-range blocks) to `font-weight: 500` and `font-stretch: 113%`, because the frames' own
face ("Lattice Display Medium") is custom and no section should name an axis. The existing `Archivo` link is
unchanged (the other templates digest to zero rows). Labels, UI and mono are **Azeret Mono** (new, in `index.html` and
`preview.html`). `latticeEms` / `LATTICE_EM` / `LATTICE_KERN` (`scripts/ems-table.mjs "Archivo Lattice" --check`)
are the face's `navFace`, upper-cased, with **+0.004em per glyph** added by every fit and left to the caller
(`vm.titleWordEms`, `vm.footerWordEms`, the quote's). Casing is `'title'` with per-site uppercase; `dls` is 0.

**Decoration, all behind `s.lattice`:**
- **The dot field is vector and is not a lattice.** The frames' rows bow, so no `<pattern>` reproduces them: each
  width is its own centroid set (`LATTICE_DOTS`, 560 / 831-of-which-483-show / 436 at 1440 / 768 / 390), built into one
  data-URI SVG per width by `latticeDotField(dev)` and handed over as `vm.dotField`; the bio's and the testimonials'
  fields are their own sets (`latticeBioDots`, `latticeTestiDots`). A `pointer-events: none` layer with
  `background-size: 100% 100%`. The footer draws none (its frames hold only a glow).
- **The dotted disc is a raster**, a 256 × 162 lossless WebP (`LATTICE_ART.disc`, `photos.js`) used as a *mask* so
  the section inks it with `s.tx`; it never spins, so the badge offers Visible / Hidden alone (`badgeOptsFor`). The
  header, bio and footer draw it; the map card and the calendar's torus are per-width WebPs (`lattice-map-*`,
  `lattice-calendar-*`) — art, not photography, and never an upload slot.
- **`BracketButton`** (four 9 × 9 corner marks round a mono caps label and an arrow, 130 × 44) is Book Now, the
  Soundcloud pill and the footer's pill. The header's hamburger is `HeadlinerBurger`, the frame's glyph byte for byte.
  The pricing Book bar and the form's and calendar's bars are plain rectangles, as drawn.
- **Square chips** (3px, `radiusChip`) and 1px hairline boxes (`bw` 1, radius 20 on cards); mono 11–12 labels.
  **Glows** are each root's own percentage `radial-gradient` (60% × 55%, 14% to 0 at 70%): orange behind the
  repertoire and form, teal behind pricing and the footer (the media's is 42% × 38.5% at 85% / 60%, the calendar's torus sits on a teal-at-18% glow of its own), a white 22% `0 0 90` halo round the
  testimonials' card.
- **The standing removals** (session 0, call 1, user, option A: no wordmark, inline links, kicker line, bio initials or
  reference line, and no `[ 00N ] ——— LABEL` eyebrow without a field as its seat) **were reversed by the QA fixes,
  2026-12-03** (JP-237 … JP-244, `plans/lattice/qa-fixes.md`): all of it is drawn now (below), at layout 1 alone.
- **Photography** is four photographs (`lattice-hero`, `-portrait`, `-bio`, `-alt`; 573 KB raw, each a 1536-wide JPEG
  used as the frame's own file), re-cropped for every thumbnail, track cover and avatar. `SEEDS.Lattice` seats them;
  the five track covers go through `rowArt`, which `defaultTrackArt` reads before `ROW_ART`. Video has no frame and
  stands on the hero. Two seats depart from the frames (JP-245, JP-246, 2026-12-03): gallery slots two and three are
  swapped, and the cued second track takes the sleeve's picture (`notes/gallery.md`, `notes/media.md`).

**The hero is 750 tall at 768 and 390** (`vm.heroH = 750` for a Lattice header off desktop); desktop and the picker's
aspect are the other templates'. **A header card's `badgeText` seat** is `Lattice: [3]`.

**The header** (JP-237 · JP-238 · JP-240, user call, 2026-12-03; frames `1:308` · `1:8955` · `1:9936`), layout 1 alone,
the third exception to the header-nav rule after Backline's and Headliner's:
- **The bar** is the wordmark; at 1440 the artist's links inline, centred between it and Book Now, and no button; at 768
  and 390 Book Now and the **menu button on the right**. **Book Now stays at 390**, where the frame draws none, and **all
  nine seeded links** stand where it draws eight (user calls). It stands the frame's 20 from the top at every width
  (JP-240), so the canvas's section toolbar covers Book Now's words (`INLINE_OFF` `Lattice.0.header.cta1`).
- **The wordmark** is `LatticeWordmark` (nine-dot mark, the name in mono capitals, a rule), the footer's own row. The
  name is the header's Title, not a field, and a canvas click on it opens Title.
- **The fit** is `latticeNavFit` (`data.js`) → `vm.ltNav`, arithmetic on Azeret Mono's one advance. At 1440, in order:
  the rule shortens; gaps 24 → 16 and clearances 32 → 24; the name sets down to 10; then the links go behind a menu
  button. Without inline links: the rule shortens or goes, the name sets down to 10, Book Now's padding tightens, the
  name is cut to a stem of at least four printing characters and `…`, and only then does the pill's label set smaller.
  The seeded rule is 26.7 of the frame's 64 at 390. A page with no nav section has no button at 1440.
- **The bar scales down** with a row narrower than the frame's (`min(px, cqw)` in its own container), and never up: the
  canvas in a 1440 window sets it at 0.92 of the rest of the hero.
- **The open menu's** Book Now and X stand where the bar's do (`RightMenuRow`), its links on the bar's gutter.

**The hero line** (JP-239, 2026-12-03, reversing the standing removals above for it): layout 1 prints the header's
`location` and `kicker` over the name, an 8 teal square, the town in ink and the act type in `text/3` orange, 20 apart
and 18 over the heading; at 390 it stands between the card and the name. The row is the head of the name's column, so a
name or a line that wraps grows upward. The frame's one line is the seed's: each text is its own box in a wrapping row,
so the act type drops under the town where both don't fit (an emptied half goes, both emptied take the row and the
square). Each is capped at 37, one line beside the square at 390. Below 390 the hero still shrinks with the width, so
the taller stack stands closer to the disc and the bar there.

**The numbered section eyebrows** (JP-241 · JP-242 · JP-243, 2026-12-03, reversing the standing removals above;
`plans/lattice/qa-fixes.md`). `[ 00N ] —— WORDS`, layout 1 alone, on the machinery of Backline's (*The section
eyebrows*, under Backline below): `EYEBROWS.Lattice`, `eyebrowNo`, `sectionVm({ secNo })`, `vm.secEyebrow`, and the number
`data-markup`.
- **Three digits** (`digits: 3` on each of Lattice's rows; Backline's stay two).
- **The rows**: the bio (its words `refNote`, on the line at the foot of its heading column), the media (`eyebrow`), the
  gallery (`kicker`, seeded `Media` for this layout alone), the repertoire, map and pricing (`eyebrow`: `Repertoire`,
  `Shows / coverage`, `Pricing`), the calendar (**its `heading`**, `Availability`: the section prints no other head), the
  enquiry form (**a row with no field**: it takes a number and draws nothing, its frame printing none) and the testimonials
  (**a number with no `k`**: their words are a repeater cell, each review's `when`, so the section counts whatever its
  reviews say). The seeded page reads 001 to 007 and 009, as the frames do.
- **`vm.secNum`** is the number alone, for the testimonials; `vm.secEyebrow` is the row with its words, `null` without them.
- **`LatticeEyebrow`** (`EncoreSection.jsx`) is the row at every width: the number in the section's ink, a 40 x 1 rule 6.69
  down, the words in `s.text3`, 16 apart, 12 mono capitals on a 14.4 line; long words wrap beside the rule. Emptied, the
  number and rule go with the words, and the sections below renumber. The calendar (centred in a seat it keeps, the same
  colours) and the testimonials (all ink, inside the card) draw it in their own markup, with the same computed `data-markup`
  number.
- **Seats**: 32 over the gallery's heading (the left column) and the map's head row, 28 over the repertoire's and pricing's
  heading, inside the heading's column, so the search and the chips stay on the head's foot. Emptied, the row and its gap go
  (the section is the height it was before the row), except the gallery's desktop seat and the calendar's.
- **`KM bio` over the bio's heading is not part of the row**: it is the bio's `eyebrow`, the seed `bioEyebrowOf` composes
  from the name (notes/bio.md).

### Lattice · layout 2 (plans/lattice/layout-2.md, 2026-12-23 to 12-28)

The fifth layout-2 pass on a Batch 2 template, on Headliner's and Backline's keys. Frames `208:4346` / `208:9434` / `208:13368`, no block carrying a
mode. The blocks below are one a section, then the proofs and the sweep; each section's own record is its `notes/<section>.md`, *Lattice · layout 2*.

- **Twelve own trees** on `s.v1 && s.lattice`, `Lattice<Cat>2`, with `LT2_<CAT>` frame tables; `LT2_STAGES` arms `vm.pad = '0px <surplus>'`.
- **Seats** (`SCHEMES_OF.Lattice[1]`): header and testimonials 4 (teal), bio 2 (pale), media `[9, 8, 8]`, video 8, repertoire and calendar 3 (`#262626`),
  gallery, pricing and form 5 and map 7 (one orange), footer `[3, 8, 3]`. **Every seam is straight.**
- **The section numbers** (`secNo`, `EYEBROW2_NO`) stand on the media, pricing, the map, the form and the testimonials, and count the page.
- **The bar** is `LatticeBar2` (`vm.lt2Nav`), the pinned bar's too (`PIN_AFTER_LT2`); **the footer** is the second design, *Thin circle*.
- **No new photograph**: layout 1's four, re-seated by `SEEDS.Lattice.layouts[1]`.

### Lattice · layout 2 · The header (section 1, 2026-12-23; `plans/lattice/layout-2.md`)

The first drawn section of Lattice's own layout-2 pass. All twelve are drawn since section 12 (2026-12-28).

- **`LatticeHero2` / `LT2_HERO`, an own tree**, hookless, picked by `HeaderRoot` on `s.v1 && s.lattice`. Frames `208:4348` / `208:9436` / `208:13370` (900 / 1024 / 860). A flat teal band (Scheme 4), the copy beside the
  photograph at 1440 and over it narrow, a near-black strip at the foot. **The root bleeds**, so the strip reaches the window's edges, and the stage is a child inset by `s.surplus`. `'header'` **is** in `LT2_STAGES`,
  for the bar's fit alone: it takes no `vm.pad`.
- **The heights are minimums** (no `vm.heroH` at design 1): `rowH` at 1440, `copyH` / `photoH` narrow, and the strip's.
- **How the name breaks** (user call, 2026-12-23): two words stand one to a line at every width, as the frames type them even at 768, where both fit on one; one word takes one line; three or more wrap as they fit. The rule is
  `vm.lt2Split`, and `titleFitK` takes its answer as a last argument, `inline`, over the site's `il` (no other caller passes it). The shared half-size floor holds: a single word too long at half size (about 20 letters) still breaks inside itself.
- **`TITLE_SITES.Lattice[1]`**: 132 / 95 / 55 frame px at 0.961, measured by `lt2NameEms` (-4.2 %). Our `Archivo Lattice` sets the name 2 % narrower than the frame's custom face, as session 0 found.
- **The photograph** is a near-black box turned **-2° in CSS** (its right end up). The frame is padding, not a border, since Chrome floors a `cqw` border. The 768 slot shows the file from its top: **`headerSeedFocus`** (`photos.js`,
  `HEADER_FOCUS`), a crop of the header's own, because the file also stands in layout 1's bio and a `FOCUS` row would move that. The view-model and the crop editor both read it.
- **The crosshair** (1440 alone) goes when the copy would reach it: `vm.lt2Cross`, `lattice2Cross` in `data.js`, which reads the availability line's width and, where long copy lifts the name beside it, the name's first line.
- **The arrow and the disc are drawn** (`latticeArt.jsx`, `LatticeGlyph`, traced off the 1440 frame), the served Azeret Mono holding neither. The later sections add their signs there. `LatticePill2` is the solid pale button.
- **The strip's cells** print `faceTitle` / `faceBody` and the Location / `placeBody`. A cell with neither line is not drawn, the numbers count the drawn ones, and with none the strip goes.
- **Fields at design 1**: `availability`, `subtitle`, `location`, `placeBody` joined; `avatar` and `cta2` left. `kicker` and `tags` are `Lattice.1.header.*` rows of `INLINE_OFF`. Seeds: `HERO2_LATTICE` in `COPY2.header`.
- **Caps**: title 80, availability 48 (75 measured, which stands four lines deep at 390 beside a full Location), subtitle 160, Location 31, `faceTitle` 31, `heroCta` 53 (73 measured), `faceBody` 180, `placeBody` 150, `cta1` 16
  (`limits.mjs header --themes=5 --designs=1 --upright --extra-lines=availability,location,faceTitle,heroCta`). `--check` needs the same flags.
- **The bar**, the open menu and the pinned bar are in `notes/nav.md`, *Lattice · layout 2*.

### Lattice · layout 2 · The bio (section 2, 2026-12-23; `plans/lattice/layout-2.md`)

`LatticeBio2` / `LT2_BIO` on Scheme 2 (`#F2F2F2`), at the head of `Bio`; the first root padded by `LT2_STAGES`. A label with no number, `One DJ.`, three rows on 3 px rules, and the portrait with a slanted left edge at every width; at 1440 the
header's crosshair, which goes when the copy reaches it. The darker orange `#C4542C` is `s.onScheme[5].box3`, and small type in it on this ground reads that, not `s.ac`. Everything else is in `notes/bio.md`, *Lattice layout 2*.

### Lattice · layout 2 · The media (section 3, 2026-12-23; `plans/lattice/layout-2.md`)

`LatticeMedia2` / `LT2_MEDIA` after `Media`'s hooks, seat `[9, 8, 8]`: one grey ground in two columns at 1440; narrow, a `#161616` head and fan (the tree's own ground, not the seat's `#111`) over a `#F2F2F2` list. The first of the pass whose
grounds change inside it, so **the root and the list bleed through `s.surplus`**, and the first whose seat turns between widths, so **its nested colours are read off `s.onScheme[n]` and never off `s.tx`**. It is also the first numbered section: the
`COPY2` row is what wakes `EYEBROW2_NO`'s. `latticeArt.jsx` gained `play`, `pause` and `LatticeDotGrid`. Everything else is in `notes/media.md`, *Lattice · layout 2*.

### Lattice · layout 2 · The video (section 4, 2026-12-23; `plans/lattice/layout-2.md`)

`LatticeVideo2` / `LT2_VIDEO` after `Video`'s hooks, seat 8 (`#111111`) at every width, so also under a video on a layout-1 page. The barcode is now a second section's sign (the media's card, this time bar), and the bracket-cornered button
is `LatticeBracket2`, for the later sections to reuse. No new photograph and no crop. Everything else is in `notes/video.md`, *Lattice · layout 2*.

### Lattice · layout 2 · The repertoire (section 5, 2026-12-23; `plans/lattice/layout-2.md`)

`LatticeRepertoire2` / `LT2_REPERTOIRE` in the seam's layout-2 arm with the other four templates' trees, seat 3 (`#262626`) at every width. Orange marks what is picked (the lit chip, the current page) and pale what can be pressed. The ground is dark and
the search box pale, so its focus ring comes from `FOCUS_RING`. `latticeArt.jsx` gained `search` and `square`. Everything else is in `notes/repertoire.md`, *Lattice · layout 2*.

### Lattice · layout 2 · The gallery (section 6, 2026-12-24; `plans/lattice/layout-2.md`)

`LatticeGallery2` / `LT2_GALLERY` in the seam's layout-2 arm with the other four templates' trees, seat 5 (`#ED6D40`) at every width, one orange with pricing below it. The first round corners since the media's fan (20), and the video's white square play
again. `latticeArt.jsx` gained `close`. No new photograph and no crop. Everything else is in `notes/gallery.md`, *Lattice · layout 2*.

### Lattice · layout 2 · The pricing (section 7, 2026-12-24; `plans/lattice/layout-2.md`)

`LatticePricing2` / `LT2_PRICING` on Scheme 5's orange, one ground with the gallery above it: the numbered label, the heading, the quote, the stars and the outlined highlights beside one near-black card turned a degree, with an orange tag on its corner.
The names' row, the drawn signs (`LatticeStars`, `reload`, `bolt`, `long`) and the 1440 crosshair's rule are in `notes/pricing.md`, *Lattice · layout 2*. The bracket button is section 4's. No photograph.

### Lattice · layout 2 · The calendar (section 8, 2026-12-24; `plans/lattice/layout-2.md`)

`LatticeCalendar2` / `LT2_CALENDAR` on Scheme 3's near-black, straight between two orange bands (pricing and the map): `Book Kai®` and the tabs over a half-strength rule, the heading, and the dates as rounded strips, the picked one orange. The phone's arrow, the one
height and the caps are in `notes/calendar.md`, *Lattice · layout 2*. `latticeArt.jsx` gained `thin`. No photograph and no section number.

### Lattice · layout 2 · The map (section 9, 2026-12-24; `plans/lattice/layout-2.md`)

`LatticeMap2` / `LT2_MAP` on Scheme 7's orange, one ground with the form below it: a near-black travel card (the numbered label, a teal chip, three rounded tiles in orange, teal and grey, a white button and a bracket one) over the other gigs, their dates in square and round
badges by turns, beside a pale card with a drawn grey street map. The widened 768 card, the pins, the caps and the pager are in `notes/map.md`, *Lattice · layout 2*. `latticeArt.jsx` gained `ne`. No photograph and no image file.

### Lattice · layout 2 · The form (section 10, 2026-12-24; `plans/lattice/layout-2.md`)

`LatticeForm2` / `LT2_FORM` on Scheme 5's orange, straight on from the map: the numbered label, the heading and three promises over two rounded photographs (1440 alone, with a thin crosshair), beside a pale rounded card: a square portrait, the price, the stars, near-black outlined boxes and the bracket button, which is the mailto link.
The growth rule, the refused box, `--ph` and the caps are in `notes/form.md`, *Lattice · layout 2*. No new sign and no image file.

### Lattice · layout 2 · The testimonials (section 11, 2026-12-24; `plans/lattice/layout-2.md`)

`LatticeTestimonials2` / `LT2_TESTIMONIALS` on Scheme 4's teal, everything centred: the numbered label, the heading, one line, then a rail of three rounded tiles (a square of initials each) beside one near-black rounded card with the `“`, the drawn stars, the quote and the reviewer (at 390 the tiles are a row under it), and the header's solid pale Book now, not the bracket button.
The current tile, the 390 shares, the quote's fit and the caps are in `notes/testimonials.md`, *Lattice · layout 2*. `latticeArt.jsx` gained `LatticeStar`. No photograph.

### Lattice · layout 2 · The footer (section 12, 2026-12-28; `plans/lattice/layout-2.md`)

`LatticeFooter2` / `LT2_FOOTER`, the footer's second design, *Thin circle*, on `#262626` (`#111111` at 768): the name and its rule, an empty thin circle (a dot grid at 768), the statement, eight links in two columns read down, Book now (solid, bracketed at 768) and the small print.
The Seal select, the measures and the caps are in `notes/footer.md`, *Lattice · layout 2*. No new sign and no photograph.

### Lattice · layout 2 · The proofs (session 13, 2026-12-28)

The whole page passed with no fault and no source edit; the record and the per-section `limits.mjs` flags are in `plans/lattice/layout-2.md`, *Settled in session 13*.

- **Counts**: `inline-probe` 187 slots at 1440 and 768 (4 paged, 81 off, no dead click); `focus-probe --prime` 295 controls at 1440, 768 and 390; `photo-probe` 15 slots at 1440 and 13 at 768, `--blank` and `--drop` too; `photo-aspect` at three widths; `limits.mjs` `--check` and `--seeds` 0, and no cap above its measure.
- **Layout 1 again**: 159 slots, 252 controls, 16 photo slots, the counts of its QA sweep.
- **Six specs still reach Pop's row** (`repertoire.songs.length`, `repertoire.sets.mood`, `form.sub`, the bio's, form's and footer's `who.seal`); layouts 1 and 2 draw none of them.
- **`calendar.who.title` has no cap and wants none**: `notes/calendar.md`, *Lattice · layout 2*.

### Lattice · layout 2 · The sweep (2026-12-28; `plans/lattice/layout-2.md`, *The sweep — the record*)

The whole page published from setup card 2 at 1440, 768, 390 and 1920, and 28 mixed or reordered pages for the seams. What a later pass inherits:

- **A ground under a rounded photograph shows as a hairline at its corners.** Paint an empty slot's ground only while the slot is empty (the media fan's cards).
- **A seat may be a triple and the seams still need nothing**: the media and the footer change ground with the width, and every join is straight and flush on any page.
- **The section numbers rise on every mixed page**, and skip one after a layout-1 enquiry form, which counts and prints nothing.
- **A picked ring that is dark needs a pale line inside it** where it can lie on dark photographs (user call).

## Paperback (plans/paperback/layout-1.md, 2026-11-20 to 11-22)

The seventh template, from *JustPay — Batch 2* (`ORILFywSzuadscu6RzskCW`), frames **"Paperback Playful — Claude Design"**:
Lattice's file and Lattice's import style (layers named `Section` / `Container` / `Text`, no component sets and no `Theme=`
variants, so a section's twin was settled by composition and geometry), **but this file binds variables**, so each
section's scheme was read off `explicitVariableModes` through the SAAS library's *2 · Scheme* collection with *1 ·
Primitives* at its Paperback mode (`187:3`; the default mode is Lattice's). **Layouts 1 and 2 are designed**, layout 2 by its own
pass (2026-12-14 to 12-16, *Paperback · layout 2*, below). Layouts 3–4 render Lime's / Pop's trees in Paperback's tokens and header
cards 3–4 render `HeaderV2` / `V3`; the file has since been found to hold their frames. **Layout 3's pass is open** (`plans/paperback/layout-3.md`; session 0, 2026-12-28, wired its seats, its composed desktop row and its *Statement* footer; no section is drawn), and layout 4's has not begun. Every cap is
nonetheless Paperback's own (session 12, below; layout 2's re-measured on its own trees).

**Not a widened Lime tree, again.** Eleven own-tree blocks, each standing on `s.paperback` (the flag is `T.name === 'Paperback'`
in `sectionVm`, with `designed` and `limeTree` widened to it) after the section's hooks and seam, except the bio, the hero and the
footer, which own no hook and stand at the head: `PaperbackHero` (in `HeaderV0`), `PaperbackBio`, `PaperbackMedia`,
`PaperbackGallery`, `PaperbackRepertoire`, `PaperbackMap`, `PaperbackPricing`, `PaperbackCalendar`, `PaperbackForm`,
`PaperbackTestimonials`, `PaperbackFooter`. The seam (state, `extLink` / `navHref`, the published controls) is the shared
component's, and each block is handed what it draws in `g`. `limeTreeTheme` is not widened.

**The stage pattern** (the bio's, then every section's; `plans/paperback/layout-1.md`, *Conventions section 2 inherits* on):
a `PAPER_<CAT>` table of the frame's numbers (`PAPER_HERO`, `PAPER_BIO`, `PAPER_MEDIA`, `PAPER_GALLERY`, `PAPER_REP`,
`PAPER_MAP`, `PAPER_PRICING`, `PAPER_CAL`, `PAPER_FORM`, `PAPER_TESTI`, `PAPER_FOOTER`), one `containerType: inline-size` stage,
`u(v)` turning a frame px into `cqw` of it, so **the numbers are the frame's own at 1440, 768 and 390 and the stage's width does
the 0.82**; vertical insets are in a child (a container's own lengths do not resolve against it) and `vm.pad = '0px
<surplus>'` (ten sections, `EncoreBuilder.jsx`) leaves the root to pad the published tab's surplus alone. A rotated card is
the unrotated box at the wrapper's centre, turned about its own centre, its children in the box's coordinates; read a
rotated group's `top` / `left` off `get_design_context`, never `get_metadata`. Desktop positions are absolute boxes at the
frame's x; 768 and 390 are flow blocks with the frame's gaps. A card or band takes `margin: 0 u(side)` and `overflow: hidden`
where the frame clips; a section whose text can grow over its art paints the art as the outer box's CSS background, not a node.

**The page.** White page, straight seams, one rounded foot: pale-yellow **hero** (Scheme 1, squiggle field, rounded foot over the
bio's white) · white **bio** · white **media** (cyan card) · pale-yellow **gallery** band (Scheme 1) · white **repertoire**
(yellow card, orange blob) · indigo **map** band (Scheme 3) · white **pricing** · white **calendar** (blush card) · white **form**
(indigo panel and orange form in one card) · pale-yellow **testimonials** band (wave floor) · indigo **footer** (Scheme 3).
`THEMES[6]` carries Scheme 1 (`#FAED8F` / `#F8158F` / `#0B0B0B`, `sem.text3` `#3B308F`) as its palette and Schemes 2–9
as `schemes`: **2** `#FFFFFF`, **3** `#3B308F` (accent orange, ink white), and nested-only **4** orange `#F9A12B`, **5** pink
`#F8158F`, **6** lilac `#9982DE`, **7** magenta `#FD48F2`, **8** ink `#0B0B0B`, **9** pale yellow `#FAED8F`; `SCHEMES_OF.Paperback`
rows 0–3 are identical. **The page's ground is white** (`THEMES[6].pageGround`, through `pageGroundOf()`): the gutter, the
published `documentElement`, the preview's scroller and `vm.pageBg` read it, where the theme's own Scheme 1 is the header's band.
A tint no scheme key holds stays a named literal: `PAPER_WHITE` `#FFFFFF`, `PAPER_CYAN` `#1CE8ED` (the pricing's card and badge
read the frame's own cyan, the theme's `#A4F6F8` elsewhere), `PAPER_TILE` `#EFEFEF`. Seats a nested node takes: tape yellow
`s.onScheme[1].box2`, the cyan `s.onScheme[2].box3`, the indigo script `s.text3`, lilac `s.chips[0].bg`, pink `s.ac`, ink
`s.tx`; **the footer reads pink, yellow and ink off their own schemes** (`onScheme[5]` / `[1].box2` / `[8]`), because its seat
is Scheme 3 and `s.ac` there is orange.

**Faces.** Display **Bricolage Grotesque ExtraBold (800)** at −3.5 %, label / UI / body **Figtree** Bold and SemiBold at −1 %, and a
**third face, the script, Caveat Bold** (`THEMES[6].script`, `vm.script` = `T.script ?? T.body`; the first template to carry one),
all free Google Fonts, one combined `family=` entry each in `index.html` and `preview.html`, none in `published.html`. `faceK` is 1
(`font-optical-sizing: auto` measured within about 0.8 % of the frame, **at 117 frame px and over and at tablet and mobile alone**: see *The optical size* below). Casing is `'title'` and `dls` 0: the frames type every
string in mixed case. **Bricolage fits through an em table** (`bricolageEms`, `WEIGHT=800 node scripts/ems-table.mjs`, the advance
less the tracking, 0.035 em a glyph): the table is read at 1000 px, so a head at 20–75 px sets **3–12 % wider** and each fit
carries a measured per-site factor (the map's and pricing's heads 1–1.0745 by size, the calendar's month 1.09 / 1.115 / 1.125, the
repertoire's song titles 1.13, the form 1.12, the testimonials' quote 1.12, **the footer's name 1.18**, because `W`, `M` and `m` runs need 1.05 beyond
the form's 1.12). `vm.titleWordEms` fits a head to the room beside its decoration.

**The optical size (JP-229, QA round 1, session 1).** Bricolage's served file carries a live `opsz` axis (12..96; the
`family=Bricolage+Grotesque:opsz,wght@12..96,800` entry in `index.html` / `preview.html` is right, and so is `-0.035em`), and
`font-optical-sizing: auto` sets it to the **used px**. The 1440 frame is drawn on the 1180 canvas at about x 0.82 (the
published tab's `zoom` does not raise it: measured, opsz stays at the unzoomed size), so a 95.04 head took opsz 78 where the
frame's own render takes 95, and set **+2.5 % wider** (623.7 against 608.3 frame px; the other three heads +1.7 to +2.2 %, a
price, a track title or the month +1.1 to +1.4 %). A size of 117 frame px and over is clamped at 96 either way, which is why
`Kai Mercer` (138) and `Manchester` (121) matched. **Tablet and mobile draw the frame 1:1, so auto is right there and they
are untouched.** The frames' text boxes are the 1:1 auto render plus one tracking step (Figma counts the last glyph's
tracking: 612 = 608.3 + 3.33); the `opsz: 14` Figma reports in `fontName.variationSettings` is not rendered (it would be 681).
**The fix is `paperOpsz(s, size)` in `EncoreSection.jsx`**: at desktop it pins `font-variation-settings: 'opsz' <frame px>`
(12..96), read off the first `cqw` length of `size` (`u()`'s, 100 cqw = 1440), on every Bricolage run of the eleven blocks,
and on the container where the run is `1em` of one (the property inherits). A fitted head takes the frame's size, not the
shrunk one. `InlineEditor`'s style copy carries `fontVariationSettings`, or its caret would drift from the glyphs. Layout 2's
twelve own trees pin it the same way (a video at layouts 1 and 2 is `PaperbackVideo2`, since `videoDesign` folds design 0 onto 1).
Layouts 3-4 (Lime's / Pop's trees) and the video there (the shared layout-4 tree) draw Bricolage with no pin: they are placeholders. `bricolageEms` and the per-site `fit`
factors are **not** regenerated: the face and its table (read at the 96 ceiling) are unchanged, and a higher opsz only narrows,
so no fit or cap can break; 768 and 390 still need the fits. Fraunces (Retro, Headliner's alias) has a live `opsz` too, so the
same mechanism applies to its canvas sizes; **not touched**.

**Decoration, all behind `s.paperback`** (the art is `paperbackArt.jsx`: `PaperbackArt`, `PaperbackSparkle`, `PaperbackWaves`; pure
SVG, no effect, no library, the frames' own vectors transcribed once and read from here):
- **Tilted cards with a white keyline** (6 px, radius 24) carry the photographs: the hero's 6° photo card and −4° avatar, the bio's −4°
  portrait, the media's now-playing card, the map's −2° card, the pricing deck (−3° / 2° / −2° by position), the calendar's tiles,
  the testimonials' quote card, the footer's photograph. **Tape strips** (flat, slightly turned, cyan on the hero, yellow on the
  bio portrait, pink on the gallery viewer; `clip-path` clipped corners) hold them.
- **Four-point sparkles** (one 16-unit path at every size, a 0.8 stroke the frames' 5 %; 44 yellow, 26 lilac, 16 pink) and **blobs**
  (blush, magenta, indigo, orange) behind a card or tile; **confetti** (short dashes in orange, pink, cyan, lilac), **a set per
  width** for the media, map and calendar; the map card's **concentric dashed rings** (1440 only); the testimonials' **yellow wave**
  (the outer box's CSS background, 310 tall at the frame's own width).
- **The hero's squiggle field** is one 5,935-curve path (138 KB, rounded to a tenth and written relative; the frames' 271 KB) that the
  three frames crop differently, with a pink **hand-drawn underline** under the name's last word (stretched to 84 / 86 / 90 % of
  it) and a **vinyl sticker** whose ring text spins under `badgeSpin`.
- **Doodle discs**: an icon (vinyl, note, heart, headphones, speaker, chat bubble, trophy, star) in a white disc with a 2 px black
  ring; **hand-drawn marks**: the calendar's indigo circle round the picked day (a narrower loop at 768 and 390) and the map's
  black arrow, and the bio's curved indigo arrow beside `that's me!` (`arrowIndigo`, 1440 alone, drawn with its note since QA round 1 session 3).
- **Controls**: `PaperbackPill`, the one split pill (a label box and, 3 apart, a 48 square, radius 8, Figtree Bold 16; black
  for Full bio / Soundcloud, pink Book Now), `paperArrow(u, back, ink)` for the round discs of the gallery, map, repertoire and
  testimonials, white pill chips with a 2 px black ring where selected, a yellow active pager disc. Chips are 26 tall, 13 px
  Figtree Bold, radius 999; **colours follow position** (the repertoire's artist chips, the map's tiles, the pricing's cards,
  the media's chips repeat on a fixed run), so a filter leaves the survivors their colours.
- **No grain, arcs or tears; straight seams except the hero's rounded foot.** The hero is **750 tall at 768 and 390**
  (`vm.heroH`, layout 1 of the header alone; desktop is the other templates' 614).

**The standing removals were reopened 2026-12-02 (QA round 1, `plans/paperback/qa-fixes.md`; session 0's call 1, option A, and call 2).** A frame
text with no field became one, session by session (3 to 6): a script note or eyebrow is drawn only where a seeded, uncased,
drop-when-emptied field is its seat, read at layout 1 alone. Back, with their fields: the hero's `Booking 2026` and the vinyl's ring words,
the bio's `KM bio`, `that's me!`, `001` and `Structure · Bio_01`, the media's `Top tracks`, `5 / 5 featured` and disc ring, the repertoire's
`Repertoire` and disc ring, the gallery's `Media` and `Kai Mercer gallery`, the map's `Shows / coverage`, `home turf` and pink `Sold out`
pill, pricing's `Pricing` and badge ring, the calendar's `pick your night!` and `Your night, your playlist`, the testimonials' disc ring, and
**the footer's *Join the guest list*** (call 2, option A reversed: a real email box and `Subscribe`, an `<a href="mailto:">` to the page's
Enquiry Form address, drawn only while the page has one; it takes the right column, the photo returns to the middle column's centre and the
Book pill is dropped while it stands, `notes/footer.md`). The inline nav, the
wordmark, `DJ LIVE` and the kicker pills (JP-230 / 231 / 232) were answered *by design* then, and **QA round 2 reopened and drew them**
(2026-12-04, below). `Reviewed 6 days ago` was already the review's `when` field. The calls the user is
asked to make about these are the plans' *Open calls* and *QA reply* sections.

**Photography** is a seventh shoot, eleven JPEGs in `photos/paperback-*.jpg` (hero, avatar, bio, `shot-1`…`7`, `viewer`;
959,840 bytes raw, re-encoded at 1152 px q50 and the avatar 512 px q60, about 1.28 MB inlined), seated by `PAPERBACK_PHOTOS`
(header and video the hero, bio the portrait, form shot 3, the gallery's seven tiles, the footer shot 4, the pricing reviewers),
`PAPERBACK_TRACK_ART` (shots 1–5), `PAPERBACK_VIEWER` and `SEEDS.Paperback` in `photos.js`. **The gallery's slot 2 holds the frame's
viewer picture**, which is none of the seven tiles (the viewer can only show a slot), so the canvas draws that tile picked and
ringed (live-only elsewhere). Every slot is a centred cover, so `FOCUS` has no entry. The footer's photograph is a Paperback-only
`image` field (`in: { Paperback: [0], '*': [] }`).

**Fields and caps.** Every `chars` / `count` / `num` / `cols` spec and every `IDENTITY_CHARS` entry carries a `Paperback` row
(87 added or replaced in session 12), measured with `limits.mjs <cat> --themes=6` (`--upright` where a card is turned,
`--extra-lines=<keys>` on the measure **and** the `--check` where the frame wraps, `--designs=1,2,3` for the placeholders), then
`--check` and `--seeds`: lower-only, floored at the seed, never above Pop's number; a measurement that came back open (400) is
left at Pop's. **27 seeds are wider than the placeholder cards at layouts 2–4 hold**, so those caps sit at the seed and read
`(floor)`: they overflow or clip their card today and belong to whoever fits those layouts (plan, *Open calls*); the seven at
layout 2 were settled by its pass, on its own trees. `specAt`'s Pop fallback for Lattice and Paperback is still in `data.js`;
**Paperback reaches it only for specs on seats it never draws** (15, counted at layout 2's session 13: fields whose `in` is
`'*': []` and two seal rows). `FIELDS` `in` rows name
`Paperback:` (the header's eight began as Lattice's; `align` is hidden, `badgeText` read at layouts 1 and 4, `cardLine` at 3;
`bio.cta` at 1 and 2). `INLINE_OFF` carries a handful of `Paperback.*` rows, session 12 added none, `PHOTO_OFF` none.
Probes pass at **layouts 1–4**: `inline-probe` (143–154 slots a page), `photo-probe` (`--blank` and `--drop` at 1), `focus-probe
--prime`; layout 2 again on its own trees at its session 13 (*Paperback · layout 2*, below). `reach.mjs` takes a themes list (`6` for Paperback; one run, in the background).

**Per-section records** live in each section's notes file under *Paperback · layout 1* and *Paperback layouts 2–4: the caps*
(`bio`, `media`, `gallery`, `repertoire`, `map`, `pricing`, `calendar`, `form`, `testimonials`, `video`; the footer's notes file
holds *Paperback — layout 1* and, since the footer took a second design, *Paperback · layout 2*); the header's layouts 2–4 caps
have no notes file and are in the plan's *Conventions session 12*, and its layout-2 tree is *Paperback · layout 2 · The header*, below.

**QA round 1, session 3 (JP-213 / 214 / 215 / 233 `KM bio` / 234; 2026-12-02): the hero's ring and note, the bio's script and chips.**
Five fields, each `in: { Paperback: [0], '*': [] }`, seeded with the frames' words, uncased and not drawn when emptied; the record of the bio's three is
`notes/bio.md` (*Paperback layout 1: the script eyebrow…*), the hero's two are here (the header has no notes file).
- **The vinyl's ring (JP-213).** `badgeText` is seeded `Now booking · Weddings · Clubs` for Paperback layout 1 (`BADGE_PAPERBACK`, in `sectionVm`'s `vm.badgeText`
  and `fieldSeed`; the name no longer reaches the ring, and `IDENTITY_CHARS.header.seal` has no row: `who.seal` is `unseen` for the header). The ring is
  **drawn at 768 alone**; the 1440 frame's band is empty (`P.ring: false`: a plain disc) and 390 draws no sticker, so the hint says *Shown at tablet width*
  (`railLabel`'s precedent, JP-098; `in` cannot name a width). Hidden still removes the disc (`badgeMode`), Static stops it. The ring is one `textPath`
  on a 56.6 circle, **uppercase in JS** (`toUpperCase`), tracked 0.3em (the frame's: glyph pitch 13.5 px on a 12.75 px face) with `textLength` = the
  circumference, closed by ` •`; the typed `·` separators are set as the frame's bullets. **Read back against the frame's 26 glyph angles
  (1:10959 …): all within 2.3 degrees, 1.6 on average, so the text is turned back 1.6** (`transform="rotate(-1.6 75 75)"` on the `<text>`; the
  spin is on the `<g>`). The frame's string sets 362.4 px straight on a 355.6 circle and the frame squeezes it back (0.2 px a gap), so `data-fit` on the
  `<text>` states **arc + 7.5**, and `limits.mjs` takes the fit test alone for it: `FIELDS.header.badgeText.stamp: 'fit'` (new: a stamp where a seat
  states `data-fit`, the ordinary ring test everywhere else; `stamp: true` is still Backline's). Cap **30**, measured with `--widths=tablet` (the field is
  `unseen` at 1440 and 390 by design). The header's click-to-edit reaches the ring only through an svg whose text holds the field's value, and the
  bullets differ from the typed dots, so the ring is `INLINE_OFF` (the panel edits it; the focus box finds `now booking` by the prefix retry and lands on the disc).
- **The script note (JP-214).** `bookingNote`, seeded `Booking 2026`, Caveat Bold in `s.text3`, at the frame's seat **right of the photo card at 1440
  (centre 1314.5, 666) and right of the name at 768 (649, 667.5)**, turned -8 about its centre (nodes 1:2336 / 1:10925, 34 / 31 px, -0.01em); **not drawn at
  390**. One line, `width: max-content` centred on the frame box (the frame's 155 / 142 px boxes are a pixel or two narrower than our Caveat sets the
  seed: a fixed box wrapped it), wrapping only past 1.2 x the frame's box. `FIELDS.header.bookingNote` takes `in: { Paperback: [0] }`, so layouts 2-4 and the
  other eight templates read nothing (`reach.mjs 6`: layout 1 at 1440 and 768, 4 of 6 renders). Cap 15 (30 with a second line, left open).
- Hero and bio heights unchanged (hero 750 at 768 and 390, 614 on the desktop canvas; bio 681.75 / 1213 / 1211.59).

**QA round 1, session 2 (JP-228; 2026-12-02; `plans/paperback/qa-fixes.md`): seeds and rest states.** Paperback resolvers, each for layout 1 alone and each the shape of `tiersSeed`, so sectionVm, the panel's resolver (`fieldSeed` / `repeaterRows`) and `limits.mjs` call one function: `tagLabelsSeed` (`Sold out`, `New release`, `All access`; reads the header's raw `tags` through `identity` for the bio too, with the section's own design), `cta1Seed` (`Book now` on the hero, which the header's menu pill shares, and `formBtnSeed`'s submit), `tracksSeed`, `priceUnitSeed`, `quotesSeed`, `formFieldsSeed`, `tiersSeed`, `footerLinksSeed` and `defSeed` (now a per-template table). `vm.mediaCue` and `vm.tierRest` name Paperback beside Backline. The gallery's `Youtube` / `Tiktok` and the footer's credit are chosen in `sectionVm` behind the flag. **The shared constants (`TAG_LABELS`, `TRACKS`, `QUOTES`, `FORM_FIELDS`, `FOOTER_LINKS`, `PRICE_UNIT`, `FOOTER_CREDIT`) did not move**, and the other eight templates digest to zero rows. Not changed then, by the assumed calls: the bio's role line (`DJ · Live Act · Manchester, UK`) and the form's role; **QA round 2 changed both** (below: the line is the frame's, the act type seeds `DJ · Live act`). Frame default acts only on seeded content: an artist's own list never opens on track two, hides a package or is re-spelled.

**QA round 1, session 4 (JP-217 / 218 / 219 / 220 / 233 `Top tracks` and `Repertoire` / 235; 2026-12-02): the media's and the repertoire's scripts and rings.** Five fields, each `in: { Paperback: [0], '*': [] }`,
seeded with the frames' words, uncased and not drawn when emptied; the record is `notes/media.md` and `notes/repertoire.md` (*QA round 1, session 4*).
- **`PaperbackRing`** (`EncoreSection.jsx`, beside `PaperbackVinyl`) is the hero vinyl's ring at any disc's scale: one `textPath` on a circle of radius `R` (0.377 of the hero's 150 box: 48.3 on the media's 128 disc, 49.82 on the repertoire's 132), Figtree Bold at the disc's scale of 12.75
  (10.88 / 11.22), tracked 0.3em, `textLength` = the circumference, closed by ` •`, uppercase in JS and the typed `·` set as the frame's bullet. **Each ring's turn is read back in screen space against the frame's own glyph rotations, every ancestor turn counted**
  (`getRotationOfChar` + the text's `getScreenCTM` angle; the frame's per-glyph `rotate(…)` from `get_design_context` are page-space): media -14.91 (0.38 degrees at worst over 18 glyphs), repertoire +8.33 (0.65 over 26). Each ring states its own `data-fit`: the seed's tracked width
  (219 of 303.5, 309.9 of 313) does not overrun its arc, so `over` is 0 (the hero's 7.5 is its own string's). **Drawn at 768 and 390 alone** (`P.ring`); both 1440 discs are plain; the hint says so.
- **Rotated paragraphs in the frames (the scripts): the metadata's y is the bounding box's, read with the wrong sign.** The design context's `top-[-14.09px]` is the box's true bounding-box top; the box itself stands at the wrapper's top. Use the context, not the metadata, for a turned script's seat.
- **`5 / 5 featured`**: numbers derived (`n / n`, the tracks drawn), word a field (`countLabel`); the matcher needs no edit because the word is its own span (Backline's version marks the number as `data-markup` instead, on `backline-qa-round-3`).
- **JP-220 was not a regression of the layout** (`notes/repertoire.md`): the held pager's tallest-page rule, visible only on the published page when a later page sets a third title line.
- Digest against `060f125`: 0 differing files for themes 0-5, 7 and 8 (the plan, *Session 4 result*).

**QA round 1, session 5 (JP-221 / 222 / 224 / 233 `Media`, `Shows / coverage` and `Pricing` / 236; 2026-12-02): the gallery's, the map's and pricing's scripts, the sold-out pill and the badge's ring.**
Seven fields and one arm, each `in: { Paperback: [0], '*': [] }` (the two gallery fields are seeds of existing fields), seeded with the frames' words, uncased and not drawn when emptied; the record is `notes/gallery.md`, `notes/map.md` and `notes/pricing.md` (*QA round 1, session 5*).
- **Seeds:** the gallery's `railLabel` is `galleryCreditOf(name)` (`{name} gallery`, composed like `copyrightOf`), its `kicker` `Media`. Both are chosen at `d === 0` for Paperback in `sectionVm` and `fieldSeed`; every other template and Paperback's layout 4 are unchanged.
- **Fields:** map `eyebrow` (`Shows / coverage`) and `turfLabel` (`home turf`, desktop only: the narrow cards clip it, as the frames' do), pricing `eyebrow` (`Pricing`) and `badgeRing` (`Most booked`, 768 and 390 alone). `soldLabel` (Backline's key and seed) gained Paperback's layout 1.
- **The `Sold out` pill** is the second arm of `gigSoldOut` (JP-184): the resolver and the seeded first-row default are shared and unchanged; the panel's tick shows at Backline's and Paperback's layout 1.
- **`PaperbackRing` takes a phrase laid twice** for the badge (`paperRingTwice`: 11 characters or fewer are `W · W`, the frame's `MOST BOOKED • MOST BOOKED •`); its turn, -13.85, was read back against 22 glyph rotations to 0.4 degree. The ring is `INLINE_OFF` (`Paperback.0.pricing.badgeRing`).
- **Frame-reading again:** the three scripts' boxes are unturned boxes at the head's corner (`left: 0; top: 0`, turned about their centres), their size and line height from the design context; pricing's 1440 text stands 8.95 above its box, the frame's own offset.
- Digest against `060f125`: 0 differing files for themes 0-5, 7 and 8 (the plan, *Session 5 result*).

**QA round 1, session 6 (JP-225 / 226 / 227; 2026-12-02): the calendar's two scripts, the testimonials disc's ring and the footer's guest list.**
Seven fields (`calendar.footNote`, `calendar.tileNote`, `testimonials.ringText`, `footer.guestHeading`, `guestEmailLabel`, `guestButton` and the shared `guestPlaceholder`, which Backline's guest list already read), each `in: { Paperback: [0], '*': [] }` but the placeholder's, seeded with the frames' words, uncased and not drawn when emptied; the records are `notes/calendar.md`, `notes/testimonials.md` and `notes/footer.md`.
- **The calendar's scripts** are Caveat Bold turned -4 (under the month, beside the last row) and +6 (over the speaker tile). **A month whose last row is full to the note's column** (a rule the frames, which draw June 2025 alone, do not state) **stands the note below the grid** and the half grows by its height. The 390 note's text box is 90 wide, not the frame's 123, so a longer note stays on the panel.
- **The star disc's ring** is `PaperbackRing` on the disc's 124 viewBox (R 46.75, size 10.54) at 768 and 390, **its turn read from the frame's own 4x render** (0.2 degree, where the glyph list alone said -1.8): cross-correlating the ring's white pixels' angular occupancy against ours is the more reliable read when the ring sits inside a turned disc.
- **The footer's guest list** is Backline's JP-190 recipe (`PaperbackFooter` owns the state; an `<a href="mailto:">` through `vm.footMailto`, no `<form>`, a picture on the canvas): with an Enquiry Form address it takes the frame's right column and **the photo returns to the middle column's centre**, the Book pill dropped; without one the page keeps call 2's layout. `guestEmailLabel` stands in for the brief's `guestLabel`, Backline's key for its heading. The placeholder draws at the frame's `#757575` (`--ph: 0.565`).
- **Caps** (`limits.mjs`, `--check` and `--seeds`: 0 failing, 0 over): `footNote` 17, `tileNote` 26 (**one line past the frame's two**, `EXTRA_LINES.tileNote`), `ringText` 29, `guestHeading` 23, `guestEmailLabel` 57, `guestPlaceholder` 41, `guestButton` 36. Ledger rows: `Paperback.0.testimonials.ringText` and `Paperback.0.footer.cta`.
- Digest against `060f125`: 0 differing files for themes 0-5, 7 and 8 (the plan, *Session 6 result*).

### Paperback · layout 1 · The header (QA round 2, JP-230 / 231 / 232 / 228, 2026-12-04; `plans/paperback/qa-round-2.md`)

The header-nav rule (a hamburger and Book Now) no longer holds here: Paperback is the fourth exception, after Backline, Headliner and Lattice
(frames `1:2376` · `1:10991` · `1:12183`; hero text blocks `1:2338` · `1:10927` · `1:12156`).

- **The bar.** The name as a wordmark (`PaperbackWordmark`) with a small two-line `DJ LIVE` beside it; at 1440 one white pill a section
  (`PaperbackNavPill`, nine on the seeded page where the frame draws five: user call) centred between it and Book now, and no button; at
  768 and 390 wordmark, Book now, menu button **on the right** (`PaperbackBurger`, flush with the gutter). **390 keeps Book Now** (user
  call; the frame draws none). On the canvas the pills carry no href (`navHref`). The map link reads `Shows` on **every** Paperback layout,
  in bar, menu and footer (`themedNavLabel`).
- **`brandTag`** (*Small line beside your name*, seeded `DJ Live`, capitals by CSS, `in: { Paperback: [0], '*': [] }`, cap 14, not drawn
  when emptied) is a field of its own, not derived from the act type, and **one text node** broken by a computed box width: two spans would
  print `Live`, a tag chip's copy, and collide in the click and focus match. Its cap is a judgement: `limits.mjs` measures 106, since the fit
  shrinks or drops it rather than overflow.
- **The fit** is `paperbackNavFit` → `vm.pbNav`, in frame px (`PB_NAV`, `PB_NAV_BOX`, a `FIGTREE_EM` table; the name's sum is `bricolageEms`
  × 1.12, a wide script's character a full em, and the name's optical size is pinned to the frame's px at desktop). **Desktop:** the frame's
  pill padding and gap → tighter → a smaller name (30 → 20) → the links behind the button. The nine links stay for every name at its cap; only
  a name, button label and small line all near their caps in wide letters fold them. **768 / 390:** Book now's side padding 18 → 12 (the pill
  4 from the button's box at 390) → a smaller name (to 18 / 16) → `DJ Live` goes → the name is cut with `…` (at least four printing
  characters, so a click and the focus box still match) → the pill's label sets smaller. At 390 the seeded name sets 20.8 against the frame's 25.
- **The open menu** at layout 1 is the right-hand arm (`RightMenuRow`, `PAPER_HERO[dev]`, top 18), its X and Book now where the bar's stand,
  its pills on the bar's gutter. Layouts 2–4 keep the shared panel; their pills are `PaperbackNavPill` too (which adds `flex: none`).
- **The hero's two pills** (JP-232) stand over the name: the town (the whole Location, `Manchester, UK`; only the bio line cuts it at the first comma) in an ink pill, then the act
  type in a pink one, 26 tall, 8 apart, 10 above the name, each dropped when emptied. **At 390 the avatar's card heads the name's
  bottom-anchored column** (24 over the pills), so a longer name pushes it up rather than run under it. `FIELDS.header.kicker` / `location`
  read at layout 1 for Paperback, and their two `INLINE_OFF` rows are gone: the pills open Small heading and Location.
- **The act-type seed** is `kickerSeed(themeName)`: `DJ · Live act` under Paperback, gated on the template alone, every layout, so the header's
  field and the lines the bio and form print never disagree. `Live band` on the form's frame is not drawn (one field; the BA question JP-192 / JP-212).
- **The bio line** (JP-228) is `notes/bio.md`'s.
- **Caps** (measured): `kicker` / `location` 53 at layout 1 (one pill on one line at 390; a page that carries the Paperback layout-1 bio takes
  its 18), `title` 14, tag count 7, `brandTag` 14, `cta1` 16. `limits.mjs` reads the name on its line boxes under the two pills (`NAME_BOX`).
- **Known and unfixed:** a name of fourteen `M` / `W` runs past the hero's right edge at 768 and 390 (this round did not change the name's
  code); two long pills stack, and at 768 under a two-line name they stand over the foot of the photo card.

### Paperback · layout 2 (plans/paperback/layout-2.md, 2026-12-14 to 12-16)

The first layout-2 pass on a Batch 2 template. Frames *Layout 2 · Paperback Playful* in the same file: desktop `208:63530`, tablet
`208:8360`, mobile `208:12408`. **No section carries a variable mode**, so each seat is the block's own fill, the same at all three widths.
Setup card 2 is a fitted page; cards 1, 3 and 4 are unchanged. Each section's own record is in its notes file under *Paperback · layout 2*
(`bio`, `media`, `video`, `repertoire`, `gallery`, `pricing`, `calendar`, `map`, `form`, `testimonials`, `footer`). The header has no notes
file, so its record is below.

- **Twelve own trees** on `s.v1 && s.paperback`: `PaperbackHero2`, `PaperbackBio2`, `PaperbackMedia2`, `PaperbackVideo2`,
  `PaperbackRepertoire2`, `PaperbackGallery2`, `PaperbackPricing2`, `PaperbackCalendar2`, `PaperbackMap2`, `PaperbackForm2`,
  `PaperbackTestimonials2` and `PaperbackFooter2`.
  - The hookless hero, bio and footer stand at their section's head. The rest stand after the seam's hooks, most inside the seam's own
    `if (s.v1)` branch, after the state that design computes (the repertoire's page, the gallery's pick, pricing's `sel`, the calendar's
    cue, the map's page and pick, the testimonials' `cur`).
  - Each has a `PAPER2_<CAT>` table of the frame's numbers. `PAPER2_STAGES` (`EncoreBuilder.jsx`) arms `vm.pad = '0px <surplus>'` for the
    eleven below the header. The hero's root bleeds, and its stage is a child inset by the surplus.
- **Seats** (`SCHEMES_OF.Paperback[1]`):
  - header, bio, video, gallery and calendar on 2 (white);
  - the media on 6 (lilac `#9982DE`);
  - the repertoire, map and form on 5 (pink; the form's card is yellow);
  - pricing and the footer on 3 (indigo);
  - the testimonials on the theme's own yellow.

  The page's ground stays white (`pageGround`). Two literals no scheme holds: the testimonials' back tile `#CDC275`, and the wave and
  sparkle yellow `#FFD24A` (an art default).
- **Five seams slant**: the media's, video's, repertoire's, gallery's and pricing's.
  - Each is drawn by the lower section at its head (`PaperbackWedge`, `PAPER2_WEDGE_H` 56 / 31 / 19, 3/110 thin) in **`vm.seamAbove`**.
    That is the neighbour's ground through `seatScheme`, off `above` / `aboveArch`, and `null` (no wedge) where it equals the section's own.
  - So a moved section, a mixed layout or the published page's dropped video recolours them. The gallery's wedge also carries the foot of
    the repertoire's blob while **`vm.blobAbove`** says the layout-2 repertoire stands above.
  - The header, bio, calendar, map, form, testimonials and footer meet their neighbours straight.
  - Proved at the sweep against the real neighbours, with the video dropped and with it played, at 390, 768, 1440 and 1920.
- **The look** is layout 1's collage on **hard offset shadows** (`paperOffset`, no blur: pills 0/4 ink; cards 8/8 at 1440). The bio's
  photograph alone has a soft one.
  - Ink keylines are inset shadows, and a white keyline on a photograph is padding.
  - Pink squiggle fields (`PaperbackSquiggle`: the hero at three widths, the media at 1440 and 768 at 10 %).
  - Ring seals (`PaperbackSeal2`, `PaperbackStarSeal2` shared by the form and the testimonials, `PaperbackFootSeal2`), Caveat script
    eyebrows, and the footer's `#FFD24A` wave at 18 % (`PaperbackFooterWave`).
- **Faces** as layout 1's. Every Bricolage run pins its optical size (`paperOpsz`).
  - A fitted head takes `titleWordEms` × **1.13** (the bio's rule, widened to the media, repertoire, gallery, form, testimonials and
    footer).
  - **Every glyph Figtree and Google's Inter subsets lack is drawn as a shape**: `PaperbackArrow2` for `↗︎` (0.754em advance,
    `PB2_ARROW_EM`), discs for `●`, and svg stars (a tracked run with hollow `☆`), ticks, bolts, sparkles and `✕`. No font entry was added.
- **The frame's copy is drawn from the start** as seeded fields: per-design tables `HERO2_PAPERBACK` … `FOOTER2_PAPERBACK`, each read in
  `sectionVm` **and** `fieldSeed`, uncased, not drawn when emptied.
  - A repeater may seed, add columns and rest per design: `videoSeed` / `videoCols`, `songSeed`, `tiersSeed` / `tierCols` /
    `tierShownOf`, `slotsSeed`, `quotesSeed`, `mapCueOf`.
  - The frame's resting states (the cued track, the shown package, the cued slot, the featured gig, the lit review) act on the seeded rows
    alone.
  - Rows the canvas draws only some of are head ledgers (`drawnRows` → `INLINE_HEAD` / `PHOTO_HEAD`).
- **Photography**: no new file. The frames' 19 pictures are layout 1's eleven, re-seated by `SEEDS.Paperback.layouts[1]` (`notes/photography.md`).
- **The footer** is its second design, *Statement* (`FOOTER_DESIGNS`, setup cards 2 and 3; `notes/footer.md`).
- **The keyboard reaches**, live:
  - the bar and menu (the shared header rule);
  - the repertoire's chips, search and pager (every template's);
  - the gallery's disc, label and tiles;
  - pricing's plan pills;
  - the calendar's tabs (links) and open rows;
  - the map's venue rows and zoom discs;
  - the form's boxes and submit;
  - the review tiles.

  Each pick is a `pressable` with the ink `.hv-focus` ring. **Mouse only:** the media's fan cards and list rows, and the map's pins
  (its `Venue link` is not drawn live without a link, JP-302).
- **Proofs**:
  - session 13: `inline-probe` 190 / 189 slots hit, 0 failing, 0 dead click, 85 off; `focus-probe --prime` 303 controls a width;
    `photo-probe` 15 / 13 slots with `--blank` and `--drop`; `limits.mjs` 0 failing and 0 over at every design; `reach.mjs 6` unchanged;
  - the sweep: a whole-page published walk at 1440, 768, 390 and 1920, every link, control and key (the plan, *The sweep — the record*).

### Paperback · layout 2 · The header (plans/paperback/layout-2.md, section 1, 2026-12-14)

**`PaperbackHero2`**, hookless, is picked in `HeaderRoot`'s `Hero` choice on `s.v1 && s.paperback`. It is not at `HeaderV1`'s head, because
`PinnedCentred` renders `HeaderV1` for the pinned bar.
- **The root bleeds** (the squiggle and its fade reach the window's edges), and the stage is inset by `s.surplus`. It is not in
  `PAPER2_STAGES`.
- **The grid** (`PAPER2_HEADER`), with rows `minmax(<frame>, auto)`, so a wrapped name grows its card and the block:
  - at 1440, three columns: the name card, the photograph and two small cards;
  - at 768 and 390, two columns: the name card across, under it the photograph beside the yellow `hello!` card and the cyan card.
- **Heights** follow the content: with the seeds 972 (797.04 on the canvas), 1080 and 888. Session 0's `vm.heroH` is gone at design 1.
- **The bar** is `PaperbackBar2`, shared by the pinned bar (`PinnedOwnRow`'s Paperback v1 arm, on `StuckBar`'s white band).
  - The parts: the wordmark (Bricolage 26 / 22 / 19), every section link inline at desktop in plain Figtree Bold 15 (the frame draws five),
    and the yellow `Book now` (`PaperbackPill2`, `headerCta1Seed`).
  - The outlined `Menu` pill on the right at 768 and 390 (`PaperbackMenuPill`). It says `Close` while its list is open, and as the open
    menu's closer it stands in `RightMenuRow`'s **`closer`** seat, so Book now does not move.
  - 390 keeps Book now, at the `Menu` pill's size.
  - The fit is `paperback2NavFit` → `vm.pb2Nav` (`PB2_NAV`). `centredNavFit` skips Paperback's design 1, and `barIsInline` reads the own key.
  - `navModeDefault('Paperback', 1)` is *Follow my sections*.
- **The open menu** (no frame draws one): `Close` and Book now on the bar's row, then the links as layout 1's `PaperbackNavPill` with a
  1 px ink keyline, since the menu is white.
- **The name card** holds the availability pill (`●` a disc), the name, the subtitle and the pink `Enquire about a date` pill (`heroCta`).
  The name breaks after its first word, as the frames set `Kai` over `Mercer`.
- **The seal** (`PaperbackSeal2`, 1440 alone) is `badgeText` on a ring turned +12°. The words are set twice while they fit twice (up to
  11 characters, `paperRingTwice`), else once round. `badgeMode` spins, stops or drops it.
- **The small cards** read `faceNote` (`hello!`, Caveat −4°), `faceTitle` / `faceBody`, and `location` / `placeBody`. The place line's
  `120 mi` is copy, not the map's radius.
- **The header draws no portrait** (the video's byline takes the avatar), and the speaker doodle is desktop-only.
- **Seeds**: `HERO2_PAPERBACK`, and `DEFS_BY_DESIGN` for the subtitle.
- **Caps at index 1**: availability 55, subtitle 95, location 30 (two lines; `--extra-lines=location`), heroCta 42, faceNote 13,
  faceTitle 19, faceBody 108, placeBody 153, badgeText 30; title 80 and cta1 16.
- **Proved**: every frame position within 1.2 px at three widths; `inline-probe` 11 / 10 slots; `focus-probe` 13 controls a width.
- **Open calls** (the plan's section 1 list): the open menu's look; Book now at 390; `Top Tracks` kept where the frame says `Tracks`
  (`themedNavLabel` takes no design); the place line's copy; the availability pill's padding; the seal's words; the photo field's shared
  label, *Background photo*.

### Paperback · layout 3 · The header (section 1, 2026-12-28; `plans/paperback/layout-3.md`)

**`PaperbackHero3`** is picked in `HeaderRoot`'s `Hero` choice on `s.v2 && s.paperback`, its numbers in `PAPER3_HEADER` (208:20549 · 208:5357 · 208:8053). The root bleeds; the ground is lilac (Scheme 6) with the page's wave at all three widths.

- **The page's wave** is `PaperbackPageWave({ s, top, up, fold })` over `PaperbackTurnedWave` (`paperbackArt.jsx`): layout 1's curve turned a quarter, in a box of its own at each width (`PAPER3_WAVES`; the three are not one shape scaled). `top` is the section's distance down the page in frame px, so the header, bio, media and calendar can draw one field in parts.
  Both copies sit under **one** 0.41 opacity, or an overlap would draw twice as dark. `up` (the menu's panel) and `fold` (the hero while the menu is open) mirror it about a line 14 px down at 1440 and 768, because its shapes start 2 px down with rounded heads and a plain mirror leaves a lilac line at the seam.
- **`PAPER3_KEY` is 3.02, not 3**: `u(3)` computes to 2.9998 px and Blink floors a border width, so a 3 px keyline drew at 2. On the 1180 canvas it is 2 px either way (2.46).
- **The card** is anchored at the foot and grows upward: a second line of the name at full size, then smaller, to half (`TITLE_SITES.Paperback[2]`), and a second row of tags. The root's height is a minimum and does not move. The tags' four colours are the frame's, taken in turn.
- **The photograph** is `shot-1` at `50% 20.9%` (`HEADER_FOCUS`, `photos.js`), the 1440 frame's crop; at 768 and 390 only its sides are cut. An uploaded photo's own position wins. Past 1440 the card keeps its 1396 px and the wave fills the sides (user call), so there is no `WideBackdrop`.
- **The seal** (`PaperbackSeal3`) sets its words once round the frame's 59.2 circle in Figtree ExtraBold, twice while they are 11 characters or fewer; `tail` keeps the space the frame's string ends in. Figtree's 800 is in both `<link>`s for it.
- **Seeds**: `HERO3_PAPERBACK` in `COPY3`, read through `copy3` by `sectionVm` and `fieldSeed`. The tags' seed is the frame's genres at this design alone, and the bio reads it.
- **The bar, the open menu and the pinned bar**: `notes/nav.md`, *Paperback · layout 3*.
- **`photo-probe --check` failed here on timing until 2026-12-31**: it read the crop dialog 160 ms after the click, and the picture arrives at 230 to 341. The script now waits for it, up to 1.5 s (user call, the plan's section 12).

### Paperback · layout 3 · The bio and the column (section 2, 2026-12-28)

**`PaperbackBio3`** (`notes/bio.md`, *Paperback layout 3*). What the media and the calendar take from it: a `PAPER3_STAGES` section in the composed row has `vm.inColumn`, its stage is the column (886.7 frame px at the left), its insets are `vm.columnTop` (96 first, 36 after another) and `vm.columnFoot` (96 last, else 0),
and its root paints no ground, so the row's own shows. `paperOpsz` reads a share of the 1440 page: inside a column hand it `px / 14.4` cqw. The row draws the wave behind it (section 4, below).

### Paperback · layout 3 · The media (section 3, 2026-12-28)

**`PaperbackMedia3`** (`notes/media.md`, *Paperback · layout 3*). It takes the column's three rules as the bio does. `PaperbackPageWave` has a **`tail`**: the wave ends 3089 / 3686 / 2744 px down the page, and a section that runs past that **stretches it to its own height** (user call, the sweep, 2026-12-31; until then the field turned back in points partway up). `tail` is a number, the frame px of the foot the next section covers: 0 for the media, 49 for the row under a risen repertoire. A mirrored copy still closes the last 30 px at 768 and 390 (15 at 1440), each copy cut a pixel past the line so no hairline shows. `PaperbackArt` takes `ink`, which recolours a piece's ink lines.

### Paperback · layout 3 · The calendar and the composed row (section 4, 2026-12-29)

**`PaperbackCalendar3`** (`notes/calendar.md`, *Paperback · layout 3*). **The row's wave** is `PaperbackPageWave` (exported for it) at `top={900}` with `tail`, handed by `rowLook` to `arrangeRows` as `wave`: the row's first child, absolute, clipping itself.
Never put `overflow` on the row, or the sticky cell loses the page's scroller; the left cell is `position: relative` only so that the wave does not paint over it. `COLUMN_SPLITS.Paperback`'s `lead`, `inset` and `lift` place the right cell. The other templates' split has none of these, and their row is unchanged.

### Paperback · layout 3 · The repertoire and the row's foot (section 5, 2026-12-29)

**`PaperbackRepertoire3`** (`notes/repertoire.md`, *Paperback · layout 3*). It rises 88 frame px over the composed row (28 and 17 over the narrow media) by `vm.seamRise`, and its slanted head is a clip on its own indigo, so the wave behind shows through.
The composed calendar's `vm.columnFoot` is 136 for it, and the wave's mirror line stands 15 above the feet at 1440 (`PAPER3_WAVE_FOOT`), under the slant; `rowLook` takes `risen` (`rowRisen`, `EncoreBuilder.jsx`), and with no risen repertoire under the row the wave runs to the row's own foot. **`PaperbackBlobFoot`** on `vm.blobAbove` is the repertoire's blob running on into the next section's slant at 768 and 390: the calendar, the gallery, the map and the form draw it. Its `deep` is that slant's deep end (the map's is the left one).

### Paperback · layout 3 · The gallery (section 6, 2026-12-29)

**`PaperbackGallery3`** (`notes/gallery.md`, *Paperback · layout 3*). **`PaperbackViewer`** is the full-screen viewer both of Paperback's own galleries open. **`PaperbackSeal3`** takes `words`, `weight` and `tail`, so a later section's note seal is the same piece at its own size and turn.
A keyline that is not a whole number of pixels is padding on the ink, never a border, which floors.

### Paperback · layout 3 · The pricing (section 7, 2026-12-29)

**`PaperbackPricing3`** (`notes/pricing.md`, *Paperback · layout 3*). **`PaperbackSeal3Bio`** is the vinyl seal the bio and pricing share: `words`, `size` and `stroke` are the caller's, the bio's the defaults. **`PaperbackPriceMark`** is the four row doodles, in their disc or bare.
An inset-shadow keyline over an offset of its own colour shows a hair of the ground between them: use padding on the ink there too.

### Paperback · layout 3 · The map (section 8, 2026-12-29)

**`PaperbackMap3`** (`notes/map.md`, *Paperback · layout 3*). A drawn cyan map, no live tiles, with a seat for each of twelve gigs. The third use of **`PaperbackSeal3Bio`**, at 1440 alone; whatever stands beside an absolute seal needs its own floor for when the copy over it is emptied.

### Paperback · layout 3 · The form (section 9, 2026-12-29)

**`PaperbackForm3`** (`notes/form.md`, *Paperback · layout 3*). The one Paperback section that stands on a photograph. The fourth use of **`PaperbackSeal3Bio`**, here under the gradient. Decoration over a `[data-photo]` node must take the pointer, or a click on it opens the photo editor.

### Paperback · layout 3 · The testimonials (section 10, 2026-12-30)

**`PaperbackTestimonials3`** (`notes/testimonials.md`, *Paperback · layout 3*). The page's one wall, and the one section of it with no control. A keyline beside an ink offset is padding on an ink box, not an inset shadow.

### Paperback · layout 3 · The footer (section 11, 2026-12-31)

**`PaperbackFooter2`**, layout 2's *Statement*, on both pages (`notes/footer.md`, *Paperback · layout 2 · Statement*). Its 1440 links and pill start at the head of their column since this check, on setup card 2 as well.

### Paperback · layout 3 · The sweep (section 13, 2026-12-31)

The page as a whole was walked published, its sections mixed into the other layouts' pages, and nine things changed (the plan's *The sweep — the record*). What a later session needs:

- **The wave fits the page it is on**: it stretches down to a longer column and, past a window of about 2025, across to it (`PaperbackPageWave`'s `tail` and `across`). Up to that width the sample page's header, bio and row draw the frame's own field.
- **A slanted section under the layout-3 form meets it straight** (`underForm3` in `sectionVm`): the form ends on a photograph, which no wedge colour matches. The rule reads `above` / `aboveArch`, and covers layout 2's wedges and layout 3's alike.
- **`belowArch`** is the layout of the section below, beside `below`: only `vm.blobOff` reads it, to leave the repertoire's blob out over a section of the same indigo.
- **`vm.landTop`** is the composed calendar's `scroll-margin-top` on the published page, so a link to it lands where the cell comes to rest.
- **Small limits left in mixed pages**: the wave stops at a plain wedge under any section but the layout-3 repertoire, and a layout-2 band's own disc or blob ends flat over a section of another layout's slant.

## Headliner (plans/headliner/layout-1.md, 2026-11-23 on)

The eighth template (`THEMES[7]`, flag `s.headliner`; frames from the *Batch 2* file, Anton display, Inter Tight body, Fraunces Headliner
serif). **Layouts 1 and 2 are designed**, each one section at a time (layout 2 by its own pass, *Headliner · layout 2* below); layout 1's plan's *Conventions → Settled in session 0* and *Settled in sections 1–11*
hold the record (and [`plans/headliner/qa-fixes.md`](../plans/headliner/qa-fixes.md) the 2026-12-01 QA fixes, which reopen part of it), and
this file keeps what a later session touching a Headliner section needs.

**Its visual language** (the pass closed at the 2026-11-24 sweep; the plan's *Headliner's visual language* is the planning read):
- **Brutalist and flat, the opposite of Paperback's.** Square corners at every card, field, button and arrow disc (`999` only on a chip or
  pill tab), 1 px hairlines (`rgba(30,30,30,.18)` on the light grounds, `rgba(238,227,209,.22)` on maroon, teal and ink; unscaled on the
  canvas), full-bleed colour bands with **straight seams**, no tilt, tape, sticker, confetti, grain, arc or tear, no shadow. The page is the
  band colours' order: maroon hero, cream bio, maroon media, sand gallery, cream repertoire, teal map, sand pricing, amber calendar,
  cream form, orange testimonials, `#1E1E1E` footer; the page's own ground (the gutter past 1440) is sand.
- **Anton set enormous** is the whole personality: the hero's name 267.84 px at 1440, the bio's turned statement 150, the repertoire's count,
  the map's town, the testimonials' quote. Heads are fitted by `antonEms(w, -0.005)`; labels are Anton 14 to 22 at .02em; body is Inter
  Tight; **Fraunces Headliner (Light 300, SOFT 0, WONK 1) is the serif**, drawn only where a seeded field is its seat (the bio's lead, the pricing
  blurb, the calendar's foot line, the footer's tagline).
- **Art is five shapes** (`headlinerArt.jsx`: the wavy-line field in `HeadlinerWaves` / `HeadlinerWaveField`, `HeadlinerRings`, the ringed
  numeral, `HeadlinerBlockArrow` and the line arrow, the eye), plus the maroon Anton `“` (type, not art), the header's and footer's red monogram and the
  shared 46 square arrow button (`headlinerSquare`). **The inks are scheme seats**, read `s.onScheme[n]` where a node stands on another ground
  (sand `[1].bg`, orange `[1].activeBg`, maroon `[3].bg`, amber `[3].activeBg`, teal `[6].bg`, black `s.activeFg`); the hairlines and a few
  tints are named literals (`HL_HAIR`, `HL_GAL_HAIR`, `HL_MEDIA_LIT`, `HL_RED`, `HL_FOOT_BOX`, `HL_SMALL_FACE`).
- **What the frames draw** and the pass left out under the standing removals (session 0, call 1) **is drawn since the QA fixes**
  (JP-199 … JP-212, 2026-12-01): the wordmark and inline nav, the hero's tagline and small line, the act type and town, the section labels,
  the bio's reference chip, the media's counter, *Sold out*, and the footer's column heads, Social column and newsletter. The map's
  `120 MILE RADIUS` pill is not one of them: no ticket asks for it, and nothing about it changed.
- **Every section is an own tree** (none dresses `s.v0`), standing on `s.headliner` after the seam and handed the seam's `g`; the hero, bio and
  footer, which own no hook, stand at their section's head. A section whose frame centres its content in a taller box (the media's, the
  repertoire's and the testimonials') writes `minHeight` plus centring, so more content grows it.

**The header** (`HeadlinerHero`, `EncoreSection.jsx`; own tree, stands at `HeaderV0`'s head):
- **Stage pattern**: `containerType: inline-size`, `u(v)` = frame px in `cqw`; the table `HEADLINER_HERO` carries each width's numbers
  and the slanted-edge fractions (desktop 0.33→0.53 / 0.62→0.79, tablet 0.40→0.58 / 0.68→0.84, mobile 0.48→0.64 / 0.74→0.88). The
  hero is 900 (`vm.heroH` at 768 and 390; desktop is the root's `aspectRatio` × 0.82 = 738 on the canvas).
- **Photo under two solid wedges** (maroon left, orange right with `HeadlinerWaves`); mobile has neither the orange wedge nor the block
  arrow, and its picture is the stage's cover shifted 77 px by `objectPosition`.
- **The three-colour name is three stacked, clipped copies**: the real `<h1>` plus two `aria-hidden` divs in one grid cell, each
  `clip-path: polygon()` to its colour zone. Do not give them `pointer-events: none` (the click must reach the title slot), and
  `limits.mjs` skips a same-box `aria-hidden` copy of a seat when it counts overlaps. The column is bottom-anchored, so a wrapped name
  grows upward. **At 390 there are two copies** (JP-171, 2026-11-26): the black one is the orange wedge's ink and that width draws no
  wedge, so it is not rendered and the cream zone runs on to the right edge (both on `P.orange`). Black there stood on the photograph
  from about x 340, which a long name reaches and the frame's `KAI MERCER` does not.
- **The ringed numeral** is one svg, the disc its viewBox, so the seal-box rule applies; its text is `badgeText`, **seeded `26`**
  (`HERO_NUMERAL_HEADLINER`, JP-212; until then the artist's initials), cap 3 (the third sets at 0.72). The calendar's disc keeps
  `vm.initials`.
- **The bar** (JP-200 · JP-201, 2026-12-01): the red square (`HeadlinerMonogram` in `HL_RED`, `vm.monogram`, shared with the footer) and
  the name (`title`, 24 / 24 / 22), the page's nav links inline at desktop (Anton 16, 26 apart, centred between the name and Book Now),
  `HeadlinerPill`, and the menu button **on the right** at 768 and 390. The frame draws six links; every section's link is drawn
  (JP-033). **390 keeps Book Now** (user call): the hero's only booking button. The links say **`Shows`** for the map through
  `themedNavLabel`, on every Headliner header and in the footer's seed; an artist's own label wins, and Minimal is unchanged.
  - **The fit is arithmetic**, `headlinerNavFit` → `vm.hlNav` (`data.js`), in `backlineNavFit`'s order (the frame's spacing, tighter
    gaps, a smaller name, then the menu button). Where a name or button label is long and the links aren't inline: the name shrinks to
    16, then the Book Now box tightens, then the name ends with `…` (four letters at least), and only then the pill's label sets smaller.
    It measures with its own `antonRunEms` (`antonEms` reads `…` and Cyrillic too narrow). **A name the sum still reads too narrow is
    clipped, never overlapped** (33 Chinese characters). At desktop nine links stay inline at the Title cap.
  - **The square is `data-markup`**, box and both lines, so it takes no click and a tag that matches its letters keeps its own
    (`DJ Max` with a tag `DJ`). It has no Show / Hide in the header (the footer's *Seal* hides the footer's alone), and neither it nor
    the name is a home link.
  - **The open menu** puts Book Now and the X where the bar's two stand (`RightMenuRow`, shared with Backline's).
- **The hero's words** (JP-199 · JP-202, 2026-12-01). The tagline (`tagline`, a new header field) is Fraunces Headliner at
  38 / 34 / 22 in a 364 / 250 / 168 box, 48 down the stage. Its **optical size is pinned to those numbers**
  (`fontVariationSettings`): left on auto, the canvas's smaller type set wider letters and the seed broke a third line. The 1440
  box is 4 over the frame's 360. The small line under it is `subtitle` (seeded from `DEFS_HEADLINER.heroSub`), drawn at
  **desktop alone**, in **Chakra Petch** (`HL_SMALL_FACE`, a named literal). That is the frame's `font/ui` in its own Headliner
  mode and the one node that reads it; session 0 took the same variable for a leak, and `THEMES[7].ui` stays Inter Tight. The act
  type over the town (`kicker`, `location`) stands 14 off the avatar, a node each. Each of the four drops when emptied.
  Caps: tagline 56 (one line over the frame's), small line 139 (three lines), act type and town 35 (one line each; past about 16
  characters at 390 they run off the maroon onto the photograph).
- **The desktop name leaves the tagline its room** (`HEADLINER_TAG_ROOM`, passed to `titleFitK` as `ceil` while either top line
  is drawn): a wrapped name grows upward, and two lines at full size reached the tagline. Under a ceiling one full line is all
  that always stands. The narrow frames need none. An all-capitals wide name at the Title cap still meets the small line's foot
  when both top lines are at their caps: it is at the fit's half-size floor, which stays.
- Picker: `TemplatePreview` passes `fit` for Headliner (user call 2026-11-23), since its 738-tall hero outgrows the 1180 × 614 card.
- Caps: title 33, tags 8 × 22, main button 16, numeral 3, tagline 56, small line 139, act type and town 35 (`limits.mjs header
  --themes=7 --designs=0`; `--check` needs `--extra-lines=tagline`). **Use `--check` for the Title cap**: `--keys=title --sweep` is
  flaky at 390 (one render sometimes has no `#root` in time, and the scan reads that as a failed length).

**The section labels** (JP-203 · JP-204 · JP-205, 2026-12-01). One shape, `HeadlinerEyebrow`: a 22 x 2 dash and the words in Anton 15, capitals by
CSS, the same px at the three widths, orange everywhere but the map's amber. It stands on the bio, gallery, repertoire, map and pricing; the calendar
has none and no Headliner label is numbered. `EYEBROWS` (`data.js`) is a table per template: Headliner has its own rows (the field key and the seed,
no `no`), `eyebrowOf` gates them to layout 1, and `vm.secEyebrow.no` is empty, so `secNo` is not read. The media draws its `eyebrow` without the dash,
over the track count (`notes/media.md`), and the bio's reference chip is `HeadlinerRefChip` on Backline's two keys (`notes/bio.md`). Every label
stands in a fixed seat that was the frame's padding, so no root height moves at the seed or with a label emptied. The fields are Backline's, `in`
widened and `chars` split per template.

**The bio** (`HeadlinerBio`, `EncoreSection.jsx`; own tree, the head of `Bio` on `s.v0 && s.headliner`; `notes/bio.md`, *Headliner layout 1*):
- The stage pattern again (`HEADLINER_BIO`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the published tab's surplus alone).
- **The statement is a transform**, the frame's own rotated horizontal box: `translateX(-100%) rotate(-90deg)` about the box's top-right corner, right-aligned so the lines' ends meet the portrait's top edge, in a `min(640u, max(5em, widest word))` measure that makes the frame's `READS THE` / `ROOM` break at every width. Not `writing-mode`, whose glyph seats differ by a few px.
- `para1` is the Fraunces lead, `para2` the paragraph under a literal `About`; no badge, role line or tags are drawn at layout 1.

**The media** (`HeadlinerMedia`, `EncoreSection.jsx`; own tree, dispatched from `Media` after its hooks and seam; `notes/media.md`, *Headliner · layout 1*):
- The stage pattern (`HEADLINER_MEDIA`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). Desktop centres its content in a 1057 box (`minHeight` + centring).
- Flush rows on `HL_HAIR` rules (place number, square cover, Inter Tight title and sub, Anton time, a 44 outlined square) beside a **426-tall black square card** whose photograph is the flex remainder; the transport stands on the title row's foot. The player's track is `at`, not the frame's row 02.
- **The cover is seeded as track two's art** (`HEADLINER_TRACK_ART[1]`, JP-206), and the sample list rests on track 02
  (`vm.mediaCue`, Backline's rule). The Soundcloud button is `HeadlinerPill`.

**The gallery** (`HeadlinerGallery`, `EncoreSection.jsx`; own tree, dispatched from `Gallery` after its hooks and seam; `notes/gallery.md`, *Headliner · layout 1*):
- The stage pattern (`HEADLINER_GALLERY`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). A sand band, 96 / 77 / 58 round the taller column: nothing is centred in a taller box.
- **Anton head set in two lines at the middle word** (the frame's break is not reachable by any measure), four flush rows on `rgba(30,30,30,.18)` rules with 54 x 45 block arrows (orange for the open row), a square outlined back link and a teal eye, a constant-aspect figure with a black and an orange 46 square in its foot-right corner, seven flat tiles on an 8 gap. The glyphs are drawn inline in the frame's own boxes (16 x 14 line arrow, 96 x 51 eye), not through `headlinerArt.jsx`'s differently-sized ones.
- No credit line (`railLabel` is not read); `sourceLabel` prints at every width; the eyebrow is `kicker`, seeded `Media` (the section labels, above). The canvas opens the viewer on slot 2 (`headlinerViewer`) and rings that tile at rest (JP-207).

**The repertoire** (`HeadlinerRepertoire`, `EncoreSection.jsx`; own tree, dispatched from `Repertoire` after its seam; `notes/repertoire.md`, *Headliner · layout 1*):
- The stage pattern (`HEADLINER_REP`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). A cream band that **centres its content in a 1067 box at 1440 and 768** (390 pads 58), like the media's 1440.
- **The head is the count beside an empty box the frame holds** (kept as a spacer): the frame's two-line `240 / SONGS` at 768 and 390 is that box squeezing the count, so it is reproduced, not forced. Square 1 px search, outlined pill chips, twelve flush rows on `rgba(30,30,30,.18)` rules (maroon Anton number, Anton title, Inter Tight artist flush right; 28 apart at 390), a pager of 44 outlined squares (`1 2 3 … 20`, four numbered buttons at every width).
- Twelve a page at every width, two columns at 1440 and 768: `perPage`, `columns` and `pageWindow` in `Repertoire` name Headliner. The pager draws only past twelve songs and holds no seat.

**The map** (`HeadlinerMap`, `EncoreSection.jsx`; own tree, dispatched from `EventsMap`'s `if (s.limeTree)` after the seam; `notes/map.md`, *Headliner · layout 1*):
- The stage pattern (`HEADLINER_MAP`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). A teal band with nothing centred in a taller box (96 / 77 / 58 round the content). **The head's pill stands at the head box's foot** (`flex-end`, 12 under the baseline), and there is no empty sibling to reproduce.
- **A flat maroon card of rings art, not the real map** (`HeadlinerRings`, the frame's rings in fractions of the box's width: no `RealMap`, no Photon request) over a ruled foot, **stretched to the list's height at 1440**; the foot's name shrinks to its min-content at 390 and the terms wrap.
- Flush rows on `HL_HAIR` rules with a flat 72-wide date tile **filled by the gig's place in the whole list** (orange, amber, sand x 3, repeating every five: the frame's `Sold out` / `Tickets` states do not decide it), the venue in Anton over `City · time`, an outlined `Tickets` pill only on a row with an address, and **an orange `Sold out` pill in its place** on a row ticked `soldOut` (JP-208: Backline's field and `soldLabel`; a linked row stays a link; the first sample gig is sold out by resolver; `notes/map.md`); a pager of 44 squares (prev outlined, the current page and next orange), space-between at every width, drawn only past one page. The lit row (live) is ringed 3 px inside in amber.


**The pricing** (`HeadlinerPricing`, `EncoreSection.jsx`; own tree, dispatched from `Pricing`'s `if (s.limeTree)` after the seam; `notes/pricing.md`, *Headliner · layout 1*):
- The stage pattern (`HEADLINER_PRICING`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). A sand band, 96 / 77 / 58 round the content: nothing is centred in a taller box.
- **Three flat square cards** (orange, maroon, teal; no ring, no turn, no badge) **filled by the package's place in the stored list (`t.n % 3`)**, each `min-height: 540` with a flex-grow list of 44-tall rows on 1 px rules carrying an Anton `01..` numeral flush right, over a per-seat `HeadlinerPill` (it takes `bg` and `ink`). The tablet's odd last card spans both columns.
- The head is two lines at the middle word (the gallery's rule) with three outlined 44-tall pill tabs at its foot (right at 1440 / 768, under it at 390). **The sample deck rests on `Solo`, lit** (JP-209, `vm.tierRest`), which hides none of the three cards; an artist's own list rests with no tab lit. The sample unit reads `/ event`.

**The calendar** (`HeadlinerCalendar`, `EncoreSection.jsx`; own tree, dispatched from `Calendar` after its hooks and seam; `notes/calendar.md`, *Headliner · layout 1*):
- The stage pattern (`HEADLINER_CAL`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). A flat cream card on the amber band (the section's own Scheme 4 seat, so no `cardOnPage`); a month half and a maroon wave-field panel side by side at 1440 and stacked at 768 and 390, over a ruled foot; nothing is centred in a taller box.
- **The panel's field is the hero's dataset** (`HeadlinerWaveField`, `headlinerArt.jsx`, orange at .22); the `KM` disc is the ringed numeral's second seat and prints `vm.initials`.
- **The head is two lines at the middle word**, drawn 109.25 / 115.59 below its flow box on the narrow frames, over the turned (-90) block arrow; **the month is fitted** to the room its two squares leave (`calMonths` `ems`).
- Caps: heading 14, time 10, prompt 29, cta held to 12. `prompt` is ledgered (`Headliner.0.calendar.prompt`).

**The form** (`HeadlinerForm`, `EncoreSection.jsx`; own tree, dispatched from `EnquiryForm` after the seam; `notes/form.md`, *Headliner — layout 1*):
- The stage pattern (`HEADLINER_FORM`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). **One flat square card on the cream page** (the section's own Scheme 2 seat, so no `cardOnPage`): a maroon panel (`s.onScheme[3]`) and a sand half (`s.onScheme[1]`) side by side at 1440 and stacked at 768 and 390; nothing is centred in a taller box. No radius, wave field, bubble or shadow.
- **The panel is stretched to the form half at 1440 and its list is foot-anchored** (`margin-top: auto` over a 26 floor); the head wraps by measure (`UNFORGETTABLE.` overhangs the content box by about 11 at 1440) and is fitted to its widest word (`vm.titleWordEms`).
- **A refused box is the ring plus a 1 px inset in maroon**; the submit is `HeadlinerPill` with `as` / `tagProps` (the seam's element). Caps: heading 36 (the seed, a floor), label 48, placeholder 39, message 41, button 39, promises 39, identity 33 / 40.

**The testimonials** (`HeadlinerTestimonials`, `EncoreSection.jsx`; own tree, dispatched in `Testimonials`'s `if (s.limeTree)` after the seam; `notes/testimonials.md`, *Headliner — layout 1*):
- The stage pattern (`HEADLINER_TESTI`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). A bare orange band (Scheme 5, the section's own ground) that **centres its content in a 730 box at every width** (`minHeight` + centring; a longer review grows the section).
- One centred figure on a 24 gap: a maroon Anton `“` (art, in a 100-tall seat), `quotes.when` (the frame's `Reviewed 6 days ago`, drawn: it is the seeded field), the Anton quote (86.4 / 54 / 38, fitted to its widest word through `vm.quotes[].wordEms`) and two pills that are the attribution (`who` maroon, `role` `#1E1E1E`; no byline line).
- **The arrows are the gallery's 46 square** (black, the arrow in the orange), now shared as `headlinerSquare` / `headlinerLineArrow` at module level: at the gutter, 40 from the figure, at 1440 and 768 (tracks held at one review), a centred pair under the figure at 390. Paging is the seam's (`s.live`, wrapping, not drawn at one review).

**The footer** (`HeadlinerFooter`, `EncoreSection.jsx`; own tree, standing at the head of `Footer` on `s.limeTree && s.headliner`, ahead of Paperback's line; `Footer` owns no hook; `notes/footer.md`, *Headliner — layout 1*):
- The stage pattern (`HEADLINER_FOOT`, `u()` in cqw, the frame's px at all three widths, `vm.pad` = the surplus alone). A bare `#1E1E1E` band (the section's own Scheme 7 seat, no card, no art); **nothing is centred in a taller box** (64 / 51 / 38 round the content, 48 to a 1 px rule, the small print 18 under it).
- A red `#CE1F1A` 40 square monogram (`vm.monogram`, shared with the header since JP-200: the first three letters of the name's first and last word, composed in `sectionVm`; hidable by the footer's `showBadge`) beside the name in Anton, the **tagline in Fraunces Headliner 300 in the `statement`'s seat** (seeded per template: `FOOTER_STATEMENT_HEADLINER`), the frame's three columns in Anton under their orange heads, the guest list, and the rule over the copyright and the credit. **Since JP-210 and JP-211 (2026-12-01)** the heads, the Social column and the newsletter are drawn (until then two derived columns, a Book button in the newsletter's seat and empty padding where the heads go). The sand `HeadlinerPill` Book button now takes the list's seat only when there is no list. The block holds the guest list's state (`notes/footer.md`, *Headliner · layout 1 · the column heads, Social and the guest list*).
- Caps: statement 59, link label and Social name 19 (two lines), heads 15, list heading 49, box hint 40, sign-up button 34, button 41, copyright 39, name 31.


### Headliner · layout 2 (plans/headliner/layout-2.md, 2026-12-18 to 12-21)

The third layout-2 pass on a Batch 2 template, after Paperback's and Midcentury's, on their keys. Frames *Layout 2 · Headliner Structured*
(`208:11468` / `208:18858` / `208:23840`), no block carrying a mode. The blocks below are one a section, then the sweep; each section's own
record is its `notes/<section>.md`, *Headliner · layout 2*.

- **Twelve own trees** on `s.v1 && s.headliner`: `HeadlinerHero2`, `HeadlinerBio2`, `HeadlinerMedia2`, `HeadlinerVideo2`,
  `HeadlinerRepertoire2`, `HeadlinerGallery2`, `HeadlinerPricing2`, `HeadlinerCalendar2`, `HeadlinerMap2`, `HeadlinerForm2`,
  `HeadlinerTestimonials2`, `HeadlinerFooter2`, with `HL2_<CAT>` frame tables and layout 1's stage pattern (`HL2_STAGES` arms
  `vm.pad = '0px <surplus>'`; the hero's root bleeds, its stage a child). The hooked sections dispatch after their hooks and seam, beside
  Midcentury's line and with its bundle.
- **Paperback's and Midcentury's layout-2 keys, widened**: each field's `in` and `chars` gain a Headliner row, every seed is one
  `copy2(cat, template, design)` lookup over `COPY2` (`data.js`), which `sectionVm` and `fieldSeed` both read (the pass moved the other two
  templates' seeds onto it, a category at a time, each digested to zero), and the ledger rows are `Headliner.1.*` (`INLINE_OFF`, `INLINE_HEAD`,
  `INLINE_PART`, `INLINE_LINES`, `PHOTO_HEAD`).
- **Seats** (`SCHEMES_OF.Headliner[1]`): header, gallery, map and testimonials 4 (amber), bio 2 (cream), media, repertoire, calendar and
  footer 7 (`#1E1E1E`), video 3 (maroon), pricing and form 5 (orange). Every seam is straight.
- **The look**: layout 1's brutalism in Anton capitals on full-bleed bands, a black `#020202` (`HL2_INK`, a literal) for cards, rims and
  squares, square corners, four turned pieces (the hero's photograph −2°, the fan's outer cards ∓7°, the plan card −1° and its tag +3°),
  Fraunces Headliner Regular 400 and Light Italic 300 for the hero's line, pricing's quote and the reviews. Every glyph the served Anton and
  Inter Tight lack is drawn (`HeadlinerGlyph`, `HeadlinerStars`, `HeadlinerPageArrow` in `headlinerArt.jsx`).
- **The bar** is `HeadlinerBar2` (`vm.hl2Nav`), the pinned bar's too (`PIN_AFTER_HL2`); **the footer** is the second design, *Statement*.
- **Photography**: `headliner2-mirror`, `-guitar`, `-video`, `-stage`, `-portrait` and `-dressing` (525,401 bytes raw) beside layout 1's
  eleven; `photos/` is 133 files.
- **Keyboard** reaches every live control but the media's fan and list (each section's block; CLAUDE.md, *Accessibility*).

### Headliner · layout 2 · The header (section 1, 2026-12-18; `plans/headliner/layout-2.md`)

- **`HeadlinerHero2`, an own tree**, hookless, picked by `HeaderRoot` on `s.v1 && s.headliner` (beside `PaperbackHero2` and `MidcenturyHero2`).
  Frames `208:11470` / `208:18860` / `208:23842` (1440 × 900, 768 × 1024, 390 × 856.8). **The root bleeds** (`bleed` in `EncoreSection`, as
  Paperback's layout-2 hero), because the black strip runs to the window's edges: the stage is a child, inset by `s.surplus`, so `'header'` is
  **not** in `HL2_STAGES`. `u(v)` is a frame px in cqw and `HL2_HERO` the frame's own numbers at all three widths.
- **The heights are minimums** (user call, 2026-12-18; no `vm.heroH` at design 1): `rowH` at 1440, `copyH` and the photograph's box narrow, the strip's
  `h`. Short copy is centred in them, as the 1440 frame centres its own; longer copy grows the hero.
- **Amber** (Scheme 4, the section's seat) over a **black strip**. The black is a literal, `HL2_INK` `#020202`, the frame's, and not `s.tx`. The
  strip prints two cells, `01` `faceTitle` / `faceBody` and `02` the Location / `placeBody`, in sand (`s.onScheme[1].bg`). A cell with neither
  line is not drawn, and the numerals count the cells that are.
- **The name is one wrapping run** (`TITLE_SITES.Headliner[1]`: 236 / 170 / 98 at 0.96). `Kai Mercer` is wider than the column at every width, so
  the frame's typed break is the wrap's. A word wider than the column shrinks the name to the half-size floor, then breaks.
- **The availability line** is two spans, `availability` and the Location, with the disc and ` — ` the markup's. An emptied half goes with the
  dash; with both empty there is no line (user call). Both spans are canvas slots, and the Location is also the strip's second title.
- **The block arrow** (1440 alone, `HeadlinerGlyph`) goes when the name's first line or the availability line reaches it: `headliner2Arrow`
  (`data.js`) → `vm.hl2Arrow`, arithmetic on the name's fitted size, so it is set after `titleFitK` (user call: the name keeps its size).
- **The photograph** is the header's `image` in a black rim (8 / 6.88 / 5.49) turned −2°, cropped at **`50% 20%`** at all three widths, fitted against the
  three renders. The crop is the seed's `FOCUS` row (`photos.js`), read through `s.imagePos`, **not an inline literal**: the crop editor opens a seed at
  its `FOCUS`, so a literal opened it on the jacket and a 3 px nudge jumped the photograph from 20 % to 49 %. The rim's padding is inside the turned box, so the canvas's photo box turns with it. An uploaded picture keeps its own focus
  (`headerFocus`, `50% 25%` until placed). Empty, it is the maroon ground and the initials.
- **`markY`, `lineY` and `bodyY`** lower a run's ink alone, by 0.8 to 1.4 px, where Blink seats a small run above Figma's; no box moves.
- **The seeds come through `copy2`** (`COPY2`, `data.js`), the one gate `sectionVm` and `fieldSeed` share: this session moved Paperback's and
  Midcentury's layout-2 header seeds onto it as well, with nothing moved in the digest. A later section adds its category there.
- **Fields at design 1**: `availability`, `subtitle`, `location`, `placeBody` joined; `avatar` and `cta2` left. `kicker` and `tags` are
  `INLINE_OFF` rows (`Headliner.1.header.*`), since the shared keys' other readers still host them.
- **Caps**: title 80, availability 41, subtitle 160, Location 34, `faceTitle` 39, `heroCta` 53, `faceBody` and `placeBody` 150, `cta1` 16
  (`limits.mjs header --themes=7 --designs=1 --upright --extra-lines=availability,location,faceTitle,heroCta`). `--check` needs the same flags.
- **The bar**, the open menu and the pinned bar are in `notes/nav.md`, *Headliner · layout 2*.

### Headliner · layout 2 · The bio (section 2, 2026-12-19)

- **`HeadlinerBio2`**, an own tree at the head of `Bio`; the record is `notes/bio.md`, *Headliner layout 2*. Cream (Scheme 2), `One DJ.` in black Anton (120 / 103 / 84), three rows under
  3 px black rules with orange `01` `02` `03`, and the guitar photograph with its left edge slanted in by 12 % of its width at the foot (a `clip-path` over picture and maroon ground).
- **The first section in `HL2_STAGES`**: `vm.pad` carries the surplus, so a layout-2 tree here must not pad `s.surplus` itself. Only the header bleeds.
- **A rule stays in plain px** (a cqw border is floored), the numerals are markup by position, and the photograph's crop is a `FOCUS` row, not an inline literal.
- **The bio's seeds joined `COPY2`** (Paperback's and Midcentury's moved onto it first, nothing moved in the digest). `eyebrowOf` at design 1 reads `copy2(cat)?.eyebrow`, so a section whose
  table holds an `eyebrow` gets its `vm.secEyebrow` and panel seed from that one row (`EYEBROWS_2` is gone since section 3).

### Headliner · layout 2 · The media (section 3, 2026-12-19)

- **`HeadlinerMedia2`**, dispatched from `Media` after its hooks and seam; the record is `notes/media.md`, *Headliner · layout 2*. Ink (Scheme 7), `Five worth your ear` in amber Anton (83 / 60 / 41),
  an orange block arrow, a fan of three square photographs, an amber player bar with a 2 px black border, and five ruled rows with big numerals under a sand eye.
- **Black on orange is drawn, not baked**: greyscale and contrast on the picture, multiplied on the card's orange, so an upload takes it. **A file with a light edge shows an orange strip there**: look at any
  small layout-1 file before it goes on such a card.
- **A crop only one seat needs is not a `FOCUS` row** where another layout draws the same file: `fanPos` in `sectionVm` (Midcentury's `formPhotoPos` is the same device).
- **The media's seeds joined `COPY2`** (Paperback's and Midcentury's first, nothing moved in the digest), which retired `EYEBROWS_2`.

### Headliner · layout 2 · The video (section 4, 2026-12-19)

`HeadlinerVideo2` / `HL2_VIDEO`, after `Video`'s hooks and seam with Midcentury's `g`. The record is `notes/video.md`, *Headliner · layout 2*. What the
later sections inherit from it:

- **A phone may have its own seeded file**: `SEEDS[…].layouts[d].phone[cat]`, for a layout whose phone box is a shape the wide file cannot fill. It is the
  seed's alone; the panel and the photo editor show the wide one.
- **A crop one seat needs is a vm key** (`fanPos`, `videos[].pos`), never a `FOCUS` row, while the file stands elsewhere.
- **Paint a keylined box in its border's colour**, or the ground shows round the border as a hairline at the canvas's 0.82.
- **Scan layout 1's small files for white edges** before seating one in a dark frame (rows and columns 0 to 3 of the raster): the avatar, the viewer and
  the bio have them.
- **Blink seats small Anton one or two pixels high** where a line height is a fraction: a table's `titleY`, `relY`, `allY` put the ink back with
  `position: relative`, which moves no box. Read it off the 1× exports, as the hero's `ebY` was.
- **The probe's `box` on a two-line Anton title is its letters box** (1.5 em in a 1.1 line), not the letters: count the lines by hand before cutting a cap.
- `HeadlinerPill2`'s `ext` takes the outbound Follow; `HL2_HERO[dev].pill` is the same button's box in the video at 1440 and 768.

### Headliner · layout 2 · The repertoire (section 5, 2026-12-19)

`HeadlinerRepertoire2` / `HL2_REPERTOIRE`, inside layout 2's seam with Midcentury's `g`. The record is `notes/repertoire.md`, *Headliner · layout 2*. What the
later sections inherit from it:

- **`HL2_INK` on ink does not show** (1.24:1): a black box on a Scheme 7 section reads by its fill, and its focus ring is sand. `--hvRing` is sand on
  the root, and a text box's goes through `FOCUS_RING` (`--boxRing`).
- **`HL2_CHIP` (`#474747`)** is the frames' lit neutral, stated once.
- **The narrow frames' chips and small labels are set at mixed sizes in one row** (11, 12 and 13): the import's shrink. Take the bound `size/*` token, one size a width.
- **Two page arrows**: `HeadlinerPageArrow` at 1440, `HeadlinerGlyph name="arrow"` narrow (mirrored for `←`), both filled with `HL2_INK` on sand. The first one's default fill is sand.

### Headliner · layout 2 · The gallery (section 6, 2026-12-20)

`HeadlinerGallery2` / `HL2_GALLERY`, inside layout 2's seam with Paperback's and Midcentury's `g`. The record is `notes/gallery.md`, *Headliner · layout 2*. What the
later sections inherit from it:

- **Only the photograph that plays wears the border** (4 px at 1440, 3 narrow); the other photographs on the page's bands are bare unless their own node states a stroke.
- **An empty picture seat on amber is maroon with sand initials**; on maroon (the video) it is sand with black ones.
- **The focus ring is black on amber and orange, sand on a photograph, ink or maroon.** A control that lies on a photograph sets its own `--hvRing`.
- **`headliner2-portrait` and `headliner2-dressing` are imported already** (the gallery seats both); the form, section 10, only seeds them.
- **Anton's caps at the frames' small sizes have a box wider than their ink**: the import sized the tag's box for Chrome's own metrics, so the 768 tag takes
  its own right padding (`pr`) and the 390 one a wider pair, to keep the orange box the frame's.

### Headliner · layout 2 · The pricing (section 7, 2026-12-20)

`HeadlinerPricing2` / `HL2_PRICING`, inside layout 2's seam with Midcentury's and Paperback's `g`. The record is `notes/pricing.md`, *Headliner · layout 2*. What the
later sections inherit from it:

- **A choice row beside outlined pills**: the chosen one is a solid black square with sand type, the others outlined round pills. Sand type on the orange is 2.49:1,
  so on the orange itself the type is always black (6.56:1).
- **`HeadlinerPill2` takes `ring`** (the page's own focus ring, in the caller's `--hvRing`). The calendar's, map's and form's buttons should pass it.
- **Turned boxes**: CSS's sign is Figma's reversed, and a child's turn adds to its parent's.
- **An imposed frame height is worth asking about**: the spare room at 768 was a seat (the arrow's), not slack.
- **The small arrow before a section label** is `HeadlinerBlockArrow` at 24 / 21.6 / 19.19.

### Headliner · layout 2 · The calendar (section 8, 2026-12-20)

`HeadlinerCalendar2` / `HL2_CALENDAR`, inside layout 2's seam with Midcentury's `g` and `picked`. The record is `notes/calendar.md`, *Headliner · layout 2*. What the
later sections inherit from it:

- **A lit row on a dark band** is a solid orange block with `HL2_INK` type, a black square under its arrow and `--hvRing` black set on the row; the others are sand on the ground.
- **The square arrow** is a 45 / 43 / 35 box, black fill or a 2 px outline, with `HeadlinerGlyph` `thin` at about .35 of it.
- **A heading breaks where the frame's does in the frame's text box**, not in the auto-layout frame round it, which here is 250 px wider.
- **A phone state the frame does not draw** hangs on the visitor's own pick, so the page at rest stays the frame's.
- **Caps for copy that shares a line** are set by the pair: `limits.mjs` types into one field at a time.

### Headliner · layout 2 · The map (section 9, 2026-12-20)

`HeadlinerMap2` / `HL2_MAP`, inside layout 2's seam with Midcentury's `g`. The record is `notes/map.md`, *Headliner · layout 2*. What the
later sections inherit from it:

- **A black card on amber** is `HL2_INK` with sand type; its solid orange, amber and sand tiles all carry black type. **A sand card on amber** has a 2 px black border (the form's and the testimonials' cards are the same two).
- **The focus ring follows the ground under the control**, not the section: black on the root, `--hvRing` sand set on each control standing on black.
- **A ring on Anton type belongs on a box, not on the words**: the inline box is 1.5 em tall and reaches into the next line.
- **An arrow after a name** is drawn over no-break spaces inside the name's own text, or Chrome puts it on a line of its own.
- **Orange on the orange disc** is 1.17:1: a mark that crosses onto it turns black.

### Headliner · layout 2 · The form (section 10, 2026-12-21)

`HeadlinerForm2` / `HL2_FORM`, dispatched from `EnquiryForm` after Midcentury's line, with the seam's `g`. The record is `notes/form.md`, *Headliner · layout 2*. What the later sections inherit
from it:

- **`COPY2.form`** replaces `FORM2_SEEDS`; with it, every layout-2 seed gate the pass named is one lookup a category except the testimonials' and the footer's (`TESTI2_SEEDS`,
  `FOOTER2_SEEDS`), which sections 11 and 12 fold in. A key only one template's row carries (`ringText`) gates its own reader, so no name is tested.
- **Headliner's layout-2 roots pad nothing**: the wrapper pads the published surplus (`HL2_STAGES`). A tree copied from Midcentury's, whose root pads it, doubles it, which no canvas digest shows
  (the harness's surplus is 0): check the published tab at 1920.
- **A sand card on orange** has a 2 px black border inside its padding; type on it and on the orange is black (orange on sand is 2.49:1). A refusal is maroon, which reads on sand, cream and
  orange alike.
- **A frame's box heights are its line heights**: Anton's labels sit in 14-tall boxes at 12 (1.1667), not 1.2. Read them off the text nodes, or a card of ten lines drifts a pixel and a half.
- **A narrow frame may squeeze its card's last inset** (the 768 and 390 cards are 1.4 and 0.6 shorter than their contents): `foot` holds it apart from `pad`.

### Headliner · layout 2 · The testimonials (section 11, 2026-12-21)

`HeadlinerTestimonials2` / `HL2_TESTIMONIALS`, dispatched from `Testimonials` after Midcentury's line, with the seam's `g`. The record is `notes/testimonials.md`, *Headliner · layout 2*. What the
later sections inherit from it:

- **`COPY2.testimonials`** replaces `TESTI2_SEEDS` and `QUOTES2_SEEDS` (a row's `reviews` is a key no field has, so `fieldSeed` never returns it); only the footer's gate (`FOOTER2_SEEDS`) is left
  for section 12 to fold in.
- **A type triple's third slot is a seat**, read by `seat()`: a box's width put there moves the text down by it (the `“` sat 44 frame px low until its width moved to `qmarkW`).
- **Fraunces' `opsz` is pinned to the frame's size** wherever it sets at desktop: the canvas draws the 1440 frame at 0.82, and `opsz` auto sets the quote 6 to 7 px a line wider than the frame.
- **The served faces hold no `★`**: a star run is drawn, a cell a tracked advance wide, the glyph's ink measured off the frame's export (0.857 em from the box's top).
- **Line heights are the text nodes'** again: the 768 eyebrow's 19-tall box in an 18.59 row sets the row (`text: [15, 18.59 / 15]`), and the 390 head's sub stands 9.27 under the heading, not 8.4
  (`subTop`, read off the inner container's 141.97).

### Headliner · layout 2 · The footer (section 12, 2026-12-21)

`HeadlinerFooter2` / `HL2_FOOTER`, the footer's second design, *Statement*, at `Footer`'s head on `s.v1` (hookless). The record is `notes/footer.md`, *Headliner · layout 2 · Statement*. It is
the last block of the pass; what the proofs and the sweep inherit from it:

- **`COPY2.footer`** replaces `FOOTER2_SEEDS`, the last old gate: every layout-2 category's seeds are now one `copy2(cat, template, design)` lookup. Two keys no field has ride in a row
  and gate their own readers, so no template is named: Paperback's `ringText` (its seal's words) and Midcentury's `linkRows` (a function, since the links are built below the table;
  `footerLinksSeed` reads it first). The fits went the same way: `FOOT2_EMS`, one ems function a template, in place of `pbFoot2` and Midcentury's own branch.
- **A block that runs at both designs must be told the design**: Headliner's guest-list block set `vm.footerWordEms` for layout 1's links, which would have overwritten the statement's
  fit at layout 2 (`!foot2`), the same trap Midcentury's section 12 met.
- **Where a node's line height and the frame's layout disagree, the layout wins**: the 390 statement's node states 100.7 % while the frame lays its three lines out on a 132 box (the
  links' position proves it), so its line height is 1.0, section 10's rule (a frame's box heights are its line heights).
- **A fit read off Anton's table needs a factor on the desktop canvas** (0.82 of the frame's size): `HL2_FOOT_FIT` 1.03, where 1 broke a 41-letter `M` run. A run of only Ж, Ш and Щ
  (the fallback face's widest) still breaks inside itself, as the other layout-2 heads' do.
- **The pill's `up` is the arrow's box centre over the label's, plus 0.123 em** (the hero's rule): 4.35 / 3.6 / 2.78, read off the nodes; the 390 value is not the 768 one scaled.

### Headliner · layout 2 · The sweep (2026-12-21; `plans/headliner/layout-2.md`, *The sweep — the record*)

The whole page published from setup card 2 at 1440, 768, 390 and 1920: no fault, no code changed but a comment. What a later pass inherits:

- **A style object's keys must be the same at every width when it also sets their shorthand** (session 13's fault, `notes/testimonials.md`):
  a longhand spread in at one width (`...(cond && { marginTop })`) beside `margin` makes React log *Removing a style property during
  rerender* on the resize that drops it. Name the key at every width (`marginTop: cond ? v : 0`); a key whose value is `undefined` is
  present and does not warn, but React writes `''` for it, at the first paint as on an update, clearing what the shorthand set, so it
  must fall back to what the element draws anyway (`HeadlinerVideo2`'s *View all*, `marginRight` at 390 alone, falls back to a span's 0).
- **To find that fault, replay the resizes with every section scrolled through, and prove the replay on the tree that had it**:
  published 1440 → 1180 → 1024 → 768 → 390 → 360 → 768 → 390 → 1440 → 1920 → 768, then the canvas's device tabs, reading
  `console.error` in the editor and the tab. Section 12's tree logs the error three times; session 13's, Paperback's and Midcentury's
  log none. React's warning is a format string: read its arguments (`m.args()`), not `m.text()`, to see the property.
- **A control focused from script is not `:focus-visible`** after the page has seen a pointer, so a ring check that calls `.focus()` on
  the first control reads no ring. Reach the first control by a real Tab or Shift+Tab.
- **A Tab walk reads a ring on the stop or on one of its three nearest ancestors**, against a snapshot taken before the focus. The
  sections' rings are `.hv-focus` (sand or `#020202` by ground); the bar's links, Book now and *Enquire about a date* take the
  browser's default ring (`outline-style: auto`), on the hero's bar and the pinned bar alike.

## Backline (plans/backline/layout-1.md, 2026-11-24 to 11-25)

The ninth template (`THEMES[8]`, flag `s.backline`; frames from the *Batch 2* file, "Backline Evolved — Claude Design", display **TT2020 Base** (a self-hosted
typewriter face, OFL), labels **Archivo Backline** (Archivo's wdth 75 / wght 700 alias), body Inter). **Layouts 1 and 2 are designed**, each one section at a time (layout 2 by its own pass, *Backline · layout 2* below); layout 1's plan's
*Conventions → Settled in session 0* and *Settled in sections 1–11* hold its record, and this file keeps what a later session touching a Backline section needs.
**QA round 2** (JP-174 … JP-192, 2026-11-27 to 11-30; [`plans/backline/qa-fixes.md`](../plans/backline/qa-fixes.md)) **reopened session 0's call 1 A**: most of the
stub copy the pass had left out is now drawn, each text a field read at layout 1 alone, seeded with the frame's words, uncased, not drawn when emptied. A value
that changes (a ticket's number, the cued track's place) is computed. **Frame defaults act only on seeded content**: track two cued, the lit Solo tab and the
sold-out first gig never apply to an artist's own list (the cue and the gig have their own rules, in notes/media.md and notes/map.md).
The frames bind no variables (each section's only fill is a grain raster), so every colour is sampled from a render, and the file's two ink literals are
`#23240F` (ink) and the scrim's `rgba(35,36,15,·)`.

**Its visual language** (the plan's *Backline's visual language* is the planning read):
- **A torn-paper scrapbook in paper, olive, moss and mustard.** The page is the band colours' order: olive-washed photograph, paper bio,
  dark olive media, paper gallery, dark olive repertoire, moss map, paper pricing, dark olive calendar, paper form, mustard testimonials,
  dark olive footer. The page's own ground (the gutter past 1440) is paper.
- **Every seam is torn**: no straight edge, arc or wave. The tear is drawn by the band **below** (the hero's foot is the one drawn by the
  band above), an 88 px strip in the neighbour's colour with a pale fibre fringe and a soft shadow, both stroked with round joins. The fringe
  is set by the strip's own `ground`: 10 units wide on paper, 11 on mustard, 12 on moss and 13 on olive (the clip shows half), in the frames'
  fibre colour (`#F7F8EF`, `#F2F0D2`, `#EBE9CE`, `#797B5A`) painted opaque as .82 of it over `below`, the band under the tear (each section
  passes `s.bg`; the header's flipped foot, over the photograph, passes ink `#23240F`). **The strip carries the band's grain** (JP-191,
  2026-11-27): `BacklineTear` takes `grain` and `tile` (the band's `u(192)`) and lays a `BacklineGrain` of its ground over its body, cut to
  the contour by a `clip-path` in the box's unit square, at `STRIP_GRAIN` (paper .47, olive .157, moss .123, mustard .172: quieter than the
  band's `GRAIN_OPACITY`, tuned to the frames' strips, sd 3.3 to 4.2). The fibre fringe is a second svg above the layer and stays flat. It is an HTML layer, not an SVG pattern, so the tile stays square where the svg
  stretches to a window wider than 1440, and the olive's CSS invert works in WebKit. **A new tear passes both props**, or it draws flat.
  The bio draws no tear of its own.
- **Grain on every band but the hero**, one tile under `overlay`, drawn at 192 **frame** px (every call passes `size={u(192)}`; the tile is
  one raster px to a frame px) and **inverted on the olive tone**, whose flecks are light in the frames (`GRAIN_OPACITY`: paper .75, olive
  .175, moss .18, mustard .28). It is calibrated to the frames' standard deviation, and carries none of their soft mottle. **The tile's
  strength varies across its own 192 px**, so measure it over many blocks, never over one narrow gutter.
- **Known gaps against the frames** (the plan's *The tear and grain fixes*): the frames' fibres are streaked and fade softly on their inner
  side, where ours are an even band; the strip's tile restarts at the strip's top, so its phase does not meet the band above; the gallery's film
  strip, nearly flat in the frame (sd 0.6), still carries grain (sd 1.7); and the small hand-set card grains (.5 on paper cards, .29 on the
  two dark cards) were not retuned for the frame-size tile. **The tear contours themselves are within 0.75 px** of the frames' own rasters
  (nine seams at 1440; the calendar, form and footer at 768 and 390 too).
- **Turned, taped, ticket-notched cards** under small drop shadows. Turns are a fraction of a degree to 2 degrees. Notches are semicircle
  bites (`blNotchMask` on a turned box, `backlineNotch` on a chip). Everything else is square; only the stamps and the picked day are round.
- **TT2020 Base** (monospaced typewriter, lower-cased by CSS where the frame types it so) for everything set big or long, tracked
  −0.045em; **Archivo Backline** upper-case, tracked +0.06em, for labels, chips, buttons and numbers; Inter for the small print.
- **The typewriter face is two faces** (JP-177, QA round 4, 2026-12-04; [`plans/backline/qa-round-4.md`](../plans/backline/qa-round-4.md)). The font
  ships two sets of vertical metrics that disagree (`hhea` 682 / −155 / 0, read by macOS and iOS; OS/2 typo 547 / −147 / 52 with
  `USE_TYPO_METRICS`, read by Windows and Linux), so a baseline stood 0.0635em higher off a Mac. The frames split the same way by
  width: 1440 sets a typewriter text node on its element's box, 768 and 390 0.0635em above it. So `scripts/tt2020-metrics.mjs` writes
  the face twice into `backline-fonts.css`, each with one set in **both** tables: `TT2020 Base` (682 / −155 / 0) and `TT2020 Base
  Narrow` (619 / −218 / 0: the same content height, glyphs 0.063em higher). `THEMES[8].displayNarrow` is `vm.display` on layout 1 and
  the footer at 768 and 390. The tables are patched because Safari ignores CSS `ascent-override`. **Never write the raise by hand**:
  an offset read off a narrow text node is the node, and the face already stands there; read the element's box. The offsets earlier
  rounds wrote for it are gone (the hero's name and wordmark `lift`, the footer's `nameRise` / `textRise`, the map's `hDy` /
  `dayDy` / 390 caption, the testimonials' `rise`, the repertoire's narrow row paddings, 390 `hDy`, 768 head and narrow encore, the calendar's narrow
  `dayTop`, pricing's narrow blurb paddings).
- **Art** (`backlineArt.jsx`, pure SVG): the tears, the grain, the notch, `BacklineTape`, the two kinds of barcode, `BacklinePin`, the bio's stamp, the
  map's rings and radius stamp, the testimonials' score rings and the media's hand-drawn strike. The calendar's circle and the bio's
  underline are hand marks of the same family. **No art carries a word no field holds.**

**The header** (`BacklineHero`, `EncoreSection.jsx`; own tree, hookless, standing at `HeaderV0`'s head on `s.backline`):
- **Stage pattern**: a `containerType: inline-size` stage inside a root that is an `aspectRatio` box (975.297 / 914.4375 / 880 by 1440 / 768 / 390); `u(v)` is the frame
  px in `cqw`, so desktop is the frame × 0.82 on the 1180 canvas by that alone. `vm.heroH` is 914.44 at 768 and 880 at 390 (`sectionVm`, Backline's header layout 1 only); desktop
  is `975.297 × 0.82 = 799.74`, which the hero computes itself (`WIDE.heroH`, 614, is the other templates'). The photograph, wash, scrim and tear hang off the **root**, not the
  surplus-inset stage, so a published window wider than the frame carries them to its edges (the tear stretches in x there: a desktop contour at the window's width).
- **The picture is four layers, in the frame's order**: the photograph (`<Photo>`, imported whole: the crop editor edits the picture), the **wash** (a `#4C4E29` layer,
  `mix-blend-mode: color`, opacity .55: the frame's `blend-color`), the **scrim** (the frame's two gradients: ink at .82 / .25 / .55 across, .9 up the foot to 55 %), then the tear. The wash and
  the scrim are `pointer-events: none` (the photo probe's "a scrim lets the click through"). Rendered against the frames' pictures the three widths agree to 1 level everywhere
  the LP ticket and the polaroid (neither drawn until 2026-11-27, below) are not.
- **The tear** is `BacklineTear` (`tear="head"`, `flip`, the bio's paper `s.onScheme[1].bg`, `ground="paper"`, `below` ink), 88 tall and 1 px past the foot as the frame stands it. **The narrow tears are
  the desktop contour cropped from the left at 1:1, not squeezed** (correlation 1.000 / 0.995 against the first 768 / 390 columns; squeezed it is about 0): a narrow hero draws the svg `u(1440)` wide and lets the
  root clip it. A section after this one that draws a tear does the same.
- **The bar** (QA round 3, JP-193 · JP-194, user calls 2026-11-30; frames 1:5549 · 1:17371 · 1:18704) is the template's exception to the header-nav rule, at **layout 1 alone**: the name's **wordmark** on the left; at desktop the artist's **links inline** and Book Now on the right, no button; at 768 and 390 Book Now and the **menu button on the right** (46 box flush with the right gutter, 15.44 after the pill). **At 390 the frame draws no Book Now; we keep it**, the hero's only booking control. Layouts 2–4 keep `NavBar`.
  - **The wordmark** (`BacklineWordmark`) is the header's Title again, not a field: lower-case TT2020 at **30 / 27 / 25** frame px (read off the frames' text nodes: 165.67, 149.09 and 138.06 wide are each 11 cells of 0.502 em; the plan's "48, tracked −2.16" was wrong), tracked −0.045em, cream, with the h1's drawn dot (`BacklineDot`, one component for both: olive at 1440, mustard at 768 and 390) in the narrow face at 768 and 390 (JP-177). It prints exactly the name, so a canvas click opens Title (`inline-probe`: hit), and the panel's focus box still takes the h1, the larger type. It clips (`overflow: hidden`, with 0.045em of right padding for the dot's cell) only as a safety for a name in a face the sum does not know.
  - **The links** are `s.navLinks` through `navHref()` in both nav modes, Archivo Backline 14 +.06em upper-case cream, 12 of padding above and below (the frame's 39 box). The frame draws six; the seeded page has **nine**, in the builder's labels (JP-033).
  - **The fit** is `backlineNavFit` (`data.js`, frame px, so one sum holds at every canvas and window width), handed over as **`vm.blNav`** `{ inline, links, centre, gap, pillGap, mark: { size, text, cut } }`, a key of its own because the other layouts' blocks test whether `navEms` / `navNameEms` are set. The wordmark is monospaced, so its width is exact; the links and the pill's label are summed off `ARCHIVO_BL_EM` (capitals, no kerning, +1 %). At desktop, in order: the frame's spacing (gap 32 text to text, 32 clear of the wordmark and the pill); both tighten together, to **18 and 24**; the wordmark shrinks, to a floor of **18**; else no links and the menu button right of Book Now. Links are **centred on the page** (a `1fr auto 1fr` grid) when both sides leave room, else in the free space. That is the plan's rule, not the frame's: `1:5549` centres its six in the free space (277.8 each side), 27 right of the page's centre. With nine seeded links: at the frame's spacing, centred; a name of up to about **42 characters** keeps them inline.
  - **Without links** (768, 390 and the fallback) the wordmark keeps its size while it fits (16 clear of the pill), shrinks to a floor of **16** (18 in the desktop fallback, where even 67 characters fit at 30), then is cut in the vm to a stem and `…`, and the dot goes. At the 67 cap: 768 shows about 63 characters, 390 about 17. A cut keeps **at least four printing characters** (spaces don't count: the canvas click and the focus box match a cut name by that stem); if a pill label is so wide that four don't fit at the floor, the stem sets smaller still. **The name yields, never the pill** (worst case, sixteen `W`s at 390: `Kai M…` at 10.9; *Book a Free Call* leaves the seed whole at 18.6).
  - **A page with no nav section** draws no links and no button at desktop; 768 and 390 keep the button, as before.
  - **The open menu** (`MenuPanel`): olive ground, the links in TT2020 lower-case at 1.7 × `bodyLg` (no frame draws it), at the bar's gutter. At layout 1 its top row is `BacklineMenuRow`, **Book Now and the X on the right**, where the pill and the button stood (measured equal at 768 and 390), with no wordmark. Every other layout and template keeps X left, pill right (105 open menus compared against `c6c61e1`, no difference).
- **The name** is one run in TT2020 at 201.6 / 125 / 61 frame px, lh 0.82, tracked −0.045em, **lower-cased by CSS** (call 4: a stored `Kai Mercer` renders `kai mercer`), cream (`s.tx`), anchored at the foot (the chip row's foot
  stands 136 / 109 / 82 above the hero's; name → chips 18). **At 768 and 390 the name stands 0.0635em above its box**, as every typewriter line does there: the narrow face does it (above; JP-177), and the name carries no offset of its own. Ink tops on macOS read 649.96 at 1440 and about 663 / 671 at 768 / 390, against the frames’ 651 / 663 / 671. It fits by the header-fit machinery: `TITLE_SITES.Backline` and `ttEms` (monospaced: 0.547 − 0.045 = **0.502 em a character, no table**),
  the last word carrying the dot's cell, so a long name wraps between words, grows upward and sets down to the half-size floor. **The dot is not text**: an inline-block of the face's advance with a 0.134 em
  disc on the baseline (`radial-gradient`), inside a `nowrap` span with the last word, so a wrap never strands it and the title slot's copy is exactly the name. Its colour is the frames': **olive `#4C4E29` at 1440, mustard `#D4BE1E` at 768 and 390**
  (the 1440 master binds `sem/tag/7/bg`, the narrow ones a literal).
- **The six chips** take `s.onScheme[2].chips[6, 1, 2, 3, 5]` (ink / mustard / moss / `#363719` / beige, with `tagFg`) and a dashed cream outline for the sixth: 26 tall, 10 padding, Archivo Backline 12 +.06em, the **ticket notch**
  (`backlineNotch`, `backlineArt.jsx`: four radial gradients, a 5 px bite out of each corner, any width). Scheme 2's seat 3 was inferred `#2F3019` and is now the sampled `#363719`.
- **The release ticket** (`BacklineTicket`; frames 1:5576 · 1:17387 · 1:18718; call 2 **reopened 2026-11-27** after QA reported it missing: its option B is built, and `LP` and the number are fields too, user calls). Six header
  fields read at Backline's layout 1 alone (`in: { Backline: [0], '*': [] }`), seeded from `RELEASE_BACKLINE`: `releaseKicker`, `releaseTitle`, `releaseEdition` (the olive second run; two fields, so nothing splits a string),
  `releaseFoot`, `releaseFormat`, `releaseNo`, plus `showRelease` (Show / Hide: the seed announces a release, so an artist with none switches it off in one click). `vm.release` is `null` when hidden or when all six are empty; an
  emptied line drops. **It leads the bottom-anchored column** rather than standing at a fixed top: its foot is `ticket.gap` (114 / 114 / 125) over the name's box, which is the polaroid's 96 row, the 18 under it and 0 / 0 / 11 between, so the seed lands on the
  frame's spot (338 at 1440, 366.94 narrow) and a longer name or more chips push it up instead of running under it, so `TITLE_SITES` and the name's cap of 67 did not move.
  Right gutter at 1440, left gutter narrow. A cream card turned +4 (`BL_TICKET`, `blNotchMask(u(12))`, paper grain at .35, the media card's two drop shadows), 460 / 460 / 342 wide and **176 tall at least** (a long title
  adds a line and the card grows); a 112 stub with the format, `BacklineBarcode` (`dot`) and the number. **The tape does not turn with the card** (the frames set it beside the card's node): `BacklineTape` at 96 is the frame's own
  polygon, at −6 to the page. No link and no live behaviour. Caps (`limits.mjs header --themes=8 --designs=0 --upright --extra-lines=releaseTitle`): 26 / 25 / 11 / 26 / **8** / 19; the format's probe reads 11, where `CASSETTE LP`
  touches the stub's edge. `reach.mjs 8` (2026-11-27): the seven new fields move the header's layout 1 alone. It, and a digest
  against `main`, also report "layout 5" (`arch` 4) moving: Backline has four header designs, so `arch` 4 folds onto design 0. The digest (every template's header, and every Backline section, 306 renders)
  differs nowhere else.
- **The next-stop line** (JP-175, call 1 A reopened, 2026-11-27): the header field `nextStop` (`NEXT_STOP_BACKLINE`, layout 1 alone, uncased, cap 45), `vm.nextStop`, under the bar at y 108 at all three widths: `BacklinePin` (`backlineArt.jsx`, the frame's 11 × 14 drop with its near-black eye) 8 before Archivo Backline 13 / 14.95 +.06em. It is outside the foot-anchored column and as wide as its words, so the photograph beside it still takes a click. Emptied, neither the words nor the pin is drawn. **It is the artist's own words and does not read the events map.**
- **The polaroid and its two lines** (JP-176, 2026-11-27; `BacklineFace`; frames 1:5625 · 1:17436 · 1:18768): the header's `avatar` in an 84 × 96 `BL_CARD` card with a 6 keyline (the frame's keyline samples at that colour to the level), turned **CSS −4deg**, with the two shadows of the frame's node (`0 14 26 −16` at .55 and `0 1 1` at .18, both ink); 16 to its right the `kicker` over the `location`, Archivo Backline 14 / 17.5 +.06em, **a node each** so each is edited by its own text, each dropped when emptied. A removed photograph keeps the card with the initials in it, so the slot can still be filled. **The slot states the card's ink and a ground of it at .1**: `Photo`'s own placeholder is `s.soft` with `s.muted` type, both the dark ground's tints, which vanish on the near-white card (found by looking at the emptied slot after the probes had all passed: `photo-probe` reads which keys a write lands on, not what the slot then draws). The frame's 16 % overlay on the photograph is not carried. Both lines are the artist's shared role and town (the bio, form, calendar and map print them too) and **this is the one layout 1 or 4 of any template that still prints them** (the header-nav removal). Caps 31 each (390 binds, one line each). Every box lands within 0.1 px of the frames' at all three widths.
- **Worst case, every header field at its cap at once** (2026-11-27, three prose samples and a wide-letter one): the ticket's turned top (tape included) never rises above y 199.6 / 209.1 / 206.8, against the next-stop line's foot at 123 (137.9 where wide letters wrap it at 390), and a title alone never brings them together up to 80 characters. `limits.mjs` cannot see this (it reads the probed text's own overlaps, not the ticket's).
- **Not drawn**: no seal, no grain over the
  photograph (the frame's grain is under it and covered). The chips' labels are the seeded `TAG_LABELS`, which are the frame's six words, capitals aside.
- Picker: `TemplatePreview` passes `fit` for Backline too (user call, 2026-11-24, "Fit, Backline only"), since a 799.74-tall hero outgrows the 1180 × 614 card.
- Data (section 1, 2026-11-24): the header's eight `in` rows were Headliner copies and are re-measured (`reach.mjs 8`): `badgeMode` and `badgeText` read design 3 alone (layout 1 draws no seal), `cardLine` gains `Backline: [2]`, `avatar` had `in: { Backline: [1, 2, 3] }` (gone since JP-176: every layout reads it, and `kicker` and `location` gained `Backline: [0]`), the rest held. Caps: title `[67, 80, 80, 80]`, tags and button as the `'*'` rows. `INLINE_OFF`: `Backline.0.header.cta1` (the kicker and location rows went with JP-176) (the canvas's hover toolbar covers the pill's words at the desktop canvas; per design, so tablet loses it too). **A hero that prints copy in the top-right 110 × 50 px of its section is under that toolbar at the desktop canvas.** At the other corner, the selected section's *Header · editing* tag covers the top of the wordmark's first letters; a click below it still opens Title.
- Scheme 2's seat 3 (`tags`) is the sampled `#363719`; `ttEms` and `TITLE_SITES.Backline` are in `data.js`; `backlineNotch` (a ticket-notched chip) is in `backlineArt.jsx` and `BacklinePill` (the template's one button) in `EncoreSection.jsx`.

**The section eyebrows** (`BacklineEyebrow`, JP-196, QA round 3, 2026-11-30; `plans/backline/qa-round-3.md`, Sessions 2a and 2b). `NN ┈┈ WORDS` over a section's head, layout 1 alone, in seven sections: bio, media, gallery, repertoire, map, pricing and calendar.
- **One table, `EYEBROWS`** (`data.js`): a category's field key, the frame's own number and the seed (Lattice's rows share the table: *Lattice*, above). The count takes the categories in this table alone, so a section that joins or leaves the eyebrows joins or leaves it here.
- **The number is computed.** `eyebrowNo(sections, at, themeName)` is one more than the sections above `at` that draw an eyebrow (in the table, `designOf` 0, stored words not trimming to empty; an absent key is the seed). It does not ask whether section `at` draws one, so the layout picker can number a layout the section is not on. The seeded page reads 01 to 07, the frames' own numbers.
- **`sectionVm({ secNo })`** carries it, and `vm.secEyebrow` is `{ no, text }` or `null` (words trimmed; emptied, the number and rule go too). **Not `vm.eyebrow`**, a type-ramp size. Callers: the canvas, `PublishedPage` (so Preview) and the edit panel's `LayoutPicker` pass the page's count; the harness takes `&no=`. **A caller with no page prints the frame's own number** (the add composer's thumbnails, a section not on the page yet; the harness without `&no=`). `TemplatePreview` and `HeaderChoices` render the header alone and pass nothing.
- **The component** takes `u` and `ink`: 13 capitals in `s.label` (Archivo Backline), a 28 rule dashed 2 on 1 off, 12 gaps, a 14.94 line. `ink` defaults to `s.text3`, which is the frames' colour on paper (`#6F630A`) and on the dark olive (`#C7C59F`). **The map's frames draw it in ink (`#23240F`), where its Scheme 3 `s.text3` is the olive**, so the map passes `ink={s.text1}`.
- **The number is 13, but 12 on the map at all three widths and on pricing at 390** (`BacklineEyebrow`'s `num`), as the frames' text nodes say. At 4x the 13 digits ink 12.25 x 9.25 (gallery and repertoire at 390, pricing at 768) and the 12 ones 11.25–11.5 x 8.5 (map at 390 and 1440, pricing at 390). The frames' number box is about 12.88 at either size, so 13 takes a -0.93 right margin and 12 takes none, and their ink sits 0.5 (number) and 1 (words) lower in the line than Blink's, hence two `top`s (Blink snaps the 12's the same, so it has no nudge of its own). Rules and words land within 0.1 px of the frames, across and down, at all three widths. Two rows differ down the page: the calendar's by up to 0.25, and the repertoire's, whose card is centred in its box, so it sits where its songs put the head.
- **Where the four later seats are.** Each stands where the frame's head padding stood, so emptying moves nothing: the repertoire's in a fixed 30.94 / 22.44 / 30.94, in the head's left column; the map's 30.94 over the head's box (18.98 further down at 768, as its frame has it); pricing's a 30.94 minimum, no wider than the head's measure; the calendar's in its 44.94 minimum, below the month card at 768 and 390. They are in flow and width-capped, so a short or emptied head can't leave the words under the repertoire's search box or pricing's tabs. **The repertoire's is a fixed height**: at 768 the second line that wide letters take at the cap hangs 7.4 into the gap over the count's ink.
- **The words are a field's, the number markup**, a span apiece, so the canvas edits the words alone and no `INLINE_PART` / `INLINE_LINES` row is needed.
- **The number is `data-markup`, a third inert text mark** (2026-11-30), because text can't tell it from a field. The map's `05` is also what a gig on the 5th prints: unmarked, a click on the number opened that gig's day, and **with two such gigs neither day cell opened anything**. `isMarkup` in `EncoreBuilder.jsx` drops the node from the canvas click (`from`), from the peer list (`minimalPeers`) and from the panel's focus box (`findFieldNode`). It is dropped after the minimal-match step, so the row round it never stands in as a peer. **A composed seed (the bio's) takes the name as typed** (`typedName`, before `clampIdentity`), as `fieldSeed` does, or a clamp could change the initials and kill the canvas click.
- **Long words wrap** beside the rule, the number and rule staying on the first line. Each section's cap keeps them to the lines that move nothing, with one accepted exception (user call, 2026-12-01): at 390, `media.eyebrow` (26) and `gallery.kicker` (39) typed in wide capitals can take a second line, and the section grows by about 15. Nothing is cut or covered, and ordinary mixed-case words stay on one line.

**The labels beside two eyebrows** (JP-197 · JP-198, 2026-12-01): the bio's reference chip (`BacklineRefChip`: `refNo`, `refNote`; notes/bio.md) and the media's counter `5 / 5 FEATURED` (`countLabel`; notes/media.md). Both are out of flow, so no root height moves. The chip's texts are the artist's own and its number is not renumbered with the page. The counter's numbers are computed from the tracks drawn and marked `data-markup`, and `EncoreBuilder.jsx` reads a node whose own text is a part slot's copy beside a markup child as that slot's, on the canvas and for the panel's focus box.

**The bio** (`BacklineBio`, `EncoreSection.jsx`; own tree, the head of `Bio` on `s.v0 && s.backline`, after Headliner's line; 2026-11-24, `plans/backline/layout-1.md` *Settled in section 2*):
- **Stage pattern** as the hero's: a `containerType: inline-size` root (`overflow: hidden`), `BACKLINE_BIO` the frame's numbers, `u(v)` in `cqw`, the vertical insets in a child, `vm.pad = '0px <surplus>'` (one line in `EncoreBuilder.jsx`).
  Desktop is a flex row in the frame's own px (112 top and foot, 48.96 in, three 426.016 columns 32 apart: the stamp's seat, the polaroid, the copy); 768 and 390 stack the polaroid (426 centred /
  342 at 24, 84.94 / 141 down) over a lower block (73.62 / 32 below it, 716 / 342 wide). Measured against the frames' own boxes at all three widths: the photograph, both tapes, the statement's
  rotated box, the lead's top, the rule, the About label and paragraph and the underline's x-extent land within 0.1 px; the section is 823.96 tall at 1440 against 824.
- **The polaroid** is one card, `#F1F2E5` (`BL_CARD`: the mean of the frame's 427 x 601 paper raster, sampled; `sem/box/1` is 4 levels paler), turned **CSS +2deg** (Figma's -2), with the frame's two shadows and the photograph
  inset 12 (`<Photo>`, so `data-photo` and the crop editor see it; the frames' `blend-overlay` texture at 16 % is not drawn, grain being art). Two **tape strips** (`BacklineTape`, `backlineArt.jsx`: the frames' 120 x 32
  torn-end polygon, `sem/box/3` at 80 %) sit at the card's top centre (CSS -4deg) and at 30 in from its right and 56 up from its foot (CSS +68deg): the same two places at all three widths.
- **The statement** (`heading`) is TT2020 124 / 77 / 50, lh .86, -0.045em, **lower-cased by CSS**, right-aligned and **turned -90deg about its top-right corner** (`transform-origin: 100% 0`, `right: calc(100% - x0)`), so its ends meet the
  polaroid's top edge and a longer heading grows to the right; the box is `min(600u, max(4.6em, <widest word>em))` and the size `min(frame, 600u / <widest word>em)` with `vm.titleWordEms` = `ttEms` of the widest word, so the seed
  breaks after *the* at every width and a long word shrinks to the polaroid's height (monospaced: a character count). `x0` is -113.13 / -32.22 / -19 and `y0` 0 / 0 / 2.18 (the 390 master's box starts 2.18 down). **A heading's final `.` is a
  coloured text span** (`s.text3`, the olive), not art as the hero's dot is, because the frame types it; a heading without one prints none.
- **The stamp** (`BacklineStamp`, `backlineArt.jsx`: two rings 4.37 and 1.90 thick, the olive `s.text3`, the whole turned CSS -14deg) is the badge: `badgeMode` Visible or Hidden (`badgeOptsFor` offers those two for Backline's bio, as for Lattice's: a stamp does not turn).
  **Its words are the bio's own fields** (JP-178, 2026-11-28; until then the ring printed the artist's name twice and the middle was bare): `stampLead` (*Manchester*) and `stampTail` (*DJ · Selector*) in upper case on the ring, Archivo Bold 14 on a baseline 57.7 out, each set evenly (`textLength`) on its own arc (`STAMP_ARCS`, clockwise from the top: -85 to 21 and 49 to 166, read off the frame's letters, which land within 1.4 degrees), the stars at 36 and 180; a word shorter than its arc is set at its natural width, stretched at most 35 %, and centred. `stampNote` (*est. 21*) is level in the middle in Inter 12, as typed, with 72 of the 160 viewBox as its room. An emptied word is not drawn; the rings and stars stay. Each `<text>` and `<textPath>` carries `data-fit`, its room, which **only `limits.mjs` reads**: `textLength` squeezes an over-long word onto its arc, so no box ever overruns, and the probe's `fit` test compares the width the word would take unsqueezed. **The root bleeds through the published surplus** (`margin: 0 -surplus`, `padding: 0 surplus`), so the grain reaches a wide window's edges. It stands in the left column at 1440
  (0, 213.47) and over the polaroid's foot-right corner at 768 and 390, where the 390 master clips it at the section's edge (as drawn). Caps 11 / 13 / 12; `IDENTITY_CHARS.bio.seal` no longer caps the name at layout 1.
- **The lead** (`para1`) is TT2020 38 / 34 / 31, lh 1.05, -0.045em; the frame's **hand-drawn underline** (`vm.bioMark`, split in `sectionVm`) stands under **the last two words before the lead's first spaced dash** (`reading rooms` in the seed's
  *…of reading rooms — house…*), in a `nowrap` inline-block carrying the svg (0.26em wider than the words, 0.22em tall, 1.73 / 2.96 / 1.93 frame px above the line's foot); a lead with no spaced dash, fewer than two words before it, or a pair over 21 characters (it would outrun the 390 column, `nowrap`), draws none.
- **About** is a dashed rule (`rgba(35,36,15,.22)`), `About` (Archivo Backline 13, olive: a literal as at every template), `para2` (TT2020 17 / 25.5, -0.02em, 342 wide at 768) and the ink `BacklinePill` with the arrow, `bioCta` seeded *Full bio*
  (`FIELDS.bio.cta` read at layouts 1 and 2 for Backline as for Paperback; `BIO_CTA_PAPERBACK` is the seed). `FIELDS.bio.para2` is read at layout 1 for Backline too. **The 768 master clips the button** (the container is 1345 tall in a 1066 section);
  it is drawn, the foot below it 70.8 as at 390, so the tablet bio is taller than the frame's.
- **Drawn since QA round 3:** `01 ┈┈ KM BIO` (JP-196) and the reference chip `001` · `STRUCTURE · BIO_01` (JP-197), both above; **no tear** (the frame's bio holds none: the torn foot of the hero is the hero's, and the media's torn head is the media's).
- Data: `reach.mjs 8` over the bio held every `in` row (layout 1 reads `cta` and `badgeMode`; the kicker and location, as Headliner's, are not drawn at layout 1: `IDENTITY_READS.bio` `Backline: [1, 2, 3]` / `[1, 2]`). Caps (`limits.mjs bio --themes=8 --designs=0`, `--check` 0 failing, `--seeds` 0 over): `heading` 17 at all
  three widths (an eighteenth letter sets a third line), `IDENTITY_CHARS.bio.seal` 11 (retired by JP-178, above), `para1` 390 and `para2` 340 open at 400, `cta` the seed-times-two rule's 16. Layouts 3 and 4 of the heading and the seal are Pop's numbers written out. No `INLINE_OFF` or `PHOTO_OFF` row then (three `INLINE_OFF` rows since JP-178, the stamp's words):
  `inline-probe` 4 slots hit at 1440 and 768, 0 WRONG; `photo-probe` `--check`, `--blank`, `--drop` PASS; `focus-probe --prime --check` PASS.

**The media** (`BacklineMedia`, `EncoreSection.jsx`; own tree, the head of `Media`'s dispatch on `s.v0 && s.backline`, after the hooks and the seam; notes/media.md *Backline · layout 1* holds the record). The stage is the bio's: `BACKLINE_MEDIA` (frame px at all three widths, `u(v)` in `cqw`, `vm.pad = '0px <surplus>'`). A dark olive band (Scheme 2) with `BacklineTear tear="media"` in the bio's paper and the olive grain; the head in TT2020 with its last two words mustard; five dashed-rule rows with turned polaroid covers, the cued row lit and struck through by the frame's hand-drawn stroke (`BacklineStrike`); an outlined `BacklinePill` for Soundcloud; and a **turned, taped, ticket-notched player card** (`#E0DFC2`, four 12 px bites cut by a CSS mask, `BacklineTape`, a `BacklineBarcode`). **The kit gains `BacklineBarcode` and `BacklineStrike`** (`backlineArt.jsx`); `backlineNotch` was a chip's notch and the card's is a mask, because the card must show the band through its bites. `BACKLINE_COVER` is seeded as track two's art, the track the player rests on (JP-180). The ticket's four words are fields, with the cued track's number after the side label, and the progress line has a faint full-length rail (JP-179).

**The gallery** (`BacklineGallery`, `EncoreSection.jsx`; own tree, dispatched in `Gallery`'s `if (s.v0)` after the seam, ahead of Paperback's line; notes/gallery.md *Backline · layout 1* holds the record; 2026-11-24). The stage is the bio's and media's: `BACKLINE_GALLERY` (frame px at all three widths, `u(v)` in `cqw`, `vm.pad = '0px <surplus>'`). A paper band (Scheme 1) under `BacklineTear tear="gallery"` in the media's olive; the head in TT2020 with its last word olive; **four ticket rows** (each turned a fraction of a degree, a two-digit index at the right: the open one an ink bar with a cream label, its corners bitten by a `blNotchMask(u(10))` mask that is its alone; the others the frame's inset dashed outline, `blRowDash`, JP-181); an outlined back link and a **turned `Contact sheet` stamp** (the credit line's seat: `railLabel`, seeded for Backline's layout 1); a **taped paper card** turned -1.2 degrees round the viewer, a paper and an olive 46 square at its foot-right; and a **dark film strip** turned +0.6 holding the seven thumbnails. No new art: the kit's `BacklineTear`, `BacklineGrain`, `BacklineTape` and `blNotchMask` cover it. **The viewer is the seed's slot two** (`BACKLINE_PHOTOS.gallery[1]` is `backlineViewer`; `backline-shot-2.jpg` is removed), the canvas opens on it and rings no tile. `GALLERY_HEADING_BACKLINE` (`See us in action.`, with the frame's full stop) and `GALLERY_RAIL_LABEL_BACKLINE` (`Contact sheet`) are the layout-1 seeds, in `sectionVm` and `fieldSeed`. Data: `reach.mjs 8` over the gallery held every `in` row; caps `heading` 17, `kicker` 41, `railLabel` 40, `sourceLabel` 18 (`backLabel` the shared 34).

**The repertoire** (`BacklineRepertoire`, `EncoreSection.jsx`; own tree, dispatched in `Repertoire`'s shared-seam block after `g` is built, ahead of Headliner's line; notes/repertoire.md *Backline · layout 1* holds the record; 2026-11-24). The stage is the bio's: `BACKLINE_REP` (frame px at all three widths, `u(v)` in `cqw`, `vm.pad = '0px <surplus>'`). A dark olive band (Scheme 2) under a **fifth traced tear** (`BACKLINE_TEARS.repertoire`, in the gallery's paper): **the head's, the media's and the repertoire's masters are windows of one longer torn strip** (`rep[x] = head[x - 148]`, `media[x] = head[x + 498]`; the gallery's and the form's match nothing), found by the section-1 correlation test, so a later section runs the test against all five before tracing. The count in TT2020 (`240 ` cream, `songs.` moss at 1440 and mustard narrow), a dashed search whose underline is the frame's 2-on-1-off gradient, four 42-tall square chips, a **turned (-0.5 degrees), taped `BL_TICKET` setlist card** of twelve dashed-rule rows (two columns of six at 1440 and 768, **one column of twelve at 390**) and a square 44 pager that draws only past twelve songs. **Four seam conditions name Backline** (`perPage` 12, two columns at 768, `pageWindow`'s keep-4, the dispatch). `repCountWord(themeName, design)` (`data.js`) is the count's word (`songs.` for Backline layout 1, `songs` for Paperback, `Songs`), read by `vm.title` and `fieldSeed`; `vm.songs[].ems` / `.aems` carry TT2020's monospaced advances for the row fit (a single word steps down a size, a phrase wraps). Caps `heading` 13, `songs.title` 18, `songs.artist` 20, tags 3 x 18. The card's setlist head, its `SIDE A / SIDE B` stamp and the `encore:` foot are three fields since JP-182 (call 1 A reopened, 2026-11-28).

**The map** (`BacklineMap`, `EncoreSection.jsx`; own tree, dispatched in `EventsMap`'s `if (s.limeTree)` after the seam, ahead of Headliner's line; notes/map.md *Backline · layout 1* holds the record; 2026-11-24): a moss band (Scheme 3) under a torn
dark-olive head, the town in TT2020 (`manchester.`, ink), the round `120 mile radius` stamp (`BacklineRadiusStamp`), a taped paper square holding the rings art (`BacklineRings`, no real map) with its foot, `UPCOMING GIGS`, five notched
turned tickets by the gig's place in the whole list and a square pager. The stamp's second arc, the `mcr` label by the dot and a sold-out gig's turned stamp are fields (JP-183, JP-184, 2026-11-29; call 1 A reopened). The tear is `composeTear(BACKLINE_TEARS.form, 249, TEAR_MAP_TAIL)`: the form's contour shifted 249 plus a traced 1.5 KB tail.

**The pricing** (`BacklinePricing`, `EncoreSection.jsx`; own tree, dispatched in `Pricing()` after the seam, ahead of Headliner's line; notes/pricing.md *Backline · layout 1* holds the record; 2026-11-25): a paper band under a torn moss head, a three-line TT2020 head with its last
two words olive, hairline Solo / Trio / Band boxes (Solo lit at rest only while every package carries its tag, JP-186), and three notched, turned ticket cards (dark olive, mustard, moss by the package's place in the whole list; the middle one taped), each with its `Admit one · <name>` and `No. 001` top row (JP-185, 2026-11-28), price, blurb, cross-led feature rows, Book pill and barcode
(`BacklinePriceBars`). **The tear is a seventh contour, `BACKLINE_TEARS.pricing`, traced whole** (778 points, 7.2 KB): its master matches none of the six, aligned or shifted over ±1500 (best correlation 0.72-0.82, where a true window reads 0.99 or better). Its bias was
set on a render against the master's alpha edge (-0.2 px; mean offset -0.05, rms 0.9).

**The calendar** (`BacklineCalendar`, `EncoreSection.jsx`; own tree, dispatched in `Calendar()`'s own-tree line after the seam; notes/calendar.md *Backline · layout 1* holds the record; 2026-11-25): a dark olive band under a torn paper head, a taped paper month with the pick in a hand-drawn olive circle,
the head (cream to the first comma, mustard after), a notched ticket for the picked day with the town, the media's barcode, five word fields, a number computed from the day and the turned `Pencilled in` stamp over it (JP-187), and a dashed rule over the terminal line and Continue. **The tear is no new path**: `BACKLINE_TEARS.calendar = rotateTear(BACKLINE_TEARS.repertoire, 250)` (r 0.998 over all 1,440 columns,
the ones that wrap included). On a render (`out` against the master's screenshot, the first row darker than luma 140 in each column) the edge reads 0.36 / 0.59 / 0.68 px lower than the master's at 1440 / 768 / 390, where the raster against the path reads 0.04; nothing was traced, so no bias was applied. **So the strips are 1440-periodic: test a new master against every contour at every shift modulo 1440**, not only over the overlap a plain window leaves. On this master the torn edge's fibres read about 215 against a 233 body (the kit's fringe, then about 250, was corrected after the sweep: the plan's *The tear and grain fixes*).

**The form** (`BacklineForm`, `EncoreSection.jsx`; own tree, dispatched in `EnquiryForm` after the seam, ahead of Headliner's line; notes/form.md *Backline · layout 1* holds the record; 2026-11-25): paper (Scheme 1: no `form` row) under the calendar's olive torn with `tear="form"` (the key matches this master, r .996-.997; its edge reads about 2 frame px lower than the master's on a render, no bias applied),
two abutting cards turned apart (-0.6 and +0.4 degrees), a dark olive panel (`BL_PRICE_DARK`, grain .29) beside the taped `BL_TICKET` paper form. **On a Scheme 1 section `s.text1` is ink**: cream type on a nested dark card there reads `s.onScheme[1].box1` (the calendar, on Scheme 2, reads `s.text1` as cream). No new art. **`BacklinePill` is one `nowrap` line**: a caller whose label the artist types at length lets it grow (`height: auto`, `minHeight`, `whiteSpace: normal`), and walks it, since `limits.mjs` does not see the arrow.

**The testimonials** (`BacklineTestimonials`, `EncoreSection.jsx`; own tree, dispatched in `Testimonials` after the seam, ahead of Headliner's line; notes/testimonials.md *Backline · layout 1* holds the record; 2026-11-25): a mustard band (Scheme 4) under a torn paper head
(`BACKLINE_TEARS.testimonials`, the repertoire's contour rotated 895), one taped `BL_TICKET` card turned -1 degree (the date line, a lower-case TT2020 quote with its last two words olive, two notched pills, a round olive stamp printing `rating` out of 5 inside two phrases, JP-188) and two squares paging it. **The kit gains `BacklineScoreRings`** (two rings and two stars, `data-underprint`, which `limits.mjs` reads as a print under the copy; the phrases round them, JP-188, are text and not underprint). **Cut a notch on a turned box with `blNotchMask`, not `backlineNotch`**: the four-tile background shows a hairline once turned. **A text under a transparent box is not clickable on the canvas** (`inlineFieldAt` returns when the clicked element has no slot in or above it), so a field painted under other copy takes its own layer on top.

**The footer** (`BacklineFooter`, `EncoreSection.jsx`; own tree, an early return at the head of `Footer`, ahead of Headliner's line, since `Footer` owns no hook (the block itself holds the guest list's state, JP-190); notes/footer.md *Backline · layout 1* holds the record; 2026-11-25, JP-189 and JP-190 2026-11-30): a dark olive band (Scheme 2) under a torn mustard head,
the lower-cased TT2020 name with a mustard full stop, the tagline, the two derived link columns and Social under mustard heads, the guest list (or, with no enquiry address or no sign-up label, the Book pill) in a cream `BacklinePill` allowed to grow, a dashed rule and the small print. No seal or photograph. On this seat `s.tx` is the cream and `s.box1` is olive.
**`BACKLINE_TEARS` has ten keys**: `footer` is the tenth, traced from its own master (no window of the other nine matches it) and raised 0.5 px on a render. This closes layout 1: all eleven sections are Backline's own blocks.

### Backline · layout 2 (plans/backline/layout-2.md, 2026-12-22 to 12-23)

The fourth layout-2 pass on a Batch 2 template, on Headliner's keys. Frames *Layout 2 · Backline Evolved* (`208:50595` / `208:49536` / `208:57764`),
the bands binding nothing. The blocks below are one a section, then the proofs and the sweep; each section's own record is its `notes/<section>.md`,
*Backline · layout 2*.

- **Twelve own trees** on `s.v1 && s.backline`: `BacklineHero2`, `BacklineBio2`, `BacklineMedia2`, `BacklineVideo2`, `BacklineRepertoire2`,
  `BacklineGallery2`, `BacklinePricing2`, `BacklineCalendar2`, `BacklineMap2`, `BacklineForm2`, `BacklineTestimonials2`, `BacklineFooter2`, with
  `BL2_<CAT>` frame tables and layout 1's stage pattern (`BL2_STAGES` arms `vm.pad = '0px <surplus>'`; the hero's root bleeds, its stage a child).
- **Headliner's layout-2 keys, widened**: an `in` and `chars` row a field, a `COPY2` row a category, and `Backline.1.*` ledger rows.
- **Seats** (`SCHEMES_OF.Backline[1]`): header, repertoire and pricing 7 (khaki), bio and form 2 (olive), media, gallery, map and footer 6 (dark
  olive), video and calendar 9 (pale), testimonials 5 (cream).
- **Seams**: every section but the header opens with `BacklineSeam` in `vm.seamAbove`, its paper `vm.seamGround`; none where the ground above is the
  section's own. Five contours, chosen by the ground above, each section starting the strip at its own point; .75 and .5455 scale at 768 and 390.
- **The look**: turned, taped, white-rimmed photographs, dashed `2 1` rules drawn in svg, mustard ring stamps (each section's words its own), square ink
  buttons (`BacklinePill2`), a pencil ring, a drawn map. The glyphs TT2020 and the served Archivo lack are drawn (`BacklineGlyph`, `BacklineStars`).
- **The face is the wide TT2020 at every width**; `displayNarrow` is layout 1's alone.
- **Unspaced scripts wrap at full size**: `vm.titleWordEms`, `vm.formPriceEms`, `vm.quotes[].wordEms`, `vm.footerWordEms` and `vm.footerNameEms` all count
  `unbrokenRuns` (user call, the sweep, 2026-12-23).
- **The bar** is `BacklineBar2` (`vm.bl2Nav`), the pinned bar's too (`PIN_AFTER_BL2`); **the footer** is the second design, *Statement*.
- **Photography**: nine `backline2-*` files (450,242 bytes raw) beside layout 1's sixteen; `photos/` is 142 files.

### Backline · layout 2 · The header (section 1, 2026-12-22; `plans/backline/layout-2.md`)

- **`BacklineHero2` / `BL2_HERO`, an own tree**, hookless, picked by `HeaderRoot` on `s.v1 && s.backline`. Frames `208:50597` / `208:49538` / `208:57766`
  (1440 × 900, 768 × 1024.04, 390 × 843.78). A khaki band (Scheme 7) with its grain and **no torn head**; the bar; one cream sheet (Scheme 5) with a shadow. **The root bleeds**
  (`bleed`), so the grain reaches the window's edges, and the stage is a child inset by `s.surplus`: `'header'` is **not** in `BL2_STAGES`. The grain's box paints the khaki itself,
  because a size container is a stacking context and the `overlay` would otherwise have nothing to blend with.
- **The heights are minimums** (user call, 2026-12-22; no `vm.heroH` at design 1): `rowH` at 1440, `copyH` narrow. Short copy is centred, longer copy grows the sheet.
- **The typewriter face here is the wide one at every width.** The 768 and 390 frames seat the name and the wordmark as the 1440 one does: with the narrow face (JP-177) the 768 name
  stood 8 px high and the 390 one 4. `display`'s gate in `sectionVm` leaves this header out, and the bio (section 2, measured the same way); **the sections after them still take the narrow face, unmeasured: each checks its own largest line**.
- **The name breaks after its first word at every width** (`TITLE_SITES.Backline[1]`: 128 / 104 / 59 at 0.92, `il` 0), as the frames type it. The last word and the moss dot are one `nowrap` run
  until the size floor, where a word too long for the column may break. `bl2NameEms` measures it, so Cyrillic and CJK count at their fallback width. The dot sits 0.02em under the baseline (`BacklineDot`'s `drop`).
- **`openStamp`** is a field of its own (user call), seeded `Dates open`, read at Backline's layout 2 alone, dropped when emptied: a 2 px box and its words in the frame's moss `#A9A23A`
  (`BL2_MOSS`), turned −7°. About 2.4 : 1 on the cream, known and accepted. The mustard stamp the frame hides behind the sheet (`208:50599`) is not drawn.
- **The photograph** is the header's `image` in a white card turned 1.5° under a khaki strip of tape. Only 768 crops the file, at `50% 8%` (its `FOCUS` row), which keeps the four faces; that frame
  shows a wider picture than the seeded file holds.
- **The two notes** print `faceTitle` / `faceBody` and the Location / `placeBody`, turned −1° and +1°. A note with neither line is not drawn, and one alone takes the row. Their 1 px rule is dashed
  `2,1`, an svg rect with a transparent border holding its room, since no CSS border style draws that pattern. **The later sections' 2,1 dashes can take the same.**
- **Fields at design 1**: `availability`, `subtitle`, `location`, `placeBody`, `openStamp` joined; `avatar` and `cta2` left. `kicker` and `tags` are `Backline.1.header.*` rows of `INLINE_OFF`. Seeds: `HERO2_BACKLINE`
  in `COPY2.header`.
- **Caps**: title 80, availability 48, subtitle 160, Location 34, `faceTitle` 34, `heroCta` 40, `openStamp` 24, `faceBody` and `placeBody` 150, `cta1` 16
  (`limits.mjs header --themes=8 --designs=1 --upright --extra-lines=availability,location,faceTitle,heroCta,openStamp`). `--check` needs the same flags.
- **The bar**, the open menu and the pinned bar are in `notes/nav.md`, *Backline · layout 2*.

### Backline · layout 2 · The bio (section 2, 2026-12-22)

The section's own record is `notes/bio.md`, *Backline layout 2*. What later sections can take:

- **`BacklineScoreRings` takes `note`, `noteFont` and `track`**: the words in the inner ring (squeezed past 33 of the 96 box) and the letters' spacing. Layout 2's stamps set the condensed label face at `track={1.9}`;
  layout 1's keep .6. The media, pricing, form and testimonials frames draw the same stamp.
- **A ticket strip** is a pale box turned by `BL2_SLIP_TURN`, its stub's dashed rule a gradient.
- **A turned node's child offsets are not design.** The import writes the rotated bounding box, so a label inside a turned box reads low by width × sin(turn). Centre it, then compare the picture.
- **A node's font size can differ from its render** (the 1440 dot: 78 stated, 54 drawn). Measure the ink before copying a size that breaks a line box.

### Backline · layout 2 · The media (section 3, 2026-12-22)

The section's own record is `notes/media.md`, *Backline · layout 2*. What later sections can take:

- **The wide typewriter face again**, three sections of three. `display`'s gate in `sectionVm` names the sections that are off `displayNarrow`; measure, then add yours.
- **A section can hold a second ground and an inner tear**: `BacklineSeam` in a `position: relative` child, with its own `ground` / `colour` / `below`. `vm.seamAbove` must then be told from the ground at the section's **head**, not from its seat (the `own` line in `sectionVm`'s seam arm).
- **`№` is not in the served Archivo**: an N and an underlined `º`, `data-markup`. The `●` is a drawn disc whose svg needs `overflow: visible`, or it is clipped square at the canvas's sizes.
- **A dashed rule is an svg stroke**: `strokeDasharray` takes cqw through `style`. A repeating gradient sets uneven dashes at these sizes.

### Backline · layout 2 · The video (section 4, 2026-12-22)

The section's own record is `notes/video.md`, *Backline · layout 2*. What later sections can take:

- **The wide typewriter face**, four sections of four; `display`'s gate now names the video.
- **A white photograph card** is a white box with the frame's padding and `lift([y, blur])`, a `#23240F` shadow at 30 %, and the picture clipped in a child, so a YouTube frame or a crop never covers the white.
- **`BacklinePill2`'s `ext`** makes the pill an outbound link; `to` stays a section of the page.
- **Two cells the frame butts together** need an inset on the text of the left one, or long copy touches the right one's card.

### Backline · layout 2 · The repertoire (section 5, 2026-12-22)

The section's own record is `notes/repertoire.md`, *Backline · layout 2*. What later sections can take:

- **The wide typewriter face**, five sections of five; `display`'s gate now names the repertoire.
- **A dashed outline on a round-ended pill** is an svg rect whose `rx` is `calc(<half the height> - 0.5px)`, never a huge number (Blink clamps `rx` and `ry` apart and draws an ellipse); a dashed rule is a 1 px svg line laid on the edge.
- **A frame's table can be wider than its page** narrow: bleed it and let the root's `overflow: hidden` clip, as the frame does.

### Backline · layout 2 · The gallery (section 6, 2026-12-22)

The section's own record is `notes/gallery.md`, *Backline · layout 2*. What later sections can take:

- **The wide typewriter face**, six sections of six; `display`'s gate now names the gallery.
- **On dark olive the keyboard ring is cream** (11.2:1; ink is 1.3:1, mustard 6.4:1): the map and the footer stand on the same ground.
- **Tape on a small card is a plain khaki rectangle**, opaque, −4°; the torn-ended `BacklineTape` is the larger strips'.
- **A white card turned mustard** is this layout's mark for a visitor's pick.

### Backline · layout 2 · The pricing (section 7, 2026-12-22)

The section's own record is `notes/pricing.md`, *Backline · layout 2*. What later sections can take:

- **The wide typewriter face**, seven sections of seven; `display`'s gate now names pricing.
- **A chip**: 28.3 / 27.9 / 26.7 tall, Archivo 13, dashed in ink or filled in olive with pale type (7.4:1); solid ink with cream type is this layout's lit one.
- **`BacklinePencilRing`** goes on an inline block round the word, its overhangs in em, so it moves with the word.
- **A turned card's offsets in the file are the turn's**: children that drift left down the card, or a right-hand label a few px lower, are one straight row before the 1° turn.
- **`BacklinePill2` takes `ring`** for the section's own focus ring.

### Backline · layout 2 · The calendar (section 8, 2026-12-22)

The section's own record is `notes/calendar.md`, *Backline · layout 2*. What later sections can take:

- **The wide typewriter face**, eight sections of eight; `display`'s gate now names the calendar.
- **A paper strip**: the seat's own pale, a 1 px khaki edge, `rgba(35, 36, 15, .18)` 7.2 down and 19.8 soft. The picked one is mustard, its edge in its own colour so the box does not change size.
- **How the import stands a turned box differs by width**: at 1440 its bounding box starts at the wrapper's top, at 768 and 390 it turns about its centre. Compare both ends against the render.
- **The dashed rule** is an svg line, `strokeDasharray="2 1"` at .7. **`●`** is a drawn disc; `®` and `↓` are in the served faces; `→` is `BacklineGlyph` `thin`.

### Backline · layout 2 · The map (section 9, 2026-12-22)

The section's own record is `notes/map.md`, *Backline · layout 2*. What later sections can take:

- **The wide typewriter face**, nine sections of nine; `display`'s gate now names the map.
- **Cards on the dark band**: pale with a khaki edge (the travel card), cream with a dashed ink edge (the map card). **`--hvRing` is set per card**, cream on the band and ink on either.
- **The dark ground's dashed pill** is cream, 1 px, `2 1`; the current one is ink on mustard.
- **A white rim round a turned picture**: the art turns inside its own box, and controls over it stand outside the turned one.

### Backline · layout 2 · The form (section 10, 2026-12-22)

The section's own record is `notes/form.md`, *Backline · layout 2*. What later sections can take:

- **The wide typewriter face**, ten sections of ten; `display`'s gate now names the form.
- **A taped polaroid**: white, 10 px sides and a 34 px foot, `rgba(35, 36, 15, .25)` 8 down and 22 soft, an 86 × 24 khaki tape over the middle of its head, turned −4° inside the polaroid.
- **A dotted underline on a live box** is an svg line over the box's foot, in a wrapper round the input: an input holds no svg, and its own background is covered by the browser's autofill.
- **The mustard stamp stands straight on the band** (`BacklineScoreRings`, 102.8, +12°), and a card under it is centred between two springs, the upper with a minimum, so a longer card grows the band and never meets the stamp.
- **A typed last full stop in moss** (`BL2_MOSS`), as the bio's and pricing's heads.

### Backline · layout 2 · The testimonials (section 11, 2026-12-22)

The section's own record is `notes/testimonials.md`, *Backline · layout 2*. What the footer can take:

- **The wide typewriter face**, eleven sections of eleven; `display`'s gate now names the testimonials. The footer's gate is its own (`displayNarrow` reaches it at layout 1), so measure its ink too.
- **`BacklinePill2` takes `bg` and `ink`**: the mustard button is `bg={O[4].bg} ink={O[7].activeBg}`, `ring` for the page's keyboard ring, and a wrap style for a long label.
- **`unbrokenRuns(text)`** (`data.js`) splits copy where a line may break: at spaces, and between any two Han, kana or Hangul characters. Fit a wrapping line by it, not by `split(/\s+/)`.
- **A frame's text box can be shorter than its line** (the role's, 10 for 15.6): centre the line on the box with negative margins above and below.

### Backline · layout 2 · The footer (section 12, 2026-12-22)

The section's own record is `notes/footer.md`, *Backline · layout 2 · Statement*. The last tree of the pass:

- **The wide typewriter face in all twelve sections.** `displayNarrow` now reaches layout 1 alone, the footer's design 0 included.
- **Three ring stamps**: the bio's of layout 1 (`BacklineStamp`), the review stamp (`BacklineScoreRings`) and the footer's (`BacklineNameStamp`), whose numbers are per width.
- **A 4x export (`download_assets`, `defaultScale: 4`) unwrapped to polar coordinates** gives a ring's letter angles and radii to a quarter of a degree; `get_screenshot` does not go past 1x.

### Backline · layout 2 · The proofs (session 13, 2026-12-23)

The whole page passed with no fault and no source edit; the record and the per-section `limits.mjs` flags are in `plans/backline/layout-2.md`, *Settled in session 13*.

- **Counts**: `inline-probe` 189 slots at 1440 and 768 (4 paged, 98 off, no dead click); `focus-probe --prime` 313 controls at 1440, 768 and 390; `photo-probe` 15 slots at 1440 and 13 at 768, `--blank` and `--drop` too; `photo-aspect` at three widths; `limits.mjs` `--check` and `--seeds` 0.
- **Layout 1 again**: 187 slots, 293 controls, 16 photo slots. Its testimonials' `--check` needs `--upright --extra-lines=testimonials.quotes.who,testimonials.quotes.role,quotes.who,quotes.role`, or the reviewer's name and role read as failing at 390.
- **`pricing.tiers.price`'s numeral cap is Pop's 7**, the one fallback a fitted Backline layout draws; at layout 2 it binds (8 measured).

### Backline · layout 2 · The sweep (2026-12-23; `plans/backline/layout-2.md`, *The sweep — the record*)

The whole page published from setup card 2 at 1440, 768, 390 and 1920, and 31 mixed or reordered pages for the seams. What a later pass inherits:

- **A dot painted in a box its own size is cut flat** where the box falls between pixels (a gradient on a tight span, a circle filling an svg's viewBox). Give the box room and take it back with
  margins, or let the svg overflow. It shows at some widths and not others, so look at the 1440 editor canvas at 2×, not only the harness.
- **A layout-2 seam is right beside anything**; a wrong strip on a mixed page is a layout-1 section's fixed-colour tear (left, user call).
- **Fit a wrapping line by `unbrokenRuns`, and ask what decorates the line**: a mark drawn round the last word (pricing's ring) takes in the whole heading when the heading is one word.
- **A page-relative clip on a published tab's screenshot can come back as the page's top**: scroll to the seam and clip in the viewport, then look at one picture before trusting the set.

## Midcentury (plans/midcentury/layout-1.md, 2026-12-11 to 12-14)

The tenth template (`THEMES[9]`, flag `s.midcentury`; frames from the *Batch 2* file, "Layout 1 · Midcentury Clay", display **League
Spartan Bold** upper-cased per site and tracked +0.5 %, labels and body **Space Mono**, tracked −3 %). **Layouts 1 and 2 are designed** (layout 2 by `plans/midcentury/layout-2.md`, 2026-12-16 to 12-18: *Midcentury · layout 2*, below; layouts 3–4 are
Lime's / Pop's placeholder trees in its tokens), layout 1 one
section at a time; the plan's *Conventions* hold the record (session 0's foundation, then *Settled in section N*), and this file keeps what a
later session touching a Midcentury section needs. The frames bind Primitives' `scheme/N/*` by name, so every colour is a scheme's, and the
theme's numbering is Figma's 1:1 (the page and the header stand on Scheme 2, cream; `s.onScheme[n]` for a nested ground).

**Its visual language** (the pass closed at the 2026-12-14 sweep; the plan's *Midcentury's visual language* is the planning read):
- **Mid-century modern, square and flat.** A cream page; the map and the testimonials are navy bands and the media opens on a navy head
  strip that bleeds through the published surplus. Every other section is cream. The page's own ground past 1440 is cream.
- **Every block is a grid of cells on 1 px hairlines**, drawn in CSS (a hairline ground, `gap: 1px`, cream cells, rows
  `minmax(<frame>, auto)`), not art: `MC_HAIR` `#D9C4A8` at 1440 and clay at 768 and 390, each master's own (on navy, `scheme/3/box1`).
  Lists (tracks, songs, gigs, features) are hairlined rows; a grid of the artist's items closes with cream cells. Controls' outlines are
  2 px, in px (rust: the inputs, the search box and Book now; navy: arrows, chips and pager squares).
- **No radius, shadow, gradient, blur, grain, tear or tilt.** Round only in the art.
- **Art is flat geometry in five colours** (`midcenturyArt.jsx`, pure SVG, colours as props): quarter-circles, arches, domes, circles, a
  triangle, a 4 × 4 dot grid, two stacked diamonds (the repertoire's lower one `multiply`), target rings with a rust quadrant, the
  testimonials' four-colour stripe (two rows at 768, none at 390), and the `McMark` logo (`McMarkNarrow` in the narrow footers). Never
  words.
- **Two faces**: League Spartan Bold, upper-cased by CSS, for every head, title, price and the wordmark, fitted by `spartanEms`; Space
  Mono for everything else, its Italic for labels (field names, column heads, day names, the gallery credit, the pricing foot), summed by
  count (`spaceMonoEms`). The `■` eyebrow (rust on cream, clay on navy) leads a section's label.
- **Inks per master and per seat**: white `scheme/5/text2` on navy and rust, `#15263A` on clay, navy on cream; rust is action (Book now,
  Continue, the picked day, `Sold out`), clay the accent, brown and pale blue only in chips, date blocks and the stripe.

### Midcentury · layout 1 · The header (section 1, 2026-12-11)

- **`MidcenturyHero`, an own tree**, hookless, at `HeaderV0`'s head. **The root is the stage**: a `containerType: inline-size` box padded by
  `s.surplus` with `box-sizing: content-box`, so `u(v)` (frame px in cqw) reads the frame's width and the aspect (`fw / fh`: 1440 / 900,
  768 / 1024, 390 / 844.36) is the stage's alone; a wider published window widens only the cream and the bar's hairline. **No
  `overflow: hidden` on the root**, so the aspect is a minimum: a cell that grows grows the hero.
- **The grid is CSS**: a hairline ground (`gap` and `padding` of 1 px, 0.76 at 390), six columns (two at 390) of `minmax(0, 1fr)` and rows
  of `minmax(<frame height>, auto)`. With seeds every row is the frame's; longer copy (a second line of the town, a third row of chips)
  grows its row. **Anything in a cell that must not size a row is absolute** (the photograph, the quarter disc, the ring, the dome), or the
  picture's intrinsic size feeds an auto row (the 390 hero grew to 889 before the photograph was pinned).
- **Each master's colours are followed where they differ**: the hairlines are `grid/line` `#D9C4A8` at 1440 (`MC_HAIR`) and clay
  (`s.onScheme[4].bg`) at 768 and 390; the quarter disc is clay's `box3` `#CD7858` at 1440 and rust narrow. `vm.stuck.line` takes the same
  hairline. The chips set the frame's inks per seat (white on navy, rust and brown; navy on clay; `#15263A` on pale blue), not the scheme's
  `tagFg` (cream).
- **The act type and the town** are two flex items in a wrapping row, the town's group led by the `·` (as the 768 card wraps
  `Weddings` / `· Clubs`), with a `rowGap` of 0.5em: at the frame's line height of 1, Space Mono's content area (1.48em) would otherwise meet
  the next line's box, which `limits.mjs` reads as an overlap.
- **The name** is fitted to its fixed cell, not grown: `TITLE_SITES.Midcentury` row 0 and `MIDCENTURY_NAME_ROOM` (passed as `titleFitK`'s
  ceiling, so one line at 1440 and 390 and two at 768 at full size), **read at the frame's own width** (`sectionVm` passes no `pageW` for
  Midcentury, since the cell and the name both scale in cqw), and set in cqw as `u(135 / 84 / 41 × titleK)`. It drops 0.0676em / 0.0719em at
  1440 / 768, the frames' offset of the text box.
- **The booking card** (call 8): `vm.bookCard` (`cardKicker`, `cardFoot`, `CARD_MIDCENTURY`) and the year, the header's `badgeText`, seeded
  `2026` (`HERO_YEAR_MIDCENTURY`, in `sectionVm` and `fieldSeed`) and hidden with the badge (`badgeOptsFor`: Visible / Hidden). **The year is
  an svg `<text>`**, so the canvas reaches it through the seal's route (`header.badgeText` is reached by its svg, never by text) and the focus
  box picks "the match inside an svg"; its viewBox is not square, so the node itself is boxed. It stands at `dominant-baseline: central`
  less 0.02em, which matches an HTML line of the same height to a tenth of a pixel; `data-fit` is the card's measure, `limits.mjs`'s fit test.
- **The bar** (`MidcenturyBar`, the hero's and the pinned bar's): `McMark` and the name, the links (Space Mono 15 rust, padded 12 / 4) spaced
  between the name and the pill at desktop, `MidcenturyPill` (a 2 px rust outline, **stated in px**: Chrome floors a cqw border to whole device
  pixels, and 2 px of cqw computed 1), and `MidcenturyBurger` on the right below desktop. **The 390 bar is the 768's at 0.76** (`mcNav.k`): the
  frame draws no Book now there, and the phone keeps it (call 1). `midcenturyNavFit` → `vm.mcNav` is the fit, in frame px (Space Mono is
  monospaced, `spaceMonoEms`, 0.612 an advance; the name `mcNameEms`). The open menu's row is `RightMenuRow` (its X scaled by `k`), its links
  League Spartan at the `title` size (no frame draws this menu). Layouts 3–4 (and layout 2 until its own bar, `MidcenturyBar2`, 2026-12-17) read `OWN_BAR.Midcentury` through `OwnMark` / `OwnPill` /
  `ownLinkStyle`.

### Midcentury · layout 1 · The bio (section 2, 2026-12-12)

- **`MidcenturyBio`, an own tree**, hookless, at `Bio`'s head: the hero's stage (root `content-box`, padded by `s.surplus`; `vm.pad` `0px`)
  and the hero's cell grid (hairline ground, `gap` / `padding` 1 px, rows `minmax(<frame>, auto)`, the photograph and the art absolute so
  neither sizes a row). The full record is `notes/bio.md`, *Midcentury layout 1*.
- **Pieces a later section can take**: the eyebrow (a 10 px square in `s.ac` 10 before Space Mono 15 at line height 1, rust on cream), the
  navy tag (`s.onScheme[8].bg`, `s.acFg` type, 28 tall, Space Mono 13) and the 1 px navy-outlined box (30 tall), and the italic Space Mono
  label (`fontStyle: 'italic'`, 16 / 1.25: the Italic file is loaded, so it is the real face, not a synthesised slant).
- **A seat that holds**: a cell spread with `space-between` keeps an emptied row's height (`minHeight` on the row's wrapper) so the middle
  row stays where the frame puts it.

### Midcentury · layout 1 · The media (section 3, 2026-12-13)

- **`MidcenturyMedia`, an own tree**, dispatched from `Media` after its hooks and seam (Headliner's and Backline's place): the bio's stage
  (root `content-box`, padded by `s.surplus`; `vm.pad` `0px`) under a navy head strip that **bleeds through the published surplus**
  (`margin: 0 -surplus`), the bio's hairline grid for the five rows, and a navy player card **of fixed height whose photograph is the flex
  remainder**, a square (`min(side, 100cqh)` in a `container-type: size` box). The full record is `notes/media.md`, *Midcentury · layout 1*.
- **Kit added**: `MidcenturyPill` takes `ext` (an outbound link through `extLink`); `McPlay` is the section's 12 × 14 triangle; the white ink
  is `s.onScheme[5].tx` (`scheme/5/text2`), the clay play's triangle `s.onScheme[4].tx` (`#15263A`).
- **An empty photograph slot on a navy ground needs a ground of its own**: `Photo`'s initials fallback paints `s.soft`, 8 % navy, which
  vanishes on navy. Pass `style={{ background: s.box1 }}` to the `Photo` (the picture's own box), not to its wrapper: a light wrapper shows
  as a hairline round the picture's sub-pixel edges.
- **Fits**: `vm.titleWordEms` (the bio's `spartanEms` rule) now covers the media's head too, and `tracks[].wordEms` the card's title.

### Midcentury · layout 1 · The gallery (section 4, 2026-12-13)

- **`MidcenturyGallery`, an own tree**, dispatched in `Gallery`'s `if (s.v0)` after the seam (Backline's place and shape): the bio's stage
  (root `content-box`, padded by `s.surplus`; `vm.pad` `0px`), cream, nothing bleeding. The eyebrow and head are the bio's, the four source
  rows the bio's hairline grid (the open one, `r.on`, a navy bar with a white label and `×` square), a navy-outlined back link and an italic
  credit, the viewer in a hairline frame with a navy and a clay 48 square at its foot-right, seven thumbnails on a hairlined row. The full
  record is `notes/gallery.md`, *Midcentury · layout 1*.
- **The credit is one field seeded off the name**, `railLabel` = `{name} · gallery` (`galleryCreditMidcenturyOf`, user call). Slot 2 of the
  seed is the viewer's picture and the canvas opens on it, ringing no tile; a visitor's pick rings its tile 3 px rust (user calls).
- **Kit used**: `McArrow` (`dir="left"` for the back link and the previous square), `MC_HAIR` / clay hairlines by master, white
  `s.onScheme[5].tx`, `#15263A` `s.onScheme[4].tx`; `MC_TILE` `#EFEFEF` is the thumbnails' ground.
- **The photographs are re-exported** (user call, section 4): each Figma fill is a PNG with a transparent 1–2 px margin, which session 0's
  JPEG encode flattened onto white as a light ring. Every file is now the fill with that margin cropped (q80, the same names), so a later
  section's picture has no ring to allow for. **Read a new Figma fill's alpha before encoding it.**

### Midcentury · layout 1 · The repertoire (section 5, 2026-12-13)

- **`MidcenturyRepertoire`, an own tree**, dispatched in `Repertoire`'s own-tree line after the seam (Backline's place), handed `g`: the bio's stage
  (root `content-box`, padded by `s.surplus`; `vm.pad` `0px`), cream, content centred in a 1067 box at 1440 and 768. The eyebrow is the gallery's,
  the count fitted to its widest word, the rows the bio's hairline grid. The full record is `notes/repertoire.md`, *Midcentury · layout 1*.
- **`McDiamonds` with `blend="multiply"`** is the repertoire's pair (clay over rust); the svg root does not isolate the blend, so the rust multiplies
  with the section's cream as Figma's does (sampled equal). The bio's pair is `normal`.
- **A hairline grid with `gridAutoFlow: column`** closes a short column with cream cells: an empty cell on the line ground is a block of the line
  colour. Any later list on hairlines (the map's gigs, pricing's features) needs the same.
- **A row title that shrinks a single word** is an inline-size container whose own font-size is the row size (read against the stage), with
  `min(1em, calc(100cqi / ems))` on the span; `vm.songs[].ems` is `spartanEms` of the widest word, upper-cased, plus 0.005em a letter.

### Midcentury · layout 1 · The map (section 6, 2026-12-13)

- **`MidcenturyMap`, an own tree**, dispatched in `EventsMap`'s `if (s.limeTree)` after the seam (ahead of Backline's), handed the seam's `g`
  (`at0` for the tiles' colours): the bio's stage, **a navy band** (Scheme 8), the town white (`s.onScheme[5].tx`), not `s.tx`. The full record
  is `notes/map.md`, *Midcentury · layout 1*.
- **`McTarget`'s dashed rings are the exported path's**: 52 and 108 dashes of 0.43 of the pitch, one centred on three o'clock, drawn with
  `pathLength` and a dasharray so they close on the circle (session 0's `6.07 8.09` left a seam). The target is sized by `style` (`width:
  100%`, `height: auto`); its aspect is 1.2 at every width.
- **The list's hairlines are `scheme/3/box1` at every width**, not `MC_HAIR` (the map stands on navy). **A pager can change seat per master**:
  outside the list on the navy at 1440 (cream outlines, a white ring), the list's last cream cell narrow (navy outlines, a navy ring).
- **The em box of League Spartan at line-height .88** runs 0.06em past its line at either edge: a box that ends at a fitted head's line
  (the map's 390 head column) gives it 2 px of padding out of the gap below, or `limits.mjs` reads a short head as running past the box.

### Midcentury · layout 1 · The pricing (section 7, 2026-12-14)

- **`MidcenturyPricing`, an own tree**, dispatched in `Pricing()`'s `if (s.limeTree)` after the seam (ahead of Backline's), handed `g`: the
  bio's stage, **a cream band** (Scheme 2), three cards in one hairlined grid (three columns at 1440, one narrow) with heads coloured by the
  package's place in the whole list (navy, rust, clay). The full record is `notes/pricing.md`, *Midcentury · layout 1*.
- **Kit added**: `MidcenturyPill` takes `bg` / `fg` (a filled button, its outline in the fill's colour); `McTriangle` gets its first caller.
  The three shapes were checked against the frame's svg export (a full circle, the top half of a 92 box, an apex-up triangle) before use.
- **The hairlines follow each master** again: `MC_HAIR` at 1440, clay at 768 and 390 (the map's were `scheme/3/box1` at every width).
- **The segmented tabs take the keyboard while live** (user call, 2026-12-14): the repertoire's `pressable` with `aria-pressed`, ringed 2 px navy.

### Midcentury · layout 1 · The calendar (section 8, 2026-12-14)

- **`MidcenturyCalendar`, an own tree**, dispatched in `Calendar`'s own-tree line after the seam (ahead of Backline's), handed Headliner's
  `g = { month, cur, line, step, pick }`: the bio's stage on a cream band (Scheme 2), **one hairlined card on a 12-column grid**: the month
  cell (two 48 outlined navy squares round the League Spartan month, an italic Space Mono weekday row, a hairlined day grid, the picked day a
  rust cell), a navy panel with a clay disc, a cream panel with `McDots` and a rust `McDome` on its floor, and the foot (the enquiry line and a
  filled rust `Continue →`). **Each master's own grid**: 6 / 3 / 3 columns at 1440, 8 / 4 at 768 (no dot panel), the month cell alone at 390
  with **no rule over the foot** (user call, 2026-12-14). The full record is `notes/calendar.md`, *Midcentury · layout 1*.
- **No eyebrow and no heading** (the month is the head): `EYEBROWS.Midcentury` has no calendar row, `heading`'s `in` has no Midcentury 0,
  and the `vm.title = cased(CAL_HEADING_1)` line excludes Midcentury.
- **The hairlines follow each master** (`MC_HAIR` at 1440, clay at 768 and 390), as the pricing's. The shapes were checked against the frame's
  svg export (a full circle 0.62 of the panel's width, 4 × 4 dots of 14.112 at a 42 pitch, a half disc of 280 on the floor).
- **The arrows and days are mouse only** (user call, 2026-12-14): no keyboard on the canvas picture or the published month.

### Midcentury · layout 1 · The form (section 9, 2026-12-14)

- **`MidcenturyForm`, an own tree**, dispatched in `EnquiryForm` after the seam (ahead of Backline's), handed the seam's `g` (Lattice's object):
  the bio's stage on a cream band (Scheme 2), **one hairlined card of two cells**, each master's own grid: at 1440 the navy panel spans 4 of 12
  columns and the cream form 8 on `MC_HAIR` hairlines; at 768 and 390 the panel stands over the form in a clay 1 px frame **with no rule between
  them**. The full record is `notes/form.md`, *Midcentury — layout 1*.
- **The panel**: a square avatar, the name and the act type (`vm.kicker`, not the frame's `Live band`), the League Spartan head with **its last
  word clay and its punctuation white** (the head split at its last space, Backline's cut), three promises led by clay squares, and a rust
  `McDome` (checked against each master's svg export: 60 × 30 at 30 in a 120 × 60 box at 1440, 60 × 30 and 73.99 × 37 flush left narrow).
  **Every type on the panel is white** (`O[5].tx`, `scheme/5/text2`), as the frame binds it, not cream.
- **The form**: italic labels, **2 px rust boxes** with navy type, square chips in 2 px navy (the picked one filled), and a filled rust
  `MidcenturyPill`, which **gained `as` / `tagProps`** for the seam's `<a href="mailto:">` (Backline's and Headliner's pill props).
- **The user's calls** (2026-12-14): **a refused box turns navy** (ring and a 1 px inset; the prompt navy too); **the chips take the keyboard
  live** (pricing's tabs' `pressable` recipe, `aria-pressed`, `--hvRing` navy); **placeholders at the global .45**.
- **Seeds**: Midcentury joins `formFieldsSeed`'s Backline / Headliner arm (`DD / MM / YYYY`, `Approx.`); everything else was already the frame's words.

### Midcentury · layout 1 · The testimonials (section 10, 2026-12-14)

- **`MidcenturyTestimonials`, an own tree**, dispatched in `Testimonials` after the seam (ahead of Backline's), handed `{ q, at, paging, step }`: the bio's stage on
  **a navy band** (Scheme 8), the content centred in a 730 floor padded 96 / 77 / 58. The full record is `notes/testimonials.md`, *Midcentury · layout 1*.
- **The quote is white** (`scheme/5/text2`), its last word clay and the punctuation after it white (the trailing run split off first, then the last word: the
  form's head's cut, widened to closing marks). Fitted to its widest word (`vm.quotes[].wordEms`, `spartanEms`).
- **Each master's inks**: Previous outlined `#FBF6EC` at 1440 and white narrow, Next clay with a `grid/line` border at 1440 and clay narrow; the tags rust / white and
  clay / navy. **The stripe follows each master** (`McStripe`'s first caller): one row at 1440, two rows of halves at 768, none at 390, through the surplus.
- **The squares are mouse only** and **the published figure holds the tallest review** (user calls, 2026-12-14; Backline's held stack).

### Midcentury · layout 1 · The footer (section 11, 2026-12-14)

- **`MidcenturyFooter`, an own tree** at `Footer`'s head (ahead of Backline's; `Footer` owns no hook, and the guest list's state is the block's). The full
  record is `notes/footer.md`, *Midcentury · layout 1*.
- **One hairlined 12-column grid on cream**, each master's own (1440: links 6 · list 3 · mark 3 over 6 + 6; 768: 7 · 5, the mark the whole row; 390 one column),
  `MC_HAIR` at 1440 and clay narrow. Heads Space Mono Italic navy, rows Space Mono rust.
- **`McMarkNarrow`** (`midcenturyArt.jsx`) is the tablet and mobile masters' own drawing of the logo; `McMark` stays the desktop one.
- **Region is two Midcentury fields** (`regionLabel` / `region`, call 8), the box hint draws at .45, the mark follows the footer's Show / Hide, and with no
  enquiry address the Book link takes the guest list's seat in Subscribe's style (user calls, 2026-12-14).

### Midcentury · layout 2 (plans/midcentury/layout-2.md, 2026-12-16 to 12-18)

The second layout-2 pass on a Batch 2 template, and the first built on another template's layout-2 keys. Frames *Layout 2 · Midcentury
Clay* (`208:22858` / `208:3419` / `208:6449`), no block carrying a mode. The blocks below are one a section, then the proofs and the sweep;
each section's own record is its `notes/<section>.md`, *Midcentury · layout 2*.

- **Twelve own trees** on `s.v1 && s.midcentury`: `MidcenturyHero2`, `MidcenturyBio2`, `MidcenturyMedia2`, `MidcenturyVideo2`,
  `MidcenturyRepertoire2`, `MidcenturyGallery2`, `MidcenturyPricing2`, `MidcenturyCalendar2`, `MidcenturyMap2`, `MidcenturyForm2`,
  `MidcenturyTestimonials2`, `MidcenturyFooter2`, with `MC2_<CAT>` frame tables and layout 1's stage pattern (`MC2_STAGES` arms `vm.pad`).
  The hooked sections dispatch after their hooks and seam, on the arm Paperback's layout-2 tree stands on and with its bundle.
- **Paperback's layout-2 keys, widened**: each field's `in` and `chars` gain a Midcentury row, each seed is a `<CAT>2_MIDCENTURY` table (or a
  `<CAT>2_SEEDS` row) read by `sectionVm` and `fieldSeed`, and the ledger rows are `Midcentury.1.*` (`INLINE_OFF`, `INLINE_HEAD`,
  `INLINE_PART`, `INLINE_LINES`, `PHOTO_HEAD`).
- **Seats** (`SCHEMES_OF.Midcentury[1]`): header 9 (sand), bio and video 4 (clay), media, repertoire and testimonials 2 (cream), gallery 5
  (rust), pricing, form and footer 8 (navy), calendar 6 (brown), map 7 (pale blue). Every seam is straight.
- **The look**: full-bleed bands, square cards, the photograph in a CSS arch, the `McTrio` eyebrow mark, a three-card fan (the outer two
  turned 7°), a drawn street map (inline SVG), discs, domes and quarters; no radius but the art's, no shadow, no effect. Every glyph the
  served Space Mono lacks is drawn (`← → ⌕ ✕ ▶ ●`).
- **The bar** is `MidcenturyBar2` (`vm.mc2Nav`), the pinned bar's too; **the footer** is the second design, *Statement*.
- **Photography**: `midcentury2-arch`, `-desk`, `-doorway`, `-stage` and `-street` (473,365 bytes raw) beside layout 1's fourteen;
  `photos/` is 127 files.
- **Keyboard** reaches every live control but the media's fan and list (each section's block; CLAUDE.md, *Accessibility*).

### Midcentury · layout 2 · The header (section 1, 2026-12-17; `plans/midcentury/layout-2.md`)

- **`MidcenturyHero2`, an own tree**, hookless, picked by `HeaderRoot` on `s.v1 && s.midcentury` (beside `PaperbackHero2`, not at `HeaderV1`'s
  head). Frames `208:22860` / `208:3421` / `208:6451` (1440 × 900, 768 × 1024, 390 × 844.82). **Layout 1's stage pattern**: the root is the stage
  (`content-box`, padded by `s.surplus`; `'header'` is in `MC2_STAGES`, so `vm.pad` is `0px`), `u(v)` a frame px in cqw, `MC2_HERO` the frame's
  own numbers at all three widths. **No `vm.heroH` at design 1**: the heights are minimums (`minmax(<frame>, auto)` on the copy-and-arch row,
  `min-height` on the cards), so the seeds give the frame's 900 (737.5 on the canvas) / 1024 / 844.8 and longer copy grows the block.
- **Sand** (Scheme 9, equal to the theme's own). Three columns at 1440 (copy, arch, the two cards stacked); at 768 and 390 the copy beside the
  arch (411 : 289, 181.45 : 145.04) and the cards side by side under them. The copy column is centred on its row's height. A 4 × 4 rust
  `McDots` at 1440 alone.
- **The arch is CSS, not art** (`208:22911`): a navy box with a `9999px` radius on its two top corners, **padded** 6 / 5 / 3.92 on three sides
  (the keyline: padding, since Chrome floors a cqw border), clipping the photograph, on a clay block (`s.onScheme[4].bg`). The photograph is the
  header's `image`, so a click opens the crop editor and the header keeps the whole upload (`keepsWhole`).
- **Its seed is `midcentury2-arch.jpg`** (user call, 2026-12-17, reopening call 5 for this one slot): the frame's own fill, 342 × 692, 35,413
  bytes, in place of the 264 px avatar file upscaled 2.6×. The frame's raster has the arch baked into its alpha; the file's corners are filled
  from the photograph under the arc so the crop editor shows no white. `photos/` is 125 files.
- **The cards are flat**: navy (`s.onScheme[8].bg`, cream type `[3].tx`, a rust disc cut by the top-right corner) printing `faceTitle` /
  `faceBody`, and pale blue (`[7].bg`, `[4].tx`, a cream quarter in the corner) printing the Location and `placeBody`. Copy is bottom-anchored,
  so a longer title lifts and moves nothing else. An emptied line is not drawn; the card stays.
- **Markup, not copy**: the availability line's `●` is a drawn disc (0.77em), the buttons' `→` a typed Space Mono glyph in a span of its own
  (so the label's node prints the field alone). No avatar, no Listen, no kicker or tag row at this design (`avatar` and `cta2` leave design 1;
  `Midcentury.1.header.kicker` / `.tags` are `INLINE_OFF` rows, the shared keys' other readers still host them).
- **The bar is the frame's, at layout 2 alone** (call 4 A): `MidcenturyBar2`, the name with no mark, the links at desktop while they fit, an
  outlined `Book now →` (1 px rust, `#AA4418` type), and below desktop an outlined **`Menu`** text box on the right, after Book now.
  `midcentury2NavFit` (`data.js`, `MC2_NAV`) → `vm.mc2Nav`; `sectionVm` keeps `centredNavFit` off it. **390 keeps Book now**, at the Menu box's
  own height (the frame draws none there); the 768 Menu box takes Book now's height (the frame draws none there either).
- **The open menu is layout 1's shape**: `MenuPanel`'s `RightMenuRow` with Book now and a **`Close`** box in the Menu box's seat (padded half
  an advance less each side, so the box keeps its width and Book now does not move), then `MenuLinks`' Midcentury arm. The pinned bar redraws
  `MidcenturyBar2` on the sand band (`PinnedOwnRow`'s `s.midcentury && s.v1` branch, ahead of layout 1's, which reads `s.mcNav`); its Menu box
  reads `Close` while its drop-down is open. **It takes over at `PIN_AFTER_MC2`** (76 / 80 / 62), this bar's own foot, not the shared layout-2 row.
- **The name is one wrapping run** fitted by `TITLE_SITES.Midcentury[1]` (100 / 100 / 37 at 0.9 line height; the column is narrower than the
  two words at every width, so the frame's typed break is the wrap's). A word wider than the column shrinks the name to the half-size floor,
  then breaks.
- **Caps** (`limits.mjs header --themes=9 --designs=1 --extra-lines=location,faceTitle,heroCta,availability`; block fields by the root's
  height under prose): title 80, availability 54, subtitle 160 (a judgement call, the frame's height holds past 300), Location and
  `faceTitle` 24, `heroCta` 39, `faceBody` and `placeBody` 150, `cta1` 16. The Location's 24 binds the page's Location while the header is on
  layout 2 (`identityCap`).

### Midcentury · layout 2 · The bio (section 2, 2026-12-17; `plans/midcentury/layout-2.md`)

`MidcenturyBio2`, an own tree at the head of `Bio` on `s.v1 && s.midcentury`; the record is `notes/bio.md`, *Midcentury layout 2*. What the
later sections inherit from it:

- **A grid block whose seat is the rule colour**: the section's ground (clay here) shows only through the grid's 1 px gaps, and the block's
  outer 1 px border is `grid/line`. Read which is which off the node (the grid's fill and its stroke), not the picture.
- **A layout-2 eyebrow seeds in its section's `COPY2` row** (`data.js`; it was `EYEBROWS_2` until Headliner's layout-2 section 3): an `eyebrow` there
  reaches `vm.secEyebrow`, `fieldSeed` and the panel at once.
- **A frame may crop one photograph differently per width.** A seed is one file with one `FOCUS`, so pick the widest fill and seat the
  narrowest cell with the focus, and ask the user (the bio's `midcentury2-doorway.jpg`).
- **A row of the artist's items that falls short closes with plain cream cells at 1440** (user call), layout 1's rule carried over.
- Shapes that are a box and a radius (the disc, the quarter) are CSS on the frame's numbers; only the triangle is `midcenturyArt.jsx`'s.

### Midcentury · layout 2 · The media (section 3, 2026-12-17; `plans/midcentury/layout-2.md`)

`MidcenturyMedia2`, an own tree dispatched from `Media` after its hooks and seam on `s.v1 && s.midcentury`; the record is `notes/media.md`,
*Midcentury · layout 2*. What the later sections inherit from it:

- **A section with hooks dispatches after them**, beside Paperback's line and with the same bundle; only the hookless hero, bio and footer
  stand at the head.
- **Paperback's layout-2 keys carry over by widening, not copying**: the `media2`-style gate in `sectionVm` picks the template's own
  `<CAT>2_` table, the field's `in` and `chars` gain a Midcentury row, and a seed that differs from the field's `d` (Paperback's) goes
  through `fieldSeed`. Paperback's ledger rows are re-written under `Midcentury.1.`; `inlineRule` does not fall from one template to another.
- **Read a narrow block's inks off its own mode.** The 768 and 390 head blocks nest a Scheme 4 mode (`#15263A`); the same text at 1440 is navy.
  The fan's play disc is `#D2541E` at 1440 and `scheme/5/box1` narrow.
- **Line boxes: whole pixels at 1440, the stated percentages at 768 and 390** here (sum each block's height both ways to tell), then check
  the ink against the 1× export anyway: the 390 heading still stood 1 px high and its gap carries the pixel, and the 1440 heading's
  two lines are the stated 95 % apart inside a whole-pixel node. **Scan desktop at the frame's width** (`deviceScaleFactor: 1440 / 1180`,
  and 4× that for sub-pixel rows): the 1180 canvas reads 1.2 frame px a row and hides a 1 px error. A desktop line seats on a CSS pixel
  of the 0.82 canvas, so a row either way is the floor.
- **Two fields with the same seed words** need a rule the click can use. `inlineFieldAt` settles by *as typed*, then by the largest type for
  `heading` / `title` / `listHeading`; a new pair outside those keys needs a `data-inline` mark or a different seed.
- **A wrapping run of Space Mono needs a row gap** in a flex row (0.35em): the face's content box is 1.48em, so two lines at 1.2 cross and
  `limits.mjs` reads *overlap*.
- **Bound a shared row before measuring** (the counter beside the list heading): the probe passes a field whose growth squeezes its
  neighbour, so such caps are arithmetic and say so.
- `McTrio` (the eyebrow's three shapes) and `McMark` (the logo's stepped three) are different drawings; check which a node is by its shapes'
  heights. `McDome dir="down"` is the hanging half-disc. Rules and outlines under a pixel are inset shadows in cqw.

### Midcentury · layout 2 · The video (section 4, 2026-12-17; `plans/midcentury/layout-2.md`)

`MidcenturyVideo2` / `MC2_VIDEO`, after `Video`'s hooks and seam with Paperback's `g`. The section's record is `notes/video.md`,
*Midcentury · layout 2*. What the later sections inherit from it:

- **A fold is a seat too.** `SCHEMES_OF.Midcentury[1].video` is 4 (clay) and a layout-1 video reads it through `videoDesign`, so the
  digest moves theme 9's video at `arch=0` and `arch=1` alike (the two byte-identical), and nothing else.
- **Where the frame's words are Paperback's, read Paperback's seed list** (`VIDEO_SEED_PAPERBACK2`, its `seed` tag kept) and keep only
  the scalar labels in a `<CAT>2_MIDCENTURY` table.
- **`MidcenturyPill2` takes `ext`** (an outbound address through `extLink`, live alone) beside `to`.
- **`McMark` on its own ground**: pass the ground as `quarter` where the node's quarter is the band's colour; the box is 3 × its height.
- **`.hv-focus` on a `role="button"` span, `--hvRing` on the root** is the ring for a live pressable here (navy on clay).
- **A probe's seed check reads the other layouts' sample rows too** (`--seeds` tripped on the layout-4 release lines at a one-line
  cap of 26): give a list line its second line (`--extra-lines`) before cutting a cap under a carried-over seed.
- **A 1× frame row and the render agree within a row at 1440 and exactly at 768 and 390** with whole-pixel line boxes at 1440 and the
  stated percentages narrow, again. The 390 `View all ›` stands 3–4 px right of the frame's (the import's fixed-width text box).

### Midcentury · layout 2 · The repertoire (section 5, 2026-12-17; `plans/midcentury/layout-2.md`)

`MidcenturyRepertoire2` / `MC2_REPERTOIRE`, dispatched inside layout 2's seam (`if (s.paperback || s.midcentury)`) with Paperback's
`g`. The section's record is `notes/repertoire.md`, *Midcentury · layout 2*. What the later sections inherit from it:

- **Widen the seam's arm, do not copy it.** Paperback's layout-2 bundle (ten a page, two columns down each at every width, the held
  window, `sheets`) is Midcentury's too; the arm names both templates and picks the tree on its last line.
- **A heading that is the frame's word needs both seeds and no live count.** `REPERTOIRE2_MIDCENTURY.heading` is read by `sectionVm`
  and `fieldSeed`, and `sectionVm` gives this design **no `repCountTitles`**, or the published heading would turn into `10 Songs` at
  the first chip while the canvas says `Repertoire`. The digest cannot see that: press a chip in `&live=1` and read the heading.
- **A ruled table that bleeds is a negative margin with padded cells** (40 / 33.73 / 28): its rules run 9 px inside the band at 1440
  and past the edges at 768 and 390, where the root clips sideways (`overflowX: clip`, narrow alone). Rules are per-cell top borders,
  the left cells' right border and the table's foot, so **a short column is closed with empty ruled cells**.
- **A frame's cut title can be the import's.** A text box narrower than its own string, in a column with room to spare, is a stale
  hug width, not a design cut (768 here); check the string's set width against the column before asking about it.
- **Blink seats League Spartan higher than Figma at small sizes** (2 px at 20 and 17, none at 14 or at the 34–48 headings bar 1 px at
  768), and Space Mono's 10–12 px number 1 px higher. The table's third (fourth) numbers are a `position: relative; top` that moves
  no box; read them off the 1× export after the boxes agree.
- **The served Space Mono holds `…` and `›` but neither `←` / `→` nor `⌕`** (each falls back at a 1 em advance, where the face's is
  0.612): the pager's arrows are `McArrow` and the search glyph is drawn.

### Midcentury · layout 2 · The gallery (section 6, 2026-12-17; `plans/midcentury/layout-2.md`)

`MidcenturyGallery2` / `MC2_GALLERY`, dispatched from `Gallery`'s layout-2 arm (`if (s.paperback || s.midcentury)`) with Paperback's
`g`. The section's record is `notes/gallery.md`, *Midcentury · layout 2*. What the later sections inherit from it:

- **A seed table of its own even where the words are Paperback's** (`GALLERY2_MIDCENTURY`): `sectionVm` picks the table by template
  in one arm (`gal2`), so the two templates' seeds can part without touching a reader.
- **A column that must end on its neighbour's foot is a grid of `minmax(<frame>, 1fr)` rows in a stretched flex column**, not fixed
  heights: the 768 frame's column is 1 px short of its photograph, and an emptied head or a wrapped heading moves the sum.
- **Sum the heights both ways per width**: this block lays out with the stated percentages at 1440 and whole pixels at 768 and
  390, the reverse of the media's and the video's.
- **A full-screen box is a sibling of the stage** (the root is a `containerType` box) and **hands the focus back to its opener when
  it shuts** (a `useRef` on the label, called from the close handler; no effect).
- **The served Space Mono has no `✕` and no `▶`** (0.602 em fallback advances against the face's 0.612; `…`, `›` and `×` are
  there): both are drawn. A glyph beside a field's words goes in a span of its own, so the node prints the field alone.
- **Blink seats League Spartan 2 px higher than Figma at 44 px here** (none at 38 or 20), and Space Mono 1 px higher at 9–11 px:
  the size alone does not say, so scan each head against the 1× export after the boxes agree.
- **A `FOCUS` row is per file but is read for a photo slot alone** (`vm.imagePos`, `vm.imagesPos`): the video's thumbnails of the
  same file did not move (the digest's zero rows).

### Midcentury · layout 2 · The pricing (section 7, 2026-12-17; `plans/midcentury/layout-2.md`)

`MidcenturyPricing2` / `MC2_PRICING`, dispatched from `Pricing`'s layout-2 arm (`if (s.paperback || s.midcentury)`) with Paperback's
`g`. The section's record is `notes/pricing.md`, *Midcentury · layout 2*. What the later sections inherit from it:

- **A `price2`-style arm in `sectionVm`** picks the design's seed table by template once, and every reader below takes it; a key
  only one table holds (`badgeRing`) falls back with `??`.
- **A frame's absolutely placed node may sit where no layout puts it** (the rule 2 and 5.5 px over its placeholder at 768 and 390,
  the tag a pixel past the card): take the flow seat and say so, do not copy the offset.
- **An import's text box can be wider than its string** (the 768 tag, the pill): a hugging box then comes out narrow. Give it the
  node's width as a minimum and keep the text at its left.
- **One chip height where the import's differ by a pixel**; the stack's gap then carries the pixel so the next block keeps its seat.
- **A frame whose glyph is drawn in the fill of its own ground** (the 1440 bullets, rust on rust) is a call for the user, not a
  thing to copy.
- **A repeater's per-design seed, columns and resting row are three gates plus `limits.mjs`'s** (`tiersSeed`, `tierCols`,
  `tierShownOf` through `vm.tierShown`, and the probe's row): miss the last and the cap probe types into a package the card never
  draws.
- **A cap row shared by every template keeps its unreachable indexes** (`badgeRing` at designs 4 and 5): write the array out to the
  row's old length, and diff `fieldCap` over every design, not the four on show.
- **Blink seats here**: Space Mono 1 px high in the tag (1.5 at 390), League Spartan 1 px low in the 25 and 24 px names, Space Mono
  1 px high in the 11 px features, each a `top` on the ink.

### Midcentury · layout 2 · The calendar (section 8, 2026-12-17; `plans/midcentury/layout-2.md`)

`MidcenturyCalendar2` / `MC2_CALENDAR`, dispatched from `Calendar`'s layout-2 arm ahead of Paperback's line with Paperback's `g`.
The section's record is `notes/calendar.md`, *Midcentury · layout 2*. What the later sections inherit from it:

- **A section built on Paperback's keys has more gates than its tree**: the seam's dispatch, `sectionVm`'s layout-2 arm (pick the
  seed table once, `cal2`), the `vm.title` seed and `fieldSeed`, the repeater's seed (`slotsSeed`), the inline editor's part
  split (`inlineSlots`) and `limits.mjs`'s sample gate (`PRICE_SEATS`). Grep `=== 'Paperback' && design === 1` and `vm.paperback &&
  d === 1` for the category before building.
- **A frame's typed glyph the face lacks is a fallback, wider than the face's advance** (the tab's `●`): read the cell and the
  disc off the 1× export, not off the advance.
- **A fixed frame that clips its content** (the 768 band, 838.67 in 837): keep the whole-pixel boxes and take the difference off
  the foot padding, so the ink keeps the export's rows.
- **A row that two fields share and that may wrap has no cap the probe can read**: measure the longest value that keeps the row,
  over the probe's own prose samples, with the others at their seeds, and say so.
- **A fixed column of derived text takes a set width, not a minimum** (the date mark): the seed's value fits, another month's
  does not, and a minimum then moves that one row. Render the widest derived values before calling the rows aligned.
- **A decoration anchored to the foot** (the 768 half-disc) is placed by `bottom`, so a growing list does not run under it.
- **Blink seats here**: Space Mono 9 to 12 px 1 px high (the kind, the labels, `From`), League Spartan 25 px 1.5 high and 29 px
  1 high at 1440, each a `top` on the ink.
- **Published keyboard walks**: a clipped screenshot between Tab presses drops the focus at 768 in the popup (Paperback's too).
  Read the order with no pictures, and picture rings by viewport (`captureBeyondViewport: false`).

### Midcentury · layout 2 · The map (section 9, 2026-12-17; `plans/midcentury/layout-2.md`)

`MidcenturyMap2` / `MC2_MAP`, dispatched from `EventsMap`'s layout-2 seam, which now runs for Paperback or Midcentury with one
`g`. The section's record is `notes/map.md`, *Midcentury · layout 2*. What the later sections inherit from it:

- **The gates of a section built on Paperback's keys, for the map**: the seam's `if (s.paperback || s.midcentury)`, the seed
  table behind `map2Seed` (`MAP2_SEEDS`; both `COPY2.map` / `copy2` since Headliner’s section 9), `mapHeadingSeed`, `mapCueOf`, `fieldSeed`'s arm, `vm.mapChip` and `vm.mapFoot`, and
  `limits.mjs`'s `rowsAt`. Some are spelled `d === 1 && T.name === 'Paperback'`, the other way round: grep both orders.
- **A raster the frame holds may be only a drawing**: scan its pixels before shipping it. The map's was a grid and two roads
  in one colour, and is an inline SVG.
- **An absolutely placed block takes the flow seat**, and the ink check shifts the export by the difference (3 px here).
- **A control that removes itself from the list it stands in drops the focus**: a pressable whose act unmounts it hands the
  focus on from its own `onKeyDown`, on the next frame (`requestAnimationFrame`, no effect, no ref). Walk Enter and Space on
  every pressable and read `document.activeElement` after each.
- **`--hvRing` is per ground**: the root's navy does not read on a navy card, so a control standing on one sets its own.
  `MidcenturyPill2` takes `ring` for the class and the caller's `style` for the colour; callers that pass neither are unchanged.
- **Read a zoom or any transition after it has ended**: a transform read 150 ms after the click is mid-flight.
- **`cursor` inherits**, so a walk that finds the map's pins by computed `cursor: pointer` also finds a link's arrow: select by
  the element's own inline style.
- **A row two fields share is capped by arithmetic in a monospaced face**, then measured at the cap and one past it, both
  fields at once.
- **Render every field past its final cap at once, on the final tree, and look at the picture**: the probe's samples carried
  no space, so a two-line stat value passed `--check` while a real word broke inside itself (`KESTRE / L`). A display value in
  a narrow tile is fitted by its widest word (a vm key in ems, `min(frame size, tile ÷ ems)` in the tree) and takes
  `limits.mjs`'s `FLOOR_AT` floor.

### Midcentury · layout 2 · The form (section 10, 2026-12-18; `plans/midcentury/layout-2.md`)

`MidcenturyForm2` / `MC2_FORM`, dispatched from `EnquiryForm` after the seam and after Paperback's line, with the seam's `g`.
The section's record is `notes/form.md`, *Midcentury · layout 2*. What the later sections inherit from it:

- **The gates of a section built on Paperback's keys, for the form**: `FORM2_SEEDS` (read by `fieldSeed`, `vm.title`,
  `vm.formCta` and `vm.formEyebrow`), `formFieldsSeed`, `formBtnSeed`, and the `in` rows of `eyebrow`, `photo2` and `note`.
  What is Paperback's alone stays gated by name (`vm.formRingWords`). *Since Headliner's section 10 the seed gate is `COPY2.form`, and the ring words are a key of Paperback's row.*
- **A field's label is shared by every template that reads it**: widening a key whose label names one template's look
  (`Script line`) means renaming it for both, with a per-template hint. The cap audit does not read labels; say so.
- **A seeded picture can take its own crop** without a new file: a vm key holding the `object-position` while the slot is
  unset (`vm.formPhotoPos`), dropped once the artist uploads.
- **The seam's pressable is unmounted by its own act twice over** (the submit, then `Write another`): each hands the focus
  on, the submit (Enter; Space does nothing on a link) from `onClick` when `e.detail === 0`, since the seam's `<a href>` has no `onKeyDown` of its own.
- **A cap can be the seed's length** where the frame itself wraps the seed: record the `--extra-lines` flag.
- **Picture the published popup whole, by viewport**: `screenshot({ clip, captureBeyondViewport: false })` on it failed
  with *0 height* for every clip tried, `bringToFront()` or not; a plain `screenshot({ path })` of the viewport worked, after
  scrolling the control to the centre.

### Midcentury · layout 2 · The testimonials (section 11, 2026-12-18; `plans/midcentury/layout-2.md`)

`MidcenturyTestimonials2` / `MC2_TESTIMONIALS`, dispatched from `Testimonials` after the seam and after Paperback's line, with Paperback's bundle
(`n`, `rail`, `picked`, `setCur`). The section's record is `notes/testimonials.md`, *Midcentury · layout 2*. What the footer inherits from it:

- **The gates of a section built on Paperback's keys, for the testimonials**: `TESTI2_SEEDS` (read by `fieldSeed`, `vm.title`, `vm.testiCta`
  and `vm.testiEyebrow`) and `QUOTES2_SEEDS` (`quotesSeed`, `testiRestOf`, `sectionVm`'s `testi2` and `drawnRows`). A gate keyed by the table
  (`!!TESTI2_SEEDS[T.name]`) needs no second edit for a third template; what differs by face stays named (`markEms`). **Both are folded into `COPY2.testimonials`** since Headliner's
  layout 2, section 11 (2026-12-21): one row a template (`TESTI2_PAPERBACK`, `TESTI2_MIDCENTURY`, `TESTI2_HEADLINER`), the reviews its `reviews` key, and `markEms` a table by face (`TESTI2_MARK_EMS`).
- **A frame line with no Paperback key can be an existing repeater column** the other layout already prints (`quotes.when`): seed it per
  design, cap it at index 1, and add its `INLINE_HEAD` row beside the other columns'.
- **A field the frame does not draw leaves the design** for this template alone (`stars`: `{ Midcentury: [2], '*': [1, 2] }`), which the cap
  audit shows as `shown` and `reach` going false.
- **A row that must not move when its copy is emptied holds its height by the art beside it** (the card's top row, by the quarter).
- **Art that exists at one width alone lives in that width's table** (`disc: null` at 768 and 390), absolute from the stage's edge with
  `s.surplus` added, painted before the content; check it in a 1920 window.
- **Equal tiles beside a card are `flex: 1 1 <floor>`** in a stretched column, the floor the badge and its padding, so more rows grow the
  card; a row whose current tile is wider takes two grow shares over a common floor.
- **A pressable that never unmounts hands no focus on**; the walk still reads `document.activeElement` after Enter and after Space, and the
  page's scroll, since Space scrolls unless the handler stops it. Space on a link scrolls and follows nothing: record it.

### Midcentury · layout 2 · The footer (section 12, 2026-12-18; `plans/midcentury/layout-2.md`)

`MidcenturyFooter2` / `MC2_FOOTER`, at `Footer`'s head on `s.limeTree && s.midcentury && s.v1` (hookless), the footer's second design,
*Statement*. The section's record is `notes/footer.md`, *Midcentury · layout 2 · Statement*. It is the last block of the pass; what the
proofs and the sweep inherit from it:

- **`s.v1` on the footer is the footer's own design**, not the page's layout: `FOOTER_DESIGNS` folds `arch`, setup card 2 alone writes
  it, and `seatScheme` seats it (navy on any page). The harness renders it as `cat=footer&arch=1&theme=9`; `&page=` moves nothing.
- **A *Statement* footer's seeds are one table by template** (`FOOTER2_SEEDS`; `COPY2.footer` since Headliner's section 12), and a gate that was `T.name === 'Paperback' && … d === 1`
  split in two: the table's row (`foot2`) and what is the template's alone (`pbFoot2`). A block that ran for Midcentury at both designs
  (the name's `vm.footerWordEms`) had to be told the design, or it would have overwritten the statement's fit.
- **A seed resolver that gains a design argument has callers outside `src/`**: `footerLinksSeed(themeName, design)` is read by
  `sectionVm`, `repeaterRows` and `limits.mjs` (its `seedRows` and its seed check). Grep `scripts/` too.
- **A cap row for a field the other design does not read still resolves there**: `statement`'s `Midcentury: [null, 41]` turned design 0's
  unread 36 into no cap, which the audit showed; the row is `[36, 41]`.
- **A frame block with a fixed height taller than its content** (the 768 and 390 main block) is a call for the user; taken as a
  minimum, more links or a longer statement grow into the empty room first.
- **Decoration no field hides needs no `showBadge` row**: the clay disc reads no key, so a value stored for the other footer cannot hide
  it without a control.
- **`--hvRing` on a dark band is the band's ink** (cream on navy), on real `<a>`s as on `role="button"` spans; a link follows on Enter
  and on a click, and Space on it does nothing (the published walk read `scrollY` and `document.activeElement` unchanged).
- **A published link's landing is read after the scroll ends**: at 1.1 s the far targets were still in flight (the bio 84 to 190 px
  short); at 3.5 s each stood 66 or 67 px down, under the pinned bar.

### Midcentury · layout 2 · The proofs (session 13, 2026-12-18; `plans/midcentury/layout-2.md`)

The whole page on setup card 2, no code changed. The record is the plan's *Settled in session 13 — the proofs*. What the sweep inherits:

- **The whole page's counts are the sections' sums** (inline 188 slots a width, 79 off, 4 paged; focus 293 controls; photo 15 slots at
  1440 and 13 at 768, 4 through `PHOTO_HEAD`): no two sections collide, and a later whole-page run that differs has a cause to find.
- **Per-category `limits.mjs --designs=1` flags**: header `location,faceTitle,heroCta,availability`; bio `heading,kinds.sub`; media
  `tracks.title,countLabel,totalLabel`; repertoire `heading,songs.title`; map `travelTime,fee`; and for `--check` alone video
  `videos.desc`, pricing `perks#`, form `heading`. The video's `--check` fails once by record (`who.title` at 390 at 55).
- **`specAt`'s fallback reaches 8 specs for Midcentury now** (22 after layout 1), none drawn at layout 2: `header.cardLine`, `media.cta`,
  `testimonials.rating`, `form.sub`, `footer.moreLabel` and the `footer` / `pricing` / `form` seal rows.
- **Three `in` rows have no committed reach probe** (`form.photo2`, `footer.regionLabel`, `footer.region`); a scratch probe read them.
- **`photo-probe` does not read the hover box**: a tilted card's box is measured apart (its rectangle and matrix against the card's).

### Midcentury · layout 2 · The sweep (2026-12-18; `plans/midcentury/layout-2.md`, *The sweep — the record*)

The whole page published from setup card 2 at 1440, 768, 390 and 1920: no fault, no code changed but a comment. What a later pass inherits:

- **A published walk's `requestfailed` on a track's mp3 is the walk's own**: switching or pausing a track aborts the load in flight. Read
  the `<audio>` element (`currentSrc`, `paused`), and keep console errors apart from failed requests.
- **A link under a resting pointer draws at 0.72** (`index.css`'s `a:hover { opacity: .72 }`, every template): a picture taken with the
  pointer parked on a link shows it dimmer. Park the pointer off the page before a picture.
- **The panel's focus box on a turned card** (a track's *Edit artwork* button) is the card's own box padded 5 px and turned by the
  card's matrix: measured at 1440 and 768 on both outer fan cards, and seen on the left one at 1440.
- **A Tab walk from the top of the page met no pinned-bar stop** (the bar is `inert` while the hero's is on screen); its controls are
  walked from a scrolled page, where tabbing them holds the scroll (JP-252).
- **The index of a list of buttons shifts when a click replaces one** (the video's stage becomes an iframe): select the next row by name.

