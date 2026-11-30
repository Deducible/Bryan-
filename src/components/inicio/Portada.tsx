import { negocio } from "@/lib/negocio";

const boton =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-lg px-7 font-semibold";

export default function Portada() {
  return (
    <section className="bg-tinta text-white">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-5 py-18">
        <p className="text-sm font-semibold text-primario-claro">
          Servicio técnico de electrónica en {negocio.zona}
        </p>
        <h1 className="max-w-[820px] font-titulo text-[clamp(36px,5.2vw,62px)] leading-[1.08] font-bold">
          Reparación de celulares, consolas y PC
        </h1>
        <p className="max-w-[560px] text-lg text-claro">
          Cuéntanos qué le pasa a tu equipo y te contactamos para revisarlo.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#solicitud" className={`${boton} bg-white text-tinta`}>
            Solicitar servicio
          </a>
          {/* Pendiente: enlazar a WhatsApp cuando esté confirmado el número. */}
          <a href="#contacto" className={`${boton} bg-whatsapp text-white`}>
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 0 1-13.4 7.9L3 21l1.1-4.6A9 9 0 1 1 21 12z" />
            </svg>
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
