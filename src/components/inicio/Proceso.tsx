const pasos = [
  { titulo: "Envías tu solicitud", texto: "Indicas el equipo y la falla." },
  {
    titulo: "Revisamos y cotizamos",
    texto: "Conoces el presupuesto antes de reparar.",
  },
  {
    titulo: "Reparamos y te avisamos",
    texto: "Coordinamos la entrega de tu equipo.",
  },
];

export default function Proceso() {
  return (
    <section id="proceso" className="border-y border-borde bg-white">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-7 px-5 py-14">
        <h2 className="font-titulo text-[32px] leading-tight font-bold">
          Cómo funciona
        </h2>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-7">
          {pasos.map((paso, indice) => (
            <li key={paso.titulo} className="flex flex-col gap-2">
              <span
                aria-hidden="true"
                className="font-titulo text-[40px] font-bold text-primario"
              >
                {indice + 1}
              </span>
              <h3 className="text-lg font-semibold">{paso.titulo}</h3>
              <p className="text-suave">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
