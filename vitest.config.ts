// Pruebas unitarias de la lógica (contraste, fechas, datos de marca). Sin navegador.
/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

export default getViteConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
  },
});
