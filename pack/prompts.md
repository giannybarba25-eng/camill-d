# Prompts

## Prompt 01 · Identidad · Paleta, tipografías, forma y animación

**Tarea:** Configurar los tokens de diseño de CAMILL: paleta negro, rojo y blanco; tipografías locales (Instrument Serif, Bebas Neue y Space Grotesk desde `pack/fuentes/`), esquinas de 16 px, bordes de 1 px, sombra suave y transiciones sutiles.
**Datos:** brief, secciones 3, 4 y 5.
**Pega estos archivos:** `src/styles/global.css`, `src/components/ui/Contenedor.astro`, `src/components/ui/Boton.astro`, `src/datos/sitio.ts`
**Devuélveme completos:** los mismos cuatro archivos (REEMPLAZA).
**Borrar:** fuentes que ya no se usan en `public/fonts/` (Lato, Playfair Display, JetBrains Mono).
**Terminado cuando:**

- Existen los tokens `negro` #000000, `rojo` #C1121F, `rojo-oscuro` #9B0E19, `blanco` #FFFFFF, `gris` #D9D9D9 y `gris-oscuro` #3A3A3A, y la web se ve con fondo negro, letras blancas y tarjetas rojas.
- Los títulos usan Instrument Serif, el menú y los botones Bebas Neue, y los párrafos Space Grotesk.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 02 · Marco · Encabezado, pie de página y páginas base

**Tarea:** Configurar el menú, el encabezado fijo con el logo CAMILL y el botón “Agendar cita”, el pie con línea roja y redes, y crear las páginas Mujer, Hombre, Atelier y Contacto con su título de pestaña. Borrar las páginas de la plantilla anterior.
**Datos:** brief, secciones 6 y 8.
**Pega estos archivos:** `src/datos/sitio.ts`, `src/components/Encabezado.astro`, `src/components/PiePagina.astro`, `src/layouts/Layout.astro`
**Devuélveme completos:** esos cuatro (REEMPLAZA), `src/components/ui/CabeceraPagina.astro` (NUEVO) y `src/pages/mujer.astro`, `hombre.astro`, `atelier.astro`, `contacto.astro` (NUEVO).
**Borrar:** `src/pages/maquillaje.astro`, `src/pages/manicure.astro`, `src/pages/servicios.astro`.
**Terminado cuando:**

- El encabezado muestra `camill-logo.png`, los 5 enlaces y el botón “Agendar cita” hacia `/contacto`; en celular el menú se despliega.
- El pie muestra “© 2026 CAMILL. Moda de diseñador.” y los enlaces a Instagram, TikTok y Pinterest.
- Las 5 páginas cargan con el título de pestaña exacto del brief.
- `npm run verificar` termina sin errores.

## Prompt 03 · Inicio · Portada

**Tarea:** Crear `src/components/inicio/Portada.astro` con el h1, el texto, los dos botones y la foto `portada-camill.png`, e importarla en `index.astro`.
**Datos:** brief, sección 9, Portada.
**Disposición:** celular: foto arriba y texto abajo; computadora: 50/50, texto a la izquierda.
**Terminado cuando:** se ven el h1 “Elegancia en cada detalle.”, los botones hacia `/mujer` y `/contacto` y la foto con su `alt`; `npm run verificar` sin errores.

## Prompt 04 · Inicio · Trajes de mujer y Trajes de hombre

**Tarea:** Crear `ColeccionMujer.astro` y `ColeccionHombre.astro` con 5 tarjetas rojas cada una (foto, nombre, descripción) recorridas con `map()`, con props `titulo` y `conBoton` para reutilizarlas en las páginas Mujer y Hombre.
**Datos:** brief, sección 9, Trajes de mujer y Trajes de hombre.
**Disposición:** celular: 2 columnas; tablet: 3; computadora: 5 en fila.
**Terminado cuando:** las 10 fotos cargan con `alt` que describe cada traje y los botones llevan a `/mujer` y `/hombre`; `npm run verificar` sin errores.

## Prompt 05 · Inicio · Línea casual

**Tarea:** Crear `LineaCasual.astro` con el collage `linea-casual.png`, el texto y 4 etiquetas rojas.
**Disposición:** celular apilado; computadora 50/50.
**Terminado cuando:** se ven la foto con `alt`, el título “Línea casual” y las etiquetas; `npm run verificar` sin errores.

## Prompt 06 · Inicio · Hecho para ti y Agenda tu cita

**Tarea:** Crear `Distintivos.astro` (3 tarjetas rojas numeradas usando `Contenedor`) y `LlamadoCita.astro` (bloque centrado con botón hacia `/contacto`), e importarlas en `index.astro`.
**Terminado cuando:** el Inicio muestra las 6 secciones en el orden del brief; `npm run verificar` sin errores.

## Prompt 07 · Páginas internas

**Tarea:** Completar Mujer, Hombre, Atelier y Contacto reutilizando las secciones del Inicio y crear `src/components/contacto/DatosContacto.astro`.
**Datos:** brief, sección 9, Páginas internas.
**Terminado cuando:** cada página tiene un solo h1 y su contenido; `npm run verificar` sin errores.
