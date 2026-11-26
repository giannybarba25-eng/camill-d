# Estilos

- Estiliza con clases de Tailwind en el HTML. No uses `style=""` ni bloques `<style>` en los componentes.
- Colores, tipografías y sombras salen **solo** de los tokens de `src/styles/global.css`.
  La paleta por defecto de Tailwind está desactivada: `bg-blue-500`, `text-red-600`, etc. **no existen**.
- Si hace falta un color nuevo, agrégalo en `@theme` de `global.css` con nombre en español y explica por qué.
- CSS escrito a mano solo en `global.css` y solo si Tailwind no puede hacerlo.

## Tokens disponibles (CAMILL)

| Token | Clases | Uso |
| --- | --- | --- |
| `negro` | `bg-negro` | Fondo principal |
| `rojo` / `rojo-oscuro` | `bg-rojo`, `text-rojo`, `hover:bg-rojo-oscuro` | Tarjetas, botón principal y resaltados |
| `blanco` | `text-blanco`, `border-blanco` | Texto principal y texto sobre rojo |
| `gris` | `text-gris` | Texto secundario (se lee sobre negro y sobre rojo) |
| `gris-oscuro` | `border-gris-oscuro` | Bordes y separadores |
| `font-serif` / `font-display` / `font-sans` | | Instrument Serif (títulos) / Bebas Neue (etiquetas, menú, botones) / Space Grotesk (párrafos) |
| `rounded-camill` | | Esquinas de 16 px |
| `shadow-suave` / `shadow-suave-lg` | | Sombra suave con brillo rojo |

## Lenguaje visual: lujo en negro, rojo y blanco

- Fondo negro, texto blanco; las tarjetas y el botón principal van en rojo con texto blanco.
- Botón secundario: fondo negro con borde blanco.
- Bordes de 1 px y esquinas de 16 px (`rounded-camill`).
- Títulos en Instrument Serif sin negrita; etiquetas pequeñas en `font-display`, mayúsculas y con espaciado.
- Nunca texto rojo pequeño sobre fondo rojo; sobre rojo el texto siempre es blanco.
- Diseña primero para celular y luego amplía con `sm:`, `md:`, `lg:`.

## Tipografías locales

Los archivos `.woff2` y `.ttf` están en `public/fonts/` (copiados de `pack/fuentes/`) y se declaran con `@font-face` en `global.css`.
Para usar otra fuente: copia el `.woff2` en `public/fonts/`, añade su `@font-face` y cambia `--font-sans` o `--font-mono`.
