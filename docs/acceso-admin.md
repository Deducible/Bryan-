# Acceso al panel de administración

El panel `/admin` solo se abre con una cuenta de Google registrada como administrador.
Los clientes no tienen cuenta: envían solicitudes desde el formulario del inicio.

## Cómo funciona

1. `/admin` está protegido por `src/proxy.ts`. Sin sesión, redirige a `/acceso`.
2. En `/acceso` está el botón **Entrar con Google**.
3. Google vuelve a `/auth/callback`, que guarda la sesión y lleva a `/admin`.
4. Si la cuenta no está en la tabla `administradores`, vuelve a `/acceso` con el mensaje "Esta cuenta no tiene acceso".

## Configuración (una vez)

### 1. Supabase

1. Crear el proyecto en [supabase.com](https://supabase.com).
2. En **SQL Editor**, ejecutar `supabase/migrations/0001_administradores.sql`.
3. Copiar `.env.example` como `.env.local` y completar la URL y la clave publicable
   (**Project Settings > API Keys**).

### 2. Google

1. En [Google Cloud Console](https://console.cloud.google.com), crear un proyecto.
2. Configurar la pantalla de consentimiento (**Google Auth Platform > Branding**).
3. En **Clients**, crear un cliente OAuth de tipo **Aplicación web**:
   - Orígenes autorizados de JavaScript: `http://localhost:3000` (y luego el dominio real).
   - URI de redireccionamiento autorizado: la "Callback URL" que muestra Supabase en
     **Authentication > Sign In / Providers > Google** (`https://xxxx.supabase.co/auth/v1/callback`).
4. Copiar el Client ID y el Client Secret en Supabase, en ese mismo proveedor de Google,
   activar **Enable Sign in with Google** y guardar. En la lista de proveedores debe quedar como **Enabled**.
5. Mientras la app de Google esté en modo de prueba, solo entran los correos agregados en
   **Google Auth Platform > Público > Usuarios de prueba**. Agregar ahí a cada administrador.

### 3. Direcciones permitidas en Supabase

En **Authentication > URL Configuration**:

- Site URL: `http://localhost:3000` (cambiar por el dominio real al publicar).
- Redirect URLs: agregar `http://localhost:3000/auth/callback` y, al publicar,
  `https://dominio-real/auth/callback`.

### 4. Cerrar los registros

Antes de probar, desactivar **Authentication > Sign In / Providers > Allow new users to sign up**.
Así, una cuenta de Google que no esté creada en Supabase no puede registrarse:
no se guarda nada y la página muestra "Esta cuenta no tiene acceso".

### 5. Registrar al administrador

1. En **Authentication > Users > Add user > Create new user**, crear el usuario con el
   correo de Google del administrador y marcar **Auto Confirm User**. La contraseña no
   se usa: poner una larga y aleatoria, sin guardarla.
2. En el **SQL Editor**, ejecutar (cambiando el correo):

   ```sql
   insert into public.administradores (user_id)
   select id from auth.users where email = 'correo@gmail.com';
   ```

3. Entrar a `http://localhost:3000/admin` con esa cuenta de Google. Supabase la une
   al usuario creado porque el correo es el mismo.

No escribir correos de administradores en archivos del repositorio.

Para quitar un administrador:

```sql
delete from public.administradores
where user_id = (select id from auth.users where email = 'correo@gmail.com');
```

Para revisar qué cuentas existen: **Authentication > Users**. Solo deberían estar
las de administradores.