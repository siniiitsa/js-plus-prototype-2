// Headliner's art (plans/headliner/layout-1.md, *Settled in session 0*): the frames' vector layers,
// transcribed once and read by every section from here, as `paperbackArt.jsx` and `LATTICE_ART` are.
// Art, not photography, so it lives in no `photos/` file: pure SVG functions, no effect, no library.
// The page draws five shapes only (the plan's *Headliner's visual language*): the wavy-line field,
// concentric rings, a ringed numeral, an arrow glyph and an eye. Measured here, from the desktop
// master (1:4478), the ones whose geometry is one frame's own and the same everywhere they stand:
//
//   HeadlinerWaves     the hero's orange panel (1:4512): 70 vertical six-point polylines, one set for the three widths
//                      (below); HeadlinerWaveField is the same set in the calendar's maroon panel, orange at .22
//   HeadlinerArrow     the 14 x 11 line arrow (stroke 2.4) of every Book now, link, pager and transport
//                      button: nine sections draw it, left and right
//   HeadlinerBlockArrow  the filled block arrow, 150 x 105 (hero 1:4607) and the same shape scaled
//                      (gallery 54 x 37.8, 1:4779; calendar 132 x 92.4, 1:5376, drawn pointing left)
//   HeadlinerEye       the eye (gallery 96 x 51, 1:4802; calendar 120 x 64, 1:5370): the same drawing at
//                      1.2545 x, a lens, a pupil and a highlight arc
//   HeadlinerPlay      the media rows' 10 x 12 triangle
//
//   HeadlinerRings     the map card's concentric rings (section 6, 1:4970 · 1:15741 · 1:16791): four rings and a dot
//                      about the picture box's centre, every size a fraction of the box's *width* (below)
//
// NOT here, because the numbers belong to the section that draws them and are read there: the ringed
// numeral (section 1, the header's `26`, and the calendar's `KM` disc, section 8). Each section's session
// adds its piece to this file.
//
// Layout 2 (plans/headliner/layout-2.md, session 0; desktop master 208:11468) redraws four of the shapes above to the same geometry, checked on its
// exports, so it reads them as they stand: `HeadlinerBlockArrow` (110 wide in the hero, 126 pricing, 120 the form, 24 before an eyebrow; each stands
// centred in a box 5/6 of its width tall), `HeadlinerEye` (sand `#EEE3D1`, its glint cream, 110 wide in the footer and 68 in the media), `HeadlinerPlay`
// and `HeadlinerArrow`. At the foot of this file it adds:
//
//   HeadlinerGlyph   the signs the frames type that the served Anton and Inter Tight files do not hold: `● ✕ ↻ → ⛶` beside Anton's words,
//                    `↗ ★ ⌕ →` in Inter's runs, and the byline's `✔︎` and pricing's `⚡︎`
//   HeadlinerStars   a run of `★` on the frame's advance (pricing, the form's card, the testimonials)
//   HeadlinerPageArrow  the repertoire pager's long `←` and `→` (208:11798)

// The wavy-line field. The frames hold it as 70 lines in 768-wide coordinates (the tablet frame, 1:15285):
// each is six points at y 0, 180, 330, 480, 640 and 820, drawn in #760000 at 32 % opacity. The desktop frame
// is the same set stretched in x to 1440 (x 1.875: 1:4512's lines sit at 0, 21, 41 … 1419 where the tablet's
// sit at 0, 11.2, 21.9 …) and the mobile frame the same set squeezed to 390 (x 0.5078, measured at 0.06 max
// error over the 420 points), so there is one dataset and three scales. Stroke 1 / 0.73 / 0.52 is the frames' own.
const WAVE_Y = [0, 180, 330, 480, 640, 820]
const WAVE_X768 = '0,4.3,0,0,-2.1,3.2;11.2,15.5,10.7,11.2,9.1,14.4;21.9,26.1,21.3,22.4,19.7,25.1;33.1,37.3,32,33.6,30.9,36.3;43.7,48,42.7,45.3,41.6,46.9;54.9,59.2,53.3,56.5,52.8,58.1;65.6,69.9,64,67.7,63.5,68.8;76.8,81.1,74.7,78.9,74.7,80;88,92.3,85.3,90.1,85.9,91.2;98.7,102.9,96,101.3,96.5,101.9;109.9,114.1,106.7,112.5,107.7,113.1;120.5,124.8,117.3,124.3,118.4,123.7;131.7,136,128,135.5,129.6,134.9;142.4,146.7,138.7,146.7,140.3,145.6;153.6,157.9,149.3,157.9,151.5,156.8;164.8,169.1,160,169.1,162.7,168;175.5,179.7,170.7,180.3,173.3,178.7;186.7,190.9,181.3,191.5,184.5,189.9;197.3,201.6,192,203.2,195.2,200.5;208.5,212.8,202.7,214.4,206.4,211.7;219.2,223.5,213.3,225.6,217.1,222.4;230.4,234.7,224,236.8,228.3,233.6;241.6,245.9,234.7,248,239.5,244.8;252.3,256.5,245.3,259.2,250.1,255.5;263.5,267.7,256,270.4,261.3,266.7;274.1,278.4,266.7,282.1,272,277.3;285.3,289.6,277.3,293.3,283.2,288.5;296,300.3,288,304.5,293.9,299.2;307.2,311.5,298.7,315.7,305.1,310.4;318.4,322.7,309.3,326.9,316.3,321.6;329.1,333.3,320,338.1,326.9,332.3;340.3,344.5,330.7,349.3,338.1,343.5;350.9,355.2,341.3,361.1,348.8,354.1;362.1,366.4,352,372.3,360,365.3;372.8,377.1,362.7,383.5,370.7,376;384,388.3,373.3,394.7,381.9,387.2;395.2,399.5,384,405.9,393.1,398.4;405.9,410.1,394.7,417.1,403.7,409.1;417.1,421.3,405.3,428.3,414.9,420.3;427.7,432,416.5,439.5,425.6,430.9;438.9,443.2,427.7,450.1,436.8,442.1;449.6,453.9,438.9,460.8,447.5,452.8;460.8,465.1,450.1,471.5,458.7,464;472,476.3,461.3,482.1,469.9,475.2;482.7,486.9,472.5,492.8,480.5,485.9;493.9,498.1,483.7,503.5,491.7,497.1;504.5,508.8,495.5,514.1,502.4,507.7;515.7,520,506.7,524.8,513.6,518.9;526.4,530.7,517.9,535.5,524.3,529.6;537.6,541.9,529.1,546.1,535.5,540.8;548.8,553.1,540.3,556.8,546.7,552;559.5,563.7,551.5,567.5,557.3,562.7;570.7,574.9,562.7,578.1,568.5,573.9;581.3,585.6,574.4,588.8,579.2,584.5;592.5,596.8,585.6,599.5,590.4,595.7;603.2,607.5,596.8,610.1,601.1,606.4;614.4,618.7,608,620.8,612.3,617.6;625.6,629.9,619.2,631.5,623.5,628.8;636.3,640.5,630.4,642.1,634.1,639.5;647.5,651.7,641.6,652.8,645.3,650.7;658.1,662.4,653.3,663.5,656,661.3;669.3,673.6,664.5,674.1,667.2,672.5;680,684.3,675.7,684.8,677.9,683.2;691.2,695.5,686.9,695.5,689.1,694.4;702.4,706.7,698.1,706.1,700.3,705.6;713.1,717.3,709.3,716.8,710.9,716.3;724.3,728.5,720.5,727.5,722.1,727.5;734.9,739.2,732.3,738.1,732.8,738.1;746.1,750.4,743.5,748.8,744,749.3;756.8,761.1,754.7,759.5,754.7,760'
const WAVE_SET = { desktop: { w: 1440, k: 1440 / 768, sw: 1 }, tablet: { w: 768, k: 1, sw: 0.73 }, mobile: { w: 390, k: 390 / 768, sw: 0.52 } }
const WAVE_PATHS = Object.fromEntries(Object.entries(WAVE_SET).map(([dev, { k }]) => [dev,
  WAVE_X768.split(';').map((row) => 'M' + row.split(',').map((x, i) => `${+(x * k).toFixed(1)} ${WAVE_Y[i]}`).join('L')).join('')]))

/** The field at `dev` ('desktop' | 'tablet' | 'mobile'), in the hero's 820-tall stage: x is the frame's own at
 *  every width (the panel's wedge clips it), `ink` the line colour (the frames' #760000), `opacity` .32. */
export function HeadlinerWaves({ dev = 'desktop', ink = '#760000', opacity = 0.32, style, ...rest }) {
  const { w, sw } = WAVE_SET[dev]
  return (
    <svg viewBox={`0 0 ${w} 820`} width="100%" height="100%" preserveAspectRatio="none" fill="none" aria-hidden="true"
      style={{ display: 'block', ...style }} {...rest}>
      <path d={WAVE_PATHS[dev]} stroke={ink} strokeWidth={sw} opacity={opacity} />
    </svg>
  )
}

/** The calendar panel's field (1:5294 · 1:16074 · 1:17115): **the same 70 lines**, x a fraction of the panel's width and y
 *  at the same fractions of its height (`WAVE_Y / 820`), checked over all 420 points at the three widths (0.03 px at most), drawn
 *  orange at .22 on the maroon in a panel of `w` x `h` frame px (671.047 x 587.516, 357.891 x 466.25, 342 x 391.594) with the
 *  frames' own stroke (.577827 / .375921 / .336777). The svg stretches to whatever box it gets, so a panel a longer head makes
 *  taller stretches the lines and never crops them. */
const WAVE_ROWS = WAVE_X768.split(';').map((row) => row.split(',').map(Number))
const fieldPath = (w, h) => WAVE_ROWS.map((row) => 'M' + row.map((x, i) => `${+((x / 768) * w).toFixed(2)} ${+((WAVE_Y[i] / 820) * h).toFixed(2)}`).join('L')).join('')
export function HeadlinerWaveField({ w, h, sw, ink = '#F85E34', opacity = 0.22, style, ...rest }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="none" fill="none" aria-hidden="true"
      style={{ display: 'block', ...style }} {...rest}>
      <path d={fieldPath(w, h)} stroke={ink} strokeWidth={sw} opacity={opacity} />
    </svg>
  )
}

/** The line arrow, 14 x 11 in the frames (stroke 2.4). `dir` 'right' (default) or 'left'. */
export function HeadlinerArrow({ dir = 'right', size = 14, stroke = 'currentColor', sw = 2.4, style, ...rest }) {
  return (
    <svg viewBox="0 0 14 11" width={size} height={size * 11 / 14} fill="none" aria-hidden="true"
      style={{ display: 'block', overflow: 'visible', ...style }} {...rest}>
      <path d={dir === 'left' ? 'M14 5.5H1M6 0L0 5.5L6 11' : 'M0 5.5H13M8 0L14 5.5L8 11'}
        stroke={stroke} strokeWidth={sw} />
    </svg>
  )
}

/** The block arrow, 150 x 105 at 1 (the hero's), filled; `dir` 'right' or 'left' (the calendar's). */
export function HeadlinerBlockArrow({ dir = 'right', width = 150, fill = '#020202', style, ...rest }) {
  return (
    <svg viewBox="0 0 150 105" width={width} height={width * 105 / 150} fill="none" aria-hidden="true"
      style={{ display: 'block', overflow: 'visible', transform: dir === 'left' ? 'scaleX(-1)' : undefined, ...style }} {...rest}>
      <path d="M0 37.5H87.5V0L150 52.5L87.5 105V67.5H0V37.5Z" fill={fill} />
    </svg>
  )
}

/** The eye: a lens (stroke 4.4625), a pupil and a highlight arc (stroke 2.55), drawn in an 88 x 28.7 box
 *  at 1 (gallery 96 x 51 frame: the glyph at x 4, y 11.2). `ink` the lens and pupil, `glint` the arc. */
// `round`: the lens's two corners joined round and the glint's ends capped round, as Headliner layout 2's footer eye is drawn (208:12374 · 208:12376).
export function HeadlinerEye({ width = 88, ink = '#3B758B', glint = '#F8F2E7', round = false, style, ...rest }) {
  return (
    <svg viewBox="-2.23 -2.23 92.46 33.16" width={width * 92.46 / 88} height={width * 33.16 / 88} fill="none" aria-hidden="true"
      style={{ display: 'block', overflow: 'visible', ...style }} {...rest}>
      <path d="M0 14.34C15.3 -4.78 72.67 -4.78 87.97 14.34C72.67 33.47 15.3 33.47 0 14.34Z" stroke={ink} strokeWidth="4.4625" {...(round && { strokeLinejoin: 'round' })} />
      <circle cx="44.04" cy="14.34" r="10.84" fill={ink} />
      <path d="M44.05 7.9C40.65 12.15 40.65 16.4 44.05 20.65" stroke={glint} strokeWidth="2.55" {...(round && { strokeLinecap: 'round' })} />
    </svg>
  )
}

/** The media rows' play triangle, 10 x 12 in a 12 x 14 button seat. */
export function HeadlinerPlay({ size = 10, fill = '#020202', style, ...rest }) {
  return (
    <svg viewBox="0 0 10 12" width={size} height={size * 1.2} fill="none" aria-hidden="true"
      style={{ display: 'block', ...style }} {...rest}>
      <path d="M0 0L10 6L0 12V0Z" fill={fill} />
    </svg>
  )
}

/** The map card's rings, read off the three frames' vector exports (607.047 x 505.844 at 1440, 667.766 x 556.469 at 768,
 *  294 x 360 at 390). Every size is a fraction of the box's *width* `w` at all three: four rings of diameter .2, .4, .6 and
 *  .8 w about the centre, the .2 and .6 rings solid (stroke .005 w and .0025 w), the .4 and .8 rings dashed (52 and 108
 *  dashes, each .43 of its pitch, one centred on three o'clock, stroke .0025 w), and an orange dot of radius .02667 w. The
 *  box is `w` x `h` as the frame draws it; the svg fits it into whatever box it is given (a shorter one scales the rings
 *  down, a taller one leaves them centred), so a card the list stretches never crops them. */
export function HeadlinerRings({ w = 607.047, h = 505.844, ink = '#EEE3D1', dot = '#F85E34', style, ...rest }) {
  const cx = w / 2
  const cy = h / 2
  const dashed = (k, n) => {
    const r = (k * w) / 2
    const pitch = (2 * Math.PI * r) / n
    const dash = pitch * 0.43
    return { r, strokeDasharray: `${dash.toFixed(3)} ${(pitch - dash).toFixed(3)}`, strokeDashoffset: +(dash / 2).toFixed(3) }
  }
  const a = dashed(0.4, 52)
  const b = dashed(0.8, 108)
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true"
      style={{ display: 'block', ...style }} {...rest}>
      <circle cx={cx} cy={cy} r={0.1 * w} stroke={ink} strokeWidth={0.005 * w} />
      <circle cx={cx} cy={cy} r={a.r} stroke={ink} strokeWidth={0.0025 * w} strokeDasharray={a.strokeDasharray} strokeDashoffset={a.strokeDashoffset} />
      <circle cx={cx} cy={cy} r={0.3 * w} stroke={ink} strokeWidth={0.0025 * w} />
      <circle cx={cx} cy={cy} r={b.r} stroke={ink} strokeWidth={0.0025 * w} strokeDasharray={b.strokeDasharray} strokeDashoffset={b.strokeDashoffset} />
      <circle cx={cx} cy={cy} r={0.02667 * w} fill={dot} />
    </svg>
  )
}

/* ---- Layout 2 (plans/headliner/layout-2.md, session 0) ---- */

// The signs neither served file holds (Google's latin subsets of Anton and Inter Tight; both hold `· – … “ ”`, and Anton `— › ↓ ® ©`, Inter `+`),
// each the outline of the frame's own text node in em of its font size: `w` x `h` the ink's box, `drop` how far it hangs under the baseline
// where the frame sets it beside words (the others stand alone in their box, and the section seats them). `ne` 208:11493, `star`
// 208:11965, `search` 208:11814, `reload` 208:11970, `dot` 208:12035, `close` 208:11936, `full` 208:11720; `arrow` is the system face's arrow
// beside the features and promises (208:12000, turned back by the plan card's degree) and `thin` Inter's own, the calendar's (208:12061).
const HL_GLYPHS = {
  ne: { w: 0.5439, h: 0.5449, d: 'M0.0557 0.5449L0 0.4893L0.4121 0.0771L0.0938 0.0771L0.0947 0L0.5439 0L0.5439 0.4502L0.4668 0.4502L0.4668 0.1328L0.0557 0.5449Z' },
  star: { w: 0.8633, h: 0.8252, d: 'M0.4316 0.6318L0.1631 0.8252L0.2695 0.5098L0 0.3154L0.3301 0.3154L0.4316 0L0.5342 0.3154L0.8633 0.3154L0.5947 0.5098L0.7002 0.8252L0.4316 0.6318Z' },
  arrow: { w: 0.6426, h: 0.3281, d: 'M0.3975 0.3281L0.4443 0.2441L0 0.2441L0 0.0889L0.4468 0.0889L0.3975 0L0.5483 0L0.6426 0.1641L0.5483 0.3281L0.3975 0.3281Z' },
  thin: { w: 0.7305, h: 0.6367, d: 'M0.4131 0.6367L0.3584 0.583L0.583 0.3574L0 0.3574L0 0.2793L0.583 0.2793L0.3584 0.0547L0.4131 0L0.7305 0.3184L0.4131 0.6367Z' },
  search: { w: 0.532, h: 0.543, d: 'M0.039 0.543L0 0.501L0.122 0.381C0.104 0.359 0.0903 0.3357 0.081 0.311C0.0723 0.2863 0.068 0.26 0.068 0.232C0.068 0.1893 0.0783 0.1507 0.099 0.116C0.1203 0.0807 0.1487 0.0527 0.184 0.032C0.2193 0.0107 0.258 0 0.3 0C0.3427 0 0.3813 0.0107 0.416 0.032C0.4513 0.0527 0.4793 0.0807 0.5 0.116C0.5213 0.1507 0.532 0.1893 0.532 0.232C0.532 0.274 0.5213 0.3127 0.5 0.348C0.4793 0.3833 0.4513 0.4117 0.416 0.433C0.3813 0.4537 0.3427 0.464 0.3 0.464C0.2747 0.464 0.2507 0.4603 0.228 0.453C0.2053 0.4457 0.184 0.4347 0.164 0.42L0.039 0.543ZM0.3 0.401C0.3307 0.401 0.3587 0.3937 0.384 0.379C0.41 0.3637 0.4307 0.3433 0.446 0.318C0.4613 0.292 0.469 0.2633 0.469 0.232C0.469 0.2007 0.4613 0.1723 0.446 0.147C0.4307 0.121 0.4103 0.1007 0.385 0.086C0.3597 0.0707 0.3313 0.063 0.3 0.063C0.2687 0.063 0.24 0.0707 0.214 0.086C0.1887 0.1007 0.1683 0.121 0.153 0.147C0.1383 0.1723 0.131 0.2007 0.131 0.232C0.131 0.2633 0.1383 0.292 0.153 0.318C0.1683 0.3433 0.1887 0.3637 0.214 0.379C0.24 0.3937 0.2687 0.401 0.3 0.401Z' },
  reload: { w: 0.917, h: 0.86, drop: 0.152, d: 'M0.729 0.075C0.823 0.135 0.917 0.263 0.917 0.43C0.917 0.668 0.725 0.86 0.487 0.86C0.249 0.86 0.057 0.668 0.057 0.43C0.057 0.31 0.105 0.201 0.184 0.125C0.137 0.126 0.075 0.117 0 0.096L0.037 0.051C0.145 0.051 0.238 0.033 0.316 0L0.338 0.018C0.318 0.101 0.317 0.196 0.336 0.302L0.299 0.346C0.265 0.276 0.245 0.217 0.238 0.17C0.182 0.225 0.128 0.313 0.128 0.43C0.128 0.629 0.288 0.789 0.487 0.789C0.685 0.789 0.846 0.629 0.846 0.43C0.846 0.255 0.723 0.154 0.689 0.133L0.729 0.075Z' },
  close: { w: 0.762, h: 0.768, drop: 0.076, d: 'M0.054 0.768L0 0.714L0.328 0.384L0 0.054L0.054 0L0.382 0.33L0.708 0L0.762 0.054L0.434 0.384L0.762 0.714L0.708 0.768L0.382 0.44L0.054 0.768Z' },
  full: { w: 0.754, h: 0.76, drop: 0, d: 'M0.69 0.268L0.69 0.121C0.69 0.1057 0.6887 0.094 0.686 0.086C0.6833 0.078 0.6783 0.0723 0.671 0.069C0.6637 0.0657 0.653 0.064 0.639 0.064L0.49 0.064L0.49 0L0.638 0C0.668 0 0.6913 0.003 0.708 0.009C0.7247 0.015 0.7363 0.0263 0.743 0.043C0.7503 0.059 0.754 0.0827 0.754 0.114L0.754 0.268L0.69 0.268ZM0.116 0.76C0.0867 0.76 0.0633 0.757 0.046 0.751C0.0293 0.745 0.0173 0.734 0.01 0.718C0.0033 0.7013 0 0.6773 0 0.646L0 0.492L0.064 0.492L0.064 0.639C0.064 0.6537 0.0653 0.6653 0.068 0.674C0.0707 0.682 0.0757 0.6877 0.083 0.691C0.091 0.6943 0.1017 0.696 0.115 0.696L0.264 0.696L0.264 0.76L0.116 0.76ZM0.49 0.76L0.49 0.696L0.639 0.696C0.653 0.696 0.6637 0.6943 0.671 0.691C0.6783 0.6877 0.6833 0.682 0.686 0.674C0.6887 0.6653 0.69 0.6537 0.69 0.639L0.69 0.492L0.754 0.492L0.754 0.646C0.754 0.6773 0.7503 0.7013 0.743 0.718C0.7363 0.734 0.7243 0.745 0.707 0.751C0.6903 0.757 0.6673 0.76 0.638 0.76L0.49 0.76ZM0 0.268L0 0.114C0 0.0827 0.0033 0.059 0.01 0.043C0.0173 0.0263 0.0293 0.015 0.046 0.009C0.0633 0.003 0.0867 0 0.116 0L0.264 0L0.264 0.064L0.115 0.064C0.1017 0.064 0.091 0.0657 0.083 0.069C0.0757 0.0723 0.0707 0.078 0.068 0.086C0.0653 0.094 0.064 0.1057 0.064 0.121L0.064 0.268L0 0.268Z' },
  dot: { w: 0.792, h: 0.792, drop: 0.034, d: 'M0 0.396A0.396 0.396 0 1 1 0.792 0.396A0.396 0.396 0 1 1 0 0.396Z' },
  // The two the frames' own export cannot give: `✔︎` and `⚡︎` fall to the colour-emoji font there (an import leak: the tick reads near black on the
  // maroon where its run is sand), so both are drawn flat, in the run's ink.
  tick: { w: 0.7, h: 0.58, d: 'M0.07 0.23L0 0.31L0.26 0.58L0.7 0.07L0.61 0L0.25 0.42Z' },
  bolt: { w: 0.58, h: 1, drop: 0.12, d: 'M0.36 0L0 0.56H0.24L0.16 1L0.54 0.42H0.29Z' },
}

/** One sign, sized in em of the caller's font size, so it stands in a line of text as the glyph it replaces does. */
export function HeadlinerGlyph({ name, fill = 'currentColor', style, ...rest }) {
  const g = HL_GLYPHS[name]
  return (
    <svg viewBox={`0 0 ${g.w} ${g.h}`} width={`${g.w}em`} height={`${g.h}em`} fill="none" aria-hidden="true"
      style={{ display: 'inline-block', flex: 'none', verticalAlign: `${-(g.drop ?? 0)}em`, overflow: 'visible', ...style }} {...rest}>
      <path d={g.d} fill={fill} />
    </svg>
  )
}

/** A run of `n` stars on the frame's 1.165em advance (208:11965, 208:12290, 208:12346), in em of the caller's font size. */
export function HeadlinerStars({ n = 5, fill = 'currentColor', style, ...rest }) {
  const { w, h, d } = HL_GLYPHS.star
  const adv = 1.165
  const W = +(adv * (n - 1) + w).toFixed(4)
  return (
    <svg viewBox={`0 0 ${W} ${h}`} width={`${W}em`} height={`${h}em`} fill="none" aria-hidden="true"
      style={{ display: 'inline-block', flex: 'none', ...style }} {...rest}>
      {Array.from({ length: n }, (_, i) => <path key={i} d={d} transform={`translate(${+(i * adv).toFixed(4)} 0)`} fill={fill} />)}
    </svg>
  )
}

/** The pager's arrows, 38.06 x 12.87 in the frame, as the repertoire's seven cells draw them; `width` scales both. */
export function HeadlinerPageArrow({ dir = 'right', width = 38.06, fill = '#EEE3D1', style, ...rest }) {
  return (
    <svg viewBox="0 0 38.06 12.87" width={width} height={width * 12.87 / 38.06} fill="none" aria-hidden="true"
      style={{ display: 'block', ...style }} {...rest}>
      <path fill={fill} d={dir === 'left'
        ? 'M7.26 12.87C6.12333 11.5133 4.95 10.34 3.74 9.35C2.53 8.36 1.28333 7.55333 0 6.93V5.94C2.53 4.65667 4.95 2.67667 7.26 0H9.185C8.59833 1.24667 8.01167 2.34667 7.425 3.3C6.83833 4.21667 6.27 4.98667 5.72 5.61V7.26C6.27 7.84667 6.83833 8.61666 7.425 9.57C8.01167 10.4867 8.59833 11.5867 9.185 12.87H7.26ZM5.445 7.59V5.28H38.06V7.59H5.445Z'
        : 'M28.875 12.87C29.425 11.6967 29.9567 10.67 30.47 9.79C31.02 8.91 31.5517 8.17667 32.065 7.59H0V5.28H32.065C31.5517 4.65667 31.02 3.905 30.47 3.025C29.9567 2.145 29.425 1.13667 28.875 0H30.8C33.11 2.67667 35.53 4.65667 38.06 5.94V6.93C35.53 8.17667 33.11 10.1567 30.8 12.87H28.875Z'} />
    </svg>
  )
}
