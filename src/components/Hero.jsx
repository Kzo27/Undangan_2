import { useEffect, useState } from 'react'
import { Art, Band, OrnMini, HeroStrands, Sep } from './Common'

function useCountdown(target) {
  const calc = () => {
    const diff = Math.max(0, new Date(target).getTime() - Date.now())
    const s = Math.floor(diff / 1000)
    return {
      d: Math.floor(s / 86400),
      h: Math.floor((s % 86400) / 3600),
      m: Math.floor((s % 3600) / 60),
      s: s % 60,
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])
  return t
}

function Countdown({ target }) {
  const t = useCountdown(target)
  const units = [
    { v: t.d, l: 'Hari' },
    { v: t.h, l: 'Jam' },
    { v: t.m, l: 'Menit' },
    { v: t.s, l: 'Detik' },
  ]
  return (
    <div className="_gg-count_kb73h_406 _gg-r_kb73h_141" role="timer" aria-label="Hitung mundur menuju hari pernikahan">
      {units.map((u) => (
        <span className="_gg-count__unit_kb73h_415" key={u.l}>
          <Art id="gg-cv-outline" className="_gg-count__k_kb73h_416" viewBox="0 0 400 610" />
          <span className="_gg-count__in_kb73h_417">
            <span className="_gg-count__num_kb73h_418">{String(u.v).padStart(2, '0')}</span>
            <Art id="gg-orn-mini" className="_gg-count__orn_kb73h_418" viewBox="0 0 96 8" />
            <span className="_gg-count__label_kb73h_418">{u.l}</span>
          </span>
        </span>
      ))}
    </div>
  )
}

export default function Hero({ data }) {
  const { couple, wedding } = data
  return (
    <>
      <section className="_gg-hero_kb73h_118" id="hero" aria-labelledby="ggHeroNames">
        <div className="_gg-hero__top_kb73h_371">
          <figure className="_gg-hero__media_kb73h_372">
            <img
              className="_gg-hero__photo_kb73h_118"
              src={wedding.heroPhoto}
              alt="Foto mempelai"
              width="1536"
              height="1024"
              fetchPriority="high"
            />
            <span className="_gg-hero__shade_kb73h_374" aria-hidden="true" />
            <span className="_gg-hero__frame_kb73h_379" aria-hidden="true" />
            <Band pattern="parang-g" className="_gg-band_kb73h_300 _gg-band--crown_kb73h_381" />
            <HeroStrands />
            <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-hero__fol_kb73h_384 _gg-hero__fol--l_kb73h_385" viewBox="12 345 166 266" />
            <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-hero__fol_kb73h_384 _gg-hero__fol--r_kb73h_386" viewBox="12 345 166 266" />
          </figure>
          <Band pattern="parang-g" className="_gg-band_kb73h_300 _gg-band--seam_kb73h_387" />
          <div className="_gg-hero__stage_kb73h_388">
            <Art id="gg-cv-all" className="_gg-art_kb73h_299 _gg-hero__kayon_kb73h_389" viewBox="0 0 400 703" />
            <div className="_gg-hero__copy_kb73h_391">
              <p className="_gg-kicker_kb73h_146 _gg-hero__kicker_kb73h_392">
                <span>{wedding.heroKicker}</span>
              </p>
              <h1 className="_gg-hero__names_kb73h_124" id="ggHeroNames" tabIndex={-1}>
                <span className="_n1_kb73h_636">{couple.groom.nickname}</span>
                <span className="_gg-amp_kb73h_398">&amp;</span>
                <span className="_n2_kb73h_637">{couple.bride.nickname}</span>
              </h1>
              <Art id="gg-divider" className="_gg-divider_kb73h_133 _gg-hero__div_kb73h_399 _gg-drawable_kb73h_672" viewBox="0 0 480 64" />
              <p className="_gg-hero__date_kb73h_400">{wedding.display}</p>
              <p className="_gg-hero__city_kb73h_401">{wedding.city}</p>
            </div>
          </div>
          <Art id="gg-torn-s" preserveAspectRatio="none" className="_gg-tornedge_kb73h_322 _gg-hero__torn_kb73h_402" viewBox="0 0 668 130" />
        </div>

        <div className="_gg-hero__count_kb73h_405 _gg-reveal_kb73h_494" data-gg-reveal="">
          <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-count__fol_kb73h_406 _gg-count__fol--l_kb73h_407" viewBox="12 345 166 266" />
          <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-count__fol_kb73h_406 _gg-count__fol--r_kb73h_408" viewBox="12 345 166 266" />
          <div className="_gg-save_kb73h_409 _gg-r_kb73h_141">
            <p className="_gg-kicker_kb73h_146">Menuju Hari Bahagia</p>
            <p className="_gg-save__date_kb73h_410">
              <span>{wedding.weekday}</span>
              <strong>{wedding.day}</strong>
              <span>{wedding.monthYear}</span>
            </p>
            <OrnMini />
            <p className="_gg-save__note_kb73h_413">
              {wedding.saveNote || 'Acara pernikahan'}
            </p>
          </div>
          <Countdown target={wedding.date} />
        </div>
      </section>
      <Sep pattern="kawung" />
    </>
  )
}