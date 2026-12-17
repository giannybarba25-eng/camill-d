# CAMBIOS

Registro de los cambios del sitio CAMILL, del más reciente al más antiguo.

## 2026-12-03 · Revisión E1 y preparación profesional

- Los datos de contacto y redes ya no usan teléfonos, correos, direcciones o perfiles ficticios. Se configuran desde `.env` (plantilla `.env.example`).
- Los botones de consulta llevan al formulario interno mientras no exista un WhatsApp real; cuando se configura, abren el chat con el mensaje preparado.
- El formulario preselecciona el modelo y mensaje cuando se llega desde una ficha de producto. Si no hay canal oficial, valida y permite copiar la solicitud; informa claramente que no se ha enviado.
- El correo, teléfono, mapa y perfiles sociales solo se muestran cuando tienen datos reales configurados.
- Canonical y URLs Open Graph/Twitter solo se generan al definir `PUBLIC_SITE_URL`, evitando publicar un dominio ficticio.
- Menú con `aria-current` para identificar la página activa; fecha mínima del formulario calculada en hora local.
- Requisito de Node actualizado a 22.19.0 o superior por compatibilidad con dependencias del lockfile.

## 2026-12-03 · E1 Truco + ajustes

### Truco: zoom out en las fotos

- Nuevo atributo `data-zoom-out` (en `src/scripts/animaciones.ts`): la foto empieza ampliada y se aleja hasta su tamaño real mientras haces scroll. Respeta `prefers-reduced-motion`.
- Aplicado en la portada, las 10 tarjetas de trajes (mujer y hombre) y la línea casual.
- Las tarjetas también hacen un zoom suave al pasar el mouse.

### Ajustes y funcionalidades reales

- `src/datos/sitio.ts`: WhatsApp, correo, teléfono, dirección, mapa y redes en un solo lugar, más las funciones `enlaceWhatsApp()` y `enlaceCorreo()`.
- `src/datos/trajes.ts`: catálogo de trajes compartido por las tarjetas y el formulario.
- Cada tarjeta de traje tiene el botón "Pedir por WhatsApp" con el nombre del traje en el mensaje.
- Botón flotante de WhatsApp en todas las páginas (`ui/BotonWhatsApp.astro`).
- Contacto: botones de WhatsApp, correo, llamar y "Cómo llegar" (Google Maps).
- Nuevo formulario de cita (`contacto/FormularioCita.astro` + `scripts/formulario.ts`): valida los campos y abre WhatsApp o el correo con la solicitud lista.
- Pie de página con correo y WhatsApp; llamado a cita con botón de WhatsApp; línea casual con botón de consulta.
- `Boton.astro`: nueva opción `externo` (abre en otra pestaña).

## 2026-11-26 · TC1 Complementos

- Favicon: `public/favicon.svg` enlazado en el `<head>`, más `favicon.ico`.
- Ícono para Google: `public/icon-48.png`, `icon-96.png` e `icon-192.png` (cuadrados, múltiplos de 48 px) enlazados en el `<head>`.
- Open Graph y Twitter Card en `Layout.astro`: título, descripción, URL e imagen `public/og-image.png` (1200 × 630).
- `astro.config.mjs`: se agregó `site`, necesario para las URLs absolutas de Open Graph.

## 2026-11-12 · Cambio de marca a CAMILL e Inicio completo

### Pack

- Se integró el pack de CAMILL en `pack/`: logos, 13 fotos y fuentes, con nombres sin espacios ni tildes (`mujer-traje-rojo.png`, `hombre-traje-negro.png`, `portada-camill.png`...).
- Se creó `pack/logos/camill-logo.png` con fondo transparente a partir de `camill-logo-fondo.png`, para que el logo se integre con el fondo negro.
- `pack/brief.md` y `pack/prompts.md` se reescribieron para CAMILL.

### Identidad (prompt 01)

- Nueva paleta en `src/styles/global.css`: `negro` #000000 (fondo), `rojo` #C1121F (tarjetas y botón principal), `rojo-oscuro` #9B0E19, `blanco` #FFFFFF (texto), `gris` #D9D9D9 y `gris-oscuro` #3A3A3A.
- Tipografías locales: Instrument Serif (títulos), Bebas Neue (etiquetas, menú y botones) y Space Grotesk (párrafos).
- Se borraron de `public/fonts/` las fuentes que ya no se usan (Lato, Playfair Display, JetBrains Mono).
- `Boton.astro`: primario rojo; secundario negro con borde blanco.
- `Contenedor.astro`: tarjeta roja con esquinas de 16 px.
- Nuevo favicon con la C de CAMILL.

### Marco (prompt 02)

- `sitio.ts`: nombre, descripción, menú (Inicio, Mujer, Hombre, Atelier, Contacto), redes y pie.
- `Encabezado.astro`: logo CAMILL, menú y botón “Agendar cita”; menú desplegable en celular.
- `PiePagina.astro`: fondo negro con línea roja arriba.
- Páginas nuevas: `mujer.astro`, `hombre.astro`, `atelier.astro` y `contacto.astro`, cada una con su título de pestaña.
- Páginas borradas: `maquillaje.astro`, `manicure.astro` y `servicios.astro` (de la marca anterior).
- Nuevo componente `ui/CabeceraPagina.astro` para el h1 de las páginas internas.

### Inicio (prompts 03 a 06)

- Secciones nuevas en `src/components/inicio/`: `Portada`, `ColeccionMujer`, `ColeccionHombre`, `LineaCasual`, `Distintivos` y `LlamadoCita`.
- Todas las fotos llevan un texto `alt` que describe lo que muestran.

### Páginas internas (prompt 07)

- Mujer, Hombre y Atelier reutilizan las secciones del Inicio; Contacto usa el nuevo `contacto/DatosContacto.astro`.

### Verificación

- `npm run verificar`: 0 errores, 0 advertencias. Sin scroll horizontal a 360 y 1280 px.
