// Datos del negocio. Los textos entre corchetes están pendientes de confirmar.
export const negocio = {
  nombre: "[NOMBRE DEL NEGOCIO]",
  zona: "[CIUDAD O ZONA]",
  whatsapp: "[NÚMERO]",
  horario: "[DÍAS Y HORAS]",
};

/**
 * Enlace para escribir al negocio por WhatsApp con un mensaje ya escrito.
 * Mientras el número no esté confirmado, lleva a la sección de contacto.
 */
export function enlaceWhatsApp(mensaje: string) {
  const numero = negocio.whatsapp.replace(/\D/g, "");
  if (!numero) return "/#contacto";
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}
