import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { configSupabase } from "./config";

// Cliente para rutas y acciones del servidor. Crear uno nuevo en cada petición.
export async function crearClienteServidor() {
  const config = configSupabase();
  if (!config) return null;

  const almacen = await cookies();
  return createServerClient(config.url, config.clave, {
    cookies: {
      getAll: () => almacen.getAll(),
      setAll(cookiesNuevas) {
        cookiesNuevas.forEach(({ name, value, options }) =>
          almacen.set(name, value, options),
        );
      },
    },
  });
}
