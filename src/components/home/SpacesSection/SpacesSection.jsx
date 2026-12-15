import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ImageReveal } from '../../common/ImageReveal/ImageReveal.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { RevealText } from '../../common/RevealText/RevealText.jsx'
import { StaggerContainer } from '../../common/StaggerContainer/StaggerContainer.jsx'
import { StaggerItem } from '../../common/StaggerItem/StaggerItem.jsx'
import { spaces } from '../../../data/demo/homeContent.js'
import { imageReveal } from '../../../utils/motionVariants.js'
import './SpacesSection.css'

export function SpacesSection() {
  return (
    <section className="spaces-section">
      <Reveal>
        <SectionHeading
          animated
          eyebrow="For every room"
          title="Blinds for every space"
          description="Start with the room. Find window solutions shaped around how you use it."
        />
      </Reveal>
      <StaggerContainer className="spaces-section__grid" amount={0.1}>
        {spaces.map((space, index) => (
          <StaggerItem className="spaces-section__item" key={space.slug}>
            {space.href
              ? <a className="space-card" href={space.href}>
                  <ImageReveal as="span" className="space-card__image" trigger="parent" variants={imageReveal} delay={(index % 4) * 0.04}>
                    <img src={space.image} alt={`${space.name} interior inspiration`} loading="lazy" />
                  </ImageReveal>
                  <span className="space-card__shade" aria-hidden="true" />
                  <RevealText as="span" className="space-card__name" trigger="parent" delay={0.12}>{space.name}</RevealText>
                  <ArrowUpRight className="space-card__arrow" size={18} aria-hidden="true" />
                </a>
              : <Link className="space-card" to={`/shop?space=${space.slug}`}>
                  <ImageReveal as="span" className="space-card__image" trigger="parent" variants={imageReveal} delay={(index % 4) * 0.04}>
                    <img src={space.image} alt={`${space.name} interior inspiration`} loading="lazy" />
                  </ImageReveal>
                  <span className="space-card__shade" aria-hidden="true" />
                  <RevealText as="span" className="space-card__name" trigger="parent" delay={0.12}>{space.name}</RevealText>
                  <ArrowUpRight className="space-card__arrow" size={18} aria-hidden="true" />
                </Link>}
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
