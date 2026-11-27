import { Art, Band, Ico, OrnMini, FooterStrands } from './Common'

export default function Footer({ data }) {
  const { couple, wedding, footer } = data
  return (
    <footer className="_gg-footer_kb73h_621 _gg-reveal_kb73h_494" data-gg-reveal="">
      <Art id="gg-torn-s" preserveAspectRatio="none" className="_gg-tornedge_kb73h_322 _gg-footer__torn_kb73h_625" viewBox="0 0 668 130" />
      <Band pattern="parang-g" className="_gg-band_kb73h_300 _gg-band--foot_kb73h_626" />
      <FooterStrands />
      <div className="_gg-footer__inner_kb73h_629">
        <div className="_gg-footer__kayonbox_kb73h_630 _gg-r_kb73h_141">
          <Art id="gg-cv-all" className="_gg-art_kb73h_299 _gg-footer__kayon_kb73h_630" viewBox="0 0 400 703" />
          <div className="_gg-footer__copy_kb73h_632">
            <p className="_gg-footer__thanks_kb73h_633 _gg-footer__couple_kb73h_634">
              <span className="_n1_kb73h_636">{couple.groom.nickname}</span>
              <span className="_gg-amp_kb73h_398">&amp;</span>
              <span className="_n2_kb73h_637">{couple.bride.nickname}</span>
            </p>
          </div>
        </div>
        <p className="_gg-footer__msg_kb73h_638 _gg-r_kb73h_141">{footer.message}</p>
        <p className="_gg-footer__date_kb73h_639 _gg-r_kb73h_141">{wedding.display} · {wedding.city}</p>
        <div className="_gg-footer__janur_kb73h_640 _gg-r_kb73h_141" aria-hidden="true">
          <Ico id="gg-icon-janur" />
          <OrnMini />
          <Ico id="gg-icon-janur" />
        </div>
        <p className="_gg-footer__credit_kb73h_644">
          {couple.groom.nickname} &amp; {couple.bride.nickname}
        </p>
        {footer.creditAdorn && (
          <p className="_gg-footer__credit_kb73h_644">
            {footer.creditAdorn} <a href={footer.creditLink} target="_blank" rel="noopener noreferrer">{footer.creditLinkText}</a>
          </p>
        )}
      </div>
      <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-footer__fol_kb73h_646 _gg-footer__fol--l_kb73h_647" viewBox="12 345 166 266" />
      <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-footer__fol_kb73h_646 _gg-footer__fol--r_kb73h_648" viewBox="12 345 166 266" />
    </footer>
  )
}