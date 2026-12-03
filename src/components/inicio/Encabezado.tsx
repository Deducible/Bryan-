import Link from "next/link";
import { negocio } from "@/lib/negocio";

const enlace = "inline-flex min-h-11 items-center font-medium";

// Los enlaces empiezan con "/" para que también funcionen desde otras páginas,
// como /seguimiento.
export default function Encabezado() {
  return (
    <header className="border-b border-borde bg-white">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="font-titulo text-xl font-bold">
          {negocio.nombre}
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap items-center gap-6">
          <Link href="/#servicios" className={enlace}>
            Servicios
          </Link>
          <Link href="/#proceso" className={enlace}>
            Cómo funciona
          </Link>
          <Link href="/#seguimiento" className={enlace}>
            Seguimiento
          </Link>
          <Link
            href="/#solicitud"
            className="inline-flex min-h-11 items-center rounded-lg bg-primario px-5 font-semibold text-white hover:bg-primario-oscuro"
          >
            Solicitar servicio
          </Link>
        </nav>
      </div>
    </header>
  );
}
