import { RevealText } from '../RevealText/RevealText.jsx'
import './SectionHeading.css'

export function SectionHeading({ eyebrow, title, description, align = 'center', animated = false }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && (
        animated
          ? <RevealText as="p" className="section-heading__eyebrow" trigger="parent" delay={0.04}>{eyebrow}</RevealText>
          : <p className="section-heading__eyebrow">{eyebrow}</p>
      )}
      {animated
        ? <RevealText as="h2" className="section-heading__title" trigger="parent" delay={0.13}>{title}</RevealText>
        : <h2 className="section-heading__title">{title}</h2>
      }
      {description && (
        animated
          ? <RevealText as="p" className="section-heading__description" trigger="parent" delay={0.24}>{description}</RevealText>
          : <p className="section-heading__description">{description}</p>
      )}
    </div>
  )
}
