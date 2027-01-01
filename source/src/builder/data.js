// §4 — Static data module. Pure data plus four helpers; no React.
// Every literal here is normative: do not round, substitute or "improve".

/* ------------------------------------------------------------------ *
 * §4.1 THEMES — 7 templates
 * ------------------------------------------------------------------ */

// Grunge's distress (plans/grunge/display-face.md, candidate A): a 240 × 240
// noise tile masked over Anton's display type, standing in for the wear
// Stones Crush carries in its outlines. A fine speck (0.5, seed 7) is lifted
// or lowered by a coarse field (0.03, seed 3), so the cuts cluster into
// scuffed patches and clean runs, then thresholded hard at R ≈ 0.25 into a
// binary alpha — 6.7% of the tile cut. Both seeds are pinned, so every render
// is the same, and `stitchTiles` makes the tile seamless. Declared above
// THEMES, which reads it.
const DISTRESS_SVG = "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>"
  + "<filter id='n' x='0' y='0' width='100%' height='100%'>"
  + "<feTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='2' seed='7' stitchTiles='stitch'/>"
  + "<feColorMatrix values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0 1' result='f'/>"
  + "<feTurbulence type='fractalNoise' baseFrequency='0.03' numOctaves='1' seed='3' stitchTiles='stitch'/>"
  + "<feColorMatrix values='1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0 1' result='c'/>"
  + "<feComposite in='f' in2='c' operator='arithmetic' k1='0' k2='1' k3='1.2' k4='-0.6'/>"
  + "<feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  20 0 0 0 -4.5'/>"
  + "<feComponentTransfer><feFuncA type='discrete' tableValues='0 1'/></feComponentTransfer>"
  + "</filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"

export const THEMES = [
  {
    name: 'Retro',
    sub: 'Fraunces · warm 70s',
    display: "'Fraunces', serif",
    // §10.2 — the Figma source names Soulway (display), Anton (label) and Inter
    // (body). Anton and Inter are Google Fonts and are used verbatim. Soulway is
    // commercial and cannot ship, so the display face is the nearest free stand-in:
    // Fraunces at its heaviest, softest, wonkiest instance — the same 70s Cooper-ish
    // slab with ball terminals. index.html asks Google for exactly one instance
    // (`opsz,wght,SOFT,WONK@144,900,100,1`), so the single @font-face it serves is
    // already soft/wonk at weight 900 and every `fontFamily: s.display` matches it
    // without naming a weight. Do NOT add more Fraunces weights to that link — a
    // second face would let the default 400 win and the display would go thin.
    label: "'Anton', sans-serif",
    // Figma's `font/ui` — the face `Label/XS` names (the chips, the day
    // numbers, the feature lines). Retro's mode sets it to Inter, the same face
    // as `body`, and spelled identically so a reader switched from `s.body` to
    // `s.ui` computes the byte-equal font-family. Themes without the key fall
    // back to `body` in sectionVm.
    ui: "'Inter', sans-serif",
    // The frames' small typewriter lines — kickers, the gallery's back link,
    // the gig list's label, sub-lines and date chips — are Space Mono, a Google
    // Font, so they are set in it verbatim. Themes without the key fall back to
    // `body` in sectionVm.
    mono: "'Space Mono', monospace",
    body: "'Inter', sans-serif",
    // Passthrough, not title-casing. The §10.2 reference sets display copy as
    // typed ("Kai Mercer", "240 Songs") and reserves caps for the Anton labels,
    // which get them from textTransform instead.
    casing: 'title',
    dls: '0px',
    radius: '20px',
    radiusSm: '14px',
    btnR: '999px',
    bw: '2px',
    // §4.2 — [background, accent, text]
    palette: ['#EAD7B8', '#C8461C', '#111111'], // soft beige · burnt orange · black
    tags: ['#7A58A7', '#C8461C', '#D8A227', '#5B5E2E', '#E973A5', '#111111'],
  },
  {
    name: 'Lime',
    sub: 'Bebas Neue · dark acid',
    // Lime is the second template with a Figma variable mode ("1 · Primitives" →
    // Lime, "2 · Scheme" → Scheme 1), so every value below is that mode's, read
    // off the file rather than chosen. Bebas Neue is caps-only, which is why the
    // display and label faces need no casing of their own; Chakra Petch and
    // Inter set mixed case ("Sold Out", "Full name") and so casing is 'title'.
    display: "'Bebas Neue', sans-serif",
    label: "'Bebas Neue', sans-serif",
    ui: "'Chakra Petch', sans-serif",
    body: "'Inter', sans-serif",
    casing: 'title',
    // Every Lime text style states letterSpacing 0.
    dls: '0px',
    // radius/card, radius/control, radius/pill, border/thin — the same four
    // tokens Retro's 20 / 14 / 999 / 2 are.
    radius: '26px',
    radiusSm: '13px',
    btnR: '999px',
    bw: '2px',
    // radius/chip. Retro's is 8 and has no key: its chips write the literal.
    radiusChip: '6px',
    palette: ['#15180F', '#AFE335', '#F2FFD0'], // near-black · acid lime · pale lime
    // Scheme 1's tag1…tag7 backgrounds alternate between exactly these two, so
    // the seat system every `T.tags` reader walks has two seats here. Their
    // inks are not contrast()'s black and white, hence `sem.tagFg` beside them.
    tags: ['#2E3928', '#AFE335'],
    // The semantic colours the three-colour palette cannot derive — Scheme 1,
    // the scheme eight of the eleven layout-1 sections stand on. sectionVm
    // resolves them onto flat vm keys (`s.box1`, `s.glow`, …). Retro has no
    // `sem` and must not grow one: its branches write these as literals.
    sem: {
      box1: '#2E3928',                      // sem/box/1 — the olive band, the card fill
      box2: '#394732',                      // sem/box/2 — a raised card
      box3: '#101309',                      // sem/box/3 — a sunk well
      glow: '#A6E22E',                      // sem/glow
      activeBg: '#AFE335',                  // sem/active/bg
      activeFg: '#0D1F03',                  // sem/active/text — ink on lime, not contrast(ac)
      inactiveBg: '#2E3928',                // sem/inactive/bg
      inactiveFg: '#AFE335',                // sem/inactive/text
      inactiveLine: '#2E3928',              // sem/state/inactive/border
      stroke1: 'rgba(242, 255, 208, 0.15)', // sem/stroke/1 — hairlines
      stroke2: '#AFE335',                   // sem/stroke/2
      hl: '#C7FF3C',                        // sem/box/1/text — the highlight ink
      tagFg: ['#AFE335', '#0D1F03'],        // sem/tag/1/text, sem/tag/2/text — parallel to `tags`
    },
  },
  {
    name: 'Grunge',
    sub: 'Anton · stamp red',
    // Grunge is the third template with a Figma variable mode ("1 · Primitives"
    // → Static Youth, "2 · Scheme" → Scheme 1), so every value below is that
    // mode's. The exception is the display and label face: the mode names
    // Stones Crush, a commercial distressed caps grotesque that cannot ship, so
    // it is set in Anton — the nearest free silhouette, heavy and condensed
    // (user call, 2026-09-21; Retro's Soulway → Fraunces precedent) — with the
    // distress put back at display sizes by `distress` below (JP-056, option
    // C, user call, 2026-09-29). Anton has a lowercase where Stones Crush is all capitals, so
    // a Grunge block sets its display and label strings `textTransform:
    // 'uppercase'` per site; Chakra Petch and Inter set mixed case ("Sold Out",
    // "Full name"), which is why casing is 'title' and not 'upper'.
    display: "'Anton', sans-serif",
    label: "'Anton', sans-serif",
    // Anton's glyphs against Stones Crush's: set at 0.75 of the token, line
    // height divided back out (`faced` / `facedLh` in EncoreSection). A theme
    // with no key sets its face at the token (1).
    faceK: 0.75,
    // …and the distress Anton lacks, as a mask over the display type
    // (`distressed` in EncoreSection): the tile above, one per 4 em, so a
    // 121px head and a 39px one wear the same texture. The display keys and
    // `title` take it; `list` and the label keys stay clean, since it eats thin
    // strokes. A theme with no key gains no style.
    distress: { image: `url("data:image/svg+xml,${encodeURIComponent(DISTRESS_SVG)}")`, size: '4em 4em' },
    ui: "'Chakra Petch', sans-serif",
    body: "'Inter', sans-serif",
    casing: 'title',
    // Every Static Youth text style states letterSpacing 0.
    dls: '0px',
    // radius/card, radius/control, radius/pill, border/thin, radius/chip.
    radius: '8px',
    radiusSm: '8px',
    btnR: '999px',
    bw: '2px',
    radiusChip: '4px',
    palette: ['#000000', '#DF262C', '#FFFFFF'], // black · stamp red · white
    // Scheme 1's tag1…tag7 alternate between exactly these two — Lime's two-seat
    // system — with their inks in `sem.tagFg`.
    tags: ['#1A1A1A', '#DF262C'],
    // Scheme 1, the scheme seven of the eleven layout-1 sections stand on (and
    // Scheme 4, which is Scheme 1 byte for byte in this mode). The header, the
    // media player, the events map and the enquiry form stand on Scheme 2
    // (`#171716` ground, `#000000` box1) and take its values as named literals.
    sem: {
      box1: '#1A1A1A',                      // sem/box/1
      box2: '#383838',                      // sem/box/2
      box3: '#0E0E0E',                      // sem/box/3
      glow: '#DF262C',                      // sem/glow
      activeBg: '#DF262C',                  // sem/active/bg
      // sem/active/text and sem/tag/2/text are Lime's inks (#15180F, #0D1F03),
      // leaked into this mode: a lime-tinted near-black nobody chose for a red
      // chip. Written as the mode states them, since they render as black
      // either way — plans/grunge/layout-1.md, open question 5.
      activeFg: '#15180F',
      inactiveBg: '#1A1A1A',                // sem/inactive/bg
      inactiveFg: '#FFFFFF',                // sem/inactive/text
      inactiveLine: '#1A1A1A',              // sem/state/inactive/border
      stroke1: 'rgba(255, 255, 255, 0.15)', // sem/stroke/1 — hairlines
      stroke2: '#FF0000',                   // sem/stroke/2 — pure red, not the accent; the header session checks it
      hl: '#FFFFFF',                        // sem/box/1/text
      tagFg: ['#FFFFFF', '#0D1F03'],        // sem/tag/1/text, sem/tag/2/text — parallel to `tags`
    },
  },
  {
    name: 'Editorial',
    sub: 'Gloock · paper & ink',
    // Editorial is the fourth template with a Figma variable mode ("1 ·
    // Primitives" → Sienna Vale, "2 · Scheme" → Scheme 1), so every value below
    // is that mode's. The exception is the display and label face: the mode
    // names FONTSPRING DEMO - Fisterra Fora, a demo-licence caps-only condensed
    // display serif that cannot ship (no web licence has been bought), so it is
    // set in Gloock, picked over the renders against the frame
    // (plans/editorial/display-face.md, step 2, user call, 2026-10-05): the
    // closest free face in colour, contrast and tight fit, with wedge-bracketed
    // serifs; it has none of Fisterra's R and Q tails, flared stems or N–N
    // joins, and no free face on the list did. It replaces Noto Serif Display
    // (session 0's pick, 2026-09-24), which is no longer loaded. Gloock has one
    // weight, 400, and index.html asks Google for it alone (`family=Gloock`),
    // so the three statements the frames set Bold set it at 400 rather than
    // take a synthetic bold. Its cap is .750 of the em against the frame's
    // .725, so it is set at 0.967 of the token (`faced`). It has a lowercase
    // where Fisterra Fora is all capitals, so an Editorial block sets its
    // display and label strings `textTransform: 'uppercase'` per site,
    // Grunge's rule; Chakra Petch and Inter set mixed case ("Sold Out", "Full
    // name"), hence casing 'title'.
    display: "'Gloock', serif",
    label: "'Gloock', serif",
    faceK: 0.967,
    ui: "'Chakra Petch', sans-serif",
    body: "'Inter', sans-serif",
    casing: 'title',
    // Every Sienna Vale text style states letterSpacing 0.
    dls: '0px',
    // radius/card, radius/control, radius/pill, border/thin, radius/chip.
    radius: '16px',
    radiusSm: '6px',
    btnR: '999px',
    bw: '2px',
    radiusChip: '6px',
    // Scheme 1's bg / text1 / text2.
    palette: ['#F6F0E8', '#C86E52', '#141414'], // warm paper · terracotta · near-black
    // Scheme 1's tag1…tag7 alternate between exactly these two — Lime's
    // two-seat system — with their inks in `sem.tagFg`.
    tags: ['#E6B6A0', '#C86E52'],
    // Scheme 1, paper — the scheme five of the eleven layout-1 sections stand
    // on. Its stroke1 is opaque ink, not a 15% hairline: the frames' dashed
    // rules on paper are black.
    sem: {
      box1: '#FFF9F2',                      // sem/box/1
      box2: '#EDE6DC',                      // sem/box/2
      box3: '#141414',                      // sem/box/3
      glow: '#C86E52',                      // sem/glow
      activeBg: '#C86E52',                  // sem/active/bg
      activeFg: '#F6F0E8',                  // sem/active/text
      inactiveBg: '#F6F0E8',                // sem/inactive/bg
      inactiveFg: '#C86E52',                // sem/inactive/text
      inactiveLine: '#141414',              // sem/state/inactive/border
      stroke1: '#141414',                   // sem/stroke/1 — opaque
      stroke2: '#C86E52',                   // sem/stroke/2
      hl: '#141414',                        // sem/box/1/text
      tagFg: ['#141414', '#F6F0E8'],        // sem/tag/1/text, sem/tag/2/text — parallel to `tags`
    },
    // The other schemes the frames stand a whole section on (SCHEMES_OF) or a
    // nested node on (`s.onScheme[n]`), in Scheme 1's shape: `palette` is [bg,
    // text1, text2]. Scheme 2's accent is paper, so its heads are paper on
    // taupe; Schemes 2's and 3's inactive ground is transparent, so an idle
    // chip there is an outline only.
    schemes: {
      // Scheme 2, taupe — layout 1's media player and pricing, layout 2's
      // media panel and calendar card, layout 3's gallery and footer (and,
      // nested, its audio card and middle repertoire set), and layout 4's
      // media band.
      2: {
        palette: ['#AA958A', '#F6F0E8', '#141414'],
        // tag1 blush, tag2 paper, both inked black — read off the file; the
        // plan's table had the two seats the other way round.
        tags: ['#E6B6A0', '#F6F0E8'],
        sem: {
          box1: '#BAA499', box2: '#D0BCB2', box3: '#A18A7E', glow: '#E6B6A0',
          activeBg: '#E6B6A0', activeFg: '#141414',
          inactiveBg: 'rgba(170, 149, 138, 0)', inactiveFg: '#F6F0E8', inactiveLine: '#F6F0E8',
          stroke1: '#F6F0E8', stroke2: '#E6B6A0', hl: '#FFFFFF',
          tagFg: ['#141414', '#141414'],
        },
      },
      // Scheme 3, ink — layout 1's header, repertoire, enquiry form and
      // footer, layout 2's pricing at 1440, layout 3's header (its frame's
      // Scheme 8; SCHEMES_OF) and layout 4's header, bio, gallery and
      // repertoire — and, nested at layout 3, the third repertoire set,
      // pricing's featured row, the map's panel and the testimonials' ink
      // cells, and at layout 4 the map's viewport and the calendar's Back pill.
      3: {
        palette: ['#141414', '#C86E52', '#F6F0E8'],
        tags: ['#F6F0E8', '#C86E52'],
        sem: {
          box1: '#1D1D1D', box2: '#2A2A2A', box3: '#0E0E0E', glow: '#C86E52',
          activeBg: '#C86E52', activeFg: '#F6F0E8',
          inactiveBg: 'rgba(20, 20, 20, 0)', inactiveFg: '#F6F0E8', inactiveLine: '#F6F0E8',
          stroke1: 'rgba(246, 240, 232, 0.56)', stroke2: '#E6B6A0', hl: '#FFFFFF',
          tagFg: ['#141414', '#F6F0E8'],
        },
      },
      // Scheme 4, terracotta — layout 2's repertoire at 1440 and its enquiry
      // form, layout 3's map (and, nested, its first repertoire set and the
      // testimonials' terracotta cell), and layout 4's testimonials (and,
      // nested, the header's seal and the gallery's arrow discs). Its accent is paper and its active pair ink under terracotta, so
      // `pillBg` is ink here. tag1 ink, tag2 salmon — read off the file; layout
      // 1's plan had the two seats the other way round.
      4: {
        palette: ['#C86E52', '#F6F0E8', '#141414'],
        tags: ['#141414', '#EF9173'],
        sem: {
          box1: '#DA7C5E', box2: '#EF9173', box3: '#BE6346', glow: '#C86E52',
          activeBg: '#141414', activeFg: '#C86E52',
          inactiveBg: 'rgba(200, 110, 82, 0)', inactiveFg: '#F6F0E8', inactiveLine: '#F6F0E8',
          stroke1: 'rgba(246, 240, 232, 0.56)', stroke2: '#141414', hl: '#FFFFFF',
          tagFg: ['#C86E52', '#141414'],
        },
      },
      // Scheme 5, blush — layout 3's header nav capsule, read through
      // `s.onScheme[5]`; no section is seated on it. The first Sienna Vale
      // scheme with a pure black (its active ground and second tag seat); its
      // accent is ink and its stroke1 opaque terracotta. Its tags 3–7 do not
      // strictly alternate (tag 4 is terracotta again), which the two-seat
      // system ignores, as in Schemes 2 and 3.
      5: {
        palette: ['#E6B6A0', '#141414', '#F6F0E8'],
        tags: ['#C86E52', '#000000'],
        sem: {
          box1: '#F7C7B1', box2: '#FFD9C7', box3: '#D8A994', glow: '#C86E52',
          activeBg: '#000000', activeFg: '#C86E52',
          inactiveBg: 'rgba(230, 182, 160, 0)', inactiveFg: '#F6F0E8', inactiveLine: 'rgba(246, 240, 232, 0.56)',
          stroke1: '#C86E52', stroke2: '#141414', hl: '#FFFFFF',
          tagFg: ['#141414', '#C86E52'],
        },
      },
    },
  },
  {
    name: 'Pop',
    sub: 'Titan One · loud & bright',
    // Pop is the fifth template with a Figma variable mode ("1 · Primitives" →
    // Pop, "2 · Scheme" → Scheme 1), so every value below is that mode's —
    // though only its header binds to it; the other ten frames were drawn in
    // raw values (plans/pop/layout-1.md, *Pop's Figma mode*). The exception is
    // the display and label face: the mode names Chunko Bold Demo, a
    // demo-licence heavy wide grotesque that cannot ship, so it is set in Titan
    // One (user call, 2026-10-02) — the one free face with Chunko's weight (its
    // stem is .388 of the cap against .385), its widths and its cap at once;
    // its corners are soft where Chunko's are squared. Its cap is .735 of the em
    // against Chunko's .720, so it is set at 0.98 of the token (`faced`), which
    // brings its widths to 1.2% of the frame's. Titan One has a lowercase where
    // the frames type every Chunko string in capitals, so a Pop block sets its
    // display and label strings `textTransform: 'uppercase'` per site,
    // Grunge's rule; Chakra Petch and Inter set mixed case ("Sold Out", "Full
    // name"), hence casing 'title'.
    display: "'Titan One', sans-serif",
    label: "'Titan One', sans-serif",
    faceK: 0.98,
    ui: "'Chakra Petch', sans-serif",
    // The eyebrows, ID lines, day names and gig times are Space Mono.
    mono: "'Space Mono', monospace",
    body: "'Inter', sans-serif",
    casing: 'title',
    // Every Pop text style states letterSpacing 0.
    dls: '0px',
    // radius/card, radius/control, radius/pill, border/thin, radius/chip.
    radius: '24px',
    radiusSm: '8px',
    btnR: '999px',
    bw: '2px',
    radiusChip: '8px',
    // Scheme 1's bg / text1 / text2.
    palette: ['#FFFFFF', '#FF2DA0', '#6B2CFF'], // white · hot pink · violet
    // Scheme 1's tag1…tag7 backgrounds — seven distinct hues, the first seat
    // system since Retro's that is not two alternating tags — with their inks
    // in `sem.tagFg`.
    tags: ['#C6F200', '#FF2DA0', '#2563FF', '#00E0C4', '#6B2CFF', '#FF1A1A', '#FFF600'],
    // Scheme 1, white — the scheme seven of the eleven layout-1 sections stand
    // on. Its active pair is the twins' turned round: the picked state is
    // black under white type and the idle one lime under black, so `pillBg` is
    // black here. `text3` is the frames' body ink (black), where `text2`, the
    // palette's `tx`, is violet.
    sem: {
      box1: '#F5F5F5',                      // sem/box/1
      box2: '#EBEBEB',                      // sem/box/2
      box3: '#000000',                      // sem/box/3
      glow: '#FF2DA0',                      // sem/glow
      activeBg: '#000000',                  // sem/active/bg
      activeFg: '#FFFFFF',                  // sem/active/text
      inactiveBg: '#C6F200',                // sem/inactive/bg
      inactiveFg: '#000000',                // sem/inactive/text
      inactiveLine: '#C6F200',              // sem/state/inactive/border
      stroke1: '#FF2DA0',                   // sem/stroke/1 — opaque pink
      stroke2: '#C6F200',                   // sem/stroke/2
      hl: '#141414',                        // sem/box/1/text
      text3: '#000000',                     // sem/text/3
      tagFg: ['#141414', '#F6F0E8', '#F6F0E8', '#000000', '#F6F0E8', '#F6F0E8', '#000000'], // sem/tag/1…7/text
    },
    // The other schemes a section (SCHEMES_OF) or a nested card (`s.onScheme[n]`)
    // stands on at layout 1, in Scheme 1's shape. Pop's frames bind no colour
    // outside the header, so each seat is the scheme whose ground the frame
    // paints, read off the census (plans/pop/layout-1.md, *Settled in session
    // 0*), and every tint matching no key is the section's named literal.
    // Unlike Sienna Vale's, Pop's nine schemes are nine grounds; 5, 8 and 9 (teal,
    // yellow, black) seat nothing at layout 1, and at layout 2, whose frames are
    // bound, 5 and 8 seat the media's fan card and list rows, nested; 9 none.
    // Layouts 3 and 4 are bound too, and seat 5 and 8 on nested nodes alone.
    // The section seats per layout are SCHEMES_OF.Pop's rows.
    schemes: {
      // Scheme 2, lime — the testimonials, and the gallery's source panel; at
      // layout 2 the media panel and the calendar card; at layout 3 the
      // calendar card and the gallery sheet; at layout 4 the media band.
      2: {
        palette: ['#C6F200', '#FF2DA0', '#6B2CFF'],
        tags: ['#FF2DA0', '#2563FF', '#00E0C4', '#6B2CFF', '#FF1A1A', '#FFF600', '#FFFFFF'],
        sem: {
          box1: '#D7FF23', box2: '#B7DD0D', box3: '#8CA51E', glow: '#FF2DA0',
          activeBg: '#FF2DA0', activeFg: '#FFFFFF',
          inactiveBg: '#FF2DA0', inactiveFg: '#FFFFFF', inactiveLine: '#FF2DA0',
          stroke1: '#6B2CFF', stroke2: '#FF2DA0', hl: '#141414', text3: '#000000',
          tagFg: ['#F6F0E8', '#F6F0E8', '#000000', '#F6F0E8', '#F6F0E8', '#000000', '#141414'],
        },
      },
      // Scheme 3, pink — the footer, the media player's card, pricing's third
      // card and the form's half; at layout 4 the header, the bio, the gallery
      // and the repertoire.
      3: {
        palette: ['#FF2DA0', '#C6F200', '#6B2CFF'],
        tags: ['#2563FF', '#00E0C4', '#6B2CFF', '#FF1A1A', '#FFF600', '#C6F200', '#F5F5F5'],
        sem: {
          box1: '#FF63B8', box2: '#F0138C', box3: '#C20A6F', glow: '#C6F200',
          activeBg: '#C6F200', activeFg: '#000000',
          inactiveBg: '#C6F200', inactiveFg: '#FFFFFF', inactiveLine: '#C6F200',
          stroke1: '#6B2CFF', stroke2: '#C6F200', hl: '#141414', text3: '#FFFFFF',
          tagFg: ['#F6F0E8', '#000000', '#F6F0E8', '#F6F0E8', '#000000', '#141414', '#000000'],
        },
      },
      // Scheme 4, blue — the booking calendar, by its ground and white type
      // only: its lime head, its #4F81FF panel and its discs are literals; at
      // layout 2 the enquiry form's band; at layout 3 the map's band; at
      // layout 4 the testimonials' sheet.
      4: {
        palette: ['#2563FF', '#00E0C4', '#FFF600'],
        tags: ['#00E0C4', '#6B2CFF', '#FF1A1A', '#FFF600', '#C6F200', '#FF2DA0', '#FFFFFF'],
        sem: {
          box1: '#3F76FF', box2: '#1553ED', box3: '#1044C7', glow: '#00E0C4',
          activeBg: '#00E0C4', activeFg: '#000000',
          inactiveBg: '#00E0C4', inactiveFg: '#FFFFFF', inactiveLine: '#00E0C4',
          stroke1: '#00E0C4', stroke2: '#FFF600', hl: '#FFFFFF', text3: '#FFFFFF',
          tagFg: ['#000000', '#F6F0E8', '#F6F0E8', '#000000', '#141414', '#F6F0E8', '#000000'],
        },
      },
      // Scheme 5, teal — layout 2's media: a fan card and a list row, read
      // through `s.onScheme[5]` (and layout 3's media rows and a testimonials
      // cell, layout 4's 390 seal and map ticker); no section is seated on it. Read off `2 ·
      // Scheme` through `Primitives → Pop` (plans/pop/layout-2.md, *Settled in
      // session 0*). Its accent is violet and its body ink yellow.
      5: {
        palette: ['#00E0C4', '#6B2CFF', '#FFF600'],
        tags: ['#6B2CFF', '#FF1A1A', '#FFF600', '#C6F200', '#FF2DA0', '#2563FF', '#FFFFFF'],
        sem: {
          box1: '#14F4D8', box2: '#0AC9B1', box3: '#06A893', glow: '#6B2CFF',
          activeBg: '#6B2CFF', activeFg: '#FFFFFF',
          inactiveBg: '#6B2CFF', inactiveFg: '#FFFFFF', inactiveLine: '#6B2CFF',
          stroke1: '#6B2CFF', stroke2: '#FFF600', hl: '#000000', text3: '#000000',
          tagFg: ['#F6F0E8', '#F6F0E8', '#000000', '#141414', '#F6F0E8', '#F6F0E8', '#000000'],
        },
      },
      // Scheme 6, violet — the repertoire, and the media's player, the map's
      // card, pricing's first card, the form's card and the testimonials' card;
      // at layout 3 the header.
      6: {
        palette: ['#6B2CFF', '#C6F200', '#FF2DA0'],
        tags: ['#FF1A1A', '#FFF600', '#C6F200', '#FF2DA0', '#2563FF', '#00E0C4', '#FFFFFF'],
        sem: {
          box1: '#8451FA', box2: '#5C22E6', box3: '#4612BE', glow: '#C6F200',
          activeBg: '#C6F200', activeFg: '#000000',
          inactiveBg: '#C6F200', inactiveFg: '#FFFFFF', inactiveLine: '#C6F200',
          stroke1: '#C6F200', stroke2: '#FF2DA0', hl: '#FFFFFF', text3: '#FFFFFF',
          tagFg: ['#F6F0E8', '#000000', '#141414', '#F6F0E8', '#F6F0E8', '#000000', '#000000'],
        },
      },
      // Scheme 7, red — the events map's gig panel.
      7: {
        palette: ['#FF1A1A', '#C6F200', '#6B2CFF'],
        tags: ['#FFF600', '#C6F200', '#FF2DA0', '#2563FF', '#00E0C4', '#6B2CFF', '#FFFFFF'],
        sem: {
          box1: '#FF5A5A', box2: '#E40606', box3: '#C20303', glow: '#C6F200',
          activeBg: '#C6F200', activeFg: '#000000',
          inactiveBg: '#C6F200', inactiveFg: '#F5F5F5', inactiveLine: '#C6F200',
          stroke1: '#C6F200', stroke2: '#6B2CFF', hl: '#FFFFFF', text3: '#FFFFFF',
          tagFg: ['#000000', '#141414', '#F6F0E8', '#F6F0E8', '#000000', '#F6F0E8', '#000000'],
        },
      },
      // Scheme 8, yellow — layout 2's media list, a row read through
      // `s.onScheme[8]`; no section is seated on it. Read with Scheme 5. Its
      // idle label is black where its active one is white.
      8: {
        palette: ['#FFF600', '#FF2DA0', '#6B2CFF'],
        tags: ['#C6F200', '#FF2DA0', '#2563FF', '#00E0C4', '#6B2CFF', '#FF1A1A', '#FFFFFF'],
        sem: {
          box1: '#FFFB96', box2: '#EEE60B', box3: '#D4CC04', glow: '#FF2DA0',
          activeBg: '#FF2DA0', activeFg: '#FFFFFF',
          inactiveBg: '#FF2DA0', inactiveFg: '#000000', inactiveLine: '#FF2DA0',
          stroke1: '#FF2DA0', stroke2: '#6B2CFF', hl: '#141414', text3: '#000000',
          tagFg: ['#141414', '#F6F0E8', '#F6F0E8', '#000000', '#F6F0E8', '#F6F0E8', '#000000'],
        },
      },
    },
  },
  // Lattice — the sixth template, from the Batch 2 file (JustPay — Batch 2,
  // ORILFywSzuadscu6RzskCW; plans/lattice/layout-1.md). That file reuses the
  // SAAS variable library, so its schemes are the library's: Scheme 1 is the
  // theme's own (the bio and the map stand on it), and the dark `#111` sections
  // (header, media, repertoire, pricing, form, footer) stand on Scheme 8, the
  // gallery and the calendar on 2 and the testimonials on 5 (SCHEMES_OF). Every
  // colour below was resolved through the alias chain off the library's
  // "2 · Scheme" collection, not off the frames' flat `get_variable_defs`.
  //
  // The faces: the frames' display family is "Lattice Display Medium", a
  // custom face the file names but does not carry. It is stood in by Archivo at
  // wdth 113, wght 500 (user call, 2026-11-19: measured on eight strings at
  // 0.993 of the frames' ink widths at wdth 112.5, 1.018 at 115), through the
  // `Archivo Lattice` alias that index.css pins to that instance, so a section
  // names no axis. `faceK` stays 1. The labels, the chips and every UI string are
  // Azeret Mono (font/label, font/ui), the body Archivo Regular (font/body).
  // The frames type every display and mono string in capitals through
  // `textCase`, so casing is 'title' and a block uppercases per site.
  {
    name: 'Lattice',
    sub: 'Archivo wide · mono grid',
    // The page's own ground (the gutter, the published document, the preview's scroller): the
    // frame's body is #111 although Scheme 1, which the bio and the map stand on, is #DADADA
    // (user call, 2026-11-20, the end-of-pass sweep). A theme without the key reads palette[0].
    pageGround: '#111111',
    display: "'Archivo Lattice', 'Archivo', sans-serif",
    label: "'Azeret Mono', monospace",
    ui: "'Azeret Mono', monospace",
    mono: "'Azeret Mono', monospace",
    body: "'Archivo', sans-serif",
    casing: 'title',
    // Display tracking is -0.01em and the mono labels' +0.04em, stated per site
    // (the text styles carry them; the theme key is the shared default).
    dls: '0px',
    // radius/card 20 and radius/chip 3, border/hairline 1 (Primitives mode
    // 187:0, read through the file). The frames' buttons are bracket-cornered
    // and square, and their chips 3, so btnR and radiusSm take the chip's 3
    // until a section reads its own control (radius/control and radius/pill are
    // not in this file's collection).
    radius: '20px',
    radiusSm: '3px',
    btnR: '3px',
    bw: '1px',
    radiusChip: '3px',
    // Scheme 1's bg / text1 / text2 — the grey the bio and the map stand on.
    palette: ['#DADADA', '#111111', '#111111'],
    // Scheme 1's tag1…tag7 backgrounds. tag/4/bg is the one token the file's
    // collection does not hold; every scheme's tag4 is inferred from its
    // tag/4/text (a light ink means a dark chip), except Scheme 8's, which is
    // the header's own Archive chip, #262626.
    tags: ['#5C939F', '#ED6D40', '#5C939F', '#262626', '#ED6D40', '#111111', '#111111'],
    // The semantic colours the palette cannot derive, Scheme 1's. The file's
    // collection holds box 1–3, active, stroke 1–2, text 3 and the tags; it
    // holds no glow, hl or inactive pair, which are inferred (glow the active
    // ground, hl the ink, the inactive pair the box and the ink) and are re-read
    // by the section that draws them.
    sem: {
      box1: '#E7E7E7',                      // sem/box/1
      box2: '#CFCFCF',                      // sem/box/2
      box3: '#C4C4C4',                      // sem/box/3
      glow: '#ED6D40',                      // inferred: sem/active/bg
      activeBg: '#ED6D40',                  // sem/active/bg
      activeFg: '#111111',                  // sem/active/text
      inactiveBg: '#E7E7E7',                // inferred: sem/box/1
      inactiveFg: '#111111',                // inferred: sem/text/1
      inactiveLine: '#E7E7E7',              // inferred: sem/box/1
      stroke1: '#111111',                   // sem/stroke/1
      stroke2: '#262626',                   // sem/stroke/2
      hl: '#111111',                        // inferred: sem/text/1
      text3: '#36626B',                     // sem/text/3 — the teal ink on the light grounds
      // sem/tag/1, /4 and /5 text are the three the file holds; the rest fall
      // to contrast().
      tagFg: ['#111111', undefined, undefined, '#F2F2F2', '#111111', undefined, undefined],
    },
    // Schemes 2–9 of the same collection, in Scheme 1's shape. A section is
    // seated on one through SCHEMES_OF.Lattice and a nested node reads
    // `s.onScheme[n]`; 3, 4, 6, 7 and 9 seat nothing at layout 1 but the pricing
    // cards (3 dark, 5 orange, 4 teal) and the chips read them. Each row is the
    // table of the 2026-11-19 read, so a later session need not re-read it.
    schemes: {
      // Scheme 2, #F2F2F2 — the gallery and the calendar.
      2: {
        palette: ['#F2F2F2', '#111111', '#111111'],
        tags: ['#ED6D40', '#5C939F', '#262626', '#ED6D40', '#111111', '#111111', '#5C939F'],
        sem: {
          box1: '#FAFAFA', box2: '#EBEBEB', box3: '#E0E0E0', glow: '#ED6D40',
          activeBg: '#ED6D40', activeFg: '#111111',
          inactiveBg: '#FAFAFA', inactiveFg: '#111111', inactiveLine: '#FAFAFA',
          stroke1: '#111111', stroke2: '#262626', hl: '#111111', text3: '#36626B',
          tagFg: ['#111111', undefined, undefined, '#111111', '#ECECEC', undefined, undefined],
        },
      },
      // Scheme 3, #262626 — the pricing's dark card.
      3: {
        palette: ['#262626', '#F2F2F2', '#F2F2F2'],
        tags: ['#5C939F', '#F2F2F2', '#ED6D40', '#111111', '#111111', '#5C939F', '#ED6D40'],
        sem: {
          box1: '#303030', box2: '#1E1E1E', box3: '#161616', glow: '#5C939F',
          activeBg: '#5C939F', activeFg: '#111111',
          inactiveBg: '#303030', inactiveFg: '#F2F2F2', inactiveLine: '#303030',
          stroke1: '#111111', stroke2: '#5C939F', hl: '#F2F2F2', text3: '#F2F2F2',
          tagFg: ['#111111', undefined, undefined, '#ECECEC', '#ECECEC', undefined, undefined],
        },
      },
      // Scheme 4, #5C939F teal — the pricing's teal card.
      4: {
        palette: ['#5C939F', '#111111', '#111111'],
        tags: ['#262626', '#ED6D40', '#111111', '#262626', '#5C939F', '#ED6D40', '#F2F2F2'],
        sem: {
          box1: '#6BA1AD', box2: '#528792', box3: '#4A7C86', glow: '#ED6D40',
          activeBg: '#ED6D40', activeFg: '#111111',
          inactiveBg: '#6BA1AD', inactiveFg: '#111111', inactiveLine: '#6BA1AD',
          stroke1: '#111111', stroke2: '#262626', hl: '#111111', text3: '#111111',
          tagFg: ['#F2F2F2', undefined, undefined, '#F2F2F2', '#111111', undefined, undefined],
        },
      },
      // Scheme 5, #ED6D40 orange — the testimonials, and the pricing's orange card.
      5: {
        palette: ['#ED6D40', '#111111', '#111111'],
        tags: ['#ED6D40', '#111111', '#111111', '#5C939F', '#F2F2F2', '#5C939F', '#262626'],
        sem: {
          box1: '#F07F57', box2: '#E25F31', box3: '#C4542C', glow: '#5C939F',
          activeBg: '#5C939F', activeFg: '#111111',
          inactiveBg: '#F07F57', inactiveFg: '#111111', inactiveLine: '#F07F57',
          stroke1: '#111111', stroke2: '#5C939F', hl: '#111111', text3: '#111111',
          tagFg: ['#111111', undefined, undefined, '#111111', '#111111', undefined, undefined],
        },
      },
      // Scheme 6, teal. Seats nothing at layout 1.
      6: {
        palette: ['#5C939F', '#111111', '#111111'],
        tags: ['#111111', '#111111', '#F2F2F2', '#ED6D40', '#5C939F', '#262626', '#ED6D40'],
        sem: {
          box1: '#6BA1AD', box2: '#528792', box3: '#3F6F79', glow: '#ED6D40',
          activeBg: '#ED6D40', activeFg: '#000000',
          inactiveBg: '#6BA1AD', inactiveFg: '#111111', inactiveLine: '#6BA1AD',
          stroke1: '#111111', stroke2: '#ED6D40', hl: '#111111', text3: '#111111',
          tagFg: ['#F2F2F2', undefined, undefined, '#111111', '#111111', undefined, undefined],
        },
      },
      // Scheme 7, orange. Seats nothing at layout 1.
      7: {
        palette: ['#ED6D40', '#111111', '#111111'],
        tags: ['#111111', '#5C939F', '#ED6D40', '#5C939F', '#262626', '#F2F2F2', '#111111'],
        sem: {
          box1: '#E7E7E7', box2: '#E25F31', box3: '#D8562A', glow: '#5C939F',
          activeBg: '#5C939F', activeFg: '#111111',
          inactiveBg: '#E7E7E7', inactiveFg: '#111111', inactiveLine: '#E7E7E7',
          stroke1: '#111111', stroke2: '#F2F2F2', hl: '#111111', text3: '#111111',
          tagFg: ['#F2F2F2', undefined, undefined, '#111111', '#F2F2F2', undefined, undefined],
        },
      },
      // Scheme 8, #111111 — the page's dark ground: the header, the media, the
      // repertoire, the pricing, the form and the footer. The header's resolved
      // mode (579:2).
      8: {
        palette: ['#111111', '#F2F2F2', '#F2F2F2'],
        tags: ['#5C939F', '#ED6D40', '#5C939F', '#262626', '#ED6D40', '#F2F2F2', '#F2F2F2'],
        sem: {
          box1: '#1B1B1B', box2: '#0B0B0B', box3: '#000000', glow: '#5C939F',
          activeBg: '#5C939F', activeFg: '#111111',
          inactiveBg: '#1B1B1B', inactiveFg: '#F2F2F2', inactiveLine: '#1B1B1B',
          stroke1: '#F2F2F2', stroke2: '#5C939F', hl: '#F2F2F2', text3: '#ED6D40',
          tagFg: ['#111111', undefined, undefined, '#F2F2F2', '#111111', undefined, undefined],
        },
      },
      // Scheme 9, grey like 1. Seats nothing.
      9: {
        palette: ['#DADADA', '#111111', '#111111'],
        tags: ['#ED6D40', '#5C939F', '#262626', '#ED6D40', '#111111', '#111111', '#5C939F'],
        sem: {
          box1: '#E7E7E7', box2: '#CFCFCF', box3: '#C4C4C4', glow: '#ED6D40',
          activeBg: '#ED6D40', activeFg: '#111111',
          inactiveBg: '#E7E7E7', inactiveFg: '#111111', inactiveLine: '#E7E7E7',
          stroke1: '#111111', stroke2: '#262626', hl: '#111111', text3: '#36626B',
          tagFg: ['#111111', undefined, undefined, '#111111', '#ECECEC', undefined, undefined],
        },
      },
    },
  },
  // Paperback — the seventh template, from the same Batch 2 file as Lattice
  // (JustPay — Batch 2, ORILFywSzuadscu6RzskCW; frames "Paperback Playful —
  // Claude Design"; plans/paperback/layout-1.md). The file's variable library
  // is the SAAS one again, so every colour below was resolved through the alias
  // chain off "2 · Scheme" with "1 · Primitives" at its Paperback mode (187:3),
  // never off the frames' flat `get_variable_defs`, which is node-dependent.
  // Scheme 1, pale yellow, is the theme's own (the header, the gallery and the
  // testimonials stand on it); the page itself is Scheme 2, white, which the
  // bio, media, repertoire, pricing, calendar and form stand on with their
  // cards (SCHEMES_OF.Paperback), and the map and the footer stand on 3,
  // indigo. `palette` is [bg, ac, tx] with ac the scheme's `sem/active/bg` (the
  // pink of Book now) and tx its `sem/text/2`.
  //
  // The faces: Bricolage Grotesque ExtraBold (font/display, tracking -3.5%) and
  // Figtree (font/label, font/body, Bold and SemiBold, tracking -1%), both free
  // Google Fonts, and a third no variable names, the script of the notes: Caveat
  // Bold, read off the text nodes (`script`, `s.script`). The frames type every
  // string in mixed case, so casing is 'title' and nothing uppercases.
  {
    name: 'Paperback',
    sub: 'Bricolage Grotesque · playful & bright',
    // The page's own ground (the gutter, the published document, the preview's scroller): white,
    // Scheme 2's, although the theme's own Scheme 1 is the pale yellow of the header band.
    pageGround: '#FFFFFF',
    display: "'Bricolage Grotesque', sans-serif",
    label: "'Figtree', sans-serif",
    ui: "'Figtree', sans-serif",
    body: "'Figtree', sans-serif",
    script: "'Caveat', cursive",
    casing: 'title',
    // Display strings track -0.035em and Figtree's -0.01em; stated per site (the text styles
    // carry them), so the shared default is 0.
    dls: '0px',
    // radius/card 24, radius/control 8, radius/chip 999, border/thin 2 (the Paperback mode).
    radius: '24px',
    radiusSm: '8px',
    btnR: '999px',
    bw: '2px',
    radiusChip: '999px',
    // Scheme 1's bg / sem/active/bg / sem/text/2.
    palette: ['#FAED8F', '#F8158F', '#0B0B0B'],
    // Scheme 1's tag1…tag7 backgrounds. tag/4/bg is the one token the file's collection does not
    // hold (the page binds tag/4/text alone); each scheme's tag4 is inferred from its tag/4/text
    // (a light ink means a dark chip, a dark ink a light one) and is re-read by the section that
    // draws it. Hot-pink #F8158F and magenta #FD48F2 are the `Live` / `Slow Burn` chips.
    tags: ['#9982DE', '#F8158F', '#F9A12B', '#0B0B0B', '#FD48F2', '#0B0B0B', '#0B0B0B'],
    // The semantic colours the palette cannot derive, Scheme 1's. The file holds box 1–3, active,
    // stroke 1, text 3 and the tags; it holds no glow, hl, stroke2 or inactive pair (inferred: glow
    // the active ground, hl the ink, stroke2 stroke1, the inactive pair the box and the ink), and
    // no `active/text` (white on pink, read off the Book now, Continue and Subscribe pills).
    sem: {
      box1: '#FFF6C2',                      // sem/box/1
      box2: '#FFD24A',                      // sem/box/2
      box3: '#F9C53A',                      // sem/box/3
      glow: '#F8158F',                      // inferred: sem/active/bg
      activeBg: '#F8158F',                  // sem/active/bg
      activeFg: '#FFFFFF',                  // read off the pills' text
      inactiveBg: '#FFF6C2',                // inferred: sem/box/1
      inactiveFg: '#0B0B0B',                // inferred: sem/text/1
      inactiveLine: '#FFF6C2',              // inferred: sem/box/1
      stroke1: '#0B0B0B',                   // sem/stroke/1
      stroke2: '#0B0B0B',                   // inferred: sem/stroke/1
      hl: '#0B0B0B',                        // inferred: sem/text/1
      text3: '#3B308F',                     // sem/text/3 — the indigo of the script notes
      tagFg: [undefined, undefined, undefined, '#FFFFFF', undefined, undefined, undefined],
    },
    // Schemes 2–9 of the same collection, in Scheme 1's shape. A section is seated on one through
    // SCHEMES_OF.Paperback and a nested node reads `s.onScheme[n]`. The table of the 2026-11-20 read.
    schemes: {
      // Scheme 2, #FFFFFF — the page: the bio, media, repertoire, pricing, calendar and form stand on it, with their cards.
      2: {
        palette: ['#FFFFFF', '#F8158F', '#0B0B0B'],
        tags: ['#F8158F', '#F9A12B', '#3B308F', '#FFFFFF', '#0B0B0B', '#0B0B0B', '#9982DE'],
        sem: {
          box1: '#FFFFFF', box2: '#FFDBFD', box3: '#A4F6F8', glow: '#F8158F',
          activeBg: '#F8158F', activeFg: '#FFFFFF',
          inactiveBg: '#FFFFFF', inactiveFg: '#0B0B0B', inactiveLine: '#FFFFFF',
          stroke1: '#0B0B0B', stroke2: '#0B0B0B', hl: '#0B0B0B', text3: '#3B308F',
          tagFg: [undefined, undefined, undefined, '#0B0B0B', undefined, undefined, undefined],
        },
      },
      // Scheme 3, #3B308F — the map and the footer (indigo).
      3: {
        palette: ['#3B308F', '#F9A12B', '#FFFFFF'],
        tags: ['#F9A12B', '#FFFFFF', '#FD48F2', '#2F2675', '#0B0B0B', '#9982DE', '#F8158F'],
        sem: {
          box1: '#4A3FA3', box2: '#2F2675', box3: '#231C5C', glow: '#F9A12B',
          activeBg: '#F9A12B', activeFg: '#0B0B0B',
          inactiveBg: '#4A3FA3', inactiveFg: '#F9A12B', inactiveLine: '#4A3FA3',
          stroke1: '#0B0B0B', stroke2: '#0B0B0B', hl: '#F9A12B', text3: '#FFFFFF',
          tagFg: [undefined, undefined, undefined, '#FFF2B3', undefined, undefined, undefined],
        },
      },
      // Scheme 4, #F9A12B — orange. Seats nothing at layout 1.
      4: {
        palette: ['#F9A12B', '#F8158F', '#0B0B0B'],
        tags: ['#3B308F', '#FD48F2', '#0B0B0B', '#0B0B0B', '#9982DE', '#F8158F', '#FFFFFF'],
        sem: {
          box1: '#FBB54E', box2: '#E8901C', box3: '#D07E12', glow: '#F8158F',
          activeBg: '#F8158F', activeFg: '#FFFFFF',
          inactiveBg: '#FBB54E', inactiveFg: '#0B0B0B', inactiveLine: '#FBB54E',
          stroke1: '#0B0B0B', stroke2: '#0B0B0B', hl: '#0B0B0B', text3: '#0B0B0B',
          tagFg: [undefined, undefined, undefined, '#FFF2B3', undefined, undefined, undefined],
        },
      },
      // Scheme 5, #F8158F — hot pink. Seats nothing at layout 1.
      5: {
        palette: ['#F8158F', '#F9A12B', '#0B0B0B'],
        tags: ['#FD48F2', '#0B0B0B', '#0B0B0B', '#FFFFFF', '#FFFFFF', '#F9A12B', '#3B308F'],
        sem: {
          box1: '#FB4FAE', box2: '#D90F7A', box3: '#A30A5A', glow: '#F9A12B',
          activeBg: '#F9A12B', activeFg: '#0B0B0B',
          inactiveBg: '#FB4FAE', inactiveFg: '#0B0B0B', inactiveLine: '#FB4FAE',
          stroke1: '#0B0B0B', stroke2: '#0B0B0B', hl: '#0B0B0B', text3: '#0B0B0B',
          tagFg: [undefined, undefined, undefined, '#0B0B0B', undefined, undefined, undefined],
        },
      },
      // Scheme 6, #9982DE — lilac. Seats nothing at layout 1 (the map card is a nested lilac).
      6: {
        palette: ['#9982DE', '#FD48F2', '#0B0B0B'],
        tags: ['#0B0B0B', '#0B0B0B', '#FFFFFF', '#FFFFFF', '#F9A12B', '#3B308F', '#FD48F2'],
        sem: {
          box1: '#AA96E6', box2: '#8A70D6', box3: '#6E55C2', glow: '#FD48F2',
          activeBg: '#FD48F2', activeFg: '#0B0B0B',
          inactiveBg: '#AA96E6', inactiveFg: '#0B0B0B', inactiveLine: '#AA96E6',
          stroke1: '#0B0B0B', stroke2: '#0B0B0B', hl: '#0B0B0B', text3: '#0B0B0B',
          tagFg: [undefined, undefined, undefined, '#0B0B0B', undefined, undefined, undefined],
        },
      },
      // Scheme 7, #FD48F2 — magenta. Seats nothing at layout 1.
      7: {
        palette: ['#FD48F2', '#9982DE', '#0B0B0B'],
        tags: ['#0B0B0B', '#9982DE', '#F8158F', '#FFFFFF', '#3B308F', '#FFFFFF', '#0B0B0B'],
        sem: {
          box1: '#FEB6FA', box2: '#F02FE0', box3: '#D81FC8', glow: '#9982DE',
          activeBg: '#9982DE', activeFg: '#0B0B0B',
          inactiveBg: '#FEB6FA', inactiveFg: '#0B0B0B', inactiveLine: '#FEB6FA',
          stroke1: '#0B0B0B', stroke2: '#0B0B0B', hl: '#0B0B0B', text3: '#0B0B0B',
          tagFg: [undefined, undefined, undefined, '#0B0B0B', undefined, undefined, undefined],
        },
      },
      // Scheme 8, #0B0B0B — black. Seats nothing at layout 1.
      8: {
        palette: ['#0B0B0B', '#F9A12B', '#FFFFFF'],
        tags: ['#9982DE', '#F8158F', '#F9A12B', '#1C1C1C', '#FD48F2', '#FFFFFF', '#FFFFFF'],
        sem: {
          box1: '#1C1C1C', box2: '#050505', box3: '#000000', glow: '#F9A12B',
          activeBg: '#F9A12B', activeFg: '#0B0B0B',
          inactiveBg: '#1C1C1C', inactiveFg: '#F9A12B', inactiveLine: '#1C1C1C',
          stroke1: '#FFFFFF', stroke2: '#FFFFFF', hl: '#F9A12B', text3: '#F8158F',
          tagFg: [undefined, undefined, undefined, '#FFFFFF', undefined, undefined, undefined],
        },
      },
      // Scheme 9, #FAED8F — pale yellow like 1. Seats nothing.
      9: {
        palette: ['#FAED8F', '#F8158F', '#0B0B0B'],
        tags: ['#F8158F', '#F9A12B', '#3B308F', '#FFFFFF', '#0B0B0B', '#0B0B0B', '#9982DE'],
        sem: {
          box1: '#FFF6C2', box2: '#FFD24A', box3: '#F9C53A', glow: '#F8158F',
          activeBg: '#F8158F', activeFg: '#FFFFFF',
          inactiveBg: '#FFF6C2', inactiveFg: '#0B0B0B', inactiveLine: '#FFF6C2',
          stroke1: '#0B0B0B', stroke2: '#0B0B0B', hl: '#0B0B0B', text3: '#3B308F',
          tagFg: [undefined, undefined, undefined, '#0B0B0B', undefined, undefined, undefined],
        },
      },
    },
  },
  // Headliner — the eighth template, from the same Batch 2 file as Lattice and Paperback
  // (JustPay — Batch 2, ORILFywSzuadscu6RzskCW; frames "Headliner Structured — Claude
  // Design", desktop 1:4478, tablet 1:15259, mobile 1:16314; plans/headliner/layout-1.md).
  // The look is brutalist and flat: square corners (a pill only on a chip), 1 px hairlines,
  // full-bleed bands with straight seams. The file's variable library is the SAAS one, and
  // its binding is partial and node-dependent, so every ground below was read off the
  // section's own node through `resolveForConsumer` (the collections are remote) and checked
  // against its `fills`: 2026-11-23, the table in the plan's *Settled in session 0*. Scheme 1,
  // sand, is the theme's own (the page, the gallery and the pricing stand on it); the bio, the
  // repertoire and the form stand on 2 (cream), the header, the media and the video on 3
  // (maroon), the calendar on 4 (amber), the testimonials on 5 (orange), the map on 6 (teal)
  // and the footer on 7 (ink) — SCHEMES_OF.Headliner. `palette` is [bg, ac, tx] with ac the
  // scheme's `sem/active/bg` and tx its `sem/text/2`. The file holds only twelve `sem` keys
  // a section (bg, active bg / text, tag 1 bg / text, tag 4 text, tag 5 bg / text, tag 7 bg,
  // text 1 / 2 / 3), so box 1–3, glow, the inactive pair, the strokes, `hl`, tags 2, 3, 4 and 6
  // are INFERRED (box 1–3 a step from the ground, glow the active ground, stroke the first
  // ink, tag 4 the dark or light chip its `text` implies) and are re-read by the section that
  // draws them. `text1` is new: maroon and ink set `sem/text/1` amber where `text/2` is cream.
  //
  // The faces: Anton (font/display, the labels), Inter Tight (font/ui, font/body) and a serif
  // no variable names, Fraunces Light (SOFT 0, WONK 1: user call 3, 2026-11-23, through the
  // `Fraunces Headliner` alias in index.css so Retro's single Black instance is untouched).
  // The frames upper-case their Anton by site, so casing is 'title' and a block uppercases.
  {
    name: 'Headliner',
    sub: 'Anton · maroon & orange',
    // The page's own ground: the sand of the page frame, Scheme 1's.
    pageGround: '#EEE3D1',
    display: "'Anton', sans-serif",
    label: "'Anton', sans-serif",
    ui: "'Inter Tight', sans-serif",
    body: "'Inter Tight', sans-serif",
    serif: "'Fraunces Headliner', 'Fraunces', serif",
    casing: 'title',
    dls: '0px',
    // border/hairline 1, radius/pill 999 (chips alone: every card, field, button, photo and
    // arrow is a right angle).
    radius: '0px',
    radiusSm: '0px',
    btnR: '0px',
    bw: '1px',
    radiusChip: '999px',
    // Scheme 1's bg / sem/active/bg / sem/text/2.
    palette: ['#EEE3D1', '#F85E34', '#1E1E1E'],
    // Scheme 1's tag seats: tag 1 #3B758B, tag 5 #48B469, tag 7 #1E1E1E are the file's; tag 4's
    // text is cream so its chip is inferred dark; tags 2, 3 and 6 are inferred from the palette.
    tags: ['#3B758B', '#F85E34', '#F8A351', '#1E1E1E', '#48B469', '#760000', '#1E1E1E'],
    sem: {
      box1: '#F8F2E7',                      // inferred: a step lighter than the sand
      box2: '#E6DAC4',                      // inferred
      box3: '#DCCFB6',                      // inferred
      glow: '#F85E34',                      // inferred: sem/active/bg
      activeBg: '#F85E34',                  // sem/active/bg
      activeFg: '#020202',                  // sem/active/text
      inactiveBg: '#F8F2E7',                // inferred: sem/box/1
      inactiveFg: '#1E1E1E',                // inferred: sem/text/1
      inactiveLine: '#F8F2E7',              // inferred: sem/box/1
      stroke1: '#1E1E1E',                   // inferred: sem/text/1 (the hairline)
      stroke2: '#1E1E1E',                   // inferred
      hl: '#1E1E1E',                        // inferred: sem/text/1
      text1: '#1E1E1E',                     // sem/text/1
      text3: '#760000',                     // sem/text/3 — the maroon `ABOUT` and eyebrows
      tagFg: ['#F8F2E7', undefined, undefined, '#F8F2E7', '#020202', undefined, undefined],
    },
    // Schemes 2–7 of the same collection, in Scheme 1's shape; a section is seated on one through
    // SCHEMES_OF.Headliner and a nested node reads `s.onScheme[n]`.
    schemes: {
      // Scheme 2, #F8F2E7 — cream: the bio, the repertoire and the form.
      2: {
        palette: ['#F8F2E7', '#F85E34', '#1E1E1E'],
        tags: ['#F85E34', '#3B758B', '#F8A351', '#EEE3D1', '#1E1E1E', '#760000', '#3B758B'],
        sem: {
          box1: '#EEE3D1', box2: '#E6DAC4', box3: '#DCCFB6', glow: '#F85E34',
          activeBg: '#F85E34', activeFg: '#020202',
          inactiveBg: '#EEE3D1', inactiveFg: '#1E1E1E', inactiveLine: '#EEE3D1',
          stroke1: '#1E1E1E', stroke2: '#1E1E1E', hl: '#1E1E1E', text1: '#1E1E1E', text3: '#760000',
          tagFg: ['#020202', undefined, undefined, '#020202', '#EEE3D1', undefined, undefined],
        },
      },
      // Scheme 3, #760000 — maroon: the header, the media and the video.
      3: {
        palette: ['#760000', '#F8A351', '#F8F2E7'],
        tags: ['#F8A351', '#F85E34', '#3B758B', '#1E1E1E', '#1E1E1E', '#48B469', '#F85E34'],
        sem: {
          box1: '#8A0F0F', box2: '#5E0000', box3: '#000000', glow: '#F8A351',
          activeBg: '#F8A351', activeFg: '#020202',
          inactiveBg: '#8A0F0F', inactiveFg: '#F8A351', inactiveLine: '#8A0F0F',
          stroke1: '#760000', stroke2: '#760000', hl: '#F8A351', text1: '#F8A351', text3: '#FBF8F2',
          tagFg: ['#1E1E1E', undefined, undefined, '#EEE3D1', '#EEE3D1', undefined, undefined],
        },
      },
      // Scheme 4, #F8A351 — amber: the calendar.
      4: {
        palette: ['#F8A351', '#F85E34', '#020202'],
        tags: ['#760000', '#F85E34', '#48B469', '#1E1E1E', '#3B758B', '#1E1E1E', '#F8F2E7'],
        sem: {
          box1: '#FAB36E', box2: '#E88F3D', box3: '#D07A2A', glow: '#F85E34',
          activeBg: '#F85E34', activeFg: '#020202',
          inactiveBg: '#FAB36E', inactiveFg: '#020202', inactiveLine: '#FAB36E',
          stroke1: '#020202', stroke2: '#020202', hl: '#020202', text1: '#020202', text3: '#1E1E1E',
          tagFg: ['#F8F2E7', undefined, undefined, '#EEE3D1', '#F8F2E7', undefined, undefined],
        },
      },
      // Scheme 5, #F85E34 — orange: the testimonials.
      5: {
        palette: ['#F85E34', '#F8A351', '#020202'],
        tags: ['#48B469', '#F8A351', '#3B758B', '#1E1E1E', '#F8F2E7', '#1E1E1E', '#760000'],
        sem: {
          box1: '#F97A52', box2: '#E04E25', box3: '#760000', glow: '#F8A351',
          activeBg: '#F8A351', activeFg: '#020202',
          inactiveBg: '#F97A52', inactiveFg: '#020202', inactiveLine: '#F97A52',
          stroke1: '#020202', stroke2: '#020202', hl: '#020202', text1: '#020202', text3: '#1E1E1E',
          tagFg: ['#020202', undefined, undefined, '#F8F2E7', '#1E1E1E', undefined, undefined],
        },
      },
      // Scheme 6, #3B758B — teal: the map.
      6: {
        palette: ['#3B758B', '#48B469', '#F8F2E7'],
        tags: ['#1E1E1E', '#F85E34', '#760000', '#F8F2E7', '#F8A351', '#EEE3D1', '#48B469'],
        sem: {
          box1: '#4A8499', box2: '#2F6075', box3: '#1E1E1E', glow: '#48B469',
          activeBg: '#48B469', activeFg: '#020202',
          inactiveBg: '#4A8499', inactiveFg: '#FBF8F2', inactiveLine: '#4A8499',
          stroke1: '#FBF8F2', stroke2: '#FBF8F2', hl: '#FBF8F2', text1: '#FBF8F2', text3: '#FBF8F2',
          tagFg: ['#EEE3D1', undefined, undefined, '#020202', '#1E1E1E', undefined, undefined],
        },
      },
      // Scheme 7, #1E1E1E — ink: the footer.
      7: {
        palette: ['#1E1E1E', '#F8A351', '#F8F2E7'],
        tags: ['#3B758B', '#F85E34', '#F8A351', '#2B2B2B', '#48B469', '#760000', '#F8F2E7'],
        sem: {
          box1: '#2B2B2B', box2: '#141414', box3: '#000000', glow: '#F8A351',
          activeBg: '#F8A351', activeFg: '#020202',
          inactiveBg: '#2B2B2B', inactiveFg: '#F8A351', inactiveLine: '#2B2B2B',
          stroke1: '#F8F2E7', stroke2: '#F8F2E7', hl: '#F8A351', text1: '#F8A351', text3: '#F85E34',
          tagFg: ['#F8F2E7', undefined, undefined, '#F8F2E7', '#020202', undefined, undefined],
        },
      },
    },
  },
  // Backline — the ninth template, from the same Batch 2 file as Lattice, Paperback and Headliner
  // (JustPay — Batch 2, ORILFywSzuadscu6RzskCW; frames "Backline Evolved — Claude Design", desktop
  // 1:5541, tablet 1:17363, mobile 1:18697; plans/backline/layout-1.md). The look is a torn-paper
  // scrapbook in olive and mustard: paper and dark-olive bands alternate (a moss band and a mustard
  // band once each), every seam a torn edge with a pale fibre fringe, every band grained, cards
  // tilted, taped and ticket-notched. Every section's own fill is ONE image (the band's grain
  // raster) and the nodes carry no variable modes, so each ground below is the colour the band
  // RENDERS at, sampled off a full-page export at all three widths (session 0, 2026-11-24): olive
  // `#4C4E29`, moss `#A7A03B` (token `#A9A23A`), mustard `#D2BD21` (token `#D4BE1E`) and paper
  // `#EAECD7`, which is 11 levels under the `sem/box/1` / `sem/bg` token `#F5F6E8` that the cards
  // and the cream type use (`box1` here). Scheme 1, paper, is the theme's own (the bio, the
  // gallery, the pricing and the form stand on it); the header, media, video, repertoire, calendar
  // and footer on 2 (olive), the map on 3 (moss), the testimonials on 4 (mustard); 5 is the paper
  // CARD, read only by nested nodes — SCHEMES_OF.Backline. `palette` is [bg, ac, tx]: ac is
  // `sem/active/bg` (mustard, ink on moss and mustard, where the frames' buttons are black) and tx
  // `sem/text/2`. The file holds a dozen `sem` keys at most, so box 2–3, glow, the inactive pair,
  // the strokes and the tag seats beyond the frames' are INFERRED and re-read by the section that
  // draws them. `text3` is the frame's second ink, the olive `#6F630A` of the `.`, the underlines
  // and the eyebrows on paper, and beige `#C7C59F` (sem/tag/5/bg) on the dark bands.
  //
  // The faces: TT2020 Base (font/display, and every body-sized run the frame sets in it — a free
  // typewriter face under the SIL OFL 1.1, self-hosted in backline-fonts.css; monospaced at 0.547 em
  // an advance, tracked -0.045 em by the frame at every size, which the Backline trees write per
  // site, so `dls` stays 0 here), Archivo Condensed Bold (the labels: `Archivo Backline`, an
  // @font-face alias on the Archivo file's wdth 75, +0.06 em tracking) and Archivo / Inter for UI
  // and body. The frames set display copy lower-case in the source text and the labels upper-case
  // by site, so casing is 'title' and a block transforms (call 4).
  {
    name: 'Backline',
    sub: 'TT2020 · olive & mustard',
    // The page's own ground: the paper of Scheme 1's band.
    pageGround: '#EAECD7',
    display: "'TT2020 Base', 'Courier Prime', monospace",
    // The same face with the 768 and 390 frames' baseline (backline-fonts.css, JP-177); layout 1 and the footer, narrow widths.
    displayNarrow: "'TT2020 Base Narrow', 'Courier Prime', monospace",
    label: "'Archivo Backline', 'Archivo', sans-serif",
    ui: "'Archivo', sans-serif",
    body: "'Inter', sans-serif",
    casing: 'title',
    dls: '0px',
    // The file binds no radius token: every box is a right angle, but the polaroids' keylines, the
    // ticket notches (semicircle bites) and the round stamps. border/hairline 1, default 2, heavy 3.
    radius: '0px',
    radiusSm: '0px',
    btnR: '0px',
    bw: '1px',
    radiusChip: '0px',
    // Scheme 1's bg (as rendered) / sem/active/bg / sem/text/1.
    palette: ['#EAECD7', '#D4BE1E', '#23240F'],
    // The six chips' seats off the hero's Default / Sold out / New release / Archive / Live / All
    // access, and a beige and an ink to round the seven: plain paper, mustard, moss, dark olive,
    // pale, beige (sem/tag/5/bg, the tape) and ink. Inferred where the frame is silent.
    tags: ['#F5F6E8', '#D4BE1E', '#A9A23A', '#4C4E29', '#EDF0DB', '#C7C59F', '#23240F'],
    sem: {
      box1: '#F5F6E8',                      // sem/box/1 — the paper card
      box2: '#EDF0DB',                      // the pale fill of the stamps' and the avatar's seats
      box3: '#D6D2A0',                      // the tape's beige (read at 80 %)
      glow: '#D4BE1E',                      // inferred: sem/active/bg
      activeBg: '#D4BE1E',                  // sem/active/bg
      activeFg: '#23240F',                  // the mustard pills' ink
      inactiveBg: '#F5F6E8',                // inferred: sem/box/1
      inactiveFg: '#23240F',                // inferred: sem/text/1
      inactiveLine: '#23240F',              // inferred: the dashed rules' ink
      stroke1: '#23240F',                   // inferred: sem/text/1
      stroke2: '#23240F',                   // inferred
      hl: '#6F630A',                        // the olive of the underline and the scribbles
      text1: '#23240F',                     // sem/text/1
      text3: '#6F630A',                     // the olive `.`, eyebrows and underlines on paper
      tagFg: ['#23240F', '#23240F', '#23240F', '#F5F6E8', '#23240F', '#23240F', '#F5F6E8'],
    },
    // Schemes 2–5, in Scheme 1's shape; a section is seated on one through SCHEMES_OF.Backline and a
    // nested node reads `s.onScheme[n]`. Only the grounds and cream / ink are read; the rest inferred.
    schemes: {
      // Scheme 2, #4C4E29 — dark olive: the header, media, video, repertoire, calendar and footer.
      2: {
        palette: ['#4C4E29', '#D4BE1E', '#F5F6E8'],
        // seat 3 is the hero's ARCHIVE chip, read off the 1440 / 768 / 390 renders (#363719); the rest of the six are the
        // frames' own: ink (DEFAULT), mustard, moss, beige (LIVE).
        tags: ['#F5F6E8', '#D4BE1E', '#A9A23A', '#363719', '#EDF0DB', '#C7C59F', '#23240F'],
        sem: {
          box1: '#5C5E36', box2: '#3E4022', box3: '#23240F', glow: '#D4BE1E',
          activeBg: '#D4BE1E', activeFg: '#23240F',
          inactiveBg: '#5C5E36', inactiveFg: '#F5F6E8', inactiveLine: '#EDEFDA',
          stroke1: '#F5F6E8', stroke2: '#EDEFDA', hl: '#D4BE1E', text1: '#F5F6E8', text3: '#C7C59F',
          tagFg: ['#23240F', '#23240F', '#23240F', '#F5F6E8', '#23240F', '#23240F', '#F5F6E8'],
        },
      },
      // Scheme 3, #A9A23A — moss: the map (its gig rows are paper tickets, ink buttons).
      3: {
        palette: ['#A7A03B', '#23240F', '#23240F'],
        tags: ['#F5F6E8', '#D4BE1E', '#4C4E29', '#23240F', '#EDF0DB', '#C7C59F', '#F5F6E8'],
        sem: {
          box1: '#F5F6E8', box2: '#EDF0DB', box3: '#4C4E29', glow: '#D4BE1E',
          activeBg: '#23240F', activeFg: '#F5F6E8',
          inactiveBg: '#F5F6E8', inactiveFg: '#23240F', inactiveLine: '#23240F',
          stroke1: '#23240F', stroke2: '#23240F', hl: '#6F630A', text1: '#23240F', text3: '#6F630A',
          tagFg: ['#23240F', '#23240F', '#F5F6E8', '#F5F6E8', '#23240F', '#23240F', '#23240F'],
        },
      },
      // Scheme 4, #D4BE1E — mustard: the testimonials (a paper card, ink arrows).
      4: {
        palette: ['#D2BD21', '#23240F', '#23240F'],
        tags: ['#F5F6E8', '#A9A23A', '#4C4E29', '#23240F', '#EDF0DB', '#C7C59F', '#F5F6E8'],
        sem: {
          box1: '#F5F6E8', box2: '#EDF0DB', box3: '#A9A23A', glow: '#F5F6E8',
          activeBg: '#23240F', activeFg: '#F5F6E8',
          inactiveBg: '#F5F6E8', inactiveFg: '#23240F', inactiveLine: '#23240F',
          stroke1: '#23240F', stroke2: '#23240F', hl: '#6F630A', text1: '#23240F', text3: '#6F630A',
          tagFg: ['#23240F', '#23240F', '#F5F6E8', '#F5F6E8', '#23240F', '#23240F', '#23240F'],
        },
      },
      // Scheme 5, #F5F6E8 — the paper CARD (sem/box/1): no section's seat, read by nested nodes
      // (the cards, the tickets, the polaroid keylines) on any band.
      5: {
        palette: ['#F5F6E8', '#D4BE1E', '#23240F'],
        tags: ['#EDF0DB', '#D4BE1E', '#A9A23A', '#4C4E29', '#F5F6E8', '#C7C59F', '#23240F'],
        sem: {
          box1: '#EDF0DB', box2: '#EAECD7', box3: '#D6D2A0', glow: '#D4BE1E',
          activeBg: '#D4BE1E', activeFg: '#23240F',
          inactiveBg: '#EDF0DB', inactiveFg: '#23240F', inactiveLine: '#23240F',
          stroke1: '#23240F', stroke2: '#23240F', hl: '#6F630A', text1: '#23240F', text3: '#6F630A',
          tagFg: ['#23240F', '#23240F', '#23240F', '#F5F6E8', '#23240F', '#23240F', '#F5F6E8'],
        },
      },
      // Layout 2's three grounds (plans/backline/layout-2.md, session 0, 2026-12-22). Its bands are grain rasters too, so each ground is
      // the raster's own mean (khaki #C7C59F, dark olive #363719, pale #EDEFDA, the same at 1440, 768 and 390); the nodes inside them DO bind
      // numbered variables, so the inks, boxes and strokes are Figma's Primitives, mode Backline. 7 and 9 are Figma's own numbers. The dark
      // olive is Figma's Scheme 3, a number moss holds here, so it takes the free 6 (Figma's own 6, #2F3016, is another colour).
      // Where the frames' buttons part from Figma's active pair they win: ink on khaki, mustard on the dark olive.
      6: {
        palette: ['#363719', '#D4BE1E', '#F5F6E8'],
        tags: ['#F5F6E8', '#D4BE1E', '#A9A23A', '#4C4E29', '#EDEFDA', '#C7C59F', '#23240F'],
        sem: {
          box1: '#454625', box2: '#2C2D13', box3: '#22230E', glow: '#D4BE1E',
          activeBg: '#D4BE1E', activeFg: '#23240F',
          inactiveBg: '#454625', inactiveFg: '#F5F6E8', inactiveLine: '#4C4E29',
          // `text1` is moss, the 1440 media heading's; cream type is `tx` / `text3`.
          stroke1: '#4C4E29', stroke2: '#A9A23A', hl: '#D4BE1E', text1: '#A9A23A', text3: '#F5F6E8',
          tagFg: ['#23240F', '#23240F', '#23240F', '#F5F6E8', '#23240F', '#23240F', '#F5F6E8'],
        },
      },
      7: {
        palette: ['#C7C59F', '#23240F', '#23240F'],
        tags: ['#F5F6E8', '#D4BE1E', '#A9A23A', '#4C4E29', '#EDEFDA', '#363719', '#23240F'],
        sem: {
          box1: '#D4D3B2', box2: '#B5B38A', box3: '#A3A178', glow: '#D4BE1E',
          activeBg: '#23240F', activeFg: '#F5F6E8',
          inactiveBg: '#D4D3B2', inactiveFg: '#23240F', inactiveLine: '#4C4E29',
          stroke1: '#4C4E29', stroke2: '#F5F6E8', hl: '#6F630A', text1: '#2F3016', text3: '#4C4E29',
          tagFg: ['#23240F', '#23240F', '#23240F', '#F5F6E8', '#23240F', '#F5F6E8', '#F5F6E8'],
        },
      },
      9: {
        palette: ['#EDEFDA', '#D4BE1E', '#23240F'],
        tags: ['#F5F6E8', '#D4BE1E', '#A9A23A', '#4C4E29', '#E0E1C4', '#C7C59F', '#23240F'],
        sem: {
          box1: '#F5F6E8', box2: '#E0E1C4', box3: '#D2D3B2', glow: '#D4BE1E',
          activeBg: '#D4BE1E', activeFg: '#23240F',
          inactiveBg: '#F5F6E8', inactiveFg: '#23240F', inactiveLine: '#4C4E29',
          stroke1: '#4C4E29', stroke2: '#363719', hl: '#6F630A', text1: '#23240F', text3: '#4C4E29',
          tagFg: ['#23240F', '#23240F', '#23240F', '#F5F6E8', '#23240F', '#23240F', '#F5F6E8'],
        },
      },
    },
  },
  // Midcentury — the tenth template, from the same Batch 2 file (JustPay — Batch 2, ORILFywSzuadscu6RzskCW; frames "Layout 1 ·
  // Midcentury Clay · … — Claude Design 26 Nov", desktop 208:35712, tablet 208:39598, mobile 208:41715; plans/midcentury/layout-1.md).
  // The look is mid-century modern: a cream page with two navy bands (the map, the testimonials) and the media's navy head strip,
  // every block a grid of cells on 1 px `grid/line` hairlines, decoration flat geometry in five colours, no tilt, grain, tear,
  // shadow or radius. The frames bind `1 · Primitives::scheme/N/*` BY NAME (1,561 bindings at 1440; `2 · Scheme::sem/*` 114, and
  // `JP Typography` none, although the masters sit in its Retro mode), so every scheme below is Primitives' `scheme/N/*` in its
  // `Midcentury Clay` mode, read whole (session 0, 2026-12-11): nothing is inferred but `glow` (only Scheme 9 holds one; the
  // active ground elsewhere). THE NUMBERING IS FIGMA'S, 1:1: this theme's own palette is Figma's Scheme 1 (#ECE0CC, a sand no
  // section paints), the page is Scheme 2 (cream #F2EADC, `pageGround`), and the map and the testimonials stand on Scheme 8 (navy)
  // — SCHEMES_OF.Midcentury seats every category, so no section stands on Scheme 1. `palette` is [bg, active/bg, text2]; `hl` is
  // the file's `hl3/text`; `inactiveLine` its `inactive/border`. The tag seats are in the hero chips' order (Default, Sold out,
  // New release, Archive, Live, All access, then a seventh): Figma's tags 4, 2, 3, 6, 5, 1, 7, which under Scheme 2 are the frame's
  // navy, rust, clay, navy, pale blue and brown chips.
  //
  // The faces: League Spartan Bold (font/display; upper-case by its text style over mixed-case text, so casing is 'title' and a
  // display site transforms, call 4; tracked +0.5 %) and Space Mono (font/label and font/body, Regular and Italic: every label,
  // field name and column head is the Italic; tracked -3 %), both free Google Fonts (index.html, preview.html). The tracking is
  // stated per site, so `dls` is 0.
  {
    name: 'Midcentury',
    sub: 'League Spartan · clay & navy',
    // The page's own ground: Scheme 2's cream, which every band but the map's and the testimonials' paints.
    pageGround: '#F2EADC',
    display: "'League Spartan', sans-serif",
    label: "'Space Mono', monospace",
    ui: "'Space Mono', monospace",
    body: "'Space Mono', monospace",
    mono: "'Space Mono', monospace",
    casing: 'title',
    dls: '0px',
    // radius/sharp, chip, control and card all 0 (radius/full 999 is bound to no box); border/hairline 1, border/thin 2 (the
    // rust outlines of the inputs, the search box and Book now).
    radius: '0px',
    radiusSm: '0px',
    btnR: '0px',
    bw: '1px',
    radiusChip: '0px',
    // Scheme 1's bg / active/bg / text2.
    palette: ['#ECE0CC', '#D2541E', '#1E3348'],
    tags: ['#1E3348', '#D2541E', '#DDA28C', '#1E3348', '#A7BFCB', '#6E4A2E', '#1E3348'],
    sem: {
      box1: '#FBF6EC', box2: '#E6D7BD', box3: '#DECAA6', glow: '#D2541E',
      activeBg: '#D2541E', activeFg: '#FFFFFF',
      inactiveBg: '#D2541E', inactiveFg: '#FFFFFF', inactiveLine: '#D2541E',
      stroke1: '#1E3348', stroke2: '#1E3348', hl: '#15263A', text1: '#1E3348', text3: '#AA4418',
      tagFg: ['#F2EADC', '#FFFFFF', '#1E3348', '#F2EADC', '#15263A', '#FFFFFF', '#F2EADC'],
    },
    // Schemes 2–9 of Primitives' Midcentury Clay mode, in Scheme 1's shape. A section is seated on one through
    // SCHEMES_OF.Midcentury and a nested node reads `s.onScheme[n]` (the frames name 2, 3, 4, 5, 6, 7 and 8 at 1440; 9 at 390).
    schemes: {
      // Scheme 2, #F2EADC — cream — the page: every section but the map and the testimonials.
      2: {
        palette: ['#F2EADC', '#D2541E', '#1E3348'],
        tags: ['#1E3348', '#D2541E', '#DDA28C', '#1E3348', '#A7BFCB', '#6E4A2E', '#1E3348'],
        sem: {
          box1: '#FBF6EC', box2: '#EDE2CF', box3: '#E9DBC2', glow: '#D2541E',
          activeBg: '#D2541E', activeFg: '#FFFFFF',
          inactiveBg: '#D2541E', inactiveFg: '#FFFFFF', inactiveLine: '#D2541E',
          stroke1: '#1E3348', stroke2: '#1E3348', hl: '#1E3348', text1: '#1E3348', text3: '#AA4418',
          tagFg: ['#F2EADC', '#FFFFFF', '#1E3348', '#F2EADC', '#15263A', '#FFFFFF', '#F2EADC'],
        },
      },
      // Scheme 3, #1E3348 — navy, box1 #2B4967 — nested (the map's cards).
      3: {
        palette: ['#1E3348', '#DDA28C', '#F2EADC'],
        tags: ['#F2EADC', '#D2541E', '#DDA28C', '#1E3348', '#A7BFCB', '#6E4A2E', '#1E3348'],
        sem: {
          box1: '#2B4967', box2: '#162534', box3: '#0D161E', glow: '#DDA28C',
          activeBg: '#DDA28C', activeFg: '#15263A',
          inactiveBg: '#DDA28C', inactiveFg: '#15263A', inactiveLine: '#DDA28C',
          stroke1: '#1E3348', stroke2: '#DDA28C', hl: '#F2EADC', text1: '#FFFFFF', text3: '#FFFFFF',
          tagFg: ['#1E3348', '#FFFFFF', '#1E3348', '#F2EADC', '#15263A', '#FFFFFF', '#F2EADC'],
        },
      },
      // Scheme 4, #DDA28C — clay — nested (accents, the map's rings card, a pricing head).
      4: {
        palette: ['#DDA28C', '#D2541E', '#15263A'],
        tags: ['#1E3348', '#D2541E', '#F2EADC', '#1E3348', '#A7BFCB', '#6E4A2E', '#1E3348'],
        sem: {
          box1: '#E8C0B1', box2: '#D58C71', box3: '#CD7858', glow: '#D2541E',
          activeBg: '#D2541E', activeFg: '#FFFFFF',
          inactiveBg: '#D2541E', inactiveFg: '#FFFFFF', inactiveLine: '#D2541E',
          stroke1: '#1E3348', stroke2: '#1E3348', hl: '#15263A', text1: '#15263A', text3: '#1E3348',
          tagFg: ['#F2EADC', '#FFFFFF', '#1E3348', '#F2EADC', '#15263A', '#FFFFFF', '#F2EADC'],
        },
      },
      // Scheme 5, #D2541E — rust — nested (actions, a pricing head).
      5: {
        palette: ['#D2541E', '#DDA28C', '#FFFFFF'],
        tags: ['#1E3348', '#F2EADC', '#DDA28C', '#1E3348', '#A7BFCB', '#6E4A2E', '#1E3348'],
        sem: {
          box1: '#E36E3C', box2: '#AA4418', box3: '#813312', glow: '#DDA28C',
          activeBg: '#DDA28C', activeFg: '#15263A',
          inactiveBg: '#DDA28C', inactiveFg: '#15263A', inactiveLine: '#DDA28C',
          stroke1: '#1E3348', stroke2: '#DDA28C', hl: '#FFFFFF', text1: '#FFFFFF', text3: '#FFFFFF',
          tagFg: ['#F2EADC', '#1E3348', '#1E3348', '#F2EADC', '#15263A', '#FFFFFF', '#F2EADC'],
        },
      },
      // Scheme 6, #6E4A2E — brown — nested (a chip, a date block).
      6: {
        palette: ['#6E4A2E', '#A7BFCB', '#FFFFFF'],
        tags: ['#1E3348', '#D2541E', '#DDA28C', '#1E3348', '#A7BFCB', '#F2EADC', '#1E3348'],
        sem: {
          box1: '#8E5F3B', box2: '#65442A', box3: '#553923', glow: '#A7BFCB',
          activeBg: '#A7BFCB', activeFg: '#15263A',
          inactiveBg: '#A7BFCB', inactiveFg: '#15263A', inactiveLine: '#A7BFCB',
          stroke1: '#1E3348', stroke2: '#A7BFCB', hl: '#FFFFFF', text1: '#FFFFFF', text3: '#FFFFFF',
          tagFg: ['#F2EADC', '#FFFFFF', '#1E3348', '#F2EADC', '#15263A', '#1E3348', '#F2EADC'],
        },
      },
      // Scheme 7, #A7BFCB — pale blue — nested (a chip, the stripe).
      7: {
        palette: ['#A7BFCB', '#6E4A2E', '#15263A'],
        tags: ['#1E3348', '#D2541E', '#DDA28C', '#1E3348', '#F2EADC', '#6E4A2E', '#1E3348'],
        sem: {
          box1: '#BACDD6', box2: '#94B1BF', box3: '#7EA1B2', glow: '#6E4A2E',
          activeBg: '#6E4A2E', activeFg: '#FFFFFF',
          inactiveBg: '#6E4A2E', inactiveFg: '#FFFFFF', inactiveLine: '#6E4A2E',
          stroke1: '#1E3348', stroke2: '#F2EADC', hl: '#15263A', text1: '#15263A', text3: '#1E3348',
          tagFg: ['#F2EADC', '#FFFFFF', '#1E3348', '#F2EADC', '#1E3348', '#FFFFFF', '#F2EADC'],
        },
      },
      // Scheme 8, #1E3348 — navy, clay text1 — the map and the testimonials.
      8: {
        palette: ['#1E3348', '#DDA28C', '#F2EADC'],
        tags: ['#1E3348', '#D2541E', '#DDA28C', '#F2EADC', '#A7BFCB', '#6E4A2E', '#F2EADC'],
        sem: {
          box1: '#26405A', box2: '#162636', box3: '#15263A', glow: '#DDA28C',
          activeBg: '#DDA28C', activeFg: '#15263A',
          inactiveBg: '#DDA28C', inactiveFg: '#15263A', inactiveLine: '#DDA28C',
          stroke1: '#F2EADC', stroke2: '#DDA28C', hl: '#F2EADC', text1: '#DDA28C', text3: '#FFFFFF',
          tagFg: ['#F2EADC', '#FFFFFF', '#1E3348', '#1E3348', '#15263A', '#FFFFFF', '#1E3348'],
        },
      },
      // Scheme 9, #ECE0CC — Scheme 1 again with a glow — seats nothing.
      9: {
        palette: ['#ECE0CC', '#D2541E', '#1E3348'],
        tags: ['#1E3348', '#D2541E', '#DDA28C', '#1E3348', '#A7BFCB', '#6E4A2E', '#1E3348'],
        sem: {
          box1: '#FBF6EC', box2: '#E6D7BD', box3: '#DECAA6', glow: '#D2541E',
          activeBg: '#D2541E', activeFg: '#FFFFFF',
          inactiveBg: '#D2541E', inactiveFg: '#FFFFFF', inactiveLine: '#D2541E',
          stroke1: '#1E3348', stroke2: '#1E3348', hl: '#15263A', text1: '#1E3348', text3: '#AA4418',
          tagFg: ['#F2EADC', '#FFFFFF', '#1E3348', '#F2EADC', '#15263A', '#FFFFFF', '#F2EADC'],
        },
      },
    },
  },
]

// Which Figma colour scheme a section stands on, where its frames stand it on
// one other than Scheme 1 — by template, then design index (`arch %
// designCount`), then category. The number names an entry of that template's
// `schemes` ({ palette, sem, tags }, Scheme 1's own shape), which sectionVm
// lays over the theme before it reads a colour, so every derived key follows
// the section's ground. A section with no entry stands on Scheme 1, the
// theme's own `palette` / `sem` / `tags`. An entry is a number at every width,
// or a [desktop, tablet, mobile] triple where the frames move the section
// between widths. The footer has one design, so its seat is read off the
// page's design (the header's) where that page's row names a footer, and off
// row 0 otherwise (sectionVm's head).
export const SCHEMES_OF = {
  // Sienna Vale's layout-1 page (964:58612…22), read off each section's
  // `explicitVariableModes`, identical at all three widths.
  Editorial: {
    0: { header: 3, media: 2, repertoire: 3, pricing: 2, form: 3, footer: 3 },
    // Its layout-2 page (964:64598 · 986:15657 · 986:15676). The repertoire
    // and pricing move between widths; media and the calendar are Scheme 2
    // cards on the page's paper, which the root paints round them (`pageBg`).
    1: { media: 2, repertoire: [4, 1, 1], pricing: [3, 1, 1], calendar: 2, form: 4 },
    // Its layout-3 page (964:68717 · 984:16811 · 984:16842), every seat the
    // same at all three widths. The header's frame is Scheme 8, which differs
    // from Scheme 3 only in tags 6 and 7 — seats the two-seat system never
    // reads — so it is seated on 3. The footer is layout 1's tree on taupe
    // here, where layouts 1 and 2 stand it on ink (row 0's 3).
    2: { header: 3, gallery: 2, map: 4, footer: 2 },
    // Its layout-4 page (964:73037 · 971:9537 · 977:13155), every seat the
    // same at all three widths. The footer is layout 1's on ink, row 0's 3,
    // so it has no entry.
    3: { header: 3, bio: 3, media: 2, gallery: 3, repertoire: 3, testimonials: 4 },
  },
  // Pop's layout-1 page (964:58624…34). Its frames bind no colour outside the
  // header, so a seat is the scheme whose ground the section paints, where the
  // census found its inks land too (plans/pop/layout-1.md, decision 4, user
  // call, 2026-10-02): the repertoire, the testimonials and the footer whole
  // but for Pop's own tints, the calendar by its ground and white type alone.
  // The same at all three widths.
  Pop: {
    0: { repertoire: 6, calendar: 4, testimonials: 2, footer: 3 },
    // Its layout-2 page (964:64560 · 986:17562 · 986:17581), whose frames are
    // bound, so these are read off `explicitVariableModes`, the same at all
    // three widths: the media panel (964:64564 · 986:17566 · 986:17585) and the
    // calendar card (964:64574 · 986:17576 · 986:17595) are Scheme 2 cards on
    // the page's white, which the root paints round them (`pageBg`), and the
    // form (964:64576 · 986:17578 · 986:17597) is a Scheme 4 band. The footer
    // keeps row 0's 3.
    1: { media: 2, calendar: 2, form: 4 },
    // Its layout-3 page (964:68750 · 984:15355 · 984:15386), bound too, the
    // same at all three widths but the header. The header's card (964:68751 ·
    // 984:15356 · 984:15387) is Scheme 6 at every width, while its root round
    // the card is Scheme 1 at 1440 and 6 narrow: it is seated on 6, and at
    // desktop the root paints the page's white round the card (`cardOnPage`;
    // plans/pop/layout-3.md, decision 1, user call, 2026-10-06). The calendar
    // (964:68774 · 984:15379 · 984:15410) is a Scheme 2 card on the white, as
    // at layout 2; the gallery (964:68776 · 984:15380 · 984:15411) a Scheme 2
    // sheet and the map (964:68778 · 984:15382 · 984:15413) a Scheme 4 band.
    // The footer's instances set Scheme 2 on a tree that binds nothing, so it
    // keeps row 0's 3.
    2: { header: 6, gallery: 2, map: 4 },
    // Its layout-4 page (964:73127 · 971:10835 · 977:14267), bound, every seat
    // the same at all three widths — Editorial's row 3 in shape. The header
    // (964:73128 · 971:10836 · 977:14268), the bio's Section (964:73129 ·
    // 971:10837 · 977:14269), the gallery's wrapper (964:73173 · 971:10859 ·
    // 977:14537) and the repertoire's Section (964:73215 · 971:10895 ·
    // 977:14574) stand on 3 (pink), the media's band (964:73158 · 971:10845 ·
    // 977:14400) on 2 (lime) and the testimonials (964:73244 · 971:10923 ·
    // 977:14603) on 4 (blue). The footer's instances state no scheme, so it
    // keeps row 0's 3.
    3: { header: 3, bio: 3, media: 2, gallery: 3, repertoire: 3, testimonials: 4 },
  },
  // Lattice's layout-1 page (1:306 · 1:8953 · 1:9934), read off each section's
  // `explicitVariableModes` in the file, the same at all three widths: the
  // bio and the map state Scheme 1 (the theme's own, so no entry); the gallery
  // and the calendar Scheme 2 (#F2F2F2); the testimonials Scheme 5 (orange);
  // and the six dark sections state none, so they resolve the page's Scheme 8
  // (579:2, #111111), as the header's `resolvedVariableModes` shows. `video`
  // has no frame; it is seated on 8 beside the media it follows. Layouts 3 and 4
  // are placeholders (plans/lattice/layout-1.md, *Open questions* 2), so they take
  // row 0's seats: the dark and light bands then fall where the page's do, and a
  // header card's whole-page write reads as one page.
  // Layout 2 (208:4346 · 208:9434 · 208:13368, plans/lattice/layout-2.md, session 0) carries no mode on any block, and its fills bind other
  // schemes' names by value, so each seat is the block's own colour, and where two schemes share a ground the one whose tokens hold the colours
  // of the nodes inside: the header teal 4, not 6 (its availability line is 4's `stroke2`, #262626), the gallery orange 5, not 7 (its tag is 5's
  // `box1`), the map 7, not 5 (its square badges are 7's `box1`), the 1440 media 9, not 1 (bound by name). The testimonials (4 or 6), pricing
  // and the form (5 or 7) hold no colour that tells: they follow the header's and the gallery's. Two sections change ground with the width: the media is
  // grey at 1440 and near-black (its narrow heads state Scheme 8, the page's one mode) over a pale list its own tree paints, and the footer is 8 at 768 alone
  // (call 7, user call, 2026-12-23). The video keeps 8, since a video on a layout-1 page folds onto design 1 and reads this row.
  Lattice: {
    0: { header: 8, media: 8, video: 8, repertoire: 8, pricing: 8, form: 8, footer: 8, gallery: 2, calendar: 2, testimonials: 5 },
    1: { header: 4, bio: 2, media: [9, 8, 8], video: 8, repertoire: 3, gallery: 5, pricing: 5, calendar: 3, map: 7, form: 5, testimonials: 4, footer: [3, 8, 3] },
    2: { header: 8, media: 8, video: 8, repertoire: 8, pricing: 8, form: 8, footer: 8, gallery: 2, calendar: 2, testimonials: 5 },
    3: { header: 8, media: 8, video: 8, repertoire: 8, pricing: 8, form: 8, footer: 8, gallery: 2, calendar: 2, testimonials: 5 },
  },
  // Paperback's layout-1 page (1:2316 · 1:10903 · 1:12137), read off each section's
  // `explicitVariableModes` through the file's "2 · Scheme" collection, the same at all three
  // widths: the header, the gallery and the testimonials state Scheme 1 (the theme's own, so no
  // entry: pale yellow), the map and the footer Scheme 3 (indigo), and the six others state
  // none, so they resolve the page's own Scheme 2 (white; the page frame's mode 187:7), each
  // with its card standing on it (media cyan, repertoire yellow, calendar blush, form indigo +
  // orange: the cards' colours are the scheme's box seats, or a nested node's). `video` has no
  // frame; it is seated beside the media it follows. Layout 4 of Paperback is a placeholder,
  // so it takes row 0's seats.
  // Layout 2 (208:63530 · 208:8360 · 208:12408, plans/paperback/layout-2.md, session 0) binds no mode
  // on any block, so each seat is the block's own fill, the same at all three widths: the header,
  // bio, video, gallery and calendar white (2), the media lilac (6), the repertoire, the map and the
  // form's band pink (5), pricing and the footer indigo (3), and the testimonials pale yellow (1, the
  // theme's own, so no entry). The video keeps 2 at every row: a video at layout 1 or 3 folds onto
  // design 1 (`videoDesign`) and reads this row.
  // Layout 3 (208:19778 · 208:5348 · 208:7305, plans/paperback/layout-3.md, session 0) binds no mode either, so again each seat is the
  // block's own fill, the same at all three widths: the header, bio, media and calendar lilac (6, the ground of the one wave field), the
  // repertoire and the footer indigo (3), the gallery and pricing pale yellow (1, no entry), the map and the testimonials white (2), and
  // the form ink (8) under its photograph. The page draws no video, and one added there folds onto design 3's row.
  Paperback: {
    0: { bio: 2, media: 2, video: 2, repertoire: 2, pricing: 2, calendar: 2, form: 2, map: 3, footer: 3 },
    1: { header: 2, bio: 2, media: 6, video: 2, repertoire: 5, gallery: 2, pricing: 3, calendar: 2, map: 5, form: 5, footer: 3 },
    2: { header: 6, bio: 6, media: 6, repertoire: 3, calendar: 6, map: 2, form: 8, testimonials: 2, footer: 3 },
    3: { bio: 2, media: 2, video: 2, repertoire: 2, pricing: 2, calendar: 2, form: 2, map: 3, footer: 3 },
  },
  // Headliner's layout-1 page (1:4478 · 1:15259 · 1:16314), read off each section's node through
  // `resolveForConsumer` and checked against its `fills`, the same at all three widths: the
  // gallery and the pricing stand on Scheme 1 (the theme's own, sand, so no entry), the bio, the
  // repertoire and the form on 2 (cream), the header, the media and the video (which has no frame
  // and stands beside the media) on 3 (maroon), the calendar on 4 (amber), the testimonials on 5
  // (orange), the map on 6 (teal) and the footer on 7 (ink). Layouts 3 and 4 are placeholders, so
  // rows 2 and 3 take row 0's seats, as Lattice's do.
  // Layout 2 (208:11468 · 208:18858 · 208:23840, plans/headliner/layout-2.md, session 0) carries no mode on any block, so each seat is
  // the block's own fill, read by hex (several bind another name: `sem/inactive/bg` for the amber, `Icon/Default/Default` for the ink), the
  // same at all three widths: the header, the gallery, the map and the testimonials amber (4), the bio cream (2), the media, the
  // repertoire, the calendar and the footer ink (7), the video maroon (3), pricing and the form orange (5). The video keeps the seat it
  // had, so a video on a layout-1 page, which folds onto design 1 (`videoDesign`) and reads this row, does not move. The footer's 7 is
  // read off its own design (`seatScheme`: a footer with two), and both of Headliner's are ink.
  Headliner: {
    0: { header: 3, media: 3, video: 3, bio: 2, repertoire: 2, form: 2, calendar: 4, testimonials: 5, map: 6, footer: 7 },
    1: { header: 4, bio: 2, media: 7, video: 3, repertoire: 7, gallery: 4, pricing: 5, calendar: 7, map: 4, form: 5, testimonials: 4, footer: 7 },
    2: { header: 3, media: 3, video: 3, bio: 2, repertoire: 2, form: 2, calendar: 4, testimonials: 5, map: 6, footer: 7 },
    3: { header: 3, media: 3, video: 3, bio: 2, repertoire: 2, form: 2, calendar: 4, testimonials: 5, map: 6, footer: 7 },
  },
  // Backline's layout-1 page (1:5541 · 1:17363 · 1:18697), the same at all three widths. Each
  // section's own fill is one grain image and the nodes carry no variable modes, so the seats are
  // read off the bands' rendered colour (session 0): the bio, the gallery, the pricing and the
  // form stand on Scheme 1 (paper, the theme's own, so no entry), the header, media, video (no
  // frame; beside the media), repertoire, calendar and footer on 2 (dark olive), the map on 3
  // (moss), the testimonials on 4 (mustard). Layouts 3 and 4 are placeholders, so rows 2 and 3 take row 0's seats, as Lattice's do.
  // Layout 2 (208:50595 · 208:49536 · 208:57764, plans/backline/layout-2.md, session 0) fills every band with a grain raster too and carries
  // no mode on any block, so each seat is the raster's own mean, the same at all three widths: the header, the repertoire and pricing khaki
  // (7), the bio and the form olive (2), the media, the gallery, the map and the footer dark olive (6), the video and the calendar pale (9) and
  // the testimonials cream (5). The narrow media's head and fan stand on olive over the dark list: the seat is the list's, whose foot the next
  // seam is coloured by, and the tree paints the olive. A video on a layout-1 page folds onto design 1 (`videoDesign`) and reads this row's
  // pale. The footer's 6 is read off its own design (`seatScheme`: a footer with two), so *Guest list* keeps the olive on any page.
  Backline: {
    0: { header: 2, media: 2, video: 2, repertoire: 2, calendar: 2, footer: 2, map: 3, testimonials: 4 },
    1: { header: 7, bio: 2, media: 6, video: 9, repertoire: 7, gallery: 6, pricing: 7, calendar: 9, map: 6, form: 2, testimonials: 5, footer: 6 },
    2: { header: 2, media: 2, video: 2, repertoire: 2, calendar: 2, footer: 2, map: 3, testimonials: 4 },
    3: { header: 2, media: 2, video: 2, repertoire: 2, calendar: 2, footer: 2, map: 3, testimonials: 4 },
  },
  // Midcentury's layout-1 page (208:35712 · 208:39598 · 208:41715), read off each section's own bound fill: no section carries a
  // mode, the grounds bind `scheme/2/bg` (cream) and `scheme/8/bg` (navy; the narrow masters bind the navy through `sem/tag/4/bg`
  // and `sem/tag/6/bg`, which resolve the same). The theme's own Scheme 1 (#ECE0CC) is no section's ground, so every category is
  // seated, the video (no frame) on the page's cream. The same at all three widths; rows 2 and 3 copy row 0 (the placeholders).
  // Layout 2 (208:22858 · 208:3419 · 208:6449, plans/midcentury/layout-2.md, session 0) carries no mode on any block either, so each
  // seat is the block's own bound fill, the same at all three widths: the header sand (`scheme/9/bg`; Scheme 9 is Scheme 1 key for
  // key, and the header's inks bind `scheme/2/text2`, `scheme/1/text3` and Scheme 5's, which both hold), the bio clay (4, showing as
  // the hairlines round its cells), the media, the repertoire and the testimonials cream (2), the gallery rust (5), pricing, the form
  // and the footer navy (8), the calendar brown (6) and the map pale blue (7). The footer's `8` is read off its own design, not the
  // page's (`seatScheme`: a footer with two designs), so *Guest list* keeps row 0's cream on any page. The video is clay (4,
  // `scheme/4/bg`; section 4, user call, 2026-12-17: the clay tree everywhere). A video at layout 1 folds onto design 1 (`videoDesign`)
  // and reads this row, and Add section gives a video `arch` 1 on any page, so every design-1 video is `MidcenturyVideo2` on clay, on
  // a layout-1 page too: Paperback's answer, one tree and one seat. Rows 0 and 2 are never read for it (designs 0 and 2 are holes).
  Midcentury: {
    0: { header: 2, bio: 2, media: 2, video: 2, gallery: 2, repertoire: 2, pricing: 2, calendar: 2, form: 2, footer: 2, map: 8, testimonials: 8 },
    1: { header: 9, bio: 4, media: 2, video: 4, repertoire: 2, gallery: 5, pricing: 8, calendar: 6, map: 7, form: 8, testimonials: 2, footer: 8 },
    2: { header: 2, bio: 2, media: 2, video: 2, gallery: 2, repertoire: 2, pricing: 2, calendar: 2, form: 2, footer: 2, map: 8, testimonials: 8 },
    3: { header: 2, bio: 2, media: 2, video: 2, gallery: 2, repertoire: 2, pricing: 2, calendar: 2, form: 2, footer: 2, map: 8, testimonials: 8 },
  },
}

/* ------------------------------------------------------------------ *
 * §4.3 CATS — 11 section categories.
 * `n` is how many layout choices are offered to the user. Layouts are
 * always shown as "{name} layout {i+1}"; the internal identifiers in
 * the comments are never surfaced in the UI.
 *
 * A category has two words. `name` is the editor's — the sidebar, the
 * toasts, the layout names, the footer rows' target select — and `nav`
 * is the visitor's: what the published header's nav calls the section
 * (JP-033), and what FOOTER_LINKS seeds its rows from. Eight of the nine
 * are the words every frame's nav and footer draw; the calendar's is
 * ours, because no frame's nav lists it (§4.3a). The header and the
 * footer are never linked to, so they have none.
 * ------------------------------------------------------------------ */

export const CATS = [
  { id: 'header', name: 'Header', n: 6 },   // header count is theme-dependent — see headerVariants()
  { id: 'bio', name: 'Bio', nav: 'About', n: 4 },
  { id: 'media', name: 'Media Player', nav: 'Top Tracks', n: 4 },
  // Layout-bound (plans/video.md, call 1): only the layout-2 and layout-4 Figma
  // pages draw a video, so the picker offers those two (`layoutChoices`), and
  // `noNav` keeps it out of the header's links, which the frames draw the same
  // with or without it (call 5). `n` is the design count: indices 0 and 2 are
  // the holes layouts 1 and 3 leave.
  { id: 'video', name: 'Video', n: 4, noNav: true },
  { id: 'pricing', name: 'Pricing', nav: 'Pricing', n: 4 },
  { id: 'repertoire', name: 'Repertoire', nav: 'Repertoire', n: 4 },
  { id: 'gallery', name: 'Gallery', nav: 'Media', n: 4 },
  { id: 'calendar', name: 'Booking Calendar', nav: 'Availability', n: 4 },
  { id: 'map', name: 'Events Map', nav: 'Shows/Coverage', n: 4 },
  { id: 'testimonials', name: 'Testimonials', nav: 'Reviews', n: 4 },
  { id: 'form', name: 'Enquiry Form', nav: 'Enquiries', n: 4 },
  { id: 'footer', name: 'Footer', n: 1 },
]

// The keyboard focus ring on a repertoire search or enquiry box is the box's own ink (index.css). Where that measures
// under 3 : 1 on the card around it, the ring takes this colour instead: template, section, then design (0-based).
export const FOCUS_RING = {
  Retro: { form: { 0: '#141414', 1: '#141414' } },
  Pop: { repertoire: { 0: '#FFFFFF' } },
  Paperback: { form: { 1: '#0B0B0B', 2: '#0B0B0B' } },
  Headliner: { repertoire: { 1: '#EEE3D1' }, form: { 1: '#020202', 3: '#1E1E1E' } },
  Backline: { form: { 1: '#23240F', 3: '#23240F' } },
  Lattice: { repertoire: { 1: '#F2F2F2' } },
}

export const catById = (id) => CATS.find((c) => c.id === id)
export const catName = (id) => catById(id)?.name ?? id
export const navLabel = (id) => catById(id)?.nav ?? catName(id)
// The same word where a template's frames use another one: Headliner (JP-212, user call, 2026-12-01), Lattice
// (JP-249), Backline (JP-193, QA round 4, 2026-12-04) and Paperback (JP-230, QA round 2, 2026-12-04) call the map `Shows`,
// where the shared word is `Shows/Coverage`.
// On every page of those four, whatever the header's layout, so a menu and the footer under it say one word. The footer's seeded links read it (`footerLinksSeed`),
// and so do the header's links, in the bar and in the open menu (`vm.navLinks`).
export const themedNavLabel = (themeName, id) => (
  (themeName === 'Headliner' || themeName === 'Lattice' || themeName === 'Backline' || themeName === 'Paperback' || themeName === 'Midcentury') && id === 'map' ? 'Shows' : navLabel(id))

/* ------------------------------------------------------------------ *
 * §4.3a Nav targets.
 *
 * A published page's nav links scroll to the section they name, so a
 * link needs a section id as well as a label. `navSections` carries
 * `{ cat, label }` and a section id *is* its category: addSection()
 * refuses a category the page already has, so `cat` is unique per page
 * and reads honestly in a fragment — `#repertoire`, `#calendar`.
 *
 * The label is the **visitor's** word, `navLabel()`, never `catName()`
 * (JP-033: the nav used to print the sidebar's "Events Map" and "Enquiry
 * Form" on the published page). The list still follows the page's order
 * and presence; only the words are fixed. The frames' navs draw eight
 * and the seeded page gives nine: the calendar is on the page and in no
 * frame's nav, and a section the visitor cannot reach from the nav is
 * the worse defect, so it is listed as "Availability" — its own default
 * heading — and the ninth link is a named diff from the frames.
 * `navSectionsOf()` is the one builder, so the editor, the published
 * tab, the picker's previews and the harness cannot drift apart.
 *
 * The header's other two controls point at a section too, and so does
 * the fixed Music / Gigs / About triple, which names no category at
 * all (the words layouts 2 and 3 draw in every designed frame — JP-033;
 * Book went because its pill already stands beside the links). Each is
 * a preference list resolved against the page: the first candidate
 * actually on it wins. A pill whose every candidate is missing
 * keeps its place in the design and simply does not link. A *label* with
 * nothing to point at — a Minimal nav word, a footer row — is kept on the
 * canvas and left off the published page, where it would be a dead word.
 * ------------------------------------------------------------------ */

export const NAV_MINIMAL = [
  ['Music', ['media', 'repertoire']],
  ['Gigs', ['map', 'calendar']],
  ['About', ['bio']],
]

export const CTA_TARGETS = {
  book: ['form', 'calendar', 'pricing'],
  listen: ['media'],
}

// Category ids in page order → `navSections`. Ids, because its callers hold
// three shapes: section objects, pageOrder()'s ids and EXAMPLE_PAGE's tuples.
export const navSectionsOf = (cats) => cats
  .filter((cat) => cat !== 'header' && cat !== 'footer' && !catById(cat)?.noNav)
  .map((cat) => ({ cat, label: navLabel(cat) }))

export const firstPresent = (prefs, navSections) =>
  prefs.find((cat) => navSections.some((n) => n.cat === cat))

export const minimalNav = (navSections) =>
  NAV_MINIMAL.map(([label, prefs]) => ({ label, to: firstPresent(prefs, navSections) }))

// The header's navigation mode when the artist has not chosen one: Minimal at layouts 2 and 3, whose frames draw Music / Gigs /
// About (JP-039, user call, 2026-09-23; Pop's own frames draw it too), and *Follow my sections* everywhere else. The header-nav
// ticket made it 'sections' everywhere (2026-11-11); the desktop bar's return brought Minimal back, now on all ten templates
// (plans/sticky-nav.md, phase 2). `d` is the design index, `arch % designCount`. It sets what a bar that draws links prints
// (`vm.barLinks`) and what the panel's *Menu style* select shows; the menu button's list follows a *stored* value alone
// (`vm.navLinks`). A stored value always wins.
// Paperback's layout 2 is the exception: its frame's bar is one link a section (plans/paperback/layout-2.md, section call 1, user call,
// 2026-12-14), so *Follow my sections* is its default there, and Minimal stays pickable. Midcentury's layout 2 is the second
// (plans/midcentury/layout-2.md, call 4, user call, 2026-12-16): the frame's bar prints section links, one a section. Headliner's is the
// third (plans/headliner/layout-2.md, call 4, user call, 2026-12-18), on the same grounds, and Backline's the fourth
// (plans/backline/layout-2.md, call 4, user call, 2026-12-22). Lattice's is the fifth (plans/lattice/layout-2.md, call 4, user call, 2026-12-23).
export const navModeDefault = (themeName, d) => (
  (themeName === 'Lattice' || themeName === 'Paperback' || themeName === 'Midcentury' || themeName === 'Headliner' || themeName === 'Backline') && d === 1 ? 'sections'
    // Paperback's layout-3 capsule draws one link a section too (plans/paperback/layout-3.md, call 5).
    : themeName === 'Paperback' && d === 2 ? 'sections' : d === 1 || d === 2 ? 'minimal' : 'sections')

// Bebas Neue's advance widths in em, capitals only — Lime's label face, which
// sets every nav label in caps — read off the loaded face with canvas
// measureText. Summed a character at a time they land within 1% of each
// measured label, and over rather than under, because the face all but lacks
// kerning. Lime's header nav sizes its one row of links from this
// (EncoreSection's NavBar), since EncoreSection has no effect to measure with.
const BEBAS_EM = {
  A: 0.401, B: 0.404, C: 0.383, D: 0.406, E: 0.363, F: 0.344, G: 0.391, H: 0.42, I: 0.192,
  J: 0.265, K: 0.414, L: 0.344, M: 0.538, N: 0.427, O: 0.4, P: 0.386, Q: 0.4, R: 0.403,
  S: 0.372, T: 0.364, U: 0.402, V: 0.382, W: 0.557, X: 0.406, Y: 0.394, Z: 0.362,
  ' ': 0.16, '&': 0.417, '·': 0.188, '/': 0.389, '-': 0.27, "'": 0.188, '.': 0.188,
  ',': 0.188, '!': 0.21, '?': 0.363, ':': 0.188, '(': 0.276, ')': 0.276, '+': 0.4,
}

// A label's width in ems of Bebas Neue; digits and anything unlisted take 0.4,
// the digits' own advance.
export const bebasEms = (text) =>
  [...String(text).toUpperCase()].reduce((w, ch) => w + (BEBAS_EM[ch] ?? 0.4), 0)

// Anton's, read the same way — Retro's label face, also set in caps. Retro's
// labels carry `labelStyle`'s 0.02em tracking, which CSS spends after every
// character, so it is folded into each advance here. Sums land within 1% of the
// measured label, and over. Only the tablet header's fit gate reads it
// (`vm.navFits`, JP-039).
const ANTON_EM = {
  A: 0.485, B: 0.479, C: 0.474, D: 0.493, E: 0.412, F: 0.399, G: 0.485, H: 0.499, I: 0.227,
  J: 0.466, K: 0.472, L: 0.397, M: 0.746, N: 0.498, O: 0.486, P: 0.472, Q: 0.494, R: 0.477,
  S: 0.461, T: 0.396, U: 0.474, V: 0.469, W: 0.712, X: 0.484, Y: 0.446, Z: 0.41,
  1: 0.331, ' ': 0.234, '&': 0.52, '·': 0.234, '/': 0.405, '-': 0.311, "'": 0.214, '.': 0.229,
  ',': 0.236, '!': 0.229, '?': 0.492, ':': 0.242, '(': 0.291, ')': 0.291, '+': 0.355,
}

// A label's width in ems of tracked Anton; the other digits and anything
// unlisted take 0.494, the digits' own advance. `track` is the tracking in
// ems: Retro's 0.02 by default, and 0 for Grunge, whose mode states none.
export const antonEms = (text, track = 0.02) =>
  [...String(text).toUpperCase()].reduce((w, ch) => w + (ANTON_EM[ch] ?? 0.494) + track, 0)

// The classic five's desktop bar at header layouts 1 and 4: mark, name, every link and Book Now, on one row (plans/sticky-nav.md,
// phase 1). Canvas px. The links never wrap. They give way in this order, in CSS against the room there is (`gap` and `size`
// below, `cqi` of the links' own box): tighter gaps, then smaller type. Then the name shrinks, or takes two lines inside the
// pill's height (JP-091's fit, which `EncoreSection`'s Wordmark reads from `fit`). What CSS cannot decide is decided here, against
// the page's width: `fit.cut`, where even two lines at the floor do not fit and the name ends with `…`; and `inline`, false where
// not even four letters of it have room beside the links, so the bar is the menu button and Book Now instead.
// `face` is the label face's width table in ems, `faceK` folded in; it measures the links, the name and the pill's label, which
// all stand in that face. A letter no table holds (Cyrillic, say: another face draws it, and wider) counts 0.86, the figure
// Headliner's own fit takes, so such a name does not run onto a third line.
const NAV_BAR_GAP_MIN = 14.76   // the tightest the links stand: the newer four's 18 frame px
const BEYOND_LATIN = /(?![\u0000-\u024F\u2000-\u206F])\p{L}/gu
const barRun = (face) => (text) => {
  // A `…` (a clamped name ends in one) is wider than the tables' fallback advance: it counts as its three dots.
  const plain = String(text).normalize('NFD').replace(/\p{M}/gu, '').replace(/\u2026/g, '...')
  return face(plain.replace(BEYOND_LATIN, '')) + (plain.match(BEYOND_LATIN)?.length ?? 0) * 0.86
}
export function classicNavFit(args) {
  if (OWN_BAR[args.theme]) return ownDeskFit(args)
  const { theme, design, pageW, face, name, links, cta, labelLg, labelMd, labelSm, list } = args
  const run = barRun(face)
  const first = design === 0
  const retro = theme === 'Retro'
  const grunge = theme === 'Grunge'
  const ed = theme === 'Editorial'
  const pop = theme === 'Pop'
  // Link type: the frames' token for each bar, and the floor it shrinks to (nominal px, so Grunge's 16 renders 12).
  const max = parseFloat(retro ? labelMd : pop || (ed && first) ? labelSm : grunge && !first || ed ? labelMd : list)
  const floor = grunge ? 16 : pop ? 11 : 12
  // The frames' 23 between links at 1440: an em of the type where the capsule spaces them in ems, else fixed. Retro's is 18.
  const gap = retro ? 18 : !first && (grunge || ed) ? 18.86 : max * 23 / (ed || pop ? 16 : 24)
  const nameSize = retro ? parseFloat(labelMd) : !first ? parseFloat(labelLg) : pop ? parseFloat(list) : grunge ? 29.5 : ed ? 26.2 : parseFloat(labelLg)
  const glyph = retro ? 24 : ed && first ? 36.84 : 29.5
  // Everything on the row that is not type. Retro: mark and its 10, the 16 before its rule, the halves' 24, 18 before the pill,
  // the pill's padding, gap and asterisk. The rest: mark and its 11, the halves' 24.6, 19 before the pill, and BookPill's own 82 × 0.82.
  const fixed = retro ? glyph + 10 + 16 + 24 + 18 + 56 : glyph + 11 + 24.6 + 19 + 82 * 0.82
  const pill = run(cta) * (retro ? (first ? 16 : 16.4) : parseFloat(list))
  const n = links.length
  const labels = links.reduce((w, l) => w + run(l), 0) * 1.01
  const least = n ? labels * floor + NAV_BAR_GAP_MIN * (n - 1) : 0
  const taken = fixed + pill + least
  // The bar's content box: the page less the frames' gutters and the capsule's padding. The editor's canvas is under 1180 in a
  // window under about 1540; every other desktop render lays out at 1180.
  const content = Math.min(pageW || 1180, 1180) - 2 * (first ? 46 : 45.92) - (retro ? 0 : 24.6)
  const room = content - taken
  const words = String(name).split(/\s+/).filter(Boolean)
  const one = run(name) * 1.01
  const two = (words.length < 2 ? run(name) : Math.min(...words.slice(1).map((_, i) =>
    Math.max(run(words.slice(0, i + 1).join(' ')), run(words.slice(i + 1).join(' ')))))) * 1.01
  const stem = run([...String(name)].slice(0, 4).join('')) + 1   // four letters and the `…`
  const px = (v) => `${+v.toFixed(2)}px`
  return {
    inline: room >= Math.min(one, stem) * floor,
    glyph, nameSize: px(nameSize),
    gap: n > 1 ? `clamp(${px(NAV_BAR_GAP_MIN)}, calc((100cqi - ${px(labels * max)}) / ${n - 1}), ${px(gap)})` : '0px',
    size: n ? `clamp(${floor}px, calc((100cqi - ${px(NAV_BAR_GAP_MIN * (n - 1))}) / ${+labels.toFixed(3)}), ${px(max)})` : `${max}px`,
    fit: {
      cut: two * floor > room, room: `(100cqi - ${px(taken)})`, one: +one.toFixed(3), two: +two.toFixed(3),
      cap: retro ? '15.2px' : pop ? '18.45px' : '20.1px', floor: `${floor}px`,
    },
    // Retro's rule after the name takes what the row leaves over, up to the frame's 123.
    rule: retro ? `clamp(0px, calc(100cqi - ${px(fixed + pill + one * nameSize + (n ? labels * max + gap * (n - 1) : 0))}), 123px)` : null,
  }
}

// The desktop bar of header layouts 2 and 3, classic five (plans/sticky-nav.md, phase 2): the links in a capsule, the name
// centred, then Listen and Book Now. The same order of giving way as `classicNavFit`: the links shrink from the frames' size
// (their gaps are already the frames' tightest), then the name shrinks or takes two lines inside the pill's height, then two
// lines ending in `…`, then `inline: false`, which is the menu button and Book Now. CSS does the first two against the row
// (`100cqi`); the last two are decided here against the page's width. `margin` is what the page keeps from the row at each
// layout (its padding, and the narrower nav box Grunge, Editorial and Pop draw at layout 2), `box` the fixed widths: the
// capsule's padding, the row's gaps, the gap beside Listen, and the pill less its label.
const CENTRED_BAR = {
  Retro: { margin: [91.81, 85.03], capsule: [32, 31.52], gaps: [52, 52.48], listenGap: [10, 9.84], pill: [48.5, 48.5] },
  Lime: { margin: [91.81, 85.25] },
  Grunge: { margin: [216.44, 85.25] },
  Editorial: { margin: [216.44, 85.25] },
  Pop: { margin: [150.84, 85.25] },
}
const CENTRED_BOX = { capsule: [29.52, 29.52], gaps: [26.24, 26.24], listenGap: [9.84, 9.84], pill: [47.82, 47.82] }
export function centredNavFit(args) {
  if (OWN_BAR[args.theme]) return ownCentredFit(args)
  const { theme, design, pageW, face, name, links, listen, cta, labelLg, labelMd, labelSm } = args
  const run = barRun(face)
  const l = design - 1             // 0 for layout 2, 1 for layout 3
  const retro = theme === 'Retro'
  const box = { ...CENTRED_BOX, ...CENTRED_BAR[theme] }
  // Retro draws each layout at its frame's own numbers, not the theme's tokens: 13 and 20 at layout 2, 13.12 and 19.68 at 3.
  const small = retro ? [13, 13.12][l] : parseFloat(labelSm)
  const max = theme === 'Grunge' && l === 1 ? parseFloat(labelMd) : small
  const floor = 12
  const nameSize = retro ? [20, 19.68][l] : parseFloat(labelLg)
  const ctaSize = retro && l === 0 ? parseFloat(labelMd) : small
  // Lime's capsule gaps its links in ems of their type; the others a fixed 18 frame px (Retro's layout 2, 15 as drawn).
  const em = theme === 'Lime' ? 23 / 24 : 0
  const gap = em ? 0 : retro && l === 0 ? 15 : 14.76
  const n = links.length
  const ems = links.reduce((w, label) => w + run(label), 0) * 1.01 + Math.max(0, n - 1) * em
  const gapsW = Math.max(0, n - 1) * gap
  const capsule = n ? box.capsule[l] + gapsW : 0
  const word = String(listen).trim()
  // Everything on the row but the links' type and the name.
  const rest = capsule + box.gaps[l] + box.pill[l] + run(cta) * ctaSize + (word ? box.listenGap[l] + run(word) * small : 0)
  const taken = rest + (n ? ems * floor : 0)
  const room = Math.min(pageW || 1180, 1180) - box.margin[l] - taken
  const words = String(name).split(/\s+/).filter(Boolean)
  const one = run(name) * 1.01
  const two = (words.length < 2 ? run(name) : Math.min(...words.slice(1).map((_, i) =>
    Math.max(run(words.slice(0, i + 1).join(' ')), run(words.slice(i + 1).join(' ')))))) * 1.01
  const stem = run([...String(name)].slice(0, 4).join('')) + 1   // four letters and the `…`
  const least = Math.min(one, stem) * floor
  const px = (v) => `${+v.toFixed(2)}px`
  const size = n ? `clamp(${floor}px, calc((100cqi - ${px(rest + one * nameSize)}) / ${+ems.toFixed(3)}), ${px(max)})` : px(max)
  return {
    inline: room >= least,
    nameSize: px(nameSize),
    size, gap: em ? `${+em.toFixed(4)}em` : px(gap),
    // The links' cell is never narrower than their one row (the name slides off centre first), nor wider than the row can spare.
    cell: n ? `min(calc(${+ems.toFixed(3)} * ${size} + ${px(capsule)}), calc(100cqi - ${px(rest - capsule + least)}))` : '0px',
    listen: !!word,
    fit: {
      cut: two * floor > room, room: `(100cqi - ${px(taken)})`, one: +one.toFixed(3), two: +two.toFixed(3),
      cap: '13px', floor: `${floor}px`,
    },
  }
}

// TT2020 Base's width in ems (Backline's display and typewriter body): MONOSPACED, 0.547 em an advance, and the frames
// track it -0.045 em at every size, so a run of n characters is n x 0.502 em (no table: the face has one advance).
export const TT2020_ADVANCE = 0.547
export const ttEms = (text, track = -0.045) => [...String(text)].length * (TT2020_ADVANCE + track)

// Archivo Backline's capitals in em (`WEIGHT=700 node scripts/ems-table.mjs 'Archivo Backline'`), untracked. No kerning table:
// the capitals' pairs are nearly all negative, so a sum without them lands over a measured label (the safe side for a fit).
// "ABOUT" tracked 0.06 em sums to 43.85 at 14 px, where the frame's is 43.86.
const ARCHIVO_BL_EM = {
  0: 0.476, 1: 0.437, 2: 0.474, 3: 0.476, 4: 0.467, 5: 0.479, 6: 0.476, 7: 0.446, 8: 0.469, 9: 0.476,
  A: 0.562, B: 0.557, C: 0.579, D: 0.581, E: 0.527, F: 0.469, G: 0.619, H: 0.586, I: 0.254, J: 0.474, K: 0.574, L: 0.463,
  M: 0.731, N: 0.588, O: 0.623, P: 0.538, Q: 0.623, R: 0.572, S: 0.524, T: 0.512, U: 0.578, V: 0.54, W: 0.78, X: 0.556,
  Y: 0.554, Z: 0.523, ' ': 0.147, '!': 0.269, '"': 0.381, '#': 0.512, '&': 0.598, "'": 0.211, '(': 0.354, ')': 0.354,
  '+': 0.545, ',': 0.24, '-': 0.272, '.': 0.24, '/': 0.278, ':': 0.26, '?': 0.472, '·': 0.252, '–': 0.375, '—': 0.75,
  '‘': 0.223, '’': 0.223, '“': 0.386, '”': 0.386,
}
// An accented capital takes its base letter's advance; anything else unlisted takes the widest, W's.
export const archivoBlEms = (text, track = 0.06) =>
  [...String(text).toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '')]
    .reduce((w, ch) => w + (ARCHIVO_BL_EM[ch] ?? 0.78) + track, 0)

// Backline's layout-1 header bar: the name's wordmark, the artist's links inline at desktop, and Book Now (with the menu button
// right of it wherever the links are not inline) (QA round 3, JP-193 · JP-194, user call, 2026-11-30; frames 1:5549 · 1:17371 ·
// 1:18704). `EncoreSection` has no effect to measure with, so the fit is arithmetic, here, in **frame** px (the stage sets them in
// cqw, so one sum holds at every canvas and window width). The wordmark is TT2020, monospaced, so its width is exact: a cell a
// character and one for the drawn dot. The links and the pill's label are summed off the table above, 1% over.
const BL_NAV = {
  desktop: { W: 1440 - 2 * 48.96, mark: 30, floor: 18 },
  tablet: { W: 768 - 2 * 26.11, mark: 27, floor: 16 },
  mobile: { W: 390 - 2 * 24, mark: 25, floor: 16 },
}
const BL_NAV_BOX = {
  link: 14,           // the links' and the pill label's type
  gap: 32, gapMin: 18,     // text to text between links: the frame's, and as tight as they go
  clear: 32, clearMin: 24, // from the links to the wordmark and to the pill
  pill: 2 * 19.84 + 2,     // the pill less its label: its padding and 1 px border
  burger: 46, burgerGap: 15.44, // the menu button's box, and what the 768 frame leaves between it and the pill
  markClear: 16,           // the least between the wordmark and the pill where no links stand between them
  stem: 4,                 // the fewest characters a cut name keeps before its …
}
// → { inline, links, centre, gap, pillGap, mark: { size, text, cut } }. `inline`: no menu button (the links, if the page has any, stand in
// the bar). In order: the frame's spacing; tighter gaps; a smaller wordmark; then no inline links and the menu button. Without
// links in the bar the name keeps its size while it fits, shrinks to the floor, then ends with `…` (and its dot goes). A pill label
// so long that even a four-letter stem would not fit at the floor takes the stem under the floor: the name yields, never the pill.
export function backlineNavFit({ dev, name, links, cta }) {
  const F = BL_NAV[dev]
  const B = BL_NAV_BOX
  const cell = TT2020_ADVANCE - 0.045
  const chars = [...String(name)]
  const cells = chars.length + 1
  const full = cells * cell * F.mark
  const est = (t) => archivoBlEms(t) * B.link * 1.01
  const pill = est(cta) + B.pill
  const whole = (size) => ({ size: +size.toFixed(3), text: String(name), cut: false })
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + est(l), 0)
    const gaps = links.length - 1
    // what the wordmark may take at a spacing `t` of the way from the frame's (0) to the tightest (1)
    const at = (t) => {
      const gap = B.gap - t * (B.gap - B.gapMin)
      const clear = B.clear - t * (B.clear - B.clearMin)
      const wide = text + gap * gaps
      return { gap, clear, wide, room: F.W - pill - 2 * clear - wide }
    }
    const loose = at(0)
    const tight = at(1)
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    const size = Math.min(F.mark, fit.room / (cells * cell))
    if (size >= F.floor - 1e-9) {
      // centred on the page where both sides leave the room, else in the space between the wordmark and the pill
      const side = (F.W - fit.wide) / 2
      const centre = side >= Math.max(cells * cell * size, pill) + fit.clear
      return { inline: true, links: true, centre, gap: +fit.gap.toFixed(3), pillGap: B.burgerGap, mark: whole(size) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const room = Math.max(0, F.W - pill - B.markClear - (inline ? 0 : B.burger + B.burgerGap))
  const bar = { inline, links: false, centre: false, gap: 0, pillGap: B.burgerGap }
  if (cells * cell * F.floor <= room) return { ...bar, mark: whole(Math.min(F.mark, room / (cells * cell))) }
  let keep = Math.max(B.stem, Math.floor(room / (cell * F.floor) + 1e-9) - 1)
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < B.stem) keep += 1
  // a name no longer than the stem is never cut: it takes the size that fits it
  if (keep >= chars.length) return { ...bar, mark: whole(room / (cells * cell)) }
  const text = `${chars.slice(0, keep).join('').trimEnd()}…`
  return { ...bar, mark: { size: +Math.min(F.floor, room / ((keep + 1) * cell)).toFixed(3), text, cut: true } }
}

// Headliner's layout-1 header bar: a red square holding the name's initials, the name beside it, the artist's links inline at
// desktop, and Book Now (with the menu button right of it wherever the links are not inline) (JP-200 · JP-201, user calls,
// 2026-12-01; frames 1:4482 · 1:15263 · 1:16318). `backlineNavFit`'s shape and order, in **frame** px, so one sum holds at every
// canvas and window width. The 390 frame draws no Book Now; the phone keeps it (the hero's only booking button), so there the
// pill stands closer to the button (4 where 768 has 15.67; the button holds 13 clear round its bars) and the seeded name keeps
// the frame's 22.
const HL_NAV = {
  desktop: { W: 1440 - 2 * 48.96, mark: 24, floor: 18, pillGap: 15.67, markClear: 16 },
  tablet: { W: 768 - 2 * 26.11, mark: 24, floor: 16, pillGap: 15.67, markClear: 16 },
  mobile: { W: 390 - 2 * 24, mark: 22, floor: 16, pillGap: 4, markClear: 10 },
}
const HL_NAV_BOX = {
  link: 16,                  // the links' type
  gap: 26, gapMin: 18,       // text to text between links: the frame's, and as tight as they go
  clear: 32, clearMin: 24,   // from the links to the name and to the pill
  logo: 50,                  // the square (40) and the gap beside it; neither shrinks
  burger: 46,                // the menu button's box
  stem: 4,                   // the fewest characters a cut name keeps before its …
}
const HL_PILL = { pad: 18, gap: 14, size: 16 }  // Book Now's side padding, the gap before its arrow, its type: the frame's
const HL_PILL_TIGHT = { pad: 12, gap: 8 }       // …and as tight as its box goes where the name needs the room
const HL_PILL_FIXED = 16 + 2                    // its arrow and its 1px border
// A run's width in Anton's ems. `antonEms` reads the capitals to 0.1 % but three things short, which a cut name cannot afford:
// the `…` (0.708 measured), an accented capital (its base letter's here) and Cyrillic (about 0.86 at its widest).
const antonRunEms = (text, track) => [...String(text).toUpperCase().normalize('NFD').replace(/\p{M}/gu, '')]
  .reduce((w, ch) => w + (ch === '…' ? 0.708 : ANTON_EM[ch] ?? (/\p{Script=Cyrillic}/u.test(ch) ? 0.86 : 0.494)) + track, 0)
// Headliner's footer sets its links and Social names in three fixed columns (JP-210), so one link size is fitted to the widest word
// in any of them. A word ends at a space or after a `/`, where the label may also break (`Shows/` over `Coverage`).
export const headlinerFootEms = (labels) => Math.max(0, ...labels
  .flatMap((l) => String(l).replace(/\//g, '/ ').split(/\s+/)).map((w) => antonRunEms(w, 0.02) * 1.01))
// → { inline, links, gap, pillGap, pill: { pad, gap, size }, mark: { size, text, cut } }. `inline`: no menu button (the links, if
// the page has any, stand in the bar, centred between the name and the pill as the frame stands them). At desktop, in order: the
// frame's spacing; tighter gaps; a smaller name; then no inline links and the menu button. Without links in the bar the name
// keeps its size while it fits and shrinks to its floor; then Book Now's box tightens; then the name ends with `…`; and where
// even four letters have no room (a very long button label at 390), the pill's label sets smaller, never the name.
export function headlinerNavFit({ dev, name, links, cta, logo = true }) {
  const F = HL_NAV[dev]
  const B = HL_NAV_BOX
  const est = (t, track) => antonRunEms(t, track) * 1.01
  const logoW = logo ? B.logo : 0
  const chars = [...String(name)]
  const nameEms = est(name, -0.005)
  const markW = (size) => logoW + nameEms * size
  const sized = (room) => ({ size: +Math.min(F.mark, (room - logoW) / nameEms).toFixed(3), text: String(name), cut: false })
  const ctaEms = est(cta, 0.02)
  const pillW = (p) => 2 * p.pad + p.gap + HL_PILL_FIXED + ctaEms * p.size
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + est(l, 0.02) * B.link, 0)
    // what the name may take at a spacing `t` of the way from the frame's (0) to the tightest (1)
    const at = (t) => {
      const gap = B.gap - t * (B.gap - B.gapMin)
      const clear = B.clear - t * (B.clear - B.clearMin)
      return { gap, room: F.W - pillW(HL_PILL) - 2 * clear - text - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = markW(F.mark)
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= markW(F.floor) - 1e-9) {
      return { inline: true, links: true, gap: +fit.gap.toFixed(3), pillGap: F.pillGap, pill: HL_PILL, mark: sized(fit.room) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const beside = (p) => F.W - pillW(p) - F.markClear - (inline ? 0 : B.burger + F.pillGap)
  const bar = { inline, links: false, gap: 0, pillGap: F.pillGap }
  const tight = { ...HL_PILL, ...HL_PILL_TIGHT }
  for (const pill of [HL_PILL, tight]) {
    if (markW(F.floor) <= beside(pill)) return { ...bar, pill, mark: sized(beside(pill)) }
  }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  let keep = B.stem
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < B.stem) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  // the least the name may take: its stem at the floor, or the whole of a name no longer than that
  const least = keep >= chars.length ? markW(F.floor) : logoW + est(stemmed(keep), -0.005) * F.floor
  const short = beside(tight) - least
  const pill = short >= 0 ? tight : { ...tight, size: +(tight.size + short / ctaEms).toFixed(3) }
  const room = Math.max(beside(tight), least)
  if (keep >= chars.length) return { ...bar, pill, mark: sized(Math.min(room, markW(F.floor))) }
  while (keep + 1 < chars.length && logoW + est(stemmed(keep + 1), -0.005) * F.floor <= room + 1e-9) keep += 1
  return { ...bar, pill, mark: { size: F.floor, text: stemmed(keep), cut: true } }
}

// Lattice's layout-1 header bar: the nine-dot mark, the name and a rule, the artist's links inline at desktop, and the bracketed
// Book Now (with the menu button right of it wherever the links are not inline) (JP-237 · JP-238, user call, 2026-12-03; frames
// 1:312 · 1:8959 · 1:9940). `headlinerNavFit`'s shape and order, in **frame** px. All of it is Azeret Mono 12 tracked 0.04em,
// which is monospaced, so the sum is a count: 0.65em an advance (`KAI MERCER` is 82.81 in the frames). The 390 frame draws no
// Book Now; the phone keeps it (user call), so there the pill stands 4 from the button's box and the rule gives up its width.
const LT_NAV = {
  desktop: { W: 1440 - 2 * 48.96, pillGap: 16.92, markClear: 16 },
  tablet: { W: 768 - 2 * 26.11, pillGap: 16.92, markClear: 16 },
  mobile: { W: 390 - 2 * 24, pillGap: 4, markClear: 10 },
}
const LT_NAV_BOX = {
  type: 12, floor: 10,       // the links', the pill's and the name's type, and the least the name sets
  gap: 24, gapMin: 16,       // text to text between links: the frame's, and as tight as they go
  clear: 32, clearMin: 24,   // from the links to the wordmark and to the pill
  mark: 30,                  // the nine-dot mark (18) and the gap beside it
  rule: 64, ruleGap: 12, ruleMin: 8, // the rule after the name takes what is left, up to the frame's 64; shorter than 8 it goes
  burger: 46,                // the menu button's box
  stem: 4,                   // the fewest characters a cut name keeps before its …
}
const LT_PILL = { pad: 22, gap: 12, size: 12 }  // Book Now's side padding, the gap before its arrow, its type: the frame's
const LT_PILL_TIGHT = { pad: 14, gap: 8 }       // …and as tight as its box goes where the name needs the room
// A run's width in ems of tracked Azeret Mono capitals. What the face lacks is drawn by a fallback: an ideograph at a full em,
// an emoji wider still; anything else is taken for one cell. A combining mark adds nothing.
const monoEms = (text) => [...String(text).toUpperCase()].reduce((w, ch) => w + (/\p{M}/u.test(ch) ? 0
  : (/\p{Emoji_Presentation}/u.test(ch) ? 1.3
    : /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303F\uFF00-\uFF60]/u.test(ch) ? 1 : 0.65) + 0.04), 0)
// → { inline, links, gap, pillGap, pill: { pad, gap, size }, mark: { size, text, cut, rule } }. `inline`: no menu button (the
// links, if the page has any, stand in the bar, centred between the wordmark and the pill as the frame stands them). At desktop,
// in order: the frame's spacing, the rule giving way first; tighter gaps; a smaller name; then no inline links and the menu
// button. Without links in the bar the name keeps its size while it fits and shrinks to its floor; then Book Now's box tightens;
// then the name ends with `…`; and where even four characters have no room (a long label in a wide script at 390), the pill's
// label sets smaller, never the name.
export function latticeNavFit({ dev, name, links, cta }) {
  const F = LT_NAV[dev]
  const B = LT_NAV_BOX
  const ems = monoEms(name) || 0.69
  const ctaEms = monoEms(cta) + monoEms('→')
  const pillW = (p) => 2 * p.pad + p.gap + ctaEms * p.size
  // the wordmark in `room`: the name at the frame's size or what fits, the rule in what the name leaves
  const sized = (room) => {
    const size = Math.min(B.type, (room - B.mark) / ems)
    const left = room - B.mark - ems * size - B.ruleGap
    return { size: +size.toFixed(3), text: String(name), cut: false, rule: left >= B.ruleMin ? +Math.min(B.rule, left).toFixed(2) : 0 }
  }
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + monoEms(l) * B.type, 0)
    // what the wordmark may take at a spacing `t` of the way from the frame's (0) to the tightest (1)
    const at = (t) => {
      const gap = B.gap - t * (B.gap - B.gapMin)
      const clear = B.clear - t * (B.clear - B.clearMin)
      return { gap, room: F.W - pillW(LT_PILL) - 2 * clear - text - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = B.mark + ems * B.type
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= B.mark + ems * B.floor - 1e-9) {
      return { inline: true, links: true, gap: +fit.gap.toFixed(3), pillGap: F.pillGap, pill: LT_PILL, mark: sized(fit.room) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const beside = (p) => F.W - pillW(p) - F.markClear - (inline ? 0 : B.burger + F.pillGap)
  const bar = { inline, links: false, gap: 0, pillGap: F.pillGap }
  const tight = { ...LT_PILL, ...LT_PILL_TIGHT }
  for (const pill of [LT_PILL, tight]) {
    if (B.mark + ems * B.floor <= beside(pill)) return { ...bar, pill, mark: sized(beside(pill)) }
  }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = B.stem
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < B.stem) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  // the least the name may take: its stem at the floor, or the whole of a name no longer than that
  const least = B.mark + (keep >= chars.length ? ems : monoEms(stemmed(keep))) * B.floor
  const short = beside(tight) - least
  const pill = short >= 0 ? tight : { ...tight, size: +(tight.size + short / ctaEms).toFixed(3) }
  const room = Math.max(beside(tight), least)
  if (keep >= chars.length) return { ...bar, pill, mark: sized(Math.min(room, least)) }
  while (keep + 1 < chars.length && B.mark + monoEms(stemmed(keep + 1)) * B.floor <= room + 1e-9) keep += 1
  return { ...bar, pill, mark: { size: B.floor, text: stemmed(keep), cut: true, rule: 0 } }
}

// Gloock's, at its one weight (400) — Editorial's display and label face,
// standing in for the caps-only Fisterra Fora, so set in caps as well. Read
// off the rendered DOM (spans at 1000px in the loaded face, untracked: Sienna
// Vale states 0), not canvas measureText, which cannot see an unloaded
// webfont. The digits are proportional, so each is listed.
const GLOOCK_EM = {
  A: 0.684, B: 0.657, C: 0.742, D: 0.827, E: 0.606, F: 0.569, G: 0.825, H: 0.805, I: 0.317,
  J: 0.314, K: 0.733, L: 0.569, M: 0.95, N: 0.749, O: 0.878, P: 0.608, Q: 0.872, R: 0.669,
  S: 0.51, T: 0.694, U: 0.745, V: 0.683, W: 1.003, X: 0.707, Y: 0.639, Z: 0.57, 0: 0.657,
  1: 0.326, 2: 0.504, 3: 0.534, 4: 0.601, 5: 0.547, 6: 0.622, 7: 0.505, 8: 0.62, 9: 0.622,
  ' ': 0.215, '&': 0.764, '·': 0.231, '/': 0.253, '-': 0.308, "'": 0.191, '’': 0.221, '‘': 0.221,
  '"': 0.352, '“': 0.416, '”': 0.416, '.': 0.25, ',': 0.22, '!': 0.232, '?': 0.446, ':': 0.23,
  '(': 0.349, ')': 0.349, '+': 0.421, '#': 0.574, '–': 0.454, '—': 0.848,
}

// …and its pair kerning, read off the DOM the same way (a pair's width less
// its two advances; a triple leaves no residual, so it is pairwise). Gloock
// kerns hard — VA is −0.163em — so the advances alone ran up to 8% over a
// measured label (JULY, VALE). Every pair at −0.03em or tighter is kept, and
// every positive one, rounded toward zero: summed with the advances, each of
// 146 seeded labels and words lands 0–2.3% over its measured width ("PEOPLE"
// the most), never under.
const GLOOCK_KERN = {
  'AC': -0.073, 'AG': -0.073, 'AO': -0.073, 'AQ': -0.073, 'AT': -0.113, 'AU': -0.07, 'AV': -0.159,
  'AW': -0.159, 'AY': -0.149, 'BA': -0.037, 'BT': -0.054, 'BV': -0.069, 'BW': -0.069,
  'BY': -0.085, 'B?': -0.03, 'DA': -0.06, 'DM': -0.03, 'DN': -0.032, 'DT': -0.033, 'DV': -0.058,
  'DW': -0.058, 'DX': -0.069, 'DY': -0.088, 'D.': -0.073, 'D,': -0.073, 'FA': -0.107, 'F.': -0.08,
  'F,': -0.08, 'GV': -0.046, 'GW': -0.046, 'GY': -0.048, 'G.': -0.034, 'G,': -0.034, 'HY': -0.045,
  'IY': -0.045, 'KC': -0.092, 'KG': -0.092, 'KO': -0.092, 'KQ': -0.092, 'KU': -0.066,
  'KV': -0.088, 'KW': -0.088, 'KY': -0.11, 'LA': 0.002, 'LT': -0.12, 'LV': -0.124, 'LW': -0.124,
  'LY': -0.126, 'MT': -0.037, 'MV': -0.044, 'MW': -0.044, 'MY': -0.032, 'NC': -0.033,
  'NG': -0.033, 'NO': -0.033, 'NQ': -0.033, 'N’': 0.008, 'OA': -0.06, 'OM': -0.03, 'ON': -0.032,
  'OT': -0.033, 'OV': -0.058, 'OW': -0.058, 'OX': -0.069, 'OY': -0.088, 'O.': -0.073,
  'O,': -0.073, 'PA': -0.115, 'QA': -0.06, 'QM': -0.03, 'QN': -0.032, 'QT': -0.033, 'QV': -0.058,
  'QW': -0.058, 'QX': -0.069, 'QY': -0.088, 'Q.': -0.073, 'Q,': -0.073, 'RC': -0.058,
  'RG': -0.058, 'RO': -0.058, 'RQ': -0.058, 'RT': -0.036, 'RU': -0.057, 'RV': -0.078,
  'RW': -0.078, 'RY': -0.09, 'TA': -0.132, 'TC': -0.033, 'TG': -0.033, 'TO': -0.033, 'TQ': -0.033,
  'TZ': -0.033, 'T.': -0.11, 'T,': -0.11, 'UA': -0.082, 'UB': -0.034, 'UC': -0.041, 'UD': -0.034,
  'UE': -0.034, 'UF': -0.034, 'UG': -0.041, 'UJ': -0.035, 'UK': -0.034, 'UL': -0.034,
  'UM': -0.038, 'UN': -0.03, 'UO': -0.041, 'UP': -0.034, 'UQ': -0.041, 'UR': -0.034, 'UU': -0.032,
  'UV': -0.03, 'UW': -0.03, 'UZ': -0.042, 'VA': -0.163, 'VC': -0.069, 'VG': -0.069, 'VM': -0.033,
  'VO': -0.069, 'VQ': -0.069, 'VT': 0.004, 'V ': -0.05, 'WA': -0.163, 'WC': -0.069, 'WG': -0.069,
  'WM': -0.033, 'WO': -0.069, 'WQ': -0.069, 'WT': 0.004, 'W ': -0.05, 'YA': -0.133, 'YC': -0.085,
  'YG': -0.085, 'YO': -0.085, 'YQ': -0.085, 'YZ': -0.03, 'Y’': 0.018, '0.': -0.04, '0,': -0.04,
  '2)': -0.03, '37': -0.044, '3.': -0.04, '3,': -0.04, '3)': -0.046, '4.': -0.046, '4,': -0.046,
  '4)': -0.03, '5.': -0.04, '5,': -0.04, '5)': -0.05, '6.': -0.034, '6,': -0.034, '70': -0.034,
  '74': -0.103, '76': -0.038, '78': -0.034, '7-': -0.1, '7.': -0.12, '7,': -0.12, '87': -0.038,
  '8.': -0.03, '8,': -0.03, '9.': -0.064, '9,': -0.064, ' V': -0.035, ' W': -0.035, '-2': -0.04,
  '-7': -0.076, '’V': 0.013, '’W': 0.013, '.0': -0.04, '.2': 0.01, '.6': -0.05, '.7': -0.04,
  '.)': -0.03, ',0': -0.04, ',2': 0.01, ',6': -0.05, '? ': -0.035, '(4': -0.046, '(7': -0.03,
}

// A label's width in ems of Gloock, at the token (multiply by `faceK` for
// the set size, as `navFace` does). An accented capital takes its base
// letter's advance, and anything still unlisted takes 0.657, the widest digit.
export const gloockEms = (text) => {
  const chs = [...String(text).toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '')]
  return chs.reduce((w, ch, i) => w + (GLOOCK_EM[ch] ?? 0.657) + (i ? GLOOCK_KERN[chs[i - 1] + ch] ?? 0 : 0), 0)
}

// Titan One's — Pop's display and label face, standing in for Chunko Bold
// Demo, which the frames type in capitals throughout (the face itself draws a
// full lowercase, plans/pop/layout-1.md open question 12), so set in caps as
// well — read off the rendered DOM in the harness (spans at 100px in the
// loaded face, untracked: Pop's mode states 0), not canvas measureText. Titan One kerns a few capital pairs, so the sums
// land on most labels exactly and over on the rest — "AVAILABILITY" by 3.6%,
// "SHOWS/COVERAGE" by 1.3% — never under. The face is set at 0.98 of the
// token (`faced`), so a width in ems of the token is this sum × 0.98, which
// is what sectionVm's `navFace` takes.
const TITAN_EM = {
  A: 0.738, B: 0.705, C: 0.656, D: 0.731, E: 0.61, F: 0.586, G: 0.674, H: 0.727, I: 0.359,
  J: 0.41, K: 0.709, L: 0.544, M: 0.88, N: 0.734, O: 0.756, P: 0.707, Q: 0.746, R: 0.716,
  S: 0.654, T: 0.651, U: 0.726, V: 0.727, W: 1.016, X: 0.721, Y: 0.698, Z: 0.627,
  0: 0.726, 1: 0.453, 2: 0.614, 3: 0.609, 4: 0.618, 5: 0.611, 6: 0.662, 7: 0.539, 8: 0.659, 9: 0.662,
  ' ': 0.225, '&': 0.776, '·': 0.293, '/': 0.418, '-': 0.553, "'": 0.261, '.': 0.293,
  ',': 0.293, '!': 0.332, '?': 0.599, ':': 0.293, '(': 0.45, ')': 0.45, '+': 0.553,
  // The testimonials' quote marks (Pop's layout-1 card fits its quote with
  // this table), read off the DOM the same way.
  '"': 0.522, '“': 0.565, '”': 0.565,
}

// A label's width in ems of Titan One at its own size; anything unlisted takes
// 0.726, the widest digit's advance.
export const titanEms = (text) =>
  [...String(text).toUpperCase()].reduce((w, ch) => w + (TITAN_EM[ch] ?? 0.726), 0)

// Fraunces', at the one instance the page loads (`opsz,wght,SOFT,WONK@144,900,
// 100,1`) — Retro's display face. It is set as typed, so the table keeps both
// cases. Generated by `scripts/ems-table.mjs Fraunces` the way Gloock's was:
// spans at 1000px in the loaded face, untracked (Retro's `dls` is 0), then every
// pair's width less its two advances, kept when it is -0.03em or tighter or any
// positive one, rounded toward zero. Summed, a name lands within 0.5% of its
// measured width, a hair over on most and 0.02% under on two, so a fit that
// reads it carries its own 1% margin (`fitTitleSize`).
const FRAUNCES_EM = {
  0: 0.659, 1: 0.451, 2: 0.608, 3: 0.564, 4: 0.621, 5: 0.572, 6: 0.615, 7: 0.529, 8: 0.621,
  9: 0.623, ' ': 0.172, '!': 0.306, '"': 0.44, '#': 0.64, '&': 0.927, '\'': 0.22, '(': 0.334,
  ')': 0.329, '+': 0.492, ',': 0.288, '-': 0.34, '.': 0.29, '/': 0.439, ':': 0.285, '?': 0.582,
  A: 0.729, B: 0.713, C: 0.666, D: 0.768, E: 0.635, F: 0.599, G: 0.725, H: 0.815, I: 0.406,
  J: 0.545, K: 0.791, L: 0.605, M: 0.934, N: 0.754, O: 0.756, P: 0.694, Q: 0.746, R: 0.754,
  S: 0.594, T: 0.684, U: 0.723, V: 0.726, W: 1.093, X: 0.718, Y: 0.669, Z: 0.61, a: 0.506,
  b: 0.545, c: 0.465, d: 0.547, e: 0.478, f: 0.38, g: 0.511, h: 0.576, i: 0.288, j: 0.278, k: 0.57,
  l: 0.287, m: 0.852, n: 0.577, o: 0.523, p: 0.554, q: 0.534, r: 0.452, s: 0.431, t: 0.366,
  u: 0.553, v: 0.501, w: 0.778, x: 0.527, y: 0.514, z: 0.459, '·': 0.283, '–': 0.503, '—': 0.789,
  '‘': 0.253, '’': 0.254, '“': 0.505, '”': 0.503, 'é': 0.478, 'è': 0.478, 'ê': 0.478, 'ë': 0.478,
  'á': 0.506, 'à': 0.506, 'â': 0.506, 'ä': 0.506, 'í': 0.288, 'ì': 0.288, 'î': 0.288, 'ï': 0.288,
  'ó': 0.523, 'ò': 0.523, 'ô': 0.523, 'ö': 0.523, 'ú': 0.553, 'ù': 0.553, 'û': 0.553, 'ü': 0.553,
  'ñ': 0.577, 'ç': 0.465, 'ß': 0.675, 'ø': 0.523, 'å': 0.506,
}

const FRAUNCES_KERN = {
  '74': -0.05, '\'A': -0.082, '’A': -0.082, 'A\'': -0.057, 'A’': -0.057, 'AT': -0.037,
  'AV': -0.037, 'AW': -0.037, 'AY': -0.037, 'B\'': -0.04, 'B’': -0.04, 'FA': -0.037, 'L\'': -0.089,
  'L’': -0.09, 'TA': -0.037, 'Ta': -0.049, 'Tc': -0.05, 'Td': -0.05, 'Te': -0.049, 'Tg': -0.05,
  'To': -0.05, 'Tq': -0.049, 'VA': -0.037, 'Va': -0.074, 'Vc': -0.075, 'Vd': -0.075, 'Ve': -0.074,
  'Vg': -0.075, 'Vi': -0.049, 'Vm': -0.05, 'Vn': -0.05, 'Vo': -0.075, 'Vp': -0.05, 'Vq': -0.074,
  'Vr': -0.05, 'Vs': -0.049, 'Vu': -0.05, 'WA': -0.037, 'Wa': -0.074, 'Wc': -0.075, 'Wd': -0.075,
  'We': -0.074, 'Wg': -0.075, 'Wi': -0.049, 'Wm': -0.05, 'Wn': -0.05, 'Wo': -0.075, 'Wp': -0.05,
  'Wq': -0.074, 'Wr': -0.05, 'Ws': -0.049, 'Wu': -0.05, 'YA': -0.037, 'Ya': -0.074, 'Yc': -0.074,
  'Yd': -0.075, 'Ye': -0.074, 'Yg': -0.062, 'Yi': -0.049, 'Yj': -0.049, 'Ym': -0.049, 'Yn': -0.05,
  'Yo': -0.074, 'Yp': -0.05, 'Yq': -0.074, 'Yr': -0.05, 'Ys': -0.062, 'Yt': -0.049, 'Yu': -0.049,
  'Yv': -0.049, 'Yw': -0.05, 'Yx': -0.049, 'Yy': -0.05, 'Yz': -0.049, 'aY': -0.05, 'bY': -0.049,
  'cY': -0.05, 'eY': -0.05, 'hY': -0.049, 'iY': -0.05, 'kY': -0.049, 'mY': -0.049, 'nY': -0.05,
  'oY': -0.049, 'pY': -0.05, 'uY': -0.049, 'x\'': -0.035, 'x’': -0.035,
}

// A name's width in ems of Fraunces; accented letters take their base's advance
// (listed), and anything unlisted takes 0.7, a capital's average.
export const frauncesEms = (text) => {
  const chs = [...String(text)]
  return chs.reduce((w, ch, i) => w + (FRAUNCES_EM[ch] ?? 0.7) + (i ? FRAUNCES_KERN[chs[i - 1] + ch] ?? 0 : 0), 0)
}

// Lattice's display face: the `Archivo Lattice` alias (Archivo at wdth 113, wght
// 500, index.css), which stands in for the frames' "Lattice Display Medium".
// Generated by `scripts/ems-table.mjs "Archivo Lattice"` the way Fraunces' was:
// spans at 1000px in the loaded face, untracked, then every pair's width less its
// two advances. The frames type every display string in capitals, so the sum is
// taken over the upper-cased text (the lowercase advances stay for a caller that
// wants them). The face's own tracking (-0.01em) is the caller's.
const LATTICE_EM = {
  0: 0.664, 1: 0.603, 2: 0.659, 3: 0.665, 4: 0.644, 5: 0.664, 6: 0.666, 7: 0.622, 8: 0.671,
  9: 0.666, ' ': 0.269, '!': 0.291, '"': 0.398, '#': 0.66, '&': 0.804, '\'': 0.213, '(': 0.347,
  ')': 0.347, '+': 0.673, ',': 0.292, '-': 0.376, '.': 0.292, '/': 0.301, ':': 0.305, '?': 0.632,
  A: 0.8, B: 0.798, C: 0.841, D: 0.837, E: 0.775, F: 0.701, G: 0.909, H: 0.849, I: 0.305, J: 0.63,
  K: 0.787, L: 0.628, M: 0.976, N: 0.849, O: 0.908, P: 0.762, Q: 0.908, R: 0.82, S: 0.763,
  T: 0.709, U: 0.835, V: 0.756, W: 1.06, X: 0.8, Y: 0.757, Z: 0.733, a: 0.64, b: 0.649, c: 0.623,
  d: 0.649, e: 0.645, f: 0.352, g: 0.646, h: 0.638, i: 0.252, j: 0.25, k: 0.599, l: 0.252,
  m: 0.988, n: 0.638, o: 0.66, p: 0.649, q: 0.649, r: 0.384, s: 0.588, t: 0.368, u: 0.638,
  v: 0.575, w: 0.836, x: 0.597, y: 0.575, z: 0.563, '·': 0.377, '–': 0.565, '—': 1.13, '‘': 0.266,
  '’': 0.266, '“': 0.454, '”': 0.454, 'é': 0.645, 'è': 0.645, 'ê': 0.645, 'ë': 0.645, 'á': 0.64,
  'à': 0.64, 'â': 0.64, 'ä': 0.64, 'í': 0.252, 'ì': 0.252, 'î': 0.252, 'ï': 0.252, 'ó': 0.66,
  'ò': 0.66, 'ô': 0.66, 'ö': 0.66, 'ú': 0.638, 'ù': 0.638, 'û': 0.638, 'ü': 0.638, 'ñ': 0.638,
  'ç': 0.623, 'ß': 0.688, 'ø': 0.66, 'å': 0.64,
}

const LATTICE_KERN = {
  ' Y': -0.061, '\'.': -0.055, '\',': -0.055, '\'A': -0.112, '\'J': -0.099, '’A': -0.112,
  '’c': -0.066, '’d': -0.066, '’e': -0.066, '’g': -0.077, '’o': -0.066, '’q': -0.066, '’s': -0.066,
  '’z': -0.045, '-0': 0.039, '-1': 0.039, '-2': 0.039, '-3': 0.039, '-4': 0.039, '-5': 0.039,
  '-6': 0.039, '-V': -0.065, '-W': -0.065, '-X': -0.059, '-Y': -0.157, '-x': -0.035, '0-': 0.039,
  '1-': 0.039, '3-': 0.039, '4-': 0.039, '5-': 0.039, '7.': -0.13, '7,': -0.13, '7-': -0.04,
  '9-': 0.04, 'A\'': -0.112, 'A?': -0.035, 'AT': -0.11, 'AV': -0.044, 'AW': -0.045, 'AY': -0.093,
  'Ay': -0.032, 'D.': -0.032, 'D,': -0.032, 'DX': -0.043, 'F ': -0.032, 'F.': -0.06, 'F,': -0.06,
  'FA': -0.062, 'FJ': -0.081, 'FX': -0.032, 'FZ': -0.039, 'Fa': -0.035, 'Fc': -0.035, 'Fd': -0.035,
  'Fe': -0.035, 'Fo': -0.035, 'Fq': -0.035, 'K ': -0.043, 'K-': -0.069, 'KA': -0.055, 'KC': -0.063,
  'KG': -0.063, 'KJ': -0.039, 'KO': -0.063, 'KQ': -0.063, 'KT': -0.035, 'KV': -0.053, 'KW': -0.053,
  'KY': -0.053, 'Ka': -0.041, 'Kc': -0.041, 'Kd': -0.041, 'Ke': -0.041, 'Ko': -0.041, 'Kq': -0.041,
  'Ku': -0.041, 'Kv': -0.051, 'Kw': -0.051, 'Ky': -0.051, 'L\'': -0.131, 'L’': -0.131,
  'L-': -0.063, 'L?': -0.06, 'LC': -0.04, 'LG': -0.04, 'LO': -0.04, 'LQ': -0.04, 'LT': -0.124,
  'LU': -0.037, 'LV': -0.101, 'LW': -0.101, 'LX': -0.184, 'LY': -0.15, 'Lv': -0.04, 'Lw': -0.04,
  'Ly': -0.04, 'O.': -0.032, 'O,': -0.032, 'OX': -0.043, 'P ': -0.046, 'P.': -0.09, 'P,': -0.09,
  'PA': -0.06, 'PJ': -0.075, 'PX': -0.044, 'PZ': -0.03, 'Q.': -0.032, 'Q,': -0.032, 'QX': -0.043,
  'RJ': -0.035, 'SY': -0.037, 'T.': -0.05, 'T,': -0.05, 'TA': -0.11, 'TJ': -0.123, 'Ta': -0.09,
  'Tc': -0.09, 'Td': -0.09, 'Te': -0.09, 'Tm': -0.07, 'Tn': -0.07, 'To': -0.09, 'Tp': -0.07,
  'Tq': -0.09, 'Tr': -0.069, 'Ts': -0.09, 'Tt': -0.04, 'Tu': -0.07, 'Tv': -0.032, 'Tw': -0.032,
  'Tx': -0.032, 'Ty': -0.032, 'Tz': -0.032, 'V.': -0.172, 'V,': -0.172, 'V-': -0.065, 'VA': -0.044,
  'VJ': -0.096, 'Va': -0.052, 'Vc': -0.052, 'Vd': -0.052, 'Ve': -0.052, 'Vo': -0.052, 'Vq': -0.052,
  'Vs': -0.042, 'Vu': -0.042, 'Vx': -0.03, 'Vz': -0.035, 'W.': -0.172, 'W,': -0.172, 'W-': -0.065,
  'WA': -0.045, 'WJ': -0.096, 'Wa': -0.052, 'Wc': -0.052, 'Wd': -0.052, 'We': -0.052, 'Wo': -0.052,
  'Wq': -0.052, 'Ws': -0.042, 'Wu': -0.042, 'Wx': -0.03, 'Wz': -0.035, 'X-': -0.059, 'XC': -0.043,
  'XG': -0.043, 'XO': -0.043, 'XQ': -0.043, 'XY': -0.03, 'Xc': -0.037, 'Xd': -0.037, 'Xe': -0.037,
  'Xo': -0.037, 'Xq': -0.037, 'Xs': -0.032, 'Xt': -0.062, 'Xu': -0.03, 'Xv': -0.05, 'Xw': -0.05,
  'Xx': -0.05, 'Xy': -0.05, 'Y ': -0.061, 'Y.': -0.217, 'Y,': -0.217, 'Y-': -0.157, 'YA': -0.093,
  'YJ': -0.159, 'YS': -0.037, 'YX': -0.03, 'Ya': -0.117, 'Yc': -0.117, 'Yd': -0.117, 'Ye': -0.117,
  'Yf': -0.063, 'Yg': -0.104, 'Ym': -0.083, 'Yn': -0.083, 'Yo': -0.117, 'Yp': -0.083, 'Yq': -0.117,
  'Yr': -0.083, 'Ys': -0.105, 'Yt': -0.053, 'Yu': -0.082, 'Yv': -0.052, 'Yw': -0.052, 'Yx': -0.062,
  'Yz': -0.07, 'Z-': -0.088, 'bx': -0.03, 'f.': -0.068, 'f,': -0.068, 'ff': -0.035, 'k ': -0.035,
  'k-': -0.065, 'kc': -0.037, 'kd': -0.037, 'ke': -0.037, 'ko': -0.037, 'kq': -0.037, 'kx': -0.038,
  'ox': -0.03, 'px': -0.03, 'r.': -0.103, 'r,': -0.103, 'v.': -0.13, 'v,': -0.13, 'w.': -0.13,
  'w,': -0.13, 'x-': -0.035, 'xc': -0.03, 'xd': -0.03, 'xe': -0.03, 'xo': -0.03, 'xq': -0.03,
  'y.': -0.13, 'y,': -0.13,
}

// A string's width in ems of the Lattice display face at its own size, in capitals.
export const latticeEms = (text) => {
  const chs = [...String(text).toUpperCase()]
  return chs.reduce((w, ch, i) => w + (LATTICE_EM[ch] ?? 0.8) + (i ? LATTICE_KERN[chs[i - 1] + ch] ?? 0 : 0), 0)
}

// Paperback's display face: Bricolage Grotesque ExtraBold (800), the frames' `font/display`.
// Generated by `WEIGHT=800 node scripts/ems-table.mjs "Bricolage Grotesque" --check` the way
// Fraunces' and Lattice's were (spans at 1000px in the loaded face, untracked, optical size at its
// 96 ceiling; the sums land within 1% of the DOM at 113px, `Kai Mercer` 0.42% over). The frames
// type the header's name at -0.035em, which is the caller's (`titleFitK`'s face), and set display
// strings in mixed case, so the sum is over the text as typed.
const BRICOLAGE_EM = {
  0: 0.594, 1: 0.31, 2: 0.551, 3: 0.565, 4: 0.607, 5: 0.565, 6: 0.592, 7: 0.498, 8: 0.608,
  9: 0.603, ' ': 0.203, '!': 0.268, '"': 0.34, '#': 0.613, '&': 0.697, '\'': 0.174, '(': 0.303,
  ')': 0.303, '+': 0.486, ',': 0.193, '-': 0.313, '.': 0.246, '/': 0.349, ':': 0.25, '?': 0.396,
  A: 0.659, B: 0.608, C: 0.631, D: 0.621, E: 0.54, F: 0.51, G: 0.649, H: 0.637, I: 0.243, J: 0.323,
  K: 0.623, L: 0.46, M: 0.822, N: 0.694, O: 0.661, P: 0.586, Q: 0.659, R: 0.615, S: 0.585,
  T: 0.516, U: 0.627, V: 0.632, W: 0.915, X: 0.623, Y: 0.595, Z: 0.55, a: 0.543, b: 0.576,
  c: 0.539, d: 0.576, e: 0.537, f: 0.376, g: 0.549, h: 0.562, i: 0.234, j: 0.244, k: 0.541,
  l: 0.234, m: 0.86, n: 0.562, o: 0.567, p: 0.574, q: 0.574, r: 0.4, s: 0.517, t: 0.368, u: 0.557,
  v: 0.53, w: 0.799, x: 0.543, y: 0.539, z: 0.483, '·': 0.246, '–': 0.5, '—': 0.775, '‘': 0.193,
  '’': 0.193, '“': 0.382, '”': 0.382, 'é': 0.537, 'è': 0.537, 'ê': 0.537, 'ë': 0.537, 'á': 0.543,
  'à': 0.543, 'â': 0.543, 'ä': 0.543, 'í': 0.234, 'ì': 0.252, 'î': 0.234, 'ï': 0.234, 'ó': 0.567,
  'ò': 0.567, 'ô': 0.567, 'ö': 0.567, 'ú': 0.557, 'ù': 0.557, 'û': 0.557, 'ü': 0.557, 'ñ': 0.562,
  'ç': 0.539, 'ß': 0.638, 'ø': 0.567, 'å': 0.543,
}

const BRICOLAGE_KERN = {
  '41': -0.046, '47': -0.044, '74': -0.084, '\'.': -0.053, '\',': -0.074, '\'-': -0.082,
  '\'&': -0.062, '\'4': -0.072, '\'A': -0.086, '\'J': -0.056, '\'a': -0.031, '\'c': -0.035,
  '\'e': -0.035, '\'o': -0.034, '’.': -0.065, '’,': -0.095, '’-': -0.085, '’4': -0.092,
  '’A': -0.096, '’J': -0.053, '’a': -0.054, '’c': -0.06, '’d': -0.049, '’e': -0.06, '’g': -0.049,
  '’o': -0.056, '’q': -0.049, '’s': -0.039, '.\'': -0.054, '.’': -0.046, '.1': -0.04, '.7': -0.037,
  '.T': -0.079, '.V': -0.081, '.W': -0.052, '.Y': -0.11, '.v': -0.055, '.w': -0.046, ',\'': -0.074,
  ',’': -0.094, ',1': -0.041, ',7': -0.037, '-\'': -0.082, '-’': -0.084, '-1': -0.046,
  '-7': -0.068, '-J': -0.047, '-T': -0.091, '-V': -0.055, '-W': -0.03, '-X': -0.062, '-Y': -0.082,
  '-x': -0.062, '!G': -0.03, '?.': -0.061, '?,': -0.065, '?-': -0.037, '?A': -0.078, '?J': -0.064,
  '&\'': -0.086, '&’': -0.093, '&1': -0.054, '&7': -0.055, '&T': -0.101, '&V': -0.07, '&W': -0.047,
  '&Y': -0.104, '&v': -0.035, '&w': -0.03, '0A': -0.037, '0V': -0.032, '0X': -0.059, '0Y': -0.053,
  '2Y': -0.031, '4\'': -0.045, '4’': -0.043, '4T': -0.048, '4V': -0.047, '4W': -0.046,
  '4X': -0.042, '4Y': -0.052, '4f': -0.035, '4v': -0.044, '4w': -0.035, '4x': -0.041, '6V': -0.032,
  '6X': -0.039, '6Y': -0.045, '7.': -0.105, '7,': -0.096, '7-': -0.069, '7&': -0.07, '7A': -0.092,
  '7J': -0.06, '7a': -0.065, '7c': -0.07, '7d': -0.051, '7e': -0.07, '7g': -0.058, '7o': -0.068,
  '7q': -0.051, '7s': -0.045, '8V': -0.03, '8X': -0.031, '8Y': -0.037, '9A': -0.036, '9V': -0.031,
  '9X': -0.058, '9Y': -0.054, 'A\'': -0.086, 'A’': -0.07, 'A0': -0.035, 'A1': -0.05, 'A6': -0.035,
  'A7': -0.044, 'AC': -0.039, 'AG': -0.038, 'AO': -0.038, 'AQ': -0.035, 'AT': -0.088, 'AU': -0.035,
  'AV': -0.109, 'AW': -0.074, 'AY': -0.119, 'Ac': -0.031, 'Ae': -0.031, 'Af': -0.034, 'Ao': -0.03,
  'At': -0.044, 'Av': -0.086, 'Aw': -0.066, 'BV': -0.03, 'BY': -0.039, 'CX': -0.038, 'CY': -0.038,
  'D,': -0.03, 'DA': -0.038, 'DV': -0.035, 'DX': -0.068, 'DY': -0.056, 'F.': -0.074, 'F,': -0.096,
  'F&': -0.041, 'FA': -0.064, 'FJ': -0.068, 'Fa': -0.038, 'Fg': -0.031, 'GV': -0.031, 'GY': -0.048,
  'K0': -0.039, 'K6': -0.039, 'KC': -0.042, 'KG': -0.042, 'KO': -0.042, 'Kc': -0.035, 'Kd': -0.031,
  'Ke': -0.035, 'Ko': -0.036, 'Kq': -0.031, 'Kw': -0.031, 'L\'': -0.086, 'L’': -0.095,
  'L-': -0.049, 'L1': -0.044, 'L7': -0.039, 'LT': -0.108, 'LV': -0.097, 'LW': -0.056, 'LY': -0.119,
  'Lv': -0.065, 'Lw': -0.047, 'O,': -0.03, 'OA': -0.039, 'OV': -0.035, 'OX': -0.064, 'OY': -0.052,
  'P.': -0.093, 'P,': -0.095, 'P&': -0.054, 'PA': -0.069, 'PJ': -0.063, 'PX': -0.043, 'PY': -0.031,
  'QA': -0.033, 'QV': -0.035, 'QY': -0.052, 'Qj': 0.031, 'RY': -0.042, 'SX': -0.03, 'SY': -0.042,
  'T.': -0.079, 'T,': -0.082, 'T-': -0.091, 'T&': -0.071, 'T4': -0.092, 'TA': -0.088, 'TJ': -0.063,
  'Ta': -0.07, 'Tc': -0.076, 'Td': -0.061, 'Te': -0.076, 'Tg': -0.07, 'To': -0.074, 'Tq': -0.061,
  'Ts': -0.06, 'UA': -0.035, 'V.': -0.081, 'V,': -0.082, 'V-': -0.054, 'V&': -0.084, 'V0': -0.034,
  'V4': -0.069, 'V6': -0.034, 'V8': -0.03, 'VA': -0.109, 'VC': -0.035, 'VG': -0.037, 'VJ': -0.059,
  'VO': -0.036, 'VQ': -0.036, 'Va': -0.068, 'Vc': -0.062, 'Vd': -0.056, 'Ve': -0.062, 'Vg': -0.056,
  'Vm': -0.03, 'Vn': -0.03, 'Vo': -0.061, 'Vp': -0.03, 'Vq': -0.056, 'Vr': -0.03, 'Vs': -0.048,
  'W.': -0.052, 'W,': -0.051, 'W-': -0.03, 'W&': -0.059, 'W4': -0.04, 'WA': -0.074, 'WJ': -0.054,
  'Wa': -0.046, 'Wc': -0.038, 'Wd': -0.031, 'We': -0.038, 'Wg': -0.036, 'Wo': -0.036, 'Wq': -0.031,
  'Ws': -0.031, 'X-': -0.063, 'X0': -0.063, 'X4': -0.034, 'X6': -0.063, 'X8': -0.031, 'X9': -0.036,
  'XC': -0.068, 'XG': -0.066, 'XO': -0.066, 'XS': -0.034, 'Xc': -0.055, 'Xd': -0.051, 'Xe': -0.055,
  'Xo': -0.058, 'Xq': -0.051, 'Xs': -0.037, 'Xt': -0.038, 'Xu': -0.038, 'Xv': -0.04, 'Xw': -0.044,
  'Y.': -0.109, 'Y,': -0.096, 'Y-': -0.082, 'Y&': -0.097, 'Y0': -0.053, 'Y4': -0.102, 'Y6': -0.053,
  'Y8': -0.039, 'Y9': -0.034, 'YA': -0.119, 'YC': -0.054, 'YG': -0.058, 'YJ': -0.062, 'YO': -0.054,
  'YQ': -0.054, 'YS': -0.032, 'Ya': -0.093, 'Yc': -0.091, 'Yd': -0.081, 'Ye': -0.091, 'Yg': -0.085,
  'Ym': -0.047, 'Yn': -0.048, 'Yo': -0.088, 'Yp': -0.047, 'Yq': -0.081, 'Yr': -0.048, 'Ys': -0.077,
  'Yu': -0.043, 'Yx': -0.031, 'Yy': -0.041, 'Yz': -0.039, 'Z-': -0.049, 'a1': -0.03, 'a7': -0.059,
  'aT': -0.067, 'aV': -0.06, 'aW': -0.039, 'aY': -0.085, 'b7': -0.063, 'bT': -0.061, 'bV': -0.056,
  'bW': -0.031, 'bX': -0.049, 'bY': -0.081, 'bx': -0.038, 'c7': -0.052, 'cT': -0.062, 'cV': -0.054,
  'cW': -0.035, 'cX': -0.034, 'cY': -0.081, 'cx': -0.03, 'e7': -0.062, 'eT': -0.067, 'eV': -0.056,
  'eW': -0.036, 'eX': -0.033, 'eY': -0.085, 'ex': -0.03, 'f.': -0.059, 'f,': -0.054, 'f&': -0.06,
  'fA': -0.062, 'fJ': -0.063, 'gY': -0.041, 'h7': -0.048, 'hT': -0.057, 'hV': -0.055, 'hW': -0.035,
  'hY': -0.08, 'kY': -0.035, 'm7': -0.047, 'mT': -0.057, 'mV': -0.054, 'mW': -0.035, 'mY': -0.08,
  'n7': -0.048, 'nT': -0.057, 'nV': -0.055, 'nW': -0.035, 'nY': -0.08, 'o\'': -0.033, 'o1': -0.031,
  'o7': -0.069, 'oA': -0.03, 'oT': -0.074, 'oV': -0.061, 'oW': -0.036, 'oX': -0.058, 'oY': -0.088,
  'ov': -0.03, 'ox': -0.049, 'p7': -0.063, 'pT': -0.061, 'pV': -0.056, 'pW': -0.031, 'pX': -0.049,
  'pY': -0.081, 'px': -0.038, 'qV': -0.03, 'qY': -0.047, 'r.': -0.094, 'r,': -0.096, 'r&': -0.066,
  'r4': -0.038, 'rA': -0.071, 'rJ': -0.068, 'rX': -0.048, 'rY': -0.031, 's7': -0.051, 'sT': -0.062,
  'sV': -0.058, 'sW': -0.04, 'sY': -0.085, 't-': -0.041, 'tY': -0.037, 'uV': -0.03, 'uY': -0.047,
  'v.': -0.055, 'v,': -0.056, 'v&': -0.053, 'v4': -0.034, 'vA': -0.086, 'vJ': -0.061, 'vX': -0.04,
  'va': -0.032, 'vc': -0.03, 've': -0.03, 'vo': -0.03, 'w.': -0.045, 'w,': -0.043, 'w&': -0.042,
  'wA': -0.066, 'wJ': -0.045, 'wX': -0.043, 'x-': -0.059, 'x4': -0.039, 'xY': -0.031, 'xc': -0.051,
  'xd': -0.038, 'xe': -0.048, 'xo': -0.049, 'xq': -0.038, 'xs': -0.03, 'yY': -0.045, 'zY': -0.037,
}

// A string's width in ems of Bricolage Grotesque ExtraBold at its own size, untracked; anything
// unlisted takes 0.6, a capital's average.
export const bricolageEms = (text) => {
  const chs = [...String(text)]
  return chs.reduce((w, ch, i) => w + (BRICOLAGE_EM[ch] ?? 0.6) + (i ? BRICOLAGE_KERN[chs[i - 1] + ch] ?? 0 : 0), 0)
}

// Midcentury's display face, League Spartan Bold 700 (plans/midcentury/layout-1.md, *Settled in session 0*): generated by
// `WEIGHT=700 node scripts/ems-table.mjs "League Spartan" --check` (spans at 1000px in the loaded face, untracked; the sums land
// within 0.8 % of the DOM, `Kai Mercer` 0.77 % over). Against the frame's own boxes `NIGHT RAIN` at 44 sums 239.9 to Figma's 238
// and `TIKTOK` at 32 103.1 to 103, so `faceK` is 1. The frames upper-case by CSS and track +0.5 %: the caller passes the text in
// the case it draws (upper-cased) and adds the tracking.
const LEAGUE_SPARTAN_EM = {
  0: 0.593, 1: 0.328, 2: 0.57, 3: 0.538, 4: 0.526, 5: 0.54, 6: 0.563, 7: 0.545, 8: 0.561, 9: 0.563,
  ' ': 0.265, '!': 0.303, '"': 0.409, '#': 0.665, '&': 0.697, '\'': 0.242, '(': 0.327, ')': 0.327,
  '+': 0.531, ',': 0.29, '-': 0.378, '.': 0.303, '/': 0.496, ':': 0.284, '?': 0.483, A: 0.675,
  B: 0.559, C: 0.644, D: 0.601, E: 0.534, F: 0.48, G: 0.735, H: 0.638, I: 0.271, J: 0.41, K: 0.579,
  L: 0.49, M: 0.822, N: 0.723, O: 0.742, P: 0.553, Q: 0.73, R: 0.592, S: 0.559, T: 0.51, U: 0.636,
  V: 0.674, W: 0.915, X: 0.706, Y: 0.601, Z: 0.63, a: 0.565, b: 0.558, c: 0.426, d: 0.558,
  e: 0.498, f: 0.353, g: 0.566, h: 0.554, i: 0.262, j: 0.269, k: 0.512, l: 0.25, m: 0.811,
  n: 0.549, o: 0.516, p: 0.566, q: 0.566, r: 0.397, s: 0.43, t: 0.363, u: 0.548, v: 0.547, w: 0.73,
  x: 0.543, y: 0.514, z: 0.45, '·': 0.284, '–': 0.446, '—': 0.858, '‘': 0.242, '’': 0.242,
  '“': 0.518, '”': 0.518, 'é': 0.499, 'è': 0.499, 'ê': 0.499, 'ë': 0.499, 'á': 0.565, 'à': 0.565,
  'â': 0.565, 'ä': 0.565, 'í': 0.217, 'ì': 0.217, 'î': 0.217, 'ï': 0.217, 'ó': 0.516, 'ò': 0.516,
  'ô': 0.516, 'ö': 0.516, 'ú': 0.548, 'ù': 0.548, 'û': 0.548, 'ü': 0.548, 'ñ': 0.549, 'ç': 0.408,
  'ß': 0.564, 'ø': 0.506, 'å': 0.565,
}

const LEAGUE_SPARTAN_KERN = {
  '74': -0.06, '76': -0.047, '\'s': -0.046, 'A\'': -0.04, 'A’': -0.032, 'A-': -0.031, 'AT': -0.064,
  'AV': -0.071, 'AW': -0.043, 'AY': -0.072, 'F.': -0.095, 'F,': -0.039, 'FA': -0.036, 'Fa': -0.031,
  'Fd': -0.031, 'Fq': -0.031, 'Kv': -0.041, 'Kw': -0.041, 'Ky': -0.041, 'L\'': -0.069,
  'L’': -0.068, 'LT': -0.073, 'LV': -0.057, 'LY': -0.086, 'P.': -0.076, 'P,': -0.076, 'PA': -0.075,
  'Pa': -0.032, 'Pc': -0.038, 'Pd': -0.032, 'Pe': -0.038, 'Po': -0.038, 'Pq': -0.032, 'RA': -0.047,
  'RC': -0.034, 'RG': -0.034, 'RO': -0.035, 'RQ': -0.035, 'RY': -0.071, 'T.': -0.078, 'T,': -0.078,
  'T-': -0.072, 'TA': -0.072, 'Ta': -0.079, 'Tc': -0.08, 'Td': -0.079, 'Te': -0.079, 'Ti': -0.04,
  'Tm': -0.032, 'Tn': -0.032, 'To': -0.079, 'Tq': -0.079, 'Tr': -0.031, 'Ts': -0.06, 'Tu': -0.056,
  'Tv': -0.046, 'Tw': -0.062, 'Tx': -0.051, 'Ty': -0.073, 'V.': -0.089, 'V,': -0.089, 'V-': -0.032,
  'VA': -0.089, 'Va': -0.063, 'Vc': -0.064, 'Vd': -0.063, 'Ve': -0.063, 'Vm': -0.036, 'Vn': -0.036,
  'Vo': -0.063, 'Vq': -0.063, 'Vr': -0.036, 'Vu': -0.035, 'Vy': -0.033, 'W-': -0.032, 'WA': -0.063,
  'Wa': -0.032, 'Wc': -0.032, 'Wd': -0.032, 'We': -0.032, 'Wo': -0.032, 'Wq': -0.031, 'Xa': -0.032,
  'Xc': -0.031, 'Xd': -0.032, 'Xe': -0.032, 'Xo': -0.032, 'Xq': -0.031, 'Xy': -0.047, 'Y.': -0.078,
  'Y,': -0.078, 'Y-': -0.038, 'YA': -0.072, 'YC': -0.047, 'YG': -0.047, 'YO': -0.048, 'YQ': -0.048,
  'YS': -0.038, 'Ya': -0.062, 'Yc': -0.062, 'Yd': -0.062, 'Ye': -0.062, 'Yo': -0.062, 'Yq': -0.061,
  'Yu': -0.065, 'Yv': -0.065, 'cx': -0.031, 'f\'': 0.052, 'f’': 0.052,
}

// A string's width in ems of League Spartan Bold at its own size, untracked; anything unlisted takes 0.6.
export const spartanEms = (text) => {
  const chs = [...String(text)]
  return chs.reduce((w, ch, i) => w + (LEAGUE_SPARTAN_EM[ch] ?? 0.6) + (i ? LEAGUE_SPARTAN_KERN[chs[i - 1] + ch] ?? 0 : 0), 0)
}

// Figtree Bold's advances and pair kerning in em, untracked (`WEIGHT=700 node scripts/ems-table.mjs Figtree`): Paperback's
// label face, which its header bar sets the links, the pill and the name's small line in.
const FIGTREE_EM = {
  0: 0.648, 1: 0.422, 2: 0.579, 3: 0.556, 4: 0.633, 5: 0.581, 6: 0.58, 7: 0.556, 8: 0.612, 9: 0.58,
  ' ': 0.238, '!': 0.312, '"': 0.412, '#': 0.631, '&': 0.647, '\'': 0.245, '(': 0.382, ')': 0.382,
  '+': 0.632, ',': 0.257, '-': 0.408, '.': 0.248, '/': 0.432, ':': 0.301, '?': 0.513, A: 0.714,
  B: 0.612, C: 0.725, D: 0.7, E: 0.589, F: 0.554, G: 0.743, H: 0.75, I: 0.289, J: 0.552, K: 0.666,
  L: 0.537, M: 0.857, N: 0.773, O: 0.787, P: 0.603, Q: 0.789, R: 0.645, S: 0.607, T: 0.584,
  U: 0.704, V: 0.722, W: 0.985, X: 0.679, Y: 0.647, Z: 0.632, a: 0.533, b: 0.596, c: 0.546,
  d: 0.595, e: 0.554, f: 0.393, g: 0.601, h: 0.57, i: 0.262, j: 0.291, k: 0.538, l: 0.246,
  m: 0.872, n: 0.568, o: 0.581, p: 0.601, q: 0.592, r: 0.379, s: 0.466, t: 0.402, u: 0.568,
  v: 0.556, w: 0.835, x: 0.536, y: 0.576, z: 0.477, '·': 0.26, '–': 0.55, '—': 1.1, '‘': 0.219,
  '’': 0.219, '“': 0.415, '”': 0.415, 'é': 0.557, 'è': 0.557, 'ê': 0.557, 'ë': 0.557, 'á': 0.528,
  'à': 0.528, 'â': 0.528, 'ä': 0.528, 'í': 0.262, 'ì': 0.262, 'î': 0.262, 'ï': 0.262, 'ó': 0.581,
  'ò': 0.581, 'ô': 0.581, 'ö': 0.581, 'ú': 0.568, 'ù': 0.568, 'û': 0.568, 'ü': 0.568, 'ñ': 0.568,
  'ç': 0.546, 'ß': 0.587, 'ø': 0.578, 'å': 0.528,
}

const FIGTREE_KERN = {
  '’s': -0.084, 'AG': -0.038, 'AT': -0.048, 'AV': -0.078, 'AW': -0.068, 'AY': -0.036, 'Av': -0.042,
  'Aw': -0.042, 'Ay': -0.042, 'Ka': -0.03, 'Kc': -0.03, 'Kd': -0.03, 'Ke': -0.03, 'Kg': -0.03,
  'Ko': -0.03, 'Kq': -0.03, 'Kv': -0.03, 'Kw': -0.03, 'Ky': -0.03, 'LT': -0.087, 'LY': -0.048,
  'TA': -0.064, 'Ta': -0.066, 'Tc': -0.066, 'Td': -0.066, 'Te': -0.066, 'Tg': -0.066, 'Tm': -0.038,
  'Tn': -0.038, 'To': -0.066, 'Tp': -0.038, 'Tq': -0.066, 'Tr': -0.038, 'Ts': -0.038, 'Tu': -0.038,
  'Tv': -0.042, 'Tw': -0.042, 'Ty': -0.042, 'VA': -0.078, 'Va': -0.04, 'Vc': -0.04, 'Vd': -0.04,
  'Ve': -0.04, 'Vg': -0.04, 'Vo': -0.04, 'Vq': -0.04, 'WA': -0.068, 'Wa': -0.042, 'Wc': -0.042,
  'Wd': -0.042, 'We': -0.042, 'Wg': -0.042, 'Wo': -0.042, 'Wq': -0.042, 'Xa': -0.032, 'Xc': -0.032,
  'Xd': -0.032, 'Xe': -0.032, 'Xg': -0.032, 'Xo': -0.032, 'Xq': -0.032, 'Xv': -0.03, 'Xw': -0.03,
  'Xy': -0.03, 'Ya': -0.086, 'Yc': -0.085, 'Yd': -0.086, 'Ye': -0.086, 'Yg': -0.086, 'Ym': -0.05,
  'Yn': -0.05, 'Yo': -0.086, 'Yp': -0.05, 'Yq': -0.086, 'Yr': -0.05, 'Ys': -0.049, 'Yu': -0.05,
  'Yv': -0.036, 'Yw': -0.036, 'Yy': -0.036, 'Yz': -0.055,
}

// What neither of Paperback's faces holds and a fallback draws at a full em: ideographs, kana, Hangul and full-width forms.
const PB_WIDE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303F\uFF00-\uFF60]/u
// A run's width in ems of Figtree Bold at `track` ems a character; anything unlisted takes 0.65, a capital's average.
export const figtreeEms = (text, track = -0.01) => {
  const chs = [...String(text)]
  return chs.reduce((w, ch, i) => w + (FIGTREE_EM[ch] ?? (PB_WIDE.test(ch) ? 1 : 0.65)) + (i ? FIGTREE_KERN[chs[i - 1] + ch] ?? 0 : 0) + track, 0)
}

// Paperback's layout-1 header bar: the name with its small stacked line (`DJ` over `Live`, the header's `brandTag`), the artist's
// links as white pills at desktop, and the split Book Now (with the menu button right of it wherever the links are not inline)
// (JP-230 · JP-231, QA round 2, user calls, 2026-12-04; frames 1:2376 · 1:10991 · 1:12183). `headlinerNavFit`'s shape, in
// **frame** px, so one sum holds at every canvas and window width. The 390 frame draws no Book Now; the phone keeps it (user
// call), so there the pill tightens and stands 4 from the button's box, and the name sets smaller.
const PB_NAV = {
  desktop: { W: 1440 - 2 * 48.96, mark: 30, floor: 20, pillGap: 7, markClear: 16 },
  tablet: { W: 768 - 2 * 26.11, mark: 27, floor: 18, pillGap: 7, markClear: 16 },
  mobile: { W: 390 - 2 * 24, mark: 25, floor: 16, pillGap: 4, markClear: 8 },
}
const PB_NAV_BOX = {
  link: 16,                  // the pills' type
  pad: 16, padMin: 12,       // a pill's side padding: the frame's, and as tight as it goes
  gap: 6, gapMin: 4,         // between pills
  clear: 24, clearMin: 16,   // from the pills to the name and to Book Now
  tagType: 11, tagTrack: 0.06, tagGap: 5, // the small line
  burger: 46,                // the menu button's box
  stem: 4,                   // the fewest characters a cut name keeps before its …
  // the name's sum: Bricolage's table is read at 1000 px, where its optical size is the widest cut's; at 25 to 30 px the face
  // sets 9 to 11 % wider (measured), so a sum times this lands just over a typical name. A name of narrow letters runs wider
  // still, and its box clips it.
  face: 1.12,
}
const PB_PILL = { pad: 18, arrow: 48, size: 16 }   // Book Now: the label's side padding, the arrow's square, the type: the frame's
const PB_PILL_TIGHT = { pad: 12 }                   // …and as tight as its box goes where the name needs the room
const PB_PILL_GAP = 3                               // between the label's box and the arrow's
// The small line stands in two lines at most: the box is as narrow as the best split between words allows (`DJ` over `Live`).
const pbTagWidth = (tag) => {
  const words = String(tag).trim().split(/\s+/)
  const w = (t) => figtreeEms(t.toUpperCase(), PB_NAV_BOX.tagTrack) * PB_NAV_BOX.tagType
  if (words.length < 2) return w(words[0]) * 1.02 + 1
  return Math.min(...words.slice(1).map((_, i) => Math.max(w(words.slice(0, i + 1).join(' ')), w(words.slice(i + 1).join(' '))))) * 1.02 + 1
}
// The bar's name in ems (`bricolageEms` takes a wide script's character for 0.6; it sets a full em).
const pbNameEms = (t) => Math.max(0.5, (bricolageEms(t) - 0.035 * [...String(t)].length) * PB_NAV_BOX.face
  + 0.4 * [...String(t)].filter((ch) => PB_WIDE.test(ch)).length)
// → { inline, links, pad, gap, pillGap, pill: { pad, arrow, size }, mark: { size, text, cut, tag } }. `inline`: no menu button
// (the links, if the page has any, stand in the bar, centred between the name and Book Now as the frame stands them). `mark.tag`
// is the small line's box width, 0 where it is not drawn. At desktop, in order: the frame's spacing; tighter pills; a smaller
// name; then no inline links and the menu button. Without links in the bar the name keeps its size while it fits; then Book
// Now's box tightens; then the name sets smaller, down to its floor; then the small line goes; then the name ends with `…`;
// and where even four characters have no room (a very long button label at 390), the pill's label sets smaller, never the name.
export function paperbackNavFit({ dev, name, links, cta, tag }) {
  const F = PB_NAV[dev]
  const B = PB_NAV_BOX
  const ems = pbNameEms
  const nameEms = ems(name)
  const tagW = tag ? +pbTagWidth(tag).toFixed(2) : 0
  const tagBox = tagW ? B.tagGap + tagW : 0
  const markW = (size) => nameEms * size + tagBox
  const whole = (size, withTag = true) => ({ size: +Math.min(F.mark, size).toFixed(3), text: String(name), cut: false, tag: withTag ? tagW : 0 })
  const sized = (room) => whole((room - tagBox) / nameEms)
  const ctaEms = figtreeEms(cta) * 1.01
  const pillW = (p) => 2 * p.pad + ctaEms * p.size + PB_PILL_GAP + p.arrow
  const frame = { pad: B.pad, gap: B.gap }
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + figtreeEms(l) * B.link * 1.01, 0)
    // what the name may take at a spacing `t` of the way from the frame's (0) to the tightest (1)
    const at = (t) => {
      const pad = B.pad - t * (B.pad - B.padMin)
      const gap = B.gap - t * (B.gap - B.gapMin)
      const clear = B.clear - t * (B.clear - B.clearMin)
      return { pad, gap, room: F.W - pillW(PB_PILL) - 2 * clear - text - 2 * pad * links.length - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = markW(F.mark)
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= markW(F.floor) - 1e-9) {
      return { inline: true, links: true, pad: +fit.pad.toFixed(3), gap: +fit.gap.toFixed(3), pillGap: F.pillGap, pill: PB_PILL, mark: sized(fit.room) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const beside = (p) => F.W - pillW(p) - F.markClear - (inline ? 0 : B.burger + F.pillGap)
  const bar = { inline, links: false, ...frame, pillGap: F.pillGap }
  const tight = { ...PB_PILL, ...PB_PILL_TIGHT }
  if (markW(F.mark) <= beside(PB_PILL)) return { ...bar, pill: PB_PILL, mark: whole(F.mark) }
  if (markW(F.floor) <= beside(tight)) return { ...bar, pill: tight, mark: sized(beside(tight)) }
  if (nameEms * F.floor <= beside(tight)) return { ...bar, pill: tight, mark: whole(beside(tight) / nameEms, false) }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = B.stem
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < B.stem) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  const least = (keep >= chars.length ? nameEms : ems(stemmed(keep))) * F.floor
  const short = beside(tight) - least
  const pill = short >= 0 ? tight : { ...tight, size: +(tight.size + short / ctaEms).toFixed(3) }
  const room = Math.max(beside(tight), least)
  if (keep >= chars.length) return { ...bar, pill, mark: whole(room / nameEms, false) }
  while (keep + 1 < chars.length && ems(stemmed(keep + 1)) * F.floor <= room + 1e-9) keep += 1
  return { ...bar, pill, mark: { size: F.floor, text: stemmed(keep), cut: true, tag: 0 } }
}

// Paperback's layout-2 header bar (plans/paperback/layout-2.md, section 1; 208:63533 · 208:8362 · 208:12410): the name as a wordmark
// (Bricolage ExtraBold 26 / 22 / 19), the artist's links as plain Figtree Bold 15, one a section (`vm.barLinks`), spread between it and
// the yellow `Book now ↗` (the frame's justify-between), and, wherever they do not fit, the outlined `Menu` pill right of Book now (section
// call 1, user call 2026-12-14). The frames draw five links at 1440, three at 768 and none and no Book now at 390; the bar keeps every link
// or none and keeps Book now at 390 (call 2 A), so at 768 and 390 it is the name, Book now and Menu. In **frame** px, as `paperbackNavFit`.
// The 390 Book now takes the `Menu` pill's size (26.76 tall, Figtree Bold 11, 9.8 a side), so the bar keeps the frame's height.
const PB2_NAV = {
  desktop: { W: 1440 - 2 * 49, mark: 26, floor: 18, link: 15, gap: 28, gapMin: 16, clear: 28, clearMin: 16, pillGap: 10, pill: { h: 46, pad: 20, size: 15, gap: 10 } },
  tablet: { W: 768 - 2 * 26, mark: 22, floor: 16, link: 13, gap: 24.1, gapMin: 14, clear: 24, clearMin: 14, pillGap: 8.6, pill: { h: 39.59, pad: 17.2, size: 13, gap: 8.6 } },
  mobile: { W: 390 - 2 * 23.52, mark: 19, floor: 14, link: 11, gap: 16, gapMin: 10, clear: 12, clearMin: 8, pillGap: 6.86, pill: { h: 26.76, pad: 9.8, size: 11, gap: 6.86 } },
}
// Inter Bold's `↗︎` in em: the frames' pills set it after the label (Book now 129.31 = 20 + 68 + 10 + 11.31 + 20 at 15). EncoreSection's
// `PaperbackArrow2` draws it in a box this wide, and its `PB2_MENU` is this word: change one, change both.
export const PB2_ARROW_EM = 0.754
export const PB2_MENU = 'Menu'
// → { inline, links, gap, clear, pillGap, mark: { size, text, cut } }. `inline`: no menu button. At desktop, in order: the frame's
// spacing; tighter gaps; a smaller name, down to its floor; then the menu button. Without the links the name keeps its size while it
// fits, then sets smaller down to its floor, then ends in `…`.
export const paperback2NavFit = (bar) => paperbackPlainFit(PB2_NAV[bar.dev], bar)
// …and its layout 3's capsule (plans/paperback/layout-3.md, section 1; 208:20549 · 208:5357 · 208:8053): the same row and the same steps inside the
// capsule's own room, which is its width less its 3 px keylines and its paddings (1350 / 689.84 / 326.34 wide). The 768 frame draws three links and
// no menu and the 390 one no Book now; the bar keeps every link or none, and Book now, at every width (call 5).
const PB3_NAV = {
  desktop: { W: 1350 - 6 - 26 - 12, mark: 26, floor: 18, link: 15, gap: 28, gapMin: 16, clear: 24, clearMin: 16, pillGap: 10, pill: { h: 46, pad: 20, size: 15, gap: 10 } },
  tablet: { W: 689.84 - 6 - 22.4 - 10.3, mark: 22, floor: 16, link: 13, gap: 24.1, gapMin: 14, clear: 20.6, clearMin: 14, pillGap: 8.6, pill: { h: 39.59, pad: 17.2, size: 13, gap: 8.6 } },
  mobile: { W: 326.34 - 6 - 17.84 - 8.23, mark: 19, floor: 14, link: 11, gap: 16, gapMin: 10, clear: 12, clearMin: 8, pillGap: 6.86, pill: { h: 26.76, pad: 9.8, size: 11, gap: 6.86 } },
}
export const paperback3NavFit = (bar) => paperbackPlainFit(PB3_NAV[bar.dev], bar)
function paperbackPlainFit(F, { dev, name, links, cta }) {
  const P = F.pill
  const ems = pbNameEms
  const nameEms = ems(name)
  const pillW = 2 * P.pad + figtreeEms(cta, 0) * P.size * 1.01 + (cta ? P.gap : 0) + PB2_ARROW_EM * P.size
  const menuW = 2 * P.pad + 2 + figtreeEms(PB2_MENU, 0) * P.size * 1.02
  const whole = (size) => ({ size: +Math.min(F.mark, size).toFixed(3), text: String(name), cut: false })
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + figtreeEms(l, 0) * F.link * 1.01, 0)
    const at = (t) => {
      const gap = F.gap - t * (F.gap - F.gapMin)
      const clear = F.clear - t * (F.clear - F.clearMin)
      return { gap, clear, room: F.W - pillW - 2 * clear - text - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = nameEms * F.mark
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= nameEms * F.floor - 1e-9) {
      return { inline: true, links: true, gap: +fit.gap.toFixed(3), clear: +fit.clear.toFixed(3), pillGap: F.pillGap, mark: whole(fit.room / nameEms) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const room = F.W - pillW - F.clear - (inline ? 0 : menuW + F.pillGap)
  const bar = { inline, links: false, gap: F.gap, clear: F.clear, pillGap: F.pillGap }
  if (nameEms * F.floor <= room) return { ...bar, mark: whole(room / nameEms) }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = 4
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < 4) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  while (keep + 1 < chars.length && ems(stemmed(keep + 1)) * F.floor <= room + 1e-9) keep += 1
  return { ...bar, mark: { size: F.floor, text: stemmed(keep), cut: true } }
}

// Space Mono's width in ems (Midcentury's label and body face): MONOSPACED, 0.612 em an advance, tracked -3 % by the frames at
// every size (`Top Tracks` at 15 is 88 wide in the frame: 10 x 0.582 x 15 = 87.3), so a sum is a count. What the face lacks is
// drawn by a fallback: an ideograph at a full em; a combining mark adds nothing.
export const SPACE_MONO_ADVANCE = 0.612
export const spaceMonoEms = (text, track = -0.03) => [...String(text).normalize('NFC')].reduce((w, ch) => w + (/\p{M}/u.test(ch) ? 0
  : (PB_WIDE.test(ch) ? 1 : SPACE_MONO_ADVANCE) + track), 0)
// The wordmark's name in League Spartan's ems, as the frames draw it: upper-cased, tracked +0.5 %, 1 % over; a wide script's
// character at a full em.
const mcNameEms = (t) => {
  const up = String(t).toUpperCase()
  return (spartanEms(up) + 0.005 * [...up].length) * 1.01 + 0.4 * [...up].filter((ch) => PB_WIDE.test(ch)).length
}
// Midcentury's layout-1 header bar (plans/midcentury/layout-1.md, section 1; frames 208:35714 · 208:39600 · 208:41720): the mark
// and the name, the artist's links inline at desktop (Space Mono 15, rust), the outlined Book now, and the menu button right of it
// wherever the links are not inline. `headlinerNavFit`'s shape, in **frame** px, so one sum holds at every canvas and window width.
// The 390 bar is the 513-wide drawing at 0.76 (call 2): its mark, button and gaps are the 768's x 0.76, its name 18. Its frame draws
// no Book now; the phone keeps it (call 1), the 768 pill at the same 0.76 (`k`), 7.6 from the button.
const MC_NAV = {
  desktop: { W: 1440 - 2 * 48.96, k: 1, mark: 26, floor: 18, pillGap: 10, markClear: 16 },
  tablet: { W: 768 - 2 * 26.11, k: 1, mark: 26, floor: 18, pillGap: 10, markClear: 16 },
  mobile: { W: 390 - 2 * 18.24, k: 0.76, mark: 18, floor: 14, pillGap: 7.6, markClear: 10 },
}
const MC_NAV_BOX = {
  logo: 78 + 14,             // the mark (78 x 26) and the gap beside it, x k
  link: 15, pad: 4,          // the links' type, and each link's side padding
  gap: 18, gapMin: 6,        // between links' boxes: the frame's, and as tight as they go
  clear: 32, clearMin: 24,   // from the links to the name and to the pill (the frame leaves 230.89 either side)
  burger: 46,                // the menu button's box, x k
  stem: 4,                   // the fewest characters a cut name keeps before its …
}
// Book now (208:35736): a 2 px rust outline, 18 either side, the arrow's 16 frame 14 after the label, Space Mono 15; x `k`.
export const MC_PILL = { pad: 18, border: 2, gap: 14, arrow: 16, size: 15, h: 48 }
const mcPillW = (k, label) => k * (2 * (MC_PILL.pad + MC_PILL.border) + MC_PILL.gap + MC_PILL.arrow + spaceMonoEms(label) * MC_PILL.size * 1.01)
// → { inline, links, gap, pillGap, k, mark: { size, text, cut } }. `inline`: no menu button (the links, if the page has any, stand
// in the bar, spaced between the name and the pill as the frame stands them). At desktop, in order: the frame's spacing; tighter
// gaps; a smaller name; then no inline links and the menu button. Without links in the bar the name keeps its size while it fits,
// shrinks to its floor, then ends with `…`; the pill never yields.
export function midcenturyNavFit({ dev, name, links, cta }) {
  const F = MC_NAV[dev]
  const B = MC_NAV_BOX
  const nameEms = mcNameEms(name)
  const logo = B.logo * F.k
  const pill = mcPillW(F.k, cta)
  const whole = (size) => ({ size: +Math.min(F.mark, size).toFixed(3), text: String(name), cut: false })
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + spaceMonoEms(l) * B.link * 1.01 + 2 * B.pad, 0)
    // what the name may take at a spacing `t` of the way from the frame's (0) to the tightest (1)
    const at = (t) => {
      const gap = B.gap - t * (B.gap - B.gapMin)
      const clear = B.clear - t * (B.clear - B.clearMin)
      return { gap, room: F.W - pill - logo - 2 * clear - text - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = nameEms * F.mark
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= nameEms * F.floor - 1e-9) {
      return { inline: true, links: true, gap: +fit.gap.toFixed(3), pillGap: F.pillGap, k: F.k, mark: whole(fit.room / nameEms) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const room = Math.max(0, F.W - pill - logo - F.markClear - (inline ? 0 : B.burger * F.k + F.pillGap))
  const bar = { inline, links: false, gap: 0, pillGap: F.pillGap, k: F.k }
  if (nameEms * F.floor <= room) return { ...bar, mark: whole(room / nameEms) }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = B.stem
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < B.stem) keep += 1
  const stemmed = (n) => `${chars.slice(0, n).join('').trimEnd()}…`
  // a name no longer than the stem is never cut: it takes the size that fits it
  if (keep >= chars.length) return { ...bar, mark: { size: +(room / nameEms).toFixed(3), text: String(name), cut: false } }
  while (keep + 1 < chars.length && mcNameEms(stemmed(keep + 1)) * F.floor <= room + 1e-9) keep += 1
  const text = stemmed(keep)
  return { ...bar, mark: { size: +Math.min(F.floor, room / mcNameEms(text)).toFixed(3), text, cut: true } }
}

// Midcentury's layout-2 header bar (plans/midcentury/layout-2.md, section 1; 208:22880 · 208:3423 · 208:6454): the name alone as the
// wordmark (League Spartan Bold 26 / 22 / 18, no mark), the artist's links as plain Space Mono 15 in navy, one a section
// (`vm.barLinks`), spread between it and the outlined `Book now →` (the frame's justify-between, 28 between links), and, wherever
// they do not fit, the outlined `Menu` pill right of Book now (call 4 A, user call 2026-12-16). The frames draw five links at 1440,
// three at 768 and none and no Book now at 390; the bar keeps every link or none and keeps Book now at 390, so at 768 and 390 it is
// the name, Book now and Menu. In **frame** px, as `midcenturyNavFit`. The 390 Book now takes the `Menu` pill's box (31.42 tall,
// Space Mono 12, 9.8 a side), so the bar keeps the frame's height. `paperback2NavFit`'s shape.
const MC2_NAV = {
  desktop: { W: 1440 - 2 * 49, mark: 26, floor: 18, link: 15, gap: 28, gapMin: 16, clear: 28, clearMin: 16, pillGap: 10, pill: { h: 48, pad: 20, size: 15, gap: 10 } },
  tablet: { W: 768 - 2 * 26, mark: 22, floor: 16, link: 13, gap: 24.1, gapMin: 14, clear: 20.6, clearMin: 14, pillGap: 8.6, pill: { h: 41.59, pad: 17.2, size: 13, gap: 8.6 } },
  mobile: { W: 390 - 2 * 23.52, mark: 18, floor: 13, link: 12, gap: 16, gapMin: 10, clear: 10, clearMin: 8, pillGap: 6.86, pill: { h: 31.42, pad: 9.8, size: 12, gap: 6.86 } },
}
// The menu button's word: EncoreSection's `MC2_MENU` is this word, and `MidcenturyMenuPill` sets it. Change one, change both.
export const MC2_MENU = 'Menu'
// → { inline, links, gap, clear, pillGap, mark: { size, text, cut } }. `inline`: no menu button. At desktop, in order: the frame's
// spacing; tighter gaps; a smaller name, down to its floor; then the menu button. Without the links the name keeps its size while it
// fits, then sets smaller down to its floor, then ends in `…`. The pills are a 1 px outline each (stated in px, so 2 in the sum).
export function midcentury2NavFit({ dev, name, links, cta }) {
  const F = MC2_NAV[dev]
  const P = F.pill
  const nameEms = mcNameEms(name)
  // the label, the gap and the typed `→` (one Space Mono advance)
  const pillW = 2 * P.pad + 2 + spaceMonoEms(cta) * P.size * 1.01 + (cta ? P.gap : 0) + spaceMonoEms('→') * P.size
  const menuW = 2 * P.pad + 2 + spaceMonoEms(MC2_MENU) * P.size * 1.01
  const whole = (size) => ({ size: +Math.min(F.mark, size).toFixed(3), text: String(name), cut: false })
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + spaceMonoEms(l) * F.link * 1.01, 0)
    const at = (t) => {
      const gap = F.gap - t * (F.gap - F.gapMin)
      const clear = F.clear - t * (F.clear - F.clearMin)
      return { gap, clear, room: F.W - pillW - 2 * clear - text - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = nameEms * F.mark
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= nameEms * F.floor - 1e-9) {
      return { inline: true, links: true, gap: +fit.gap.toFixed(3), clear: +fit.clear.toFixed(3), pillGap: F.pillGap, mark: whole(fit.room / nameEms) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const room = Math.max(0, F.W - pillW - F.clear - (inline ? 0 : menuW + F.pillGap))
  const bar = { inline, links: false, gap: F.gap, clear: F.clear, pillGap: F.pillGap }
  if (nameEms * F.floor <= room) return { ...bar, mark: whole(room / nameEms) }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = 4
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < 4) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  // a name no longer than the stem is never cut: it takes the size that fits it
  if (keep >= chars.length) return { ...bar, mark: { size: +(room / nameEms).toFixed(3), text: String(name), cut: false } }
  while (keep + 1 < chars.length && mcNameEms(stemmed(keep + 1)) * F.floor <= room + 1e-9) keep += 1
  const text = stemmed(keep)
  return { ...bar, mark: { size: +Math.min(F.floor, room / mcNameEms(text)).toFixed(3), text, cut: true } }
}

// Headliner's layout-2 header bar (plans/headliner/layout-2.md, section 1; 208:11476 · 208:18864 · 208:23847): the name alone as the wordmark
// (Anton 26 / 22 / 19, no red square), the artist's links as plain Anton 15 in black, one a section (`vm.barLinks`), spread between it and the
// solid `Book now ↗` (the frame's justify-between, 28 between links), and, wherever they do not fit, the outlined `Menu` box right of Book now.
// The frames draw five links at 1440, three at 768 and none and no Book now at 390; the bar keeps every link or none and keeps Book now at
// 390, so at 768 and 390 it is the name, Book now and Menu. In **frame** px, as `headlinerNavFit`. The 390 Book now takes the `Menu` box's
// measures (31.36 tall, Anton 12, 9.8 a side), so the bar keeps the frame's height; the 768 Menu takes Book now's. `midcentury2NavFit`'s shape.
const HL2_NAV = {
  desktop: { W: 1440 - 2 * 44, mark: 26, floor: 18, link: 15, gap: 28, gapMin: 18, clear: 28, clearMin: 18, pillGap: 10, pill: { pad: 20, size: 15, gap: 10, arrow: 11.94 } },
  tablet: { W: 768 - 2 * 37.8, mark: 22, floor: 16, link: 13, gap: 24.1, gapMin: 16, clear: 20, clearMin: 14, pillGap: 8.6, pill: { pad: 17.2, size: 13, gap: 8.6, arrow: 10.25 } },
  mobile: { W: 390 - 2 * 30.18, mark: 19, floor: 14, link: 12, gap: 16, gapMin: 10, clear: 10, clearMin: 8, pillGap: 6.86, pill: { pad: 9.8, size: 12, gap: 6.86, arrow: 9.8 } },
}
// The menu button's word: EncoreSection's `HL2_MENU` is this word, and `HeadlinerMenuBox` sets it. Change one, change both.
export const HL2_MENU = 'Menu'
// What a fallback face draws wider than Anton's own advance (an ideograph at a full em) is added, as `OWN_BAR.Headliner` adds it.
const hl2NameEms = (t) => antonRunEms(t, -0.005) * 1.01 + wideCount(t) * 0.5
const hl2LabelEms = (t) => antonRunEms(t, 0.02) * 1.01 + wideCount(t) * 0.5
export function headliner2NavFit({ dev, name, links, cta }) {
  const F = HL2_NAV[dev]
  const P = F.pill
  const nameEms = hl2NameEms(name)
  const pillW = 2 * P.pad + hl2LabelEms(cta) * P.size + (cta ? P.gap : 0) + P.arrow
  const menuW = 2 * P.pad + 2 + hl2LabelEms(HL2_MENU) * P.size
  const whole = (size) => ({ size: +Math.min(F.mark, size).toFixed(3), text: String(name), cut: false })
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + hl2LabelEms(l) * F.link, 0)
    const at = (t) => {
      const gap = F.gap - t * (F.gap - F.gapMin)
      const clear = F.clear - t * (F.clear - F.clearMin)
      return { gap, clear, room: F.W - pillW - 2 * clear - text - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = nameEms * F.mark
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= nameEms * F.floor - 1e-9) {
      return { inline: true, links: true, gap: +fit.gap.toFixed(3), clear: +fit.clear.toFixed(3), pillGap: F.pillGap, mark: whole(fit.room / nameEms) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const room = Math.max(0, F.W - pillW - F.clear - (inline ? 0 : menuW + F.pillGap))
  const bar = { inline, links: false, gap: F.gap, clear: F.clear, pillGap: F.pillGap }
  if (nameEms * F.floor <= room) return { ...bar, mark: whole(room / nameEms) }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = 4
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < 4) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  // a name no longer than the stem is never cut: it takes the size that fits it
  if (keep >= chars.length) return { ...bar, mark: { size: +(room / nameEms).toFixed(3), text: String(name), cut: false } }
  while (keep + 1 < chars.length && hl2NameEms(stemmed(keep + 1)) * F.floor <= room + 1e-9) keep += 1
  const text = stemmed(keep)
  return { ...bar, mark: { size: +Math.min(F.floor, room / hl2NameEms(text)).toFixed(3), text, cut: true } }
}
// Backline's layout-2 header bar (plans/backline/layout-2.md, section 1; 208:50629 · 208:49541 · 208:57769): the name as the wordmark (TT2020 26 /
// 22 / 19 and its dot, a cell of its own), the artist's links as plain Archivo 15 in ink, one a section (`vm.barLinks`), spread between it and
// the ink `Book now →` (the frame's justify-between, 28 between links), and, wherever they do not fit, the outlined `Menu` box right of Book now.
// The frames draw five links at 1440, three at 768 and none and no Book now at 390; the bar keeps every link or none and keeps Book now at 390.
// In **frame** px, `headliner2NavFit`'s shape. The 390 Book now takes the `Menu` box's measures (27.44 tall, 9.8 a side), the 768 Menu Book now's.
const BL2_NAV = {
  desktop: { W: 1440 - 2 * 49, mark: 26, floor: 18, link: 15, gap: 28, gapMin: 18, clear: 28, clearMin: 18, pillGap: 10, pill: { pad: 20, size: 15, gap: 10, arrow: 15.75 } },
  tablet: { W: 768 - 2 * 26, mark: 22, floor: 16, link: 13, gap: 24.1, gapMin: 16, clear: 20, clearMin: 14, pillGap: 8.6, pill: { pad: 17.2, size: 13, gap: 8.6, arrow: 13.55 } },
  mobile: { W: 390 - 2 * 23.52, mark: 19, floor: 14, link: 12, gap: 16, gapMin: 10, clear: 10, clearMin: 8, pillGap: 6.86, pill: { pad: 9.8, size: 12, gap: 6.86, arrow: 12.74 } },
}
// The menu button's word: EncoreSection's `BL2_MENU` is this word, and `BacklineMenuBox` sets it. Change one, change both.
export const BL2_MENU = 'Menu'
// …a letter TT2020 lacks at the width the fallback face draws it (also the hero's name's words, `sectionVm`).
export const bl2NameEms = (t) => ttEms(t) + wideCount(t) * 0.5 + cyrCount(t) * 0.1
const bl2LabelEms = (t) => archivoBlEms(t, 0.05) * 1.01
export function backline2NavFit({ dev, name, links, cta }) {
  const F = BL2_NAV[dev]
  const P = F.pill
  const nameEms = bl2NameEms(name) + ttEms('.')
  const pillW = 2 * P.pad + bl2LabelEms(cta) * P.size + (cta ? P.gap : 0) + P.arrow
  const menuW = 2 * P.pad + 2 + bl2LabelEms(BL2_MENU) * P.size
  const whole = (size) => ({ size: +Math.min(F.mark, size).toFixed(3), text: String(name), cut: false })
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + bl2LabelEms(l) * F.link, 0)
    const at = (t) => {
      const gap = F.gap - t * (F.gap - F.gapMin)
      const clear = F.clear - t * (F.clear - F.clearMin)
      return { gap, clear, room: F.W - pillW - 2 * clear - text - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = nameEms * F.mark
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= nameEms * F.floor - 1e-9) {
      return { inline: true, links: true, gap: +fit.gap.toFixed(3), clear: +fit.clear.toFixed(3), pillGap: F.pillGap, mark: whole(fit.room / nameEms) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const room = Math.max(0, F.W - pillW - F.clear - (inline ? 0 : menuW + F.pillGap))
  const bar = { inline, links: false, gap: F.gap, clear: F.clear, pillGap: F.pillGap }
  if (nameEms * F.floor <= room) return { ...bar, mark: whole(room / nameEms) }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = 4
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < 4) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  // a name no longer than the stem is never cut: it takes the size that fits it
  if (keep >= chars.length) return { ...bar, mark: { size: +(room / nameEms).toFixed(3), text: String(name), cut: false } }
  while (keep + 1 < chars.length && bl2NameEms(stemmed(keep + 1)) * F.floor <= room + 1e-9) keep += 1
  const text = stemmed(keep)
  return { ...bar, mark: { size: +Math.min(F.floor, room / bl2NameEms(text)).toFixed(3), text, cut: true } }
}
// Lattice's layout-2 header bar (plans/lattice/layout-2.md, session 0; 208:4348 · 208:9436 · 208:13370): the name alone as the wordmark (the wide Archivo 20 /
// 20 / 18, tracked -4.2 %, no nine-dot mark and no rule), the artist's links as plain Azeret Mono 15, one a section (`vm.barLinks`), spread between it and the
// pale solid `Book now →`, and, wherever they do not fit, the outlined `Menu` box right of Book now. The frames draw five links at 1440, three at 768 and none and
// no Book now at 390; the bar keeps every link or none and keeps Book now at 390 (call 4). In **frame** px, `backline2NavFit`'s shape. The 390 Book now takes
// the `Menu` box's measures (27.76 tall, Azeret 12, 9.8 a side), the 768 Menu Book now's. `EncoreBuilder` reads it once the header joins `LT2_STAGES` (section 1).
const LT2_NAV = {
  desktop: { W: 1440 - 2 * 44, mark: 20, floor: 15, link: 15, gap: 28, gapMin: 18, clear: 28, clearMin: 18, pillGap: 10, pill: { pad: 22, size: 13, gap: 10, arrow: 8.48 } },
  tablet: { W: 768 - 2 * 37.8, mark: 20, floor: 15, link: 13, gap: 24.1, gapMin: 16, clear: 20, clearMin: 14, pillGap: 8.6, pill: { pad: 18.9, size: 11, gap: 8.6, arrow: 8.3 } },
  mobile: { W: 390 - 2 * 30.18, mark: 18, floor: 14, link: 12, gap: 16, gapMin: 10, clear: 10, clearMin: 8, pillGap: 6.86, pill: { pad: 9.8, size: 12, gap: 6.86, arrow: 7.8 } },
}
// The menu button's word, which the section's `Menu` box sets.
export const LT2_MENU = 'Menu'
// The name's word in ems, in capitals at the frames' -4.2 %: the frames' own ink agrees with the table less it (-2.9 to -5 % on seven of eight heads, session 0).
export const lt2NameEms = (t) => (latticeEms(t) - 0.042 * [...String(t)].length + wideCount(t) * 0.2) * 1.01
// …and a word a heading is fitted to, with what the table counts at 0.8 and the face or its fallback draws wider (measured at 1000 px, 2026-12-23).
const LT2_WIDER = { '…': 0.09, 'Æ': 0.36, 'Œ': 0.61, 'Ø': 0.11, 'Ж': 0.13, 'Ш': 0.12, 'Щ': 0.14, 'Ы': 0.09, 'Ю': 0.21, 'Ψ': 0.04 }
export const lt2WordEms = (w) => lt2NameEms(w) + [...String(w).toUpperCase()].reduce((n, ch) => n + (LT2_WIDER[ch] ?? 0), 0)
// A label at the frames' 5 % tracking, where layout 1's is 4 (`monoEms`).
export const lt2LabelEms = (t) => monoEms(t) + 0.01 * [...String(t)].length
export function lattice2NavFit({ dev, name, links, cta }) {
  const F = LT2_NAV[dev]
  const P = F.pill
  const nameEms = lt2NameEms(name)
  const pillW = 2 * P.pad + lt2LabelEms(cta) * P.size + (cta ? P.gap : 0) + P.arrow
  const menuW = 2 * P.pad + 2 + lt2LabelEms(LT2_MENU) * P.size
  const whole = (size) => ({ size: +Math.min(F.mark, size).toFixed(3), text: String(name), cut: false })
  if (dev === 'desktop' && links.length) {
    const text = links.reduce((w, l) => w + lt2LabelEms(l) * F.link, 0)
    const at = (t) => {
      const gap = F.gap - t * (F.gap - F.gapMin)
      const clear = F.clear - t * (F.clear - F.clearMin)
      return { gap, clear, room: F.W - pillW - 2 * clear - text - gap * (links.length - 1) }
    }
    const loose = at(0)
    const tight = at(1)
    const full = nameEms * F.mark
    const t = loose.room >= full ? 0 : tight.room >= full ? (full - loose.room) / (tight.room - loose.room) : 1
    const fit = at(t)
    if (fit.room >= nameEms * F.floor - 1e-9) {
      return { inline: true, links: true, gap: +fit.gap.toFixed(3), clear: +fit.clear.toFixed(3), pillGap: F.pillGap, mark: whole(fit.room / nameEms) }
    }
  }
  const inline = dev === 'desktop' && !links.length
  const room = Math.max(0, F.W - pillW - F.clear - (inline ? 0 : menuW + F.pillGap))
  const bar = { inline, links: false, gap: F.gap, clear: F.clear, pillGap: F.pillGap }
  if (nameEms * F.floor <= room) return { ...bar, mark: whole(room / nameEms) }
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = 4
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < 4) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  // a name no longer than the stem is never cut: it takes the size that fits it
  if (keep >= chars.length) return { ...bar, mark: { size: +(room / nameEms).toFixed(3), text: String(name), cut: false } }
  while (keep + 1 < chars.length && lt2NameEms(stemmed(keep + 1)) * F.floor <= room + 1e-9) keep += 1
  const text = stemmed(keep)
  return { ...bar, mark: { size: +Math.min(F.floor, room / lt2NameEms(text)).toFixed(3), text, cut: true } }
}
// Whether the layout-2 hero draws its block arrow (208:11472, desktop alone; user call, 2026-12-18: dropped where the copy reaches it). It stands
// 589.59 frame px right of the copy's edge, beside the availability line's foot and the name's first line, so both have to end 20 short of
// it. `k` is the name's fitted share of its 236 (`titleK`), `line` what the availability line prints after its disc (1.17em with its gap).
const HL2_ARROW = { x: 589.59, clear: 20, name: 236, W: 778.69, line: 17 }
export function headliner2Arrow({ name, k = 1, line }) {
  const A = HL2_ARROW
  const size = A.name * k
  const space = antonRunEms(' ', -0.005)
  let first = 0
  for (const w of String(name).split(/\s+/).filter(Boolean)) {
    const next = first + (first ? space : 0) + hl2NameEms(w)
    if (first && next * size > A.W) break
    first = next
  }
  const room = A.x - A.clear
  return first * size <= room && (!line || (hl2LabelEms(line) + 1.17) * A.line <= room)
}

// Whether Lattice's layout-2 hero draws its crosshair (208:4350, desktop alone). It stands 589.59 frame px right of the copy's edge and ends 74.5
// under the row's top, over the availability line on the seeds. The copy is centred on its 649 row, so longer copy lifts its first lines to the
// mark's height. The mark goes once the availability line would end within 20 of it, or once the name's first line would and the copy is tall
// enough to lift that line beside it (Headliner's arrow rule, less the names that stay clear below). `sub`'s lines are counted long, at 44 letters.
const LT2_CROSS = { x: 589.59, foot: 74.5, clear: 20, row: 649, name: 132, lh: 0.961, W: 778.69 }
export function lattice2Cross({ name, k = 1, split, line, sub = '' }) {
  const A = LT2_CROSS
  const room = A.x - A.clear
  if (line && (lt2LabelEms(line) + 1.38) * 17 > room) return false
  const size = A.name * k
  const widths = []
  for (const w of String(name).split(/\s+/).filter(Boolean)) {
    const next = widths.length ? widths.at(-1) + lt2NameEms(` ${w}`) : 0
    if (!widths.length || split || next * size > A.W) widths.push(lt2NameEms(w))
    else widths[widths.length - 1] = next
  }
  if (!widths.length || widths[0] * size <= room) return true
  const lead = line ? 20.4 + 16 : 0
  const subLines = sub ? String(sub).split('\n').reduce((n, t) => n + Math.max(1, Math.ceil(t.length / 44)), 0) : 0
  const tall = lead + widths.length * size * A.lh + (subLines ? 16 + subLines * 27 : 0) + 16 + 46
  return (A.row - tall) / 2 + lead > A.foot
}
// Layout 2's bio draws the same mark (208:4405, desktop alone), 383 frame px right of the label's edge and level with it: it goes once the label would end
// within 20 of it (user call, 2026-12-23). Capitals clear its foot by 5 px, so the heading takes it away only where it stands higher: with the label emptied,
// or with an accent or an ideograph in it, and wide enough to reach the mark.
export function lattice2BioCross({ label, heading }) {
  const room = 432 - 49 - 20
  if (label && lt2LabelEms(label) * 15 > room) return false
  const h = String(heading ?? '')
  const high = !label || /\p{M}/u.test(h.normalize('NFD')) || wideCount(h) > 0
  return !high || lt2NameEms(h) * 67 <= room
}
// Layout 2's media stands a small grid of dots over the right of its list (208:4576 · 208:9648 · 208:13573), and it goes, the crosshair's rule, where the list's
// label or heading would end within 12 of it. The label's line is the grid's height narrow and ends a pixel over it at 1440; the heading's is at 1440, and
// narrow only with the label emptied. `x` is the first dot's edge from the label's; `mark` what stands before the label's words, the number's brackets aside.
const LT2_DOTS = {
  desktop: { x: 236.1, label: 7, mark: 34, h3: 25, low: true },
  tablet: { x: 633, label: 9, mark: 45, h3: 32 },
  mobile: { x: 169.3, label: 9, mark: 40, h3: 27 },
}
export function lattice2MediaDots({ dev, no, label, heading }) {
  const A = LT2_DOTS[dev]
  const room = A.x - 12
  if (label && (lt2LabelEms(label) + (no ? 4.9 : 0)) * A.label + A.mark > room) return false
  return !((A.low || !label) && heading && lt2NameEms(heading) * A.h3 > room)
}

// Lattice's, Paperback's, Headliner's and Backline's desktop bar at header layouts 2 to 4 (plans/sticky-nav.md, phase 3): the
// classic five's two shapes, with their own wordmarks, faces and Book Now. `classicNavFit` and `centredNavFit` hand these four
// over to the two functions below, which return what `DeskBar` and `CentredBar` read, plus `mark`. No frame draws these bars.
// Every measure here is the template's layout-1 bar's, in frame px, and is drawn at x 0.82 (`OWN_BAR_K`; EncoreSection's `ownU`):
// `link` / `linkFloor` the links' and Listen's type, `gap` the layout-4 links' spacing, `name` / `nameFloor` the wordmark's,
// `mark` its width beside the name, `dot` what Backline's dot adds to a whole name (in ems), `pillH` Book Now's height, and the
// three sums: `links` and `nameEms` in ems, 1% over, and `cta`, Book Now's width. The name never takes a second line: it shrinks
// to its floor, then ends with `…`, and where four letters have no room the bar is the menu button.
const OWN_BAR_K = 0.82
// Kept free in both shapes: the sums run a few px short on some names.
const OWN_SLACK = 6
// What a fallback face draws wider than Anton's or TT2020's own advance: an ideograph at a full em, and (TT2020 only) Cyrillic.
const wideCount = (t) => [...String(t)].filter((ch) => PB_WIDE.test(ch)).length
// The runs a line cannot break inside: words, and each Han, kana or Hangul character by itself, since those scripts wrap between any two (a Japanese review
// has no spaces, so split at spaces alone it is one word and sets at 8 px on a phone).
// (Matched, not split at a lookbehind: an older Safari cannot parse one, and this module loads on every page.)
const PB_RUN = new RegExp(`${PB_WIDE.source}|(?:(?!${PB_WIDE.source})\\S)+`, 'gu')
export const unbrokenRuns = (t) => String(t).match(PB_RUN) ?? []
const cyrCount = (t) => String(t).match(/\p{Script=Cyrillic}/gu)?.length ?? 0
const OWN_BAR = {
  Lattice: {
    link: 12, linkFloor: 12, gap: 24, name: 12, nameFloor: 10, mark: () => LT_NAV_BOX.mark, dot: 0, pillH: 44,
    links: (t) => monoEms(t) * 1.01, nameEms: (t) => monoEms(t) || 0.69,
    cta: (t) => 2 * LT_PILL.pad + LT_PILL.gap + (monoEms(t) + monoEms('→')) * LT_PILL.size,
  },
  Paperback: {
    link: 16, linkFloor: 14.64, gap: 28, name: 30, nameFloor: 20, mark: () => 0, dot: 0, pillH: 48,
    links: (t) => figtreeEms(t) * 1.01, nameEms: (t) => pbNameEms(t) * 1.02,
    cta: (t) => 2 * PB_PILL.pad + figtreeEms(t) * 1.01 * PB_PILL.size + PB_PILL_GAP + PB_PILL.arrow,
  },
  Headliner: {
    link: 16, linkFloor: 14.64, gap: 26, name: 24, nameFloor: 18, mark: (logo) => (logo ? HL_NAV_BOX.logo : 0), dot: 0, pillH: 46,
    links: (t) => antonRunEms(t, 0.02) * 1.01, nameEms: (t) => antonRunEms(t, -0.005) * 1.01 + wideCount(t) * 0.5,
    cta: (t) => 2 * HL_PILL.pad + HL_PILL.gap + HL_PILL_FIXED + antonRunEms(t, 0.02) * 1.01 * HL_PILL.size,
  },
  // Midcentury's (section 1): the mark and its gap beside the name, Space Mono links 26 apart text to text (the frame's 18 between
  // boxes padded 4), the outlined Book now.
  Midcentury: {
    link: 15, linkFloor: 13, gap: 26, name: 26, nameFloor: 18, mark: () => MC_NAV_BOX.logo, dot: 0, pillH: MC_PILL.h,
    links: (t) => spaceMonoEms(t) * 1.01, nameEms: mcNameEms, cta: (t) => mcPillW(1, t),
  },
  Backline: {
    link: 14, linkFloor: 14, gap: 32, name: 30, nameFloor: 18, mark: () => 0, dot: TT2020_ADVANCE - 0.045, pillH: 46,
    links: (t) => archivoBlEms(t) * 1.01, nameEms: (t) => ttEms(t) + wideCount(t) * 0.5 + cyrCount(t) * 0.1,
    cta: (t) => archivoBlEms(t) * BL_NAV_BOX.link * 1.01 + BL_NAV_BOX.pill,
  },
}
// The wordmark's name in `room` canvas px: `size` in frame px, `width` in canvas px, or null where not even a stem has room.
function ownMark(O, name, room) {
  const floor = O.nameFloor * OWN_BAR_K
  const out = (size, text, cut, ems) => ({ size: +(size / OWN_BAR_K).toFixed(3), text, cut, tag: 0, width: ems * size })
  const whole = O.nameEms(name) + O.dot
  const size = Math.min(O.name * OWN_BAR_K, room / whole)
  if (size >= floor - 1e-9) return out(size, String(name), false, whole)
  // the four are characters that print: a canvas click and the panel's focus box match a cut name by such a stem
  const chars = [...String(name)]
  let keep = 4
  while (keep < chars.length && chars.slice(0, keep).join('').replace(/\s/g, '').length < 4) keep += 1
  const stemmed = (k) => `${chars.slice(0, k).join('').trimEnd()}…`
  if (keep >= chars.length || O.nameEms(stemmed(keep)) * floor > room) return null
  while (keep + 1 < chars.length && O.nameEms(stemmed(keep + 1)) * floor <= room) keep += 1
  return out(floor, stemmed(keep), true, O.nameEms(stemmed(keep)))
}
const ownPx = (v) => `${+v.toFixed(2)}px`
// Layout 4: the wordmark, the links and Book Now in a capsule 60.68 high, the classic one's height, inset from the pill's end by
// what the pill leaves of it above and below.
function ownDeskFit({ theme, pageW, name, links, cta, logo }) {
  const O = OWN_BAR[theme]
  const k = OWN_BAR_K
  const [max, floor, gap, mark, pillH] = [O.link * k, O.linkFloor * k, O.gap * k, O.mark(logo) * k, O.pillH * k]
  const n = links.length
  const labels = links.reduce((w, l) => w + O.links(l), 0)
  const end = (60.68 - pillH) / 2
  const content = Math.min(pageW || 1180, 1180) - 2 * 45.92 - 16.4 - end
  // the halves' 24.6 and the 19 before the pill
  const room = content - OWN_SLACK - mark - 24.6 - 19 - O.cta(cta) * k - (n ? labels * floor + NAV_BAR_GAP_MIN * (n - 1) : 0)
  const m = ownMark(O, name, room)
  // Lattice's rule after the name takes what the row leaves over at the frame's spacing, up to its 64.
  const spare = m ? room - m.width - (n ? labels * (max - floor) + (gap - NAV_BAR_GAP_MIN) * (n - 1) : 0) - LT_NAV_BOX.ruleGap * k : 0
  return {
    inline: !!m,
    gap: n > 1 ? `clamp(${ownPx(NAV_BAR_GAP_MIN)}, calc((100cqi - ${ownPx(labels * max)}) / ${n - 1}), ${ownPx(gap)})` : '0px',
    size: n ? `clamp(${ownPx(floor)}, calc((100cqi - ${ownPx(NAV_BAR_GAP_MIN * (n - 1))}) / ${+labels.toFixed(3)}), ${ownPx(max)})` : ownPx(max),
    mark: m ?? { size: O.name, text: String(name), cut: false, tag: 0 },
    rule: theme === 'Lattice' && spare >= LT_NAV_BOX.ruleMin * k ? +Math.min(LT_NAV_BOX.rule, spare / k).toFixed(2) : 0,
    end: ownPx(end),
  }
}
// Layouts 2 and 3: the links' capsule, the wordmark centred, Listen and Book Now. The boxes beside the type are `CentredBar`'s:
// the capsule's padding and its fixed 14.76 between links, the row's two gaps, and the gap beside Listen.
function ownCentredFit({ theme, design, pageW, name, links, listen, cta, logo }) {
  const O = OWN_BAR[theme]
  const k = OWN_BAR_K
  const l = design - 1
  const [max, floor, mark] = [O.link * k, O.linkFloor * k, O.mark(logo) * k]
  const n = links.length
  const ems = links.reduce((w, label) => w + O.links(label), 0)
  const capsule = n ? CENTRED_BOX.capsule[l] + Math.max(0, n - 1) * NAV_BAR_GAP_MIN : 0
  const word = String(listen).trim()
  const rest = capsule + CENTRED_BOX.gaps[l] + O.cta(cta) * k + (word ? CENTRED_BOX.listenGap[l] + O.links(word) * max : 0)
  const room = Math.min(pageW || 1180, 1180) - [91.81, 85.25][l] - OWN_SLACK - rest - (n ? ems * floor : 0) - mark
  const m = ownMark(O, name, room)
  const markW = mark + (m?.width ?? 0)
  const size = n ? `clamp(${ownPx(floor)}, calc((100cqi - ${ownPx(rest + markW)}) / ${+ems.toFixed(3)}), ${ownPx(max)})` : ownPx(max)
  return {
    inline: !!m,
    size, gap: ownPx(NAV_BAR_GAP_MIN),
    cell: n ? `min(calc(${+ems.toFixed(3)} * ${size} + ${ownPx(capsule)}), calc(100cqi - ${ownPx(rest - capsule + markW)}))` : '0px',
    listen: !!word, listenSize: ownPx(max),
    mark: m ?? { size: O.name, text: String(name), cut: false, tag: 0 },
    rule: 0,
  }
}

/* ------------------------------------------------------------------ *
 * Lattice's dot field (plans/lattice/layout-1.md, *Settled in section 1*).
 * The frames lay a dot canvas of the hero's own size over the photograph: 560
 * dots at 1440 x 750, 831 at 768 x 750 (a CROP at 0.6703, so 483 show) and 436 at
 * 390 x 750. It is NOT a regular lattice under a shear: the rows bow (the pitch
 * runs 106 to 114 along one row, the step 0.7 to 2.4), so each width is its own
 * set of centroids, read off the frame's 2x raster (connected components,
 * alpha-weighted) with the tablet's crop baked in. `p` is a path of
 * zero-length subpaths in quarter-pixel units (viewBox w x 4 by 3000), `r` the
 * stroke radius in css px and `o` the opacity; four buckets by dot area. Checked
 * against the rasters at 2x: ink mass 1.00 / 0.98 / 1.00, 8-px block correlation
 * .977 / .961 / .973.
 * ------------------------------------------------------------------ */
const LATTICE_DOTS = {
  desktop: { w: 1440, b: [
    { r: 0.9, o: 0.64, p: 'M1200 1h0M2371 1141h0M2171 1145h0M1971 1149h0M2775 1282h0M2974 1281h0M2576 1283h0M2377 1286h0M2179 1289h0M1980 1293h0M1781 1298h0M1582 1305h0M2580 1428h0M2779 1427h0M2977 1426h0M3176 1427h0M2383 1430h0M2185 1433h0M1987 1438h0M1789 1443h0M1590 1450h0M1391 1457h0M2781 1572h0M2979 1572h0M2584 1573h0M3177 1573h0M2387 1575h0M3376 1576h0M2189 1578h0M1992 1583h0M1795 1588h0M1597 1595h0M1399 1603h0M1200 1612h0M2783 1717h0M2981 1718h0M2586 1718h0M3178 1720h0M2390 1720h0M2193 1723h0M3377 1723h0M1996 1728h0M1799 1734h0M1602 1741h0M1404 1749h0M1206 1759h0M1007 1770h0M1 1846h0M2588 1864h0M2785 1863h0M2391 1866h0M2982 1864h0M3179 1866h0M2195 1869h0M3377 1870h0M1999 1874h0M3576 1875h0M1802 1880h0M1605 1887h0M1408 1896h0M1210 1906h0M1012 1918h0M2785 2010h0M2392 2012h0M2589 2010h0M2982 2011h0M3179 2014h0M2196 2015h0M3377 2018h0M2000 2020h0M3576 2024h0M1803 2026h0M1607 2034h0M1410 2043h0M1212 2053h0M1014 2066h0M2588 2157h0M2785 2157h0M2392 2159h0M2982 2159h0M2196 2162h0M3179 2162h0M1999 2167h0M3377 2167h0M1803 2173h0M1606 2181h0M1409 2190h0M1212 2201h0M1014 2214h0M2587 2305h0M2784 2305h0M2390 2306h0M2981 2307h0M2194 2309h0M3179 2311h0M1998 2314h0M3377 2316h0M1801 2321h0M1604 2329h0M1407 2339h0M1210 2350h0M1012 2363h0M2585 2453h0M2782 2454h0M2388 2455h0M2191 2458h0M2980 2456h0M3178 2460h0M1994 2463h0M3376 2466h0M1797 2469h0M1600 2478h0M1403 2488h0M1205 2500h0M2582 2603h0M2780 2604h0M2384 2604h0M2187 2607h0M2978 2606h0M1990 2612h0M3176 2611h0M1792 2619h0M1595 2627h0M1397 2638h0M1199 2650h0M2578 2754h0M2380 2755h0M2776 2755h0M2181 2758h0M2975 2758h0M1983 2762h0M0 2766h0M1785 2769h0M1587 2778h0M2573 2906h0M2374 2907h0M2175 2909h0M1976 2914h0M1777 2921h0M1578 2929h0' },
    { r: 0.93, o: 0.66, p: 'M2549 705h0M2345 708h0M2141 711h0M1937 715h0M2962 846h0M3166 845h0M2759 848h0M2557 850h0M2355 853h0M2152 856h0M1950 860h0M1747 864h0M1544 870h0M1341 875h0M2967 991h0M3169 991h0M3372 991h0M3575 992h0M2765 992h0M2564 994h0M2363 997h0M2162 1000h0M1961 1004h0M1760 1009h0M1559 1015h0M1357 1021h0M1154 1028h0M951 1035h0M3172 1136h0M2771 1137h0M2971 1136h0M3373 1137h0M2571 1139h0M3575 1139h0M3778 1141h0M1771 1154h0M1571 1159h0M1370 1166h0M1169 1174h0M967 1182h0M764 1191h0M3174 1282h0M3374 1283h0M3575 1285h0M3777 1289h0M3980 1293h0M1382 1312h0M1182 1320h0M981 1329h0M779 1339h0M576 1350h0M3375 1429h0M3575 1432h0M3776 1436h0M3978 1442h0M1192 1466h0M992 1476h0M791 1486h0M589 1498h0M3575 1579h0M3776 1584h0M3977 1591h0M4179 1598h0M1001 1623h0M801 1634h0M599 1647h0M397 1661h0M3576 1727h0M3775 1733h0M3976 1740h0M4178 1748h0M808 1782h0M607 1796h0M406 1811h0M3775 1882h0M3975 1890h0M4177 1899h0M813 1931h0M613 1945h0M412 1961h0M3775 2031h0M3975 2040h0M4176 2050h0M815 2079h0M615 2095h0M415 2112h0M3576 2173h0M3775 2181h0M3975 2191h0M4176 2202h0M815 2229h0M616 2245h0M415 2263h0M214 2283h0M3576 2323h0M3775 2332h0M3976 2342h0M4177 2355h0M813 2379h0M614 2395h0M413 2414h0M3575 2474h0M3775 2483h0M3976 2495h0M4178 2508h0M1007 2513h0M809 2529h0M609 2547h0M409 2566h0M208 2588h0M3376 2617h0M3575 2626h0M3776 2636h0M3977 2648h0M4180 2663h0M1001 2664h0M802 2680h0M602 2699h0M402 2719h0M3175 2763h0M3375 2770h0M3575 2779h0M1389 2788h0M3777 2790h0M1190 2801h0M3979 2803h0M992 2816h0M792 2833h0M592 2851h0M392 2872h0M2772 2907h0M2972 2911h0M3173 2916h0M3374 2923h0M3575 2933h0M1379 2940h0M3777 2945h0M1180 2953h0M980 2968h0M780 2985h0' },
    { r: 0.96, o: 0.69, p: 'M2938 263h0M2727 267h0M2517 270h0M2307 273h0M2097 277h0M1887 280h0M1677 284h0M1467 288h0M3363 405h0M3154 407h0M2945 410h0M2737 412h0M2528 415h0M2321 419h0M2113 422h0M1905 426h0M1697 430h0M1489 434h0M1281 438h0M1072 443h0M863 448h0M3783 550h0M3366 552h0M3574 551h0M3158 553h0M2951 555h0M2745 558h0M2539 561h0M2333 563h0M2127 567h0M1922 571h0M1716 575h0M1510 579h0M1303 584h0M1096 590h0M889 595h0M680 601h0M471 608h0M3574 698h0M3782 698h0M3162 699h0M3368 698h0M3990 698h0M2957 701h0M2753 703h0M1733 720h0M1528 725h0M1323 730h0M1118 736h0M912 742h0M705 749h0M497 756h0M288 764h0M3370 845h0M3575 845h0M3780 846h0M3987 847h0M4195 849h0M4404 852h0M1137 882h0M933 889h0M727 897h0M521 905h0M314 914h0M105 923h0M3779 993h0M3984 996h0M4191 999h0M4398 1003h0M747 1044h0M542 1053h0M336 1063h0M129 1074h0M3982 1144h0M4187 1149h0M4393 1154h0M4601 1160h0M560 1201h0M355 1213h0M149 1225h0M4184 1298h0M4389 1305h0M4595 1312h0M372 1362h0M167 1375h0M4181 1448h0M4385 1456h0M4591 1464h0M4798 1475h0M386 1512h0M182 1526h0M4383 1607h0M4587 1617h0M4794 1628h0M194 1677h0M4381 1758h0M4585 1770h0M4791 1782h0M4998 1797h0M203 1828h0M4379 1910h0M4583 1923h0M4788 1937h0M4995 1953h0M210 1979h0M6 1998h0M4379 2062h0M4582 2076h0M4787 2092h0M4994 2109h0M213 2131h0M10 2151h0M4379 2215h0M4582 2230h0M4787 2247h0M4994 2266h0M12 2304h0M4380 2369h0M4583 2385h0M4788 2403h0M4995 2424h0M212 2435h0M10 2458h0M4381 2523h0M4585 2541h0M4791 2560h0M4997 2582h0M6 2611h0M4383 2679h0M4588 2697h0M4794 2718h0M200 2741h0M4182 2818h0M4386 2835h0M4591 2855h0M4798 2877h0M190 2895h0M3981 2959h0M4185 2975h0M4390 2993h0' },
    { r: 1.01, o: 0.75, p: 'M984 2h0M768 5h0M551 8h0M333 11h0M115 14h0M5568 75h0M5340 79h0M5113 82h0M4889 86h0M4666 89h0M4445 93h0M4225 96h0M4007 99h0M3789 103h0M3573 106h0M3358 110h0M3143 113h0M2930 117h0M2717 120h0M2504 124h0M2291 127h0M2079 131h0M1867 135h0M1655 138h0M1442 142h0M1229 146h0M1016 149h0M802 153h0M588 157h0M373 161h0M156 165h0M5545 237h0M5319 238h0M5096 240h0M4874 241h0M4653 243h0M4435 245h0M4218 248h0M4002 250h0M3787 252h0M3573 255h0M3361 258h0M3149 261h0M1256 292h0M1045 296h0M834 301h0M621 305h0M408 310h0M194 315h0M4426 398h0M4642 397h0M4860 397h0M5079 397h0M5301 397h0M5524 397h0M5750 398h0M3997 400h0M4211 399h0M3785 401h0M3574 403h0M652 453h0M441 459h0M229 465h0M15 471h0M3993 549h0M4205 549h0M4418 549h0M4632 550h0M4847 551h0M5065 553h0M5284 555h0M5505 557h0M5729 560h0M260 615h0M48 622h0M4199 699h0M4410 701h0M4622 703h0M4836 706h0M5051 709h0M5269 713h0M5488 717h0M5710 722h0M78 773h0M4614 855h0M4826 860h0M5040 865h0M5255 870h0M5473 877h0M5693 884h0M4607 1008h0M4817 1013h0M5029 1020h0M5243 1027h0M5459 1036h0M5678 1045h0M4810 1167h0M5021 1175h0M5233 1185h0M5448 1195h0M5665 1206h0M4803 1321h0M5013 1331h0M5224 1341h0M5438 1353h0M5653 1367h0M5007 1486h0M5217 1498h0M5429 1513h0M5644 1528h0M5001 1641h0M5211 1655h0M5423 1671h0M5636 1689h0M5207 1813h0M5417 1831h0M5630 1850h0M5204 1971h0M5414 1990h0M5626 2011h0M5202 2129h0M5412 2150h0M5624 2173h0M5202 2287h0M5412 2310h0M5623 2335h0M5203 2446h0M5413 2471h0M5624 2497h0M5206 2606h0M5416 2632h0M5627 2661h0M5001 2741h0M5210 2767h0M5420 2794h0M5632 2825h0M5006 2901h0M5215 2928h0M5426 2957h0M5638 2989h0' },
  ] },
  tablet: { w: 768, b: [
    { r: 1.29, o: 0.64, p: 'M1151 1327h0M1309 1326h0M993 1329h0M835 1331h0M677 1335h0M519 1339h0M1155 1442h0M1312 1441h0M1470 1441h0M1628 1441h0M997 1444h0M840 1446h0M682 1450h0M525 1454h0M367 1459h0M209 1465h0M1315 1556h0M1472 1557h0M1001 1559h0M1157 1557h0M1630 1558h0M1788 1560h0M844 1561h0M687 1565h0M530 1570h0M372 1575h0M215 1581h0M57 1589h0M1159 1673h0M1316 1672h0M1473 1673h0M1003 1674h0M1630 1674h0M846 1677h0M1788 1677h0M690 1681h0M533 1685h0M376 1691h0M219 1698h0M62 1705h0M1161 1789h0M1317 1788h0M1474 1789h0M1004 1790h0M1631 1791h0M848 1793h0M1789 1794h0M692 1796h0M536 1801h0M379 1807h0M222 1814h0M65 1822h0M1161 1905h0M1318 1905h0M1005 1907h0M1474 1906h0M1631 1908h0M849 1909h0M1789 1911h0M693 1913h0M537 1918h0M380 1924h0M223 1931h0M66 1940h0M1161 2022h0M1317 2022h0M1005 2023h0M1474 2023h0M849 2026h0M1631 2026h0M693 2030h0M1789 2030h0M536 2035h0M380 2041h0M223 2048h0M66 2057h0M1004 2141h0M1160 2140h0M1317 2140h0M1473 2141h0M847 2143h0M1631 2144h0M691 2147h0M1788 2148h0M535 2152h0M378 2159h0M221 2166h0M64 2176h0M1002 2259h0M1158 2258h0M1315 2258h0M1472 2260h0M845 2261h0M1630 2263h0M688 2265h0M1788 2268h0M532 2270h0M375 2277h0M218 2285h0M61 2295h0M1156 2377h0M842 2380h0M999 2378h0M1313 2378h0M1471 2380h0M685 2384h0M1629 2383h0M528 2389h0M371 2396h0M213 2404h0M995 2498h0M1153 2497h0M1311 2498h0M837 2500h0M680 2504h0M522 2509h0M365 2516h0M990 2618h0M1307 2619h0M832 2620h0M674 2624h0' },
    { r: 1.32, o: 0.66, p: 'M967 869h0M1297 980h0M1459 979h0M1136 982h0M814 987h0M975 984h0M653 990h0M492 994h0M330 998h0M1623 1094h0M1784 1094h0M1142 1097h0M1302 1095h0M1462 1094h0M982 1099h0M822 1102h0M662 1105h0M502 1109h0M342 1113h0M181 1118h0M20 1124h0M1306 1210h0M1465 1210h0M1625 1210h0M1785 1210h0M1147 1212h0M1946 1212h0M829 1216h0M988 1214h0M670 1220h0M511 1224h0M352 1228h0M192 1234h0M32 1240h0M1468 1325h0M1627 1326h0M1786 1327h0M1946 1329h0M2107 1331h0M360 1344h0M201 1349h0M42 1356h0M1787 1443h0M1946 1445h0M2106 1449h0M50 1472h0M1946 1563h0M2106 1567h0M2266 1571h0M1947 1680h0M2105 1684h0M2265 1690h0M2426 1697h0M1947 1798h0M2105 1803h0M2265 1809h0M1947 1916h0M2105 1922h0M2264 1929h0M2424 1937h0M1947 2035h0M2105 2041h0M2264 2049h0M2425 2058h0M1947 2154h0M2105 2161h0M2265 2170h0M1946 2274h0M2106 2282h0M2265 2291h0M2426 2301h0M1787 2388h0M1946 2395h0M2106 2403h0M2266 2413h0M56 2414h0M1469 2500h0M1628 2504h0M1787 2510h0M1946 2517h0M207 2524h0M2106 2526h0M49 2534h0M1149 2618h0M1466 2621h0M1626 2626h0M515 2630h0M1786 2632h0M357 2636h0M1946 2639h0M199 2645h0M2107 2649h0M41 2655h0M984 2740h0M1144 2740h0M1304 2741h0M825 2742h0M1463 2744h0M666 2746h0M1624 2749h0M507 2751h0M1785 2755h0M348 2758h0M1946 2763h0M189 2767h0M30 2777h0M978 2863h0M1138 2863h0M818 2865h0M1299 2865h0M658 2869h0M1460 2868h0M498 2874h0M1622 2873h0M338 2881h0M178 2890h0M18 2900h0M809 2989h0M970 2987h0M648 2992h0M487 2998h0' },
    { r: 1.35, o: 0.69, p: 'M1271 518h0M1104 521h0M937 523h0M770 526h0M603 529h0M436 532h0M1777 628h0M1445 632h0M1611 630h0M1279 634h0M1113 636h0M948 639h0M783 642h0M617 645h0M452 648h0M287 651h0M121 655h0M1780 745h0M1945 744h0M1450 748h0M1614 746h0M1285 750h0M958 754h0M1122 752h0M794 757h0M631 760h0M467 763h0M303 767h0M139 771h0M1781 861h0M1945 861h0M2110 861h0M2276 861h0M1454 863h0M1618 862h0M1129 867h0M1292 865h0M805 872h0M643 875h0M480 879h0M318 882h0M155 887h0M1783 978h0M1946 978h0M1620 978h0M2109 979h0M2274 980h0M2439 982h0M169 1002h0M7 1007h0M1946 1095h0M2108 1096h0M2272 1098h0M2436 1101h0M2601 1104h0M2108 1214h0M2270 1216h0M2433 1220h0M2597 1224h0M2762 1229h0M2268 1335h0M2430 1339h0M2594 1344h0M2758 1350h0M2267 1453h0M2428 1458h0M2591 1464h0M2754 1471h0M2919 1479h0M2427 1577h0M2589 1584h0M2752 1592h0M2916 1601h0M2587 1705h0M2750 1714h0M2913 1724h0M2425 1817h0M2586 1826h0M2748 1836h0M2911 1847h0M2586 1947h0M2747 1958h0M2911 1970h0M2586 2069h0M2748 2080h0M2911 2094h0M2425 2179h0M2586 2191h0M2748 2204h0M2911 2218h0M2587 2314h0M2750 2328h0M2913 2343h0M2427 2424h0M2589 2438h0M2752 2452h0M2916 2469h0M2267 2536h0M2429 2548h0M2591 2562h0M2755 2578h0M2919 2595h0M2269 2660h0M2431 2673h0M2594 2688h0M2758 2704h0M2108 2773h0M2270 2785h0M2434 2799h0M2598 2814h0M1783 2880h0M1946 2889h0M2109 2899h0M2272 2911h0M2437 2925h0M1132 2987h0M1294 2989h0M1456 2993h0M1619 2998h0M326 3005h0M1782 3006h0' },
    { r: 1.44, o: 0.76, p: 'M3034 -2h0M2849 5h0M2666 11h0M2484 17h0M2302 22h0M2122 27h0M1943 32h0M1764 37h0M1587 42h0M1409 46h0M1233 49h0M1056 53h0M880 57h0M705 60h0M354 65h0M529 63h0M178 68h0M2 70h0M3018 124h0M2836 129h0M2656 134h0M2476 139h0M2298 144h0M2120 148h0M1943 152h0M1768 156h0M1592 160h0M1418 164h0M1243 168h0M1070 171h0M896 174h0M723 177h0M550 180h0M377 183h0M30 188h0M204 185h0M3004 249h0M2825 253h0M2646 257h0M2469 261h0M2293 265h0M2118 268h0M1944 272h0M1771 275h0M1598 278h0M1425 282h0M1254 285h0M1082 288h0M911 291h0M740 294h0M569 297h0M398 300h0M227 302h0M56 305h0M2991 374h0M2814 377h0M2638 379h0M2463 382h0M2116 388h0M2289 385h0M1944 390h0M1773 393h0M1602 396h0M1432 399h0M1263 402h0M1093 404h0M924 407h0M756 410h0M587 413h0M418 416h0M249 419h0M80 422h0M2979 498h0M2630 501h0M2804 499h0M2457 503h0M2114 507h0M2285 505h0M1945 509h0M1775 511h0M1439 516h0M1607 513h0M269 535h0M101 538h0M2452 623h0M2623 622h0M2795 622h0M2968 621h0M2113 625h0M2282 624h0M1945 627h0M2112 743h0M2279 743h0M2447 743h0M2616 743h0M2786 744h0M2958 744h0M2443 862h0M2610 863h0M2779 865h0M2949 867h0M2605 984h0M2773 986h0M2941 990h0M2767 1108h0M2935 1112h0M2928 1234h0M2923 1357h0M3078 1735h0M3076 1860h0M3075 1984h0M3075 2109h0M3076 2235h0M3078 2360h0M2923 2722h0M2763 2832h0M2929 2851h0M2602 2942h0M2768 2960h0M2935 2980h0' },
  ] },
  mobile: { w: 390, b: [
    { r: 0.89, o: 0.63, p: 'M1 640h0M518 1388h0M621 1387h0M414 1390h0M311 1392h0M1 1401h0M624 1462h0M727 1461h0M830 1461h0M521 1463h0M418 1465h0M315 1467h0M211 1470h0M108 1473h0M625 1537h0M728 1537h0M831 1537h0M934 1538h0M523 1539h0M420 1540h0M317 1543h0M215 1545h0M112 1549h0M9 1553h0M627 1613h0M729 1613h0M832 1613h0M935 1614h0M422 1616h0M524 1614h0M320 1618h0M217 1621h0M115 1625h0M12 1629h0M1558 1634h0M525 1690h0M628 1689h0M730 1689h0M833 1689h0M423 1692h0M935 1690h0M321 1694h0M1038 1692h0M219 1697h0M116 1701h0M14 1705h0M1558 1713h0M628 1765h0M730 1765h0M833 1766h0M424 1768h0M526 1766h0M935 1767h0M1039 1769h0M322 1770h0M219 1773h0M117 1777h0M15 1782h0M1558 1793h0M628 1842h0M730 1842h0M526 1842h0M833 1843h0M423 1844h0M935 1844h0M321 1847h0M1038 1847h0M219 1850h0M117 1854h0M14 1859h0M1558 1873h0M525 1919h0M627 1919h0M730 1919h0M832 1920h0M423 1921h0M935 1922h0M320 1923h0M218 1927h0M116 1931h0M13 1936h0M1558 1953h0M523 1997h0M626 1996h0M729 1996h0M831 1998h0M421 1998h0M935 2000h0M319 2001h0M216 2004h0M1038 2003h0M114 2008h0M11 2013h0M624 2074h0M419 2076h0M521 2074h0M727 2074h0M830 2076h0M316 2078h0M213 2082h0M111 2086h0M8 2091h0M519 2153h0M622 2152h0M416 2154h0M313 2157h0M210 2160h0M4 2170h0M0 2249h0' },
    { r: 0.92, o: 0.65, p: 'M716 1160h0M822 1159h0M611 1161h0M505 1162h0M400 1164h0M295 1166h0M189 1169h0M84 1171h0M720 1235h0M824 1234h0M930 1234h0M510 1238h0M615 1236h0M406 1239h0M301 1241h0M196 1244h0M92 1247h0M827 1310h0M931 1310h0M618 1311h0M722 1310h0M1036 1310h0M1141 1311h0M514 1313h0M410 1314h0M306 1317h0M202 1319h0M98 1322h0M725 1386h0M828 1386h0M932 1386h0M1037 1387h0M1141 1388h0M207 1395h0M104 1398h0M933 1462h0M1037 1463h0M1142 1464h0M1246 1466h0M5 1477h0M1038 1539h0M1142 1541h0M1246 1544h0M1351 1547h0M1038 1616h0M1142 1618h0M1246 1621h0M1350 1625h0M1142 1695h0M1246 1698h0M1350 1703h0M1142 1772h0M1246 1776h0M1350 1781h0M1142 1850h0M1246 1854h0M1350 1859h0M1038 1925h0M1142 1928h0M1246 1933h0M1350 1939h0M1142 2007h0M1246 2012h0M1350 2018h0M934 2078h0M1038 2082h0M1142 2086h0M1246 2092h0M1351 2098h0M725 2153h0M829 2155h0M933 2157h0M1037 2161h0M107 2164h0M1141 2166h0M1246 2172h0M516 2232h0M619 2232h0M412 2233h0M723 2232h0M309 2235h0M827 2234h0M932 2237h0M205 2239h0M1036 2241h0M102 2243h0M1141 2246h0M512 2312h0M616 2311h0M408 2313h0M721 2312h0M304 2315h0M825 2314h0M930 2318h0M200 2318h0M1035 2322h0M96 2323h0M508 2392h0M612 2392h0M403 2393h0M718 2393h0M298 2395h0M823 2395h0M193 2399h0M89 2403h0M502 2473h0M397 2474h0M186 2480h0' },
    { r: 0.95, o: 0.69, p: 'M589 859h0M480 861h0M371 863h0M812 932h0M921 930h0M704 933h0M595 935h0M487 937h0M379 938h0M271 940h0M163 943h0M55 945h0M1032 1006h0M1140 1005h0M816 1008h0M923 1007h0M708 1009h0M494 1012h0M601 1010h0M387 1014h0M280 1016h0M173 1018h0M66 1021h0M1033 1082h0M1140 1082h0M1248 1081h0M1357 1082h0M819 1083h0M926 1083h0M606 1086h0M713 1084h0M500 1087h0M394 1089h0M288 1091h0M182 1093h0M75 1096h0M1034 1158h0M928 1158h0M1141 1158h0M1248 1159h0M1355 1159h0M1035 1234h0M1141 1235h0M1247 1235h0M1354 1237h0M1462 1238h0M1247 1312h0M1353 1314h0M1460 1316h0M1247 1389h0M1352 1392h0M1458 1394h0M1351 1469h0M1457 1473h0M1456 1551h0M1455 1629h0M1455 1708h0M1455 1786h0M1455 1865h0M1455 1945h0M1456 2025h0M1456 2106h0M1352 2179h0M1457 2187h0M1247 2252h0M1353 2260h0M1459 2268h0M1141 2327h0M1247 2334h0M1353 2342h0M1460 2351h0M929 2399h0M1035 2403h0M1141 2409h0M1247 2416h0M1355 2424h0M1462 2434h0M608 2473h0M714 2475h0M291 2476h0M820 2477h0M927 2481h0M81 2484h0M1033 2486h0M1141 2492h0M1248 2499h0M1356 2508h0M497 2555h0M603 2556h0M390 2556h0M710 2557h0M284 2558h0M817 2560h0M178 2562h0M924 2564h0M72 2566h0M1032 2569h0M1140 2576h0M1249 2583h0M383 2639h0M490 2639h0M598 2639h0M276 2641h0M705 2641h0M814 2644h0M169 2644h0M922 2648h0M62 2649h0M1031 2654h0' },
    { r: 1.02, o: 0.77, p: 'M1501 366h0M1379 371h0M1257 376h0M1136 380h0M1015 384h0M895 388h0M775 392h0M656 395h0M537 398h0M418 400h0M299 403h0M181 405h0M63 407h0M1496 448h0M1376 452h0M1256 456h0M1137 460h0M1018 463h0M899 467h0M782 470h0M664 473h0M547 476h0M430 478h0M314 481h0M197 483h0M81 484h0M1491 528h0M1373 532h0M1255 536h0M1137 539h0M1020 542h0M904 545h0M788 548h0M672 551h0M557 553h0M442 555h0M327 558h0M212 560h0M97 561h0M1487 609h0M1370 612h0M1253 615h0M1138 617h0M1023 620h0M908 623h0M794 625h0M680 628h0M566 630h0M453 632h0M339 634h0M226 636h0M113 638h0M1482 688h0M1367 691h0M1252 693h0M1138 696h0M1025 698h0M912 700h0M799 703h0M687 705h0M575 707h0M463 709h0M351 711h0M239 713h0M127 715h0M15 717h0M1478 768h0M1365 769h0M1251 771h0M1139 773h0M1027 775h0M915 777h0M804 779h0M693 781h0M582 783h0M471 785h0M361 787h0M251 789h0M140 791h0M30 793h0M1362 848h0M1475 847h0M1251 849h0M1139 851h0M918 854h0M1029 852h0M808 855h0M699 857h0M261 865h0M152 867h0M43 869h0M1360 926h0M1471 925h0M1140 928h0M1250 927h0M1030 929h0M1359 1004h0M1469 1004h0M1249 1004h0M1466 1082h0M1464 1160h0M1464 2518h0M1357 2593h0M1467 2603h0M1140 2661h0M1249 2669h0M1359 2678h0M1470 2689h0' },
  ] },
}
const dotUris = {}
export function latticeDotField(dev, ink = '#F2F2F2') {
  const v = LATTICE_DOTS[dev] || LATTICE_DOTS.desktop
  const key = dev + ink
  return dotUris[key] || (dotUris[key] = 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${v.w * 4} 3000" preserveAspectRatio="xMidYMid slice">` +
    v.b.map((q) => `<path d="${q.p}" fill="none" stroke="${ink}" stroke-opacity="${q.o}" stroke-width="${+(q.r * 8).toFixed(2)}" stroke-linecap="round"/>`).join('') +
    '</svg>'))
}

/* ------------------------------------------------------------------ *
 * The bio's dot field (plans/lattice/layout-1.md, *Settled in section 2*): a
 * dark dot canvas the frame lays under the section, as wide as the section and
 * as tall as it states (423 / 516.5 / 577.5 css px), hung off the section's foot
 * at 90% opacity. Like the hero's it is each width's own centroid set, read off
 * the frame's 2x raster (connected components, alpha-weighted; 326 dots at 1440,
 * 714 at 768, 571 at 390, a handful of edge-clipped fragments dropped), in four
 * buckets by dot mass; `r` and `o` are fitted to a bucket's mean mass and peak
 * alpha, with the container's .9 folded into `o`. Paths are zero-length
 * subpaths in quarter-pixel units (viewBox w x 4 by h x 4).
 * ------------------------------------------------------------------ */
const LATTICE_BIO_DOTS = {
  desktop: { w: 1440, h: 423, b: [
    { r: 0.87, o: 0.36, p: 'M3976 1689h0M2191 925h0M2195 1070h0M2001 1220h0M1806 1519h0M2394 1505h0M2197 1215h0M2198 1362h0M1805 1226h0M2198 1508h0M2391 1067h0M2394 1358h0M2002 1513h0M2590 1211h0M2787 1357h0M2002 1366h0M2590 1504h0M2589 1651h0M2393 1212h0M1608 1233h0M2392 1653h0M2000 1660h0M2384 777h0M1797 935h0M2590 1357h0M1413 1536h0M1806 1372h0M2196 1656h0M2588 1065h0M1998 1074h0M2785 1652h0M1804 1666h0M1802 1080h0M2786 1210h0M1610 1380h0M1610 1527h0M2786 1504h0M2983 1211h0M1216 1547h0M1605 1087h0M2388 922h0M2785 1064h0M2983 1506h0M1791 790h0M2585 920h0M1994 929h0M2983 1358h0M1413 1389h0M1607 1674h0M2782 919h0M1412 1242h0M2982 1654h0M1989 785h0M3180 1509h0M2982 1065h0M1411 1684h0M2186 780h0M1600 942h0M1408 1096h0M3180 1361h0M3180 1213h0M2582 775h0M3378 1365h0M1216 1399h0M3378 1217h0M1593 797h0M2980 919h0M3179 1067h0M3180 1658h0M2780 774h0M1214 1252h0M2378 633h0M1402 950h0M2577 630h0M1783 645h0M1210 1105h0M2180 636h0M1982 640h0M3178 920h0M3378 1514h0M2978 773h0' },
    { r: 0.89, o: 0.37, p: 'M3577 1371h0M3378 1663h0M1773 501h0M1394 804h0M1019 1411h0M1019 1560h0M3377 923h0M3378 1070h0M1016 1264h0M820 1425h0M2776 629h0M1584 652h0M1204 959h0M2172 492h0M3176 774h0M1385 659h0M1012 1116h0M2372 488h0M2771 484h0M1973 496h0M2975 628h0M1196 813h0M1005 969h0M3577 1222h0M3577 1520h0M820 1574h0M3576 1670h0M2571 486h0M2971 483h0M1185 667h0M1573 507h0M1373 514h0M2163 348h0M3376 776h0M3576 1074h0M818 1276h0M3174 628h0M813 1128h0M805 981h0M996 822h0M3576 926h0M1962 352h0M3776 1528h0M3776 1378h0M2564 341h0M2364 344h0M3776 1229h0M618 1291h0M3776 1679h0M3576 779h0M3575 485h0M3374 630h0M622 1590h0M3776 1080h0M2556 197h0M2765 339h0M1762 357h0M3172 483h0M1172 521h0M984 676h0M621 1440h0M1359 368h0M1560 362h0M613 1142h0M3976 1237h0M3776 931h0M795 833h0M2967 338h0M3373 484h0M3976 1538h0M3976 1387h0M783 686h0M3977 1087h0M418 1307h0M421 1457h0M2759 195h0M3575 632h0M3777 783h0M2354 200h0M1950 207h0M2152 203h0M1157 376h0' },
    { r: 0.91, o: 0.38, p: 'M605 994h0M1748 212h0M3169 337h0M970 530h0M422 1608h0M1343 223h0M412 1157h0M594 845h0M1546 217h0M3978 938h0M1937 63h0M2962 193h0M581 697h0M3371 337h0M768 539h0M954 383h0M3777 635h0M3979 788h0M1733 68h0M4178 1246h0M4177 1398h0M2140 59h0M403 1008h0M4177 1550h0M221 1627h0M2344 56h0M3165 192h0M4179 1096h0M2548 52h0M220 1476h0M1140 230h0M216 1324h0M565 549h0M1529 73h0M4180 945h0M3369 191h0M392 858h0M200 1023h0M3778 488h0M936 237h0M3574 338h0M751 392h0M4182 795h0M2752 50h0M3980 640h0M210 1174h0M4380 1258h0M2956 48h0M1325 78h0M3982 491h0M4380 1410h0M3161 46h0M378 709h0M4380 1563h0M188 873h0M731 245h0M19 1648h0M3778 340h0M546 401h0M4382 1106h0M18 1496h0M1120 84h0M4184 645h0M3574 191h0M14 1344h0M3366 45h0M4383 954h0M361 560h0M7 1192h0M173 723h0M3779 192h0M914 91h0M525 253h0M4584 1424h0M3984 342h0M4584 1579h0M4386 802h0M4584 1270h0M341 411h0M4187 495h0M4586 1117h0' },
    { r: 0.96, o: 0.41, p: 'M155 572h0M4389 651h0M3573 44h0M3986 193h0M708 98h0M4190 345h0M501 105h0M4588 964h0M4592 811h0M4789 1596h0M4789 1440h0M318 262h0M3780 44h0M4790 1285h0M134 422h0M4393 500h0M4194 195h0M4792 1130h0M4795 976h0M4596 659h0M4799 821h0M3988 44h0M4397 349h0M292 113h0M110 272h0M4601 506h0M4997 1301h0M4995 1615h0M4995 1458h0M4804 667h0M4403 198h0M4198 45h0M4999 1144h0M5003 988h0M83 122h0M4606 354h0M4810 513h0M5008 833h0M4409 46h0M5204 1636h0M5204 1477h0M4613 201h0M5205 1318h0M5014 677h0M4817 359h0M5208 1160h0M5213 1003h0M5021 521h0M4825 205h0M4621 48h0M5218 845h0M5414 1498h0M5419 1178h0M5414 1659h0M5416 1338h0M5225 688h0M5030 366h0M4835 51h0M5424 1019h0M5234 530h0M5431 859h0M5039 210h0M5626 1522h0M5626 1684h0M5244 373h0M5439 700h0M5628 1360h0M5632 1198h0M5448 541h0M5050 54h0M5638 1036h0M5255 215h0M5646 875h0M5655 713h0M5460 381h0M5268 58h0M5666 552h0M5473 222h0M5678 390h0M5488 62h0M5693 229h0M5710 67h0' },
  ] },
  tablet: { w: 768, h: 516.5, b: [
    { r: 0.88, o: 0.36, p: 'M462 2h0M1066 1155h0M961 1158h0M342 2h0M963 1392h0M1591 1385h0M1277 1385h0M1067 1233h0M1067 1467h0M1381 1228h0M1277 1306h0M1068 1311h0M1171 1465h0M1172 1308h0M1172 1386h0M1171 1153h0M1276 1228h0M1172 1230h0M1068 1389h0M1275 1151h0M963 1236h0M1381 1306h0M1486 1305h0M1381 1463h0M1065 1546h0M963 1314h0M1276 1463h0M1169 1075h0M1380 1150h0M859 1318h0M1381 1384h0M1486 1384h0M649 1407h0M962 1471h0M1170 1544h0M858 1240h0M858 1396h0M1274 1542h0M1486 1227h0M1486 1463h0M1483 1622h0M857 1475h0M1696 1229h0M1485 1149h0M1591 1228h0M1379 1072h0M1591 1306h0M960 1550h0M1274 1074h0M754 1401h0M1379 1542h0M1064 1078h0M856 1162h0M1167 1624h0M959 1081h0M753 1244h0M1484 1542h0M645 1566h0M1272 1622h0M957 1629h0M1271 996h0M751 1166h0M754 1323h0M752 1480h0M1166 998h0M1062 1626h0M1591 1464h0M855 1554h0M1061 1000h0M955 1003h0M1590 1150h0M1696 1308h0M1696 1387h0M1378 1622h0M1484 1072h0M853 1084h0M1164 1704h0M852 1634h0M1377 995h0M1695 1073h0M649 1328h0M1590 1544h0M750 1559h0M1802 1231h0M850 1007h0M1163 921h0M1589 1072h0M1482 994h0M648 1250h0M1696 1466h0M1270 1702h0M1059 1706h0M647 1486h0M747 1639h0M1696 1151h0M1375 1702h0M953 1710h0M1057 923h0M748 1088h0M1268 919h0M1801 1469h0M1481 1703h0M1589 1624h0M645 1171h0M1802 1389h0M1695 1546h0M848 1714h0M951 926h0M1588 994h0M1802 1310h0M1055 1787h0M1374 918h0M540 1573h0M1371 841h0M1801 1074h0M1373 1783h0M1908 1313h0M543 1335h0M845 929h0M542 1493h0M1587 1705h0M1587 917h0M744 1011h0M543 1414h0M1480 917h0M642 1093h0M946 849h0M1801 1152h0M542 1256h0M1801 1549h0M742 1720h0M843 1795h0M1694 1626h0M641 1646h0M1160 1785h0M1266 1783h0M949 1790h0M1265 842h0M1052 846h0M1907 1473h0M1694 995h0M1479 1784h0M540 1177h0M1908 1393h0M637 1726h0M1158 844h0M738 933h0M638 1015h0M1908 1234h0M438 1421h0M436 1501h0M1693 1707h0M1801 1630h0M438 1342h0M536 1653h0M737 1800h0M839 852h0M536 1099h0M1693 917h0M1262 1865h0M943 1872h0M1907 1155h0M2014 1317h0M531 1734h0M1692 1789h0M1156 1866h0M531 1021h0M1049 1868h0M1585 1786h0M1369 1865h0M2014 1397h0M434 1581h0M1478 840h0M1800 996h0M436 1263h0M1907 1553h0M430 1105h0M433 1184h0' },
    { r: 0.9, o: 0.38, p: 'M1154 767h0M631 1807h0M1907 1076h0M1907 1634h0M1585 840h0M632 938h0M1800 1711h0M430 1662h0M837 1876h0M1261 765h0M1047 770h0M1475 763h0M1368 764h0M732 856h0M1907 997h0M2014 1478h0M1476 1866h0M832 775h0M2014 1237h0M625 860h0M425 1743h0M1907 1716h0M525 942h0M331 1350h0M1800 918h0M332 1430h0M525 1815h0M940 772h0M330 1270h0M1365 1947h0M1692 839h0M2014 1158h0M330 1510h0M327 1191h0M2014 1559h0M730 1882h0M1258 1947h0M2014 1079h0M1799 1793h0M1583 1868h0M1151 1948h0M624 1889h0M328 1590h0M1044 1951h0M936 1954h0M424 1026h0M830 1958h0M1582 762h0M1907 919h0M2121 1402h0M2014 1640h0M1799 840h0M317 1033h0M1691 1871h0M2121 1322h0M324 1671h0M725 778h0M1363 687h0M223 1279h0M2121 1565h0M932 695h0M2121 1483h0M225 1439h0M616 1971h0M1148 690h0M1040 693h0M2121 1162h0M225 1359h0M1473 1949h0M323 1112h0M2121 1242h0M1256 688h0M418 1824h0M418 948h0M517 1897h0M1581 1951h0M617 782h0M1690 762h0M2014 1000h0M220 1199h0M723 1964h0M929 2037h0M518 864h0M224 1520h0M221 1601h0M1471 686h0M824 698h0M2014 1722h0M1907 1798h0M319 1752h0M1252 2030h0M1144 2031h0M1907 841h0M1798 1876h0M1037 2034h0M2121 1082h0M1033 616h0M716 701h0M509 786h0M2014 921h0M215 1119h0M2122 1647h0M2015 1805h0M411 1906h0M509 1979h0M1469 2032h0M410 869h0M217 1682h0M1689 1955h0M2122 1002h0M1361 2031h0M821 2041h0M1580 685h0M2228 1328h0M117 1531h0M312 1834h0M714 2047h0M1798 762h0M117 1369h0M2228 1490h0M310 954h0M2228 1247h0M2228 1409h0M205 1845h0M1359 610h0M1141 613h0M1250 612h0M2229 1572h0M1688 684h0M2229 1166h0M212 1763h0M924 618h0M118 1450h0M1906 1882h0M115 1288h0M2122 1729h0M608 704h0M1797 1960h0M1578 2035h0M209 1040h0M2015 842h0M301 875h0M2123 923h0M815 621h0M606 2054h0M1906 762h0M400 791h0M1468 608h0M2229 1086h0M114 1612h0M2123 1813h0M304 1916h0M597 627h0M110 1694h0M2015 1888h0M1797 684h0M499 708h0M107 1128h0M112 1208h0M2230 1655h0M3 1706h0M402 1988h0M1687 2039h0M1576 607h0M105 1776h0M915 541h0M499 2062h0M706 624h0M2230 1006h0M1906 1966h0M201 960h0M2337 1172h0M2336 1253h0M2336 1334h0M2336 1416h0M294 1999h0M2015 763h0M10 1461h0M197 1928h0' },
    { r: 0.93, o: 0.4, p: 'M2337 1580h0M2231 1738h0M1025 538h0M1244 534h0M1134 536h0M2336 1498h0M1463 531h0M1353 533h0M1686 606h0M9 1543h0M7 1624h0M2124 844h0M10 1380h0M1906 684h0M192 881h0M7 1299h0M1796 2044h0M100 1047h0M98 1858h0M805 543h0M390 712h0M291 796h0M2231 926h0M2338 1091h0M2338 1664h0M2124 1896h0M2015 1973h0M223 3h0M4 1218h0M2339 1010h0M2445 1259h0M2233 846h0M1906 2050h0M92 967h0M2232 1821h0M1795 606h0M2125 1981h0M187 2011h0M488 630h0M83 887h0M2125 764h0M89 1940h0M1573 530h0M696 546h0M2340 1747h0M2016 684h0M2445 1342h0M2445 1424h0M2445 1507h0M1237 457h0M280 717h0M2446 1178h0M182 801h0M585 549h0M1126 459h0M905 464h0M1683 529h0M378 634h0M2341 929h0M2446 1590h0M1906 606h0M475 552h0M2233 1906h0M1347 455h0M2016 2058h0M1016 461h0M2447 1096h0M2341 1831h0M79 2024h0M1458 454h0M794 466h0M2235 1991h0M2447 1674h0M1794 528h0M2235 766h0M2126 685h0M1569 452h0M683 468h0M2451 933h0M2449 1015h0M2449 1758h0M1905 527h0M2016 605h0M72 807h0M2343 849h0M2554 1267h0M2554 1350h0M267 638h0M170 722h0M2554 1433h0M2554 1516h0M2344 1916h0M1229 380h0M364 556h0M572 471h0M2556 1184h0M2556 1600h0M1680 451h0M2557 1685h0M2557 1102h0M1117 382h0M1005 384h0M1792 449h0M59 727h0M1341 378h0M894 386h0M2345 768h0M2451 1843h0M2127 606h0M2237 686h0M156 642h0M1453 376h0M461 474h0M2346 2002h0M782 388h0M2016 526h0M2664 1359h0M2664 1443h0M253 559h0M2454 852h0M2559 1020h0M2559 1770h0M2454 1928h0M1565 374h0M670 391h0M2665 1527h0M2665 1276h0M349 477h0M558 393h0M1904 448h0M2239 606h0M2666 1612h0M2562 938h0M141 563h0M2348 688h0M2562 1855h0M2666 1192h0M2457 2014h0M1333 300h0M44 647h0M2457 771h0M1678 372h0M1107 304h0M994 306h0M2668 1697h0M2129 526h0M2668 1109h0M1220 302h0M2565 856h0M881 308h0M2017 447h0M2671 1026h0M2565 1941h0M1790 371h0M2351 607h0M445 396h0M2670 1783h0M236 480h0M768 310h0M2775 1454h0M2241 526h0M1447 298h0M2775 1370h0M655 313h0M1560 296h0M103 3h0M2776 1540h0M2779 1711h0M2460 689h0M2776 1285h0M332 398h0M2777 1625h0M542 315h0M1904 369h0M28 567h0M2674 943h0M2778 1201h0M124 483h0' },
    { r: 1.0, o: 0.44, p: 'M2674 1869h0M2569 2028h0M2130 446h0M1674 294h0M2569 774h0M1211 224h0M2780 1117h0M219 401h0M2677 1956h0M2782 1797h0M1096 226h0M2574 691h0M982 228h0M2244 445h0M1788 292h0M428 317h0M868 230h0M2018 368h0M2355 526h0M2678 860h0M1325 222h0M2783 1033h0M2464 608h0M753 232h0M1440 220h0M10 487h0M1555 217h0M2889 1639h0M2787 949h0M2887 1467h0M314 319h0M639 234h0M2888 1381h0M2682 2043h0M2888 1553h0M2786 1884h0M1903 290h0M105 403h0M2682 777h0M2888 1296h0M2132 366h0M524 236h0M2890 1210h0M199 321h0M2893 1125h0M1670 215h0M2892 1726h0M968 150h0M2359 445h0M2469 526h0M2895 1813h0M2790 1972h0M2578 609h0M2791 865h0M409 238h0M2018 288h0M1084 148h0M1786 212h0M2247 365h0M853 152h0M2688 694h0M1433 141h0M1200 146h0M2896 1040h0M3001 1567h0M1316 144h0M737 154h0M2797 781h0M2899 1901h0M2795 2060h0M294 240h0M3002 1654h0M84 324h0M3000 1480h0M3001 1394h0M621 156h0M2901 955h0M1549 138h0M2134 286h0M1902 210h0M2584 526h0M3002 1307h0M3004 1221h0M2363 363h0M2903 1989h0M505 158h0M2474 444h0M2694 611h0M3005 1742h0M178 242h0M3007 1135h0M2803 697h0M1666 136h0M2906 870h0M1072 70h0M389 159h0M3008 1830h0M2019 208h0M2251 284h0M1189 67h0M954 72h0M1784 133h0M3011 1048h0M62 244h0M1307 65h0M2136 205h0M719 76h0M837 74h0M272 161h0M3012 1919h0M2912 785h0M2590 444h0M2700 527h0M2480 362h0M3016 962h0M1425 62h0M602 77h0M1902 130h0M2810 613h0M3018 2008h0M1543 59h0M484 79h0M2368 282h0M155 162h0M3022 876h0M366 80h0M2020 127h0M1662 56h0M2254 202h0M2919 700h0M2597 361h0M2708 444h0M248 81h0M1781 53h0M38 163h0M3028 790h0M2486 280h0M2817 528h0M2927 615h0M2139 124h0M2373 200h0M1901 50h0M130 82h0M2826 444h0M12 83h0M2259 120h0M3036 704h0M2605 278h0M2716 360h0M2021 46h0M2936 529h0M2493 197h0M3045 617h0M2142 42h0M2379 117h0M2725 276h0M2835 359h0M2945 444h0M2613 194h0M2263 38h0M3055 531h0M2500 114h0M2956 358h0M2385 34h0M2735 191h0M2846 273h0M3066 444h0M2622 110h0M2508 30h0M2857 188h0M2968 271h0M2746 106h0M2632 25h0M2870 102h0M2981 185h0M2757 20h0M2995 98h0M2883 15h0M3010 10h0' },
  ] },
  mobile: { w: 390, h: 577.5, b: [
    { r: 0.87, o: 0.36, p: 'M1558 1969h0M1558 898h0M585 1420h0M664 1419h0M742 1419h0M427 1482h0M505 1245h0M506 1421h0M427 1305h0M585 1361h0M663 1243h0M506 1362h0M428 1364h0M426 1247h0M742 1301h0M506 1303h0M506 1480h0M428 1423h0M584 1479h0M584 1244h0M664 1301h0M349 1366h0M663 1478h0M349 1308h0M271 1369h0M504 1187h0M585 1302h0M664 1360h0M349 1425h0M581 1128h0M900 1421h0M583 1538h0M504 1539h0M191 1314h0M743 1360h0M270 1428h0M348 1484h0M426 1541h0M348 1249h0M268 1547h0M742 1478h0M270 1310h0M821 1479h0M189 1551h0M661 1598h0M583 1186h0M425 1189h0M346 1191h0M742 1243h0M347 1544h0M424 1601h0M266 1607h0M270 1488h0M820 1539h0M192 1373h0M503 1599h0M662 1185h0M821 1360h0M662 1538h0M582 1598h0M502 1129h0M269 1252h0M821 1302h0M821 1420h0M191 1491h0M741 1184h0M980 1423h0M741 1538h0M192 1432h0M345 1604h0M266 1194h0M821 1243h0M422 1131h0M900 1362h0M900 1302h0M740 1598h0M660 1127h0M343 1133h0M189 1255h0M113 1377h0M186 1611h0M900 1185h0M499 1071h0M421 1661h0M820 1184h0M187 1197h0M900 1244h0M579 1070h0M112 1436h0M900 1481h0M500 1660h0M740 1126h0M112 1496h0M580 1658h0M264 1135h0M112 1318h0M900 1541h0M820 1599h0M659 1658h0M342 1664h0M110 1556h0M739 1659h0M496 1013h0M819 1126h0M658 1069h0M420 1073h0M110 1259h0M262 1667h0M980 1304h0M980 1363h0M979 1604h0M340 1075h0M980 1483h0M737 1720h0M899 1126h0M657 1719h0M980 1245h0M899 1601h0M183 1671h0M577 1719h0M418 1722h0M184 1138h0M33 1382h0M33 1441h0M979 1543h0M31 1561h0M738 1068h0M260 1077h0M32 1501h0M108 1200h0M498 1720h0M32 1323h0M107 1616h0M818 1660h0M338 1725h0M979 1186h0M31 1264h0M416 1015h0M818 1068h0M1059 1306h0M259 1728h0M656 1011h0' },
    { r: 0.9, o: 0.37, p: 'M1059 1366h0M1059 1426h0M576 1012h0M104 1142h0M1059 1486h0M898 1662h0M104 1676h0M336 1017h0M180 1080h0M979 1665h0M735 1781h0M179 1732h0M979 1127h0M573 954h0M817 1721h0M28 1205h0M1059 1247h0M28 1622h0M1139 1429h0M412 957h0M256 1019h0M736 1010h0M414 1783h0M574 1781h0M494 1782h0M898 1068h0M1059 1187h0M254 1789h0M1059 1546h0M655 1781h0M334 1786h0M175 1022h0M95 1025h0M100 1083h0M1139 1309h0M1059 1607h0M24 1682h0M817 1010h0M24 1146h0M1139 1369h0M492 955h0M251 961h0M897 1724h0M99 1737h0M653 953h0M1139 1489h0M816 1783h0M1059 1128h0M331 959h0M897 1010h0M978 1068h0M1139 1249h0M20 1087h0M249 1851h0M329 1848h0M174 1794h0M410 1845h0M978 1727h0M571 1843h0M490 1844h0M815 951h0M1059 1069h0M20 1743h0M1140 1550h0M1059 1669h0M94 1799h0M734 952h0M652 1843h0M1140 1189h0M1220 1433h0M1220 1372h0M1140 1612h0M170 964h0M896 1786h0M407 899h0M896 951h0M1059 1731h0M1220 1555h0M650 895h0M569 896h0M1220 1312h0M326 901h0M245 903h0M89 966h0M978 1010h0M732 1844h0M488 897h0M1220 1494h0M168 1855h0M567 1905h0M1140 1130h0M14 1028h0M977 1789h0M14 1805h0M814 1846h0M732 894h0M1220 1252h0M1140 1673h0M324 1910h0M1220 1192h0M404 1908h0M88 1861h0M1059 1010h0M486 1906h0M647 837h0M1301 1255h0M813 893h0M977 951h0M895 1848h0M402 841h0M1140 1071h0M1220 1617h0M648 1905h0M163 905h0M1300 1376h0M1301 1499h0M1301 1560h0M1300 1316h0M1140 1736h0M565 838h0M1221 1679h0M243 1913h0M483 840h0M8 970h0M1300 1438h0M1059 1793h0M7 1867h0M320 843h0M1221 1132h0M730 1907h0M894 893h0M162 1918h0M82 908h0M976 1852h0M644 1969h0M156 847h0M238 845h0M81 1923h0M811 835h0M1301 1195h0M1058 952h0M811 1908h0M1140 1011h0' },
    { r: 0.93, o: 0.39, p: 'M480 1969h0M729 836h0M1221 1072h0M317 1973h0M1382 1443h0M562 1968h0M1302 1622h0M399 1971h0M976 893h0M893 1911h0M236 1976h0M1302 1135h0M1382 1381h0M1140 1798h0M1058 1856h0M396 783h0M1222 1741h0M1382 1320h0M643 779h0M1302 1685h0M1382 1505h0M231 787h0M1303 1075h0M560 780h0M478 782h0M809 1972h0M893 834h0M1140 952h0M726 1970h0M313 785h0M154 1981h0M1383 1198h0M1382 1567h0M1222 1013h0M1382 1259h0M74 850h0M1383 1629h0M725 778h0M1058 893h0M976 1915h0M975 834h0M1222 1804h0M73 1986h0M1140 1862h0M475 2033h0M557 2033h0M148 789h0M1303 1748h0M1463 1449h0M310 2037h0M1463 1387h0M1464 1511h0M1223 953h0M392 2034h0M808 777h0M1384 1138h0M1058 1920h0M1141 893h0M892 1975h0M228 2040h0M1464 1325h0M1384 1692h0M640 2033h0M146 2044h0M1304 1014h0M1464 1264h0M723 2034h0M65 791h0M305 727h0M891 776h0M1141 1926h0M389 725h0M1465 1202h0M806 2037h0M1464 1574h0M472 724h0M1385 1077h0M1223 1868h0M555 722h0M1058 834h0M1304 1811h0M974 1980h0M638 721h0M1465 1637h0M64 2050h0M222 729h0M1386 1755h0M974 775h0M1058 1984h0M722 719h0M1224 893h0M1305 954h0M1466 1141h0M1547 1269h0M1547 1582h0M1387 1819h0M1141 834h0M139 730h0M890 2040h0M1467 1700h0M1387 1016h0M1546 1456h0M1546 1393h0M805 718h0M1546 1331h0M1546 1519h0M1306 1875h0M1224 1932h0M55 732h0M889 717h0M1058 774h0M381 667h0M973 2044h0M1141 1990h0M465 665h0M1468 1080h0M1468 1764h0M633 662h0M549 664h0M1548 1207h0M1307 894h0M297 668h0M1225 834h0M1389 956h0M1548 1645h0M1389 1884h0M213 670h0M973 716h0M1550 1145h0M1308 1940h0M1057 2050h0M718 661h0M1557 1903h0M1142 774h0M1550 1709h0M1470 1019h0M1470 1828h0M1225 1998h0M802 660h0M129 672h0M1057 715h0M1557 960h0M1552 1773h0' },
    { r: 0.99, o: 0.43, p: 'M1391 895h0M1142 2056h0M1309 834h0M1552 1084h0M44 674h0M1473 1893h0M1309 2006h0M886 658h0M1391 1949h0M1226 774h0M458 607h0M1472 958h0M373 608h0M543 605h0M288 610h0M628 604h0M713 602h0M1554 1838h0M1226 2063h0M203 612h0M972 657h0M1142 714h0M118 613h0M1393 834h0M1554 1022h0M1475 897h0M798 601h0M1310 774h0M1057 656h0M1311 2072h0M1476 1958h0M32 615h0M884 599h0M1227 714h0M1394 2015h0M1142 655h0M536 547h0M1478 835h0M1479 2025h0M450 548h0M622 545h0M364 550h0M1313 713h0M970 598h0M278 552h0M1396 774h0M708 543h0M191 553h0M1397 2081h0M105 554h0M794 542h0M1056 596h0M1228 654h0M19 556h0M881 540h0M1399 713h0M440 490h0M1482 774h0M1482 2092h0M354 491h0M1143 595h0M266 492h0M968 538h0M528 488h0M1315 652h0M703 484h0M615 486h0M179 494h0M92 495h0M790 482h0M1230 593h0M5 497h0M1056 536h0M1486 712h0M1402 652h0M966 478h0M878 480h0M343 432h0M1144 534h0M1318 592h0M519 429h0M431 430h0M254 434h0M1490 650h0M166 435h0M608 427h0M1232 532h0M697 425h0M78 436h0M1055 476h0M1406 590h0M786 423h0M875 420h0M1321 530h0M1144 474h0M420 371h0M965 418h0M331 373h0M1495 589h0M241 374h0M1234 471h0M510 369h0M152 375h0M600 367h0M62 377h0M1055 416h0M1410 528h0M690 365h0M781 363h0M1324 469h0M1145 413h0M872 360h0M1500 526h0M409 311h0M962 358h0M318 313h0M227 314h0M500 309h0M1236 410h0M1414 466h0M136 316h0M592 307h0M684 305h0M45 317h0M1054 355h0M775 302h0M868 300h0M1146 352h0M1327 407h0M1506 464h0M960 297h0M1238 348h0M1419 404h0M1053 293h0M1331 345h0M1512 401h0M1147 290h0M1240 286h0M1424 341h0M1335 282h0M1518 338h0M1430 278h0M1525 274h0' },
  ] },
}
const bioDotUris = {}
export function latticeBioDots(dev, ink = '#111111') {
  const v = LATTICE_BIO_DOTS[dev] || LATTICE_BIO_DOTS.desktop
  const key = dev + ink
  return bioDotUris[key] || (bioDotUris[key] = {
    h: v.h,
    uri: 'data:image/svg+xml,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${v.w * 4} ${v.h * 4}" preserveAspectRatio="xMidYMid slice">` +
      v.b.map((q) => `<path d="${q.p}" fill="none" stroke="${ink}" stroke-opacity="${q.o}" stroke-width="${+(q.r * 8).toFixed(2)}" stroke-linecap="round"/>`).join('') +
      '</svg>'),
  })
}

/* ------------------------------------------------------------------ *
 * The testimonials' dot field (plans/lattice/layout-1.md, *Settled in section
 * 10*): a dark dot canvas the frames lay over the whole section, as wide as the
 * section and 730 tall at every width, at 70% opacity. The bio's recipe again
 * (connected components on the 2x rasters, alpha-weighted centroids, four
 * equal-count buckets by dot mass, `r` fitted so a dot keeps its raster's ink
 * and `o` its mean peak alpha, with the container's .7 folded into `o`): 558
 * dots at 1440, 842 at 768 and 465 at 390, four, three and two edge-clipped
 * fragments dropped. `r` carries a x1.036 calibration, since the antialiased SVG
 * dot comes out 7% light of its raster otherwise: checked against the rasters at 2x,
 * ink mass .995 / 1.018 / .996 and 16-px block correlation .992 / .990 / .992.
 * Paths are zero-length subpaths in quarter-pixel units (viewBox w x 4 by 2920).
 * ------------------------------------------------------------------ */
const LATTICE_TESTI_DOTS = {
  desktop: { w: 1440, h: 730, b: [
    { r: 0.90, o: 0.27, p: 'M1825 2126h0M1825 1981h0M1632 1987h0M1632 2133h0M1631 1843h0M1440 1995h0M2018 1976h0M2210 2118h0M1629 2279h0M1438 1851h0M2211 1972h0M2015 2268h0M2016 1831h0M1823 1836h0M2017 2121h0M1440 2141h0M1822 2272h0M1437 2287h0M2209 1827h0M2013 1687h0M1820 1692h0M1626 1699h0M1433 1706h0M2402 1825h0M2208 2264h0M2206 1683h0M1245 1860h0M1247 2005h0M1247 2150h0M1817 2419h0M1624 2425h0M1432 2433h0M1814 1548h0M2403 2116h0M1244 2296h0M2010 2415h0M1620 1555h0M2404 1970h0M1054 2016h0M2007 1543h0M2204 2412h0M1617 2573h0M2201 1539h0M1426 1562h0M2400 1680h0M1240 1715h0M1051 1870h0M1054 2161h0M2401 2263h0M1051 2308h0M1239 2443h0M2597 2116h0M2004 2562h0M2597 1970h0M2397 2411h0M1810 2567h0M1424 2581h0M2596 1824h0M1232 1571h0M2198 2560h0M2000 1399h0M1046 2454h0M1231 2591h0M2194 1395h0M1806 1405h0M1611 1411h0M2395 1536h0M1038 1581h0M2594 1678h0M1046 1726h0M858 1882h0M861 2028h0M861 2174h0M858 2321h0M2791 1970h0M2595 2263h0M1038 2602h0M1801 2715h0M1220 2739h0M1995 2711h0M1417 1419h0M1608 2721h0M1414 2729h0M2591 2411h0M1222 1427h0M2392 2559h0M1795 1262h0M852 1737h0M2791 2117h0M667 2188h0M853 2468h0M2788 1678h0M2790 1824h0M2190 2709h0M2590 1534h0M664 2335h0M1600 1268h0M2389 1391h0M2789 2265h0M667 2042h0M1990 1256h0M663 1896h0M2786 2414h0M1027 1437h0M1596 2871h0M2586 2561h0M1027 2751h0M1405 1276h0M2584 1389h0M843 1592h0M2384 2709h0M1790 2865h0M1210 1284h0M2784 1533h0M844 2616h0M1207 2888h0M2186 1251h0M2986 2120h0M1985 2861h0M1401 2879h0M659 2483h0M832 1448h0M2985 1826h0M2986 1973h0M2984 2269h0M657 1750h0M1783 1119h0M1587 1125h0M472 2057h0M473 2204h0M2580 2711h0M833 2764h0M2180 2860h0M1979 1113h0M1391 1132h0M2381 1248h0M648 1605h0M468 1910h0M470 2352h0' },
    { r: 0.92, o: 0.28, p: 'M651 2631h0M1014 1293h0M2981 2418h0M1013 2900h0M2983 1679h0M2780 1388h0M2782 2564h0M2376 2860h0M2175 1108h0M2577 1245h0M2980 1533h0M462 1764h0M3181 2125h0M465 2500h0M640 2780h0M1194 1141h0M2371 1104h0M3180 2274h0M457 2648h0M2776 2714h0M819 2914h0M636 1459h0M2572 2862h0M3181 1976h0M818 1303h0M3179 1681h0M3181 1829h0M2977 2569h0M998 1149h0M452 1618h0M278 2222h0M1768 976h0M2773 1243h0M1571 982h0M276 2370h0M277 2074h0M3177 2424h0M2976 1387h0M3176 1534h0M273 1927h0M271 2518h0M1965 970h0M1374 989h0M2568 1101h0M445 2797h0M2162 965h0M1176 997h0M621 1314h0M3377 2131h0M2972 2720h0M2360 961h0M439 1472h0M265 1780h0M800 1159h0M3378 1982h0M262 2668h0M2970 1242h0M2765 1098h0M3377 1833h0M3174 2575h0M2769 2866h0M3376 2281h0M3376 1685h0M3173 1388h0M255 1633h0M81 2093h0M3374 2432h0M978 1006h0M80 2390h0M1949 827h0M2558 957h0M602 1170h0M82 2241h0M3170 2728h0M251 2817h0M2966 2873h0M1751 833h0M76 1944h0M1354 847h0M423 1327h0M1552 840h0M780 1015h0M241 1486h0M75 2539h0M68 1797h0M2963 1097h0M3374 1537h0M67 2689h0M2148 822h0M3168 1242h0M1155 854h0M3372 2584h0M3575 2139h0M3575 1989h0M2756 954h0M2347 817h0M3574 1839h0M3574 2290h0M404 1181h0M3370 1390h0M57 1649h0M225 1340h0M56 2839h0M956 862h0M3573 1690h0M3165 2881h0M581 1025h0M3572 2442h0M1931 684h0M1731 690h0M757 871h0M3572 1541h0M3368 2738h0M1532 697h0M2955 952h0M2546 813h0M1332 704h0M3162 1096h0M3367 1243h0M43 1501h0M2131 679h0M1132 711h0M3570 2595h0M382 1036h0M2746 810h0M931 719h0M3773 1997h0M2332 674h0M204 1194h0M3773 1846h0M3773 2148h0M25 1354h0M3569 1393h0M3364 2892h0M557 880h0M3773 2301h0M3772 2454h0M3568 2749h0M3155 950h0' },
    { r: 0.96, o: 0.30, p: 'M3362 1096h0M3772 1696h0M2532 669h0M3771 1546h0M731 727h0M2946 806h0M181 1047h0M1508 554h0M3566 1245h0M1911 541h0M1709 547h0M356 891h0M3770 2608h0M3564 2905h0M1307 561h0M1105 568h0M3973 2160h0M2112 536h0M3769 1397h0M2734 665h0M3973 2007h0M3973 1855h0M3973 2313h0M529 736h0M3148 804h0M3768 2763h0M3563 1097h0M3972 1704h0M2314 530h0M903 575h0M3356 949h0M3972 2468h0M154 901h0M2936 661h0M701 583h0M3972 1553h0M2517 525h0M3767 1248h0M327 745h0M1685 404h0M1279 417h0M498 591h0M3971 2623h0M1482 411h0M1888 398h0M1076 424h0M2720 520h0M3350 802h0M3970 1402h0M2092 392h0M3764 1099h0M3558 949h0M4174 1866h0M4174 2019h0M4174 2173h0M3970 2779h0M3139 658h0M4174 2328h0M2295 386h0M124 755h0M4174 1713h0M872 432h0M3969 1252h0M4174 2483h0M2924 516h0M295 600h0M3553 801h0M2500 381h0M668 439h0M3761 950h0M4173 1560h0M3342 655h0M4173 2640h0M1658 261h0M1863 254h0M464 447h0M1453 267h0M1043 281h0M3968 1101h0M4173 1408h0M1248 274h0M2705 375h0M4376 2188h0M91 609h0M3128 512h0M4376 1878h0M4376 2032h0M2068 248h0M4173 2798h0M4376 2344h0M838 288h0M2274 242h0M4377 1723h0M4173 1256h0M4377 2501h0M2910 370h0M3758 800h0M259 455h0M4377 1570h0M3547 653h0M3966 951h0M2481 236h0M632 295h0M3334 508h0M4377 2659h0M4172 1105h0M4377 1416h0M1421 124h0M1214 130h0M4377 2818h0M2688 230h0M3117 365h0M53 463h0M1836 111h0M1628 117h0M426 302h0M4580 2048h0M4580 2205h0M4581 1892h0M1007 137h0M3754 651h0M3964 800h0M4581 2363h0M2043 104h0M4378 1263h0M4581 1736h0M2251 97h0M800 144h0M220 309h0M3541 505h0M4172 953h0M4581 2521h0M2896 224h0M593 150h0M4582 1580h0M3325 360h0M4582 2681h0M2460 91h0M4378 1109h0' },
    { r: 1.03, o: 0.34, p: 'M385 157h0M4583 1425h0M12 317h0M3749 502h0M3105 218h0M3961 650h0M4583 2841h0M2669 84h0M4171 801h0M4786 1907h0M4786 2065h0M4786 2224h0M3534 356h0M4787 2383h0M176 164h0M4379 956h0M4584 1270h0M4788 2543h0M4788 1749h0M2880 78h0M3314 213h0M549 6h0M4789 1592h0M4586 1115h0M4789 2704h0M3958 499h0M4170 649h0M340 12h0M3744 352h0M4791 1435h0M4791 2867h0M4380 802h0M3091 71h0M3526 207h0M4994 2084h0M4994 2245h0M130 18h0M4994 1924h0M4588 960h0M4994 2406h0M4793 1278h0M4996 2568h0M3303 64h0M4169 497h0M4996 1765h0M4381 649h0M4998 2731h0M3955 348h0M4796 1121h0M4998 1606h0M3738 202h0M4591 804h0M5000 1446h0M5000 2895h0M3517 57h0M4799 964h0M5203 2105h0M5204 2431h0M5203 2268h0M4168 344h0M5004 1288h0M4382 495h0M5204 1943h0M3952 196h0M4593 649h0M5205 2595h0M5206 1782h0M5208 2760h0M3732 51h0M5008 1129h0M4803 807h0M5209 1620h0M5212 1459h0M4167 191h0M4383 340h0M4596 493h0M5013 970h0M5415 2293h0M5216 1298h0M3948 44h0M5415 2129h0M5416 2458h0M4808 650h0M5416 1964h0M5418 1801h0M5417 2624h0M5420 2791h0M5422 1637h0M5018 811h0M5222 1137h0M4600 337h0M4384 186h0M5426 1474h0M4166 37h0M4813 492h0M5228 976h0M5432 1310h0M5628 2321h0M5024 651h0M5630 1988h0M5629 2154h0M5631 2656h0M5629 2488h0M5633 1821h0M5634 2825h0M5235 815h0M5438 1147h0M4386 30h0M4603 181h0M4818 334h0M5637 1656h0M5031 492h0M5643 1490h0M5446 984h0M5243 653h0M5649 1324h0M4607 23h0M4824 176h0M5039 331h0M5454 820h0M5657 1158h0M5252 491h0M5666 992h0M5464 656h0M4831 16h0M5048 171h0M5262 329h0M5676 826h0M5475 492h0M5057 9h0M5688 659h0M5273 166h0M5488 327h0M5701 492h0M5501 161h0M5716 325h0M5732 157h0' },
  ] },
  tablet: { w: 768, h: 730, b: [
    { r: 0.90, o: 0.28, p: 'M871 1741h0M1075 1658h0M870 1664h0M1076 1735h0M973 1738h0M973 1815h0M870 1819h0M1179 1733h0M768 1746h0M767 1668h0M1075 1891h0M869 1897h0M972 1661h0M1179 1811h0M1076 1813h0M972 1893h0M768 1823h0M766 1901h0M1178 1656h0M1073 1581h0M969 1972h0M866 1975h0M970 1584h0M867 1587h0M764 1591h0M664 1673h0M665 1750h0M665 1828h0M664 1906h0M1177 1889h0M1177 1579h0M1282 1810h0M661 1984h0M562 1834h0M764 1979h0M967 1507h0M864 1511h0M1281 1655h0M1282 1732h0M1072 1969h0M1071 1504h0M661 1596h0M1281 1888h0M1175 1968h0M862 2054h0M1174 1502h0M561 1679h0M562 1756h0M561 1912h0M760 2058h0M761 1515h0M1385 1732h0M1069 2048h0M966 2050h0M1280 1577h0M1385 1654h0M1385 1810h0M657 1519h0M1278 1967h0M963 1431h0M1067 1428h0M558 1602h0M459 1763h0M459 1841h0M1384 1888h0M656 2063h0M859 1434h0M1383 1576h0M458 1919h0M558 1990h0M1172 2047h0M857 2133h0M756 1438h0M1277 1500h0M554 1525h0M457 1685h0M961 2130h0M454 1608h0M1489 1732h0M1382 1967h0M1170 1425h0M1488 1811h0M1276 2046h0M754 2137h0M957 1354h0M652 1443h0M553 2069h0M1064 2127h0M1381 1499h0M1487 1576h0M1488 1654h0M651 2142h0M1062 1351h0M853 1358h0M1488 1889h0M455 1997h0M1274 1423h0M354 1927h0M1168 2126h0M356 1770h0M356 1848h0M1379 2047h0M450 1531h0M1166 1349h0M1486 1969h0M450 2076h0M851 2212h0M749 1362h0M548 1448h0M352 2006h0M548 2148h0M747 2217h0M1592 1655h0M354 1692h0M1272 2126h0M955 2209h0M645 1366h0M1485 1499h0M350 1615h0M1592 1733h0M347 2085h0M1270 1347h0M1378 1422h0M444 1453h0M1059 2207h0M1592 1812h0M846 1281h0M252 1778h0M1592 1891h0M1055 1275h0M541 1371h0M250 1700h0M252 1857h0M251 1936h0M1484 2049h0M1376 2127h0M444 2156h0M1163 2206h0M644 2222h0M540 2228h0M742 1285h0M1591 1577h0M951 1278h0M1590 1971h0M346 1537h0M1482 1421h0M1374 1345h0M1589 1499h0M248 2014h0M1160 1272h0M1267 2207h0M341 2164h0M637 1290h0M1697 1735h0M948 2290h0M843 2293h0M246 1622h0M1588 2051h0M1052 2288h0M739 2297h0M1697 1815h0M244 2094h0M1480 2129h0M437 2235h0M636 2302h0M1265 1270h0M436 1376h0M241 1544h0M1695 1578h0M1696 1657h0M1696 1894h0M339 1460h0M1156 2287h0M532 1294h0M1372 2208h0M148 1866h0M943 1202h0M838 1205h0M532 2308h0M148 1788h0M1695 1974h0M1153 1196h0M1587 1421h0M147 1945h0M1048 1199h0M1479 1344h0M144 2024h0M1370 1268h0M1694 1500h0M333 2244h0M733 1209h0M145 1709h0M238 2173h0M1261 2288h0M428 2315h0M234 1467h0M1477 2210h0M730 2378h0M627 1213h0M142 1630h0M1693 2055h0M1585 2132h0M834 2374h0M1259 1194h0M427 1300h0M1801 1818h0M140 2104h0M1044 2369h0M331 1382h0M1801 1738h0' },
    { r: 0.93, o: 0.29, p: 'M1801 1659h0M939 2371h0M626 2383h0M1584 1344h0M1801 1898h0M1366 2289h0M230 2253h0M1475 1267h0M324 2324h0M1692 1422h0M1149 2369h0M43 1797h0M44 1877h0M522 2389h0M1800 1979h0M828 1129h0M522 1218h0M136 1552h0M1800 1580h0M934 1126h0M1364 1192h0M321 1305h0M226 1389h0M134 2184h0M1582 2214h0M1040 1122h0M1799 1501h0M43 1956h0M40 2036h0M417 2396h0M129 1474h0M1691 2136h0M1472 2292h0M1255 2370h0M1145 1120h0M1580 1266h0M722 1133h0M41 1718h0M1798 2060h0M36 2115h0M616 1137h0M36 1640h0M1907 1822h0M824 2455h0M719 2459h0M416 1223h0M1690 1344h0M126 2264h0M220 2334h0M1907 1742h0M929 2453h0M1252 1117h0M1798 1423h0M1035 2452h0M614 2464h0M1470 1190h0M215 1311h0M1906 1662h0M1906 1903h0M1360 2371h0M313 2405h0M1141 2451h0M30 2195h0M1688 2218h0M1906 1583h0M510 1141h0M310 1228h0M30 1561h0M510 2470h0M1905 1984h0M1578 2296h0M405 2477h0M1576 1189h0M120 1396h0M116 2344h0M923 1049h0M23 1482h0M1796 2141h0M22 2276h0M1467 2374h0M209 2414h0M1247 2452h0M1796 1344h0M1030 1046h0M817 1053h0M1358 1115h0M1686 1266h0M1905 1503h0M710 1057h0M404 1146h0M604 1060h0M1904 2065h0M1137 1043h0M204 1234h0M109 1318h0M812 2538h0M1464 1113h0M2012 1746h0M1684 2301h0M1354 2454h0M301 2486h0M918 2536h0M2012 1827h0M2012 1586h0M707 2541h0M1243 1041h0M13 1404h0M1904 1424h0M2012 1666h0M2012 1908h0M1794 2224h0M105 2425h0M1025 2534h0M602 2546h0M497 1065h0M12 2356h0M1573 2379h0M297 1151h0M496 2552h0M1683 1188h0M2012 1990h0M1793 1266h0M1903 2148h0M196 2496h0M1131 2534h0M390 1069h0M1571 1112h0M2011 1506h0M391 2559h0M912 973h0M1351 1038h0M1460 2458h0M804 977h0M1238 2536h0M1902 1345h0M697 980h0M190 1156h0M97 1240h0M1019 970h0M2011 2072h0M287 2568h0M1458 1036h0M1680 2384h0M92 2506h0M693 2624h0M589 984h0M2010 1426h0M1791 2307h0M1127 967h0M2119 1833h0M1901 2230h0M2119 1752h0M800 2621h0M1346 2538h0M587 2629h0M1679 1110h0M1234 964h0M1900 1266h0M2119 1915h0M2010 2155h0M906 2619h0M481 2635h0M282 1074h0M2118 1590h0M2119 1671h0M1568 2462h0M182 2577h0M1790 1188h0M482 988h0M2118 1997h0M1566 1034h0M376 2642h0M1121 2619h0M82 1162h0M1013 2618h0M1342 961h0M374 992h0M174 1079h0M2009 1347h0M2118 1509h0M1899 2314h0M1788 2391h0M1454 2542h0M1676 2468h0M77 2588h0M2118 2080h0M2008 2238h0M899 897h0M790 900h0M1007 894h0M682 904h0M1451 959h0M1787 1109h0M1229 2620h0M271 2650h0M1898 1188h0M2118 1429h0M2226 1758h0M266 997h0M1116 890h0M574 908h0M2008 1267h0M2226 1676h0M2226 1923h0M2226 1840h0M1337 2623h0M166 2659h0M2117 2164h0M1674 1032h0M1562 2547h0' },
    { r: 0.98, o: 0.32, p: 'M1224 887h0M66 1084h0M465 912h0M2007 2323h0M1896 2399h0M2226 1595h0M1784 2476h0M2226 2006h0M1559 956h0M2226 1514h0M2117 1349h0M1446 2628h0M61 2670h0M1333 884h0M157 1001h0M356 916h0M2116 2248h0M1671 2554h0M2226 2089h0M2006 1188h0M1783 1031h0M1895 1109h0M884 820h0M666 828h0M2116 1269h0M2226 1432h0M775 824h0M1443 882h0M1555 2633h0M994 817h0M556 831h0M248 920h0M2334 1848h0M2334 1683h0M2005 2408h0M1893 2484h0M1668 954h0M48 1006h0M2334 1765h0M2226 2173h0M1103 814h0M1780 2561h0M447 835h0M2334 1932h0M2116 2332h0M2334 1600h0M1213 810h0M2334 2015h0M1892 1030h0M2225 1352h0M2004 1108h0M1552 879h0M138 924h0M2115 1188h0M337 838h0M1323 807h0M2334 1518h0M2225 2258h0M1665 2640h0M1778 952h0M2334 2100h0M2225 1270h0M2003 2494h0M868 744h0M758 747h0M2114 2418h0M1890 2570h0M1662 876h0M28 928h0M2334 1436h0M1434 804h0M227 842h0M2225 2344h0M979 740h0M648 751h0M2443 1774h0M2335 2184h0M2443 1857h0M1775 2648h0M2443 1690h0M537 754h0M2114 1108h0M2002 1029h0M1090 737h0M2443 1941h0M1888 950h0M427 758h0M117 846h0M2335 1355h0M1201 733h0M1544 801h0M2443 1607h0M2443 2026h0M2225 1190h0M2335 2270h0M316 762h0M2444 1524h0M2113 2505h0M2001 2580h0M1773 874h0M2444 2111h0M2225 2430h0M1312 730h0M2335 1273h0M1886 2657h0M7 850h0M2444 2197h0M205 765h0M2112 1028h0M2444 1441h0M1656 798h0M2335 2356h0M1999 949h0M739 671h0M851 667h0M2224 1109h0M2553 1783h0M2553 1867h0M1424 726h0M628 674h0M1885 871h0M963 663h0M1075 660h0M2553 1952h0M516 678h0M2553 1698h0M2112 2592h0M94 769h0M2553 2038h0M405 681h0M2445 1358h0M2445 2283h0M1998 2668h0M2553 1614h0M2224 2517h0M2336 1191h0M1536 723h0M1768 795h0M1187 656h0M2554 2124h0M2336 2443h0M293 684h0M2554 1530h0M2111 948h0M2224 1028h0M2446 2370h0M2446 1276h0M1300 652h0M181 688h0M2555 1447h0M1997 869h0M2555 2210h0M1648 719h0M2224 2605h0M2336 1109h0M1413 648h0M2336 2531h0M1880 792h0M2110 2681h0M2663 1793h0M832 590h0M719 594h0M606 597h0M2447 1193h0M2663 1878h0M945 586h0M494 601h0M2664 1964h0M2556 2297h0M69 691h0M2556 1363h0M2664 1708h0M1059 582h0M381 604h0M2664 2051h0M2664 1622h0M2447 2458h0M1526 644h0M2109 867h0M1762 716h0M2224 946h0M2666 1538h0M1172 578h0M2336 1027h0M2665 2138h0M268 607h0M2558 1279h0M2558 2385h0M1994 789h0M2448 1110h0M2336 2620h0M2667 2225h0M2223 2694h0M155 610h0M1286 574h0M2667 1453h0M1876 712h0M1640 640h0M2448 2546h0M1401 570h0M2560 1196h0M2560 2474h0M812 513h0M697 516h0M42 613h0M2223 865h0M2669 1368h0M2775 1891h0M2668 2313h0M2775 1804h0' },
    { r: 1.07, o: 0.36, p: 'M2775 1978h0M583 520h0M2337 945h0M2776 1718h0M469 524h0M2776 2065h0M926 509h0M2108 786h0M2776 1632h0M1755 636h0M2450 1028h0M355 527h0M1041 505h0M2450 2636h0M2337 2710h0M241 530h0M1516 566h0M2670 2402h0M2778 1546h0M2778 2153h0M1990 708h0M2671 1283h0M1156 500h0M2562 2563h0M2562 1112h0M2779 2242h0M127 533h0M2780 1460h0M1272 496h0M1870 632h0M1632 561h0M2222 783h0M12 536h0M2673 2491h0M2338 863h0M2451 944h0M2673 1199h0M2781 2330h0M2452 2726h0M2106 705h0M2782 1374h0M2888 1992h0M2888 1817h0M2564 1028h0M790 435h0M674 439h0M2889 1729h0M2888 1904h0M1388 491h0M2564 2653h0M558 443h0M1748 556h0M2889 2081h0M442 446h0M327 449h0M906 431h0M2890 1642h0M2784 2420h0M2676 2582h0M1986 628h0M2891 2170h0M1022 427h0M1505 486h0M212 452h0M2676 1114h0M2785 1288h0M2892 1554h0M2893 2259h0M2338 780h0M1139 422h0M2453 861h0M96 455h0M2567 944h0M2894 1467h0M1622 481h0M1865 551h0M2222 701h0M2787 2510h0M1256 417h0M2567 2745h0M2788 1202h0M2895 2349h0M2679 2673h0M2103 623h0M2680 1029h0M2897 1380h0M3002 1830h0M1374 412h0M3002 2008h0M3002 1919h0M531 365h0M3003 1741h0M3003 2098h0M2791 2602h0M2899 2440h0M648 361h0M414 369h0M766 357h0M1740 476h0M1982 546h0M3004 1653h0M2792 1116h0M883 353h0M2455 778h0M297 372h0M3005 2188h0M1493 407h0M2339 697h0M2570 860h0M2900 1293h0M1002 348h0M3007 1564h0M180 375h0M2683 2765h0M3007 2279h0M2221 619h0M63 377h0M2902 2531h0M2683 944h0M3009 1476h0M1120 343h0M2795 2694h0M1859 470h0M2904 1206h0M3010 2370h0M1612 401h0M2796 1030h0M2101 541h0M1239 338h0M3013 1387h0M2907 2623h0M2457 694h0M2573 775h0M3014 2461h0M1978 465h0M2909 1119h0M2340 614h0M2687 858h0M1359 333h0M1731 395h0M2800 2786h0M3017 1299h0M2220 536h0M1480 327h0M3018 2554h0M2801 943h0M2912 2716h0M1852 389h0M2914 1031h0M3022 1210h0M2098 459h0M2577 690h0M1600 321h0M2692 772h0M2460 609h0M3024 2647h0M2806 857h0M2917 2810h0M2341 530h0M1973 383h0M3027 1122h0M1722 314h0M2220 453h0M2920 944h0M3029 2740h0M1845 307h0M2580 605h0M2697 686h0M2812 770h0M2095 376h0M2462 525h0M3034 1033h0M3036 2835h0M2927 856h0M2342 446h0M1968 300h0M3041 944h0M2219 369h0M2703 600h0M2585 519h0M2819 682h0M2934 767h0M2465 440h0M2092 292h0M3048 855h0M2343 361h0M2708 513h0M2826 595h0M2942 679h0M2589 433h0M2218 284h0M3057 765h0M2468 354h0M2344 276h0M2834 507h0M2715 425h0M2950 590h0M2594 346h0M2471 267h0M2960 500h0M2842 418h0M2722 337h0M2600 258h0M2970 410h0M2851 329h0M2730 249h0M2981 319h0M2861 239h0M2993 228h0' },
  ] },
  mobile: { w: 390, h: 730, b: [
    { r: 0.90, o: 0.27, p: 'M147 1801h0M343 1722h0M245 1724h0M245 1798h0M342 1648h0M244 1651h0M148 1727h0M440 1794h0M50 1805h0M244 1872h0M48 1879h0M50 1731h0M343 1795h0M341 1869h0M147 1654h0M146 1875h0M49 1658h0M242 1578h0M441 1720h0M145 1581h0M440 1646h0M46 1953h0M340 1575h0M47 1585h0M241 1946h0M144 1949h0M439 1868h0M141 1508h0M539 1719h0M339 1944h0M43 1512h0M338 1502h0M438 1573h0M538 1645h0M538 1793h0M437 1942h0M238 2021h0M239 1505h0M636 1793h0M537 1867h0M336 2019h0M436 1500h0M536 1571h0M140 2024h0M42 2028h0M636 1644h0M535 1942h0M637 1718h0M235 1432h0M334 1429h0M434 2018h0M135 2099h0M137 1435h0M38 1439h0M534 1498h0M635 1867h0M432 1427h0M635 1571h0M735 1793h0M37 2103h0M735 1719h0M532 2017h0M332 2094h0M531 1425h0M633 1497h0M735 1644h0M734 1868h0M634 1942h0M430 2093h0M233 2096h0M131 1363h0M230 1359h0M329 1357h0M733 1571h0M32 1366h0M428 1354h0M631 2018h0M630 1424h0M529 2093h0M30 2179h0M732 1497h0M834 1795h0M732 1944h0M326 2170h0M227 2172h0M129 2175h0M833 1645h0M834 1720h0M833 1870h0M628 2094h0M224 1287h0M25 1294h0M527 1352h0M425 2170h0M323 1284h0M832 1571h0M730 2020h0M124 1290h0M729 1423h0M831 1946h0M626 1351h0M423 1282h0M524 2170h0M122 2252h0M221 2249h0M831 1497h0M320 2247h0M727 2096h0M23 2255h0M522 1280h0M933 1722h0M932 1647h0M933 1797h0M932 1873h0M829 2022h0M624 2171h0' },
    { r: 0.93, o: 0.29, p: 'M932 1572h0M419 2246h0M726 1350h0M828 1423h0M216 1215h0M116 1218h0M622 1278h0M316 1212h0M931 1949h0M519 2247h0M930 1498h0M16 1221h0M416 1209h0M213 2326h0M113 2328h0M827 2099h0M1032 1800h0M929 2026h0M724 2173h0M312 2324h0M14 2332h0M1032 1876h0M826 1349h0M516 1207h0M722 1277h0M1032 1649h0M1032 1724h0M619 2248h0M412 2324h0M208 1142h0M1031 1574h0M107 1145h0M928 1424h0M824 2176h0M1031 1953h0M1030 1499h0M512 2325h0M308 1139h0M6 1149h0M719 2251h0M409 1137h0M617 1205h0M926 1349h0M822 1276h0M1029 2030h0M927 2103h0M1132 1728h0M203 2404h0M103 2406h0M1132 1804h0M1132 1652h0M717 1203h0M1132 1881h0M510 1134h0M1029 1424h0M613 2326h0M304 2402h0M924 2181h0M820 2254h0M1132 1576h0M1131 1958h0M404 2402h0M611 1132h0M1028 2108h0M198 1070h0M96 1073h0M1131 1501h0M299 1067h0M923 1275h0M818 1202h0M1027 1350h0M714 2329h0M505 2403h0M1130 2035h0M400 1064h0M92 2484h0M921 2259h0M712 1130h0M1129 1426h0M1233 1732h0M1025 2186h0M1232 1580h0M193 2482h0M1233 1656h0M1232 1886h0M606 2405h0M294 2481h0M502 1061h0M1233 1809h0M1129 2114h0M815 2333h0M920 1202h0M1024 1275h0M1232 1964h0M604 1059h0M395 2481h0M814 1129h0M1232 1504h0M84 1001h0M1128 1351h0M187 997h0M708 2408h0M1231 2042h0M289 994h0M917 2338h0M497 2483h0M1023 2265h0M391 991h0M1231 1428h0M1334 1737h0M1334 1815h0M1127 2192h0M80 2564h0M706 1057h0M493 989h0M1021 1201h0' },
    { r: 0.96, o: 0.30, p: 'M1334 1660h0M181 2562h0M599 2485h0M1126 1276h0M1334 1584h0M1230 2121h0M810 2413h0M283 2561h0M916 1128h0M1334 1893h0M596 986h0M385 2561h0M1230 1352h0M1334 1971h0M808 1055h0M1333 1507h0M1020 2345h0M702 2489h0M1125 2272h0M71 928h0M1229 2200h0M1124 1201h0M1333 2050h0M913 2418h0M277 922h0M174 925h0M1333 1431h0M488 2563h0M1018 1127h0M699 984h0M1436 1743h0M380 919h0M1228 1277h0M1436 1821h0M1332 2129h0M911 1053h0M1436 1900h0M1436 1666h0M804 2493h0M591 2566h0M484 916h0M1436 1979h0M1436 1588h0M1122 2352h0M1016 2425h0M1228 2280h0M802 981h0M1332 1354h0M694 2570h0M587 913h0M1436 1511h0M1436 2058h0M1332 2209h0M1014 1052h0M1121 1126h0M908 2500h0M1227 1201h0M56 855h0M1436 1434h0M264 849h0M160 852h0M906 979h0M1331 1278h0M1539 1829h0M1226 2361h0M1539 1672h0M691 910h0M798 2575h0M369 846h0M1538 1750h0M1435 2138h0M1120 2433h0M1539 1908h0M1331 2289h0M1012 2507h0M473 842h0M1539 1594h0M1435 1357h0M1539 1988h0M795 908h0M1118 1051h0M1330 1202h0M1225 1126h0M1010 977h0M1539 1516h0M1539 2068h0M1435 2219h0M902 2581h0M578 840h0M1435 1280h0M1330 2371h0M1224 2442h0M1116 2515h0M145 779h0M40 783h0M900 905h0M1539 1438h0M1539 2148h0M1435 2300h0M250 776h0M683 836h0M1329 1126h0M356 773h0M1007 2589h0M1223 1050h0M1539 1360h0M1435 1203h0M461 769h0M1115 976h0M1539 2230h0M788 833h0M1005 903h0M1329 2453h0M1435 2382h0M1222 2525h0M567 766h0' },
    { r: 1.03, o: 0.34, p: 'M1540 1282h0M1113 2598h0M1328 1049h0M894 830h0M1220 974h0M1540 2312h0M23 710h0M129 706h0M1434 1126h0M235 703h0M1111 900h0M673 762h0M342 699h0M1327 2536h0M1540 1204h0M1434 2465h0M1219 2608h0M780 759h0M1540 2394h0M448 696h0M1000 828h0M1326 973h0M555 692h0M1434 1049h0M1218 898h0M887 756h0M1540 1127h0M1434 2548h0M1107 825h0M1540 2478h0M1326 2620h0M663 688h0M218 630h0M111 633h0M326 626h0M994 752h0M1434 972h0M771 685h0M1325 896h0M434 622h0M1541 1049h0M1433 2633h0M1215 822h0M1541 2562h0M879 681h0M543 618h0M1103 749h0M1541 971h0M92 560h0M652 614h0M1433 894h0M200 556h0M1323 819h0M988 677h0M310 552h0M1542 2648h0M761 610h0M1212 746h0M419 548h0M1098 673h0M529 544h0M1542 892h0M871 605h0M1432 817h0M1321 742h0M639 539h0M70 486h0M981 601h0M181 482h0M1208 669h0M292 478h0M750 534h0M403 473h0M1542 814h0M1432 739h0M1092 596h0M862 530h0M514 469h0M1319 665h0M626 464h0M48 412h0M974 525h0M1204 592h0M160 408h0M1543 735h0M272 403h0M739 459h0M1431 660h0M385 399h0M1086 519h0M852 454h0M1317 587h0M498 394h0M612 388h0M1200 514h0M966 448h0M1544 656h0M726 383h0M1430 582h0M1080 442h0M1314 508h0M841 377h0M1545 576h0M1196 436h0M957 371h0M1430 502h0M1073 364h0M1312 430h0M1546 496h0M1191 357h0M1429 423h0M1309 350h0M1547 416h0M1428 343h0M1548 335h0' },
  ] },
}
const testiDotUris = {}
export function latticeTestiDots(dev, ink = '#111111') {
  const v = LATTICE_TESTI_DOTS[dev] || LATTICE_TESTI_DOTS.desktop
  const key = dev + ink
  return testiDotUris[key] || (testiDotUris[key] = {
    h: v.h,
    uri: 'data:image/svg+xml,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${v.w * 4} ${v.h * 4}" preserveAspectRatio="xMidYMid slice">` +
      v.b.map((q) => `<path d="${q.p}" fill="none" stroke="${ink}" stroke-opacity="${q.o}" stroke-width="${+(q.r * 8).toFixed(2)}" stroke-linecap="round"/>`).join('') +
      '</svg>'),
  })
}

/* ------------------------------------------------------------------ *
 * The header title's fit (plans/header-fit.md, user call 2026-11-18):
 * a long name is set smaller, gradually, until the title block fits the
 * share of the header a title may take, and never below half the size its
 * layout draws. The page's own fits only ever read WIDTH (`100cqi / ems`);
 * this reads the wrapped block's HEIGHT as well, in the same per-face ems.
 * `sectionVm` calls it once per header and hands EncoreSection one number,
 * `titleK` (the fraction of the layout's own size), so EncoreSection does no
 * maths and every seed (k = 1) renders as it always did.
 * ------------------------------------------------------------------ */
export const TITLE_FIT = {
  floor: 0.5,   // never below this fraction of the layout's own size
  share: 0.4,   // the title block's share of the header's height (the knob)
  margin: 1.01, // the tables are within 0.5% of the DOM, a hair over; this is the rest
}

// The header's title sites, by template then design (arch % designCount), each
// `[desktop, tablet, mobile]` where it has three numbers. Read off the renders
// (scripts/title-fit-sites.mjs prints them), not derived:
//   b     the size the layout sets the name at, unfaced px (the ramp token)
//   lh    its line height, a multiple of that size
//   il    1 = the whole name is one wrapping run, 0 = word 1 stands on its own
//         line and the rest wraps below it (Title's `inline`)
//   W     the width the name wraps in
//   R     the header's own height, which `share` takes a part of
//   room  where the title has less than that before it meets a neighbour
//   bs    layout 1 only: the room beside the portrait card, which a one-line
//         name keeps; wider than that and the name drops under the card at W
const TS = (b, lh, il, W, R, room, bs) => ({ b, lh, il, W, R, room, bs })
export const TITLE_SITES = {
  Retro: [
    TS([105, 77, 77], 0.75, [1, 1, 0], [1088, 708, 370], [614, 1024, 844], [223.8, 640, 514], [897, 540, 0]),
    TS([79, 60, 40], 0.89, [1, 1, 1], [521, 332, 370], [740, 870, 660], [214]),
    TS([78.72, 60, 40], 0.89, [1, 1, 1], [876.6, 417.7, 350], [738, 1024, 844]),
    TS([104.96, 77, 48], 0.75, [0, 1, 1], [806.1, 561.5, 350], [738, 1024, 844]),
    TS([46, 36, 29], 0.92, [0, 0, 0], [284, 284, 284], [738, 668, 588]),
    TS([86, 60, 29], 0.92, [0, 0, 0], [1040, 660, 334], [670, 545, 550]),
  ],
  Lime: [
    TS([164, 120, 120], 0.75, [1, 1, 0], [1088, 708, 370], [614, 1024, 844], [234.4, 624, 503], [880.3, 540, 0]),
    TS([107, 81, 54], 0.89, [1, 1, 1], [521, 332, 370], [739, 923, 694], [266, 276, 276]),
    TS([107, 81, 54], 0.89, [1, 1, 1], [894.7, 440, 350], [738, 1024, 647]),
    TS([164, 120, 72], 0.75, [0, 1, 1], [806.1, 561.5, 350], [738, 1024, 844]),
  ],
  Grunge: [
    TS([162, 95, 95], 0.75, [1, 1, 1], [1088, 708, 370], [614, 1024, 844], [234.4, 624, 503], [880.3, 540, 0]),
    TS([107, 81, 46], 0.89, [1, 1, 1], [521, 332, 370], [740, 911, 694], [279, 291, 291]),
    TS([107, 81, 46], 0.89, [1, 1, 1], [894.7, 440, 350], [738, 1024, 647]),
    TS([162, 95, 52], 0.75, [1, 1, 1], [806.1, 561.5, 350], [738, 1024, 844]),
  ],
  Editorial: [
    TS([147, 107, 107], 0.75, [1, 1, 1], [880.3, 540, 370], [614, 1024, 844], [428, 792, 380]),
    TS([97, 73, 48], 0.89, [1, 1, 1], [521, 332, 370], [740, 913, 664], [282, 309, 309]),
    TS([97, 73, 48], 0.89, [1, 1, 1], [894.7, 440, 350], [738, 1024, 695]),
    TS([147, 107, 64], 0.75, [0, 1, 1], [806.1, 561.5, 350], [738, 1024, 844]),
  ],
  Pop: [
    TS([103, 75, 75], 0.75, [1, 1, 1], [880.3, 540, 370], [614, 1024, 844], [428, 792, 503]),
    TS([67, 51, 36], 0.89, [1, 1, 1], [521, 332, 370], [800, 868, 733]),
    TS([67, 51, 36], 0.89, [1, 1, 1], [894.7, 440, 350], [738, 1024, 647]),
    TS([103, 75, 46], 0.75, [0, 1, 1], [806.1, 561.5, 350], [738, 1024, 844]),
  ],
  // Lattice's layout-1 header (HeaderV0): one wrapping run at 105 / 79 / 51 at lh 0.86 in the
  // frame's own column (915.72 x 0.82 at 1440, then the whole row beside the card at 768 and the
  // whole row under it at 390), in a hero that is 750 at the two narrow widths. The seed is one
  // line at 1440 and two at 768 and 390; the name never drops under the card, so there is no
  // `bs` and no `room`. Layouts 3-4 are placeholders and copy Pop's rows, but design 2's `R`
  // follows its own card's large portrait (2026-12-10).
  Lattice: [
    TS([105, 79, 51], 0.86, [1, 1, 1], [751, 489.8, 342], [614, 750, 750]),
    // Layout 2 (LatticeHero2, plans/lattice/layout-2.md section 1): 132 / 95 / 55 frame px (108.24 at 1440 x 0.82) at lh 0.961, tracked -4.2 %, in the
    // copy column (778.69 x 0.82 = 638.53, 692.4, 329.62), in a hero of 900 x 0.82 / 1024 / 860. A name of two words stands one to a line, as the
    // frames type `Kai` over `Mercer` even at 768, where both fit on one; any other name wraps as it fits (user call, 2026-12-23), so
    // sectionVm passes `inline` over the site's `il`. Its stage is in cqw, so no `pageW`.
    TS([108.24, 95, 55], 0.961, [1, 1, 1], [638.53, 692.4, 329.62], [738, 1024, 860.04]),
    TS([67, 51, 36], 0.89, [1, 1, 1], [894.7, 440, 350], [738, 1024, 647]),
    TS([103, 75, 46], 0.75, [0, 1, 1], [806.1, 561.5, 350], [738, 1024, 844]),
  ],
  // Paperback's layout-1 header (HeaderV0): one wrapping run at 113 / 86 / 55 (the frame's 138.24 x
  // 0.82 at 1440, 86 and 55 verbatim) at lh 0.8, set -0.035em in Bricolage ExtraBold. W is the room the
  // name has, in the frame's px x 0.82 at 1440: 640 frame px (the frame's own column is 617.64, which
  // its 623 px seed overruns by 5, so the exact column would wrap the seed) stops short of the photo
  // card's foot corner at x 884; at 768 the row between the avatar's 184 and the right gutter; at 390
  // the stage. The hero is 750 at the two narrow widths, so R is 750 there. The name grows upward (its
  // column is anchored at the foot), so there is no `room` and no `bs`. Layouts 3-4 copy Pop's rows (as Lattice's, its own `W` / `R` / `room` aside).
  // Layout 2 (PaperbackHero2, section 1): one wrapping run at 128 / 96 / 59 (104.96 at 1440 x 0.82) at lh 0.9 in the name card's content
  // box (489.43 x 0.82 = 401.33, 654, 293.56), in a hero of 972 x 0.82 / 1080 / 888. The first word stands on its own line at every width
  // (`il` 0: the frames type `Kai` and `Mercer` on two lines even at 768, where both fit on one); the card grows with its rows, so there is
  // no `room`. Its stage is in cqw, so the fit is read at the frame's own width (sectionVm passes no `pageW`), as Midcentury's.
  Paperback: [
    TS([113, 86, 55], 0.8, [1, 1, 1], [524.8, 531.7, 342], [614, 750, 750]),
    TS([104.96, 96, 59], 0.9, [0, 0, 0], [401.33, 654, 293.56], [797.04, 1080, 888]),
    // Layout 3 (PaperbackHero3, plans/paperback/layout-3.md section 1): one wrapping run at 100 / 84 / 49 frame px (82 at 1440 x 0.82) at lh 0.9
    // in the name card's content box (573.39 x 0.82 = 470.18, 625.42, 274.28), in a hero of 900 x 0.82 / 1024 / 843.9. The narrow boxes are
    // read 3 and 7 % under, what Bricolage's small optical sizes set over the table's. The card grows upward over the photograph.
    TS([82, 84, 49], 0.9, [1, 1, 1], [470.18, 607, 256], [738, 1024, 843.9]),
    TS([103, 75, 46], 0.75, [0, 1, 1], [806.1, 561.5, 350], [738, 1024, 844]),
  ],
  // Headliner's layout-1 header (HeadlinerHero): one wrapping run in Anton at 267.84 / 156 / 58 frame px (x 0.82 at
  // 1440 = 219.63), lh 0.98, set -0.005em, anchored by its foot so a longer name grows upward. W is the room between
  // the gutters (the frame's own text box: 1342.08 x 0.82 at 1440, 715.77 at 768, 342 at 390) and the hero is 738 /
  // 900 / 900 tall. The seed ("KAI MERCER", 4.37em) is one line at every width; the ring and the block arrow stand
  // right of x 1241 x 0.82, past W, so there is no `room` and no `bs`. Layouts 2-4 copy Pop's rows (as Lattice's, its own `W` / `R` / `room` aside). The desktop name has a
  // room of its own while the tagline stands over it (HEADLINER_TAG_ROOM, JP-199).
  Headliner: [
    TS([219.63, 156, 58], 0.98, [1, 1, 1], [1100.5, 715.8, 342], [738, 900, 900]),
    // Layout 2 (HeadlinerHero2, plans/headliner/layout-2.md section 1): one wrapping run at 236 / 170 / 98 frame px (193.52 at 1440 x 0.82) in
    // the copy column (778.69 x 0.82 = 638.53, 692.4, 329.62), in a hero of 900 x 0.82 / 1024 / 856.8. The frames type `Kai` over `Mercer`,
    // and 4.37em is wider than the column at every width, so the plain wrap is the frame's break; two lines at the full size always stand.
    TS([193.52, 170, 98], 0.96, [1, 1, 1], [638.53, 692.4, 329.62], [738, 1024, 856.8]),
    TS([67, 51, 36], 0.89, [1, 1, 1], [894.7, 440, 350], [738, 1024, 647]),
    TS([103, 75, 46], 0.75, [0, 1, 1], [806.1, 561.5, 350], [738, 1024, 844]),
  ],
}
// Backline's layout-1 header (BacklineHero): one wrapping run in TT2020 at 201.6 / 125 / 61 frame px (x 0.82 at 1440 =
// 165.31), lh 0.82 (the frames' 165.312 / 102.5 / 50.02), tracked -0.045em, anchored by its foot so a longer name grows
// upward. W is the room between the gutters (the frame's own text box: 1342.08 x 0.82 at 1440, 715.77 at 768, 342 at
// 390) and the hero is 975.30 x 0.82 = 799.74 / 914.44 / 880 tall. The seed ("kai mercer" and its dot, 11 cells of 0.502
// em) is one line at every width (the tablet's 5.52em of 5.73, the phone's 5.52em of 5.61: the dot counts, `ttEms`
// callers add it to the last word). The photograph, the bar and the chips stand clear of it, so no `room` and no `bs`.
// Layout 2 (BacklineHero2, plans/backline/layout-2.md section 1): one run at 128 / 104 / 59 frame px (104.96 at 1440 x 0.82) at lh 0.92 in the sheet's
// copy column (578.5 x 0.82 = 474.37, 647.2, 288.08), in a hero of 900 x 0.82 / 1024 / 843.78. The first word stands on its own line at every width
// (`il` 0, Paperback's rule: the frames type `kai` over `mercer.` even at 768, where both fit on one). Its stage is in cqw, so no `pageW`.
// Layouts 3-4 are the placeholders and copy Headliner's.
TITLE_SITES.Backline = [
  TS([165.31, 125, 61], 0.82, [1, 1, 1], [1100.5, 715.77, 342], [799.74, 914.44, 880]),
  TS([104.96, 104, 59], 0.92, [0, 0, 0], [474.37, 647.2, 288.08], [738, 1024, 843.78]),
  ...TITLE_SITES.Headliner.slice(2),
]

// Midcentury's layout-1 header (MidcenturyHero): one wrapping run in League Spartan Bold at 135 / 84 / 41 frame px (x 0.82 at 1440 =
// 110.7), lh 0.8, upper-cased and tracked +0.005em, at the foot of the grid's last row beside the avatar (under it at 390). W is the
// room the row leaves it (the cell's content less the 132 avatar and its 28 gap: 884.57 x 0.82 at 1440, 380.64 at 768; the cell's
// 324.54 at 390), and the hero is 738 / 1024 / 844.4. The row is a fixed cell, so the name is held to it by `MIDCENTURY_NAME_ROOM`
// (passed as the fit's ceiling): the seed is one line at 1440 and 390 and two at 768, as the frames set it. Layouts 3-4 are the
// placeholders and have no site yet (the fit leaves them at 1).
// Layout 2 (MidcenturyHero2, plans/midcentury/layout-2.md section 1): one wrapping run at 100 / 100 / 37 frame px (82 at 1440 x 0.82)
// at lh 0.9 (0.973 at 390) in the copy column (431.38 x 0.82 = 353.73, 411, 181.45), in a hero of 900 x 0.82 / 1024 / 844.82. The
// frames type `Kai` over `Mercer`, and the column is narrower than the two words at every width, so the plain wrap is the frame's
// (`il` 1). Two lines at full size always stand; a third is where the name sets smaller. No `pageW`, as layout 1 (the stage is in cqw).
TITLE_SITES.Midcentury = [
  TS([110.7, 84, 41], 0.8, [1, 1, 1], [725.35, 380.64, 324.54], [738, 1024, 844.4]),
  TS([82, 100, 37], 0.9, [1, 1, 1], [353.73, 411, 181.45], [738, 1024, 844.82]),
]
// The height the name's cell leaves it, canvas px: the 144 frame px of the 200 row less its 28 padding each way (x 0.82 at 1440),
// and at 390 one line of the frame's 41 (34), which a longer name keeps by shrinking, to two lines at the half-size floor.
export const MIDCENTURY_NAME_ROOM = { desktop: 118.08, tablet: 144, mobile: 34 }

// The lines a name takes set at size `s` in a column `W` wide: greedy word wrap
// in ems; a word wider than the column never fits (Infinity), and when `inline`
// is false word 1 stands alone on the first line.
function titleLines(words, space, s, W, inline) {
  // A word fits when its own width does (the layouts' widest-word fits are exact,
  // so this one is too: a seed they already fit must come back as it was); the
  // margin is spent on where a line breaks.
  const word = W / s
  const room = word / TITLE_FIT.margin
  let lines = 0
  let rest = words
  if (!inline) {
    if (words[0] > word) return Infinity
    lines = 1
    rest = words.slice(1)
  }
  let cur = -1
  for (const w of rest) {
    if (w > word) return Infinity
    if (cur >= 0 && cur + space + w <= room) cur += space + w
    else { lines++; cur = w }
  }
  return lines
}

// The largest size, between `floor × base` and `base`, at which the name's
// wrapped block fits `H` (or, with `beside`, the whole name stands on one line
// beside the portrait card). `base` back when it already fits: the seeds.
export function fitTitleSize({ words, space, inline, W, H, lh, base, beside = 0, minLines = 2, floor = TITLE_FIT.floor }) {
  if (!words.length) return base
  // `minLines` lines at the layout's own size always stand (a seed that wraps in
  // its own frame is the frame's); layout 1 has a one-line seed, and its stacked
  // room is smaller than two lines at Lime's and Grunge's size, so it takes one.
  const room = Math.max(H, minLines * lh * base)
  const whole = words.reduce((a, w) => a + w, 0) + space * (words.length - 1)
  const ok = (s) => (beside && whole * s * TITLE_FIT.margin <= beside) || titleLines(words, space, s, W, inline) * lh * s <= room
  if (ok(base)) return base
  const min = base * floor
  for (let s = base; s >= min; s *= 0.996) {
    if (!ok(s)) continue
    // Settle the last 0.4% by bisection, so a name a layout's own exact width fit
    // already handles comes back at that fit's size and not a step under it.
    let lo = s, hi = s / 0.996
    for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (ok(mid)) lo = mid; else hi = mid }
    return lo
  }
  return min
}

// What Headliner's layout-1 desktop name may stand while the tagline or the small line is drawn above it (JP-199), in canvas px.
// The foot's column grows up toward them: 820 (the stage) less 56 under the name, 24 over it, 116 for the avatar's row and the
// chips, 252 for the two texts' foot at their caps (48 + three lines of each, 18 between) and 8 clear, in frame px, x 0.82.
// The narrow frames hold the texts at their caps over a name at the fit's two lines already, so they take none.
export const HEADLINER_TAG_ROOM = Math.round((820 - 56 - 24 - 116 - 252 - 8) * 0.82)

// A header's fit as [the fraction of its own size, the floor it is held to], from the name's
// words in ems. 1 for a name that needs no help, and for a design with no site. The floor is
// half the layout's size at its frame and falls with a page narrower than the frame, which is
// drawn proportionally smaller (plans/header-fit.md).
// `ceil`, in canvas px, is a room a caller's content adds to the site's own (HEADLINER_TAG_ROOM); under one, two full lines
// no longer always stand. `inline` is a caller's own answer to the site's `il`, for a break that turns on the name (Lattice's layout 2).
export function titleFitK(themeName, design, dev, words, space, pageW, ceil = Infinity, inline) {
  const site = TITLE_SITES[themeName]?.[design]
  const i = { desktop: 0, tablet: 1, mobile: 2 }[dev]
  if (!site || i == null || !words.length) return [1, TITLE_FIT.floor]
  const pick = (v) => (v.length > 1 ? v[i] : v[0])
  const base = site.b[i]
  let W = site.W[i], R = site.R[i], room = Math.min(ceil, site.room ? pick(site.room) : Infinity), beside = site.bs?.[i] || 0
  // A page laid out narrower than the frame it was drawn at: the editor's desktop canvas (as wide as
  // the window leaves it, up to 1180) and a published page on a phone narrower than 390. Layout 1's
  // root is an aspect ratio, so it loses height in proportion as well as width, none of which the
  // fixed nav, card and tags give back: the room shrinks by all of it. Every other layout's root grows
  // with its content, so it only loses width. (plans/header-fit.md)
  const nominal = [1180, 768, 390][i]
  const dw = pageW && pageW < nominal ? nominal - pageW : 0
  const floor = TITLE_FIT.floor * (dw ? pageW / nominal : 1)
  if (dw) {
    W -= dw
    beside = beside && beside - dw
    if (design === 0) { const dr = R - (R * pageW) / nominal; R -= dr; room -= dr }
    // the room is read off the frame; a narrower page gets a margin on it
    room *= 0.94
  }
  // The name may not stand taller than two of its lines at the layout's own size: a third line is
  // where it starts to shrink (user call, 2026-11-18: the text must visibly get smaller as it wraps).
  const H = Math.min(TITLE_FIT.share * R, room, 2 * site.lh * base)
  const size = fitTitleSize({
    words, space, inline: inline ?? !!site.il[i], W, H, lh: site.lh, base, beside, minLines: site.bs || ceil < Infinity ? 1 : 2, floor,
  })
  return [Math.min(1, size / base), floor]
}

/* ------------------------------------------------------------------ *
 * §4.4 NVAR — distinct rendered designs per category.
 * Every category now offers exactly as many layout choices as it has
 * designs (QA ticket, 2026-11-16): the rendered design is `arch % NVAR[cat]`,
 * and bio, media, pricing and repertoire were cut to four rows like gallery,
 * map, testimonials and the form before them. A stored `arch` past the rows
 * still renders and is shown as the row it renders (`pageLayout`). The
 * invariant `pageLayout()` rests on is the inequality, never the surplus.
 * ------------------------------------------------------------------ */

// `video` is 4 with holes at indices 0 and 2: its Figma pages exist at layouts
// 2 and 4 only (plans/video.md, call 1), and keeping the count at four keeps
// the invariant everything else reads off — design index = layout number − 1,
// so `in`, the ledgers and `SCHEMES_OF` rows need no remapping. The holes are
// never reached: `layoutChoices` offers 1 and 3, `pageLayout` folds onto them
// and `sectionVm` folds `d` the same way.
export const NVAR = {
  header: 6, bio: 4, media: 4, video: 4, pricing: 4,
  repertoire: 4, gallery: 4, calendar: 4, map: 4, testimonials: 4, form: 4, footer: 1,
}

// Retro ships the six photographic header compositions (§10.2). Lime's
// layout passes fit the first four of them in its own variable mode —
// header card N lays out the whole page as layout N, and Lime's page N is
// Retro's page-N components re-skinned — so its family is those four and
// no more. Grunge is the same four in a third mode (Static Youth), all four
// pages confirmed in the Figma file and all four fitted — Stacked last, in
// HeaderV3's widened Lime block — so its family is closed too. Editorial is
// the same four in a fourth mode (Sienna Vale), its four pages found in the
// file (plans/editorial/layout-1.md, *The Figma source*) and all four fitted
// in HeaderV0's–HeaderV3's Lime blocks widened — Stacked last — so its family
// is closed as well. Pop is the same four in a fifth mode, its four pages found
// in the file (plans/pop/layout-1.md, *The Figma source*) and all four fitted
// in HeaderV0's–HeaderV3's Lime blocks widened — Stacked last — so every
// family is closed and no card of any template draws Retro's checker under
// another template's tokens.
//
// There is no flat family any more: Pop was its last member, and its three
// compositions went with Pop's own header (plans/pop/layout-1.md, the
// end-of-pass sweep). A name no template carries falls to Retro's six, which
// is what EncoreSection's root dispatches for any theme.
export const headerFamily = (themeName) =>
  themeName === 'Lime' ? 'lime' : themeName === 'Grunge' ? 'grunge'
    : themeName === 'Editorial' ? 'editorial' : themeName === 'Pop' ? 'pop'
      : themeName === 'Lattice' ? 'lattice' : themeName === 'Paperback' ? 'paperback' : themeName === 'Headliner' ? 'headliner' : themeName === 'Backline' ? 'backline'
        : themeName === 'Midcentury' ? 'midcentury' : 'photographic'

const HEADER_COUNT = { photographic: 6, lime: 4, grunge: 4, editorial: 4, pop: 4, lattice: 4, paperback: 4, headliner: 4, backline: 4, midcentury: 4 }

export const headerVariants = (themeName) => HEADER_COUNT[headerFamily(themeName)]

// §6.2 — how many header cards the setup modal offers. A card lays out the
// whole page, and only layouts 1–4 are a whole Figma page, so the modal stops
// at four: Retro's Overlay card and Stage wide have no page behind them and
// stay reachable from the sidebar's LayoutPicker alone, which still counts
// `layoutCount`.
const SETUP_HEADERS = 4

export const setupHeaderCount = (themeName) => Math.min(SETUP_HEADERS, headerVariants(themeName))

// The footer's designs, by the page's layout (plans/paperback/layout-2.md, call 3, user call, 2026-12-14). Every template's footer
// has one design (`NVAR.footer`) but Paperback's, whose layout-2 page draws a second. The setup modal's cards are the page's layouts,
// so a stored `arch` is read as a page layout (`arch % 4`) and the row names the footer design that page takes: card 2 the second
// (the *Statement* footer), cards 1, 3 and 4 the first (*Guest list*). Folding by the count instead (`arch % 2`) would hand card 4
// the layout-2 footer. The picker offers the designs themselves, 0 and 1, which the row maps to themselves.
// Midcentury's layout-2 page draws a second too (plans/midcentury/layout-2.md, call 3, user call, 2026-12-16), under the same two names:
// its layout 1 is the cream three-column footer with the guest list, its layout 2 the navy statement (MidcenturyFooter2, section 12).
// Headliner's is the third (plans/headliner/layout-2.md, call 3, user call, 2026-12-18), under the same names: both its footers are ink,
// layout 1's with the link columns and the guest list, layout 2's the statement beside one column of links (section 12).
// Backline's is the fourth (plans/backline/layout-2.md, call 3, user call, 2026-12-22), under the same names: layout 1's is olive with the
// link columns and the guest list, layout 2's dark olive, the statement beside two columns of links (section 12).
// Lattice's is the fifth (plans/lattice/layout-2.md, call 3, user call, 2026-12-23). Both its designs print the statement and neither has a guest list, so
// they are named by the ornament beside the name: layout 1's dotted disc, layout 2's thin circle (a dot grid at 768).
// Paperback's layout-3 page takes its *Statement* too (plans/paperback/layout-3.md, call 3): its footer frames are layout 2's, node for node, to 0.02 px.
const FOOTER_DESIGNS = { Lattice: [0, 1, 0, 0], Paperback: [0, 1, 1, 0], Midcentury: [0, 1, 0, 0], Headliner: [0, 1, 0, 0], Backline: [0, 1, 0, 0] }
const FOOTER_LAYOUT_NAMES = { Lattice: ['Dotted disc', 'Thin circle'], Paperback: ['Guest list', 'Statement'], Midcentury: ['Guest list', 'Statement'], Headliner: ['Guest list', 'Statement'], Backline: ['Guest list', 'Statement'] }

// How many layout choices a category offers under a given theme.
export const layoutCount = (catId, themeName) =>
  catId === 'header' ? headerVariants(themeName)
    : catId === 'footer' && FOOTER_DESIGNS[themeName] ? designCount('footer', themeName)
      : (catById(catId)?.n ?? 1)

// How many distinct designs a category actually renders under a theme.
export const designCount = (catId, themeName) =>
  catId === 'header' ? headerVariants(themeName)
    : catId === 'footer' && FOOTER_DESIGNS[themeName] ? Math.max(...FOOTER_DESIGNS[themeName]) + 1
      : NVAR[catId]

// §6.2 — the layout every other category takes when the header takes `i`.
// The page is one design: layouts 1, 2, 3 and 4 of every section are one Figma
// page each, so the header's index *is* the page's index, and the setup modal's
// click is a page-wide write.
//
// Folded by designCount rather than by layoutCount for two reasons. It is never
// the larger of the two, so the result always names a row the layout picker can
// highlight; and `arch` reaches EncoreSection only through sectionVm's
// `d = arch % designCount`, so folding to the lowest index that renders a given
// design changes nothing on the page while leaving the sidebar reading "Bio
// layout 3" rather than "Bio layout 6" for the identical render. Negative-safe,
// sectionVm's own spelling, and `|| 1` for a category NVAR has no entry for —
// `layoutCount` ends the same way.
//
// `video` is the one category with holes (plans/video.md, call 1): it has a
// design at layouts 2 and 4 only, so the fold lands on the odd index, and the
// header cards for layouts 1 and 3 drop the section rather than fold it
// (EncoreBuilder's `pickHeader`).
export const videoDesign = (i) => ((i % 4) + 4) % 4 | 1

// The design a stored `arch` renders, folded past a category's holes. `video`
// has no layouts 1 and 3 (above). The booking calendar lost its layout 3,
// design 2 (2026-11-13), and a stored `arch` 2 — an in-session draft, a removed
// section the composer restores, a harness `&arch=2` — renders as layout 1, the
// nearest month grid. Every reader of `arch % designCount` goes through this, or
// the panel, caps and inline editor would believe a design the canvas does not
// draw. Paperback alone keeps design 2 (`CAL_LAYOUT_3`): its layout-3 frames draw a calendar of their own
// beside the bio and the media (plans/paperback/layout-3.md, call 1, user call, 2026-12-28).
const CAL_LAYOUT_3 = new Set(['Paperback'])
export const designOf = (catId, arch, themeName) => {
  // A footer with more than one design reads `arch` as the page's layout (`FOOTER_DESIGNS`, above).
  if (catId === 'footer' && FOOTER_DESIGNS[themeName]) return FOOTER_DESIGNS[themeName][((arch % 4) + 4) % 4]
  const n = designCount(catId, themeName) || 1
  const k = ((arch % n) + n) % n
  if (catId === 'video') return videoDesign(k)
  if (catId === 'calendar' && k === 2 && !CAL_LAYOUT_3.has(themeName)) return 0
  return k
}
export const pageLayout = (catId, i, themeName) => designOf(catId, i, themeName)

// The `arch` values the layout picker offers a category: every index, except
// that a video has a frame at layouts 2 and 4 alone and the calendar at 1, 2
// and 4 (no layout 3 outside `CAL_LAYOUT_3`, no layout-5 duplicate of layout 1).
export const layoutChoices = (catId, themeName) => (catId === 'video'
  ? [1, 3]
  : catId === 'calendar' && !CAL_LAYOUT_3.has(themeName)
    ? [0, 1, 3]
    : Array.from({ length: layoutCount(catId, themeName) }, (_, i) => i))

// The layout a video starts on when the composer adds one: the page's own if
// that is one of the two it has (the header's design stands for the page's),
// else layout 2. `pageD` is -1 or any design index.
export const videoStartArch = (pageD) => (pageD === 3 ? 3 : 1)

/* ------------------------------------------------------------------ *
 * §4.4b Header layout names.
 *
 * "Header layout 4" tells nobody anything, and the header is the one
 * category a first-time user is asked to choose before they know the
 * editor. These are the names the compositions already carry in
 * EncoreSection's §10.2 comments, promoted to the UI. Every other
 * category is named in `LAYOUT_NAMES` below (video alone stays numbered).
 * ------------------------------------------------------------------ */

// [name, what it is] — index-aligned with HeaderV0…V5.
const PHOTOGRAPHIC_NAMES = [
  ['Full photo', 'Full-bleed photo'],
  ['Side by side', 'Photo beside the details'],
  ['Framed photo', 'Framed photo on colour'],
  ['Stacked', 'Name stacked over the photo'],
  ['Floating card', 'Details on a card'],
  ['Wide stage', 'Centred, wide'],
]
const HEADER_NAMES = {
  photographic: PHOTOGRAPHIC_NAMES,
  // The same HeaderV0…V3, so the same names — sliced, not copied, so a rename
  // reaches every template.
  lime: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.lime),
  grunge: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.grunge),
  editorial: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.editorial),
  pop: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.pop),
  lattice: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.lattice),
  paperback: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.paperback),
  headliner: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.headliner),
  backline: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.backline),
  midcentury: PHOTOGRAPHIC_NAMES.slice(0, HEADER_COUNT.midcentury),
}

export const headerLayout = (themeName, i) =>
  HEADER_NAMES[headerFamily(themeName)][i] ?? [`Layout ${i + 1}`, '']

// The label a header section carries in the sidebar, the edit panel and the
// canvas overlay: the name alone, as every other category (2026-11-16).
export const headerLayoutLabel = (themeName, i) => headerLayout(themeName, i)[0]

// A category whose layouts have names is shown by them alone, in the picker and
// in the sidebar's summary alike (QA ticket, 2026-11-16: four rows each, no
// surplus duplicates). Only `video` stays numbered.
export const LAYOUT_NAMES = {
  bio: ['Statement', 'Feature card', 'ID card', 'Story'],
  media: ['Playlist', 'Card fan', 'Track list', 'Simple player'],
  pricing: ['Package cards', 'Featured plan', 'Filter & compare', 'Service list'],
  repertoire: ['Song list', 'Song cards', 'Curated sets', 'A–Z index'],
  gallery: ['Photo viewer', 'Feature photo', 'Photo grid', 'Spotlight'],
  map: ['Map & gig list', 'Travel card', 'Live map', 'Gig ticker'],
  // Index 2 is the removed layout 3 (the ticket's "Simple calendar"); the picker skips it.
  calendar: ['Polaroid calendar', 'Date table', 'Simple calendar', 'Calendar & enquiry'],
  testimonials: ['Single quote', 'Review carousel', 'Rating summary', 'Review grid'],
  form: ['Classic form', 'Price & form', 'Simple form', 'Step by step'],
}

export const layoutLabel = (catId, themeName, i) => {
  if (catId === 'header') return headerLayoutLabel(themeName, i)
  // A footer with two designs names them per template (`FOOTER_LAYOUT_NAMES`); one with one stays numbered, as it was.
  const name = (catId === 'footer' ? FOOTER_LAYOUT_NAMES[themeName] : LAYOUT_NAMES[catId])?.[i]
  return name ?? `${catName(catId)} layout ${i + 1}`
}

/* ------------------------------------------------------------------ *
 * §4.5 FLAG — category id → 2-letter view-model boolean key
 * ------------------------------------------------------------------ */

export const FLAG = {
  header: 'hd', bio: 'bi', media: 'me', video: 'vi', pricing: 'pr',
  repertoire: 're', gallery: 'ga', calendar: 'ca', map: 'mp', testimonials: 'te',
  form: 'fo', footer: 'ft',
}

/* ------------------------------------------------------------------ *
 * §4.6 Demo content — the fictional DJ "Kai Mercer"
 * ------------------------------------------------------------------ */

// [name, duration, release]. The third element is used only by the §10.2
// floating-cards media design; the older designs destructure the first two.
export const TRACKS = [
  ['Late Lights',        '5:42', 'Single'],
  ['Manchester at 3am',  '6:18', 'Hidden Sessions Vol. 2'],
  ['Slow Burn',          '4:55', 'Single'],
  ['Echo & The Floor',   '7:01', 'Live at the Deaf Institute'],
  ['Roomtone',           '5:24', 'Hidden Sessions Vol. 2'],
]
// Paperback's layout-1 list sets row four as its frame does (JP-228, QA round 1): `Echo & the Floor`, a lower-case `the`. The shared
// TRACKS stand everywhere else, and `tracksSeed()` is the one expression sectionVm, the panel's resolver and limits.mjs all call.
export const TRACKS_PAPERBACK = TRACKS.map((t, i) => (i === 3 ? ['Echo & the Floor', t[1], t[2]] : t))
// Headliner's layout 2 sets two titles as its 1440 and 768 frames do (plans/headliner/layout-2.md, section 3; user call, 2026-12-19): `Late Lights
// (Original Mix)` and `Slow Burn (Edit)`, at every width, though its 390 frame shortens both. Backline's layout-2 frames set the same two, and shorten them the
// same way at 390 (plans/backline/layout-2.md, section 3), so it reads this list too. Lattice's frames set and shorten the same two (plans/lattice/layout-2.md, section 3; user call, 2026-12-23).
export const TRACKS_HEADLINER2 = TRACKS.map(([t, ...r], i) => [i === 0 ? 'Late Lights (Original Mix)' : i === 2 ? 'Slow Burn (Edit)' : t, ...r])
export const tracksSeed = (themeName, d) => (themeName === 'Paperback' && d === 0 ? TRACKS_PAPERBACK : (themeName === 'Headliner' || themeName === 'Backline' || themeName === 'Lattice') && d === 1 ? TRACKS_HEADLINER2 : TRACKS)

// The audio behind the seeded tracks above, one per TRACKS row (a row the artist
// edits can also carry an uploaded `file`, which plays instead). Unlike the
// seeded photography this is *not* gated on Retro: it is what makes the
// published media player audible in every theme before the artist has typed
// anything. They are remote files — the double-clickable build plays them only
// online, and a page whose tracks carry no address at all is still the picture
// it always was.
export const TRACK_AUDIO = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
]
// What `blankRow()` asks of a TracksField row (the JP-051 sweep): a track with
// only a photograph, or only a sound file, is still a track.
export const TRACK_KEYS = ['title', 'sub', 'image', 'audio', 'file']

// A track's uploaded recording (`file`: a data:audio/ URI the panel's RowAudio
// inlined, with `fileName` and `fileSize` beside it for the panel), or ''. It
// wins over the row's `audio` link while it exists; Remove falls back to the
// link. Only the shape is checked here — the panel vets the file at pick time.
export const uploadedAudio = (t) => (typeof t?.file === 'string' && t.file.startsWith('data:audio/') ? t.file : '')

// The clock on the "now playing" card beside the track stack — a player caught
// mid-song, which is what the Figma frame draws. Only the editor canvas shows
// it: the published player's clock is its <audio> element's own (§10.2a), and
// the *track* named on the card is always one of the artist's, so there is no
// track here. A section with no tracks left draws neither: `sectionVm` stops
// the clock at 00:00 under an empty bar and names `vm.mediaEmpty` instead.
export const NOW_PLAYING = { at: '02:28', of: '04:22', pct: 34 }
// Paperback's layout-2 bar (plans/paperback/layout-2.md, section call 3 (2)): the frame's `1:38 / 4:55`, its fill 124.04 of 368.28, on
// the canvas whichever track the bar names; the published bar is the audio's own clock.
export const NOW_PLAYING_PAPERBACK2 = { at: '1:38', of: '4:55', pct: 33.68 }

// The track the player rests on while the visitor has chosen nothing (`vm.mediaCue`, read by `Media`): the second on layout 1 of Backline,
// Paperback, Headliner, Lattice and Midcentury, as their frames light row 02 (JP-180, JP-206, JP-245; Midcentury's section 3), and the third
// on Paperback's layout 2, Midcentury's, Headliner's, Backline's and Lattice's, whose bars name track 03 (section call 3 (1); section 3 of each plan), while the list is still the sample one — absent, or stored
// with at least one sample title still in its own row (user call, 2026-11-27). Not "absent" alone: the first rename or photo stores the
// whole list, and the card would jump to track one under the artist's hands. A list with every title replaced rests on track one. One
// expression, so `sectionVm` and the canvas's photo ledger (`drawnRows`, the fan's three covers) cannot drift.
export function mediaCueOf(c, themeName, d) {
  const sample = !Array.isArray(c?.tracks) || c.tracks.some((t, i) => t?.title === tracksSeed(themeName, d)[i]?.[0])
  if (!sample) return 0
  if (d === 0 && (themeName === 'Backline' || themeName === 'Paperback' || themeName === 'Headliner' || themeName === 'Lattice' || themeName === 'Midcentury')) return 1
  return d === 1 && (themeName === 'Paperback' || themeName === 'Midcentury' || themeName === 'Headliner' || themeName === 'Backline' || themeName === 'Lattice') ? 2 : 0
}
// A stored track's one release line, split where it ends in a running time (`Single · 5:42` → `Single`, `5:42`), so a list the artist
// has edited prints as the seeded one does: Paperback's layout 2 alone (section call 3 (4)). A line with no trailing time is the release
// alone, with no time; a line that is only a time is no release. Returns [release, time].
export function splitTrackSub(sub) {
  const m = /^(?:(.*?)\s*·\s*)?(\d{1,2}:\d{2}(?::\d{2})?)$/.exec(String(sub ?? '').trim())
  return m ? [m[1] ?? '', m[2]] : [String(sub ?? '').trim(), '']
}
// A listed running time (`5:42`, `1:02:30`) in seconds; 0 for anything else.
export function clockSecs(time) {
  const t = String(time ?? '').trim()
  return /^\d{1,2}:\d{2}(:\d{2})?$/.test(t) ? t.split(':').reduce((sum, part) => sum * 60 + +part, 0) : 0
}
// Where the canvas's clock stands in that player: the frame's 1:30, or the end of a shorter track.
export const NOW_AT_PAPERBACK3 = 90


// The videos the video section's layout 2 is seeded with (plans/video.md,
// call 4), through VIDEO_SEED below. Only the artwork needs dressing, which
// `defaultTrackArt('video')` does.
//
// `sub` is the frame's channel line — where the video came from, not who made
// it — and `when` is the date the frame spends on a view count; the seed rows'
// description is the two (`videoSeedDesc`). Neither is a number about how many
// people watched: the frames' view counts, follower count and like pair are
// dropped, because a published page printing a number the artist never typed
// is making a claim (Retro layout 2's rule).
export const VIDEOS = [
  { title: 'Manchester at 3am',  sub: 'Hidden Sessions', when: 'April 2026' },
  { title: 'Disco Maghreb (edit)', sub: 'Single',        when: 'March 2026' },
  { title: 'Slow Burn',          sub: 'Single',          when: 'February 2026' },
  { title: 'Echo & The Floor',   sub: 'Live set',        when: 'November 2025' },
  { title: 'Roomtone',           sub: 'Hidden Sessions', when: 'October 2025' },
  { title: 'Field Day (live)',   sub: 'Festival',        when: 'August 2025' },
]
// Layouts 2 and 4 list the artist's own YouTube links on every template
// (notes/video.md, "YouTube links"): `c.videos` is an array of { url, title, desc },
// edited by VideosField, which also stores `by` / `byFor`, the channel name
// oEmbed gave for the link `byFor` names (the line under the player when
// `desc` is empty). The seed is VIDEOS' titles with no link, a line off their
// source and date, each row carrying
// `art`, the seed photograph it shows while it has no YouTube thumbnail — kept
// through every rewrite, as a seeded slot keeps `after`, so a reorder or a
// delete never hands a row another row's picture. Unlike SLOT_KEYS, `art` is
// not in VIDEO_KEYS: a row with neither a link nor a title has nothing to play
// or print, so emptying a seeded row drops it, art and all.
export const VIDEO_KEYS = ['url', 'title', 'desc']
export const videoSeedDesc = (v) => (v ? `${v.sub} · ${v.when}` : '')
export const VIDEO_SEED = VIDEOS.map((v, i) => ({ url: '', title: v.title, desc: videoSeedDesc(v), art: i }))
// Paperback's layout 2 (plans/paperback/layout-2.md, section 4, section call *Video (4)*, user calls 2026-12-15) seeds its own five
// rows: the frame's stage video, then the four its list draws (`VIDEOS`' first four, their release as the frame types it). Each row
// adds two columns no YouTube link gives, read at that layout alone (`videoCols`): `meta`, the views line (the stage's follows the
// channel's name and a drawn tick), and `length`, the pink badge on a thumbnail (the stage's is its canvas bar's total). Both are the
// frame's words, uncased, not drawn when emptied, and VideosField clears them, with a seeded description, when a pasted link's oEmbed
// answer lands, so no sample number stands under a real video (2026-10-28's rule, above, kept that far). `seed` names this list, so
// a row materialised from it is still known as seeded on another layout (`videoSeedRow`); like `art`, neither is in VIDEO_KEYS.
export const VIDEOS_PAPERBACK2 = [
  { title: 'Late Lights — music video', desc: 'Single',          meta: '22.7K followers · 8.1K views', length: '03:57' },
  { title: 'Manchester at 3am',         desc: 'Hidden Sessions', meta: '25K views · 4 weeks ago',      length: '03:50' },
  { title: 'Disco Maghreb (edit)',      desc: 'Single',          meta: '1.7K views · 1 day ago',       length: '03:50' },
  { title: 'Slow Burn',                 desc: 'Single',          meta: '8.1K views · 1 day ago',       length: '03:50' },
  { title: 'Echo & The Floor',          desc: 'Live',            meta: '12K views · 2 weeks ago',      length: '03:50' },
]
export const VIDEO_SEED_PAPERBACK2 = VIDEOS_PAPERBACK2.map((v, i) => ({ url: '', ...v, art: i, seed: 'pb2' }))
// The seed a video section draws while `c.videos` is absent (sectionVm, the panel's `repeaterRows`), and the seed row a stored row
// came from, by its `art` and `seed` (VideosField's "still the seed's" tests).
// Midcentury's layout 2 (plans/midcentury/layout-2.md, section 4) seeds the same five rows: its frame's words are Paperback's, row for
// row, so it reads the one list and its rows keep `seed: 'pb2'` (`videoSeedRow`, VideosField's tests).
// So does Headliner's (plans/headliner/layout-2.md, section 4). The templates are the ones with a `COPY2.video` row.
const video2Design = (themeName, design) => !!copy2('video', themeName, design)
export const videoSeed = (themeName, design) => (video2Design(themeName, design) ? VIDEO_SEED_PAPERBACK2 : VIDEO_SEED)
export const videoSeedRow = (r) => (Number.isInteger(r?.art) ? (r.seed === 'pb2' ? VIDEO_SEED_PAPERBACK2 : VIDEO_SEED)[r.art] : undefined)
// The row columns past { url, title, desc } a design reads (VideosField's boxes).
export const videoCols = (themeName, design) => (video2Design(themeName, design) ? ['meta', 'length'] : [])
// …and the section's own words there: the list's heading, View all in the frame's case (`allCta`) and the Follow pill.
export const VIDEO2_PAPERBACK = { listHeading: 'Top music video', allCta: 'View all ›', followCta: 'Follow' }
// Midcentury's layout-2 frame (208:23109) types the same three, in its own table so a later change to one template's words is its own.
export const VIDEO2_MIDCENTURY = { listHeading: 'Top music video', allCta: 'View all ›', followCta: 'Follow' }
// …and Headliner's layout 2 (plans/headliner/layout-2.md, section 4; 208:11700): the same words, set in capitals by its tree's own CSS. Its row in
// `COPY2` is also what gives it the five seeded videos and the `meta` and `length` columns (`video2Design`).
export const VIDEO2_HEADLINER = { listHeading: 'Top music video', allCta: 'View all ›', followCta: 'Follow' }
// …and Backline's (plans/backline/layout-2.md, section 4; 208:50909), the same words again; its tree lower-cases the heading by CSS.
export const VIDEO2_BACKLINE = { listHeading: 'Top music video', allCta: 'View all ›', followCta: 'Follow' }

// …and Lattice's (plans/lattice/layout-2.md, section 4; 208:4577), the same words again, in capitals by its tree's own CSS.
export const VIDEO2_LATTICE = { listHeading: 'Top music video', allCta: 'View all ›', followCta: 'Follow' }

// Whether a video section has a row that can play: a link that names a YouTube
// video or playlist, which is what `embed` (a web origin) and `href` (the
// `file://` link-out) both come from. The published page leaves a section
// with no such row out (JP-162, plans/video-qa-fixes.md, call 1): the seed
// rows carry no link, so a page nobody has edited, an emptied list and a list
// of Vimeo links are all a player with nothing to play. Pure, so the page
// can ask without building a view-model; the same rows `sectionVm` lists.
export const videoPlayable = (section) => (
  Array.isArray(section?.c?.videos) ? section.c.videos : VIDEO_SEED
).some((r) => !blankRow(r, VIDEO_KEYS) && !!youtubeParts(extUrl(r?.url ?? '')))

// The frame's own words for the layout-2 panel's link (plans/video.md,
// call 3), uncased like every JP-071 label.
export const VIDEO_ALL = 'View All ›'

// TAGS is a palette as much as a list: `vm.chips` is one colour seat per entry,
// and `s.chips[3].bg`, `s.chips[4 % n].bg` and friends are read as seats across
// the header, media, map and pricing. Its length and order must not change.
// The words the chip rows print are the artist's (JP-037): FIELDS.header.tags,
// seeded with TAG_LABELS and zipped onto these seats by index, wrapping
// (`vm.tagChips`). Six, as the frames draw them: the header at layouts 1, 3
// and 4 and the Genres rows of Lime's and Grunge's layout-3 and layout-4 bios
// and Editorial's layout-3 and layout-4 ones (JP-081, user call, 2026-09-29, reopening
// JP-037's five, which had been read off the Lime layout-2 bio). Retro's
// layout-4 header and Lime's layout-2 bio draw five, and seed the sixth anyway.
export const TAGS = ['Default', 'Sold Out', 'New Release', 'Archive', 'Live', 'All Access']
export const TAG_LABELS = 'Default, Sold Out, New Release, Archive, Live, All Access'
// Paperback's layout-1 hero sets its chips as its frame does (JP-228, QA round 1, user call, 2026-12-02): sentence case, three of the
// six words lower-cased (`Sold out`, `New release`, `All access`). TAG_LABELS stands everywhere else, and so does TAGS, the palette.
export const TAG_LABELS_PAPERBACK = 'Default, Sold out, New release, Archive, Live, All access'
// The header's tags an absent `tags` key stands for, by template and design: sectionVm (the header's own chip row and the bio's, which
// read the header's raw key through `identity`) and fieldSeed both call it.
// Midcentury's layout-1 hero sets the same six words the same way (208:35748).
// Paperback's layout-3 name card prints the frames' genres (user call, 2026-12-28), and so does its bio, which reads the same tags.
export const tagLabelsSeed = (themeName, d) => copy3('header', themeName, d)?.tags ?? ((themeName === 'Paperback' || themeName === 'Midcentury') && d === 0 ? TAG_LABELS_PAPERBACK : TAG_LABELS)
// Paperback's layout-1 hero and form print the frames' `Book now` (JP-228): the header's Main button, which the menu pill reads too (one
// field), and the form's submit. Every other seat keeps `Book Now`.
export const BOOK_NOW_PAPERBACK = 'Book now'
// Midcentury's layout-1 bar draws the same `Book now` (208:35736).
export const cta1Seed = (themeName, d) => ((themeName === 'Paperback' || themeName === 'Midcentury') && d === 0 ? BOOK_NOW_PAPERBACK : 'Book Now')
// The header's own Main button: Paperback's layout-2 bar draws `Book now` too (208:63580, plans/paperback/layout-2.md section 1). Not
// `cta1Seed` itself, which seeds the form's submit as well (`formBtnSeed`, which takes Paperback's design 1 on its own: section 10).
// Midcentury's layout-2 bar draws it too (208:22895, plans/midcentury/layout-2.md section 1).
// Paperback's layout-3 bar and name card draw `Book now` as well (`COPY3`).
export const headerCta1Seed = (themeName, d) => copy2('header', themeName, d)?.cta1 ?? copy3('header', themeName, d)?.cta1 ?? cta1Seed(themeName, d)
// Paperback's layout-2 header (section 1; 208:63533 · 208:8362 · 208:12410): the frame's words, each a field seeded with them, uncased and not
// drawn when emptied (call 2 A). The availability pill's `●` is the markup's. The seal's ring sets its words in capitals, twice round.
export const HERO2_PAPERBACK = {
  availability: 'Available for bookings',
  subtitle: 'Selector. House, soul, disco. Five years of reading rooms and keeping floors moving.',
  faceNote: 'hello!',
  placeBody: 'Available across the UK · 120 mi standard travel radius.',
  badgeText: 'Most booked',
  cta1: BOOK_NOW_PAPERBACK,
}
// Midcentury's layout-2 header (plans/midcentury/layout-2.md, section 1; 208:22860 · 208:3421 · 208:6451) prints the same three lines
// (its frames draw no script note and no seal): a table of its own, so the two templates' words can part. sectionVm and fieldSeed read it.
export const HERO2_MIDCENTURY = {
  availability: 'Available for bookings',
  subtitle: 'Selector. House, soul, disco. Five years of reading rooms and keeping floors moving.',
  placeBody: 'Available across the UK · 120 mi standard travel radius.',
  cta1: BOOK_NOW_PAPERBACK,
}
// Headliner's layout-2 header (plans/headliner/layout-2.md, section 1; 208:11470 · 208:18860 · 208:23842): the same three lines again, the
// availability line's ` — ` and Location after it the markup's.
export const HERO2_HEADLINER = {
  availability: 'Available for bookings',
  subtitle: 'Selector. House, soul, disco. Five years of reading rooms and keeping floors moving.',
  placeBody: 'Available across the UK · 120 mi standard travel radius.',
  cta1: BOOK_NOW_PAPERBACK,
}
// Backline's layout-2 header (plans/backline/layout-2.md, section 1; 208:50597 · 208:49538 · 208:57766): the same three lines, and the words of
// the turned stamp beside the button (`openStamp`, a field of its own: user call, 2026-12-22), not drawn when emptied.
export const HERO2_BACKLINE = {
  availability: 'Available for bookings',
  subtitle: 'Selector. House, soul, disco. Five years of reading rooms and keeping floors moving.',
  openStamp: 'Dates open',
  placeBody: 'Available across the UK · 120 mi standard travel radius.',
  cta1: BOOK_NOW_PAPERBACK,
}
// Lattice's layout-2 header (plans/lattice/layout-2.md, section 1; 208:4348 · 208:9436 · 208:13370): Headliner's three lines, word for word, the
// availability line's disc, ` — ` and Location the markup's.
export const HERO2_LATTICE = {
  availability: 'Available for bookings',
  subtitle: 'Selector. House, soul, disco. Five years of reading rooms and keeping floors moving.',
  placeBody: 'Available across the UK · 120 mi standard travel radius.',
  cta1: BOOK_NOW_PAPERBACK,
}
// JP-037 — layout 2's copy that was a literal in EncoreSection: the hero's
// pill, and the bio card's credit line and the pill beside it. Each is the
// frame's own text (964:64580, 964:64581 and Retro's 964:64638), the credit
// line lowercase as both frames type it.
export const HERO_CTA = 'Enquire about a date'
export const BIO_CREDIT = 'five years of rooms read & floors moved'
export const BIO_CTA = 'Book Now'
// Paperback's layout-1 bio draws the frame's black split pill `Full bio` (1:2441), seeded as that.
export const BIO_CTA_PAPERBACK = 'Full bio'
// Paperback's layout-2 bio (plans/paperback/layout-2.md, section 2; 208:63621): the frame's heading over its three numbered cards and the pink
// `See pricing` pill under them, each through the bio's own key (`heading`, `cta`), seeded at design 1 alone, in sectionVm and fieldSeed.
// The pill links to the pricing section, else the form, else the calendar (`BIO2_CTA_TARGETS`, section call 2).
export const BIO2_PAPERBACK = { heading: 'One DJ, three kinds of night.', cta: 'See pricing' }
export const BIO2_CTA_TARGETS = ['pricing', 'form', 'calendar']
// …and its layout 3's `Say hi` (plans/paperback/layout-3.md, section 2).
export const BIO3_CTA_TARGETS = ['form', 'calendar']
// Paperback's layout-2 media (section 3; 208:63670): the frame's words, each through a key of its own, seeded at design 1 alone through
// `copy2`: the script over the heading (`eyebrow`), the heading with no full stop, and the list's head (section call 3 (3)): the script
// `popular` (`listLabel`), `Top tracks` (`listHeading`) and the counter's two words (`countLabel`, `totalLabel`; the numbers are the tracks drawn).
export const MEDIA2_PAPERBACK = {
  eyebrow: 'top tracks', heading: 'Five worth your ear', listLabel: 'popular', listHeading: 'Top tracks', countLabel: 'featured', totalLabel: 'max',
}
// …and its repertoire (section 5; 208:63920): the heading the frame sets where the other layouts count the songs, the words after the
// count beside it (`240 songs · requests welcome`: the number is the songs drawn, section call 5 (1)) and the first song's tag (section
// call 5 (3)), seeded at design 1 alone through `copy2`. A table with a `countNote` is also what prints the count (sectionVm).
export const REP2_PAPERBACK = { heading: 'Repertoire', countNote: 'requests welcome', mostLabel: 'Most requested' }
// Midcentury's layout-2 repertoire (plans/midcentury/layout-2.md, section 5; 208:23207): the frame's one word, the heading, read
// through `copy2`. Its frames print no count, note or tag, so `countNote` and `mostLabel` stay Paperback's.
export const REPERTOIRE2_MIDCENTURY = { heading: 'Repertoire' }
// Headliner's layout-2 repertoire (plans/headliner/layout-2.md, section 5; 208:11798 · 208:19177 · 208:24131): the same one word. Its list
// holds the same twelve (`songSeed`: its frames print the ten in the same order, over the same three tags).
export const REPERTOIRE2_HEADLINER = { heading: 'Repertoire' }
// Backline's layout-2 repertoire (plans/backline/layout-2.md, section 5; 208:51010 · 208:49915 · 208:58089): the same word with the full stop its
// frames type, over the same twelve songs and three tags.
export const REPERTOIRE2_BACKLINE = { heading: 'Repertoire.' }
// Lattice's layout-2 repertoire (plans/lattice/layout-2.md, section 5; 208:4682 · 208:9756 · 208:13651): the same one word, no number beside it, over the same
// twelve songs and three tags.
export const REPERTOIRE2_LATTICE = { heading: 'Repertoire' }
// …and its three cards (section call 2: a Paperback-only repeater, `kinds`), in the { title, sub } shape StepsField edits: the frame's three,
// uncased. An absent key means these, an emptied array no cards (the `songs` rule); the numbers and the colours follow the order.
export const KINDS_PAPERBACK = [
  { title: 'Weddings', sub: 'Ceremony to last dance, one DJ all day.' },
  { title: 'Clubs',    sub: 'Peak-time sets on vinyl or CDJ.' },
  { title: 'Private',  sub: 'House parties to festival stages.' },
]
// What `blankRow()` asks of a card (the JP-051 sweep's rule).
export const KIND_KEYS = ['title', 'sub']
// Midcentury's layout-2 bio (plans/midcentury/layout-2.md, section 2; 208:22924 · 208:3464 · 208:6489): the frame's words, each through
// the bio's own key, seeded at design 1 alone in sectionVm and fieldSeed, uncased (the capitals are CSS), not drawn when emptied. The
// eyebrow's `■` is markup. The three cells are `kinds`, whose frame words are Paperback's own three (KINDS_PAPERBACK), read as they are.
export const BIO2_MIDCENTURY = { eyebrow: 'Three kinds of night', heading: 'One DJ. Three rooms.' }
// Headliner's layout-2 bio (plans/headliner/layout-2.md, section 2; 208:11525 · 208:18908 · 208:23884): the same eyebrow, its own heading, and
// the same three rows (KINDS_PAPERBACK) under `01` `02` `03`, which are markup by position.
export const BIO2_HEADLINER = { eyebrow: 'Three kinds of night', heading: 'One DJ.' }
// Lattice's layout-2 bio (plans/lattice/layout-2.md, section 2; 208:4403 · 208:9483 · 208:13409): Headliner's two words and the same three rows
// (KINDS_PAPERBACK) under `01` `02` `03`, which are markup by position. The label takes no number (EYEBROW2_NO has no row for the bio).
export const BIO2_LATTICE = { eyebrow: 'Three kinds of night', heading: 'One DJ.' }
// Backline's layout-2 bio (plans/backline/layout-2.md, section 2; 208:50679 · 208:49588 · 208:57809): the same eyebrow, its own heading (lower-cased by
// CSS, as layout 1's), the same three rows (KINDS_PAPERBACK) on numbered tickets, and the words of its rating stamp, on layout 1's three stamp keys.
// The eyebrow's `03 ········` is markup: the number of tickets drawn (user call, 2026-12-22).
export const BIO2_BACKLINE = {
  eyebrow: 'Three kinds of night', heading: 'One DJ, three rooms.', stampLead: 'Five stars', stampTail: 'Hosts agree', stampNote: '5/5',
}
// …and its layout-2 media (section 3; 208:22955 · 208:3494 / 3500 / 3553 · 208:6521 / 6526 / 6578): the frame's words on Paperback's keys,
// in the frame's own case (`Top tracks`, `Popular`), seeded at design 1 alone through `copy2`. The bullets are markup and the counter's numbers are the tracks drawn. Caps (limits.mjs media --themes=9 --designs=1): eyebrow
// 53, heading 22, chip 21, list label 36, list heading 13. The counter's two words are bounded by hand, 19 and 17: a pair holds its line and
// the heading gives way to a wider one, which the probe does not fail (it reads 53 / 51), so each cap is what the 390 row holds beside the
// seeded heading (127 px, 21 characters with the pair's number).
export const MEDIA2_MIDCENTURY = {
  eyebrow: 'Top tracks', heading: 'Five worth your ear', listLabel: 'Popular', listHeading: 'Top tracks', countLabel: 'featured', totalLabel: 'max',
}
// Headliner's layout-2 media (plans/headliner/layout-2.md, section 3; 208:11563 · 208:18946 / 18952 / 18991 · 208:23922 / 23928 / 23967): the same
// six words, in a table of its own so the templates' seeds can part.
export const MEDIA2_HEADLINER = {
  eyebrow: 'Top tracks', heading: 'Five worth your ear', listLabel: 'Popular', listHeading: 'Top tracks', countLabel: 'featured', totalLabel: 'max',
}
// Backline's layout-2 media (plans/backline/layout-2.md, section 3; 208:50751 · 208:49662 / 49668 / 49733 · 208:57856 / 57862 / 57926): the same six
// words, both headings with the full stop its frames type (the tree tints it moss), and the words of the rating stamp beside the fan, on the bio's
// three keys but the media's own (user call, 2026-12-22). The `№ — ` before two of them, the bullets and the counter's numbers are markup.
export const MEDIA2_BACKLINE = {
  eyebrow: 'Top tracks', heading: 'Five worth your ear.', listLabel: 'Popular', listHeading: 'Top tracks.', countLabel: 'featured', totalLabel: 'max',
  stampLead: 'Five stars', stampTail: 'Hosts agree', stampNote: '5/5',
}
// Lattice's layout-2 media (plans/lattice/layout-2.md, section 3; 208:4442 · 208:9520 / 9526 / 9566 · 208:13446 / 13452 / 13491): Headliner's six words. The
// brackets, the numbers, the rules and the bullets beside them are markup.
export const MEDIA2_LATTICE = {
  eyebrow: 'Top tracks', heading: 'Five worth your ear', listLabel: 'Popular', listHeading: 'Top tracks', countLabel: 'featured', totalLabel: 'max',
}
// Paperback's layout-1 words that the frames set as script and chips (QA round 1, session 3, JP-213 / 214 / 215 / 233 / 234; user call,
// 2026-12-02: call 1 reopened). Each is seeded with the frame's own words, uncased, and not drawn when emptied. `BADGE_PAPERBACK` is the
// vinyl's ring (1:2369 · 1:10959…: `NOW BOOKING • WEDDINGS • CLUBS •`, drawn at tablet width alone); the separators are typed as middle
// dots and the ring sets them as the frame's bullets. The bio's `KM bio` is the artist's initials, composed (`bioEyebrowOf`, copyrightOf()'s
// shape: sectionVm resolves a typed one ahead of it and fieldSeed mirrors both).
export const BADGE_PAPERBACK = 'Now booking · Weddings · Clubs'
export const BOOKING_NOTE_PAPERBACK = 'Booking 2026'
// Paperback's layout-1 wordmark stacks a small line beside the name, `DJ` over `Live` (JP-230, QA round 2): the frames' words.
export const BRAND_TAG_PAPERBACK = 'DJ Live'
export const ME_NOTE_PAPERBACK = "that's me!"
export const REF_PAPERBACK = { refNo: '001', refLabel: 'Structure · Bio_01' }
export const bioEyebrowOf = (name) => `${initialsOf(name)} bio`
// …and its layout 3's, which the frame types in lower case, `km bio` (plans/paperback/layout-3.md, section 2).
export const bioEyebrow3Of = (name) => bioEyebrowOf(name).toLowerCase()
// Paperback's layout-1 media and repertoire words that the frames set as script and ring text (QA round 1, session 4, JP-217 / 218 / 219 /
// 233 / 235). Each is seeded with the frame's words, uncased, and not drawn when emptied. The ring words (1:11187's disc, 1:11325's) are drawn
// at tablet and phone width alone (the 1440 frames' discs are plain), uppercase in the svg, the typed middle dot set as the frame's bullet; `240+
// songs` is the frame's number, seeded and not derived. The media's `5 / 5 featured` is a counter, its numbers the tracks drawn
// (`n / n`, as Backline's JP-198) and the word `featured` the field.
export const MEDIA_EYEBROW_PAPERBACK = 'Top tracks'
export const MEDIA_COUNT_PAPERBACK = 'featured'
export const MEDIA_RING_PAPERBACK = 'New mix · Every month'
export const REP_EYEBROW_PAPERBACK = 'Repertoire'
export const REP_RING_PAPERBACK = 'Requests welcome · 240+ songs'
// Paperback's layout-1 calendar scripts, testimonials ring and footer guest list (QA round 1, session 6, JP-225 / 226 / 227): seeded with the frames'
// words, uncased, each not drawn when emptied. The two calendar scripts are the frames' (`pick your night!` under the month grid, `Your night, your
// playlist` over the speaker tile's corner); the testimonials ring (1:12041's disc, 768 and 390 alone, uppercase in the svg, the typed middle dot set as
// the frame's bullet) reads `FIVE-STAR HOSTS • REVIEWED •` once its closing bullet is the ring's own; the guest list is the footer's newsletter (the
// heading, the box's label and hint, the button), mailed to the page's enquiry address (`GUEST_BACKLINE`'s seam, `vm.footMailto`). `guestLabel` is
// Backline's key for its heading, so Paperback's *box label* is `guestEmailLabel`.
export const CAL_FOOT_NOTE_PAPERBACK = 'pick your night!'
export const CAL_TILE_NOTE_PAPERBACK = 'Your night, your playlist'
export const TESTI_RING_PAPERBACK = 'Five-star hosts · Reviewed'
export const GUEST_PAPERBACK = { guestHeading: 'Join the guest list', guestEmailLabel: 'Email address', guestPlaceholder: 'you@email.com', guestButton: 'Subscribe' }
// JP-059 — the rest of layout 2's copy, which Lime's fit had kept as literals:
// the pill over the name, the two cards' copy under the header's photograph,
// and the bio card's pill. Byte for byte what every template's twelve header
// masters type (the straight apostrophe, the middle dot); the bio's masters
// type "/featured" cased UPPER, which the pill cases anyway. The "●" before
// the availability is the markup's, not the field's. "Performing since 2021"
// is the artist's copy, not the bio's `since` (CARD_LINE_3's precedent).
export const FACE_TITLE = 'The face of the act'
export const FACE_BODY = "Same person you'll meet on the night. Performing since 2021."
export const BIO_TAG = '/Featured'
// JP-071 — eight section labels the frames draw and no field reached, the
// literals they replace: bio layout 3's three stat labels (one line each;
// sectionVm breaks them before the last word, as the frames do), its
// "[ About ]" and "Genres" (bio layout 4's too), media layouts 2 and 3's
// "● Popular" over the list (removed 2026-11-12), and layout 3's eyebrows on
// the map and the testimonials. The "●" and the brackets are the markup's.
export const BIO_SINCE_LABEL = 'Performing since:'
export const BIO_ROLE_LABEL = 'Current role:'
export const BIO_BASE_LABEL = 'Based in:'
export const BIO_ABOUT_LABEL = 'About'
// JP-090 (user call, 2026-09-30): three more, on every template at layout 1 —
// the map's eyebrow and the label over its gig list (the "· N" is the
// markup's), and the form's label over its chip row. (The bio's reference line,
// the fourth, was removed with the decorative labels, 2026-11-11: notes/bio.md;
// the map's eyebrow went at layouts 1 and 3 on 2026-11-12, notes/map.md.)
export const MAP_LIST_LABEL = 'Upcoming gigs'
export const FORM_TYPE_LABEL = 'Event type'
// JP-095 (b) · JP-096 (user call, 2026-10-01): the map's layout-2 travel card
// and list, on every template — the eyebrow (`kicker`, layout 2 alone since
// 2026-11-12), the two locations' labels over their values and captions under
// them, the stat row's three labels and the two pills. (The label over the
// list, "Other upcoming · N", was removed 2026-11-12.) Each is the
// frame's own text (964:64613's layer names). The pills read their seed again
// when emptied (FORM_MSG_LABEL's rule): a pill with no label is broken.
export const MAP_KICKER_2 = 'Travel radius'
export const MAP_HOME_LABEL = 'Based in'
export const MAP_HOME_CAPTION = 'Home location'
export const MAP_VENUE_LABEL = 'Willing to travel to'
export const MAP_VENUE_CAPTION = 'Venue location'
export const MAP_RADIUS_LABEL = 'Max travel'
export const MAP_TIME_LABEL = 'Travel time'
export const MAP_FEE_LABEL = 'Booking fee'
export const MAP_VENUE_CTA = 'Venue Link'
export const MAP_ROUTE_CTA = 'Get Directions'
// JP-095 (a) (user call, 2026-10-01): eight more, the layout-2 bodies' on every
// template — the plan card's features label (its `[ PRICING ]` eyebrow was
// removed 2026-11-12), in the capitals the frame types (964:64610; the curly apostrophe is what renders); the slot
// list's two column labels; the fan card's chip and the counter's two words
// over the track list ("5 Featured / 5 Max", and layout 1's "5 / 5 Featured").
// (The testimonials' eyebrow, a ninth, was removed 2026-11-12.) The "[ ]", "↓", "●"
// and the counts are the markup's. The calendar's prompt, which every
// layout prints while no day is cued, joins them; emptied, it reads its seed
// again (FORM_MSG_LABEL's rule).
export const PRICING_FEATS_LABEL = 'WHAT’S INCLUDED'
// Layout 3's badge on the featured package (JP-125, user call, 2026-10-09),
// in the capitals the frame types and printed as typed, JP-095 (a)'s shape.
export const PRICING_BADGE = 'FEATURED'
export const CAL_DATE_LABEL = 'Date'
export const CAL_AVAIL_LABEL = 'Availability'
export const CAL_PROMPT = 'Pick a date to enquire'
export const MEDIA_CHIP_LABEL = 'Featured'
// (The media counter's `countLabel` / `totalLabel` words went 2026-11-12.)
// JP-098 (user call, 2026-10-01): the gallery's 768 head row, over the small
// photos, in the frame's title case (986:15668). Layout 2 at tablet alone; the
// heading it used to hold went back to the caption. JP-120 (gallery) gave it
// layout 1's credit line too, the gallery's name under the artist's.
export const GALLERY_RAIL_LABEL = 'Gallery'
// Backline's layout 1 (plans/backline/layout-1.md, section 4): the credit line's seat is the frame's turned `CONTACT SHEET` stamp, and the head
// carries the frame's full stop (`see us in action.`).
export const GALLERY_RAIL_LABEL_BACKLINE = 'Contact sheet'
export const GALLERY_HEADING_BACKLINE = 'See us in action.'
// Backline's layout-1 repertoire head is the frame's `240 songs.` (section 5): the word is lower-case and takes the full stop, where
// Paperback seeds `songs` and every other template `Songs`. Layouts 2-4 of Backline are the placeholders and keep the shared word.
export const repCountWord = (themeName, design) => (themeName === 'Backline' && design === 0 ? 'songs.' : themeName === 'Paperback' ? 'songs' : 'Songs')
// JP-120 (gallery), user call, 2026-10-08: layout 1's eyebrow, which layout 4's
// prints as well, and its back link, the frames' words. The open source row's
// label seeds off GALLERY_SOURCES[0].l. The eyebrow's seed was the frames'
// word *Media*; user call, 2026-11-11, seeded it empty, so it is not drawn
// until the artist types one. Typing *Media* itself shows it (QA 1amvuf5yjyz,
// 2026-11-12: a legacyContent rule that read a stored 'Media' as empty was removed).
export const GALLERY_KICKER = ''
export const GALLERY_BACK_LABEL = 'Back to beginning'
// Lattice's layout-1 gallery opens on its second photo, and its frame captions that one `IMG_02 · Club night` (JP-246). The words are
// `openCaption`, drawn after the number on the opening photo alone. They are seeded only while the second slot still holds the sample
// photograph: `images` is the stored list (absent: every sample stands; the first edit of any photo stores the whole list, so absence
// alone is no test) and `seeds` the template's sample list, which this file cannot import. sectionVm and fieldSeed both call it.
export const GALLERY_OPEN_CAPTION = 'Club night'
export const galleryOpenSeed = (images, seeds) => (!Array.isArray(images) || images[1] === seeds?.[1] ? GALLERY_OPEN_CAPTION : '')
// Paperback's layout-1 gallery (QA round 1, session 5, JP-236 and JP-233 `Media`): the credit script under the back link is the frame's
// `Kai Mercer gallery`, the artist's name and a word, so it is composed (copyrightOf's and setlistHeadOf's shape: sectionVm resolves a typed one
// ahead of it and fieldSeed mirrors both); and the frame's script over the heading, `Media`, is seeded here although every other template
// seeds the eyebrow empty. Layout 4 (Lime's tree in Paperback's tokens) keeps the empty seed.
export const galleryCreditOf = (name) => `${String(name ?? '').trim()} gallery`.trim()
export const GALLERY_KICKER_PAPERBACK = 'Media'
// Paperback's layout-2 gallery (plans/paperback/layout-2.md, section 6; 208:64082): the frame's words, seeded at design 1 alone through
// `copy2`: the small line over the heading (`kicker`), the heading with the quotes the frame types, the feature photo's tag (`featureTag`)
// and the label that opens every photo (`viewLabel`, section call 6), which the 390 frame words `Gallery` where 1440 and 768 say `View list`:
// an untouched label prints each width's word, a typed one the same words at every width, and an emptied one its seed again (it is a control).
export const GALLERY2_PAPERBACK = { kicker: 'MTV', heading: '“Mood Swing”', featureTag: 'Featured reel', viewLabel: 'View list', viewLabelMobile: 'Gallery' }
// Paperback's layout-3 gallery (plans/paperback/layout-3.md, section 6; user call, 2026-12-29) prints how many photos the gallery holds and a word after it, `7 photos`:
// untouched, the word is `photo` for a single one. sectionVm and fieldSeed both call it, on the resolved list.
export const galleryCountOf = (images) => ((images ?? []).filter(Boolean).length === 1 ? 'photo' : 'photos')
// Midcentury's layout-2 gallery (plans/midcentury/layout-2.md, section 6; 208:23321): its frame's words are Paperback's, letter for letter, in a
// table of its own (call 2 A), read through `copy2` the same way.
export const GALLERY2_MIDCENTURY = { kicker: 'MTV', heading: '“Mood Swing”', featureTag: 'Featured reel', viewLabel: 'View list', viewLabelMobile: 'Gallery' }
// …and Headliner's (plans/headliner/layout-2.md, section 6; 208:11914 · 208:19294 · 208:24248), the same words again.
export const GALLERY2_HEADLINER = { kicker: 'MTV', heading: '“Mood Swing”', featureTag: 'Featured reel', viewLabel: 'View list', viewLabelMobile: 'Gallery' }
// …and Backline's (plans/backline/layout-2.md, section 6; 208:51126 · 208:50032 · 208:58206): the same words, the heading lower-cased by the tree.
export const GALLERY2_BACKLINE = { kicker: 'MTV', heading: '“Mood swing”', featureTag: 'Featured reel', viewLabel: 'View list', viewLabelMobile: 'Gallery' }
// …and Lattice's (plans/lattice/layout-2.md, section 6; 208:4802), Paperback's words, set in capitals by the tree.
export const GALLERY2_LATTICE = { kicker: 'MTV', heading: '“Mood Swing”', featureTag: 'Featured reel', viewLabel: 'View list', viewLabelMobile: 'Gallery' }
// Midcentury's layout-1 gallery (section 4, user call, 2026-12-13): the italic credit beside the back link is the frame's `Kai Mercer · gallery`,
// one field (`railLabel`) composed off the artist's name the same way (sectionVm resolves a typed one ahead of it, fieldSeed mirrors both).
export const galleryCreditMidcenturyOf = (name) => [String(name ?? '').trim(), 'gallery'].filter(Boolean).join(' · ')
// Paperback's layout-1 map and pricing scripts and the pricing badge's ring (JP-233 `Shows / coverage` and `Pricing`, JP-221 `home turf`,
// JP-224 `MOST BOOKED`; session 5): each seeded with the frame's words, uncased, and not drawn when emptied. The ring's words are drawn at tablet
// and phone width alone (the 1440 badge is a plain disc), in capitals by the svg, and **repeat round the circle while they fit twice**: the
// frame's ring reads `MOST BOOKED • MOST BOOKED •`, so the field holds the phrase once.
export const MAP_EYEBROW_PAPERBACK = 'Shows / coverage'
export const MAP_TURF_PAPERBACK = 'home turf'
export const PRICING_EYEBROW_PAPERBACK = 'Pricing'
export const PRICING_RING_PAPERBACK = 'Most booked'
// Paperback's layout-2 pricing (plans/paperback/layout-2.md, section 7; 208:64122): the frame's words, seeded at design 1 alone in sectionVm
// and fieldSeed: the script over the heading (lower-case, as typed), the heading, the card's pill, and the two pills under the stars line
// (`perks`, a comma list, section call 7 (3): their glyph and colour go by place, the words are the artist's).
export const PRICING2_PAPERBACK = { eyebrow: 'pricing', heading: 'Personalised plans & pricing', cta: 'Enquire about this set', perks: 'Per event, Custom brief' }
// Midcentury's layout-2 pricing (plans/midcentury/layout-2.md, section 7; 208:23355): its frame's words in a table of its own (call 2 A),
// read by sectionVm and fieldSeed the same way. The eyebrow is capitalised where Paperback's script is lower-case; the tag on the Featured
// package's corner is `badgeRing`, flat text here (Paperback's ring).
export const PRICING2_MIDCENTURY = { eyebrow: 'Pricing', heading: 'Personalised plans & pricing', cta: 'Enquire about this set', perks: 'Per event, Custom brief', badgeRing: 'Most booked' }
// …and Headliner's (plans/headliner/layout-2.md, section 7; 208:11950 · 208:19331 · 208:24267), the same words again. The card's `02` is markup:
// the shown package's place in the list.
export const PRICING2_HEADLINER = { eyebrow: 'Pricing', heading: 'Personalised plans & pricing', cta: 'Enquire about this set', perks: 'Per event, Custom brief', badgeRing: 'Most booked' }
// …and Backline's (plans/backline/layout-2.md, section 7; 208:51171 · 208:50078 · 208:58226): the heading with the full stop the frame types, the words before
// the card's number (`Rate card 02`; the number is markup, the shown package's place in the list) and its stamp's three texts, pricing's own copies (user call,
// 2026-12-22). It draws no tag, so no `badgeRing`.
// …and Lattice's (plans/lattice/layout-2.md, section 7; 208:4839 · 208:9913 · 208:13791), Headliner's words, set in capitals by the tree. The label takes the page's
// number (`EYEBROW2_NO`).
export const PRICING2_LATTICE = { eyebrow: 'Pricing', heading: 'Personalised plans & pricing', cta: 'Enquire about this set', perks: 'Per event, Custom brief', badgeRing: 'Most booked' }
export const PRICING2_BACKLINE = {
  eyebrow: 'Pricing', heading: 'Personalised plans & pricing.', cta: 'Enquire about this set', perks: 'Per event, Custom brief', rateLabel: 'Rate card',
  stampLead: 'Five stars', stampTail: 'Hosts agree', stampNote: '5/5',
}
// Paperback's layout-2 calendar (plans/paperback/layout-2.md, section 8; 208:64231): the frame's heading, seeded at design 1 alone in
// sectionVm and fieldSeed, and its three tabs' words (section call 8 (1): the fields' own `d`). The line over them, `Book Kai®`, is the
// artist's first name (section call 8 (2)): `cal2KickerOf`, formHeading3's way, so a renamed artist reads `Book Jane®` until it is typed.
export const CAL2_PAPERBACK = { heading: 'Find a date that works for your event', tabDates: 'Available dates', tabPackages: 'Packages', tabEnquire: 'Enquire' }
// Midcentury's layout-2 calendar (plans/midcentury/layout-2.md, section 8) prints the same words through the same keys: a table of its own,
// so the two templates' seeds can part without touching a reader. Its line over the heading is `cal2KickerOf` too.
export const CAL2_MIDCENTURY = { heading: 'Find a date that works for your event', tabDates: 'Available dates', tabPackages: 'Packages', tabEnquire: 'Enquire' }
// …and Headliner's (plans/headliner/layout-2.md, section 8; 208:12027 · 208:19405 · 208:24338), the same words again.
export const CAL2_HEADLINER = { heading: 'Find a date that works for your event', tabDates: 'Available dates', tabPackages: 'Packages', tabEnquire: 'Enquire' }
// …and Backline's (plans/backline/layout-2.md, section 8; 208:51272 · 208:50178 · 208:58323), set in lower case by the tree.
export const CAL2_BACKLINE = { heading: 'Find a date that works for your event', tabDates: 'Available dates', tabPackages: 'Packages', tabEnquire: 'Enquire' }
// …and Lattice's (plans/lattice/layout-2.md, section 8; 208:4930 · 208:9996 · 208:13875), set in capitals by the tree.
export const CAL2_LATTICE = { heading: 'Find a date that works for your event', tabDates: 'Available dates', tabPackages: 'Packages', tabEnquire: 'Enquire' }
// The line over the heading is the one layout-2 word that is a function of the artist's name, so it is no row of these tables (a function there
// would reach `eyebrow2Of` and fieldSeed as if it were words): sectionVm and fieldSeed call this wherever the template has a `COPY2.calendar` row.
export const cal2KickerOf = (name) => `Book ${String(name ?? '').trim().split(/\s+/)[0]}®`

// The layout-1 section eyebrows, one table per template that draws them, at its layout 1 alone. One row per category that DRAWS
// one: `k` the field its words come from and `seed` the frame's words, the bio's composed from the artist's name. The gallery's
// words are its `kicker`, seeded here for these layouts alone (GALLERY_KICKER stays empty for every other reader, layout 4
// included).
// Backline's (JP-196, user call, 2026-11-30) are numbered, `NN ┈┈ WORDS` over the head: `no` is the frame's own number (for a
// caller with no page: the add composer's thumbnails, the harness). The count takes the categories in its table alone, so a
// section that joins or leaves its eyebrows joins or leaves it here.
// Headliner's (JP-203 · JP-205, 2026-12-01) are `— WORDS`, a rule and the words, with no number, so its rows carry no `no`.
// The media's is the upper line of the pair beside the head, with no rule; the calendar draws none.
// Lattice's (JP-241 · JP-242 · JP-243, 2026-12-03) are numbered, `[ 00N ] —— WORDS`, so its rows say `digits: 3`. The bio's
// numbered row is the line at the foot of its heading column, whose words are `refNote`; the `KM bio` above the heading (its
// `eyebrow`) is not part of the row. The calendar's words are its `heading` (the section prints no other head), so an emptied
// heading drops the row and its number with it. A row with no `k` takes a number whatever its section says: the enquiry
// form's, which draws nothing, so that the testimonials after it print the frame's 009; and the testimonials', whose words are
// a repeater cell (each review's `when`), one line at a time.
export const EYEBROWS = {
  Lattice: {
    bio: { k: 'refNote', no: 1, digits: 3, seed: () => REF_BACKLINE.refNote },
    media: { k: 'eyebrow', no: 2, digits: 3, seed: () => 'Top tracks' },
    gallery: { k: 'kicker', no: 3, digits: 3, seed: () => 'Media' },
    repertoire: { k: 'eyebrow', no: 4, digits: 3, seed: () => 'Repertoire' },
    map: { k: 'eyebrow', no: 5, digits: 3, seed: () => 'Shows / coverage' },
    pricing: { k: 'eyebrow', no: 6, digits: 3, seed: () => 'Pricing' },
    calendar: { k: 'heading', no: 7, digits: 3, seed: () => TITLES.calendar },
    form: { no: 8, digits: 3 },
    testimonials: { no: 9, digits: 3 },
  },
  Backline: {
    bio: { k: 'eyebrow', no: 1, seed: (name) => `${initialsOf(name)} bio` },
    media: { k: 'eyebrow', no: 2, seed: () => 'Top tracks' },
    gallery: { k: 'kicker', no: 3, seed: () => 'Media' },
    repertoire: { k: 'eyebrow', no: 4, seed: () => 'Repertoire' },
    map: { k: 'eyebrow', no: 5, seed: () => 'Shows / coverage' },
    pricing: { k: 'eyebrow', no: 6, seed: () => 'Pricing' },
    calendar: { k: 'eyebrow', no: 7, seed: () => 'Booking' },
  },
  Headliner: {
    bio: { k: 'eyebrow', seed: (name) => `${initialsOf(name)} bio` },
    media: { k: 'eyebrow', seed: () => 'Top tracks' },
    gallery: { k: 'kicker', seed: () => 'Media' },
    repertoire: { k: 'eyebrow', seed: () => 'Repertoire' },
    map: { k: 'eyebrow', seed: () => 'Shows / coverage' },
    pricing: { k: 'eyebrow', seed: () => 'Pricing' },
  },
  // Midcentury's (plans/midcentury/layout-1.md, call 1 A) are `■ WORDS`, a square and the words, unnumbered: Headliner's shape.
  // The calendar draws none (its month is the head) and the testimonials' line is the review's `when`. Inert until a section's
  // own tree reads `vm.secEyebrow` (only own trees do); each section writes its field's `in` row.
  Midcentury: {
    bio: { k: 'eyebrow', seed: (name) => `${initialsOf(name)} bio` },
    media: { k: 'eyebrow', seed: () => 'Top tracks' },
    gallery: { k: 'kicker', seed: () => 'Media' },
    repertoire: { k: 'eyebrow', seed: () => 'Repertoire' },
    map: { k: 'eyebrow', seed: () => 'Shows / coverage' },
    pricing: { k: 'eyebrow', seed: () => 'Pricing' },
  },
}
// Paperback's layout-2 map (plans/paperback/layout-2.md, section 9): the frame's words where they are not the shared seeds (`status`,
// `updated` and `expand` are). `chipLabel` is the travel card's yellow tag, a field of its own (section call 9 (3)). Read
// through `copy2`.
export const MAP2_PAPERBACK = {
  kicker: 'travel radius', heading: 'Venue distance', chipLabel: 'Confirmed', listLabel: 'Other upcoming',
  venueCta: 'Venue link', routeCta: 'Get directions',
}
// Midcentury's layout-2 map (plans/midcentury/layout-2.md, section 9; 208:23513) reads the same keys from a table of its own: the
// frame's words, the eyebrow in sentence case where Paperback's script is lower-case. `chipLabel` is its clay tag.
export const MAP2_MIDCENTURY = {
  kicker: 'Travel radius', heading: 'Venue distance', chipLabel: 'Confirmed', listLabel: 'Other upcoming',
  venueCta: 'Venue link', routeCta: 'Get directions',
}
// …and Headliner's (plans/headliner/layout-2.md, section 9; 208:12109 · 208:19486 · 208:24391), the same words again, set in capitals by the tree.
export const MAP2_HEADLINER = {
  kicker: 'Travel radius', heading: 'Venue distance', chipLabel: 'Confirmed', listLabel: 'Other upcoming',
  venueCta: 'Venue link', routeCta: 'Get directions',
}
// …and Backline's (plans/backline/layout-2.md, section 9; 208:51356 · 208:50264 · 208:58381), the same words again: its heads lower-case and its labels in
// capitals by the tree.
export const MAP2_BACKLINE = {
  kicker: 'Travel radius', heading: 'Venue distance', chipLabel: 'Confirmed', listLabel: 'Other upcoming',
  venueCta: 'Venue link', routeCta: 'Get directions',
}
// …and Lattice's (plans/lattice/layout-2.md, section 9; 208:5010 · 208:10076 · 208:13928), the same words again, set in capitals by the tree. Its `kicker` is the
// numbered label's words (`EYEBROW2_NO`): the section joins the page's count with this row.
export const MAP2_LATTICE = {
  kicker: 'Travel radius', heading: 'Venue distance', chipLabel: 'Confirmed', listLabel: 'Other upcoming',
  venueCta: 'Venue link', routeCta: 'Get directions',
}
// Paperback's layout-2 form (plans/paperback/layout-2.md, section 10): the frame's words where they are not the shared seeds (the price,
// its unit, the bookings line and the promises are). `eyebrow` is the script over the heading, a field of its own; the heading has no
// typed break and no full stop, and the button is in the frame's case. The seal's words are `ringText`'s own default, the testimonials'
// layout-1 ring (`TESTI_RING_PAPERBACK`), which is in the table so that the seal is the table's: no other template's row carries one. Read through `copy2`.
export const FORM2_PAPERBACK = { eyebrow: 'book the act', heading: "Let's make your night unforgettable", cta: 'Check availability', ringText: TESTI_RING_PAPERBACK }
// Midcentury's layout-2 form (plans/midcentury/layout-2.md, section 10; 208:23656 · 208:4186 · 208:7147): the same heading and button, and
// the line beside the three shapes with its capital, `Book the act`. The price, its unit, the bookings line and the promises are the
// shared seeds, as the frame types them.
export const FORM2_MIDCENTURY = { eyebrow: 'Book the act', heading: "Let's make your night unforgettable", cta: 'Check availability' }
// …and Headliner's (plans/headliner/layout-2.md, section 10; 208:12239 · 208:19617 · 208:24521), the same words again, set in capitals by the tree.
export const FORM2_HEADLINER = { eyebrow: 'Book the act', heading: "Let's make your night unforgettable", cta: 'Check availability' }
// …and Backline's (plans/backline/layout-2.md, section 10; 208:51497 · 208:50406 · 208:58522): the same words with the heading's full stop, which the
// tree draws in moss, its heading lower-case and its labels in capitals by the tree, and a stamp of its own (`vm.stamp`; user call, 2026-12-22).
export const FORM2_BACKLINE = {
  eyebrow: 'Book the act', heading: "Let's make your night unforgettable.", cta: 'Check availability',
  stampLead: 'Five stars', stampTail: 'Hosts agree', stampNote: '5/5',
}
// …and Lattice's (plans/lattice/layout-2.md, section 10; 208:5171 · 208:10238 · 208:14089): the same words, set in capitals by the tree, the first the numbered label's
// (`EYEBROW2_NO`): the section joins the page's count with this row.
export const FORM2_LATTICE = { eyebrow: 'Book the act', heading: "Let's make your night unforgettable", cta: 'Check availability' }
// Paperback's layout 2 (plans/paperback/layout-2.md, section call 11): the frame's three tiles, `IK`, `S&T` and `P&S`, the card on the
// second. Imran K. is the shared row's words, Sarah & Tom the frame's review (208:64598), and the third couple ours, since the frame
// prints only their initials; each in the frame's curly marks. `when` has no seat on this card (ledgered).
export const QUOTES2_PAPERBACK = [
  { quote: '“Read the room perfectly. Highly professional!”', who: 'Imran K.', role: 'Events Manager', when: 'Reviewed 2 months ago' },
  { quote: '“Our dance floor was packed from the first song to the last. Absolutely made the wedding.”',
    who: 'Sarah & Tom', role: 'Bride & Groom', when: 'Reviewed 3 weeks ago' },
  { quote: '“Every guest asked who the DJ was. Five hours and the floor never once emptied.”',
    who: 'Priya & Sam', role: 'Wedding, Manchester', when: 'Reviewed last month' },
]
// …and its head and pill in the frame's words (section 11): the script, the heading with no typed break (TESTI_HEADING_2 types one after
// `feedback`, Lime's frames), and `Book now` in the frame's case. `reviews` is the reviews an absent `quotes` key stands for (`quotesSeed`,
// `testiRestOf`); a key no field has, so `fieldSeed`'s `copy2(…)[f.k]` never returns it. Read through `copy2`.
export const TESTI2_PAPERBACK = { eyebrow: 'what clients say', heading: 'Honest feedback from people who booked', cta: 'Book now', reviews: QUOTES2_PAPERBACK }
// Midcentury's layout 2 (plans/midcentury/layout-2.md, section 11; 208:23750 · 208:4260 · 208:7218): the frame's same three tiles and its
// review on the second. Its card prints a small line over the quote, `Summer wedding`, which is the review's `when` (user call,
// 2026-12-18); the frame shows the lit review's alone, so the other two lines are ours, in its voice (user call, the same day).
export const QUOTES2_MIDCENTURY = QUOTES2_PAPERBACK.map((r, i) => ({ ...r, when: ['Awards night', 'Summer wedding', 'Autumn wedding'][i] }))
// …and its head and pill: the line beside the three shapes with its capital, the same heading and button, and its reviews.
export const TESTI2_MIDCENTURY = { eyebrow: 'What clients say', heading: 'Honest feedback from people who booked', cta: 'Book now', reviews: QUOTES2_MIDCENTURY }
// …and Headliner's (plans/headliner/layout-2.md, section 11; 208:12316 · 208:19688 · 208:24593): Midcentury's line, heading and button, set in
// capitals by the tree, and Paperback's three reviews, the frame's `IK`, `S&T` (lit) and `P&S`. Its card has no seat for `when` (user call,
// 2026-12-21), so the reviews are Paperback's rows as they stand.
export const TESTI2_HEADLINER = { eyebrow: 'What clients say', heading: 'Honest feedback from people who booked', cta: 'Book now', reviews: QUOTES2_PAPERBACK }
// …and Backline's (plans/backline/layout-2.md, section 11; 208:51607 · 208:50479 · 208:58595): the same words with the heading's full stop, which the tree
// draws in moss, and Midcentury's reviews, since the frame's `re: Summer wedding` is the review's `when` after a word of the markup's. The stamp's score is
// layout 1's (`rating`); its two phrases are `ringLead` and `ringTail`, whose defaults are the frame's.
export const TESTI2_BACKLINE = {
  eyebrow: 'What clients say', heading: 'Honest feedback from people who booked.', cta: 'Book now', rating: '5', reviews: QUOTES2_MIDCENTURY,
}
// …and Lattice's (plans/lattice/layout-2.md, section 11; 208:5259 · 208:10318 · 208:14169): Headliner's words and reviews, set in capitals by the tree, the line
// the numbered label's (`EYEBROW2_NO`): the section joins the page's count with this row. Its card has no seat for `when`.
export const TESTI2_LATTICE = { eyebrow: 'What clients say', heading: 'Honest feedback from people who booked', cta: 'Book now', reviews: QUOTES2_PAPERBACK }
// Paperback's layout-2 footer, *Statement* (footer design 1; plans/paperback/layout-2.md, section 12): the statement as the frame types it,
// with no break (its measure breaks it) and a full stop, and the pill in the frame's case. Its credit is the shared `FOOTER_CREDIT`, as the
// frame types it (section call 12), and its seal's words are `ringText`'s own default, `BADGE_PAPERBACK`: a key only this row carries, so it
// is also what gates the seal's words in sectionVm. Read through `copy2`.
export const FOOTER2_PAPERBACK = { statement: "Let's make your night unforgettable.", cta: 'Book now', ringText: BADGE_PAPERBACK }
// Midcentury's layout-2 footer, *Statement* (plans/midcentury/layout-2.md, section 12; 208:23799 · 208:4307 · 208:7265): the same two, as its frame types
// them. Its credit is the shared `FOOTER_CREDIT` too (the frame's capital P). `linkRows` is its links' seed, the shared eight in its words
// (`footerLinksSeed`), a function because the rows are built below this table; a key no field has, so `fieldSeed`'s `copy2(…)[f.k]` never returns it.
export const FOOTER2_MIDCENTURY = { statement: "Let's make your night unforgettable.", cta: 'Book now', linkRows: () => FOOTER_LINKS_MIDCENTURY2 }
// …and Headliner's (plans/headliner/layout-2.md, section 12; 208:12362 · 208:19734 · 208:24638): the same two, set in capitals by the tree. Its credit
// is the shared `FOOTER_CREDIT` (the frame's), and its links its layout 1's eight (`FOOTER_LINKS_HEADLINER`, `Shows` for the frame's `Shows/coverage`),
// so the row carries no `linkRows`.
export const FOOTER2_HEADLINER = { statement: "Let's make your night unforgettable.", cta: 'Book now' }
// …and Backline's (plans/backline/layout-2.md, section 12; 208:51680 · 208:50525 · 208:58639): the same two, the statement in lower case by the tree, its
// links layout 1's eight (`FOOTER_LINKS_BACKLINE`, `Shows` for the frame's `Shows/coverage`; user call, 2026-12-22), and the ring stamp by the name: three
// texts of the footer's own (user call), as the bio's, the media's, pricing's and the form's are.
export const FOOTER2_BACKLINE = {
  statement: "Let's make your night unforgettable.", cta: 'Book now', stampLead: 'Manchester', stampTail: 'DJ · Selector', stampNote: 'est. 21',
}
// …and Lattice's (plans/lattice/layout-2.md, section 12; 208:5305 · 208:10365 · 208:14216): the same two, in capitals by the tree, its links layout 1's eight
// (`FOOTER_LINKS_LATTICE`, `Shows` for the frame's `Shows/coverage`), its credit the shared `FOOTER_CREDIT`.
export const FOOTER2_LATTICE = { statement: "Let's make your night unforgettable.", cta: 'Book now' }
// A template's own words at its layout 2, one table a category by template, for the templates whose layout 2 is an own tree
// (plans/headliner/layout-2.md, *Settled in session 0*, the seed gates). `copy2` is the one gate: sectionVm takes its seeds from it and
// fieldSeed its `copy2(…)[f.k]`, so a template joins a category by adding its row here. A category joins in the session that converts
// it: the header (section 1), the bio (section 2), the media (section 3), the video (section 4), the repertoire (section 5), the gallery (section 6), the pricing (section 7), the calendar (section 8), the map (section 9), the form (section 10), the testimonials (section 11) and the footer (section 12), every category. It stands below every `<CAT>2_<TEMPLATE>` table, which it reads as it loads.
const COPY2 = {
  header: { Paperback: HERO2_PAPERBACK, Midcentury: HERO2_MIDCENTURY, Headliner: HERO2_HEADLINER, Backline: HERO2_BACKLINE, Lattice: HERO2_LATTICE },
  bio: { Paperback: BIO2_PAPERBACK, Midcentury: BIO2_MIDCENTURY, Headliner: BIO2_HEADLINER, Backline: BIO2_BACKLINE, Lattice: BIO2_LATTICE },
  media: { Paperback: MEDIA2_PAPERBACK, Midcentury: MEDIA2_MIDCENTURY, Headliner: MEDIA2_HEADLINER, Backline: MEDIA2_BACKLINE, Lattice: MEDIA2_LATTICE },
  video: { Paperback: VIDEO2_PAPERBACK, Midcentury: VIDEO2_MIDCENTURY, Headliner: VIDEO2_HEADLINER, Backline: VIDEO2_BACKLINE, Lattice: VIDEO2_LATTICE },
  repertoire: { Paperback: REP2_PAPERBACK, Midcentury: REPERTOIRE2_MIDCENTURY, Headliner: REPERTOIRE2_HEADLINER, Backline: REPERTOIRE2_BACKLINE, Lattice: REPERTOIRE2_LATTICE },
  gallery: { Paperback: GALLERY2_PAPERBACK, Midcentury: GALLERY2_MIDCENTURY, Headliner: GALLERY2_HEADLINER, Backline: GALLERY2_BACKLINE, Lattice: GALLERY2_LATTICE },
  pricing: { Paperback: PRICING2_PAPERBACK, Midcentury: PRICING2_MIDCENTURY, Headliner: PRICING2_HEADLINER, Backline: PRICING2_BACKLINE, Lattice: PRICING2_LATTICE },
  calendar: { Paperback: CAL2_PAPERBACK, Midcentury: CAL2_MIDCENTURY, Headliner: CAL2_HEADLINER, Backline: CAL2_BACKLINE, Lattice: CAL2_LATTICE },
  map: { Paperback: MAP2_PAPERBACK, Midcentury: MAP2_MIDCENTURY, Headliner: MAP2_HEADLINER, Backline: MAP2_BACKLINE, Lattice: MAP2_LATTICE },
  form: { Paperback: FORM2_PAPERBACK, Midcentury: FORM2_MIDCENTURY, Headliner: FORM2_HEADLINER, Backline: FORM2_BACKLINE, Lattice: FORM2_LATTICE },
  testimonials: { Paperback: TESTI2_PAPERBACK, Midcentury: TESTI2_MIDCENTURY, Headliner: TESTI2_HEADLINER, Backline: TESTI2_BACKLINE, Lattice: TESTI2_LATTICE },
  footer: { Paperback: FOOTER2_PAPERBACK, Midcentury: FOOTER2_MIDCENTURY, Headliner: FOOTER2_HEADLINER, Backline: FOOTER2_BACKLINE, Lattice: FOOTER2_LATTICE },
}
// The table at design 1, undefined at every other design, template and category.
export const copy2 = (cat, themeName, design) => (design === 1 ? COPY2[cat]?.[themeName] : undefined)
// …and at its layout 3 (plans/paperback/layout-3.md, session 0), a lookup of its own: every reader of `copy2` takes a row there to mean the
// layout-2 tree, its rows and its repeaters' seeds. Each section adds its table in its session; `fieldSeed` reads it already, and that
// section's arm of sectionVm must read the same row.
// The header's (section 1; 208:20549 · 208:5357 · 208:8053): the frames' words. The card draws four tags, `House, Soul, Disco, 80s`; `Funk` and
// `Garage` are the bio's Genres card's other two (user call, 2026-12-28), so the header's six stand.
const HERO3_PAPERBACK = {
  cta1: 'Book now',
  cardLine: 'performing since 2021',
  tags: 'House, Soul, Disco, 80s, Funk, Garage',
  badgeText: 'NEW MIX • EVERY MONTH',
}
// The bio's (section 2; 208:20611 · 208:5409 · 208:8095): the pass's script line and pill, the seal's words and the Genres card's two labels. Its eyebrow is
// composed from the name (`bioEyebrow3Of`), so it is no word of the table; the heading is the field's own default.
const BIO3_PAPERBACK = {
  cta: 'Say hi', passNote: 'all access', ringText: BADGE_PAPERBACK, genresHeading: 'Genres', genresNote: 'What I play',
}
// The media's (section 3; 208:20704 · 208:5506 · 208:8197): the script and the heading, then the list's own script and heading and the counter's two words. The
// words are layout 2's, in a table of their own so a later change to one layout's is its own.
const MEDIA3_PAPERBACK = {
  eyebrow: 'top tracks', heading: 'Five worth your ear', listLabel: 'popular', listHeading: 'Top tracks', countLabel: 'featured', totalLabel: 'max',
}
// The calendar's (section 4; 208:20864 · 208:5783 · 208:7381): the heading alone, in the frame's case.
const CAL3_PAPERBACK = { heading: 'Book me' }
// The repertoire's (section 5; 208:19782 · 208:5671 · 208:7309): the script over the heading, the line at the right (1440 alone) and a set's link, with
// the word it turns to once the set is open (ours: the frames draw no open set).
const REP3_PAPERBACK = { eyebrow: 'repertoire', heading: 'Curated sets', setsNote: 'Three moods, one night. Mix and match.', setMore: 'View full set', setLess: 'Show less' }
// The gallery's (section 6; 208:19933 · 208:5899 · 208:7499). The word after the count is no row here: an untouched one follows the count (`galleryCountOf`).
const GALLERY3_PAPERBACK = { kicker: 'media', heading: 'Gallery', ringText: 'NEW MIX • EVERY MONTH' }
// The pricing's (section 7; 208:19999 · 208:5965 · 208:7557). The intro and the offer are the fields' own defaults, word for word.
const PRICING3_PAPERBACK = {
  eyebrow: 'pricing', heading: 'Four ways to book this act', unit: 'from', rowCta: 'Enquire', ringText: 'NOW BOOKING • WEDDINGS • CLUBS',
}
// The map's (section 8; 208:20168 · 208:6112 · 208:7745): the script, the heading (no full stop), the three tabs' words, a row's link and the button's two words
// (`ctaLess` ours: the frames draw no open list), and the seal's. The tabs' counts, the pins and the radius are worked out; the foot line's first word follows
// the picked town (`mapCountryOf`), so it is no row here.
const MAP3_PAPERBACK = {
  kicker: 'gigs & travel', heading: "Where I'm playing", chipAll: 'All', chipUpcoming: 'Upcoming', chipPast: 'Past', ticketsLabel: 'Tickets',
  cta: 'See all gigs', ctaLess: 'Show less', ringText: 'NOW BOOKING • WEDDINGS • CLUBS',
}
// The form's (section 9; 208:20314 · 208:6218 · 208:7825): the script, the button and the seal's words. The heading follows the artist's name (`formHeading3`), so it is
// no row here; the price, its unit and the bookings line are the fields' own defaults, word for word.
const FORM3_PAPERBACK = {
  available: 'available 2025 / 2026', para: 'Weddings, parties and corporate nights across the North West. Get a tailored quote in 24 hours.', cta: 'Check availability', ringText: 'NOW BOOKING • WEDDINGS • CLUBS',
}
// The testimonials' (section 10; 208:20404 · 208:6307 · 208:7910): the script, the rating card's line and the frame's five reviews, three of them with no name, which
// the wall draws as bare quotes (user call, 2026-12-30). The heading is `HEADING_3`'s and the score the field's own default, word for word. `reviews` is no field's key:
// `quotesSeed` reads it, as it does `COPY2`'s.
const TESTI3_PAPERBACK = {
  eyebrow: 'testimonials', sub: 'From 56+ events that kept the floor full all night.',
  reviews: [
    { quote: '“Read the room perfectly and kept the energy high all night.”', who: 'Imran K.', role: 'Events Manager', when: '' },
    { quote: '“Seamless from enquiry to performance. Sound was flawless and the crowd loved every minute.”', who: '', role: '', when: '' },
    { quote: '“Brought the party to life. Genuinely the best decision we made for our event.”', who: 'Olivia B.', role: 'Marquee reception', when: '' },
    { quote: '“Our dance floor was packed from the first song to the last. Absolutely made the wedding.”', who: '', role: '', when: '' },
    { quote: '“Professional from the first email to the last encore.”', who: '', role: '', when: '' },
  ],
}
const COPY3 = {
  header: { Paperback: HERO3_PAPERBACK },
  bio: { Paperback: BIO3_PAPERBACK },
  media: { Paperback: MEDIA3_PAPERBACK },
  calendar: { Paperback: CAL3_PAPERBACK },
  repertoire: { Paperback: REP3_PAPERBACK },
  gallery: { Paperback: GALLERY3_PAPERBACK },
  pricing: { Paperback: PRICING3_PAPERBACK },
  map: { Paperback: MAP3_PAPERBACK },
  form: { Paperback: FORM3_PAPERBACK },
  testimonials: { Paperback: TESTI3_PAPERBACK },
}
export const copy3 = (cat, themeName, design) => (design === 2 ? COPY3[cat]?.[themeName] : undefined)
// The layout-2 eyebrows that take a number: Lattice's `[ 00N ] —— WORDS` (plans/lattice/layout-2.md, call 5, user call, 2026-12-23: the number counts the
// page, as its layout 1's does). `no` is the frame's own, for a caller with no page; `k` the field the words come from where it is not `eyebrow`. The bio's,
// the video's, the repertoire's, the gallery's and the calendar's heads print no number in the frames, so they take none. The media's second label, over its list,
// prints the media's own (`vm.secNum`). A row is inert until its section adds its `COPY2` table.
const EYEBROW2_NO = {
  Lattice: { media: { no: 1 }, pricing: { no: 3 }, map: { no: 1, k: 'kicker' }, form: { no: 1 }, testimonials: { no: 2 } },
}
// Layout 2's eyebrow rows, unnumbered but for `EYEBROW2_NO`'s: a category that has joined `copy2` has one where its table holds an `eyebrow`. It reaches
// `vm.secEyebrow`, `fieldSeed` and `eyebrowNo`.
const eyebrow2Of = (cat, themeName) => {
  const num = EYEBROW2_NO[themeName]?.[cat]
  const k = num?.k ?? 'eyebrow'
  const words = copy2(cat, themeName, 1)?.[k]
  return words === undefined ? undefined : { k, ...(num && { no: num.no, digits: 3 }), seed: () => words }
}
export const eyebrowOf = (cat, themeName, design) => (design === 0 ? EYEBROWS[themeName]?.[cat] : design === 1 ? eyebrow2Of(cat, themeName) : undefined)
// Whether a page section takes a number: one of the tables', its words not emptied (an absent key is the seed; a row with no `k` always takes
// one). An unnumbered row (Headliner's, every layout 2's but Lattice's five) takes none, so such a layout-2 section on a layout-1 page is not counted.
const drawsEyebrow = (sec, themeName) => {
  const e = eyebrowOf(sec.cat, themeName, designOf(sec.cat, sec.arch, themeName))
  const v = e && sec.c?.[e.k]
  return !!e?.no && (v === undefined || String(v).trim() !== '')
}
// The number the section at index `at` prints, by page order: one more than the sections above it that draw an eyebrow. It does
// not ask whether that section draws one itself, so the layout picker can number a layout the section is not on yet.
export const eyebrowNo = (sections, at, themeName) => sections.slice(0, at).filter((sec) => drawsEyebrow(sec, themeName)).length + 1

// Pricing — the packages beside the section's filter row, and the seed for
// FIELDS.pricing's structured editor: used whenever the section carries no
// `tiers` key of its own. Already the row shape TiersField writes, GIGS-style,
// so the panel's seed resolver is the same expression sectionVm's is.
//
// `tags` is the raw comma string the artist would type, and it is what the
// Solo / Trio / Band selector above the cards is now built from — songTags()
// splits it and repChips() derives the row, exactly as for the repertoire, so
// the chips are the artist's rather than a constant. `feats` is one feature a
// line, joined here only to keep the seed readable.
export const TIERS = [
  { name: 'The House Party', price: '£450', tags: 'Solo',
    blurb: 'Birthdays, anniversaries, intimate gatherings.',
    feats: ['Solo DJ setup', 'Vinyl-only option', 'Requests welcome', 'Up to 50 mi travel'].join('\n') },
  { name: 'The Wedding Set', price: '£650', tags: 'Solo, Trio, Band',
    blurb: 'Ceremony, dinner, dance. One DJ for the whole day.',
    feats: ['Ceremony underscoring', 'Drinks + dinner ambience', 'Peak-time dance floor',
            'Custom first dance', 'PA + lighting'].join('\n') },
  { name: 'The Festival Set', price: '£1,200', tags: 'Trio, Band',
    blurb: 'High-energy set built for outdoor stages and big rooms.',
    feats: ['Tech rider provided', 'CDJ + vinyl combo', 'Visual sync available',
            'Extended encore', 'Festival-grade PA'].join('\n') },
]

// Layout 3's packages (JP-070): TIERS with the frames' Duo / Trio / Band
// chips where layout 1's Retro frame draws Solo / Trio / Band. The frames
// print no tags on a row, and their capsule picks Duo over all three rows,
// so the only claim they make is the chip row. Solo becomes Duo and nothing
// else moves: the names, prices, blurbs and features are TIERS' own, which is
// why the calendar's package card (name and price, through pageTiers()) reads
// the same either way. Chosen by layout only while the key is absent,
// FORM_FIELDS_4's gate, in sectionVm and tiersVal alike; once the artist
// edits the list it is theirs at every layout.
export const TIERS_3 = TIERS.map((t, i) => ({ ...t, tags: ['Duo', 'Duo, Trio, Band', 'Trio, Band'][i] }))
// Layout 1's packages under Lime, Grunge, Editorial and Pop (JP-089, user
// call, 2026-09-30, reversing Lime layout 1's named diff): their frames' chips
// read Private Event / Club Night / Festival (964:58594, 964:58606, 964:58618,
// 964:58630)
// where Retro's read Solo / Trio / Band. The frames print no tags on a card,
// so each package takes one, in the frame's order. The row carries no All
// (JP-089 again, user call, 2026-10-05, reversing "the All chip stays").
// TIERS_3's shape otherwise: the tags alone move, and tiersSeed() below is
// the one expression sectionVm and tiersVal both call.
export const TIERS_1 = TIERS.map((t, i) => ({ ...t, tags: ['Private Event', 'Club Night', 'Festival'][i] }))
// The templates whose pages are Lime's component trees — sectionVm's
// `limeTree` flag, for the seeds that follow the frame rather than the layout.
// The four templates that widen Lime's blocks, since Pop's layout-4 sweep folded its
// pair in (plans/pop/layout-4.md, decision 2). Lattice is deliberately NOT here
// though `limeTree` names it: its three seeds are per-section calls
// (plans/lattice/layout-1.md, session 0), and its chips read Solo / Trio / Band.
export const limeTreeTheme = (themeName) =>
  themeName === 'Lime' || themeName === 'Grunge' || themeName === 'Editorial' || themeName === 'Pop'
// Backline's layout 1 (JP-186, user call, 2026-11-27), Headliner's (JP-209) and Lattice's
// (JP-248): their frames light SOLO over all three cards, so the Festival Set takes Solo too
// and the lit tab hides nothing at rest (`vm.tierRest`). The tags alone move, as TIERS_1's and
// TIERS_3's do.
export const TIERS_BACKLINE = TIERS.map((t, i) => (i === 2 ? { ...t, tags: 'Solo, Trio, Band' } : t))
// Paperback's layout 1 (JP-223, QA round 1, user call, 2026-12-02, Backline's JP-186 again): its frame lights SOLO over all three cards,
// so the Festival Set takes Solo too and the lit tab hides nothing at rest. Tags alone move.
export const TIERS_PAPERBACK = TIERS_BACKLINE
// Paperback's layout 2 (plans/paperback/layout-2.md, section call 7 (1) and (4), user calls, 2026-12-15): its frame draws one plan, the
// Wedding Set at £1,200 with its own line and four features, a length line over it and the seal on it. So the seed's Wedding Set takes the
// frame's copy and its `length`, and is ticked Featured (layout 3's own tick), which is the package the card opens on. The other two are
// TIERS' own; the tags are TIERS', which layout 2 does not print.
export const TIERS2_PAPERBACK = TIERS.map((t, i) => (i === 1 ? {
  ...t, price: '£1,200', blurb: 'Ceremony underscoring through to the last dance.',
  feats: ['Ceremony underscoring', 'Drinks + dinner sets', 'Full evening party', 'MC + first dance edit'].join('\n'),
  length: 'All-day · 8 — 12 hrs', featured: true,
} : t))
// Paperback's layout 3 (plans/paperback/layout-3.md, section 7, user calls, 2026-12-29): its frames' four packages, each with its hours line (`length`)
// and two features. Every one is tagged Duo, so the lit first tab hides nothing at rest (`vm.tierRest`); Trio keeps three of them and Band two. The
// Wedding Set is ticked Featured, which gives its row the yellow ground and the trophy.
export const TIERS3_PAPERBACK = [
  { name: 'The House Party', price: '£450', tags: 'Duo', length: 'Intimate · 3 — 5 hrs', blurb: 'Birthdays, anniversaries, intimate gatherings.', feats: 'Solo DJ setup\nVinyl-only option' },
  { name: 'The Wedding Set', price: '£1,200', tags: 'Duo, Trio, Band', length: 'All-day · 8 — 12 hrs', blurb: 'Ceremony underscoring through to the last dance.', feats: 'Ceremony underscoring\nDrinks + dinner sets', featured: true },
  { name: 'The Club Night', price: '£650', tags: 'Duo, Trio', length: 'Late · 2 hrs', blurb: 'Peak-time sets for venues and promoters.', feats: '90 – 120 min set\nVinyl or CDJ' },
  { name: 'The Festival', price: '£2,200', tags: 'Duo, Trio, Band', length: 'Headline · 90 min', blurb: 'Big stages, big rooms, full production.', feats: 'Stage-ready show\nLive vocalist option' },
]
// The packages an absent `tiers` key stands for, by template and design (`d`,
// `arch % designCount`): layout 3's frames' Duo on every template (JP-070),
// layout 1's frames' three occasions under Lime, Grunge, Editorial and Pop
// (JP-089; Pop's frame's row 964:58630), TIERS_BACKLINE at Backline's, Headliner's
// Lattice's and Midcentury's layout 1 (JP-186, JP-209, JP-248; Midcentury's section 7), TIERS_PAPERBACK (the same list) at
// Paperback's, TIERS2_PAPERBACK at Paperback's layout 2 and at Midcentury's (plans/midcentury/layout-2.md, section 7: its frame's plan is
// the same Wedding Set, word for word), and TIERS everywhere else.
export const tiersSeed = (themeName, d) =>
  copy3('pricing', themeName, d) ? TIERS3_PAPERBACK : d === 2 ? TIERS_3
    : d === 0 && limeTreeTheme(themeName) ? TIERS_1
      : d === 0 && (themeName === 'Backline' || themeName === 'Headliner' || themeName === 'Lattice' || themeName === 'Midcentury') ? TIERS_BACKLINE
        : d === 0 && themeName === 'Paperback' ? TIERS_PAPERBACK
          : copy2('pricing', themeName, d) ? TIERS2_PAPERBACK : TIERS
// The package Paperback's layout-2 card opens on (`vm.tierShown`, and the inline ledger's drawn row): the first one ticked Featured, else
// the first. `list` is the packages with the blank rows dropped, as sectionVm indexes them.
export const tierShownOf = (list) => Math.max(0, (list || []).findIndex((t) => !!t?.featured))
// A package's columns past the five every layout has, by design: Paperback's layout 2 prints a length line over the plan (section call 7 (4)),
// and so does Midcentury's (plans/midcentury/layout-2.md, section 7). Paperback's layout 3 prints it under each name (plans/paperback/layout-3.md, section 7).
export const tierCols = (themeName, design) => (copy2('pricing', themeName, design) || copy3('pricing', themeName, design) ? ['length'] : [])

// Every key a package row carries — what `blankRow()` asks of it. A row is
// blank only when all of them are, whichever of them a layout prints. The
// Featured tick (`featured`, JP-048) is left out, as FORM_FIELD_KEYS leaves out
// `kind`: it is a flag on a package, not content, so a ticked empty row is
// still blank. `length` is Paperback layout 2's (`tierCols`).
export const TIER_KEYS = ['name', 'price', 'tags', 'blurb', 'feats', 'length']

// The suffix beside every card's price. A field rather than the literal the
// frame draws, because /event is one booking model among several.
export const PRICE_UNIT = '/event'
// Paperback's layout-1 prices set the frame's `/ event` (JP-228, QA round 1), with the space. `vm.tierKind` strips a leading slash and the
// spaces after it, so the layouts that read it are unchanged.
export const PRICE_UNIT_PAPERBACK = '/ event'
// Headliner's layout 1 spaces it, as its frame does (JP-212, 1:5080).
export const PRICE_UNIT_HEADLINER = '/ event'
// Lattice's layout 1 spaces it too (JP-249, 1:940).
export const PRICE_UNIT_LATTICE = '/ event'
// Midcentury's layout 1 spaces it too (208:36317), after the blurb.
export const PRICE_UNIT_MIDCENTURY = '/ event'
export const priceUnitSeed = (themeName, d) => (d === 0 && themeName === 'Paperback' ? PRICE_UNIT_PAPERBACK
  : d === 0 && themeName === 'Headliner' ? PRICE_UNIT_HEADLINER
    : d === 0 && themeName === 'Lattice' ? PRICE_UNIT_LATTICE
      : d === 0 && themeName === 'Midcentury' ? PRICE_UNIT_MIDCENTURY : PRICE_UNIT)

// The reviews the testimonials card pages through, in the row shape QuotesField
// edits — the GIGS and TIERS case, so its seed needs no dressing. `when` is the
// small line above the quote; `who` and `role` are printed twice by the §10.2
// card, once as the attribution and once as the two pills.
export const QUOTES = [
  { quote: '"Professional from the first email to the last encore."',
    who: 'Hannah L.', role: 'Private host', when: 'Reviewed 6 days ago' },
  { quote: 'The room did not sit down once. Kai read the crowd like a setlist.',
    who: 'Amara Okafor', role: 'Venue manager, Albert Hall', when: 'Reviewed 3 weeks ago' },
  { quote: 'Booked for one night, kept for the whole season.',
    who: 'Dan Whitfield', role: 'The Warehouse Project', when: 'Reviewed last month' },
  // The layout-3 bento wall's own two named reviews (964:68651), appended so
  // the wall draws the frame's five cells after its stat card (QA, 2026-09-15).
  { quote: 'Read the room perfectly. Highly professional!',
    who: 'Imran K.', role: 'Events Manager', when: 'Reviewed 2 months ago' },
  { quote: '"Booking again next year, no question."',
    who: 'Olivia B.', role: 'Wedding planner', when: 'Reviewed 3 months ago' },
]
// Backline's layout 1 sets its frame's curly marks (JP-192, 1:6810), on the rows that
// carry straight ones; a row with no marks gains none.
export const QUOTES_BACKLINE = QUOTES.map((r) => ({ ...r, quote: r.quote.replace(/^"/, '“').replace(/"$/, '”') }))
// Paperback's layout 1 sets the same curly marks on the same two rows (JP-228, QA round 1, reversing "straight quotes: kept").
export const QUOTES_PAPERBACK = QUOTES_BACKLINE
// Lattice's layout 1 sets the curly marks too (JP-249, 1:1235).
export const QUOTES_LATTICE = QUOTES_BACKLINE
// Headliner's layout 1 sets no marks at all (JP-212, 1:5463): the frame's big maroon `“` is the quote's mark.
export const QUOTES_HEADLINER = QUOTES.map((r) => ({ ...r, quote: r.quote.replace(/^"|"$/g, '') }))
// Midcentury's layout 1 sets no marks either (section 10, 208:36667): the frame prints the first review bare, `…the last encore.`
export const QUOTES_MIDCENTURY = QUOTES_HEADLINER
// The reviews an absent `quotes` key stands for, `tiersSeed`'s shape: sectionVm and
// the panel's seed both call it.
export const quotesSeed = (themeName, d) => (
  (copy2('testimonials', themeName, d) ?? copy3('testimonials', themeName, d))?.reviews ? (copy2('testimonials', themeName, d) ?? copy3('testimonials', themeName, d)).reviews
    : d !== 0 ? QUOTES : themeName === 'Backline' ? QUOTES_BACKLINE : themeName === 'Paperback' ? QUOTES_PAPERBACK
    : themeName === 'Headliner' ? QUOTES_HEADLINER : themeName === 'Lattice' ? QUOTES_LATTICE
      : themeName === 'Midcentury' ? QUOTES_MIDCENTURY : QUOTES)
// What `blankRow()` asks of a QuotesField row (the JP-051 sweep).
export const QUOTE_KEYS = ['quote', 'who', 'role', 'when']

export const CITIES = [
  { date: '14 Aug', city: 'Manchester', venue: 'Albert Hall',         status: 'Tickets'  },
  { date: '22 Aug', city: 'Leeds',      venue: 'Belgrave Music Hall', status: 'Tickets'  },
  { date: '05 Sep', city: 'London',     venue: 'XOYO',                status: 'Sold out' },
  { date: '19 Sep', city: 'Glasgow',    venue: 'Sub Club',            status: 'Tickets'  },
]

export const PINS = [{ x: '20%', y: '26%' }, { x: '40%', y: '54%' }, { x: '62%', y: '28%' },
                     { x: '74%', y: '64%' }, { x: '46%', y: '76%' }]

/* --- §10.2 demo content introduced by the Figma page ---------------- *
 * Mostly static like TRACKS / CITIES above: this is the picture of a
 * finished site, not editable copy, so most of it gets no FIELDS entry.
 * The exceptions are the lists the artist owns — SONGS (FIELDS.repertoire),
 * the media player's tracks, GIGS (FIELDS.map) and TIERS (FIELDS.pricing,
 * declared with the rest of §4.6 above) — which are seeds for a structured
 * editor rather than fixed copy.
 * ------------------------------------------------------------------- */

// Repertoire — the seeded song list, used whenever the section carries no
// `songs` key of its own. `tags` is the raw string as the artist would type
// it, comma-separated; songTags() below is what splits it, and repChips()
// is what turns the whole list into the section's filter row.
//
// The order is column-down, not the Figma frame's reading order: the desktop
// layout splits the page in half and runs each half down its own column, so
// songs 1–6 are the left column and 7–12 the right.
//
// `length` is the track's running time as the artist types it, free text and
// printed as typed: only layout 3's set cards read it, in the seat the other
// layouts give the artist (JP-066, user call, 2026-09-29). The seeds are the
// lengths every layout-3 frame prints (Grunge's 390 master, 984:13951, lists
// all of them); the twelfth row is a second Valerie where the frame has Get
// Lucky, so it takes Valerie's.
export const SONGS = [
  { title: 'Valerie',           artist: 'Amy Winehouse',      tags: 'Weddings, Pubs',      length: '3:54' },
  { title: 'Superstition',      artist: 'Stevie Wonder',      tags: 'Weddings',            length: '4:26' },
  { title: 'Uptown Funk',       artist: 'Bruno Mars',         tags: 'Weddings, Birthdays', length: '4:30' },
  { title: 'Dancing Queen',     artist: 'ABBA',               tags: 'Weddings, Birthdays', length: '3:51' },
  { title: 'Sex on Fire',       artist: 'Kings of Leon',      tags: 'Pubs',                length: '3:23' },
  { title: 'Crazy in Love',     artist: 'Beyoncé',            tags: 'Birthdays',           length: '3:56' },
  { title: 'Mr. Brightside',    artist: 'The Killers',        tags: 'Pubs, Birthdays',     length: '3:42' },
  { title: 'I Wanna Dance',     artist: 'Whitney Houston',    tags: 'Birthdays',           length: '4:52' },
  { title: 'September',         artist: 'Earth, Wind & Fire', tags: 'Weddings, Birthdays', length: '3:35' },
  { title: "Don't Stop Me Now", artist: 'Queen',              tags: 'Pubs, Birthdays',     length: '3:29' },
  { title: 'Rather Be',         artist: 'Clean Bandit',       tags: 'Weddings',            length: '3:48' },
  { title: 'Valerie',           artist: 'Amy Winehouse',      tags: 'Pubs',                length: '3:54' },
]
// Paperback's layout-2 list (plans/paperback/layout-2.md, section call 5 (2)): the frame's ten (208:63950: the shared list's first eight,
// then `Don't Stop Me Now` and `Get Lucky`), then two of the shared list's own so the seed is two pages, tagged so the chips read the
// frame's `Wedding · Festival · Club` behind `All`. An absent key means these at design 1 alone (`songSeed`, which sectionVm, the panel's
// resolver, fieldSeed and limits.mjs all call); a typed list is the artist's at every layout.
export const SONGS_PAPERBACK2 = [
  { title: 'Valerie',           artist: 'Amy Winehouse',      tags: 'Wedding, Festival',       length: '3:54' },
  { title: 'Superstition',      artist: 'Stevie Wonder',      tags: 'Wedding, Club',           length: '4:26' },
  { title: 'Uptown Funk',       artist: 'Bruno Mars',         tags: 'Wedding, Festival, Club', length: '4:30' },
  { title: 'Dancing Queen',     artist: 'ABBA',               tags: 'Wedding',                 length: '3:51' },
  { title: 'Sex on Fire',       artist: 'Kings of Leon',      tags: 'Festival',                length: '3:23' },
  { title: 'Crazy in Love',     artist: 'Beyoncé',            tags: 'Club, Wedding',           length: '3:56' },
  { title: 'Mr. Brightside',    artist: 'The Killers',        tags: 'Festival, Club',          length: '3:42' },
  { title: 'I Wanna Dance',     artist: 'Whitney Houston',    tags: 'Wedding, Club',           length: '4:52' },
  { title: "Don't Stop Me Now", artist: 'Queen',              tags: 'Wedding, Festival',       length: '3:29' },
  { title: 'Get Lucky',         artist: 'Daft Punk',          tags: 'Club, Festival',          length: '4:08' },
  { title: 'September',         artist: 'Earth, Wind & Fire', tags: 'Wedding',                 length: '3:35' },
  { title: 'Rather Be',         artist: 'Clean Bandit',       tags: 'Club',                    length: '3:48' },
]
// Midcentury's layout-2 frames (208:23207) list Paperback's ten word for word, under the same three chips, so it reads the same list.
// The templates are the ones with a `COPY2.repertoire` row.
// Paperback's layout-3 list (plans/paperback/layout-3.md, section 5; user call, 2026-12-29): the frame's three sets of four (208:19782), and a fifth song
// each, so that View full set opens something on the sample.
export const SONGS_PAPERBACK3 = [
  { title: 'Valerie',           artist: 'Amy Winehouse',      tags: 'Cocktail hour', length: '3:54' },
  { title: 'Superstition',      artist: 'Stevie Wonder',      tags: 'Cocktail hour', length: '4:26' },
  { title: 'Uptown Funk',       artist: 'Bruno Mars',         tags: 'Cocktail hour', length: '4:30' },
  { title: 'Dancing Queen',     artist: 'ABBA',               tags: 'Cocktail hour', length: '3:51' },
  { title: 'Lovely Day',        artist: 'Bill Withers',       tags: 'Cocktail hour', length: '4:15' },
  { title: 'Sex on Fire',       artist: 'Kings of Leon',      tags: 'Dinner',        length: '3:23' },
  { title: 'Crazy in Love',     artist: 'Beyoncé',            tags: 'Dinner',        length: '3:56' },
  { title: 'Mr. Brightside',    artist: 'The Killers',        tags: 'Dinner',        length: '3:42' },
  { title: 'I Wanna Dance',     artist: 'Whitney Houston',    tags: 'Dinner',        length: '4:51' },
  { title: 'Dreams',            artist: 'Fleetwood Mac',      tags: 'Dinner',        length: '4:17' },
  { title: "Don't Stop Me Now", artist: 'Queen',              tags: 'Dancefloor',    length: '3:29' },
  { title: 'Get Lucky',         artist: 'Daft Punk',          tags: 'Dancefloor',    length: '4:08' },
  { title: 'September',         artist: 'Earth, Wind & Fire', tags: 'Dancefloor',    length: '3:35' },
  { title: 'Billie Jean',       artist: 'Michael Jackson',    tags: 'Dancefloor',    length: '4:54' },
  { title: 'I Gotta Feeling',   artist: 'Black Eyed Peas',    tags: 'Dancefloor',    length: '4:49' },
]
export const songSeed = (themeName, design) => (copy2('repertoire', themeName, design) ? SONGS_PAPERBACK2
  : copy3('repertoire', themeName, design) ? SONGS_PAPERBACK3 : SONGS)
// What `blankRow()` asks of a SongsField row (the JP-051 sweep). A row holding
// only a length is a song the artist has started, so it is not blank.
export const SONG_KEYS = ['title', 'artist', 'tags', 'length']

// Repertoire layout 3's set details (JP-066, user call, 2026-09-29): a set is
// one of the songs' tags, so its mood and its running time cannot live on the
// songs. They are keyed here by the tag, case-folded, so they follow the tag
// rather than a position and survive a song list reordered or rewritten. A
// set's length is the artist's claim, not a sum: the frame's "45 MIN" heads
// four tracks of about four minutes. The seed is the frame's three moods and
// lengths laid on the seed's three tags in order; the frame's own card titles
// (Cocktail hour / Dinner / Party peak) stay ours, since retagging the songs
// would move the chip rows of layouts 1, 2 and 4.
export const REP_SETS = {
  weddings:  { mood: 'Mellow',         length: '45 min' },
  pubs:      { mood: 'Easy listening', length: '60 min' },
  birthdays: { mood: 'High energy',    length: '90 min' },
}
// …and Paperback's layout 3, whose sample songs carry the frame's own set names (SONGS_PAPERBACK3).
const REP_SETS_PAPERBACK3 = {
  'cocktail hour': REP_SETS.weddings,
  dinner:          REP_SETS.pubs,
  dancefloor:      REP_SETS.birthdays,
}
// The section's `sets`, else the seed — only an absent key (or anything that
// is not a plain object) falls back, so an artist who empties every box keeps
// the song counts rather than getting the seed back. SetsField writes the whole
// object on its first keystroke, so the canvas never loses a seeded set's line
// the moment another is edited. sectionVm and EditPanel both resolve it here.
// Paperback's layout 3 lays a stored object over its own seed: one written on another template holds that sample's three sets and none of these.
export function repSetsOf(c, themeName, design) {
  const v = c && c.sets
  const own = v && typeof v === 'object' && !Array.isArray(v) ? v : null
  if (copy3('repertoire', themeName, design)) return { ...REP_SETS_PAPERBACK3, ...own }
  return own ?? REP_SETS
}
// One set's line: its mood and length joined, each dropped when empty. `''`
// when both are, which the card reads as "print the song count instead".
export function repSetLine(d) {
  return [d && d.mood, d && d.length].map((v) => String(v ?? '').trim()).filter(Boolean).join(' · ')
}

// The chip that clears the filter. It is index 0 of the row and carries a null
// tag; repChips() skips a tag of the same name so an artist who writes "All" on
// a song gets one chip here, not two. The pricing row drops the head (JP-089),
// so a package tagged "All" gets no chip there: its rest state already shows
// every package.
export const REP_ALL = 'All'

// Events map — the upcoming-gigs list beside the map tile, and the seed for
// FIELDS.map's structured editor: used whenever the section carries no `gigs`
// key of its own. `link` is where the row's tickets go on the published page,
// normalised through extUrl() in sectionVm; the seeds carry none, so out of the
// box the rows stay the picture they have always been.
//
// One gig pairs with one pin, by index — PINS is five positions over the seeded
// Manchester raster and sectionVm hands each gig `PINS[i % PINS.length]`.
//
// `year` is printed nowhere. Layout 3 reads it twice: its date disc derives
// the weekday from it (gigWeekday(), JP-069, user call, 2026-09-29), and the
// published tab's row pill reads Upcoming or Past off it against today
// (gigStatus(), JP-106, user call, 2026-10-06). The seed is 2031, which has
// 2025's calendar, the year whose weekdays the frames print (JUL / 12 / SAT …
// AUG / 30 / SAT), so the discs keep the frames' weekdays and every seeded row
// reads Upcoming until 2031. It was 2025 until JP-106, which read Past.
export const GIGS = [
  { venue: 'Hidden Warehouse',  city: 'Manchester',   time: '22:00', month: 'Jul', day: '12', year: '2031', link: '' },
  { venue: 'The Deaf Institute', city: 'Manchester',  time: '21:00', month: 'Jul', day: '25', year: '2031', link: '' },
  { venue: 'Private wedding',   city: 'Lake District', time: '19:00', month: 'Aug', day: '02', year: '2031', link: '' },
  { venue: 'Mint Lounge',       city: 'Manchester',   time: '23:00', month: 'Aug', day: '16', year: '2031', link: '' },
  { venue: 'Gorilla',           city: 'Manchester',   time: '23:00', month: 'Aug', day: '30', year: '2031', link: '' },
]
// What `blankRow()` asks of a GigsField row (the JP-051 sweep). `year` is in
// it, so a row holding only a year is still a row.
export const GIG_KEYS = ['venue', 'city', 'time', 'month', 'day', 'year', 'link']
// Backline's layout-1 gigs (JP-184, user call, 2026-11-27): the frame prints the doors time. The shared GIGS stand elsewhere.
export const GIGS_BACKLINE = GIGS.map((g) => ({ ...g, time: `Doors ${g.time}` }))
// The list an absent `gigs` key stands for, `tiersSeed`'s shape: sectionVm and `repeaterRows` call it.
export const gigsSeed = (themeName, d) => (themeName === 'Backline' && d === 0 ? GIGS_BACKLINE : GIGS)
// Whether the gig at place `i` of the list **as stored** (blank rows counted) is sold out. `soldOut` is the artist's tick,
// and a stored one always wins; it is not in GIG_KEYS, so a tick alone does not make a row. With none stored, only the
// frame's own sold-out gig is: the first sample, while it is still in its own row (JP-180's rule). A seed flag would be
// stored with the first edit of any gig, and an artist typing their gig over the first sample would publish it sold out.
// Only the designs `sellsOut` names draw it (Backline's JP-184, Paperback's JP-222, Headliner's JP-208, Lattice's JP-247 and Midcentury's section 6, each in its own arm).
// Paperback's layout 3 marks the ticked gigs alone (plans/paperback/layout-3.md, section 8; user call, 2026-12-29): its frame sells nothing out, so the sample does not.
export const gigSoldOut = (g, i, themeName, d) => (typeof g?.soldOut === 'boolean' ? g.soldOut
  : i === 0 && String(g?.venue ?? '').trim() === GIGS[0].venue && !copy3('map', themeName, d))
// The designs whose map draws Sold out: Backline's stamp (JP-184) and the pills of Paperback (JP-222), Headliner (JP-208) and Lattice
// (JP-247), and Midcentury's rust tag (plans/midcentury/layout-1.md, section 6), layout 1 of each, and the pill of Paperback's layout 3. GigsField shows its tick there alone, and
// limits.mjs measures the gig columns beside it.
const SELLS_OUT = ['Backline', 'Paperback', 'Headliner', 'Lattice', 'Midcentury']
export const sellsOut = (themeName, d) => (d === 0 && SELLS_OUT.includes(themeName)) || !!copy3('map', themeName, d)
// The events map's real place and reach (user call, 2026-11-09). `c.place` is
// `{ name, region, country, lat, lon }`, picked from the panel's lookup and
// stored whole; `c.miles` is the radius in miles. Both are seeded here, and
// every coverage string on the section is derived from them (the old free-text
// `radius` and `rings` fields are gone). This reverses JP-105 (layout 1 kept
// "12 mile radius" by its frame) and JP-096 (layout 2's "Based in" was the
// header's Location): the map's own town and radius print everywhere now.
export const MAP_PLACE = { name: 'Manchester', region: 'England', country: 'United Kingdom', cc: 'GB', lat: 53.4808, lon: -2.2426 }
export const MAP_MILES = 120
export const MAP_MILES_MIN = 5
export const MAP_MILES_MAX = 500
export const mapPlaceOf = (c) => {
  const p = c?.place
  return p && typeof p.name === 'string' && p.name.trim() && Number.isFinite(+p.lat) && Number.isFinite(+p.lon)
    ? { name: p.name.trim(), region: String(p.region ?? ''), country: String(p.country ?? ''), cc: String(p.cc ?? '').toUpperCase(), lat: +p.lat, lon: +p.lon }
    : MAP_PLACE
}
export const mapMilesOf = (c) => {
  const n = Math.round(+c?.miles)
  return Number.isFinite(n) && n > 0 ? Math.min(MAP_MILES_MAX, Math.max(MAP_MILES_MIN, n)) : MAP_MILES
}
// A town as a seed prints it: cut at a word with an ellipsis past `n`.
const placeWord = (name, n) => (name.length <= n ? name : `${name.slice(0, Math.max(1, n - 1)).trimEnd()}…`)
// Layout 1 "12 mile radius", 2 "120 mi" (Max travel), 3 "120 mi radius".
export const mapRadiusText = (d, miles) => (d === 1 ? `${miles} mi` : d === 2 ? `${miles} mi radius` : `${miles} mile radius`)
// The three rings' labels, inner ring first: a quarter, a half and the whole.
export const mapRingLabels = (miles) => [miles / 4, miles / 2, miles]
  .map((m) => `${m >= 10 ? Math.round(m) : +m.toFixed(1)}mi`)
export const mapHeadingSeed = (c, themeName, design) => {
  const f = FIELDS.map.find((x) => x.k === 'heading')
  const cap = fieldCap(f, themeName, design)
  // Backline's layout-1 head is the frame's `manchester.`, with its full stop (the gallery's and the repertoire's heads do the same): the town in the cap less the stop.
  if (themeName === 'Backline' && design === 0) return `${placeWord(mapPlaceOf(c).name, (cap?.chars || 20) - 1)}.`
  // Paperback's layout-2 head is the frame's words, not the town (section 9): the town stands under *Based in* in the travel card.
  // So is every layout 2's with a `COPY2.map` row.
  const own = copy2('map', themeName, design)
  if (own) return own.heading
  return placeWord(mapPlaceOf(c).name, cap?.chars || 20)
}
export const mapBaseSeed = (c, themeName, design) => {
  const f = FIELDS.map.find((x) => x.k === 'base')
  const room = (fieldCap(f, themeName, design)?.chars || 24) - 'Based in '.length
  return `Based in ${placeWord(mapPlaceOf(c).name, Math.max(6, room))}`
}
export const mapTermsSeed = (c) => `${mapMilesOf(c)} mi standard · further on request`
// The stat wall's Base cell seed, "Manchester, UK": the town and its country code
// (GB reads UK), the town alone once the two do not fit `n`.
export const mapBaseStat = (c, n = 14) => {
  const p = mapPlaceOf(c)
  const cc = p.cc === 'GB' ? 'UK' : p.cc
  const both = cc ? `${p.name}, ${cc}` : p.name
  return both.length <= n ? both : placeWord(p.name, n)
}
// A town for the travel card's home value and the like.
export const mapPlaceLabel = (c, n = 14) => placeWord(mapPlaceOf(c).name, n)
// Paperback's layout-2 map card foot, the frame's `UK · 8 pins · 120 mi radius` (section 9): the town's country code (GB reads UK), the
// number of gigs (Lime's `N pins`) and the radius, each dropped when it has nothing to say.
// Paperback's layout 3 hands its first word over (`lead`), which the artist can type.
export const mapCountryOf = (c) => {
  const p = mapPlaceOf(c)
  return p.cc === 'GB' ? 'UK' : p.cc
}
export const mapFootOf = (c, n, lead = mapCountryOf(c)) => {
  return [lead, n ? `${n} ${n === 1 ? 'pin' : 'pins'}` : '', `${mapMilesOf(c)} mi radius`].filter(Boolean).join(' · ')
}
// The stat wall's seed: the frame's four, its Radius and Base cells following
// the picked radius and town.
export const mapStatsSeed = (c) => MAP_STATS_4.map((r) => (
  r.label === 'Radius' ? { ...r, value: String(mapMilesOf(c)) }
    : r.label === 'Base' ? { ...r, value: mapBaseStat(c) } : r))
// Web-Mercator zoom (512px tiles) at which `miles` spans `radiusPx` pixels at `lat`.
export const mapZoomFor = (lat, miles, radiusPx) => (
  Math.log2((78271.517 * Math.cos((lat * Math.PI) / 180) * Math.max(1, radiusPx)) / (miles * 1609.344))
)
export const MAP_BASE = 'Based in Manchester'
export const MAP_TERMS = '120 mi standard · further on request' // the seed at MAP_MILES; sectionVm derives it
// Layout 3's map panel copy, the frame's own (964:68649), seeded and emptiable.
export const MAP_STATUS = 'In transit'
export const MAP_UPDATED = 'Updated 2m ago'
export const MAP_EXPAND = 'Expand view'
// The gig the map card rests on while the visitor has picked none (`vm.mapCue`, read by `EventsMap`'s layout-2 seam): the third on the
// layout 2s with a `COPY2.map` row, whose frames feature `Private wedding` (section 9 of each plan), while the list is still the sample one (absent, or
// stored with at least one sample venue still in its own row: `mediaCueOf`'s rule, so a first edit does not move the card under the
// artist's hands). An index into the drawn list (`vm.gigs`); 0 everywhere else, which is the seam's page-first.
export function mapCueOf(c, themeName, d) {
  if (!copy2('map', themeName, d)) return 0
  const sample = !Array.isArray(c?.gigs) || c.gigs.some((g, i) => String(g?.venue ?? '').trim() === GIGS[i]?.venue)
  return sample ? 2 : 0
}
// The review Paperback's layout-2 card (and Midcentury's, section 11 of its plan) rests on while the visitor has picked none (`vm.testiRest`, read by `PaperbackTestimonials2` and `MidcenturyTestimonials2`): the
// second, the frame's lit tile (section call 11), while the reviews are the sample ones (absent, or stored with at least one sample
// review's words still in its own row: `mediaCueOf`'s rule, so a first edit does not move the card under the artist's hands); 0 everywhere
// else. An index into the drawn list (`vm.quotes`), clamped by its readers; one expression, so `sectionVm` and the canvas's ledger
// (`drawnRows`) cannot drift.
export function testiRestOf(c, themeName, d) {
  const seed = copy2('testimonials', themeName, d)?.reviews
  if (!seed) return 0
  const sample = !Array.isArray(c?.quotes) || c.quotes.some((q, i) => String(q?.quote ?? '').trim() === seed[i]?.quote)
  return sample ? 1 : 0
}
// Pricing layout 2's credit row and the line beside its pill, seeded with the
// frame's own copy (964:64648).
export const PRICING_REVIEWS = '32 reviews'
export const PRICING_RATING = '4.9'
export const PRICING_CTA = 'Enquire about a date'
export const PRICING_NOTE = "3 dates open for Sept '26"
// Pricing layout 3's line beside the filter capsule, the frame's own copy
// (964:68648, and at 768 and 390 too). Dropped in Retro's fit as "a discount no
// field states"; a field states it now (JP-046), seeded and emptiable.
export const PRICING_OFFER = 'Save 15% on bundles'
// Layout 2's stat row: the frame's Travel time and Booking fee cells, seeded
// with its own copy. Max travel, the third cell, is `radius` rather than a
// field of its own, so a seeded page cannot claim two different coverages.
// mapRadiusSeed() keeps that: a page shows the map at one layout, so it prints
// one seed, and layout 2's (MAP_RADIUS_2, JP-124) is the page's 120.
export const MAP_TRAVEL_TIME = '~2 hrs'
export const MAP_FEE = '£1,200'

// Gallery — the media-source selector down the left of the section. The first
// row is the page's own strip of photographs and has no address; the other
// three carry the content key of the link the artist types, and become real
// outbound links on the published page (sectionVm resolves `k` through
// extUrl(), the same normalisation the media player's Soundcloud button gets).
export const GALLERY_SOURCES = [
  { l: 'Gallery' },
  { l: 'YouTube',   k: 'youtube' },
  { l: 'Instagram', k: 'instagram' },
  { l: 'TikTok',    k: 'tiktok' },
]
// Paperback's layout-1 rows spell the services as its frame does, `Youtube` and `Tiktok` (JP-228, QA round 1, user call, 2026-12-02): the
// names are literals, so only this template's rows move, here and not in extUrl or GALLERY_SOURCES. Keyed by the row's link key.
export const GALLERY_SOURCE_LABELS_PAPERBACK = { youtube: 'Youtube', tiktok: 'Tiktok' }

// Enquiry form — the split context panel and the field set beside it. All four
// of these were the section's content until it became the artist's: they are
// the *seeds* of FIELDS.form's promises, fields, types and message now, and
// nothing renders them directly.
export const FORM_PROMISES = ['Replies within 24 hrs', 'Free, no-obligation quote', 'Covers 120 mi from Manchester']
// Enquiry form layout 4's *What happens next* column, the frames' three steps
// verbatim (JP-079 · JP-081, user call, 2026-09-29): all nine masters (Retro
// 964:72845 / 964:79477 / 977:8663, Lime's and Grunge's twins) draw the same
// title over the same second line. They are process steps, not promises, which
// is why the column stopped numbering FORM_PROMISES. Written in the
// { title, sub } shape StepsField edits, so they need no dressing.
export const FORM_STEPS = [
  { title: 'Send your details',    sub: 'Date, type & location' },
  { title: 'I check availability', sub: 'Reply within 24 hrs' },
  { title: 'Quote & confirm',      sub: 'Tailored package + price' },
]
// What `blankRow()` asks of a StepsField row (the JP-051 sweep's rule).
export const STEP_KEYS = ['title', 'sub']
// Written in the row shape FormFieldsField edits and sectionVm reads — the
// GIGS/TIERS rule, so the panel's seed resolver needs no dressing.
export const FORM_FIELDS = [
  { label: 'Name',       placeholder: 'Full name',      kind: 'name' },
  { label: 'Email',      placeholder: 'you@email.com',  kind: 'email' },
  // A `date` kind, drawn as a masked text box (dd/mm/yyyy, digits only), never
  // type="date": the native picker cannot be styled onto the mustard panel.
  // formErrors() refuses a day that does not exist or has passed. `number`
  // never becomes type="number" — see EncoreSection.
  { label: 'Event date', placeholder: 'dd / mm / yyyy', kind: 'date' },
  { label: 'Guests',     placeholder: 'approx.',        kind: 'number' },
]
// Layout 4's own seed (JP-054, user call, 2026-09-24, reversing the 2026-09-23
// shared list): the editorial frame's five boxes, labels as the frame prints
// them (the branch upper-cases them) over the placeholders Lime's 964:72940
// types. Its sixth box, Message, is the `message` textarea and not a row. One
// `email` row, so FormFieldsField's guard holds. Chosen by layout only while the
// key is absent — FORM_BTN_4's rule, in sectionVm and EditPanel's formFieldsVal
// alike — so a list the artist has edited is theirs at every layout.
export const FORM_FIELDS_4 = [
  { label: 'Your name',  placeholder: 'Full name',       kind: 'name' },
  { label: 'Email',      placeholder: 'you@email.com',   kind: 'email' },
  { label: 'Event date', placeholder: 'dd / mm / yyyy',  kind: 'date' },
  { label: 'Event type', placeholder: 'Wedding, party…', kind: 'text' },
  { label: 'Location',   placeholder: 'Town / city',     kind: 'text' },
]
// Layouts 2 and 3's own seed (JP-070, user call, 2026-09-29): the card both
// frames share (964:64633 and every layout-3 master) stacks these three,
// labels as FORM_FIELDS_4's are. The card prints the label alone, so the
// placeholders are FORM_FIELDS_4's, there for the panel and for a list the
// artist edits here and then takes to layout 1 or 4. The email row is last for
// the first time, which is safe: every reader finds it by `kind`, never by
// place. Chosen by layout only while the key is absent, FORM_FIELDS_4's gate.
export const FORM_FIELDS_CARD = [
  { label: 'Event date', placeholder: 'dd / mm / yyyy',  kind: 'date' },
  { label: 'Event type', placeholder: 'Wedding, party…', kind: 'text' },
  { label: 'Your email', placeholder: 'you@email.com',   kind: 'email' },
]
// Paperback's layout-2 card (plans/paperback/layout-2.md, section 10) draws each label over its box and the placeholder in it, and its
// frame types the event type's hint shorter.
export const FORM_FIELDS_CARD_PAPERBACK = FORM_FIELDS_CARD.map((f) => (f.kind === 'text' ? { ...f, placeholder: 'Wedding…' } : f))
// Backline's layout 1 types the date and guests hints as its frame does (JP-192, 1:6725),
// and Headliner's frame types the same two (JP-212, 1:5385).
export const FORM_FIELDS_BACKLINE = FORM_FIELDS.map((f) => (
  f.kind === 'date' ? { ...f, placeholder: 'DD / MM / YYYY' }
    : f.kind === 'number' ? { ...f, placeholder: 'Approx.' } : f))
// Paperback's layout 1 types the same two hints as its frame does (JP-228, QA round 1; Backline's list, the frames agree).
export const FORM_FIELDS_PAPERBACK = FORM_FIELDS_BACKLINE
// And Lattice's (JP-249, 1:1195 · 1:1200).
export const FORM_FIELDS_LATTICE = FORM_FIELDS_BACKLINE
// The boxes an absent `fields` key stands for, by template and design: layout 4's five
// (JP-054), layouts 2 and 3's card (JP-070), FORM_FIELDS_BACKLINE at Backline's and
// Headliner's layout 1 (the same list at Paperback's and Lattice's, and Midcentury's, whose frame 208:36578 types the same two hints), and FORM_FIELDS everywhere else. sectionVm and the panel's seed
// both call it. The layout 2s with a `COPY2.form` row (Paperback's, Midcentury's, Headliner's) seed the card's three with the frame's `Wedding…` hint.
export const formFieldsSeed = (themeName, d) =>
  d === 3 ? FORM_FIELDS_4
    : copy2('form', themeName, d) || copy3('form', themeName, d) ? FORM_FIELDS_CARD_PAPERBACK
    : d === 1 || d === 2 ? FORM_FIELDS_CARD
      : themeName === 'Backline' || themeName === 'Headliner' || themeName === 'Midcentury' ? FORM_FIELDS_BACKLINE
        : themeName === 'Paperback' ? FORM_FIELDS_PAPERBACK
          : themeName === 'Lattice' ? FORM_FIELDS_LATTICE : FORM_FIELDS
// What `blankRow()` asks of a box (JP-051): the two strings it can print. Not
// `kind`, which is a select that always holds a value, so asking it too would
// make no row blank. A box with only a placeholder is still a box; in layouts
// 2 and 3, which print the label alone, it falls back to the placeholder.
export const FORM_FIELD_KEYS = ['label', 'placeholder']
// The word the guarded email row — the form's only reply box, FormFieldsField's
// `lastEmail` — is labelled by when the artist empties its label. It never
// drops, or the form would have nowhere to be replied to; the seed's own word,
// so a box and its mailto body line read the same.
export const FORM_EMAIL_LABEL = 'Email'
// The five kinds a row can be, in the { v, l } shape EditPanel's own select
// branch reads. Anything else sectionVm resolves to 'text'. `name` is the
// visitor's own name (QA, 2026-11-15): required, no digits.
export const FORM_KINDS = [
  { v: 'text',   l: 'Text' },
  { v: 'name',   l: 'Name' },
  { v: 'email',  l: 'Email' },
  { v: 'number', l: 'Number' },
  { v: 'date',   l: 'Date' },
]
export const FORM_TYPES = ['Wedding', 'Event', 'Pub', 'Party', 'Other']
export const FORM_MESSAGE = 'Tell me about your event…'
// The label over the message box, and the head over the visitor's message in
// the email (JP-082, user call, 2026-09-29). Every frame's reads "MESSAGE",
// upper-cased by the render. The box always stands, so an emptied field reads
// this again rather than dropping: the guarded email row's rule, JP-051.
export const FORM_MSG_LABEL = 'Message'

// Footer — the sitemap either side of the rule, and the small print under it.
//
// Written in the { label, to } row shape LinksField edits, the GIGS / TIERS /
// QUOTES rule, so its seed resolver is a one-liner and needs no dressing. `to`
// is a section id (§4.3a), 'link' for a web address in the row's own `url`, or
// 'none'. The eight targets are the categories EXAMPLE_PAGE carries, so the
// seeded page publishes fully linked. On BLANK_PAGE every one of them resolves
// to nothing: the canvas still draws the eight labels, and the published footer
// drops all of them and keeps the Book pill alone, just as the header's nav is
// empty there.
//
// A flat list, not two columns: sectionVm does the halving, or a repeater row
// would have to carry which column it stands in.
//
// The labels are seeded from navLabel(), the header nav's own words (JP-033),
// so the two lists agree on a fresh page; from there the rows are the artist's
// to reword, which the nav's are not. No `calendar` row: the frames' footers
// draw these eight, and a ninth would unbalance the two columns of four.
export const FOOTER_LINKS = ['bio', 'media', 'gallery', 'repertoire', 'map', 'pricing', 'form', 'testimonials']
  .map((to) => ({ label: navLabel(to), to }))
// Paperback's footer draws the frame's `Shows` where the shared seed reads the nav's `Shows/Coverage` (JP-228, QA round 1). The header's
// menu keeps navLabel(): it is one word for the visitor on every template, and the footer's rows are the artist's to reword.
export const FOOTER_LINKS_PAPERBACK = FOOTER_LINKS.map((r) => (r.to === 'map' ? { ...r, label: 'Shows' } : r))
// The rows an absent `links` key stands for: FOOTER_LINKS in the template's own words (`themedNavLabel`). The footer
// has one design, so this is every page of the template. sectionVm and `repeaterRows` both call it.
const themedFooterLinks = (themeName) => FOOTER_LINKS.map((r) => ({ ...r, label: themedNavLabel(themeName, r.to) }))
const FOOTER_LINKS_HEADLINER = themedFooterLinks('Headliner')
const FOOTER_LINKS_LATTICE = themedFooterLinks('Lattice')
const FOOTER_LINKS_BACKLINE = themedFooterLinks('Backline')
// Midcentury's footer draws ONE column of four links under `About` (208:36686), in the frame's words: The Story (the bio), Repertoire, Pricing,
// and FAQ, which no section answers, so it is a plain label (`none`) the artist can aim anywhere (user call, 2026-12-14).
const FOOTER_LINKS_MIDCENTURY = [
  { label: 'The Story', to: 'bio' }, { label: 'Repertoire', to: 'repertoire' }, { label: 'Pricing', to: 'pricing' }, { label: 'FAQ', to: 'none' },
]
// Its layout-2 footer, *Statement* (footer design 1; plans/midcentury/layout-2.md, section 12; 208:23813), draws the shared eight in two columns, the map's
// row `Shows` (the template's own word, `themedNavLabel`, where the frame types `Shows/coverage`: the plan's copy table).
const FOOTER_LINKS_MIDCENTURY2 = themedFooterLinks('Midcentury')
// `design` is the footer's own (0 for a template with one design): a layout-2 footer whose `COPY2.footer` row carries `linkRows` seeds those.
export const footerLinksSeed = (themeName, design = 0) => (copy2('footer', themeName, design)?.linkRows?.() ?? (themeName === 'Paperback' ? FOOTER_LINKS_PAPERBACK
  : themeName === 'Headliner' ? FOOTER_LINKS_HEADLINER
    : themeName === 'Lattice' ? FOOTER_LINKS_LATTICE
      : themeName === 'Backline' ? FOOTER_LINKS_BACKLINE
        : themeName === 'Midcentury' ? FOOTER_LINKS_MIDCENTURY : FOOTER_LINKS))
// Backline's layout-1 footer (JP-189, JP-190, call 1 A reopened, 2026-11-27): the frame's three column heads, its Social column
// and its guest list. The first two heads stand over the two derived columns (`vm.footerCols`). Uncased (the frame's capitals are CSS).
export const FOOTER_HEADS_BACKLINE = { exploreLabel: 'Explore', moreLabel: 'More', socialLabel: 'Social' }
// The Social column, in the { label, url } row SocialsField edits and the frame's order. No address is seeded: a name without one
// prints as plain words.
export const FOOTER_SOCIALS = ['Instagram', 'Soundcloud', 'TikTok', 'YouTube'].map((label) => ({ label, url: '' }))
// What `blankRow()` asks of a SocialsField row: its name alone, since an address with no name prints nothing to click.
export const SOCIAL_KEYS = ['label']
export const GUEST_BACKLINE = { guestLabel: 'Join the guest list', guestPlaceholder: 'you@email.com', guestCta: 'Sign up' }
// Headliner draws the same heads, Social column and guest list (JP-210, JP-211, 2026-12-01). Its frame's button reads Subscribe (1:5531)
// and the rest of its words are Backline's. sectionVm and `fieldSeed` both read the list's seeds through `guestSeed`.
export const GUEST_HEADLINER = { ...GUEST_BACKLINE, guestCta: 'Subscribe' }
// Midcentury's layout-1 footer (208:36681 · 208:40544 · 208:42651; plans/midcentury/layout-1.md, section 11) draws the same guest list in its own
// words: the box's hint `Your email *` and the button `Subscribe`.
export const GUEST_MIDCENTURY = { ...GUEST_BACKLINE, guestPlaceholder: 'Your email *', guestCta: 'Subscribe' }
export const guestSeed = (themeName) => (themeName === 'Headliner' ? GUEST_HEADLINER : themeName === 'Midcentury' ? GUEST_MIDCENTURY : GUEST_BACKLINE)
// Midcentury's column heads are `About` over the links and `Connect` over Social (the frame draws one links column, so no second head). sectionVm
// and `fieldSeed` both read the heads through `footHeadsSeed`.
export const FOOTER_HEADS_MIDCENTURY = { ...FOOTER_HEADS_BACKLINE, exploreLabel: 'About', socialLabel: 'Connect' }
export const footHeadsSeed = (themeName) => (themeName === 'Midcentury' ? FOOTER_HEADS_MIDCENTURY : FOOTER_HEADS_BACKLINE)
// …its third column, `Region` over three plain lines (call 8, user call 2026-12-14: two Midcentury fields, the frame's words).
export const REGION_MIDCENTURY = { regionLabel: 'Region', region: 'Manchester\nNorth West\n120 mi radius' }
// …and the Book link that takes the guest list's seat when there is no list (user call, 2026-12-14), in the header's spelling (`cta1Seed`).
export const FOOTER_CTA_MIDCENTURY = 'Book now'
export const footerCtaSeed = (themeName) => (themeName === 'Midcentury' ? FOOTER_CTA_MIDCENTURY : 'Book Now')
// What `blankRow()` asks of a LinksField row (the JP-051 sweep): the two strings
// it can print or follow. Not `to`, a select that always holds a value — 'none'
// on a new row — which is FORM_FIELD_KEYS' reason for leaving out `kind`. A row
// aimed at a section with its label emptied is therefore blank too: it prints
// nothing to click.
export const LINK_KEYS = ['label', 'url']

// The per-row target select, in the { v, l } shape EditPanel's own select
// branch reads — FORM_KINDS' shape.
//
// Every category the page *can* carry rather than the ones it does: a Radix
// Select whose value names no item blanks its trigger, so a row pointing at a
// section the artist has since deleted must still read as what it points at,
// and a link can be aimed at a section that has not been added yet. Resolving
// it against the actual page is sectionVm's job (§4.3a): the canvas keeps such
// a row, and the published footer leaves it out.
//
// 'none' and 'link' are non-empty sentinels because Radix refuses a SelectItem
// with an empty value; no category is named either of them.
export const FOOTER_TARGETS = [
  { v: 'none', l: 'Nothing' },
  ...CATS.filter((c) => c.id !== 'header' && c.id !== 'footer')
    .map((c) => ({ v: c.id, l: c.name })),
  { v: 'link', l: 'Web address' },
]

// Not a field: it is the platform's byline, not the artist's.
export const FOOTER_CREDIT = 'A JustPay Product'
// Paperback's footer sets the credit as its frame does, `A JustPay product` (JP-228, QA round 1). The constant above is the platform's and
// does not move; only the footer's string is chosen per template, in sectionVm.
export const FOOTER_CREDIT_PAPERBACK = 'A JustPay product'
// The frames' own hard break — see sectionVm, which is the other half of it.
export const FOOTER_STATEMENT = "Let's make\nyour night unforgettable."
// Headliner's layout-1 footer draws the frame's own tagline (1:5489) in the statement's seat, where the shared seed is the form's head
// (which this frame prints one section up).
export const FOOTER_STATEMENT_HEADLINER = 'House, disco, soul and 80s — chosen by the room.'
// Backline's layout-1 footer draws its frame's tagline (1:6872) in the same seat, for the same reason.
export const FOOTER_STATEMENT_BACKLINE = 'House, disco, soul and 80s. Played loud, chosen by the room.'

// No `repertoire` entry: its heading counts the songs (see sectionVm), and at
// layouts 3 and 4 starts from REP_HEADING_3 / REP_HEADING_4, so a literal here
// would never be read.
export const TITLES = { bio: 'Reads the room.', media: 'Five worth your ear.',
  video: 'Live at Roomtone',
  pricing: "Choose the set that's right for your night",
  gallery: 'See us in action', calendar: 'Availability',
  map: 'Manchester', testimonials: 'Word of Mouth', form: "Let's make\nyour night unforgettable.", footer: '' }

export const DEFS = {
  heroSub:    'DJ & selector. Clubs, weddings and festivals across the North — nights built live, never off a playlist.',
  bioP1:      'DJ and selector based in Manchester. Five years of reading rooms — house, disco, soul, 80s — chosen by the room, not the algorithm.',
  bioP2:      'Residencies at Roomtone and The Warehouse Project. Available for clubs, weddings and private events across the UK.',
  since:      'June 2021',
  pricingSub: 'Prices may vary by date, location, and length of set.',
  // Layout 3's intro line is PRICING_INTRO_3 (JP-070), beside its head.
  // §10.2 layout 2 stands a line of praise beside the plan, where layout 1 has
  // nothing of the sort — the frame's own sentence, kept as the seed so the
  // reference picture holds. Emptying it drops the line.
  pricingQuote: "“Kai read the room better than any DJ we'd worked with. We had him back twice that year.”",
  // §10.2 layout 2 heads the testimonials with a line about who the reviews are
  // from, where layout 1 draws no head at all — the frame's own sentence, kept
  // as the seed so the reference picture holds. Emptying it drops the line.
  testiSub:   'Real words from couples, planners and venues across the North West.',
  formPara:   'Tell me about the night — date, venue, crowd. Replies within 24 hours.',
}

// Backline's layout 1 prints its frames' own words (JP-192, user call, 2026-11-27):
// 1:5665 (the lead, About) and 1:6322 (the small print). All the frames' copy but the
// role, which stays `DJ · Live Act`: the frames' hero and form disagree on it, and one
// field feeds both. The lead keeps `reading rooms` ahead of its first dash, where
// `vm.bioMark` draws the underline.
const DEFS_BACKLINE = {
  bioP1:      'DJ and selector from Manchester. Five years of reading rooms — chosen by the room, never the algorithm.',
  bioP2:      'House, disco, soul and 80s. Weddings, clubs, private parties and the odd festival main stage.',
  pricingSub: 'Prices may vary by date, location and length of set.',
}
// Paperback's layout-1 small print has no Oxford comma (JP-228, QA round 1: the frame reads `date, location and length of set`,
// which corrects layout-1.md's *Open calls* section 7). Its other defaults are the shared ones.
const DEFS_PAPERBACK = {
  pricingSub: 'Prices may vary by date, location and length of set.',
}
// Headliner's layout 1 prints its own frames' words (JP-212): 1:4627 (the lead, About) and 1:5067 (the small
// print). Its lead is not Backline's: `based in Manchester`, `not the algorithm`. `heroSub` is the hero's small line (JP-199, 1:4601).
const DEFS_HEADLINER = {
  heroSub:    'House, disco, soul and 80s — chosen by the room, not the algorithm.',
  bioP1:      'DJ and selector based in Manchester. Five years of reading rooms — chosen by the room, not the algorithm.',
  bioP2:      'House, disco, soul and 80s. Weddings, clubs, private parties and the odd festival main stage.',
  pricingSub: 'Prices may vary by date, location and length of set.',
}
// Midcentury's layout-1 small print is the frame's, without the Oxford comma (208:36415, section 7).
const DEFS_MIDCENTURY = {
  pricingSub: 'Prices may vary by date, location and length of set.',
}
const DEFS_BY_THEME = { Backline: DEFS_BACKLINE, Paperback: DEFS_PAPERBACK, Headliner: DEFS_HEADLINER, Midcentury: DEFS_MIDCENTURY }
// A DEFS seed by template and design: sectionVm and fieldSeed both call it. A layout-2 header prints its own subtitle (`copy2`).
export const defSeed = (key, themeName, d) =>
  (key === 'heroSub' ? copy2('header', themeName, d)?.subtitle : undefined) ?? (d === 0 ? DEFS_BY_THEME[themeName]?.[key] : undefined) ?? DEFS[key]

// §10.2 scheduler — the date the calendar is cued to, and the time its enquiry
// line prints. One date does both jobs: CAL_OPEN names the month the grid opens
// on *and* the day it opens picked, the way the media player's card names track
// one before anything has been chosen. June 2025 starts on a Sunday, so the seed
// has no leading blanks, its grid runs 1..30, and the 12th is the Thursday the
// reference frame highlights — every number the retired CAL_LEAD / CAL_LENGTH /
// CAL_PICKED stated is now derived from this one string.
export const CAL_OPEN   = '2025-06-12'
export const CAL_TIME   = '9:00pm'
export const CAL_DAYS   = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
// The dates the artist is already booked on, and cannot be enquired for. Empty
// on purpose: the frame draws a month in which every cell is identical but the
// pick, so an empty seed is the only one that reproduces it. It follows the
// gallery's three social addresses rather than GIGS and TIERS — absent and
// emptied both mean none, because there is nothing here to seed.
export const CAL_BOOKED = []
// Paperback's layout 3 seeds the six its frame blocks (208:20864; user call, 2026-12-28), while the artist has neither typed a start date nor
// blocked a day: the sample June's, so on the published page, where that June has passed, they shut nothing. BookedField does not show them (its
// window starts at today), so its own value stays `CAL_BOOKED` and the first day the artist blocks replaces the sample whole.
const CAL_BOOKED_PAPERBACK3 = [6, 7, 14, 20, 21, 27].map((d) => `2025-06-${String(d).padStart(2, '0')}`)
export const bookedOf = (themeName, design, c) => (Array.isArray(c.booked) ? c.booked
  : themeName === 'Paperback' && design === 2 && c.open === undefined ? CAL_BOOKED_PAPERBACK3 : CAL_BOOKED)
// How far ahead the calendar reaches, in months from the opening month — the
// `open` field's, or on the published page and in the editor's BookedField
// today's when that is later (calStart). The
// arrows stop at both ends of it, the end's arrow dimmed (JP-152) — see
// EncoreSection's Calendar.
export const CAL_SPAN   = 24

// §10.2 layout 2 — the named slots. Where layout 1 draws a month and lets the
// visitor pick any unbooked day out of it, layout 2 draws a short list of named
// slots: a date, what the artist plays that night, and what it starts from.
// None of that is derivable — `booked` is the days the artist is *not* free,
// and inverting it would print every remaining day of June — so the list is the
// artist's, edited by SlotsField (JP-052), in the row shape `{ date, kind,
// price }`. The price is a row value like TIERS' `price`: it is the thing the
// row is for, and the whole phrase is the artist's, so an emptied one drops its
// line rather than printing a bare "From".
//
// The seed is **not** four dates. It is four day offsets from a base date
// (`slotDate()`), because a hardcoded 2025 is past on every published page and
// every row would be dead (JP-052). The base is `open` on the canvas and in the
// editor — so slot one is CAL_OPEN, the seeded page opens with that row already
// picked, and the reference picture matches the frame (Jun 12 / 14 / 20 /
// Jul 05) — and max(open, today) by day on the published page, layout 1's F20
// rule. A seeded row keeps its `after` when the artist edits it (JP-123, user
// call, 2026-10-09, reversing JP-052's "SlotsField writes the canvas's dates
// out on its first edit", which froze a published list in 2025 on the first
// keystroke): SlotsField writes these very rows, so an edited kind or price
// still counts from the base, and only a typed `date` fixes a row's day. An
// emptied date box gives the count back. A row the artist adds has no
// `after`, so it is dated by hand.
//
// Layout 4 read these rows too until JP-052, which found its right-hand column
// is the enquiry wizard's summary, not a slot list.
export const CAL_SLOTS  = [
  { after: 0,  kind: 'Evening',  price: 'From £1,200' },
  { after: 2,  kind: 'Full day', price: 'From £2,400' },
  { after: 8,  kind: 'Late',     price: 'From £1,400' },
  { after: 23, kind: 'Wedding',  price: 'From £2,800' },
]
// Paperback's layout 2 (plans/paperback/layout-2.md, section call 8 (4), user call, 2026-12-15): its frame's four rows are these but the
// Wedding's price, `From £2,200`. The slots an absent `slots` key stands for (`slotsSeed`): sectionVm, `repeaterRows` and limits.mjs call it.
export const CAL_SLOTS2_PAPERBACK = CAL_SLOTS.map((sl, i) => (i === 3 ? { ...sl, price: 'From £2,200' } : sl))
// Midcentury's layout 2 draws the same four rows (plans/midcentury/layout-2.md, section 8). The templates are the ones with a `COPY2.calendar` row.
export const slotsSeed = (themeName, d) => (copy2('calendar', themeName, d) ? CAL_SLOTS2_PAPERBACK : CAL_SLOTS)
// Every key a slot row carries — what `blankRow()` asks of it. `after` counts
// (a number, so 0 is not blank): a seeded row whose kind and price are emptied
// keeps its date, as it did while the date was written out.
export const SLOT_KEYS = ['date', 'after', 'kind', 'price']
// A slot row's day (JP-123), `{ y, m, d }` or null: a typed `date` wins while
// the box holds one (null if it does not parse, which keeps the row's place
// and does not pick), else the seed's `after` days from `base`, a parsed date,
// else none. sectionVm and SlotsField both ask it, so the panel's box and the
// canvas print one date.
export function slotDate(row, base) {
  const typed = String(row?.date ?? '').trim()
  if (typed) return parseDate(typed)
  const after = row?.after
  if (!Number.isInteger(after) || !base) return null
  const d = new Date(Date.UTC(base.y, base.m, base.d + after))
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() }
}

// Testimonials layout 2's own heading fallback — its frame's two-line display
// head, broken where the frame breaks it — and the stars its card prints in
// the corner. The shared `heading` default stays TITLES.testimonials for the
// other layouts; sectionVm and EditPanel both resolve this one for layout 2.
export const TESTI_HEADING_2 = 'Honest feedback\nfrom people who booked'
// Layout 3's heads, each its page's own (JP-070, user call, 2026-09-28): the
// booking calendar's "Book Me" over the card (964:68644), and the five its
// sections print — the repertoire (964:68710), the gallery (964:68711), pricing
// (964:68712), the map (964:68713) and the testimonials (964:68715). All four
// templates' masters read the same words, so these are per-layout defaults,
// not per-theme ones. The other layouts keep the shared TITLES defaults (the
// repertoire its song count at layouts 1 and 2); sectionVm and EditPanel both
// resolve these at layout 3 alone, the HEADING_4 pattern.
export const CAL_HEADING_3 = 'Book Me'
export const REP_HEADING_3 = 'Curated sets'
export const GALLERY_HEADING_3 = 'Gallery'
export const PRICING_HEADING_3 = 'Pricing'
// The line under that head (JP-070, 2026-09-29): the frames' paragraph without
// its first sentence, "Four ways to book this act.", a count of packages the
// artist never typed and false even in the frame, which draws three. The rest
// is the frame's verbatim. The intro reaches layout 3 alone, so this is
// FIELDS.pricing.intro's plain `d`.
export const PRICING_INTRO_3 = "Choose by the kind of night you're throwing — the quote covers the whole booking."
export const MAP_HEADING_3 = "Where I'm playing."
export const TESTI_HEADING_3 = 'Experiences.'
// The layout-3 header's portrait card, its second line under the name
// (964:68654, 964:68686, 964:68718): FIELDS.header.cardLine's seed, which
// Lime's, Grunge's and Editorial's card reads. It was the kicker's layout-3
// seed until JP-061, which printed one word in the card and another in the
// bio's Current role; the kicker now has one seed at every layout (`kickerSeed`).
// Retro's polaroid prints the kicker in that seat. The line is the artist's
// copy, not the bio's `since`.
export const CARD_LINE_3 = 'Performing since 2021'
// The act type's seed, the header's `kicker`, which the bio, the form and the other sections that print it read through
// `identity`. Paperback's frames spell it `Live act` (JP-232 · JP-228, QA round 2, user call, 2026-12-04). Gated on the
// template alone, every layout, so the header's field and the lines other sections print never disagree.
export const KICKER_SEED = 'DJ · Live Act'
// Midcentury's frames spell it the same way (`DJ · Live act · Manchester, UK`, the hero's line).
export const kickerSeed = (themeName) => (themeName === 'Paperback' || themeName === 'Midcentury' ? 'DJ · Live act' : KICKER_SEED)
// Backline's layout-1 next-stop line under the bar (JP-175, call 1 A reopened, 2026-11-27): the frame's words, a field of
// its own, since it claims a date and a venue. It is not read off the events map: the artist types it.
export const NEXT_STOP_BACKLINE = 'Next stop · Gorilla, Manchester · 30.08'
// Backline's layout-1 release ticket (plans/backline/layout-1.md, call 2 reopened, 2026-11-27): the frame's own
// words, each a field of its own, since every one is a claim about the artist's release. The barcode is art. The
// title's two runs are two fields: the frame sets the second in the olive on a line of its own.
export const RELEASE_BACKLINE = {
  releaseKicker: 'Admit one · New LP',
  releaseTitle: 'Hidden sessions',
  releaseEdition: 'Vol. 2',
  releaseFoot: 'Out now — all platforms',
  releaseFormat: 'LP',
  releaseNo: 'No. 000412',
}
// Backline's layout-1 bio stamp (JP-178, call 1 A reopened, 2026-11-27): the frame's three texts, two on its ring and one in
// its middle. They are the stamp's own: the header's role doesn't hold these words. Printed by BacklineStamp, off no other key.
export const STAMP_BACKLINE = { stampLead: 'Manchester', stampTail: 'DJ · Selector', stampNote: 'est. 21' }
// Backline's layout-1 map words (JP-183, JP-184): the radius stamp's second arc, the town's short form beside the rings' dot,
// and the stamp on a sold-out gig. The stamp's first arc and its middle are the section's radius text, computed.
export const MAP_BACKLINE = { stampTail: 'On the road', dotLabel: 'mcr', soldLabel: 'Sold out' }
// `mcr` is Manchester's short form, so it is seeded for the seeded town alone: no rule yields another town's.
export const mapDotSeed = (c) => {
  const p = mapPlaceOf(c)
  return p.name === MAP_PLACE.name && p.cc === MAP_PLACE.cc ? MAP_BACKLINE.dotLabel : ''
}
// The keys a seal, a stamp or the map's rings print inside an svg. The panel's focus box looks for them there alone
// (EncoreBuilder's findFieldNode), since the same word may stand in the section's own copy (`Manchester`, in the bio's lead).
export const STAMP_KEYS = [...Object.keys(STAMP_BACKLINE), 'dotLabel', 'ringLead', 'ringTail']
// Backline's layout-1 calendar ticket (JP-187): the frame's words. The town after the event kind is the header's, and the number
// after `noLabel` is not a field: it is the picked day, month then day, composed in sectionVm.
export const CAL_TICKET_BACKLINE = {
  requestLabel: 'Booking request · Admit 120', gigLabel: 'Gig', kindLabel: 'Private party', pencilLabel: 'Pencilled in', noLabel: 'No.',
}
// Backline's layout-1 review stamp (JP-188): the two phrases round its rings, set in capitals by the art. The score inside is `rating`.
export const RING_BACKLINE = { ringLead: 'Five stars', ringTail: 'Hosts agree' }
// Backline's layout-1 player ticket (JP-179): the frame's labels. The track's number after the side label is not one of
// them: it is the cued track's place, which BacklineMedia computes.
export const PLAYER_BACKLINE = { nowLabel: 'Now playing', sideLabel: 'Side A', trackLabel: 'Track', ticketNo: 'No. 000227' }
// The layout-1 bio reference chip, Backline's (JP-197: a number in a notched tag and a text in a dashed box beside it) and
// Headliner's (JP-204: a dark pill and an outlined one), whose frames print the same words. Decorative reference text: the
// number is the artist's and does not follow the page order, as Backline's section eyebrow does.
export const REF_BACKLINE = { refNo: '001', refNote: 'Structure · Bio_01' }
// The layout-1 media counter, Backline's (JP-198) and Headliner's (JP-205): the word after `{n} / {n}`, `n` being the tracks
// drawn. The numbers are composed by the media's own tree and are no field. Headliner's frame types `featured`; its capitals
// are CSS, so the two share one seed.
export const MEDIA_COUNT_BACKLINE = 'Featured'
// Backline's layout-1 setlist card (JP-182): the boxed stamp and the line under the songs. The card's head names the artist,
// so it is composed, copyrightOf()'s shape: sectionVm resolves a typed one ahead of it, and fieldSeed mirrors both.
export const SETLIST_BACKLINE = { sideStamp: 'Side A / Side B', encore: 'encore: whatever they shout loudest' }
export const setlistHeadOf = (name) => `Setlist — ${name} — Gorilla, MCR`
// Backline's layout-1 pricing ticket (JP-185): the words of each card's top row. The package's name follows the first, and its
// number, its place in the whole list, follows the second: BacklinePricing prints both, so neither is part of a field.
export const TICKET_BACKLINE = { admitLabel: 'Admit one', noLabel: 'No.' }
// Layout 4's heads, each its composed page's own wrapper head over the section
// (QA, 2026-09-15): the Book Us panel (964:72839), the gallery's column
// (964:72784), the map band (964:72827) and the testimonials sheet — and the
// repertoire's panel (JP-081, user call, 2026-09-29, reversing Retro layout
// 4's open question 8): "Repertoire" over "All songs · A–Z" in all three
// templates' frames (964:72817, 964:72916, 964:73007), which wins over the
// song count as layout 3's "Curated sets" does. The other layouts keep the
// shared TITLES defaults; sectionVm and EditPanel both resolve these at layout
// 4 alone, the TESTI_HEADING_2 pattern.
export const VIDEO_HEADING_4 = 'See me in action'
export const CAL_HEADING_4 = 'Book Us'
export const REP_HEADING_4 = 'Repertoire'
export const GALLERY_HEADING_4 = 'Snaps from the night'
export const MAP_HEADING_4 = 'Distances we’ll Travel'
export const TESTI_HEADING_4 = 'Client success stories'
// The enquiry form's layout-4 copy (JP-054, user call, 2026-09-23): Retro's
// frame (964:72845) and Lime's (964:72940) both read *Contact Us* over
// *ENQUIRE* with a *Check Availability* pill, so these are per-layout
// defaults, not per-theme ones. The head joins HEADING_4; the button and the
// small-caps line under the head (`FIELDS.form.sub`, which reaches layout 4
// alone) resolve here in sectionVm and in EditPanel's fallback chain.
export const FORM_HEADING_4 = 'Contact Us'
export const FORM_BTN_4 = 'Check Availability'
export const FORM_SUB_4 = 'Enquire'
// Layout 1's frames under Lime, Grunge and Editorial (JP-089, user call,
// 2026-09-30, reversing Lime layout 1's named diffs): the calendar's head
// reads *Book Now* (964:58619) and the form's submit *Enquire* (964:58620).
// Pop's calendar frame reads *Book Now* too (964:58631).
// Retro's layout-1 form reads *Book Now* (964:58584) and its calendar prints
// no head, so both are gated on the template as well as the layout, in
// sectionVm and EditPanel's chain alike. Uncased: `cased()` sets them.
export const CAL_HEADING_1 = 'Book Now'
export const FORM_BTN_1 = 'Enquire'
// The submit's label an absent `button` key stands for (FORM_BTN_4's shape,
// JP-054, with JP-089's template gate): the one expression sectionVm and
// EditPanel both call. Pop's layout-1 frame reads *Enquire* too (964:58632).
// Paperback's layout-2 card draws its own `cta` (`Check availability`, FORM2_PAPERBACK), so this is only what an emptied one reads there:
// the template's `Book now` (plans/paperback/layout-2.md, section 10). Midcentury's layout-2 card the same (plans/midcentury/layout-2.md, section 10):
// every layout 2 with a `COPY2.form` row.
export const formBtnSeed = (themeName, d) =>
  d === 3 ? FORM_BTN_4 : d === 0 && limeTreeTheme(themeName) ? FORM_BTN_1 : copy2('form', themeName, d) ? BOOK_NOW_PAPERBACK
    : cta1Seed(themeName, d)
// The address every enquiry is mailed to, as the enquiry form seeds it. Named
// because two sections resolve it (JP-053): the form's own sectionVm, and the
// booking calendar's layout-4 wizard through pageEmail() below.
export const FORM_EMAIL = 'bookings@kaimercer.co.uk'
export const TESTI_STARS = '★★★★★'
// Testimonials layout 3's stat card reads "4.9 /5" (964:68651 and its three
// twins; Editorial's "5.9" is a typo). The field holds the number and the card
// prints the "/5" (JP-065). Its own constant, though pricing's PRICING_RATING
// has the same bytes: it is another section's content.
export const TESTI_RATING = '4.9'
// Backline's layout-1 card prints the same key in its round stamp, whose frame reads 5/5 (user call, 2026-11-25).
export const TESTI_RATING_BACKLINE = '5'
// Booking calendar layout 4's wizard (964:72843): the event types its first
// step offers, the frame's own four. The calendar's own list rather than the
// enquiry form's FORM_TYPES, which is another section's content.
export const CAL_TYPES = ['Wedding', 'Birthday', 'Corporate', 'Festival']
// The package pill's label, FIELDS.pricing.rowCta, per layout (JP-070, user
// call, 2026-09-28; FORM_BTN_4's shape): layout 1's frame reads "Book Now",
// layout 3's "Book" (964:68712), and layout 4's "Star Enquiry", the typo
// CAL_SLOT_CTA already reads as "Start Enquiry". Layout 2's plan card has its
// own `cta`.
export const PRICING_ROW_CTA = 'Start Enquiry'
export const PRICING_ROW_CTA_3 = 'Book'
// Paperback's layout-1 cards draw the frame's `Book this set` (1:3028), seeded as that; Headliner's (1:5117), Backline's and Midcentury's (208:36334) draw the same words.
export const PRICING_ROW_CTA_PAPERBACK = 'Book this set'
// Headliner's layout-1 bio and media heads carry no full stop (JP-212, 1:4627 · 1:4650), where the shared seeds do.
export const HEADINGS_HEADLINER = { bio: 'Reads the room', media: 'Five worth your ear' }
// Midcentury's layout-1 media head is the frame's words with no full stop (208:35851, section 3); its bio's frame keeps the shared seed's.
export const HEADINGS_MIDCENTURY = { media: 'Five worth your ear' }
// The number in Headliner's layout-1 hero ring (JP-212, user call, 2026-12-01): the frame's, until typed over. The
// calendar's disc stays the artist's initials, and the footer's square its own letters.
export const HERO_NUMERAL_HEADLINER = '26'
// Midcentury's layout-1 booking card (208:35805 · 208:39685 · 208:41798; call 8, user call, 2026-12-11): the year is the header's
// `badgeText`, seeded with the frame's `2026` until typed over (Headliner's numeral's route, so the corner badge's Visible / Hidden
// shows or hides it), and the two lines round it are two Midcentury-only fields, `cardKicker` and `cardFoot`, seeded with the
// frame's words. Each is uncased and not drawn when emptied.
export const HERO_YEAR_MIDCENTURY = '2026'
export const CARD_MIDCENTURY = { cardKicker: 'Booking', cardFoot: 'Weddings · Clubs' }
// Headliner's layout-1 hero tagline (JP-199, 1:4600): the Fraunces line at its head. The small line under it is the header's
// `subtitle`, seeded from DEFS_HEADLINER.
export const TAGLINE_HEADLINER = 'A DJ who reads the room, then turns it up.'
// Headliner's layout-1 head is the frame's `Pick your night's set` (1:5076), where the shared seed is the Retro / Lime sentence.
export const PRICING_HEADING_HEADLINER = "Pick your night's set"
// Backline's layout-1 head is the frame's three lines with their full stop (1:6322); its Book pill's `Book this set` is Paperback's and Headliner's seed.
export const PRICING_HEADING_BACKLINE = "Choose the set that's right for your night."
// Events map layout 4's panel note, beside "Travel & reach" (964:72830).
export const MAP_SPAN = 'Live · last 12 months'
// Events map layout 4's stat wall, the frame's four cards verbatim (JP-077,
// user call, 2026-09-29): all nine masters (Retro 964:72830 / 964:78599 /
// 977:8322, Lime's and Grunge's twins) print the same twelve strings. A stat
// is a claim the artist types, JP-065's reversal taken whole — the fit's two
// derivations (a city count and the gig count) are gone — so the rows are
// written in the { label, value, sub } shape StatsField edits and need no
// dressing. The labels are upper-cased by the card's CSS; value and sub print
// as typed.
export const MAP_STATS_4 = [
  { label: 'Radius',   value: '120',            sub: 'miles · standard' },
  { label: 'Cities',   value: '21',             sub: 'played in' },
  { label: 'Gigs YTD', value: '48',             sub: 'played this year' },
  { label: 'Base',     value: 'Manchester, UK', sub: 'further on request' },
]
// What `blankRow()` asks of a StatsField row (the JP-051 sweep's rule).
export const STAT_KEYS = ['label', 'value', 'sub']

// Enquiry form layout 2's card, seeded with its frame's own copy (964:64652):
// the price row, the bookings line, the submit's label and the line under it.
export const FORM_PRICE = '£1,200'
export const FORM_PRICE_UNIT = 'from / event'
export const FORM_BOOKINGS = '42 bookings'
export const FORM_CTA = 'Check Availability'
export const FORM_NOTE = 'No charge to enquire'
// Layout 3's eyebrow, the frame's own "AVAILABLE 2025 / 2026" (964:68650).
export const FORM_AVAILABLE = 'Available 2025 / 2026'

// Booking calendar layout 2's pill. Its frame reads "Star Enquiry", taken as a
// typo for this.
export const CAL_SLOT_CTA = 'Start Enquiry'
// Booking calendar layout 4's submit, the wizard's last step and the foot
// pill (964:72844 and its twins). FIELDS.calendar.cta seeds it at layout 4
// (JP-082, user call, 2026-09-29; FORM_BTN_4's shape), and an emptied label
// falls back to it there, since it is the wizard's only way to send.
export const CAL_SEND_4 = 'Send Enquiry'
// Lattice's and Paperback's layout-1 foot draw a Continue button where Lime's draws none (frames 1:1039 · 1:9670 · 1:10640; 1:3131 · 1:11793 · 1:12975).
export const CAL_CTA_LATTICE = 'Continue'
// Headliner's layout-1 calendar (1:5205 · 1:15976 · 1:17026) heads its maroon panel with the frame's `Pick a date.` (the `heading` field is its seat),
// and draws the same `Continue` button. Uncased: a block upper-cases the head.
export const CAL_HEADING_HEADLINER = 'Pick a date.'
// Backline's layout-1 calendar (1:6558 · 1:18328 · 1:19659) heads its right column with the frame's whole line. The 1440 master paints the run after the
// comma in the band's own colour (it vanishes); the 768 and 390 masters paint it mustard, and the block does at every width, since an artist's words must show.
export const CAL_HEADING_BACKLINE = 'Pick a date, we’ll do the rest.'

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December']
// The enquiry line names the weekday in full; CAL_DAYS heads the grid's columns.
export const DAY_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday',
  'Friday', 'Saturday']

/* ------------------------------------------------------------------ *
 * §4.7 Starting pages — [categoryId, layoutIndex]
 * ------------------------------------------------------------------ */

// "Theme Example" — a populated page the user can immediately edit.
// The eleven sections of the §10.2 reference page, in order.
export const EXAMPLE_PAGE = [
  ['header',       0],
  ['bio',          0],
  ['media',        0],
  ['gallery',      0],
  ['repertoire',   0],
  ['map',          0],
  ['pricing',      0],
  ['calendar',     0],
  ['form',         0],
  ['testimonials', 0],
  ['footer',       0],
]

// §6.2 — the order the page takes when the setup modal's header takes layout
// `i`. `pageLayout` is half of "a card lays out the whole page"; this is the
// other half, because each Figma page stacks its sections in an order of its
// own. Layout 2's page (`964:58572`) reads the repertoire before the gallery
// and the events map after the calendar. Layout 3's row is its narrow pages'
// order (977:21117, 982:8748), which puts the repertoire between the media
// player and the calendar; at 1440 the calendar stands beside the bio and the
// player instead and the repertoire follows the columns — `pageRows` does that
// regrouping, so one order serves all three widths. A page with no row here
// takes layout 1's, which is EXAMPLE_PAGE's — true of layout 4's page.
//
// The video is the one section a page row can add or drop (plans/video.md, call
// 1): layouts 2 and 4 draw it, straight after the media player, and layouts 1
// and 3 do not. Layout 4's row is the first that differs from layout 1's only
// in that.
const PAGE_ORDERS = [
  EXAMPLE_PAGE.map(([cat]) => cat),
  ['header', 'bio', 'media', 'video', 'repertoire', 'gallery', 'pricing', 'calendar', 'map',
    'form', 'testimonials', 'footer'],
  ['header', 'bio', 'media', 'repertoire', 'calendar', 'gallery', 'pricing', 'map',
    'form', 'testimonials', 'footer'],
  EXAMPLE_PAGE.flatMap(([cat]) => (cat === 'media' ? [cat, 'video'] : [cat])),
]

export const pageOrder = (i) => PAGE_ORDERS[i] ?? PAGE_ORDERS[0]

// Layout 3's page is the one Figma page that does not stack every section. At
// 1440, Frame 299 (`964:68623`) stands the bio and the media player in an 858
// left column and the booking calendar, under its "Book Me", in a 405 right
// column beside them, 55 apart; both narrow pages stack the same sections.
//
// `pageRows` is that composition in page terms: at desktop, a calendar on
// layout 3 takes the right-hand column beside the run of sections above it
// that are a bio or a media player on layout 3 — looking past one repertoire
// on layout 3 between them, which is where the narrow pages seat it, and which
// then follows the composed row as it does at 1440. Anything else — a calendar
// with no such run above it, any other layout, a narrow width — is a row of
// its own, so moving a section out of the run is how the artist undoes it.
// The one cost: at desktop that repertoire draws below the calendar it sits
// above in the section list. Pure and index-based, so the editor canvas and
// the published tab group the same page the same way.
export const COLUMN_SPLIT = { left: 858, right: 405, gap: 55 }
// Paperback's row (208:20606, plans/paperback/layout-3.md, call 2) in px of its 1440 frame: the two columns, 24 apart, on a 48.96 side of its
// own (`padX` is 56 × 0.82), where the other templates' row stands inside the page gutter. The row is the one place `side` is read.
// `lead` and `inset` are the right cell's 169 over its heading (the row's 96 and the frame's own 73): the cell's margin, which scrolls away before it
// sticks, and the calendar's own, which holds the editor's label and toolbar clear of the heading. On the published page the cell sticks `lift`
// higher, so the heading stops 24 under the pinned bar, whose own air is 12 (user call, 2026-12-28); the canvas, with no bar, does not lift.
const COLUMN_SPLITS = { Paperback: { left: 886.7, right: 431.3, gap: 24, side: 48.96, fw: 1440, lead: 97, inset: 72, lift: 60 } }
export const columnSplit = (themeName) => COLUMN_SPLITS[themeName] ?? COLUMN_SPLIT
const COLUMN_LEFT = ['bio', 'media']

export function pageRows(sections, themeName, wide) {
  const at3 = (x) => designOf(x.cat, x.arch, themeName) === 2
  const rows = []
  sections.forEach((x, i) => {
    if (wide && x.cat === 'calendar' && at3(x)) {
      const between = i > 0 && sections[i - 1].cat === 'repertoire' && at3(sections[i - 1])
      const end = between ? i - 1 : i
      let from = end
      while (from > 0 && COLUMN_LEFT.includes(sections[from - 1].cat) && at3(sections[from - 1])) from--
      if (from < end) {
        // Every section from `from` to just above the calendar pushed a plain
        // row of its own a moment ago.
        rows.splice(rows.length - (i - from))
        rows.push({ left: Array.from({ length: end - from }, (_, k) => from + k), right: i })
        if (between) rows.push({ i: i - 1 })
        return
      }
    }
    rows.push({ i })
  })
  return rows
}

// The index of the section drawn directly above each one, by page index, off `pageRows`' rows (-1 for the first). It is the list's
// neighbour (`i - 1`) everywhere but round a composed row: the repertoire there follows the media, the left column's last, and the
// section after it follows the repertoire, not the calendar it stands under in the list; the calendar, at the head of its column,
// follows what the row follows. The seams read it (`vm.seamAbove`), so a seam is the colour of the ground it meets on the page.
export function drawnAbove(rows) {
  const above = []
  let last = -1
  for (const r of rows) {
    if (r.left) {
      above[r.right] = last
      for (const i of r.left) { above[i] = last; last = i }
    } else { above[r.i] = last; last = r.i }
  }
  return above
}

// "Blank" — only the two mandatory sections.
export const BLANK_PAGE = [
  ['header', 0],
  ['footer', 0],
]

/* ------------------------------------------------------------------ *
 * §4.8 FIELDS — editable content per category
 * { k, l, type?, opts?, d?, def?, in?, shared? }
 *
 * `in` is the designs that read the key, 0-based like `arch % designCount`
 * (so layout 1 is 0). It is an array when every template reads the key in
 * the same designs, or an object keyed by template name when one differs —
 * `'*'` standing for any template the object does not name. A field with no
 * `in` is read by every design. EditPanel hides a field the section's current
 * design does not read, and lists it again with a layout that does; its copy
 * stays in `c` either way. A `shared: true` field is listed at every design,
 * since other sections print it (the header's identity keys); see fieldShown()
 * below.
 *
 * `type: 'url'` is a plain text box that also says, on blur, why urlProblem()
 * refuses what was typed. The repeaters' address columns use the same input,
 * and `type: 'email'` is that input asking emailProblem() instead.
 * ------------------------------------------------------------------ */

const SHOW_HIDE = [{ v: 'show', l: 'Show' }, { v: 'hide', l: 'Hide' }]
// The header's Tags visibility select sits beside the Tags list input, so its options name what they show.
const SHOW_HIDE_TAGS = [{ v: 'show', l: 'Show tags' }, { v: 'hide', l: 'Hide tags' }]
const SHOW_HIDE_TICKET = [{ v: 'show', l: 'Show ticket' }, { v: 'hide', l: 'Hide ticket' }]
export const BADGE_MODES = [
  { v: 'rotating', l: 'Visible, rotating' },
  { v: 'static',   l: 'Visible, static' },
  { v: 'hidden',   l: 'Hidden' },
]
// The badge states a design's artwork supports: Lime's and Editorial's layout-1
// badge is a static reticle / star, and Lattice's a still raster disc of dotted rings, so a
// rotating one is not on offer there.
export const badgeOptsFor = (themeName, design, cat = 'header') =>
  design === 0 && (cat === 'header' && (themeName === 'Lime' || themeName === 'Editorial' || themeName === 'Lattice' || themeName === 'Headliner' || themeName === 'Midcentury')
    || cat === 'bio' && (themeName === 'Lattice' || themeName === 'Backline'))
    ? [{ v: 'rotating', l: 'Visible' }, { v: 'hidden', l: 'Hidden' }]
    : BADGE_MODES

// Pricing layout 2's card fields: the pill's label and the line beside it.
// Lime's own layout 2 draws both, as its frame does (JP-036) — its pill used
// to take no label, so it printed the section's static "Book Now".
const PRICING_CARD = [1]
// Its credit row under the quote, which Lime's layout 2 draws as well.
const PRICING_CREDIT = [1]

const GIGS_HINT = 'Each row is one show. A row with a tickets link becomes '
  + 'a real link on the published page; the list pages five at a time in '
  + "layouts 1–3 (layout 3 shows one at a time on a phone) and one at a time in "
  + "layout 4's ticker. "
  + 'Layout 3 also turns the cities into its filter chips, and works out the weekday '
  + 'its date disc prints from the month, the day and the year (four digits). On the '
  + 'published page it also marks each show Upcoming or Past from that date, against '
  + 'the day the page is visited.'

export const FIELDS = {
  // Every element appearing in any header layout is exposed. A layout that
  // does not consume a key simply ignores it, so swapping layouts never
  // silently discards copy the user typed — and the panel hides it, off `in`.
  // The exception, named and left for a later batch (JP-059's census): Retro's
  // undesigned layout 5 prints "4.9 ★ / Experience", "5 pcs / Line-up" and a
  // "Tell me your date" pill that no field reaches.
  //
  // `aspect` on an image field is only the FALLBACK frame of the photo editor: it opens on the shape of the
  // field's largest photo on the canvas as drawn now (photoAspectOf, EncoreBuilder.jsx), and falls back to this
  // when the layout or device draws none.
  // The header's `in` is always an object naming all ten templates: they have
  // different header families (six designs against four in each of the other nine —
  // Grunge's, Editorial's and Pop's rows are each measured over four fitted
  // cards, none a placeholder since each template's layout-4 pass). Pop's was
  // measured in its layout-1 sweep and re-measured in each later header
  // session, the last over its fitted card 4 (2026-10-07), unchanged. Lattice's is
  // measured over its fitted Hero alone (cards 2-4 are placeholders: `reach.mjs 5`
  // agreed with it at the 2026-11-20 sweep, so those seats are Lime's twins' rows).
  // Paperback's is the same shape: its rows began as Lattice's (session 0), section 1 set
  // `align`, `badgeText` and the title cap from the fitted Hero, and `reach.mjs 6`
  // (session 12) agreed with them except `cardLine`, which gained `Paperback: [2]`.
  // Headliner's is the same shape again: its rows began as Paperback's (session 0), section 1
  // re-measured them over the fitted Hero (`reach.mjs 7`) and left them unchanged. Backline's began as
  // Headliner's (session 0: layouts 2-4 are placeholders, so those seats are Lime's twins' rows; section 1
  // re-measures them over the fitted Hero with `reach.mjs 8`).
  // Backline's section 1 did (2026-11-24, 1,008 renders): the seal is not drawn, so `badgeMode` and
  // `badgeText` lose layout 1 (design 3 alone), and `cardLine` gained `Backline: [2]`, which Headliner's row
  // never took; every other row held. Cards 2-4 are placeholders, so those seats are Lime's twins'.
  header: [
    { k: 'image',     l: 'Background photo', type: 'image', aspect: [16, 9],
      hint: 'Fills the header behind the type.' },
    // Every layout reads it but Paperback's layout 2, whose frame draws no portrait (section 1; a template the object does not name reads
    // it). Backline's layout 1 draws it as the polaroid over the name (JP-176, 2026-11-27).
    // Nor does Paperback's layout 3 (its section 1: one photograph behind the name card).
    // Nor does Midcentury's layout 2 (its section 1: the arch is the one photograph), nor Headliner's (its section 1), nor Backline's (its section 1), nor Lattice's (its section 1).
    { k: 'avatar',    l: 'Artist photo',     type: 'image', aspect: [1, 1], in: { Paperback: [0, 3], Midcentury: [0, 2, 3], Headliner: [0, 2, 3], Backline: [0, 2, 3], Lattice: [0, 2, 3] },
      hint: 'The portrait card and the small round avatar.' },
    // Kicker and Location are the artist's role and home town, so they also
    // reach the bio, the booking calendar, the enquiry form and the events map
    // (F1, headerIdentity); `in`, and the note it prints, speak for the header.
    // Their hints name where else each prints, and that reach is measured
    // (JP-042: a sentinel in `&who=`, every design × width × surface): the
    // kicker in all four bios and the form's credit row (layouts 1 and 2); the
    // location in bio layouts 1–3, calendar layouts 1 and 4 — except Lime's,
    // Grunge's, Editorial's and Pop's calendar layout 1, a block of its own with no
    // polaroid stamp — and map layout 2's travel card (JP-096).
    // Change a reader, change the hint.
    // Lime's, Grunge's, Editorial's and Pop's layout 3 prints `cardLine` in
    // Retro's kicker seat (JP-061), so their row is [0, 3] (reach.mjs,
    // 2026-09-28; Pop's over its fitted card 3, 2026-10-06).
    // The panel still lists it there (`shared`, as every identity key is), with
    // "Not shown in this layout" while the bio prints the kicker, which the hint
    // answers, as at layout 2.
    { k: 'kicker',    l: 'Small heading', d: KICKER_SEED, shared: true,
      // Header-nav ticket (2026-11-11): layouts 1 and 4 no longer print the act type
      // above the name, so only Retro's layout-3 polaroid and layout 6 read it. The
      // rows of the designs that stopped have no cap either: `identityCap` reads
      // this entry without asking `in`, and a cap here would still tighten the
      // bio's hosted box.
      // Backline's layout 1 is the exception (JP-176, 2026-11-27): it prints both beside the polaroid. So are Headliner's,
      // beside its square avatar (JP-202, 2026-12-01), Lattice's, in the line over the name (JP-239, 2026-12-03), and
      // Paperback's, in the two pills over the name (JP-232, 2026-12-04). Paperback's 53, here and for Location, is one
      // pill on one line at 390 (limits.mjs header --themes=6 --designs=0, the name left out as a neighbour: the probe
      // counts its tall line box, which no glyph reaches, so it read 19 for Location at 768; the column is in flow).
      // The bio's line holds both to 18 on a page that carries it (IDENTITY_CHARS).
      // Lattice's 37, here and for Location, is one line of the text beside the square at 390 (limits.mjs header
      // --themes=5 --designs=0; 55 at 768, 107 at 1440). The two share the line and part where they don't both fit.
      // Midcentury's, in the line over the chips (section 1, 2026-12-11): 61 here and 55 for Location are two lines at 768, where the
      // frames' one line binds (`limits.mjs header --themes=9 --designs=0 --extra-lines=kicker,location`; the cells grow, so the
      // extra line is the call, *For the user (section 1)*). The town parts from the act type whole where they don't both fit.
      in: { Retro: [2, 5], Lattice: [0], Paperback: [0], Headliner: [0], Backline: [0], Midcentury: [0], '*': [] },
      chars: { Retro: [null, null, 17, null, null, 39], Lattice: [37], Paperback: [53], Headliner: [35], Backline: [31], Midcentury: [61] },
      hint: 'Your role.' },
    // The layout-3 portrait card's line under the name (JP-061): the card's
    // own copy, so the kicker is not seeded apart there and the bio's Current
    // role always prints what the Kicker field shows. Lime's, Grunge's,
    // Editorial's and Pop's card reads it; Retro's polaroid prints the kicker
    // in that seat. `'*': []` marks Retro, as FIELDS.media.cta does, because
    // only the `HeaderV2` block those four share reads it. Emptied, the card
    // is the name alone.
    { k: 'cardLine',  l: 'Line under your name', d: CARD_LINE_3,
      in: { Lime: [2], Grunge: [2], Editorial: [2], Pop: [2], Lattice: [2], Paperback: [2], Backline: [2], '*': [] },
      chars: { Lime: [null, null, 22], Grunge: [null, null, 23], Editorial: [null, null, 23], Pop: [null, null, 28], Lattice: [null, null, 23], Paperback: [null, null, 37], Backline: [null, null, 24] },
      hint: { '*': 'The line under your name on the portrait card. The bio’s Performing since is a separate '
          + 'field, so change both if you name a year here. Left empty, it is not drawn.',
        Paperback: 'The handwritten line over your name. The bio’s Performing since is a separate '
          + 'field, so change both if you name a year here. Left empty, it is not drawn.' } },
    // The artist's name, page-wide and required (NameInput) — special-cased.
    // Its cap is the header's own (the h1, the nav brand, the layout-3 card),
    // which may take one line more than the frame and shrink to 75% of the
    // seed's size; every other section that prints the name clamps its own
    // copy (IDENTITY_CHARS, sealCap) rather than tightening this one
    // (plans/char-limits.md, session 1, user calls, 2026-10-13).
    { k: 'title',     l: 'Title',
      // The name is FITTED (plans/header-fit.md, 2026-11-18): it sets smaller, to half
      // its size, so the cap is what the floor and the name's other seats hold, read
      // with `limits.mjs header --keys=title --sweep`: 80 where only the title prints it.
      // Retro's layout 3 holds 14 (the polaroid's nowrap caption clips), layout 5 56 and
      // layout 6 39 (the 390 card).
      //
      // Paperback's layout 1 holds 14 (`limits.mjs header --themes=6 --designs=0 --keys=title --sweep`, re-read with the
      // pills over the name, 2026-12-04: 60 at 1440, 143 at 390, 14 at 768 where a second line climbs into the vinyl sticker and the photo card); its
      // other three layouts are placeholders and keep Pop's 80, which --check holds.
      //
      // Headliner's layout 1 holds 33 (`limits.mjs header --themes=7 --designs=0 --keys=title --sweep`: open to 80 at 1440 and
      // 768, 33 at 390, where a name that long sets down to the half-size floor and a fifth line climbs into the ring); the
      // others are placeholders and keep Pop's 80.
      //
      // Backline's layout 1 holds 67 (`limits.mjs header --themes=8 --designs=0 --keys=title --sweep`: 67 at 1440, where a
      // longer name sets down past the half-size floor; 80, open, at 768 and 390: the name wraps and grows upward, and the
      // chip row stays under it). The three placeholders keep Pop's 80.
      //
      // Midcentury's layout 1 holds 64 (`limits.mjs header --themes=9 --designs=0`: 64 at 1440, where a longer name sets down past the
      // half-size floor in its fixed cell; 67 at 768). The placeholders keep 80.
      // Its layout 2 holds 80 (`--designs=1 --keys=title --sweep`, open at all three widths): the name wraps in its column and the row grows.
      chars: { Retro: [80, 80, 14, 80, 56, 39], Lime: 80, Grunge: 80, Editorial: 80, Pop: 80, Lattice: 80, Paperback: [14, 80, 80, 80], Headliner: [33, 80, 80, 80], Backline: [67, 80, 80, 80], Midcentury: [64, 80, 80, 80] } },
    // Headliner's layout-1 tagline (JP-199, 2026-12-01): the Fraunces line at the head of the hero, at every width.
    // Emptied, it is not drawn.
    // Caps (limits.mjs header --themes=7 --designs=0, 2026-12-01): 56 is one line over the frame's 2 / 3 / 3 (`--extra-lines=tagline`;
    // with none over, 39, under the seed). The small line is a block field the probe does not bound by lines: 139 is the most three
    // lines of its 360 box held over three prose samples. The act type and town hold one line each to 35 (390 binds).
    { k: 'tagline',   l: 'Tagline', d: TAGLINE_HEADLINER, in: { Headliner: [0], '*': [] }, chars: 56,
      hint: 'The large line at the top of the header. Left empty, it is not drawn.' },
    // The pill over the name on Paperback's layout-2 name card (section 1, 208:63555): the header-nav ticket deleted the field the other
    // templates' layout 2 printed it from (2026-11-11), and it returns for Paperback's alone (call 2 A). The `●` is the markup's.
    // Paperback's layout-2 name card (section 1, 208:63558): the cyan pill over the name. 55 is one line at 390 (`limits.mjs header
    // --themes=6 --designs=1`; 73 at 1440, 122 at 768).
    // Midcentury's layout 2 prints it as a plain rust line led by a disc (plans/midcentury/layout-2.md section 1, 208:22901): 54 is
    // two lines beside the arch at 390, where one holds 28 (`limits.mjs header --themes=9 --designs=1 --extra-lines=availability`:
    // 86 / 100 / 54; one line 46 / 51 / 28). The column is centred on the row's height, so the second line moves nothing else.
    // Headliner's layout 2 prints it as a maroon Anton line led by a disc, with ` — ` and the Location after it (plans/headliner/layout-2.md
    // section 1, 208:11495). Its row of caps (`limits.mjs header --themes=7 --designs=1 --upright
    // --extra-lines=availability,location,faceTitle,heroCta`, 2026-12-18; 390 binds each): availability 41, Location 34 and `faceTitle` 39 are
    // two lines at 390; `heroCta` 53 is one (two hold 104). The subtitle's 160, `faceBody`'s and `placeBody`'s 150 are block fields the probe leaves
    // open: Midcentury's numbers, a judgement call.
    { k: 'availability', l: 'Availability pill', d: HERO2_PAPERBACK.availability, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      chars: { Paperback: 55, Midcentury: 54, Headliner: 41, Backline: 48, Lattice: 48 },
      hint: { '*': 'The small pill over your name. Left empty, it is not drawn.', Midcentury: 'The small line over your name. Left empty, it is not drawn.',
        Backline: 'The small line over your name. Left empty, it is not drawn.',
        Headliner: 'The small line over your name, with your Location after it. Left empty, the line prints your Location alone.',
        Lattice: 'The small line over your name, with your Location after it. Left empty, the line prints your Location alone.' } },
    // Header-nav ticket (2026-11-11): layout 2 no longer prints the description
    // under the name, so only Retro's layout 5 reads it, and Headliner's layout 1 as
    // the small line under its tagline, which its frames draw at desktop alone (JP-199),
    // and Paperback's layout 2 under the name on its card (section 1; seeded with the frame's line, `defSeed`).
    { k: 'subtitle',  l: 'Subtitle',         type: 'area', def: 'heroSub',
      // …and Midcentury's layout 2 under the name (its section 1, the same line).
      in: { Retro: [4], Headliner: [0, 1], Paperback: [1], Midcentury: [1], Backline: [1], Lattice: [1], '*': [] },
      // Paperback's 95 is where the 768 name card grows past its row (364 / 95 / 97 at 1440 / 768 / 390; a block field, so limits.mjs
      // skips its line test and the cap is the frame's height held, measured by the root's height under prose).
      // Midcentury's 160 is a judgement call: its copy column is centred on a row far taller than the seed's copy, so the frame's
      // height holds past 300 characters at every width (measured by the root's height under prose); 160 is about four lines at 1440
      // and eight at 390, which still reads as a line under the name and clears the desktop dot grid.
      chars: { Retro: [null, null, null, null, 104], Headliner: [139, 160], Paperback: [null, 95], Midcentury: [null, 160], Backline: [null, 160], Lattice: [null, 160] },
      hint: { Headliner: 'The small line under layout 1’s tagline, on desktop only, and under your name in layout 2. Left empty, it is not drawn.',
        Paperback: 'The line under your name. Left empty, it is not drawn.', Midcentury: 'The line under your name. Left empty, it is not drawn.',
        Backline: 'The line under your name. Left empty, it is not drawn.', Lattice: 'The line under your name. Left empty, it is not drawn.' } },
    { k: 'location',  l: 'Location',         d: 'Manchester, UK', shared: true,
      // Header-nav ticket (2026-11-11): no header layout but Retro's 6 prints it
      // any more (layouts 1–4 lost the line, layout 2 its place card and rail).
      // Backline's and Headliner's layout 1 print it under the act type (JP-176, JP-202), Lattice's ahead of it (JP-239),
      // Paperback's in the dark pill beside it (JP-232).
      // Paperback's layout 2 titles its cyan card with it (section 1).
      // Midcentury's layout 2 titles its pale-blue card with it (its section 1).
      in: { Retro: [5], Lattice: [0, 1], Paperback: [0, 1], Headliner: [0, 1], Backline: [0, 1], Midcentury: [0, 1], '*': [] },
      // Paperback's layout-2 30 is two lines on the card at 1440 and 768 and three at 390, where the seed already wraps (`limits.mjs header
      // --themes=6 --designs=1 --extra-lines=location`: 35 / 47 / 30); one line would hold 19, the seed's own card title length.
      chars: { Retro: [null, null, null, null, null, 42], Lattice: [37, 31], Paperback: [53, 30], Headliner: [35, 34], Backline: [31, 34], Midcentury: [55, 24] },
      // Midcentury's layout-2 24 is three lines on the 390 card, where the seed takes two (`limits.mjs header --themes=9 --designs=1
      // --extra-lines=location`: 41 / 39 / 24; the frame's own line count holds 22 / 20 / 18). The card's copy is bottom-anchored
      // in a card far taller than it, so the extra line lifts the title and moves nothing else.
      hint: { '*': 'Where you are based.', Headliner: 'Where you are based. Layout 2’s header prints it over your name and again at its foot.', Midcentury: 'Where you are based. Layout 2’s header titles its blue card with it.', Backline: 'Where you are based. Layout 2’s header titles its second note with it; the calendar’s ticket prints the part before the first comma.',
        Lattice: 'Where you are based. Layout 1’s bio foot prints the part before the first comma; layout 2’s header prints it over your name and again at its foot.',
        Paperback: 'Where you are based. Layout 2’s header titles its blue card with it; layout 1’s bio prints the part before the first comma.' } },
    { k: 'cta1',      l: 'Main button',   d: 'Book Now', chars: { Editorial: [16, 16, 10, 16], '*': 16 } },
    // Layout 2's pill under the subtitle (JP-037). Its frame words it apart
    // from the nav's Book Now, so it is a field of its own. Emptied, no pill.
    { k: 'heroCta',   l: 'Button under subtitle',      d: HERO_CTA,
      in: { Retro: [1], Lime: [1], Grunge: [1], Editorial: [1], Pop: [1], Lattice: [1], Paperback: [1], Headliner: [1], Backline: [1], Midcentury: [1] },
      // Paperback's 42 is its own tree's (section 1): the pink pill holds one line at 390 (60 / 100 / 42), where the placeholder's was 25.
      // Lattice's 53 is two lines at 390 (73 measured, which prose with long words takes to a third).
      // Midcentury's 39 is two lines in the 390 button, where one holds the seed's 20 exactly (`--extra-lines=heroCta`: 82 / 87 / 39;
      // one line 42 / 47 / 20). The button wraps instead of leaving its column.
      chars: { Retro: [null, 34], Lime: [null, 35], Grunge: [null, 40], Editorial: [null, 21], Pop: [null, 25], Lattice: [null, 53], Paperback: [null, 42], Midcentury: [null, 39], Headliner: [null, 53], Backline: [null, 40] },
      hint: 'The button under your name. Left empty, it is not drawn.' },
    // Backline's layout-2 stamp beside that button (section 1 of plans/backline/layout-2.md, 208:50661): a key of its own, user call, 2026-12-22.
    { k: 'openStamp', l: 'Stamp beside the button', d: HERO2_BACKLINE.openStamp, in: { Backline: [1], '*': [] }, chars: 24,
      hint: 'The turned stamp beside the button under your name. Left empty, it is not drawn.' },
    // The rest of layout 2's copy (JP-059, reversing Lime's fit, which kept
    // them literals): the pill over the name and the two cards under the
    // photograph, the place card titled by Location. Each is seeded with the
    // frame's text and drops when emptied; a card keeps its tile. The face
    // card's "Performing since 2021" is the artist's copy — the bio's own
    // Performing since is another field, which the hint says.
    // Paperback's layout-2 script line over the caption title (section 1, 208:63600): `hello!` in pink Caveat. Its own key, not layout
    // 1's `bookingNote`, since `c` keeps a layout's copy when the layout changes.
    // Paperback's layout-2 face card (208:63549): the Caveat `hello!`. 13 is one line at 390 (19 / 25 / 13).
    { k: 'faceNote',  l: 'Script note',  d: HERO2_PAPERBACK.faceNote, in: { Paperback: [1], '*': [] }, chars: 13,
      hint: 'The handwritten line over the caption title. Left empty, it is not drawn.' },
    { k: 'faceTitle', l: 'Portrait caption title',  d: FACE_TITLE,
      in: { Retro: [1], Lime: [1], Grunge: [1], Editorial: [1], Pop: [1], Lattice: [1], Paperback: [1], Headliner: [1], Backline: [1], Midcentury: [1] },
      // Lattice's 31 likewise (87 / 39 / 31: three lines of the strip's 390 cell, one past the seed's two).
      // Midcentury's 24 is the Location's measure, the same title on the other card (`--extra-lines=faceTitle`: 41 / 39 / 24).
      chars: { Retro: [null, 19], Lime: [null, 20], Grunge: [null, 23], Editorial: [null, 19], Pop: [null, 20], Lattice: [null, 31], Paperback: [null, 19], Headliner: [null, 39], Midcentury: [null, 24], Backline: [null, 34] },
      hint: { '*': 'The card beside your portrait, under the photograph. Left empty, it is not drawn.', Headliner: 'The first title at the header’s foot. Left empty, it is not drawn.', Lattice: 'The first title at the header’s foot. Left empty, it is not drawn.',
        Backline: 'The title of the first note under the photograph. Left empty, it is not drawn.' } },
    { k: 'faceBody',  l: 'Portrait caption text',   type: 'area', d: FACE_BODY,
      // Paperback's 108 is where its 390 face card grows past its row (347 / 292 / 108; a block field, measured as the subtitle).
      in: { Retro: [1], Lime: [1], Grunge: [1], Editorial: [1], Pop: [1], Lattice: [1], Paperback: [1], Headliner: [1], Backline: [1], Midcentury: [1] },
      // Midcentury's 150 (and its `placeBody`'s) is under where the 390 card grows past its row with a two-line title (195 with the
      // seed's; open at 1440 and 768; block fields, measured as the subtitle).
      chars: { Paperback: [null, 108], Midcentury: [null, 150], Headliner: [null, 150], Backline: [null, 150], '*': [null, 180] },
      hint: 'The line under the portrait caption title. The bio’s Performing since is a separate field, '
          + 'so change both if you name a year here. Left empty, it is not drawn.' },
    // Paperback's layout-2 place card (section 1, 208:63618): the line under Location. The header-nav ticket deleted it (2026-11-11);
    // it returns for Paperback's alone (call 2 A). Its `120 mi` is the artist's copy: it does not follow the events map's radius.
    // 153 is where its 390 card grows past its row (364 / 364 / 153; limits.mjs's own tests hold to 277 at 390).
    // Midcentury's layout 2 prints the same line on its pale-blue card (its section 1, 208:22922), capped as its `faceBody`.
    { k: 'placeBody', l: 'Place card text', type: 'area', d: HERO2_PAPERBACK.placeBody, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      chars: { Paperback: 153, Midcentury: 150, Headliner: 150, Backline: 150, Lattice: 150 },
      hint: { '*': 'The line under your location on the blue card. It does not follow the events map, so change both if you name a distance. Left empty, it is not drawn.',
        Backline: 'The line under your location in the second note. It does not follow the events map, so change both if you name a distance. Left empty, it is not drawn.',
        Headliner: 'The line under your location at the header’s foot. It does not follow the events map, so change both if you name a distance. Left empty, it is not drawn.',
        Lattice: 'The line under your location at the header’s foot. It does not follow the events map, so change both if you name a distance. Left empty, it is not drawn.' } },
    // Named `cta2` on the bio's own content too, which FIELDS.bio.cta2 edits
    // (JP-082): bio layout 4's Listen prints that, not this (JP-059's census).
    // `in` speaks for the header.
    // Every template draws it beside Book Now in the desktop bar of layouts 2 and 3, and Retro in layout 5 at every width.
    // Emptied, the bar draws no link.
    { k: 'cta2',      l: 'Secondary button', d: 'Listen',
      // Paperback's layout-2 bar draws no Listen (section 1), nor does Midcentury's (its section 1), nor Headliner's (its section 1), nor Backline's (its section 1).
      in: { Retro: [1, 2, 4], Paperback: [2], Midcentury: [2], Headliner: [2], Backline: [2], Lattice: [2], '*': [1, 2] }, chars: 14,
      hint: {
        Retro: 'The link to your music: beside Book Now on a desktop at layouts 2 and 3, and in the top bar of layout 5.',
        Paperback: 'The black button beside Book now under your name; it leads to your music. Left empty, it is not drawn.',
        '*': 'The link to your music beside Book Now in the top bar, on a desktop. Left empty, it is not drawn.',
      } },
    // The chips are the header's the way Kicker and Location are (JP-037,
    // headerIdentity): the bio prints the same list and honours the same
    // Show / Hide. An emptied list hides the row, as Hide does. The bio's
    // reach is measured (scripts/reach.mjs): layouts 2 and 4, and Lime's,
    // Grunge's, Editorial's and Pop's 3.
    // Its cap is per chip (`chars`) and chips (`count`), the bio's besides
    // (IDENTITY_CHARS), each chip a sized seat held to twice the longest seed.
    { k: 'tags',      l: 'Tags',             type: 'area', d: TAG_LABELS, shared: true, list: ',',
      in: { Retro: [0, 2, 3, 4, 5], Lime: [0, 2, 3], Grunge: [0, 2, 3], Editorial: [0, 2, 3], Pop: [0, 2, 3], Lattice: [0, 2, 3], Paperback: [0, 2, 3], Headliner: [0, 2, 3], Backline: [0, 2, 3], Midcentury: [0, 2, 3] },
      chars: { Retro: [22, null, 22, 22, 15, 22], '*': [22, null, 22, 22] },
      // Paperback layout 1: 7 (was the shared 8). An eighth chip at 768 runs into the script note `Booking 2026` right of the name (JP-214, session 3).
      count: { Retro: [8, null, 7, 7, 6, 6], Pop: [6, null, 6, 6], Lattice: [6, null, 6, 6], Paperback: [7, null, 6, 6], '*': [8, null, 6, 6] },
      rows: { placeholder: 'Tag', add: 'Add tag' },
      hint: 'Your genre chips. One per row; a comma starts a new row.' },
    { k: 'showTags',  l: 'Tags',        type: 'select', d: 'show', opts: SHOW_HIDE_TAGS, shared: true,
      in: { Retro: [0, 2, 3, 4, 5], Lime: [0, 2, 3], Grunge: [0, 2, 3], Editorial: [0, 2, 3], Pop: [0, 2, 3], Lattice: [0, 2, 3], Paperback: [0, 2, 3], Headliner: [0, 2, 3], Backline: [0, 2, 3], Midcentury: [0, 2, 3] },
      hint: 'Show or hide the tag chips wherever they are printed.' },
    // Backline's layout-1 next-stop line (NEXT_STOP_BACKLINE). Emptied, neither it nor its pin is drawn. Its cap, and the kicker's
    // and location's 31 beside the polaroid: `limits.mjs header --themes=8 --designs=0 --upright --extra-lines=releaseTitle`
    // (2026-11-27; 390 binds all three, each held to the frame's one line).
    { k: 'nextStop',       l: 'Next stop', d: NEXT_STOP_BACKLINE, in: { Backline: [0], '*': [] }, chars: 45,
      hint: 'The line under the menu button, such as your next gig. It does not follow the events map. Left empty, it is not drawn.' },
    // Backline's layout-1 release ticket (RELEASE_BACKLINE). Emptied, a line is not drawn; hidden, or with all
    // six emptied, there is no ticket. Caps: `limits.mjs header --themes=8 --designs=0 --upright
    // --extra-lines=releaseTitle` (2026-11-27; 390 binds all but the number; the title may take one more line,
    // and the card grows with it). The format is held to 8 under the probe's 11, where `CASSETTE LP` reaches the stub's edge.
    { k: 'showRelease',    l: 'Release ticket', type: 'select', d: 'show', opts: SHOW_HIDE_TICKET, in: { Backline: [0], '*': [] },
      hint: 'The ticket over the photograph, announcing a release. Hide it if you have nothing to announce.' },
    { k: 'releaseKicker',  l: 'Ticket top line', d: RELEASE_BACKLINE.releaseKicker, in: { Backline: [0], '*': [] }, chars: 26 },
    { k: 'releaseTitle',   l: 'Release title', d: RELEASE_BACKLINE.releaseTitle, in: { Backline: [0], '*': [] }, chars: 25 },
    { k: 'releaseEdition', l: 'Release title, second line', d: RELEASE_BACKLINE.releaseEdition, in: { Backline: [0], '*': [] }, chars: 11 },
    { k: 'releaseFoot',    l: 'Ticket bottom line', d: RELEASE_BACKLINE.releaseFoot, in: { Backline: [0], '*': [] }, chars: 26 },
    { k: 'releaseFormat',  l: 'Ticket format', d: RELEASE_BACKLINE.releaseFormat, in: { Backline: [0], '*': [] }, chars: 8,
      hint: 'LP, EP, Single and so on.' },
    { k: 'releaseNo',      l: 'Ticket number', d: RELEASE_BACKLINE.releaseNo, in: { Backline: [0], '*': [] }, chars: 19 },
    // Three states (header-nav ticket, 2026-11-11): the seal is visible and
    // turning (today's), visible and still, or hidden. `badgeMode` replaces the
    // old `showBadge` Show / Hide on the header (the footer keeps its own), and
    // `legacyContent` carries a stored `showBadge: 'hide'` over. Lime's and
    // Editorial's layout-1 artwork (a reticle, a star) has no ring to turn, so
    // EditPanel offers those two Show / Hide alone (`badgeOptsFor`).
    { k: 'badgeMode', l: 'Corner badge',     type: 'select', d: 'rotating', opts: BADGE_MODES,
      in: { Retro: [0, 1, 3, 4, 5], Lime: [0, 3], Grunge: [0, 3], Editorial: [0, 3], Pop: [0, 3], Lattice: [0, 3], Paperback: [0, 1, 2, 3], Headliner: [0, 3], Backline: [3], Midcentury: [0, 3] } },
    // The seal's ring sets it twice round a circle, so its cap is the ring's
    // fit (scripts/limits.mjs's ring test). Left empty, the ring prints the
    // artist's name, clamped to the same fit (sealCap).
    { k: 'badgeText', l: 'Corner badge text',                    // defaults to the artist's name — special-cased
      in: { Retro: [0, 1, 3, 4, 5], Lime: [3], Grunge: [0, 3], Editorial: [3], Pop: [0, 3], Lattice: [3], Paperback: [0, 1, 2, 3], Headliner: [0, 3], Backline: [3], Midcentury: [0, 3] },
      // Paperback's layout-1 ring is seeded with the frame's words, not the name (JP-213), and is drawn at tablet width alone (the
      // frame's 1440 vinyl is a plain disc and its 390 frame draws none), so the hint says so (`railLabel`'s precedent, JP-098).
      // `stamp: 'fit'`: where the ring's svg states a `data-fit` (that ring), limits.mjs takes the fit test alone, as for a stamp.
      stamp: 'fit',
      hint: { Paperback: 'Layout 1: the words round the vinyl, in capitals, shown at tablet width (the desktop vinyl is a plain disc and the phone draws none). '
          + 'Layout 2: the words round the seal on the photograph, “Most booked” until you type your own, in capitals, on a desktop only: set twice while they are short enough, else once round. '
          + 'Layout 3: the words round the pink seal, “New mix • every month” until you type your own, set the same way. Left empty, the ring is bare.',
        Headliner: 'Layout 1 sets this number in the hero’s ring: “26” until you type your own, three characters at most. '
          + 'Layout 4’s badge prints your name until then.',
        Midcentury: 'Layout 1 sets this in the booking card, between its two lines: “2026” until you type your own. '
          + 'Layout 4’s badge prints your name until then.' },
      chars: { Retro: 19, Lime: [null, null, null, 13], Grunge: [14, null, null, 14], Editorial: [null, null, null, 10],
        // Paperback's layout-2 30: the seal's ring on the photograph (desktop alone) holds 30 once round its arc (`fit`, 264.5 > 260.8
        // at 31); up to 11 it is laid twice, as the frame's `MOST BOOKED`. Layout 3's 28: the pink seal's ring, at every width (381.8 > 372 at 29;
        // `limits.mjs header --themes=6 --designs=2`, 2026-12-28, which reads the script line over the name, `cardLine`, at 37 on one line at 390).
        Pop: [12, null, null, 10], Lattice: [null, null, null, 13], Paperback: [30, 30, 28, 10],
        // Headliner layout 1 prints the ringed numeral (the frame's "26" until typed over, JP-212) inside a
        // 96 / 96 / 56 px hole: three characters, the third setting the numeral at 0.72 (three capital Ws are 72 px in the
        // 56 hole at full size at 390; the probe's three-letter sentinel needs the third seat too).
        Headliner: [3, null, null, 14],
        // Midcentury layout 1 sets the year in the booking card (call 8), in an svg whose `data-fit` is the card's measure: four, a
        // year (the seed fills the 768 card exactly; `limits.mjs` passes five of its prose sample, narrower than digits).
        Midcentury: [4, null, null, 13] } },
    // Midcentury's layout-1 booking card, the lines over and under the year (call 8, CARD_MIDCENTURY): uncased, not drawn when
    // emptied, read at layout 1 alone. Caps (limits.mjs header --themes=9 --designs=0 --extra-lines=cardKicker,cardFoot): 17 and 23 are
    // two lines of the 768 card (the seed's foot already takes two there), each one line at 390.
    { k: 'cardKicker', l: 'Booking card, top line', d: CARD_MIDCENTURY.cardKicker, in: { Midcentury: [0], '*': [] }, chars: 17,
      hint: 'The line over the year in the dark booking card. Left empty, it is not drawn.' },
    { k: 'cardFoot',   l: 'Booking card, bottom line', d: CARD_MIDCENTURY.cardFoot, in: { Midcentury: [0], '*': [] }, chars: 23,
      hint: 'The line under the year in the dark booking card. Left empty, it is not drawn.' },
    // Paperback's layout-1 script note beside the photo card (JP-214, BOOKING_NOTE_PAPERBACK), drawn at 1440 and 768 alone: uncased, not drawn
    // when emptied. A phone frame has none, so the hint says so.
    // Measured (limits.mjs header --themes=6 --designs=0, JP-214): 15 on one line at 1440 and 768; a second line would take 30. The ring's
    // `badgeText` above is 30 at tablet (`--widths=tablet`, the fit test against the arc: the seed's 30 just fit).
    { k: 'bookingNote', l: 'Script note', d: BOOKING_NOTE_PAPERBACK, in: { Paperback: [0], '*': [] }, chars: 15,
      hint: 'The handwritten note beside the photo card. Shown at tablet and desktop width; the phone draws none. Left empty, it is not drawn.' },
    // Paperback's layout-1 small line beside the name in the bar (JP-230): a field of its own, not the act type. Uncased in
    // `c` (the capitals are CSS), not drawn when emptied. It breaks between words, so it stands in two lines at most.
    { k: 'brandTag',  l: 'Small line beside your name', d: BRAND_TAG_PAPERBACK, in: { Paperback: [0], '*': [] }, chars: 14,
      hint: 'The small stacked words beside your name in the top bar. On a phone a long name drops them. Left empty, they are not drawn.' },
    { k: 'navMode',   l: 'Menu style', type: 'select', d: 'sections', opts: [
      { v: 'sections', l: 'Follow my sections' },
      { v: 'minimal',  l: 'Minimal (Music · Gigs · About)' },
    ],
      hint: 'The links in the top bar on a desktop; layouts 2 and 3 start on Minimal. The menu button’s list shows every section '
        + 'until you choose a style here.' },
    { k: 'align',     l: 'Page alignment',        type: 'select', d: 'left', in: { Retro: [0], Lime: [0], Grunge: [0], Editorial: [0], Pop: [0], Lattice: [0], Paperback: [], Headliner: [], Backline: [], Midcentury: [] }, opts: [
      { v: 'left',   l: 'Left' },
      { v: 'centre', l: 'Centre' },
    ] },
  ],
  bio: [
    { k: 'image',     l: 'Photo', type: 'image', aspect: [4, 5], hint: "Fills the bio's portrait card." },
    // Backline's layout-1 section eyebrow (JP-196, EYEBROWS). No `d`: the seed is composed from the name (`KM bio`), in sectionVm and fieldSeed.
    // 19 (limits.mjs bio --themes=8 --designs=0 --extra-lines=eyebrow, 2026-11-30): 390 binds, on two lines short of the `001` chip's
    // seat (11 would hold one). The row is out of flow there, so the second line moves nothing.
    // Headliner's layout 1 draws it too, after an orange dash (JP-203). 28 (--themes=7 --designs=0, 2026-12-01): 1440 binds,
    // one line in the 244 left of the vertical heading.
    // Paperback's layout-1 script over the heading (JP-233): the frame's `KM bio`, composed from the initials (`bioEyebrowOf`, in sectionVm and fieldSeed).
    // Uncased, not drawn when emptied. Measured (limits.mjs bio --themes=6 --designs=0, JP-233): 14 at 1440, where the line meets the `that's me!` note past it (45 / 41 at 768 / 390).
    // Lattice's layout-1 `KM bio` over the heading (JP-241), the same composed seed, and no part of the numbered line below it.
    // 39 (limits.mjs bio --themes=5 --designs=0, 2026-12-03): 390 binds, where it is one line (1440 55, 768 89).
    // Midcentury's layout-1 `■ KM bio` at the head of the card's first cell (section 2, EYEBROWS). 18 (limits.mjs bio --themes=9
    // --designs=0, 2026-12-12): 768 binds, one line in its 183 column (1440 40, 390 32).
    // Midcentury's layout 2 (section 2 of plans/midcentury/layout-2.md) draws it too, `■ Three kinds of night` over the heading
    // (BIO2_MIDCENTURY, `copy2`). 55 (limits.mjs bio --themes=9 --designs=1, 2026-12-17): one line at 390 (1440 127, 768 107).
    // Headliner's layout 2 (section 2 of plans/headliner/layout-2.md) draws it too, in orange over the heading, with no dash (BIO2_HEADLINER).
    // 49 (limits.mjs bio --themes=7 --designs=1, 2026-12-19; 1440 50, 768 49, 390 52): past it the probe reads an overlap with the heading's
    // text box, whose Anton line box stands over its ink; the ink itself is clear, so the cap is a safe one, not the widest.
    // Backline's layout 2 (section 2 of plans/backline/layout-2.md) draws it too, `03 ········ Three kinds of night` in mustard over the heading, the
    // number counting the tickets (BIO2_BACKLINE). 56 (limits.mjs bio --themes=8 --designs=1, 2026-12-22): one line at 390 (1440 104, 768 115).
    // Lattice's layout 2 (section 2 of plans/lattice/layout-2.md) draws it too, in dark orange over the heading, with no number (BIO2_LATTICE). 48 (limits.mjs
    // bio --themes=5 --designs=1, 2026-12-23): one line at 390 (1440 72, 768 78); past 34 the crosshair beside it goes at 1440 (`lattice2BioCross`).
    { k: 'eyebrow',   l: 'Section label', in: { Backline: [0, 1], Headliner: [0, 1], Lattice: [0, 1], Paperback: [0, 2], Midcentury: [0, 1], '*': [] },
      chars: { Backline: [19, 56], Headliner: [28, 49], Lattice: [39, 48], Paperback: [14, null, 45], Midcentury: [18, 55] },
      hint: { '*': 'The words beside the section number (your initials and “bio” until you type your own). The number follows the '
          + 'section’s place on the page. Left empty, neither is drawn.',
        Backline: 'The words beside the number (on layout 1, your initials and “bio” until you type your own). The number is the section’s '
          + 'place on the page on layout 1, and how many tickets are under the heading on layout 2. Left empty, neither is drawn.',
        Headliner: 'The small words after the orange dash on layout 1 (your initials and “bio” until you type your own), and the orange '
          + 'words over the heading on layout 2. Left empty, they are not drawn, nor is the dash.',
        Lattice: 'The small words over the heading (on layout 1, your initials and “bio” until you type your own, with the last word on '
          + 'a line of its own on desktop and tablet). Left empty, they are not drawn.',
        Paperback: 'The handwritten line over the heading. Seeded with your initials and “bio”. Left empty, it is not drawn.',
        Midcentury: 'The small words after the square, over the heading. Left empty, the square and the words are not drawn.' } },
    // Caps: plans/char-limits.md, session 2. Where 1440 stacks the heading a
    // word a line (Lime's, Editorial's and Pop's layout 1, Pop's layout 4), the
    // head is fitted to its widest word (session 12) and may shrink to 75% of
    // the seed's size, the name's floor; 768 and 390 bind there (notes/bio.md).
    // Paperback's layout 2 prints it too, over the three cards (section 2): seeded `One DJ, three kinds of night.` there (BIO2_PAPERBACK, `copy2`).
    // Midcentury's layout 2 prints it too, over the three cells (section 2): seeded `One DJ. Three rooms.` there (BIO2_MIDCENTURY).
    { k: 'heading',   l: 'Heading', d: 'Reads the room.', in: { Paperback: [0, 1, 2, 3], Headliner: [0, 1, 2, 3], Backline: [0, 1, 2, 3], Midcentury: [0, 1, 2, 3], Lattice: [0, 1, 2, 3], '*': [0, 2, 3] },
      chars: { Retro: [20, null, 19, 23], Lime: [19, null, 18, 21], Grunge: [21, null, 20, 18],
        Editorial: [15, null, 15, 17], Pop: [17, null, 17, 19],
        // Lattice layout 1 measured 2026-11-19 (scripts/limits.mjs bio --themes=5 --designs=0); 3 and 4 are Pop's until their passes.
        // Layout 2 (section 2 of plans/lattice/layout-2.md; limits.mjs bio --themes=5 --designs=1 --extra-lines=heading:2,kinds.sub, 2026-12-23): 24, three
        // lines at 390 where the frame's `One DJ.` is one (user call); two lines hold 30 at 1440 and 32 at 768.
        Lattice: [21, 24, 17, 19],
        // Paperback layout 1 measured 2026-11-20 (limits.mjs bio --themes=6 --designs=0): the head is one line at 768 and 390
        // in the frame, so 390 binds at the seed's own 15 (the probe's floor); 3 and 4 are Pop's until their passes.
        // Paperback's layout 2 (section 2): the seed's 29, though 390 measured 22 (its 273.74 box holds two lines of about 13; 1440 30, 768 32).
        // Its layout 3 (section 2 of plans/paperback/layout-3.md; limits.mjs --themes=6 --designs=2 --upright): 20, one line at 390 (1440 41, its column 27, 768 30).
        Paperback: [15, 29, 20, 19],
        // Headliner layout 1 measured 2026-11-23 (limits.mjs bio --themes=7 --designs=0: 17 at 1440, 19 at 768 and 390; the statement is
        // two lines in a 5em measure and a third reaches into the portrait); 3 and 4 are Grunge's until their passes.
        // Layout 2 (section 2 of plans/headliner/layout-2.md; limits.mjs bio --themes=7 --designs=1 --extra-lines=heading:2,kinds.sub): 23, three
        // lines at 390 where the frame's `One DJ.` is one (user call, 2026-12-18); 1440 28, 768 44. The frame's own one line holds 9.
        Headliner: [17, 23, 20, 18],
        // Backline layout 1 measured 2026-11-24 (limits.mjs bio --themes=8 --designs=0: 17 at all three widths, where an eighteenth character
        // sets a third line in the turned statement's 4.6em measure); 3 and 4 are Pop's, written out, until their passes.
        // Layout 2 (section 2 of plans/backline/layout-2.md; limits.mjs bio --themes=8 --designs=1 --upright --extra-lines=heading,kinds.sub): 46, one
        // line past the frame's at every width, so three at 390 and two above (user call, 2026-12-22; 1440 54, 768 60).
        Backline: [17, 46, 17, 19],
        // Midcentury layout 1 measured in section 2 (limits.mjs bio --themes=9 --designs=0, 2026-12-12): 21 at 1440 and 390, 14 at 768,
        // where a wide seven-letter word reaches the 75 % floor in the 183 column; held at the seed's own 15 (the probe's floor, as
        // Paperback's). 3 and 4 keep Headliner's, which they read until now.
        // Layout 2 (section 2 of plans/midcentury/layout-2.md; limits.mjs bio --themes=9 --designs=1 --extra-lines=heading,kinds.sub): 30,
        // one line past the frame's at 390, where it is three (1440 48, 768 40, each two lines); the frame's own lines hold the seed's 20
        // exactly. The head cell's height is a minimum, so the extra line grows the cell and moves nothing else.
        Midcentury: [15, 30, 20, 18] } },
    // Layout 2's pill over the paragraph (JP-059), seeded with the frame's
    // copy and cased as a label; emptied, it is not drawn.
    // Paperback's layout 2 draws none of the placeholder's card (section 2, section call: the frame prints no prose, pill or foot row).
    // Nor does Midcentury's layout 2 (section 2: a photograph, a head and three cells): its `tag`, `para1`, `credit` and `cta` rows are off there.
    { k: 'tag',       l: 'Highlight tag', d: BIO_TAG, in: { Paperback: [], Headliner: [], Backline: [], Midcentury: [], Lattice: [], '*': [1] }, chars: [null, 18],
      hint: 'The small pill over the first paragraph. Left empty, it is not drawn.' },
    // Read at every layout but Paperback's layout 2, whose bio is a heading, three cards and a pill (section 2). An `in` object that does not
    // name a template reads the field, so every other template still reads it at all four.
    { k: 'para1',     l: 'Paragraph 1', type: 'area', def: 'bioP1', in: { Paperback: [0, 3], Headliner: [0, 2, 3], Backline: [0, 2, 3], Midcentury: [0, 2, 3], Lattice: [0, 2, 3] }, chars: 390,
      // Nor at Paperback's layout 3, whose frame prints no prose (plans/paperback/layout-3.md, section 2; user call, 2026-12-28).
      hint: { Paperback: 'Drawn on layouts 1 and 4. It stays saved for them while the bio is on another layout.' } },
    // Headliner's layout 1 prints it too, as the paragraph under `About` (the lead above the rule is `para1`).
    { k: 'para2',     l: 'Paragraph 2', type: 'area', def: 'bioP2', in: { Paperback: [3], Headliner: [0, 2, 3], Backline: [0, 2, 3], '*': [2, 3] },
      chars: { Headliner: [340, null, 340, 340], Backline: [340, null, 340, 340], '*': [null, null, 340, 340] } },
    // Layout 2's foot row (JP-037): the frame's two-tone line, whose first
    // three words take the accent (`vm.bioCredit`), and the pill beside it.
    // Each drops when emptied, and the row with both.
    { k: 'credit',    l: 'Footer line', d: BIO_CREDIT, in: { Paperback: [], Headliner: [], Backline: [], Midcentury: [], Lattice: [], '*': [1] }, chars: { Paperback: [null, null], Headliner: [null, null], Backline: [null, null], Midcentury: [null, null], Lattice: [null, null], '*': [null, 43] },
      hint: 'The line at the foot of the card. Its first three words take the accent colour.' },
    // Paperback's layout 1 draws it too: the black `Full bio` pill under the About copy (seeded by
    // sectionVm and `fieldSeed`, as the calendar's Lattice `Continue`).
    // Paperback's layout-2 `See pricing` (section 2) is 22, the pill rule (max(2 x 11, 11 + 8); measured 52 at 390).
    { k: 'cta',       l: 'Button', d: BIO_CTA, in: { Paperback: [0, 1, 2], Headliner: [], Backline: [0], Midcentury: [], Lattice: [], '*': [1] }, chars: { Paperback: [16, 22, 14], Backline: [16, null], Lattice: [null, null], '*': [null, 16] },
      hint: { '*': 'The button beside the footer line. Left empty, it is not drawn.',
        Paperback: 'The black pill under the About copy (layout 1, a link to the booking section) and the pink pill under the three cards '
          + '(layout 2, a link to the pricing section, else the booking form or calendar), and the black pill on the pass (layout 3, a link to the '
          + 'booking form, else the calendar). Left empty, it is not drawn.',
        Backline: 'The ink button under the About copy. Left empty, it is not drawn.' } },
    // Paperback's layout-3 pass and Genres card (plans/paperback/layout-3.md, section 2, BIO3_PAPERBACK): the script line under the chips, the words round the
    // vinyl seal, and the card's heading and the line beside it. Measured (limits.mjs bio --themes=6 --designs=2 --upright, 2026-12-28), 390 binding: one line
    // each. The ring holds the frame's own 30 (the 1440 arc binds). The section label above is 45, the heading 20, and `Say hi` 14, the pill rule (39 measured).
    { k: 'passNote',  l: 'Pass note', d: BIO3_PAPERBACK.passNote, in: { Paperback: [2], '*': [] }, chars: 37,
      hint: 'The handwritten line on the white card, before the star. Left empty, neither is drawn.' },
    { k: 'ringText',  l: 'Badge ring text', d: BADGE_PAPERBACK, in: { Paperback: [2], '*': [] }, chars: 30, stamp: 'fit',
      hint: 'The words round the vinyl badge, in capitals. Shown at desktop and tablet width. Left empty, the ring is bare.' },
    { k: 'genresHeading', l: 'Genres heading', d: BIO3_PAPERBACK.genresHeading, in: { Paperback: [2], '*': [] }, chars: 21,
      hint: 'The heading of the card that lists the tags. Left empty, it is not drawn.' },
    { k: 'genresNote', l: 'Genres note', d: BIO3_PAPERBACK.genresNote, in: { Paperback: [2], '*': [] }, chars: 50,
      hint: 'The small line after the ring beside the Genres heading. Left empty, neither is drawn.' },
    // Paperback's layout-1 script beside the portrait with its arrow (JP-215, ME_NOTE_PAPERBACK), at 1440 alone, and the two chips
    // under the head / at the foot of its column (JP-234, REF_PAPERBACK; the number is the artist's own text and does not follow the page).
    // Measured (JP-215): 10, the frame's one line before the arrow (17 with a second line). The chips (JP-234): 5 and 18 are held together, so
    // that the worst case (five Ws and eighteen Ws) just clears the 342 px column at 390; alone each measured 39 and 44.
    { k: 'meNote',    l: 'Portrait note', d: ME_NOTE_PAPERBACK, in: { Paperback: [0], '*': [] }, chars: 10,
      hint: 'The handwritten note and arrow beside the portrait. Shown at desktop width alone. Left empty, neither is drawn.' },
    { k: 'refNo',     l: 'Reference number', d: REF_PAPERBACK.refNo, in: { Paperback: [0], '*': [] }, chars: 5,
      hint: 'The black chip: at the foot of the heading column on desktop, under the heading on tablet and phone. Your own text. Left empty, the chip is not drawn.' },
    { k: 'refLabel',  l: 'Reference text', d: REF_PAPERBACK.refLabel, in: { Paperback: [0], '*': [] }, chars: 18,
      hint: 'The lilac chip beside the reference number. Left empty, the chip is not drawn.' },
    // Paperback's layout-2 cards (section 2, section call: a repeater of its own, KINDS_PAPERBACK), StepsField's { title, sub } row: the card's
    // title and the line under it. At most three, the frame's columns; numbered and coloured (cyan, blush, yellow) by their order.
    // Midcentury's layout-2 cells (section 2 of plans/midcentury/layout-2.md) are the same repeater and the same three seeded rows: a cell
    // takes its ground and shape (cream and a rust disc, clay and a navy quarter, cream and a pale-blue triangle) by its order. Caps (limits.mjs bio --themes=9
    // --designs=1 --extra-lines=heading,kinds.sub, 2026-12-17): the title 18, one line in the 298 column at 1440 (768 44, 390 24); the
    // line 85, two lines at 390 where the frame's is one (the frame's one line holds 45; 1440 98, 768 181).
    // Headliner's layout-2 rows (section 2 of plans/headliner/layout-2.md) are the same repeater and seeds, numbered `01` `02` `03` in orange by
    // their order. Caps (limits.mjs bio --themes=7 --designs=1 --extra-lines=heading:2,kinds.sub, 2026-12-19): the title 27, one line at 390
    // (1440 46, 768 53); the line 106, two lines at 390 where the frame's is one (one holds 53; 1440 199, 768 221).
    // Backline's layout-2 tickets (section 2 of plans/backline/layout-2.md) are the same repeater and seeds, numbered `No. 001` on their stubs. Caps
    // (limits.mjs bio --themes=8 --designs=1 --upright --extra-lines=heading,kinds.sub, 2026-12-22): the title 28, one line at 390 (1440 49, 768 53);
    // the line 91, two lines at 390 where the frame's is one (1440 185, 768 206).
    // Lattice's layout-2 rows (section 2 of plans/lattice/layout-2.md) are the same repeater and seeds, numbered `01` `02` `03` by their order. Caps
    // (limits.mjs bio --themes=5 --designs=1 --extra-lines=heading:2,kinds.sub, 2026-12-23): the title 20, one line at 390 (1440 51, 768 48); the line 112,
    // two lines at 390 where the frame's is one (1440 206, 768 228).
    { k: 'kinds',     l: 'Cards', type: 'kinds', max: 3, in: { Paperback: [1], Headliner: [1], Backline: [1], Midcentury: [1], Lattice: [1], '*': [] },
      // limits.mjs bio --themes=6 --designs=1 (2026-12-14): the title one line at 1440 (16; 768 18, 390 35), the line its seed's two at
      // 1440 (59; 768 63, 390 61, one line).
      cols: { title: { Paperback: [null, 16], Headliner: [null, 27], Backline: [null, 28], Midcentury: [null, 18], Lattice: [null, 20] }, sub: { Paperback: [null, 59], Headliner: [null, 106], Backline: [null, 91], Midcentury: [null, 85], Lattice: [null, 112] } },
      hint: { '*': 'The numbered cards under the heading, each a title over a line. A card prints only the lines you fill in; an empty row '
          + 'isn’t shown, and with none the row of cards goes.',
        Headliner: 'The ruled rows beside the photo, each an orange number, a title and a line; the numbers follow their order. A row prints '
          + 'only the lines you fill in; an empty one isn’t shown, and the others close up.',
        Lattice: 'The ruled rows beside the photo, each an orange number, a title and a line; the numbers follow their order. A row prints '
          + 'only the lines you fill in; an empty one isn’t shown, and the others close up.',
        Backline: 'The paper tickets under the heading, each a number on its stub, a title and a line; the numbers follow their order. A ticket '
          + 'prints only the lines you fill in; an empty one isn’t shown, and the others close up.',
        Midcentury: 'The three cells under the heading, each a shape, a title and a line. A cell prints only the lines you fill in; an '
          + 'empty row isn’t shown: the others close up, and on a wide screen the cells left over stay plain.' } },
    // Layout 3's ID card draws a row of stats, and the frame's first one is
    // "Performing since: June 2021". Seeded with the frame's copy (QA,
    // 2026-09-15 — layout 2's price row and bookings line were the precedent),
    // so the seeded card draws the frame's three columns; emptied, the column
    // is not drawn.
    { k: 'since',     l: 'Performing since', def: 'since', in: { Paperback: [3], '*': [2, 3] },
      chars: { Retro: [null, null, 9, 31], Lime: [null, null, 22, 31], Paperback: [null, null, 12, 31], '*': [null, null, 20, 31] },
      hint: 'The ID card’s first stat (layout 3) and the overlay card’s middle line (layout 4), where it reads “Performing since …”. Just the date, then. Left empty, neither is drawn.' },
    // JP-071 (user call, 2026-09-29, reversing the fit's "a frame label stays
    // a literal" for these): the ID card's labels, each seeded with the
    // frame's word, uncased (the card cases them), and not drawn when emptied.
    // A stat's label goes with its value as well: Current role and Based in
    // print the header's Kicker and Location. The line break before the last
    // word is sectionVm's, so each is one line here.
    { k: 'sinceLabel', l: 'Performing since heading', d: BIO_SINCE_LABEL, in: { Paperback: [], '*': [2] }, chars: [null, null, 17],
      hint: 'The label over the date on the ID card. It breaks before its last word. '
          + 'Left empty, the date stands alone.' },
    { k: 'roleLabel',  l: 'Current role heading', d: BIO_ROLE_LABEL, in: { Paperback: [], '*': [2] }, chars: [null, null, 14],
      hint: 'The label over the Header’s Small heading on the ID card. Left empty, the kicker stands alone.' },
    { k: 'baseLabel',  l: 'Based in heading', d: BIO_BASE_LABEL, in: { Paperback: [], '*': [2] },
      chars: { Retro: [null, null, 16], Lime: [null, null, 16], Pop: [null, null, 14], Paperback: [null, null, 16], '*': [null, null, 19] },
      hint: 'The label over the Header’s Location on the ID card. Left empty, the location stands alone.' },
    // Midcentury's layout 1 prints it too: the italic `About` over the paragraph in the card's third cell (section 2, user call
    // 2026-12-12: a field, not the literal Headliner's, Lattice's and Paperback's layout 1 draw). 19 (limits.mjs bio --themes=9
    // --designs=0): 768 binds, one line in its 183 column (1440 40, 390 32). Its layout-3 number is the '*' one it read until now.
    { k: 'aboutLabel', l: 'About heading', d: BIO_ABOUT_LABEL, in: { Paperback: [], Midcentury: [0, 2], '*': [2] },
      chars: { Editorial: [null, null, 59], Pop: [null, null, 48], Paperback: [null, null, 48], Midcentury: [19, null, 56], '*': [null, null, 56] },
      hint: { '*': 'The bracketed label over the paragraphs on the ID card. Left empty, it is not drawn.',
        Midcentury: 'The small italic label over the paragraph (layout 1) and the bracketed label on the ID card (layout 3). Left empty, it is not drawn.' } },
    // The circular badge at layouts 1, 3 and 5 (layout 5 folds onto design 0): the
    // header's three states (2026-11-11). Editorial's layout 3 draws a sparkle, not
    // a badge, so it reads this at layout 1 alone. `sectionVm` folds it into `showBadge` /
    // `badgeSpin`; an absent key is today's rotating seal.
    { k: 'badgeMode', l: 'Badge', type: 'select', d: 'rotating', opts: BADGE_MODES, in: { Editorial: [0], Headliner: [2], Midcentury: [2], '*': [0, 2] },
      hint: 'Show the circular badge turning, show it still, or hide it. Hidden leaves no gap.' },
    // Backline's layout-1 stamp (JP-178, STAMP_BACKLINE): the words on its ring and in its middle. Emptied, a text is not drawn; the
    // stamp's rings and stars stay (Badge hides it). `stamp` marks a text that must fit an arc or a ring: scripts/limits.mjs tests it by
    // the width it would take unsqueezed (`data-fit`). Caps (limits.mjs bio --themes=8 --designs=0, 2026-11-28): the arcs hold 11 and 13
    // (the lower one is its seed's own length; a fourteenth letter is 120 on its 118), the middle 12.
    // Its layout-2 stamp (section 2 of plans/backline/layout-2.md) seeds the three `Five stars`, `Hosts agree` and `5/5` (BIO2_BACKLINE) and is drawn at 1440
    // and 768 while any of them is typed. Its arcs hold 10 and 12 and its middle 5 (--designs=1, 2026-12-22).
    { k: 'stampLead', l: 'Stamp, upper arc', d: STAMP_BACKLINE.stampLead, in: { Backline: [0, 1], '*': [] }, stamp: true, chars: { Backline: [11, 10], '*': 11 },
      hint: 'The first words round the stamp, in capitals. Left empty, that arc stays bare. On layout 2 the stamp shows on desktop and tablet, and '
        + 'goes when all three of its texts are empty.' },
    { k: 'stampTail', l: 'Stamp, lower arc', d: STAMP_BACKLINE.stampTail, in: { Backline: [0, 1], '*': [] }, stamp: true, chars: { Backline: [13, 12], '*': 13 },
      hint: 'The second words round the stamp, in capitals. Left empty, that arc stays bare.' },
    { k: 'stampNote', l: 'Stamp, middle', d: STAMP_BACKLINE.stampNote, in: { Backline: [0, 1], '*': [] }, stamp: true, chars: { Backline: [12, 5], '*': 12 },
      hint: 'The short line in the middle of the stamp. Left empty, the middle stays bare.' },
    // Backline's layout-1 reference chip (JP-197, REF_BACKLINE), uncased (the frame's capitals are CSS), each not drawn when
    // emptied.
    // The caps are measured together: at 24 the narrow chip keeps to three lines, clear of the tape, even in all Ws beside a
    // 5-character number (26 reaches a fourth line, on the tape). The text takes a second line, since its seed fills one.
    // Headliner's two pills (JP-204), measured 2026-12-01: beside the seeded number its text holds 29 (a second line at 1440 past
    // that; beside a 5-character one it wraps sooner, inside the column). The number's tag holds far more; it keeps 5.
    { k: 'refNo', l: 'Reference number', d: REF_BACKLINE.refNo, in: { Backline: [0], Headliner: [0], Midcentury: [0], '*': [] },
      chars: { Backline: [5], Headliner: [5], Midcentury: [5] },
      hint: { '*': 'The number in the notched tag of the reference chip. It is your own text: it does not follow the section’s place on '
          + 'the page. Left empty, the tag is not drawn.',
        Headliner: 'The number in the dark pill of the reference chip. Left empty, the dark pill is not drawn.',
        Midcentury: 'The number in the navy tag at the foot of the heading’s cell. Your own text: it does not follow the section’s '
          + 'place on the page. Left empty, the tag is not drawn.' } },
    // Lattice's layout 1 (JP-241) sets it on the numbered line at the foot of the heading column (EYEBROWS): 25
    // (--themes=5 --designs=0, 2026-12-03), one line at 390 (1440 36, 768 70).
    // Midcentury's (section 2, 2026-12-12): 21, one line in the 768 column, where the box stands under the number (it wraps to its own
    // row wherever it does not fit beside it, so the number's length does not bind it). Its number keeps the shared 5.
    { k: 'refNote', l: 'Reference text', d: REF_BACKLINE.refNote, in: { Backline: [0], Headliner: [0], Lattice: [0], Midcentury: [0], '*': [] },
      chars: { Backline: [24], Headliner: [29], Lattice: [25], Midcentury: [21] },
      hint: { '*': 'The words in the dashed box of the reference chip. Left empty, the box is not drawn.',
        Headliner: 'The words in the outlined pill of the reference chip. Left empty, the outlined pill is not drawn.',
        Lattice: 'The words after the section number, at the foot of the heading column (under the heading on tablet and phone). '
          + 'The number follows the section’s place on the page. Left empty, the whole line goes, number and rule included.',
        Midcentury: 'The words in the outlined box beside the reference number. Left empty, the box is not drawn.' } },
    // Layout 4's "Listen ↗" (JP-082, user call, 2026-09-29): the key the bio
    // already read, `vm.cta2` off its own content, which no field reached
    // (JP-059's census named it a control). Uncased; the ↗ is the markup's.
    { k: 'cta2',      l: 'Listen link', d: 'Listen', in: [3], chars: [null, null, null, 14],
      hint: 'The link beside Performing since, to your Media Player on the published page. '
          + 'Leave it empty to hide it.' },
  ],
  // The second list-shaped content type with a structured editor (see
  // `repertoire` below): `tracks` here is an array of { title, sub, image,
  // audio }, maintained by TracksField, and each row carries its own artwork
  // and its own sound file rather than drawing from a section-level array. An
  // absent key means the seeded TRACKS dressed in RETRO_TRACK_ART and
  // TRACK_AUDIO; an emptied array means no tracks. The `audio` category keeps
  // the *string* form of the same key — sectionVm reads both shapes.
  //
  // This is the one section with no `image` of its own. It had a "now-playing
  // sleeve" and a "now-playing track" while the player was a picture; now that
  // it plays, the card names and shows whatever track the player is on — track
  // one until a visitor picks another — and a second copy of that, editable
  // apart from the list, could only ever contradict it.
  media: [
    // Backline's layout-1 section eyebrow (JP-196, EYEBROWS). 26: one line at 390, in the head's measure.
    // Headliner's (JP-205) is the upper line of the pair beside the heading. 23 (--extra-lines=eyebrow,countLabel, 2026-12-01): a
    // long value wraps upward in the pair's 104.
    // Paperback's (QA round 1, JP-233) is a script over the heading, uncased and not drawn when emptied: 39 (the phone binds; 69 / 70 at tablet / desktop).
    // Backline's layout 2 (plans/backline/layout-2.md, section 3) prints it after `№ — `: 54 (limits.mjs media --themes=8 --designs=1 --upright), one line at 390.
    // Lattice's layout-1 `[ 002 ] —— Top tracks` (JP-242): 25 (--themes=5 --designs=0, 2026-12-03), one line at 390.
    // …and its layout 2 (plans/lattice/layout-2.md, section 3) the same line, numbered by the page: 31 (--themes=5 --designs=1 --upright), one line at 390.
    // Paperback's layout 2 (section 3) sets it the same way, a script over the heading, seeded `top tracks` (MEDIA2_PAPERBACK, fieldSeed).
    { k: 'eyebrow', l: 'Section label', d: 'Top tracks', in: { Backline: [0, 1], Headliner: [0, 1], Lattice: [0, 1], Paperback: [0, 1, 2], Midcentury: [0, 1], '*': [] }, chars: { Backline: [26, 54], Headliner: [23, 69], Lattice: [25, 31], Paperback: [39, 45, 45], Midcentury: [25, 53] },
      hint: { '*': 'The words beside the section number over the heading. The number follows the section’s place on the page. Left empty, '
          + 'neither is drawn.',
        Backline: 'The words over the heading, after the section number at layout 1 and after “№ —” at layout 2. Left empty, neither is drawn.',
        Lattice: 'The words beside the section number over the heading. The number follows the section’s place on the page, and layout 2 prints it over the '
          + 'track list too. Left empty, neither the words nor the number is drawn.',
        Headliner: 'The small line with the heading: beside it, over the track count, at layout 1 (under the heading on a phone); over it '
          + 'at layout 2. Left empty, it is not drawn.',
        Paperback: 'The handwritten line over the heading. Left empty, it is not drawn.',
        Midcentury: 'The small line with the heading: beside it, over the track count, at layout 1 (under the heading on a phone); over it '
          + 'at layout 2. Left empty, it is not drawn.' } },
    // A column's floor is its longest seeded row (session 3): Manchester at 3am
    // (17) and Live at the Deaf Institute · 7:01 (33), which the frames draw.
    { k: 'tracks',  l: 'Tracks', type: 'tracks', max: 8,
      cols: { title: { Retro: [17, 17, 20, 17], Lime: [40, 17, 19, 17], Grunge: [24, 17, 21, 17],
        // Headliner's layout 1 (limits.mjs media --themes=7 --designs=0): the probe reads 11 / 14 / 10, under the seed, so the
        // cap holds at the seed's 17 (the column's floor) and a longer title ellipsises in its row; layouts 3 and 4 are Grunge's.
        // Layout 2 (limits.mjs media --themes=7 --designs=1, section 3 of plans/headliner/layout-2.md): the 390 row wraps a title, and two
        // lines hold 30 there (46 / 41 on one line at 1440 and 768); its longest seed is 26. Its release holds one line at 37 with a
        // stored time beside it at 390 (a hand probe, as Paperback's).
        // That seed is stored by a first edit and goes with the list to every layout, so layouts 1, 3 and 4 floor at its 26 (17 / 21 / 17 before);
        // each row ellipsises past its room, as it did.
        Headliner: [26, 30, 26, 26],
        // Backline's layout 2 (limits.mjs media --themes=8 --designs=1 --upright, section 3 of plans/backline/layout-2.md) holds 39 / 35 on one line, and its
        // 390 row 31 on the three its longest seed takes there; it seeds Headliner's two long titles, so its other layouts floor at 26 the same way.
        Backline: [26, 30, 26, 26],
        // Lattice's layout 2 (limits.mjs media --themes=5 --designs=1 --upright --extra-lines=tracks.title, section 3 of plans/lattice/layout-2.md) holds 26, its
        // longest seed, on the 390 row's two lines (48 / 45 on one line at 1440 and 768). It seeds the same two long titles, so its other layouts floor at 26 too.
        Lattice: [26, 26, 26, 26],
        // Midcentury's layout 1 (limits.mjs media --themes=9 --designs=0 --extra-lines=tracks.title,tracks.sub, section 3): its 390 frame wraps a
        // title to two lines (MANCHESTER / AT 3AM) and a release too, so the row allows two there; 29 and 40 keep 1440 and 768 at one line
        // (39 / 32 and 81 / 58 alone). Layout 2 (limits.mjs media --themes=9 --designs=1 --extra-lines=tracks.title, its section 3): the 390
        // frame wraps two titles in the row's 151, and two lines hold 18 there; the bar's copy of the playing title is one ellipsised line.
        // The release holds 99 / 93 / 33 on its one line. Layouts 3 and 4 are the '*' rows they read before.
        Midcentury: [29, 18, 17, 17],
        // Paperback's layout 2 (limits.mjs media --themes=6 --designs=1 --extra-lines=tracks.title, section 3): the 390 frame wraps two titles,
        // so a row allows two lines there (20; 81 / 67 at 1440 / 768). Its release holds one line: 40 as prose, 38 with a stored time
        // beside it at 390 (a hand probe; the samples cannot end in a time), so 38.
        // Its layout 3 (--designs=2, section 3 of plans/paperback/layout-3.md) has the same 390 row and holds the same 20 on two lines (59 / 41 on one in the
        // column and at 768); its release 40 there, 38 beside a stored time.
        Paperback: [17, 20, 20, 17], '*': [17, 17, 17, 17] },
        sub: { Midcentury: [40, 33, 33, 33], Paperback: [33, 38, 38, 33], Headliner: [33, 37, 33, 33], Backline: [33, 33, 33, 33], '*': 33 } },
      // Paperback's layout 3 draws no picture (its frames have none), so its hint says so (user call, the layout-3 sweep, 2026-12-31).
      hint: {
        '*': 'Each row is one card in the stack, with its own artwork and audio: upload a recording or paste a link. '
          + "The player shows the track it is on, so track one's artwork is the sleeve.",
        Paperback: 'Each row is one track, with its own artwork and audio: upload a recording or paste a link. '
          + 'The player shows the track it is on. The Track list layout shows no artwork.',
      } },
    // (The kicker "Top tracks", the "● Popular" list label and the "5 Featured /
    // 5 Max" counter's two words were removed 2026-11-12, user call: notes/media.md.)
    // Paperback's layout 1 (QA round 1, session 4): the words round the disc's ring (JP-217), uncased, not drawn when emptied; its script over the
    // heading and its counter's word (JP-233, JP-235) are the shared `eyebrow` and `countLabel` entries. Measured (limits.mjs media --themes=6
    // --designs=0, session 4): counter word 9 (the phone's room beside the sparkles; 25 / 32 at desktop / tablet), ring 29 (the arc's room
    // unsqueezed, the same at 768 and 390: the seed's 21 is well inside it).
    { k: 'ringText', l: 'Disc ring text', d: MEDIA_RING_PAPERBACK, in: { Paperback: [0], '*': [] }, chars: 29, stamp: 'fit',
      hint: 'The words round the music-note disc, in capitals. Shown at tablet and phone width: the desktop disc is a plain ring. Left empty, the ring is bare.' },
    { k: 'heading', l: 'Heading', d: 'Five worth your ear.',
      chars: { Retro: [20, 20, 25, 20], Grunge: [30, 20, 20, 25], Pop: [20, 20, 20, 23],
        // Headliner's layout 1: 19, the seed. Its head stops short of the pair beside it (JP-205), so a twentieth character can set
        // a second line at 1440 and at 768 (with the head the page's width it held 20). Layout 2 (section 3 of its plan): 19, the
        // seed again, one line at 390 (28 at 768, 22 on two at 1440).
        Headliner: [19, 19, 20, 25],
        // Midcentury's layout 1 (section 3): 19, the seed; a twentieth character sets a second line at 1440 beside the pair, and a third at 390.
        Midcentury: [19, 22, 20, 20],
        // Lattice's layout 2 (its section 3): 23, on two lines at 1440 and 390 (28 on one at 768).
        Lattice: [20, 23, 20, 20], '*': [20, 20, 20, 20] } },
    // Backline's layout-2 fan carries the bio's rating stamp (plans/backline/layout-2.md, section 3; MEDIA2_BACKLINE): three words of the media's own (user
    // call, 2026-12-22), read at design 1 alone; all three emptied, no stamp. Capped as the bio's layout-2 stamp, the same rings.
    { k: 'stampLead', l: 'Stamp, first words', d: 'Five stars', in: { Backline: [1], '*': [] }, chars: { Backline: [null, 10] }, stamp: true,
      hint: 'The first words round the stamp beside the photos, in capitals. Empty all three stamp lines and the stamp is not drawn.' },
    { k: 'stampTail', l: 'Stamp, second words', d: 'Hosts agree', in: { Backline: [1], '*': [] }, chars: { Backline: [null, 12] }, stamp: true,
      hint: 'The second words round the stamp, in capitals. Left empty, they are not drawn.' },
    { k: 'stampNote', l: 'Stamp, middle', d: '5/5', in: { Backline: [1], '*': [] }, chars: { Backline: [null, 5] }, stamp: true,
      hint: 'The words in the middle of the stamp, as typed. Left empty, they are not drawn.' },
    // JP-095 (a): the chip on the fan's front card, the frame's word, uncased.
    // Paperback's layout 2 (section 3) prints it over the playing track in the bar under the cards.
    { k: 'chipLabel', l: 'Track tag', d: MEDIA_CHIP_LABEL, in: [1],
      chars: { Retro: [null, 10], Lime: [null, 9], Paperback: [null, 24], Midcentury: [null, 21], Headliner: [null, 66], Backline: [null, 45], Lattice: [null, 30], '*': [null, 10] },
      hint: { '*': 'The chip on the front card of the fan, after a dot. Left empty, it is not drawn.',
        Paperback: 'The chip over the playing track in the bar under the cards, after a dot. Left empty, it is not drawn.',
        Midcentury: 'The small line over the playing track in the bar under the photos, after a dot. Left empty, it is not drawn.',
        Headliner: 'The small line over the playing track in the bar under the photos, after a dot. Left empty, it is not drawn.',
        Backline: 'The small line over the playing track in the bar under the photos, after a dot. Left empty, it is not drawn.',
        Lattice: 'The small line over the playing track in the bar under the photos, after a dot. Left empty, it is not drawn.' } },
    // Retro's layout-1 frame (446:2265) draws the Soundcloud pill, and so does
    // Editorial's (964:58614), so there and on Pop an empty address leaves it a
    // picture — the rule the rest of the file calls the Soundcloud rule. Lime's
    // frame draws Book Now in
    // that seat (JP-034), and Grunge's does too (it shares Lime's block), so
    // under those two the seat is `cta` and the Soundcloud pill is drawn only
    // once it has somewhere to go.
    { k: 'soundcloud', l: 'SoundCloud link', type: 'url', d: '', in: [0],
      hint: 'Where the Soundcloud button goes on the published page. In Lime and Grunge the button '
          + 'appears once this is filled; in the other templates an empty one stays a picture.' },
    // Backline's layout-1 player ticket (JP-179, PLAYER_BACKLINE): its labels, uncased (the frame's capitals are CSS), each not
    // drawn when emptied. Caps (limits.mjs media --themes=8 --designs=0, 2026-11-28, 390 binding): the heading and the side label share one
    // row and measured 17 and 11, each beside the other's seed; they are held to 12 and 10 so that both at their caps still fit it.
    // The stub's two measured 12 and 15.
    { k: 'nowLabel', l: 'Player heading', d: PLAYER_BACKLINE.nowLabel, in: { Backline: [0], '*': [] }, chars: 12,
      hint: 'The label at the top of the player ticket. Left empty, it is not drawn.' },
    { k: 'sideLabel', l: 'Player side label', d: PLAYER_BACKLINE.sideLabel, in: { Backline: [0], '*': [] }, chars: 10,
      hint: 'The label beside the heading. The number of the track on the player follows it, after a dot. Left empty, neither is drawn.' },
    { k: 'trackLabel', l: 'Player stub label', d: PLAYER_BACKLINE.trackLabel, in: { Backline: [0], '*': [] }, chars: 12,
      hint: 'The word on the ticket stub, over the barcode. Left empty, it is not drawn.' },
    { k: 'ticketNo', l: 'Player ticket number', d: PLAYER_BACKLINE.ticketNo, in: { Backline: [0], '*': [] }, chars: 15,
      hint: 'The number at the foot of the ticket stub. Left empty, it is not drawn.' },
    // Backline's layout-1 counter at the head's foot-right (JP-198, MEDIA_COUNT_BACKLINE), uncased (CSS).
    // Headliner's (JP-205) is the lower line of its pair. The probe passes 22, where all wide letters ran off the section's top
    // at 768; 18 keeps them inside (2026-12-01).
    // Paperback's (JP-235) is the word after `5 / 5`, seeded `featured` (fieldSeed): 9, the phone's room beside the sparkles (25 / 32 at desktop / tablet).
    // Lattice's (JP-242) is the same pair of numbers and word, at the head's foot-right: 17 (--themes=5 --designs=0
    // --extra-lines=countLabel, 2026-12-03; 390 binds, in the counter's 80 column).
    // Paperback's layout 2 (section call 3 (3)): the first word of the counter over the track list, `5 featured / 5 max`, its second
    // word `totalLabel` (below); seeded `featured` too.
    { k: 'countLabel', l: 'Counter label', d: MEDIA_COUNT_BACKLINE, in: { Backline: [0, 1], Headliner: [0, 1], Lattice: [0, 1], Paperback: [0, 1, 2], Midcentury: [0, 1], '*': [] },
      chars: { Backline: [18, 18], Headliner: [18, 18], Lattice: [17, 18], Paperback: [9, 36, 36], Midcentury: [23, 19] },
      hint: { '*': 'The word after the track count beside the heading, as in “5 / 5 Featured”. The numbers follow your track list. '
          + 'Left empty, or with no tracks, nothing is drawn.',
        Paperback: 'The word after the track count: “5 / 5 featured” beside the heading at layout 1, “5 featured / 5 max” over the track '
          + 'list at layouts 2 and 3. The numbers follow your track list. Left empty, the word is not drawn; with no tracks, nothing is.',
        Midcentury: 'The word after the track count: “5 / 5 featured” beside the heading at layout 1, “5 featured / 5 max” over the track '
          + 'list at layout 2. The numbers follow your track list. Left empty, the word is not drawn; with no tracks, nothing is.',
        Headliner: 'The word after the track count: “5 / 5 featured” beside the heading at layout 1, “5 featured / 5 max” over the track '
          + 'list at layout 2. The numbers follow your track list. Left empty, the word is not drawn; with no tracks, nothing is.',
        Backline: 'The word after the track count: “5 / 5 Featured” beside the heading at layout 1, “5 featured / 5 max” over the track '
          + 'list at layout 2. The numbers follow your track list. Left empty at layout 1, or with no tracks, nothing is drawn; at layout 2 only the word goes.',
        Lattice: 'The word after the track count: “5 / 5 Featured” beside the heading at layout 1, “5 featured / 5 max” over the track '
          + 'list at layout 2. The numbers follow your track list. Left empty at layout 1, or with no tracks, nothing is drawn; at layout 2 only the word goes.' } },
    // Paperback's layout-2 list head (section call 3 (3)): the script over the list (`● popular`, its dot the markup's), the list's own
    // heading and the counter's second word. Seeded with the frame's words (MEDIA2_PAPERBACK), uncased, each not drawn when emptied.
    // Caps (limits.mjs media --themes=6 --designs=1; the turned script `--upright`): each one line at 390, the counter's words wrapping
    // rather than squeeze the heading beside them.
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 3) prints the same three in its own dress: `● Popular` in Space Mono
    // after the three-shape trio (seeded with a capital, MEDIA2_MIDCENTURY, fieldSeed), `Top tracks` and `5 featured / 5 max`.
    // Backline's layout 2 (its section 3) prints them after `№ — ` and a drawn dot; label 58 and heading 15 measured (390 binds), the counter's two words held
    // to 18: by hand, the 390 row holds 22 / 21 of prose beside the seeded heading (14 `W`s; the probe reads 59 / 58, since the heading gives way first).
    // Lattice's layout 2 (its section 3) prints them after the section's number and a rule: label 40 and heading 13 measured (390 binds), the counter's two words
    // held to Backline's 18: by hand, the wider pair at 18 is 143 of the 145 the seeded heading leaves at 390 (the probe reads 44 / 42).
    { k: 'listLabel', l: 'List label', d: MEDIA2_PAPERBACK.listLabel, in: { Paperback: [1, 2], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] }, chars: { Lattice: [null, 40], Paperback: [null, 29, 29], Midcentury: [null, 36], Headliner: [null, 41], Backline: [null, 58] },
      hint: { '*': 'The handwritten word over the track list’s heading, after a dot. Left empty, it is not drawn.',
        Midcentury: 'The small word over the track list’s heading, after the three shapes and a dot. Left empty, it is not drawn.',
        Headliner: 'The small word over the track list’s heading, after the arrow and a dot. Left empty, it is not drawn.',
        Backline: 'The small word over the track list’s heading, after “№ —” and a dot. Left empty, the line is not drawn.',
        Lattice: 'The small word over the track list’s heading, after the section number and a dot. Left empty, the line is not drawn.' } },
    { k: 'listHeading', l: 'List heading', d: MEDIA2_PAPERBACK.listHeading, in: { Paperback: [1, 2], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] }, chars: { Lattice: [null, 13], Paperback: [null, 13, 13], Midcentury: [null, 13], Headliner: [null, 17], Backline: [null, 15] },
      hint: 'The heading over the track list. Left empty, it is not drawn.' },
    { k: 'totalLabel', l: 'Counter total label', d: MEDIA2_PAPERBACK.totalLabel, in: { Paperback: [1, 2], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] }, chars: { Lattice: [null, 18], Paperback: [null, 19, 19], Midcentury: [null, 17], Headliner: [null, 18], Backline: [null, 18] },
      hint: 'The word after the second number of the counter over the track list, as in “5 featured / 5 max”. The numbers follow your '
          + 'track list. Left empty, it is not drawn.' },
    // Lime's and Grunge's layout 1 alone: their frames' Book Now pill, on the
    // page's booking target. `'*': []` and not an absent row — an uncovered
    // template is read everywhere by fieldReach, and no other template reads
    // this, so the panel hides it under them.
    { k: 'cta', l: 'Button', d: 'Book Now', in: { Lime: [0], Grunge: [0], '*': [] },
      chars: { Lime: [16], Grunge: [16] },
      hint: 'Scrolls to your enquiry form, or the next place to book. Empty drops the button.' },
  ],
  // The video section (plans/video.md): layout-bound to layouts 2 and 4, so
  // every `in` below names designs 1 and/or 3. Both layouts play the artist's
  // YouTube links in the published tab (`videos`, notes/video.md "YouTube
  // links": layout 2 on 2026-10-28, Retro's first and the other four the same
  // day; layout 4 the same day again, its centre disc playing and its skip
  // discs stepping the one list). Layout 2's drawn transport, the artist row
  // with its photo and Follow pill, and the rows' length, source and date are
  // gone, and with them the `avatar`, `description` and `followCta` fields;
  // layout 4's foot band (clock, bar, volume, settings, HD) went with
  // `duration`. Layout 2's stage prints the playing video's title and line,
  // and layout 4's top bar its title, so `heading` is layout 4's alone. View
  // All is layout 2's and goes somewhere: `channel`, filled from the videos'
  // oEmbed answers while absent. The poster fills the player at both layouts.
  video: [
    { k: 'image',   l: 'Poster', type: 'image', aspect: [16, 9], in: [1, 3],
      hint: 'Fills the player in layouts 2 and 4 while the playing video has no YouTube thumbnail.' },
    // Paperback's layout 2 (section 4, section call *Video (4)* (3)): the frame's avatar disc beside the stage's title, restored for that
    // layout alone (the video's `avatar` was deleted on 2026-10-28), seeded with the template's portrait (`SEEDS.Paperback.layouts[1]`).
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 4) draws the same disc, seeded with its own portrait.
    // Headliner's layout 2 (plans/headliner/layout-2.md, section 4) draws it square, in a sand keyline.
    // Lattice's (plans/lattice/layout-2.md, section 4) is a rounded square in a pale hairline.
    { k: 'avatar',  l: 'Artist photo', type: 'image', aspect: [1, 1], in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      hint: { '*': 'The round photo beside the playing video’s title.', Lattice: 'The small rounded photo beside the playing video’s title.', Backline: 'The small tilted photo beside the playing video’s title.', Headliner: 'The square photo beside the playing video’s title.' } },
    // The eleventh repeater, { url, title, desc } per video. Six, the layout-2
    // frame's six seats; layout 4 plays the same list, one at a time.
    { k: 'videos',  l: 'Videos', type: 'videos', max: 6, in: [1, 3],
      // Measured 2026-10-28 (limits.mjs): at layout 2 the row's two-line clamp binds
      // the title (Retro 50, Lime 39, Grunge 46, Pop 29, Editorial 21: Titan's and
      // Gloock's capitals are the widest, and their seeds already take two lines), the
      // stage's one meta line the description (63 at 390 on all five). At layout 4
      // the top bar's one ellipsised line beside the arrow binds the title (390's
      // box), and no description is drawn, but the panel still lists the box, so it
      // takes layout 2's 63: the copy is layout 2's.
      // The layout-4 seats were 54 / 50 / 55 / 29 / 35 until the title took its pill
      // (JP-163): the pill's padding binds the 390 box sooner.
      // Paperback's layout 2 (section 4) prints the title on the stage and in a list row, the description in the row alone, and two
      // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 4; limits.mjs video --themes=9 --designs=1, 2026-12-17): the title 44
      // (three lines in the 768 list's 156 column), the release line 41 (two lines there, `--extra-lines=videos.desc`: it measures 47, and
      // one line is 26, under the other layouts' sample release lines, which a row carried over from them prints), the views line 34
      // (one line in the list), the length 8 (a clock: the probe's 21 is the thumbnail's width), as Paperback's.
      // columns of its own, `meta` and `length` (`videoCols`), measured 2026-12-15 (limits.mjs video --themes=6 --designs=1, the value
      // written into every row, so the stage's seats and the list's are both read): the title 48 (two lines in a list row: 48 / 48 / 59),
      // the description 41 and the views line 41 (one line in the 390 row, 42 / 42 / 41 and 43 / 43 / 41, the stage's byline holding the
      // latter too). The length measures 24 (768's badge meets the title column) and is held to 8 by judgement: `1:02:45` is 7.
      // Headliner's layout 2 (plans/headliner/layout-2.md, section 4; limits.mjs video --themes=7 --designs=1, 2026-12-19): the title 46, two lines
      // of words in every row (by hand: the probe stops at 31, where 768's second line begins, because Anton's letters box stands 4 px
      // past its line's); the release line 41 (45 in one line at 390), the views line 34 (46 at 390; the stage's byline holds it too) and the length 8.
      // Lattice's (section 4 of plans/lattice/layout-2.md): the title 40 (52 / 40 / 60), two lines at 768; the release line 41 on two lines (46 there); the views
      // line 34 (45 / 37 / 63) and the length 8 (17). Its layout 4 is still the placeholder, whose title is Pop's 31 as before.
      cols: { title: { Retro: [null, 50, null, 48], Lime: [null, 39, null, 44], Grunge: [null, 46, null, 49],
        Editorial: [null, 21, null, 27], Pop: [null, 29, null, 31], Paperback: [null, 48, null, 30], Midcentury: [null, 44, null, 49], Headliner: [null, 46, null, 49], Backline: [null, 46, null, 31], Lattice: [null, 40, null, 31] },
        desc: { Paperback: [null, 41, null, 63], Midcentury: [null, 41, null, 63], Headliner: [null, 41, null, 63], Backline: [null, 37, null, 63], Lattice: [null, 41, null, 63], '*': [null, 63, null, 63] },
        meta: { Paperback: [null, 41, null, null], Midcentury: [null, 34, null, null], Headliner: [null, 34, null, null], Backline: [null, 34, null, null], Lattice: [null, 34, null, null] },
        length: { Paperback: [null, 8, null, null], Midcentury: [null, 8, null, null], Headliner: [null, 8, null, null], Backline: [null, 8, null, null], Lattice: [null, 8, null, null] } },
      hint: { '*': 'Paste a YouTube video, short or playlist link; the title fills itself in, and you can '
          + 'change it. Layout 2 lists them beside the player, which shows the playing video’s title '
          + 'and description (with no description, its YouTube channel’s name). Layout 4 plays them '
          + 'one at a time under its title, stepped by the arrows. The videos play on the published page.',
        Paperback: 'Paste a YouTube video, short or playlist link; the title fills itself in, and you can change it. Layout 2 plays the '
          + 'first on its big player, under its title, its YouTube channel’s name and its Views line, and lists the others beside it, each '
          + 'with its Description, Views line and Length (a phone shows three). Pasting a link clears the sample Description, Views line '
          + 'and Length. Layout 4 plays them one at a time under its title, stepped by the arrows. The videos play on the published page.',
        Midcentury: 'Paste a YouTube video, short or playlist link; the title fills itself in, and you can change it. Layout 2 plays the '
          + 'first on its big player, under its title, its YouTube channel’s name and its Views line, and lists the others beside it, each '
          + 'with its Description, Views line and Length (a phone shows three). Pasting a link clears the sample Description, Views line '
          + 'and Length. Layout 4 plays them one at a time under its title, stepped by the arrows. The videos play on the published page.',
        Backline: 'Paste a YouTube video, short or playlist link; the title fills itself in, and you can change it. Layout 2 plays the '
          + 'first on its big player, under its title, its YouTube channel’s name and its Views line, and lists the others beside it, each '
          + 'with its Description, Views line and Length (a phone shows three). Pasting a link clears the sample Description, Views line '
          + 'and Length. Layout 4 plays them one at a time under its title, stepped by the arrows. The videos play on the published page.',
        Lattice: 'Paste a YouTube video, short or playlist link; the title fills itself in, and you can change it. Layout 2 plays the '
          + 'first on its big player, under its title, its YouTube channel’s name and its Views line, and lists the others beside it, each '
          + 'with its Description, Views line and Length (a phone shows three). Pasting a link clears the sample Description, Views line '
          + 'and Length. Layout 4 plays them one at a time under its title, stepped by the arrows. The videos play on the published page.',
        Headliner: 'Paste a YouTube video, short or playlist link; the title fills itself in, and you can change it. Layout 2 plays the '
          + 'first on its big player, under its title, its YouTube channel’s name and its Views line, and lists the others beside it, each '
          + 'with its Description, Views line and Length (a phone shows three). Pasting a link clears the sample Description, Views line '
          + 'and Length. Layout 4 plays them one at a time under its title, stepped by the arrows. The videos play on the published page.' } },
    // Layout 4's band's display head (HEADING_4). Layout 2 printed it over the
    // description until 2026-10-28, when the playing video's title took the
    // seat; the layout-2 measures below are kept as history, their seats null.
    { k: 'heading', l: 'Heading', d: TITLES.video, in: [3],
      // Measured on Retro (limits.mjs): 64 at layout 2 (390), 20 at layout 4 (390; 30 at 1440
      // would take a second line). Lime's layout 2 holds 82 (390's box binds; its label face is
      // narrower); its layout 4 holds 19 (390 binds: 28 at 1440, 24 at 768; session 3).
      // Grunge's layout 2 holds 91 (the box binds at 390: Anton in capitals is narrower again;
      // session 4); its layout 4 holds 25 (390 binds: 32 at 1440, 27 at 768; session 5).
      // Editorial's layout 2 holds 48 (390's box binds: Gloock in capitals is the widest of the
      // five faces; session 6); its layout 4 holds 16 (session 7: the measure is 15 at 768, 19 at
      // 1440 and 20 at 390, but the 16-character seed is the frame's own string and fits in one
      // line there, so the cap is the seed's length, `--check`'s 'floor' as the description's).
      // Pop's layout 2 holds 47 (76 / 85 / 47: 390's box binds, Titan One in capitals; session 8);
      // its layout 4 holds 16 (session 9: the measure is 20 at 1440 (the arrow), 15 at 768 and
      // 17 at 390, but the 16-character seed is the frame's own string and fits in one line
      // there, so the cap is the seed's length, as Editorial's).
      chars: { Lime: [null, null, null, 19], Grunge: [null, null, null, 25], Editorial: [null, null, null, 16],
        Pop: [null, null, null, 16], Paperback: [null, null, null, 19], '*': [null, null, null, 20] },
      hint: 'The band’s large head, layout 4 only.' },
    // Call 3: View All, JP-071's shape (the frame's own bytes, uncased, dropped
    // when emptied). "Top music video" stays a literal. Measured 39 at 390: held
    // to 16 by judgement, as the repertoire's and the form's pills are.
    // Paperback's layout 2 (section 4) heads its list with the frame's `Top music video`, which every other layout 2 draws as a
    // literal: a field there alone, seeded with the frame's words (VIDEO2_PAPERBACK), uncased, not drawn when emptied.
    // Measured 27 (27 / 58 / 30: 1440's column beside View all binds; 390 takes a second line past 29).
    // Midcentury's layout 2 (section 4) prints it too, seeded VIDEO2_MIDCENTURY's (the same words), and Headliner's (section 4), in capitals by
    // CSS: 31 / 65 / 34, 1440's column beside View all binding, held to 27. Lattice's (section 4) is 24 / 46 / 19 in its wide face, 390 binding.
    { k: 'listHeading', l: 'List heading', d: VIDEO2_PAPERBACK.listHeading, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] }, chars: { Paperback: [null, 27], Midcentury: [null, 22], Headliner: [null, 27], Backline: [null, 22], Lattice: [null, 19] },
      hint: 'The heading over the list beside the player. Left empty, it is not drawn.' },
    { k: 'allCta',  l: 'List link', d: VIDEO_ALL, in: [1],
      // Paperback's layout 2 seeds the frame's `View all ›` (VIDEO2_PAPERBACK, fieldSeed). It measures 68 (68 / 137 / 69: one line
      // that only squeezes the heading beside it), held to 16 by judgement as everywhere else.
      chars: { Paperback: [null, 16], Midcentury: [null, 16], Headliner: [null, 16], Backline: [null, 16], Lattice: [null, 16], '*': [null, 16] },
      hint: 'The link at the head of the list beside the player. Left empty, it is not drawn.' },
    // …and the frame's pink `Follow ↗` beside the stage's title (1440 and 768; section call *Video (4)* (3)): a link to `channel` on the
    // published page, a label with no address, not drawn when emptied.
    // It measures 103 (113 / 103: a one-line pill that only squeezes the title column), held to 16 by judgement, View all's.
    // Midcentury's layout 2 (section 4) draws it as its rust `Follow →` and Headliner's (section 4) as its orange `Follow ↗`, on the same terms.
    { k: 'followCta', l: 'Follow button', d: VIDEO2_PAPERBACK.followCta, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] }, chars: { Paperback: [null, 16], Midcentury: [null, 16], Headliner: [null, 16], Backline: [null, 16], Lattice: [null, 16] },
      hint: { '*': 'The pink button beside the playing video’s title (not drawn on a phone). It goes to the List link address on the published '
          + 'page. Left empty, it is not drawn.',
        Midcentury: 'The button beside the playing video’s title (not drawn on a phone). It goes to the List link address on the published '
          + 'page. Left empty, it is not drawn.',
        Lattice: 'The button between four corner marks, beside the playing video’s title (not drawn on a phone). It goes to the List link address on '
          + 'the published page. Left empty, it is not drawn.',
        Backline: 'The button beside the playing video’s title (not drawn on a phone). It goes to the List link address on the published '
          + 'page. Left empty, it is not drawn.',
        Headliner: 'The button beside the playing video’s title (not drawn on a phone). It goes to the List link address on the published '
          + 'page. Left empty, it is not drawn.' } },
    // Layout 2: where View All goes on the published page. VideosField fills
    // it with the first channel an oEmbed answer names while the key is
    // absent; an emptied box stays empty.
    { k: 'channel', l: 'List link address', type: 'url', d: '', in: [1],
      hint: { '*': 'Where View All goes on the published page: your YouTube channel. It fills itself in from '
          + 'your videos’ channel; change it to any page, or empty it to leave View All a label.',
        Paperback: 'Where View All and Follow go on the published page: your YouTube channel. It fills itself in from your videos’ '
          + 'channel; change it to any page, or empty it to leave both labels.',
        Lattice: 'Where View All and Follow go on the published page: your YouTube channel. It fills itself in from your videos’ '
          + 'channel; change it to any page, or empty it to leave both labels.',
        Backline: 'Where View All and Follow go on the published page: your YouTube channel. It fills itself in from your videos’ '
          + 'channel; change it to any page, or empty it to leave both labels.',
        Midcentury: 'Where View All and Follow go on the published page: your YouTube channel. It fills itself in from your videos’ '
          + 'channel; change it to any page, or empty it to leave both labels.' } },
  ],
  // The fourth list-shaped content with a structured editor, and the one that
  // replaced a flattened key set (t1n/t1p/…) rather than a textarea: `tiers` is
  // an array of { name, price, tags, blurb, feats } maintained by TiersField.
  // It follows the `songs` rule — one key, one shape — so an absent key means
  // the seeded TIERS, an emptied array means no packages, and there is no null
  // sentinel. The tags are layout 1's filter row, the repertoire's rule; layout 2
  // names the packages themselves in its chip row and reads no tags at all.
  pricing: [
    // Paperback's layout 1 (QA round 1, session 5): the frame's script over the heading (JP-233 `Pricing`) and the words round the star badge's ring
    // (JP-224), seeded with the frame's, uncased, each not drawn when emptied. Measured (limits.mjs pricing --themes=6 --designs=0, session 5): eyebrow 17 (the head's
    // 665 x 30 box at desktop; 75 at tablet, 41 at phone), ring 29 (one lap's arc unsqueezed, the same at 768 and 390; the seed's 11 fits twice over, which is why a phrase of 11 or fewer is laid twice).
    // Backline's layout-1 section eyebrow (JP-196, EYEBROWS). 34: one line at 390.
    // Headliner's (JP-203) 45: one line at 390 (limits.mjs --themes=7 --designs=0, 2026-12-01).
    // One entry for the three templates (QA round 1's merge with Backline's round 3 and Headliner's QA): `in`, `chars` and the hint are per template;
    // Paperback's is a script over the heading, uncased and not drawn when emptied, seeded `Pricing` like the others.
    // Lattice's layout-1 `[ 006 ] —— Pricing` (JP-243): 25.
    // Midcentury's layout-1 `■ Pricing` over the heading (section 7, EYEBROWS); cap 36, one line at 390.
    // Paperback's layout 2 (section 7) draws it too, a script with a sparkle over the heading, seeded `pricing` as its frame types it. Cap 43
    // (desktop 60, tablet 88, mobile 43), one line.
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 7) draws it after the three shapes over the heading, seeded `Pricing`.
    // Headliner's layout 2 (plans/headliner/layout-2.md, section 7) draws it after the block arrow over the heading, seeded `Pricing`.
    // Backline's layout 2 (plans/backline/layout-2.md, section 7) draws it after `№ —` over the heading, seeded `Pricing`: 60, one line at 390 (desktop 91, tablet 133).
    // Lattice's layout 2 (plans/lattice/layout-2.md, section 7) draws it as `[ 002 ] —— Pricing` over the heading, the number the page's (`EYEBROW2_NO`): 36, one line at 390 (desktop 65, tablet 114).
    { k: 'eyebrow', l: 'Section label', d: 'Pricing', in: { Backline: [0, 1], Headliner: [0, 1], Lattice: [0, 1], Paperback: [0, 1, 2], Midcentury: [0, 1], '*': [] }, chars: { Backline: [34, 60], Headliner: [45, 59], Lattice: [25, 36], Paperback: [17, 43, 31],
        // Midcentury layout 1 measured 2026-12-14 (limits.mjs pricing --themes=9 --designs=0): 36, one line at 390.
        // Layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 50, one line beside the three shapes at 390 (desktop 72, tablet 114).
        Midcentury: [36, 50] },
        // Headliner layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 59, one line beside the arrow at 390 (desktop 78, tablet 112).
      hint: { '*': 'The words beside the section number over the heading. The number follows the section’s place on the page. Left empty, '
          + 'neither is drawn.',
        Backline: 'The small words over the heading, after the section’s number (layout 1, which follows its place on the page) or the № sign (layout 2). Left empty, neither the mark nor the words are drawn.',
        Headliner: 'The small words over the heading, after the orange dash (layout 1) or the black arrow (layout 2). Left empty, neither the mark nor the words are drawn.',
        Midcentury: 'The small words over the heading, after the square (layout 1) or the three shapes (layout 2). Left empty, neither the mark nor the words are drawn.',
        Paperback: 'The handwritten line over the heading. Left empty, it is not drawn.' } },
    // Paperback's layout 2 (section call 7 (4)) draws the same badge at 0.75 on the Featured package's card, its ring at every width.
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 7) prints the same key flat, in the navy tag on the Featured package's corner.
    // Its cap there, 26, is measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): one line in half the card's width at 390 (desktop 45, tablet 73).
    // Headliner's layout 2 (plans/headliner/layout-2.md, section 7) prints it flat too, in the orange tag: 33, measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright),
    // one line in half the card's width at 390 (desktop 45, tablet 72).
    { k: 'badgeRing', l: 'Badge ring text', d: PRICING_RING_PAPERBACK, in: { Paperback: [0, 1], Midcentury: [1], Headliner: [1], Lattice: [1], '*': [] }, chars: { Midcentury: [29, 26, 29, 29, 29, 29], Headliner: [29, 33, 29, 29, 29, 29], Lattice: [29, 19, 29, 29, 29, 29], '*': [29, 29, 29, 29, 29, 29] }, stamp: 'fit',
      hint: { '*': 'The words round the star badge on the second package, in capitals; they repeat round the ring while they fit twice. Shown at tablet and phone width: the desktop badge is a plain ring. Left empty, the ring is bare.',
        Midcentury: 'The small tag on the corner of the plan card, shown on the package ticked Featured. Left empty, the tag is not drawn.',
        Headliner: 'The small orange tag on the corner of the plan card, shown on the package ticked Featured. Left empty, the tag is not drawn.',
        Lattice: 'The small orange tag on the corner of the plan card, shown on the package ticked Featured. Left empty, the tag is not drawn.',
        Paperback: 'The words round the star badge, in capitals; they repeat round the ring while they fit twice. Layout 1 puts the badge on the second package and rings it at tablet and phone width; layout 2 puts it on the package ticked Featured and rings it at every width. Left empty, the ring is bare.' } },
    { k: 'heading', l: 'Heading', d: "Choose the set that's right for your night", in: [0, 1, 2],
      chars: { Retro: [42, 42, 44], Lime: [50, 42, 37], Grunge: [55, 44, 41], Editorial: [42, 42, 25],
        Pop: [48, 42, 28],
        // Lattice layout 1 measured: 32 (the seed's four lines at 390 are the frame's, and prose of 33 takes a fifth),
        // so the seed's own 42 is the floor, as the gallery's and the bio's heads. Layouts 2-4: Pop's, provisional.
        // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 31, one line at 1440 (tablet 45, mobile 41 over two lines).
        Lattice: [42, 31, 28],
        // Paperback layout 1 measured 2026-11-21 (limits.mjs pricing --themes=6 --designs=0 --upright): 46 (the seed's 42 fits); layouts 2-4 Pop's.
        // Paperback layout 2 measured 2026-12-15 (limits.mjs pricing --themes=6 --designs=1 --upright, the Featured row): 33 (desktop 48, tablet 36, mobile 33).
        // Paperback layout 3 measured 2026-12-29 (limits.mjs pricing --themes=6 --designs=2 --upright): 29, two lines beside the seal at 390 (desktop 32, tablet 33).
        Paperback: [46, 33, 29],
        // Headliner layout 1 measured 2026-11-23 (limits.mjs pricing --themes=7 --designs=0): 24 (42 / 36 / 24 at 1440 / 768 / 390; the seed's 21 fits); layouts 2-3 Grunge's, written out.
        // Headliner layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 38, two lines at 390 and at 1440 (user call; desktop 54 in two lines, 28 in one), one at 768 (40).
        Headliner: [24, 38, 41],
        // Backline layout 1 measured 2026-11-25 (limits.mjs pricing --themes=8 --designs=0 --upright): 45 (45 / 45 / 45 at the three widths: the head is three lines at an 8.2 em measure and the cap is the page's 3-line fill; the seed's 43 fits); layouts 2-3 Pop's.
        // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 31, two lines at 390 (desktop 42 in two, tablet 34 in one); the seed's 29 fits.
        Backline: [45, 31, 28],
        // Midcentury layout 1 measured 2026-12-14 (limits.mjs pricing --themes=9 --designs=0): 42 (45 / 44 / 42; a 43rd letter takes a fourth line at 390), the seed's own;
        // layouts 2-3 Headliner's, what `specAt` read before, written out.
        // Layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 29, two lines at 390 and one at 768 (desktop 39, tablet 30, mobile 29).
        Midcentury: [42, 29, 41] },
      hint: 'Layouts 1, 2 and 3 only. Layout 4 is a stack of service rows and heads them with '
          + 'the package names alone, so it draws no title.' },
    { k: 'tiers',   l: 'Packages', type: 'tiers', max: 6,
      // Session 4 of the character-limits pass: a package's tags are chips (twice
      // the longest seed of any design, since a stored list keeps it at every
      // layout) and its features one a line, their count bound at layout 4 alone.
      cols: {
        name: { Retro: [19, 18, 53, 16], Lime: [30, 28, 42, 23], Grunge: [40, 34, 51, 25], Editorial: [22, 18, 27, 16],
          Pop: [16, 16, 30, 18],
          // Layout 1 measured 15 (desktop 17, tablet 15, mobile 17); the seed's 16 (The Festival Set) is the floor.
          // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 22, one line at 390 (desktop 45, tablet 60).
          Lattice: [16, 22, 30, 18],
          // Paperback layout 1 measured 29 (desktop 37, tablet 29, mobile 30); the rest Pop's.
          // Paperback layout 2 measured 26 (desktop 32, tablet 58, mobile 26), the shown package's name, one line.
          // Paperback layout 3 measured 2026-12-29 (limits.mjs pricing --themes=6 --designs=2 --upright) with --extra-lines=tiers.name: 32, two lines at 1440 and 390 (tablet 48); one line holds 17.
          Paperback: [29, 26, 32, 18],
          // Headliner layout 1 measured 31 (desktop 40, tablet 31, mobile 32: a second line of the name beside the `/ event`
          // unit, JP-212, whose space cost one character); layouts 2-4 Grunge's.
          // Layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 30, one line at 390 (desktop 41, tablet 65).
          Headliner: [31, 30, 51, 25],
          // Backline layout 1 measured 25 (desktop 39, tablet 25, mobile 25: one line after `Admit one · ` and beside `No. 001`, JP-185; 43 while the name stood alone); the rest Pop's.
          // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 24, one line at 390 (desktop 35, tablet 54).
          Backline: [25, 24, 30, 18],
          // Midcentury layout 1 measured 2026-12-14 (limits.mjs pricing --themes=9 --designs=0) with --extra-lines=tiers.name: 33 (desktop 60, tablet 114, mobile 33; about 19 letters a line
          // beside the shape at 390, so two or three lines, inside the shape's 92); layouts 2-4 Headliner's, as specAt read them before.
          // Layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 22, one line at 390 (desktop 31, tablet 48).
          Midcentury: [33, 22, 51, 25] },
        // `num` is the first number run, the big numeral: a price of digits alone
        // sets whole in it, so it is measured apart from the total (`chars`, the
        // price with its small tail). User call, 2026-11-06. The numeral's cap is
        // one number per template, the tightest layout's (the deck at 768: Retro 5,
        // Lime 10, Grunge 11, Editorial 8, Pop 7), so a price typed at layout 2, 3
        // or 4 cannot be one the deck then cuts (JP-168, user call, 2026-11-11);
        // what is stored over it renders cut to a `…`, clampNumeral().
        price: { chars: { Retro: [8, 33, 31, 25], Lime: [12, 35, 25, 29], Grunge: [14, 35, 30, 34], Editorial: [11, 33, 27, 20],
          Pop: [10, 34, 25, 23],
          // Layout 1 measured 9 (one run in the display face, a range's tail wrapping at its spaces); the rest Pop's.
          // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 15, one line at 390 (desktop 21, tablet 32).
          Lattice: [9, 15, 25, 23],
          // Paperback layout 1 measured 10 (desktop 10, tablet 12, mobile 17: one run in the display face, a tail wrapping at its spaces).
          // Paperback layout 2: 17, a range in two lines (`--extra-lines=tiers.price`: desktop 21, tablet 43; one line holds 8 at 390).
          // Paperback layout 3 measured 2026-12-29 (limits.mjs pricing --themes=6 --designs=2 --upright), over two lines (`--extra-lines=tiers.price --no-floor=tiers.price`): 15 (desktop 17, tablet 16, mobile 15),
          // held to 17, a range of two five-figure sums (`£12,500 – £18,000`), which sets in two lines at every width; wordier prices of 16 and 17 take a third
          // at 768 and 390, so `--check` takes `--extra-lines=tiers.price:2`.
          Paperback: [10, 17, 17, 17],
          // Headliner layout 1 measured 6 (desktop 6, tablet 10, mobile 16: one run in the display face, a tail wrapping at its spaces); layouts 2-4 Grunge's.
          // Layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 10, one line at 390 (desktop 16, tablet 25).
          Headliner: [6, 10, 30, 34],
          // Backline layout 1 measured 7 (desktop 7, tablet 9, mobile 15: one run in TT2020 at 96 / 60 / 38, a tail wrapping at its spaces); the rest Pop's.
          // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 14 over two lines at 390 (`--extra-lines=tiers.price`; one line holds 7 there beside the stamp, 14 at 1440).
          Backline: [7, 14, 25, 23],
          // Midcentury layout 1 measured 2026-12-14 (limits.mjs pricing --themes=9 --designs=0): 9 (desktop 9, tablet 26, mobile 15: one run at 76 / 48 / 38, a tail wrapping at its spaces); layouts 2-4 Headliner's.
          // Layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 9, one line at 390 (desktop 13, tablet 21).
          Midcentury: [9, 9, 30, 34] },
          // Lattice's numeral is layout 1's 9 (measured: desktop 9, tablet 10, mobile 12) held to Pop's 7, the tightest of
          // the placeholder layouts' provisional rows, so a price typed at layout 2, 3 or 4 is not one the deck then cuts.
          num: { Retro: 5, Lime: 10, Grunge: 11, Editorial: 8, Pop: 7, Lattice: 7,
            // Paperback layout 1 measured 9 / 11 / 14 (the card's box); held to Pop's 7 as Lattice's is, layouts 2-4 being unmeasured.
            Paperback: 7,
            // Headliner layout 1 measured 6 / 9 / 14 (the card's box at 1440 is the tightest), held at 6, under Pop's 7, so a price typed at layouts 2-4 is not one the deck then cuts.
            Headliner: 6,
            // Midcentury layout 1 measured 9 / 24 / 13, held at the 6 it read before (Headliner's), so a price typed at layouts 2-4 is not one the deck then cuts.
            Midcentury: 6 } },
        // Lattice layout 1 measured: an item 42 at 390 (so the shared 26 holds), and three tags a package (a fourth chip
        // wraps the 390 row's second line).
        tags: { list: ',', chars: { Retro: [12, null, 12, 12], Lattice: [26, null, 26, 26], '*': [26, null, 26, 26] },
          count: { Retro: [4, null, 5, 6], Pop: [3, null, 4, 5], Lattice: [3, null, 4, 5], Paperback: [3, null, 4, 5],
          // Headliner layout 1: the seed's three tags a package is the floor (the chip row is the union of every package's, so the row wraps before a package's own count does).
          Headliner: [3, null, 4, 5],
          // Backline layout 1: three tags a package, measured (the tab row at 390 wraps its second line at a fourth); the rest Pop's.
          Backline: [3, null, 4, 5],
          // Midcentury layout 1: the seed's three tags a package is the floor (the tab row is the union of every package's and wraps, or drops
          // under the head whole, by design); layouts 2-4 the '*' row it read before.
          Midcentury: [3, null, 4, 5], '*': [4, null, 4, 5] } },
        blurb: 160,
        feats: { list: '\n', chars: { Retro: [24, 24, 24, 59], Grunge: [25, 24, 24, 62], Editorial: [25, 24, 24, 60],
          // Paperback layout 1 measured 35 (desktop 45, tablet 35, mobile 36); layout 2 53 (desktop 81, tablet 128, mobile 53).
          // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 57, one line at 390 (desktop 86, tablet 135).
          Pop: [26, 24, 24, 62], Lattice: [24, 57, 24, 62], Paperback: [35, 53, 28, 57],
          // Headliner layout 1 measured 40 (desktop 51, tablet 40, mobile 41: the row's text beside its numeral); the rest the shared row.
          // Backline layout 1 measured 34 (desktop 45, tablet 34, mobile 34: a feature beside its drawn cross, one line); the rest Pop's.
          // Headliner layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 62, one line at 390 (desktop 94, tablet 146).
          // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 48, one line at 390 (desktop 73, tablet 114).
          Backline: [34, 48, 24, 62], Headliner: [40, 62, 24, 62],
          // Midcentury layout 1 measured 2026-12-14 (limits.mjs pricing --themes=9 --designs=0): 31 (desktop 43, tablet 74, mobile 31: one hairlined row); the rest '*''s.
          // Layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 66, one line at 1440 (tablet 103, mobile 85 over two lines).
          Midcentury: [31, 66, 24, 62], '*': [24, 24, 24, 62] },
          // Paperback layout 2 (section 7): eight features, the most the frame's column holds at its own height at all three widths (one line
          // each; 236 / 198 / 218 tall); a ninth grows the card. The other designs keep 15 (layout 4's 5).
          // Midcentury layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): nine, the rows the 768 and 390 cards hold in the frames' heights (desktop 16).
          // Headliner layout 2: eight, the rows the 1440 and 768 cards hold in the frames' heights (nine at 390).
          // Backline layout 2: nine, the rows the 768 card holds in the frame's height (ten at 1440 and 390).
          // Lattice layout 2: eleven, the rows the 1440 card holds in the frame's height (twelve at 768, thirteen at 390).
          count: { Paperback: [15, 8, 6, 5], Midcentury: [15, 9, 15, 5], Headliner: [15, 8, 15, 5], Backline: [15, 9, 15, 5], Lattice: [15, 11, 15, 5], '*': [15, 15, 15, 5] } },
        // Paperback's layout-2 length line over the plan (`tierCols`, section call 7 (4)); no other design prints it.
        // Measured 54 (desktop 88, tablet 152, mobile 54), one line beside the trophy.
        // Midcentury's layout 2 prints it too, beside the small arch at the card's head: 47, measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1), one line at 390 (desktop 81, tablet 124).
        // And Headliner's, beside the package's number: 59, measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright), one line at 390 (desktop 104, tablet 162).
        // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 42, one line beside the seeded `Rate card 02` at 390 (desktop 79, tablet 129).
        // And Lattice's, beside the package's number. Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 38, one line at 390 (desktop 66, tablet 102).
        length: { Lattice: [null, 38, null, null], Paperback: [null, 54, 35, null], Midcentury: [null, 47, null, null], Headliner: [null, 59, null, null], Backline: [null, 42, null, null] },
      },
      hint: { Headliner: 'Tags become the filter tabs above the packages in layouts 1 and 3. Layout 2 shows one package at a time: it '
          + 'opens on the package ticked Featured (else the first), which alone carries the corner tag, numbers it by its place in this '
          + 'list, and names them all in a row of pills a visitor picks from; it prints no tags, and only it prints a package’s '
          + 'Length, at the card’s head. Layout 3 starts '
          + 'the packages tagged Duo, and layout 2 starts the Wedding Set at £1,200 with its own features; once you edit the list, it is '
          + 'the same at every layout. Layout 4 prints the tags and the features on the package itself. In layouts 1, 2 and 3, whatever '
          + 'comes before the price’s first digit — a £, or a word like From — prints beside it, and so does whatever follows its '
          + 'first number, such as the second half of a range. Tick Featured to give a package layout 3’s Featured badge; with none '
          + 'ticked, it goes to the last package on show.',
        Lattice: 'Tags become the filter tabs above the packages in layouts 1 and 3. Layout 2 shows one package at a time: it '
          + 'opens on the package ticked Featured (else the first), which alone carries the corner tag, numbers it by its place in this '
          + 'list, and names them all in a row of boxes a visitor picks from; it prints no tags, and only it prints a package’s '
          + 'Length, at the card’s head. Layout 3 starts '
          + 'the packages tagged Duo, and layout 2 starts the Wedding Set at £1,200 with its own features; once you edit the list, it is '
          + 'the same at every layout. Layout 4 prints the tags and the features on the package itself. In layouts 1, 2 and 3, whatever '
          + 'comes before the price’s first digit — a £, or a word like From — prints beside it, and so does whatever follows its '
          + 'first number, such as the second half of a range. Tick Featured to give a package layout 3’s Featured badge; with none '
          + 'ticked, it goes to the last package on show.',
        Backline: 'Tags become the filter tabs above the packages in layouts 1 and 3. Layout 2 shows one package at a time: it '
          + 'opens on the package ticked Featured (else the first), numbers its rate card by its place in this '
          + 'list, and names them all in a row of chips a visitor picks from; it prints no tags, and only it prints a package’s '
          + 'Length, at the card’s head. Layout 3 starts '
          + 'the packages tagged Duo, and layout 2 starts the Wedding Set at £1,200 with its own features; once you edit the list, it is '
          + 'the same at every layout. Layout 4 prints the tags and the features on the package itself. In layouts 1, 2 and 3, whatever '
          + 'comes before the price’s first digit — a £, or a word like From — prints beside it, and so does whatever follows its '
          + 'first number, such as the second half of a range. Tick Featured to give a package layout 3’s Featured badge; with none '
          + 'ticked, it goes to the last package on show.',
        Midcentury: 'Tags become the filter tabs above the packages in layouts 1 and 3. Layout 2 shows one package at a time: it '
          + 'opens on the package ticked Featured (else the first), which alone carries the corner tag, and names the others in a row '
          + 'of pills a visitor picks from; it prints no tags, and only it prints a package’s Length, at the card’s head. Layout 3 starts '
          + 'the packages tagged Duo, and layout 2 starts the Wedding Set at £1,200 with its own features; once you edit the list, it is '
          + 'the same at every layout. Layout 4 prints the tags and the features on the package itself. In layouts 1, 2 and 3, whatever '
          + 'comes before the price’s first digit — a £, or a word like From — prints beside it, and so does whatever follows its '
          + 'first number, such as the second half of a range. Tick Featured to give a package layout 3’s Featured badge; with none '
          + 'ticked, it goes to the last package on show.',
        Paperback: 'Tags become the filter chips above the packages in layouts 1 and 3. Layout 2 shows one package at a time: it '
          + 'opens on the package ticked Featured (else the first), which alone carries the star badge, and names the others in a row '
          + 'of pills a visitor picks from; it prints no tags. Layouts 2 and 3 print a package’s Length. Layout 3 '
          + 'starts four packages of its own, and layout 2 starts the Wedding Set at £1,200 with its own features; once you edit the list, it is '
          + 'the same at every layout. Layout 4 prints the tags and the features on the package itself. In layouts 1, 2 and 3, whatever '
          + 'comes before the price’s first digit — a £, or a word like From — prints beside it, and so does whatever follows its '
          + 'first number, such as the second half of a range. Tick Featured to give a package layout 3’s yellow row and its trophy; with none '
          + 'ticked, no row is yellow.',
        '*': 'Tags become the filter chips above the packages in layouts 1 and 3. '
          + 'Layout 3 starts the packages tagged Duo where the other layouts '
          + 'have Solo, and layout 1 in Lime, Grunge, Editorial and Pop starts them on Private Event, '
          + 'Club Night and Festival; once you edit the list, it is the same at every layout.'
          + ' Layout 2 shows one package at a '
          + 'time and names them in its own chip row, so it reads no tags. Layout 4 has no '
          + 'filter: it prints the tags and the features on the package itself. In layouts 1, 2 '
          + 'and 3, whatever comes before the price’s first digit — a £, or a word like From — '
          + 'prints small beside it, and so does whatever follows its first number, such as the '
          + 'second half of a range. Tick Featured '
          + 'to give a package layout 3’s Featured badge; with none ticked, it goes to the last '
          + 'package on show.' } },
    { k: 'unit',    l: 'Price unit', d: PRICE_UNIT,
      // Backline's layout 1 draws no unit: no master prints one, and the card's top row holds the ticket words, the plan's name and its number (JP-185), so the unit has no seat there (layouts 2-4 are placeholders).
      in: { Backline: [1, 2, 3], '*': [0, 1, 2, 3] },
      chars: { Retro: [7, 37, 32, 69], Lime: [13, 40, 28, 88], Grunge: [15, 41, 33, 98], Editorial: [12, 37, 29, 53],
        Pop: [11, 39, 27, 51],
        // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 45, on the line under the price at 390 (desktop 79, tablet 128); the rest Pop's.
        Backline: [11, 45, 27, 51],
        // Layout 1 measured 29 (desktop 37; tablet and mobile 29): the unit stands in the card's top row, right-aligned.
        // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 43, beside the price or on a line under it at 390 (desktop 61, tablet 96).
        Lattice: [29, 43, 27, 51],
        // Paperback layout 1 measured 11 (desktop 11, tablet 17, mobile 17): the unit stands in the card's top row, right-aligned.
        // Paperback layout 2 measured 25 (desktop 78, tablet 146, mobile 25): beside the price, at its foot.
        // Paperback layout 3 measured 2026-12-29 (limits.mjs pricing --themes=6 --designs=2 --upright): 11, one line over the price at 768 and 390 (17 beside it at 1440).
        Paperback: [11, 25, 11, 39],
        // Headliner layout 1 measured 16 (desktop 16, tablet and mobile 50): the unit stands in the card's top row beside the name; layouts 2-4 Grunge's.
        // Headliner layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 33, beside the price or on a line under it at 390 (desktop 61, tablet 118).
        Headliner: [16, 33, 33, 98],
        // Midcentury layout 1 measured 2026-12-14 (limits.mjs pricing --themes=9 --designs=0): 33 (desktop 45, tablet 76, mobile 33): one line after the blurb; layouts 2-4 Headliner's.
        // Layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 52, one line of the card at 390, where it drops under a long price (desktop 74, tablet 116).
        Midcentury: [33, 52, 33, 98] },
      hint: 'Printed after the price in layouts 1, 2 and 3. Layout 4 stands it above the price '
          + 'instead, as the kind of booking being priced, and drops a leading slash.' },
    // Backline's layout-1 ticket (JP-185, TICKET_BACKLINE): the words before each package's name and before its number,
    // uncased (the capitals are CSS), each not drawn when emptied.
    // Caps (limits.mjs pricing --themes=8 --designs=0 --upright, 2026-11-28): the three texts share one line. Beside the seeds the words read 19 and
    // the number label 15; they are held to 14 and 8 so that both with a name at its 25 stay on two lines.
    { k: 'admitLabel', l: 'Ticket words', d: TICKET_BACKLINE.admitLabel, in: { Backline: [0], '*': [] }, chars: 14,
      hint: 'Printed at the top of every package, before its name. Left empty, only the name is printed.' },
    { k: 'noLabel', l: 'Ticket number label', d: TICKET_BACKLINE.noLabel, in: { Backline: [0], '*': [] }, chars: 8,
      hint: 'Printed before each package’s number, which counts its place in your list. Left empty, neither is printed.' },
    // Backline's layout-2 card (plans/backline/layout-2.md, section 7; PRICING2_BACKLINE), read at design 1 alone: the words before its number, and the rating
    // stamp's three texts, pricing's own as the media's are its own; all three emptied, no stamp.
    // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 37, one line beside the seeded length at 390 (desktop 74, tablet 123); the stamp's 10 / 12 / 5 are its arcs' and its middle's.
    { k: 'rateLabel', l: 'Rate card label', d: PRICING2_BACKLINE.rateLabel, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 37] },
      hint: 'Printed at the top of the plan card, before the package’s number, which counts its place in your list. Left empty, neither is printed.' },
    { k: 'stampLead', l: 'Stamp, first words', d: PRICING2_BACKLINE.stampLead, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 10] }, stamp: true,
      hint: 'The first words round the stamp on the plan card, in capitals. Empty all three stamp lines and the stamp is not drawn.' },
    { k: 'stampTail', l: 'Stamp, second words', d: PRICING2_BACKLINE.stampTail, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 12] }, stamp: true,
      hint: 'The second words round the stamp, in capitals. Left empty, they are not drawn.' },
    { k: 'stampNote', l: 'Stamp, middle', d: PRICING2_BACKLINE.stampNote, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 5] }, stamp: true,
      hint: 'The words in the middle of the stamp, as typed. Left empty, they are not drawn.' },
    // Paperback's layout-3 seal (plans/paperback/layout-3.md, section 7; user call, 2026-12-29), at 768 and 390 alone, as its frames draw it.
    { k: 'ringText', l: 'Badge ring text', d: PRICING3_PAPERBACK.ringText, in: { Paperback: [2], '*': [] }, chars: 30, stamp: 'fit',
      hint: 'The words round the vinyl badge, in capitals. The badge shows on a tablet and a phone only. Left empty, the ring is bare.' },
    { k: 'badgeMode', l: 'Badge', type: 'select', d: 'rotating', opts: BADGE_MODES, in: { Paperback: [2], '*': [] },
      hint: 'Show the round badge turning, show it still, or hide it. On a tablet and a phone only: the desktop page has no badge.' },
    { k: 'intro',   l: 'Intro line', type: 'area', d: PRICING_INTRO_3, in: [2],
      chars: [null, null, 240],
      hint: 'A line under the heading. Layout 3 only.' },
    { k: 'offer',   l: 'Special offer text', d: PRICING_OFFER, in: [2],
      chars: { Retro: [null, null, 63], '*': [null, null, 59] },
      hint: 'A short line beside the filter chips, such as a discount. Layout 3 only. '
          + 'Empty it to drop the line.' },
    { k: 'quote',   l: 'Quote', type: 'area', def: 'pricingQuote', in: [1],
      chars: [null, 260],
      hint: 'A line of praise beside the plan. Layout 2 only.' },
    // Layout 2's credit row under the quote and the line beside its pill, all
    // seeded with the frame's own copy. Every one is emptiable and drops what
    // it fills; the row goes when all three of its fields are empty. Lime's
    // layout 2 draws all five as well (the pill's label and its line since
    // JP-036). None of the five names a layout in its label: the panel
    // lists them at layout 2 alone. The hints say where instead.
    // Paperback's layout 2 (section 7) draws no faces, no line beside its pill, no features heading and no small print: the four leave it.
    { k: 'images',  l: 'Reviewer photos', type: 'images', max: 3, aspect: [1, 1], in: { Paperback: [], Midcentury: [], Headliner: [], Backline: [], Lattice: [], '*': PRICING_CREDIT },
      hint: 'Small faces under the plan card’s quote.' },
    { k: 'reviews', l: 'Review count', d: PRICING_REVIEWS, in: PRICING_CREDIT,
      // Paperback layout 2 (section 7) measured 46 (desktop 97, tablet 130, mobile 46): the stars line, with the rating.
      // Midcentury layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 47 (desktop 74, tablet 118); the stars line wraps where the rating is long too.
      // Headliner layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 65 (desktop 102, tablet 160).
      // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 58 (desktop 88, tablet 137).
      chars: { Retro: [null, 54], Paperback: [null, 46], Midcentury: [null, 47], Headliner: [null, 65], Backline: [null, 58],
        // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 44, one line with the seeded rating at 390 (desktop 61, tablet 103).
        Lattice: [null, 44], '*': [null, 55] },
      hint: 'In the credit row under the quote, after the stars.' },
    { k: 'rating',  l: 'Rating', d: PRICING_RATING, in: PRICING_CREDIT,
      // Paperback layout 2 (section 7) measured 39 (desktop 88, tablet 123, mobile 39).
      // Midcentury layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 40 (desktop 67, tablet 111).
      // Headliner layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 58 (desktop 95, tablet 153).
      // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 46 (desktop 76, tablet 126).
      chars: { Paperback: [null, 39], Midcentury: [null, 40], Headliner: [null, 58], Backline: [null, 46],
        // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 31, one line with the seeded count at 390 (desktop 54, tablet 90).
        Lattice: [null, 31], '*': [null, 47] },
      hint: 'The five stars beside it are drawn while this is filled.' },
    // Paperback's layout-2 pills under the stars line (plans/paperback/layout-2.md, section call 7 (3)): the frame's `↻ Per event` and
    // `⚡︎ Custom brief`, a comma list of the artist's words; the glyph and the colour go by place (cyan and ↻, yellow and ⚡, repeating).
    // The same whichever package is shown. Emptied, the row is not drawn.
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 7) draws the same list as square chips, brown with the arrow and clay with the bolt.
    { k: 'perks', l: 'Highlights', type: 'area', d: PRICING2_PAPERBACK.perks, list: ',', in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      // Measured 50 an item (desktop open, tablet 208, mobile 50: one pill on the row). Three is the user's call; the third wraps to a
      // second row at 390.
      // Midcentury layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 40 a chip, one line at 390 (desktop 81, tablet 90); three chips make a second row at 390.
      // Headliner layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 51 a pill, one line at 390.
      // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 42 a chip, one line at 390 (desktop 88).
      // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 31 a box, one line at 390 (desktop 65, tablet 72).
      chars: { Paperback: [null, 50], Midcentury: [null, 40], Headliner: [null, 51], Backline: [null, 42], Lattice: [null, 31] }, count: 3,
      rows: { placeholder: 'Highlight', add: 'Add highlight' },
      hint: { '*': 'Short pills under the reviews line, one per row. The first is cyan with a turning arrow, the second yellow with a bolt, and so on.',
        Midcentury: 'Short chips under the reviews line, one per row. The first is brown with a turning arrow, the second clay with a bolt, and so on.',
        Headliner: 'Short outlined pills under the reviews line, one per row. The first has a turning arrow, the second a bolt, and so on.',
        Backline: 'Short chips under the reviews line, one per row. The first is dashed with a turning arrow, the second olive with a bolt, and so on.',
        Lattice: 'Short outlined boxes under the reviews line, one per row, each after a small square. The first has a turning arrow, the second a bolt, and so on.' } },
    // Named for its card rather than numbered, so it still reads apart from
    // the package button below.
    // Paperback layout 2 (section 7): 42, the pink pill (desktop 65, tablet 123, mobile 42), one line.
    { k: 'cta',     l: 'Plan button', d: PRICING_CTA, in: PRICING_CARD,
      // Midcentury layout 2 measured 2026-12-17 (limits.mjs pricing --themes=9 --designs=1): 37, one line beside the arrow at 390 (desktop 62, tablet 99).
      // Headliner layout 2 measured 2026-12-20 (limits.mjs pricing --themes=7 --designs=1 --upright): 47, one line beside the arrow at 390 (desktop 81, tablet 131).
      // Backline layout 2: measured 2026-12-22 (limits.mjs pricing --themes=8 --designs=1 --upright): 39, one line beside the arrow at 390 (desktop 55, tablet 88).
      chars: { Retro: [null, 40], Lime: [null, 39], Grunge: [null, 40], Editorial: [null, 23], Pop: [null, 27], Paperback: [null, 42], Midcentury: [null, 37], Headliner: [null, 47], Backline: [null, 39],
        // Lattice layout 2 measured 2026-12-24 (limits.mjs pricing --themes=5 --designs=1 --upright): 33, one line beside the arrow at 390 (desktop 59, tablet 90).
        Lattice: [null, 33] },
      hint: 'The pill under the price on layout 2’s plan card. Empty it to drop the pill.' },
    { k: 'note',    l: 'Note beside plan button', d: PRICING_NOTE, in: { Paperback: [], Midcentury: [], Headliner: [], Backline: [], Lattice: [], '*': PRICING_CARD },
      chars: { Retro: [null, 54], Paperback: [null, 54], '*': [null, 55] },
      hint: 'Layout 2 only. A phone stacks it under the pill.' },
    // JP-095 (a): the label over the plan card's features, in the frame's
    // capitals. Drawn while the package has features, as the list is. Layout
    // 3 prints it over every package's features too (JP-125, 2026-10-09).
    { k: 'featsLabel', l: 'Package features heading', d: PRICING_FEATS_LABEL, in: { Paperback: [], Midcentury: [2], Headliner: [2], Backline: [2], Lattice: [2], '*': [1, 2] },
      chars: { Retro: [null, 48, 57], Lime: [null, 68, 51], Pop: [null, 35, 57], Paperback: [null, 61, 51], '*': [null, 68, 55] },
      hint: 'The label over the features, on layout 2’s plan card and on each of layout 3’s '
          + 'packages. Left empty, it is not drawn.' },
    // JP-125 (user call, 2026-10-09): layout 3's FEATURED badge. Emptied, the
    // badge goes and the featured package keeps its fill.
    { k: 'badgeLabel', l: 'Featured badge', d: PRICING_BADGE, in: { Paperback: [], '*': [2] },
      chars: [null, null, 16],
      hint: 'The badge on layout 3’s featured package. Left empty, it is not drawn; the package '
          + 'stays highlighted.' },
    // Every package's pill (JP-070): layout 4's row pill until then, and
    // layouts 1 and 3 printed the section's unfielded "Book Now". `d` is
    // layout 1's word; sectionVm and EditPanel resolve layouts 3 and 4's.
    { k: 'rowCta',  l: 'Package button', d: 'Book Now', in: [0, 2, 3],
      chars: { Retro: [12, null, 12, 26], Lime: [14, null, 12, 26], Grunge: [16, null, 12, 26],
        Editorial: [9, null, 12, 26], Pop: [10, null, 12, 26],
        // Layout 1 measured 34 (the full-width bar: desktop 42, tablet 34, mobile 35); the rest Pop's.
        Lattice: [34, null, 12, 26],
        // Paperback layout 1 measured 34 (desktop 47, tablet 34, mobile 37): the split pill's label.
        Paperback: [34, null, 12, 26],
        // Headliner layout 1 measured 39 (desktop 50, tablet 40, mobile 39); the rest Grunge's.
        Headliner: [39, null, 12, 26],
        // Backline layout 1 measured 40 (desktop 41, tablet 40, mobile 40: the split pill's label beside its arrow); the rest Pop's.
        Backline: [40, null, 12, 26],
        // Midcentury layout 1 measured 2026-12-14 (limits.mjs pricing --themes=9 --designs=0): 25 (desktop 37, tablet 68, mobile 25: the filled button's label beside its arrow); the rest Headliner's.
        Midcentury: [25, null, 12, 26] },
      hint: 'The pill on every package. Layout 3 starts from “Book” and layout 4 from '
          + '“Start Enquiry”. Layout 2 has its own plan button. Empty it to drop the pill.' },
    { k: 'sub',     l: 'Small print', def: 'pricingSub', in: { Paperback: [0, 3], Midcentury: [0, 2, 3], Headliner: [0, 2, 3], Backline: [0, 2, 3], Lattice: [0, 2, 3], '*': [0, 1, 2, 3] },
      chars: { Retro: [133, 67, 67, 67], Grunge: [53, 67, 63, 67], Pop: [80, 67, 63, 67], Lattice: [85, 67, 63, 67], Paperback: [80, 53, 53, 53],
        // Backline layout 1 measured 81 (desktop 167, tablet 88, mobile 81); the rest Pop's.
        Backline: [81, 67, 63, 67],
        // Midcentury layout 1 measured 2026-12-14 (limits.mjs pricing --themes=9 --designs=0): 82 (desktop 164, tablet 87, mobile 82: the italic line, two lines at 390); the rest '*''s.
        Midcentury: [82, 67, 63, 67], '*': [67, 67, 63, 67] } },
  ],
  // The other list-shaped content type with a structured editor rather than a
  // textarea (see `media` above): `songs` is an array of
  // { title, artist, tags, length }, and SongsField in EncoreBuilder is the
  // repeater that maintains it. An absent key means the seeded SONGS; an
  // emptied array means no songs listed. `sets` is layout 3's set details,
  // { [case-folded tag]: { mood, length } }, maintained by SetsField, which
  // lists the sets the songs' tags make (REP_SETS, repSetsOf()).
  repertoire: [
    // Backline's layout-1 section eyebrow (JP-196, EYEBROWS). 36: one line at 768 too, in the head's left column (390 holds 39).
    // Headliner's (JP-203) 45: one line at 390 (limits.mjs --themes=7 --designs=0, 2026-12-01).
    // Paperback's (QA round 1, JP-218) is a script over the heading, uncased and not drawn when emptied: 12.
    // Lattice's layout-1 `[ 004 ] —— Repertoire` (JP-243): 25.
    // Midcentury's layout-1 `■ Repertoire` over the count (section 5, EYEBROWS): 26, one line at 390 (limits.mjs repertoire --themes=9 --designs=0:
    // 83 / 64 / 26).
    { k: 'eyebrow', l: 'Section label', d: 'Repertoire', in: { Backline: [0], Headliner: [0], Lattice: [0], Paperback: [0, 2], Midcentury: [0], '*': [] }, chars: { Backline: [36], Headliner: [45], Lattice: [25], Paperback: [12, null, 29], Midcentury: [26] },
      hint: { '*': 'The words beside the section number over the heading. The number follows the section’s place on the page. Left empty, '
          + 'neither is drawn.',
        Headliner: 'The small words after the orange dash over the heading. Left empty, the dash and the words are not drawn.',
        Paperback: 'The handwritten line over the heading. Left empty, it is not drawn.',
        Midcentury: 'The small words after the rust square over the heading. Left empty, they are not drawn and the heading stays where it is.' } },
    // No `d`: the heading falls back to the song count, in sectionVm and in
    // the panel alike, so it cannot claim 240 songs over a list of twelve.
    // Layouts 3 and 4 start from their frames' "Curated sets" (JP-070) and
    // "Repertoire" (JP-081) instead, which count nothing. An emptied heading
    // stays empty at every layout.
    // Paperback's layout 1 (QA round 1, session 4): the words round the heart disc's ring (JP-219), uncased, not drawn when emptied; `240+ songs` in the ring
    // is the frame's number, not the count. Its script over the count (JP-218) is the shared `eyebrow` entry above: measured (limits.mjs repertoire --themes=6
    // --designs=0, session 4) 12 (the phone binds; 25 at tablet, where it meets the count, 35 at desktop), ring 29 (the seed's own 29 just fits its arc, 318.9 against 313 at 30).
    { k: 'ringText', l: 'Disc ring text', d: REP_RING_PAPERBACK, in: { Paperback: [0], '*': [] }, chars: 29, stamp: 'fit',
      hint: 'The words round the heart disc, in capitals. Shown at tablet and phone width: the desktop disc is a plain ring. Left empty, the ring is bare. The number is yours: it does not follow the song count.' },
    { k: 'heading', l: 'Heading',
      chars: { Retro: [14, 31, 20, 17], Lime: [11, 32, 19, 15], Grunge: [13, 38, 25, 20], Editorial: [8, 21, 12, 10],
        Pop: [11, 25, 17, 10],
        // Lattice layout 1 measured 2026-11-19 (limits.mjs repertoire --themes=5 --designs=0): 12 at 1440 and 390,
        // 17 at 768. Layout 2 (plans/lattice/layout-2.md, section 5, --extra-lines=heading: it wraps between words): 47, two lines at 390 (149 at 1440,
        // 88 at 768; one line holds 25). Layouts 3-4 are Pop's until their passes.
        Lattice: [12, 47, 17, 10],
        // Paperback layout 1 measured 2026-11-20 (limits.mjs repertoire --themes=6 --designs=0): 13 at 1440 and 768, 14 at 390,
        // the count and the disc beside it. Layout 2 (its section 5, --designs=1): 18, one line at 390 (53 at 1440, 32 at 768), its seed the frame's
        // `Repertoire` with the sparkle and, at 1440 and 768, the count line beside it. Layouts 3-4 are Pop's until their passes.
        // Layout 3 (plans/paperback/layout-3.md, section 5, --designs=2): 15, 390 binding beside the discs, where a longer word sets smaller (42 at 1440, 29 at 768).
        Paperback: [13, 18, 15, 10],
        // Headliner layout 1 measured 2026-11-23 (limits.mjs repertoire --themes=7 --designs=0): 10 at 1440, 14 at 768, 6 at 390 (a seventh letter
        // shrinks the count there, which the word fit allows); the seed's 8 is the floor. Layout 2 (plans/headliner/layout-2.md, section 5,
        // --extra-lines=heading: it wraps between words, as Midcentury's): 42, two lines at 390 (130 at 1440, 80 at 768; one line holds 23).
        // Layouts 3-4 are Grunge's, written out.
        Headliner: [8, 42, 25, 20],
        // Backline layout 1 measured 2026-11-24 (limits.mjs repertoire --themes=8 --designs=0): 15 at 1440, 19 at 768, 13 at 390 (the count wraps and the
        // word fit shrinks it; the seed `240 songs.` is 10). Layout 2 (plans/backline/layout-2.md, section 5, --extra-lines=heading: it wraps between words):
        // 39, two lines at 390 (105 at 1440, 64 at 768). Layouts 3-4 are Pop's until their passes.
        Backline: [13, 39, 17, 10],
        // Midcentury layout 1 measured 2026-12-13 (limits.mjs repertoire --themes=9 --designs=0): 12 at 1440, 15 at 768, 10 at 390 (the count beside
        // the diamonds, fitted to its widest word). Layout 2 (its section 5, --extra-lines=heading: the frame's `Repertoire` is one line, and a longer
        // heading may take a second): 31, 390 binding (61 at 768, 101 at 1440; 18 on one line). Layouts 3-4 are what `specAt` resolved before
        // (Headliner's row), written out.
        Midcentury: [10, 31, 25, 20] } },
    // Paperback's layout 2 (plans/paperback/layout-2.md, section 5): its heading is the frame's `Repertoire` (REP2_PAPERBACK, above's
    // `heading`), so the count moves beside it, `12 songs · requests welcome`: the number the songs drawn (live, those the chips and the
    // search leave), the words after the dot this field, uncased and dropped with the dot when emptied (section call 5 (1)). The first
    // song's ink tag (section call 5 (3)): uncased, not drawn when emptied, the row keeping its yellow. Neither is drawn at 390.
    { k: 'countNote', l: 'Count note', d: REP2_PAPERBACK.countNote, in: { Paperback: [1], '*': [] }, chars: { Paperback: [null, 91] },
      hint: 'The words after the song count beside the heading, as in “12 songs · requests welcome”. The number follows your song list. '
          + 'Not shown at phone width. Left empty, only the count is drawn.' },
    // Measured (limits.mjs repertoire --themes=6 --designs=1): the note 91, where it takes a second line in the room the heading leaves it at
    // 768 (161 at 1440); the tag 17, where it fills the half of the first row it may take at 768 (41 at 1440).
    { k: 'mostLabel', l: 'First song tag', d: REP2_PAPERBACK.mostLabel, in: { Paperback: [1], '*': [] }, chars: { Paperback: [null, 16] },
      hint: 'The black tag on your first song, which the list draws in yellow wherever it falls. Not shown at phone width. '
          + 'Left empty, the tag is not drawn and the song stays yellow.' },
    // `in` is per field, and every layout reads the songs, so the hint says
    // which column each layout leaves out (JP-107): the reviews' date shape.
    // Session 5 of the character-limits pass: a tag is a chip, and at layout 3
    // the key of its set (`c.sets`), so its cap is one number at every layout
    // and template, and a stored tag is never clamped into another key. Its
    // count is how many distinct chips the binding row holds; layout 4 prints
    // no tags and takes the tightest, so a list typed there is not cut elsewhere.
    { k: 'songs',   l: 'Songs', type: 'songs', max: 60,
      cols: {
        title: { Retro: [17, 25, 25, 25], Lime: [44, 24, 17, 22], Grunge: [33, 26, 23, 26], Editorial: 17, Pop: 17,
          // Paperback layout 2 (section 5, --extra-lines=songs.title: the rows hold two lines at 1440 and 768, and 390 wraps by design): 19, a third
          // line at 768 in the first row, beside its tag (64 at 1440, 19 at 390).
          // Layout 3 (section 5): 36 at 768 beside a four-character time; 28 leaves room for a length at its own cap of 10.
          Paperback: [17, 19, 28, 17],
          // Headliner layout 1: the probe reads 37 / 13 / 17 (overlap), under the seed's 17 at 768, so the seed is the floor and a longer title
          // ellipsises in its row. Layout 2 (plans/headliner/layout-2.md, section 5, --extra-lines=songs.title: a long title wraps to a second line
          // by the user's call): 33, 390 binding (139 at 1440, 79 at 768; one line holds 19 at 390). Layouts 3-4 are Grunge's, written out.
          Headliner: [17, 33, 23, 26],
          // Backline layout 1 (--extra-lines=songs.title, the frame wraps a phrase to two lines): 60 at 1440, 18 at 768 (a third line), 20 at 390;
          // the seed's 17 fits. Layout 2 (plans/backline/layout-2.md, section 5, --extra-lines=songs.title: a long title wraps to a second line by the
          // user's call): 30, 390 binding (112 at 1440, 62 at 768). Layouts 3-4 are Pop's 17 written out.
          Backline: [18, 30, 17, 17],
          // Lattice layout 2 (plans/lattice/layout-2.md, section 5, --extra-lines=songs.title: a long title wraps to a second line by the user's call, and
          // the seed's 17 does at 390): 29, 390 binding (86 at 1440, 76 at 768). Layouts 1 and 3-4 are Pop's 17, which `specAt` gave them, written out.
          Lattice: [17, 29, 17, 17],
          // Midcentury layout 1 (section 5, --extra-lines=songs.title: a phrase wraps beside the artist's tag): 61 / 17 / 19, an eighteenth
          // character takes a third line at 768. Layout 2 (its section 5, --extra-lines=songs.title: a long title wraps to a second line
          // by the user's call, and the seed's 17 does at 390): 23, 390 binding (104 at 1440, 60 at 768). Layouts 3-4 Headliner's, written out.
          Midcentury: [17, 23, 23, 26] },
        artist: { Retro: [32, 25, null, 41], Lime: [73, 25, null, 37], Grunge: [74, 25, null, 42],
          Editorial: [35, 25, null, 18], Pop: [18, 25, null, 19],
          // Lattice layout 1: 22 at 768 and 390 (one line beside a 17-character title); 1440 holds 44. Layout 2 (its section 5): 25, one line under
          // the title at 390 (104 at 1440, 59 at 768).
          Lattice: [22, 25, null, 19],
          // Paperback layout 1: 22 at 768 and 390 (the chip ellipsises past it, the frame's longest artist is 18); 1440 holds 48.
          // Layout 2 (section 5): 19, one line in the first row at 768, beside its tag (59 at 1440, 20 at 390); its seed's longest is 18.
          Paperback: [22, 19, null, 19],
          // Headliner layout 1: 29 at 768 (78 at 1440, 32 at 390); an artist past what stands beside its title drops under it (JP-136).
          // Layout 2 (its section 5): 26, one line under the title at 390 (110 at 1440, 63 at 768).
          Headliner: [29, 26, null, 42],
          // Backline layout 1: 20 at 768 (the artist's room stops at 62 % of the row, then it ellipsises; 22 at 390, 46 at 1440). Layout 2 (its
          // section 5): 22, one line under the title at 390 (88 at 1440, 51 at 768). Layouts 3-4 are Pop's.
          Backline: [20, 22, null, 19],
          // Midcentury layout 1 (section 5): the tag stops at 60 % of the row, then ellipsises; 22 at 768 and 390 (47 at 1440). Layout 2 (its
          // section 5): 20, one line under the title at 390 (78 at 1440, 45 at 768); the seed's longest is 18. Layouts 3-4 Headliner's, written out.
          Midcentury: [22, 20, null, 42] },
        length: { Retro: [null, null, 23], Lime: [null, null, 17], Grunge: [null, null, 22], Editorial: [null, null, 17],
          Pop: [null, null, 14], Paperback: [null, null, 10], Headliner: [null, null, 22], Midcentury: [null, null, 22] },
        tags: { list: ',', chars: 18, count: { Editorial: [3, 4, 3, 3], Lattice: [3, 3, 3, 3], Backline: [3, 3, 3, 3], '*': [4, 4, 3, 3] } },
      },
      hint: 'Tags become the filter chips above the list. Layout 4 draws no chips: it indexes the whole list A–Z instead. '
          + 'Layout 3 groups the songs into one set per tag and shows each song’s length in place of its artist; '
          + 'the other layouts show the artist and not the length.' },
    // Backline's layout-1 setlist card (JP-182, SETLIST_BACKLINE): its head, the boxed stamp beside it and the line under
    // the songs, uncased (the capitals of the first two are CSS), each not drawn when emptied; the card keeps their seats.
    // No `d` on the head: it names the artist (setlistHeadOf, in sectionVm and fieldSeed).
    // Caps (limits.mjs repertoire --themes=8 --designs=0, 2026-11-28, 390 binding). The head reads 42 on the frame's two lines and 65 with a third
    // (--extra-lines=setlistHead); it is held to 60 on three, the name's own extra line, because its seed is 25 characters and the name (26 beside
    // the media's artist line, 30 beside the footer's: 51 and 55), and the panel would call a longer seed shortened, which the page never does to a
    // seed. The section has no IDENTITY_CHARS row for the name it prints, on purpose: the head wraps a long name, since a name clamped in the middle
    // of the line is no stem of the seed and the canvas would not open the head. The stamp reads 20 beside the seeded head; it is held to 16,
    // since it narrows the head as it grows (both at their caps in prose take the head to four lines at 390, nothing overlapping). The encore reads 48.
    { k: 'setlistHead', l: 'Setlist heading', in: { Backline: [0], '*': [] }, chars: 60,
      hint: 'The line at the top of the setlist card. It starts with your name and follows it until you type your own. Left empty, it is not drawn.' },
    { k: 'sideStamp', l: 'Setlist stamp', d: SETLIST_BACKLINE.sideStamp, in: { Backline: [0], '*': [] }, chars: 16,
      hint: 'The boxed words at the top right of the setlist card. Left empty, the box is not drawn.' },
    { k: 'encore', l: 'Encore line', d: SETLIST_BACKLINE.encore, in: { Backline: [0], '*': [] }, chars: 48,
      hint: 'The line under the songs. Left empty, it is not drawn.' },
    // Paperback's layout 3 (plans/paperback/layout-3.md, section 5), REP3_PAPERBACK. The two words of the link read their seed again when emptied, since
    // a set of more than four songs always stands one. Caps (limits.mjs repertoire --themes=6 --designs=2 --upright, 2026-12-29): the line reads 81 alone on
    // its line and is held to 60, which leaves room for the discs a fourth set brings; the link reads 35 (390) and is held to 30, and its open word, which
    // only a click draws, takes the same seat.
    { k: 'setsNote', l: 'Line beside the heading', d: REP3_PAPERBACK.setsNote, in: { Paperback: [2], '*': [] }, chars: 60,
      hint: 'The line at the right of the heading. Shown at desktop width only. Left empty, it is not drawn.' },
    { k: 'setMore', l: 'Full set link', d: REP3_PAPERBACK.setMore, in: { Paperback: [2], '*': [] }, chars: 30,
      hint: 'The link on a set of more than four songs, which opens the rest. Left empty, it reads “View full set”.' },
    { k: 'setLess', l: 'Full set link, once open', d: REP3_PAPERBACK.setLess, in: { Paperback: [2], '*': [] }, chars: 30,
      hint: 'What the same link says while the set is open, on the published page. Left empty, it reads “Show less”.' },
    // The mood and length share one clipped line (`repSetLine()`), so they split
    // its budget, measured together: the length takes up to 10 ("90 minutes"),
    // the mood the rest, never under its seed's 14 (session 5).
    { k: 'sets',    l: 'Set lists', type: 'sets', in: [2],
      cols: { mood: { Retro: [null, null, 17], Lime: [null, null, 14], Grunge: [null, null, 17], Editorial: [null, null, 17],
        Pop: [null, null, 14], Paperback: [null, null, 28], Headliner: [null, null, 17], Midcentury: [null, null, 17] }, length: { Lime: [null, null, 7], '*': [null, null, 10] } },
      hint: 'One per tag on your songs. The mood and length show under the set’s name in layout 3; with both empty, it shows the song count.' },
  ],
  // The three social addresses follow the photos, and follow `media.soundcloud`
  // in shape: an empty default, normalised through extUrl() in sectionVm, and a
  // row that stays a picture until it is filled. GALLERY_SOURCES names the key
  // each row reads — change one, change both.
  //
  // They are also `media.soundcloud`'s case in the other sense: the source rows
  // are layout 1's, and none of the other three designs draws a row for them —
  // layout 2 has no room, layout 3 is a bare grid, and layout 4's Figma wrapper
  // carries layout 1's four rows as a `hidden` frame — so each hint says which
  // layout it edits.
  gallery: [
    { k: 'images',  l: 'Photos', type: 'images', max: 7, aspect: [3, 2],
      hint: { '*': 'One per tile. Layout 1 shows the highlighted one in its viewer; layouts 2 and 4 show it as the large photo beside the others.',
        // Paperback's layout 2 (section 6) draws the first five: the large photo and four tiles, the large one alone on a phone.
        // Its layout 3 (section 6) is a wall of all seven, four on a phone; the published page closes the gaps a missing photo would leave.
        Paperback: 'One per tile. Layout 1 shows the highlighted one in its viewer, and layout 4 as the large photo beside the others. '
          + 'Layout 2 shows the first as the large photo and the next four as tiles (on a phone, the large one alone); on the published '
          + 'page its View list label opens every photo. Layout 3 shows them all (on a phone, the first four), and a click on the published '
          + 'page opens a photo full screen, where the arrows reach the rest. With fewer photos, the published page closes the gaps.',
        Lattice: 'One per tile. Layout 1 shows the highlighted one in its viewer, and layout 4 as the large photo beside the others. '
          + 'Layout 2 shows the first as the large photo and the next four as tiles (on a phone, the large one alone); on the published '
          + 'page its View list label opens every photo.',
        Midcentury: 'One per tile. Layout 1 shows the highlighted one in its viewer, and layout 4 as the large photo beside the others. '
          + 'Layout 2 shows the first as the large photo and the next four as tiles (on a phone, the large one alone); on the published '
          + 'page its View list label opens every photo.',
        Headliner: 'One per tile. Layout 1 shows the highlighted one in its viewer, and layout 4 as the large photo beside the others. '
          + 'Layout 2 shows the first as the large photo and the next four as tiles (on a phone, the large one alone); on the published '
          + 'page its View list label opens every photo.' } },
    // JP-246: Lattice's layout-1 caption for the photo its viewer opens on (galleryOpenSeed). Uncased, not drawn when emptied.
    // The cap is one line of the figcaption beside the arrows at 390 (limits.mjs gallery --themes=5 --designs=0, 2026-12-03).
    { k: 'openCaption', l: 'Opening photo caption', d: GALLERY_OPEN_CAPTION, in: { Lattice: [0], '*': [] }, chars: { Lattice: [15] },
      hint: 'The words after IMG_02 on the second photo, the one the gallery opens on. “Club night” goes with the sample photo: '
        + 'replace that photo and it goes too, unless you have typed your own. Left empty, only the number shows.' },
    // JP-120 (gallery): the eyebrow over the heading, the frames' word, uncased.
    // Paperback's layout 2 prints it as the frame's `MTV` over the heading (section 6), at 1440 and 768 (the 390 head is one row).
    // Midcentury's layout 2 prints the same `MTV` in the same seat (plans/midcentury/layout-2.md, section 6).
    // Headliner's layout 2 prints it too, in maroon (plans/headliner/layout-2.md, section 6).
    // Backline's layout 2 prints it too, in mustard (plans/backline/layout-2.md, section 6).
    // Lattice's layout 2 prints it too, in near-black (plans/lattice/layout-2.md, section 6).
    { k: 'kicker',  l: 'Small heading', d: GALLERY_KICKER, in: { Paperback: [0, 1, 2, 3], Midcentury: [0, 1, 3], Headliner: [0, 1, 3], Backline: [0, 1, 3], Lattice: [0, 1, 3], '*': [0, 3] },
      // Backline's layout 1 re-measured beside the section number (JP-196, 2026-11-30): 39, 390 binding (41 with the rule alone).
      // Lattice's layout 1 re-measured as the numbered row's words (JP-243): 25, one line at 390.
      // Paperback's layout 2 (section 6, limits.mjs gallery --themes=6 --designs=1): 41, one line over the heading at 768. Its layout 3's script
      // (plans/paperback/layout-3.md, section 6, --designs=2 --upright): 31, one line short of the seal at 390.
      chars: { Retro: [44, null, null, 49], Pop: [44, null, null, 39], Lattice: [25, 25, null, 51], Paperback: [25, 41, 31, 39], Headliner: [45, 45, null, 51], Backline: [39, 36, null, 51],
        // Backline's layout 2 (plans/backline/layout-2.md, section 6, limits.mjs gallery --themes=8 --designs=1 --upright): 36, one line of its column at 768.
        // Lattice's layout 2 (plans/lattice/layout-2.md, section 6, limits.mjs gallery --themes=5 --designs=1 --upright): 25, one line of its column at 768.
        // Headliner's layout 2 (plans/headliner/layout-2.md, section 6, limits.mjs gallery --themes=7 --designs=1): 45, one line of its column at 768.
        // Midcentury's layout 1 (section 4, limits.mjs gallery --themes=9 --designs=0): 36, one line at 390; layout 4 is '*''s, as specAt read it before.
        // Its layout 2 (plans/midcentury/layout-2.md, section 6, limits.mjs gallery --themes=9 --designs=1): 32, one line of its 208.89 column at 768.
        Midcentury: [36, 32, null, 51], '*': [55, null, null, 51] },
      hint: { '*': 'A small line over the heading. Empty by default; type one to show it.',
        Midcentury: 'The small words after the rust square over the heading in layout 1 (“Media”), and the small line over the heading '
          + 'in layout 2 (“MTV”; not on a phone). Left empty, they are not drawn. In layout 4 the line is empty by default.',
        Backline: 'The words beside the section number over the heading in layout 1 (“Media”; the number follows the section’s '
          + 'place on the page), and the small line over the heading in layout 2 (“MTV”; not on a phone). Left empty, they are not drawn. '
          + 'In layout 4 the line is empty by default.',
        Lattice: 'The words beside the section number over the heading in layout 1 (“Media”; the number follows the section’s '
          + 'place on the page), and the small line over the heading in layout 2 (“MTV”; not on a phone). The layouts share what you type. '
          + 'Left empty, they are not drawn. In layout 4 the line is empty by default.',
        Paperback: 'The handwritten line over the heading in layouts 1 and 3, and the small line over it in layout 2 (“MTV”; not on a phone). '
          + 'Left empty, it is not drawn.',
        Headliner: 'The small words after the orange dash over the heading in layout 1 (“Media”), and the small line over the heading '
          + 'in layout 2 (“MTV”; not on a phone). Left empty, they are not drawn. In layout 4 the line is empty by default.' } },
    { k: 'heading', l: 'Heading', d: 'See us in action',
      chars: { Retro: [20, 27, 18, 24], Lime: [19, 26, 18, 23], Grunge: [29, 26, 23, 24], Editorial: [16, 26, 11, 20],
        // Paperback's layout 2 (section 6): 19, the seed's two lines at 768 in the room the label leaves (one line at 1440 and 390).
        Pop: [16, 27, 15, 20], Lattice: [16, 18, 15, 20], Paperback: [16, 19, 13, 20],
        // Its layout 3 (plans/paperback/layout-3.md, section 6, --designs=2 --upright): 13, one line short of the seal at 390 (22 at 768, 47 at 1440).
        // Lattice's layout 2 (plans/lattice/layout-2.md, section 6): 18, the frame's two lines at 768 beside the label; one line at 1440 and 390 holds 19.
        // Headliner's layout 1 measured (limits.mjs gallery --themes=7 --designs=0: 14 at 1440, where a sample's long word shrinks the two-line head); the seed's 16 is the floor. Layouts 3 and 4 are Grunge's.
        // Its layout 2 (plans/headliner/layout-2.md, section 6, limits.mjs gallery --themes=7 --designs=1 --extra-lines=heading): 22, two lines at 768 beside the label (user call, 2026-12-20); one line at 1440 holds 25.
        Headliner: [16, 22, 23, 24],
        // Backline's layout 1 (limits.mjs gallery --themes=8 --designs=0): the seed's own 17 (the probe reads 17 at 1440 and 390, where an eighteenth letter sets a third line / a second one); layouts 2-4 are Pop's.
        // Its layout 2 (plans/backline/layout-2.md, section 6): 19, the frame's two lines at 768 beside the label; one line at 1440 holds 20.
        Backline: [17, 19, 15, 20],
        // Midcentury's layout 1 (limits.mjs gallery --themes=9 --designs=0): the seed's own 16 (the probe reads 15 at 390, where a sixteenth letter of
        // the samples sets a second line); layouts 2-4 are Headliner's, as specAt read them before.
        // Its layout 2 (plans/midcentury/layout-2.md, section 6): 17, two lines at 768 beside the label (the frame's own two); one line at 1440 holds 18.
        Midcentury: [16, 17, 23, 24] } },
    // Paperback's layout 3 (plans/paperback/layout-3.md, section 6): the word after the count of photos, and the note seal's words and its three states.
    // Measured (limits.mjs gallery --themes=6 --designs=2 --upright, 2026-12-29): the word 15, one line under the seal at 390 (16 at 1440, 19 at 768); the ring 28.
    { k: 'countLabel', l: 'Photo count label', d: 'photos', in: { Paperback: [2], '*': [] }, chars: 15,
      hint: 'The word after the number of photos beside the heading (“7 photos”). The number follows your photos, and so does the word until you type one '
        + '(“1 photo”). Left empty, neither is drawn.' },
    { k: 'ringText', l: 'Badge ring text', d: GALLERY3_PAPERBACK.ringText, in: { Paperback: [2], '*': [] }, chars: 28, stamp: 'fit',
      hint: 'The words round the pink note badge, in capitals. Left empty, the ring is bare.' },
    { k: 'badgeMode', l: 'Badge', type: 'select', d: 'rotating', opts: BADGE_MODES, in: { Paperback: [2], '*': [] },
      hint: 'Show the round badge turning, show it still, or hide it. Hidden leaves no gap.' },
    // JP-098: the 768 head row's word, the frame's, uncased. `in` cannot name a
    // width, so the hint does. JP-120 (gallery): layout 1's credit line too.
    // Paperback's layout 1 (JP-236, session 5): the seed is `{name} gallery` (`galleryCreditOf`), at most 22 characters (the header's title cap is 14); the cap is the credit's
    // 104 / 93 / 85 box at three lines desktop and two narrow, measured at 25 at every width (limits.mjs gallery --themes=6 --designs=0), so it was 18 before.
    // Paperback's layout 2 is its own tree (section 6), which draws no head row over the tiles: layout 1 alone.
    // Headliner's layout 1 prints no credit line and its layout 2 is its own tree (plans/headliner/layout-2.md, section 6), so nothing of its reads it.
    // Backline's layout 2 is its own tree too (plans/backline/layout-2.md, section 6), with no head row: layout 1 alone.
    // Lattice's layout 2 is its own tree too (plans/lattice/layout-2.md, section 6), with no head row: layout 1 alone.
    { k: 'railLabel', l: 'Gallery caption', d: GALLERY_RAIL_LABEL, in: { Headliner: [], Paperback: [0], Midcentury: [0], Backline: [0], Lattice: [0], '*': [0, 1] },
      chars: { Retro: [49, 70], Lime: [55, 64], Editorial: [32, 70], Pop: [49, 70], Lattice: [45, null], Paperback: [25, 64], Backline: [40, 70],
        // Midcentury's layout 1 (section 4): 42, one line under the back link at 390. Its layout 2 is its own tree (plans/midcentury/layout-2.md,
        // section 6), which draws no head row over the tiles: layout 1 alone, the second number unread.
        Midcentury: [42, 70], '*': [55, 70] },
      hint: { '*': 'The line under your name over the large photo in layout 1, and the label over the small '
          + 'photos in layout 2, on a tablet only. Left empty, neither is drawn.',
        Lattice: 'The line under your name at the head’s right in layout 1. Left empty, it is not drawn.',
        Backline: 'The words on the turned stamp over the large photo in layout 1 (“Contact sheet”). Left empty, it is not drawn.',
        Midcentury: 'The italic line beside the back link in layout 1. It starts as your name and “· gallery”. Left empty, it is not drawn.',
        Paperback: 'The handwritten line beside the back link in layout 1. It starts as your name and “gallery”. Left empty, it is not drawn.' } },
    // Paperback's layout 2 (section 6): the indigo tag in the large photo's corner, the frame's words, uncased, not drawn when emptied.
    // 34: one line in the half of the photo it may take, at 390 (limits.mjs gallery --themes=6 --designs=1).
    { k: 'featureTag', l: 'Large photo tag', d: GALLERY2_PAPERBACK.featureTag, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 6): 29, one line in half the 390 photograph.
      // Headliner's layout 2 (plans/headliner/layout-2.md, section 6): 36, the same.
      // Backline's layout 2 (plans/backline/layout-2.md, section 6): 26, the same.
      // Lattice's layout 2 (plans/lattice/layout-2.md, section 6): 23, the same.
      chars: { Paperback: [null, 34], Midcentury: [null, 29], Headliner: [null, 36], Backline: [null, 26], Lattice: [null, 23] },
      hint: 'The small tag in the corner of the large photo. Left empty, it is not drawn.' },
    // …and the label at the head's right that opens every photo on the published page (section call 6). A control: emptied, it reads its
    // seed again (backLabel's rule), and an untouched one prints each width's word (GALLERY2_PAPERBACK). 15: one line in the third of the
    // head's row it may take, at 768.
    { k: 'viewLabel', l: 'View list label', d: GALLERY2_PAPERBACK.viewLabel, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 6): 12, one line in its third of the 768 row.
      // Headliner's layout 2 (plans/headliner/layout-2.md, section 6): 17, the same.
      // Backline's layout 2 (plans/backline/layout-2.md, section 6): 13, the same.
      // Lattice's layout 2 (plans/lattice/layout-2.md, section 6): 10, the same, in the wide mono.
      chars: { Paperback: [null, 15], Midcentury: [null, 12], Headliner: [null, 17], Backline: [null, 13], Lattice: [null, 10] },
      hint: 'The words beside the ✕ that open every photo, full screen, on the published page. Untouched, they read “View list”, and '
        + '“Gallery” on a phone; what you type shows at every width. Left empty, they read “View list” again.' },
    // JP-120 (gallery): two words that head a control or a row standing
    // whatever they say, so an emptied one reads its seed again (venueCta's
    // rule). The row's label prints at desktop alone, so the hint says so.
    { k: 'backLabel', l: 'Back to first photo link', d: GALLERY_BACK_LABEL, in: [0], chars: { Headliner: [23], Midcentury: [31], '*': [34] },
      hint: 'The link over the large photo that goes back to the first one. Left empty, it shows '
          + '“Back to beginning” again.' },
    { k: 'sourceLabel', l: 'Social links heading', d: GALLERY_SOURCES[0].l, in: [0],
      chars: { Retro: [42], Lime: [49], Grunge: [58], Editorial: [37], Pop: [50], Lattice: [25], Paperback: [36], Headliner: [17], Backline: [18], Midcentury: [15] },
      hint: { '*': 'The first row, above YouTube, Instagram and TikTok, on desktop only. Left empty, it '
          + 'shows “Gallery” again.',
        Headliner: 'The first row, above YouTube, Instagram and TikTok, at every width. Left empty, it shows “Gallery” again.',
        Backline: 'The first row, above YouTube, Instagram and TikTok, at every width. Left empty, it shows “Gallery” again.',
        Midcentury: 'The first row, above YouTube, Instagram and TikTok, at every width. Left empty, it shows “Gallery” again.' } },
    // Paperback's layout 2 reads it for the large photo's play disc (section call 6): drawn while a link is set.
    // Midcentury's layout 2 the same (plans/midcentury/layout-2.md, section 6), and Headliner's, whose button is a square (plans/headliner/layout-2.md, section 6).
    { k: 'youtube',   l: 'YouTube link', type: 'url', d: '', in: { Paperback: [0, 1], Midcentury: [0, 1], Headliner: [0, 1], Backline: [0, 1], Lattice: [0, 1], '*': [0] },
      hint: { '*': 'A video, short or playlist link plays inside the section when the YouTube row is clicked on the '
          + 'published page; any other YouTube address opens in a new tab. Leave empty and it stays a picture. Layout 1 only.',
        Paperback: 'A video, short or playlist link plays inside the section when the YouTube row (layout 1) or the play button on the '
          + 'large photo (layout 2) is clicked on the published page; any other address opens in a new tab. In layout 2 the play button '
          + 'is drawn only while a link is set. Leave empty and layout 1’s row stays a picture.',
        // Lattice's layout 2 the same, on a square (plans/lattice/layout-2.md, section 6).
        Lattice: 'A video, short or playlist link plays inside the section when the YouTube row (layout 1) or the play button on the '
          + 'large photo (layout 2) is clicked on the published page; any other address opens in a new tab. In layout 2 the play button '
          + 'is drawn only while a link is set. Leave empty and layout 1’s row stays a picture.',
        // Backline's layout 2 the same (plans/backline/layout-2.md, section 6).
        Backline: 'A video, short or playlist link plays inside the section when the YouTube row (layout 1) or the play button on the '
          + 'large photo (layout 2) is clicked on the published page; any other address opens in a new tab. In layout 2 the play button '
          + 'is drawn only while a link is set. Leave empty and layout 1’s row stays a picture.',
        Midcentury: 'A video, short or playlist link plays inside the section when the YouTube row (layout 1) or the play button on the '
          + 'large photo (layout 2) is clicked on the published page; any other address opens in a new tab. In layout 2 the play button '
          + 'is drawn only while a link is set. Leave empty and layout 1’s row stays a picture.',
        Headliner: 'A video, short or playlist link plays inside the section when the YouTube row (layout 1) or the play button on the '
          + 'large photo (layout 2) is clicked on the published page; any other address opens in a new tab. In layout 2 the play button '
          + 'is drawn only while a link is set. Leave empty and layout 1’s row stays a picture.' } },
    { k: 'instagram', l: 'Instagram link', type: 'url', d: '', in: [0],
      hint: 'Where the Instagram row goes on the published page. Leave empty and it stays a picture. Layout 1 only.' },
    { k: 'tiktok',    l: 'TikTok link', type: 'url', d: '', in: [0],
      hint: 'Where the TikTok row goes on the published page. Leave empty and it stays a picture. Layout 1 only.' },
  ],
  // `heading` heads layout 2's slot list, layout 3's scheduler and layout 4's
  // whole block, and Lime's layout 1 as well — Retro's draws no title. `open`
  // is the one date the section is built from (in layout 2 the slot it opens
  // picked and the date the seeded slots count from, in layout 4 the date card
  // before the visitor types one), `booked` the days it will not take (in
  // layout 2 the slots it strikes through, in layout 4 a typed date the date
  // card refuses), `time` the hour the foot line names and layout 4's date
  // card, `cta` the label on layout 1's pill, `slots` layout 2's list
  // (JP-052), and `email` the address layout 4's Send Enquiry mails (JP-076).
  // `in` records each key's reach.
  calendar: [
    // Backline's layout-1 section eyebrow (JP-196, EYEBROWS). 39: one line at 390. Paperback's layout 2 sets it over the tabs, `Book Kai®`
    // (section call 8 (2)): seeded `cal2KickerOf(name)` in sectionVm and fieldSeed.
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 8) sets it the same way; its row is written out to six designs, every other index the 39 it read through '*'.
    { k: 'eyebrow', l: 'Section label', d: 'Booking', in: { Backline: [0, 1], Paperback: [1], Midcentury: [1], Headliner: [1], Lattice: [1], '*': [] }, chars: { Backline: [39, 23, 39, 39], Paperback: [null, 26], Midcentury: [39, 20, 39, 39, 39, 39], Headliner: [39, 28, 39, 39, 39, 39], Lattice: [39, 28, 39, 39], '*': 39 },
      hint: { '*': 'The words beside the section number over the heading. The number follows the section’s place on the page. Left empty, '
          + 'neither is drawn.',
        Paperback: 'The line over the heading, beside the tabs. Seeded with “Book” and your first name; left empty, it is not drawn.',
        Midcentury: 'The line over the heading, beside the tabs. Seeded with “Book” and your first name; left empty, it is not drawn.',
        Headliner: 'The line over the heading, beside the tabs. Seeded with “Book” and your first name; left empty, it is not drawn.',
        Lattice: 'The line over the heading, beside the tabs. Seeded with “Book” and your first name; left empty, it is not drawn.',
        Backline: 'In layout 1, the words beside the section number, which follows the section’s place on the page. In layout 2, the line over the heading, beside the '
          + 'tabs, seeded with “Book” and your first name. The two layouts share what you type; left empty, it is not drawn.' } },
    // Lattice's layout 1 draws a dotted torus (art, not a photograph) in that seat, so only layout 4's disc reads it.
    { k: 'image',   l: 'Photo', type: 'image', aspect: [1, 1], in: { Lattice: [3], Paperback: [3], Headliner: [3], Backline: [3], Midcentury: [3], '*': [0, 3] },
      hint: 'Fills the polaroid stack beside the month in layout 1, and the small disc on '
          + "layout 4's summary card. Layouts 2 and 3 draw no photograph. Lattice's, Paperback's, Headliner's, Backline's and Midcentury's layout 1 draw none either." },
    { k: 'heading', l: 'Heading', d: 'Availability', in: { Lime: [0, 1, 2, 3], Grunge: [0, 1, 2, 3], Editorial: [0, 1, 2, 3], Pop: [0, 1, 2, 3], Lattice: [0, 1, 2, 3], Paperback: [1, 2, 3], Headliner: [0, 1, 2, 3], Backline: [0, 1, 2, 3], '*': [1, 2, 3] },
      // Paperback's layout 1 draws the month as its head, so it reads no heading. Headliner's layout 1 heads the maroon panel with it (`Pick a date.`). Lattice's layout 1 measured (limits.mjs calendar --themes=5 --designs=0); the others are Pop's, provisional.
      chars: { Retro: [null, 25, 36, 18], Lime: [25, 22, 32, 18], Grunge: [28, 24, 35, 23], Editorial: [14, 14, 21, 11], Pop: [13, 20, 24, 15],
        // Lattice's layout 2 measured (plans/lattice/layout-2.md, section 8; --designs=1 --extra-lines=heading): 60 at 390, on four lines, held to 55.
        // Paperback's layout 3 measured (plans/paperback/layout-3.md, section 4; --designs=2): 20 in the composed row's cell, the frame's one line.
        Lattice: [25, 55, 24, 15], Paperback: [13, 42, 20, 15], Headliner: [14, 50, 35, 23],
        // Backline's layout 1 measured (limits.mjs calendar --themes=8 --designs=0 --upright): 32 binds at 1440, where a longer head makes a third line; layouts 2-4 are Pop's, provisional.
        // Layout 2 measured (plans/backline/layout-2.md, section 8; --designs=1 --upright --extra-lines=heading): 57 at 390, on four lines, held to 55.
        Backline: [32, 55, 24, 15],
        // Midcentury's layout 2 measured (plans/midcentury/layout-2.md, section 8); layouts 1, 3 and 4 are Headliner's, as specAt resolved them.
        Midcentury: [14, 41, 35, 23] },
      hint: { Lattice: 'In layout 1, the words beside the section number over the dotted ring. The number follows the section’s '
        + 'place on the page; left empty, neither is drawn. In layout 2, the heading over the dates.' } },
    { k: 'open',    l: 'Calendar start date', type: 'date', d: CAL_OPEN,
      hint: 'The month the calendar opens on, and the date it opens picked. '
          + `Layouts 1 and 3 page through ${CAL_SPAN} months from there, layout 2's seeded `
          + "dates count from it until you type a date of your own, and layout 4's date card "
          + "shows it. On the published page, days before today can't be picked, and a past "
          + "date opens it on today's month and counts layout 2's seeded dates from today." },
    { k: 'booked',  l: 'Booked dates', type: 'booked',
      hint: 'Click a day to block it. A blocked day cannot be picked on the published page, '
          + "and layout 4's date card refuses it when a visitor types it. "
          + 'The months here are the published ones, so they start at today when the opening '
          + 'date has passed.' },
    { k: 'time',    l: 'Event start time', d: CAL_TIME, in: [0, 3],
      chars: { Retro: [33, null, null, 34], Lime: [13, null, null, 32], Grunge: [13, null, null, 37], Editorial: [13, null, null, 33], Pop: [28, null, null, 33],
        Lattice: [16, null, null, 33],
        // Paperback's layout 1 measured (limits.mjs calendar --themes=6 --designs=0 --upright): 24 binds at 768, where the line is one line.
        Paperback: [24, null, null, 26],
        // Headliner's layout 1 measured (limits.mjs calendar --themes=7 --designs=0): 10 at 390, where the line is three lines and a longer time makes a fourth; layout 4 is Grunge's.
        Headliner: [10, null, null, 37],
        // Backline's layout 1 measured (… --extra-lines=time): 25 binds at 390, where the ticket's date is two lines and a longer time makes a fourth; layout 4 is Pop's.
        Backline: [25, null, null, 33],
        // Midcentury's layout 1 (section 8; limits.mjs calendar --themes=9 --designs=0 --extra-lines=time,prompt): the June 12 stage reads 23 at 390, but the window's longest
        // date (`Enquiry for / Wednesday, / September 30 at`) fills the 390 line's first three lines, so 15 keeps any date at four lines there beside the seeded Continue
        // (16 makes five; a 12-letter button makes five, and nothing meets) and one line at 768 and 1440: a judgement call. Layout 4 is Headliner's, as specAt resolved it.
        Midcentury: [15, null, null, 37] },
      hint: "Printed in layout 1's enquiry line, and on its own in layout 4's "
          + 'date card. Leave it empty and the line stops at the date.' },
    // Paperback's layout-1 scripts (QA round 1, session 6, JP-225): the frame's two handwritten lines, seeded, uncased, each not drawn when emptied.
    { k: 'footNote', l: 'Note under the month', d: CAL_FOOT_NOTE_PAPERBACK, in: { Paperback: [0], '*': [] }, chars: 17,
      hint: 'The handwritten line under the month grid, beside its last row. Left empty, it is not drawn.' },
    { k: 'tileNote', l: 'Note by the speaker', d: CAL_TILE_NOTE_PAPERBACK, in: { Paperback: [0], '*': [] }, chars: 26,
      hint: 'The handwritten line over the speaker tile’s top corner. Left empty, it is not drawn.' },
    // JP-095 (a): the line every layout prints while no day is cued. Cased in
    // sectionVm, as the slot line beside it is; emptied, the seed again.
    // Paperback's layout 2 draws no foot (section call 8 (3)), so it has no seat for the prompt.
    // Midcentury's layout 2 draws none either (plans/midcentury/layout-2.md, section 8), nor do Headliner's, Backline's and Lattice's (section 8 of each plan).
    { k: 'prompt',  l: 'Calendar instruction text', d: CAL_PROMPT, in: { Paperback: [0, 2, 3], Midcentury: [0, 2, 3], Headliner: [0, 2, 3], Backline: [0, 2, 3], Lattice: [0, 2, 3], '*': [0, 1, 2, 3] },
      chars: { Retro: [33, 24, 39, 50], Lime: [44, 23, 33, 47], Grunge: [44, 24, 36, 50], Editorial: [44, 29, 24, 50], Pop: [31, 32, 24, 50],
        Lattice: [33, 32, 24, 50], // Paperback's layout 3 measured: 36 on the pill at 390, 37 in the composed row's cell.
        Paperback: [36, 22, 36, 44],
        // Headliner's layout 1 measured: 29 at 390, where the foot's line is three lines and a fourth would grow it; layouts 2-4 are Grunge's, written out.
        Headliner: [29, 24, 36, 50],
        // Backline's layout 1 measured (… --extra-lines=prompt): 47 binds at 390, where the foot's line is the frame's three lines.
        Backline: [47, 32, 24, 50],
        // Midcentury's layout 1 measured (… --extra-lines=time,prompt): 44 at 390, four lines (the longest date's), one line at 768; layouts 2-4 are Headliner's, as specAt resolved them.
        Midcentury: [44, 24, 36, 50] },
      hint: 'The line where the picked date goes while none is picked: on the published page, '
          + 'until a visitor picks one, when the opening date is booked or has passed. Left empty, '
          + 'it shows “Pick a date to enquire” again.' },
    // Retro's layout-1 pill and layout 4's Send Enquiry (JP-082). `d` is
    // layout 1's seed; layout 4 seeds CAL_SEND_4 in sectionVm and EditPanel's
    // chain. Lime's, Grunge's, Editorial's and Pop's layout 1 draws no pill
    // (JP-088; Pop's since its layout-1 pass, user call, 2026-10-02): its
    // enquiry line is the link.
    { k: 'cta',     l: 'Button', d: 'Check a date',
      in: { Lime: [3], Grunge: [3], Editorial: [3], Pop: [3], Lattice: [0, 3], Paperback: [0, 3], Headliner: [0, 3], Backline: [0, 3], '*': [0, 3] },
      // Paperback's Continue pill measured 34 (the 390 foot's width) and is held to 12 as Lattice's is, so the 768 foot's line keeps its room: a judgement call, the user's to overrule.
      // Backline's layout-1 Continue measured 40 at 390 and is held to 12 as the three above are, so the 390 foot's line keeps its room: a judgement call, the user's to overrule.
      // Lattice's layout-1 Continue bar: measured 29 (box), held to 12 so the bar stays within a third of the 390 foot
      // and the enquiry line keeps its room (the frame's seat is 130 wide beside a 162 line); a judgement call.
      chars: { Retro: [24, null, null, 24], Lattice: [12, null, null, 24], Paperback: [12, null, null, 24], Headliner: [12, null, null, 24], Backline: [12, null, null, 24],
        // Midcentury's layout-1 Continue (section 8): measured 29 (the 390 foot) and held to 12 as the four above (user call, 2026-12-14), so the 390 line keeps its room; layout 4 is '*''s.
        Midcentury: [12, null, null, 24], '*': [null, null, null, 24] },
      // Headliner's Continue measured 37 (the box); held to 12 as Lattice's and Paperback's are, so the 390 foot's line keeps its room: a judgement call, the user's to overrule.
      hint: 'Layout 4’s Send Enquiry, on the last step of the enquiry wizard and at the foot '
          + 'of the summary; it starts from “Send Enquiry” there, and shows it again if you '
          + 'empty this. Under Retro it is also layout 1’s button, and under Lattice, Paperback, Headliner, Backline and Midcentury layout 1’s '
          + '“Continue” button (emptied, the bar is not drawn). The other templates’ '
          + 'layout 1 has no button: its “Enquiry for …” line is the link.' },
    // Backline's layout-1 ticket (JP-187, CAL_TICKET_BACKLINE): uncased (the frame's capitals are CSS), each not drawn when emptied.
    // Measured 2026-11-30 (limits.mjs calendar --themes=8 --designs=0 --upright --extra-lines=…,requestLabel,kindLabel; all at 390): the heading holds
    // 48 on two lines and the event kind 55 (both held to 40), the stamp 27 by box on the one line it never leaves (held to 15) and the stub label
    // 13 on one line; the number label 18, held to 8.
    { k: 'requestLabel', l: 'Ticket heading', d: CAL_TICKET_BACKLINE.requestLabel, in: { Backline: [0], '*': [] }, chars: 40,
      hint: 'The line at the top of the ticket beside the month, printed in capitals. Left empty, it is not drawn.' },
    { k: 'kindLabel', l: 'Ticket event kind', d: CAL_TICKET_BACKLINE.kindLabel, in: { Backline: [0], '*': [] }, chars: 40,
      hint: 'Printed before your town, under the ticket’s date. Left empty, the town stands alone.' },
    { k: 'pencilLabel', l: 'Ticket stamp', d: CAL_TICKET_BACKLINE.pencilLabel, in: { Backline: [0], '*': [] }, chars: 15,
      hint: 'The tilted stamp across the foot of the ticket. Left empty, it is not drawn.' },
    { k: 'gigLabel', l: 'Ticket stub label', d: CAL_TICKET_BACKLINE.gigLabel, in: { Backline: [0], '*': [] }, chars: 13,
      hint: 'The word on the ticket’s stub, over the barcode. Left empty, it is not drawn.' },
    { k: 'noLabel', l: 'Ticket number label', d: CAL_TICKET_BACKLINE.noLabel, in: { Backline: [0], '*': [] }, chars: 8,
      hint: 'Printed at the foot of the stub, before the picked day’s number (0612 for 12 June), which shows only '
          + 'while a day is picked. Left empty, neither is drawn.' },
    { k: 'slots',   l: 'Available dates', type: 'slots', max: 8, in: [1],
      // Midcentury's layout 2 measured (plans/midcentury/layout-2.md, section 8), and Lattice's (its plan's sweep, user call: a kind of 18 is two lines at 390, at rest
      // and on a tapped strip, which `limits.mjs` cannot see; 19 can take three).
      cols: { kind: { Retro: [null, 33], Lime: [null, 36], Grunge: [null, 40], Editorial: [null, 33], Pop: [null, 36], Paperback: [null, 18], Midcentury: [null, 15], Headliner: [null, 15], Backline: [null, 15], Lattice: [null, 18] },
        price: { Retro: [null, 36], Lime: [null, 40], Grunge: [null, 43], Editorial: [null, 36], Pop: [null, 40], Paperback: [null, 21], Midcentury: [null, 21], Headliner: [null, 18], Backline: [null, 18], Lattice: [null, 21] } },
      hint: 'The dates layout 2 lists, each with what you play and what it starts from. '
          + 'The seeded dates count from the calendar start date (on the published page, from today once that '
          + 'has passed) until you type one; clear it and the row counts again.' },
    // JP-095 (a): the two column labels over that list; the ↓ is the markup's.
    { k: 'dateLabel',  l: 'Dates heading', d: CAL_DATE_LABEL, in: [1],
      chars: { Paperback: [null, 9], Midcentury: [null, 7], Headliner: [null, 14], Backline: [null, 14], Lattice: [null, 14], '*': [null, 16] },
      hint: 'The label over the list’s dates. Left empty, it is not drawn.' },
    { k: 'availLabel', l: 'Availability heading', d: CAL_AVAIL_LABEL, in: [1],
      chars: { Retro: [null, 33], Paperback: [null, 15], Midcentury: [null, 15], Headliner: [null, 28], Backline: [null, 24], Lattice: [null, 24], '*': [null, 38] },
      hint: 'The label over what you play each night. Left empty, it is not drawn; with both '
          + 'labels empty, their row goes.' },
    // Paperback's layout 2 prints no pill: the words name each row's arrow for screen readers (section call 8 (3)).
    { k: 'slotCta', l: 'Button (layout 2)', d: CAL_SLOT_CTA, in: [1],
      chars: { Editorial: [null, 25], Paperback: [null, 25], '*': [null, 26] },
      hint: { Paperback: 'Not printed: the name screen readers give each date’s arrow, which opens the enquiry form (else pricing). Left empty, the arrows keep the seeded words.',
        Midcentury: 'Not printed: the name screen readers give each date’s arrow, which opens the enquiry form (else pricing). Left empty, the arrows keep the seeded words.',
        Headliner: 'Not printed: the name screen readers give each date’s arrow, which opens the enquiry form (else pricing). Left empty, the arrows keep the seeded words.',
        Backline: 'Not printed: the name screen readers give each date’s arrow, which opens the enquiry form (else pricing). Left empty, the arrows keep the seeded words.',
        Lattice: 'Not printed: the name screen readers give each date’s arrow, which opens the enquiry form (else pricing). Left empty, the arrows keep the seeded words.' } },
    // Paperback's layout-2 tabs (section call 8 (1)): links to this section, pricing and the enquiry form, each drawn while its section is on
    // the page and its words are not emptied; 390 draws the first alone, as its frame does.
    // Midcentury's layout 2 draws the same three (plans/midcentury/layout-2.md, section 8; CAL2_MIDCENTURY holds the same words), and Headliner's
    // (plans/headliner/layout-2.md, section 8; CAL2_HEADLINER), Backline's (plans/backline/layout-2.md, section 8; CAL2_BACKLINE) and Lattice's (plans/lattice/layout-2.md, section 8; CAL2_LATTICE).
    { k: 'tabDates', l: 'Tab: dates', d: CAL2_PAPERBACK.tabDates, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] }, chars: { Paperback: [null, 24], Midcentury: [null, 24], Headliner: [null, 24], Backline: [null, 24], Lattice: [null, 24] },
      hint: 'The first tab beside the line over the heading, marked with a dot; it links to this section. Left empty, it is not drawn.' },
    { k: 'tabPackages', l: 'Tab: packages', d: CAL2_PAPERBACK.tabPackages, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] }, chars: { Paperback: [null, 24], Midcentury: [null, 24], Headliner: [null, 24], Backline: [null, 24], Lattice: [null, 24] },
      hint: 'The second tab; it links to your pricing and is drawn while pricing is on the page (not on phones). Left empty, it is not drawn.' },
    { k: 'tabEnquire', l: 'Tab: enquire', d: CAL2_PAPERBACK.tabEnquire, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] }, chars: { Paperback: [null, 24], Midcentury: [null, 24], Headliner: [null, 24], Backline: [null, 24], Lattice: [null, 24] },
      hint: 'The third tab; it links to the enquiry form and is drawn while the form is on the page (not on phones). Left empty, it is not drawn.' },
    { k: 'types',   l: 'Event types', type: 'area', d: CAL_TYPES.join(', '), in: [3], list: ',',
      chars: { Paperback: [null, null, null, 11], '*': [null, null, null, 13] }, count: [null, null, null, 4],
      rows: { placeholder: 'Event type', add: 'Add event type' },
      hint: "The choices on the first step of layout 4's enquiry wizard. One per row; a comma starts a new row." },
    // JP-076 — no `d`: while the key is absent it follows the Enquiry Form's
    // address (sectionVm's `email` argument, and EditPanel's chain shows it),
    // so the page has one address until the artist types a second here.
    { k: 'email',   l: 'Email address', type: 'email', in: [3],
      hint: "Where layout 4's Send Enquiry mails the visitor's answers. It follows the Enquiry "
          + 'Form’s address until you type one here; after that it keeps its own. Empty, or '
          + 'an address that isn’t valid, leaves both Send Enquiry buttons a picture.' },
  ],
  // The third list-shaped content with a structured editor, after `repertoire`
  // and `media`: `gigs` is an array of { venue, city, time, month, day, year,
  // link }
  // maintained by GigsField. It follows the `songs` rule rather than the
  // tracks' — one key, one shape — so an absent key means the seeded GIGS, an
  // emptied array means no gigs, and there is no null sentinel.
  map: [
    // Backline's layout-1 section eyebrow (JP-196, EYEBROWS). 39: one line at 390.
    // Headliner's (JP-203) 45: one line at 390 (limits.mjs --themes=7 --designs=0, 2026-12-01).
    // Paperback's (QA round 1, JP-233) is a script over the town, uncased and not drawn when emptied: 26 (the 607 x 29 box at desktop; 49 at tablet, 38 at phone).
    // Lattice's layout-1 `[ 005 ] —— Shows / coverage` (JP-243): 25.
    // Midcentury's `■ Shows / coverage` (plans/midcentury/layout-1.md, section 6), EYEBROWS.Midcentury's row.
    { k: 'eyebrow', l: 'Section label', d: 'Shows / coverage', in: { Backline: [0], Headliner: [0], Lattice: [0], Paperback: [0], Midcentury: [0], '*': [] }, chars: { Backline: [39], Headliner: [45], Lattice: [25], Paperback: [26], Midcentury: [32] },
      hint: { '*': 'The words beside the section number over the town. The number follows the section’s place on the page. Left empty, '
          + 'neither is drawn.',
        Headliner: 'The small words after the amber dash over the town. Left empty, the dash and the words are not drawn.',
        Paperback: 'The handwritten line over the town’s name. Left empty, it is not drawn.',
        Midcentury: 'The small line after the square over the town. Left empty, the square and the words are not drawn.' } },
    // The real map (user call, 2026-11-09): a town picked from a lookup of real
    // places and a radius in miles. Neither is text the page prints as typed:
    // the heading, "Based in", the coverage strings and the ring labels derive
    // from them (mapPlaceOf / mapMilesOf), and the picture is a live map.
    { k: 'place', l: 'Town or city', type: 'place', in: [0, 1, 2, 3],
      hint: 'Search for a real town or city. The map centres on it, and the heading, “Based in” and the coverage lines follow it.' },
    { k: 'miles', l: 'Radius (miles)', type: 'miles', in: [0, 1, 2, 3],
      hint: 'How far you travel, from 5 to 500 miles. The map zooms so this distance reaches the outer ring.' },
    { k: 'gigs',    l: 'Upcoming gigs', type: 'gigs', max: 12,
      // Session 8 of the character-limits pass: the venue, the city · time line,
      // the date stamp and disc (a month read as month names, the day as dates),
      // split jointly where they share a line (plans/char-limits.md).
      cols: {
        venue: { Retro: [34, 21, 41, 36], Lime: [32, 18, 37, 40], Grunge: [36, 20, 41, 40], Editorial: [19, 18, 25, 40],
          Pop: [18, 18, 28, 40],
          // Lattice layout 1 re-measured beside the Sold out pill (JP-247, 2026-12-03; limits.mjs map --themes=5 --designs=0, which ticks row 0): venue,
          // city and time each alone; the city · time line shares one mono line that wraps. At 390 the pill leaves the pair 112 px: the venue takes the frame's
          // two lines and holds 21 (26 while the canvas drew no pill), the city 14 (20), the time 14 (15).
          // Layout 2 measured 2026-12-24 on its own tree (plans/lattice/layout-2.md, section 9; limits.mjs map --themes=5 --designs=1 --extra-lines=kicker,gigs.venue,gigs.city,
          // gigs.time,travelTime,fee): venue 32, two lines at 768 beside the Map label's tag at its cap (37 beside the seed's; 49 at 1440, 41 at 390); the city 15 and the time 11
          // share one mono line that takes a second inside the row; month 5 and day 3 inside the round badge at 390 (the square one holds 7 and 4).
          Lattice: [21, 32, 28, 40],
          // Paperback layout 1 measured 2026-11-21 (limits.mjs map --themes=6 --designs=0): the other
          // designs keep the row they read before (Pop's venue, `'*'` for the rest). Layout 2 re-measured 2026-12-15 (its own tree, section 9 of
          // plans/paperback/layout-2.md): 18, the list row's one line at 768 beside a ticket `↗` (seeded rows draw none), the featured card's 29.
          Paperback: [25, 18, 24, 32],
          // Headliner layout 1 measured 2026-12-01 beside the Sold out pill (JP-208; limits.mjs map --themes=7 --designs=0, which ticks row 0). At 390 the pill leaves the
          // venue about 178 px, so it is allowed a second line (--extra-lines=gigs.venue), as the frame's own sold-out row takes, inside the same 106 px row: it holds 31
          // there, and stays at 24, the one line an unsold row holds (measured alone, 2026-11-23). City and time came down under the pill (72 → 46, 27 → 14); month and day each alone
          // (the city · time line shares one Inter Tight line that wraps, and the row grows); layouts 2-4 are Grunge's rows, written out, as the earlier Headliner sections' were.
          Headliner: [24, 33, 41, 40],
          // Backline layout 1 measured 2026-11-29 beside the Sold out stamp (JP-184; limits.mjs map --themes=8 --designs=0, which ticks row 0): at 390 the stamp
          // leaves the venue about 100 px, where it takes two lines (the frame's own first row) and a 20th letter takes a third. Layouts 3-4 are Pop's rows, written out.
          // Layout 2 measured 2026-12-22 on its own tree (plans/backline/layout-2.md, section 9): venue 31, two lines at 768 beside a tickets `↗` (user call:
          // --extra-lines=gigs.venue; 73 at 1440, 43 at 390); the city 15 and the time 11, which share one line 29 characters long at 768 (the probe reads 21 and
          // 18, each beside the other's seed); month 5 and day 3, the date set smaller in its column (`gigs[].dateEms`).
          Backline: [19, 31, 28, 40],
          // Midcentury layout 1 measured 2026-12-13 beside the Sold out tag (plans/midcentury/layout-1.md, section 6; limits.mjs map --themes=9 --designs=0, which
          // ticks row 0): 22 at 390, where the tag leaves the venue about 138 px and it takes the frame's two lines (32 at 1440, 36 at 768). The city and the time
          // share one Space Mono line, allowed a second (--extra-lines=gigs.city,gigs.time; the row grows): 24 and 18, month 9 and day 4 in the 72 tile.
          // Layouts 2-4 are what `specAt` read before (Headliner's venue, `'*'` for the rest), written out.
          // Layout 2 measured 2026-12-17 on its own tree (plans/midcentury/layout-2.md, section 9; limits.mjs map --themes=9 --designs=1, which writes rows 0, 1
          // and the featured third): venue 18, the list row's one clipped line at 768 (34 at 1440, 22 at 390); the city 15 and the time 11, which share one Space
          // Mono line 29 characters long at 768 (15 + ` · ` + 11; the probe reads 17 and 15, each beside the other's seed); month 8 and day 5 in the 44.8 tile at 390.
          Midcentury: [22, 18, 41, 40] },
        city: { Retro: [22, 14, 20, 13], Editorial: [29, 13, 23, 13], Pop: [13, 13, 20, 13], Lattice: [14, 15, 20, 13], Paperback: [17, 23, 20, 13], Headliner: [46, 18, 20, 13],
          // Backline layout 1: the city and the time share one label line that wraps at 390 (the frame's does), so each is capped alone. Beside the Sold out stamp the probe reads 18 for the city
          // (a 19th takes a third line) and 16 for the time, held at the shared rows' 13 (2026-11-29).
          Backline: [18, 15, 20, 13], Midcentury: [24, 15, 20, 13], '*': [20, 13, 20, 13] },
        // Paperback's layout 1 re-measured with the sold-out pill in the seeded first row (session 5, JP-222; limits.mjs map --themes=6 --designs=0): at 390 the pill takes 68.6 of the
        // row, so the `city · time` line wraps past 17 / 11 characters (it was 28 / 23 while the seeded rows drew no chip; a Tickets chip on a linked row would have done the same).
        // No time cap is under 11, `Doors 22:00` (JP-184): Backline's layout-1 seed is stored with the first gig edit and follows the list to every template and layout,
        // where a shorter cap drew `Door…` and lost the hour. Layout 2's was 5, its seed's length; limits.mjs reads 11 or more there on all nine (2026-11-29), and 11 at Pop's
        // layout 1 and 25 at Retro's layout 4, which were 8 and 10.
        time: { Retro: [13, 11, 13, 11], Pop: [11, 11, 13, 13], Lattice: [14, 11, 13, 13], Paperback: [11, 27, 13, 13], Headliner: [14, 11, 13, 13], Backline: [13, 11, 13, 13], Midcentury: [18, 11, 13, 13], '*': [13, 11, 13, 13] },
        month: { Retro: [7, 4, 11, 9], Lime: [5, 3, 12, 9], Pop: [9, 5, 12, 9], Lattice: [8, 5, 12, 9], Paperback: [8, 7, 6, 9], Headliner: [11, 5, 12, 9], Backline: [4, 5, 12, 9], Midcentury: [9, 8, 12, 9], '*': [5, 5, 12, 9] },
        day: { Retro: [5, 5, 5, 5], Lattice: [3, 3, 5, 5], Paperback: [4, 4, 4, 5], Headliner: [5, 3, 5, 5], Backline: [2, 3, 5, 5], Midcentury: [4, 5, 5, 5], '*': [6, 3, 5, 5] },
      },
      // The page size is vm.gigPage (five) except in layout 4, whose whole
      // list is a one-gig ticker. The cities are read
      // a second time in layout 3, where they derive the split list's filter
      // chips (vm.gigChips) the way the songs' tags derive the repertoire's —
      // so a row's city is a control there as well as a fact. Layout 4 no
      // longer counts them: its stat wall is `stats` (JP-077).
      hint: {
        '*': GIGS_HINT,
        Backline: `${GIGS_HINT} In layout 1, a show ticked Sold out is stamped in place of its Tickets button. Layout 2 prints the weekday over each date, worked out the same way.`,
        Paperback: `Each row is one show. A row with a tickets link becomes a real link on the published page. Layouts 1 and 2 page the list five at a time; layout 3 lists five (three on a phone) and its button opens the rest; layout 4’s ticker shows one at a time. On the published page layout 3 sorts the shows into its Upcoming and Past tabs by the date, against the day of the visit; a show without a real date and a four-digit year stands under the first tab alone. In layouts 1 and 3, a show ticked Sold out gets a pink pill in place of its Tickets link.`,
        Headliner: `${GIGS_HINT} In layout 1, a show ticked Sold out has a pill in place of its Tickets button.`,
        Lattice: `${GIGS_HINT} In layout 1, a show ticked Sold out gets an orange pill in place of its Tickets button.`,
        Midcentury: `${GIGS_HINT} In layout 1, a show ticked Sold out gets a rust tag in place of its Tickets tag.`,
      } },
    // Backline's layout-1 map (JP-183, JP-184, MAP_BACKLINE): uncased, each not drawn when emptied. `stamp` marks the two
    // that are set in an svg and must fit it (limits.mjs judges them by `data-fit`).
    // Caps (limits.mjs map --themes=8 --designs=0, 2026-11-29): the arc holds 11 (its seed's length) and the dot's label 5 inside the inner ring; the sold-out
    // stamp keeps the frame's 98 px, and so the venue's room, for a label of ordinary letters up to 10; a wider one grows it, and by 14 letters (or 10 `W`s) the seeded venue's word breaks at 390 (one-offs: the probe sees the stamp alone).
    // Headliner's pill (JP-208, 2026-12-01) is as wide as its words: at 390 the seeded row stays 106 tall to 11 characters, all `W`s too (a 12th grows it, and a 13th `W` breaks the venue's word),
    // and the venue at its cap beside it still takes two lines (one-offs again: the probe sees the pill alone and reads 41).
    { k: 'stampTail', l: 'Stamp, second arc', d: MAP_BACKLINE.stampTail, in: { Backline: [0], '*': [] }, stamp: true, chars: 11,
      hint: 'The words after the radius round the stamp, in capitals. Left empty, the radius is the only arc.' },
    { k: 'dotLabel', l: 'Label by the map dot', d: MAP_BACKLINE.dotLabel, in: { Backline: [0], '*': [] }, stamp: true, chars: 5,
      hint: 'A short name for your town beside the dot on the rings. It starts as “mcr” while the town is Manchester. Left empty, it is not drawn.' },
    // Midcentury's 9 is the venue's: alone the tag holds 29, but at 390 a tenth letter leaves a 22-letter venue beside it a third line, and 29 left it one
    // letter a line (plans/midcentury/layout-1.md, section 6).
    { k: 'soldLabel', l: 'Sold-out stamp', d: MAP_BACKLINE.soldLabel, in: { Backline: [0], Paperback: [0, 2], Headliner: [0], Lattice: [0], Midcentury: [0], '*': [] }, chars: { Backline: [10], Paperback: [12, null, 10], Headliner: [11], Lattice: [10], Midcentury: [9] },
      hint: { '*': 'Stamped on each gig ticked Sold out in the list above, where its Tickets button would be. Left empty, that place stays bare.',
        Paperback: 'The pink pill on each gig ticked Sold out in the list above, where its Tickets button would be. Left empty, that place stays bare.',
        Headliner: 'The words in the orange pill on each gig ticked Sold out in the list above, where its Tickets button would be. Left empty, that place stays bare.',
        Lattice: 'The words in the orange pill on each gig ticked Sold out in the list above, where its Tickets button would be. Left empty, that place stays bare.',
        Midcentury: 'The words in the rust tag on each gig ticked Sold out in the list above, where its Tickets tag would be. Left empty, that place stays bare.' } },
    // Paperback's layout-1 map scripts (QA round 1, session 5): the frame's script over the town (JP-233 `Shows / coverage`, the shared `eyebrow` entry below) and the one beside the card's
    // arrow (JP-221 `home turf`, drawn at desktop width alone: the narrow cards clip it away, as the frames do). Uncased, each not drawn when emptied.
    // Measured (limits.mjs map --themes=6 --designs=0, session 5): eyebrow 26 (the 607 x 29 box at desktop; 49 at tablet, 38 at phone), turf 33 (the card's room at desktop),
    // sold-out pill 37 at phone (91 at desktop), held to 12: a pill is a word or two, and a longer one takes the venue's room.
    { k: 'turfLabel', l: 'Arrow caption', d: MAP_TURF_PAPERBACK, in: { Paperback: [0], '*': [] }, chars: 33,
      hint: 'The handwritten words by the black arrow on the lilac card. Shown on desktop only. Left empty, it is not drawn.' },
    // Paperback's layout 3 (plans/paperback/layout-3.md, section 8): the three tabs' words and a row's link, each reading its first words again when emptied, since the
    // control stands; the foot line's first word, which follows the picked town until it is typed over; and the seal's words.
    // Caps (limits.mjs map --themes=6 --designs=2 --upright, 2026-12-29): the probe reads 50 and more a tab, 34 the link, 74 the foot word, each alone at 390; a tab is
    // held to 10, what keeps the three on one row there, the link to 12 and the sold-out pill to 10 (it reads 31), what leaves a venue its one line at 24 (33 beside the seeded pill). The ring holds 31.
    { k: 'chipAll', l: 'Tab: every gig', d: MAP3_PAPERBACK.chipAll, in: { Paperback: [2], '*': [] }, chars: 10,
      hint: 'The first tab over the list. Left empty, it reads “All” again.' },
    { k: 'chipUpcoming', l: 'Tab: upcoming gigs', d: MAP3_PAPERBACK.chipUpcoming, in: { Paperback: [2], '*': [] }, chars: 10,
      hint: 'Before its count, which the published page works out from each gig’s date on the day of the visit; here every gig counts as upcoming. Left empty, it reads “Upcoming” again.' },
    { k: 'chipPast', l: 'Tab: past gigs', d: MAP3_PAPERBACK.chipPast, in: { Paperback: [2], '*': [] }, chars: 10,
      hint: 'Before its count, worked out the same way. A tab with no gigs is faded. Left empty, it reads “Past” again.' },
    { k: 'ticketsLabel', l: 'Tickets link', d: MAP3_PAPERBACK.ticketsLabel, in: { Paperback: [2], '*': [] }, chars: 12,
      hint: 'On every gig here; on the published page, on each gig that has a tickets link. Left empty, it reads “Tickets” again.' },
    { k: 'footLabel', l: 'Map line, first word', d: 'UK', in: { Paperback: [2], '*': [] }, chars: 20,
      hint: 'Starts the line at the foot of the map, before the number of pins and the radius. It follows the town you pick until you type over it. Left empty, the line starts with the pins.' },
    { k: 'ringText', l: 'Badge ring text', d: MAP3_PAPERBACK.ringText, in: { Paperback: [2], '*': [] }, chars: 30, stamp: 'fit',
      hint: 'The words round the vinyl badge, in capitals. The badge shows on a desktop only. Left empty, the ring is bare.' },
    { k: 'badgeMode', l: 'Badge', type: 'select', d: 'rotating', opts: BADGE_MODES, in: { Paperback: [2], '*': [] },
      hint: 'Show the round badge turning, show it still, or hide it. On a desktop only: the tablet and phone pages have no badge.' },
    // JP-071: layout 3's eyebrow, JP-090: layout 1's, JP-095 (b): layout 2's
    // "Travel radius". Layouts 1 and 3 stopped drawing it 2026-11-12, so the
    // field is layout 2's alone and its seed is its `d`.
    // Paperback's layout 2 (section 9) seeds it with its frame's script, `travel radius` (MAP2_PAPERBACK, `copy2`).
    // Headliner's design-1 caps (plans/headliner/layout-2.md, section 9) are its own, measured on `HeadlinerMap2` at all three widths. Three pairs share a
    // line, so they are set together and not by `limits.mjs`, which types into one box at a time: `kicker` 21 beside `chipLabel` 12, `venueCta` 12
    // beside `routeCta` 16 (one row of pills at 390), `homeLabel` beside `venueLabel` at 24 each. `travelTime` and `fee` take a second line in their tile by
    // design, as does a gig's `venue` (33): its `--check` needs `--extra-lines=gigs.venue,travelTime,fee`.
    { k: 'kicker',  l: 'Small heading', d: MAP_KICKER_2, in: { Paperback: [1, 2], '*': [1] },
      // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 9; limits.mjs map --themes=9 --designs=1, 2026-12-17): 19, what keeps the clay tag on the
      // eyebrow's row at 768 beside the tag's seed (51 at 1440, 28 at 390).
      // Backline's (plans/backline/layout-2.md, section 9; limits.mjs map --themes=8 --designs=1 --extra-lines=gigs.venue,travelTime,fee, 2026-12-22) are set by the
      // same three pairs, at 768: `kicker` 21 beside `chipLabel` 13, `venueCta` 11 beside `routeCta` 14, `homeLabel` beside `venueLabel` at 22 each.
      // Lattice's (plans/lattice/layout-2.md, section 9, 2026-12-24) by the pairs too: `kicker` 22 on two lines at 768 beside `chipLabel` 12, `venueCta` 12 beside `routeCta` 14
      // (one row at 390; they stack at 768), `homeLabel` beside `venueLabel` at 21 each (390; at 768 the venue's takes the frame's two lines).
      chars: { Retro: [null, 30], Lime: [null, 26], Pop: [null, 30], Paperback: [null, 18, 45], Midcentury: [null, 19], Headliner: [null, 21], Backline: [null, 21], Lattice: [null, 22], '*': [null, 30] },
      hint: { '*': 'The small line over the travel card’s heading. Left empty, it is not drawn.',
        Paperback: 'The handwritten line by the sparkle over the heading. Left empty, it is not drawn.',
        Headliner: 'The line beside the orange arrow over the travel card’s heading. Left empty, neither is drawn.',
        Lattice: 'The words after the section number on the travel card. The number follows the section’s place on the page. Left empty, neither is drawn.' } },
    // JP-090: layout 1's label over the gig list; the "· 5" count is the page's.
    // (Layout 2's "Other upcoming · 4", JP-095 (b), was removed 2026-11-12; Paperback's layout 2 draws it again, section 9, over the rows
    // under the travel card, its count the rows drawn.)
    // Midcentury's layout 2 draws it the same way (its section 9), seeded from its own table.
    { k: 'listLabel', l: 'List heading', d: MAP_LIST_LABEL, in: { Paperback: [0, 1], Midcentury: [0, 1], Headliner: [0, 1], Backline: [0, 1], Lattice: [0, 1], '*': [0] },
      chars: { Retro: [37], Lime: [40], Grunge: [41], Editorial: [46], Pop: [31], Lattice: [31, 42], Paperback: [30, 67], Headliner: [38, 70], Backline: [39, 54],
        // layout 2 measured 2026-12-17 (its section 9): one line over the list at 768 (90 at 1440, 54 at 390), the count after it
        Midcentury: [27, 52] },
      hint: 'The label over the list of gigs, before its count. Left empty, neither is drawn.' },
    // Paperback's layout-2 travel card tag, the frame's `● Confirmed` (section call 9 (3)): uncased, not drawn when emptied.
    // Midcentury's layout 2 draws the same tag in clay, on the eyebrow's row (its section 9).
    { k: 'chipLabel', l: 'Travel card tag', d: MAP2_PAPERBACK.chipLabel, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      // Midcentury's is arithmetic (Space Mono is monospaced): 15, what keeps the tag on the eyebrow's row at 768 beside the eyebrow's seed (23 at 390). The probe
      // reads the tag alone, on a row of its own (39).
      chars: { Paperback: [null, 21], Midcentury: [null, 15], Headliner: [null, 12], Backline: [null, 13], Lattice: [null, 12] },
      hint: { '*': 'The yellow tag beside the travel card’s heading. Left empty, it is not drawn.',
        Midcentury: 'The clay tag at the top right of the travel card. Left empty, it is not drawn.',
        Headliner: 'The words after the dot at the top right of the travel card. Left empty, neither is drawn.',
        Backline: 'The khaki tag at the top right of the travel card. Left empty, it is not drawn.',
        Lattice: 'The teal tag at the top right of the travel card. Left empty, it is not drawn.' } },
    { k: 'heading', l: 'Heading', d: 'Manchester',
      // Layouts 1 and 2 start from the picked town (mapHeadingSeed).
      chars: { Retro: [20, 20, 39, 25], Lime: [19, 17, 34, 24], Grunge: [16, 20, 37, 25], Editorial: [11, 19, 22, 22],
        Pop: [17, 21, 25, 23], Lattice: [12, 20, 25, 23], Paperback: [11, 22, 21, 23],
        // Headliner layout 1 measured (limits.mjs map --themes=7 --designs=0): 15 at 1440, 12 at 768, 11 at 390 (a twelfth letter wraps the town); layouts 2-4 are Grunge's.
        Headliner: [11, 25, 37, 25],
        // Backline layout 1 measured (limits.mjs map --themes=8 --designs=0): 16 at 1440, 12 at 768, 11 at 390 (a twelfth letter wraps the town; the seed's `manchester.` is exactly 11);
        // a typed heading prints as typed, and `mapHeadingSeed` seeds the town in this cap less one, plus the stop. Layouts 3-4 are Pop's; layout 2 measured on its own tree (section 9 of its plan), Pop's number again: 21 at 768 (35 / 25).
        Backline: [11, 21, 25, 23],
        // Midcentury layout 1 measured (limits.mjs map --themes=9 --designs=0): 17 at 1440, 12 at 768, 11 at 390 (past it the sample wraps a second line; one word is
        // fitted to the room, never broken). Layouts 3-4 are Headliner's, what `specAt` read before. Layout 2 measured 2026-12-17 on its own tree
        // (plans/midcentury/layout-2.md, section 9): 19, one line in the travel card at 768 (32 at 1440, 23 at 390).
        Midcentury: [11, 19, 37, 25] } },
    // Layout 2's travel card prints the header's Location instead, under its
    // own "Based in" label (JP-096, user call, 2026-10-01): the frame's value is
    // the town alone, and this field's copy says "Based in" itself.
    { k: 'base',    l: 'Based in',       d: MAP_BASE, in: { Paperback: [0], '*': [0, 2] },
      chars: { Retro: [29, null, 33], Lime: [35, null, 27], Grunge: [39, null, 33], Lattice: [19, null, 33], Paperback: [25, null, 28], Headliner: [31, null, 33], Backline: [28, null, 33], Midcentury: [23, null, 33], '*': [24, null, 33] },
      hint: 'Layout 1 prints it beside the map and layout 3 under it. Layout 2’s travel card '
          + 'shows the Location you typed on the header instead.' },
    // Paperback's layout-2 frame prints no terms (its foot is the computed `UK · 5 pins · 120 mi radius`, section 9).
    // Nor does Midcentury's (its section 9).
    { k: 'terms',   l: 'Travel charges',   d: MAP_TERMS, in: { Paperback: [0], Midcentury: [0], Headliner: [0], Backline: [0], Lattice: [0], '*': [0, 1] },
      chars: { Retro: [59, 50], Lime: [58, 41], Pop: [45, 51], Lattice: [39, 51], Paperback: [44, 42], Headliner: [58, 51], Backline: [58, 51], Midcentury: [36, 51], '*': [58, 51] } },
    // Midcentury's layout 2 (its section 9, limits.mjs map --themes=9 --designs=1 --extra-lines=travelTime,fee, 2026-12-17): 12 each, by hand. The value is fitted
    // to its tile by its widest word (`vm.mapStatEms`) and may take two lines (the tiles grow together): the probe reads 14 with the 75 % floor, 8 on one line.
    { k: 'travelTime', l: 'Travel time (layout 2)', d: MAP_TRAVEL_TIME, in: [1],
      chars: { Retro: [null, 11], Paperback: [null, 7], Midcentury: [null, 12], Headliner: [null, 12], Backline: [null, 13], Lattice: [null, 12], '*': [null, 13] } },
    { k: 'fee',        l: 'Booking fee (layout 2)', d: MAP_FEE, in: [1],
      chars: { Retro: [null, 11], Paperback: [null, 7], Midcentury: [null, 12], Headliner: [null, 12], Backline: [null, 13], Lattice: [null, 12], '*': [null, 13] } },
    // JP-095 (b) · JP-096 (user call, 2026-10-01): layout 2's travel card, the
    // frame's own words, uncased. A label or caption left empty is not drawn; a
    // stat's label goes with its value, as the cell always did; the two pills
    // read their seed again, since a pill always stands.
    // The town under it is the map's own (`vm.mapHome`, off `place`), not the header's Location, since 2026-11-09.
    { k: 'homeLabel',   l: 'Home town heading',   d: MAP_HOME_LABEL, in: [1],
      // Midcentury's layout 2 (its section 9): 22 for this and the venue's, arithmetic: the two share the 768 row with the dashed rule's 40 (the probe reads 24, each alone).
      chars: { Lime: [null, 16], Paperback: [null, 33], Midcentury: [null, 22], Headliner: [null, 24], Backline: [null, 22], Lattice: [null, 21], '*': [null, 18] },
      hint: 'The small line over your home town on the travel card. The town is this section’s Town or city. '
          + 'Left empty, it is not drawn.' },
    // Paperback's layout-2 frame prints neither caption (section 9).
    // Nor does Midcentury's (its section 9).
    { k: 'homeCaption', l: 'Home town caption', d: MAP_HOME_CAPTION, in: { Paperback: [], Midcentury: [], Headliner: [], Backline: [], Lattice: [], '*': [1] },
      chars: { Lime: [null, 16], Paperback: [null, 17], '*': [null, 18] },
      hint: 'The small line under your home town. Left empty, it is not drawn.' },
    { k: 'venueLabel',  l: 'Venue heading',  d: MAP_VENUE_LABEL, in: [1],
      chars: { Paperback: [null, 30], Midcentury: [null, 22], Headliner: [null, 24], Backline: [null, 22], Lattice: [null, 21], '*': [null, 20] },
      hint: 'The small line over the featured gig’s city. Left empty, it is not drawn.' },
    { k: 'venueCaption', l: 'Venue caption', d: MAP_VENUE_CAPTION, in: { Paperback: [], Midcentury: [], Headliner: [], Backline: [], Lattice: [], '*': [1] },
      chars: { Lime: [null, 16], Paperback: [null, 17], '*': [null, 18] },
      hint: 'The small line under the featured gig’s city. Left empty, it is not drawn.' },
    { k: 'radiusLabel', l: 'Max travel heading', d: MAP_RADIUS_LABEL, in: [1],
      // Midcentury's layout 2 (its section 9, measured 2026-12-17): 13 for each of the three, one line in the 768 tile (26 at 1440, 15 at 390).
      // Lattice's (plans/lattice/layout-2.md, section 9): 17 for each, two lines in the narrow tiles (11 a line at 768), the three values on one foot line.
      chars: { Retro: [null, 14], Lime: [null, 15], Paperback: [null, 17], Midcentury: [null, 13], Headliner: [null, 17], Backline: [null, 13], '*': [null, 17] },
      hint: 'Over Coverage on the travel card. Left empty, the value stands alone.' },
    { k: 'travelTimeLabel', l: 'Travel time heading', d: MAP_TIME_LABEL, in: [1],
      chars: { Retro: [null, 14], Lime: [null, 15], Paperback: [null, 15], Midcentury: [null, 13], Headliner: [null, 17], Backline: [null, 13], '*': [null, 17] },
      hint: 'Over Travel time on the travel card. Left empty, the value stands alone.' },
    { k: 'feeLabel',    l: 'Booking fee heading', d: MAP_FEE_LABEL, in: [1],
      chars: { Retro: [null, 14], Lime: [null, 15], Paperback: [null, 14], Midcentury: [null, 13], Headliner: [null, 17], Backline: [null, 13], '*': [null, 17] },
      hint: 'Over Booking fee on the travel card. Left empty, the value stands alone.' },
    { k: 'venueCta',    l: 'Venue link button', d: MAP_VENUE_CTA, in: [1],
      // Midcentury's layout 2 (its section 9): 11 here and 15 for the directions', arithmetic, the two buttons on one row at 768. Measured directly, both at
      // their caps keep the row (each alone holds 12 and 16 beside the other's seed; the probe reads 34 for each, alone on a row of its own).
      chars: { Retro: [null, 11], Lime: [null, 10], Grunge: [null, 10], Editorial: [null, 19], Pop: [null, 20], Paperback: [null, 16], Midcentury: [null, 11], Headliner: [null, 12], Backline: [null, 11], Lattice: [null, 12] },
      hint: { '*': 'Opens the featured gig’s tickets link on the published page, which leaves the button out while that gig has no link. Left empty, it shows “Venue Link” again.',
        Paperback: 'Opens the featured gig’s tickets link on the published page, which leaves the button out while that gig has no link. Left empty, it shows its first words again.',
        Midcentury: 'Opens the featured gig’s tickets link on the published page, which leaves the button out while that gig has no link. Left empty, it shows its first words again.',
        Headliner: 'Opens the featured gig’s tickets link on the published page, which leaves the button out while that gig has no link. Left empty, it shows its first words again.',
        Backline: 'Opens the featured gig’s tickets link on the published page, which leaves the button out while that gig has no link. Left empty, it shows its first words again.',
        Lattice: 'Opens the featured gig’s tickets link on the published page, which leaves the button out while that gig has no link. Left empty, it shows its first words again.' } },
    { k: 'routeCta',    l: 'Directions button', d: MAP_ROUTE_CTA, in: [1],
      chars: { Retro: [null, 22], Lime: [null, 17], Grunge: [null, 19], Editorial: [null, 24], Pop: [null, 28], Paperback: [null, 19], Midcentury: [null, 15], Headliner: [null, 16], Backline: [null, 14], Lattice: [null, 14] },
      hint: { '*': 'Opens directions to the featured gig on the published page. Left empty, it shows “Get Directions” again.',
        Paperback: 'Opens directions to the featured gig on the published page. Left empty, it shows its first words again.',
        Midcentury: 'Opens directions to the featured gig on the published page. Left empty, it shows its first words again.',
        Headliner: 'Opens directions to the featured gig on the published page. Left empty, it shows its first words again.',
        Backline: 'Opens directions to the featured gig on the published page. Left empty, it shows its first words again.',
        Lattice: 'Opens directions to the featured gig on the published page. Left empty, it shows its first words again.' } },
    // Layout 3's foot pill, the frame's "See all gigs", and the only layout that
    // draws one. Live it lifts the pager and lists every gig under the current
    // filter; where the list is already one page it stays a picture (the
    // Soundcloud rule). An emptied label drops the pill.
    // Paperback's opens the rest in place and turns to `ctaLess` (section 8 of plans/paperback/layout-3.md; user call, 2026-12-29); each reads its first words again when emptied.
    { k: 'ctaLess', l: 'Button, list open', d: MAP3_PAPERBACK.ctaLess, in: { Paperback: [2], '*': [] }, chars: 20,
      hint: 'What the button reads on the published page once it has opened the list. Left empty, it reads “Show less” again.' },
    { k: 'cta',     l: 'Button (layout 3)', d: 'See all gigs', in: [2],
      chars: { Paperback: [null, null, 20], '*': [null, null, 24] },
      hint: { '*': 'Lists every gig at once on the published page, when there is more than one page of them.',
        Paperback: 'Opens the rest of the list on the published page. It stands there only while gigs are hidden: past five, or past three on a phone. Left empty, it reads “See all gigs” again.' } },
    // Layout 3's QA fields, which layout 2 reads as well since JP-040 (its fit
    // had dropped all four as claims) — all but `status`, which layout 2 does
    // not draw (user call, 2026-10-14). None names a layout in its label: the
    // panel lists them only where the design reads them.
    // Paperback's layout 2 draws it at both its seats (section call 9 (4), reversing 2026-10-14 there alone): the map card's `● In transit`
    // and every row's cyan pill, one field.
    // Midcentury's layout 2 draws it at the same two seats (its section 9): the map card's `● In transit` and every row's navy tag.
    { k: 'status',  l: 'Map label', d: MAP_STATUS, in: { Paperback: [1], Midcentury: [1, 2], Headliner: [1, 2], Backline: [1, 2], Lattice: [1, 2], '*': [2] },
      // Midcentury's layout 2 (its section 9, measured 2026-12-17): 11, the row's tag beside the venue at 768 (31 at 1440, 20 at 390).
      chars: { Paperback: [null, 13, 20], Midcentury: [null, 11, 20], Headliner: [null, 11, 20], Backline: [null, 12, 20], Lattice: [null, 12, 20], '*': [null, null, 20] },
      hint: { '*': 'The tag above the featured gig.',
        Paperback: 'The tag over the featured gig on the map card, and on every gig in the list. Left empty, it is not drawn.',
        Midcentury: 'The tag over the featured gig on the map card; layout 2 also prints it on every gig in the list. Left empty, it is not drawn.',
        Headliner: 'The words over the featured gig on the map card; layout 2 also prints them at the end of every gig in the list. Left empty, they are not drawn.',
        Backline: 'The words over the featured gig on the map card; layout 2 also prints them in a dotted box on every gig in the list. Left empty, neither is drawn.',
        Lattice: 'The words over the featured gig on the map card; layout 2 also prints them in an outlined tag on every gig in the list. Left empty, neither is drawn.' } },
    { k: 'updated', l: 'Map caption', d: MAP_UPDATED, in: { Paperback: [1], '*': [1, 2] },
      // Midcentury's layout 2 (its section 9): 38, arithmetic, what keeps it on the Map label's row at 390 with that label at its cap (the probe reads 53, alone).
      chars: { Lime: [null, 31, 31], Paperback: [null, 53, 32], Midcentury: [null, 38, 34], Headliner: [null, 42, 34], Backline: [null, 38, 34], Lattice: [null, 28, 34], '*': [null, 35, 34] } },
    { k: 'expand',  l: 'Map link text', d: MAP_EXPAND, in: { Paperback: [1], '*': [1, 2] },
      chars: { Paperback: [null, 35, 22], Headliner: [null, 28, 22], Backline: [null, 28, 22], '*': [null, 22, 22] },
      hint: 'Opens directions to the gig the panel is showing, on the published page. Leave empty to hide it.' },
    { k: 'span',    l: 'Map side note', d: MAP_SPAN, in: [3],
      chars: { Paperback: [null, null, null, 51], '*': [null, null, null, 58] },
      hint: 'Beside "Travel & reach" above the stat cards. Leave empty to hide it.' },
    // Layout 4's stat wall (JP-077 · JP-078 · JP-082, user call, 2026-09-29):
    // the ninth structured editor, { label, value, sub } per card, seeded with
    // the frame's four. Two to a row, so a third trails half-width.
    { k: 'stats',   l: 'Key numbers', type: 'stats', max: 4, in: [3],
      cols: { label: { Paperback: [null, null, null, 17], '*': [null, null, null, 19] }, value: [null, null, null, 14], sub: { Paperback: [null, null, null, 19], '*': [null, null, null, 20] } },
      hint: 'One card each, two to a row. A card prints only the parts you fill in; an empty row isn’t shown.' },
  ],
  testimonials: [
    // Paperback's layout 2 (section 11): the script over the heading, led by a pink sparkle (the form's `eyebrow`, section 10; the
    // section's old `kicker` was deleted 2026-11-12). Uncased and not drawn when emptied.
    // Measured 2026-12-16 (limits.mjs testimonials --themes=6 --designs=1 --upright): 98 (the seal) / 76 / 43, the 390 line's one line.
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 11) sets the line in Space Mono beside the three shapes, seeded `What clients say`:
    // 50, one line at 390 (limits.mjs testimonials --themes=9 --designs=1, 2026-12-18: 156 / 94 / 50).
    // Headliner's layout 2 (plans/headliner/layout-2.md, section 11) sets it in Anton after the orange block arrow, seeded `What clients say`.
    { k: 'eyebrow', l: 'Line over the heading', d: TESTI2_PAPERBACK.eyebrow, in: { Paperback: [1, 2], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      // Headliner's layout 2 measured 2026-12-21: 165 / 104 / 54, the 390 row's one line after the arrow.
      // Lattice's (plans/lattice/layout-2.md, section 11) measured 2026-12-24 (limits.mjs testimonials --themes=5 --designs=1): 146 / 88 / 36, one line after the number and dash.
      chars: { Paperback: [null, 43, 43], Midcentury: [null, 50], Headliner: [null, 54], Backline: [null, 60], Lattice: [null, 36] },
      hint: { '*': 'The handwritten line over the heading. Left empty, it is not drawn.',
        Midcentury: 'The small line over the heading, beside the three shapes. Left empty, it is not drawn.',
        Headliner: 'The small line over the heading, after the orange arrow. Left empty, it is not drawn.',
        Backline: 'The small line over the heading, after its Nº. Left empty, neither is drawn.',
        Lattice: 'The small line over the heading, after its number. Left empty, neither is drawn, and the sections after it count one less.' } },
    // A textarea, because layout 2's default breaks onto a second line.
    // Session 9 of the character-limits pass: a display head, held to its
    // frame's lines (not a block), though a textarea for layout 2's typed break.
    { k: 'heading', l: 'Heading', type: 'area', d: 'Word of Mouth', in: [1, 2, 3],
      chars: { Retro: [null, 38, 26, 24], Lime: [null, 43, 26, 23], Grunge: [null, 38, 30, 30],
        Editorial: [null, 38, 17, 22], Pop: [null, 45, 22, 22],
        // Lattice's layout 1 draws no heading; layouts 3-4 are placeholders on Pop's numbers. Its layout 2 measured 2026-12-24 (limits.mjs testimonials --themes=5
        // --designs=1): 76 / 76 / 41, two lines at every width, as the frames set the seed.
        // Paperback's layout 2 measured 2026-12-16 (--designs=1 --upright): 61 / 60 / 46, the seed's two lines at 1440 and 768 and three at 390.
        // Its layout 3 measured 2026-12-30 (limits.mjs testimonials --themes=6 --designs=2 --upright): 61 / 36 / 21, one line at every width.
        Lattice: [null, 41, 22, 22], Paperback: [null, 46, 21, 22],
        // Headliner's layout 1 draws no heading; layouts 3-4 are Grunge's rows, written out. Its layout 2 measured 2026-12-21 (limits.mjs
        // testimonials --themes=7 --designs=1): 64 / 63 / 59, the head fitted to its widest word in the frame's centred measure, two lines at
        // 1440 and 768 and three at 390 on the seed.
        Headliner: [null, 59, 30, 30],
        // Midcentury's layout 2 measured 2026-12-18 (limits.mjs testimonials --themes=9 --designs=1): 48 / 47 / 41, the frame's two lines at 1440
        // and 768 and three at 390; layouts 3 and 4 are Headliner's, what `specAt` resolved until now.
        Midcentury: [null, 41, 30, 30],
        // Backline's layout 2 measured 2026-12-22 (limits.mjs testimonials --themes=8 --designs=1 --upright): 59 / 54 / 46, the frame's two lines
        // at 1440 and 768 and three at 390; layouts 3 and 4 are Pop's, what `specAt` resolved until now.
        Backline: [null, 46, 22, 22] },
      hint: 'Layouts 2, 3 and 4 each start from their own heading. A line break you type is '
          + 'kept in layout 2.' },
    // Layout 2 was the first design to head this section, so both of the plain
    // strings below reached it alone — FIELDS.media.soundcloud's case the other
    // way up, hence the layout in each hint. Layout 3's bento wall then gave
    // `sub` a second seat: its stat card sets the sentence the frame fills with
    // a fabricated event count.
    { k: 'sub',     l: 'Intro line', def: 'testiSub', in: [1, 2],
      // Paperback's layout 2 measured 2026-12-16: 185 / 111 / 123, the 768 line's one line (the frame sets it on one; the others wrap).
      // Midcentury's layout 2 measured 2026-12-18: 144 / 94 / 91, one line at 1440 and 768 and the frame's two at 390; layout 3 is the '*' row's.
      // Headliner's layout 2 measured 2026-12-21: 204 / 131 / 133, two lines at 768 where the seed's one and the frame's two at 390.
      // Lattice's layout 2 measured 2026-12-24: 192 / 124 / 127.
      // Paperback's layout 3 measured 2026-12-30: 124 / 85 / 119, a line past the frame's in the rating card, which has the room.
      chars: { Retro: [null, 114, 86], Lime: [null, 114, 87], Paperback: [null, 111, 85], Midcentury: [null, 91, 67], Headliner: [null, 131, 67], Backline: [null, 105, 67], Lattice: [null, 124, 67], '*': [null, 114, 67] },
      hint: 'The line under the heading in layout 2, and the sentence on the stat '
          + 'card in layout 3.' },
    // The seventh structured editor and the sixth repeater. Replaces a flattened
    // key set — quote/who/role reached one review of three, and nothing could
    // add a fourth — which is the pricing packages' case, not a textarea's.
    // Follows the `songs` rule: absent means the seeded QUOTES, [] means none.
    { k: 'quotes',  l: 'Reviews', type: 'quotes', max: 8,
      // Session 9 of the character-limits pass: read in every row at once, since
      // the walls (layouts 3 and 4) seat each row in a cell of its own width;
      // the quote is a block, and who · role · when were split jointly
      // (plans/char-limits.md).
      cols: {
        // Lattice layout 1 measured 2026-11-19 (limits.mjs testimonials --themes=5 --designs=0): `who` and
        // `role` 35 (77 / 63 / 35; each prints twice, in the caption and on its chip, and wraps), `when` 21
        // (62 / 47 / 21, the seed's own at 390). `quote` stays the shared 190 (measured open at 400: the card
        // grows). Layouts 2-4 are Pop's, unmeasured.
        // Headliner layout 1 measured 2026-11-24 (limits.mjs testimonials --themes=7 --designs=0): `who` and `role` 54 (179 / 91 / 54 and 179 / 91 / 54: each prints once, on its pill, and a pill
        // that takes a second line at 768 is the limit past 91; 54 is the 390 one-line limit), `when` 47 (148 / 76 / 47, one line), `quote` held to the shared 190 (measured open at 400: the figure grows
        // the section past its 730). Layouts 2-4 are Grunge's rows, written out.
        // Paperback layout 1 measured 2026-11-21 (limits.mjs testimonials --themes=6 --designs=0 --upright): `who` and `role` 45
        // (105 / 66-83 / 45: each prints once, on its chip, and wraps), `when` 31 (64 / 55 / 31: the script meets the star disc at 390),
        // `quote` 170 (measured 293 / 260 / 195 on three samples, 170 on the fourth, all-lower-case one `--check` adds: at 390 a 180-character review is nine lines and the card runs down over the foot trophy). Layouts 2-4 are Pop's, unmeasured.
        // Backline layout 1 measured 2026-11-25 (limits.mjs testimonials --themes=8 --designs=0 --upright): `who` 40 (122 / 67 / 40), `role` 40 (131 / 67 / 40) and `when` 40 (125 / 65 / 40): each prints once and
        // wraps inside its own pill or line, and 40 is the 390 one-line limit. The round stamp's rings are printed under the copy (`data-underprint`), so a pill crossing them is no collision; the score inside them is.
        // `quote` held to the shared 190 (measured open at 400: the card grows). Layouts 2-4 are placeholders: their numbers are the ones Backline resolved to before this row.
        // Midcentury layout 1 measured 2026-12-14 (limits.mjs testimonials --themes=9 --designs=0): `who` and `role` 42 (129 / 68 / 42 each: each prints
        // once, on its square tag, and 42 is the 390 one-line limit), `when` 36 (112 / 59 / 36, one line), `quote` held to the shared 190 (measured open at
        // 400: the band grows past its 730). Layouts 2-4 as `specAt` resolved them before (Headliner's `who`, `'*'`'s `role`, `when` and `quote`).
        // Paperback layout 2 measured 2026-12-16 (limits.mjs testimonials --themes=6 --designs=1 --upright): `who` 48 (133 / 94 / 48) and `role` 54
        // (157 / 104 / 54), each printing once in the card's foot beside its disc and wrapping, 48 and 54 the 390 lines; `quote` held to the shared 190
        // (measured open at 400: the card grows, and the tiles with it). `when` has no seat there (ledgered).
        // Midcentury layout 2 (plans/midcentury/layout-2.md, section 11): `who` and `role` print once in the card's foot beside the square of
        // initials, and `when` over the quote beside the clay quarter (the one layout 2 that draws it). Measured 2026-12-18 (limits.mjs
        // testimonials --themes=9 --designs=1): `who` 41 (107 / 69 / 41), `role` 45 (123 / 82 / 45) and `when` 47 (136 / 93 / 47), each the 390
        // one-line limit; `quote` held to the shared 190 (measured open at 400: the card grows, and the tiles with it).
        // Backline layout 2 measured 2026-12-22 (limits.mjs testimonials --themes=8 --designs=1 --upright): `who` 44 (117 / 75 / 44) and `role` 50
        // (138 / 92 / 50), once each in the card's foot; `when` 37 (139 / 90 / 37), after `re:` and beside the stars; `quote` the shared 190 (open).
        // Lattice layout 2 measured 2026-12-24 (limits.mjs testimonials --themes=5 --designs=1): `who` 34 (89 / 62 / 34) and `role` 58 (164 / 109 / 58), once each in the
        // card's foot, the 390 line each; `quote` the shared 190 (open at 400: the card grows, and the tiles with it). `when` has no seat there (ledgered).
        who: { Midcentury: [42, 41, 25, 27], Backline: [40, 44, 15, 27], Retro: [28, 48, 25, 27], Lime: [39, 45, 20, 27], Grunge: [28, 50, 25, 27],
          Editorial: [17, 27, 13, 27], Pop: [18, 32, 15, 27], Lattice: [35, 34, 15, 27],
          // Headliner's layout 2 measured 2026-12-21: `who` 54 (142 / 100 / 54) and `role` 63 (174 / 115 / 63), the 390 foot's one line each.
          // Paperback's layout 3 measured 2026-12-30 (--designs=2 --upright --extra-lines=quotes.who:2,quotes.role:2,sub): `who` 26 (56 / 26 / 147) and `role` 41 (63 / 41 / 163), three
          // lines beside the disc in the narrowest card, the 165 px one at 768; `quote` the shared 190 (open at 400: the card grows; user call).
          Paperback: [45, 48, 26, 23], Headliner: [54, 54, 25, 27] },
        quote: { Lime: [66, 190, 190, 190], Grunge: [68, 190, 190, 190], Editorial: [66, 190, 190, 190],
          Lattice: [190, 190, 190, 190], Paperback: [170, 190, 190, 190], Headliner: [190, 190, 190, 190], Midcentury: [190, 190, 190, 190], '*': [190, 190, 190, 190] },
        role: { Backline: [40, 50, 26, 29], Retro: [28, 48, 26, 29], Lime: [45, 48, 26, 27], Grunge: [28, 48, 26, 29], Lattice: [35, 58, 26, 29],
          Paperback: [45, 54, 41, 28], Headliner: [54, 63, 26, 29], Midcentury: [42, 45, 26, 29], '*': [26, 48, 26, 29] },
        when: { Backline: [40, 37], Retro: [30], Pop: [30], Lattice: [21], Paperback: [31], Headliner: [47], Midcentury: [36, 47], '*': [46] },
      },
      hint: { '*': 'Each row is one review. Layouts 1, 2 and 4 page through them; layout 3 '
          + 'gives each one a card on its wall, and a row with no name or role '
          + 'becomes a plain quote card there. The date line is the small type '
          + "above the quote in layout 1. Layout 2's selector takes the name's "
          + 'initials — layout 4 marks its card with the same initials; layouts 2, 3 '
          + 'and 4 have no seat for the date.',
        // Section 11 of plans/paperback/layout-2.md: the tiles keep a couple's `&` (section call 11).
        Paperback: 'Each row is one review. Layouts 1, 2 and 4 page through them; layout 3 '
          + 'gives each one a card on its wall, and a row with no name or role '
          + 'becomes a plain quote card there. The date line is the script over the quote in layout 1. '
          + "Layout 2's tiles take the name's initials, a couple's & kept (Sarah & Tom reads S&T) — layout 4 "
          + 'marks its card with initials too; layouts 2, 3 and 4 have no seat for the date. '
          + 'In layout 3 a card takes its colour from its place in the list.',
        // Section 11 of plans/midcentury/layout-2.md: the tiles keep the `&`, and the card prints the date line over the quote.
        Midcentury: 'Each row is one review. Layouts 1, 2 and 4 page through them; layout 3 '
          + 'gives each one a card on its wall, and a row with no name or role '
          + 'becomes a plain quote card there. The date line is the small line over the quote in layouts 1 and 2 '
          + '(layout 2 starts it as the kind of event, Summer wedding). '
          + "Layout 2's tiles take the name's initials, a couple's & kept (Sarah & Tom reads S&T) — layout 4 "
          + 'marks its card with initials too; layouts 3 and 4 have no seat for the date.',
        // Section 11 of plans/headliner/layout-2.md: the tiles keep the `&`, and the card has no seat for the date (user call, 2026-12-21).
        Headliner: 'Each row is one review. Layouts 1, 2 and 4 page through them; layout 3 '
          + 'gives each one a card on its wall, and a row with no name or role '
          + 'becomes a plain quote card there. The date line is the small line over the quote in layout 1. '
          + "Layout 2's tiles take the name's initials, a couple's & kept (Sarah & Tom reads S&T) — layout 4 "
          + 'marks its card with initials too; layouts 2, 3 and 4 have no seat for the date.',
        // Section 11 of plans/backline/layout-2.md: the tiles keep the `&`, and the card prints the date line after `re:`.
        Backline: 'Each row is one review. Layouts 1, 2 and 4 page through them; layout 3 '
          + 'gives each one a card on its wall, and a row with no name or role '
          + 'becomes a plain quote card there. The date line is the small line over the quote in layouts 1 and 2 '
          + '(layout 2 starts it as the kind of event and puts “re:” before it). '
          + "Layout 2's tiles take the name's initials, a couple's & kept (Sarah & Tom reads S&T) — layout 4 "
          + 'marks its card with initials too; layouts 3 and 4 have no seat for the date.',
        // Section 11 of plans/lattice/layout-2.md: the tiles keep the `&`, and the card has no seat for the date.
        Lattice: 'Each row is one review. Layouts 1, 2 and 4 page through them; layout 3 '
          + 'gives each one a card on its wall, and a row with no name or role '
          + 'becomes a plain quote card there. The date line is the small type above the quote in layout 1. '
          + "Layout 2's tiles take the name's initials, a couple's & kept (Sarah & Tom reads S&T) — layout 4 "
          + 'marks its card with initials too; layouts 2, 3 and 4 have no seat for the date.' } },
    // Backline's layouts 1 and 2 draw it too, in the round stamp (user calls, 2026-11-25 and 2026-12-22): seeded 5 there (`TESTI_RATING_BACKLINE`),
    // and an emptied one leaves the two rings bare. 4 is what the 38px inside the inner ring holds beside the `/5`.
    { k: 'rating',  l: 'Rating', d: TESTI_RATING, in: { Backline: [0, 1, 2], '*': [2] },
      chars: { Retro: [null, null, 8], Lime: [null, null, 7], Grunge: [null, null, 9], Editorial: [null, null, 5],
        Pop: [null, null, 7], Lattice: [null, null, 7], Paperback: [null, null, 4], Headliner: [null, null, 9], Backline: [4, 4, 7] },
      hint: { '*': 'The big number on the stat card, printed out of 5. Empty it to show how many reviews there are instead.',
        // Paperback's layout 3 (section 10 of its plan; user calls, 2026-12-30): the stars are drawn from the score, and no count takes its seat.
        Paperback: 'The big number on the rating card, out of 5. The five stars are drawn from it, to the nearest half. Left empty, the /5 and the stars go too; a score that is not a number from 0 to 5 stands alone.',
        Backline: 'Printed out of 5, in the round stamp (layouts 1 and 2; layout 2 on a computer screen only) and as the big number on the stat card (layout 3). '
          + 'Emptying it leaves no score in the stamp, and shows the review count on the stat card.' } },
    // Backline's layout-1 stamp (JP-188, RING_BACKLINE): `stamp` marks a field set in an svg that must fit it (limits.mjs judges it by `data-fit`).
    // Measured 2026-11-30 (limits.mjs testimonials --themes=8 --designs=0 --upright): 10 and 12, the arcs' room in prose; the art squeezes wider letters onto the arc.
    { k: 'ringLead', l: 'Stamp, first phrase', d: RING_BACKLINE.ringLead, in: { Backline: [0, 1], '*': [] }, stamp: true, chars: 10,
      hint: 'Round the upper left of the review stamp, in capitals. Left empty, it is not drawn. Layout 2 draws the stamp on a computer screen only, and not at all with both phrases and the rating empty.' },
    { k: 'ringTail', l: 'Stamp, second phrase', d: RING_BACKLINE.ringTail, in: { Backline: [0, 1], '*': [] }, stamp: true, chars: 12,
      hint: 'Round the lower right of the review stamp, in capitals. Left empty, it is not drawn.' },
    // Paperback's layout 1 (JP-226): the words round the star disc, drawn at tablet and phone width alone (the 1440 disc is a plain ring), in capitals by the svg.
    // Its layout 2 (section 11) draws them on the pink seal over the band's right-hand corner, at desktop width alone: the form's seal, glyph for glyph.
    { k: 'ringText', l: 'Star badge ring text', d: TESTI_RING_PAPERBACK, in: { Paperback: [0, 1], '*': [] }, chars: 29, stamp: 'fit',
      hint: 'The words round the star badge, in capitals. Layout 1 draws them on the review card at tablet and phone width (the desktop badge '
          + 'is a plain ring); layout 2 on the pink seal by the heading, on a computer screen only. Left empty, the ring is bare.' },
    // Midcentury's layout-2 card draws no stars (208:23776 holds no star, text or vector; section 11 of its plan), so its design 1 leaves.
    { k: 'stars',   l: 'Star rating', d: TESTI_STARS, in: { Midcentury: [2], Paperback: [1], '*': [1, 2] },
      // Paperback's layout 2 measured 2026-12-16: 115 / 76 / 42, the 390 row's one line beside the sparkle (each star a drawn cell).
      // Headliner's layout 2 measured 2026-12-21: 157 / 103 / 49, the run's one line in the card's top corner at 390, beside the quote mark.
      // Lattice's (section 11 of its plan) measured 2026-12-24: 156 / 104 / 50, the same corner, where the run wraps (50 is three rows at 390).
      chars: { Retro: [null, 44, 35], Lime: [null, 44, 32], Paperback: [null, 42, 33], Headliner: [null, 49, 36], Backline: [null, 35, 36], Lattice: [null, 50, 36], '*': [null, 44, 36] },
      hint: { '*': 'Layout 2 prints them in the corner of the card, beside the reviewer; layout 3 beside '
          + 'the faces on its stat card. Empty it to drop them.',
        // Headliner's layout 2 (section 11 of its plan) sets them in the card's top corner, opposite the big quote mark.
        Headliner: 'Layout 2 prints them in the top corner of the card, opposite the big quote mark; layout 3 beside '
          + 'the faces on its stat card. Empty it to drop them.',
        // Lattice's too (section 11 of its plan).
        Lattice: 'Layout 2 prints them in the top corner of the card, opposite the big quote mark; layout 3 beside '
          + 'the faces on its stat card. Empty it to drop them.' } },
    // Paperback's layout 2 (section 11) seeds `Book now`, the frame's, through `fieldSeed`; its pill stands alone under the card, so its
    // cap is the 390 pill's one line (200 / 119 / 61, measured 2026-12-16).
    // Midcentury's layout 2 (section 11 of its plan) seeds the same `Book now`, a square rust button under the card: 43, its one line at
    // 390 (147 / 88 / 43, measured 2026-12-18).
    // Headliner's (section 11 of its plan) the same words, a black box with the drawn `↗`: 55, its one line at 390 (196 / 116 / 55, measured 2026-12-21).
    // Lattice's (section 11 of its plan) the same words in the header's solid pale box: 38, its one line at 390 (140 / 85 / 38, measured 2026-12-24).
    { k: 'cta',     l: 'Button', d: 'Book Now', in: [1], chars: { Paperback: [null, 61], Midcentury: [null, 43], Headliner: [null, 55], Backline: [null, 45], Lattice: [null, 38], '*': [null, 16] },
      hint: 'The pill under the card, which scrolls to wherever the page takes a '
          + 'booking. Emptying it drops the pill. Layout 2 only.' },
  ],
  form: [
    { k: 'image',    l: 'Portrait', type: 'image', aspect: [1, 1], in: [0, 1],
      hint: { '*': 'The round photo beside your name. Layouts 1 and 2 — layouts 3 and 4 draw no credit row.',
        Headliner: 'The square photo beside your name. Layouts 1 and 2 — layouts 3 and 4 draw no credit row.',
        Backline: 'The tilted photo beside your name. Layouts 1 and 2 — layouts 3 and 4 draw no credit row.',
        Lattice: 'The square photo beside your name. Layouts 1 and 2 — layouts 3 and 4 draw no credit row.',
        Midcentury: 'The square photo beside your name. Layouts 1 and 2 — layouts 3 and 4 draw no credit row.' } },
    // Layout 2's stage shot. The section's two photographs are the artist and
    // the scene — the header's pair the other way up,
    // this one's `image` having been the artist since layout 1 drew it as an
    // avatar. FIELDS.media.soundcloud's case: it reaches one layout, so the
    // hint says which.
    // Paperback's layout 2 (section call 10 (1)) draws two photographs under the promises, at desktop alone: this is the left one,
    // and `photo2` the right.
    { k: 'photo',    l: 'Stage photo', type: 'image', aspect: [3, 2], in: { Paperback: [1, 2], '*': [1] },
      hint: { '*': 'The big picture above the heading. Layout 2 only.',
        Paperback: 'In layout 2, the left of the two pictures under the reasons to book, on a computer screen only. In layout 3, the picture behind the whole section, darkened under the words.',
        Midcentury: 'The left of the two pictures under the reasons to book. Layout 2 only, and on a computer screen only: tablets and phones show neither.',
        Headliner: 'The left of the two pictures under the reasons to book. Layout 2 only, and on a computer screen only: tablets and phones show neither.',
        Lattice: 'The left of the two pictures under the reasons to book. Layout 2 only, and on a computer screen only: tablets and phones show neither.',
        Backline: 'The left of the two taped pictures under the reasons to book. Layout 2 only, and on a computer screen only: tablets and phones show neither.' } },
    // Midcentury's layout 2 draws the same two (plans/midcentury/layout-2.md, section 10).
    // …and Headliner's (plans/headliner/layout-2.md, section 10), and Backline's, in taped polaroids (plans/backline/layout-2.md, section 10), and Lattice's (plans/lattice/layout-2.md, section 10).
    { k: 'photo2',   l: 'Second photo', type: 'image', aspect: [1, 1], in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      hint: 'The right of the two pictures under the reasons to book. On a computer screen only: tablets and phones show neither.' },
    // Paperback's layout-2 script over the heading (section 10), seeded with the frame's words, uncased, not drawn when emptied.
    // 39: one line at 390 (62 / 70 / 39, measured upright: the line is turned 2 degrees), section 10.
    // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 10) sets the line in Space Mono beside the three shapes, seeded `Book the act`:
    // 50, one line at 390 (limits.mjs form --themes=9 --designs=1, 2026-12-18: 86 / 97 / 50).
    // Headliner's layout 2 (plans/headliner/layout-2.md, section 10) sets it in Anton beside a black block arrow, seeded `Book the act`.
    { k: 'eyebrow',  l: 'Line over the heading', d: FORM2_PAPERBACK.eyebrow, in: { Paperback: [1], Midcentury: [1], Headliner: [1], Backline: [1], Lattice: [1], '*': [] },
      // Backline's layout 2 (plans/backline/layout-2.md, section 10; limits.mjs form --themes=8 --designs=1 --upright, 2026-12-22): 60 beside its `№` (one line at 390; 108 / 112 wide).
      // Lattice's layout 2 (plans/lattice/layout-2.md, section 10; limits.mjs form --themes=5 --designs=1, 2026-12-24) draws it as `[ 00N ] —— Book the act`: 36, one line at 390 (79 / 101 wide).
      chars: { Paperback: [null, 39], Midcentury: [null, 50], Headliner: [null, 59], Backline: [null, 60], Lattice: [null, 36] },
      hint: { '*': 'The handwritten line over the heading. Left empty, it is not drawn.',
        Midcentury: 'The small line over the heading, beside the three shapes. Left empty, it is not drawn.',
        Headliner: 'The small line over the heading, beside the arrow. Left empty, it is not drawn.',
        Lattice: 'The words beside the section number over the heading. The number follows the section’s place on the page. Left empty, neither is drawn.',
        Backline: 'The small line over the heading, after its Nº. Left empty, neither is drawn.' } },
    // A textarea, because the default breaks after "Let's make" — layout 2
    // keeps the break, the others read it as a space. Layout 3 starts from
    // formHeading3(name) and layout 4 from FORM_HEADING_4 — special-cased, as
    // `copyright` is, in sectionVm and EditPanel's fallback chain.
    // Session 10 of the character-limits pass: a display head held to its
    // frame's lines, as the testimonials' is; at layout 3 the cap is a typed
    // head's, which replaces the composed one (plans/char-limits.md).
    { k: 'heading',  l: 'Heading', type: 'area', d: "Let's make\nyour night unforgettable.",
      // Lattice's layout 1 measured 2026-11-19 (limits.mjs form --themes=5 --designs=0): 37 at 1440, 56 at
      // 768, 44 at 390, three lines in a 419 measure; the others are Pop's until their passes.
      // Paperback's layout 1 measured 2026-11-21 (limits.mjs form --themes=6 --designs=0 --upright): 41 at 1440 (a fourth line past it), 58 at 768, 46 at 390.
      // Headliner's layout 1 measured 2026-11-24 (limits.mjs form --themes=7 --designs=0): 31 at 1440 (a fourth line past it), 61 at 768, 46 at 390, in the content box
      // of a panel the form half stretches; 31 is under the seed's 36, so the seed is the floor and a 32-to-36 character head sets a fourth line at 1440 that the card
      // absorbs (the panel and the half grow together); layouts 2-4 are Grunge's, written out.
      // Backline's layout 1 measured 2026-11-25 (limits.mjs form --themes=8 --designs=0 --upright, every key below): 33 at 1440 (a fourth line past it; 61 at 768, 47 at 390),
      // under the seed's 36, so the seed is the floor and a 34-to-36 character head may set a fourth line there, which the two cards absorb together; layouts 2-4 are Pop's.
      chars: { Retro: [45, 36, 32, 20], Lime: [37, 37, 32, 19], Grunge: [36, 40, 41, 25],
        Editorial: [36, 42, 30, 12], Pop: [36, 40, 30, 17],
        // Lattice's layout 2 (plans/lattice/layout-2.md, section 10) measured 41 (49 / 60 / 41: the frame's two lines).
        // Paperback's layout 3 (plans/paperback/layout-3.md, section 9; limits.mjs form --themes=6 --designs=2 --upright, 2026-12-29, every key below) measured 28 (30 / 28 / 30: two lines).
        Lattice: [37, 41, 30, 17], Paperback: [41, 36, 28, 17], Headliner: [36, 38, 41, 25],
        // Backline's layout 2 (plans/backline/layout-2.md, section 10) measured 40 (40 / 40 / 46: the frame's two lines at 1440 and 768, three at 390).
        Backline: [36, 40, 30, 17],
        // Midcentury's layout 1 measured 2026-12-14 (limits.mjs form --themes=9 --designs=0, every key below): 32 at 1440 (a fourth line past it; 61 at 768, 46 at 390),
        // under the seed's 36, so the seed is the floor (the panel stretched to the form cell has room for the fourth line); layouts 3-4 as specAt resolved them before (Headliner's).
        // Its layout 2 (plans/midcentury/layout-2.md, section 10) measured 33 (46 / 33 / 41: the frame's three lines at 1440 and 390, two at 768), under its seed's 35, so
        // the seed is the floor: a 34- or 35-character head may set a third line at 768, which the block's minimum heights absorb.
        // Headliner's layout 2 (plans/headliner/layout-2.md, section 10; limits.mjs form --themes=7 --designs=1, 2026-12-21) measured 38 (42 / 48 / 38: the frame's two lines).
        Midcentury: [36, 35, 41, 25] },
      hint: 'Layout 3 starts from your name (“Book … for your event”) and follows it until you '
          + 'type your own; layout 4 starts from “Contact Us”. A line break you type is kept in '
          + 'layout 2.' },
    // Layout 4's small-caps line under the head, which printed the artist's
    // name until JP-054 gave it the frame's own word. Emptiable: it drops.
    { k: 'sub',      l: 'Line under the heading', d: FORM_SUB_4, in: [3],
      chars: { Retro: [null, null, null, 33], Lime: [null, null, null, 40], Grunge: [null, null, null, 44],
        Editorial: [null, null, null, 27], Pop: [null, null, null, 30], Paperback: [null, null, null, 23], Headliner: [null, null, null, 44] },
      hint: 'Layout 4 only. Leave it empty to hide it.' },
    { k: 'para',     l: 'Paragraph', type: 'area', def: 'formPara', in: [2], chars: [null, null, 210],
      hint: 'The line under the heading. Layout 3 only.' },
    // One a line down a column that hugs them, so the count is a block's
    // (session 10): open but where the column climbs into the head.
    { k: 'promises', l: 'Reasons to book', type: 'area', d: FORM_PROMISES.join('\n'), in: [0, 1], list: '\n',
      // Lattice's layout 1 measured 33 a line (the 390 row wraps past it) and holds the shared 9 a column
      // (16 measured, open). Its layout 2 (plans/lattice/layout-2.md, section 10) measured 65 a line (one line at 390; 112 / 133 wide) and keeps the shared 9
      // (16 measured, open: the 1440 row wraps and the narrow column grows).
      // Paperback's layout 1 measured 5 rows (the sixth meets the blob's art at 1440) and 20 a line at 390, under the seed's own 29
      // (the frame's longest, one line there), so the seed is the floor.
      // Headliner's layout 1 measured 39 a line (desktop 48, tablet 95, mobile 39: the row's text beside its numeral) and 9 rows (16 measured, open); layout 2 the shared row.
      // Backline's layout 1 measured 35 a line (the 390 row wraps past it; 43 / 80 wide) and holds the shared 9 rows (16 measured, open). Its layout 2
      // (plans/backline/layout-2.md, section 10) measured 55 a line (one line at 390; 95 / 105 wide) and keeps the shared 9 (16 measured, open: the 1440 row wraps).
      // Midcentury's layout 1 measured 31 a line (the 390 row wraps past it; 39 / 72 wide) and holds the shared 9 rows (16 measured, open). Its layout 2
      // (plans/midcentury/layout-2.md, section 10) measured 51 a line (one line at 390; 86 / 94 wide) and keeps the shared 9 (16 measured, open: the 1440 row wraps).
      // Headliner's layout 2 (plans/headliner/layout-2.md, section 10) measured 70 a line (one line at 390; 120 / 132 wide) and keeps the shared 9 (16 measured, open).
      // Paperback's layout 2 measured 56 a line (one line at 390; 94 / 103 wide), its own card (plans/paperback/layout-2.md, section 10). The count is open
      // (16 measured: the 1440 row wraps and the narrow column grows), held at layout 1's 5: past three the 1440 row takes a second line.
      chars: { Retro: [45, 32], Pop: [42, 31], Editorial: [34, 29], Lattice: [33, 65], Paperback: [29, 56], Headliner: [39, 70], Backline: [35, 55], Midcentury: [31, 51], '*': [34, 34] },
      count: { Editorial: [6, 9], Lattice: [9, 9], Paperback: [5, 5], Backline: [9, 9], '*': [9, 9] },
      rows: { placeholder: 'Promise', add: 'Add promise' },
      hint: 'The ticked list beside the form.' },
    // Layout 4's *What happens next* column (JP-079 · JP-081, user call,
    // 2026-09-29): the tenth repeater, { title, sub } per step, seeded with the
    // frames' three. It numbered the promises until then, one line a row.
    { k: 'steps',    l: 'Steps', type: 'steps', max: 6, in: [3],
      cols: { title: { Paperback: [null, null, null, 34], '*': [null, null, null, 41] }, sub: { Paperback: [null, null, null, 41], '*': [null, null, null, 44] } },
      hint: 'Numbered down the column beside the form, a title over a second line. A step prints '
          + 'only the lines you fill in; an empty row isn’t shown, and with none the column goes.' },
    // The sixth structured editor and the fifth repeater. Follows the `songs`
    // rule: an absent key means the seeded FORM_FIELDS (FORM_FIELDS_CARD at
    // layouts 2 and 3, JP-070; FORM_FIELDS_4 at layout 4, JP-054), an emptied
    // array means no boxes at all, and there is no null sentinel.
    // Session 10: the placeholder prints at layouts 1 and 4 alone (2 and 3 set
    // the label in the box), so it is uncapped there.
    { k: 'fields',   l: 'Form fields', type: 'formFields', max: 8,
      cols: {
        label: { Retro: [49, 46, 57, 22], Lime: [47, 52, 69, 27], Grunge: [52, 62, 76, 30],
          // Paperback's layout 2 measured 57 (86 / 126 / 57: the label is a line over its box), section 10.
          Editorial: [24, 33, 41, 14], Pop: [32, 33, 40, 19],
          // Lattice's layout 2 (section 10) measured 43 (57 / 97 / 43, a line over its box).
          Lattice: [40, 43, 40, 19], Paperback: [45, 57, 30, 15],
          // Headliner's layout 1 measured 48 (64 / 50 / 48); layouts 3-4 Grunge's, written out. Its layout 2 (section 10) measured 67 (92 / 143 / 67, a line over its box).
          Headliner: [48, 67, 76, 30],
          // Backline's layout 2 (section 10) measured 55 (75 / 119 / 55, a line over its box).
          Backline: [41, 55, 40, 19],
          // Midcentury's layout 1 measured 36 (48 / 38 / 36, a second line past it); layouts 3-4 Headliner's, as specAt resolved them before. Its layout 2 (section 10)
          // measured 52 (70 / 108 / 52: the label is a line over its box).
          Midcentury: [36, 52, 76, 30] },
        placeholder: { Retro: [37, null, null, 23], Lime: [41, null, null, 24], Grunge: [41, null, null, 24],
          // Paperback's layout 2 draws the hint in its box (section 10): 42, the 390 box's one line (65 / 94 / 42).
          Editorial: [41, null, null, 25], Pop: [35, null, null, 24],
          // Lattice's layout 2 draws the hint in its box (section 10): 50, the 390 box's one line (67 / 123 / 50).
          // Paperback's layout 3 draws it too: 22, half the 390 card's line (48 / 49 / 22).
          Lattice: [36, 50, null, 24], Paperback: [34, 42, 22, 20],
          // Headliner's layout 1 measured 39 (53 / 41 / 39); layout 4 Grunge's. Its layout 2 draws the hint in its box (section 10): 53, the 390 box's one line (71 / 120 / 53).
          Headliner: [39, 53, null, 24],
          // Backline's box clips a longer hint at 390 (30; 40 / 32 wide). Its layout 2 draws the hint in its box (section 10): 48, the 390 box's one line (62 / 101 / 48).
          Backline: [30, 48, null, 24],
          // Midcentury's 390 box clips a longer hint (30; 41 / 32 wide); layout 4 Headliner's. Its layout 2 draws the hint in its box (section 10): 43, the 390 box's
          // one line (56 / 90 / 43).
          Midcentury: [30, 43, null, 24] },
      },
      hint: { '*': 'One box each — two to a row in layouts 1 and 4 (layout 1 stacks them on a phone), '
          + 'one to a row in layouts 2 and 3, '
          + 'which set the label inside the box and draw no placeholder. An odd last box '
          + 'takes half a row in layout 1 and the whole of one in layout 4. The published '
          + 'form emails you what the visitor types. Layouts 2 and 3 start on their card’s three '
          + 'boxes and layout 4 on its own five until you edit them; after that your list shows '
          + 'in every layout.',
        Paperback: 'One box each — two to a row in layouts 1 and 4 (layout 1 stacks them on a phone), '
          + 'one to a row in layout 2, and in layout 3 one to a row on a computer and two on a tablet or phone. '
          + 'Layouts 2 and 3 set the label over the box and the hint in it. An odd last box '
          + 'takes half a row in layout 1 and the whole of one in layouts 3 and 4. The published '
          + 'form emails you what the visitor types. Layouts 2 and 3 start on their card’s three '
          + 'boxes and layout 4 on its own five until you edit them; after that your list shows '
          + 'in every layout.',
        Headliner: 'One box each — two to a row in layouts 1 and 4 (layout 1 stacks them on a phone), '
          + 'one to a row in layouts 2 and 3. Layout 2 sets the label over the box and the hint in it; '
          + 'layout 3 sets the label inside the box and draws no hint. An odd last box '
          + 'takes half a row in layout 1 and the whole of one in layout 4. The published '
          + 'form emails you what the visitor types. Layouts 2 and 3 start on their card’s three '
          + 'boxes and layout 4 on its own five until you edit them; after that your list shows '
          + 'in every layout.',
        Lattice: 'One box each — two to a row in layouts 1 and 4 (layout 1 stacks them on a phone), '
          + 'one to a row in layouts 2 and 3. Layout 2 sets the label over the box and the hint in it; '
          + 'layout 3 sets the label inside the box and draws no hint. An odd last box '
          + 'takes half a row in layout 1 and the whole of one in layout 4. The published '
          + 'form emails you what the visitor types. Layouts 2 and 3 start on their card’s three '
          + 'boxes and layout 4 on its own five until you edit them; after that your list shows '
          + 'in every layout.',
        Backline: 'One box each — two to a row in layouts 1 and 4 (layout 1 stacks them on a phone), '
          + 'one to a row in layouts 2 and 3. Layout 2 sets the label over a dotted line and the hint on it; '
          + 'layout 3 sets the label inside the box and draws no hint. An odd last box '
          + 'takes half a row in layout 1 and the whole of one in layout 4. The published '
          + 'form emails you what the visitor types. Layouts 2 and 3 start on their card’s three '
          + 'boxes and layout 4 on its own five until you edit them; after that your list shows '
          + 'in every layout.' } },
    { k: 'types',    l: 'Event types', type: 'area', d: FORM_TYPES.join(', '), in: [0], list: ',',
      // Paperback's layout 1 measured 6 chips (the 390 frame's two rows; a seventh wraps to a third), the item held to the shared 15.
      // Backline's 390 chips take a third row past 6 of the shared samples (10 / 8 wide); the item stays the shared 15 (36 measured).
      // Midcentury's 390 chips take a third row past 6 (9 / 7 wide); the item stays the shared 15 (32 measured).
      chars: [15], count: { Lime: [5], Grunge: [5], Lattice: [8], Paperback: [6], Backline: [6], Midcentury: [6], '*': [8] },
      rows: { placeholder: 'Event type', add: 'Add event type' },
      hint: 'The form opens on the first; empty hides the row. Layout 1 only. One per row; a comma starts a new row.' },
    // The chip row's label (JP-090), messageLabel's rule: the row it heads
    // stands whatever it says, so an emptied label reads the seed again.
    { k: 'typeLabel', l: 'Event type label', d: FORM_TYPE_LABEL, in: [0],
      chars: { Retro: [51], Lime: [52], Grunge: [58], Editorial: [37], Pop: [33], Lattice: [40], Paperback: [45], Headliner: [48], Backline: [41], Midcentury: [36] },
      hint: 'The label over the event types. Layout 1 only. Left empty, it shows Event type.' },
    { k: 'message',  l: 'Message box hint text', d: FORM_MESSAGE, in: [0, 3],
      chars: { Retro: [39, null, null, 53], Lime: [42, null, null, 54], Grunge: [42, null, null, 54],
        Editorial: [44, null, null, 58], Pop: [35, null, null, 54], Lattice: [39, null, null, 54], Paperback: [37, null, null, 44],
        Headliner: [41, null, null, 54], Backline: [30, null, null, 54], Midcentury: [30, null, null, 54] },
      hint: 'Layouts 1 and 4.' },
    // The message box's label (JP-082): the one box label that was a literal.
    { k: 'messageLabel', l: 'Message label', d: FORM_MSG_LABEL, in: [0, 3],
      chars: { Retro: [51, null, null, 45], Lime: [52, null, null, 59], Grunge: [58, null, null, 64],
        Editorial: [37, null, null, 35], Pop: [33, null, null, 41], Lattice: [40, null, null, 41], Paperback: [45, null, null, 33],
        Headliner: [48, null, null, 64], Backline: [41, null, null, 41], Midcentury: [36, null, null, 64] },
      hint: 'Layouts 1 and 4. Also heads the message in the email you receive. Left empty, it shows Message.' },
    // Dead until the submit was made real — this is now what the form is for.
    { k: 'email',    l: 'Email address', type: 'email', d: FORM_EMAIL,
      hint: 'Enquiries are mailed here: the button opens the visitor’s mail app with the form filled in, and so does the Booking Calendar’s layout-4 Send Enquiry, until the calendar has an address of its own. Empty leaves the button a picture. An address that isn’t valid also leaves the button a picture.' },
    { k: 'button',   l: 'Button', d: 'Book Now', in: [0, 3],
      // Lattice's layout 1 is a full-width bar with nothing beside it to crowd, so its measured 35 stands
      // (the shared 15 is Retro's and Lime's pill).
      chars: { Retro: [16, null, null, 36], Editorial: [15, null, null, 27], Pop: [15, null, null, 32],
        Lattice: [35, null, null, 36], Paperback: [34, null, null, 31], Headliner: [39, null, null, 36], Backline: [30, null, null, 36],
        // Midcentury's layout 1 is one nowrap line (MidcenturyPill): 26 is what the 390 form cell holds beside the arrow (the probe reads 31 by the page's edge, past the card).
        Midcentury: [26, null, null, 36], '*': [15, null, null, 36] },
      hint: 'Layouts 1 and 4. Layout 4 starts from “Check Availability”, and layout 1 from “Enquire” in Lime, Grunge, Editorial and Pop.' },
    // Layouts 2 and 3's card — the same component in both frames. Every one is
    // emptiable and drops what it fills, except the button: it is the submit,
    // so an emptied label falls back to `button`.
    // Session 10: the price is set whole (no priceParts split), so it is read
    // as prose; it shares a wrapping row with its unit (plans/char-limits.md).
    { k: 'price',     l: 'Price (layouts 2 and 3)', d: FORM_PRICE, in: [1, 2],
      chars: { Retro: [null, 32, 39], Lime: [null, 28, 35], Grunge: [null, 32, 39], Editorial: [null, 19, 23],
        // Paperback's layout 2 (section 10; limits.mjs form --themes=6 --designs=1 --upright, 2026-12-16): the price 11, one line of the 390 column at half the card's row (15 / 21 / 11);
        // its unit 28 (45 / 62 / 28, a second line past it); the bookings line 40 beside the stars (68 / 108 / 40); the button 38 (59 / 88 / 38).
        // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 10; limits.mjs form --themes=9 --designs=1, 2026-12-18): the price 11, one line of the 390 column at half
        // the card's row (12 / 20 / 11); its unit 26 (38 / 60 / 26); the bookings line 39 beside the stars (56 / 95 / 39); the button 37 (49 / 83 / 37). Layout 3's are the
        // numbers specAt resolved before (Headliner's 39 and 36, the '*' rows' 54 and 42), written out.
        // Headliner's layout 2 (plans/headliner/layout-2.md, section 10; limits.mjs form --themes=7 --designs=1, 2026-12-21): the price 11 and its unit 26, Midcentury's, though
        // alone they hold 14 (17 / 26 / 14) and 33 (48 / 78 / 33), so the name and the act type beside them keep their room (the pair, below: IDENTITY_CHARS.form); the
        // bookings line 50 beside the stars (73 / 126 / 50); the button 47 (63 / 110 / 47, a second line past it at 390).
        // Paperback's layout 3 measured 23 (23 / 48 / 28, one line; past what the bookings line leaves it, that line goes under it), its unit 65, held at 52, the bookings
        // line 47 (51 / 128 / 47), the button 43 (43 / 103 / 44).
        Pop: [null, 22, 26], Paperback: [null, 11, 23], Headliner: [null, 11, 39], Midcentury: [null, 11, 39],
        // Backline's layout 2 (plans/backline/layout-2.md, section 10; limits.mjs form --themes=8 --designs=1 --upright, 2026-12-22): the price 12 (14 / 22 / 12, fitted), its unit 27
        // (40 / 65 / 27), the bookings line 41 beside the stars (61 / 116 / 41), the button 39 (52 / 91 / 39, a second line past it at 390). Layout 3's are the numbers specAt resolved
        // before (Pop's 26 and 26, the '*' rows' 54 and 42), written out.
        Backline: [null, 12, 26],
        // Lattice's layout 2 (plans/lattice/layout-2.md, section 10; limits.mjs form --themes=5 --designs=1, 2026-12-24): the price 10 (17 / 26 / 10, fitted); its unit 18, though alone it
        // holds 21 (31 / 53 / 21), so the name and the act type beside it keep their room (the pair: IDENTITY_CHARS.form); the bookings line 32 beside the stars (46 / 95 / 32); the
        // button 33 (46 / 81 / 33, a second line past it at 390). Layout 3's are the numbers specAt resolved before (Pop's 26 and 26, the '*' rows' 54 and 42), written out.
        Lattice: [null, 10, 26] } },
    { k: 'priceUnit', l: 'Price note (layouts 2 and 3)', d: FORM_PRICE_UNIT, in: [1, 2],
      chars: { Lime: [null, 43, 54], Paperback: [null, 28, 52], Midcentury: [null, 26, 54], Headliner: [null, 26, 54], Backline: [null, 27, 54], Lattice: [null, 18, 54], '*': [null, 47, 54] } },
    { k: 'bookings',  l: 'Bookings line (layouts 2 and 3)', d: FORM_BOOKINGS, in: [1, 2],
      chars: { Retro: [null, 35, 41], Lime: [null, 32, 42], Paperback: [null, 40, 47], Midcentury: [null, 39, 42], Headliner: [null, 50, 42], Backline: [null, 41, 42], Lattice: [null, 32, 42], '*': [null, 36, 42] },
      hint: 'The five stars before it are drawn while this is filled.' },
    { k: 'cta',       l: 'Button (layouts 2 and 3)', d: FORM_CTA, in: [1, 2],
      chars: { Retro: [null, 36, 36], Lime: [null, 30, 36], Grunge: [null, 33, 36], Editorial: [null, 18, 22],
        Pop: [null, 20, 26], Paperback: [null, 38, 43], Headliner: [null, 47, 36], Midcentury: [null, 37, 36], Backline: [null, 39, 26], Lattice: [null, 33, 26] } },
    // Paperback's layout-2 card draws no line under its button (section 10).
    // …and nor does Midcentury's (plans/midcentury/layout-2.md, section 10).
    // …nor Headliner's (plans/headliner/layout-2.md, section 10), nor Backline's (plans/backline/layout-2.md, section 10), nor Lattice's (plans/lattice/layout-2.md, section 10).
    { k: 'note',      l: 'Line under the button (layouts 2 and 3)', d: FORM_NOTE, in: { Paperback: [], Midcentury: [2], Headliner: [2], Backline: [2], Lattice: [2], '*': [1, 2] },
      chars: { Lime: [null, 43, 54], Paperback: [null, 45, 52], '*': [null, 47, 54] } },
    // Paperback's layout-2 seal (section call 10 (3)), on the card's corner at desktop alone: the testimonials' layout-1 ring in a field of
    // the form's own, in capitals by the svg, the typed `·` set as the frame's bullet. Emptied, the disc and its star stay, bare.
    { k: 'ringText', l: 'Seal ring text', d: TESTI_RING_PAPERBACK, in: { Paperback: [1, 2], '*': [] }, chars: { Paperback: [null, 29, 30] }, stamp: 'fit',
      hint: 'The words round the seal, in capitals: in layout 2 the star on the form card’s corner, on a computer screen only; in layout 3 the vinyl on the picture. Left empty, the seal is bare.' },
    { k: 'badgeMode', l: 'Badge', type: 'select', d: 'rotating', opts: BADGE_MODES, in: { Paperback: [2], '*': [] },
      hint: 'Show the round badge turning, show it still, or hide it. Layout 3 only.' },
    // Backline's layout-2 stamp (plans/backline/layout-2.md, section 10; user call, 2026-12-22), over the card at desktop alone: three texts of the form's own.
    { k: 'stampLead', l: 'Stamp, first words', d: FORM2_BACKLINE.stampLead, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 10] }, stamp: true,
      hint: 'The first words round the stamp over the form card, in capitals. On a computer screen only: tablets and phones show no stamp. Empty all three stamp lines and it is not drawn.' },
    { k: 'stampTail', l: 'Stamp, second words', d: FORM2_BACKLINE.stampTail, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 12] }, stamp: true,
      hint: 'The second words round the stamp, in capitals. Left empty, they are not drawn.' },
    { k: 'stampNote', l: 'Stamp, middle', d: FORM2_BACKLINE.stampNote, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 5] }, stamp: true,
      hint: 'The words in the middle of the stamp, as typed. Left empty, they are not drawn.' },
    { k: 'available', l: 'Eyebrow (layout 3)', d: FORM_AVAILABLE, in: [2], chars: { Paperback: [null, null, 43], '*': [null, null, 61] },
      hint: 'The small line above the heading. Leave it empty to hide it.' },
  ],
  footer: [
    // Session 11 of the character-limits pass (plans/char-limits.md): a display
    // head held to its frame's lines, the seed's 36 its floor on four templates. Lattice's measured
    // 2026-11-20 (limits.mjs footer --themes=5): 37 at all three widths, three lines in its 11em measure.
    // Paperback's layout-1 footer draws no statement (its frames set the name, the pills and a photograph), so the panel does not offer it there;
    // its design 1, *Statement* (plans/paperback/layout-2.md, section 12), sets it large at the left column's foot, seeded FOOTER2_PAPERBACK's,
    // measured 2026-12-16 (limits.mjs footer --themes=6 --designs=1 --upright): 44, the frame's two lines at 1440 and 768 and three at 390 (47 / 47 / 44).
    // Midcentury's layout-1 frames draw no statement either (section 11); its design 1, *Statement* (plans/midcentury/layout-2.md, section 12), sets it in
    // League Spartan at the left column's foot (under the top row narrow), seeded FOOTER2_MIDCENTURY's.
    // Headliner's design 1, *Statement* (plans/headliner/layout-2.md, section 12), sets it in Anton at the left column's foot (under the top row narrow),
    // seeded FOOTER2_HEADLINER's; its design 0 prints the tagline in the same key (FOOTER_STATEMENT_HEADLINER). Its design 1 measured 2026-12-21 (limits.mjs footer
    // --themes=7 --designs=1, the fitted floor, FLOOR_AT): 44 (46 / 48 / 44).
    // Backline's design 1, *Statement* (plans/backline/layout-2.md, section 12), sets it in TT2020 in the same seats, seeded FOOTER2_BACKLINE's, and measured
    // 2026-12-22 (limits.mjs footer --themes=8 --designs=1, the fitted floor): 41, the frame's two lines at 1440 and 768 and three at 390 (42 / 41 / 47).
    // Lattice's design 1, *Thin circle* (plans/lattice/layout-2.md, section 12), sets it in the wide Archivo in the same seats, seeded FOOTER2_LATTICE's, and measured
    // 2026-12-28 (limits.mjs footer --themes=5 --designs=1, the fitted floor): 44, the frame's three lines (44 / 46 / 45).
    { k: 'statement', l: 'Statement', type: 'area', d: FOOTER_STATEMENT, in: { Paperback: [1], Midcentury: [1], Headliner: [0, 1], Backline: [0, 1], Lattice: [0, 1], '*': [0] },
      chars: { Grunge: [45], Lattice: [37, 44], Paperback: [null, 44], Headliner: [59, 44], Backline: [74, 41], Midcentury: [36, 41], '*': [36] } },
    // Paperback's design-1 seal (section call 12): the words round the turned white disc by the name, the header vinyl's layout-1 words, in
    // capitals by the svg, the typed `·` set as the frame's bullet. Emptied, the disc and its vinyl stay, bare; the Seal select hides it all.
    // Its cap is the seed's 30, the frame's floor: prose of 30 capitals runs 284 on the arc the seed's 282.1 fills (29 / 29 / 33 measured).
    { k: 'ringText', l: 'Seal ring text', d: BADGE_PAPERBACK, in: { Paperback: [1], '*': [] }, chars: 30, stamp: 'fit',
      hint: 'The words round the seal by your name, in capitals. Left empty, the seal is bare. The Seal select below hides the whole seal.' },
    // Backline's design-1 stamp (plans/backline/layout-2.md, section 12; user call, 2026-12-22): three texts of the footer's own, at all three widths.
    // Measured 2026-12-22 (limits.mjs footer --themes=8 --designs=1): 11, 13 and 13, the arcs' and the inner ring's room.
    { k: 'stampLead', l: 'Stamp, first words', d: FOOTER2_BACKLINE.stampLead, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 11] }, stamp: true,
      hint: 'The first words round the stamp by your name, in capitals. Empty all three stamp lines and it is not drawn.' },
    { k: 'stampTail', l: 'Stamp, second words', d: FOOTER2_BACKLINE.stampTail, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 13] }, stamp: true,
      hint: 'The second words round the stamp, in capitals. Left empty, they are not drawn.' },
    { k: 'stampNote', l: 'Stamp, middle', d: FOOTER2_BACKLINE.stampNote, in: { Backline: [1], '*': [] }, chars: { Backline: [null, 13] }, stamp: true,
      hint: 'The words in the middle of the stamp, as typed. Left empty, they are not drawn.' },
    // Paperback's footer photograph, the tilted keyline card between the name and the right-hand edge. Seeded (PAPERBACK_PHOTOS.footer);
    // no other template's footer draws a photograph, so no other template offers the box.
    { k: 'image', l: 'Photo', type: 'image', aspect: [5, 4], in: { Paperback: [0], '*': [] },
      hint: 'The tilted photo card in the footer. Paperback only.' },
    // The eighth structured editor and the seventh repeater — and the section's
    // whole sitemap, which was a constant no field could reach. Follows the
    // `songs` rule: an absent key means the seeded FOOTER_LINKS, an emptied
    // array means no links at all, and there is no null sentinel.
    { k: 'links',    l: 'Footer links', type: 'links', max: 10,
      // Read in every row at once: the two columns stand side by side (session 11).
      // Lattice's measured: 19 at 390 (a one-line label in its 159-wide cell; 24 at 1440, 41 at 768).
      // Paperback's design 1 (layout 2's footer, plans/paperback/layout-2.md, call 3) carries design 0's numbers until its section measures them.
      // Paperback's design 1 measured 2026-12-16 (section 12): 25, a one-line label in a column held to half the row, so every row holds it at once (28 / 44 / 25).
      // Midcentury's design 1 (layout 2's footer, plans/midcentury/layout-2.md, call 3) measured 2026-12-18 (section 12; limits.mjs footer --themes=9 --designs=1):
      // the label 20, and below its `cta` 41, its `copyright` 39 and the identity title's 33.
      // Headliner's design 1 (layout 2's footer, plans/headliner/layout-2.md, section 12) measured 2026-12-21 (limits.mjs footer --themes=7 --designs=1): the label 26
      // (30 / 48 / 26: one line, its column an equal share of the row), and below its `cta` 53, its `copyright` 56 and the identity title's 42.
      // Backline's design 1 (layout 2's footer, plans/backline/layout-2.md, section 12) measured 2026-12-22 (limits.mjs footer --themes=8 --designs=1): the label 22
      // (24 / 40 / 22), and below its `cta` 43 (53 / 88 / 43), its `copyright` 51 (193 / 96 / 51) and the identity title's 39.
      // Lattice's design 1 (layout 2's footer, plans/lattice/layout-2.md, section 12) measured 2026-12-28 (limits.mjs footer --themes=5 --designs=1): the label 17
      // (19 / 31 / 17), and below its `cta` 37 (47 / 73 / 37), its `copyright` 35 (141 / 76 / 35) and the identity title's 30.
      cols: { label: { Retro: [19], Lime: [28], Grunge: [28], Editorial: [20], Pop: [14], Lattice: [19, 17], Paperback: [47, 25], Headliner: [19, 26], Backline: [17, 22], Midcentury: [16, 20] } },
      hint: {
        '*': 'The list is halved into two columns, in order. A link scrolls to a section on the page, or opens a web address in a new tab.',
        // Lattice's layout-1 frames set the links as a grid read across (plans/lattice/layout-1.md, section 11); its *Thin circle* footer
        // (layout 2's, plans/lattice/layout-2.md, section 12) as two columns read down.
        Lattice: 'On the Dotted disc footer the links stand two to a row, read across and then down; on the Thin circle footer, two columns, the first half over the second. A link scrolls to a section on the page, or opens a web address in a new tab.',
        // Paperback's layout-1 frames set them as a row of pills that wraps (plans/paperback/layout-1.md, section 11); its *Statement* footer
        // (layout 2's, section 12) as two columns read down.
        Paperback: 'On the Guest list footer the links are pills in a row that wraps; on the Statement footer, two columns, the first half over the second. A link scrolls to a section on the page, or opens a web address in a new tab.',
        // Midcentury's frames draw one column of them under `About` (plans/midcentury/layout-1.md, section 11).
        // …and its *Statement* footer (layout 2's, plans/midcentury/layout-2.md, section 12) two columns read down.
        Midcentury: 'On the Guest list footer the links stand in one column, in order; on the Statement footer, two columns, the first half over the second. A link scrolls to a section on the page, or opens a web address in a new tab; one with no target prints as plain words.',
      } },
    // Backline's layout-1 footer (JP-189, FOOTER_HEADS_BACKLINE), and Headliner's (JP-210): a head over each of the two derived columns and over the Social
    // column. A head stands only over a column with rows, and an emptied one leaves its seat blank.
    // Measured 2026-11-30 (limits.mjs footer --themes=8 --designs=0), all one-line seats: the heads 22 (narrow binds), a Social name 17
    // (narrow, the links' own), the list's heading 44 (1440), its box hint 34 (1440) and its button 31 (1440).
    // Headliner's, 2026-12-01 (--themes=7), its three columns 128.67 wide at 1440 and about 100.65 narrow: the heads 15 on one line
    // (768 binds), the list's heading 49, hint 40 and button 34 (1440 binds each). A link label and a Social name are 19 over TWO lines
    // (--extra-lines=links.label,socials.label): on one line the narrow columns hold 11, one over the seeded Soundcloud and Repertoire.
    // Midcentury's (section 11): `About` over its one column of links and `Connect` over Social (`footHeadsSeed`); it draws no second head.
    // Measured 2026-12-14 (limits.mjs footer --themes=9 --designs=0), every seat one line: a head, a link label and a Social name 16 (390 binds, the
    // 142 column), the list's heading 28 (768), its box hint 24 (768: past it the box cuts it), its button and the fallback Book link 25 (768),
    // the region's heading and a region line 21 (1440, the 186 column; six lines, a judgement: the probe ran open to 16), the copyright 40 (768 and 390).
    { k: 'exploreLabel', l: 'First column heading', d: FOOTER_HEADS_BACKLINE.exploreLabel, in: { Backline: [0], Headliner: [0], Midcentury: [0], '*': [] },
      chars: { Backline: [22], Headliner: [15], Midcentury: [16] },
      hint: { '*': 'Over the first half of the footer links.', Midcentury: 'Over the footer links. Left empty, it is not drawn.' } },
    { k: 'moreLabel',    l: 'Second column heading', d: FOOTER_HEADS_BACKLINE.moreLabel, in: { Backline: [0], Headliner: [0], '*': [] }, chars: { Backline: [22], Headliner: [15] },
      hint: 'Over the second half of the footer links.' },
    { k: 'socialLabel',  l: 'Social heading', d: FOOTER_HEADS_BACKLINE.socialLabel, in: { Backline: [0], Headliner: [0], Midcentury: [0], '*': [] },
      chars: { Backline: [22], Headliner: [15], Midcentury: [16] } },
    // The twelfth repeater, the `songs` rule: an absent key means the seeded FOOTER_SOCIALS, an emptied array no Social column.
    { k: 'socials', l: 'Social links', type: 'socials', max: 6, in: { Backline: [0], Headliner: [0], Midcentury: [0], '*': [] },
      cols: { label: { Backline: [17], Headliner: [19], Midcentury: [16] } },
      hint: 'A name with a web address opens it in a new tab. Without one it prints as plain words.' },
    // …and its guest list (JP-190, JP-211; `guestSeed`). It mails the Enquiry Form's address; with none, or with the button emptied,
    // the Book pill takes its place.
    // Midcentury's (section 11) reads all three, its own hint and button (`GUEST_MIDCENTURY`), mailed the same way.
    { k: 'guestLabel',       l: 'Guest list heading', d: GUEST_BACKLINE.guestLabel, in: { Backline: [0], Headliner: [0], Midcentury: [0], '*': [] },
      chars: { Backline: [44], Headliner: [49], Midcentury: [28] },
      hint: 'Also the subject of the email a sign-up writes.' },
    // Paperback's layout-1 guest list shares the key and the seed (JP-227); its cap is its own.
    { k: 'guestPlaceholder', l: 'Guest list box hint', d: GUEST_BACKLINE.guestPlaceholder, in: { Backline: [0], Paperback: [0], Headliner: [0], Midcentury: [0], '*': [] },
      chars: { Backline: [34], Paperback: [41], Headliner: [40], Midcentury: [24] } },
    { k: 'guestCta',         l: 'Sign-up button', d: GUEST_BACKLINE.guestCta, in: { Backline: [0], Headliner: [0], Midcentury: [0], '*': [] },
      chars: { Backline: [31], Headliner: [34], Midcentury: [25] },
      hint: 'Opens the visitor’s mail app with an email to the Enquiry Form’s address; nothing is collected. With no address there, or with this empty, the footer shows the Button below instead.' },
    // Paperback's layout-1 guest list (JP-227, GUEST_PAPERBACK): the frame's newsletter, drawn while the page carries an Enquiry Form (its address is where a
    // sign-up is mailed). `guestPlaceholder` is Backline's key with the same seed; the box's label above it is `guestEmailLabel` (Backline's `guestLabel` is its heading).
    // Midcentury's third column (call 8, user call 2026-12-14; REGION_MIDCENTURY): a heading over plain lines, one a line, not links. Each line and the
    // heading drop when emptied; an emptied list drops the column, heading and all.
    { k: 'regionLabel', l: 'Third column heading', d: REGION_MIDCENTURY.regionLabel, in: { Midcentury: [0], '*': [] }, chars: { Midcentury: [21] },
      hint: 'Over the region lines. Left empty, it is not drawn.' },
    { k: 'region', l: 'Region lines', type: 'area', d: REGION_MIDCENTURY.region, in: { Midcentury: [0], '*': [] }, list: '\n',
      chars: { Midcentury: [21] }, count: { Midcentury: [6] },
      hint: 'One line each, printed as plain words under the third heading (the area you travel, your radius). Empty hides the column.' },
    { k: 'guestHeading',    l: 'Guest list heading', d: GUEST_PAPERBACK.guestHeading, in: { Paperback: [0], '*': [] }, chars: 23,
      hint: 'Also the subject of the email a sign-up writes. Left empty, the heading is not drawn.' },
    { k: 'guestEmailLabel', l: 'Guest list box label', d: GUEST_PAPERBACK.guestEmailLabel, in: { Paperback: [0], '*': [] }, chars: 57,
      hint: 'The small line over the email box. Left empty, it is not drawn.' },
    { k: 'guestButton',     l: 'Sign-up button', d: GUEST_PAPERBACK.guestButton, in: { Paperback: [0], '*': [] }, chars: 36,
      hint: 'Opens the visitor’s mail app with an email to the Enquiry Form’s address; nothing is collected. With no address there, or with this empty, the footer shows the Button below instead.' },
    // Dead until the pill was given a target — the calendar's `cta`, which was
    // a field that edited nothing until it labelled that section's foot pill.
    // Its cap is a joint split with the link labels, which share its column
    // (session 11).
    // Lattice's bracket box stands alone under the links, so its cap is the page's (measured: 36 at 390,
    // 49 at 1440, 82 at 768).
    // Backline's layout 1 measured 2026-11-25 (limits.mjs footer --themes=8 --designs=0): 31 at 1440, 35 narrow, walked with the arrow beside it.
    // Paperback's design 1 (layout 2's footer) carries design 0's 36 until its section measures it.
    // Paperback's design 1 measured 2026-12-16 (section 12): 55, the pill one line up to its column's width at 390 (67 / 108 / 55), as the testimonials' 61.
    { k: 'cta',      l: 'Button', d: 'Book Now', chars: { Editorial: [12], Pop: [11], Lattice: [36, 37], Paperback: [36, 55], Headliner: [41, 53], Backline: [31, 43], Midcentury: [25, 41], '*': [16] },
      hint: {
        '*': 'Books at the enquiry form, the calendar or the pricing section — whichever the page carries. Empty drops the button.',
        Backline: 'On the Statement footer, always shown. On the Guest list footer, shown only in the guest list’s place: when the Enquiry Form has no address, or the sign-up button is empty. Books at the enquiry form, the calendar or the pricing section. Empty drops the button.',
        Paperback: 'On the Statement footer, always shown. On the Guest list footer, shown only in the guest list’s place: when the page has no Enquiry Form (or its address is empty), or the sign-up button is empty. Books at the enquiry form, the calendar or the pricing section. Empty drops the button.',
        // …and on its *Statement* footer (layout 2's, plans/headliner/layout-2.md, section 12) always shown, the orange button under the links.
        Headliner: 'On the Statement footer, always shown. On the Guest list footer, shown only in the guest list’s place: when the Enquiry Form has no address, or the sign-up button is empty. Books at the enquiry form, the calendar or the pricing section. Empty drops the button.',
        Midcentury: 'On the Statement footer, always shown. On the Guest list footer, shown only in the guest list’s place, as a link like Subscribe: when the Enquiry Form has no address, or the sign-up button is empty. Books at the enquiry form, the calendar or the pricing section. Empty drops it.',
      } },
    // The same key the header's seal takes: `vm.showBadge` already reads this
    // section's own content, so the footer's seal was hidable by nothing only
    // because no field here named it.
    // Backline's footer draws no seal and no disc (1:6867 · 1:18639 · 1:19969), so it does not offer the select.
    // Paperback's *Statement* footer (design 1, section 12) draws its own seal, the ring of words round a vinyl by the name.
    // Lattice's *Thin circle* footer (plans/lattice/layout-2.md, section 12) reads the select too (user call, 2026-12-28): one stored value for both designs.
    { k: 'showBadge', l: 'Seal', type: 'select', opts: SHOW_HIDE, d: 'show', in: { Backline: [], Paperback: [0, 1], Lattice: [0, 1], '*': [0] },
      hint: { Lattice: 'The dotted disc on the Dotted disc footer (computer and tablet), or the thin circle by your name on the Thin circle footer (a small grid of dots on a tablet).', Paperback: 'The initials disc by the photo on the Guest list footer, or the ring seal by your name on the Statement footer.', Headliner: 'The red square of letters beside the name in the footer. The header’s square always shows.', Midcentury: 'The logo mark over your name in the footer. The header’s mark always shows.' } },
    // Defaults to copyrightOf(name), special-cased.
    { k: 'copyright', l: 'Small print',
      // Lattice's measured: 25 at 390, a one-line copyright beside the credit (75 at 768, 157 at 1440).
      // Paperback's design 1 (layout 2's footer) carries design 0's 34 until its section measures it.
      // Paperback's design 1 measured 2026-12-16 (section 12): 57, one line beside the credit at 390 (221 / 110 / 57).
      // Headliner's design 1 measured 2026-12-21 (section 12): 56, one line beside the credit at 390 (238 / 119 / 56).
      chars: { Retro: [31], Lime: [28], Grunge: [32], Editorial: [24], Pop: [35], Lattice: [25, 35], Paperback: [34, 57], Headliner: [39, 56], Backline: [36, 51], Midcentury: [40, 39] } },
  ],
}

/* ------------------------------------------------------------------ *
 * §4.9 Helpers
 * ------------------------------------------------------------------ */

// Perceived luminance, 0..1.
export function lum(hex) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

// Luminance-based black/white picker. Threshold 0.58 — not 0.5.
export function contrast(hex) {
  return lum(hex) > 0.58 ? '#141414' : '#FFFFFF'
}

// Opaque blend of two hexes, `t` of the way from a to b. Used for the torn
// paper edges (§10.2), which must be opaque because they overlap the section
// boundary and cannot be an rgba() overlay.
export function mix(a, b, t) {
  const ch = (i) => {
    const x = parseInt(a.slice(i, i + 2), 16), y = parseInt(b.slice(i, i + 2), 16)
    return Math.round(x + (y - x) * t).toString(16).padStart(2, '0')
  }
  return `#${ch(1)}${ch(3)}${ch(5)}`
}

// Hex → rgba() string.
export function rgba(hex, a) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${a})`
}

// Theme casing transform. 'title' is a passthrough, not title-casing.
export function caseText(t, casing) {
  if (casing === 'lower') return String(t).toLowerCase()
  if (casing === 'upper') return String(t).toUpperCase()
  return t
}

// The footer's small print, off the artist's name. sectionVm and EditPanel both read it.
// The sign, not the letter (JP-118, user call, 2026-10-08): all five footer frames
// type a capital C ("C 2026 Kai Mercer"), Pop's in a face with no © to type, and the
// seed copied it until the tester read it as the © it stands for. Each template's
// footer face draws its own ©; a small print the artist typed is never touched.
export const copyrightOf = (name) => `© 2026 ${name}`
// The enquiry form's layout-3 head, off the artist's name for the same reason
// (JP-070, user call, 2026-09-29): every layout-3 frame reads "Book Kai for /
// your event", which names its mock artist. Only while the heading key is
// absent, so a typed head stops following the name. Layout 3 does not set
// `pre-wrap`, so the break folds to a space there.
// Paperback's prints the first name alone, as its frames do (plans/paperback/layout-3.md, section 9; user call, 2026-12-29), so its heading stays on one line at 768. A name
// that opens on a word that names nobody (`The Midnight Set`, `DJ Max`) stays whole.
export const formHeading3 = (name, themeName) => {
  const [first] = String(name ?? '').trim().split(/\s+/)
  return `Book ${themeName === 'Paperback' && !/^(the|dj|mc)$/i.test(first) ? first : name} for\nyour event`
}

// The town alone: the header's Location up to its first comma (JP-187, QA round 4, user call, 2026-12-04). Backline's
// layout-1 calendar ticket, Paperback's layout-1 bio line (JP-228) and Lattice's layout-1 bio foot (JP-249, user call,
// 2026-12-08) print `Manchester` where the field reads `Manchester, UK`; every other seat prints it whole.
export const townOf = (location) => String(location ?? '').split(',')[0].trim()

// F1 — the artist's role and home town, as the header's Kicker and Location
// hold them: the one place either is typed. Raw, so an absent key still means
// "the seed" and an emptied one means "none" in every section sectionVm
// builds; the page's other sections have no field of their own for either.
// JP-037 added the tag chips, list and Show / Hide alike: the bio draws the
// header's row, so it reads the header's words and the header's switch.
export const headerIdentity = (sections) => {
  const c = sections.find((s) => s.cat === 'header')?.c ?? {}
  return { kicker: c.kicker, location: c.location, tags: c.tags, showTags: c.showTags }
}

// JP-052 — the page's packages, as the Pricing section holds them, for the
// booking calendar's layout-4 package card: the `identity` precedent, one
// section reading another's content through sectionVm's arguments. Resolved
// exactly as pricing's own sectionVm resolves `tierList` — an absent key is
// the seeded TIERS, blank rows are dropped — and `[]` with no pricing section
// on the page, which is the card's not-drawn state. Raw: the calendar cases.
// At pricing layout 3 an absent key is TIERS_3 instead (JP-070), and at
// Lime's, Grunge's, Editorial's and Pop's layout 1 TIERS_1 (JP-089); both differ in
// tags alone, and the card reads no tags, so TIERS serves here whatever the
// pricing section's layout.
// An absent key is the pricing section's own seed (`tiersSeed`, its design's), so the calendar's package card names the price the
// pricing section prints: the seeds differ in name and price only at Paperback's layouts 2 (TIERS2_PAPERBACK's £1,200) and 3 (TIERS3_PAPERBACK), the rest in tags.
export const pageTiers = (sections, themeName) => {
  const p = sections.find((s) => s.cat === 'pricing')
  if (!p) return []
  return (Array.isArray(p.c?.tiers) ? p.c.tiers : tiersSeed(themeName, designOf('pricing', p.arch ?? 0, themeName))).filter((t) => !blankRow(t, TIER_KEYS))
}

// JP-053 — the address the page's enquiries go to, as the enquiry form holds
// it, for the booking calendar's layout-4 wizard, whose Send Enquiry mails the
// visitor's answers there: pageTiers()' cross-section read again. Resolved
// exactly as the form's own sectionVm resolves `vm.formEmail` — an absent key
// is the seed, and emailAddr() folds an empty or refused address to '' — and
// '' with no form section on the page. It is the wizard's address only while
// the calendar's own `email` key is absent (JP-076, a follow-the-form chain,
// copyrightOf()'s shape): sectionVm resolves a typed one ahead of this, so a
// page with no form can still send. With neither, the pills stay spans, the
// form's own no-address state.
export const pageEmail = (sections) => {
  const f = sections.find((s) => s.cat === 'form')
  if (!f) return ''
  return emailAddr(f.c?.email !== undefined ? f.c.email : FORM_EMAIL)
}

export function fieldDefault(f) { return f.def ? DEFS[f.def] : (f.d != null ? f.d : '') }

// Layouts 3 and 4's heading fallbacks, per category — each page's own heads
// (layout 4's QA, 2026-09-15, the form's, JP-054, and the repertoire's, JP-081;
// layout 3's JP-070, 2026-09-28, which took in the calendar's "Book Me").
// sectionVm and fieldSeed both read these, and at layouts 3 and 4 the
// repertoire's wins over its song count in both.
export const HEADING_3 = {
  repertoire: REP_HEADING_3, gallery: GALLERY_HEADING_3, pricing: PRICING_HEADING_3,
  calendar: CAL_HEADING_3, map: MAP_HEADING_3, testimonials: TESTI_HEADING_3,
}
export const HEADING_4 = {
  // The video band's head is the frame's "See *me* in action", not the
  // gallery's "See *us*" (Retro layout 4's recorded trap).
  video: VIDEO_HEADING_4,
  repertoire: REP_HEADING_4, calendar: CAL_HEADING_4, gallery: GALLERY_HEADING_4, map: MAP_HEADING_4,
  testimonials: TESTI_HEADING_4, form: FORM_HEADING_4,
}

// What a field shows while its key is absent — EditPanel's box, and the seed
// scripts/limits.mjs measures against. The fields whose default is computed
// rather than written down: the header's title is the artist's name, the
// footer's small print and the form's layout-3 head are composed from it, the
// repertoire's heading counts the songs, and a few seeds follow the layout.
// Each mirrors what sectionVm resolves, so panel and canvas never disagree.
// The calendar's address is the form's until one is typed (JP-076). The
// header's kicker left the chain with JP-061: its `d` is its seed at every
// layout, and the layout-3 card's line is a field of its own. The map's kicker
// and list label were in it (mapKickerSeed, mapListLabelSeed) until the
// 2026-11-12 label removals left each one design, so `d` is their seed; the
// map's coverage joined with JP-105 (mapRadiusSeed). Layouts 3 and 4's heads
// come ahead of the song count, which sectionVm's later assignment says the
// other way round (JP-070, JP-081).
// The artist's initials, at most two: the placeholder discs' letters, and the Headliner calendar's disc.
export const initialsOf = (name) =>
  String(name).trim().split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase()

export function fieldSeed({ cat, f, themeName, design, c = {}, artistName, email, seedImages }) {
  const songs = Array.isArray(c.songs) ? c.songs : songSeed(themeName, design)
  // The gallery's opening caption goes with the sample photograph (JP-246); `seedImages` is the template's sample list.
  if (f.k === 'openCaption' && cat === 'gallery') return galleryOpenSeed(c.images, seedImages)
  // Paperback's layout-3 gallery counts its photos in a word of its own.
  if (f.k === 'countLabel' && cat === 'gallery') return galleryCountOf(Array.isArray(c.images) ? c.images : seedImages)
  // Headliner's layout-1 hero rings a numeral where the others ring the name (plans/headliner/layout-1.md, section 1).
  if (f.k === 'badgeText' && cat === 'header' && themeName === 'Headliner' && design === 0) return HERO_NUMERAL_HEADLINER
  // Paperback's layout-1 vinyl rings the frame's words (JP-213), and the bio's script eyebrow is the initials and `bio` (JP-233), as
  // Lattice's `KM bio` is (JP-241).
  if (f.k === 'badgeText' && cat === 'header' && themeName === 'Paperback' && design === 0) return BADGE_PAPERBACK
  // Midcentury's layout-1 booking card sets a year there (call 8).
  if (f.k === 'badgeText' && cat === 'header' && themeName === 'Midcentury' && design === 0) return HERO_YEAR_MIDCENTURY
  // A template's own layout-2 words (`COPY2`), every category's: the footer's statement, button and (Paperback's) seal words among them.
  const own2 = copy2(cat, themeName, design)
  if (own2 && f.k in own2) return own2[f.k]
  // …and its layout-3 words (`COPY3`).
  const own3 = copy3(cat, themeName, design)
  if (own3 && f.k in own3) return own3[f.k]
  // …and its map's foot line, whose first word follows the picked town.
  if (f.k === 'footLabel' && cat === 'map') return mapCountryOf(c)
  // …and its calendar's line over the heading, `Book <first name>®`, which follows the name and so is no word of the table (`cal2KickerOf`).
  if (own2 && f.k === 'eyebrow' && cat === 'calendar') return cal2KickerOf(artistName)
  // The act type is the header's alone (`shared`: the gallery's `kicker` is another field).
  if (f.k === 'kicker' && f.shared) return kickerSeed(themeName)
  if (f.k === 'eyebrow' && cat === 'bio' && (themeName === 'Paperback' || themeName === 'Lattice') && design === 0) return bioEyebrowOf(artistName)
  if (f.k === 'eyebrow' && cat === 'bio' && themeName === 'Paperback' && design === 2) return bioEyebrow3Of(artistName)
  // The counter's word is per template: one `countLabel` entry in FIELDS, Backline's and Headliner's `d` its default; Paperback's and
  // Midcentury's frames type it lower-case (`vm.mediaCountWord`).
  if (f.k === 'countLabel' && cat === 'media' && (themeName === 'Paperback' || themeName === 'Midcentury') && design === 0) return MEDIA_COUNT_PAPERBACK
  return (f.k === 'title' || f.k === 'badgeText') && cat === 'header' ? artistName
    : f.k === 'copyright' && cat === 'footer' ? copyrightOf(artistName)
    : f.k === 'setlistHead' && cat === 'repertoire' ? setlistHeadOf(artistName)
    : eyebrowOf(cat, themeName, design)?.k === f.k ? eyebrowOf(cat, themeName, design).seed(artistName)
    : f.k === 'email' && cat === 'calendar' ? email
    : f.k === 'heading' && cat === 'form' && design === 2 ? formHeading3(artistName, themeName)
    : f.k === 'heading' && design === 2 && HEADING_3[cat] ? HEADING_3[cat]
    : f.k === 'heading' && design === 3 && HEADING_4[cat] ? HEADING_4[cat]
    : f.k === 'heading' && design === 0 && themeName === 'Headliner' && HEADINGS_HEADLINER[cat] ? HEADINGS_HEADLINER[cat]
    : f.k === 'heading' && design === 0 && themeName === 'Midcentury' && HEADINGS_MIDCENTURY[cat] ? HEADINGS_MIDCENTURY[cat]
    : f.k === 'unit' && cat === 'pricing' ? priceUnitSeed(themeName, design)
    : f.k === 'heading' && cat === 'calendar' && design === 0 && themeName === 'Headliner' ? CAL_HEADING_HEADLINER
    : f.k === 'heading' && cat === 'calendar' && design === 0 && themeName === 'Backline' ? CAL_HEADING_BACKLINE
    : f.k === 'heading' && cat === 'calendar' && design === 0 && limeTreeTheme(themeName) ? CAL_HEADING_1
    : f.k === 'heading' && cat === 'repertoire' ? `${songs.filter((t) => !blankRow(t, SONG_KEYS)).length} ${repCountWord(themeName, design)}`
    : f.k === 'heading' && cat === 'testimonials' && design === 1 ? TESTI_HEADING_2
    : f.k === 'rating' && cat === 'testimonials' && design === 0 && themeName === 'Backline' ? TESTI_RATING_BACKLINE
    : f.k === 'navMode' && cat === 'header' ? navModeDefault(themeName, design)
    : f.k === 'tags' && cat === 'header' ? tagLabelsSeed(themeName, design)
    : f.k === 'cta1' && cat === 'header' ? headerCta1Seed(themeName, design)
    : f.k === 'unit' && cat === 'pricing' ? priceUnitSeed(themeName, design)
    : f.k === 'button' && cat === 'form' ? formBtnSeed(themeName, design)
          : f.k === 'heading' && cat === 'map' && design < 2 ? mapHeadingSeed(c, themeName, design)
    : f.k === 'base' && cat === 'map' ? mapBaseSeed(c, themeName, design)
    : f.k === 'terms' && cat === 'map' ? mapTermsSeed(c)
    : f.k === 'dotLabel' && cat === 'map' ? mapDotSeed(c)
    : f.k === 'cta' && cat === 'calendar' && design === 3 ? CAL_SEND_4
    : f.k === 'cta' && cat === 'bio' && design === 0 && (themeName === 'Paperback' || themeName === 'Backline') ? BIO_CTA_PAPERBACK
    : f.k === 'cta' && cat === 'calendar' && design === 0 && (themeName === 'Lattice' || themeName === 'Paperback' || themeName === 'Headliner' || themeName === 'Backline' || themeName === 'Midcentury') ? CAL_CTA_LATTICE
    : f.k === 'rowCta' && cat === 'pricing' && design === 0 && (themeName === 'Paperback' || themeName === 'Headliner' || themeName === 'Backline' || themeName === 'Midcentury') ? PRICING_ROW_CTA_PAPERBACK
    : f.k === 'heading' && cat === 'pricing' && design === 0 && themeName === 'Headliner' ? PRICING_HEADING_HEADLINER
    : f.k === 'heading' && cat === 'pricing' && design === 0 && themeName === 'Backline' ? PRICING_HEADING_BACKLINE
    : f.k === 'heading' && cat === 'gallery' && design === 0 && themeName === 'Backline' ? GALLERY_HEADING_BACKLINE
    : f.k === 'railLabel' && cat === 'gallery' && design === 0 && themeName === 'Backline' ? GALLERY_RAIL_LABEL_BACKLINE
    : f.k === 'railLabel' && cat === 'gallery' && design === 0 && themeName === 'Paperback' ? galleryCreditOf(artistName)
    : f.k === 'railLabel' && cat === 'gallery' && design === 0 && themeName === 'Midcentury' ? galleryCreditMidcenturyOf(artistName)
    : f.k === 'kicker' && cat === 'gallery' && design === 0 && themeName === 'Paperback' ? GALLERY_KICKER_PAPERBACK
    : f.k === 'statement' && cat === 'footer' && themeName === 'Headliner' ? FOOTER_STATEMENT_HEADLINER
    : f.k === 'statement' && cat === 'footer' && themeName === 'Backline' ? FOOTER_STATEMENT_BACKLINE
    : (f.k === 'guestCta' || f.k === 'guestPlaceholder' || f.k === 'guestLabel') && cat === 'footer' ? guestSeed(themeName)[f.k]
    : (f.k === 'exploreLabel' || f.k === 'moreLabel' || f.k === 'socialLabel') && cat === 'footer' ? footHeadsSeed(themeName)[f.k]
    : f.k === 'cta' && cat === 'footer' ? footerCtaSeed(themeName)
    : f.k === 'rowCta' && cat === 'pricing' && design === 2 ? PRICING_ROW_CTA_3
    : f.k === 'rowCta' && cat === 'pricing' && design === 3 ? PRICING_ROW_CTA
    : f.def ? defSeed(f.def, themeName, design)
    : fieldDefault(f)
}

// Whether a section's current design reads field `f` — `design` being
// `arch % designCount`, never the raw `arch`. `f.in` is resolved per template,
// its `'*'` standing for any template it does not name; a template it does not
// cover at all reads it (true). Read by EditPanel alone: nothing on the canvas
// consults it, so a field the design ignores keeps its copy for the next layout.
const reachOf = (f, themeName) => (
  !f.in || Array.isArray(f.in) ? f.in : (f.in[themeName] ?? f.in['*'])
)
export function fieldReach(f, themeName, design) {
  const r = reachOf(f, themeName)
  return !r || r.includes(design)
}
// Whether EditPanel lists field `f` for this design: one the design reads, or a
// `shared` one, which other sections print (the header's identity keys).
export function fieldShown(f, themeName, design) {
  return !!f.shared || fieldReach(f, themeName, design)
}

// Inline editing on the canvas (plans/inline-edit.md · plans/inline-edit-all.md).
// A text, area or list field that `fieldShown` says the design reads is editable
// where it is printed, and so is every text cell of a repeater, unless the
// ledger below says otherwise. The three tables are keyed by a *group*,
// `cat.key` for a field and `cat.key.col[.part]` for a repeater's cell or a
// part of one, with an optional scope in front: `Template.design.` (design is
// the 0-based `arch % designCount`, as `in` reads it), `Template.*.`, `*.design.`
// or `*.*.`. A key also covers the groups under it (`pricing.tiers.price` is its
// lead, amount and tail). A page is only *known* to work because
// scripts/inline-probe.mjs passed it.
//
// INLINE_OFF is the ledger: each row a group the canvas does not edit, with the
// reason, one of: live-only copy, not drawn at the widths we edit, not text, the
// field has no node or the page prints a derived value, or a node text can never
// settle (a user call). INLINE_MARKED names copy the page prints under another
// field's words, so `EncoreSection` marks the node (`data-inline`). INLINE_PART
// names copy the page prints inside a longer line.
export const INLINE_OFF = {
  'Retro.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Retro.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Lime.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Lime.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Grunge.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Grunge.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Editorial.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Editorial.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Pop.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Lattice.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Paperback.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Paperback.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Midcentury.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Headliner.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Backline.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Lattice.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Paperback.2.repertoire.setLess': 'live-only copy: the link reads it only while a set is open, and the canvas opens none',
  'Paperback.2.repertoire.songs.artist': 'not drawn: layout 3 prints a song’s length in the seat the artist holds elsewhere',
  'Paperback.3.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Pop.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Lattice.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Paperback.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Headliner.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Retro.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the bio’s role line and the form print it)',
  'Retro.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key; the bio prints them)',
  'Retro.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Retro.1.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Retro.1.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Retro.1.testimonials.quotes.when': 'not drawn: layout 2’s card has no seat for it',
  'Retro.1.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Lime.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the bio’s role line and the form print it)',
  'Lime.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key; the bio prints them)',
  'Lime.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Lime.1.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Lime.1.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Lime.1.testimonials.quotes.when': 'not drawn: layout 2’s card has no seat for it',
  'Lime.1.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Grunge.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the bio’s role line and the form print it)',
  'Grunge.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key; the bio prints them)',
  'Grunge.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Grunge.1.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Grunge.1.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Grunge.1.testimonials.quotes.when': 'not drawn: layout 2’s card has no seat for it',
  'Grunge.1.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Editorial.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the bio’s role line and the form print it)',
  'Editorial.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key; the bio prints them)',
  'Editorial.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Editorial.1.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Editorial.1.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Editorial.1.testimonials.quotes.when': 'not drawn: layout 2’s card has no seat for it',
  'Editorial.1.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Pop.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the bio’s role line and the form print it)',
  'Pop.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key; the bio prints them)',
  'Paperback.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key; no layout-2 section prints them)',
  'Midcentury.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key)',
  'Headliner.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key)',
  'Backline.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key)',
  'Lattice.1.header.tags': 'not drawn: the layout-2 header prints no tag chips (a shared identity key)',
  'Pop.1.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Pop.1.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  // Paperback's layout-2 calendar draws no foot (section call 8 (3)): the prompt is not read there, and the Start Enquiry words name the arrows.
  'Paperback.1.calendar.slotCta': 'not drawn: the name screen readers give each date’s arrow; the panel edits it',
  'Midcentury.1.calendar.slotCta': 'not drawn: the name screen readers give each date’s arrow; the panel edits it',
  'Headliner.1.calendar.slotCta': 'not drawn: the name screen readers give each date’s arrow; the panel edits it',
  'Backline.1.calendar.slotCta': 'not drawn: the name screen readers give each date’s arrow; the panel edits it',
  'Lattice.1.calendar.slotCta': 'not drawn: the name screen readers give each date’s arrow; the panel edits it',
  'Pop.1.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Pop.1.testimonials.quotes.when': 'not drawn: layout 2’s card has no seat for it',
  'Paperback.1.testimonials.quotes.when': 'not drawn: layout 2’s card has no seat for it',
  'Paperback.2.testimonials.quotes.when': 'not drawn: layout 3’s wall has no seat for it',
  'Paperback.3.testimonials.quotes.when': 'not drawn: layout 4’s wall has no seat for it',
  'Pop.1.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Retro.2.repertoire.songs.artist': 'not drawn: layout 3 prints a song’s length in the seat the artist holds elsewhere',
  'Retro.2.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Retro.2.testimonials.quotes.when': 'not drawn: layout 3’s wall has no seat for it',
  'Retro.2.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Lime.2.header.kicker': 'not drawn: the layout-3 card prints the card line in the kicker’s seat (a shared identity key; the bio’s role line prints it)',
  'Lime.2.repertoire.songs.artist': 'not drawn: layout 3 prints a song’s length in the seat the artist holds elsewhere',
  'Lime.2.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Lime.2.testimonials.quotes.when': 'not drawn: layout 3’s wall has no seat for it',
  'Lime.2.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Grunge.2.header.kicker': 'not drawn: the layout-3 card prints the card line in the kicker’s seat (a shared identity key; the bio’s role line prints it)',
  'Grunge.2.repertoire.songs.artist': 'not drawn: layout 3 prints a song’s length in the seat the artist holds elsewhere',
  'Grunge.2.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Grunge.2.testimonials.quotes.when': 'not drawn: layout 3’s wall has no seat for it',
  'Grunge.2.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Editorial.2.header.kicker': 'not drawn: the layout-3 card prints the card line in the kicker’s seat (a shared identity key; the bio’s role line prints it)',
  'Editorial.2.repertoire.songs.artist': 'not drawn: layout 3 prints a song’s length in the seat the artist holds elsewhere',
  'Editorial.2.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Editorial.2.testimonials.quotes.when': 'not drawn: layout 3’s wall has no seat for it',
  'Editorial.2.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Pop.2.header.kicker': 'not drawn: the layout-3 card prints the card line in the kicker’s seat (a shared identity key; the bio’s role line prints it)',
  'Pop.2.repertoire.songs.artist': 'not drawn: layout 3 prints a song’s length in the seat the artist holds elsewhere',
  'Pop.2.form.fields.placeholder': 'not drawn: the card’s boxes print the label, and a placeholder only once the label is emptied',
  'Pop.2.testimonials.quotes.when': 'not drawn: layout 3’s wall has no seat for it',
  'Pop.2.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two nodes, and the whole line only once the list is stored',
  'Retro.3.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Retro.3.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Retro.3.testimonials.quotes.when': 'not drawn: layout 4’s wall has no seat for it',
  'Retro.3.media.tracks.sub': 'derived value: the page prints the release alone (the list tile’s Single); the running times are the player’s clock',
  'Retro.3.pricing.unit': 'derived value: layout 4 drops the leading slash, so the page prints event, not the field’s /event',
  'Lime.3.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Lime.3.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Lime.3.testimonials.quotes.when': 'not drawn: layout 4’s wall has no seat for it',
  'Lime.3.media.tracks.sub': 'derived value: the page prints the release alone (the list tile’s Single); the running times are the player’s clock',
  'Lime.3.pricing.unit': 'derived value: layout 4 drops the leading slash, so the page prints event, not the field’s /event',
  'Grunge.3.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Grunge.3.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Grunge.3.testimonials.quotes.when': 'not drawn: layout 4’s wall has no seat for it',
  'Grunge.3.media.tracks.sub': 'derived value: the page prints the release alone (the list tile’s Single); the running times are the player’s clock',
  'Grunge.3.pricing.unit': 'derived value: layout 4 drops the leading slash, so the page prints event, not the field’s /event',
  'Editorial.3.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Editorial.3.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Editorial.3.testimonials.quotes.when': 'not drawn: layout 4’s wall has no seat for it',
  'Editorial.3.media.tracks.sub': 'derived value: the page prints the release alone (the list tile’s Single); the running times are the player’s clock',
  'Editorial.3.pricing.unit': 'derived value: layout 4 drops the leading slash, so the page prints event, not the field’s /event',
  'Pop.3.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Pop.3.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Paperback.2.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Paperback.3.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Pop.3.testimonials.quotes.when': 'not drawn: layout 4’s wall has no seat for it',
  'Pop.3.media.tracks.sub': 'derived value: the page prints the release alone (the list tile’s Single); the running times are the player’s clock',
  'Pop.3.pricing.unit': 'derived value: layout 4 drops the leading slash, so the page prints event, not the field’s /event',
  'Paperback.3.pricing.unit': 'derived value: layout 4 drops the leading slash, so the page prints event, not the field’s /event',
  // Header-nav ticket (2026-11-11): layouts 1–4 of every template lost the location
  // and, at layouts 1 and 4, the act type above the name.
  'Retro.0.header.kicker': 'not drawn: the layout-1 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Retro.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Lime.0.header.kicker': 'not drawn: the layout-1 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Lime.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Grunge.0.header.kicker': 'not drawn: the layout-1 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Grunge.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Editorial.0.header.kicker': 'not drawn: the layout-1 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Editorial.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Pop.0.header.kicker': 'not drawn: the layout-1 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Pop.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Retro.0.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Retro.1.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Retro.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Retro.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Lime.0.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Lime.1.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Lime.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Lime.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Grunge.0.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Grunge.1.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Grunge.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Grunge.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Editorial.0.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Editorial.1.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Editorial.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Editorial.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Pop.0.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Pop.1.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Pop.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Pop.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  // Retro's layout 5 (the Overlay card) is a header-only design: the body under it is layout 1's page.
  'Retro.4.header.kicker': 'not drawn: the layout-5 Overlay card prints no kicker (a shared identity key; the bio’s role line and the form print it)',
  'Retro.4.header.location': 'not drawn: the layout-5 Overlay card prints no location (a shared identity key; the bio and the calendar print it)',
  'Paperback.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the form prints it)',
  'Midcentury.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the form prints it)',
  'Headliner.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the form prints it)',
  'Backline.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the form prints it)',
  'Paperback.2.header.kicker': 'not drawn: the layout-3 card prints the card line in the kicker’s seat (a shared identity key; the bio’s role line and the form print it)',
  'Paperback.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Paperback.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Paperback.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  // The media's layout-1 rows print the release and the running time as two chips (`rel`, `dur`), and the whole line as one chip only once the list is stored.
  'Paperback.0.media.tracks.sub': 'derived value: the seeded page prints the release and the running time as two chips, and the whole line only once the list is stored',
  // Layout 2 (section 3) prints the release under the title and the time at the row's right, and splits a stored line the same way
  // (`splitTrackSub`), so the whole line is never drawn. Layouts 3 and 4 are Pop's placeholder cards until their passes: Pop's rows.
  'Paperback.1.media.tracks.sub': 'derived value: the page prints the release under the title and the running time at the row’s right, a stored line split at its last “ · ” before a time',
  'Paperback.2.media.tracks.sub': 'derived value: the page prints the release under the title and the running time at the row’s right, a stored line split at its last “ · ” before a time',
  'Paperback.3.media.tracks.sub': 'derived value: the page prints the release alone (the list tile’s Single); the running times are the player’s clock',
  // The video's two row columns past { url, title, desc } (section 4, `videoCols`): only Paperback's layout 2 prints them, so every
  // other design ledgers them (a list kept from Paperback's layout 2 carries them), and Paperback's layout 2 takes them back with a
  // `null` row, which `inlineRule` returns before the `*` rows: a slot whose rule is falsy is on.
  '*.*.video.videos.meta': 'not drawn: only Paperback’s, Midcentury’s, Headliner’s, Backline’s and Lattice’s layout 2 print a video’s views line',
  '*.*.video.videos.length': 'not drawn: only Paperback’s, Midcentury’s, Headliner’s, Backline’s and Lattice’s layout 2 print a video’s length',
  'Paperback.1.video.videos.meta': null,
  'Paperback.1.video.videos.length': null,
  'Midcentury.1.video.videos.meta': null,
  'Midcentury.1.video.videos.length': null,
  'Headliner.1.video.videos.meta': null,
  'Headliner.1.video.videos.length': null,
  'Backline.1.video.videos.meta': null,
  'Backline.1.video.videos.length': null,
  'Lattice.1.video.videos.meta': null,
  'Lattice.1.video.videos.length': null,
  'Lattice.1.header.kicker': 'not drawn: the layout-2 header prints no kicker (a shared identity key; the bio’s role line and the form print it)',
  'Lattice.2.header.kicker': 'not drawn: the layout-3 card prints the card line in the kicker’s seat (a shared identity key; the bio’s role line and the form print it)',
  'Lattice.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Lattice.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Lattice.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  // Headliner's and Backline's layout 4 (the Lime tree's Stacked header in their tokens) prints neither; only their layout 1 reads the two keys.
  // The rows for their layouts 2 and 3 are not written: nothing has measured them (header-wide-photo Phase 4 found layout 4's gap).
  'Headliner.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Headliner.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Backline.3.header.kicker': 'not drawn: the layout-4 header prints no act type any more (a shared identity key; the bio’s role line and the form print it)',
  'Backline.3.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  // Layout 3 (the Lime tree's Inset Hero in their tokens) prints neither either; written in header-wide-photo Phase 5, when the layout-3 inline probe named exactly these four.
  'Headliner.2.header.kicker': 'not drawn: the layout-3 card prints the card line in the kicker’s seat (a shared identity key; the bio’s role line and the form print it)',
  'Headliner.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Backline.2.header.kicker': 'not drawn: the layout-3 card prints the card line in the kicker’s seat (a shared identity key; the bio’s role line and the form print it)',
  'Backline.2.header.location': 'not drawn: layouts 1–4 print no location any more (a shared identity key; the bio, the calendar and the map print it)',
  'Headliner.0.media.tracks.sub': 'derived value: the seeded page prints the release under the title and the running time at the row’s right, and the whole line only once the list is stored',
  'Backline.0.media.tracks.sub': 'derived value: the seeded page prints the release under the title and the running time at the row’s right, and the whole line only once the list is stored',
  'Midcentury.0.media.tracks.sub': 'derived value: the seeded page prints the release under the title and the running time at the row’s right, and the whole line only once the list is stored',
  // …and its layout 2 (plans/midcentury/layout-2.md, section 3), Paperback's layout-2 reason: two nodes, a stored line split.
  'Backline.1.media.tracks.sub': 'derived value: the page prints the release under the title and the running time at the row’s right, a stored line split at its last “ · ” before a time',
  'Headliner.1.media.tracks.sub': 'derived value: the page prints the release under the title and the running time at the row’s right, a stored line split at its last “ · ” before a time',
  'Midcentury.1.media.tracks.sub': 'derived value: the page prints the release under the title and the running time at the row’s right, a stored line split at its last “ · ” before a time',
  'Lattice.1.media.tracks.sub': 'derived value: the page prints the release under the title and the running time at the row’s right, a stored line split at its last “ · ” before a time',
  // The bio's stamp (JP-178): its three texts are the stamp's svg art, which takes no click and holds no caret.
  // Paperback's vinyl ring (JP-213): the words are an svg textPath at tablet width alone, set in the frame's bullets where the field holds middle dots, so a click on
  // the sticker finds no text that holds the field's copy. The panel edits it, and its focus box lands on the disc.
  'Paperback.2.bio.ringText': 'text on the vinyl badge’s ring (an svg textPath, its separators set as bullets): the badge takes no click; the panel edits it, and its focus box lands on the disc',
  'Paperback.2.gallery.ringText': 'text on the note seal’s ring (an svg textPath, its separators set as bullets): the seal takes no click; the panel edits it, and its focus box lands on the disc',
  'Paperback.2.map.ringText': 'text on the vinyl seal’s ring (an svg textPath, drawn at desktop width alone, its separators set as bullets): the seal takes no click; the panel edits it, and its focus box lands on the disc',
  'Paperback.2.map.ctaLess': 'live-only copy: the button reads it only while the list is open, and the canvas opens none',
  'Paperback.2.map.soldLabel': 'drawn on ticked gigs alone, and the sample ticks none; the panel edits it',
  'Paperback.2.form.ringText': 'text on the vinyl seal’s ring (an svg textPath, its separators set as bullets): the seal takes no click; the panel edits it, and its focus box lands on the disc',
  'Paperback.2.pricing.ringText': 'text on the vinyl seal’s ring (an svg textPath, drawn at tablet and phone width alone, its separators set as bullets): the seal takes no click; the panel edits it, and its focus box lands on the disc',
  'Paperback.0.header.badgeText': 'text on the vinyl’s ring (an svg textPath, drawn at tablet width alone, its separators set as bullets): the sticker takes no click; the panel edits it, and its focus box lands on the disc',
  // The discs' rings (JP-217, JP-219): svg textPaths at tablet and phone width alone, their separators set as bullets: the disc takes no click; the panel edits them, and the focus box lands on the disc.
  'Paperback.0.media.ringText': 'text on the music-note disc’s ring (an svg textPath, drawn at tablet and phone width alone, its separators set as bullets): the disc takes no click; the panel edits it, and its focus box lands on the disc',
  'Paperback.0.repertoire.ringText': 'text on the heart disc’s ring (an svg textPath, drawn at tablet and phone width alone, its separators set as bullets): the disc takes no click; the panel edits it, and its focus box lands on the disc',
  // The pricing badge's ring (JP-224): an svg textPath at tablet and phone width alone, the phrase laid twice while it fits twice, its separators set as bullets: the badge takes no click; the panel edits it, and its focus box lands on the disc.
  'Paperback.0.pricing.badgeRing': 'text on the star badge’s ring (an svg textPath, drawn at tablet and phone width alone, laid twice while it fits twice, its separators set as bullets): the badge takes no click; the panel edits it, and its focus box lands on the disc',
  'Paperback.1.pricing.badgeRing': 'text on the Featured package’s seal (an svg textPath at every width, laid twice while it fits twice, its separators set as bullets): the seal takes no click; the panel edits it, and its focus box lands on the disc',
  // Paperback's layout-2 form (section 10): the card's corner seal, at desktop alone.
  'Paperback.1.footer.ringText': 'text on the footer’s seal by the name (an svg textPath, its separators set as bullets): the seal takes no click; the panel edits it, and its focus box lands on the disc',
  'Paperback.1.testimonials.ringText':'text on the band’s seal (an svg textPath, drawn at desktop width alone, its separators set as bullets): the seal takes no click; the panel edits it, and its focus box lands on the disc',
  // Its card's stars: each `★` is a drawn shape (no loaded face holds it), so no text node prints the field's copy.
  'Paperback.1.testimonials.stars': 'drawn: each ★ is a shape, not type (no loaded face holds it); the panel edits the run',
  // Headliner's layout 2 (plans/headliner/layout-2.md, section 11): the same drawn run, and no seat for the date (user call, 2026-12-21).
  'Headliner.1.testimonials.stars': 'drawn: each ★ is a shape, not type (no loaded face holds it); the panel edits the run',
  'Headliner.1.testimonials.quotes.when': 'not drawn: layout 2’s card has no seat for it',
  // …and Lattice's (plans/lattice/layout-2.md, section 11), the same two.
  'Lattice.1.testimonials.stars': 'drawn: each ★ is a shape, not type (no loaded face holds it); the panel edits the run',
  'Lattice.1.testimonials.quotes.when': 'not drawn: layout 2’s card has no seat for it',
  'Paperback.1.form.ringText': 'text on the form card’s seal (an svg textPath, drawn at desktop width alone, its separators set as bullets): the seal takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.0.bio.stampLead': 'text on the stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.0.bio.stampTail': 'text on the stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.0.bio.stampNote': 'text inside the stamp’s svg: the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  // …and its layout-2 media's stamp (section 3), the same svg, drawn at every width.
  'Backline.1.media.stampLead': 'text on the stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.media.stampTail': 'text on the stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.media.stampNote': 'text inside the stamp’s svg: the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.bio.stampLead': 'text on the stamp’s ring (an svg textPath, drawn at desktop and tablet width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.bio.stampTail': 'text on the stamp’s ring (an svg textPath, drawn at desktop and tablet width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.bio.stampNote': 'text inside the stamp’s svg (drawn at desktop and tablet width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.0.map.stampTail': 'text on the radius stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.0.map.dotLabel': 'text inside the coverage rings’ svg, which takes no click; the panel edits it, and its focus box lands on the label',
  'Backline.0.header.cta1': 'a node text can never settle (a user call, section 1): the frame sets the Book pill 49 px in from the right edge, and the canvas’s own toolbar (right 8, top 8, about 100 wide) covers its words at the desktop canvas, so a click there lands on the toolbar; the panel edits it (the ledger is per design, so tablet, which would reach it, loses it too)',
  'Lattice.0.header.cta1': 'Backline’s row (JP-240, the Lattice QA plan’s route, 2026-12-03): the frame sets the desktop bar 20 from the top and Book Now at its right gutter, under the canvas’s own toolbar (right 8, top 8, about 100 wide), which takes the click on the words, all of them in a window of about 1280 or narrower; the panel edits it (the ledger is per design, so tablet, which would reach it, loses it too)',
  'Headliner.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Midcentury.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  'Backline.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Midcentury.0.calendar.prompt': 'not drawn: it shows only while no day is cued, and the canvas opens with one cued',
  'Headliner.0.footer.cta': 'not drawn while the guest list stands in its seat, which is the seeded page: the Book pill shows only with no Enquiry Form address or an emptied sign-up button (JP-211); the panel edits it',
  'Midcentury.0.footer.cta': 'not drawn while the guest list stands in its seat, which is the seeded page: the Book link shows only with no Enquiry Form address or an emptied sign-up button (plans/midcentury/layout-1.md, section 11); the panel edits it',
  'Backline.1.footer.stampLead': 'text on the stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.footer.stampTail': 'text on the stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.footer.stampNote': 'text in the middle of the stamp (an svg text): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.0.footer.cta': 'not drawn while the guest list stands in its seat, which is the seeded page: the Book pill shows only with no Enquiry Form address or an emptied sign-up button (JP-190); the panel edits it',
  // Paperback's footer (JP-227): the Book pill stands in the guest list's place alone, as Backline's does; and the testimonials disc's ring (JP-226), an svg textPath at tablet and phone width alone.
  'Paperback.0.footer.cta': 'not drawn while the guest list stands, which is the seeded page: the Book pill shows only with no Enquiry Form address or an emptied sign-up button (JP-227); the panel edits it',
  'Paperback.0.testimonials.ringText': 'text on the star disc’s ring (an svg textPath, drawn at tablet and phone width alone, its separators set as bullets): the disc takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.0.testimonials.ringLead': 'text on the review stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.0.testimonials.ringTail': 'text on the review stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  // …and its layout 2's (plans/backline/layout-2.md, section 11), whose score is set in the same svg, and its drawn stars.
  'Backline.1.testimonials.ringLead': 'text on the review stamp’s ring (an svg textPath, drawn at desktop width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.testimonials.ringTail': 'text on the review stamp’s ring (an svg textPath, drawn at desktop width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.testimonials.rating': 'text in the middle of the review stamp (an svg text, drawn at desktop width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.testimonials.stars': 'drawn: each ★ is a shape, not type (no loaded face holds it); the panel edits the run',
  'Backline.0.repertoire.songs.length': 'not drawn: only layout 3 prints a song’s length',
  '*.*.pricing.tiers.tags': 'derived value: the filter chips are the distinct tags of every package',
  // Paperback's layout 2 (section 7) prints no tags, and is the one design that prints a package's length (`tierCols`).
  'Paperback.1.pricing.tiers.tags': 'not drawn: layout 2 prints no package tags (they are layout 1’s and 3’s filter chips)',
  '*.*.pricing.tiers.length': 'not drawn: only Paperback’s layout 2 prints a package’s length',
  'Paperback.1.pricing.tiers.length': null,
  'Paperback.2.pricing.tiers.length': null,
  // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 7): the same two, on its own tree.
  'Midcentury.1.pricing.tiers.tags': 'not drawn: layout 2 prints no package tags (they are layout 1’s and 3’s filter tabs)',
  'Midcentury.1.pricing.tiers.length': null,
  // …and Headliner's (plans/headliner/layout-2.md, section 7).
  'Headliner.1.pricing.tiers.tags': 'not drawn: layout 2 prints no package tags (they are layout 1’s and 3’s filter tabs)',
  'Headliner.1.pricing.tiers.length': null,
  // …and Backline's (plans/backline/layout-2.md, section 7), with its stamp's three texts.
  'Lattice.1.pricing.tiers.tags': 'not drawn: layout 2 prints no package tags (they are layout 1’s and 3’s filter tabs)',
  'Lattice.1.pricing.tiers.length': null,
  'Backline.1.pricing.tiers.tags': 'not drawn: layout 2 prints no package tags (they are layout 1’s and 3’s filter tabs)',
  'Backline.1.pricing.tiers.length': null,
  'Backline.1.pricing.stampLead': 'text on the stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.pricing.stampTail': 'text on the stamp’s ring (an svg textPath): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.pricing.stampNote': 'text in the middle of the stamp (an svg text): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.form.stampLead': 'text on the stamp’s ring (an svg textPath, drawn at desktop width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.form.stampTail': 'text on the stamp’s ring (an svg textPath, drawn at desktop width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  'Backline.1.form.stampNote': 'text in the middle of the stamp (an svg text, drawn at desktop width): the stamp takes no click; the panel edits it, and its focus box lands on the disc',
  '*.3.video.videos.desc': 'not drawn: layout 4 prints the playing video’s title alone',
  '*.*.repertoire.songs.tags': 'derived value: the filter chips are the distinct tags of every song',
}
// INLINE_HEAD names a repeater the canvas draws only a head of, by a cap and a
// pager: repertoire layout 3 draws a song under every tag it carries, four a card
// and three cards a page, so a song can stand twice and a later one not at all (the
// rest are behind a card's *View full set*, live only). The video prints one row's
// copy: layout 2's stage its description, layout 4's top bar its title (the skip
// discs step it, live only). The group stays editable where it is drawn; a row `drawnRows` (EncoreBuilder.jsx) does not list is in the
// ledger with this reason, which is also what keeps the nth-peer pairing honest.
export const INLINE_HEAD = {
  '*.1.video.videos.desc': 'not drawn: only the video on the stage prints its description',
  // Paperback's layout 2 is the other way round (section 4): the stage prints its video's title, channel and views line, and the list
  // every other video's whole copy, so the stage's description is the row not drawn (`drawnRows`).
  'Paperback.1.video.videos.desc': 'not drawn: the video on the stage prints its views line, not its description; the list under it prints the others’',
  'Midcentury.1.video.videos.desc': 'not drawn: the video on the stage prints its views line, not its description; the list beside it prints the others’',
  'Headliner.1.video.videos.desc': 'not drawn: the video on the stage prints its views line, not its description; the list beside it prints the others’',
  'Backline.1.video.videos.desc': 'not drawn: the video on the stage prints its views line, not its description; the list beside it prints the others’',
  'Lattice.1.video.videos.desc': 'not drawn: the video on the stage prints its views line, not its description; the list beside it prints the others’',
  '*.3.video.videos.title': 'live-only copy: layout 4’s top bar prints only the video in the player; the others are a skip away',
  '*.2.repertoire.songs': 'live-only copy: this song is behind a card’s View full set, or on a page of the pager',
  // Paperback's layout 2 (section 7) prints one package on its card, the one ticked Featured, else the first (`tierShownOf`); the pills
  // print every package's name, so the name is drawn for all and the rest of a row only for the card's.
  'Paperback.1.pricing.tiers.price': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Paperback.1.pricing.tiers.blurb': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Paperback.1.pricing.tiers.feats': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Paperback.1.pricing.tiers.length': 'live-only copy: the card shows one package; a visitor picks the others by name',
  // Midcentury's layout 2 (plans/midcentury/layout-2.md, section 7): the same card of one package.
  'Midcentury.1.pricing.tiers.price': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Midcentury.1.pricing.tiers.blurb': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Midcentury.1.pricing.tiers.feats': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Midcentury.1.pricing.tiers.length': 'live-only copy: the card shows one package; a visitor picks the others by name',
  // …and Headliner's layout 2's.
  'Headliner.1.pricing.tiers.price': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Headliner.1.pricing.tiers.blurb': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Headliner.1.pricing.tiers.feats': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Headliner.1.pricing.tiers.length': 'live-only copy: the card shows one package; a visitor picks the others by name',
  // …and Lattice's layout 2's.
  'Lattice.1.pricing.tiers.price': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Lattice.1.pricing.tiers.blurb': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Lattice.1.pricing.tiers.feats': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Lattice.1.pricing.tiers.length': 'live-only copy: the card shows one package; a visitor picks the others by name',
  // …and Backline's layout 2's.
  'Backline.1.pricing.tiers.price': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Backline.1.pricing.tiers.blurb': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Backline.1.pricing.tiers.feats': 'live-only copy: the card shows one package; a visitor picks the others by name',
  'Backline.1.pricing.tiers.length': 'live-only copy: the card shows one package; a visitor picks the others by name',
  // Paperback's layout-2 map (section 9) prints the featured gig's venue and city on its two cards, and its date and time nowhere: the
  // travel card's tag is `chipLabel` (section call 9 (3)). The list under it prints every other gig whole (`drawnRows`).
  'Paperback.1.map.gigs.month': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Paperback.1.map.gigs.day': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Paperback.1.map.gigs.time': 'not drawn: the featured gig’s time is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  // Midcentury's layout-2 map (plans/midcentury/layout-2.md, section 9): the same list less the featured gig.
  'Midcentury.1.map.gigs.month': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Midcentury.1.map.gigs.day': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Midcentury.1.map.gigs.time': 'not drawn: the featured gig’s time is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  // …and Headliner's (plans/headliner/layout-2.md, section 9).
  'Headliner.1.map.gigs.month': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Headliner.1.map.gigs.day': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Headliner.1.map.gigs.time': 'not drawn: the featured gig’s time is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  // …and Backline's (section 9 of plans/backline/layout-2.md).
  'Backline.1.map.gigs.month': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Backline.1.map.gigs.day': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Backline.1.map.gigs.time': 'not drawn: the featured gig’s time is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  // …and Lattice's (section 9 of plans/lattice/layout-2.md).
  'Lattice.1.map.gigs.month': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Lattice.1.map.gigs.day': 'not drawn: the featured gig’s date is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  'Lattice.1.map.gigs.time': 'not drawn: the featured gig’s time is printed nowhere (its card’s tag is the Travel card tag); the list prints the others’',
  // Paperback's layout-3 map (plans/paperback/layout-3.md, section 8) lists the first five gigs at 1440 and 768 (`drawnRows`).
  'Paperback.2.map.gigs': 'live-only copy: this gig is past the fifth, behind the list’s button',
  // Paperback's layout-2 testimonials (section 11) print one review on the card, the resting one (`testiRestOf`: the sample's second, else
  // the first); the tiles print every review's initials, which are no slot.
  'Paperback.1.testimonials.quotes.quote': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Paperback.1.testimonials.quotes.who': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Paperback.1.testimonials.quotes.role': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  // Midcentury's layout-2 testimonials (plans/midcentury/layout-2.md, section 11): the same one review, and its date line with it.
  'Midcentury.1.testimonials.quotes.quote': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Midcentury.1.testimonials.quotes.who': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Midcentury.1.testimonials.quotes.role': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Midcentury.1.testimonials.quotes.when': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Headliner.1.testimonials.quotes.quote': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Headliner.1.testimonials.quotes.who': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Headliner.1.testimonials.quotes.role': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  // …and Backline's (plans/backline/layout-2.md, section 11), its date line with it.
  'Backline.1.testimonials.quotes.quote': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Backline.1.testimonials.quotes.who': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Backline.1.testimonials.quotes.role': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Backline.1.testimonials.quotes.when': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  // …and Lattice's (plans/lattice/layout-2.md, section 11).
  'Lattice.1.testimonials.quotes.quote': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Lattice.1.testimonials.quotes.who': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
  'Lattice.1.testimonials.quotes.role': 'live-only copy: the card shows one review; a visitor picks the others by their tiles',
}
// The two marks stand in layout 1's gallery blocks alone; layout 2 draws its
// `railLabel` once (at 768) and text can tell it from the heading.
export const INLINE_MARKED = {
  '*.0.gallery.railLabel': true,
  '*.0.gallery.sourceLabel': true,
}
export const INLINE_PART = {
  'map.listLabel': true,
  'calendar.time': true,
  // `every`: the slot's one copy is drawn on more than one node, and each opens it. Backline's layout-1 calendar prints the start time on the
  // picked day's ticket and again in the terminal line.
  'Backline.0.calendar.time': 'every',
  // The counter prints `5 / 5 Featured`: the word is the slot, a bare text node beside the numbers' own `data-markup` span.
  'Backline.0.media.countLabel': true,
  // Headliner's is the same markup, the lower line of its pair (JP-205), and Lattice's, at the head's foot-right (JP-242).
  'Headliner.0.media.countLabel': true,
  'Lattice.0.media.countLabel': true,
  // …and Midcentury's, the lower line of the pair beside the head (section 3).
  'Midcentury.0.media.countLabel': true,
  // Paperback's layout-2 counter is two such pairs, `5 featured / 5 max`, each word its field (plans/paperback/layout-2.md, section 3).
  'Paperback.1.media.countLabel': true,
  'Paperback.1.media.totalLabel': true,
  // …and its layout 3's, the same two pairs (plans/paperback/layout-3.md, section 3).
  'Paperback.2.media.countLabel': true,
  'Paperback.2.media.totalLabel': true,
  // …and its layout-3 gallery's `7 photos` (section 6).
  'Paperback.2.gallery.countLabel': true,
  // …and its layout-3 map's `Upcoming · 5` and `UK · 5 pins · 120 mi radius` (section 8).
  'Paperback.2.map.chipUpcoming': true,
  'Paperback.2.map.chipPast': true,
  'Paperback.2.map.footLabel': true,
  // …and Midcentury's layout-2 counter, the same two pairs (plans/midcentury/layout-2.md, section 3).
  'Midcentury.1.media.countLabel': true,
  'Midcentury.1.media.totalLabel': true,
  // …and Headliner's (plans/headliner/layout-2.md, section 3).
  'Headliner.1.media.countLabel': true,
  'Headliner.1.media.totalLabel': true,
  // …and Backline's (plans/backline/layout-2.md, section 3).
  'Backline.1.media.countLabel': true,
  'Backline.1.media.totalLabel': true,
  // …and Lattice's (plans/lattice/layout-2.md, section 3).
  'Lattice.1.media.countLabel': true,
  'Lattice.1.media.totalLabel': true,
  'repertoire.songs.artist': true,
  // Layout 2 prints these inside a longer line: a bullet, an arrow or a count
  // beside the words (`32 reviews · 4.9 ★`, `Expand view→`). The words are
  // unique on the page, so the box narrows to them and no frame is needed.
  '*.1.pricing.reviews': true,
  '*.1.pricing.rating': true,
  '*.1.calendar.dateLabel': true,
  '*.1.map.terms': true,
  '*.1.map.expand': true,
  '*.1.form.bookings': true,
  // Layout 3 the same: `[ About ]`, the map's
  // `Based in Manchester · 5 gigs · 120 mi radius` and `Expand view→`, the form's
  // `★★★★★ 42 bookings`.
  '*.2.bio.aboutLabel': true,
  '*.2.map.base': true,
  '*.2.map.expand': true,
  '*.2.form.bookings': true,
  // Layout 4: the bio's overlay card prints `Performing since <date>` in one span
  // and the Listen link beside its arrow, a price its `£` and numeral in one node,
  // and the map's ticker `Next: <venue>` (page 0 alone, which the canvas is).
  '*.3.bio.since': true,
  '*.3.bio.cta2': true,
  '*.3.pricing.tiers.price': true,
  '*.3.map.gigs.venue': true,
}
// INLINE_LINES names the forms a slot's copy is printed in when the words alone
// cannot tell its node from another field's: each template is one line as the
// page draws it (spaces and case do not matter), `{}` the slot's own copy and
// `{cell}` a sibling cell of its row. A slot with a template is edited from a
// node that prints exactly that line, on its own words, and a line another
// field's node prints is not a peer of this slot's words. Scoped like the rest.
const GIG_TICKER_LINES = ['{city} · {month} {day} · {time}', '{city} · {month} {day}', '{month} {day} · {time}', '{month} {day}', '{city} · {time}']
export const INLINE_LINES = {
  '*.1.calendar.availLabel': ['{} ↓'],
  '*.1.media.chipLabel': ['● {}'],
  // Retro's layout-1 testimonial prints the attribution as one node, `Hannah L. · Private
  // host` (`vm.byline`), above the two pills that print `who` and `role` bare, so each
  // keeps its bare form. The other templates split the line into spans of their own, and
  // Retro's other layouts print no such line. A blank half drops the line and its
  // separator, which `inlineSlots`' fill does, since the page drops both too.
  'Retro.0.testimonials.quotes.who': ['{}', '{who} · {role}'],
  'Retro.0.testimonials.quotes.role': ['{}', '{who} · {role}'],
  // Retro's layout 6 prints the kicker twice: bare, in the inset card under the name,
  // and as `● DJ · LIVE ACT` above the title. A slot with a line is spoken for by it,
  // so the bare form is listed too, or the card's copy would stop opening.
  '*.5.header.kicker': ['{}', '● {}'],
  // The map's rows 1-4 print `City · Mon · 21:00`; the featured gig (row 0) lifts
  // its date and time into the travel card's chip, `● Jul 12 · 22:00`.
  '*.1.map.gigs.city': ['{city} · {month} · {time}'],
  '*.1.map.gigs.month': ['{city} · {month} · {time}', '● {month} {day} · {time}'],
  '*.1.map.gigs.day': ['● {month} {day} · {time}'],
  '*.1.map.gigs.time': ['{city} · {month} · {time}', '● {month} {day} · {time}'],
  // Paperback's layout 2 (section 9): a row prints `City · 21:00` (`vm.gigs[].line`, a missing half dropping the dot) under its venue, and
  // its month and day bare in the date tile; the featured gig's city stands bare on both cards.
  'Paperback.1.map.gigs.city': ['{city} · {time}', '{}'],
  'Paperback.1.map.gigs.time': ['{city} · {time}', '{}'],
  'Paperback.1.map.gigs.month': ['{}'],
  'Paperback.1.map.gigs.day': ['{}'],
  // …and its layout 3 the same rows, every one of them (plans/paperback/layout-3.md, section 8).
  'Paperback.2.map.gigs.city': ['{city} · {time}', '{}'],
  'Paperback.2.map.gigs.time': ['{city} · {time}', '{}'],
  'Paperback.2.map.gigs.month': ['{}'],
  'Paperback.2.map.gigs.day': ['{}'],
  // Midcentury's layout-2 map prints the same lines (its section 9).
  'Midcentury.1.map.gigs.city': ['{city} · {time}', '{}'],
  'Midcentury.1.map.gigs.time': ['{city} · {time}', '{}'],
  'Midcentury.1.map.gigs.month': ['{}'],
  'Midcentury.1.map.gigs.day': ['{}'],
  // …and Headliner's, its date two words on one line, each a node of its own (its section 9).
  'Headliner.1.map.gigs.city': ['{city} · {time}', '{}'],
  'Headliner.1.map.gigs.time': ['{city} · {time}', '{}'],
  'Headliner.1.map.gigs.month': ['{}'],
  'Headliner.1.map.gigs.day': ['{}'],
  'Backline.1.map.gigs.city': ['{city} · {time}', '{}'],
  'Backline.1.map.gigs.time': ['{city} · {time}', '{}'],
  'Backline.1.map.gigs.month': ['{}'],
  'Backline.1.map.gigs.day': ['{}'],
  'Lattice.1.map.gigs.city': ['{city} · {time}', '{}'],
  'Lattice.1.map.gigs.time': ['{city} · {time}', '{}'],
  'Lattice.1.map.gigs.month': ['{}'],
  'Lattice.1.map.gigs.day': ['{}'],
  // Layout 3 prints each row's pair, `Manchester · 22:00` (the pair's own line, which
  // naming the column here replaces), and the feature card under the list prints the
  // first row's city bare. The card shows one row where four share the city, so the bare
  // form is the head of the column (`inlineFieldAt`'s lined branch): the canvas is never
  // live, and the card is the first row there. Time is not printed bare, so it keeps the
  // pair; the card prints no date.
  '*.2.map.gigs.city': ['{city} · {time}', '{}'],
  // Layout 4's ticker prints the one gig on one line, `Manchester · JUL 12 · 22:00`
  // (`vm.gigs[].meta`), and drops a piece the artist emptied with its separator,
  // so each shorter form it can print is a line too. Per column: the venue is
  // printed on another line (`Next: …`, a part row).
  '*.3.map.gigs.city': GIG_TICKER_LINES,
  '*.3.map.gigs.month': GIG_TICKER_LINES,
  '*.3.map.gigs.day': GIG_TICKER_LINES,
  '*.3.map.gigs.time': GIG_TICKER_LINES,
}
// The canvas photo editor's ledger (plans/photo-edit.md): the photo groups a click does not open, keyed
// `Template.design.cat.key` like INLINE_OFF (`inlineRule` resolves both), the value the reason. A photo
// field is clickable when `fieldShown` says the layout reads it, less these. Empty until a pass measures one.
export const PHOTO_OFF = {
  // Paperback's layout-3 player and rows hold no picture (plans/paperback/layout-3.md, section 3); the artwork stays with the list for the layouts that draw it.
  'Paperback.2.media.tracks': 'not drawn: layout 3 prints no track artwork',
}
// PHOTO_HEAD is INLINE_HEAD's twin for pictures: a repeater whose pictures the canvas draws only some of. Paperback's layout-2 media fans
// three covers, the playing track's and its two neighbours' (plans/paperback/layout-2.md, section 3); the others are a pick away, live only.
// A row `drawnRows` (EncoreBuilder.jsx) does not list is in the ledger with this reason; the rows it lists stay clickable.
export const PHOTO_HEAD = {
  'Paperback.1.media.tracks': 'live-only: the fan shows the playing track’s cover and its two neighbours’; the others turn to the front when a visitor plays them',
  // …and Midcentury's layout-2 fan, the same three seats (plans/midcentury/layout-2.md, section 3).
  'Midcentury.1.media.tracks': 'live-only: the fan shows the playing track’s photo and its two neighbours’; the others turn to the front when a visitor plays them',
  // …and Headliner's (plans/headliner/layout-2.md, section 3).
  'Headliner.1.media.tracks': 'live-only: the fan shows the playing track’s photo and its two neighbours’; the others turn to the front when a visitor plays them',
  // …and Backline's (plans/backline/layout-2.md, section 3).
  'Backline.1.media.tracks': 'live-only: the fan shows the playing track’s photo and its two neighbours’; the others turn to the front when a visitor plays them',
  // …and Lattice's (plans/lattice/layout-2.md, section 3).
  'Lattice.1.media.tracks': 'live-only: the fan shows the playing track’s photo and its two neighbours’; the others turn to the front when a visitor plays them',
  // …and Paperback's gallery (section 6) the first five photos, the large one and four tiles (the large one alone at 390, where the canvas takes no photo
  // click); the rest open from `View list`, and a tile's pick into the large seat, on the published page alone.
  'Paperback.1.gallery.images': 'live-only: the canvas draws the first five photos; the others open from View list on the published page',
  // …and Midcentury's layout-2 gallery, the same five (plans/midcentury/layout-2.md, section 6).
  'Midcentury.1.gallery.images': 'live-only: the canvas draws the first five photos; the others open from View list on the published page',
  // …and Headliner's, the same five (plans/headliner/layout-2.md, section 6).
  'Headliner.1.gallery.images': 'live-only: the canvas draws the first five photos; the others open from View list on the published page',
  // …and Backline's, the same five (plans/backline/layout-2.md, section 6).
  'Backline.1.gallery.images': 'live-only: the canvas draws the first five photos; the others open from View list on the published page',
  // …and Lattice's, the same five (plans/lattice/layout-2.md, section 6).
  'Lattice.1.gallery.images': 'live-only: the canvas draws the first five photos; the others open from View list on the published page',
}

export function inlineRule(table, themeName, design, group) {
  const parts = String(group).split('.')
  for (let n = parts.length; n >= 2; n--) {
    const g = parts.slice(0, n).join('.')
    for (const scope of [`${themeName}.${design}.`, `${themeName}.*.`, `*.${design}.`, '*.*.', '']) {
      const v = table[scope + g]
      if (v !== undefined) return v
    }
  }
  return undefined
}

// Character caps (plans/char-limits.md, user calls, 2026-10-13). A cap is
// measured per template and design — Figma says how many lines a text block
// draws, scripts/limits.mjs how many characters fit them at all three widths —
// and written on the field as `chars`, in `in`'s shape: a number, an array
// indexed by design (`null` for no cap), or an object keyed by template with
// `'*'` for the rest. A list field (`list: ','` or `list: '\n'`) caps each item
// by `chars` and the items by `count`, in the same shape. A repeater caps its
// columns through `cols: { [col]: spec }`, a spec being a `chars` value or
// `{ chars, count, list }` for a column that is itself a list (a song's tags).
// IDENTITY_CHARS holds the caps of the sections that print the header's keys
// (and the artist's name, `title`) with no field of their own, and `seal`, the
// fit of the name on a section's seal ring.
//
// EditPanel stops typing at a cap (`maxLength`, or a refused edit for a list)
// and sectionVm clamps what it renders, so copy typed under one layout's cap
// keeps its full text in `c` and is shortened on the page of a tighter one.
// Measured by scripts/limits.mjs's `who.*` probes (plans/char-limits.md,
// session 1): `kicker`, `location` and `tags` tighten the header's fields on a
// page that carries the section at that design (identityCap), and clamp what
// the section prints when it moves to a tighter one. `title` and `seal` only
// clamp: the name's panel cap is the header's own (user call, 2026-10-13), so
// a byline, a display head or a seal ring tighter than the h1 shortens its own
// copy with an ellipsis. Kicker and location never go under their seeds' own
// lengths (the frame's string fits where prose of its length may not); a
// chip is held to twice the longest seed (a sized seat).
export const IDENTITY_CHARS = {
  // Paperback's layout-1 bio line prints the act type and the town alone (JP-228): 18 each is one line at 1440, the
  // frame's (limits.mjs bio --themes=6 --designs=0 --keys=who.kicker,who.location --upright, 2026-12-04: at 19 the line
  // wraps and one half's box meets the other's; 768 and 390 hold more). Location's cap bounds the whole string, though
  // the line stops at its first comma.
  bio: {
    title: { Retro: [null, 55, 19, 48], Lime: [null, 49, 20, 49], Grunge: [null, 65, 18, 60],
      Editorial: [null, 37, 14, 31], Pop: [null, 37, 17, 39], Paperback: [null, null, 42, 38],
      // (Paperback's 42 is its layout-3 pass, two lines and then smaller, to half size: section 2 of plans/paperback/layout-3.md; its act type and town, a chip each,
      // hold 27 there.)
      // Midcentury's layout-2 bio prints no name (section 2 of plans/midcentury/layout-2.md); 3 and 4 are Grunge's, what `specAt` resolved until now.
      Midcentury: [null, null, 18, 60],
      // Headliner's layout-2 bio prints no name and none of the header's keys (section 2 of plans/headliner/layout-2.md): its index 1 is null
      // here and in the three rows below. The other indexes are what `specAt` resolved until now: Grunge's rows and the '*' ones, written out.
      Headliner: [null, null, 18, 60],
      // Backline's layout-2 bio prints none either (section 2 of plans/backline/layout-2.md): its index 1 is null here and in the rows below; the
      // others are what `specAt` resolved until then (Pop's title and town, the '*' act type and chips), written out.
      Backline: [null, null, 17, 39],
      // Lattice's layout-2 bio prints none of the four either (section 2 of plans/lattice/layout-2.md); the other indexes, here and in the rows below, are
      // what `specAt` resolved until then.
      Lattice: [null, null, 17, 39] },
    // Midcentury's layout-1 bio prints neither (IDENTITY_READS), so its row is empty there and layouts 2 to 4 keep what they read until
    // section 2 (the '*' row's act type; Grunge's town, through `specAt`'s fallback); without it the bio clamped the header's 61 and 55.
    // Paperback's layout-2 bio prints none of the header's keys nor the name (section 2), so its index 1 is null in these rows and `title`'s.
    // Midcentury's layout-2 bio prints none either (section 2 of plans/midcentury/layout-2.md): its index 1 is null in the four rows.
    kicker: { Retro: [19, 20, 13, 47], Lime: [20, 23, 21, 47], Pop: [26, 22, 13, 47], Paperback: [18, null, 27, 47], Midcentury: [null, null, 13, 47], Headliner: [20, null, 13, 47], Backline: [20, null, 13, 47], Lattice: [20, null, 13, 47], '*': [20, 20, 13, 47] },
    location: { Retro: [18, 23, 15], Lime: [24, 26, 25], Grunge: [24, 23, 15], Editorial: [24, 33, 15],
      Pop: [27, 34, 15], Lattice: [19, null, 15], Paperback: [18, null, 27], Midcentury: [null, null, 15], Headliner: [24, null, 15], Backline: [27, null, 15] },
    tags: { chars: { Retro: [null, 22, null, 22], Paperback: [null, null, 22, 22], Midcentury: [null, null, 22, 22], Headliner: [null, null, 22, 22], Backline: [null, null, 22, 22], Lattice: [null, null, 22, 22], '*': [null, 22, 22, 22] },
      count: { Retro: [null, 7, null, 7], Paperback: [null, null, 8, 8], Midcentury: [null, null, 8, 8], Headliner: [null, null, 8, 8], Backline: [null, null, 8, 8], Lattice: [null, null, 8, 8], '*': [null, 6, 8, 8] } },
    seal: { Retro: [19, null, 19], Lime: [13, null, 22], Grunge: [14, null, 14], Editorial: [16],
      // Paperback's layout-3 seal rings words of its own (`ringText`), not the name (plans/paperback/layout-3.md, section 2).
      Pop: [null, null, 12], Paperback: [],
      // Backline's layout-1 stamp prints three fields of its own, not the name (JP-178; FIELDS.bio `stampLead`); layouts 3 and 4 are Pop's, written out.
      Backline: [null, null, 12],
      // Midcentury's layout-1 bio draws no seal (section 2, user call: no badge); layout 3 keeps Grunge's, which it read until now.
      Midcentury: [null, null, 14] },
  },
  // No video row: layout 4's top bar printed the artist's name until 2026-10-28 and
  // prints the playing video's title since (`videos.title`), and layout 2 none.
  calendar: {
    location: { Retro: [19, null, null, 67], Lime: [null, null, null, 64], Grunge: [null, null, null, 55],
      Lattice: [19, null, null, 67], Paperback: [null, null, null, 29],
      // Backline's layout-1 ticket measured 48 at 390 (limits.mjs --extra-lines=who.location: the town takes two lines).
      Backline: [48, null, null, 67], '*': [null, null, null, 67] },
    seal: { Retro: [19] },
  },
  footer: {
    // Lattice's measured (limits.mjs footer --themes=5, `who.title`): the wordmark and the copyright both take
    // the name, two lines at the least width: 39 (87 at 1440, 76 at 768). Its ring is not drawn (no `seal` row).
    // Its design 1 (layout 2's footer, plans/lattice/layout-2.md, section 12) measured 2026-12-28 (limits.mjs footer --themes=5 --designs=1): 30, the name beside its rule
    // and the circle, two lines at 390 (85 / 75 / 30).
    // Paperback's design 1 (layout 2's footer, section 12) measured 2026-12-16 (limits.mjs footer --themes=6 --designs=1 --upright, `who.title`):
    // 37, the wordmark beside its rule and the seal, two lines at 390 (83 / 84 / 37), design 0's own number again.
    title: { Retro: [24], Lime: [46], Grunge: [54], Editorial: [39], Pop: [10], Lattice: [39, 30], Paperback: [37, 37],
      // Headliner's layout 1 measured 2026-11-24 (limits.mjs footer --themes=7 --designs=0, `who.title`): the name beside the monogram holds 31 (48 / 66 / 31).
      // Its design 1 (layout 2's footer, section 12) measured 2026-12-21 (--designs=1): 42, the name beside its rule and the eye, two lines at 390 (88 / 99 / 42).
      Headliner: [31, 42],
      // Backline's layout 1 measured 2026-11-25 (limits.mjs footer --themes=8 --designs=0, `who.title`): the name in the left column holds 30 at 1440 in two lines (72 at 768, 39 at 390).
      // Its design 1 (layout 2's footer, plans/backline/layout-2.md, section 12) measured 2026-12-22 (--designs=1): 39, the name beside its rule and the stamp, two lines at 390 (79 / 79 / 39).
      Backline: [30, 39],
      // Midcentury's layout 1 (2026-12-14, section 11) sets the name one word a line (user call), so a word is a line and the probe's line rule
      // reads 19 (three words of prose). Nothing else binds up to 124 (a word wider than the cell shrinks to it), so the cap is a judgement:
      // the largest of the header's own Title caps (64 at layout 1, 80 at cards 2–4: the footer stands on every page), so the footer never
      // shortens a name the header prints; the mark cell grows a line a word. Design 1 (layout 2's footer) is measured, below.
      // Its design 1 (layout 2's footer, *Statement*, section 12) measured 2026-12-18 (limits.mjs footer --themes=9 --designs=1, `who.title`): the name
      // beside the rule and the disc holds 33 in two lines at 390 (73 at 1440, 74 at 768).
      Midcentury: [80, 33] },
    seal: { Retro: 19, Lime: 13, Grunge: 14, Editorial: 16, Pop: 12, Paperback: 12 },
  },
  form: {
    // Lattice's layout 1 measured 2026-11-19 (limits.mjs form --themes=5 --designs=0, `who.*`): the name in
    // the context panel's avatar row holds 59, the role line 33; layouts 2 and 3 are Pop's.
    title: { Retro: [76, 50, 13], Lime: [61, 40, 13], Grunge: [50, 85, 23], Editorial: [27, 42, 10],
      // Paperback's layout 2 measured 2026-12-16 (section 10, --upright): the name beside the avatar holds 47 (79 / 129 / 47, a second line by
      // the name's allowance), the act type under it 29 (53 / 93 / 29).
      Pop: [55, 54, 11],
      // Lattice's layout 2 measured 2026-12-24 (plans/lattice/layout-2.md, section 10) by the pair, with a 10-character price and an 18-character unit beside them (the caps), no word
      // broken: the name 24 (one line at 768, two at 1440, three at 390 beside that longest price, two beside the seed's), the act type 30 (one line, two at 390 past 16). Alone they
      // hold 33 (54 / 113 / 33, two lines) and 23 in one line (37 / 76 / 23).
      // Paperback's layout 3 prints the first name in its heading, or the whole of `The …`, which wraps and grows the head (plans/paperback/layout-3.md, section 9).
      Lattice: [59, 24, 11], Paperback: [60, 47, 40],
      // Headliner's layout 1 measured 2026-11-24 (limits.mjs form --themes=7 --designs=0, `who.*`): the name in the avatar row holds 33 (41 / 83 / 33), the role line 40;
      // layouts 2 and 3 are Grunge's, written out. Its layout 2 (plans/headliner/layout-2.md, section 10; 2026-12-21) measured by the pair, with an 11-character price and a
      // 26-character unit beside them (the caps): the name 23 (36 / 77 / 23), the act type 28 (48 / 101 / 28, a second line past it at 390). Alone they hold 34 and 41.
      Headliner: [33, 23, 23],
      // Backline's layout 1 measured 2026-11-25 (limits.mjs form --themes=8 --designs=0, `who.*`): the name beside the polaroid holds 60, the role line 37; layout 3 is Pop's.
      // Its layout 2 (plans/backline/layout-2.md, section 10; 2026-12-22): the name 24, measured with a 12-character price and a 27-character unit beside it (42 / 24; 48 alone), two lines
      // and no word broken; the act type 31 (46 / 91 / 31), which takes a second line past 18 at 390 beside that longest price column, and the card grows by it.
      Backline: [60, 24, 11],
      // Midcentury's layout 1 measured 2026-12-14 (limits.mjs form --themes=9 --designs=0, `who.*`): the name beside the avatar holds 26 (34 / 67 / 26), the role line 30
      // (39 / 77 / 30); layout 3 as specAt resolved it before (Headliner's title). Its layout 2 measured 2026-12-18 (plans/midcentury/layout-2.md, section 10,
      // limits.mjs form --themes=9 --designs=1, `who.*`): the name beside the avatar holds 25 (32 / 64 / 25, a second line by the name's allowance), the act
      // type under it 30 (43 / 83 / 30).
      Midcentury: [26, 25, 23] },
    kicker: { Retro: [43, 38], Pop: [39, 40], Lattice: [33, 30], Paperback: [37, 29], Headliner: [40, 28], Backline: [37, 31], Midcentury: [30, 30], '*': [30, 40] },
    seal: { Pop: [12], Paperback: [12] },
  },
  // Layout 2's caption line ellipsizes at 390 past 26–27 (session 6's re-run;
  // session 1 read 28–29 before the box test told a clip from an overshoot).
  gallery: {
    // Paperback's layout 1 prints the name in the credit `{name} gallery` (JP-236, session 5): 18 (limits.mjs gallery --themes=6 --designs=0 --keys=who.title; the credit meets its neighbours past it).
    // Lattice's layout 1 prints it over the credit line at the head's right (JP-244): 85, two lines at 390.
    // Midcentury's layout 1 prints it in the credit `{name} · gallery` (section 4): 42 (--keys=who.title; past it the credit outruns its row at 1440).
    // Paperback's layout 2 prints no name (section 6: its own tree, no caption), so no cap there.
    // Midcentury's layout 2 prints none either (plans/midcentury/layout-2.md, section 6).
    // Headliner's layout 2 prints none (plans/headliner/layout-2.md, section 6); its other layouts keep `'*'`'s, which they read until now.
    // Backline's layout 2 prints none (plans/backline/layout-2.md, section 6); its other layouts keep `'*'`'s.
    // Lattice's layout 2 prints none (plans/lattice/layout-2.md, section 6).
    title: { Retro: [80, 27], Pop: [80, 27], Lattice: [85, null], Paperback: [18, null], Midcentury: [42, null], Headliner: [106, null], Backline: [106, null], '*': [106, 26] },
  },
  map: {
    // Headliner's layout 2 prints the map's own town, not the header's Location (plans/headliner/layout-2.md, section 9: reach's `who.location` does not move it), so
    // it caps none; layouts 3 and 4 never had one.
    location: { Retro: [null, 18], Lime: [null, 15], Pop: [null, 18], Headliner: [null, null], Backline: [null, null], Lattice: [null, null], '*': [null, 17] },
  },
  media: {
    title: { Retro: [91, 11, 20, 30], Lime: [76, 11, 19, 29], Grunge: [40, 11, 21, 31],
      Editorial: [43, 11, 11, 31], Pop: [11, 11, 13, 31],
      // Layout 1 measured 2026-11-19 (limits.mjs media --themes=5 --designs=0): the card's
      // artist line, one ellipsised line, holds 49 / 51 / 40; the others are Pop's until their passes.
      Lattice: [40, 23, 13, 31],
      // Paperback's layout 1 measured 2026-11-20 (limits.mjs media --themes=6 --designs=0): the player's artist line,
      // one ellipsised line, holds 48 / 50 / 41; layout 2's bar holds it beside the release in one ellipsised line, 22 / 24 / 18 (section 3,
      // plans/paperback/layout-2.md); layout 3's player the same way, 96 / 67 / 45 (its section 3; the column binds at 1440); layout 4 is Pop's until its pass.
      Paperback: [41, 18, 45, 30],
      // Headliner's layout 1 (limits.mjs media --themes=7 --designs=0): the player's artist line, one ellipsised line,
      // holds 65 / 65 / 50; layout 2's bar (limits.mjs media --themes=7 --designs=1, section 3 of plans/headliner/layout-2.md) sets it before
      // the release in one ellipsised line, 58 / 63 / 61; layouts 3 and 4 are Grunge's until their passes.
      Headliner: [50, 58, 21, 31],
      // Backline's layout 1 (limits.mjs media --themes=8 --designs=0, 2026-11-24): the player's artist line, one ellipsised line in the title block
      // (236 / 269 / 190 wide), holds 33 / 37 / 26; the others are Pop's until their passes.
      // Layout 2's bar (--designs=1, section 3 of plans/backline/layout-2.md) sets it before the release in one ellipsised line, 46 / 51 / 40.
      Backline: [26, 40, 13, 31],
      // Midcentury's layout 1 (limits.mjs media --themes=9 --designs=0, section 3): the player card's artist line, one ellipsised line,
      // holds 44 / 82 / 38; layout 2's bar (limits.mjs media --themes=9 --designs=1, its section 3) sets it before the release in one
      // ellipsised line, 18 / 20 / 15; layouts 3 and 4 are the Headliner row it fell back to until their passes.
      Midcentury: [38, 15, 21, 31] },
  },
  pricing: {
    seal: { Grunge: [14] },
  },
  testimonials: {
    // Paperback's layout 3 prints no name since its own wall (section 10 of plans/paperback/layout-3.md).
    title: { Retro: [null, null, 65], Lime: [null, null, 60], Paperback: [null, null, null], '*': [null, null, 67] },
  },
  // Paperback's layout-2 video (section 4) prints the name in the stage's byline, before a drawn tick and the views line: the whole
  // line stays within two at 84 at 390 (90 or more at 768 and 1440), past the header's own cap. `limits.mjs`'s `who.title` reads the
  // name's own lines alone, so this was measured on the byline's height (plans/paperback/layout-2.md, section 4).
  video: {
    // Midcentury's layout 2 (section 4) prints it in the same byline; measured the same way, by hand on the byline's height: 55 with the
    // views line at its own cap (34) is two lines at 390 (60 is three); the probe's `who.title` reads the byline's first wrap, 17.
    // Headliner's layout 2 (section 4), the same way: 58, the media's own, is two lines at 390 in words (80 still is; only a run of W takes a
    // third there) and one at 768 and 1440. The probe reads 34, the byline's first wrap at 390.
    // Backline's (section 4 of plans/backline/layout-2.md): 60 is two lines at 390 in words (70 is three) and one at 768 and 1440.
    // Lattice's (section 4 of plans/lattice/layout-2.md) is in the wide mono: 48 is two lines at 390 beside the seeded views line (52 is three), and three beside a full one.
    title: { Paperback: [null, 84, null, null], Midcentury: [null, 55, null, null], Headliner: [null, 58, null, null], Backline: [null, 60, null, null], Lattice: [null, 48, null, null] },
  },
}
const specAt = (spec, themeName, design) => {
  if (spec == null) return undefined
  if (typeof spec === 'number') return spec
  if (Array.isArray(spec)) return spec[design] ?? undefined
  // Lattice and Paperback read Pop's row where a spec names neither them nor '*', until their own
  // caps are measured (plans/lattice/layout-1.md, Session 12: `limits.mjs --themes=5`;
  // since Lattice's layout-2 pass (counted at its session 13, 2026-12-28) six specs still land on that row, none on a seat its
  // layouts 1 or 2 draw: `repertoire.songs.length`, `repertoire.sets.mood`, `form.sub` and the bio's, form's and footer's seal
  // rows. Twenty-nine more name no row it reaches and resolve to no cap, all on fields no Lattice layout reads;
  // plans/paperback/layout-1.md, Session 12: `--themes=6`). Paperback reaches it only for specs on seats it never
  // draws: every spec it reads has a number of its own or the '*' row's, its layout-2 and layout-3 numbers measured on its own
  // trees (plans/paperback/layout-2.md, layout-3.md) and its layout 4's on the placeholder trees, lower-only and never under the seed.
  // Twenty-eight specs name neither it nor '*' (counted at its layout-3 session 12, 2026-12-31): twenty-six on fields no
  // Paperback layout reads and two seal rows no Paperback tree prints. None has a Pop row, so all resolve to no cap. A new spec on a field
  // Paperback reads needs a Paperback row, or it falls through to Pop's silently.
  // Headliner reads GRUNGE's row (and Pop's where Grunge has none): its display is Anton, the face Grunge sets,
  // and its brutalist frames are nearer Grunge's than Pop's (plans/headliner/layout-1.md, *Settled in session 0*).
  // Every cap it reaches this way is provisional until its own pass measures it (`limits.mjs --themes=7`). Since its
  // layout-2 pass (counted at its session 13 and sweep, 2026-12-21) six specs still land on a row this way, none on a seat
  // its layouts 1 or 2 draw: Grunge's `header.cardLine`, `media.cta` and the bio's, footer's and pricing's seal rows, and
  // Pop's form seal row. Seven more name no row it reaches and resolve to no cap (`repertoire.countNote` / `.mostLabel`,
  // `gallery.openCaption`, the footer's `regionLabel` and `region`, `calendar.who.seal`).
  // Backline reads POP's row where a spec names neither it nor '*' (session 0, plans/backline/layout-1.md:
  // TT2020 sets wide, so expect every cap to come in under Pop's; session 12 measures them, `--themes=8`). Since its layout-2
  // pass (counted at its session 13, 2026-12-23) seven specs still land on that row: `header.badgeText`, `pricing.tiers.price`'s
  // numeral, `repertoire.songs.length`, `repertoire.sets.mood`, `form.sub` and the footer's and form's seal rows. Its layouts 1 and 2
  // draw one, the numeral: 7 (8 measured at layout 2, where it binds). Nine more name no row it reaches and resolve to no cap
  // (`media.cta`, `repertoire.countNote` / `.mostLabel`, `gallery.openCaption`, the footer's `regionLabel` and `region` with its
  // count, the calendar's and pricing's seal rows).
  // Midcentury reads HEADLINER's row, then Grunge's, then Pop's (plans/midcentury/layout-1.md, *Settled in session 0*): a bold,
  // wide display (League Spartan) in square frames is Headliner's case. Every cap it reaches this way is provisional until its
  // section measures it (`limits.mjs <cat> --themes=9 --designs=0`). After its layout-2 pass eight specs still reach the chain
  // (counted at that pass's session 13, 2026-12-18; 22 after layout 1), none on a seat its layouts 1 or 2 draw: `header.cardLine`,
  // `media.cta`, `testimonials.rating`, `form.sub`, `footer.moreLabel` and the footer's, pricing's and form's seal rows.
  return specAt(spec[themeName] ?? spec['*'] ?? (themeName === 'Lattice' || themeName === 'Paperback' || themeName === 'Backline' ? spec.Pop
    : themeName === 'Headliner' ? (spec.Grunge ?? spec.Pop)
      : themeName === 'Midcentury' ? (spec.Headliner ?? spec.Grunge ?? spec.Pop) : undefined), themeName, design)
}
const isColObj = (spec) => spec != null && typeof spec === 'object' && !Array.isArray(spec) && 'chars' in spec
// The resolved cap of a field or column: { chars, count, list } or null.
const capOf = (spec, count, list, themeName, design, num) => {
  const chars = specAt(spec, themeName, design)
  const n = specAt(count, themeName, design)
  const nu = specAt(num, themeName, design)
  if (chars == null && n == null && nu == null) return null
  return nu == null ? { chars, count: n, list } : { chars, count: n, list, num: nu }
}
export function fieldCap(f, themeName, design) {
  return capOf(f.chars, f.count, f.list, themeName, design)
}
export function colCaps(f, themeName, design) {
  if (!f.cols) return null
  const out = {}
  for (const [k, spec] of Object.entries(f.cols)) {
    const cap = isColObj(spec) ? capOf(spec.chars, spec.count, spec.list, themeName, design, spec.num)
      : capOf(spec, undefined, undefined, themeName, design)
    if (cap) out[k] = cap
  }
  return Object.keys(out).length ? out : null
}
const NO_CLAMP = new Set(['image', 'images', 'url', 'email', 'date', 'select', 'booked', 'place', 'miles'])
// A section's own cap for a header key it prints: its IDENTITY_CHARS entry, and
// the header's field besides (the header prints its own keys off `c`).
function identityCapOf(cat, key, themeName, design) {
  const own = cat === 'header'
    ? (FIELDS.header.find((f) => f.k === key) ?? null) : null
  const ownCap = own ? fieldCap(own, themeName, design) : null
  const ext = IDENTITY_CHARS[cat]?.[key]
  const extCap = ext == null ? null : isColObj(ext)
    ? capOf(ext.chars, ext.count, key === 'tags' ? ',' : undefined, themeName, design)
    : capOf(ext, undefined, key === 'tags' ? ',' : undefined, themeName, design)
  return minCap(ownCap, extCap)
}
const minOf = (a, b) => (a == null ? b : b == null ? a : Math.min(a, b))
function minCap(a, b) {
  if (!a) return b
  if (!b) return a
  const num = minOf(a.num, b.num)
  return { chars: minOf(a.chars, b.chars), count: minOf(a.count, b.count), list: a.list ?? b.list,
    ...(num == null ? null : { num }) }
}
// The cap EditPanel enforces on one of the header's shared keys (`kicker`,
// `location`, `tags`): the tightest among the page's sections at their
// current designs (user call, 2026-10-13). A section moved to a tighter
// layout later is covered by its own render clamp. The artist's name is not
// one of them: its panel cap is the header's own field (session 1).
export function identityCap(key, sections, themeName) {
  let cap = null
  for (const s of sections) {
    cap = minCap(cap, identityCapOf(s.cat, key, themeName, designOf(s.cat, s.arch, themeName)))
  }
  return cap
}

// Which sections print the header's identity keys, and at which designs: the
// panel lists such a key in every section that draws it (the value is still the
// header's, one copy). `FIELDS.header[].in` speaks for the header; this is every
// other category, 0-based like `in`, an array or an object by template with
// `'*'`. MEASURED, not read off prose: `node scripts/reach.mjs 0,1,2,3,4` probes
// `who.kicker`, `who.location`, `who.tags` and `who.showTags=hide` per design;
// change a reader, re-measure, change this.
export const IDENTITY_READS = {
  // Headliner's layout-1 bio prints neither (the frame has no role line), so its layout 1 is off both; so are Backline's and
  // Midcentury's (section 2: the card's cells hold no role line).
  // Paperback's layout-2 bio prints none of the four (section 2: a heading, three cards and a pill), so its design 1 is off all four.
  // So does Midcentury's (section 2 of plans/midcentury/layout-2.md: a photograph, a head and three cells), so its design 1 is off all four too.
  // So does Headliner's (section 2 of plans/headliner/layout-2.md: an eyebrow, a heading, three rows and a photograph).
  // So does Backline's (section 2 of plans/backline/layout-2.md: a photograph, an eyebrow, a heading, three tickets and a stamp).
  // So does Lattice's (section 2 of plans/lattice/layout-2.md: Headliner's five nodes and a crosshair).
  kicker: { bio: { Headliner: [2, 3], Backline: [2, 3], Midcentury: [2, 3], Paperback: [0, 2, 3], Lattice: [0, 2, 3], '*': [0, 1, 2, 3] }, form: [0, 1] },
  location: { bio: { Headliner: [2], Backline: [2], Midcentury: [2], Paperback: [0, 2], Lattice: [0, 2], '*': [0, 1, 2] }, calendar: { Retro: [0, 3], Lattice: [0, 3], Backline: [0, 3], '*': [3] } },
  tags: { bio: { Retro: [1, 3], Paperback: [2, 3], Headliner: [2, 3], Backline: [2, 3], Midcentury: [2, 3], Lattice: [2, 3], '*': [1, 2, 3] } },
  showTags: { bio: { Retro: [1, 3], Paperback: [2, 3], Headliner: [2, 3], Backline: [2, 3], Midcentury: [2, 3], Lattice: [2, 3], '*': [1, 2, 3] } },
}

// The header's `shared` FIELDS entries that section `cat` draws at `design`.
export function identityFieldsFor(cat, themeName, design) {
  if (cat === 'header') return FIELDS.header.filter((f) => f.shared && fieldReach(f, themeName, design))
  return FIELDS.header.filter((f) => {
    const r = IDENTITY_READS[f.k]?.[cat]
    const d = !r || Array.isArray(r) ? r : (r[themeName] ?? r['*'])
    return !!d && d.includes(design)
  })
}

// The line under an identity key's label: what it is, and where else the page
// draws it, off the sections as they stand now (so it never goes stale).
export function identityHint(f, sec, sections, themeName) {
  const others = sections
    .filter((s) => s.id !== sec.id)
    .filter((s) => {
      return identityFieldsFor(s.cat, themeName, designOf(s.cat, s.arch, themeName)).some((g) => g.k === f.k)
    })
    .map((s) => catName(s.cat))
  const uniq = [...new Set(others)]
  const hint = f.hint && typeof f.hint === 'object' ? (f.hint[themeName] ?? f.hint['*']) : f.hint
  return uniq.length ? `${hint} Also printed in: ${uniq.join(', ')}.` : hint
}

// The fit of the artist's name on section `cat`'s seal ring at this design:
// the header's Badge text cap, or IDENTITY_CHARS[cat].seal. sectionVm clamps
// the ring's copy of the name to it where no Badge text is set.
export function sealCap(cat, themeName, design) {
  if (cat === 'header') return fieldCap(FIELDS.header.find((f) => f.k === 'badgeText'), themeName, design)
  return capOf(IDENTITY_CHARS[cat]?.seal, undefined, undefined, themeName, design)
}

// `s` cut to `n` characters, the ellipsis inside them: at the last space past
// 60% of the cap, else mid-word. Untouched at or under the cap.
export function clampText(s, n) {
  if (typeof s !== 'string' || n == null || s.length <= n) return s
  let cut = s.slice(0, Math.max(0, n - 1))
  const sp = cut.lastIndexOf(' ')
  if (sp >= n * 0.6) cut = cut.slice(0, sp)
  return `${cut.trimEnd()}…`
}
const listItems = (s, sep) => s.split(sep)
// Each item clamped to `chars` (its leading and trailing space kept, so a list
// that fits rejoins byte for byte, and an item at its cap with a space typed
// after it is not over: capExcess trims both) and the list cut after `count`
// non-blank items.
export function clampList(s, cap) {
  if (typeof s !== 'string' || !cap) return s
  let kept = 0
  const out = []
  for (const it of listItems(s, cap.list)) {
    if (it.trim()) {
      if (cap.count != null && kept >= cap.count) break
      kept++
    }
    const lead = it.match(/^\s*/)[0]
    const body = it.slice(lead.length).trimEnd()
    out.push(lead + clampText(body, cap.chars) + it.slice(lead.length + body.length))
  }
  return out.join(cap.list)
}
// A price's first number run cut to `n` characters, the last of them an `…`
// (JP-168, user call, 2026-11-11, reopening the 'no ellipsis' call): a number
// that lost digits without a mark read as another price, 100x smaller. The
// mark sets in the small tail (priceParts() splits at the first non-number
// character), so the numeral keeps `n - 1` digits. Only a run with a digit
// counts: a digit-less price wraps as prose (JP-135) and 'POA' is a word, not
// a number. A cut that lands after a comma or a point drops it: 1,200 cut to 2
// reads 1.
function numeralRun(v) {
  const { at, end, prose } = priceCuts(v)
  return !prose && /\d/.test(v.slice(at, end)) ? { at, end } : null
}
// The characters in a price's numeral, 0 where it has none (see `numeralRun`).
export function numeralLen(v) {
  const run = typeof v === 'string' ? numeralRun(v) : null
  return run ? run.end - run.at : 0
}
export function clampNumeral(v, n) {
  if (typeof v !== 'string' || n == null) return v
  const run = numeralRun(v)
  if (!run || run.end - run.at <= n) return v
  return v.slice(0, run.at) + v.slice(run.at, run.at + Math.max(1, n - 1)).replace(/[.,]+$/, '') + '…' + v.slice(run.end)
}
export const clampCapped = (v, cap) => (!cap || typeof v !== 'string' ? v
  : cap.list ? clampList(v, cap) : clampText(clampNumeral(v, cap.num), cap.chars))
// How far a value is past its cap: the characters over, plus one per item over
// the count. 0 is within it. EditPanel refuses a list edit that raises it.
export function capExcess(v, cap) {
  if (!cap || typeof v !== 'string') return 0
  if (!cap.list) {
    const run = cap.num == null ? null : numeralRun(v)
    const num = run ? Math.max(0, run.end - run.at - cap.num) : 0
    return num + (cap.chars == null ? 0 : Math.max(0, v.length - cap.chars))
  }
  const items = listItems(v, cap.list).map((t) => t.trim()).filter(Boolean)
  const over = cap.chars == null ? 0 : items.reduce((n, t) => n + Math.max(0, t.length - cap.chars), 0)
  return over + (cap.count == null ? 0 : Math.max(0, items.length - cap.count))
}
const clampRows = (rows, caps) => {
  let moved = false
  const map = (r) => {
    if (!r || typeof r !== 'object') return r
    let row = r
    for (const [k, cap] of Object.entries(caps)) {
      const v = clampCapped(r[k], cap)
      if (v !== r[k]) { if (row === r) row = { ...r }; row[k] = v; moved = true }
    }
    return row
  }
  if (Array.isArray(rows)) { const out = rows.map(map); return moved ? out : rows }
  const out = Object.fromEntries(Object.entries(rows).map(([k, r]) => [k, map(r)]))
  return moved ? out : rows
}
// Old stored content read under today's keys. `c` itself when there is nothing
// to carry over.
export function legacyContent(cat, c) {
  // The header's Show / Hide badge became three states (`badgeMode`); a stored
  // `showBadge` is read once, here, and never again.
  if (cat === 'header' && c && 'showBadge' in c) {
    const { showBadge, ...rest } = c
    return rest.badgeMode === undefined && showBadge === 'hide' ? { ...rest, badgeMode: 'hidden' } : rest
  }
  return c
}
// A section's content with every capped key clamped for this template and
// design — `c` itself when nothing is over, so a page within its caps renders
// exactly as it did before any cap existed. sectionVm calls it at its head.
export function clampContent(cat, c, themeName, design) {
  let out = c
  for (const f of FIELDS[cat] ?? []) {
    const v = c[f.k]
    if (v == null || NO_CLAMP.has(f.type)) continue
    let next = v
    if (typeof v === 'string') next = clampCapped(v, fieldCap(f, themeName, design))
    else if (typeof v === 'object') {
      const caps = colCaps(f, themeName, design)
      if (caps) next = clampRows(v, caps)
    }
    if (next !== v) { if (out === c) out = { ...c }; out[f.k] = next }
  }
  return out
}
// The header's keys and the artist's name as section `cat` prints them,
// clamped to its own caps (the header's fields, or IDENTITY_CHARS).
export function clampIdentity(cat, identity, artistName, themeName, design) {
  let id = identity
  for (const k of ['kicker', 'location', 'tags']) {
    const v = clampCapped(identity?.[k], identityCapOf(cat, k, themeName, design))
    if (v !== identity?.[k]) { if (id === identity) id = { ...identity }; id[k] = v }
  }
  const nameCap = identityCapOf(cat, 'title', themeName, design)
  return { identity: id, artistName: clampCapped(artistName, nameCap) }
}

// Why a user-typed outbound address cannot be linked, or null if it can (an
// empty one included — empty is every seam's "no link", not a mistake).
//
// The rule is extUrl's, below, and lives here so the editor can say *why* under
// the input rather than the published page quietly dropping the link. Four
// schemes are real addresses — http, https, mailto, tel — and everything else
// (javascript:, data:, vbscript:, …) is refused: React 19 swaps a javascript:
// href for one that throws, so passing it through published a dead link.
// Whitespace or a control character anywhere inside is refused rather than
// %-encoded, since "not a url" is a sentence and not an address. A schemeless
// address needs a host with a dot in it, which is what refuses bare
// `localhost`; and `//host` is refused outright (F18: the published page is the
// artist's public site, and neither is an address a visitor can reach). A
// `host:port` is not a scheme — `example.com:8080/x` is schemeless. `web` drops
// mailto: and tel: from the four, for a track's audio: an <audio> cannot play
// either, and the no-audio row is the honest state.
const URL_SCHEMES = ['http', 'https', 'mailto', 'tel']
const URL_HOST = /^[^./:?#@\s]+(\.[^./:?#@\s]+)+$/
export function urlProblem(v, web = false) {
  const t = String(v ?? '').trim()
  if (!t) return null
  if (/[\s\x00-\x1f\x7f]/.test(t)) return 'An address can’t contain spaces.'
  if (t.startsWith('//')) return 'Start the address with https:// or the site’s name.'
  const m = /^([a-z][a-z0-9+.-]*):(.*)$/is.exec(t)
  const scheme = m?.[1].toLowerCase()
  if (web && m && scheme !== 'http' && scheme !== 'https'
      && (URL_SCHEMES.includes(scheme) || !/^\d/.test(m[2]))) {
    return 'This needs a web address — https://…'
  }
  if (m && !URL_SCHEMES.includes(scheme) && !/^\d/.test(m[2])) {
    return 'Only web, mailto: and tel: addresses can be linked.'
  }
  if (scheme === 'mailto') {
    // The query is a link's own business (?subject=…), and a mailto may name
    // several recipients; each must pass the check the enquiry form's is held to.
    const to = m[2].split('?')[0]
    return to && to.split(',').every((a) => !emailProblem(a)) ? null : EMAIL_PROBLEM
  }
  if (scheme === 'tel') return /\d/.test(m[2]) ? null : 'That phone number has no digits.'
  const http = scheme === 'http' || scheme === 'https'
  if (http && !m[2].startsWith('//')) return 'Write the address as https://…'
  const rest = http ? m[2].slice(2) : t
  const host = rest.split(/[/?#]/)[0].replace(/:\d*$/, '')
  if (!URL_HOST.test(host)) return 'That doesn’t look like a web address — e.g. soundcloud.com/you'
  try {
    new URL(http ? t : `https://${t}`)
  } catch {
    return 'That doesn’t look like a web address — e.g. soundcloud.com/you'
  }
  return null
}

// The one email test (JP-049): the enquiry form's own address, the address
// part of a mailto: link, and the visitor's email box all ask it, so the
// editor, the link rules and the published form accept the same addresses.
// null for empty or valid, else the reason, urlProblem()'s shape. One `@`,
// something before it with no `?` or `#`, and a host after it that URL_HOST
// would link, which refuses both too: either would split a composed mailto:
// href in the wrong place. A pasted `mailto:` is taken off first, so the
// artist can paste the link they already have.
const EMAIL_PROBLEM = 'That email address looks incomplete.'
export function emailProblem(v) {
  const t = String(v ?? '').trim().replace(/^mailto:/i, '')
  if (!t) return null
  const at = t.lastIndexOf('@')
  const local = t.slice(0, at)
  return at > 0 && !/[\s@?#]/.test(local) && URL_HOST.test(t.slice(at + 1)) ? null : EMAIL_PROBLEM
}

// A typed email address → the bare address, or '' if it is empty or
// emailProblem() refuses it — extUrl()'s shape, and '' is the enquiry form's
// existing no-address state.
export function emailAddr(v) {
  const t = String(v ?? '').trim().replace(/^mailto:/i, '')
  return emailProblem(t) ? '' : t
}

// A user-typed outbound URL → an absolute one, or '' if the field is empty or
// holds nothing urlProblem() above will link.
//
// '' is already every seam's "no link" state — the Soundcloud button stays a
// picture, the gallery hides the row, a gig row stays unlinked, an audio row is
// unplayable — so a refused address needs nothing downstream. Everything the
// artist types is meant to leave the page, so a schemeless "soundcloud.com/kai"
// gets https://. It cannot be left relative: the published tab carries a
// <base href> to the opener (§ Publish), so a relative href would resolve
// against the builder and load it over the page. An address with one of the
// four schemes is passed through as typed; `web` is urlProblem's.
export function extUrl(v, web = false) {
  const t = String(v ?? '').trim()
  if (!t || urlProblem(t, web)) return ''
  return /^(https?|mailto|tel):/i.test(t) ? t : `https://${t}`
}

// A YouTube address → { id, list, start }, or null when it names no single
// video or playlist (a channel, an @handle, the bare site, another host).
// `id` is '' for a playlist alone. Takes extUrl()'s output, so it is absolute.
// The parse behind youtubeEmbed, youtubeThumb and youtubeWatch.
export function youtubeParts(url) {
  let u
  try { u = new URL(String(url ?? '')) } catch { return null }
  if (!/^https?:$/.test(u.protocol)) return null
  const host = u.hostname.toLowerCase().replace(/^(www|m|music)\./, '')
  const path = u.pathname.split('/').filter(Boolean)
  const ID = /^[\w-]{11}$/
  const LIST = /^[\w-]+$/
  let id = ''
  if (host === 'youtu.be') id = path[0] || ''
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (path[0] === 'watch') id = u.searchParams.get('v') || ''
    else if (['shorts', 'live', 'embed', 'v'].includes(path[0])) id = path[1] || ''
  } else return null
  const list0 = u.searchParams.get('list') || ''
  const list = LIST.test(list0) ? list0 : ''
  if (!ID.test(id)) {
    // A playlist page, or an /embed/videoseries address, names a list alone.
    const listOnly = list && (path[0] === 'playlist' || path[1] === 'videoseries')
    return listOnly ? { id: '', list, start: 0 } : null
  }
  // t=90, t=90s, t=1m30s or start=90 — seconds the video opens at.
  const at = u.searchParams.get('start') || u.searchParams.get('t') || ''
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(at)
  const start = m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0
  return { id, list, start }
}

// A YouTube address → the address of its embeddable player, or '' when the
// link names no single video or playlist, which the gallery's YouTube row then
// keeps as the outbound link it always was. Resolved here and in sectionVm so
// EncoreSection does no address maths.
//
// youtube-nocookie.com is YouTube's own privacy-enhanced embed host: no
// cookie until the visitor plays. `autoplay` is safe because the iframe only
// exists after the visitor clicked (the gallery's row, the video's stage or
// one of its rows).
export function youtubeEmbed(url) {
  const p = youtubeParts(url)
  if (!p) return ''
  if (!p.id) return `https://www.youtube-nocookie.com/embed/videoseries?list=${p.list}&autoplay=1&rel=0`
  const q = [
    p.list && `list=${p.list}`, 'autoplay=1', 'rel=0', p.start > 0 && `start=${p.start}`,
  ].filter(Boolean).join('&')
  return `https://www.youtube-nocookie.com/embed/${p.id}?${q}`
}

// The video's own thumbnail, or '' (a playlist alone, or no video). hqdefault
// exists for every video; it is 4:3 with the 16:9 picture letterboxed in it,
// so `object-fit: cover` in a 16:9 box crops exactly the bars.
export function youtubeThumb(url) {
  const p = youtubeParts(url)
  return p?.id ? `https://i.ytimg.com/vi/${p.id}/hqdefault.jpg` : ''
}

// The canonical page of a video or playlist, the address YouTube's oEmbed
// endpoint is asked about (VideosField's title lookup), or ''.
export function youtubeWatch(url) {
  const p = youtubeParts(url)
  if (!p) return ''
  return p.id ? `https://www.youtube.com/watch?v=${p.id}` : `https://www.youtube.com/playlist?list=${p.list}`
}

// The channel an oEmbed answer names, as a page on youtube.com, or ''. Its
// `author_url` is absolute for a video and a bare path for some playlists.
export function youtubeChannel(u) {
  try {
    const x = new URL(String(u ?? ''), 'https://www.youtube.com')
    return /(^|\.)youtube\.com$/i.test(x.hostname) && x.pathname.length > 1 ? `https://www.youtube.com${x.pathname}` : ''
  } catch { return '' }
}

// The events map's layout-2 Get Directions pill: a Google Maps route to the
// gig, from nothing the artist has to type beyond the venue and the city it
// already carries. Empty when both are, so the pill stays a picture.
export function directionsUrl(...parts) {
  const q = parts.map((p) => String(p ?? '').trim()).filter(Boolean).join(', ')
  return q ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}` : ''
}

// The enquiry form's submit, composed here for the reason enquiryLine() is:
// EncoreSection composes nothing. It cannot be resolved in sectionVm either —
// the values are the visitor's keystrokes, which sectionVm never sees — so
// sectionVm binds this over the section's address and labels and hands the
// closure down on the view-model.
//
// A mailto is the whole of the submit: there is no backend and never will be,
// and handing the enquiry to the visitor's own mail app is the one delivery
// that is genuinely front-end-only. The result is already absolute, so it does
// NOT go back through extUrl() — whose own comment above says a mailto: is
// passed through untouched. An empty address returns '', and the pill goes
// back to being the span it always was: the Soundcloud button's rule. The
// address arrives through emailAddr(), so one it refuses is empty here too.
export function enquiryMailto(email, { type, fields, message, msgLabel, subject: own }) {
  const to = String(email ?? '').trim()
  if (!to) return ''
  const body = [
    ...(fields || [])
      .filter((f) => String(f.value ?? '').trim())
      .map((f) => `${f.label || 'Detail'}: ${String(f.value).trim()}`),
    ...(String(message ?? '').trim() ? ['', `${msgLabel}:`, String(message).trim()] : []),
  ].join('\r\n')
  // No type row on a layout that draws no chips, and none on a page whose
  // artist deleted them: the clause is dropped rather than left dangling, the
  // calendar's trailing-" at " rule.
  // A caller with a subject of its own (Backline's guest list) takes the place of the whole line.
  const subject = own || (type ? `${type} enquiry` : 'Enquiry')
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// What the submit refuses to send. Index-aligned with the field list, so the
// section can mark the boxes it is missing without working anything out — the
// pin sectionVm pairs with a gig, again.
//
// Every box the artist put on the form is required: they chose to ask for it.
// An `email` row must also look like an address, since it is where a reply
// goes. A `number` row is required but not checked — "approx." invites "~150".
// A `date` row must be a real day, day first (parseDayFirst), and, once the
// clock is known (`today`, an ISO string: the published tab's, undefined on the
// canvas), not before today.
// The message is optional: the four boxes above it are the enquiry.
// `m` is a message per row where the box can say what is wrong: a date typed
// but not a real day, or a day gone by. An empty or email row has none (the
// form's own prompt says it), so the visitor still sees one line at a time.
//
// This is the calendar wizard's check (`vm.calCheck`); the enquiry form's own
// is enquiryErrors() below, which follows the QA rules (2026-11-15).
export function formErrors(fields, vals, today) {
  const now = parseDate(today)
  const m = []
  const f = (fields || []).map((fd, i) => {
    const v = String((vals || [])[i] ?? '').trim()
    m[i] = ''
    if (!v) return true
    if (fd.kind === 'date') {
      const at = parseDayFirst(v)
      if (!at) { m[i] = DATE_FORMAT_MSG; return true }
      if (now && isoDate(at.y, at.m, at.d) < isoDate(now.y, now.m, now.d)) { m[i] = DATE_PAST_MSG; return true }
      return false
    }
    return fd.kind === 'email' && !!emailProblem(v)
  })
  return { f, m, any: f.some(Boolean) }
}
export const DATE_FORMAT_MSG = 'Type the date as dd / mm / yyyy.'
export const DATE_PAST_MSG = 'That date has already passed.'

// The enquiry form's own check (QA, 2026-11-13 / 15). Only the name, the email
// and the message (where the layout draws one) are required; a date, a guest
// count and any other box are optional, a blank or whitespace-only value
// counting as omitted, but a value that is supplied must pass its kind's rule.
// A hand-over to the mail app waits on this: EnquiryForm composes no href
// until `any` is false.
export const NAME_MSG = 'Enter your name, using letters only (no digits).'
export const EMAIL_MSG = 'Enter a valid email address.'
export const NUMBER_MSG = 'Enter a whole number, 1 or more.'
export const NAME_REQUIRED_MSG = 'Enter your name.'
export const MESSAGE_MSG = 'Write a short message.'
// A name: at least one letter, no digit in any script (\p{N} also catches
// ² and ٣), otherwise anything — spaces, ’ ' and - are ordinary name marks.
export function nameProblem(v) {
  const t = String(v ?? '').trim()
  if (!t) return NAME_REQUIRED_MSG
  return /\p{N}/u.test(t) || !/\p{L}/u.test(t) ? NAME_MSG : null
}
// A guest count: a whole number of at least 1 (digits only after trimming).
export function countProblem(v) {
  const t = String(v ?? '').trim()
  return t && !(/^\d+$/.test(t) && +t >= 1) ? NUMBER_MSG : null
}
// Returns { f, m, msg, any, first }. `f` / `m` are index-aligned with the rows
// as formErrors' are; `msg` is { bad, m } for the textarea (bad only when
// `needMsg`); `first` is the first refused control in page order — a row's
// index, or 'msg' — which is where focus goes.
export function enquiryErrors(fields, vals, today, { message = '', needMsg = false } = {}) {
  const now = parseDate(today)
  const m = []
  const f = (fields || []).map((fd, i) => {
    const v = String((vals || [])[i] ?? '').trim()
    m[i] = ''
    if (fd.kind === 'name') { m[i] = nameProblem(v) || ''; return !!m[i] }
    if (fd.kind === 'email') {
      if (!v) { m[i] = EMAIL_MSG; return true }
      if (/\s/.test(v) || emailProblem(v)) { m[i] = EMAIL_MSG; return true }
      return false
    }
    if (!v) return false
    if (fd.kind === 'number') { m[i] = countProblem(v) || ''; return !!m[i] }
    if (fd.kind === 'date') {
      const at = parseDayFirst(v)
      if (!at) { m[i] = DATE_FORMAT_MSG; return true }
      if (now && isoDate(at.y, at.m, at.d) < isoDate(now.y, now.m, now.d)) { m[i] = DATE_PAST_MSG; return true }
    }
    return false
  })
  const msgBad = !!needMsg && !String(message ?? '').trim()
  const at = f.indexOf(true)
  return {
    f, m, msg: { bad: msgBad, m: msgBad ? MESSAGE_MSG : '' },
    any: at >= 0 || msgBad, first: at >= 0 ? at : msgBad ? 'msg' : -1,
  }
}

// A tagged row's raw `tags` string → its trimmed, non-empty labels. Song-named
// for the list it was written for, but it reads nothing but the string: the
// pricing tiers' tags go through it too, and so does the enquiry form's
// comma-separated list of event types.
export function songTags(str) {
  return String(str ?? '').split(',').map((t) => t.trim()).filter(Boolean)
}

// A filter row over any list of `{ tags }` rows — the repertoire's songs and
// the pricing section's packages both (whose row drops the REP_ALL head,
// JP-089; `vm.tierChips` slices it off): REP_ALL, then every tag any row carries,
// in first-seen order. Deduped case-insensitively but keeping the casing it was
// first typed in, so 'Weddings' and 'weddings' are one chip rather than two.
// `label` is what the chip prints; `tag` is the raw value it matches against,
// and is null on the All chip.
// A package's raw `feats` string → one feature a line. The tiers' second
// delimited field, and a line rather than a comma because a feature is a phrase
// ("Drinks + dinner ambience") where a tag is a word. The enquiry form's
// promises are the same shape and go through it too.
export function tierFeats(str) {
  return String(str ?? '').split('\n').map((t) => t.trim()).filter(Boolean)
}

// A package's price → the small seat before the big numeral, the numeral
// itself, and the small seat after it (JP-058 and JP-074, 2026-09-28). The
// lead is everything before the first digit, trimmed, so '£650' is '£' + '650'
// and 'From £1,200' is 'From £' + '1,200'. The amount is the first numeric run
// alone, digits and the separators inside it, and the tail is the rest,
// trimmed — so a range sets its second half small, as every layout-3 frame
// draws it: '£450 — £1,400' is '£' + '450' + '— £1,400', and '£450 + VAT' is
// '£' + '450' + '+ VAT'. A separator ending the run goes to the tail rather
// than being lost ('£450.' → a small '.'). The price is free text, so no
// currency is assumed. Named and left: 'Up to 120 guests: £900' is 'Up to' +
// '120' + 'guests: £900', '£1.2k' sets a small 'k', and a thousands space
// ('£1 200') sets '1' big and '200' small.
// A price with no digit has no numeral to cut at, so it is cut where its words
// start (JP-156, user call, 2026-10-26): the leading run of characters that are
// neither letters nor digits is the lead, trimmed, and the words are the amount.
// '£TBC' is '£' + 'TBC' and '$ POA' is '$' + 'POA', drawn as '£650' is, which is
// also what lets the inline box cover 'TBC' alone. 'POA', 'TBC' and 'Contact me
// for a quote' start with a letter, so they have no lead and stand whole; so
// does 'From £POA', whose symbol is not leading. A price made of symbols alone
// ('£', left behind when its words are deleted) is all lead with an empty
// amount, so the next word typed keeps the sign. `tail` is empty without a
// digit. `prose` is judged on the amount, so '£Contact me for a custom quote'
// is prose as 'Contact me for a custom quote' is.
//
// `priceCuts` is the one place a price is cut: `priceParts` reads the three
// parts off it and `priceWrite` (EncoreBuilder.jsx) splices a typed part back at
// the same offsets, so the page, the inline box and the write cannot drift.
// `at` and `end` index the string as given, untrimmed: `[0, at)` is the lead's
// seat, `[at, end)` the amount and `[end, length)` the tail's.
const PRICE_PROSE_MIN = 8
export function priceCuts(str) {
  const raw = String(str ?? '')
  const m = raw.match(/\d[\d,.]*/)
  if (m) {
    const amount = m[0].replace(/[.,]+$/, '')
    return { at: m.index, end: m.index + amount.length, prose: false }
  }
  const end = raw.trimEnd().length
  const lead = raw.match(/^[^\p{L}\p{N}]*/u)[0]
  // Leading space alone is not a lead; symbols reach `end` when nothing follows.
  const at = lead.trim() ? Math.min(lead.length, end) : lead.length
  return { at, end, prose: end - at > PRICE_PROSE_MIN }
}
export function priceParts(str) {
  const raw = String(str ?? '')
  const { at, end, prose } = priceCuts(raw)
  // `prose` (JP-135): a long run with no digit is a sentence, not a numeral
  // ('Contact me for a custom quote'). It still takes the amount's seat, but a
  // renderer must let it wrap and step down a size: set whole in the big
  // numeral it outruns the card and the page. 'POA' and 'TBC' stay a numeral.
  return {
    prose,
    lead: raw.slice(0, at).trim(), amount: raw.slice(at, end),
    tail: raw.slice(end).trim(),
  }
}
// Paperback's layout-2 slot sets a price's leading words small over the rest (`From` over `£1,200`; section call 8 (4)). The cut is where
// the rest starts in the string as given: the words before the numeral's run, up to the last space there ('From £1,200' → 'From' and
// '£1,200', 'Starting at £900' → 'Starting at' and '£900'). A price with no space before its numeral ('£1,200') or no numeral ('POA', a
// sentence) has no lead. `slotPriceParts` and the inline editor's write (`priceWrite`) share it, so the page and the box cut alike.
export function slotPriceCut(str) {
  const raw = String(str ?? '')
  const { at, prose } = priceCuts(raw)
  if (prose || !/\d/.test(raw)) return 0
  const m = raw.slice(0, at).match(/^(\s*\S.*?)\s+(\S*)$/s)
  return m ? at - m[2].length : 0
}
export function slotPriceParts(str) {
  const raw = String(str ?? '')
  const cut = slotPriceCut(raw)
  return { lead: raw.slice(0, cut).trim(), amount: raw.slice(cut).trim() }
}

// A repeater row the artist added and never filled in: every one of `keys`
// trims to empty (a missing key, a null row and a lone newline included). Such a
// row is not content, so `sectionVm` drops it before anything indexes the list
// and both surfaces render the page it would be without it (JP-048). The test is
// *every* key, never the ones a layout prints, so it cannot discard a word the
// artist typed: a package with only a price is still a package.
export function blankRow(row, keys) {
  return keys.every((k) => !String(row?.[k] ?? '').trim())
}

export function repChips(songs) {
  const seen = new Map()
  ;(songs || []).forEach((sg) => songTags(sg && sg.tags).forEach((t) => {
    const k = t.toLowerCase()
    if (k !== REP_ALL.toLowerCase() && !seen.has(k)) seen.set(k, t)
  }))
  return [{ label: REP_ALL, tag: null }, ...[...seen.values()].map((t) => ({ label: t, tag: t }))]
}

/* ------------------------------------------------------------------ *
 * §4.10 The booking calendar's dates
 *
 * Every date the calendar handles is an ISO 'YYYY-MM-DD' string — what a
 * date input stores, what `c.booked` holds and what the section's `sel`
 * names — and every sum over one goes through `Date.UTC`. A local-time
 * Date built from those parts lands on the previous day west of
 * Greenwich, which would name the wrong weekday in the enquiry line.
 *
 * Nothing here reads the clock. The canvas opens on the date the artist set,
 * not on today, so its picture cannot drift off the reference frame's June
 * overnight. The published tab knows the date: PublishedPage reads it once
 * and hands `sectionVm` a `today` it honours only when live, which kills the
 * days before it and opens a past `open` on today's month instead. The
 * editor's BookedField reads it too, to page that same window (calStart).
 * ------------------------------------------------------------------ */

// The shape of one month's grid: the blank cells that lead it, and the days
// that follow. Day 0 of the next month is the last of this one.
export function monthSpan(y, m) {
  return {
    lead: new Date(Date.UTC(y, m, 1)).getUTCDay(),
    length: new Date(Date.UTC(y, m + 1, 0)).getUTCDate(),
  }
}

// 'YYYY-MM-DD' → { y, m, d }, `m` zero-based, or null if it is not one. A date
// that does not exist (31 June, 30 February) is rejected rather than rolled
// over, so an emptied or half-typed field falls back to the seed instead of
// silently opening the calendar on a month the artist did not choose.
// Date.UTC reads the years 0-99 as 1900-1999, so a four-digit year below 1900
// ('0000', '0025') would name a day in the wrong century: it is not a date.
export const MIN_YEAR = 1900
export function parseDate(v) {
  const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v ?? '').trim())
  if (!t) return null
  const y = +t[1], m = +t[2] - 1, d = +t[3]
  if (y < MIN_YEAR || m < 0 || m > 11 || d < 1 || d > monthSpan(y, m).length) return null
  return { y, m, d }
}

// The enquiry wizard's typed date (JP-052): the visitor's own box, whose
// placeholder is `dd / mm / yyyy`, so day first, with slashes, dots or dashes
// and any spaces round them. An ISO date is taken too. Null for anything that
// is not a real day, `parseDate`'s rule.
export function parseDayFirst(v) {
  const s = String(v ?? '').trim()
  const iso = parseDate(s)
  if (iso) return iso
  const t = /^(\d{1,2})\s*[/.-]\s*(\d{1,2})\s*[/.-]\s*(\d{4})$/.exec(s)
  if (!t) return null
  const y = +t[3], m = +t[2] - 1, d = +t[1]
  if (y < MIN_YEAR || m < 0 || m > 11 || d < 1 || d > monthSpan(y, m).length) return null
  return { y, m, d }
}

export function isoDate(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

// The day the calendar's CAL_SPAN window counts from (F20): `open`, or today
// once `open` has passed — max(open, today), read by month. `open` is parsed,
// `today` an ISO string or nothing, and with nothing it is `open`, which is
// how the canvas stays off the clock. The published section and BookedField
// both ask this, so the editor pages exactly the months a visitor can pick in.
export function calStart(open, today) {
  const now = parseDate(today)
  return now && isoDate(open.y, open.m, open.d) < isoDate(now.y, now.m, now.d) ? now : open
}

export function weekdayOf(y, m, d) {
  return new Date(Date.UTC(y, m, d)).getUTCDay()
}

// A gig's date as a `Date.UTC` stamp, or null when the three boxes do not name
// a real day. The month is the artist's free text ("Jul", "july", "Sept"),
// matched by its first three letters against MONTHS; the year must be four
// digits, because Date.UTC reads 25 as 1925; and a day the month does not have
// (31 Jun) gives nothing rather than rolling over, parseDate()'s rule. The
// weekday and the Upcoming / Past status both read it, so a date is one rule.
// The month a gig's free-text box names (its first three letters), zero-based, or -1.
const gigMonthIdx = (month) => {
  const key = String(month ?? '').trim().slice(0, 3).toLowerCase()
  return key.length === 3 ? MONTHS.findIndex((n) => n.slice(0, 3).toLowerCase() === key) : -1
}
export function gigStamp(year, month, day) {
  const y = /^\d{4}$/.exec(String(year ?? '').trim())
  const d = /^\d{1,2}$/.exec(String(day ?? '').trim())
  const m = gigMonthIdx(month)
  if (!y || !d || m < 0) return null
  const n = +d[0]
  if (+y[0] < MIN_YEAR || n < 1 || n > monthSpan(+y[0], m).length) return null
  return Date.UTC(+y[0], m, n)
}

// What a gig's month, day or year box takes as it is typed (QA, 2026-11-09: the
// boxes took 'xyzqw' / '99ab' / 'abc12345' and the date disc printed them).
// `col` is 'month' | 'day' | 'year'; returns the value to store, or `prev` when
// the keystroke is refused. Day and year keep digits only (two and four) and
// the day only while it can still become 1-31 ('3', '31', never '99' or '32');
// the month is letters and a point, and only while it is the start of a month's
// name ('Ju', 'Sept', 'July'), the rule gigStamp() reads it by. Stored copy
// from before this is left as it is: only the typing is filtered.
// A deletion is `prev` with one run of characters taken out, so Backspace, Delete
// and Cut always pass and a month stored before the rule can be cleared. It is
// NOT "shorter than prev": select-all-and-type over `Jul` reports `x`, which is
// shorter and is a replacement (QA 1amvuf5xxq2, pass 2), so it takes the filter.
const isCut = (v, prev) => {
  if (v.length >= prev.length) return false
  for (let i = 0; i <= v.length; i++) if (prev.startsWith(v.slice(0, i)) && prev.endsWith(v.slice(i))) return true
  return false
}
// A day the row can keep: 1–31. A lone `0` is typeable (it heads `05`) but is no day, so the boxes settle it on leaving.
export const gigDayOk = (d) => /^\d{1,2}$/.test(String(d ?? '').trim()) && +String(d).trim() >= 1 && +String(d).trim() <= 31
const DAY_PREFIX = /^(|0|0[1-9]|[1-9]|[12]\d|3[01])$/
// Pass 3 (QA 1amvuf5xxq2): a box is also refused when the date it makes with the row's other two is
// not a day (Feb 31, Feb 29 2031, 31 Jun). `year` is the row's when it is four digits from MIN_YEAR,
// else a leap year, so Feb 29 stays typeable until a year says otherwise; a part that is not complete
// yet (a partial month or year, an empty day) decides nothing.
const fitsRow = (month, day, year) => {
  const m = gigMonthIdx(month)
  const d = /^\d{1,2}$/.test(String(day ?? '').trim()) ? +String(day).trim() : 0
  if (m < 0 || !d) return true
  const y = /^\d{4}$/.test(String(year ?? '').trim()) && +String(year).trim() >= MIN_YEAR ? +String(year).trim() : 2024
  return d <= monthSpan(y, m).length
}
export function gigPart(col, raw, prev = '', row = null) {
  const v = String(raw ?? ''), was = String(prev ?? '')
  if (col !== 'month' && col !== 'day' && col !== 'year') return v
  if (isCut(v, was)) return v
  const r = row ?? {}
  // A letter typed over a selection strips to nothing: refuse it rather than empty the box.
  if (col === 'day') {
    const d = v.replace(/\D/g, '').slice(0, 2)
    return d && DAY_PREFIX.test(d) && fitsRow(r.month, d, r.year) ? d : was
  }
  if (col === 'year') {
    const y = v.replace(/\D/g, '').slice(0, 4)
    if (!y) return was
    // Only a whole year is decidable: `201` is the head of 2010–2019, and reverts on leaving the box.
    if (y.length === 4 && (+y < MIN_YEAR || !fitsRow(r.month, r.day, y))) return was
    return y
  }
  const key = v.trim().replace(/\./g, '').toLowerCase()
  if (!key) return v.trim() ? was : ''
  if (!/^[a-z]+$/.test(key)) return was
  if (!MONTHS.some((n) => n.toLowerCase().startsWith(key))) return was
  return fitsRow(v, r.day, r.year) ? v : was
}

// A gig's weekday, for layout 3's date disc (JP-069, user call, 2026-09-29):
// CAL_DAYS' short name, or '' where gigStamp() names no day.
export function gigWeekday(year, month, day) {
  const t = gigStamp(year, month, day)
  return t == null ? '' : CAL_DAYS[new Date(t).getUTCDay()]
}

// A gig's status against today, for layout 3's row pill (JP-106, user call,
// 2026-10-06): 'upcoming' or 'past', and '' with no today (the canvas, which
// is a picture with no date: the calendar's `dead` rule) or no date gigStamp()
// accepts. A gig dated today is upcoming: the night has not happened yet.
// `today` is parsed ({ y, m, d }, parseDate()'s shape), compared by Date.UTC.
export function gigStatus(year, month, day, today) {
  const t = gigStamp(year, month, day)
  if (t == null || !today) return ''
  return t >= Date.UTC(today.y, today.m, today.d) ? 'upcoming' : 'past'
}

export function monthLabel(y, m) {
  return `${MONTHS[m]} ${y}`
}

// The line along the foot of the scheduler panel, composed rather than stored:
// it has to follow the day the visitor picks, and the retired CAL_ENQUIRY could
// only ever name one. `enquiryLine(2025, 5, 12, '9:00pm')` reproduces that
// constant exactly, which is what keeps the seeded canvas on the frame.
//
// An emptied time drops its clause rather than printing a trailing " at " —
// the Soundcloud button's rule for a field the artist has not filled.
export function enquiryLine(y, m, d, time) {
  const t = String(time ?? '').trim()
  return `Enquiry for ${DAY_FULL[weekdayOf(y, m, d)]}, ${MONTHS[m]} ${d}`
    + (t ? ` at ${t}` : '')
}
