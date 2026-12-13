import { gsap } from 'gsap'

export function animateEnvelope(envelope: HTMLElement, onComplete: () => void) {
  const flap = envelope.querySelector('[data-flap]')
  const timeline = gsap.timeline({ onComplete })
    .set(flap, { transformOrigin: '50% 0%' })
    .to(envelope.querySelector('[data-seal]'), { y: -24, rotation: 13, scale: 1.14, duration: 0.18, ease: 'power2.out' })
    .to(envelope.querySelector('[data-seal]'), { opacity: 0, y: -46, scale: 0.92, duration: 0.18 }, 0.16)
    .to(flap, { scaleY: -0.72, duration: 0.43, ease: 'power2.inOut' }, 0.21)
    .to(envelope.querySelector('[data-letter]'), { yPercent: -59, duration: 0.66, ease: 'power3.out' }, 0.49)
    .to(envelope, { opacity: 0, duration: 0.27, ease: 'power1.in' }, 1.04)
  return () => timeline.kill()
}
