import { Link } from 'react-router-dom'
import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { ColourSwatch } from '../../products/ColourSwatch/ColourSwatch.jsx'
import { colourOptions } from '../../../data/demo/colourOptions.js'
import './ColourSection.css'

export function ColourSection() {
  return (
    <section className="colour-section">
      <Reveal>
        <SectionHeading
          animated
          eyebrow="A palette for your home"
          title="Shop by colour"
          description="Choose a shade to explore compatible styles from the demonstration collection."
        />
      </Reveal>
      <div className="colour-section__grid">
        {colourOptions.map((colour, index) => (
          <Reveal delay={index * 0.03} key={colour.slug}>
            <Link className="colour-choice" to={`/shop?color=${colour.slug}`}>
              <ColourSwatch colour={colour} />
              <span>{colour.name}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
