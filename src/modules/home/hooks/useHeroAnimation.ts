import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { motion } from 'src/core/motion'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'

/** Selectors are resolved inside the hero only: the GSAP context is scoped to its ref. */
const animateHero = ({ scope, isDesktop }: GsapScope) => {
  const title = SplitText.create('.hero-title-line', { type: 'words,chars', charsClass: 'split-part' })

  gsap.timeline({ delay: getEnterDelay(), defaults: { ease: motion.ease.premium } })
    .from(title.chars, { yPercent: 100, rotationX: -60, opacity: 0, duration: 1.3, stagger: 0.025, clearProps: 'transform,opacity' })
    .from('.hero-image', { clipPath: 'inset(100% 0% 0% 0% round 36px)', duration: 1.4, stagger: 0.25, ease: motion.ease.reveal, clearProps: 'clipPath' }, 0.1)
    .from('.hero-image img', { scale: 1.4, duration: 1.8, stagger: 0.25, ease: motion.ease.smooth, clearProps: 'transform' }, 0.1)
    .from('.hero-description', { y: 40, opacity: 0, duration: 1.1, clearProps: 'transform,opacity' }, 0.6)
    .from('.hero-actions > *', { y: 30, scale: 0.9, opacity: 0, duration: 0.9, stagger: 0.1, clearProps: 'transform,opacity' }, 0.8)
    .from('.hero-detail', { y: 20, opacity: 0, duration: 1, stagger: 0.1 }, 1)

  // The colors behind the hero never quite stand still.
  gsap.utils.toArray<HTMLElement>('.hero-aurora').forEach((blob, index) => {
    gsap.to(blob, { xPercent: index % 2 ? 18 : -16, yPercent: index % 2 ? -12 : 14, scale: 1.15, duration: 9 + index * 2, ease: 'sine.inOut', repeat: -1, yoyo: true })
  })

  // Leaving the hero, its layers move apart.
  if (!isDesktop) return
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: scope, start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero-content', { y: 140, opacity: 0 }, 0)
    .to('.hero-photos', { y: -50, scale: 0.94 }, 0)
    .to('.hero-photo-small', { y: -120 }, 0)
}

const useHeroAnimation = (): RefObject<HTMLElement | null> => useGsap<HTMLElement>(animateHero)

export default useHeroAnimation
