import { enlaceWhatsApp } from "@/lib/negocio";

export default function DondeEncontrarNumero() {
  return (
    <section
      aria-labelledby="titulo-numero"
      className="mx-auto flex max-w-[1120px] flex-col gap-3 px-5 py-12"
    >
      <h2 id="titulo-numero" className="font-titulo text-2xl font-bold">
        ¿Dónde encuentro el código?
      </h2>
      <p className="max-w-[640px] text-suave">
        Está en el mensaje de WhatsApp que te enviamos al recibir tu equipo y en
        tu comprobante de ingreso. Tiene 8 letras y números, por ejemplo K7Q4-9XM2.
      </p>
      <p>
        <a
          href={enlaceWhatsApp("Hola, no encuentro el código de mi orden.")}
          className="font-semibold text-primario underline underline-offset-4 hover:text-primario-oscuro"
        >
          ¿No lo encuentras? Escríbenos por WhatsApp
        </a>
      </p>
    </section>
  );
}
