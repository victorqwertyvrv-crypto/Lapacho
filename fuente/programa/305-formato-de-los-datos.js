
/* ============================================================
   Versión 305: número de formato de los datos guardados
   ------------------------------------------------------------
   ESQ.n es el formato con el que trabaja esta versión. No es el número de la aplicación: cambia solo
   cuando se cambia la forma de guardar algo y una versión anterior lo leería mal. Hasta hoy hubo uno solo,
   el 2; lo que no trae número es de ese formato.
   Para cambiar el formato: subir ESQ.n en uno y sumar un paso al final de ESQ.pasos:
     {a:3, que:"qué cambia", hacer(d){ … }, deshacer(d){ … }}
   d trae lo guardado ya leído (d["planificador-cursos-v1"].cursos…) y el paso lo cambia ahí mismo.
   Reglas de un paso: puede faltar cualquier parte (una copia puede traer solo algunas); hacerlo dos veces
   tiene que dar lo mismo que hacerlo una, porque si se corta a la mitad se repite; y deshacer tiene que
   devolver lo de antes sin perder nada, así una versión que se retira se puede reemplazar por otra con ESQ.n
   más bajo que conserve el paso.
   ============================================================ */
const ESQ_BASE = 2, ESQ = {n:2, pasos:[], falla:false};
/* con los datos cifrados, el número de afuera es mil más, para que los Lapacho anteriores no los toquen, y el suyo va en «datos» */
const esqDe = x => { const n = Number(x && (x.cif === 1 ? x.datos : x.esquema)); return Number.isInteger(n) && n > ESQ_BASE ? n : ESQ_BASE; };
function esqMarca(){ try { return JSON.parse(localStorage.getItem(DATOS_VER_KEY) || "null"); } catch (e) { logSilencioso(e); return null; } }
/* El formato de lo que está guardado acá: en solo lectura puede no ser el de esta versión */
const esqAca = () => esqDe(esqMarca());
const esqMarcaNueva = () => ({app:LAPACHO_VERSION, ...(LPCIF.activa ? {esquema:1000 + ESQ.n, datos:ESQ.n, cif:1} : {esquema:ESQ.n}), fecha:new Date().toISOString()});
function esqMarcar(){ if (LPCIF.puede()) localStorage.setItem(DATOS_VER_KEY, JSON.stringify(esqMarcaNueva())); }
/* Los pasos que llevan de un formato a otro, o null si a esta versión le falta alguno */
function esqCamino(de, a){
  const L = [], sube = a > de;
  for (let i = sube ? de + 1 : de; sube ? i <= a : i > a; i += sube ? 1 : -1){
    const p = ESQ.pasos.find(x => x.a === i), f = p && (sube ? p.hacer : p.deshacer);
    if (!f) return null;
    L.push(f);
  }
  return L;
}
/* Pasa los datos (clave y texto, como se guardan) al formato de esta versión. No toca el objeto que recibe
   y deja igual, letra por letra, lo que ningún paso cambia. Da null si no sabe cómo */
function esqLlevar(datos, de){
  const L = esqCamino(de, ESQ.n);
  if (!L) return null;
  if (!L.length) return datos;
  const d = {}, antes = {};
  Object.entries(datos).forEach(([k, v]) => { if (k !== NOV_KEY) try { d[k] = JSON.parse(v); antes[k] = JSON.stringify(d[k]); } catch (e) { logSilencioso(e); } });
  L.forEach(f => f(d));
  const out = {...datos};
  Object.keys(antes).forEach(k => { if (!(k in d)) delete out[k]; });
  Object.keys(d).forEach(k => { const s = JSON.stringify(d[k]); if (s !== antes[k]) out[k] = s; });
  return out;
}
/* Antes de que la página lea nada: si lo guardado es de otro formato y se sabe pasar, se pasa. Lo de antes queda en «Volver a un día anterior» */
function esqAlAbrir(){
  const m = esqMarca(), de = esqDe(m);
  if (de === ESQ.n || (m && numVersion(m.app) > numVersion(LAPACHO_VERSION)) || !esqCamino(de, ESQ.n)) return;
  const antes = datosLocales();
  try {
    const d = esqLlevar(antes, de);
    if (Object.keys(antes).length) guardarPrevia({datos:antes, esquema:de, motivo:"formato"}).catch(e => registrarError("esquema.previa", e, "aviso"));
    Object.keys(antes).forEach(k => { if (!(k in d)) localStorage.removeItem(k); });
    Object.keys(d).forEach(k => { if (d[k] !== antes[k]) localStorage.setItem(k, d[k]); });
    esqMarcar(); /* al final: si se corta antes, la próxima vez se repite */
  } catch (e) {
    ESQ.falla = true; registrarError("esquema", e);
    try { volverDatos(antes); } catch (e2) { registrarError("esquema.volver", e2); }
  }
}
/* Una versión guardada en este dispositivo, en el formato de ahora; v.datos no cambia. null: es de uno más nuevo */
function esqVersion(v){ try { return esqLlevar(v.datos || {}, esqDe(v)); } catch (e) { registrarError("esquema.version", e, "aviso"); return null; } }
const ESQ_NUEVA = "La hizo una versión más nueva de Lapacho, que guarda los datos de otra forma. Actualizá la aplicación para abrirla.";
/* El número que va en el archivo de una copia. Los Lapacho de antes de la 305 solo miran este: con un 3 piden actualizar en lugar de leer mal */
const respVer = esq => esq > ESQ_BASE ? 3 : 2;
