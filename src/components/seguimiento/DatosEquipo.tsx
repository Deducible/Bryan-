import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatearFecha, type Seguimiento } from "@/lib/seguimiento";

const celda = "flex min-w-0 flex-col gap-1 px-(--card-spacing) py-5";
const termino = "text-sm text-muted-foreground";

export default function DatosEquipo({ seguimiento }: { seguimiento: Seguimiento }) {
  const datosCortos = [
    ["Tipo de equipo", seguimiento.tipoEquipo],
    ["Marca y modelo", seguimiento.marcaModelo],
    ["Fecha de ingreso", formatearFecha(seguimiento.fechaIngreso)],
  ];

  return (
    <Card className="gap-0 py-0 text-base [--card-spacing:--spacing(6)]">
      <CardHeader className="border-b pt-(--card-spacing)">
        <CardTitle className="font-titulo text-xl font-bold">
          <h2>Tu equipo</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        {/* La fecha (última columna) toma el ancho que necesita para no
            partirse en dos líneas; tipo y modelo se reparten el resto. */}
        <dl className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          {datosCortos.map(([nombre, valor], indice) => (
            <div
              key={nombre}
              className={cn(celda, indice > 0 && "border-t sm:border-t-0 sm:border-l")}
            >
              <dt className={termino}>{nombre}</dt>
              <dd
                className={cn(
                  "font-medium wrap-break-word",
                  indice === 2 && "sm:whitespace-nowrap",
                )}
              >
                {valor}
              </dd>
            </div>
          ))}

          {/* La falla la escribe el cliente y no tiene límite de largo:
              va en su propia fila, a todo el ancho, respetando sus saltos de línea. */}
          <div className={cn(celda, "border-t sm:col-span-3")}>
            <dt className={termino}>Falla reportada</dt>
            <dd className="max-w-[70ch] leading-relaxed font-medium whitespace-pre-line wrap-break-word">
              {seguimiento.falla}
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
