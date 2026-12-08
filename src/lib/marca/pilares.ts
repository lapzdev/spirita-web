/**
 * Los siete pilares de Spirita.
 * En la fase 1 esta lista vivirá en la tabla `pillars` de Supabase; mientras tanto es la
 * fuente única para la navegación, la página de estilo y las pruebas.
 *
 * Las descripciones son provisionales: salen de la columna «Idea» de los glifos en
 * DIRECCION-ARTISTICA.md §6.1. El Editor debe escribir las definitivas.
 */
export type SlugPilar =
  | 'filosofia'
  | 'espiritualidad'
  | 'misterio'
  | 'bienestar'
  | 'arte'
  | 'actualidad'
  | 'sexualidad';

export interface Pilar {
  slug: SlugPilar;
  nombre: string;
  descripcion: string;
  /** Solo Sexualidad muestra el aviso de contenido adulto (BUILD.md §5, guía §9). */
  avisoAdulto: boolean;
}

export const PILARES: readonly Pilar[] = [
  { slug: 'filosofia', nombre: 'Filosofía', descripcion: 'El logos, el horizonte de la pregunta.', avisoAdulto: false },
  { slug: 'espiritualidad', nombre: 'Espiritualidad', descripcion: 'La práctica, la luz interior.', avisoAdulto: false },
  { slug: 'misterio', nombre: 'Misterio', descripcion: 'Lo oculto, lo que se revela por fases.', avisoAdulto: false },
  { slug: 'bienestar', nombre: 'Bienestar', descripcion: 'Cuerpo y mente en equilibrio.', avisoAdulto: false },
  { slug: 'arte', nombre: 'Arte', descripcion: 'La forma y el gesto.', avisoAdulto: false },
  { slug: 'actualidad', nombre: 'Actualidad', descripcion: 'Lo que pasa hoy.', avisoAdulto: false },
  { slug: 'sexualidad', nombre: 'Sexualidad', descripcion: 'Encuentro, vínculo, consentimiento.', avisoAdulto: true },
];

/** Tipos de pieza que aparecen en el antetítulo (BUILD.md §7). */
export const TIPOS_DE_PIEZA = ['Ensayo', 'Guía', 'Entrevista', 'Crónica', 'Columna', 'Noticia'] as const;
export type TipoDePieza = (typeof TIPOS_DE_PIEZA)[number];

export function buscarPilar(slug: SlugPilar): Pilar {
  const pilar = PILARES.find((p) => p.slug === slug);
  if (!pilar) throw new Error(`Pilar desconocido: ${slug}`);
  return pilar;
}
