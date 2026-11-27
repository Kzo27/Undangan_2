import { Use, Art, sym } from './Common'
import tornGate from '../assets/torn-gate.svg?raw'

const RAW = [
  // grup 1 (lapis kedua)
  { side: 'l', d2: true, style: '--l:71.4;--t:-213.3;--w:27.2;--h:356.3;--dur:6.66s;--dl:1.26s;--i:2' },
  { side: 'r', d2: true, style: '--l:-148.8;--t:-220.8;--w:29.6;--h:387.8;--dur:5.72s;--dl:2.52s;--i:4' },
  { side: 'r', d2: true, style: '--l:-84;--t:-232.2;--w:32;--h:419.2;--dur:7.18s;--dl:3.78s;--i:6' },
  // grup 2
  { side: 'l', d2: false, style: '--l:5.6;--t:-207.5;--w:40.8;--h:534.5;--dur:5.20s;--dl:0s;--i:0' },
  { side: 'l', d2: false, style: '--l:44;--t:-162.4;--w:44;--h:576.4;--dur:5.93s;--dl:2.63s;--i:1' },
  { side: 'l', d2: false, style: '--l:96.6;--t:-258.1;--w:36.8;--h:482.1;--dur:7.39s;--dl:3.89s;--i:3' },
  { side: 'r', d2: false, style: '--l:-113;--t:-221;--w:40;--h:524;--dur:6.45s;--dl:1.15s;--i:5' },
  { side: 'r', d2: false, style: '--l:-64;--t:-157.4;--w:44;--h:576.4;--dur:5.51s;--dl:2.41s;--i:7' },
  { side: 'r', d2: false, style: '--l:-37;--t:-225.2;--w:32;--h:419.2;--dur:6.24s;--dl:1.04s;--i:8' },
]

function GateStrand({ style, d2 }) {
  const vars = {}
  for (const part of style.split(';')) {
    const i = part.indexOf(':')
    if (i > 0) vars[part.slice(0, i).trim()] = part.slice(i + 1).trim()
  }
  return (
    <svg
      className={`_gg-strand_kb73h_197${d2 ? ' _d2_kb73h_201' : ''}`}
      viewBox="0 -408 80 1048"
      style={vars}
      aria-hidden="true"
    >
      <Use id="gg-mel" />
      <use href={sym('gg-mel')} transform="translate(0,-408)" clipPath="url(#gg-mel-top)" />
    </svg>
  )
}

function StrandGroup({ side, children }) {
  return (
    <div className={`_gg-strands_kb73h_197 _gg-strands--${side}_kb73h_${side === 'l' ? 198 : 199}`} aria-hidden="true">
      {children}
    </div>
  )
}

function GunHalf({ side }) {
  const s = side === 'l' ? 'l' : 'r'
  const sweepG = `gg-sweep-g-${s}`
  const sweep = `gg-sweep-${s}`
  return (
    <svg
      className={`_gg-half_kb73h_193 _gg-half--${side}_kb73h_${side === 'l' ? 195 : 196}`}
      viewBox="0 0 400 703"
      fill="var(--secondary-color, #b08a4e)"
      fillRule="evenodd"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={sweepG} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".9" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={sweep} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="703">
          <rect className="_gg-sweep-rect_kb73h_237" x="-10" y="-800" width="420" height="800" fill={`url(#${sweepG})`} />
        </mask>
      </defs>
      <g className="_gg-gunframe-art_kb73h_240">
        <g mask={`url(#${sweep})`}><Use id="gg-cv-outline" /></g>
        <g mask={`url(#${sweep})`}><Use id="gg-cv-border" /></g>
        <g className="_gg-gunframe-tree_kb73h_241"><Use id="gg-cv-tree" /></g>
        <g className="_gg-gunframe-birds_kb73h_243"><Use id="gg-cv-birds" /></g>
        <g mask={`url(#${sweep})`}><Use id="gg-cv-foliage" /></g>
        <g className="_gg-gunframe-pendopo_kb73h_244"><Use id="gg-cv-pendopo" /></g>
        <g className="_gg-gunframe-handle_kb73h_245"><Use id="gg-cv-handle" /></g>
      </g>
    </svg>
  )
}

export default function Gate({ state, onOpen, data, guest }) {
  const { couple, wedding } = data
  const opening = state === 'opening'
  return (
    <div
      className={`_gg-gate_kb73h_167${opening ? ' _is-opening_kb73h_262' : ''}`}
      id="invitationPopup"
      hidden={state === 'done'}
    >
      <div className="_gg-stage_kb73h_184" role="group" aria-label="Pembuka undangan">
        <StrandGroup side="l">
          {RAW.filter((r) => r.side === 'l' && r.d2).map((r, i) => <GateStrand key={i} {...r} />)}
        </StrandGroup>
        <StrandGroup side="r">
          {RAW.filter((r) => r.side === 'r' && r.d2).map((r, i) => <GateStrand key={i} {...r} />)}
        </StrandGroup>

        <div className="_gg-frame-wrap_kb73h_192" aria-hidden="true">
          <GunHalf side="l" />
          <GunHalf side="r" />
        </div>

        <StrandGroup side="l">
          {RAW.filter((r) => r.side === 'l' && !r.d2).map((r, i) => <GateStrand key={i} {...r} />)}
        </StrandGroup>
        <StrandGroup side="r">
          {RAW.filter((r) => r.side === 'r' && !r.d2).map((r, i) => <GateStrand key={i} {...r} />)}
        </StrandGroup>

        <div className="_gg-gate-copy_kb73h_203">
          <p className="_gg-text_kb73h_204 _t-of_kb73h_205">{wedding.heroKicker}</p>
          <p className="_gg-text_kb73h_204 _t-names_kb73h_206">
            {couple.groom.nickname} <span className="_amp_kb73h_212">&amp;</span> {couple.bride.nickname}
          </p>
          <Art id="gg-divider" className="_gg-gdiv_kb73h_213" viewBox="0 0 480 64" />
          <p className="_gg-text_kb73h_204 _t-date_kb73h_214">{wedding.display}</p>
          <div className="_gg-gate-guest_kb73h_225">
            <p className="_t-to_kb73h_226">Kepada Yth.</p>
            <h2 className="_t-guest_kb73h_227">{guest}</h2>
          </div>
          <Art id="gg-orn-mini" className="_gg-btn-orn_kb73h_215" viewBox="0 0 96 8" />
          <button className="_gg-btn_kb73h_215" type="button" onClick={onOpen}>
            Buka Undangan
          </button>
        </div>

        <div dangerouslySetInnerHTML={{ __html: tornGate }} />
      </div>
    </div>
  )
}