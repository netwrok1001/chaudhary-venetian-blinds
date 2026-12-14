import { AnimatedButton } from '../AnimatedButton/AnimatedButton.jsx'
import './MotionButton.css'

export function MotionButton({ className = '', ...props }) {
  return <AnimatedButton className={`motion-button ${className}`.trim()} {...props} />
}
