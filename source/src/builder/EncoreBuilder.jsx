// §5–§9 — all state, all chrome, all interaction.
// Deliberately monolithic (§12.11): only SectionRow and EditPanel are extracted.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  GripVertical, ChevronUp, ChevronDown, ArrowUp, ArrowDown, MoreHorizontal,
  Pencil, Palette, X, Trash2, ChevronLeft, ChevronRight, ArrowRight,
  Layers, Plus, Check, Upload, Lock, ExternalLink, Eye, Music,
} from 'lucide-react'
import { toast as sonnerToast, Toaster } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog, DialogContent, DialogDescription, DialogTitle,
} from '@/components/ui/dialog'
import {
  Drawer, DrawerContent, DrawerDescription, DrawerTitle,
} from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

import EncoreSection, { StuckBar, PaperbackPageWave } from './EncoreSection.jsx'
import { ImageEditorHost, editImages, editorBusy } from './ImageEditor.jsx'
import { imageProblem, readImage, vetImages } from './imageFiles.js'
import {
  AUDIO_ACCEPT, AUDIO_DECODE_FAIL, AUDIO_FORMATS_TEXT, AUDIO_READ_FAIL,
  audioProblem, audioSizeText, readAudio, verifyAudio,
} from './audioFiles.js'
import {
  THEMES, SCHEMES_OF, CATS, NVAR, FLAG, FIELDS, TITLES, DEFS, TAGS, HERO_CTA, BIO_CREDIT, BIO_CTA,
  FACE_TITLE, FACE_BODY, BIO_TAG,
  BIO_SINCE_LABEL, BIO_ROLE_LABEL, BIO_BASE_LABEL, BIO_ABOUT_LABEL,
  FORM_TYPE_LABEL, MAP_KICKER_2, MAP_LIST_LABEL, mapPlaceOf, mapMilesOf, MAP_MILES_MIN, MAP_MILES_MAX, mapRadiusText, mapRingLabels, mapHeadingSeed, mapBaseSeed, mapTermsSeed, mapStatsSeed, mapBaseStat, mapPlaceLabel, mapCueOf, testiRestOf, mapFootOf, mapCountryOf,
  MAP_HOME_LABEL, MAP_HOME_CAPTION, MAP_VENUE_LABEL, MAP_VENUE_CAPTION, MAP_RADIUS_LABEL, MAP_TIME_LABEL,
  MAP_FEE_LABEL, MAP_VENUE_CTA, MAP_ROUTE_CTA,
  PRICING_FEATS_LABEL, PRICING_BADGE, CAL_DATE_LABEL, CAL_AVAIL_LABEL, CAL_PROMPT,
  MEDIA_CHIP_LABEL, GALLERY_RAIL_LABEL, TIER_KEYS, tiersSeed, priceUnitSeed, quotesSeed, defSeed, HEADINGS_HEADLINER, HEADINGS_MIDCENTURY, HERO_NUMERAL_HEADLINER, TAGLINE_HEADLINER,
  CITIES, PINS, EXAMPLE_PAGE,
  NOW_PLAYING, TRACK_AUDIO, songSeed, REP_ALL,
  gigsSeed, gigSoldOut, sellsOut, MAP_BACKLINE, mapDotSeed, MAP_TRAVEL_TIME, MAP_FEE, directionsUrl, GALLERY_SOURCES, GALLERY_KICKER, GALLERY_BACK_LABEL, eyebrowOf, eyebrowNo,
  MAP_STATUS, MAP_UPDATED, MAP_EXPAND,
  PRICING_REVIEWS, PRICING_RATING, PRICING_CTA, PRICING_NOTE, PRICING_OFFER,
  FORM_PROMISES, FORM_STEPS, STEP_KEYS, formFieldsSeed, FORM_FIELD_KEYS, FORM_EMAIL_LABEL, FORM_KINDS, enquiryErrors, FORM_TYPES, FORM_MESSAGE, FORM_MSG_LABEL,
  footerLinksSeed, FOOTER_TARGETS, FOOTER_HEADS_BACKLINE, footHeadsSeed, REGION_MIDCENTURY, footerCtaSeed, FOOTER_SOCIALS, SOCIAL_KEYS, guestSeed, FOOTER_CREDIT, FOOTER_STATEMENT, FOOTER_STATEMENT_HEADLINER, FOOTER_STATEMENT_BACKLINE,
  CAL_OPEN, CAL_TIME, CAL_DAYS, CAL_BOOKED, bookedOf, CAL_SPAN, CAL_SLOTS, slotsSeed, slotPriceParts, slotPriceCut, cal2KickerOf, SLOT_KEYS, slotDate, parseDayFirst, pageTiers, CAL_SLOT_CTA, CAL_SEND_4, CAL_CTA_LATTICE, BIO_CTA_PAPERBACK, tierShownOf, tierCols, NOW_PLAYING_PAPERBACK2, NOW_AT_PAPERBACK3, clockSecs, mediaCueOf, splitTrackSub, BIO2_CTA_TARGETS, KINDS_PAPERBACK, KIND_KEYS, FORM_EMAIL, pageEmail, MONTHS, DAY_FULL,
  TESTI_HEADING_2, TESTI2_PAPERBACK, spaceMonoEms, figtreeEms, CARD_LINE_3, NEXT_STOP_BACKLINE, RELEASE_BACKLINE, STAMP_BACKLINE, STAMP_KEYS, CAL_TICKET_BACKLINE, RING_BACKLINE, PLAYER_BACKLINE, REF_BACKLINE, MEDIA_COUNT_BACKLINE, SETLIST_BACKLINE, setlistHeadOf, TICKET_BACKLINE, TESTI_STARS, TESTI_RATING, TESTI_RATING_BACKLINE,
  fitTitleSize, BADGE_PAPERBACK, BIO3_CTA_TARGETS, bioEyebrow3Of, BOOKING_NOTE_PAPERBACK, BRAND_TAG_PAPERBACK, galleryCreditMidcenturyOf, CAL_FOOT_NOTE_PAPERBACK, CAL_TILE_NOTE_PAPERBACK, FOOTER_CREDIT_PAPERBACK, GALLERY_KICKER_PAPERBACK, galleryOpenSeed, GALLERY_SOURCE_LABELS_PAPERBACK, GUEST_PAPERBACK, MAP_EYEBROW_PAPERBACK, MAP_TURF_PAPERBACK, MEDIA_COUNT_PAPERBACK, MEDIA_EYEBROW_PAPERBACK, MEDIA_RING_PAPERBACK, ME_NOTE_PAPERBACK, PRICING_EYEBROW_PAPERBACK, PRICING_RING_PAPERBACK, REF_PAPERBACK, REP_EYEBROW_PAPERBACK, REP_RING_PAPERBACK, TESTI_RING_PAPERBACK, bioEyebrowOf, cta1Seed, galleryCreditOf, tagLabelsSeed, tracksSeed,
  PRICING_INTRO_3, FORM_SUB_4, CAL_HEADING_1, formBtnSeed, CAL_TYPES, PRICING_ROW_CTA, PRICING_ROW_CTA_3, PRICING_ROW_CTA_PAPERBACK, PRICING_HEADING_HEADLINER, PRICING_HEADING_BACKLINE, CAL_HEADING_HEADLINER, CAL_HEADING_BACKLINE, GALLERY_HEADING_BACKLINE, repCountWord, GALLERY_RAIL_LABEL_BACKLINE, MAP_SPAN, MAP_STATS_4, STAT_KEYS,FORM_PRICE, FORM_PRICE_UNIT, FORM_BOOKINGS, FORM_CTA, FORM_NOTE, FORM_AVAILABLE,
  parseDate, isoDate, calStart, headerIdentity, monthSpan, monthLabel, enquiryLine, weekdayOf,
  CTA_TARGETS, firstPresent, minimalNav, navModeDefault, badgeOptsFor, galleryCountOf,
  catById, catName, navSectionsOf, themedNavLabel, FOCUS_RING, townOf, kickerSeed, initialsOf, contrast, lum, mix, rgba, caseText, fieldSeed, HEADING_3, HEADING_4, fieldReach, fieldShown, identityFieldsFor, identityHint, INLINE_OFF, PHOTO_OFF, PHOTO_HEAD, INLINE_HEAD, INLINE_MARKED, INLINE_PART, INLINE_LINES, inlineRule, fieldCap, colCaps, identityCap, sealCap, capExcess, numeralLen, clampCapped, clampContent, legacyContent, clampIdentity, copyrightOf, formHeading3, extUrl, youtubeEmbed, youtubeThumb, youtubeParts, youtubeWatch, youtubeChannel, urlProblem, emailProblem, emailAddr, songTags, repChips,
  tierFeats, priceParts, priceCuts, blankRow, SONG_KEYS, repSetsOf, repSetLine, TRACK_KEYS, uploadedAudio, GIG_KEYS, gigDayOk, gigWeekday, gigStatus, gigStamp, MIN_YEAR, gigPart, QUOTE_KEYS, LINK_KEYS, enquiryMailto, formErrors,
  layoutChoices, designCount, designOf, pageLayout, pageOrder, pageRows, videoDesign, videoStartArch,
  VIDEO_KEYS, videoPlayable, VIDEO_ALL, videoSeed, videoSeedRow, videoCols, columnSplit, drawnAbove, bebasEms, antonEms, ttEms, classicNavFit, centredNavFit, backlineNavFit, paperbackNavFit, headlinerNavFit, latticeNavFit, headlinerFootEms, HEADLINER_TAG_ROOM, gloockEms, titanEms, latticeEms, frauncesEms, titleFitK, bricolageEms, latticeDotField, latticeBioDots, latticeTestiDots,
  headerLayout, headerLayoutLabel, layoutLabel, setupHeaderCount,
  midcenturyNavFit, spartanEms, MIDCENTURY_NAME_ROOM, HERO_YEAR_MIDCENTURY, CARD_MIDCENTURY,
  headerCta1Seed, copy2, copy3, paperback2NavFit, paperback3NavFit, midcentury2NavFit, headliner2NavFit, headliner2Arrow, backline2NavFit, lattice2NavFit, lt2NameEms, lt2WordEms, lt2LabelEms, lattice2Cross, lattice2BioCross, lattice2MediaDots, archivoBlEms, bl2NameEms, unbrokenRuns,
} from './data.js'
import { defaultImage, defaultImages, defaultTrackArt, seedFocus, headerSeedFocus, headerFocus, keepsWhole, RETRO_TEXTURE, LATTICE_ART, BACKLINE_ART } from './photos.js'

/* ------------------------------------------------------------------ *
 * §5.5 Axis B — canvas device preview sizing
 * ------------------------------------------------------------------ */

// `dev` names the row, so sectionVm can pick a theme's ramp for it: `canvasW` is
// no key for that, since PublishedPage overwrites it with '100%' on a phone.
const SIZES = {
  mobile:  { dev: 'mobile',  h1: '42px', h2: '29px', pad: '44px 10px',    g3: '1fr',         g2: '1fr',     canvasW: '390px'  },
  tablet:  { dev: 'tablet',  h1: '60px', h2: '36px', pad: '56px 30px',    g3: '1fr 1fr 1fr', g2: '1fr 1fr', canvasW: '768px'  },
  desktop: { dev: 'desktop', h1: '86px', h2: '46px', pad: '80px 45.92px', g3: '1fr 1fr 1fr', g2: '1fr 1fr', canvasW: '1180px' },
}

// §10.2 — the Figma type ramp, layered on top of SIZES rather than replacing it:
// the layout variants this pass does not touch still read h1/h2.
//
// Figma's tablet (768) and mobile (390) frames are exactly canvasW, so those
// numbers are used verbatim. Its desktop frame is 1440 against a 1180 canvas,
// so desktop values are the Figma value × 1180/1440 ≈ 0.82, rounded.
// `narrow` is the second responsive switch the Figma layouts need: the nav
// collapses to a hamburger on tablet as well as mobile, while `mob` (mobile
// only) still drives the single-column collapses.
//
// `padX` is the frames' own side inset — 56 × 0.82, 30 and 10 — which every
// 1440 and 768 master draws (JP-038; user call, 2026-09-24). At 390 the masters
// part: layout 1's bio, media, repertoire and pricing and layout 3's pricing
// stand at 20, the rest at 10, and 10 was chosen so neighbours always agree.
// Layout 3's pricing has since taken its 20 under the Lime tree (JP-126,
// `sectionVm`'s layout-3 pricing arm sets that section's `padX`). It
// is the value the sheets' `u(56)` puts back after bleeding, so a page-ground
// section and a sheet beside it start their type on one line. It is not whole
// at desktop, so every reader takes it with `parseFloat`, never `parseInt`.
const RAMP = {
  mobile:  { dispXl: '77px',  dispLg: '40px', dispSm: '26px', title: '18px', labelMd: '14px', labelXs: '14px', eyebrow: '11px', gPad: '20px', gGap: '18px', padY: '44px', padX: '10px', narrow: true },
  tablet:  { dispXl: '77px',  dispLg: '64px', dispSm: '34px', title: '22px', labelMd: '14px', labelXs: '14px', eyebrow: '13px', gPad: '32px', gGap: '28px', padY: '56px', padX: '30px', narrow: true },
  desktop: { dispXl: '105px', dispLg: '79px', dispSm: '33px', title: '20px', labelMd: '16px', labelXs: '14px', eyebrow: '12px', gPad: '46px', gGap: '36px', padY: '80px', padX: '45.92px', narrow: false },
}

// The rest of the Figma file's size tokens, which RAMP never carried because
// the branches fitted before them wrote per-width literal tables instead. Retro's
// mode on the same rule (tablet and mobile verbatim from `size-tablet/*` and
// `size-mobile/*`, desktop × 0.82, rounded), so a shared branch that reads one
// gets a number under every theme. Nothing read these when they were added.
//
// RAMP's own seven keys are NOT Retro's tokens everywhere — mobile dispXl is 77
// against a token of 48, tablet title 22 against 19 — because they were fitted
// to renders before the variable file existed. They stay as they are.
const RAMP_REST = {
  mobile:  { dispMd: '30px', list: '13px', labelLg: '14px', labelSm: '12px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px' },
  tablet:  { dispMd: '38px', list: '12px', labelLg: '16px', labelSm: '13px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px' },
  desktop: { dispMd: '39px', list: '13px', labelLg: '20px', labelSm: '13px', bodyLg: '13px', bodyMd: '11px', bodySm: '10px', chip: '10px' },
}

// A designed template's own ramp, laid over the Z spread in sectionVm, keyed by
// `THEMES[].name` and then by `SIZES[].dev`. Lime's is its Figma mode on
// RAMP_REST's rule — every key, no fitted exceptions — so `s.dispXl` under Lime
// is `size/display-xl` at that width. A theme with no row keeps RAMP's numbers.
const THEME_RAMP = {
  Lime: {
    mobile:  { dispXl: '72px',  dispLg: '54px',  dispMd: '40px', dispSm: '32px', title: '26px', list: '18px', labelLg: '14px', labelMd: '13px', labelSm: '12px', labelXs: '12px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px', eyebrow: '11px' },
    tablet:  { dispXl: '120px', dispLg: '81px',  dispMd: '50px', dispSm: '40px', title: '28px', list: '19px', labelLg: '21px', labelMd: '17px', labelSm: '14px', labelXs: '14px', bodyLg: '15px', bodyMd: '13px', bodySm: '13px', chip: '12px', eyebrow: '12px' },
    desktop: { dispXl: '164px', dispLg: '107px', dispMd: '59px', dispSm: '41px', title: '30px', list: '20px', labelLg: '26px', labelMd: '20px', labelSm: '15px', labelXs: '16px', bodyLg: '13px', bodyMd: '11px', bodySm: '11px', chip: '11px', eyebrow: '12px' },
  },
  // Static Youth, Grunge's mode: Lime's ramp but for display-xl, the three
  // larger labels, body-sm and chip.
  Grunge: {
    mobile:  { dispXl: '52px',  dispLg: '46px',  dispMd: '38px', dispSm: '30px', title: '26px', list: '18px', labelLg: '14px', labelMd: '13px', labelSm: '12px', labelXs: '12px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px', eyebrow: '11px' },
    tablet:  { dispXl: '95px',  dispLg: '81px',  dispMd: '50px', dispSm: '40px', title: '28px', list: '19px', labelLg: '16px', labelMd: '14px', labelSm: '13px', labelXs: '14px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px', eyebrow: '12px' },
    desktop: { dispXl: '162px', dispLg: '107px', dispMd: '59px', dispSm: '41px', title: '30px', list: '20px', labelLg: '20px', labelMd: '16px', labelSm: '13px', labelXs: '16px', bodyLg: '13px', bodyMd: '11px', bodySm: '10px', chip: '10px', eyebrow: '12px' },
  },
  // Sienna Vale, Editorial's mode: Grunge's ramp but for the four display
  // sizes and title.
  Editorial: {
    mobile:  { dispXl: '64px',  dispLg: '48px',  dispMd: '36px', dispSm: '30px', title: '23px', list: '18px', labelLg: '14px', labelMd: '13px', labelSm: '12px', labelXs: '12px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px', eyebrow: '11px' },
    tablet:  { dispXl: '107px', dispLg: '73px',  dispMd: '45px', dispSm: '36px', title: '25px', list: '19px', labelLg: '16px', labelMd: '14px', labelSm: '13px', labelXs: '14px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px', eyebrow: '12px' },
    desktop: { dispXl: '147px', dispLg: '97px',  dispMd: '52px', dispSm: '37px', title: '26px', list: '20px', labelLg: '20px', labelMd: '16px', labelSm: '13px', labelXs: '16px', bodyLg: '13px', bodyMd: '11px', bodySm: '10px', chip: '10px', eyebrow: '12px' },
  },
  // Pop's mode: Grunge's ramp but for the four display sizes, title and list —
  // the smallest display ramp of the five, a heavy wide face set small.
  Pop: {
    mobile:  { dispXl: '46px',  dispLg: '36px',  dispMd: '28px', dispSm: '24px', title: '20px', list: '15px', labelLg: '14px', labelMd: '13px', labelSm: '12px', labelXs: '12px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px', eyebrow: '11px' },
    tablet:  { dispXl: '75px',  dispLg: '51px',  dispMd: '36px', dispSm: '29px', title: '22px', list: '16px', labelLg: '16px', labelMd: '14px', labelSm: '13px', labelXs: '14px', bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '11px', eyebrow: '12px' },
    desktop: { dispXl: '103px', dispLg: '67px',  dispMd: '37px', dispSm: '30px', title: '23px', list: '16px', labelLg: '20px', labelMd: '16px', labelSm: '13px', labelXs: '16px', bodyLg: '13px', bodyMd: '11px', bodySm: '10px', chip: '10px', eyebrow: '12px' },
  },
  // Lattice's mode, read off the three masters' text nodes (the file binds one
  // flat size set at every width, so there is no per-Device token to resolve;
  // plans/lattice/layout-1.md, *Conventions*): the display strings, the mono
  // labels (a fixed 12 / 11 at every width) and the body copy (16 / 15, 18 / 20
  // in the lists), desktop × 0.82 rounded, 768 and 390 verbatim. The display
  // keys are the heads' sizes by section, since the frames state no token for
  // them: dispXl the header's name (128 / 79 / 51), dispLg the repertoire's and
  // the map's heads (95 / 59 / 38), dispMd pricing's head and prices (60 / 48 /
  // 40), dispSm the calendar's, the form's and the footer's (40 / 32 / 26),
  // title the plans' and tracks' names (30 / 27 / 25), list the track rows (24 /
  // 24 / 18) and labelLg the map card's head (22 / 22 / 20). The bio's,
  // media's, gallery's and testimonials' heads (77.76 / 74.88 / 43.2 and their
  // narrow 48 / 38 / 35 / 29) sit between keys; their sessions write them.
  Lattice: {
    mobile:  { dispXl: '51px',  dispLg: '38px', dispMd: '40px', dispSm: '26px', title: '25px', list: '18px', labelLg: '20px', labelMd: '12px', labelSm: '11px', labelXs: '11px', bodyLg: '18px', bodyMd: '16px', bodySm: '15px', chip: '11px', eyebrow: '12px' },
    tablet:  { dispXl: '79px',  dispLg: '59px', dispMd: '48px', dispSm: '32px', title: '27px', list: '24px', labelLg: '22px', labelMd: '12px', labelSm: '11px', labelXs: '11px', bodyLg: '18px', bodyMd: '16px', bodySm: '15px', chip: '11px', eyebrow: '12px' },
    desktop: { dispXl: '105px', dispLg: '78px', dispMd: '49px', dispSm: '33px', title: '25px', list: '20px', labelLg: '18px', labelMd: '10px', labelSm: '9px',  labelXs: '9px',  bodyLg: '15px', bodyMd: '13px', bodySm: '12px', chip: '9px',  eyebrow: '10px' },
  },
  // Paperback's mode, read off the three masters' text nodes (the page binds a node-dependent size
  // set, display-md 72 / 96 by node, and the display strings are fluid values of the frame's own, so
  // each key is a section's head, as Lattice's are; plans/paperback/layout-1.md, *Conventions*,
  // *Settled in session 0*): dispXl the header's name (138.24 / 86 / 55), dispLg the media's and the
  // gallery's heads (95.04 / 59 / 38), dispMd the pricing's head (77.76 / 48 / 38) and its prices
  // (72 / 48 / 38), dispSm the calendar's and the form's (52 / 42 / 34), title the now-playing name
  // (40 / 32 / 26), list a track's name (26 / 26 / 18), labelLg the map card's foot (26 / 26 / 24) and
  // labelMd a song's or a gig's name (22 / 22 / 20); the Figtree labels are 16 / 13 at every width.
  // The bio's, repertoire's, map's and testimonials' heads (100.8, 106.56, 120.96, 48 at 1440) sit
  // between keys; their sessions write them. Desktop is the frame × 0.82, 768 and 390 verbatim.
  // The three `script*` keys are the Caveat notes: scriptLg the header's `Booking 2026` (34 / 31 / —),
  // scriptMd the section eyebrows (32 / 29 / 26), scriptSm the notes and captions (28 / 25 / 23).
  Paperback: {
    mobile:  { dispXl: '55px',  dispLg: '38px', dispMd: '38px', dispSm: '34px', title: '26px', list: '18px', labelLg: '24px', labelMd: '20px', labelSm: '16px', labelXs: '13px', bodyLg: '18px', bodyMd: '16px', bodySm: '13px', chip: '13px', eyebrow: '15px', scriptLg: '26px', scriptMd: '26px', scriptSm: '23px' },
    tablet:  { dispXl: '86px',  dispLg: '59px', dispMd: '48px', dispSm: '42px', title: '32px', list: '26px', labelLg: '26px', labelMd: '22px', labelSm: '16px', labelXs: '13px', bodyLg: '18px', bodyMd: '16px', bodySm: '13px', chip: '13px', eyebrow: '15px', scriptLg: '31px', scriptMd: '29px', scriptSm: '25px' },
    desktop: { dispXl: '113px', dispLg: '78px', dispMd: '64px', dispSm: '43px', title: '33px', list: '21px', labelLg: '21px', labelMd: '18px', labelSm: '13px', labelXs: '11px', bodyLg: '15px', bodyMd: '13px', bodySm: '11px', chip: '11px', eyebrow: '12px', scriptLg: '28px', scriptMd: '26px', scriptSm: '23px' },
  },
  // Headliner's mode, read off the three masters' text nodes (2026-11-23; the file binds `size/*` partially and
  // node by node, so a header's token answers are not the page's; plans/headliner/layout-1.md, *Settled in
  // session 0*). The display strings are fluid values of the frames' own, so each key is a section's head, as
  // Lattice's and Paperback's are: dispXl the header's name (267.84 / 156 / 58), dispLg the repertoire's and the
  // calendar's heads (149.76 / 93 / 60), dispMd the pricing's prices (112 / 69 / 45), dispSm the form's head
  // (64 / 48 / 38), title the now-playing name (44 / 35 / 29), list a track's name in Inter Tight (22 / 22 / 18),
  // labelLg the map card's head (22), labelMd 17, labelSm the Anton 16 label, labelXs the Anton 14 one; the
  // Inter Tight body is 17 / 16 / 14 and the chip 13 at every width. The bio's, media's, gallery's, map's,
  // pricing's and testimonials' heads (150 / 155.52 / 129.6 / 181.44 / 123.84 / 86.4 at 1440) sit between keys;
  // their sessions write them. Desktop is the frame x 0.82, 768 and 390 verbatim. The serif (Fraunces Light) has no
  // ramp key: its sizes are 38 / 34 / 31 / 28 / 22 by site, written where drawn.
  Headliner: {
    mobile:  { dispXl: '58px',  dispLg: '60px', dispMd: '45px', dispSm: '38px', title: '29px', list: '18px', labelLg: '22px', labelMd: '17px', labelSm: '16px', labelXs: '14px', bodyLg: '17px', bodyMd: '16px', bodySm: '14px', chip: '13px', eyebrow: '15px' },
    tablet:  { dispXl: '156px', dispLg: '93px', dispMd: '69px', dispSm: '48px', title: '35px', list: '22px', labelLg: '22px', labelMd: '17px', labelSm: '16px', labelXs: '14px', bodyLg: '17px', bodyMd: '16px', bodySm: '14px', chip: '13px', eyebrow: '15px' },
    desktop: { dispXl: '220px', dispLg: '123px', dispMd: '92px', dispSm: '52px', title: '36px', list: '18px', labelLg: '18px', labelMd: '14px', labelSm: '13px', labelXs: '11px', bodyLg: '14px', bodyMd: '13px', bodySm: '11px', chip: '11px', eyebrow: '12px' },
  },
  // Backline's mode, read off the three masters' text nodes (2026-11-24; the sections' only fill is a
  // grain image and the file binds no per-Device size set, so the numbers are what the nodes draw;
  // plans/backline/layout-1.md, *Settled in session 0*). The display strings are fluid values of the
  // frames' own, so each key is a section's head, as Lattice's, Paperback's and Headliner's are:
  // dispXl the header's name (201.6 / 125 / 61), dispLg the repertoire's head (123.84 / 77 / 50),
  // dispMd the pricing's prices (77.76 / 48 / 38), dispSm the form's head (50 / 40 / 33), title the
  // now-playing name (36 / 32 / 30), list a track's name (30 / 27 / 18), labelLg the calendar's
  // Archivo Condensed 22 (22 / 22 / 20), labelMd / labelSm / labelXs the Archivo Condensed 14 / 13 / 12
  // labels (the same at every width), bodyLg the TT2020 17 paragraph and footer link, bodyMd the 15
  // feature and field run, bodySm the 14 sub-line; chip 11 and eyebrow 10 the stamps' and the
  // barcodes' fine print. The bio's, media's, gallery's, map's, calendar's and testimonials' heads
  // (124 / 115.2 / 100.8 / 144 / 72 / 66.24 at 1440) sit between keys; their sessions write them.
  // Desktop is the frame x 0.82 rounded, 768 and 390 verbatim.
  Backline: {
    mobile:  { dispXl: '61px',  dispLg: '50px', dispMd: '38px', dispSm: '33px', title: '30px', list: '18px', labelLg: '20px', labelMd: '14px', labelSm: '13px', labelXs: '12px', bodyLg: '17px', bodyMd: '15px', bodySm: '14px', chip: '11px', eyebrow: '10px' },
    tablet:  { dispXl: '125px', dispLg: '77px', dispMd: '48px', dispSm: '40px', title: '32px', list: '27px', labelLg: '22px', labelMd: '14px', labelSm: '13px', labelXs: '12px', bodyLg: '17px', bodyMd: '15px', bodySm: '14px', chip: '11px', eyebrow: '10px' },
    desktop: { dispXl: '165px', dispLg: '102px', dispMd: '64px', dispSm: '41px', title: '30px', list: '25px', labelLg: '18px', labelMd: '11px', labelSm: '11px', labelXs: '10px', bodyLg: '14px', bodyMd: '12px', bodySm: '11px', chip: '9px', eyebrow: '8px' },
  },
  // Midcentury's mode, read off the three masters' text nodes (2026-12-11; plans/midcentury/layout-1.md, *Settled in session 0*).
  // Read the NODE, never its text style: the styles' stored values are another mode's (the wordmark's says 30 where the node sets
  // 26, `2026` 40 for 52, the faces Azeret Mono and Archivo), and no size binds through the masters' `JP Typography = Retro`. The
  // display strings are fluid values of the frames' own, so each key is a section's head, as the four before it: dispXl the
  // header's name (135 / 84 / 41: the 390 hero is a 513-wide drawing at 0.760, its numbers already in 390 space, call 2),
  // dispLg the repertoire's head (106 / 66 / 43), dispMd the pricing's prices (76 / 48 / 38), dispSm the form's head
  // (46 / 36 / 30), title the now-playing name (44 / 35 / 29), list a track's name (28 / 25 / 18), labelLg the map card's foot
  // (League Spartan 28 / 25 / 23); the Space Mono runs are one size at every width: labelMd 16 (`Upcoming gigs`, the italic
  // `About`), labelSm 15 (the eyebrows and links), labelXs 13 (the chips and tags), bodyLg the 16 paragraph, bodyMd 15, bodySm 14,
  // chip 13 and eyebrow 15. The bio's (101 / 57 / 40), media's and gallery's (95 / 59 / 38), map's (121 / 75 / 48), pricing's head
  // (72 / 48 / 38), the calendar's month (52 / 42 / 34), the quote (78 / 48 / 38) and the footer's name (40 / 32 / 26) sit between
  // keys; their sessions write them. Desktop is the frame x 0.82 rounded, 768 and 390 verbatim.
  Midcentury: {
    mobile:  { dispXl: '41px',  dispLg: '43px', dispMd: '38px', dispSm: '30px', title: '29px', list: '18px', labelLg: '23px', labelMd: '16px', labelSm: '15px', labelXs: '13px', bodyLg: '16px', bodyMd: '15px', bodySm: '14px', chip: '13px', eyebrow: '15px' },
    tablet:  { dispXl: '84px',  dispLg: '66px', dispMd: '48px', dispSm: '36px', title: '35px', list: '25px', labelLg: '25px', labelMd: '16px', labelSm: '15px', labelXs: '13px', bodyLg: '16px', bodyMd: '15px', bodySm: '14px', chip: '13px', eyebrow: '15px' },
    desktop: { dispXl: '111px', dispLg: '87px', dispMd: '62px', dispSm: '38px', title: '36px', list: '23px', labelLg: '23px', labelMd: '13px', labelSm: '12px', labelXs: '11px', bodyLg: '13px', bodyMd: '12px', bodySm: '11px', chip: '11px', eyebrow: '12px' },
  },
}

// The two keys that only matter once a window is wider than the canvas its
// frame was drawn at — see PublishedPage, the one place that sets a surplus.
//
// `surplus` is half the width past `canvasW`, and it is zero everywhere else:
// the editor caps its canvas at canvasW (and draws tablet in a window no wider
// than 1180 — see useTabletCap) and the preview thumbnails render at a
// hard 1180, so both are already exactly at their frame.
// `heroH` is the height HeaderV0's aspectRatio yields *at* canvasW — 390×844/390,
// 768×4/3, 1180×8.33/16. It is the one section outside the root's padding, so a
// wider window would otherwise make it proportionally taller: 1333px at 2560.
// Clamping to this number is inert at the canvas and holds the band past it.
const WIDE = {
  mobile:  { surplus: '0px', heroH: 844 },
  tablet:  { surplus: '0px', heroH: 1024 },
  desktop: { surplus: '0px', heroH: 614 },
}
for (const k of Object.keys(SIZES)) Object.assign(SIZES[k], RAMP[k], RAMP_REST[k], WIDE[k])

/* ------------------------------------------------------------------ *
 * §5.5 Axis A — builder chrome breakpoint
 * ------------------------------------------------------------------ */

function useMedia(query) {
  const [m, setM] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = (e) => setM(e.matches)
    mq.addEventListener('change', on)
    setM(mq.matches)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return m
}

const useIsMobile = () => useMedia('(max-width: 820px)')
// A window no wider than iPad Air landscape leaves the canvas well short of the
// desktop frame's 1180 once the sidebar takes its share, and the desktop
// composition squeezed that far breaks. Such a window previews tablet at most,
// as the published tab already does below 1180 (user call, 2026-09-17).
const useTabletCap = () => useMedia('(max-width: 1180px)')

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

// The editor root closes menus on any bubbled click, so virtually every
// interactive handler and every modal panel isolates its events (§5.6).
const stopE = (e) => e.stopPropagation()

// A tap on a toast (the delete toast's Undo) is not a tap outside a drawer.
// A guard: vaul was measured not to close on one without it, but the mobile
// sheets pass this as `onPointerDownOutside` so that stays true.
const keepOnToast = (e) => {
  if (e.target?.closest?.('[data-sonner-toaster]')) e.preventDefault()
}
// The image editor is a dialog over the sheet that opened it; closing it must
// not read as the sheet losing focus (ImageEditor.jsx, editorBusy).
const keepOnEditor = (e) => { if (editorBusy()) e.preventDefault() }

// The site address the publish dialog shows, off the artist's name. Letters in
// any script survive (an IDN host is legal); an unnamed page gets a stand-in.
const siteSlug = (name) =>
  String(name).normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '') || 'my-page'

// The artist's name off the header's Title (JP-050): trimmed, and the prop
// only where the Title resolves to nothing — which the editor never stores
// (NameInput), so in the app that is a fresh page's absent key alone.
const nameOf = (title, fallback) => String(title ?? '').trim() || fallback


// §5.4 — header stays at index 0, footer stays last, and optional sections
// may only move between them.
function canMove(sections, id, dir) {
  const i = sections.findIndex((s) => s.id === id)
  const sec = sections[i]
  if (!sec) return false
  if (sec.cat === 'header' || sec.cat === 'footer') return false
  const j = i + dir
  return j >= 1 && j <= sections.length - 2
}

/* ------------------------------------------------------------------ *
 * §5.7 View-model construction
 * Everything EncoreSection needs, fully resolved. Callable for an
 * arbitrary theme so the template gallery (§6) and the layout dropdown's
 * thumbnails (§9.1) can render a theme that is not the active one.
 * ------------------------------------------------------------------ */

// The lightest colour in the palette — the surface §10.2 paints its cards on,
// and the ink for type sitting over a photographic scrim. Falls back to the
// Retro off-white when the palette is dark on dark.
const paperOf = (bg, tx) =>
  (lum(bg) > lum(tx) ? (lum(bg) > 0.6 ? bg : '#FBF6EA') : (lum(tx) > 0.6 ? tx : '#FBF6EA'))

// A SCHEMES_OF triple's index for each width.
const DEV_SEAT = { desktop: 0, tablet: 1, mobile: 2 }

// The categories Paperback's layout 2 draws as stages of their own (`vm.pad`, below): each section's session adds its own.
const PAPER2_STAGES = new Set(['bio', 'media', 'video', 'repertoire', 'gallery', 'pricing', 'calendar', 'map', 'form', 'testimonials', 'footer'])
// …and its layout 3 (plans/paperback/layout-3.md, session 0): each section adds its own as it draws its `Paperback<Cat>3`. In the composed
// row the surplus is 0, the row's own side holding it.
const PAPER3_STAGES = new Set(['bio', 'media', 'calendar', 'repertoire', 'gallery', 'pricing', 'map', 'form', 'testimonials'])
// Where the layout-3 gallery's frames stand each sample photograph in its tile (section 6), fitted by scanning the seven against the 1440 and 390 renders: a tile
// narrower than the file crops only its sides. No `FOCUS` row, since the files stand in other layouts; an artist's own photo stays centred, as it was framed.
const P3_GALLERY_POS = '50% 22%'
// …and its form's photograph in the band (section 9), scanned the same way against the 1440 render.
const P3_FORM_POS = '50% 22%'
// …and Midcentury's layout 2 (plans/midcentury/layout-2.md, session 0): each section adds its own as it draws its `Midcentury<Cat>2` (the header, section 1).
const MC2_STAGES = new Set(['header', 'bio', 'media', 'video', 'repertoire', 'gallery', 'pricing', 'calendar', 'map', 'form', 'testimonials', 'footer'])
// …and Headliner's layout 2 (plans/headliner/layout-2.md, session 0): each section adds its own as it draws its `Headliner<Cat>2`. The header
// (section 1) never joins: its foot strip runs to the window's edges, so it bleeds (EncoreSection's `bleed`) and insets its own stages.
const HL2_STAGES = new Set(['bio', 'media', 'video', 'repertoire', 'gallery', 'pricing', 'calendar', 'map', 'form', 'testimonials', 'footer'])
// …and Backline's layout 2 (plans/backline/layout-2.md, session 0): each section adds its own as it draws its `Backline<Cat>2`. The header
// (section 1) never joins: its khaki band and grain run to the window's edges, so it bleeds and insets its own stage.
const BL2_STAGES = new Set(['bio', 'media', 'video', 'repertoire', 'gallery', 'pricing', 'calendar', 'map', 'form', 'testimonials', 'footer'])
// …and Lattice's layout 2 (plans/lattice/layout-2.md, session 0): each section adds its own as it draws its `Lattice<Cat>2`. The header joins in section 1 for its
// bar's fit (`vm.lt2Nav`) and pads nothing here: its foot strip runs to the window's edges, so it bleeds and insets its own stage.
const LT2_STAGES = new Set(['header', 'bio', 'media', 'video', 'repertoire', 'gallery', 'pricing', 'calendar', 'map', 'form', 'testimonials', 'footer'])
// A word in ems as Headliner's layout 2 sets its heads: Anton tracked -0.5 %, with the clamp's `…` and the Greek and Cyrillic letters another face draws at
// their measured widths (`vm.titleWordEms`, and the map's stat values).
const hl2WordEms = (w) => antonEms(w, -0.005) + 0.215 * (w.match(/…/g)?.length ?? 0) + 0.25 * (w.match(/[\u0370-\u052F]/g)?.length ?? 0)
// A stat value's word in ems as the layout-2 travel card of each template sets it, for the trees that fit it to its tile (`vm.mapStatEms`): League Spartan tracked 0.5 %.
// The layout-2 tiles' initials in their face's ems (`vm.quotes[].markEms`), by template: Paperback's Figtree Bold (the '*' row), Midcentury's Space
// Mono at the frames' -2.9 %, Headliner's Anton at its +2 % (section 11 of plans/headliner/layout-2.md), Backline's Archivo Condensed Bold at +5 % (section 11 of its plan), Lattice's Azeret Mono at +5 % (section 11 of its plan).
const TESTI2_MARK_EMS = { '*': (m) => figtreeEms(m, 0), Midcentury: (m) => spaceMonoEms(m, -0.029), Headliner: (m) => antonEms(m, 0.02), Backline: (m) => archivoBlEms(m, 0.05), Lattice: (m) => lt2LabelEms(m) }
const STAT_EMS = { Midcentury: (w) => spartanEms(w) + 0.005 * [...w].length, Headliner: (w) => hl2WordEms(w), Backline: (w) => bl2NameEms(w), Lattice: (w) => lt2WordEms(w) }
// The layout-2 media's left card (section 3): `headliner-bio.jpg`, 428 x 640, in a square, the `object-position` that keeps the hair the frame's
// wider crop starts at. Not a `FOCUS` row (photos.js): layout 3's bio draws the same file and would move with it.
const HL2_FAN_POS = '50% 13%'
// The layout-2 video's five seeded thumbnails (section 4), in list order: the stage's photograph, the street, the singer, the mirror and the guitar.
// Each `object-position` was fitted by scanning the file against the 1440 and 390 frames' own pictures (the x where the box is narrower than the
// file, the y where it is wider); the 768 frame magnifies the same pictures about twice and cuts the faces, so there the y keeps the whole face instead.
const HL2_VIDEO_POS = ['64% 0%', '58% 14%', '50% 15%', '50% 24%', '0% 8%']
// …and Backline's (section 4 of plans/backline/layout-2.md): one crop for the five seeded pictures. The x is the 1440 frame's centred
// cover; the y, which only the wider narrow boxes use, keeps the heads. The avatar's is the square of `backline-bio.jpg` round its two faces.
const BL2_VIDEO_POS = '50% 0%'
const BL2_VIDEO_AVATAR_POS = '50% 18%'
// The layout-2 gallery's second tile (section 6): the guitar in a near-square tile at 1440 stands further left in its file than the `FOCUS` row's 42 %,
// the bio's tall seat. At 768 the tile is a portrait too, and the row fits it.
const HL2_GALLERY_POS = '18% 0%'
// The layout-2 form's left photograph, seeded (section 10): `midcentury-bio.jpg`, 445 x 558, in the frame's 431.36 x 260 box, the
// `object-position` that keeps the head and shoulders the frame's fill shows (208:23705).
const MC2_FORM_FOCUS = '50% 13%'
// A price word in ems as each layout-2 card with a `COPY2.form` row sets its price, for the trees that fit it to half the head row (`vm.formPriceEms`):
// Midcentury's League Spartan in capitals, tracked as the tree sets it, 6 % over the table (the map's stat tiles' allowance). A template with
// no entry (Paperback) sets its price at the frame's size. Headliner's is Anton tracked -0.5 % (`hl2WordEms`, the stat tiles' and the heads').
// Backline's is TT2020 at the heads' tracking (`bl2NameEms`), and Lattice's the wide Archivo at its heads' (`lt2WordEms`).
const FORM2_PRICE_EMS = { Midcentury: (w) => 1.06 * (spartanEms(w.toUpperCase()) + 0.005 * [...w].length), Headliner: (w) => hl2WordEms(w), Backline: (w) => bl2NameEms(w), Lattice: (w) => lt2WordEms(w) }
// The layout-2 form's left photograph, seeded (section 10 of plans/lattice/layout-2.md): `lattice-portrait.jpg` in the frame's 431.36 x 260 box, the `object-position` that keeps
// the hair and the face the frame's fill shows (208:5171). By slot and width, not a `FOCUS` row (photos.js): the same file is the card's square avatar, centred.
const LT2_FORM_FOCUS = '50% 14%'
// The layout-2 footer's fit (section 12): the statement and the name set in League Spartan, each to its widest word. `spartanEms` is read at 1000 px; the
// factor held words of 17 to 27 letters on one line at the three widths (plans/midcentury/layout-2.md, *Settled in section 12*); no smaller one was tried.
const MC2_FOOT_FIT = 1.06
// Headliner's layout-2 footer's (section 12): Anton's table is read at 1000 px, and the desktop canvas sets a fitted word wider than it (0.82 of the frame's
// size): at 1 a 41-letter run of `M` broke onto a second line there; at 1.03 it, a run of `W` and two real Russian words of 24 letters hold one line at
// all three widths. A run of only Ж, Ш and Щ (the fallback face's widest) still breaks inside itself, as the other layout-2 heads' do.
const HL2_FOOT_FIT = 1.03
// A word in ems as each layout-2 footer, *Statement*, sets its statement and its name (each plan's section 12), by template, for the fit to its widest
// word (`vm.footerWordEms`, `vm.footerNameEms`). Paperback's: Bricolage less the frames' -3.5 % tracking, its clamp's `…` as Bricolage sets it, times
// 1.18, layout 1's footer's factor (the layout-2 heads' 1.13 broke a cap-length run of `M` onto a second line at all three widths and of `W` at 768
// and 390; the table is read at 1000 px). Midcentury's: League Spartan in capitals plus its +0.5 % tracking, times MC2_FOOT_FIT.
const FOOT2_EMS = {
  Paperback: (w) => 1.18 * (bricolageEms(w) - 0.035 * [...w].length + 0.157 * (w.match(/…/g)?.length ?? 0)),
  Midcentury: (w) => MC2_FOOT_FIT * (spartanEms(w.toUpperCase()) + 0.005 * [...w].length),
  // Headliner's (plans/headliner/layout-2.md, section 12): Anton tracked -0.5 %, its heads' measure (`hl2WordEms`), times HL2_FOOT_FIT.
  Headliner: (w) => HL2_FOOT_FIT * hl2WordEms(w),
  // Backline's (plans/backline/layout-2.md, section 12): TT2020, monospaced, with the fallback's width for a letter it lacks; its -4.5 % tracking is the slack.
  Backline: bl2NameEms,
  // Lattice's (plans/lattice/layout-2.md, section 12): the wide Archivo at its heads' measure.
  Lattice: lt2WordEms,
}

// The scheme a section of `cat` at design `d` stands on (SCHEMES_OF, data.js), or undefined for the theme's own; `sectionVm`'s
// rule, below. The section's own seat and the ground of the section above it (`vm.seamAbove`) both read it, so the two cannot drift.
function seatScheme(theme, cat, d, page, dev) {
  // A footer with one design reads its seat off the page's row (`page`, the header's design). One with two (`FOOTER_DESIGNS`: Paperback's,
  // whose rows agree, and Midcentury's, whose do not) is seated by its own design, or the picker's *Guest list* on a layout-2 page would
  // draw the cream footer on the *Statement* footer's navy (plans/midcentury/layout-2.md, session 0).
  const seat = (cat === 'footer' && designCount('footer', theme.name) === 1 ? SCHEMES_OF[theme.name]?.[page]?.footer : undefined)
    ?? SCHEMES_OF[theme.name]?.[d]?.[cat]
  return theme.schemes?.[Array.isArray(seat) ? seat[DEV_SEAT[dev]] : seat]
}

// The five sections Paperback's layout 2 opens on a slanted wedge (208:63815, 208:63918, 208:64080, 208:64118, 208:64229 at 1440),
// with the colour each frame paints it: the ground of the section above it in the frame's order (the bio's white over the media, the
// media's lilac over the video, the video's white over the repertoire, the repertoire's pink over the gallery, the gallery's white
// over pricing). A caller that names the section above draws that one's instead (`vm.seamAbove`).
const PAPER2_WEDGE = { media: '#FFFFFF', video: '#9982DE', repertoire: '#FFFFFF', gallery: '#F8158F', pricing: '#FFFFFF' }

// …and the five its layout 3 does (208:20544's foot, 208:5898, 208:19971, 208:20277, 208:20403), the frame's colour at each width: the wave
// field's lilac over the repertoire, the repertoire's indigo over the calendar (768 and 390; in the composed row it has none), the
// repertoire's over the gallery at 1440 and the calendar's lilac under it, the pricing's yellow over the map, and the map's white over the form.
const PAPER3_WEDGE = {
  repertoire: ['#9982DE', '#9982DE', '#9982DE'], calendar: ['#3B308F', '#3B308F', '#3B308F'], gallery: ['#3B308F', '#9982DE', '#9982DE'],
  map: ['#FAED8F', '#FAED8F', '#FAED8F'], form: ['#FFFFFF', '#FFFFFF', '#FFFFFF'],
}

// How far that repertoire rises over the media's foot, as a share of the page: the frame's 88.1 of 1440 (all of it over the composed row's 96), 28.1 of 768 and
// 16.9 of 390, where only the slant does.
const PAPER3_RISE = { desktop: 0.06118, tablet: 0.03659, mobile: 0.04333 }

// The eleven sections Backline's layout 2 opens under a torn edge (plans/backline/layout-2.md, session 0), with the ground each frame tears: the
// section above it in the frame's order. A caller that names the section above draws that one's instead (`vm.seamAbove`). The calendar's
// 1440 frame meets the pricing straight; it is torn there too (user call, 2026-12-22, section 8).
const BL2_TEAR = {
  bio: '#C7C59F', media: '#4C4E29', video: '#363719', repertoire: '#EDEFDA', gallery: '#C7C59F', pricing: '#363719',
  calendar: '#C7C59F', map: '#EDEFDA', form: '#363719', testimonials: '#4C4E29', footer: '#F5F6E8',
}
// …and the kind of paper a ground is (`vm.seamGround`), which picks the torn strip, its fringe and its grain (backlineArt.jsx). Layout 2's
// olive is a quieter paper than layout 1's, so it is a kind of its own.
const BL_GROUND = {
  '#C7C59F': 'khaki', '#363719': 'dark', '#EDEFDA': 'pale', '#F5F6E8': 'cream', '#4C4E29': 'olive', '#EAECD7': 'paper', '#A7A03B': 'moss', '#D2BD21': 'mustard',
}

// One scheme as the flat keys a block reads, for `vm.onScheme`: a node the
// frames stand on another scheme than its section's. `S` is the theme, or the
// theme with one of its `schemes` laid over it, the way sectionVm's head lays
// the section's own.
const flatScheme = ({ palette: [bg, ac, tx], sem: { tagFg, ...sem }, tags }) => ({
  bg, ac, tx, acFg: contrast(ac), ...sem,
  pillBg: sem.activeBg, pillFg: sem.activeFg,
  chips: tags.map((h, i) => ({ bg: h, fg: tagFg?.[i] ?? contrast(h) })),
})

// The page's layout, for the one section that cannot say it itself: the footer
// has a single design, so its own `arch` is always 0. The header is the
// section the setup modal lays the whole page out from, so its design stands
// for the page's. -1 when there is no header (it is locked, so never in the
// editor; only a preview that renders a lone section).
export const pageDesignOf = (sections, themeName) => {
  const h = sections.find((x) => x.cat === 'header')
  if (!h) return -1
  const n = designCount('header', themeName) || 1
  return ((h.arch % n) + n) % n
}

export function sectionVm({ themeIdx, cat, arch, c = {}, artistName, identity = {}, tiers = [], email = '', Z, mob, live = false, embeds = true, navSections = [], column = false, realMap = false, today, page = -1, above = '', aboveArch, below = '', belowArch, clamp = true, pageW, secNo }) {
  const theme = THEMES[themeIdx]
  // A video has a frame at layouts 2 and 4 alone (plans/video.md, call 1) and
  // the calendar none at layout 3: `designOf` folds a hole onto a design that
  // exists, so a stored `arch` in one still renders.
  const d = designOf(cat, arch, theme.name)
  c = legacyContent(cat, c)
  // The name as typed, for a seed composed from it that the panel and the canvas click resolve too (`fieldSeed`).
  const typedName = artistName
  // The character caps (plans/char-limits.md): copy typed under another
  // layout's cap is shortened here, before anything below reads it, and keeps
  // its full text in the section's `c`. Inert within the caps, so seeds are
  // never touched. `clamp: false` is the harness's, for measuring past a cap.
  if (clamp) {
    c = clampContent(cat, c, theme.name, d)
    ;({ identity, artistName } = clampIdentity(cat, identity, artistName, theme.name, d))
  }
  // The section's own scheme (SCHEMES_OF, data.js), laid over the theme before
  // any colour is read, so everything derived below — `muted`, `paper`, the
  // pill pair, `legible()`, the chip seats, the `sem` keys — is the section's
  // ground's and not the page's. `T` is the theme everywhere else. A seat may
  // be a [desktop, tablet, mobile] triple where the frames move the section
  // between widths; every caller's `Z` names its width, the thumbnails and
  // modal cards the desktop. The footer has one design, so its own `d` is
  // always 0: its seat is read off the page's design (`page`, the header's)
  // where that page's row names a footer, and off row 0 otherwise — so a
  // page row's `footer: 1` would stand it on Scheme 1, not fall through.
  // Callers that pass no `page` (the layout picker, the modal's cards, the
  // harness without `&page=`) read row 0.
  const scheme = seatScheme(theme, cat, d, page, Z.dev)
  const T = scheme ? { ...theme, ...scheme } : theme
  const [bg, ac, tx] = T.palette
  const acFg = contrast(ac)
  const cased = (t) => caseText(t, T.casing)
  const cv = (k, fb) => (c[k] !== undefined ? c[k] : fb)

  // §10.2 sets several labels in a palette hue rather than the text colour.
  // That reads only while the hue separates from the background — in a palette
  // whose background IS that hue's neighbour it must fall back to the text.
  const legible = (h) => (Math.abs(lum(h) - lum(bg)) > 0.22 ? h : tx)

  const vm = {
    // colours
    bg, ac, tx, acFg,
    muted: rgba(tx, 0.64),
    line: rgba(tx, 0.16),
    line2: rgba(tx, 0.40),
    soft: rgba(tx, 0.08),
    soft2: rgba(tx, 0.18),
    ac55: rgba(ac, 0.55),
    acFg12: rgba(acFg, 0.12),
    acFg20: rgba(acFg, 0.20),
    acFg25: rgba(acFg, 0.25),
    acFg80: rgba(acFg, 0.80),
    // Opaque tonal shift of the background — the torn paper edges sit across a
    // section boundary, so they cannot be a translucent overlay.
    edge: mix(bg, tx, 0.13),
    // The lightest colour in the palette, for type that always sits over the
    // dark scrim of a photographic hero. Falls back to the Retro off-white when
    // the palette is dark on dark.
    paper: paperOf(bg, tx),
    // Type on a `paper` surface must never be `tx`: in a palette where the text
    // colour IS the lightest colour that renders invisible.
    paperFg: contrast(paperOf(bg, tx)),
    paperLine: rgba(contrast(paperOf(bg, tx)), 0.5),
    // The palette's darkest hue, for the panels §10.2 paints near-black
    // (the media player card, the events map band).
    deep: T.tags.reduce((d, h) => (lum(h) < lum(d) ? h : d), T.tags[0]),
    deepFg: contrast(T.tags.reduce((d, h) => (lum(h) < lum(d) ? h : d), T.tags[0])),
    deepFg25: rgba(contrast(T.tags.reduce((d, h) => (lum(h) < lum(d) ? h : d), T.tags[0])), 0.25),
    // §10.2 stands the events map on a lifted charcoal rather than the page
    // background, so its full-bleed checkerboard bands and cream type read.
    // Not `deep` itself — Retro's darkest hue is #111 and the reference ground
    // sits a little above black.
    mapBg: mix(T.tags.reduce((d, h) => (lum(h) < lum(d) ? h : d), T.tags[0]), paperOf(bg, tx), 0.11),
    mapFg: paperOf(bg, tx),

    // theme typography
    // Backline's 768 and 390 masters set the typewriter face 0.0635em higher in its line than the 1440 one (JP-177), a second face
    // with those metrics (`displayNarrow`, no other theme's). Layouts 1 and 2 (plans/backline/layout-2.md, session 0): the placeholder cards have no frames.
    // Layout 2's header, bio, media, video, repertoire, gallery, pricing, calendar, map, form, testimonials and footer are out: their 768 and 390 frames seat the typewriter lines as the 1440 one does (measured, sections 1 to 12). Layout 1's footer (design 0) keeps the narrow face.
    display: T.displayNarrow && Z.dev !== 'desktop' && (d === 0 || (d === 1 && cat !== 'header' && cat !== 'bio' && cat !== 'media' && cat !== 'video' && cat !== 'repertoire' && cat !== 'gallery' && cat !== 'pricing' && cat !== 'calendar' && cat !== 'map' && cat !== 'form' && cat !== 'testimonials' && cat !== 'footer')) ? T.displayNarrow : T.display, label: T.label, body: T.body, dls: T.dls,
    // A stand-in display face's glyphs against the frame's (`faced` in
    // EncoreSection); 1, the identity, wherever the theme states none.
    faceK: T.faceK ?? 1,
    // Its distress mask, `{ image, size }` (`distressed` in EncoreSection);
    // undefined wherever the theme states none, so the helper is the identity.
    distress: T.distress,
    // Figma's `font/ui`, the face `Label/XS` names. A theme with none falls
    // back to its body face.
    ui: T.ui ?? T.body,
    // Space Mono, the frames' typewriter face; Retro and Pop name it.
    mono: T.mono ?? T.body,
    // The handwritten face of the notes (Paperback's Caveat); a theme with none falls back to
    // its body face, so read it behind `s.paperback`.
    script: T.script ?? T.body,
    // Headliner's serif (Fraunces Light through the `Fraunces Headliner` alias): the hero tagline, the bio lead, the
    // pricing blurbs, the calendar's foot and the footer tagline. A theme with none falls back to its body face.
    serif: T.serif ?? T.body,
    radius: T.radius, radiusSm: T.radiusSm, btnR: T.btnR, bw: T.bw,
    // `radius/chip`. Retro's token is 8, which its branches write as a literal.
    radiusChip: T.radiusChip ?? '8px',

    // A designed template's semantic colours beyond its three-colour palette
    // (THEMES[].sem, Lime's Scheme 1). They are undefined under every theme
    // with no `sem` — Retro writes its equivalents as literals — so read them
    // behind `s.lime`, never as a shared value.
    box1: T.sem?.box1, box2: T.sem?.box2, box3: T.sem?.box3, glow: T.sem?.glow,
    activeBg: T.sem?.activeBg, activeFg: T.sem?.activeFg,
    inactiveBg: T.sem?.inactiveBg, inactiveFg: T.sem?.inactiveFg, inactiveLine: T.sem?.inactiveLine,
    stroke1: T.sem?.stroke1, stroke2: T.sem?.stroke2, hl: T.sem?.hl,
    // `sem/text/3`, the scheme's third ink. Pop's frames set their body copy
    // and every second ink in it — black on white, lime, teal and yellow,
    // white on the rest — where `tx` (`text/2`) is violet; no other theme's
    // `sem` carries it, so it is undefined there (plans/pop/layout-1.md, trap 4).
    text3: T.sem?.text3,
    // `sem/text/1`, the scheme's first ink. Headliner's maroon and ink grounds set it amber where `text/2`
    // (`tx`) is cream; no other theme's `sem` carries it, so it is undefined there (read behind `s.headliner`).
    text1: T.sem?.text1,
    // The page's own ground, whatever scheme the section is seated on: a
    // section whose frames stand a card on another scheme is seated on the
    // card's, and the root paints this round it.
    pageBg: theme.pageGround ?? theme.palette[0],
    // Every scheme of a theme that carries `schemes`, flat and keyed by number
    // (1 is the theme's own), for a node nested on another scheme than its
    // section: `s.onScheme[4].bg`. Undefined under every other theme.
    onScheme: theme.schemes && Object.fromEntries([[1, flatScheme(theme)],
      ...Object.entries(theme.schemes).map(([n, S]) => [n, flatScheme({ ...theme, ...S })])]),

    // device sizing — and over it a designed template's own ramp, if it has one
    ...Z, ...THEME_RAMP[T.name]?.[Z.dev], mob: !!mob,
    // A section standing in one of layout 3's page columns (`pageRows`). The
    // row around it carries the page gutter, so the section keeps its vertical
    // padding and drops its horizontal one — and with it the surplus, which the
    // row's gutter already holds in the published tab.
    ...(column ? { padX: '0px', surplus: '0px', pad: `${Z.padY} 0px` } : null),
    contentW: contentWidth(Z.dev, column, T.name),

    // True only in the published tab. The editor canvas is a picture of a
    // website, not a website (§12.7), so every control EncoreSection draws is
    // a static span there. This is the one flag a control may branch on to
    // become real. Fifteen things read it: Repertoire's search, chips and
    // pager, and in layout 4 the A–Z rail that jumps the page to a letter's
    // group; the header's navigation — its links, its Book Now and Listen, and
    // the burger menu the narrow frames collapse to; the bio's own Listen,
    // which its layout 4 sets in the overlay card's meta row; the media player's
    // transport; the gallery's strip and arrows; the events map's pager and
    // pin/row pairing; the pricing cards' filter chips and their Book pill; the
    // booking calendar's month arrows, its day picking and its foot pill; the
    // enquiry form's boxes, its event-type chips and its submit; the
    // testimonials carousel's arrows, layout 2's rail of tiles and layout 4's
    // pair of arrow discs, which all page the same review; the footer's link
    // columns and its Book
    // pill; and the four sets of outbound links (Soundcloud, the gallery's
    // socials, the gigs' tickets, the footer's web-address rows).
    live: !!live,
    // Where a sticky box (the repertoire's A–Z rail, the form's layout-2 card) stops under the pinned bar: `PinnedNav` sets
    // `--pin-top` on the page's wrapper, the bar's height and a gap in this page's own px. The canvas has no bar to clear.
    stickTop: live ? 'var(--pin-top, 0px)' : 0,
    // Whether the document this renders into can play a YouTube embed: one
    // with an http(s) origin, which sends the Referer YouTube requires.
    // PublishedPage reads it off its window; a published tab opened on
    // about:blank (a file:// builder, or a host without published.html) and a
    // file:// Preview cannot, and YouTube answers the iframe with Error 153 —
    // no `origin` or `widget_referrer` parameter stands in for it (checked
    // 2026-10-28). The video's layout 2 then links each row out to YouTube instead.
    videoEmbeds: embeds !== false,

    // The section's own id on the published page, so a nav link can scroll to
    // it. Live-gated where it is applied, not here: the editor document renders
    // a dozen header previews at once through LayoutPicker and HeaderChoices,
    // and they would all claim id="header".
    anchor: cat,

    // The focus ring's colour where a box's own ink is too faint for it (data.js).
    focusRing: FOCUS_RING[theme.name]?.[cat]?.[d],
    // design selector
    v0: d === 0, v1: d === 1, v2: d === 2, v3: d === 3, v4: d === 4, v5: d === 5,

    // §10.2 — the layouts are shared by every template, but the Figma page's
    // decorative treatment (grain, torn edges, checkerboard, hard offset
    // shadows, rotated cards) is Retro's alone. Lime, Grunge, Editorial and
    // Pop each draw a decoration of their own behind `lime`, `grunge`,
    // `editorial` and `pop` below, at all four layouts.
    retro: T.name === 'Retro',
    // Lime's four layout pages are Retro's components in its own variable
    // mode, so its decoration — arc seams, glows, the arch portrait — goes
    // inside the same shared branches, behind this flag. It composes with
    // `retro` rather than replacing it: what Retro and Lime both draw is
    // gated `(s.retro || s.lime)`, what Lime alone draws is `s.lime`.
    lime: T.name === 'Lime',
    // What every designed template's frame draws alike — the full-bleed hero,
    // the map raster — is gated on this rather than on a list of names. Every
    // template is designed since Pop's layout-1 pass, so it is true for all
    // five; TagChips' undesigned chip went with the flat family. A site only
    // some of them share stays a named pair, widened per site from the frame.
    designed: T.name === 'Retro' || T.name === 'Lime' || T.name === 'Grunge' || T.name === 'Editorial' || T.name === 'Pop' || T.name === 'Lattice' || T.name === 'Paperback' || T.name === 'Headliner' || T.name === 'Backline' || T.name === 'Midcentury',
    // Grunge's four layout pages are the same components in a third mode,
    // Static Youth, so its decoration — at layout 1 torn black seams round its
    // textured bands, grain and the red seal, at layouts 2, 3 and 4 rings where
    // Lime glows, and at layout 4 torn seams again where Lime draws arcs — goes
    // behind this flag in the shared branches, the way Lime's does. A value two templates share is written as
    // the pair: `(s.retro || s.grunge)` for grain and torn edges,
    // `(s.lime || s.grunge)` for the `sem` reads and the capsule nav.
    grunge: T.name === 'Grunge',
    // Editorial's four layout pages are the same components in a fourth mode,
    // Sienna Vale, so what only Editorial draws goes behind this flag, the way
    // Lime's and Grunge's does.
    editorial: T.name === 'Editorial',
    // Pop's four layout pages are the fifth variant of the same component sets —
    // Lime's tree in every section but layout 1's media player, which is
    // Retro's body dressed — so what only Pop draws goes behind this flag
    // (plans/pop/layout-1.md, decision 3). Each block was widened per site to
    // the pair `(s.limeTree || s.pop)` as its session fitted it, and the pairs
    // folded into `limeTree` once the family closed (plans/pop/layout-4.md,
    // decision 2).
    pop: T.name === 'Pop',
    // Lattice's layout-1 page (plans/lattice/layout-1.md) widens no Lime block: each of its
    // eleven sections is a `Lattice*` tree of its own, standing on `lattice` (and the branch's
    // own `v0` / `limeTree`, per site) after the shared section's hooks and seam. What only Lattice draws — the dot field,
    // bracket corners, the dotted art, the square chips — goes behind this flag.
    lattice: T.name === 'Lattice',
    // Paperback's layout-1 page is the same component trees in a seventh mode
    // (plans/paperback/layout-1.md): a Lime block widened to `limeTree` stands for it until a
    // section gets a tree of its own, and what only Paperback draws — the tilted keyline cards,
    // the tape, the sparkles and squiggles, the script notes, the doodle discs — goes behind this
    // flag, widened per site. Lattice's rule: every section has its own `Paperback*` tree.
    paperback: T.name === 'Paperback',
    // Headliner's layout-1 page (plans/headliner/layout-1.md) is the same component trees in an eighth mode, and the
    // brutalist one: square corners, 1 px hairlines, full-bleed bands, Anton display, a Fraunces Light serif and Inter
    // Tight. Lattice's and Paperback's rule: every section gets its own `Headliner*` tree, standing on this flag after the
    // section's hooks and seam. Until a section has one, `limeTree` (widened to Headliner, as Paperback's was in its
    // foundation commit) stands the Lime block in Headliner's tokens: without it a layout-1 media falls through to Pop's
    // branch and reads `S3.activeBg` of null.
    headliner: T.name === 'Headliner',
    // Backline's layout-1 page (plans/backline/layout-1.md) is the ninth mode, and the torn-paper scrapbook: paper and
    // olive bands with torn seams and grain, tilted taped notched cards, TT2020 typewriter display and Archivo Condensed
    // labels. Lattice's, Paperback's and Headliner's rule: every section gets its own `Backline*` tree, standing on this
    // flag after the section's hooks and seam (the hookless hero, bio and footer at the head). Until a section has one,
    // `limeTree` (widened to Backline in this foundation commit, as Headliner's was) stands the Lime block in Backline's
    // tokens, or a layout-1 media falls through to Pop's branch and reads `S3.activeBg` of null.
    backline: T.name === 'Backline',
    // Midcentury's layout-1 page (plans/midcentury/layout-1.md) is the tenth mode: mid-century modern, a cream page of hairlined
    // cells with two navy bands, flat geometric art in five colours, League Spartan display and Space Mono labels (Italic for the
    // labels). The rule of the four before it: every section gets its own `Midcentury*` tree, standing on this flag after the
    // section's hooks and seam (the hookless hero, bio and footer at the head). Until a section has one, `limeTree` (widened to
    // Midcentury in this foundation commit, as Backline's was) stands the Lime block in Midcentury's tokens.
    midcentury: T.name === 'Midcentury',
    // The templates whose pages are Lime's component trees — the four that widen
    // its blocks, and Lattice, whose own trees stand on the same gate — so a Lime block a twin's frame shares is gated on this rather
    // than on a name at every site. Widened per site, from the frame, as each
    // block was fitted (plans/editorial/layout-1.md, decision 2; Pop's pair
    // folded in its layout-4 sweep) — every Lime block at all four layouts; a
    // site the others do not share keeps `(s.lime || s.grunge)`, and one is
    // left (layout 2's gallery caption). Pop's layout-1 media steps out of it
    // (`&& !s.pop`), being Retro's body dressed.
    limeTree: T.name === 'Lime' || T.name === 'Grunge' || T.name === 'Editorial' || T.name === 'Pop' || T.name === 'Lattice' || T.name === 'Paperback' || T.name === 'Headliner' || T.name === 'Backline' || T.name === 'Midcentury',
    // Lime layout 3's footer (964:68684 · 984:10769 · 984:10800) stands on
    // Scheme 2's `sem/bg`, the olive `box1`, where layout 1's is the page
    // ground; its seal's disc and the Book pill's label and disc follow, each
    // bound to the same `sem/bg`. `page` is the header's design. Grunge's
    // (964:68716 · 984:13929 · 984:13960, JP-067) does too, on `#171716`:
    // Scheme 2's `sem/bg` has no vm key there (`T.sem.box1` is `#1A1A1A`),
    // hence the literal, the gallery sheet's and `grungeBand`'s. Editorial's
    // seat is SCHEMES_OF's page row, which reseats the whole section instead.
    footerBand: cat === 'footer' && page === 2
      ? (T.name === 'Lime' ? T.sem?.box1 : T.name === 'Grunge' ? '#171716' : undefined)
      : undefined,
    // Whether the section beside it on the page is a video (`above` and `below`
    // are the neighbours' categories, passed by the two callers that hold the
    // page's array). Layout 4's media and gallery draw their seam against the
    // band between them only while it stands there; a page whose video was
    // deleted keeps the seams fitted without one (plans/video.md, session 3).
    videoAbove: above === 'video', videoBelow: below === 'video',
    // …and whether the section above a video is the media player, whose band
    // Grunge's 390 video continues into a torn head (977:16056, plans/video.md,
    // session 5).
    mediaAbove: above === 'media',
  }
  // Paperback's layout-2 seams (plans/paperback/layout-2.md, call 4, user call, 2026-12-14): five sections open on a slanted wedge in
  // the colour of the section above. The canvas and `PublishedPage` pass that section's `arch` beside its category (`aboveArch`), and its
  // ground is its own seat's (`seatScheme`), so a moved section, or a neighbour on another layout, draws its real neighbour's colour,
  // and a wedge in the section's own ground, which would not show, is not drawn (null). A caller that names no neighbour (the layout
  // picker, the modal's cards, the harness without `&above=<cat>:<arch>`) gets the frame's colour (`PAPER2_WEDGE`).
  // Under its layout-3 form neither slants: the form ends in a photograph, straight, and a wedge of the ink behind it would stand as a black band
  // (user call, the layout-3 sweep, 2026-12-31).
  const underForm3 = above === 'form' && aboveArch !== undefined && designOf(above, aboveArch, theme.name) === 2
  if (theme.name === 'Paperback' && d === 1 && PAPER2_WEDGE[cat]) {
    const g = above && aboveArch !== undefined
      ? (seatScheme(theme, above, designOf(above, aboveArch, theme.name), page, Z.dev) ?? theme).palette[0]
      : PAPER2_WEDGE[cat]
    vm.seamAbove = g.toUpperCase() === bg.toUpperCase() || underForm3 ? null : g
    // The gallery's wedge carries the foot of the repertoire's blob (section 6), which is the repertoire's: drawn under the layout-2
    // repertoire, or where no caller names the neighbour (the frame's), never under another section's wedge.
    if (cat === 'gallery') {
      vm.blobAbove = !!vm.seamAbove && (above && aboveArch !== undefined ? above === 'repertoire' && designOf(above, aboveArch, theme.name) === 1 : true)
    }
  }
  // …and its layout-3 seams (plans/paperback/layout-3.md, session 0), the same rule, on the neighbour the page draws (`drawnAbove`). A section
  // in the composed row stands on the row's own ground and opens on none.
  if (theme.name === 'Paperback' && d === 2 && PAPER3_WEDGE[cat]) {
    const g = above && aboveArch !== undefined
      ? (seatScheme(theme, above, designOf(above, aboveArch, theme.name), page, Z.dev) ?? theme).palette[0]
      : PAPER3_WEDGE[cat][DEV_SEAT[Z.dev]]
    vm.seamAbove = column || g.toUpperCase() === bg.toUpperCase() || underForm3 ? null : g
    // The repertoire (section 5) does not redraw the page's wave in its slant: it rises over the foot of the section that draws it (`PAPER3_RISE`), its
    // ground cut to the slant, so the neighbour's own wave shows through. Over the media at every width, and over the bio at desktop, which can be the
    // composed row's last; the bio's narrow foot is too short to cover. Anything else is met with the plain wedge.
    if (cat === 'repertoire' && !column && above && designOf(above, aboveArch ?? -1, theme.name) === 2
      && (above === 'media' || (above === 'bio' && Z.dev === 'desktop'))) {
      vm.seamAbove = null
      vm.seamRise = `calc((100% - 2 * ${Z.surplus ?? '0px'}) * ${-PAPER3_RISE[Z.dev]})`
    }
    // Over the footer, the same indigo with no slant to run on into, its blob would end in a flat cut, so it is left out (user call, 2026-12-31).
    // Another section of that indigo (layout 1's map, layout 2's pricing) is the same, where the caller names its layout (`belowArch`).
    if (cat === 'repertoire') {
      vm.blobOff = below === 'footer' || (!!below && belowArch !== undefined
        && (seatScheme(theme, below, designOf(below, belowArch, theme.name), page, Z.dev) ?? theme).palette[0].toUpperCase() === bg.toUpperCase())
    }
    // …and at 768 and 390 its blob runs on through the slant of the section below, whichever that is (user call, 2026-12-29), so that section draws the piece.
    vm.blobAbove = !!vm.seamAbove && Z.dev !== 'desktop'
      && (above && aboveArch !== undefined ? above === 'repertoire' && designOf(above, aboveArch, theme.name) === 2 : cat === 'calendar')
  }
  // Backline's layout-2 seams (plans/backline/layout-2.md, session 0), the same rule: every section but the header opens under a torn edge in
  // the ground of the section above. `seamGround` is that ground's kind (`BL_GROUND`), for the strip, fringe and grain.
  if (theme.name === 'Backline' && d === 1 && BL2_TEAR[cat]) {
    const named = above && aboveArch !== undefined
    const nd = named ? designOf(above, aboveArch, theme.name) : 1
    const g = (named ? (seatScheme(theme, above, nd, page, Z.dev) ?? theme).palette[0] : BL2_TEAR[cat]).toUpperCase()
    // The narrow media opens on the olive its frames draw inside the dark seat (section 3), so there it is the olive a neighbour is told from.
    const own = cat === 'media' && Z.dev !== 'desktop' ? '#4C4E29' : bg.toUpperCase()
    vm.seamAbove = g === own ? null : g
    vm.seamGround = g === '#4C4E29' && nd === 1 ? 'olive2' : BL_GROUND[g]
  }
  // Pop's layout-1 sections stand on their own frames' insets too (JP-116, user
  // call, 2026-10-08, JP-094's shape at layout 1, reversing the fit's
  // "inherited, not Pop's" in each section). The page frames (964:58623 ·
  // 986:52418 · 986:52431) stack their sections with no spacing and each states
  // its own top and foot, where `padY` gave 80 / 56 / 44 at both ends: the
  // tester's +82 / +86 / +42 at 1440 were two of those standing in for the
  // frames' 56s, and the map's −28 / −55 its own 126 / 156 — padding, not the
  // Bebas head or the missing pager, which shorten the map and move no seam.
  // [top, foot] at 1440, 768 and 390, desktop × 0.82 rounded to 0.1. The
  // gallery's root pads 0 in the frames, so its row is its inner frames'
  // content inset; the footer is one component on all four of Pop's pages, 56
  // down to its first line at every width, and `null` keeps its foot `padY`,
  // which its small print takes back. The header bleeds, and the
  // testimonials' band places its card off the root's edges in-block (`pad()`),
  // so neither has a row. Lime's, Grunge's and Editorial's layout-1 frames part
  // from Pop's in the media, the calendar, the form and the narrow map, and
  // their bands bleed off `padY` at both ends, so they keep it.
  if (d === 0 && T.name === 'Pop') {
    const inset = {
      bio: [[56, 56], [60, 60], [24, 40]],
      media: [[56, 56], [30, 30], [10, 10]],
      gallery: [[56, 56], [30, 30], [20, 30]],
      repertoire: [[96, 96], [60, 60], [40, 40]],
      map: [[126, 156], [60, 60], [30, 10]],
      pricing: [[100, 100], [60, 60], [24, 40]],
      calendar: [[100, 100], [100, 50], [60, 40]],
      form: [[120, 120], [30, 60], [30, 30]],
      footer: [[56, null], [56, null], [56, null]],
    }[cat]?.[DEV_SEAT[Z.dev]]
    const z = (v) => (v == null ? vm.padY : `${Z.dev === 'desktop' ? Math.round(v * 0.82 * 10) / 10 : v}px`)
    if (inset) vm.pad = `${z(inset[0])} ${vm.padX} ${z(inset[1])}`
  }
  // Lattice's layout-1 bio stands on its frames' own insets (1:386 · 1:9019 · 1:9991):
  // 56 top and foot at every width (x 0.82 on desktop, 45.92), and the content 48.96 x
  // 0.82 = 40.15 in at 1440, 26.11 at 768 and 24 at 390, where `padX` is 45.92 / 30 / 10.
  // The surplus is the published tab's, as the hero's.
  if (d === 0 && cat === 'bio' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '45.92px' : '56px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // Paperback's layout-1 bio (1:2397 · 1:11004 · 1:12191) is a stage of its own (PaperbackBio): it carries the
  // frames' vertical insets in cqw and the horizontal ones as its columns' own seats, so the root pads only the
  // published tab's surplus.
  if (d === 0 && (cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'calendar' || cat === 'form' || cat === 'testimonials' || cat === 'footer') && T.name === 'Paperback') vm.pad = `0px ${vm.surplus}`
  // Headliner's layout-1 bio (1:4627 · 1:15396 · 1:16446) is a stage of its own (HeadlinerBio), Paperback's shape: it carries the
  // frames' insets in cqw, so the root pads only the published tab's surplus. The media (1:4650 · 1:15421 · 1:16471) joined it in section 3;
  // the gallery (1:4766 · 1:15538 · 1:16587) in section 4, the repertoire (1:4830 · 1:15602 · 1:16651) in section 5, the map (1:4955 · 1:15726 · 1:16776) in section 6, the pricing (1:5067 · 1:15838 · 1:16888) in section 7, the calendar (1:5205 · 1:15976 · 1:17026) in section 8, the form (1:5385 · 1:16159 · 1:17207) in section 9, the testimonials (1:5460 · 1:16233 · 1:17282) in section 10, the footer (1:5480 · 1:16253 · 1:17302) in section 11.
  if (d === 0 && (cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'calendar' || cat === 'form' || cat === 'testimonials' || cat === 'footer') && T.name === 'Headliner') vm.pad = `0px ${vm.surplus}`
  // Backline's layout-1 bio (1:5665 · 1:17466 · 1:18797) is a stage of its own (BacklineBio), the hero's shape: the frames' insets in cqw, so the root pads only the published tab's surplus.
  // The media (1:5736 · 1:17534 · 1:18870) joined it in section 3, the gallery (1:5934 · 1:17730 · 1:19066) in section 4, the repertoire (1:6031 · 1:17818 · 1:19154) in section 5, the map (1:6137 · 1:17928 · 1:19264) in section 6,
  // the pricing (1:6322 · 1:18100 · 1:19431) in section 7, the calendar (1:6558 · 1:18328 · 1:19659) in section 8, the form (1:6725 · 1:18496 · 1:19825) in section 9, the testimonials (1:6810 · 1:18582 · 1:19912) in section 10 and the footer (1:6867 · 1:18639 · 1:19969) in section 11.
  if (d === 0 && (cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'calendar' || cat === 'form' || cat === 'testimonials' || cat === 'footer') && T.name === 'Backline') vm.pad = `0px ${vm.surplus}`
  // Midcentury's layout-1 bio (208:35813 · 208:39693 · 208:41807) is a stage of its own (MidcenturyBio), the hero's: its root is the stage, padded
  // by the published tab's surplus itself (`content-box`), so the section's wrapper pads nothing. The media (208:35847 · 208:39726 · 208:41840)
  // joined it in section 3, the gallery (208:35970 · 208:39850 · 208:41964) in section 4, the repertoire in section 5 and the map
  // (208:36167 · 208:40051 · 208:42166) in section 6, the pricing (208:36282 · 208:40167 · 208:42282) in section 7 and the calendar
  // (208:36416 · 208:40304 · 208:42419) in section 8, the form (208:36578 · 208:40443 · 208:42551) in section 9 and the testimonials
  // (208:36656 · 208:40519 · 208:42631) in section 10 and the footer (208:36681 · 208:40544 · 208:42651) in section 11.
  // Paperback's layout-2 sections (208:63530 · 208:8360 · 208:12408; plans/paperback/layout-2.md) are stages of their own
  // (`Paperback<Cat>2`), layout 1's shape: the frames' insets in cqw, so the root pads only the published tab's surplus. A section
  // joins `PAPER2_STAGES` in the session that draws it; the footer's design 1 (*Statement*) joined in section 12.
  if (d === 1 && T.name === 'Paperback' && PAPER2_STAGES.has(cat)) vm.pad = `0px ${vm.surplus}`
  if (d === 2 && T.name === 'Paperback' && PAPER3_STAGES.has(cat)) vm.pad = `0px ${vm.surplus}`
  // One of them standing in the composed row's columns, which its tree draws at the column's width and on the row's ground. The left column's
  // insets are the frame's, 96 over its first section, 36 between two and 96 under the last: `above` is the section drawn above, so another bio or
  // media on layout 3 there is this column's too.
  vm.inColumn = !!column && d === 2 && T.name === 'Paperback' && PAPER3_STAGES.has(cat)
  if (vm.inColumn && cat === 'calendar') {
    // The right cell: the row's cell owns the rest of its 169 (`columnSplit`'s `lead`, `arrangeRows`), and the foot is the row's 96 and 40 more
    // (section 5), so the stuck card lets go before the repertoire's slant, which stands 88 over the row's end, reaches its shadow.
    vm.columnTop = columnSplit(T.name).inset
    vm.columnFoot = 136
    // A link lands the cell where it sticks (`arrangeRows`' `stickTop`), its heading 24 under the pinned bar at once and not 72 (user call, the sweep, 2026-12-31).
    if (live) vm.landTop = `calc(var(--pin-top, 0px) - var(--pin-h, 0px) - ${columnLift(T.name)})`
  } else if (cat === 'calendar' && d === 2 && T.name === 'Paperback') {
    // Alone at desktop its wave runs on from this page's header where that stands above it (900 tall), else from the wave's own head.
    vm.waveTop = above === 'header' && page === 2 ? 900 : 0
  } else if (vm.inColumn) {
    vm.columnTop = (above === 'bio' || above === 'media') && designOf(above, aboveArch ?? -1, T.name) === 2 ? 36 : 96
    // The left column is an unbroken run of these two, and the list may hold the repertoire between its last and the calendar (`pageRows`),
    // so the last is the one no bio or media follows, not the one the calendar does. No `below` (the harness, a thumbnail) is the frame's bio.
    vm.columnFoot = below && below !== 'bio' && below !== 'media' ? 96 : 0
  }
  // Midcentury's layout-2 sections (208:22858 · 208:3419 · 208:6449; plans/midcentury/layout-2.md) are stages of their own (`Midcentury<Cat>2`),
  // layout 1's shape: the root is the stage and pads the surplus itself, so the wrapper pads nothing. A section joins `MC2_STAGES` in its session.
  if (d === 1 && T.name === 'Midcentury' && MC2_STAGES.has(cat)) vm.pad = '0px'
  // Headliner's layout-2 sections (208:11468 · 208:18858 · 208:23840; plans/headliner/layout-2.md) are stages of their own (`Headliner<Cat>2`),
  // layout 1's shape: the root is the size container and does not pad the surplus itself, so the wrapper does, as layout 1's arm above. A section joins
  // `HL2_STAGES` in its session.
  if (d === 1 && T.name === 'Headliner' && HL2_STAGES.has(cat)) vm.pad = `0px ${vm.surplus}`
  // Backline's layout-2 sections (208:50595 · 208:49536 · 208:57764; plans/backline/layout-2.md) are stages of their own (`Backline<Cat>2`), layout 1's
  // shape: the root is the size container and the wrapper pads the published tab's surplus. A section joins `BL2_STAGES` in its session.
  if (d === 1 && T.name === 'Backline' && BL2_STAGES.has(cat)) vm.pad = `0px ${vm.surplus}`
  // Lattice's layout-2 sections (208:4346 · 208:9434 · 208:13368; plans/lattice/layout-2.md) are stages of their own (`Lattice<Cat>2`), the same shape. A section
  // joins `LT2_STAGES` in its session; the header bleeds.
  if (d === 1 && T.name === 'Lattice' && cat !== 'header' && LT2_STAGES.has(cat)) vm.pad = `0px ${vm.surplus}`
  if (d === 0 && (cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'calendar' || cat === 'form' || cat === 'testimonials' || cat === 'footer') && T.name === 'Midcentury') vm.pad = '0px'
  // …and the media's (1:419 · 1:9052 · 1:10024): 129.43 top and foot at 1440 (x 0.82, 106.13), 77 at 768
  // and 58 at 390, the same content insets. The 390 master's eyebrow sits 40 under the top (an import
  // artefact), which `LatticeMedia` adds with the eyebrow itself (JP-242).
  if (d === 0 && cat === 'media' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '106.13px' : Z.dev === 'tablet' ? '77px' : '58px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // …and the gallery's (1:588 · 1:9221 · 1:10193): 96 top and foot at 1440 (x 0.82, 78.72), 77 at 768 and
  // 58 at 390, the same content insets. The numbered eyebrow (JP-243) is the left column's head; emptied, its
  // seat is kept at desktop (the columns are 731.09 tall in the frame) and gone narrow.
  if (d === 0 && cat === 'gallery' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '78.72px' : Z.dev === 'tablet' ? '77px' : '58px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // …and the repertoire's (1:673 · 1:9306 · 1:10278): 138.54 top and foot at 1440 (x 0.82, 113.6), 116.77 at
  // 768 and 58 at 390, the same content insets. The content starts at the numbered eyebrow (JP-243), 28 over
  // the heading; emptied, the section is 42 shorter. With one page of songs the pager's 78 is not held either.
  if (d === 0 && cat === 'repertoire' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '113.6px' : Z.dev === 'tablet' ? '116.77px' : '58px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // …and the map's (1:796 · 1:9429 · 1:10401): 131.45 top and foot at 1440 (x 0.82, 107.79), 77 at 768 and
  // 58 at 390, the same content insets. The content starts at the numbered eyebrow (JP-243), 32 over the head
  // row; emptied, the section is 46 shorter (38 on desktop).
  if (d === 0 && cat === 'map' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '107.79px' : Z.dev === 'tablet' ? '77px' : '58px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // …and the pricing's (1:915 · 1:9547 · 1:10518): 96 top and foot at 1440 (x 0.82, 78.72), 77 at 768 and
  // 58 at 390, the same content insets. The content starts at the numbered eyebrow (JP-243), 28 over the
  // heading; emptied, the section is 42 shorter (35 on desktop).
  if (d === 0 && cat === 'pricing' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '78.72px' : Z.dev === 'tablet' ? '77px' : '58px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // …and the calendar's (1:1039 · 1:9670 · 1:10640): 96 top and foot at 1440 (x 0.82, 78.72), 77 at 768 and
  // 58 at 390, the same content insets. The frames' card is 588.69 / 409.75 / 777.84 tall (the foot included)
  // and the section 781 / 564 / 894, so the padding is the frame's.
  if (d === 0 && cat === 'calendar' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '78.72px' : Z.dev === 'tablet' ? '77px' : '58px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // …and the form's (1:1147 · 1:9778 · 1:10748): 96 top and foot at 1440 (x 0.82, 78.72), 77 at 768 and
  // 58 at 390, the same content insets. The card is 496.55 / 835.72 / 1114.11 tall in the frames and the
  // section 689 / 990 / 1230, so the padding is the frame's.
  if (d === 0 && cat === 'form' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '78.72px' : Z.dev === 'tablet' ? '77px' : '58px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // …and the testimonials' (1:1222 · 1:9851 · 1:10821): the frames state only a card centred in a 730 band
  // (the band's own top and foot are 210.5 / 227.8 / 181.11 round a card that is 309 / 274.4 / 367.8 tall),
  // so the padding is chosen, not read: the siblings' 96 / 77 / 58 (78.72 at 1440), with the block's
  // `minHeight` holding the 730 band and centring the card in it. A longer review grows the section past
  // 730 and keeps that breathing room. LatticeTestimonials reads the same numbers.
  if (d === 0 && cat === 'testimonials' && T.name === 'Lattice') {
    const v = Z.dev === 'desktop' ? '78.72px' : Z.dev === 'tablet' ? '77px' : '58px'
    vm.pad = `${v} calc(${vm.surplus} + ${Z.dev === 'desktop' ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${v}`
  }
  // …and the footer's (1:1251 · 1:9880 · 1:10850): 96 top and 80 foot at 1440 (x 0.82, 78.72 and 65.6), 56 and 40
  // at 768 and 390, the same content insets. The 1440 master is a 480 floor round a 302.19 box, so the block's
  // `minHeight` holds it and centres the content (96.91 / 80.9); the narrow ones are their natural height.
  if (d === 0 && cat === 'footer' && T.name === 'Lattice') {
    const desk = Z.dev === 'desktop'
    vm.pad = `${desk ? '78.72px' : '56px'} calc(${vm.surplus} + ${desk ? '40.15px' : Z.dev === 'tablet' ? '26.11px' : '24px'}) ${desk ? '65.6px' : '40px'}`
  }
  // Layout 2's sections stand on their own frames' insets (JP-094, user call,
  // 2026-10-02, reversing Retro's "fit the card, not the frame height" for the
  // templates whose pages are Lime's tree, Pop's included). The page frames stack their
  // sections with no spacing and each states its own top and foot, so a gap is
  // one section's foot plus the next one's top, where `padY` doubled up to 160
  // (the tester's 197 in the zoomed tab) against the frame's 112 × 0.82
  // (Editorial's 964:64598 · 986:15657 · 986:15676; Lime's 964:64579 ·
  // 986:11847 · 986:11866 and Grunge's 964:64617 · 986:13752 · 986:13771
  // state the same numbers to the pixel, and so do Pop's 964:64560 · 986:17562
  // · 986:17581, plans/pop/layout-2.md, session 0). [top, foot] at 1440, 768 and 390,
  // desktop × 0.82 rounded to 0.1 as the blocks' own `u()` rounds it — not
  // layout 3's whole pixels — so the calendar's and the map's old
  // `calc(u(56) - padY)` margins (Lime's user call, 2026-09-17) fold in exactly.
  // `null` keeps `padY` where a block reads it as the root's own: the header's
  // top, which its nav margin cancels, and pricing's desktop foot, which its
  // 1px foot rule bleeds through (the rule's 24 + 8 is the frame's 32). The
  // repertoire's sheet, the form's band and the footer keep theirs.
  if (d === 1 && (T.name === 'Lime' || T.name === 'Grunge' || T.name === 'Editorial' || T.name === 'Pop'
    || (T.name === 'Retro' && cat === 'video'))) {
    const inset = {
      header: [[null, 56], [null, 60], [null, 10]],
      bio: [[56, 56], [60, 60], [30, 30]],
      media: [[86, 86], [60, 60], [40, 40]],
      gallery: [[46, 46], [30, 46], [40, 40]],
      pricing: [[56, null], [60, 60], [30, 30]],
      calendar: [[56, 56], [56, 56], [40, 40]],
      map: [[56, 56], [60, 60], [40, 40]],
      testimonials: [[56, 56], [60, 60], [40, 40]],
      // The video's Dashboard player (Lime's 964:64588 · 986:11856 · 986:11875)
      // pads its content 56 / 60 / 40 each side, so it stands flush on the media
      // above and the repertoire's sheet below. The 1440 foot is 56 less 13: the
      // frame's 670 stage clips the artist row's padding by that much, and ours
      // does not clip, so the root would stand 11 over the frame's 782 × 0.82.
      // Grunge's (964:64626 · 986:13761 · 986:13780) states the same 56 / 60 / 40
      // each side and the same 670 clip, but its caption is a shorter box (the
      // label face's Anton), so the 1440 foot that lands the root on the frame's
      // 782 × 0.82 is 49 here, not Lime's 43: 56 less the 7 the clip takes off
      // the artist row. The narrow two are the frame's own.
      // Editorial's (964:64607 · 986:15666 · 986:15685) states the same 56 / 60 /
      // 40 each side and the same 670 clip; its caption is the label face's
      // Gloock at 0.967, so the 1440 foot that lands the root on the frame's
      // 782 × 0.82 is 50 here (Lime's 43, Grunge's 49).
      // Pop's (964:64569 · 986:17571 · 986:17590) states the same 56 / 60 / 40
      // each side and the same 670 clip, with Titan as the caption's face.
      // Retro's (964:64645 · 984:35259 · 984:35737) states the same 56 / 60 / 40
      // each side and the same 670 clip, with the label face of Retro's own: the
      // 1440 foot that lands the root on the frame's 782 x 0.82 is 48.5 here. The
      // narrow two are the frame's own; the panel's 3px rule runs the root 6 and
      // 4 over the masters (1118 / 1105.5 against 1112.2 / 1101.8), the drift the
      // narrow-master notes left in the panel (plans/retro/layout-2.md).
      video: T.name === 'Retro' ? [[56, 48.5], [60, 60], [40, 40]]
        : T.name === 'Lime' ? [[56, 43], [60, 60], [40, 40]]
        : T.name === 'Grunge' ? [[56, 49], [60, 60], [40, 40]]
        : T.name === 'Editorial' ? [[56, 50], [60, 60], [40, 40]]
        : T.name === 'Pop' ? [[56, 49], [60, 60], [40, 40]] : undefined,
    }[cat]?.[DEV_SEAT[Z.dev]]
    const z = (v) => (v == null ? vm.padY : `${Z.dev === 'desktop' ? Math.round(v * 0.82 * 10) / 10 : v}px`)
    if (inset) vm.pad = `${z(inset[0])} ${vm.padX} ${z(inset[1])}`
  }
  // Layout 4's video band (Lime's Frame 318: 964:72867 · 971:5432 · 977:9006)
  // pads its Section 156 / 60 / 60 above the head and 100 / 60 / 40 under the
  // player, on the page's own ground between the media sheet and the gallery's
  // (both sheets bleed to their roots' edges, so the root's padding is the
  // band's). `padY` gave 80 / 56 / 44 at both ends. Grunge's (964:72962 ·
  // 971:7956 · 977:12183) states the same 156 / 60 / 60 over the head and
  // 100 / 60 / 40 under the player; its 390 head is the shorter Anton-fitted
  // 41, which the branch carries. Editorial's (964:73054 · 971:9551 · 977:13295)
  // states the same 156 / 60 over the head and 100 / 60 under the player, but
  // its 390 Section stands **40** from the band's top, not 60. Lime's, Grunge's
  // and Editorial's until Pop's session (964:73165 · 971:10852 · 977:14407),
  // which states the same 156 / 60 over the head and 100 / 60 under the
  // player and Editorial's 40 at 390; the 10px lime rule is inside that foot
  // (plans/video.md, session 9). Retro's (Frame 318 964:72773 · 964:76700 ·
  // 971:15249, 1155 / 635 / 375) states the same 156 / 60 / 60 and 100 / 60 / 40
  // and takes Lime's row, so the arm is every template's (session 11).
  if (d === 3 && cat === 'video') {
    const inset = [[156, 100], [60, 60], [T.name === 'Editorial' || T.name === 'Pop' ? 40 : 60, 40]][DEV_SEAT[Z.dev]]
    const z = (v) => `${Z.dev === 'desktop' ? Math.round(v * 0.82 * 10) / 10 : v}px`
    vm.pad = `${z(inset[0])} ${vm.padX} ${z(inset[1])}`
  }
  // Lime layout 3's column heads — the bio's "KM BIO", the player's and the
  // calendar's "Book Me" — stand 50 below their row in all three frames
  // (964:68655 · 984:10741 · 984:10772), where `padY` gave 80 / 56 and left a
  // wide gap under the header. All three at once, or the two heads of the
  // desktop row would part. 390 keeps its 44: under the 50 already, and the
  // header's own inset is the frame's 10. The frames stand the player's
  // Section 80 below the bio's, so the bio pads 30 underneath where `padY`
  // doubled up with the player's own top. The player's list ends 122 / 90 / 70
  // above the repertoire's head (100 on the 0.82 canvas); the repertoire's own
  // top inset is its fitted one, so the player's foot takes the difference —
  // first 37 / 47 / 35, measured against the seeded page, and 20 / 34 / 26
  // since the re-measure below. Grunge's composed region
  // is Lime's to the pixel (plans/grunge/layout-3.md), so each of its three
  // sections joined the arm in its own session — the bio, then media, then the
  // calendar, which closes the row: its `Frame 300` pads 50 / 50 / 40 above
  // "Book Me" and 56 / 56 / 40 under the card, Lime's own numbers. Editorial's
  // wrappers are Grunge's inset for inset (plans/editorial/layout-3.md, *The
  // composed page*), and it joins the same way, the bio first, then media —
  // whose list ends 122 / 90 / 70 above the repertoire's head on all three
  // templates, the repertoire's root padding the same 56 / 60 / 60, so Lime's
  // feet carry: every template's repertoire head stands at the shared `padY`.
  // Re-measured at Editorial's repertoire (plans/editorial/layout-3.md,
  // section 4), the canvas gave 117 / 103 / 79 box to box under all three
  // against the frames' 100 / 90 / 70: 37 / 47 / 35 plus the head's `padY`
  // 80 / 56 / 44. So the feet are the difference again, 20 / 34 / 26 (the
  // Editorial layout-3 sweep, user call, 2026-09-26), and all three templates'
  // media list ends the frames' 100 / 90 / 70 above the head's box. The
  // calendar closes Editorial's row as it closed Grunge's (its `Frame 300`
  // pads 50 / 56 at 1440 and 768, 40 / 40 at 390), so the three templates are
  // one condition again. Pop's wrappers are Editorial's inset for inset
  // (plans/pop/layout-3.md, *The composed page*), and it joins the same way,
  // the bio first, then media — whose list ends 122 / 90 / 70 above the
  // repertoire's head again, its 678 list included, so the shared feet carry
  // (re-measured once its repertoire was fitted: 100 / 90 / 70 box to box on
  // card 3, its head at `padY`). The calendar closes Pop's row too (its
  // `Frame 300`s pad 50 / 56, 50 / 56 and 40 / 40, Editorial's), so the four
  // templates are one condition again.
  if (d === 2 && (T.name === 'Lime' || T.name === 'Grunge' || T.name === 'Editorial' || T.name === 'Pop')
    && (cat === 'bio' || cat === 'calendar' || cat === 'media')) {
    const z = (v) => `${Z.dev === 'desktop' ? Math.round(v * 0.82) : v}px`
    const top = Z.dev === 'mobile' ? vm.padY : z(50)
    const foot = cat === 'bio' ? z(30)
      : cat === 'media' ? ({ desktop: '20px', tablet: '34px', mobile: '26px' })[Z.dev]
      : vm.padY
    vm.pad = `${top} ${vm.padX} ${foot}`
  }
  // The gallery's band at desktop (JP-103, 2026-10-06, no decision: the
  // frames' own numbers). The page frames stack their sections edge to edge
  // (Editorial's 964:68717, Lime's 964:68653, Grunge's 964:68685), and the
  // repertoire pads 56 under its cards and pricing 56 over its head, where
  // both kept `padY` 80 and the published tab read 97 and 100 against the
  // frames' 56 and 60. So the repertoire's foot is 56 × 0.82 at desktop, and
  // pricing's top joins its foot in the arm below. The repertoire's top
  // stays `padY`, which the media feet above were tuned against (20 / 34 /
  // 26), and the gallery keeps its own: its band is a sheet that bleeds
  // `calc(-1 * padY)` to the root's edges, so its edge is the gap's already.
  // 768 and 390 keep `padY` (56 and 44 against the frames' 60): reported as
  // matching, and their pages stand the calendar between the two. Pop's
  // repertoire root pads the same 56 / 56 at 1440 (964:68775, over its lime
  // gallery band), so it joined with its repertoire (plans/pop/layout-3.md,
  // section 4), and its pricing joined the arm below in its section 7.
  if ((T.name === 'Lime' || T.name === 'Grunge' || T.name === 'Editorial' || T.name === 'Pop')
    && d === 2 && cat === 'repertoire' && Z.dev === 'desktop') {
    vm.pad = `${vm.padY} ${vm.padX} ${Math.round(56 * 0.82)}px`
  }
  // The pricing stack's footnote stands 32 above the section's foot at 1440
  // and 768 (964:68680 · 984:10765). Grunge's three masters state the same
  // 32 / 32 / 60 (964:68712 · 984:13925 · 984:13956), and so do Editorial's
  // (964:68745 · 984:16837 · 984:16868) and Pop's (964:68777 · 984:15381 ·
  // 984:15412, padded 56 / 56 / 32 / 56, 30 / 30 / 32 / 30 and 60 / 20 / 60 /
  // 20; plans/pop/layout-3.md, section 7), so the arm is all four templates'.
  // Its desktop top is the frames' 56 under the gallery's band (JP-103,
  // above); 768 keeps `padY`. **390 is the master's 60 / 20 / 60 / 20**
  // (JP-126, user call, 2026-10-09, reversing "390 keeps its 44" and JP-038's
  // `padX` 10 for this one section): the head, the capsule, the rows and the
  // small print all stand 20 in, so `padX` itself is 20 here, the one section
  // outside `column` to move it. Nothing in the block reads `padX`.
  if ((T.name === 'Lime' || T.name === 'Grunge' || T.name === 'Editorial' || T.name === 'Pop')
    && d === 2 && cat === 'pricing') {
    if (Z.dev === 'mobile') {
      vm.padX = '20px'
      vm.pad = `60px ${vm.padX} 60px`
    } else {
      const desk = Z.dev === 'desktop'
      vm.pad = desk
        ? `${Math.round(56 * 0.82)}px ${vm.padX} ${Math.round(32 * 0.82)}px`
        : `${vm.padY} ${vm.padX} 32px`
    }
  }
  // The form's card ends 90 / 60 above its foot and the testimonials' head
  // stands 56 / 30 below their top (964:68682 + 964:68683 · 984:10767 +
  // 984:10768), where `padY` doubled up to 160 / 112. The wall's own foot is
  // 56 at both widths — the 768 `padY` already. 390 is under the frames.
  //
  // Grunge's form and testimonials masters state the same insets to the pixel
  // (964:68714 + 964:68715 · 984:13927 + 984:13928 — the wall's own root pads
  // 56 / 56 at 1440 and 30 / 56 at 768, Lime's numbers), so both templates are
  // one condition again; the pair was two halves for one session, the composed
  // row's rule (plans/grunge/layout-3.md).
  //
  // Editorial's form masters (964:68747 · 984:16839 · 984:16870) pad the same
  // 90 / 56 and 60 / 30 round the taller half — the head column at 1440, where
  // the twins' is the card — so the form joined on the twins' numbers, and the
  // testimonials' roots (964:68748 · 984:16840) pad the twins' 56 / 56 and
  // 30 / 56, so the pair is one condition again (plans/editorial/layout-3.md,
  // sections 9 and 10).
  //
  // Pop's form masters (964:68779 · 984:15383 · 984:15414) pad the twins'
  // 90 / 56 and 60 / 30 again, round the card at 1440, so the form joined on
  // their numbers, and its testimonials' roots (964:68780 · 984:15384 ·
  // 984:15415) pad the twins' 56 / 56 and 30 / 56, so the pair is one
  // condition again for the four templates (plans/pop/layout-3.md, sections
  // 9 and 10).
  if ((T.name === 'Lime' || T.name === 'Grunge' || T.name === 'Editorial' || T.name === 'Pop')
    && (cat === 'form' || cat === 'testimonials') && d === 2 && Z.dev !== 'mobile') {
    const desk = Z.dev === 'desktop'
    const px = (v) => `${desk ? Math.round(v * 0.82) : v}px`
    vm.pad = cat === 'form'
      ? `${vm.padY} ${vm.padX} ${px(desk ? 90 : 60)}`
      : `${px(desk ? 56 : 30)} ${vm.padX} ${px(56)}`
  }
  // The root's own top and foot, whichever arm above set them, for a block that
  // reaches across the root's padding to its edge: Line 19 up to the footer's
  // top, a sticker hung off the content's foot. `padY` is the page's default,
  // not the root's, wherever an arm has moved it (JP-116).
  {
    const [top, , foot = top] = vm.pad.split(' ')
    vm.padTop = top
    vm.padFoot = foot
  }

  // ---- content -----------------------------------------------------
  // One resolved name for every slot that prints it (JP-050). The header
  // resolves its own Title the way the builder derives `artistName` from it,
  // so the h1, the wordmark, the badge and the initials of a header preview
  // (or a harness `&cj=`) can never disagree; every other section takes the
  // builder's. An emptied Title used to blank the h1 alone.
  const name = cat === 'header' ? nameOf(c.title, artistName) : artistName
  const initials = initialsOf(name)
  vm.initials = initials
  vm.brand = cased(name)
  vm.heroTitle = vm.brand
  vm.title = cased(cv('heading', cat === 'header' ? name : (TITLES[cat] ?? '')))

  // header
  // The kicker and the location are the artist's, typed once on the header
  // (F1), the way the name is its Title: every other section that prints them
  // — the bio's role lines and ID card, the calendar's polaroid and summary
  // card, the enquiry form's credit — reads the header's through `identity`
  // (`headerIdentity()` in data.js), since only the header has the fields.
  // The header reads its own content, so a preview of a layout the page is not
  // on still shows what that layout would. The kicker has one seed at every
  // layout, the one the bio falls back to, so the Kicker field and the bio's
  // Current role cannot disagree (JP-061); the seed is per template alone
  // (`kickerSeed`). Lime's, Grunge's and Editorial's layout-3 card line is
  // `vm.cardLine`, below.
  const own = cat === 'header' ? c : identity
  vm.kicker = own.kicker !== undefined ? own.kicker : kickerSeed(T.name)
  // Retro's layout 5 reads it, and Headliner's layout 1 as the hero's small line, in its frame's words (JP-199).
  vm.subtitle = cv('subtitle', cat === 'header' ? defSeed('heroSub', T.name, d) : DEFS.heroSub)
  // Headliner's layout-1 tagline (JP-199), the header's own: uncased, '' (not drawn) when emptied.
  vm.tagline = cat === 'header' ? String(cv('tagline', TAGLINE_HEADLINER)).trim() : ''
  vm.location = own.location !== undefined ? own.location : 'Manchester, UK'
  // "DJ · Live Act · Manchester, UK", composed here so an emptied half drops
  // with its separator rather than leaving a bare " · ".
  vm.roleLine = [vm.kicker, vm.location].filter(Boolean).join(' · ')
  // The header's own seed (Paperback's layout-2 bar says `Book now`); every other section's Book pill keeps `cta1Seed`'s.
  vm.cta1 = cv('cta1', cat === 'header' ? headerCta1Seed(T.name, d) : cta1Seed(T.name, d))
  vm.cta2 = cv('cta2', 'Listen')
  // JP-037 — layout 2's hero pill. Uncased, the footer pill's rule.
  vm.heroCta = cv('heroCta', HERO_CTA)
  // JP-059 — the rest of layout 2's copy: the pill over the name and the two
  // cards' text. Uncased too: each site keeps the casing its own style applies.
  vm.faceTitle = cv('faceTitle', FACE_TITLE)
  vm.faceBody = cv('faceBody', FACE_BODY)
  // JP-061 — the layout-3 portrait card's line under the name, the kicker's
  // seat in Retro's polaroid. Uncased, as the four above.
  // Paperback's frames type it lower-case, in the script face (`COPY3`).
  const hero3 = cat === 'header' ? copy3('header', T.name, d) : undefined
  vm.cardLine = cv('cardLine', hero3?.cardLine ?? CARD_LINE_3)
  // Backline's layout-1 next-stop line (JP-175), the header's own: uncased, '' (not drawn, pin and all) when emptied.
  vm.nextStop = cat === 'header' ? String(cv('nextStop', NEXT_STOP_BACKLINE)).trim() : ''
  // Backline's layout-1 release ticket, the header's own: uncased (the frame's casing is CSS), each line dropped
  // when emptied, and `null` when it is hidden or every line is empty.
  vm.release = null
  if (cat === 'header' && c.showRelease !== 'hide') {
    const lines = Object.fromEntries(Object.entries(RELEASE_BACKLINE).map(([k, d]) => [k, String(cv(k, d)).trim()]))
    if (Object.values(lines).some(Boolean)) vm.release = lines
  }
  // Backline's layout-1 stamp (JP-178) and player labels (JP-179): uncased (the frames' capitals are the art's and CSS), each
  // '' (not drawn) when emptied.
  const frameWords = (seeds) => Object.fromEntries(Object.entries(seeds).map(([k, d]) => [k, String(cv(k, d)).trim()]))
  // …and the section eyebrows (Backline's, JP-196; Headliner's, JP-203 · JP-205; Lattice's, JP-241 · JP-242 · JP-243; EYEBROWS).
  // `secNum` is a numbered row's number (Backline's, in two digits; Lattice's, in three): `secNo`, the caller's count over its
  // page (`eyebrowNo`), or with no page the frame's own number for the category; '' on Headliner's unnumbered rows.
  // `secEyebrow` is the row with its words, `null` where the design draws none or they are emptied. A row with no field draws
  // nothing of its own: Lattice's form only counts, and its testimonials print `secNum` beside the picked review's `when`.
  // Uncased (CSS).
  const eb = eyebrowOf(cat, T.name, d)
  const ebText = eb?.k ? String(cv(eb.k, eb.seed(typedName))).trim() : ''
  vm.secNum = eb?.no ? String(secNo ?? eb.no).padStart(eb.digits ?? 2, '0') : ''
  vm.secEyebrow = ebText ? { no: vm.secNum, text: ebText } : null
  // Backline's layout-2 bio seeds the three keys with its own words (BIO2_BACKLINE), and its layout-2 media, pricing, form and footer each carry a
  // stamp of their own (MEDIA2_BACKLINE, PRICING2_BACKLINE, FORM2_BACKLINE, FOOTER2_BACKLINE).
  const stamp2 = cat === 'bio' || cat === 'media' || cat === 'pricing' || cat === 'form' || cat === 'footer' ? copy2(cat, T.name, d) : undefined
  vm.stamp = cat === 'bio' || stamp2?.stampLead ? frameWords(Object.fromEntries(Object.entries(STAMP_BACKLINE).map(([k, v]) => [k, stamp2?.[k] ?? v]))) : null
  vm.player = cat === 'media' ? frameWords(PLAYER_BACKLINE) : null
  // …and the bio's reference chip (JP-197) and the word of the media's counter (JP-198), whose numbers BacklineMedia counts.
  vm.refChip = cat === 'bio' ? frameWords(REF_BACKLINE) : null
  vm.countLabel = cat === 'media' ? String(cv('countLabel', MEDIA_COUNT_BACKLINE)).trim() : ''
  // …and its setlist card (JP-182), whose head names the artist, and its pricing ticket (JP-185).
  vm.setlist = cat === 'repertoire' ? frameWords({ setlistHead: setlistHeadOf(artistName), ...SETLIST_BACKLINE }) : null
  vm.admit = cat === 'pricing' ? frameWords(TICKET_BACKLINE) : null
  // …and its calendar ticket (JP-187) and the phrases round its review stamp (JP-188).
  vm.calTicket = cat === 'calendar' ? frameWords(CAL_TICKET_BACKLINE) : null
  // The ticket's town is the header's Location up to its first comma (`townOf`); findFieldNode boxes it for that field.
  vm.ticketTown = townOf(vm.location)
  // Paperback's layout-1 bio line (JP-228, QA round 2): the act type and the town alone, as its frames print it,
  // `DJ · Live act Manchester` on one line at 1440 and one over the other narrow. A half that is empty goes.
  vm.paperRole = null
  if (cat === 'bio' && d === 0 && T.name === 'Paperback') {
    const act = String(vm.kicker ?? '').trim()
    const town = townOf(vm.location)
    vm.paperRole = act || town ? { act, town } : null
  }
  // …and its layout-3 pass (plans/paperback/layout-3.md, section 2): the act type split at its `·` and the town, a chip each; the script line under them, the
  // Genres card's two labels and the seal's words, each uncased and '' (not drawn) when emptied.
  const bio3 = cat === 'bio' ? copy3('bio', T.name, d) : undefined
  if (bio3) {
    vm.passChips = [...String(vm.kicker ?? '').split('·'), townOf(vm.location)].map((t) => String(t).trim()).filter(Boolean)
    for (const k of ['passNote', 'genresHeading', 'genresNote']) vm[k] = String(cv(k, bio3[k])).trim()
    vm.bioRing = String(cv('ringText', bio3.ringText)).trim()
    // The name on the pass stands on two lines at full size and sets smaller past them, to half size at the least (user call, 2026-12-28): the card's
    // content box, in frame px, over Bricolage's ems, times the 1.13 a small optical size sets wider (`titleWordEms`, below).
    const [size, width] = { desktop: [32, 366.2], tablet: [37, 384.5], mobile: [26, 226.8] }[Z.dev]
    const em = (w) => 1.13 * (bricolageEms(w) - 0.035 * [...w].length)
    vm.passK = fitTitleSize({
      words: String(vm.brand ?? '').split(/\s+/).filter(Boolean).map(em), space: em(' '), inline: true, W: width, H: 2 * 0.91 * size, lh: 0.91, base: size,
    }) / size
  }
  // Lattice's layout-1 bio foot too (JP-249, QA retest, user call, 2026-12-08): `DJ · Live Act · Manchester`, its frames'
  // line, where the vertical rail beside the portrait keeps the whole Location.
  if (cat === 'bio' && d === 0 && T.name === 'Lattice') {
    vm.roleLine = [vm.kicker, townOf(vm.location)].filter(Boolean).join(' · ')
  }
  vm.testiRing = cat === 'testimonials' ? frameWords(RING_BACKLINE) : null
  // Paperback's layout-1 hero note (JP-214), bio script eyebrow and note (JP-233, JP-215) and reference chips (JP-234): uncased, '' (not drawn)
  // when emptied. The eyebrow is the initials and `bio` until typed over (bioEyebrowOf).
  vm.bookingNote = cat === 'header' ? String(cv('bookingNote', BOOKING_NOTE_PAPERBACK)).trim() : ''
  // A layout-2 hero with a tree of its own (`copy2`): the availability line or pill, the place card's line and, Paperback's alone, the face
  // card's script note, and Backline's alone, the words of its turned stamp: the frame's words until typed over, '' (not drawn) when emptied.
  const hero2 = cat === 'header' ? copy2('header', T.name, d) : undefined
  for (const k of hero2 ? ['availability', 'faceNote', 'placeBody', 'openStamp'] : []) {
    if (k in hero2) vm[k] = String(cv(k, hero2[k])).trim()
  }
  // Midcentury's layout-1 booking card (call 8): the lines over and under the year, the same shape.
  vm.bookCard = cat === 'header' ? frameWords(CARD_MIDCENTURY) : null
  // Lattice's `KM bio` (JP-241) composes from the name as typed, as `fieldSeed` does.
  vm.bioEyebrow = cat === 'bio' ? String(cv('eyebrow', bio3 ? bioEyebrow3Of(artistName) : bioEyebrowOf(T.name === 'Lattice' ? typedName : artistName))).trim() : ''
  // Lattice's frames stand its last word on a line of its own at 1440 and 768, and set it all on one line at 390: the words
  // before the break and after it, one part where there is no break.
  const bioWords = vm.bioEyebrow.split(/\s+/)
  vm.bioEyebrowLines = !vm.bioEyebrow ? [] : mob || bioWords.length < 2 ? [vm.bioEyebrow] : [bioWords.slice(0, -1).join(' '), bioWords.at(-1)]
  vm.meNote = cat === 'bio' ? String(cv('meNote', ME_NOTE_PAPERBACK)).trim() : ''
  vm.paperRef = cat === 'bio' ? frameWords(REF_PAPERBACK) : null
  // Paperback's layout-1 media scripts and ring (JP-233 `Top tracks`, JP-235 `featured`, JP-217) and the repertoire's (JP-218, JP-219; session 4): the
  // same shape, uncased and '' (not drawn) when emptied. The counter's numbers are BacklineMedia's kind, composed where it draws; only the word is a field.
  // A layout-2 media with a tree of its own (`copy2`) seeds its frame's words, and adds the list's head: the label (`listLabel`), the heading
  // (`listHeading`) and the counter's second word (`totalLabel`), the same shape.
  // Paperback's layout 3 (plans/paperback/layout-3.md, section 3) prints the same six, seeded from `COPY3`.
  const media2 = cat === 'media' ? copy2('media', T.name, d) : undefined
  const media3 = cat === 'media' ? copy3('media', T.name, d) : undefined
  const mediaOwn = media2 ?? media3
  vm.mediaEyebrow = cat === 'media' ? String(cv('eyebrow', mediaOwn ? mediaOwn.eyebrow : MEDIA_EYEBROW_PAPERBACK)).trim() : ''
  vm.mediaCountWord = cat === 'media' ? String(cv('countLabel', mediaOwn ? mediaOwn.countLabel : MEDIA_COUNT_PAPERBACK)).trim() : ''
  vm.mediaListLabel = mediaOwn ? String(cv('listLabel', mediaOwn.listLabel)).trim() : ''
  vm.mediaListHeading = mediaOwn ? String(cv('listHeading', mediaOwn.listHeading)).trim() : ''
  vm.mediaTotalWord = mediaOwn ? String(cv('totalLabel', mediaOwn.totalLabel)).trim() : ''
  vm.mediaRing = cat === 'media' ? String(cv('ringText', MEDIA_RING_PAPERBACK)).trim() : ''
  // Paperback's layout 3 (plans/paperback/layout-3.md, section 5) reads the same script and three words of its own, seeded from `COPY3`.
  const rep3 = cat === 'repertoire' ? copy3('repertoire', T.name, d) : undefined
  vm.repEyebrow = cat === 'repertoire' ? String(cv('eyebrow', rep3 ? rep3.eyebrow : REP_EYEBROW_PAPERBACK)).trim() : ''
  if (rep3) {
    vm.setsNote = String(cv('setsNote', rep3.setsNote)).trim()
    vm.setMore = String(cv('setMore', rep3.setMore)).trim() || rep3.setMore
    vm.setLess = String(cv('setLess', rep3.setLess)).trim() || rep3.setLess
  }
  vm.repRing = cat === 'repertoire' ? String(cv('ringText', REP_RING_PAPERBACK)).trim() : ''
  // Paperback's layout-1 map scripts (JP-233 `Shows / coverage`, JP-221 `home turf`) and pricing's (JP-233 `Pricing`) and its badge's ring (JP-224;
  // session 5): the same shape, uncased and '' (not drawn) when emptied. The sold-out pill's word is `vm.mapWords.soldLabel`, Backline's key.
  vm.mapEyebrow = cat === 'map' ? String(cv('eyebrow', MAP_EYEBROW_PAPERBACK)).trim() : ''
  vm.mapTurf = cat === 'map' ? String(cv('turfLabel', MAP_TURF_PAPERBACK)).trim() : ''
  // Paperback's layout 2 seeds its script lower-case, as its frame types it (section 7; fieldSeed mirrors it). Midcentury's layout 2
  // (plans/midcentury/layout-2.md, section 7) reads the same keys from its own table, `price2`: the eyebrow after the three shapes, the
  // corner tag's words (`badgeRing`, flat text there), the card's pill and the chips under the stars line.
  const price2 = cat === 'pricing' ? copy2('pricing', T.name, d) : undefined
  // Paperback's layout 3 (plans/paperback/layout-3.md, section 7) reads its own table: the script, the unit, the pill and the seal's words.
  const price3 = cat === 'pricing' ? copy3('pricing', T.name, d) : undefined
  vm.priceSeal = price3 ? String(cv('ringText', price3.ringText)).trim() : ''
  vm.priceEyebrow = cat === 'pricing' ? String(cv('eyebrow', (price2 ?? price3)?.eyebrow ?? PRICING_EYEBROW_PAPERBACK)).trim() : ''
  // Backline's layout 2 prints words before the card's number instead of the tag (`rateLabel`, plans/backline/layout-2.md, section 7).
  vm.rateLabel = price2?.rateLabel ? String(cv('rateLabel', price2.rateLabel)).trim() : ''
  vm.priceRing = cat === 'pricing' ? String(cv('badgeRing', price2?.badgeRing ?? PRICING_RING_PAPERBACK)).trim() : ''
  // Paperback's layout-1 calendar scripts (JP-225), testimonials ring (JP-226; session 6): the same shape, uncased and '' (not drawn) when emptied.
  vm.calFootNote = cat === 'calendar' ? String(cv('footNote', CAL_FOOT_NOTE_PAPERBACK)).trim() : ''
  vm.calTileNote = cat === 'calendar' ? String(cv('tileNote', CAL_TILE_NOTE_PAPERBACK)).trim() : ''
  vm.testiRingWords = cat === 'testimonials' ? String(cv('ringText', TESTI_RING_PAPERBACK)).trim() : ''
  // The header's badge has three states (header-nav ticket, 2026-11-11): its own
  // `badgeMode`, which folds onto the two things every reader already asks —
  // `showBadge` (drawn or not) and `badgeSpin` (the ring turns). The bio's
  // circular badge takes the same three states (2026-11-11); every other
  // section keeps its own `showBadge` field (the footer's) or none, and spins.
  // Paperback's layout-3 gallery seal takes the three as well (plans/paperback/layout-3.md, section 6; user call, 2026-12-29), and its pricing seal (section 7), map seal (section 8) and form seal (section 9).
  const gal3 = cat === 'gallery' ? copy3('gallery', T.name, d) : undefined
  const map3 = cat === 'map' ? copy3('map', T.name, d) : undefined
  const form3 = cat === 'form' ? copy3('form', T.name, d) : undefined
  if (cat === 'header' || cat === 'bio' || gal3 || price3 || map3 || form3) {
    const mode = c.badgeMode ?? 'rotating'
    vm.showBadge = mode === 'hidden' ? 'hide' : 'show'
    vm.badgeSpin = mode !== 'static'
  } else {
    vm.showBadge = cv('showBadge', 'show')
    vm.badgeSpin = true
  }
  // Left empty, the seal's ring prints the name, shortened to the ring's fit
  // (sealCap, data.js), so a long name never sets its two copies over each
  // other; Badge text is capped to the same fit in the panel.
  vm.badgeText = c.badgeText !== undefined ? c.badgeText
    // Headliner's layout-1 ring holds a numeral, not the name (fieldSeed mirrors it): the frame's until typed over (JP-212).
    : T.name === 'Headliner' && cat === 'header' && d === 0 ? HERO_NUMERAL_HEADLINER
    // Paperback's layout-1 vinyl rings the frame's words, not the name (JP-213; fieldSeed mirrors it).
    : T.name === 'Paperback' && cat === 'header' && d === 0 ? BADGE_PAPERBACK
    // …and its layout-2 seal the frame's `MOST BOOKED` (section 1; fieldSeed mirrors it).
    : hero2?.badgeText !== undefined ? hero2.badgeText
    // …and its layout-3 seal the frame's `NEW MIX • EVERY MONTH` (section 1).
    : hero3?.badgeText !== undefined ? hero3.badgeText
    // Midcentury's layout-1 booking card sets the frame's year there (call 8; fieldSeed mirrors it).
    : T.name === 'Midcentury' && cat === 'header' && d === 0 ? HERO_YEAR_MIDCENTURY
    : clamp ? clampCapped(name, sealCap(cat, theme.name, d)) : name
  vm.navMode = cv('navMode', cat === 'header' ? navModeDefault(T.name, d) : 'sections')
  vm.align = cv('align', 'left')
  // Every template seeds its Figma pages' mock photography (photos.js). `undefined` already means "key
  // absent", which is what a fresh section carries, so Remove writes `null` as an
  // explicit-clear sentinel: absent → the mock photo, null → the placeholder,
  // string → an upload.
  vm.image = c.image !== undefined ? (c.image ?? undefined)
    // A phone's own crop of the same seeded photograph, where a layout's tall phone box cannot use the wide file (Headliner's layout-2 video: user
    // call, 2026-12-19). The seed alone: an artist's own picture is drawn at every width, and the panel shows the wide file.
    : (Z.dev === 'mobile' && defaultImage(cat, T.name, 'phone', d)) || defaultImage(cat, T.name, 'image', d)
  // The artist avatar is a slot of its own — the hero portrait card, the
  // inset-card thumb and the overlay-card circle — on the same three states as
  // vm.image, keyed on `avatar`. Retro seeds it with the §10.2 portrait, which
  // is a different photograph from the backdrop; elsewhere an empty avatar is
  // the initials placeholder. A backdrop upload no longer fills it.
  vm.avatar = c.avatar !== undefined ? (c.avatar ?? undefined)
    : defaultImage(cat, T.name, 'avatar', d)
  // Multi-photo sections — the gallery strip is the only one left, now that the
  // media player's track artwork travels per track. Slot n fills tile n;
  // an empty slot falls through to the section's initials placeholder. An
  // explicitly emptied array is already distinguishable, so no sentinel is needed.
  vm.images = Array.isArray(c.images) ? c.images : (defaultImages(cat, T.name, d) ?? [])
  // Where a seeded photograph keeps its performer (photos.js `FOCUS`, JP-129 …
  // JP-133): an `object-position` string, or undefined for an upload, an
  // empty slot or a file centred already. The sites that read it say so.
  vm.imagePos = cat === 'header' ? headerSeedFocus(vm.image) : seedFocus(vm.image)
  // The header's uploaded background, which every width crops around one position.
  vm.imageFocus = cat === 'header' ? headerFocus(vm.image) : undefined
  vm.imagesPos = vm.images.map(seedFocus)
  // Fixed decoration — paper grain and the events-map raster (§10.2). The grain
  // is Retro's and Grunge's (Lime's frames carry no texture); the raster is the
  // same image in Lime's map frame, so every designed template takes it.
  // Grunge's frames lay the very raster grain.jpg was cut from (image hash
  // b74be8bc, a 3/255 re-encode apart) over their bands and photographs, as a
  // LIGHTEN layer where Retro's is a multiply; the sections pass the blend.
  // Editorial's frames clip the same raster inside their tape strips, at
  // SCREEN; the tape is its own helper, so `Grain` stays unwidened.
  vm.grainSrc = T.name === 'Retro' || T.name === 'Grunge' || T.name === 'Editorial' ? RETRO_TEXTURE.grain : undefined
  vm.mapSrc = vm.designed ? RETRO_TEXTURE.map : undefined
  vm.mapRadialSrc = vm.designed ? RETRO_TEXTURE.mapRadial : undefined
  // Lattice's dot field and dotted disc (plans/lattice/layout-1.md, section 1): the
  // field is the width's own dot set as an SVG data URI, the disc a WebP mask the
  // section inks. Its hero is 750 tall at the two narrow widths as well, where the
  // other templates draw 1024 and 844 (Paperback's is 750 there too, set below); the
  // desktop number (614 = 750 x .82) already agrees.
  // Backline's grain tile, for `BacklineGrain` (backlineArt.jsx); a URL, not a value any section computes with.
  if (T.name === 'Backline') vm.backlineGrain = BACKLINE_ART.grain
  if (T.name === 'Lattice') {
    vm.dotField = latticeDotField(Z.dev)
    vm.latticeDisc = LATTICE_ART
    if (cat === 'bio') {
      const bd = latticeBioDots(Z.dev)
      vm.bioDots = { uri: bd.uri, h: +(bd.h * (Z.dev === 'desktop' ? 0.82 : 1)).toFixed(2) }
    }
    if (cat === 'testimonials') {
      // The testimonials' own dot set: a 730-tall canvas the root paints (EncoreSection's root), tiled
      // down a taller section from its middle.
      const td = latticeTestiDots(Z.dev, vm.tx)
      vm.testiDots = { uri: td.uri, h: +(td.h * (Z.dev === 'desktop' ? 0.82 : 1)).toFixed(2) }
    }
    if (cat === 'header' && Z.dev !== 'desktop') vm.heroH = 750
  }
  // Paperback's layout-1 hero is 750 tall at the two narrow widths too, where the other templates
  // draw 1024 and 844; the desktop number (614 = 750 x .82, 1px under the frame's) already agrees,
  // so `WIDE.heroH`, the picker's aspect and the setup cards stay as they are (Lattice's verdict).
  if (T.name === 'Paperback' && cat === 'header' && d === 0 && Z.dev !== 'desktop') vm.heroH = 750
  // Headliner's is 900 at 768 and 390 (call 2 of session 0); its desktop stays at the aspect, 900 x .82 = 738, which
  // HeadlinerHero computes itself, since `WIDE.heroH` (614) is the other templates' and stays.
  if (T.name === 'Headliner' && cat === 'header' && d === 0 && Z.dev !== 'desktop') vm.heroH = 900
  // Backline's is 914.44 at 768 and 880 at 390 (call 2 of session 0: two frame numbers, not one); its desktop stays at the
  // frame's aspect, 975.30 x .82 = 799.74, which BacklineHero computes itself (`WIDE.heroH`, 614, is the other templates').
  if (T.name === 'Backline' && cat === 'header' && d === 0 && Z.dev !== 'desktop') vm.heroH = Z.dev === 'tablet' ? 914.44 : 880
  // Midcentury's is 1024 at 768 and 844.4 at 390 (call 2 of session 0: the frames' own, the 390 one the 513 drawing at 0.76); its
  // desktop stays at the frame's aspect, 900 x .82 = 738, which MidcenturyHero draws itself (its rows are frame px in cqw).
  if (T.name === 'Midcentury' && cat === 'header' && d === 0 && Z.dev !== 'desktop') vm.heroH = Z.dev === 'tablet' ? 1024 : 844.4
  // Paperback's layout-2 hero (208:63533 · 208:8362 · 208:12410) takes no `heroH`: its height is its content's, the frame's paddings,
  // bar and card rows in cqw (972 x .82 = 797.04 / 1080 / 888 with the seeds), so a wrapped name grows it (section 1, which replaces
  // session 0's 1080 / 888).

  // §4.8 — `navSections` is `{ cat, label }`, the label being the visitor's
  // word for the section (`navLabel()`, §4.3a) and never the sidebar's, and a
  // nav link keeps the target as `to` so the published page can scroll to it.
  //
  // §10.2 also collapsed mobile to the fixed triple regardless of navMode. That
  // rule was about a horizontal bar, which cannot carry nine section links at
  // 390px — the burger panel is a column and has the room, so mobile now shows
  // the artist's own sections like every other width.
  //
  // Minimal's Music / Gigs / About name no category, so one can resolve to
  // nothing. The footer's rule applies (§4.3a): the canvas keeps the label and
  // the published page leaves it out, before navEms below measures the row.
  //
  // Two lists (plans/sticky-nav.md): `barLinks` is what a bar that draws links prints, and follows the layout's resolved
  // `navMode`; `navLinks` is the menu behind the button, and follows a *stored* one alone, else every section.
  const linksOf = (mode) => (mode === 'minimal'
    ? minimalNav(navSections).filter((l) => !live || l.to)
    // `themedNavLabel` is `n.label` everywhere but Headliner's, Lattice's, Backline's and Paperback's map, which says `Shows` on every layout of those templates.
    : navSections.map((n) => ({ label: themedNavLabel(T.name, n.cat), to: n.cat })))
  vm.barLinks = linksOf(vm.navMode)
  vm.navLinks = linksOf(cat === 'header' ? c.navMode : vm.navMode)
  // Backline's layout-1 bar alone carries the name and, at desktop, those links (JP-193 · JP-194, user call, 2026-11-30):
  // `blNav` is its fit, resolved here because the section has no effect to measure with (`backlineNavFit`, data.js). A key of
  // its own, not `navEms` / `navNameEms`: the other layouts' blocks test whether those are set.
  if (cat === 'header' && d === 0 && T.name === 'Backline') {
    vm.blNav = backlineNavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // Headliner's layout 1 draws a red square beside the name in its header and its footer, the frames' `KAI` over `MER` (1:4485 ·
  // 1:5485): the first three letters of the name's first and last word, upper-case. A one-word name stands alone; a clamp's `…`
  // and any mark that is not a letter or a digit is not a letter of it. Composed here, not in EncoreSection (the hero's numeral
  // is a field and the calendar's disc is `vm.initials`).
  if (T.name === 'Headliner') {
    const words = String(vm.brand || '').split(/\s+/).map((w) => [...w].filter((ch) => /[\p{L}\p{N}]/u.test(ch))).filter((w) => w.length)
    vm.monogram = (words.length > 1 ? [words[0], words[words.length - 1]] : words).map((w) => w.slice(0, 3).join('').toUpperCase())
  }
  // …and its header bar is that square, the name, the links and Book Now (JP-200 · JP-201): `hlNav` is the fit (`headlinerNavFit`).
  if (cat === 'header' && d === 0 && T.name === 'Headliner') {
    vm.hlNav = headlinerNavFit({
      dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? ''), logo: vm.monogram.length > 0,
    })
  }
  // …and Lattice's (JP-237 · JP-238, user call, 2026-12-03): the wordmark, the links at desktop, Book Now and the menu button.
  if (cat === 'header' && d === 0 && T.name === 'Lattice') {
    vm.ltNav = latticeNavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // …and Paperback's (JP-230 · JP-231, QA round 2, user call, 2026-12-04): the name and its small line, the link pills at
  // desktop, Book Now and the menu button (`paperbackNavFit`).
  if (cat === 'header' && d === 0 && T.name === 'Paperback') {
    vm.brandTag = String(cv('brandTag', BRAND_TAG_PAPERBACK)).trim()
    vm.pbNav = paperbackNavFit({
      dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? ''), tag: vm.brandTag,
    })
  }
  // …and Midcentury's (section 1, 2026-12-11): the mark and the name, the links at desktop, Book now and the menu button.
  if (cat === 'header' && d === 0 && T.name === 'Midcentury') {
    vm.mcNav = midcenturyNavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // …and Paperback's layout 2 (section 1, section call 1, user call 2026-12-14): the wordmark, the plain links at desktop, Book now and the
  // outlined `Menu` pill (`paperback2NavFit`). It takes the place of `centredNavFit`'s `navBar`, below.
  if (cat === 'header' && d === 1 && T.name === 'Paperback') {
    vm.pb2Nav = paperback2NavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // …and its layout 3 (plans/paperback/layout-3.md, section 1, call 5): the same row in the frame's capsule (`paperback3NavFit`).
  if (cat === 'header' && d === 2 && T.name === 'Paperback') {
    vm.pb3Nav = paperback3NavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // …and Midcentury's layout 2 (plans/midcentury/layout-2.md, call 4 A, user call 2026-12-16): the name alone, the plain links at
  // desktop, the outlined Book now and the outlined `Menu` pill (`midcentury2NavFit`). It too takes the place of `centredNavFit`'s `navBar`.
  if (cat === 'header' && d === 1 && T.name === 'Midcentury') {
    vm.mc2Nav = midcentury2NavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // …and Headliner's layout 2 (plans/headliner/layout-2.md, section 1): the name alone, the plain links at desktop, the solid Book now and the
  // outlined `Menu` box (`headliner2NavFit`), in the same place.
  if (cat === 'header' && d === 1 && T.name === 'Headliner') {
    vm.hl2Nav = headliner2NavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // …and Backline's layout 2 (plans/backline/layout-2.md, section 1): the name and its dot, the plain links at desktop, the ink Book now and the
  // outlined `Menu` box (`backline2NavFit`), in the same place.
  if (cat === 'header' && d === 1 && T.name === 'Backline') {
    vm.bl2Nav = backline2NavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // …and Lattice's layout 2 (plans/lattice/layout-2.md, call 4): the name alone, the plain links at desktop, the pale Book now and the outlined `Menu` box
  // (`lattice2NavFit`), in the same place, from the session that draws its header.
  if (cat === 'header' && d === 1 && T.name === 'Lattice' && LT2_STAGES.has('header')) {
    vm.lt2Nav = lattice2NavFit({ dev: Z.dev, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? '') })
  }
  // How wide Lime's one row of nav links wants to be, in ems of its own type:
  // every label in Bebas Neue plus the frame's 23/24 gap between each, with 1%
  // spare. NavBar divides the room it has by this, so the links drop below
  // `s.list` only when the artist's section names would otherwise wrap the
  // capsule onto a second row. Floored at 1 so an empty nav divides by nothing
  // worse than itself. Grunge draws the same capsule over the same links in
  // Anton, untracked (its mode states 0), so it takes the same sum off that
  // face's table. Undefined on the rest, which draw no capsule.
  // Its labels are set at 0.75 of the row's size (`faced` in EncoreSection —
  // Anton standing in for Stones Crush), while the gaps stay the row's ems.
  // Grunge's layout-2 capsule (964:64618) gaps its links a fixed 18 at 16px
  // type and again at 13, and its layout-3 one (964:68686) at 20 and 14, so
  // there the sum is the labels alone and HeaderV1 / HeaderV2 add the gaps as
  // a fixed box beside the capsule's padding. Its layout-4 capsule (964:72944)
  // gaps them a fixed 23 at 20px type, and NavBar's `links` takes them off the
  // row the same way.
  // Editorial's capsule (964:58612 "Frame 50") is Lime's again, in Gloock
  // (`gloockEms`, the face standing in for Fisterra Fora) at 0.967 of the
  // token (`faced`), the way Grunge's Anton is at 0.75, but its links are
  // Label/SM 16 where Lime's are Display/List 24, still 23 apart — so its gap
  // is 23/16 of the row's size. Its layout-2
  // capsule (964:64599) is Grunge's instead, a fixed 18 at 16px type and at
  // 13, so there the sum is the labels alone, and so is its layout-3 one
  // (964:68718), at the same sizes. Its layout-4 capsule (964:73038) is
  // Grunge's layout-4 one: Label/MD links a fixed 23 apart at 20px type, so
  // there too the sum is the labels alone and NavBar's `links` takes the gaps.
  // Pop's capsule (964:58624 "Frame 49") is Editorial's: Label/SM 16 links 23
  // apart, so 23/16 of the row's size, in Titan One (`titanEms`, the face
  // standing in for Chunko Bold Demo) at 0.98 of the token (`faced`), the way
  // Grunge's Anton is at 0.75. Its layout-2 capsule (964:64561) is Grunge's,
  // a fixed 18 at 16px type and at 13, so there the sum is the labels alone,
  // and so is its layout-3 one (964:68751), at the same sizes. Its layout-4
  // capsule (964:73128) is layout 1's again — Label/SM 16 links a fixed 23
  // apart, which the em reading is at the cap — so it keeps 23/16 and passes
  // NavBar no `links` (plans/pop/layout-4.md, section 1).
  const navFace = T.name === 'Lime' ? bebasEms : T.name === 'Grunge' ? (x) => antonEms(x, 0) * 0.75
    : T.name === 'Editorial' ? (x) => gloockEms(x) * 0.967 : T.name === 'Pop' ? (x) => titanEms(x) * 0.98
    : T.name === 'Lattice' ? latticeEms : null
  const navGapEm = T.name === 'Editorial' ? (d >= 1 ? 0 : 23 / 16) : T.name === 'Pop' ? (d === 1 || d === 2 ? 0 : 23 / 16)
    : T.name === 'Grunge' && d >= 1 ? 0 : 23 / 24
  vm.navEms = navFace
    ? Math.max(1, +((vm.barLinks.reduce((w, l) => w + navFace(l.label), 0)
      + Math.max(0, vm.barLinks.length - 1) * navGapEm) * 1.01).toFixed(3))
    : undefined
  // What the rest of Lime's layout-2 nav spends beside those links, in the same
  // Bebas ems: the name at Label/LG, and Listen plus the pill's label at
  // Label/SM. That bar centres the name between two cells, so HeaderV1 sizes
  // its links against the whole row less these rather than against one cell,
  // which the seeded nine could only fill on two rows. Grunge's layout 2 is
  // that bar in Anton at 0.75, so it takes the same two off `navFace`.
  // Editorial's display face is its label face, so `navNameEms` is also the
  // hero title's width in ems: HeaderV0 fits the title to its column with it.
  // So does HeaderV3's `s.limeTree` h1 at 768 under Lime, Grunge, Editorial
  // and Pop (JP-109), to the room beside the seal, where it is the name's
  // line in each template's own face.
  vm.navNameEms = navFace ? +navFace(vm.brand).toFixed(3) : undefined
  // The name's widest word in the same ems (JP-062): the layout-3 portrait
  // card wraps the name between words at its content box plus half its
  // padding each side, and shrinks it only when one word would not fit
  // there — `titleWordEms`' rule, never breaking inside a word. `navFace` is
  // the display face at its nominal size, so HeaderV2 fits the unfaced size
  // and `faced()` stays outside the fit. Editorial's other titles that wrap
  // between words read it too: HeaderV0's at 390 (JP-086); and so do the
  // layout-2, -3 and -4 titles under Lime, Grunge and Editorial, at every
  // width: HeaderV1's `s.limeTree` block (JP-092), HeaderV2's h1 beside that
  // card (JP-102) and HeaderV3's (JP-109, Editorial's alone before it), each
  // fitted to its own column, HeaderV3's at 768 to the room beside the seal —
  // and under Pop, whose layouts 2, 3 and 4 take all three blocks, in Titan.
  vm.cardNameEms = navFace ? +Math.max(0, ...vm.brand.split(/\s+/).map(navFace)).toFixed(3) : undefined
  vm.navCtaEms = navFace ? +(navFace(vm.cta1) + navFace(vm.cta2)).toFixed(3) : undefined
  // The header's name, fitted to the share of the header a title may take
  // (plans/header-fit.md): `titleK` is the fraction of the layout's own size
  // (1 for a name that fits, which is every seed), held at `titleFloor` of it at
  // the least. Retro has no `navFace`, and gets none here, since its other
  // branches test whether `navNameEms` is set; this reads Fraunces on its own.
  if (cat === 'header') {
    // Lattice's title is set 0.004em open (LatticeHero), which its table (measured at no tracking) lacks.
    // Paperback's is set -0.035em (the frames' tracking, which its table, measured at none, lacks).
    // Its layout 2's is tracked -4.2 % and capitals (`lt2NameEms`).
    const face = T.name === 'Lattice' && d === 1 ? lt2NameEms : T.name === 'Lattice' ? (x) => latticeEms(x) + 0.004 * [...x].length
      : T.name === 'Paperback' ? (x) => bricolageEms(x) - 0.035 * [...x].length
      // Headliner's name is Anton at -0.005em (the frame's -1.3392 px at 267.84), at the face's own size: no `navFace`, which
      // no Headliner site reads, and no 0.75 (that is Grunge's stand-in for Stones Crush).
      : T.name === 'Headliner' ? (x) => antonEms(x, -0.005)
      // Backline's is TT2020, monospaced: 0.502 em a character (0.547 less the frames' -0.045em), no table.
      // Layout 2's name counts the letters TT2020 lacks at the fallback face's width, since its last word may not break from the dot.
      : T.name === 'Backline' ? (d === 1 ? bl2NameEms : ttEms)
      // Midcentury's is League Spartan Bold, upper-cased by CSS and tracked +0.005em, which its table (read at none) lacks.
      : T.name === 'Midcentury' ? (x) => spartanEms(x.toUpperCase()) + 0.005 * [...x].length : (navFace ?? frauncesEms)
    const words = vm.brand.split(/\s+/).filter(Boolean).map((w) => face(w))
    // Layouts 1 and 2 end the name in the template's dot (a cell of its own, BacklineHero, BacklineHero2), which stays with the last word.
    if (T.name === 'Backline' && (d === 0 || d === 1) && words.length) words[words.length - 1] += ttEms('.')
    // Headliner's desktop name leaves the tagline over it its room (JP-199).
    // Midcentury's name stands in a fixed cell, which holds it to one line at 1440 and 390 and two at 768 (MIDCENTURY_NAME_ROOM).
    const tagRoom = T.name === 'Headliner' && d === 0 && Z.dev === 'desktop' && (vm.tagline || vm.subtitle) ? HEADLINER_TAG_ROOM
      : T.name === 'Midcentury' && d === 0 ? MIDCENTURY_NAME_ROOM[Z.dev] : undefined
    // Midcentury's hero is a stage whose every length is a share of its width (MidcenturyHero sets the name in `cqw` too), so its
    // fit is read at the frame's own width: a narrower canvas shrinks the cell and the name together.
    // So are Paperback's layout-2 hero (PaperbackHero2), Headliner's (HeadlinerHero2) and Backline's (BacklineHero2).
    // Lattice's layout 2 stands a two-word name one word to a line, and wraps any other (user call, 2026-12-23).
    if (T.name === 'Lattice' && d === 1) vm.lt2Split = words.length === 2
    ;[vm.titleK, vm.titleFloor] = titleFitK(T.name, d, Z.dev, words, face(' '), T.name === 'Midcentury' || ((T.name === 'Paperback' || T.name === 'Headliner' || T.name === 'Backline' || T.name === 'Lattice') && d === 1) || (T.name === 'Paperback' && d === 2) ? undefined : pageW, tagRoom,
      vm.lt2Split ? false : undefined)
  }
  // Headliner's layout-2 hero draws its block arrow while the copy leaves it room (section 1, user call 2026-12-18).
  if (cat === 'header' && d === 1 && T.name === 'Headliner') {
    vm.hl2Arrow = Z.dev === 'desktop' && headliner2Arrow({
      name: vm.heroTitle, k: Math.max(vm.titleK, vm.titleFloor), line: [vm.availability, vm.location].filter(Boolean).join(' — '),
    })
  }
  // Lattice's layout-2 hero draws its crosshair while the availability line leaves it room (its section 1).
  if (cat === 'header' && d === 1 && T.name === 'Lattice') {
    vm.lt2Cross = Z.dev === 'desktop' && lattice2Cross({
      name: vm.heroTitle, k: Math.max(vm.titleK, vm.titleFloor), split: vm.lt2Split, sub: vm.subtitle, line: [vm.availability, vm.location].filter(Boolean).join(' — '),
    })
  }
  // Tablet and phone keep the menu button and Book Now alone (header-nav ticket, 2026-11-11). The desktop bar of layouts 1 to 4
  // carries the name and the links again: `navBar`, below the chips, and the newer five's layout-1 fits above (plans/sticky-nav.md).
  // The header's two CTAs point at a section as well: Book Now at wherever the
  // page takes a booking, Listen at wherever it plays something (§4.3a).
  vm.bookTo = firstPresent(CTA_TARGETS.book, navSections)
  vm.listenTo = firstPresent(CTA_TARGETS.listen, navSections)
  // The pricing cards' own pills book too, but they cannot book at themselves:
  // `pricing` is the last resort in CTA_TARGETS.book, so on a page with neither
  // a form nor a calendar the pill would scroll the visitor to the section they
  // are already reading. Dropping it leaves `undefined`, and BookPill's own rule
  // — no target, no link — keeps the pill the picture it is today.
  vm.tierBookTo = firstPresent(CTA_TARGETS.book.filter((x) => x !== 'pricing'), navSections)
  // Every package's pill label, per layout (JP-070): layout 1's "Book Now",
  // layout 3's "Book", layout 4's frame's "Star Enquiry" read as "Start". An
  // emptied one drops the pill. Uncased, the footer's rule: the pill sets it
  // in the display face with no text transform, and casing it would shout on
  // Pop. Layout 2's plan card reads its own `cta`.
  vm.tierRowCta = cv('rowCta', price3 ? price3.rowCta : d === 2 ? PRICING_ROW_CTA_3 : d === 3 ? PRICING_ROW_CTA : d === 0 && (T.name === 'Paperback' || T.name === 'Headliner' || T.name === 'Backline' || T.name === 'Midcentury') ? PRICING_ROW_CTA_PAPERBACK : 'Book Now')
  // The label's width in the display face's ems (`navFace`, undefined where a
  // template has no advance table). Editorial's layout-1 deck fits its pill's
  // label to the card (plans/editorial/display-face.md, step 4): Gloock sets
  // the seeded BOOK NOW 104.8 wide at 768, where Fisterra's is 88, and the
  // pill came to 186.8 in a 182.7 card, so the seed wrapped.
  vm.tierRowCtaEms = navFace ? +navFace(vm.tierRowCta).toFixed(3) : undefined

  // chips — TAGS, one per palette tag hue. A template whose Figma mode names
  // each tag's ink (`sem.tagFg`, parallel to `tags`) takes it; contrast()'s
  // black-or-white is the fallback, and is wrong on both of Lime's seats.
  // These are colour seats and nothing else (JP-037): `s.chips[3].bg` and
  // friends are read across the header, media, map and pricing, so the list
  // keeps TAGS' length and order and carries no label.
  vm.chips = TAGS.map((_, i) => {
    const cbg = T.tags[i % T.tags.length]
    return { bg: cbg, fg: T.sem?.tagFg?.[i % T.tags.length] ?? contrast(cbg) }
  })
  // The chip rows print the artist's tags — the header's, which the bio reads
  // through `identity` as it reads the kicker — each seated on `vm.chips` by
  // index, wrapping. `showTags` travels with them, and an emptied list hides
  // the row as Hide does: every reader of it is a chip-row gate, and a row of
  // none would still spend its gap and padding.
  const tagList = songTags(own.tags !== undefined ? own.tags : tagLabelsSeed(T.name, d))
  vm.tagChips = tagList.map((t, i) => ({ label: cased(t), ...vm.chips[i % vm.chips.length] }))
  vm.showTags = tagList.length && own.showTags !== 'hide' ? 'show' : 'hide'

  // The classic five's desktop bar at header layouts 1 and 4 (plans/sticky-nav.md, phase 1): its fit (`classicNavFit`) and its
  // colours. Where `inline` is false, or at any other width, the bar is the menu button and Book Now. The colours are resolved
  // at every width, for the pinned capsule (`vm.stuck`, phase 4), which stands on them where the hero bar had no ground:
  // Retro's takes its menu's dark one, and Pop's layout-1 glass turns solid violet under the same lime.
  if (cat === 'header' && (d === 0 || d === 3) && ['Retro', 'Lime', 'Grunge', 'Editorial', 'Pop'].includes(T.name)) {
    const retro = T.name === 'Retro'
    const grunge = T.name === 'Grunge'
    const cream = '#FBF6EA'          // Retro's `sem/text/2`, one step over `paper`
    const first = d === 0
    // Layout 4's Editorial and Pop capsules are a Scheme 1 node inside a Scheme 3 header; Pop's layout 1 is a glass layer
    // on Scheme 3 (no `fill`: NavBar draws it).
    const nested = T.name === 'Editorial' || T.name === 'Pop' ? (first ? null : vm.onScheme[1]) : null
    const ink = retro ? cream : nested ? nested.tx : !first ? vm.tx : grunge ? vm.tx : T.name === 'Pop' ? vm.onScheme[3].ac : vm.paper
    const fill = retro || (T.name === 'Pop' && first) ? null : nested ? nested.bg : T.name === 'Editorial' ? vm.box3 : vm.bg
    vm.stuck = { fill: fill ?? (retro ? vm.mapBg : vm.tx), ink }
    if (Z.dev === 'desktop') {
      vm.navBar = {
        ...classicNavFit({
          theme: T.name, design: d, pageW, face: navFace ?? antonEms, name: vm.brand, links: vm.barLinks.map((l) => l.label),
          cta: String(vm.cta1 ?? ''), labelLg: vm.labelLg, labelMd: vm.labelMd, labelSm: vm.labelSm, list: vm.list,
        }),
        fill,
        ink,
        nameInk: grunge && first ? vm.ac : ink,
        ruleInk: retro ? vm.chips[3]?.bg || vm.ac : null,
        // Retro's layout-4 frame (964:72511) shows no globe before the name: its own is drawn #111111 on the dark
        // photograph. The hero keeps its seat, so the name stays where the frame has it (JP-251).
        globe: retro && !first ? 'hidden' : null,
      }
    }
  }
  // …and the newer five's layout 4 in the same shape (phase 3), on the header's own ground and ink. Their layout 1 takes no
  // `navBar`: it has the fits of its own above. `classicNavFit` measures these five in their own faces.
  const ownBar = ['Lattice', 'Paperback', 'Headliner', 'Backline', 'Midcentury'].includes(T.name)
  if (cat === 'header' && Z.dev === 'desktop' && d === 3 && ownBar) {
    vm.navBar = {
      ...classicNavFit({
        theme: T.name, pageW, name: vm.brand, links: vm.barLinks.map((l) => l.label), cta: String(vm.cta1 ?? ''),
        logo: vm.monogram?.length > 0,
      }),
      fill: vm.bg, ink: vm.tx, nameInk: vm.tx,
    }
  }
  // …and all ten at layouts 2 and 3, whose bar is the links' capsule, the centred name, Listen and Book Now (phases 2 and 3).
  // Its colours are the capsule's and the name's own tokens, read where today's menu-button bar reads them.
  if (cat === 'header' && Z.dev === 'desktop' && (d === 1 || d === 2) && !vm.pb2Nav && !vm.pb3Nav && !vm.mc2Nav && !vm.hl2Nav && !vm.bl2Nav && !vm.lt2Nav) {
    vm.navBar = centredNavFit({
      theme: T.name, design: d, pageW, face: navFace ?? antonEms, name: vm.brand, links: vm.barLinks.map((l) => l.label),
      listen: String(vm.cta2 ?? ''), cta: String(vm.cta1 ?? ''), labelLg: vm.labelLg, labelMd: vm.labelMd, labelSm: vm.labelSm,
      logo: vm.monogram?.length > 0,
    })
  }
  // The pinned bar's ground where the classic capsule above does not set it (`StuckBar`). Layouts 2 and 3, and the newer
  // five's layout 1, are a band in the section's own ground over a hairline; Retro's layout 3 sets its name in cream on the
  // photograph, so its band takes the ink. The newer five's layout 4 is a capsule on their ground, and Retro's layouts 5 and
  // 6, whose bars are white on the photograph, one on its menu's dark ground.
  if (cat === 'header') {
    if (d === 1 || d === 2 || (d === 0 && ownBar)) {
      vm.stuck = { band: true, fill: vm.bg, line: vm.line, nameInk: T.name === 'Retro' && d === 2 ? '#111111' : null }
      // Midcentury's layout-1 band takes its hero bar's own hairline, which each master binds apart: `grid/line` at 1440, the
      // clay `sem/tag/3/bg` at 768 and 390 (MC_HAIR, EncoreSection).
      if (T.name === 'Midcentury' && d === 0) vm.stuck.line = Z.dev === 'desktop' ? '#D9C4A8' : vm.onScheme[4].bg
    } else if (d === 3 && ownBar) vm.stuck = { fill: vm.bg, ink: vm.tx }
    // Paperback's layout 3 floats its hero's own capsule, which StuckBar draws from `vm.pb3Nav`.
    if (vm.pb3Nav) vm.stuck = { fill: '#FFFFFF', ink: vm.tx }
    if (d >= 4) vm.stuck = { fill: vm.mapBg, ink: '#FBF6EA' }
  }

  // §10.2 — the Book Now pill is accent-coloured type on a second palette hue,
  // not on the accent itself. The reference uses the palette's lightest hue
  // (Retro's mustard) so the pill reads as a highlight; the accent is kept as
  // the type only while it stays legible against it.
  const pillBg = T.tags
    .filter((h) => h !== bg && h !== ac)
    .reduce((best, h) => (lum(h) > lum(best) ? h : best), T.tags.find((h) => h !== bg && h !== ac) || T.tags[0])
  vm.pillBg = pillBg
  vm.pillFg = Math.abs(lum(pillBg) - lum(ac)) > 0.22 ? ac : contrast(pillBg)
  // A template whose Figma mode names its button pair takes it instead. Lime's
  // two tag seats leave the walk above only its box1 olive, dark on the dark
  // page — and its frames draw every pill in active/bg with active/text anyway.
  if (T.sem?.activeBg) {
    vm.pillBg = T.sem.activeBg
    vm.pillFg = T.sem.activeFg
  }

  // bio
  vm.bioP1 = cv('para1', defSeed('bioP1', T.name, d))
  // JP-037 — layout 2's foot row. The frame sets the line two-tone, its first
  // three words in the accent; split here, since EncoreSection composes
  // nothing. A line of three words or fewer is all lead. The pill is uncased.
  const credit = String(cv('credit', BIO_CREDIT) ?? '').trim().split(/\s+/).filter(Boolean)
  vm.bioCredit = { lead: credit.slice(0, 3).join(' '), rest: credit.slice(3).join(' ') }
  // A layout-2 bio with a tree of its own (`copy2`): its words, undefined everywhere else.
  const bio2 = cat === 'bio' ? copy2('bio', T.name, d) : undefined
  vm.bioCta = cv('cta', d === 0 && (T.name === 'Paperback' || T.name === 'Backline') ? BIO_CTA_PAPERBACK : bio2?.cta ?? bio3?.cta ?? BIO_CTA)
  // Paperback's layout-2 bio (plans/paperback/layout-2.md, section 2): its three cards, `c.kinds` or the frame's three (KINDS_PAPERBACK; the
  // `songs` rule, blank rows dropped before anything numbers or colours them; repeaterRows reads the same seed), and its pill's target, the
  // pricing section, else the form, else the calendar (section call 2).
  // Midcentury's layout-2 cells (plans/midcentury/layout-2.md, section 2) are the same rows on the same seed; it draws no pill.
  if (bio2) {
    vm.bioKinds = (Array.isArray(c.kinds) ? c.kinds : KINDS_PAPERBACK).filter((r) => r && !blankRow(r, KIND_KEYS))
      .map((r) => ({ title: String(r.title ?? '').trim(), sub: String(r.sub ?? '').trim() }))
    if (bio2.cta) vm.bioCtaTo = firstPresent(BIO2_CTA_TARGETS, navSections)
  }
  // …and its layout-3 pass's `Say hi`, a link to the enquiry form, else the calendar.
  if (bio3) vm.bioCtaTo = firstPresent(BIO3_CTA_TARGETS, navSections)
  // JP-059 — layout 2's pill over the paragraph; `labelStyle` cases it.
  vm.bioTag = cv('tag', BIO_TAG)
  vm.bioP2 = cv('para2', defSeed('bioP2', T.name, d))
  // Backline's layout-1 lead carries a hand-drawn underline (the frame's, under `reading rooms`, the two words before its dash): it is the last two
  // words ahead of the lead's first spaced dash, so it follows the artist's copy. {pre, mark, post} split the string without changing it; null
  // when the lead has no spaced dash with two or more words before it, or the two words run past 21 characters.
  vm.bioMark = null
  if (T.name === 'Backline' && cat === 'bio' && d === 0 && vm.bioP1) {
    const text = String(vm.bioP1)
    const dash = /\s[—–-]\s/.exec(text)
    if (dash) {
      const before = text.slice(0, dash.index).replace(/\s+$/, '')
      const m = /(\S+\s+\S+)$/.exec(before)
      // two words of at most 21 characters between them: a longer pair, set nowrap, would run past the 390 column (342 / 15.56 = 21.98)
      if (m && m[1].length <= 21) vm.bioMark = { pre: before.slice(0, m.index), mark: m[1], post: text.slice(m.index + m[1].length) }
    }
  }
  // Layout 3's first stat, seeded with the frame's "June 2021"; an emptied
  // string is what tells the ID card not to draw the column.
  vm.since = cv('since', DEFS.since)
  // JP-071 — layout 3's ID card labels and the Genres line, the frames' words
  // as seeds, uncased (the card's chip face cases them). Every frame breaks a
  // stat label before its last word, so that break is composed here, the
  // one-composed-line rule, and a one-word label stays one line. Emptied, a
  // label is '' and the card draws its value alone.
  const breakLast = (v) => String(v ?? '').trim().replace(/\s+(\S+)$/, '\n$1')
  vm.sinceLabel = breakLast(cv('sinceLabel', BIO_SINCE_LABEL))
  vm.roleLabel = breakLast(cv('roleLabel', BIO_ROLE_LABEL))
  vm.baseLabel = breakLast(cv('baseLabel', BIO_BASE_LABEL))
  vm.aboutLabel = cv('aboutLabel', BIO_ABOUT_LABEL)

  // media
  // JP-095 (a) — layout 2's fan chip. (The kicker, "● Popular" and the counter
  // over the list were removed 2026-11-12: notes/media.md.)
  vm.mediaChip = cv('chipLabel', MEDIA_CHIP_LABEL)
  // vm.nowPlaying is resolved under `tracks` below, because it reads them.
  // The Soundcloud button's destination, and the whole of its `live` seam.
  // Normalised to an absolute URL: the published tab carries a <base href> to
  // the opener, so a schemeless "soundcloud.com/kai" would resolve against the
  // builder and open it instead. An empty field leaves the pill a picture —
  // except under Lime, whose layout 1 draws the pill only when this is filled.
  vm.soundcloud = extUrl(cv('soundcloud', ''))
  // Lime layout 1's pill, which is its frame's Book Now on vm.bookTo rather
  // than the Soundcloud button (JP-034). `media` is not in CTA_TARGETS.book, so
  // bookTo needs no self-exclusion here. Uncased, vm.footerCta's rule — it is
  // the same pill — and an emptied label drops it, the footer's rule again.
  vm.mediaCta = cv('cta', 'Book Now')

  // tracks — the media player's *array* of { title, sub, image, audio } on
  // `c.tracks` (TracksField); an absent key means the seeded TRACKS, dressed
  // under Retro in RETRO_TRACK_ART. `n` is naively '0'+index in both.
  //
  // Per-row artwork is never re-seeded by index once the array exists: a row
  // inserted third would otherwise steal track three's photograph. `img` is
  // `null` — not undefined — wherever a row has no art of its own, because
  // Photo falls back to the section photo on undefined alone, and the row must
  // not inherit one. (The media player has no section photo left to inherit;
  // the sentinel stays because the rule is Photo's, not this section's.)
  //
  // `src` is the row's sound file, and the whole of the media player's audio
  // seam (§10.2a): the published player loads it into its one <audio> element,
  // and a row without one is unplayable rather than silent-but-selected. A
  // typed address is normalised through extUrl for the same <base href> reason
  // as the Soundcloud button, in its web-only mode — a mailto: or tel: cannot
  // play, and an address extUrl refuses is the no-audio row, not a broken one;
  // the seeds are already absolute. It follows the
  // artwork's rule about re-seeding by index, for the same reason.
  //
  // A row with nothing in it — no title, subline, art or sound — is dropped
  // before anything indexes the list (`blankRow()`, the JP-051 sweep, JP-048's
  // filter-first order), or it would be a card the published player loads
  // nothing into and a seat the fan and the transport step through.
  //
  // `sub` is the one subline the fitted layout 1 sets; `rel` is the same line
  // with the duration taken off it, for a design that columns the release and
  // the running time apart (media layout 2). The seeded shape is the only one
  // that knows both: TracksField has no duration field at all, so there `rel`
  // is just the row's own subtitle and equals `dur`.
  //
  // `byline` is media layout 2's bar line under the playing track's title,
  // "Kai Mercer · Single" in every frame (JP-097): the artist, then that
  // track's `rel`, the ` · ` going with an empty one. Composed here, the
  // testimonials' `byline` rule, and per track, because the bar names the
  // track it plays. Once the artist edits the list it is the row's whole
  // subtitle, "Kai Mercer · Single · 4:55", the line the row under it prints.
  // `nowPlaying.by` stays the artist alone: layouts 3 and 4 print it over
  // `rel` on a line of its own, and would print the release twice.
  const seedArt = defaultTrackArt(cat, T.name, d) ?? []
  const by = cased(artistName)
  const byline = (rel) => [by, rel].filter(Boolean).join(' · ')
  if (Array.isArray(c.tracks)) {
    // `row` is the track's place in `c.tracks`, which blank rows leave gaps in: the canvas editor's photo mark
    // names the row the panel edits, not the rank the page prints.
    // A layout 2 with a tree of its own (`media2`) splits a line that ends in a running time (`splitTrackSub`; Paperback's section call 3
    // (4), and Midcentury's user call, 2026-12-17), so its row prints the release under the title and the time in its column, as the
    // seeded rows do; `sub` stays the whole line. Everywhere else `rel` is `sub`.
    vm.tracks = c.tracks.map((t, row) => ({ t, row })).filter(({ t }) => !blankRow(t, TRACK_KEYS)).map(({ t, row }, i) => {
      const sub = (t?.sub ?? '').trim()
      const [rel, dur] = mediaOwn ? splitTrackSub(sub) : [sub, sub]
      return { row, n: '0' + (i + 1), name: cased(t?.title ?? ''), dur, sub, rel, byline: byline(rel),
               img: t?.image ?? null, src: uploadedAudio(t) || extUrl(t?.audio ?? '', true) || null }
    })
  } else {
    vm.tracks = tracksSeed(T.name, d).map(([name, dur, rel], i) => ({
      row: i, n: '0' + (i + 1), name: cased(name), dur, sub: `${rel} · ${dur}`, rel, byline: byline(rel),
      img: seedArt[i] ?? null, src: TRACK_AUDIO[i] ?? null,
    }))
  }
  vm.tracks3 = vm.tracks.slice(0, 3)
  if (media2 && T.name === 'Headliner') vm.tracks = vm.tracks.map((t) => ({ ...t, fanPos: t.img && t.img === seedArt[1] ? HL2_FAN_POS : seedFocus(t.img) }))
  // The track the player rests on (`mediaCueOf`, data.js): the second on layout 1 of Backline, Paperback, Headliner, Lattice and
  // Midcentury and the third on layout 2 of Paperback, Midcentury, Headliner, Backline and Lattice, while the list is still the sample one. `Media` reads it while the visitor has
  // chosen nothing.
  vm.mediaCue = cat === 'media' ? mediaCueOf(c, T.name, d) : 0

  // video — the artist's YouTube links, which layouts 2 and 4 both play
  // (plans/video.md, plans/video-youtube-4.md; notes/video.md, "YouTube links").
  // View All (call 3), JP-071's shape: the frame's words, uncased, dropped
  // when emptied.
  // Paperback's layout 2 (section 4) seeds the frame's case, `View all ›`, and adds the list's heading and the stage's Follow pill
  // (`listHeading`, `followCta`; VIDEO2_PAPERBACK, fieldSeed mirrors the first), the same shape: uncased, '' (not drawn) when emptied.
  // Follow goes where View all goes (`videoAllHref`).
  // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 4) and Headliner's (plans/headliner/layout-2.md, section 4) read the same three
  // keys off their own tables (`COPY2.video`, data.js).
  const video2 = copy2('video', T.name, d)
  vm.videoAll = cv('allCta', video2 ? video2.allCta : VIDEO_ALL)
  vm.videoListHeading = cat === 'video' && video2 ? String(cv('listHeading', video2.listHeading)).trim() : ''
  vm.videoFollow = cat === 'video' && video2 ? String(cv('followCta', video2.followCta)).trim() : ''
  // It goes to `channel` (the artist's YouTube channel, which VideosField
  // fills in); '' leaves it a label, on the canvas always.
  vm.videoAllHref = extUrl(c.channel ?? '')
  // Layouts 2 and 4 play the artist's YouTube links (`c.videos`, VideosField,
  // notes/video.md "YouTube links"), seeded VIDEO_SEED: VIDEOS' titles with no
  // link, each row showing its `art` until a link gives it a thumbnail.
  // `embed` is the player the published tab mounts on a click ('' for a link
  // that names no video, which stays a picture row), and `thumb` YouTube's own
  // picture of it. `line` is what the stage prints under the title: the row's
  // `desc`, else `by` + the channel name oEmbed gave for this very link
  // (`byFor`, so a changed link never shows the old channel). Artwork is
  // `null`, not undefined, wherever a row has none, because Photo falls back
  // to the *section* photo on undefined and a listed video must not inherit
  // the poster.
  // Paperback's layout 2 seeds its own five rows (`videoSeed`, VIDEOS_PAPERBACK2) and reads each row's parts apart: `desc` (the list's
  // release line), `meta` (its views line; the stage's follows the channel's name), `length` (the badge) and `by`, the channel name
  // oEmbed gave for this very link ('' else: the stage then names the artist). Uncased, '' when emptied; other designs ignore them.
  vm.videos = (Array.isArray(c.videos) ? c.videos : videoSeed(T.name, d)).filter((r) => !blankRow(r, VIDEO_KEYS)).map((r) => {
    const url = extUrl(r?.url ?? '')
    const thumb = youtubeThumb(url)
    const by = r?.by && r.byFor && r.byFor === youtubeWatch(url) ? String(r.by).trim() : ''
    const desc = String(r?.desc ?? '').trim()
    return {
      // `href` is the link as the artist gave it (extUrl'd), where a page
      // that cannot embed sends the visitor; '' when it names no video.
      title: cased(String(r?.title ?? '').trim()), embed: youtubeEmbed(url), thumb,
      href: youtubeParts(url) ? url : '',
      line: desc || (by ? `by ${by}` : ''),
      desc, by, meta: String(r?.meta ?? '').trim(), length: String(r?.length ?? '').trim(),
      img: thumb || (Number.isInteger(r?.art) ? seedArt[r.art] : null) || null,
    }
  })
  // Headliner's layout 2 (section 4): where each seeded thumbnail is cropped, undefined for a YouTube picture.
  // `videoAvatarSeed`: the avatar is the template's own portrait, not an upload.
  if (video2 && T.name === 'Headliner') vm.videoAvatarSeed = c.avatar === undefined
  if (video2 && T.name === 'Headliner') vm.videos = vm.videos.map((v) => ({ ...v, pos: v.img && !v.thumb ? HL2_VIDEO_POS[seedArt.indexOf(v.img)] : undefined }))
  // Backline's (section 4) the same, and the crop of its seeded avatar.
  if (video2 && T.name === 'Backline') {
    vm.videoAvatarPos = c.avatar === undefined ? BL2_VIDEO_AVATAR_POS : undefined
    vm.videos = vm.videos.map((v) => ({ ...v, pos: v.img && !v.thumb && seedArt.includes(v.img) ? BL2_VIDEO_POS : undefined }))
  }

  // The now-playing card is no longer content of its own: it names and shows
  // the track the player is on, which `Media` resolves from `vm.tracks`. What
  // is left here is the canvas's decorative clock — the frame draws a player
  // mid-song — and only while there is a song to be in the middle of. With no
  // tracks the clock stands at 00:00 under an empty bar on both surfaces, and
  // the card names `mediaEmpty`, the one message the empty list prints too.
  // `tracks3` is a prefix of `tracks`, so one test covers every design.
  // Its `by` is the artist alone, which layouts 1, 3 and 4 print. Layout 2's
  // bar prints the playing track's own `byline` instead (above, JP-097), and
  // this `by` only when there is no track to name.
  vm.mediaEmpty = 'No tracks yet.'
  // Paperback's layout-3 player follows the track it names (user call, 2026-12-28): its listed time is the clock's end, and the canvas's 1:30 stops there; a track
  // with no listed time stands at 0:00. `secs` is that time for the tree's marks, which take the audio's own length once it is known.
  if (media3) vm.tracks = vm.tracks.map((t) => ({ ...t, secs: clockSecs(t.dur) }))
  const cueSecs = media3 ? vm.tracks[Math.min(vm.mediaCue, vm.tracks.length - 1)]?.secs ?? 0 : 0
  vm.nowPlaying = vm.tracks.length
    ? media3 ? { at: Math.min(NOW_AT_PAPERBACK3, cueSecs), pct: 0, by } : { ...(media2 ? NOW_PLAYING_PAPERBACK2 : NOW_PLAYING), by }
    : { at: '00:00', of: '00:00', pct: 0, by }

  // pricing — the artist's own packages, else the seeded ones. The `songs`
  // rule again: an absent key means TIERS, an emptied array means no packages,
  // and there is no null sentinel. Everything the card prints comes off the row
  // now, where only the name and the price used to (t1n/t1p/…, gone).
  vm.pricingSub = cv('sub', defSeed('pricingSub', T.name, d))
  // §10.2 sets the small print in a warm grey well above `muted`'s 64%.
  vm.pricingSubFg = rgba(tx, 0.46)
  vm.tierUnit = cv('unit', price3?.unit ?? priceUnitSeed(T.name, d))
  // §10.2 layout 4 is the one design that prints no unit *after* its price: its
  // frame heads the price column with the kind of thing being sold instead
  // (SET / PROJECT), which is what the unit already names. So the same field is
  // read there, with its leading slash dropped — "/EVENT" over a numeral is a
  // suffix that has lost its number — and the label face upper-cases the rest.
  // One value for the whole section where the frame types a different word per
  // row; the field's hint says so.
  vm.tierKind = String(vm.tierUnit).replace(/^\s*\/\s*/, '')
  // §10.2 layout 3 stands a line under the title, where layout 1 heads the chip
  // row with the title alone and layout 2 puts its kicker above it. Layout 3
  // only, so an emptied field drops the line — the Soundcloud rule.
  vm.pricingIntro = cv('intro', PRICING_INTRO_3)
  // Layout 3's line beside the filter capsule (JP-046): the frame's own copy,
  // uncased like the intro above it, and an emptied field drops it.
  vm.pricingOffer = cv('offer', PRICING_OFFER)
  // §10.2 layout 2 stands a line of praise beside the plan. Layout 1 draws no
  // such line, so an emptied field simply drops it — the Soundcloud rule.
  vm.pricingQuote = cv('quote', DEFS.pricingQuote)
  // Layout 2's credit row and the pill beside the plan. Uncased, the footer's
  // rule: the pill has always drawn an uncased label.
  vm.pricingReviews = cv('reviews', PRICING_REVIEWS)
  vm.pricingRating = cv('rating', PRICING_RATING)
  // Paperback's layout-2 card words its pill `Enquire about this set` (section 7; fieldSeed mirrors it).
  vm.pricingCta = cv('cta', price2 ? price2.cta : PRICING_CTA)
  vm.pricingNote = cv('note', PRICING_NOTE)
  // Paperback's layout-2 pills under the stars line (`perks`, section call 7 (3)): the items as typed, uncased, blanks dropped, held to the
  // field's count; [] where no other design reads them.
  vm.pricePerks = price2
    ? String(cv('perks', price2.perks)).split(',').map((x) => x.trim()).filter(Boolean).slice(0, 3) : []
  // JP-095 (a) — layout 2's "WHAT’S INCLUDED", seeded in the capitals the frame
  // types and printed as typed. '' when emptied. (Its "[ PRICING ]" eyebrow was
  // removed 2026-11-12.)
  vm.featsLabel = cv('featsLabel', PRICING_FEATS_LABEL)
  // JP-125: layout 3 prints `featsLabel` over every package's features, and
  // its FEATURED badge is this, the same shape; '' drops the badge alone.
  vm.tierBadge = cv('badgeLabel', PRICING_BADGE)
  // A card's four colours, given the ground it stands on. Layout 1 walks that
  // ground round T.tags, one hue per card; layout 2 has a single card and pins
  // it, so both go through here and the pairing rule is written once.
  const tierHues = (card) => {
    // Each card carries a *second* hue. The price numeral, the tick, the
    // [ico] chip and the Book Now pill are all painted in it, and it is the
    // colour of the offset block behind the card too. The reference uses the
    // palette's gold for the olive and orange cards and the accent for the gold
    // one — which is exactly `pillBg`, unless the card already IS `pillBg`.
    const accHue = card === pillBg ? ac : pillBg
    // The reference inks the cards in the palette's cream and near-black, not
    // in pure white/black: contrast() picks the side, the palette the tone.
    const lightCard = contrast(card) === '#141414'
    const ink = lightCard ? vm.deep : vm.paper
    return {
      card,
      // Same caveat as `legible()` above: the second hue only reads while it
      // separates from the card it sits on. Retro's three clear it; a mid-tone
      // card in a pale palette does not, and there the card's own ink stands
      // in.
      acc: Math.abs(lum(accHue) - lum(card)) > 0.22 ? accHue : ink,
      cardFg: ink,
      // Only the light card drops its blurb and the price unit off full strength
      // in the reference; on the two dark ones they sit at the feats' cream.
      cardMut: lightCard ? rgba(ink, 0.72) : ink,
      // §10.2 layout 3 stands a FEATURED badge on the card, and the frame
      // paints it `sem/box/1` — which resolves to the card's own hue lifted a
      // ninth of the way towards its ink (#6D7040 on the olive row, which is
      // exactly #5B5E2E at 11% of #FBF6EA). An alpha rather than a mix, because
      // it composites to the same colour and is the shape every other lifted
      // token here already has (`soft`, `acFg12`, `deepFg25`).
      badge: rgba(ink, 0.11),
    }
  }
  // A package the artist added and left empty is not a package (JP-048): it is
  // dropped here, before the hue walk and `n`, on both surfaces, so the page is
  // exactly the page without it — the cards keep their hues, the chip row its
  // chips, and layout 3's FEATURED seat, with nothing ticked, lands on the last
  // real package. An absent key is tiersSeed()'s: TIERS, at layout 3 TIERS_3,
  // the frames' Duo / Trio / Band chips (JP-070), and at Lime's, Grunge's,
  // Editorial's and Pop's layout 1 TIERS_1, their frames' three occasions (JP-089),
  // and at Backline's, Headliner's and Lattice's TIERS_BACKLINE (JP-186, JP-209, JP-248) —
  // FORM_FIELDS_4's gate; tiersVal calls the same function.
  const tierList = (Array.isArray(c.tiers) ? c.tiers : tiersSeed(T.name, d)).filter((t) => !blankRow(t, TIER_KEYS))
  vm.tiers = tierList.map((t, i) => {
    // §10.2 paints the three cards in three different palette hues rather than
    // one accent. Walking T.tags backwards from index 3 lands on olive, gold,
    // orange under Retro — the reference order — and stays in-palette elsewhere.
    const card = T.tags[((3 - i) % T.tags.length + T.tags.length) % T.tags.length]
    const tags = songTags(t?.tags)
    const price = String(t?.price ?? '').trim()
    return {
      // `n` is the row's place in the WHOLE list, not on the filtered page. The
      // cards animate their background, so the renderer keys on it: a positional
      // key would let a filtered-out card's DOM node become its neighbour's and
      // cross-fade one card hue into another.
      n: i,
      // Backline's layout-1 ticket number (JP-185): that same place, from 001, so a filter renumbers nothing.
      no: String(i + 1).padStart(3, '0'),
      name: String(t?.name ?? '').trim(), price,
      // Layouts 1–3 print the price as a display-size `amount` between a small
      // `lead` and a small `tail` (JP-058, JP-074: priceParts()); `price` stays
      // whole for layout 4, the calendar's package card and its mailto, which
      // print it as typed.
      ...priceParts(price),
      blurb: String(t?.blurb ?? '').trim(),
      feats: tierFeats(t?.feats),
      // Raw casing, deliberately — the repertoire's rule: a lower-case theme
      // must not stop a chip from matching the tag it was derived from.
      tags,
      // The same tags, cased for printing. §10.2 layout 4 is the one design
      // that prints them *on* the package rather than deriving a filter row
      // from them, and `vm.tierChips` — the only other place they are ever
      // shown — is cased too. Composed here, since the renderer does no casing.
      tagLabels: tags.map(cased),
      // The artist's Featured tick (JP-048), which layout 3 seats its FEATURED
      // badge on while the filter leaves it on show. Not in TIER_KEYS, so a
      // ticked package with nothing else in it is still blank and dropped.
      featured: !!t?.featured,
      // Paperback layout 2's length line over the plan (`tierCols`); every other design ignores it.
      length: String(t?.length ?? '').trim(),
      ...tierHues(card),
    }
  })
  // The package Paperback's layout-2 card opens on, on the canvas and at rest on the published page (section call 7 (1)): the first ticked
  // Featured, else the first. An index into `vm.tiers`, read only there (its `tierRest` stays -1: that one indexes layout 1's chips).
  vm.tierShown = tierShownOf(tierList)
  // §10.2 layout 4 draws a package's features as a wrapped row of coloured
  // chips rather than a ticked list, walking the palette's tags the way
  // `vm.chips` does — its construction exactly, except that a
  // seat is indexed by the feature's position rather than built per feature:
  // the hue belongs to the seat (the media player's fan rule), so editing one
  // line cannot reshuffle a package's colours. Retro's first four are the
  // frame's own four, in its own order. Two known collapses, both TagChips'
  // and neither worth fixing: Retro's gold takes the dark ink where the frame
  // sets cream, and on Lime, Grunge and Pop one tag IS the page ground, so a
  // chip in that seat draws its box invisible and only its label shows.
  vm.tierFeatSeats = T.tags.map((h) => ({ bg: h, fg: contrast(h) }))
  // §10.2 layout 2's single big plan. Its card is a fixed composition, not the
  // selected package's: the hue belongs to the seat, the media player's fan
  // rule, or the one card would recolour on every toggle — and it opens on
  // whichever hue package 0 happened to draw. T.tags[1] is Retro's burnt orange,
  // the frame's own card, and it is a *tag* hue rather than the accent so that
  // the Book pill standing on it read on the undesigned templates, whose
  // BookPill branch painted `ac` on `acFg` (it went with the flat family, Pop's
  // layout-1 sweep). It is also what the card falls back to with no packages at all, so
  // the empty state and the filled one are the same composition.
  vm.tierHero = tierHues(T.tags[1 % T.tags.length])
  // §10.2 layout 3's rows are one hue doing two jobs: it outlines the plain
  // rows and fills the featured one, whose border is then that hue's own
  // second colour. Like `tierHero` it belongs to the seat and not to a
  // package — the frame paints its whole stack from `sem/stroke/2`, which
  // under Retro is T.tags[3], the olive.
  //
  // Unlike `tierHero` it has to read against the *page*, on both jobs: an
  // outline the ground swallows leaves the plain rows as loose type, and
  // a tag can BE the page ground (Grunge's fourth was its black, before its
  // Static Youth tokens left it two). So the walk starts at 3 and
  // takes the first tag that clears `tierHues`' own 0.22 — olive on Retro and
  // pale lime on Lime (both index 3), the stamp red on Grunge and the
  // terracotta on Editorial (index 3 of two seats is the second, and its
  // first, blush, is the one a shade off the paper). `ac` is the last resort
  // and no palette reaches it.
  const rowSeat = T.tags
    .map((_, i) => T.tags[(3 + i) % T.tags.length])
    .find((h) => Math.abs(lum(h) - lum(bg)) > 0.22) ?? ac
  vm.tierRow = tierHues(rowSeat)
  // The filter row above the cards, derived from the tags the artist typed the
  // way the repertoire's is — `label` cased for printing, `tag` raw for
  // comparing. It replaces TIER_MODES, which was a constant nothing could edit.
  // The tags alone, without `repChips`' leading All (JP-089, user call,
  // 2026-10-05): no pricing frame draws one, so the row rests with nothing lit
  // and every package on show, and a second press on the lit chip clears it.
  // The repertoire's row keeps its All, which its frames draw.
  vm.tierChips = repChips(tierList).slice(1).map((ch) => ({ ...ch, label: cased(ch.label) }))
  // The chip lit at rest, -1 for none (JP-089). Backline's, Headliner's, Paperback's and
  // Lattice's layout 1 rest on the first chip, as their frames do, but only while every
  // package carries that tag, so a lit tab never hides one (JP-186, user call, 2026-11-27,
  // amending JP-089 for Backline; JP-209, JP-223, JP-248 for the others; Midcentury's section 7, its frames' lit Solo).
  // Paperback's layout 3 rests on it too (plans/paperback/layout-3.md, section 7; user call, 2026-12-29).
  const restTag = vm.tierChips[0]?.tag.toLowerCase()
  vm.tierRest = cat === 'pricing' && (T.name === 'Backline' || T.name === 'Paperback' || T.name === 'Headliner' || T.name === 'Lattice' || T.name === 'Midcentury') && (d === 0 || price3) && vm.tierChips.length > 1
    && tierList.every((t) => songTags(t?.tags).some((g) => g.toLowerCase() === restTag)) ? 0 : -1

  // repertoire — the artist's own list, else the seeded one. The semantics are
  // `images`, not `image`: an emptied array is already distinguishable from an
  // absent key, so only an absent key falls back and no null sentinel is needed.
  // A row with nothing in it is dropped first (`blankRow()`, the JP-051 sweep),
  // or it would be an empty clickable row the heading's count claims as a song.
  // A layout 2 with a tree of its own seeds its frame's ten and two more (`songSeed`, SONGS_PAPERBACK2, with the frame's three tags).
  const songList = (Array.isArray(c.songs) ? c.songs : songSeed(T.name, d)).filter((t) => !blankRow(t, SONG_KEYS))
  vm.songs = songList.map((t, i) => ({
    n: i + 1,
    title: String((t && t.title) ?? '').trim(),
    artist: cased(String((t && t.artist) ?? '').trim()),
    // Raw casing, deliberately: a lower-case theme must not stop a chip from
    // matching the tag it was derived from.
    tags: songTags(t && t.tags),
    // Layout 3's right-hand seat (JP-066), as typed: a running time is not
    // prose to case, and an empty one leaves the seat empty.
    length: String((t && t.length) ?? '').trim(),
  }))
  // `label` is cased for the chip, `tag` is what the filter compares.
  vm.repChips = repChips(songList).map((ch) => ({ ...ch, label: cased(ch.label) }))
  // The generic flat list, for a layout past the two that are fitted. It has no
  // chip row, so its right-hand column takes the artist rather than a tag — but
  // it takes the artist's *songs*, so swapping layouts never silently discards
  // what they typed.
  vm.repFlat = vm.songs.map((t) => ({ t: t.title, g: t.artist }))
  vm.repHue = legible(T.tags[3 % T.tags.length])
  // The heading counts the list unless the artist has written their own, so it
  // cannot go on claiming 240 songs over a list of twelve. EditPanel resolves
  // the same fallback, or the panel and the canvas would disagree.
  // A layout 2 with a tree of its own (`copy2`; fieldSeed reads the same table) heads the list with the frame's `Repertoire` and no count: no
  // `repCountTitles`, so the published heading holds still under a chip or a search, and the seam's hidden status line says the count (user
  // call, Midcentury, 2026-12-17). Paperback's, the one whose table has a `countNote`, prints the count beside it instead (section call 5 (1)):
  // `vm.repCounts`, the same cased strings indexed by the match count, and `vm.repNote`, the words after its dot, uncased, '' (dropped with the
  // dot) when emptied. `vm.repMost` is the first song's tag (section call 5 (3)), the same shape.
  const rep2 = cat === 'repertoire' ? copy2('repertoire', T.name, d) : undefined
  if (rep2?.countNote !== undefined) {
    vm.repCounts = Array.from({ length: vm.songs.length + 1 }, (_, n) => cased(`${n} ${repCountWord(T.name, d)}`))
    vm.repNote = String(cv('countNote', rep2.countNote)).trim()
    vm.repMost = String(cv('mostLabel', rep2.mostLabel)).trim()
  }
  if (rep2 && c.heading === undefined) vm.title = cased(rep2.heading)
  if (cat === 'repertoire' && c.heading === undefined && !rep2) {
    vm.title = cased(`${vm.songs.length} ${repCountWord(T.name, d)}`)
    // The live page counts the list the chip and the search leave, so the cased
    // heading for every possible match count is sent as data, indexed by the
    // count. Layouts 3 and 4 overwrite the title below and never read it.
    vm.repCountTitles = Array.from({ length: vm.songs.length + 1 }, (_, n) => cased(`${n} ${repCountWord(T.name, d)}`))
  }
  // Testimonials layout 2 heads the section with its frame's own two-line
  // display head; the other layouts keep the shared default. EditPanel mirrors
  // it. The stars sit in its card's corner.
  // Paperback's layout 2 (section 11) types no break: its frames break it by the measure (TESTI2_PAPERBACK; fieldSeed mirrors it).
  // Midcentury's (plans/midcentury/layout-2.md, section 11) reads its own table, the same words: each template's `COPY2.testimonials` row.
  if (cat === 'testimonials' && d === 1 && c.heading === undefined) vm.title = cased(copy2('testimonials', T.name, d)?.heading ?? TESTI_HEADING_2)
  // Layouts 3 and 4's heads, each page's own (JP-070; QA, 2026-09-15).
  // EditPanel mirrors both tables. Both come after the song count, so the
  // repertoire's "Curated sets" and "Repertoire" win there (JP-070, JP-081);
  // EditPanel's chain, which takes the first match, puts both arms ahead of
  // the count instead.
  if (d === 2 && c.heading === undefined && HEADING_3[cat]) vm.title = cased(HEADING_3[cat])
  if (d === 3 && c.heading === undefined && HEADING_4[cat]) vm.title = cased(HEADING_4[cat])
  // The map's layouts 1 and 2 are headed by the picked town (reverses the seeded 'Manchester').
  if (cat === 'map' && d < 2 && c.heading === undefined) vm.title = cased(mapHeadingSeed(c, theme.name, d))
  // Lime's, Grunge's, Editorial's and Pop's layout-1 calendar head reads
  // "Book Now" (JP-089; Pop's frame 964:58631 too); Retro's layout 1 prints no
  // head. EditPanel mirrors it. Lattice's layout 1 (widened to `limeTree`) keeps TITLES.calendar,
  // "Availability": its frames set that word as the `[ 007 ]` eyebrow's own, and `heading` is its seat.
  if (d === 0 && cat === 'pricing' && c.heading === undefined && T.name === 'Headliner') vm.title = cased(PRICING_HEADING_HEADLINER)
  // Headliner's layout-1 bio and media heads are the frames' words with no full stop (JP-212; fieldSeed mirrors them).
  if (d === 0 && c.heading === undefined && T.name === 'Headliner' && HEADINGS_HEADLINER[cat]) vm.title = cased(HEADINGS_HEADLINER[cat])
  // …and Midcentury's media head (208:35851), the same words with no full stop (section 3; fieldSeed mirrors it).
  if (d === 0 && c.heading === undefined && T.name === 'Midcentury' && HEADINGS_MIDCENTURY[cat]) vm.title = cased(HEADINGS_MIDCENTURY[cat])
  // …and a layout-2 bio's with a tree of its own, its frame's words (`copy2`; fieldSeed reads the same table).
  if (bio2 && c.heading === undefined) vm.title = cased(bio2.heading)
  // …and a layout-2 media's, the frame's `Five worth your ear` with no full stop, the same way.
  if (mediaOwn && c.heading === undefined) vm.title = cased(mediaOwn.heading)
  // …and a layout-2 gallery's, the frame's `“Mood Swing”` with its quotes, which are the copy's, the same way.
  const gal2 = cat === 'gallery' ? copy2('gallery', T.name, d) : undefined
  if (gal2 && c.heading === undefined) vm.title = cased(gal2.heading)
  // …and Paperback's layout-3 gallery's, the frame's `Gallery` (`gal3`, above; section 6), the same way.
  if (gal3 && c.heading === undefined) vm.title = cased(gal3.heading)
  if (price3 && c.heading === undefined) vm.title = cased(price3.heading)
  // …and its layout-3 map's, the frame's `Where I'm playing` with no full stop (section 8).
  if (map3 && c.heading === undefined) vm.title = cased(map3.heading)
  // …and a layout-2 pricing's, the frames' `Personalised plans & pricing` (`price2`, above), the same way.
  if (price2 && c.heading === undefined) vm.title = cased(price2.heading)
  // …and a layout-2 calendar's, the frames' `Find a date that works for your event`, the same way.
  const cal2 = cat === 'calendar' ? copy2('calendar', T.name, d) : undefined
  if (cal2 && c.heading === undefined) vm.title = cased(cal2.heading)
  // …and Paperback's layout-3 calendar's, the frame's `Book me` (plans/paperback/layout-3.md, section 4), the same way.
  const cal3 = cat === 'calendar' ? copy3('calendar', T.name, d) : undefined
  if (cal3 && c.heading === undefined) vm.title = cased(cal3.heading)
  // …and a layout-2 form's, the frames' `Let's make your night unforgettable`, no break typed and no full stop, the same way (section 10 of each plan).
  const form2 = cat === 'form' ? copy2('form', T.name, d) : undefined
  if (form2 && c.heading === undefined) vm.title = cased(form2.heading)
  // Backline's layout-1 pricing head is the frame's `choose the set that's right for your night.` with its full stop (the shared seed has none).
  if (d === 0 && cat === 'pricing' && c.heading === undefined && T.name === 'Backline') vm.title = cased(PRICING_HEADING_BACKLINE)
  // Backline's layout-1 gallery head is the frame's `see us in action.` with its full stop (the shared seed has none; the media's and the bio's seeds carry theirs).
  if (d === 0 && cat === 'gallery' && c.heading === undefined && T.name === 'Backline') vm.title = cased(GALLERY_HEADING_BACKLINE)
  // Midcentury's layout 1 draws no heading (the month is the head) and fieldSeed gives it no "Book Now", so neither does this.
  if (d === 0 && cat === 'calendar' && c.heading === undefined && vm.limeTree && !vm.lattice && T.name !== 'Headliner' && T.name !== 'Backline' && T.name !== 'Midcentury') vm.title = cased(CAL_HEADING_1)
  // Backline's layout-1 calendar heads its right column with the frame's whole line (the block paints the run after the first comma mustard; fieldSeed mirrors it).
  if (d === 0 && cat === 'calendar' && c.heading === undefined && T.name === 'Backline') vm.title = cased(CAL_HEADING_BACKLINE)
  // Headliner's layout-1 calendar heads its maroon panel with the frame's `Pick a date.` (`heading` is the seat; fieldSeed mirrors it).
  if (d === 0 && cat === 'calendar' && c.heading === undefined && T.name === 'Headliner') vm.title = cased(CAL_HEADING_HEADLINER)
  // The form's layout-3 head is the frame's "Book Kai for / your event" off
  // the artist's own name (JP-070), copyrightOf()'s rule; EditPanel mirrors it.
  if (d === 2 && cat === 'form' && c.heading === undefined) vm.title = cased(formHeading3(artistName, T.name))
  // The widest word of the heading, in the display face's ems, after every
  // fallback above. Lime's layout-3 form sets Display/LG in a half column its
  // longest word can outrun at desktop, so it shrinks the head until that word
  // fits rather than break it (the nav's `navEms` rule); in Bebas ems. So does
  // Editorial's layout-1 form statement, a hand-scaled Bold in the frame (set
  // at Gloock's one weight, 400) whose frame breaks UNFORGETT / ABLE inside
  // the word in the demo face's measure. Editorial's layout-3 form head is
  // Lime's again, Display/LG, and so are its layout-4 bio and gallery heads at
  // design 3, Display/LG / XL in a 572.9 measure and the 454 head column; all
  // of them read Gloock's ems × `faceK`. Pop's layout-1 form statement fits
  // its frame's 313.43 box the same way, in Titan's ems × `faceK`, and so does
  // its layout-3 form head, Lime's again (plans/pop/layout-3.md, section 9).
  // Each is `navFace`'s table. Undefined off those three templates.
  vm.titleWordEms = T.name === 'Lime' || T.name === 'Editorial' || T.name === 'Pop'
    ? +Math.max(0, ...vm.title.split(/\s+/).map(navFace)).toFixed(3)
    : undefined
  // Lattice's layout-1 bio fits its head to the flank the same way; its alias sets the face 0.004em open.
  if (T.name === 'Lattice' && (cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'form') && d === 0) {
    vm.titleWordEms = +Math.max(0, ...vm.title.split(/\s+/).map((w) => latticeEms(w) + 0.004 * [...w].length)).toFixed(3)
  }
  // Its layout-2 bio head (section 2 of plans/lattice/layout-2.md) wraps in its column and is fitted at the frames' -0.042em, a letter the table lacks counted at
  // its measured width. Han, kana and Hangul wrap between any two characters, so they never shrink it (user call, 2026-12-23). The crosshair beside the label
  // stands while the label ends short of it, and so does a heading tall enough to touch it (an accent, an ideograph, or any with the label emptied).
  // The media's head (section 3) wraps in its column and is fitted the same way, and the dot grid over its list goes where the list's own label or heading would reach it.
  // The repertoire's (section 5) wraps across the block, fitted the same way, and the gallery's (section 6) in the room its label leaves.
  // Pricing's (section 7) wraps in its column, and the calendar's (section 8) in its box beside the two labels. The map's (section 9) wraps in its
  // travel card, the form's (section 10) in the column beside its card, and the testimonials' (section 11) in its centred measure.
  if (T.name === 'Lattice' && (cat === 'bio' || cat === 'media' || cat === 'repertoire' || cat === 'gallery' || cat === 'pricing' || cat === 'calendar' || cat === 'map' || cat === 'form' || cat === 'testimonials') && d === 1) {
    vm.titleWordEms = +Math.max(0, ...unbrokenRuns(vm.title).map(lt2WordEms)).toFixed(3)
    if (cat === 'bio') vm.lt2Cross = lattice2BioCross({ label: vm.secEyebrow?.text, heading: vm.title })
    if (cat === 'media') vm.lt2Dots = lattice2MediaDots({ dev: Z.dev, no: vm.secEyebrow?.no, label: vm.mediaListLabel, heading: vm.mediaListHeading })
  }
  // Paperback's layout-1 bio head wraps in the frame's 431.34 column (and one line at 768 and 390) and is
  // fitted to its widest word, in Bricolage's ems less the frames' -0.035em tracking (the header's face).
  if (T.name === 'Paperback' && (cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'form') && d === 0) {
    vm.titleWordEms = +Math.max(0, ...vm.title.split(/\s+/).map((w) => bricolageEms(w) - 0.035 * [...w].length)).toFixed(3)
  }
  // …and its layout-2 bio head (section 2), which wraps between words in its column (the 273.74 box at 390), times 1.13: the table is read
  // at 1000 px, and a smaller size sets wider on Bricolage's optical axis (measured on long words: 1.061 at the desktop's pinned 56, up to
  // 1.13 at 12 px at 768 and 390, where the axis follows the size), so a long word shrinks into its box instead of breaking. The table
  // has no `…`, which the clamp sets after a heading's last word: it counts 0.6 em, and Bricolage sets it at 0.757 (0.722 tracked).
  // The repertoire's `Repertoire` (section 5) is fitted the same way, a long word shrinking into the room the sparkle leaves it, and so is
  // the pricing head (section 7), in its column, and the calendar's (section 8), in its box beside the column labels, and the map's (section 9),
  // in its travel card, and the form's (section 10), in its column of the yellow card, and the testimonials' (section 11), in its centred measure.
  if (T.name === 'Paperback' && (cat === 'bio' || cat === 'media' || cat === 'repertoire' || cat === 'gallery' || cat === 'pricing' || cat === 'calendar' || cat === 'map' || cat === 'form' || cat === 'testimonials') && d === 1 || bio3 || media3 || cal3 || rep3 || gal3 || price3 || map3 || form3 || (cat === 'testimonials' && copy3(cat, T.name, d))) {
    vm.titleWordEms = +(1.13 * Math.max(0, ...vm.title.split(/\s+/)
      .map((w) => bricolageEms(w) - 0.035 * [...w].length + 0.157 * (w.match(/…/g)?.length ?? 0)))).toFixed(3)
  }
  // Headliner's layout-1 bio statement is Anton turned a quarter turn in a 640 measure (the portrait's height), fitted to its
  // widest word in Anton's ems at the frames' -0.005em tracking (the header's rule, `antonEms(w, -0.005)`).
  // The media head (Anton, one line at 1440, wrapping at the content's width) is fitted the same way, and so are the gallery's (two lines) and the
  // repertoire's count (`240 SONGS`: its widest word, against the room the head box leaves it); the map's town is the widest word against the room the pill leaves, and the pricing's head the same against the room the tabs leave.
  if (T.name === 'Headliner' && (cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'form') && d === 0) {
    vm.titleWordEms = +Math.max(0, ...vm.title.split(/\s+/).map((w) => antonEms(w, -0.005))).toFixed(3)
  }
  // Layout 2's bio and media heads (plans/headliner/layout-2.md, sections 2 and 3) wrap in their columns, its repertoire head (section 5) across the block, its gallery head (section 6) beside the label, its pricing head (section 7) in its column, its calendar head (section 8) in the frame’s text box, its map head (section 9) in the travel card, its form head (section 10) in its column and its testimonials head (section 11) in its centred measure, and are fitted the same way, with two widths the table
  // has not (measured against it, 2026-12-19): the clamp's `…` is 0.703 em, and a Greek or Cyrillic letter, which another face draws,
  // 0.73. Both count 0.489 there, and the second pushed the 390 page sideways.
  if (T.name === 'Headliner' && (cat === 'bio' || cat === 'media' || cat === 'repertoire' || cat === 'gallery' || cat === 'pricing' || cat === 'calendar' || cat === 'map' || cat === 'form' || cat === 'testimonials') && d === 1) {
    vm.titleWordEms = +Math.max(0, ...vm.title.split(/\s+/).map(hl2WordEms)).toFixed(3)
  }
  // The player card's title stands beside the transport, in a column 134 wide at 390, so it is fitted to its widest word by
  // the same rule (JP-206: the cued track is now the second, whose `Manchester` broke inside the word there).
  if (T.name === 'Headliner' && cat === 'media' && d === 0) {
    vm.tracks = vm.tracks.map((t) => ({
      ...t, wordEms: +Math.max(0, ...String(t.name).split(/\s+/).map((w) => antonEms(w, -0.005))).toFixed(3),
    }))
  }
  // Backline's layout-1 bio statement is TT2020 turned a quarter turn in a 600 measure (the polaroid's height), fitted to its widest word in the
  // face's ems (`ttEms`: monospaced, so a character count) at the frames' -0.045em tracking, the header's rule.
  // The media head (TT2020, wrapping in the room the removed `5 / 5 featured` label leaves) is fitted the same way.
  // The gallery's head (TT2020, wrapping in the column, the last word olive) is fitted the same way.
  // The repertoire's count (`240 songs.`, TT2020, wrapping in the room the search leaves) is fitted the same way.
  // The map's town (`manchester.`, TT2020, one line in the room the stamp leaves, wrapping at a space) is fitted the same way.
  // The pricing's head (`choose the set that's right for your night.`, TT2020, three lines in the room the tabs leave) is fitted the same way.
  // The calendar's head (TT2020, wrapping in its column) is fitted the same way.
  // The form's statement (TT2020, wrapping in its panel, the last word pale) is fitted the same way.
  if (T.name === 'Backline' && (cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'calendar' || cat === 'form') && d === 0) {
    vm.titleWordEms = +Math.max(0, ...vm.title.split(/\s+/).map((w) => ttEms(w))).toFixed(3)
  }
  // Its layout-2 bio, media, repertoire, gallery, pricing, calendar, map, form and testimonials heads (sections 2, 3 and 5 to 11 of plans/backline/layout-2.md) wrap in their columns and are fitted the same way, a letter TT2020 lacks counted at
  // the fallback face's width.
  if (T.name === 'Backline' && (cat === 'bio' || cat === 'media' || cat === 'repertoire' || cat === 'gallery' || cat === 'pricing' || cat === 'calendar' || cat === 'map' || cat === 'form' || cat === 'testimonials') && d === 1) {
    // Han, kana and Hangul wrap between any two characters, so they never shrink a head (user call, the sweep, 2026-12-23).
    vm.titleWordEms = +Math.max(0, ...unbrokenRuns(vm.title).map(bl2NameEms)).toFixed(3)
    // …and the pricing's last word whole, whose pencil ring goes when that word takes more than one line.
    if (cat === 'pricing') vm.titleTailEms = +bl2NameEms(vm.title.match(/\S+$/)?.[0] ?? '').toFixed(3)
  }
  // Midcentury's layout-1 bio head (League Spartan Bold, upper-cased by CSS and tracked +0.005em) wraps in the card's first cell and is
  // fitted to its widest word, the header's face rule (section 2). Only the sections with an own tree: Lime's placeholder blocks read the key
  // on the others. The media's head joined in section 3, and its player card's title (the cued track's, centred in the card) is fitted the same
  // way, per track, as Headliner's is. The gallery's head (wrapping in its column) joined in section 4, the repertoire's count in section 5, and
  // the map's town (one line in the room the radius tag leaves) in section 6, and the pricing's head (three lines in the frame's column) in section 7,
  // and the form's statement (wrapping in the panel, its last word clay; the `.` counts with the word, as it is drawn) in section 9.
  // Layout 2's bio head (plans/midcentury/layout-2.md, section 2) wraps in the head cell and is fitted the same way, and its media head
  // (section 3) in its column, and its repertoire head (section 5) across the block, and its gallery head (section 6) in the side
  // column less the room the seed label takes, and its pricing head (section 7) in the head's column, and its calendar head (section 8)
  // in the frame's box beside the two labels, and its map head (section 9) in the travel card, and its form head (section 10) in the copy column,
  // and its testimonials head (section 11) in its centred measure.
  if (T.name === 'Midcentury' && (((cat === 'bio' || cat === 'media' || cat === 'gallery' || cat === 'repertoire' || cat === 'map' || cat === 'pricing' || cat === 'form') && d === 0) || ((cat === 'bio' || cat === 'media' || cat === 'repertoire' || cat === 'gallery' || cat === 'pricing' || cat === 'calendar' || cat === 'map' || cat === 'form' || cat === 'testimonials') && d === 1))) {
    vm.titleWordEms = +Math.max(0, ...vm.title.split(/\s+/).map((w) => spartanEms(w.toUpperCase()) + 0.005 * [...w].length)).toFixed(3)
  }
  if (T.name === 'Midcentury' && cat === 'media' && d === 0) {
    vm.tracks = vm.tracks.map((t) => ({
      ...t, wordEms: +Math.max(0, ...String(t.name).split(/\s+/).map((w) => spartanEms(w.toUpperCase()) + 0.005 * [...w].length)).toFixed(3),
    }))
  }
  // The calendar's head is two lines at the middle word (the gallery's and the pricing's rule), so what it fits is its widest *line*, not its widest word:
  // the narrow frames set it beside the up arrow, and a line that is wider than the room shrinks the type instead of wrapping and growing the panel.
  if (T.name === 'Headliner' && cat === 'calendar' && d === 0) {
    const w = vm.title.trim().split(/\s+/).filter(Boolean)
    const cut = w.length > 1 ? Math.ceil(w.length / 2) : 0
    const lines = cut ? [w.slice(0, cut).join(' '), w.slice(cut).join(' ')] : w
    vm.titleWordEms = +Math.max(0, ...lines.map((l) => antonEms(l, -0.005))).toFixed(3)
  }
  // …and its repertoire rows set a song's title in a box beside the artist's chip, shrinking the type to keep the
  // widest word whole (the 768 frame's *Superstition* at 17, *September* at 16), so each song carries its own ems. The table is
  // read at 1000px, where the face's optical size is at its tightest; a row's 17-22px type sets 11-12% wider (measured over
  // twelve words: 1.109 to 1.121), so the row's ems are the table's x 1.13, or a word fitted to its box would break inside.
  if (T.name === 'Paperback' && cat === 'repertoire' && d === 0) {
    vm.songs = vm.songs.map((t) => ({
      ...t, ems: +(1.13 * Math.max(0, ...t.title.split(/\s+/).map((w) => bricolageEms(w) - 0.035 * [...w].length))).toFixed(3),
    }))
  }
  // Backline's layout-1 rows set a song's title beside the artist at TT2020's one advance, so each song carries its two widths in ems (`ttEms`: the title at
  // the frames' -0.045em, the artist at their -0.02em). The row wraps a phrase and steps a single word down a size when it would outrun its room (the 768
  // frame's *Superstition* and *September* at 22 against its 25), which is arithmetic on a monospaced face.
  if (T.name === 'Backline' && cat === 'repertoire' && d === 0) {
    vm.songs = vm.songs.map((t) => ({ ...t, ems: +ttEms(t.title).toFixed(3), aems: +ttEms(t.artist, -0.02).toFixed(3) }))
  }
  // Midcentury's layout-1 rows set a song's title in the room its artist's tag leaves; a phrase wraps there and a single word too wide for it shrinks
  // (the 768 frame's *Superstition* at 19 and *September* at 16 against 24), so each song carries its widest word in League Spartan ems, upper-cased
  // and tracked +0.005em as drawn (section 5).
  if (T.name === 'Midcentury' && cat === 'repertoire' && d === 0) {
    vm.songs = vm.songs.map((t) => ({
      ...t, ems: +Math.max(0, ...String(t.title).split(/\s+/).map((w) => spartanEms(w.toUpperCase()) + 0.005 * [...w].length)).toFixed(3),
    }))
  }
  vm.testiStars = cv('stars', TESTI_STARS)
  // Layout 3's stat card prints it with a literal "/5" beside it, and an
  // emptied one gives the seat back to the review count (JP-065). Uncased, as
  // pricing's rating is.
  // Backline's layouts 1 and 2 print it in the round stamp, seeded with the frames' 5 (mirrored in fieldSeed).
  vm.testiRating = cv('rating', cat === 'testimonials' && d < 2 && T.name === 'Backline' ? TESTI_RATING_BACKLINE : TESTI_RATING)
  // §10.2 layout 3 reads the same tags as a *grouping* rather than as a filter:
  // one card per tag, holding the songs that carry it. `repChips` leads with the
  // All chip, which is a filter reset and not a set, so the cards are the chips
  // behind it — the seeded three tags are the frame's own three cards.
  //
  // A song the artist tagged with nothing would then appear in no card at all,
  // and `repFlat`'s note above is this section's standing promise that swapping
  // layouts never silently discards what they typed. So the All card is
  // appended — holding the whole list, so its label stays honest — exactly when
  // the tag cards do not already reach every song. On a fully-tagged page it is
  // not drawn and nothing is duplicated; that is why it is the remainder at the
  // end rather than the reset at the front.
  const setHue = (i) => {
    // The frame paints its three cards near-black, olive and rust and sets cream
    // type on all three — so the pool is the tag hues dark enough to carry that
    // cream, and walking it backwards lands on exactly those three under Retro
    // (#111111, #5B5E2E, #C8461C). Derived rather than listed: a palette with
    // two dark tags gets two and cycles, and one with none falls back to the
    // whole row, where `tierHues` picks each card's ink for itself.
    const dark = T.tags.filter((h) => contrast(h) !== '#141414')
    const pool = dark.length ? dark : T.tags
    return pool[((pool.length - 1 - i) % pool.length + pool.length) % pool.length]
  }
  // The set details SetsField keeps, keyed by the case-folded tag (JP-066).
  const setDetails = repSetsOf(c, T.name, d)
  const repSet = (tag, songs, i) => {
    // `tierHues` is the pricing deck's, and it is exactly this card's pairing:
    // `cardFg` is the cream the frame sets on all three, and `acc` is the
    // mustard of the meta line, already guarded for a palette where the two
    // hues do not separate.
    const hues = tierHues(setHue(i))
    // The frame's "MELLOW · 45 MIN": the set's own mood and running time as
    // the artist typed them in SetsField (JP-066, user call, 2026-09-29,
    // reversing the fit's "6 SONGS"), each dropped when empty, and the song
    // count while both are. The All card is no tag, so it always counts.
    // Composed here because EncoreSection composes nothing; uncased, since the
    // caps are a style.
    // An own key only: a tag named "constructor" is not the Object's.
    const key = tag.toLowerCase()
    const line = tag === REP_ALL || !Object.hasOwn(setDetails, key) ? '' : repSetLine(setDetails[key])
    return {
      label: cased(tag),
      songs,
      meta: line || `${songs.length} ${songs.length === 1 ? 'song' : 'songs'}`,
      // The card's outline and the rule under every row. The frame draws #111
      // on the olive and rust cards and the cream on the near-black one, which
      // is `tierHues`' own accHue shape: the palette's darkest tag, unless the
      // card already IS it. It is what keeps the card visible on Lime and
      // Grunge, whose darkest tag is the page ground itself.
      edge: hues.card === vm.deep ? vm.paper : vm.deep,
      ...hues,
    }
  }
  const tagSets = vm.repChips.slice(1).map((ch, i) => repSet(
    ch.tag,
    vm.songs.filter((sg) => sg.tags.some((t) => t.toLowerCase() === ch.tag.toLowerCase())),
    i,
  ))
  const reached = new Set()
  tagSets.forEach((st) => st.songs.forEach((sg) => reached.add(sg.n)))
  vm.repSets = reached.size >= vm.songs.length
    ? tagSets
    : [...tagSets, repSet(REP_ALL, vm.songs, tagSets.length)]
  // §10.2 layout 4 reads the same songs as an *index* rather than as a filter or
  // a grouping: one group per distinct first letter of a title, the songs sorted
  // inside it and the groups in the order those sorted songs first appear — so
  // the section looks a list up rather than sorting one, the calendar's
  // one-composed-line-per-cell rule. The letter is the title's first letter or
  // digit, upper-cased because the rail it lights is. Leading punctuation is
  // skipped, so "'Til Tuesday" files under T, and a digit, a letter outside
  // A–Z (a Cyrillic title) or an empty title takes `#` (JP-083, user call,
  // 2026-09-29; plans/retro/layout-4.md's rule, which the fit wrote down and
  // never coded). An accent is decomposed first so that "Édith Piaf" files
  // under E rather than heading a group of its own beside it — the sort
  // already folds the two at `sensitivity: 'base'`, and the grouping has to
  // agree with the sort or the list reads as two Es; `ignorePunctuation` is
  // the same argument for the skipped punctuation. The groups then take the
  // rail's own order, `#` first and A–Z after it, rather than the order the
  // sorted songs first reach them: a Cyrillic title collates after Z, and a
  // leading symbol (`$`, `★`) is not punctuation to the collator, so "$ale"
  // sorts ahead of "Apple" while it files under S. Inside a group the songs
  // keep the sort's order.
  //
  // The rail is the frames' fixed A–Z with a `#` cell ahead of A, drawn only
  // while a `#` group exists, so the seeded page keeps the frames' twenty-six
  // and the first group always has a cell to light. Built here so both rails
  // map one list and EncoreSection composes nothing.
  const byLetter = new Map()
  ;[...vm.songs]
    .sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base', ignorePunctuation: true }))
    .forEach((sg) => {
      const ch = (sg.title.normalize('NFD').match(/[\p{L}\p{N}]/u) || [''])[0].toUpperCase()
      const l = /^[A-Z]$/.test(ch) ? ch : '#'
      if (!byLetter.has(l)) byLetter.set(l, [])
      byLetter.get(l).push(sg)
    })
  vm.repGroups = [...byLetter]
    .map(([letter, songs]) => ({ letter, songs }))
    .sort((a, b) => (a.letter === '#' ? -1 : b.letter === '#' ? 1 : a.letter.localeCompare(b.letter)))
  vm.repRail = [...(byLetter.has('#') ? ['#'] : []), ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
  // The rounded panel layout 4 stands its list on — the olive band lifted a
  // register, which is exactly `mapBg`'s own relationship to `deep` and lands
  // within a point of Retro's own #6D7040-on-#5B5E2E (contrast 1.31 against
  // 1.20–1.41 across the flat four). The Figma panel's fill is bound to no
  // token at all, so there was nothing to resolve: it is read off the node.
  vm.repPanel = mix(vm.mapBg, vm.mapFg, 0.11)

  // gallery
  vm.gal = ['01', '02', '03', '04', '05', '06']
  vm.gal4 = vm.gal.slice(0, 4)
  // JP-098 — layout 2's 768 head row over the small photos, the frame's word,
  // uncased; emptied, the row goes. The heading is the caption's, at every width.
  // JP-120 (gallery) prints it as layout 1's credit line too, under the name.
  // Backline's layout 1 draws the credit line as the turned `Contact sheet` stamp, so that is its seed there (the frame's word, uncased).
  // Paperback's layout 1 draws the frame's `Kai Mercer gallery`, composed off the artist's name (JP-236, session 5).
  // Midcentury's layout 1 draws the frame's `Kai Mercer · gallery` the same way (section 4, user call).
  vm.galRailLabel = cv('railLabel', d === 0 && T.name === 'Backline' ? GALLERY_RAIL_LABEL_BACKLINE : d === 0 && T.name === 'Paperback' ? galleryCreditOf(artistName)
    : d === 0 && T.name === 'Midcentury' ? galleryCreditMidcenturyOf(artistName) : GALLERY_RAIL_LABEL)
  // JP-120 (gallery), user call, 2026-10-08 — layout 1's eyebrow (layout 4's
  // too) and its back link, the frames' words, uncased. An emptied kicker is
  // not drawn; the back link is a control that stands whatever it says, so
  // emptied, it reads its seed again (venueCta's rule), as the open source
  // row's label below does.
  // A layout 2 with a tree of its own seeds the frame's `MTV`, off its own table (`gal2`, above).
  vm.galKicker = cv('kicker', d === 0 && T.name === 'Paperback' ? GALLERY_KICKER_PAPERBACK : gal2 ? gal2.kicker : gal3 ? gal3.kicker : GALLERY_KICKER)
  // Paperback's layout 3 (section 6): the word after the count of photos, which an untouched field sets by the count itself (`galleryCountOf`), and the seal's
  // words. Uncased, '' (not drawn) when emptied.
  if (gal3) {
    vm.galCountWord = String(cv('countLabel', galleryCountOf(vm.images))).trim()
    vm.galRing = String(cv('ringText', gal3.ringText)).trim()
    const sample = defaultImages('gallery', T.name, d) ?? []
    vm.imagesPos = vm.images.map((url, i) => vm.imagesPos[i] ?? (url && sample.includes(url) ? P3_GALLERY_POS : undefined))
  }
  // That layout 2's alone: the large photo's tag, uncased, '' when emptied; and the label that opens every photo, a control,
  // so an emptied one reads its seed again, and an untouched one prints its width's word (`Gallery` at 390, the frame's).
  if (gal2) {
    vm.galTag = String(cv('featureTag', gal2.featureTag)).trim()
    // `[1440 and 768, 390]`, picked by the block's own width (`paper2Dev` / `mc2Dev`), as every reading of the width there is.
    const view = String(c.viewLabel ?? '').trim()
    vm.galView = view ? [view, view] : [gal2.viewLabel, gal2.viewLabelMobile]
  }
  // Headliner's (section 6): where each tile is cropped (the large photo reads `imagesPos`), and which seeded file has a white edge baked in
  // (layout 1's cover, its top row and right column), so the tree scales it past the box. Matched by file, so a reordered list keeps both.
  if (gal2 && T.name === 'Headliner') {
    const seeds = defaultImages(cat, T.name, d) ?? []
    vm.galTilePos = vm.images.map((url, i) => (url && url === seeds[2] && Z.dev === 'desktop' ? HL2_GALLERY_POS : vm.imagesPos[i]))
    vm.galTrim = vm.images.map((url) => !!url && url === seeds[3])
  }
  vm.galBackLabel = String(cv('backLabel', GALLERY_BACK_LABEL)).trim() || GALLERY_BACK_LABEL
  // The caption of the photo Lattice's layout-1 viewer opens on (JP-246), the one block that reads it.
  vm.galOpenCaption = cv('openCaption', galleryOpenSeed(c.images, defaultImages('gallery', T.name, d)))
  // Tag order per the Figma gallery frame: Gallery/YouTube/Instagram/TikTok
  // tiles read accent-red, olive, purple, yellow — tags 1, 3, 0, 2 in Retro.
  //
  // `url` is the row's outbound address, and only the three social rows have a
  // key to read: the first row is the page's own strip, which the arrows and
  // the thumbnails already navigate. Normalised through extUrl for the same
  // <base href> reason as the Soundcloud button, and an empty field leaves the
  // row a picture rather than a dead link.
  //
  // The first row's label is the artist's (`sourceLabel`, JP-120 (gallery)),
  // uncased, and reads its seed again when emptied: the row always stands. The
  // other three are the services' own names.
  vm.gallerySources = GALLERY_SOURCES.map((g, i) => {
    const cbg = T.tags[[1, 3, 0, 2][i] % T.tags.length]
    return {
      label: i === 0 ? String(cv('sourceLabel', g.l)).trim() || g.l
        : cased(T.name === 'Paperback' && d === 0 ? GALLERY_SOURCE_LABELS_PAPERBACK[g.k] ?? g.l : g.l),
      bg: cbg, fg: contrast(cbg), ink: legible(cbg), on: i === 0,
      url: g.k ? extUrl(cv(g.k, '')) : '',
      // A YouTube video or playlist plays in the viewer instead of leaving the
      // page; '' for every other row and for an address that names no video.
      embed: g.k === 'youtube' ? youtubeEmbed(extUrl(cv(g.k, ''))) : '',
    }
  })

  // §10.2 scheduler — CAL_SPAN months of grid, resolved here so that
  // EncoreSection does no date arithmetic: it turns a page of this window and
  // prints the line it finds on a cell, the way it draws the pin sectionVm
  // paired with a gig rather than working one out.
  //
  // The whole section is built from one date. `open` names the month the grid
  // opens on *and* the day it opens picked; a field that is empty, half-typed
  // or impossible (31 June) parses to null and falls back to the seed, so the
  // calendar can never open on a month the artist did not choose.
  //
  // The published tab also knows what day it is (F20), and so does BookedField,
  // which pages the window this computes. `today` is an ISO
  // date PublishedPage reads off the clock once, and it is honoured only when
  // `live`, so the canvas never reads the clock and stays the reference frame's
  // June. With it, every day before today is **dead** — a flag beside `booked`
  // that the section tests as the same `hit`, drawn as a booked day without the
  // strike (at layout 3, whose legend names the booked fill, as the free dot
  // dimmed) — a cued `open` in the past cues nothing, and a past `open` month
  // gives way to today's as the first month of the window.
  if (cat === 'calendar') {
    const open = parseDate(cv('open', CAL_OPEN)) ?? parseDate(CAL_OPEN)
    // Absent and emptied both mean none: there is no seeded booking to lose, so
    // this follows the gallery's social addresses rather than the songs' rule.
    // (Paperback's layout 3 is the exception, a sample month's own: `bookedOf`.)
    const booked = new Set(bookedOf(T.name, d, c))
    const time = cv('time', CAL_TIME)
    const now = live ? parseDate(today) : null
    // ISO dates compare as strings, so "before today" needs no Date.
    const nowIso = now ? isoDate(now.y, now.m, now.d) : ''
    const dead = (iso) => !!nowIso && !!iso && iso < nowIso
    const openIso = isoDate(open.y, open.m, open.d)
    // max(open, today), by month: CAL_SPAN counts from whichever is later.
    const start = calStart(open, live ? today : null)

    // Read before the day loop, whose own `d` shadows the design.
    const ticketDay = vm.backline && d === 0
    vm.calMonths = Array.from({ length: CAL_SPAN }, (_, i) => {
      const m = start.m + i
      const y = start.y + Math.floor(m / 12)
      const mo = ((m % 12) + 12) % 12
      const { lead, length } = monthSpan(y, mo)
      // Lead blanks are `{ d: '' }` — the cell renderer's own test for the
      // borderless, inert cell it has always drawn. The grid is not padded out
      // to five rows: a month that needs six simply grows one, and the
      // polaroids beside it take their height from the row (see `stack`).
      const cells = Array.from({ length: lead }, () => ({ d: '' }))
      for (let d = 1; d <= length; d++) {
        const iso = isoDate(y, mo, d)
        const gone = dead(iso)
        cells.push({
          d, iso, booked: booked.has(iso), dead: gone,
          // Composed per cell rather than on the pick, because the line is what
          // the foot prints and EncoreSection composes nothing. A dead day has
          // none: nobody can enquire about a date that has passed.
          line: gone ? '' : enquiryLine(y, mo, d, time),
          // Layout 3's pill, which its frame labels with the date alone
          // ("Enquiry About June 11") where the other layouts print the line.
          // Paperback's frame words it its own way, and names the day in full beside the month and in each day's label.
          short: gone ? '' : `${cal3 ? 'Enquire about' : 'Enquiry About'} ${MONTHS[mo]} ${d}`,
          ...(cal3 ? { day: DAY_FULL[weekdayOf(y, mo, d)], name: `${DAY_FULL[weekdayOf(y, mo, d)]}, ${MONTHS[mo]} ${d}` } : null),
          // Backline's layout-1 ticket prints the day in its own form, the frame's `thu 12 june 9:00pm` (the block lower-cases it), composed here like the line.
          stub: gone || !ticketDay ? '' : cased([`${CAL_DAYS[weekdayOf(y, mo, d)]} ${d} ${MONTHS[mo]}`, String(time ?? '').trim()].filter(Boolean).join(' ')),
          // …and the ticket's number, the day as month then day (`0612` for 12 June; JP-187).
          no: gone || !ticketDay ? '' : `${String(mo + 1).padStart(2, '0')}${String(d).padStart(2, '0')}`,
        })
      }
      // `label` is the one line layouts 1 draws; layout 3's head columns the
      // same month apart — "JUNE" in the display face over "2025" in the body
      // one — so the two halves are resolved here rather than split out of the
      // label in EncoreSection. A date format, not artist copy, so the name is
      // upper-cased here rather than through cased() (vm.calSlots[].mark's
      // rule). `ems` is the label's width in the display face's ems
      // (`navFace`, undefined where a template has no advance table): Pop's
      // layout-1 month is fitted to the room between its two discs, since
      // Titan sets SEPTEMBER 2025 265 wide in the 390 row's 216.
      const label = cased(monthLabel(y, mo))
      // Paperback's layout-1 month is fitted to the room between its two discs the same way, in Bricolage's ems less the frames' -0.035em tracking.
      const ems = navFace ? +navFace(label).toFixed(3)
        : T.name === 'Paperback' && d === 0 ? +(bricolageEms(label) - 0.035 * [...label].length).toFixed(3)
        // Headliner's layout-1 month is Anton at the frames' -0.005em, fitted to the room between its two squares (SEPTEMBER 2025 sets 237 in the 390 frame's 197).
        : T.name === 'Headliner' && d === 0 ? +antonEms(label, -0.005).toFixed(3)
        // Backline's layout-1 month is TT2020 at the frames' -0.045em, fitted the same way (SEPTEMBER 2025 sets 239 in the 390 frame's 224).
        : T.name === 'Backline' && d === 0 ? +ttEms(label).toFixed(3)
        // Midcentury's layout-1 month is League Spartan Bold, upper-cased by CSS and tracked +0.005em, fitted between its two squares the same way.
        : T.name === 'Midcentury' && d === 0 ? +(spartanEms(label.toUpperCase()) + 0.005 * [...label].length).toFixed(3) : undefined
      return { label, ems, name: MONTHS[mo].toUpperCase(), year: String(y), cells }
    })
    vm.calDays = CAL_DAYS
    // The day the calendar is cued to, which is what the foot prints and the
    // grid lights until the visitor picks something — the media player's card
    // naming track one while `cur` is still -1. A booked opening day cues
    // nothing: the artist blocked it, and the section does not quietly slide
    // the pick sideways to the day after.
    // Off the *parsed* date, not the raw field: an unparseable `open` falls back
    // to CAL_OPEN above, and testing the field would then cue a June 12 the
    // artist has blocked — lit and struck through at once. A cue that has
    // passed cues nothing either, and the foot prints the prompt.
    vm.calPick = booked.has(openIso) || dead(openIso) ? '' : openIso
    // JP-095 (a): the artist's, and like `messageLabel` it reads its seed
    // again when emptied, since every layout prints it where the pick would
    // go and an empty foot reads as broken. Cased, as the slot line is.
    vm.calPrompt = cased(String(cv('prompt', CAL_PROMPT)).trim() || CAL_PROMPT)
    // Retro's layout-1 pill (the `s.limeTree` foot, Pop's too, has
    // none, JP-088: its line links). The same field is layout 4's Send Enquiry (JP-082),
    // seeded CAL_SEND_4 there: `vm.calWizard.send`, below.
    // Lattice's layout-1 foot draws a Continue bar (its own seed, mirrored by fieldSeed); the Lime family's draws none.
    vm.calCta = cased(cv('cta', d === 0 && (vm.lattice || vm.paperback || vm.headliner || vm.backline || vm.midcentury) ? CAL_CTA_LATTICE : 'Check a date'))
    // Layout 2's pill, which its frame labels differently from the other two
    // calendar pills (its "Star Enquiry" read as the intended "Start").
    vm.calSlotCta = cased(cv('slotCta', CAL_SLOT_CTA))
    // JP-095 (a) — the two column labels over that list, the frame's words,
    // uncased as the head has always drawn them; the "↓" is the markup's.
    vm.calDateLabel = cv('dateLabel', CAL_DATE_LABEL)
    vm.calAvailLabel = cv('availLabel', CAL_AVAIL_LABEL)
    // Layout 4's enquiry wizard (QA, 2026-09-15). Step 1 is the frame's
    // (964:72843); the frame draws no step 2 or 3, so their boxes are what the
    // summary card beside it labels (Details) and a way to answer (Contact).
    // Every string is resolved here, cased, so EncoreSection composes nothing.
    //
    // JP-052: the column beside the wizard is the wizard's **summary** — the
    // frame's card is step 1's type over step 2's four answers (964:72939,
    // Retro's 964:72844), then a date card, then a package card. Each step-2
    // box therefore carries `eg` beside `ph`: the frame's own bare example,
    // which the canvas's summary prints where a visitor's answer would stand
    // (the frame is a picture of a filled-in wizard). Live, an unanswered cell
    // prints `ph`, "e.g." and all, at the placeholder's strength — so nothing
    // on the published page can be read as a quote the artist never gave.
    vm.calTypes = songTags(cv('types', CAL_TYPES.join(', '))).map((l) => cased(l))
    const wizSteps = [
      ['Event', "What's the occasion?", []],
      ['Details', 'Tell us the details', [
        ['guests', 'Guests', 'e.g. 120', '120'], ['length', 'Set length', 'e.g. 4 hrs', '4 hrs'],
        ['budget', 'Budget', 'e.g. £1,200', '£1,200'], ['sound', 'Sound', 'Provided or needed', 'Provided'],
      ]],
      ['Contact', 'How do we reach you?', [
        ['name', 'Name', 'Your name'], ['email', 'Email', 'you@example.com'],
      ]],
    ]
    // The date card's one input is the visitor's typed date, so it is a
    // closure, the enquiry form's `formMailto` rule: its argument is the
    // keystrokes and everything else — the parse, the booked and past tests,
    // the format and every string — is bound here. With nothing typed the card
    // shows the section's cue (`calPick`: `open`, or nothing when that day is
    // booked or past), which is what keeps the canvas the frame's picture and
    // lets *Opens on* move it. `refused` is a date the visitor cannot have.
    const dateCard = (at) => ({
      mark: cased(`${CAL_DAYS[weekdayOf(at.y, at.m, at.d)]}, ${MONTHS[at.m]} ${at.d}`),
      sub: String(at.y), time: String(time ?? '').trim(), refused: false,
    })
    const cue = parseDate(vm.calPick)
    const taken = cased('Not available. Pick another date')
    const badDate = cased('Type the date as dd / mm / yyyy')
    vm.calWizard = {
      steps: wizSteps.map(([name, title, boxes], i) => ({
        name: cased(name), title: cased(title), line: cased(`Step ${i + 1} of ${wizSteps.length}`),
        boxes: boxes.map(([key, label, ph, eg]) => ({ key, label: cased(label), ph, eg: eg ?? ph })),
      })),
      typesLabel: cased('Type of event'),
      date: { key: 'date', label: cased('Approx. date'), ph: 'dd / mm / yyyy' },
      back: cased('Back'), next: cased('Next Step'),
      // The submit is `cta` (JP-082), FORM_BTN_4's shape: the absent key seeds
      // the layout's own label, and a label typed at layout 1 follows the
      // artist here. Emptied, it is the seed again, since the wizard has no
      // other way to send (`cv` does not trim).
      send: cased(String(cv('cta', CAL_SEND_4)).trim() || CAL_SEND_4),
      // The package card's control, the frame's "Package ›" — the chevron is
      // the frame's glyph, not a composed separator.
      pkg: `${cased('Package')} ›`,
      dateOf: (raw) => {
        if (!String(raw ?? '').trim()) {
          return cue ? dateCard(cue) : { mark: '', sub: vm.calPrompt, time: '', refused: false }
        }
        const at = parseDayFirst(raw)
        if (!at) return { mark: '', sub: badDate, time: '', refused: true }
        const iso = isoDate(at.y, at.m, at.d)
        return booked.has(iso) || dead(iso)
          ? { ...dateCard(at), sub: taken, time: '', refused: true }
          : dateCard(at)
      },
    }
    // The package card's list: the Pricing section's packages, read across
    // sections through sectionVm's `tiers` argument (pageTiers, the
    // `identity` precedent), so the price is always the artist's own. Empty
    // with no pricing section on the page, and the card is then not drawn.
    vm.calPackages = tiers.map((t) => ({
      name: cased(String(t?.name ?? '').trim()), price: String(t?.price ?? '').trim(),
    }))
    // JP-053 — Send Enquiry mails the wizard's answers, as the enquiry form's
    // submit does. JP-076 — to the calendar's own `email` once the artist has
    // typed one, and until then to the form's, read across sections through
    // sectionVm's `email` argument (pageEmail(), `tiers`' precedent): a
    // follow-the-form chain, copyrightOf()'s shape, so a page with no form can
    // still send and a page that never types one keeps one address. '' with
    // neither, or an address emailAddr() refuses, which leaves both Send pills
    // spans — the form's no-address state. The mailto and the confirmation
    // that replaces the wizard card (plain text, the form's rule) both read
    // this one resolved address, so the two cannot name different ones.
    const sendTo = emailAddr(cv('email', email))
    vm.calEmail = sendTo
    Object.assign(vm.calWizard, {
      sentTitle: cased('Check your mail app'),
      sentBody: 'Your enquiry should be open in it, ready to send. If nothing happened, write to:',
      again: 'Start again',
      prompt: 'Add your name and a valid email, then send again.',
    })
    // The wizard's two closures beside `dateOf`, and the form's formMailto /
    // formCheck rule: their inputs are the visitor's keystrokes, so
    // EncoreSection hands over the type's and the package's indexes and the
    // raw box values, and gets an href and a verdict back. The body's labels
    // are the raw ones (`wizSteps`' own), not the cased ones the wizard
    // prints — the form's labels stay raw for the same reason, the body wants
    // them as written — and so is the package, read off `tiers` rather than
    // the cased card. The date goes as typed: it is the visitor's own words,
    // and the date card has already said whether the artist can take it.
    const wizBoxes = wizSteps.flatMap(([, , boxes]) => boxes)
    const rawPkg = (pi) => {
      const t = tiers.length ? tiers[((pi % tiers.length) + tiers.length) % tiers.length] : null
      return t ? [t.name, t.price].map((x) => String(x ?? '').trim()).filter(Boolean).join(' · ') : ''
    }
    vm.calMailto = ({ ti, vals, pi }) => enquiryMailto(sendTo, {
      type: vm.calTypes[ti] ?? '',
      fields: [
        { label: 'Approx. date', value: (vals || {}).date },
        ...wizBoxes.slice(0, 4).map(([key, label]) => ({ label, value: (vals || {})[key] })),
        { label: 'Package', value: rawPkg(pi) },
        ...wizBoxes.slice(4).map(([key, label]) => ({ label, value: (vals || {})[key] })),
      ],
    })
    // Step 3's two boxes, by formErrors()' rules — the name required, the
    // email required and checked by emailProblem() — keyed by box so the
    // section can mark them without working anything out.
    vm.calCheck = ({ vals }) => {
      const { f, any } = formErrors([{ kind: 'text' }, { kind: 'email' }], [(vals || {}).name, (vals || {}).email])
      return { f: { name: f[0], email: f[1] }, any }
    }
    // The bare hour, beside the composed lines that already carry it: layout
    // 4's date card prints it on its own. Raw rather than cased: it is a clock
    // format, vm.calSlots[].mark's rule.
    vm.calTime = time

    // §10.2 layout 2 — the named slots, which it tables (layout 4 stacked them
    // too until JP-052). The rows are the artist's named slots (SlotsField),
    // resolved by the `songs` rule: absent means the seed, an emptied array
    // means none, and there is no null sentinel. A seeded row is dated from
    // `open`, or live from max(open, today) by day — slotDate(), layout 1's F20
    // rule — and keeps counting after the artist edits it, until a date is
    // typed into it (JP-123); a blank row is not a row (JP-051's pattern). Everything
    // the row prints is composed here, the way every cell above carries its own
    // enquiry line — EncoreSection looks a row up rather than working a date
    // out. `booked` reaches the list too: a slot the artist has blocked is a
    // dead row, which is the one field that ties the two layouts together —
    // and live, so does a slot that has passed (`dead`, above).
    //
    // A row whose date does not parse keeps its place and simply does not pick,
    // §4.3a's rule for a link whose target is missing; it cannot happen from
    // the seed.
    const slotBase = nowIso && openIso < nowIso ? now : open
    const slots = (Array.isArray(c.slots) ? c.slots : slotsSeed(T.name, d)).filter((sl) => !blankRow(sl, SLOT_KEYS))
    vm.calSlots = slots.map((sl) => {
      const at = slotDate(sl, slotBase)
      const iso = at ? isoDate(at.y, at.m, at.d) : ''
      return {
        iso,
        // A date format, not artist copy, so it is upper-cased here rather than
        // through cased(): "JUN 12", "JUL 05".
        mark: at ? `${MONTHS[at.m].slice(0, 3).toUpperCase()} ${String(at.d).padStart(2, '0')}` : '',
        day: at ? DAY_FULL[weekdayOf(at.y, at.m, at.d)] : '',
        // Paperback's layout-2 390 row prints the short weekday (`Thu`), and sets the price's leading words small over the rest (`From` over
        // `£1,200`, section call 8 (4)): `slotPriceParts`, which the inline editor's part slots cut alike.
        short: at ? CAL_DAYS[weekdayOf(at.y, at.m, at.d)] : '',
        kind: cased(sl.kind ?? ''),
        price: sl.price ?? '',
        priceParts: slotPriceParts(sl.price),
        // Lattice's layout-2 390 strip fits an amount to the room its tapped arrow leaves, by the widest word (plans/lattice/layout-2.md, section 8).
        ...(T.name === 'Lattice' && d === 1 && {
          amountEms: +Math.max(0, ...unbrokenRuns(slotPriceParts(sl.price).amount ?? '').map(lt2WordEms)).toFixed(3),
        }),
        booked: iso ? booked.has(iso) : false,
        // A slot that has passed, live only — the cells' `dead`.
        dead: dead(iso),
        // Layout 2's foot line when this slot is picked — the frame's own
        // "Thursday evening selected", the weekday and the slot's kind. The raw
        // kind, since `kind` above is already cased and cased() runs once here.
        line: at && !dead(iso)
          ? cased(`${[DAY_FULL[weekdayOf(at.y, at.m, at.d)], String(sl.kind ?? '').trim().toLowerCase()]
            .filter(Boolean).join(' ')} selected`)
          : '',
      }
    })
    // `bookTo` minus `calendar` itself — the tier pills' rule, and for the same
    // reason: CTA_TARGETS.book ends at this section, so the pill would otherwise
    // scroll the visitor to the panel they are already reading. With neither a
    // form nor a pricing section on the page it resolves to nothing and BookPill
    // stays a span.
    vm.calBookTo = firstPresent(CTA_TARGETS.book.filter((x) => x !== 'calendar'), navSections)
    // Paperback's layout 2 (plans/paperback/layout-2.md, section 8): the line over the heading, `Book <first name>®` until typed (section
    // call 8 (2); fieldSeed mirrors it), and the tabs beside it (section call 8 (1)): this section, pricing and the form, each drawn while its
    // words are not emptied and (past the first, which is this section) while its section is on the page.
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 8) takes the whole arm, Paperback's four answers as they stand, with
    // the tabs' seeds from its own table: the line, the tabs, the arrows' name, the trimmed labels and the live resting cue. `cal2` (above, at the
    // heads) is the template's `COPY2.calendar` row, so a layout 2 takes the arm by having one.
    if (cal2) {
      vm.calKicker = String(cv('eyebrow', cal2KickerOf(artistName))).trim()
      vm.calTabs = [['tabDates', 'calendar'], ['tabPackages', 'pricing'], ['tabEnquire', 'form']]
        .map(([k, to]) => ({ label: String(cv(k, cal2[k])).trim(), to }))
        .filter((t) => t.label && (t.to === 'calendar' || navSections.some((n) => n.cat === t.to)))
      // The words name each arrow for screen readers (not printed), so emptied they read their seed again: a link needs a name.
      vm.calSlotCta = String(vm.calSlotCta ?? '').trim() || cased(CAL_SLOT_CTA)
      // Each label's `↓` is tied to its last word by a no-break space, which a trailing space would undo.
      vm.calDateLabel = String(vm.calDateLabel ?? '').trim()
      vm.calAvailLabel = String(vm.calAvailLabel ?? '').trim()
      // The frame rests on its first card, picked (yellow). Live, a seeded `open` (12 June 2025) has passed, so nothing would be cued and a
      // seeded published page would never draw that card: there the cue moves with the seeded rows, which count from today, to the first
      // row, unless that day is booked (the cue never slides sideways). An `open` the artist typed keeps the seam's rule.
      if (c.open === undefined && openIso < nowIso) {
        const first = vm.calSlots[0]
        vm.calPick = first?.iso && !first.booked && !first.dead ? first.iso : ''
      }
    }
  }
  // The tour-date rows of the calendar's unreachable fallthrough after layout 4. It sat under `map` for
  // years on the strength of its name; nothing in the events map reads it.
  vm.cities = CITIES

  // map
  //
  // The real map (user call, 2026-11-09): `mapGeo` is the centre and radius the
  // live map frames, and is null for a caller that does not opt in with
  // `realMap` (the layout picker's thumbnails and the setup modal's cards mount
  // every layout, and a WebGL context apiece is too many), which keep the
  // seeded raster as a picture of one. The live map draws no pins and no zoom
  // buttons (the view is fixed: a place and a reach); they stay for that
  // raster stand-in only, so `pins` and each gig's `pin` are still resolved.
  vm.pins = PINS
  const mapPlace = mapPlaceOf(c)
  const mapMiles = mapMilesOf(c)
  vm.mapGeo = realMap && cat === 'map' ? { lat: mapPlace.lat, lon: mapPlace.lon, miles: mapMiles } : null
  // The events map renders on `mapBg` for Retro rather than the page background,
  // so a row hue has to separate from that charcoal — Retro's near-black tag reads
  // fine on sand and disappears on the dark. Fall back to the cream, as §10.2 does.
  // `v0` too, matching the section root's own `darkMap`: the gig rows only render
  // in that layout, and the flat one keeps the page's ground. Retro's alone: Lime's
  // map frame stands on a *light* band (Scheme 4), not a lifted charcoal.
  const gigDark = cat === 'map' && vm.v0 && T.name === 'Retro'
  const gigGround = gigDark ? vm.mapBg : bg
  const gigFallback = gigDark ? vm.mapFg : tx
  // The gig list follows `songs`, not `tracks`: one key, one shape. An absent
  // key means the seeded list (gigsSeed(): GIGS, or Backline's layout-1 times), an emptied array means no gigs, and there is no
  // null sentinel. Venue and city are *not* put through cased() — the seeds are
  // deliberately mixed-case ("Private wedding", "Lake District") and the
  // renderer sets the venue in the display face without a transform.
  //
  // Two things are resolved here rather than in EncoreSection, which does no
  // maths of its own: `url`, the row's tickets link, normalised through extUrl
  // for the same <base href> reason as the Soundcloud button — a schemeless
  // address would resolve against the builder; and `pin`, the position this gig
  // lights on the map, paired by index because PINS is a fixed five over a fixed
  // raster (gone with the real map). The hue is computed over the *whole* list, never a page of it, or a
  // gig would change colour as the pager turned.
  //
  // A gig with nothing in it is dropped first (`blankRow()`, the JP-051 sweep),
  // so the pins, the hues, the pager and the chips all follow the rendered
  // list: otherwise it is a blank row that lights a pin.
  const gigRows = Array.isArray(c.gigs) ? c.gigs : gigsSeed(T.name, d)
  const gigList = gigRows.filter((g) => !blankRow(g, GIG_KEYS))
  // Today, for each gig's status: live only, the calendar's rule, so the canvas
  // has no date and draws no pill (JP-106, user call, 2026-10-06).
  const gigToday = live ? parseDate(today) : null
  // The pill's two words: literals, the frames' own (every master types them
  // in sentence case), and no field, since no ticket asks for one (the JP-071
  // / JP-090 question). `cased()` is a passthrough on every template today.
  vm.gigStatus = { upcoming: cased('Upcoming'), past: cased('Past') }
  vm.gigs = gigList.map((g, i) => {
    const h = T.tags[i % T.tags.length]
    return {
      venue: g?.venue ?? '', city: g?.city ?? '', time: g?.time ?? '',
      month: g?.month ?? '', day: g?.day ?? '',
      // Sold out, in the Tickets button's place (JP-184's stamp, JP-208's pill), by the row's place in the list as stored.
      soldOut: gigSoldOut(g, gigRows.indexOf(g), T.name, d),
      // Paperback's row prints the city and the time on one line, and a missing half takes the separator with it.
      line: [String(g?.city ?? '').trim(), String(g?.time ?? '').trim()].filter(Boolean).join(' · '),
      // Layout 3's disc prints it under the day, the frames' JUL / 12 / SAT
      // (JP-069): derived, never typed, so it cannot contradict the date, and
      // '' — no third line — for a row with no year or a date that is not one.
      // `year` itself is printed nowhere, so `when` and `meta` do not read it.
      weekday: gigWeekday(g?.year, g?.month, g?.day),
      pin: PINS[i % PINS.length],
      // Layout 3's row pill, 'upcoming' | 'past' | '' (JP-106): the same date
      // against today, '' on the canvas and wherever the weekday is ''. A gig
      // dated today is upcoming.
      status: gigStatus(g?.year, g?.month, g?.day, gigToday),
      url: extUrl(g?.link ?? ''),
      // Layout 2's Get Directions pill, a route to the venue.
      directions: directionsUrl(g?.venue, g?.city),
      // Layout 2's card chip: when the featured gig is, which the frame's stat
      // row printed until it took the frame's own three cells back.
      when: [`${g?.month ?? ''} ${g?.day ?? ''}`.trim(), String(g?.time ?? '').trim()]
        .filter(Boolean).join(' · '),
      // Layout 4's ticker prints the gig on one line — "Manchester · JUL 12 ·
      // 22:00", the frame's own second line — and every one of those three is
      // emptiable, so it is composed here rather than joined in the section:
      // the testimonials' `byline` rule, or an artist who leaves the time off
      // (which `LIST.map` does every fourth row) would publish a trailing
      // separator. The month is upper-cased here (JP-080): the frame types
      // "JUL", and every other map layout upper-cases it in CSS, which one
      // composed string cannot take for its month alone. The city and day stay
      // as they were typed.
      meta: [String(g?.city ?? '').trim(),
             `${String(g?.month ?? '').trim().toUpperCase()} ${g?.day ?? ''}`.trim(),
             String(g?.time ?? '').trim()].filter(Boolean).join(' · '),
      // What layout 3's chip row matches a row against. Case-folded here rather
      // than in EncoreSection, and beside the label it was folded from, so a
      // theme that upper-cases the chip cannot stop it matching its own gigs —
      // `vm.songs.tags`' rule exactly.
      cityKey: String(g?.city ?? '').trim().toLowerCase(),
      hue: Math.abs(lum(h) - lum(gigGround)) > 0.22 ? h : gigFallback,
    }
  })
  // §10.2 layout 3's filter row, derived from the gigs' own cities the way
  // `repChips` derives the repertoire's from the songs' tags — one chip per
  // distinct city with the number of shows in it, behind the same All reset.
  // The frame's own row is All / Upcoming · 5 / Past · 3 / Filter ↓, and every
  // one of those is a status the section cannot know (nothing here reads the
  // clock) or a control with nothing to open; the city is what the heading
  // "Where I'm playing." is actually about, and it is the artist's own typing.
  //
  // Deduped case-insensitively, keeping the casing it was first typed in, and
  // **not built at one city**: a row of All plus one chip filters to the same
  // list twice, which is the pager's and the pricing chip row's rule — a
  // distinction that distinguishes nothing is not a design. A gig with no city
  // joins no chip and is reachable under All alone, `repFlat`'s promise.
  const gigCities = new Map()
  gigList.forEach((g) => {
    const label = String(g?.city ?? '').trim()
    if (!label) return
    const k = label.toLowerCase()
    if (!gigCities.has(k)) gigCities.set(k, { label, city: k, n: 0 })
    gigCities.get(k).n += 1
  })
  vm.gigChips = gigCities.size > 1
    ? [{ label: cased(REP_ALL), city: null, n: vm.gigs.length },
       ...[...gigCities.values()].map((ch) => ({ ...ch, label: cased(ch.label) }))]
    : []
  // Layout 4's stat wall (JP-077 · JP-078 · JP-082, user call, 2026-09-29): the
  // artist's cards, the songs rule — an absent key means the frame's four
  // (MAP_STATS_4), an emptied array means none, and no null sentinel. A row
  // with nothing in it is dropped before anything indexes it (`blankRow()`,
  // every key, JP-051's rule), so a blank row neither draws an empty card nor
  // takes a seat's hue. Each part is trimmed and left as typed: the card's CSS
  // upper-cases the label, and the frame's value and sub are its own casing.
  vm.mapStats = (Array.isArray(c.stats) ? c.stats : mapStatsSeed(c))
    .filter((r) => !blankRow(r, STAT_KEYS))
    .map((r) => {
      const value = String(r?.value ?? '').trim()
      return {
        label: String(r?.label ?? '').trim(),
        value,
        sub: String(r?.sub ?? '').trim(),
        // The value's widest word in the display face's ems × `faceK`
        // (`navFace`'s table) — the quotes' `wordEms`, per row (JP-110, user
        // call, 2026-10-06). The `s.limeTree` stat cell fits the numeral to it,
        // so a city wraps between words and never inside one — Pop's in
        // Titan's ems (`navFace`'s). Undefined under Retro.
        wordEms: vm.limeTree && navFace ? +Math.max(0, ...value.split(/\s+/).map(navFace)).toFixed(3) : undefined,
      }
    })
  // Gigs to a page in the compact tile. It is PINS.length rather than a literal
  // five: a page's worth of gigs is what one set of distinct pin positions can
  // light, so the two counts have to move together.
  vm.gigPage = PINS.length
  // `kicker` is layout 2's "Travel radius" alone and `listLabel` layout 1's
  // "Upcoming gigs" alone (JP-090, JP-095 (b); the other layouts' eyebrows and
  // layout 2's list label were removed 2026-11-12).
  // A layout 2 with a tree of its own (`copy2`; fieldSeed reads the same table) seeds both in its frame's words (`Travel radius`, `Other
  // upcoming`), and prints the list label again, over the rows under its travel card.
  const map2 = cat === 'map' ? copy2('map', T.name, d) : undefined
  vm.mapKicker = cv('kicker', (map2 ?? map3)?.kicker ?? MAP_KICKER_2)
  vm.mapListLabel = cv('listLabel', map2?.listLabel ?? MAP_LIST_LABEL)
  // …and its travel card's tag, `Confirmed`: uncased, '' (not drawn) when emptied.
  vm.mapChip = map2 ? cv('chipLabel', map2.chipLabel) : ''
  // The gig its map card rests on while the visitor has picked none (`mapCueOf`: the third on those layout 2s while the list is the
  // sample, else 0, the seam's page-first), an index into `vm.gigs`.
  vm.mapCue = cat === 'map' ? Math.max(0, Math.min(mapCueOf(c, T.name, d), vm.gigs.length - 1)) : 0
  // …and its foot line, `UK · 5 pins · 120 mi radius` (`mapFootOf`).
  vm.mapFoot = map2 ? mapFootOf(c, vm.gigs.length) : ''
  // Paperback's layout 3 (plans/paperback/layout-3.md, section 8): its tabs, each with its count, its rows' places in `vm.gigs` and the map's foot line, which counts
  // the pins under it. Live a gig is counted by its date (`status`), one with no real date under the first tab alone; the canvas has no date and counts every
  // gig as upcoming (user call, 2026-12-29). The controls' words read their seed again when emptied.
  if (map3) {
    const word = (k) => String(cv(k, map3[k])).trim() || map3[k]
    const lead = String(cv('footLabel', mapCountryOf(c))).trim()
    const all = vm.gigs.map((_, i) => i)
    const rowsOf = { chipAll: all, chipUpcoming: live ? all.filter((i) => vm.gigs[i].status === 'upcoming') : all, chipPast: live ? all.filter((i) => vm.gigs[i].status === 'past') : [] }
    vm.gigTabs = Object.entries(rowsOf).map(([key, rows]) => ({ key, label: word(key), count: key !== 'chipAll', n: rows.length, rows, foot: mapFootOf(c, rows.length, lead) }))
    vm.mapTickets = word('ticketsLabel')
    vm.mapMore = word('cta')
    vm.mapLess = word('ctaLess')
    vm.mapSeal = String(cv('ringText', map3.ringText)).trim()
  }
  // JP-095 (b) · JP-096 — the rest of layout 2's travel card, uncased: the two
  // locations' labels and captions and the stat row's labels, each dropped
  // when emptied, and the two pills, which read their seed again
  // (`formMsgLabel`'s rule). The home value is `vm.location`, the header's.
  vm.mapHomeLabel = cv('homeLabel', MAP_HOME_LABEL)
  vm.mapHomeCaption = cv('homeCaption', MAP_HOME_CAPTION)
  vm.mapVenueLabel = cv('venueLabel', MAP_VENUE_LABEL)
  vm.mapVenueCaption = cv('venueCaption', MAP_VENUE_CAPTION)
  vm.mapRadiusLabel = cv('radiusLabel', MAP_RADIUS_LABEL)
  vm.mapTimeLabel = cv('travelTimeLabel', MAP_TIME_LABEL)
  vm.mapFeeLabel = cv('feeLabel', MAP_FEE_LABEL)
  const mapVenueSeed = map2?.venueCta ?? MAP_VENUE_CTA
  const mapRouteSeed = map2?.routeCta ?? MAP_ROUTE_CTA
  vm.mapVenueCta = String(cv('venueCta', mapVenueSeed)).trim() || mapVenueSeed
  vm.mapRouteCta = String(cv('routeCta', mapRouteSeed)).trim() || mapRouteSeed
  // Whether the Venue Link pill's label may wrap: only once it is typed longer
  // than the seed. Lime's 768 frame overlaps the seed's text with the disc, and
  // its fit runs the one-line label 1px into the gap; a label free to wrap
  // breaks there onto two lines and lifts the pill 1.6px.
  vm.mapVenueCtaWraps = vm.mapVenueCta.length > MAP_VENUE_CTA.length
  // JP-105 — layout 3's line under the map seeds its frames' "120 mi radius";
  // JP-124 — layout 2's Max travel "120 mi".
  vm.mapRadius = mapRadiusText(d, mapMiles)
  vm.mapBase = cv('base', mapBaseSeed(c, theme.name, d))
  vm.mapTerms = cv('terms', mapTermsSeed(c))
  // Backline's layout-1 map words (JP-183, JP-184), of which Headliner's reads `soldLabel` (JP-208): uncased, each '' (not drawn) when emptied.
  vm.mapWords = cat === 'map' ? frameWords({ ...MAP_BACKLINE, dotLabel: mapDotSeed(c) }) : null
  // The home value on layout 2's travel card is the map's own town now
  // (reverses JP-096), as the frame prints it, "Manchester, UK": the town and
  // its country code, which also keeps it apart from a gig's bare city when a
  // click on the canvas has to tell the two apart.
  vm.mapHome = mapBaseStat(c, 16)
  // The place under Lattice's layout-1 marker: the map's town alone, as its frames print it (JP-249).
  vm.mapMarker = mapPlaceLabel(c, 16)
  vm.mapTravelTime = cv('travelTime', MAP_TRAVEL_TIME)
  vm.mapFee = cv('fee', MAP_FEE)
  // A layout-2 travel card whose tree fits its stat values (section 9 of the Midcentury and Headliner plans): each value's widest word in the display face's
  // ems, tracked as the tree sets it, so a long word sets smaller instead of breaking inside itself (the 768 tile holds about six capitals at the frame's 19).
  const statEms = map2 && STAT_EMS[T.name]
  if (statEms) {
    const wordEms = (v) => +Math.max(0, ...String(v ?? '').split(/\s+/).filter(Boolean).map((w) => statEms(w.toUpperCase()))).toFixed(3)
    vm.mapStatEms = { radius: wordEms(vm.mapRadius), travelTime: wordEms(vm.mapTravelTime), fee: wordEms(vm.mapFee) }
  }
  // Headliner's and Backline's layout-2 lists set each date in a fixed column on one line: the date's ems, so a longer one (`March 12`) sets smaller.
  const dateEms = map2 && { Headliner: hl2WordEms, Backline: bl2NameEms }[T.name]
  if (dateEms) {
    vm.gigs = vm.gigs.map((x) => ({ ...x, dateEms: +dateEms([x.month, x.day].filter(Boolean).join(' ')).toFixed(3) }))
  }
  // Layout 3's map panel copy — the frame's own, seeded and emptiable (QA,
  // 2026-09-15). The ring labels run inner ring first.
  vm.mapStatus = cv('status', MAP_STATUS)
  vm.mapUpdated = cv('updated', MAP_UPDATED)
  vm.mapRings = mapRingLabels(mapMiles)
  vm.mapMiles = mapMiles
  vm.mapExpand = cv('expand', MAP_EXPAND)
  // Layout 4's panel note beside "Travel & reach", the frame's own copy (QA,
  // 2026-09-15). Emptiable.
  vm.mapSpan = cv('span', MAP_SPAN)
  // Layout 3's foot pill. Uncased, the footer's rule: the pill has always drawn
  // an uncased label and casing it would shout on Pop.
  vm.mapCta = cv('cta', 'See all gigs')

  // testimonials — the songs rule, the gigs' and the packages': an absent key
  // means the seeded reviews (quotesSeed()), an emptied array means no reviews at all, and
  // there is no null sentinel. It was three flat keys over a fixed three rows,
  // which reached one review and could not add a fourth.
  // A review with nothing in it is dropped first (`blankRow()`, the JP-051
  // sweep): it would page to an empty card, add a numbered tile to layout 2's
  // rail and an empty cell — counted in the stat — to layout 3's wall.
  const quoteList = (Array.isArray(c.quotes) ? c.quotes : quotesSeed(T.name, d)).filter((r) => !blankRow(r, QUOTE_KEYS))
  // …and Midcentury's (plans/midcentury/layout-2.md, section 11): the same tiles, its own seed tables.
  // The templates with a `COPY2.testimonials` row (data.js), one table a template: its words and its reviews.
  const testi2 = cat === 'testimonials' ? copy2('testimonials', T.name, d) : undefined
  // Paperback's layout 3 (plans/paperback/layout-3.md, section 10) reads its own table, its discs' marks fitted as layout 2's are.
  const testi3 = cat === 'testimonials' ? copy3('testimonials', T.name, d) : undefined
  // A name of two halves joined by `&` keeps it (`Sarah & Tom` → `S&T`): each half's first initial, upper-cased; '' when either half is empty.
  const amped = (who) => {
    const halves = who.split('&').map((h) => initialsOf(h.replace(/[^\p{L}\p{N}\s]/gu, ' ')).slice(0, 1))
    return halves.length === 2 && halves.every(Boolean) ? halves.join('&') : ''
  }
  vm.quotes = quoteList.map((r, i) => {
    const who = String(r?.who ?? '').trim()
    const role = String(r?.role ?? '').trim()
    // Cased, as the featured quote always was — but now every row rather than
    // only the first, which is what closes the three-up layout's old seam.
    const quote = cased(String(r?.quote ?? '').trim())
    return {
      quote,
      // The review's widest word in the display face's ems × `faceK`
      // (`navFace`'s table) — `titleWordEms`' rule, per row, since the quote
      // is not `vm.title`. Editorial's layout-1 card sets it as a hand-scaled
      // Bold in the frame (Gloock's 400 here) whose frame breaks nothing inside
      // a word only because the demo face is narrower; the card fits the size
      // to this word instead. Pop's layout-1 card is the same case in Titan:
      // its 390 frame breaks PROFESSIO / NAL inside the word. Undefined off
      // those two.
      wordEms: T.name === 'Editorial' || T.name === 'Pop'
        ? +Math.max(0, ...quote.split(/\s+/).map(navFace)).toFixed(3)
        // Lattice's layout-1 quote is fitted to its widest word too (a long one would outrun the
        // 304 box at 390); its alias sets the face 0.004em open (the header's tracking).
        : T.name === 'Lattice' && d !== 1
        ? +Math.max(0, ...quote.split(/\s+/).map((w) => latticeEms(w) + 0.004 * [...w].length)).toFixed(3)
        // Its layout-2 quote is Archivo Regular, fitted to its widest unbroken run against the card's measure (user call, 2026-12-24), in Figtree Bold's ems: the
        // Regular sets 0.74 to 1.02 of that table (measured 2026-12-24 over Latin words, digits, an address, Cyrillic and Greek; ordinary words 0.92 to 0.97), so only
        // a run of `@`, `…` or `Æ` outruns it, and that breaks inside itself. Han, kana and Hangul wrap between any two characters, so they never shrink it.
        : T.name === 'Lattice'
        ? +Math.max(0, ...unbrokenRuns(quote).map((w) => figtreeEms(w, 0))).toFixed(3)
        // Paperback's layout-1 quote is fitted to its widest word as the form's head is: Bricolage's table less the
        // frames' -0.035em tracking, times 1.12 (the table is read at 1000px; 32-48px type sets 7-12% wider).
        : T.name === 'Paperback' && d === 0
        ? +(1.12 * Math.max(0, ...quote.split(/\s+/).map((w) => bricolageEms(w) - 0.035 * [...w].length))).toFixed(3)
        // Headliner's layout-1 quote is Anton at the frames' -0.005em, fitted to its widest word against the figure's width (a long word would outrun the 342 at 390).
        : T.name === 'Headliner' && d === 0
        ? +Math.max(0, ...quote.split(/\s+/).map((w) => antonEms(w, -0.005))).toFixed(3)
        // Backline's layout-1 quote is TT2020 at the frames' -0.045em, monospaced, so its widest word is a character count (`ttEms`).
        : T.name === 'Backline' && d === 0
        ? +Math.max(0, ...quote.split(/\s+/).map((w) => ttEms(w))).toFixed(3)
        // Midcentury's layout-1 quote is League Spartan Bold upper-cased by CSS and tracked +0.5 %, fitted to its widest word against the figure
        // (1000 / 539.8 / 342): the bio's `titleWordEms` rule, per row.
        : T.name === 'Midcentury' && d === 0
        ? +Math.max(0, ...quote.split(/\s+/).map((w) => spartanEms(w.toUpperCase()) + 0.005 * [...w].length)).toFixed(3)
        // Headliner's layout-2 quote is Fraunces Light Italic, fitted to its widest word against the card's measure (user call, 2026-12-21):
        // Fraunces' table is Retro's Black, and the Light Italic sets 0.61 to 0.91 of it (measured 2026-12-21 over Latin words, digits, an
        // address and Cyrillic; ordinary words 0.72 to 0.84), so 0.85 of it: a word that only `QQQQ` outruns breaks inside itself instead.
        : T.name === 'Headliner' && d === 1
        ? +(0.85 * Math.max(0, ...quote.split(/\s+/).map(frauncesEms))).toFixed(3)
        // Backline's layout-2 quote is TT2020 at the frames' -0.03em, fitted to its widest word against the card's measure (user call, 2026-12-22): the heads'
        // count (`bl2NameEms`, tracked -0.045em) opened by .015em a letter. Han, kana and Hangul wrap between any two characters, so they never shrink it.
        : T.name === 'Backline' && d === 1
        ? +Math.max(0, ...unbrokenRuns(quote).map((w) => bl2NameEms(w) + 0.015 * [...w].length)).toFixed(3)
        : undefined,
      who,
      role,
      when: String(r?.when ?? '').trim(),
      // The attribution is composed here and never in EncoreSection: with both
      // halves editable, joining them there prints a bare separator the moment
      // one is emptied. The calendar's one-composed-line-per-cell rule.
      byline: [who, role].filter(Boolean).join(' · '),
      // Layout 2's selector tile, composed here for the same reason: the
      // reviewer's initials, or the row's own number when the name is empty,
      // since a rail of blank tiles cannot be picked from. Punctuation is
      // spaced out first — `initialsOf` splits on whitespace alone, and the
      // frame's own "Sarah & Tom" would otherwise mark the tile "S&".
      mark: ((testi2 || testi3) && amped(who)) || initialsOf(who.replace(/[^\p{L}\p{N}\s]/gu, ' ')) || String(i + 1),
    }
  })
  // Paperback's layout-2 tiles keep the frame's `&` (`S&T`, section call 11), and are fitted to their disc by the mark's width in Figtree
  // Bold's ems (`markEms`).
  // Midcentury's are Space Mono at the frames' -2.9 %.
  if (testi2 || testi3) vm.quotes.forEach((r) => { r.markEms = +(TESTI2_MARK_EMS[T.name] ?? TESTI2_MARK_EMS['*'])(r.mark).toFixed(3) })
  // The review the card rests on (`testiRestOf`, data.js): the frame's lit tile, the second, while the reviews are the sample ones (section
  // call 11), else the first. Read by Paperback's layout 2 alone, which clamps it to the list; every other layout rests on 0 as before.
  vm.testiRest = cat === 'testimonials' ? testiRestOf(c, T.name, d) : 0
  // Layout 2 is the first design to head this section — layout 1 is the card
  // alone — so both of these reach it and nothing else, the way FIELDS.form's
  // stage photo reaches one layout. The line is prose and stays uncased; the pill
  // keeps the uncased label every other Book Now on the page draws.
  vm.testiSub = cv('sub', testi3?.sub ?? DEFS.testiSub)
  vm.testiCta = cv('cta', testi2 ? testi2.cta : 'Book Now')
  // Paperback's layout-2 script over the heading (section 11), uncased and dropped when emptied.
  vm.testiEyebrow = testi2 || testi3 ? String(cv('eyebrow', (testi2 ?? testi3).eyebrow)).trim() : ''
  // Its rating card (user calls, 2026-12-30): the five stars follow the score to the nearest half, each 0, 0.5 or 1; a score that is no number from 0 to 5 has none, and
  // no `/5` either. An emptied score and line leave no card.
  if (testi3) {
    const score = String(vm.testiRating ?? '').trim()
    const n = /^\d+(?:[.,]\d+)?$/.test(score) ? Number(score.replace(',', '.')) : NaN
    const half = n >= 0 && n <= 5 ? Math.round(n * 2) / 2 : null
    vm.testiScore = {
      score, line: String(vm.testiSub ?? '').trim(), stars: half === null ? null : Array.from({ length: 5 }, (_, i) => Math.min(1, Math.max(0, half - i))),
    }
  }

  // form
  vm.formPara = cv('para', form3 ? form3.para : DEFS.formPara)
  // Layout 2's stage photograph, and the third single-photo slot in the file
  // after `image` and `avatar`. It is a slot of its own for the reason the
  // header's two are: this section's `image` is
  // *already* the artist — RETRO_PHOTOS.form is the portrait crop, and layout 1
  // draws it as the 48px circle beside the brand — so the scene above the
  // heading cannot share the key without changing what layout 1 renders. Same
  // three states as vm.image: absent → the seed, null → the placeholder,
  // string → an upload.
  // Paperback's layout 2 draws two (section call 10 (1)): `photo` the left, `photo2` the right, each a seed of its own (the design's,
  // `defaultImage` reading `layouts[d]`).
  vm.formPhoto = c.photo !== undefined ? (c.photo ?? undefined) : defaultImage(cat, T.name, 'photo', d)
  vm.formPhoto2 = c.photo2 !== undefined ? (c.photo2 ?? undefined) : defaultImage(cat, T.name, 'photo2', d)
  // Midcentury's layout-2 left photograph is the bio's tall armchair file in a wide box (plans/midcentury/layout-2.md, section 10): the
  // seed alone is seated on the performer's head and shoulders, the frame's crop; an upload is framed in the crop editor and stays centred.
  // Lattice's (plans/lattice/layout-2.md, section 10) is the portrait, cut 14 % down in the same way.
  // Paperback's layout 3 (plans/paperback/layout-3.md, section 9) seats its band's picture on the singer, which the wide 1440 crop would cut at the chin.
  vm.formPhotoPos = c.photo !== undefined ? undefined : form3 ? P3_FORM_POS : cat === 'form' && d === 1 ? { Midcentury: MC2_FORM_FOCUS, Lattice: LT2_FORM_FOCUS }[T.name] : undefined
  // The address every enquiry is mailed to, and the whole of this section's
  // live seam. It was a field that edited nothing until the submit was made
  // real — cta's and para's state on the booking calendar before it. One
  // emailAddr() refuses folds to '' (JP-049), the empty address's own state, so
  // the submit stays a span on both surfaces and the confirmation panel can
  // never print it; a pasted mailto: is taken off.
  vm.formEmail = emailAddr(cv('email', FORM_EMAIL))
  // Layout 4's frame types "Check Availability" (JP-054), and Lime's, Grunge's
  // and Editorial's layout 1 "Enquire" (JP-089); EditPanel calls the same
  // formBtnSeed().
  vm.formBtn = cv('button', formBtnSeed(T.name, d))
  // Layout 4's small-caps line under the head, the frame's "Enquire". Emptied,
  // the line drops.
  vm.formSub = cv('sub', FORM_SUB_4)
  // Layout 2's card: its price row, bookings line, submit label and the line
  // under it, each seeded with the frame's copy. The label is the submit, so an
  // emptied one falls back to `button` rather than leaving a wordless pill.
  vm.formPrice = cv('price', FORM_PRICE)
  vm.formPriceUnit = cv('priceUnit', FORM_PRICE_UNIT)
  vm.formBookings = cv('bookings', FORM_BOOKINGS)
  // A layout-2 card that sets its price in a column at most half its head row (plans/midcentury/layout-2.md, section 10) fits it by its widest
  // word in the face's ems (`FORM2_PRICE_EMS`), so the tree sets a long word smaller instead of breaking inside it.
  const priceEms2 = form2 && FORM2_PRICE_EMS[T.name]
  if (priceEms2) {
    // Backline's and Lattice's by their unbroken runs, so a Japanese price wraps between its signs at the frame's size (user call, the sweep, 2026-12-23).
    const words = T.name === 'Backline' || T.name === 'Lattice' ? unbrokenRuns(vm.formPrice ?? '') : String(vm.formPrice ?? '').split(/\s+/).filter(Boolean)
    vm.formPriceEms = +Math.max(0, ...words.map(priceEms2)).toFixed(3)
  }
  // A layout-2 form types the button in the frame's case (`form2`, its `COPY2.form` row, above; fieldSeed reads the same row).
  vm.formCta = cv('cta', (form2 ?? form3)?.cta ?? FORM_CTA) || vm.formBtn
  // …and its line over the heading, and Paperback's seal words (section 10; the only row with a `ringText`), uncased and dropped when emptied (the seal stays, bare).
  vm.formEyebrow = form2 ? String(cv('eyebrow', form2.eyebrow)).trim() : ''
  // Paperback's layout 3 has seal words of its own too (plans/paperback/layout-3.md, section 9).
  const formRing = (form2 ?? form3)?.ringText
  vm.formRingWords = formRing !== undefined ? String(cv('ringText', formRing)).trim() : ''
  vm.formNote = cv('note', FORM_NOTE)
  // Layout 3's eyebrow, the frame's own copy, seeded and emptiable (QA, 2026-09-15).
  vm.formAvailable = cv('available', form3 ? form3.available : FORM_AVAILABLE)
  vm.formPromises = tierFeats(cv('promises', FORM_PROMISES.join('\n')))
  // §10.2 layout 4's right-hand column: 01 / 02 / 03 squares beside the
  // artist's steps, each a title over a second line, as all nine frames draw
  // them (JP-079 · JP-081, user call, 2026-09-29, reversing JP-054's "the
  // steps stay one line"; the column numbered the promises until then). The
  // songs rule: an absent key means the frames' three (FORM_STEPS), an emptied
  // array means none, and no null sentinel. A blank row is dropped before the
  // numbering (`blankRow()`, every key, JP-051's rule), so the numerals run on
  // with no gap; each line is trimmed, uncased, and dropped alone when empty.
  // The numeral is composed here for `vm.tracks[].n`'s reason: the renderer
  // prints strings and pads nothing.
  vm.formSteps = (Array.isArray(c.steps) ? c.steps : FORM_STEPS)
    .filter((r) => !blankRow(r, STEP_KEYS))
    .map((r, i) => ({
      n: String(i + 1).padStart(2, '0'),
      title: String(r?.title ?? '').trim(),
      sub: String(r?.sub ?? '').trim(),
    }))
  // That column's own head. A literal the view-model owns, `formAgain`'s
  // rule, upper-cased by the renderer's display face rather than here.
  vm.formStepsLabel = 'What happens next'
  // §10.2 layout 4 outlines every box and rules every step row in one hue, and
  // the frame's `sem/stroke/2` #5B5E2E is `vm.tierRow.card` exactly — the
  // pricing stack's own seat, the first palette tag that clears `tierHues`'
  // 0.22 against the page ground. Taken rather than derived a second time
  // because the job is the same one that walk was written for: a line or an
  // outline that has to read against the *page*, where a tag can be the page
  // ground itself and Retro's is the olive the frame binds.
  vm.formRule = vm.tierRow.card
  // The boxes are the artist's now, on the `songs` rule — absent key means the
  // seed, emptied array means none, no null sentinel. Every row is normalised
  // here so EncoreSection can switch on `kind` without a default of its own;
  // anything unrecognised is a text box.
  //
  // A box with neither a label nor a placeholder names nothing and would still
  // be required, so it is dropped here, on both surfaces, before anything
  // indexes the list (JP-051, `blankRow()` — JP-048's filter-first order), which
  // keeps formRows, formMailto and formCheck index-aligned. The exception comes
  // first: the guarded email row — FormFieldsField's `lastEmail`, the same test
  // over the same raw list — never drops, and an emptied label reads Email.
  // Layout 4 seeds the frame's own five boxes (JP-054), and layouts 2 and 3
  // their card's three (JP-070), FORM_BTN_4's rule: the gate is on the absent
  // key alone, and EditPanel's formFieldsVal calls the same formFieldsSeed().
  const formList = Array.isArray(c.fields) ? c.fields : formFieldsSeed(T.name, d)
  const formEmails = formList.filter((f) => f?.kind === 'email').length
  const formGuarded = (f) => f?.kind === 'email' && formEmails === 1
  vm.formFields = formList.filter((f) => formGuarded(f) || !blankRow(f, FORM_FIELD_KEYS)).map((f) => ({
    label: String((f && f.label) ?? '').trim() || (formGuarded(f) ? FORM_EMAIL_LABEL : ''),
    placeholder: String((f && f.placeholder) ?? '').trim(),
    kind: (f && (f.kind === 'email' || f.kind === 'name' || f.kind === 'number' || f.kind === 'date')) ? f.kind : 'text',
  }))
  // Two to a row, paired HERE rather than in EncoreSection, which does no
  // maths — the gigs' pin rule. It is not decoration: all three §10.2 frames
  // space the two fields *inside* a row by 12 (10 on the 390 one) and the rows
  // themselves by the panel's own 14, which one auto-flowing grid cannot
  // express, having a single rowGap. An odd count trails one half-width cell,
  // the pricing deck's rule — three columns stay three columns.
  vm.formRows = vm.formFields.reduce(
    (rows, f, i) => (i % 2 ? rows[rows.length - 1].push(f) : rows.push([f]), rows), [])
  vm.formTypes = songTags(cv('types', FORM_TYPES.join(', '))).map((l) => cased(l))
  vm.formMessage = cv('message', FORM_MESSAGE)
  // The two labels the frame prints over its controls, and the three lines the
  // live form needs. The three lines are literals the view-model owns,
  // vm.calPrompt's rule, so the section looks them up rather than writing copy
  // of its own. Both labels are the artist's: the message box's `messageLabel`
  // (JP-082) and the chip row's `typeLabel` (JP-090, user call, 2026-09-30).
  // Each reads its seed again when emptied, since the control it heads always
  // stands (FORM_EMAIL_LABEL's rule; `cv` does not trim). Both stay raw — the
  // render uppercases them in CSS, and the mailto body wants the message's as
  // written. The type's label never reaches the mailto: the picked chip goes
  // in the subject.
  vm.formTypeLabel = String(cv('typeLabel', FORM_TYPE_LABEL)).trim() || FORM_TYPE_LABEL
  vm.formMsgLabel = String(cv('messageLabel', FORM_MSG_LABEL)).trim() || FORM_MSG_LABEL
  vm.formSentTitle = cased('Check your mail app')
  vm.formSentBody = 'Your enquiry should be open in it, ready to send. If nothing happened, write to:'
  vm.formAgain = 'Write another'
  // Two of the view-model's six function-valued keys — the calendar's
  // layout-4 wizard carries three (`calWizard.dateOf`, `calMailto`,
  // `calCheck`) and Backline's and Headliner's footers one (`footMailto`) — and they are here for the reason enquiryLine() is not: their inputs are the visitor's
  // keystrokes, which sectionVm never sees, so neither can be resolved to a
  // string ahead of time. EncoreSection hands over indexes and raw strings and
  // gets an href and a verdict back — every label, address and case decision
  // is still bound in here, so the renderer composes nothing. Nothing
  // stringifies or clones a vm, so a function on it is safe.
  vm.formMailto = ({ vals, ti, msg }) => enquiryMailto(vm.formEmail, {
    type: vm.formTypes[ti] ?? '',
    fields: vm.formFields.map((f, i) => ({ label: f.label, value: (vals || [])[i] })),
    message: msg,
    msgLabel: vm.formMsgLabel,
  })
  // The enquiry form's own verdict (QA, 2026-11-15; `enquiryErrors` in data.js):
  // name, email and — where the layout draws a message box — the message are
  // required, the rest checked only when typed. Layouts 1 and 4 draw it.
  vm.formNeedsMsg = d === 0 || d === 3
  vm.formCheck = ({ vals, msg }) => enquiryErrors(vm.formFields, vals, today, { message: msg, needMsg: vm.formNeedsMsg })

  // footer
  vm.copyright = cv('copyright', copyrightOf(artistName))
  // The §10.2 footer frames break this line by hand after "make" and let the
  // measure fold the rest — that is what sets the three-line block the left
  // column is built round, and it does not fall out of the measure alone in a
  // display face narrower than the frame's. Kept in step with FIELDS.footer's
  // own default, and rendered `pre-wrap` so an edited statement can break too.
  // A layout-2 footer, *Statement* (design 1: Paperback's, Midcentury's, each plan's section 12), types no break: `foot2` is its `COPY2.footer` row
  // (`copy2`, which fieldSeed reads too), undefined at every other design and template.
  const foot2 = cat === 'footer' ? copy2('footer', T.name, d) : undefined
  vm.footerStatement = cased(cv('statement', foot2 ? foot2.statement : T.name === 'Headliner' ? FOOTER_STATEMENT_HEADLINER : T.name === 'Backline' ? FOOTER_STATEMENT_BACKLINE
    : FOOTER_STATEMENT))
  // The statement's widest word in the display face's ems × `faceK`
  // (`navFace`'s table) — `wordEms`' rule, for a third hand-scaled Bold that is
  // not `vm.title`: Editorial's footer fits the frame's 57.84 to it rather than
  // breaking inside a word. Pop's footer is the same case in Titan: the seed
  // sets its hand-scaled 40.38 in every column, so this guards a longer word.
  // Undefined off those two.
  vm.footerWordEms = T.name === 'Editorial' || T.name === 'Pop'
    ? +Math.max(0, ...vm.footerStatement.split(/\s+/).map(navFace)).toFixed(3)
    : undefined
  // Lattice's layout-1 footer fits its statement to its 11em measure the same way, in the alias's table with its
  // 0.004em tracking per glyph (the header's and the bio's rule).
  // Its design 1 (plans/lattice/layout-2.md, section 12) is measured with the other layout-2 footers, below.
  if (T.name === 'Lattice' && !foot2) {
    vm.footerWordEms = +Math.max(0, ...vm.footerStatement.split(/\s+/).map((w) => latticeEms(w) + 0.004 * [...w].length)).toFixed(3)
  }
  // Paperback's layout-1 footer sets the artist's name (not a statement, which it does not draw) in Bricolage, fitted to its
  // widest word: the table less the frames' -0.035em tracking, times a `fit` of 1.18. The table is read at 1000px and a name at 9-44px sets
  // wider; measured over single words at the 37-character cap at three widths (the name's natural width against its column at the fitted
  // size): ordinary words need 1.12 or less, a run of `W` 1.02 beyond that, `m` 1.01 and `M` 1.05, so 1.18 keeps every one on a single line.
  if (T.name === 'Paperback') {
    vm.footerWordEms = +(1.18 * Math.max(0, ...String(vm.brand || '').split(/\s+/).filter(Boolean).map((w) => bricolageEms(w) - 0.035 * [...w].length))).toFixed(3)
  }
  // Backline's layout-1 footer sets the artist's name in TT2020, which is monospaced, so the widest word is a character count (`ttEms`). The
  // template's dot is a run of its own that stays with the last word (BacklineFooter), so the last word is measured with it.
  // Its design 1, *Statement* (plans/backline/layout-2.md, section 12), is measured with the other layout-2 footers, below.
  if (T.name === 'Backline' && !foot2) {
    const words = String(vm.brand || '').split(/\s+/).filter(Boolean)
    if (words.length) words[words.length - 1] += '.'
    vm.footerWordEms = +Math.max(0, ...words.map((w) => ttEms(w))).toFixed(3)
  }
  // Midcentury's layout-1 footer sets the name one word a line (user call, section 11), upper-cased, in League Spartan tracked +0.5 %: the widest
  // word, the header's and the bio's sum, fits the mark cell (MidcenturyFooter).
  // Its design 1, *Statement* (plans/midcentury/layout-2.md, section 12), sets the statement large and the name small, each wrapping between words in its
  // own measure and fitted to its widest word (`vm.footerWordEms` the statement's there, `vm.footerNameEms` the name's), the same sum times MC2_FOOT_FIT.
  if (T.name === 'Midcentury' && !foot2) {
    vm.footerWordEms = +Math.max(0, ...String(vm.brand || '').split(/\s+/).filter(Boolean).map((w) => spartanEms(w.toUpperCase()) + 0.005 * [...w].length)).toFixed(3)
  }
  // A layout-2 footer, *Statement*, sets the statement large and the name small, each wrapping between words in its own measure and fitted to its
  // widest word in its face's ems (`FOOT2_EMS`): `vm.footerWordEms` the statement's there, `vm.footerNameEms` the name's.
  if (foot2) {
    // Backline's and Lattice's by their unbroken runs, so a Japanese statement or name wraps between its signs instead of setting as one long word.
    const runs = (t) => (T.name === 'Backline' || T.name === 'Lattice' ? unbrokenRuns(t) : t.split(/\s+/).filter(Boolean))
    const fit = (t) => +Math.max(0, ...runs(String(t || '')).map(FOOT2_EMS[T.name])).toFixed(3)
    vm.footerWordEms = fit(vm.footerStatement)
    vm.footerNameEms = fit(vm.brand)
  }
  // Paperback's seal's words (its section call 12), in capitals by the svg; emptied, the disc and the vinyl stay, bare. Only its row carries the key.
  if (foot2?.ringText !== undefined) vm.footerRingWords = String(cv('ringText', foot2.ringText)).trim()
  // The sitemap is the artist's now, so a row carries where it goes as well as
  // what it says — and it goes to one of two kinds of place, which is BookPill's
  // own `ext ? … : to` seam moved down to the row. 'link' takes the row's own
  // address through extUrl(), the normalisation living here and never in the
  // renderer (the gigs' rule); anything else is a section id, resolved against
  // the page the way firstPresent resolves the header's. A target the page does
  // not carry — a section deleted after the link was written, or the whole of
  // BLANK_PAGE — resolves to undefined rather than to a dead fragment.
  //
  // What happens then depends on the surface (§4.3a). The canvas keeps the row,
  // so the artist still sees the label they wrote and LinksField can say why it
  // goes nowhere. The published page leaves it out: a visitor gains nothing
  // from a word that does not link, which is the gallery's hide-the-empty-row
  // rule. Only a *missing section* is dropped. A 'none' row is a plain label the
  // artist chose, and a 'link' row whose address extUrl refuses stays a
  // picture, the Soundcloud rule, with UrlInput already saying why.
  //
  // A row with neither a label nor an address prints nothing to click, so it is
  // dropped on both surfaces, before the halving below (`blankRow()`, the
  // JP-051 sweep) — unlike a missing section, which the canvas keeps.
  const linkRows = (Array.isArray(c.links) ? c.links : footerLinksSeed(T.name, d)).filter((r) => !blankRow(r, LINK_KEYS))
  vm.footerLinks = linkRows.flatMap((r) => {
    // No target reads as 'none', which is what LinksField's select shows for it.
    const to = String(r?.to ?? '').trim() || 'none'
    const onPage = navSections.some((n) => n.cat === to)
    if (live && !onPage && to !== 'link' && to !== 'none') return []
    return [{
      label: cased(String(r?.label ?? '').trim()),
      to: to !== 'link' && onPage ? to : undefined,
      url: to === 'link' ? extUrl(r?.url) : '',
    }]
  })
  // The frames draw four and four, so the columns are the rendered list halved
  // with the remainder in the first. It runs after the drop above, or a deleted
  // section would leave the published columns lopsided. That is the pricing
  // deck's odd-count rule, and the first is the column the Book pill stands in,
  // so it is the one that should run long.
  // An empty second column is dropped rather than rendered as a nav with no
  // children: `links` is a flex row and an empty child still spends its gap. The
  // first is kept at any count, the pill being what it is there for.
  const footHalf = Math.ceil(vm.footerLinks.length / 2)
  vm.footerCols = [vm.footerLinks.slice(0, footHalf), vm.footerLinks.slice(footHalf)]
    .filter((colLinks, i) => i === 0 || colLinks.length)
  // Uncased, unlike vm.calCta and unlike every other string in this block: the
  // pill has always drawn `cta1`, which is uncased too, and caseText is only a
  // passthrough on the `title` themes. Casing it here would upper-case the
  // footer's pill on Pop — a picture that moved, on a change that was
  // only meant to hand the artist a field for a default they already had.
  vm.footerCta = cv('cta', foot2 ? foot2.cta : footerCtaSeed(T.name))
  // Midcentury's frames type the credit as Paperback's do (user call, section 11).
  // Paperback's layout-2 footer types the shared credit, capital P and all (section call 12).
  // …and so does Midcentury's (plans/midcentury/layout-2.md, section 12; 208:23839).
  vm.footerCredit = (T.name === 'Paperback' || T.name === 'Midcentury') && !foot2 ? FOOTER_CREDIT_PAPERBACK : FOOTER_CREDIT
  // Backline's layout-1 footer (JP-189, JP-190) and Headliner's (JP-210, JP-211): the column heads, the Social column and the guest
  // list, which are uncased and the two blocks' alone to read. A Social row with no name is blank; an address extUrl() refuses, or none, leaves the name as plain words.
  // Midcentury's (section 11) joined them with its own heads, hint and button (`footHeadsSeed`, `guestSeed`) and a third column, the region.
  if ((T.name === 'Backline' || T.name === 'Headliner' || T.name === 'Midcentury') && cat === 'footer') {
    vm.footerHeads = frameWords(footHeadsSeed(T.name))
    if (T.name === 'Midcentury') {
      const region = frameWords(REGION_MIDCENTURY)
      vm.footerRegion = { label: region.regionLabel, rows: tierFeats(region.region) }
    }
    vm.footerSocials = (Array.isArray(c.socials) ? c.socials : FOOTER_SOCIALS)
      .filter((r) => !blankRow(r, SOCIAL_KEYS))
      .map((r) => ({ label: String(r.label).trim(), url: extUrl(r.url) }))
    // Headliner's three columns are 100.65 wide on narrow frames: one link size, fitted to the widest word (HeadlinerFooter).
    // Not on its layout-2 footer, *Statement*, whose `vm.footerWordEms` is the statement's (above).
    if (T.name === 'Headliner' && !foot2) vm.footerWordEms = +headlinerFootEms([...vm.footerLinks, ...vm.footerSocials].map((l) => l.label)).toFixed(3)
    // The list is mailed to the page's one enquiry address (`email`: pageEmail(), already through emailAddr()). With none, or with
    // the button emptied, there is no list and the Book pill takes its seat.
    const seeds = guestSeed(T.name)
    const guest = frameWords(seeds)
    const to = emailAddr(email)
    vm.footerGuest = to && guest.guestCta ? guest : null
    // The sixth function-valued key, formMailto's rule: its input is the visitor's address. It is judged by the enquiry form's own
    // email rule, and goes in the body alone: the recipient is the artist's. `href` is '' for a refused one, with the line to print.
    vm.footMailto = (value) => {
      const check = enquiryErrors([{ kind: 'email' }], [value])
      if (check.any) return { href: '', error: check.m[0] }
      return {
        href: enquiryMailto(to, {
          subject: guest.guestLabel || seeds.guestLabel,
          fields: [{ label: FORM_EMAIL_LABEL, value: emailAddr(value) }],
        }),
        error: '',
      }
    }
  }

  // Paperback's layout-1 footer guest list (JP-227, session 6), Backline's recipe (JP-190) with its own words: mailed to the page's one enquiry address; with none,
  // or with the button emptied, there is no list and the Book pill keeps its seat. An emptied heading, box label or hint is not drawn and keeps the list.
  if (T.name === 'Paperback' && cat === 'footer') {
    const guest = frameWords(GUEST_PAPERBACK)
    const to = emailAddr(email)
    vm.footerGuest = to && guest.guestButton ? guest : null
    vm.footMailto = (value) => {
      const check = enquiryErrors([{ kind: 'email' }], [value])
      if (check.any) return { href: '', error: check.m[0] }
      return {
        href: enquiryMailto(to, {
          subject: guest.guestHeading || GUEST_PAPERBACK.guestHeading,
          fields: [{ label: FORM_EMAIL_LABEL, value: emailAddr(value) }],
        }),
        error: '',
      }
    }
  }

  vm[FLAG[cat]] = true
  return vm
}

/* ------------------------------------------------------------------ *
 * A scaled, non-interactive render of a section — used for the template
 * gallery previews (§6) and the layout-dropdown thumbnails (§9.1).
 * ------------------------------------------------------------------ */

function ScaledPreview({ vm, height, autoMax = 0, base = 1180, radius = 0, fill = true, center = false, fit = false, onNatural }) {
  const ref = useRef(null)
  const inRef = useRef(null)
  // §6 — stage 2 frames every layout alike, which means knowing how tall each
  // one renders before it can size that frame. Held in a ref so the measuring
  // effect stays mount-only: it reads the latest callback, never re-subscribes.
  const natRef = useRef(onNatural)
  natRef.current = onNatural
  // w/h are the pane, ch the unscaled height of the render inside it. A
  // transform does not affect layout, so measuring ch cannot feed back.
  const [box, setBox] = useState({ w: 0, h: 0, ch: 0 })
  useEffect(() => {
    const el = ref.current
    const ie = inRef.current
    if (!el) return
    const read = () => {
      const ch = ie ? ie.scrollHeight : 0
      setBox({ w: el.clientWidth, h: el.clientHeight, ch })
      if (ch) natRef.current?.(ch)
    }
    const ro = new ResizeObserver(read)
    ro.observe(el)
    if (ie) ro.observe(ie)
    read()
    return () => ro.disconnect()
  }, [])
  // §6 — `fit` scales to whichever axis binds first, so a render taller than its
  // frame shrinks to fit rather than being cropped by it. Everything else scales
  // on width alone, which is what keeps a column of previews at one zoom.
  const fitting = fit && box.ch && box.h
  const scale = fitting ? Math.min(box.w / base, box.h / box.ch) : (box.w ? box.w / base : 0)
  // §6 — the template picker frames every theme identically, so a header that
  // renders shorter than the frame is centred in it rather than dropped to the
  // top with all the slack below. A fitted render is centred on both axes.
  const top = (center || fit) && box.ch ? Math.round((box.h - box.ch * scale) / 2) : 0
  const left = fitting ? Math.round((box.w - base * scale) / 2) : 0
  // §9.1 — `autoMax` sizes the pane to the render's own height instead of a fixed
  // one, so a short section shows end to end and a tall one clips at the cap. No
  // feedback loop: `scale` reads clientWidth only, and a transform does not lay out,
  // so the pane's height can never change `ch`. Before `ch` is measured the pane
  // opens at the cap rather than collapsed, so there is no pop-in on first paint.
  const paneH = autoMax
    ? (box.ch ? Math.min(Math.round(box.ch * scale), autoMax) : autoMax)
    : height
  return (
    <div ref={ref} style={{
      height: paneH, overflow: 'hidden', position: 'relative', borderRadius: radius,
      // Shorter layouts leave room below the scaled render; painting the pane in
      // the section's own background keeps it reading as a real page.
      background: fill ? vm.bg : undefined,
    }}>
      {/* The render is a picture of a page, not a page: `inert` keeps its links
          out of the tab order and the a11y tree, so the pane reads as the one
          control it sits inside. */}
      <div ref={inRef} inert aria-hidden="true" style={{
        width: base, transform: `scale(${scale})`, transformOrigin: 'top left',
        pointerEvents: 'none', userSelect: 'none',
        ...(center || fit ? { position: 'absolute', top, left } : null),
      }}>
        <EncoreSection s={vm} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Small chrome atoms
 * ------------------------------------------------------------------ */

function IconBtn({ tip, onClick, disabled, style, className = '', children }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={disabled ? stopE : onClick}
          aria-label={tip}
          aria-disabled={disabled || undefined}
          className={className}
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: disabled ? 'default' : 'pointer', ...style }}
        >{children}</button>
      </TooltipTrigger>
      <TooltipContent>{tip}</TooltipContent>
    </Tooltip>
  )
}

/* ------------------------------------------------------------------ *
 * §8.4 SectionList — the sidebar / mobile-sheet page list, reorderable
 * by dragging a row's grip.
 *
 * Pointer events rather than HTML5 drag-and-drop, so the same code covers
 * mouse, touch and pen — the mobile sheet shows this list too. The arrow
 * buttons on each row stay as the keyboard and pointer-free path, and the
 * grip mirrors them on ArrowUp / ArrowDown.
 *
 * Rows are a uniform height (one title line, one label line, both clipped
 * with `nowrap`), so the drop index is just the pointer delta in row-heights
 * rather than a hit test against every row.
 * ------------------------------------------------------------------ */

function SectionList({ sections, vms, st, api }) {
  // `dragRef` is the source of truth and `drag` only mirrors it for rendering:
  // pointerup must commit the move it can see right now, not whatever the last
  // render happened to observe.
  const dragRef = useRef(null)
  const [drag, setDrag] = useState(null)
  const boxRef = useRef(null)
  // Lowest and highest index an optional section may occupy: the header holds 0
  // and the footer holds the last slot (§5.4).
  const lo = 1
  const hi = sections.length - 2

  const grab = (e, idx) => {
    if (e.button > 0 || sections.length < 4) return
    stopE(e)
    const rows = [...boxRef.current.children]
    const h = rows[idx].getBoundingClientRect().height
    // Capture so the drag survives the pointer leaving the narrow grip; it
    // throws if the pointer is no longer active, which is not worth failing on.
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* not captured */ }
    dragRef.current = { idx, to: idx, startY: e.clientY, dy: 0, h }
    setDrag(dragRef.current)
  }

  const move = (e) => {
    const d = dragRef.current
    if (!d) return
    const dy = e.clientY - d.startY
    const to = Math.max(lo, Math.min(hi, d.idx + Math.round(dy / d.h)))
    if (d.dy === dy && d.to === to) return
    dragRef.current = { ...d, dy, to }
    setDrag(dragRef.current)
  }

  const drop = () => {
    const d = dragRef.current
    dragRef.current = null
    setDrag(null)
    if (d && d.to !== d.idx) api.reorder(d.idx, d.to)
  }

  // How far a row slides to open the gap the dragged row will land in.
  const shift = (i) => {
    if (!drag || i === drag.idx) return 0
    if (drag.to > drag.idx && i > drag.idx && i <= drag.to) return -drag.h
    if (drag.to < drag.idx && i >= drag.to && i < drag.idx) return drag.h
    return 0
  }

  return (
    <div ref={boxRef} style={{ display: 'flex', flexDirection: 'column' }}>
      {sections.map((sec, i) => (
        <SectionRow
          key={sec.id} sec={sec} vm={vms[i]} st={st} api={api}
          dragging={drag?.idx === i}
          anyDrag={!!drag}
          offset={drag?.idx === i ? drag.dy : shift(i)}
          onGrab={(e) => grab(e, i)}
          onDragMove={move}
          onDrop={drop}
        />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.4 SectionRow — reused verbatim in the sidebar and the mobile sheet
 * ------------------------------------------------------------------ */

function SectionRow({ sec, vm, st, api, dragging, anyDrag, offset = 0, onGrab, onDragMove, onDrop }) {
  const cn2 = catName(sec.cat)
  const locked = vm.locked

  return (
    <div
      className={anyDrag ? 'hv-row' : 'hv-row hover:bg-accent'}
      style={{
        display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 8px', borderRadius: '9px',
        transform: offset ? `translateY(${offset}px)` : undefined,
        // The dragged row tracks the pointer with no easing; the rows opening a
        // gap for it animate. Raising it also lifts it clear of its neighbours.
        transition: dragging ? 'none' : 'transform .16s ease',
        // Only the lifted row is positioned. Positioning every row would paint
        // the list above the static chrome below it — the sheet's Add section
        // button sits right under the last row.
        position: dragging ? 'relative' : undefined,
        zIndex: dragging ? 2 : undefined,
        background: dragging ? '#FFFFFF' : undefined,
        boxShadow: dragging ? '0 10px 24px rgba(20,18,12,.18)' : undefined,
        cursor: dragging ? 'grabbing' : undefined,
      }}
    >
      {locked
        ? <Lock size={12} style={{ color: '#DDDAD1', cursor: 'default', flex: 'none' }} />
        : (
          <span
            role="button" tabIndex={0}
            aria-label={`Reorder ${cn2}`}
            onPointerDown={onGrab}
            onPointerMove={onDragMove}
            onPointerUp={onDrop}
            onPointerCancel={onDrop}
            onKeyDown={(e) => {
              const dir = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0
              if (!dir) return
              e.preventDefault(); stopE(e)
              if (dir < 0 ? vm.canUp : vm.canDown) api.move(sec.id, dir)
            }}
            className="hover:text-foreground"
            style={{
              color: '#B9B6AA', cursor: dragging ? 'grabbing' : 'grab', flex: 'none',
              lineHeight: 0, touchAction: 'none',
            }}
          ><GripVertical size={14} /></span>
        )}

      <button
        type="button"
        onClick={(e) => { stopE(e); api.openEdit(sec.id, { reveal: true }) }}
        style={{ flex: 1, minWidth: 0, textAlign: 'left', cursor: 'pointer', background: 'none', border: 0, padding: 0 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
          <span style={{ fontSize: '13px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cn2}</span>
          {locked && (
            <Badge
              variant="secondary"
              className="rounded-full border-0"
              style={{
                fontSize: '9px', fontWeight: 700, letterSpacing: '.6px', textTransform: 'uppercase',
                color: '#8B887D', background: '#F1EFEA', padding: '2px 6px', flex: 'none',
              }}
            >Required</Badge>
          )}
        </div>
        <div style={{ fontSize: '11px', color: '#98958A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {vm.layoutLabel}
        </div>
      </button>

      <span style={{ display: 'flex', flexDirection: 'column', flex: 'none' }}>
        <button
          type="button" aria-label="Move up" aria-disabled={!vm.canUp || undefined}
          onClick={(e) => { stopE(e); if (vm.canUp) api.move(sec.id, -1) }}
          style={{ color: vm.upC, cursor: vm.canUp ? 'pointer' : 'default', lineHeight: 0, background: 'none', border: 0, padding: 0 }}
          className={vm.canUp ? 'hover:text-foreground' : ''}
        ><ChevronUp size={10} /></button>
        <button
          type="button" aria-label="Move down" aria-disabled={!vm.canDown || undefined}
          onClick={(e) => { stopE(e); if (vm.canDown) api.move(sec.id, 1) }}
          style={{ color: vm.downC, cursor: vm.canDown ? 'pointer' : 'default', lineHeight: 0, background: 'none', border: 0, padding: 0 }}
          className={vm.canDown ? 'hover:text-foreground' : ''}
        ><ChevronDown size={10} /></button>
      </span>

      <DropdownMenu
        open={st.menuFor === sec.id}
        onOpenChange={(v) => api.patch({ menuFor: v ? sec.id : null })}
      >
        <DropdownMenuTrigger asChild>
          <button
            type="button" aria-label="Section menu" onClick={stopE}
            className="hover:bg-border"
            style={{ color: '#8B887D', padding: '2px 5px', borderRadius: '6px', background: 'none', border: 0, cursor: 'pointer', lineHeight: 0, flex: 'none' }}
          ><MoreHorizontal size={15} /></button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end" sideOffset={4} onClick={stopE}
          className="p-[5px]"
          style={{ width: '186px', borderRadius: '10px', border: '1px solid #E2DFD7', boxShadow: '0 12px 28px rgba(20,18,12,.16)' }}
        >
          <DropdownMenuItem style={MENU_ITEM} onSelect={() => api.openEdit(sec.id, { reveal: true })}>
            <Pencil size={14} /> Edit content
          </DropdownMenuItem>
          {!locked && <DropdownMenuSeparator style={{ margin: '4px 6px' }} />}
          {!locked && (
            <DropdownMenuItem variant="destructive" style={MENU_ITEM} onSelect={() => api.del(sec.id)}>
              <Trash2 size={14} /> Delete
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

const MENU_ITEM = { fontSize: '13px', fontWeight: 500, padding: '8px 10px', borderRadius: '7px', gap: '10px' }

// The refusal line under an upload control, in UrlInput's type.
const ERR_LINE = { margin: 0, fontSize: '10px', color: '#B3261E', lineHeight: 1.45 }
const ERR_RED = '#B3261E'

const FILE_INPUT = {
  position: 'absolute', width: 1, height: 1, padding: 0, margin: -1,
  overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0,
}

// Enter / Space on a drop zone opens the picker, as a click does; the hidden input is out of the tab order.
const openOnKey = (inputRef) => (e) => {
  if (e.target !== e.currentTarget || (e.key !== 'Enter' && e.key !== ' ')) return
  e.preventDefault()
  inputRef.current?.click()
}

function ImageField({ value, aspect, whole, onChange, onToast }) {
  const inputRef = useRef(null)
  const [over, setOver] = useState(false)
  const [err, setErr] = useState(null)

  // One file per pick: a multi-file drop takes the first, as it always has.
  const take = (files) => {
    const v = vetImages(files ? [...files].slice(0, 1) : [], onToast)
    if (!v) return
    setErr(v.msg)
    // A pick goes through the editor first (ImageEditor.jsx); Cancel there writes nothing.
    v.ok.forEach((f) => readImage(f, (src) => editImages([{ src, aspect, whole, onApply: onChange }])))
  }
  // The filled photo is a dropzone too, and a drop there replaces it — without
  // these the browser takes the drop itself and opens the file in the tab.
  const dropZone = {
    onDragOver: (e) => { e.preventDefault(); setOver(true) },
    onDragLeave: () => setOver(false),
    onDrop: (e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files) },
  }

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <input
        ref={inputRef} type="file" accept="image/png,image/jpeg"
        onChange={(e) => { take(e.target.files); e.target.value = '' }}
        style={FILE_INPUT} tabIndex={-1} aria-hidden
      />
      {value ? (
        <div {...dropZone}>
          <img src={value} alt="" style={{
            height: '108px', width: '100%', objectFit: 'cover', borderRadius: '10px', display: 'block',
            border: `1px solid ${over ? '#1B1A17' : err ? ERR_RED : '#E2DFD7'}`,
          }} />
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            <button
              type="button" onClick={() => editImages([{ src: value, aspect, whole, edit: true, onApply: onChange }])}
              className="hover:bg-muted"
              style={{ ...IMG_BTN, color: '#5B5850' }}
            >Edit</button>
            <button
              type="button" onClick={() => inputRef.current?.click()}
              className="hover:bg-muted"
              style={{ ...IMG_BTN, color: '#5B5850' }}
            >Replace</button>
            <button
              type="button" onClick={() => onChange(null)}
              className="hover:bg-destructive/10"
              style={{ ...IMG_BTN, color: '#B3261E' }}
            >Remove</button>
          </div>
        </div>
      ) : (
        <div
          role="button" tabIndex={0} aria-label="Upload a photo"
          onClick={() => inputRef.current?.click()}
          onKeyDown={openOnKey(inputRef)}
          {...dropZone}
          className="hover:border-foreground"
          style={{
            border: `1.5px dashed ${over ? '#1B1A17' : err ? ERR_RED : '#C9C6BB'}`, borderRadius: '10px', height: '108px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: '4px', cursor: 'pointer',
          }}
        >
          <Upload size={18} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Upload a photo</span>
          <span style={{ fontSize: '10px', color: '#98958A' }}>PNG or JPG up to 4 MB · from your device</span>
        </div>
      )}
      {err && <p role="alert" style={ERR_LINE}>{err}</p>}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6 — the multi-photo variant, for the sections whose design shows
 * several images at once (the gallery strip, the media artwork column).
 * Order is meaningful: slot n fills the nth tile of the layout, so a tile's
 * grip reorders it — the one repeater that does. Pointer events, as in
 * SectionList, so mouse, touch and pen share it; the grip mirrors the arrow
 * keys. The DOM order never changes mid-drag (a moved node would lose its
 * pointer capture): every tile is translated to the cell it will land in.
 * ------------------------------------------------------------------ */

const PHOTO_COLS = 3

function ImagesField({ value, max, aspect, onChange, onToast }) {
  const inputRef = useRef(null)
  const [over, setOver] = useState(false)
  const list = Array.isArray(value) ? value : []
  const room = max - list.length
  const [err, setErr] = useState(null)

  const take = (files) => {
    const all = [...(files || [])]
    if (!all.length || room <= 0) return
    // The room is counted in files that pass, so a refused one takes no slot.
    if (all.filter((f) => !imageProblem(f)).length > room) onToast(`Room for ${max} photos here`)
    // Vetted after the room toast, so a refusal is the toast left standing.
    // The line is decided here, at pick time, not as the reads land: in a
    // batch with one refused file the good reads must not wipe it.
    const v = vetImages(all, onToast)
    setErr(v.msg)
    // Each read is async, so accumulate against the latest list rather than a
    // stale copy — otherwise a multi-select drops all but the last file.
    // The reads land in any order, so the batch is held until it is whole and
    // then edited in pick order, one photo at a time.
    const picked = v.ok.slice(0, room)
    const urls = []
    let read = 0
    let next = list
    picked.forEach((f, i) => readImage(f, (url) => {
      urls[i] = url
      if (++read < picked.length) return
      editImages(urls.map((src) => ({ src, aspect, onApply: (u) => { next = [...next, u]; onChange(next) } })))
    }))
  }

  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))

  const gridRef = useRef(null)
  // `dragRef` is the source of truth and `drag` only mirrors it for rendering,
  // as in SectionList: pointerup commits what it can see now.
  const dragRef = useRef(null)
  const [drag, setDrag] = useState(null)
  // The grip a keyboard move leaves focus on: its tile is a different node now.
  const refocus = useRef(null)
  useEffect(() => {
    if (refocus.current == null) return
    gridRef.current?.querySelectorAll('[data-grip]')[refocus.current]?.focus()
    refocus.current = null
  }, [value])

  const moveTo = (from, to) => {
    if (from === to || to < 0 || to >= list.length) return
    const next = list.slice()
    next.splice(to, 0, next.splice(from, 1)[0])
    onChange(next)
  }
  // Cell boxes in the grid's own coordinates (offset* ignores transforms, and a
  // scroll of the panel mid-drag moves the grid with the pointer).
  const cells = () => [...gridRef.current.querySelectorAll('[data-photo]')]
    .map((el) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }))
  const inGrid = (e) => {
    const r = gridRef.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  const grab = (e, idx) => {
    if (e.button > 0) return
    stopE(e)
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* not captured */ }
    dragRef.current = { idx, to: idx, start: inGrid(e), dx: 0, dy: 0, cells: cells() }
    setDrag(dragRef.current)
  }
  const dragMove = (e) => {
    const d = dragRef.current
    if (!d) return
    const p = inGrid(e)
    // The cell the pointer is in, else the nearest centre (a drop in the gap
    // or past the grid still lands somewhere).
    let to = d.cells.findIndex((c) => p.x >= c.x && p.x < c.x + c.w && p.y >= c.y && p.y < c.y + c.h)
    if (to < 0) {
      let best = Infinity
      d.cells.forEach((c, j) => {
        const dist = (p.x - c.x - c.w / 2) ** 2 + (p.y - c.y - c.h / 2) ** 2
        if (dist < best) { best = dist; to = j }
      })
    }
    const dx = p.x - d.start.x
    const dy = p.y - d.start.y
    if (d.dx === dx && d.dy === dy && d.to === to) return
    dragRef.current = { ...d, dx, dy, to }
    setDrag(dragRef.current)
  }
  const drop = () => {
    const d = dragRef.current
    dragRef.current = null
    setDrag(null)
    if (d) moveTo(d.idx, d.to)
  }
  // Where tile `i` is drawn while a drag is open: the dragged one under the
  // pointer, the ones between its two seats a place along, the rest at home.
  const seatOf = (i) => {
    if (!drag) return i
    if (i === drag.idx) return drag.to
    if (drag.to > drag.idx && i > drag.idx && i <= drag.to) return i - 1
    if (drag.to < drag.idx && i >= drag.to && i < drag.idx) return i + 1
    return i
  }
  const shiftOf = (i) => {
    if (!drag) return null
    if (i === drag.idx) return { x: drag.dx, y: drag.dy }
    const a = drag.cells[i]
    const b = drag.cells[seatOf(i)]
    return a && b && b !== a ? { x: b.x - a.x, y: b.y - a.y } : null
  }

  return (
    <div onClick={stopE}>
      <input
        ref={inputRef} type="file" accept="image/png,image/jpeg" multiple
        onChange={(e) => { take(e.target.files); e.target.value = '' }}
        style={FILE_INPUT} tabIndex={-1} aria-hidden
      />
      <div ref={gridRef} style={{ display: 'grid', gridTemplateColumns: `repeat(${PHOTO_COLS}, 1fr)`, gap: '8px', position: 'relative' }}>
        {list.map((src, i) => {
          const sh = shiftOf(i)
          const lifted = drag?.idx === i
          return (
          <div
            key={i} data-photo
            style={{
              position: 'relative',
              transform: sh ? `translate(${sh.x}px, ${sh.y}px)${lifted ? ' scale(1.05)' : ''}` : undefined,
              zIndex: lifted ? 2 : undefined,
              filter: lifted ? 'drop-shadow(0 10px 12px rgba(20,18,12,.22))' : undefined,
              transition: drag && !lifted ? 'transform .12s' : undefined,
            }}
          >
            <button
              type="button" aria-label={`Edit photo ${i + 1}`}
              onClick={(e) => { stopE(e); editImages([{ src, aspect, edit: true, onApply: (u) => onChange(list.map((x, j) => (j === i ? u : x))) }]) }}
              style={{ display: 'block', width: '100%', padding: 0, border: 0, background: 'none', cursor: 'pointer' }}
            >
              <img src={src} alt="" style={{
                height: '62px', width: '100%', objectFit: 'cover', borderRadius: '9px',
                border: '1px solid #E2DFD7', display: 'block',
              }} />
            </button>
            <span style={{
              position: 'absolute', left: '4px', bottom: '4px', background: 'rgba(27,26,23,.72)',
              color: '#FFFFFF', fontSize: '9px', fontWeight: 700, borderRadius: '5px', padding: '1px 5px',
              pointerEvents: 'none',
            }}>{seatOf(i) + 1}</span>
            {list.length > 1 && (
              <span
                role="button" tabIndex={0} data-grip
                aria-label={`Move photo ${i + 1}`}
                onPointerDown={(e) => grab(e, i)}
                onPointerMove={dragMove}
                onPointerUp={drop}
                onPointerCancel={drop}
                onKeyDown={(e) => {
                  const by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -PHOTO_COLS, ArrowDown: PHOTO_COLS }[e.key]
                  if (!by) return
                  e.preventDefault(); stopE(e)
                  const to = Math.max(0, Math.min(list.length - 1, i + by))
                  if (to === i) return
                  refocus.current = to
                  moveTo(i, to)
                }}
                className="hover:text-foreground"
                style={{
                  position: 'absolute', right: '4px', bottom: '4px', width: '20px', height: '20px',
                  borderRadius: '999px', border: '1px solid #E2DFD7', background: '#FFFFFF',
                  color: '#98958A', cursor: lifted ? 'grabbing' : 'grab', touchAction: 'none',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}
              ><GripVertical size={11} /></span>
            )}
            <button
              type="button" aria-label={`Remove photo ${i + 1}`}
              onClick={(e) => { stopE(e); removeAt(i) }}
              className="hover:bg-destructive/10"
              style={{
                position: 'absolute', top: '4px', right: '4px', width: '20px', height: '20px',
                borderRadius: '999px', border: '1px solid #E2DFD7', background: '#FFFFFF',
                color: '#B3261E', cursor: 'pointer', display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center', padding: 0,
              }}
            ><X size={11} /></button>
          </div>
          )
        })}

        {room > 0 && (
          <div
            role="button" tabIndex={0} aria-label="Add photos"
            onClick={() => inputRef.current?.click()}
            onKeyDown={openOnKey(inputRef)}
            onDragOver={(e) => { e.preventDefault(); setOver(true) }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files) }}
            className="hover:border-foreground"
            style={{
              border: `1.5px dashed ${over ? '#1B1A17' : err ? ERR_RED : '#C9C6BB'}`, borderRadius: '9px', height: '62px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '2px', cursor: 'pointer',
            }}
          >
            <Upload size={14} style={{ color: '#B9B6AA' }} />
            <span style={{ fontSize: '10px', fontWeight: 600, color: '#5B5850' }}>Add</span>
          </div>
        )}
      </div>
      <p style={{ margin: '6px 0 0', fontSize: '10px', color: '#98958A' }}>
        {list.length} of {max} · PNG or JPG up to 4 MB · from your device
        {list.length > 1 && <><br />Drag a photo’s grip to reorder.</>}
      </p>
      {/* Kept while the grid is full as well: a refused file is still news
          when the good ones in its batch filled the last slot. */}
      {err && <p role="alert" style={{ ...ERR_LINE, marginTop: '3px' }}>{err}</p>}
    </div>
  )
}

const IMG_BTN = {
  fontSize: '11px', fontWeight: 600, padding: '6px 10px', borderRadius: '7px',
  border: '1px solid #D8D5CC', background: '#FFFFFF', cursor: 'pointer',
}

const FIELD_BOX = {
  width: '100%', border: '1px solid #D8D5CC', borderRadius: '8px', padding: '9px 10px',
  fontSize: '13px', fontFamily: "'Archivo', sans-serif", color: '#1B1A17',
  background: '#FFFFFF', outline: 'none',
}

// Every input that takes an outbound address: the Soundcloud link, the
// gallery's three social links, a track's audio, a gig's tickets and a footer
// link's url — and, with `check={emailProblem}`, the enquiry form's own
// address, which is the same question asked of an email. The value is stored
// as typed — extUrl() (or emailAddr()) in sectionVm is what refuses it — and
// this only says why, under the box, once the artist leaves
// it: on blur, never per keystroke, since every address is invalid until it is
// finished. Correcting it clears the line at once. The message remembers the
// value it was worked out for, so a repeater row deleted above this one (rows
// key on index) cannot hand its line to the row that moves up.
function UrlInput({ value, onChange, style, className, placeholder, web = false, check = urlProblem }) {
  // The reason is derived from the stored value, not kept from a blur (JP-049,
  // retest): a remount — another section, the panel reopened — shows a bad
  // address at once. It waits while the box has focus, so typing is not
  // scolded, and clears the moment the value passes.
  const [editing, setEditing] = useState(false)
  const msg = editing ? null : check(value ?? '', web) || null
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', minWidth: 0 }}>
      <Input
        value={value} placeholder={placeholder} onClick={stopE}
        aria-invalid={msg ? true : undefined}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setEditing(true)}
        onBlur={() => setEditing(false)}
        className={className}
        style={{ ...style, ...(msg ? { borderColor: '#B3261E' } : null) }}
      />
      {msg && (
        <p role="alert" style={ERR_LINE}>{msg}</p>
      )}
    </div>
  )
}

// The header's Title, which is the artist's name and is required (JP-050).
// An emptied or all-space box is held here and never committed, so the page
// keeps the last name while the box is empty — every slot that prints it
// agrees with the h1 — and leaving the box puts that name back. There is
// therefore no empty state for Publish to meet, and no fallback to the
// profile name once the artist has typed one.
function NameInput({ value, onChange, style, cap }) {
  const [draft, setDraft] = useState(null)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', minWidth: 0 }}>
      <Input
        value={draft ?? value} onClick={stopE} maxLength={cap?.chars ?? undefined}
        onChange={(e) => {
          const v = e.target.value
          if (v.trim()) { setDraft(null); onChange(v) } else setDraft(v)
        }}
        onBlur={() => setDraft(null)}
        style={style}
      />
      {draft !== null && (
        <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>
          Your name is required. The page keeps &ldquo;{String(value).trim()}&rdquo; until you type another.
        </p>
      )}
      <CharCount value={draft ?? value} cap={cap} />
    </div>
  )
}

// The character caps (plans/char-limits.md, user calls, 2026-10-13). A capped
// box is a hard stop — `maxLength`, so typing and pasting stop at the cap; a
// list (`cap.list`) refuses an edit that takes any item past `cap.chars` or the
// list past `cap.count` — with a counter under it from 80% of the cap. Copy
// already over the cap (typed under another layout's) stays editable, reads
// red, and is shortened on the page by sectionVm's clamp. With no cap the bare
// box renders, exactly as before.
const COUNT_LINE = { margin: 0, fontSize: '10px', lineHeight: 1.45, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }
function capCount(value, cap) {
  const v = String(value ?? '')
  if (!cap.list) {
    // A price's big numeral has a cap of its own (`cap.num`), under the whole price's.
    const nl = cap.num == null ? 0 : numeralLen(v)
    const nearNum = cap.num != null && nl >= cap.num * 0.8
    const nearAll = cap.chars != null && v.length >= cap.chars * 0.8
    if (!nearNum && !nearAll) return null
    const parts = []
    if (nearAll || cap.chars != null && !nearNum) parts.push(`${v.length} / ${cap.chars}`)
    if (nearNum) parts.push(`numeral ${nl} / ${cap.num}`)
    return { text: parts.join(' · '), over: capExcess(v, cap) > 0 }
  }
  const items = v.split(cap.list).map((t) => t.trim()).filter(Boolean)
  const longest = items.reduce((n, t) => Math.max(n, t.length), 0)
  const near = (cap.chars != null && longest >= cap.chars * 0.8) || (cap.count != null && items.length >= cap.count)
  if (!near) return null
  const parts = []
  if (cap.chars != null) parts.push(`longest ${longest} / ${cap.chars}`)
  if (cap.count != null) parts.push(`${items.length} of ${cap.count}`)
  return { text: parts.join(' · '), over: capExcess(v, cap) > 0 }
}
function CharCount({ value, cap }) {
  const n = cap && capCount(value, cap)
  if (!n) return null
  return (
    <p style={{ ...COUNT_LINE, color: n.over ? '#B3261E' : '#98958A' }}>
      {n.text}{n.over ? ' · shortened on the page' : ''}
    </p>
  )
}
const WRAP_KEYS = new Set([
  'flex', 'flexGrow', 'flexShrink', 'flexBasis', 'width', 'minWidth', 'maxWidth', 'alignSelf',
  'margin', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
])
function CappedText({ area = false, cap, value, onChange, style, ...rest }) {
  const Box = area ? Textarea : Input
  const change = (e) => {
    const v = e.target.value
    if ((cap?.list || cap?.num != null) && capExcess(v, cap) > capExcess(String(value ?? ''), cap)) return
    onChange(e)
  }
  if (!cap) return <Box value={value} onChange={onChange} style={style} {...rest} />
  // The box's own placing (a row's flex, a fixed width, a margin) moves to the
  // column round it, which otherwise takes the box's full-width default.
  const wrap = { display: 'flex', flexDirection: 'column', gap: '3px', minWidth: 0, flex: '1 1 auto', width: '100%' }
  const box = {}
  for (const [k, v] of Object.entries(style ?? {})) (WRAP_KEYS.has(k) ? wrap : box)[k] = v
  return (
    <div style={wrap}>
      <Box value={value} onChange={change} maxLength={cap.list ? undefined : cap.chars ?? undefined}
        style={{ ...box, width: '100%' }} {...rest} />
      <CharCount value={value} cap={cap} />
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * LineListField — a delimited list (`list: ','`) edited as one box per item,
 * with a round X per row and an add button, for the fields that set `rows`
 * (the header's Tags). The stored value is unchanged: the same string, items
 * joined with the separator and a space, so the data model, the clamp and the
 * caps all read it as before. A blank row (just added, not typed in yet) lives
 * only here and is dropped from what is stored; `emitted` is the last string
 * this box wrote, so a different value arriving from outside (a layout swap, an
 * undo) rebuilds the rows and our own echo does not. A separator typed or
 * pasted into a row splits it into rows, since it would on the page.
 * ------------------------------------------------------------------- */

function LineListField({ value, cap, placeholder, addLabel, onChange, compact = false }) {
  const sep = cap?.list ?? ','
  const parse = (v) => String(v ?? '').split(sep).map((t) => t.trim()).filter(Boolean)
  // A comma list reads `a, b`; a line list is stored `a\nb`, with no space leading a line.
  const join = (r) => r.map((t) => t.trim()).filter(Boolean).join(sep === ',' ? ', ' : sep)
  const incoming = String(value ?? '')
  const [rows, setRows] = useState(() => parse(incoming))
  const emitted = useRef(incoming)
  if (incoming !== emitted.current) {
    emitted.current = incoming
    setRows(parse(incoming))
  }
  const max = cap?.count ?? Infinity
  // Why the last keystroke was refused, until the next one is taken (JP-169): a
  // refusal reverts the box and, said nothing, looks like the character was lost.
  const [refused, setRefused] = useState('')
  const commit = (next) => {
    setRefused('')
    setRows(next)
    emitted.current = join(next)
    onChange(emitted.current)
  }
  // Rows are keyed by index, so a split's focus move waits for the commit: `edit`
  // names the row and column that hold the caret, the layout effect applies it.
  const refs = useRef([])
  const pending = useRef(null)
  useLayoutEffect(() => {
    const p = pending.current
    if (!p) return
    pending.current = null
    const el = refs.current[p.row]
    if (el) { el.focus(); el.setSelectionRange(p.col, p.col) }
  })
  const edit = (i, raw, caret) => {
    // A single item is kept as typed but for its leading space; the pieces of a
    // paste are trimmed, and a blank one is dropped unless the caret is in it
    // (a comma typed at the end of an item leaves the caret in a fresh row).
    const pieces = raw.split(sep)
    let parts, at = 0, col = caret
    if (pieces.length === 1) {
      const lead = raw.length - raw.trimStart().length
      parts = [raw.slice(lead)]
      col = Math.max(0, caret - lead)
    } else {
      const starts = []
      pieces.reduce((n, t) => { starts.push(n); return n + t.length + sep.length }, 0)
      const hit = starts.findLastIndex((n) => n <= caret)
      const lead = pieces[hit].length - pieces[hit].trimStart().length
      col = Math.min(pieces[hit].trim().length, Math.max(0, caret - starts[hit] - lead))
      parts = []
      pieces.forEach((t, k) => { if (k === hit) at = parts.length; if (t.trim() || k === hit) parts.push(t.trim()) })
    }
    const next = [...rows.slice(0, i), ...parts, ...rows.slice(i + 1)]
    // Refuse what takes the list further past its caps, `CappedText`'s rule: an
    // edit that does not raise the excess is always allowed, so a list left over
    // its limit by a layout swap stays editable and nothing is trimmed. `join`
    // drops blank rows, so a blank one past the count needs its own test.
    if (capExcess(join(next), cap) > capExcess(join(rows), cap)) {
      setRefused(cap?.chars != null && next.some((t) => t.length > cap.chars)
        ? `An item can be ${cap.chars} characters at most.`
        : `A list can hold ${cap?.count} items at most. Remove one to add another.`)
      return
    }
    if (next.length > max && next.length > rows.length) {
      setRefused(`A list can hold ${max} items at most. Remove one to add another.`
        + (pieces.length > 1 ? ` A comma starts a new row, so it was not added.` : ''))
      return
    }
    if (pieces.length > 1 || parts[0] !== raw) pending.current = { row: i + at, col }
    commit(next)
  }

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {rows.map((t, i) => (
        <div key={i} style={{ ...ROW_HEAD }}>
          <span style={{
            width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
            color: '#98958A', textAlign: 'center',
          }}>{i + 1}</span>
          <Input
            value={t} placeholder={placeholder} onClick={stopE}
            ref={(el) => { refs.current[i] = el }}
            onChange={(e) => edit(i, e.target.value, e.target.selectionStart)}
            onPaste={(e) => {
              // An <input> flattens a pasted block of lines into one, so a line
              // list takes the paste here and splits it as a typed separator would.
              if (sep === ',') return
              const text = e.clipboardData.getData('text').replace(/\r\n?/g, '\n').replace(/\n+$/, '')
              if (!text.includes(sep)) return
              e.preventDefault()
              const { value: v, selectionStart: a, selectionEnd: b } = e.target
              edit(i, v.slice(0, a) + text + v.slice(b), a + text.length)
            }}
            onKeyDown={(e) => {
              // Enter opens the next row under this one, as it would in a list.
              if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
              e.preventDefault()
              if (rows.length >= max) { setRefused(`A list can hold ${max} items at most. Remove one to add another.`); return }
              if (!t.trim()) return
              pending.current = { row: i + 1, col: 0 }
              setRows([...rows.slice(0, i + 1), '', ...rows.slice(i + 1)])
            }}
            className="h-auto" style={SONG_ROW_INPUT}
          />
          <button
            type="button" aria-label={`Remove ${t.trim() || `item ${i + 1}`}`}
            onClick={(e) => { stopE(e); commit(rows.filter((_, j) => j !== i)) }}
            className="hover:bg-destructive/10"
            style={{
              width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
              border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
              cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
              justifyContent: 'center', padding: 0,
            }}
          ><X size={11} /></button>
        </div>
      ))}
      {rows.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); setRows([...rows, '']) }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: compact ? '8px' : '10px', padding: compact ? '5px' : '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={compact ? 11 : 13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: compact ? '11px' : '12px', fontWeight: 600, color: '#5B5850' }}>{addLabel}</span>
        </button>
      )}
      {refused && <p role="status" style={ERR_LINE}>{refused}</p>}
      <CharCount value={join(rows)} cap={cap} />
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6b SongsField — the repertoire's song list. The first of the ten
 * list-shaped fields with a structured editor rather than a delimited
 * textarea (TracksField, GigsField, TiersField, FormFieldsField and the rest
 * below are the others; BookedField and SetsField are structured editors of
 * a shape that is not a list at all): the artist types a title, an artist,
 * a length and any tags, and the tags are what the section's filter chips —
 * and layout 3's sets — are built from. The length is read by layout 3
 * alone (JP-066).
 *
 * Modelled on ImagesField above — numbered rows, a round X per row, an
 * add affordance, an "n of max" footnote — and, like it, deliberately
 * not reorderable: order is entry order.
 * ------------------------------------------------------------------- */

const SONG_ROW_INPUT = { ...FIELD_BOX, padding: '6px 8px', fontSize: '12px' }
// A repeater row's head: its number and ✕ centre on the box, not on the box
// and its counter, so the row is top-aligned and each stands in the box's own
// height (SONG_ROW_INPUT's 31: 12px type on the Input's line, 6px padding and
// a 1px border; plans/char-limits.md, session 12).
const ROW_HEAD = { display: 'flex', alignItems: 'flex-start', gap: '7px' }
const ROW_BOX_H = '31px'
const ROW_X_TOP = '4.5px'

const BLANK_SONG_HINT = 'Empty songs aren’t shown.'

function SongsField({ caps, value, max, onChange }) {
  const list = Array.isArray(value) ? value : []

  // Every keystroke rewrites the whole array — the list is short, and it keeps
  // the sparse `c.songs` a plain value rather than something patched in place.
  const setAt = (i, k, v) => onChange(list.map((sg, j) => (j === i ? { ...sg, [k]: v } : sg)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const add = () => onChange([...list, { title: '', artist: '', tags: '', length: '' }])

  const row = (i, sg) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        {/* shadcn Input rather than a bare one, for its focus ring: FIELD_BOX
            sets `outline: none`, so a raw input would tab through twelve rows
            showing nothing. `h-auto` lets the compact padding win over h-9. */}
        <CappedText cap={caps?.title}
          value={sg.title ?? ''} placeholder="Song title" onClick={stopE}
          onChange={(e) => setAt(i, 'title', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove song ${i + 1}`}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      {/* Stacked, not three across: this panel is also the mobile edit sheet
          and three inputs do not fit side by side at its width. The 25px
          gutter keeps both lower fields aligned under the title. The length
          (JP-066) is four glyphs, so it rides beside the artist in a narrow
          box rather than taking a line of its own. Top-aligned, so a counter
          under one box does not stretch the other. */}
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
          <CappedText cap={caps?.artist}
            value={sg.artist ?? ''} placeholder="Artist" onClick={stopE}
            onChange={(e) => setAt(i, 'artist', e.target.value)}
            className="h-auto" style={{ ...SONG_ROW_INPUT, flex: 1, minWidth: 0 }}
          />
          {/* Only where a layout prints it: `cols.length` has a cap at layout 3
              alone, so elsewhere there is no box. The copy stays in `sg`. */}
          {caps?.length && (
            <CappedText cap={caps.length}
              value={sg.length ?? ''} placeholder="3:54" aria-label="Length" onClick={stopE}
              onChange={(e) => setAt(i, 'length', e.target.value)}
              className="h-auto" style={{ ...SONG_ROW_INPUT, width: '64px', flex: 'none' }}
            />
          )}
        </div>
        <LineListField compact cap={caps?.tags}
          value={sg.tags ?? ''} placeholder="Tag — weddings" addLabel="Add tag"
          onChange={(v) => setAt(i, 'tags', v)}
        />
        {blankRow(sg, SONG_KEYS) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_SONG_HINT}</p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((sg, i) => row(i, sg || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add song</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>
        {list.length} of {max}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6b′ SetsField — repertoire layout 3's set details (JP-066, user call,
 * 2026-09-29).
 *
 * A set is one of the songs' tags, so it is derived, and its mood and
 * running time have nowhere to live on a song. This is the second structured
 * editor that is not a list, after BookedField: one row per set the songs'
 * tags make — the very list sectionVm groups the cards by, `repChips()` over
 * the resolved songs less their blank rows — each with a Mood and a Length
 * box. It adds and removes nothing: a set comes and goes with its tag.
 *
 * `value` is `{ [case-folded tag]: { mood, length } }`, keyed by the tag
 * rather than a position so a set's details follow it through a reordered or
 * rewritten song list. Every keystroke writes the whole object — the resolved
 * one, seed included — so the first edit materialises REP_SETS and the other
 * sets' lines do not vanish from the canvas (tracksVal's rule). Details for a
 * tag no song carries any more stay stored and come back with the tag; the
 * field shows only the live sets.
 * ------------------------------------------------------------------- */

function SetsField({ caps, value, songs, onChange }) {
  const map = value && typeof value === 'object' && !Array.isArray(value) ? value : {}
  const sets = repChips((songs || []).filter((t) => !blankRow(t, SONG_KEYS))).slice(1)
  const setAt = (key, k, v) => onChange({ ...map, [key]: { ...(map[key] || {}), [k]: v } })

  if (sets.length === 0) {
    return (
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>
        Tag your songs to make sets.
      </p>
    )
  }
  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {sets.map((ch) => {
        const key = ch.tag.toLowerCase()
        const d = Object.hasOwn(map, key) ? map[key] || {} : {}
        return (
          <div key={key} style={{
            border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
            display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
          }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#1B1A17', overflowWrap: 'anywhere' }}>{ch.label}</span>
            {/* shadcn Input for its focus ring — see SongsField above. */}
            <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
              <CappedText cap={caps?.mood}
                value={d.mood ?? ''} placeholder="Mood" aria-label={`${ch.label} mood`} onClick={stopE}
                onChange={(e) => setAt(key, 'mood', e.target.value)}
                className="h-auto" style={{ ...SONG_ROW_INPUT, flex: 1, minWidth: 0 }}
              />
              <CappedText cap={caps?.length}
                value={d.length ?? ''} placeholder="45 min" aria-label={`${ch.label} length`} onClick={stopE}
                onChange={(e) => setAt(key, 'length', e.target.value)}
                className="h-auto" style={{ ...SONG_ROW_INPUT, width: '76px', flex: 'none' }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6c TracksField — the media player's track list.
 *
 * The second structured repeater, after SongsField above, and the first
 * whose rows carry a photograph: the media player dresses every card
 * with its own artwork, so the picture belongs to the track and travels
 * with it rather than sitting in a section-level photo grid where slot 3
 * silently meant track 3.
 *
 * Row shape is { title, sub, image, audio }. `sub` is the free line under
 * the title — the reference sets it "Hidden Sessions Vol. 2 · 6:18" — and
 * `image` follows the same three states as every other photo slot:
 * absent or null is the initials placeholder, a string is an upload.
 * There is no per-index re-seeding once the array exists, so a row added
 * in the middle cannot inherit the photograph of the track it displaced.
 *
 * A row's sound is one of two sources: `audio`, an address, or `file`, a
 * recording uploaded from the device (RowAudio below; MP3, M4A or WAV up to
 * 10 MB, inlined as a data URI like an image, with `fileName` and `fileSize`
 * for the panel). The upload wins while it exists and Remove falls back to the
 * link, so neither is lost. sectionVm folds the two onto `vm.tracks[].src`.
 * The published player is what plays it (§10.2a); the canvas never does.
 * ------------------------------------------------------------------- */

// The compact artwork control: a 46px square that is the dropzone, the
// preview and the file trigger at once. ImageField's 108px panel is the
// right size for a section photo and far too tall for a repeater row.
//
// It has no room for a sentence, so it holds no refusal line of its own:
// `onFail` hands the line (or null, on a clean pick) to the repeater, which
// prints it under the whole row and says whether it is up, via `failed`.
function RowThumb({ value, label, aspect, onChange, onToast, onFail, failed }) {
  const inputRef = useRef(null)
  const [over, setOver] = useState(false)

  const take = (files) => {
    const v = vetImages(files ? [...files].slice(0, 1) : [], onToast)
    if (!v) return
    onFail(v.msg)
    v.ok.forEach((f) => readImage(f, (src) => editImages([{ src, aspect, onApply: onChange }])))
  }

  return (
    <div style={{ position: 'relative', flex: 'none' }}>
      <input
        ref={inputRef} type="file" accept="image/png,image/jpeg"
        onChange={(e) => { take(e.target.files); e.target.value = '' }}
        style={FILE_INPUT} tabIndex={-1} aria-hidden
      />
      <button
        type="button" aria-label={value ? `Edit ${label}` : `Add ${label}`}
        // A filled thumb opens the editor; Remove, then add, picks another file.
        onClick={(e) => {
          stopE(e)
          if (value) editImages([{ src: value, aspect, edit: true, onApply: onChange }])
          else inputRef.current?.click()
        }}
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files) }}
        className="hover:border-foreground"
        style={{
          width: '46px', height: '46px', padding: 0, borderRadius: '9px', overflow: 'hidden',
          border: value
            ? `1px solid ${failed ? ERR_RED : '#E2DFD7'}`
            : `1.5px dashed ${over ? '#1B1A17' : failed ? ERR_RED : '#C9C6BB'}`,
          background: '#FFFFFF', cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        }}
      >
        {value
          ? <img src={value} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          : <Upload size={14} style={{ color: '#B9B6AA' }} />}
      </button>
      {/* Remove writes null, not undefined — an absent key is what selects the
          seeded photo, so undefined would bring it straight back. */}
      {value && (
        <button
          type="button" aria-label={`Remove ${label}`}
          onClick={(e) => { stopE(e); onChange(null) }}
          className="hover:bg-destructive/10"
          style={{
            position: 'absolute', top: '-5px', right: '-5px', width: '18px', height: '18px',
            borderRadius: '999px', border: '1px solid #E2DFD7', background: '#FFFFFF',
            color: '#B3261E', cursor: 'pointer', display: 'inline-flex',
            alignItems: 'center', justifyContent: 'center', padding: 0,
          }}
        ><X size={10} /></button>
      )}
    </div>
  )
}

// The recording control: an upload button and drop target when the row has none,
// its name, size, Replace and Remove when it has. Like RowThumb it holds no
// refusal line of its own (`onFail` hands the line, or null, to the repeater),
// and a refused Replace leaves the file that is there. `onApply` takes the
// whole { file, fileName, fileSize } triple so the three keys never part.
const NO_FILE = { file: '', fileName: '', fileSize: 0 }
function RowAudio({ file, fileName, fileSize, hasLink, label, onApply, onToast, onFail, failed }) {
  const inputRef = useRef(null)
  const [over, setOver] = useState(false)
  const [busy, setBusy] = useState(false)

  const refuse = (msg) => { onToast(msg); onFail(msg) }
  const take = (files) => {
    const f = files && files[0]
    if (!f || busy) return
    const bad = audioProblem(f)
    if (bad) return refuse(bad)
    onFail(null)
    setBusy(true)
    readAudio(f, async (src) => {
      const ok = await verifyAudio(src)
      setBusy(false)
      if (!ok) return refuse(AUDIO_DECODE_FAIL)
      onApply({ file: src, fileName: f.name, fileSize: f.size })
    }, () => { setBusy(false); refuse(AUDIO_READ_FAIL) })
  }
  const pick = (e) => { stopE(e); if (!busy) inputRef.current?.click() }
  const border = failed ? ERR_RED : '#C9C6BB'
  const small = {
    border: '1px solid #E2DFD7', background: '#FFFFFF', borderRadius: '7px', padding: '3px 8px',
    fontSize: '11px', fontWeight: 600, color: '#5B5850', cursor: busy ? 'default' : 'pointer', fontFamily: 'inherit',
  }

  return (
    <div style={{ marginRight: '28px', display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
      <input
        ref={inputRef} type="file" accept={AUDIO_ACCEPT}
        onChange={(e) => { take(e.target.files); e.target.value = '' }}
        style={FILE_INPUT} tabIndex={-1} aria-hidden
      />
      {file ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setOver(true) }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files) }}
          style={{
            display: 'flex', flexDirection: 'column', gap: '6px', minWidth: 0, padding: '7px 8px',
            border: `1px solid ${failed ? ERR_RED : over ? '#1B1A17' : '#E2DFD7'}`, borderRadius: '8px', background: '#FFFFFF',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
            <Music size={13} style={{ color: '#98958A', flex: 'none' }} />
            <span title={fileName} style={{ flex: 1, minWidth: 0, fontSize: '12px', color: '#1B1A17', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {fileName || 'Recording'}
            </span>
            <span style={{ flex: 'none', fontSize: '10px', color: '#98958A' }}>{busy ? 'Checking…' : audioSizeText(fileSize)}</span>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" aria-label={`Replace ${label}`} disabled={busy} onClick={pick} className="hover:border-foreground" style={small}>Replace</button>
            <button
              type="button" aria-label={`Remove ${label}`} disabled={busy}
              onClick={(e) => { stopE(e); onFail(null); onApply(NO_FILE) }}
              className="hover:bg-destructive/10"
              style={{ ...small, color: '#B3261E' }}
            >Remove</button>
          </div>
        </div>
      ) : (
        <button
          type="button" aria-label={`Upload ${label}`} onClick={pick} disabled={busy}
          onDragOver={(e) => { e.preventDefault(); setOver(true) }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files) }}
          className="hover:border-foreground"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '7px 8px',
            border: `1.5px dashed ${over ? '#1B1A17' : border}`, borderRadius: '8px', background: 'none',
            cursor: busy ? 'default' : 'pointer', fontFamily: 'inherit',
          }}
        >
          <Upload size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>{busy ? 'Checking…' : 'Upload recording'}</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>
        {AUDIO_FORMATS_TEXT}{file && hasLink ? ' · the uploaded recording plays instead of the link' : ''}
      </p>
    </div>
  )
}

const BLANK_TRACK_HINT = 'Empty tracks aren’t shown.'

function TracksField({ caps, value, max, aspect, onChange, onToast }) {
  const list = Array.isArray(value) ? value : []

  // Same shape as SongsField: every keystroke rewrites the whole array, which
  // keeps `c.tracks` a plain value rather than something patched in place.
  const setAt = (i, k, v) => onChange(list.map((t, j) => (j === i ? { ...t, [k]: v } : t)))
  const patchAt = (i, o) => onChange(list.map((t, j) => (j === i ? { ...t, ...o } : t)))
  // The artwork refusal line, held here rather than in RowThumb (see there).
  // Rows key on index, so a line held by the row would pass to the row that
  // moves up when one above it is deleted; this one moves with its track.
  const [refused, setRefused] = useState(null) // { i, msg } | null
  // The recording's own line, held the same way and for the same reason.
  const [refusedAudio, setRefusedAudio] = useState(null) // { i, msg } | null
  const shift = (r, set, i) => { if (r) set(r.i === i ? null : r.i > i ? { ...r, i: r.i - 1 } : r) }
  const removeAt = (i) => {
    shift(refused, setRefused, i)
    shift(refusedAudio, setRefusedAudio, i)
    onChange(list.filter((_, j) => j !== i))
  }
  const add = () => onChange([...list, { title: '', sub: '', image: null, audio: '', file: '', fileName: '', fileSize: 0 }])

  const row = (i, t) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '8px', background: '#FCFBF8',
    }}>
      <span style={{
        width: '12px', flex: 'none', fontSize: '10px', fontWeight: 700,
        color: '#98958A', textAlign: 'center', paddingTop: '15px',
      }}>{i + 1}</span>
      <RowThumb
        value={t.image ?? null} label={`artwork for track ${i + 1}`} aspect={aspect}
        onChange={(v) => setAt(i, 'image', v)} onToast={onToast}
        onFail={(msg) => setRefused(msg ? { i, msg } : refused?.i === i ? null : refused)}
        failed={refused?.i === i}
      />
      {/* Stacked rather than side by side: this panel is also the mobile edit
          sheet, and a thumbnail plus two inputs across does not fit at its width. */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ ...ROW_HEAD, gap: '6px' }}>
          {/* shadcn Input for its focus ring — see SongsField above. */}
          <CappedText cap={caps?.title}
            value={t.title ?? ''} placeholder="Track title" onClick={stopE}
            onChange={(e) => setAt(i, 'title', e.target.value)}
            className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
          />
          <button
            type="button" aria-label={`Remove track ${i + 1}`}
            onClick={(e) => { stopE(e); removeAt(i) }}
            className="hover:bg-destructive/10"
            style={{
              width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
              border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
              cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
              justifyContent: 'center', padding: 0,
            }}
          ><X size={11} /></button>
        </div>
        <CappedText cap={caps?.sub}
          value={t.sub ?? ''} placeholder="Release · 5:42" onClick={stopE}
          onChange={(e) => setAt(i, 'sub', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, marginRight: '28px', width: 'auto' }}
        />
        <div style={{ marginRight: '28px' }}>
          <UrlInput
            value={t.audio ?? ''} placeholder="Audio file URL (MP3)" web
            onChange={(v) => setAt(i, 'audio', v)}
            className="h-auto" style={SONG_ROW_INPUT}
          />
        </div>
        <RowAudio
          file={t.file || ''} fileName={t.fileName || ''} fileSize={t.fileSize || 0}
          hasLink={!!String(t.audio ?? '').trim()} label={`recording for track ${i + 1}`}
          onApply={(o) => patchAt(i, o)} onToast={onToast}
          onFail={(msg) => setRefusedAudio(msg ? { i, msg } : refusedAudio?.i === i ? null : refusedAudio)}
          failed={refusedAudio?.i === i}
        />
      </div>
      {/* The row wraps, so this takes a line of its own, indented to the thumb. */}
      {refused?.i === i && (
        <p role="alert" style={{ ...ERR_LINE, flexBasis: '100%', paddingLeft: '20px', marginTop: '-2px' }}>{refused.msg}</p>
      )}
      {refusedAudio?.i === i && (
        <p role="alert" style={{ ...ERR_LINE, flexBasis: '100%', paddingLeft: '20px', marginTop: '-2px' }}>{refusedAudio.msg}</p>
      )}
      {blankRow(t, TRACK_KEYS) && (
        <p style={{ margin: '-2px 0 0', flexBasis: '100%', paddingLeft: '20px', fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_TRACK_HINT}</p>
      )}
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((t, i) => row(i, t || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add track</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>
        {list.length} of {max} · artwork PNG or JPG, from your device · audio: upload or link
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6d GigsField — the events map's list of shows.
 *
 * The third structured repeater. Row shape is
 * { venue, city, time, month, day, year, link }: the first five are what
 * the gig card prints, `year` what layout 3's weekday is worked out from,
 * and `link` is where its tickets go on the published
 * page — an address rather than anything uploaded, normalised through
 * extUrl() in sectionVm like the media player's Soundcloud button. A row
 * without one stays the picture it has always been.
 *
 * `month`, `day` and `year` are three fields rather than one date because
 * the card draws the first two as two lines of a boxed stamp, and the month
 * is the artist's own word ("Jul", "July", "Sept") rather than a format. The
 * year is printed nowhere: layout 3's stamp adds the weekday under the day
 * (JP-069), which gigWeekday() in data.js derives from all three, so a stamp
 * never says SAT on a Friday, and its published rows add an Upcoming / Past
 * pill off the same date against today (gigStatus(), JP-106). A row that
 * names no real day (no year, a two-digit one, 31 Jun) keeps its place and
 * draws neither, and at layout 3 the row says so.
 *
 * Same house rules as the two above: whole-array rewrite per keystroke,
 * numbered rows, a round X, a dashed add, an "n of max" footnote, no
 * reordering — order is entry order, and it is the order the map pins
 * pair against.
 *
 * The footnote's page size is the open design's (JP-042), and measured:
 * a whole set of pins in layouts 1–3, except layout 3 on a phone, and one
 * gig in layout 4's ticker. Change a layout's `perPage`, change it here.
 * ------------------------------------------------------------------- */

const BLANK_GIG_HINT = 'Empty gigs aren’t shown.'
// Layout 3 reads the date twice, for the disc's weekday and the published
// row's Upcoming / Past pill (JP-106), and a date that names no day gets
// neither, so the line names both.
const NO_WEEKDAY_HINT = 'No weekday and no Upcoming / Past: the date needs a real day and a four-digit year.'
// …and Paperback's layout 3, which prints no weekday and sorts the gigs into tabs (section 8 of plans/paperback/layout-3.md).
const NO_TAB_HINT = 'In neither Upcoming nor Past: the date needs a real day and a four-digit year.'
// Every layout prints the month and day on the disc, so a date that is not a day is said at every layout
// (QA 1amvuf5xxq2, pass 2: `201` typed into the year said nothing outside layout 3). The year is read by
// layout 3 alone, so its consequence is named there only.
const gigYearOk = (y) => /^\d{4}$/.test(String(y ?? '').trim()) && +String(y).trim() >= MIN_YEAR
// Backline's layout 2 prints the weekday over each date in its list (section 9 of plans/backline/layout-2.md) and no Upcoming / Past.
function gigDateNote(g, design, weekday, themeName) {
  const filled = [g.month, g.day, g.year].some((v) => String(v ?? '').trim())
  if (!filled || gigStamp(g.year, g.month, g.day) != null) return ''
  const y = String(g.year ?? '').trim()
  if (y && (!/^\d{4}$/.test(y) || +y < MIN_YEAR)) return `The year needs four digits, ${MIN_YEAR} or later.`
  return copy3('map', themeName, design) ? NO_TAB_HINT : design === 2 ? NO_WEEKDAY_HINT : weekday ? 'No weekday: the date needs a real day and a four-digit year.' : 'That date is not a real day: check the month and day.'
}

// The events map's town (user call, 2026-11-09): a type-ahead over real places.
// Photon (komoot's OpenStreetMap geocoder) is built for search-as-you-type, which
// OSM's own Nominatim forbids; it is keyless and free within fair use, and this is
// the builder's second network request after the video title lookup. A pick is
// stored whole (`{ name, region, country, cc, lat, lon }`), so nothing on the page
// needs the geocoder again, and a failed lookup leaves the current place alone.
const PLACE_KINDS = new Set(['city', 'town', 'village', 'hamlet', 'municipality', 'borough', 'suburb'])
const placeLine = (p) => [p.name, p.region, p.country].filter(Boolean).join(', ')
function PlaceField({ value, onChange }) {
  const [q, setQ] = useState('')
  const [res, setRes] = useState(null) // null idle · [] none · [...] hits
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(false)
  const ctl = useRef(null)
  const timer = useRef(0)
  const search = (text) => {
    ctl.current?.abort()
    clearTimeout(timer.current)
    setErr(false)
    if (text.trim().length < 2) { setRes(null); setBusy(false); return }
    setBusy(true)
    timer.current = setTimeout(async () => {
      const c = new AbortController()
      ctl.current = c
      try {
        const r = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(text.trim())}&limit=10&lang=en&osm_tag=place`, { signal: c.signal })
        if (!r.ok) throw new Error(String(r.status))
        const j = await r.json()
        const seen = new Set()
        const hits = []
        for (const f of j.features ?? []) {
          const pr = f.properties ?? {}
          const [lon, lat] = f.geometry?.coordinates ?? []
          if (!pr.name || !Number.isFinite(lat) || !Number.isFinite(lon)) continue
          if (pr.osm_key && pr.osm_key !== 'place') continue
          if (pr.osm_value && !PLACE_KINDS.has(pr.osm_value)) continue
          const hit = { name: pr.name, region: pr.state || pr.county || '', country: pr.country || '', cc: pr.countrycode || '', lat, lon }
          const key = placeLine(hit)
          if (seen.has(key)) continue
          seen.add(key)
          hits.push(hit)
          if (hits.length === 6) break
        }
        setRes(hits)
        setBusy(false)
      } catch (e) {
        if (e?.name === 'AbortError') return
        setErr(true)
        setBusy(false)
      }
    }, 250)
  }
  const pick = (hit) => { onChange(hit); setQ(''); setRes(null); setErr(false) }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }} onClick={stopE}>
      <p style={{ margin: 0, fontSize: '12px', color: '#1B1A17', lineHeight: 1.4 }}>
        <b>{placeLine(value)}</b>
      </p>
      <Input
        value={q} placeholder="Search for a town or city…" autoComplete="off"
        onChange={(e) => { setQ(e.target.value); search(e.target.value) }}
        style={FIELD_BOX}
      />
      {busy && <p style={{ margin: 0, fontSize: '11px', color: '#98958A' }}>Searching…</p>}
      {err && (
        <p style={{ margin: 0, fontSize: '11px', color: '#B3261E', lineHeight: 1.4 }}>
          The lookup isn’t reachable right now. Your current town is unchanged; try again in a moment.
        </p>
      )}
      {res && res.length === 0 && !busy && <p style={{ margin: 0, fontSize: '11px', color: '#98958A' }}>No towns or cities found.</p>}
      {res && res.length > 0 && (
        <div role="listbox" style={{ border: '1px solid #D8D5CC', borderRadius: '8px', background: '#FFFFFF', overflow: 'hidden' }}>
          {res.map((h) => (
            <button key={placeLine(h)} type="button" role="option" aria-selected={false}
                    onClick={() => pick(h)}
                    style={{
                      display: 'block', width: '100%', textAlign: 'left', padding: '8px 10px', border: 0,
                      borderBottom: '1px solid #EFEDE6', background: 'transparent', cursor: 'pointer',
                      fontSize: '12px', fontFamily: "'Archivo', sans-serif", color: '#1B1A17',
                    }}>
              {placeLine(h)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// The map's radius in miles: a slider and a box that agree. The box keeps what is
// typed until it is a number in range (so 30 can be typed through 3) and clamps on blur.
function MilesField({ value, onChange }) {
  const [txt, setTxt] = useState(String(value))
  const clampN = (n) => Math.min(MAP_MILES_MAX, Math.max(MAP_MILES_MIN, n))
  const commit = (n) => { onChange(n); setTxt(String(n)) }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} onClick={stopE}>
      <Slider value={[value]} min={MAP_MILES_MIN} max={MAP_MILES_MAX} step={5}
              onValueChange={([n]) => commit(n)} style={{ flex: '1 1 auto' }} aria-label="Radius in miles" />
      <Input
        type="number" inputMode="numeric" min={MAP_MILES_MIN} max={MAP_MILES_MAX} value={txt} aria-label="Miles"
        onChange={(e) => {
          setTxt(e.target.value)
          const n = parseInt(e.target.value, 10)
          if (Number.isFinite(n) && n >= MAP_MILES_MIN && n <= MAP_MILES_MAX) onChange(n)
        }}
        onBlur={() => { const n = parseInt(txt, 10); commit(clampN(Number.isFinite(n) ? n : value)) }}
        style={{ ...FIELD_BOX, width: '76px', flex: 'none' }}
      />
      <span style={{ fontSize: '12px', color: '#6B685E' }}>mi</span>
    </div>
  )
}

function GigsField({ caps, value, max, design, themeName, weekday, sellOut, onChange }) {
  const list = Array.isArray(value) ? value : []

  // Month, day and year take what a date reads (gigPart); a refused key leaves the box as it was.
  // The row goes in too, so a box is refused when it makes a date that is no day with the other two.
  const setAt = (i, k, v) => onChange(list.map((g, j) => {
    if (j !== i) return g
    const next = gigPart(k, v, g[k], g)
    if (k === 'year' && gigYearOk(next)) lastYear.current[i] = next
    if (k === 'day' && gigDayOk(next)) lastDay.current[i] = String(next).trim()
    return { ...g, [k]: next }
  }))
  // `201` is the head of 2010–2019, so the year box takes a part-typed year while it has focus and gives
  // the last whole one back on leaving (QA 1amvuf5xxq2, pass 3). An emptied year is left alone.
  const lastYear = useRef({})
  // A lone `0` heads `05`, so the day box takes it while it has focus and gives back the last real day
  // (or empties) on leaving: the page never prints `FEB 0` (QA 1amvuf5xxq2, pass 4).
  const lastDay = useRef({})
  const settleDay = (i) => {
    const d = String(list[i]?.day ?? '').trim()
    if (d && !gigDayOk(d)) onChange(list.map((g, j) => (j === i ? { ...g, day: lastDay.current[i] ?? '' } : g)))
  }
  const settleYear = (i) => {
    const y = String(list[i]?.year ?? '').trim()
    if (y && !gigYearOk(y)) onChange(list.map((g, j) => (j === i ? { ...g, year: lastYear.current[i] ?? '' } : g)))
  }
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  // The Sold out tick (JP-184). Both states are stored: an unticked first sample must stay unticked (gigSoldOut()'s default).
  const setSold = (i, on) => onChange(list.map((g, j) => (j === i ? { ...g, soldOut: on } : g)))
  const add = () => onChange([...list, { venue: '', city: '', time: '', month: '', day: '', year: '', link: '' }])

  // The short fields that share a line: city and time, and month, day and
  // year. Wider than this panel's width would push them to wrap, which reads
  // as two rows rather than one. Top-aligned, or a counter under a capped box
  // stretches the uncapped year beside it (SongsField's row, session 5).
  const pair = (...xs) => (
    <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>{xs}</div>
  )

  const row = (i, g) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        {/* shadcn Input for its focus ring — see SongsField above. */}
        <CappedText cap={caps?.venue}
          value={g.venue ?? ''} placeholder="Venue" onClick={stopE}
          onChange={(e) => setAt(i, 'venue', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove gig ${i + 1}`}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      {/* Same 25px gutter and 29px right inset as SongsField, so the lower
          fields line up under the venue and clear the remove button. */}
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {pair(
          <CappedText cap={caps?.city}
            key="city" value={g.city ?? ''} placeholder="City" onClick={stopE}
            onChange={(e) => setAt(i, 'city', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />,
          <CappedText cap={caps?.time}
            key="time" value={g.time ?? ''} placeholder="22:00" onClick={stopE}
            onChange={(e) => setAt(i, 'time', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />,
        )}
        {pair(
          <CappedText cap={caps?.month}
            key="month" value={g.month ?? ''} placeholder="Jul" onClick={stopE}
            onChange={(e) => setAt(i, 'month', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />,
          <CappedText cap={caps?.day}
            key="day" value={g.day ?? ''} placeholder="12" inputMode="numeric" onClick={stopE}
            onFocus={() => { lastDay.current[i] = gigDayOk(g.day) ? String(g.day).trim() : '' }}
            onBlur={() => settleDay(i)}
            onChange={(e) => setAt(i, 'day', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />,
          <CappedText cap={caps?.year}
            key="year" value={g.year ?? ''} placeholder="Year" inputMode="numeric" onClick={stopE}
            onFocus={() => { lastYear.current[i] = gigYearOk(g.year) ? String(g.year).trim() : '' }}
            onBlur={() => settleYear(i)}
            onChange={(e) => setAt(i, 'year', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />,
        )}
        <UrlInput
          value={g.link ?? ''} placeholder="Tickets link"
          onChange={(v) => setAt(i, 'link', v)}
          className="h-auto" style={SONG_ROW_INPUT}
        />
        {/* Drawn where the page draws the stamp, Backline's layout 1. The stored tick outlives a template or layout switch. */}
        {sellOut && (
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#1B1A17', cursor: 'pointer' }}>
            <input
              type="checkbox" checked={gigSoldOut(g, i, themeName, design)} onClick={stopE}
              onChange={(e) => setSold(i, e.target.checked)}
              style={{ width: '13px', height: '13px', margin: 0, accentColor: '#1B1A17', cursor: 'pointer' }}
            />
            <span style={{ fontWeight: 600 }}>Sold out</span>
          </label>
        )}
        {blankRow(g, GIG_KEYS) ? (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_GIG_HINT}</p>
        ) : gigDateNote(g, design, weekday, themeName) && (
          // Only once a date box is filled, so a new row holding a venue alone is not scolded
          // mid-edit. The row still shows, without a weekday or a pill where those are read.
          <p role="status" style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{gigDateNote(g, design, weekday, themeName)}</p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((g, i) => row(i, g || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add gig</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>
        {list.length} of {max} · {copy3('map', themeName, design) ? 'five listed until the button is pressed, three on a phone'
          : `${design === 3 ? 'one at a time' : `${PINS.length} to a page`} on the published site${design === 2 ? ', one on a phone' : ''}`}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * SlotsField — the booking calendar's named slots (JP-052).
 *
 * The eighth repeater (StatsField and StepsField below are the ninth and the
 * tenth): layout
 * 2 tables these rows, and until JP-052 they were a seed no field edited,
 * dated 2025 and so dead on every published page. Row shape is
 * { date, kind, price }, CAL_SLOTS' own comment: a date, what the artist
 * plays that night, and what it starts from — plus a seeded row's `after`
 * (below). `date` is a native date input
 * because sectionVm parses it as ISO (parseDate) — a row it cannot parse
 * keeps its place and does not pick.
 *
 * GigsField's house rules: whole-array rewrite per keystroke, numbered
 * rows, a round X, a dashed add, an "n of max" footnote, no reordering —
 * order is entry order, and it is the order the table lists.
 *
 * A seeded row is CAL_SLOTS' own `{ after, kind, price }` (JP-123, user
 * call, 2026-10-09): the rewrite keeps its `after`, so editing a kind or a
 * price never fixes its day. Its box shows the day `slotDate()` counts from
 * `open`, the canvas's, and a line says the published page counts it from
 * today once `open` has passed. Typing writes `date`, which wins; emptying
 * the box hands the count back. While the box has focus it shows its own
 * value, NameInput's draft: a native date box reports '' for a cleared or
 * half-typed segment, and the count's date put back on that keystroke would
 * refill the box under the artist's fingers. Leaving it shows the count again.
 * A typed day before today warns under the
 * row, derived from the stored value (UrlInput's rule, so a remount shows it
 * at once) and held while the box has focus. That reads the clock once per
 * mount, BookedField's rule; nothing on the canvas does.
 * ------------------------------------------------------------------- */

const BLANK_SLOT_HINT = 'Empty slots aren’t shown.'
const PAST_SLOT_LINE = 'This date has passed, so visitors can’t pick it.'
// The count line under a seeded row whose date box is not typed in.
const slotCountHint = (after) => `${after
  ? `${after} day${after === 1 ? '' : 's'} after the calendar start date, or after today`
  : 'The calendar start date, or today'} on the published page once that has passed. Type a date to fix it.`

function SlotsField({ caps, value, max, open, onChange }) {
  const list = Array.isArray(value) ? value : []
  const [today] = useState(() => new Date().toISOString().slice(0, 10))
  // { i, v }: the focused row's box, as the box itself reports it.
  const [draft, setDraft] = useState(null)

  const setAt = (i, k, v) => onChange(list.map((g, j) => (j === i ? { ...g, [k]: v } : g)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const add = () => onChange([...list, { date: '', kind: '', price: '' }])

  const row = (i, g) => {
    const typed = !!String(g.date ?? '').trim()
    const at = slotDate(g, open)
    const iso = at ? isoDate(at.y, at.m, at.d) : ''
    // A typed date shows as typed, so one parseDate refuses (Chrome's year
    // runs to 275760) can still be seen and cleared; else the count's day.
    const shown = typed ? g.date : iso
    const counted = !typed && Number.isInteger(g.after)
    const editing = draft?.i === i
    const past = typed && !!iso && iso < today && !editing
    return (
      <div key={i} style={{
        border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
        display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
      }}>
        <div style={{ ...ROW_HEAD }}>
          <span style={{
            width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
            color: '#98958A', textAlign: 'center',
          }}>{i + 1}</span>
          <Input
            type="date" value={editing ? draft.v : shown} aria-label={`Slot ${i + 1} date`} onClick={stopE}
            aria-invalid={past ? true : undefined}
            onChange={(e) => {
              const v = e.target.value
              setDraft((d) => (d?.i === i ? { i, v } : d))
              setAt(i, 'date', v)
            }}
            onFocus={() => setDraft({ i, v: shown })}
            onBlur={() => setDraft(null)}
            className="h-auto"
            // The whole `border` shorthand, FIELD_BOX's own, so React never
            // drops a lone `borderColor` beside it when the warning clears.
            style={{ ...SONG_ROW_INPUT, fontWeight: 600, ...(past ? { border: `1px solid ${ERR_RED}` } : null) }}
          />
          <button
            type="button" aria-label={`Remove slot ${i + 1}`}
            onClick={(e) => { stopE(e); removeAt(i) }}
            className="hover:bg-destructive/10"
            style={{
              width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
              border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
              cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
              justifyContent: 'center', padding: 0,
            }}
          ><X size={11} /></button>
        </div>
        <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <CappedText cap={caps?.kind}
              value={g.kind ?? ''} placeholder="Evening" onClick={stopE}
              onChange={(e) => setAt(i, 'kind', e.target.value)}
              className="h-auto" style={SONG_ROW_INPUT}
            />
            <CappedText cap={caps?.price}
              value={g.price ?? ''} placeholder="From £1,200" onClick={stopE}
              onChange={(e) => setAt(i, 'price', e.target.value)}
              className="h-auto" style={SONG_ROW_INPUT}
            />
          </div>
          {past && <p role="alert" style={ERR_LINE}>{PAST_SLOT_LINE}</p>}
          {counted && (
            <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{slotCountHint(g.after)}</p>
          )}
          {blankRow(g, SLOT_KEYS) && (
            <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_SLOT_HINT}</p>
          )}
        </div>
      </div>
    )
  }

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((g, i) => row(i, g || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add slot</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>{list.length} of {max}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * StatsField — the events map's layout-4 stat wall (JP-077).
 *
 * The ninth repeater (StepsField below is the tenth), and the tenth
 * structured editor counting BookedField. Row shape is { label, value, sub }: the card's small-caps
 * name, its numeral, and the line under it. Until JP-077 the wall was two
 * derivations and two flat keys under four literal names, so an emptied
 * key left an empty card and no field named a card.
 *
 * SlotsField's house rules: whole-array rewrite per keystroke, numbered
 * rows, a round X, a dashed add, an "n of max" footnote, no reordering —
 * order is entry order, and it is the order the wall fills, two to a row.
 * The placeholders are the frame's first card.
 * ------------------------------------------------------------------- */

const BLANK_STAT_HINT = 'Empty stats aren’t shown.'

function StatsField({ caps, value, max, onChange }) {
  const list = Array.isArray(value) ? value : []

  const setAt = (i, k, v) => onChange(list.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const add = () => onChange([...list, { label: '', value: '', sub: '' }])

  const row = (i, r) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        <CappedText cap={caps?.label}
          value={r.label ?? ''} placeholder="Radius" onClick={stopE}
          onChange={(e) => setAt(i, 'label', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove stat ${i + 1}`}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          <CappedText cap={caps?.value}
            value={r.value ?? ''} placeholder="120" onClick={stopE}
            onChange={(e) => setAt(i, 'value', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />
          <CappedText cap={caps?.sub}
            value={r.sub ?? ''} placeholder="miles · standard" onClick={stopE}
            onChange={(e) => setAt(i, 'sub', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />
        </div>
        {blankRow(r, STAT_KEYS) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_STAT_HINT}</p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((r, i) => row(i, r || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add stat</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>{list.length} of {max}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * StepsField — the enquiry form's layout-4 steps (JP-079 · JP-081).
 *
 * The tenth repeater, and the eleventh structured editor counting
 * BookedField. Row shape is { title, sub }: the step's line and the line
 * under it, as all nine layout-4 frames draw them. Until JP-079 the column
 * numbered the promises, one string a row, so the frames' second line had
 * no field and the seed printed promises under "What happens next".
 *
 * StatsField's house rules: whole-array rewrite per keystroke, numbered
 * rows, a round X, a dashed add, an "n of max" footnote, no reordering —
 * order is entry order, and it is the order the column numbers them. The
 * placeholders are the frames' first step.
 * ------------------------------------------------------------------- */

const BLANK_STEP_HINT = 'Empty steps aren’t shown.'
// Paperback's layout-2 bio cards (`kinds`, section 2 of plans/paperback/layout-2.md) are the same { title, sub } row, so they take this
// editor with their own words: the row's noun, its two placeholders and the blank row's line. The defaults are the steps'.
const STEP_WORDS = { noun: 'step', ph: ['Send your details', 'Date, type & location'], blank: BLANK_STEP_HINT }
const KIND_WORDS = { noun: 'card', ph: ['Weddings', 'Ceremony to last dance, one DJ all day.'], blank: 'Empty cards aren’t shown.' }

function StepsField({ caps, value, max, onChange, words = STEP_WORDS }) {
  const list = Array.isArray(value) ? value : []

  const setAt = (i, k, v) => onChange(list.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const add = () => onChange([...list, { title: '', sub: '' }])

  const row = (i, r) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        <CappedText cap={caps?.title}
          value={r.title ?? ''} placeholder={words.ph[0]} onClick={stopE}
          onChange={(e) => setAt(i, 'title', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove ${words.noun} ${i + 1}`}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <CappedText cap={caps?.sub}
          value={r.sub ?? ''} placeholder={words.ph[1]} onClick={stopE}
          onChange={(e) => setAt(i, 'sub', e.target.value)}
          className="h-auto" style={SONG_ROW_INPUT}
        />
        {blankRow(r, STEP_KEYS) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{words.blank}</p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((r, i) => row(i, r || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add {words.noun}</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>{list.length} of {max}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * VideosField — the video section's list, layouts 2 and 4, on every template
 * (notes/video.md, "YouTube links", 2026-10-28).
 *
 * The eleventh repeater. Row shape is { url, title, desc }, plus a seeded
 * row's `art` (VIDEO_SEED), which every write spreads through untouched, and
 * `by` / `byFor`, the channel name oEmbed gave and the watch address it was
 * for. Order is the list's order and the first row is the one the player opens
 * on (layout 4's skip discs step it in this order), so the rows move up and
 * down, unlike the steps'. Layout 4 draws no View All, but the channel is
 * still offered while `channel` is absent: it waits in `c` for layout 2.
 *
 * The title fills itself in: once a link has settled (half a second without
 * a keystroke) on an address youtubeParts() accepts, YouTube's oEmbed
 * endpoint is asked for the video's title and channel — the builder's first
 * network request; it answers CORS for an http origin and for file://'s
 * `null`. The answer lands only on a row still holding that link, read off the
 * latest rows: its title only where the title is empty, still the seed's, or
 * still the one this field filled in (`tAuto`, the text it wrote: any edit
 * after, panel or canvas, makes the title the artist's, whatever the link does),
 * so a title the artist typed is never overwritten, and its channel name
 * always (it is not the artist's copy), clearing a description that is still
 * the seed's so the channel shows. The full title is stored; the page's clamp
 * shortens what it prints. Answers are kept for the session (OEMBED), so a
 * link pasted back, or a panel opened again, takes them without a request.
 *
 * A link edit that names another video (or none) takes an auto-filled title,
 * and the channel name with it, off the row at once, so no title of the old
 * video stands under the new one while it is looked up, or if the lookup
 * fails. A typed title stays. The section's View All address (`channel`)
 * follows the same rule one level up: while it is absent or is `channelAuto`,
 * the address this field wrote, it is the first video's with an answer, and
 * is cleared when no row names a video (JP-161, notes/video.md).
 * ------------------------------------------------------------------- */

const VIDEO_NOT_YT = 'Not a YouTube video or playlist link, so it won’t play.'
const videoUrlProblem = (v, web) => urlProblem(v, web)
  || (String(v ?? '').trim() && !youtubeParts(extUrl(v)) ? VIDEO_NOT_YT : '')
// A row whose title is empty, or still the seed row's own, or still the text
// this field filled in for an earlier link (`tAuto`), takes the looked-up one.
// The seed row is the list the row came from (`videoSeedRow`: Paperback's layout 2 seeds its own, `seed: 'pb2'`).
const videoNeedsTitle = (r) => {
  const t = String(r?.title ?? '').trim()
  return !t || (t === videoSeedRow(r)?.title)
    || (r?.tAuto !== undefined && String(r.title ?? '') === r.tAuto)
}
// A column still the seed row's own: the description, and Paperback's layout-2 views line and length (section 4), which a link's
// answer clears (section call *Video (4)* (2)), so no sample line stands under a real video.
const videoSeedColOf = (r, k) => { const v = String(r?.[k] ?? '').trim(); return !!v && v === String(videoSeedRow(r)?.[k] ?? '').trim() }
const VIDEO_SEED_COLS = ['desc', 'meta', 'length']
const videoWatchOf = (r) => youtubeWatch(extUrl(r?.url ?? ''))
// Watch address → { title, by, channel } | 'busy', for the session.
const OEMBED = {}

function VideosField({ caps, value, max, onChange, channel, channelAuto, onChannel, cols = [] }) {
  const list = Array.isArray(value) ? value : []
  // `fail` holds the links this panel could not look up (asked again on a
  // remount); the refs are what an answer arriving later writes through.
  const fail = useRef({})
  const [tick, bump] = useState(0)
  // View All's address is ours to move while it is absent or is the one we wrote.
  const chanMine = channel === undefined || channel === channelAuto
  const latest = useRef({ list, onChange, channel, chanMine, onChannel })
  latest.current = { list, onChange, channel, chanMine, onChannel }
  const live = useRef(true)
  // Re-armed on every mount: StrictMode's mount, unmount, mount would otherwise
  // leave it false and drop every answer.
  useEffect(() => { live.current = true; return () => { live.current = false } }, [])

  // Lands the answers for `ws` on the latest rows in one write.
  const apply = (ws) => {
    const { list: cur, onChange: write } = latest.current
    let hit = false
    const next = cur.map((r) => {
      const w = videoWatchOf(r)
      const ans = ws.includes(w) ? OEMBED[w] : null
      if (!ans || typeof ans !== 'object') return r
      // Once per link on a row: a row that has had this link's answer keeps the
      // title the artist leaves it, emptied or not.
      if (r.byFor === w) return r
      const title = videoNeedsTitle(r)
      hit = true
      return {
        ...r, ...(title ? { title: ans.title, tAuto: ans.title } : null), by: ans.by, byFor: w,
        ...Object.fromEntries(VIDEO_SEED_COLS.filter((k) => videoSeedColOf(r, k)).map((k) => [k, ''])),
      }
    })
    if (hit) write(next)
    syncChannel(hit ? next : cur)
  }
  // View All's address while it is ours: the first row's answer that has a
  // channel, and none once no row names a video. A row whose answer has not
  // landed leaves it where it is (the answer syncs again); an address the
  // artist typed or emptied is never touched.
  const syncChannel = (rows) => {
    const { channel: cur, chanMine: mine, onChannel: setCh } = latest.current
    if (!mine || !setCh) return
    const ws = rows.map(videoWatchOf).filter(Boolean)
    const want = ws.map((w) => OEMBED[w]?.channel).find(Boolean)
    if (want ? want !== cur : ws.length === 0 && cur !== undefined) setCh(want)
  }
  const lookup = (w) => {
    OEMBED[w] = 'busy'
    bump((n) => n + 1)
    fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(w)}&format=json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => {
        const title = String(j?.title ?? '').trim()
        if (!title) throw new Error('no title')
        OEMBED[w] = { title, by: String(j?.author_name ?? '').trim(), channel: youtubeChannel(j?.author_url) }
        if (live.current) apply([w])
      })
      .catch(() => { delete OEMBED[w]; fail.current[w] = true })
      .finally(() => { if (live.current) bump((n) => n + 1) })
  }
  // Every link whose row has not had its answer (or, while View All has no
  // address, any link), not in flight and not failed here.
  // Answers already held land at once; the rest are asked for once the list
  // has been still for 500ms.
  const wants = (r) => r.byFor !== videoWatchOf(r) || channel === undefined
  const want = [...new Set(list.filter(wants).map(videoWatchOf))]
    .filter((w) => w && !fail.current[w] && OEMBED[w] !== 'busy')
  const wantKey = want.join(' ')
  useEffect(() => {
    if (!wantKey) return undefined
    const ws = wantKey.split(' ')
    const held = ws.filter((w) => typeof OEMBED[w] === 'object')
    if (held.length) apply(held)
    const ask = ws.filter((w) => !OEMBED[w])
    if (!ask.length) return undefined
    const t = setTimeout(() => ask.forEach((w) => { if (!OEMBED[w]) lookup(w) }), 500)
    return () => clearTimeout(t)
  }, [wantKey]) // eslint-disable-line react-hooks/exhaustive-deps
  // A list that lost its last video, or an address that moved under us.
  const listKey = list.map(videoWatchOf).join(' ')
  useEffect(() => { syncChannel(latest.current.list) }, [listKey, channel, channelAuto, tick]) // eslint-disable-line react-hooks/exhaustive-deps

  const setAt = (i, k, v) => onChange(list.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  // A link that names another video (or none) takes an auto-filled title and
  // the channel name off the row: the old video's, under the new one.
  const setUrl = (i, v) => onChange(list.map((r, j) => {
    if (j !== i) return r
    const next = { ...r, url: v }
    if (r.byFor !== undefined && r.byFor !== videoWatchOf(next)) {
      delete next.by; delete next.byFor
      if (r.tAuto !== undefined && String(r.title ?? '') === r.tAuto) next.title = ''
      delete next.tAuto
    }
    return next
  }))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const moveAt = (i, by) => {
    const j = i + by
    if (j < 0 || j >= list.length) return
    const next = list.slice()
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
  }
  const add = () => onChange([...list, { url: '', title: '' }])

  const arrow = (i, by, Icon, label) => {
    const ok = by < 0 ? i > 0 : i < list.length - 1
    return (
      <button
        type="button" aria-label={`${label} video ${i + 1}`} aria-disabled={!ok || undefined}
        onClick={(e) => { stopE(e); if (ok) moveAt(i, by) }}
        className={ok ? 'hover:text-foreground' : ''}
        style={{ color: ok ? '#5B5850' : '#D4D1C7', cursor: ok ? 'pointer' : 'default', lineHeight: 0,
          background: 'none', border: 0, padding: 0 }}
      ><Icon size={11} /></button>
    )
  }

  const row = (i, r) => {
    const w = videoWatchOf(r)
    const thumb = youtubeThumb(extUrl(r.url ?? ''))
    const note = w && OEMBED[w] === 'busy' ? 'Looking up the title…'
      : w && fail.current[w] && videoNeedsTitle(r) ? 'Couldn’t fetch the title. Type one.' : null
    // What the stage prints when the box is empty: the channel, for this link.
    const by = w && r.byFor === w && String(r.by ?? '').trim()
    return (
      <div key={i} style={{
        border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
        display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
      }}>
        <div style={{ ...ROW_HEAD }}>
          <span style={{
            width: '18px', flex: 'none', height: ROW_BOX_H, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '1px',
          }}>
            {arrow(i, -1, ChevronUp, 'Move up')}
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#98958A', lineHeight: 1 }}>{i + 1}</span>
            {arrow(i, 1, ChevronDown, 'Move down')}
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <UrlInput
              value={r.url ?? ''} placeholder="https://youtu.be/…" check={videoUrlProblem}
              onChange={(v) => setUrl(i, v)}
              className="h-auto" style={SONG_ROW_INPUT}
            />
          </div>
          <button
            type="button" aria-label={`Remove video ${i + 1}`}
            onClick={(e) => { stopE(e); removeAt(i) }}
            className="hover:bg-destructive/10"
            style={{
              width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
              border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
              cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
              justifyContent: 'center', padding: 0,
            }}
          ><X size={11} /></button>
        </div>
        <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
          {thumb && (
            <img src={thumb} alt="" style={{
              width: '55px', height: '31px', flex: 'none', objectFit: 'cover', borderRadius: '6px',
              background: '#E9E7E0',
            }} />
          )}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <CappedText cap={caps?.title}
              value={r.title ?? ''} placeholder="Title" onClick={stopE}
              onChange={(e) => setAt(i, 'title', e.target.value)}
              className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
            />
            <CappedText cap={caps?.desc}
              value={r.desc ?? ''} placeholder={by && !cols.length ? `Description (empty shows “by ${by}”)` : 'Description'}
              onClick={stopE} onChange={(e) => setAt(i, 'desc', e.target.value)}
              className="h-auto" style={SONG_ROW_INPUT}
            />
            {/* Paperback's layout 2 (section 4, `videoCols`): the views line and the length, side by side. */}
            {!!cols.length && (
              <div style={{ display: 'flex', gap: '6px' }}>
                {cols.includes('meta') && (
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <CappedText cap={caps?.meta} value={r.meta ?? ''} placeholder="Views line" aria-label={`Views line, video ${i + 1}`}
                      onClick={stopE} onChange={(e) => setAt(i, 'meta', e.target.value)} className="h-auto" style={SONG_ROW_INPUT} />
                  </div>
                )}
                {cols.includes('length') && (
                  <div style={{ width: '64px', flex: 'none' }}>
                    <CappedText cap={caps?.length} value={r.length ?? ''} placeholder="Length" aria-label={`Length, video ${i + 1}`}
                      onClick={stopE} onChange={(e) => setAt(i, 'length', e.target.value)} className="h-auto" style={SONG_ROW_INPUT} />
                  </div>
                )}
              </div>
            )}
            {note && <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{note}</p>}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((r, i) => row(i, r || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add video</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>{list.length} of {max}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6e TiersField — the pricing section's packages.
 *
 * The fourth structured repeater, and the first to replace a flattened
 * key set rather than a textarea: t1n/t1p/… reached two of the five
 * things a card prints, and nothing at all could add a fourth package.
 * Row shape is { name, price, tags, blurb, feats }, plus an optional
 * `featured: true` on at most one row — layout 3's FEATURED seat (JP-048),
 * a flag rather than content, so it is not in TIER_KEYS.
 *
 * Two of those are delimited strings rather than arrays, and they are
 * delimited differently on purpose: `tags` is comma-separated, exactly
 * as SongsField's is — it is the same repChips() row on the other side
 * — and `feats` is one feature a line, because a feature is a phrase
 * that may itself contain a comma. Both stay strings all the way to
 * sectionVm, which is the only place they are split.
 *
 * Same house rules as the three above: whole-array rewrite per
 * keystroke, numbered rows, a round X, a dashed add, an "n of max"
 * footnote, no reordering — order is entry order, and it is the order
 * the cards take their palette hues in.
 *
 * A row left wholly empty stays here — the artist is mid-edit — but is
 * no package: `sectionVm` drops it on both surfaces (`blankRow()`,
 * JP-048), and the line under it says so, LinksField's gone-section
 * precedent. Any one filled field makes it a package again.
 * ------------------------------------------------------------------- */

// The two multi-line fields. A card's blurb is a sentence and its features are
// a list, so neither fits the single-line Input the other repeaters use.
const TIER_AREA = { ...SONG_ROW_INPUT, resize: 'vertical', lineHeight: 1.45 }

const BLANK_TIER_HINT = 'Empty packages aren’t shown.'

// `cols` names the columns past the five that the design prints (`tierCols`): Paperback layout 2's `length`, a line over the plan.
function TiersField({ caps, value, max, onChange, cols = [] }) {
  const list = Array.isArray(value) ? value : []

  const setAt = (i, k, v) => onChange(list.map((t, j) => (j === i ? { ...t, [k]: v } : t)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const add = () => onChange([...list, { name: '', price: '', tags: '', blurb: '', feats: '', ...(cols.includes('length') && { length: '' }) }])
  // The Featured tick is a radio that can be emptied (JP-048): ticking one row
  // clears every other, unticking leaves none, and none is layout 3's own
  // picture — the last package on show. The key is dropped rather than written
  // false, so a list that never ticked anything stays the seed's shape.
  const feature = (i, on) => onChange(list.map((t, j) => {
    const { featured, ...rest } = t || {}
    return on && j === i ? { ...rest, featured: true } : rest
  }))

  const row = (i, t) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        {/* shadcn Input for its focus ring — see SongsField above. */}
        <CappedText cap={caps?.name}
          value={t.name ?? ''} placeholder="Package name" onClick={stopE}
          onChange={(e) => setAt(i, 'name', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove package ${i + 1}`}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      {/* Same 25px gutter and 29px right inset as the three above. */}
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {/* The tags are a row list now, too tall to share the price's line. */}
        <CappedText cap={caps?.price}
          value={t.price ?? ''} placeholder="£450" onClick={stopE}
          onChange={(e) => setAt(i, 'price', e.target.value)}
          className="h-auto" style={SONG_ROW_INPUT}
        />
        {cols.includes('length') && (
          <CappedText cap={caps?.length}
            value={t.length ?? ''} placeholder="Length — All-day · 8 — 12 hrs" aria-label={`Length, package ${i + 1}`} onClick={stopE}
            onChange={(e) => setAt(i, 'length', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />
        )}
        <LineListField compact cap={caps?.tags}
          value={t.tags ?? ''} placeholder="Tag — solo" addLabel="Add tag"
          onChange={(v) => setAt(i, 'tags', v)}
        />
        <CappedText area cap={caps?.blurb}
          rows={2} value={t.blurb ?? ''} placeholder="What the package is for" onClick={stopE}
          onChange={(e) => setAt(i, 'blurb', e.target.value)}
          style={TIER_AREA}
        />
        <LineListField compact cap={caps?.feats}
          value={t.feats ?? ''} placeholder="What it includes" addLabel="Add feature"
          onChange={(v) => setAt(i, 'feats', v)}
        />
        {/* A raw checkbox, the add composer's Start fresh precedent. */}
        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#5B5850', cursor: 'pointer' }}>
          <input
            type="checkbox" checked={!!t.featured} onClick={stopE}
            onChange={(e) => feature(i, e.target.checked)}
            style={{ margin: 0, accentColor: '#1B1A17', cursor: 'pointer' }}
          />
          <span style={{ fontWeight: 600 }}>Featured</span>
        </label>
        {blankRow(t, TIER_KEYS) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>
            {BLANK_TIER_HINT}
          </p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((t, i) => row(i, t || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add package</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>
        {list.length} of {max}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6f FormFieldsField — the enquiry form's boxes.
 *
 * The fifth repeater, after SongsField, TracksField, GigsField and TiersField,
 * and the sixth structured editor counting BookedField below. One key, one
 * shape, no assets: `{ label, placeholder, kind }`, where `kind` is the whole
 * reason the row is not just a label and a placeholder — it is what lets the
 * published form know which box holds the address a reply goes to, and so what
 * makes validation derivable rather than guessed.
 *
 * Modelled on GigsField above, the plainest of them. Deliberately not
 * reorderable, like the rest — but order matters more here than anywhere else,
 * because it is the order the boxes appear in — two to a row in layouts 1
 * and 4, one to a row in layouts 2 and 3 and in layout 1 on a phone, which
 * is what the footnote says of the open design (JP-042, measured: it used
 * to say "two to a row" whatever the layout).
 *
 * One row is guarded: the **last `email` row** can be neither removed nor
 * retyped, since it is the only box a reply can be addressed to. Its trash
 * button is disabled and its select disables the other kinds rather than
 * dropping them (a Radix value naming no item blanks the trigger), and a hint
 * under the row says why. Nothing else is guarded — an emptied list renders in
 * every layout — but the seed carries an email row and a new row is `text`, so
 * the editor never reaches a list without one.
 *
 * A row with neither a label nor a placeholder stays here — the artist is
 * mid-edit — but is no box: `sectionVm` drops it on both surfaces (`blankRow()`,
 * JP-051, TiersField's rule) and the line under it says so. The guarded row is
 * the exception, since dropping it would leave nowhere to reply to: it always
 * shows, and an emptied label is shown as Email, which the line under it says.
 * ------------------------------------------------------------------- */

const FORM_EMAIL_HINT = 'Visitors need somewhere to leave an address.'
const BLANK_FIELD_HINT = 'Empty fields aren’t shown.'
const EMAIL_LABEL_HINT = `Shown as ${FORM_EMAIL_LABEL}.`

function FormFieldsField({ caps, value, max, design, onChange }) {
  const list = Array.isArray(value) ? value : []
  const emails = list.filter((f) => f?.kind === 'email').length
  const lastEmail = (f) => f.kind === 'email' && emails === 1

  const setAt = (i, k, v) => onChange(list.map((f, j) => (j === i ? { ...f, [k]: v } : f)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const add = () => onChange([...list, { label: '', placeholder: '', kind: 'text' }])

  const row = (i, f) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        <CappedText cap={caps?.label}
          value={f.label ?? ''} placeholder="Label — Name" onClick={stopE}
          onChange={(e) => setAt(i, 'label', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove field ${i + 1}`}
          disabled={lastEmail(f)} title={lastEmail(f) ? FORM_EMAIL_HINT : undefined}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10 disabled:bg-transparent"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: lastEmail(f) ? 'not-allowed' : 'pointer', opacity: lastEmail(f) ? 0.35 : 1,
            display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <CappedText cap={caps?.placeholder}
          value={f.placeholder ?? ''} placeholder="Placeholder — Full name" onClick={stopE}
          onChange={(e) => setAt(i, 'placeholder', e.target.value)}
          className="h-auto" style={SONG_ROW_INPUT}
        />
        {/* A stock <Select>, unlike §9.1's layout dropdown: the objection there
            is that Radix's SelectItem wraps its children in ItemText, which
            would mirror a thumbnail into the closed trigger. Three words are
            exactly what it is for, and it keeps one select look in the panel. */}
        <Select value={f.kind ?? 'text'} onValueChange={(v) => setAt(i, 'kind', v)}>
          <SelectTrigger
            onClick={stopE} className="w-full h-auto"
            style={{ ...SONG_ROW_INPUT, paddingRight: '28px' }}
          ><SelectValue /></SelectTrigger>
          <SelectContent onClick={stopE}>
            {FORM_KINDS.map((o) => (
              <SelectItem key={o.v} value={o.v} disabled={lastEmail(f) && o.v !== 'email'}>{o.l}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {lastEmail(f) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{FORM_EMAIL_HINT}</p>
        )}
        {lastEmail(f) && !String(f.label ?? '').trim() && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{EMAIL_LABEL_HINT}</p>
        )}
        {!lastEmail(f) && blankRow(f, FORM_FIELD_KEYS) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_FIELD_HINT}</p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((f, i) => row(i, f || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add field</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>
        {list.length} of {max} · {design === 0 || design === 3 ? 'two' : 'one'} to a row
        {' '}on the published page{design === 0 ? ', one on a phone' : ''}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6g BookedField — the booking calendar's blocked dates.
 *
 * The sixth structured editor, and the first that is not a repeater (SetsField
 * above is the other, JP-066): a month of the artist's own to click. One row per blocked date is the
 * wrong shape for a June with eight of them, and a date typed into a row
 * cannot be read against the month it falls in — which is the whole
 * question being asked here.
 *
 * It pages the same CAL_SPAN window the *published* section does —
 * calStart(), so from today's month once `open` has passed (F20) — and
 * stops at both ends as the published arrows do, so every date a
 * visitor can pick is one it can block. That makes it the editor's one
 * reader of the clock, once per mount, as PublishedPage reads it; the
 * canvas still never does, so with a past `open` the panel pages months
 * the canvas's picture does not show. A day before today is drawn faded
 * and takes no click unless it is already blocked, which stays undoable.
 *
 * `value` is the array of ISO dates, rewritten whole and sorted — the
 * repeaters' rule — and an empty array is a real answer: absent and
 * emptied both mean nothing is blocked, because there is no seeded
 * booking to lose. Hence no max, no add affordance and no remove button:
 * every one of them is the same click again.
 * ------------------------------------------------------------------- */

const CAL_NAV_BTN = {
  width: '24px', height: '24px', flex: 'none', borderRadius: '7px',
  border: '1px solid #D8D5CC', background: '#FFFFFF', color: '#5B5850',
  cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
  justifyContent: 'center', padding: 0,
}

function BookedField({ value, open, onChange }) {
  const [mi, setMi] = useState(0)
  const [today] = useState(() => new Date().toISOString().slice(0, 10))
  const list = Array.isArray(value) ? value : []
  const start = calStart(open, today)

  const clampMo = (v) => Math.min(Math.max(v, 0), CAL_SPAN - 1)
  const at = clampMo(mi)
  const abs = start.m + at
  const y = start.y + Math.floor(abs / 12)
  const mo = ((abs % 12) + 12) % 12
  const { lead, length } = monthSpan(y, mo)

  const toggle = (iso) => onChange(
    list.includes(iso) ? list.filter((d) => d !== iso) : [...list, iso].sort(),
  )

  // The end's button is disabled, as the past-day cells are below.
  const arrow = (icon, dir) => {
    const end = dir < 0 ? at === 0 : at === CAL_SPAN - 1
    return (
      <button
        type="button" aria-label={dir < 0 ? 'Previous month' : 'Next month'}
        disabled={end}
        onClick={(e) => { stopE(e); setMi((v) => clampMo(v + dir)) }}
        className={end ? undefined : 'hover:border-foreground'}
        style={end ? { ...CAL_NAV_BTN, cursor: 'default', opacity: 0.4 } : CAL_NAV_BTN}
      >{icon}</button>
    )
  }

  const cells = [
    ...Array.from({ length: lead }, (_, i) => <span key={`b${i}`} />),
    ...Array.from({ length }, (_, i) => {
      const d = i + 1
      const iso = isoDate(y, mo, d)
      const off = list.includes(iso)
      // ISO dates compare as strings, sectionVm's `dead` test.
      const past = iso < today && !off
      return (
        <button
          key={iso} type="button" disabled={past}
          aria-pressed={off} aria-label={`${d} ${monthLabel(y, mo)}`}
          onClick={(e) => { stopE(e); toggle(iso) }}
          className={off || past ? undefined : 'hover:border-foreground'}
          style={{
            height: '25px', borderRadius: '7px', padding: 0,
            cursor: past ? 'default' : 'pointer', opacity: past ? 0.4 : 1,
            fontFamily: 'inherit', fontSize: '11px',
            fontWeight: off ? 700 : 500,
            border: `1px solid ${off ? '#1B1A17' : '#E9E7E0'}`,
            background: off ? '#1B1A17' : '#FFFFFF',
            color: off ? '#FFFFFF' : '#5B5850',
          }}
        >{d}</button>
      )
    }),
  ]

  // The month's own blocked count, not the list's: the artist is looking at one
  // month, and a total would not tell them whether this one is the eight.
  const here = list.filter((iso) => iso.startsWith(`${y}-${String(mo + 1).padStart(2, '0')}-`)).length

  return (
    <div onClick={stopE} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '9px',
      background: '#FCFBF8', display: 'flex', flexDirection: 'column', gap: '7px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
        {arrow(<ChevronLeft size={13} />, -1)}
        <span style={{ fontSize: '12px', fontWeight: 700, color: '#1B1A17' }}>{monthLabel(y, mo)}</span>
        {arrow(<ChevronRight size={13} />, 1)}
      </div>
      {/* The section's own short day names, so the panel's week starts where
          the published one does. */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '3px' }}>
        {CAL_DAYS.map((d) => (
          <span key={d} style={{
            fontSize: '9px', fontWeight: 700, color: '#98958A',
            textAlign: 'center', letterSpacing: '0.04em',
          }}>{d.slice(0, 1)}</span>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '3px' }}>{cells}</div>
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>
        {list.length} blocked · {here} in {monthLabel(y, mo)}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.6h QuotesField — the testimonials' reviews.
 *
 * The sixth repeater, after SongsField, TracksField, GigsField,
 * TiersField and FormFieldsField, and the seventh structured editor
 * counting BookedField above. Row shape is
 * { quote, who, role, when }.
 *
 * The second to replace a flattened key set rather than a textarea,
 * TiersField being the first: quote/who/role reached exactly one review
 * of a hardcoded three, the card's own date line was editable by
 * nothing at all, and no field could add a fourth review or drop one.
 *
 * Laid out like TiersField, whose primary field is also the short one:
 * the reviewer goes on the header line beside the ordinal, and the
 * quote — a sentence, not a label — takes the same TIER_AREA textarea a
 * package's blurb takes. Same house rules as the five above:
 * whole-array rewrite per keystroke, numbered rows, a round X, a dashed
 * add, an "n of max" footnote, no reordering — order is entry order,
 * and it is the order the published card pages through.
 * ------------------------------------------------------------------- */

const BLANK_QUOTE_HINT = 'Empty reviews aren’t shown.'

function QuotesField({ caps, value, max, onChange }) {
  const list = Array.isArray(value) ? value : []

  const setAt = (i, k, v) => onChange(list.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const add = () => onChange([...list, { quote: '', who: '', role: '', when: '' }])

  // The role and the date line share a line, as the gigs' city and time do:
  // both are short, and stacking them would push the add button below the fold
  // of the mobile edit sheet once there are three reviews. Top-aligned: the
  // date is uncapped at layouts 2-4, and a bare box stretched beside the
  // role's counter (SongsField's and GigsField's fix).
  const pair = (a, b) => (
    <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start' }}>{a}{b}</div>
  )

  const row = (i, r) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        {/* shadcn Input for its focus ring — see SongsField above. */}
        <CappedText cap={caps?.who}
          value={r.who ?? ''} placeholder="Reviewer" onClick={stopE}
          onChange={(e) => setAt(i, 'who', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove review ${i + 1}`}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      {/* Same 25px gutter and 29px right inset as SongsField, so the lower
          fields line up under the reviewer and clear the remove button. */}
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <CappedText area cap={caps?.quote}
          rows={3} value={r.quote ?? ''} placeholder="What they said" onClick={stopE}
          onChange={(e) => setAt(i, 'quote', e.target.value)}
          style={TIER_AREA}
        />
        {pair(
          <CappedText cap={caps?.role}
            key="role" value={r.role ?? ''} placeholder="Private host" onClick={stopE}
            onChange={(e) => setAt(i, 'role', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />,
          <CappedText cap={caps?.when}
            key="when" value={r.when ?? ''} placeholder="Reviewed 6 days ago" onClick={stopE}
            onChange={(e) => setAt(i, 'when', e.target.value)}
            className="h-auto" style={SONG_ROW_INPUT}
          />,
        )}
        {blankRow(r, QUOTE_KEYS) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_QUOTE_HINT}</p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((r, i) => row(i, r || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add review</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>
        {list.length} of {max} · one to a card on the published page
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------- *
 * §8.6i LinksField — the footer's sitemap.
 *
 * The seventh repeater, after SongsField, TracksField, GigsField,
 * TiersField, FormFieldsField and QuotesField, and the eighth
 * structured editor counting BookedField above. Row shape is
 * { label, to, url }.
 *
 * It replaces a constant rather than a flattened key set: FOOTER_LINKS
 * was two hardcoded columns of four strings, rendered as anchors on a
 * bare `#`, so nothing about the footer's navigation was the artist's
 * and none of it went anywhere on either surface.
 *
 * Laid out like FormFieldsField, the only other repeater with a per-row
 * <select>, and for the same reason: the target is what makes the row
 * more than a label. One thing here that no other repeater does — the
 * address box renders only on a row whose target is `link`. It is the
 * first row with two *kinds* of target, and an empty web-address box
 * standing under eight section rows is noise, not an affordance.
 *
 * Same house rules as the six above: whole-array rewrite per keystroke,
 * numbered rows, a round X, a dashed add, an "n of max" footnote, no
 * reordering — and here the order is load-bearing the way the enquiry
 * form's is, because sectionVm halves this list into the two columns.
 * ------------------------------------------------------------------- */

// Under a footer row's select, and above the header's nav select in Minimal,
// when the target is not on the page. The canvas still draws the label; the published page does not.
const LINK_GONE_HINT = 'Section not on the page — left off the published footer.'
const navGoneHint = (labels) =>
  `${labels.join(', ')}: section not on the page — left off the published nav.`
// JP-076 — above the calendar's Email address at layout 4, while Send Enquiry
// has no address to mail: the box still follows a form that is gone or holds
// none, or the artist emptied it. A typed address that isn't valid is left to
// UrlInput's own line.
const calNoMailHint = (following, hasForm) => `Send Enquiry needs an email address. ${
  !following ? 'Type one here.'
    : hasForm ? 'The Enquiry Form’s is empty or not valid — fix it there, or type one here.'
    : 'There’s no Enquiry Form on the page — type one here.'}`

const BLANK_LINK_HINT = 'Empty links aren’t shown.'

function LinksField({ caps, value, max, navSections = [], onChange }) {
  const list = Array.isArray(value) ? value : []
  // A section target the page does not carry. sectionVm resolves the same test,
  // and the published footer leaves the row out, so the editor says so here.
  const gone = (to) => !!to && to !== 'none' && to !== 'link' && !navSections.some((n) => n.cat === to)

  const setAt = (i, k, v) => onChange(list.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  // A new row points at nothing: the label is the artist's to write first, and
  // 'none' is a real value rather than the empty string Radix refuses.
  const add = () => onChange([...list, { label: '', to: 'none', url: '' }])

  const row = (i, r) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        <CappedText cap={caps?.label}
          value={r.label ?? ''} placeholder="Link — About" onClick={stopE}
          onChange={(e) => setAt(i, 'label', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove link ${i + 1}`}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {/* FOOTER_TARGETS is every category the page *can* carry, not the ones
            it does: a value naming no item blanks a Radix trigger, so a link to
            a section since deleted must still read as what it points at. The
            view-model resolves it against the page instead (§4.3a): the canvas
            keeps such a row, the published footer drops it, and the line under
            the select is how the artist finds out. */}
        <Select value={r.to ?? 'none'} onValueChange={(v) => setAt(i, 'to', v)}>
          <SelectTrigger
            onClick={stopE} className="w-full h-auto"
            style={{ ...SONG_ROW_INPUT, paddingRight: '28px' }}
          ><SelectValue /></SelectTrigger>
          <SelectContent onClick={stopE}>
            {FOOTER_TARGETS.map((o) => <SelectItem key={o.v} value={o.v}>{o.l}</SelectItem>)}
          </SelectContent>
        </Select>
        {gone(r.to) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>
            {LINK_GONE_HINT}
          </p>
        )}
        {r.to === 'link' && (
          <UrlInput
            value={r.url ?? ''} placeholder="instagram.com/kaimercer"
            onChange={(v) => setAt(i, 'url', v)}
            className="h-auto" style={SONG_ROW_INPUT}
          />
        )}
        {blankRow(r, LINK_KEYS) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_LINK_HINT}</p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((r, i) => row(i, r || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add link</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>
        {list.length} of {max} · two columns on the published page
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------- *
 * SocialsField — the footer's Social column (JP-189; Backline's layout 1).
 *
 * The twelfth repeater. Row shape is { label, url }: LinksField's row
 * without its target, since a social link only ever leaves the page. The
 * name is what prints; the address is optional, and the seed carries none.
 * ------------------------------------------------------------------- */
const BLANK_SOCIAL_HINT = 'Rows without a name aren’t shown.'

function SocialsField({ caps, value, max, onChange }) {
  const list = Array.isArray(value) ? value : []

  const setAt = (i, k, v) => onChange(list.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const removeAt = (i) => onChange(list.filter((_, j) => j !== i))
  const add = () => onChange([...list, { label: '', url: '' }])

  const row = (i, r) => (
    <div key={i} style={{
      border: '1px solid #E9E7E0', borderRadius: '10px', padding: '8px',
      display: 'flex', flexDirection: 'column', gap: '6px', background: '#FCFBF8',
    }}>
      <div style={{ ...ROW_HEAD }}>
        <span style={{
          width: '18px', flex: 'none', fontSize: '10px', fontWeight: 700, height: ROW_BOX_H, lineHeight: ROW_BOX_H,
          color: '#98958A', textAlign: 'center',
        }}>{i + 1}</span>
        <CappedText cap={caps?.label}
          value={r.label ?? ''} placeholder="Name — Instagram" onClick={stopE}
          onChange={(e) => setAt(i, 'label', e.target.value)}
          className="h-auto" style={{ ...SONG_ROW_INPUT, fontWeight: 600 }}
        />
        <button
          type="button" aria-label={`Remove social link ${i + 1}`}
          onClick={(e) => { stopE(e); removeAt(i) }}
          className="hover:bg-destructive/10"
          style={{
            width: '22px', height: '22px', flex: 'none', borderRadius: '999px', marginTop: ROW_X_TOP,
            border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#B3261E',
            cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', padding: 0,
          }}
        ><X size={11} /></button>
      </div>
      <div style={{ paddingLeft: '25px', paddingRight: '29px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <UrlInput
          value={r.url ?? ''} placeholder="instagram.com/kaimercer"
          onChange={(v) => setAt(i, 'url', v)}
          className="h-auto" style={SONG_ROW_INPUT}
        />
        {blankRow(r, SOCIAL_KEYS) && (
          <p style={{ margin: 0, fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{BLANK_SOCIAL_HINT}</p>
        )}
      </div>
    </div>
  )

  return (
    <div onClick={stopE} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((r, i) => row(i, r || {}))}
      {list.length < max && (
        <button
          type="button" onClick={(e) => { stopE(e); add() }}
          className="hover:border-foreground"
          style={{
            border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '9px',
            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '5px', fontFamily: 'inherit',
          }}
        >
          <Plus size={13} style={{ color: '#B9B6AA' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#5B5850' }}>Add social link</span>
        </button>
      )}
      <p style={{ margin: 0, fontSize: '10px', color: '#98958A' }}>{list.length} of {max}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §8.5 EditPanel — shared by the sidebar and the mobile edit sheet
 * ------------------------------------------------------------------ */

function EditPanel({ sec, vm, api, artistName, identity, tiers, email, themeIdx, navSections, sections = [], onFocusField, onBlurField }) {
  const locked = vm.locked

  // The panel has to resolve the seeded photos exactly as sectionVm does, or a
  // Retro section would show a photo on the canvas and an empty dropzone here.
  const themeName = THEMES[themeIdx].name
  const design = designOf(sec.cat, sec.arch, themeName)
  // Only the fields this design reads (fieldShown). A hidden field keeps its copy in `c` for the next layout.
  // The header's identity keys (`shared`) are listed where they are DRAWN: the header's panel while its
  // layout draws one, and every other section's panel whose layout prints it (`identityFieldsFor`). They
  // are still one value, the header's, so a hosted box reads and writes the header section.
  const headerSec = sections.find((s) => s.cat === 'header')
  const own = (FIELDS[sec.cat] ?? []).filter((f) => fieldShown(f, themeName, design) && (!f.shared || fieldReach(f, themeName, design)))
  const hosted = sec.cat !== 'header' && headerSec
    ? identityFieldsFor(sec.cat, themeName, design).map((f) => ({ ...f, hosted: true })) : []
  const fields = [...own, ...hosted]
  // photoValue / photoList are the canvas photo editor's too, so a click and the panel read one picture.
  const imgVal = (k) => photoValue(sec, k, themeName, design)
  const imgsVal = (k) => photoList(sec, k, themeName)
  // Same trap as the photos above: the panel has to resolve the seeded songs
  // exactly as sectionVm does, or the canvas would list twelve songs while the
  // repeater showed none.
  const songsVal = (k) => repeaterRows(sec, k, themeName)
  // Layout 3's set details (JP-066), through sectionVm's own resolver. The one
  // repeater that is an object, so `repeaterRows` keeps its own list of drawn sets
  // for the canvas and the panel keeps the object SetsField writes.
  const setsVal = () => repSetsOf(sec.c, themeName, design)
  // And the same again for the media player's tracks, whose seed is TRACKS
  // dressed in the Retro artwork and the demo audio. The first keystroke
  // materialises this whole array into `c.tracks`, photographs and sound files
  // included, so nothing the user could see — or hear — disappears the moment
  // they rename track one.
  const tracksVal = (k) => repeaterRows(sec, k, themeName)
  // And once more for the events map's gigs, whose seed needs no dressing —
  // gigsSeed() is already the row shape GigsField writes.
  const gigsVal = (k) => repeaterRows(sec, k, themeName)
  // And for the pricing packages, whose seed needs none either: TIERS carries
  // its tags as the comma string and its features as the newline one, which is
  // exactly what TiersField edits and what sectionVm splits — tiersSeed(), the
  // function sectionVm calls (TIERS_3 at layout 3, JP-070; TIERS_1 at Lime's,
  // Grunge's, Editorial's and Pop's layout 1, JP-089; TIERS_BACKLINE at Backline's,
  // JP-186), so the two resolve one list.
  const tiersVal = (k) => repeaterRows(sec, k, themeName)
  // And for the enquiry form's boxes, whose seed needs no dressing either:
  // FORM_FIELDS is written as the { label, placeholder, kind } row that
  // FormFieldsField edits and sectionVm reads — formFieldsSeed(), the function
  // sectionVm calls (FORM_FIELDS_4 at layout 4, JP-054; FORM_FIELDS_CARD at layouts
  // 2 and 3, JP-070; Backline's own at its layout 1, JP-192), so the two resolve one list.
  const formFieldsVal = (k) => repeaterRows(sec, k, themeName)
  // And for the testimonials' reviews: QUOTES is written as the
  // { quote, who, role, when } row QuotesField edits, so this is the gigs' and
  // the packages' one-liner rather than the tracks' dressing; quotesSeed() picks the
  // list, as sectionVm does.
  const quotesVal = (k) => repeaterRows(sec, k, themeName)
  // And for the footer's sitemap: FOOTER_LINKS is written as the
  // { label, to } row LinksField edits — a `url` only appears on a row the
  // artist points at a web address — so this is the gigs' one-liner again.
  const linksVal = (k) => repeaterRows(sec, k, themeName)
  // And the footer's Social column (JP-189): FOOTER_SOCIALS is the { label, url } row SocialsField edits.
  const socialsVal = (k) => repeaterRows(sec, k, themeName)
  // The booking calendar's two. `bookedVal` is the songs' rule with an empty
  // seed; `openVal` has to run sectionVm's whole expression rather than just
  // its default, because clearing a date input stores '' — which the canvas
  // parses to null and resolves back to CAL_OPEN. A panel that read the raw ''
  // would page BookedField from a month the calendar is not on.
  const bookedVal = (k) => (Array.isArray(sec.c[k]) ? sec.c[k] : CAL_BOOKED)
  const openVal = (k) => parseDate(sec.c[k] ?? CAL_OPEN) ?? parseDate(CAL_OPEN)
  // Layout 2's slots (JP-052): slotsSeed(), the rows sectionVm resolves,
  // so the first edit writes out the seed's offsets, not the canvas's dates
  // (JP-123). SlotsField dates them from `open` for its boxes, slotDate() as
  // sectionVm does off the clock.
  const slotsVal = (k) => repeaterRows(sec, k, themeName)
  // And the events map's layout-4 stat wall (JP-077): MAP_STATS_4 is written as
  // the { label, value, sub } row StatsField edits, the gigs' one-liner again.
  const statsVal = (k) => repeaterRows(sec, k, themeName)
  // And the enquiry form's layout-4 steps (JP-079): FORM_STEPS is written as
  // the { title, sub } row StepsField edits, the stats' one-liner again. Paperback's
  // layout-2 bio cards (`kinds`, KINDS_PAPERBACK) are the same row and the same call.
  const stepsVal = (k) => repeaterRows(sec, k, themeName)
  // And the videos (layouts 2 and 4): VIDEO_SEED is the { url, title, desc, art } row
  // VideosField edits, the same one-liner.
  const videosVal = (k) => repeaterRows(sec, k, themeName)

  // Minimal's labels that resolve to nothing on this page (§4.3a), for the hint
  // above the header's navigation select. Only a header reads it.
  const deadNav = sec.cat === 'header'
    ? minimalNav(navSections).filter((l) => !l.to).map((l) => l.label)
    : []

  const groupLabel = { fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#8B887D', marginBottom: '8px', display: 'block' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1 }}>
      <ScrollArea className="flex-1 min-h-0">
        <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <Label style={groupLabel}>Layout</Label>
            <LayoutPicker
              cat={sec.cat} arch={sec.arch} content={sec.c}
              secNo={eyebrowNo(sections, sections.findIndex((x) => x.id === sec.id), themeName)}
              themeIdx={themeIdx} artistName={artistName} identity={identity} tiers={tiers} email={email} navSections={navSections}
              onPick={(i) => api.setSection(sec.id, { arch: i })}
            />
          </div>

          <div>
            <Label style={groupLabel}>Content</Label>
            {fields.length === 0 ? (
              <p style={{ margin: 0, fontSize: '12px', color: '#98958A', lineHeight: 1.5 }}>
                This section has no editable content — its copy comes from the artist profile.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {fields.map((f) => {
                  // A hosted identity key lives on the header section, whatever panel lists it.
                  const src = f.hosted ? headerSec : sec
                  // A field's seed when its key is absent (fieldSeed, data.js):
                  // the computed ones mirror what sectionVm resolves, so panel
                  // and canvas never disagree.
                  const fallback = fieldSeed({ cat: src.cat, f, themeName, design: f.hosted ? headerSec.arch % (designCount('header', themeName) || 1) : design, c: src.c, artistName, email, seedImages: defaultImages(src.cat, themeName, inlineDesign(src, themeName)) })
                  const srcC = legacyContent(src.cat, src.c)
                  const val = srcC[f.k] !== undefined ? srcC[f.k] : fallback
                  const set = (v) => api.setContent(src.id, f.k, v)
                  // The field's character cap at this design (plans/char-limits.md);
                  // the header's shared keys take the tightest among the page's
                  // sections, since the others print them too. Title is the
                  // header's own: a section that prints the name tighter clamps
                  // its own copy (session 1, user call, 2026-10-13).
                  const cap = fieldCapOf(sec, f, sections, themeName, design)
                  const caps = colCaps(f, themeName, design)
                  // An identity key says where else the page prints it, off the same table that lists it.
                  const hint = f.shared ? identityHint(f, sec, sections, themeName) : f.hint && typeof f.hint === 'object' ? (f.hint[themeName] ?? f.hint['*']) : f.hint
                  const noMail = f.k === 'email' && sec.cat === 'calendar'
                    && !emailAddr(val) && !(String(val).trim() && emailProblem(val))
                  return (
                    <div
                      key={f.hosted ? `identity:${f.k}` : f.k}
                      // Focus walks the canvas to what this field prints (the
                      // builder's `onFocusField`); typing keeps its box on the
                      // new text. Blur only counts once focus leaves the field.
                      // A row of a list reports its own text, as typing does
                      // (JP-147): `val` is the whole comma string, which no
                      // element on the page holds.
                      onFocus={(e) => {
                        // The town and radius are not copy the page prints as typed.
                        if (f.type === 'place' || f.type === 'miles') return
                        // A track's artwork thumb is a photo slot of its own (`tracks:<row>`): it walks the canvas to that row's art.
                        const art = f.type === 'tracks' && e.target.getAttribute?.('aria-label')?.match(/^(?:Edit|Add) artwork for track (\d+)$/)
                        if (art) onFocusField?.(sec.id, { ...f, type: 'image', k: `${f.k}:${art[1] - 1}` }, null)
                        else onFocusField?.(sec.id, f, e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement ? e.target.value : val)
                      }}
                      onInput={(e) => { if (f.type !== 'place' && f.type !== 'miles') onFocusField?.(sec.id, f, e.target.value, true) }}
                      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) onBlurField?.() }}
                    >
                      <Label style={{ fontSize: '11px', fontWeight: 600, color: '#6B685E', display: 'block', marginBottom: hint ? '2px' : '5px' }}>{f.l}</Label>
                      {hint && (
                        <p style={{ margin: '0 0 6px', fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{hint}</p>
                      )}
                      {deadNav.length > 0 && f.k === 'navMode' && val === 'minimal' && (
                        <p style={{ margin: '0 0 6px', fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>{navGoneHint(deadNav)}</p>
                      )}
                      {noMail && (
                        <p style={{ margin: '0 0 6px', fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>
                          {calNoMailHint(sec.c.email === undefined, navSections.some((n) => n.cat === 'form'))}
                        </p>
                      )}
                      {f.type === 'videos' && !videoPlayable(sec) && (
                        <p style={{ margin: '0 0 6px', fontSize: '10px', color: '#98958A', lineHeight: 1.45 }}>
                          Not shown on the published page until a YouTube link is added.
                        </p>
                      )}
                      {f.type === 'image' ? (
                        <ImageField value={imgVal(f.k)} aspect={api.photoAspect(sec.id, f.k, f.aspect)} whole={keepsWhole(sec.cat, f.k)} onChange={(v) => set(v)} onToast={api.toast} />
                      ) : f.type === 'images' ? (
                        <ImagesField value={imgsVal(f.k)} max={f.max} aspect={api.photoAspect(sec.id, f.k, f.aspect)} onChange={(v) => set(v)} onToast={api.toast} />
                      ) : f.type === 'songs' ? (
                        <SongsField caps={caps} value={songsVal(f.k)} max={f.max} onChange={(v) => set(v)} />
                      ) : f.type === 'sets' ? (
                        // Takes the songs as a second value, BookedField's
                        // `open` rule: the sets are the songs' tags.
                        <SetsField caps={caps} value={setsVal()} songs={songsVal('songs')} onChange={(v) => set(v)} />
                      ) : f.type === 'tracks' ? (
                        <TracksField caps={caps} value={tracksVal(f.k)} max={f.max} aspect={api.photoAspect(sec.id, f.k, [1, 1])} onChange={(v) => set(v)} onToast={api.toast} />
                      ) : f.type === 'place' ? (
                        <PlaceField value={mapPlaceOf(sec.c)} onChange={(v) => set(v)} />
                      ) : f.type === 'miles' ? (
                        <MilesField value={mapMilesOf(sec.c)} onChange={(v) => set(v)} />
                      ) : f.type === 'gigs' ? (
                        <GigsField caps={caps} value={gigsVal(f.k)} max={f.max} design={design} weekday={themeName === 'Backline' && design === 1} sellOut={sellsOut(themeName, design)} themeName={themeName} onChange={(v) => set(v)} />
                      ) : f.type === 'tiers' ? (
                        <TiersField caps={caps} value={tiersVal(f.k)} max={f.max} onChange={(v) => set(v)} cols={tierCols(themeName, design)} />
                      ) : f.type === 'formFields' ? (
                        <FormFieldsField caps={caps} value={formFieldsVal(f.k)} max={f.max} design={design} onChange={(v) => set(v)} />
                      ) : f.type === 'quotes' ? (
                        <QuotesField caps={caps} value={quotesVal(f.k)} max={f.max} onChange={(v) => set(v)} />
                      ) : f.type === 'links' ? (
                        <LinksField caps={caps} value={linksVal(f.k)} max={f.max} navSections={navSections} onChange={(v) => set(v)} />
                      ) : f.type === 'socials' ? (
                        <SocialsField caps={caps} value={socialsVal(f.k)} max={f.max} onChange={(v) => set(v)} />
                      ) : f.type === 'slots' ? (
                        <SlotsField caps={caps} value={slotsVal(f.k)} max={f.max} open={openVal('open')} onChange={(v) => set(v)} />
                      ) : f.type === 'stats' ? (
                        <StatsField caps={caps} value={statsVal(f.k)} max={f.max} onChange={(v) => set(v)} />
                      ) : f.type === 'steps' ? (
                        <StepsField caps={caps} value={stepsVal(f.k)} max={f.max} onChange={(v) => set(v)} />
                      ) : f.type === 'kinds' ? (
                        <StepsField caps={caps} value={stepsVal(f.k)} max={f.max} words={KIND_WORDS} onChange={(v) => set(v)} />
                      ) : f.type === 'videos' ? (
                        <VideosField caps={caps} value={videosVal(f.k)} max={f.max} onChange={(v) => set(v)} cols={videoCols(themeName, design)}
                          channel={sec.c.channel} channelAuto={sec.c.channelAuto}
                          onChannel={(u) => { api.setContent(sec.id, 'channel', u); api.setContent(sec.id, 'channelAuto', u) }} />
                      ) : f.type === 'booked' ? (
                        // A rung that takes a second value, as SetsField's
                        // does and the way TracksField is the one that takes a
                        // toast: the month it opens on is the calendar's own
                        // opening date.
                        <BookedField value={bookedVal(f.k)} open={openVal('open')} onChange={(v) => set(v)} />
                      ) : f.type === 'date' ? (
                        // The platform picker, and its value is already the ISO
                        // string parseDate reads.
                        <Input
                          type="date" value={val} onClick={stopE}
                          onChange={(e) => set(e.target.value)}
                          style={FIELD_BOX}
                        />
                      ) : f.type === 'select' ? (
                        (() => {
                        // The badge offers only the states its artwork has: a stored
                        // "static" on a design with no ring to turn reads as Visible,
                        // and is never overwritten (header-nav ticket, 2026-11-11).
                        const opts = f.k === 'badgeMode' ? badgeOptsFor(themeName, design, sec.cat) : f.opts
                        const shown = opts.some((o) => o.v === val) ? val : val === 'hidden' ? 'hidden' : opts[0].v
                        // *Menu style*'s default is not the same as the same value stored: only a stored one reaches the menu
                        // button's list (`vm.navLinks`). Radix reports no change when the value shown is picked again, so
                        // picking it stores it here. The pointer-up of the click that opened the list lands on that item and
                        // arrives `defaultPrevented`.
                        const again = (o) => (f.k === 'navMode' && o.v === shown ? {
                          onPointerUp: (e) => { if (!e.defaultPrevented) set(o.v) },
                          onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') set(o.v) },
                        } : null)
                        return (
                          <Select value={shown} onValueChange={set}>
                            <SelectTrigger onClick={stopE} className="w-full h-auto" style={{ ...FIELD_BOX, paddingRight: '28px' }}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent onClick={stopE}>
                              {opts.map((o) => <SelectItem key={o.v} value={o.v} {...again(o)}>{o.l}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        )
                      })()

                      ) : f.k === 'title' && sec.cat === 'header' ? (
                        // Stored as typed, so a space mid-name survives the
                        // render; a stored blank (none the editor can make)
                        // shows the name the page prints.
                        <NameInput value={String(val).trim() ? val : artistName} onChange={set} style={FIELD_BOX} cap={cap} />
                      ) : f.type === 'url' ? (
                        <UrlInput value={val} onChange={set} style={FIELD_BOX} />
                      ) : f.type === 'email' ? (
                        <UrlInput value={val} onChange={set} style={FIELD_BOX} check={emailProblem} />
                      ) : f.rows ? (
                        <LineListField value={val} cap={cap} placeholder={f.rows.placeholder} addLabel={f.rows.add} onChange={set} />
                      ) : f.type === 'area' ? (
                        <CappedText
                          area cap={cap}
                          rows={3} value={val} onClick={stopE}
                          onChange={(e) => set(e.target.value)}
                          style={{ ...FIELD_BOX, resize: 'vertical', lineHeight: 1.45 }}
                        />
                      ) : (
                        <CappedText
                          cap={cap}
                          value={val} onClick={stopE}
                          onChange={(e) => set(e.target.value)}
                          style={FIELD_BOX}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </ScrollArea>

      <div style={{ padding: '12px', borderTop: '1px solid #E9E7E0', flex: 'none' }}>
        {locked ? (
          <p style={{ margin: 0, fontSize: '11px', color: '#98958A', lineHeight: 1.45, textAlign: 'center' }}>
            This section is required and can&rsquo;t be removed or reordered.
          </p>
        ) : (
          <button
            type="button"
            onClick={(e) => { stopE(e); api.del(sec.id) }}
            className="hover:bg-destructive/10"
            style={{
              width: '100%', border: '1px solid #EBC7C4', background: '#FFFFFF', color: '#B3261E',
              borderRadius: '9px', padding: '9px', fontSize: '12px', fontWeight: 600,
              textAlign: 'center', cursor: 'pointer',
            }}
          >Delete</button>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §9.1 LayoutPicker — the layout chooser, inline in the sidebar
 *
 * A dropdown rather than a stock <Select>: shadcn's SelectItem wraps every
 * child in Radix's ItemText, so a thumbnail inside an item would be mirrored
 * into the closed trigger. DropdownMenu leaves item content alone.
 *
 * Each row is a live, scaled render of the section as that layout would draw
 * it — the section's own content included, so the previews show the user's
 * copy and uploads rather than the demo defaults. The render is the row: it
 * runs the full width of the panel with the label underneath, because at
 * thumbnail size the layouts were indistinguishable from one another.
 *
 * Every category offers exactly its designs (§4.4), each row named.
 * ------------------------------------------------------------------ */

function LayoutPicker({ cat, arch, themeIdx, artistName, identity, tiers, email, navSections, content = {}, secNo, onPick }) {
  const [open, setOpen] = useState(false)
  const themeName = THEMES[themeIdx].name
  // A video is offered layouts 2 and 4 only (plans/video.md, call 1).
  const choices = layoutChoices(cat, themeName)
  // A stored `arch` past the picker's rows (a draft from when Testimonials
  // offered eight, or Pricing eight) renders as `arch % designCount`, so it is
  // shown as that row. A number the picker does offer is left alone.
  const cur = choices.includes(arch) ? arch : pageLayout(cat, arch, themeName)
  // §4.4b — every row is named (`layoutLabel`).
  const label = (i) => layoutLabel(cat, themeName, i)

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          type="button" onClick={stopE}
          className="hover:border-foreground"
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: '10px', border: '1px solid #E2DFD7', background: '#FFFFFF', borderRadius: '9px',
            padding: '10px 12px', cursor: 'pointer',
          }}
        >
          <span style={{ fontSize: '13px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {label(cur)}
          </span>
          <ChevronDown size={14} style={{ color: '#8B887D', flex: 'none' }} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start" sideOffset={6} onClick={stopE}
        className="p-[5px]"
        style={{
          // Wider than the 296px sidebar it drops out of — the content is portaled,
          // so it is free to overhang the canvas. The clamp is for the mobile edit
          // drawer, where the same picker sits in a full-width sheet.
          width: 'min(400px, calc(100vw - 24px))', maxHeight: 'min(560px, 70vh)', overflowY: 'auto',
          borderRadius: '10px', border: '1px solid #E2DFD7', boxShadow: '0 12px 28px rgba(20,18,12,.16)',
        }}
      >
        {choices.map((i) => {
          const isCur = i === cur
          return (
            <DropdownMenuItem
              key={i} onSelect={() => onPick(i)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '7px',
                padding: '6px', borderRadius: '8px', cursor: 'pointer',
                background: isCur ? '#F2F6FE' : undefined,
              }}
            >
              {/* ScaledPreview scales by clientWidth / 1180, so the preview track must
                  never size to its content. A 100%-width block inside a stretched
                  column item takes its width from the panel, which satisfies that.
                  The current row is marked with an inset outline rather than a border,
                  so the pane's width — and therefore the scale — is unchanged. */}
              <span style={{
                display: 'block', width: '100%', borderRadius: '6px', overflow: 'hidden',
                border: '1px solid #E2DFD7',
                outline: isCur ? '2px solid #2B6BE4' : undefined, outlineOffset: '-2px',
              }}>
                <ScaledPreview
                  autoMax={210} radius={6}
                  vm={sectionVm({
                    themeIdx, cat, arch: i, c: content,
                    artistName, identity, tiers, email, Z: SIZES.desktop, mob: false, navSections, secNo,
                  })}
                />
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ flex: 1, minWidth: 0, fontSize: '12px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {label(i)}
                </span>
                {isCur && <Check size={12} style={{ color: '#2B6BE4', flex: 'none' }} />}
              </span>
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* ------------------------------------------------------------------ *
 * §9.1 AddComposer — add a section without leaving the sidebar
 *
 * Category is a plain text Select; the layout below it is the same
 * LayoutPicker the edit panel uses.
 * ------------------------------------------------------------------ */

// header and footer never appear — they are mandatory and always present.
const ADDABLE = CATS.filter((c) => c.id !== 'header' && c.id !== 'footer')

const firstFreeCat = (present) =>
  (ADDABLE.find((c) => !present.includes(c.id)) ?? ADDABLE[0]).id

// The layout the composer opens a category on: the one it had when it was
// deleted, else layout 1 — except a video, which has no layout 1 and starts on
// the page's own layout if that is 2 or 4, else on 2 (plans/video.md, call 1).
const startArch = (cat, removed, pageD) =>
  removed[cat]?.arch ?? (cat === 'video' ? videoStartArch(pageD) : 0)

function AddComposer({ add, present, removed, pageD, themeIdx, artistName, identity, tiers, email, navSections, onChange, onAdd, onCancel }) {
  const groupLabel = { fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#8B887D', marginBottom: '8px', display: 'block' }
  const taken = present.includes(add.cat)
  // A category deleted earlier restores its content on add; Start fresh opts
  // out. A flag rather than a button that discards, so nothing is lost until
  // Add section is pressed.
  const restorable = !taken && !!removed[add.cat]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div>
        <Label style={groupLabel}>Section</Label>
        <Select value={add.cat} onValueChange={(cat) => onChange({ cat, arch: startArch(cat, removed, pageD), fresh: false })}>
          <SelectTrigger onClick={stopE} className="w-full h-auto" style={{ ...FIELD_BOX, paddingRight: '28px' }}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent onClick={stopE}>
            {ADDABLE.map((c) => {
              const added = present.includes(c.id)
              return (
                <SelectItem key={c.id} value={c.id} disabled={added}>
                  {added ? `${c.name} — added` : c.name}
                </SelectItem>
              )
            })}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label style={groupLabel}>Layout</Label>
        <LayoutPicker
          cat={add.cat} arch={add.arch}
          themeIdx={themeIdx} artistName={artistName} identity={identity} tiers={tiers} email={email} navSections={navSections}
          onPick={(i) => onChange({ ...add, arch: i })}
        />
      </div>

      {taken && (
        <p style={{ margin: 0, fontSize: '11px', color: '#98958A', lineHeight: 1.45 }}>
          This section is already on the page. Pick another to add.
        </p>
      )}

      {restorable && (
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '11px', color: '#5B5850', lineHeight: 1.45, cursor: 'pointer' }}>
          <input
            type="checkbox" checked={!!add.fresh} onClick={stopE}
            onChange={(e) => onChange({ ...add, fresh: e.target.checked })}
            style={{ margin: '2px 0 0', accentColor: '#1B1A17', cursor: 'pointer' }}
          />
          <span>
            <span style={{ fontWeight: 700 }}>Start fresh</span>
            <span style={{ display: 'block', color: '#98958A' }}>
              {add.fresh
                ? 'The content you removed is discarded when you add.'
                : 'Unticked, this section comes back with the content you removed.'}
            </span>
          </span>
        </label>
      )}

      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          type="button" onClick={(e) => { stopE(e); onCancel() }}
          className="hover:bg-accent"
          style={{
            flex: 'none', border: '1px solid #E2DFD7', background: '#FFFFFF', color: '#5B5850',
            borderRadius: '9px', padding: '9px 14px', fontSize: '12px', fontWeight: 600, cursor: 'pointer',
          }}
        >Cancel</button>
        <button
          type="button" aria-disabled={taken || undefined}
          onClick={(e) => { stopE(e); if (!taken) onAdd(add.cat, add.arch, add.fresh) }}
          className={taken ? '' : 'hover:bg-primary/90'}
          style={{
            flex: 1, border: 0, background: '#1B1A17', color: '#FFFFFF', opacity: taken ? 0.45 : 1,
            borderRadius: '9px', padding: '9px', fontSize: '12px', fontWeight: 700,
            cursor: taken ? 'default' : 'pointer',
          }}
        >Add section</button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * §6 Stage 1 — Template picker
 *
 * The app's first screen. One spotlight preview of the highlighted template,
 * its name above it and a filmstrip of every template below. Clicking the spotlight
 * builds the page and opens the editor on it — there is no longer a stage
 * between the two.
 * ------------------------------------------------------------------ */

// The nav links a header preview shows: the same derivation the editor uses,
// applied to the page the picker is about to build (§4.8), in the order that
// page takes when its header takes layout `i`.
const previewNav = (i) => navSectionsOf(pageOrder(i))

// Every frame in the picker uses one aspect: the desktop canvas against the
// tallest header render (Retro's photographic layout 1). A render that comes
// out shorter is centred in it.
const SPOT_ASPECT = `${parseInt(SIZES.desktop.canvasW, 10)} / ${SIZES.desktop.heroH}`

// …and what HeaderChoices frames its cards with until it has measured them.
const SPOT_MIN_H = SIZES.desktop.heroH

function TemplatePreview({ themeIdx, artistName }) {
  return (
    <ScaledPreview
      height="100%" center
      // Headliner's hero is 738 tall at the 1180 canvas (the frame's 900 x .82), taller than the 614 every picker frame is
      // cut to, so its card would crop the bar and the name's foot: it alone is scaled to fit (user call, 2026-11-23). Backline's is
      // 799.74 (975.30 x .82), the same cause, and the same answer (user call, 2026-11-24: "Fit, Backline only").
      // Midcentury's is 738 too (the frame's 900 x .82, section 1).
      fit={THEMES[themeIdx].name === 'Headliner' || THEMES[themeIdx].name === 'Backline' || THEMES[themeIdx].name === 'Midcentury'}
      vm={sectionVm({
        themeIdx, cat: 'header', arch: 0, c: {}, artistName,
        Z: SIZES.desktop, mob: false, navSections: previewNav(0),
      })}
    />
  )
}

function TemplateStage({ artistName, spotIdx, onPick }) {
  // Coming back from the editor re-spotlights the theme it was using.
  const [spot, setSpot] = useState(spotIdx)

  return (
    <div className="dark" style={{
      minHeight: '100dvh', background: '#131311', color: '#F4F2EC', fontFamily: "'Archivo', sans-serif",
      padding: 'clamp(24px,5vw,40px) 20px', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ width: '100%', maxWidth: '1100px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h1 style={{ margin: 0, fontWeight: 800, fontSize: 'clamp(19px,4vw,24px)', textAlign: 'center' }}>
          {THEMES[spot].name}
        </h1>

        {/* The spotlight. */}
        <div style={{
          position: 'relative', borderRadius: '16px', overflow: 'hidden',
          border: '1px solid #2B2B27', aspectRatio: SPOT_ASPECT,
        }}>
          <TemplatePreview themeIdx={spot} artistName={artistName} />

          {/* The whole frame is the target. It carries no visible affordance of
              its own, so the caption under the filmstrip says what it does. */}
          <button
            type="button"
            onClick={() => onPick(spot)}
            aria-label={`Open the editor with the ${THEMES[spot].name} template`}
            style={{
              position: 'absolute', inset: 0, background: 'none', border: 0,
              padding: 0, cursor: 'pointer',
            }}
          />
        </div>

        {/* Filmstrip — picking one re-spotlights it. */}
        <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
          {THEMES.map((t, i) => (
            <button
              key={t.name} type="button"
              onClick={() => setSpot(i)}
              aria-label={t.name} aria-pressed={i === spot}
              style={{
                flex: '0 0 auto', width: '168px', borderRadius: '10px', overflow: 'hidden',
                padding: 0, cursor: 'pointer', background: 'none', aspectRatio: SPOT_ASPECT,
                border: `2px solid ${i === spot ? '#F4F2EC' : 'transparent'}`,
                opacity: i === spot ? 1 : 0.5,
                transition: 'opacity .2s, border-color .2s',
              }}
            >
              <TemplatePreview themeIdx={i} artistName={artistName} />
            </button>
          ))}
        </div>

        <p style={{ margin: 0, textAlign: 'center', fontSize: '13px', color: '#8E8B81' }}>
          Pick a template to open it in the editor.
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * ThemePicker — the top bar's theme switcher
 *
 * LayoutPicker's construction, and a DropdownMenu for LayoutPicker's reason:
 * a stock <Select> would mirror the thumbnail into the closed trigger. The
 * thumbnails are the template stage's own (`TemplatePreview`), so a theme
 * looks here the way it did where it was first picked — its default header,
 * not the user's page.
 * ------------------------------------------------------------------ */

function ThemePicker({ themeIdx, artistName, onPick }) {
  const [open, setOpen] = useState(false)
  const cur = THEMES[themeIdx]
  const [bg, ac] = cur.palette

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          type="button" onClick={stopE} aria-label={`Theme: ${cur.name}`}
          className="hover:border-foreground"
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            border: '1px solid #E2DFD7', background: '#FFFFFF', borderRadius: '9px',
            padding: '6px 10px', cursor: 'pointer',
          }}
        >
          <span style={{
            width: '18px', height: '18px', borderRadius: '999px', flex: 'none',
            background: `linear-gradient(135deg, ${bg} 50%, ${ac} 50%)`,
            boxShadow: '0 0 0 1px rgba(0,0,0,.12)',
          }} />
          <span style={{ fontSize: '13px', fontWeight: 600 }}>{cur.name}</span>
          <ChevronDown size={14} style={{ color: '#8B887D', flex: 'none' }} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start" sideOffset={6} onClick={stopE}
        className="p-[5px]"
        style={{
          width: 'min(560px, calc(100vw - 24px))', maxHeight: 'min(640px, 80vh)', overflowY: 'auto',
          display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '4px',
          borderRadius: '10px', border: '1px solid #E2DFD7', boxShadow: '0 12px 28px rgba(20,18,12,.16)',
        }}
      >
        {THEMES.map((t, i) => {
          const isCur = i === themeIdx
          return (
            <DropdownMenuItem
              key={t.name} textValue={t.name} onSelect={() => onPick(i)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: '7px',
                padding: '6px', borderRadius: '8px', cursor: 'pointer', minWidth: 0,
                background: isCur ? '#F2F6FE' : undefined,
              }}
            >
              {/* LayoutPicker's rule: the current one is an inset outline, not a
                  border, so the frame's width — and ScaledPreview's scale — holds. */}
              <span style={{
                display: 'block', width: '100%', aspectRatio: SPOT_ASPECT,
                borderRadius: '6px', overflow: 'hidden', border: '1px solid #E2DFD7',
                outline: isCur ? '2px solid #2B6BE4' : undefined, outlineOffset: '-2px',
              }}>
                <TemplatePreview themeIdx={i} artistName={artistName} />
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '1px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600 }}>{t.name}</span>
                  <span style={{ fontSize: '11px', color: '#8B887D', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {t.sub}
                  </span>
                </span>
                {isCur && <Check size={12} style={{ color: '#2B6BE4', flex: 'none' }} />}
              </span>
            </DropdownMenuItem>
          )
        })}
        {/* `arch` lives on the section, not the theme, so a switch loses nothing.
            A plain paragraph, not an item: it is nothing to pick. */}
        <p style={{
          gridColumn: '1 / -1', margin: '2px 0 0', padding: '6px 6px 4px',
          borderTop: '1px solid #E2DFD7', fontSize: '11px', color: '#8B887D',
        }}>
          Your layouts and content are kept when you switch.
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* ------------------------------------------------------------------ *
 * §6 The header layout picker
 *
 * The grid the setup modal (§6.2) is built around: the template's header
 * designs, up to four — `setupHeaderCount()`, since only layouts 1–4 are
 * a whole page — so four for Retro, Lime, Grunge and Editorial and three
 * for Pop (§4.4). Three up on a desktop, two around 720px, one below
 * ~560.
 *
 * The cards share one frame so the set reads as a set and the labels sit
 * on one line. The frame has to be measured: Retro's tallest layouts run
 * well past its full-bleed hero, and a frame guessed from either end
 * would crop the tall layouts or strand the short ones. It takes the
 * *median* height rather than the tallest — sizing to the tallest would
 * leave the others in a third of a card's worth of empty background —
 * and `fit` shrinks whatever overruns it instead of cropping.
 * ------------------------------------------------------------------ */

function HeaderChoices({ themeIdx, artistName, sel, onSelect }) {
  const T = THEMES[themeIdx]
  const n = setupHeaderCount(T.name)

  // Hover and keyboard focus share one index, so a focused card is lit the
  // same way a hovered one is.
  const [hot, setHot] = useState(-1)

  const [nat, setNat] = useState({})
  const noteNat = useCallback((i, h) => setNat((m) => (m[i] === h ? m : { ...m, [i]: h })), [])
  const heights = Object.values(nat).sort((a, b) => a - b)
  const frame = `1180 / ${heights.length ? heights[heights.length >> 1] : SPOT_MIN_H}`

  const idle = '#E2DFD7'
  const live = '#2B6BE4'

  const enter = (i) => setHot(i)
  const leave = () => setHot(-1)

  return (
    <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))' }}>
      {Array.from({ length: n }, (_, i) => {
        const on = i === sel
        const [name, what] = headerLayout(T.name, i)
        return (
          <button
            key={i} type="button"
            onClick={(e) => { stopE(e); onSelect(i) }}
            aria-pressed={on}
            onMouseEnter={() => enter(i)} onMouseLeave={leave}
            onFocus={() => enter(i)} onBlur={leave}
            style={{
              display: 'flex', flexDirection: 'column', gap: '9px',
              padding: 0, background: 'none', border: 0, cursor: 'pointer', textAlign: 'left',
              fontFamily: 'inherit', color: 'inherit',
            }}
          >
            {/* ScaledPreview scales by clientWidth / 1180, so the pane takes its
                width from the track and the border stays 2px in every state —
                only its colour changes, and the ring is an inset outline. */}
            <span style={{
              display: 'block', width: '100%', aspectRatio: frame,
              borderRadius: '10px', overflow: 'hidden',
              border: `2px solid ${on || i === hot ? live : idle}`,
              outline: on ? `2px solid ${live}` : undefined, outlineOffset: '-5px',
              boxShadow: on ? '0 0 0 3px rgba(43,107,228,.16)' : undefined,
              transition: 'border-color .2s, box-shadow .2s',
            }}>
              <ScaledPreview
                height="100%" fit radius={8}
                onNatural={(h) => noteNat(i, h)}
                vm={sectionVm({
                  themeIdx, cat: 'header', arch: i, c: {}, artistName,
                  Z: SIZES.desktop, mob: false, navSections: previewNav(i),
                })}
              />
            </span>
            {/* The label is the button's accessible name: ScaledPreview's render
                is inert and aria-hidden, so nothing else in here has one. */}
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{
                  display: 'block', fontSize: '12px', fontWeight: on ? 800 : 700,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>{name}</span>
                <span style={{ display: 'block', fontSize: '11px', color: '#98958A' }}>{what}</span>
              </span>
              {on && <Check size={13} style={{ flex: 'none', color: '#2B6BE4' }} />}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Publish — not in SPEC.md; see README "Deviations from SPEC.md" item 6.
 *
 * The demo has no backend and never will, so "published" is a second
 * browser tab rather than a URL. Two things about that tab matter:
 *
 * 1. It is a *live React root*, not a snapshot of the canvas DOM. It has
 *    to be. EncoreSection carries no media queries — its breakpoints are
 *    the `narrow`/`mob` booleans and the fixed px of SIZES, baked into
 *    the view-model — so serialised HTML would be frozen at whatever
 *    width the editor happened to be showing. Rendering live means the
 *    published page picks its own Z from its own window width — and,
 *    past the canvas that frame was drawn at, folds the surplus into the
 *    gutters so the content column holds its measure while the sections
 *    still paint the full window. It also leaves the door open for the
 *    sections to become interactive (see `live` in sectionVm, which
 *    Repertoire and the header's navigation now read).
 * 2. Its document is built by DOM mutation, never document.write().
 *    write() implies document.open(), which rewrites the popup's URL to
 *    the opener's — the tab would then claim to be the builder, and
 *    reloading it would load the builder. about:blank is the honest URL.
 *
 * The cost is that the tab is a child of the editor: reload or close the
 * editor and it stops updating. That is §12.1's "no persistence" reaching
 * one tab further, not a new limit.
 * ------------------------------------------------------------------ */

// The first scroll port round a node: Preview's scroller, or null for the published tab, where the window scrolls.
function scrollPortOf(el) {
  const doc = el.ownerDocument
  for (let p = el.parentElement; p && p !== doc.body && p !== doc.documentElement; p = p.parentElement) {
    if (/auto|scroll/.test(doc.defaultView.getComputedStyle(p).overflowY)) return p
  }
  return null
}

// The air a sticky box keeps under the pinned bar, in its px.
const PIN_GAP = 12

// The page-level bar that stays at the top once the hero's has left the screen (plans/sticky-nav.md, phase 4). A sticky box
// of no height holds `StuckBar` over the page; an observer on the header's sentinel says when it shows. The state is here so
// that a scroll never rebuilds the page's view-models. Hidden, it is `visibility: hidden` and `inert`. Everything it asks of
// a window it asks of its own node's, which in the published tab is not the builder's.
function PinnedNav({ s, zoom = 1 }) {
  const ref = useRef(null)
  const triggerRef = useRef(null)
  const [shown, setShown] = useState(false)
  const [open, setOpen] = useState(false)
  const [maxH, setMaxH] = useState()

  // What the page must stay clear of: the bar's height, with `scroll-padding-top` on the scroll port (the published tab's
  // <html>, Preview's scroller) so a link or `scrollIntoView` lands under it, and `--pin-top` on the wrapper for the sticky
  // boxes. Measured while the bar is hidden too, since a jump from the top begins before it shows. The height is the
  // bar's own box (its entrance slide moves it, not its size), in the port's px: a scaled Preview frame draws them smaller,
  // and the sticky boxes sit under the desktop zoom as well.
  useLayoutEffect(() => {
    const el = ref.current
    const bar = el.firstElementChild
    const view = el.ownerDocument.defaultView
    const port = scrollPortOf(el)
    const root = port ?? el.ownerDocument.documentElement
    const wrap = el.parentElement
    const measure = () => {
      const scale = port ? port.getBoundingClientRect().width / port.offsetWidth || 1 : 1
      const h = bar.getBoundingClientRect().height / scale
      root.style.scrollPaddingTop = `${h.toFixed(2)}px`
      wrap.style.setProperty('--pin-top', `${((h + PIN_GAP) / zoom).toFixed(2)}px`)
      // The bar's own controls cancel that padding (`index.css`): they sit inside it and never leave, so focusing one
      // would scroll the page to get it out (JP-252).
      wrap.style.setProperty('--pin-h', `${(h / zoom).toFixed(2)}px`)
    }
    measure()
    const ro = new view.ResizeObserver(measure)
    ro.observe(bar)
    view.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      view.removeEventListener('resize', measure)
      root.style.scrollPaddingTop = ''
      wrap.style.removeProperty('--pin-top')
      wrap.style.removeProperty('--pin-h')
    }
    // The bar's size changes by itself (the fit, a font arriving, a menu) and the observer hears it; a new width, device or
    // layout is a new `s` or `zoom`, and a theme or layout change can stand another face under the same bar node.
  }, [s, zoom])

  useEffect(() => {
    const el = ref.current
    const mark = el.parentElement.querySelector('[data-pin-sentinel]')
    if (!mark) return undefined
    const io = new el.ownerDocument.defaultView.IntersectionObserver(([entry]) => {
      setShown(!entry.isIntersecting)
      if (entry.isIntersecting) setOpen(false)
    })
    io.observe(mark)
    return () => io.disconnect()
    // `s` is new each time the page is rendered, and a republish can stand a new sentinel (a theme change moves Retro's
    // layouts 5 and 6 to another header tree). The bar's own state changes leave it as it was.
  }, [s])

  // The drop-down ends 12 short of the screen's foot and scrolls inside that. Its own px are not the screen's under the
  // desktop zoom or a scaled Preview frame, so the room is divided by its drawn scale.
  useLayoutEffect(() => {
    if (!open) return undefined
    const el = ref.current
    const view = el.ownerDocument.defaultView
    const measure = () => {
      const list = el.querySelector('#encore-pin-menu')
      if (!list) return
      const r = list.getBoundingClientRect()
      const floor = scrollPortOf(el)?.getBoundingClientRect().bottom ?? el.ownerDocument.documentElement.clientHeight
      setMaxH(Math.max(120, Math.floor((floor - r.top) / (r.width / list.offsetWidth) - 12)))
    }
    measure()
    view.addEventListener('resize', measure)
    return () => view.removeEventListener('resize', measure)
  }, [open])

  const menu = {
    open,
    toggle: () => setOpen((o) => !o),
    // `back` is Escape: focus returns to the button, which stays on screen.
    close: (back) => { setOpen(false); if (back) triggerRef.current?.focus() },
    triggerRef,
  }
  return (
    <div ref={ref} data-pin="" style={{ position: 'sticky', top: 0, height: 0, zIndex: 50 }}>
      <div className={shown ? 'pin-in' : undefined} inert={!shown} style={{
        position: 'absolute', top: 0, left: 0, right: 0, pointerEvents: 'none', visibility: shown ? undefined : 'hidden',
      }}>
        <StuckBar s={s} menu={menu} maxH={maxH} />
      </div>
    </div>
  )
}

// Everything the page needs and nothing the editor adds. Deliberately not
// makeVm(), which layers on selection, hover, dim and the header's hover
// preview — none of which a published site has.
function PublishedPage({ themeIdx, sections: all, artistName, win, frameW }) {
  // A video section with nothing to play is not on the page (JP-162): dropped
  // here, before any neighbour is named, so `above` / `below` and the rows see
  // the array that is drawn.
  const sections = all.filter((sec) => sec.cat !== 'video' || videoPlayable(sec))
  // documentElement.clientWidth, not innerWidth: on a classic-scrollbar OS the
  // latter counts the scrollbar, which would overshoot the surplus below and
  // leave the column a scrollbar's width narrower than the editor's.
  //
  // `frameW` is the Preview overlay's width, handed down because that page is
  // not the window: a 390 frame in a 1440 window must lay out at 390.
  const measure = () => win.document.documentElement.clientWidth
  const [measured, setW] = useState(() => (frameW == null ? measure() : 0))
  const w = frameW ?? measured
  // Today, in UTC like every other date sum here, read once when the tab's
  // root mounts — one of the builder's two clock reads, BookedField's being the
  // other; the canvas makes none. A republish re-renders
  // the same root, so a tab left open past midnight keeps the day it opened on.
  const [today] = useState(() => new Date().toISOString().slice(0, 10))
  // A YouTube embed needs this document to have a web origin (sectionVm's
  // `embeds`): published.html over http(s), or an http(s) builder's Preview.
  const embeds = /^https?:$/.test(win.location.protocol)

  useEffect(() => {
    if (frameW != null) return undefined
    // Re-measure once: the first read happens before there is any content, so
    // before the vertical scrollbar exists, and would otherwise leave the
    // column a scrollbar's width narrow until the window was next resized.
    setW(measure())
    const onResize = () => setW(measure())
    win.addEventListener('resize', onResize)
    return () => win.removeEventListener('resize', onResize)
  }, [win, frameW])

  // The Figma frames are 390 / 768 / 1440, and the page picks its own.
  const key = w < 768 ? 'mobile' : w < 1180 ? 'tablet' : 'desktop'
  const base = SIZES[key]

  // Past the canvas its frame was drawn at, the desktop page scales up to the
  // frame it was drawn from (JP-038, reopened; user call, 2026-09-23): the
  // canvas is the 1440 frame at 0.82, so between 1180 and 1440 the whole page
  // is zoomed by `k` — type, gutter and column alike — and a 1440 window shows
  // the frame at 1:1. Only past 1440 does the design stop growing: that
  // surplus is split into the gutters, so the content column keeps the frame's
  // measure and each section's own background carries the page out to the
  // window edges as a full-bleed band. Tablet and mobile never zoom.
  //
  // The page is laid out at `w / k` and drawn `k` times larger, so every
  // section keeps the 1180 geometry the canvas has. Doing the surplus through
  // `padX` rather than with a centred wrapper element is what keeps it short:
  // `padX` is also what bleedTo() and TornEdge offset against, so the torn
  // edges, the checker ribbons and the form's grain follow the gutter out to
  // the true section edge for free.
  //
  // `surplus` is carried separately for HeaderV0, the one composition that sits
  // outside the root's padding and has to apply the gutter itself.
  const canvasW = parseInt(base.canvasW, 10)
  const k = key === 'desktop' ? Math.min(w, 1440) / canvasW : 1
  const surplus = Math.max(0, Math.round((w / k - canvasW) / 2))
  const padX = `${parseFloat(base.padX) + surplus}px`
  const Z = {
    ...base, surplus: `${surplus}px`,
    padX, pad: `${base.padY} ${padX}`,
    // canvasW is still dropped for '100%': the section fills the window and the
    // gutter, not a cap, is what holds the column.
    canvasW: '100%',
  }

  // §4.8, as the editor derives it at the same names.
  const navSections = navSectionsOf(sections.map((s) => s.cat))
  const identity = headerIdentity(sections)
  const T = THEMES[themeIdx]
  const tiers = pageTiers(sections, T.name)
  const email = pageEmail(sections)

  const rows = pageRows(sections, T.name, key === 'desktop')
  const inColumns = columnSides(rows)
  const over = drawnAbove(rows)

  const vms = sections.map((sec, i) => sectionVm({
    themeIdx, cat: sec.cat, arch: sec.arch, c: sec.c,
    artistName, identity, tiers, email, Z, mob: key === 'mobile', live: true, embeds, navSections,
    column: inColumns.get(i), realMap: true, today, page: pageDesignOf(sections, T.name),
    above: sections[over[i]]?.cat, aboveArch: sections[over[i]]?.arch, below: sections[i + 1]?.cat, belowArch: sections[i + 1]?.arch, secNo: eyebrowNo(sections, i, T.name),
    // a phone narrower than the 390 frame (plans/header-fit.md)
    pageW: key !== 'desktop' && w < canvasW ? w : undefined,
  }))
  const look = rowLook(T, Z, rowRisen(rows, vms))
  const page = arrangeRows(rows, { ...look, stickTop: look.lift ? `calc(var(--pin-top, 0px) - ${look.lift})` : 'var(--pin-top, 0px)' }, sections.map((sec, i) => (
    <EncoreSection key={sec.id} s={vms[i]} />
  )))
  // The wrapper stands at every width: it is what the pinned bar sticks within. Its key remounts the page where the zoom
  // starts or stops, as the wrapper's coming and going did: a section restyled in place across that edge can keep a stale
  // longhand (the calendar's layout-4 wizard did).
  const head = sections.findIndex((sec) => sec.cat === 'header')
  return (
    <div key={k === 1 ? 'flat' : 'zoomed'} style={{ zoom: k === 1 ? undefined : k }}>
      {head >= 0 && <PinnedNav s={vms[head]} zoom={k} />}
      {page}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Preview — the published page, live, inside the editor.
 *
 * `PublishedPage` again, not a second renderer: it is the one thing that
 * builds every section live, so what a visitor can do (the gallery's viewer,
 * the filters, the calendar, the nav's scroll) is exactly what Preview shows.
 * It mounts in a fixed overlay over the editor, which stays mounted and goes
 * `inert` — selection, panel and canvas scroll are all there on Exit — and it
 * is told its width (`frameW`) rather than measuring a window it is not: the
 * overlay's own scroller on desktop, 768 / 390 inside a bezel for the narrow
 * frames, the scroller's width on a phone.
 *
 * Two details are load-bearing. The scroller is what every sticky box sticks
 * to, as the window is for the published tab. And the wrapper round it carries
 * a `transform`, which makes it the containing block of the gallery's layout-3
 * viewer, a `position: fixed` box: without it the viewer would cover the
 * window, bar included. The transform is on the wrapper, not the scroller,
 * since a fixed box inside a scrolling containing block scrolls with it.
 * ------------------------------------------------------------------ */

const PREVIEW_FRAME = { tablet: 768, mobile: 390 }
// The screen's height: a portrait iPad and a phone. Drawn at that size, shrunk to fit the window.
const PREVIEW_FRAME_H = { tablet: 1024, mobile: 844 }
const PREVIEW_DEVICES = [['desktop', 'Desktop'], ['tablet', 'Tablet'], ['mobile', 'Mobile']]
let previewHinted = false

function PreviewOverlay({
  themeIdx, sections, artistName, device, tabletCap, isMobile, focusCat, onDevice, onExit, onPublish,
}) {
  const T = THEMES[themeIdx]
  const scrollRef = useRef(null)
  const exitRef = useRef(null)
  const framed = !isMobile && device !== 'desktop'
  // The scroller's width, remembered with the shape it was measured in, so the
  // switch between a frame and the full window never lays out at the old one.
  const [meas, setMeas] = useState({ w: 0, framed })
  const sw = meas.framed === framed ? meas.w : 0
  const frameW = framed ? PREVIEW_FRAME[device] : sw
  // The room the page has under the bar, and the scale that fits the frame in it.
  const areaRef = useRef(null)
  const [area, setArea] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = areaRef.current
    const read = () => setArea({ w: el.clientWidth, h: el.clientHeight })
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const outerW = framed ? PREVIEW_FRAME[device] + 20 : 0
  const outerH = framed ? PREVIEW_FRAME_H[device] + 20 : 0
  const scale = framed && area.h > 0
    ? Math.max(0.3, Math.min(1, (area.h - 32) / outerH, (area.w - 32) / outerW)) : 1
  const scaleRef = useRef(1)
  scaleRef.current = scale

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return undefined
    const read = () => setMeas({ w: el.clientWidth, framed })
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [framed])

  useEffect(() => { exitRef.current?.focus() }, [])

  // On the window, not the overlay: closing the gallery's viewer unmounts the
  // node that held focus, which leaves it on <body>, outside the overlay. The
  // viewer stops its own Escape, so this one only sees the keys it did not use.
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onExit() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onExit])

  // Open on the section that was being edited, and again after a device switch
  // (the page is a new tree then).
  const seated = useRef(null)
  useEffect(() => {
    if (!frameW || !area.h || seated.current === device) return
    seated.current = device
    const sc = scrollRef.current
    const el = focusCat && sc?.querySelector(`#${CSS.escape(focusCat)}`)
    // The frame may be drawn smaller than it is: distances come back scaled. The section's top stands under the pinned bar
    // (`PinnedNav` has set the scroller's `scroll-padding-top` by now), as a link to it would leave it.
    if (el) {
      const bar = parseFloat(sc.style.scrollPaddingTop) || 0
      sc.scrollTop += (el.getBoundingClientRect().top - sc.getBoundingClientRect().top) / scaleRef.current - bar
    }
  }, [frameW, area.h, device, focusCat])

  const bar = isMobile ? '52px' : '56px'
  const ground = framed ? '#D6D2C6' : pageGroundOf(T)
  const page = frameW > 0 && (
    <PublishedPage themeIdx={themeIdx} sections={sections} artistName={artistName} win={window} frameW={frameW} />
  )

  return (
    <div
      role="dialog" aria-modal="true" aria-label="Preview"
      onClick={(e) => scrollToFragment(e, window)}
      style={{
        position: 'fixed', inset: 0, zIndex: 60, display: 'flex', flexDirection: 'column',
        background: ground, fontFamily: "'Archivo', sans-serif",
      }}
    >
      <div style={{
        height: bar, flex: 'none', boxSizing: 'border-box', padding: isMobile ? '0 12px' : '0 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px',
        background: '#1B1A17', color: '#FFFFFF',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
          <button ref={exitRef} type="button" onClick={onExit}
            className="hover:bg-white/10"
            style={{
              height: '36px', display: 'flex', alignItems: 'center', gap: '8px', padding: '0 14px 0 11px',
              border: '1px solid rgba(255,255,255,.35)', borderRadius: '10px', background: 'transparent',
              color: '#FFFFFF', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', flex: 'none',
            }}
          ><X size={15} />{isMobile ? 'Exit' : 'Exit preview'}</button>
          {!isMobile && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'rgba(255,255,255,.78)', whiteSpace: 'nowrap' }}>
              <Eye size={15} />
              <span><strong style={{ fontWeight: 600, color: '#FFFFFF' }}>Previewing</strong> · nothing is published</span>
            </span>
          )}
        </div>

        {!isMobile && (
          <div role="group" aria-label="Device" style={{ display: 'flex', gap: '3px', padding: '3px', background: 'rgba(255,255,255,.12)', borderRadius: '11px' }}>
            {PREVIEW_DEVICES.map(([v, l]) => {
              const off = tabletCap && v === 'desktop'
              const on = device === v
              return (
                <button
                  key={v} type="button" aria-pressed={on} disabled={off}
                  title={off ? 'Widen the window past 1180px to preview desktop' : undefined}
                  onClick={() => onDevice(v)}
                  style={{
                    border: 0, borderRadius: '8px', padding: '6px 15px', fontFamily: 'inherit', fontSize: '13px',
                    fontWeight: on ? 600 : 500, cursor: off ? 'not-allowed' : 'pointer',
                    background: on ? '#FFFFFF' : 'transparent',
                    color: on ? '#1B1A17' : off ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.78)',
                  }}
                >{l}</button>
              )
            })}
          </div>
        )}

        <button type="button" onClick={onPublish}
          className="hover:bg-white/90"
          style={{
            height: '36px', border: 0, borderRadius: '10px', padding: '0 22px', background: '#FFFFFF',
            color: '#1B1A17', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', flex: 'none',
          }}
        >Publish</button>
      </div>

      <div ref={areaRef} style={{
        flex: 1, minHeight: 0, position: 'relative', transform: 'translateZ(0)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {framed ? (
          <div style={{ width: `${outerW * scale}px`, height: `${outerH * scale}px`, flex: 'none' }}>
            <div style={{
              width: `${outerW}px`, height: `${outerH}px`, boxSizing: 'border-box',
              border: '10px solid #1B1A17', borderRadius: device === 'mobile' ? '48px' : '28px',
              overflow: 'hidden', background: pageGroundOf(T), boxShadow: '0 18px 40px rgba(20,18,12,.28)',
              transform: `scale(${scale})`, transformOrigin: '0 0',
            }}>
              <div ref={scrollRef} style={{ height: '100%', overflowY: 'auto', scrollbarWidth: 'none' }}>{page}</div>
            </div>
          </div>
        ) : (
          <div ref={scrollRef} style={{
            position: 'absolute', inset: 0, overflowY: 'auto', scrollbarGutter: 'stable', background: pageGroundOf(T),
          }}>{page}</div>
        )}
      </div>
    </div>
  )
}

// Lays out `pageRows` (data.js): a plain row is its section's own element, and
// a composed row is layout 3's Frame 299 — a grid of the two columns at the
// frame's 858 : 405, 55 apart × 0.82, on the page ground, inside the page's own
// gutter. Its sections were built with `column`, so they bring their vertical
// padding and no horizontal one, and a right column shorter than the left
// leaves the ground showing under it, as the frame does. That cell rides the
// row instead (JP-043, user call, 2026-09-24): it is sticky at the top of
// whatever scrolls the page — the cell div, not the calendar's root, and
// `alignSelf: start` so it is only as tall as its section — and the grid
// area, one row, is what releases it at the row's end. Neither Frame 300
// declares a sticky; the ground under the cell is still the frame's. In the
// published tab that is the window, and on the canvas the canvas's scroller
// (JP-072, user call, 2026-09-28), whose 28px padding is where the cell
// stops, a sticky box keeping inside its scroller's padding. The card round
// the page clips with `overflow: clip`, since `hidden` would make the card,
// which never scrolls, the cell's scroll container and leave it inert. Shared
// by the editor canvas and the published tab, which is what keeps the two one
// page.
// Which column each composed section stands in, by page index — 'left' or
// 'right' — so `sectionVm({ column })` can say how wide it is.
function columnSides(rows) {
  return new Map(rows.flatMap((r) => (r.left
    ? [...r.left.map((i) => [i, 'left']), [r.right, 'right']]
    : [])))
}

// The content column a section's children get, in CSS px: `canvasW − 2·padX`
// at the device's own frame — 1088.16 / 708 / 370, the frames' 1328 × 0.82,
// 708 and 370, which the published tab keeps too, its surplus folding into
// `padX` — or one of the two columns `arrangeRows` cuts from it (709 / 335 at
// desktop). EncoreSection cannot
// measure, so a design whose count comes off a width reads this.
function contentWidth(dev, column, themeName) {
  const base = SIZES[dev]
  const full = parseInt(base.canvasW, 10) - 2 * parseFloat(base.padX)
  if (!column) return full
  const { left, right, gap, side, fw } = columnSplit(themeName)
  // A split with a side of its own (Paperback's) is cut from the whole canvas, in its frame's px.
  if (side) return Math.round(parseInt(base.canvasW, 10) * (column === 'left' ? left : right) / fw)
  return Math.round((full - Math.round(gap * 0.82)) * (column === 'left' ? left : right) / (left + right))
}

// The composed row's box, by template: its side, its two columns, the space between them and its ground. A split with a side of its own
// (Paperback's) states the side and the gap as shares of the page, less the published tab's surplus, so they keep the frame's
// proportions on a canvas narrower than 1180 as the stages beside it do, and stands on the ground its three sections share.
const columnLift = (themeName) => `${Math.round(columnSplit(themeName).lift * 0.82)}px`
// `risen`: the section under the row rises over its foot (Paperback's layout-3 repertoire, `vm.seamRise`), which hides the wave's last 49.
const rowRisen = (rows, vms) => rows.some((r, i) => r.left && !!vms[rows[i + 1]?.i]?.seamRise)
function rowLook(T, Z, risen) {
  const { left, right, gap, side, fw, lead } = columnSplit(T.name)
  const cols = `minmax(0, ${left}fr) minmax(0, ${right}fr)`
  if (!side) return { gutter: Z.padX, bg: pageGroundOf(T), cols, gap: `${Math.round(gap * 0.82)}px` }
  const pct = (v, of) => `${Math.round(v / of * 1e5) / 1e3}%`
  const page = Z.surplus === '0px' ? null : Z.surplus
  return {
    gutter: page ? `calc(${page} + (100% - 2 * ${page}) * ${Math.round(side / fw * 1e5) / 1e5})` : pct(side, fw),
    bg: (seatScheme(T, 'calendar', 2, 2, Z.dev) ?? T).palette[0], cols, gap: pct(gap, fw - 2 * side),
    // The right cell's air over it, a margin so that it scrolls away before the cell sticks (a share of the cell's width, as margins are), and
    // the page's wave behind the row (section 4), which stands under the header, 900 down the page.
    lead: pct(lead, right), lift: columnLift(T.name),
    wave: <PaperbackPageWave s={{ surplus: Z.surplus, onScheme: { 3: { bg: T.schemes[3].palette[0] } } }} top={900} tail={risen ? 49 : 0} />,
  }
}

// `wave` is art behind both columns (Paperback's): it clips itself, since `overflow` on the row would take the sticky cell from the page's
// scroller, and the left cell is positioned with it, or the art would paint over that column's flow content.
function arrangeRows(rows, { gutter, bg, cols, gap, lead, wave, stickTop = 0 }, els) {
  return rows.map((row) => (row.left ? (
    <div key={`columns-${els[row.right].key}`} style={{
      display: 'grid', alignItems: 'start', background: bg, padding: `0 ${gutter}`,
      gridTemplateColumns: cols, columnGap: gap,
      transition: 'background-color .45s ease', ...(wave ? { position: 'relative' } : null),
    }}>
      {wave}
      <div style={{ minWidth: 0, ...(wave ? { position: 'relative' } : null) }}>{row.left.map((i) => els[i])}</div>
      <div style={{ minWidth: 0, position: 'sticky', top: stickTop, alignSelf: 'start', marginTop: lead }}>{els[row.right]}</div>
    </div>
  ) : els[row.i]))
}

// Turns a fresh popup into a page that can host a React root. Returns the
// mount node. Called once per window; re-publishing into an open tab skips it.
// The click half of the nav's scroll, shared by the published tab's document and
// the Preview overlay: swallow a fragment link and scroll to the section it
// names, by hand, against the live document's own ids.
function scrollToFragment(e, win) {
  const doc = win.document
  const a = e.target.closest?.('a')
  const href = a ? a.getAttribute('href') || '' : ''
  if (!href.startsWith('#')) return
  e.preventDefault()
  const target = href.length > 1 && doc.getElementById(href.slice(1))
  if (!target) return
  // Read at click time, not once: the OS setting can change under an open tab.
  const still = win.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  // Next frame, not now: a hamburger link closes the menu in the same click, and
  // the open panel is an in-flow block above the hero. Measured before React has
  // committed that, the destination counts the panel's height (500-620px) and the
  // scroll lands that far past the heading once it unmounts.
  // The destination takes focus too (keyboard-nav ticket): a keyboard visitor's next Tab then continues from the section they
  // chose, not from the link they left. A section is no control, so it is focusable by script alone (tabindex -1, out of the Tab
  // order) and draws no ring. `preventScroll`: the smooth scroll below is the one that moves the page.
  const go = () => {
    if (!target.hasAttribute('tabindex')) { target.setAttribute('tabindex', '-1'); target.style.outline = 'none' }
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  }
  if (win.requestAnimationFrame) win.requestAnimationFrame(go)
  else go()
}

// The page's own ground: a theme may state one (Lattice: #111, where its Scheme 1 is #DADADA).
const pageGroundOf = (T) => T.pageGround ?? T.palette[0]

function dressPublishedWindow(win, artistName, pageBg) {
  const doc = win.document
  const el = (tag, attrs) => Object.assign(doc.createElement(tag), attrs)

  doc.body.replaceChildren()
  doc.head.appendChild(el('base', { href: location.href }))
  doc.head.appendChild(el('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0, viewport-fit=cover' }))

  // One clone covers every build mode: the Google Fonts <link>s from
  // index.html (nothing is bundled), Vite's dev-injected <style> tags, and
  // the single inlined <style> that vite-plugin-singlefile emits. It also
  // carries the three .hv-* classes and the base resets the sections assume.
  document
    .querySelectorAll('head style, head link[rel="stylesheet"], head link[rel="preconnect"]')
    .forEach((n) => doc.head.appendChild(doc.importNode(n, true)))

  doc.title = artistName
  // On <html>, not <body>: the cloned reset is `html, body { background }`,
  // and a background on the root element stops body's from propagating — so
  // setting body alone would leave the editor's stone under a short page.
  doc.documentElement.style.background = pageBg

  // The nav's scroll, in one delegated listener rather than a handler per link.
  //
  // A fragment href can never be followed here: in a popup it resolves against
  // the *opener's* URL — about:blank inherits it, and <base> above pins it — so
  // the click would be a cross-document navigation and the published tab would
  // load the builder. Every fragment is therefore swallowed, exactly as before,
  // and the scroll is done by hand against this document's own ids. Sections
  // carry theirs from `vm.anchor` (§4.3a), gated on `live`. A footer link or a
  // Minimal label whose target section has been deleted is not rendered here at
  // all, sectionVm having dropped it, and a pill with no target carries no href,
  // so neither reaches this listener; the swallow is what catches the rest.
  doc.addEventListener('click', (e) => scrollToFragment(e, win))

  const mount = el('div', { id: 'root' })
  doc.body.appendChild(mount)
  return mount
}

/* ------------------------------------------------------------------ *
 * Panel field → canvas
 * ------------------------------------------------------------------ */

// The smallest visible element inside `root` (a section's rendered page) whose
// text holds `text`, or null. Whitespace and case are ignored: the page caps
// copy (`cased()`), splits names into spans and clamps at a word with `…`, so
// a copy that is not found whole is tried again by its first words, longest
// first, down to two words and ~8 characters.
//
// Several elements can hold the same text (the default name is the nav brand,
// the title, the badge and the seal's ring all at once), and text cannot tell
// the fields apart, so the field's `key` picks among the minimal matches:
// `title` the largest type, `badgeText` the one inside an svg (the seal's
// ring), `releaseFormat` the one that is the value alone (Backline's ticket; and `soldLabel`, `kicker`, `location`, `followCta`),
// `dateLabel` / `availLabel` the one that begins with it (Paperback layout 2's `Date ↓` beside its `Available dates` tab).
// A tag row takes only the chip that is the row, or none. Any other
// key takes the first in document order, which is what a field with one
// match always got.
const isMarkup = (el) => !!el.hasAttribute?.('data-markup')
// The text a node prints itself, its child elements' apart.
const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join('')
const squash = (v) => String(v).replace(/\s+/g, '').toLowerCase()
const FIELD_PREFIX_MIN = 8
const FIELD_STEM_MIN = 4
function findFieldNode(root, text, key) {
  if (!root) return null
  const words = (String(text).split('\n').find((l) => l.trim()) || '').trim().split(/\s+/).filter(Boolean)
  if (!words.length) return null
  const all = []
  for (const el of root.querySelectorAll('*')) {
    all.push({ el, sq: squash(el.textContent) })
  }
  // The element to box among the visible ones `test` passes, or null.
  // A stamp's text is looked for inside its svg alone: with the stamp hidden or not drawn there is no box, rather than one
  // round the same word in the section's own copy (`Manchester`, in Backline's bio lead).
  const inStamp = STAMP_KEYS.includes(key)
  const pickBy = (test) => {
    const hits = []
    for (const { el, sq } of all) {
      if (!test(sq) || (inStamp && !el.closest('svg'))) continue
      const r = el.getBoundingClientRect()
      if (!r.width || !r.height) continue
      hits.push({ el, sq })
    }
    if (!hits.length) return null
    // The minimal matches: those with no matching element inside them. Hits
    // are in document order, so a descendant of one is the very next hit.
    let min = hits.filter((h, i) => !(hits[i + 1] && h.el.contains(hits[i + 1].el))).filter((h) => !isMarkup(h.el))
    if (!min.length) return null
    // Backline's media counter (JP-198) is its word beside a number that is markup, in one line: it is the word's own
    // box, and another field with the same word (the section label, the player's heading) takes it only when it is the
    // one match.
    const composed = (h) => [...h.el.children].some(isMarkup)
    if (key === 'countLabel') min = [...min.filter(composed), ...min.filter((h) => !composed(h))]
    else if (!min.every(composed)) min = min.filter((h) => !composed(h))
    if (min.length > 1) {
      let pick
      // Paperback layout 2's list heading (`Top tracks`) is the media's script eyebrow (`top tracks`) to a case-blind match, and the
      // eyebrow stands first: the heading is the larger type (section 3).
      if (key === 'title' || key === 'listHeading') {
        let big = 0
        for (const h of min) {
          const fs = parseFloat(getComputedStyle(h.el).fontSize) || 0
          if (fs > big) { big = fs; pick = h }
        }
      } else if (key === 'badgeText') {
        pick = min.find((h) => h.el.closest('svg'))
      } else if (key === 'releaseFormat' || key === 'soldLabel' || key === 'kicker' || key === 'location' || key === 'followCta') {
        // Backline's ticket: `LP` is also a word of the top line above it, so
        // the format's node is the one that prints nothing else. So is the act
        // type's and the town's: a bare `DJ` is also a word of Headliner's
        // tagline, which stands first (JP-199). So is Paperback layout 2's
        // Follow pill: `follow` is inside the byline's `followers`, which
        // stands first (section 4). With no such node, the first.
        pick = min.find((h) => h.sq === squash(words.join('')))
      } else if (key === 'dateLabel' || key === 'availLabel') {
        // Paperback layout 2's calendar labels (`Date ↓`): `date` is also inside the `Available dates` tab, which stands first, so the
        // label's node is the one that begins with its words (its `↓` the markup's; section 8). With no such node, the first.
        pick = min.find((h) => h.sq.startsWith(squash(words.join(''))))
      }
      if (pick) return pick.el
    }
    return min[0].el
  }
  for (let k = words.length; k >= 1; k--) {
    const want = squash(words.slice(0, k).join(''))
    if (k < words.length && (k < 2 || want.length < FIELD_PREFIX_MIN)) break
    // A tag row is a chip of its own (or its clamped `…`): a word inside a
    // sentence is not it, and a layout that draws no chips has no box.
    const el = pickBy((sq) => sq.includes(want) &&
      !(key === 'tags' && !(sq === want || (sq.startsWith(want) && sq.length - want.length <= 1))))
    if (el) return el
  }
  // A clamp that cuts inside a word leaves one whole word and a stem (`The
  // Midnigh…`), which no whole-word prefix matches. Such an element's whole
  // text is a stem of the copy and `…`, so equality (not `includes`) keeps a
  // paragraph that merely holds the stem out. The longest stem wins.
  const full = squash(words.join(''))
  let best = 0
  const stemOk = (sq) => sq.endsWith('…') && sq.length - 1 >= FIELD_STEM_MIN &&
    sq.length - 1 < full.length && full.startsWith(sq.slice(0, -1))
  for (const { sq } of all) if (stemOk(sq)) best = Math.max(best, sq.length)
  const clamped = best ? pickBy((sq) => sq.length === best && stemOk(sq)) : null
  if (clamped || key !== 'location') return clamped
  // Backline's calendar ticket, Paperback's bio line and Lattice's bio foot print the town alone (`townOf`, JP-187 ·
  // JP-228 · JP-249), so a Location with a comma that no node prints whole is looked for as its town.
  const town = townOf(text)
  return town && town !== String(text).trim() ? findFieldNode(root, town, key) : null
}

// The rectangle to box for `node`. A node inside an svg (the seal's ring) is
// boxed as its seal: the svg's disc, which is a circle, so its square is the
// same whatever the tilt and `seal-spin` do to the ring inside it (the ring's
// own bounding box swings with the spin, and the tilted svg's is 1.38x too
// big). The screen matrix turns the viewBox into the disc's centre and size.
function fieldRect(node) {
  let svg = node.closest?.('svg')
  if (!svg) return node.getBoundingClientRect()
  while (svg.parentElement?.closest('svg')) svg = svg.parentElement.closest('svg')
  const m = svg.getScreenCTM()
  const vb = svg.viewBox?.baseVal
  if (!m || !vb || !vb.width) return svg.getBoundingClientRect()
  // A drawing that is not square is no disc (Backline's coverage rings and the label beside their dot): box the node itself.
  if (Math.abs(vb.width - vb.height) > 0.5) return node.getBoundingClientRect()
  const d = vb.width * Math.hypot(m.a, m.b)
  const c = new DOMPoint(vb.x + vb.width / 2, vb.y + vb.height / 2).matrixTransform(m)
  return new DOMRect(c.x - d / 2, c.y - d / 2, d, d)
}

// Inline editing on the canvas (plans/inline-edit.md · plans/inline-edit-all.md).
// A click on a section's text, once that section is selected, opens a box over
// that text and writes through the panel's own `setContent`. Every template and
// layout takes it (a phone does not: the Edit drawer covers the canvas): a
// text, area or list field the design reads, and a repeater's text cell, is a
// slot unless `INLINE_OFF` (data.js) says why not. `EncoreSection` is not
// tagged beyond two inert marks; the click is mapped to its copy by text, the
// way the panel's focus is mapped to its node.
//
// The unit is a *slot*: one piece of copy the artist can type, which is a
// field's value, one item of a list field (a tag, a promise), or one cell of a
// repeater's row (a song's title, a gig's city), or one item of a list in such
// a cell (a package's feature). `inlineSlots` enumerates them from the same
// values the panel shows, and `inlineFieldAt` finds the slot a click is on.
// A repeater's text columns, by section and key. A column that is a list in the
// row (a package's features, one per line) is edited an item at a time. The
// done test measures all of them; INLINE_OFF takes out what cannot be edited.
const ROW_LISTS = { feats: '\n', tags: ',' }
const INLINE_ROWS = {
  media: { tracks: ['title', 'sub'] },
  // Paperback's layout-2 length line (`tierCols`); every other design ledgers it off (`INLINE_OFF` `*.*.pricing.tiers.length`).
  pricing: { tiers: ['name', 'price', 'blurb', 'feats', 'tags', 'length'] },
  repertoire: { songs: ['title', 'artist', 'length', 'tags'], sets: ['mood', 'length'] },
  calendar: { slots: ['kind', 'price'] },
  map: { gigs: ['venue', 'city', 'time', 'month', 'day'], stats: ['label', 'value', 'sub'] },
  testimonials: { quotes: ['quote', 'who', 'role', 'when'] },
  form: { fields: ['label', 'placeholder'], steps: ['title', 'sub'] },
  footer: { links: ['label'], socials: ['label'] },
  // Paperback's layout-2 bio cards (section 2): read only where `in` says (`Paperback: [1]`), as the footer's socials.
  bio: { kinds: ['title', 'sub'] },
  // Paperback's layout-2 rows add the views line and the badge (section 4, `videoCols`); every other design ledgers them off
  // (`INLINE_OFF` `*.*.video.videos.meta` / `.length`).
  video: { videos: ['title', 'desc', 'meta', 'length'] },
}
// Two cells the page prints as one line, `Manchester · 22:00`, `Mellow · 45 min`.
const LINE_PAIRS = { gigs: ['city', 'time'], sets: ['mood', 'length'] }
const inlineDesign = (sec, themeName) => designOf(sec.cat, sec.arch, themeName)

// The cap EditPanel and the inline box both enforce on `f` (plans/char-limits.md).
function fieldCapOf(sec, f, sections, themeName, design) {
  return f.shared
    ? identityCap(f.k, sections.length ? sections : [sec], themeName)
    : fieldCap(f, themeName, design)
}

// The field's current copy, as the panel resolves it.
function fieldValue(sec, f, themeName, artistName) {
  const design = inlineDesign(sec, themeName)
  const c = legacyContent(sec.cat, sec.c)
  const val = c[f.k] !== undefined ? c[f.k] : fieldSeed({ cat: sec.cat, f, themeName, design, c, artistName, seedImages: defaultImages(sec.cat, themeName, design) })
  return sec.cat === 'header' && f.k === 'title' && !String(val).trim() ? artistName : String(val ?? '')
}

// A repeater's rows as the panel resolves them: the stored array, or the seed
// sectionVm draws while the key is absent. EditPanel's `songsVal` and the rest
// are this, so the panel and the page box always read one list.
function repeaterRows(sec, k, themeName) {
  // Layout 3's set details are an object keyed by tag, not an array: its rows are
  // the sets the resolved songs make, in page order, each with the mood and length
  // `repSetsOf` holds for it (SetsField's own reading).
  if (k === 'sets') {
    const map = repSetsOf(sec.c, themeName, inlineDesign(sec, themeName))
    return repChips(repeaterRows(sec, 'songs', themeName).filter((t) => !blankRow(t, SONG_KEYS))).slice(1).map((ch) => {
      const key = ch.tag.toLowerCase()
      const d = Object.hasOwn(map, key) ? map[key] || {} : {}
      return { key, mood: d.mood ?? '', length: d.length ?? '' }
    })
  }
  if (Array.isArray(sec.c[k])) return sec.c[k]
  const design = inlineDesign(sec, themeName)
  switch (k) {
    case 'songs': return songSeed(themeName, design)
    case 'tracks': {
      // The seed is TRACKS dressed in the Retro artwork and the demo audio. The
      // first keystroke materialises this whole array into `c.tracks`, photographs
      // and sound files included, so nothing the user could see — or hear —
      // disappears the moment they rename track one.
      const art = defaultTrackArt(sec.cat, themeName, design) ?? []
      return tracksSeed(themeName, design).map(([name, dur, rel], i) => ({
        title: name, sub: `${rel} · ${dur}`, image: art[i] ?? null, audio: TRACK_AUDIO[i] ?? '',
      }))
    }
    // gigsSeed() is what sectionVm calls too (Backline's layout-1 times).
    case 'gigs': return gigsSeed(themeName, design)
    // tiersSeed() is what sectionVm calls too (TIERS_3 at layout 3, TIERS_1 at Lime's...).
    case 'tiers': return tiersSeed(themeName, design)
    // formFieldsSeed() and quotesSeed() are what sectionVm calls too.
    case 'fields': return formFieldsSeed(themeName, design)
    case 'quotes': return quotesSeed(themeName, design)
    case 'links': return footerLinksSeed(themeName, design)
    case 'socials': return FOOTER_SOCIALS
    // CAL_SLOTS carries `after` (a day offset), which a rewrite keeps (JP-123).
    // slotsSeed() is what sectionVm calls too (Paperback's layout 2 its own).
    case 'slots': return slotsSeed(themeName, design)
    case 'stats': return sec.cat === 'map' ? mapStatsSeed(sec.c) : MAP_STATS_4
    case 'steps': return FORM_STEPS
    // Paperback's layout-2 bio cards: the seed sectionVm draws (`vm.bioKinds`).
    case 'kinds': return KINDS_PAPERBACK
    // VIDEO_SEED carries `art` (a seed photograph's index), which a rewrite keeps; Paperback's layout 2 its own (`videoSeed`).
    case 'videos': return videoSeed(themeName, design)
    default: return []
  }
}

// The rows of a repeater the canvas draws, for those `INLINE_HEAD` names (null: all
// of them). Repertoire layout 3 stands the songs in one card per tag, four rows a
// card, three cards a page (`EncoreSection`'s `cap` and `perPage`; the All card
// closes the list when a song has no tag), so a song is drawn once per card it is
// in and not at all past the fourth. Row numbers are the stored array's, blank
// rows included, as the slots' are.
function drawnRows(sec, k, themeName) {
  // Paperback's layout-2 media fans three covers round the resting track (`mediaCueOf`, the canvas's `at`): the one before it, it and
  // the one after, wrapping; two tracks draw both, one draws one (`PaperbackMedia2`'s seats). Read through PHOTO_HEAD alone: the list
  // prints every title, so `drawnSeq`, which pairs text, knows nothing of it.
  if (sec.cat === 'media' && k === 'tracks') {
    const live = repeaterRows(sec, 'tracks', themeName).map((t, i) => [t, i]).filter(([t]) => !blankRow(t, TRACK_KEYS))
    const n = live.length
    if (!n) return new Set()
    const at = Math.min(mediaCueOf(sec.c, themeName, inlineDesign(sec, themeName)), n - 1)
    const seats = n >= 3 ? [-1, 0, 1] : n === 2 ? [0, 1] : [0]
    return new Set(seats.map((k2) => live[(at + k2 + n) % n][1]))
  }
  // A layout-2 map with a `COPY2.map` row prints every gig of the page in its list but the featured one, whose date and time it
  // prints nowhere: on the canvas that is the resting cue (`mapCueOf`, the sample's third, else the first). Read through INLINE_HEAD's
  // rows alone; the venue and the city are drawn for every gig.
  // Paperback's layout 3 lists the first five (section 8 of plans/paperback/layout-3.md; a phone's three take no click).
  if (sec.cat === 'map' && k === 'gigs') {
    const live = repeaterRows(sec, 'gigs', themeName).map((t, i) => [t, i]).filter(([t]) => !blankRow(t, GIG_KEYS))
    if (copy3('map', themeName, inlineDesign(sec, themeName))) return new Set(live.slice(0, 5).map(([, i]) => i))
    if (!live.length) return new Set()
    const at = Math.min(mapCueOf(sec.c, themeName, inlineDesign(sec, themeName)), live.length - 1)
    return new Set(live.filter((_, j) => j !== at).map(([, i]) => i))
  }
  // Paperback's layout-2 gallery draws the first five photos at 1440 and 768 (`PaperbackGallery2`: the large one and four tiles; the canvas
  // never picks, and a phone takes no photo click). Read through PHOTO_HEAD alone.
  if (sec.cat === 'gallery' && k === 'images') return new Set([0, 1, 2, 3, 4])
  // Paperback's layout-2 pricing card prints one package's price, blurb, features and length (`PaperbackPricing2`): the first ticked
  // Featured, else the first (`tierShownOf`, `vm.tierShown`). Read through INLINE_HEAD's rows alone; the pills print every name.
  if (sec.cat === 'pricing' && k === 'tiers') {
    const live = repeaterRows(sec, 'tiers', themeName).map((t, i) => [t, i]).filter(([t]) => !blankRow(t, TIER_KEYS))
    return new Set(live.length ? [live[tierShownOf(live.map(([t]) => t))][1]] : [])
  }
  // Paperback's layout-2 card prints one review's quote, name and role (`PaperbackTestimonials2`): on the canvas the resting one
  // (`testiRestOf`, the sample's second, else the first). Read through INLINE_HEAD's rows alone; the tiles print every review's initials.
  // Midcentury's layout-2 card is the same (plans/midcentury/layout-2.md, section 11), its date line included.
  if (sec.cat === 'testimonials' && k === 'quotes' && copy2('testimonials', themeName, inlineDesign(sec, themeName))) {
    const live = repeaterRows(sec, 'quotes', themeName).map((t, i) => [t, i]).filter(([t]) => !blankRow(t, QUOTE_KEYS))
    if (!live.length) return new Set()
    return new Set([live[Math.min(testiRestOf(sec.c, themeName, inlineDesign(sec, themeName)), live.length - 1)][1]])
  }
  const seq = drawnSeq(sec, k, themeName)
  // Paperback's layout-2 video (Midcentury's and Headliner's too, the templates with a `COPY2.video` row): read only by INLINE_HEAD's description row, which the list draws and the stage does not.
  if (sec.cat === 'video' && k === 'videos' && copy2('video', themeName, inlineDesign(sec, themeName))) return new Set(seq.slice(1))
  return seq && new Set(seq)
}

// The same rows in the order the cards draw them, a row once for every card it is in.
function drawnSeq(sec, k, themeName) {
  // The video prints one row's copy: layout 2's stage its description, layout 4's
  // top bar its title. On the canvas that is the first row with a player, else
  // the first row (`Video`'s `first`), at both layouts; INLINE_HEAD names the
  // column per design, so this needs neither.
  // Paperback's layout 2 (section 4) prints every row: the stage's first (its title, views line and canvas length), then the list's,
  // each whole, in the list's order; `drawnRows` gives INLINE_HEAD's description row the list's alone.
  if (sec.cat === 'video' && k === 'videos') {
    const live = repeaterRows(sec, 'videos', themeName).map((r, i) => [r, i]).filter(([r]) => !blankRow(r, VIDEO_KEYS))
    const hit = live.find(([r]) => youtubeEmbed(extUrl(r?.url ?? ''))) ?? live[0]
    if (hit && copy2('video', themeName, inlineDesign(sec, themeName))) return [hit[1], ...live.filter(([, i]) => i !== hit[1]).map(([, i]) => i)]
    return hit ? [hit[1]] : []
  }
  if (sec.cat !== 'repertoire' || k !== 'songs') return null
  const live = repeaterRows(sec, 'songs', themeName).map((t, i) => [t, i]).filter(([t]) => !blankRow(t, SONG_KEYS))
  const cards = repChips(live.map(([t]) => t)).slice(1)
    .map((ch) => live.filter(([t]) => songTags(t?.tags).some((x) => x.toLowerCase() === ch.tag.toLowerCase())))
  if (new Set(cards.flat().map(([, i]) => i)).size < live.length) cards.push(live)
  return cards.slice(0, 3).flatMap((card) => card.slice(0, 4).map(([, i]) => i))
}

// A list field's items, as the page reads them (the panel's rows): the value
// split on its separator, trimmed, blanks dropped. `joinItems` is its inverse,
// the separator `LineListField` writes.
const listItems = (value, sep) => String(value ?? '').split(sep).map((t) => t.trim()).filter(Boolean)
const joinItems = (items, sep) => items.join(sep === ',' ? ', ' : sep)

// A slot's name, stable across renders and the same one the probe reads off the
// box: `cat.key[row].col#item.part`.
const slotId = (sec, sl) => `${sec.cat}.${sl.k}${sl.row != null ? `[${sl.row}]` : ''}${sl.col ? '.' + sl.col : ''}${sl.item != null ? '#' + sl.item : ''}${sl.sub ? '.' + sl.sub : ''}`

// Every slot a section offers inline, in the order the panel lists them: every
// text field the design reads and every text cell of a repeater, less the
// ledger (`INLINE_OFF`). With `all`, the ledger's slots too, each carrying its
// reason in `off` — the universe scripts/inline-probe.mjs measures the page by.
export function inlineSlots(sec, themeName, artistName, all = false) {
  const design = inlineDesign(sec, themeName)
  const fields = FIELDS[sec.cat] ?? []
  const out = []
  const drawn = new Map()
  const add = (slot) => {
    const group = `${sec.cat}.${slot.k}${slot.col ? '.' + slot.col : ''}${slot.sub ? '.' + slot.sub : ''}`
    if (!slot.text.trim()) return
    let off = inlineRule(INLINE_OFF, themeName, design, group)
    // A row the canvas does not draw (INLINE_HEAD) is ledgered, not editable: nothing
    // is there to click, and it keeps a repeated title paired with the rows drawn.
    const head = !off && slot.row != null ? inlineRule(INLINE_HEAD, themeName, design, group) : undefined
    if (head) {
      if (!drawn.has(slot.k)) drawn.set(slot.k, drawnRows(sec, slot.k, themeName))
      if (drawn.get(slot.k) && !drawn.get(slot.k).has(slot.row)) off = head
    }
    if (off && !all) return
    // The forms the page prints this copy in (`INLINE_LINES`, or the pair's line):
    // each template with its `{}` and its row's `{cell}`s filled in; one with a
    // blank cell is dropped, since the page drops the separator with it.
    const tpl = inlineRule(INLINE_LINES, themeName, design, group)
    const lines = tpl
      ? tpl.map((t) => {
        let blank = false
        const line = t.replace(/\{(\w*)\}/g, (_, c) => { const v = c ? String(slot.cells?.[c] ?? '').trim() : slot.text; if (!v) blank = true; return v })
        return blank ? null : line
      }).filter(Boolean)
      : slot.line ? [slot.line] : []
    const { cells, ...rest } = slot
    out.push({
      ...rest, group, id: slotId(sec, slot), off: off ?? null, head: !!head && off === head, lines,
      part: !!inlineRule(INLINE_PART, themeName, design, group) || !!slot.line,
      every: inlineRule(INLINE_PART, themeName, design, group) === 'every',
      marked: !!inlineRule(INLINE_MARKED, themeName, design, group),
    })
  }
  for (const f of fields) {
    if (!(f.type === undefined || f.type === 'area') || !fieldShown(f, themeName, design)) continue
    const k = f.k
    const value = fieldValue(sec, f, themeName, artistName)
    if (f.list) listItems(value, f.list).forEach((text, item) => add({ f, k, item, text }))
    else add({ f, k, text: value })
  }
  for (const [k, cols] of Object.entries(INLINE_ROWS[sec.cat] ?? {})) {
    const f = fields.find((x) => x.k === k)
    if (!f || !fieldShown(f, themeName, design)) continue
    repeaterRows(sec, k, themeName).forEach((row, r) => {
      if (!row || typeof row !== 'object') return
      for (const col of cols) {
        const raw = String(row[col] ?? '')
        const pair = LINE_PAIRS[k]
        // The pair's one line, `Manchester · 22:00`, where both its cells are filled. A slot
        // carries it even where INLINE_LINES names the column's forms (layout 3's city).
        const pairLine = pair?.includes(col) && pair.every((p) => String(row[p] ?? '').trim())
          ? pair.map((p) => String(row[p]).trim()).join(' · ') : undefined
        if (ROW_LISTS[col]) listItems(raw, ROW_LISTS[col]).forEach((text, item) => add({ f, k, row: r, col, item, text }))
        else if (k === 'tiers' && col === 'price') {
          // A price is drawn as three nodes, the lead (£), the numeral and the tail.
          const pp = priceParts(raw)
          for (const sub of ['lead', 'amount', 'tail']) add({ f, k, row: r, col, sub, text: pp[sub] })
        } else if (k === 'slots' && col === 'price' && copy2('calendar', themeName, design)) {
          // A layout 2 with a tree of its own (`copy2`) draws a slot's price as two nodes, its leading words small over the rest (`From` / `£1,200`).
          const pp = slotPriceParts(raw)
          for (const sub of ['lead', 'amount']) add({ f, k, row: r, col, sub, text: pp[sub] })
        } else if (pairLine && !inlineRule(INLINE_LINES, themeName, design, `${sec.cat}.${k}.${col}`)) {
          // The page prints the pair as that one line.
          add({ f, k, row: r, col, text: raw, line: pairLine, pairLine })
        } else add({ f, k, row: r, col, text: raw, cells: row, pairLine })
      }
    })
  }
  return out
}

/* ------------------------------------------------------------------ *
 * Photos on the canvas (plans/photo-edit.md, user call, 2026-10-23). A click on a
 * photo of any section selects it and opens the image editor on it (`editImages`), or
 * the file picker when the slot is empty. Which field a picture is comes from
 * `EncoreSection`'s inert `data-photo` mark (notes/photography.md), never from
 * its url: a seed is shared by several fields and a placeholder is no <img>.
 * ------------------------------------------------------------------ */

// A single photo as the panel resolves it: the stored value, `null` (removed) as no
// picture, or the seed sectionVm draws while the key is absent.
const photoValue = (sec, k, themeName, design) => (
  sec.c[k] !== undefined ? (sec.c[k] ?? undefined) : defaultImage(sec.cat, themeName, k, design)
)
// A photo list the same way (the gallery strip, pricing's faces).
const photoList = (sec, k, themeName) => (Array.isArray(sec.c[k]) ? sec.c[k] : defaultImages(sec.cat, themeName, inlineDesign(sec, themeName)))

// Every photo slot a section offers on the canvas, in the order the panel lists
// them: each image field the design reads, each index of an `images` field up to
// its `max`, each row of the tracks. `mark` is what `EncoreSection` writes in
// `data-photo`. `value` is what the panel shows (a url, or undefined: empty).
// With `all`, the ledger's slots too, each carrying its reason in `off`.
export function photoSlots(sec, themeName, all = false) {
  const design = inlineDesign(sec, themeName)
  const out = []
  for (const f of FIELDS[sec.cat] ?? []) {
    if (!['image', 'images', 'tracks'].includes(f.type) || !fieldShown(f, themeName, design)) continue
    const off = inlineRule(PHOTO_OFF, themeName, design, `${sec.cat}.${f.k}`) ?? null
    if (off && !all) continue
    const add = (mark, value, extra) => out.push({
      f, k: f.k, mark, id: `${sec.cat}.${mark}`, value: value || undefined, empty: !value,
      aspect: f.type === 'tracks' ? [1, 1] : f.aspect, off, ...extra,
    })
    if (f.type === 'image') add(f.k, photoValue(sec, f.k, themeName, design))
    else if (f.type === 'images') {
      const list = photoList(sec, f.k, themeName)
      // An index the canvas does not draw (PHOTO_HEAD: Paperback's layout-2 gallery) is ledgered, as a track row is.
      const head = !off ? inlineRule(PHOTO_HEAD, themeName, design, `${sec.cat}.${f.k}`) : undefined
      const drawn = head ? drawnRows(sec, f.k, themeName) : null
      for (let i = 0; i < f.max; i++) {
        const rowOff = drawn && !drawn.has(i) ? head : null
        if (rowOff && !all) continue
        add(`${f.k}:${i}`, list[i], { idx: i, ...(rowOff && { off: rowOff }) })
      }
    } else {
      // A row the canvas does not draw (PHOTO_HEAD) is ledgered: nothing is there to click.
      const head = !off ? inlineRule(PHOTO_HEAD, themeName, design, `${sec.cat}.${f.k}`) : undefined
      const drawn = head ? drawnRows(sec, f.k, themeName) : null
      repeaterRows(sec, f.k, themeName).forEach((row, r) => {
        const rowOff = drawn && !drawn.has(r) ? head : null
        if (rowOff && !all) return
        add(`${f.k}:${r}`, row?.image, { row: r, ...(rowOff && { off: rowOff }) })
      })
    }
  }
  return out
}

// What writing `url` into the slot stores (`[key, value]`, for `setContent`), the
// panel's own writes: a single photo replaces its key; a list replaces its index, or
// APPENDS when the slot lies past the end (ImagesField's Add tile: padding the gap
// with `null` would turn the tiles between from the fallback photo into placeholders);
// a track row keeps the rest of the row.
function photoWrite(sec, slot, url, themeName) {
  if (slot.idx != null) {
    const list = [...photoList(sec, slot.k, themeName)]
    if (slot.idx < list.length) list[slot.idx] = url
    else list.push(url)
    return [slot.k, list]
  }
  if (slot.row != null) {
    const rows = [...repeaterRows(sec, slot.k, themeName)]
    rows[slot.row] = { ...rows[slot.row], image: url }
    return [slot.k, rows]
  }
  return [slot.k, url]
}

// `node`'s rectangle as the page shows it: clipped by every ancestor up to `root`
// that clips (an arch, a rounded well), so a photo is not outlined past its crop; `upTo` stops the climb
// at that ancestor (included).
function visibleRect(node, root, upTo) {
  let r = node.getBoundingClientRect()
  let left = r.left, top = r.top, right = r.right, bottom = r.bottom
  for (let el = node.parentElement; el && el !== root.parentElement; el = el.parentElement) {
    const cs = getComputedStyle(el)
    if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
      const q = el.getBoundingClientRect()
      left = Math.max(left, q.left); top = Math.max(top, q.top); right = Math.min(right, q.right); bottom = Math.min(bottom, q.bottom)
    }
    if (el === upTo) break
  }
  return right > left && bottom > top ? { left, top, right, bottom, width: right - left, height: bottom - top } : null
}

const INTERACTIVE = 'a,button,input,select,textarea,label,summary,[role=button],[role=tab],[role=link]'

// Whether `el`, above a photo in the stack under the pointer, hides it from a click:
// a control, an icon, text under the pointer's own line boxes, or a solid ground (a
// card standing on the hero). A scrim (a gradient), grain and an empty wrapper let
// the click through to the photo. (Not `cursor`: it inherits, and the wrapper's is
// set to `pointer` while a photo is hovered.)
function blocksPhoto(el, pt) {
  if (el.matches(INTERACTIVE) || el.closest('svg')) return true
  if ([...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.data.trim()) && textBoxUnder(el, pt) < Infinity) return true
  const cs = getComputedStyle(el)
  if (cs.backgroundImage.includes('url(')) return true
  const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/)
  const a = m ? m[1].split(/[ ,/]+/)[3] : '0'
  return a == null || parseFloat(a) >= 0.9
}

// The photo slot under the pointer, in the section `sec`, or null. Walks the
// stack top-down: the first photo mark wins; anything that blocks one first, or that
// lies outside the section's own markup (its toolbar), ends the walk.
export function photoFieldAt(sec, wrap, pt, themeName) {
  const root = wrap.firstElementChild
  if (!root) return null
  for (const el of document.elementsFromPoint(pt.x, pt.y)) {
    if (!wrap.contains(el)) continue
    if (!root.contains(el)) return null
    const node = el.closest('[data-photo]')
    if (node && root.contains(node)) {
      const mark = node.getAttribute('data-photo')
      const slot = photoSlots(sec, themeName).find((x) => x.mark === mark)
      return slot ? { ...slot, node } : null
    }
    if (blocksPhoto(el, pt)) return null
  }
  return null
}

// The outline for a photo, in `rel`'s coordinates (the section wrapper's): the part that
// shows, grown by `pad` each side. A photo on a tilted card (a polaroid, a rotated frame) is
// measured where the page lays it out and carried by the card's own matrix, as `placeBox`
// does for text, so the outline turns with the picture instead of boxing its bounding
// rectangle. `tf` is for a box that sits at (x - pad, y - pad) with origin 0 0.
function photoBox(node, root, rel, pad = 0) {
  const chain = tiltChain(node, root) ?? []
  const place = (r, g) => {
    const box = { x: r.left - rel.left, y: r.top - rel.top, w: r.width, h: r.height }
    if (!g) return box
    const q = new DOMPoint(r.left - pad, r.top - pad)
    const t = g.transformPoint(q)
    return { ...box, tf: `matrix(${g.a}, ${g.b}, ${g.c}, ${g.d}, ${t.x - q.x}, ${t.y - q.y})` }
  }
  if (!chain.length) { const r = visibleRect(node, root); return r && place(r) }
  const info = chain.map((el) => {
    const cs = getComputedStyle(el)
    return { m: new DOMMatrix(cs.transform), o: cs.transformOrigin.split(' ').map(parseFloat) }
  })
  // Untilted, only the clips that turn with the card are measured (`upTo`, its outermost tilted element,
  // included): a clip above it stands still, and the card laid flat can reach past it (the calendar
  // card's edge cut the front polaroid's outline to 85% of the picture).
  return untilted(chain, () => {
    const r = visibleRect(node, root, chain[chain.length - 1])
    if (!r) return null
    let g = new DOMMatrix()
    chain.forEach((el, i) => {
      const b = el.getBoundingClientRect()
      const px = b.left + info[i].o[0], py = b.top + info[i].o[1]
      g = new DOMMatrix().translate(px, py).multiply(info[i].m).translate(-px, -py).multiply(g)
    })
    return place(r, g)
  })
}

// The node a panel photo field walks the canvas to: the largest visible one of its marks.
function photoNodeOf(root, k) {
  let best = null, area = 0
  for (const n of root.querySelectorAll(`[data-photo="${k}"], [data-photo^="${k}:"]`)) {
    const r = visibleRect(n, root)
    if (r && r.width * r.height > area) { best = n; area = r.width * r.height }
  }
  return best
}

// The frame the image editor crops to: the shape of the field's largest photo box on the canvas as
// it is drawn now (this layout, this device), `[w, h]` in px. The declared `aspect` of a `FIELDS`
// entry is one shape for every template, layout and width, and no photo is that shape everywhere:
// the header hero is landscape on desktop and a tall strip on a phone, an Editorial portrait is an
// arch. Measured, not tabulated, because most boxes are flex-filled or content-tall. `photoBox`
// is the measure: a tilted card is laid flat and an `overflow` clip is applied, so what is read is
// the picture that shows. A list field (gallery, faces, track art) reads its largest tile, since any
// tile can be promoted to the hero or the sleeve. Clamped to 1:3 ... 3:1; `fallback` (the declared
// aspect) when the slot is not drawn at this layout or device.
const PHOTO_ASPECT_MAX = 3
export function photoAspectOf(root, k, fallback) {
  const node = root && photoNodeOf(root, k)
  const b = node && photoBox(node, root, { left: 0, top: 0 })
  if (!b || !(b.w > 1) || !(b.h > 1)) return fallback
  const r = Math.min(PHOTO_ASPECT_MAX, Math.max(1 / PHOTO_ASPECT_MAX, b.w / b.h))
  return [Math.round(r * 1000), 1000]
}

// A slot's current text, and the stored value that writing `text` into it makes
// (`[key, value]`, for `setContent`). A list item or a cell replaces its own
// place in the string or row and leaves the rest; the separator can't be typed.
function slotText(sec, ed, themeName, artistName) {
  if (ed.row != null) {
    const cell = String((repeaterRows(sec, ed.k, themeName)[ed.row] ?? {})[ed.col] ?? '')
    return ed.item != null ? listItems(cell, ROW_LISTS[ed.col])[ed.item] ?? '' : ed.sub ? (ed.k === 'slots' ? slotPriceParts(cell) : priceParts(cell))[ed.sub] : cell
  }
  const value = fieldValue(sec, ed.f, themeName, artistName)
  return ed.item != null ? listItems(value, ed.f.list)[ed.item] ?? '' : value
}
function slotWrite(sec, ed, text, themeName, artistName) {
  const put = (sep, current) => {
    const items = listItems(current, sep)
    items[ed.item] = sep === ',' ? text.replace(/,\s*/g, ' ') : text
    return joinItems(items, sep)
  }
  if (ed.row != null && ed.k === 'sets') {
    // The whole resolved object goes back, as SetsField writes it, so the first
    // edit keeps the other seeded lines.
    const map = repSetsOf(sec.c, themeName, inlineDesign(sec, themeName))
    const key = repeaterRows(sec, 'sets', themeName)[ed.row]?.key
    return [ed.k, { ...map, [key]: { ...(Object.hasOwn(map, key) ? map[key] || {} : {}), [ed.col]: text } }]
  }
  if (ed.row != null) {
    const rows = repeaterRows(sec, ed.k, themeName)
    const cell = String((rows[ed.row] ?? {})[ed.col] ?? '')
    const next = ed.item != null ? put(ROW_LISTS[ed.col], cell) : ed.sub ? priceWrite(cell, ed.sub, text, ed.k === 'slots') : text
    return [ed.k, rows.map((row, r) => (r === ed.row ? { ...row, [ed.col]: next } : row))]
  }
  return [ed.k, ed.item != null ? put(ed.f.list, fieldValue(sec, ed.f, themeName, artistName)) : text]
}
// A price with one of its three drawn parts replaced, the rest of the string
// (its spaces included) left as it was typed. Cut where `priceParts` cuts.
function priceWrite(raw, sub, text, slot = false) {
  raw = String(raw)
  // A slot's price (Paperback's layout-2 calendar) is two parts, cut by `slotPriceCut`: its leading words and the rest. An emptied lead
  // leaves the rest alone; a typed one keeps the space that stood after it, or puts one there.
  if (slot) {
    const cut = slotPriceCut(raw)
    const head = raw.slice(0, cut), rest = raw.slice(cut)
    if (sub === 'lead') return text ? text + (head.slice(head.trimEnd().length) || ' ') + rest : rest.trimStart()
    return head + text
  }
  const { at, end } = priceCuts(raw)
  const head = raw.slice(0, at), amount = raw.slice(at, end), tail = raw.slice(end)
  if (sub === 'lead') return text + head.slice(head.trimEnd().length) + amount + tail
  if (sub === 'tail') return head + amount + tail.slice(0, tail.length - tail.trimStart().length) + text
  return head + text + tail
}
// The cap on a slot's text: a field's, or one item's or one cell's `chars`.
function slotCap(sec, slot, sections, themeName) {
  const design = inlineDesign(sec, themeName)
  if (slot.row != null) {
    const c = colCaps(slot.f, themeName, design)?.[slot.col]
    // A price's numeral is the amount part alone: its cap is read there, not on the lead or the tail.
    const num = slot.sub === 'amount' && c?.num != null ? { num: c.num } : null
    return c?.chars != null ? { chars: c.chars, ...num } : null
  }
  const cap = fieldCapOf(sec, slot.f, sections, themeName, design)
  return slot.item != null ? (cap?.chars != null ? { chars: cap.chars } : null) : cap
}

// Copy on a tilted card is edited in a box tilted to match. `tiltChain` is the
// transformed elements from `node` up to `root` (innermost first), or null for
// type set vertically, which a box cannot follow.
function tiltChain(node, root) {
  // Vertical type anywhere inside the node counts too: a wrapper that prints the
  // same words as its vertical span (the header polaroid's edge line) would
  // otherwise be boxed as horizontal text.
  for (const el of [node, ...node.querySelectorAll('*')]) {
    const wm = getComputedStyle(el).writingMode
    if (wm && wm !== 'horizontal-tb') return null
  }
  const chain = []
  for (let el = node; el && el !== root.parentElement; el = el.parentElement) {
    const cs = getComputedStyle(el)
    if (cs.writingMode && cs.writingMode !== 'horizontal-tb') return null
    if (cs.transform !== 'none') chain.push(el)
  }
  return chain
}

// Runs `fn` with the transforms of `chain` (and their transitions) switched off,
// which changes no layout, so `fn` measures the text where the page lays it out.
// All inside one task: nothing paints between, and React is not involved.
function untilted(chain, fn) {
  const props = ['transform', 'transition']
  const saved = chain.map((el) => props.map((k) => [k, el.style.getPropertyValue(k), el.style.getPropertyPriority(k)]))
  for (const el of chain) {
    el.style.setProperty('transform', 'none', 'important')
    el.style.setProperty('transition', 'none', 'important')
  }
  try { return fn() } finally {
    chain.forEach((el, i) => saved[i].forEach(([k, v, pr]) => (v ? el.style.setProperty(k, v, pr) : el.style.removeProperty(k))))
  }
}

// `inlineBox`, for a node that may sit on a tilted card: the box is measured
// where the page lays the text out, and `tf` is the matrix that carries it to
// where the card draws it. Each tilted ancestor turns about its own origin, in
// the space its parent lays out in, so the matrices compose from the innermost
// out; the box's own translation is what the composed map does to its corner.
function placeBox(node, root, rel, part) {
  const chain = tiltChain(node, root)
  if (!chain) return null
  if (!chain.length) return inlineBox(node, rel, part)
  const info = chain.map((el) => {
    const cs = getComputedStyle(el)
    return { m: new DOMMatrix(cs.transform), o: cs.transformOrigin.split(' ').map(parseFloat) }
  })
  return untilted(chain, () => {
    const b = inlineBox(node, rel, part)
    if (!b) return null
    let g = new DOMMatrix()
    chain.forEach((el, i) => {
      const r = el.getBoundingClientRect()
      const px = r.left + info[i].o[0], py = r.top + info[i].o[1]
      g = new DOMMatrix().translate(px, py).multiply(info[i].m).translate(-px, -py).multiply(g)
    })
    const q = new DOMPoint(b.x + rel.left, b.y + rel.top)
    const t = g.transformPoint(q)
    return { ...b, tf: `matrix(${g.a}, ${g.b}, ${g.c}, ${g.d}, ${t.x - q.x}, ${t.y - q.y})` }
  })
}

// The range over `text` inside `node` (case-insensitive, the first occurrence),
// or over all of the node's text with none (first text to last, so a pill's arrow
// after its label adds no line rectangle). Null when the text is not there.
function textRange(node, text) {
  const range = document.createRange()
  if (text == null) {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
    let first = null, last = null
    for (let t = walker.nextNode(); t; t = walker.nextNode()) if (t.data.trim()) { first ??= t; last = t }
    if (!first) { range.selectNodeContents(node); return range }
    range.setStart(first, 0)
    range.setEnd(last, last.data.length)
    return range
  }
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
  const parts = []
  let all = ''
  for (let t = walker.nextNode(); t; t = walker.nextNode()) { parts.push([t, all.length]); all += t.data }
  const at = all.toLowerCase().indexOf(String(text).toLowerCase())
  if (at < 0 || !text) return null
  const end = at + String(text).length
  const find = (pos, atEnd) => parts.find(([t, o]) => (atEnd ? pos > o && pos <= o + t.data.length : pos >= o && pos < o + t.data.length))
  const s0 = find(at, false), e0 = find(end, true)
  if (!s0 || !e0) return null
  range.setStart(s0[0], at - s0[1])
  range.setEnd(e0[0], end - e0[1])
  return range
}

// Where in a slot's `text` a click at `pt` landed (JP-155), as the index the box's caret
// takes: the page's own caret under the pointer, counted in non-space characters from
// where the slot's words start inside `node` (`words`: a part of a longer line, else all
// of the node's text), then stepped to the same count in the slot's text. Counting
// without spaces is the matcher's `squash`, since the page collapses runs of space and
// cases the type with CSS. The end of the text when the point is on no text of the node
// (a clamp's `…` overruns the count too), never a selection of all of it.
function caretAt(node, words, text, pt) {
  const end = text.length
  if (!pt || !end) return end
  const cp = document.caretPositionFromPoint?.(pt.x, pt.y)
  const hit = cp ? { n: cp.offsetNode, o: cp.offset } : (() => { const r = document.caretRangeFromPoint?.(pt.x, pt.y); return r && { n: r.startContainer, o: r.startOffset } })()
  const from = textRange(node, words)
  if (!hit || hit.n.nodeType !== 3 || !from || !node.contains(hit.n)) return end
  const nonSpace = (s) => s.replace(/\s+/g, '').length
  const before = (tn, off) => {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
    let sum = 0
    for (let t = walker.nextNode(); t; t = walker.nextNode()) {
      if (t === tn) return sum + nonSpace(t.data.slice(0, off))
      sum += nonSpace(t.data)
    }
    return null
  }
  const a = before(hit.n, hit.o), b = before(from.startContainer, from.startOffset)
  if (a == null || b == null || a < b) return end
  let n = a - b
  if (n > nonSpace(text)) return end
  for (let i = 0; i < end; i++) {
    if (n === 0) return i
    if (!/\s/.test(text[i])) n--
  }
  return end
}

// Every element that prints `sq` (a squashed copy) and has none inside it that
// does, in document order: the nodes a repeated copy stands on.
// A `data-markup` node (Backline's eyebrow number, which can print the very digits of a gig's day) is markup and no
// field's copy. It is dropped after the minimal test, so the row round it never stands in as a peer.
function minimalPeers(root, test) {
  const hits = [...root.querySelectorAll('*')].filter((e) => !e.closest('svg') && test(e) && e.getBoundingClientRect().width)
  return hits.filter((h) => !isMarkup(h) && !hits.some((o) => o !== h && h.contains(o)))
}

// The slot of `col` (a column's slots in row order) that the drawn node `a` is, when
// the nodes drawn (`drawn`, in document order) are fewer than the slots and read as
// the head of them: a pager or a carousel on the canvas, which is not live and so
// shows the first rows. Null when the drawn rows are not a head (a filter, a reorder).
function prefixSlot(col, drawn, a, prints) {
  const i = drawn.indexOf(a)
  return i >= 0 && drawn.length < col.length && drawn.every((e, j) => prints(e, col[j])) ? col[i] : null
}

// The inline slot a click on `target` (at `pt`) lands in, or null: the slot, the
// node it is printed on, and whether it is edited in a floating field. A node has
// to print exactly the slot's copy, or (INLINE_PART) hold it inside a longer line
// with the click on its own words; one that holds more (a bullet glyph before a
// label) would put the caret off the glyphs. Where several slots print the same
// words (each row's Valerie) the nth node is the nth slot, and where that cannot
// be told (the counts differ, or two fields print the same word) there is no
// slot, and the panel is the way in.
//
// Which node is meant is `e.target`'s, with one correction from the *stack* under
// the pointer (`elementsFromPoint`, top first). A box can lie over another field's
// text: Pop's title words stand across its kicker and location, so `e.target` is
// the title while the words clicked are the location's. Among the slots the stack
// holds, the one whose own text box under the pointer is the smallest wins, since
// small type sits on a display line's box and not the other way round; a pointer
// on no text box at all (a button's padding) keeps `e.target`'s. Measured on
// Grunge's and Pop's layout 1 (plans/inline-edit-all.md, Phase 0): every slot was
// reachable from `e.target` alone, so nothing painted over the copy needs the stack
// to be seen through — and a lower slot winning past a non-slot element on top was
// worse (a seal over a small-print line opened the line), so only slots compete.
function inlineFieldAt(sec, wrap, target, pt, themeName, artistName) {
  const root = wrap?.firstElementChild
  if (!root || !target) return null
  const slots = inlineSlots(sec, themeName, artistName)
  const seen = new Set()
  let exact = null
  const parts = slots.filter((sl) => sl.part)
  const framed = slots.filter((sl) => sl.lines.length)
  // A slot whose line the page draws is spoken for: the nodes that print its bare
  // copy (`Manchester` over a list of rows) belong to the fields left. Per line
  // and per field, the first rows are claimed as many times as nodes print it.
  let claims = null
  const claimed = (sl) => {
    if (!sl.lines.length) return false
    if (!claims) {
      claims = new Set()
      const byLine = new Map()
      for (const x of framed) for (const l of x.lines) { const q = squash(l); (byLine.get(q) ?? byLine.set(q, []).get(q)).push(x) }
      for (const [q, xs] of byLine) {
        const m = minimalPeers(root, (e) => squash(e.textContent) === q).length
        const seenIn = new Map()
        for (const x of xs) { const c = seenIn.get(x.group) ?? 0; if (c < m) claims.add(x); seenIn.set(x.group, c + 1) }
      }
    }
    return claims.has(sl)
  }

  const from = (start) => {
    if (isMarkup(start)) return null
    // The header's seal: the ring's text is the name twice over, and it turns, so
    // the whole disc is the target and the field floats beside it.
    const svg = sec.cat === 'header' ? start.closest?.('svg') : null
    if (svg) {
      const f = FIELDS.header.find((x) => x.k === 'badgeText')
      if (f && fieldShown(f, themeName, inlineDesign(sec, themeName))) {
        const outer = svg.parentElement?.closest('svg') ?? svg
        const value = fieldValue(sec, f, themeName, artistName) || artistName
        if (squash(outer.textContent).includes(squash(value))) return { f, k: 'badgeText', text: value, node: outer, float: true, group: 'header.badgeText' }
      }
      return null
    }

    // A marked node is its slot's, whatever else prints the same word.
    const mark = start.closest?.('[data-inline]')
    if (mark && root.contains(mark)) {
      const slot = slots.find((sl) => sl.k === mark.dataset.inline && sl.marked)
      return slot && tiltChain(mark, root) ? { ...slot, node: mark } : null
    }
    if (!exact) {
      exact = new Map()
      // The seal's badge text is the ring's, reached through its svg above; its copy is the
      // artist's name too, and must not make the Title ambiguous.
      for (const sl of slots) if (!sl.part && !sl.marked && sl.group !== 'header.badgeText') { const q = squash(sl.text); (exact.get(q) ?? exact.set(q, []).get(q)).push(sl) }
    }
    for (let a = start; a && a !== root.parentElement; a = a.parentElement) {
      if (seen.has(a)) break
      seen.add(a)
      const tc = a.textContent
      const sq = squash(tc)
      if (!sq) continue
      let here = exact.get(sq)?.filter((x) => !claimed(x))
      // Copy over its cap is drawn clamped, `Kai Mercer…` (`clampContent`), and is no
      // slot's exact words. A node whose whole text is a stem of one field's copy and
      // `…` is that field's, as the panel's focus box reads it (`findFieldNode`); a stem
      // shared by two fields is left alone.
      if (!here?.length && sq.endsWith('…') && sq.length - 1 >= FIELD_STEM_MIN) {
        const stem = sq.slice(0, -1)
        const hit = [...exact].filter(([q]) => q.length > stem.length && q.startsWith(stem)).flatMap(([, xs]) => xs.filter((x) => !claimed(x)))
        if (hit.length && new Set(hit.map((x) => x.group)).size === 1) here = hit
      }
      if (here?.length && a.getBoundingClientRect().width) {
        let pool = null
        if (new Set(here.map((x) => x.group)).size > 1) {
          // Two fields print the same words. Settled by what text can still say:
          // the copy as typed (`120 mi` is the stat, `120mi` the ring), else the
          // heading or title standing on the largest type among the nodes, as the
          // panel's focus box ranks them (JP-146).
          const lit = here.filter((x) => String(x.text).trim() === tc.trim())
          if (lit.length && new Set(lit.map((x) => x.group)).size === 1) here = lit
          else {
            // The media's list heading counts as one (Midcentury layout 2: its eyebrow and its list heading are both `Top tracks`,
            // 13 px over 34; `findFieldNode` ranks `listHeading` by its type the same way).
            const top = here.filter((x) => /\.(heading|title|listHeading)$/.test(x.group))
            if (top.length && new Set(top.map((x) => x.group)).size === 1) {
              const all = minimalPeers(root, (e) => squash(e.textContent) === sq)
              const size = (e) => parseFloat(getComputedStyle(e).fontSize)
              const big = all.reduce((m, e) => (size(e) > size(m) ? e : m), all[0])
              pool = (e) => (e === big) === (a === big)
              here = a === big ? top : here.filter((x) => !top.includes(x))
            }
          }
          if (new Set(here.map((x) => x.group)).size > 1) continue
        }
        const peers = minimalPeers(root, (e) => squash(e.textContent) === sq).filter((e) => !pool || pool(e))
        const n = peers.indexOf(a)
        let slot = here.length === 1 ? here[0] : peers.length === here.length && n >= 0 ? here[n] : null
        if (!slot && n >= 0 && here.length > 1 && here[0].row != null) {
          // Rows with the same copy, some drawn more than once (layout 3 stands a song in
          // a card per tag): the nth node is the nth draw of those rows, in page order.
          const seq = drawnSeq(sec, here[0].k, themeName)?.filter((r) => here.some((x) => x.row === r))
          if (seq?.length === peers.length) slot = here.find((x) => x.row === seq[n]) ?? null
        }
        if (!slot && n >= 0 && peers.length < here.length) {
          // A pager or carousel draws the first rows only. Where what is drawn of this
          // column reads as the head of its slots, the nth node is the nth slot.
          const col = slots.filter((x) => x.group === here[0].group && !x.part)
          const drawn = minimalPeers(root, (e) => col.some((x) => squash(x.text) === squash(e.textContent)))
          slot = prefixSlot(col, drawn, a, (e, x) => squash(e.textContent) === squash(x.text))
        }
        if (slot && tiltChain(a, root)) return { ...slot, node: a }
      }
      // A slot inside a longer line: found by the line it is printed in (`line`)
      // or by its own words, and chosen by the click being on them.
      const printsLine = (x) => x.lines.some((l) => squash(l) === sq)
      const cands = [...framed.filter(printsLine), ...parts.filter((sl) => !sl.lines.length
        && tc.toLowerCase().includes(String(sl.text).toLowerCase()) && ![...a.children].some((c) => c.textContent.toLowerCase().includes(String(sl.text).toLowerCase())))]
      for (const slot of cands) {
        const low = String(slot.text).toLowerCase()
        const lined = slot.lines.length > 0
        const same = lined ? slots.filter((x) => x.group === slot.group && printsLine(x)) : parts.filter((x) => x.group === slot.group && squash(x.text) === squash(slot.text))
        // A node that prints exactly another field's copy, or its line, is that
        // field's, not a peer of this one: an artist `Queen` is not "Dancing Queen"
        // (a title), nor `● Featured` the counter's `Featured`.
        const others = new Set(slots.filter((x) => x.group !== slot.group).flatMap((x) => [...(x.part ? [] : [squash(x.text)]), ...x.lines.map(squash)]))
        const peers = lined
          ? minimalPeers(root, (e) => squash(e.textContent) === sq)
          : minimalPeers(root, (e) => e.textContent.toLowerCase().includes(low)).filter((e) => !others.has(squash(e.textContent)))
        const n = peers.indexOf(a)
        let mine = same[n]
        if (n >= 0 && peers.length < same.length && !lined) {
          const col = parts.filter((x) => x.group === slot.group)
          const drawn = minimalPeers(root, (e) => col.some((x) => e.textContent.toLowerCase().includes(String(x.text).toLowerCase())))
            .filter((e) => !others.has(squash(e.textContent)))
          mine = prefixSlot(col, drawn, a, (e, x) => e.textContent.toLowerCase().includes(String(x.text).toLowerCase()))
        } else if (n >= 0 && peers.length < same.length && lined
          && slots.filter((x) => x.group === slot.group).slice(0, peers.length).every(printsLine)) {
          // A line drawn fewer times than rows print it, and the rows that open the column
          // are among them: the feature card's bare city (`Manchester`) under a list of
          // four rows in Manchester. The canvas is never live, so the card shows the first
          // row and the nth node is the nth of the rows that print the line (JP-158).
          mine = same[n]
        } else if (n >= 0 && peers.length < same.length && slot.pairLine && squash(slot.pairLine) === sq) {
          // The same, where the rows that open the column print different pair lines: a row
          // past the pager repeats a drawn row's `Manchester · 22:00` (JP-173). Where the
          // pair lines drawn read as the head of the column, the nth of them is the nth
          // row's. The pair line alone: layout 2's list prints `city · month · time` from
          // the second row (the first is its card's), so a head pairing there could be off
          // by one.
          const col = slots.filter((x) => x.group === slot.group && x.pairLine)
          const prints = (e, x) => squash(e.textContent) === squash(x.pairLine)
          const drawn = minimalPeers(root, (e) => col.some((x) => prints(e, x)))
          mine = prefixSlot(col, drawn, a, prints)
        } else if (lined && same.length === 1 && peers.length > 1) {
          // One slot, a line it is drawn on twice: Retro's byline and its pill both print a
          // lone `Hannah L.` once the role is emptied. Whichever node it is, it is that slot's.
          mine = same[0]
        } else if (!lined && same.length === 1 && [...a.children].some(isMarkup) && squash(ownText(a)) === squash(slot.text)) {
          // Backline's media counter (JP-198): a node whose own text is the field's copy, beside a number that is markup,
          // is that field's, however many longer lines on the page hold the word (a heading, `Our featured picks.`).
          mine = same[0]
        } else if (slot.every && !lined && same.length === 1 && peers.length > 1) {
          // One slot whose copy the page draws more than once (INLINE_PART's `every`): any of them is it.
          mine = same[0]
        } else if (same.length !== peers.length) mine = null
        if (n < 0 || !mine || mine !== slot) continue
        // The click has to be on the slot's own words (or just beside them).
        const rects = [...(textRange(a, slot.text)?.getClientRects() ?? [])]
        const near = !pt || rects.some((r) => pt.x >= r.left - 4 && pt.x <= r.right + 4 && pt.y >= r.top - 4 && pt.y <= r.bottom + 4)
        if (near && tiltChain(a, root)) return { ...slot, node: a }
      }
    }
    return null
  }

  const first = from(target)
  if (!pt || !first || first.float) return first
  let best = first, bestArea = textBoxUnder(first.node, pt)
  const stack = document.elementsFromPoint(pt.x, pt.y)
  for (const [i, start] of stack.entries()) {
    if (start === target || !root.contains(start)) continue
    // Text under something opaque (the card in front of it in the media fan) is not
    // what the pointer is on, whatever its box holds.
    if (stack.slice(0, i).some((e) => root.contains(e) && !start.contains(e) && paintsOver(e))) continue
    const hit = from(start)
    const area = hit && !hit.float ? textBoxUnder(hit.node, pt) : Infinity
    if (area < bestArea) { best = hit; bestArea = area }
  }
  // The other way about: copy that is no slot (a bullet the markup adds) and whose
  // text box is the pointer's, smaller than the slot's, is what was clicked. Pop
  // lifts the testimonials' heading over its kicker, so the heading's box holds the
  // lower half of the kicker's `●`. Only text the click is strictly on counts, and
  // not text the slot's own node holds or sits in.
  if (!Number.isFinite(bestArea)) return best
  for (const [i, el] of stack.entries()) {
    if (!root.contains(el) || best.node.contains(el) || el.contains(best.node)) continue
    if (stack.slice(0, i).some((e) => root.contains(e) && !el.contains(e) && paintsOver(e))) continue
    if (ownTextBoxUnder(el, pt) < bestArea && !from(el)) return null
  }
  return best
}

// Like `textBoxUnder`, for the text nodes `el` holds itself and with no margin.
function ownTextBoxUnder(el, pt) {
  const range = document.createRange()
  let best = Infinity
  for (const t of el.childNodes) {
    if (t.nodeType !== 3 || !t.data.trim()) continue
    range.selectNodeContents(t)
    for (const q of range.getClientRects()) {
      if (pt.x >= q.left && pt.x <= q.right && pt.y >= q.top && pt.y <= q.bottom) best = Math.min(best, q.width * q.height)
    }
  }
  return best
}

// Whether `el` paints a ground of its own (a colour that is mostly opaque, or an
// image or gradient), which hides what lies under it.
function paintsOver(el) {
  const cs = getComputedStyle(el)
  if (cs.backgroundImage !== 'none') return true
  const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/)
  if (!m) return false
  const a = m[1].split(/[ ,/]+/)[3]
  return a == null || parseFloat(a) >= 0.5
}

// The area of the smallest line box of `node`'s text that holds `pt` (within a few
// px), or Infinity when none does. Each text node's own range: a range over
// elements would add their boxes.
function textBoxUnder(node, pt, pad = 3) {
  const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  let best = Infinity
  for (let t = w.nextNode(); t; t = w.nextNode()) {
    if (!t.data.trim()) continue
    range.selectNodeContents(t)
    for (const q of range.getClientRects()) {
      if (pt.x >= q.left - pad && pt.x <= q.right + pad && pt.y >= q.top - pad && pt.y <= q.bottom + pad) best = Math.min(best, q.width * q.height)
    }
  }
  return best
}

// Where `node`'s text paints, in the box's own terms: the union of its line
// rectangles, not the node's box, which a pill's padding or a flex-centred
// button leaves well away from the glyphs. A range's rectangles are the font's
// content area, and a line box is `line-height` tall, so the top is moved by
// half the difference. `part` narrows it to the words of a slot inside a longer
// line. Null when nothing is drawn. `rel` is the section's origin on screen.
function inlineBox(node, rel, part) {
  const range = textRange(node, part)
  if (!range) return null
  const rects = [...range.getClientRects()].filter((r) => r.width && r.height)
  if (!rects.length) return null
  let l = Infinity, t = Infinity, r = -Infinity
  const tops = new Set()
  for (const q of rects) { l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); tops.add(Math.round(q.top)) }
  const cs = getComputedStyle(node)
  const H = rects[0].height
  const lh = parseFloat(cs.lineHeight)
  const L = Number.isFinite(lh) ? lh : H
  // A little room either side, so a measure that is a fraction short does not
  // wrap the line; a centred or right-aligned line keeps its edge.
  const align = cs.textAlign
  const slack = 2
  const x = align === 'center' ? l - slack / 2 : align === 'right' || align === 'end' ? l - slack : l
  return { x: x - rel.left, y: t - (L - H) / 2 - rel.top, w: r - l + slack, h: tops.size * L, lh: L }
}

// A field beside copy that a straight box cannot sit on (a tilted card's text,
// the seal): under the node's bounding box, kept inside the section.
function floatBox(node, rel, wide) {
  const r = fieldRect(node)
  const w = Math.min(wide ? 320 : 240, Math.max(160, r.width), rel.width - 16)
  const x = Math.max(8, Math.min(r.left + r.width / 2 - w / 2 - rel.left, rel.width - w - 8))
  const h = wide ? 76 : 30
  const below = r.bottom - rel.top + 8
  const y = below + h > rel.height - 4 ? Math.max(4, r.top - rel.top - h - 8) : below
  return { x, y, w, h, lh: 0 }
}

// The box over the text: transparent type and a visible caret on top of the
// real node, so the page keeps drawing the copy itself (two tones, case and
// all) and the caret sits where the glyphs are, in the node's own face. It is
// a textarea so copy that wraps on the page wraps the same way here.
// A floating field (`ed.float`) is an ordinary field with visible type instead.
// Some boxes are not committed empty: the name, and a list item or a cell, whose
// removal would unmount the node under the box. Such a draft is held here, and
// the page keeps what it had; the panel removes or clears.
function InlineEditor({ ed, value, cap, row, onChange, onRevert, onClose }) {
  const [draft, setDraft] = useState(null)
  // What was just typed, kept while the page's value only differs by the spaces around it: a list item
  // and a price's lead or tail are trimmed when read back, so a space typed at the end of a word
  // (`Very `) would be taken out of the box before the next letter, and no two words could be typed.
  const [typed, setTyped] = useState(null)
  // A comma typed into a comma-list item is run into a space by the write (slotWrite), the one
  // separator the page splits on; saying so beats the key silently not taking (JP-169).
  const [comma, setComma] = useState(false)
  // A gig's day may stand at a lone `0` (the head of `05`) while the box is open; on leaving it gives back
  // the last real day it held, or empties (the panel's `settleDay`).
  const isGigDay = ed.k === 'gigs' && ed.row != null && ed.col === 'day'
  const lastDay = useRef(isGigDay && gigDayOk(value) ? String(value).trim() : '')
  const closeSettled = () => { if (isGigDay && shown && !gigDayOk(shown)) onChange(lastDay.current); onClose() }
  const held = (ed.f.k === 'title' && ed.cat === 'header') || ed.item != null || ed.row != null
  const shown = draft ?? (typed !== null && typed.trim() === value.trim() ? typed : value)
  const note = held && draft !== null
    ? (ed.item != null ? 'Remove an item in the panel' : ed.row != null ? 'Clear it in the panel' : 'Your name is required')
    : comma ? 'A comma starts a new item. Add one in the panel.' : null
  // A caret at the clicked character, as in any text field (JP-155), not the whole text selected: a
  // first key would replace all of it. `ed.at` is fixed for the box's life, so this stays one callback.
  const focusIn = useCallback((el) => { if (el) { el.focus(); const a = Math.min(ed.at ?? el.value.length, el.value.length); el.setSelectionRange(a, a) } }, [ed.at])
  // A field whose text the page sets with its line breaks kept (`white-space:
  // pre-*`, the footer's statement) takes Enter as a break and closes on
  // ⌘/Ctrl+Enter. Every other box closes on Enter and takes none, area fields
  // included: the page runs a break there into a space, so a break typed would
  // show in the box and nowhere else.
  const multi = ed.nl && ed.item == null
  const style = ed.float
    ? {
      position: 'absolute', left: ed.x, top: ed.y, width: ed.w, height: ed.h, zIndex: 23, boxSizing: 'border-box',
      margin: 0, padding: '5px 9px', border: '2px solid #2B6BE4', borderRadius: '8px', outline: 0, resize: 'none',
      background: '#FFFFFF', color: '#1B1A17', font: '500 13px/1.35 Inter, system-ui, sans-serif',
      boxShadow: '0 6px 18px rgba(20,18,12,.25)', textTransform: 'none', letterSpacing: 'normal',
    }
    : {
      position: 'absolute', left: ed.x, top: ed.y, width: ed.w, height: ed.h, zIndex: 22,
      boxSizing: 'border-box', margin: 0, padding: 0, border: 0, outline: 0, background: 'transparent',
      resize: 'none', overflow: 'hidden', color: 'transparent', caretColor: ed.caret, ...ed.css,
      ...(ed.tf ? { transform: ed.tf, transformOrigin: '0 0' } : null),
    }
  return (
    <>
      <textarea
        ref={focusIn} className={ed.float ? undefined : 'inline-edit'} data-inline-edit="" data-inline-slot={ed.id} data-inline-float={ed.float ? '' : undefined} value={shown} aria-label={ed.label} rows={1} spellCheck={false}
        maxLength={cap?.chars ?? undefined} onClick={stopE}
        onChange={(e) => {
          let v = multi ? e.target.value : e.target.value.replace(/\s*\n\s*/g, ' ')
          // A gig's month and day take what the date reads (gigPart); a refused key leaves the box as it was.
          if (ed.k === 'gigs' && ed.row != null && (ed.col === 'month' || ed.col === 'day' || ed.col === 'year')) {
            v = gigPart(ed.col, v, shown, row)
            if (isGigDay && gigDayOk(v)) lastDay.current = String(v).trim()
            if (v === shown && e.target.value !== shown) return
          }
          setComma(ed.item != null && (ed.row != null ? ROW_LISTS[ed.col] : ed.f.list) === ',' && v.includes(','))
          if (cap?.num != null && capExcess(v, { num: cap.num }) > capExcess(shown, { num: cap.num })) return
          if (held && !v.trim()) setDraft(v)
          else { setDraft(null); setTyped(v); onChange(v) }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (!multi || e.metaKey || e.ctrlKey)) { e.preventDefault(); closeSettled() }
          else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onRevert(); onClose() }
        }}
        onBlur={closeSettled}
        style={style}
      />
      <div style={{ position: 'absolute', left: ed.x, top: ed.y + ed.h + 8, zIndex: 24, pointerEvents: 'none', display: note || capCount(shown, cap ?? {}) ? 'block' : 'none',
        background: '#FFFFFF', borderRadius: '6px', padding: '3px 8px', boxShadow: '0 4px 14px rgba(20,18,12,.2)' }}>
        {note ? <p style={{ ...COUNT_LINE, textAlign: 'left', color: '#6B685E' }}>{note}</p> : cap ? <CharCount value={shown} cap={cap} /> : null}
      </div>
    </>
  )
}

// The part of the canvas scroller the artist can see: all of it, unless
// `covered` (a phone with a drawer open over the canvas: the Edit drawer or
// the Sections / Theme sheet), when only the top 16vh is left free. A phone
// with no drawer open sees the whole scroller (JP-151).
function canvasBand(scroller, covered) {
  const sr = scroller.getBoundingClientRect()
  return { top: sr.top, bottom: covered ? Math.min(sr.bottom, window.innerHeight * 0.16) : sr.bottom }
}

// Brings `node` (or, with none, its section `wrap`) into the canvas scroller's
// visible band, only when it is not there already. A section counts as
// in view only when a real share of it is: at least half the band, or all of
// it if it is shorter (JP-150: a 69px strip of a tall section is not in view).
function scrollFieldIntoView(scroller, wrap, node, covered) {
  const { top: bandTop, bottom: bandBottom } = canvasBand(scroller, covered)
  const r = (node ? fieldRect(node) : wrap.getBoundingClientRect())
  const inView = node
    ? r.top >= bandTop + 16 && r.top <= bandBottom - Math.min(r.height, 48) - 8
    : Math.min(r.bottom, bandBottom) - Math.max(r.top, bandTop) >= Math.min(r.height, (bandBottom - bandTop) / 2)
  if (inView) return
  const want = node ? bandTop + (covered ? 12 : Math.max(24, (bandBottom - bandTop) * 0.3)) : bandTop + 16
  scroller.scrollTo({ top: Math.max(0, scroller.scrollTop + r.top - want), behavior: 'smooth' })
}

// A section picked in the sidebar is brought to the top of the canvas's visible
// band, always (not only when out of view, unlike `scrollFieldIntoView`): the
// click is the artist asking to see it. The header goes to the very top so the
// canvas padding shows. The composed row's right cell is sticky, so its own
// top is wherever it has stuck; the grid row it sits in is measured instead.
function scrollToSection(scroller, id, first, covered) {
  const wrap = scroller?.querySelector(`[data-sid="${id}"]`)
  if (!wrap) return
  const cell = wrap.parentElement
  const seat = cell && getComputedStyle(cell).position === 'sticky' && cell.parentElement ? cell.parentElement : wrap
  const { top: bandTop } = canvasBand(scroller, covered)
  const want = first ? 0 : Math.max(0, scroller.scrollTop + seat.getBoundingClientRect().top - (bandTop + 16))
  if (Math.abs(want - scroller.scrollTop) < 4) return
  scroller.scrollTo({ top: want, behavior: 'smooth' })
}

// A moved section keeps its place on screen. `markFollow` notes where the
// section stands in the canvas scroller before the move; `followSection` runs
// once the new order is laid out and scrolls by however far it travelled, so
// its toolbar stays under the pointer and a second click carries on. A section
// that was out of view (a move from the sidebar) is scrolled to instead.
function markFollow(scroller, id, covered) {
  const wrap = scroller?.querySelector(`[data-sid="${id}"]`)
  if (!wrap) return null
  const band = canvasBand(scroller, covered)
  const r = wrap.getBoundingClientRect()
  return { id, offset: r.top - band.top, seen: r.top < band.bottom && r.bottom > band.top }
}

function followSection(scroller, mark, covered) {
  const wrap = scroller?.querySelector(`[data-sid="${mark.id}"]`)
  if (!wrap) return
  if (!mark.seen) { scrollFieldIntoView(scroller, wrap, null, covered); return }
  const now = wrap.getBoundingClientRect().top - scroller.getBoundingClientRect().top
  scroller.scrollTop += now - mark.offset
}

/* ------------------------------------------------------------------ *
 * §5–§9 The builder
 * ------------------------------------------------------------------ */

export default function EncoreBuilder({ artistName: profileName = 'Kai Mercer', startTheme = 'Picker' }) {
  const uidRef = useRef(100)
  const isMobile = useIsMobile()
  const tabletCap = useTabletCap()

  const buildPage = useCallback((defs) =>
    defs.map(([cat, arch]) => ({ id: ++uidRef.current, cat, arch, c: {} })), [])

  const [st, setSt] = useState(() => {
    const ti = THEMES.map((t) => t.name).indexOf(startTheme)
    const base = {
      device: 'desktop', add: null, menuFor: null,
      hoverId: null, selectedId: null,
      sheet: null, editSheet: false,
      // §6.2 — whether the header setup modal is still running.
      onboard: false,
      // The publish success dialog. The tab it opens is held in a ref, not
      // in state: nothing renders from it.
      published: false,
      // Preview: the published page, live, in an overlay over the editor.
      preview: false,
      // The last deleted section of each category, as `{ arch, c, at, before }`,
      // so adding that category again brings its content back (uploads
      // included, as the data URIs they are) to the seat it left: `before` is
      // the category it stood before, `at` its index. Keys are only ever
      // categories *not* on the page: re-adding, Undo and Start fresh all
      // consume the entry.
      removed: {},
    }
    return ti >= 0
      ? { ...base, stage: 'editor', theme: ti, sections: buildPage(EXAMPLE_PAGE) }
      : { ...base, stage: 'template', theme: 0, sections: [] }
  })

  const patch = useCallback((p) => setSt((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p) })), [])

  // §9.2 — one toast at a time; the timer resets on each new one.
  //
  // `action` ({ label, run }) adds a button to the pill — the delete toast's
  // Undo. Such a toast lives longer, since it asks for a decision rather than
  // reporting one, but it is still replaced by the next toast like any other:
  // what it would undo is kept in `st.removed` either way, so a toast bumped
  // early costs the shortcut, not the content.
  const toastRef = useRef(null)
  const toast = useCallback((msg, action) => {
    if (toastRef.current !== null) sonnerToast.dismiss(toastRef.current)
    toastRef.current = sonnerToast.custom((id) => (
      <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
        <span style={{
          background: '#1B1A17', color: '#FFFFFF', fontSize: '13px', fontWeight: 700,
          padding: action ? '6px 6px 6px 22px' : '12px 22px', borderRadius: '99px', boxShadow: '0 12px 30px rgba(20,18,12,.3)',
          maxWidth: '92vw', textAlign: 'center', animation: 'fadeIn .25s ease',
          display: 'flex', alignItems: 'center', gap: '14px', pointerEvents: 'auto',
        }}>
          {msg}
          {action && (
            <button
              type="button"
              onClick={(e) => {
                stopE(e)
                action.run()
                sonnerToast.dismiss(id)
                if (toastRef.current === id) toastRef.current = null
              }}
              className="hover:bg-white/25"
              style={{
                flex: 'none', border: 0, borderRadius: '99px', background: 'rgba(255,255,255,.14)',
                color: '#FFFFFF', fontSize: '13px', fontWeight: 700, padding: '6px 14px', cursor: 'pointer',
              }}
            >{action.label}</button>
          )}
        </span>
      </div>
    ), { duration: action ? 6000 : 2400, unstyled: true })
  }, [])

  const T = THEMES[st.theme]
  const sections = st.sections
  const toastTop = isMobile && !!(st.add || st.sheet || st.editSheet)
  const toastOffset = !isMobile ? '28px'
    : toastTop ? 'calc(12px + env(safe-area-inset-top))'
    : 'calc(72px + env(safe-area-inset-bottom))'

  // The artist's name is the header's Title: the prop only seeds it. Every
  // other reading — the nav brand, the initials placeholders, the bio and
  // player bylines, the badge, the small print, the published tab's <title>
  // and the site address — follows what the artist typed there. The Title is
  // required (JP-050): NameInput never commits an empty one, so the prop is
  // read only while the key is absent, which is a fresh page.
  const artistName = nameOf(sections.find((s) => s.cat === 'header')?.c.title, profileName)
  // And the header's Kicker and Location are the artist's too (F1): sectionVm
  // hands them to every other section that prints a role or a home town.
  const identity = headerIdentity(sections)
  const tiers = pageTiers(sections, T.name)
  const email = pageEmail(sections)
  const present = sections.map((s) => s.cat)

  // §5.5 — a real phone forces mobile canvas sizing at full width.
  // The device the canvas actually draws: the toggle, capped at tablet in a
  // window too narrow for the desktop frame.
  const device = tabletCap && st.device === 'desktop' ? 'tablet' : st.device
  const Z = isMobile ? { ...SIZES.mobile, canvasW: '100%' } : SIZES[device]

  // A panel field walks the canvas to what it prints. The mapping is
  // by text, in builder chrome, so `EncoreSection` carries no field markers:
  // `focusF` is the focused field's section and printed copy, `focusBox` the
  // box round that copy, in its section's own coordinates.
  const canvasRef = useRef(null)
  // The desktop canvas is the 1180 frame only in a window wide enough for it: the card is
  // `width: 100%` of what the sidebar leaves, so a 1440 window draws the page 1088 wide, and
  // layout 1, whose root is an aspect ratio, is 566 tall there, not 614. The header's title
  // fit reads that width (`deskW`, plans/header-fit.md); every other caller is the frame.
  const [deskW, setDeskW] = useState(null)
  useEffect(() => {
    const el = canvasRef.current
    if (!el) return undefined
    const read = () => {
      const cs = getComputedStyle(el)
      setDeskW(Math.round(el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)))
    }
    const ro = new ResizeObserver(read)
    ro.observe(el)
    read()
    return () => ro.disconnect()
  }, [st.stage])
  const [focusF, setFocusF] = useState(null)
  const [focusBox, setFocusBox] = useState(null)
  // The node a canvas click opened the inline editor on: with a label that repeats (each
  // tier's Book pill) the panel's single match is not the one that was clicked. It is the
  // box's node only while that editor is open (`refit`), and it is dropped whenever the
  // editor closes or a panel field takes the focus (JP-165): left set, every later panel
  // field of the section was boxed on the last canvas click.
  const inlineNode = useRef(null)

  const onFocusField = useCallback((sid, f, val, typing) => {
    inlineNode.current = null
    const text = (f.type === undefined || f.type === 'area' || f.type === 'url' || f.type === 'email') && typeof val === 'string' ? val : ''
    // A photo field has no copy to find: it walks the canvas to the picture, by its `data-photo` mark.
    const photo = f.type === 'image' || f.type === 'images' ? f.k : null
    setFocusF({ sid, text, key: f.k, photo })
    if (typing) return
    const scroller = canvasRef.current
    const wrap = scroller?.querySelector(`[data-sid="${sid}"]`)
    if (!wrap) return
    scrollFieldIntoView(scroller, wrap, text ? findFieldNode(wrap.firstElementChild, text, f.k) : photo ? photoNodeOf(wrap.firstElementChild, photo) : text, isMobile)
  }, [isMobile])
  const onBlurField = useCallback(() => { inlineNode.current = null; setFocusF(null) }, [])

  // Inline editing (inlineSlots): the box over the clicked text. Its own state,
  // not derived from `focusBox`, because an emptied Title has no node to box
  // and the editor has to stay up while the page keeps the last name.
  const [inline, setInline] = useState(null)
  const closeInline = useCallback(() => { inlineNode.current = null; setInline(null); setFocusF(null) }, [])
  const startInline = (sec, wrap, hit, pt) => {
    const w = wrap.getBoundingClientRect()
    const wide = hit.text.length > 44
    const words = !hit.float && (hit.part || hit.lines?.length) ? hit.text : null
    const b = hit.float ? floatBox(hit.node, w, wide) : placeBox(hit.node, wrap.firstElementChild, w, words)
    if (!b) return false
    // The box is typed in the face the words are drawn in: for copy inside a longer
    // line that is the element holding them (a month in its own uppercase span),
    // not the line's.
    const from = words && textRange(hit.node, words)?.startContainer
    const styled = from?.parentElement || hit.node
    const cs = getComputedStyle(styled)
    // The caret is the colour of the element holding the first of the words, so a
    // two-tone line's accent lead is its own, and a pill's trailing arrow disc, whose
    // colour is the pill's ground, is not (an invisible caret on a Book pill).
    const lead = from?.nodeType === Node.TEXT_NODE ? from : document.createTreeWalker(styled, NodeFilter.SHOW_TEXT, { acceptNode: (t) => (t.data.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) }).nextNode()
    const tone = getComputedStyle(lead?.parentElement ?? styled).color
    inlineNode.current = hit.node
    // The caret is read off the page before the box mounts; a floating field has no copy under it.
    const at = hit.float ? hit.text.length : caretAt(hit.node, words, hit.text, pt)
    setFocusF({ sid: sec.id, text: hit.text, key: hit.k })
    setInline({
      sid: sec.id, id: hit.id ?? slotId(sec, hit), cat: sec.cat, f: hit.f, k: hit.k, row: hit.row, col: hit.col, sub: hit.sub, item: hit.item, part: hit.part || !!hit.lines?.length, float: hit.float,
      label: hit.row != null ? `${hit.f.l}: ${hit.col}` : hit.f.l, raw: sec.c[hit.k], nl: !hit.float && /^pre/.test(cs.whiteSpace),
      cap: slotCap(sec, hit, sections, T.name),
      x: b.x, y: b.y, w: b.w, h: b.h, tf: b.tf, caret: tone, at,
      css: {
        fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, fontStyle: cs.fontStyle,
        fontVariationSettings: cs.fontVariationSettings,
        lineHeight: `${b.lh}px`, letterSpacing: cs.letterSpacing, textTransform: cs.textTransform,
        textAlign: cs.textAlign, whiteSpace: cs.whiteSpace, textWrap: cs.textWrap, overflowWrap: cs.overflowWrap,
        wordBreak: cs.wordBreak, textIndent: '0px',
      },
    })
    return true
  }
  // The text cursor says a click edits: any section's copy (JP-154), looked up at most
  // every 120ms (findFieldNode reads the whole section). A photo's pointer and box show on
  // any section too, since a click on a photo opens it from any section.
  const hoverProbe = useRef(0)
  const probeInline = (e, sec) => {
    const now = performance.now()
    if (now - hoverProbe.current < 120) return
    hoverProbe.current = now
    const wrap = e.currentTarget
    const { text, photo: ph } = targetAt(sec, wrap, e.target, { x: e.clientX, y: e.clientY })
    if (text) { wrap.style.cursor = 'text'; setPhotoHover(null); return }
    // Not copy: a photo says a click edits it with a pointer and a thin box round the part that shows.
    wrap.style.cursor = ph ? 'pointer' : ''
    const b = ph && photoBox(ph.node, wrap.firstElementChild, wrap.getBoundingClientRect())
    const next = b ? { sid: sec.id, id: ph.id, ...b } : null
    setPhotoHover((p) => (p === next || (p && next && p.sid === next.sid && p.id === next.id && p.x === next.x && p.y === next.y && p.w === next.w && p.h === next.h && p.tf === next.tf) ? p : next))
  }

  // Photos on the canvas (photoSlots): a filled one opens the image editor on it, with Upload
  // another inside; an empty one has nothing to crop yet, so it opens the file picker, and the
  // editor follows the pick. Cancel writes nothing, as the panel's controls do.
  const [photoHover, setPhotoHover] = useState(null)
  // What a click at `pt` in the section `sec` means: its copy, else its photo. A text
  // node that wraps the picture under the pointer (a gallery tile whose only copy is its
  // heading's wrapper) is not the click's: the picture is.
  const targetAt = (sec, wrap, target, pt) => {
    const text = inlineFieldAt(sec, wrap, target, pt, T.name, artistName)
    const photo = photoFieldAt(sec, wrap, pt, T.name)
    return text && photo && text.node?.contains(photo.node) ? { text: null, photo } : { text, photo: text ? null : photo }
  }
  const photoFile = useRef(null)
  const photoPick = useRef(null)
  // The frame the editor opens on: the field's largest photo on the canvas as drawn now, else its declared aspect.
  // A function, so it is read when the editor is asked for, not when the handler was made.
  const photoAspect = (sid, k, fallback) => () => photoAspectOf(canvasRef.current?.querySelector(`[data-sid="${sid}"]`)?.firstElementChild, k, fallback)
  const photoPut = (sec, slot) => (url) => { const [k, v] = photoWrite(sec, slot, url, T.name); api.setContent(sec.id, k, v) }
  // A picked or dropped file goes through the editor first, as the panel's drop zone has it; one file, the first.
  const frameFile = (files, put, aspect, whole) => {
    const v = vetImages(files ? [...files].slice(0, 1) : [], toast)
    if (!v) return
    v.ok.forEach((f) => readImage(f, (src) => editImages([{ src, aspect, whole, onApply: put }])))
  }
  const startPhoto = (sec, slot) => {
    setPhotoHover(null)
    const put = photoPut(sec, slot)
    const aspect = photoAspect(sec.id, slot.k, slot.aspect)
    const whole = keepsWhole(sec.cat, slot.k)
    if (slot.empty) { photoPick.current = { put, aspect, whole }; photoFile.current?.click() }
    else editImages([{ src: slot.value, aspect, whole, edit: true, onApply: put }])
  }
  // A file dropped on a section's photo replaces it, where a click would open it (the panel's
  // drop zone, from the picture). Only a drag that carries files is the canvas's: a text drag is left alone.
  // Every such drag over the section is cancelled, a photo under it or not, or the browser opens the
  // file in this tab and the page is gone.
  const hasFiles = (e) => [...(e.dataTransfer?.types ?? [])].includes('Files')
  const dropOver = (e, sec) => {
    if (!hasFiles(e)) return
    e.preventDefault()
    const ph = photoFieldAt(sec, e.currentTarget, { x: e.clientX, y: e.clientY }, T.name)
    e.dataTransfer.dropEffect = ph ? 'copy' : 'none'
    const b = ph && photoBox(ph.node, e.currentTarget.firstElementChild, e.currentTarget.getBoundingClientRect())
    const next = b ? { sid: sec.id, id: ph.id, ...b } : null
    setPhotoHover((p) => (p === next || (p && next && p.sid === next.sid && p.id === next.id && p.x === next.x && p.y === next.y && p.w === next.w && p.h === next.h && p.tf === next.tf) ? p : next))
  }
  const dropFile = (e, sec) => {
    if (!hasFiles(e)) return
    e.preventDefault()
    setPhotoHover(null)
    const ph = photoFieldAt(sec, e.currentTarget, { x: e.clientX, y: e.clientY }, T.name)
    if (!ph) return
    patch({ selectedId: sec.id, menuFor: null })
    frameFile(e.dataTransfer.files, photoPut(sec, ph), photoAspect(sec.id, ph.k, ph.aspect), keepsWhole(sec.cat, ph.k))
  }

  // The box follows the copy as it is typed, wraps, or changes width, and as the
  // canvas scrolls under a sticky card (the form's layout-2 card, the composed
  // row's cell), which moves inside its section while the section's origin does not.
  const refit = () => {
    const wrap = focusF && canvasRef.current?.querySelector(`[data-sid="${focusF.sid}"]`)
    // Only while the inline editor is open on this very field: a leftover node is no one's box.
    const editing = inline && inline.sid === focusF?.sid && inline.k === focusF.key
    const mine = editing && inlineNode.current?.isConnected && wrap?.contains(inlineNode.current) ? inlineNode.current : null
    const node = wrap && focusF.text ? mine ?? findFieldNode(wrap.firstElementChild, focusF.text, focusF.key)
      : wrap && focusF.photo ? photoNodeOf(wrap.firstElementChild, focusF.photo) : null
    if (!node) { setFocusBox(null); return }
    const w = wrap.getBoundingClientRect()
    const pb = focusF.photo && !focusF.text ? photoBox(node, wrap.firstElementChild, w, 5) : null
    const r = pb ? null : fieldRect(node)
    const next = pb ? { sid: focusF.sid, ...pb } : { sid: focusF.sid, x: r.left - w.left, y: r.top - w.top, w: r.width, h: r.height }
    setFocusBox((p) => (p && p.sid === next.sid && p.x === next.x && p.y === next.y && p.w === next.w && p.h === next.h && p.tf === next.tf ? p : next))
    // The inline editor sits on the same node, and grows and shrinks with it. A
    // floating field stays where it opened.
    setInline((p) => {
      if (!p || p.sid !== focusF.sid || p.k !== focusF.key || p.float) return p
      const b = placeBox(node, wrap.firstElementChild, w, p.part ? focusF.text : null)
      return !b || (p.x === b.x && p.y === b.y && p.w === b.w && p.h === b.h && p.tf === b.tf) ? p : { ...p, x: b.x, y: b.y, w: b.w, h: b.h, tf: b.tf }
    })
  }
  useLayoutEffect(refit, [focusF, st.sections, device, st.theme])
  const refitRef = useRef(refit)
  refitRef.current = refit
  useEffect(() => {
    const sc = canvasRef.current
    if (!focusF || !sc) return undefined
    let raf = 0
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => refitRef.current()) }
    sc.addEventListener('scroll', on, { passive: true })
    return () => { sc.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [focusF])

  // A box belongs to the section whose panel is open.
  useEffect(() => { if (focusF && focusF.sid !== st.selectedId) setFocusF(null) }, [focusF, st.selectedId])
  // And so does an inline editor; a phone's drawer covers the canvas, so none there.
  useEffect(() => { if (inline && (inline.sid !== st.selectedId || isMobile)) closeInline() }, [inline, st.selectedId, isMobile, closeInline])

  // §4.8 — nav links follow the optional sections currently on the page, and
  // carry the category as the anchor the published page scrolls to (§4.3a).
  const navSections = navSectionsOf(sections.map((s) => s.cat))

  /* ---- publish ----------------------------------------------------- */

  const pubWin = useRef(null)
  const pubRoot = useRef(null)

  const closePublished = useCallback(() => {
    // Unmount before the window goes: a root left mounted in a closed
    // document throws on the next state update from a resize listener.
    if (pubRoot.current) pubRoot.current.unmount()
    pubRoot.current = null
    pubWin.current = null
  }, [])

  useEffect(() => closePublished, [closePublished])

  const openPublished = useCallback(() => {
    const open = pubWin.current && !pubWin.current.closed

    // window.open has to happen inside the click or the popup blocker eats
    // it, so it cannot wait behind anything asynchronous.
    //
    // Served over http(s), the tab opens on `public/published.html`, an empty
    // same-origin page, not on about:blank: a window with no address sends no
    // Referer, and YouTube refuses an embed without one (Error 153), so the
    // gallery's player would never play. The file:// build has no such page
    // to open (the single file is all there is), so it keeps about:blank and
    // the YouTube row stays a picture of a player that cannot start there.
    const real = /^https?:$/.test(location.protocol)
    const win = open ? pubWin.current
      : window.open(real ? `${import.meta.env.BASE_URL}published.html` : '', '_blank')
    if (!win) { toast('Allow pop-ups to open your published site'); return }

    const render = () => {
      // Publishing again re-renders the tab that is already open rather than
      // piling up tabs — the edit-and-republish loop is the demo.
      pubRoot.current?.render(
        <PublishedPage
          themeIdx={st.theme} sections={st.sections} artistName={artistName} win={win}
        />,
      )
      win.focus()
      patch({ published: false })
    }

    if (open) {
      win.document.documentElement.style.background = pageGroundOf(THEMES[st.theme])
      win.document.title = artistName
      render()
      return
    }

    // A window opened on an address has not loaded it yet: its document is
    // still the initial about:blank until the navigation commits, and anything
    // written there is thrown away with it. Wait until it has, then dress it.
    // The tab is held in the ref at once, so a second click focuses it and the
    // root arrives with the load.
    //
    // And it has to be *our* page. Where `published.html` is not deployed the
    // host answers with its own 404, whose CSP blocks the fonts and the
    // YouTube iframe, and a document's CSP cannot be shaken off from inside
    // it (JP-134). Such a tab is sent to about:blank instead, which inherits
    // the opener's origin and none of the host's policy: the page renders
    // properly, only the YouTube row cannot start, as under file://.
    pubWin.current = win
    let fellBack = false
    const dress = () => {
      if (win.closed) { closePublished(); return }
      if (win.location.href === 'about:blank' && real && !fellBack) { setTimeout(dress, 15); return }
      if (fellBack ? win.location.href !== 'about:blank' : !win.document.body) { setTimeout(dress, 15); return }
      if (real && !fellBack && !win.document.querySelector('meta[name="encore-published"]')) {
        fellBack = true
        win.location.replace('about:blank')
        toast('published.html is not deployed here, so YouTube cannot play on this page')
        setTimeout(dress, 15)
        return
      }
      if (!win.document.body) { setTimeout(dress, 15); return }
      pubRoot.current = createRoot(dressPublishedWindow(win, artistName, pageGroundOf(THEMES[st.theme])))
      win.addEventListener('pagehide', closePublished)
      render()
    }
    dress()
  }, [artistName, closePublished, patch, st.sections, st.theme, toast])

  /* ---- preview ------------------------------------------------------ */

  const previewBtn = useRef(null)
  const openPreview = useCallback(() => {
    patch({ preview: true, menuFor: null })
    if (!previewHinted) {
      previewHinted = true
      toast('Galleries, filters and links work here, as they will when published.')
    }
  }, [patch, toast])
  const exitPreview = useCallback(() => {
    patch({ preview: false })
    // The editor is inert until this render lands; the button takes focus after.
    requestAnimationFrame(() => previewBtn.current?.focus())
  }, [patch])

  /* ---- mutations (§5.6) ------------------------------------------- */

  // A press and release on different elements fire their click on the common
  // ancestor, which is this root: a text selection dragged from a panel field
  // out over the canvas would read as a click on bare background. Only a click
  // that ends on the element it began on closes.
  const downRef = useRef(null)
  const closeAll = useCallback((e) => {
    if (e && e.target !== downRef.current) return
    patch({ menuFor: null, selectedId: null })
  }, [patch])

  // The section being moved, as it stood on screen: the layout effect above
  // `move` scrolls the canvas by how far it travelled (`followSection`).
  const followRef = useRef(null)

  // A phone's drawer over the canvas: the Edit drawer (open on a section) or
  // the Sections / Theme sheet. Then only the top 16vh of the canvas is free.
  const covered = isMobile && ((st.editSheet && sections.some((s) => s.id === st.selectedId)) || !!st.sheet)

  const move = useCallback((id, dir) => {
    if (canMove(sections, id, dir)) followRef.current = markFollow(canvasRef.current, id, covered)
    patch((s) => {
      if (!canMove(s.sections, id, dir)) return {}
      const i = s.sections.findIndex((x) => x.id === id)
      const next = s.sections.slice()
      const [x] = next.splice(i, 1)
      next.splice(i + dir, 0, x)
      return { sections: next }
    })
  }, [patch, sections, covered])

  // §5.4 — the drag equivalent of move(): drop `from` at `to`, with the same
  // rule that the header keeps index 0 and the footer stays last.
  const reorder = useCallback((from, to) => {
    const sec = sections[from]
    if (sec && from !== to && sec.cat !== 'header' && sec.cat !== 'footer' && to >= 1 && to <= sections.length - 2) {
      followRef.current = markFollow(canvasRef.current, sec.id, covered)
    }
    patch((s) => {
      const sec = s.sections[from]
      if (!sec || from === to) return {}
      if (sec.cat === 'header' || sec.cat === 'footer') return {}
      if (to < 1 || to > s.sections.length - 2) return {}
      const next = s.sections.slice()
      const [x] = next.splice(from, 1)
      next.splice(to, 0, x)
      return { sections: next }
    })
  }, [patch, sections, covered])

  useLayoutEffect(() => {
    const mark = followRef.current
    if (!mark) return
    followRef.current = null
    followSection(canvasRef.current, mark, covered)
  }, [st.sections, covered])

  const setContent = useCallback((id, k, v) => patch((s) => ({
    sections: s.sections.map((x) => {
      if (x.id !== id) return x
      const c = { ...x.c }
      if (v === undefined) delete c[k]; else c[k] = v
      return { ...x, c }
    }),
  })), [patch])

  const setSection = useCallback((id, p) => patch((s) => ({
    sections: s.sections.map((x) => (x.id === id ? { ...x, ...p } : x)),
  })), [patch])

  // Delete stays one click; what makes it safe is the toast's Undo and
  // `st.removed`. Undo puts the very same section object back where it was,
  // clamped so the footer stays last (canMove's invariant), and leaves the
  // selection alone — it restores the page, it does not open an editor.
  //
  // The entry keeps the section's seat for the composer (JP-073): `before`
  // is the category it stood before — there is always one, the footer being
  // last — and `at` its index, for when that one has gone too. A category and
  // not an id, because re-adding the follower mints it a new id.
  //
  // The section and its index are read off the rendered page, not captured
  // from inside the updater: React may run an updater lazily, after this
  // handler has returned, so a flag set in there is not there to read yet.
  const del = useCallback((id) => {
    const i = st.sections.findIndex((x) => x.id === id)
    const sec = st.sections[i]
    if (!sec || sec.cat === 'header' || sec.cat === 'footer') return
    const before = st.sections[i + 1].cat
    patch((s) => ({
      sections: s.sections.filter((x) => x.id !== id),
      removed: { ...s.removed, [sec.cat]: { arch: sec.arch, c: sec.c, at: i, before } },
      menuFor: null,
      ...(s.selectedId === id ? { selectedId: null, editSheet: false } : {}),
    }))
    toast(`${catName(sec.cat)} removed`, {
      label: 'Undo',
      run: () => patch((s) => {
        // Already back — re-added from the composer while the toast was up.
        if (s.sections.some((x) => x.cat === sec.cat)) return {}
        const next = s.sections.slice()
        next.splice(Math.min(i, next.length - 1), 0, sec)
        const { [sec.cat]: _, ...removed } = s.removed
        return { sections: next, removed }
      }),
    })
  }, [patch, toast, st.sections])

  // A category deleted earlier comes back with its content unless the
  // composer's Start fresh is on; either way its `removed` entry is spent.
  // The layout is the composer's pick, which opens on the remembered one.
  //
  // It also comes back to its seat, Start fresh or not (JP-073): before the
  // category it stood before if that is on the page, else at its old index,
  // clamped so the footer stays last. §9.1's "immediately before the footer"
  // is left to a category with no entry.
  const addSection = useCallback((cat, arch, fresh) => {
    if (st.sections.some((x) => x.cat === cat)) return
    patch((s) => {
      if (s.sections.some((x) => x.cat === cat)) return {}
      const { [cat]: kept, ...removed } = s.removed
      const sec = { id: ++uidRef.current, cat, arch, c: kept && !fresh ? kept.c : {} }
      const next = s.sections.slice()
      let at = next.length - 1   // immediately before the footer
      if (kept) {
        const j = next.findIndex((x) => x.cat === kept.before)
        at = j >= 0 ? j : Math.min(kept.at, at)
      } else if (cat === 'video') {
        // Both pages that draw a video stand it straight after the media
        // player (pageOrder); with no player on the page it keeps the foot.
        const j = next.findIndex((x) => x.cat === 'media')
        if (j >= 0) at = j + 1
      }
      next.splice(at, 0, sec)
      return { sections: next, add: null, removed }
    })
    toast(`${catName(cat)} added`)
  }, [patch, toast, st.sections])

  // `reveal` (the sidebar's rows) also scrolls the canvas to the section; the
  // canvas toolbar's pencil does not, so the section stays under the pointer.
  // A phone's Edit drawer is about to cover the canvas, so only its top 16vh counts.
  const openEdit = useCallback((id, { reveal = false } = {}) => {
    patch(
      isMobile ? { selectedId: id, editSheet: true, sheet: null, menuFor: null }
               : { selectedId: id, menuFor: null },
    )
    if (reveal) scrollToSection(canvasRef.current, id, sections[0]?.id === id, isMobile)
  }, [patch, isMobile, sections])

  // §9.1 — the add composer opens on the first category not already used,
  // at the layout that category had when it was deleted, if it was.
  const openAdd = useCallback(() => patch((s) => {
    const cat = firstFreeCat(s.sections.map((x) => x.cat))
    return { add: { cat, arch: startArch(cat, s.removed, pageDesignOf(s.sections, THEMES[s.theme].name)), fresh: false }, sheet: null, menuFor: null }
  }), [patch])

  const closeAdd = useCallback(() => patch({ add: null, sheet: null }), [patch])

  const api = { patch, move, reorder, setContent, setSection, del, openEdit, toast, photoAspect }

  /* ---- per-section view-model (§5.7) ------------------------------- */

  const makeVm = (sec, i, arr) => {
    const cat = catById(sec.cat)
    const selected = st.selectedId === sec.id
    const hovered = st.hoverId === sec.id
    const up = canMove(arr, sec.id, -1)
    const down = canMove(arr, sec.id, 1)
    const isHeader = sec.cat === 'header'
    return {
      ...sectionVm({ pageW: device === 'desktop' && !isMobile ? deskW ?? undefined : undefined, themeIdx: st.theme, cat: sec.cat, arch: sec.arch, c: sec.c, artistName, identity, tiers, email, Z, mob: Z === SIZES.mobile || isMobile || device === 'mobile', navSections, column: inColumns.get(i), realMap: true, page: pageDesignOf(arr, T.name), above: arr[over[i]]?.cat, aboveArch: arr[over[i]]?.arch, below: arr[i + 1]?.cat, belowArch: arr[i + 1]?.arch, secNo: eyebrowNo(arr, i, T.name) }),
      layoutLabel: isHeader
        ? headerLayoutLabel(T.name, sec.arch)
        : layoutLabel(sec.cat, T.name, layoutChoices(sec.cat, T.name).includes(sec.arch) ? sec.arch : pageLayout(sec.cat, sec.arch, T.name)),
      // §6.2 — while the setup modal is up the header's own badge names the
      // layout, so the click that just re-laid the whole page is legible on the
      // page itself. It is the only badge showing, which is why the other ten
      // sections were not given one: the dialog's overlay rules out hover, so
      // `showOverlay` is true for the selected header alone.
      overlayLabel: isHeader && st.onboard
        ? `${cat.name} · ${headerLayout(T.name, sec.arch)[0]}`
        : cat.name + (selected ? ' · editing' : ''),
      showOverlay: hovered || selected,
      locked: sec.cat === 'header' || sec.cat === 'footer',
      canUp: up, canDown: down,
      upC: up ? '#8B887D' : '#DDDAD1',
      downC: down ? '#8B887D' : '#DDDAD1',
      upC2: up ? '#3A382F' : '#D5D2C9',
      downC2: down ? '#3A382F' : '#D5D2C9',
      selected,
    }
  }

  const rows = pageRows(sections, T.name, !Z.narrow)
  const inColumns = columnSides(rows)
  const over = drawnAbove(rows)
  const vms = sections.map(makeVm)
  const selectedIdx = sections.findIndex((s) => s.id === st.selectedId)
  const selectedSec = selectedIdx >= 0 ? sections[selectedIdx] : null
  const selectedVm = selectedIdx >= 0 ? vms[selectedIdx] : null

  /* ---- §6.2 the header setup modal --------------------------------- */

  const headerSec = sections.find((x) => x.cat === 'header')
  const onboarding = st.onboard && !!headerSec
  const nHeader = setupHeaderCount(T.name)
  const headerArch = headerSec ? headerSec.arch : 0

  // Clicking a card swaps the real header behind the modal, at full size, and
  // takes the rest of the page with it: the page is one design, so a header on
  // layout 3 stands over a body on layout 3. `pageLayout` folds the index into
  // each category's own design count (§4.4), so every section lands on a layout
  // it actually has. The cards cannot be given a page number, though, because
  // the counts differ per category. With the layout-4 pass closed the seeded
  // page's nine body sections have four designs each, so that page alone would
  // now repeat from the fifth card on; but `audio` — the one category the
  // layout-4 Figma page omitted — still has three, so a page carrying an audio
  // section has no single index at which the whole body repeats, and the card
  // cannot promise one it would keep only sometimes. The modal
  // stays open afterwards — a click is a try, not a
  // verdict, and "Use this header" is what ends it.
  //
  // Safe as a page-wide write only because the modal is a one-shot gate over a
  // page nobody has touched: `st.onboard` is armed once, by the template
  // picker, on a page `buildPage` has just built at layout 1 throughout, and
  // the dialog's overlay blocks the sidebar behind it. Nothing hand-picked can
  // be clobbered — which is exactly why the sidebar's own LayoutPicker still
  // moves the one section it is opened on, and must keep doing so.
  //
  // The theme comes off `s` rather than off `T`, so the updater is
  // self-contained and the callback never has to be rebuilt; `headerSec` goes
  // with the guard it fed, which was protecting a call that cannot happen
  // (`onboarding` is false without a header).
  //
  // The page is reordered as well as re-laid-out, into `pageOrder(i)`: each
  // Figma page stacks its sections differently, and picking card 1 again
  // restores layout 1's order. The sort is stable and a category the order does
  // not name sinks to the end, though the page built here carries none.
  //
  // The video is the one section a card adds or drops (plans/video.md, call
  // 1): the layout-2 and layout-4 pages draw it, straight after the media
  // player, and the layout-1 and layout-3 pages do not, so `pageOrder(i)` naming
  // it is the whole test. A dropped video writes no `st.removed` entry: the gate
  // runs over a page nobody has touched, so there is no content to bring back.
  const pickHeader = useCallback((i) => patch((s) => {
    const themeName = THEMES[s.theme].name
    const order = pageOrder(i)
    const rank = (cat) => { const r = order.indexOf(cat); return r < 0 ? order.length : r }
    const had = s.sections.some((x) => x.cat === 'video')
    const wants = order.includes('video')
    let sections = s.sections
    if (wants && !had) sections = [...sections, { id: ++uidRef.current, cat: 'video', arch: 0, c: {} }]
    else if (!wants && had) sections = sections.filter((x) => x.cat !== 'video')
    const gone = !wants && had ? s.sections.find((x) => x.cat === 'video').id : null
    return {
      sections: sections
        .map((x) => ({ ...x, arch: pageLayout(x.cat, i, themeName) }))
        .sort((a, b) => rank(a.cat) - rank(b.cat)),
      ...(gone !== null && s.selectedId === gone ? { selectedId: null, editSheet: false } : null),
      menuFor: null,
    }
  }), [patch])

  const endOnboard = useCallback(() => patch({ onboard: false }), [patch])

  /* ---- stage 1 ------------------------------------------------------ */

  // The chosen theme commits to st.theme here rather than to a key of its own:
  // nothing reads it until the editor opens, and going back re-spotlights it.
  //
  // §6 — the old stage 2 is gone. Picking a template builds the page and opens
  // the editor on it directly; the header choice is asked for *inside* the
  // editor, by the setup modal (§6.2). The header starts on layout 1, so the
  // page is complete and legible before anything is asked of the user.
  if (st.stage === 'template') {
    return (
      <TemplateStage
        artistName={artistName}
        spotIdx={st.theme}
        onPick={(i) => patch(() => {
          const next = buildPage(EXAMPLE_PAGE)
          const header = next.find((x) => x.cat === 'header')
          return {
            stage: 'editor', theme: i, sections: next, onboard: true, removed: {},
            // The editor opens on the header's edit panel: the modal does not
            // need it, but it is where the user goes next and it leaves the
            // right state behind once the modal is dismissed. The mobile edit
            // drawer stays shut — it would cover the page at the one moment
            // the user has not seen it yet.
            selectedId: header ? header.id : null,
          }
        })}
      />
    )
  }

  /* ---- shared fragments -------------------------------------------- */

  const sectionList = <SectionList sections={sections} vms={vms} st={st} api={api} />

  const addBtn = (
    <button
      type="button"
      onClick={(e) => { stopE(e); openAdd() }}
      className="hover:border-foreground"
      style={{
        width: '100%', border: '1.5px dashed #C9C6BB', borderRadius: '10px', padding: '11px',
        textAlign: 'center', fontSize: '13px', fontWeight: 600, color: '#5B5850',
        background: 'none', cursor: 'pointer',
      }}
    >+ Add section</button>
  )

  const addComposer = st.add && (
    <AddComposer
      add={st.add} present={present} removed={st.removed} pageD={pageDesignOf(st.sections, T.name)}
      themeIdx={st.theme} artistName={artistName} identity={identity} tiers={tiers} email={email} navSections={navSections}
      onChange={(next) => patch({ add: next })}
      onAdd={addSection}
      onCancel={closeAdd}
    />
  )

  const addHeader = (close) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '16px 18px', borderBottom: '1px solid #EEECE6', flex: 'none' }}>
      <span style={{ flex: 1, fontSize: '15px', fontWeight: 700 }}>Add a section</span>
      <button type="button" aria-label="Close" onClick={(e) => { stopE(e); close() }}
        style={{ background: 'none', border: 0, cursor: 'pointer', color: '#5B5850', lineHeight: 0 }}>
        <X size={16} />
      </button>
    </div>
  )


  /* ---- §6.2 the setup modal ---------------------------------------- */

  const headerModal = (
    <Dialog open={onboarding} onOpenChange={(v) => { if (!v) endOnboard() }}>
      <DialogContent
        onClick={stopE} showCloseButton={false}
        className="p-0 gap-0 rounded-[16px] border-0"
        style={{
          width: 'min(920px, calc(100vw - 28px))', maxWidth: 'none', maxHeight: '88dvh',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
          background: '#FFFFFF', boxShadow: '0 28px 70px rgba(20,18,12,.34)',
          fontFamily: "'Archivo', sans-serif", color: '#1B1A17',
          // Radix focuses the content on open; the browser's ring around a
          // 920px panel reads as a selection, not as focus.
          outline: 'none',
        }}
      >
        <div style={{ padding: isMobile ? '18px 18px 14px' : '24px 26px 18px', flex: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <DialogTitle style={{ margin: 0, fontSize: isMobile ? '18px' : '21px', fontWeight: 800, letterSpacing: '-.2px' }}>
                Start with your header
              </DialogTitle>
              <DialogDescription style={{ margin: '7px 0 0', fontSize: '13px', lineHeight: 1.55, color: '#6B685E', maxWidth: '600px' }}>
                The header is the first thing visitors see — your name, photo and menu. Choose how it is
                arranged, and the rest of the page follows it: every section is laid out to match. You can
                change any of them later, section by section.
              </DialogDescription>
            </div>
            {!isMobile && (
              <span style={{
                fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase',
                color: '#8B887D', background: '#F1EFEA', padding: '6px 10px', borderRadius: '99px',
                whiteSpace: 'nowrap', flex: 'none',
              }}>{T.name} template</span>
            )}
          </div>
        </div>

        {/* A plain scroller, not ScrollArea: the dialog is sized by max-height
            with height:auto, and Radix's viewport resolves its `height: 100%`
            against that auto height — so it grows to its content and the cards
            paint straight over the footer. */}
        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: isMobile ? '0 18px 18px' : '0 26px 22px' }}>
          <HeaderChoices
            themeIdx={st.theme} artistName={artistName} sel={headerArch}
            onSelect={pickHeader}
          />
        </div>

        <div style={{
          flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '14px', flexWrap: 'wrap', padding: isMobile ? '13px 18px' : '15px 26px',
          borderTop: '1px solid #EEECE6', background: '#FCFBF9',
        }}>
          <span style={{ fontSize: '12px', color: '#98958A' }}>
            {`${headerLayout(T.name, headerArch)[0]} selected · ${nHeader} layouts for ${T.name}`}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '14px', marginLeft: 'auto' }}>
            <button type="button" onClick={(e) => { stopE(e); endOnboard() }}
              className="hover:text-foreground"
              style={{ fontSize: '13px', fontWeight: 600, color: '#5B5850', background: 'none', border: 0, cursor: 'pointer', fontFamily: 'inherit' }}
            >Decide later</button>
            <button type="button" onClick={(e) => { stopE(e); endOnboard() }}
              className="hover:bg-primary/90"
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700,
                padding: '10px 20px', borderRadius: '9px', background: '#1B1A17', color: '#FFFFFF',
                border: 0, cursor: 'pointer', fontFamily: 'inherit',
              }}
            >Use this header <ArrowRight size={14} /></button>
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )

  /* ---- the publish success dialog ---------------------------------- */

  const publishModal = (
    <Dialog open={st.published} onOpenChange={(v) => { if (!v) patch({ published: false }) }}>
      <DialogContent
        onClick={stopE} showCloseButton={false}
        className="p-0 gap-0 rounded-[16px] border-0"
        style={{
          width: 'min(430px, calc(100vw - 28px))', maxWidth: 'none',
          background: '#FFFFFF', boxShadow: '0 28px 70px rgba(20,18,12,.34)',
          fontFamily: "'Archivo', sans-serif", color: '#1B1A17', outline: 'none',
        }}
      >
        <div style={{ padding: isMobile ? '20px 18px 16px' : '24px 26px 18px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: '34px', height: '34px', borderRadius: '99px', marginBottom: '13px',
            background: '#1B1A17', color: '#FFFFFF',
          }}><Check size={18} strokeWidth={2.6} /></span>

          <DialogTitle style={{ margin: 0, fontSize: isMobile ? '18px' : '20px', fontWeight: 800, letterSpacing: '-.2px' }}>
            Your site is live
          </DialogTitle>
          <DialogDescription style={{ margin: '7px 0 0', fontSize: '13px', lineHeight: 1.55, color: '#6B685E' }}>
            {artistName}&rsquo;s page is published. Open it to see exactly what a visitor sees.
          </DialogDescription>

          {/* Shown, not linked: there is no server behind it. */}
          <div style={{
            marginTop: '15px', padding: '10px 13px', borderRadius: '9px',
            background: '#F4F2ED', border: '1px solid #E7E4DC',
            fontSize: '13px', fontWeight: 600, color: '#3A382F',
            fontFamily: "'Courier Prime', monospace", overflowWrap: 'anywhere',
          }}>{siteSlug(artistName)}.encore.site</div>
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '14px',
          padding: isMobile ? '13px 18px' : '14px 26px',
          borderTop: '1px solid #EEECE6', background: '#FCFBF9',
        }}>
          <button type="button" onClick={(e) => { stopE(e); patch({ published: false }) }}
            className="hover:text-foreground"
            style={{ fontSize: '13px', fontWeight: 600, color: '#5B5850', background: 'none', border: 0, cursor: 'pointer', fontFamily: 'inherit' }}
          >Close</button>
          <button type="button" onClick={(e) => { stopE(e); openPublished() }}
            className="hover:bg-primary/90"
            style={{
              display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700,
              padding: '10px 20px', borderRadius: '9px', background: '#1B1A17', color: '#FFFFFF',
              border: 0, cursor: 'pointer', fontFamily: 'inherit',
            }}
          >Open <ExternalLink size={14} /></button>
        </div>
      </DialogContent>
    </Dialog>
  )

  const PILL = '[&>div:first-child]:!h-[4px] [&>div:first-child]:!w-[40px] [&>div:first-child]:!mt-2 [&>div:first-child]:!bg-[#DDDAD1] [&>div:first-child]:!mb-0'

  const sheetShell = {
    background: '#FFFFFF', borderRadius: '16px 16px 0 0',
    boxShadow: '0 -18px 44px rgba(20,18,12,.22)', paddingBottom: 'env(safe-area-inset-bottom)',
  }

  const sheetHead = (title, close) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', borderBottom: '1px solid #EEECE6', flex: 'none' }}>
      <DrawerTitle style={{ flex: 1, fontSize: '15px', fontWeight: 700 }}>{title}</DrawerTitle>
      <button type="button" aria-label="Close" onClick={(e) => { stopE(e); close() }}
        style={{ background: 'none', border: 0, cursor: 'pointer', color: '#5B5850', lineHeight: 0 }}>
        <X size={16} />
      </button>
    </div>
  )

  /* ---- editor ------------------------------------------------------ */

  return (
    <TooltipProvider delayDuration={200}>
      <div
        inert={st.preview}
        onPointerDownCapture={(e) => { downRef.current = e.target }}
        // A file dropped on nothing that takes it is the browser's: it opens the file in this tab and the
        // page is gone. The targets that take a file have cancelled the drag by here; the rest are refused.
        onDragOver={(e) => { if (hasFiles(e) && !e.defaultPrevented) { e.preventDefault(); e.dataTransfer.dropEffect = 'none' } }}
        onDrop={(e) => { if (hasFiles(e) && !e.defaultPrevented) e.preventDefault() }}
        onClick={closeAll}
        style={{
          height: '100dvh', display: 'flex', flexDirection: 'column',
          fontFamily: "'Archivo', sans-serif", background: '#E9E7E1', color: '#1B1A17', overflow: 'hidden',
        }}
      >
        {/* §8.1 / §8.2 top bar */}
        {isMobile ? (
          <div style={{ height: '52px', flex: 'none', background: '#FFFFFF', borderBottom: '1px solid #E2DFD7', display: 'flex', alignItems: 'center', gap: '10px', padding: '0 12px', zIndex: 40 }}>
            <button type="button" aria-label="Back to templates"
              onClick={(e) => { stopE(e); patch({ stage: 'template', selectedId: null, menuFor: null, add: null, onboard: false }) }}
              className="hover:bg-muted"
              style={{ fontSize: '16px', fontWeight: 600, color: '#5B5850', padding: '3px 9px', borderRadius: '8px', border: '1px solid #D8D5CC', background: '#FFFFFF', cursor: 'pointer' }}
            >‹</button>
            <span style={{ fontFamily: "'Alfa Slab One', serif", fontSize: '16px' }}>JustPay+</span>
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#6B685E' }}>{T.name}</span>
            <span style={{ flex: 1 }} />
            <button ref={previewBtn} type="button" aria-label="Preview" disabled={st.onboard}
              onClick={(e) => { stopE(e); openPreview() }}
              className="hover:bg-muted"
              style={{ padding: '6px 9px', borderRadius: '9px', border: '1px solid #D8D5CC', background: '#FFFFFF', color: '#1B1A17', cursor: 'pointer', lineHeight: 0 }}
            ><Eye size={15} /></button>
            <button type="button" onClick={(e) => { stopE(e); patch({ published: true }) }}
              className="hover:bg-primary/90"
              style={{ fontSize: '12px', fontWeight: 700, padding: '7px 14px', borderRadius: '9px', background: '#1B1A17', color: '#FFFFFF', border: 0, cursor: 'pointer' }}
            >Publish</button>
          </div>
        ) : (
          <div style={{ height: '56px', flex: 'none', background: '#FFFFFF', borderBottom: '1px solid #E2DFD7', display: 'flex', alignItems: 'center', gap: '16px', padding: '0 16px', zIndex: 40 }}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button type="button" aria-label="Back to templates"
                  onClick={(e) => { stopE(e); patch({ stage: 'template', selectedId: null, menuFor: null, add: null, onboard: false }) }}
                  className="hover:bg-muted"
                  style={{ fontSize: '16px', fontWeight: 600, color: '#5B5850', padding: '4px 11px', borderRadius: '8px', border: '1px solid #D8D5CC', background: '#FFFFFF', cursor: 'pointer' }}
                >‹</button>
              </TooltipTrigger>
              <TooltipContent>Back to templates</TooltipContent>
            </Tooltip>

            <span style={{ fontFamily: "'Alfa Slab One', serif", fontSize: '17px' }}>JustPay+</span>
            <span style={{ width: '1px', height: '24px', background: '#E2DFD7' }} />

            {/* Theme switcher — a labelled control, not decoration. */}
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#8B887D' }}>Theme</span>
              <ThemePicker themeIdx={st.theme} artistName={artistName} onPick={(i) => patch({ theme: i })} />
            </span>

            <span style={{ flex: 1 }} />

            <Tabs value={device} onValueChange={(v) => patch({ device: v })}>
              <TabsList
                className="h-auto p-[3px] gap-[2px] rounded-[9px]"
                style={{ background: '#F1EFEA' }}
                onClick={stopE}
              >
                {[['desktop', 'Desktop'], ['tablet', 'Tablet'], ['mobile', 'Mobile']].map(([v, l]) => (
                  <TabsTrigger
                    key={v} value={v} disabled={tabletCap && v === 'desktop'}
                    title={tabletCap && v === 'desktop' ? 'Widen the window past 1180px to preview desktop' : undefined}
                    className="rounded-[7px] border-0 data-[state=active]:bg-[#1B1A17] data-[state=active]:text-white data-[state=active]:shadow-none"
                    style={{ fontSize: '12px', fontWeight: 600, padding: '5px 12px', color: device === v ? '#FFFFFF' : '#5B5850', transition: 'background .15s' }}
                  >{l}</TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <span style={{ flex: 1 }} />

            <Tooltip>
              <TooltipTrigger asChild>
                <button ref={previewBtn} type="button" disabled={st.onboard}
                  onClick={(e) => { stopE(e); openPreview() }}
                  className="hover:bg-muted"
                  style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '13px', fontWeight: 600, padding: '7px 15px', borderRadius: '9px', border: '1px solid #1B1A17', background: '#FFFFFF', color: '#1B1A17', cursor: 'pointer', marginRight: '-6px' }}
                ><Eye size={15} />Preview</button>
              </TooltipTrigger>
              <TooltipContent>See your page as visitors do. Nothing is published.</TooltipContent>
            </Tooltip>
            <button type="button" onClick={(e) => { stopE(e); patch({ published: true }) }}
              className="hover:bg-primary/90"
              style={{ fontSize: '13px', fontWeight: 700, padding: '8px 18px', borderRadius: '9px', background: '#1B1A17', color: '#FFFFFF', border: 0, cursor: 'pointer' }}
            >Publish</button>
          </div>
        )}

        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          {/* §8.3 sidebar */}
          {!isMobile && (
            <div
              onClick={stopE}
              style={{ width: '296px', flex: 'none', background: '#F8F7F4', borderRight: '1px solid #E2DFD7', display: 'flex', flexDirection: 'column', minHeight: 0 }}
            >
              {selectedSec ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderBottom: '1px solid #E9E7E0', flex: 'none' }}>
                    <button type="button" aria-label="Back to page list" onClick={(e) => { stopE(e); patch({ selectedId: null }) }}
                      style={{ background: 'none', border: 0, cursor: 'pointer', color: '#5B5850', lineHeight: 0 }}>
                      <ChevronLeft size={16} />
                    </button>
                    <span style={{ minWidth: 0 }}>
                      <span style={{ display: 'block', fontSize: '13px', fontWeight: 700 }}>{catName(selectedSec.cat)}</span>
                      <span style={{ display: 'block', fontSize: '11px', color: '#98958A' }}>{selectedVm.layoutLabel}</span>
                    </span>
                  </div>
                  {/* Keyed on the section, here and in the edit drawer, so a
                      field's own line (a refused photo or address) is not
                      inherited by the same field of the next section opened. */}
                  <EditPanel
                    key={selectedSec.id} sec={selectedSec} vm={selectedVm} api={api}
                    artistName={artistName} identity={identity} tiers={tiers} email={email} themeIdx={st.theme} navSections={navSections}
                    sections={st.sections} onFocusField={onFocusField} onBlurField={onBlurField}
                  />
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 14px 8px', flex: 'none' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#8B887D' }}>Page</span>
                    <span style={{ fontSize: '11px', color: '#A5A297' }}>{sections.length} sections</span>
                  </div>
                  <ScrollArea className="flex-1 min-h-0">
                    <div style={{ padding: '0 8px 8px' }}>{sectionList}</div>
                  </ScrollArea>
                  <div style={{ padding: '12px', flex: 'none', borderTop: st.add ? '1px solid #E9E7E0' : 0 }}>
                    {st.add ? addComposer : addBtn}
                  </div>
                </>
              )}
            </div>
          )}

          {/* §8.7 canvas */}
          <div ref={canvasRef} style={{
            flex: 1, minWidth: 0, overflowY: 'auto', background: '#E4E1DA',
            padding: isMobile ? '14px 10px 40px' : '28px 28px 64px',
            display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
          }}>
            <div style={{
              maxWidth: Z.canvasW, width: '100%', boxShadow: '0 8px 40px rgba(30,26,18,.16)',
              // `clip`, not `hidden`: it rounds the corners without making the card a
              // scroll container, so every sticky box on the page (the composed
              // row's cell in `arrangeRows`, repertoire layout 4's rail, the form's
              // layout-2 card) sticks to this scroller, as it does published (JP-072).
              borderRadius: '10px', overflow: 'clip', transition: 'max-width .35s ease',
            }}>
              {arrangeRows(rows, rowLook(T, Z, rowRisen(rows, vms)), sections.map((sec, i) => {
                const vm = vms[i]
                return (
                  <div
                    key={sec.id}
                    data-sid={sec.id}
                    style={{ position: 'relative' }}
                    onMouseEnter={isMobile ? undefined : () => patch({ hoverId: sec.id })}
                    onMouseLeave={isMobile ? undefined : (e) => { e.currentTarget.style.cursor = ''; setPhotoHover(null); patch((s) => (s.hoverId === sec.id ? { hoverId: null } : {})) }}
                    onMouseMove={isMobile ? undefined : (e) => probeInline(e, sec)}
                    onDragOver={isMobile ? undefined : (e) => dropOver(e, sec)}
                    onDragLeave={isMobile ? undefined : (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPhotoHover(null) }}
                    onDrop={isMobile ? undefined : (e) => dropFile(e, sec)}
                    onClick={(e) => {
                      stopE(e)
                      // A click on a section's copy selects it and edits it there, in the one click
                      // (JP-154); the box opens on the same batch as the selection, so the effects that
                      // close a box on another section's selection see both.
                      const pt = { x: e.clientX, y: e.clientY }
                      const { text: hit, photo: ph } = isMobile ? {} : targetAt(sec, e.currentTarget, e.target, pt)
                      if (hit) { patch({ selectedId: sec.id, menuFor: null }); startInline(sec, e.currentTarget, hit, pt) }
                      // A photo opens the image editor in the one click too, selecting its section.
                      else if (ph) { patch({ selectedId: sec.id, menuFor: null }); startPhoto(sec, ph) }
                      else patch({ selectedId: sec.id, menuFor: null })
                    }}
                  >
                    <EncoreSection s={vm} />

                    {focusBox && focusBox.sid === sec.id && (
                      <div style={{
                        position: 'absolute', left: focusBox.x - 5, top: focusBox.y - 5,
                        width: focusBox.w + 10, height: focusBox.h + 10, boxSizing: 'border-box',
                        border: '2px solid #2B6BE4', borderRadius: '6px', background: 'rgba(43,107,228,.08)',
                        pointerEvents: 'none', zIndex: 21, animation: 'fadeIn .15s ease',
                        ...(focusBox.tf ? { transform: focusBox.tf, transformOrigin: '0 0' } : null),
                      }} />
                    )}

                    {photoHover && photoHover.sid === sec.id && !inline && (
                      <div style={{
                        position: 'absolute', left: photoHover.x, top: photoHover.y, width: photoHover.w, height: photoHover.h,
                        boxSizing: 'border-box', border: '2px solid #2B6BE4', background: 'rgba(43,107,228,.08)',
                        pointerEvents: 'none', zIndex: 21,
                        ...(photoHover.tf ? { transform: photoHover.tf, transformOrigin: '0 0' } : null),
                      }} />
                    )}

                    {inline && inline.sid === sec.id && (
                      <InlineEditor
                        ed={inline} cap={inline.cap}
                        row={inline.k === 'gigs' && inline.row != null ? repeaterRows(sec, 'gigs', T.name)[inline.row] : null}
                        value={slotText(sec, inline, T.name, artistName)}
                        onChange={(v) => {
                          const [k, val] = slotWrite(sec, inline, v, T.name, artistName)
                          api.setContent(sec.id, k, val)
                          setFocusF({ sid: sec.id, text: v, key: k })
                        }}
                        onRevert={() => api.setContent(sec.id, inline.k, inline.raw)}
                        onClose={closeInline}
                      />
                    )}

                    {vm.showOverlay && (
                      <div style={{
                        position: 'absolute', inset: 0, pointerEvents: 'none', outline: '2px solid #2B6BE4',
                        outlineOffset: '-2px', zIndex: 20, animation: 'fadeIn .1s ease',
                      }}>
                        <span style={{
                          position: 'absolute', left: 0, top: 0, background: '#2B6BE4', color: '#FFFFFF',
                          fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: '0 0 8px 0',
                        }}>{vm.overlayLabel}</span>

                        <div style={{
                          position: 'absolute', right: '8px', top: '8px', pointerEvents: 'auto',
                          background: '#FFFFFF', borderRadius: '9px', boxShadow: '0 6px 18px rgba(20,18,12,.22)',
                          padding: '4px', display: 'flex', alignItems: 'center', gap: '2px', flexWrap: 'wrap',
                          maxWidth: 'calc(100% - 16px)',
                        }}>
                          <IconBtn tip="Edit content" style={TOOLBAR_BTN} className="hover:bg-muted"
                            onClick={(e) => { stopE(e); openEdit(sec.id) }}><Pencil size={13} /></IconBtn>
                          <IconBtn tip="Move up" disabled={!vm.canUp} style={{ ...TOOLBAR_BTN, color: vm.upC2 }} className={vm.canUp ? 'hover:bg-muted' : ''}
                            onClick={(e) => { stopE(e); move(sec.id, -1) }}><ArrowUp size={13} /></IconBtn>
                          <IconBtn tip="Move down" disabled={!vm.canDown} style={{ ...TOOLBAR_BTN, color: vm.downC2 }} className={vm.canDown ? 'hover:bg-muted' : ''}
                            onClick={(e) => { stopE(e); move(sec.id, 1) }}><ArrowDown size={13} /></IconBtn>
                          {!vm.locked && (
                            <IconBtn tip="Delete" style={{ ...TOOLBAR_BTN, color: '#B3261E' }} className="hover:bg-destructive/10"
                              onClick={(e) => { stopE(e); del(sec.id) }}><Trash2 size={13} /></IconBtn>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              }))}
            </div>
          </div>
        </div>

        {/* §8.8 mobile bottom nav */}
        {isMobile && (
          <div style={{
            height: 'calc(56px + env(safe-area-inset-bottom))', paddingBottom: 'env(safe-area-inset-bottom)',
            flex: 'none', background: '#FFFFFF', borderTop: '1px solid #E2DFD7', display: 'flex', zIndex: 40,
          }}>
            {[
              [Layers, 'Sections', () => patch({ sheet: 'sections' }), st.sheet === 'sections'],
              [Plus, 'Add', openAdd, !!st.add],
              [Palette, 'Theme', () => patch({ sheet: 'theme' }), st.sheet === 'theme'],
            ].map(([Icon, label, onClick, active]) => (
              <button key={label} type="button" onClick={(e) => { stopE(e); onClick() }}
                style={{
                  flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  gap: '3px', background: 'none', border: 0, cursor: 'pointer',
                  color: active ? '#1B1A17' : '#6B685E',
                }}>
                <Icon size={17} />
                <span style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '.4px' }}>{label}</span>
              </button>
            ))}
          </div>
        )}

        {/* §9.1 Add a section — inline in the sidebar on desktop (see §8.3),
            a bottom drawer on mobile. There is no right-hand panel. */}
        {isMobile && (
          <Drawer open={!!st.add} onOpenChange={(v) => { if (!v) closeAdd() }}>
            <DrawerContent onClick={stopE} onPointerDownOutside={keepOnToast} onInteractOutside={keepOnEditor} className={`${PILL} !max-h-[82vh]`} style={{ ...sheetShell, maxHeight: '82vh' }}>
              <DrawerTitle className="sr-only">Add a section</DrawerTitle>
              <DrawerDescription className="sr-only">Choose a section and its layout</DrawerDescription>
              {addHeader(closeAdd)}
              <ScrollArea className="flex-1 min-h-0">
                <div style={{ padding: '14px 16px 24px' }}>{addComposer}</div>
              </ScrollArea>
            </DrawerContent>
          </Drawer>
        )}

        {/* §8.9 Sections sheet */}
        <Drawer open={isMobile && st.sheet === 'sections'} onOpenChange={(v) => { if (!v) patch({ sheet: null }) }}>
          <DrawerContent onClick={stopE} onPointerDownOutside={keepOnToast} onInteractOutside={keepOnEditor} className={`${PILL} !max-h-[78vh]`} style={{ ...sheetShell, maxHeight: '78vh' }}>
            <DrawerDescription className="sr-only">The sections on this page</DrawerDescription>
            {sheetHead(`Page · ${sections.length} sections`, () => patch({ sheet: null }))}
            <ScrollArea className="flex-1 min-h-0">
              <div style={{ padding: '8px' }}>{sectionList}</div>
            </ScrollArea>
            <div style={{ padding: '12px', flex: 'none' }}>{addBtn}</div>
          </DrawerContent>
        </Drawer>

        {/* §8.9 Theme sheet */}
        <Drawer open={isMobile && st.sheet === 'theme'} onOpenChange={(v) => { if (!v) patch({ sheet: null }) }}>
          <DrawerContent onClick={stopE} onPointerDownOutside={keepOnToast} onInteractOutside={keepOnEditor} className={`${PILL} !max-h-[60vh]`} style={{ ...sheetShell, height: '60vh' }}>
            <DrawerDescription className="sr-only">Choose a template</DrawerDescription>
            {sheetHead('Theme', () => patch({ sheet: null }))}
            <ScrollArea className="flex-1 min-h-0">
              <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {THEMES.map((t, i) => {
                  const [bg, ac] = t.palette
                  const on = i === st.theme
                  return (
                    <button key={t.name} type="button" onClick={(e) => { stopE(e); patch({ theme: i }) }}
                      className="hv-cat hover:bg-accent"
                      style={{
                        display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '10px',
                        border: on ? '1px solid #1B1A17' : '1px solid transparent',
                        background: on ? '#F8F7F4' : 'none', cursor: 'pointer', textAlign: 'left', width: '100%',
                      }}>
                      <span style={{ width: '30px', height: '30px', borderRadius: '999px', background: `linear-gradient(135deg, ${bg} 50%, ${ac} 50%)`, flex: 'none' }} />
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'block', fontSize: '14px', fontWeight: 700 }}>{t.name}</span>
                        <span style={{ display: 'block', fontSize: '11px', color: '#98958A' }}>{t.sub}</span>
                      </span>
                      {on && <Check size={13} style={{ color: '#2B6BE4', flex: 'none' }} />}
                    </button>
                  )
                })}
              </div>
            </ScrollArea>
          </DrawerContent>
        </Drawer>

        {/* §8.9 Edit sheet */}
        <Drawer
          open={isMobile && st.editSheet && !!selectedSec}
          onOpenChange={(v) => { if (!v) patch({ editSheet: false, selectedId: null }) }}
        >
          <DrawerContent onClick={stopE} onPointerDownOutside={keepOnToast} onInteractOutside={keepOnEditor} className={`${PILL} !max-h-[84vh]`} style={{ ...sheetShell, height: '84vh' }}>
            <DrawerDescription className="sr-only">Edit this section</DrawerDescription>
            {selectedSec && sheetHead(
              `${catName(selectedSec.cat)} — ${selectedVm.layoutLabel}`,
              () => patch({ editSheet: false, selectedId: null }),
            )}
            {selectedSec && (
              <EditPanel
                key={selectedSec.id} sec={selectedSec} vm={selectedVm} api={api}
                artistName={artistName} identity={identity} tiers={tiers} email={email} themeIdx={st.theme} navSections={navSections}
                sections={st.sections} onFocusField={onFocusField} onBlurField={onBlurField}
              />
            )}
          </DrawerContent>
        </Drawer>

        {headerModal}
        {publishModal}
        <ImageEditorHost onToast={toast} />
        <input
          ref={photoFile} type="file" accept="image/png,image/jpeg" className="sr-only" tabIndex={-1} aria-hidden
          onChange={(e) => {
            const pick = photoPick.current
            const files = e.target.files ? [...e.target.files] : []
            e.target.value = ''
            if (pick) frameFile(files, pick.put, pick.aspect, pick.whole)
          }}
        />

        {/* On a phone the toast clears the bottom nav — but a drawer covers
            that nav and would lose its own foot (the composer's Add section)
            under the toast, so while one is up the toast drops from the top,
            which every drawer leaves free. Sonner reads `mobileOffset`, not
            `offset`, below 600px, so the phone value goes to both. */}
        <Toaster
          position={toastTop ? 'top-center' : 'bottom-center'}
          offset={toastOffset}
          mobileOffset={toastOffset}
          toastOptions={{ unstyled: true, style: { zIndex: 100 } }}
        />
      </div>

      {st.preview && (
        <PreviewOverlay
          themeIdx={st.theme} sections={st.sections} artistName={artistName}
          device={device} tabletCap={tabletCap} isMobile={isMobile} focusCat={selectedSec?.cat}
          onDevice={(v) => patch({ device: v })} onExit={exitPreview}
          onPublish={() => patch({ preview: false, published: true })}
        />
      )}
    </TooltipProvider>
  )
}

const TOOLBAR_BTN = { padding: '5px 8px', borderRadius: '6px', background: 'none', border: 0, lineHeight: 0 }
