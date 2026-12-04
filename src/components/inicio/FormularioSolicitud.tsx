"use client";

import { useActionState } from "react";
import { enviarSolicitud, type EstadoEnvio } from "@/app/acciones/enviarSolicitud";
import { EQUIPOS, LIMITES } from "@/lib/solicitudes";

const grupo = "flex flex-col gap-1.5";
const campo =
  "w-full rounded-lg border border-borde-campo bg-white px-3.5 text-base aria-invalid:border-red-600";
const textoError = "text-sm font-semibold text-red-700";

const inicial: EstadoEnvio = { estado: "inicial" };

export default function FormularioSolicitud() {
  const [resultado, enviar, enviando] = useActionState(enviarSolicitud, inicial);

  const errores = resultado.estado === "error" ? resultado.errores ?? {} : {};
  const valores = resultado.estado === "error" ? resultado.valores : undefined;
  // Cambia la key después de cada envío para que los campos tomen los valores devueltos.
  const claveFormulario = resultado.estado === "error" ? JSON.stringify(valores) : "vacio";

  return (
    <section id="solicitud">
      <div className="mx-auto flex max-w-[720px] flex-col gap-5 px-5 py-16">
        <h2 className="font-titulo text-[32px] leading-tight font-bold">
          Solicita tu servicio
        </h2>

        {resultado.estado === "enviada" ? (
          <div
            role="status"
            className="flex flex-col items-start gap-3 rounded-xl border border-borde bg-white p-6"
          >
            <span
              aria-hidden="true"
              className="flex size-12 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
            <p className="font-titulo text-xl font-bold">¡Recibimos tu solicitud!</p>
            <p className="text-suave">
              Te contactaremos por WhatsApp para revisar tu equipo y darte un presupuesto.
            </p>
          </div>
        ) : (
          <form
            key={claveFormulario}
            action={enviar}
            noValidate
            className="flex flex-col gap-4 rounded-xl border border-borde bg-white p-6"
          >
            <div className={grupo}>
              <label htmlFor="nombre" className="font-semibold">
                Nombre
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                autoComplete="name"
                required
                maxLength={LIMITES.nombre.max}
                defaultValue={valores?.nombre}
                aria-invalid={errores.nombre ? true : undefined}
                aria-describedby={errores.nombre ? "nombre-error" : undefined}
                className={`${campo} h-12`}
              />
              {errores.nombre && <p id="nombre-error" className={textoError}>{errores.nombre}</p>}
            </div>
            <div className={grupo}>
              <label htmlFor="telefono" className="font-semibold">
                WhatsApp o teléfono
              </label>
              <input
                id="telefono"
                name="telefono"
                type="tel"
                autoComplete="tel"
                required
                placeholder="+56 9 1234 5678"
                maxLength={LIMITES.telefono.max}
                defaultValue={valores?.telefono}
                aria-invalid={errores.telefono ? true : undefined}
                aria-describedby={errores.telefono ? "telefono-error" : undefined}
                className={`${campo} h-12`}
              />
              {errores.telefono && (
                <p id="telefono-error" className={textoError}>{errores.telefono}</p>
              )}
            </div>
            <div className={grupo}>
              <label htmlFor="equipo" className="font-semibold">
                Tipo de equipo
              </label>
              <select
                id="equipo"
                name="equipo"
                defaultValue={valores?.equipo || EQUIPOS[0]}
                aria-invalid={errores.equipo ? true : undefined}
                className={`${campo} h-12`}
              >
                {EQUIPOS.map((equipo) => (
                  <option key={equipo}>{equipo}</option>
                ))}
              </select>
              {errores.equipo && <p className={textoError}>{errores.equipo}</p>}
            </div>
            <div className={grupo}>
              <label htmlFor="falla" className="font-semibold">
                Marca, modelo y falla
              </label>
              <textarea
                id="falla"
                name="falla"
                rows={4}
                required
                maxLength={LIMITES.falla.max}
                placeholder="Ej: Samsung A54, no carga y el puerto está suelto."
                defaultValue={valores?.falla}
                aria-invalid={errores.falla ? true : undefined}
                aria-describedby={errores.falla ? "falla-error" : undefined}
                className={`${campo} resize-y py-3`}
              />
              {errores.falla && <p id="falla-error" className={textoError}>{errores.falla}</p>}
            </div>

            {/* Trampa para bots: oculta para las personas y para lectores de pantalla. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="sitio_web">No llenar este campo</label>
              <input id="sitio_web" name="sitio_web" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {resultado.estado === "error" && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {resultado.mensaje}
              </p>
            )}

            <button
              type="submit"
              disabled={enviando}
              className="h-13 rounded-lg bg-primario font-semibold text-white hover:bg-primario-oscuro disabled:cursor-wait disabled:opacity-60"
            >
              {enviando ? "Enviando…" : "Enviar solicitud"}
            </button>
            <p className="text-sm text-suave">
              Usaremos tus datos solo para contactarte por esta solicitud. No
              escribas claves ni contraseñas.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
