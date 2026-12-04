"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Inbox, MessageCircle, RefreshCw, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { crearClienteNavegador } from "@/lib/supabase/navegador";
import type { EstadoSolicitud, Solicitud } from "@/lib/solicitudes";

const ESTILO_ESTADO: Record<EstadoSolicitud, string> = {
  Nueva: "bg-blue-100 text-blue-800 border-blue-200",
  Contactada: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Descartada: "bg-muted text-muted-foreground",
};

const formatoFecha = new Intl.DateTimeFormat("es-CL", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

// Solicitudes que llegan desde el formulario del inicio. Solo el administrador
// puede leerlas (lo controla Supabase con RLS).
export default function SolicitudesWeb() {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [verDescartadas, setVerDescartadas] = useState(false);

  const cargar = useCallback(async () => {
    const supabase = crearClienteNavegador();
    if (!supabase) return;
    setCargando(true);
    const { data, error } = await supabase
      .from("solicitudes")
      .select("*")
      .order("creada_en", { ascending: false })
      .limit(100);
    setCargando(false);
    if (error) {
      setError("No se pudieron cargar las solicitudes.");
      return;
    }
    setError(null);
    setSolicitudes(data as Solicitud[]);
  }, []);

  useEffect(() => {
    // Carga inicial al abrir el panel.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargar();
  }, [cargar]);

  async function cambiarEstado(id: string, estado: EstadoSolicitud) {
    const supabase = crearClienteNavegador();
    if (!supabase) return;
    const anteriores = solicitudes;
    setSolicitudes((lista) => lista.map((s) => (s.id === id ? { ...s, estado } : s)));
    const { error } = await supabase.from("solicitudes").update({ estado }).eq("id", id);
    if (error) {
      setSolicitudes(anteriores);
      setError("No se pudo actualizar la solicitud.");
    }
  }

  function escribir(solicitud: Solicitud) {
    const numero = solicitud.telefono.replace(/\D/g, "");
    const mensaje = encodeURIComponent(
      `Hola ${solicitud.nombre}, te escribimos del Servicio Técnico por tu solicitud sobre tu ${solicitud.equipo.toLowerCase()}.`,
    );
    window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank", "noopener");
  }

  const nuevas = solicitudes.filter((s) => s.estado === "Nueva").length;
  const visibles = solicitudes.filter((s) => verDescartadas || s.estado !== "Descartada");

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3">
        <div>
          <CardTitle className="flex items-center gap-2">
            Solicitudes desde la página
            {nuevas > 0 && (
              <Badge className="bg-primary text-primary-foreground">
                {nuevas} {nuevas === 1 ? "nueva" : "nuevas"}
              </Badge>
            )}
          </CardTitle>
          <CardDescription>
            Lo que envían los clientes con el formulario del inicio.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setVerDescartadas((v) => !v)}
            className="text-muted-foreground"
          >
            {verDescartadas ? "Ocultar descartadas" : "Ver descartadas"}
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={cargar} disabled={cargando}>
            <RefreshCw className={`w-4 h-4 ${cargando ? "animate-spin" : ""}`} />
            Actualizar
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {error && (
          <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
            {error}
          </p>
        )}

        {!cargando && !error && visibles.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-8 text-center text-muted-foreground">
            <Inbox className="w-6 h-6" />
            <p className="text-sm">Todavía no hay solicitudes.</p>
          </div>
        )}

        {visibles.map((s) => (
          <div
            key={s.id}
            className={`flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-start sm:justify-between ${
              s.estado === "Descartada" ? "opacity-60" : ""
            }`}
          >
            <div className="flex min-w-0 flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{s.nombre}</span>
                <Badge variant="outline" className={ESTILO_ESTADO[s.estado]}>
                  {s.estado}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {formatoFecha.format(new Date(s.creada_en))}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                {s.equipo} · {s.telefono}
              </div>
              <p className="text-sm whitespace-pre-line wrap-break-word">{s.falla}</p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              <Button
                size="sm"
                className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                onClick={() => escribir(s)}
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </Button>
              {s.estado !== "Contactada" && (
                <Button size="sm" variant="outline" className="gap-2" onClick={() => cambiarEstado(s.id, "Contactada")}>
                  <Check className="w-4 h-4" /> Contactada
                </Button>
              )}
              {s.estado !== "Descartada" ? (
                <Button
                  size="sm"
                  variant="ghost"
                  className="gap-2 text-muted-foreground hover:text-rose-700"
                  onClick={() => cambiarEstado(s.id, "Descartada")}
                >
                  <X className="w-4 h-4" /> Descartar
                </Button>
              ) : (
                <Button size="sm" variant="ghost" onClick={() => cambiarEstado(s.id, "Nueva")}>
                  Recuperar
                </Button>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
