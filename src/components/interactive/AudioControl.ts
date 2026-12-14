import { createElement, useEffect, useRef, useState } from 'react'

type Playback = 'paused' | 'loading' | 'playing' | 'blocked' | 'failed'

export default function AudioControl({ audio, source }: { audio: HTMLAudioElement; source: string }) {
  const [state, setState] = useState<Playback>('paused')
  const revision = useRef(0)

  useEffect(() => {
    const onPlaying = () => { if (!audio.paused) setState('playing') }
    const onPause = () => { if (audio.paused) setState((value) => value === 'playing' ? 'paused' : value) }
    const onError = () => {
      revision.current++
      setState('failed')
    }
    const onPageHide = () => {
      revision.current++
      audio.pause()
      setState('paused')
    }
    audio.addEventListener('playing', onPlaying)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    window.addEventListener('pagehide', onPageHide)
    return () => {
      revision.current++
      window.removeEventListener('pagehide', onPageHide)
      audio.removeEventListener('playing', onPlaying)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.pause()
    }
  }, [audio])

  const active = state === 'playing' || state === 'loading'
  function toggle() {
    const attempt = ++revision.current
    if (active) {
      audio.pause()
      setState('paused')
      return
    }

    if (!audio.hasAttribute('src') || audio.error) audio.src = source
    setState('loading')
    void audio.play().catch((error: unknown) => {
      if (attempt !== revision.current) return
      setState(error instanceof DOMException && error.name === 'NotAllowedError' ? 'blocked' : 'failed')
    })
  }

  const message = state === 'blocked' ? 'El navegador bloqueó la reproducción. Pulsa para intentarlo otra vez.'
    : state === 'failed' ? 'El audio no está disponible. Puedes seguir leyendo la invitación.' : ''
  return createElement('div', null,
    createElement('button', {
      className: 'playback', type: 'button', 'aria-label': active ? 'Pausar audio' : 'Reproducir audio',
      onClick: toggle, 'aria-controls': audio.id,
    },
      createElement('span', { 'aria-hidden': true }, active ? 'Ⅱ' : '♫')),
    createElement('p', { className: 'audio-status', role: 'status' }, message),
  )
}
