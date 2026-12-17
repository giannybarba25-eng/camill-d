# CAMILL · Guía rápida de la entrega E1

## Qué incluye esta carpeta

- Sitio CAMILL en Astro + Tailwind CSS.
- Páginas Inicio, Mujer, Hombre, Atelier y Contacto.
- Catálogo de 10 trajes, línea casual, logo, fotografías y tipografías locales.
- Truco de animación **zoom out** ligado al desplazamiento, además de revelados progresivos.
- Formulario de cita con validación y generación de solicitud para WhatsApp/correo.
- Navegación adaptable, metadatos sociales condicionados al dominio real y controles de movimiento reducido.
- Historial Git original del proyecto y remoto configurado al repositorio CAMILL.

## Antes de usar

1. Instala Node.js 22.19.0 o superior y Git.
2. Abre esta carpeta (la que contiene `package.json`) en Visual Studio Code.
3. Ejecuta `npm install`.
4. Copia `.env.example` a `.env` y completa solo los datos oficiales de la marca. No subas `.env` a GitHub.
5. Ejecuta `npm run dev` y prueba las páginas en computadora y celular.
6. Ejecuta `npm run verificar`. Debe finalizar sin errores antes de entregar.

## Canales y formulario

Sin datos oficiales, los CTA de WhatsApp conducen al formulario interno; no se publican números ni perfiles inventados. Cuando se configura `PUBLIC_WHATSAPP_NUMBER`, los botones abren WhatsApp con el mensaje preparado. El correo usa `mailto:` si `PUBLIC_CONTACT_EMAIL` está configurado. El formulario no es un backend: abre la aplicación del canal seleccionado y la persona debe confirmar el envío. Si no hay canal configurado, permite copiar la solicitud y lo indica.

## GitHub

El ZIP conserva `.git` y el remoto original. Después de verificar localmente:

```bash
git status
git add .
git commit -m "E1: animaciones, ajustes y funcionalidades CAMILL"
git push origin main
```

Comprueba en GitHub que el commit nuevo aparezca. El ZIP por sí solo no actualiza el repositorio remoto.

## Pendientes que requieren información de la propietaria

- El `plan.pdf` original de clase 2 no estaba en el material revisado; compara sus ajustes específicos antes de afirmar que están todos cumplidos.
- WhatsApp, correo, teléfono, dirección, horario, mapa y perfiles sociales reales.
- Dominio definitivo para `PUBLIC_SITE_URL`.
- Para recibir formularios sin depender del correo o WhatsApp del visitante, conectar un backend o servicio de formularios.
