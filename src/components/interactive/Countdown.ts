import { createElement, useEffect, useState } from 'react'
import { remainingTime } from '../../utils/event-time'

export default function Countdown({ start }: { start: number }) {
  const [remaining, setRemaining] = useState(() => remainingTime(start, Date.now()))
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    let interval: number | undefined
    const update = () => {
      const next = remainingTime(start, Date.now())
      setRemaining(next)
      if (!next.total && interval !== undefined) window.clearInterval(interval)
      return next.total
    }
    const sync = () => {
      window.clearInterval(interval)
      if (!document.hidden && update()) interval = window.setInterval(update, 1000)
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      window.clearInterval(interval)
    }
  }, [start, paused])

  if (!remaining.total) return createElement('p', { role: 'status' }, 'Llegó el gran día.')
  const units = [
    [remaining.days, 'Días'], [remaining.hours, 'Horas'],
    [remaining.minutes, 'Minutos'], [remaining.seconds, 'Segundos'],
  ] as const

  const clock = createElement(
    'dl',
    { className: 'countdown-units', 'aria-label': 'Tiempo restante' },
    units.map(([value, label]) => createElement(
      'div',
      { key: label },
      createElement('dt', null, label),
      createElement('dd', null, String(value).padStart(2, '0')),
    )),
  )
  return createElement('div', null, clock,
    createElement('button', {
      type: 'button', className: 'timer-toggle',
      onClick: () => setPaused(!paused),
      'aria-label': paused ? 'Reanudar cuenta regresiva' : 'Pausar cuenta regresiva',
    }, paused ? 'Reanudar' : 'Pausar'),
  )
}
