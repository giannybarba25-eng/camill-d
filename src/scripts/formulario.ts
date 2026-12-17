/* Formulario CAMILL: valida los datos y deriva al canal configurado. */
export function iniciarFormularioCita(): void {
  const formulario = document.querySelector<HTMLFormElement>("[data-formulario-cita]");
  if (!formulario) return;

  const estado = formulario.querySelector<HTMLElement>("[data-estado-cita]");
  const fecha = formulario.querySelector<HTMLInputElement>("input[name='fecha']");
  const whatsapp = formulario.dataset.whatsapp ?? "";
  const correo = formulario.dataset.correo ?? "";
  const whatsappConfigurado = formulario.dataset.whatsappConfigurado === "true";
  const correoConfigurado = formulario.dataset.correoConfigurado === "true";

  if (fecha) {
    const hoy = new Date();
    const fechaLocal = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
    fecha.min = fechaLocal;
  }

  // Permite llegar desde una ficha de producto con el modelo ya seleccionado.
  const parametros = new URLSearchParams(window.location.search);
  const modelo = parametros.get("modelo");
  const mensajeInicial = parametros.get("mensaje");
  const selector = formulario.querySelector<HTMLSelectElement>("select[name='traje']");
  const campoMensaje = formulario.querySelector<HTMLTextAreaElement>("textarea[name='mensaje']");
  if (modelo && selector) {
    const opcion = Array.from(selector.options).find(
      (item) => item.value === modelo || item.textContent?.trim() === modelo,
    );
    if (opcion) selector.value = opcion.value;
  }
  if (mensajeInicial && campoMensaje && !campoMensaje.value) campoMensaje.value = mensajeInicial;

  function armarMensaje(): string {
    const datos = new FormData(formulario!);
    const valor = (campo: string) => String(datos.get(campo) ?? "").trim();
    const lineas = [
      "Hola CAMILL, quiero agendar una prueba o recibir información.",
      "",
      `Nombre: ${valor("nombre")}`,
      `Teléfono: ${valor("telefono")}`,
      `Traje de interés: ${valor("traje")}`,
      `Fecha preferida: ${valor("fecha") || "Por definir"}`,
      `Horario: ${valor("horario")}`,
      `Evento: ${valor("evento")}`,
    ];
    if (valor("mensaje")) lineas.push("", `Mensaje: ${valor("mensaje")}`);
    return lineas.join("\n");
  }

  function avisar(texto: string): void {
    if (estado) estado.textContent = texto;
  }

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (!formulario.reportValidity()) return;

    const accion = (evento.submitter as HTMLButtonElement | null)?.value ?? "whatsapp";
    const mensaje = armarMensaje();

    if (accion === "correo" && correoConfigurado && correo) {
      const nombre = new FormData(formulario).get("nombre");
      window.location.href = `mailto:${correo}?subject=${encodeURIComponent(`Solicitud CAMILL · ${nombre}`)}&body=${encodeURIComponent(mensaje)}`;
      avisar("Se abrió tu aplicación de correo con la solicitud lista. Recuerda pulsar Enviar.");
      return;
    }

    if (accion !== "correo" && whatsappConfigurado && whatsapp) {
      window.open(
        `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`,
        "_blank",
        "noopener,noreferrer",
      );
      avisar("Se abrió WhatsApp con tu solicitud lista. Recuerda pulsar Enviar.");
      return;
    }

    try {
      await navigator.clipboard.writeText(mensaje);
      avisar(
        "Todavía no hay un canal oficial configurado. Tu solicitud se copió; CAMILL debe añadir sus datos reales en el archivo .env para activar el envío directo.",
      );
    } catch {
      avisar(
        "No hay un canal oficial configurado todavía. Copia manualmente los datos de tu solicitud y añádelos a los canales de CAMILL cuando estén disponibles.",
      );
    }
  });
}
