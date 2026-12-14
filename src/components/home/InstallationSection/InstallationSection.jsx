import { AnimatedButton } from '../../common/AnimatedButton/AnimatedButton.jsx'
import { ImageReveal } from '../../common/ImageReveal/ImageReveal.jsx'
import { RevealSection } from '../../common/RevealSection/RevealSection.jsx'
import { RevealText } from '../../common/RevealText/RevealText.jsx'
import { StaggerContainer } from '../../common/StaggerContainer/StaggerContainer.jsx'
import { StaggerItem } from '../../common/StaggerItem/StaggerItem.jsx'
import { installationBenefits } from '../../../data/demo/homeContent.js'
import { fadeIn, fadeLeft, imageRevealFromRight } from '../../../utils/motionVariants.js'
import './InstallationSection.css'

export function InstallationSection() {
  return (
    <section className="installation-section">
      <RevealSection className="installation-section__copy" variants={fadeLeft}>
        <RevealText as="p" className="eyebrow" trigger="parent" variants={fadeIn} delay={0.02}>From measurement to finishing touch</RevealText>
        <RevealText as="h2" trigger="parent" delay={0.11}>Why choose our installation service</RevealText>
        <RevealText as="p" trigger="parent" delay={0.2}>
          Thoughtful guidance and careful fitting help bring your selected window treatment together. Confirm local availability and service details when you enquire.
        </RevealText>
        <StaggerContainer as="ul" trigger="parent" delay={0.3} className="installation-section__benefits">
          {installationBenefits.map((benefit) => <StaggerItem as="li" key={benefit}>{benefit}</StaggerItem>)}
        </StaggerContainer>
        <RevealSection trigger="parent" delay={0.58} className="installation-section__cta">
          <AnimatedButton href="/request-quote" variant="secondary">Ask about installation <span aria-hidden="true">↗</span></AnimatedButton>
        </RevealSection>
      </RevealSection>
      <ImageReveal className="installation-section__visual" variants={imageRevealFromRight}>
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"
          alt="Finished interior with a neat, tailored window treatment"
          loading="lazy"
        />
      </ImageReveal>
    </section>
  )
}
