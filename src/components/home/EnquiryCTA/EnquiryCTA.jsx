import { MotionButton } from '../../common/MotionButton/MotionButton.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { WhatsAppLink } from '../../common/WhatsAppLink/WhatsAppLink.jsx'
import './EnquiryCTA.css'

export function EnquiryCTA() {
  return (
    <section className="enquiry-cta">
      <Reveal className="enquiry-cta__content">
        <p className="eyebrow">Make your space feel like yours</p>
        <h2>Let’s Find the Perfect Blinds for Your Space.</h2>
        <p>Tell us what you have in mind and get started with a personal quote.</p>
        <div className="enquiry-cta__actions">
          <MotionButton href="/request-quote" variant="light">Request a Free Quote <span aria-hidden="true">↗</span></MotionButton>
          <WhatsAppLink className="enquiry-cta__whatsapp">Chat on WhatsApp</WhatsAppLink>
        </div>
        <span className="enquiry-cta__note">Review the prefilled message in WhatsApp before sending.</span>
      </Reveal>
    </section>
  )
}
