import Encabezado from "@/components/inicio/Encabezado";
import FormularioSolicitud from "@/components/inicio/FormularioSolicitud";
import PiePagina from "@/components/inicio/PiePagina";
import Portada from "@/components/inicio/Portada";
import Proceso from "@/components/inicio/Proceso";
import Seguimiento from "@/components/inicio/Seguimiento";
import Servicios from "@/components/inicio/Servicios";

export default function Inicio() {
  return (
    <>
      <Encabezado />
      <main className="tema-marca flex-1">
        <Portada />
        <Servicios />
        <Proceso />
        <Seguimiento />
        <FormularioSolicitud />
      </main>
      <PiePagina />
    </>
  );
}
