import { gsap } from 'gsap'

export function animateEnvelope(envelope: HTMLElement, onComplete: () => void) {
  const shell = envelope.querySelector<HTMLElement>('[data-shell]')!
  const cover = document.querySelector<HTMLElement>('[data-cover]')!
  const letter = cover.querySelector<HTMLElement>('[data-letter]')!
  const box = shell.getBoundingClientRect()
  const page = letter.getBoundingClientRect()
  const scale = Math.min(.9 * box.width / page.width, .92 * box.height / page.height)
  const start = box.top + box.height / 2 - page.top - page.height / 2
  const end = envelope.getBoundingClientRect().top - cover.getBoundingClientRect().top
  // The real SSR cover moves between the lining and folds. Restore its natural position on handoff.
  const context = gsap.context(() => {
    const layers = shell.querySelectorAll('.lining, .folds, [data-flap], .ribbon')
    gsap.set(letter, { y: start, scale, zIndex: 1 })
    gsap.set(letter.children, { opacity: 0, y: 10 })
    gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete })
      .to(envelope.querySelector('.envelope-open'), { opacity: 0, duration: .22 }, 0)
      .to('[data-seal]', { scale: 1.13, rotation: -9, yPercent: -12, duration: .33 }, 0)
      .to('[data-seal]', { rotation: 6, yPercent: -52, opacity: 0, duration: .35 }, .33)
      .to('[data-bow]', { yPercent: 104, rotation: 9, duration: .7 }, .35)
      .to('[data-flap]', { rotationX: 179, transformPerspective: box.width * 3.5, duration: .78 }, .66)
      .set('[data-flap]', { zIndex: 0 }, 1.05)
      .to(letter, { y: start - Math.min(box.height * .48, Math.max(0, box.top) + box.height * .12), duration: .78 }, 1.08)
      .to(layers, { y: window.innerHeight, duration: .92 }, 1.22)
      .to(shell, { backgroundColor: 'transparent', boxShadow: '0 0 0 transparent', duration: .32 }, 1.22)
      .to(letter, { y: end, scale: 1, duration: 1.02, ease: 'power3.inOut' }, 1.66)
      .to(letter.children, { opacity: 1, y: 0, stagger: .11, duration: .58, ease: 'power2.out' }, 2.05)
  }, envelope)
  return () => context.revert()
}
