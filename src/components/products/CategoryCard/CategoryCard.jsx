import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ImageReveal } from '../../common/ImageReveal/ImageReveal.jsx'
import { cardHover } from '../../../utils/motionVariants.js'
import './CategoryCard.css'

const MotionLink = motion.create(Link)

export function CategoryCard({ category }) {
  const reduceMotion = useReducedMotion()

  return (
    <MotionLink
      className="category-card"
      to={`/shop/${category.slug}`}
      whileHover={reduceMotion ? undefined : cardHover}
    >
      <ImageReveal className="category-card__image-wrap" trigger="parent">
        <img className="category-card__image" src={category.image} alt={`${category.name} in a considered home interior`} loading="lazy" />
      </ImageReveal>
      <div className="category-card__copy">
        <div>
          <h3>{category.name}</h3>
          <p>{category.description}</p>
        </div>
        <span className="category-card__arrow">Explore <span aria-hidden="true">↗</span></span>
      </div>
    </MotionLink>
  )
}
