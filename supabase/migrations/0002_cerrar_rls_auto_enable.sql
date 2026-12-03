-- Supabase crea esta función al activar "Enable RLS on new tables automatically".
-- Solo la usa un event trigger, así que nadie debe poder llamarla desde la API.
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
