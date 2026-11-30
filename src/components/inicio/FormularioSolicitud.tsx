const grupo = "flex flex-col gap-1.5";
const campo =
  "w-full rounded-lg border border-borde-campo bg-white px-3.5 text-base";

// Pendiente: guardar la solicitud. Mientras tanto, el botón está deshabilitado.
export default function FormularioSolicitud() {
  return (
    <section id="solicitud">
      <div className="mx-auto flex max-w-[720px] flex-col gap-5 px-5 py-16">
        <h2 className="font-titulo text-[32px] leading-tight font-bold">
          Solicita tu servicio
        </h2>
        <form className="flex flex-col gap-4 rounded-xl border border-borde bg-white p-6">
          <div className={grupo}>
            <label htmlFor="nombre" className="font-semibold">
              Nombre
            </label>
            <input
              id="nombre"
              type="text"
              autoComplete="name"
              className={`${campo} h-12`}
            />
          </div>
          <div className={grupo}>
            <label htmlFor="telefono" className="font-semibold">
              WhatsApp o teléfono
            </label>
            <input
              id="telefono"
              type="tel"
              autoComplete="tel"
              className={`${campo} h-12`}
            />
          </div>
          <div className={grupo}>
            <label htmlFor="equipo" className="font-semibold">
              Tipo de equipo
            </label>
            <select id="equipo" className={`${campo} h-12`}>
              <option>Celular</option>
              <option>Consola o control</option>
              <option>PC o notebook</option>
              <option>Otro</option>
            </select>
          </div>
          <div className={grupo}>
            <label htmlFor="falla" className="font-semibold">
              Marca, modelo y falla
            </label>
            <textarea
              id="falla"
              rows={4}
              className={`${campo} resize-y py-3`}
            />
          </div>
          <button
            type="button"
            disabled
            className="h-13 rounded-lg bg-primario font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            Enviar solicitud
          </button>
          <p className="text-sm font-semibold text-suave">
            El envío de solicitudes todavía no está disponible.
          </p>
          <p className="text-sm text-suave">
            Usaremos tus datos solo para contactarte por esta solicitud. No
            escribas claves ni contraseñas.
          </p>
        </form>
      </div>
    </section>
  );
}
