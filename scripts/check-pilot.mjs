import { chromium, expect } from '@playwright/test'

// Read-only review against the local synthetic pilot. Never follow external links.
const origin = 'http://127.0.0.1:57473'
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  await page.route('**/*', route => new URL(route.request().url()).origin === origin
    ? route.continue() : route.abort())
  for (const [path, name, passes] of [
    ['/individual', 'Invitación de prueba individual', 1],
    ['/familia', 'Familia de prueba', 4],
  ]) {
    const response = await page.goto(origin + path)
    expect(response.status()).toBe(200)
    expect(response.headers()['cache-control']).toBe('private, no-store')
    await page.getByRole('button', { name: 'Abrir invitación' }).click()
    await expect(page.locator('#portada')).toHaveText(/Mario\s*Portillo\s*&\s*Dorita\s*España/)
    await expect(page.locator('#invitado')).toHaveText(name)
    await expect(page.locator('audio')).toHaveAttribute('src', '/audio/cancion.mp3')
    await expect.poll(() => page.locator('audio').evaluate(el => el.currentTime)).toBeGreaterThan(0)
    await page.getByRole('button', { name: 'Pausar audio' }).click()
    await expect(page.getByRole('button', { name: 'Reproducir audio' })).toBeVisible()
    await expect(page.locator('[data-cover]')).not.toContainText('Nos casamos y nos hace mucha ilusión')
    await expect(page.locator('#dedicatoria')).not.toContainText(/pases?|reservado|con cariño/i)
    await expect(page.locator('[data-cover] time')).toHaveCount(0)
    await expect(page.locator('.activity')).toHaveCount(1)
    await expect(page.locator('.activity')).toContainText('Salón Los Abuelos')
    await expect(page.locator('.activity time')).toHaveText('6:30 p. m.')
    await expect(page.locator('[data-countdown-start]')).toHaveAttribute('data-countdown-start', String(Date.parse('2027-01-16T18:30:00-06:00')))
    await expect(page.locator('.gift p')).toHaveText('Nos sentimos bendecidos de tener familiares y amigos como tú. Agradeceremos tu detalle en un sobre.')
    await expect(page.locator('.finale')).toContainText('Nos alegrará verlos el 16 de enero.')
    const panel = page.locator('#asistencia')
    await panel.scrollIntoViewIfNeeded()
    await expect(panel).toContainText('Agradecemos confirmar tu asistencia antes del 05 de enero 2027')
    await expect(panel).not.toContainText(/inclusive|hora de Guatemala/)
    await expect(panel).toContainText(passes === 1 ? 'Hemos reservado 1 espacio para ti.' : 'Hemos reservado 4 espacios para ti.')
    await panel.getByLabel('Sí, asistiré').check()
    await expect(panel.locator('select option')).toHaveCount(passes)
    await panel.getByRole('combobox').selectOption(String(passes))
    const link = await panel.getByRole('link', { name: 'Abrir WhatsApp' }).getAttribute('href')
    expect(link.startsWith('https://wa.me/12025550100?')).toBe(true)
    expect(new URL(link).searchParams.get('text').includes('/i/')).toBe(false)
    console.log('OK', path, passes)
  }
  const file = await page.request.get(origin + '/api/calendar.ics')
  expect(file.status()).toBe(200)
  expect(await file.text()).toContain('DTSTART:20270117T003000Z')
  console.log('OK calendario')
} catch {
  console.error('Falló la comprobación del piloto. Verifica que el servidor esté activo y los grupos sin responder.')
  process.exitCode = 1
} finally {
  await browser.close()
}
