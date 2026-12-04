import { editorial, reviews } from '../../content/storefront';

export function Reviews() {
  return <section id="reviews" className="section" aria-labelledby="reviews-heading">
    <div className="content editorial-stack">
      <h2 id="reviews-heading">{editorial.reviews}</h2>
      <p>{editorial.reviewDisclosure}</p>
      <div className="review-grid">
        {reviews.map(([number, quote, byline]) => <figure key={number}>
          <p className="label">{number}</p>
          <blockquote>{quote}</blockquote>
          <figcaption>{byline}</figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}
