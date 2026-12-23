// Lattice's drawn signs (plans/lattice/layout-2.md, *Settled in session 0*, 3): the glyphs its frames type that the served Azeret Mono and Archivo
// files do not hold. Pure SVG functions, no effect, no library, as `headlinerArt.jsx`. Each is sized in em of the caller's font size and
// takes its colour. A layout-2 section adds the ones it draws first. Traced off the 1440 master at 8x: the arrow 208:4383, the disc 208:4376.
const LT_GLYPHS = {
  arrow: { w: 0.606, h: 0.49, vb: '0 0 63 51', d: 'M0 21H48L25 0H37L63 25.5L37 51H25L48 30H0Z' },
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
