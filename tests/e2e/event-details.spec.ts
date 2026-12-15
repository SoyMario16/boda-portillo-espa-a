import { expect, test } from '@playwright/test'

test('el contador se detiene en segundo plano y se sincroniza al volver', async ({ page }) => {
  await page.clock.install({ time: new Date('2030-02-02T23:58:30Z') })
  await page.goto('/__evento')
  const seconds = page.locator('.countdown-units dd').last()
  await expect(seconds).toBeVisible()
  const visibility = (hidden: boolean) => page.evaluate(value => {
    Object.defineProperty(document, 'hidden', { configurable: true, value })
    document.dispatchEvent(new Event('visibilitychange'))
  }, hidden)
  await visibility(true)
  const before = Number(await seconds.textContent())
  await page.clock.runFor(5000)
  await expect(seconds).toHaveText(String(before))
  await visibility(false)
  await expect(seconds).toHaveText(String(before - 5))
})

test('la demostración usa la hora de Guatemala y llega a cero sin mostrar números negativos', async ({ page }) => {
  await page.clock.install({ time: new Date('2030-02-02T23:58:00Z') })
  await page.goto('/__evento')
  await expect(page.getByRole('heading', { name: 'Datos de demostración' })).toBeVisible()
  await expect(page.getByText('6:00 p. m.')).toHaveCount(1)
  await expect(page.getByText('7:00 p. m.')).toBeVisible()
  const seconds = page.locator('.countdown-units dd').last()
  await expect(seconds).toBeVisible()
  await page.getByRole('button', { name: 'Pausar cuenta regresiva' }).click()
  const frozen = await seconds.textContent()
  await page.clock.runFor(3000)
  await expect(seconds).toHaveText(frozen!)
  await page.getByRole('button', { name: 'Reanudar cuenta regresiva' }).click()
  await page.clock.pauseAt(new Date('2030-02-02T23:59:58.500Z'))
  await expect(seconds).toHaveText('02')
  await page.clock.runFor(3500)
  await expect(page.getByRole('status')).toHaveText('Llegó el gran día.')
  await page.clock.runFor(4000)
  await expect(page.locator('.countdown-units')).toHaveCount(0)
})

test('el calendario ficticio es descargable y las acciones externas omiten el referente', async ({ page, context, request }) => {
  const actual = await request.get('/api/calendar.ics')
  expect(actual.status()).toBe(200)
  const actualCalendar = await actual.text()
  expect(actualCalendar).toContain('DTSTART:20270117T000000Z')
  expect(actualCalendar).toContain('LOCATION:Balneario Atulapa')
  expect(actualCalendar).not.toContain('DTEND:')
  const download = await request.get('/__evento/boda.ics')
  expect(download.status()).toBe(200)
  expect(download.headers()['content-type']).toContain('text/calendar')
  expect(download.headers()['content-disposition']).toContain('attachment')
  expect(await download.text()).toContain('DTSTART:20300203T000000Z\r\nDTEND:20300203T040000Z')

  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/__evento')
  await expect(page.getByRole('heading', { name: 'Lluvia de sobres' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  const calendar = page.getByRole('link', { name: 'Añadir a Google Calendar' })
  const maps = page.getByRole('link', { name: 'Ver ubicación · ceremonia' })
  for (const [link, origin] of [[maps, 'https://www.google.com'], [calendar, 'https://calendar.google.com']] as const) {
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    await expect(link).toHaveAttribute('referrerpolicy', 'no-referrer')
    const href = await link.getAttribute('href')
    expect(new URL(href!).origin).toBe(origin)
    let opened = false
    let referrer: string | undefined
    await context.route(`${origin}/**`, async (route) => {
      opened = true
      referrer = (await route.request().allHeaders()).referer
      await route.fulfill({ status: 200, body: 'Destino simulado' })
    })
    const [popup] = await Promise.all([context.waitForEvent('page'), link.click()])
    await popup.waitForLoadState()
    expect(opened).toBe(true)
    expect(referrer).toBeUndefined()
    await popup.close()
  }
})
