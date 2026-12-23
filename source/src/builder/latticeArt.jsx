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
