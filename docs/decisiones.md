# Decisiones de construcción

Registro de lo que se ha decidido durante la construcción de la nueva web, por fase. Cuando BUILD.md o DIRECCION-ARTISTICA.md no definían algo, se eligió la opción más simple que cumple los criterios de aceptación, y se anota aquí. Cualquier punto se puede revertir: basta con pedirlo.

---

## Fase 0 · Cimientos y sistema visual

**Estado:** en revisión (PR desde `claude/project-thread-x1x6tc`). Falta el visto bueno de Dirección artística y de Dirección.

### Resumen para el equipo

- Hay un proyecto Astro nuevo en la raíz del repositorio. La web estática actual (`index.html`, `articulos/`, `sobre/`, `assets/`) **no se ha tocado** y sigue ahí como referencia.
- La página **`/_estilo/`** enseña todo el sistema visual: color, tipografía, espacio, glifos, botones, formularios, tarjetas, piezas de portada, la anatomía completa del artículo y los chips del panel. Los bloques marcados «Modo Noche / Modo Papel» se ven en los dos modos a la vez; el resto cambia con el botón de la cabecera.
- La portada `/` es provisional: solo enlaza a la página de estilo. La portada de verdad llega en la fase 1.
- Cada PR pasa tipos, lint, 39 pruebas unitarias, la comprobación de enlaces internos, 26 pruebas e2e con axe (WCAG 2.2 AA, modos Noche y Papel, móvil y escritorio) y Lighthouse.
- El despliegue a `pruebas.revistaspirita.com` está escrito pero **necesita los secretos de Hostinger** (docs/operacion.md). Producción está apagada a propósito.

### Criterios de aceptación de la fase 0

| Criterio | Estado |
|---|---|
| Proyecto Astro con TypeScript estricto | Hecho (`astro/tsconfigs/strictest`). |
| CI: tipos, lint, pruebas | Hecho (`.github/workflows/ci.yml`). |
| Despliegue automático a pruebas | Escrito (`deploy.yml`). Pendiente: subdominio, SSH y secretos en Hostinger/GitHub, y la rama `develop`. |
| `tokens.css` con todos los valores de la guía, modos Noche y Papel | Hecho. Una prueba unitaria compara cada color de `tokens.css` con la guía. |
| Página `/_estilo/` no indexada, en ambos modos | Hecho. |
| axe sin errores | Hecho en `/`, `/_estilo/` y `/404.html`, en los dos modos y en móvil y escritorio. |
| Los pares de color de la guía pasan AA | Hecho: 16 de 16. Los ratios se calculan en el build y coinciden con la guía (±0,02). |
| Visto bueno de Dirección artística | **Pendiente.** |

### Decisiones técnicas

1. **Astro 7 (7.4) en vez de 6.x.** BUILD.md pide «la última versión estable, hoy la 6.x»; la última estable ya es la 7. Modo estático (`output: 'static'`), sin adaptador. Astro 7 compacta el HTML «al estilo JSX» y puede comerse espacios entre enlaces dentro de un párrafo, así que se fija `compressHTML: true` (el comportamiento clásico).
2. **TypeScript 6.0**, no 7: `@astrojs/check` todavía no admite TypeScript 7.
3. **URLs con barra final** (`trailingSlash: 'always'`, `build.format: 'directory'`), como la web actual. Apache sirve `index.html` de cada carpeta.
4. **`/_estilo/` con un parámetro dinámico** (`src/pages/[estilo].astro`). Astro ignora los archivos de `src/pages` que empiezan por «_», así que no puede llamarse `_estilo.astro`.
5. **Tokens aplicables a cualquier elemento.** `[data-tema="noche"]` y `[data-tema="papel"]` funcionan en cualquier contenedor, no solo en `:root`. Es lo que permite enseñar los dos modos lado a lado en `/_estilo/`; el conmutador sigue actuando sobre `<html>`.
6. **Tokens semánticos añadidos** (no están en la guía, derivan de ella):
   - `--comercial`: filete de la tarjeta de producto (lavanda en Noche, violeta tinta en Papel), porque la guía prohíbe el oro para lo comercial.
   - `--boton-fondo-hover`: el fondo del botón principal aclarado un 8 % con `color-mix`.
   - `--d-rapida`, `--d-media`, `--d-lenta`: duraciones de la guía §8; con movimiento reducido valen 0 ms.
7. **Excepción a «solo tokens semánticos»:** los chips de estado del panel usan los colores «tinta» de la paleta directamente, porque el panel siempre va en modo Papel.
8. **Script anti-destello** en línea en el `<head>` (unos 140 bytes): aplica el modo guardado en `localStorage` («spirita-tema») antes de pintar. El conmutador nace oculto (`hidden`) y su script lo muestra: sin JavaScript no hay un botón que no hace nada. Astro incrusta ese script en el HTML (menos de 1 KB).
9. **Fecha de la cabecera** («Martes 8 de diciembre de 2026»): como la web es estática, es la fecha del build, en la zona `Europe/Madrid`. El despliegue nocturno la mantiene al día. [PENDIENTE: confirmar la zona horaria de referencia de la revista.]
10. **Cabecera.** La fila 1 queda fija al desplazar (CSS `position: sticky`) con **fondo opaco**: la guía pide fondo al 92 % con `backdrop-filter: blur(8px)`, pero el desenfoque subía el tiempo de bloqueo de Lighthouse hasta 390 ms en móvil lento y hacía caer el rendimiento por debajo de 95 en la CI. Sin él, 0 ms en todas las mediciones. [Confirmar con Dirección artística.] La fila 2 (pilares) se desplaza con la página; **que reaparezca al subir** necesita JavaScript y se deja para la fase 1. En móvil (< 40rem) el botón «Boletín» de la cabecera se oculta para que quepan marca, Buscar, tema y «Más»; el boletín sigue en el pie, la portada y cada artículo. [Confirmar con Dirección artística.]
11. **Navegación de pilares** con el nombre accesible «Navegación por pilares», para no confundirla con la columna «Pilares» del pie.
12. **Glifos de los pilares:** propuesta propia dibujada a partir de la descripción de la guía §6.1, en `src/assets/marca/glifos/` (24×24, trazo 1,5, `currentColor`). Dirección artística debe redibujarlos o aprobarlos. El ojo también tiene versión `currentColor` (`src/assets/marca/ojo.svg`); el original con oro fijo se conserva y se usa como favicon.
13. **Descripciones de los pilares provisionales**, tomadas de la columna «Idea» de la guía §6.1. El Editor debe escribir las definitivas (en la fase 1 viven en la tabla `pillars`).
14. **Iconos:** `@lucide/astro` importando cada icono por separado (`@lucide/astro/icons/<nombre>`). Se dibujan en el build como SVG en línea, sin JavaScript, con trazo 1,5.
15. **Fuentes:** WOFF2 con subconjunto latino de Fontsource (OFL), copiados a `public/fonts/`: Spectral 300, 300 cursiva, 400, 400 cursiva, 500 y 600, y Jost variable (400–600). La **Spectral 300 cursiva** no figura en la lista de pesos de la guía §3.1, pero la cita destacada (guía §5.4) la necesita. Se precargan Spectral 400 y Jost. Los archivos de `assets/fuentes/` de la web antigua siguen en su sitio.
16. **Imágenes:** `<Picture>` de Astro con AVIF y WebP (WebP como respaldo, no PNG), anchos 480/768/1200/1600. Las fotos de muestra de `/_estilo/` son copias de las de la web actual (Pexels, con crédito) en `src/assets/muestras/`.
17. **`robots.txt` generado según el entorno** (`src/pages/robots.txt.ts`) en vez de un archivo fijo en `public/`: en pruebas bloquea todo; en producción bloquea `/panel/`, `/ir/`, `/_estilo/` y `/buscar/?q=`.
18. **`.htaccess`:** HTTPS y sin `www` en una sola redirección (solo para el dominio principal; el subdominio `pruebas` solo fuerza HTTPS), 404 propia, cabeceras de seguridad y caché. Quedan para la fase 1: la **CSP** (cuando se conozcan Supabase, Umami y los hashes de los scripts en línea) y las **redirecciones 301** de las URLs antiguas (hoy llevarían a páginas que todavía no existen). [Comprobar en pruebas que `%{HTTPS}` funciona tras el proxy de Hostinger.]
19. **Comprobación de enlaces internos** propia (`scripts/comprobar-enlaces.mjs`), sin dependencias. Las rutas que ya aparecen en la navegación pero llegan en la fase 1 (pilares, legales, boletín…) se listan en `scripts/rutas-pendientes.json`: avisan sin romper el build. Hay que vaciar esa lista a medida que existan.
20. **Embeds con fachada:** en la fase 0 la fachada es un enlace al contenido original (funciona sin JS y sin cargar nada de terceros). La carga del iframe al pulsar llega en la fase 1 junto con la CSP.
21. **Índice del artículo:** lista de enlaces dentro de `<details>` (abierto), fijo en la columna lateral en escritorio. La marca del H2 activo con IntersectionObserver queda para la fase 1.
22. **Despliegue:**
    - Sin acciones de terceros para SSH: la clave se escribe en el runner, se usa con `rsync` y se borra.
    - **Producción apagada** hasta que la variable de repositorio `PRODUCCION_ACTIVA` valga `si`. Así un merge a `main` no sustituye lo que haya hoy en `public_html`.
    - Si faltan los secretos de Hostinger, el workflow compila y comprueba pero no sube nada, y lo explica en el resumen.
    - La comprobación posterior acepta 401 en pruebas (el subdominio estará protegido con contraseña).
23. **Lighthouse CI** se lanza con `npx @lhci/cli` en la CI (no es dependencia del proyecto). Mide el build de producción. En la fase 0 la categoría SEO solo avisa, porque la portada provisional lleva `noindex` a propósito; el resto (rendimiento, accesibilidad, buenas prácticas, LCP < 2 s, CLS < 0,05) bloquea. Se hacen 3 pasadas por URL y cuenta la mediana, porque una sola pasada en un runner frío varía mucho.
25. **Capturas:** en `docs/capturas/fase-0/` solo van vistas de pantalla pequeñas (1x, JPEG) para el PR. Las capturas de página completa pesan unos 15 MB y no se suben al repositorio; se regeneran con `scripts/capturas.mjs`.
24. **Playwright:** las pruebas de axe emulan movimiento reducido, porque la entrada del destacado empieza en opacidad 0 y axe mediría el contraste a mitad de la animación.

### Dependencias añadidas (y por qué)

| Paquete | Tipo | Por qué |
|---|---|---|
| `astro` | producción | Generador del sitio estático (BUILD.md §3). |
| `@lucide/astro` | producción | Iconos de interfaz de la guía §6.2, dibujados en el build, sin JS. |
| `typescript`, `@astrojs/check`, `@types/node` | desarrollo | Comprobación de tipos (`astro check`). |
| `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-astro`, `astro-eslint-parser`, `globals` | desarrollo | Lint de TypeScript y componentes Astro. |
| `vitest` | desarrollo | Pruebas unitarias (contraste, tokens, pilares, fechas). |
| `@playwright/test`, `@axe-core/playwright` | desarrollo | Pruebas e2e y de accesibilidad. |

### Pendiente de otras personas

- **Dirección artística:** visto bueno de `/_estilo/` y de los glifos; confirmar que el Boletín puede ocultarse de la cabecera en móvil.
- **Dirección:** tareas de Hostinger de BUILD.md §13.1 y §13.6 (subdominio `pruebas` con contraseña, SSH, clave de despliegue, secretos en GitHub). Ver docs/operacion.md.
- **Editor:** descripciones definitivas de los pilares y confirmar el pilar de cada artículo migrado (tabla de BUILD.md §2).
- **Community:** URLs de Instagram y TikTok para el pie (hoy marcadas `[PENDIENTE]`).

---

## Mantenimiento

### 11-dic-2026 · Alertas de `npm audit` en `css-what`

- **Qué pasaba:** `npm audit` daba 4 alertas moderadas (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff) en `css-what` 7.0.0, que llega por `astro` → `svgo` 4.1.0 → `css-select` 6.0.0. `npm audit fix --force` proponía bajar a `astro` 5.15.9: descartado, rompería el proyecto.
- **Riesgo real:** casi nulo. Astro solo carga `svgo` si se activa `experimental.svgOptimizer`, y este proyecto no lo hace; además solo procesaría SVG propios durante la compilación, nunca entrada de visitantes.
- **Decisión:** `overrides` en `package.json`, limitado al árbol de `svgo`, que sube `css-what` a ^8.1.0 (versión corregida, 2-dic-2026) y `css-select` a ^7.0.0 (la que acepta `css-what` 8). No cambia nada fuera de `svgo`. Se comprobó que `svgo` sigue optimizando los SVG del proyecto y aplicando selectores CSS con las versiones nuevas, y que `npm run verificar` pasa entero.
- **Cuándo quitarlo:** cuando una versión de `svgo` dependa ya de `css-what` ≥ 8.1.0 y Astro la incluya. Entonces se borra el bloque `overrides` y se regenera el lockfile.
