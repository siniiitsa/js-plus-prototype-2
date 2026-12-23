# Video

The section `plans/video.md` restores: a video player, drawn where Figma draws one — **layouts 2 and
4 of all five templates**, and nowhere else — which plays the artist's YouTube links on the published
page (layout 2 since `plans/video.md` rows 12 and 13, layout 4 since `plans/video-youtube-4.md`). Read
the plans for the calls (1–5, then 7–11) and which Figma node is the section; this file is what the
code does about them.

## Layout-bound: designs 1 and 3 only

`NVAR.video = 4`, with holes at designs 0 and 2, so the design index stays `layout number − 1`
like every other category. `videoDesign(i)` (`data.js`) folds a hole onto the design beside it
(`((i % 4) + 4) % 4 | 1`: 0 → 1, 2 → 3), and `pageLayout()` and `sectionVm` both go through it, so
a section that somehow carries `arch` 0 or 2 draws layout 2 or 4 rather than nothing.
`layoutChoices(cat)` is the list the sidebar's `LayoutPicker` maps over: `[1, 3]` for video (rows
"Video layout 2" and "Video layout 4"), every layout number for any other category.

- **The setup modal inserts or drops it.** `pickHeader` reads `pageOrder(i)`: card 2 (layout 2) and
  card 4 (layout 4) include `video` after `media` (`PAGE_ORDERS`; layout 4 is a new fourth row,
  layout 1's order with video after media), cards 1 and 3 do not. A page without one gets
  `{ cat: 'video', arch: 0, c: {} }` inserted; a page with one drops it when the card has none.
  **The drop writes nothing to `st.removed`**, because the modal is a one-shot gate over a page nobody has
  touched, so no Undo and no memory of it is wanted (the page the user *did* delete a video from keeps
  its entry). A dropped section that was selected clears `selectedId` and `editSheet`.
- **Add section.** `startArch(cat, removed, pageD)` opens the composer on the layout the page is on:
  `videoStartArch(pageD)` is 3 when the header's design is 3, else 1. With a `st.removed` entry it
  reopens on that section's own layout, as every category does. `addSection` seats a video with
  no remembered seat after `media`, else before the footer.
- **Delete and Undo** are the ordinary ones: `st.removed.video` keeps `arch`, `c`, `at` and `before`.
- A *Start fresh* page (`BLANK_PAGE`) and `EXAMPLE_PAGE` carry no video: it enters only through
  the modal or Add section. `PAGE_ORDERS` is the one place that stands it in a page.
- **No nav link** (call 5, user call, 2026-10-27). `CATS.video.noNav` is read by `navSectionsOf`,
  so a video neither shows in the header's nav nor reaches `NAV_MINIMAL` or `CTA_TARGETS`: the
  frames' nav has no entry for it.

## A player on the published page, a picture on the canvas

Call 2 (2026-10-27) made `Video` a picture of a player: nothing played, linked or read `s.live`.
**No layout is a picture any more.** Layout 2 lists the artist's YouTube links and plays them where
`s.live` is set (2026-10-28, *YouTube links*: Retro first, then Lime, Grunge, Editorial and Pop the
same day), and layout 4 plays the same list, one video at a time, stepped by its skip discs (the same
day again, *Layout 4 plays the list*, below). On the canvas both stay pictures of their players, by the
gallery's YouTube rule: no handler, no link, no pointer cursor. The drawn transports, clocks, bars,
volume and settings icons, *HD*, the artist row and Follow, which a link or oEmbed cannot supply, are
gone from both.

## Fields (`FIELDS.video`)

| Key | Layouts | What it prints |
|---|---|---|
| `image` | 2, 4 | The poster, 16:9: the player while the current row has no YouTube thumbnail |
| `videos` | 2, 4 | The list, `{ url, title, desc }` per row (plus `by` / `byFor`), max 6 (`VideosField`; *YouTube links*). L4 prints the playing row's title alone |
| `heading` | 4 | The band's display head. Seeds `HEADING_4.video` (*See me in action*); `TITLES.video` (*Live at Roomtone*) is the seed layout 2 printed until 2026-10-28 |
| `allCta` | 2 | *View All ›* over the list |
| `channel` | 2 | Where *View All* goes when live; filled from the videos' oEmbed `author_url` while absent |

`allCta` is JP-071's shape: the frame's own bytes, uncased, dropped when emptied. *Top music video*
is a literal. **Deleted on 2026-10-28** (*YouTube links*, the rollout): `avatar`, `description` and
`followCta`, which only layout 2's artist row and the rows' source line read, and which no design reads
since; and the same day `duration` (layout 4's clock and bar, with `VIDEO_DURATION`, `VIDEO_MARK`,
`clockAt` and `vm.videoDur` / `videoAt` / `videoPct`; *Layout 4 plays the list*). A page that stored one
keeps the key in `c`, unread.

## Photography

`RETRO_PHOTOS.video` is **`retro-video-poster.jpg`**, the Velvet Note club shot (JP-164, 2026-10-29): the singer in a red
velvet suit, the audience at tables, the trumpet and saxophone, the neon *The Velvet Note*. Frames `964:64645` (L2) and
`964:72773` (L4, inner `964:72777`) fill their player with **one file, hash `000ea835`**, at all three widths (1672 × 941,
a plain centred `FILL` / cover: the `imageTransform` they state is ignored under `FILL`), exported at 1440 wide, q60, 135 KB,
and it takes **no `FOCUS` row**. It is *not* the header's `hero` (the yellow-suit stage shot, Retro's header hash
`b74be8bc`), which this section said until session 3 of `plans/video-qa-fixes.md` (session 1 of `plans/video.md` read the
two as one); the earlier sentence that the portrait slice `stage` cut the chest off still holds for `stage`. `LIME_PHOTOS.video`
is `limeHero` too (session 2, below). `GRUNGE_PHOTOS.video` is `grungeStage`, the bio's drummer, and
it is the frame's own (session 4, below). `EDITORIAL_PHOTOS.video` is `editorialStage`, the bio's arch, and
the frame's own (session 6, below). `POP_PHOTOS.video` is `popStage`, the bio's arch, and the frame's own
(session 8, below). The list's six thumbnails are `RETRO_VIDEO_ART` (gallery 1, 2, 3, 5, 6, 7)
through `ROW_ART.video` (a seed row's `art`), until a link gives the row YouTube's thumbnail. Only the
poster is a `photoSlot` since the `avatar` field went (2026-10-28; `defaultImage`'s avatar arm is the
header's alone); the thumbnails are the seed's or the link's and carry no `data-photo` (`photo-probe
--cat video`: PASS, `--blank` and `--drop` too, no `PHOTO_OFF` row).

**The other four templates' posters, re-read against their frames (JP-164's Call 4, 2026-10-29)**, every player instance at
L2 and L4 and all three widths, by the largest image fill's hash: **no mismatch.** Lime `51d68654` (`limeHero`, and the
header's own hero hash at layout 2, so the one template whose poster *is* its header's photo is the one that reads so) ·
Grunge `8031d0f3` (`grungeStage`, the bio's drummer) · Editorial `9d20fe0d` (`editorialStage`, the bio's arch) · Pop
`51d06990` (`popStage`, the bio's arch), each different from that template's header hash (Editorial `ae069c14`, Pop
`f70d25d3`). Two stray masters are the mode leaks already recorded, not posters: Lime's 390 L4 inner `977:9010` (`000ea835`,
Retro's) and Editorial's 768 L4 inner `971:9555` (`8031d0f3`, Grunge's). Retro's six instances are all `000ea835`.

## Caps (`node scripts/limits.mjs video`, Retro; Lime's layout 2 in session 2; Grunge's layouts 2 and 4 in sessions 4 and 5; Editorial's layouts 2 and 4 in sessions 6 and 7; Pop's layout 2 in session 8, its layout 4 in session 9)

| Field | Cap | Measured |
|---|---|---|
| `heading` | 20 (L4) | L4's 30 at 1440 would take a second line; 390 binds at 20. Its L2 seats are `null` since 2026-10-28 (the measures below are history) |
| `duration` | — | Deleted 2026-10-28 with layout 4's foot band (it was 8, a time, held to its shape) |
| `allCta` | 16 | Measured 39 at 390, a pill drawn ×4 its frame width there — judged, as the other pills are |
| `IDENTITY_CHARS.video.title` | — | The artist's name in layout 4's top bar until 2026-10-28 (Retro 54, Lime 50, Grunge 55, Editorial 29, Pop 35); the row is deleted, since neither layout prints the name now. The same seats are `videos.title`'s at L4 |
| `videos.desc` | 63 (L2, all five; L4 draws none but lists the box, so it keeps L2's 63: the copy is L2's) | One ellipsized line under the stage's title; the 390 box binds (Retro 157 / 122 / 63, the four 138–153 / 114–122 / 63) |
| `videos.title` | Retro 50, Lime 39, Grunge 46, Pop 29, Editorial 21 (L2); Retro 54, Lime 50, Grunge 55, Editorial 29, Pop 35 (L4) | L2: two lines of the row title, then the clamp (`limits.mjs` gives `videos.title` one extra line, `EXTRA_LINES`). Pop's and Editorial's seeds already take two lines in Titan's and Gloock's capitals. L4: the top bar's one ellipsised line beside the arrow, 390's box binding on all five (`EXTRA_LINES` inert: the seat is `nowrap`) |

Lime's layout 2 measured 82 for `heading` (Retro 64: the label face is narrower, and 390's box binds),
64 for `description` (prose; the 69-character seed fits at 390, so the cap stays the seed's length and
`--check` reports *floor*, as on Retro), 36 / 37 / 22 for `allCta` / `followCta` / `duration` (held to
16 / 16 / 8 by the judgements above) and 49 for `IDENTITY_CHARS.video.title`, Retro's own number. So
`heading` and the identity row carry a `Lime` entry. **Lime's layout 4 (session 3)** measured `heading`
19 (390 binds, a two-line wrap; 28 at 1440, 24 at 768 — Retro's 20), `duration` 39 at 390 (held to 8, a
time) and `IDENTITY_CHARS.video.title` 50 (149 / 96 / 50; Retro's 54); `--check` and `--seeds`: 0 failing,
0 over.

**Grunge's layout 2 (session 4)** measured `heading` 91 (390's box binds; Anton in capitals is narrower than
Lime's face, so `Grunge: [null, 91, null, 20]`, the layout-4 slot Retro's default until session 5), `description`
64 prose / the seed's 69 as the cap (*floor*, as Retro and Lime), 41 / 40 / 70 for `allCta` / `followCta` /
`duration` (held to 16 / 16 / 8) and `IDENTITY_CHARS.video.title` 49 (138 / 114 / 49 at 1440 / 768 / 390,
Retro's and Lime's number; a `Grunge: [null, 49, null, null]` row, since the theme had none and an unlisted
theme has no cap at all). `--check` and `--seeds`: 0 failing, 0 over.

`--seeds` and `--check`: no seed over its cap, no capped field failing. A video prints neither the
header's kicker, location nor tags, and has no seal (`who.*` probes: unseen).

## Retro measures (session 1)

Rendered section heights in the preview harness, at the 1180 / 768 / 390 columns: layout 2 716 / 1110 / 1114,
layout 4 897 / 627 / 363. The Figma L4 bands are 1155 / 635 / 375 at 1440 / 768 / 390 and Retro's L2 instances
782 / 1112.2 / 1101.8 (the band's own padding is the difference at 1440, and the editor draws that frame at
0.82). The composition matches the screenshots of both frames; contents land within a few px of the
transcription, and a pixel-level re-measure is each template session's own gate. (Retro had
no template session of its own, so its `vm.pad` seams were not re-measured until session 11: see *Retro seams*, below.)

## Lime · layout 2 (session 2, 2026-10-27)

Frames: `964:64588` 1440×782 · `986:11856` 768×1123.2 · `986:11875` 390×1125.8, all *Video Players — A ·
Dashboard player*. (Session 2's prompt named `964:72871 · 971:5436 · 977:9010` and bands `964:72867 …`;
those are Lime's **layout 4** instances and bands, session 3's, and were not fitted here.)

- **The gate is `s.lime`**, a `lime` const inside the shared `s.v1` branch, not `s.limeTree`: Grunge,
  Editorial and Pop keep rendering the flat arm until their own sessions, and the digest proves it (the
  other four themes' video renders are byte-identical). Session 4 widens `s.lime` to `s.limeTree` where
  Grunge's frame agrees, as every Lime section was.
- **Dress, every value a bound token** (Lime's layout-2 frames bind them): player radius 50 at all three
  widths (Retro's is 40); `cream` → `s.box1` and `creamInk` → `s.tx`, which seats the panel, the time
  badges, the thumbnail play discs, the transport and action discs and the progress track; every disc
  but the Follow pill is held by `1px solid s.stroke1` (a hairline, it does not ramp) and the pill is the
  bare `box/1`; **the panel has no outline** (Retro's 3px rust is gone) and radius 13 (`radius/control`) at
  all three widths, padding 14 / 30 / 10 exactly (no stroke to subtract); row titles `s.ac` on `s.display`
  (`sem/text/1`, acid green on the olive box, where Retro's flat arm took the paper's ink); the artist
  row's rule `s.stroke1`; avatar wells `s.box1` (40) and `s.box2` (19.8). `hard()` draws nothing off Retro,
  so the action discs throw no block.
- **Type is `s.*` at every width**: Lime's ramp is already the frame × 0.82, and the three masters' text
  boxes agree with it (label 24 → 17 → 13, list 24 → 19 → 18, body-md 14 → 13 → 13, body-sm 13 → 13 →
  12), so `labelMd` / `list` / `bodyMd` / `bodySm` replace Retro's hand-ramped literals under `lime`. Boxes
  still go through `u()`. Unlike Retro's, Lime's row title is *smaller* at 390 than at 768 (19 → 18).
- **Glyphs are the frame's own vectors**: the transport's skip is `LimeSkip` at 13.022 (the same 1.91 : 1
  as layout 1's 16.03 × 8.39), the pause two 2.686 bars 3 apart (8.37 × 11.19, written in the branch), and
  the thumbnails' play is the 24 disc's triangle (8.2 × 9.5, a hair right of centre). They shrink with the
  transport's disc at 390 (22 / 28). The top-corner and action glyphs stay lucide, as Retro's.
- **Narrow thumbnails are 154 × 88** (Retro's code says 150): the metadata states 154 at both 768 and 390.
- **No effect anywhere**: the Player, the bar and the panel carry no glow or shadow at any width (the
  radius-14 glow in Lime's layout-2 plan is the *media* bar's). **No `SCHEMES_OF` row**: Lime carries no
  `schemes` and the plan has the video inherit Scheme 1, so there is nothing to seat (Grunge's, Editorial's
  and Pop's sessions will find a row to add where their frames state one).
- **Poster: the hero, `limeHero`** (hash `51d68654`; the stand-in was the bio's portrait slice). The 768 and
  390 masters fill it as a plain centred cover, the 1440 one's `CROP` is centred on it vertically (y .109 to
  .891 of the source), and the player is always wider than the 1.5 source, so the cover reads only the y
  axis: **no `FOCUS` row is needed** (the video's `Photo` passes no `objectPosition`, and `limeHero`'s existing
  '30% 50%' is an x this box never reads). **The 1440 fill is also mirrored** (`imageTransform` x scale −1,
  and its 12% tighter y window squashes the aspect): declined, since the 768 and 390 masters and all three
  of Retro's are the unmirrored `FILL`, `Photo` has no flip, and an uploaded poster must never be turned.
  **This moves Lime's layout 4**, whose poster is the same field (the digest's arch 2 and 3 differ by this
  alone); session 3 reads its own crop.
- **Thumbnails and avatar stay as Retro's**: the six stills are `RETRO_VIDEO_ART`. The frame's first
  thumbnail is `3a59b4d1`, Lime's gallery spotlight, which the seed deliberately leaves out. The artist
  row's circle (`b35b6507`, also thumbnails 2 and 6) is a stock portrait in the frame; ours is the artist's
  own `avatar`, since the circle names the artist.
- **The seam** is a `video` row in `vm.pad`'s layout-2 inset table (Lime alone): the frames pad the content
  56 / 60 / 40 each side, so the section stands flush on the media above and the repertoire's sheet below,
  where `padY` (80 / 56 / 44) stood it 80 off at 1440. The 1440 foot is 56 − 13: the frame's 670 stage clips
  the artist row's padding and ours does not. Section heights 642.3 / 1123.6 / 1124.4 against the frames'
  782 × 0.82 = 641.2, 1123.2 and 1125.8; player 734 × 428.4 (frame 896 × 522.9 × .82), panel 321 wide at
  1440. The 390 frame's artist row carries a `#141414` fill that is invisible on the `#15180F` page, a leak
  not drawn; its 370 × 1 "rule" at y 67 is the flex spacer, not a line.
- **Probes** (`--theme Lime --layout 2 --width 1440,768 --cat video`): `inline-probe --check` PASS (5 slots
  hit, 0 wrong, nothing unledgered, as Retro's); `photo-probe --check`, `--blank` and `--drop` PASS (2 slots
  hit). `page-check.mjs Lime 1,0,2,3`: no console error or warning, no 390 overflow, the video on cards 2
  and 4 only. The digest (Lime, every section, three widths; the other four themes' video) moved nothing
  but Lime's video.
- `&n=` has no video entry in the harness: there is no list to empty (call 4).

## Lime · layout 4 (session 3, 2026-10-27)

Frames: band `Frame 318` `964:72867` 1440×1186 · `971:5432` 768×654 · `977:9006` 390×387, inner *Cinematic
minimal* `964:72871` 1328×754 · `971:5436` 708×402 · `977:9010` 370×209. Band: Section y 156 / 60 / 60, x 56 /
30 / 10, head 116 / 72 / 48 tall (Bebas Neue 130 / 81 / 54 at leading .89, `sem/text/1`), head → instance 60 /
60 / 30, foot 100 / 60 / 40 under the player, fill `sem/bg` `#15180F` (the page). Retro's band is the same
numbers (its head is 85 / 53 / 36 tall, so the heights differ; the insets do not). Rendered section heights in
the harness: **972 / 654 / 387** against the frames' 1186 × 0.82 = 972.5, 654 and 387.

- **The gate is `s.lime`**, a `lime` const at the top of `Video`'s `v3` branch, as session 2 did for `v1`;
  Grunge, Editorial and Pop keep the flat arm. The dress is bound tokens: discs, the progress track and the chips
  `s.box1` (`#2E3928`), glyphs and the played fill `s.ac`, every line of type on the photograph `s.tx`
  (`#F2FFD0`, text/2), no stroke or effect anywhere. Type is the Lime ramp (`s.dispLg` 107 / 81 / 54, `s.list`
  20 / 19 / 18 for the name, `s.bodyLg` for the arrow, `s.bodySm` and `s.chip` for the clocks and *HD*), and
  matches the frame's text boxes at every width. The transport is `LimeSkip` at 13.022 (the glyph layout 2
  uses) and the two-bar pause in the branch (the 40 / 64 / 40 discs do not shrink, so the glyphs take `z`
  alone).
- **Three things read off the masters and overridden**, each toward the section's own legibility:
  1. **The 390 instance is in Retro's mode** (the instance's mode collection is the one Retro's pages set
     and the band's is not): Soulway, `#EAD7B8` / `#FAECD5` / `#C8461C`, `#111111` clocks, a different
     photograph (`000ea835`) and a 13 px name. A leak; nothing is read off it, the 390 takes the 1440 and
     768 tokens and Lime's ramp (its name is 18, where the frame's 13 is Retro's `size/list`).
  2. **The Mobile variant binds the head band's type to `sem/bg`**, which under Lime is the page's near
     black on the poster. All three widths take `s.tx` (text/2), as 1440 and 768 do.
  3. **The Desktop and Tablet variants bind the progress fill to `box/1`**, the track's own colour, so the
     frame's bar shows no played portion. The fill stays `s.ac` (Retro's rule: a played bar that cannot be
     told from the unplayed one is a defect, and the clock beside it says 02:04).
- **The 768 instance clips its own composition**, as Retro's does (708 × 402 over a 567 tall child at
  y −82.5, `overflow-clip`): its render is three discs and a photograph, with the name, the playhead and the
  clock cut away. Overridden the same way, the whole composition at all three widths.
- **Poster: `limeHero` confirmed** (`51d68654`, the L4 instances' own hash at 1440 and 768; 390's `000ea835` is
  the Retro-mode leak above). The 1440 fill is a `CROP` mirrored on x (`imageTransform` −1) with a .109–.891 y
  window, the 768 a plain `FILL`: **the mirror is declined** exactly as in layout 2 (the same hash and the same
  transform; the 768 master and Retro's three are unmirrored, `Photo` has no flip, and an uploaded poster must
  never be turned). The player is always wider than the 1.5 source, so the cover reads the y axis alone and no
  `FOCUS` row is needed. `Photo backdrop` stands under it (the frame's `box/3` `#101309` ground).
- **Left out, as at Retro**: the *551 539 views* count and *— Late Lights* after the name (`vm.title` is the
  head above, so the bar is the arrow and the artist's name).
- **The band's own padding is a Lime row in `vm.pad`**, `d === 3` — the first (layouts 1 and 2 had tables;
  layout 4 had none, every section standing on `padY` or its own sheet's bleed). `video` pads 156 / 100 at
  1440 (× 0.82, 128 / 82), 60 / 60 and 60 / 40 over `padX`, where `padY` gave 80 / 56 / 44. The neighbouring
  sheets (media's olive, the gallery's lime) bleed to their own roots' edges, so the video root's padding *is*
  the band's.
- **The lens where the video was, re-fitted** (Lime's layout-4 plan, open question 1, and its 2026-09-18 stage
  call, which this does not reverse). **Old seam:** the media's foot arc was dropped (the sheet ends square)
  and the gallery's head arc was recoloured to the media's olive `s.box1`, so a page with no video band
  showed olive → olive arc into lime with no lens. **New seam, while a video stands between them:** the
  frame's own: the media draws its foot arc in the page `s.bg` (the dark dome up into the olive), and the
  gallery's head arc is `s.bg` (the dome into the lime), both meeting the band's `#15180F`. The frame's
  gallery arc is `box/3` `#101309` at 1440 and `sem/bg` at 768 and 390 (a 5-in-255 difference, named by the
  gallery's session and not drawn). **A page whose video was deleted, or never added, keeps the old seam**,
  which means a section can now see its neighbours: `sectionVm({ above, below })` takes the categories of the
  sections either side (the canvas and `PublishedPage`, the two callers that hold the page's array, pass
  them; the harness takes `&above=video` and `&below=video`), and resolves `vm.videoAbove` / `vm.videoBelow`.
  Callers that pass none (the layout picker's thumbnails, the setup modal's cards) fall through to the old
  render. The media's foot arc is `ArcEdge` `side="bottom"` (`!grunge && !ed && !pop`, and `ArcEdge` draws
  only under Lime anyway); the gallery's head arc picks its colour on `s.videoAbove`. *(Not a call put to the
  user: the 2026-09-18 call stands for every page without a video, and the alternative, restoring the
  frame's seams unconditionally, would bring the lens back when a video is deleted.)* Checked in the editor
  at Desktop / Tablet / Mobile on card 4 and after deleting the video.
- **Probes** (`--theme Lime --layout 4 --width 1440,768 --cat video`): `inline-probe --check` PASS (2 slots hit,
  nothing wrong or unledgered); `photo-probe --check`, `--blank` and `--drop` PASS (1 slot hit, the poster).
  `page-check.mjs Lime 3,0,1,2`: no console error or warning, no 390 overflow, the video on cards 2 and 4
  only (`sections390` heights, video 387).

## Grunge · layout 2 (session 4, 2026-10-27)

Frames: *Video Players — A · Dashboard player* `964:64626` 1440×782 · `986:13761` 768×1112.2 · `986:13780`
390×1119.8 (the planning table's ids, as written; layout 2's nodes are the instances themselves, no band).
`explicitVariableModes` on all three is `1 · Primitives: Static Youth` — **no mode leaks into the 390**
(session 3's trap, checked and absent). Same tree as Retro's and Lime's at all three widths (the 390 puts the
artist row's two halves on two lines, the panel under, the list two to a line).

- **The gate is `(s.lime || s.grunge)`**, `const lime = s.lime || s.grunge` plus `const gr = s.grunge`, not
  `s.limeTree`: the family flag is true for Editorial and Pop, whose frames are not fitted, so it would have
  turned Lime's dress on for them. Editorial's and Pop's sessions widen to `limeTree` (or add their own `ed` /
  `pop` arms) when they fit theirs. Grunge carries no `schemes`, so there is no `SCHEMES_OF` row.
- **Where Grunge takes Lime's arm** (all bound tokens, read off the walk and resolved against `THEMES[2]`):
  page `s.bg` `#000000` (`190:130`; the bar), box `s.box1` `#1A1A1A` (`290:138`; panel, discs, badges, track,
  both avatar wells and the Follow pill), well `s.box2` `#383838` (`346:188`; the list's small circles),
  `s.tx` white (`190:133`), hairline `s.stroke1` white .15 (`290:142`; every disc, the artist row's rule),
  `s.ac` `#DF262C` (`290:128`; the progress fill, the row titles **and the panel's ring** — one variable, so
  it is the accent, not `stroke/2`'s pure red). The ramp is Lime's rule: `THEME_RAMP.Grunge`'s `labelMd` 16 /
  14 / 13, `list` 20 / 19 / 18, `bodyMd` 11 / 13 / 13 and `bodySm` 10 / 12 / 12 are the frame's 20 / 14 / 13,
  24 / 19 / 18, 14 / 13 / 13 and 12 throughout. Glyphs are Lime's vectors (the skip is the same 13 × 6.8,
  1.91 : 1; the pause the same 8.4 × 11.2; the thumbnail triangle the same 8.22 × 9.5, apex x 17.48 on the 24
  disc). No effect anywhere in the tree, so `hard()` and the glow rule have nothing to do.
- **Where Grunge differs (the `gr` arms):**
  1. **Player radius 15** at all three widths (Lime 50, Retro 40), through `u()`.
  2. **The panel is held by a 1px `s.ac` ring** and radius 8 (`u(8)`), where Lime's has no outline and 13. The
     frame's 14 / 30 / 10 inset is from the box's outer edge, so the CSS padding is `calc(… - 1px)`.
  3. **Transport discs are not all circles**: skip back and forward R17 (a circle), the pause and the volume,
     maximize and ⋮ discs **R8** (a rounded square on 28; 6.2 on the 390's 21.7 disc). `sq` in the branch.
     The two top-corner discs and the four action discs stay circles (R17, R18). At 390 the disc is **21.7**
     and the bar's padding 8 (the bar is 37.7 tall); Retro's and Lime's 22 and 7 are untouched.
  4. **The thumbnail's play disc is R8 on 24** (R5.4 on the narrow masters' 21.1) and the narrow masters' time
     badge is its own 32.5 × 14.8 box (8.55 type, 1.42 / 4.27 padding, radius 2.8) on a 10 inset, the disc on
     10 / 9.4. The narrow triangle is **its own 7.46 polygon, not a scaled one** (apex 14.28, 10.55 on the
     21.1 disc: `M14.283 10.5507 L8.6845 13.783 L8.6845 7.3184`).
  5. **Narrow thumbnails are 150 × 86**: the masters state 150, Lime's 154. The `'154px'` ternary is now
     `s.lime`, so Lime is byte-identical.
  6. **Row titles are Anton at `faced(s, list)`, `facedLh(1.2)`, uppercase** (the `list` key takes no
     `distressed()`). The frame states `textCase: ORIGINAL` on them, but Stones Crush is all capitals; "Music
     video" (UPPER) goes through `labelStyle`, which already does the same.
- **Three overrides named**, each toward what the artist typed or what reads: (a) the progress fill is 200 / 215
  at 1440 and the *whole* track at 768 and 390, which contradicts its own 02:05 / 03:57; kept `s.ac` at
  `videoPct`, as at Retro and Lime. (b) The artist row's `#141414` fill is **hidden** in all three masters (the
  leak Lime's narrow masters carry too) and not drawn. (c) The frame's viewcounts, follower count, like pair,
  verified tick and the 👁 / 🔖 / 🔗 / 🔔 emoji are Retro's dropped metrics and Retro's lucide icons again.
- **Poster: `grungeStage`, the frame's own, and the stand-in stays.** The player's hash `8031d0f3` is the bio's
  drummer (photos.js: "the bio's portrait (8031d0f3, the drummer)"), 820 × 1024 (4 : 5). So the poster is the
  whole source and needs no export. **The crop is the open call, and the answer is the file's existing
  `FOCUS` row, not a new one.** The player's 1.713 box over a 0.8 source reads a window 46.7% of the height. The
  1440 master's `CROP` is that window at y .087 to .554 (`object-position` ≈ `50% 16%`, the three musicians'
  faces in); the 768 and 390 masters are a centred `FILL` (y .267 to .733), which cuts the drummer at the brow.
  `grungeStage` already carries `'50% 25%'` (window .133 to .600; the gallery tiles' rule: *a top anchor left
  him at the tile's foot*), which keeps the head at every width and is ~5% of the height off the 1440 crop. So the
  video's `Photo` reads `s.imagePos` **under Grunge alone** (`objectPosition: s.imagePos`; undefined for an
  upload, so an upload stays centred, JP-129): the narrow masters' centred fill is the frame, and this departs
  from it on purpose, the way every `FOCUS` site does. Not read for Retro, Lime, Editorial or Pop, because a
  style attribute appearing on another template's poster is a digest diff even where it renders the same
  (`limeHero`'s `30% 50%` included); sessions 6 and 8 read their own. Changing the string would move the bio
  and the gallery (one string per file), so the nine-point difference from the 1440 crop is the cost.
  **Thumbnails stay `RETRO_VIDEO_ART`** (the frame draws Retro's colour stills too: hashes `b073b46f`,
  `3f0c98b4`, `8f69a4a6`, `b35b6507`; the first, `3a59b4d1`, is the gallery spotlight the seed leaves out, as at
  Lime), colour pictures on a template whose rule is "none in colour" — the frame's, so followed, and recorded
  here. **The artist's circle is the `avatar`** (`grungeHeaderAvatar`), not the frame's `b35b6507` stock portrait.
- **The seam** is a Grunge row in `vm.pad`'s layout-2 table: `video: [[56, 49], [60, 60], [40, 40]]`. **Old seam:**
  no `video` row, so the section stood on `padY` (80 / 56 / 44 each end): sections 715.4 / 1104 / 1125.5 against
  the frames' 782 × 0.82 = 641.2 / 1112.2 / 1119.8 — 74 too tall at 1440, 8 short and 6 over at the narrow
  two. **New seam:** 641.4 / 1112 / 1117.5 in the harness; in the whole page (card 2) the neighbours land on
  their frames: at 1440 media 966 (965) → video 782 (782) → repertoire 793 (792), and at 390 media 1438 (1438)
  → video 1118 (1119.8) → repertoire 594 (594). The 1440 foot is 49 where Lime's is 43: the clip takes the 7
  off the artist row (56 − 7), and Grunge's caption is a shorter box than Lime's (the label face), which Lime's
  extra 6 made up. 390 is 2.3 under the frame's 1119.8 (the caption box), left, as Lime's was 1.4 under.
  The repertoire's sheet (`#1A1A1A`) and the media's `#171716` panel on the black page both meet it flush, as
  the frames stand them; no seam is drawn between them in Grunge's layout 2, so there is nothing to re-fit but
  the inset.
- **Probes** (`--theme Grunge --layout 2 --width 1440,768 --cat video`, on the committed tree `d1556db` and
  its caps commit): `inline-probe --check` PASS (5 slots hit at both widths, nothing wrong, unledgered or
  unreached); `photo-probe --check`, `--blank` and `--drop` PASS (2 slots hit, the poster and the avatar).
  `page-check.mjs Grunge 1,0,2,3`: no console error or warning, 390 overflow 0, the video on cards 2 and 4 only,
  the setup modal's four cards. The two-server digest against `433be5e` (720 renders, five themes, three widths, port normalised) moved only
  Grunge's video at arch 0 and 1 (layout 2's folded pair): Grunge's arch 2 and 3 (layout 4), the other four
  themes' video and every other section are byte-identical. (`page-check`'s card keys are 0-based designs, so
  the layout-2 card is key `1`, the one given the full walk; key `2` is layout 3's page, no video.)
- `&n=` has no video entry in the harness (call 4), so there is no emptied-list render; `description`,
  `allCta`, `followCta` and `duration` emptied are the Retro and Lime behaviours.

## Grunge · layout 4 (session 5, 2026-10-27)

Frames: band `Frame 318` `964:72962` 1440×1186 · `971:7956` 768×654 · `977:12183` 390×380, inner *Cinematic
minimal* `964:72966` · `971:7960` · `977:12187`. Band `sem/bg` `#000000` (Scheme 1) at all three; Section y 156 / 60 / 60,
x 56 / 30 / 10; head Stones Crush 130 / 81 / 46 at .89 (116 / 72 / 41 tall, `sem/text/1` `#DF262C`); head → instance
60 / 60 / 30; foot 100 / 60 / 40. The 390 band carries the stray 1554×581 `Vector` `977:16056` (below).

- **No mode leak, and no trap bound wrong.** All three instances are `1 · Primitives: Static Youth` (Lime's 390 was in
  Retro's mode); the bar's `←`, the name and every clock bind `sem/text/2` white at all three widths (Lime's Mobile
  variant bound the head band to `sem/bg`); the poster is the same `8031d0f3` at all three. Still true as at Lime: the
  768 instance clips its own composition (708×402 over a 567 child at y −82.5) and is drawn whole; the 02:05 / 03:57
  clocks and a progress fill of 364 / 369 / 59 of the track disagree, so the fill stays `s.ac` at `videoPct`.
- **The gate** is the pair again: `const gr = s.grunge`, `const lime = s.lime || gr` at the head of `Video`'s `v3`
  branch, never `s.limeTree`. Everything bound resolves through Lime's keys: discs, chips and badges `s.box1`
  (`#1A1A1A`), type `s.tx` white, glyphs and fill `s.ac` (`#DF262C`, the skip and pause marks bind `sem/text/1`), the
  Lime vectors (`LimeSkip` 13.022, the two-bar pause), the player's radius 30 (the instance's; the inner 8 is clipped),
  no stroke and no effect anywhere in the tree.
- **Where Grunge is its own (`gr` arms): five.** (1) **The progress track is `sem/box/2` `#383838`** (`s.box2`), where
  Lime's binds `box/1` (a `track` const; the discs keep `cream`). (2) **The volume and settings chips are 26 with
  `radius/control` 8**, rounded squares, where Lime's is the 14 circle (`u(gr ? 8 : 14)`; the skip and pause discs are
  still circles, R20 / R32). (3) **The head and the artist's name are Anton** (`faced` / `facedLh` / uppercase; the head
  through `distressed`, the name's `list` key not): 80.25 / 60.75 / 34.5 px over the frame's 116 / 72 / 41 line boxes.
  (4) **The poster reads `s.imagePos`** (layout 2's reading, below). (5) **The 390 head tear** (the seam).
- **Poster: `grungeStage`, the frame's own (`8031d0f3`, the bio's drummer), and no new FOCUS row.** The same hash and
  the same crops as layout 2 (1440 a `CROP` at y .087 to .554, the two narrow a centred `FILL`), so the video's `Photo`
  reads `s.imagePos` under Grunge alone (`objectPosition`; an upload has none and stays centred), exactly session 4's
  call: the existing `'50% 25%'` keeps the faces at every width and is ~5% of the height off the 1440 crop. Not read for
  any other template. Row art and the avatar are not drawn in layout 4.
- **The seam is the neighbour read the plan expected, and it is small.** The frames' two Grunge seams were *already
  drawn* by the media (a red head tear and a black foot tear at 1440 and 768, none at 390) and the gallery (a black head
  tear, 67.8 × .82 / 66.3 / 36.3) and neither moves: the black foot tear meets the video's black band as it met the
  gallery's black head tear, and the gallery's black tear hangs from the black band into the red. **Old seam** (a page
  with no video, kept): the two black tears read as one dark torn band about two depths deep at 1440 and 768, and at 390
  the media's `#171716` met the gallery's tear on a straight edge, 23 in 255 (the gallery's session named both).
  **New seam, with a video between:** the black band separates the tears at 1440 and 768, and at 390 the frame's one
  extra seam comes back: `977:16056`, a Scheme 2 `sem/bg` (`#171716`) `Vector` off the band's top-left of which 32.2
  stands inside, so the media's dark band hangs into the black in a torn edge. It is `TornEdge grunge side="top"`,
  height 32.2, `#171716` (the bio's foot tear's literal: Scheme 2 has no vm key), drawn in the video's root at 390 only
  and **only while the media stands directly above** (`vm.mediaAbove`, `above === 'media'`, the third neighbour key
  beside `videoAbove` / `videoBelow`): a video reordered away from the media keeps no half a band. So **neither the media
  nor the gallery changed for Grunge**: `&below=video` and `&above=video` digest to zero for them, and the new key's
  only reader is Grunge's video at 390.
- **`vm.pad`'s `d === 3` video row is Grunge's too** (Lime's `[[156, 100], [60, 60], [60, 40]]`, the frame's own, the
  condition now `Lime || Grunge`). **Old seam:** no Grunge row, so `padY` (80 / 56 / 44 each end) and Lime's flat-arm
  head: sections 897 / 627.4 / 362.6, 75 / 26.6 / 17.3 under the frame. **New:** **972.1 / 654.0 / 379.9** against the
  frames' 1186 × .82 = 972.5, 654 and 380 (the 390 head is 41, Lime's 48), and in the whole page (card 4, `page-check`)
  media 1006 → video 380 → gallery 711.
- **Caps (`limits.mjs video --themes=2 --designs=3`).** `heading` **25** (390 binds, a two-line wrap; 32 at 1440, 27 at
  768; `Grunge: [null, 91, null, 25]`), `duration` 39 at 390 (held to 8, a time), `IDENTITY_CHARS.video.title` **55**
  (163 / 105 / 55; `Grunge: [null, 49, null, 55]`). `--check` and `--seeds`: 0 failing, 0 over.
- **Probes** (`--theme Grunge --layout 4 --width 1440,768 --cat video`, on the committed tree `56c320b`): `inline-probe
  --check` PASS (2 slots hit at both widths, nothing wrong, unledgered or unreached); `photo-probe --check`, `--blank`
  and `--drop` PASS (1 slot, the poster). `npm run build` clean. `page-check.mjs Grunge 3,0,1,2`: no console error or
  warning, 390 overflow 0, the video on the layout-2 and layout-4 cards only, the setup modal's four cards. The
  two-server digest against `b219803` (720 renders, five themes, three widths, port normalised): **only Grunge's video
  at arch 2 and 3** (layout 4's folded pair) moved; the other four themes' video, Grunge's layout 2 and every other
  section are byte-identical; `&below=video` / `&above=video` over media, gallery and video: again only Grunge's video;
  `&above=media` moves Grunge's 390 video by one `svg` (32.2) and its `path`, and nothing at 1440 or 768. SVG fills are
  the digest's blind spot, so the arcs were proved by pictures (media → video → gallery at all three widths).

## Editorial · layout 2 (session 6, 2026-10-27)

Frames: *Video Players — A · Dashboard player* `964:64607` 1440×782 · `986:15666` 768×1111.2 · `986:15685` 390×1118.8
(layout 2's nodes are the instances themselves, no band). Same tree as Retro's, Lime's and Grunge's at all three widths.

- **No mode leak, no scheme seat.** All three instances are `1 · Primitives: Sienna Vale`, and `resolvedVariableModes`
  gives `2 · Scheme: Scheme 1` at the root and at every node walked (the only explicit mode on any node is the
  Primitives one on the instance root). Every bound colour resolves in Scheme 1: `sem/bg` `#F6F0E8`, `box/1`
  `#FFF9F2`, `box/2` `#EDE6DC`, `text/1` `#C86E52`, `text/2` `#141414`, `stroke/1` `#141414` (opaque), `stroke/2`
  `#C86E52`. **So `SCHEMES_OF.Editorial[1]` gains no `video` row** (a section with no row stands on Scheme 1, and
  the digest and the harness agree), no `[desktop, tablet, mobile]` triple is needed, and nothing in the section
  reads `s.onScheme[n]`. The 768 instance clips nothing here: its composition is the whole 708 × 991.2 frame (Lime's
  layout-4 instance clipped its own child; this one does not).
- **The gate is `s.lime || s.grunge || s.editorial`**, three flags in the `v1` branch (`ed`, `gr`, `lime`, plus
  `gd = gr || ed`), never `s.limeTree`: it is true for Pop, whose frames are not fitted. **Editorial takes Lime's
  bound tokens** (`cream` → `s.box1`, `creamInk` → `s.tx`, the `hair` stroke on `s.stroke1`, the list's small circles
  `s.box2`, the thumbnail's ground `s.bg`, the row titles `s.ac`), **Grunge's sizes** (`gd`: the 21.7 narrow discs on an
  8 padding, the narrow thumbnail's own 32.5 × 14.8 badge and 7.46 triangle, 150 thumbnails, the row titles `faced` and
  uppercase — Gloock at `faceK` .967 in capitals, as Fisterra Fora's all-caps) and is **its own in six places** (`ed`):
  1. **Nothing is rounded.** The player (`Player` carries no radius), the panel (`radius/sharp`) and the transport bar
     (`radius/sharp`: a paper rectangle on the photograph, where Lime's and Grunge's are 999 pills) are square, and so
     are the thumbnails (no radius on the frame).
  2. **The panel's ring is dashed 10, 10, 1px `text/1`** (`s.ac`), and **the artist row's top rule is dashed 10, 10, 1px
     `stroke/2`** (`s.stroke2`, which is `#C86E52` here: Lime's and Grunge's rule is `stroke/1`). Both are `DashRule`s at
     the node's pattern × 0.82 on desktop (`10 * z`), the panel's `side="all"` radius 0, the row's `side="top"`. The
     frames state the panel's 14 / 30 / 10 inset and the row's 15 from the outer edge with the stroke inside, so neither
     takes a border out of its padding (Grunge's solid ring does, `calc(… − 1px)`); both boxes are `position: relative`
     for the overlay.
  3. **Three discs are circles, three are R6.** Skip back, skip forward and pause are circles (the pause is `radius/card`
     16 on 28, a circle all the same), as are the two top-corner discs, the action discs and the Follow pill;
     **volume, maximize and ⋮ are `radius/control` 6** (4.65 on the 390's 21.7, `sq` scaled as Grunge's), where Grunge's
     R8 includes the pause (`sqPause`: only `gr` carries it).
  4. **The thumbnail's play disc is R6** (R4.1 on the narrow masters' 21.1, the frame's 4.08), 10 from the right and
     9.1 from the foot of our 85.7 box (Grunge's literal 9.4 is its own).
  5. **The poster reads `s.imagePos`** (below).
  6. The 390 bar's stroke is .78 in the frame, 1px here as Grunge's: not drawn.
- **Three overrides named**, each toward what the artist typed or what reads: (a) the progress fill is 200 / 215 at 1440,
  215 / 215 at 768 and 65.9 / 65.9 at 390, which contradicts its own 02:05 / 03:57: kept `s.ac` at `videoPct`, as
  Retro, Lime and Grunge. (b) The artist row's solid fill is hidden in all three masters (the leftover Lime's and Grunge's
  masters carry too) and not drawn. (c) The dropped metrics (the viewcounts, `22.7M followers`, the like pair, the
  verified tick and the 👁 / 🔖 / 🔗 / 🔔 / 🔊 / ⛶ emoji), which are Retro's, and lucide's icons again.
- **Poster: `editorialStage`, the frame's own, and the stand-in stays.** The player's hash `9d20fe0d` is *the bio's arch*
  (photos.js), 820 × 1025 (4 : 5), so the poster is the whole source and needs no export. The 1440 master is a `CROP`
  at y .065 to .532 (`imageTransform` 0.467 / 0.065, no mirror — Lime's was mirrored and declined); the 768 and 390
  masters are a centred `FILL` (y .267 to .733), which **drops the head** and draws a chest, a belt and a microphone
  (the 768 and 390 screenshots). So the video's `Photo` **reads `s.imagePos` under Editorial too** (`gd`): the file's
  existing `'50% 0%'` (window 0 to .467) keeps the face at every width, 6.5% of the height off the 1440 crop. **No new
  `FOCUS` row**: one string per file would move the bio's arch and the gallery's, and `'50% 0%'` already serves this
  box. An upload has none (`s.imagePos` is undefined) and stays centred, JP-129. Not read for Retro, Lime or Pop: a
  style attribute appearing on another template's poster is a digest diff. **Thumbnails stay `RETRO_VIDEO_ART`** (the
  frame draws Retro's colour stills — `3a59b4d1` the gallery spotlight, `b35b6507`, `b073b46f` — as Lime's and
  Grunge's do), **the artist's circle is the `avatar`**.
- **The seam** is an Editorial row in `vm.pad`'s layout-2 table: `video: [[56, 50], [60, 60], [40, 40]]`. **Old seam:**
  no `video` row, so the section stood on `padY` (80 / 56 / 44 each end): sections **715.5 / 1110 / 1113.5** against the
  frames' 782 × 0.82 = 641.2 / 1111.2 / 1118.8 (74 too tall at 1440). **New seam:** **641.3 / 1111 / 1116.5**. The
  1440 foot is 50 (Lime's 43, Grunge's 49): the frame's 670 stage clips the artist row's padding, ours does not, and
  Gloock's caption is the box between. In the whole page (card 2, `page-check`) the neighbours land on their frames:
  1440 media 966 → **video 782 (782)** → repertoire 793 (792), 390 media 1441 → video 1117 (1118.8) → repertoire 594.
  **No seam is drawn between them** (Editorial's layout 2 draws none), so there is nothing to re-fit but the inset: the
  media's Scheme 2 card sits on the paper page (`cardOnPage`), the video stands flush on that paper, and the repertoire's
  sheet (Scheme 4 at 1440, paper at 768 and 390, `[4, 1, 1]`) meets it flush as the frames stand it.
- **Judged, not fixed: Gloock's row titles clip sooner than Fisterra's.** *MANCHESTER AT 3AM* fits the frame's 209
  column; Gloock's caps are wider and the title ends in the ellipsis (`MANCHESTER A…` at 1440, `MANCHESTER …` at 768),
  as the frame's own *DISCO MAGHREB (EDIT)* clips (`EDI`). The ellipsis is the branch's one truncation idiom; the
  face is the display-face plan's call (plans/editorial/display-face.md).
- **Caps (`limits.mjs video --themes=3 --designs=1`).** `heading` **48** (390's box binds, Gloock in capitals is the
  widest of the five faces; 79 / 88 / 48; `Editorial: [null, 48, null, 20]`, the layout-4 slot Retro's default until
  session 7), `description` 64 prose / the seed's 69 as the cap (*floor*, as Retro, Lime and Grunge), 40 / 37 / 22
  for `allCta` / `followCta` / `duration` (held to 16 / 16 / 8) and `IDENTITY_CHARS.video.title` **49** (138 / 114 / 49;
  `Editorial: [null, 49, null, null]`, the layout-4 slot read in session 7, so Editorial's layout 4 still has none).
  `--check` and `--seeds`: 0 failing at layout 2, 0 over. (`--check` at layout 4 still reports its heading failing
  at 390: Retro's 20 on an unfitted Editorial layout 4, session 7's.)
- **Probes** (`--theme Editorial --layout 2 --width 1440,768 --cat video`, on the committed tree `0bed237`):
  `inline-probe --check` PASS (5 slots hit at both widths, nothing wrong, unledgered or unreached); `photo-probe
  --check`, `--blank` and `--drop` PASS (2 slots, the poster and the avatar). `npm run build` clean.
  `page-check.mjs Editorial 1,0,2,3` (card keys are 0-based designs): no console error or warning, 390 overflow 0,
  the video on the layout-2 and layout-4 cards only, the setup modal's four cards. The two-server digest against
  `2d8aafc` (720 renders, five themes, three widths, port normalised): **only Editorial's video at arch 0 and 1**
  (layout 2's folded pair) moved; Editorial's arch 2 and 3 (layout 4), the other four themes' video and every other
  section are byte-identical.
- `&n=` has no video entry in the harness (call 4); `description`, `allCta`, `followCta` and `duration` emptied are
  the Retro, Lime and Grunge behaviours.

## Editorial · layout 4 (session 7, 2026-10-27)

Frames: band `Frame 318` `964:73054` 1440×1175 · `971:9551` 768×647 · `977:13295` 390×362, inner *Cinematic minimal*
`964:73058` · `971:9555` · `977:13299`. Band `sem/bg` `#F6F0E8` (Scheme 1, paper) at all three, and **`explicitVariableModes` on
the band and its Section is `2 · Scheme: Scheme 1`**; Section y 156 / 60 / **40** (Lime's and Grunge's 390 is 60), x 56 / 30 / 10;
head Fisterra Fora 118 / 73 / 48 at .89 (105 / 65 / 43 tall, `sem/text/1` `#C86E52`); head → instance 60 / 60 / 30; foot
100 / 60 / 40. Read with a full recursive walk of all 35 nodes of each instance (a walker that skips children by index or
stops at an instance's edge loses the bar's track and discs: `findAll` does not enter an instance, recurse by hand).

- **The mode leak is the 768 instance, not the 390.** `971:9555` is `1 · Primitives: Static Youth` (Grunge's mode): the
  drummer `8031d0f3`, `#1A1A1A` discs, `#DF262C` glyphs and fill, white `text/2` type, Stones Crush, `box/2` `#383838`
  track, `radius/control` 8 chips. A leak, as Lime's 390 was: nothing is read off it, and 768 takes the 1440 and 390
  tokens (both Sienna Vale). All 35 nodes of each instance resolve `2 · Scheme: Scheme 1`; **no explicit mode below the
  instance root**, so **no `SCHEMES_OF.Editorial[3]` row and no `s.onScheme` read** (paper is Scheme 1, and Scheme 1 is no
  row; the plan's "gains a `video` seat (paper)" was the plan's expectation, read and found to be the absence of one).
- **Where the three Lime-L4 traps land.** (1) the leak: 768, not 390 (above). (2) The head band's type binds `sem/bg` at
  1440 and 390 — which under Editorial **is the design**, not a defect: `sem/bg` is the paper `#F6F0E8`, light on the
  scrimmed photograph, where Lime's is near black. So the on-film type (the arrow, the name, both clocks, `HD`) is
  **`s.bg`**, not `s.tx` (`text/2` `#141414`, black on the scrim): `onFilm = ed ? s.bg : …`, the one arm that would
  have been visibly wrong had `lime = s.lime || gr || ed` carried it. (3) The progress fill is `sem/text/1` at all three
  widths (no `box/1` fill), the track `box/1` `#FFF9F2` at 1440 and 390: Lime's arm, no Grunge-style `box/2` track. The
  fill is 364 of 988 / 369 of 369 / 59 of 59 against its own 02:05 / 03:57, so it stays `s.ac` at `videoPct`. The 768
  instance still clips its own composition (708×402 over a 567 child at y −82.5): drawn whole.
- **The gate** is `s.lime || gr || ed` at the head of `v3` (`ed = s.editorial`, `gd = gr || ed`), never `s.limeTree`. Editorial
  takes Lime's tokens (cream `s.box1` `#FFF9F2`, glyphs `s.ac` `#C86E52`, chip ink `s.tx` `#141414`, the vectors) and is its
  own in **five** places: (1) on-film type `s.bg` (above); (2) the volume and settings chips are `radius/control` **6**
  (`u(ed ? 6 : gr ? 8 : 14)`), a rounded square on 26; (3) the head and the name are Gloock in capitals through
  `gd` (`faced`, `facedLh`, uppercase), the name at `s.list` (20 / 19 / 18 against the frame's 24 / 19 / 18 × .82); (4) the
  head is fitted to its widest word in the column as the gallery's L4 head is (`min(s.dispLg, calc(100cqi /
  s.titleWordEms))`, `faced`), so the section's root column is a size container (`containerType: 'inline-size'`, `ed` only);
  (5) the poster reads `s.imagePos` (below). The player's outer radius **30 stays**: the instance states 30 at all three
  widths and the render is rounded (unlike layout 2's square player). No stroke, dash or effect anywhere in the tree, so no
  `DashRule`.
- **Poster: `editorialStage`, the frame's own, no new FOCUS row.** `9d20fe0d` is the bio's arch (as layout 2's); the 1440
  master is a `CROP` at y .081 to .535 (no mirror), the 390 a centred `FILL` (y .274 to .726) that drops the head. The video's
  `Photo` reads `s.imagePos` under Editorial too (`gd`): the file's existing `'50% 0%'` (window 0 to .467) keeps the face at
  every width, ~8% of the height off the 1440 crop, and serves this box as it served layout 2's, so one string per file
  stays. An upload has none and stays centred (JP-129). The 768's drummer is the leak, not read.
- **The seam is the plan's "straight edge", and it needed no re-fit.** **Old seam** (a page with no video, kept): the media's
  taupe sheet meets the gallery's ink directly, a straight edge. **New seam, a video between:** taupe → the video's paper band
  → ink, all straight, exactly as the frames stand them (`plans/editorial/layout-4.md` line 395 was the one table row that
  named the video "paper, not in the project"). Both `ArcEdge` sites (the media's foot, the gallery's head) already exclude
  `ed`, and Editorial's media and gallery draw no seam of their own, so there is nothing to draw: **`&below=video` on the media
  and `&above=video` on the gallery render byte-identical** at all three widths (`innerHTML` equal), and so does the video with
  `&above=media&below=gallery`. Proved in pictures too (media foot → video → gallery head stacked at 1440, 768 and 390: three
  ground changes, taupe / paper / ink, every one a straight edge, the root painting the paper). No new neighbour key has a reader.
- **`vm.pad`'s `d === 3` video row is Editorial's too** (`156 / 100`, `60 / 60`, `40 / 40`; Lime's and Grunge's 390 top is 60, so
  the 390 top is `T.name === 'Editorial' ? 40 : 60`). **Old seam:** no Editorial row, so `padY` (80 / 56 / 44 each end) and Lime's
  flat-arm head: sections **897.0 / 627.4 / 362.6**. **New:** **963.2 / 646.9 / 404.4** in the harness against the frames' 1175 ×
  .82 = 963.5, 647 and 362: 1440 and 768 on the frame, **390 is 42 over** because Gloock's capitals do not fit "SEE ME IN ACTION"
  in one line at 48 where Fisterra Fora's condensed ones do (2 lines, 85.4 against the frame's 43; the head is one line at 1440,
  86.3, and 768, 65.0). Judged, not fixed: the head is fitted to its widest word, as every Editorial head is, and wraps between
  words (the gallery's L4 head does the same); a whole-string fit would shrink a typed 16-character head to unreadable at 390.
  In the whole page (card 4, `page-check`): the published 1440 page stands the band at **1175 (the frame's own)** between the media
  (1138) and the gallery (746); 390 media 1022 → video 404 → gallery 755, overflow 0.
- **Caps (`limits.mjs video --themes=3 --designs=3`).** `heading` measured **15** at 768 (19 at 1440, a 2 > 1 line wrap, 20 at 390,
  3 > 2), but the 16-character seed is the frame's own string and fits one line there, so the cap is the seed's length, **16**:
  `--check` reports tablet *floor*, as `description`'s (`Editorial: [null, 48, null, 16]`). `duration` 39 at 390 (held to 8) and
  `IDENTITY_CHARS.video.title` **29** (89 / 58 / 29; 390's box binds, Gloock's capitals beside the arrow;
  `Editorial: [null, 49, null, 29]`). `--check` 0 failing at layouts 4 and 2, `--seeds` 0 over.
- **Probes** (`--theme Editorial --layout 4 --width 1440,768 --cat video`, committed tree `95f0e78`): `inline-probe --check` PASS
  (2 slots hit at both widths, nothing wrong, unledgered or unreached); `photo-probe --check`, `--blank` and `--drop` PASS (1 slot,
  the poster). `npm run build` clean. `page-check.mjs Editorial 3,0,1,2`: no console error or warning, 390 overflow 0, the video
  on the layout-2 and layout-4 cards only. The two-server digest against `0330e23` (720 renders, five themes, three widths, port normalised): **only Editorial's video at arch 2 and 3** (layout 4's folded pair) moved; the other four themes' video, Editorial's layout 2 and every other section are byte-identical; `&below=video` / `&above=video` over Editorial's media, gallery and video: zero diff.

## Pop · layout 2 (session 8, 2026-10-27)

Frames: *Video Players — A · Dashboard player* `964:64569` 1440×782 · `986:17571` 768×1112.2 · `986:17590` 390×1107.8
(layout 2's nodes are the instances themselves, no band). Same tree as the other four at all three widths: 136 / 136 /
138 nodes (the 390's two extra are its `Frame 310` / `Frame 309` wrappers round the artist and the controls).

- **Bound, no mode leak, no seat.** Pop's layout-2 page is bound (plans/pop/layout-2.md), so every seat is read off the
  node and a raw hex is a leak. All three instances state **only** `1 · Primitives: Pop` on the root, and
  `resolvedVariableModes` gives `2 · Scheme: Scheme 1` at the root and at every node walked (Device Desktop / Tablet /
  Mobile on the text, which is the width and not a leak). **So `SCHEMES_OF.Pop[1]` gains no `video` row** (a section with
  no row stands on Scheme 1), nothing reads `s.onScheme[n]`, and the root is the page's white `sem/bg` with no
  `cardOnPage` / `vm.pageBg` (the video is no card on another ground: the lime card is the media's, the grey sheet the
  repertoire's). The 768 instance clips nothing: its composition is the whole 708 × 992.2. Raw paints in the three
  trees: the hidden `#141414` fill of the artist row (below) and nothing else; no effect on any node.
- **The gate is now `s.limeTree` for `v1`.** Lime, Grunge, Editorial and Pop are all fitted at layout 2, so the family
  flag is exactly the old `s.lime || gr || ed` plus Pop, and a fifth designed template would no longer fall silently onto
  Retro's literals. `const lime = s.limeTree`, `const pop = s.pop`, `gd = gr || ed || pop`. **v3 is untouched**: it keeps
  `s.lime || gr || ed` (Pop's layout 4 renders the flat arm, as it did, until session 9), and the digest proves Pop's
  arch 2 and 3 byte-identical.
- **Where Pop takes Lime's arm** (all bound): `box/1` `#F5F5F5` (`s.box1`) for the panel, the transport and corner discs,
  the badges, the progress track, the avatar well and the Follow pill; `text/2` violet (`s.tx`) for every clock, label and
  caption; `stroke/1` pink `#FF2DA0` (`s.stroke1`, opaque) as the 1px ring on every disc and as the artist row's top rule
  (the row's own stroke is top-only: per-side weights 1 / 0 / 0 / 0); `text/1` pink (`s.ac`) for the progress fill and the
  row titles; `box/2` `#EBEBEB` under the list's small circles; `sem/bg` white for the bar (a pill, no stroke) and for the
  thumbnails' ground; the player's radius 50 at all three widths. **The ramp needs no literal**: Chunko 20 / 14 / 13 is
  `labelMd` 16 / 14 / 13, the row titles 20 / 16 / 15 `list` 16 / 16 / 15, Inter 14 / 13 / 13 `bodyMd`, 12 `bodySm`
  (`THEME_RAMP.Pop`, the frame × 0.82 at desktop). The vectors are Lime's (the skip 13 × 6.8, the pause 8.4 × 11.2, and the
  thumbnail triangle `M17.4831 12L…` at 24, `M14.283 10.5507…` at 21.1: the frame's own polygon boxes, rotated −90°,
  are the same to the hundredth).
- **Where Pop takes Grunge's** (`gd`): the narrow discs 21.7 on an 8 padding, the narrow badge 32.55 × 14.85 on a 10 inset
  (radius 2.85, Grunge's 2.8 left), the narrow play disc 21.1 on 10 / 9.1, 150-wide thumbnails, the row titles faced and
  uppercase (Titan One for the frame's Chunko Bold Demo, `faceK` .98), and `radius/control` **8** on the panel (Lime's is 13),
  on the volume, maximize and ⋮ discs (6.2 on the 390's 21.7) and on the thumbnail's play disc (R8 on 24, R5.4 on the 21.1).
  **The pause is a circle** (`radius/card` 24 on 28), so `sqPause` stays Grunge's alone, as at Editorial. No ring on the panel.
- **Pop is its own in two places:**
  1. **The three action discs are three fills** — 🔖 `text/2` violet, 🔗 `text/1` pink, 🔔 `tag/1/bg` lime — each held by the
     `stroke/1` ring, where the other four templates' are one. The frame binds every glyph `text/2`, which on the violet disc is
     the disc's own colour (it only reads there because Figma draws the emoji in colour), so the glyph is redrawn in the ink
     that reads: the page's white (`s.bg`) on violet and on pink (3.4 : 1, an icon) and the tag's own ink (`s.chips[0].fg`) on
     lime. The Follow pill is the bare `box/1` and spreads none of it (`actPop`, per disc, not in `act`).
  2. **The poster reads `s.imagePos`** (below).
- **Three overrides named**, each toward what the artist typed or what reads: (a) the progress fill is 200 / 215 at 1440,
  215 / 215 at 768 and 65.9 / 65.9 at 390, which contradicts its own 02:05 / 03:57: kept `s.ac` at `videoPct`, as everywhere.
  (b) The artist row's solid `#141414` fill is **hidden** in all three masters (the leftover the other masters carry) and not
  drawn. (c) The dropped metrics (viewcounts, `22.7M followers`, the like pair, the verified tick, the 👁 / 🔖 / 🔗 / 🔔 / 🔊 /
  ⛶ emoji) are Retro's, and lucide's icons again. The 390's .776px disc strokes are 1px here, as Grunge's and Editorial's.
- **Poster: `popStage`, the frame's own, and the stand-in was right.** The player's hash `51d06990` is the bio's arch
  (photos.js: "the bio's arch (51d06990)", the comedian under the COMEDY CLUB neon), so `POP_PHOTOS.video` already was the frame's
  photograph and only its comment said otherwise. The 1440 master is a `CROP` (`imageTransform` 1 / 0.438 / 0.086: y .086 to .524,
  no mirror); the 768 and 390 masters are a centred `FILL`, which **drops the head** and draws a jacket, a belt and a hand (the
  screenshots). So the video's `Photo` **reads `s.imagePos` under Pop too** (`gd`): the file's existing `'50% 0%'` (window 0 to
  .467) keeps the face and the neon at every width, ~8.6% of the height off the 1440 crop. **No new `FOCUS` row**: one string per
  file would move the bio's arch and the gallery's, and `'50% 0%'` already serves this box. An upload has none and stays centred
  (JP-129). Not read for Retro or Lime. **Thumbnails stay `RETRO_VIDEO_ART`** (the frame draws the same Retro colour stills as
  every other template: `3a59b4d1`, `b35b6507`, `b073b46f`, `3f0c98b4`, `8f69a4a6`), **the artist's circle is the `avatar`**.
- **The seam** is a Pop row in `vm.pad`'s layout-2 table: `video: [[56, 49], [60, 60], [40, 40]]` (the frames state 56 / 60 / 40 each
  side and the same 670 stage clip). **Old seam:** no Pop row, so the section stood on `padY` (80 / 56 / 44 each end): sections
  **715.5 / 1110.0 / 1113.5** against the frames' 782 × 0.82 = 641.2 / 1112.2 / 1107.8 (74 too tall at 1440). **New seam:** **641.4 / 1112.0 / 1106.8** in the harness. The
  1440 foot is 49 (Lime's 43, Grunge's 49, Editorial's 50): the clip takes ~7 off the artist row and Titan's caption box is
  Grunge's height. In the whole page (card 2, `page-check`, published 1440) the neighbours land on their frames: media 966 →
  **video 782 (782)** → repertoire 793 (792); at 390 media 1420 → video 1107 (1107.8) → repertoire 594. At 768 the three roots stand on
  their frames too (media 1541.4 (1541) → video 1112.0 (1112.2) → repertoire 791.9 (792)). **No seam is drawn between them**:
  pictures at 1440 and 390 (the published page's stack) and the 768 media foot show the media's lime card (with its 5px lime
  rule at 1440, the media's own), the video flush on the white page, and the repertoire's grey `box/1` sheet ringed 1px pink
  meeting it flush as the frames stand them. So there is nothing to re-fit but the inset.
- **Judged, not fixed: Titan's row titles clip a character sooner than the frame's.** The frame's 209-wide column clips the last
  glyph of *MANCHESTER AT 3AM* by 4px (it reads as the full string); ours ends in the ellipsis (`MANCHESTER AT 3…` at 1440), the
  branch's one truncation idiom, as Editorial's Gloock.
- **Caps (`limits.mjs video --themes=4 --designs=1`).** `heading` **47** (76 / 85 / 47: 390's box binds, Titan One in capitals;
  `Pop: [null, 47, null, 20]`, the layout-4 slot Retro's default until session 9), `description` 64 prose / the seed's 69 as the cap
  (*floor*, as the others), 40 / 37 / 22 for `allCta` / `followCta` / `duration` (held to 16 / 16 / 8) and
  `IDENTITY_CHARS.video.title` **49** (138 / 114 / 49; `Pop: [null, 49, null, null]`, a new row: an unlisted theme has no cap at
  all, and layout 4's slot is session 9's). `--check`: 0 failing at layout 2 for Pop and at layouts 2 and 4 for the other four
  (Pop's layout 4 reports Retro's 20 failing at 390, the unfitted slot, session 9's); `--seeds`: 0 over.
- **Probes** (`--theme Pop --layout 2 --width 1440,768 --cat video`, on the committed tree `fb97d88`): `inline-probe --check` PASS
  (5 slots hit at both widths, nothing wrong, unledgered or unreached); `photo-probe --check`, `--blank` and `--drop` PASS (2 slots,
  the poster and the avatar). `npm run build` clean. `page-check.mjs Pop 1,0,2,3` (card keys are 0-based designs): no console error
  or warning, 390 overflow 0, the video on the layout-2 and layout-4 cards only, the setup modal's four cards. The two-server digest
  against `ba1c411` (720 renders, five themes, three widths, port normalised): **only Pop's video at arch 0 and 1** (layout 2's folded pair, six files) moved; Pop's arch 2 and 3 (layout 4, so v3 untouched), the other four themes' video and every other section are byte-identical.
- `&n=` has no video entry in the harness (call 4); `description`, `allCta`, `followCta` and `duration` emptied are the Retro, Lime,
  Grunge and Editorial behaviours.

## Pop · layout 4 (session 9, 2026-10-27)

Frames: band `Frame 318` `964:73165` 1440×1143 · `971:10852` 768×627 · `977:14407` 390×383, inner *Cinematic minimal*
`964:73169` · `971:10856` · `977:14411`. Band `sem/bg` white; Section y 156 / 60 / **40** (Editorial's 390 top, Lime's and Grunge's
is 60), x 56 / 30 / 10; head Chunko 82 / 51 / 36 at .89 (73 / 45 / 64 tall, the 390 two lines in a 268 box, `sem/text/1` pink), a
fixed 1019.18 measure at 1440 that is declined as in the other templates; head → instance 60 / 60 / 30; foot 100 / 60 / 40. Read with
a hand-recursed walk of every node of each band (the Section, the inner Frame and the instance, which `findAll` does not enter).

- **Bound, no mode leak, no seat, and none of Lime L4's traps.** All three instances state only `1 · Primitives: Pop` on the root, the
  band and its Section carry an **explicit `2 · Scheme: Scheme 1`** (Editorial L4's shape), and `resolvedVariableModes` is Scheme 1 at
  every node of all three (Device Desktop / Tablet / Mobile is the width). **So `SCHEMES_OF.Pop[3]` gains no `video` row**: the plan's
  "gains a seat" was the expectation, and white under a lime rule is Scheme 1, which is no row. Nothing reads `s.onScheme[n]`, and the
  root is the page's white with no `cardOnPage`. The three Lime traps, each looked for: (1) **no leak** (Lime's was the 390, Editorial's
  the 768); (2) the head band's type is `sem/text/2` violet at all three widths, never `sem/bg`, so the on-film type is `s.tx` as Lime's
  and **no `s.bg` arm** (Editorial's was the one that needed it); (3) the progress fill is `sem/text/1` pink at all three (no `box/1`
  fill) over a `box/1` track, Lime's arm and not Grunge's `box/2`. The fill is 364 of 988 / 369 of 369 / 59 of 59 against its own 02:05 /
  03:57, so it stays `s.ac` at `videoPct`, as everywhere. **The 768 instance clips its own composition** (708×402 over a 567 child at y
  −82.5): drawn whole. No stroke or effect on any node of any instance (layout 2's discs carry a pink ring; these carry none). Raw
  paints in the three trees: the hidden `soulway` `the` / `room.` leftovers, and the sticker.
- **The gate is now `s.limeTree` for `v3` too** (the decision session 8 recorded for `v1`). Lime, Grunge, Editorial and Pop are all
  fitted at layout 4, so `const lime = s.limeTree` is exactly the old `s.lime || gd` plus Pop; `const pop = s.pop`, `gd = gr || ed || pop`.
  A fifth designed template would no longer fall onto Retro's literals here either.
- **Where Pop takes Lime's arm** (all bound): `box/1` `#F5F5F5` (`s.box1`) for the discs, the chips and the track, `text/2` violet
  (`s.tx`) for every line of type on the film (the arrow, the name, both clocks, *HD*), `text/1` pink (`s.ac`) for the head, the glyphs
  and the played fill; the vectors are Lime's (`LimeSkip`, the two-bar pause), the player's radius 30 stays. **Grunge's:** the volume and
  settings chips are `radius/control` **8** (`u(ed ? 6 : gr || pop ? 8 : 14)`), the pause stays a circle, and the poster reads
  `s.imagePos`. Type is the ramp: `THEME_RAMP.Pop`'s `dispLg` 67 / 51 / 36 is the frame × .82 / the masters, `list` 16 / 16 / 15, `bodyLg`
  13 / 15 / 15, `bodySm` 10 / 12 / 12, `chip` 10 / 11 / 11.
- **Pop is its own in three places.** (1) **The head is Titan in capitals, fitted and lifted as the gallery's is**: `faced` /
  `facedLh`, uppercase through `gd` (layout 3's decision 2: the 768 and 390 masters type it mixed case, uppercased at every width), fitted
  to its widest word in the column through `titleWordEms` (the column is a size container, `ed || pop`), and Titan's 0.14em lift
  (`position: relative; top: -0.14em`, which also puts it above the arrow). (2) **The media's squiggle arrow** (`Vector` `964:73172` ·
  `971:11724` · `977:17354`): drawn, and not a leak: it is `POP_ARROW_D` verbatim, 209.11 × 126.41 before its −135° turn at 1440, the same
  shape ×0.844 at 768 (176.49 × 106.69) and ×0.4602 at 390 (96.23 × 58.17), filled the raw `#C6F200` (no binding, **Scheme 1's `tag/1/bg`
  to the byte**, so `s.chips[0].bg`, the bio's scribble's key). **The walker's x / y is the pivot of the turn, not the box** (the
  metadata's 237² bounding box and the 1211 / −14.9 pivot disagree by 215 px): placed by the turned box's centre in the band,
  (1148.4, 170.4) · (619.4, 75.8) · (305.5, 82.0), from `absoluteBoundingBox` and checked against `absoluteRenderBounds` (the ink at
  1052 / 538 / 261 from the band's left), CSS `rotate(135deg)`. The root is the band, so these are root coordinates (+ `s.surplus`), and
  the svg is the column's **sibling**, not its child: `container-type` implies layout containment, which would make the column its
  containing block. It is the first child, so the positioned head paints over it (JP-128's backstop); the frame stands it above the
  player, which its ink never meets. (3) **The band's 10px lime foot rule** — `sem/stroke/2`, an INSIDE bottom stroke on the band at 1440
  and 768 and **none at 390**: `popVideoRule` in the root, an inset `boxShadow` of 8.2 / 10px in `s.stroke2`, `!s.mob`.
- **The head's measure at 768 and 390** is JP-128's rule (stop short of the sticker's ink), with a judged clearance. The frame's narrow
  heads are mixed-case Chunko ending 75.5 and 72.8 short of the arrow's ink (462.5 / 188.3 against 538.0 / 261.1); our capitals run
  further (one line is 8.9em: 446 at 768). **Held to the frame's gap the seed takes a second line at 768 and the band 673 against the
  frame's 627** (the gallery accepted that trade at its 768, the repertoire a smaller 390 head); the frame's 75 is the slack of a
  shorter string, not a clearance it draws, so the measure is the arrow's ink **less 30**: `min(100cqi, 478px)` at 768 and 221 at
  390, where the seed sets one line and two as the frame's does. One constant: 432.5 / 178.3 is the frame's-gap reading. At 1440 the
  frame's gap is 293 and the measure is the column.
- **Poster: `popStage`, the frame's own, no new FOCUS row.** `51d06990` is the bio's arch (layout 2's reading): the 1440 master is a `CROP`
  at y .09 to .516 (`imageTransform` 1 / 0.426 / 0.09, unmirrored), the 768 and 390 masters a centred `FILL` that drops the head. So the
  video's `Photo` reads `s.imagePos` under Pop at layout 4 (`gd`), the file's `'50% 0%'`; an upload has none and stays centred
  (JP-129). The frame's 1440 foot fade and its three gradient layers are the scrim the branch already draws.
- **Left out, as at every template:** the *551 539 views* count and *— Late Lights*, the 🔊 / ⚙ emoji (lucide's icons again). The violet
  type over the photograph is the frame's own binding and **judged, not fixed**: `text/2` on a near-black scrim is about 3.4 : 1 at best
  and lower over the jacket at 390 (the frame draws it the same); the other four templates' on-film type reads against it.
- **The seam.** `vm.pad`'s `d === 3` video row is Pop's too (`156 / 100`, `60 / 60`, `40 / 40`: the 390 top is `Editorial || Pop` 40).
  **Old seam:** no Pop row, so `padY` (80 / 56 / 44 each end) and the flat-arm head: sections **897.0 / 627.4 / 362.6**. **New:**
  **936.5 / 627.4 / 383.1** in the harness against the frames' 1143 × .82 = 937.3, 627 and 383 (published 1440, page-check: **1143, the
  frame's own**; 390 383). **The lens where the video was:** with a video between them, the page reads lime media → the media's violet rule →
  the video's white → the video's lime rule → the gallery's pink, every edge straight at 1440 and 768 and rule-less at 390 (pictures at
  1440 and 390, `page-check`'s seam clips; the frames' own order). **Neither the media nor the gallery changed**: no Pop site reads
  `videoAbove` / `videoBelow` (the `ArcEdge` sites exclude Pop, the violet rule is the media's own foot and the lime rule the video's),
  so `&below=video` / `&above=video` digest to zero for them, and `mediaAbove` has no Pop reader (Grunge's 390 head tear is its only one).
- **Caps (`limits.mjs video --themes=4 --designs=3`).** `heading` measured 20 at 1440 (the arrow: *overlap*), **15** at 768 and 17 at 390;
  the 16-character seed is the frame's own string and fits one line, so the cap is the seed's length, **16** (Editorial's rule; `Pop:
  [null, 47, null, 16]`). `duration` 39 at 390 (held to 8) and `IDENTITY_CHARS.video.title` **35** (108 / 66 / 35, 390's box binds, Titan
  in capitals beside the arrow; `Pop: [null, 49, null, 35]`). `--check` and `--seeds`: 0 failing, 0 over, for every theme and layout.
- **Probes** (`--theme Pop --layout 4 --width 1440,768 --cat video`, committed tree `059f807`): `inline-probe --check` PASS (2 slots hit at
  both widths, nothing wrong, unledgered or unreached); `photo-probe --check`, `--blank` and `--drop` PASS (1 slot, the poster).
  `npm run build` clean. `page-check.mjs Pop 3,0,1,2`: no console error or warning on any card, 390 overflow 0, the video on the
  layout-2 and layout-4 cards only, the setup modal's four cards. The two-server digest against `3c3f9e5` (720 renders, five themes, three widths, port normalised): **only Pop's video at arch 2 and 3** (layout 4's folded pair, six files) moved; Pop's layout 2, the other four themes' video and every other section are byte-identical. `&below=video` / `&above=video` over Pop's media, gallery and video: only the video moved (36 renders each), so the media's and the gallery's seams are untouched; the arrow and the rule are the video's own, proved by pictures at 1440, 768 and 390.

## Sweep (session 10, 2026-10-27)

The tree under test is `25bd074` plus this session's docs: **no `source/` file changed**. The one open call went to the user
first (`AskUserQuestion`): **Pop's narrow head measure stays 478 / 221** (the arrow's ink less 30), not the frame's gap
432.5 / 178.3, because at the frame's gap the seed takes a second line at 768 and the band is 673 against the frame's 627.

- **Probes, all ten pages at 1440 and 768** (`--check`, the whole page, so every other section is the UNLEDGERED check too):
  `inline-probe --theme T --layout 2,4` PASS for all five (video 5 slots hit at layout 2, 2 at layout 4, nothing wrong,
  unledgered or unreached; `--cat video` PASS first), and Retro's own `--layout 5,6` PASS; `photo-probe --check`, `--blank`
  and `--drop` PASS for all five at layouts 2 and 4 and for Retro 5 and 6 (the video's nodes: 8 at layout 2, the poster and the avatar's seven
  circles, and 1 at layout 4, the poster). `limits.mjs video --seeds`: 0 seeds over their caps; `--check`: 0 capped fields fail, every
  theme and layout. `page-check.mjs <T> 1,0,2,3` and `<T> 3,0,1,2` for all five: no console error or warning on any card,
  390 overflow 0, the video on the layout-2 and layout-4 cards only, 4 modal cards each.
- **The two-build digest against `main` (`9e30e9e`)**, `digest.mjs` on two vite servers (a git worktree on 5174; port
  normalised), 720 renders each, five themes, three widths, every category and layout, the footer once more at `page=2`:
  **60 files differ and all 60 are `video`** (5 themes × layouts 1 to 4 × 3 widths; `main`'s harness draws a 794-byte
  empty page for `cat=video`, which is the positive control). The other 660, layouts 1 and 3 of every section and the
  footer at `page=2` among them, are byte-identical. The neighbour keys, branch against branch: `&below=video` over media and
  gallery moves **only Lime's media layout 4** (the foot arc, three widths); `&above=video` moves nothing (the gallery's
  arc is an SVG `fill`, the digest's blind spot, proved by pictures in session 3); `&above=media` over the video moves
  **only Grunge's 390 video** at `arch` 2 and 3, layout 4's folded pair (the head tear). Each is the seam its session named.
- **The setup modal, built** (`build-digest.mjs` on the committed root `index.html` against a standalone build of this tree,
  `CARD=0..3`, five themes, three tabs, reduced motion): cards 1 and 3 (layouts 1 and 3, the composed page) are **byte-identical
  in all 16 files**; cards 2 and 4 gain one root (11 to 12) of 154 to 164 rows (layout 2) or 38 to 45 (layout 4) and
  lose none: every older row survives with its `y` alone moved. In the editor, a script reading `st` through the fiber
  tree picked every card, then 0 · 1 · 3 · 1 · 2 · 0 · 3 · 1 on all five templates: the video stands straight after the media
  at `arch` = the card on cards 2 and 4, is absent on 1 and 3, `st.removed` stays empty, a re-picked card reproduces its first
  order and content, and the section list minus the video equals `main`'s card for card.
- **Delete, Undo, Add section** (all five): the canvas toolbar's Delete writes `removed.video = { arch: 1, at: 3, before:
  'repertoire' }`, Undo restores the same object at the same index and id and clears the entry, and Add section after a delete
  opens the composer on the removed layout and puts the video back at index 3. A page that never had one: Add section → Video
  opens on layout 2 (layout 4 on a layout-4 page, as `videoStartArch` says) and seats it after the media. The canvas draws
  the video at Desktop, Tablet and Mobile with no horizontal overflow.
- **The published tab and the preview overlay**: the preview overlay (`Preview`, then Escape) draws the video and exits on every
  template; the header's nav lists no `#video` link on any card, in the overlay or the tab; the published tab at 1100, 1200,
  1300, 1440 and 1600 wide has no horizontal overflow and no page error, and the video's height follows the zoom (the
  layout-4 band at 1440 is 1186 Lime and Grunge, 1175 Editorial, 1143 Pop, the frames' own; layout 2's is 782, 784 Lime). The tab
  at 1100 is the tablet page (1110 to 1124 tall at layout 2, 627 to 654 at layout 4).
- **Carried, then fixed in session 11 (*Retro seams*, below) — Retro's video seams were not fitted to its frames.** Sessions 2 to 9 each gave their template a `vm.pad`
  row (layout 2's `d === 1` table, layout 4's `d === 3` row) and landed within a few px of the frame. Retro never had a session
  of its own, and session 1 recorded its section heights without a row: the harness reads layout 2 at **716 / 1110 / 1114**
  against the frames' 641.2 / 1112.2 / 1101.8 (the published 1440 page is 873 against 782) and layout 4 at **897 / 627 / 363**
  against 947.1 / 635 / 375 (1095 against the band's 1155). The other four templates are the same numbers *before* their rows.
  A Retro row would be the same two tables with Retro's frame numbers (layout 4's band insets 156 / 60 / 60 are the ones the plan recorded
  for Retro); it moves only Retro's video, and needs Retro's own probes and digest again. Left for a decision (the sweep's brief
  freezes `source/`).
- **Observation, kept as is (user call, session 11) — Add section on a layout-3 page breaks its composed row.** The video is seated after the media (layout 3's
  desktop bio / media column), so the calendar leaves the right column and stands on its own full-width row (bio and media
  646 wide with the calendar at 305 beside them, then all three 1088 wide with a video between). This is the documented rule
  (*moving a section out of the run undoes it*) applied to a section the user chose to add on a page whose frames draw no
  video; A different seat for a video added to a layout-3 page (after the calendar) would be a change in `addSection`, if wanted; not
  measured.
- **The 4 editor console errors** every template logs on a fresh editor ("a style property during rerender … shorthand")
  are React's, identical on `main`, and not the video's.

## Retro seams (session 11, 2026-10-27)

Two calls put to the user after the sweep. **Fit Retro before the PR** (taken; the alternative was to PR with the gap
documented). **Add section → Video on a layout-3 page keeps its seat after the media** (user call): the composed row
breaks as the rule *moving a section out of the run undoes it* says, and `addSection` is unchanged.

- **Layout 2** gets Retro's `video` row in the `d === 1` inset table: `[[56, 48.5], [60, 60], [40, 40]]`, the frames' 56 / 60 / 40
  each side (`964:64645` · `984:35259` · `984:35737`) with the 1440 foot tuned as Lime's 43 / Grunge's 49 / Editorial's 50 / Pop's 49
  are, to land the root on 782 × 0.82. The `if` is widened with `(T.name === 'Retro' && cat === 'video')` so no other Retro
  section reads the table. Harness 641.2 / 1118 / 1105.5 against 641.2 / 1112.2 / 1101.8: the narrow two stay 5.8 and 3.7
  over, the panel's 3px rule (`plans/retro/layout-2.md`, *Figma states a padded, stroked box's inset including the stroke*), left as it was.
- **Layout 4** takes the `d === 3` row Lime, Grunge, Editorial and Pop share (156 / 100, 60 / 60, 60 / 40, the band `Frame 318`
  `964:72773` · `964:76700` · `971:15249`); the arm is now every template's. Harness 946.9 / 635.4 / 374.6 against 947.1 / 635 / 375.
  Retro reads neither `above` nor `below`, so no seam changes.
- Re-run on Retro: see the plan's status row 11.

## YouTube links (layout 2; Retro, then all five, 2026-10-28)

User calls, put with `AskUserQuestion`, each the recommended option: the **Dashboard player** (layout 2,
what Add section opens on a layout-1 page and setup card 2 places) takes **the artist's YouTube links**;
**titles auto-fill** from YouTube and stay editable; **they play only where `s.live` is set** (the published
tab and Preview), the canvas staying a picture by the gallery's YouTube rule; and **the frame stays, the fake
controls go**. Two calls the plan stated and the user approved with it: **Retro only** — `v1` is one JSX tree
for all five templates, so every change sits behind `yt = s.retro` and the other four render byte-identical
until a later rollout pass — and **more goes than the transport**: `View All ›` and the rows' length, source
and date, none of which a URL or oEmbed can supply (oEmbed has no duration or date). `View All ›` came back
the same day (user call, 2026-10-28: "view all button is missing. Implement it and make it work"), below.

- **Data.** `c.videos` is `[{ url, title }]`, seeded `VIDEO_SEED`: `VIDEOS`' titles with no link, each row
  carrying `art`, its seed photograph's index, which every rewrite spreads through (a seeded slot's `after`,
  `notes/list-editors.md`). `VIDEO_KEYS` is `url` and `title` alone, so an emptied seeded row drops, art and
  all — unlike `SLOT_KEYS`, on purpose: a row with neither has nothing to play or print.
- **`sectionVm`** reads `c.videos` under Retro alone: `vm.videos[]` is `{ title, embed, thumb, img }`,
  `embed` `youtubeEmbed(extUrl(url))` (`''` for a link naming no video, which stays a picture row), `thumb`
  `youtubeThumb()` (`i.ytimg.com/vi/<id>/hqdefault.jpg`; a playlist alone has none), `img` the thumb, else
  the row's seed art, else `null` (never undefined, or `Photo` falls back to the poster). The other four
  read `VIDEOS` as before. `youtubeEmbed` is now built on `youtubeParts()`, which `youtubeThumb` and
  `youtubeWatch` share; the gallery's addresses are unchanged (checked against `main` on twelve forms).
- **The stage** is the current row's thumbnail (no `data-photo`: it is the link's, not an upload) or the
  Poster while that row has none, under one rust-and-mustard play disc. Live, a click on it (or Enter /
  Space) mounts the gallery's `<iframe>` — same `allow`, `referrerPolicy`, `key={embed}` — so `autoplay=1`
  is the visitor's own click. A live row that plays is a `role="button"` that puts itself on the stage,
  playing. `cur` / `play` are `useState` at the head of `Video` (the file still has no effect); `cur` starts
  `null`, meaning the first row with an `embed`, and is read through `min(cur, n − 1)`, so a shorter list
  needs no effect. The current row's thumbnail carries a 3px rust ring on both surfaces.
- **hqdefault is 4:3 with the 16:9 picture letterboxed.** `cover` crops the bars only in a box at least
  16:9, and the stage (819:478) and rows (140:80) are narrower, so a YouTube picture is drawn at
  `scale(1.04)` inside its clipped box (`ytCrop`).
- **Gone under Retro:** the transport bar and corner discs, the artist row with its avatar, the three
  action discs and Follow, and the rows' length badge, source line and date. Their fields
  (`avatar`, `duration` at design 1, `followCta`) take `{ Retro: [], '*': [1] }`-shaped `in`, so
  the copy stays in `c`. The row title wraps to two lines and clamps (`-webkit-line-clamp`). At 390 the
  stage and the panel stand 20 apart (the artist row's padding was that gap).
- **The heading and line under the stage follow the video** (user calls, 2026-10-28, each the recommended
  option: "the video description is static now"). The label is the stage row's title, and the line under it is
  `vm.videos[].line`: the row's `desc`, else `by <channel>`, the `author_name` oEmbed gave for that very link
  (`by`, stored with `byFor`, its watch address, so a changed link never shows the old channel). oEmbed has
  no description, and the Data API needs a key, so the description is the artist's own. `heading` and
  `description` no longer reach Retro's design 1 (their copy stays in `c`). The seed rows carry a `desc` off
  `VIDEOS`' source and date (`videoSeedDesc`), cleared when the row's first answer lands, so a pasted link
  shows its channel and not a seeded line. `VIDEO_KEYS` counts `desc`. Inline, `desc` is a slot only on the
  stage's row; the rest are `INLINE_HEAD`'s (`drawnSeq`'s video arm names the stage's row).
- **View All goes to the artist's channel** (2026-10-28, after the first pass dropped it). `allCta` reaches
  Retro's design 1 again, and a new `channel` field (*List link address*, a `UrlInput`, Retro's design 1
  alone) is its address: `vm.videoAllHref` is `extUrl(c.channel)`, and live, with an address, the label is
  an `extLink` anchor in a new tab; with none, and on the canvas, it stays the frame's label. It is a plain
  link, so it works from `file://` too. **It fills itself in:** while `c.channel` is absent, `VideosField`
  asks oEmbed about every link (not only those waiting for a title) and offers the first answer's
  `author_url` (`youtubeChannel()`: absolute for a video, a bare `/channel/…` path for some playlists, so it
  is resolved against youtube.com) once, through `api.setContent`. An address the artist types or empties
  is never replaced, since the key is then present. The other four templates keep their label.
- **The height is no longer the frame's.** With the artist row and the rows' lines gone, Retro's layout 2
  is shorter than session 11's 641 / 1112 / 1102; `vm.pad`'s Retro row is kept.
- **`VideosField`** (`EncoreBuilder.jsx`, beside `StepsField`): a Link (`UrlInput`, whose check adds
  *Not a YouTube video or playlist link, so it won't play.* to `urlProblem`) and a Title (`CappedText`) per
  row, up / down arrows (the first row is the stage's), remove, *Add video*, a 55×31 thumbnail once the link
  names a video. **The title lookup is the builder's first network request**: once the rows have been
  still for 500 ms, every link still needing a title (empty, or still its seed row's) is asked of
  `https://www.youtube.com/oembed?url=<youtubeWatch>&format=json`, which answers CORS for an http origin and
  for `file://`'s `null` (checked 2026-10-28). The answer lands only on a row still holding that link and
  still needing a title, read off the latest rows through a ref, so a typed title is never overwritten.
  The full title is stored; the page's clamp shortens it. A failure reads *Couldn't fetch the title. Type
  one.* and is not retried until the panel remounts. The unmount guard is re-armed on every mount:
  StrictMode's mount, unmount, mount left it false and dropped every answer (found by hand).
- **Inline editing:** `INLINE_ROWS.video = { videos: ['title'] }`; `inline-probe --cat video` Retro L2
  8 hit (heading, description, six titles), L4 2, PASS at 1440 and 768. `photo-probe` (`--check`, `--blank`,
  `--drop`) Retro L2 and L4 PASS: the seeded page draws the Poster. A page whose first row has a link draws
  no Poster, so a probe of such a hand-built page would report the slot MISSING; the hint says when it shows.
- **Playback needs an http(s) origin, and where there is none the rows link out** (user report, 2026-10-28:
  "after publishing, videos are not playable"). YouTube refuses an embed whose page sends no Referer with
  Error 153, and a published tab opened on `about:blank` sends none. That covers the double-clickable `file://`
  builder, and a host with no `published.html` beside `index.html` (JP-134's fallback). The `file://` Preview
  sends none either. Neither YouTube's `origin` nor its `widget_referrer` parameter stands in for the Referer
  (tried in the `about:blank` tab, 2026-10-28). So `sectionVm({ embeds })`, which `PublishedPage` reads off its
  own `win.location` (`/^https?:$/`), sets `vm.videoEmbeds`. Where it is false, the live stage and every row that
  names a video are an `<a>` to the link as the artist gave it (`vm.videos[].href`), in a new tab (`extLink`),
  and no iframe is mounted. Over http(s) nothing changes. The canvas never reads it, being not live. The root
  `index.html` also has to be refreshed from the standalone build, or it is the old picture of a player.
- **A title this field filled in is not the artist's** (JP-161, `plans/video-qa-fixes.md`, user call 2026-10-29). The
  answer's title is stored with `tAuto`, the same text; `videoNeedsTitle` treats a row whose `title` still equals
  its `tAuto` like an empty one, so the next link's answer replaces it, and any edit after (the panel's box or the
  canvas, which both write the row's `title`) ends the match, so a typed title stays. A link edit that changes the
  row's watch address clears an auto title, `tAuto`, `by` and `byFor` in the same write (`setUrl`), so the old
  video's title and channel name never stand under the new one while it is looked up or if the lookup fails; a
  half-typed address names no video and clears too, and the cached answer restores it when the link comes back.
  **View All follows the same rule**: `c.channelAuto` is the address `VideosField` wrote. While `c.channel` is
  absent or equals it, the address is the first row's answer that has a channel (`syncChannel`), and it is
  cleared, key and `channelAuto` both, when no row names a video; a row whose answer has not landed leaves it
  where it is. An address the artist typed or emptied differs from `channelAuto` and is never touched.
- **Open:** a playlist-only row has no `thumb` (`youtubeThumb` needs a video id), so it shows its seed art or
  the shade ground. oEmbed does return a playlist's `thumbnail_url`; storing it on the row is the fix if wanted.

### The rollout to Lime, Grunge, Editorial and Pop (2026-10-28)

User calls, put with `AskUserQuestion`, each the recommended option: **layout 2 only** (layout 4 stays a
picture on all five, Retro included); **the stage's play disc is the accent disc**; **the dead picture
and its fields are deleted**, by CLAUDE.md's rule that a field no design reads is deleted.

- **One tree, no gate.** `yt` is gone from `v1`: every template takes the YouTube path, and the drawn
  transport, the corner discs, the artist row (avatar, name, the three action discs, Follow) and the rows'
  running time, source line and date are deleted from the JSX, with `ctl`, `act`, `actPop`, `limePause`,
  `dots`, `shade` and the lucide `Maximize` / `Bookmark` / `Link2` / `Bell` imports. Retro renders
  byte-identical (the digest, below).
- **What each template keeps of its own.** The stage takes the old player's radius
  (`gr ? 15 : ed ? 0 : lime ? 50 : 40`: Grunge 15, Editorial square, Lime and Pop 50, Retro 40), and its
  Poster fallback reads `s.imagePos` under Grunge, Editorial and Pop, as the old player's did. The panel
  (Grunge's 1px ring, Editorial's dashed `DashRule`, Lime's and Pop's bare box), the thumbnails (Lime's 154
  narrow, Editorial's square, the corner play disc and its per-template radii and triangles) and the faced
  uppercase row titles are unchanged; the titles take the two-line clamp under every template.
- **The play disc** is Retro's rust on mustard with its hard block, and under the four the accent on its own
  ink, `s.ac` / `s.acFg`, held by the `stroke/1` hairline (`hair`), no shadow: Lime acid green, Grunge red,
  Editorial terracotta, Pop pink. A circle, but Grunge's, a rounded square at its pause disc's R8 on 28,
  scaled to the 72 / 56 disc, since every disc in its frame is one.
- **The current row's ring** is `rust`, which is `s.ac` on every template, so it needed no arm; its
  `borderRadius: 'inherit'` keeps Editorial's square. **The stage's ground** stays `#111111` on all five, a
  player's black: it shows only before the iframe paints, or round a row with no picture.
- **The 390 gap** between stage and panel is 20 on every template: it was the artist row's bottom padding.
- **Data.** `vm.videos` and `vm.videoAllHref` read `c.videos` / `c.channel` under every template, and the
  static `VIDEOS` arm is gone; `VIDEOS` stays as `VIDEO_SEED`'s source, less its unread `length`. `vm.videoDesc`
  and `vm.videoFollow`, `DEFS.videoDesc` and `VIDEO_FOLLOW` are deleted, and so is `defaultImage`'s video
  avatar arm. `videos` and `channel` are `in: [1]`, `heading` and `duration` `[3]`;
  `IDENTITY_CHARS.video.title`'s design-1 seat is `null` on all five; `INLINE_HEAD`'s row is
  `'*.1.video.videos.desc'`. `VideosField`, `drawnSeq` and `INLINE_ROWS.video` were already
  template-agnostic and did not change.
- **Caps** (`limits.mjs video --designs=1`): `videos.title` Lime 39, Grunge 46, Pop 29, Editorial 21 (Retro
  re-measured 50); `videos.desc` 63 on all five (the 390 meta line binds). Pop's and Editorial's seeds already
  take two lines in Titan's and Gloock's capitals, so their caps are the tightest, and a longer YouTube title
  is clamped at a word with `…`; the full title is still stored.
- **Proved** on the working tree: `npm run build` clean; `limits.mjs video` `--check` 0 failing, `--seeds` 0
  over; `inline-probe --check` at layouts 2 and 4 and `photo-probe --check` / `--blank` / `--drop` at layout 2,
  1440 and 768, PASS on all five templates (25 runs; the video's avatar is no longer a photo slot, and no run
  reports it MISSING); `page-check T 1,0,2,3` on the four: no console error on any card, `overflow390` 0, and
  the seams with the media above and the repertoire below meet cleanly (layout 2's are straight); two-build
  digest against `af68856`, plain, `&above=media` and `&below=video` (720 renders each, port normalised):
  **exactly 24 files differ in each**, the video at arch 0 and 1 under Lime, Grunge, Editorial and Pop at three
  widths, and Retro, layout 4 and every other section are byte-identical. Driven by hand on setup card 2 of
  each of the four: a `watch?v=`, a `youtu.be` and a playlist link fill their titles and channels and the
  List link address (`@RickAstleyYT`); in Preview at Desktop, Tablet and Mobile the stage mounts the embed,
  a row puts its video on the stage, the ring, heading and line follow, and View All is the channel; the
  `file://` standalone build's published tab (`about:blank`) links the stage and all four rows out to YouTube
  in a new tab, mounts no player, and keeps View All.

## Layout 4 plays the list (all five, 2026-10-28)

`plans/video-youtube-4.md`, calls 7–10 put with `AskUserQuestion` before the session and call 11 during it,
each the recommended option; they reopen call 2 for layout 4, as rows 12 and 13 did for layout 2. **Layout 4
plays layout 2's list** (`videos` `in: [1, 3]`, one `VideosField`, so a section moved between the two layouts
keeps its links); **the controls become real and the fake ones go** (the centre disc is Play, the skip discs
step the list, the foot band and `duration` are deleted); **the top bar prints the playing video's title**;
**one session for all five**; and **while a video plays, the skip discs stay at the card's two edges**
(call 11: the plan had them go with the head band, which would have left the rest of the list unreachable
once Play was pressed, the very thing call 7 declined).

- **One state, hoisted.** `cur` / `play`, `first` / `at` / `now` / `playing`, `out()`, `startable`, `ytCrop`
  and the iframe (`frame`) stand at `Video`'s head above both branches, so the two players cannot drift.
  `cur` is read through `min(cur ?? first, n − 1)` as before; the file still has no effect.
- **The picture** is the playing row's `thumb` at `ytCrop` (no `data-photo`), else the Poster with `backdrop` and,
  under Grunge, Editorial and Pop, `s.imagePos`, as before. The box is 1328:754 (370:209 at 390), about 1% of
  hqdefault's bar against layout 2's 4%; the same `scale(1.04)` hides it. The scrim and `Photo backdrop` keep
  their place.
- **The top bar**: the arrow always, then the row's title (`now.title`, clamped by `videos.title`'s design-3 seat),
  in the band's existing type and ellipsis, uppercased under Grunge, Editorial and Pop as the name was. An
  untitled row and an emptied list leave the arrow alone (decided in code: the arrow is the frame's chrome, not
  a label for the title).
- **The centre row**: `[skip back] [play] [skip forward]` at 40 / 64 / 40, every disc a circle in its template's
  cream and glyph (the frames' rounded squares were the foot's chips, which went). Lime's play mark is
  `LIME_TRANSPORT`'s triangle (`LimeTransportGlyph kind="play"`) at the pause's 11.189 height; elsewhere lucide
  `Play` at the pause's 16.8. Each is nudged right (1.6 / 1.9 × z) by layout 2's own 3-on-26 offset, since a
  triangle's weight sits left of its box's centre. The skips keep `LimeSkip` / `SkipBack` / `SkipForward`, and are
  drawn only while the list has two or more rows.
- **Live, with embeds**: the picture's layer (a `role="button"` span, `inset: 0`, after the scrim and before the
  chrome) starts the video on a click or Enter / Space; the head band and the centre row take
  `pointer-events: none` (live only), so a click on the play disc or the title lands on the layer, and the skip
  discs alone take `pointer-events: auto` and `stopPropagation`. The discs are the layer's siblings, never its
  children: no control nests in another. Tab order: the picture (Play), Previous, Next. Playing, the iframe fills
  the box and the head band, the play disc, the scrim and the picture go; the two skips stand at `padX` from the
  box's left and right edges at mid-height. A skip sets `cur` to `(at ± 1) mod n` and leaves `play` alone: stopped,
  the picture and the title change; playing, the next video mounts and plays. **Skipping while playing onto a row
  with no video** (a seed row, a link naming none) shows its picture with the inert play disc and the discs back in
  the centre, `play` still set, so the next skip onto a playable row plays it without another click (the
  visitor's gesture, made on the skip).
- **Live, without embeds** (`file://`, `about:blank`): the layer is an `extLink` anchor to the row's `href` in a new
  tab, labelled *Watch … on YouTube*; no iframe mounts and the skips still step the picture, the title and the link.
- **The canvas** draws the seeded or linked picture, the title and the discs, with no handler, link, role or cursor
  (so `photo-probe` still reaches the Poster, and the inline editor the title).
- **Data.** `FIELDS.video.duration`, `VIDEO_DURATION`, `VIDEO_MARK`, `clockAt` and `vm.videoDur` / `videoAt` /
  `videoPct` are deleted (nothing outside the video read them: `grep -rn` over `source/`); `IDENTITY_CHARS.video`
  is deleted, since every seat was `null` once layout 4 stopped printing the name (`identityCapOf` reads an absent
  row as no cap, as for the header and the repertoire). `vm.videos` and `vm.videoEmbeds` were already resolved at
  every design. `channel` / `allCta` stay `in: [1]`; `VideosField` still offers the channel at layout 4 while
  `c.channel` is absent, where it waits for layout 2. In the lucide import, `Volume2` and `Settings` went (layout 4's
  alone); `Pause` stays, for the media player.
- **Inline ledger.** `'*.3.video.videos.desc'` is an `INLINE_OFF` row (*not drawn*), and
  `'*.3.video.videos.title'` an `INLINE_HEAD` row (*live-only copy*): the top bar prints the title of the row
  `drawnSeq`'s video arm already names (the first row with a player, else the first), so **`drawnSeq` needed no
  change**, and is not design-aware: `INLINE_HEAD` names the column per design.
- **The Description box at layout 4.** `VideosField` lists it at every layout it is shown at, and a `null` seat would
  have handed `CappedText` no cap (no counter, no `maxLength`), so copy typed at layout 4 could outrun layout 2's
  seat unseen; the design-3 seat is layout 2's 63 instead. It clamps nothing at layout 4, which draws no description
  (`limits.mjs --check --designs=3`: *unseen*, 0 failing).
- **Caps** (`limits.mjs video --designs=3 --keys=videos.title`): Retro **54**, Lime **50**, Grunge **55**, Editorial
  **29**, Pop **35** (Retro 180 / 119 / 54, Lime 149 / 96 / 50, Grunge 163 / 105 / 55, Editorial 89 / 58 / 29, Pop
  108 / 66 / 35 at 1440 / 768 / 390: 390's box binds on all five), exactly the old `IDENTITY_CHARS.video.title` seats,
  as they should be (the same box and type). The longest seed title is 20, so `--seeds` reports 0 over; `--check` 0
  failing, and `who.title` / `who.seal` read *unseen* at every video design.
- **The height is the frame's still**: nothing in the band moved, the foot band and the transport being absolute
  inside the box. `page-check` 1440 / 390: Retro 1156 / 375, Lime 1186 / 387, Grunge 1186 / 380, Editorial 1175 /
  404, Pop 1143 / 383, the sessions' own numbers.
- **Proved** on the working tree: `npm run build` clean; `limits.mjs video` `--check` 0 failing and `--seeds` 0 over;
  `inline-probe --theme T --layout 2,4 --width 1440,768 --check` PASS on all five (whole page; the video at layout 4
  hits `video.heading` and `video.videos[0].title`, rows 1–5 *live-only copy*, every `desc` *not drawn*; layout 2
  unchanged at 9 video hits); `photo-probe --layout 4 --width 1440,768` `--blank` and `--drop` PASS on all five, and
  `--check` PASS on Retro, Lime, Grunge and Pop. **Editorial's plain `--check` flakes** on another section's photo
  (`header.image` or `media.tracks:2`, *the dialog frames null*: the crop dialog's image not yet loaded) in one run of
  two, and the same probe against `7314ad8` fails it in two of two, so it predates this change; the video's poster hits
  on every run. `page-check T 3,0,1,2` on all five: no console error or warning on any card, `overflow390` 0, the seams
  to the media above and the gallery below as before. **Two-build digest against `7314ad8`** (720 renders each, port
  normalised), plain, `&above=media` and `&below=video`: **exactly 30 files differ in each**, the video at arch 2 and 3
  (layout 4's folded pair) under all five templates at three widths; layout 2 and every other section are
  byte-identical, so the hoist leaked nothing, and Grunge's 390 torn head (`&above=media`) is still drawn. Driven by
  hand on setup card 4 of each template (`yt4-hand.mjs`, headless shell): a `watch?v=`, a `youtu.be` and a playlist
  link fill their titles, the top bar shows the first (clamped at the cap), the panel lists Videos at layout 4, and
  layout 2 and back keep the list; in Preview at Desktop, Tablet and Mobile, a skip while stopped changes the picture
  and title, Previous from the first wraps to the last (a seed row: the Poster, no play layer) and Next back to the
  first, Play mounts the embed with the skips at the edges (24 / 1255 of 1319 at Desktop), skip while playing plays
  the next video and then the playlist (`videoseries`), and a one-video list draws no skips and still plays. In the
  `file://` standalone build's published tab (`about:blank`) the picture is *Watch … on YouTube* in a new tab, no
  player mounts, and the skips step the title, picture and link. The root `index.html` and `published.html` are
  refreshed from the standalone build.

## A player that cannot play is not drawn, and layout 4's pill (JP-162, JP-163; 2026-10-29)

`plans/video-qa-fixes.md`, session 2; calls 1 and 2, user calls, the recommended option each.

- **A video section with nothing to play is left out of the published page and Preview** (call 1 (A)).
  `videoPlayable(section)` in `data.js` is true when some row of `c.videos` (the seed rows when the key is absent)
  has a link that names a YouTube video or playlist, which is what both `embed` and `href` come from. It is pure,
  so `PublishedPage` asks it without a view-model: `sections` is filtered at the head of the component, **before**
  `navSections`, `pageRows`, `pageDesignOf` and the `above` / `below` the neighbours read, so Lime's layout-4
  seams and Grunge's 390 torn head are drawn against the array that is drawn (the default page's media and gallery
  meet as on a page with no video). The seed rows carry no link, so a page nobody has edited, an emptied list and
  a list of Vimeo links are all left out. The canvas never filters. The Videos panel says so while it holds:
  *Not shown on the published page until a YouTube link is added.* (no canvas-toolbar note: no room).
- **A row that does not play draws no disc live** (call 1 (B)): `playsHere(row)` at `Video`'s head,
  `!s.live || (s.videoEmbeds ? !!row.embed : !!row.href)`, gates layout 2's stage disc, each row's corner disc and
  layout 4's centre disc. Layout 4 keeps a 64 spacer where the disc was while there are two or more rows, so the skip
  discs do not move under the pointer when a skip lands on such a row. Layout 2's *No videos yet.* is the canvas's
  alone (`!s.live`); it is unreachable live under (A) and gated anyway. The canvas keeps every disc.
- **Layout 4's title is on a pill** (call 2). With a title, the arrow and the title stand on a chip in the transport
  discs' own ground (`cream`), the arrow in their glyph colour and **the title in that ground's ink** (`creamInk`:
  `#111` under Retro, `s.tx` under Lime, `s.paperFg` elsewhere, layout 2's panel's). The plan said the glyph
  colour for both; measured, the glyph colour is a 16px mark and as a title it reads 4.14 / 3.69 / 3.46 / 3.14 on
  Retro / Grunge / Editorial / Pop (Lime 8.0), so the title takes the ink: **16.2 / 11.5 / 17.4 / 17.6 / 5.6**
  (Retro / Lime / Grunge / Editorial / Pop), the same at every width and over any picture. Padding 4 / 18 / 4 / 16
  × z (6 clipped the pill a pixel under Lime, Grunge and Editorial at 1440), radius a pill, the title still
  ellipsising (`minWidth: 0`). An untitled row keeps the bare arrow (call 9).
- **Caps.** The pill's padding binds the 390 box sooner: `videos.title` at layout 4 is Retro **48**, Lime **44**,
  Grunge **49**, Editorial **27**, Pop **31** (was 54 / 50 / 55 / 29 / 35; `limits.mjs video --designs=3
  --keys=videos.title`), `--check` 0 failing and `--seeds` 0 over.
- **Proved** on the working tree: default, one YouTube link, YouTube + Vimeo + YouTube, Vimeo alone and an empty list
  on Retro cards 2 and 4, in the published tab over http (section absent for the default, Vimeo-only and empty; present
  for the others; layout 2's mixed list has three discs, none on the Vimeo row; layout 4 plays and its skips stand);
  the digest of the video category (themes 0–4, three widths, against `5ac9e64`), plain, `&above=media` and
  `&below=video`: **exactly 30 files differ in each**, layout 4's arch 2 and 3 on all five templates, and layout 2
  is byte-identical; `inline-probe --cat video --check` at layouts 2 and 4, 1440 and 768, Retro and Pop PASS (the
  1 *unhit* at layout 4 is the baseline's too); `photo-probe --cat video --check` Retro and Pop PASS.


## Paperback layouts 2–4: the caps (session 12, 2026-11-21, plans/paperback/layout-1.md)

*Layout 2's rows below are superseded by this file's* Paperback · layout 2 *entry (its own trees, `plans/paperback/layout-2.md`,
2026-12-14 to 12-16); layouts 3 and 4's stand.*

- Layouts 2–4 are still Lime's / Pop's tree in Paperback's tokens. Every cap now has a `Paperback` row (none reads Pop's through `specAt`), measured by `limits.mjs video --themes=6 --designs=1,2,3 --upright`, then `--check` (0 failing) and `--seeds` (0 over). **The rule is lower-only and never under the seed:** a number the placeholder card cannot bear came down to what it bears, and one that bore more was left, so no cap rose. Lowered (layouts 2, 3, 4, an index per layout; `–` not read): `videos.title` [29,–,31] → [20,–,30]; `heading` [–,–,20] → [–,–,19]; `videos.desc` [63,–,63] → [61,–,63].
- **Rough edges (the seed is wider than the card holds a prose line of its length):** `videos.title` L2 (20, 18). The cap holds at the seed, `--check` reads it as `(floor)`, and the card draws the seed as it does at the other templates. A layout-2–4 pass with frames replaces all of these. **Layout 2's were (2026-12-15): its own tree's caps are in *Paperback · layout 2*, below.**

## Paperback · layout 2 (plans/paperback/layout-2.md, section 4, 2026-12-15)

The first video design of a template past the first five, and an own tree: **`PaperbackVideo2`** (`EncoreSection.jsx`), on
`s.v1 && s.paperback`, standing in `Video` after its hooks and the shared `at` / `now` / `playing` / `out` / `startable` / `playsHere` /
`frame`, which it takes in `g` (the media's `m`). Nothing of the shared *Dashboard player* is drawn; the iframe, the link-out and the
keyboard arms are the seam's. The stage pattern (`PAPER2_VIDEO`, `u(v)` in cqw, `'video'` in `PAPER2_STAGES`, so `vm.pad` is the surplus).
Design 0 folds onto it (`videoDesign`), so a stored `arch` 0 draws it too.

- **The page.** A white band under a lilac wedge, deep on the left, in `vm.seamAbove` (the media's `#9982DE` on setup card 2; not drawn
  when the neighbour is white), bleeding past 1440 by the surplus. 1440: the player column and the list (431.31) side by side; 768 and
  390: stacked. A yellow sparkle at 1440 alone.
- **The player** is a picture of one on the canvas: the stage row's YouTube cover (else its seeded photograph, else the initials), a pink
  disc in the frame's seat, and the transport bar (`02:05`, a pink progress at 52 %, the stage row's `length`, `HD` and four drawn corners).
  **Live it is the seam's**: no bar, the disc only on a row that plays here, a press mounts the iframe in the box as it is (YouTube
  letterboxes it; call 4), or, where the page cannot embed, the box links out.
- **Up next** (call 1): the list draws every row but the stage's, so the canvas is the frame (the stage `Late Lights — music video`, the
  list the frame's four). A pressed row moves onto the stage, playing, and the one it replaces returns to the list. **390 draws the
  list's first three.** `drawnSeq` / `drawnRows` (EncoreBuilder.jsx) name the stage first and the list after, so the inline editor
  pairs the stage's title with row 0 and the list's with the rest.
- **The artist row follows the stage video** (call 3): the avatar (a Paperback-only `avatar` image field, `in: { Paperback: [1] }`,
  seeded with the template's portrait through `SEEDS.Paperback.layouts[1].avatars.video`), its title, and its byline: the channel's
  name oEmbed gave for its link (`by`, when `byFor` is the link), else the artist's name, a drawn tick, then the row's `meta`. **Follow**
  (`followCta`, seeded `Follow`, not drawn at 390) and **View all ›** (`allCta`, seeded in the frame's case at this design alone,
  `fieldSeed`'s arm and `VIDEO2_PAPERBACK`) link to `channel` live, and with no channel are drawn as labels that link nowhere (the shared
  tree's View All rule). `Top music video` is `listHeading`.
- **Two row columns no YouTube link gives** (call 2), read at this design alone (`videoCols`): `meta`, the views line (the stage's
  follows the byline's tick; a row's is under its release), and `length`, the pink badge on a thumbnail (the stage's is the canvas
  bar's total). The release under a row's title is its `desc`; **the stage does not print its own** (`INLINE_HEAD`). All three are
  seeded with the frame's words, uncased, not drawn when emptied, and cleared when a pasted link's answer lands (`notes/list-editors.md`).
- **The seeds** are `VIDEOS_PAPERBACK2` (five rows: the frame's stage video, then its list's four) through `VIDEO_SEED_PAPERBACK2`
  (`seed: 'pb2'` beside `art`), and `videoSeed(themeName, design)` is what `sectionVm`, `repeaterRows` and `limits.mjs` read; every
  other design keeps `VIDEO_SEED`. Row art: the bio shot, then hero, viewer, shot 1 and shot 2 (`rowArt.video`); the stage's `image`
  is the bio shot. **The YouTube cover is scaled** (`ytCover`) so hqdefault's letterbox bars never show in a box that is not 16:9.
- **The focus box** ranks `followCta` by the node that is its value alone (`findFieldNode`): `follow` is a word inside the byline's
  `followers`, which stands first. **The harness's `&embeds=0`** renders the live page that cannot embed (the link-out arms).
- **Ledger.** `INLINE_ROWS.video` names the two columns, so each row's views line and badge open on a click; `INLINE_OFF`
  `'*.*.video.videos.meta'` and `.length` (no other design draws them), re-opened by `null` rows at `Paperback.1.`; `INLINE_HEAD` `'Paperback.1.video.videos.desc'` (the stage's row). No `PHOTO_OFF` / `PHOTO_HEAD` row.
- **Caps** (`limits.mjs video --themes=6 --designs=1`, every column written into all five rows, `rowsAt`): `videos.title` 48 (two lines in
  a list row, the project's extra line), `desc` 41 and `meta` 41 (one line in the 390 row), `listHeading` 27 (beside View all at 1440;
  390 wraps past 29). Held by judgement: `length` 8 (measures 24, where 768's badge meets the title column), `followCta` 16 (103) and
  `allCta` 16 (68). **The byline's name** is `IDENTITY_CHARS.video.title` 84, measured by hand on the byline's height (two lines at 390),
  since `limits.mjs`'s `who.title` reads the name's own seat and passed it at 124. `--check` 0 failing, `--seeds` 0 over.

## Midcentury · layout 2 (plans/midcentury/layout-2.md, section 4, 2026-12-17)

`MidcenturyVideo2` and `MC2_VIDEO` (`EncoreSection.jsx`), dispatched from `Video` after its hooks and seam, beside Paperback's, with the
same `g` (`at`, `now`, `playing`, `out`, `startable`, `playsHere`, `frame`, `setCur`, `setPlay`). Frames `208:23109` · `208:3639` ·
`208:6665` (1440 × 902.06, 768 × 1088.26, 390 × 1108.24).

- **The picture.** A clay band (`SCHEMES_OF.Midcentury[1].video` is 4). A square-cornered player (the stage video's YouTube picture,
  else the Poster; a rust play disc 84 / 72 / 59), the artist row under it (the `avatar` disc, the stage video's title over its
  channel's name, a drawn tick and its views line, the rust `Follow →` at 1440 and 768), and the list: `Top music video`, `View all ›`,
  a navy rule at half strength, and a row a video (a thumbnail with the rust length badge, the title, the release line, the views
  line). 1440 sets player and list side by side (2.06fr : 1fr), the player taking the list's height; 768 stacks them with the rows two
  to a line; 390 one to a line. `McMark` stands at the band's bottom-right at 1440 and 390, its quarter the ground's own clay (so two
  shapes show, as the node has it); 768 draws none.
- **Paperback's four answers hold** (user call): the list is every video but the stage's, 390 draws the first three; rows carry
  `meta` and `length` (`videoCols`); the artist row follows the stage video; the transport bar (`02:05`, the rail at 52 %, the stage
  video's `length`, `HD` and four drawn corners) is the canvas's alone, in cream (user call: the node's `#15263A` is unreadable on
  the gradient).
- **One tree, one seat, wherever the video stands** (user call): a video at layout 1 folds onto design 1 and Add section gives
  `arch` 1 on any page, so a Midcentury video at layouts 1 and 2 is this tree on clay. Layout 4 is still the shared tree in
  Midcentury's tokens.
- **Seeds.** The frame's five rows are Paperback's word for word, so `videoSeed('Midcentury', 1)` is `VIDEO_SEED_PAPERBACK2` (rows keep
  `seed: 'pb2'`; no new tag) and `videoCols` gives `['meta', 'length']`. `listHeading`, `allCta` and `followCta` seed from
  `VIDEO2_MIDCENTURY` (the same three words in its own table), read by `sectionVm` and `fieldSeed`. `avatar`, `listHeading` and
  `followCta` gain `Midcentury: [1]`.
- **Photographs.** The poster is `midcentury2-stage.jpg`, the frame's own 1440 fill (885 × 641, q70, 118,442 bytes; user call:
  the hero file is a 445-wide portrait of it). The avatar is the template's armchair portrait. Row art: the stage, the desk, the
  viewer's singer, shot 1 and `midcentury2-street.jpg` (session 0's file, imported here). The 768 and 390 stages are the centred cover
  of the one file, where the frames crop tighter (390 is a closer portrait).
- **Glyphs.** `▶︎`, `✔︎` (`McTick`) and `⛶` are drawn. `›` is the `allCta` field's own character and `→` the pill's typed one; both are
  in the Space Mono the page loads.
- **Live.** The player and each playable row are `role="button"` spans with a tab stop, as Paperback's are, and here they also
  draw the page's ring (`.hv-focus`, navy, `--hvRing` on the root; seen on a 768 row, where the 3 px offset stands in the
  neighbouring cell's margin). Where the tab cannot embed (`&embeds=0` with linked rows, all three widths) the player and each
  row are `<a target="_blank">` to the video on YouTube, no button is drawn and a click mounts no player. A pressed row moves onto the stage playing and
  the one it replaced returns to the list. `MidcenturyPill2` took an `ext` prop (an outbound `extLink`) for Follow.
- **Ledger.** `INLINE_OFF` `Midcentury.1.video.videos.meta` / `.length` `null` (re-opening the `*.*` rows), `INLINE_HEAD`
  `Midcentury.1.video.videos.desc`; `drawnRows` / `drawnSeq` name Midcentury beside Paperback (stage first, then the list).
- **Caps** (`limits.mjs video --themes=9 --designs=1`; `--check --extra-lines=videos.desc` 0 failing but the name, below; `--seeds` 0 over):
  `videos.title` 44 (three lines in the 768 cell's 156 column), `desc` 41 (two lines at 768: it measures 47, one line is 26),
  `meta` 34 (one line), `listHeading` 22 (one line beside the seeded View all at 1440). Held by judgement, Paperback's numbers:
  `length` 8 (measures 21), `followCta` 16 (82), `allCta` 16 (55). **The byline's name**, `IDENTITY_CHARS.video.title`, is 55, measured
  by hand on the byline's height as Paperback's was: with the views line at its own cap the byline is two lines at 390 at 55 and
  three at 60 (one line at 768 to 50, at 1440 to 55). The probe's `who.title` reads the byline's first wrap (17), which would have
  cut the name from 26 to 17 on a layout-1 page that adds a video. **`--check` therefore reports `who.title` failing at 390 at 55**
  (`overlap`: the wrapped name's box takes in the tick and the views line beside it, which is the wrap itself); every other cap passes.
- **Checked by design**: `fieldCap` / `colCaps` for the video under Midcentury, before and after, differ at design 1 alone (layout 4's
  rows are what the fallback gave), and `identityCap` over a layout-1 and a card-2 page is unchanged (26 and 15 for the name).
- **Short lists.** No video: the player keeps its seat with the Poster, no artist row, the head, the rule and `No videos yet.` on the
  canvas. One video: the stage alone, the list its head and rule.


## Headliner · layout 2 (plans/headliner/layout-2.md, section 4, 2026-12-19)

`HeadlinerVideo2` and `HL2_VIDEO` (`EncoreSection.jsx`), dispatched from `Video` after its hooks and seam, beside Midcentury's, with the
same `g`. Frames `208:11700` · `208:19076` · `208:24052` (1440 × 902, 768 × 1046.93, 390 × 1108.04).

- **The picture.** A maroon band (`SCHEMES_OF.Headliner[1].video` is 3). A player in a black keyline (4 px at 1440, 3 narrow; the stage
  video's YouTube picture, else the Poster; an orange play square 84 / 72 / 59), the artist row (a square avatar in a 2 px sand keyline, the
  stage video's title over its channel's name, a drawn tick and its views line, the orange `Follow ↗` at 1440 and 768), and the list:
  `Top music video`, `View all ›`, a 2 px sand rule, and a row a video (a black-keylined thumbnail with the orange length badge, the title,
  the release line, all Anton capitals, and the views line in Inter Tight as typed). 1440 sets player and list side by side (2.06fr : 1fr), the
  player taking the list's height; 768 stacks them with the rows two to a line; 390 one to a line. Sand is `s.onScheme[1].bg`: the
  seat's own `s.tx` is the cream.
- **Paperback's and Midcentury's behaviour holds** (user call, 2026-12-19): the list is every video but the stage's, 390 draws the first three and
  no Follow; rows carry `meta` and `length`; the artist row follows the stage video; the transport bar is the canvas's alone.
- **One tree wherever the video stands** (user call): a video at layout 1 folds onto design 1, so a layout-1 page's is this tree too. It was the
  shared rounded player with Retro's thumbnails, another performer's. Layout 4 is still the shared tree in Headliner's tokens.
- **The gate is a `COPY2.video` row** (data.js). `copy2('video', …)` is what `video2` in `sectionVm`, `video2Design` (so `videoSeed` and
  `videoCols`), `fieldSeed`'s generic line, `drawnRows` and `drawnSeq` read: a later template joins all of them by writing its row. Still by name:
  `limits.mjs`'s `rowsAt`, the `in` and cap rows, the ledgers and the hints.
- **Photographs.** The poster is the frame's own fill, `headliner2-video.jpg` (879 × 633, 108,810 bytes). **On a phone it is `headliner-bio.jpg`**, the
  same shot in portrait (user call): the 336 × 594 player would show 41 % of the landscape file's width. The device is
  `layouts[d].phone[cat]` in `SEEDS`, read by `defaultImage(…, 'phone', d)` at `vm.image` while the width is mobile and the key is absent;
  an artist's own picture is drawn at every width. The panel and the photo editor show the landscape file. Row art: the stage's, the street, the singer, the mirror, the guitar.
- **Thumbnail crops** are `HL2_VIDEO_POS` (EncoreBuilder.jsx), carried as `vm.videos[].pos`, not `FOCUS` rows, because the files stand in other
  sections. They match the 1440 and 390 frames. **The 768 frame blows the same pictures up about twice and cuts the faces**: ours show the whole face.
- **White edges.** `headliner-avatar` has two white rows at its top and left, `headliner-viewer` one at its right and bottom: a seeded avatar is
  scaled 1.04 (`vm.videoAvatarSeed`) and a seeded thumbnail 1.02, inside their clipped boxes. An upload is not.
- **Keylined boxes are painted black, not sand**: a ground under a border shows as a light hairline round it at the canvas scale. The sand of an
  empty seat is its picture's. With no Poster the player's initials stand over the play square, which would cut them.
- **YouTube pictures at 1440 are always scaled for a 4:3 box** (`ytCover(1)`): a sixth video makes the player 1.09 : 1, where the frame's own ratio leaves
  YouTube's black bar at the top. Midcentury's still passes the frame's ratio and shows about 9 px of it, top and bottom, with six videos; Paperback's does not.
- **Glyphs.** `▶`, `✔︎`, `⛶` and `↗` are drawn (neither served face holds them). The frames' tick reads near black because its run falls to the import's
  emoji font; the run's own fill is the sand, which ours takes.
- **Live.** As Midcentury's. Tab reaches the player, Follow, View all and each row in that order (7 stops at 1440 and 768, 5 at 390, with five videos); the player and
  rows take the sand ring (`.hv-focus`), Follow, View all and, where the tab cannot embed, the player's and rows' links the browser's default one, as Midcentury's do.
- **Ledger.** `INLINE_OFF` `Headliner.1.video.videos.meta` / `.length` `null`, `INLINE_HEAD` `Headliner.1.video.videos.desc`.
- **Caps** (`limits.mjs video --themes=7 --designs=1`): `videos.title` 46, `desc` 41 (45 is one line at 390), `meta` 34 (46), `listHeading` 27 (31 at
  1440, beside View all), `length` 8 (24), `followCta` 16 (109), `allCta` 16 (72), and the byline's name 58, the media's own number. `--seeds`: 0 over.
  **`--check` is not clean here: three lines of design 1 fail, no flag clears them, and each was read by hand.** `videos.title` at 768: the probe stops at 31, where the second line begins, because Anton's
  letters box stands 4 px past its line's; the letters do not, and 46 characters of words are two lines at every width (a run of `W`
  three). `videos.desc` at 1440 (`overlap`): the title's letters box over the release line, the same artefact; 45 is one line. The name at 390: 34 is the byline's first wrap; at 58 it is two lines in words (80 still is), three only as a run of `W`. The layout-4 `heading`
  and `videos.title` fail on the placeholder as they did before (its title measures 39 under Grunge's 49; the longest seed is 25).
- **Short lists.** As Midcentury's: none keeps the Poster, the head, the rule and `No videos yet.` (canvas); one keeps the head and rule.

## Backline · layout 2 (plans/backline/layout-2.md, section 4, 2026-12-22)

`BacklineVideo2` (`EncoreSection.jsx`, before `Video`; `208:50909` 1440 × 902, `208:49812` 768 × 1037.04, `208:58006` 390 × 1108), dispatched from `Video` after its hooks on `s.v1 && s.backline`
with Headliner's bundle, `{ at, now, playing, out, startable, playsHere, frame, setCur, setPlay }`.

- **The picture.** A pale band (Scheme 9) under the torn head of the section above. The player is a white card (10 / 8.6 / 7 of white) with a soft shadow, a round mustard play (84 / 72 / 59) at 46 % of the picture's height
  and a dashed transport bar with a white tick. Under it the artist row: a white-edged photograph turned −3°, the stage video's title, the byline with a drawn tick, an ink `Follow →` (1440 and 768). The list: `top music video`,
  `View all ›`, a dashed ink rule, a row a video (a white-carded thumbnail, a mustard length badge, the title, the release line, the views line as typed). 1440 sets player and list side by side, the player taking the list's
  height; 768 stacks them, rows two to a line; 390 one to a line.
- **The other three templates' behaviour** (user call): the list is every video but the stage's, 390 draws the first three and no Follow, a picked row moves onto the stage, the transport bar is the canvas's alone.
- **One tree wherever the video stands** (user call): a video at layout 1 folds onto design 1 and draws this tree. The layout-1 gallery under it keeps its own fixed olive tear, as before.
- **Heights are minimums** (user call). A sixth video makes the 1440 section 876 on the canvas where the seeded one is 739.
- **The wide typewriter face at every width**, measured at 4×: the 768 title's ink top is 679.89 in the frame, 679.39 in the wide face and 678.39 in the narrow. `display`'s gate names the video.
- **Photographs.** The poster is `backline2-wall.jpg` at every width: its centred crop at 390 is the frame's two men, so there is no phone file. Rows: the wall (for a stage video moved into the list), hills, sunset, overcast
  (`backline2-overcast.jpg`, imported here), lounge. The avatar is a crop of `backline-bio.jpg`, two men where the frame's shows four (user call). Crops are `BL2_VIDEO_POS` and `BL2_VIDEO_AVATAR_POS`
  (`EncoreBuilder.jsx`), carried as `videos[].pos` and `vm.videoAvatarPos`, not `FOCUS` rows, since the media's fan uses the same files.
- **The 768 frame blows its thumbnails up about twice and cuts the heads**: ours show the whole faces (user call).
- **768 text inset.** The frame leaves no gap between the two row cells, so a long line would touch the next card: `rows.inset` keeps 10 px clear.
- **`BacklinePill2` takes `ext`**, an outbound address (Follow goes to the List link).
- **Ledger.** `INLINE_OFF` `Backline.1.video.videos.meta` / `.length` `null`; `INLINE_HEAD` `Backline.1.video.videos.desc`. `limits.mjs`'s `rowsAt` now asks `copy2('video', …)`, so a later template joins by its row.
- **Caps** (`limits.mjs video --themes=8 --designs=1 --upright`; `--check` 0 failing, `--seeds` 0 over): `videos.title` 46, `desc` 37 (one line at 390), `meta` 34 (39), `length` 8 (14), `listHeading` 22 (25), `allCta` 16 (60),
  `followCta` 16 (91), and the byline's name 60, by hand: two lines at 390 in words (70 is three), three as a run of `W` from 50.
- **Live.** Player, Follow, View all, then each row that has a link, in Tab order; the player and rows take the ink ring, Follow and View all the browser's own. Where the tab cannot embed, the player and rows are links to YouTube.

## Lattice · layout 2 (plans/lattice/layout-2.md, section 4, 2026-12-23)

`LatticeVideo2` / `LT2_VIDEO` (`EncoreSection.jsx`, before `Video`; `208:4577` 1440 × 902, `208:9649` 768 × 1061.9, `208:13574` 390 × 1108.05), dispatched from `Video` after its hooks on `s.v1 && s.lattice` with Headliner's
bundle, `{ at, now, playing, out, startable, playsHere, frame, setCur, setPlay }`.

- **The picture.** One near-black band (Scheme 8) with straight seams. The player: a white square play (84 / 72 / 59, radius 2) at 46 % of the picture's height, and a time bar drawn as a barcode, white bars on a 5 px pitch at every width with one orange
  tick at 52 %. The artist row: a rounded photograph in a pale hairline, the stage video's title, the byline with a drawn tick, and `Follow →` between four corner marks (1440 and 768). The list: `Top music video`, `View all ›`, a 2 px rule, a row
  a video (a thumbnail with an orange length tag, the title, the release line in mono, the views line in Archivo as typed). 1440 sets player and list side by side, the player taking the list's height; 768 stacks them, two rows to a line; 390 one.
- **The other four templates' behaviour** (user call): the list is every video but the stage's, 390 draws the first three and no Follow, a picked row moves onto the stage and plays, and the time bar is the canvas's alone.
- **One tree wherever the video stands** (user call): a video at layout 1 folds onto design 1 and draws this tree, where it stood on Retro's photographs in the placeholder before.
- **Heights are minimums.** A sixth video makes the 1440 section 878 on the canvas where the seeded one is 739.
- **The frames' keyline round each picture is the ground's own `#111111`**, so it cannot be seen: it is padding here (4 / 3 / 3), not a border.
- **The 768 frame blows its thumbnails up about 2.4 times and cuts the heads**; ours show the whole faces, a centred cover (user call). Its first cell is 158 × 90 and the other three 156 × 93: all four take the three's.
- **Photographs**: `SEEDS.Lattice.layouts[1]`: the hero on the stage, layout 1's bio as the avatar, and `rowArt.video`: the hero (for a stage video moved into the list), the portrait, the fourth, the bio, the hero. All are centred covers, so no
  crop table and no `pos`.
- **`LatticeBracket2`** is layout 2's bracket button (`ext` for an outside address, `to` for a section), with the drawn arrow. Pricing, the form and the narrow footer draw the same one. `BracketButton` is layout 1's and types its arrow.
- **Signs**: `latticeArt.jsx` gained `tick` and `full` (the `⛶`).
- **Ledger.** `INLINE_OFF` `Lattice.1.video.videos.meta` / `.length` `null`; `INLINE_HEAD` `Lattice.1.video.videos.desc`.
- **Caps** (`limits.mjs video --themes=5 --designs=1 --extra-lines=videos.desc`; `--check` needs the same flag): `videos.title` 40 (52 / 40 / 60), `desc` 41 (46, on two lines), `meta` 34 (37), `length` 8 (17), `listHeading` 19 (390 binds; 24 at 1440),
  `allCta` 16 (45), `followCta` 16 (80), the byline's name 48 (two lines at 390 beside the seeded views line, 52 is three; three beside a full one). Layout 4 keeps the numbers it had, two of which (`heading`, `videos.title`) failed `--check` at 390 before this section too.
- **Live.** Player, Follow, View all, then each row that has a link, in Tab order, every one with the pale ring (`.hv-focus`; Backline's two links keep the browser's own). Where the tab cannot embed, the player and rows are links to YouTube.
