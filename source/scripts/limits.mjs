// Character-cap probe (plans/char-limits.md): for each text field, repeater
// column and list item a section reads, the most characters of realistic prose
// that still draw the way the Figma frame does at all three widths. Needs
// `npm run dev` on :5173 (BASE overrides).
//
//   node scripts/limits.mjs <cat[,cat]> [--themes=0,1,2,3,4,5,6,7,8,9] [--keys=heading,tracks.title]
//                           [--widths=desktop,tablet,mobile] [--out=<file.jsonl>]
//   node scripts/limits.mjs <cats> --check     every cap in FIELDS re-rendered at the cap
//   node scripts/limits.mjs <cats> --seeds     every seed within its cap, no browser
//   node scripts/limits.mjs x --seed-list      the census's seed strings (census/seeds.json)
//   --prose                                    prose for every key (no KEY_SAMPLES override)
//   --designs=0,1                              only these designs (0-based)
//   --extra-lines=songs.title                  these keys one line past the frame's (`who.title:20`: twenty)
//   --no-floor=stats.value                     these keys may shrink without bound
//   --upright                                  turned boxes measured upright (a turned deck's boxes cross by their bounding boxes)
//
// A key is `heading`, `tracks.title` (a repeater column, row 0 of the seed),
// `tags[]` (a list's item, item 0) or `tags#` (a list's item count), or
// `who.kicker` / `who.title` (a header key as another section prints it, through
// &who= / &name=), or `who.seal` (the name on the section's seal ring).
//
// Each render is preview.html with &noclamp=1, the field's value a prose sample
// cut to N characters. Its seats are the smallest elements whose text holds the
// whole value (whitespace dropped, case folded; a list item, or every item of a
// list). Every sample opens with "Kestrel", a word no section prints. N fails
// when, at any seat:
//   lines  — a seat draws more lines than it is allowed: the Figma census's
//            count for the seed's box (plans/char-limits/census/) or, with no
//            census entry, the seed's own line count at that width;
//   box    — ink runs past an ancestor's box, or a box clips its text
//            (scrollWidth past clientWidth, an ellipsis), that a short value
//            did not;
//   page   — the section root scrolls sideways;
//   overlap — its ink meets a text, image or control box a short value's did not;
//   shrink — its font size falls below FLOOR (default: any shrink at all);
//   ring   — on a seal's ring (text on a circular path, set twice), a copy runs
//            off its path, meets the other copy or meets a new mark. Only the
//            seal's own probes read a ring (header `badgeText`, `who.seal`):
//            the page clamps the ring's copy of the name apart (sealCap), so
//            every other probe leaves ring seats alone, and the seal's probes
//            leave every other seat alone;
//   fit    — a stamp's text (a field marked `stamp`: Backline's layout-1 bio) is wider, unsqueezed, than the room its svg
//            node states in `data-fit` (its arc's length, or the stamp's middle). It is the one test such a field takes:
//            `textLength` squeezes a long word onto its arc without leaving the path, which the ring test cannot see.
// The name (`title`, `who.title`) is allowed EXTRA_LINES past the frame's.
// Block fields (`type: 'area'` but a heading or the footer's statement, the quote and blurb columns) skip `lines`.
// The cap is the largest passing N under all three samples, the minimum over
// the widths (and layout 3's composed desktop column, where the section has one).
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
import { headlessShell } from './headless-shell.mjs'
import * as D from '../src/builder/data.js'

const argv = process.argv.slice(2)
const opt = (k, d) => { const a = argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d }
const flag = (k) => argv.includes(`--${k}`)
const cats = (argv.find((a) => !a.startsWith('--')) || '').split(',').filter(Boolean)
if (!cats.length) { console.error('usage: node scripts/limits.mjs <cat[,cat]> [--themes=] [--keys=] [--check|--seeds]'); process.exit(1) }
const themes = opt('themes', '0,1,2,3,4,5,6,7,8,9').split(',').map(Number)
const keysOnly = opt('keys', '') ? opt('keys', '').split(',') : null
const designsOnly = opt('designs', '') ? opt('designs', '').split(',').map(Number) : null // 0-based
const widths = opt('widths', 'desktop,tablet,mobile').split(',')
const out = opt('out', '')
const base = process.env.BASE || 'http://localhost:5173'
// The Figma census (plans/char-limits/census/, FRAMES.md): per template and
// layout, the line count each seed string's box draws at each width.
const CENSUS_DIR = new URL('../../plans/char-limits/census/', import.meta.url)
const alnum = (t) => String(t).toLowerCase().replace(/[^a-z0-9]/g, '')
const CENSUS_SEEDS = (() => { try { return JSON.parse(fs.readFileSync(new URL('seeds.json', CENSUS_DIR))) } catch { return [] } })()
const SEED_IDX = new Map(CENSUS_SEEDS.map((x, i) => [x, i]))
const CENSUS = {}
const SECTIONS = {
  header: ['Hea'], bio: ['Bio', 'Tag'], media: ['Med'], video: ['Vid'], gallery: ['Gal'], repertoire: ['Rep'],
  map: ['Eve'], pricing: ['Pri'], calendar: ['Boo'], form: ['Enq'], testimonials: ['Tes'], footer: ['Foo', 'Com'],
}
const WIDTHS = ['desktop', 'tablet', 'mobile']
// The lines Figma draws the seed `seed` in, for section `cat` of template
// `themeName` at design `design` and width `w`: its own section's box, else
// any section's (layout 3's narrow frames nest the composed sections), else null.
function censusLines(cat, themeName, design, w, seed) {
  const i = SEED_IDX.get(alnum(seed))
  if (i === undefined) return null
  const file = `${themeName}-${design}`
  if (!(file in CENSUS)) {
    try {
      const j = JSON.parse(fs.readFileSync(new URL(`${file}.json`, CENSUS_DIR)))
      CENSUS[file] = Object.values(j).map((str) => {
        const m = new Map()
        for (const e of str.split(' ').filter(Boolean)) {
          const [, idx, sec, lines] = e.match(/^(\d+)([A-Za-z?]{1,3})(?::(\d+))?/)
          const key = `${idx}|${sec}`
          m.set(key, Math.max(m.get(key) ?? 0, lines ? +lines : 1))
        }
        return m
      })
    } catch { CENSUS[file] = null }
  }
  const m = CENSUS[file]?.[WIDTHS.indexOf(w)]
  if (!m) return null
  const own = (SECTIONS[cat] ?? []).map((sec) => m.get(`${i}|${sec}`)).filter((n) => n != null)
  if (own.length) return Math.max(...own)
  const any = [...m].filter(([k]) => k.startsWith(`${i}|`)).map(([, n]) => n)
  return any.length ? Math.max(...any) : null
}
// A shrink seat's floor, as a fraction of its short-value font size, and the
// lines a seat may take past the frame's: the artist's name (the h1, the nav
// brand, the layout-3 card name and every consumer's display of it) may take
// one line more than the frame and shrink to 75% of the seed's size (session 1,
// user call, 2026-10-13). Every other seat keeps the frame's lines and size.
const FLOOR = { title: 0.75, 'who.title': 0.75 }
// The video's layout-2 row titles wrap to two lines and clamp (notes/video.md,
// *YouTube links*): the seed's one line is not the frame's limit there.
// `tileNote` (Paperback's calendar, JP-225): the frame sets two short lines in a 126-wide box over the speaker tile's corner, and a third reads over the tile without meeting its art (session 6).
const EXTRA_LINES = { title: 1, 'who.title': 1, 'videos.title': 1, tileNote: 1 }
// The header's own title is FITTED to a share of the header, whatever its length
// (plans/header-fit.md, user call 2026-11-18): it sets smaller down to half its
// layout's size, and takes the lines that takes, so it has no line census and
// its floor is 0.5. It still fails `box`, `overlap` and `page`, which is what a
// title that outgrows its room, or a fixed root that clips it, looks like.
const FITTED = new Set(['header.title'])
const HEAD_MAX = 80 // the highest cap the header's Title box takes (plans/header-fit.md)
const fitted = (p) => FITTED.has(`${p.cat}.${p.key}`)
// --extra-lines=songs.title gives a key one line past the frame's, to read the
// alternative a user call would allow (JP-104's two-line title at repertoire
// layout 3's 768 and 390, session 5), as --prose reads session 4's.
// `key:N` gives it N lines instead: Midcentury's footer name sets one word a
// line (plans/midcentury/layout-1.md, section 11), so its check is
// `footer --extra-lines=who.title:20`.
for (const k of (opt('extra-lines', '') || '').split(',').filter(Boolean)) {
  const [key, n] = k.split(':')
  EXTRA_LINES[key] = n == null ? 1 : Number(n)
}
// One line more at one template's design: Retro's testimonials layout 1
// composes who · role into a byline whose wrap is designed (whiteSpace normal;
// the seeded row 1 takes two lines at 390), so the pills under it, which are
// nowrap and fail by box, bound the two columns (session 9).
// The footer's second link column at 390 under Pop and Editorial fills the row
// and wraps (SHOWS/ over COVERAGE, notes/footer.md), the frame's own second line
// in a seat the reference holds with "About"; every other link seat is nowrap,
// so the line is inert there (session 11).
const EXTRA_AT = { 'testimonials.quotes.who': { Retro: [0] }, 'testimonials.quotes.role': { Retro: [0] },
  'footer.links.label': { Pop: [0], Editorial: [0] } }
// A literal a row drops under the value by design, which the overlap test lets
// it meet: Pop's 390 small print wraps as a whole past its room, the credit under
// the copyright (JP-122), and at its 0.86 line the two lines' text boxes overlap
// where their ink does not (session 11).
const DROPS = { 'footer.copyright': { Pop: [D.FOOTER_CREDIT] } }
// Keys whose seat stands over the header's name: the name is read on its line boxes there (?namebox=1). Paperback's two
// layout-1 pills sit 10 over a name set at line-height .8, whose em box runs 17 px up into them where no glyph does, and
// the column is in flow, so a wrapped pill row pushes up instead (JP-232).
const NAME_BOX = { 'header.kicker': { Paperback: [0] }, 'header.location': { Paperback: [0] } }
// --no-floor=stats.value lets a key's fitted seat shrink without bound, to read
// a fit the user left floorless (map layout 4's stat value, JP-110, session 8).
for (const k of (opt('no-floor', '') || '').split(',').filter(Boolean)) FLOOR[k] = 0
// The bio heading is fitted to its widest word at the four designs that stack it
// one word to a line at 1440 (session 12): it takes the name's floor there.
// --no-floor=heading still lets it shrink without bound.
const FLOOR_AT = { 'bio.heading': { Lime: [0], Editorial: [0], Pop: [0, 3], Lattice: [0], Paperback: [0, 2], Headliner: [0], Midcentury: [0] },
  // Headliner's calendar head is fitted to the room left of the up arrow at 768 and 390 (plans/headliner/layout-1.md, section 8): it sets down to 75 % before it wraps.
  'calendar.heading': { Headliner: [0] },
  // Backline's testimonials score steps from 12 to 10 px past three characters, so `4.95/5` clears the stamp's inner ring
  // (plans/backline/layout-1.md, section 10). The step is the page's, so the cap of 4 holds with it.
  'testimonials.rating': { Backline: [0] },
  // Midcentury's, Headliner's, Backline's and Lattice's layout-2 stat values are fitted to their tile by their widest word (section 9 of each plan), so a long word sets smaller
  // instead of breaking inside itself: each takes the name's floor.
  'map.travelTime': { Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1] }, 'map.fee': { Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1] },
  // Headliner's and Backline's layout-2 gig dates are fitted to their column (`vm.gigs[].dateEms`).
  'map.gigs.month': { Headliner: [1], Backline: [1] }, 'map.gigs.day': { Headliner: [1], Backline: [1] },
  // …and so is its layout-2 form card's price, in a column at most half the card's head row (section 10), and Headliner's, Backline's and Lattice's (section 10 of each plan).
  'form.price': { Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1] },
  // …and its layout-2 footer's statement, fitted to its column by its widest word (section 12).
  'footer.statement': { Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1] } }
const shrinkFloor = (p, themeName, a) => fitted(p) ? 0.5 : FLOOR[p.key] ?? (FLOOR_AT[`${p.cat}.${p.key}`]?.[themeName]?.includes(a) ? 0.75 : 1)
// A repeater's list count whose chip row is the union over every row (session 5).
const UNION_COUNT = new Set(['songs.tags#'])

const SAMPLES = [
  'Kestrel nights and golden hour sets for weddings, parties and late shows across the city and the coast, with live sax, warm vinyl and a dance floor that stays full until the very last song of the evening. Every booking is planned around your guests, your venue and the music you love most, from the first dance to the final encore and the taxi home.',
  'Kestrel Sound brings soulful house, disco classics and modern pop to every room it plays, reading the crowd from the opening record and building the night slowly towards a big finish. Ask about acoustic sets for ceremonies, drinks receptions and quiet dinners, or a full band with lights and staging for festival stages and summer parties outdoors.',
  'Kestrel Booking is open most weekends from early spring right through winter for private hire, corporate events and charity nights, with travel included across the north west and fair rates further afield. Send a date, a rough guest count and the kind of evening you have in mind, and you will hear back within a day with a quote and a short plan.',
]
// --check adds a fourth, all lower-case (the plan's "three samples and an
// all-lowercase one").
const RUN_SAMPLES = flag('check') ? [...SAMPLES, SAMPLES[0].toLowerCase()] : SAMPLES
// A key whose realistic value is not prose. A package's price splits at its
// first digit (priceParts: a small lead, the big amount, a small tail), so it
// grows in its tail: "£475 — £1,450 per evening". Prose has no digit and sets
// whole in the big numeral, the "Price on application" case, read with
// --prose (session 4).
const PROSE_TAIL = ' and a short plan for the whole evening, with travel, sound and lighting all included in the quote you are sent within a day of asking, across the north west and further afield on request for the right date and the right room, from the first dance to the very last song of the night.'
const KEY_SAMPLES = flag('prose') ? {} : {
  'tiers.price': [
    `£475 — £1,450 per evening, plus travel beyond fifty miles${PROSE_TAIL}`,
    `From £1,250 + VAT for the full day, ceremony to last dance${PROSE_TAIL}`,
    `£685 per set, two sets of ninety minutes with a break${PROSE_TAIL}`,
  ],
  // A gig's month and day are date parts, set in fixed stamps and discs and
  // in the composed meta lines (session 8). The month is the artist's free
  // text, matched by its first three letters (gigStamp), so it is read as month
  // names; the day as a date's digits, led by a pair no seed or literal on the
  // map prints ("12" is inside "12 mile radius" and "120").
  'gigs.month': ['September', 'February', 'December'].map((m) => `${m}${PROSE_TAIL}`),
  'gigs.day': ['28th–30th', '31st & 1st', '17th to 19th'].map((d) => `${d}${PROSE_TAIL}`),
  // The price's first number run, the big numeral (`cols.price.num`): digits
  // alone, since a run sets whole in the numeral. Three digits, for the widest.
  'tiers.price.num': ['8', '0', '4'].map((d) => d.repeat(400)),
}
const samplesOf = (p) => {
  const ks = KEY_SAMPLES[p.key]
  return !ks ? RUN_SAMPLES : flag('check') ? [...ks, ks[0].toLowerCase()] : ks
}
const textOf = (si, n, p) => samplesOf(p)[si].slice(0, n).replace(/\s+$/, (m) => 'x'.repeat(m.length))

// The text columns of each repeater, and the lists among them.
const COLS = {
  songs: { title: {}, artist: {}, length: {}, tags: { list: ',' } },
  sets: { mood: {}, length: {} },
  tracks: { title: {}, sub: {} },
  gigs: { venue: {}, city: {}, time: {}, month: {}, day: {} },
  slots: { kind: {}, price: {} },
  stats: { label: {}, value: {}, sub: {} },
  steps: { title: {}, sub: {} },
  kinds: { title: {}, sub: {} },
  videos: { title: {}, desc: {}, meta: {}, length: {} },
  tiers: { name: {}, price: {}, tags: { list: ',' }, blurb: { block: true }, feats: { list: '\n' }, length: {} },
  formFields: { label: {}, placeholder: {} },
  quotes: { who: {}, quote: { block: true }, role: {}, when: {} },
  links: { label: {} },
  socials: { label: {} },
}
const LISTS = { tags: ',', types: ',', rings: ',', promises: '\n' }
const SKIP = new Set(['image', 'images', 'url', 'email', 'date', 'select', 'booked'])
// `type: 'area'` keys that are display heads, not blocks (probesOf).
const HEADS = new Set(['heading', 'statement'])

// The seed rows a repeater's column is probed in, EditPanel's resolvers. Tracks
// take their artwork in the page (photos.js imports images), filled in later.
function seedRows(cat, f, themeName, design) {
  switch (f.type) {
    case 'songs': return D.songSeed(themeName, design)
    // A design that draws Sold out (`sellsOut`: layout 1 of Backline, Paperback, Headliner and Lattice, and Paperback's layout 3) is probed with row 0 ticked: its
    // stamp or pill, wider than a Tickets button, leaves the narrowest venue column. The tick is stored, since the sample's own default
    // drops once the probe rewrites its venue.
    case 'gigs': {
      const rows = D.gigsSeed(themeName, design)
      return D.sellsOut(themeName, design) ? rows.map((r, i) => (i === 0 ? { ...r, soldOut: true } : r)) : rows
    }
    case 'tiers': return D.tiersSeed(themeName, design)
    case 'quotes': return D.quotesSeed(themeName, design)
    case 'links': return D.footerLinksSeed(themeName, design)
    case 'socials': return D.FOOTER_SOCIALS
    case 'slots': return D.slotsSeed(themeName, design)
    case 'stats': return D.MAP_STATS_4
    case 'steps': return D.FORM_STEPS
    case 'kinds': return D.KINDS_PAPERBACK
    case 'videos': return D.videoSeed(themeName, design)
    case 'formFields': return D.formFieldsSeed(themeName, design)
    case 'sets': return D.repSetsOf({}, themeName, design)
    case 'tracks': return D.tracksSeed(themeName, design).map(([name, dur, rel], i) => ({ title: name, sub: `${rel} · ${dur}`, image: `@art${i}`, audio: D.TRACK_AUDIO[i] ?? '' }))
    default: return null
  }
}

// Every probe a section's fields make: { key, cat, f, col?, list?, mode, block }.
function probesOf(cat) {
  const ps = []
  for (const f of D.FIELDS[cat] ?? []) {
    if (SKIP.has(f.type)) continue
    if (COLS[f.type]) {
      for (const [col, spec] of Object.entries(COLS[f.type])) {
        if (spec.list) {
          ps.push({ key: `${f.k}.${col}[]`, cat, f, col, list: spec.list, mode: 'item' })
          // A list one item a line (a package's features) grows down its card, so its
          // count is a block's: bound by box, overlap and page, not lines (session 4).
          ps.push({ key: `${f.k}.${col}#`, cat, f, col, list: spec.list, mode: 'count', block: spec.list === '\n' })
        } else ps.push({ key: `${f.k}.${col}`, cat, f, col, mode: 'text', block: !!spec.block })
      }
      // A package's price also has the numeral cap: the same column, probed with digits.
      if (f.type === 'tiers') ps.push({ key: 'tiers.price.num', cat, f, col: 'price', mode: 'text', num: true })
      continue
    }
    if (f.type === 'tracks' || f.type === 'songs') continue
    const list = f.list ?? LISTS[f.k]
    if (list) {
      ps.push({ key: `${f.k}[]`, cat, f, list, mode: 'item' })
      // The form's promises are one a line down a hugging column, the package
      // features' shape, so their count is a block's too (session 10).
      ps.push({ key: `${f.k}#`, cat, f, list, mode: 'count', block: list === '\n' })
    // A heading is a display head, held to its frame's lines, though it is a
    // textarea where a layout keeps a typed break (testimonials layout 2, the
    // form's): `type: 'area'` there is the box, not a paragraph (session 9). The
    // footer's statement is the same hand-scaled head (session 11).
    } else ps.push({ key: f.k, cat, f, mode: 'text', block: f.type === 'area' && !HEADS.has(f.k) })
  }
  // The header's keys as the other sections print them.
  if (cat !== 'header') {
    for (const k of ['kicker', 'location']) ps.push({ key: `who.${k}`, cat, who: k, mode: 'text' })
    ps.push({ key: 'who.tags[]', cat, who: 'tags', list: ',', mode: 'item' })
    ps.push({ key: 'who.tags#', cat, who: 'tags', list: ',', mode: 'count' })
    ps.push({ key: 'who.title', cat, who: 'title', mode: 'text' })
    ps.push({ key: 'who.seal', cat, who: 'title', mode: 'text', ring: true })
  }
  return keysOnly ? ps.filter((p) => keysOnly.includes(p.key)) : ps
}

// The seed string of a probe's value, as the panel resolves it (fieldSeed).
function seedOf(p, themeName, design) {
  if (p.who === 'title') return 'Kai Mercer'
  if (p.who) return { kicker: D.kickerSeed(themeName), location: D.FIELDS.header.find((f) => f.k === 'location')?.d ?? '', tags: D.tagLabelsSeed(themeName, design) }[p.who]
  if (p.col) {
    const rows = seedRows(p.cat, p.f, themeName, design)
    const r0 = Array.isArray(rows) ? rows[rowsAt(p, design, themeName)[0]] : rows && Object.values(rows)[0]
    return String(r0?.[p.col] ?? '')
  }
  const v = D.fieldSeed({ cat: p.cat, f: p.f, themeName, design, artistName: 'Kai Mercer', email: D.FORM_EMAIL })
  return Array.isArray(v) ? v.join(p.list === '\n' ? '\n' : ', ') : String(v ?? '')
}

// The query that sets a probe's value to `v` (the whole string for text, the
// list for item / count modes).
function queryOf(p, themeName, design, v) {
  if (p.who === 'title') return `&name=${encodeURIComponent(v)}`
  if (p.who) return `&who=${encodeURIComponent(JSON.stringify({ [p.who]: v }))}`
  if (p.col) {
    const rows = seedRows(p.cat, p.f, themeName, design)
    const at = rowsAt(p, design, themeName)
    let next
    if (Array.isArray(rows)) next = rows.map((r, i) => (at.includes(i) ? { ...(Array.isArray(r) ? {} : r), [p.col]: v } : r))
    else { const [k0] = Object.keys(rows); next = { ...rows, [k0]: { ...rows[k0], [p.col]: v } } }
    return `&cj=${encodeURIComponent(JSON.stringify({ ...KEY_CJ[`${p.cat}.${p.key}`], [p.f.k]: next }))}`
  }
  return `&cj=${encodeURIComponent(JSON.stringify({ ...KEY_CJ[`${p.cat}.${p.key}`], ...twinsOf(p, themeName, design), [p.f.k]: v }))}`
}
// The rows a column's value is written into: row 0, and at map layout 2 row 1
// as well, since its panel features the page's first gig and its list is the
// page minus that gig, so row 0 never reaches a list row (session 8). A review
// goes into every row: the testimonials' walls (layouts 3 and 4) seat each row
// in a cell of its own width, and row 0's is not the narrowest (session 9).
// A footer link goes into every row: the rows are halved into two columns side
// by side, so a label in one column pushes or is pushed by the other, and the
// second column's last row stands beside Pop's sun (session 11).
// A video goes into every row on the layout 2s with a `COPY2.video` row (Paperback's, Midcentury's, Headliner's, Backline's, Lattice's; section 4 of each plan): row 0 stands on the stage and the
// others in the list, whose title, release line, views line and length are other seats than the stage's.
// A package goes into the row the card shows on the layout 2s with a `COPY2.pricing` row (Paperback's, Midcentury's, Headliner's, Backline's, Lattice's; section 7 of each plan): the Featured one (`tierShownOf`), the Wedding Set.
// Paperback's layout 3 draws every package in a row of its own, the text columns taking what its price leaves (section 7): every row.
const rowsAt = (p, design, themeName) => (p.f?.type === 'tiers' && D.copy3('pricing', themeName, design) ? D.tiersSeed(themeName, design).map((_, i) => i)
  : p.f?.type === 'quotes' ? Array.from({ length: p.f.max ?? 8 }, (_, i) => i)
  : p.f?.type === 'videos' && D.copy2('video', themeName, design) ? D.VIDEO_SEED_PAPERBACK2.map((_, i) => i)
  : p.f?.type === 'tiers' && D.copy2('pricing', themeName, design) ? [D.tierShownOf(D.tiersSeed(themeName, design))]
  : p.f?.type === 'links' ? D.FOOTER_LINKS.map((_, i) => i)
  : p.f?.type === 'socials' ? D.FOOTER_SOCIALS.map((_, i) => i)
  // Midcentury's, Headliner's, Backline's and Lattice's layout-2 maps rest on the sample's third gig (`mapCueOf`), so their map card's venue and the travel card's city
  // are row 2's: that row is written too (section 9 of each plan; Paperback's caps were measured on the first two).
  : p.cat === 'map' && p.f?.type === 'gigs' && design === 1 ? (themeName === 'Midcentury' || themeName === 'Headliner' || themeName === 'Backline' || themeName === 'Lattice' ? [0, 1, 2] : [0, 1]) : [0])
// Content a key needs on the page before it prints at all: the calendar's
// prompt shows only while no day is cued, so the cued day (`open`) is booked,
// reach.mjs's staging (session 7). A slot's kind is read in its row alone: the
// foot's composed line ("Thursday evening selected") wraps or ellipsizes by
// design, so the cued day is booked and the foot prints the prompt instead.
// The footer's Book pill stands in the guest list's seat on Backline's layout 1 (JP-190), so it is probed with the sign-up button
// emptied; no other template reads that key.
const KEY_CJ = { 'calendar.prompt': { booked: [D.CAL_OPEN] }, 'calendar.slots.kind': { booked: [D.CAL_OPEN] }, 'footer.cta': { guestCta: '', guestButton: '' } }
// A sibling field whose seed prints the same string (media layout 2's counter
// and fan chip are both "Featured") would be a seat of the probe's reference
// as well, so it is renamed for the probe: the reference seats this field alone.
function twinsOf(p, themeName, design) {
  const seed = alnum(seedOf(p, themeName, design))
  const out = {}
  // Paperback's layout-3 sample sells nothing out (`gigSoldOut`), so its pill is probed with row 0 ticked.
  if (p.key === 'soldLabel' && D.copy3('map', themeName, design)) out.gigs = D.gigsSeed(themeName, design).map((r, i) => (i === 0 ? { ...r, soldOut: true } : r))
  if (!seed) return out
  for (const f of D.FIELDS[p.cat] ?? []) {
    if (f === p.f || SKIP.has(f.type) || COLS[f.type] || !D.fieldReach(f, themeName, design)) continue
    const v = D.fieldSeed({ cat: p.cat, f, themeName, design, artistName: 'Kai Mercer', email: D.FORM_EMAIL })
    // A sibling that holds the seed inside its own copy is a twin too: the
    // layout-3 intro's "booking" seats the Book pill's seed "Book" (session 4).
    if (typeof v === 'string' && (alnum(v) === seed || (seed.length >= 3 && alnum(v).includes(seed)))) out[f.k] = 'Zq'
  }
  return out
}
// A seat that prints the part before the first comma: Backline's calendar ticket and its town (JP-187), Paperback's
// bio line (JP-228) and Lattice's bio foot (JP-249). Its samples are read without commas, or the text past one would be
// missing from the seat.
const TOWN_SEATS = { 'calendar.who.location': { Backline: [0] }, 'bio.who.location': { Paperback: [0, 2], Lattice: [0] } }
const townSeat = (p, themeName, design) => !!TOWN_SEATS[`${p.cat}.${p.key}`]?.[themeName]?.includes(design)
// A slot price that sets its leading words small over the amount, and drops them at 390 (the layout 2s with a `COPY2.calendar` row: Paperback's,
// Midcentury's and Headliner's, section 8 of each plan), is read with prices, digits early, so the cut falls where a real price's does (`From` | `£1,250 for…`). Every other slot price
// keeps the prose samples its cap was measured with (these fail six of them at their caps).
const PRICE_SAMPLES = [
  `From £1,250 for the evening, plus travel beyond fifty miles${PROSE_TAIL}`,
  `From £2,400 – £3,100 depending on the date and the room${PROSE_TAIL}`,
  `Starting at £900 + VAT for a two-hour set and an encore${PROSE_TAIL}`,
]
const priceSeat = (p, themeName, design) => p.cat === 'calendar' && p.key === 'slots.price' && !!D.copy2('calendar', themeName, design)
// The value at length n: the text, a list whose item 0 is the text, or a list
// of n items cut from the seed's own (cycled).
function valueAt(p, seed, si, n, themeName, design) {
  if (priceSeat(p, themeName, design)) {
    const ps = flag('check') ? [...PRICE_SAMPLES, PRICE_SAMPLES[0].toLowerCase()] : PRICE_SAMPLES
    return ps[si].slice(0, n).replace(/\s+$/, (m) => 'x'.repeat(m.length))
  }
  if (townSeat(p, themeName, design)) return samplesOf(p)[si].replace(/,/g, '').slice(0, n).replace(/\s+$/, (m) => 'x'.repeat(m.length))
  if (p.mode === 'text') return textOf(si, n, p)
  const items = seed.split(p.list).map((t) => t.trim()).filter(Boolean)
  const j = p.list === ',' ? ', ' : '\n'
  if (p.mode === 'item') return [textOf(si, n, p), ...items.slice(1)].join(j)
  // A repeater column's items are drawn from every seeded row's list and kept
  // distinct (a numbered copy past the pool): a chip row built from them
  // (repChips) drops a repeat, so row 0's lone "Solo" cycled would draw two
  // chips at any count (session 4).
  if (p.col) {
    const pool = [...new Set(seedsOf(p, themeName, design).flatMap((v) => v.split(p.list).map((t) => t.trim()).filter(Boolean)))]
    if (!pool.length) pool.push('Kestrel')
    // The songs' chip row is the union of every song's tags, and the other rows
    // keep the seed's, so a "Kestrel" lead adds a chip at any count. Leading with
    // the seeded tags reads what the count can mean: how many distinct chips the
    // row holds, so one song may carry every chip it shows (session 5).
    if (UNION_COUNT.has(p.key)) {
      return Array.from({ length: n }, (_, i) => (i < pool.length ? pool[i] : `Kestrel ${i + 1}`)).join(j)
    }
    return Array.from({ length: n }, (_, i) => (i === 0 ? 'Kestrel'
      : i < pool.length ? pool[i] : `${pool[i % pool.length]} ${Math.floor(i / pool.length) + 1}`)).join(j)
  }
  const pool = items.length ? items : ['Kestrel']
  return Array.from({ length: n }, (_, i) => (i === 0 ? `Kestrel ${pool[0]}`.slice(0, Math.max(7, pool[0].length)) : pool[i % pool.length])).join(j)
}

// The strings a value's seat must hold: the whole text, list item 0, or every
// item of the list — compared with all whitespace dropped and lower-cased, so a
// face split into word spans or cased in JS still matches.
const squash = (t) => String(t).replace(/\s+/g, '').toLowerCase()
function needlesOf(p, v) {
  if (p.mode === 'text') return [squash(v)]
  const items = v.split(p.list).map((t) => t.trim()).filter(Boolean)
  return p.mode === 'item' ? [squash(items[0] ?? '')] : [...new Set(items.map(squash))]
}

// In the page: the seats holding every needle (the smallest such elements) and
// their measurements.
function measure(needles, drops = []) {
  const root = document.getElementById('root').firstElementChild
  const R = root.getBoundingClientRect()
  const squash = (t) => t.replace(/\s+/g, '').toLowerCase()
  const all = [...root.querySelectorAll('*')]
  // `--upright` (the URL's &upright=1): every turned box is set upright before anything is measured, so a text range's
  // bounding box, which is the axis-aligned box of a turned line, is its own width and height. Paperback's pricing deck
  // turns each card up to 3 degrees, and a wider numeral then crossed the name row's box above it (the boxes, not the ink).
  if (/[?&]upright=1/.test(location.search)) {
    for (const e of all) {
      if (e instanceof SVGElement) continue
      const cs = getComputedStyle(e)
      if (cs.transform !== 'none') e.style.transform = 'none'
      if (cs.rotate && cs.rotate !== 'none') e.style.rotate = 'none'
    }
  }
  const holds = (el) => { const t = squash(el.textContent); return needles.every((n) => t.includes(n)) }
  const seats = all.filter((el) => holds(el) && ![...el.children].some(holds))
    .filter((el) => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden')
  const textRects = (n) => {
    const rg = document.createRange(); rg.selectNodeContents(n)
    const rs = [...rg.getClientRects()].filter((r) => r.width > 0.5 && r.height > 0.5)
    // A fitted key is measured on its LINE boxes (?linebox=1): the name sets at
    // line-height .75-.89, so the font's own em box, which a text range returns,
    // runs a quarter-size past the line above and below it where no glyph does
    // (plans/header-fit.md). The shrink is what keeps those lines apart.
    if (!/[?&](line|name)box=1/.test(location.search)) return rs
    const el = n.nodeType === 3 ? n.parentElement : n
    if (!el.closest('h1')) return rs // only the name's own lines: the cards print it too, by their own rules
    const lh = parseFloat(getComputedStyle(el).lineHeight)
    return rs.map((r) => {
      const d = Number.isFinite(lh) && r.height > lh ? (r.height - lh) / 2 : 0
      return { left: r.left, right: r.right, width: r.width, top: r.top + d, bottom: r.bottom - d, height: r.height - 2 * d }
    })
  }
  const inkOf = (el) => {
    const rects = []
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    for (let n; (n = tw.nextNode());) if (n.nodeValue.trim()) rects.push(...textRects(n))
    return rects
  }
  // Text, image and control boxes, for the overlap test: an element's own text
  // lines, or its box when it is a picture or a control.
  const others = []
  const turnedUp = (e) => {
    for (let a = e; a && a !== root; a = a.parentElement) {
      const cs = getComputedStyle(a)
      if (cs.transform !== 'none' || (cs.rotate && cs.rotate !== 'none')) return true
    }
    return false
  }
  for (const el of all) {
    const cs = getComputedStyle(el)
    if (cs.visibility === 'hidden' || cs.display === 'none') continue
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.nodeValue.trim())
    const pic = ['IMG', 'SVG', 'VIDEO', 'CANVAS', 'BUTTON', 'INPUT', 'TEXTAREA'].includes(el.tagName.toUpperCase())
      || /url\(/.test(cs.backgroundImage)
    // Letters round a print copy may cross (below) are met by their glyphs: a textPath's line box is its whole arc's.
    if (own.length) others.push({ el, rs: own.flatMap(textRects), loose: el.tagName === 'textPath' && !!el.ownerSVGElement.querySelector('[data-underprint]') })
    // A drawing or a turned picture is met by its painted pixels, not its box
    // (`paints`): the box of a turned square is wider than its ink (session 6).
    else if (pic) others.push({ el, rs: [el.getBoundingClientRect()], loose: el.tagName.toUpperCase() === 'SVG' || turnedUp(el) })
  }
  const hit = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left))
    * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)) > 2
  // Whether `el` paints anywhere in the meet of boxes a and b: a 6 × 6 grid of
  // hit tests. Pop's layout-4 sun and Editorial's layout-1 tape met a gallery
  // label's line box by their turned squares' corners, where neither has ink.
  // Pointer events are switched on for the test (a sticker sets them off) and
  // restored to the old value; an SVG root hit-tests its box, so only its
  // shapes count; a point is scrolled into the viewport first.
  const paints = (el, a, b) => {
    const l = Math.max(a.left, b.left), r = Math.min(a.right, b.right)
    const t = Math.max(a.top, b.top), btm = Math.min(a.bottom, b.bottom)
    const svg = el.tagName.toUpperCase() === 'SVG'
    const targets = [el, ...el.querySelectorAll('*')]
    const saved = targets.map((x) => [x, x.style.pointerEvents])
    for (const x of targets) x.style.pointerEvents = 'auto'
    const sx = scrollX, sy = scrollY
    let met = false
    for (let i = 0; i < 6 && !met; i++) for (let j = 0; j < 6 && !met; j++) {
      const x = l + (r - l) * (i + 0.5) / 6, y = t + (btm - t) * (j + 0.5) / 6
      scrollTo(sx, sy + y - innerHeight / 2)
      const at = document.elementsFromPoint(x - (scrollX - sx), y - (scrollY - sy))
      met = at.some((e) => (svg ? e !== el && el.contains(e) : el.contains(e)) && !e.closest('[data-underprint]'))
    }
    scrollTo(sx, sy)
    for (const [x, v] of saved) x.style.pointerEvents = v
    return met
  }
  const pathOf = (el) => {
    const p = []
    for (let e = el; e && e !== root; e = e.parentElement) p.push([...e.parentElement.children].indexOf(e))
    return p.reverse().join('.')
  }
  // A seal's ring (text on a circular path, set twice): each copy's span along
  // the path and the spans of the marks turning with it, in path length.
  const ringOf = (el) => {
    const text = el.closest('text')
    const tps = text ? [...text.querySelectorAll('textPath')] : []
    if (!tps.length) return null
    const path = text.ownerSVGElement.querySelector(tps[0].getAttribute('href'))
    if (!path) return null
    const P = path.getTotalLength()
    const anchor = getComputedStyle(text).textAnchor
    const spans = tps.map((tp) => {
      const o = parseFloat(tp.getAttribute('startOffset') || '0') / 100 * P
      const L = tp.getComputedTextLength()
      const a = anchor === 'middle' ? o - L / 2 : anchor === 'end' ? o - L : o
      return [a, a + L]
    })
    const pts = Array.from({ length: 720 }, (_, i) => { const t = (i / 720) * P; const q = path.getPointAtLength(t); return [t, q.x, q.y] })
    const marks = []
    for (const m of text.parentElement.querySelectorAll('circle, line, path, rect, polygon')) {
      if (m.contains(text)) continue
      const b = m.getBBox()
      const cx = b.x + b.width / 2, cy = b.y + b.height / 2, r = Math.max(b.width, b.height) / 2
      let best = pts[0], bd = Infinity
      for (const q of pts) { const d = (q[1] - cx) ** 2 + (q[2] - cy) ** 2; if (d < bd) { bd = d; best = q } }
      if (Math.sqrt(bd) <= r + 12) marks.push([best[0] - r, best[0] + r])
    }
    return { P, spans, marks }
  }
  // A stamp's text set straight and unsqueezed, in its artwork's units, beside the room `data-fit` states.
  const fitOf = (el) => {
    const at = el.closest('[data-fit]')
    if (!at) return null
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text')
    const cs = getComputedStyle(at)
    for (const k of ['fontFamily', 'fontWeight', 'fontSize', 'letterSpacing']) t.style[k] = cs[k]
    t.textContent = at.textContent
    at.closest('svg').appendChild(t)
    const wide = +t.getComputedTextLength().toFixed(1)
    t.remove()
    return { room: +at.getAttribute('data-fit'), wide }
  }
  const res = seats.map((el) => {
    const ink = inkOf(el)
    const stamped = fitOf(el)
    // Lines are counted with every turned ancestor set upright: a transform
    // never moves a line break, but a leant card (Retro's and Pop's decks, Pop's
    // plan card) drifts one line's rects apart in `top` (session 4).
    const turned = []
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a)
      if (cs.transform !== 'none' || (cs.rotate && cs.rotate !== 'none')) {
        turned.push([a, a.style.transform, a.style.rotate]); a.style.transform = 'none'; a.style.rotate = 'none'
      }
    }
    const tops = []
    for (const r of turned.length ? inkOf(el) : ink) if (!tops.some((t) => Math.abs(t - r.top) < r.height / 2)) tops.push(r.top)
    for (const [a, t, r] of turned) { a.style.transform = t; a.style.rotate = r }
    const boxes = []
    const pastWhy = []
    for (let a = el; a && a !== root.parentElement; a = a.parentElement) {
      const b = a.getBoundingClientRect(), cs = getComputedStyle(a)
      const clips = /hidden|clip/.test(cs.overflowX + cs.overflowY)
      // A fitted title is held to 1.5px (a faced title's strut is a hair off its line
      // box), and to 0.2em where the layout lifts it (Pop's -0.14em, glyph-floor).
      const pt = /[?&]linebox=1/.test(location.search) ? Math.max(1.5, 0.2 * parseFloat(getComputedStyle(el).fontSize)) : 0.5
      const past = ink.some((r) => r.left < b.left - pt || r.right > b.right + pt || r.top < b.top - pt || r.bottom > b.bottom + pt)
      const cut = clips && (a.scrollWidth > a.clientWidth + 1 || a.scrollHeight > a.clientHeight + 1)
      // Tagged by kind: a seat whose tracked ink overshoots its own box at the
      // seed ('past') must still fail when it starts clipping its text ('cut'),
      // the set line's nowrap span at repertoire layout 3 (session 5).
      if (past) {
        boxes.push(`${pathOf(a)}:past`)
        const k = ink.find((r) => r.left < b.left - pt || r.right > b.right + pt || r.top < b.top - pt || r.bottom > b.bottom + pt)
        pastWhy.push(`${pathOf(a)} ink ${[k.left, k.top, k.right, k.bottom].map((x) => +x.toFixed(1))} box ${[b.left, b.top, b.right, b.bottom].map((x) => +x.toFixed(1))}`)
      }
      if (cut) boxes.push(`${pathOf(a)}:cut`)
    }
    // Another copy of the value on a seal's ring is the ring test's, not this one's.
    // A box that encloses all of the seat's ink is a frame round it, not a
    // collision: Editorial's chip capsule draws its dashed ring as an SVG after
    // the chips, so a new chip moves the ring's path (session 5).
    const encloses = (r) => ink.length && ink.every((k) => k.left >= r.left - 0.5 && k.right <= r.right + 0.5
      && k.top >= r.top - 0.5 && k.bottom <= r.bottom + 0.5)
    const overlaps = others.filter((o) => !el.contains(o.el) && !o.el.contains(el)
      && !drops.includes(o.el.textContent.trim())
      && !(o.el.closest('svg') && seats.includes(o.el))
      // Another copy of the same value stacked in the same box (Headliner's hero paints the name three times, each
      // clipped to its colour zone, in one grid cell) is the same print, not a neighbour.
      && !(seats.includes(o.el) && o.el.parentElement === el.parentElement
        && (o.el.getAttribute('aria-hidden') === 'true' || el.getAttribute('aria-hidden') === 'true'))
      // A fitted name's line box brushing a seal's disc by a pixel or two is read by eye, not failed
      // (the line box is a quarter-size taller than the glyphs it holds): plans/header-fit.md.
      && !(/[?&]linebox=1/.test(location.search) && o.el.closest('svg'))
      // A print the copy is drawn over by design (`data-underprint`: the rings and stars of Backline's layout-1 review
      // stamp, under the card's pills and quote; `paints` passes over them too, or the svg round them would meet the copy).
      // The phrases round the rings and the score inside them are text and still count.
      && !o.el.closest('[data-underprint]')
      // A torn seam painted over a band's head (`data-seam`: Backline's layout-1 footer). The name's line box starts inside the tear's deepest
      // notch at 768 and 390, as the frames stand it, while its letters stay clear: walked by pixels, ascenders and accents lose only to the shadow.
      && !o.el.closest('[data-seam]')
      && !(o.rs.length === 1 && encloses(o.rs[0]))
      && o.rs.some((r) => ink.some((k) => hit(r, k) && (!o.loose || paints(o.el, r, k))))).map((o) => pathOf(o.el))
    const w = Math.round(el.getBoundingClientRect().width)
    return { pastWhy, inH1: !!el.closest('h1'), path: pathOf(el), lines: tops.length, fs: parseFloat(getComputedStyle(el).fontSize), w, boxes, overlaps,
      svg: !!el.closest('svg'), ring: ringOf(el), stamped }
  })
  return { seats: res, page: root.scrollWidth > Math.ceil(R.width) + 1 }
}

const browser = await puppeteer.launch({ executablePath: headlessShell(), headless: 'shell' })
const pages = await Promise.all(Array.from({ length: 6 }, async () => {
  const pg = await browser.newPage(); await pg.setViewport({ width: 1300, height: 900 }); return pg
}))
async function render(pg, q, needles, drops = []) {
  for (let attempt = 0; ; attempt++) {
    try {
      await pg.goto(`${base}/preview.html?${q}&noclamp=1`, { waitUntil: 'load' })
      await pg.evaluate(() => document.fonts.ready)
      // A render that throws leaves #root empty: that length fails as 'crash'.
      const drawn = await pg.waitForFunction(() => document.getElementById('root')?.firstElementChild, { timeout: 10000 })
        .then(() => true, () => false)
      if (!drawn) return { seats: [], page: false, crash: true }
      return await pg.evaluate(measure, needles, drops)
    } catch (e) {
      if (attempt >= 2 || !/context was destroyed|navigat|detached/i.test(e.message)) throw e
      await new Promise((r) => setTimeout(r, 1000))
    }
  }
}
// The tracks' seeded artwork, per theme, out of photos.js in the page.
const ART = {}
// Read on the worker's own page (another worker may be navigating pages[0]),
// and cached as a promise so two workers on one theme share the read.
function artOf(pg, themeName) {
  ART[themeName] ??= (async () => {
    await pg.goto(`${base}/preview.html?cat=media&arch=0`, { waitUntil: 'load' })
    return pg.evaluate(async (t) => {
      const p = await import('/src/builder/photos.js'); return p.defaultTrackArt('media', t) ?? []
    }, themeName)
  })()
  return ART[themeName]
}
const dressArt = (q, art) => q.replace(/%22%40art(\d)%22/g, (_, i) => encodeURIComponent(JSON.stringify(art[+i] ?? null)))

// The designs a probe runs at: those that read the field (fieldReach), the
// header's shared keys only where the header draws them.
const designsOf = (p, themeName) => {
  const n = D.designCount(p.cat, themeName) || 1
  return Array.from({ length: n }, (_, a) => a).filter((a) => !p.f || D.fieldReach(p.f, themeName, a))
    .filter((a) => !designsOnly || designsOnly.includes(a))
}
// The surfaces a design renders at: each width, plus layout 3's composed column.
const COLUMN = { bio: 'left', media: 'left', calendar: 'right' }
const surfacesOf = (cat, a) => widths.flatMap((w) => (w === 'desktop' && a === 2 && COLUMN[cat]
  ? [{ w, col: '' }, { w, col: COLUMN[cat] }] : [{ w, col: '' }]))

// One surface's verdict on length n: null for a pass, else the failing test.
function verdict(m, ref, allowed, p, floor = FLOOR[p.key] ?? 1) {
  const fit = fitted(p)
  if (m.crash) return 'crash'
  if (!m.seats.length) return 'unseen'
  if (m.page && !ref.page) return 'page'
  const ringProbe = p.ring || p.key === 'badgeText'
  // Midcentury's layout-1 year is the badge text set straight in an svg, no ring: its `data-fit` seat is the one it takes.
  if (ringProbe && !m.seats.some((s) => s.ring || s.stamped)) return 'unseen'
  // `stamp: true` is a stamp's field everywhere; `stamp: 'fit'` (Paperback's vinyl ring, the header's Corner badge text) takes the fit test
  // where a seat states a `data-fit` and the ordinary ring test where none does (every other template's seal).
  const stampy = p.f?.stamp === true || (p.f?.stamp === 'fit' && m.seats.some((s) => s.stamped))
  if (stampy && !m.seats.some((s) => s.stamped)) return 'unseen'
  for (const [i, s] of m.seats.entries()) {
    // A stamp's text takes the `fit` test alone, on its own seat: a section's copy may print the same word.
    if (stampy) {
      if (s.stamped && s.stamped.wide > s.stamped.room + 0.5) return `fit ${s.stamped.wide}>${s.stamped.room}`
      continue
    }
    // A seat is compared with the reference's seat at its own path first: a
    // literal printing the seed seats the reference and not the value (calendar
    // layout 2's head link, "● Availability", ahead of the h2), and by index
    // the h2 met the link's box (session 7).
    const r = ref.seats.find((x) => x.path === s.path) ?? ref.seats[i] ?? ref.seats[0]
    // The fitted name is judged on its own seat, the h1: the cards that print it too (a polaroid's
    // caption, a portrait card) wrap by their own rules and their limits are the caps' (plans/header-fit.md).
    if (fit && !s.svg && !s.inH1) continue
    // A seal's ring: no copy runs off its path, the copies never meet, and no
    // copy meets a mark it did not meet at the reference. Its seats take no
    // other test (their boxes are an arc's bounding box), and only the seal's
    // own probes read them.
    if (ringProbe !== !!(s.svg && s.ring)) continue
    if (s.svg) {
      if (!s.ring) continue
      const rr = (ref.seats.find((x) => x.path === s.path) ?? r).ring
      const meet = (a, b) => Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > 0.3
      if (s.ring.spans.some((sp) => sp[0] < -0.5 || sp[1] > s.ring.P + 0.5)) return 'ring off-path'
      for (let a = 0; a < s.ring.spans.length; a++) for (let b = a + 1; b < s.ring.spans.length; b++) {
        if (meet(s.ring.spans[a], s.ring.spans[b])) return 'ring copies'
      }
      for (const [ci, sp] of s.ring.spans.entries()) for (const [mi, mk] of s.ring.marks.entries()) {
        if (meet(sp, mk) && !(rr?.spans[ci] && rr?.marks[mi] && meet(rr.spans[ci], rr.marks[mi]))) return 'ring mark'
      }
      continue
    }
    // A seat may keep the reference's own line count where that is more than
    // the census allows (a seed that already wraps is reported, not failed).
    const lim = allowed == null ? null : Math.max(allowed + (EXTRA_LINES[p.key] ?? 0), r.lines)
    if (!fit && !p.block && lim != null && s.lines > lim) return `lines ${s.lines}>${lim}`
    // A seat's own box is 'self' on both sides, so a value whose seat is a
    // word span inside the reference's seat (a one-word name in a two-word
    // h1) is not failed for the path having moved.
    const selfOf = (b, ...own) => { const i = b.lastIndexOf(':'); const p = b.slice(0, i); return `${own.includes(p) ? 'self' : p}${b.slice(i)}` }
    const refBoxes = r.boxes.map((b) => selfOf(b, r.path))
    const badBox = s.boxes.find((b) => !refBoxes.includes(selfOf(b, s.path, r.path)))
    if (badBox) return flag('why') ? `box ${badBox} ${s.pastWhy?.[0] ?? ''}` : 'box'
    const badOv = s.overlaps.find((o) => !r.overlaps.includes(o))
    if (badOv) return flag('why') ? `overlap ${badOv}` : 'overlap'
    if (s.fs < r.fs * floor - 0.01) return `shrink ${s.fs}<${r.fs}`
  }
  return null
}

// A seed's measure in the probe's unit: characters, its longest item, or items.
const seedLenOf = (p, seed) => (p.num ? D.priceCuts(seed).end - D.priceCuts(seed).at : p.mode === 'text' ? seed.length
  : p.mode === 'item' ? Math.max(0, ...seed.split(p.list).map((x) => x.trim().length))
  : seed.split(p.list).filter((x) => x.trim()).length)

// Every seeded value a probe's field can hold: a repeater column's seed is
// every seeded row's, not row 0's alone (the media's "Late Lights" is 11, its
// "Manchester at 3am" 17), so the floor and --seeds read them all. A list
// column (a package's tags or features) is read the same way: its floor is the
// longest item and the most items in any seeded row's list.
// The rows are every design's of the template, not this design's alone: the
// first edit stores whichever seed was showing, and the list keeps it at every
// layout (Lime's layout-1 "Private Event" moved to layout 3, session 4).
function seedsOf(p, themeName, design) {
  if (!p.col) return [seedOf(p, themeName, design)]
  const n = D.designCount(p.cat, themeName) || 1
  const out = new Set()
  for (const d of new Set([design, ...Array.from({ length: n }, (_, i) => i)])) {
    const rows = seedRows(p.cat, p.f, themeName, d)
    const all = Array.isArray(rows) ? rows : rows ? Object.values(rows) : []
    for (const r of all) out.add(String(r?.[p.col] ?? ''))
  }
  return [...out]
}
// The frame's floor: the longest seed (characters, longest item, or items).
const floorOf = (p, themeName, design) => Math.max(0, ...seedsOf(p, themeName, design).map((v) => seedLenOf(p, v)))

const rows = []
const jsonl = out ? fs.createWriteStream(out, { flags: 'a' }) : null
async function runProbe(pg, p, t) {
  const themeName = D.THEMES[t].name
  for (const a of designsOf(p, themeName)) {
    const seed = seedOf(p, themeName, a)
    const capNow = p.ring ? D.sealCap(p.cat, themeName, a)
      : p.who ? D.identityCap(p.who, [{ cat: p.cat, arch: a }], themeName)
      : p.col ? D.colCaps(p.f, themeName, a)?.[p.col] : D.fieldCap(p.f, themeName, a)
    const perSurface = {}
    let unseen = true
    for (const { w, col } of surfacesOf(p.cat, a)) {
      const qBase = `cat=${p.cat}&arch=${a}&theme=${t}&w=${w}${col ? `&column=${col}` : ''}${flag('upright') ? '&upright=1' : ''}`
      const art = p.f?.type === 'tracks' ? await artOf(pg, themeName) : null
      const drops = DROPS[`${p.cat}.${p.key}`]?.[themeName] ?? []
      const lbx = fitted(p) ? '&linebox=1' : NAME_BOX[`${p.cat}.${p.key}`]?.[themeName]?.includes(a) ? '&namebox=1' : ''
      const q = (v) => (art ? dressArt(qBase + queryOf(p, themeName, a, v), art) : qBase + lbx + queryOf(p, themeName, a, v))
      const at = (si, n) => { const v = valueAt(p, seed, si, n, themeName, a); return render(pg, q(v), needlesOf(p, v), drops) }
      // The reference every test is against: the seed's own render (the
      // frame's copy, so its look is the frame's), or a short value's where
      // the seed is empty or does not print.
      const sq = art ? dressArt(qBase + queryOf(p, themeName, a, seed), art) : qBase + lbx + queryOf(p, themeName, a, seed)
      const sm = seed.trim() ? await render(pg, sq, needlesOf(p, townSeat(p, themeName, a) ? seed.split(',')[0] : seed), drops) : null
      const ref = sm?.seats.length ? sm : await at(0, p.mode === 'count' ? 1 : 7)
      // A seal's probe needs a ring at the reference; any other, a seat.
      // A seed a literal prints too seats the reference where the field itself
      // does not print: Retro's rail wordmark is *Gallery*, `sourceLabel`'s seed,
      // and the source rows print no label at 768 and 390. There the value at
      // the seed's length has no seat, so the surface is unseen (session 6).
      const literal = p.mode === 'text' && sm?.seats.length && !(await at(0, Math.max(7, seed.length))).seats.length
      const seen = literal ? 0 : p.ring || p.key === 'badgeText' ? ref.seats.some((x) => x.ring || x.stamped) : ref.seats.length
      if (!seen) { perSurface[`${w}${col ? `/${col}` : ''}`] = { n: null, why: 'unseen' }; continue }
      unseen = false
      const censusSeed = p.mode === 'item' ? seed.split(p.list)[0].trim() : seed
      let allowed = p.mode === 'count' ? null : censusLines(p.cat, themeName, a, w, censusSeed)
      const fromCensus = allowed != null
      // With no census entry, the reference's own line count.
      if (allowed == null && !p.block) allowed = Math.max(...ref.seats.map((s) => s.lines))
      if (allowed != null && EXTRA_AT[`${p.cat}.${p.key}`]?.[themeName]?.includes(a)) allowed += 1
      const seedW = sm?.seats.length ? Math.max(...sm.seats.map((s) => s.w)) : null
      const seedLines = sm?.seats.length ? Math.max(...sm.seats.filter((x) => !x.svg).map((x) => x.lines), 0) : null
      const ok = async (n) => {
        for (let si = 0; si < samplesOf(p).length; si++) {
          if (p.mode === 'count' && si > 0) break
          if (verdict(await at(si, n), ref, allowed, p, shrinkFloor(p, themeName, a))) return false
        }
        return true
      }
      const label = `${w}${col ? `/${col}` : ''}`
      if (flag('check')) {
        if (capNow?.chars == null && capNow?.count == null && capNow?.num == null) continue
        const n = p.num ? capNow.num : p.mode === 'count' ? capNow.count : capNow.chars
        if (n == null) continue
        // A cap at the seed's own length is the frame's floor (its own string
        // fits where prose of that length may not): reported, not failed.
        perSurface[label] = { n, why: (await ok(n)) ? 'ok' : n <= floorOf(p, themeName, a) ? 'floor' : 'FAIL' }
        continue
      }
      // A fitted key (the header's title) shrinks with length, so a pass is not
      // monotone in n and a bisect lands on noise: scan up to HEAD_MAX in steps
      // and take the first failing length less one as the cap (`--sweep`).
      if (flag('sweep') && fitted(p)) {
        const fl0 = floorOf(p, themeName, a)
        let bad = null
        for (let n = Math.max(fl0, 4); n <= HEAD_MAX; n += 4) if (!(await ok(n))) { bad = n; break }
        let n = bad == null ? HEAD_MAX : bad - 1
        // step back to the largest length whose own render passes
        while (bad != null && n > fl0 && !(await ok(n))) n--
        let why = bad == null ? 'open' : null
        for (let si = 0; bad != null && !why && si < samplesOf(p).length; si++) why = verdict(await at(si, bad), ref, allowed, p, shrinkFloor(p, themeName, a))
        perSurface[label] = { n, why: why ?? 'samples', allowed, census: fromCensus, seedLines, grow: null }
        continue
      }
      // Bisect: the largest n in [1, hi] that passes. The upper bound starts
      // near the seed and doubles to 400 (16 items).
      const top = p.mode === 'count' ? 16 : 400
      let lo = 1, hi = Math.min(top, Math.max(p.mode === 'count' ? 8 : 48, 2 * seedLenOf(p, seed)))
      while (await ok(hi)) {
        lo = hi
        if (hi >= top) break
        hi = Math.min(top, hi * 2)
      }
      if (lo >= top) { perSurface[label] = { n: top, why: 'open', allowed, census: fromCensus }; continue }
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (await ok(mid)) lo = mid; else hi = mid }
      // Confirm against non-monotonic wraps: step down until the length and
      // the two below it all pass (a longer value can fit where a shorter one
      // does not, when its widest word shrinks a fitted head). A length under
      // the seed's is never a cap, so it is not tested: a one-character value
      // seats unrelated text ("2" is inside the radius line), and the map's
      // two-character day stepped down from 3 to 2 on it (session 8).
      const fl = floorOf(p, themeName, a)
      const okAbove = async (n) => n < fl || (await ok(n))
      for (let first = true; lo > 1; lo--, first = false) {
        if ((first || (await ok(lo))) && (lo <= 2 || ((await okAbove(lo - 1)) && (await okAbove(lo - 2))))) break
      }
      const why = verdict(await at(0, lo + 1), ref, allowed, p, shrinkFloor(p, themeName, a))
      // How wide the seat has grown at the cap, against the seed's: a one-line
      // pill that passes every test at five times its frame width is a call for
      // the section's session, not a cap to take as read.
      const capM = await at(0, lo)
      const capW = capM.seats.length ? Math.max(...capM.seats.map((x) => x.w)) : null
      perSurface[label] = { n: lo, why: why ?? 'samples', allowed, census: fromCensus, seedLines,
        grow: seedW && capW ? +(capW / seedW).toFixed(2) : null }
    }
    const ns = Object.values(perSurface).map((s) => s.n).filter((n) => n != null)
    const row = { key: `${p.cat}.${p.key}`, theme: themeName, design: a, seedLen: floorOf(p, themeName, a),
      cap: unseen ? null : ns.length ? Math.min(...ns) : null, surfaces: perSurface }
    rows.push(row)
    jsonl?.write(`${JSON.stringify(row)}\n`)
    const fmt = Object.entries(perSurface).map(([k, v]) => `${k} ${v.n ?? '–'}${v.why && v.why !== 'samples' ? ` (${v.why})` : ''}`
      + `${v.grow ? ` ×${v.grow}` : ''}${v.census && v.seedLines > v.allowed ? ` [seed ${v.seedLines} lines, frame ${v.allowed}]` : ''}`).join(' · ')
    console.log(`${row.key} | ${themeName} | layout ${a + 1} | seed ${row.seedLen} | cap ${row.cap ?? '–'} | ${fmt}`)
  }
}

if (flag('seed-list')) {
  // The strings the Figma census matches against (census/seeds.json): every
  // seed a field, column or list item can show, and each of its list items.
  const set = new Set()
  const add = (v) => {
    if (v == null) return
    if (Array.isArray(v)) return v.forEach(add)
    if (typeof v === 'object') return Object.values(v).forEach(add)
    if (typeof v !== 'string') return
    for (const part of [v, ...v.split(/,|\n/)]) { const a = alnum(part); if (a.length >= 3) set.add(a) }
  }
  for (const t of D.THEMES) for (const cat of Object.keys(D.FIELDS)) {
    const n = D.designCount(cat, t.name) || 1
    for (let d = 0; d < n; d++) for (const f of D.FIELDS[cat]) {
      add(D.fieldSeed({ cat, f, themeName: t.name, design: d, artistName: 'Kai Mercer', email: D.FORM_EMAIL }))
    }
    for (let d = 0; d < 4; d++) add([D.tiersSeed(t.name, d), D.slotsSeed(t.name, d), D.gigsSeed(t.name, d), D.quotesSeed(t.name, d), D.formFieldsSeed(t.name, d),
      D.footerLinksSeed(t.name, d)])
  }
  add([D.SONGS, D.GIGS, D.QUOTES, D.FOOTER_LINKS, D.FOOTER_SOCIALS, D.CAL_SLOTS, D.MAP_STATS_4, D.FORM_STEPS, D.KINDS_PAPERBACK, D.VIDEO_SEED, D.FORM_FIELDS,
    D.FORM_FIELDS_CARD, D.FORM_FIELDS_4, D.FORM_FIELDS_BACKLINE, D.QUOTES_BACKLINE, D.FOOTER_LINKS_PAPERBACK, D.repSetsOf({}), D.TRACKS, D.TRACKS_PAPERBACK, 'Kai Mercer', D.KICKER_SEED, D.kickerSeed('Paperback'), D.TAG_LABELS, D.TAG_LABELS_PAPERBACK])
  console.log(JSON.stringify([...set]))
  process.exit(0)
}

if (flag('seeds')) {
  // No browser: every seed against its own cap.
  let bad = 0
  for (const cat of cats) for (const p of probesOf(cat)) for (const t of themes) {
    const themeName = D.THEMES[t].name
    for (const a of designsOf(p, themeName)) {
      const cap = p.ring ? D.sealCap(p.cat, themeName, a)
        : p.who ? D.identityCap(p.who, [{ cat: p.cat, arch: a }], themeName)
        : p.col ? D.colCaps(p.f, themeName, a)?.[p.col] : D.fieldCap(p.f, themeName, a)
      if (!cap) continue
      for (const seed of seedsOf(p, themeName, a)) {
        if (D.capExcess(seed, p.num ? { num: cap.num } : p.mode === 'text' ? { chars: cap.chars } : { ...cap, list: p.list }) > 0) {
          bad++; console.log(`SEED OVER  ${cat}.${p.key} | ${themeName} | layout ${a + 1} | ${JSON.stringify(seed)} vs ${JSON.stringify(cap)}`)
        }
      }
    }
  }
  console.log(`${bad} seeds over their caps`)
  await browser.close()
  process.exit(bad ? 1 : 0)
}

const jobs = []
for (const cat of cats) for (const p of probesOf(cat)) for (const t of themes) jobs.push({ p, t })
let next = 0
await Promise.all(pages.map(async (pg) => {
  while (next < jobs.length) { const { p, t } = jobs[next++]; await runProbe(pg, p, t) }
}))
await browser.close()
jsonl?.end()
if (flag('check')) {
  const fails = rows.filter((r) => Object.values(r.surfaces).some((s) => s.why === 'FAIL'))
  console.log(`${fails.length} capped fields fail at their cap`)
  process.exit(fails.length ? 1 : 0)
}
