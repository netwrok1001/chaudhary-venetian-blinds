import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ImageReveal } from '../../common/ImageReveal/ImageReveal.jsx'
import { ProjectLightbox } from '../../common/ProjectLightbox/ProjectLightbox.jsx'
import { Reveal } from '../../common/Reveal/Reveal.jsx'
import { RevealText } from '../../common/RevealText/RevealText.jsx'
import { SectionHeading } from '../../common/SectionHeading/SectionHeading.jsx'
import { StaggerContainer } from '../../common/StaggerContainer/StaggerContainer.jsx'
import { StaggerItem } from '../../common/StaggerItem/StaggerItem.jsx'
import { projects } from '../../../data/demo/projects.js'
import { projectFilters } from '../../../data/demo/homeContent.js'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion.js'
import { buttonTap, cardHover, imageReveal, imageRevealFromRight } from '../../../utils/motionVariants.js'
import './ProjectsSection.css'

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)
  const [isDesktop, setIsDesktop] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  ))
  const reduceMotion = usePrefersReducedMotion()
  const galleryRef = useRef(null)
  const openerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start end', 'end start'],
  })
  const featuredParallax = useTransform(scrollYProgress, [0, 1], [12, -12])
  const visibleProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.category === activeFilter)
  const closeLightbox = useCallback(() => setActiveIndex(null), [])
  const navigateLightbox = useCallback((direction) => {
    setActiveIndex((current) => {
      if (current === null || visibleProjects.length === 0) return current
      return (current + direction + visibleProjects.length) % visibleProjects.length
    })
  }, [visibleProjects.length])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const updateDesktop = (event) => setIsDesktop(event.matches)
    mediaQuery.addEventListener('change', updateDesktop)
    return () => {
      mediaQuery.removeEventListener('change', updateDesktop)
    }
  }, [])

  return (
    <section className="projects-section" ref={galleryRef}>
      <Reveal>
        <SectionHeading
          animated
          eyebrow="Ideas for your space"
          title="Recent project inspiration"
          description="Explore different settings, styles and ways to work with natural light."
        />
      </Reveal>
      <div className="projects-section__filters" role="group" aria-label="Filter project inspiration">
        {['All', ...projectFilters].map((filter) => (
          <button
            className={`projects-section__filter${activeFilter === filter ? ' is-active' : ''}`}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => {
              setActiveFilter(filter)
              setActiveIndex(null)
            }}
            key={filter}
          >
            {filter}
          </button>
        ))}
      </div>
      <StaggerContainer className={`projects-section__grid${activeFilter !== 'All' ? ' projects-section__grid--filtered' : ''}`} amount={0.08}>
        {visibleProjects.map((project, index) => (
          <StaggerItem className="projects-section__item" key={project.title}>
            <motion.button
              className="project-preview"
              type="button"
              onClick={(event) => {
                openerRef.current = event.currentTarget
                setActiveIndex(index)
              }}
              whileHover={reduceMotion ? undefined : cardHover}
              whileTap={reduceMotion ? undefined : buttonTap}
              aria-label={`View larger image: ${project.title}`}
            >
              <ImageReveal
                as="span"
                className="project-preview__image"
                trigger="parent"
                variants={index % 3 === 1 ? imageRevealFromRight : imageReveal}
                delay={(index % 4) * 0.035}
              >
                <motion.span
                  className={`project-preview__parallax${index === 0 && isDesktop && !reduceMotion ? ' is-active' : ''}`}
                  style={index === 0 && isDesktop && !reduceMotion ? { y: featuredParallax } : undefined}
                  aria-hidden="true"
                >
                  <img src={project.image} alt="" loading="lazy" />
                </motion.span>
                <span className="project-preview__expand" aria-hidden="true">View image ↗</span>
                <span className="project-preview__overlay" aria-hidden="true">
                  <span>
                    <span className="project-preview__overlay-category">{project.category} · Inspiration</span>
                    <span className="project-preview__overlay-title">{project.title}</span>
                  </span>
                  <ArrowUpRight className="project-preview__overlay-icon" size={22} />
                </span>
              </ImageReveal>
              <span className="project-preview__details">
                <RevealText as="span" className="project-preview__category" trigger="parent" delay={0.08}>{project.category} · Inspiration</RevealText>
                <RevealText as="span" className="project-preview__title" trigger="parent" delay={0.14}>{project.title}</RevealText>
                <RevealText as="span" className="project-preview__style" trigger="parent" delay={0.2}>{project.style}</RevealText>
              </span>
            </motion.button>
          </StaggerItem>
        ))}
      </StaggerContainer>
      <p className="projects-section__disclaimer">Illustrative project imagery and descriptions; not verified client projects.</p>
      <AnimatePresence onExitComplete={() => {
        if (openerRef.current?.isConnected) openerRef.current.focus()
      }}>
        {activeIndex !== null && (
          <ProjectLightbox
            key="project-lightbox"
            projects={visibleProjects}
            activeIndex={activeIndex}
            onClose={closeLightbox}
            onNavigate={navigateLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
