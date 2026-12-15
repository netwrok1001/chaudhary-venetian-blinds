import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { primaryNavigation } from '../../../data/navigation.js'
import { useLocale } from '../../../hooks/useLocale.js'
import { motionDurations } from '../../../utils/motionVariants.js'
import { Button } from '../../common/Button/Button.jsx'
import { ShopMenu } from '../ShopMenu/ShopMenu.jsx'
import logo from '../../../assets/chaudhry-venetian-blinds-logo-90x90.png'
import './SiteHeader.css'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuButtonRef = useRef(null)
  const navigationRef = useRef(null)
  const { pathname } = useLocation()
  const { t } = useLocale()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!menuOpen || !window.matchMedia('(max-width: 760px)').matches) return undefined

    const previousOverflow = document.body.style.overflow
    const navigation = navigationRef.current
    document.body.style.overflow = 'hidden'
    navigation?.querySelector('a[href]')?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
        return
      }

      if (event.key !== 'Tab' || !navigation) return

      const focusableItems = Array.from(navigation.querySelectorAll('a[href], button:not([disabled])'))
      const firstItem = focusableItems[0]
      const lastItem = focusableItems[focusableItems.length - 1]

      if (!firstItem || !lastItem) return
      if (!navigation.contains(document.activeElement)) {
        event.preventDefault()
        firstItem.focus()
      } else if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault()
        lastItem.focus()
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault()
        firstItem.focus()
      }
    }

    function handleResize() {
      if (window.innerWidth > 760) setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  return (
    <>
      <div className="announcement-bar">{t('announcement')}</div>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <Link className="brand" to="/" aria-label="Chaudhary Venetian Blinds home">
          <img className="brand__logo" src={logo} alt="" width="38" height="38" />
          <span className="brand__name">CHAUDHARY <span>VENETIAN BLINDS</span></span>
        </Link>
        <button
          ref={menuButtonRef}
          className="site-header__menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <motion.span
            className="site-header__menu-icon"
            aria-hidden="true"
            initial={false}
            animate={{ rotate: menuOpen ? 90 : 0 }}
            transition={{ duration: reduceMotion ? 0 : motionDurations.micro }}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </motion.span>
        </button>
        <nav
          ref={navigationRef}
          id="primary-navigation"
          className={`site-header__navigation${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
            {primaryNavigation.map((item) => item.href === '/shop'
              ? <ShopMenu key={`${item.href}-${pathname}`} onNavigate={() => setMenuOpen(false)} />
              : (
                <NavLink
                  key={item.href}
                  className={({ isActive }) => isActive ? 'is-active' : ''}
                  to={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(item.key)}
                </NavLink>
              ))}
          <Button href="/request-quote" className="site-header__mobile-cta">
            {t('navigation.requestQuote')} <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
        </nav>
        <Button href="/request-quote" className="site-header__desktop-cta">
          {t('navigation.requestQuote')} <ArrowUpRight size={15} aria-hidden="true" />
        </Button>
      </header>
    </>
  )
}
