/* Lapacho: cuenta de docente opcional, sobre Supabase (paso 2 del plan de Lapacho Plus).
   Si lapacho-config.js no trae la dirección y la clave pública de Supabase (window.LAPACHO_CUENTAS), este
   archivo no hace nada y Lapacho funciona como siempre. Con las claves cargadas, suma «Mi cuenta» en
   Ajustes: entrar con un código de 6 dígitos que llega por correo (o tocando el enlace del correo, o con
   Google si se habilitó), poner un nombre para mostrar, ver si la cuenta tiene Lapacho Plus, cerrar la
   sesión y borrar la cuenta.
   La cuenta no cambia nada del uso sin cuenta ni del modo sin conexión: no sube planificaciones, cursos,
   estudiantes, notas ni archivos. Lo único que viaja al servidor es el correo, el nombre para mostrar si
   se escribe uno y el consentimiento de la política de privacidad. Plus lo marca solo el servidor.
   Guarda en este dispositivo «lapacho-cuenta» (la sesión), «lapacho-cuenta-plus» (el último estado de
   Plus, para usarlo sin conexión) y, por un rato, «lapacho-cuenta-consiente» y «lapacho-cuenta-pkce».
   Ninguna va en las copias de seguridad.
   El enlace del correo y Google usan PKCE: al pedir la entrada se guarda acá una clave al azar
   («lapacho-cuenta-pkce») y a Supabase va solo su huella. La vuelta trae un código que sirve únicamente con
   esa clave, así que nadie puede hacer entrar a otra persona en una cuenta ajena mandándole un enlace.
   Nunca se guarda una sesión que venga escrita en la dirección.
   Para otras partes de Lapacho deja window.lpCuenta: activa(), correo(), plus(), plusHasta(), abrir() y
   alCambiar(fn); además avisa con el evento «lapacho-cuenta» en document.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar. */
(function(){
  "use strict";
  const CFG = window.LAPACHO_CUENTAS || {};
  const BASE = String(CFG.url || "").trim().replace(/\/+$/, "");
  const CLAVE = String(CFG.clavePublica || "").trim();
  if (!/^https:\/\/[a-z0-9.-]+$/i.test(BASE) || !CLAVE) return;
  if (!document.getElementById("app") || typeof abrirDialogo !== "function") return;

  const VERSION_PRIVACIDAD = "2026-12-25";
  const K_SES = "lapacho-cuenta", K_PLUS = "lapacho-cuenta-plus", K_CONS = "lapacho-cuenta-consiente", K_PKCE = "lapacho-cuenta-pkce";
  const DURA_PKCE = 3600000; /* lo mismo que dura el enlace del correo */
  const $id = id => document.getElementById(id);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"})[c]);
  const aviso = t => { try { toast(t); } catch (e) {} };
  const leer = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const poner = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const volver = () => new URL("cuenta.html", location.href.split("#")[0]).href;
  const fecha = s => { const d = new Date(s); return isNaN(d) ? "" : d.toLocaleDateString("es-AR", {day: "numeric", month: "long", year: "numeric"}); };

  const OTRO_LUGAR = "Ese enlace no se pidió desde este navegador, o ya venció. Para entrar acá, pedí un código y escribí los 6 números que llegan al correo.";

  /* ---------- conexión con Supabase (sin librerías: Auth y PostgREST por fetch) ---------- */
  class ErrorCuenta extends Error { constructor(m, estado, red){ super(m); this.estado = estado || 0; this.red = !!red; } }
  async function pedir(ruta, {metodo = "GET", cuerpo, token, prefer} = {}){
    const h = {"apikey": CLAVE, "Accept": "application/json"};
    if (cuerpo !== undefined) h["Content-Type"] = "application/json";
    if (token) h["Authorization"] = "Bearer " + token;
    if (prefer) h["Prefer"] = prefer;
    let r;
    try { r = await fetch(BASE + ruta, {method: metodo, headers: h, body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo), cache: "no-store"}); }
    catch (e) { throw new ErrorCuenta("Sin conexión con el servidor de cuentas.", 0, true); }
    const txt = await r.text();
    let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
    if (!r.ok) throw new ErrorCuenta(traducir(j, r.status), r.status);
    return j;
  }
  function traducir(j, estado){
    const m = String((j && (j.error_description || j.msg || j.message || j.error)) || "").toLowerCase();
    if (estado === 429 || /rate limit|too many|security purposes/.test(m)) return "Pediste muchos códigos seguidos. Esperá un minuto y probá de nuevo.";
    if (/expired|invalid|otp/.test(m) && /token|otp|code/.test(m)) return "El código no es correcto o ya venció. Pedí uno nuevo.";
    if (/not authorized|email address not authorized/.test(m)) return "Todavía no se pueden mandar correos a esa dirección: falta configurar el envío de correos del servidor.";
    if (/invalid.*email|email.*invalid|unable to validate email/.test(m)) return "Revisá el correo: parece que está mal escrito.";
    if (/signups not allowed|signup.*disabled/.test(m)) return "Por ahora no se pueden crear cuentas nuevas.";
    if (estado === 401 || estado === 403) return "La sesión venció. Volvé a entrar.";
    return "No se pudo completar. Probá de nuevo en un rato.";
  }

  /* ---------- sesión ---------- */
  /* «v» la pone solo guardarSesion: una sesión sin esa marca no la abrió Lapacho y no se usa */
  const sesion = () => { const s = leer(K_SES); return s && s.v === 2 && s.at && s.rt ? s : null; };
  function guardarSesion(j, renueva){
    if (!j || !j.access_token || !j.refresh_token) return null;
    /* al renovar se conserva quién es; al entrar, nunca se hereda la identidad de la sesión anterior */
    const ant = (renueva && sesion()) || {};
    if (!renueva){ poner(K_PLUS, null); perfil = null; }
    const s = {v: 2, at: j.access_token, rt: j.refresh_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1000,
      id: (j.user && j.user.id) || ant.id || "", correo: (j.user && j.user.email) || ant.correo || ""};
    poner(K_SES, s);
    return s;
  }
  let refrescando = null, perfil = null;
  async function token(){
    const s = sesion();
    if (!s) return null;
    if (s.exp - Date.now() > 60000) return s.at;
    if (!refrescando) refrescando = (async () => {
      try {
        const j = await pedir("/auth/v1/token?grant_type=refresh_token", {metodo: "POST", cuerpo: {refresh_token: s.rt}});
        return guardarSesion(j, true).at;
      } catch (e) {
        if (e.red) throw e;
        /* otra ventana pudo haber renovado la sesión con el mismo token: se mira de nuevo antes de salir */
        const otra = sesion();
        if (otra && otra.rt !== s.rt && otra.exp - Date.now() > 60000) return otra.at;
        salirLocal();
        throw new ErrorCuenta("La sesión venció. Volvé a entrar.", 401);
      } finally { refrescando = null; }
    })();
    return refrescando;
  }
  function salirLocal(){ poner(K_SES, null); poner(K_PLUS, null); poner(K_PKCE, null); avisarCambio(); }

  /* ---------- PKCE: la vuelta solo sirve en el navegador que pidió entrar ---------- */
  const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  /* guarda la clave y devuelve su huella; null si el navegador no puede (sin https): queda el código de 6 dígitos */
  async function empezarPkce(){
    if (!(window.crypto && crypto.subtle && crypto.getRandomValues)) return null;
    const clave = b64url(crypto.getRandomValues(new Uint8Array(48)));
    const huella = b64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(clave))));
    poner(K_PKCE, {clave, t: Date.now()});
    return (leer(K_PKCE) || {}).clave === clave ? huella : null;
  }
  function clavePkce(){
    const p = leer(K_PKCE);
    if (!p || !p.clave) return null;
    if (!(Date.now() - p.t < DURA_PKCE)){ poner(K_PKCE, null); return null; }
    return p.clave;
  }
  async function canjear(codigo){
    const clave = clavePkce();
    if (!clave) throw new ErrorCuenta(OTRO_LUGAR);
    let j;
    try { j = await pedir("/auth/v1/token?grant_type=pkce", {metodo: "POST", cuerpo: {auth_code: codigo, code_verifier: clave}}); }
    catch (e) { throw e.red || e.estado === 429 ? e : new ErrorCuenta("El enlace no sirvió: ya venció, ya se usó o no es del último correo que pediste. Pedí un código nuevo.", e.estado); }
    if (!guardarSesion(j)) throw new ErrorCuenta("No se pudo entrar. Pedí un código nuevo.");
    poner(K_PKCE, null);
  }

  /* ---------- datos de la cuenta ---------- */
  const plusVigente = p => !!(p && p.activo && (!p.hasta || Date.parse(p.hasta) > Date.now()));
  async function cargar(){
    const t = await token(); if (!t) return null;
    let s = sesion();
    if (!s.id || !s.correo){
      const u = await pedir("/auth/v1/user", {token: t});
      s = {...s, id: u.id, correo: u.email || ""}; poner(K_SES, s);
    }
    const id = encodeURIComponent(s.id);
    const [pf, pl] = await Promise.all([
      pedir(`/rest/v1/perfiles?select=nombre,creado,acepto_privacidad&id=eq.${id}`, {token: t}),
      pedir(`/rest/v1/plus?select=activo,hasta,origen&usuario=eq.${id}`, {token: t})
    ]);
    perfil = (pf && pf[0]) || {};
    const p = (pl && pl[0]) || {activo: false};
    poner(K_PLUS, {activo: !!p.activo, hasta: p.hasta || null, origen: p.origen || null, leido: new Date().toISOString()});
    /* el consentimiento se dio con la casilla antes de pedir el código (o de ir a Google) */
    if (!perfil.acepto_privacidad){
      const c = leer(K_CONS);
      if (c && Date.now() - c < 86400000){
        await pedir("/rest/v1/rpc/aceptar_privacidad", {metodo: "POST", cuerpo: {version: VERSION_PRIVACIDAD}, token: t});
        perfil.acepto_privacidad = new Date().toISOString();
      }
    }
    if (perfil.acepto_privacidad) poner(K_CONS, null);
    avisarCambio();
    return perfil;
  }

  /* ---------- aviso a otras partes de Lapacho ---------- */
  const oyentes = [];
  function avisarCambio(){
    const info = {activa: !!sesion(), plus: plusVigente(leer(K_PLUS))};
    oyentes.forEach(f => { try { f(info); } catch (e) {} });
    try { document.dispatchEvent(new CustomEvent("lapacho-cuenta", {detail: info})); } catch (e) {}
    pintarBoton();
  }
  window.lpCuenta = {
    activa: () => !!sesion(),
    correo: () => (sesion() || {}).correo || "",
    plus: () => !!sesion() && plusVigente(leer(K_PLUS)),
    plusHasta: () => { const p = leer(K_PLUS); return plusVigente(p) ? (p.hasta || null) : null; },
    abrir: () => abrir(),
    alCambiar: f => { if (typeof f === "function") oyentes.push(f); }
  };

  /* ---------- botón en Ajustes ---------- */
  function pintarBoton(){
    const b = $id("btn-cuenta"); if (!b) return;
    const s = sesion();
    b.querySelector("small").textContent = s ? `Entraste como ${s.correo || "docente"}${window.lpCuenta.plus() ? " · Plus activo" : ""}` : "Opcional: Lapacho funciona igual sin cuenta";
  }
  const ref = $id("btn-recomendar") || $id("btn-offline") || $id("btn-respaldo");
  if (ref && !$id("btn-cuenta")){
    const m = document.createElement("button");
    m.type = "button"; m.id = "btn-cuenta"; m.className = "aj-item";
    m.innerHTML = "<b>Mi cuenta</b><small></small>";
    ref.insertAdjacentElement("beforebegin", m);
    m.addEventListener("click", () => abrir());
  }
  try { if (Array.isArray(CT_RUTAS) && !CT_RUTAS.some(r => r.id === "cuenta")) CT_RUTAS.push({id: "cuenta", t: "Mi cuenta", d: "Cuenta opcional de docente para Lapacho Plus. Lapacho funciona igual sin cuenta.", a: () => abrir(), p: [[/mi cuenta|cuenta|iniciar sesion|registrar(me)?|lapacho plus|\bplus\b|cerrar sesion/, 6]]}); } catch (e) {}
  pintarBoton();

  /* ---------- ventana «Mi cuenta» ---------- */
  let paso = "correo", correoPedido = "", esperaHasta = 0, mensaje = "", ocupado = false;
  function dialogo(){
    let d = $id("lp-cta");
    if (d) return d;
    d = document.createElement("dialog");
    d.className = "lib"; d.id = "lp-cta"; d.setAttribute("aria-labelledby", "lp-cta-t");
    d.innerHTML = `<div class="lib-in"><div class="lib-head"><h2 id="lp-cta-t">Mi cuenta</h2><button type="button" class="linkbtn" data-lpcta="cerrar">Cerrar</button></div>
      <div class="lib-in-scroll"><div id="lp-cta-cuerpo"></div><p class="lp-cta-est" id="lp-cta-est" role="status"></p></div></div>`;
    (document.getElementById("app") || document.body).appendChild(d);
    return d;
  }
  const TXT_QUE = `<p class="hint">La cuenta es opcional: Lapacho sigue funcionando igual sin cuenta y sin internet. Sirve para activar Lapacho Plus cuando esté disponible.</p>
    <p class="hint">Guarda solo tu correo, un nombre para mostrar si querés y si tenés Plus. Tus planificaciones, cursos, estudiantes y notas siguen solo en este dispositivo. <a href="privacidad.html" target="_blank" rel="noopener">Política de privacidad</a></p>`;
  function pintar(){
    dialogo();
    const c = $id("lp-cta-cuerpo"), s = sesion();
    if (s){
      const p = leer(K_PLUS), vig = plusVigente(p);
      const plusTxt = vig ? (p.hasta ? `Lapacho Plus activo hasta el ${esc(fecha(p.hasta))}.` : "Lapacho Plus activo.") : (p && p.activo ? "Tu Lapacho Plus venció." : "No tenés Lapacho Plus. Todavía no está a la venta.");
      const viejo = p && p.leido ? ` <span class="lp-cta-chico">(revisado el ${esc(fecha(p.leido))})</span>` : "";
      if (paso === "borrar"){
        c.innerHTML = `<p><b>¿Borrar tu cuenta?</b></p><p class="hint">Se borran del servidor tu correo, tu nombre para mostrar y tu estado de Plus. Si tenías Plus pago, lo perdés. Lo que guardaste en este dispositivo (planificaciones, cursos, notas) no se toca.</p>
          <div class="cur-bar"><button type="button" class="btn lp-cta-peligro" data-lpcta="borrar-si">Sí, borrar mi cuenta</button><button type="button" class="btn" data-lpcta="borrar-no">Cancelar</button></div>`;
      } else if (perfil && !perfil.acepto_privacidad){
        /* entró con el enlace del correo en otro dispositivo: falta el consentimiento en este */
        c.innerHTML = `<p>Entraste como <b>${esc(s.correo || "docente")}</b>.</p>${TXT_QUE}
          <label class="lp-cta-ok"><input type="checkbox" id="lp-cta-acepto"> Leí y acepto la <a href="privacidad.html" target="_blank" rel="noopener">política de privacidad</a>.</label>
          <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpcta="aceptar">Aceptar y seguir</button><button type="button" class="btn lp-cta-peligro" data-lpcta="borrar">No acepto: borrar la cuenta</button></div>`;
      } else {
        c.innerHTML = `<p>Entraste como <b>${esc(s.correo || "docente")}</b>.</p>
          <p>${plusTxt}${viejo}</p>
          <div class="f"><label for="lp-cta-nombre">Nombre para mostrar (opcional)</label><input id="lp-cta-nombre" type="text" maxlength="60" autocomplete="name" value="${esc((perfil && perfil.nombre) || "")}"></div>
          <div class="cur-bar"><button type="button" class="btn" data-lpcta="nombre">Guardar el nombre</button></div>
          <p class="hint">No escribas acá datos de estudiantes. El nombre se usa para saludarte y, si comprás Plus, para la factura.</p>
          <div class="cur-bar"><button type="button" class="btn" data-lpcta="salir">Cerrar la sesión</button><button type="button" class="btn lp-cta-peligro" data-lpcta="borrar">Borrar mi cuenta</button></div>`;
      }
    } else if (paso === "codigo"){
      c.innerHTML = `${TXT_QUE}<p>Te mandamos un correo a <b>${esc(correoPedido)}</b>. Escribí el código que trae, o tocá el enlace del correo en este mismo dispositivo.</p>
        <div class="f"><label for="lp-cta-cod">Código del correo</label><input id="lp-cta-cod" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10" pattern="[0-9]*"></div>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpcta="entrar">Entrar</button><button type="button" class="btn" data-lpcta="reenviar" id="lp-cta-reenv">Mandar otro código</button><button type="button" class="btn" data-lpcta="otro">Usar otro correo</button></div>
        <p class="hint">Si no llega en unos minutos, mirá en Spam o Promociones.</p>`;
    } else {
      c.innerHTML = `${TXT_QUE}
        <div class="f"><label for="lp-cta-mail">Tu correo</label><input id="lp-cta-mail" type="email" autocomplete="email" inputmode="email" value="${esc(correoPedido)}"></div>
        <label class="lp-cta-ok"><input type="checkbox" id="lp-cta-acepto"> Leí y acepto la <a href="privacidad.html" target="_blank" rel="noopener">política de privacidad</a>.</label>
        <div class="cur-bar"><button type="button" class="btn btn-primary" data-lpcta="enviar">Mandarme el código</button>${CFG.google ? '<button type="button" class="btn" data-lpcta="google">Entrar con Google</button>' : ""}</div>
        <p class="hint">No hace falta contraseña: cada vez que entres en un dispositivo nuevo te llega un código al correo.</p>`;
    }
    $id("lp-cta-est").textContent = mensaje;
    reloj();
  }
  let tic = 0;
  function reloj(){
    clearTimeout(tic);
    const b = $id("lp-cta-reenv"); if (!b) return;
    const falta = Math.ceil((esperaHasta - Date.now()) / 1000);
    b.disabled = falta > 0;
    b.textContent = falta > 0 ? `Mandar otro código (${falta} s)` : "Mandar otro código";
    if (falta > 0) tic = setTimeout(reloj, 1000);
  }
  function estado(t){ mensaje = t || ""; const x = $id("lp-cta-est"); if (x) x.textContent = mensaje; }
  async function abrir(){
    dialogo();
    if (!sesion() && paso !== "codigo") paso = "correo";
    if (sesion() && paso !== "borrar") paso = "cuenta";
    mensaje = ""; pintar();
    try { abrirDialogo("lp-cta"); } catch (e) { const d = $id("lp-cta"); if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    if (sesion()){
      if (!navigator.onLine){ estado("Sin conexión. Lapacho funciona igual; la cuenta se revisa cuando vuelva internet."); return; }
      try { await cargar(); pintar(); } catch (e) { estado(e.message); if (!sesion()){ paso = "correo"; pintar(); } }
    }
  }

  async function enviarCodigo(){
    const mail = String(($id("lp-cta-mail") || {}).value || correoPedido).trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){ estado("Escribí un correo válido."); return; }
    if (paso === "correo" && !($id("lp-cta-acepto") || {}).checked){ estado("Para crear la cuenta tenés que aceptar la política de privacidad."); return; }
    if (Date.now() < esperaHasta){ reloj(); return; }
    poner(K_CONS, Date.now());
    estado("Mandando el código…");
    const antes = leer(K_PKCE), huella = await empezarPkce();
    try {
      await pedir("/auth/v1/otp?redirect_to=" + encodeURIComponent(volver()), {metodo: "POST",
        cuerpo: {email: mail, create_user: true, ...(huella ? {code_challenge: huella, code_challenge_method: "s256"} : {})}});
    } catch (e) {
      /* si el servidor no mandó otro correo, sigue sirviendo el enlace del anterior */
      if (!e.red) poner(K_PKCE, antes);
      throw e;
    }
    correoPedido = mail; esperaHasta = Date.now() + 60000; paso = "codigo"; mensaje = "";
    pintar();
    const cod = $id("lp-cta-cod"); if (cod) cod.focus();
  }
  async function entrar(){
    const cod = String(($id("lp-cta-cod") || {}).value || "").replace(/\D/g, "");
    if (cod.length < 6){ estado("El código tiene 6 números."); return; }
    estado("Entrando…");
    const j = await pedir("/auth/v1/verify", {metodo: "POST", cuerpo: {type: "email", email: correoPedido, token: cod}});
    if (!guardarSesion(j)) throw new ErrorCuenta("No se pudo entrar. Pedí un código nuevo.");
    poner(K_PKCE, null);
    paso = "cuenta"; mensaje = "";
    await cargar();
    pintar(); aviso("Listo: entraste a tu cuenta.");
  }

  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-lpcta]"); if (!b) return;
    if (b.dataset.lpcta === "cerrar"){ try { cerrarDialogo("lp-cta"); } catch (err) { const d = $id("lp-cta"); if (d && d.close) d.close(); } return; }
    if (ocupado) return;
    ocupado = true; b.disabled = true;
    try {
      switch (b.dataset.lpcta){
        case "enviar": case "reenviar": await enviarCodigo(); break;
        case "entrar": await entrar(); break;
        case "otro": paso = "correo"; mensaje = ""; pintar(); break;
        case "google": {
          if (!($id("lp-cta-acepto") || {}).checked){ estado("Para crear la cuenta tenés que aceptar la política de privacidad."); break; }
          const huella = await empezarPkce();
          if (!huella){ estado("Este navegador no permite entrar con Google. Usá el código del correo."); break; }
          poner(K_CONS, Date.now());
          location.href = BASE + "/auth/v1/authorize?provider=google&redirect_to=" + encodeURIComponent(volver()) + "&code_challenge=" + huella + "&code_challenge_method=s256";
          break;
        }
        case "nombre": {
          const n = String(($id("lp-cta-nombre") || {}).value || "").trim().slice(0, 60);
          const t = await token(); if (!t) break;
          await pedir(`/rest/v1/perfiles?id=eq.${encodeURIComponent(sesion().id)}`, {metodo: "PATCH", cuerpo: {nombre: n || null}, token: t, prefer: "return=minimal"});
          perfil = {...(perfil || {}), nombre: n || null};
          estado(n ? "Nombre guardado." : "Nombre borrado.");
          break;
        }
        case "salir": {
          const s = sesion();
          try { if (s && navigator.onLine) await pedir("/auth/v1/logout", {metodo: "POST", token: s.at}); } catch (err) {}
          salirLocal(); paso = "correo"; mensaje = ""; perfil = null; pintar(); aviso("Cerraste la sesión. Lapacho sigue funcionando igual.");
          break;
        }
        case "aceptar": {
          if (!($id("lp-cta-acepto") || {}).checked){ estado("Tildá la casilla para aceptar la política de privacidad."); break; }
          const t = await token(); if (!t) break;
          await pedir("/rest/v1/rpc/aceptar_privacidad", {metodo: "POST", cuerpo: {version: VERSION_PRIVACIDAD}, token: t});
          perfil = {...(perfil || {}), acepto_privacidad: new Date().toISOString()}; mensaje = ""; pintar();
          break;
        }
        case "borrar": paso = "borrar"; mensaje = ""; pintar(); break;
        case "borrar-no": paso = "cuenta"; mensaje = ""; pintar(); break;
        case "borrar-si": {
          const t = await token(); if (!t) break;
          await pedir("/rest/v1/rpc/borrar_mi_cuenta", {metodo: "POST", cuerpo: {}, token: t});
          salirLocal(); paso = "correo"; mensaje = ""; perfil = null; pintar(); aviso("Tu cuenta se borró del servidor.");
          break;
        }
      }
    } catch (err) {
      estado(err && err.message ? err.message : "No se pudo completar.");
      if (!sesion() && (paso === "cuenta" || paso === "borrar")){ paso = "correo"; pintar(); }
    } finally {
      ocupado = false; if (b.isConnected) b.disabled = false; reloj();
    }
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter" || !e.target || !e.target.id) return;
    const que = {"lp-cta-mail": "enviar", "lp-cta-cod": "entrar"}[e.target.id];
    const b = que && document.querySelector(`[data-lpcta="${que}"]`);
    if (b){ e.preventDefault(); b.click(); }
  });

  /* ---------- vuelta desde el enlace del correo o desde Google ---------- */
  /* cuenta.html deja el código en sessionStorage y vuelve acá; si Supabase volvió a la página principal, se toma
     de la dirección. En los dos casos se canjea con la clave guardada en este navegador. */
  function tomarVuelta(){
    let codigo = "", error = "";
    try { codigo = sessionStorage.getItem("lapacho-cuenta-codigo") || ""; sessionStorage.removeItem("lapacho-cuenta-codigo"); } catch (e) {}
    const q = new URLSearchParams(location.search), h = new URLSearchParams(String(location.hash || "").replace(/^#/, ""));
    const enDir = /^[0-9a-f-]{36}$/i.test(q.get("code") || "") ? q.get("code") : "";
    error = q.get("error_description") || h.get("error_description") || "";
    if (enDir || error || h.has("access_token")){
      codigo = codigo || enDir;
      ["code", "error", "error_code", "error_description"].forEach(k => q.delete(k));
      const resto = q.toString(), deCuenta = h.has("access_token") || h.has("error_description");
      try { history.replaceState(null, "", location.pathname + (resto ? "?" + resto : "") + (deCuenta ? "" : location.hash)); } catch (e) {}
      /* una sesión escrita en la dirección no se usa: pudo armarla cualquiera */
      if (!codigo && !error) error = "otro lugar";
    }
    return {codigo, error};
  }
  const vuelta = tomarVuelta();
  if (vuelta.codigo){
    setTimeout(async () => {
      try {
        await canjear(vuelta.codigo);
        paso = "cuenta"; avisarCambio();
        await abrir(); if (sesion()) aviso("Listo: entraste a tu cuenta.");
      } catch (e) { await abrir(); estado(e.message); }
    }, 400);
  } else if (vuelta.error){
    aviso(vuelta.error === "otro lugar" ? OTRO_LUGAR : /expired|invalid/i.test(vuelta.error) ? "El enlace del correo ya venció o se usó. Pedí un código nuevo en Ajustes › Mi cuenta." : "No se pudo entrar a la cuenta. Probá de nuevo en Ajustes › Mi cuenta.");
  } else if (sesion() && navigator.onLine){
    /* revisa Plus en segundo plano, sin frenar la apertura */
    setTimeout(() => { cargar().catch(() => {}); }, 3000);
  }
  window.addEventListener("storage", e => { if (e.key === K_SES || e.key === K_PLUS) avisarCambio(); });

  if (!$id("lp-cta-css")){
    const s = document.createElement("style"); s.id = "lp-cta-css";
    s.textContent = `#lp-cta input[type=email],#lp-cta input[type=text]{width:100%;box-sizing:border-box}
#lp-cta-cod{font-size:1.4em;letter-spacing:.25em;max-width:12em}
.lp-cta-ok{display:flex;gap:8px;align-items:flex-start;margin:10px 0;line-height:1.4}.lp-cta-ok input{margin-top:.2em;flex:none;width:1.2em;height:1.2em}
#lp-cta a{color:inherit;text-decoration:underline}
.lp-cta-est{min-height:1.2em;color:var(--muted)}.lp-cta-chico{color:var(--muted);font-size:.9em}
.lp-cta-peligro{border-color:#b3261e;color:#b3261e}`;
    document.head.appendChild(s);
  }
})();
