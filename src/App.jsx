import { useEffect, useMemo, useRef, useState } from 'react'
import spriteDefs from './assets/sprite-defs.svg?raw'
import { invitation } from './data'
import Gate from './components/Gate'
import Hero from './components/Hero'
import Quote from './components/Quote'
import Couple from './components/Couple'
import Story from './components/Story'
import Events from './components/Events'
import Gallery from './components/Gallery'
import Gift from './components/Gift'
import Rsvp from './components/Rsvp'
import Footer from './components/Footer'
import { Ico } from './components/Common'

function getGuest(defaultName) {
  try {
    const p = new URLSearchParams(window.location.search)
    const to = (p.get('to') || p.get('kepada') || '').trim()
    return to || defaultName
  } catch {
    return defaultName
  }
}

const DOCK = [
  { href: '#hero', icon: 'gg-icon-gunungan', label: 'Beranda' },
  { href: '#couple', icon: 'gg-icon-cincin', label: 'Mempelai' },
  { href: '#story', icon: 'gg-icon-kisah', label: 'Kisah' },
  { href: '#events', icon: 'gg-icon-kalender', label: 'Acara' },
  { href: '#gallery', icon: 'gg-icon-galeri', label: 'Galeri' },
  { href: '#rsvp', icon: 'gg-icon-rsvp', label: 'RSVP' },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-gg-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-gg-in', ''))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-gg-in', '')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  const data = invitation
  const theme = data.theme
  const guest = useMemo(() => getGuest(data.guest.defaultName), [data.guest.defaultName])
  const [stage, setStage] = useState('closed') // closed | opening | done
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef(null)

  useReveal()

  useEffect(() => {
    document.title = data.meta.title
    const m = document.querySelector('meta[name="description"]')
    if (m) m.setAttribute('content', data.meta.description)
  }, [data.meta.title, data.meta.description])

  const open = () => {
    if (stage !== 'closed') return
    setStage('opening')
    const a = audioRef.current
    if (a && typeof a.play === 'function') {
      a.play().then(() => setMusicOn(true)).catch(() => {})
    }
    setTimeout(() => setStage('done'), 1250)
  }

  const toggleMusic = () => {
    const a = audioRef.current
    if (!a) return
    if (musicOn) {
      a.pause()
      setMusicOn(false)
    } else {
      a.play().then(() => setMusicOn(true)).catch(() => {})
    }
  }

  const rootClass =
    '_gunungan-grace_kb73h_7 _gg-js_kb73h_168 _gg-anim_kb73h_236' +
    (stage === 'closed' ? ' _is-gated_kb73h_347' : '') +
    (stage !== 'closed' ? ' _gg-opened_kb73h_673' : '')

  return (
    <div
      className={rootClass}
      style={{ '--primary-color': theme.primary, '--secondary-color': theme.secondary }}
    >
      <div dangerouslySetInnerHTML={{ __html: spriteDefs }} />
      <a className="_gg-skip_kb73h_162" href="#hero">Lewati ke isi</a>
      <Gate state={stage} onOpen={open} data={data} guest={guest} />

      <button
        type="button"
        className="_gg-sound_kb73h_330"
        aria-label={musicOn ? data.music.pauseTitle : data.music.playTitle}
        title={musicOn ? data.music.pauseTitle : data.music.playTitle}
        aria-pressed={musicOn}
        onClick={toggleMusic}
      >
        <Ico id="gg-icon-gong" className="_gg-ico_kb73h_128 _gg-ico--on_kb73h_338" />
        <Ico id="gg-icon-musik-off" className="_gg-ico_kb73h_128 _gg-ico--off_kb73h_337" />
      </button>
      <audio ref={audioRef} src={data.music.src} loop playsInline preload="metadata" />

      <nav className="_gg-dock_kb73h_348" aria-label="Menu undangan">
        {DOCK.map((d) => (
          <a href={d.href} key={d.href}>
            <Ico id={d.icon} />
            <span>{d.label}</span>
          </a>
        ))}
      </nav>

      <main className="_gg-page_kb73h_50">
        <Hero data={data} />
        <Quote data={data} />
        <Couple data={data} />
        <Story data={data} />
        <Events data={data} />
        {/* <Gallery data={data} /> */}
        <Gift data={data} />
        <Rsvp data={data} />
      </main>

      <Footer data={data} />
    </div>
  )
}