-- Solicitudes que llegan desde el formulario del inicio.
-- El público solo puede agregar solicitudes; únicamente el administrador puede verlas y cambiarlas.
create table public.solicitudes (
  id uuid primary key default gen_random_uuid(),
  creada_en timestamptz not null default now(),
  nombre text not null check (char_length(nombre) between 2 and 80),
  telefono text not null check (char_length(telefono) between 8 and 20),
  equipo text not null check (equipo in ('Celular', 'Consola o control', 'PC o notebook', 'Otro')),
  falla text not null check (char_length(falla) between 5 and 1000),
  estado text not null default 'Nueva' check (estado in ('Nueva', 'Contactada', 'Descartada'))
);

create index solicitudes_creada_en_idx on public.solicitudes (creada_en desc);

alter table public.solicitudes enable row level security;

-- Permisos por columna: al enviar no se puede elegir el id, la fecha ni el estado.
grant insert (nombre, telefono, equipo, falla) on public.solicitudes to anon, authenticated;
grant select on public.solicitudes to authenticated;
grant update (estado) on public.solicitudes to authenticated;

create policy "Cualquiera puede enviar una solicitud"
  on public.solicitudes for insert
  to anon, authenticated
  with check (estado = 'Nueva');

create policy "El administrador ve las solicitudes"
  on public.solicitudes for select
  to authenticated
  using ((select public.es_admin()));

create policy "El administrador cambia el estado"
  on public.solicitudes for update
  to authenticated
  using ((select public.es_admin()))
  with check ((select public.es_admin()));

-- Freno contra envíos masivos: como máximo 10 solicitudes por minuto en total.
create or replace function public.limitar_solicitudes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (
    select count(*) from public.solicitudes
    where creada_en > now() - interval '1 minute'
  ) >= 10 then
    raise exception 'Demasiadas solicitudes seguidas. Intenta en un momento.'
      using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke execute on function public.limitar_solicitudes() from public, anon, authenticated;

create trigger limitar_solicitudes
  before insert on public.solicitudes
  for each row execute function public.limitar_solicitudes();
