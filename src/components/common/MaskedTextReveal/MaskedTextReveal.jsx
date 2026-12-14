import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion.js'
import { maskedTextReveal, motionDurations, withMotionDelay } from '../../../utils/motionVariants.js'
import './MaskedTextReveal.css'

export function MaskedTextReveal({ children, className = '', delay = 0, duration = motionDurations.hero }) {
  const reduceMotion = usePrefersReducedMotion()
  const variants = duration === motionDurations.hero
    ? maskedTextReveal
    : {
        ...maskedTextReveal,
        visible: {
          ...maskedTextReveal.visible,
          transition: { ...maskedTextReveal.visible.transition, duration },
        },
      }

  return (
    <span className={`masked-text-reveal ${className}`.trim()}>
      <motion.span
        className="masked-text-reveal__content"
        variants={withMotionDelay(variants, reduceMotion ? 0 : delay)}
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
      >
        {children}
      </motion.span>
    </span>
  )
}
