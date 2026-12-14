import { motion, useReducedMotion } from 'framer-motion'
import { buttonHover, buttonTap } from '../../../utils/motionVariants.js'
import { Button } from '../Button/Button.jsx'
import './AnimatedButton.css'

export function AnimatedButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={`animated-button ${className}`.trim()}
      whileHover={reduceMotion ? undefined : buttonHover}
      whileTap={reduceMotion ? undefined : buttonTap}
    >
      <Button href={href} onClick={onClick} variant={variant} type={type}>
        {children}
      </Button>
    </motion.div>
  )
}
