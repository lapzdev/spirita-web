# Spirita Web

> **Nueva web en construcción.** Este repositorio contiene dos cosas a la vez:
>
> 1. La **web estática actual** (`index.html`, `articulos/`, `sobre/`, `assets/`), descrita más abajo. No se toca hasta que la nueva esté aprobada.
> 2. La **nueva web en Astro** (`src/`, `public/`, `package.json`), que se construye por fases según [`BUILD.md`](BUILD.md) y [`DIRECCION-ARTISTICA.md`](DIRECCION-ARTISTICA.md). Las decisiones de cada fase están en [`docs/decisiones.md`](docs/decisiones.md) y la puesta en marcha en [`docs/operacion.md`](docs/operacion.md).
>
> Para ver la nueva web en local: `npm ci && npm run dev` y abre `http://localhost:4321/_estilo/`.

**Spirita** es una revista digital en español sobre espiritualidad, cuerpo e intimidad. Publica lecturas sobre tarot, astrología y otras tradiciones, guías para explorar el yoga y conversaciones sobre sexualidad consciente. Está pensada principalmente para mujeres adultas que quieren leer con curiosidad y formarse su propio criterio.

La visión es crecer como revista y comunidad, con más firmas, entrevistas, un boletín y encuentros. Las guías de compra pueden sostener parte del proyecto mediante afiliación. La voz es curiosa, cercana y precisa. Distingue entre lo que dice una tradición, lo que alguien cuenta desde su experiencia y lo que estudia una investigación.

## Empezar en local

Abre una terminal dentro de `spirita-web` y ejecuta este comando con Python instalado:

```text
python -m http.server --bind 127.0.0.1 8000
```

En Windows también puedes usar `py -m http.server --bind 127.0.0.1 8000`. Abre `http://127.0.0.1:8000/` en el navegador. Pulsa **Ctrl+C** en la terminal para detener el servidor. Python solo sirve los archivos durante la revisión. El sitio se publica directamente como archivos estáticos.

## Cómo está organizado

| Archivo o carpeta | Qué encontrarás |
|---|---|
| `index.html` | Portada con Casualización como lectura destacada. |
| `articulos/index.html` | Índice de los siete artículos, agrupados por tema. |
| `articulos/<tema>/index.html` | Contenido, fuentes y tarjeta de producto de cada artículo. |
| `sobre/index.html` | Visión de Spirita, criterio editorial y transparencia de afiliación. |
| `assets/css/estilos.css` | Variables de marca, tipografías, estilos de páginas y ajustes responsivos. |
| `assets/fuentes/` y `assets/imagenes/` | Tipografías locales con licencia, isotipo y fotografías optimizadas. |

El navegador arma cada página a partir de su HTML y la hoja de estilos común. El menú, los enlaces de tema y el índice desplegable del artículo funcionan con elementos nativos del navegador. Las animaciones se hacen en CSS y respetan la preferencia de movimiento reducido. Los comentarios en español explican los bloques y señalan las partes que se suelen editar.

### Identidad Signos

La propuesta aprobada para Spirita se llama **Signos**. Usa el ojo con rayos, fondo noche `#17152B`, texto hueso `#F1EBDD` y oro `#E0AE4B` para la marca. El violeta `#8B7FE0` sirve para enlaces y acentos. El coral `#E27D6C` queda disponible para destacados puntuales. Los titulares usan Jost 500 y la lectura, Spectral 400. La portada aplica las mayúsculas espaciadas a su titular. El texto largo conserva caja normal.

Los valores compartidos están en `:root`, al principio de `assets/css/estilos.css`. Cambia ahí un color global. Si solo vas a ajustar una tarjeta o una portada, busca su clase dentro de ese mismo archivo.

### Añadir un artículo

1. Copia una carpeta de artículo, por ejemplo `articulos/tarot/`, y dale un nombre corto en minúsculas y con guiones. Conserva el nombre `index.html` para obtener una ruta como `/articulos/nombre-del-tema/`.
2. Edita el `<title>`, la descripción, los metadatos `og:`, el encabezado, la firma y el cuerpo. Actualiza los destinos del índice desplegable si cambian los identificadores de los subtítulos.
3. Añade la foto en `assets/imagenes/`. En el `<img>` cambia `src`, `srcset`, dimensiones y `alt` según la foto. Actualiza el crédito y enlaza a la ficha de origen.
4. En `articulos/index.html`, copia una tarjeta del tema correspondiente y pon el título, la bajada, la miniatura y la ruta de la pieza. Añade enlaces relacionados si ayudan a seguir leyendo.
5. Abre el artículo desde el índice y comprueba la vista en móvil y escritorio, todos los enlaces internos y los destinos de las fuentes.

## Sustituir una tarjeta de producto

Cada artículo tiene una sección titulada **Qué mirar antes de comprar**. Busca `class="producto"` en su HTML. La tarjeta indica el tipo de producto previsto y muestra una ilustración genérica mientras llega la ficha comercial.

1. Consigue el enlace de seguimiento del programa de afiliación. Ábrelo y comprueba que conduce al producto y la variante que describe el artículo.
2. Guarda una imagen con permiso de uso en `assets/imagenes/`. Puedes crear `assets/imagenes/productos/` en cuanto tengas la primera. Si la plataforma exige usar su imagen oficial desde su servidor, sigue las condiciones del programa.
3. Sustituye el `src` de la ilustración por la ruta de la imagen. Actualiza `width`, `height` y `alt` con las dimensiones y una descripción de la imagen real. Mantén `loading="lazy"` para la tarjeta que queda al final del artículo.
4. Cambia **Producto de muestra** por **Recomendación**. Escribe el nombre real del producto y una razón concreta para recomendarlo. Sustituye el párrafo **Enlace de afiliación pendiente** por un enlace y el aviso visible de comisión.
5. Comprueba el enlace y el aviso con teclado y en móvil. Si hay varias tiendas o formatos, identifica el destino en el texto de cada enlace.

Este ejemplo muestra la tarjeta completa para un artículo. Sustituye la URL de ejemplo, la foto y los textos por los datos reales:

```html
<!-- La foto está en assets y esta página está dos directorios por debajo de la raíz. -->
<div class="producto">
  <img src="../../assets/imagenes/productos/mazo-xyz.webp"
    width="400" height="400" alt="Caja del mazo XYZ junto a tres cartas" loading="lazy">
  <div>
    <!-- Explica por qué se recomienda el producto a quien lee este artículo. -->
    <p class="etiqueta">Recomendación</p>
    <h3>Mazo XYZ, edición en español</h3>
    <p>Una edición con escenas legibles y un manual en español para empezar.</p>

    <!-- sponsored identifica la relación comercial. El aviso la explica a la lectora. -->
    <a class="boton" href="https://tienda.example/mazo-xyz?ref=spirita" rel="sponsored">
      Ver el mazo XYZ en la tienda
    </a>
    <p class="nota-afiliacion">Si compras desde este enlace, Spirita puede recibir una comisión.</p>
  </div>
</div>
```

## SEO editorial

Cada artículo combina una pregunta de la lectora con una recomendación que encaje en su lectura. Estas son las intenciones de búsqueda usadas para orientar los títulos y las descripciones. Son hipótesis editoriales para validar con datos de búsqueda después del lanzamiento.

| Tema | Qué busca entender la lectora | Qué podría querer comparar |
|---|---|---|
| Presentación | Una revista de espiritualidad y bienestar en español | Un libro introductorio |
| Casualización | Qué propone José Luis Parise en *Casualizar* | Ediciones y formatos del libro |
| Ley de la atracción | Qué promete la manifestación y qué se ha estudiado | Un cuaderno de práctica |
| Tarot | Cómo empezar a leer una carta | Mazos Rider–Waite–Smith y guías en español |
| Horóscopo | Diferencias entre horóscopo, signo solar y carta natal | Manuales para empezar en astrología |
| Yoga | Qué esperar y preguntar en la primera clase | Esterillas según grosor, agarre y peso |
| Sexualidad | Cómo conversar sobre deseo, consentimiento y límites | Libros de sexualidad consciente |

Cada página trae un título y una descripción propios, un encabezado principal y enlaces descriptivos. Cuando se defina la URL pública, completa las canónicas, `og:url`, `og:image` y el sitemap con las direcciones definitivas. Antes de publicar, revisa qué fragmento aparecería en una búsqueda y si la página cumple lo que promete el título.

## Revisión rápida

- Abre la portada, el índice y al menos un artículo en una ventana estrecha y una amplia. Los textos y controles deben entrar sin desplazamiento horizontal.
- Usa **Tab** para ver el foco, **Enter** para acceder al contenido y el teclado para abrir un índice.
- Activa movimiento reducido y comprueba que la portada y las tarjetas siguen funcionando.
- Comprueba el título, la descripción, el texto alternativo y los destinos de enlaces nuevos.
- En las herramientas del navegador, revisa la red con caché fría al cambiar una foto. El objetivo de transferencia inicial para un artículo típico es 150 KB.

## Créditos

Jost y Spectral se distribuyen según sus licencias SIL Open Font License en `assets/fuentes/`. Las fotografías llevan crédito y enlace a su ficha de Pexels bajo la imagen principal de cada artículo. Revisa la [licencia de Pexels](https://www.pexels.com/license/) al reutilizarlas.
