import { createBrowserClient } from "@supabase/ssr";
import { configSupabase } from "./config";

// Cliente para componentes que corren en el navegador.
export function crearClienteNavegador() {
  const config = configSupabase();
  return config ? createBrowserClient(config.url, config.clave) : null;
}
