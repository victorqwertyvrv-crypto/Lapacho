/* ============================================================
   Versiones 306 y 307: datos cifrados en el dispositivo
   ------------------------------------------------------------
   Corre antes que los datos fijos, el programa y los complementos, que leen lo guardado apenas cargan. Sin la marca
   «lapacho-cifrado-v1» no hace nada. Con la marca, frena el resto de la página, pide la contraseña, abre los datos y recién
   entonces deja seguir: el programa los lee y los escribe como siempre, con localStorage, y acá se cifran al guardarse, en el
   mismo momento (por eso una librería y no crypto.subtle, que contesta después y podía perder lo último al cerrar).
   Claves: una al azar cifra los datos; esa clave se guarda dos veces, cerrada con la contraseña y con el código de
   recuperación (PBKDF2-SHA-256). Cambiar la contraseña no vuelve a cifrar los datos. Nada de esto sale del dispositivo.
   Lo cifrado se reconoce por su comienzo, «LPC1:», así que una mezcla de partes cifradas y sin cifrar (si se cortó a la mitad)
   se lee bien y se termina de pasar al abrir. La marca va primero al activar y se saca al final al desactivar.
   Las fotos y «Mi carpeta digital» (versión 307) van con AES-256-GCM del navegador, que es mucho más rápido con archivos grandes
   y acá se puede esperar: una foto se da por guardada recién cuando terminó. De cada una queda a la vista solo su identificador.
   ============================================================ */
(function(){
"use strict";
const MARCA = "lapacho-cifrado-v1", VER = "planificador-version-datos", PRE = "LPC1:", ITER = 600000, DOC = document;
/* Todo lo que va en la copia de seguridad, menos lo que es solo aspecto, y los títulos de la actividad reciente. Una clave nueva con datos va acá y en CLAVES_RESPALDO */
const CLAVES = ["planificador-hojas-v1", "planificador-clases-v2", "planificador-biblioteca-v1", "planificador-encabezado-v1", "planificador-preferencias-v1", "planificador-banco-v1", "planificador-seguimiento-v1", "planificador-ppi-v1", "planificador-cursos-v1", "planificador-preguntas-v1", "planificador-salidas-v1", "planificador-actas-v1", "planificador-legajo-v1", "planificador-junta-v1",
  "planificador-entregas-v1", "planificador-egresados-v1", "lapacho-votos-v1", "lapacho-estados-v1", "lapacho-ia-niveles-v1", "lapacho-sinvoz-v1", "lapacho-cierre-v1", "lapacho-actividad-v1"];
const LEGIBLES = ["planificador-formato-v1", "planificador-estilo-v1", "planificador-novedades-visto"];
const va = new Set(CLAVES), P = Storage.prototype, get0 = P.getItem, set0 = P.setItem, rem0 = P.removeItem;
const G = k => { try { return get0.call(localStorage, k); } catch (e) { return null; } }, S = (k, v) => set0.call(localStorage, k, v), R = k => rem0.call(localStorage, k);
const de64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const a64 = u => { let s = ""; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(0, u.subarray(i, i + 32768)); return btoa(s); };
const U = t => new TextEncoder().encode(t), azar = n => crypto.getRandomValues(new Uint8Array(n));
let clave = null, marca = null, cerrado = false; const cache = new Map(), rotas = [];

const cerrar = (k, aad, datos) => { const n = azar(24), c = LPN.cifra(k, n, U(aad)).encrypt(datos), o = new Uint8Array(24 + c.length); o.set(n); o.set(c, 24); return a64(o); };
const abrir = (k, aad, t) => { const u = de64(t); return LPN.cifra(k, u.subarray(0, 24), U(aad)).decrypt(u.subarray(24)); };
const esCif = v => typeof v === "string" && v.startsWith(PRE);
/* que: para qué es. Va dentro de la comprobación, así una parte no se puede poner en el lugar de otra */
const cif = (que, v) => PRE + cerrar(clave, `${marca.id}|${que}`, U(v));
const des = (que, v) => new TextDecoder().decode(abrir(clave, `${marca.id}|${que}`, v.slice(PRE.length)));
const cifSeguro = (que, v) => { const c = cif(que, v); if (des(que, c) !== v) throw new Error("lo cifrado no coincide con lo original"); return c; };

/* ---------- Contraseña y código de recuperación ---------- */
async function derivar(sec, o){
  const b = await crypto.subtle.importKey("raw", U(sec), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2", hash:"SHA-256", salt:de64(o.sal), iterations:o.iter}, b, 256));
}
/* La misma ñ o tilde puede llegar escrita de dos formas según el teclado, y algunos agregan un espacio al final */
const igualar = p => String(p).normalize("NFC").trim();
const LETRAS = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"; /* sin I, L, O ni U, que se confunden al copiarlas a mano */
const igualarCod = c => String(c).toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1").replace(/[^0-9A-Z]/g, "");
const codigoNuevo = () => [...azar(25)].map(x => LETRAS[x & 31]).join("").replace(/.{5}(?=.)/g, "$&-");
async function guardarClave(sec, k, id, que, iter){ const o = {sal:a64(azar(16)), iter:Math.max(ITER, iter || 0)}; o.k = cerrar(await derivar(sec, o), `${id}|clave|${que}`, k); return o; }
async function sacarClave(sec, m, que){
  const o = m[que]; if (!o || !(o.iter >= 100000 && o.iter <= 10000000)) throw new Error("formato");
  return abrir(await derivar(sec, o), `${m.id}|clave|${que}`, o.k);
}
const leerMarca = t => { try { const m = JSON.parse(t); return m && m.v === 1 && m.id && m.pass && m.cod ? m : null; } catch (e) { return null; } };
const ponerMarca = m => S(MARCA, JSON.stringify(m));
const largoMin = 10;
const exigir = p => { if (igualar(p).length < largoMin) throw new Error(`Usá ${largoMin} letras o más.`); };
/* Arma la clave, cerrada con la contraseña y con un código nuevo. No guarda nada: eso lo hace poner(), cuando el docente ya anotó el código */
async function preparar(pass, iter){
  if (G(MARCA)) throw new Error("ya está protegido");
  exigir(pass);
  const k = azar(32), id = a64(azar(9)), cod = codigoNuevo(), m = {v:1, id, estado:"activando", pass:await guardarClave(igualar(pass), k, id, "pass", iter), cod:await guardarClave(igualarCod(cod), k, id, "cod")};
  for (const x of [await sacarClave(igualar(pass), m, "pass"), await sacarClave(igualarCod(cod), m, "cod")]) if (a64(x) !== a64(k)) throw new Error("la clave no se pudo comprobar");
  return {cod, m};
}
/* Se cifra al volver a abrir, con la contraseña puesta. Quien llama recarga */
function poner(m){ if (G(MARCA)) throw new Error("ya está protegido"); ponerMarca(m); }
async function activar(pass, iter){ const x = await preparar(pass, iter); poner(x.m); return x.cod; }
const probar = (sec, con) => sacarClave(con === "cod" ? igualarCod(sec) : igualar(sec), leerMarca(G(MARCA)), con || "pass").then(() => true, () => false);
/* Un código de recuperación nuevo. El anterior sirve hasta que se llama a guardar(), cuando el docente ya anotó este */
async function otroCodigo(pass){
  const m = leerMarca(G(MARCA)), k = await sacarClave(igualar(pass), m, "pass"), cod = codigoNuevo(), c = await guardarClave(igualarCod(cod), k, m.id, "cod");
  await sacarClave(igualarCod(cod), {...m, cod:c}, "cod");
  return {cod, guardar:async () => { const h = leerMarca(G(MARCA)); if (!sigue() || !h) throw new Error("la protección cambió en otra ventana"); marca = {...h, cod:c}; ponerMarca(marca); await marcaBase(marca).catch(() => {}); }};
}
const desactivar = () => { const m = leerMarca(G(MARCA)); if (!m || !clave) throw new Error("no está protegido"); ponerMarca({...m, estado:"desactivando"}); };
/* con = "pass" o "cod": con qué se comprueba que es el docente */
async function cambiar(sec, con, nueva, iter){
  exigir(nueva);
  const m = leerMarca(G(MARCA)), k = await sacarClave(con === "cod" ? igualarCod(sec) : igualar(sec), m, con), n = {...m, pass:await guardarClave(igualar(nueva), k, m.id, "pass", iter)};
  await sacarClave(igualar(nueva), n, "pass"); ponerMarca(n); marca = n; await marcaBase(n).catch(() => {}); return k;
}

/* ---------- Bases internas: los datos, las versiones por día, las de antes de recuperar y la copia interna ---------- */
const BASES = [["lapacho-datos", "datos"], ["lapacho-datos", "historial"], ["lapacho-seguridad", "espejo"], ["lapacho-seguridad", "previas"], ["planificador-seguridad", "previas"]];
function base(nombre){
  return new Promise((ok, mal) => {
    let nueva = false; const r = indexedDB.open(nombre); /* sin número: la que haya, sin crearla */
    r.onupgradeneeded = () => { nueva = true; r.transaction.abort(); };
    r.onsuccess = () => ok(r.result); r.onerror = e => { if (nueva){ if (e.preventDefault) e.preventDefault(); ok(null); } else mal(r.error); }; r.onblocked = () => mal(new Error("la base está ocupada"));
  });
}
const tx = (db, st, modo, fn) => new Promise((ok, mal) => { let q; const t = db.transaction(st, modo); try { q = fn(t.objectStore(st)); } catch (e) { mal(e); return; } t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => mal(t.error || new Error("no se pudo escribir")); });
/* El número de formato de algo cifrado es mil más que el suyo: los Lapacho anteriores ven uno que no conocen y no lo tocan */
const esqCif = o => { const n = o.cif && o.datosEsq ? o.datosEsq : +o.esquema || 2; return {esquema:1000 + n, datosEsq:n}; };
const CAMPO = x => x.datos !== undefined ? "datos" : x.o !== undefined ? "o" : "";
function cerrarFila(x){
  const c = x && typeof x === "object" && CAMPO(x); if (!clave || !c) return x;
  const o = {...x, ...esqCif(x), campo:c, cif:cifSeguro("fila", JSON.stringify(x[c]))}; delete o[c]; return o;
}
function abrirFila(x){
  if (!x || !x.cif || !clave) return x;
  let t; try { t = JSON.parse(des("fila", x.cif)); } catch (e) { return x; } /* dañada: queda como está y no traba a las demás */
  const o = {...x, esquema:x.datosEsq, [x.campo]:t}; delete o.cif; delete o.campo; delete o.datosEsq; return o;
}
const filaDatos = (k, x, a) => !va.has(k) || !x || typeof x.v !== "string" || esCif(x.v) === a ? null : {...x, v:a ? cifSeguro(k, x.v) : des(k, x.v)};
async function pasarBases(a){
  for (const [n, st] of BASES){
    const db = await base(n); if (!db) continue;
    try {
      if (!db.objectStoreNames.contains(st)) continue;
      const enLinea = db.transaction(st).objectStore(st).keyPath != null;
      for (const k of await tx(db, st, "readonly", s => s.getAllKeys())) await tx(db, st, "readwrite", s => { /* de a una: si se corta, cada una quedó entera */
        const q = s.get(k); q.onsuccess = () => { const x = q.result; let y;
          try { y = st === "datos" ? filaDatos(k, x, a) : a ? (x && !x.cif && CAMPO(x) ? cerrarFila(x) : null) : (x && x.cif ? abrirFila(x) : null); }
          catch (e) { if (a) s.transaction.abort(); else s.delete(k); return; } /* al abrir, una parte ilegible de «datos» se saca: vale la del navegador */
          if (y && y !== x) enLinea ? s.put(y) : s.put(y, k); };
      });
    } finally { db.close(); }
  }
}
/* ---------- Fotos y «Mi carpeta digital» ---------- */
let kFotos = null, avance = () => {};
function claveFotos(){ /* sale de la clave de los datos, pero es otra: cada una se usa para un solo tipo de cifrado */
  return kFotos || (kFotos = crypto.subtle.importKey("raw", clave, "HKDF", false, ["deriveKey"]).then(b => crypto.subtle.deriveKey({name:"HKDF", hash:"SHA-256", salt:U(marca.id), info:U("lapacho|fotos")}, b, {name:"AES-GCM", length:256}, false, ["encrypt", "decrypt"])));
}
const modoFoto = (id, iv) => ({name:"AES-GCM", iv, additionalData:U(`${marca.id}|foto|${id}`)});
async function abrirFoto(x){ return !x || !x.cif || !clave ? x : JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt(modoFoto(x.id, x.iv), await claveFotos(), x.cif))); }
async function cerrarFoto(x){
  if (!clave || !x || x.cif) return x;
  const t = JSON.stringify(x), iv = azar(12), o = {id:x.id, iv, cif:new Uint8Array(await crypto.subtle.encrypt(modoFoto(x.id, iv), await claveFotos(), U(t)))};
  if (JSON.stringify(await abrirFoto(o)) !== t) throw new Error("la foto cifrada no coincide con la original");
  return o;
}
/* De a una: si se corta, cada foto quedó entera, de una forma o de la otra, y al volver a abrir sigue */
async function pasarFotos(a, vale){
  const db = await base("planificador-fotos"); if (!db) return;
  try {
    if (!db.objectStoreNames.contains("fotos")) return;
    const K = await tx(db, "fotos", "readonly", s => s.getAllKeys()), huella = x => x.cif ? x.iv.join() : JSON.stringify(x);
    for (let i = 0; i < K.length; i++){
      const x = await tx(db, "fotos", "readonly", s => s.get(K[i])); if (!x || !!x.cif === a) continue;
      avance(i + 1, K.length);
      let y; try { y = a ? await cerrarFoto(x) : await abrirFoto(x); } catch (e) { if (a) throw e; rotas.push("una foto"); continue; } /* dañada: no se borra */
      if (vale && !vale()) return;
      const h = huella(x);
      await tx(db, "fotos", "readwrite", s => { const q = s.get(K[i]); q.onsuccess = () => { if (q.result && huella(q.result) === h) s.put(y); }; }); /* si otra ventana la cambió o la borró, no se pisa */
    }
  } finally { db.close(); }
}
/* La marca va también en la base interna: si el navegador borra lo suyo y queda la base, sin ella no se podría abrir nunca más */
async function marcaBase(m){
  const db = await base("lapacho-datos"); if (!db) return;
  try { await tx(db, "meta", "readwrite", s => m ? s.put(m, "cifrado") : s.delete("cifrado")); } finally { db.close(); }
}
async function marcaDeBase(){ const db = await base("lapacho-datos"); if (!db) return null; try { return await tx(db, "meta", "readonly", s => s.get("cifrado")) || null; } finally { db.close(); } }

/* ---------- Pasar todo de una forma a la otra ---------- */
function formato(a){
  let m = null; try { m = JSON.parse(G(VER) || "null"); } catch (e) { m = null; }
  const n = m && m.cif ? m.datos : +(m && m.esquema) || 2; m = {...(m || {}), esquema:a ? 1000 + n : n}; delete m.datos; delete m.cif;
  S(VER, JSON.stringify(a ? {...m, datos:n, cif:1} : m));
}
async function cifrarTodo(){
  formato(true); await marcaBase({...marca, estado:"activo"});
  for (const k of CLAVES){ const v = G(k); if (v == null || esCif(v)) continue; S(k, cifSeguro(k, v)); if (des(k, G(k)) !== v){ S(k, v); throw new Error("no se pudo comprobar " + k); } }
  await pasarBases(true); await pasarFotos(true);
  marca = {...marca, estado:"activo", fotos:1}; ponerMarca(marca);
}
async function descifrarTodo(){
  for (const k of CLAVES){ const v = G(k); if (!esCif(v)) continue; let t; try { t = des(k, v); } catch (e) { apartar(k, v); continue; } S(k, t); }
  await pasarBases(false); await pasarFotos(false); await marcaBase(null);
  formato(false); R(MARCA); clave = marca = kFotos = null;
}
/* Algo que no se puede leer: no se borra, queda aparte con otro nombre */
function apartar(k, v){ rotas.push(k); try { S("lapacho-danado-" + k, v); } catch (e) { /* sin lugar */ } R(k); }
async function rescatar(k, v){
  let t = null;
  try { const db = await base("lapacho-datos"); if (db) try { const x = await tx(db, "datos", "readonly", s => s.get(k)); if (x && typeof x.v === "string") t = esCif(x.v) ? des(k, x.v) : x.v; } finally { db.close(); } } catch (e) { t = null; }
  if (t == null) return apartar(k, v);
  S(k, cif(k, t));
}
async function leerTodo(){ for (const c of CLAVES){ const v = G(c); if (esCif(v)) try { cache.set(c, {c:v, t:des(c, v)}); } catch (e) { await rescatar(c, v); } } }
const unoSolo = fn => navigator.locks ? navigator.locks.request("lapacho-cifrado", fn) : fn(); /* dos ventanas a la vez: pasa una y la otra espera */
async function entrar(k){
  clave = k;
  await unoSolo(async () => {
    const m = leerMarca(G(MARCA)); if (!m){ clave = marca = null; return; } /* la otra ventana lo desactivó */
    marca = m;
    if (m.estado === "desactivando") return descifrarTodo();
    const suelto = CLAVES.some(c => { const v = G(c); return v != null && !esCif(v); });
    if (m.estado === "activando" || suelto || !m.fotos) try { await cifrarTodo(); } catch (e) {
      if (m.estado !== "activando"){ API.falla = String(e && e.message || e); return leerTodo(); } /* ya estaba protegido: se entra igual y la próxima vez se reintenta */
      /* no entró o falló: todo vuelve a como estaba */
      await descifrarTodo(); API.aviso = "No se pudieron proteger los datos: falta espacio en este navegador. Quedó todo como estaba."; API.falla = String(e && e.message || e); return;
    }
    else marcaBase(m).catch(() => {});
    await leerTodo();
  });
  if (clave) interceptar();
  if (rotas.length) API.aviso = "Una parte de tus datos está dañada y no se pudo abrir. Recuperala desde «Copia de seguridad».";
}

/* ---------- Mientras Lapacho está abierto ---------- */
/* Mientras se está sacando la contraseña tampoco: lo que se cifrara ahora quedaría con una clave que va a dejar de existir */
const sigue = () => { const t = G(MARCA); return clave ? !!t && t.includes(marca.id) && !t.includes('"estado":"desactivando"') : !t; };
function interceptar(){
  const mia = (st, k) => { try { return st === localStorage && va.has(k); } catch (e) { return false; } };
  P.getItem = function(k){
    k = String(k); const v = get0.call(this, k); if (!mia(this, k)) return v;
    if (cerrado) return null;
    if (!esCif(v)) return v;
    const x = cache.get(k); if (x && x.c === v) return x.t;
    try { const t = des(k, v); cache.set(k, {c:v, t}); return t; } catch (e) { return null; } /* la cambió otra ventana */
  };
  P.setItem = function(k, v){
    k = String(k); if (!mia(this, k)) return set0.call(this, k, v);
    if (cerrado || !sigue()) return; /* otra ventana sacó la protección: lo cifrado con esta clave no se podría abrir */
    v = String(v); const x = cache.get(k); if (x && x.t === v && G(k) === x.c) return;
    const c = cif(k, v); set0.call(this, k, c); cache.set(k, {c, t:v});
  };
  P.removeItem = function(k){ k = String(k); if (mia(this, k)){ if (cerrado || !sigue()) return; cache.delete(k); } return rem0.call(this, k); };
}
const API = window.LPCIF = {
  MARCA, CLAVES, LEGIBLES, aviso:"", falla:"", rotas, largoMin, preparar, poner, probar, otroCodigo, abrirFoto, cerrarFoto, activar, desactivar, cambiar, abrirFila, cerrarFila, marcaDeBase, leerMarca, ponerMarca, igualar,
  fuente:(DOC.currentScript && DOC.currentScript.textContent) || "",
  get activa(){ return !!clave; }, get cerrada(){ return cerrado; },
  /* ¿esta ventana puede escribir copias internas? No, si otra activó o sacó la protección, ni en una práctica abierta sin contraseña */
  puede:() => !cerrado && sigue(),
  /* con Lapacho abierto: cifra las fotos que otra versión dejó sin cifrar, sin cruzarse con una ventana que activa o saca la contraseña */
  cifrarSueltas:() => unoSolo(() => API.puede() ? pasarFotos(true, API.puede) : null),
  /* lo que va a la base interna es el mismo texto cifrado que está en el navegador */
  guardar:(k, v) => { if (!clave || !va.has(k)) return v; const x = cache.get(k); return x && x.t === v ? x.c : cif(k, v); },
  leer:(k, v) => { if (!clave || !esCif(v)) return v; const x = cache.get(k); return x && x.c === v ? x.t : des(k, v); }, esCif,
  /* se parte de la marca guardada: otra ventana pudo cambiar la contraseña */
  tema:t => { if (marca && marca.tema !== t && sigue()){ const m = leerMarca(G(MARCA)); if (m){ marca = {...m, tema:t}; ponerMarca(marca); } } }
};
const crudo = G(MARCA), PRACTICA = /^#\/(practica|palabras)\//; if (!crudo) return;

/* ---------- La pantalla de la contraseña ---------- */
marca = leerMarca(crudo);
/* lo que sigue de la página queda como texto hasta que se abran los datos */
DOC.write('<plaintext id="lp-resto" hidden>');
async function seguir(){
  const resto = DOC.getElementById("lp-resto");
  if (DOC.readyState === "loading") await new Promise(r => DOC.addEventListener("DOMContentLoaded", r, {once:true}));
  const H = new DOMParser().parseFromString(resto.textContent, "text/html"); resto.remove();
  const C = DOC.getElementById("lp-cif"), A = DOC.getElementById("app"); if (C) C.remove(); if (A) A.removeAttribute("inert");
  for (const n of [...H.head.childNodes, ...H.body.childNodes]){
    if (n.nodeName !== "SCRIPT"){ DOC.body.append(DOC.importNode(n, true)); continue; }
    const s = DOC.createElement("script"); [...n.attributes].forEach(a => s.setAttribute(a.name, a.value)); s.textContent = n.textContent; s.async = false;
    if (!s.src) DOC.body.append(s); else await new Promise(r => { s.onload = s.onerror = r; DOC.body.append(s); }); /* de a uno: el orden importa */
  }
  window.dispatchEvent(new Event("load")); /* el de la página ya pasó y algunos complementos lo esperan */
  if (cerrado){
    DOC.body.insertAdjacentHTML("beforeend", '<div id="lp-cif-b" role="region" aria-label="Datos protegidos"><span>Tus datos están protegidos. Lo que hagas acá no se guarda.</span> <button type="button" class="btn btn-sm">Poner la contraseña</button></div>');
    DOC.querySelector("#lp-cif-b button").addEventListener("click", () => { history.replaceState(null, "", location.pathname + location.search); location.reload(); });
    /* otro enlace, como las preguntas de un colega, sí usa los datos: pide la contraseña */
    addEventListener("hashchange", () => { if (location.hash.length > 2 && !PRACTICA.test(location.hash)) location.reload(); });
  }
}
/* Una práctica por QR no usa los datos del docente: se abre sin contraseña, y nada de lo protegido se lee ni se escribe */
if (PRACTICA.test(location.hash)){ cerrado = true; interceptar(); seguir(); return; }

const html = DOC.documentElement; if (marca && marca.tema === "claro") html.setAttribute("data-theme", "light"); else if (marca && marca.tema === "oscuro") html.setAttribute("data-theme", "dark");
const app = DOC.getElementById("app"); if (app) app.setAttribute("inert", "");
const campo = (id, et, ac, ayuda) => `<label for="${id}">${et}</label><input id="${id}" type="password" autocomplete="${ac}" autocapitalize="none" spellcheck="false" required${ayuda ? ` aria-describedby="${id}-a"` : ""}>${ayuda ? `<small id="${id}-a">${ayuda}</small>` : ""}`;
const nada = () => marca && marca.estado === "activando" && !CLAVES.some(k => esCif(G(k)));
const caja = DOC.createElement("main"); caja.id = "lp-cif"; DOC.body.insertBefore(caja, DOC.getElementById("lp-resto"));
const q = s => caja.querySelector(s), err = t => { q("#lpc-e").textContent = t; };
const sacarBase = n => new Promise((ok, mal) => { const r = indexedDB.deleteDatabase(n); r.onsuccess = () => ok(); r.onerror = () => mal(r.error); r.onblocked = () => mal(new Error("ocupada")); });
async function empezarDeNuevo(){
  for (const n of new Set([...BASES.map(x => x[0]), "planificador-fotos"])) await sacarBase(n);
  /* todo lo de Lapacho, también la sesión de la cuenta; la marca, al final: si algo falla antes, se puede volver a intentar */
  for (const k of Object.keys(localStorage)) if (/^(planificador|lapacho)-/.test(k) && k !== MARCA) R(k);
  try { sessionStorage.clear(); } catch (e) { /* no disponible */ }
  R(MARCA);
}
function pintar(modo){
  if (modo === "sin"){
    caja.innerHTML = `<form class="lpc" novalidate><h1 tabindex="-1">Sin la contraseña ni el código</h1>
      <p>Nadie puede abrir estos datos, tampoco quienes hacen Lapacho. Antes de seguir, buscá el papel donde anotaste el código.</p>
      <p>Si tenés una copia de seguridad, podés borrar lo de este dispositivo, empezar de nuevo y traer la copia. La que guardaste al proteger tus datos se abre con la contraseña que elegiste ese día.</p>
      <label for="lpc-b">Para borrar todo, escribí BORRAR</label><input id="lpc-b" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" required>
      <p id="lpc-e" role="alert"></p>
      <button type="submit" class="btn">Borrar todo y empezar de nuevo</button><button type="button" class="linkbtn" data-lpc="pass">Volver a la contraseña</button></form>`;
    return q("h1").focus();
  }
  const cod = modo === "cod", est = marca && marca.estado;
  caja.innerHTML = `<form class="lpc" novalidate><h1 tabindex="-1">${cod ? "Entrar con el código de recuperación" : est === "activando" ? "Escribí la contraseña que elegiste" : "Ingresá tu contraseña"}</h1>
    <p>${cod ? "Es el que anotaste cuando protegiste tus datos. Después elegís una contraseña nueva." : est === "activando" ? "Con ella se terminan de proteger tus datos en este dispositivo." : est === "desactivando" ? "Con ella se termina de sacar la protección de tus datos." : "Tus datos están protegidos en este dispositivo."}</p>
    ${cod ? `<label for="lpc-c">Código de recuperación</label><input id="lpc-c" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" required aria-describedby="lpc-c-a"><small id="lpc-c-a">25 letras y números. Los guiones y las mayúsculas no cuentan.</small>
      ${campo("lpc-n", "Contraseña nueva", "new-password", `${largoMin} letras o más. Una frase corta es fácil de recordar.`)}${campo("lpc-n2", "Repetí la contraseña nueva", "new-password")}` : campo("lpc-p", "Contraseña", "current-password")}
    <label class="lpc-v"><input type="checkbox" id="lpc-v"> Ver lo que escribo</label>
    <p id="lpc-e" role="alert"></p>
    <button type="submit" class="btn btn-primary">${cod ? "Cambiar la contraseña y entrar" : "Abrir Lapacho"}</button>
    <button type="button" class="linkbtn" data-lpc="${cod ? "pass" : "cod"}">${cod ? "Volver a la contraseña" : "Olvidé la contraseña"}</button>
    ${cod ? `<button type="button" class="linkbtn" data-lpc="sin">No tengo ninguno de los dos</button>` : ""}
    ${nada() ? `<button type="button" class="linkbtn" data-lpc="no">No proteger mis datos</button>` : ""}</form>`;
  q(cod ? "#lpc-c" : "#lpc-p").focus();
}
caja.addEventListener("change", e => { if (e.target.id === "lpc-v") caja.querySelectorAll("input[autocomplete$=password]").forEach(i => { i.type = e.target.checked ? "text" : "password"; }); });
caja.addEventListener("click", e => {
  const b = e.target.closest("[data-lpc]"); if (!b) return;
  if (b.dataset.lpc !== "no") return pintar(b.dataset.lpc);
  if (nada()){ R(MARCA); location.reload(); }
});
let ocupado = false;
caja.addEventListener("submit", async e => {
  e.preventDefault(); if (ocupado) return;
  const bo = q("#lpc-b");
  if (bo){
    if (bo.value.trim().toUpperCase() !== "BORRAR"){ err("No se borró nada. Para seguir, escribí BORRAR."); bo.focus(); return; }
    ocupado = true;
    try { await empezarDeNuevo(); location.reload(); } catch (x) { ocupado = false; err("No se pudo borrar todo. Cerrá las otras ventanas de Lapacho y probá de nuevo."); }
    return;
  }
  const cod = q("#lpc-c"), bt = q("[type=submit]"), txt = bt.textContent, falta = [...caja.querySelectorAll("input[required]")].find(i => !i.value.trim());
  const mal = (t, c) => { err(t); ocupado = false; bt.textContent = txt; bt.removeAttribute("aria-disabled"); if (c){ c.setAttribute("aria-invalid", "true"); c.focus(); c.select(); } };
  err(""); caja.querySelectorAll("[aria-invalid]").forEach(i => i.removeAttribute("aria-invalid"));
  if (falta) return mal(falta.id === "lpc-c" ? "Escribí el código." : "Escribí la contraseña.", falta);
  if (cod){ if (igualar(q("#lpc-n").value).length < largoMin) return mal(`Usá ${largoMin} letras o más.`, q("#lpc-n")); if (igualar(q("#lpc-n").value) !== igualar(q("#lpc-n2").value)) return mal("Las dos contraseñas no coinciden.", q("#lpc-n2")); }
  ocupado = true; bt.setAttribute("aria-disabled", "true"); bt.textContent = "Abriendo…";
  let k;
  try { k = cod ? await cambiar(cod.value, "cod", q("#lpc-n").value) : await sacarClave(igualar(q("#lpc-p").value), marca, "pass"); }
  catch (x) { return crypto.subtle ? mal(cod ? "Ese código no es. Revisá que estén las 25 letras y números." : "Esa contraseña no es. Fijate en las mayúsculas.", cod || q("#lpc-p")) : mal("Este navegador no puede abrir los datos protegidos. Entrá a Lapacho con https."); }
  if (cod) API.aviso = "Listo, cambiaste la contraseña. El código de recuperación sigue siendo el mismo.";
  const saca = marca.estado === "desactivando"; avance = (i, n) => { bt.textContent = `${saca ? "Abriendo" : "Protegiendo"} tus fotos: ${i} de ${n}`; };
  try { await entrar(k); } catch (x) { clave = kFotos = null; return mal("No se pudieron abrir los datos. Están guardados, no se cambió nada. Cerrá las otras ventanas de Lapacho y probá de nuevo."); }
  await seguir();
});
(async () => {
  if (!marca) try { marca = leerMarca(JSON.stringify(await marcaDeBase())); if (marca) ponerMarca(marca); } catch (e) { marca = null; }
  if (marca) return pintar("pass");
  caja.innerHTML = '<div class="lpc"><h1>No se pueden abrir tus datos</h1><p>Se dañó la parte que guarda cómo abrirlos. No borres nada de este navegador: recuperá tu última copia de seguridad en otro navegador o dispositivo.</p></div>';
})();
})();
