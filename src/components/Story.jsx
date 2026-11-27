import { Art, Band, Head, Ico, Sidedeco } from './Common'

export default function Story({ data }) {
  const { story } = data
  return (
    <section className="_gg-section_kb73h_364 _gg-section--story_kb73h_895 _gg-reveal_kb73h_494" id="story" data-gg-reveal="" aria-labelledby="storyTitle">
      <Sidedeco />
      <Head id="storyTitle" title={story.title} />
      <ol className="_gg-story_kb73h_469">
        {story.items.map((item, i) => (
          <li className="_gg-r_kb73h_141" key={i}>
            <span className="_gg-story__node_kb73h_472" aria-hidden="true">
              <Ico id="gg-truntum" />
            </span>
            <article className="_gg-story__card_kb73h_475">
              <Band pattern="sido" className="_gg-band_kb73h_300 _gg-story__band_kb73h_478" />
              <div className="_gg-story__body_kb73h_479">
                <p className="_gg-story__year_kb73h_480" aria-hidden="true">{item.year}</p>
                <time>{item.year}</time>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <Art id="gg-cv-foliage" className="_gg-art_kb73h_299 _gg-story__fol_kb73h_485" viewBox="12 345 166 266" />
            </article>
          </li>
        ))}
      </ol>
      <div className="_gg-story__end_kb73h_486 _gg-r_kb73h_141" aria-hidden="true">
        <Art id="gg-cv-pendopo" className="_gg-art_kb73h_299 _gg-story__pendopo_kb73h_487" viewBox="143 506 114 104" />
      </div>
    </section>
  )
}