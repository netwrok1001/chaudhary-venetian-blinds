import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { WhatsAppLink } from '../../common/WhatsAppLink/WhatsAppLink.jsx'
import { outdoorProducts } from '../../../data/outdoorProducts.js'
import { buttonHover, buttonTap, cardHover, imageReveal, withMotionDelay } from '../../../utils/motionVariants.js'
import './OutdoorShadingSection.css'

export function OutdoorShadingSection() {
  const reduceMotion = useReducedMotion()
  const scrollRef = { current: null }

  const scrollProducts = (direction) => {
    scrollRef.current?.scrollBy({
      left: direction * scrollRef.current.clientWidth * 0.78,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section id="outdoor-shading" className="outdoor-shading-section" aria-label="Outdoor shading and weather protection">
      <Reveal>
        <SectionHeading
          animated
          eyebrow="Outdoor collection"
          title="Outdoor shading & weather protection"
          description="Discover stylish outdoor shading solutions designed to bring comfort, shade and functionality to terraces, balconies, gardens and commercial spaces."
        />
      </Reveal>

      <div className="outdoor-shading-section__controls" aria-label="Outdoor product carousel controls">
        <button type="button" className="outdoor-shading-section__arrow" onClick={() => scrollProducts(-1)} aria-label="View previous outdoor products">
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" className="outdoor-shading-section__arrow" onClick={() => scrollProducts(1)} aria-label="View next outdoor products">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="outdoor-shading-section__viewport" ref={(element) => { scrollRef.current = element }} tabIndex="0" aria-label="Outdoor shading products">
        <div className="outdoor-shading-section__track">
          {outdoorProducts.map((product, index) => (
            <motion.article
              className="outdoor-product-card"
              key={product.id}
              whileHover={reduceMotion ? undefined : cardHover}
              initial={reduceMotion ? false : 'hidden'}
              whileInView={reduceMotion ? undefined : 'visible'}
              viewport={{ once: true, amount: 0.16 }}
              variants={withMotionDelay(imageReveal, index * 0.06)}
            >
              <div className="outdoor-product-card__image-wrap">
                <img src={product.image} alt={product.alt} loading="lazy" width="720" height="520" />
                <span className="outdoor-product-card__placeholder-note">Image placeholder</span>
              </div>
              <div className="outdoor-product-card__details">
                <p className="outdoor-product-card__category">{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <WhatsAppLink
                  className="outdoor-product-card__enquire"
                  message={`Hello, I am interested in your ${product.name}. Please share the available options and details.`}
                >{`Enquire about ${product.name}`}</WhatsAppLink>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
