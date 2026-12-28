import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { RotateCcw, RotateCw, Upload, ZoomIn, ZoomOut } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { readImage, vetImages } from './imageFiles.js'
import { headerFocus, headerSeedFocus, seedFocus, setUploadFocus, UPLOAD_HOME } from './photos.js'

/* ------------------------------------------------------------------ *
 * The image editor — move, zoom, rotate and crop an upload before it is
 * placed. Builder chrome (Tailwind + shadcn), not EncoreSection.
 *
 * The edit is BAKED: Apply renders the framed region to a canvas and hands
 * back a new data-URI string, so `c.image` stays a plain string and nothing
 * downstream (Photo, seedFocus, the published tab) knows an editor exists.
 * What a baked string cost is its source, so ORIGINALS keeps it: Edit on a
 * baked photo reopens the original at its last transform instead of cropping
 * already-cropped pixels. In memory only, like every upload (no persistence).
 *
 * One slot is not cropped to its frame: the header background (`item.whole`,
 * photos.js `keepsWhole`). There the baked string is the whole picture (turned,
 * and trimmed by the zoom), and the frame only sets where each width's cover
 * crop of it sits (`wholeCrop`, `setUploadFocus`).
 *
 * Callers never mount a dialog: editImages() pushes onto a queue and the one
 * <ImageEditorHost> at the builder's root shows its head. That keeps the dialog
 * outside the mobile Edit drawer it is opened from.
 * ------------------------------------------------------------------ */

const MAX_EDGE = 1600
// A kept-whole picture is cropped again by every width, so it keeps more pixels: a tall
// phone shot capped at 1600 would be 740 wide under an 1180 desktop header.
const WHOLE_MAX_EDGE = 2400
const ORIGINALS_MAX = 40
// bakedUrl → { original, tf, R, kc }; kc is the kept region's centre, a whole-kept edit's alone; R is the frame ratio the edit was made at, so a reopen at a
// frame of another shape (the page's box changed with the layout or the device) starts over
// from the original instead of replaying a transform fitted to the old shape.
// Insertion-ordered, oldest dropped past the cap.
const ORIGINALS = new Map()

const ZOOM_MAX = 4

let queue = []
let nextId = 1
const subs = new Set()
const emit = () => subs.forEach((f) => f())
const subscribe = (f) => { subs.add(f); return () => subs.delete(f) }
const getQueue = () => queue
let closedAt = 0
const shift = () => { queue = queue.slice(1); closedAt = Date.now(); emit() }

// True while the editor is up and for a beat after it closes: closing it hands
// focus back to the page, which a drawer underneath reads as a focus outside
// itself and dismisses. The mobile sheets guard on this (EncoreBuilder).
export const editorBusy = () => queue.length > 0 || Date.now() - closedAt < 500

// items: [{ src, aspect?: [w, h] | () => [w, h], whole?, onApply(url) }] — one batch, edited in order.
// An aspect given as a function is read here, when the editor is asked for: it is the photo's
// box on the canvas right now, which the layout, the device and the template all move.
export function editImages(items) {
  if (!items.length) return
  queue = [...queue, ...items.map((it, i) => ({
    ...it, aspect: typeof it.aspect === 'function' ? it.aspect() : it.aspect, id: nextId++, pos: i + 1, total: items.length,
  }))]
  emit()
}

// onToast: where "Upload another" prints a refusal (the builder's toast).
export function ImageEditorHost({ onToast }) {
  const head = useSyncExternalStore(subscribe, getQueue)[0]
  return head ? <Editor key={head.id} item={head} onToast={onToast} /> : null
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

function startTf() {
  return { cx: 0, cy: 0, zoom: 1, quarter: 0, fine: 0 }
}

// The frame a seeded photo shows on the canvas: the cover crop of the file at
// its `FOCUS` object-position ('X% Y%'), for this frame's ratio. A cover crops one
// axis only, so the x percentage moves the frame when it is narrower than the file
// and the y when it is wider. Natural px, so it does not depend on the stage size.
function focusTf(focus, iw, ih, R) {
  const [px, py] = focus.split(/\s+/).map((v) => parseFloat(v) / 100)
  const tf = startTf()
  if (R < iw / ih) tf.cx = ((px ?? 0.5) - 0.5) * (iw - ih * R)
  else tf.cy = ((py ?? 0.5) - 0.5) * (ih - iw / R)
  return tf
}

// Everything the view and the bake share: the frame (fw × fh screen px), the
// scale s (screen px per natural px) that just covers it at this angle × zoom,
// and the crop centre c clamped so the frame never leaves the image.
function geometry(tf, iw, ih, fw, fh) {
  const th = ((tf.quarter * 90 + tf.fine) * Math.PI) / 180
  const cs = Math.abs(Math.cos(th))
  const sn = Math.abs(Math.sin(th))
  const smin = Math.max((cs * fw + sn * fh) / iw, (sn * fw + cs * fh) / ih)
  const s = smin * tf.zoom
  const mx = Math.max(0, iw / 2 - (cs * fw + sn * fh) / (2 * s))
  const my = Math.max(0, ih / 2 - (sn * fw + cs * fh) / (2 * s))
  return { th, s, cx: clamp(tf.cx, -mx, mx), cy: clamp(tf.cy, -my, my) }
}

// The frame is the field's own aspect; with none, the photo's shape at this quarter turn.
function frameRatio(aspect, tf, iw, ih) {
  if (aspect) return aspect[0] / aspect[1]
  return tf.quarter % 2 ? ih / iw : iw / ih
}

function mimeOf(src) {
  return /^data:image\/png|\.png(\?|$)/i.test(src) ? 'image/png' : 'image/jpeg'
}

const parseFocus = (focus) => focus.split(/\s+/).map((v) => parseFloat(v) / 100)

// What Apply keeps of a whole-kept picture, and where it sits. `keep` is the transform of a
// frame of the picture's own shape at the same angle and zoom, centred on what the user framed
// as far as the edges allow: at zoom 1 and no straighten that is the whole picture. `pos` is
// the object-position that puts a cover crop of it back on the user's frame. A cover crops one
// axis only, so the other axis has no room to read a position from: it takes `carry`.
function wholeCrop(tf, iw, ih, R, carry) {
  const Rn = frameRatio(null, tf, iw, ih)
  const f = geometry(tf, iw, ih, R, 1)
  const k = geometry({ ...tf, cx: f.cx, cy: f.cy }, iw, ih, Rn, 1)
  const cos = Math.cos(f.th)
  const sin = Math.sin(f.th)
  const dx = f.cx - k.cx
  const dy = f.cy - k.cy
  const place = (off, kept, framed, fallback) => {
    const room = kept - framed
    const p = room > 1 ? clamp((off + room / 2) / room, 0, 1) : fallback
    return `${+(p * 100).toFixed(2)}%`
  }
  const pos = [
    place(cos * dx - sin * dy, Rn / k.s, R / f.s, carry[0]),
    place(sin * dx + cos * dy, 1 / k.s, 1 / f.s, carry[1]),
  ].join(' ')
  return { keep: { ...tf, cx: k.cx, cy: k.cy }, pos }
}

// An earlier whole-kept edit, re-seated in a frame of another shape (the device or the layout
// changed): the transform that frames what the canvas shows there now, the cover crop of the
// kept picture at `pos`. `wholeCrop` run backwards.
function reframe(saved, iw, ih, R, pos) {
  const [px, py] = parseFocus(pos)
  const Rn = frameRatio(null, saved.tf, iw, ih)
  const k = geometry({ ...saved.tf, cx: saved.kc[0], cy: saved.kc[1] }, iw, ih, Rn, 1)
  const fs = geometry(saved.tf, iw, ih, R, 1).s
  const u = (px - 0.5) * (Rn / k.s - R / fs)
  const v = (py - 0.5) * (1 / k.s - 1 / fs)
  const cos = Math.cos(k.th)
  const sin = Math.sin(k.th)
  return { ...saved.tf, cx: k.cx + u * cos + v * sin, cy: k.cy - u * sin + v * cos }
}

function bake(img, iw, ih, tf, src, aspect, maxEdge = MAX_EDGE) {
  const R = frameRatio(aspect, tf, iw, ih)
  const g = geometry(tf, iw, ih, R, 1) // frame of height 1: only its shape matters
  // The cropped region in natural px, then capped to `maxEdge` on its long edge.
  const rw = R / g.s
  const rh = 1 / g.s
  const m = Math.min(1, maxEdge / Math.max(rw, rh))
  const ow = Math.max(1, Math.round(rw * m))
  const oh = Math.max(1, Math.round(rh * m))
  const canvas = document.createElement('canvas')
  canvas.width = ow
  canvas.height = oh
  const ctx = canvas.getContext('2d')
  const mime = mimeOf(src)
  if (mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, ow, oh) }
  ctx.imageSmoothingQuality = 'high'
  ctx.translate(ow / 2, oh / 2)
  ctx.rotate(g.th)
  ctx.scale(m, m)
  ctx.translate(-g.cx, -g.cy)
  ctx.drawImage(img, -iw / 2, -ih / 2)
  return canvas.toDataURL(mime, 0.9)
}

function Editor({ item, onToast }) {
  // The source is state because "Upload another" swaps it in place: the item's
  // onApply, aspect and queue seat stay, only the picture under the frame changes.
  const [src, setSrc] = useState(item.src)
  const [swapped, setSwapped] = useState(false)
  // Counts the swaps, so picking the very file already under the frame loads it again.
  const [picks, setPicks] = useState(0)
  const [pickErr, setPickErr] = useState(null)
  const found = swapped ? undefined : ORIGINALS.get(src)
  const original = found?.original ?? src
  // The edit was made for a frame of another shape: its transform no longer fits, and an untouched
  // Apply must bake (the stored string is cropped to the old shape), so only the original is kept.
  // A whole-kept picture is not cropped to a shape: its edit is re-seated in the new frame
  // (`reframe`) and an untouched Apply keeps it as it is.
  const reshaped = !!found && !!item.aspect && !!found.R && Math.abs(found.R / (item.aspect[0] / item.aspect[1]) - 1) > 0.01
  const stale = reshaped && !item.whole
  // An entry another slot made from the very same bytes has no kept centre to re-seat from.
  const saved = stale || (item.whole && found && !found.kc) ? undefined : found
  const [dim, setDim] = useState(null) // { img, w, h }
  const [failed, setFailed] = useState(false)
  const [tf, setTf] = useState(() => saved?.tf ?? startTf())
  const fileRef = useRef(null)
  const [stage, setStage] = useState({ w: 0, h: 300 })
  const stageRef = useRef(null)
  const pointers = useRef(new Map())
  const pinch = useRef(null)
  const geo = useRef(null)
  // Where the frame opened, which Apply compares against: a saved edit's own transform, else
  // the default (JP-160). `home` is the default alone, which Reset returns to: the focus a
  // seed is drawn with (the original's, for a baked seed), else the centre.
  const start = useRef(null)
  const home = useRef(null)

  useEffect(() => {
    const el = new Image()
    el.onload = () => {
      const w = el.naturalWidth
      const h = el.naturalHeight
      const focus = item.whole ? headerFocus(original) ?? headerSeedFocus(original)
        : swapped ? undefined : seedFocus(original)
      home.current = focus ? focusTf(focus, w, h, frameRatio(item.aspect, startTf(), w, h)) : startTf()
      start.current = !saved ? home.current
        : item.whole && reshaped ? reframe(saved, w, h, frameRatio(item.aspect, saved.tf, w, h), headerFocus(src))
          : saved.tf
      setTf(start.current)
      setDim({ img: el, w, h })
    }
    el.onerror = () => setFailed(true)
    el.src = original
  }, [original, picks])

  // Measured after the dialog mounts; the stage is as wide as its column.
  useEffect(() => {
    const el = stageRef.current
    if (!el) return undefined
    const read = () => setStage({ w: el.clientWidth, h: clamp(Math.round(window.innerHeight * 0.4), 220, 320) })
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [dim])

  const iw = dim?.w ?? 1
  const ih = dim?.h ?? 1
  const R = frameRatio(item.aspect, tf, iw, ih)
  const room = { w: Math.max(40, stage.w - 32), h: Math.max(40, stage.h - 32) }
  const fw = Math.min(room.w, room.h * R)
  const fh = fw / R
  const g = geometry(tf, iw, ih, fw, fh)
  geo.current = { g, iw, ih, fw, fh }

  const upd = (p) => setTf((t) => ({ ...t, cx: g.cx, cy: g.cy, ...p }))

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom: tf.zoom }
    }
  }
  const onPointerMove = (e) => {
    const p = pointers.current.get(e.pointerId)
    if (!p) return
    const { g: gg } = geo.current
    if (pointers.current.size === 2 && pinch.current) {
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
      const [a, b] = [...pointers.current.values()]
      const d = Math.hypot(a.x - b.x, a.y - b.y)
      const zoom = clamp(pinch.current.zoom * (d / pinch.current.d), 1, ZOOM_MAX)
      setTf((t) => ({ ...t, cx: gg.cx, cy: gg.cy, zoom }))
      return
    }
    const dx = e.clientX - p.x
    const dy = e.clientY - p.y
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    // A drag moves the image on screen; the crop centre moves the other way,
    // in the image's own (rotated) axes.
    const c = Math.cos(gg.th)
    const s = Math.sin(gg.th)
    setTf((t) => ({
      ...t,
      cx: gg.cx - (dx * c + dy * s) / gg.s,
      cy: gg.cy - (-dx * s + dy * c) / gg.s,
    }))
  }
  const onPointerEnd = (e) => {
    pointers.current.delete(e.pointerId)
    pinch.current = null
  }
  const onWheel = (e) => upd({ zoom: clamp(tf.zoom * Math.exp(-e.deltaY * 0.0015), 1, ZOOM_MAX) })

  const finish = (url) => {
    item.onApply(url)
    shift()
  }
  // Nothing moved since the frame opened, on a photo that already stands in the slot: Apply
  // keeps it as it is (JP-160). Baking would crop it to the frame's shape and drop the focus
  // the seed is drawn with; writing it back would pin a seed the theme otherwise reseeds.
  const g0 = start.current && geometry(start.current, iw, ih, fw, fh)
  const untouched = !!g0 && item.edit && !swapped && !stale
    && tf.zoom === start.current.zoom && tf.quarter === start.current.quarter && tf.fine === start.current.fine
    && Math.abs(g.cx - g0.cx) < 1 && Math.abs(g.cy - g0.cy) < 1
  const apply = () => {
    if (untouched) { shift(); return }
    try {
      const framed = { ...tf, cx: g.cx, cy: g.cy }
      let url
      let kc
      if (item.whole) {
        // The axis with no room keeps the position it opened with. After a new zoom or angle
        // that no longer holds: a zoomed-in picture is kept centred on the frame.
        const turned = tf.quarter !== start.current.quarter || tf.fine !== start.current.fine
        const same = !turned && tf.zoom === start.current.zoom
        const opened = swapped ? UPLOAD_HOME : headerFocus(src) ?? headerSeedFocus(src) ?? '50% 50%'
        const carry = parseFocus(same ? opened : tf.zoom > 1 ? '50% 50%' : UPLOAD_HOME)
        const { keep, pos } = wholeCrop(framed, iw, ih, R, carry)
        url = bake(dim.img, iw, ih, keep, original, [frameRatio(null, tf, iw, ih), 1], WHOLE_MAX_EDGE)
        setUploadFocus(url, pos)
        kc = [keep.cx, keep.cy]
      } else {
        url = bake(dim.img, iw, ih, framed, original, item.aspect)
      }
      ORIGINALS.set(url, { original, tf: framed, R, kc })
      if (ORIGINALS.size > ORIGINALS_MAX) ORIGINALS.delete(ORIGINALS.keys().next().value)
      finish(url)
    } catch {
      finish(original)
    }
  }
  // The file as picked has not been placed: a kept-whole upload goes back to the default,
  // even where its bytes equal an earlier bake's. A seed has no position to reset.
  const useOriginal = () => {
    if (item.whole && headerFocus(original)) setUploadFocus(original, UPLOAD_HOME)
    finish(original)
  }
  const cancel = () => shift()

  // A fresh pick replaces the source and starts the frame over, as a first upload would.
  const swapIn = (files) => {
    const v = vetImages(files ? [...files].slice(0, 1) : [], (m) => onToast?.(m))
    if (!v) return
    setPickErr(v.msg)
    if (!v.ok.length) return
    readImage(v.ok[0], (url) => {
      setSrc(url)
      setSwapped(true)
      setPicks((n) => n + 1)
      setDim(null)
      setFailed(false)
      setTf(startTf())
    })
  }

  const batch = item.total > 1

  return (
    <Dialog open onOpenChange={(o) => { if (!o) cancel() }}>
      <DialogContent
        className="gap-3 p-4 sm:max-w-xl"
        onClick={(e) => e.stopPropagation()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-base">
            {item.edit && !swapped ? 'Edit photo' : 'Frame your photo'}{batch ? ` · ${item.pos} of ${item.total}` : ''}
          </DialogTitle>
          <DialogDescription className="text-xs">
            Drag to move, pinch or use the slider to zoom. {item.whole
              ? 'The whole picture is kept: each screen size crops it around where you place this frame. Zooming in trims its edges.'
              : 'Only what is inside the frame is kept.'}
          </DialogDescription>
        </DialogHeader>

        <div
          ref={stageRef}
          onPointerDown={onPointerDown} onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onWheel={onWheel}
          className="relative w-full cursor-grab touch-none overflow-hidden rounded-lg bg-neutral-900 select-none active:cursor-grabbing"
          style={{ height: stage.h }}
        >
          {failed && <p className="absolute inset-0 grid place-items-center text-xs text-white/70">That image could not be opened.</p>}
          {dim && stage.w > 0 && (
            <>
              <img
                src={original} alt="" draggable={false}
                style={{
                  position: 'absolute', maxWidth: 'none', pointerEvents: 'none',
                  width: iw, height: ih,
                  left: stage.w / 2 - iw / 2, top: stage.h / 2 - ih / 2,
                  transform: `rotate(${g.th}rad) scale(${g.s}) translate(${-g.cx}px, ${-g.cy}px)`,
                }}
              />
              <div
                aria-hidden data-crop-frame
                style={{
                  position: 'absolute', pointerEvents: 'none', width: fw, height: fh,
                  left: (stage.w - fw) / 2, top: (stage.h - fh) / 2,
                  boxShadow: '0 0 0 9999px rgba(0,0,0,.58)', outline: '1.5px solid #fff',
                  backgroundImage:
                    'linear-gradient(to right, transparent 33.2%, rgba(255,255,255,.35) 33.3%, transparent 33.5%, transparent 66.5%, rgba(255,255,255,.35) 66.6%, transparent 66.8%),'
                    + 'linear-gradient(to bottom, transparent 33.2%, rgba(255,255,255,.35) 33.3%, transparent 33.5%, transparent 66.5%, rgba(255,255,255,.35) 66.6%, transparent 66.8%)',
                }}
              />
            </>
          )}
        </div>

        {pickErr && <p role="alert" className="text-xs text-destructive">{pickErr}</p>}

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <ZoomOut size={14} className="shrink-0" />
            <Slider
              aria-label="Zoom" min={1} max={ZOOM_MAX} step={0.01} value={[tf.zoom]}
              onValueChange={([v]) => upd({ zoom: v })}
            />
            <ZoomIn size={14} className="shrink-0" />
          </label>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Button type="button" size="sm" variant="outline" className="h-7 px-2" aria-label="Rotate left 90°"
              onClick={() => upd({ quarter: (tf.quarter + 3) % 4 })}><RotateCcw size={14} /></Button>
            <Slider
              aria-label="Straighten" min={-45} max={45} step={0.5} value={[tf.fine]}
              onValueChange={([v]) => upd({ fine: v })}
            />
            <Button type="button" size="sm" variant="outline" className="h-7 px-2" aria-label="Rotate right 90°"
              onClick={() => upd({ quarter: (tf.quarter + 1) % 4 })}><RotateCw size={14} /></Button>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={() => setTf(home.current ?? startTf())}>Reset</Button>
            {!batch && (
              <>
                <input
                  ref={fileRef} type="file" accept="image/png,image/jpeg" className="sr-only" tabIndex={-1}
                  onChange={(e) => { swapIn(e.target.files); e.target.value = '' }}
                />
                <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                  <Upload size={14} /> Upload another
                </Button>
              </>
            )}
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={cancel}>{batch ? 'Skip photo' : 'Cancel'}</Button>
            <Button type="button" variant="outline" size="sm" onClick={useOriginal}>Use original</Button>
            <Button type="button" size="sm" disabled={!dim} onClick={apply}>Apply</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
