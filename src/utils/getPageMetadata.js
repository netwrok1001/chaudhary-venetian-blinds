import { businessProfile } from '../data/businessProfile.js'
import { categories } from '../data/demo/categories.js'

const brandName = businessProfile.brandName

const defaultMetadata = {
  title: `${brandName} | Made for your home`,
  description: 'Explore considered window blind styles for homes and projects in Mumbai, Maharashtra. Discover made-to-measure solutions and request a tailored quote.',
}

const routeMetadata = {
  '/': defaultMetadata,
  '/shop': {
    title: 'Shop Blinds | Chaudhary Vatican Blinds',
    description: 'Explore illustrative made-to-measure blind styles for homes and businesses in Mumbai, Maharashtra, and request a tailored quote.',
  },
  '/about': {
    title: 'Our Story | Chaudhary Vatican Blinds',
    description: 'Discover the considered approach to premium window blinds and interior window solutions for residential and commercial spaces.',
  },
  '/projects': {
    title: 'Projects | Chaudhary Vatican Blinds',
    description: 'Browse illustrative residential, commercial, office and hospitality window styling inspiration.',
  },
  '/contact': {
    title: 'Contact | Chaudhary Vatican Blinds',
    description: 'Contact Chaudhary Vatican Blinds about window solutions in Mumbai, Maharashtra, or start an enquiry on WhatsApp.',
  },
  '/request-quote': {
    title: 'Request a Quote | Chaudhary Vatican Blinds',
    description: 'Share your window and project requirements to prepare a made-to-measure blinds quote enquiry.',
  },
  '/faq': {
    title: 'FAQs | Chaudhary Vatican Blinds',
    description: 'Answers to common questions about made-to-measure blinds.',
  },
}

export function getPageMetadata(pathname) {
  if (routeMetadata[pathname]) return routeMetadata[pathname]
  if (pathname.startsWith('/shop/')) {
    const categorySlug = pathname.slice('/shop/'.length)
    const category = categories.find((item) => item.slug === categorySlug)

    if (!category) {
      return {
        title: `Collection not found | ${brandName}`,
        description: 'This blind collection could not be found. Browse all available style categories.',
        robots: 'noindex,follow',
      }
    }

    return {
      title: `${category.name} | ${brandName}`,
      description: `${category.description} Explore illustrative ${category.name.toLowerCase()} styles for Mumbai homes and projects.`,
    }
  }
  if (pathname.startsWith('/product/')) {
    return { ...routeMetadata['/shop'], title: `Product | ${routeMetadata['/shop'].title}` }
  }
  return {
    title: `Page not found | ${brandName}`,
    description: 'The page could not be found. Browse made-to-measure blind styles and window solutions.',
    robots: 'noindex,follow',
  }
}

export function getCanonicalUrl(pathname) {
  const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.trim()
  if (!configuredSiteUrl) return null

  try {
    const siteUrl = new URL(configuredSiteUrl)
    if (!['http:', 'https:'].includes(siteUrl.protocol)) return null
    return new URL(pathname, `${siteUrl.origin}/`).href
  } catch {
    return null
  }
}
