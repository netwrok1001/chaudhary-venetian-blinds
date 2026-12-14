import { motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, Hammer, Ruler, SwatchBook } from 'lucide-react'
import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { ImageReveal } from '../../common/ImageReveal/ImageReveal.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { RevealText } from '../../common/RevealText/RevealText.jsx'
import { StaggerContainer } from '../../common/StaggerContainer/StaggerContainer.jsx'
import { StaggerItem } from '../../common/StaggerItem/StaggerItem.jsx'
import { processSteps } from '../../../data/demo/homeContent.js'
import { imageReveal, stepNumberReveal, timelineLineHorizontal, timelineLineVertical } from '../../../utils/motionVariants.js'
import './ProcessSection.css'

const processIcons = {
  calendar: CalendarDays,
  palette: SwatchBook,
  ruler: Ruler,
  installation: Hammer,
}

export function ProcessSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="process-section">
      <Reveal>
        <SectionHeading
          animated
          eyebrow="A simple, considered journey"
          title="Our working process"
          description="Clear steps from first conversation to a finished window."
        />
      </Reveal>
      <div className="process-section__journey">
        <div className="process-section__timeline" aria-hidden="true">
          <motion.span
            className="process-section__timeline-fill process-section__timeline-fill--horizontal"
            variants={timelineLineHorizontal}
            initial={reduceMotion ? false : 'hidden'}
            whileInView={!reduceMotion ? 'visible' : undefined}
            viewport={{ once: true, amount: 0.25 }}
          />
          <motion.span
            className="process-section__timeline-fill process-section__timeline-fill--vertical"
            variants={timelineLineVertical}
            initial={reduceMotion ? false : 'hidden'}
            whileInView={!reduceMotion ? 'visible' : undefined}
            viewport={{ once: true, amount: 0.25 }}
          />
        </div>
        <StaggerContainer as="ol" className="process-section__grid" amount={0.12}>
          {processSteps.map((step) => {
            const Icon = processIcons[step.icon]
            return (
              <StaggerItem as="li" className="process-card" key={step.number}>
                <motion.span className="process-card__number" variants={stepNumberReveal}>{step.number}</motion.span>
                <ImageReveal className="process-card__image" trigger="parent" variants={imageReveal}>
                  <img src={step.image} alt={`Illustrative interior for ${step.title.toLowerCase()}`} loading="lazy" />
                  <span className="process-card__icon"><Icon size={21} strokeWidth={1.5} aria-hidden="true" /></span>
                </ImageReveal>
                <RevealText as="h3" trigger="parent" delay={0.08}>{step.title}</RevealText>
                <RevealText as="p" trigger="parent" delay={0.16}>{step.description}</RevealText>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
