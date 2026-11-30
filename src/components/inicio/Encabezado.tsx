import { negocio } from "@/lib/negocio";

const enlace = "inline-flex min-h-11 items-center font-medium";

export default function Encabezado() {
  return (
    <header className="border-b border-borde bg-white">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="font-titulo text-xl font-bold">{negocio.nombre}</div>
        <nav aria-label="Principal" className="flex flex-wrap items-center gap-6">
          <a href="#servicios" className={enlace}>
            Servicios
          </a>
          <a href="#proceso" className={enlace}>
            Cómo funciona
          </a>
          <a
            href="#solicitud"
            className="inline-flex min-h-11 items-center rounded-lg bg-primario px-5 font-semibold text-white hover:bg-primario-oscuro"
          >
            Solicitar servicio
          </a>
        </nav>
      </div>
    </header>
  );
}
