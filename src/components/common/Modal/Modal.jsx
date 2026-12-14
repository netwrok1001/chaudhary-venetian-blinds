import { useEffect } from 'react'
import './Modal.css'

export function Modal({ open, onClose, title, children, className = '', backdropClassName = '' }) {
  useEffect(() => {
    if (!open) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className={`modal-backdrop ${backdropClassName}`.trim()} onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className={`modal ${className}`.trim()} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal__close" type="button" aria-label="Close dialog" onClick={onClose}>×</button>
        <h2 id="modal-title">{title}</h2>
        {children}
      </section>
    </div>
  )
}
