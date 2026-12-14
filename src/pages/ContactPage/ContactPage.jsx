import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { PageIntro } from '../../components/common/PageIntro/PageIntro.jsx'
import { WhatsAppLink } from '../../components/common/WhatsAppLink/WhatsAppLink.jsx'
import { EnquiryForm } from '../../components/forms/EnquiryForm/EnquiryForm.jsx'
import { businessWhatsApp, contactPlaceholders } from '../../data/contactPlaceholders.js'
import './ContactPage.css'

export function ContactPage() {
  return (
    <div className="contact-page">
      <PageIntro
        eyebrow="We’re here to help"
        title="Let’s talk about your windows"
        description="Share a little about your space and what you have in mind. We’ll help you explore the next steps."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />
      <section className="contact-page__content content-wrap">
        <div className="contact-page__intro">
          <p className="eyebrow">A helpful first step</p>
          <h2>Tell us what you’re looking for.</h2>
          <p>Whether you know exactly what you want or are just starting to explore, share your requirements and preferred way to continue.</p>
          <div className="contact-page__details">
            <div><Phone size={17} aria-hidden="true" /><span>Phone</span><a href={`tel:+${businessWhatsApp.number}`}>{contactPlaceholders.phone}</a></div>
            <div><Mail size={17} aria-hidden="true" /><span>Email</span><p>{contactPlaceholders.email}</p></div>
            <div><Clock3 size={17} aria-hidden="true" /><span>Working hours</span><p>{contactPlaceholders.hours}</p></div>
          </div>
          <div className="contact-page__whatsapp">
            <WhatsAppLink message="Hello, I would like to discuss a window blinds enquiry.">Chat on WhatsApp</WhatsAppLink>
          </div>
          <div className="contact-page__map" aria-label="Location information, map pending">
            <MapPin size={22} aria-hidden="true" />
            <div>
              <h3>{contactPlaceholders.location}</h3>
              <p>{contactPlaceholders.address}</p>
              <span>Map placeholder — exact location has not been confirmed.</span>
            </div>
          </div>
        </div>
        <div className="contact-page__form">
          <p className="eyebrow">Send an enquiry draft</p>
          <EnquiryForm />
        </div>
      </section>
    </div>
  )
}
