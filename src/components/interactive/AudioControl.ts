let player: { play: () => void } | undefined

// The envelope and the standalone audio demo share one player per page.
export function setupMusic() {
  if (player) return player
  const panel = document.querySelector<HTMLElement>('[data-music-source]')
  const source = panel?.dataset.musicSource
  const audio = panel?.querySelector('audio')
  const button = panel?.querySelector('button')
  const status = panel?.querySelector('[role="status"]')
  if (!panel || !audio || !source || !button || !status) return

  let revision = 0
  const update = (active: boolean, message = '') => {
    button.dataset.active = String(active)
    button.setAttribute('aria-label', active ? 'Pausar audio' : 'Reproducir audio')
    status.textContent = message
  }
  const failed = () => {
    revision++
    update(false, 'El audio no está disponible. Puedes seguir leyendo la invitación.')
  }
  const play = () => {
    const attempt = ++revision
    panel.hidden = false
    if (!audio.hasAttribute('src') || audio.error) audio.src = source
    update(true)
    try {
      void audio.play().catch((error: unknown) => {
        if (attempt !== revision) return
        if (error instanceof DOMException && error.name === 'NotAllowedError') {
          update(false, 'El navegador bloqueó la reproducción. Pulsa para intentarlo otra vez.')
        } else failed()
      })
    } catch { failed() }
  }
  const pause = () => {
    revision++
    audio.pause()
    update(false)
  }
  audio.addEventListener('playing', () => { if (!audio.paused) update(true) })
  audio.addEventListener('pause', () => { if (audio.paused && !audio.error) update(false) })
  audio.addEventListener('error', failed)
  window.addEventListener('pagehide', pause)
  button.addEventListener('click', () => button.dataset.active === 'true' ? pause() : play())
  const envelope = document.querySelector('[data-envelope]')
  if (!envelope || envelope.hasAttribute('hidden')) panel.hidden = false
  envelope?.querySelector('[data-envelope-skip]')?.addEventListener('click', () => { panel.hidden = false })
  player = { play }
  return player
}
