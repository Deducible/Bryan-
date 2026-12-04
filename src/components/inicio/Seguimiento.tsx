import BuscadorOrden from "@/components/seguimiento/BuscadorOrden";

// Va justo después de "Cómo funciona": quien ya dejó su equipo puede revisar
// el estado sin salir del inicio. Usa la misma franja oscura que /seguimiento.
export default function Seguimiento() {
  return (
    <section id="seguimiento" className="bg-tinta text-white">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 px-5 py-16">
        <h2 className="font-titulo text-[32px] leading-tight font-bold">
          ¿Ya dejaste tu equipo?
        </h2>
        <p className="max-w-[560px] text-lg text-claro">
          Revisa en qué va la reparación con el código de seguimiento que te enviamos
          por WhatsApp.
        </p>
        <div className="mt-2">
          <BuscadorOrden />
        </div>
      </div>
    </section>
  );
}
