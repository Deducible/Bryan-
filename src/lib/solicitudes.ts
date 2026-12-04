// Datos compartidos entre el formulario del inicio y el panel admin.

export const EQUIPOS = ["Celular", "Consola o control", "PC o notebook", "Otro"] as const;
export type Equipo = (typeof EQUIPOS)[number];

export const ESTADOS_SOLICITUD = ["Nueva", "Contactada", "Descartada"] as const;
export type EstadoSolicitud = (typeof ESTADOS_SOLICITUD)[number];

export interface Solicitud {
  id: string;
  creada_en: string;
  nombre: string;
  telefono: string;
  equipo: Equipo;
  falla: string;
  estado: EstadoSolicitud;
}

// Mismos límites que la tabla en Supabase (supabase/migrations/0003_solicitudes.sql).
export const LIMITES = {
  nombre: { min: 2, max: 80 },
  telefono: { min: 8, max: 20 },
  falla: { min: 5, max: 1000 },
};
