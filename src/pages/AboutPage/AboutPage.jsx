import { ArrowUpRight } from 'lucide-react'
import { Button } from '../../components/common/Button/Button.jsx'
import { PageIntro } from '../../components/common/PageIntro/PageIntro.jsx'
import { WhatsAppLink } from '../../components/common/WhatsAppLink/WhatsAppLink.jsx'
import { aboutContent } from '../../data/aboutContent.js'
import './AboutPage.css'

export function AboutPage() {
  return (
    <div className="about-page">
      <PageIntro
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.title}
        description={aboutContent.introduction}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Our story' }]}
      />
      <section className="about-story content-wrap">
        <figure className="about-story__image">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" alt="Illustrative warm, modern home interior" />
          <figcaption>Illustrative interior photography.</figcaption>
        </figure>
        <div className="about-story__copy">
          <p className="eyebrow">The way we approach a window</p>
          <h2>Beautifully practical. Personal by design.</h2>
          <p>{aboutContent.introduction}</p>
          <p>{aboutContent.quality}</p>
          <div className="about-story__actions">
            <Button href="/request-quote">Request a consultation <ArrowUpRight size={15} aria-hidden="true" /></Button>
            <WhatsAppLink>Ask us on WhatsApp</WhatsAppLink>
          </div>
        </div>
      </section>
      <section className="about-values">
        <div className="content-wrap about-values__grid">
          {aboutContent.approach.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="about-page__applications content-wrap">
        <div>
          <p className="eyebrow">Spaces and projects</p>
          <h2>Window solutions for homes and workplaces.</h2>
        </div>
        <div>
          <p>Explore residential and commercial applications, including office and hospitality settings. Product suitability, fitting options and service availability depend on the project and should be confirmed before proceeding.</p>
          <p>{aboutContent.market}</p>
          <Button href="/projects" variant="secondary">Explore inspiration <ArrowUpRight size={15} aria-hidden="true" /></Button>
        </div>
      </section>
    </div>
  )
}
