import { Art, Band, Head, Ico, OrnMini, Sep } from './Common'

export default function Events({ data }) {
  const { events } = data
  return (
    <>
      <section className="_gg-section_kb73h_364 _gg-section--events_kb73h_490 _gg-section--warm_kb73h_366 _gg-reveal_kb73h_494" id="events" data-gg-reveal="" aria-labelledby="eventsTitle">
        <Band pattern="parang" className="_gg-band_kb73h_300 _gg-band--edge_kb73h_491 _gg-band--edge-l_kb73h_492" />
        <Band pattern="parang" className="_gg-band_kb73h_300 _gg-band--edge_kb73h_491 _gg-band--edge-r_kb73h_493" />
        <Head id="eventsTitle" title={events.title} />
        <p className="_gg-lead_kb73h_365 _gg-r_kb73h_141">{events.lead}</p>
        <div className="_gg-events_kb73h_496">
          {events.items.map((ev, i) => (
            <article className="_gg-event_kb73h_496 _gg-r_kb73h_141" key={i}>
              <span className="_gg-event__no_kb73h_503" aria-hidden="true">{ev.roman}</span>
              <div className="_gg-event__art_kb73h_504" aria-hidden="true">
                <svg className="_gg-drawable_kb73h_672" viewBox="0 0 120 110" aria-hidden="true" focusable="false">
                  <use href={ev.icon} />
                </svg>
              </div>
              <span className="_gg-event__rule_kb73h_506" aria-hidden="true" />
              <div>
                <h3>{ev.name}</h3>
                <OrnMini />
                <p className="_gg-event__time_kb73h_510">
                  <Ico id="gg-icon-jam" />
                  <span>{ev.time}</span>
                </p>
                <p>{ev.date}</p>
                <p className="_gg-event__place_kb73h_513">{ev.place}</p>
                <p>{ev.address}</p>
                {/* <a className="_gg-pill_kb73h_515" href={ev.mapLink} target="_blank" rel="noopener noreferrer">
                  Lihat peta<Ico id="gg-icon-peta" />
                </a> */}
              </div>
              <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-event__fol_kb73h_514" viewBox="12 345 166 266" />
            </article>
          ))}
        </div>
        <div className="_gg-r_kb73h_141">
          <Art id="gg-roncean" className="_gg-roncean_kb73h_141" viewBox="0 0 640 80" />
        </div>
      </section>
      <Sep pattern="truntum" />
    </>
  )
}
