import { Link } from 'react-router-dom'
import './Button.css'

export function Button({ children, href, onClick, variant = 'primary', type = 'button', className = '' }) {
  const classes = `button button--${variant} ${className}`.trim()

  if (href) {
    return <Link className={classes} to={href}>{children}</Link>
  }

  return <button className={classes} type={type} onClick={onClick}>{children}</button>
}
