import type { Metadata } from "next";
import Encabezado from "@/components/inicio/Encabezado";
import PiePagina from "@/components/inicio/PiePagina";
import BandaSeguimiento from "@/components/seguimiento/BandaSeguimiento";
import BuscadorOrden from "@/components/seguimiento/BuscadorOrden";
import DondeEncontrarNumero from "@/components/seguimiento/DondeEncontrarNumero";
import { negocio } from "@/lib/negocio";

export const metadata: Metadata = {
  title: `Seguimiento de reparación | ${negocio.nombre}`,
  description: "Revisa en qué va la reparación de tu equipo con tu código de seguimiento.",
};

export default function PaginaSeguimiento() {
  return (
    <>
      <Encabezado />
      <main className="tema-marca flex-1">
        <BandaSeguimiento>
          <h1 className="font-titulo text-[clamp(32px,4.6vw,48px)] leading-[1.1] font-bold">
            Revisa el estado de tu reparación
          </h1>
          <p className="max-w-[560px] text-lg text-claro">
            Escribe el código de seguimiento que te enviamos por WhatsApp cuando
            dejaste tu equipo.
          </p>
          <div className="mt-2">
            <BuscadorOrden />
          </div>
        </BandaSeguimiento>

        <DondeEncontrarNumero />
      </main>
      <PiePagina />
    </>
  );
}
