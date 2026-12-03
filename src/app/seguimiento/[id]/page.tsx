import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Encabezado from "@/components/inicio/Encabezado";
import PiePagina from "@/components/inicio/PiePagina";
import BandaSeguimiento from "@/components/seguimiento/BandaSeguimiento";
import BuscadorOrden from "@/components/seguimiento/BuscadorOrden";
import ContactoTecnico from "@/components/seguimiento/ContactoTecnico";
import DatosEquipo from "@/components/seguimiento/DatosEquipo";
import DondeEncontrarNumero from "@/components/seguimiento/DondeEncontrarNumero";
import LineaDeTiempo from "@/components/seguimiento/LineaDeTiempo";
import { negocio } from "@/lib/negocio";
import { obtenerSeguimiento } from "@/lib/seguimiento";

// Cada orden es privada: no debe aparecer en buscadores.
export const metadata: Metadata = {
  title: `Estado de tu orden | ${negocio.nombre}`,
  robots: { index: false, follow: false },
};

const titular = "font-titulo text-[clamp(32px,4.6vw,48px)] leading-[1.1] font-bold";

// Con cacheComponents, el número de orden de la URL solo se conoce al momento
// de la visita, así que se lee dentro de <Suspense> y el resto se prerenderiza.
export default function PaginaOrden({ params }: PageProps<"/seguimiento/[id]">) {
  return (
    <>
      <Encabezado />
      <main className="tema-marca flex-1">
        <Suspense fallback={<CargandoOrden />}>
          <ContenidoOrden params={params} />
        </Suspense>
      </main>
      <PiePagina />
    </>
  );
}

async function ContenidoOrden({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const codigo = decodificar(id);
  const seguimiento = obtenerSeguimiento(codigo);

  if (!seguimiento) return <OrdenNoEncontrada codigo={codigo} />;

  return (
    <>
      <BandaSeguimiento>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <p className="text-primario-claro">
            Orden <span className="font-semibold">{seguimiento.id}</span>
          </p>
          <Link
            href="/seguimiento"
            className="text-sm font-semibold text-claro underline underline-offset-4 hover:text-white"
          >
            Buscar otra orden
          </Link>
        </div>
        <h1 className={titular}>{seguimiento.titular}</h1>
        <p className="max-w-[640px] text-lg text-claro">{seguimiento.detalle}</p>
        <LineaDeTiempo pasos={seguimiento.pasos} />
      </BandaSeguimiento>

      {/* Dos columnas desde lg: datos del equipo y contacto con el técnico. */}
      <div className="mx-auto grid w-full max-w-[1120px] items-start gap-6 px-5 py-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <DatosEquipo seguimiento={seguimiento} />
        <ContactoTecnico id={seguimiento.id} />
      </div>
    </>
  );
}

function OrdenNoEncontrada({ codigo }: { codigo: string }) {
  return (
    <>
      <BandaSeguimiento>
        <h1 className={titular}>
          No encontramos la orden{" "}
          {/* inline-block evita que el código se corte en el guion */}
          <span className="inline-block break-all">{codigo}</span>
        </h1>
        <p className="max-w-[560px] text-lg text-claro">
          Revisa que el número esté bien escrito e inténtalo de nuevo.
        </p>
        <div className="mt-2">
          <BuscadorOrden valorInicial={codigo} />
        </div>
      </BandaSeguimiento>
      <DondeEncontrarNumero />
    </>
  );
}

function CargandoOrden() {
  return (
    <BandaSeguimiento>
      <p role="status" className="text-lg text-claro">
        Buscando tu orden…
      </p>
    </BandaSeguimiento>
  );
}

function decodificar(valor: string) {
  let texto = valor;
  try {
    texto = decodeURIComponent(valor);
  } catch {
    // Si el valor ya venía decodificado o está mal formado, se usa tal cual.
  }
  return texto.slice(0, 40);
}
