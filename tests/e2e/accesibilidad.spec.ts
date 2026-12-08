// Accesibilidad (WCAG 2.2 AA con axe) en cada página de la fase 0, en modo Noche y Papel.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const paginas = ['/', '/_estilo/', '/404.html'];
const temas = ['noche', 'papel'] as const;

for (const ruta of paginas) {
  for (const tema of temas) {
    test(`${ruta} en modo ${tema} no tiene errores de axe`, async ({ page }) => {
      // Sin la animación de entrada: axe mediría el contraste a media transparencia.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((t) => localStorage.setItem('spirita-tema', t), tema);
      await page.goto(ruta);
      await expect(page.locator('html')).toHaveAttribute('data-tema', tema);
      const resultado = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const resumen = resultado.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
      expect(resumen).toEqual([]);
    });
  }
}
