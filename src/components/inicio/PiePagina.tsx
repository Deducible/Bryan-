import { negocio } from "@/lib/negocio";

export default function PiePagina() {
  return (
    <footer id="contacto" className="bg-tinta text-claro">
      <div className="mx-auto grid max-w-[1120px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6 px-5 py-10">
        <p className="font-titulo text-lg font-bold text-white">
          {negocio.nombre}
        </p>
        <p>WhatsApp: {negocio.whatsapp}</p>
        <p>Atención en: {negocio.zona}</p>
        <p>Horario: {negocio.horario}</p>
      </div>
    </footer>
  );
}
