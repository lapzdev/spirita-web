/** Estados editoriales de un artículo (enum `article_status`, BUILD.md §5) y su nombre visible. */
export type EstadoArticulo =
  | 'draft'
  | 'in_review'
  | 'changes_requested'
  | 'approved'
  | 'scheduled'
  | 'published'
  | 'archived';

export const NOMBRES_ESTADO: Record<EstadoArticulo, string> = {
  draft: 'Borrador',
  in_review: 'En revisión',
  changes_requested: 'Cambios pedidos',
  approved: 'Aprobado',
  scheduled: 'Programado',
  published: 'Publicado',
  archived: 'Archivado',
};
