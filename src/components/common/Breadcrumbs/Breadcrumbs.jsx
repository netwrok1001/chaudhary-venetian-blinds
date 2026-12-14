import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion.js'
import './Breadcrumbs.css'

export function Breadcrumbs({ items }) {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <motion.nav
      className="breadcrumbs"
      aria-label="Breadcrumb"
      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0.01 : 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {items.map((item, index) => (
        <span className="breadcrumbs__item" key={item.label}>
          {index > 0 && <span className="breadcrumbs__separator" aria-hidden="true">/</span>}
          {item.href && index < items.length - 1
            ? <Link to={item.href}>{item.label}</Link>
            : <span aria-current={index === items.length - 1 ? 'page' : undefined}>{item.label}</span>}
        </span>
      ))}
    </motion.nav>
  )
}
