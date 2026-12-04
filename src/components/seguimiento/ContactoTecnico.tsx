import { cn } from "@/lib/utils";
import IconoWhatsApp from "@/components/IconoWhatsApp";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { enlaceWhatsApp, negocio } from "@/lib/negocio";

// El técnico es el dueño del negocio, así que el contacto es el WhatsApp del negocio.
export default function ContactoTecnico({ id }: { id: string }) {
  return (
    <Card className="gap-0 py-0 text-base [--card-spacing:--spacing(6)]">
      <CardHeader className="border-b pt-(--card-spacing)">
        <CardTitle className="font-titulo text-xl font-bold">
          <h2>Contacto con el técnico</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5 py-(--card-spacing)">
        <p className="text-muted-foreground">
          Si tienes dudas sobre tu equipo o deseas contactarte con el técnico,
          escríbele por WhatsApp. El mensaje ya incluye tu código de seguimiento.
        </p>

        <p className="text-sm">
          <span className="text-muted-foreground">Horario de atención: </span>
          <span className="font-medium">{negocio.horario}</span>
        </p>

        <a
          href={enlaceWhatsApp(`Hola, tengo una duda sobre mi orden ${id}.`)}
          className={cn(
            buttonVariants(),
            "h-12 w-full gap-2.5 bg-whatsapp px-6 text-base font-semibold text-white hover:bg-whatsapp/90",
          )}
        >
          <IconoWhatsApp />
          Escribir al técnico
        </a>
      </CardContent>
    </Card>
  );
}
