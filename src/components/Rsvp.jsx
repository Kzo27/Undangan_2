import { useState } from 'react'
import { Art, Band, Corners, Head, Ico } from './Common'

export default function Rsvp({ data }) {
  const { rsvp, wedding, couple } = data
  const gi = couple.groom.nickname[0]
  const bi = couple.bride.nickname[0]
  const f = rsvp.fields

  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState('attending')
  const [count, setCount] = useState(1)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }
  const dec = () => setCount((c) => Math.max(1, c - 1))
  const inc = () => setCount((c) => Math.min(10, c + 1))

  return (
    <section className="_gg-section_kb73h_364 _gg-reveal_kb73h_494" id="rsvp" data-gg-reveal="" aria-labelledby="rsvpTitle">
      <div className="_gg-rsvp_kb73h_559">
        <aside className="_gg-rsvp__aside_kb73h_560 _gg-r_kb73h_141" aria-hidden="true">
          <Band pattern="truntum-g" className="_gg-band_kb73h_300 _gg-rsvp__batik_kb73h_562" />
          <span className="_gg-rsvp__kw_kb73h_566">
            <Art id="gg-cv-all" className="_gg-art_kb73h_299 _gg-rsvp__kayon_kb73h_567" viewBox="0 0 400 703" />
            <span className="_gg-initials_kb73h_1171">
              {gi} <span className="_gg-amp_kb73h_398">&amp;</span> {bi}
            </span>
          </span>
          <p className="_gg-rsvp__say_kb73h_568">{rsvp.asideText}</p>
          <p className="_gg-rsvp__date_kb73h_569">{wedding.display}</p>
        </aside>
        <div className="_gg-rsvp__card_kb73h_570 _gg-r_kb73h_141">
          <Corners dirs={['tl', 'tr']} />
          <Head id="rsvpTitle" title={rsvp.title} />

          {!submitted && (
            <form className="_gg-form_kb73h_578" noValidate onSubmit={submit}>
              <p className="_gg-error_kb73h_612" role="alert" hidden />
              <label className="_gg-field_kb73h_574" htmlFor="rsvpName">
                <span>{f.name}</span>
                <span className="_gg-input_kb73h_579">
                  <Ico id="gg-i-user" />
                  <input
                    id="rsvpName"
                    type="text"
                    placeholder={f.namePlaceholder}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </span>
              </label>

              <fieldset className="_gg-choice_kb73h_575">
                <legend>{f.attendance}</legend>
                <label htmlFor="rsvpYes">
                  <input
                    type="radio"
                    id="rsvpYes"
                    name="attendance"
                    value="attending"
                    checked={attendance === 'attending'}
                    onChange={() => setAttendance('attending')}
                  />
                  <Ico id="gg-i-circle" className="_gg-ico_kb73h_128 _gg-off_kb73h_599" />
                  <Ico id="gg-i-check" className="_gg-ico_kb73h_128 _gg-on_kb73h_596" />
                  {f.attending}
                </label>
                <label htmlFor="rsvpNo">
                  <input
                    type="radio"
                    id="rsvpNo"
                    name="attendance"
                    value="not_attending"
                    checked={attendance === 'not_attending'}
                    onChange={() => setAttendance('not_attending')}
                  />
                  <Ico id="gg-i-circle" className="_gg-ico_kb73h_128 _gg-off_kb73h_599" />
                  <Ico id="gg-i-check" className="_gg-ico_kb73h_128 _gg-on_kb73h_596" />
                  {f.notAttending}
                </label>
              </fieldset>

              <div className="_gg-countwrap_kb73h_577">
                <label className="_gg-lbl_kb73h_575" htmlFor="rsvpCount">{f.countLabel}</label>
                <div className="_gg-stepper_kb73h_601">
                  <button type="button" aria-label="Kurangi jumlah tamu" onClick={dec}>−</button>
                  <span className="_gg-input_kb73h_579">
                    <Ico id="gg-i-users" />
                    <input
                      id="rsvpCount"
                      type="number"
                      min="1"
                      max="10"
                      value={count}
                      onChange={(e) => setCount(Math.min(10, Math.max(1, Number(e.target.value) || 1)))}
                    />
                  </span>
                  <button type="button" aria-label="Tambah jumlah tamu" onClick={inc}>+</button>
                </div>
              </div>

              <label className="_gg-field_kb73h_574" htmlFor="rsvpMessage">
                <span>{f.message}</span>
                <span className="_gg-input_kb73h_579">
                  <Ico id="gg-i-chat" />
                  <textarea
                    id="rsvpMessage"
                    placeholder={f.messagePlaceholder}
                    rows="3"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </span>
              </label>

              <button type="submit" className="_gg-submit_kb73h_604">
                <Ico id="gg-icon-kawung" />
                {rsvp.submit}
                <Ico id="gg-icon-kawung" />
              </button>
            </form>
          )}

          {submitted && (
            <div className="_gg-success_kb73h_615" tabIndex={-1}>
              <Ico id="gg-icon-melati" className="_gg-ico_kb73h_128 _gg-ico--lg_kb73h_129" />
              <h3>{rsvp.successTitle}</h3>
              <p>{rsvp.successText}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}