import { businessWhatsApp } from '../../../data/contactPlaceholders.js'
import { buildWhatsAppUrl, defaultWhatsAppMessage } from '../../../utils/whatsapp.js'
import './WhatsAppButton.css'

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-button"
      href={buildWhatsAppUrl(defaultWhatsAppMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Start a WhatsApp enquiry at ${businessWhatsApp.display}`}
    >
      <span className="whatsapp-button__mark" aria-hidden="true">wa</span>
      <span className="whatsapp-button__label">Chat with us</span>
    </a>
  )
}
