import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Fades + slides in all direct children of the returned ref that carry
 * data-reveal, staggered, the first time they enter the viewport.
 * Respects prefers-reduced-motion by skipping the animation entirely.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = el.querySelectorAll<HTMLElement>('[data-reveal]')
    if (targets.length === 0) return

    if (reducedMotion) {
      targets.forEach((t) => {
        t.style.opacity = '1'
        t.style.transform = 'none'
      })
      return
    }

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y: 28 })
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return ref
}
