import Encabezado from "@/components/inicio/Encabezado";
import FormularioSolicitud from "@/components/inicio/FormularioSolicitud";
import PiePagina from "@/components/inicio/PiePagina";
import Portada from "@/components/inicio/Portada";
import Proceso from "@/components/inicio/Proceso";
import Servicios from "@/components/inicio/Servicios";

export default function Inicio() {
  return (
    <>
      <Encabezado />
      <main>
        <Portada />
        <Servicios />
        <Proceso />
        <FormularioSolicitud />
      </main>
      <PiePagina />
    </>
  );
}
