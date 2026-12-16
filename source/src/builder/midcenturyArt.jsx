// Midcentury's art (plans/midcentury/layout-1.md, call 5 A, *Settled in session 0*): the frames' flat geometry, transcribed
// once and read by every section from here, as `headlinerArt.jsx` and `backlineArt.jsx` are. Art, not photography, so it lives
// in no `photos/` file: pure SVG functions, no hook, no effect, no library. Every shape takes its colours as props (the frames'
// Midcentury Clay literals are only the defaults), so a section passes its scheme's and a scheme can recolour it.
//
// The frames hold each shape as one `Icon` frame round one vector (desktop master 208:35712), and the shapes are few:
//
//   McQuarter   the quarter disc: its right angle in one corner, the arc across from it (the logo's first mark, the header's
//               223 x 286 clay block 208:35763, the map target's rust quadrant)
//   McArch      a half disc on a rectangle, flat foot (the logo's second mark, the bio's 125 x 196 rust arch 208:35839)
//   McDome      the half disc alone, flat side down (the header's navy 222.5 x 111 208:35797, pricing's cream 92 x 46
//               208:36340, the calendar's rust 280 x 140 208:36549, the form's 60 x 30 208:36607)
//   McCircle    a disc (the logo's third mark, the header's 142 rust 208:35793, the media's 72 clay 208:35946, pricing's 92
//               clay 208:36305, the calendar's 207 clay 208:36545)
//   McTriangle  pricing's 92 navy triangle (208:36379), apex up
//   McDiamonds  two rhombi (w x 0.565 w) one over the other, the lower 0.6 of a rhombus down: the bio's (208:35843, clay over
//               navy, normal blend) and the repertoire's (208:36051, clay then rust under `multiply`: the overlap is a BLEND,
//               not a third shape, so `blend` names it)
//   McDots      a cols x rows grid of discs (the header's 4 x 4 rust, pitch 33.375, disc 11.215, 208:35773; the calendar's
//               4 x 4 navy, pitch 42, disc 14.112, 208:36552)
//   McTarget    the map's `Shapes` (208:36183, 607 x 506): four navy rings about a centre (the 2nd and 4th dashed), a rust quarter in the top-right
//               quadrant of the largest, a hairline crosshair the group's full width and height, a navy centre square
//   McStripe    the testimonials' four-colour band (208:36676, 1440 x 14: navy 480, clay 240, rust 600, pale blue 120)
//   McMark      the logo (footer 208:36729, 120 x 40; the header's 208:35716 is the same at 0.65, 78 x 26): a clay quarter,
//               a navy arch and a rust circle
//   McArrow     the 14 x 10 line arrow (stroke 1.5) of every Book now, link, pager and transport button (208:35738)
//   McPlay      the media rows' 10 x 12 triangle (208:35875)
//
// Where each stands, its size at each width and which scheme colour it takes are the section's numbers, read in its session.
//
// Layout 2 (plans/midcentury/layout-2.md, session 0; desktop master 208:22858) adds, at the foot of this file:
//
//   McTrio      the three shapes beside an eyebrow (208:23360 pricing, 208:23029 media, 208:23521 map, 208:23678 form, 208:23755
//               testimonials): a quarter, an arch and a disc of ONE height in a 52.75 x 16 box. Not `McMark`, whose arch and disc
//               step down (40 / 38 / 32). The quarter is clay and the disc rust on every ground; the arch is navy on cream and
//               brown on navy, the caller's. 768 draws it 14.4 tall and 390 12.8, the same proportions.
//   McStars     the `★★★★★` runs (Inter in the frame, which Google's subsets do not hold): `n` five-point stars on a 1.165em
//               advance, sized in em of the caller's font size (208:23372 at 18, 208:23724 at 15)
//   McTick      the video byline's `✔︎` (208:23140, Inter 12 between Space Mono runs)
//   McBolt      pricing's `⚡︎` (208:23380): the frame's render is the system's COLOUR EMOJI, an import leak, so this is a flat bolt
//   McArrowNE   the `↗︎` after a venue (208:23578, Inter Bold 24) and after `Expand view` (208:23655, Inter Regular 12): `bold`
//   McPlus, McMinus   the map's zoom discs' `+` and `–` (208:23648, 208:23650, Inter 12 on a 34 disc)
//
// The frame's corner mark (the video's 208:23111 … 23113, 88.5 x 30; the repertoire's at 768 and 390) IS `McMark`, at 0.75. The hero's
// arch (208:22911) is CSS: a box with `border-radius: 999px 999px 0 0`, a 6 px navy keyline on three sides, on a clay block. The play
// disc is `McPlay` on a `border-radius: 999px` box, the calendar's `→` `McArrow`. STAR and TRIO were checked against their nodes' 8x
// exports; the tick, the bolt, the arrow and the zoom marks are drawn to the glyphs and are re-checked by the section that first uses each.

const NAVY = '#1E3348'
const RUST = '#D2541E'
const CLAY = '#DDA28C'
const BLUE = '#A7BFCB'

const box = (w, h, style, rest) => ({ width: w, height: h, viewBox: `0 0 ${w} ${h}`, style: { display: 'block', ...style }, 'aria-hidden': true, ...rest })

/** A quarter disc of radius `size`: `corner` is where its right angle sits ('tl' | 'tr' | 'bl' | 'br'); the arc faces the
 *  opposite corner. The logo's and the header's are 'tl'; the map target's rust quadrant is 'bl' (its centre is the target's). */
export function McQuarter({ size = 40, fill = CLAY, corner = 'tl', style, ...rest }) {
  const s = size
  const d = {
    tl: `M0 0H${s}A${s} ${s} 0 0 1 0 ${s}Z`,
    tr: `M${s} 0V${s}A${s} ${s} 0 0 1 0 0Z`,
    bl: `M0 ${s}V0A${s} ${s} 0 0 1 ${s} ${s}Z`,
    br: `M${s} ${s}H0A${s} ${s} 0 0 1 ${s} 0Z`,
  }[corner]
  return <svg {...box(s, s, style, rest)}><path d={d} fill={fill} /></svg>
}

/** A half disc of diameter `w` on a rectangle, `h` tall in all, flat foot (the logo's 36 x 38, the bio's 124.6 x 124.6). */
export function McArch({ w = 36, h = 38, fill = NAVY, style, ...rest }) {
  const r = w / 2
  return <svg {...box(w, h, style, rest)}><path d={`M0 ${h}V${r}A${r} ${r} 0 0 1 ${w} ${r}V${h}Z`} fill={fill} /></svg>
}

/** A half disc of diameter `w`, `w / 2` tall, its flat side down ('up', the frames' every one) or up ('down'). */
export function McDome({ w = 92, fill = NAVY, dir = 'up', style, ...rest }) {
  const r = w / 2
  const d = dir === 'up' ? `M0 ${r}A${r} ${r} 0 0 1 ${w} ${r}Z` : `M0 0A${r} ${r} 0 0 0 ${w} 0Z`
  return <svg {...box(w, r, style, rest)}><path d={d} fill={fill} /></svg>
}

/** A disc of diameter `size`. */
export function McCircle({ size = 32, fill = RUST, style, ...rest }) {
  const r = size / 2
  return <svg {...box(size, size, style, rest)}><circle cx={r} cy={r} r={r} fill={fill} /></svg>
}

/** An isosceles triangle `w` wide and `h` tall, apex up (pricing's 92 x 92). */
export function McTriangle({ w = 92, h = 92, fill = NAVY, style, ...rest }) {
  return <svg {...box(w, h, style, rest)}><path d={`M0 ${h}L${w / 2} 0L${w} ${h}Z`} fill={fill} /></svg>
}

/** Two rhombi `w` wide and `0.5652 w` tall (139.2 x 78.68, 106.17 x 60.01: the same proportion), the lower one `drop` of a
 *  rhombus's height down (0.4615 for both frames': 36.3 / 78.68, 27.69 / 60.01), in a box `w` wide. `blend` is the lower
 *  one's `mix-blend-mode` (the repertoire's `multiply`; the bio's `normal`). */
export function McDiamonds({ w = 106.17, top = CLAY, bottom = RUST, blend = 'normal', drop = 0.4615, style, ...rest }) {
  const h = w * 0.5652
  const H = h * (1 + drop)
  const rhomb = (y) => `M${w / 2} ${y}L${w} ${y + h / 2}L${w / 2} ${y + h}L0 ${y + h / 2}Z`
  return (
    <svg {...box(w, H, style, rest)}>
      <path d={rhomb(0)} fill={top} />
      <path d={rhomb(h * drop)} fill={bottom} style={blend === 'normal' ? undefined : { mixBlendMode: blend }} />
    </svg>
  )
}

/** A `cols` x `rows` grid of discs of diameter `d` at a `pitch`, in a box exactly the grid's (no margin). */
export function McDots({ cols = 4, rows = 4, pitch = 33.375, d = 11.215, fill = RUST, style, ...rest }) {
  const w = (cols - 1) * pitch + d
  const h = (rows - 1) * pitch + d
  const r = d / 2
  const dots = []
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) dots.push(<circle key={`${i}.${j}`} cx={r + i * pitch} cy={r + j * pitch} r={r} />)
  return <svg {...box(w, h, style, rest)}><g fill={fill}>{dots}</g></svg>
}

/** The map's target in its own 607.02 x 505.84 box (scale it by `width`): rings of radius 60.70, 121.40, 182.10 and 242.81
 *  about the centre, stroke 2, the second and fourth dashed; the rust quarter of radius 242.81 in the top-right quadrant; the crosshair at 1; the centre
 *  square 24.28. `ring` / `quarter` / `square` are the colours. The dashes are the exported path's (section 6, 208:36183): 52 and 108 of them, each
 *  0.43 of its pitch and one centred on three o'clock, so they close on each circle (a fixed 6.07 / 8.09 left a seam at three o'clock). The frames
 *  draw the target at aspect 1.2 at all three widths, so `style` sizes it (`width: 100%`, `height: auto`) and the strokes scale with the box. */
export function McTarget({ width = 607.02, ring = NAVY, quarter = RUST, square = NAVY, ringW = 2, lineW = 1, style, ...rest }) {
  const W = 607.02
  const H = 505.84
  const cx = 303.53
  const cy = 252.92
  const R = 242.81
  const s = 24.28
  return (
    <svg width={width} height={(width * H) / W} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block', overflow: 'visible', ...style }} aria-hidden {...rest}>
      <path d={`M${cx} ${cy}V${cy - R}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z`} fill={quarter} />
      <g fill="none" stroke={ring} strokeWidth={ringW}>
        {[1, 2, 3, 4].map((k) => <circle key={k} cx={cx} cy={cy} r={(R * k) / 4} {...(k % 2 ? null : { pathLength: k === 2 ? 52 : 108, strokeDasharray: '0.43 0.57', strokeDashoffset: 0.215 })} />)}
      </g>
      <path d={`M0 ${cy}H${W}M${cx} 0V${H}`} stroke={ring} strokeWidth={lineW} fill="none" />
      <rect x={cx - s / 2} y={cy - s / 2} width={s} height={s} fill={square} />
    </svg>
  )
}

/** The four-colour band: `parts` are [colour, share] in order, the shares the frame's 480 / 240 / 600 / 120 of 1440. A div of
 *  flex cells, so it fills whatever width it is given at `height`. */
export const MC_STRIPE = [[NAVY, 480], [CLAY, 240], [RUST, 600], [BLUE, 120]]
export function McStripe({ height = 14, parts = MC_STRIPE, style, ...rest }) {
  return (
    <div aria-hidden style={{ display: 'flex', height, ...style }} {...rest}>
      {parts.map(([bg, share], i) => <div key={i} style={{ flex: `${share} 1 0`, background: bg }} />)}
    </div>
  )
}

/** The logo, `height` tall (the footer's 40; the header's 26 is the same drawing at 0.65): a quarter (0, 0, 40), an arch
 *  (44, 2, 36 x 38) and a circle (86, 6, 32) in a 120 x 40 box. */
export function McMark({ height = 40, quarter = CLAY, arch = NAVY, circle = RUST, style, ...rest }) {
  return (
    <svg width={(height * 120) / 40} height={height} viewBox="0 0 120 40" style={{ display: 'block', ...style }} aria-hidden {...rest}>
      <path d="M0 0H40A40 40 0 0 1 0 40Z" fill={quarter} />
      <path d="M44 40V20A18 18 0 0 1 80 20V40Z" fill={arch} />
      <circle cx={102} cy={22} r={16} fill={circle} />
    </svg>
  )
}

/** The footer's logo on the narrow masters (208:40593 at 768, 208:42700 at 390): the same three shapes, drawn wider and full height in the
 *  118 x 40 `Shapes` box (an elliptic quarter, a full-height arch, a 40-tall disc), as each export has it; in a 120 x 40 box, the 2 to the right
 *  the frame's `pr-[2px]`. 1440 is `McMark` itself (208:36730 is its paths exactly). */
const MC_MARK_NARROW = {
  tablet: [
    'M0 0H38.7488C38.7488 10.6087 34.6663 20.7828 27.3995 28.2843C20.1327 35.7857 10.2768 40 0 40L0 0Z',
    'M41.6548 40V18.9474C41.6548 13.9222 43.4658 9.10288 46.6894 5.54956C49.913 1.99624 54.2852 0 58.8441 0C63.403 0 67.7751 1.99624 70.9988 5.54956C74.2224 9.10288 76.0334 13.9222 76.0334 18.9474V40H41.6548Z',
    'M98.4698 40C109.256 40 118 31.0457 118 20C118 8.9543 109.256 0 98.4698 0C87.6835 0 78.9396 8.9543 78.9396 20C78.9396 31.0457 87.6835 40 98.4698 40Z',
  ],
  mobile: [
    'M0 0H39.1573C39.1573 10.6087 35.0318 20.7828 27.6884 28.2843C20.345 35.7857 10.3852 40 0 40L0 0Z',
    'M40.3384 40V18.9474C40.3384 13.9222 42.1685 9.10288 45.4261 5.54956C48.6837 1.99624 53.102 0 57.7089 0C62.3159 0 66.7341 1.99624 69.9917 5.54956C73.2493 9.10288 75.0794 13.9222 75.0794 18.9474V40H40.3384Z',
    'M98.4214 40C109.234 40 118 31.0457 118 20C118 8.9543 109.234 0 98.4214 0C87.6084 0 78.8427 8.9543 78.8427 20C78.8427 31.0457 87.6084 40 98.4214 40Z',
  ],
}
export function McMarkNarrow({ dev = 'tablet', quarter = CLAY, arch = NAVY, circle = RUST, style, ...rest }) {
  const [q, a, c] = MC_MARK_NARROW[dev]
  return (
    <svg width={120} height={40} viewBox="0 0 120 40" style={{ display: 'block', ...style }} aria-hidden {...rest}>
      <path d={q} fill={quarter} />
      <path d={a} fill={arch} />
      <path d={c} fill={circle} />
    </svg>
  )
}

/** The line arrow, in its 16 x 12 frame (the glyph 14 x 10 at (0, 1)), stroke 1.5; `dir` 'right' | 'left'. */
export function McArrow({ size = 16, stroke = 'currentColor', sw = 1.5, dir = 'right', style, ...rest }) {
  return (
    <svg width={size} height={(size * 12) / 16} viewBox="0 0 16 12" fill="none" style={{ display: 'block', transform: dir === 'left' ? 'scaleX(-1)' : undefined, ...style }} aria-hidden {...rest}>
      <path d="M0 6H14M14 6L9 1M14 6L9 11" stroke={stroke} strokeWidth={sw} />
    </svg>
  )
}

/** The play triangle, in its 12 x 14 frame (the glyph 10 x 12 at (1, 1)). */
export function McPlay({ size = 12, fill = 'currentColor', style, ...rest }) {
  return (
    <svg width={size} height={(size * 14) / 12} viewBox="0 0 12 14" style={{ display: 'block', ...style }} aria-hidden {...rest}>
      <path d="M1 1L11 7L1 13Z" fill={fill} />
    </svg>
  )
}

/* ---- Layout 2 (plans/midcentury/layout-2.md, session 0) ---- */

/** The eyebrow's three shapes, `height` tall in the frame's 52.75 x 16 box: a quarter (0, 16), an arch (18.79, 15.15 x 16) and a
 *  disc (36.75, 16). `arch` is navy on a cream band and brown on a navy one (the caller's `s.onScheme[6].bg`). */
export function McTrio({ height = 16, quarter = CLAY, arch = NAVY, circle = RUST, style, ...rest }) {
  return (
    <svg width={(height * 52.75) / 16} height={height} viewBox="0 0 52.75 16" style={{ display: 'block', flex: 'none', ...style }} aria-hidden {...rest}>
      <path d="M0 0H16A16 16 0 0 1 0 16Z" fill={quarter} />
      <path d="M18.79 16V7.575A7.575 7.575 0 0 1 33.94 7.575V16Z" fill={arch} />
      <circle cx={44.75} cy={8} r={8} fill={circle} />
    </svg>
  )
}

// A five-point star of outer radius 0.4527 (0.861 wide, 0.819 tall, the frame's glyph at 18 px) about (0, 0), its inner radius the
// pentagram's 0.382 of it.
const MC_STAR = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 0.4527 * 0.382 : 0.4527
  const a = (Math.PI / 5) * i - Math.PI / 2
  return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(4)} ${(r * Math.sin(a)).toFixed(4)}`
}).join('') + 'Z'

/** `n` stars in a row, each on a 1.165em advance and 1em tall, in em of the caller's font size (an inline svg: it sits on the
 *  text's line like the run it replaces). `on` of them take `fill`, the rest `off` (none in the frame: every run is five of five). */
export function McStars({ n = 5, on = n, fill = 'currentColor', off = 'none', style, ...rest }) {
  const adv = 1.165
  return (
    <svg width={`${n * adv}em`} height="1em" viewBox={`0 0 ${n * adv} 1`} style={{ display: 'inline-block', verticalAlign: '-0.12em', flex: 'none', ...style }} aria-hidden {...rest}>
      {Array.from({ length: n }, (_, i) => <path key={i} d={MC_STAR} transform={`translate(${(i + 0.5) * adv} 0.5)`} fill={i < on ? fill : off} />)}
    </svg>
  )
}

/** The tick, 1em square, a 0.14em stroke. */
export function McTick({ stroke = 'currentColor', style, ...rest }) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 1 1" fill="none" style={{ display: 'inline-block', verticalAlign: '-0.12em', flex: 'none', ...style }} aria-hidden {...rest}>
      <path d="M0.16 0.54L0.4 0.78L0.86 0.22" stroke={stroke} strokeWidth={0.14} />
    </svg>
  )
}

/** A flat bolt, 1em tall and 0.62em wide. */
export function McBolt({ fill = 'currentColor', style, ...rest }) {
  return (
    <svg width="0.62em" height="1em" viewBox="0 0 0.62 1" style={{ display: 'inline-block', verticalAlign: '-0.12em', flex: 'none', ...style }} aria-hidden {...rest}>
      <path d="M0.4 0L0.04 0.56H0.28L0.2 1L0.58 0.42H0.33Z" fill={fill} />
    </svg>
  )
}

/** The north-east arrow, 0.72em square on the text's line: a shaft from the lower left to the upper right and a two-sided head.
 *  `bold` is Inter Bold's weight (the venues'), else Regular's (`Expand view`). */
export function McArrowNE({ bold = false, stroke = 'currentColor', style, ...rest }) {
  const w = bold ? 0.13 : 0.085
  return (
    <svg width="0.72em" height="0.72em" viewBox="0 0 0.72 0.72" fill="none" style={{ display: 'inline-block', verticalAlign: '0.02em', flex: 'none', ...style }} aria-hidden {...rest}>
      <path d={`M0.08 0.64L0.62 0.1M0.2 0.1H0.62V0.52`} stroke={stroke} strokeWidth={w} />
    </svg>
  )
}

/** The zoom discs' marks, in a box `size` square: a 0.58 bar, and the same crossed. */
export function McPlus({ size = 12, stroke = 'currentColor', sw = 1.2, style, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" style={{ display: 'block', ...style }} aria-hidden {...rest}>
      <path d="M2.5 6H9.5M6 2.5V9.5" stroke={stroke} strokeWidth={sw} />
    </svg>
  )
}
export function McMinus({ size = 12, stroke = 'currentColor', sw = 1.2, style, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" style={{ display: 'block', ...style }} aria-hidden {...rest}>
      <path d="M2.5 6H9.5" stroke={stroke} strokeWidth={sw} />
    </svg>
  )
}
