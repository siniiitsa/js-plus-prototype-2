// Field-reach probe: which designs read a key. For each probe it renders the
// preview harness with and without a sentinel and reports the designs whose
// #root HTML moved — the measurement FIELDS' `in` and the identity hints are
// written from (CLAUDE.md, the FIELDS bullet; JP-042, JP-037). Needs
// `npm run dev` on :5173.
//
//   node scripts/reach.mjs [themes=0,1,2]    (theme 3 is Editorial, 4 Pop, 5 Lattice, 6 Paperback, 7 Headliner, 8 Backline, 9 Midcentury)
//   ONLY=video. node scripts/reach.mjs 0,1,2,3,4,5,6,7,8,9    only the probes whose name starts with ONLY
//
// A probe is { name, cats, param: 'cj' | 'who' | 'tiers', value, base? }: `cj` types into
// the section's own content, `who` into the header's identity as every other
// section reads it. `base` is the comparison's other side, where an absent key
// is not it (showTags hidden against shown). A hit is reported as the renders
// of a design that moved out of its six (three widths × canvas and live).
import puppeteer from 'puppeteer-core'
import { headlessShell } from './headless-shell.mjs'

const themes = (process.argv[2] || '0,1,2').split(',').map(Number)
const CATS = { header: 6, bio: 4, media: 4, video: 4, pricing: 4, repertoire: 4, gallery: 4, calendar: 4, map: 4, testimonials: 4, form: 4, footer: 1 }
// Paperback's footer has two designs (`FOOTER_DESIGNS`, data.js; plans/paperback/layout-2.md, call 3): its `arch` 1 is *Statement*. Midcentury's (plans/midcentury/layout-2.md, call 3) Headliner's (plans/headliner/layout-2.md, call 3) and Backline's (plans/backline/layout-2.md, call 3) too.
const designsOf = (c, t) => (c === 'footer' && (t === 5 || t === 6 || t === 7 || t === 8 || t === 9) ? 2 : CATS[c])
const OTHERS = Object.keys(CATS).filter((c) => c !== 'header')
const Z = 'ZZSENTINEL'
const PROBES = [
  { name: 'who.kicker', cats: OTHERS, param: 'who', value: { kicker: Z } },
  { name: 'who.location', cats: OTHERS, param: 'who', value: { location: Z } },
  { name: 'who.tags', cats: OTHERS, param: 'who', value: { tags: Z } },
  { name: 'who.showTags=hide', cats: OTHERS, param: 'who', value: { showTags: 'hide' } },
  // The header's own `in` rows (the sweeps of Grunge's, Editorial's and Pop's
  // layout 1 measured their rows with these; each layout pass re-measures its card).
  { name: 'header.kicker', cats: ['header'], param: 'cj', value: { kicker: Z } },
  { name: 'header.subtitle', cats: ['header'], param: 'cj', value: { subtitle: Z } },
  { name: 'header.location', cats: ['header'], param: 'cj', value: { location: Z } },
  { name: 'header.cta2', cats: ['header'], param: 'cj', value: { cta2: Z } },
  { name: 'header.badgeMode=hidden', cats: ['header'], param: 'cj', value: { badgeMode: 'hidden' } },
  { name: 'header.badgeMode=static', cats: ['header'], param: 'cj', value: { badgeMode: 'static' } },
  { name: 'bio.badgeMode=hidden', cats: ['bio'], param: 'cj', value: { badgeMode: 'hidden' } },
  { name: 'bio.badgeMode=static', cats: ['bio'], param: 'cj', value: { badgeMode: 'static' } },
  { name: 'header.badgeText', cats: ['header'], param: 'cj', value: { badgeText: Z } },
  // Paperback's small line beside the name in the layout-1 bar (JP-230).
  { name: 'header.brandTag', cats: ['header'], param: 'cj', value: { brandTag: Z } },
  { name: 'header.align=centre', cats: ['header'], param: 'cj', value: { align: 'centre' } },
  { name: 'header.tags', cats: ['header'], param: 'cj', value: { tags: Z } },
  { name: 'header.showTags=hide', cats: ['header'], param: 'cj', value: { showTags: 'hide' } },
  // Backline's layout-1 next-stop line (JP-175), and the artist photo, which its polaroid draws (JP-176).
  { name: 'header.nextStop', cats: ['header'], param: 'cj', value: { nextStop: Z } },
  // Paperback's layout-1 script notes, the ring's words and the bio's eyebrow and reference chips (QA round 1, session 3: JP-213 / 214 / 215 / 233 / 234).
  { name: 'header.bookingNote', cats: ['header'], param: 'cj', value: { bookingNote: Z } },
  ...['eyebrow', 'meNote', 'refNo', 'refLabel'].map((k) => ({ name: `bio.${k}`, cats: ['bio'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Paperback's layout-1 media and repertoire scripts, the counter's word and the discs' ring words (QA round 1, session 4: JP-217 / 218 / 219 / 233 / 235).
  ...['eyebrow', 'countLabel', 'ringText'].map((k) => ({ name: `media.${k}`, cats: ['media'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Paperback's layout-2 media list head (plans/paperback/layout-2.md, section 3): its script, its heading and the counter's second word.
  ...['listLabel', 'listHeading', 'totalLabel'].map((k) => ({ name: `media.${k}`, cats: ['media'], param: 'cj', value: { [k]: 'ZZ' } })),
  ...['eyebrow', 'ringText'].map((k) => ({ name: `repertoire.${k}`, cats: ['repertoire'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Paperback's layout-2 repertoire: the words after the count beside its heading and the first song's tag (plans/paperback/layout-2.md, section 5).
  ...['countNote', 'mostLabel'].map((k) => ({ name: `repertoire.${k}`, cats: ['repertoire'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Its layout 3: the line beside the heading and the link's two words (plans/paperback/layout-3.md, section 5). `setLess` moves nothing here: only a click draws it.
  ...['setsNote', 'setMore', 'setLess'].map((k) => ({ name: `repertoire.${k}`, cats: ['repertoire'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Paperback's layout-3 gallery: the word after the count of photos, the seal's words and its three states (plans/paperback/layout-3.md, section 6).
  ...['countLabel', 'ringText'].map((k) => ({ name: `gallery.${k}`, cats: ['gallery'], param: 'cj', value: { [k]: 'ZZ' } })),
  ...['hidden', 'static'].map((m) => ({ name: `gallery.badgeMode=${m}`, cats: ['gallery'], param: 'cj', value: { badgeMode: m } })),
  // …and its pricing's seal (section 7), and the package columns and words its rows print.
  { name: 'pricing.ringText', cats: ['pricing'], param: 'cj', value: { ringText: 'ZZ' } },
  ...['hidden', 'static'].map((m) => ({ name: `pricing.badgeMode=${m}`, cats: ['pricing'], param: 'cj', value: { badgeMode: m } })),
  // …and its map's tabs, link, button, foot word and seal (section 8). `ctaLess` moves nothing here: only a click draws it. Its sample sells nothing out, so the pill's
  // word is typed over a ticked gig.
  ...['chipAll', 'chipUpcoming', 'chipPast', 'ticketsLabel', 'footLabel', 'cta', 'ctaLess', 'ringText'].map((k) => ({ name: `map.${k}`, cats: ['map'], param: 'cj', value: { [k]: 'ZZ' } })),
  // The form's words and picture (plans/paperback/layout-3.md, section 9). `note` moves nothing under Paperback: neither of its own cards draws it.
  ...['available', 'para', 'note', 'price', 'bookings'].map((k) => ({ name: `form.${k}`, cats: ['form'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'form.photo', cats: ['form'], param: 'cj', value: { photo: null } },
  ...['hidden', 'static'].map((m) => ({ name: `form.badgeMode=${m}`, cats: ['form'], param: 'cj', value: { badgeMode: m } })),
  ...['hidden', 'static'].map((m) => ({ name: `map.badgeMode=${m}`, cats: ['map'], param: 'cj', value: { badgeMode: m } })),
  { name: 'map.soldLabel (ticked)', cats: ['map'], param: 'cj', base: { gigs: [{ venue: 'Venue', soldOut: true }] }, value: { gigs: [{ venue: 'Venue', soldOut: true }], soldLabel: 'ZZ' } },
  // Paperback's layout-1 gallery kicker and credit, the map's two scripts and the sold-out word, pricing's script and the badge's ring (QA round 1, session 5: JP-221 / 222 / 224 / 233 / 236).
  ...['kicker', 'railLabel'].map((k) => ({ name: `gallery.${k}`, cats: ['gallery'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Lattice's layout-1 caption on the photo its gallery opens on (QA session 2: JP-246).
  { name: 'gallery.openCaption', cats: ['gallery'], param: 'cj', value: { openCaption: 'ZZ' } },
  // Paperback's layout-2 gallery: the large photo's tag, the label that opens every photo, and the YouTube link its play disc
  // reads (plans/paperback/layout-2.md, section 6).
  ...['featureTag', 'viewLabel'].map((k) => ({ name: `gallery.${k}`, cats: ['gallery'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'gallery.youtube', cats: ['gallery'], param: 'cj', value: { youtube: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' } },
  ...['eyebrow', 'turfLabel', 'soldLabel'].map((k) => ({ name: `map.${k}`, cats: ['map'], param: 'cj', value: { [k]: 'ZZ' } })),
  ...['eyebrow', 'badgeRing'].map((k) => ({ name: `pricing.${k}`, cats: ['pricing'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Paperback's layout-2 pricing (plans/paperback/layout-2.md, section 7): the highlights under the stars line and a package's length,
  // and three keys it has no seat for (the reviewers' faces, the line beside the plan's pill, the small print).
  { name: 'pricing.perks', cats: ['pricing'], param: 'cj', value: { perks: 'ZZ' } },
  { name: 'pricing.tiers.length', cats: ['pricing'], param: 'cj', base: { tiers: [{ name: 'ZA', price: '£1' }] }, value: { tiers: [{ name: 'ZA', price: '£1', length: 'ZZ' }] } },
  // Backline's layout-2 card (plans/backline/layout-2.md, section 7): the words before its number and its stamp's three texts.
  ...['rateLabel', 'stampLead', 'stampTail', 'stampNote'].map((k) => ({ name: `pricing.${k}`, cats: ['pricing'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'pricing.images', cats: ['pricing'], param: 'cj', value: { images: [] } },
  { name: 'pricing.note', cats: ['pricing'], param: 'cj', value: { note: 'ZZ' } },
  { name: 'pricing.sub', cats: ['pricing'], param: 'cj', value: { sub: 'ZZ' } },
  // Paperback's layout-1 calendar notes and the testimonials disc's ring words (QA round 1, session 6: JP-225 / 226).
  ...['footNote', 'tileNote'].map((k) => ({ name: `calendar.${k}`, cats: ['calendar'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'testimonials.ringText', cats: ['testimonials'], param: 'cj', value: { ringText: 'ZZ' } },
  { name: 'header.avatar', cats: ['header'], param: 'cj', value: { avatar: 'https://example.test/zz.jpg' } },
  // Backline's layout-1 release ticket (2026-11-27).
  { name: 'header.showRelease=hide', cats: ['header'], param: 'cj', value: { showRelease: 'hide' } },
  ...['releaseKicker', 'releaseTitle', 'releaseEdition', 'releaseFoot', 'releaseFormat', 'releaseNo']
    .map((k) => ({ name: `header.${k}`, cats: ['header'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Headliner's layout-1 tagline (JP-199); the small line under it is `header.subtitle` above.
  { name: 'header.tagline', cats: ['header'], param: 'cj', value: { tagline: Z } },
  // Midcentury's layout-1 booking card, the lines over and under the year (call 8, section 1).
  ...['cardKicker', 'cardFoot'].map((k) => ({ name: `header.${k}`, cats: ['header'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'header.heroCta', cats: ['header'], param: 'cj', value: { heroCta: Z } },
  // JP-059: the rest of layout 2's copy — the pill over the name, the two
  // cards under the photograph, and the bio card's pill.
  { name: 'header.faceTitle', cats: ['header'], param: 'cj', value: { faceTitle: Z } },
  { name: 'header.faceBody', cats: ['header'], param: 'cj', value: { faceBody: Z } },
  // Paperback layout 2's hero (section 1): the name card's pill, the face card's script note and the place card's line.
  { name: 'header.availability', cats: ['header'], param: 'cj', value: { availability: Z } },
  { name: 'header.faceNote', cats: ['header'], param: 'cj', value: { faceNote: Z } },
  { name: 'header.placeBody', cats: ['header'], param: 'cj', value: { placeBody: Z } },
  // Backline layout 2's hero (section 1): the turned stamp beside the button.
  { name: 'header.openStamp', cats: ['header'], param: 'cj', value: { openStamp: Z } },
  // JP-061: the layout-3 portrait card's line, which was the kicker's there.
  { name: 'header.cardLine', cats: ['header'], param: 'cj', value: { cardLine: Z } },
  { name: 'bio.credit', cats: ['bio'], param: 'cj', value: { credit: Z } },
  { name: 'bio.cta', cats: ['bio'], param: 'cj', value: { cta: Z } },
  { name: 'bio.tag', cats: ['bio'], param: 'cj', value: { tag: Z } },
  // JP-082: layout 4's Listen link, on the key the bio already read.
  { name: 'bio.cta2', cats: ['bio'], param: 'cj', value: { cta2: Z } },
  // Backline's layout-1 stamp (JP-178) and player labels (JP-179).
  ...['stampLead', 'stampTail', 'stampNote'].map((k) => ({ name: `bio.${k}`, cats: ['bio'], param: 'cj', value: { [k]: 'ZZ' } })),
  // …and its layout-2 media's stamp (plans/backline/layout-2.md, section 3).
  ...['stampLead', 'stampTail', 'stampNote'].map((k) => ({ name: `media.${k}`, cats: ['media'], param: 'cj', value: { [k]: 'ZZ' } })),
  ...['nowLabel', 'sideLabel', 'trackLabel', 'ticketNo'].map((k) => ({ name: `media.${k}`, cats: ['media'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Backline's layout-1 setlist card (JP-182) and pricing ticket (JP-185).
  ...['setlistHead', 'sideStamp', 'encore'].map((k) => ({ name: `repertoire.${k}`, cats: ['repertoire'], param: 'cj', value: { [k]: 'ZZ' } })),
  ...['admitLabel', 'noLabel'].map((k) => ({ name: `pricing.${k}`, cats: ['pricing'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'map.status', cats: ['map'], param: 'cj', value: { status: Z } },
  { name: 'map.updated', cats: ['map'], param: 'cj', value: { updated: Z } },
  { name: 'map.expand', cats: ['map'], param: 'cj', value: { expand: Z } },
  // JP-060: the coverage every design prints, once each — layouts 1–3 since
  // JP-077 took layout 4's wall to `stats`, which took `base` and `terms` too.
  { name: 'map.base', cats: ['map'], param: 'cj', value: { base: Z } },
  { name: 'map.terms', cats: ['map'], param: 'cj', value: { terms: Z } },
  { name: 'map.stats', cats: ['map'], param: 'cj', value: { stats: [{ label: Z, value: Z, sub: Z }] } },
  // JP-054: layout 4's small-caps line, and the button whose default moved there.
  { name: 'form.sub', cats: ['form'], param: 'cj', value: { sub: Z } },
  { name: 'form.button', cats: ['form'], param: 'cj', value: { button: Z } },
  // JP-082: the message box's label, the one box label that was a literal.
  { name: 'form.messageLabel', cats: ['form'], param: 'cj', value: { messageLabel: Z } },
  // JP-079: layout 4's steps, and the promises they took the column from.
  { name: 'form.steps', cats: ['form'], param: 'cj', value: { steps: [{ title: Z, sub: Z }] } },
  { name: 'form.promises', cats: ['form'], param: 'cj', value: { promises: Z } },
  // JP-052: the calendar keys whose seats moved when layout 4's column became
  // the wizard's summary, and the Pricing packages it reads across sections.
  // `cta` is layout 4's Send Enquiry again since JP-082.
  { name: 'calendar.cta', cats: ['calendar'], param: 'cj', value: { cta: Z } },
  // Editorial layout 1, section 8: the scheduler's head, under each template.
  { name: 'calendar.heading', cats: ['calendar'], param: 'cj', value: { heading: Z } },
  { name: 'calendar.time', cats: ['calendar'], param: 'cj', value: { time: Z } },
  { name: 'calendar.open', cats: ['calendar'], param: 'cj', value: { open: '2026-11-05' } },
  { name: 'calendar.image', cats: ['calendar'], param: 'cj', value: { image: 'https://example.test/zz.jpg' } },
  { name: 'calendar.types', cats: ['calendar'], param: 'cj', value: { types: Z } },
  { name: 'calendar.slots', cats: ['calendar'], param: 'cj', value: { slots: [{ date: '2025-06-12', kind: Z, price: Z }] } },
  { name: 'tiers', cats: ['calendar'], param: 'tiers', value: [{ name: Z, price: Z }] },
  // JP-076: the address layout 4's Send Enquiry mails, read off the pills' href.
  { name: 'calendar.email', cats: ['calendar'], param: 'cj', value: { email: 'zq@example.test' } },
  // JP-046: layout 3's offer line beside the pricing capsule.
  { name: 'pricing.offer', cats: ['pricing'], param: 'cj', value: { offer: Z } },
  // JP-065: layout 3's stat card, its rating and the stars beside its faces.
  { name: 'testimonials.rating', cats: ['testimonials'], param: 'cj', value: { rating: Z } },
  { name: 'testimonials.stars', cats: ['testimonials'], param: 'cj', value: { stars: Z } },
  // JP-070: every package's pill, layout 4's row pill until then.
  { name: 'pricing.rowCta', cats: ['pricing'], param: 'cj', value: { rowCta: Z } },
  // JP-071: eight frame labels made fields — the bio's ID-card labels and its
  // Genres line, media's "● Popular", and layout 3's map and testimonials eyebrows.
  // (`map.kicker` reads layout 2 alone since 2026-11-12.)
  { name: 'bio.sinceLabel', cats: ['bio'], param: 'cj', value: { sinceLabel: Z } },
  { name: 'bio.roleLabel', cats: ['bio'], param: 'cj', value: { roleLabel: Z } },
  { name: 'bio.baseLabel', cats: ['bio'], param: 'cj', value: { baseLabel: Z } },
  { name: 'bio.aboutLabel', cats: ['bio'], param: 'cj', value: { aboutLabel: Z } },
  // (Media's `kicker`, `listLabel`, `countLabel` and `totalLabel` were removed 2026-11-12.)
  { name: 'map.kicker', cats: ['map'], param: 'cj', value: { kicker: Z } },
  // JP-090: four more — the bio's reference line, the map's gig-list label and
  // the form's chip-row label, and layout 1's eyebrow on `map.kicker` above.
  // (`map.listLabel` reads layout 1 alone since 2026-11-12.)
  { name: 'map.listLabel', cats: ['map'], param: 'cj', value: { listLabel: Z } },
  { name: 'form.typeLabel', cats: ['form'], param: 'cj', value: { typeLabel: Z } },
  // JP-095 (a): layout 2's labels — pricing's features label, the
  // calendar's column labels and media's fan chip.
  // The prompt prints
  // only while no day is cued, which the clockless canvas never is, so both
  // sides block the cued day (CAL_OPEN).
  { name: 'pricing.featsLabel', cats: ['pricing'], param: 'cj', value: { featsLabel: Z } },
  { name: 'calendar.dateLabel', cats: ['calendar'], param: 'cj', value: { dateLabel: Z } },
  { name: 'calendar.availLabel', cats: ['calendar'], param: 'cj', value: { availLabel: Z } },
  { name: 'calendar.prompt', cats: ['calendar'], param: 'cj',
    base: { booked: ['2025-06-12'] }, value: { booked: ['2025-06-12'], prompt: Z } },
  // Paperback's layout-2 head row (plans/paperback/layout-2.md, section 8): its three tabs, and the date button's screen-reader name.
  ...['tabDates', 'tabPackages', 'tabEnquire', 'slotCta'].map((k) => ({ name: `calendar.${k}`, cats: ['calendar'], param: 'cj', value: { [k]: Z } })),
  { name: 'media.chipLabel', cats: ['media'], param: 'cj', value: { chipLabel: Z } },
  // JP-095 (b) · JP-096: layout 2's travel card — the two locations' labels and
  // captions, the stat row's labels and the two pills — and `map.kicker`
  // above, now layout 2's alone. The home value is the header's
  // location now, so `map.base` and `who.location` above moved too.
  { name: 'map.homeLabel', cats: ['map'], param: 'cj', value: { homeLabel: Z } },
  { name: 'map.homeCaption', cats: ['map'], param: 'cj', value: { homeCaption: Z } },
  { name: 'map.venueLabel', cats: ['map'], param: 'cj', value: { venueLabel: Z } },
  { name: 'map.venueCaption', cats: ['map'], param: 'cj', value: { venueCaption: Z } },
  { name: 'map.radiusLabel', cats: ['map'], param: 'cj', value: { radiusLabel: Z } },
  { name: 'map.travelTimeLabel', cats: ['map'], param: 'cj', value: { travelTimeLabel: Z } },
  { name: 'map.feeLabel', cats: ['map'], param: 'cj', value: { feeLabel: Z } },
  { name: 'map.venueCta', cats: ['map'], param: 'cj', value: { venueCta: Z } },
  { name: 'map.routeCta', cats: ['map'], param: 'cj', value: { routeCta: Z } },
  // Paperback's layout-2 travel card tag (plans/paperback/layout-2.md, section 9).
  { name: 'map.chipLabel', cats: ['map'], param: 'cj', value: { chipLabel: Z } },
  // Paperback's layout-2 form (plans/paperback/layout-2.md, section 10): its script line and seal ring (new), and the button and the
  // line under it, whose layout-2 reach moved under Paperback.
  { name: 'form.eyebrow', cats: ['form'], param: 'cj', value: { eyebrow: Z } },
  { name: 'form.ringText', cats: ['form'], param: 'cj', value: { ringText: Z } },
  // Backline's layout-2 stamp (plans/backline/layout-2.md, section 10).
  ...['stampLead', 'stampTail', 'stampNote'].map((k) => ({ name: `form.${k}`, cats: ['form'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'form.cta', cats: ['form'], param: 'cj', value: { cta: Z } },
  { name: 'form.note', cats: ['form'], param: 'cj', value: { note: Z } },
  // Paperback's layout-2 testimonials (plans/paperback/layout-2.md, section 11): its script line (new) and the pill under the card.
  { name: 'testimonials.eyebrow', cats: ['testimonials'], param: 'cj', value: { eyebrow: Z } },
  { name: 'testimonials.cta', cats: ['testimonials'], param: 'cj', value: { cta: Z } },
  // Paperback's layout-3 rating card (plans/paperback/layout-3.md, section 10): the line under the score.
  { name: 'testimonials.sub', cats: ['testimonials'], param: 'cj', value: { sub: Z } },
  // JP-098: the gallery's 768 head row, read at tablet alone — so layout 2
  // moves in 2 of its 6 renders (tablet, canvas and live), by design. JP-120
  // (gallery) widened it to layout 1's credit line, at every width.
  { name: 'gallery.railLabel', cats: ['gallery'], param: 'cj', value: { railLabel: Z } },
  // JP-120 (gallery): layout 1's kicker (layout 4's eyebrow too), its back link
  // and its open source row's label, the last at desktop alone.
  { name: 'gallery.kicker', cats: ['gallery'], param: 'cj', value: { kicker: Z } },
  { name: 'gallery.backLabel', cats: ['gallery'], param: 'cj', value: { backLabel: Z } },
  // JP-196: Backline's layout-1 section eyebrows (the gallery's is `gallery.kicker` above).
  // Backline's layout-1 bio reference chip (JP-197) and media counter word (JP-198).
  ...['refNo', 'refNote'].map((k) => ({ name: `bio.${k}`, cats: ['bio'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'media.countLabel', cats: ['media'], param: 'cj', value: { countLabel: 'ZZ' } },
  { name: 'bio.eyebrow', cats: ['bio'], param: 'cj', value: { eyebrow: Z } },
  { name: 'media.eyebrow', cats: ['media'], param: 'cj', value: { eyebrow: Z } },
  { name: 'repertoire.eyebrow', cats: ['repertoire'], param: 'cj', value: { eyebrow: Z } },
  { name: 'map.eyebrow', cats: ['map'], param: 'cj', value: { eyebrow: Z } },
  { name: 'pricing.eyebrow', cats: ['pricing'], param: 'cj', value: { eyebrow: Z } },
  { name: 'calendar.eyebrow', cats: ['calendar'], param: 'cj', value: { eyebrow: Z } },
  { name: 'gallery.sourceLabel', cats: ['gallery'], param: 'cj', value: { sourceLabel: Z } },
  // JP-066: a song's length and layout 3's set details. The length is a column
  // of `songs`, so both sides carry the same one-song list and only the length
  // differs; the sets key a live tag, or nothing could move.
  { name: 'repertoire.songs.length', cats: ['repertoire'], param: 'cj',
    base: { songs: [{ title: 'Song', artist: 'Artist', tags: 'Weddings', length: '' }] },
    value: { songs: [{ title: 'Song', artist: 'Artist', tags: 'Weddings', length: Z }] } },
  { name: 'repertoire.sets', cats: ['repertoire'], param: 'cj', value: { sets: { weddings: { mood: Z, length: Z }, 'cocktail hour': { mood: Z, length: Z } } } },
  // JP-070 (rest): layout 3's intro line, seeded with the frame's second sentence.
  { name: 'pricing.intro', cats: ['pricing'], param: 'cj', value: { intro: Z } },
  // JP-069: a gig's year, printed nowhere and read only as layout 3's weekday,
  // so both sides carry one gig and only a real year against none differs.
  { name: 'map.gigs.year', cats: ['map'], param: 'cj',
    base: { gigs: [{ venue: 'Venue', city: 'City', time: '22:00', month: 'Jul', day: '12', year: '', link: '' }] },
    value: { gigs: [{ venue: 'Venue', city: 'City', time: '22:00', month: 'Jul', day: '12', year: '2025', link: '' }] } },
  // Backline's layout-1 map words (JP-183, JP-184), and a gig's stored Sold out tick, which no other design may draw.
  ...['stampTail', 'dotLabel', 'soldLabel'].map((k) => ({ name: `map.${k}`, cats: ['map'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Backline's layout-1 calendar ticket (JP-187) and review stamp (JP-188).
  ...['requestLabel', 'gigLabel', 'kindLabel', 'pencilLabel', 'noLabel'].map((k) => ({ name: `calendar.${k}`, cats: ['calendar'], param: 'cj', value: { [k]: 'ZZ' } })),
  ...['ringLead', 'ringTail'].map((k) => ({ name: `testimonials.${k}`, cats: ['testimonials'], param: 'cj', value: { [k]: 'ZZ' } })),
  // Backline's layout-1 footer: the column heads and Social column (JP-189) and the guest list (JP-190). The Book pill stands in the
  // list's seat, so `footer.cta` is probed with the sign-up button emptied.
  ...['exploreLabel', 'moreLabel', 'socialLabel', 'guestLabel', 'guestPlaceholder', 'guestCta'].map((k) => ({ name: `footer.${k}`, cats: ['footer'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'footer.socials', cats: ['footer'], param: 'cj', value: { socials: [{ label: 'ZZ', url: '' }] } },
  // Paperback's layout-2 bio (plans/paperback/layout-2.md, section 2): its heading, its cards, and the prose it does not draw.
  { name: 'bio.heading', cats: ['bio'], param: 'cj', value: { heading: Z } },
  // Paperback's layout-3 bio (plans/paperback/layout-3.md, section 2): the pass's script line, the seal's words and the Genres card's labels, and the ID card's rows it does not draw.
  ...['passNote', 'ringText', 'genresHeading', 'genresNote', 'para2', 'since'].map((k) => ({ name: `bio.${k}`, cats: ['bio'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'bio.para1', cats: ['bio'], param: 'cj', value: { para1: Z } },
  { name: 'bio.kinds', cats: ['bio'], param: 'cj', value: { kinds: [{ title: 'ZZ', sub: 'ZZ' }] } },
  // Paperback's layout-1 footer guest list (JP-227): the same seat, so `footer.cta` is probed with Backline's sign-up button and Paperback's both emptied.
  ...['guestHeading', 'guestEmailLabel', 'guestButton'].map((k) => ({ name: `footer.${k}`, cats: ['footer'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'footer.cta', cats: ['footer'], param: 'cj', base: { guestCta: '', guestButton: '' }, value: { guestCta: '', guestButton: '', cta: 'ZZ' } },
  // Paperback's layout-2 footer, *Statement* (section 12): the statement, the seal's words and its Show / Hide, beside the shared copyright.
  ...['statement', 'ringText', 'copyright'].map((k) => ({ name: `footer.${k}`, cats: ['footer'], param: 'cj', value: { [k]: Z } })),
  // Backline's layout-2 footer stamp (section 12): three words of its own.
  ...['stampLead', 'stampTail', 'stampNote'].map((k) => ({ name: `footer.${k}`, cats: ['footer'], param: 'cj', value: { [k]: 'ZZ' } })),
  { name: 'footer.showBadge=hide', cats: ['footer'], param: 'cj', value: { showBadge: 'hide' } },
  { name: 'map.gigs.soldOut', cats: ['map'], param: 'cj',
    base: { gigs: [{ venue: 'Venue', city: 'City', time: '22:00', month: 'Jul', day: '12', year: '', link: '', soldOut: false }] },
    value: { gigs: [{ venue: 'Venue', city: 'City', time: '22:00', month: 'Jul', day: '12', year: '', link: '', soldOut: true }] } },
  // The video (plans/paperback/layout-2.md, section 4): Paperback's layout-2 list head, Follow and avatar, and every column of a row,
  // each typed into all three rows (row 0 stands on the stage, which prints its views line but not its description). The channel
  // moves the live renders alone (View all, Follow). Designs 0 and 2 fold onto 1 and 3 (`videoDesign`), so a design-1 key reads
  // layouts 1 and 2, a design-3 key layouts 3 and 4.
  ...['heading', 'listHeading', 'allCta', 'followCta'].map((k) => ({ name: `video.${k}`, cats: ['video'], param: 'cj', value: { [k]: Z } })),
  ...['image', 'avatar'].map((k) => ({ name: `video.${k}`, cats: ['video'], param: 'cj', value: { [k]: 'https://example.test/zz.jpg' } })),
  { name: 'video.channel', cats: ['video'], param: 'cj', value: { channel: 'https://example.test/zz' } },
  ...['title', 'desc', 'meta', 'length'].map((k) => {
    const rows = (v) => ['A', 'B', 'C'].map((t) => ({ url: '', title: `Video ${t}`, desc: 'Desc', meta: 'Meta', length: '01:00', [k]: v ?? ({ title: `Video ${t}`, desc: 'Desc', meta: 'Meta', length: '01:00' })[k] }))
    return { name: `video.videos.${k}`, cats: ['video'], param: 'cj', base: { videos: rows() }, value: { videos: rows(k === 'length' ? '09:99' : Z) } }
  }),
]
const only = process.env.ONLY
if (only) PROBES.splice(0, PROBES.length, ...PROBES.filter((p) => p.name.startsWith(only)))
const base = process.env.BASE || 'http://localhost:5173'
const browser = await puppeteer.launch({ executablePath: headlessShell(), headless: 'shell' })
const html = async (page, q) => {
  for (let attempt = 0; ; attempt++) {
    try {
      await page.goto(`${base}/preview.html?${q}`, { waitUntil: 'load' })
      await new Promise((r) => setTimeout(r, 120))
      // useId differs between otherwise identical renders only if the tree does.
      return await page.evaluate(() => document.getElementById('root').innerHTML)
    } catch (e) {
      if (attempt >= 2 || !/context was destroyed|navigat/i.test(e.message)) throw e
      await new Promise((r) => setTimeout(r, 1000))
    }
  }
}
const jobs = []
for (const p of PROBES) for (const t of themes) for (const c of p.cats) for (let a = 0; a < designsOf(c, t); a++)
  for (const w of ['desktop', 'tablet', 'mobile']) for (const live of ['', '&live=1']) jobs.push({ p, t, c, a, w, live })
const hits = {}
let i = 0
const worker = async () => {
  const page = await browser.newPage()
  await page.setViewport({ width: 1300, height: 900 })
  while (i < jobs.length) {
    const { p, t, c, a, w, live } = jobs[i++]
    const q = `cat=${c}&arch=${a}&theme=${t}&w=${w}${live}`
    const enc = (v) => `&${p.param}=${encodeURIComponent(JSON.stringify(v))}`
    const moved = (await html(page, q + (p.base ? enc(p.base) : ''))) !== (await html(page, q + enc(p.value)))
    const k = `${p.name} | theme ${t} | ${c}`
    ;(hits[k] ??= {})[a] = ((hits[k] ?? {})[a] ?? 0) + (moved ? 1 : 0)
  }
  await page.close()
}
await Promise.all(Array.from({ length: 6 }, worker))
await browser.close()
for (const k of Object.keys(hits).sort()) {
  const row = Object.entries(hits[k]).filter(([, n]) => n).map(([a, n]) => `layout ${+a + 1}${n === 6 ? '' : ` (${n}/6)`}`)
  if (row.length) console.log(`${k}: ${row.join(', ')}`)
}
console.log(`${jobs.length * 2} renders`)
