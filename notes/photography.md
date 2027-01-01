# Seeded photography — working notes

Moved word for word out of `CLAUDE.md`'s *Intentional limits — not bugs* on 2026-09-30, so it
loads only when a session works on it. "Above" and "below" may point into `CLAUDE.md` or
another `notes/` file.

- **Every template seeds photography.** `defaultImage()` /
  `defaultImages()` / `defaultTrackArt()` in `photos.js` resolve through `SEEDS`, keyed by
  `T.name` — the same name-match as `headerFamily()` and the `retro` / `lime` / `grunge` /
  `editorial` / `pop` flags — and a theme with no row would seed nothing. Lime's row is its own shoot for the artist's pictures (`lime-*.jpg`)
  and Retro's files for the gallery strip, the track covers and the map raster; Grunge's row is a
  third shoot (`grunge-*.jpg`), black-and-white in the assets themselves — nothing desaturates, so
  an artist's upload stays in colour. Editorial's row is a fourth shoot, in colour
  (`editorial-*.jpg`): its hero is also its `photo` slot, its portrait card is also the form's
  avatar, and its gallery strip departs from the frame — the five pictures of its shoot and two
  crops of the hero — since the frame repeats one thumbnail and borrows Retro's spotlight. Pop's
  row is a fifth shoot, in colour (`pop-*.jpg`, its layout-1 session 0): its hero is also its
  `photo` slot, its portrait circle is a top-square crop of its own source while its Stacked
  stadium covers the whole source (`pop-stacked-avatar.jpg`, 480 × 600, Pop's layout-4 header:
  `SEEDS.Pop.avatars = { 3: … }`, which `defaultImage`'s avatar arm reads by design ahead of
  `avatar` — the one theme carrying `avatars`), the form's avatar
  and the calendar's crop are slots of their own, and its gallery strip departs from the frame
  — seven different pictures of the shoot — since the frame borrows four of Retro's. Lattice's,
  Paperback's and Headliner's rows are the sixth to eighth shoots, and Backline's the ninth (below). (Since JP-206, 2026-12-01,
  Headliner's player cover sits at index 1 of `HEADLINER_TRACK_ART`, the cued track's, and `headliner-shot-2.jpg` is deleted: the
  shoot is eleven files. Since JP-245 and JP-246, 2026-12-03, Lattice's gallery slots two and three are swapped, so the slot its viewer opens
  on holds the frame's big picture, and `LATTICE_TRACK_ART[1]`, the cued track's, is the media frame's sleeve picture.) **Remove** writes `null`, not `undefined` — `undefined`
  deletes the key, and an absent key is exactly what selects the seeded photo, so it would come
  straight back. For the same reason `Photo` treats `src={null}` (this slot has no picture) as
  distinct from no `src` prop at all (fall back to `s.image`): an empty gallery slot shows the
  section photo and an emptied one does not, and the media player passes `null` for an art-less
  track row so it cannot inherit anything. **`media` has no section photo at all** — no `image`
  field, no `RETRO_PHOTOS.media` — because the player shows the artwork of the track it is on. `pricing` seeds an `images`
  array of three and no single photo: layout 2's reviewer faces under its quote.
  Two categories carry **two** independent single-photo slots, and `defaultImage` takes the
  field key for them: the header's are `image` (the scene) and `avatar`
  (the artist), and the enquiry form's are the other way up — its `image` **is** the artist,
  which layout 1 draws as a 48px circle, so layout 2's stage shot is a third key, `photo`.
  **Paperback's layout 2 adds a fourth, `photo2`** (plans/paperback/layout-2.md, section 10, user call 2026-12-16): its card draws two
  keyline pictures under the promises at 1440 alone, `photo` the left (shot 7) and `photo2` the right (shot 4). Both are seeded per
  design, `SEEDS.Paperback.layouts[1].formPhotos` in `photos.js` (never `data.js`), read by `defaultImage(cat, theme, key, design)`'s
  photo arm, which takes `photo2` and falls back to the template's own `photo` seed for `photo` alone; `sectionVm` passes the design for
  both (`vm.formPhoto`, `vm.formPhoto2`). `photo2` is a Paperback-only field (`in: { Paperback: [1], '*': [] }`); no `PHOTO_OFF` row, since
  `photo-probe` counts a slot drawn at one width.
  **Paperback's layout 3 reads `photo` alone** (plans/paperback/layout-3.md, section 9, 2026-12-29), the picture behind the whole band: seeded by
  `SEEDS.Paperback.layouts[2].formPhotos` with the viewer's file and seated by `P3_FORM_POS` (`50% 22%`), the seed alone; an upload stays centred.
  Midcentury's layout 2 (2026-12-18) and Headliner's (2026-12-21, section 10 of `plans/headliner/layout-2.md`) join `photo2`'s `in` and seed
  both keys the same way: Headliner's `formPhotos` are the gallery's `headliner2-portrait` (left) and `headliner2-dressing` (right), the frame's own
  crops, so no position; its card's avatar is the form's `image`, the street (`headliner-hero`).
  `Photo` also takes `ink`, the initials placeholder's colour, defaulting to `s.muted`: `muted`
  and `soft` are rgba of the **page's** text colour, so a section standing on its own sheet has
  to pass a pair that reads there (`Pager`'s `idle` precedent — additive, every earlier caller
  untouched).
- **A seed carries its own crop** (JP-129 … JP-133, user call, 2026-10-12). `FOCUS` in
  `photos.js` maps an imported seed URL to the `object-position` a cover crop of that file
  takes, and `seedFocus(url)` reads it. `sectionVm` resolves `vm.imagePos` (for `vm.image`) and
  `vm.imagesPos` (per slot of `vm.images`). Both are values, not closures, and `undefined` for an
  upload, an empty slot or a file with no entry. Lookup is by URL, not by "absent key", so an
  upload (a data URI of its own) never matches, and a seed left in an edited gallery array
  keeps its entry. In the standalone build the seeds are data URIs, and that is the string
  `vm.image` carries too. **One string per file is enough**: a cover only ever crops one axis, so
  a box wider than the file reads the y and a narrower one the x. The same entry serves a
  gallery tile and a 390 hero. Values are read off renders of every box the file stands in, not
  computed: the strip files are top-anchored (`50% 0%`), Grunge's drummer `50% 25%` (a top
  anchor left him at the tile's foot), Lime's hero `30% 50%` and Editorial's `68% 50%`. A file
  with no entry is centred. **Five sites read it, opt-in**: the gallery's layout-3 tiles and
  layout-1 spotlight (`notes/gallery.md`), the layout-3 bio's photograph wherever no crop was
  fitted (390 on the Lime tree), and the layout-1 and layout-4 heroes at 768 and 390. A crop
  fitted to a frame wins at the widths it was fitted for: the bio's desktop and 768 percentages,
  HeaderV0's desktop `50% 0%`, HeaderV3's desktop centre under Lime's flip. Every one of these
  sites departs from its frame, whose FILL is centred and cuts the same heads. A new site joins
  by reading `s.imagePos` / `s.imagesPos[i]`, and a new seed by an entry measured the same way.
  An editable focus for uploads was the tester's rival fix; it was answered differently (below).

## Backline's seeds (the ninth shoot)

`SEEDS.Backline` in `photos.js`: 16 JPEGs (`backline-*.jpg`, 542,077 bytes raw). The one other raster is the paper grain's
tile (`backline-grain.webp`, 27,632 bytes), which is art (`BACKLINE_ART`), not a picture slot.

- **The header has two slots.** `image` is the hero, imported whole: the olive wash over it is markup, so the crop editor
  edits the picture. `avatar` is the polaroid over the name at layout 1 (JP-176, 2026-11-27; `backline-avatar.jpg`). Since
  then `FIELDS.header.avatar` has no `in`: every layout reads it. A removed polaroid keeps its card with the initials, and
  that slot states its own ink and ground, because `Photo`'s placeholder tints are the dark ground's and vanish on a
  near-white card. `photo-probe` passed over that blank card: it reads which key a write lands on, not what the slot draws.
- **A header photograph on a wide window has ghost copies** (`HeaderV0` layout 1 under Retro, Lime, Grunge, Editorial and Pop, `LatticeHero` and `BacklineHero`, and `HeaderV2` layout 3 and `HeaderV3` layout 4 under all nine, 2026-12-09; `WideBackdrop`, `notes/templates.md`).
  Past 1440 the published page and Preview stand the real `data-photo="image"` picture on the frame's own width and draw three
  blurred copies of it round it: a mirror each side and an unflipped underlay beneath it. The copies are `Photo ghost`, which carries no `data-photo`, so `photoFieldAt`, the hover box,
  the drop and `photo-probe` see the one picture, and they take the upload's `headerFocus` crop (`Photo` derives the mark `image` for a ghost too), so `keepsWhole` is unaffected. Lime's layout-4 flip rides the shared `style`, so the copies carry it. Layout 3's mirrors sit inside the card (its `overflow: hidden` and radius clip them), so the card's ring and border stand over them.
  **Weight (Phase 6, 2026-12-10, left as built by user call):** an upload (a data URI) is four `src` attributes there (sharp layer, two mirrors, underlay), so the header's markup holds it four times
  (1.7 MB JPEG: 6.6 MB; 10 MB PNG: 41 MB; the JS heap does not move, renderer RSS rises +60 / +150 MB over the 1440 page). A shared blob URL measured no better for a typical JPEG upload (and saved ~120 MB of renderer RSS on the 10 MB PNG), so none is made.
  The editor's Apply caps a header photograph at 2400 px (`WHOLE_MAX_EDGE`) at JPEG .9, so a real upload is ~0.5 to 2 MB; a **PNG** stays PNG through `bake` and is the heavy case (re-encoding a header
  PNG as JPEG at the source is the follow-up, not done), as is the original `finish(original)` returns when baking throws.
- **The player's cover is track two's art** (JP-180, 2026-11-27). The player has no cover field of its own, it shows the
  cued track's art, and layout 1 cues track two while the sample list stands. So `BACKLINE_COVER` is
  `BACKLINE_TRACK_ART[1]`, row two's thumbnail is the cover's centre crop, `backline-track-1.jpg` (restored) is row one's
  and `backline-track-2.jpg` is removed. Layouts 2–4, the placeholders, cue track one, so their sleeve is its 110 px crop
  and soft.
- **Gallery slot two is the viewer's picture** (`BACKLINE_VIEWER`), so there is no `backline-shot-2.jpg`.
- The form's `image` is its own crop (`backline-form-avatar.jpg`) and its layout-2 stage (`photo`) the hero; the video
  stands on the hero; **the footer draws no photograph**.

## The image editor (user call, 2026-10-14)

Every upload opens `src/builder/ImageEditor.jsx` before it is placed: move, zoom, rotate (90° steps
plus ±45° straighten) inside a fixed frame. **The edit is baked**:
Apply renders the frame to a canvas (long edge ≤ 1600, source PNG stays PNG, JPEG q .9; **the header background is
the exception**, below) and stores
the new data-URI *string*, so `c.image` / `c.images` / `tracks[].image` keep their shapes and
`Photo`, `seedFocus`, `NO_CLAMP` and `reach.mjs` know nothing of it. Metadata applied at render time
was rejected: it would touch every `Photo` site and the ones that hard-code `50% 0%`.

- **The frame is the shape of the photo's box on the canvas now** (user call, 2026-11-06). `photoAspectOf(root, k, fallback)` in
  `EncoreBuilder.jsx` measures the field's largest `[data-photo]` node (`photoNodeOf`, laid flat and clipped by `photoBox`) and
  hands the editor `[w, h]`, clamped to 1:3 ... 3:1. It is read when the editor is asked for (`editImages` accepts an `aspect`
  function), so the layout, the template and the Desktop / Tablet / Mobile tab all move it: a header hero opens 1.9:1 on desktop,
  3:4 on a tablet and ~9:19 on a phone, Pop's layout-4 portrait a 0.63 stadium. A list field (gallery, faces, track art) reads its
  largest tile, since any tile can be promoted to the hero or the sleeve. The result still cover-crops at the other two widths.
  Every caller goes through it: the canvas click, drop and empty-slot picker (`photoAspect` in the component) and the panel's
  `ImageField`, `ImagesField` and track `RowThumb` (`api.photoAspect`). A slot the layout does not draw at this width falls back to
  `aspect: [w, h]` on the field's `FIELDS` entry (header image 16:9, avatar 1:1, bio 4:5, gallery 3:2, calendar / form portrait /
  pricing faces / track art 1:1, form stage 3:2). `ORIGINALS` keeps the frame ratio `R` of each edit: a reopen at a frame more than 1%
  off starts again from the original (its transform no longer fits) and Apply bakes rather than writing nothing. `scripts/photo-aspect.mjs`
  prints declared against measured for every slot, template, layout and device; `photo-probe --check` fails an ASPECT when the dialog's
  `[data-crop-frame]` is not that box. Retro layouts 5 and 6 included.
  There is no ratio picker (user call, 2026-10-20, removing the Original / 1:1 / 4:5 / 3:2 / 16:9
  presets and the wide/tall flip): the frame is that `aspect`, or the photo's own shape for a caller
  that passes none. A baked crop is still drawn `cover` in boxes of another shape (the 390 hero is
  portrait), so the ratio is not a fit for every layout.
- `ORIGINALS` (module-level, bakedUrl → `{ original, tf }`, capped at 40) lets **Edit** reopen the
  source at its last transform instead of cropping cropped pixels. It is in memory only, like
  uploads; a baked image that fell out of it edits from its own pixels.
- Callers never mount a dialog: `editImages([{ src, aspect, edit?, onApply }])` queues and the one
  `<ImageEditorHost>` at the builder's root shows the head, so a multi-file pick edits in order
  (Cancel becomes *Skip photo*) and the dialog sits outside the mobile Edit drawer. The sheets pass
  `onInteractOutside={keepOnEditor}`, because closing the editor hands focus back to the page and
  vaul read that as the sheet losing focus and closed it.
- Cancel on a fresh pick writes nothing; *Use original* stores the file as picked. **Remove still
  writes `null`.** A filled `RowThumb` opens the editor on click (it used to open the file picker);
  its replacement is Remove, then add. Seeded photos can be edited too, which bakes the seed.
- **Upload another** (plans/photo-edit.md, user call, 2026-10-23): a footer button swaps the picture under the frame for
  a fresh pick without leaving the dialog (not in a multi-file batch, where it would fight *Skip photo*). `Editor` holds
  its source in state; the swap resets the transform, drops the `ORIGINALS` lookup and flips the title to *Frame your
  photo*; `onApply`, the aspect and the queue seat are the item's, unchanged, and Cancel still writes nothing. A refused
  file prints its line under the stage and toasts (`ImageEditorHost`'s `onToast`). The vetting helpers (`imageProblem`,
  `readImage`, `vetImages`, `IMAGE_MAX`) moved to `src/builder/imageFiles.js` so the dialog and the panel share them.
- **A seed opens on the crop the canvas shows, and an untouched Apply keeps it** (JP-160, user call, 2026-10-27). The frame
  used to open centred and Apply always baked, so a seed drawn at its `FOCUS` (`50% 0%`) lost its face the moment Apply was
  pressed on an untouched dialog: a centred 3:2 frame keeps the middle 53% of a 4:5 file, and the baked data URI matches no
  `FOCUS` entry. Now `focusTf(focus, iw, ih, R)` seats the frame where a cover crop at that `object-position` would sit, for the
  frame's own ratio (natural px, so stage size does not enter); the source it reads is the *original* (`seedFocus(original)`),
  so a baked seed's **Reset** returns to the focus too, not to the centre. A fresh upload, an upload with no entry and a swap
  (**Upload another**) still open centred (JP-129: uploads take defaults only). **The header background is the exception** since 2026-11-27: its uploads open at `50% 25%` (above). `start` is the transform the dialog opened on
  (a saved edit's own, else `home`); when `item.edit && !swapped` and zoom, quarter, fine and the clamped centre are within a
  natural pixel of it, **Apply writes nothing** (`shift()`, as Cancel does), not the same string back: a write would pin a seed
  into `c.image`, and an absent key is what lets a theme swap reseed it. A fresh pick still bakes untouched, since the crop to
  the field's ratio is its point. Still true, and not part of this: a real edit of a seed bakes a frame-shaped crop that a tile
  of another shape re-crops at the centre.
- Not done: a live preview of how the crop sits at 1440 / 768 / 390.

## The header background is kept whole (user call, 2026-11-27)

QA: a header picture added on Mobile or Tablet lost its subject on Desktop. Two causes, both measured on Retro
layout 1: Apply baked the frame, which is the box on screen (2026-11-06), so a 1600 × 900 file added on Mobile was
stored as 416 × 900; and several desktop sites hard-code a crop fitted to the seed (`50% 0%`), so even a whole tall
upload showed its top 24%. **The header's `image` alone** now keeps the whole picture (`keepsWhole`, photos.js; the
user scoped it there). Every other slot still bakes to its frame, **and so still has the first cause**: a crop made at
one width is re-cropped by the others. This amends 2026-10-14's "render-time metadata rejected" for this one slot,
and answers JP-129's editable focus for uploads here.

- **Apply** (`wholeCrop`, ImageEditor.jsx) stores the whole picture, turned, long edge ≤ 2400 (`WHOLE_MAX_EDGE`). Zoom
  trims: it keeps a region of the picture's own shape, 1 / zoom each way, centred on the frame as far as the edges
  allow. `c.image` is still a plain string. Where the picture sits is an `object-position` in `UPLOAD_FOCUS`
  (photos.js), keyed by that string, in memory like the upload.
- **The position reproduces the frame** at the width it was framed on. It is cover-crop slack, not a centre point, and
  a cover crops one axis, so the other keeps the position the dialog opened with: aiming on Mobile sets x and keeps y,
  aiming on Desktop sets y and keeps x. After a new zoom or angle that axis is 50% (zoomed, the kept region is already
  centred) or the default's. CSS keeps the point at the same fraction of every box; it does not keep the frame, so a
  frame dragged to an edge is not promised whole at a much narrower box.
- **The default is `50% 25%`** (`UPLOAD_HOME`), for an upload nobody placed, *Use original* included. It is a guess
  (faces and headlines sit high in tall pictures), not detection; auto-detect was offered and not chosen. A subject
  low in a tall picture needs **Edit** on Desktop, not a re-upload. On the 566-tall desktop heroes a 520 × 1125 test
  picture shows 19–43% of its height.
- **Read at one site.** `Photo` lays `s.imageFocus` over a site's own `style` for the `image` mark, so every header
  layout of every template takes it, the hard-coded crops and Headliner's 390 shift included. It is undefined for a
  seed (`headerFocus`), which keeps each site's crop. A new header site that draws `s.image` without `Photo` must
  read it itself.
- **Lime's layout-4 desktop mirror is the seed's alone** now: a mirrored upload read backwards at desktop only, and
  its x would have contradicted the dialog.
- **Reopening on another shape** (`reframe`) seats the frame on what the canvas shows there, from the original at its
  saved zoom and angle, and an untouched Apply writes nothing (JP-160's rule; the other slots still bake, since their
  string is cropped to the old shape). Past `ORIGINALS`' 40 the kept picture is its own source.
- **Fixed in passing:** *Upload another* with the very file already under the frame left the dialog blank (the load
  effect was keyed on an unchanged source; it also keys on a swap count now).

## The photo mark (plans/photo-edit.md, user call, 2026-10-23)

`Photo` in `EncoreSection.jsx` carries an inert **`data-photo="<slot>"`** on all three of its arms (the `<img>`, the
`backdrop` gradient, the initials well), and so does the media layout-4 tile's raw `<img>` and its numeral. It is the
canvas photo editor's only way to know which *field* a picture is: text cannot say (a seed URL is shared by several
fields, an empty gallery tile draws the section photo as its fallback, a placeholder is no `<img>`). It breaks
CLAUDE.md's old "two marks and no other", which was about text; CLAUDE.md now says so. No effect, no handler.

- **Slot names:** `image`, `avatar`, `photo` (the form's stage shot), `images:<i>` (index into `c.images`, the gallery strip and
  pricing's faces), `tracks:<row>` (row in `c.tracks`). Derived inside `Photo` where a caller passes no `src` (`avatar` →
  `avatar`, `src === undefined` → `image`); a caller that passes its own `src` passes `slot` too, or the node carries no mark.
- **`vm.tracks[].row`** is the track's index in `c.tracks`. The rows the page prints skip blank ones (`blankRow`), so the rank
  (`n`) is not the row the panel edits; the mark names the row. The sleeve and the now-playing disc take it from the track they
  show (`sleeveSlot`, `nowSlot`). The seeded list has `row === i`.
- **Pricing's reviewer faces** keep the stored index through the `filter(Boolean)` that skips a removed slot (`faces` is
  `{ src, idx }`), so face 2 stays `images:2` when face 1 was removed.
- Checked over every cat × layout × width × template (`preview.html`): no `<img>` without a mark, no slot reading `undefined`;
  testimonials, map, repertoire and footer carry none. `digest.mjs` before / after: 660 renders, 0 files differ.

## Clicking a photo on the canvas (plans/photo-edit.md, user call, 2026-10-23)

Code in `EncoreBuilder.jsx` beside `inlineSlots`: `photoSlots` (exported), `photoWrite`, `photoFieldAt` (exported), `blocksPhoto`,
`visibleRect`, `photoNodeOf`; `startPhoto` / `targetAt` / the hover box in the component.

- **Slot = mark.** `photoSlots` gives each slot a `mark` equal to the `data-photo` value (`image`, `images:2`, `tracks:1`), a `value`
  (what the panel shows: a url, or undefined = empty) and an `aspect`. `photoValue` / `photoList` are the panel's `imgVal` /
  `imgsVal`, so a click and the panel read one picture. A mark whose field the layout does not read, or `PHOTO_OFF` names, opens
  nothing (the walk ends at it).
- **Hit-test.** `document.elementsFromPoint` top-down. First `[data-photo]` wins. Before it, `blocksPhoto` ends the walk for a
  control or `svg`, an element whose own text lies under the pointer (`textBoxUnder`), a `url()` background, or a background colour at
  alpha ≥ .9. A gradient (every scrim), grain, an empty wrapper or a translucent fill lets the click through. It does **not** read
  `cursor`: it inherits, and the section wrapper's is set to `pointer` while a photo is hovered. Elements outside the section's own
  markup (its toolbar) end the walk too.
- **Copy first, except a wrapper.** `targetAt` asks the text rule, then the photo rule; a text node that *contains* the photo
  under the pointer loses to it. Found on Lime layout 3's gallery, whose heading's wrapper holds the tiles, so a click on a tile
  opened the heading's box.
- **Write.** Single → `setContent(k, url)`. `images` → the resolved list with the index replaced, or **appended** when the index
  is past the end (Lime/Pop galleries draw more tiles than the seed list holds; `null`-padding would turn the tiles in between
  from the section-photo fallback into placeholders). Product call, flagged for the pass files. `tracks` → the row with its
  `image` replaced.
- **Empty slot.** One hidden `<input type=file>` at the builder root (outside any popup that could unmount mid-pick) and a
  `photoPick` ref; `vetImages` → `readImage` → `editImages` (a fresh pick, so no `edit`). Cancel anywhere writes nothing.
- **Hover and focus.** `probeInline` sets `pointer` and a 2px box (`photoHover`) round the part of the photo that shows
  (`visibleRect` clips by every overflow ancestor). `onFocusField` carries `photo: f.k` for an `image` / `images` field and
  `refit` boxes `photoNodeOf` (the largest visible node of that key). A media track's art button is not an `image` field, so `EditPanel`'s
  focus wrapper reads its label (`Edit` / `Add artwork for track N`) and reports `tracks:N-1`, the row's own mark. **Both boxes are drawn by
  `photoBox`**: a photo on a tilted card is measured untilted (`tiltChain` / `untilted`) and carried by the card's matrix, as `placeBox` does for
  text, so the outline turns with the picture (pilot, Step 2: a bounding rectangle overshot a 15-degree polaroid by 31%). `untilted` restores
  `transform` and `transition`, which would start a transition on a tilted ancestor that has one: none on any template's layouts 1 to 4 or Retro's 5 and 6 (measured, Step 3).
  **The card laid flat is clipped only by the clips that turn with it** (`visibleRect(node, root, upTo)`, `upTo` the outermost tilted element): a standing
  `overflow` ancestor above it cut Retro's front calendar polaroid's outline to 85% of the picture until Step 3's layout-4 pass. (A node that is itself the only transformed element, Lime layout 4's 180-degree hero, keeps every clip: harmless, a rotated rectangle is its own rect.) The hit-test and `photoNodeOf` do not use `upTo`. A round frame gets a square outline.
- **Proved by `scripts/photo-probe.mjs`** (`--theme T --layout N --width 1440,768 --check`, the photo twin of `inline-probe.mjs`; its header
  lists every flag and verdict). It clicks every `[data-photo]` node with a real mouse, checks that the crop dialog opens on the picture
  the panel shows (or the file picker, for an empty slot), that Escape leaves `c` and the HTML alone, and, once per slot, that a fixture PNG
  Applied through the dialog changes only that slot's key, list index or track row. `--blank` empties every photo first, track rows too (placeholders,
  the picker path, the append). A page is known good only once it passed; Step 1 passed Retro layout 1 (17 slots, both widths, filled and blank). Step 3 passed layouts 2, 3 and 4 on all five templates (20, 15 and 16 slots: layout 4's are header image + avatar, bio, five tracks, seven gallery tiles and the calendar's photo; both widths, filled and `--blank`) and Retro's 5 and 6 (layout 1's 17, header-only designs), and so closed Step 3.
  `PHOTO_OFF` is empty: no page has needed a row yet.
- **Decorations do not open a photo, and that is on purpose.** An `svg` over the picture (a seal, a sticker, a sparkle, an icon) blocks
  `photoFieldAt` as `blocksPhoto` has it, like a control or copy; measured on Pop layouts 1 to 4 it costs a photo a few percent of its area,
  never the middle of it (the probe's `partial` line says what is lost and to what). Do not let an svg through to gain it back: a click on a
  seal's disc would replace the hero behind it.
- **The solid-ground and copy-first rules, measured (Pop 1 and Retro 1, Step 2).** Nothing of any size above a photo on Pop 1 has a translucent
  ground, and on Retro 1 one 92 x 97 element at alpha .18 over the header hero (2 to 6 of ~190 points), so the `alpha >= .9` cut changes no click there worth naming. What stops a click is copy (a hero loses 22%, nearly all title words, nav and pills),
  an svg (4 to 9 of ~250 points) and a real card (Pop pulls each media row's opaque card up over the previous row's art by ~4 of 50px). Kept.
- **A dimmed card is a card (layout 2's media fan, Step 3).** Each fan card but the front sits at `opacity: .82` over an opaque background and lies over the
  outer cards' art. `blocksPhoto` reads the background's alpha (1), so the card blocks, which is what the user sees. Do not multiply `opacity` in: .82 would fall under
  the .9 cut and let a click through to art that shows only through a card face. The range *is* drawn on layout 4 (next).
  A refused file from an empty slot gets a toast alone (the canvas has no control to hold the inline line the dialog prints).
- **A glass card above a photo lets the click through** (layout 4's bio, Step 3). The overlay card is a panel with `backdrop-filter: blur` and a background of alpha **.5 Grunge, .71 Lime, .8 Editorial and Pop**
  (Retro's is opaque), over 43% of the photo's area (84 of 196 grid points at 1440). Below the `.9` cut, so a click on the card face outside its copy and Listen link opens the bio photo, and the hover
  outline boxes the whole picture. Kept: nothing else lives on the card face, so a blocking card would leave a dead 43%. There is no principled cut between .5 and .8 (.5 blocks four of the five
  cards, .75 two), a call for the user if the face should block. Smaller translucent elements (alpha .12 to .18, under 6% of a photo) sit over Retro's header hero (layouts 1, 4, 5) and Lime layout 1's
  track-0 art. Layouts 2 and 3 have none.
- **Past the end of a list, a click appends** (kept after Step 1). On Retro 1, Pop 1, Lime 3, Editorial 2 and Grunge 4 in their default state no
  tile lies past its list, nor on layouts 2, 3 and 4 of any template or Retro's 5 and 6 (Step 3: the seeded `c.images` covers every tile drawn); one does after the panel's Remove has spliced the list (other layouts: a default-state `appended` line is a finding); the panel's Add tile appends, and so does the canvas. The photo lands on the first free tile, which is the clicked one unless
  two or more are free.
- **The hover probe is throttled, with no trailing call (layout 3, Step 3).** `probeInline` returns early within 120 ms of its last run, so the
  *last* `mousemove` of a quick approach can be dropped and the cursor and box stay at the position the previous one saw (a few px, and only while the
  pointer is still settling). Found as the layout-2 driver's unexplained "first point missed": a script that moves in `steps` inside 120 ms leaves the
  hover on the approach point; a move, a 170 ms wait, a second move shows the box at once. The text rule shares it. Not fixed (a user's pointer keeps
  generating events), recorded so a driver waits between moves.
- **An emptied photo field's focus target is its drop zone** (user call, 2026-10-24, replacing Step 3's "its hidden file input"). `ImageField`'s empty zone and `ImagesField`'s Add tile are
  `role="button" tabIndex={0}` with an `aria-label` (*Upload a photo*, *Add photos*) and `openOnKey` (Enter / Space on the zone itself opens the picker); `RowThumb` is a `<button>` already. The three hidden
  `<input type=file style={FILE_INPUT}>` carry `tabIndex={-1} aria-hidden`, so Tab no longer lands in the app shell below the fold (it scrolled 1079px on pricing's *Reviewer photos*). Focusing the zone
  walks the canvas and boxes the placeholder like any field (the focus wrapper is `onFocus`, which bubbles). A mouse click still opens the picker and focuses nothing.
- **Dropping a file on a canvas photo replaces it (Step 4, user call 2026-10-23: build it unless it fights the text editor or needs an effect in `EncoreSection`; it did neither).**
  `onDragOver` / `onDragLeave` / `onDrop` on the section wrapper in `EncoreBuilder.jsx`, on every section (JP-154's photo half, 2026-10-29: it was the selected section only) and never on a phone, beside `startPhoto`; `EncoreSection` is not touched.
  Only a drag whose `dataTransfer.types` holds `Files` is the canvas's, so a text drag (the text editor's textarea, a selection) is never cancelled. **Every file drag over a section is
  cancelled, a photo under the pointer or not** (`dropEffect` `copy` over a slot `photoFieldAt` finds, `none` elsewhere): an uncancelled file drag makes the browser open the file in the builder's own tab,
  and the page and its uploads are gone. The hit-test is the click's (`photoFieldAt`), so a drop lands where a click opens and copy, controls and svg over a photo take no drop; the hover box is
  the drop highlight (`photoHover`, cleared on `dragleave` to outside the wrapper and on drop). The drop frames the file in the crop editor (title *Frame your photo*, `frameFile`: vet, read,
  `editImages`; the same call the panel's drop zone makes, and now the root file input's too), a filled slot and an empty one alike, never the file picker; one file, the first;
  Cancel writes nothing; Apply writes through `photoPut`, so the list-append and track-row rules are the click's. Open inline text editor: the drop still lands (its textarea blurs when the dialog opens).
  **A phone takes no photo handler, but a file dropped there no longer reaches the browser** (user call, 2026-10-24, closing the hazard that predates this branch, where the file
  opened in the builder's tab and the page and its uploads were gone): the editor's outer div carries `onDragOver` / `onDrop` that cancel any file drag the targets below it did not
  (`hasFiles(e) && !e.defaultPrevented`, `dropEffect` `none`), so a section's photos (`copy`) and the panel's drop zones keep their own effect and everything else is refused. A text drag is not touched.
  The template picker stage is outside it (nothing to lose there).
  **Proved by `photo-probe --drop`**: a `DragEvent` carrying a `File` at the aimed points, the `drop` sent only if the `dragover` was cancelled with a drop effect (as a browser does; the probe
  shadows `dropEffect`, which a script-built `DataTransfer` ignores), the dialog titled *Frame your photo*, Escape and Apply as in the click walk; with negative controls (a text drag is not
  cancelled; a file drag over a header link or its copy is cancelled with no effect). Also by hand: a real CDP `Input.dispatchDragEvent` file drag highlights and opens the dialog.

**A phone's own seed** (Headliner layout 2's video, 2026-12-19, user call): `layouts[d].phone[cat]` names a second file for one section's `image` at the mobile width,
read by `sectionVm` through `defaultImage(cat, name, 'phone', d)` while `c.image` is absent. An upload or a removal acts at every width. The panel's preview and
the photo editor read the wide file, so on the Mobile tab a click on the poster opens the landscape one, and Apply there bakes a tall crop for every width, as it does for any photo.

**A crop or a trim one seat needs is a vm key** (Headliner layout 2's gallery, 2026-12-20): a `FOCUS` row moves every section that reads a list's or a picture's focus, so the gallery's
second tile, whose near-square box wants the guitar file further left than the bio's tall one, takes `vm.galTilePos`, beside the media's `fanPos` and the video's `videos[].pos`.
`vm.galTrim` marks the seeded file with a white edge baked in (`headliner-cover.jpg`: its top row and its right column), which the tree draws at `scale(1.02)`. Both compare the URL with
the layout's own seed list, so an upload never takes either, and a seed keeps its own when the list is reordered. **Files with a white edge**, scanned at the outer rows and columns: `headliner-cover` (top,
right), `-viewer` (foot, right), `-bio` (left, right), `-shot-7` (foot, right), `-avatar` (top, left). Clean: `headliner-hero` and the six `headliner2-*`.
- **Layout 2's gallery** (2026-12-22) takes seven of the `backline2-*` files: sunset, overcast, lounge, studio and session on the page, wall and hills in the viewer alone. `-overcast` and `-lounge` carry a `FOCUS` of `50% 0%`,
  for the wider seat a pick moves them to; the digest shows no other section moved by it.
- **Lattice layout 2's gallery** (2026-12-24) adds no file and no crop: five seats from layout 1's four (`latticeBio` twice, `latticeHero`, `latticePortrait`, `latticeAlt`), each a centred cover, as every frame's is. None of the four has a
  `FOCUS` row, and none may take one for this layout: it would move layout 1. A crop needed later goes by slot and width.
- **Lattice layout 2's form** (2026-12-24) adds no file and one crop: `formPhotos` are `latticePortrait` (left) and `latticeAlt` (right), 1440 alone, the left at `50% 14%` (`LT2_FORM_FOCUS`, through `vm.formPhotoPos`, as Midcentury's `MC2_FORM_FOCUS`), for the seeded picture only:
  an upload is centred. The crop editor opens the seed centred, since it reads `FOCUS` and not this key; Apply untouched keeps the seed and its 14 %.
