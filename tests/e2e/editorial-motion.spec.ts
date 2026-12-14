import { expect, test } from '@playwright/test'

test('el movimiento restaura el texto al activar movimiento reducido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/__movimiento')
  const title = page.getByRole('heading', { name: 'El gran día' })
  await expect(title).toBeVisible()
  await title.scrollIntoViewIfNeeded()
  await expect(title.locator('.editorial-word')).toHaveCount(3)
  await expect(title).toHaveAccessibleName('El gran día')
  const ornament = page.locator('[data-editorial-finale] [data-editorial-ink] path').first()
  await ornament.scrollIntoViewIfNeeded()
  await expect(ornament).toHaveAttribute('style', /stroke-dash/)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(title.locator('.editorial-word')).toHaveCount(0)
  await expect(title).toHaveAccessibleName('El gran día')
  await expect(ornament).not.toHaveAttribute('style', /stroke-dash/)
  await expect(page.getByText('Mario y Dorita', { exact: true })).toBeVisible()
})

test('el tono se descarga y reproduce únicamente al pulsar el control, y se puede pausar', async ({ page }) => {
  const downloads: string[] = []
  page.on('request', (request) => {
    if (request.url().endsWith('/audio/prueba-43.wav')) downloads.push(request.resourceType())
  })
  await page.goto('/__movimiento')
  const play = page.getByRole('button', { name: 'Reproducir audio' })
  const audio = page.locator('audio')
  await expect(play).toBeVisible()
  expect(await audio.getAttribute('src')).toBeNull()
  expect(downloads).toEqual([])

  await play.focus()
  await page.keyboard.press('Enter')
  const pause = page.getByRole('button', { name: 'Pausar audio' })
  await expect(pause).toBeFocused()
  await expect.poll(() => audio.evaluate((element: HTMLAudioElement) => element.currentTime)).toBeGreaterThan(0)
  expect(downloads).toContain('media')
  await pause.click()
  await expect(play).toBeVisible()
  expect(await audio.evaluate((element: HTMLAudioElement) => element.paused)).toBe(true)
})

test('el rechazo del navegador y el fallo de red dejan la invitación legible', async ({ page, context }) => {
  const blocked = await context.newPage()
  await blocked.addInitScript(() => {
    HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('Blocked test', 'NotAllowedError'))
  })
  await blocked.goto('/__movimiento')
  await blocked.getByRole('button', { name: 'Reproducir audio' }).click()
  await expect(blocked.getByText(/El navegador bloqueó/)).toBeVisible()
  await expect(blocked.getByRole('heading', { name: 'El gran día' })).toBeVisible()
  await blocked.close()

  await page.route('**/audio/prueba-43.wav', (route) => route.abort())
  await page.goto('/__movimiento')
  await page.getByRole('button', { name: 'Reproducir audio' }).click()
  await expect(page.getByText(/El audio no está disponible/)).toBeVisible()
  await expect(page.getByRole('heading', { name: 'El gran día' })).toBeVisible()
})
