import { motion, useReducedMotion } from 'framer-motion'
import { staggerContainer, withMotionDelay } from '../../../utils/motionVariants.js'
import './StaggerContainer.css'

export function StaggerContainer({
  as = 'div',
  children,
  className = '',
  amount = 0.12,
  delay = 0,
  trigger = 'view',
  ...props
}) {
  const reduceMotion = useReducedMotion()
  const MotionElement = motion[as] || motion.div
  const delayedVariants = withMotionDelay(staggerContainer, delay)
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
      className={`stagger-container ${className}`.trim()}
      variants={delayedVariants}
      {...revealProps}
    >
      {children}
    </MotionElement>
  )
}
