"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, LogOut } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { crearClienteNavegador } from "@/lib/supabase/navegador";

// "Ver página" abre el sitio público en otra pestaña para no perder el panel.
// "Cerrar sesión" termina la sesión y vuelve a la pantalla de acceso.
export default function BotonesCuenta() {
  const router = useRouter();
  const [correo, setCorreo] = useState<string | null>(null);
  const [saliendo, setSaliendo] = useState(false);

  useEffect(() => {
    crearClienteNavegador()
      ?.auth.getUser()
      .then(({ data }) => setCorreo(data.user?.email ?? null));
  }, []);

  async function cerrarSesion() {
    setSaliendo(true);
    await crearClienteNavegador()?.auth.signOut();
    router.replace("/acceso");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <a
        href="/"
        target="_blank"
        rel="noopener"
        className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-2")}
      >
        <ExternalLink className="w-4 h-4" />
        Ver página
      </a>
      <Button
        variant="outline"
        size="sm"
        className="gap-2 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
        onClick={cerrarSesion}
        disabled={saliendo}
        title={correo ? `Sesión iniciada como ${correo}` : undefined}
      >
        <LogOut className="w-4 h-4" />
        {saliendo ? "Cerrando…" : "Cerrar sesión"}
      </Button>
    </div>
  );
}
