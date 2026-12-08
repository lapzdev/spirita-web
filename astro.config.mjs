// @ts-check
// Configuración de Astro para Revista Spirita.
// La web es 100 % estática: el resultado de `astro build` (carpeta dist/) se sube a
// public_html de Hostinger con GitHub Actions. No hay adaptador de servidor a propósito.
import { defineConfig } from 'astro/config';

// PUBLIC_ENTORNO distingue producción de la vista previa (pruebas.revistaspirita.com).
const entorno = process.env.PUBLIC_ENTORNO ?? 'local';
const sitios = {
  produccion: 'https://revistaspirita.com',
  pruebas: 'https://pruebas.revistaspirita.com',
  local: 'http://localhost:4321',
};

export default defineConfig({
  // La canónica siempre apunta a producción; `site` solo cambia para que los enlaces
  // absolutos de la vista previa no lleven a la web pública mientras se revisa.
  site: sitios[/** @type {keyof typeof sitios} */ (entorno)] ?? sitios.local,
  output: 'static',
  // URLs con barra final (/misterio/tarot/), como la web actual. Apache sirve index.html.
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Los CSS pequeños se incrustan para ahorrar peticiones en móvil.
    inlineStylesheets: 'auto',
  },
  // Astro 7 compacta el HTML al estilo JSX por defecto y puede comerse espacios entre
  // elementos en línea (enlaces dentro de párrafos). Mantenemos el comportamiento clásico.
  compressHTML: true,
  image: {
    // Variantes que pide BUILD.md §12 para las imágenes de artículo.
    breakpoints: [480, 768, 1200, 1600],
  },
  devToolbar: { enabled: false },
});
