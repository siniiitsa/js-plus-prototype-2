// Pins the vertical metrics of Backline's inlined display face (JP-177, QA round 4).
//
//   node scripts/tt2020-metrics.mjs            # rewrite src/backline-fonts.css
//   node scripts/tt2020-metrics.mjs --check    # print both faces' metrics, change nothing
//
// TT2020 Base ships two sets of vertical metrics that disagree: `hhea` (682 / -155 / 0), which
// macOS and iOS read, and OS/2 typo (547 / -147 / 52, with USE_TYPO_METRICS on), which Windows and
// Linux read. So a baseline stood 0.0635em higher off a Mac, 13 px on the hero's name.
//
// The frames have the same split by width: the 1440 master sets every TT2020 text node on its
// element's box, as `hhea` does, and the 768 and 390 masters 0.0635em above it, as the typo set
// does. So the face is written twice, each with ONE set of metrics in both tables:
//
//   'TT2020 Base'         682 / -155 / 0   desktop
//   'TT2020 Base Narrow'  619 / -218 / 0   768 and 390: the same content height, so no box
//                                          moves, with the glyphs 0.063em higher in it
//
// The tables are patched, not overridden by CSS `ascent-override`, because Safari ignores that.
// Outlines, advances and the name table are untouched (OFL 1.1, no Reserved Font Name).
import fs from 'node:fs'
import zlib from 'node:zlib'

const CSS = new URL('../src/backline-fonts.css', import.meta.url)
const FACES = [
  { family: 'TT2020 Base', ascender: 682, descender: -155, lineGap: 0 },
  { family: 'TT2020 Base Narrow', ascender: 619, descender: -218, lineGap: 0 },
]
// woff2's known-tag indices (the format spec, table directory).
const KNOWN = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep', 'CFF ', 'VORG', 'EBDT',
  'EBLC', 'gasp', 'hdmx', 'kern', 'LTSH', 'PCLT', 'VDMX', 'vhea', 'vmtx', 'BASE', 'GDEF', 'GPOS', 'GSUB', 'EBSC', 'JSTF', 'MATH',
  'CBDT', 'CBLC', 'COLR', 'CPAL', 'SVG ', 'sbix', 'acnt', 'avar', 'bdat', 'bloc', 'bsln', 'cvar', 'fdsc', 'feat', 'fmtx', 'fvar',
  'gvar', 'hsty', 'just', 'lcar', 'mort', 'morx', 'opbd', 'prop', 'trak', 'Zapf', 'Silf', 'Glat', 'Gloc', 'Feat', 'Sill']

// A woff2's directory and its one brotli stream, split into named views of the tables.
function open(woff2) {
  if (woff2.toString('latin1', 0, 4) !== 'wOF2') throw new Error('not a woff2')
  if (woff2.readUInt32BE(28) || woff2.readUInt32BE(40)) throw new Error('metadata or private block: not handled')
  let p = 48
  const base128 = () => {
    let r = 0
    for (let i = 0; i < 5; i++) {
      const b = woff2[p++]
      r = r * 128 + (b & 127)
      if (!(b & 128)) return r
    }
    throw new Error('bad UIntBase128')
  }
  const dir = []
  for (let i = woff2.readUInt16BE(12); i > 0; i--) {
    const flags = woff2[p++]
    let tag = KNOWN[flags & 63]
    if ((flags & 63) === 63) { tag = woff2.toString('latin1', p, p + 4); p += 4 }
    const version = flags >> 6
    let length = base128()
    const transformed = tag === 'glyf' || tag === 'loca' ? version !== 3 : tag === 'hmtx' && version === 1
    if (transformed) length = base128()
    dir.push({ tag, length })
  }
  const data = zlib.brotliDecompressSync(woff2.subarray(p, p + woff2.readUInt32BE(20)))
  const tables = {}
  let o = 0
  for (const { tag, length } of dir) { tables[tag] = data.subarray(o, o + length); o += length }
  return { head: woff2.subarray(0, p), data, tables }
}

function metrics(woff2) {
  const { tables: { hhea, 'OS/2': os2 } } = open(woff2)
  return {
    hhea: [hhea.readInt16BE(4), hhea.readInt16BE(6), hhea.readInt16BE(8)],
    typo: [os2.readInt16BE(68), os2.readInt16BE(70), os2.readInt16BE(72)],
    useTypo: !!(os2.readUInt16BE(62) & 128),
  }
}

function pin(woff2, { ascender, descender, lineGap }) {
  const { head, data, tables: { hhea, 'OS/2': os2 } } = open(woff2)
  for (const [table, at] of [[hhea, 4], [os2, 68]]) {
    table.writeInt16BE(ascender, at)
    table.writeInt16BE(descender, at + 2)
    table.writeInt16BE(lineGap, at + 4)
  }
  const packed = zlib.brotliCompressSync(data, {
    params: { [zlib.constants.BROTLI_PARAM_MODE]: zlib.constants.BROTLI_MODE_FONT, [zlib.constants.BROTLI_PARAM_QUALITY]: 11 },
  })
  const out = Buffer.alloc(Math.ceil((head.length + packed.length) / 4) * 4)
  head.copy(out)
  packed.copy(out, head.length)
  out.writeUInt32BE(out.length, 8)
  out.writeUInt32BE(packed.length, 20)
  return out
}

const block = (family) => new RegExp(`@font-face \\{\\n  font-family: '${family}';\\n[^}]*?base64,([A-Za-z0-9+/=]+)\\)[^}]*\\}\\n`)
const css = fs.readFileSync(CSS, 'utf8')
const source = css.match(block(FACES[0].family))
if (!source) throw new Error(`no inlined '${FACES[0].family}' block in backline-fonts.css`)

if (process.argv.includes('--check')) {
  let ok = true
  for (const face of FACES) {
    const found = css.match(block(face.family))
    if (!found) { console.log(`${face.family}: missing`); ok = false; continue }
    const m = metrics(Buffer.from(found[1], 'base64'))
    const want = [face.ascender, face.descender, face.lineGap].join('/')
    const pass = m.hhea.join('/') === want && m.typo.join('/') === want
    ok &&= pass
    console.log(`${face.family}: hhea ${m.hhea.join('/')}, typo ${m.typo.join('/')}${m.useTypo ? ' (USE_TYPO_METRICS)' : ''} ${pass ? 'ok' : `WANT ${want}`}`)
  }
  process.exit(ok ? 0 : 1)
}

const woff2 = Buffer.from(source[1], 'base64')
const written = FACES.map((face) => source[0]
  .replace(`font-family: '${FACES[0].family}'`, `font-family: '${face.family}'`)
  .replace(source[1], pin(woff2, face).toString('base64')))
const rest = css.replace(block(FACES[1].family), '')
fs.writeFileSync(CSS, rest.replace(source[0], () => written.join('')))
console.log(`backline-fonts.css: ${FACES.map((f) => f.family).join(', ')} written`)
