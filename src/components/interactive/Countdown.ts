import { createElement, useEffect, useState } from 'react'
import { remainingTime } from '../../utils/event-time'

export default function Countdown({ start }: { start: number }) {
  const [remaining, setRemaining] = useState(() => remainingTime(start, Date.now()))

  useEffect(() => {
    let interval: number | undefined
    const update = () => {
      const next = remainingTime(start, Date.now())
      setRemaining(next)
      if (!next.total && interval !== undefined) window.clearInterval(interval)
      return next.total
    }
    if (update()) interval = window.setInterval(update, 1000)
    return () => window.clearInterval(interval)
  }, [start])

  if (!remaining.total) return createElement('p', { role: 'status' }, 'Llegó el gran día.')
  const units = [
    [remaining.days, 'Días'], [remaining.hours, 'Horas'],
    [remaining.minutes, 'Minutos'], [remaining.seconds, 'Segundos'],
  ] as const

  return createElement(
    'dl',
    { className: 'countdown-units', 'aria-label': 'Tiempo restante' },
    units.map(([value, label]) => createElement(
      'div',
      { key: label },
      createElement('dt', null, label),
      createElement('dd', null, String(value).padStart(2, '0')),
    )),
  )
}
