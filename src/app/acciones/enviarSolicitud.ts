"use server";

import { crearClienteServidor } from "@/lib/supabase/servidor";
import { EQUIPOS, LIMITES, type Equipo } from "@/lib/solicitudes";

export type EstadoEnvio =
  | { estado: "inicial" }
  | { estado: "enviada" }
  | {
      estado: "error";
      mensaje: string;
      errores?: Partial<Record<Campo, string>>;
      // Se devuelven para no borrar lo que la persona ya escribió.
      valores: Record<Campo, string>;
    };

type Campo = "nombre" | "telefono" | "equipo" | "falla";

function texto(datos: FormData, nombre: string) {
  const valor = datos.get(nombre);
  return typeof valor === "string" ? valor.trim() : "";
}

// Guarda una solicitud del formulario del inicio en Supabase.
export async function enviarSolicitud(
  _anterior: EstadoEnvio,
  datos: FormData,
): Promise<EstadoEnvio> {
  // Campo oculto: las personas no lo ven, pero los bots suelen llenarlo.
  if (texto(datos, "sitio_web")) return { estado: "enviada" };

  const nombre = texto(datos, "nombre");
  const telefono = texto(datos, "telefono");
  const equipo = texto(datos, "equipo");
  const falla = texto(datos, "falla");

  const valores = { nombre, telefono, equipo, falla };
  const errores: Partial<Record<Campo, string>> = {};
  if (nombre.length < LIMITES.nombre.min || nombre.length > LIMITES.nombre.max) {
    errores.nombre = "Escribe tu nombre.";
  }
  const digitos = telefono.replace(/\D/g, "");
  if (
    !/^[+\d\s()-]+$/.test(telefono) ||
    digitos.length < 8 ||
    digitos.length > 15 ||
    telefono.length > LIMITES.telefono.max
  ) {
    errores.telefono = "Escribe un número válido, por ejemplo +56 9 1234 5678.";
  }
  if (!EQUIPOS.includes(equipo as Equipo)) {
    errores.equipo = "Elige el tipo de equipo.";
  }
  if (falla.length < LIMITES.falla.min) {
    errores.falla = "Cuéntanos un poco más sobre la falla.";
  } else if (falla.length > LIMITES.falla.max) {
    errores.falla = `Máximo ${LIMITES.falla.max} caracteres.`;
  }

  if (Object.keys(errores).length > 0) {
    return { estado: "error", mensaje: "Revisa los datos marcados.", errores, valores };
  }

  const supabase = await crearClienteServidor();
  if (!supabase) {
    return { estado: "error", mensaje: "El envío no está disponible en este momento.", valores };
  }

  const { error } = await supabase
    .from("solicitudes")
    .insert({ nombre, telefono, equipo, falla });

  if (error) {
    const muchas = error.message.includes("Demasiadas solicitudes");
    return {
      estado: "error",
      mensaje: muchas
        ? "Estamos recibiendo muchas solicitudes. Intenta de nuevo en un minuto."
        : "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.",
      valores,
    };
  }

  return { estado: "enviada" };
}
