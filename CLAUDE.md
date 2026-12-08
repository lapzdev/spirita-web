# CLAUDE.md · Revista Spirita

Web de Revista Spirita (revistaspirita.com), revista digital en español.

Antes de cualquier tarea, lee:

1. `BUILD.md`: qué construir, stack, modelo de datos, permisos, alojamiento en Hostinger, fases y criterios de aceptación.
2. `DIRECCION-ARTISTICA.md`: identidad visual «Signos · Almanaque nocturno». Toda decisión de diseño sale de ahí.

Reglas rápidas:

- Astro en modo **estático** (sin adaptador de servidor). El resultado se sube a Hostinger (`public_html`) con GitHub Actions y `rsync` por SSH. Nunca se sube nada a mano.
- Lo que necesita secretos (boletín, formularios, reconstrucciones, avisos) va en Supabase Edge Functions. Los permisos viven en RLS de Supabase, nunca en la UI. `service_role` jamás en el repositorio, en Hostinger ni en el navegador.
- Redirecciones, HTTPS, cabeceras y caché en `public/.htaccess` (Apache de Hostinger).
- Interfaz, comentarios y documentación en español; identificadores de código y columnas en inglés.
- Páginas públicas casi sin JavaScript. Productos de afiliación solo al final del artículo, con `rel="sponsored nofollow"` y aviso visible.
- No inventar contenido, fuentes ni testimonios: usar `[PENDIENTE: …]`.
- Trabaja por fases y en ramas (`develop` → pruebas.revistaspirita.com, `main` → producción); anota las decisiones en `docs/decisiones.md`.
