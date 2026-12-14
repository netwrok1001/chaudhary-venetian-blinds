import { Link } from 'react-router-dom'
import { Accordion } from '../../common/Accordion/Accordion.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { faqs } from '../../../data/demo/faqs.js'
import './FAQSection.css'

export function FAQSection() {
  return (
    <section className="home-faq-section">
      <Reveal>
        <SectionHeading
          animated
          eyebrow="Good to know"
          title="Frequently asked questions"
          description="A few helpful starting points as you consider blinds for your space."
        />
      </Reveal>
      <Reveal className="home-faq-section__content">
        <Accordion items={faqs} />
        <Link className="text-link" to="/faq">Explore all FAQs <span aria-hidden="true">→</span></Link>
      </Reveal>
    </section>
  )
}
