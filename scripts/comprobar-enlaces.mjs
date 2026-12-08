// Comprueba que todos los enlaces y recursos internos de dist/ existen (BUILD.md §13.6).
// Uso: node scripts/comprobar-enlaces.mjs dist
// Las rutas que todavía no existen pero ya están en la navegación (fase 1) se listan en
// scripts/rutas-pendientes.json: se avisan sin hacer fallar el build. Cuando una fase las
// construya, hay que quitarlas de esa lista.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, posix } from 'node:path';

const raiz = process.argv[2] ?? 'dist';
const pendientes = JSON.parse(await readFile(new URL('./rutas-pendientes.json', import.meta.url), 'utf8'));

async function* archivosHtml(dir) {
  for (const entrada of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, entrada.name);
    if (entrada.isDirectory()) yield* archivosHtml(ruta);
    else if (entrada.name.endsWith('.html')) yield ruta;
  }
}

async function existe(rutaUrl) {
  const limpia = decodeURIComponent(rutaUrl.split(/[?#]/)[0]);
  const candidatos = limpia.endsWith('/') ? [join(raiz, limpia, 'index.html')] : [join(raiz, limpia), join(raiz, limpia, 'index.html')];
  for (const c of candidatos) {
    try {
      if ((await stat(c)).isFile()) return true;
    } catch {
      // no existe: probamos el siguiente
    }
  }
  return false;
}

const esPendiente = (ruta) => pendientes.some((p) => (p.endsWith('*') ? ruta.startsWith(p.slice(0, -1)) : ruta.split(/[?#]/)[0] === p));
const rotos = new Map();
const avisos = new Set();

for await (const archivo of archivosHtml(raiz)) {
  const html = await readFile(archivo, 'utf8');
  const paginaUrl = '/' + posix.relative(raiz.replaceAll('\\', '/'), archivo.replaceAll('\\', '/')).replace(/index\.html$/, '');
  const atributos = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g), ...html.matchAll(/\ssrcset="([^"]+)"/g)];
  for (const [, valor] of atributos) {
    for (const parte of valor.split(',')) {
      const url = parte.trim().split(/\s+/)[0];
      if (!url || /^(https?:|mailto:|tel:|data:|#|javascript:)/.test(url)) continue;
      const absoluta = url.startsWith('/') ? url : posix.join(paginaUrl, url);
      if (await existe(absoluta)) continue;
      if (esPendiente(absoluta)) avisos.add(absoluta.split(/[?#]/)[0]);
      else rotos.set(absoluta, [...(rotos.get(absoluta) ?? []), paginaUrl]);
    }
  }
}

if (avisos.size) console.log(`Aviso: ${avisos.size} rutas previstas para fases siguientes:\n  ${[...avisos].sort().join('\n  ')}`);
if (rotos.size) {
  console.error(`\n✗ ${rotos.size} enlaces internos rotos:`);
  for (const [url, paginas] of rotos) console.error(`  ${url}  (en ${[...new Set(paginas)].join(', ')})`);
  process.exit(1);
}
console.log('✓ Todos los enlaces internos existen.');
