import { useEffect, useRef, useState } from 'react'
import { setupMusic } from '../../interactive/AudioControl'

type Props = { envelope: HTMLElement; heading: HTMLElement; skip: HTMLAnchorElement }

export default function EnvelopeControls({ envelope, heading, skip }: Props) {
  const [opening, setOpening] = useState(false)
  const cancel = useRef<() => void>(undefined)
  const reveal = () => {
    cancel.current?.()
    envelope.hidden = true
    heading.focus({ preventScroll: true })
    heading.closest('[data-cover]')?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  useEffect(() => {
    const omit = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      reveal()
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finish = () => { if (cancel.current) reveal() }
    skip.addEventListener('click', omit)
    motion.addEventListener('change', finish)
    window.addEventListener('resize', finish)
    window.addEventListener('pagehide', finish)
    return () => {
      skip.removeEventListener('click', omit)
      motion.removeEventListener('change', finish)
      window.removeEventListener('resize', finish)
      window.removeEventListener('pagehide', finish)
      cancel.current?.()
    }
  }, [envelope, heading, skip])

  function open() {
    if (cancel.current) return
    // Keep play() in the original gesture, before motion or asynchronous imports.
    setupMusic()?.play()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return reveal()
    setOpening(true)
    let stop: (() => void) | undefined
    let deadline = window.setTimeout(reveal, 1300)
    cancel.current = () => {
      window.clearTimeout(deadline)
      cancel.current = undefined
      stop?.()
    }
    void import('../../../animations/envelope')
      .then(({ animateEnvelope }) => {
        if (!cancel.current) return
        window.clearTimeout(deadline)
        deadline = window.setTimeout(reveal, 3800)
        stop = animateEnvelope(envelope, reveal)
      })
      .catch(() => { if (cancel.current) reveal() })
  }

  return <button className="envelope-open" type="button" aria-controls="portada" aria-disabled={opening} onClick={open}>
    Abrir invitación
  </button>
}
