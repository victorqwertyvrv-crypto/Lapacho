/* Lapacho: normativa aparte (desde la versión 148).
   Las fechas, fuentes y listas que cambian seguido (cierre del año, calendario, capacitaciones con puntaje,
   normas de puntaje y licencias) se pueden actualizar en normativa.json sin volver a publicar la app.
   Este archivo no depende de la página fuente: lo suma herramientas/aligerar.js al publicar.
   Cómo funciona:
   - Al abrir, aplica la última copia guardada en el navegador (sirve sin conexión).
   - Después pide normativa.json a la red; si cambió, la guarda y la aplica.
   - Solo toca las listas y fechas de LISTAS y FECHAS de abajo. Una entrada con el mismo «id» (o el mismo título,
     en el cierre del año) reemplaza a la que trae la app; una nueva se agrega al final. «quitar» saca entradas.
   - Rechaza enlaces que no empiecen con https:// y cualquier texto con código. Si algo falla, la app sigue igual. */
(function(){
  "use strict";
  const CLAVE = "lp-normativa-v1";
  /* nombre en normativa.json → [constante de la app, campo que identifica cada entrada] */
  const LISTAS = {
    cierre: ["CI_FIJAS", "t"],
    capacitaciones: ["CAPAC", "id"],
    normas_puntaje: ["NORMAS_PUNTAJE", "id"],
    licencias: ["LICENCIAS", "id"]
  };
  /* fuentes: clave → [título, enlace] */
  const FUENTES = {fuentes_cierre: "CI_FUENTES", fuentes_calendario: "CP_F"};
  /* fechas de revisión que la app muestra */
  const FECHAS = {revision_normas: "NORMA_REVISION", capacitaciones_act: "CAPAC_ACT"};

  /* Las constantes de la app se leen por nombre, sin eval, con una lista fija */
  const OBTENER = {
    CI_FIJAS: () => typeof CI_FIJAS !== "undefined" ? CI_FIJAS : null,
    CAPAC: () => typeof CAPAC !== "undefined" ? CAPAC : null,
    NORMAS_PUNTAJE: () => typeof NORMAS_PUNTAJE !== "undefined" ? NORMAS_PUNTAJE : null,
    LICENCIAS: () => typeof LICENCIAS !== "undefined" ? LICENCIAS : null,
    CI_FUENTES: () => typeof CI_FUENTES !== "undefined" ? CI_FUENTES : null,
    CP_F: () => typeof CP_F !== "undefined" ? CP_F : null
  };
  const PONER_FECHA = {
    NORMA_REVISION: v => { if (typeof NORMA_REVISION !== "undefined") NORMA_REVISION = v; },
    CAPAC_ACT: v => { if (typeof CAPAC_ACT !== "undefined") CAPAC_ACT = v; }
  };

  const fecha = v => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const enlaceOk = v => typeof v === "string" && /^https:\/\/[^\s<>"']+$/.test(v);
  /* Ningún texto puede traer etiquetas ni enlaces que no sean https */
  function limpio(x, prof){
    if ((prof = (prof || 0) + 1) > 6) return false;
    if (x === null || typeof x === "number" || typeof x === "boolean") return true;
    if (typeof x === "string") return x.length < 4000 && !/[<>]|\b(javascript|vbscript|data):/i.test(x);
    if (Array.isArray(x)) return x.length < 200 && x.every(v => limpio(v, prof));
    if (typeof x === "object") return Object.keys(x).length < 60 && Object.keys(x).every(k => /^[A-Za-z_][\w]*$/.test(k) && limpio(x[k], prof));
    return false;
  }

  function aplicar(n){
    if (!n || typeof n !== "object") return 0;
    let cambios = 0;
    Object.keys(LISTAS).forEach(nom => {
      const [cte, campo] = LISTAS[nom], L = OBTENER[cte](); if (!Array.isArray(L)) return;
      const quitar = n.quitar && Array.isArray(n.quitar[nom]) ? n.quitar[nom] : [];
      quitar.forEach(k => { const i = L.findIndex(x => x && x[campo] === k); if (i >= 0){ L.splice(i, 1); cambios++; } });
      (Array.isArray(n[nom]) ? n[nom] : []).forEach(e => {
        if (!e || typeof e !== "object" || Array.isArray(e) || typeof e[campo] !== "string" || !limpio(e)) return;
        if ("url" in e && e.url !== "" && !enlaceOk(e.url)) return;
        const i = L.findIndex(x => x && x[campo] === e[campo]);
        if (i >= 0) L[i] = Object.assign({}, L[i], e); else L.push(e);
        cambios++;
      });
    });
    Object.keys(FUENTES).forEach(nom => {
      const F = OBTENER[FUENTES[nom]](), nuevas = n[nom]; if (!F || !nuevas || typeof nuevas !== "object") return;
      Object.keys(nuevas).forEach(k => {
        const v = nuevas[k];
        if (/^\w+$/.test(k) && Array.isArray(v) && v.length === 2 && typeof v[0] === "string" && enlaceOk(v[1]) && limpio(v)){ F[k] = v; cambios++; }
      });
    });
    Object.keys(FECHAS).forEach(nom => { if (fecha(n[nom])){ try { PONER_FECHA[FECHAS[nom]](n[nom]); cambios++; } catch (e) { /* la app la tiene como const: queda la suya */ } } });
    return cambios;
  }

  let guardada = null;
  try { guardada = JSON.parse(localStorage.getItem(CLAVE) || "null"); } catch (e) {}
  try { aplicar(guardada && guardada.datos); } catch (e) { console.warn("normativa", e); }
  window.LAPACHO_NORMATIVA = {act: guardada && guardada.datos && guardada.datos.act || null, aplicar};

  if (location.protocol === "file:" || !window.fetch) return;
  fetch("normativa.json", {cache: "no-cache"}).then(r => r.ok ? r.json() : null).then(n => {
    if (!n || typeof n !== "object" || !fecha(n.act)) return;
    if (guardada && guardada.datos && JSON.stringify(guardada.datos) === JSON.stringify(n)) return;
    aplicar(n);
    window.LAPACHO_NORMATIVA.act = n.act;
    try { localStorage.setItem(CLAVE, JSON.stringify({datos: n, leida: Date.now()})); } catch (e) {}
  }).catch(() => { /* sin conexión: queda la copia guardada */ });
})();
