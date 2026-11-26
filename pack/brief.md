# Brief del proyecto: CAMILL

## 1. La marca

- **Nombre:** CAMILL
- **Tipo:** marca ficticia de moda de diseñador.
- **Enfoque:** trajes de mujer y hombre, sastrería a medida y una línea casual.
- **Público:** personas de 22 a 45 años que buscan un traje para eventos, trabajo o celebraciones.
- **Formato:** sitio web adaptable a celular y computadora.
- **Objetivo del proyecto:** presentar las colecciones de CAMILL de forma visual y llevar a la persona a agendar una prueba en la boutique.
- **Qué hace y para quién:** diseña y ajusta trajes con botonería dorada y monograma propio para quien quiere verse impecable en una ocasión importante.
- **Personalidad:** elegante, segura y exclusiva.
- **Eslogan:** “Elegancia en cada detalle”.
- **Descripción para Google (máx. 155 caracteres):** CAMILL, moda de diseñador: trajes de mujer y hombre con cortes precisos, botonería dorada y prueba personalizada en boutique.

## 2. Referencias

- **1a (Zara):** colecciones separadas por Mujer y Hombre en el menú. Se aplica en: menú y páginas Mujer y Hombre.
- **1b (Zara):** fotografías grandes del producto con muy poco texto. Se aplica en: portada y tarjetas de trajes.
- **2a (Hugo Boss):** fondo oscuro y tipografía elegante para transmitir lujo. Se aplica en: paleta y títulos de todo el sitio.
- **2b (Hugo Boss):** invitación a agendar una cita de sastrería. Se aplica en: botón “Agendar cita” y sección de cierre.

## 3. Paleta de color

| Color             | Token         | Código  | Uso                                             |
| ----------------- | ------------- | ------- | ----------------------------------------------- |
| Fondo             | `negro`       | #000000 | Fondo general de la página                      |
| Superficie        | `rojo`        | #C1121F | Tarjetas, bloques y botón principal             |
| Marca (hover)     | `rojo-oscuro` | #9B0E19 | Botón principal al pasar el mouse               |
| Texto             | `blanco`      | #FFFFFF | Títulos, párrafos y texto sobre rojo            |
| Texto suave       | `gris`        | #D9D9D9 | Textos secundarios (se lee sobre negro y rojo)  |
| Borde             | `gris-oscuro` | #3A3A3A | Líneas y separadores                            |

## 4. Tipografías

| Uso                                   | Familia          | Pesos            | Archivo local                                                          |
| ------------------------------------- | ---------------- | ---------------- | ---------------------------------------------------------------------- |
| Títulos y frases destacadas           | Instrument Serif | 400 y 400 itálica | `pack/fuentes/instrument-serif-regular.ttf`, `instrument-serif-italic.ttf` |
| Etiquetas, menú y botones (mayúsculas) | Bebas Neue       | 400              | `pack/fuentes/bebas-neue-regular.ttf`                                  |
| Párrafos y descripciones              | Space Grotesk    | 300 a 700        | `pack/fuentes/space-grotesk-variable.woff2`                            |

## 5. Forma, menú y animación

| Decisión            | Elección                              | Motivo                                              |
| ------------------- | ------------------------------------- | --------------------------------------------------- |
| Esquinas            | 16 px                                 | Suaviza las fotos sin perder elegancia.             |
| Bordes              | 1 px                                  | Separación discreta sobre fondo negro.              |
| Sombra              | Suave, con brillo rojo                | En negro una sombra gris no se ve; el rojo sí.      |
| Ancho del contenido | Amplio (1152 px)                      | Que entren 5 tarjetas de trajes en una fila.        |
| Menú                | Barra visible; desplegable en celular | Acceso rápido en computadora, orden en celular.     |
| Encabezado fijo     | Sí                                    | El botón “Agendar cita” siempre a la mano.          |
| Animación           | Sutil                                 | Aparición al hacer scroll y tarjetas que suben; se desactiva con “reducir movimiento”. |

## 6. Mapa del sitio

| Página   | Menú     | Título de pestaña                     | Secciones en orden                                                                | Ruta        | Archivo de página          |
| -------- | -------- | ------------------------------------- | --------------------------------------------------------------------------------- | ----------- | -------------------------- |
| Inicio   | Inicio   | CAMILL \| Moda de diseñador           | 1) Portada; 2) Trajes de mujer; 3) Trajes de hombre; 4) Línea casual; 5) Hecho para ti; 6) Agenda tu cita. | `/`         | `src/pages/index.astro`    |
| Mujer    | Mujer    | Trajes de mujer \| CAMILL             | 1) Cabecera; 2) Modelos disponibles; 3) Agenda tu cita.                           | `/mujer`    | `src/pages/mujer.astro`    |
| Hombre   | Hombre   | Trajes de hombre \| CAMILL            | 1) Cabecera; 2) Modelos disponibles; 3) Agenda tu cita.                           | `/hombre`   | `src/pages/hombre.astro`   |
| Atelier  | Atelier  | Atelier y sastrería a medida \| CAMILL | 1) Cabecera; 2) Hecho para ti; 3) Agenda tu cita.                                | `/atelier`  | `src/pages/atelier.astro`  |
| Contacto | Contacto | Citas y contacto \| CAMILL            | 1) Cabecera; 2) Correo, horario y redes.                                          | `/contacto` | `src/pages/contacto.astro` |

## 7. Bocetos

- **Computadora:**
  - Encabezado: logo CAMILL a la izquierda, menú “Inicio · Mujer · Hombre · Atelier · Contacto” al centro y botón rojo “Agendar cita” a la derecha.
  - Portada: 2 columnas 50/50; texto y botones a la izquierda, foto de los seis trajes a la derecha.
  - Trajes de mujer / Trajes de hombre: 5 tarjetas rojas en una fila, cada una con foto, nombre y descripción.
  - Línea casual: collage a la izquierda, texto y 4 etiquetas rojas a la derecha.
  - Hecho para ti: 3 tarjetas rojas numeradas en fila.
  - Agenda tu cita: bloque centrado con título y botón.
  - Pie: créditos a la izquierda y redes a la derecha, con línea roja arriba.
- **Celular:**
  - Encabezado: logo a la izquierda y botón “Menú” desplegable a la derecha.
  - Portada: foto arriba; título, texto y botones abajo.
  - Colecciones: tarjetas en 2 columnas.
  - Línea casual, Hecho para ti y Agenda tu cita: todo apilado en una columna.
  - Pie: créditos y redes apilados.

## 8. Marco general

- **Logo:** `pack/logos/camill-logo.png` (versión con fondo transparente; el original es `camill-logo-fondo.png`). Isotipo: `pack/logos/camill-isotipo.png`.
- **Menú:** Inicio · Mujer · Hombre · Atelier · Contacto
- **Botón en encabezado:** “Agendar cita” → Contacto
- **Encabezado fijo:** Sí
- **Tipo de menú:** barra visible en computadora; desplegable en celular
- **Correo provisional:** hola@camill.example (reemplazar por un correo real)
- **Redes sociales:** Instagram, TikTok y Pinterest (enlaces a la página principal de cada red hasta tener perfiles oficiales).
- **Pie de página:** “© 2026 CAMILL. Moda de diseñador.”

## 9. Contenido de las páginas

### Página: Inicio

#### Sección: Portada

- **Componente:** `src/components/inicio/Portada.astro`
- **Etiqueta:** CAMILL · Moda de diseñador
- **Título (h1):** “Elegancia en cada detalle.”
- **Texto:** “Trajes de diseñador para mujer y hombre, con cortes precisos, botonería dorada y colores que no pasan desapercibidos.”
- **Botones:** “Ver colección” → `/mujer`; “Agendar prueba” → `/contacto`.
- **Imagen:** `pack/imagenes/portada-camill.png` — seis trajes de mujer en negro, rojo, blanco, azul y verde, con una placa del logo.
- **Referencia:** 1b.

#### Sección: Trajes de mujer

- **Componente:** `src/components/inicio/ColeccionMujer.astro`
- **Texto:** “Cinco colores, un mismo corte: blazer entallado, pantalón recto y detalles dorados con el monograma CAMILL.”
- **Tarjetas:** Negro absoluto, Rojo CAMILL, Blanco marfil, Azul real, Verde esmeralda.
- **Imágenes:** `mujer-traje-negro.png`, `mujer-traje-rojo.png`, `mujer-traje-blanco.png`, `mujer-traje-azul.png`, `mujer-traje-verde.png`.
- **Botón:** “Ver colección mujer” → `/mujer`.
- **Referencia:** 1a y 1b.

#### Sección: Trajes de hombre

- **Componente:** `src/components/inicio/ColeccionHombre.astro`
- **Texto:** “Trajes con camisa al tono, pañuelo de bolsillo y botonería dorada: del esmoquin clásico a los colores de la casa.”
- **Tarjetas:** Esmoquin negro, Rojo carmín, Azul cobalto, Verde esmeralda, Crema.
- **Imágenes:** `hombre-traje-negro.png`, `hombre-traje-rojo.png`, `hombre-traje-azul.png`, `hombre-traje-verde.png`, `hombre-traje-crema.png`.
- **Botón:** “Ver colección hombre” → `/hombre`.
- **Referencia:** 1a y 1b.

#### Sección: Línea casual

- **Componente:** `src/components/inicio/LineaCasual.astro`
- **Texto:** “El mismo cuidado de nuestros trajes, en prendas para todos los días. Básicos en negro, blanco y beige con el monograma CAMILL bordado.”
- **Etiquetas:** Polos, Camisetas, Hoodies, Conjuntos deportivos.
- **Imagen:** `pack/imagenes/linea-casual.png` — collage de prendas casuales de hombre y mujer.

#### Sección: Hecho para ti

- **Componente:** `src/components/inicio/Distintivos.astro`
- **Tarjetas:** 01 Corte a medida · 02 Detalles dorados · 03 Prueba en boutique.

#### Sección: Agenda tu cita

- **Componente:** `src/components/inicio/LlamadoCita.astro`
- **Título:** “¿Listo para tu próximo traje?”
- **Texto:** “Cuéntanos qué evento tienes en mente y te ayudamos a elegir modelo, color y ajuste.”
- **Botón:** “Agendar prueba” → `/contacto`.
- **Referencia:** 2b.

### Páginas internas

Cada una usa `src/components/ui/CabeceraPagina.astro` (con su único h1) y reutiliza las secciones del Inicio.

- **Mujer:** “Trajes de mujer” + `ColeccionMujer` (sin botón) + `LlamadoCita`.
- **Hombre:** “Trajes de hombre” + `ColeccionHombre` (sin botón) + `LlamadoCita`.
- **Atelier:** “Sastrería a medida” + `Distintivos` + `LlamadoCita`.
- **Contacto:** “Agenda tu prueba” + `src/components/contacto/DatosContacto.astro` (correo, horario de lunes a sábado de 10:00 a 19:00 con cita previa, y redes).

### Imagen sin usar

- `pack/imagenes/coleccion-mujer.png` (los cinco trajes de mujer en una cuadrícula) queda de reserva para una futura galería.
