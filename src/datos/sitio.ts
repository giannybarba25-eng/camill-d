// Configuración central de CAMILL. Completa los datos reales en .env (ver .env.example).
// No se publican teléfonos, correos, direcciones ni perfiles ficticios.
const entorno = import.meta.env;

export const sitio = {
  nombre: "CAMILL",
  eslogan: "Elegancia en cada detalle.",
  descripcion:
    "CAMILL, moda de diseñador: trajes de mujer y hombre con cortes precisos, detalles cuidados y asesoría personalizada.",
  menu: [
    { texto: "Inicio", href: "/" },
    { texto: "Atelier", href: "/atelier" },
    { texto: "Hombre", href: "/hombre" },
    { texto: "Mujer", href: "/mujer" },
    { texto: "Contacto", href: "/contacto" },
  ],
  correo: entorno.PUBLIC_CONTACT_EMAIL?.trim() ?? "",
  whatsapp: (entorno.PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  telefono: entorno.PUBLIC_PHONE?.trim() ?? "",
  direccion:
    entorno.PUBLIC_ADDRESS?.trim() ??
    "Atención con cita previa. Consulta nuestros canales de contacto",
  mapa: entorno.PUBLIC_MAPS_URL?.trim() ?? "",
  horario: entorno.PUBLIC_BUSINESS_HOURS?.trim() ?? "Atención con cita previa",
  redes: [
    { nombre: "Instagram", href: entorno.PUBLIC_INSTAGRAM_URL?.trim() ?? "" },
    { nombre: "TikTok", href: entorno.PUBLIC_TIKTOK_URL?.trim() ?? "" },
    { nombre: "Pinterest", href: entorno.PUBLIC_PINTEREST_URL?.trim() ?? "" },
  ].filter((red) => red.href),
  pie: `© ${new Date().getFullYear()} CAMILL. Todos los derechos reservados.`,
};

export const contactoConfigurado = {
  whatsapp: Boolean(sitio.whatsapp),
  correo: Boolean(sitio.correo),
  telefono: Boolean(sitio.telefono),
  mapa: Boolean(sitio.mapa),
};

// Si aún no hay número real, los CTA llevan al formulario interno en lugar de abrir un enlace falso.
export function enlaceWhatsApp(mensaje: string): string {
  if (!sitio.whatsapp) {
    return `/contacto?canal=whatsapp&mensaje=${encodeURIComponent(mensaje)}`;
  }
  return `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export function enlaceCorreo(asunto: string, cuerpo = ""): string {
  if (!sitio.correo) {
    return `/contacto?canal=correo&mensaje=${encodeURIComponent(`${asunto}\n\n${cuerpo}`)}`;
  }
  return `mailto:${sitio.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
}
