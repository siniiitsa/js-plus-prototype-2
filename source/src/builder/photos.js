// The seeded mock photography of the designed templates, exported from their
// Figma frames — Retro's §10.2 page, Lime's four layout pages, Grunge's and
// Editorial's layout-1 pages, and Pop's, Lattice's and Paperback's. Grunge's layout-2, layout-3 and layout-4 frames drew nothing
// new: every photograph they carry is already seeded here, the layout-3 bio's
// crop taken as an objectPosition on grungeStage rather than as a second
// export, and the layout-4 bio's a centred cover of the same file. Nor did
// Editorial's layout-2, layout-3 and layout-4 frames: every photograph they
// carry is seeded already, the layout-2 header's and gallery's crops and the
// layout-3 bio's taken as objectPositions (the last on editorialStage,
// Grunge's route), and the layout-4 bio's and gallery spotlight's centred
// covers of editorialStage and editorialGallery4.
//
// These are *imports*, never fetched: §8.6 forbids a network request anywhere in
// the render path, and vite-plugin-singlefile forces `assetsInlineLimit = () => true`,
// so every file here is base64-inlined into the standalone build and the committed
// double-clickable index.html keeps working from file://.
//
// Kept out of data.js on purpose — that module is documented as "pure data plus four
// helpers; no React" and is import-free, and ~2 MB of base64 has no business in the
// file people open to read the palettes.
//
// All ten templates have Figma frames of their own, so all ten seed
// photography: Retro's, Lime's, Grunge's, Editorial's, Pop's, Lattice's, Paperback's, Headliner's, Backline's and Midcentury's shoots.

import hero from './photos/hero.jpg'
import latticeDisc from './photos/lattice-disc.webp'
import backlineGrain from './photos/backline-grain.webp'
import latticeMapDesktop from './photos/lattice-map-desktop.webp'
import latticeMapTablet from './photos/lattice-map-tablet.webp'
import latticeMapMobile from './photos/lattice-map-mobile.webp'
import latticeCalDesktop from './photos/lattice-calendar-desktop.webp'
import latticeCalTablet from './photos/lattice-calendar-tablet.webp'
import latticeCalMobile from './photos/lattice-calendar-mobile.webp'
import retroVideoPoster from './photos/retro-video-poster.jpg'
import headerAvatar from './photos/header-avatar.jpg'
import stage from './photos/stage.jpg'
import bioStage from './photos/bio-stage.jpg'
import formStage from './photos/form-stage.jpg'
import gallery1 from './photos/gallery-1.jpg'
import gallery2 from './photos/gallery-2.jpg'
import gallery3 from './photos/gallery-3.jpg'
import gallery4 from './photos/gallery-4.jpg'
import gallery5 from './photos/gallery-5.jpg'
import gallery6 from './photos/gallery-6.jpg'
import gallery7 from './photos/gallery-7.jpg'
import avatar from './photos/avatar.jpg'
import track1 from './photos/track-1.jpg'
import track2 from './photos/track-2.jpg'
import track3 from './photos/track-3.jpg'
import track4 from './photos/track-4.jpg'
import track5 from './photos/track-5.jpg'
import mapTile from './photos/map.jpg'
import mapRadial from './photos/map-radial.jpg'
import review1 from './photos/review-1.jpg'
import review2 from './photos/review-2.jpg'
import review3 from './photos/review-3.jpg'
import grain from './photos/grain.jpg'
import limeHero from './photos/lime-hero.jpg'
import limeHeaderAvatar from './photos/lime-header-avatar.jpg'
import limeStage from './photos/lime-stage.jpg'
import limeBioStage from './photos/lime-bio-stage.jpg'
import limeCalendar from './photos/lime-calendar.jpg'
import limeAvatar from './photos/lime-avatar.jpg'
import limeGallery4 from './photos/lime-gallery-4.jpg'
import limeFormPhoto from './photos/lime-form-photo.jpg'
import grungeHero from './photos/grunge-hero.jpg'
import grungeHeaderAvatar from './photos/grunge-header-avatar.jpg'
import grungeStage from './photos/grunge-stage.jpg'
import grungeSinger from './photos/grunge-singer.jpg'
import grungeCalendar from './photos/grunge-calendar.jpg'
import grungeAvatar from './photos/grunge-avatar.jpg'
import grungeGallery4 from './photos/grunge-gallery-4.jpg'
import grungeGallery7 from './photos/grunge-gallery-7.jpg'
import grungeFormPhoto from './photos/grunge-form-photo.jpg'
import editorialHero from './photos/editorial-hero.jpg'
import editorialHeaderAvatar from './photos/editorial-header-avatar.jpg'
import editorialStage from './photos/editorial-stage.jpg'
import editorialCalendar from './photos/editorial-calendar.jpg'
import editorialGallery4 from './photos/editorial-gallery-4.jpg'
import editorialGallery6 from './photos/editorial-gallery-6.jpg'
import editorialGallery7 from './photos/editorial-gallery-7.jpg'
import popHero from './photos/pop-hero.jpg'
import popHeaderAvatar from './photos/pop-header-avatar.jpg'
import popStackedAvatar from './photos/pop-stacked-avatar.jpg'
import popStage from './photos/pop-stage.jpg'
import popCalendar from './photos/pop-calendar.jpg'
import popAvatar from './photos/pop-avatar.jpg'
import popGallery1 from './photos/pop-gallery-1.jpg'
import popGallery2 from './photos/pop-gallery-2.jpg'
import popGallery4 from './photos/pop-gallery-4.jpg'
import latticeHero from './photos/lattice-hero.jpg'
import latticePortrait from './photos/lattice-portrait.jpg'
import latticeBio from './photos/lattice-bio.jpg'
import latticeAlt from './photos/lattice-alt.jpg'
import paperbackHero from './photos/paperback-hero.jpg'
import paperbackAvatar from './photos/paperback-avatar.jpg'
import paperbackBio from './photos/paperback-bio.jpg'
import paperbackShot1 from './photos/paperback-shot-1.jpg'
import paperbackShot2 from './photos/paperback-shot-2.jpg'
import paperbackShot3 from './photos/paperback-shot-3.jpg'
import paperbackShot4 from './photos/paperback-shot-4.jpg'
import paperbackShot5 from './photos/paperback-shot-5.jpg'
import paperbackShot6 from './photos/paperback-shot-6.jpg'
import paperbackShot7 from './photos/paperback-shot-7.jpg'
import paperbackViewer from './photos/paperback-viewer.jpg'
import headlinerHero from './photos/headliner-hero.jpg'
import headlinerAvatar from './photos/headliner-avatar.jpg'
import headlinerBio from './photos/headliner-bio.jpg'
import headlinerCover from './photos/headliner-cover.jpg'
import headlinerShot1 from './photos/headliner-shot-1.jpg'
import headlinerShot3 from './photos/headliner-shot-3.jpg'
import headlinerShot4 from './photos/headliner-shot-4.jpg'
import headlinerShot5 from './photos/headliner-shot-5.jpg'
import headlinerShot6 from './photos/headliner-shot-6.jpg'
import headlinerShot7 from './photos/headliner-shot-7.jpg'
import headlinerViewer from './photos/headliner-viewer.jpg'
import headliner2Mirror from './photos/headliner2-mirror.jpg'
import headliner2Guitar from './photos/headliner2-guitar.jpg'
import headliner2Video from './photos/headliner2-video.jpg'
import headliner2Stage from './photos/headliner2-stage.jpg'
import headliner2Dressing from './photos/headliner2-dressing.jpg'
import headliner2Portrait from './photos/headliner2-portrait.jpg'
import backlineHero from './photos/backline-hero.jpg'
import backlineAvatar from './photos/backline-avatar.jpg'
import backlineFormAvatar from './photos/backline-form-avatar.jpg'
import backlineBio from './photos/backline-bio.jpg'
import backlineCover from './photos/backline-cover.jpg'
import backlineTrack1 from './photos/backline-track-1.jpg'
import backlineTrack3 from './photos/backline-track-3.jpg'
import backlineTrack4 from './photos/backline-track-4.jpg'
import backlineTrack5 from './photos/backline-track-5.jpg'
import backlineShot1 from './photos/backline-shot-1.jpg'
import backlineShot3 from './photos/backline-shot-3.jpg'
import backlineShot4 from './photos/backline-shot-4.jpg'
import backlineShot5 from './photos/backline-shot-5.jpg'
import backlineShot6 from './photos/backline-shot-6.jpg'
import backlineShot7 from './photos/backline-shot-7.jpg'
import backlineViewer from './photos/backline-viewer.jpg'
import backline2Studio from './photos/backline2-studio.jpg'
import backline2Sofa from './photos/backline2-sofa.jpg'
import backline2Meadow from './photos/backline2-meadow.jpg'
import backline2Wall from './photos/backline2-wall.jpg'
import backline2Hills from './photos/backline2-hills.jpg'
import backline2Sunset from './photos/backline2-sunset.jpg'
import backline2Lounge from './photos/backline2-lounge.jpg'
import backline2Overcast from './photos/backline2-overcast.jpg'
import backline2Session from './photos/backline2-session.jpg'
import midcenturyHero from './photos/midcentury-hero.jpg'
import midcenturyAvatar from './photos/midcentury-avatar.jpg'
import midcenturyFormAvatar from './photos/midcentury-form-avatar.jpg'
import midcenturyBio from './photos/midcentury-bio.jpg'
import midcenturyCover from './photos/midcentury-cover.jpg'
import midcenturyTrack1 from './photos/midcentury-track-1.jpg'
import midcenturyTrack3 from './photos/midcentury-track-3.jpg'
import midcenturyShot1 from './photos/midcentury-shot-1.jpg'
import midcenturyShot3 from './photos/midcentury-shot-3.jpg'
import midcenturyShot4 from './photos/midcentury-shot-4.jpg'
import midcenturyShot5 from './photos/midcentury-shot-5.jpg'
import midcenturyShot6 from './photos/midcentury-shot-6.jpg'
import midcenturyShot7 from './photos/midcentury-shot-7.jpg'
import midcenturyViewer from './photos/midcentury-viewer.jpg'
import midcentury2Desk from './photos/midcentury2-desk.jpg'
import midcentury2Arch from './photos/midcentury2-arch.jpg'
import midcentury2Doorway from './photos/midcentury2-doorway.jpg'
import midcentury2Stage from './photos/midcentury2-stage.jpg'
import midcentury2Street from './photos/midcentury2-street.jpg'

const REVIEWERS = [review1, review2, review3]

// Keyed by section category id, matching FIELDS: a single `image` slot takes a
// string, a multi-photo `images` slot takes an array in slot order.
export const RETRO_PHOTOS = {
  header: hero,
  // The bio polaroid and the calendar polaroid stack are one photograph in Figma —
  // the stack is the same card offset and rotated, not three different shots.
  bio: stage,
  calendar: stage,
  // The poster the video section's layouts 2 and 4 stand their player on: the
  // Velvet Note club shot (the singer in a red velvet suit, tables, trumpet and
  // saxophone, the neon sign), one file in Retro's Dashboard player (964:64645)
  // and Cinematic minimal (964:72773 / 964:72777): both fill it with hash
  // 000ea835, 1672 x 941, drawn as a plain centred cover. It is *not* the
  // header's backdrop, the yellow-suit stage shot `hero` (JP-164; session 1
  // misread the two as one). No FOCUS row: the frame centres it.
  video: retroVideoPoster,
  form: avatar,
  // `media` is deliberately absent: the player shows the artwork of the track it
  // is on, so the section has no photo of its own to seed. Its five track
  // thumbnails belong to the tracks themselves and are seeded through
  // RETRO_TRACK_ART below. (The Figma frame's separate sleeve photograph went
  // with the field — the player was a picture then, and could name a record
  // that was not in the list.)
  // One per tile in the strip. galActive() highlights slot 4 and shows it in the
  // large viewer, so that slot carries the full-size spotlight photograph. The
  // other six are ~1024px squares cut from the frames' own 1536 × 1024 sources
  // (964:64647) at the framing the old 320px strip exports had: a visitor can
  // pick any of them into the viewer, where a strip-sized file read as soft.
  gallery: [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7],
  // Pricing layout 2's reviewer faces under the quote — the frame's own three
  // `av` fills (964:64648), square-cropped to 112px, 4× the 28px avatar.
  pricing: REVIEWERS,
}

// Lime's layout-1 frames (964:58588…98) are a different shoot for the artist's
// own photographs and the same images as Retro's for everything else — an
// image-hash walk of both pages settled which. New: the hero and its portrait
// card, the bio's arch (exported at the frame's own CROP, a portrait slice of a
// landscape source), the calendar's photograph — which unlike Retro's is not the
// bio's — the form's avatar and the gallery's spotlight. Shared: the six strip
// thumbnails, the five track covers and the map raster.
//
// The form's second slot is Lime's own, from its layout-2 frames (SEEDS, below);
// Lime's layout-1 page does not draw it.
export const LIME_PHOTOS = {
  header: limeHero,
  bio: limeStage,
  // The video's poster is the hero, whole (hash 51d68654 in the Dashboard
  // player, 964:64588 and its two masters), where the stand-in was the bio's
  // portrait slice. The 768 and 390 masters fill it as a plain centred cover,
  // and the 1440 one's CROP is centred on it too (y .109 to .891 of the source),
  // so the player's own centred cover is the frame and the poster needs no
  // FOCUS row of its own: the video reads none, and `limeHero`'s '30% 50%' is
  // an x the 819 : 478 box would never read. The 1440 fill is also mirrored,
  // which is declined (notes/video.md). Layout 4's poster is this one.
  video: limeHero,
  calendar: limeCalendar,
  form: limeAvatar,
  gallery: [gallery1, gallery2, gallery3, limeGallery4, gallery5, gallery6, gallery7],
  pricing: REVIEWERS,
}

// Grunge's layout-1 frames (964:58600…10, the mode "Static Youth") are a third
// shoot, black-and-white in the assets themselves — no fill filter and no node
// effect desaturates them, so an artist's colour upload stays in colour. Own:
// the hero (hash 221f121f, a 2632 × 1402 stage shot) and its portrait card
// (3ef9ee55, the singer), the bio's portrait (8031d0f3, the drummer), the
// calendar's crowd (019c80fd), the form's avatar (81e1c9a9, the centre square
// of a pub shot, whose whole frame seeds `photo` on Lime's rule) and the
// gallery's spotlight (a746e7e4, the band). Shared: the five track covers and
// the map raster. Its layout-2 frames (964:64617…) draw the same pictures in
// other boxes, so that pass owed no export; the two colour pictures they
// carry in the header's portrait tile and the form's credit avatar are Lime's
// component defaults leaking through, and the seeds stand.
//
// The gallery strip is the one place this departs from the frame, which draws
// the bio's drummer six times round Retro's colour spotlight in the ringed
// fourth seat — a placeholder, not a strip. The seven slots are the shoot's
// own six photographs and a second crop of the hero, with the frame's
// spotlight in galActive()'s slot, so every thumbnail is a different picture
// and none is in colour.
export const GRUNGE_PHOTOS = {
  header: grungeHero,
  bio: grungeStage,
  // Session 1's stand-in: the bio's shot, until this template's video session
  // reads its frames' own poster (plans/video.md; Lime's is the open verdict).
  video: grungeStage,
  calendar: grungeCalendar,
  form: grungeAvatar,
  gallery: [grungeStage, grungeSinger, grungeCalendar, grungeGallery4, grungeFormPhoto, grungeHero, grungeGallery7],
  pricing: REVIEWERS,
}

// Editorial's layout-1 frames (964:58612…22, the mode "Sienna Vale") are a
// fourth shoot, in colour — no fill filter, no node effect. Own: the hero
// (hash ae069c14, the garden wedding), the portrait card (488cc3d7, the
// singer), which the frame's form also draws as its avatar — one image in two
// slots — the bio's arch (9d20fe0d), the gallery's spotlight (90514a32) and
// the calendar's photograph (47176057), the one CROP on the page, exported at
// that crop: the full width over 8.9–70.0% of a portrait source, the frame's
// own 1.309. The rest are FILL and exported whole. Shared: the five track
// covers and the map raster. Its layout-2 form fills its stage slot with the
// hero, so that is `photo` too.
//
// The gallery strip departs from the frame, Grunge's call again: the frame's
// thumbnails are Retro's shoot (the Basement singer, Retro's spotlight in the
// ringed fourth seat, one of them three times). The seven slots are this
// shoot's five pictures and two square crops of the hero — the singer at the
// mic and the dancing couples — with the frame's spotlight in galActive()'s
// slot, so every thumbnail is a different picture of the one wedding.
export const EDITORIAL_PHOTOS = {
  header: editorialHero,
  bio: editorialStage,
  // Session 1's stand-in: the bio's shot, until this template's video session
  // reads its frames' own poster (plans/video.md; Lime's is the open verdict).
  video: editorialStage,
  calendar: editorialCalendar,
  form: editorialHeaderAvatar,
  gallery: [editorialStage, editorialHeaderAvatar, editorialCalendar, editorialGallery4, editorialHero, editorialGallery6, editorialGallery7],
  pricing: REVIEWERS,
}

// Pop's layout-1 frames (964:58624…34, the mode "Pop") are a fifth shoot, in
// colour — no fill filter, and the only effects are the bio's and the
// gallery's drop shadows. Own: the hero (hash f70d25d3, 3066 × 2390, exported
// whole at 1536), the portrait circle (0b079033, a CROP over the full width and
// the top 80% of a 1122 × 1402 source — a top square, at 384), the bio's arch
// (51d06990), the gallery's spotlight (b3a33296, a centred cover), two of the
// strip's thumbnails (a548367c, 3cba54cf), the calendar's photograph (bd34152d,
// a CROP over the full width and 8.4–65.6% of the height, exported at that
// crop) and the form's avatar (59099150, which is not the portrait circle's
// source, so it is a slot of its own). Shared: the five track covers and the
// map raster. Its layout-2 form fills its stage slot with the hero, so that
// is `photo` too.
//
// The gallery strip departs from the frame, Grunge's call again: the frame's
// first two thumbnails are this shoot's and the other five Retro's Basement
// shoot (Retro's own spotlight in the ringed fourth seat, b35b6507 twice). The
// seven slots are the frame's two, the bio's, the spotlight in galActive()'s
// slot, the calendar's, the hero and the form avatar's source — every
// thumbnail a different picture of the one comedy-club night.
export const POP_PHOTOS = {
  header: popHero,
  bio: popStage,
  // The frame's own poster, not a stand-in: layout 2's Player fills `51d06990`,
  // the bio's arch, a CROP at y .086 to .524 at 1440 and a centred FILL at 768
  // and 390 (plans/video.md, session 8). The video's `Photo` reads `popStage`'s
  // '50% 0%' (below), which keeps the face where the narrow fills drop it.
  video: popStage,
  calendar: popCalendar,
  form: popAvatar,
  gallery: [popGallery1, popGallery2, popStage, popGallery4, popCalendar, popHero, popAvatar],
  pricing: REVIEWERS,
}

// Lattice's layout-1 frames (1:306 · 1:8953 · 1:9934, JustPay — Batch 2) are a
// sixth shoot, and a small one: the whole page is four photographs, a teal and
// orange portrait session with a projected kanji. In the frames' own names
// (plans/lattice/layout-1.md, *Settled in session 0*): the hero (hash a55a2e2d,
// FILL, 1536 × 1024, also a track cover and a thumbnail), the portrait
// (40a976f3, the header's avatar card, the gallery's spotlight and two track
// covers), the bio's (04a8339f) and a fourth (0cb3f486, the form's avatar and the
// first track's cover, three thumbnails), every one a `FILL`, so a centred
// cover. The frames' own 1536-wide JPEGs, unmodified (a re-encode at 74 came out larger). The
// frames' other rasters (the dot fields, the dotted disc, the map card and the
// calendar's torus) are art, not photography, and are the sections' own.
//
// The gallery strip is the frame's seven and the track covers its five
// (RETRO_TRACK_ART's shape, Lattice's own pictures), each with one departure,
// since the section opens on the second slot and that slot's picture is also what
// the frame's big image shows:
//   - the gallery's frame captions its viewer `IMG_02` and shows the picture of
//     its third and fifth tiles, so slots two and three swap (JP-246);
//   - the media frame lights row 02 and shows row 01's picture in its sleeve,
//     and one field feeds row and sleeve, so row 02 takes that picture (JP-245;
//     Headliner's JP-206 route).
export const LATTICE_PHOTOS = {
  header: latticeHero,
  bio: latticeBio,
  // No frame draws the video; the hero stands in, as Retro's poster does.
  video: latticeHero,
  form: latticeAlt,
  gallery: [latticeAlt, latticePortrait, latticeBio, latticeHero, latticePortrait, latticeAlt, latticeAlt],
  pricing: REVIEWERS,
}
// The dotted disc (header, and later the footer, the map card and the calendar's
// torus): a 256 x 162 lossless WebP of the frame's 400 x 400 raster cropped to its
// ink, light on transparent, used as a mask so a section inks it (plans/lattice/
// layout-1.md, *Settled in section 1*). 14.5 KB. At 2x: it draws 128 x 81 css px.
// …and the events map's dotted bowl (section 6): the frames' own raster per width (657 x 470, 714 x 470 and
// 340 x 470 css px at 2x), ink on transparent, lossless WebP of 16 KB each, used as a mask so the card inks it.
// …and the calendar's dotted torus (section 8): the frames' own raster per width (670 x 378, 357 x 199 and
// 340 x 252 css px at 2x), ink on transparent, lossless WebP (39 / 25 / 31 KB), used as a mask so the card inks it.
export const LATTICE_ART = {
  disc: latticeDisc, discW: 128, discH: 81,
  map: { desktop: latticeMapDesktop, tablet: latticeMapTablet, mobile: latticeMapMobile },
  calendar: { desktop: latticeCalDesktop, tablet: latticeCalTablet, mobile: latticeCalMobile },
}
export const LATTICE_TRACK_ART = [latticeAlt, latticeAlt, latticeAlt, latticePortrait, latticeHero]

// Paperback's layout-1 frames (1:2316 · 1:10903 · 1:12137, JustPay — Batch 2) are a seventh
// shoot: a performer with silver-pink hair in a holographic jacket on a pink and teal stage,
// eleven photographs in all (plans/paperback/layout-1.md, *Settled in session 0*), none of them
// in Retro's, Pop's or Lattice's. In the frames' hash order of use: the hero card (10b684, FILL,
// 1536 x 1024), the avatar card (43c4de, 1448 x 1086), the bio's portrait (ffa597), the five
// track covers (fa9b7e, b0e98d, 1d452b, ef42b0, 8e64c0), which are also the gallery strip's
// first five thumbnails, the strip's sixth and seventh (533958, 69e1ae) and the gallery
// viewer's own (dbf7d7, which is none of the seven). The form's avatar is the third cover and
// the footer's photograph the fourth, as the frames re-crop them. Every one a `FILL`, so a
// centred cover. Re-encoded: the frames' JPEGs at about 200 KB each came to 1152 px at quality
// 50 (the avatar 512 px at 60), 960 KB in all, because most draw at 56-660 px.
//
// The gallery strip is the frame's seven in the frame's order, except its second slot: the viewer can only show a
// slot, the frame rings the second tile, and the viewer's own picture (none of the seven) is therefore that slot's
// seed (plans/paperback/layout-1.md, section 4). `paperbackShot2` stays the media's second cover.
export const PAPERBACK_PHOTOS = {
  header: paperbackHero,
  bio: paperbackBio,
  // No frame draws the video; the hero stands in, as Retro's poster does.
  video: paperbackHero,
  form: paperbackShot3,
  // The footer's keyline card is the fourth cover (ef42b0), as the frames re-crop it.
  footer: paperbackShot4,
  gallery: [paperbackShot1, paperbackViewer, paperbackShot3, paperbackShot4, paperbackShot5, paperbackShot6, paperbackShot7],
  pricing: REVIEWERS,
}
export const PAPERBACK_TRACK_ART = [paperbackShot1, paperbackShot2, paperbackShot3, paperbackShot4, paperbackShot5]
export const PAPERBACK_VIEWER = paperbackViewer

// Headliner's layout-1 frames (1:4478 · 1:15259 · 1:16314, JustPay — Batch 2, "Headliner Structured — Claude
// Design") are an eighth shoot: a performer with orange-red hair, tinted sunglasses and a navy-orange-cream
// jacket on an orange and maroon set, eleven photographs here (plans/headliner/layout-1.md, *Settled in
// session 0*), none of them in Retro's, Pop's, Lattice's or Paperback's. The hero (1536 wide in the frame; it
// is clipped to a slanted parallelogram in markup, so the picture is imported whole), the avatar, the bio's
// portrait on its orange ground, the media player's large cover (`headlinerCover`), the gallery's
// thumbnails (`headlinerShot1` and `3`..`7`, of which 1 and 3-5 are also media row covers, which the frames
// re-crop at 56 px) and the gallery viewer's own (`headlinerViewer`, the singing shot, none of the
// seven). The form's avatar is the avatar. The footer draws no photograph. Re-encoded with `sips`: the hero
// 1440 px q55, the rest at their frames' sizes (146-656 px), 485 KB in all.
//
// The gallery strip stands the viewer's picture in its second slot, as Paperback's does: the viewer can only show a
// slot (plans/headliner/layout-1.md, section 4 settles whether it is the second or the first). The frame's second
// thumbnail is therefore not drawn here.
export const HEADLINER_PHOTOS = {
  header: headlinerHero,
  bio: headlinerBio,
  // No frame draws the video; the hero stands in, as Retro's poster does.
  video: headlinerHero,
  form: headlinerAvatar,
  gallery: [headlinerShot1, headlinerViewer, headlinerShot3, headlinerShot4, headlinerShot5, headlinerShot6, headlinerShot7],
  pricing: REVIEWERS,
}
// The media player's large cover (the frame's `Night Rain` picture, none of the five rows'). The player has no cover field of
// its own (it shows the cued track's art, and layout 1 cues track two, JP-206), and the 176 px row crops would be a soft 378 px
// sleeve, so the cover is seeded as **track two's art**: the player draws the frame's picture at full size and row two's
// 56 px thumbnail is its centre crop (the frame's is its shot 2, which no file here holds any more). The other rows are shots
// 1 and 3-5, as the frame's. Layouts 2-4, the placeholders, cue track one, so their sleeve is that row's 176 px crop.
export const HEADLINER_COVER = headlinerCover
export const HEADLINER_TRACK_ART = [headlinerShot1, HEADLINER_COVER, headlinerShot3, headlinerShot4, headlinerShot5]
export const HEADLINER_VIEWER = headlinerViewer

// Backline's layout-1 frames (1:5543 · 1:5665 · 1:5736 · 1:5934 · 1:6725 and their narrow masters, JustPay — Batch 2,
// "Backline Evolved — Claude Design") are a ninth shoot: a four-man band (long-haired singer in a navy polo,
// curly-haired guitarist in a brown corduroy jacket) on a moor, against a concrete wall and in a rehearsal room,
// sixteen photographs here, none of them in any earlier template's (plans/backline/layout-1.md, call 7). The
// hero (1440 wide in the frame, a sepia monochrome that the frame stands under an olive COLOR-blend layer at 55 %,
// `blend-color`: the picture is imported whole and the wash is markup, so the crop editor edits the picture), the
// header's avatar (the polaroid's, 146 x 168), the bio's portrait (403 x 577), the media player's large cover
// (`backlineCover`, the frame's `Night Rain` picture), the media list's row covers (`backlineTrack1` and `3`..`5`, 110
// px, none of the gallery's; row two's is the cover), the gallery's seven thumbnails (`backlineShot1`..`7`, 174 px, in the frame's order)
// and the gallery viewer's own (`backlineViewer`, `The band in the control room`, none of the seven), and the form's
// own avatar (102 x 114, another crop of the band). The frames' `blend-overlay` layers (OVERLAY at 16 %, a texture
// over every photograph) are not imported: they are grain, art not photography. Re-encoded with `sips`: the hero
// 1440 px q55, the rest at their frames' sizes (102-628 px) q80, 542,077 bytes in all (the grain tile beside them, 27,632).
//
// The gallery strip is the seven shots in order; the viewer's picture is its own export (`BACKLINE_VIEWER`) and the
// media's covers are `BACKLINE_COVER` and `BACKLINE_TRACK_ART`: how the gallery and the media section stand each
// is those sections' sessions' call (the plan's sections 3 and 4), as Headliner's and Paperback's were.
export const BACKLINE_PHOTOS = {
  header: backlineHero,
  bio: backlineBio,
  // No frame draws the video; the hero stands in, as Retro's poster does.
  video: backlineHero,
  form: backlineFormAvatar,
  gallery: [backlineShot1, backlineViewer, backlineShot3, backlineShot4, backlineShot5, backlineShot6, backlineShot7],
  pricing: REVIEWERS,
}
export const BACKLINE_COVER = backlineCover
// Track two's art is the cover itself: Backline's layout 1 cues track two (`vm.mediaCue`, JP-180), the player shows the cued track's art and
// has no cover field of its own, and the 110 px row crop would draw a soft 253 px sleeve. So row 2's 60 px thumbnail is the cover's centre
// crop where the frame's is another frame of the session, and rows 1 and 3-5 have their own. Backline's layouts 2-4, the placeholders,
// cue track one and so draw its 110 px crop (plans/backline/qa-fixes.md, session 2; the cover was track one's until then).
export const BACKLINE_TRACK_ART = [backlineTrack1, BACKLINE_COVER, backlineTrack3, backlineTrack4, backlineTrack5]
export const BACKLINE_VIEWER = backlineViewer
// Backline's one raster of art: the paper grain's 192 px tile (a high-passed crop of the frames' band fill,
// grey 128 +- 10 x deviation, lossless WebP, 27.6 KB), laid over a band with `overlay` (backlineArt.jsx,
// `BacklineGrain`). The tears are vectors, so nothing else of the template's art is a file.
export const BACKLINE_ART = { grain: backlineGrain }

// Midcentury's layout-1 frames (208:35712 · 208:39598 · 208:41715, JustPay — Batch 2, "Midcentury Clay — Claude Design") are a
// tenth shoot: one man in a brown jacket with an acoustic guitar, on stage, in a studio armchair, on a sofa, in a vocal booth and
// on a street, fifteen photographs here, none of them in any earlier template's (plans/midcentury/layout-1.md, call 7). Each is
// the frame's image fill as the file holds it (an HTML-to-Figma import, so near its box's 1x size: the hero 447 x 574, the bio
// 447 x 558, the viewer 654 x 492, the cover 366, the avatar 266, the seven thumbnails 186, the row covers 130, the form's 106),
// every fill a FILL but the 768 hero's CROP of the same picture (43.7 % of its width from 28.1 %, a centre-ish band the header's
// session fits). Re-encoded with `sips` at q80. **Section 4 re-exported them** (user call, 2026-12-13): each fill is a PNG whose 2 px
// margin (1 px on the large ones) is transparent, which the first encode flattened onto white as a light ring, so each file is its fill
// with that margin cropped (the shots 184 or 186 x 184, the hero 445 x 572, the bio 445 x 558, the viewer 652 x 492, the cover 362, the
// avatar 264, the row covers 128, the form's 104). The media list's rows are the frame's: row 1's picture
// again at rows 4 and 5, row 3 its own (desktop alone; the narrow frames repeat row 1), and row 2's street picture is replaced by
// the cover, as Headliner's and Backline's are (`MIDCENTURY_TRACK_ART`: the player shows the cued track's art, and layout 1 cues
// track two). The gallery strip is the frame's seven thumbnails in order (the narrow frames repeat the first seven times) but the
// second: the viewer's picture (`MIDCENTURY_VIEWER`, singing at a microphone) is none of them, so the seed's slot two *is* that
// picture and the gallery opens on it (section 4, user call: Headliner's, Paperback's and Backline's rule), and the frame's second
// thumbnail is not kept. The form's avatar (52 px, three different crops at the three
// widths) is the desktop one's. The footer draws no photograph.
export const MIDCENTURY_PHOTOS = {
  header: midcenturyHero,
  bio: midcenturyBio,
  // Layout 4's poster (no frame of its own: the hero stands in, as Retro's does); layouts 1 and 2 read `layouts[1].video`, the stage's fill.
  video: midcenturyHero,
  form: midcenturyFormAvatar,
  gallery: [midcenturyShot1, midcenturyViewer, midcenturyShot3, midcenturyShot4, midcenturyShot5, midcenturyShot6, midcenturyShot7],
  pricing: REVIEWERS,
}
export const MIDCENTURY_COVER = midcenturyCover
export const MIDCENTURY_TRACK_ART = [midcenturyTrack1, MIDCENTURY_COVER, midcenturyTrack3, midcenturyTrack1, midcenturyTrack1]
export const MIDCENTURY_VIEWER = midcenturyViewer

// The seeded artwork for the media player's five track rows, in track order.
//
// These are the frames' own fills (964:58578 and Lime's 964:58590 share the five
// hashes 8c7fa7d8 4e7cc529 b737c3e0 40041573 21e9622c, in row order). They are
// real album covers, which are not ours to redistribute: seeding them in the demo
// was a user call (2026-09-17), and they must be replaced before anything public.
// Each keeps its source's aspect — track 1's is a 752 × 360 letterbox — because
// every seat draws them `cover`, which is the frames' own FILL.
//
// Track art is per-track content, not a section-level photo array: it travels in
// `c.tracks[i].image` once the artist edits the list, so this seeds only the
// untouched default list. A sixth track the artist adds has no seed and falls
// back to the initials placeholder.
export const RETRO_TRACK_ART = [track1, track2, track3, track4, track5]

// The same shape one category along: the thumbnails for the video section's
// seeded VIDEOS, in list order. Figma dresses these rows with stock stills we
// have no more right to ship than it had album covers, so they are the gallery
// photography re-used in the 140×80 crop the panel draws — everything but
// gallery slot 4, which is the gallery's own spotlight shot and should not be
// the first thing two sections of one page both open with.
export const RETRO_VIDEO_ART = [gallery1, gallery2, gallery3, gallery5, gallery6, gallery7]

// Per-row artwork by category. The list seeds only the untouched default rows:
// once the artist edits the list, the art travels in the row itself
// (`c.tracks[i].image`), so a row they add past the seed has none and falls
// back to the initials placeholder. Lime's frames dress the rows with the same
// covers (identical hashes), so both templates share it.
const ROW_ART = { media: RETRO_TRACK_ART, video: RETRO_VIDEO_ART }

// The artist avatar, cropped from the §10.2 hero frame's `pp` card (Figma node
// 964:58576) — a tight portrait from a different shot than the backdrop behind
// it, which is the whole reason the header's two photos are separate `image` /
// `avatar` content keys: uploading a backdrop leaves this crop in place, and
// vice versa. Kept at 384px, roughly 2× the card's 158px render. Lime's is the
// centre square of its own `pp` card's source (964:58588), at the same size.
export const RETRO_HEADER_AVATAR = headerAvatar
export const LIME_HEADER_AVATAR = limeHeaderAvatar
export const GRUNGE_HEADER_AVATAR = grungeHeaderAvatar
// Editorial's card is an arch (213 × 262) over a portrait source of nearly its
// own aspect, so it is the whole source at 480 × 600, not a centre square.
export const EDITORIAL_HEADER_AVATAR = editorialHeaderAvatar
// Pop's is a circle, the top square of its source (the frame's own CROP).
export const POP_HEADER_AVATAR = popHeaderAvatar
// Its Stacked card (964:73128) fills a 113 × 180 stadium with the same source
// (0b079033) whole, at FILL, so the top square crops a different window: a
// centred cover of it diffs 58 in 255 from the render, where a cover of the
// whole source diffs 2. So design 3 seeds the whole source, at 480 × 600
// (Editorial's arch's size), and the circle keeps its square.
export const POP_STACKED_AVATAR = popStackedAvatar

// Fixed decoration rather than user content, so these are not in FIELDS. The
// grain is Retro's, Grunge's and Editorial's (its tape); the map raster is every designed template's
// (sectionVm decides).
// `mapRadial` is the events map's layout-3 plate, the frame's own radial street
// raster (964:68649's Map Texture), re-encoded at 900px; it is drawn as it is,
// where `map` is inverted onto a dark plate.
export const RETRO_TEXTURE = { grain, map: mapTile, mapRadial }

// Everything a template seeds, by `THEMES[].name`. A theme with no row seeds
// nothing; every template has one now.
//   photos — the section photographs above
//   avatar — the header's artist portrait (`avatar` key)
//   photo  — the enquiry form's scene (`photo` key)
//   layouts — a section photograph that one layout's frame draws differently,
//             by design index, then category; it wins over `photos` there
//   avatars — the header's portrait, where one header design's frame draws
//             it from a different crop, by design index; it wins over `avatar`
//
// Retro's bio at layout 3 is the ID card's 798 × 380 landscape slot, and its
// frame (964:68631) fills it with the whole Velvet Note stage shot — the
// scene `stage.jpg` is a portrait slice of, re-encoded at 1200px as
// `bio-stage.jpg`. The portrait stays layout 1's polaroid.
//
// Lime's scene is the whole source of its layout-2 frames' stage shot (Figma
// 964:64595, hash f821adc2 — the same image its form avatar is the centre square
// of), exported at 1200 × 800 with no crop: every master fills it untransformed,
// so a centred cover is the frame's own picture at 838 × 437, 334 × 437 and
// 370 × 262. Only the form's layout 2 reads `photo`.
//
// Lime's bio at layout 3 is Retro's case again (964:68663): the ID card's
// landscape slot fills with the whole source `limeStage` is the portrait slice
// of (hash fa453f7d). Its fill carries that slice's transform, but its scale
// mode is FILL, which ignores it, so the render is the whole shot — exported
// at 1200 × 800 as `lime-bio-stage.jpg`. Its layout-4 card (964:72857) fills
// the same source the same way into a 664 × 720 portrait box, so it takes the
// same file: a centred cover of it diffs 2.7 in 255 from the render over the
// card's top, where `limeStage`'s slice diffs 27.
const SEEDS = {
  Retro: { photos: RETRO_PHOTOS, avatar: RETRO_HEADER_AVATAR, photo: formStage, layouts: { 2: { bio: bioStage } } },
  Lime: { photos: LIME_PHOTOS, avatar: LIME_HEADER_AVATAR, photo: limeFormPhoto, layouts: { 2: { bio: limeBioStage }, 3: { bio: limeBioStage } } },
  Grunge: { photos: GRUNGE_PHOTOS, avatar: GRUNGE_HEADER_AVATAR, photo: grungeFormPhoto },
  Editorial: { photos: EDITORIAL_PHOTOS, avatar: EDITORIAL_HEADER_AVATAR, photo: editorialHero },
  Pop: { photos: POP_PHOTOS, avatar: POP_HEADER_AVATAR, avatars: { 3: POP_STACKED_AVATAR }, photo: popHero },
  // The header's avatar card is the portrait (40a976f3, a FILL), the form's
  // layout-2 stage the hero. `rowArt` is the track covers, which are Lattice's
  // own pictures (defaultTrackArt).
  // Layout 2 (plans/lattice/layout-2.md, call 6, user call, 2026-12-23) adds no file: every photograph its three frames draw is a crop of one of these four.
  // Session 0 seats the single slots: the header's is layout 1's bio, the bio's its hero, the form card's avatar the portrait. The lists, the video's and the
  // form's two photographs are their sections' (the match table is the plan's).
  Lattice: {
    photos: LATTICE_PHOTOS, avatar: latticePortrait, photo: latticeHero, rowArt: { media: LATTICE_TRACK_ART },
    // The media (section 3): the fan's three photographs are tracks 2, 3 and 4, the seats round the resting track three (`mediaCueOf`): the hero, the portrait and
    // the fourth, the frame's left, middle and right. Tracks 1 and 5 turn to the front as a visitor plays them, so they are the two that keep neighbours apart:
    // with four pictures for five tracks one pair must meet, and it does round the last (the fourth on both sides).
    // The video (section 4; a video at layout 1 folds onto design 1 and reads these too): the hero on the stage, layout 1's bio as the avatar, and the rows: the stage's
    // own picture, for a stage video moved into the list, then the frame's four, whose last is the hero again. Every slot is a centred cover, so none has a crop of its own.
    layouts: { 1: {
      header: latticeBio, bio: latticeHero, form: latticePortrait, video: latticeHero,
      // The gallery (section 6; user call, 2026-12-24) is the frame's five seats: the large photograph and the first tile are the same picture, as drawn.
      gallery: [latticeBio, latticeBio, latticeHero, latticePortrait, latticeAlt],
      // The form's (section 10) two photographs under the promises, the portrait left and the fourth right (`formPhotos`, read by `defaultImage`).
      formPhotos: { photo: latticePortrait, photo2: latticeAlt },
      avatars: { video: latticeBio },
      rowArt: { media: [latticeAlt, latticeHero, latticePortrait, latticeAlt, latticeBio],
        video: [latticeHero, latticePortrait, latticeAlt, latticeBio, latticeHero] },
    } },
  },
  // The header's avatar card is its own picture (43c4de), the form's layout-2 stage the hero; the
  // footer's photograph (ef42b0) is the fourth cover, read by the footer's section.
  // Layout 2 (plans/paperback/layout-2.md, call 5, user call, 2026-12-14) re-seats layout 1's photographs: every picture its
  // frames draw is a centred cover of one of these eleven, so it adds no file. The header's photograph and the bio's are shot 2,
  // the form's portrait the hero. The lists (the media fan's covers, the video's thumbnails, the gallery's order) take
  // `layouts[1]` rows too (`defaultImages` / `defaultTrackArt` read the design), written by the section that draws them.
  Paperback: {
    photos: PAPERBACK_PHOTOS, avatar: paperbackAvatar, photo: paperbackHero, rowArt: { media: PAPERBACK_TRACK_ART },
    // The media fan's three covers (section 3) are tracks 2, 3 and 4, the cards round the resting track three: the bio's picture, the
    // hero's and the gallery viewer's, as the frame's left, middle and right; tracks 1 and 5 keep layout 1's.
    // The video (section 4): its poster, the stage's picture until a link gives the stage video a thumbnail, is the bio's picture;
    // its avatar disc the template's portrait (`avatars`, read by `defaultImage`'s avatar arm); its five rows' art the bio's (the stage
    // video's, so it keeps its picture when a visitor moves it into the list), then the hero, the viewer's, shot 1 and shot 2, the
    // frame's four thumbnails.
    // The gallery (section 6): the large photo is the viewer's picture and the four tiles shots 1 to 4, the frame's; shots 6 and 7 make the
    // section's seven (shot 5 is the media fan's fifth cover).
    // The form (section 10): its two photographs under the promises, shot 7 left and shot 4 right (`formPhotos`, read by `defaultImage`).
    layouts: { 1: {
      header: paperbackShot2, bio: paperbackShot2, form: paperbackHero, video: paperbackBio,
      formPhotos: { photo: paperbackShot7, photo2: paperbackShot4 },
      gallery: [paperbackViewer, paperbackShot1, paperbackShot2, paperbackShot3, paperbackShot4, paperbackShot6, paperbackShot7],
      avatars: { video: paperbackAvatar },
      rowArt: { media: [paperbackShot1, paperbackBio, paperbackHero, paperbackViewer, paperbackShot5],
        video: [paperbackBio, paperbackHero, paperbackViewer, paperbackShot1, paperbackShot2] },
    },
    // Layout 3 (plans/paperback/layout-3.md, call 6: no new photograph): each section seats its own as its session draws it. The header (section 1)
    // is the close-up at the microphone, about 1.21 times enlarged at 1440.
    // The bio's pass (section 2) is the same close-up, in the round.
    // The gallery's (section 6) are the frames' seven in their order at every width; a phone draws the first four.
    2: { header: paperbackShot1, bio: paperbackShot1,
      gallery: [paperbackHero, paperbackViewer, paperbackShot1, paperbackShot2, paperbackShot3, paperbackShot4, paperbackShot5],
      // The form's (section 9) fills its band: the viewer's picture, 1.25 times enlarged at 1440.
      formPhotos: { photo: paperbackViewer } } },
  },
  // The header's avatar card is its own picture, the form's layout-2 stage the hero.
  // Layout 2 (plans/headliner/layout-2.md, call 5, user call, 2026-12-18: reuse a file where it is the same photograph and large enough,
  // add the rest) re-seats the shoot. The frames' nineteen slots at 1440 are nine photographs, eight of them in layout 1's set, but several
  // only as 146-176 px thumbnails. Six files join them in `photos/`, 525 KB raw: `headliner2-mirror` (650 x 804) and `-guitar`
  // (688 x 628), seeded here; `-video` (879 x 633, section 4), `-stage` (765 x 606, the gallery's large photo, section 6), and `-portrait`
  // (430 x 259) and `-dressing` (318 x 259), the form's pair (section 10), which the gallery seats first.
  // The mirror is layout 3's copy of the same picture (208:17437), larger than this frame's own fill. No node holds the guitar photograph
  // whole and wide: every bio fill has the mask's slanted corner baked in, so the file is the 768 frame's fill (208:18914) with that
  // corner filled from the uncut copies (208:17440 and the video's thumbnail), laid over it to the pixel, less a 28 px strip.
  // The form's card avatar is the street, the hero's own file.
  // The media (section 3; user call, 2026-12-19: reuse the three files): the fan's three photographs are tracks 2, 3 and 4, the seats round the
  // resting track three (`mediaCueOf`): the orange wall (layout 1's bio), the street (the hero) and the singer (the viewer's), the frame's left,
  // middle and right. The first two are cropped 19 % and 16 % closer than the frame's fills. Tracks 1 and 5, which a visitor turns
  // to the front, are the mirror and the guitar: their layout-1 covers are 176 px with a white edge baked in, which the multiply prints as orange.
  // The video (section 4, user calls, 2026-12-19; a video at layout 1 folds onto design 1 and reads these too): its poster is the frame's own 1440
  // fill, `headliner2-video.jpg` (879 x 633), and on a phone, whose 336 x 594 player would show 41 % of that file's width, layout 1's bio, the same
  // photograph in portrait (`phone`, below in `defaultImage`). Its avatar is the template's portrait. Its five rows' art: the stage's own, so the
  // stage video keeps its picture when a visitor moves it into the list, then the frame's four thumbnails, each cropped by `HL2_VIDEO_POS` (sectionVm).
  // The gallery (section 6): the frames' large photo, the singer mid-song reaching out (`headliner2-stage.jpg`, whole at 1440), then their four tiles: the mirror,
  // the guitar, the laugh at the microphone (layout 1's cover, whose top row and right column are white: `vm.galTrim`) and the dressing room (the form's
  // own crop of the photograph, 318 x 259, about 1.2 times closer than the frame's tile, so the hair is cut at the top). Slots six and seven, which
  // only `View list` shows, are the street and the form's close portrait (user call, 2026-12-20).
  Headliner: {
    photos: HEADLINER_PHOTOS, avatar: headlinerAvatar, photo: headlinerHero, rowArt: { media: HEADLINER_TRACK_ART },
    layouts: { 1: {
      header: headliner2Mirror, bio: headliner2Guitar, form: headlinerHero, video: headliner2Video,
      gallery: [headliner2Stage, headliner2Mirror, headliner2Guitar, headlinerCover, headliner2Dressing, headlinerHero, headliner2Portrait],
      phone: { video: headlinerBio },
      avatars: { video: headlinerAvatar },
      // The form (section 10, user call, 2026-12-21): its two photographs under the promises, 1440 alone, are the frame's own crops, the portrait
      // (430 x 259 in the 431.36 x 260 box) and the dressing room (318 x 259 in 317.5 x 260), the gallery's files; no crop row. The card's avatar
      // is the street (`form`, session 0).
      formPhotos: { photo: headliner2Portrait, photo2: headliner2Dressing },
      rowArt: { media: [headliner2Mirror, headlinerBio, headlinerHero, headlinerViewer, headliner2Guitar],
        video: [headliner2Video, headlinerHero, headlinerViewer, headliner2Mirror, headliner2Guitar] },
    } },
  },
  // The header's avatar card is the polaroid's own picture, the form's layout-2 stage the hero.
  // Layout 2 (plans/backline/layout-2.md, call 6, user call, 2026-12-22: reuse a file where it is the same photograph and large enough, add the
  // rest). Only the video's avatar is (a crop of `backline-bio.jpg`): the other slots' pictures are in layout 1's set as 174 px thumbnails, in sepia or not at all. Nine files
  // join it in `photos/`, 450,242 bytes raw, each the largest fill the file holds, less its soft edge rows: `backline2-studio` (555 x 519, the header), `-sofa`
  // (576 x 722, the bio) and `-meadow` (410 x 215, the form's left polaroid), seeded here, with the media's `-wall` (867 x 621, the fan's left
  // card and the video's stage), `-hills` (396 x 354, the fan's centre; the meadow's photograph, cropped taller; the form's avatar too), `-sunset` (753 x 594, the fan's right and the gallery's large photo)
  // `-lounge` (494 x 486) and `-overcast` (288 x 270; the video's rows and the gallery's tiles), and `-session` (298 x 215; a gallery tile,
  // and the form's second polaroid, for section 10).
  Backline: {
    photos: BACKLINE_PHOTOS, avatar: backlineAvatar, photo: backlineHero, rowArt: { media: BACKLINE_TRACK_ART },
    // The media (section 3): the fan's three photographs are tracks 2, 3 and 4, the seats round the resting track three (`mediaCueOf`): the wall, the
    // hills and the sunset, the frame's left, middle and right. Tracks 1 and 5, which a visitor turns to the front, are the studio and the lounge.
    layouts: { 1: {
      // The video (section 4, user calls, 2026-12-22; a video at layout 1 folds onto design 1 and reads these too): the wall fills the player at every
      // width (its centred cover at 390 is the frame's two men). The rows are the stage's own picture, for a stage video moved into the list, then the
      // frame's four; the avatar is a crop of layout 1's bio, two of the men where the frame's shows four. Crops: `BL2_VIDEO_POS` (EncoreBuilder.jsx).
      header: backline2Studio, bio: backline2Sofa, form: backline2Hills, video: backline2Wall,
      avatars: { video: backlineBio },
      // The form (section 10): the left polaroid is the meadow and the right the session, as the frame's; the card's avatar is the meadow's taller crop, whose
      // square holds all four of them, as the frame's squeezed fill does.
      formPhotos: { photo: backline2Meadow, photo2: backline2Session },
      rowArt: { media: [backline2Studio, backline2Wall, backline2Hills, backline2Sunset, backline2Lounge],
        video: [backline2Wall, backline2Hills, backline2Sunset, backline2Overcast, backline2Lounge] },
      // The gallery (section 6, user call, 2026-12-22): the frame's large photo and its four tiles in reading order, then two only the viewer shows.
      gallery: [backline2Sunset, backline2Overcast, backline2Lounge, backline2Studio, backline2Session, backline2Wall, backline2Hills],
    } },
  },
  // The header's avatar is its own picture (the frame's 132 px disc), the form's layout-2 stage the hero.
  // Layout 2 (plans/midcentury/layout-2.md, call 5, user call, 2026-12-16: reuse, add only what has no match) re-seats the shoot. Of the
  // frame's 19 photographs at 1440, thirteen are one of layout 1's fourteen files (matched by eye on a contact sheet) and six are two
  // photographs the set does not hold: the street doorway (the bio's cell, the fourth video thumbnail, the second gallery tile) and the
  // podcast desk (the fan's middle card, the first video thumbnail, the form card's avatar), added as `midcentury2-street.jpg` (the bio
  // cell's fill, 381 x 851) and `midcentury2-desk.jpg` (the fan card's, 428 square), each the frame's fill less its transparent margin, at
  // `sips` q80 as layout 1's. Session 0 writes the single slots: the header's arch is the armchair portrait, the bio's cell the street (until section 2, below: the file is unimported since, kept on disk for sections 4 and 6),
  // the form card's avatar the desk. The arch had the 264 px avatar file (the same photograph, upscaled 2.6x published) until section 1
  // (user call, 2026-12-17, reopening call 5 for this one slot): `midcentury2-arch.jpg` is the frame's own fill (208:22912, 342 x 692),
  // whose transparent corners (the arch is baked into the raster) are filled, column by column, with the photograph just under the
  // arc, so the crop editor shows no white; q80, 35,413 bytes. The video's row is section 4's (below). The lists (the fan's covers, the video's rows, the gallery's order, the form's two
  // photographs) are their sections', through `defaultImages` / `defaultTrackArt` / `formPhotos`.
  // **The bio's is `midcentury2-doorway.jpg`** (section 2, user call, 2026-12-17): the frames crop the street photograph three ways (a tall
  // 385 x 855 at 1440, a wide 1532 x 1502 at 768, 388 x 484 at 390), and one file seeds all three widths, so it is the 768 frame's wide
  // fill (208:3467) at 780 x 764, q70 (153,618 bytes; the brick wall is costly at q80), with a FOCUS that seats the tall 1440 cell on
  // the performer. `midcentury2-street.jpg`, the 1440 crop, stays for the video's and the gallery's rows (sections 4 and 6).
  Midcentury: {
    photos: MIDCENTURY_PHOTOS, avatar: midcenturyAvatar, photo: midcenturyHero, rowArt: { media: MIDCENTURY_TRACK_ART },
    // The media (section 3): the fan's three photographs are tracks 2, 3 and 4, the seats round the resting track three (`mediaCueOf`): the
    // armchair with the guitar (the bio's file), the podcast desk and the singer at the microphone (the viewer's), the frame's left, middle
    // and right; tracks 1 and 5 keep layout 1's covers.
    // The video (section 4; a video at layout 1 folds onto design 1 and reads these too: user call, 2026-12-17, the clay tree everywhere):
    // its poster, the stage's picture until a link gives the stage video a thumbnail, is the frame's own 1440 fill (208:23117, 887 x 643;
    // user call, reopening call 5 for this slot: `midcentury-hero.jpg` is a 445 x 572 portrait of the same photograph, a 2x upscale of a
    // tighter slice in the landscape stage), `midcentury2-stage.jpg`, less its transparent margin, 885 x 641 at q70, 118,442 bytes; 768's
    // fill is a crop of it and 390's a closer portrait, which the centred cover of this one stands in for. Its avatar disc is the
    // template's armchair portrait (`avatars`). Its five rows' art: the stage's own (so the stage video keeps its picture when a visitor
    // moves it into the list), then the frame's four thumbnails, the podcast desk, the singer (the viewer's), the armchair with the
    // guitar (shot 1) and the street doorway (`midcentury2-street.jpg`, session 0's file, imported here).
    // The gallery (section 6, user calls, 2026-12-17): the large photo is the stage photograph, the video's own file (the frame's fill is
    // the same shot cropped at the sides; `midcentury-hero.jpg`, session 0's match, is a 445 px portrait of it), and the four tiles the
    // frame's: the armchair with the guitar (shot 1), the street doorway, the sofa (the cover) and the studio microphone (shot 4), each
    // the set's own file (shots 1 and 4 are 184 px in a 267 tile: kept, call 5 A). Slots six and seven, which only `View list` shows,
    // are the two largest files left, the singer at the microphone (the viewer's) and the armchair (the bio's).
    layouts: { 1: { header: midcentury2Arch, bio: midcentury2Doorway, form: midcentury2Desk, video: midcentury2Stage,
      gallery: [midcentury2Stage, midcenturyShot1, midcentury2Street, midcenturyCover, midcenturyShot4, midcenturyViewer, midcenturyBio],
      avatars: { video: midcenturyAvatar },
      // The form (section 10, user call, 2026-12-18): its two photographs under the promises, 1440 alone, are the set's own files, the
      // armchair (the bio's, 445 x 558, its top band in the 431 x 260 box: `vm.formPhotoPos`) and the studio microphone (shot 4, 186 px
      // in a 318 x 260 box, soft: no new file). The card's avatar is the podcast desk (`form`, session 0).
      formPhotos: { photo: midcenturyBio, photo2: midcenturyShot4 },
      rowArt: { media: [MIDCENTURY_TRACK_ART[0], midcenturyBio, midcentury2Desk, midcenturyViewer, MIDCENTURY_TRACK_ART[4]],
        video: [midcentury2Stage, midcentury2Desk, midcenturyViewer, midcenturyShot1, midcentury2Street] } } },
  },
}

// Where each seeded photograph keeps its performer, as the `object-position`
// a cover crop of it takes (JP-129 … JP-133, user call, 2026-10-12). The
// frames' fills are centred covers, and in the gallery's layout-3 tiles and
// layout-1 spotlight, the layout-3 bio's 390 box and the layout-1 and layout-4
// heroes narrow, a centred cover of these files cuts the head off. One string
// per file is enough, because a cover only ever crops one axis: a box wider
// than the file reads the y, a narrower one the x. Keyed by the imported URL,
// so an upload — a data URI of its own — never matches and keeps the site's
// crop, and a seed left in an edited gallery array keeps its entry. A file
// with no entry is centred. Each value is read off a render of every box the
// file stands in, not computed. sectionVm resolves it (`vm.imagePos`,
// `vm.imagesPos`); a site whose crop was fitted to its frame keeps its own.
const FOCUS = new Map([
  [gallery1, '50% 0%'],
  [gallery2, '50% 0%'],
  [gallery3, '50% 0%'],
  [gallery4, '50% 0%'],
  [gallery5, '50% 0%'],
  [gallery6, '50% 0%'],
  [gallery7, '50% 0%'],
  [limeHero, '30% 50%'],
  [grungeStage, '50% 25%'],
  [grungeSinger, '50% 0%'],
  [grungeGallery4, '50% 0%'],
  [grungeGallery7, '50% 0%'],
  [editorialHero, '68% 50%'],
  [editorialStage, '50% 0%'],
  [editorialHeaderAvatar, '50% 0%'],
  [editorialGallery4, '50% 0%'],
  [editorialGallery6, '50% 0%'],
  [editorialGallery7, '50% 0%'],
  [popGallery1, '50% 0%'],
  [popGallery2, '50% 0%'],
  [popStage, '50% 0%'],
  [popGallery4, '50% 0%'],
  [popCalendar, '50% 0%'],
  [popAvatar, '50% 0%'],
  // Midcentury layout 2's bio (section 2): the wide street shot, whose performer stands right of centre. The x seats the tall 1440
  // cell (385 x 854, a 44 % strip) and the 390 cell on him; the 768 cell is the file's own aspect and crops nothing.
  [midcentury2Doorway, '70% 50%'],
  // …and its gallery's second tile (section 6): the tall street file (381 x 851) in a near-square tile keeps the head, which a centred
  // cover cuts at the chin. Only the gallery reads a list slot's focus (`vm.imagesPos`); the video's thumbnails do not.
  [midcentury2Street, '50% 0%'],
  // Headliner layout 2's header (section 1): the frames' one crop at 1440, 768 and 390, fitted by scanning y against the three renders.
  [headliner2Mirror, '50% 20%'],
  // …and its bio (section 2): the x is the crop the 1440 and 390 frames share, fitted by scanning both against the file (the mean error of a
  // channel 6.7 and 5.6 levels, 27 centred); the y keeps the hair, which a centred cover cuts at 768, where the slot is the wider one.
  [headliner2Guitar, '42% 0%'],
  // Backline layout 2's header (section 1): only the 768 card crops the file (626 x 321 of a 555 x 519 picture), and a centred cover cuts three
  // of the four heads off. The 768 frame shows a wider picture, which the Figma file holds at 628 x 322 alone.
  [backline2Studio, '50% 8%'],
  // …and two of its gallery's (section 6), for the large seat a visitor's pick moves them to, wider than the files: a centred cover trims the hair.
  // The tiles are narrower than the files, so the y does nothing there. The video's rows carry a crop of their own and never read this.
  [backline2Lounge, '50% 0%'],
  [backline2Overcast, '50% 0%'],
])

export const seedFocus = (url) => (url ? FOCUS.get(url) : undefined)
// A header seed's own crop, where the file also stands in other sections under another one, so it can have no FOCUS row: Lattice layout 2's
// (section 1), whose 768 slot shows the file from its top; the 1440 and 390 slots are narrower than the file, where the y does nothing.
// The header's view-model and the crop editor, which opens a seed where it is drawn, both read it.
// Paperback layout 3's (section 1): its 1440 frame shows shot-1 about a fifth of the way down; at 768 and 390 only the sides are cut.
const HEADER_FOCUS = new Map([[latticeBio, '50% 0%'], [paperbackShot1, '50% 20.9%']])
export const headerSeedFocus = (url) => HEADER_FOCUS.get(url) ?? seedFocus(url)

// The header's background is the one photo that is not cropped to the box it was
// framed in (user call, 2026-11-27): that box is a 1.9:1 band on desktop and a
// tall strip on a phone, so a crop baked at one width lost the subject at
// another. The editor keeps the whole picture and records here where every
// width's cover crop of it sits, an `object-position` keyed by the stored URL.
// An upload nobody has placed aims a quarter of the way down, where a tall
// picture's face or headline usually is. A header seed has no entry and keeps
// each layout's own crop. In memory only, like the upload itself.
export const keepsWhole = (cat, key) => cat === 'header' && key === 'image'
export const UPLOAD_HOME = '50% 25%'
const UPLOAD_FOCUS = new Map()
export const setUploadFocus = (url, pos) => { UPLOAD_FOCUS.set(url, pos) }
export const headerFocus = (url) => (!url ? undefined
  : UPLOAD_FOCUS.get(url) ?? (Object.values(SEEDS).some((seed) => seed.photos.header === url
    // A layout's own header seed (`layouts[d].header`, Paperback's layout 2) is a seed too, cropped as its frame crops it.
    || Object.values(seed.layouts ?? {}).some((l) => l.header === url)) ? undefined : UPLOAD_HOME))

// Resolvers for the two shapes. Both return undefined for an unseeded theme.
//
// The header and the enquiry form are the two categories with two independent
// single-photo slots — a scene and the artist — so this one takes the field key
// as well as the category. Every other caller wants the category's own photo
// and can leave `key` alone.
//
// The form is the odd one of the two: its `image` is the *artist* (layout 1
// draws it as the 48px circle beside the brand), so its second slot is the
// scene rather than the portrait, and it is keyed `photo` rather than `avatar`.
// Retro's is its layout-2 frame's own stage shot (964:64652), the close-up
// singer in a dark jacket, re-encoded at 1200px as `form-stage.jpg`; Lime's
// frame has its own (SEEDS, above).
export const defaultImage = (cat, themeName, key = 'image', design) => {
  const seed = SEEDS[themeName]
  if (!seed) return undefined
  // Another section's avatar is a layout's own (`layouts[design].avatars[cat]`: Paperback's layout-2 video, section 4).
  if (key === 'avatar') return cat === 'header' ? (seed.avatars?.[design] ?? seed.avatar) : seed.layouts?.[design]?.avatars?.[cat]
  // A phone's own file for a layout's single photograph (`layouts[design].phone[cat]`: Headliner's layout-2 video), else undefined.
  if (key === 'phone') return seed.layouts?.[design]?.phone?.[cat]
  // The form's photographs: a layout's own (`layouts[design].formPhotos`: Paperback's layout 2 draws two, `photo` and `photo2`), else the
  // template's one stage photo, which no layout's `photo2` falls back to.
  if (key === 'photo' || key === 'photo2') {
    return cat === 'form' ? (seed.layouts?.[design]?.formPhotos?.[key] ?? (key === 'photo' ? seed.photo : undefined)) : undefined
  }
  // A layout's row wins over the template's (`layouts[design][cat]`); a list row there is `defaultImages`', not this.
  const l = seed.layouts?.[design]?.[cat]
  const v = l !== undefined && !Array.isArray(l) ? l : seed.photos[cat]
  return Array.isArray(v) ? undefined : v
}

// The list shape, by design as `defaultImage` is: a layout's own list (`layouts[design][cat]`, an array) wins over the template's.
export const defaultImages = (cat, themeName, design) => {
  const seed = SEEDS[themeName]
  const l = seed?.layouts?.[design]?.[cat]
  const v = Array.isArray(l) ? l : seed?.photos[cat]
  return Array.isArray(v) ? v : undefined
}

// The third shape: artwork that belongs to a row of a list rather than to the
// section. The media player's tracks and the video section's list have some,
// under every seeded theme.
// A layout's own row art (`layouts[design].rowArt[cat]`) wins over the template's.
export const defaultTrackArt = (cat, themeName, design) =>
  (SEEDS[themeName] ? (SEEDS[themeName].layouts?.[design]?.rowArt?.[cat] ?? SEEDS[themeName].rowArt?.[cat] ?? ROW_ART[cat]) : undefined)
