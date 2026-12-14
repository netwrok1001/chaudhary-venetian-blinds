import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import './ProjectLightbox.css'

export function ProjectLightbox({ projects, activeIndex, onClose, onNavigate }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const touchStartX = useRef(null)
  const reduceMotion = useReducedMotion()
  const project = projects[activeIndex]
  const isOpen = Boolean(project)
  const [loadedIndex, setLoadedIndex] = useState(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(-1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(1)
      } else if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button:not(:disabled)')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, onNavigate])

  if (!project) return null

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(distance) > 48) onNavigate(distance > 0 ? -1 : 1)
  }

  const transition = reduceMotion
    ? { duration: 0.01 }
    : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }

  return (
    <motion.div
      className="project-lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transition}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="project-lightbox__dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title}, image ${activeIndex + 1} of ${projects.length}`}
        ref={dialogRef}
      >
        <header className="project-lightbox__header">
          <div className="project-lightbox__caption">
            <span>{project.category} · Inspiration</span>
            <h2>{project.title}</h2>
          </div>
          <div className="project-lightbox__tools">
            <span className="project-lightbox__count" aria-live="polite">{activeIndex + 1} / {projects.length}</span>
            <button className="project-lightbox__control project-lightbox__close" type="button" onClick={onClose} aria-label="Close image viewer" ref={closeButtonRef}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
        </header>
        <div
          className="project-lightbox__stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button className="project-lightbox__control project-lightbox__nav project-lightbox__nav--previous" type="button" onClick={() => onNavigate(-1)} aria-label="View previous image">
            <ArrowLeft size={22} aria-hidden="true" />
          </button>
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={`${activeIndex}-${project.image}`}
              className="project-lightbox__image"
              src={project.image}
              alt={`${project.title} — ${project.style}`}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.975 }}
              animate={{ opacity: loadedIndex === activeIndex ? 1 : 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.985 }}
              transition={transition}
              onLoad={() => setLoadedIndex(activeIndex)}
              onError={() => setLoadedIndex(activeIndex)}
              draggable="false"
            />
          </AnimatePresence>
          <button className="project-lightbox__control project-lightbox__nav project-lightbox__nav--next" type="button" onClick={() => onNavigate(1)} aria-label="View next image">
            <ArrowRight size={22} aria-hidden="true" />
          </button>
        </div>
        <footer className="project-lightbox__footer">
          <p>{project.description}</p>
          <span>{project.style}</span>
        </footer>
      </section>
    </motion.div>
  )
}
