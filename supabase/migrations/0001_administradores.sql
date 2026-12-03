-- Cuentas que pueden entrar al panel /admin.
-- Los correos no se guardan en el repositorio: se agregan desde el SQL Editor de Supabase.
create table public.administradores (
  user_id uuid primary key references auth.users (id) on delete cascade,
  creado_en timestamptz not null default now()
);

-- Sin políticas: nadie puede leer ni modificar esta tabla desde la página.
alter table public.administradores enable row level security;

-- Indica si la cuenta con sesión iniciada es administrador.
create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.administradores
    where user_id = (select auth.uid())
  );
$$;

revoke execute on function public.es_admin() from public, anon;
grant execute on function public.es_admin() to authenticated;
