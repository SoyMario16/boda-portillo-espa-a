import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('la base visual carga fuentes locales y cabe desde 320 px', async ({ page }) => {
  await page.goto('/__ui');
  await expect(page.getByRole('heading', { name: 'Champagne Luxury' })).toBeVisible();

  const fonts = await page.evaluate(async () => {
    const spanish = 'ÁÉÍÓÚÜÑáéíóúüñ¿¡';
    const faces = ['400 36px "Bodoni Moda"', 'italic 400 36px "Bodoni Moda"', '400 16px Jost'];
    return Promise.all(faces.map(async (face) =>
      (await document.fonts.load(face, spanish)).map((font) => font.status),
    ));
  });
  expect(fonts).toEqual([['loaded'], ['loaded'], ['loaded']]);

  for (const width of [320, 390, 430, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, 'ancho del documento a ' + width + ' px').toBe(width);
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.getByRole('button', { name: 'Acción principal' })).toHaveCSS('transition-duration', '0s');
});

test('el teclado, los errores asociados y los estados deshabilitados son accesibles', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 840 });
  await page.goto('/__ui');

  const primary = page.getByRole('button', { name: 'Acción principal' });
  await page.keyboard.press('Tab');
  await expect(primary).toBeFocused();
  await expect(primary).toHaveCSS('outline-style', 'solid');
  await expect(primary).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Acción secundaria' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('textbox', { name: 'Nombre del grupo' })).toBeFocused();
  await expect(page.getByRole('button', { name: 'Acción no disponible' })).toBeDisabled();
  await expect(page.getByRole('textbox', { name: 'Campo no disponible' })).toBeDisabled();

  const invalid = page.getByRole('textbox', { name: 'Cantidad de pases' });
  await expect(invalid).toHaveAttribute('aria-invalid', 'true');
  await expect(invalid).toHaveAccessibleDescription('Ingresa al menos un pase.');
  await expect(page.getByRole('alert')).toContainText('Error de ejemplo');

  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(violations).toEqual([]);
});

test('los SVG conservan sus trazos y la gráfica Open Graph mide 1200 × 630', async ({ request }) => {
  for (const name of ['monograma', 'sello', 'filigrana', 'diamante']) {
    const response = await request.get(`/illustrations/${name}.svg`);
    expect(response.ok()).toBe(true);
    const svg = await response.text();
    expect(svg).toContain('viewBox=');
    expect(svg).toContain('<title');
    expect(svg).not.toMatch(/<image\b|<text\b|data:image|@font-face/i);
    if (name === 'filigrana') {
      expect(svg).toContain('id="filigrana-rama"');
      expect(svg).toContain('id="filigrana-detalles"');
    }
  }

  const response = await request.get('/og/mario-y-dorita.png');
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toMatch(/^image\/png/);
  const png = await response.body();
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
});
