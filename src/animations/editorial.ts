import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin)

export function animateEditorial(scope: HTMLElement) {
  const motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const title = scope.querySelector<HTMLElement>('[data-editorial-title]')
    if (!title) return
    const trigger = (element: Element) => ({ trigger: element, start: 'top 92%', once: true })
    const ease = { ease: 'power2.out', immediateRender: false }
    const passes = scope.querySelector('.passes')
    if (passes) {
      gsap.from(passes, { ...ease, y: 20, duration: .85, scrollTrigger: trigger(passes) })
    }
    const split = SplitText.create(title, { type: 'words', wordsClass: 'editorial-word', aria: 'auto' })
    gsap.from(split.words, {
      ...ease, y: 8, opacity: .75, duration: .48, stagger: .06, scrollTrigger: trigger(title),
    })
    scope.querySelectorAll('[data-editorial-ink]').forEach((art) => {
      gsap.from(art.querySelectorAll('path'), {
        ...ease, drawSVG: '20%', duration: .8, stagger: { amount: .38 }, scrollTrigger: trigger(art),
      })
    })
    const finale = scope.querySelector('[data-editorial-finale]')
    if (finale) {
      gsap.timeline({ defaults: ease, scrollTrigger: trigger(finale) })
        .from(finale.querySelector('.crest'), { scale: .92, duration: .75 })
        .from(finale.querySelector('[data-editorial-signature]'), { y: 9, opacity: .72, duration: .68 }, .22)
    }
    // If someone scrolls past the envelope before opening it, removing it moves every trigger.
    const envelope = scope.querySelector('[data-envelope]')
    const observer = new MutationObserver(() => ScrollTrigger.refresh())
    if (envelope && !envelope.hasAttribute('hidden')) observer.observe(envelope, { attributeFilter: ['hidden'] })
    return () => {
      observer.disconnect()
      split.revert()
    }
  }, scope)
  return () => motion.revert()
}
