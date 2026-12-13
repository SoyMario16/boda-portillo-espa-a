import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin)

export function animateEditorial(scope: HTMLElement) {
  const motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const title = scope.querySelector<HTMLElement>('[data-editorial-title]')
    const finale = scope.querySelector<HTMLElement>('[data-editorial-finale]')
    if (!title || !finale) return

    const split = SplitText.create(title, { type: 'words', wordsClass: 'editorial-word', aria: 'auto' })
    gsap.from(split.words, {
      y: 8, opacity: 0.75, duration: 0.48, stagger: 0.06, ease: 'power2.out',
      immediateRender: false,
      scrollTrigger: { trigger: title, start: 'top 92%', once: true },
    })
    gsap.timeline({ scrollTrigger: { trigger: finale, start: 'top 92%', once: true } })
      .from(finale.querySelectorAll('[data-editorial-ink] path'), {
        drawSVG: '25%', duration: 0.9, stagger: 0.08, ease: 'power2.out', immediateRender: false,
      })
      .from(finale.querySelectorAll('[data-editorial-signature]'), {
        y: 5, opacity: 0.82, duration: 0.48, ease: 'power2.out', immediateRender: false,
      }, 0.16)

    return () => split.revert()
  }, scope)
  return () => motion.revert()
}
