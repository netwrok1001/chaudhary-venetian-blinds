import { motion, useReducedMotion } from 'framer-motion'
import { imageReveal, withMotionDelay } from '../../../utils/motionVariants.js'
import './ImageReveal.css'

export function ImageReveal({
  as = 'div',
  children,
  className = '',
  amount = 0.14,
  delay = 0,
  trigger = 'view',
  variants = imageReveal,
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
        viewport: { once: true, amount },
      }

  return (
    <MotionElement
      {...props}
      className={`image-reveal ${className}`.trim()}
      variants={delayedVariants}
      {...revealProps}
    >
      {children}
    </MotionElement>
  )
}
