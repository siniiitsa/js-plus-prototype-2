// Lattice's drawn signs (plans/lattice/layout-2.md, *Settled in session 0*, 3): the glyphs its frames type that the served Azeret Mono and Archivo
// files do not hold. Pure SVG functions, no effect, no library, as `headlinerArt.jsx`. Each is sized in em of the caller's font size and
// takes its colour. A layout-2 section adds the ones it draws first. Traced off the 1440 master at 8x: the arrow 208:4383, the disc 208:4376.
const LT_GLYPHS = {
  arrow: { w: 0.606, h: 0.49, vb: '0 0 63 51', d: 'M0 21H48L25 0H37L63 25.5L37 51H25L48 30H0Z' },
  // the media's play sign (208:4477's `▶`; section 3) and the two bars a playing track shows in its seat
  play: { w: 0.773, h: 0.909, vb: '0 0 85 100', d: 'M0 0L85 50L0 100Z' },
  pause: { w: 0.7, h: 0.84, vb: '0 0 100 120', d: 'M5 0H38V120H5ZM62 0H95V120H62Z' },
  // the video's two (section 4): the byline's `✔︎`, which the frames' export sets in the emoji font, and the time bar's `⛶` (208:4597), a system face's
  tick: { w: 0.7, h: 0.58, vb: '0 0 0.7 0.58', d: 'M0.07 0.23L0 0.31L0.26 0.58L0.7 0.07L0.61 0L0.25 0.42Z' },
  full: { w: 0.754, h: 0.76, vb: '0 0 0.754 0.76', d: 'M0.69 0.268L0.69 0.121C0.69 0.1057 0.6887 0.094 0.686 0.086C0.6833 0.078 0.6783 0.0723 0.671 0.069C0.6637 0.0657 0.653 0.064 0.639 0.064L0.49 0.064L0.49 0L0.638 0C0.668 0 0.6913 0.003 0.708 0.009C0.7247 0.015 0.7363 0.0263 0.743 0.043C0.7503 0.059 0.754 0.0827 0.754 0.114L0.754 0.268L0.69 0.268ZM0.116 0.76C0.0867 0.76 0.0633 0.757 0.046 0.751C0.0293 0.745 0.0173 0.734 0.01 0.718C0.0033 0.7013 0 0.6773 0 0.646L0 0.492L0.064 0.492L0.064 0.639C0.064 0.6537 0.0653 0.6653 0.068 0.674C0.0707 0.682 0.0757 0.6877 0.083 0.691C0.091 0.6943 0.1017 0.696 0.115 0.696L0.264 0.696L0.264 0.76L0.116 0.76ZM0.49 0.76L0.49 0.696L0.639 0.696C0.653 0.696 0.6637 0.6943 0.671 0.691C0.6783 0.6877 0.6833 0.682 0.686 0.674C0.6887 0.6653 0.69 0.6537 0.69 0.639L0.69 0.492L0.754 0.492L0.754 0.646C0.754 0.6773 0.7503 0.7013 0.743 0.718C0.7363 0.734 0.7243 0.745 0.707 0.751C0.6903 0.757 0.6673 0.76 0.638 0.76L0.49 0.76ZM0 0.268L0 0.114C0 0.0827 0.0033 0.059 0.01 0.043C0.0173 0.0263 0.0293 0.015 0.046 0.009C0.0633 0.003 0.0867 0 0.116 0L0.264 0L0.264 0.064L0.115 0.064C0.1017 0.064 0.091 0.0657 0.083 0.069C0.0757 0.0723 0.0707 0.078 0.068 0.086C0.0653 0.094 0.064 0.1057 0.064 0.121L0.064 0.268L0 0.268Z' },
  // the repertoire's two (section 5): the search box's `⌕` (208:4682's, the system face's sign Headliner's and Backline's frames type) and an idle chip's `■`
  search: { w: 0.532, h: 0.543, vb: '0 0 0.532 0.543', d: 'M0.039 0.543L0 0.501L0.122 0.381C0.104 0.359 0.0903 0.3357 0.081 0.311C0.0723 0.2863 0.068 0.26 0.068 0.232C0.068 0.1893 0.0783 0.1507 0.099 0.116C0.1203 0.0807 0.1487 0.0527 0.184 0.032C0.2193 0.0107 0.258 0 0.3 0C0.3427 0 0.3813 0.0107 0.416 0.032C0.4513 0.0527 0.4793 0.0807 0.5 0.116C0.5213 0.1507 0.532 0.1893 0.532 0.232C0.532 0.274 0.5213 0.3127 0.5 0.348C0.4793 0.3833 0.4513 0.4117 0.416 0.433C0.3813 0.4537 0.3427 0.464 0.3 0.464C0.2747 0.464 0.2507 0.4603 0.228 0.453C0.2053 0.4457 0.184 0.4347 0.164 0.42L0.039 0.543ZM0.3 0.401C0.3307 0.401 0.3587 0.3937 0.384 0.379C0.41 0.3637 0.4307 0.3433 0.446 0.318C0.4613 0.292 0.469 0.2633 0.469 0.232C0.469 0.2007 0.4613 0.1723 0.446 0.147C0.4307 0.121 0.4103 0.1007 0.385 0.086C0.3597 0.0707 0.3313 0.063 0.3 0.063C0.2687 0.063 0.24 0.0707 0.214 0.086C0.1887 0.1007 0.1683 0.121 0.153 0.147C0.1383 0.1723 0.131 0.2007 0.131 0.232C0.131 0.2633 0.1383 0.292 0.153 0.318C0.1683 0.3433 0.1887 0.3637 0.214 0.379C0.24 0.3937 0.2687 0.401 0.3 0.401Z' },
  square: { w: 0.507, h: 0.507, vb: '0 0 1 1', d: 'M0 0H1V1H0Z' },
  // the gallery's `✕` (section 6), off the 1440 label's own outline (208:4825)
  close: { w: 0.762, h: 0.768, vb: '0 0 9.906 9.984', d: 'M0.702 9.984L0 9.282L4.264 4.992L0 0.702L0.702 0L4.966 4.29L9.204 0L9.906 0.702L5.642 4.992L9.906 9.282L9.204 9.984L4.966 5.72Z' },
  // the features' long thin arrow (section 7; 208:4895), turned back by the card's degree
  long: { w: 0.694, h: 0.242, vb: '0 0 0.694 0.242', d: 'M0.514 0.242C0.5227 0.222 0.5317 0.2044 0.541 0.189C0.5503 0.173 0.5597 0.1594 0.569 0.148L0 0.148L0 0.094L0.569 0.094C0.5597 0.082 0.5503 0.0684 0.541 0.053C0.5317 0.037 0.5227 0.0194 0.514 0L0.561 0C0.603 0.0487 0.6473 0.0847 0.694 0.108L0.694 0.134C0.6473 0.1567 0.603 0.1927 0.561 0.242L0.514 0.242Z' },
  // the date strips' arrow (section 8), the outline of 208:4964, which the frames type in Inter
  thin: { w: 0.7308, h: 0.6364, vb: '1.75 3.0909 10.2315 8.9091', d: 'M7.52699 12L6.76136 11.2443L9.91335 8.09233H1.75V6.99858H9.91335L6.76136 3.85653L7.52699 3.09091L11.9815 7.54545Z' },
  // the highlights' two (section 7): the turning arrow off 208:4863, and the bolt, which the frames' export sets in the emoji font (208:4868), drawn flat
  reload: { w: 0.917, h: 0.86, vb: '0 0 0.917 0.86', d: 'M0.729 0.075C0.823 0.135 0.917 0.263 0.917 0.43C0.917 0.668 0.725 0.86 0.487 0.86C0.249 0.86 0.057 0.668 0.057 0.43C0.057 0.31 0.105 0.201 0.184 0.125C0.137 0.126 0.075 0.117 0 0.096L0.037 0.051C0.145 0.051 0.238 0.033 0.316 0L0.338 0.018C0.318 0.101 0.317 0.196 0.336 0.302L0.299 0.346C0.265 0.276 0.245 0.217 0.238 0.17C0.182 0.225 0.128 0.313 0.128 0.43C0.128 0.629 0.288 0.789 0.487 0.789C0.685 0.789 0.846 0.629 0.846 0.43C0.846 0.255 0.723 0.154 0.689 0.133L0.729 0.075Z' },
  bolt: { w: 0.58, h: 1, vb: '0 0 0.58 1', d: 'M0.36 0L0 0.56H0.24L0.16 1L0.54 0.42H0.29Z' },
  // the map's `↗` (section 9; 208:5084), which the frames type in Inter Medium after a venue and in Regular after *Expand view*: one drawing, the Medium's
  ne: { w: 0.549, h: 0.5497, vb: '0 0 13.176 13.193', d: 'M1.56 13.193L0 11.625L9.452 2.156H2.208L2.225 0H13.176V10.96H11.003L11.02 3.716Z' },
  dot: { w: 0.47, h: 0.47, vb: '0 0 8 8', d: 'M4 0a4 4 0 1 0 0 8a4 4 0 1 0 0-8Z' },
}

export function LatticeGlyph({ name, fill = 'currentColor', style }) {
  const g = LT_GLYPHS[name]
  return (
    <svg viewBox={g.vb} width={`${g.w}em`} height={`${g.h}em`} fill="none" aria-hidden="true"
      style={{ display: 'inline-block', flex: 'none', overflow: 'visible', ...style }}>
      <path d={g.d} fill={fill} />
    </svg>
  )
}

// The frames' `★★★★★` (208:4856; section 7), Inter's star on its advance at 12 % tracking.
const LT_STAR = { w: 0.8636, h: 0.8253, adv: 1.1659, d: 'M0.4318 0.6314L0.1634 0.8253L0.2692 0.5099L0 0.3153H0.3295L0.4318 0L0.5341 0.3153H0.8636L0.5945 0.5099L0.7003 0.8253L0.4318 0.6314Z' }
// One star of a typed run (the testimonials' `stars`, section 11), hollow for a `☆`, on the same outline; the caller's cell gives it its advance.
export function LatticeStar({ hollow, style }) {
  return (
    <svg viewBox={`0 0 ${LT_STAR.w} ${LT_STAR.h}`} width={`${LT_STAR.w}em`} height={`${LT_STAR.h}em`} aria-hidden="true" style={{ display: 'block', flex: 'none', overflow: 'visible', ...style }}>
      <path d={LT_STAR.d} fill={hollow ? 'none' : 'currentColor'} {...(hollow && { stroke: 'currentColor', strokeWidth: 0.05, strokeLinejoin: 'round' })} />
    </svg>
  )
}
export function LatticeStars({ n = 5, fill = 'currentColor', style }) {
  const W = +(LT_STAR.adv * (n - 1) + LT_STAR.w).toFixed(4)
  return (
    <svg viewBox={`0 0 ${W} ${LT_STAR.h}`} width={`${W}em`} height={`${LT_STAR.h}em`} aria-hidden="true" style={{ display: 'block', flex: 'none', ...style }}>
      {Array.from({ length: n }, (_, i) => <path key={i} d={LT_STAR.d} fill={fill} transform={`translate(${+(i * LT_STAR.adv).toFixed(4)} 0)`} />)}
    </svg>
  )
}

// A small grid of dots (the media list's, section 3): `cols` by `rows` of them, `d` across, `dx` and `dy` apart, in the box their outer edges make. The frames
// draw it as a tiled fill whose last column the box cuts; ours draws whole dots.
export function LatticeDotGrid({ cols, rows, dx, dy, d, fill = 'currentColor', style }) {
  const r = d / 2
  const dots = Array.from({ length: cols * rows }, (_, i) => `M${+((i % cols) * dx).toFixed(2)} ${+(Math.floor(i / cols) * dy + r).toFixed(2)}a${r} ${r} 0 1 0 ${d} 0a${r} ${r} 0 1 0 ${-d} 0Z`)
  return (
    <svg viewBox={`0 0 ${+((cols - 1) * dx + d).toFixed(2)} ${+((rows - 1) * dy + d).toFixed(2)}`} aria-hidden="true" style={{ display: 'block', ...style }}>
      <path d={dots.join('')} fill={fill} />
    </svg>
  )
}
