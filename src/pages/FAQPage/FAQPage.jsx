import { Accordion } from '../../components/common/Accordion/Accordion.jsx'
import { Button } from '../../components/common/Button/Button.jsx'
import { PageIntro } from '../../components/common/PageIntro/PageIntro.jsx'
import { faqGroups } from '../../data/demo/faqs.js'
import './FAQPage.css'

export function FAQPage() {
  return (
    <div className="faq-page">
      <PageIntro eyebrow="A few helpful answers" title="Frequently asked questions" description="Everything you need to know to start choosing blinds for your home." breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]} />
      <section className="faq-page__content content-wrap">
        {faqGroups.map((group) => (
          <section className="faq-page__group" key={group.title} aria-label={`${group.title} questions`}>
            <h2>{group.title}</h2>
            <Accordion items={group.items} />
          </section>
        ))}
        <div className="faq-page__contact"><div><p className="eyebrow">Still have a question?</p><h2>We’re happy to help.</h2></div><Button href="/contact" variant="secondary">Get in touch <span aria-hidden="true">↗</span></Button></div>
        <p className="faq-page__note">Catalogue, availability and service details should be confirmed with the business before ordering.</p>
      </section>
    </div>
  )
}
