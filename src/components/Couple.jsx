import { Art, Band, Head, OrnMini, CoupleStrands, Sep } from './Common'

function Person({ person, alt }) {
  return (
    <article className="_gg-person_kb73h_459 _gg-r_kb73h_141">
      <figure className="_gg-portrait_kb73h_119">
        <Band pattern="parang" className="_gg-band_kb73h_300 _gg-portrait__batik_kb73h_450" />
        <img
          className="_gg-portrait__img_kb73h_119"
          src={person.photo}
          alt={alt}
          width="1024"
          height="1024"
          loading="lazy"
          decoding="async"
        />
        <span className="_gg-portrait__line_kb73h_450" aria-hidden="true" />
        <Art id="gg-cv-birds" className="_gg-art_kb73h_299 _gg-portrait__birds_kb73h_454" viewBox="136 127 128 100" />
        <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-portrait__fol_kb73h_456 _gg-portrait__fol--l_kb73h_457" viewBox="12 345 166 266" />
        <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-portrait__fol_kb73h_456 _gg-portrait__fol--r_kb73h_458" viewBox="12 345 166 266" />
      </figure>
      <div className="_gg-person__plate_kb73h_459">
        <h3>{person.nickname}</h3>
        <p className="_gg-person__full_kb73h_461">{person.fullName}</p>
        <OrnMini />
        <p className="_gg-person__parents_kb73h_462">{person.parents}</p>
      </div>
    </article>
  )
}

export default function Couple({ data }) {
  const { couple } = data
  return (
    <>
      <section className="_gg-section_kb73h_364 _gg-section--couple_kb73h_446 _gg-section--warm_kb73h_366 _gg-reveal_kb73h_494" id="couple" data-gg-reveal="" aria-labelledby="coupleTitle">
        <CoupleStrands />
        <Head id="coupleTitle" title="Mempelai" />
        <p className="_gg-lead_kb73h_365 _gg-r_kb73h_141">{couple.lead}</p>
        <div className="_gg-couple_kb73h_448">
          <Person person={couple.groom} alt="Foto mempelai pria" />
          <div className="_gg-couple__mid_kb73h_463 _gg-r_kb73h_141" aria-hidden="true">
            <Art id="gg-cv-tree" className="_gg-art_kb73h_299 _gg-couple__tree_kb73h_464" viewBox="155 5 90 182" />
            <p className="_gg-couple__and_kb73h_465">&amp;</p>
            <Art id="gg-cv-pendopo" className="_gg-art_kb73h_299 _gg-couple__pendopo_kb73h_466" viewBox="143 506 114 104" />
          </div>
          <Person person={couple.bride} alt="Foto mempelai wanita" />
        </div>
      </section>
      <Sep pattern="parang" />
    </>
  )
}