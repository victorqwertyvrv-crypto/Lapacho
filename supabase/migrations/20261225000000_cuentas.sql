-- Lapacho: cuentas de docentes y estado de Lapacho Plus.
--
-- Qué guarda: el correo (lo guarda Supabase en auth.users para iniciar sesión), un nombre para mostrar
-- opcional, la fecha de alta, cuándo se aceptó la política de privacidad y si la cuenta tiene Plus.
-- Qué NO guarda: nada de estudiantes, cursos, notas, asistencia, planificaciones ni archivos. Eso sigue
-- en el dispositivo del docente o en su propio Google Drive. No sumar tablas con datos de estudiantes.
--
-- Reglas de acceso (Row Level Security):
-- - Cada docente ve solo su perfil y su estado de Plus, y solo puede cambiar su nombre para mostrar.
-- - Plus lo marca únicamente el servidor (clave service_role, nunca en la web) con public.marcar_plus.
-- - Quien no inició sesión (anon) no ve ni escribe nada.
--
-- Se corre una sola vez, completo, en el editor SQL de Supabase (ver supabase/LEEME.md).

-- ---------- tablas ----------

create table public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text check (nombre is null or char_length(nombre) between 1 and 60),
  creado timestamptz not null default now(),
  acepto_privacidad timestamptz,
  version_privacidad text check (version_privacidad is null or char_length(version_privacidad) <= 20)
);
comment on table public.perfiles is 'Un renglón por docente con cuenta. Sin datos de estudiantes.';

create table public.plus (
  usuario uuid primary key references auth.users (id) on delete cascade,
  activo boolean not null default false,
  hasta timestamptz,
  origen text check (origen in ('mercadopago', 'google_play', 'escuela', 'manual')),
  operacion text check (operacion is null or char_length(operacion) <= 100),
  actualizado timestamptz not null default now()
);
comment on table public.plus is 'Estado de Lapacho Plus. Solo lo escribe el servidor con public.marcar_plus. operacion es el número que devuelve Mercado Pago o Google, nunca datos de la tarjeta.';
comment on column public.plus.hasta is 'Hasta cuándo dura Plus. Vacío con activo = true: sin vencimiento (por ejemplo, una prueba manual).';

-- ---------- reglas de acceso ----------

alter table public.perfiles enable row level security;
alter table public.plus enable row level security;

-- Nadie que entre por la web puede insertar, borrar ni cambiar más que lo que se habilita abajo.
revoke all on table public.perfiles from anon, authenticated;
revoke all on table public.plus from anon, authenticated;
grant select on table public.perfiles to authenticated;
grant update (nombre) on table public.perfiles to authenticated;
grant select on table public.plus to authenticated;

create policy "perfil propio: ver" on public.perfiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "perfil propio: cambiar el nombre" on public.perfiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "plus propio: ver" on public.plus
  for select to authenticated using ((select auth.uid()) = usuario);
-- Sin políticas de insert, update ni delete en plus: desde la web no se puede tocar.

-- ---------- perfil al crear la cuenta ----------

create function public.crear_perfil()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.perfiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;
revoke execute on function public.crear_perfil() from public, anon, authenticated;

create trigger al_crear_cuenta
  after insert on auth.users
  for each row execute function public.crear_perfil();

-- ---------- funciones que llama la app ----------

-- Deja registrado el consentimiento (Ley 25.326, art. 5) con la versión de la política que se aceptó.
create function public.aceptar_privacidad(version text)
returns void
language sql
security definer set search_path = ''
as $$
  update public.perfiles
     set acepto_privacidad = now(), version_privacidad = left(version, 20)
   where id = (select auth.uid());
$$;
revoke execute on function public.aceptar_privacidad(text) from public, anon;
grant execute on function public.aceptar_privacidad(text) to authenticated;

-- «Borrar mi cuenta»: borra la cuenta y, en cascada, el perfil y el estado de Plus.
create function public.borrar_mi_cuenta()
returns void
language plpgsql
security definer set search_path = ''
as $$
begin
  if (select auth.uid()) is null then
    raise exception 'Hace falta iniciar sesión para borrar la cuenta';
  end if;
  delete from auth.users where id = (select auth.uid());
end;
$$;
revoke execute on function public.borrar_mi_cuenta() from public, anon;
grant execute on function public.borrar_mi_cuenta() to authenticated;

-- ---------- lugar del cobro (etapa 3, todavía sin usar) ----------

-- La llamará la función del servidor que reciba el aviso de pago de Mercado Pago (o de Google Play),
-- después de comprobar el pago con la API del medio de pago. Solo puede llamarla la clave service_role.
-- Ejemplo para una prueba a mano en el editor SQL:
--   select public.marcar_plus('<id del usuario>', now() + interval '1 year', 'manual', null);
create function public.marcar_plus(p_usuario uuid, p_hasta timestamptz, p_origen text, p_operacion text)
returns void
language sql
security definer set search_path = ''
as $$
  insert into public.plus (usuario, activo, hasta, origen, operacion, actualizado)
  values (p_usuario, true, p_hasta, p_origen, p_operacion, now())
  on conflict (usuario) do update
     set activo = true, hasta = excluded.hasta, origen = excluded.origen,
         operacion = excluded.operacion, actualizado = now();
$$;
revoke execute on function public.marcar_plus(uuid, timestamptz, text, text) from public, anon, authenticated;
grant execute on function public.marcar_plus(uuid, timestamptz, text, text) to service_role;

-- Para una baja, un reintegro o un contracargo.
create function public.quitar_plus(p_usuario uuid)
returns void
language sql
security definer set search_path = ''
as $$
  update public.plus set activo = false, actualizado = now() where usuario = p_usuario;
$$;
revoke execute on function public.quitar_plus(uuid) from public, anon, authenticated;
grant execute on function public.quitar_plus(uuid) to service_role;
