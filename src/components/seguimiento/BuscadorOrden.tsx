"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Pensado para ir sobre la franja oscura (BandaSeguimiento y la sección del
// inicio), por eso el campo es blanco y el botón usa el azul claro de la marca.
export default function BuscadorOrden({ valorInicial = "" }: { valorInicial?: string }) {
  const router = useRouter();
  const idCampo = useId();
  const idError = `${idCampo}-error`;
  const [codigo, setCodigo] = useState(valorInicial);
  const [error, setError] = useState(false);

  function buscar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const limpio = codigo.trim().toUpperCase();
    if (!limpio) {
      setError(true);
      return;
    }
    setError(false);
    router.push(`/seguimiento/${encodeURIComponent(limpio)}`);
  }

  return (
    <form onSubmit={buscar} noValidate className="flex flex-col gap-2.5">
      <Label htmlFor={idCampo} className="text-base font-semibold">
        Código de seguimiento
      </Label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          id={idCampo}
          name="orden"
          type="text"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="Ej: K7Q4-9XM2"
          value={codigo}
          onChange={(evento) => setCodigo(evento.target.value)}
          aria-invalid={error || undefined}
          aria-describedby={error ? idError : undefined}
          className="h-13 border-transparent bg-white px-4 text-lg text-tinta placeholder:text-suave/70 focus-visible:ring-primario-claro/70 sm:max-w-[320px] md:text-lg"
        />
        <Button
          type="submit"
          className="h-13 bg-primario-claro px-7 text-base font-semibold text-tinta hover:bg-white focus-visible:ring-white/70"
        >
          Ver estado
        </Button>
      </div>
      {error && (
        <p id={idError} role="alert" className="font-semibold text-white">
          Escribe el código de seguimiento para ver el estado.
        </p>
      )}
    </form>
  );
}
