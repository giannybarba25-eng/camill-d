// Configuración central de CAMILL.
// Los datos de contacto están escritos directamente aquí.

export const sitio = {
  nombre: "CAMILL",
  eslogan: "Elegancia en cada detalle.",
  descripcion:
    "CAMILL, moda de diseñador: trajes de mujer y hombre con cortes precisos, detalles dorados y asesoría personalizada para tu evento o tu día a día.",
  menu: [
    { texto: "Inicio", href: "/" },
    { texto: "Atelier", href: "/atelier" },
    { texto: "Hombre", href: "/hombre" },
    { texto: "Mujer", href: "/mujer" },
    { texto: "Contacto", href: "/contacto" },
  ],
  correo: "giannybarba25@gmail.com",
  // WhatsApp: código de Ecuador (593) + número sin el 0 inicial. Solo dígitos.
  whatsapp: "0980306556",
  telefono: "0980306556",
  direccion: "Atención con cita previa. Consulta nuestros canales de contacto",
  mapa: "",
  horario: "Atención con cita previa",
  redes: [
    { nombre: "Instagram", href: "https://www.instagram.com/gianny_barba_p" },
    { nombre: "TikTok", href: "https://www.tiktok.com/@giannybarba" },
  ].filter((red) => red.href),
  pie: `© ${new Date().getFullYear()} CAMILL. Todos los derechos reservados.`,
};

export const contactoConfigurado = {
  whatsapp: Boolean(sitio.whatsapp),
  correo: Boolean(sitio.correo),
  telefono: Boolean(sitio.telefono),
  mapa: Boolean(sitio.mapa),
};

// Si no hubiera número, los CTA llevan al formulario interno en lugar de abrir un enlace falso.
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
