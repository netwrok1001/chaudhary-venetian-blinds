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
          <p>We are able to come up with a state-of-the-art infrastructure, which is installed with all the essential amenities that are needed for offering an unmatched range of products. The premises aids us in handling the business related activities in a streamlined manner. Professionals appointed by us ensure to hold a healthy work environment in premises, by cordially working with each other. Along with this, the experts hired by us ensure to meet the assorted demands of clients, by maintaining a constant communication with them. In order to render maximum satisfaction to the clients, our personnel ensure to deliver the ordered consignment at clients' premises within the committed time frame. We export our products in all over the world.
With assistance and under the leadership of our<b> "Mr. Baldev Kumar Chaudhry / Ms Rani"</b>, we have reached the good and distinct position in this tough competitive industry. Their wise managerial skills, commendable knowledge, rich experience and transparent business dealings, we are able to win trust and confidence of our clients.</p>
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
      <section className="about-factsheet content-wrap">
        <div className="about-factsheet__intro">
          <p className="eyebrow">Company factsheet</p>
          <h2>A clear view of the business behind the finish.</h2>
        </div>
        <div className="about-factsheet__groups">
          {aboutContent.factsheet.map((group) => (
            <section key={group.title} className="about-factsheet__group">
              <h3>{group.title}</h3>
              <dl className="about-factsheet__list">
                {group.items.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </section>
      <section className="about-capabilities">
        <div className="content-wrap about-capabilities__grid">
          <div className="about-capabilities__copy">
            <p className="eyebrow">{aboutContent.infrastructure.eyebrow}</p>
            <h2>{aboutContent.infrastructure.title}</h2>
            <p>{aboutContent.infrastructure.description}</p>
          </div>
          <ul className="about-capabilities__list">
            {aboutContent.infrastructure.areas.map((area, index) => (
              <li key={area}><span>{String(index + 1).padStart(2, '0')}</span>{area}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="about-team content-wrap">
        <div className="about-team__copy">
          <p className="eyebrow">{aboutContent.team.eyebrow}</p>
          <h2>{aboutContent.team.title}</h2>
          <p>{aboutContent.team.description}</p>
        </div>
        <ul className="about-team__roles">
          {aboutContent.team.roles.map((role) => <li key={role}>{role}</li>)}
        </ul>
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
