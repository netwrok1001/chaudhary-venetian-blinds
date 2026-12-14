import { ImageReveal } from '../../common/ImageReveal/ImageReveal.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { MotionButton } from '../../common/MotionButton/MotionButton.jsx'
import { WhatsAppLink } from '../../common/WhatsAppLink/WhatsAppLink.jsx'
import { imageReveal } from '../../../utils/motionVariants.js'
import './ConsultationBanner.css'

export function ConsultationBanner() {
  return (
    <section className="consultation-banner">
      <ImageReveal
        as="img"
        className="consultation-banner__image"
        variants={imageReveal}
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85"
        alt=""
        loading="lazy"
      />
      <div className="consultation-banner__shade" aria-hidden="true" />
      <Reveal className="consultation-banner__content">
        <p className="eyebrow">Free measurement and consultation</p>
        <h2>Your Perfect Blinds Start With the Right Measurements.</h2>
        <p>Talk through your windows, explore your options and get guidance on the next step. Availability is confirmed when you enquire.</p>
        <div className="consultation-banner__actions">
          <MotionButton href="/request-quote" variant="light">Book your free consultation <span aria-hidden="true">↗</span></MotionButton>
          <WhatsAppLink className="consultation-banner__whatsapp">Chat on WhatsApp</WhatsAppLink>
        </div>
        <span className="consultation-banner__note">Review the prefilled message in WhatsApp before sending.</span>
      </Reveal>
    </section>
  )
}
