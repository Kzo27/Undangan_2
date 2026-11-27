import { SPRITE_URL } from '../data'

export const sym = (id) => `${SPRITE_URL}#${id}`

export function Use({ id }) {
  return <use href={sym(id)} />
}

export function Art({ id, className, viewBox, preserveAspectRatio }) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
      focusable="false"
    >
      <Use id={id} />
    </svg>
  )
}

export function Ico({ id, className = '_gg-ico_kb73h_128', viewBox = '0 0 24 24' }) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true" focusable="false">
      <Use id={id} />
    </svg>
  )
}

export function Band({ pattern, className }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <rect width="100%" height="100%" fill={`url(#gg-pat-${pattern})`} />
    </svg>
  )
}

export function OrnMini() {
  return <Art id="gg-orn-mini" className="_gg-event__mini_kb73h_509" viewBox="0 0 96 8" />
}

export function Head({ id, title }) {
  return (
    <header className="_gg-head_kb73h_145 _gg-r_kb73h_141">
      <Art id="gg-cv-birds" className="_gg-art_kb73h_299 _gg-head__birds_kb73h_326" viewBox="136 127 128 100" />
      <h2 id={id} className="_gg-display_kb73h_151">{title}</h2>
      <Art id="gg-divider" className="_gg-divider_kb73h_133 _gg-drawable_kb73h_672" viewBox="0 0 480 64" />
    </header>
  )
}

export function HStrand({ viewBox, h, i, dur }) {
  return (
    <svg className="_gg-hstrand_kb73h_318" viewBox={viewBox} style={{ '--h': h, '--i': i, '--dur': dur }} aria-hidden="true" focusable="false">
      <Use id="gg-mel" />
    </svg>
  )
}

export function Strands2({ side, items }) {
  const cls = side === 'l' ? '_gg-strands2--l_kb73h_316' : '_gg-strands2--r_kb73h_317'
  return (
    <div className={`_gg-strands2_kb73h_314 ${cls}`} aria-hidden="true">
      {items.map((it, k) => (
        <HStrand key={k} viewBox={it.vb} h={it.h} i={it.i} dur={it.dur} />
      ))}
    </div>
  )
}

export function Sep({ pattern = 'parang' }) {
  return (
    <svg className="_gg-band_kb73h_300 _gg-band--sep_kb73h_301 _gg-reveal_kb73h_494" data-gg-reveal="" aria-hidden="true" focusable="false">
      <rect width="100%" height="100%" fill={`url(#gg-pat-${pattern})`} />
    </svg>
  )
}

export function Sidedeco() {
  return (
    <div className="_gg-sidedeco_kb73h_886" aria-hidden="true">
      <Art id="gg-cv-tree" className="_gg-art_kb73h_299 _gg-sidedeco__tree_kb73h_889 _gg-sidedeco__tree--l_kb73h_890" viewBox="155 5 90 182" />
      <Art id="gg-cv-tree" className="_gg-art_kb73h_299 _gg-sidedeco__tree_kb73h_889 _gg-sidedeco__tree--r_kb73h_891" viewBox="155 5 90 182" />
      <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-sidedeco__fol_kb73h_892 _gg-sidedeco__fol--l_kb73h_893" viewBox="12 345 166 266" />
      <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-sidedeco__fol_kb73h_892 _gg-sidedeco__fol--r_kb73h_894" viewBox="12 345 166 266" />
    </div>
  )
}

export function Corners({ dirs = ['tl', 'tr', 'bl', 'br'] }) {
  const mod = {
    tl: '_gg-corner--tl_kb73h_135',
    tr: '_gg-corner--tr_kb73h_136',
    bl: '_gg-corner--bl_kb73h_137',
    br: '_gg-corner--br_kb73h_138',
  }
  return dirs.map((d) => (
    <Art key={d} id="gg-corner" className={`_gg-corner_kb73h_134 ${mod[d]} _gg-drawable_kb73h_672`} viewBox="0 0 120 120" />
  ))
}

// Melati melayang
const LEFTL = [
  { vb: '0 390 80 250', h: '250', i: '0', dur: '6s' },
  { vb: '0 310 80 330', h: '330', i: '1', dur: '6.7s' },
  { vb: '0 440 80 200', h: '200', i: '2', dur: '7.4s' },
  { vb: '0 350 80 290', h: '290', i: '3', dur: '8.1s' },
]
const RIGHTL = [
  { vb: '0 360 80 280', h: '280', i: '0', dur: '6s' },
  { vb: '0 430 80 210', h: '210', i: '1', dur: '6.7s' },
  { vb: '0 300 80 340', h: '340', i: '2', dur: '7.4s' },
  { vb: '0 400 80 240', h: '240', i: '3', dur: '8.1s' },
]
export function HeroStrands() {
  return (
    <>
      <Strands2 side="l" items={LEFTL} />
      <Strands2 side="r" items={RIGHTL} />
    </>
  )
}

const LEFTC = [
  { vb: '0 440 80 200', h: '200', i: '0', dur: '6s' },
  { vb: '0 380 80 260', h: '260', i: '1', dur: '6.7s' },
  { vb: '0 470 80 170', h: '170', i: '2', dur: '7.4s' },
]
const RIGHTC = [
  { vb: '0 460 80 180', h: '180', i: '0', dur: '6s' },
  { vb: '0 390 80 250', h: '250', i: '1', dur: '6.7s' },
  { vb: '0 430 80 210', h: '210', i: '2', dur: '7.4s' },
]
export function CoupleStrands() {
  return (
    <>
      <Strands2 side="l" items={LEFTC} />
      <Strands2 side="r" items={RIGHTC} />
    </>
  )
}

const LEFTF = [
  { vb: '0 420 80 220', h: '220', i: '0', dur: '6s' },
  { vb: '0 340 80 300', h: '300', i: '1', dur: '6.7s' },
  { vb: '0 460 80 180', h: '180', i: '2', dur: '7.4s' },
  { vb: '0 380 80 260', h: '260', i: '3', dur: '8.1s' },
]
const RIGHTF = [
  { vb: '0 380 80 260', h: '260', i: '0', dur: '6s' },
  { vb: '0 450 80 190', h: '190', i: '1', dur: '6.7s' },
  { vb: '0 330 80 310', h: '310', i: '2', dur: '7.4s' },
  { vb: '0 410 80 230', h: '230', i: '3', dur: '8.1s' },
]
export function FooterStrands() {
  return (
    <>
      <Strands2 side="l" items={LEFTF} />
      <Strands2 side="r" items={RIGHTF} />
    </>
  )
}