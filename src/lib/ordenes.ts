// Órdenes de servicio de ejemplo, compartidas por el panel admin y la página
// de seguimiento. Se reemplazarán por datos reales cuando se defina el backend.

import { normalizarCodigo } from "@/lib/codigoSeguimiento";

export type EstadoOrden =
  | "Ingresado"
  | "En reparación"
  | "Arreglado"
  | "Sin reparación"
  | "Entregado"
  | "Garantía"
  | "Finalizado";

export type EstadoPresupuesto = "Esperando respuesta" | "Aprobado" | "Pagado";

export interface OrdenServicio {
  /** Número interno correlativo, solo para el panel (ej. #0001). */
  id: string;
  /** Código aleatorio que recibe el cliente para el seguimiento (ej. K7Q4-9XM2). */
  codigo: string;
  cliente: string;
  rut: string;
  whatsapp: string;
  fechaIngreso: string;
  tipoEquipo: string;
  marcaModelo: string;
  razonIngreso: string;
  diagnostico: string;
  claveEquipo: string;
  tecnico: string;
  estado: EstadoOrden;
  presupuesto: {
    descripcion: string;
    monto: number;
    estado: EstadoPresupuesto;
  };
}

export const ORDENES_EJEMPLO: OrdenServicio[] = [
  {
    id: "#0001",
    codigo: "9HDE-PPMV",
    cliente: "Pablo Mhuss",
    rut: "18.456.789-0",
    whatsapp: "+56912345678",
    fechaIngreso: "2026-11-20",
    tipoEquipo: "Notebook",
    marcaModelo: 'Apple MacBook Air 13" M1',
    razonIngreso: "Pantalla dañada",
    diagnostico: "Pantalla quebrada.",
    claveEquipo: "Sin clave",
    tecnico: "Por asignar",
    estado: "Entregado",
    presupuesto: {
      descripcion: "Cambio de pantalla",
      monto: 310000,
      estado: "Pagado",
    },
  },
  {
    id: "#0002",
    codigo: "2N4F-SF6T",
    cliente: "Arta Ete",
    rut: "19.222.333-4",
    whatsapp: "",
    fechaIngreso: "2026-11-28",
    tipoEquipo: "PC",
    marcaModelo: "Asus VivoBook",
    razonIngreso: "Equipo no enciende",
    diagnostico: "Revisión de placa madre",
    claveEquipo: "1234",
    tecnico: "Brayan",
    estado: "En reparación",
    presupuesto: {
      descripcion: "Reparación circuito de carga",
      monto: 85000,
      estado: "Aprobado",
    },
  },
  {
    id: "#0003",
    codigo: "XWEW-EZ7D",
    cliente: "Camila Rojas",
    rut: "20.111.444-5",
    whatsapp: "+56900000003",
    fechaIngreso: "2026-12-01",
    tipoEquipo: "Celular / Smartphone",
    marcaModelo: "Samsung Galaxy A54",
    razonIngreso:
      "No carga con ningún cargador. A veces aparece el ícono de carga, pero el porcentaje no sube y el puerto se siente suelto al conectar el cable.",
    diagnostico: "Puerto de carga dañado",
    claveEquipo: "Patrón en L",
    tecnico: "Brayan",
    estado: "Ingresado",
    presupuesto: {
      descripcion: "Cambio de puerto de carga",
      monto: 45000,
      estado: "Esperando respuesta",
    },
  },
  {
    id: "#0004",
    codigo: "7KG4-438Q",
    cliente: "Diego Fuentes",
    rut: "17.555.666-7",
    whatsapp: "+56900000004",
    fechaIngreso: "2026-11-25",
    tipoEquipo: "Consola",
    marcaModelo: "PlayStation 5",
    razonIngreso: "Se apaga sola después de un rato",
    diagnostico: "Sobrecalentamiento",
    claveEquipo: "Sin clave",
    tecnico: "Brayan",
    estado: "Arreglado",
    presupuesto: {
      descripcion: "Limpieza interna y cambio de pasta térmica",
      monto: 60000,
      estado: "Aprobado",
    },
  },
  {
    id: "#0005",
    codigo: "R94Y-7VRY",
    cliente: "Javiera Soto",
    rut: "21.333.222-1",
    whatsapp: "+56900000005",
    fechaIngreso: "2026-11-27",
    tipoEquipo: "Celular / Smartphone",
    marcaModelo: "iPhone 11",
    razonIngreso: "Se mojó y no enciende",
    diagnostico: "Placa con corrosión avanzada",
    claveEquipo: "Sin clave",
    tecnico: "Brayan",
    estado: "Sin reparación",
    presupuesto: {
      descripcion: "Por definir",
      monto: 0,
      estado: "Esperando respuesta",
    },
  },
  {
    id: "#0006",
    codigo: "J9PB-KCS3",
    cliente: "Matías Pérez",
    rut: "19.888.777-6",
    whatsapp: "+56900000006",
    fechaIngreso: "2026-12-02",
    tipoEquipo: "Consola",
    marcaModelo: "Control DualSense",
    razonIngreso: "El stick izquierdo se mueve solo",
    diagnostico: "Reingreso por garantía de cambio de stick",
    claveEquipo: "Sin clave",
    tecnico: "Brayan",
    estado: "Garantía",
    presupuesto: {
      descripcion: "Cambio de stick analógico",
      monto: 25000,
      estado: "Pagado",
    },
  },
  {
    id: "#0007",
    codigo: "QEYY-HM7Y",
    cliente: "Fernanda Muñoz",
    rut: "18.999.000-2",
    whatsapp: "+56900000007",
    fechaIngreso: "2026-12-03",
    tipoEquipo: "Notebook",
    marcaModelo: "Lenovo IdeaPad 3",
    razonIngreso: "Muy lento y se calienta",
    diagnostico: "Pendiente de diagnóstico",
    claveEquipo: "Sin clave",
    tecnico: "Sin asignar",
    estado: "Ingresado",
    presupuesto: {
      descripcion: "Por definir",
      monto: 0,
      estado: "Esperando respuesta",
    },
  },
];

/**
 * Busca una orden por su código de seguimiento. Acepta mayúsculas o minúsculas,
 * espacios y guiones (por ejemplo "k7q4 9xm2" o "K7Q4-9XM2"). Nunca busca por
 * el número interno, que es fácil de adivinar.
 */
export function buscarOrden(codigo: string): OrdenServicio | undefined {
  const buscado = normalizarCodigo(codigo);
  if (!buscado) return undefined;
  return ORDENES_EJEMPLO.find((orden) => normalizarCodigo(orden.codigo) === buscado);
}
