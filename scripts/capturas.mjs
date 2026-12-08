// Capturas de la página de estilo para el PR: móvil y escritorio, modo Noche y Papel.
// Uso: npm run build && npx astro preview &  →  node scripts/capturas.mjs [carpeta] [url-base]
// En la nube de Claude Code se usa el Chromium preinstalado (variable PW_CHROMIUM).
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const carpeta = process.argv[2] ?? 'docs/capturas/fase-0';
const base = process.argv[3] ?? 'http://localhost:4321';
const ruta = process.argv[4] ?? '/_estilo/';
await mkdir(carpeta, { recursive: true });

const navegador = await chromium.launch(
  process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {},
);
const vistas = [
  { nombre: 'movil', viewport: { width: 390, height: 844 } },
  { nombre: 'escritorio', viewport: { width: 1440, height: 900 } },
];
const nombreRuta = ruta === '/' ? 'portada' : ruta.replaceAll('/', '').replace(/^_/, '') || 'pagina';

for (const vista of vistas) {
  for (const tema of ['noche', 'papel']) {
    const contexto = await navegador.newContext({ viewport: vista.viewport, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await contexto.addInitScript((t) => localStorage.setItem('spirita-tema', t), tema);
    const pagina = await contexto.newPage();
    await pagina.goto(base + ruta, { waitUntil: 'networkidle' });
    // Fuerza la carga de las imágenes diferidas antes de la captura de página completa.
    await pagina.evaluate(async () => {
      for (const img of document.querySelectorAll('img[loading="lazy"]')) img.loading = 'eager';
      await Promise.all([...document.images].map((i) => i.decode().catch(() => null)));
    });
    await pagina.waitForTimeout(300);
    const archivo = `${carpeta}/${nombreRuta}-${vista.nombre}-${tema}.jpg`;
    await pagina.screenshot({ path: archivo, fullPage: true, type: 'jpeg', quality: 80 });
    console.log('Captura:', archivo);
    await contexto.close();
  }
}
await navegador.close();
