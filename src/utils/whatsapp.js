import { businessWhatsApp } from '../data/contactPlaceholders.js'

export const defaultWhatsAppMessage = 'Hello, I would like to enquire about made-to-measure blinds.'

export function buildWhatsAppUrl(message = defaultWhatsAppMessage) {
  return `https://wa.me/${businessWhatsApp.number}?text=${encodeURIComponent(message)}`
}

export function buildLeadMessage(heading, fields) {
  const details = Object.entries(fields)
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim())
    .map(([label, value]) => `${label}: ${String(value).trim()}`)

  return [heading, ...details].join('\n')
}
