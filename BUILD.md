# BUILD.md · Construcción de la web de Revista Spirita

Instrucciones para que Claude Code construya la nueva web de **Revista Spirita** (`revistaspirita.com`). Léelas completas antes de escribir código. La guía visual está en `DIRECCION-ARTISTICA.md` y es de obligado cumplimiento para cualquier decisión de diseño.

Cuando una instrucción de este documento choque con lo que pida una persona del equipo en la conversación, manda la persona. Cuando algo no esté definido aquí, elige la opción más simple que cumpla los criterios de aceptación y déjala anotada en `docs/decisiones.md`.

---

## 1. Objetivo

Spirita es una revista digital en español sobre la búsqueda de sentido: filosofía, espiritualidad, misterio, bienestar, arte, actualidad y sexualidad. La web es **el hogar de los artículos completos**. Las redes sociales son el escaparate: publican extractos con gancho y llevan a la web.

La web tiene que conseguir cuatro cosas, en este orden:

1. **Lectura excelente** en móvil: rápida, legible, sin ruido.
2. **Descubrimiento**: que quien llega por un artículo lea otro y se suscriba al boletín.
3. **Ingresos discretos**: recomendaciones de afiliación (Hotmart) siempre al final del artículo, después de aportar valor, con aviso visible.
4. **Trabajo editorial sencillo** para un equipo de 3 a 4 personas con varios roles cada una.

### Principios no negociables

- La web pública **se sigue viendo aunque el panel o la base de datos fallen**. Las páginas públicas se generan como HTML estático.
- Cero JavaScript en páginas públicas salvo donde aporte algo concreto (buscador, conmutador de tema, compartir). Nada de frameworks de cliente en la parte pública.
- Accesibilidad WCAG 2.2 AA como mínimo.
- Todo el texto de interfaz, los comentarios del código y la documentación, en español. Los identificadores de código y las columnas de la base de datos, en inglés (compatibilidad con librerías). Los tokens de marca conservan sus nombres en español (`--noche`, `--oro`).
- Transparencia comercial: ningún enlace de afiliación sin `rel="sponsored"` y sin aviso visible junto a él.

---

## 2. Punto de partida: el repositorio actual

`github.com/lapzdev/spirita-web` contiene hoy un sitio estático (HTML + `assets/css/estilos.css`, sin JavaScript) con la identidad **Signos** y 7 artículos. Conserva:

| Qué | Dónde está hoy | Qué hacer |
|---|---|---|
| Isotipo del ojo con rayos | `assets/imagenes/ojo-spirita.svg` | Conservar. Pasa a `src/assets/marca/`. |
| Paleta Signos | `:root` de `estilos.css` | Evoluciona según `DIRECCION-ARTISTICA.md`. |
| Jost y Spectral (WOFF2 locales, OFL) | `assets/fuentes/` | Conservar, ampliar pesos (ver guía visual). |
| Estructura de artículo (índice desplegable, prosa, fuentes, tarjeta de producto, relacionados) | `articulos/*/index.html` | Base de la plantilla de artículo. |
| Separar tradición, experiencia e investigación | Voz editorial | Se convierte en un bloque de contenido propio (sección 7). |
| 7 artículos y sus fotos de Pexels con crédito | `articulos/`, `assets/imagenes/` | Migrar como contenido inicial (sección 14, fase 1). |
| Comentarios en español que explican el código | Todo el repo | Mantener el hábito. |

Mapa de migración de URLs antiguas (redirecciones 301). Confirmar los pilares con el Editor antes de publicar:

| URL antigua | Pilar propuesto | URL nueva |
|---|---|---|
| `/articulos/presentacion/` | (página institucional) | `/sobre/carta-de-presentacion/` |
| `/articulos/casualizacion/` | Filosofía | `/filosofia/casualizacion/` |
| `/articulos/ley-de-la-atraccion/` | Espiritualidad | `/espiritualidad/ley-de-la-atraccion/` |
| `/articulos/tarot/` | Misterio | `/misterio/tarot/` |
| `/articulos/horoscopo/` | Misterio | `/misterio/horoscopo/` |
| `/articulos/yoga/` | Bienestar | `/bienestar/yoga/` |
| `/articulos/sexualidad-consciente/` | Sexualidad | `/sexualidad/sexualidad-consciente/` |
| `/articulos/` | | `/archivo/` |

**No edites ni borres el sitio actual hasta que la nueva web esté aprobada.** Trabaja en una rama nueva; el sitio estático actual queda como referencia.

---

## 3. Stack recomendado

| Pieza | Elección | Por qué |
|---|---|---|
| Framework | **Astro** (última versión estable, hoy la 6.x) con TypeScript estricto | Genera HTML estático por defecto, cero JS salvo islas, excelente para SEO y contenido. Aquí se usa **solo en modo estático** (`output: 'static'`), sin adaptador de servidor. |
| Estilos | **CSS propio con capas (`@layer`) y custom properties**, sin Tailwind | La identidad ya está en CSS con tokens. Un sistema pequeño de tokens + componentes es más fácil de mantener por un equipo no técnico que clases utilitarias. |
| Base de datos, auth y archivos | **Supabase** (plan gratuito) | Postgres con seguridad por filas (RLS), login por enlace mágico, almacenamiento de imágenes. |
| Alojamiento | **Hostinger** (plan contratado por el equipo, con el dominio `revistaspirita.com` y los correos) | Ya está pagado, incluye SSL, correo con el dominio, copias de seguridad y Apache con `.htaccess` para redirecciones y cabeceras. Sirve archivos estáticos; no hace falta Node.js en el servidor. |
| Lógica de servidor | **Supabase Edge Functions** | Boletín, formularios y disparo de reconstrucciones. Así Hostinger solo sirve archivos y las claves secretas viven en Supabase. |
| Construcción y despliegue | **GitHub Actions** | Compila Astro y sube el resultado a Hostinger por SSH (`rsync`). Gratis para este volumen. |
| Editor de artículos | **Tiptap** (núcleo + extensiones libres) | Editor visual amigable para columnistas, guarda JSON estructurado que controlamos al renderizar. |
| Buscador | **Pagefind** | Índice estático generado en el build, sin servidor, sin coste. |
| Boletín | **MailerLite** (verificar límites del plan gratuito al contratar) | Doble opt-in, formularios embebibles, automatizaciones básicas. El boletín es el canal propio de Spirita. |
| Analítica | **Umami Cloud** (plan gratuito; verificar límites al contratar) | Sin cookies, sin banner, script de unos 2 KB. Es el único script de terceros permitido en páginas públicas. |
| Imágenes sociales | Generación en build con **Satori** (`satori` + `@resvg/resvg-js`) | Una imagen de vista previa propia para cada artículo, con la plantilla de marca. |
| Pruebas | **Vitest** (lógica), **Playwright** + `@axe-core/playwright` (e2e y accesibilidad), **Lighthouse CI** (rendimiento) | |

### Cómo se publica un artículo (arquitectura)

1. **Todo el sitio es estático**, también el panel. Astro genera HTML, CSS y el mínimo JS en `dist/`, y GitHub Actions lo sube a `public_html` de Hostinger.
2. Las páginas públicas se **prerenderizan** en el build leyendo de Supabase con la clave `anon` (que, por RLS, solo ve artículos publicados).
3. Al publicar o despublicar, un **Database Webhook de Supabase** llama a la Edge Function `trigger-build`, que pide a GitHub (`repository_dispatch`) una nueva compilación. El artículo aparece en la web en 2 a 4 minutos.
4. Los artículos **programados** se publican con `pg_cron` (cada 10 minutos cambia `scheduled` a `published` si `scheduled_for <= now()`), lo que dispara el mismo webhook.
5. El **panel** (`/panel/*`) son páginas estáticas que, en el navegador, inician sesión con Supabase Auth y leen y escriben directamente en Supabase. La seguridad la da RLS, no el servidor. Si Supabase está caído, el panel no funciona, pero la web pública sí.
6. Lo que necesita secretos (API de MailerLite, token de GitHub, correo de avisos) vive en **Supabase Edge Functions**, nunca en Hostinger ni en el navegador.

> **Aviso:** el plan gratuito de Supabase pausa los proyectos tras 7 días sin actividad. La web pública no se ve afectada (son archivos en Hostinger), pero el panel y las reconstrucciones sí. Medidas en la sección 13.5.

### Por qué Astro y no HTML, CSS y JS a mano

El resultado que llega al lector es el mismo: HTML, CSS y muy poco JS, sin frameworks. Astro es solo la herramienta que **fabrica** esos archivos antes de subirlos a Hostinger. A mano, con decenas de artículos, habría que:

- Copiar cabecera, pie y metadatos en cada página y corregirlos uno a uno cuando cambien (hoy ya pasa con los 7 artículos).
- Generar a mano portada, páginas de pilar, archivo, autores, RSS, sitemap, JSON-LD e imágenes para redes cada vez que se publica.
- Leer los artículos de Supabase con JS en el navegador, lo que empeora el SEO y hace que la web dependa de que Supabase esté en marcha.
- Optimizar cada imagen en varios tamaños y formatos a mano.

Astro hace todo eso en cada build a partir de componentes y de los datos de Supabase, y sigue sin enviar JS al lector salvo donde lo pedimos.

### Alternativa simple (si el equipo prefiere no usar base de datos al principio)

Astro con **colecciones de contenido en Markdown** dentro del repositorio, y edición desde **Pages CMS** o directamente en GitHub, con el mismo despliegue a Hostinger. Sin login propio, sin panel, sin Supabase. Cumple las fases 0 y 1 de la sección 14. Se migra al stack completo más tarde porque las plantillas, el diseño y las URLs son los mismos. Elegir esta vía solo si la persona responsable lo pide; por defecto, stack completo.

---

## 4. Estructura de carpetas

```text
spirita/
├─ CLAUDE.md                  # resumen corto que apunta a BUILD.md y DIRECCION-ARTISTICA.md
├─ BUILD.md
├─ DIRECCION-ARTISTICA.md
├─ docs/
│  ├─ decisiones.md           # decisiones tomadas durante la construcción
│  ├─ guia-editorial.md       # cómo escribir y publicar (para el equipo)
│  └─ operacion.md            # despliegue, copias, reactivar Supabase
├─ public/
│  ├─ fonts/                  # WOFF2 + licencias OFL
│  ├─ favicon.svg
│  ├─ .htaccess               # HTTPS, redirecciones 301, cabeceras, caché, 404 (sección 13.3)
│  └─ robots.txt
├─ src/
│  ├─ assets/marca/           # ojo, glifos de pilares (SVG)
│  ├─ styles/
│  │  ├─ tokens.css           # color, tipo, espacio, movimiento (claro y oscuro)
│  │  ├─ base.css             # reset, tipografía base, foco
│  │  ├─ layout.css           # contenedor, rejilla, columnas de lectura
│  │  └─ components/          # un archivo por componente
│  ├─ components/
│  │  ├─ public/              # Cabecera, Pie, TarjetaArticulo, TarjetaProducto, Boletin, ...
│  │  ├─ article/             # bloques del cuerpo: Cita, Nota, BloqueFuentes, Lente, ...
│  │  └─ panel/               # componentes del panel
│  ├─ layouts/
│  │  ├─ Base.astro
│  │  ├─ Articulo.astro
│  │  └─ Panel.astro
│  ├─ lib/
│  │  ├─ supabase/            # cliente de build (anon) y cliente de navegador (panel), tipos generados
│  │  ├─ content/             # render del JSON de Tiptap a HTML con lista blanca
│  │  ├─ seo/                 # metadatos, JSON-LD, sitemap
│  │  ├─ social/              # extractos, UTM, imágenes OG
│  │  └─ permisos.ts          # helpers de rol para la UI (la seguridad real está en RLS)
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ [pilar]/index.astro
│  │  ├─ [pilar]/[slug].astro
│  │  ├─ secciones/[slug].astro
│  │  ├─ autores/index.astro
│  │  ├─ autores/[slug].astro
│  │  ├─ archivo.astro
│  │  ├─ buscar.astro
│  │  ├─ boletin.astro
│  │  ├─ enlaces.astro        # "enlace en la bio" de redes
│  │  ├─ sobre/...
│  │  ├─ colabora.astro
│  │  ├─ contacto.astro
│  │  ├─ legal/[slug].astro
│  │  ├─ ir/[producto].astro  # página de redirección de afiliación (sección 7)
│  │  ├─ og/[slug].png.ts     # imagen social generada
│  │  ├─ rss.xml.ts
│  │  └─ panel/...            # páginas estáticas con islas que hablan con Supabase (sección 9)
├─ supabase/
│  ├─ migrations/             # SQL versionado: tablas, RLS, funciones, cron
│  ├─ functions/              # Edge Functions: trigger-build, subscribe, contact, notify, keepalive
│  └─ seed.sql                # pilares, roles, artículos migrados
├─ tests/
│  ├─ e2e/
│  └─ unit/
└─ .github/workflows/
   ├─ ci.yml                  # tipos, lint, pruebas, Lighthouse en cada PR
   ├─ deploy.yml              # build + rsync a Hostinger (push a main, repository_dispatch, cada noche)
   └─ keepalive.yml           # consulta ligera a Supabase cada 3 días
```

---

## 5. Modelo de datos (Supabase / Postgres)

Todas las tablas con `id uuid primary key default gen_random_uuid()`, `created_at` y `updated_at` (trigger). Genera los tipos de TypeScript con `supabase gen types`.

### Tipos enumerados

```sql
create type app_role as enum ('direccion', 'editor', 'columnista', 'community');
-- Fase 2: 'colaborador' (columnista externo con suscripción) y 'lector'.

create type article_status as enum (
  'draft',              -- borrador
  'in_review',          -- en revisión
  'changes_requested',  -- cambios pedidos por el editor
  'approved',           -- aprobado, listo para programar
  'scheduled',          -- programado
  'published',          -- publicado
  'archived'            -- retirado de la web (la URL redirige o devuelve 410)
);

create type pillar_kind as enum ('pillar', 'rotating');
create type social_network as enum ('instagram', 'tiktok', 'facebook', 'x', 'threads', 'pinterest', 'youtube', 'newsletter');
```

### Tablas

| Tabla | Campos clave | Notas |
|---|---|---|
| `profiles` | `id` (= `auth.users.id`), `display_name`, `slug`, `bio`, `avatar_path`, `public` (bool), `socials` (jsonb) | Perfil público del autor. Se crea por trigger al dar de alta un usuario. |
| `user_roles` | `user_id`, `role app_role` | **Varios roles por persona** (el equipo es pequeño y los roles se intercambian). PK compuesta. |
| `pillars` | `slug`, `name`, `kind`, `description`, `glyph` (nombre del SVG), `sort_order`, `adult_notice` (bool), `active` | Los 7 pilares + secciones rotativas. Solo `sexualidad` lleva `adult_notice = true`. |
| `articles` | `slug`, `pillar_id`, `author_id`, `title`, `dek` (entradilla), `body` (jsonb de Tiptap), `takeaway` (idea para llevarse), `cover_path`, `cover_alt`, `cover_credit`, `cover_credit_url`, `seo_title`, `seo_description`, `status`, `scheduled_for`, `published_at`, `updated_major_at`, `reading_minutes`, `adult_notice`, `featured` (bool), `product_id` (nullable) | `slug` único por pilar. `reading_minutes` se calcula al guardar. |
| `article_coauthors` | `article_id`, `profile_id` | Opcional. |
| `article_sources` | `article_id`, `label`, `url`, `kind` (`tradicion`, `investigacion`, `testimonio`, `otro`), `sort_order` | Fuentes visibles al final. |
| `article_revisions` | `article_id`, `body`, `title`, `dek`, `created_by` | Se guarda una revisión en cada cambio de estado. |
| `editorial_comments` | `article_id`, `author_id`, `body`, `anchor` (texto citado, opcional), `resolved` | Comentarios del editor al columnista. |
| `products` | `name`, `slug`, `platform` (`hotmart`, `otro`), `affiliate_url`, `image_path`, `image_alt`, `pitch` (por qué lo recomendamos), `active`, `last_checked_at`, `notes` (internas) | `affiliate_url` nunca se expone al cliente fuera de `/ir/`. |
| `affiliate_clicks` | `product_id`, `article_id`, `clicked_at`, `referrer_network` | **Sin IP ni datos personales.** Solo para saber qué artículos convierten. |
| `social_posts` | `article_id`, `network`, `hook` (texto del extracto), `utm_url`, `asset_path`, `scheduled_for`, `status` (`idea`, `ready`, `scheduled`, `posted`), `posted_url`, `owner_id` | Calendario del Community Manager. |
| `tasks` | `title`, `assignee_id`, `due_on`, `status`, `article_id` (opcional) | Tablero simple para Dirección. |
| `site_settings` | `key`, `value` (jsonb) | Destacado de portada, textos del pie, enlaces de redes. |

Almacenamiento: bucket `media` (público para lectura de imágenes de artículos publicados; escritura solo para el equipo) y bucket `drafts` (privado). Límite de 2 MB por imagen subida; el build genera las variantes optimizadas.

### Funciones de ayuda para RLS

```sql
-- Devuelve true si el usuario actual tiene el rol indicado.
create function public.has_role(r app_role) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from user_roles where user_id = auth.uid() and role = r);
$$;

create function public.is_team() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from user_roles where user_id = auth.uid());
$$;
```

### Políticas de seguridad por rol (RLS activado en todas las tablas)

| Tabla | Público (`anon`) | Columnista | Editor | Community | Dirección |
|---|---|---|---|---|---|
| `articles` | `select` si `status = 'published' and published_at <= now()` | `select` los suyos; `insert` con `author_id = auth.uid()` y `status = 'draft'`; `update` los suyos solo en `draft` o `changes_requested` | `select` y `update` todos | `select` en `approved`, `scheduled`, `published` | Todo |
| `article_sources`, `article_coauthors` | `select` si el artículo es visible | Mismo alcance que su artículo | Todos | `select` | Todo |
| `article_revisions`, `editorial_comments` | Nada | `select` de sus artículos; `insert` comentarios en sus artículos | Todo | Nada | Todo |
| `profiles` | `select` si `public` | `update` el propio | `select` todos | `select` todos | Todo |
| `user_roles` | Nada | `select` los propios | `select` | `select` los propios | Todo (única que asigna roles) |
| `pillars` | `select` si `active` | `select` | `select` | `select` | Todo |
| `products` | Solo la vista `products_public` (productos activos enlazados a artículos publicados: nombre, imagen, texto y URL), para generar las tarjetas y `/ir/` en el build | `select` (para sugerir) | Todo | `select` | Todo |
| `affiliate_clicks` | `insert` solo vía la función `log_click` | Nada | `select` | `select` | `select` |
| `social_posts` | Nada | `select` de sus artículos | `select` | Todo | Todo |
| `tasks`, `site_settings` | `site_settings`: `select` de claves públicas | `select` sus tareas | `select`/`update` | `select`/`update` | Todo |

**Los cambios de estado no se hacen con `update` directo.** Se hacen con funciones `security definer` que validan quién puede hacer cada transición y guardan una revisión:

| Función | Quién | Transición |
|---|---|---|
| `submit_for_review(article_id)` | Autor | `draft` / `changes_requested` → `in_review` |
| `request_changes(article_id, comment)` | Editor | `in_review` → `changes_requested` |
| `approve(article_id)` | Editor | `in_review` → `approved` |
| `schedule(article_id, at)` | Editor, Dirección | `approved` → `scheduled` |
| `publish_now(article_id)` | Editor, Dirección | `approved` / `scheduled` → `published` |
| `unpublish(article_id)` | Editor, Dirección | `published` → `archived` |
| `log_click(product_slug, article_slug, network)` | Público (rol `anon`) | Inserta en `affiliate_clicks` |

Un trigger `before update` en `articles` impide que nadie cambie `status`, `published_at` o `author_id` fuera de estas funciones. Escribe pruebas SQL (pgTAP o pruebas de integración con usuarios de cada rol) que demuestren que un columnista **no** puede publicar ni leer borradores ajenos, y que `anon` no ve nada sin publicar.

---

## 6. Páginas públicas

| Ruta | Contenido | Notas |
|---|---|---|
| `/` | Destacado principal, últimos artículos, franja de los 7 pilares, "Lo más leído" (manual en fase 1), invitación al boletín, carta editorial | Sin carrusel automático. |
| `/[pilar]/` | Cabecera del pilar con su glifo y descripción, destacado del pilar, lista paginada (12 por página) | `sexualidad` muestra el aviso de contenido adulto en la cabecera. |
| `/[pilar]/[slug]/` | Artículo (sección 7) | |
| `/secciones/[slug]/` | Secciones rotativas | Misma plantilla que un pilar. |
| `/autores/` y `/autores/[slug]/` | Equipo y colaboradores; perfil con bio, redes y artículos | `ProfilePage` + `Person` en JSON-LD. |
| `/archivo/` | Todos los artículos por fecha, filtrables por pilar (filtro con enlaces, sin JS) | |
| `/buscar/` | Pagefind | Única página con JS de búsqueda. |
| `/boletin/` | Qué recibe quien se suscribe, frecuencia, último número, formulario | |
| `/enlaces/` | Página "enlace en la bio": últimos artículos con UTM, boletín, redes | Imprescindible para Instagram y TikTok. |
| `/sobre/`, `/sobre/carta-de-presentacion/` | Visión, criterio editorial, cómo distinguimos tradición, experiencia e investigación | |
| `/colabora/` | Para columnistas y marcas: qué buscamos, cómo proponer | Formulario sencillo (sección 11). |
| `/contacto/` | Correo y formulario | |
| `/legal/afiliacion/`, `/legal/privacidad/`, `/legal/cookies/`, `/legal/terminos/`, `/legal/aviso-legal/` | Textos legales | El aviso legal es obligatorio si la revista opera desde España (LSSI). Textos finales revisados por quien lleve Legal. |
| `/404` | Página con buscador y pilares | |
| `/rss.xml`, `/sitemap-index.xml`, `/robots.txt` | | |

Fase 2 (no construir ahora): `/cuenta/`, `/comunidad/`, `/tienda/`, `/cursos/`, `/membresia/`.

### Cabecera y navegación

- Marca (ojo + SPIRITA) a la izquierda; a la derecha, Boletín (botón), Buscar (icono con texto accesible) y el conmutador de tema.
- Segunda línea con los 7 pilares como navegación horizontal desplazable en móvil (no menú hamburguesa para los pilares: deben verse).
- Menú secundario (Sobre, Autores, Colabora) en el pie y en un `<details>` "Más" de la cabecera.

---

## 7. Anatomía del artículo

Orden fijo. Cada parte es un componente.

1. **Ruta** (migas): Inicio › Pilar.
2. **Antetítulo**: glifo + pilar · tipo de pieza (Ensayo, Guía, Entrevista, Crónica, Columna, Noticia).
3. **Título**: atrae sin engañar. Máximo ~70 caracteres para SEO; el título SEO puede ser distinto.
4. **Entradilla** (`dek`): 1 o 2 frases que prometen lo que el artículo cumple.
5. **Firma**: autor con avatar, fecha de publicación, fecha de actualización si hubo cambios relevantes, minutos de lectura.
6. **Aviso de contenido adulto** si `adult_notice` (sección 9 de la guía visual).
7. **Imagen principal** con texto alternativo y crédito enlazado.
8. **Índice** desplegable (`<details>`) generado de los H2; fijo en la columna lateral en escritorio.
9. **Cuerpo**. Bloques permitidos en el editor (lista blanca; todo lo demás se descarta al renderizar):
   - Párrafo, H2, H3, listas, negrita, cursiva, enlace (externos con `rel="noopener"`).
   - **Cita** (con atribución) y **Cita destacada** (pull quote, máximo una por artículo).
   - **Imagen** con pie y crédito (alt obligatorio para guardar).
   - **Lente**: caja que marca si un pasaje habla desde la **Tradición**, la **Experiencia** o la **Investigación**. Es la seña editorial de Spirita.
   - **Nota** (aclaración, advertencia de salud, "consulta con un profesional").
   - **Embed** de YouTube/Instagram/Spotify con fachada ligera (miniatura + clic para cargar, sin cargar terceros antes).
   - **Separador** (ornamento de la guía visual).
10. **Para llevarte** (`takeaway`): la idea con la que te quedas, en un bloque destacado.
11. **Fuentes y lecturas**, agrupadas por tipo.
12. **Recomendación** (si hay `product_id`): la tarjeta de producto, **siempre aquí, nunca antes**. Título de sección: "Si quieres ir más allá". Incluye por qué la recomendamos, enlace `/ir/<producto>?a=<articulo>` con `rel="sponsored nofollow"` y el aviso: *"Si compras desde este enlace, Spirita puede recibir una comisión. No cambia el precio para ti."* con enlace a `/legal/afiliacion/`.
13. **Boletín**: invitación contextual ("Cada domingo, una lectura de [pilar] y otra sorpresa").
14. **Compartir**: copiar enlace, WhatsApp, Telegram, X, Facebook, Pinterest (enlaces de intención, sin scripts de terceros) y `navigator.share` en móvil como mejora progresiva.
15. **Sigue leyendo**: 3 artículos relacionados (mismo pilar + otro pilar), elegidos en build.
16. **Autor**: mini biografía con enlace a su perfil.

Reglas del editor para el columnista: no se puede enviar a revisión sin título, entradilla, imagen con alt y crédito, pilar, al menos una fuente y `takeaway`. Avisa (sin bloquear) si el cuerpo tiene menos de 600 palabras o más de un H1.

### Redirección de afiliación `/ir/[producto]`

Como el hosting es estático, el build genera una página mínima por producto activo en `/ir/<producto>/`:

1. Un script en línea lee `?a=<articulo>` y `utm_source`, llama a la función `log_click` de Supabase con `fetch(..., { keepalive: true })` y, sin esperar respuesta más de 300 ms, hace `location.replace(affiliate_url)`.
2. Sin JS, un enlace visible «Continuar a la tienda» con `rel="sponsored nofollow"`.
3. `<meta name="robots" content="noindex, nofollow">`, y `.htaccess` añade `X-Robots-Tag: noindex` y `Cache-Control: no-store` para `/ir/`. `robots.txt` bloquea `/ir/`.
4. Si un producto se desactiva, el siguiente build sustituye su página por una redirección al artículo de origen.

La tabla de productos se lee en build con una clave de solo lectura específica (Edge Function o vista `products_public` con RLS para `anon`), nunca con `service_role` en GitHub.

---

## 8. Flujo editorial

```text
 Columnista            Editor                         Editor / Dirección       Sistema
 ──────────            ──────                         ─────────────────        ───────
 Borrador ──enviar──▶ En revisión ──aprobar──▶ Aprobado ──programar──▶ Programado ──cron──▶ Publicado
     ▲                    │                              └──publicar ya──────────────────▶ Publicado
     └──── Cambios pedidos ◀──pedir cambios──┘                                             │
                                                                         retirar ◀────────┘ Archivado
```

- Una persona con varios roles puede aprobar su propio artículo **solo si tiene rol Editor**, y el panel avisa: "Estás aprobando un texto tuyo. ¿Lo ha leído otra persona?" (sin bloquear; el equipo es pequeño).
- Al pasar a `approved`, el Community Manager ve el artículo en su cola para preparar extractos.
- Al publicar: reconstrucción del sitio, se genera la imagen OG, se notifica al equipo por correo (Edge Function `notify` con el SMTP de Hostinger) y aparece en `/enlaces/`.
- Una corrección menor en un artículo publicado la hace el Editor directamente (crea revisión y dispara build). Un cambio sustancial actualiza `updated_major_at` y se muestra "Actualizado el…".

---

## 9. Panel del equipo (`/panel`)

Login con **enlace mágico por correo** (Supabase Auth). Sin registro público: Dirección invita a cada persona desde el panel. La sesión la gestiona `supabase-js` en el navegador (flujo PKCE). Cada página del panel comprueba la sesión y los roles al cargar y, si faltan, redirige a `/panel/entrar/`. Todo `/panel/` lleva `noindex` y está bloqueado en `robots.txt`. Los enlaces mágicos se envían por el SMTP del correo de Hostinger (sección 13.4), porque el correo por defecto de Supabase tiene un límite muy bajo de envíos por hora. La UI oculta lo que el rol no puede hacer, pero **la seguridad está en RLS**, nunca en la UI.

Diseño del panel: misma marca en modo **Papel** (claro) por defecto, denso y funcional, sin imágenes decorativas. Navegación lateral con los módulos que el usuario puede ver según sus roles (una persona con tres roles ve los tres módulos).

| Vista | Rol | Contenido |
|---|---|---|
| **Inicio** | Todos | "Lo tuyo hoy": artículos que esperan tu acción, tareas, próximas publicaciones. |
| **Mis artículos** | Columnista | Lista con estado (chip de color + texto), botón Nuevo, editor Tiptap con vista previa idéntica a la pública, comentarios del editor, lista de verificación previa al envío, estadísticas básicas de lo publicado (visitas desde la API de Umami si es viable, clics de afiliación). |
| **Revisión** | Editor | Cola `in_review` ordenada por antigüedad; editor con comentarios anclados; botones Pedir cambios / Aprobar; comparación con la revisión anterior; asignar producto recomendado. |
| **Calendario** | Editor, Community, Dirección | Vista mensual y semanal de publicaciones y piezas para redes, con filtros por pilar y red. Programar arrastrando no es necesario en fase 1: basta con elegir fecha. |
| **Redes** | Community | Por cada artículo aprobado: generador de extractos por red (límite de caracteres por red, gancho sugerido = entradilla o cita destacada), enlace con UTM listo para copiar, descarga de imágenes en formatos 1080×1350 y 1080×1920 generadas con la plantilla, estado de cada pieza. |
| **Productos** | Editor, Dirección | Catálogo de productos de afiliación, fecha de última comprobación del enlace, en qué artículos aparece, clics por producto. Aviso si un producto lleva más de 60 días sin comprobar. |
| **Equipo** | Dirección | Invitar, asignar y quitar roles, editar perfiles públicos. |
| **Resumen** | Dirección | Artículos publicados por mes y pilar, clics de afiliación por artículo y producto, suscriptores del boletín (vía API de MailerLite), tareas abiertas. Los ingresos de Hotmart se apuntan a mano por mes en fase 1. |
| **Ajustes** | Dirección | Destacado de portada, enlaces de redes, textos del pie. |

---

## 10. Redes sociales y web

Principio: **la red engancha, la web entrega**. Cada pieza social termina en un enlace a la web.

- **Convención UTM** (generada automáticamente, nunca a mano):
  `?utm_source=<red>&utm_medium=social&utm_campaign=<slug-del-articulo>&utm_content=<formato>`
  Formatos: `carrusel`, `reel`, `historia`, `post`, `hilo`, `pin`. Boletín: `utm_source=boletin&utm_medium=email&utm_campaign=<AAAA-MM-DD>`.
- **Imagen OG** por artículo (1200×630) con la plantilla de la guía visual. Además, metadatos `twitter:card = summary_large_image`.
- **`/enlaces/`** como "enlace en la bio" propio (no Linktree), con los 6 últimos artículos.
- **Programación**: Meta Business Suite (Instagram y Facebook, gratis) y la herramienta gratuita que elija el Community Manager para el resto. **No integrar APIs de publicación automática en fase 1.**
- **Botones de compartir** sin scripts de terceros (sección 7).
- Los embeds de redes en artículos usan fachada (no cargan nada de terceros hasta el clic), por rendimiento y privacidad.

---

## 11. Formularios, boletín y legal

- **Boletín**: formulario propio que envía a la Edge Function `subscribe`, que llama a la API de MailerLite (la clave nunca llega al cliente). Sin JS, el formulario hace un `POST` normal y la función redirige a `/boletin/gracias/`. Doble opt-in. Casilla de consentimiento no premarcada con enlace a privacidad. Mensaje de éxito en la misma página, accesible (`role="status"`).
- **Colabora y contacto**: Edge Function `contact` que guarda en una tabla `inbox` (solo Dirección puede leer) y envía aviso por correo a `redaccion@revistaspirita.com` por SMTP de Hostinger. Antispam: campo trampa, tiempo mínimo de relleno (3 s) y límite de envíos por IP con hash en memoria de la función (sin guardar la IP).
- **Cookies**: con Umami y sin embeds cargados antes del clic, no hacen falta cookies no esenciales ni banner. Si alguien añade una herramienta con cookies, hay que añadir consentimiento previo. Documentarlo en `/legal/cookies/`.
- **Afiliación**: aviso general en `/legal/afiliacion/`, aviso visible junto a cada enlace, y mención en el pie ("Algunos enlaces son de afiliación"). Revisar las condiciones de Hotmart sobre uso de imágenes y marcas antes de cada producto.
- **Salud**: los artículos de bienestar, psicología y sexualidad que den pautas incluyen la Nota "Esto no sustituye la consulta con un profesional".

---

## 12. SEO, accesibilidad y rendimiento

### SEO

- `<title>` y `meta description` propios por página; canónica absoluta con `https://revistaspirita.com`.
- JSON-LD: `NewsMediaOrganization` + `WebSite` con `SearchAction` en la portada; `Article` (con `author`, `datePublished`, `dateModified`, `image`, `articleSection` = pilar) en cada artículo; `BreadcrumbList`; `Person` en autores.
- `sitemap-index.xml` con `lastmod` real; RSS completo por pilar y general.
- URLs en minúsculas, sin tildes, con guiones; sin fechas en la URL.
- Encabezados jerárquicos (un solo H1). Enlaces internos descriptivos.
- `hreflang` no hace falta en fase 1 (solo español). `lang="es"` en `<html>`.
- No indexar: `/panel/`, `/ir/`, `/buscar/?q=`, páginas de paginación más allá de la 1 con `noindex, follow` solo si generan contenido duplicado.
- El contenido de sexualidad es educativo: **no** se marca como adulto para buscadores, y no se publica contenido explícito.

### Accesibilidad (WCAG 2.2 AA)

- Contraste según la guía visual (todos los pares ya calculados). Foco visible siempre (`:focus-visible`, contorno oro 2 px con separación).
- Enlace "Saltar al contenido". Landmarks correctos. Objetivos táctiles de al menos 44×44 px.
- Todo lo interactivo funciona con teclado. Menús con elementos nativos (`<details>`, `<dialog>`).
- Imágenes informativas con `alt`; decorativas con `alt=""`. El editor no deja guardar una imagen sin decidir su `alt`.
- `prefers-reduced-motion` y `prefers-color-scheme` respetados.
- Formularios con `<label>` visible, errores en texto junto al campo y resumen al enviar.
- Pruebas automáticas con axe en cada página tipo + revisión manual con lector de pantalla (VoiceOver o NVDA) antes de cada fase.

### Rendimiento (presupuestos que la CI comprueba)

| Métrica | Objetivo |
|---|---|
| Transferencia inicial de un artículo típico (caché fría, sin imagen principal) | ≤ 100 KB |
| Con imagen principal | ≤ 250 KB |
| JS en páginas públicas (excepto `/buscar/`) | ≤ 5 KB (conmutador de tema y compartir) |
| LCP (móvil, 4G simulada) | < 2,0 s |
| CLS | < 0,05 |
| INP | < 200 ms |
| Lighthouse (rendimiento, accesibilidad, buenas prácticas, SEO) | ≥ 95 en las cuatro |

Imágenes: AVIF y WebP con `srcset` (480, 768, 1200, 1600), dimensiones explícitas, `fetchpriority="high"` solo en la principal, `loading="lazy"` en el resto. Fuentes: solo WOFF2 propias, `font-display: swap`, precarga de Spectral 400 y Jost 500, subconjunto latino.

---

## 13. Alojamiento en Hostinger

El equipo ya tiene un plan de Hostinger con el dominio `revistaspirita.com` y el correo. Hostinger **solo sirve archivos estáticos** (HTML, CSS, JS, imágenes) generados por Astro. No se usa PHP, WordPress, bases de datos MySQL ni Node.js de Hostinger: la parte dinámica está en Supabase. Así el sitio funciona en cualquier plan de Hostinger y se podría mover a otro alojamiento sin reescribir nada.

### 13.1 Antes de empezar: comprobar el plan

Tarea para Dirección (no para Claude Code), en hPanel → **Facturación**:

- [ ] Si los ~33 USD son **por mes** o el **total del periodo contratado**. Hostinger suele cobrar todo el periodo por adelantado con precio de promoción.
- [ ] **Fecha y precio de renovación** del plan. Al renovar suele subir bastante respecto al precio de entrada.
- [ ] Si el dominio va incluido gratis el primer año y **cuánto cuesta renovarlo** después.
- [ ] Que la **renovación automática** del dominio esté activada. Si el dominio caduca, se caen la web y el correo a la vez.
- [ ] Qué incluye el plan: **acceso SSH**, frecuencia de **copias de seguridad** (semanal o diaria), número de **buzones de correo** y si hay CDN.

Anota las respuestas en `docs/operacion.md`.

### 13.2 Estructura en Hostinger

| Sitio | Carpeta en el servidor | Origen |
|---|---|---|
| `revistaspirita.com` (producción) | `~/domains/revistaspirita.com/public_html/` | Rama `main` |
| `pruebas.revistaspirita.com` (vista previa) | `~/domains/pruebas.revistaspirita.com/public_html/` (o la que cree hPanel para el subdominio) | Rama `develop` y PRs bajo demanda |

- Crear el subdominio `pruebas` en hPanel → Dominios → Subdominios.
- Proteger `pruebas` con contraseña (hPanel → Avanzado → **Directorios protegidos con contraseña**), y añadir `noindex` a todas sus páginas con una variable de entorno de build (`PUBLIC_ENTORNO=pruebas`) y `Disallow: /` en su `robots.txt`.
- La URL canónica es **sin `www`**: `https://revistaspirita.com`. `www` redirige con 301.

### 13.3 DNS, SSL y `.htaccess`

**DNS.** Si el dominio se compró en Hostinger, deja sus nameservers y gestiona los registros en hPanel → Dominios → DNS / Nameservers:

| Tipo | Nombre | Valor | Para qué |
|---|---|---|---|
| A | `@` | IP del hosting (la pone hPanel) | Web |
| CNAME | `www` | `revistaspirita.com` | Web |
| A o CNAME | `pruebas` | La que indique hPanel al crear el subdominio | Vista previa |
| MX, TXT (SPF), CNAME/TXT (DKIM) | | Los que crea hPanel al activar el correo | Correo |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:dmarc@revistaspirita.com` | Informes de suplantación. Pasar a `p=quarantine` tras un mes sin problemas |
| CNAME / TXT | Los que indique MailerLite | | Autenticar el envío del boletín desde `boletin@revistaspirita.com` |

**SSL.** hPanel → Seguridad → **SSL**: instalar el certificado gratuito para `revistaspirita.com`, `www` y `pruebas`, y activar «Forzar HTTPS». Comprueba la renovación automática.

**`.htaccess`** (en `public/.htaccess`, se copia a `dist/`). Debe contener, comentado en español:

```apache
# Forzar HTTPS y dominio sin www (una sola redirección)
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^ https://revistaspirita.com%{REQUEST_URI} [L,R=301]

# Redirecciones de la web antigua (sección 2). Se generan en el build desde redirects.ts
Redirect 301 /articulos/tarot/ /misterio/tarot/
# ...

# Página 404 propia
ErrorDocument 404 /404.html

# Cabeceras de seguridad
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
Header always set Content-Security-Policy "default-src 'self'; img-src 'self' data: https://*.supabase.co; connect-src 'self' https://*.supabase.co https://<umami>; script-src 'self' 'sha256-…' https://<umami>; style-src 'self' 'unsafe-inline'; frame-src https://www.youtube-nocookie.com https://open.spotify.com https://www.instagram.com; form-action 'self' https://*.supabase.co"

# Caché: los archivos con hash de Astro son inmutables; el HTML se revalida siempre
<FilesMatch "\.(css|js|woff2|avif|webp|jpg|png|svg)$">
  Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\.html$">
  Header set Cache-Control "public, max-age=0, must-revalidate"
</FilesMatch>

# /ir/ y /panel/ fuera de buscadores y sin caché
<If "%{REQUEST_URI} =~ m#^/(ir|panel)/#">
  Header set X-Robots-Tag "noindex, nofollow"
  Header set Cache-Control "no-store"
</If>
```

Ajusta la CSP a lo que realmente se use y compruébala en la vista previa antes de producción. Activa compresión (Hostinger suele servir gzip/brotli por defecto; verificarlo con las herramientas del navegador).

### 13.4 Correo con el dominio

En hPanel → Correos, crear los buzones:

| Buzón | Uso |
|---|---|
| `hola@` | Contacto general y lectores |
| `redaccion@` | Colaboraciones, avisos de formularios |
| `comercial@` | Marcas, afiliación, patrocinios |
| `no-responder@` | Remitente técnico de Supabase Auth (enlaces mágicos) y de las Edge Functions |
| Uno por persona (`nombre@`) | Opcional, si el plan lo permite |
| `dmarc@` (o alias) | Recibir informes DMARC |

**Supabase Auth con SMTP de Hostinger.** En Supabase → Authentication → SMTP Settings: host `smtp.hostinger.com`, puerto `465` (SSL), usuario `no-responder@revistaspirita.com`, remitente «Revista Spirita». Traducir al español las plantillas de correo (invitación, enlace mágico) con el estilo de la marca. En Authentication → URL Configuration: *Site URL* `https://revistaspirita.com` y *Redirect URLs* `https://revistaspirita.com/panel/**` y `https://pruebas.revistaspirita.com/panel/**`.

**El boletín no se envía desde el correo de Hostinger**, sino desde MailerLite con el dominio autenticado: los envíos masivos desde un buzón compartido acaban en spam y pueden bloquear el correo del equipo.

### 13.5 Evitar la pausa de Supabase

El plan gratuito pausa el proyecto tras 7 días sin actividad. Tres medidas, de la más a la menos importante:

1. **`deploy.yml` se ejecuta también cada noche** (`schedule: cron`), y el build lee de Supabase. Así hay actividad real a diario y, de paso, se publican cambios que hubieran fallado.
2. **`keepalive.yml`** cada 3 días: una consulta `select` a `pillars` con la clave `anon`, desde GitHub Actions. Si falla, el workflow falla y GitHub avisa por correo a la cuenta del repositorio.
3. `docs/operacion.md` explica cómo **reactivar** un proyecto pausado desde el panel de Supabase y cómo lanzar el despliegue a mano (pestaña Actions → deploy → *Run workflow*).

Nota: GitHub desactiva los workflows programados de un repositorio sin commits durante 60 días. El documento de operación lo menciona y el panel de Dirección muestra la fecha del último despliegue.

Cuando haya ingresos estables, valorar el plan de pago de Supabase (sin pausas y con copias diarias).

### 13.6 Despliegue paso a paso

**Preparación (una vez):**

1. hPanel → Avanzado → **Acceso SSH**: activarlo y anotar host, puerto (suele ser `65002`) y usuario.
2. Generar en local un par de claves solo para despliegue: `ssh-keygen -t ed25519 -C "deploy-spirita" -f deploy_spirita`. Subir la **pública** en hPanel → Acceso SSH → Claves SSH.
3. En GitHub → Settings → Secrets and variables → Actions, crear: `HOSTINGER_HOST`, `HOSTINGER_PORT`, `HOSTINGER_USER`, `HOSTINGER_SSH_KEY` (clave privada), `HOSTINGER_PATH_PROD`, `HOSTINGER_PATH_PRUEBAS`, `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`, `UMAMI_WEBSITE_ID`. Borrar la clave privada del ordenador después.
4. Vaciar `public_html` de lo que Hostinger pone por defecto (página de bienvenida), tras revisar que no hay nada del equipo.
5. En Supabase: secretos de las Edge Functions (`GITHUB_TOKEN` de grano fino con permiso solo para lanzar workflows de este repositorio, `MAILERLITE_API_KEY`, `SMTP_PASSWORD`) y el Database Webhook de `articles` → `trigger-build`.

**`deploy.yml` (lo que hace cada vez):**

1. Se lanza con: push a `main` (producción), push a `develop` (pruebas), `repository_dispatch` de tipo `contenido-publicado` (producción), cron nocturno (producción) y a mano.
2. `concurrency: deploy-${{ entorno }}` con `cancel-in-progress: true`, para que varias publicaciones seguidas no se pisen.
3. `npm ci` → `astro check` → `astro build` → `pagefind --site dist` → comprobación de enlaces internos rotos.
4. Si algo falla, no se sube nada y la web sigue con la versión anterior.
5. Subida con `rsync -avz --delete-after --delay-updates -e "ssh -p $PORT"` de `dist/` a la carpeta del entorno. `--delay-updates` evita que un visitante vea una mezcla de versiones.
6. Comprobación tras desplegar: `curl` a la portada, a un artículo y a `/rss.xml` esperando `200`, y a `http://www.revistaspirita.com/` esperando `301`.

**Alternativa si el plan no tiene SSH:** la acción `SamKirkland/FTP-Deploy-Action` con una cuenta FTP creada solo para despliegues (FTPS obligatorio). Es más lenta pero funciona igual.

### 13.7 Copias de seguridad

| Qué | Dónde está la copia | Frecuencia |
|---|---|---|
| Código y diseño | GitHub (el repositorio es la fuente de verdad) | Cada commit |
| Archivos publicados en Hostinger | Se regeneran con un build; además, copias automáticas de Hostinger | Según plan |
| **Base de datos de Supabase** | Workflow `backup.yml`: `supabase db dump` cifrado con `age` (clave en secretos) y guardado como artefacto de GitHub con 90 días de retención | Semanal |
| **Imágenes del bucket `media`** | Mismo workflow: descarga del bucket, cifrado y artefacto | Semanal |
| Correo | Copias de Hostinger; cada persona exporta lo importante | Según plan |

Probar una restauración en un proyecto de Supabase de pruebas antes de abrir el panel al equipo (criterio de aceptación de la fase 2). El plan gratuito de Supabase no ofrece copias descargables, por eso este workflow es obligatorio.

### 13.8 Lista de puesta en marcha

- [ ] Plan y renovaciones comprobados (13.1).
- [ ] DNS, SSL y redirección `www` → sin `www` funcionando.
- [ ] Buzones creados, SPF/DKIM/DMARC en verde (comprobar con mail-tester o similar).
- [ ] SMTP de Hostinger configurado en Supabase y enlace mágico recibido en bandeja de entrada (no en spam).
- [ ] Despliegue automático a pruebas y a producción probado.
- [ ] Publicar un artículo desde el panel lo muestra en la web en menos de 5 minutos.
- [ ] Copia de seguridad semanal ejecutada y restaurada una vez.
- [ ] `keepalive.yml` y build nocturno activos.
- [ ] Alta en Google Search Console y Bing Webmaster Tools con el sitemap.


---

## 14. Fases de entrega y criterios de aceptación

Cada fase termina con una vista previa desplegada en `pruebas.revistaspirita.com` (sección 13.2), la lista de criterios marcada y un resumen para el equipo en `docs/decisiones.md`. No empezar una fase sin que la anterior esté aprobada por Dirección.

### Fase 0 · Cimientos y sistema visual

- Proyecto Astro con TypeScript estricto, CI (tipos, lint, pruebas) y despliegue automático a `pruebas.revistaspirita.com` en Hostinger.
- `tokens.css` con todos los valores de `DIRECCION-ARTISTICA.md`, modos Noche y Papel.
- Página `/_estilo/` (no indexada) que muestra tipografía, colores, botones, tarjetas, tarjeta de producto, bloques del artículo y formularios en ambos modos.

**Aceptación:** la página de estilo coincide con la guía visual; axe sin errores; los pares de color de la guía pasan AA; Dirección artística da el visto bueno.

### Fase 1 · Web pública

- Supabase creado con migraciones, RLS y `seed.sql` (pilares + los 7 artículos actuales migrados con sus fuentes, fotos y créditos).
- Todas las páginas públicas de la sección 6, plantilla de artículo de la sección 7, buscador, RSS, sitemap, imágenes OG, `/enlaces/`, `/ir/`, boletín, legales (con textos provisionales marcados), redirecciones 301 de la sección 2.
- Pruebas SQL de RLS para el rol `anon`.

**Aceptación:** presupuestos de rendimiento cumplidos en portada, pilar y artículo; Lighthouse ≥ 95; axe sin errores; un artículo con producto muestra la tarjeta al final con `rel="sponsored nofollow"` y aviso; un clic en `/ir/` queda registrado sin datos personales; la web sigue funcionando con Supabase pausado; las URLs antiguas redirigen; HTTPS forzado con certificado válido en `revistaspirita.com` y `www`; un push a `main` despliega solo en menos de 5 minutos.

### Fase 2 · Panel del equipo y flujo editorial

- Login por enlace mágico (SMTP de Hostinger), invitaciones, roles múltiples, protección de páginas del panel en el navegador.
- Vistas de la sección 9, editor Tiptap con los bloques de la sección 7 y vista previa fiel, flujo de la sección 8 con funciones SQL, webhook → Edge Function `trigger-build` → GitHub Actions → Hostinger, y `pg_cron` para programados.
- Pruebas de RLS por rol (columnista no publica ni ve borradores ajenos; community no edita cuerpos; solo dirección asigna roles).

**Aceptación:** una persona escribe un borrador, lo envía, el editor pide cambios, se corrige, se aprueba, se programa y aparece publicado sola en la hora indicada; el Community Manager copia un extracto con UTM correcto y descarga su imagen; Dirección ve clics por artículo.

### Fase 3 · Crecimiento (cuando haya audiencia, no antes)

- Cuentas de lector: guardados, historial, comentarios moderados.
- Rol `colaborador` con perfil público y suscripción de pago (Stripe o Hotmart) para columnistas externos.
- Membresía con contenido exclusivo, tienda y cursos.

**Aceptación:** se define en un documento aparte antes de empezar.

---

## 15. Qué NO hacer

- No usar Tailwind, librerías de componentes de UI ni frameworks de cliente (React, Vue) en páginas públicas. En el panel, solo islas donde haga falta (el editor).
- No cargar scripts de terceros en páginas públicas: ni píxeles de Meta, ni Google Fonts, ni widgets de redes, ni Google Analytics.
- No poner productos ni enlaces de afiliación antes del final del artículo, en ventanas emergentes ni en la portada.
- No usar `dangerouslySetInnerHTML`/`set:html` con contenido sin pasar por el renderizador con lista blanca.
- No exponer la clave `service_role` en el cliente, en variables `PUBLIC_*`, en el repositorio ni en Hostinger. Solo vive en los secretos de Supabase.
- No instalar WordPress, constructores de Hostinger ni plugins en `public_html`: el despliegue borra lo que no venga del build.
- No subir archivos a mano por el administrador de archivos de Hostinger: todo cambio entra por Git y GitHub Actions.
- No confiar en la UI para permisos: todo permiso vive en RLS y en funciones SQL.
- No crear registro público de usuarios en fases 0 a 2.
- No pedir datos personales que no hagan falta; no guardar IPs.
- No añadir ventanas emergentes de boletín al entrar, ni muros de edad, ni banners de cookies innecesarios.
- No usar imágenes explícitas ni sexualizadas (ver la guía visual), ni fotos de stock con clichés esotéricos (bolas de cristal brillantes, galaxias genéricas).
- No inventar contenido editorial, testimonios ni fuentes. Si falta un texto, usar un marcador visible `[PENDIENTE: …]`.
- No borrar el sitio estático actual ni hacer push a la rama principal sin aprobación.
- No añadir dependencias sin anotar por qué en `docs/decisiones.md`.

---

## 16. Forma de trabajo para Claude Code

1. Lee este archivo, `DIRECCION-ARTISTICA.md` y el sitio actual antes de empezar.
2. Trabaja por fases y en ramas; abre un PR por fase con capturas en móvil y escritorio, en modo Noche y Papel.
3. Antes de cada PR: tipos, lint, pruebas unitarias, e2e con axe y Lighthouse CI en verde.
4. Comenta el código en español, explicando el porqué, como en el sitio actual.
5. Mantén `docs/guia-editorial.md` al día con capturas: es lo que leerá el equipo para escribir y publicar.
6. Si algo de este documento resulta imposible o caro, para, explica la alternativa y espera respuesta.
