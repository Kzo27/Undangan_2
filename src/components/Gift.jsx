import { useState } from 'react'
import { Band, Corners, Head, Ico, OrnMini, Sidedeco, Sep } from './Common'

export default function Gift({ data }) {
  const { gift } = data
  const [note, setNote] = useState({})

  const copy = async (accountNumber, i) => {
    try {
      await navigator.clipboard.writeText(accountNumber)
      setNote((n) => ({ ...n, [i]: gift.copySuccess }))
    } catch {
      setNote((n) => ({ ...n, [i]: 'Gagal menyalin, salin manual: ' + accountNumber }))
    }
  }

  return (
    <>
      <section className="_gg-section_kb73h_364 _gg-section--gift_kb73h_895 _gg-section--warm_kb73h_366 _gg-reveal_kb73h_494" id="gift" data-gg-reveal="" aria-labelledby="giftTitle">
        <Sidedeco />
        <Head id="giftTitle" title={gift.title} />
        <p className="_gg-lead_kb73h_365 _gg-r_kb73h_141">{gift.lead}</p>
        {gift.accounts.map((acc, i) => (
          <div className="_gg-gift_kb73h_537 _gg-r_kb73h_141" key={i}>
            <div className="_gg-gift__panel_kb73h_539" aria-hidden="true">
              <Band pattern="kawung-g" className="_gg-band_kb73h_300 _gg-gift__batik_kb73h_540" />
              <span className="_gg-gift__medal_kb73h_541">
                <Ico id="gg-icon-hadiah" className="_gg-ico_kb73h_128 _gg-ico--lg_kb73h_129" />
              </span>
            </div>
            <div className="_gg-gift__body_kb73h_543">
              <Corners dirs={['tr', 'br']} />
              <p className="_gg-gift__kicker_kb73h_547">{gift.label}</p>
              {acc.bank && <h3>{acc.bank}</h3>}
              <OrnMini />
              <p className="_gg-gift__num_kb73h_549">{acc.accountNumber}</p>
              <p className="_gg-gift__owner_kb73h_550">{acc.accountHolder}</p>
              <button type="button" className="_gg-copy_kb73h_551" onClick={() => copy(acc.accountNumber, i)}>
                <Ico id="gg-i-copy" />
                <span>{gift.copyText}</span>
              </button>
              <p className="_gg-note_kb73h_612" role="status">{note[i]}</p>
            </div>
          </div>
        ))}
      </section>

      
      <Sep pattern="kawung" />
    </>
  )
}