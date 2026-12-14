import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import heroVideo from '../../../assets/hero-vid.mp4'
import { AnimatedButton } from '../../common/AnimatedButton/AnimatedButton.jsx'
import { MaskedTextReveal } from '../../common/MaskedTextReveal/MaskedTextReveal.jsx'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion.js'
import './HomeHero.css'

export function HomeHero() {
  const visualRef = useRef(null)
  const videoRef = useRef(null)
  const heroVisibleRef = useRef(false)
  const activationScheduledRef = useRef(false)
  const [videoRequested, setVideoRequested] = useState(false)
  const [heroVisible, setHeroVisible] = useState(false)
  const [videoFailed, setVideoFailed] = useState(false)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!visualRef.current || !('IntersectionObserver' in window)) return undefined

    let idleCallbackId
    let activationTimeoutId
    const observer = new IntersectionObserver(([entry]) => {
      heroVisibleRef.current = entry.isIntersecting
      setHeroVisible(entry.isIntersecting)

      if (entry.isIntersecting && !activationScheduledRef.current) {
        activationScheduledRef.current = true
        const requestVideo = () => {
          if (heroVisibleRef.current) setVideoRequested(true)
          else activationScheduledRef.current = false
        }

        if ('requestIdleCallback' in window) {
          idleCallbackId = window.requestIdleCallback(requestVideo, { timeout: 1200 })
        } else {
          activationTimeoutId = window.setTimeout(requestVideo, 250)
        }
      } else if (!entry.isIntersecting) {
        videoRef.current?.pause()
      }
    }, { threshold: 0.05 })

    observer.observe(visualRef.current)
    return () => {
      observer.disconnect()
      if (idleCallbackId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleCallbackId)
      }
      if (activationTimeoutId !== undefined) window.clearTimeout(activationTimeoutId)
    }
  }, [reduceMotion])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !videoRequested || !heroVisible || videoFailed) {
      video?.pause()
      return undefined
    }

    let cancelled = false
    const playback = video.play()
    playback?.catch((error) => {
      if (cancelled || error.name === 'AbortError') return
      setVideoFailed(true)
    })

    return () => {
      cancelled = true
      if (!heroVisible) video.pause()
    }
  }, [videoRequested, heroVisible, reduceMotion, videoFailed])

  const revealMotion = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0.01 : 0.46, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  })

  return (
    <section className="home-hero">
      <div className="home-hero__copy">
        <p className="eyebrow home-hero__eyebrow">
          <MaskedTextReveal duration={0.5} delay={0.04}>PREMIUM WINDOW BLINDS &amp; INTERIOR SOLUTIONS</MaskedTextReveal>
        </p>
        <h1 aria-label="Transform Your Windows. Elevate Your Space.">
          <MaskedTextReveal className="home-hero__title-line" delay={0.16}>Transform Your Windows.</MaskedTextReveal>
          <MaskedTextReveal className="home-hero__title-line" delay={0.32}>Elevate Your Space.</MaskedTextReveal>
        </h1>
        <p className="home-hero__description">
          <MaskedTextReveal duration={0.56} delay={0.88}>
            Discover beautifully designed window blinds that bring together privacy, natural light and timeless style. Explore premium solutions tailored to your space.
          </MaskedTextReveal>
        </p>
        <div className="home-hero__actions">
          <motion.div className="home-hero__action-item" {...revealMotion(1.02)}>
            <AnimatedButton href="/shop">Explore Our Collection</AnimatedButton>
          </motion.div>
          <motion.div className="home-hero__action-item" {...revealMotion(1.12)}>
            <AnimatedButton href="/request-quote" variant="secondary">Get a Free Quote</AnimatedButton>
          </motion.div>
        </div>
      </div>
      <div className="home-hero__visual" ref={visualRef}>
        <video
            ref={videoRef}
            className="home-hero__video"
            src={heroVideo}
            muted
            autoPlay={videoRequested && heroVisible && !videoFailed}
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex="-1"
            onError={() => {
              setVideoFailed(true)
            }}
        />
      </div>
    </section>
  )
}
