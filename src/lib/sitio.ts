/**
 * Datos generales del sitio. En la fase 1 parte de esto vendrá de `site_settings`
 * (Supabase). Los valores null se muestran como [PENDIENTE] en la interfaz.
 */
export const SITIO = {
  nombre: 'Revista Spirita',
  dominio: 'revistaspirita.com',
  /** La canónica siempre es producción, sin www (BUILD.md §13.2). */
  urlCanonica: 'https://revistaspirita.com',
  descripcion: 'Revista digital en español sobre la búsqueda de sentido.',
  /** Pendiente de que el Community Manager confirme las cuentas. */
  redes: [
    { nombre: 'Instagram', url: null },
    { nombre: 'TikTok', url: null },
  ] as { nombre: string; url: string | null }[],
} as const;

/** Menú secundario: en el pie y en el desplegable «Más» de la cabecera. */
export const MENU_SECUNDARIO = [
  { texto: 'Sobre Spirita', href: '/sobre/' },
  { texto: 'Autores', href: '/autores/' },
  { texto: 'Colabora', href: '/colabora/' },
] as const;

export const MENU_REVISTA = [
  ...MENU_SECUNDARIO,
  { texto: 'Boletín', href: '/boletin/' },
  { texto: 'Archivo', href: '/archivo/' },
  { texto: 'Contacto', href: '/contacto/' },
] as const;

export const MENU_LEGAL = [
  { texto: 'Afiliación', href: '/legal/afiliacion/' },
  { texto: 'Privacidad', href: '/legal/privacidad/' },
  { texto: 'Cookies', href: '/legal/cookies/' },
  { texto: 'Términos', href: '/legal/terminos/' },
  { texto: 'Aviso legal', href: '/legal/aviso-legal/' },
] as const;

/** Entorno de build: local, pruebas o produccion. Solo producción se indexa. */
export const ENTORNO = (import.meta.env.PUBLIC_ENTORNO ?? 'local') as 'local' | 'pruebas' | 'produccion';
export const ES_PRODUCCION = ENTORNO === 'produccion';
