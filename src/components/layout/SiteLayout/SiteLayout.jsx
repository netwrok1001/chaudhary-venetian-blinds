import { Suspense, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { WhatsAppButton } from '../../common/WhatsAppButton/WhatsAppButton.jsx'
import { SiteFooter } from '../SiteFooter/SiteFooter.jsx'
import { SiteHeader } from '../SiteHeader/SiteHeader.jsx'
import { getCanonicalUrl, getPageMetadata } from '../../../utils/getPageMetadata.js'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion.js'
import './SiteLayout.css'

export function SiteLayout() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const { title, description, robots } = getPageMetadata(pathname)
  const canonicalUrl = getCanonicalUrl(pathname)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        {robots && <meta name="robots" content={robots} />}
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
        <meta property="og:site_name" content="Chaudhary Vatican Blinds" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Helmet>
      <div className="site-shell">
        <SiteHeader />
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={pathname}
            className="site-main"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -3 }}
            transition={{
              opacity: { duration: reduceMotion ? 0.01 : 0.2, ease: 'easeOut' },
              y: { duration: reduceMotion ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <Suspense fallback={null}>{outlet}</Suspense>
          </motion.main>
        </AnimatePresence>
        <SiteFooter />
        <WhatsAppButton />
      </div>
    </>
  )
}
