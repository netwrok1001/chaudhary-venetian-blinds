import { motion } from 'framer-motion'
import { staggerItem } from '../../../utils/motionVariants.js'
import './StaggerItem.css'

export function StaggerItem({ as = 'div', children, className = '', ...props }) {
  const MotionElement = motion[as] || motion.div

  return (
    <MotionElement
      {...props}
      className={`stagger-item ${className}`.trim()}
      variants={staggerItem}
    >
      {children}
    </MotionElement>
  )
}
