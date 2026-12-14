import { MessageCircle } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { businessWhatsApp } from '../../../data/contactPlaceholders.js'
import { buildWhatsAppUrl, defaultWhatsAppMessage } from '../../../utils/whatsapp.js'
import { buttonHover, buttonTap } from '../../../utils/motionVariants.js'
import './WhatsAppLink.css'

export function WhatsAppLink({ children = 'Chat on WhatsApp', className = '', message = defaultWhatsAppMessage }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.a
      className={`button whatsapp-link ${className}`.trim()}
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer"
      whileHover={reduceMotion ? undefined : buttonHover}
      whileTap={reduceMotion ? undefined : buttonTap}
      aria-label={`${children} at ${businessWhatsApp.display}`}
    >
      <MessageCircle size={16} aria-hidden="true" />
      {children}
    </motion.a>
  )
}
