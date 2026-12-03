import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { configSupabase } from "@/lib/supabase/config";

// Protege /admin: solo entra una cuenta registrada como administrador en Supabase.
export async function proxy(request: NextRequest) {
  const config = configSupabase();
  if (!config) return redirigirAcceso(request, "configuracion");

  let respuesta = NextResponse.next({ request });
  const supabase = createServerClient(config.url, config.clave, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesNuevas, cabeceras) {
        cookiesNuevas.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        respuesta = NextResponse.next({ request });
        cookiesNuevas.forEach(({ name, value, options }) =>
          respuesta.cookies.set(name, value, options),
        );
        Object.entries(cabeceras).forEach(([clave, valor]) =>
          respuesta.headers.set(clave, valor),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return redirigirAcceso(request, null, respuesta);

  const { data: esAdmin } = await supabase.rpc("es_admin");
  if (esAdmin !== true) return redirigirAcceso(request, "sin-acceso", respuesta);

  return respuesta;
}

function redirigirAcceso(
  request: NextRequest,
  error: string | null,
  respuesta?: NextResponse,
) {
  const url = new URL("/acceso", request.url);
  if (error) url.searchParams.set("error", error);

  const redireccion = NextResponse.redirect(url);
  // Mantiene las cookies de sesión que Supabase haya renovado.
  respuesta?.cookies.getAll().forEach((cookie) => redireccion.cookies.set(cookie));
  return redireccion;
}

export const config = {
  matcher: ["/admin/:path*"],
};
