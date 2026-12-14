import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { testimonials } from '../../../data/demo/testimonials.js'
import './ReviewsSection.css'

export function ReviewsSection() {
  return (
    <section className="reviews-section">
      <Reveal>
        <SectionHeading
          animated
          eyebrow="Customer stories"
          title="Thoughtful details make a difference"
          description="Sample testimonials are shown until verified customer reviews are supplied."
        />
      </Reveal>
      <div className="reviews-section__grid">
        {testimonials.map((review, index) => (
          <Reveal delay={index * 0.05} key={`${review.name}-${index}`}>
            <figure className="review-card">
              <span className="review-card__demo">Demonstration · not a verified review</span>
              <span className="review-card__rating" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}
              </span>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                <strong>{review.name}</strong>
                <span>{review.location}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
