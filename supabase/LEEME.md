# Servidor de cuentas de Lapacho (Supabase)

La cuenta de docente es opcional. Mientras `lapacho-config.js` no tenga la dirección y la clave pública de
Supabase, Lapacho no muestra «Mi cuenta» y funciona como siempre.

Qué hay en esta carpeta:

- `migrations/20261225000000_cuentas.sql`: las tablas `perfiles` y `plus`, las reglas de acceso (cada docente ve
  solo lo suyo, Plus lo marca solo el servidor) y las funciones `aceptar_privacidad`, `borrar_mi_cuenta`,
  `marcar_plus` y `quitar_plus`. No hay ni debe haber tablas con datos de estudiantes.

El código de la app está en `complementos/cuentas.js` y la vuelta desde el enlace del correo o desde Google, en
`cuenta.html`.

El enlace del correo sirve solo en el navegador donde se pidió (PKCE), así nadie puede mandarle a un docente un
enlace que lo haga entrar en una cuenta ajena. En Supabase no hay que activar nada para eso. Si el correo se abre en
otro teléfono o en otro navegador, hay que escribir el código de 6 números donde se pidió: por eso el mensaje del
paso 4 tiene que llevar siempre `{{ .Token }}`.

## Armarlo desde el celular

Son unos 20 minutos. Crear la cuenta de Supabase, aceptar sus términos y elegir el plan lo hacés vos.

1. **Crear la cuenta.** Entrá a supabase.com, tocá «Start your project» y registrate (con tu cuenta de GitHub es
   lo más rápido).
2. **Crear el proyecto.** «New project»: nombre `lapacho`, una contraseña de la base (guardala en tu gestor de
   contraseñas; la app no la usa), región **South America (São Paulo)** y plan **Free**. Si elegís otra región,
   cambiá «ubicado en Brasil» en `privacidad.html`.
3. **Crear las tablas.** Menú › «SQL Editor» › «New query». En GitHub abrí
   `supabase/migrations/20261225000000_cuentas.sql`, tocá «Raw», copiá todo, pegalo y tocá «Run». Tiene que
   decir «Success. No rows returned». Se corre una sola vez.
4. **Código en el correo.** Menú › «Authentication» › «Emails» (o «Email Templates»). En **Magic link** y en
   **Confirm sign up** reemplazá el texto por:

   - Asunto: `Tu código para entrar a Lapacho`
   - Mensaje:

     ```html
     <p>Tu código para entrar a Lapacho es:</p>
     <h2>{{ .Token }}</h2>
     <p>Si estás en el mismo dispositivo donde lo pediste, también podés tocar este enlace: <a href="{{ .ConfirmationURL }}">entrar a Lapacho</a>.</p>
     <p>Si no lo pediste vos, ignorá este correo.</p>
     ```

5. **Direcciones permitidas.** «Authentication» › «URL Configuration»:
   - Site URL: `https://victorqwertyvrv-crypto.github.io/Lapacho/`
   - Redirect URLs, «Add URL»: `https://victorqwertyvrv-crypto.github.io/Lapacho/cuenta.html`
6. **Copiar las claves.** «Project Settings» › «API Keys» (o «Data API»): copiá la **Project URL**
   (`https://<algo>.supabase.co`) y la **Publishable key** (empieza con `sb_publishable_`; si solo ves claves
   viejas, la «anon public»). **No copies la Secret key ni la service_role**: esa abre toda la base y nunca va en
   la app ni en GitHub.
7. **Cargarlas en Lapacho.** En `lapacho-config.js` se completa:

   ```js
   window.LAPACHO_CUENTAS = {url:"https://<algo>.supabase.co", clavePublica:"sb_publishable_...", google:false};
   ```

   No son secretas: pasale las dos a Claude para que abra el cambio. Desde la versión 304 la página solo se conecta con los
   sitios que declara, así que después de cargar la dirección hay que volver a construir
   (`node herramientas/construir_android.js fuente index.html`); si no, «Mi cuenta» no conecta y la prueba `fuente` falla.
8. **Probar.** Abrí Lapacho › Ajustes › «Mi cuenta», escribí el correo con el que creaste Supabase, tildá la
   política y tocá «Mandarme el código». Probá entrar con el código y también con el enlace, poner un nombre, cerrar la
   sesión y «Borrar mi cuenta».

## Antes de abrirlo a otros docentes

- **Envío de correos propio.** El envío que trae Supabase solo manda correos a las direcciones del equipo del
  proyecto y, como mucho, 2 por hora. Para otros docentes hace falta un servicio de correo (por ejemplo Brevo,
  gratis hasta 300 por día) cargado en «Authentication» › «SMTP Settings». Esa cuenta la abrís vos.
- **Contacto de privacidad.** `privacidad.html` hoy manda a las consultas públicas de GitHub. Para pedidos de
  acceso o borrado conviene un correo propio del Proyecto Lapacho.
- **Registro en la AAIP** y lo demás de la etapa 2 del plan.
- **Google Play.** En el formulario de seguridad de los datos de la Play Console, sumar que se recogen el correo
  y el nombre (opcional) para la cuenta, sin compartirlos.
- **Pausa del plan gratis.** Supabase pausa el proyecto gratis después de una semana sin uso. Mientras esté
  pausado, Lapacho sigue andando y solo falla «Mi cuenta». Se reactiva desde el panel.

## Entrar con Google (opcional, más adelante)

Hace falta un ID de cliente de OAuth en Google Cloud (el mismo proyecto que el de Drive sirve) y cargarlo en
«Authentication» › «Sign In / Providers» › «Google». Después, `google:true` en `lapacho-config.js`.

## Plus

El cobro todavía no está. Cuando esté, la función del servidor que reciba el aviso de pago de Mercado Pago
comprueba el pago y llama a `public.marcar_plus(usuario, hasta, 'mercadopago', número_de_operación)` con la
clave service_role. Para probar a mano, en el «SQL Editor» (el id está en «Authentication» › «Users»):

```sql
select public.marcar_plus('<id del usuario>', now() + interval '1 year', 'manual', null);
```

En la app, `window.lpCuenta.plus()` dice si la cuenta tiene Plus vigente (usa el último estado guardado cuando no
hay conexión) y `window.lpCuenta.alCambiar(fn)` avisa cuando cambia.
