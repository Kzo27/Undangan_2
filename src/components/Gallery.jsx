import { useRef, useState } from 'react'
import { Band, Head } from './Common'

export default function Gallery({ data }) {
  const { gallery } = data
  const photos = gallery.photos
  const dlg = useRef(null)
  const [idx, setIdx] = useState(0)

  const open = (i) => {
    setIdx(i)
    const d = dlg.current
    if (d?.showModal) d.showModal()
    else d?.setAttribute('open', '')
  }
  const close = () => {
    const d = dlg.current
    if (d?.close) d.close()
    else d?.removeAttribute('open')
  }
  const prev = () => setIdx((i) => (i - 1 + photos.length) % photos.length)
  const next = () => setIdx((i) => (i + 1) % photos.length)

  return (
    <section className="_gg-section_kb73h_364 _gg-reveal_kb73h_494" id="gallery" data-gg-reveal="" aria-labelledby="galleryTitle">
      <Head id="galleryTitle" title={gallery.title} />
      <div className="_gg-gallery-frame_kb73h_526 _gg-r_kb73h_141">
        <Band pattern="sido" className="_gg-band_kb73h_300 _gg-gallery-frame__batik_kb73h_527" />
        <div className="_gg-gallery_kb73h_118">
          {photos.map((src, i) => (
            <button type="button" aria-label="Buka foto" key={i} onClick={() => open(i)}>
              <img className="_gg-gallery__img_kb73h_118" src={src} alt={gallery.label} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
      <dialog
        className="_gg-lightbox_kb73h_651"
        aria-label={gallery.label}
        ref={dlg}
        onClick={(e) => { if (e.target === dlg.current) close() }}
      >
        {photos[idx] && <img src={photos[idx]} alt={gallery.label} />}
        <div className="_gg-lightbox__bar_kb73h_654">
          <button type="button" onClick={prev}>Sebelumnya</button>
          <button type="button" onClick={close}>Tutup</button>
          <button type="button" onClick={next}>Berikutnya</button>
        </div>
      </dialog>
    </section>
  )
}