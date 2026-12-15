import { mkdir, writeFile } from 'node:fs/promises'
import { chromium, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const output = 'artifacts/visual-review/phase-7/7.2'

async function measure(url: string) {
  const { default: lighthouse } = await import('lighthouse')
  const { launch } = await import('chrome-launcher')
  const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless', '--disable-extensions'] })
  try {
    const runs = []
    for (let index = 0; index < 3; index++) {
      const result = await lighthouse(url, { port: chrome.port, onlyCategories: ['performance', 'accessibility'],
        formFactor: 'mobile', throttlingMethod: 'simulate', logLevel: 'silent' })
      if (!result || result.lhr.runtimeError) throw new Error('Medición móvil incompleta ' + result?.lhr.runtimeError?.code)
      const { audits, categories, lighthouseVersion, configSettings } = result.lhr
      expect(audits['largest-contentful-paint'].numericValue).toBeGreaterThan(0)
      const run = { lighthouseVersion, screen: configSettings.screenEmulation, throttling: configSettings.throttling,
        performance: categories.performance.score! * 100, accessibility: categories.accessibility.score! * 100,
        lcpMs: audits['largest-contentful-paint'].numericValue, cls: audits['cumulative-layout-shift'].numericValue,
        tbtMs: audits['total-blocking-time'].numericValue, bytes: audits['total-byte-weight'].numericValue }
      console.log(run.performance, run.accessibility, run.lcpMs, run.cls, run.tbtMs)
      runs.push(run)
    }
    await writeFile(output + '/lighthouse.json', JSON.stringify(runs, null, 2) + '\n')
  } finally {
    chrome.kill()
  }
}

export async function reviewMobile(page: Page, url: string) {
  const save = process.env.VISUAL_REPORT === '1'
  if (save) {
    await mkdir(output, { recursive: true })
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const matrix = []
  for (const [width, height, scale] of [[320,568,1], [360,800,1], [390,844,1], [844,390,1],
    [768,1024,1], [1440,900,1], [320,568,2]]) {
    await page.setViewportSize({ width, height })
    await page.goto(url)
    if (scale === 2) await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    await expect(page.getByRole('button', { name: 'Abrir invitación' })).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const capture = async (name: string) => {
      if (save) await page.screenshot({ path: output + '/' + name + '.jpg', quality: 85 })
    }
    if (width === 390) await capture('sobre')
    const openingOverflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    await page.keyboard.press('Tab')
    await expect(page.locator('.envelope-open')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#portada')).toBeFocused()
    if (width === 390 || width === 1440) await capture('portada-' + width)
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Ver invitación personalizada' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#dedicatoria')).toBeFocused()
    if (save && width === 320 && scale === 1) await page.locator('#dedicatoria').screenshot({ path: output + '/nombre-largo.jpg' })
    if (save && (width === 390 || scale === 2)) {
      await page.locator('.date-actions').screenshot({ path: output + '/fecha-' + scale + '.jpg' })
      if (width === 390) await page.locator('.activity').screenshot({ path: output + '/lugar.jpg' })
    }
    await page.locator('#asistencia').scrollIntoViewIfNeeded()
    const panel = page.locator('#asistencia')
    await panel.getByLabel('Sí, asistiré').check()
    await panel.getByRole('combobox').selectOption('2')
    if (process.env.WHATSAPP_NUMBER === '12025550100') {
      await expect(panel.getByRole('link', { name: 'Abrir WhatsApp' })).toBeVisible()
    }
    await expect(panel.getByRole('combobox')).toHaveAccessibleName('Asistentes')
    await expect(panel.getByRole('button', { name: 'Guardar respuesta' })).toBeEnabled()
    await page.evaluate(() => document.fonts.ready)
    if (save && scale === 2) await page.locator('.gift').screenshot({ path: output + '/regalos.jpg' })
    if (save && width === 390) await panel.screenshot({ path: output + '/respuesta.jpg' })
    const overflow = Math.max(openingOverflow, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth))
    const clipped = await page.locator('button, a, select, dt, dd').evaluateAll(nodes => nodes
      .filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 1).map(el => el.tagName))
    expect.soft(clipped, width + 'px × ' + scale).toEqual([])
    const violations: string[] = []
    if (width === 320 || width === 1440) {
      const result = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
      violations.push(...result.violations.map(rule => rule.id))
    }
    matrix.push({ width, height, scale, overflow, clipped, axe: width === 320 || width === 1440 ? violations : null })
    expect.soft(overflow, width + 'px × ' + scale).toBe(0)
    expect.soft(violations).toEqual([])
  }
  if (save) await writeFile(output + '/matrix.json', JSON.stringify(matrix, null, 2) + '\n')
  if (save) await measure(url)
}
