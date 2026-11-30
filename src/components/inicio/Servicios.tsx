const servicios = [
  {
    titulo: "Celulares",
    texto: "Pantalla, batería, carga y otras fallas.",
    icono:
      "M9 2.5h6a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM11 18.5h2",
  },
  {
    titulo: "Consolas y controles",
    texto: "Mantención, limpieza, controles y fallas de encendido o video.",
    icono:
      "M7 7h10a5 5 0 0 1 5 5l-.5 4.5a2.2 2.2 0 0 1-3.9 1L15.5 15h-7l-2.1 2.5a2.2 2.2 0 0 1-3.9-1L2 12a5 5 0 0 1 5-5zM7 10v3M5.5 11.5h3M16 10.5h.01M18 12.5h.01",
  },
  {
    titulo: "PC y notebooks",
    texto:
      "Diagnóstico, mantención, pantalla y problemas de funcionamiento.",
    icono:
      "M4.5 4h15A1.5 1.5 0 0 1 21 5.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 14.5v-9A1.5 1.5 0 0 1 4.5 4zM8 20h8M12 16v4",
  },
  {
    titulo: "Otra electrónica",
    texto: "¿No está en la lista? Pregúntanos por tu equipo.",
    icono:
      "M7.5 6h9A1.5 1.5 0 0 1 18 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 16.5v-9A1.5 1.5 0 0 1 7.5 6zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4",
  },
];

export default function Servicios() {
  return (
    <section id="servicios">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-7 px-5 py-16">
        <h2 className="font-titulo text-[32px] leading-tight font-bold">
          ¿Qué equipo necesitas reparar?
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {servicios.map((servicio) => (
            <li
              key={servicio.titulo}
              className="flex flex-col gap-3 rounded-xl border border-borde bg-white p-6"
            >
              <svg
                aria-hidden="true"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-primario"
              >
                <path d={servicio.icono} />
              </svg>
              <h3 className="font-titulo text-xl font-bold">
                {servicio.titulo}
              </h3>
              <p className="text-suave">{servicio.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
