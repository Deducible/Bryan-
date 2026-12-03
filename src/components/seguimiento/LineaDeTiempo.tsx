import type { EstadoPaso, Paso } from "@/lib/seguimiento";

const textoOculto: Record<EstadoPaso, string> = {
  hecho: "completado",
  actual: "paso actual",
  pendiente: "pendiente",
};

const barra: Record<EstadoPaso, string> = {
  hecho: "bg-primario-claro",
  actual: "bg-white",
  pendiente: "bg-white/15",
};

const etiqueta: Record<EstadoPaso, string> = {
  hecho: "text-claro",
  actual: "font-semibold text-white",
  pendiente: "text-claro/65",
};

// Barra de progreso segmentada: horizontal desde sm, vertical en celulares.
// El mismo marcado sirve para ambas: cada paso es una barra más su etiqueta.
export default function LineaDeTiempo({ pasos }: { pasos: Paso[] }) {
  return (
    <ol className="mt-2 grid gap-1.5 sm:grid-cols-4 sm:gap-2">
      {pasos.map((paso) => (
        <li
          key={paso.titulo}
          aria-current={paso.estado === "actual" ? "step" : undefined}
          className="flex gap-3 sm:flex-col sm:gap-2.5"
        >
          <span
            aria-hidden="true"
            className={`w-1.5 shrink-0 self-stretch rounded-full sm:h-1.5 sm:w-auto ${barra[paso.estado]}`}
          />
          <span className={`py-1.5 text-sm sm:py-0 ${etiqueta[paso.estado]}`}>
            {paso.titulo}
            <span className="sr-only"> ({textoOculto[paso.estado]})</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
