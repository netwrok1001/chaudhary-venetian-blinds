const premiumEase = [0.22, 1, 0.36, 1]

export const motionDurations = {
  micro: 0.2,
  hover: 0.28,
  reveal: 0.68,
  hero: 0.92,
}

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: motionDurations.reveal, ease: premiumEase },
  },
}

export const fadeDown = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: motionDurations.reveal, ease: premiumEase },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: motionDurations.reveal, ease: premiumEase },
  },
}

export const fadeLeft = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: motionDurations.reveal, ease: premiumEase },
  },
}

export const fadeRight = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: motionDurations.reveal, ease: premiumEase },
  },
}

export const scaleReveal = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: motionDurations.reveal, ease: premiumEase },
  },
}

export const imageReveal = {
  hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0 0)',
    transition: { duration: motionDurations.hero, ease: [0.76, 0, 0.24, 1] },
  },
}

export const imageRevealFromRight = {
  hidden: { opacity: 0, clipPath: 'inset(0 0 0 100%)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0 0)',
    transition: { duration: motionDurations.hero, ease: [0.76, 0, 0.24, 1] },
  },
}

export const imageScaleDown = {
  hidden: { scale: 1.06 },
  visible: {
    scale: 1,
    transition: { duration: motionDurations.hero, ease: premiumEase },
  },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.08,
    },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: premiumEase },
  },
}

export const textReveal = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: premiumEase },
  },
}

export const maskedTextReveal = {
  hidden: { y: '110%' },
  visible: {
    y: '0%',
    transition: { duration: motionDurations.hero, ease: premiumEase },
  },
}

export const stepNumberReveal = {
  hidden: { opacity: 0, scale: 0.78 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.42, ease: premiumEase },
  },
}

export const timelineLineHorizontal = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.05, ease: premiumEase },
  },
}

export const timelineLineVertical = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.05, ease: premiumEase },
  },
}

export const slideTransition = {
  hidden: { opacity: 0, x: 18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.52, ease: premiumEase },
  },
  exit: {
    opacity: 0,
    x: -18,
    transition: { duration: 0.32, ease: premiumEase },
  },
}

export const cardHover = {
  y: -3,
  transition: { duration: motionDurations.hover, ease: premiumEase },
}

export const buttonHover = {
  y: -2,
  transition: { duration: motionDurations.micro, ease: premiumEase },
}

export const buttonTap = {
  scale: 0.985,
  transition: { duration: motionDurations.micro, ease: premiumEase },
}

export function withMotionDelay(variants, delay = 0) {
  if (!delay || typeof variants.visible !== 'object') return variants

  return {
    ...variants,
    visible: {
      ...variants.visible,
      transition: {
        ...variants.visible.transition,
        delay,
      },
    },
  }
}
