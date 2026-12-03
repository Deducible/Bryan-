import type { Metadata } from "next";
import { Suspense } from "react";
import FormularioAcceso from "@/components/acceso/FormularioAcceso";
import { negocio } from "@/lib/negocio";

export const metadata: Metadata = {
  title: `Acceso | ${negocio.nombre}`,
  robots: { index: false, follow: false },
};

export default function Acceso() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-fondo px-5 py-12 text-tinta">
      <div className="flex w-full max-w-[400px] flex-col gap-6 rounded-xl border border-borde bg-white p-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-primario">{negocio.nombre}</p>
          <h1 className="font-titulo text-[28px] leading-tight font-bold">
            Panel de administración
          </h1>
          <p className="text-suave">
            Entra con la cuenta de Google autorizada para ver las solicitudes.
          </p>
        </div>
        <Suspense>
          <FormularioAcceso />
        </Suspense>
      </div>
    </main>
  );
}
