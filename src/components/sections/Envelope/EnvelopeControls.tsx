import { useEffect, useRef, useState } from 'react'
import Button from '../../ui/Button'

export default function EnvelopeControls({ envelope, heading, skip }: {
  envelope: HTMLElement
  heading: HTMLElement
  skip: HTMLAnchorElement
}) {
  const [opening, setOpening] = useState(false)
  const cancel = useRef<() => void>(undefined)

  function reveal() {
    cancel.current?.()
    cancel.current = undefined
    envelope.hidden = true
    heading.focus()
    heading.scrollIntoView({ block: 'start' })
  }

  useEffect(() => {
    const omit = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      reveal()
    }
    skip.addEventListener('click', omit)
    return () => {
      skip.removeEventListener('click', omit)
      cancel.current?.()
    }
  }, [envelope, heading, skip])

  function open() {
    if (cancel.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal()
      return
    }

    setOpening(true)
    let stop: (() => void) | undefined
    let cancelled = false
    const deadline = window.setTimeout(reveal, 1500)
    cancel.current = () => {
      cancelled = true
      window.clearTimeout(deadline)
      stop?.()
    }
    void import('../../../animations/envelope')
      .then(({ animateEnvelope }) => {
        if (!cancelled) stop = animateEnvelope(envelope, reveal)
      })
      .catch(() => {
        if (!cancelled) reveal()
      })
  }

  return (
    <Button className="envelope-open" aria-controls="portada" aria-disabled={opening} onClick={open}>
      <span>Abrir invitación</span>
    </Button>
  )
}
