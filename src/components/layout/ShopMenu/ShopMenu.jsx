import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { categories } from '../../../data/demo/categories.js'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion.js'
import './ShopMenu.css'

export function ShopMenu({ onNavigate }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const triggerRef = useRef(null)
  const firstCategoryRef = useRef(null)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!open) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        if (window.matchMedia('(min-width: 761px)').matches) triggerRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const handleTriggerKeyDown = (event) => {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    setOpen(true)
    window.requestAnimationFrame(() => firstCategoryRef.current?.focus())
  }

  return (
    <div
      className={`shop-menu${open ? ' is-open' : ''}`}
      ref={menuRef}
      onMouseEnter={() => {
        if (window.matchMedia('(min-width: 761px)').matches) setOpen(true)
      }}
      onMouseLeave={() => {
        if (window.matchMedia('(min-width: 761px)').matches && !menuRef.current?.contains(document.activeElement)) setOpen(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="shop-menu__primary">
        <NavLink className={({ isActive }) => `site-header__shop-link${isActive ? ' is-active' : ''}`} to="/shop" onClick={onNavigate}>
          Shop
        </NavLink>
        <button
          ref={triggerRef}
          className="shop-menu__toggle"
          type="button"
          aria-label="Browse blind categories"
          aria-expanded={open}
          onClick={(event) => {
            const isDesktopPointer = window.matchMedia('(min-width: 761px)').matches && event.detail > 0
            setOpen((current) => isDesktopPointer ? true : !current)
          }}
          onKeyDown={handleTriggerKeyDown}
        >
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="shop-categories-menu"
            className="shop-menu__dropdown"
            role="group"
            aria-label="Blind categories"
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {categories.map((category, index) => (
              <NavLink
                key={category.slug}
                ref={index === 0 ? firstCategoryRef : undefined}
                to={`/shop/${category.slug}`}
                onClick={onNavigate}
              >
                {category.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
