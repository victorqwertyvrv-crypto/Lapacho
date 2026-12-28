/* Configuración de Google Drive para Lapacho.
   Pegá entre las comillas el ID de cliente de OAuth (termina en .apps.googleusercontent.com).
   La clave de API y el número de proyecto son opcionales: sirven para elegir la carpeta de la cátedra con el selector de Google.
   Estos datos no son secretos: identifican a la aplicación, no a una persona. */
window.LAPACHO_GD = {clientId:"", apiKey:"", appId:""};

/* Cuenta opcional de docente (Supabase, ver supabase/LEEME.md).
   url: la «Project URL» (https://<algo>.supabase.co). clavePublica: la «Publishable key» (o la «anon public»).
   google: true solo si habilitaste «Entrar con Google» en Supabase.
   Vacío: Lapacho no muestra «Mi cuenta» y funciona como siempre.
   Si cambiás la url hay que volver a construir la página, porque solo se conecta con los sitios que declara.
   Estos datos tampoco son secretos. NUNCA pegues acá la «Secret key» ni la «service_role»: esa clave abre toda la base. */
window.LAPACHO_CUENTAS = {url:"", clavePublica:"", google:false};
