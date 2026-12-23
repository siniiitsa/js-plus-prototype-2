// Lattice's drawn signs (plans/lattice/layout-2.md, *Settled in session 0*, 3): the glyphs its frames type that the served Azeret Mono and Archivo
// files do not hold. Pure SVG functions, no effect, no library, as `headlinerArt.jsx`. Each is sized in em of the caller's font size and
// takes its colour. A layout-2 section adds the ones it draws first. Traced off the 1440 master at 8x: the arrow 208:4383, the disc 208:4376.
const LT_GLYPHS = {
  arrow: { w: 0.606, h: 0.49, vb: '0 0 63 51', d: 'M0 21H48L25 0H37L63 25.5L37 51H25L48 30H0Z' },
  // the media's play sign (208:4477's `▶`; section 3) and the two bars a playing track shows in its seat
  play: { w: 0.773, h: 0.909, vb: '0 0 85 100', d: 'M0 0L85 50L0 100Z' },
  pause: { w: 0.7, h: 0.84, vb: '0 0 100 120', d: 'M5 0H38V120H5ZM62 0H95V120H62Z' },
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
