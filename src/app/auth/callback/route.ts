import { NextResponse, type NextRequest } from "next/server";
import { crearClienteServidor } from "@/lib/supabase/servidor";

// Google devuelve al usuario aquí después de iniciar sesión.
export async function GET(request: NextRequest) {
  const codigo = request.nextUrl.searchParams.get("code");
  const supabase = await crearClienteServidor();

  if (!supabase) {
    return NextResponse.redirect(new URL("/acceso?error=configuracion", request.url));
  }

  if (codigo) {
    const { error } = await supabase.auth.exchangeCodeForSession(codigo);
    if (!error) return NextResponse.redirect(new URL("/admin", request.url));
  }

  // Con los registros cerrados, Supabase rechaza las cuentas que no existen.
  const parametros = request.nextUrl.searchParams;
  const registroCerrado =
    parametros.get("error_code") === "signup_disabled" ||
    /signups? not allowed/i.test(parametros.get("error_description") ?? "");
  const motivo = registroCerrado ? "sin-acceso" : "google";

  return NextResponse.redirect(new URL(`/acceso?error=${motivo}`, request.url));
}
