/**
 * robots.txt según el entorno (BUILD.md §12 y §13.2).
 * - pruebas y local: se bloquea todo (además, cada página lleva noindex).
 * - producción: fuera de buscadores el panel, las redirecciones de afiliación,
 *   la página de estilo y los resultados de búsqueda.
 * El sitemap se añadirá en la fase 1, cuando haya páginas públicas que listar.
 */
import type { APIRoute } from 'astro';
import { ES_PRODUCCION } from '@/lib/sitio';

export const GET: APIRoute = () => {
  const texto = ES_PRODUCCION
    ? ['User-agent: *', 'Disallow: /panel/', 'Disallow: /ir/', 'Disallow: /_estilo/', 'Disallow: /buscar/?q=', ''].join('\n')
    : ['# Vista previa: no indexar', 'User-agent: *', 'Disallow: /', ''].join('\n');
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
