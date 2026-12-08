# Dirección artística · Revista Spirita

**Propuesta: «Signos · Almanaque nocturno».** Una evolución de la identidad Signos actual, no un cambio de marca. Se conservan el ojo con rayos, la noche, el oro, Jost y Spectral. Lo que cambia es el **estilo de UI**: de una web oscura correcta a una **revista editorial impresa que se lee de noche**, con jerarquía tipográfica fuerte, filetes finos, numeración, glifos propios para cada pilar y un modo claro de papel para leer largo.

Este documento es la referencia para el equipo y para Claude Code. Todos los valores son definitivos salvo que Dirección artística los cambie aquí.

---

## 1. Concepto

> Un almanaque: el libro que se consulta para orientarse con los astros, las estaciones y los días. Spirita es eso para la vida interior: una publicación a la que se vuelve, ordenada, bella y fiable.

Tres ideas guían todas las decisiones:

1. **Revista, no blog.** La tipografía manda. Titulares serif grandes, antetítulos espaciados, filetes de 1 px, números de sección, capitulares. Se nota que hay una edición detrás.
2. **Misterio con criterio.** La estética evoca lo simbólico (noche, oro, glifos, el arco) pero con contención: nada de galaxias, brillos ni degradados místicos. La elegancia transmite que aquí se piensa.
3. **Calma.** Mucho aire, una sola acción principal por bloque, movimiento lento y escaso. Leer Spirita baja las pulsaciones.

### Qué cambia respecto a la web actual

| Hoy | Propuesta |
|---|---|
| Titulares en Jost (sans) | Titulares en **Spectral** (serif editorial); Jost queda para marca, antetítulos, navegación y UI |
| Solo modo oscuro | **Noche** (oscuro) y **Papel** (claro), según preferencia del sistema, con conmutador |
| Violeta `#8B7FE0` para enlaces (contraste justo en superficies) | **Lavanda `#A99FF0`** en Noche (7,6:1) y **Violeta tinta `#5A4CC0`** en Papel (5,8:1) |
| Temas sin identidad propia | **Un glifo para cada pilar**, dibujado con el mismo trazo que el ojo |
| Tarjetas con borde y radio | Tarjetas **sin caja**: imagen, filete y texto; la rejilla ordena |
| Fotos de stock tal cual | Tratamiento de color común (sección 7) |

---

## 2. Color

### 2.1 Paleta base

| Token | Valor | Uso |
|---|---|---|
| `--noche` | `#17152B` | Fondo del modo Noche; texto del modo Papel |
| `--noche-2` | `#211E3A` | Superficies elevadas en Noche (tarjeta de producto, boletín, campos) |
| `--noche-3` | `#2C2850` | Hover de superficies, chips en Noche |
| `--hueso` | `#F1EBDD` | Texto principal en Noche |
| `--bruma` | `#BDB5CC` | Texto secundario en Noche (firmas, créditos, metadatos) |
| `--papel` | `#F6F1E6` | Fondo del modo Papel |
| `--papel-2` | `#ECE4D3` | Superficies en Papel |
| `--tinta-2` | `#4A4560` | Texto secundario en Papel |
| `--oro` | `#E0AE4B` | Marca, antetítulos, foco, botón principal en Noche |
| `--oro-tinta` | `#8A5A00` | Oro para texto sobre Papel (el oro claro no tiene contraste sobre claro) |
| `--lavanda` | `#A99FF0` | Enlaces en Noche |
| `--violeta-tinta` | `#5A4CC0` | Enlaces y botón principal en Papel |
| `--coral` | `#EC9585` (Noche) / `#A8442F` (Papel) | Solo avisos y errores, y como acento muy puntual en Actualidad |

**Regla de proporción:** 80 % fondo, 15 % texto, 5 % acentos. El oro nunca rellena áreas grandes salvo el botón principal y el aviso de afiliación no lo usa nunca (para no confundir venta con marca).

### 2.2 Contraste comprobado (WCAG 2.2)

Ratios calculados con la fórmula de luminancia relativa de WCAG.

| Par | Ratio | Uso permitido |
|---|---|---|
| Hueso sobre Noche | 14,99 | Todo |
| Bruma sobre Noche | 9,03 | Texto secundario |
| Oro sobre Noche | 8,76 | Texto, antetítulos, iconos |
| Noche sobre Oro (botón) | 8,76 | Texto de botón |
| Lavanda sobre Noche | 7,56 | Enlaces |
| Lavanda sobre Noche-2 | 6,79 | Enlaces en tarjetas |
| Coral sobre Noche | 7,81 | Errores y avisos |
| Oro sobre Noche-3 | 6,76 | Chips |
| Noche (tinta) sobre Papel | 15,82 | Todo |
| Tinta-2 sobre Papel | 8,07 | Texto secundario |
| Violeta tinta sobre Papel | 5,77 | Enlaces, botón (Papel sobre violeta: 5,77) |
| Oro tinta sobre Papel | 5,26 | Antetítulos |
| Oro tinta sobre Papel-2 | 4,69 | Antetítulos en superficies (solo ≥ 14 px en peso 500) |
| Coral tinta sobre Papel | 5,28 | Errores |
| Borde de campo `#6F6890` sobre Noche | 3,44 | Bordes de campos (mínimo 3:1 para componentes) |
| Borde de campo `#8C8371` sobre Papel | 3,33 | Bordes de campos |

Los filetes decorativos (`--linea`: hueso al 17 % en Noche, `#D8CEB9` en Papel) no transmiten información y no necesitan 3:1. Nunca separan por sí solos elementos interactivos.

### 2.3 Modos Noche y Papel

- Por defecto se sigue `prefers-color-scheme`. Si el sistema no expresa preferencia, **Noche**.
- Conmutador en la cabecera (icono sol/luna con texto accesible «Cambiar a modo Papel»). La elección se guarda en `localStorage` y se aplica con un script en línea de menos de 300 bytes en el `<head>` para evitar el destello.
- Implementación: `:root[data-tema="noche"]` y `:root[data-tema="papel"]` redefinen los tokens semánticos (`--fondo`, `--superficie`, `--texto`, `--texto-2`, `--acento`, `--enlace`, `--linea`, `--foco`). Los componentes **solo** usan tokens semánticos, nunca los de paleta.
- El **panel** del equipo usa Papel por defecto.
- Las imágenes no cambian entre modos. Los SVG de marca usan `currentColor`.

---

## 3. Tipografía

### 3.1 Familias

| Familia | Pesos | Uso |
|---|---|---|
| **Spectral** | 300 (display), 400, 400 cursiva, 500, 600 | Titulares, entradillas, cuerpo de lectura, citas |
| **Jost** (variable 400–600) | 400, 500, 600 | Marca, antetítulos, navegación, botones, metadatos, formularios, panel |

Ambas con licencia OFL, servidas desde el propio sitio en WOFF2 con subconjunto latino ampliado (tildes, ñ, ¿¡, comillas «», guiones –—). Activa en Spectral `font-variant-numeric: oldstyle-nums` en el cuerpo y `lining-nums` en tablas y metadatos.

### 3.2 Escala (fluida, móvil → escritorio)

| Token | Tamaño | Interlineado | Familia y peso | Uso |
|---|---|---|---|---|
| `--t-display` | `clamp(2.75rem, 6vw + 1rem, 5.5rem)` | 1.0 | Spectral 300, tracking −0,02em | Titular de portada |
| `--t-h1` | `clamp(2.25rem, 4vw + 1rem, 4rem)` | 1.05 | Spectral 400, −0,015em | Título de artículo |
| `--t-h2` | `clamp(1.6rem, 1.6vw + 1rem, 2.25rem)` | 1.15 | Spectral 500 | Subtítulos de artículo, títulos de bloque |
| `--t-h3` | `clamp(1.25rem, .8vw + 1rem, 1.5rem)` | 1.25 | Spectral 500 | Títulos de tarjeta |
| `--t-entradilla` | `clamp(1.2rem, .8vw + 1rem, 1.5rem)` | 1.45 | Spectral 400 cursiva | Entradilla |
| `--t-cuerpo` | `clamp(1.125rem, .3vw + 1rem, 1.25rem)` | 1.7 | Spectral 400 | Lectura (18–20 px) |
| `--t-ui` | `1rem` | 1.4 | Jost 500 | Botones, navegación |
| `--t-meta` | `.875rem` | 1.45 | Jost 400 | Firma, fecha, créditos |
| `--t-antetitulo` | `.8125rem` | 1.3 | Jost 600, mayúsculas, tracking 0,16em | Antetítulos y etiquetas |
| `--t-marca` | `1.25rem` | 1 | Jost 500, mayúsculas, tracking 0,32em | SPIRITA |

### 3.3 Reglas tipográficas

- Medida de lectura: **60–68 caracteres** (`max-width: 38rem` en el cuerpo).
- **Capitular** en el primer párrafo del artículo: Spectral 300, 3 líneas de alto, en `--acento`. Con `initial-letter: 3` donde exista y alternativa con `float`.
- Mayúsculas espaciadas solo en Jost y en textos de menos de 5 palabras (antetítulos, marca, botones cortos). Nunca en titulares largos ni en cuerpo.
- Comillas latinas «» en titulares y citas; rayas de diálogo (—) correctas.
- `text-wrap: balance` en titulares y `text-wrap: pretty` en párrafos.
- Sin justificar el texto. Sin cursivas en párrafos completos salvo citas y entradillas.

---

## 4. Espacio y rejilla

### 4.1 Escala de espacio (base 4 px)

`--e-1: .25rem` · `--e-2: .5rem` · `--e-3: .75rem` · `--e-4: 1rem` · `--e-5: 1.5rem` · `--e-6: 2rem` · `--e-7: 3rem` · `--e-8: 4rem` · `--e-9: 6rem` · `--e-10: 8rem`

Entre secciones de portada: `--e-9` en escritorio, `--e-8` en móvil. Entre párrafos: 1em. Antes de un H2 del artículo: `--e-7`.

### 4.2 Rejilla

| Pantalla | Columnas | Medianil | Margen lateral |
|---|---|---|---|
| < 40rem (móvil) | 4 | 1rem | 1.25rem |
| 40–64rem (tableta) | 8 | 1.25rem | 2rem |
| > 64rem (escritorio) | 12 | 1.5rem | `clamp(2rem, 5vw, 4rem)` |

Ancho máximo del contenedor: **80rem**. Columna de lectura: **38rem**. En el artículo de escritorio: índice en columnas 1–3, cuerpo en 4–10, columna 11–12 libre para notas al margen y la cita destacada que «sale» del texto.

**Radios:** `--r-1: 2px` (botones, campos, chips), `--r-arco` para el marco en arco del destacado (el de la web actual). Nada de esquinas muy redondeadas: la revista es de papel.

---

## 5. Componentes de UI

Cada componente se documenta en la página `/_estilo/` en ambos modos.

### 5.1 Cabecera

- **Fila 1** (altura 64 px): ojo + SPIRITA en oro, a la izquierda. A la derecha: Buscar (icono + «Buscar» visible en escritorio), conmutador de tema, botón secundario «Boletín».
- **Fila 2**: los 7 pilares en Jost 500 `--t-ui`, separados por un punto medio `·`, con su glifo de 16 px delante solo en escritorio. En móvil, fila desplazable horizontalmente con degradado de máscara al borde para indicar que hay más. El pilar actual lleva subrayado de 2 px en oro.
- Filete inferior de 1 px. Al desplazar hacia abajo, la fila 1 se queda fija con fondo `--fondo` al 92 % y `backdrop-filter: blur(8px)`; la fila 2 se oculta y reaparece al subir.
- Fecha del día en Jost `--t-meta` a la izquierda de la fila 2 en escritorio («Lunes 7 de diciembre de 2026»): guiño de almanaque.

### 5.2 Portada

Composición de revista, de arriba abajo:

1. **Destacado**: rejilla asimétrica 7/5. A la izquierda, antetítulo con glifo, titular `--t-display`, entradilla, firma y enlace «Leer». A la derecha, la foto dentro del **marco en arco** (se conserva de la web actual) con filete oro.
2. **Franja «En este número»**: 3 artículos en columnas con filete superior de 1 px y número grande (01, 02, 03) en Spectral 300 oro.
3. **Los siete pilares**: rejilla de 7 tarjetas de pilar (glifo grande de 48 px, nombre, una línea de descripción). En móvil, 2 columnas.
4. **Bloques por pilar** alternos: uno grande + dos pequeños.
5. **Boletín** en superficie `--superficie` con el ojo de fondo en línea al 6 % de opacidad.
6. **Carta editorial** firmada, en cursiva.

### 5.3 Tarjeta de artículo

Sin borde ni fondo. Estructura: imagen (proporción 3:2 por defecto, 4:5 en la variante vertical) → antetítulo (glifo 14 px + PILAR · tipo) en oro → titular `--t-h3` → entradilla en `--texto-2` (2 líneas máximo con `line-clamp`) → firma y minutos en `--t-meta`.

- Todo el bloque es clicable mediante el enlace del titular (patrón de pseudoelemento que cubre la tarjeta, sin anidar enlaces).
- Hover: el titular se subraya (subrayado de 1 px desplazado 0,2em) y la imagen pasa de saturación 90 % a 100 % en 400 ms. Sin zoom ni sombras.
- Variantes: `grande` (titular `--t-h2`, imagen 16:9), `horizontal` (imagen 1/3 a la izquierda), `texto` (sin imagen, con número de orden).

### 5.4 Artículo

- **Cabecera** centrada sobre la columna de lectura: ruta, antetítulo, título `--t-h1`, entradilla, filete corto de 48 px en oro, firma con avatar redondo de 40 px.
- **Imagen principal** a ancho de contenedor (21:9 en escritorio, 4:3 en móvil), crédito alineado a la derecha en `--t-meta`.
- **Cuerpo**: capitular, H2 precedidos de un **número de sección** en Jost 600 oro («I», «II», «III» en numeración romana) y un filete de 1 px a todo el ancho de la columna.
- **Cita destacada**: Spectral 300 cursiva `--t-h2`, con comillas «» grandes en oro colgadas fuera de la caja; en escritorio sale hacia la columna 11–12.
- **Lente** (Tradición / Experiencia / Investigación): caja con filete izquierdo de 2 px y una etiqueta en antetítulo con su icono: Tradición = ojo, Experiencia = mano, Investigación = lupa. Fondo `--superficie`. Es el componente más reconocible de Spirita; usarlo con intención, no en cada párrafo.
- **Nota**: igual que la Lente pero con filete coral e icono de información.
- **Para llevarte**: bloque centrado, glifo del pilar arriba, frase en Spectral 400 cursiva `--t-h3`, entre dos filetes.
- **Ornamento separador**: tres puntos dispuestos como los rayos del ojo (`· ˙ ·`), centrados, en oro.
- **Índice** lateral fijo en escritorio con el H2 activo marcado con una barra oro (IntersectionObserver como mejora progresiva; sin JS sigue siendo una lista de enlaces).
- **Barra de progreso de lectura**: no. Distrae y no aporta.

### 5.5 Tarjeta de producto (afiliación)

Debe parecer una **recomendación editorial**, no un anuncio, y a la vez dejar claro que es comercial.

- Encabezado de sección «Si quieres ir más allá» (H2 normal del artículo).
- Contenedor: superficie `--superficie`, filete superior de 2 px en **lavanda/violeta tinta** (no oro: el oro es de la marca, no de la venta), padding `--e-5`.
- Rejilla imagen 1/3 + texto 2/3 en escritorio; apilado en móvil. Imagen sobre fondo `--papel` en ambos modos, `object-fit: contain`, proporción 1:1.
- Etiqueta antetítulo: «RECOMENDACIÓN».
- Nombre del producto `--t-h3`, párrafo «Por qué te lo recomendamos» (máx. 3 líneas, en primera persona del plural).
- Botón secundario (no el principal): «Ver en Hotmart» + icono de flecha saliente.
- Aviso de afiliación justo debajo del botón, en `--t-meta` y `--texto-2`, siempre visible, nunca en tooltip: *«Si compras desde este enlace, Spirita puede recibir una comisión. No cambia el precio para ti. Cómo elegimos lo que recomendamos.»*
- Máximo **un** producto por artículo en fase 1.

### 5.6 Botones y enlaces

| Tipo | Noche | Papel | Uso |
|---|---|---|---|
| Principal | Fondo oro, texto noche | Fondo violeta tinta, texto papel | Una vez por vista (Suscribirme, Enviar) |
| Secundario | Borde 1 px hueso, texto hueso | Borde 1 px tinta, texto tinta | Leer, Ver en Hotmart, Boletín de la cabecera |
| Texto | Lavanda subrayado | Violeta tinta subrayado | Enlaces en el cuerpo |

Altura mínima 44 px, padding horizontal `--e-5`, Jost 500 `--t-ui`, radio `--r-1`. Hover del principal: fondo se aclara un 8 %; foco: contorno 2 px `--foco` (oro en Noche, violeta tinta en Papel) con 3 px de separación. Los enlaces del cuerpo siempre subrayados (grosor 1 px, desplazamiento 0,2em); en hover, el subrayado pasa a 2 px.

### 5.7 Formularios

- Etiqueta visible encima del campo (Jost 500 `--t-ui`), ayuda debajo en `--t-meta`.
- Campo: altura 48 px, fondo `--superficie`, borde 1 px (valores de 2.2 con 3:1), radio `--r-1`. En foco, borde 2 px `--foco`.
- Error: texto coral con icono, junto al campo, y `aria-describedby`. Nunca solo color.
- Casilla de consentimiento de 20 px con su texto clicable.
- **Formulario de boletín**: una línea en escritorio (correo + botón principal), apilado en móvil. Encima, la promesa concreta: «Una carta cada domingo. Siete lecturas, una por pilar. Te das de baja con un clic.»

### 5.8 Pie

Fondo `--fondo` con filete superior; ojo grande (64 px) centrado en oro, SPIRITA en marca; tres columnas (Pilares, Revista, Legal); redes como texto («Instagram», «TikTok»), no solo iconos; línea final: «Algunos enlaces son de afiliación. Así nos sostenemos sin publicidad invasiva.» y © año.

### 5.9 Panel del equipo

Modo Papel, Jost en toda la interfaz excepto la vista previa del artículo (que usa los estilos públicos). Densidad media: filas de 48 px, tablas con filetes, sin tarjetas decorativas. Chips de estado con texto siempre visible:

| Estado | Color del punto |
|---|---|
| Borrador | Tinta-2 |
| En revisión | Violeta tinta |
| Cambios pedidos | Coral tinta |
| Aprobado | Oro tinta |
| Programado | Oro tinta con icono de reloj |
| Publicado | Verde `#2F6B4F` (5,6:1 sobre Papel) |
| Archivado | Tinta-2 tachado |

---

## 6. Iconografía y glifos

### 6.1 Glifos de los pilares

Un signo por pilar, dibujado en una rejilla de 24×24 con **trazo de 1,5 px, extremos redondeados**, misma familia que el ojo. SVG con `stroke="currentColor"`. Diseño propuesto (Dirección artística los dibuja a partir de esta descripción):

| Pilar | Glifo | Idea |
|---|---|---|
| Filosofía | Un círculo con un punto central y una línea horizontal que lo atraviesa | El logos, el horizonte de la pregunta |
| Espiritualidad | Una llama sobre una línea curva (cuenco) | La práctica, la luz interior |
| Misterio | Media luna con tres puntos que la siguen | Lo oculto, lo que se revela por fases |
| Bienestar | Dos arcos enfrentados que forman una hoja / postura de equilibrio | Cuerpo y mente en equilibrio |
| Arte | Un triángulo abierto con un trazo libre que lo cruza | La forma y el gesto |
| Actualidad | Un círculo con rayos cortos (sol pequeño), en coral cuando aparece solo | Lo que pasa hoy |
| Sexualidad | Dos círculos que se tocan y comparten un punto | Encuentro, vínculo, consentimiento |

Las secciones rotativas usan el ojo pequeño como glifo por defecto.

### 6.2 Iconos de interfaz

**Lucide** con `stroke-width: 1.5` para que case con los glifos. Tamaños 16, 20 y 24 px. Siempre acompañados de texto visible o `aria-label`. Iconos propios solo para Lente (ojo, mano, lupa) si los de Lucide no casan.

---

## 7. Fotografía e ilustración

### 7.1 Fotografía

**Estilo:** luz baja y cálida, sombras profundas, grano visible, encuadres cercanos o con mucho espacio negativo. Personas reales en momentos de atención (leer, respirar, tocar una textura, mirar por la ventana), objetos con historia (libros, cartas, cerámica, telas, velas apagadas), naturaleza nocturna o al atardecer.

**Tratamiento común** (preset para Lightroom/Photopea, o procesado en build):
- Temperatura ligeramente cálida, saturación −10, sombras levantadas hacia `#17152B` (las sombras tiran a noche, no a negro puro).
- Grano fino (cantidad 15).
- Opcional en piezas de opinión: **duotono noche/oro** (sombras `#17152B`, luces `#E0AE4B`→`#F1EBDD`). Úsalo como recurso de serie, no en todas.

**Proporciones:** principal 3:2 (recorte a 21:9 y 4:3 automático, con punto focal guardado en el panel), tarjetas 3:2 o 4:5, OG 1200×630, redes 1080×1350 y 1080×1920.

**Evitar:** galaxias, bolas de cristal, manos con chakras de colores, mujeres en posturas de yoga en la playa al amanecer, sonrisas de banco de imágenes, filtros violetas saturados, texto incrustado en la foto.

**Fuentes:** Pexels y Unsplash con crédito siempre visible; preferir sesiones propias en cuanto se pueda (un día de fotos al mes con objetos y texturas da material para muchos artículos).

### 7.2 Ilustración

Para temas abstractos (filosofía, misterio, sexualidad): **grabado de línea** en un solo color (oro o hueso sobre noche), estilo de lámina antigua o diagrama de almanaque: constelaciones, anatomía simbólica, plantas, geometría. Se puede encargar a ilustradores o generar como base y redibujar; nunca publicar ilustraciones que imiten el estilo reconocible de un artista vivo.

### 7.3 Imagen social (plantilla OG y redes)

Fondo noche, foto o ilustración en el marco en arco a la derecha (o a sangre con degradado a noche en la mitad izquierda), a la izquierda: glifo + PILAR en antetítulo oro, título en Spectral 400 hueso (máximo 3 líneas), ojo pequeño + REVISTASPIRITA.COM abajo. En Instagram (1080×1350), la primera lámina del carrusel usa la misma plantilla; la última siempre dice «Lee el artículo completo · enlace en la bio».

---

## 8. Movimiento

- **Duraciones:** 150 ms (hover de color), 300 ms (aparición de menús), 600 ms (entrada de portada). Curva `cubic-bezier(.2, .7, .2, 1)`.
- **Permitido:** fundido y desplazamiento de 8 px de la cabecera del artículo y del destacado al cargar; cambio de saturación en imágenes; subrayados que crecen; transición de vista entre portada y artículo con **View Transitions** de navegador (el título y la imagen viajan), como mejora progresiva.
- **Prohibido:** parallax, autoplay de vídeo, carruseles automáticos, animaciones al hacer scroll en cada bloque, cursores personalizados, contadores animados.
- Con `prefers-reduced-motion: reduce`, todas las transiciones de posición se anulan y las de color se reducen a 0 ms.

---

## 9. Contenido sensible: sexualidad

El pilar de sexualidad es educativo, adulto y respetuoso. Visualmente:

- **Imágenes:** nada de desnudos, lencería, poses sugerentes, camas deshechas ni bocas. Se usan abstracciones (telas, pliegues, fruta en bodegón sin doble sentido, plantas), manos que se tocan, siluetas vestidas, ilustración de línea y el duotono noche/oro. Funciona como norma para todo el pilar: si una imagen no podría ir en la portada, no va en el pilar.
- **Aviso de contenido** al inicio del artículo, después de la firma: caja con filete coral fino, icono de información y texto: *«Este artículo trata sobre sexualidad adulta con un enfoque educativo.»* No bloquea, no pide edad, no es un muro.
- En la portada, los artículos de sexualidad pueden aparecer con su imagen normal (que cumple la norma anterior).
- Vocabulario visual idéntico al resto de la revista: misma tipografía, mismo glifo. No se trata como «zona especial» con otra estética, porque eso lo vuelve morboso.
- **Productos** de este pilar: solo libros, cursos y objetos de bienestar descritos con lenguaje no explícito; revisar las políticas de Hotmart y de cada red social antes de promocionarlos en redes. En redes, los extractos de este pilar usan ilustración o tipografía, nunca fotografía de personas.
- **Diversidad:** representar cuerpos, edades y parejas diversos; evitar el estereotipo de pareja joven heterosexual como única referencia.

---

## 10. Ejemplos concretos de estilo

Para alinear al equipo y a Claude Code sobre «a qué se parece» (referencias de enfoque, **no** para copiar su diseño):

- **Revistas impresas de ensayo y cultura**: jerarquía tipográfica serif, filetes, numeración romana, capitulares, márgenes generosos.
- **Medios editoriales de ensayo en línea** (tipo Aeon o The Marginalian): columna de lectura cómoda, imagen principal amplia, poco ruido alrededor del texto.
- **Almanaques y láminas antiguas**: glifos, diagramas, ornamentos de línea fina, sensación de libro consultable.
- **Spirita actual**: el marco en arco, el ojo y la noche ya son únicos; se conservan como el ancla de la marca.

### Pruebas rápidas para saber si algo «es Spirita»

1. ¿Se lee bien a las 23:00 en un móvil con brillo bajo? (Noche)
2. ¿Podría imprimirse como página de revista sin cambiar nada? (tipografía y rejilla)
3. ¿El oro aparece como acento y no como relleno?
4. ¿Hay una sola acción principal en la vista?
5. ¿La recomendación comercial se distingue y llega después del valor?
6. ¿La imagen evita los clichés esotéricos y sexuales?

---

## 11. Tokens para copiar (resumen)

```css
:root {
  /* Paleta */
  --noche: #17152b; --noche-2: #211e3a; --noche-3: #2c2850;
  --hueso: #f1ebdd; --bruma: #bdb5cc;
  --papel: #f6f1e6; --papel-2: #ece4d3; --tinta-2: #4a4560;
  --oro: #e0ae4b; --oro-tinta: #8a5a00;
  --lavanda: #a99ff0; --violeta-tinta: #5a4cc0;
  --coral: #ec9585; --coral-tinta: #a8442f; --verde-tinta: #2f6b4f;

  /* Tipografía */
  --f-lectura: Spectral, Georgia, 'Times New Roman', serif;
  --f-ui: Jost, Futura, system-ui, sans-serif;

  /* Espacio, radios, movimiento */
  --e-1: .25rem; --e-2: .5rem; --e-3: .75rem; --e-4: 1rem; --e-5: 1.5rem;
  --e-6: 2rem; --e-7: 3rem; --e-8: 4rem; --e-9: 6rem; --e-10: 8rem;
  --r-1: 2px; --ancho: 80rem; --lectura: 38rem;
  --curva: cubic-bezier(.2, .7, .2, 1);
}

:root, :root[data-tema="noche"] {
  color-scheme: dark;
  --fondo: var(--noche); --superficie: var(--noche-2); --superficie-2: var(--noche-3);
  --texto: var(--hueso); --texto-2: var(--bruma);
  --acento: var(--oro); --enlace: var(--lavanda); --foco: var(--oro);
  --aviso: var(--coral); --linea: rgb(241 235 221 / 17%); --borde-campo: #6f6890;
  --boton-fondo: var(--oro); --boton-texto: var(--noche);
}

:root[data-tema="papel"] {
  color-scheme: light;
  --fondo: var(--papel); --superficie: var(--papel-2); --superficie-2: #e2d8c3;
  --texto: var(--noche); --texto-2: var(--tinta-2);
  --acento: var(--oro-tinta); --enlace: var(--violeta-tinta); --foco: var(--violeta-tinta);
  --aviso: var(--coral-tinta); --linea: #d8ceb9; --borde-campo: #8c8371;
  --boton-fondo: var(--violeta-tinta); --boton-texto: var(--papel);
}
```

`@media (prefers-color-scheme: light)` aplica los valores de Papel a `:root:not([data-tema])`.
