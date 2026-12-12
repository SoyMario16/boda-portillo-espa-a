import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('el endpoint de salud responde sin datos privados y sin caché', async ({ request }) => {
  const response = await request.get('/api/health');

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/^application\/json\b/);
  expect(response.headers()['cache-control']).toBe('no-store');
  expect(await response.json()).toEqual({ status: 'ok' });
});

test('sirve HTML, carga Tailwind e hidrata React', async ({ page, request }) => {
  const response = await request.get('/');
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain('Prueba sin ejecutar.');

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Verificación técnica' })).toBeVisible();
  await expect(page.getByRole('main')).toHaveCSS('max-width', '576px');

  await page.getByRole('button', { name: 'Comprobar React' }).click();
  await expect(page.getByRole('status')).toHaveText('React funciona.');
});

test('axe revisa la página técnica inicial', async ({ page }) => {
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  expect(violations).toEqual([]);
});
