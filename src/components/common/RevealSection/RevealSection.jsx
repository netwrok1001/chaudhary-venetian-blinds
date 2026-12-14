import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, withMotionDelay } from '../../../utils/motionVariants.js'
import './RevealSection.css'

export function RevealSection({
  as = 'div',
  children,
  className = '',
  delay = 0,
  variants = fadeUp,
  trigger = 'view',
  amount = 0.16,
  once = true,
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const MotionElement = motion[as] || motion.div
  const delayedVariants = withMotionDelay(variants, delay)
  const isMountReveal = trigger === 'mount'
  const revealProps = trigger === 'parent'
    ? {}
    : {
        initial: reduceMotion ? false : 'hidden',
        animate: !reduceMotion && isMountReveal ? 'visible' : undefined,
        whileInView: !reduceMotion && !isMountReveal ? 'visible' : undefined,
        viewport: { once, amount },
      }

  return (
    <MotionElement
      {...props}
      className={`reveal-section ${className}`.trim()}
      variants={delayedVariants}
      {...revealProps}
    >
      {children}
    </MotionElement>
  )
}
