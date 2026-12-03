import type { ReactNode } from "react";

// Franja oscura superior de las páginas de seguimiento. Usa el mismo ancho
// que la página de inicio (1120px) para aprovechar la pantalla a los lados.
export default function BandaSeguimiento({ children }: { children: ReactNode }) {
  return (
    <section className="bg-tinta text-white">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-5 px-5 py-10">
        {children}
      </div>
    </section>
  );
}
