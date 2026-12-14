import { AnimatedButton } from '../../common/AnimatedButton/AnimatedButton.jsx'
import { ImageReveal } from '../../common/ImageReveal/ImageReveal.jsx'
import { RevealSection } from '../../common/RevealSection/RevealSection.jsx'
import { RevealText } from '../../common/RevealText/RevealText.jsx'
import { StaggerContainer } from '../../common/StaggerContainer/StaggerContainer.jsx'
import { StaggerItem } from '../../common/StaggerItem/StaggerItem.jsx'
import { whyChooseUs } from '../../../data/demo/homeContent.js'
import { fadeIn, fadeRight } from '../../../utils/motionVariants.js'
import './AboutSection.css'

export function AboutSection() {
  return (
    <section className="about-section">
      <ImageReveal className="about-section__visual">
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
          alt="Quiet, light-filled interior with soft neutral window treatments"
          loading="lazy"
        />
      </ImageReveal>
      <RevealSection className="about-section__copy" variants={fadeRight}>
        <RevealText as="p" className="eyebrow" trigger="parent" variants={fadeIn} delay={0.02}>Chaudhary Vatican Blinds</RevealText>
        <RevealText as="h2" trigger="parent" delay={0.11}>Considered window solutions, made for your space.</RevealText>
        <RevealText as="p" className="about-section__intro" trigger="parent" delay={0.2}>
          We bring together thoughtful materials, custom measurements and attentive service to help you find a finish that feels at home.
        </RevealText>
        <StaggerContainer as="ul" trigger="parent" delay={0.3} className="about-section__features">
          {whyChooseUs.map((item) => <StaggerItem as="li" key={item}>{item}</StaggerItem>)}
        </StaggerContainer>
        <RevealSection trigger="parent" delay={0.58} className="about-section__cta">
          <AnimatedButton href="/request-quote" variant="secondary">Book a consultation <span aria-hidden="true">↗</span></AnimatedButton>
        </RevealSection>
      </RevealSection>
    </section>
  )
}
