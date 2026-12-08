// Comportamiento básico de la interfaz pública.
import { expect, test } from '@playwright/test';

test('el conmutador cambia de modo y recuerda la elección', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/_estilo/');
  const boton = page.locator('[data-conmutador-tema]');
  await expect(boton).toBeVisible();
  await expect(boton).toHaveAccessibleName('Cambiar a modo Papel');
  await boton.click();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'papel');
  await expect(boton).toHaveAccessibleName('Cambiar a modo Noche');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'papel');
});

test('sin elección guardada se sigue la preferencia del sistema', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const fondo = await page.evaluate(() => getComputedStyle(document.body).getPropertyValue('--fondo').trim());
  expect(fondo.toLowerCase()).toBe('#f6f1e6');
});

test('no hay desplazamiento horizontal en móvil', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/_estilo/');
  const desborde = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(desborde).toBeLessThanOrEqual(0);
});

test('los siete pilares se ven en la navegación', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Navegación por pilares' }).getByRole('link')).toHaveCount(7);
});

test('el enlace «Saltar al contenido» lleva al principal', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const salto = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(salto).toBeFocused();
  await salto.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('la tarjeta de producto marca el enlace como patrocinado y muestra el aviso', async ({ page }) => {
  await page.goto('/_estilo/');
  const producto = page.locator('.producto').first();
  await expect(producto.getByRole('link', { name: /Ver en Hotmart/ })).toHaveAttribute('rel', 'sponsored nofollow');
  await expect(producto).toContainText('Spirita puede recibir una comisión');
});

test('las páginas de la vista previa no se indexan', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
});
