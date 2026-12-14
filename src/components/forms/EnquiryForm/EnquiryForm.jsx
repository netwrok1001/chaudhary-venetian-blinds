import { useState } from 'react'
import { WhatsAppLink } from '../../common/WhatsAppLink/WhatsAppLink.jsx'
import { buildLeadMessage } from '../../../utils/whatsapp.js'
import './EnquiryForm.css'

export function EnquiryForm({ compact = false, defaultInterest = '', defaultMessage = '' }) {
  const [submissionMessage, setSubmissionMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    setSubmissionMessage(buildLeadMessage('Hello, I would like to enquire about Chaudhary Vatican Blinds.', {
      Name: formData.get('name'),
      Email: formData.get('email'),
      Phone: formData.get('phone'),
      Interest: formData.get('interest'),
      Message: formData.get('message'),
    }))
  }

  if (submissionMessage) {
    return (
      <div className="enquiry-success" role="status">
        <h3>Your enquiry draft is ready.</h3>
        <p>This preview has not sent or stored your details. Continue in WhatsApp if you would like to send this message to the business.</p>
        <WhatsAppLink message={submissionMessage}>Open WhatsApp to send</WhatsAppLink>
        <button className="enquiry-success__reset" type="button" onClick={() => setSubmissionMessage('')}>Start another enquiry</button>
      </div>
    )
  }

  return (
    <form className={`enquiry-form${compact ? ' enquiry-form--compact' : ''}`} onSubmit={handleSubmit}>
      <div className="enquiry-form__row">
        <label>
          Full name
          <input name="name" autoComplete="name" required placeholder="Name" />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        </label>
      </div>
      <div className="enquiry-form__row">
        <label>
          Phone number <span>(optional)</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="Your number" />
        </label>
        <label>
          What are you interested in?
          <select name="interest" defaultValue={defaultInterest}>
            <option value="" disabled>Select a blind style</option>
            <option>Zebra Blinds</option>
            <option>Roller Blinds</option>
            <option>Vertical Blinds</option>
            <option>Wooden Blinds</option>
            <option>Roman Blinds</option>
            <option>Motorized Blinds</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      {!compact && (
        <label>
          Tell us a little about your space
          <textarea name="message" rows="4" defaultValue={defaultMessage} placeholder="Rooms, windows, preferred colours or anything else we should know" />
        </label>
      )}
      <button className="button button--primary enquiry-form__submit" type="submit">
        Send enquiry <span aria-hidden="true">↗</span>
      </button>
    </form>
  )
}
