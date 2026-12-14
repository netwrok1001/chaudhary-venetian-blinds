import { motion, useReducedMotion } from 'framer-motion'
import { textReveal, withMotionDelay } from '../../../utils/motionVariants.js'
import './RevealText.css'

export function RevealText({
  as = 'span',
  children,
  className = '',
  delay = 0,
  amount = 0.16,
  trigger = 'view',
  variants = textReveal,
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const MotionElement = motion[as] || motion.span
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
      className={`reveal-text${as === 'span' ? ' reveal-text--inline' : ''} ${className}`.trim()}
      variants={delayedVariants}
      {...revealProps}
    >
      {children}
    </MotionElement>
  )
}
