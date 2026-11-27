import { Art, Band, Corners, Head, Sep } from './Common'

export default function Quote({ data }) {
  const { couple, quote } = data
  const gi = couple.groom.nickname[0]
  const bi = couple.bride.nickname[0]
  return (
    <>
      <section className="_gg-section_kb73h_364 _gg-reveal_kb73h_494" id="quote" data-gg-reveal="" aria-labelledby="quoteTitle">
        <div className="_gg-quote-wrap_kb73h_426">
          <div className="_gg-quote-art_kb73h_427 _gg-r_kb73h_141" aria-hidden="true">
            <Band pattern="kawung-g" className="_gg-band_kb73h_300 _gg-quote-art__batik_kb73h_428" />
            <span className="_gg-quote-art__kw_kb73h_431">
              <Art id="gg-cv-all" className="_gg-art_kb73h_299 _gg-quote-art__kayon_kb73h_432" viewBox="0 0 400 703" />
              <span className="_gg-initials_kb73h_1171">
                {gi} <span className="_gg-amp_kb73h_398">&amp;</span> {bi}
              </span>
            </span>
          </div>
          <div className="_gg-quote-card_kb73h_433 _gg-r_kb73h_141">
            <Corners />
            <Head id="quoteTitle" title={quote.title} />
            <blockquote className="_gg-quote_kb73h_426">
              <p className="_gg-quote__id_kb73h_442">{quote.text}</p>
              <p className="_gg-quote__src_kb73h_443">{quote.source}</p>
            </blockquote>
          </div>
        </div>
      </section>
      <Sep pattern="parang" />
    </>
  )
}