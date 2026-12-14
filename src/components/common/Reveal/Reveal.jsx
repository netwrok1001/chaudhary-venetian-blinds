import { RevealSection } from '../RevealSection/RevealSection.jsx'
import './Reveal.css'

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <RevealSection className={`reveal ${className}`.trim()} delay={delay}>
      {children}
    </RevealSection>
  )
}
