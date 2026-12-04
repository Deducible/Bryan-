import { negocio } from "@/lib/negocio";
import { buscarOrden, type EstadoOrden } from "@/lib/ordenes";

export type EstadoPaso = "hecho" | "actual" | "pendiente";

export interface Paso {
  titulo: string;
  estado: EstadoPaso;
}

/**
 * Lo que ve el cliente en la página de seguimiento. No incluye datos
 * personales ni internos de la orden (RUT, WhatsApp, clave, montos, técnico).
 */
export interface Seguimiento {
  id: string;
  estado: EstadoOrden;
  titular: string;
  detalle: string;
  pasos: Paso[];
  tipoEquipo: string;
  marcaModelo: string;
  falla: string;
  fechaIngreso: string;
}

const FLUJO_NORMAL = ["Recibido", "En reparación", "Listo para retiro", "Entregado"];

// Paso actual de cada estado. Entregado y Finalizado dejan todos los pasos hechos.
const PASO_ACTUAL: Record<EstadoOrden, number> = {
  Ingresado: 0,
  "En reparación": 1,
  Garantía: 1,
  Arreglado: 2,
  "Sin reparación": 2,
  Entregado: 4,
  Finalizado: 4,
};

function pasosDe(estado: EstadoOrden): Paso[] {
  const titulos =
    estado === "Sin reparación"
      ? ["Recibido", "En revisión", "Sin reparación", "Entregado"]
      : estado === "Garantía"
        ? ["Recibido", "Revisión por garantía", "Listo para retiro", "Entregado"]
        : FLUJO_NORMAL;
  const actual = PASO_ACTUAL[estado];
  return titulos.map((titulo, indice) => ({
    titulo,
    estado: indice < actual ? "hecho" : indice === actual ? "actual" : "pendiente",
  }));
}

function resumenDe(estado: EstadoOrden) {
  switch (estado) {
    case "Ingresado":
      return {
        titular: "Recibimos tu equipo",
        detalle: "Lo revisaremos y te contactaremos por WhatsApp antes de repararlo.",
      };
    case "En reparación":
      return {
        titular: "Tu equipo está en reparación",
        detalle: "Te avisaremos por WhatsApp cuando esté listo.",
      };
    case "Arreglado":
      return {
        titular: "Tu equipo está listo para retiro",
        detalle: `Puedes pasar a buscarlo. Horario de atención: ${negocio.horario}.`,
      };
    case "Sin reparación":
      return {
        titular: "No pudimos reparar tu equipo",
        detalle: "Lo revisamos y la falla no tiene arreglo. Puedes pasar a retirarlo.",
      };
    case "Garantía":
      return {
        titular: "Tu equipo está en revisión por garantía",
        detalle: "Te avisaremos por WhatsApp cuando tengamos novedades.",
      };
    case "Entregado":
    case "Finalizado":
      return {
        titular: "Tu equipo fue entregado",
        detalle: "Si notas algún problema con la reparación, escríbele al técnico.",
      };
  }
}

/** Devuelve el seguimiento de una orden, o null si el código no existe. */
export function obtenerSeguimiento(codigo: string): Seguimiento | null {
  const orden = buscarOrden(codigo);
  if (!orden) return null;

  return {
    // Al cliente se le muestra su código, no el número interno de la orden.
    id: orden.codigo,
    estado: orden.estado,
    ...resumenDe(orden.estado),
    pasos: pasosDe(orden.estado),
    tipoEquipo: orden.tipoEquipo,
    marcaModelo: orden.marcaModelo,
    falla: orden.razonIngreso,
    fechaIngreso: orden.fechaIngreso,
  };
}

/** "2026-11-28" → "28 de noviembre de 2026" */
export function formatearFecha(fecha: string) {
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${fecha}T00:00:00Z`));
}
